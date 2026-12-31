import{a as F5,b as SY,c as aQ,d as oZ,e as dQ,i as HU,k as YU,l as JK,m as GU}from"./chunks/app-ewg6qwz0.js";var AY={crash:600,eventHorizon:280};function mQ(J,Q,K,$){let Z=Q==="crash"?"isCrashing":"isSwallowing",U=()=>{clearTimeout(G),clearTimeout(Y),document.removeEventListener("keydown",W),J.classList.remove(Z),J.classList.add("isSwallowed"),$()},W=(H)=>{if(H.key==="Escape")U()},X=matchMedia("(prefers-reduced-motion: reduce)").matches,Y=setTimeout(U,X?190:AY[Q]),G=setTimeout(()=>document.addEventListener("keydown",W),190);J.classList.add(Z),K()}var _Y=(J)=>[" ","ArrowUp","w","W","f","F","Enter"].includes(J.key),E7,K6,wY=(J)=>{if("key"in J&&!_Y(J))return;if(J.type.endsWith("down")&&!J.repeat)K6=J.timeStamp-E7<400;E7=J.timeStamp},PY=(J)=>{if(!K6||J.timeStamp-E7>=400)return;E7=J.timeStamp,J.stopImmediatePropagation()},TY=(J)=>{if(K6)J.preventDefault()};function uQ(J){E7=performance.now(),K6=!0;for(let Q of["keydown","keyup","pointerdown","pointerup"])document.addEventListener(Q,wY,!0);J.addEventListener("mousedown",TY),J.addEventListener("click",PY,!0)}var P8={apiKey:"AIzaSyBabmYyDxfj308dAPS9x39u9TltKPzrW4w",authDomain:"space-runner-6017e.firebaseapp.com",projectId:"space-runner-6017e",appId:"1:956634800492:web:306c106b52446438f1d349",appCheckSiteKey:""};var lQ;function j9(J=P8){return lQ??=J.projectId?import("./chunks/connect-cloud-7vksee8s.js").then((Q)=>Q.default(J)).catch((Q)=>{throw lQ=void 0,Q}):Promise.resolve(null),lQ}function cQ(){if(localStorage.getItem(dQ))return!1;return localStorage.setItem(dQ,"true"),!0}var b0=(J)=>{let Q=document.querySelectorAll(J);if(!Q)throw Error(`Element with selector '${J}' is not found`);return Q.length===1?Q[0]:Q},XU=(J)=>{let Q=new Date(J);return Number.isNaN(Q.getTime())?"A few days ago!":Q.toLocaleDateString()},nQ=(J)=>{return J.sort((Q,K)=>{let $=Object.values(Q)[0];return Object.values(K)[0]-$})};async function sQ(J=j9){let Q=await J(),K=Q?.auth.currentUser?.isAnonymous===!1;if(!Q||K||b0("#overlay").classList.contains("hidden"))return;if(cQ())b0("#signInHint").classList.remove("hidden")}function iQ(J,Q){let K=b0("#bestLine"),$=b0("#startGameBtn"),Z=J>Q;b0("#startInfo").classList.add("hidden"),b0("#gameOverInfo").classList.remove("hidden"),b0("#lastScore").textContent=`${J}`,K.classList.toggle("isNewBest",Z),K.textContent=Z?"New Best":`Best ${Q}`,$.textContent="Play Again",$.setAttribute("aria-describedby","gameOverInfo")}function oQ(J,Q){iQ(Q,J.best),J.save(Q)}class $6{topScores;lowestScore;constructor(){this.topScores=[],this.lowestScore=0}get best(){return this.topScores.length?Object.values(this.topScores[0])[0]:0}updateLeaderboard(){let J=b0("#tScore"),Q=b0("#leaderboard"),K=this.topScores?.length?this.topScores:YU();if(K.length){this.topScores=nQ(K),this.lowestScore=Object.values(this.topScores[this.topScores.length-1])[0];let $=this.topScores.reduce((Z,U)=>{let W=Number(Object.keys(U)[0]),X=Object.values(U)[0],Y=XU(W);return Z=`${Z}<li class="lbScore"><span>${X}</span><span class="lbDate">${Y}</span></li>`,Z},"");Q.innerHTML=$}else Q.innerHTML="",this.lowestScore=0;J.textContent=`${this.best}`}resetLeaderBoard(){localStorage.removeItem(aQ),this.topScores=[],setTimeout(()=>{this.updateLeaderboard()},100)}save(J){if(GU.keep(J),!Number.isNaN(J)&&(this.topScores.length<5||J>this.lowestScore&&this.lowestScore!==0)&&J!==0){let Q={[`${Date.now()}`]:J};this.topScores.push(Q);let K=nQ(this.topScores);this.topScores=K.slice(0,5),localStorage.setItem(aQ,JSON.stringify(this.topScores)),this.updateLeaderboard()}}}var rQ=0,jY=async()=>(await j9()).fetchLeaderboard();async function z7(J,Q=P8.projectId?jY:null,K=8000){if(!Q)return;let $=++rQ,Z=b0("#globalScores"),U=b0("#globalStatus");b0("#globalBoard").classList.remove("hidden"),b0("#boards").tabIndex=0,Z.replaceChildren(),U.textContent="Loading...";try{let W=await HU(J.catch(()=>{}).then(Q),K);if($!==rQ)return;Z.replaceChildren(...W.map(({score:X})=>{let Y=document.createElement("li");return Y.textContent=`${X}`,Y})),U.textContent=W.length?"":"No global scores yet."}catch(W){if($!==rQ)return;console.warn("Global Leaderboard unavailable.",W),U.textContent="Global scores unavailable."}}var vY={"auth/wrong-password":"Wrong password. Nothing was deleted.","auth/invalid-credential":"Wrong password. Nothing was deleted.","auth/user-mismatch":"That is a different Google account. Nothing was deleted.","auth/popup-closed-by-user":"Cancelled. Nothing was deleted.","auth/cancelled-popup-request":"Cancelled. Nothing was deleted.","auth/popup-blocked":"Allow popups for this site and try again. Nothing was deleted.","auth/too-many-requests":"Too many tries. Wait a while. Nothing was deleted.","auth/network-request-failed":"No connection. Nothing was deleted.","cloud/account-kept":"Your data is deleted, your account is not. Delete again to finish.","cloud/timeout":"The cloud is not answering. Delete again to make sure."};function tQ(J){let Q=J?.code??"";return vY[Q]??"Deletion failed. Try again later."}var fY={"auth/wrong-password":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/invalid-credential":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/user-not-found":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/email-already-in-use":"That email already has a Player. Use the sign-in method you used before.","auth/credential-already-in-use":"That email already has a Player. Use the sign-in method you used before.","auth/account-exists-with-different-credential":"That email already has a Player. Use the sign-in method you used before.","auth/popup-closed-by-user":"Sign-in cancelled.","auth/cancelled-popup-request":"Sign-in cancelled.","auth/popup-blocked":"Popup blocked. Allow popups for this site and try again.","auth/invalid-email":"That email address is not valid.","auth/weak-password":"Password needs at least 8 characters.","auth/password-does-not-meet-requirements":"Password is too weak.","auth/network-request-failed":"No connection. Try again when online.","cloud/timeout":"The cloud is not answering. Try again later."};function eQ(J){let Q=J?.code??"";return`${fY[Q]??"Sign-in failed. Try again later."} Your Scores are still on this device.`}async function QK(J=P8.projectId?j9:null){if(!J)return;let Q=b0("#profileChip"),K=b0("#profileBest"),$=b0("#signInOptions"),Z=b0("#profileStatus"),U=b0("#googleSignIn"),W=b0("#emailSignIn"),X=b0("#signInEmail"),Y=b0("#signInPassword"),G=b0("#emailSubmit"),H=b0("#signInHint"),N=b0("#toggleSettings"),q=b0("#forgotPassword"),F=b0("#playerOptions"),D=b0("#verifyEmail"),L=b0("#checkVerified"),O=b0("#resendVerification"),E=b0("#signOut"),R=b0("#deleteAccount"),k=b0("#deleteForm"),C=b0("#deletePasswordField"),I=b0("#deletePassword"),_=b0("#confirmDelete"),V=b0("#cancelDelete"),B=[U,G,q,L,O,E,R,_],w,v,j=!1,u=!1,b=0,y=(X0)=>{if(!X0)return u?"Guest, offline":"Guest, connecting...";if(X0.isAnonymous)return"Guest";return`Player: ${X0.email??X0.providerData[0]?.email??"signed in"}`},s=()=>{k.classList.add("hidden"),R.classList.remove("hidden"),k.reset()},r=()=>{let X0=w?.auth.currentUser,T=X0?.isAnonymous===!1;Q.textContent=y(X0),K.textContent=T?`Personal Best: ${v??"-"}`:"",$.classList.toggle("hidden",T),F.classList.toggle("hidden",!T),D.classList.toggle("hidden",!T||X0.emailVerified);for(let x of B)x.disabled=j||!X0;if(T)H.classList.add("hidden");else s()},h=async(X0="")=>{if(j)return!1;let T=++b;u=!1,r();let x=!1;try{if(!w){let J0=await J();if(!w)w=J0,w.watchUser(r)}let p=await w.savePersonalBest(0);if(T!==b)return!1;v=p,Z.textContent=X0,x=!0}catch(p){if(T!==b)return!1;console.warn("Cloud sync failed; scores stay on this device.",p),u=!0;let J0=p.code==="permission-denied"&&w?.auth.currentUser?.isAnonymous===!1;Z.textContent=J0?"The cloud refused to save. If you were deleting this account, press Delete account.":"Cannot reach the cloud. Reopen Settings to try again."}return r(),x},Q0=()=>{if(!b0("#globalBoard").classList.contains("hidden"))z7(Promise.resolve())},c=async(X0,T,x,p)=>{j=!0,b++,u=!1,Z.textContent=T;let J0="",K0=!1;try{let Z0=x();r(),J0=await Z0,K0=!0}catch(Z0){console.warn("Account action did not complete.",Z0),J0=p(Z0)}if(j=!1,Z.textContent=J0,r(),!K0)X0.focus();return Z.scrollIntoView({block:"nearest"}),K0},t=async(X0,T)=>{if(v=void 0,await c(X0,"Signing in...",async()=>{return v=await T(),W.reset(),w.auth.currentUser?.emailVerified?"Signed in.":"Signed in. Verify your email to make your Score public."},(x)=>w?.auth.currentUser?.isAnonymous===!1?"Signed in. Your Personal Best will sync after your next Run.":eQ(x)),w?.auth.currentUser?.isAnonymous===!1)Q0()},z0=async(X0,T,x,p,J0)=>{if(!await c(X0,T,async()=>{return await x(),v=void 0,W.reset(),p},J0))return;Q0(),await h(p)};U.addEventListener("click",()=>{t(U,()=>w.upgradeWithGoogle(JK()))}),W.addEventListener("submit",(X0)=>{X0.preventDefault(),t(G,()=>w.upgradeWithEmail(X.value,Y.value,JK()))}),q.addEventListener("click",()=>{if(!X.reportValidity())return;c(q,"Sending...",async()=>{return await w.requestPasswordReset(X.value),"If that email has a password account, a reset link is on its way."},()=>"Could not send the reset email. Try again later.")}),O.addEventListener("click",()=>{c(O,"Sending...",async()=>{return await w.resendVerification(),"Verification email sent. Check your inbox."},()=>"Could not send the email. Wait a while and try again.")}),L.addEventListener("click",async()=>{if(Z.textContent="Checking...",!await h())return;if(!w.auth.currentUser?.emailVerified){Z.textContent="Not verified yet. Open the link in the email, then check again.";return}Z.textContent="Email verified. Your best Score is public from now on.",Q0()}),E.addEventListener("click",()=>{z0(E,"Signing out...",()=>w.signOutPlayer(),"Signed out. You are a Guest now.",()=>"Could not sign out. Try again.")}),R.addEventListener("click",()=>{let X0=w.auth.currentUser.providerData.some((T)=>T.providerId==="password");C.classList.toggle("hidden",!X0),I.required=X0,R.classList.add("hidden"),k.classList.remove("hidden"),(X0?I:_).focus()}),V.addEventListener("click",()=>{s(),R.focus()}),k.addEventListener("submit",(X0)=>{X0.preventDefault(),z0(_,"Deleting...",()=>w.deletePlayer(I.value),"Your account and data are deleted. You are a Guest now.",tQ)}),N.addEventListener("click",()=>{if(N.getAttribute("aria-expanded")!=="true")h()},{capture:!0}),window.addEventListener("online",()=>h()),b0("#openSignIn").addEventListener("click",(X0)=>{if(X0.stopPropagation(),H.classList.add("hidden"),N.getAttribute("aria-expanded")!=="true")N.click();U.focus()});for(let X0 of["#dismissSignInHint","#startGameBtn"])b0(X0).addEventListener("click",()=>H.classList.add("hidden"));b0("#profile").classList.remove("hidden"),await h()}class T8{sound;constructor(J){let Q=document.createElement("audio");Q.src=J,Q.setAttribute("preload","auto"),this.sound=Q,document.body.appendChild(this.sound)}play(){this.sound.play()}stop(){this.sound.pause()}loopOn(){this.sound.loop=!0}}var bY=120,NU;function Z6(){let J=b0("#settingsModal"),Q=b0("#toggleSettings"),K=Q.getAttribute("aria-expanded")!=="true";if(clearTimeout(NU),J.classList.toggle("isClosing",!K),Q.setAttribute("aria-expanded",`${K}`),K)J.classList.remove("hidden"),J.focus();else Q.focus(),NU=setTimeout(()=>{J.classList.add("hidden"),J.classList.remove("isClosing")},bY)}function KK(J,Q){J.classList.remove(Q),J.offsetWidth,J.classList.add(Q)}var yY=120,qU=480;function $K(J,Q){let K=null,$=null,Z=null,U=()=>{if(K!==null)clearTimeout(K),K=null;if($!==null)clearTimeout($),$=null;J.classList.remove("isCleared3d"),Z?.cancel(),Z=null};return{trigger:(X,Y,G)=>{U();let H=Math.round(X),N=Math.round(Y);if(!G)KK(J,"isCleared3d"),K=setTimeout(()=>{J.classList.remove("isCleared3d"),K=null},yY);if(typeof Q.animate==="function"){let q=G?[{transform:`translate(${H}px, ${N}px)`,opacity:1},{transform:`translate(${H}px, ${N}px)`,opacity:1}]:[{transform:`translate(${H}px, ${N}px)`,opacity:1,offset:0},{transform:`translate(${H}px, ${N-16}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${H}px, ${N-24}px)`,opacity:0,offset:1}];Z=Q.animate(q,{duration:qU,easing:G?"steps(1)":"steps(8)",fill:"none"}),$=setTimeout(()=>{Z?.cancel(),Z=null,$=null},qU)}},clear:U}}function ZK(J,Q=6){let K=Array.from({length:Math.max(1,Q)},()=>{let Y=document.createElement("span");return Y.className="scorePop3d scorePopDebris3d",Y.setAttribute("aria-hidden","true"),Y.textContent="+5",J.appendChild(Y),{el:Y,delayTimer:null,endTimer:null,animation:null}}),$=0,Z=(Y)=>{if(Y.delayTimer!==null)clearTimeout(Y.delayTimer),Y.delayTimer=null;if(Y.endTimer!==null)clearTimeout(Y.endTimer),Y.endTimer=null;Y.animation?.cancel(),Y.animation=null},U=()=>{for(let Y of K)Z(Y)};return{trigger:(Y,G,H)=>{let N=K[$];$=($+1)%K.length,Z(N);let q=Math.round(Y),F=Math.round(G);N.delayTimer=setTimeout(()=>{if(N.delayTimer=null,typeof N.el.animate!=="function")return;let D=H?[{transform:`translate(${q}px, ${F}px)`,opacity:1},{transform:`translate(${q}px, ${F}px)`,opacity:1}]:[{transform:`translate(${q}px, ${F}px)`,opacity:1,offset:0},{transform:`translate(${q}px, ${F-11}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${q}px, ${F-16}px)`,opacity:0,offset:1}];N.animation=N.el.animate(D,{duration:400,easing:H?"steps(1)":"steps(8)",fill:"none"}),N.endTimer=setTimeout(()=>{N.animation?.cancel(),N.animation=null,N.endTimer=null},400)},70)},clear:U,dispose:()=>{U();for(let Y of K)Y.el.remove()}}}function UK(J){let{simulation:Q,isSettingsOpen:K,isMusicOn:$,pauseAudio:Z,resumeAudio:U,resetFrameClock:W,onPauseChange:X}=J;return{isPaused:()=>Q.isPaused(),pause:()=>{if(K()||!Q.setPaused(!0))return!1;return Z(),X?.(!0),!0},resume:()=>{if(!Q.setPaused(!1))return!1;if(W(),Q.getState().phase==="playing"&&$())U();return X?.(!1),!0},reset:()=>{let N=Q.setPaused(!1);if(W(),N)X?.(!1)}}}function WK(J,Q){let K=document.createElement("section");K.className="pauseOverlay hidden",K.setAttribute("role","dialog"),K.setAttribute("aria-modal","true"),K.setAttribute("aria-label","Game paused");let $=document.createElement("div");$.className="pauseCard";let Z=document.createElement("h2");Z.className="pauseTitle",Z.textContent="Paused";let U=document.createElement("button");return U.type="button",U.className="btn btnPrimary pauseResumeBtn",U.textContent="Resume",$.append(Z,U),K.appendChild($),J.appendChild(K),U.addEventListener("click",Q),{show:()=>{K.classList.remove("hidden"),U.focus({preventScroll:!0})},hide:()=>{U.blur(),K.classList.add("hidden")},dispose:()=>{U.removeEventListener("click",Q),K.remove()}}}var U6=Math.PI*2,tJ=(J,Q=0,K=1)=>J<Q?Q:J>K?K:J;var OU={linear:(J)=>J,inQuad:(J)=>J*J,outQuad:(J)=>1-(1-J)*(1-J),inOutQuad:(J)=>J<0.5?2*J*J:1-Math.pow(-2*J+2,2)/2,inCubic:(J)=>J*J*J,outCubic:(J)=>1-Math.pow(1-J,3),inOutCubic:(J)=>J<0.5?4*J*J*J:1-Math.pow(-2*J+2,3)/2,inQuart:(J)=>J*J*J*J,outQuart:(J)=>1-Math.pow(1-J,4),inExpo:(J)=>J<=0?0:Math.pow(2,10*J-10),outExpo:(J)=>J>=1?1:1-Math.pow(2,-10*J),inSine:(J)=>1-Math.cos(J*Math.PI/2),outSine:(J)=>Math.sin(J*Math.PI/2),inOutSine:(J)=>-(Math.cos(Math.PI*J)-1)/2,inBack:(J,Q=1.70158)=>J<=0?0:J>=1?1:(Q+1)*J*J*J-Q*J*J,outBack:(J,Q=1.70158)=>J<=0?0:J>=1?1:1+(Q+1)*Math.pow(J-1,3)+Q*Math.pow(J-1,2),outElastic:(J)=>J<=0?0:J>=1?1:Math.pow(2,-10*J)*Math.sin((J*10-0.75)*(2*Math.PI/3))+1,outBounce:(J)=>{if(J<0.36363636363636365)return 7.5625*J*J;if(J<0.7272727272727273)return 7.5625*(J-=0.5454545454545454)*J+0.75;if(J<0.9090909090909091)return 7.5625*(J-=0.8181818181818182)*J+0.9375;return 7.5625*(J-=0.9545454545454546)*J+0.984375}};class R7{constructor(J=1){this.s=J>>>0||1}next(){let J=this.s=this.s+1831565813>>>0;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}range(J,Q){return J+(Q-J)*this.next()}int(J,Q){return Math.floor(this.range(J,Q+1))}chance(J){return this.next()<J}sign(){return this.next()<0.5?-1:1}pick(J){return J[Math.floor(this.next()*J.length)]}gauss(){return(this.next()+this.next()+this.next()+this.next()-2)*1.732}}var W6=(J,Q,K)=>-16777216|(K&255)<<16|(Q&255)<<8|J&255,S8=(J)=>J&255,j8=(J)=>J>>>8&255,v8=(J)=>J>>>16&255;function r0(J){if(typeof J==="number")return J;let Q=J.replace("#","");if(Q.length===3)Q=Q[0]+Q[0]+Q[1]+Q[1]+Q[2]+Q[2];let K=parseInt(Q.slice(0,6),16);return W6(K>>16&255,K>>8&255,K&255)}var DU=(J)=>"#"+[S8(J),j8(J),v8(J)].map((Q)=>Q.toString(16).padStart(2,"0")).join("");function f8(J,Q,K){return K=tJ(K),W6(S8(J)+(S8(Q)-S8(J))*K,j8(J)+(j8(Q)-j8(J))*K,v8(J)+(v8(Q)-v8(J))*K)}var FU=(J)=>(0.299*S8(J)+0.587*j8(J)+0.114*v8(J))/255,hY=(J)=>J.map(r0);function X6(J,Q){if(J=J.map(r0),J.length===Q)return J;return Array.from({length:Q},(K,$)=>J[Math.round($*(J.length-1)/Math.max(1,Q-1))])}var xY={fire:["#1f0b10","#4a1118","#8c1d1c","#cc3a1a","#f2701f","#ffae35","#ffe27a","#fff8d6"],ember:["#1a0a0e","#3d1012","#701a14","#a8301a","#e0561e","#ff8a2a","#ffc46a"],lava:["#14060a","#380a10","#6e1210","#ac2410","#e8501a","#ff8c2a","#ffd25a"],smoke:["#0e0c12","#1d1a22","#2e2a35","#433e4b","#5c5664","#7b7484","#a39cab"],dust:["#1c1610","#33281c","#4f3f2c","#6e5a40","#927a58","#b89f78","#dcc8a2"],ice:["#0c1430","#162c5c","#1f4f94","#2f7fcc","#58b4ec","#9bdcff","#d8f4ff","#ffffff"],water:["#081830","#0e2e5a","#14508c","#1c76bc","#36a2e0","#78ccf4","#c4ecff","#ffffff"],electric:["#0a0f2e","#172a78","#2550d0","#3f8cff","#7cc8ff","#c8f0ff","#ffffff"],volt:["#24160a","#5e3a0c","#a8680f","#e8a218","#ffd23c","#fff08a","#ffffff"],poison:["#0d1a0c","#173a14","#265e18","#3f8a1e","#6cb82a","#a8e04a","#e0ff8a"],holy:["#2a1c08","#5a3e10","#9a6c18","#d8a428","#ffd84a","#fff09a","#fffbe6","#ffffff"],heal:["#08201a","#0f3f2c","#17663e","#24924e","#3ec466","#7ee88a","#c8ffc4","#ffffff"],arcane:["#140a26","#2b1252","#481c88","#6b2cc0","#9a48ec","#c684ff","#ecc8ff","#ffffff"],shadow:["#050308","#0f0a18","#1c1230","#2c1a4a","#432468","#5e3290","#8048b8","#a970e0"],blood:["#14040a","#3a0a14","#6a101c","#a01824","#d42a30","#ff5a50","#ff9a8a"],earth:["#140e0a","#2a1e14","#47321e","#69492a","#8e6638","#b88a52","#dcb47c"],stone:["#0e0e12","#1c1c24","#2c2c38","#42424f","#5c5c6b","#7d7d8c","#a4a4b2","#d0d0da"],gold:["#1e1206","#4a2c08","#86520c","#c48412","#f0b424","#ffe066","#fff6c4","#ffffff"],leaf:["#0c1a0e","#163418","#225224","#357530","#4f9a3a","#7cc048","#b4e070","#e4ffb0"],wood:["#160c06","#2e1a0c","#4a2c14","#6a421e","#8e5c2c","#b47c40","#d8a464"],metal:["#0c0e14","#1c2230","#2e3648","#4a5468","#6e7a90","#9aa6ba","#d0d8e6","#ffffff"],bone:["#1a1814","#3a352c","#5e5648","#8a806c","#b8ad96","#e4dcc8","#fffaf0"],neon:["#1a0516","#3d0a33","#701560","#b0228f","#f53cd1","#ff86e6","#ffd2f6","#ffffff"],cyber:["#041418","#08303a","#0c5260","#108088","#18b4b0","#4ce8d8","#b4fff0","#ffffff"],matrix:["#020a04","#05200c","#0a3c16","#106624","#1a9a34","#3cd650","#a4ffa8","#e8ffe8"],candy:["#ff4a5a","#ff9a2a","#ffe03c","#5ad84a","#3cc8ff","#7a6cff","#f53cd1"],night:["#07060d","#0c0a18","#131026","#1b1734","#241f44","#2f2956"]},MD=Object.fromEntries(Object.entries(xY).map(([J,Q])=>[J,hY(Q)])),v9=r0("#ffffff"),LD=r0("#000000"),BD=r0("#0b0a10"),CD=r0("#f53cd1");var gY={A:".#.|#.#|###|#.#|#.#",B:"##.|#.#|##.|#.#|##.",C:".##|#..|#..|#..|.##",D:"##.|#.#|#.#|#.#|##.",E:"###|#..|##.|#..|###",F:"###|#..|##.|#..|#..",G:".##|#..|#.#|#.#|.##",H:"#.#|#.#|###|#.#|#.#",I:"###|.#.|.#.|.#.|###",J:"..#|..#|..#|#.#|.#.",K:"#.#|#.#|##.|#.#|#.#",L:"#..|#..|#..|#..|###",M:"#.#|###|###|#.#|#.#",N:"##.|#.#|#.#|#.#|#.#",O:".#.|#.#|#.#|#.#|.#.",P:"##.|#.#|##.|#..|#..",Q:".#.|#.#|#.#|##.|.##",R:"##.|#.#|##.|#.#|#.#",S:".##|#..|.#.|..#|##.",T:"###|.#.|.#.|.#.|.#.",U:"#.#|#.#|#.#|#.#|###",V:"#.#|#.#|#.#|#.#|.#.",W:"#.#|#.#|###|###|#.#",X:"#.#|#.#|.#.|#.#|#.#",Y:"#.#|#.#|.#.|.#.|.#.",Z:"###|..#|.#.|#..|###",0:"###|#.#|#.#|#.#|###",1:".#.|##.|.#.|.#.|###",2:"##.|..#|.#.|#..|###",3:"##.|..#|.#.|..#|##.",4:"#.#|#.#|###|..#|..#",5:"###|#..|##.|..#|##.",6:".##|#..|###|#.#|###",7:"###|..#|.#.|.#.|.#.",8:"###|#.#|###|#.#|###",9:"###|#.#|###|..#|##.","+":"...|.#.|###|.#.|...","-":"...|...|###|...|...","!":"#|#|#|.|#","?":"##.|..#|.#.|...|.#.",".":".|.|.|.|#",",":"..|..|..|.#|#.",":":".|#|.|#|.","/":"..#|..#|.#.|#..|#..","%":"#.#|..#|.#.|#..|#.#",x:"...|#.#|.#.|#.#|...","*":"#.#|.#.|#.#|...|...","'":"#|#|.|.|.","(":".#|#.|#.|#.|.#",")":"#.|.#|.#|.#|#.","<":"..#|.#.|#..|.#.|..#",">":"#..|.#.|..#|.#.|#..","=":"...|###|...|###|...",_:"...|...|...|...|###","#":"#.#|###|#.#|###|#.#"},pY={A:".###.|#...#|#...#|#####|#...#|#...#|#...#",B:"####.|#...#|#...#|####.|#...#|#...#|####.",C:".###.|#...#|#....|#....|#....|#...#|.###.",D:"####.|#...#|#...#|#...#|#...#|#...#|####.",E:"#####|#....|#....|####.|#....|#....|#####",F:"#####|#....|#....|####.|#....|#....|#....",G:".###.|#...#|#....|#.###|#...#|#...#|.####",H:"#...#|#...#|#...#|#####|#...#|#...#|#...#",I:"###|.#.|.#.|.#.|.#.|.#.|###",J:"..###|...#.|...#.|...#.|...#.|#..#.|.##..",K:"#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",L:"#....|#....|#....|#....|#....|#....|#####",M:"#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",N:"#...#|#...#|##..#|#.#.#|#..##|#...#|#...#",O:".###.|#...#|#...#|#...#|#...#|#...#|.###.",P:"####.|#...#|#...#|####.|#....|#....|#....",Q:".###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#",R:"####.|#...#|#...#|####.|#.#..|#..#.|#...#",S:".####|#....|#....|.###.|....#|....#|####.",T:"#####|..#..|..#..|..#..|..#..|..#..|..#..",U:"#...#|#...#|#...#|#...#|#...#|#...#|.###.",V:"#...#|#...#|#...#|#...#|#...#|.#.#.|..#..",W:"#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.",X:"#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",Y:"#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",Z:"#####|....#|...#.|..#..|.#...|#....|#####",0:".###.|#...#|#..##|#.#.#|##..#|#...#|.###.",1:".#.|##.|.#.|.#.|.#.|.#.|###",2:".###.|#...#|....#|...#.|..#..|.#...|#####",3:"#####|...#.|..#..|...#.|....#|#...#|.###.",4:"...#.|..##.|.#.#.|#..#.|#####|...#.|...#.",5:"#####|#....|####.|....#|....#|#...#|.###.",6:"..##.|.#...|#....|####.|#...#|#...#|.###.",7:"#####|....#|...#.|..#..|.#...|.#...|.#...",8:".###.|#...#|#...#|.###.|#...#|#...#|.###.",9:".###.|#...#|#...#|.####|....#|...#.|.##..","!":"#|#|#|#|#|.|#","?":".###.|#...#|....#|...#.|..#..|.....|..#..","+":".....|..#..|..#..|#####|..#..|..#..|.....","-":"....|....|....|####|....|....|....",".":".|.|.|.|.|.|#",",":"..|..|..|..|..|.#|#.",":":".|.|#|.|.|#|.","/":"....#|....#|...#.|..#..|.#...|#....|#....","%":"##...|##..#|...#.|..#..|.#...|#..##|...##",x:".....|.....|#...#|.#.#.|..#..|.#.#.|#...#","*":".....|..#..|#.#.#|.###.|#.#.#|..#..|.....","'":"#|#|.|.|.|.|.","<":"...#|..#.|.#..|#...|.#..|..#.|...#",">":"#...|.#..|..#.|...#|..#.|.#..|#...","=":"....|....|####|....|####|....|....","(":"..#|.#.|#..|#..|#..|.#.|..#",")":"#..|.#.|..#|..#|..#|.#.|#..","#":".#.#.|.#.#.|#####|.#.#.|#####|.#.#.|.#.#."};function VU(J,Q){let K={};for(let[$,Z]of Object.entries(J)){let U=Z.split("|");if(K[$]={w:U[0].length,rows:U.map((W)=>[...W].map((X)=>X==="#"))},U.length!==Q)throw Error(`glyph ${$} has ${U.length} rows, expected ${Q}`)}return K}var M7={mini:{h:5,space:2,gap:1,glyphs:VU(gY,5)},big:{h:7,space:3,gap:1,glyphs:VU(pY,7)}};function Y6(J,Q="mini"){let K=M7[Q],$=0;for(let Z of String(J)){let U=K.glyphs[Z]??K.glyphs[Z.toUpperCase()];$+=(U?U.w:K.space)+K.gap}return Math.max(0,$-K.gap)}function G6(J,Q,K){let $=M7[Q],Z=0;for(let U of String(J)){let W=$.glyphs[U]??$.glyphs[U.toUpperCase()];if(!W){Z+=$.space+$.gap;continue}for(let X=0;X<$.h;X++)for(let Y=0;Y<W.w;Y++)if(W.rows[X][Y])K(Z+Y,X);Z+=W.w+$.gap}}var mY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map((J)=>(J+0.5)/16),uY={c:0,a:1,l:0,k:0},EU=new WeakMap,RJ=(J,...Q)=>typeof J==="function"?J(...Q):J;class H6{constructor(J){this.frame=J,this.reset()}reset(){let J=this.frame;return this.w=J.w,this.h=J.h,this.ox=J.ox|0,this.oy=J.oy|0,this.C=J.color,this.L=J.light,this.tx=0,this.ty=0,this.fx=1,this.cs=1,this.sn=0,this.fade=1,this.lightK=1,this.layer="front",this}place(J,Q,K=!1,$=0){return this.tx=J,this.ty=Q,this.fx=K?-1:1,this.cs=Math.cos($),this.sn=Math.sin($),this}toX(J,Q){return this.tx+J*this.fx*this.cs-Q*this.sn}toY(J,Q){return this.ty+J*this.fx*this.sn+Q*this.cs}fromX(J,Q){let K=J-this.tx,$=Q-this.ty;return(K*this.cs+$*this.sn)*this.fx}fromY(J,Q){let K=J-this.tx,$=Q-this.ty;return-K*this.sn+$*this.cs}cellX(J,Q){return Math.floor(this.toX(Math.floor(J)+0.5,Math.floor(Q)+0.5))}cellY(J,Q){return Math.floor(this.toY(Math.floor(J)+0.5,Math.floor(Q)+0.5))}put(J,Q,K,$=1){if(!K)return;if($*=this.fade,$<1&&$<=mY[(Q&3)<<2|J&3])return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;this.C[U*this.w+Z]=K}add(J,Q,K,$=1){if($*=this.fade*this.lightK,$<=0.004)return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;let W=U*this.w+Z,X=this.L[W],Y=Math.min(255,(X&255)+(K&255)*$)|0,G=Math.min(255,(X>>>8&255)+(K>>>8&255)*$)|0,H=Math.min(255,(X>>>16&255)+(K>>>16&255)*$)|0;this.L[W]=-16777216|H<<16|G<<8|Y}blendPx(J,Q,K,$){if($*=this.fade,!K||$<=0.004)return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;let W=U*this.w+Z,X=this.C[W],Y=(X>>>24)/255,G=$+Y*(1-$),H=$/G,N=(q)=>(K>>>q&255)*H+(X>>>q&255)*(1-H)&255;this.C[W]=(G*255&255)<<24|N(16)<<16|N(8)<<8|N(0)}blend(J,Q,K,$){this.blendPx(this.cellX(J,Q),this.cellY(J,Q),K,$)}disc(J,Q,K,$,Z){if(K<0.5)return this.blend(J,Q,RJ($,0,0),RJ(Z,0,0));this.each(J-K,Q-K,J+K,Q+K,(U,W,X,Y)=>{let G=U-J,H=W-Q,N=G*G+H*H;if(N>K*K)return;let q=Math.sqrt(N)/K,F=Math.atan2(H,G);this.blendPx(X,Y,RJ($,q,F),RJ(Z,q,F))})}get(J,Q){let K=this.cellX(J,Q)-this.ox,$=this.cellY(J,Q)-this.oy;return K<0||$<0||K>=this.w||$>=this.h?0:this.C[$*this.w+K]}px(J,Q,K){this.put(this.cellX(J,Q),this.cellY(J,Q),K,1)}dot(J,Q,K,$=1){if($>0)this.put(this.cellX(J,Q),this.cellY(J,Q),K,$)}light(J,Q,K,$=1){this.add(this.cellX(J,Q),this.cellY(J,Q),K,$)}each(J,Q,K,$,Z){let U=1/0,W=-1/0,X=1/0,Y=-1/0;for(let F=0;F<4;F++){let D=F&1?K:J,L=F&2?$:Q,O=this.toX(D,L),E=this.toY(D,L);if(O<U)U=O;if(O>W)W=O;if(E<X)X=E;if(E>Y)Y=E}let G=Math.max(Math.floor(U),this.ox),H=Math.min(Math.ceil(W),this.ox+this.w-1),N=Math.max(Math.floor(X),this.oy),q=Math.min(Math.ceil(Y),this.oy+this.h-1);for(let F=N;F<=q;F++)for(let D=G;D<=H;D++){let L=D+0.5,O=F+0.5;Z(this.fromX(L,O),this.fromY(L,O),D,F)}}shade(J,Q,K,$,Z){let U=uY;this.each(J,Q,K,$,(W,X,Y,G)=>{U.c=0,U.a=1,U.l=0,U.k=0;let H=Z(W,X,U)||U.c;if(H)this.put(Y,G,H,U.a);if(U.k>0)this.add(Y,G,U.l||H,U.k)})}line(J,Q,K,$,Z,U=1){let W=this.cellX(J,Q),X=this.cellY(J,Q),Y=this.cellX(K,$),G=this.cellY(K,$),H=Math.abs(Y-W),N=-Math.abs(G-X),q=W<Y?1:-1,F=X<G?1:-1,D=Math.max(H,-N)||1,L=typeof Z==="function",O=typeof U==="function",E=H+N,R=0;for(;;){let k=R++/D;if(this.put(W,X,L?Z(k):Z,O?U(k):U),W===Y&&X===G)break;let C=2*E;if(C>=N)E+=N,W+=q;if(C<=H)E+=H,X+=F}}polyline(J,Q,K=1){for(let $=1;$<J.length;$++)this.line(J[$-1][0],J[$-1][1],J[$][0],J[$][1],Q,K)}beam(J,Q,K,$,Z,U,W=1){let X=Z/2,Y=K-J,G=$-Q,H=Y*Y+G*G||0.000000001;this.shade(Math.min(J,K)-X,Math.min(Q,$)-X,Math.max(J,K)+X,Math.max(Q,$)+X,(N,q,F)=>{let D=tJ(((N-J)*Y+(q-Q)*G)/H),L=J+Y*D-N,O=Q+G*D-q,E=L*L+O*O;if(E>X*X)return;let R=Math.sqrt(E)/X;F.c=RJ(U,D,R),F.a=RJ(W,D,R)})}circle(J,Q,K,$,Z=1){if(K<0.6)return this.dot(J,Q,RJ($,0,0),RJ(Z,0,0));this.shade(J-K,Q-K,J+K,Q+K,(U,W,X)=>{let Y=U-J,G=W-Q,H=Y*Y+G*G;if(H>K*K)return;let N=Math.sqrt(H)/K,q=Math.atan2(G,Y);X.c=RJ($,N,q),X.a=RJ(Z,N,q)})}ellipse(J,Q,K,$,Z,U=1){if(K<=0||$<=0)return;this.shade(J-K,Q-$,J+K,Q+$,(W,X,Y)=>{let G=(W-J)/K,H=(X-Q)/$,N=G*G+H*H;if(N>1)return;let q=Math.sqrt(N),F=Math.atan2(H,G);Y.c=RJ(Z,q,F),Y.a=RJ(U,q,F)})}ring(J,Q,K,$,Z,U=1){let W=Math.max(0,K-$);this.shade(J-K,Q-K,J+K,Q+K,(X,Y,G)=>{let H=X-J,N=Y-Q,q=H*H+N*N;if(q>K*K||q<W*W)return;let F=$>0?(Math.sqrt(q)-W)/(K-W||1):1,D=Math.atan2(N,H);G.c=RJ(Z,F,D),G.a=RJ(U,F,D)})}arc(J,Q,K,$,Z,U,W,X=1){let Y=U-Z,G=typeof $==="function";this.shade(J-K,Q-K,J+K,Q+K,(H,N,q)=>{let F=H-J,D=N-Q,L=Math.sqrt(F*F+D*D);if(L>K)return;let O=Math.atan2(D,F)-Z;if(O-=Math.floor(O/(Math.PI*2))*Math.PI*2,O>Y)return;let E=O/Y,R=G?$(E):$;if(R<=0||L<K-R)return;let k=(L-(K-R))/R;q.c=RJ(W,E,k),q.a=RJ(X,E,k)})}rect(J,Q,K,$,Z,U=1){if(this.sn===0){let W=Math.round(J),X=Math.round(Q),Y=Math.round(J+K),G=Math.round(Q+$);for(let H=X;H<G;H++)for(let N=W;N<Y;N++)this.put(this.cellX(N,H),this.cellY(N,H),Z,U);return}this.shade(J,Q,J+K,Q+$,(W,X,Y)=>{if(W<J||X<Q||W>=J+K||X>=Q+$)return;Y.c=Z,Y.a=U})}poly(J,Q,K=1){let $=1/0,Z=1/0,U=-1/0,W=-1/0;for(let[Y,G]of J){if(Y<$)$=Y;if(Y>U)U=Y;if(G<Z)Z=G;if(G>W)W=G}let X=J.length;this.shade($,Z,U,W,(Y,G,H)=>{let N=!1;for(let q=0,F=X-1;q<X;F=q++){let[D,L]=J[q],[O,E]=J[F];if(L>G!==E>G&&Y<(O-D)*(G-L)/(E-L)+D)N=!N}if(!N)return;H.c=RJ(Q,Y,G),H.a=RJ(K,Y,G)})}tri(J,Q,K,$,Z,U,W,X=1){this.poly([[J,Q],[K,$],[Z,U]],W,X)}glow(J,Q,K,$,Z=0.5){if(K<1||Z<=0.004)return;let U=this.toX(J,Q),W=this.toY(J,Q),X=Math.floor(U-K),Y=Math.ceil(U+K),G=Math.floor(W-K),H=Math.ceil(W+K);for(let N=G;N<=H;N++){let q=(N+0.5-W)/K;for(let F=X;F<=Y;F++){let D=(F+0.5-U)/K,L=D*D+q*q;if(L>=1)continue;let O=1-Math.sqrt(L);this.add(F,N,$,O*O*Z)}}}glowLine(J,Q,K,$,Z,U,W=0.5){if(Z<1||W<=0.004)return;let X=this.toX(J,Q),Y=this.toY(J,Q),G=this.toX(K,$),H=this.toY(K,$),N=G-X,q=H-Y,F=N*N+q*q||0.000000001,D=Math.floor(Math.min(X,G)-Z),L=Math.ceil(Math.max(X,G)+Z),O=Math.floor(Math.min(Y,H)-Z),E=Math.ceil(Math.max(Y,H)+Z);for(let R=O;R<=E;R++)for(let k=D;k<=L;k++){let C=k+0.5,I=R+0.5,_=tJ(((C-X)*N+(I-Y)*q)/F),V=X+N*_-C,B=Y+q*_-I,w=Math.sqrt(V*V+B*B)/Z;if(w>=1)continue;let v=1-w;this.add(k,R,U,v*v*W)}}glowRing(J,Q,K,$,Z,U=0.5){if($<1||U<=0.004)return;let W=this.toX(J,Q),X=this.toY(J,Q),Y=K+$;for(let G=Math.floor(X-Y);G<=Math.ceil(X+Y);G++)for(let H=Math.floor(W-Y);H<=Math.ceil(W+Y);H++){let N=Math.abs(Math.hypot(H+0.5-W,G+0.5-X)-K)/$;if(N>=1)continue;let q=1-N;this.add(H,G,Z,q*q*U)}}sprite(J,Q,K,$,Z={}){let U=EU.get(J);if(!U)EU.set(J,U=J.map((H)=>[...H]));let W=Z.scale??1,X=Z.a??1,Y=U[0]?.length??0,G={};for(let H=0;H<U.length;H++)for(let N=0;N<U[H].length;N++){let q=U[H][N];if(q==="."||q===" ")continue;let F=Z.tint;if(F===void 0){if(F=G[q],F===void 0)F=G[q]=Q[q]===void 0?0:r0(Q[q])}if(!F)continue;let D=Z.flip?Y-1-N:N,L=Z.flipY?U.length-1-H:H;if(W===1)this.dot(K+D,$+L,F,X);else this.rect(K+D*W,$+L*W,W,W,F,X)}}text(J,Q,K,$,Z={}){let U=Z.font??"mini",W=Z.scale??1,X=Z.a??1,Y=Y6(J,U)*W,G=Math.round(Z.align==="center"?Q-Y/2:Z.align==="right"?Q-Y:Q),H=Math.round(K),N=Z.outline,q=Z.shadow;if(N!==void 0)G6(J,U,(F,D)=>this.rect(G+F*W-1,H+D*W-1,W+2,W+2,N,X));if(q!==void 0)G6(J,U,(F,D)=>this.rect(G+F*W+1,H+D*W+1,W,W,q,X));G6(J,U,(F,D)=>this.rect(G+F*W,H+D*W,W,W,RJ($,F,D),X))}measure(J,Q={}){let K=Q.scale??1;return[Y6(J,Q.font??"mini")*K,M7[Q.font??"mini"].h*K]}mask(J,Q,K,$,Z=1){for(let U=0;U<J.h;U++)for(let W=0;W<J.w;W++)if(J.data[U*J.w+W])this.dot(Q+W,K+U,RJ($,W,U),RJ(Z,W,U))}outline(J,Q,K,$,Z=1){let U=(W,X)=>W>=0&&X>=0&&W<J.w&&X<J.h&&J.data[X*J.w+W];for(let W=-1;W<=J.h;W++)for(let X=-1;X<=J.w;X++)if(!U(X,W)&&(U(X-1,W)||U(X+1,W)||U(X,W-1)||U(X,W+1)))this.dot(Q+X,K+W,RJ($,X,W),RJ(Z,X,W))}}var XK=["....kkkkk...","..kkhhhhhk..",".khhhhhhhhk.",".khhhhhhhhhk",".khhssssshhk",".khsessesshk",".khsessesshk","..ksssssssk.","...kkSSSkk..","..kttttttk..",".kttTttTttk.",".ksttTTttsk.",".kstttttttk.","..kbbbbbbk..","..kppkkppk..","..kppk.kppk.","..kppk.kppk.","..koook.kook","..kkkkk.kkkk"],MU={k:"#17121f",h:"#7a4128",s:"#f3c49d",S:"#c98b6c",e:"#17121f",t:"#5f6f94",T:"#46536f",b:"#8a5a32",p:"#38334a",o:"#6a4030",H:"#a35d34",w:"#ffffff",m:"#a3564a",g:"#e8c060",L:"#7f90b6",O:"#8f5a3f",P:"#4b4560",c:"#f53cd1",C:"#ff8fe6",D:"#a31f8a"},b8={k:"#0e0c14",A:"#e4e6ec",B:"#b6b9c3",C:"#868995",D:"#5c5e6a",E:"#6e707c",F:"#4b4d58",G:"#34353f",J:"#2a2b33",m:"#f53cd1"},L7=["...........kkk..........","..........kAABk.........",".........kAAABJk........",".........kABBJJk........",".........kBBBJCDk.......",".........kBCJDDDk.......",".........kkJJJDk........",".......kkkkABBJCkk......","......kAABCJBCCCkDk.....","......kABBCJCCCmDkDk....","......kBBCDDJCDDDkDk....","......kABCDJDDDDDkk.....",".....kAABDkDDDDJkk......",".....kABCDkDDJJGkk......",".....kABCkJJJGGGkk......","....kJJCDkFFFGGGk.......","....kAJJDkJJJGGGk.......","....kJCJJkABBJGGk.......",".....kJCCkBBCDJJJk......",".....kCCCJBBCDJJDk......",".....kCCCDJCCDkJDDk.....","......kCDDJBCDkDDDk.....",".......kDJJJCDkDDDkk....",".......kJBCJCDkDDDkk....",".......kBDJBCDkCDDkk....","........kJJBCDkCDDk.....","........kBBBCDkCCDDk....","........kBBBCDkCCDDk....",".........kBBCDkJDDDk....","........kBJJJJkCJJJk....","........kBBCCDkCCDDk....","........kBBCDDkCDDk.....","........kBBCDkCCDDk.....","........kBCCDkCCDDk.....","........kBCDDkCDDDk.....",".......kJBCJkkkDJkkkk...",".......kAJJAAAAkCCCCCk..","........kkkkkkkkkkkkk..."];function zU(J,Q=1){let K=J.length*Q,$=J[0].length*Q,Z=new Uint8Array($*K);return J.forEach((U,W)=>[...U].forEach((X,Y)=>{if(X===".")return;for(let G=0;G<Q*Q;G++)Z[(W*Q+(G/Q|0))*$+Y*Q+G%Q]=1})),{w:$,h:K,data:Z}}var lY={1:zU(XK,1),2:zU(L7,1)};function RU(J,Q){let K=J[0].length,$=new Uint32Array(K*J.length);return J.forEach((Z,U)=>[...Z].forEach((W,X)=>$[U*K+X]=W==="."?0:r0(Q[W]))),$}var dY={1:RU(XK,MU),2:RU(L7,b8)};function N6(J=1){J=J===2?2:1;let Q=lY[J],K=-Math.floor(Q.w/2),$=-Q.h;return{mask:Q,pixels:dY[J],x:K,y:$,w:Q.w,h:Q.h,k:J,head:[0,$],chest:[0,J===2?-26:$+11],...J===2?{eyes:[[13,3],[15,3]]}:{}}}function q6(J,Q,K=0,$=0){return{w:J,h:Q,ox:K,oy:$,color:new Uint32Array(J*Q),light:new Uint32Array(J*Q)}}function O6(J){return J.color.fill(0),J.light.fill(0),J}var LU=new WeakMap;function YK(J){let Q=LU.get(J);if(!Q)LU.set(J,Q=new H6(J));return Q.reset()}var BU=0.3,CU=(J)=>Array.isArray(J)&&J.length>0&&J.every((Q)=>typeof Q==="number"||/^#[0-9a-f]{3,8}$/i.test(Q));function IU(J,Q={}){let K={...J.options??{},...Q};for(let[$,Z]of Object.entries(J.options??{}))if(CU(Z)&&CU(Q[$])&&Q[$].length!==Z.length)K[$]=X6(Q[$],Z.length).map(DU);if(J.actor&&!K.actor)K.actor=N6(J.actor===2?2:1);return K}function B7(J,Q={}){let K=J.meta??{},$=IU(K,Q),Z=J.create?J.create($):J,U=K.duration??1,W=0,X=1/0;return{meta:K,options:$,get t(){return W},update(Y){if(W+=Y,!Z.update)return;let G=Math.max(1,Math.ceil(Y*120-0.000000001));for(let H=0;H<G;H++)Z.update(Y/G,$)},draw(Y,G){let H=YK(Y);H.place($.x??0,$.y??0,!!$.flip,$.angle??0),H.fade=X===1/0?1:tJ(1-(W-X)/BU),H.lightK=$.light??1;let N=K.loop?W%U:Math.min(W,U);if(G!=="front"&&Z.drawBack)H.layer="back",Z.drawBack(H,N,$);if(G!=="back")H.layer="front",Z.draw(H,N,$)},stop(){if(X===1/0)X=W},done(){return W-X>=BU||!K.loop&&W>=U}}}function GK(J,Q,K=null,$=1){let Z=J.w*J.h,U=J.color,W=J.light,X=typeof K==="number";for(let Y=0;Y<Z;Y++){let G=U[Y],H=W[Y]&16777215,N,q,F,D,L=G>>>24;if(L===255)N=G&255,q=G>>>8&255,F=G>>>16&255,D=255;else if(K===null)N=G&255,q=G>>>8&255,F=G>>>16&255,D=L;else{let E=X?K:K[Y],R=L/255;N=(G&255)*R+(E&255)*(1-R),q=(G>>>8&255)*R+(E>>>8&255)*(1-R),F=(G>>>16&255)*R+(E>>>16&255)*(1-R),D=255}if(H){let E=(H&255)*$,R=(H>>>8&255)*$,k=(H>>>16&255)*$;if(D<255){let C=D/255,I=N*C+E,_=q*C+R,V=F*C+k,B=Math.min(1,Math.max(C,Math.max(E,R,k)/255));if(B>0)N=Math.min(255,I/B),q=Math.min(255,_/B),F=Math.min(255,V/B),D=B*255}else N=Math.min(255,N+E),q=Math.min(255,q+R),F=Math.min(255,F+k)}let O=Y*4;Q[O]=N,Q[O+1]=q,Q[O+2]=F,Q[O+3]=D}return Q}var qK={};F5(qK,{meta:()=>_7,create:()=>z5,act:()=>V5});var cD=["#fff3a6","#ffe26b","#ff8a2a","#f2561d"].map(r0),cY=["#ffffff","#fff3a6","#ffe26b","#ffc23d","#ff8a2a","#f2561d","#c9281f","#8a1f17","#4a1712"].map(r0),nY=["#7b6f72","#5d5660","#433d48","#2b2630","#1a171e"].map(r0);var D6={SPARK:0,MOTE:1,STREAK:2,FLAKE:3,VAPOUR:4,DUST:5,STAR:6,EMBER:7,SMOKE:8,FIRE:9,BRAND:10,GRIT:11};var nD=new Set([D6.VAPOUR,D6.DUST,D6.SMOKE]);class F6{constructor(){this.list=[]}add(J,Q,K,$,Z,U){this.list.push({x:J,y:Q,r:K,color:r0($),k:Z,life:U,max:U})}update(J){for(let Q=this.list.length-1;Q>=0;Q--)if((this.list[Q].life-=J)<=0)this.list.splice(Q,1)}draw(J){for(let Q of this.list){let K=Q.life/Q.max;J.glow(Q.x,Q.y,Q.r*(0.55+0.45*K),Q.color,Q.k*K*K)}}}var rD=r0("#15131d"),tD=r0("#0d0b14"),eD=r0("#221d33"),JF=r0("#4a4263"),QF=r0("#2b2639"),KF=r0("#211d2d"),$F=r0("#1a1724");var G9=Object.fromEntries(Object.entries(b8).map(([J,Q])=>[J,r0(Q)>>>0])),XF=G9.k,YF=G9.J,GF=G9.m,HF=[G9.A,G9.B,G9.C,G9.D],NF=[G9.E,G9.F,G9.G,G9.G],z9=Math.PI/180;var eJ=(J,Q)=>[J[0]+Q[0],J[1]+Q[1],J[2]+Q[2]],f9=(J,Q)=>[J[0]-Q[0],J[1]-Q[1],J[2]-Q[2]],R9=(J,Q)=>[J[0]*Q,J[1]*Q,J[2]*Q],E6=(J,Q)=>J[0]*Q[0]+J[1]*Q[1]+J[2]*Q[2],A7=(J,Q)=>[J[1]*Q[2]-J[2]*Q[1],J[2]*Q[0]-J[0]*Q[2],J[0]*Q[1]-J[1]*Q[0]],p8=(J)=>Math.hypot(J[0],J[1],J[2]),J9=(J)=>R9(J,1/(p8(J)||0.000001)),y8=(J)=>{let Q=Math.cos(J),K=Math.sin(J);return[Q,0,K,0,1,0,-K,0,Q]},h8=(J)=>{let Q=Math.cos(J),K=Math.sin(J);return[Q,-K,0,K,Q,0,0,0,1]},x8=(J,Q)=>{let K=[,,,,,,,,,];for(let $=0;$<3;$++)for(let Z=0;Z<3;Z++)K[$*3+Z]=J[$*3]*Q[Z]+J[$*3+1]*Q[3+Z]+J[$*3+2]*Q[6+Z];return K},C7=(J,Q)=>[J[0]*Q[0]+J[1]*Q[1]+J[2]*Q[2],J[3]*Q[0]+J[4]*Q[1]+J[5]*Q[2],J[6]*Q[0]+J[7]*Q[1]+J[8]*Q[2]];var sY=(J)=>Math.max(0,Math.min(1,J)),YJ={pelvis:19.7,spine1:2.8,spine2:4.6,shoulderUp:2.5,shoulderOut:5.9,neckUp:4,headUp:3.1,hipDown:1.1,hipOut:2.8,thigh:8.6,shin:8.3,upper:7.6,fore:7.4,turn:36*z9},k7={lean:0,crouch:0,yaw:0,fx:-3,fy:-15,bx:5,by:-15,ffx:-2,ffy:-4,fbx:3,fby:-4};function I7(J,Q,K,$,Z){let U=f9(Q,J),W=p8(U),X=K+$-0.02;if(W>X)U=R9(U,X/W),W=X;let Y=J9(U),G=(K*K-$*$+W*W)/(2*W),H=Math.sqrt(Math.max(0,K*K-G*G)),N=f9(Z,R9(Y,E6(Z,Y)));return N=p8(N)<0.0001?J9(A7(Y,[0,0,1])):J9(N),{joint:eJ(J,eJ(R9(Y,G),R9(N,H))),end:eJ(J,U),u:Y,v:N}}function r9(J,Q){return{t:J,R:Q}}function a9(J,Q,K){let $=J9(f9(Q,J)),Z=f9(K,R9($,E6(K,$)));Z=p8(Z)<0.0001?J9(A7($,[0,0,1])):J9(Z);let U=A7($,Z);return r9(J,[$[0],Z[0],U[0],$[1],Z[1],U[1],$[2],Z[2],U[2]])}var kU=(J)=>W5[J];function iY(J){let Q={...k7,...J},K=Q.lean,$=Q.weapon&&kU(Q.weapon),Z=Q.offWeapon&&kU(Q.offWeapon),U=Q.sa??0,W=Q.wl??1,X=Math.sqrt(Math.max(0,1-W*W))*(Q.wz??1),Y=[Math.cos(U)*W,-Math.sin(U)*W,X],G=[-Math.sin(U),-Math.cos(U),0],H=!!(Q.two&&$),N=Q.fz??(H?3:4.5),q=(Q.fx-k7.fx)/24,F=H?0:(Q.bx-k7.bx)/22,D=YJ.turn+(q>=0?-44*z9*Math.min(1,q):28*z9*Math.min(1,-q*1.8));if(D+=(F>0?34*z9*Math.min(1,F):0)+(Q.twist??0)*4*z9,Q.turn!==void 0)D=Q.turn;let L=YJ.turn+(D-YJ.turn)*0.45,O=Math.atan2(K,13),E=x8(h8(-O*0.25),y8(-L)),R=x8(h8(-O),y8(-D)),k=[Q.ffx,-Q.ffy-1.8,Q.fzz??2.4],C=[Q.fbx,-Q.fby-1.8,Q.bzz??-2.4],I=[K*0.2,YJ.pelvis-Q.crouch,0],_=(f0)=>eJ(I,C7(E,[0,-YJ.hipDown,f0*YJ.hipOut])),V=(YJ.thigh+YJ.shin)*0.995;for(let[f0,T0]of[[1,k],[-1,C]]){let u0=_(f0),ZJ=u0[0]-T0[0],DJ=u0[2]-T0[2],WJ=ZJ*ZJ+DJ*DJ;if(WJ<V*V){let NJ=T0[1]+Math.sqrt(V*V-WJ);if(u0[1]>NJ)I=[I[0],I[1]-(u0[1]-NJ),I[2]]}}let B=eJ(I,[Math.sin(O*0.45)*YJ.spine1,Math.cos(O*0.45)*YJ.spine1,0]),w=eJ(B,[Math.sin(O)*YJ.spine2,Math.cos(O)*YJ.spine2,0]),v=eJ(w,C7(R,[0,YJ.neckUp,0])),j=YJ.turn*0.9+(D-YJ.turn)*0.35,u=O*0.35+(Q.hy??0)*7*z9,b=(Q.hx??0)*7*z9,y=x8(h8(-u-b),y8(-j)),s=eJ(v,C7(y,[0.15,YJ.headUp,0])),r=(f0,T0)=>{let u0=eJ(w,C7(R,[0,YJ.shoulderUp,f0*YJ.shoulderOut])),ZJ=f9(T0,u0),DJ=p8(ZJ);return eJ(u0,R9(J9(ZJ),Math.min(1.8,Math.max(0,DJ-11)*0.35)))},h=[Q.fx,-Q.fy,N],Q0=H?[Q.fx+Y[0]*$.two,-Q.fy+Y[1]*$.two,N+Y[2]*$.two]:[Q.bx,-Q.by,Q.bz??(Q.armsFront?5.5:-4.5)],c=r(1,h),t=r(-1,Q0),z0=(f0,T0,u0,ZJ)=>{let DJ=sY((T0[1]-u0[1]+2)/10),WJ=[-0.55+DJ*1.1,-1+DJ*0.9,f0*(0.45+DJ*0.5)];if(!ZJ)return WJ;let NJ=J9(f9(T0,u0)),kJ=WJ,BJ=1/0;for(let PJ=0;PJ<16;PJ++){let f=PJ/16*Math.PI*2,fJ=J9(A7(NJ,[0.3,1,0.2])),KJ=A7(NJ,fJ),zJ=eJ(R9(fJ,Math.cos(f)),R9(KJ,Math.sin(f))),a=I7(u0,T0,YJ.upper,YJ.fore,zJ),A0=J9(f9(a.end,a.joint)),O0=Math.abs(E6(A0,ZJ))*0.7+(1-E6(J9(WJ),zJ))*0.55;if(O0<BJ)BJ=O0,kJ=zJ}return kJ},X0=$?$.across?G:Y:null,T=H?$.across?G:Y:Z?[Math.cos(Q.sb??Math.PI),-Math.sin(Q.sb??Math.PI),0]:null,x=I7(c,h,YJ.upper,YJ.fore,z0(1,h,c,X0)),p=I7(t,Q0,YJ.upper,YJ.fore,z0(-1,Q0,t,T)),J0=(f0)=>C7(E,[1,0,f0*0.35]),K0=_(1),Z0=_(-1),y0=I7(K0,k,YJ.thigh,YJ.shin,J0(1)),V0=I7(Z0,C,YJ.thigh,YJ.shin,J0(-1)),E0=(f0)=>{let T0=L*0.6+f0*8*z9;return[Math.cos(T0),0,Math.sin(T0)]},i0={pelvis:r9(I,E),waist:r9(B,x8(h8(-O*0.6),y8(-(D+L)/2))),chest:r9(w,R),head:r9(s,y),neck:r9(v,y),upperN:a9(c,x.joint,x.v),foreN:a9(x.joint,x.end,x.v),upperF:a9(t,p.joint,p.v),foreF:a9(p.joint,p.end,p.v),thighN:a9(K0,y0.joint,y0.v),shinN:a9(y0.joint,y0.end,y0.v),thighF:a9(Z0,V0.joint,V0.v),shinF:a9(V0.joint,V0.end,V0.v)};return i0.footN=r9(y0.end,x8(y8(-Math.atan2(E0(1)[2],E0(1)[0])),h8(Q.toeF?-55*z9:0))),i0.footF=r9(V0.end,x8(y8(-Math.atan2(E0(-1)[2],E0(-1)[0])),h8(Q.toeB?-55*z9:0))),{B:i0,W:$,OW:Z,q:Q,axis:Y,side:G,armN:x,armF:p,legN:y0,legF:V0,sN:c,sF:t,hipN:K0,hipF:Z0,turn:D}}var b9=300,t9=240,oY=150,aY=180,AU=new Float32Array(b9*t9),rY=new Float32Array(b9*t9),_U=new Int8Array(b9*t9),tY=new Int8Array(b9*t9),eY=new Int8Array(b9*t9),J5=new Float32Array(b9*t9),Q5=new Float32Array(b9*t9),K5=new Uint32Array(b9*t9),$5=[],qF=J9([-0.55,0.72,0.5]);var PU=0;var wU=0;function Z5(J,Q,K,$,Z,U,W,X){if(wU&&$!==wU)return;if(_U[J]===0)$5.push(J);else if(Q<=AU[J])return;AU[J]=Q,rY[J]=K,_U[J]=$,tY[J]=Z,eY[J]=PU,J5[J]=U,Q5[J]=W,K5[J]=X}var U5={pelvis:1,waist:2,chest:3,neck:4,head:5,face:6,upperN:7,elbowN:8,foreN:9,handN:10,upperF:11,elbowF:12,foreF:13,handF:14,thighN:15,kneeN:16,shinN:17,footN:18,thighF:19,kneeF:20,shinF:21,footF:22,weapon:23,offWeapon:24};var S0=Object.fromEntries(Object.entries({hi:"#ffffff",a:"#e8edf6",b:"#a4afc6",d:"#68748f",gold:"#ffd84a",goldD:"#b8862a",grip:"#7a3a2a",gripD:"#4a2018",wood:"#8a5a32",woodD:"#5a3820",dark:"#3a3448",darkD:"#262033",olive:"#58663f",oliveA:"#7d8c58",oliveD:"#3a4529"}).map(([J,Q])=>[J,r0(Q)>>>0]));function V6(J,Q,K,$){for(let Z=Q;Z<=Q+K+0.01;Z+=0.4){let U=Z-Q,W=U>K-5?Math.max(0,(K-U)/5*$):$;for(let X=-W;X<=W+0.01;X+=0.4)J(Z,X,X<-$*0.4?S0.hi:X>$*0.4?S0.d:S0.a)}}var g8=(J,Q,K,$,Z,U=0.8)=>{for(let W=Q;W<=K;W+=0.4)for(let X=-U;X<=U+0.01;X+=0.4)J(W,X,X>0.1?Z:$)},W5={sword:{two:-4.4,draw(J,Q){let K=Q.two?-6.5:-2.6;g8(J,K,2.2,S0.grip,S0.gripD);for(let $=-1.4;$<=1.4;$+=0.4)J(K-0.4,$,S0.gold);for(let $=-4.6;$<=4.6;$+=0.4)J(2.6,$,Math.abs($)>3.8?S0.goldD:S0.gold),J(3,$,S0.goldD);V6(J,3.2,25,2.2)}},greatsword:{two:-4.8,draw(J){g8(J,-7.2,2.2,S0.grip,S0.gripD);for(let Q=-1.8;Q<=1.8;Q+=0.4)J(-7.6,Q,S0.gold);for(let Q=-6.6;Q<=6.6;Q+=0.4)J(2.6,Q,Math.abs(Q)>5.6?S0.goldD:S0.gold),J(3,Q,S0.goldD);V6(J,3.2,31,3);for(let Q=4;Q<=28;Q+=0.4)J(Q,0,S0.b)}},dagger:{draw(J){g8(J,-2.4,1.8,S0.grip,S0.gripD);for(let Q=-2.6;Q<=2.6;Q+=0.4)J(2.2,Q,S0.goldD);V6(J,2.6,10,1.3)}},spear:{two:-12,draw(J){g8(J,-18,36,S0.wood,S0.woodD,0.5),V6(J,36,11,2);for(let Q=-2.4;Q<=2.4;Q+=0.4)J(36,Q,S0.goldD)}},hammer:{two:-7,draw(J){for(let Q of[-0.8,0,0.8])for(let K=-10;K<=18;K+=0.4)for(let $=-0.8;$<=0.81;$+=0.4)J(K,$,$>0.1?S0.woodD:S0.wood,Q);for(let Q=18;Q<=28;Q+=0.4)for(let K=-9;K<=9;K+=0.4){let $=Math.abs(K)>7.4?K<0?S0.a:S0.d:Q<20?S0.hi:Q>26.4?S0.d:Math.abs(K)<2?S0.gold:S0.b;if(J(Q,K,$,4.5),J(Q,K,$,-4.5),Q<18.4||Q>27.6||Math.abs(K)>8.6)for(let Z=-4;Z<=4;Z+=0.4)J(Q,K,K<0?S0.a:Q>27.6?S0.d:S0.b,Z)}}},scythe:{two:-11,draw(J){g8(J,-16,31,S0.dark,S0.darkD,0.5);for(let Q=0;Q<=28;Q+=0.4){let K=Q/28,$=3.2*(1-K)+0.3,Z=31.5-K*K*12;for(let U=-$;U<=$;U+=0.4)J(Z+U,Q+0.8,U>$*0.3?S0.hi:U<-$*0.4?S0.d:S0.b)}}},claw:{draw(J){for(let Q of[-2.4,0,2.4])for(let K=2;K<=9.5;K+=0.4){let $=(K-2)/7.5,Z=Q+$*$*1.8;if(J(K,Z,$>0.55?S0.hi:S0.a),$<0.6)J(K,Z+0.8,S0.d)}}},bow:{across:!0,draw(J,Q,K){for(let X=-1;X<=1.001;X+=0.025){let Y=X*17,G=6*(1-X*X)-1;J(G,Y,Math.abs(X)>0.85?S0.goldD:S0.wood),J(G+0.8,Y,S0.woodD)}let $=J.at(-1,-17),Z=J.at(-1,17),U=Q.pull?K:J.at(-1,0),W=(X,Y,G)=>{let H=Math.max(2,Math.ceil(p8(f9(Y,X))/0.4)),N=S0.a;for(let q=0;q<=H;q++){let F=eJ(X,R9(f9(Y,X),q/H)),D=Math.round(F[0]),L=Math.round(F[1]),O=(aY-L)*b9+(oY+D);PU=-1,Z5(O,F[2]+0.05,2,U5.weapon,2,D,L,G??N)}};if(W($,U),W(Z,U),Q.nocked){let X=U,Y=J.at(13,0);W(X,Y,S0.wood);for(let G=9;G<=13;G+=0.4)for(let H=-(13-G)*0.45;H<=(13-G)*0.45;H+=0.4)J(G,H,S0.hi)}}},pistol:{across:!0,draw(J){for(let Q=-1;Q<=9.5;Q+=0.4)for(let K=-4.2;K<=-2.4;K+=0.4)J(Q,K,K<-3.6?S0.a:K>-2.9?S0.d:S0.b);for(let Q=-1.2;Q<=1.2;Q+=0.4)for(let K=-2.4;K<=2.4;K+=0.4)J(Q,K,S0.gripD);J(9,-4.6,S0.hi)}},launcher:{two:-9,draw(J){for(let Q=-14;Q<=22;Q+=0.4)for(let K=-6;K<=-1;K+=0.4)J(Q,K,K<-4.8?S0.oliveA:K>-2.2?S0.oliveD:Math.abs(Q-3)<1.4?S0.gold:S0.olive);for(let Q=-6.8;Q<=-0.2;Q+=0.4)J(22.4,Q,S0.b),J(-14.4,Q,S0.d)}},handle:{draw(J){g8(J,-2.6,6,S0.grip,S0.gripD);for(let Q=-1.6;Q<=1.6;Q+=0.4)J(-3,Q,S0.gold),J(6.4,Q,S0.gold)}}};var X5=null;X5=iY({}).B;var HK=38,TU=52,k0=Object.fromEntries(Object.entries({ink:"#0b0a1a",wood:"#724c2e",woodL:"#a0703a",woodD:"#4e331f",straw:"#d2aa55",strawL:"#f0d98a",burlapD:"#86643a",burlap:"#b38b57",burlapL:"#c9a26c",red:"#9a2f3c",redL:"#c4434f",white:"#ffffff"}).map(([J,Q])=>[J,r0(Q)])),RF=["#efe7dc","#c9bfb8","#8f8693","#5a5468"].map(r0),N5=new Uint32Array(HK*TU);(function(){let Q=(Z,U,W)=>{if(Z>=0&&U>=0&&Z<HK&&U<TU)N5[U*HK+Z]=W},K=(Z,U,W,X,Y)=>{for(let G=0;G<X;G++)for(let H=0;H<W;H++)Q(Z+H,U+G,Y)};K(15,38,8,14,k0.ink),K(16,34,6,18,k0.wood),K(16,34,2,18,k0.woodL),K(20,34,2,18,k0.woodD),K(1,18,36,1,k0.ink),K(1,23,36,1,k0.ink),K(1,19,36,4,k0.wood),K(1,19,36,1,k0.woodL),K(1,22,36,1,k0.woodD);for(let[Z,U]of[[0,-1],[33,1]]){K(Z,17,5,8,k0.straw);for(let[W,X,Y]of[[2,16,k0.straw],[3,15,k0.strawL],[1,17,k0.strawL],[2,25,k0.straw],[1,26,k0.strawL],[3,25,k0.burlapD],[2,19,k0.strawL],[3,21,k0.strawL],[1,22,k0.burlapD],[2,23,k0.strawL]])Q(Z+W,X,Y);Q(U<0?Z-1:Z+5,19,k0.straw),Q(U<0?Z-1:Z+5,22,k0.strawL)}let $=(Z,U,W,X)=>{K(Z+1,U,W-2,1,k0.ink),K(Z+1,U+X-1,W-2,1,k0.ink),K(Z,U+1,1,X-2,k0.ink),K(Z+W-1,U+1,1,X-2,k0.ink),K(Z+1,U+1,W-2,X-2,k0.burlap),K(Z+W-4,U+1,3,X-2,k0.burlapD),K(Z+1,U+X-3,W-2,2,k0.burlapD),K(Z+1,U+1,1,X-4,k0.burlapL),K(Z+1,U+1,W-6,1,k0.burlapL);for(let Y=U+2;Y<U+X-2;Y+=3)for(let G=Z+3+Y%2;G<Z+W-4;G+=4)Q(G,Y,k0.burlapD)};$(9,17,20,24);for(let Z=19;Z<36;Z++)for(let U=11;U<27;U++){let W=Math.hypot(U-18.5,Z-27);if(W>4&&W<5.4||W<1.9)Q(U,Z,U+Z<45?k0.redL:k0.red)}for(let Z=10;Z<28;Z++)Q(Z,36,Z&1?k0.woodL:k0.straw),Q(Z,37,Z&1?k0.woodD:k0.wood);for(let[Z,U,W]of[[11,41,k0.straw],[12,42,k0.strawL],[14,41,k0.strawL],[15,42,k0.straw],[23,41,k0.straw],[24,42,k0.strawL],[26,41,k0.straw],[13,43,k0.straw],[25,43,k0.straw]])Q(Z,U,W);$(10,1,18,16);for(let Z of[14,23])for(let U=-2;U<=2;U++)Q(Z+U,7+U,k0.ink),Q(Z-U,7+U,k0.ink);for(let Z=14;Z<24;Z++)Q(Z,12,Z&1?k0.ink:k0.burlapD);for(let Z of[15,18,21])Q(Z,11,k0.ink),Q(Z,13,k0.ink);for(let Z=12;Z<26;Z++)Q(Z,16,Z&1?k0.woodL:k0.straw),Q(Z,17,Z&1?k0.wood:k0.woodD);for(let[Z,U,W]of[[13,0,k0.straw],[15,0,k0.strawL],[18,0,k0.straw],[21,0,k0.strawL],[24,0,k0.straw],[9,4,k0.straw],[28,6,k0.straw],[8,7,k0.strawL],[29,3,k0.strawL]])Q(Z,U,W)})();var q5={flash:[k0.white,1],char:[r0("#1a0c0e"),0.72],ice:[r0("#a8e8ff"),0.72],shadow:[r0("#3a1a70"),0.5],holy:[r0("#fff4c0"),0.5],red:[r0("#ff2040"),0.45],shock:[r0("#8fd6ff"),0.6],poison:[r0("#58c43a"),0.5]},MF=[k0.strawL,k0.straw,k0.straw,k0.burlapD,k0.burlapD];var SU=new Uint8Array(912),O5=new Uint32Array(912);L7.forEach((J,Q)=>[...J].forEach((K,$)=>{if(K!==".")SU[Q*24+$]=1,O5[Q*24+$]=r0(b8[K])}));var D5=new Int16Array(912).fill(-1);for(let J=0;J<38;J++)for(let Q=0;Q<24;Q++){let K=-1,$=1e9;for(let Z=Math.max(0,J-7);Z<Math.min(38,J+8);Z++)for(let U=Math.max(0,Q-7);U<Math.min(24,Q+8);U++){let W=(U-Q)*(U-Q)+(Z-J)*(Z-J);if(SU[Z*24+U]&&W<$)$=W,K=Z*24+U}D5[J*24+Q]=K}var z6={crouch:3,fx:11,fy:-21,bx:9,by:-21,ffx:7,fbx:-7};var _7={name:"Hit flash",desc:"The character takes damage: a white frame, then their own colors flushed red and blinking white, cooling off, while comic hit lines jab in at them.",tags:["impact","hit","damage","hurt","flash","blink","actor","comic","one-shot"],size:[80,64],origin:[40,54],duration:0.5,loop:!1,fps:30,bg:"ground",actor:2,options:{palette:["#14040a","#3a0a14","#6a101c","#a01824","#d42a30","#ff5a50","#ff9a8a"],lines:7,side:1,seed:17}},NK={x:-5,crouch:4,lean:-5,hx:-1,fx:8,fy:-33,bx:-11,by:-27,ffx:9,ffy:-7,fbx:-6},V5={onBody:!0,poses:[[-0.26,{...z6,x:0}],[0,NK,"snap"],[0.16,{...NK,x:-8,crouch:5}],[0.42,{...NK,x:-8,crouch:5,lean:-2,fx:9,fy:-22,bx:6,by:-20,ffy:-4}],[0.86,{...z6,x:0}]],hits:[{t:0,stop:0.07,shake:0.14,amp:2}]},E5=[[0.025,"white"],[0.058,"white2"],[0.125,"red"],[0.158,"rim"],[0.36,"cool"]];function z5(J){let Q=X6(J.palette,7),K=new R7(J.seed),$=J.actor,Z=$.mask,U=$.pixels,W=J.side,[X,Y]=$.chest,G=X+W*12,H=Y-5,N=new F6;N.add(G,H,34,v9,0.6,0.1),N.add(X,Y,30,Q[4],0.5,0.35);let q=new Uint32Array(U.length),F=new Uint32Array(U.length);for(let R=0;R<U.length;R++){if(!U[R])continue;let k=FU(U[R]|4278190080);q[R]=Q[tJ(Math.round(2+k*5),2,6)],F[R]=f8(U[R]|4278190080,Q[4],0.55)}let D=Array.from({length:J.lines},(R,k)=>{return{a:-Math.PI-0.3+(k+K.range(0.25,0.75))/J.lines*(Math.PI+0.6),d:K.range(15,19),len:K.range(6,9),t0:K.range(0,0.04)}}),L=0,O=()=>{for(let[R,k]of E5)if(L<R)return k;return null},E=(R,k)=>R.mask(Z,$.x,$.y,(C,I)=>k(I*Z.w+C));return{update(R){L+=R,N.update(R)},draw(R){let k=O();if(k==="white"||k==="white2")E(R,()=>v9),R.outline(Z,$.x,$.y,k==="white"?Q[6]:Q[5]);else if(k==="red")E(R,(I)=>q[I]),R.outline(Z,$.x,$.y,Q[5]);else if(k==="rim")R.outline(Z,$.x,$.y,v9);else if(k==="cool"){let I=1-(L-0.158)/0.20199999999999999;if(E(R,(_)=>f8(U[_]|4278190080,F[_],I)),I>0.5)R.outline(Z,$.x,$.y,Q[4],(I-0.5)*2)}if(L<0.07){let I=L<0.035?1:1.3,_=L<0.035?0:1;for(let V=0;V<8;V++){let B=V/8*U6+0.2,w=(V%2?4:9)*I;R.line(G+Math.cos(B)*w*0.45*_,H+Math.sin(B)*w*0.45*_,G+Math.cos(B)*w,H+Math.sin(B)*w,(v)=>v<0.45&&!_?v9:v<0.75?Q[6]:Q[4])}if(!_)for(let[V,B]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])R.px(G+V,H+B,v9);R.glow(G,H,14,Q[6],0.5*(1-L/0.07))}for(let I of D){let _=(L-I.t0)/0.16;if(_<0||_>=1)continue;let V=I.d-6*OU.outCubic(_),B=I.len*(1-_),w=Math.cos(I.a),v=Math.sin(I.a)*1.15;if(B<1)continue;let j=(2.8-1.6*_)/2,u=-v*j,b=w*j,y=X+w*(V+B),s=Y+v*(V+B),r=X+w*V,h=Y+v*V;R.poly([[r-w,h-v],[y+u*1.5+w,s+b*1.5+v],[y-u*1.5+w,s-b*1.5+v]],Q[3]),R.poly([[r,h],[y+u,s+b],[y-u,s-b]],_<0.5?v9:Q[6])}let C=Math.exp(-L/0.08);if(C>0.02)R.glow(X,Y,26,k==="white"||k==="white2"?v9:Q[5],0.35*C);N.draw(R)}}}var qW="188";var OW=0,gK=1,DW=2;var x7=1,FW=2,G7=3,H7=0,nJ=1,A9=2,V8=0,g7=1,pK=2,mK=3,uK=4,VW=5;var N7=100,EW=101,zW=102,RW=103,MW=104,LW=200,BW=201,CW=202,IW=203,kW=204,AW=205,_W=206,wW=207,PW=208,TW=209,SW=210,jW=211,vW=212,fW=213,bW=214,yW=0,hW=1,xW=2,lK=3,gW=4,pW=5,mW=6,uW=7,lW=0,dW=1,cW=2,_9=0,dK=1,cK=2,nK=3,sK=4,iK=5,oK=6,aK=7;var E8=301,Z8=302,p7=303,m7=304,l9=1000,QQ=1001,nW=1002,gJ=1003,KQ=1004;var rK=1005;var K9=1006,sW=1007;var q7=1008;var D9=1009,iW=1010,oW=1011,u7=1012,tK=1013,U8=1014,w9=1015,P9=1016,eK=1017,J$=1018,z8=1020,aW=35902,rW=35899,tW=1021,eW=1022,d9=1023,R8=1026,c9=1027,JX=1028,Q$=1029,M8=1030,K$=1031;var $$=1033,$Q=33776,ZQ=33777,UQ=33778,WQ=33779,Z$=35840,U$=35841,W$=35842,X$=35843,Y$=36196,G$=37492,H$=37496,N$=37488,q$=37489,XQ=37490,O$=37491,D$=37808,F$=37809,V$=37810,E$=37811,z$=37812,R$=37813,M$=37814,L$=37815,B$=37816,C$=37817,I$=37818,k$=37819,A$=37820,_$=37821,w$=36492,P$=36494,T$=36495,S$=36283,j$=36284,YQ=36285,v$=36286;var f$=0,QX=1,L8="",GQ="srgb",b$="srgb-linear",y$="linear",HJ="srgb";var KX=512,$X=513,ZX=514,h$=515,UX=516,WX=517,x$=518,g$=519;var p$="300 es",m$=2000;function R5(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var M5={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")M5.Float16Array=Float16Array;function L5(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function W7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function XX(){let J=W7("canvas");return J.style.display="block",J}var jU={},X7=null;function y7(...J){let Q="THREE."+J.shift();if(X7)X7("log",Q,...J);else console.log(Q,...J)}function YX(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let K=J[1];if(K&&K.isStackTrace)J[0]+=" "+K.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function p0(...J){J=YX(J);let Q="THREE."+J.shift();if(X7)X7("warn",Q,...J);else{let K=J[0];if(K&&K.isStackTrace)console.warn(K.getError(Q));else console.warn(Q,...J)}}function g0(...J){J=YX(J);let Q="THREE."+J.shift();if(X7)X7("error",Q,...J);else{let K=J[0];if(K&&K.isStackTrace)console.error(K.getError(Q));else console.error(Q,...J)}}function I9(...J){let Q=J.join(" ");if(Q in jU)return;jU[Q]=!0,p0(...J)}function GX(J,Q,K){return new Promise(function($,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,K);break;default:$()}}setTimeout(U,K)})}var HX={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class n9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let K=this._listeners;if(K[J]===void 0)K[J]=[];if(K[J].indexOf(Q)===-1)K[J].push(Q)}hasEventListener(J,Q){let K=this._listeners;if(K===void 0)return!1;return K[J]!==void 0&&K[J].indexOf(Q)!==-1}removeEventListener(J,Q){let K=this._listeners;if(K===void 0)return;let $=K[J];if($!==void 0){let Z=$.indexOf(Q);if(Z!==-1)$.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let K=Q[J.type];if(K!==void 0){J.target=this;let $=K.slice(0);for(let Z=0,U=$.length;Z<U;Z++)$[Z].call(this,J);J.target=null}}}var hJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var OK=Math.PI/180,t6=180/Math.PI;function B8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,K=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(hJ[J&255]+hJ[J>>8&255]+hJ[J>>16&255]+hJ[J>>24&255]+"-"+hJ[Q&255]+hJ[Q>>8&255]+"-"+hJ[Q>>16&15|64]+hJ[Q>>24&255]+"-"+hJ[K&63|128]+hJ[K>>8&255]+"-"+hJ[K>>16&255]+hJ[K>>24&255]+hJ[$&255]+hJ[$>>8&255]+hJ[$>>16&255]+hJ[$>>24&255]).toLowerCase()}function QJ(J,Q,K){return Math.max(Q,Math.min(K,J))}function B5(J,Q){return(J%Q+Q)%Q}function DK(J,Q,K){return(1-K)*J+K*Q}function HQ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function NQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function NX(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let K=NQ(Q);if(K===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/K,-1)}function qX(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let K=NQ(Q);if(K===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*K)}class n0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,K=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*K+$[6],this.y=$[1]*Q+$[4]*K+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=QJ(this.x,J.x,Q.x),this.y=QJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=QJ(this.x,J,Q),this.y=QJ(this.y,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(QJ(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let K=this.dot(J)/Q;return Math.acos(QJ(K,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,K=this.y-J.y;return Q*Q+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let K=Math.cos(Q),$=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*K-U*$+J.x,this.y=Z*$+U*K+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class s9{constructor(J=0,Q=0,K=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=K,this._w=$}static slerpFlat(J,Q,K,$,Z,U,W){let X=K[$+0],Y=K[$+1],G=K[$+2],H=K[$+3],N=Z[U+0],q=Z[U+1],F=Z[U+2],D=Z[U+3];if(H!==D||X!==N||Y!==q||G!==F){let L=X*N+Y*q+G*F+H*D;if(L<0)N=-N,q=-q,F=-F,D=-D,L=-L;let O=1-W;if(L<0.9995){let E=Math.acos(L),R=Math.sin(E);O=Math.sin(O*E)/R,W=Math.sin(W*E)/R,X=X*O+N*W,Y=Y*O+q*W,G=G*O+F*W,H=H*O+D*W}else{X=X*O+N*W,Y=Y*O+q*W,G=G*O+F*W,H=H*O+D*W;let E=1/Math.sqrt(X*X+Y*Y+G*G+H*H);X*=E,Y*=E,G*=E,H*=E}}J[Q]=X,J[Q+1]=Y,J[Q+2]=G,J[Q+3]=H}static multiplyQuaternionsFlat(J,Q,K,$,Z,U){let W=K[$],X=K[$+1],Y=K[$+2],G=K[$+3],H=Z[U],N=Z[U+1],q=Z[U+2],F=Z[U+3];return J[Q]=W*F+G*H+X*q-Y*N,J[Q+1]=X*F+G*N+Y*H-W*q,J[Q+2]=Y*F+G*q+W*N-X*H,J[Q+3]=G*F-W*H-X*N-Y*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,K,$){return this._x=J,this._y=Q,this._z=K,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:K,_y:$,_z:Z,_order:U}=J,W=Math.cos,X=Math.sin,Y=W(K/2),G=W($/2),H=W(Z/2),N=X(K/2),q=X($/2),F=X(Z/2);switch(U){case"XYZ":this._x=N*G*H+Y*q*F,this._y=Y*q*H-N*G*F,this._z=Y*G*F+N*q*H,this._w=Y*G*H-N*q*F;break;case"YXZ":this._x=N*G*H+Y*q*F,this._y=Y*q*H-N*G*F,this._z=Y*G*F-N*q*H,this._w=Y*G*H+N*q*F;break;case"ZXY":this._x=N*G*H-Y*q*F,this._y=Y*q*H+N*G*F,this._z=Y*G*F+N*q*H,this._w=Y*G*H-N*q*F;break;case"ZYX":this._x=N*G*H-Y*q*F,this._y=Y*q*H+N*G*F,this._z=Y*G*F-N*q*H,this._w=Y*G*H+N*q*F;break;case"YZX":this._x=N*G*H+Y*q*F,this._y=Y*q*H+N*G*F,this._z=Y*G*F-N*q*H,this._w=Y*G*H-N*q*F;break;case"XZY":this._x=N*G*H-Y*q*F,this._y=Y*q*H-N*G*F,this._z=Y*G*F+N*q*H,this._w=Y*G*H+N*q*F;break;default:p0("Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let K=Q/2,$=Math.sin(K);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(K),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,K=Q[0],$=Q[4],Z=Q[8],U=Q[1],W=Q[5],X=Q[9],Y=Q[2],G=Q[6],H=Q[10],N=K+W+H;if(N>0){let q=0.5/Math.sqrt(N+1);this._w=0.25/q,this._x=(G-X)*q,this._y=(Z-Y)*q,this._z=(U-$)*q}else if(K>W&&K>H){let q=2*Math.sqrt(1+K-W-H);this._w=(G-X)/q,this._x=0.25*q,this._y=($+U)/q,this._z=(Z+Y)/q}else if(W>H){let q=2*Math.sqrt(1+W-K-H);this._w=(Z-Y)/q,this._x=($+U)/q,this._y=0.25*q,this._z=(X+G)/q}else{let q=2*Math.sqrt(1+H-K-W);this._w=(U-$)/q,this._x=(Z+Y)/q,this._y=(X+G)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let K=J.dot(Q)+1;if(K<0.00000001)if(K=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=K;else this._x=0,this._y=-J.z,this._z=J.y,this._w=K;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=K;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(QJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let K=this.angleTo(J);if(K===0)return this;let $=Math.min(1,Q/K);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:K,_y:$,_z:Z,_w:U}=J,W=Q._x,X=Q._y,Y=Q._z,G=Q._w;return this._x=K*G+U*W+$*Y-Z*X,this._y=$*G+U*X+Z*W-K*Y,this._z=Z*G+U*Y+K*X-$*W,this._w=U*G-K*W-$*X-Z*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:K,_y:$,_z:Z,_w:U}=J,W=this.dot(J);if(W<0)K=-K,$=-$,Z=-Z,U=-U,W=-W;let X=1-Q;if(W<0.9995){let Y=Math.acos(W),G=Math.sin(Y);X=Math.sin(X*Y)/G,Q=Math.sin(Q*Y)/G,this._x=this._x*X+K*Q,this._y=this._y*X+$*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+U*Q,this._onChangeCallback()}else this._x=this._x*X+K*Q,this._y=this._y*X+$*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+U*Q,this.normalize();return this}slerpQuaternions(J,Q,K){return this.copy(J).slerp(Q,K)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),K=Math.random(),$=Math.sqrt(1-K),Z=Math.sqrt(K);return this.set($*Math.sin(J),$*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class l{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,K=0){this.x=J,this.y=Q,this.z=K}set(J,Q,K){if(K===void 0)K=this.z;return this.x=J,this.y=Q,this.z=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(vU.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(vU.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,K=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*K+Z[6]*$,this.y=Z[1]*Q+Z[4]*K+Z[7]*$,this.z=Z[2]*Q+Z[5]*K+Z[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,K=this.y,$=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*K+Z[11]*$+Z[15]);return this.x=(Z[0]*Q+Z[4]*K+Z[8]*$+Z[12])*U,this.y=(Z[1]*Q+Z[5]*K+Z[9]*$+Z[13])*U,this.z=(Z[2]*Q+Z[6]*K+Z[10]*$+Z[14])*U,this}applyQuaternion(J){let Q=this.x,K=this.y,$=this.z,Z=J.x,U=J.y,W=J.z,X=J.w,Y=2*(U*$-W*K),G=2*(W*Q-Z*$),H=2*(Z*K-U*Q);return this.x=Q+X*Y+U*H-W*G,this.y=K+X*G+W*Y-Z*H,this.z=$+X*H+Z*G-U*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,K=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*K+Z[8]*$,this.y=Z[1]*Q+Z[5]*K+Z[9]*$,this.z=Z[2]*Q+Z[6]*K+Z[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=QJ(this.x,J.x,Q.x),this.y=QJ(this.y,J.y,Q.y),this.z=QJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=QJ(this.x,J,Q),this.y=QJ(this.y,J,Q),this.z=QJ(this.z,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(QJ(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this.z=J.z+(Q.z-J.z)*K,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:K,y:$,z:Z}=J,U=Q.x,W=Q.y,X=Q.z;return this.x=$*X-Z*W,this.y=Z*U-K*X,this.z=K*W-$*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let K=J.dot(this)/Q;return this.copy(J).multiplyScalar(K)}projectOnPlane(J){return FK.copy(this).projectOnVector(J),this.sub(FK)}reflect(J){return this.sub(FK.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let K=this.dot(J)/Q;return Math.acos(QJ(K,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,K=this.y-J.y,$=this.z-J.z;return Q*Q+K*K+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,K){let $=Math.sin(Q)*J;return this.x=$*Math.sin(K),this.y=Math.cos(Q)*J,this.z=$*Math.cos(K),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,K){return this.x=J*Math.sin(Q),this.y=K,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),K=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=K,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,K=Math.sqrt(1-Q*Q);return this.x=K*Math.cos(J),this.y=Q,this.z=K*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var FK=new l,vU=new s9;class l0{static{this.prototype.isMatrix3=!0}constructor(J,Q,K,$,Z,U,W,X,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,K,$,Z,U,W,X,Y)}set(J,Q,K,$,Z,U,W,X,Y){let G=this.elements;return G[0]=J,G[1]=$,G[2]=W,G[3]=Q,G[4]=Z,G[5]=X,G[6]=K,G[7]=U,G[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,K=J.elements;return Q[0]=K[0],Q[1]=K[1],Q[2]=K[2],Q[3]=K[3],Q[4]=K[4],Q[5]=K[5],Q[6]=K[6],Q[7]=K[7],Q[8]=K[8],this}extractBasis(J,Q,K){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),K.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let K=J.elements,$=Q.elements,Z=this.elements,U=K[0],W=K[3],X=K[6],Y=K[1],G=K[4],H=K[7],N=K[2],q=K[5],F=K[8],D=$[0],L=$[3],O=$[6],E=$[1],R=$[4],k=$[7],C=$[2],I=$[5],_=$[8];return Z[0]=U*D+W*E+X*C,Z[3]=U*L+W*R+X*I,Z[6]=U*O+W*k+X*_,Z[1]=Y*D+G*E+H*C,Z[4]=Y*L+G*R+H*I,Z[7]=Y*O+G*k+H*_,Z[2]=N*D+q*E+F*C,Z[5]=N*L+q*R+F*I,Z[8]=N*O+q*k+F*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],K=J[1],$=J[2],Z=J[3],U=J[4],W=J[5],X=J[6],Y=J[7],G=J[8];return Q*U*G-Q*W*Y-K*Z*G+K*W*X+$*Z*Y-$*U*X}invert(){let J=this.elements,Q=J[0],K=J[1],$=J[2],Z=J[3],U=J[4],W=J[5],X=J[6],Y=J[7],G=J[8],H=G*U-W*Y,N=W*X-G*Z,q=Y*Z-U*X,F=Q*H+K*N+$*q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/F;return J[0]=H*D,J[1]=($*Y-G*K)*D,J[2]=(W*K-$*U)*D,J[3]=N*D,J[4]=(G*Q-$*X)*D,J[5]=($*Z-W*Q)*D,J[6]=q*D,J[7]=(K*X-Y*Q)*D,J[8]=(U*Q-K*Z)*D,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,K,$,Z,U,W){let X=Math.cos(Z),Y=Math.sin(Z);return this.set(K*X,K*Y,-K*(X*U+Y*W)+U+J,-$*Y,$*X,-$*(-Y*U+X*W)+W+Q,0,0,1),this}scale(J,Q){return I9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(VK.makeScale(J,Q)),this}rotate(J){return I9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(VK.makeRotation(-J)),this}translate(J,Q){return I9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(VK.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,-K,0,K,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,K=J.elements;for(let $=0;$<9;$++)if(Q[$]!==K[$])return!1;return!0}fromArray(J,Q=0){for(let K=0;K<9;K++)this.elements[K]=J[K+Q];return this}toArray(J=[],Q=0){let K=this.elements;return J[Q]=K[0],J[Q+1]=K[1],J[Q+2]=K[2],J[Q+3]=K[3],J[Q+4]=K[4],J[Q+5]=K[5],J[Q+6]=K[6],J[Q+7]=K[7],J[Q+8]=K[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var VK=new l0,fU=new l0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),bU=new l0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function C5(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,W){if(this.enabled===!1||U===W||!U||!W)return Z;if(this.spaces[U].transfer==="srgb")Z.r=u9(Z.r),Z.g=u9(Z.g),Z.b=u9(Z.b);if(this.spaces[U].primaries!==this.spaces[W].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")Z.r=U7(Z.r),Z.g=U7(Z.g),Z.b=U7(Z.b);return Z},workingToColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},colorSpaceToWorking:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,W){return Z.copy(this.spaces[W].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],K=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:fU,fromXYZ:bU,luminanceCoefficients:K,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:fU,fromXYZ:bU,luminanceCoefficients:K,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var JJ=C5();function u9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function U7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var m8;class u${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let K;if(J instanceof HTMLCanvasElement)K=J;else{if(m8===void 0)m8=W7("canvas");m8.width=J.width,m8.height=J.height;let $=m8.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);K=m8}return K.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=W7("canvas");Q.width=J.width,Q.height=J.height;let K=Q.getContext("2d");K.drawImage(J,0,0,J.width,J.height);let $=K.getImageData(0,0,J.width,J.height),Z=$.data;for(let U=0;U<Z.length;U++)Z[U]=u9(Z[U]/255)*255;return K.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let K=0;K<Q.length;K++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[K]=Math.floor(u9(Q[K]/255)*255);else Q[K]=u9(Q[K]);return{data:Q,width:J.width,height:J.height}}else return p0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var I5=0;class l7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I5++}),this.uuid=B8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let K={uuid:this.uuid,url:""},$=this.data;if($!==null){let Z;if(Array.isArray($)){Z=[];for(let U=0,W=$.length;U<W;U++)if($[U].isDataTexture)Z.push(EK($[U].image));else Z.push(EK($[U]))}else Z=EK($);K.url=Z}if(!Q)J.images[this.uuid]=K;return K}}function EK(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return u$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return p0("Texture: Unable to serialize Texture."),{}}var k5=0,zK=new l;class SJ extends n9{constructor(J=SJ.DEFAULT_IMAGE,Q=SJ.DEFAULT_MAPPING,K=1001,$=1001,Z=1006,U=1008,W=1023,X=1009,Y=SJ.DEFAULT_ANISOTROPY,G=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:k5++}),this.uuid=B8(),this.name="",this.source=new l7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=K,this.wrapT=$,this.magFilter=Z,this.minFilter=U,this.anisotropy=Y,this.format=W,this.internalFormat=null,this.type=X,this.offset=new n0(0,0),this.repeat=new n0(1,1),this.center=new n0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new l0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=G,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zK).x}get height(){return this.source.getSize(zK).y}get depth(){return this.source.getSize(zK).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let K=J[Q];if(K===void 0){p0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){p0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if($&&K&&($.isVector2&&K.isVector2))$.copy(K);else if($&&K&&($.isVector3&&K.isVector3))$.copy(K);else if($&&K&&($.isMatrix3&&K.isMatrix3))$.copy(K);else this[Q]=K}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let K={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)K.userData=this.userData;if(!Q)J.textures[this.uuid]=K;return K}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}SJ.DEFAULT_IMAGE=null;SJ.DEFAULT_MAPPING=300;SJ.DEFAULT_ANISOTROPY=1;class EJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,K=0,$=1){this.x=J,this.y=Q,this.z=K,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,K,$){return this.x=J,this.y=Q,this.z=K,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,K=this.y,$=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*K+U[8]*$+U[12]*Z,this.y=U[1]*Q+U[5]*K+U[9]*$+U[13]*Z,this.z=U[2]*Q+U[6]*K+U[10]*$+U[14]*Z,this.w=U[3]*Q+U[7]*K+U[11]*$+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=QJ(J.w,-1,1);this.w=2*Math.acos(Q);let K=Math.sqrt(1-Q*Q);if(K<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/K,this.y=J.y/K,this.z=J.z/K;return this}setAxisAngleFromRotationMatrix(J){let Q,K,$,Z,U=0.01,W=0.1,X=J.elements,Y=X[0],G=X[4],H=X[8],N=X[1],q=X[5],F=X[9],D=X[2],L=X[6],O=X[10];if(Math.abs(G-N)<0.01&&Math.abs(H-D)<0.01&&Math.abs(F-L)<0.01){if(Math.abs(G+N)<0.1&&Math.abs(H+D)<0.1&&Math.abs(F+L)<0.1&&Math.abs(Y+q+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let R=(Y+1)/2,k=(q+1)/2,C=(O+1)/2,I=(G+N)/4,_=(H+D)/4,V=(F+L)/4;if(R>k&&R>C)if(R<0.01)K=0,$=0.707106781,Z=0.707106781;else K=Math.sqrt(R),$=I/K,Z=_/K;else if(k>C)if(k<0.01)K=0.707106781,$=0,Z=0.707106781;else $=Math.sqrt(k),K=I/$,Z=V/$;else if(C<0.01)K=0.707106781,$=0.707106781,Z=0;else Z=Math.sqrt(C),K=_/Z,$=V/Z;return this.set(K,$,Z,Q),this}let E=Math.sqrt((L-F)*(L-F)+(H-D)*(H-D)+(N-G)*(N-G));if(Math.abs(E)<0.001)E=1;return this.x=(L-F)/E,this.y=(H-D)/E,this.z=(N-G)/E,this.w=Math.acos((Y+q+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=QJ(this.x,J.x,Q.x),this.y=QJ(this.y,J.y,Q.y),this.z=QJ(this.z,J.z,Q.z),this.w=QJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=QJ(this.x,J,Q),this.y=QJ(this.y,J,Q),this.z=QJ(this.z,J,Q),this.w=QJ(this.w,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(QJ(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this.z=J.z+(Q.z-J.z)*K,this.w=J.w+(Q.w-J.w)*K,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class l$ extends n9{constructor(J=1,Q=1,K={}){super();K=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},K),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=K.depth,this.scissor=new EJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new EJ(0,0,J,Q),this.textures=[];let $=K.count;for(let Z=0;Z<$;Z++)this.textures[Z]=new SJ({width:J,height:Q,depth:K.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions(K),this.depthBuffer=K.depthBuffer,this.stencilBuffer=K.stencilBuffer,this.resolveColorBuffer=K.resolveColorBuffer,this.resolveDepthBuffer=K.resolveDepthBuffer,this.resolveStencilBuffer=K.resolveStencilBuffer,this.storeMultisampledColorBuffer=K.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=K.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=K.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=K.depthTexture,this.samples=K.samples,this.multiview=K.multiview,this.useArrayDepthTexture=K.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let K=0;K<this.textures.length;K++)this.textures[K].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,K=1){if(this.width!==J||this.height!==Q||this.depth!==K){this.width=J,this.height=Q,this.depth=K;for(let Z=0,U=this.textures.length;Z<U;Z++){let W=this.textures[Z],X=W.images?W.images[0]:W.image;if(X.width=J,X.height=Q,X.depth=K,W.isData3DTexture!==!0)W.isArrayTexture=X.depth>1}let $=this._depthTexture;if(this.textures.length===0&&$!==null&&$.renderTarget===this)$.image.width=J,$.image.height=Q,$.image.depth=K;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,K=J.textures.length;Q<K;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let $=Object.assign({},J.textures[Q].image);this.textures[Q].source=new l7($)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $9 extends l${constructor(J=1,Q=1,K={}){super(J,Q,K);this.isWebGLRenderTarget=!0}}class qQ extends SJ{constructor(J=null,Q=1,K=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:K,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class d$ extends SJ{constructor(J=null,Q=1,K=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:K,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class VJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,K,$,Z,U,W,X,Y,G,H,N,q,F,D,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,K,$,Z,U,W,X,Y,G,H,N,q,F,D,L)}set(J,Q,K,$,Z,U,W,X,Y,G,H,N,q,F,D,L){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=K,O[12]=$,O[1]=Z,O[5]=U,O[9]=W,O[13]=X,O[2]=Y,O[6]=G,O[10]=H,O[14]=N,O[3]=q,O[7]=F,O[11]=D,O[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new VJ().fromArray(this.elements)}copy(J){let Q=this.elements,K=J.elements;return Q[0]=K[0],Q[1]=K[1],Q[2]=K[2],Q[3]=K[3],Q[4]=K[4],Q[5]=K[5],Q[6]=K[6],Q[7]=K[7],Q[8]=K[8],Q[9]=K[9],Q[10]=K[10],Q[11]=K[11],Q[12]=K[12],Q[13]=K[13],Q[14]=K[14],Q[15]=K[15],this}copyPosition(J){let Q=this.elements,K=J.elements;return Q[12]=K[12],Q[13]=K[13],Q[14]=K[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,K){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),K.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),K.setFromMatrixColumn(this,2),this}makeBasis(J,Q,K){return this.set(J.x,Q.x,K.x,0,J.y,Q.y,K.y,0,J.z,Q.z,K.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,K=J.elements,$=1/u8.setFromMatrixColumn(J,0).length(),Z=1/u8.setFromMatrixColumn(J,1).length(),U=1/u8.setFromMatrixColumn(J,2).length();return Q[0]=K[0]*$,Q[1]=K[1]*$,Q[2]=K[2]*$,Q[3]=0,Q[4]=K[4]*Z,Q[5]=K[5]*Z,Q[6]=K[6]*Z,Q[7]=0,Q[8]=K[8]*U,Q[9]=K[9]*U,Q[10]=K[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,K=J.x,$=J.y,Z=J.z,U=Math.cos(K),W=Math.sin(K),X=Math.cos($),Y=Math.sin($),G=Math.cos(Z),H=Math.sin(Z);if(J.order==="XYZ"){let N=U*G,q=U*H,F=W*G,D=W*H;Q[0]=X*G,Q[4]=-X*H,Q[8]=Y,Q[1]=q+F*Y,Q[5]=N-D*Y,Q[9]=-W*X,Q[2]=D-N*Y,Q[6]=F+q*Y,Q[10]=U*X}else if(J.order==="YXZ"){let N=X*G,q=X*H,F=Y*G,D=Y*H;Q[0]=N+D*W,Q[4]=F*W-q,Q[8]=U*Y,Q[1]=U*H,Q[5]=U*G,Q[9]=-W,Q[2]=q*W-F,Q[6]=D+N*W,Q[10]=U*X}else if(J.order==="ZXY"){let N=X*G,q=X*H,F=Y*G,D=Y*H;Q[0]=N-D*W,Q[4]=-U*H,Q[8]=F+q*W,Q[1]=q+F*W,Q[5]=U*G,Q[9]=D-N*W,Q[2]=-U*Y,Q[6]=W,Q[10]=U*X}else if(J.order==="ZYX"){let N=U*G,q=U*H,F=W*G,D=W*H;Q[0]=X*G,Q[4]=F*Y-q,Q[8]=N*Y+D,Q[1]=X*H,Q[5]=D*Y+N,Q[9]=q*Y-F,Q[2]=-Y,Q[6]=W*X,Q[10]=U*X}else if(J.order==="YZX"){let N=U*X,q=U*Y,F=W*X,D=W*Y;Q[0]=X*G,Q[4]=D-N*H,Q[8]=F*H+q,Q[1]=H,Q[5]=U*G,Q[9]=-W*G,Q[2]=-Y*G,Q[6]=q*H+F,Q[10]=N-D*H}else if(J.order==="XZY"){let N=U*X,q=U*Y,F=W*X,D=W*Y;Q[0]=X*G,Q[4]=-H,Q[8]=Y*G,Q[1]=N*H+D,Q[5]=U*G,Q[9]=q*H-F,Q[2]=F*H-q,Q[6]=W*G,Q[10]=D*H+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(A5,J,_5)}lookAt(J,Q,K){let $=this.elements;if(iJ.subVectors(J,Q),iJ.lengthSq()===0)iJ.z=1;if(iJ.normalize(),e9.crossVectors(K,iJ),e9.lengthSq()===0){if(Math.abs(K.z)===1)iJ.x+=0.0001;else iJ.z+=0.0001;iJ.normalize(),e9.crossVectors(K,iJ)}return e9.normalize(),R6.crossVectors(iJ,e9),$[0]=e9.x,$[4]=R6.x,$[8]=iJ.x,$[1]=e9.y,$[5]=R6.y,$[9]=iJ.y,$[2]=e9.z,$[6]=R6.z,$[10]=iJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let K=J.elements,$=Q.elements,Z=this.elements,U=K[0],W=K[4],X=K[8],Y=K[12],G=K[1],H=K[5],N=K[9],q=K[13],F=K[2],D=K[6],L=K[10],O=K[14],E=K[3],R=K[7],k=K[11],C=K[15],I=$[0],_=$[4],V=$[8],B=$[12],w=$[1],v=$[5],j=$[9],u=$[13],b=$[2],y=$[6],s=$[10],r=$[14],h=$[3],Q0=$[7],c=$[11],t=$[15];return Z[0]=U*I+W*w+X*b+Y*h,Z[4]=U*_+W*v+X*y+Y*Q0,Z[8]=U*V+W*j+X*s+Y*c,Z[12]=U*B+W*u+X*r+Y*t,Z[1]=G*I+H*w+N*b+q*h,Z[5]=G*_+H*v+N*y+q*Q0,Z[9]=G*V+H*j+N*s+q*c,Z[13]=G*B+H*u+N*r+q*t,Z[2]=F*I+D*w+L*b+O*h,Z[6]=F*_+D*v+L*y+O*Q0,Z[10]=F*V+D*j+L*s+O*c,Z[14]=F*B+D*u+L*r+O*t,Z[3]=E*I+R*w+k*b+C*h,Z[7]=E*_+R*v+k*y+C*Q0,Z[11]=E*V+R*j+k*s+C*c,Z[15]=E*B+R*u+k*r+C*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],K=J[4],$=J[8],Z=J[12],U=J[1],W=J[5],X=J[9],Y=J[13],G=J[2],H=J[6],N=J[10],q=J[14],F=J[3],D=J[7],L=J[11],O=J[15],E=X*q-Y*N,R=W*q-Y*H,k=W*N-X*H,C=U*q-Y*G,I=U*N-X*G,_=U*H-W*G;return Q*(D*E-L*R+O*k)-K*(F*E-L*C+O*I)+$*(F*R-D*C+O*_)-Z*(F*k-D*I+L*_)}determinantAffine(){let J=this.elements,Q=J[0],K=J[4],$=J[8],Z=J[1],U=J[5],W=J[9],X=J[2],Y=J[6],G=J[10];return Q*(U*G-W*Y)-K*(Z*G-W*X)+$*(Z*Y-U*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,K){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=K;return this}invert(){let J=this.elements,Q=J[0],K=J[1],$=J[2],Z=J[3],U=J[4],W=J[5],X=J[6],Y=J[7],G=J[8],H=J[9],N=J[10],q=J[11],F=J[12],D=J[13],L=J[14],O=J[15],E=Q*W-K*U,R=Q*X-$*U,k=Q*Y-Z*U,C=K*X-$*W,I=K*Y-Z*W,_=$*Y-Z*X,V=G*D-H*F,B=G*L-N*F,w=G*O-q*F,v=H*L-N*D,j=H*O-q*D,u=N*O-q*L,b=E*u-R*j+k*v+C*w-I*B+_*V;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/b;return J[0]=(W*u-X*j+Y*v)*y,J[1]=($*j-K*u-Z*v)*y,J[2]=(D*_-L*I+O*C)*y,J[3]=(N*I-H*_-q*C)*y,J[4]=(X*w-U*u-Y*B)*y,J[5]=(Q*u-$*w+Z*B)*y,J[6]=(L*k-F*_-O*R)*y,J[7]=(G*_-N*k+q*R)*y,J[8]=(U*j-W*w+Y*V)*y,J[9]=(K*w-Q*j-Z*V)*y,J[10]=(F*I-D*k+O*E)*y,J[11]=(H*k-G*I-q*E)*y,J[12]=(W*B-U*v-X*V)*y,J[13]=(Q*v-K*B+$*V)*y,J[14]=(D*R-F*C-L*E)*y,J[15]=(G*C-H*R+N*E)*y,this}scale(J){let Q=this.elements,K=J.x,$=J.y,Z=J.z;return Q[0]*=K,Q[4]*=$,Q[8]*=Z,Q[1]*=K,Q[5]*=$,Q[9]*=Z,Q[2]*=K,Q[6]*=$,Q[10]*=Z,Q[3]*=K,Q[7]*=$,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],K=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,K,$))}makeTranslation(J,Q,K){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,K,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(1,0,0,0,0,Q,-K,0,0,K,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,0,K,0,0,1,0,0,-K,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,-K,0,0,K,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let K=Math.cos(Q),$=Math.sin(Q),Z=1-K,U=J.x,W=J.y,X=J.z,Y=Z*U,G=Z*W;return this.set(Y*U+K,Y*W-$*X,Y*X+$*W,0,Y*W+$*X,G*W+K,G*X-$*U,0,Y*X-$*W,G*X+$*U,Z*X*X+K,0,0,0,0,1),this}makeScale(J,Q,K){return this.set(J,0,0,0,0,Q,0,0,0,0,K,0,0,0,0,1),this}makeShear(J,Q,K,$,Z,U){return this.set(1,K,Z,0,J,1,U,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,K){let $=this.elements,Z=Q._x,U=Q._y,W=Q._z,X=Q._w,Y=Z+Z,G=U+U,H=W+W,N=Z*Y,q=Z*G,F=Z*H,D=U*G,L=U*H,O=W*H,E=X*Y,R=X*G,k=X*H,C=K.x,I=K.y,_=K.z;return $[0]=(1-(D+O))*C,$[1]=(q+k)*C,$[2]=(F-R)*C,$[3]=0,$[4]=(q-k)*I,$[5]=(1-(N+O))*I,$[6]=(L+E)*I,$[7]=0,$[8]=(F+R)*_,$[9]=(L-E)*_,$[10]=(1-(N+D))*_,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,K){let $=this.elements;J.x=$[12],J.y=$[13],J.z=$[14];let Z=this.determinantAffine();if(Z===0)return K.set(1,1,1),Q.identity(),this;let U=u8.set($[0],$[1],$[2]).length(),W=u8.set($[4],$[5],$[6]).length(),X=u8.set($[8],$[9],$[10]).length();if(Z<0)U=-U;H9.copy(this);let Y=1/U,G=1/W,H=1/X;return H9.elements[0]*=Y,H9.elements[1]*=Y,H9.elements[2]*=Y,H9.elements[4]*=G,H9.elements[5]*=G,H9.elements[6]*=G,H9.elements[8]*=H,H9.elements[9]*=H,H9.elements[10]*=H,Q.setFromRotationMatrix(H9),K.x=U,K.y=W,K.z=X,this}makePerspective(J,Q,K,$,Z,U,W=2000,X=!1){let Y=this.elements,G=2*Z/(Q-J),H=2*Z/(K-$),N=(Q+J)/(Q-J),q=(K+$)/(K-$),F,D;if(X)F=Z/(U-Z),D=U*Z/(U-Z);else if(W===2000)F=-(U+Z)/(U-Z),D=-2*U*Z/(U-Z);else if(W===2001)F=-U/(U-Z),D=-U*Z/(U-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return Y[0]=G,Y[4]=0,Y[8]=N,Y[12]=0,Y[1]=0,Y[5]=H,Y[9]=q,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=D,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,K,$,Z,U,W=2000,X=!1){let Y=this.elements,G=2/(Q-J),H=2/(K-$),N=-(Q+J)/(Q-J),q=-(K+$)/(K-$),F,D;if(X)F=1/(U-Z),D=U/(U-Z);else if(W===2000)F=-2/(U-Z),D=-(U+Z)/(U-Z);else if(W===2001)F=-1/(U-Z),D=-Z/(U-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return Y[0]=G,Y[4]=0,Y[8]=0,Y[12]=N,Y[1]=0,Y[5]=H,Y[9]=0,Y[13]=q,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=D,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,K=J.elements;for(let $=0;$<16;$++)if(Q[$]!==K[$])return!1;return!0}fromArray(J,Q=0){for(let K=0;K<16;K++)this.elements[K]=J[K+Q];return this}toArray(J=[],Q=0){let K=this.elements;return J[Q]=K[0],J[Q+1]=K[1],J[Q+2]=K[2],J[Q+3]=K[3],J[Q+4]=K[4],J[Q+5]=K[5],J[Q+6]=K[6],J[Q+7]=K[7],J[Q+8]=K[8],J[Q+9]=K[9],J[Q+10]=K[10],J[Q+11]=K[11],J[Q+12]=K[12],J[Q+13]=K[13],J[Q+14]=K[14],J[Q+15]=K[15],J}}var u8=new l,H9=new VJ,A5=new l(0,0,0),_5=new l(1,1,1),e9=new l,R6=new l,iJ=new l,yU=new VJ,hU=new s9;class $8{constructor(J=0,Q=0,K=0,$=$8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=K,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,K,$=this._order){return this._x=J,this._y=Q,this._z=K,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,K=!0){let $=J.elements,Z=$[0],U=$[4],W=$[8],X=$[1],Y=$[5],G=$[9],H=$[2],N=$[6],q=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(QJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-G,q),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(N,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-QJ(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(W,q),this._z=Math.atan2(X,Y);else this._y=Math.atan2(-H,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(QJ(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-H,q),this._z=Math.atan2(-U,Y);else this._y=0,this._z=Math.atan2(X,Z);break;case"ZYX":if(this._y=Math.asin(-QJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(N,q),this._z=Math.atan2(X,Z);else this._x=0,this._z=Math.atan2(-U,Y);break;case"YZX":if(this._z=Math.asin(QJ(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-G,Y),this._y=Math.atan2(-H,Z);else this._x=0,this._y=Math.atan2(W,q);break;case"XZY":if(this._z=Math.asin(-QJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(N,Y),this._y=Math.atan2(W,Z);else this._x=Math.atan2(-G,q),this._y=0;break;default:p0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,K===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,K){return yU.makeRotationFromQuaternion(J),this.setFromRotationMatrix(yU,Q,K)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return hU.setFromEuler(this),this.setFromQuaternion(hU,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$8.DEFAULT_ORDER="XYZ";class OQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var w5=0,xU=new l,l8=new s9,y9=new VJ,M6=new l,w7=new l,P5=new l,T5=new s9,gU=new l(1,0,0),pU=new l(0,1,0),mU=new l(0,0,1),uU={type:"added"},S5={type:"removed"},d8={type:"childadded",child:null},RK={type:"childremoved",child:null},MK=!0,LK=!0;class aJ extends n9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:w5++}),this.uuid=B8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=aJ.DEFAULT_UP.clone();let J=new l,Q=new $8,K=new s9,$=new l(1,1,1);function Z(){K.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion(K,void 0,!1)}Q._onChange(Z),K._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:K},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new VJ},normalMatrix:{value:new l0}}),this.matrix=new VJ,this.matrixWorld=new VJ,this.matrixAutoUpdate=MK,this.matrixWorldAutoUpdate=LK,this.matrixWorldNeedsUpdate=!1,this.layers=new OQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return l8.setFromAxisAngle(J,Q),this.quaternion.multiply(l8),this}rotateOnWorldAxis(J,Q){return l8.setFromAxisAngle(J,Q),this.quaternion.premultiply(l8),this}rotateX(J){return this.rotateOnAxis(gU,J)}rotateY(J){return this.rotateOnAxis(pU,J)}rotateZ(J){return this.rotateOnAxis(mU,J)}translateOnAxis(J,Q){return xU.copy(J).applyQuaternion(this.quaternion),this.position.add(xU.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(gU,J)}translateY(J){return this.translateOnAxis(pU,J)}translateZ(J){return this.translateOnAxis(mU,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(y9.copy(this.matrixWorld).invert())}lookAt(J,Q,K){if(J.isVector3)M6.copy(J);else M6.set(J,Q,K);let $=this.parent;if(this.updateWorldMatrix(!0,!1),w7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)y9.lookAt(w7,M6,this.up);else y9.lookAt(M6,w7,this.up);if(this.quaternion.setFromRotationMatrix(y9),$)y9.extractRotation($.matrixWorld),l8.setFromRotationMatrix(y9),this.quaternion.premultiply(l8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return g0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(uU),d8.child=J,this.dispatchEvent(d8),d8.child=null;else g0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let K=0;K<arguments.length;K++)this.remove(arguments[K]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(S5),RK.child=J,this.dispatchEvent(RK),RK.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),y9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),y9.multiply(J.parent.matrixWorld);return J.applyMatrix4(y9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(uU),d8.child=J,this.dispatchEvent(d8),d8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let K=0,$=this.children.length;K<$;K++){let U=this.children[K].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,K=[]){if(this[J]===Q)K.push(this);let $=this.children;for(let Z=0,U=$.length;Z<U;Z++)$[Z].getObjectsByProperty(J,Q,K);return K}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(w7,J,P5),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(w7,T5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let K=0,$=Q.length;K<$;K++)Q[K].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let K=0,$=Q.length;K<$;K++)Q[K].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:K,z:$}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*K-Z[8]*$,Z[13]+=K-Z[1]*Q-Z[5]*K-Z[9]*$,Z[14]+=$-Z[2]*Q-Z[6]*K-Z[10]*$}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let K=0,$=Q.length;K<$;K++)Q[K].updateMatrixWorld(J)}updateWorldMatrix(J,Q,K=!1){let $=this.parent;if(J===!0&&$!==null){if($.updateWorldMatrix(!0,!1)===!0)K=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||K){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,K=!0}if(Q===!0){let Z=this.children;for(let U=0,W=Z.length;U<W;U++)Z[U].updateWorldMatrix(!1,!0,K)}return K}toJSON(J){let Q=J===void 0||typeof J==="string",K={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},K.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,$.name=this.name,$.castShadow=this.castShadow,$.receiveShadow=this.receiveShadow,$.visible=this.visible,$.frustumCulled=this.frustumCulled,$.renderOrder=this.renderOrder,$.static=this.static,$.matrixAutoUpdate=this.matrixAutoUpdate,$.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.pivot!==null)$.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)$.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)$.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)$.count=this.count;if(this.isInstancedMesh){if($.type="InstancedMesh",$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)$.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.geometryInfo=this._geometryInfo.map((W)=>({...W,boundingBox:W.boundingBox?W.boundingBox.toJSON():void 0,boundingSphere:W.boundingSphere?W.boundingSphere.toJSON():void 0})),$.instanceInfo=this._instanceInfo.map((W)=>({...W})),$.availableInstanceIds=this._availableInstanceIds.slice(),$.availableGeometryIds=this._availableGeometryIds.slice(),$.nextIndexStart=this._nextIndexStart,$.nextVertexStart=this._nextVertexStart,$.geometryCount=this._geometryCount,$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.matricesTexture=this._matricesTexture.toJSON(J),$.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)$.boundingBox=this.boundingBox.toJSON()}function Z(W,X){if(W[X.uuid]===void 0)W[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=Z(J.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let X=W.shapes;if(Array.isArray(X))for(let Y=0,G=X.length;Y<G;Y++){let H=X[Y];Z(J.shapes,H)}else Z(J.shapes,X)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let X=0,Y=this.material.length;X<Y;X++)W.push(Z(J.materials,this.material[X]));$.material=W}else $.material=Z(J.materials,this.material);if(this.children.length>0){$.children=[];for(let W=0;W<this.children.length;W++)$.children.push(this.children[W].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let W=0;W<this.animations.length;W++){let X=this.animations[W];$.animations.push(Z(J.animations,X))}}if(Q){let W=U(J.geometries),X=U(J.materials),Y=U(J.textures),G=U(J.images),H=U(J.shapes),N=U(J.skeletons),q=U(J.animations),F=U(J.nodes);if(W.length>0)K.geometries=W;if(X.length>0)K.materials=X;if(Y.length>0)K.textures=Y;if(G.length>0)K.images=G;if(H.length>0)K.shapes=H;if(N.length>0)K.skeletons=N;if(q.length>0)K.animations=q;if(F.length>0)K.nodes=F}return K.object=$,K;function U(W){let X=[];for(let Y in W){let G=W[Y];delete G.metadata,X.push(G)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let K=0;K<J.children.length;K++){let $=J.children[K];this.add($.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return I9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),MK}static set DEFAULT_MATRIX_AUTO_UPDATE(J){I9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),MK=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return I9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),LK}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){I9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),LK=J}}aJ.DEFAULT_UP=new l(0,1,0);class m9 extends aJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var j5={type:"move"};class d7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new m9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new m9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new l,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new l;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new m9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new l,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new l,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let K of J.hand.values())this._getHandJoint(Q,K)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,K){let $=null,Z=null,U=null,W=this._targetRay,X=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){U=!0;for(let D of J.hand.values()){let L=Q.getJointPose(D,K),O=this._getHandJoint(Y,D);if(L!==null)O.matrix.fromArray(L.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=L.radius;O.visible=L!==null}let G=Y.joints["index-finger-tip"],H=Y.joints["thumb-tip"],N=G.position.distanceTo(H.position),q=0.02,F=0.005;if(Y.inputState.pinching&&N>q+F)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&N<=q-F)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,K),Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(W!==null){if($=Q.getPose(J.targetRaySpace,K),$===null&&Z!==null)$=Z;if($!==null){if(W.matrix.fromArray($.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,$.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy($.linearVelocity);else W.hasLinearVelocity=!1;if($.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy($.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(j5)}}}if(W!==null)W.visible=$!==null;if(X!==null)X.visible=Z!==null;if(Y!==null)Y.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let K=new m9;K.matrixAutoUpdate=!1,K.visible=!1,J.joints[Q.jointName]=K,J.add(K)}return J.joints[Q.jointName]}}var OX={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},N9={h:0,s:0,l:0},N8={h:0,s:0,l:0};function BK(J,Q,K){if(K<0)K+=1;if(K>1)K-=1;if(K<0.16666666666666666)return J+(Q-J)*6*K;if(K<0.5)return Q;if(K<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-K);return J}class d0{constructor(J,Q,K){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,K)}set(J,Q,K){if(Q===void 0&&K===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,K);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,JJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,K,$=JJ.workingColorSpace){return this.r=J,this.g=Q,this.b=K,JJ.colorSpaceToWorking(this,$),this}setHSL(J,Q,K,$=JJ.workingColorSpace){if(J=B5(J,1),Q=QJ(Q,0,1),K=QJ(K,0,1),Q===0)this.r=this.g=this.b=K;else{let Z=K<=0.5?K*(1+Q):K+Q-K*Q,U=2*K-Z;this.r=BK(U,Z,J+0.3333333333333333),this.g=BK(U,Z,J),this.b=BK(U,Z,J-0.3333333333333333)}return JJ.colorSpaceToWorking(this,$),this}setStyle(J,Q="srgb"){function K(Z){if(Z===void 0)return;if(parseFloat(Z)<1)p0("Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=$[1],W=$[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return K(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return K(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return K(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:p0("Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=$[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else p0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let K=OX[J.toLowerCase()];if(K!==void 0)this.setHex(K,Q);else p0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=u9(J.r),this.g=u9(J.g),this.b=u9(J.b),this}copyLinearToSRGB(J){return this.r=U7(J.r),this.g=U7(J.g),this.b=U7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return JJ.workingToColorSpace(xJ.copy(this),J),Math.round(QJ(xJ.r*255,0,255))*65536+Math.round(QJ(xJ.g*255,0,255))*256+Math.round(QJ(xJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=JJ.workingColorSpace){JJ.workingToColorSpace(xJ.copy(this),Q);let{r:K,g:$,b:Z}=xJ,U=Math.max(K,$,Z),W=Math.min(K,$,Z),X,Y,G=(W+U)/2;if(W===U)X=0,Y=0;else{let H=U-W;switch(Y=G<=0.5?H/(U+W):H/(2-U-W),U){case K:X=($-Z)/H+($<Z?6:0);break;case $:X=(Z-K)/H+2;break;case Z:X=(K-$)/H+4;break}X/=6}return J.h=X,J.s=Y,J.l=G,J}getRGB(J,Q=JJ.workingColorSpace){return JJ.workingToColorSpace(xJ.copy(this),Q),J.r=xJ.r,J.g=xJ.g,J.b=xJ.b,J}getStyle(J="srgb"){JJ.workingToColorSpace(xJ.copy(this),J);let{r:Q,g:K,b:$}=xJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${K.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(K*255)},${Math.round($*255)})`}offsetHSL(J,Q,K){return this.getHSL(N9),this.setHSL(N9.h+J,N9.s+Q,N9.l+K)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,K){return this.r=J.r+(Q.r-J.r)*K,this.g=J.g+(Q.g-J.g)*K,this.b=J.b+(Q.b-J.b)*K,this}lerpHSL(J,Q){if(this.getHSL(N9),J.getHSL(N8),N9.s===0)N9.h=N8.h;if(N8.s===0)N8.h=N9.h;let K=DK(N9.h,N8.h,Q),$=DK(N9.s,N8.s,Q),Z=DK(N9.l,N8.l,Q);return this.setHSL(K,$,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,K=this.g,$=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*K+Z[6]*$,this.g=Z[1]*Q+Z[4]*K+Z[7]*$,this.b=Z[2]*Q+Z[5]*K+Z[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var xJ=new d0;d0.NAMES=OX;class DQ extends aJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $8,this.environmentIntensity=1,this.environmentRotation=new $8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var q9=new l,h9=new l,CK=new l,x9=new l,c8=new l,n8=new l,lU=new l,IK=new l,kK=new l,AK=new l,_K=new EJ,wK=new EJ,PK=new EJ;class C9{constructor(J=new l,Q=new l,K=new l){this.a=J,this.b=Q,this.c=K}static getNormal(J,Q,K,$){$.subVectors(K,Q),q9.subVectors(J,Q),$.cross(q9);let Z=$.lengthSq();if(Z>0)return $.multiplyScalar(1/Math.sqrt(Z));return $.set(0,0,0)}static getBarycoord(J,Q,K,$,Z){q9.subVectors($,Q),h9.subVectors(K,Q),CK.subVectors(J,Q);let U=q9.dot(q9),W=q9.dot(h9),X=q9.dot(CK),Y=h9.dot(h9),G=h9.dot(CK),H=U*Y-W*W;if(H===0)return Z.set(0,0,0),null;let N=1/H,q=(Y*X-W*G)*N,F=(U*G-W*X)*N;return Z.set(1-q-F,F,q)}static containsPoint(J,Q,K,$){if(this.getBarycoord(J,Q,K,$,x9)===null)return!1;return x9.x>=0&&x9.y>=0&&x9.x+x9.y<=1}static getInterpolation(J,Q,K,$,Z,U,W,X){if(this.getBarycoord(J,Q,K,$,x9)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(Z,x9.x),X.addScaledVector(U,x9.y),X.addScaledVector(W,x9.z),X}static getInterpolatedAttribute(J,Q,K,$,Z,U){return _K.setScalar(0),wK.setScalar(0),PK.setScalar(0),_K.fromBufferAttribute(J,Q),wK.fromBufferAttribute(J,K),PK.fromBufferAttribute(J,$),U.setScalar(0),U.addScaledVector(_K,Z.x),U.addScaledVector(wK,Z.y),U.addScaledVector(PK,Z.z),U}static isFrontFacing(J,Q,K,$){return q9.subVectors(K,Q),h9.subVectors(J,Q),q9.cross(h9).dot($)<0}set(J,Q,K){return this.a.copy(J),this.b.copy(Q),this.c.copy(K),this}setFromPointsAndIndices(J,Q,K,$){return this.a.copy(J[Q]),this.b.copy(J[K]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,K,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,K),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return q9.subVectors(this.c,this.b),h9.subVectors(this.a,this.b),q9.cross(h9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return C9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return C9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,K,$,Z){return C9.getInterpolation(J,this.a,this.b,this.c,Q,K,$,Z)}containsPoint(J){return C9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return C9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let K=this.a,$=this.b,Z=this.c,U,W;c8.subVectors($,K),n8.subVectors(Z,K),IK.subVectors(J,K);let X=c8.dot(IK),Y=n8.dot(IK);if(X<=0&&Y<=0)return Q.copy(K);kK.subVectors(J,$);let G=c8.dot(kK),H=n8.dot(kK);if(G>=0&&H<=G)return Q.copy($);let N=X*H-G*Y;if(N<=0&&X>=0&&G<=0&&X-G>0)return U=X/(X-G),Q.copy(K).addScaledVector(c8,U);AK.subVectors(J,Z);let q=c8.dot(AK),F=n8.dot(AK);if(F>=0&&q<=F)return Q.copy(Z);let D=q*Y-X*F;if(D<=0&&Y>=0&&F<=0)return W=Y/(Y-F),Q.copy(K).addScaledVector(n8,W);let L=G*F-q*H;if(L<=0&&H-G>=0&&q-F>=0)return lU.subVectors(Z,$),W=(H-G)/(H-G+(q-F)),Q.copy($).addScaledVector(lU,W);let O=1/(L+D+N);return U=D*O,W=N*O,Q.copy(K).addScaledVector(c8,U).addScaledVector(n8,W)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class C8{constructor(J=new l(1/0,1/0,1/0),Q=new l(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,K=J.length;Q<K;Q+=3)this.expandByPoint(O9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,K=J.count;Q<K;Q++)this.expandByPoint(O9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,K=J.length;Q<K;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let K=O9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(K),this.max.copy(J).add(K),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let K=J.geometry;if(K!==void 0){let Z=K.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let U=0,W=Z.count;U<W;U++){if(J.isMesh===!0)J.getVertexPosition(U,O9);else O9.fromBufferAttribute(Z,U);O9.applyMatrix4(J.matrixWorld),this.expandByPoint(O9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();L6.copy(J.boundingBox)}else{if(K.boundingBox===null)K.computeBoundingBox();L6.copy(K.boundingBox)}L6.applyMatrix4(J.matrixWorld),this.union(L6)}}let $=J.children;for(let Z=0,U=$.length;Z<U;Z++)this.expandByObject($[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,O9),O9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,K;if(J.normal.x>0)Q=J.normal.x*this.min.x,K=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,K=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,K+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,K+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,K+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,K+=J.normal.z*this.min.z;return Q<=-J.constant&&K>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(P7),B6.subVectors(this.max,P7),s8.subVectors(J.a,P7),i8.subVectors(J.b,P7),o8.subVectors(J.c,P7),!TK(v5,s8,i8,o8,B6))return!1;J8.subVectors(i8,s8),Q8.subVectors(o8,i8),q8.subVectors(s8,o8);let Q=[0,-J8.z,J8.y,0,-Q8.z,Q8.y,0,-q8.z,q8.y,J8.z,0,-J8.x,Q8.z,0,-Q8.x,q8.z,0,-q8.x,-J8.y,J8.x,0,-Q8.y,Q8.x,0,-q8.y,q8.x,0];if(!TK(Q,s8,i8,o8,B6))return!1;return C6.crossVectors(J8,Q8),Q=[C6.x,C6.y,C6.z],TK(Q,s8,i8,o8,B6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,O9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(O9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return g9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),g9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),g9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),g9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),g9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),g9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),g9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),g9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(g9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var g9=[new l,new l,new l,new l,new l,new l,new l,new l],O9=new l,L6=new C8,s8=new l,i8=new l,o8=new l,J8=new l,Q8=new l,q8=new l,P7=new l,B6=new l,C6=new l,O8=new l,v5=[1,0,0,0,1,0,0,0,1];function TK(J,Q,K,$,Z){for(let U=0,W=J.length-3;U<=W;U+=3){O8.fromArray(J,U);let X=Z.x*Math.abs(O8.x)+Z.y*Math.abs(O8.y)+Z.z*Math.abs(O8.z),Y=Q.dot(O8),G=K.dot(O8),H=$.dot(O8);if(Math.max(-Math.max(Y,G,H),Math.min(Y,G,H))>X)return!1}return!0}var IJ=new l,I6=new n0,f5=0;class k9 extends n9{constructor(J,Q,K=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=K,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?NQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,K){J*=this.itemSize,K*=Q.itemSize;for(let $=0,Z=this.itemSize;$<Z;$++)this.array[J+$]=Q.array[K+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,K=this.count;Q<K;Q++)I6.fromBufferAttribute(this,Q),I6.applyMatrix3(J),this.setXY(Q,I6.x,I6.y);else if(this.itemSize===3)for(let Q=0,K=this.count;Q<K;Q++)IJ.fromBufferAttribute(this,Q),IJ.applyMatrix3(J),this.setXYZ(Q,IJ.x,IJ.y,IJ.z);return this}applyMatrix4(J){for(let Q=0,K=this.count;Q<K;Q++)IJ.fromBufferAttribute(this,Q),IJ.applyMatrix4(J),this.setXYZ(Q,IJ.x,IJ.y,IJ.z);return this}applyNormalMatrix(J){for(let Q=0,K=this.count;Q<K;Q++)IJ.fromBufferAttribute(this,Q),IJ.applyNormalMatrix(J),this.setXYZ(Q,IJ.x,IJ.y,IJ.z);return this}transformDirection(J){for(let Q=0,K=this.count;Q<K;Q++)IJ.fromBufferAttribute(this,Q),IJ.transformDirection(J),this.setXYZ(Q,IJ.x,IJ.y,IJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let K=this.array[J*this.itemSize+Q];if(this.normalized)K=this._denormalize(K);return K}setComponent(J,Q,K){if(this.normalized)K=this._normalize(K);return this.array[J*this.itemSize+Q]=K,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=K,this}setXYZ(J,Q,K,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),K=this._normalize(K),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=K,this.array[J+2]=$,this}setXYZW(J,Q,K,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),K=this._normalize(K),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=K,this.array[J+2]=$,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):NX(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):qX(J,this.array)}}class FQ extends k9{constructor(J,Q,K){super(new Uint16Array(J),Q,K)}}class VQ extends k9{constructor(J,Q,K){super(new Uint32Array(J),Q,K)}}class jJ extends k9{constructor(J,Q,K){super(new Float32Array(J),Q,K)}}var b5=new C8,T7=new l,SK=new l;class I8{constructor(J=new l,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let K=this.center;if(Q!==void 0)K.copy(Q);else b5.setFromPoints(J).getCenter(K);let $=0;for(let Z=0,U=J.length;Z<U;Z++)$=Math.max($,K.distanceToSquared(J[Z]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let K=this.center.distanceToSquared(J);if(Q.copy(J),K>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;T7.subVectors(J,this.center);let Q=T7.lengthSq();if(Q>this.radius*this.radius){let K=Math.sqrt(Q),$=(K-this.radius)*0.5;this.center.addScaledVector(T7,$/K),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else SK.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(T7.copy(J.center).add(SK)),this.expandByPoint(T7.copy(J.center).sub(SK));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var y5=0,Q9=new VJ,jK=new aJ,a8=new l,oJ=new C8,S7=new C8,M9=new l,k6=new l,A6=new l;class lJ extends n9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y5++}),this.uuid=B8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((R5(J))?VQ:FQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,K=0){this.groups.push({start:J,count:Q,materialIndex:K})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let K=this.attributes.normal;if(K!==void 0){let Z=new l0().getNormalMatrix(J);K.applyNormalMatrix(Z),K.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return Q9.makeRotationFromQuaternion(J),this.applyMatrix4(Q9),this}rotateX(J){return Q9.makeRotationX(J),this.applyMatrix4(Q9),this}rotateY(J){return Q9.makeRotationY(J),this.applyMatrix4(Q9),this}rotateZ(J){return Q9.makeRotationZ(J),this.applyMatrix4(Q9),this}translate(J,Q,K){return Q9.makeTranslation(J,Q,K),this.applyMatrix4(Q9),this}scale(J,Q,K){return Q9.makeScale(J,Q,K),this.applyMatrix4(Q9),this}lookAt(J){return jK.lookAt(J),jK.updateMatrix(),this.applyMatrix4(jK.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a8).negate(),this.translate(a8.x,a8.y,a8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let K=[];for(let $=0,Z=J.length;$<Z;$++){let U=J[$];K.push(U.x,U.y,U.z||0)}this.setAttribute("position",new jJ(K,3))}else{let K=Math.min(J.length,Q.count);for(let $=0;$<K;$++){let Z=J[$];Q.setXYZ($,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)p0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new C8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){g0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new l(-1/0,-1/0,-1/0),new l(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let K=0,$=Q.length;K<$;K++){let Z=Q[K];if(oJ.setFromBufferAttribute(Z),this.morphTargetsRelative)k6.addVectors(this.boundingBox.min,oJ.min),A6.addVectors(this.boundingBox.max,oJ.max),this.boundingBox.expandByPoint(k6),this.boundingBox.expandByPoint(A6);else this.boundingBox.expandByPoint(oJ.min),this.boundingBox.expandByPoint(oJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))g0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new I8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){g0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new l,1/0);return}if(J){let K=this.boundingSphere.center;if(oJ.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let W=Q[Z];if(S7.setFromBufferAttribute(W),this.morphTargetsRelative)k6.addVectors(oJ.min,S7.min),A6.addVectors(oJ.max,S7.max),oJ.expandByPoint(k6),oJ.expandByPoint(A6);else oJ.expandByPoint(S7.min),oJ.expandByPoint(S7.max)}oJ.getCenter(K);let $=0;for(let Z=0,U=J.count;Z<U;Z++)M9.fromBufferAttribute(J,Z),$=Math.max($,K.distanceToSquared(M9));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let W=Q[Z],X=this.morphTargetsRelative;for(let Y=0,G=W.count;Y<G;Y++){if(M9.fromBufferAttribute(W,Y),X)a8.fromBufferAttribute(J,Y),M9.add(a8);$=Math.max($,K.distanceToSquared(M9))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))g0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){g0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:K,normal:$,uv:Z}=Q,U=this.getAttribute("tangent");if(U===void 0||U.count!==K.count)U=new k9(new Float32Array(4*K.count),4),this.setAttribute("tangent",U);let W=[],X=[],Y=new Uint8Array(K.count);for(let B=0;B<K.count;B++)W[B]=new l,X[B]=new l;let G=new l,H=new l,N=new l,q=new n0,F=new n0,D=new n0,L=new l,O=new l;function E(B,w,v){Y[B]=Y[w]=Y[v]=1,G.fromBufferAttribute(K,B),H.fromBufferAttribute(K,w),N.fromBufferAttribute(K,v),q.fromBufferAttribute(Z,B),F.fromBufferAttribute(Z,w),D.fromBufferAttribute(Z,v),H.sub(G),N.sub(G),F.sub(q),D.sub(q);let j=1/(F.x*D.y-D.x*F.y);if(!isFinite(j))return;L.copy(H).multiplyScalar(D.y).addScaledVector(N,-F.y).multiplyScalar(j),O.copy(N).multiplyScalar(F.x).addScaledVector(H,-D.x).multiplyScalar(j),W[B].add(L),W[w].add(L),W[v].add(L),X[B].add(O),X[w].add(O),X[v].add(O)}let R=this.groups;if(R.length===0)R=[{start:0,count:J.count}];for(let B=0,w=R.length;B<w;++B){let v=R[B],j=v.start,u=v.count;for(let b=j,y=Math.min(J.count,j+u);b<y;b+=3)E(J.getX(b+0),J.getX(b+1),J.getX(b+2))}let k=new l,C=new l,I=new l,_=new l;function V(B){I.fromBufferAttribute($,B),_.copy(I);let w=W[B];if(k.copy(w),k.sub(I.multiplyScalar(I.dot(w))).normalize(),k.lengthSq()===0){if(Math.abs(_.x)<0.9)k.set(1,0,0);else k.set(0,1,0);k.crossVectors(_,k).normalize()}C.crossVectors(_,w);let j=C.dot(X[B])<0?-1:1;U.setXYZW(B,k.x,k.y,k.z,j)}for(let B=0,w=K.count;B<w;++B)if(Y[B])V(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let K=this.getAttribute("normal");if(K===void 0||K.count!==Q.count)K=new k9(new Float32Array(Q.count*3),3),this.setAttribute("normal",K);else for(let N=0,q=K.count;N<q;N++)K.setXYZ(N,0,0,0);let $=new l,Z=new l,U=new l,W=new l,X=new l,Y=new l,G=new l,H=new l;if(J)for(let N=0,q=J.count;N<q;N+=3){let F=J.getX(N+0),D=J.getX(N+1),L=J.getX(N+2);$.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,D),U.fromBufferAttribute(Q,L),G.subVectors(U,Z),H.subVectors($,Z),G.cross(H),W.fromBufferAttribute(K,F),X.fromBufferAttribute(K,D),Y.fromBufferAttribute(K,L),W.add(G),X.add(G),Y.add(G),K.setXYZ(F,W.x,W.y,W.z),K.setXYZ(D,X.x,X.y,X.z),K.setXYZ(L,Y.x,Y.y,Y.z)}else for(let N=0,q=Q.count;N<q;N+=3)$.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),U.fromBufferAttribute(Q,N+2),G.subVectors(U,Z),H.subVectors($,Z),G.cross(H),K.setXYZ(N+0,G.x,G.y,G.z),K.setXYZ(N+1,G.x,G.y,G.z),K.setXYZ(N+2,G.x,G.y,G.z);this.normalizeNormals(),K.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,K=J.count;Q<K;Q++)M9.fromBufferAttribute(J,Q),M9.normalize(),J.setXYZ(Q,M9.x,M9.y,M9.z)}toNonIndexed(){function J(W,X){let{array:Y,itemSize:G,normalized:H}=W,N=new Y.constructor(X.length*G),q=0,F=0;for(let D=0,L=X.length;D<L;D++){if(W.isInterleavedBufferAttribute)q=X[D]*W.data.stride+W.offset;else q=X[D]*G;for(let O=0;O<G;O++)N[F++]=Y[q++]}return new k9(N,G,H)}if(this.index===null)return p0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new lJ,K=this.index.array,$=this.attributes;for(let W in $){let X=$[W],Y=J(X,K);Q.setAttribute(W,Y)}let Z=this.morphAttributes;for(let W in Z){let X=[],Y=Z[W];for(let G=0,H=Y.length;G<H;G++){let N=Y[G],q=J(N,K);X.push(q)}Q.morphAttributes[W]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let W=0,X=U.length;W<X;W++){let Y=U[W];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let Y in X)if(X[Y]!==void 0)J[Y]=X[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let K=this.attributes;for(let X in K){let Y=K[X];J.data.attributes[X]=Y.toJSON(J.data)}let $={},Z=!1;for(let X in this.morphAttributes){let Y=this.morphAttributes[X],G=[];for(let H=0,N=Y.length;H<N;H++){let q=Y[H];G.push(q.toJSON(J.data))}if(G.length>0)$[X]=G,Z=!0}if(Z)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let W=this.boundingSphere;if(W!==null)J.data.boundingSphere=W.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let K=J.index;if(K!==null)this.setIndex(K.clone());let $=J.attributes;for(let Y in $){let G=$[Y];this.setAttribute(Y,G.clone(Q))}let Z=J.morphAttributes;for(let Y in Z){let G=[],H=Z[Y];for(let N=0,q=H.length;N<q;N++)G.push(H[N].clone(Q));this.morphAttributes[Y]=G}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let Y=0,G=U.length;Y<G;Y++){let H=U[Y];this.addGroup(H.start,H.count,H.materialIndex)}let W=J.boundingBox;if(W!==null)this.boundingBox=W.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class c${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=B8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,K){J*=this.stride,K*=Q.stride;for(let $=0,Z=this.stride;$<Z;$++)this.array[J+$]=Q.array[K+$];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=dU(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let K=new this.array.constructor(J.arrayBuffers[Q]),$=new this.constructor(K,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=dU(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let K={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return K.usage=this.usage,K}}function dU(J){if(J.buffer._uuid===void 0)J.buffer._uuid=B8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var uJ=new l;class h7{constructor(J,Q,K,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=K,this.normalized=$,this._normalizationScale=J!==void 0?NQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,K=this.data.count;Q<K;Q++)uJ.fromBufferAttribute(this,Q),uJ.applyMatrix4(J),this.setXYZ(Q,uJ.x,uJ.y,uJ.z);return this}applyNormalMatrix(J){for(let Q=0,K=this.count;Q<K;Q++)uJ.fromBufferAttribute(this,Q),uJ.applyNormalMatrix(J),this.setXYZ(Q,uJ.x,uJ.y,uJ.z);return this}transformDirection(J){for(let Q=0,K=this.count;Q<K;Q++)uJ.fromBufferAttribute(this,Q),uJ.transformDirection(J),this.setXYZ(Q,uJ.x,uJ.y,uJ.z);return this}getComponent(J,Q){let K=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)K=this._denormalize(K);return K}setComponent(J,Q,K){if(this.normalized)K=this._normalize(K);return this.data.array[J*this.data.stride+this.offset+Q]=K,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=K,this}setXYZ(J,Q,K,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),K=this._normalize(K),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=K,this.data.array[J+2]=$,this}setXYZW(J,Q,K,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),K=this._normalize(K),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=K,this.data.array[J+2]=$,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){y7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let K=0;K<this.count;K++){let $=K*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return new k9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new h7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){y7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let K=0;K<this.count;K++){let $=K*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):NX(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):qX(J,this.data.array)}}var vK=new l,h5=new l,x5=new l0;class B9{constructor(J=new l(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,K,$){return this.normal.set(J,Q,K),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,K){let $=vK.subVectors(K,Q).cross(h5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,K=!0){let $=J.delta(vK),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/Z;if(K===!0&&(U<0||U>1))return null;return Q.copy(J.start).addScaledVector($,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),K=this.distanceToPoint(J.end);return Q<0&&K>0||K<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let K=Q||x5.getNormalMatrix(J),$=this.coplanarPoint(vK).applyMatrix4(J),Z=this.normal.applyMatrix3(K).normalize();return this.constant=-$.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var g5=0;class i9 extends n9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:g5++}),this.uuid=B8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new d0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let K=J[Q];if(K===void 0){p0(`Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){p0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(K);else if($&&$.isVector2&&(K&&K.isVector2)||$&&$.isEuler&&(K&&K.isEuler)||$&&$.isVector3&&(K&&K.isVector3))$.copy(K);else this[Q]=K}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let K={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(K.uuid=this.uuid,K.type=this.type,K.blending=this.blending,K.side=this.side,K.shadowSide=this.shadowSide,K.vertexColors=this.vertexColors,K.opacity=this.opacity,K.transparent=this.transparent,K.blendSrc=this.blendSrc,K.blendDst=this.blendDst,K.blendEquation=this.blendEquation,K.blendSrcAlpha=this.blendSrcAlpha,K.blendDstAlpha=this.blendDstAlpha,K.blendEquationAlpha=this.blendEquationAlpha,K.blendColor=this.blendColor.getHex(),K.blendAlpha=this.blendAlpha,K.depthFunc=this.depthFunc,K.depthTest=this.depthTest,K.depthWrite=this.depthWrite,K.colorWrite=this.colorWrite,K.clipIntersection=this.clipIntersection,K.clipShadows=this.clipShadows,K.stencilWriteMask=this.stencilWriteMask,K.stencilFunc=this.stencilFunc,K.stencilRef=this.stencilRef,K.stencilFuncMask=this.stencilFuncMask,K.stencilFail=this.stencilFail,K.stencilZFail=this.stencilZFail,K.stencilZPass=this.stencilZPass,K.stencilWrite=this.stencilWrite,K.polygonOffset=this.polygonOffset,K.polygonOffsetFactor=this.polygonOffsetFactor,K.polygonOffsetUnits=this.polygonOffsetUnits,K.dithering=this.dithering,K.alphaTest=this.alphaTest,K.alphaHash=this.alphaHash,K.alphaToCoverage=this.alphaToCoverage,K.premultipliedAlpha=this.premultipliedAlpha,K.forceSinglePass=this.forceSinglePass,K.allowOverride=this.allowOverride,K.visible=this.visible,K.toneMapped=this.toneMapped,K.name=this.name,this.color&&this.color.isColor)K.color=this.color.getHex();if(this.roughness!==void 0)K.roughness=this.roughness;if(this.metalness!==void 0)K.metalness=this.metalness;if(this.sheen!==void 0)K.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)K.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)K.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)K.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)K.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)K.specular=this.specular.getHex();if(this.specularIntensity!==void 0)K.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)K.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)K.shininess=this.shininess;if(this.clearcoat!==void 0)K.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)K.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)K.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)K.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)K.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)K.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)K.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,K.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)K.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)K.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)K.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)K.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)K.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)K.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)K.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)K.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)K.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)K.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)K.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)K.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)K.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)K.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)K.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)K.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)K.lightMap=this.lightMap.toJSON(J).uuid,K.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)K.aoMap=this.aoMap.toJSON(J).uuid,K.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)K.bumpMap=this.bumpMap.toJSON(J).uuid,K.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)K.normalMap=this.normalMap.toJSON(J).uuid,K.normalMapType=this.normalMapType,K.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)K.displacementMap=this.displacementMap.toJSON(J).uuid,K.displacementScale=this.displacementScale,K.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)K.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)K.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)K.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)K.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)K.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)K.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(K.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)K.combine=this.combine}if(this.envMapRotation!==void 0)K.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)K.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)K.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)K.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)K.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)K.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)K.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)K.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)K.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)K.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)K.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)K.size=this.size;if(this.sizeAttenuation!==void 0)K.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)K.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)K.rotation=this.rotation;if(this.depthPacking!==void 0)K.depthPacking=this.depthPacking;if(this.linewidth!==void 0)K.linewidth=this.linewidth;if(this.linecap!==void 0)K.linecap=this.linecap;if(this.linejoin!==void 0)K.linejoin=this.linejoin;if(this.dashSize!==void 0)K.dashSize=this.dashSize;if(this.gapSize!==void 0)K.gapSize=this.gapSize;if(this.scale!==void 0)K.scale=this.scale;if(this.wireframe!==void 0)K.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)K.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)K.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)K.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)K.flatShading=this.flatShading;if(this.fog!==void 0)K.fog=this.fog;if(Object.keys(this.userData).length>0)K.userData=this.userData;function $(Z){let U=[];for(let W in Z){let X=Z[W];delete X.metadata,U.push(X)}return U}if(Q){let Z=$(J.textures),U=$(J.images);if(Z.length>0)K.textures=Z;if(U.length>0)K.images=U}return K}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new d0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((K)=>new B9().fromJSON(K));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let K=J.normalScale;if(Array.isArray(K)===!1)K=[K,K];this.normalScale=new n0().fromArray(K)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new n0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,K=null;if(Q!==null){let $=Q.length;K=Array($);for(let Z=0;Z!==$;++Z)K[Z]=Q[Z].clone()}return this.clippingPlanes=K,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class Z9 extends i9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new d0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var r8,j7=new l,t8=new l,e8=new l,J7=new n0,v7=new n0,DX=new VJ,_6=new l,f7=new l,w6=new l,cU=new n0,fK=new n0,nU=new n0;class F9 extends aJ{constructor(J=new Z9){super();if(this.isSprite=!0,this.type="Sprite",r8===void 0){r8=new lJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),K=new c$(Q,5);r8.setIndex([0,1,2,0,2,3]),r8.setAttribute("position",new h7(K,3,0,!1)),r8.setAttribute("uv",new h7(K,2,3,!1))}this.geometry=r8,this.material=J,this.center=new n0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)g0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(t8.setFromMatrixScale(this.matrixWorld),DX.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),e8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)t8.multiplyScalar(-e8.z);let K=this.material.rotation,$,Z;if(K!==0)Z=Math.cos(K),$=Math.sin(K);let U=this.center;P6(_6.set(-0.5,-0.5,0),e8,U,t8,$,Z),P6(f7.set(0.5,-0.5,0),e8,U,t8,$,Z),P6(w6.set(0.5,0.5,0),e8,U,t8,$,Z),cU.set(0,0),fK.set(1,0),nU.set(1,1);let W=J.ray.intersectTriangle(_6,f7,w6,!1,j7);if(W===null){if(P6(f7.set(-0.5,0.5,0),e8,U,t8,$,Z),fK.set(0,1),W=J.ray.intersectTriangle(_6,w6,f7,!1,j7),W===null)return}let X=J.ray.origin.distanceTo(j7);if(X<J.near||X>J.far)return;Q.push({distance:X,point:j7.clone(),uv:C9.getInterpolation(j7,_6,f7,w6,cU,fK,nU,new n0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function P6(J,Q,K,$,Z,U){if(J7.subVectors(J,K).addScalar(0.5).multiply($),Z!==void 0)v7.x=U*J7.x-Z*J7.y,v7.y=Z*J7.x+U*J7.y;else v7.copy(J7);J.copy(Q),J.x+=v7.x,J.y+=v7.y,J.applyMatrix4(DX)}var p9=new l,bK=new l,T6=new l,S6=new l;class c7{constructor(J=new l,Q=new l(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,p9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let K=Q.dot(this.direction);if(K<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,K)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=p9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return p9.copy(this.origin).addScaledVector(this.direction,Q),p9.distanceToSquared(J)}distanceSqToSegment(J,Q,K,$){bK.copy(J).add(Q).multiplyScalar(0.5),T6.copy(Q).sub(J).normalize(),S6.copy(this.origin).sub(bK);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(T6),W=S6.dot(this.direction),X=-S6.dot(T6),Y=S6.lengthSq(),G=Math.abs(1-U*U),H,N,q,F;if(G>0)if(H=U*X-W,N=U*W-X,F=Z*G,H>=0)if(N>=-F)if(N<=F){let D=1/G;H*=D,N*=D,q=H*(H+U*N+2*W)+N*(U*H+N+2*X)+Y}else N=Z,H=Math.max(0,-(U*N+W)),q=-H*H+N*(N+2*X)+Y;else N=-Z,H=Math.max(0,-(U*N+W)),q=-H*H+N*(N+2*X)+Y;else if(N<=-F)H=Math.max(0,-(-U*Z+W)),N=H>0?-Z:Math.min(Math.max(-Z,-X),Z),q=-H*H+N*(N+2*X)+Y;else if(N<=F)H=0,N=Math.min(Math.max(-Z,-X),Z),q=N*(N+2*X)+Y;else H=Math.max(0,-(U*Z+W)),N=H>0?Z:Math.min(Math.max(-Z,-X),Z),q=-H*H+N*(N+2*X)+Y;else N=U>0?-Z:Z,H=Math.max(0,-(U*N+W)),q=-H*H+N*(N+2*X)+Y;if(K)K.copy(this.origin).addScaledVector(this.direction,H);if($)$.copy(bK).addScaledVector(T6,N);return q}intersectSphere(J,Q){if(J.radius<0)return null;p9.subVectors(J.center,this.origin);let K=p9.dot(this.direction),$=p9.dot(p9)-K*K,Z=J.radius*J.radius;if($>Z)return null;let U=Math.sqrt(Z-$),W=K-U,X=K+U;if(X<0)return null;if(W<0)return this.at(X,Q);return this.at(W,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let K=-(this.origin.dot(J.normal)+J.constant)/Q;return K>=0?K:null}intersectPlane(J,Q){let K=this.distanceToPlane(J);if(K===null)return null;return this.at(K,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let K,$,Z,U,W,X,Y=1/this.direction.x,G=1/this.direction.y,H=1/this.direction.z,N=this.origin;if(Y>=0)K=(J.min.x-N.x)*Y,$=(J.max.x-N.x)*Y;else K=(J.max.x-N.x)*Y,$=(J.min.x-N.x)*Y;if(G>=0)Z=(J.min.y-N.y)*G,U=(J.max.y-N.y)*G;else Z=(J.max.y-N.y)*G,U=(J.min.y-N.y)*G;if(K>U||Z>$)return null;if(Z>K||isNaN(K))K=Z;if(U<$||isNaN($))$=U;if(H>=0)W=(J.min.z-N.z)*H,X=(J.max.z-N.z)*H;else W=(J.max.z-N.z)*H,X=(J.min.z-N.z)*H;if(K>X||W>$)return null;if(W>K||K!==K)K=W;if(X<$||$!==$)$=X;if($<0)return null;return this.at(K>=0?K:$,Q)}intersectsBox(J){return this.intersectBox(J,p9)!==null}intersectTriangle(J,Q,K,$,Z){let U=this.origin,W=this.direction,X=W.x,Y=W.y,G=W.z,H=J.x-U.x,N=J.y-U.y,q=J.z-U.z,F=Q.x-U.x,D=Q.y-U.y,L=Q.z-U.z,O=K.x-U.x,E=K.y-U.y,R=K.z-U.z,k=Math.abs(X),C=Math.abs(Y),I=Math.abs(G),_,V,B,w,v,j,u,b,y,s,r,h;if(k>=C&&k>=I)if(B=X,j=H,y=F,h=O,X>=0)_=Y,V=G,w=N,v=q,u=D,b=L,s=E,r=R;else _=G,V=Y,w=q,v=N,u=L,b=D,s=R,r=E;else if(C>=I)if(B=Y,j=N,y=D,h=E,Y>=0)_=G,V=X,w=q,v=H,u=L,b=F,s=R,r=O;else _=X,V=G,w=H,v=q,u=F,b=L,s=O,r=R;else if(B=G,j=q,y=L,h=R,G>=0)_=X,V=Y,w=H,v=N,u=F,b=D,s=O,r=E;else _=Y,V=X,w=N,v=H,u=D,b=F,s=E,r=O;if(B===0)return null;let Q0=_/B,c=V/B,t=1/B,z0=w-Q0*j,X0=v-c*j,T=u-Q0*y,x=b-c*y,p=s-Q0*h,J0=r-c*h,K0=p*x-J0*T,Z0=z0*J0-X0*p,y0=T*X0-x*z0;if($){if(K0<0||Z0<0||y0<0)return null}else if((K0<0||Z0<0||y0<0)&&(K0>0||Z0>0||y0>0))return null;let V0=K0+Z0+y0;if(V0===0)return null;let E0=t*(K0*j+Z0*y+y0*h);if(V0>0?E0<0:E0>0)return null;return this.at(E0/V0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sJ extends i9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new d0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var sU=new VJ,D8=new c7,j6=new I8,iU=new l,v6=new l,f6=new l,b6=new l,oU=new l,aU=new l,rU=new l,y6=new n0,h6=new n0,x6=new n0,yK=new EJ,g6=new EJ,tU=new l,p6=new l;class MJ extends aJ{constructor(J=new lJ,Q=new sJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let $=Q[K[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=$.length;Z<U;Z++){let W=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=Z}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,K){let $=this.geometry,Z=$.attributes[J],U=$.morphAttributes[J],W=$.morphTargetsRelative;K.fromBufferAttribute(Z,Q);let X=this.morphTargetInfluences;if(U&&X){g6.setScalar(0);for(let Y=0,G=U.length;Y<G;Y++){let H=X[Y];if(H===0)continue;if(yK.fromBufferAttribute(U[Y],Q),W)g6.addScaledVector(yK,H);else g6.addScaledVector(yK.sub(K),H)}K.add(g6)}return K}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let K=this.geometry,$=this.material,Z=this.matrixWorld;if($===void 0)return;if(K.boundingSphere===null)K.computeBoundingSphere();if(j6.copy(K.boundingSphere),j6.applyMatrix4(Z),D8.copy(J.ray).recast(J.near),j6.containsPoint(D8.origin)===!1){if(D8.intersectSphere(j6,iU)===null)return;if(D8.origin.distanceToSquared(iU)>(J.far-J.near)**2)return}if(sU.copy(Z).invert(),D8.copy(J.ray).applyMatrix4(sU),K.boundingBox!==null){if(D8.intersectsBox(K.boundingBox)===!1)return}this._computeIntersections(J,Q,D8)}_computeIntersections(J,Q,K){let $,Z=this.geometry,U=this.material,W=Z.index,X=Z.attributes.position,Y=Z.attributes.uv,G=Z.attributes.uv1,H=Z.attributes.normal,N=Z.groups,q=Z.drawRange;if(W!==null)if(Array.isArray(U))for(let F=0,D=N.length;F<D;F++){let L=N[F],O=U[L.materialIndex],E=Math.max(L.start,q.start),R=Math.min(W.count,Math.min(L.start+L.count,q.start+q.count));for(let k=E,C=R;k<C;k+=3){let I=W.getX(k),_=W.getX(k+1),V=W.getX(k+2);if($=m6(this,O,J,K,Y,G,H,I,_,V),$)$.faceIndex=Math.floor(k/3),$.face.materialIndex=L.materialIndex,Q.push($)}}else{let F=Math.max(0,q.start),D=Math.min(W.count,q.start+q.count);for(let L=F,O=D;L<O;L+=3){let E=W.getX(L),R=W.getX(L+1),k=W.getX(L+2);if($=m6(this,U,J,K,Y,G,H,E,R,k),$)$.faceIndex=Math.floor(L/3),Q.push($)}}else if(X!==void 0)if(Array.isArray(U))for(let F=0,D=N.length;F<D;F++){let L=N[F],O=U[L.materialIndex],E=Math.max(L.start,q.start),R=Math.min(X.count,Math.min(L.start+L.count,q.start+q.count));for(let k=E,C=R;k<C;k+=3){let I=k,_=k+1,V=k+2;if($=m6(this,O,J,K,Y,G,H,I,_,V),$)$.faceIndex=Math.floor(k/3),$.face.materialIndex=L.materialIndex,Q.push($)}}else{let F=Math.max(0,q.start),D=Math.min(X.count,q.start+q.count);for(let L=F,O=D;L<O;L+=3){let E=L,R=L+1,k=L+2;if($=m6(this,U,J,K,Y,G,H,E,R,k),$)$.faceIndex=Math.floor(L/3),Q.push($)}}}}function p5(J,Q,K,$,Z,U,W,X){let Y;if(Q.side===1)Y=$.intersectTriangle(W,U,Z,!0,X);else Y=$.intersectTriangle(Z,U,W,Q.side===0,X);if(Y===null)return null;p6.copy(X),p6.applyMatrix4(J.matrixWorld);let G=K.ray.origin.distanceTo(p6);if(G<K.near||G>K.far)return null;return{distance:G,point:p6.clone(),object:J}}function m6(J,Q,K,$,Z,U,W,X,Y,G){J.getVertexAttribute("position",X,v6),J.getVertexAttribute("position",Y,f6),J.getVertexAttribute("position",G,b6);let H=p5(J,Q,K,$,v6,f6,b6,tU);if(H){let N=new l;if(C9.getBarycoord(tU,v6,f6,b6,N),Z)J.getVertexAttribute("uv",X,y6),J.getVertexAttribute("uv",Y,h6),J.getVertexAttribute("uv",G,x6),H.uv=new n0().addScaledVector(y6,N.x).addScaledVector(h6,N.y).addScaledVector(x6,N.z);if(U)J.getVertexAttribute("uv1",X,y6),J.getVertexAttribute("uv1",Y,h6),J.getVertexAttribute("uv1",G,x6),H.uv1=new n0().addScaledVector(y6,N.x).addScaledVector(h6,N.y).addScaledVector(x6,N.z);if(W){if(J.getVertexAttribute("normal",X,oU),J.getVertexAttribute("normal",Y,aU),J.getVertexAttribute("normal",G,rU),H.normal=new l().addScaledVector(oU,N.x).addScaledVector(aU,N.y).addScaledVector(rU,N.z),H.normal.dot($.direction)>0)H.normal.multiplyScalar(-1)}let q={a:X,b:Y,c:G,normal:new l,materialIndex:0};C9.getNormal(v6,f6,b6,q.normal),H.face=q,H.barycoord=N}return H}class n$ extends SJ{constructor(J=null,Q=1,K=1,$,Z,U,W,X,Y=1003,G=1003,H,N){super(null,U,W,X,Y,G,$,Z,H,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:K},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var F8=new I8,m5=new n0(0.5,0.5),u6=new l;class Y7{constructor(J=new B9,Q=new B9,K=new B9,$=new B9,Z=new B9,U=new B9){this.planes=[J,Q,K,$,Z,U]}set(J,Q,K,$,Z,U){let W=this.planes;return W[0].copy(J),W[1].copy(Q),W[2].copy(K),W[3].copy($),W[4].copy(Z),W[5].copy(U),this}copy(J){let Q=this.planes;for(let K=0;K<6;K++)Q[K].copy(J.planes[K]);return this}setFromProjectionMatrix(J,Q=2000,K=!1){let $=this.planes,Z=J.elements,U=Z[0],W=Z[1],X=Z[2],Y=Z[3],G=Z[4],H=Z[5],N=Z[6],q=Z[7],F=Z[8],D=Z[9],L=Z[10],O=Z[11],E=Z[12],R=Z[13],k=Z[14],C=Z[15];if($[0].setComponents(Y-U,q-G,O-F,C-E).normalize(),$[1].setComponents(Y+U,q+G,O+F,C+E).normalize(),$[2].setComponents(Y+W,q+H,O+D,C+R).normalize(),$[3].setComponents(Y-W,q-H,O-D,C-R).normalize(),K)$[4].setComponents(X,N,L,k).normalize(),$[5].setComponents(Y-X,q-N,O-L,C-k).normalize();else if($[4].setComponents(Y-X,q-N,O-L,C-k).normalize(),Q===2000)$[5].setComponents(Y+X,q+N,O+L,C+k).normalize();else if(Q===2001)$[5].setComponents(X,N,L,k).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();F8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();F8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(F8)}intersectsSprite(J){F8.center.set(0,0,0);let Q=m5.distanceTo(J.center);return F8.radius=0.7071067811865476+Q,F8.applyMatrix4(J.matrixWorld),this.intersectsSphere(F8)}intersectsSphere(J){let Q=this.planes,K=J.center,$=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(K)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let K=0;K<6;K++){let $=Q[K];if(u6.x=$.normal.x>0?J.max.x:J.min.x,u6.y=$.normal.y>0?J.max.y:J.min.y,u6.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(u6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let K=0;K<6;K++)if(Q[K].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var eU=new VJ;class EQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,K=this._frustums;for(let $=0;$<Q.length;$++){let Z=Q[$];if(eU.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),K[$]===void 0)K[$]=new Y7;K[$].setFromProjectionMatrix(eU,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let K=0;K<this._count;K++)if(Q[K].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let K=0;K<this._count;K++)if(Q[K].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let K=0;K<this._count;K++)if(Q[K].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let K=0;K<this._count;K++)if(Q[K].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let K=0;K<this._count;K++)if(Q[K].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,K=J._frustums;for(let $=0;$<J._count;$++){if(Q[$]===void 0)Q[$]=new Y7;Q[$].copy(K[$])}return this._count=J._count,this}clone(){return new EQ().copy(this)}}class n7 extends i9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new d0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var e6=new l,JQ=new l,JW=new VJ,b7=new c7,l6=new I8,hK=new l,QW=new l;class s$ extends aJ{constructor(J=new lJ,Q=new n7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,K=[0];for(let $=1,Z=Q.count;$<Z;$++)e6.fromBufferAttribute(Q,$-1),JQ.fromBufferAttribute(Q,$),K[$]=K[$-1],K[$]+=e6.distanceTo(JQ);J.setAttribute("lineDistance",new jJ(K,1))}else p0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let K=this.geometry,$=this.matrixWorld,Z=J.params.Line.threshold,U=K.drawRange;if(K.boundingSphere===null)K.computeBoundingSphere();if(l6.copy(K.boundingSphere),l6.applyMatrix4($),l6.radius+=Z,J.ray.intersectsSphere(l6)===!1)return;JW.copy($).invert(),b7.copy(J.ray).applyMatrix4(JW);let W=Z/$.getMaxScaleOnAxis(),X=W*W,Y=this.isLineSegments?2:1,G=K.index,N=K.attributes.position;if(G!==null){let q=Math.max(0,U.start),F=Math.min(G.count,U.start+U.count);for(let D=q,L=F-1;D<L;D+=Y){let O=G.getX(D),E=G.getX(D+1),R=d6(this,J,b7,X,O,E,D);if(R)Q.push(R)}if(this.isLineLoop){let D=G.getX(F-1),L=G.getX(q),O=d6(this,J,b7,X,D,L,F-1);if(O)Q.push(O)}}else{let q=Math.max(0,U.start),F=Math.min(N.count,U.start+U.count);for(let D=q,L=F-1;D<L;D+=Y){let O=d6(this,J,b7,X,D,D+1,D);if(O)Q.push(O)}if(this.isLineLoop){let D=d6(this,J,b7,X,F-1,q,F-1);if(D)Q.push(D)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let $=Q[K[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=$.length;Z<U;Z++){let W=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=Z}}}}}function d6(J,Q,K,$,Z,U,W){let X=J.geometry.attributes.position;if(e6.fromBufferAttribute(X,Z),JQ.fromBufferAttribute(X,U),K.distanceSqToSegment(e6,JQ,hK,QW)>$)return;hK.applyMatrix4(J.matrixWorld);let G=Q.ray.origin.distanceTo(hK);if(G<Q.near||G>Q.far)return;return{distance:G,point:QW.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var KW=new l,$W=new l;class zQ extends s${constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,K=[];for(let $=0,Z=Q.count;$<Z;$+=2)KW.fromBufferAttribute(Q,$),$W.fromBufferAttribute(Q,$+1),K[$]=$===0?0:K[$-1],K[$+1]=K[$]+KW.distanceTo($W);J.setAttribute("lineDistance",new jJ(K,1))}else p0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class s7 extends i9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new d0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var ZW=new VJ,xK=new c7,c6=new I8,n6=new l;class RQ extends aJ{constructor(J=new lJ,Q=new s7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let K=this.geometry,$=this.matrixWorld,Z=J.params.Points.threshold,U=K.drawRange;if(K.boundingSphere===null)K.computeBoundingSphere();if(c6.copy(K.boundingSphere),c6.applyMatrix4($),c6.radius+=Z,J.ray.intersectsSphere(c6)===!1)return;ZW.copy($).invert(),xK.copy(J.ray).applyMatrix4(ZW);let W=Z/$.getMaxScaleOnAxis(),X=W*W,Y=K.index,H=K.attributes.position;if(Y!==null){let N=Math.max(0,U.start),q=Math.min(Y.count,U.start+U.count);for(let F=N,D=q;F<D;F++){let L=Y.getX(F);n6.fromBufferAttribute(H,L),UW(n6,L,X,$,J,Q,this)}}else{let N=Math.max(0,U.start),q=Math.min(H.count,U.start+U.count);for(let F=N,D=q;F<D;F++)n6.fromBufferAttribute(H,F),UW(n6,F,X,$,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let $=Q[K[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=$.length;Z<U;Z++){let W=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=Z}}}}}function UW(J,Q,K,$,Z,U,W){let X=xK.distanceSqToPoint(J);if(X<K){let Y=new l;xK.closestPointToPoint(J,Y),Y.applyMatrix4($);let G=Z.ray.origin.distanceTo(Y);if(G<Z.near||G>Z.far)return;U.push({distance:G,distanceToRay:Math.sqrt(X),point:Y,index:Q,face:null,faceIndex:null,barycoord:null,object:W})}}class MQ extends SJ{constructor(J=[],Q=301,K,$,Z,U,W,X,Y,G){super(J,Q,K,$,Z,U,W,X,Y,G);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class LQ extends SJ{constructor(J,Q,K,$,Z,U,W,X,Y){super(J,Q,K,$,Z,U,W,X,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class W8 extends SJ{constructor(J,Q,K=1014,$,Z,U,W=1003,X=1003,Y,G=1026,H=1){if(G!==1026&&G!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:H};super(N,$,Z,U,W,X,G,K,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new l7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class BQ extends W8{constructor(J,Q=1014,K=301,$,Z,U=1003,W=1003,X,Y=1026){let G={width:J,height:J,depth:1},H=[G,G,G,G,G,G];super(J,J,Q,K,$,Z,U,W,X,Y);this.image=H,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class CQ extends SJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class U9 extends lJ{constructor(J=1,Q=1,K=1,$=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:K,widthSegments:$,heightSegments:Z,depthSegments:U};let W=this;$=Math.floor($),Z=Math.floor(Z),U=Math.floor(U);let X=[],Y=[],G=[],H=[],N=0,q=0;F("z","y","x",-1,-1,K,Q,J,U,Z,0),F("z","y","x",1,-1,K,Q,-J,U,Z,1),F("x","z","y",1,1,J,K,Q,$,U,2),F("x","z","y",1,-1,J,K,-Q,$,U,3),F("x","y","z",1,-1,J,Q,K,$,Z,4),F("x","y","z",-1,-1,J,Q,-K,$,Z,5),this.setIndex(X),this.setAttribute("position",new jJ(Y,3)),this.setAttribute("normal",new jJ(G,3)),this.setAttribute("uv",new jJ(H,2));function F(D,L,O,E,R,k,C,I,_,V,B){let w=k/_,v=C/V,j=k/2,u=C/2,b=I/2,y=_+1,s=V+1,r=0,h=0,Q0=new l;for(let c=0;c<s;c++){let t=c*v-u;for(let z0=0;z0<y;z0++){let X0=z0*w-j;Q0[D]=X0*E,Q0[L]=t*R,Q0[O]=b,Y.push(Q0.x,Q0.y,Q0.z),Q0[D]=0,Q0[L]=0,Q0[O]=I>0?1:-1,G.push(Q0.x,Q0.y,Q0.z),H.push(z0/_),H.push(1-c/V),r+=1}}for(let c=0;c<V;c++)for(let t=0;t<_;t++){let z0=N+t+y*c,X0=N+t+y*(c+1),T=N+(t+1)+y*(c+1),x=N+(t+1)+y*c;X.push(z0,X0,x),X.push(X0,T,x),h+=6}W.addGroup(q,h,B),q+=h,N+=r}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class W9 extends lJ{constructor(J=1,Q=1,K=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:K,heightSegments:$};let Z=J/2,U=Q/2,W=Math.floor(K),X=Math.floor($),Y=W+1,G=X+1,H=J/W,N=Q/X,q=[],F=[],D=[],L=[];for(let O=0;O<G;O++){let E=O*N-U;for(let R=0;R<Y;R++){let k=R*H-Z;F.push(k,-E,0),D.push(0,0,1),L.push(R/W),L.push(1-O/X)}}for(let O=0;O<X;O++)for(let E=0;E<W;E++){let R=E+Y*O,k=E+Y*(O+1),C=E+1+Y*(O+1),I=E+1+Y*O;q.push(R,k,I),q.push(k,C,I)}this.setIndex(q),this.setAttribute("position",new jJ(F,3)),this.setAttribute("normal",new jJ(D,3)),this.setAttribute("uv",new jJ(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W9(J.width,J.height,J.widthSegments,J.heightSegments)}}function k8(J){let Q={};for(let K in J){Q[K]={};for(let $ in J[K]){let Z=J[K][$];if(WW(Z))if(Z.isRenderTargetTexture)p0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[K][$]=null;else Q[K][$]=Z.clone();else if(Array.isArray(Z))if(WW(Z[0])){let U=[];for(let W=0,X=Z.length;W<X;W++)U[W]=Z[W].clone();Q[K][$]=U}else Q[K][$]=Z.slice();else Q[K][$]=Z}}return Q}function pJ(J){let Q={};for(let K=0;K<J.length;K++){let $=k8(J[K]);for(let Z in $)Q[Z]=$[Z]}return Q}function WW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function u5(J){let Q=[];for(let K=0;K<J.length;K++)Q.push(J[K].clone());return Q}function i$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return JJ.workingColorSpace}var FX={clone:k8,merge:pJ},l5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class V9 extends i9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l5,this.fragmentShader=d5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=k8(J.uniforms),this.uniformsGroups=u5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let U=this.uniforms[$].value;if(U&&U.isTexture)Q.uniforms[$]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[$]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[$]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[$]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[$]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[$]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[$]={type:"m4",value:U.toArray()};else Q.uniforms[$]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let K={};for(let $ in this.extensions)if(this.extensions[$]===!0)K[$]=!0;if(Object.keys(K).length>0)Q.extensions=K;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let K in J.uniforms){let $=J.uniforms[K];switch(this.uniforms[K]={},$.type){case"t":this.uniforms[K].value=Q[$.value]||null;break;case"c":this.uniforms[K].value=new d0().setHex($.value);break;case"v2":this.uniforms[K].value=new n0().fromArray($.value);break;case"v3":this.uniforms[K].value=new l().fromArray($.value);break;case"v4":this.uniforms[K].value=new EJ().fromArray($.value);break;case"m3":this.uniforms[K].value=new l0().fromArray($.value);break;case"m4":this.uniforms[K].value=new VJ().fromArray($.value);break;default:this.uniforms[K].value=$.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let K in J.extensions)this.extensions[K]=J.extensions[K];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class o$ extends V9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class a$ extends i9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class r$ extends i9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function Q7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function s6(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class A8{constructor(J,Q,K,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(K),this.sampleValues=Q,this.valueSize=K,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,K=this._cachedIndex,$=Q[K],Z=Q[K-1];K:{J:{let U;Q:{$:if(!(J<$)){for(let W=K+2;;){if($===void 0){if(J<Z)break $;return K=Q.length,this._cachedIndex=K,this.copySampleValue_(K-1)}if(K===W)break;if(Z=$,$=Q[++K],J<$)break J}U=Q.length;break Q}if(!(J>=Z)){let W=Q[1];if(J<W)K=2,Z=W;for(let X=K-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===X)break;if($=Z,Z=Q[--K-1],J>=Z)break J}U=K,K=0;break Q}break K}while(K<U){let W=K+U>>>1;if(J<Q[W])U=W;else K=W+1}if($=Q[K],Z=Q[K-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return K=Q.length,this._cachedIndex=K,this.copySampleValue_(K-1)}this._cachedIndex=K,this.intervalChanged_(K,Z,$)}return this.interpolate_(K,Z,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,K=this.sampleValues,$=this.valueSize,Z=J*$;for(let U=0;U!==$;++U)Q[U]=K[Z+U];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class t$ extends A8{constructor(J,Q,K,$){super(J,Q,K,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,K){let $=this.parameterPositions,Z=J-2,U=J+1,W=$[Z],X=$[U];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,W=2*Q-K;break;case 2402:Z=$.length-2,W=Q+$[Z]-$[Z+1];break;default:Z=J,W=K}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,X=2*K-Q;break;case 2402:U=1,X=K+$[1]-$[0];break;default:U=J-1,X=Q}let Y=(K-Q)*0.5,G=this.valueSize;this._weightPrev=Y/(Q-W),this._weightNext=Y/(X-K),this._offsetPrev=Z*G,this._offsetNext=U*G}interpolate_(J,Q,K,$){let Z=this.resultBuffer,U=this.sampleValues,W=this.valueSize,X=J*W,Y=X-W,G=this._offsetPrev,H=this._offsetNext,N=this._weightPrev,q=this._weightNext,F=(K-Q)/($-Q),D=F*F,L=D*F,O=-N*L+2*N*D-N*F,E=(1+N)*L+(-1.5-2*N)*D+(-0.5+N)*F+1,R=(-1-q)*L+(1.5+q)*D+0.5*F,k=q*L-q*D;for(let C=0;C!==W;++C)Z[C]=O*U[G+C]+E*U[Y+C]+R*U[X+C]+k*U[H+C];return Z}}class e$ extends A8{constructor(J,Q,K,$){super(J,Q,K,$)}interpolate_(J,Q,K,$){let Z=this.resultBuffer,U=this.sampleValues,W=this.valueSize,X=J*W,Y=X-W,G=(K-Q)/($-Q),H=1-G;for(let N=0;N!==W;++N)Z[N]=U[Y+N]*H+U[X+N]*G;return Z}}class JZ extends A8{constructor(J,Q,K,$){super(J,Q,K,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class QZ extends A8{interpolate_(J,Q,K,$){let Z=this.resultBuffer,U=this.sampleValues,W=this.valueSize,X=J*W,Y=X-W,G=this.inTangents,H=this.outTangents;if(!G||!H){let F=(K-Q)/($-Q),D=1-F;for(let L=0;L!==W;++L)Z[L]=U[Y+L]*D+U[X+L]*F;return Z}let N=W*2,q=J-1;for(let F=0;F!==W;++F){let D=U[Y+F],L=U[X+F],O=q*N+F*2,E=H[O],R=H[O+1],k=J*N+F*2,C=G[k],I=G[k+1],_=n5(K,Q,E,C,$);Z[F]=VX(_,D,R,I,L)}return Z}}function VX(J,Q,K,$,Z){let U=1-J;return U*U*U*Q+3*U*U*J*K+3*U*J*J*$+J*J*J*Z}function c5(J,Q,K,$,Z){let U=1-J;return 3*U*U*(K-Q)+6*U*J*($-K)+3*J*J*(Z-$)}function n5(J,Q,K,$,Z){let U=(J-Q)/(Z-Q);for(let W=0;W<8;W++){let X=VX(U,Q,K,$,Z)-J;if(Math.abs(X)<0.0000000001)break;let Y=c5(U,Q,K,$,Z);if(Math.abs(Y)<0.0000000001)break;U=Math.max(0,Math.min(1,U-X/Y))}return U}class X9{constructor(J,Q,K,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=Q7(Q,this.TimeBufferType),this.values=Q7(K,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,K;if(Q.toJSON!==this.toJSON)K=Q.toJSON(J);else{K={name:J.name,times:Q7(J.times,Array),values:Q7(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)K.interpolation=$;if(s6(J.settings))K.settings={inTangents:Q7(J.settings.inTangents,Array),outTangents:Q7(J.settings.outTangents,Array)}}return K.type=J.ValueTypeName,K}InterpolantFactoryMethodDiscrete(J){return new JZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new e$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new t$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new QZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let K="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(K);return p0("KeyframeTrack:",K),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let K=0,$=Q.length;K!==$;++K)Q[K]+=J;if(s6(this.settings))XW(this.settings.inTangents,J),XW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let K=0,$=Q.length;K!==$;++K)Q[K]*=J;if(s6(this.settings))YW(this.settings.inTangents,J),YW(this.settings.outTangents,J)}return this}trim(J,Q){let K=this.times,$=K.length,Z=0,U=$-1;while(Z!==$&&K[Z]<J)++Z;while(U!==-1&&K[U]>Q)--U;if(++U,Z!==0||U!==$){if(Z>=U)U=Math.max(U,1),Z=U-1;let W=this.getValueSize();this.times=K.slice(Z,U),this.values=this.values.slice(Z*W,U*W)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)g0("KeyframeTrack: Invalid value size in track.",this),J=!1;let K=this.times,$=this.values,Z=K.length;if(Z===0)g0("KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let W=0;W!==Z;W++){let X=K[W];if(typeof X==="number"&&isNaN(X)){g0("KeyframeTrack: Time is not a valid number.",this,W,X),J=!1;break}if(U!==null&&U>X){g0("KeyframeTrack: Out of order keys.",this,W,X,U),J=!1;break}U=X}if($!==void 0){if(L5($))for(let W=0,X=$.length;W!==X;++W){let Y=$[W];if(isNaN(Y)){g0("KeyframeTrack: Value is not a valid number.",this,W,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),K=this.getValueSize(),$=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let W=1;W<Z;++W){let X=!1,Y=J[W],G=J[W+1];if(Y!==G&&(W!==1||Y!==J[0]))if(!$){let H=W*K,N=H-K,q=H+K;for(let F=0;F!==K;++F){let D=Q[H+F];if(D!==Q[N+F]||D!==Q[q+F]){X=!0;break}}}else X=!0;if(X){if(W!==U){J[U]=J[W];let H=W*K,N=U*K;for(let q=0;q!==K;++q)Q[N+q]=Q[H+q]}++U}}if(Z>0){J[U]=J[Z];for(let W=Z*K,X=U*K,Y=0;Y!==K;++Y)Q[X+Y]=Q[W+Y];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*K);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);if($.createInterpolant=this.createInterpolant,s6(this.settings))$.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return $}}function XW(J,Q){for(let K=0,$=J.length;K!==$;K+=2)J[K]+=Q}function YW(J,Q){for(let K=0,$=J.length;K!==$;K+=2)J[K]*=Q}X9.prototype.ValueTypeName="";X9.prototype.TimeBufferType=Float32Array;X9.prototype.ValueBufferType=Float32Array;X9.prototype.DefaultInterpolation=2301;class _8 extends X9{constructor(J,Q,K){super(J,Q,K)}}_8.prototype.ValueTypeName="bool";_8.prototype.ValueBufferType=Array;_8.prototype.DefaultInterpolation=2300;_8.prototype.InterpolantFactoryMethodLinear=void 0;_8.prototype.InterpolantFactoryMethodSmooth=void 0;class KZ extends X9{constructor(J,Q,K,$){super(J,Q,K,$)}}KZ.prototype.ValueTypeName="color";class $Z extends X9{constructor(J,Q,K,$){super(J,Q,K,$)}}$Z.prototype.ValueTypeName="number";class ZZ extends A8{constructor(J,Q,K,$){super(J,Q,K,$)}interpolate_(J,Q,K,$){let Z=this.resultBuffer,U=this.sampleValues,W=this.valueSize,X=(K-Q)/($-Q),Y=J*W;for(let G=Y+W;Y!==G;Y+=4)s9.slerpFlat(Z,0,U,Y-W,U,Y,X);return Z}}class IQ extends X9{constructor(J,Q,K,$){super(J,Q,K,$)}InterpolantFactoryMethodLinear(J){return new ZZ(this.times,this.values,this.getValueSize(),J)}}IQ.prototype.ValueTypeName="quaternion";IQ.prototype.InterpolantFactoryMethodSmooth=void 0;class w8 extends X9{constructor(J,Q,K){super(J,Q,K)}}w8.prototype.ValueTypeName="string";w8.prototype.ValueBufferType=Array;w8.prototype.DefaultInterpolation=2300;w8.prototype.InterpolantFactoryMethodLinear=void 0;w8.prototype.InterpolantFactoryMethodSmooth=void 0;class UZ extends X9{constructor(J,Q,K,$){super(J,Q,K,$)}}UZ.prototype.ValueTypeName="vector";var r6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(GW(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(GW(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function GW(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class WZ{constructor(J,Q,K){let $=this,Z=!1,U=0,W=0,X=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=K,this._abortController=null,this.itemStart=function(G){if(W++,Z===!1){if($.onStart!==void 0)$.onStart(G,U,W)}Z=!0},this.itemEnd=function(G){if(U++,$.onProgress!==void 0)$.onProgress(G,U,W);if(U===W){if(Z=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(G){if($.onError!==void 0)$.onError(G)},this.resolveURL=function(G){if(G=G.normalize("NFC"),X)return X(G);return G},this.setURLModifier=function(G){return X=G,this},this.addHandler=function(G,H){return Y.push(G,H),this},this.removeHandler=function(G){let H=Y.indexOf(G);if(H!==-1)Y.splice(H,2);return this},this.getHandler=function(G){for(let H=0,N=Y.length;H<N;H+=2){let q=Y[H],F=Y[H+1];if(q.global)q.lastIndex=0;if(q.test(G))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var EX=new WZ;class i7{constructor(J){if(this.manager=J!==void 0?J:EX,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let K=this;return new Promise(function($,Z){K.load(J,$,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}i7.DEFAULT_MATERIAL_NAME="__DEFAULT";var K7=new WeakMap;class XZ extends i7{constructor(J){super(J)}load(J,Q,K,$){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,U=r6.get(`image:${J}`);if(U!==void 0){if(U.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(U);Z.manager.itemEnd(J)},0);else{let H=K7.get(U);if(H===void 0)H=[],K7.set(U,H);H.push({onLoad:Q,onError:$})}return U}let W=W7("img");function X(){if(G(),Q)Q(this);let H=K7.get(this)||[];for(let N=0;N<H.length;N++){let q=H[N];if(q.onLoad)q.onLoad(this)}K7.delete(this),Z.manager.itemEnd(J)}function Y(H){if(G(),$)$(H);r6.remove(`image:${J}`);let N=K7.get(this)||[];for(let q=0;q<N.length;q++){let F=N[q];if(F.onError)F.onError(H)}K7.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function G(){W.removeEventListener("load",X,!1),W.removeEventListener("error",Y,!1)}if(W.addEventListener("load",X,!1),W.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)W.crossOrigin=this.crossOrigin}return r6.add(`image:${J}`,W),Z.manager.itemStart(J),W.fetchPriority=this.priority,W.src=J,W}}class kQ extends i7{constructor(J){super(J)}load(J,Q,K,$){let Z=new SJ,U=new XZ(this.manager);return U.setPriority(this.priority),U.setCache(this.cache),U.setCrossOrigin(this.crossOrigin),U.setPath(this.path),U.load(J,function(W){if(Z.image=W,Z.needsUpdate=!0,Q!==void 0)Q(Z)},K,$),Z}}var i6=new l,o6=new s9,L9=new l;class AQ extends aJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new VJ,this.projectionMatrix=new VJ,this.projectionMatrixInverse=new VJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(i6,o6,L9),L9.x===1&&L9.y===1&&L9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(i6,o6,L9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,K=!1){let $=super.updateWorldMatrix(J,Q,K);if(this.matrixWorld.decompose(i6,o6,L9),L9.x===1&&L9.y===1&&L9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(i6,o6,L9.set(1,1,1)).invert();return $}clone(){return new this.constructor().copy(this)}}var K8=new l,HW=new n0,NW=new n0;class cJ extends AQ{constructor(J=50,Q=1,K=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=K,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=t6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(OK*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return t6*2*Math.atan(Math.tan(OK*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,K){K8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(K8.x,K8.y).multiplyScalar(-J/K8.z),K8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),K.set(K8.x,K8.y).multiplyScalar(-J/K8.z)}getViewSize(J,Q){return this.getViewBounds(J,HW,NW),Q.subVectors(NW,HW)}setViewOffset(J,Q,K,$,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=K,this.view.offsetY=$,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(OK*0.5*this.fov)/this.zoom,K=2*Q,$=this.aspect*K,Z=-0.5*$,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:Y}=U;Z+=U.offsetX*$/X,Q-=U.offsetY*K/Y,$*=U.width/X,K*=U.height/Y}let W=this.filmOffset;if(W!==0)Z+=J*W/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+$,Q,Q-K,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class YZ extends AQ{constructor(J=-1,Q=1,K=1,$=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=K,this.bottom=$,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,K,$,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=K,this.view.offsetY=$,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),K=(this.right+this.left)/2,$=(this.top+this.bottom)/2,Z=K-J,U=K+J,W=$+Q,X=$-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,G=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=Y*this.view.offsetX,U=Z+Y*this.view.width,W-=G*this.view.offsetY,X=W-G*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,W,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var $7=-90,Z7=1;class o7 extends aJ{constructor(J,Q,K){super();this.type="CubeCamera",this.renderTarget=K,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new cJ($7,Z7,J,Q);$.layers=this.layers,this.add($);let Z=new cJ($7,Z7,J,Q);Z.layers=this.layers,this.add(Z);let U=new cJ($7,Z7,J,Q);U.layers=this.layers,this.add(U);let W=new cJ($7,Z7,J,Q);W.layers=this.layers,this.add(W);let X=new cJ($7,Z7,J,Q);X.layers=this.layers,this.add(X);let Y=new cJ($7,Z7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[K,$,Z,U,W,X]=Q;for(let Y of Q)this.remove(Y);if(J===2000)K.up.set(0,1,0),K.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)K.up.set(0,-1,0),K.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:K,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,W,X,Y,G]=this.children,H=J.getRenderTarget(),N=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let D=K.texture.mipmapsAutoUpdate;K.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget(K,0,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget(K,1,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget(K,2,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget(K,3,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget(K,4,$),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),K.texture.mipmapsAutoUpdate=D,J.setRenderTarget(K,5,$),L&&J.autoClear===!1)J.clearDepth();J.render(Q,G),J.setRenderTarget(H,N,q),J.xr.enabled=F,K.texture.needsPMREMUpdate=!0}}class GZ extends cJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var HZ="\\[\\]\\.:\\/",s5=new RegExp("["+HZ+"]","g"),NZ="[^"+HZ+"]",i5="[^"+HZ.replace("\\.","")+"]",o5=/((?:WC+[\/:])*)/.source.replace("WC",NZ),a5=/(WCOD+)?/.source.replace("WCOD",i5),r5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",NZ),t5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",NZ),e5=new RegExp("^"+o5+a5+r5+t5+"$"),JG=["material","materials","bones","map"],a6=["__proto__","constructor","prototype"];class zX{constructor(J,Q,K){let $=K||XJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let K=this._targetGroup.nCachedObjects_,$=this._bindings[K];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let K=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=K.length;$!==Z;++$)K[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,K=J.length;Q!==K;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,K=J.length;Q!==K;++Q)J[Q].unbind()}}class XJ{constructor(J,Q,K){this.path=Q,this.parsedPath=K||XJ.parseTrackName(Q),this.node=XJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,K){if(!(J&&J.isAnimationObjectGroup))return new XJ(J,Q,K);else return new XJ.Composite(J,Q,K)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(s5,"")}static parseTrackName(J){let Q=e5.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let K={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=K.nodeName&&K.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let Z=K.nodeName.substring($+1);if(JG.indexOf(Z)!==-1)K.nodeName=K.nodeName.substring(0,$),K.objectName=Z}if(K.propertyName===null||K.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return K}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let K=J.skeleton.getBoneByName(Q);if(K!==void 0)return K}if(J.children){let K=function(Z){for(let U=0;U<Z.length;U++){let W=Z[U];if(W.name===Q||W.uuid===Q)return W;let X=K(W.children);if(X)return X}return null},$=K(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let K=this.resolvedProperty;for(let $=0,Z=K.length;$!==Z;++$)J[Q++]=K[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let K=this.resolvedProperty;for(let $=0,Z=K.length;$!==Z;++$)K[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let K=this.resolvedProperty;for(let $=0,Z=K.length;$!==Z;++$)K[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let K=this.resolvedProperty;for(let $=0,Z=K.length;$!==Z;++$)K[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,K=Q.objectName,$=Q.propertyName,Z=Q.propertyIndex;if(!J)J=XJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){p0("PropertyBinding: No target node found for track: "+this.path+".");return}if(a6.includes(K)||a6.includes(Q.objectIndex)||a6.includes($)||a6.includes(Z)){g0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(K){let Y=Q.objectIndex;switch(K){case"materials":if(!J.material){g0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){g0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){g0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let G=0;G<J.length;G++)if(J[G].name===Y){Y=G;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){g0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){g0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[K]===void 0){g0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[K]}if(Y!==void 0){if(J[Y]===void 0){g0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let U=J[$];if(U===void 0){let Y=Q.nodeName;g0("PropertyBinding: Trying to update property for track: "+Y+"."+$+" but it wasn't found.",J);return}let W=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(Z!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){g0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){g0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}if(U[Z]===void 0){g0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}X=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))X=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=$;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}XJ.Composite=zX;XJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};XJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};XJ.prototype.GetterByBindingType=[XJ.prototype._getValue_direct,XJ.prototype._getValue_array,XJ.prototype._getValue_arrayElement,XJ.prototype._getValue_toArray];XJ.prototype.SetterByBindingTypeAndVersioning=[[XJ.prototype._setValue_direct,XJ.prototype._setValue_direct_setNeedsUpdate,XJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[XJ.prototype._setValue_array,XJ.prototype._setValue_array_setNeedsUpdate,XJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[XJ.prototype._setValue_arrayElement,XJ.prototype._setValue_arrayElement_setNeedsUpdate,XJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[XJ.prototype._setValue_fromArray,XJ.prototype._setValue_fromArray_setNeedsUpdate,XJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NV=new Float32Array(1);class RX{static{this.prototype.isMatrix2=!0}constructor(J,Q,K,$){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,K,$)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let K=0;K<4;K++)this.elements[K]=J[K+Q];return this}set(J,Q,K,$){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=K,Z[3]=$,this}}function qZ(J,Q,K,$){let Z=QG($);switch(K){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${K} format.`)}function QG(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)p0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function mX(){let J=null,Q=!1,K=null,$=null;function Z(U,W){$=J.requestAnimationFrame(Z),K(U,W)}return{start:function(){if(Q===!0)return;if(K===null)return;if(J===null)return;$=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame($);Q=!1},setAnimationLoop:function(U){K=U},setContext:function(U){J=U}}}function KG(J){let Q=new WeakMap;function K(Y,G){let{array:H,usage:N}=Y,q=H.byteLength,F=J.createBuffer();J.bindBuffer(G,F),J.bufferData(G,H,N),Y.onUploadCallback();let D;if(H instanceof Float32Array)D=J.FLOAT;else if(typeof Float16Array<"u"&&H instanceof Float16Array)D=J.HALF_FLOAT;else if(H instanceof Uint16Array)D=J.UNSIGNED_SHORT;else if(H instanceof Int16Array)D=J.SHORT;else if(H instanceof Uint32Array)D=J.UNSIGNED_INT;else if(H instanceof Int32Array)D=J.INT;else if(H instanceof Int8Array)D=J.BYTE;else if(H instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:F,type:D,bytesPerElement:H.BYTES_PER_ELEMENT,version:Y.version,size:q}}function $(Y,G,H){let{array:N,updateRanges:q}=G;if(J.bindBuffer(H,Y),q.length===0)J.bufferSubData(H,0,N);else{q.sort(Z);let F=0;for(let D=1;D<q.length;D++){let L=q[F],O=q[D];if(O.start<=L.start+L.count+1)L.count=Math.max(L.count,O.start+O.count-L.start);else++F,q[F]=O}q.length=F+1;for(let D=0,L=q.length;D<L;D++){let O=q[D];J.bufferSubData(H,O.start*N.BYTES_PER_ELEMENT,N,O.start,O.count)}G.clearUpdateRanges()}G.onUploadCallback()}function Z(Y,G){return Y.start-G.start}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let G=Q.get(Y);if(G)J.deleteBuffer(G.buffer),Q.delete(Y)}function X(Y,G){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let N=Q.get(Y);if(!N||N.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let H=Q.get(Y);if(H===void 0)Q.set(Y,K(Y,G));else if(H.version<Y.version){if(H.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(H.buffer,Y,G),H.version=Y.version}}return{get:U,remove:W,update:X}}var $G=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZG=`#ifdef USE_ALPHAHASH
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
#endif`,UG=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WG=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XG=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YG=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GG=`#ifdef USE_AOMAP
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
#endif`,HG=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NG=`#ifdef USE_BATCHING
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
#endif`,qG=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OG=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,FG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VG=`#ifdef USE_IRIDESCENCE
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
#endif`,EG=`#ifdef USE_BUMPMAP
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
#endif`,zG=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,MG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,LG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,BG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,CG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,IG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,AG=`#define PI 3.141592653589793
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
} // validated`,_G=`vec3 transformedNormal = objectNormal;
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
#endif`,wG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jG="gl_FragColor = linearToOutputTexel( gl_FragColor );",vG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fG=`#ifdef USE_ENVMAP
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
#endif`,bG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yG=`#ifdef USE_ENVMAP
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
#endif`,hG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xG=`#ifdef USE_ENVMAP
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
#endif`,gG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lG=`#ifdef USE_GRADIENTMAP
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
}`,dG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sG=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iG=`#ifdef USE_ANISOTROPY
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
#endif`,oG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eG=`PhysicalMaterial material;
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
#endif`,JH=`uniform sampler2D dfgLUT;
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
}`,QH=`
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
#endif`,KH=`#if defined( RE_IndirectDiffuse )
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
#endif`,$H=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZH=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,UH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GH=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HH=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NH=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qH=`#if defined( USE_POINTS_UV )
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
#endif`,OH=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,VH=`#if defined( USE_MORPHCOLORS )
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
#endif`,EH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zH=`#ifdef USE_MORPHTARGETS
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
#endif`,RH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MH=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,LH=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kH=`#ifdef USE_NORMALMAP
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
#endif`,AH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_H=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mH=`float getShadowMask() {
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
}`,uH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lH=`#ifdef USE_SKINNING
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
#endif`,dH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cH=`#ifdef USE_SKINNING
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
#endif`,nH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aH=`#ifdef USE_TRANSMISSION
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
#endif`,rH=`#ifdef USE_TRANSMISSION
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
#endif`,tH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,KN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$N=`uniform sampler2D t2D;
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
}`,ZN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UN=`uniform float backgroundBlurriness;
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
}`,WN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YN=`#include <common>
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
}`,GN=`#if DEPTH_PACKING == 3200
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
}`,HN=`#define DISTANCE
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
}`,NN=`#define DISTANCE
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
}`,qN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ON=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DN=`uniform float scale;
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
}`,FN=`uniform vec3 diffuse;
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
}`,VN=`#include <common>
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
}`,EN=`uniform vec3 diffuse;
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
}`,zN=`#define LAMBERT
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
}`,RN=`#define LAMBERT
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
}`,MN=`#define MATCAP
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
}`,LN=`#define MATCAP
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
}`,BN=`#define NORMAL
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
}`,CN=`#define NORMAL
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
}`,IN=`#define PHONG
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
}`,kN=`#define PHONG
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
}`,AN=`#define STANDARD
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
}`,_N=`#define STANDARD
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
}`,wN=`#define TOON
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
}`,PN=`#define TOON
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
}`,TN=`uniform float size;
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
}`,SN=`uniform vec3 diffuse;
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
}`,jN=`#include <common>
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
}`,vN=`uniform vec3 color;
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
}`,fN=`uniform float rotation;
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
}`,bN=`uniform vec3 diffuse;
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
}`,s0={alphahash_fragment:$G,alphahash_pars_fragment:ZG,alphamap_fragment:UG,alphamap_pars_fragment:WG,alphatest_fragment:XG,alphatest_pars_fragment:YG,aomap_fragment:GG,aomap_pars_fragment:HG,batching_pars_vertex:NG,batching_vertex:qG,begin_vertex:OG,beginnormal_vertex:DG,bsdfs:FG,iridescence_fragment:VG,bumpmap_pars_fragment:EG,clipping_planes_fragment:zG,clipping_planes_pars_fragment:RG,clipping_planes_pars_vertex:MG,clipping_planes_vertex:LG,color_fragment:BG,color_pars_fragment:CG,color_pars_vertex:IG,color_vertex:kG,common:AG,defaultnormal_vertex:_G,displacementmap_pars_vertex:wG,displacementmap_vertex:PG,emissivemap_fragment:TG,emissivemap_pars_fragment:SG,colorspace_fragment:jG,colorspace_pars_fragment:vG,envmap_fragment:fG,envmap_common_pars_fragment:bG,envmap_pars_fragment:yG,envmap_pars_vertex:hG,envmap_physical_pars_fragment:iG,envmap_vertex:xG,fog_vertex:gG,fog_pars_vertex:pG,fog_fragment:mG,fog_pars_fragment:uG,gradientmap_pars_fragment:lG,lightmap_pars_fragment:dG,lights_lambert_fragment:cG,lights_lambert_pars_fragment:nG,lights_pars_begin:sG,lights_toon_fragment:oG,lights_toon_pars_fragment:aG,lights_phong_fragment:rG,lights_phong_pars_fragment:tG,lights_physical_fragment:eG,lights_physical_pars_fragment:JH,lights_fragment_begin:QH,lights_fragment_maps:KH,lights_fragment_end:$H,lightprobes_pars_fragment:ZH,logdepthbuf_fragment:UH,logdepthbuf_pars_fragment:WH,logdepthbuf_pars_vertex:XH,logdepthbuf_vertex:YH,map_fragment:GH,map_pars_fragment:HH,map_particle_fragment:NH,map_particle_pars_fragment:qH,metalnessmap_fragment:OH,metalnessmap_pars_fragment:DH,morphinstance_vertex:FH,morphcolor_vertex:VH,morphnormal_vertex:EH,morphtarget_pars_vertex:zH,morphtarget_vertex:RH,normal_fragment_begin:MH,normal_fragment_maps:LH,normal_pars_fragment:BH,normal_pars_vertex:CH,normal_vertex:IH,normalmap_pars_fragment:kH,clearcoat_normal_fragment_begin:AH,clearcoat_normal_fragment_maps:_H,clearcoat_pars_fragment:wH,iridescence_pars_fragment:PH,opaque_fragment:TH,packing:SH,premultiplied_alpha_fragment:jH,project_vertex:vH,dithering_fragment:fH,dithering_pars_fragment:bH,roughnessmap_fragment:yH,roughnessmap_pars_fragment:hH,shadowmap_pars_fragment:xH,shadowmap_pars_vertex:gH,shadowmap_vertex:pH,shadowmask_pars_fragment:mH,skinbase_vertex:uH,skinning_pars_vertex:lH,skinning_vertex:dH,skinnormal_vertex:cH,specularmap_fragment:nH,specularmap_pars_fragment:sH,tonemapping_fragment:iH,tonemapping_pars_fragment:oH,transmission_fragment:aH,transmission_pars_fragment:rH,uv_pars_fragment:tH,uv_pars_vertex:eH,uv_vertex:JN,worldpos_vertex:QN,background_vert:KN,background_frag:$N,backgroundCube_vert:ZN,backgroundCube_frag:UN,cube_vert:WN,cube_frag:XN,depth_vert:YN,depth_frag:GN,distance_vert:HN,distance_frag:NN,equirect_vert:qN,equirect_frag:ON,linedashed_vert:DN,linedashed_frag:FN,meshbasic_vert:VN,meshbasic_frag:EN,meshlambert_vert:zN,meshlambert_frag:RN,meshmatcap_vert:MN,meshmatcap_frag:LN,meshnormal_vert:BN,meshnormal_frag:CN,meshphong_vert:IN,meshphong_frag:kN,meshphysical_vert:AN,meshphysical_frag:_N,meshtoon_vert:wN,meshtoon_frag:PN,points_vert:TN,points_frag:SN,shadow_vert:jN,shadow_frag:vN,sprite_vert:fN,sprite_frag:bN};class SQ extends $9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let K={width:J,height:J,depth:1},$=[K,K,K,K,K,K];this.texture=new MQ($),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let K={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new U9(5,5,5),Z=new V9({name:"CubemapFromEquirect",uniforms:k8(K.uniforms),vertexShader:K.vertexShader,fragmentShader:K.fragmentShader,side:nJ,blending:V8});Z.uniforms.tEquirect.value=Q;let U=new MJ($,Z),W=Q.minFilter;if(Q.minFilter===q7)Q.minFilter=K9;return new o7(1,10,this).update(J,U),Q.minFilter=W,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q=!0,K=!0,$=!0){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,K,$);J.setRenderTarget(Z)}}class VZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new o7(1,10,null),this._boxMesh=new MJ(new U9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let K;if(J.mapping===E8||J.mapping===Z8){if(this._cubemapMaterial===null)this._cubemapMaterial=LX(this._name);K=this._cubemapMaterial,K.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=MX(this._name);K=this._equirectMaterial}return K.uniforms.envMap.value=J,this.render(Q,0,K),Q}render(J,Q,K){let $=this._boxMesh,Z=this._cubeCamera;$.material=K,Z.renderTarget=J,Z.activeMipmapLevel=Q;let U=J.width>>Q;J.viewport.set(0,0,U,U),Z.update(this._renderer,$),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=LX(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=MX(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function PQ(J,Q,K){return new SQ(J,{minFilter:q7,generateMipmaps:Q,type:P9,colorSpace:b$,depthBuffer:K})}function O7(J,Q,K){return new V9({name:J,uniforms:Q,vertexShader:s0.cube_vert,fragmentShader:K,side:nJ,blending:V8,depthTest:!1,depthWrite:!1})}function MX(J){return O7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function LX(J){return O7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yN=256,BX=256,hN=512;class uX{constructor(J){this._cubeMapGenerator=new VZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,K=null){let $=Q*9-1,Z=($<0?Math.max($+1,0):Math.pow(2,$))/64,U=Math.min(Math.max(HQ(6/Z),16),yN),W=Math.min(2*U,BX),X=2/W,Y=2/U,G=Math.max(Math.sqrt(Math.max(Z*Z-Y*Y/3-X*X/6,0)),0.25*Y);if(K!==null&&K.width!==U)K.dispose(),K=null;if(K===null)K=PQ(U,!1,!1),K.texture.minFilter=K9;let H=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=xN();let N=this._blurMaterial.uniforms;return N.envMap.value=H.texture,N.falloff.value=-0.5/(G*G),N.level.value=Math.log2(H.width/W),N.sourceSize.value=W,N.radius.value=U>16?Math.ceil(4*G/X):0,this._cubeMapGenerator.render(K,0,this._blurMaterial),K}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,$=J.mapping===E8||J.mapping===Z8?Q[0].width||Q[0].image.width:Q.width/8,Z=Math.min(Math.max(HQ($),BX),hN);if(this._sourceTarget!==null&&this._sourceTarget.width!==Z)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=PQ(Z,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function xN(){return O7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var L0={common:{diffuse:{value:new d0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l0}},envmap:{envMap:{value:null},envMapRotation:{value:new l0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l0},normalScale:{value:new n0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new d0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new d0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0},uvTransform:{value:new l0}},sprite:{diffuse:{value:new d0(16777215)},opacity:{value:1},center:{value:new n0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}}},S9={basic:{uniforms:pJ([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.fog]),vertexShader:s0.meshbasic_vert,fragmentShader:s0.meshbasic_frag},lambert:{uniforms:pJ([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new d0(0)},envMapIntensity:{value:1}}]),vertexShader:s0.meshlambert_vert,fragmentShader:s0.meshlambert_frag},phong:{uniforms:pJ([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new d0(0)},specular:{value:new d0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:s0.meshphong_vert,fragmentShader:s0.meshphong_frag},standard:{uniforms:pJ([L0.common,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.roughnessmap,L0.metalnessmap,L0.fog,L0.lights,{emissive:{value:new d0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag},toon:{uniforms:pJ([L0.common,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.gradientmap,L0.fog,L0.lights,{emissive:{value:new d0(0)}}]),vertexShader:s0.meshtoon_vert,fragmentShader:s0.meshtoon_frag},matcap:{uniforms:pJ([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,{matcap:{value:null}}]),vertexShader:s0.meshmatcap_vert,fragmentShader:s0.meshmatcap_frag},points:{uniforms:pJ([L0.points,L0.fog]),vertexShader:s0.points_vert,fragmentShader:s0.points_frag},dashed:{uniforms:pJ([L0.common,L0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:s0.linedashed_vert,fragmentShader:s0.linedashed_frag},depth:{uniforms:pJ([L0.common,L0.displacementmap]),vertexShader:s0.depth_vert,fragmentShader:s0.depth_frag},normal:{uniforms:pJ([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,{opacity:{value:1}}]),vertexShader:s0.meshnormal_vert,fragmentShader:s0.meshnormal_frag},sprite:{uniforms:pJ([L0.sprite,L0.fog]),vertexShader:s0.sprite_vert,fragmentShader:s0.sprite_frag},background:{uniforms:{uvTransform:{value:new l0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:s0.background_vert,fragmentShader:s0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l0}},vertexShader:s0.backgroundCube_vert,fragmentShader:s0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:s0.cube_vert,fragmentShader:s0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:s0.equirect_vert,fragmentShader:s0.equirect_frag},distance:{uniforms:pJ([L0.common,L0.displacementmap,{referencePosition:{value:new l},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:s0.distance_vert,fragmentShader:s0.distance_frag},shadow:{uniforms:pJ([L0.lights,L0.fog,{color:{value:new d0(0)},opacity:{value:1}}]),vertexShader:s0.shadow_vert,fragmentShader:s0.shadow_frag}};S9.physical={uniforms:pJ([S9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l0},clearcoatNormalScale:{value:new n0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new l0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l0},sheen:{value:0},sheenColor:{value:new d0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l0},transmissionSamplerSize:{value:new n0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l0},attenuationDistance:{value:0},attenuationColor:{value:new d0(0)},specularColor:{value:new d0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l0},anisotropyVector:{value:new n0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l0}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag};var _Q={r:0,b:0,g:0},gN=new VJ,lX=new l0;lX.set(-1,0,0,0,1,0,0,0,1);function pN(J,Q,K,$,Z,U){let W=new d0(0),X=Z===!0?0:1,Y,G,H=null,N=0,q=null,F=new WeakMap,D=null;function L(I){let _=I.isScene===!0?I.background:null;if(_&&_.isTexture){let V=_.mapping;if((V===E8||V===Z8||V===p7||V===m7)&&I.backgroundBlurriness>0&&_.isPMREMTexture===!1)_=O(I);else _=Q.get(_)}return _}function O(I){let _=I.background,V=F.get(I);if(V===void 0)V={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){V.texture.removeEventListener("dispose",V.onTextureDispose),V.texture=null,V.renderTarget.dispose(),V.renderTarget=null}},F.set(I,V);let B=I.backgroundBlurriness;if(V.texture!==_||V.version!==_.pmremVersion||V.blurriness!==B){let w=_.image;if(!(w&&(_.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;if(D===null)D=new uX(J);if(V.renderTarget=D.fromTexture(_,B,V.renderTarget),V.texture!==_){if(V.texture!==null)V.texture.removeEventListener("dispose",V.onTextureDispose);_.addEventListener("dispose",V.onTextureDispose),V.texture=_}V.version=_.pmremVersion,V.blurriness=B}return V.renderTarget.texture}function E(I){let _=!1,V=L(I);if(V===null)k(W,X);else if(V&&V.isColor)k(V,1),_=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")K.buffers.color.setClear(0,0,0,1,U);else if(B==="alpha-blend")K.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||_)K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function R(I,_){let V=L(_);if(V&&V.isCubeTexture){if(G===void 0)G=new MJ(new U9(1,1,1),new V9({name:"BackgroundCubeMaterial",uniforms:k8(S9.backgroundCube.uniforms),vertexShader:S9.backgroundCube.vertexShader,fragmentShader:S9.backgroundCube.fragmentShader,side:nJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(B,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(G);if(G.material.uniforms.envMap.value=V,G.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(gN.makeRotationFromEuler(_.backgroundRotation)).transpose(),V.isRenderTargetTexture===!1)G.material.uniforms.backgroundRotation.value.premultiply(lX);if(G.material.toneMapped=JJ.getTransfer(V.colorSpace)!==HJ,H!==V||N!==V.version||q!==J.toneMapping)G.material.needsUpdate=!0,H=V,N=V.version,q=J.toneMapping;G.layers.enableAll(),I.unshift(G,G.geometry,G.material,0,0,null)}else if(V&&V.isTexture){if(Y===void 0)Y=new MJ(new W9(2,2),new V9({name:"BackgroundMaterial",uniforms:k8(S9.background.uniforms),vertexShader:S9.background.vertexShader,fragmentShader:S9.background.fragmentShader,side:H7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(Y);if(Y.material.uniforms.t2D.value=V,Y.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,Y.material.toneMapped=JJ.getTransfer(V.colorSpace)!==HJ,V.matrixAutoUpdate===!0)V.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(V.matrix),H!==V||N!==V.version||q!==J.toneMapping)Y.material.needsUpdate=!0,H=V,N=V.version,q=J.toneMapping;Y.layers.enableAll(),I.unshift(Y,Y.geometry,Y.material,0,0,null)}}function k(I,_){I.getRGB(_Q,i$(J)),K.buffers.color.setClear(_Q.r,_Q.g,_Q.b,_,U)}function C(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(F=new WeakMap,D!==null)D.dispose(),D=null}return{getClearColor:function(){return W},setClearColor:function(I,_=1){W.set(I),X=_,k(W,X)},getClearAlpha:function(){return X},setClearAlpha:function(I){X=I,k(W,X)},render:E,addToRenderList:R,dispose:C}}function mN(J,Q){let K=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},Z=q(null),U=Z,W=!1;function X(j,u,b,y,s){let r=!1,h=N(j,y,b,u);if(U!==h)U=h,G(U.object);if(r=F(j,y,b,s),r)D(j,y,b,s);if(s!==null)Q.update(s,J.ELEMENT_ARRAY_BUFFER);if(r||W){if(W=!1,C(j,u,b,y),s!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(s).buffer)}}function Y(){return J.createVertexArray()}function G(j){return J.bindVertexArray(j)}function H(j){return J.deleteVertexArray(j)}function N(j,u,b,y){let s=y.wireframe===!0,r=$[u.id];if(r===void 0)r={},$[u.id]=r;let h=j.isInstancedMesh===!0?j.id:0,Q0=r[h];if(Q0===void 0)Q0={},r[h]=Q0;let c=Q0[b.id];if(c===void 0)c={},Q0[b.id]=c;let t=c[s];if(t===void 0)t=q(Y()),c[s]=t;return t}function q(j){let u=[],b=[],y=[];for(let s=0;s<K;s++)u[s]=0,b[s]=0,y[s]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:u,enabledAttributes:b,attributeDivisors:y,object:j,attributes:{},index:null}}function F(j,u,b,y){let s=U.attributes,r=u.attributes,h=0,Q0=b.getAttributes();for(let c in Q0)if(Q0[c].location>=0){let z0=s[c],X0=r[c];if(X0===void 0){if(c==="instanceMatrix"&&j.instanceMatrix)X0=j.instanceMatrix;if(c==="instanceColor"&&j.instanceColor)X0=j.instanceColor}if(z0===void 0)return!0;if(z0.attribute!==X0)return!0;if(X0&&z0.data!==X0.data)return!0;h++}if(U.attributesNum!==h)return!0;if(U.index!==y)return!0;return!1}function D(j,u,b,y){let s={},r=u.attributes,h=0,Q0=b.getAttributes();for(let c in Q0)if(Q0[c].location>=0){let z0=r[c];if(z0===void 0){if(c==="instanceMatrix"&&j.instanceMatrix)z0=j.instanceMatrix;if(c==="instanceColor"&&j.instanceColor)z0=j.instanceColor}let X0={};if(X0.attribute=z0,z0&&z0.data)X0.data=z0.data;s[c]=X0,h++}U.attributes=s,U.attributesNum=h,U.index=y}function L(){let j=U.newAttributes;for(let u=0,b=j.length;u<b;u++)j[u]=0}function O(j){E(j,0)}function E(j,u){let{newAttributes:b,enabledAttributes:y,attributeDivisors:s}=U;if(b[j]=1,y[j]===0)J.enableVertexAttribArray(j),y[j]=1;if(s[j]!==u)J.vertexAttribDivisor(j,u),s[j]=u}function R(){let{newAttributes:j,enabledAttributes:u}=U;for(let b=0,y=u.length;b<y;b++)if(u[b]!==j[b])J.disableVertexAttribArray(b),u[b]=0}function k(j,u,b,y,s,r,h){if(h===!0)J.vertexAttribIPointer(j,u,b,s,r);else J.vertexAttribPointer(j,u,b,y,s,r)}function C(j,u,b,y){L();let s=y.attributes,r=b.getAttributes(),h=u.defaultAttributeValues;for(let Q0 in r){let c=r[Q0];if(c.location>=0){let t=s[Q0];if(t===void 0){if(Q0==="instanceMatrix"&&j.instanceMatrix)t=j.instanceMatrix;if(Q0==="instanceColor"&&j.instanceColor)t=j.instanceColor}if(t!==void 0){let{normalized:z0,itemSize:X0}=t,T=Q.get(t);if(T===void 0)continue;let{buffer:x,type:p,bytesPerElement:J0}=T,K0=p===J.INT||p===J.UNSIGNED_INT||t.gpuType===tK;if(t.isInterleavedBufferAttribute){let Z0=t.data,y0=Z0.isInterleavedBuffer===!0?Z0.stride:Z0.itemSize,V0=t.offset;if(Z0.isInstancedInterleavedBuffer||Z0.isInstancedBufferAttribute){for(let E0=0;E0<c.locationSize;E0++)E(c.location+E0,Z0.meshPerAttribute);if(j.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=Z0.meshPerAttribute*Z0.count}else for(let E0=0;E0<c.locationSize;E0++)O(c.location+E0);J.bindBuffer(J.ARRAY_BUFFER,x);for(let E0=0;E0<c.locationSize;E0++)k(c.location+E0,X0/c.locationSize,p,z0,y0*J0,(V0+X0/c.locationSize*E0)*J0,K0)}else{if(t.isInstancedBufferAttribute){for(let Z0=0;Z0<c.locationSize;Z0++)E(c.location+Z0,t.meshPerAttribute);if(j.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=t.meshPerAttribute*t.count}else for(let Z0=0;Z0<c.locationSize;Z0++)O(c.location+Z0);J.bindBuffer(J.ARRAY_BUFFER,x);for(let Z0=0;Z0<c.locationSize;Z0++)k(c.location+Z0,X0/c.locationSize,p,z0,X0*J0,X0/c.locationSize*Z0*J0,K0)}}else if(h!==void 0){let z0=h[Q0];if(z0!==void 0)switch(z0.length){case 2:J.vertexAttrib2fv(c.location,z0);break;case 3:J.vertexAttrib3fv(c.location,z0);break;case 4:J.vertexAttrib4fv(c.location,z0);break;default:J.vertexAttrib1fv(c.location,z0)}}}}R()}function I(){w();for(let j in $){let u=$[j];for(let b in u){let y=u[b];for(let s in y){let r=y[s];for(let h in r)H(r[h].object),delete r[h];delete y[s]}}delete $[j]}}function _(j){if($[j.id]===void 0)return;let u=$[j.id];for(let b in u){let y=u[b];for(let s in y){let r=y[s];for(let h in r)H(r[h].object),delete r[h];delete y[s]}}delete $[j.id]}function V(j){for(let u in $){let b=$[u];for(let y in b){let s=b[y];if(s[j.id]===void 0)continue;let r=s[j.id];for(let h in r)H(r[h].object),delete r[h];delete s[j.id]}}}function B(j){for(let u in $){let b=$[u],y=j.isInstancedMesh===!0?j.id:0,s=b[y];if(s===void 0)continue;for(let r in s){let h=s[r];for(let Q0 in h)H(h[Q0].object),delete h[Q0];delete s[r]}if(delete b[y],Object.keys(b).length===0)delete $[u]}}function w(){if(v(),W=!0,U===Z)return;U=Z,G(U.object)}function v(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:X,reset:w,resetDefaultState:v,dispose:I,releaseStatesOfGeometry:_,releaseStatesOfObject:B,releaseStatesOfProgram:V,initAttributes:L,enableAttribute:O,disableUnusedAttributes:R}}function uN(J,Q,K){let $;function Z(Y){$=Y}function U(Y,G){J.drawArrays($,Y,G),K.update(G,$,1)}function W(Y,G,H){if(H===0)return;J.drawArraysInstanced($,Y,G,H),K.update(G,$,H)}function X(Y,G,H){if(H===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,Y,0,G,0,H);let q=0;for(let F=0;F<H;F++)q+=G[F];K.update(q,$,1)}this.setMode=Z,this.render=U,this.renderInstances=W,this.renderMultiDraw=X}function lN(J,Q,K,$){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let V=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function W(V){if(V!==d9&&$.convert(V)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(V){let B=V===P9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(V!==D9&&V!==w9&&!B&&$.convert(V)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(V){if(V==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";V="mediump"}if(V==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let G=K.precision!==void 0?K.precision:"highp",H=Y(G);if(H!==G)p0("WebGLRenderer:",G,"not supported, using",H,"instead."),G=H;let N=K.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=K.logarithmicDepthBuffer===!0&&N===!1;if(K.reversedDepthBuffer===!0&&N===!1)p0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(K.logarithmicDepthBuffer===!0&&N===!0)p0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),D=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),R=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),I=J.getParameter(J.MAX_SAMPLES),_=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:Y,textureFormatReadable:W,textureTypeReadable:X,precision:G,logarithmicDepthBuffer:q,reversedDepthBuffer:N,maxTextures:F,maxVertexTextures:D,maxTextureSize:L,maxCubemapSize:O,maxAttributes:E,maxVertexUniforms:R,maxVaryings:k,maxFragmentUniforms:C,maxSamples:I,samples:_}}function dN(J){let Q=this,K=null,$=0,Z=!1,U=!1,W=new B9,X=new l0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(N,q){let F=N.length!==0||q||$!==0||Z;return Z=q,$=N.length,F},this.beginShadows=function(){U=!0,H(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(N,q){K=H(N,q,0)},this.setState=function(N,q,F){let{clippingPlanes:D,clipIntersection:L,clipShadows:O}=N,E=J.get(N);if(!Z||D===null||D.length===0||U&&!O)if(U)H(null);else G();else{let R=U?0:$,k=R*4,C=E.clippingState||null;Y.value=C,C=H(D,q,k,F);for(let I=0;I!==k;++I)C[I]=K[I];E.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=R}};function G(){if(Y.value!==K)Y.value=K,Y.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function H(N,q,F,D){let L=N!==null?N.length:0,O=null;if(L!==0){if(O=Y.value,D!==!0||O===null){let E=F+L*4,R=q.matrixWorldInverse;if(X.getNormalMatrix(R),O===null||O.length<E)O=new Float32Array(E);for(let k=0,C=F;k!==L;++k,C+=4)W.copy(N[k]).applyMatrix4(R,X),W.normal.toArray(O,C),O[C+3]=W.constant}Y.value=O,Y.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,O}}var CX=256,cN=3,nN=20,dX=256,cX=16,sN=3,iN=new l,oN=new d0;class TQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new VZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,K=0.1,$=100,Z={}){let{size:U=256,position:W=iN}=Z,X=this._renderer;this._setSize(U);let Y=this._allocateTarget(),G=this._getSourceTarget(!0);if(Q>0)G.texture.mipmapsAutoUpdate=!1;let{autoClear:H,autoClearColor:N,autoClearDepth:q,autoClearStencil:F}=X,D=J.background;if(X.autoClear=!0,X.autoClearColor=!0,X.autoClearDepth=!0,X.autoClearStencil=!0,D===null)J.background=X.getClearColor(oN);let L=new o7(K,$,G);if(L.position.copy(W),L.update(X,J),X.autoClear=H,X.autoClearColor=N,X.autoClearDepth=q,X.autoClearStencil=F,J.background=D,Q>0)G.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(CX,HQ(J))}_fromTexture(J,Q){if(J.mapping===E8||J.mapping===Z8)this._setSize(J.image.length===0?CX:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let K=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM(K),K}_allocateTarget(){let J=this._cubeSize,Q=PQ(J,!1,!1),K=Math.log2(J)-cN;for(let $=0;$<=K;$++)Q.texture.mipmaps.push({width:J>>$,height:J>>$});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,K=this._sourceTarget;if(K===null||K.width!==Q||J&&K.depthBuffer===!1){if(K!==null)K.dispose();this._sourceTarget=PQ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=aN(),this._integrationMaterial=rN();let Q=this._cubeSize,K=J.texture.mipmaps.length-1,$=this._ggxMaterial.uniforms;$.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/cX);for(let U=0;U<=K;U++){let W=TQ.lodToRoughness(U,K);if(U>K-sN)Z.roughness.value=W,this._cubeMapGenerator.render(J,U,this._integrationMaterial);else{let X=W>0?Math.log2(Q)+0.5*Math.log2(6/(dX*Math.pow(W,4)))+0.5:0;$.roughness.value=W,$.lodBias.value=X,this._cubeMapGenerator.render(J,U,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=tN();let K=this._blurMaterial,$=K.uniforms,Z=this._sourceTarget;$.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,$.envMap.value=Z.texture,this._cubeMapGenerator.render(J,0,K),$.envMap.value=J.texture,this._cubeMapGenerator.render(Z,0,K)}}function aN(){return O7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dX}u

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
	`)}function rN(){return O7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cX}},`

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
	`)}function tN(){return O7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nN}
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
	`)}function eN(J){let Q=new WeakMap,K=new WeakMap,$=null;function Z(q,F=!1){if(q===null||q===void 0)return null;if(F)return W(q);return U(q)}function U(q){if(q&&q.isTexture){let F=q.mapping;if(F===p7||F===m7)if(Q.has(q)){let D=Q.get(q).texture;return X(D,q.mapping)}else{let D=q.image;if(D&&D.height>0){let L=new SQ(D.height);return L.fromEquirectangularTexture(J,q),Q.set(q,L),q.addEventListener("dispose",G),X(L.texture,q.mapping)}else return null}}return q}function W(q){if(q&&q.isTexture&&q.isPMREMTexture!==!0){let F=q.mapping,D=F===p7||F===m7,L=F===E8||F===Z8;if(D||L){let O=K.get(q),E=O!==void 0?O.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==E){if($===null)$=new TQ(J);return O=D?$.fromEquirectangular(q,O):$.fromCubemap(q,O),O.texture.pmremVersion=q.pmremVersion,K.set(q,O),O.texture}else if(O!==void 0)return O.texture;else{let R=q.image;if(D&&R&&R.height>0||L&&R&&Y(R)){if($===null)$=new TQ(J);return O=D?$.fromEquirectangular(q):$.fromCubemap(q),O.texture.pmremVersion=q.pmremVersion,K.set(q,O),q.addEventListener("dispose",H),O.texture}else return null}}}return q}function X(q,F){if(F===p7)q.mapping=E8;else if(F===m7)q.mapping=Z8;return q}function Y(q){let F=0,D=6;for(let L=0;L<D;L++)if(q[L]!==void 0)F++;return F===D}function G(q){let F=q.target;F.removeEventListener("dispose",G);let D=Q.get(F);if(D!==void 0)Q.delete(F),D.dispose()}function H(q){let F=q.target;F.removeEventListener("dispose",H);let D=K.get(F);if(D!==void 0)K.delete(F),D.dispose()}function N(){if(Q=new WeakMap,K=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:N}}function Jq(J){let Q={};function K($){if(Q[$]!==void 0)return Q[$];let Z=J.getExtension($);return Q[$]=Z,Z}return{has:function($){return K($)!==null},init:function(){K("EXT_color_buffer_float"),K("WEBGL_clip_cull_distance"),K("OES_texture_float_linear"),K("EXT_color_buffer_half_float"),K("WEBGL_multisampled_render_to_texture"),K("WEBGL_render_shared_exponent")},get:function($){let Z=K($);if(Z===null)I9("WebGLRenderer: "+$+" extension not supported.");return Z}}}function Qq(J,Q,K,$){let Z={},U=new WeakMap,W=new FinalizationRegistry((D)=>delete Z[D]);function X(D){Y(D.target)}function Y(D){if(D.index!==null)Q.remove(D.index);for(let O in D.attributes)Q.remove(D.attributes[O]);D.removeEventListener("dispose",X),delete Z[D.id],W.unregister(D);let L=U.get(D);if(L)Q.remove(L),U.delete(D);if($.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0)delete D._maxInstanceCount;K.memory.geometries--}function G(D,L){if(Z[L.id]!==void 0)return L;return L.addEventListener("dispose",X),Z[L.id]=new WeakRef(L),W.register(L,L.id,L),K.memory.geometries++,L}function H(D){let L=D.attributes;for(let O in L)Q.update(L[O],J.ARRAY_BUFFER)}function N(D){let L=D.index,O=D.attributes.position,E=0;if(O===void 0)return;let R=L!==null?L.count:O.count-1,C=new(O.count>=65535?VQ:FQ)(Math.ceil(R/3)*6,1),I=C.array;if(L!==null){let V=L.array;E=L.version;for(let B=0,w=0;B<R;B+=3){let v=V[B+0],j=V[B+1],u=V[B+2];I[w++]=v,I[w++]=j,I[w++]=j,I[w++]=u,I[w++]=u,I[w++]=v}}else{E=O.version;for(let V=0,B=0;V<R;V+=3){let w=V+0,v=V+1,j=V+2;I[B++]=w,I[B++]=v,I[B++]=v,I[B++]=j,I[B++]=j,I[B++]=w}}C.version=E;let _=U.get(D);if(_)Q.remove(_);U.set(D,C)}function q(D){let L=U.get(D);if(L){let O=D.index;if(O!==null){if(L.version<O.version)N(D)}}else N(D);return U.get(D)}function F(){for(let D in Z){let L=Z[D].deref();if(L!==void 0)Y(L)}}return{get:G,update:H,getWireframeAttribute:q,dispose:F}}function Kq(J,Q,K){let $;function Z(N){$=N}let U,W;function X(N){U=N.type,W=N.bytesPerElement}function Y(N,q){J.drawElements($,q,U,N*W),K.update(q,$,1)}function G(N,q,F){if(F===0)return;J.drawElementsInstanced($,q,U,N*W,F),K.update(q,$,F)}function H(N,q,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,q,0,U,N,0,F);let L=0;for(let O=0;O<F;O++)L+=q[O];K.update(L,$,1)}this.setMode=Z,this.setIndex=X,this.render=Y,this.renderInstances=G,this.renderMultiDraw=H}function $q(J){let Q={geometries:0,textures:0},K={frame:0,calls:0,triangles:0,points:0,lines:0};function $(U,W,X){switch(K.calls++,W){case J.TRIANGLES:K.triangles+=X*(U/3);break;case J.LINES:K.lines+=X*(U/2);break;case J.LINE_STRIP:K.lines+=X*(U-1);break;case J.LINE_LOOP:K.lines+=X*U;break;case J.POINTS:K.points+=X*U;break;default:g0("WebGLInfo: Unknown draw mode:",W);break}}function Z(){K.calls=0,K.triangles=0,K.points=0,K.lines=0}return{memory:Q,render:K,programs:null,autoReset:!0,reset:Z,update:$}}function Zq(J,Q,K){let $=new WeakMap,Z=new EJ;function U(W,X,Y){let G=W.morphTargetInfluences,H=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,N=H!==void 0?H.length:0,q=$.get(X);if(q===void 0||q.count!==N){let w=function(){V.dispose(),$.delete(X),X.removeEventListener("dispose",w)};if(q!==void 0)q.texture.dispose();let F=X.morphAttributes.position!==void 0,D=X.morphAttributes.normal!==void 0,L=X.morphAttributes.color!==void 0,O=X.morphAttributes.position||[],E=X.morphAttributes.normal||[],R=X.morphAttributes.color||[],k=0;if(F===!0)k=1;if(D===!0)k=2;if(L===!0)k=3;let C=X.attributes.position.count*k,I=1;if(C>Q.maxTextureSize)I=Math.ceil(C/Q.maxTextureSize),C=Q.maxTextureSize;let _=new Float32Array(C*I*4*N),V=new qQ(_,C,I,N);V.type=w9,V.needsUpdate=!0;let B=k*4;for(let v=0;v<N;v++){let j=O[v],u=E[v],b=R[v],y=C*I*4*v;for(let s=0;s<j.count;s++){let r=s*B;if(F===!0)Z.fromBufferAttribute(j,s),_[y+r+0]=Z.x,_[y+r+1]=Z.y,_[y+r+2]=Z.z,_[y+r+3]=0;if(D===!0)Z.fromBufferAttribute(u,s),_[y+r+4]=Z.x,_[y+r+5]=Z.y,_[y+r+6]=Z.z,_[y+r+7]=0;if(L===!0)Z.fromBufferAttribute(b,s),_[y+r+8]=Z.x,_[y+r+9]=Z.y,_[y+r+10]=Z.z,_[y+r+11]=b.itemSize===4?Z.w:1}}q={count:N,texture:V,size:new n0(C,I)},$.set(X,q),X.addEventListener("dispose",w)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",W.morphTexture,K);else{let F=0;for(let L=0;L<G.length;L++)F+=G[L];let D=X.morphTargetsRelative?1:1-F;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",D),Y.getUniforms().setValue(J,"morphTargetInfluences",G)}Y.getUniforms().setValue(J,"morphTargetsTexture",q.texture,K),Y.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:U}}function Uq(J,Q,K,$,Z){let U=new WeakMap;function W(G){let H=Z.render.frame,N=G.geometry,q=Q.get(G,N);if(U.get(q)!==H)Q.update(q),U.set(q,H);if(G.isInstancedMesh){if(G.hasEventListener("dispose",Y)===!1)G.addEventListener("dispose",Y);if(U.get(G)!==H){if(K.update(G.instanceMatrix,J.ARRAY_BUFFER),G.instanceColor!==null)K.update(G.instanceColor,J.ARRAY_BUFFER);U.set(G,H)}}if(G.isSkinnedMesh){let F=G.skeleton;if(U.get(F)!==H)F.update(),U.set(F,H)}return q}function X(){U=new WeakMap}function Y(G){let H=G.target;if(H.removeEventListener("dispose",Y),$.releaseStatesOfObject(H),K.remove(H.instanceMatrix),H.instanceColor!==null)K.remove(H.instanceColor)}return{update:W,dispose:X}}var Wq={[dK]:"LINEAR_TONE_MAPPING",[cK]:"REINHARD_TONE_MAPPING",[nK]:"CINEON_TONE_MAPPING",[sK]:"ACES_FILMIC_TONE_MAPPING",[oK]:"AGX_TONE_MAPPING",[aK]:"NEUTRAL_TONE_MAPPING",[iK]:"CUSTOM_TONE_MAPPING"};function Xq(J,Q,K,$,Z,U){let W=new $9(Q,K,{type:J,depthBuffer:Z,stencilBuffer:U,samples:$?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,Y=null,G=null,H=new lJ;H.setAttribute("position",new jJ([-1,3,0,-1,-1,0,3,-1,0],3)),H.setAttribute("uv",new jJ([0,2,0,0,2,0],2));let N=new o$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new MJ(H,N),F=new YZ(-1,1,1,-1,0,1),D=null,L=null,O=!1,E,R=null,k=[],C=!1,I=performance.now();this.setSize=function(_,V){if(W.setSize(_,V),X!==null)X.setSize(_,V);if(Y!==null)Y.setSize(_,V);for(let B=0;B<k.length;B++){let w=k[B];if(w.setSize)w.setSize(_,V)}},this.setEffects=function(_){k=_,C=k.length>0&&k[0].isRenderPass===!0;let{width:V,height:B}=W;if(k.length>0&&X===null)X=new $9(V,B,{type:P9,depthBuffer:!1,stencilBuffer:!1}),Y=new $9(V,B,{type:P9,depthBuffer:!1,stencilBuffer:!1});let w=Z===!0&&k.some((v)=>v.needsDepthTexture===!0);if(w!==(W.depthTexture!==null)){if(w===!0&&G===null){if(G=new W8(V,B),U===!0)G.format=c9,G.type=z8}W.dispose(),W.depthTexture=w?G:null,W.resolveDepthBuffer=w,W.storeMultisampledDepthBuffer=w}for(let v=0;v<k.length;v++){let j=k[v];if(j.setSize)j.setSize(V,B);if(w&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(G)}},this.begin=function(_,V){if(O)return!1;if(_.toneMapping===_9&&k.length===0)return!1;if(R=V,V!==null){let{width:B,height:w}=V;if(W.width!==B||W.height!==w)this.setSize(B,w)}if(C===!1)_.setRenderTarget(W);return E=_.toneMapping,_.toneMapping=_9,!0},this.hasRenderPass=function(){return C},this.end=function(_){_.toneMapping=E,O=!0;let V=performance.now(),B=(V-I)/1000;I=V;let w=W,v=X;for(let j=0;j<k.length;j++){let u=k[j];if(u.enabled===!1)continue;if(u.render(_,v,w,B),u.needsSwap!==!1)w=v,v=v===X?Y:X}if(D!==_.outputColorSpace||L!==_.toneMapping){if(D=_.outputColorSpace,L=_.toneMapping,N.defines={},JJ.getTransfer(D)===HJ)N.defines.SRGB_TRANSFER="";let j=Wq[L];if(j)N.defines[j]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(R),_.render(q,F),R=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(W.dispose(),X!==null)X.dispose();if(Y!==null)Y.dispose();if(G!==null)G.dispose();H.dispose(),N.dispose()}}var nX=new SJ,sX=new W8(1,1),iX=new BQ(1),oX=new qQ,aX=new d$,rX=new MQ,IX=[],kX=[],AX=new Float32Array(16),_X=new Float32Array(9),wX=new Float32Array(4);function D7(J,Q,K){let $=J[0];if($<=0||$>0)return J;let Z=Q*K,U=IX[Z];if(U===void 0)U=new Float32Array(Z),IX[Z]=U;if(Q!==0){$.toArray(U,0);for(let W=1,X=0;W!==Q;++W)X+=K,J[W].toArray(U,X)}return U}function _J(J,Q){if(J.length!==Q.length)return!1;for(let K=0,$=J.length;K<$;K++)if(J[K]!==Q[K])return!1;return!0}function wJ(J,Q){for(let K=0,$=Q.length;K<$;K++)J[K]=Q[K]}function jQ(J,Q){let K=kX[Q];if(K===void 0)K=new Int32Array(Q),kX[Q]=K;for(let $=0;$!==Q;++$)K[$]=J.allocateTextureUnit();return K}function Yq(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1f(this.addr,Q),K[0]=Q}function Gq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(_J(K,Q))return;J.uniform2fv(this.addr,Q),wJ(K,Q)}}function Hq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else if(Q.r!==void 0){if(K[0]!==Q.r||K[1]!==Q.g||K[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),K[0]=Q.r,K[1]=Q.g,K[2]=Q.b}else{if(_J(K,Q))return;J.uniform3fv(this.addr,Q),wJ(K,Q)}}function Nq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(_J(K,Q))return;J.uniform4fv(this.addr,Q),wJ(K,Q)}}function qq(J,Q){let K=this.cache,$=Q.elements;if($===void 0){if(_J(K,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),wJ(K,Q)}else{if(_J(K,$))return;wX.set($),J.uniformMatrix2fv(this.addr,!1,wX),wJ(K,$)}}function Oq(J,Q){let K=this.cache,$=Q.elements;if($===void 0){if(_J(K,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),wJ(K,Q)}else{if(_J(K,$))return;_X.set($),J.uniformMatrix3fv(this.addr,!1,_X),wJ(K,$)}}function Dq(J,Q){let K=this.cache,$=Q.elements;if($===void 0){if(_J(K,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),wJ(K,Q)}else{if(_J(K,$))return;AX.set($),J.uniformMatrix4fv(this.addr,!1,AX),wJ(K,$)}}function Fq(J,Q){let K=this.cache;if(Q=Number(Q),K[0]===Q)return;J.uniform1i(this.addr,Q),K[0]=Q}function Vq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(_J(K,Q))return;J.uniform2iv(this.addr,Q),wJ(K,Q)}}function Eq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else{if(_J(K,Q))return;J.uniform3iv(this.addr,Q),wJ(K,Q)}}function zq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(_J(K,Q))return;J.uniform4iv(this.addr,Q),wJ(K,Q)}}function Rq(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1ui(this.addr,Q),K[0]=Q}function Mq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(_J(K,Q))return;J.uniform2uiv(this.addr,Q),wJ(K,Q)}}function Lq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else{if(_J(K,Q))return;J.uniform3uiv(this.addr,Q),wJ(K,Q)}}function Bq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(_J(K,Q))return;J.uniform4uiv(this.addr,Q),wJ(K,Q)}}function vQ(J){if(J.version===0)J.compareFunction=g$,J.needsUpdate=!0;return J}function Cq(J,Q,K){let $=this.cache,Z=K.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)U=vQ(sX);else U=nX;K.setTexture2D(Q||U,Z)}function Iq(J,Q,K){let $=this.cache,Z=K.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;K.setTexture3D(Q||aX,Z)}function kq(J,Q,K){let $=this.cache,Z=K.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=vQ(iX);else U=rX;K.setTextureCube(Q||U,Z)}function Aq(J,Q,K){let $=this.cache,Z=K.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;K.setTexture2DArray(Q||oX,Z)}function _q(J){switch(J){case 5126:return Yq;case 35664:return Gq;case 35665:return Hq;case 35666:return Nq;case 35674:return qq;case 35675:return Oq;case 35676:return Dq;case 5124:case 35670:return Fq;case 35667:case 35671:return Vq;case 35668:case 35672:return Eq;case 35669:case 35673:return zq;case 5125:return Rq;case 36294:return Mq;case 36295:return Lq;case 36296:return Bq;case 35678:case 36198:case 36298:case 36306:case 35682:return Cq;case 35679:case 36299:case 36307:return Iq;case 35680:case 36300:case 36308:case 36293:return kq;case 36289:case 36303:case 36311:case 36292:return Aq}}function wq(J,Q){J.uniform1fv(this.addr,Q)}function Pq(J,Q){let K=D7(Q,this.size,2);J.uniform2fv(this.addr,K)}function Tq(J,Q){let K=D7(Q,this.size,3);J.uniform3fv(this.addr,K)}function Sq(J,Q){let K=D7(Q,this.size,4);J.uniform4fv(this.addr,K)}function jq(J,Q){let K=D7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,K)}function vq(J,Q){let K=D7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,K)}function fq(J,Q){let K=D7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,K)}function bq(J,Q){J.uniform1iv(this.addr,Q)}function yq(J,Q){J.uniform2iv(this.addr,Q)}function hq(J,Q){J.uniform3iv(this.addr,Q)}function xq(J,Q){J.uniform4iv(this.addr,Q)}function gq(J,Q){J.uniform1uiv(this.addr,Q)}function pq(J,Q){J.uniform2uiv(this.addr,Q)}function mq(J,Q){J.uniform3uiv(this.addr,Q)}function uq(J,Q){J.uniform4uiv(this.addr,Q)}function lq(J,Q,K){let $=this.cache,Z=Q.length,U=jQ(K,Z);if(!_J($,U))J.uniform1iv(this.addr,U),wJ($,U);let W;if(this.type===J.SAMPLER_2D_SHADOW)W=vQ(sX);else W=nX;for(let X=0;X!==Z;++X)K.setTexture2D(Q[X]||W,U[X])}function dq(J,Q,K){let $=this.cache,Z=Q.length,U=jQ(K,Z);if(!_J($,U))J.uniform1iv(this.addr,U),wJ($,U);for(let W=0;W!==Z;++W)K.setTexture3D(Q[W]||aX,U[W])}function cq(J,Q,K){let $=this.cache,Z=Q.length,U=jQ(K,Z);if(!_J($,U))J.uniform1iv(this.addr,U),wJ($,U);let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=vQ(iX);else W=rX;for(let X=0;X!==Z;++X)K.setTextureCube(Q[X]||W,U[X])}function nq(J,Q,K){let $=this.cache,Z=Q.length,U=jQ(K,Z);if(!_J($,U))J.uniform1iv(this.addr,U),wJ($,U);for(let W=0;W!==Z;++W)K.setTexture2DArray(Q[W]||oX,U[W])}function sq(J){switch(J){case 5126:return wq;case 35664:return Pq;case 35665:return Tq;case 35666:return Sq;case 35674:return jq;case 35675:return vq;case 35676:return fq;case 5124:case 35670:return bq;case 35667:case 35671:return yq;case 35668:case 35672:return hq;case 35669:case 35673:return xq;case 5125:return gq;case 36294:return pq;case 36295:return mq;case 36296:return uq;case 35678:case 36198:case 36298:case 36306:case 35682:return lq;case 35679:case 36299:case 36307:return dq;case 35680:case 36300:case 36308:case 36293:return cq;case 36289:case 36303:case 36311:case 36292:return nq}}class tX{constructor(J,Q,K){this.id=J,this.addr=K,this.cache=[],this.type=Q.type,this.setValue=_q(Q.type)}}class eX{constructor(J,Q,K){this.id=J,this.addr=K,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=sq(Q.type)}}class JY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,K){let $=this.seq;for(let Z=0,U=$.length;Z!==U;++Z){let W=$[Z];W.setValue(J,Q[W.id],K)}}}var OZ=/(\w+)(\])?(\[|\.)?/g;function PX(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function iq(J,Q,K){let $=J.name,Z=$.length;OZ.lastIndex=0;while(!0){let U=OZ.exec($),W=OZ.lastIndex,X=U[1],Y=U[2]==="]",G=U[3];if(Y)X=X|0;if(G===void 0||G==="["&&W+2===Z){PX(K,G===void 0?new tX(X,J,Q):new eX(X,J,Q));break}else{let N=K.map[X];if(N===void 0)N=new JY(X),PX(K,N);K=N}}}class t7{constructor(J,Q){this.seq=[],this.map={};let K=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let U=0;U<K;++U){let W=J.getActiveUniform(Q,U),X=J.getUniformLocation(Q,W.name);iq(W,X,this)}let $=[],Z=[];for(let U of this.seq)if(U.type===J.SAMPLER_2D_SHADOW||U.type===J.SAMPLER_CUBE_SHADOW||U.type===J.SAMPLER_2D_ARRAY_SHADOW)$.push(U);else Z.push(U);if($.length>0)this.seq=$.concat(Z)}setValue(J,Q,K,$){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,K,$)}setOptional(J,Q,K){let $=Q[K];if($!==void 0)this.setValue(J,K,$)}static upload(J,Q,K,$){for(let Z=0,U=Q.length;Z!==U;++Z){let W=Q[Z],X=K[W.id];if(X.needsUpdate!==!1)W.setValue(J,X.value,$)}}static seqWithValue(J,Q){let K=[];for(let $=0,Z=J.length;$!==Z;++$){let U=J[$];if(U.id in Q)K.push(U)}return K}}function TX(J,Q,K){let $=J.createShader(Q);return J.shaderSource($,K),J.compileShader($),$}var oq=37297,aq=0;function rq(J,Q){let K=J.split(`
`),$=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,K.length);for(let W=Z;W<U;W++){let X=W+1;$.push(`${X===Q?">":" "} ${X}: ${K[W]}`)}return $.join(`
`)}var SX=new l0;function tq(J){JJ._getMatrix(SX,JJ.workingColorSpace,J);let Q=`mat3( ${SX.elements.map((K)=>K.toFixed(4))} )`;switch(JJ.getTransfer(J)){case y$:return[Q,"LinearTransferOETF"];case HJ:return[Q,"sRGBTransferOETF"];default:return p0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function jX(J,Q,K){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),U=(J.getShaderInfoLog(Q)||"").trim();if($&&U==="")return"";let W=/ERROR: 0:(\d+)/.exec(U);if(W){let X=parseInt(W[1]);return K.toUpperCase()+`

`+U+`

`+rq(J.getShaderSource(Q),X)}else return U}function eq(J,Q){let K=tq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${K[1]}( vec4( ${K[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J1={[dK]:"Linear",[cK]:"Reinhard",[nK]:"Cineon",[sK]:"ACESFilmic",[oK]:"AgX",[aK]:"Neutral",[iK]:"Custom"};function Q1(J,Q){let K=J1[Q];if(K===void 0)return p0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+K+"ToneMapping( color ); }"}var wQ=new l;function K1(){JJ.getLuminanceCoefficients(wQ);let J=wQ.x.toFixed(4),Q=wQ.y.toFixed(4),K=wQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${K} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function $1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(r7).join(`
`)}function Z1(J){let Q=[];for(let K in J){let $=J[K];if($===!1)continue;Q.push("#define "+K+" "+$)}return Q.join(`
`)}function U1(J,Q){let K={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<$;Z++){let U=J.getActiveAttrib(Q,Z),W=U.name,X=1;if(U.type===J.FLOAT_MAT2)X=2;if(U.type===J.FLOAT_MAT3)X=3;if(U.type===J.FLOAT_MAT4)X=4;K[W]={type:U.type,location:J.getAttribLocation(Q,W),locationSize:X}}return K}function r7(J){return J!==""}function vX(J,Q){let K=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,K).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function fX(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var W1=/^[ \t]*#include +<([\w\d./]+)>/gm;function FZ(J){return J.replace(W1,X1)}function X1(J,Q){let K=s0[Q];if(K===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return FZ(K)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bX(J){return J.replace(Y1,G1)}function G1(J,Q,K,$){let Z="";for(let U=parseInt(Q);U<parseInt(K);U++)Z+=$.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function yX(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var H1={[x7]:"SHADOWMAP_TYPE_PCF",[G7]:"SHADOWMAP_TYPE_VSM"};function N1(J){return H1[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q1={[Z8]:"ENVMAP_MODE_REFRACTION"};function O1(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return q1[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D1={[lW]:"ENVMAP_BLENDING_MULTIPLY",[dW]:"ENVMAP_BLENDING_MIX",[cW]:"ENVMAP_BLENDING_ADD"};function F1(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return D1[J.combine]||"ENVMAP_BLENDING_NONE"}function V1(J,Q,K,$){let Z=J.getContext(),U=K.defines,W=K.vertexShader,X=K.fragmentShader,Y=N1(K),G=K.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",H=O1(K),N=F1(K),q=$1(K),F=Z1(U),D=Z.createProgram(),L,O,E=K.glslVersion?"#version "+K.glslVersion+`
`:"";if(K.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,F].filter(r7).join(`
`),L.length>0)L+=`
`;if(O=["#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,F].filter(r7).join(`
`),O.length>0)O+=`
`}else L=[yX(K),"#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,F,K.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",K.batching?"#define USE_BATCHING":"",K.batchingColor?"#define USE_BATCHING_COLOR":"",K.instancing?"#define USE_INSTANCING":"",K.instancingColor?"#define USE_INSTANCING_COLOR":"",K.instancingMorph?"#define USE_INSTANCING_MORPH":"",K.useFog&&K.fog?"#define USE_FOG":"",K.useFog&&K.fogExp2?"#define FOG_EXP2":"",K.map?"#define USE_MAP":"",K.envMap?"#define USE_ENVMAP":"",K.envMap?"#define "+H:"",K.lightMap?"#define USE_LIGHTMAP":"",K.aoMap?"#define USE_AOMAP":"",K.bumpMap?"#define USE_BUMPMAP":"",K.normalMap?"#define USE_NORMALMAP":"",K.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",K.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",K.displacementMap?"#define USE_DISPLACEMENTMAP":"",K.emissiveMap?"#define USE_EMISSIVEMAP":"",K.anisotropy?"#define USE_ANISOTROPY":"",K.anisotropyMap?"#define USE_ANISOTROPYMAP":"",K.clearcoatMap?"#define USE_CLEARCOATMAP":"",K.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",K.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",K.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",K.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",K.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",K.specularMap?"#define USE_SPECULARMAP":"",K.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",K.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",K.roughnessMap?"#define USE_ROUGHNESSMAP":"",K.metalnessMap?"#define USE_METALNESSMAP":"",K.alphaMap?"#define USE_ALPHAMAP":"",K.alphaHash?"#define USE_ALPHAHASH":"",K.transmission?"#define USE_TRANSMISSION":"",K.transmissionMap?"#define USE_TRANSMISSIONMAP":"",K.thicknessMap?"#define USE_THICKNESSMAP":"",K.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",K.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",K.mapUv?"#define MAP_UV "+K.mapUv:"",K.alphaMapUv?"#define ALPHAMAP_UV "+K.alphaMapUv:"",K.lightMapUv?"#define LIGHTMAP_UV "+K.lightMapUv:"",K.aoMapUv?"#define AOMAP_UV "+K.aoMapUv:"",K.emissiveMapUv?"#define EMISSIVEMAP_UV "+K.emissiveMapUv:"",K.bumpMapUv?"#define BUMPMAP_UV "+K.bumpMapUv:"",K.normalMapUv?"#define NORMALMAP_UV "+K.normalMapUv:"",K.displacementMapUv?"#define DISPLACEMENTMAP_UV "+K.displacementMapUv:"",K.metalnessMapUv?"#define METALNESSMAP_UV "+K.metalnessMapUv:"",K.roughnessMapUv?"#define ROUGHNESSMAP_UV "+K.roughnessMapUv:"",K.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+K.anisotropyMapUv:"",K.clearcoatMapUv?"#define CLEARCOATMAP_UV "+K.clearcoatMapUv:"",K.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+K.clearcoatNormalMapUv:"",K.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+K.clearcoatRoughnessMapUv:"",K.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+K.diffuseRoughnessMapUv:"",K.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+K.iridescenceMapUv:"",K.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+K.iridescenceThicknessMapUv:"",K.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+K.sheenColorMapUv:"",K.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+K.sheenRoughnessMapUv:"",K.specularMapUv?"#define SPECULARMAP_UV "+K.specularMapUv:"",K.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+K.specularColorMapUv:"",K.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+K.specularIntensityMapUv:"",K.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+K.transmissionMapUv:"",K.thicknessMapUv?"#define THICKNESSMAP_UV "+K.thicknessMapUv:"",K.vertexTangents&&K.flatShading===!1?"#define USE_TANGENT":"",K.vertexNormals?"#define HAS_NORMAL":"",K.vertexColors?"#define USE_COLOR":"",K.vertexAlphas?"#define USE_COLOR_ALPHA":"",K.vertexUv1s?"#define USE_UV1":"",K.vertexUv2s?"#define USE_UV2":"",K.vertexUv3s?"#define USE_UV3":"",K.pointsUvs?"#define USE_POINTS_UV":"",K.flatShading?"#define FLAT_SHADED":"",K.skinning?"#define USE_SKINNING":"",K.morphTargets?"#define USE_MORPHTARGETS":"",K.morphNormals&&K.flatShading===!1?"#define USE_MORPHNORMALS":"",K.morphColors?"#define USE_MORPHCOLORS":"",K.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+K.morphTextureStride:"",K.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+K.morphTargetsCount:"",K.doubleSided?"#define DOUBLE_SIDED":"",K.flipSided?"#define FLIP_SIDED":"",K.shadowMapEnabled?"#define USE_SHADOWMAP":"",K.shadowMapEnabled?"#define "+Y:"",K.sizeAttenuation?"#define USE_SIZEATTENUATION":"",K.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",K.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(r7).join(`
`),O=[yX(K),"#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,F,K.useFog&&K.fog?"#define USE_FOG":"",K.useFog&&K.fogExp2?"#define FOG_EXP2":"",K.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",K.map?"#define USE_MAP":"",K.matcap?"#define USE_MATCAP":"",K.envMap?"#define USE_ENVMAP":"",K.envMap?"#define "+G:"",K.envMap?"#define "+H:"",K.envMap?"#define "+N:"",K.envMapPMREM?"#define ENVMAP_MAX_LOD "+K.envMapMaxLod+".0":"",K.envMapPMREM?"#define ENVMAP_SIZE "+K.envMapSize+".0":"",K.lightMap?"#define USE_LIGHTMAP":"",K.aoMap?"#define USE_AOMAP":"",K.bumpMap?"#define USE_BUMPMAP":"",K.normalMap?"#define USE_NORMALMAP":"",K.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",K.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",K.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",K.emissiveMap?"#define USE_EMISSIVEMAP":"",K.anisotropy?"#define USE_ANISOTROPY":"",K.anisotropyMap?"#define USE_ANISOTROPYMAP":"",K.clearcoat?"#define USE_CLEARCOAT":"",K.clearcoatMap?"#define USE_CLEARCOATMAP":"",K.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",K.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",K.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",K.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",K.dispersion?"#define USE_DISPERSION":"",K.retroreflection?"#define USE_RETROREFLECTION":"",K.iridescence?"#define USE_IRIDESCENCE":"",K.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",K.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",K.specularMap?"#define USE_SPECULARMAP":"",K.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",K.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",K.roughnessMap?"#define USE_ROUGHNESSMAP":"",K.metalnessMap?"#define USE_METALNESSMAP":"",K.alphaMap?"#define USE_ALPHAMAP":"",K.alphaTest?"#define USE_ALPHATEST":"",K.alphaHash?"#define USE_ALPHAHASH":"",K.sheen?"#define USE_SHEEN":"",K.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",K.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",K.transmission?"#define USE_TRANSMISSION":"",K.transmissionMap?"#define USE_TRANSMISSIONMAP":"",K.thicknessMap?"#define USE_THICKNESSMAP":"",K.vertexTangents&&K.flatShading===!1?"#define USE_TANGENT":"",K.vertexColors||K.instancingColor?"#define USE_COLOR":"",K.vertexAlphas||K.batchingColor?"#define USE_COLOR_ALPHA":"",K.vertexUv1s?"#define USE_UV1":"",K.vertexUv2s?"#define USE_UV2":"",K.vertexUv3s?"#define USE_UV3":"",K.pointsUvs?"#define USE_POINTS_UV":"",K.gradientMap?"#define USE_GRADIENTMAP":"",K.flatShading?"#define FLAT_SHADED":"",K.doubleSided?"#define DOUBLE_SIDED":"",K.flipSided?"#define FLIP_SIDED":"",K.shadowMapEnabled?"#define USE_SHADOWMAP":"",K.shadowMapEnabled?"#define "+Y:"",K.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",K.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",K.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",K.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",K.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",K.toneMapping!==_9?"#define TONE_MAPPING":"",K.toneMapping!==_9?s0.tonemapping_pars_fragment:"",K.toneMapping!==_9?Q1("toneMapping",K.toneMapping):"",K.dithering?"#define DITHERING":"",K.opaque?"#define OPAQUE":"",s0.colorspace_pars_fragment,eq("linearToOutputTexel",K.outputColorSpace),K1(),K.useDepthPacking?"#define DEPTH_PACKING "+K.depthPacking:"",`
`].filter(r7).join(`
`);if(W=FZ(W),W=vX(W,K),W=fX(W,K),X=FZ(X),X=vX(X,K),X=fX(X,K),W=bX(W),X=bX(X),K.isRawShaderMaterial!==!0)E=`#version 300 es
`,L=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,O=["#define varying in",K.glslVersion===p$?"":"layout(location = 0) out highp vec4 pc_fragColor;",K.glslVersion===p$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let R=E+L+W,k=E+O+X,C=TX(Z,Z.VERTEX_SHADER,R),I=TX(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(D,C),Z.attachShader(D,I),K.index0AttributeName!==void 0)Z.bindAttribLocation(D,0,K.index0AttributeName);else if(K.hasPositionAttribute===!0)Z.bindAttribLocation(D,0,"position");Z.linkProgram(D);function _(v){if(J.debug.checkShaderErrors){let j=Z.getProgramInfoLog(D)||"",u=Z.getShaderInfoLog(C)||"",b=Z.getShaderInfoLog(I)||"",y=j.trim(),s=u.trim(),r=b.trim(),h=!0,Q0=!0;if(Z.getProgramParameter(D,Z.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,D,C,I);else{let c=jX(Z,C,"vertex"),t=jX(Z,I,"fragment");g0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(D,Z.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+y+`
`+c+`
`+t)}else if(y!=="")p0("WebGLProgram: Program Info Log:",y);else if(s===""||r==="")Q0=!1;if(Q0)v.diagnostics={runnable:h,programLog:y,vertexShader:{log:s,prefix:L},fragmentShader:{log:r,prefix:O}}}Z.deleteShader(C),Z.deleteShader(I),V=new t7(Z,D),B=U1(Z,D)}let V;this.getUniforms=function(){if(V===void 0)_(this);return V};let B;this.getAttributes=function(){if(B===void 0)_(this);return B};let w=K.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=Z.getProgramParameter(D,oq);return w},this.destroy=function(){$.releaseStatesOfProgram(this),Z.deleteProgram(D),this.program=void 0},this.type=K.shaderType,this.name=K.shaderName,this.id=aq++,this.cacheKey=Q,this.usedTimes=1,this.program=D,this.vertexShader=C,this.fragmentShader=I,this}var E1=0;class QY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,K){let $=this._getShaderCacheForMaterial(J);if($.has(Q)===!1)$.add(Q),Q.usedTimes++;if($.has(K)===!1)$.add(K),K.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let K of Q)if(K.usedTimes--,K.usedTimes===0)this.shaderCache.delete(K.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,K=Q.get(J);if(K===void 0)K=new Set,Q.set(J,K);return K}_getShaderStage(J){let Q=this.shaderCache,K=Q.get(J);if(K===void 0)K=new KY(J),Q.set(J,K);return K}}class KY{constructor(J){this.id=E1++,this.code=J,this.usedTimes=0}}function z1(J){return J===M8||J===XQ||J===YQ}function R1(J,Q,K,$,Z,U){let W=new OQ,X=new QY,Y=new Set,G=[],H=new Map,N=$.logarithmicDepthBuffer,q={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(V){if(Y.add(V),V===0)return"uv";return`uv${V}`}function D(V,B,w,v,j,u){let b=v.fog,y=j.geometry,s=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?v.environment:null,r=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,h=Q.get(V.envMap||s,r),Q0=q[V.type],c=$.precision;if(V.precision!==null){if(c=$.getMaxPrecision(V.precision),c!==V.precision)p0("WebGLProgram.getParameters:",V.precision,"not supported, using",c,"instead.")}let t=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,z0=t!==void 0?t.length:0,X0=0;if(y.morphAttributes.position!==void 0)X0=1;if(y.morphAttributes.normal!==void 0)X0=2;if(y.morphAttributes.color!==void 0)X0=3;let T,x,p,J0;if(Q0){let M0=S9[Q0];T=M0.vertexShader,x=M0.fragmentShader}else{T=V.vertexShader,x=V.fragmentShader;let M0=X.getVertexShaderStage(V),o0=X.getFragmentShaderStage(V);X.update(V,M0,o0),p=M0.id,J0=o0.id}let K0=J.getRenderTarget(),Z0=J.state.buffers.depth.getReversed(),y0=j.isInstancedMesh===!0,V0=j.isBatchedMesh===!0,E0=!!V.map,i0=!!V.matcap,f0=!!h,T0=f0&&h.isPMREMTexture===!0,u0=!!V.aoMap,ZJ=!!V.lightMap,DJ=!!V.bumpMap&&V.wireframe===!1,WJ=!!V.normalMap,NJ=!!V.displacementMap,kJ=!!V.emissiveMap,BJ=!!V.metalnessMap,PJ=!!V.roughnessMap,f=V.anisotropy>0,fJ=V.clearcoat>0,KJ=V.diffuseRoughness>0,zJ=V.dispersion>0,a=V.retroreflectivity>0,A0=V.iridescence>0,O0=V.sheen>0,I0=V.transmission>0,t0=f&&!!V.anisotropyMap,A=fJ&&!!V.clearcoatMap,z=fJ&&!!V.clearcoatNormalMap,g=fJ&&!!V.clearcoatRoughnessMap,W0=KJ&&!!V.diffuseRoughnessMap,$0=A0&&!!V.iridescenceMap,Y0=A0&&!!V.iridescenceThicknessMap,H0=O0&&!!V.sheenColorMap,i=O0&&!!V.sheenRoughnessMap,e=!!V.specularMap,q0=!!V.specularColorMap,h0=!!V.specularIntensityMap,P=I0&&!!V.transmissionMap,o=I0&&!!V.thicknessMap,U0=!!V.gradientMap,G0=!!V.alphaMap,R0=V.alphaTest>0,B0=!!V.alphaHash,_0=!!V.extensions,N0=_9;if(V.toneMapped){if(K0===null||K0.isXRRenderTarget===!0)N0=J.toneMapping}let c0=T0?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,v0={shaderID:Q0,shaderType:V.type,shaderName:V.name,vertexShader:T,fragmentShader:x,defines:V.defines,customVertexShaderID:p,customFragmentShaderID:J0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:c,batching:V0,batchingColor:V0&&j._colorsTexture!==null,instancing:y0,instancingColor:y0&&j.instanceColor!==null,instancingMorph:y0&&j.morphTexture!==null,outputColorSpace:K0===null?J.outputColorSpace:K0.isXRRenderTarget===!0?K0.texture.colorSpace:JJ.workingColorSpace,alphaToCoverage:!!V.alphaToCoverage,map:E0,matcap:i0,envMap:f0,envMapMode:f0&&h.mapping,envMapPMREM:T0,envMapMaxLod:T0?c0.length-1:null,envMapSize:T0?c0[0].width:null,aoMap:u0,lightMap:ZJ,bumpMap:DJ,normalMap:WJ,displacementMap:NJ,emissiveMap:kJ,normalMapObjectSpace:WJ&&V.normalMapType===QX,normalMapTangentSpace:WJ&&V.normalMapType===f$,packedNormalMap:WJ&&V.normalMapType===f$&&z1(V.normalMap.format),metalnessMap:BJ,roughnessMap:PJ,anisotropy:f,anisotropyMap:t0,clearcoat:fJ,clearcoatMap:A,clearcoatNormalMap:z,clearcoatRoughnessMap:g,diffuseRoughness:KJ,diffuseRoughnessMap:W0,dispersion:zJ,retroreflection:a,iridescence:A0,iridescenceMap:$0,iridescenceThicknessMap:Y0,sheen:O0,sheenColorMap:H0,sheenRoughnessMap:i,specularMap:e,specularColorMap:q0,specularIntensityMap:h0,transmission:I0,transmissionMap:P,thicknessMap:o,gradientMap:U0,opaque:V.transparent===!1&&V.blending===g7&&V.alphaToCoverage===!1,alphaMap:G0,alphaTest:R0,alphaHash:B0,combine:V.combine,mapUv:E0&&F(V.map.channel),aoMapUv:u0&&F(V.aoMap.channel),lightMapUv:ZJ&&F(V.lightMap.channel),bumpMapUv:DJ&&F(V.bumpMap.channel),normalMapUv:WJ&&F(V.normalMap.channel),displacementMapUv:NJ&&F(V.displacementMap.channel),emissiveMapUv:kJ&&F(V.emissiveMap.channel),metalnessMapUv:BJ&&F(V.metalnessMap.channel),roughnessMapUv:PJ&&F(V.roughnessMap.channel),anisotropyMapUv:t0&&F(V.anisotropyMap.channel),clearcoatMapUv:A&&F(V.clearcoatMap.channel),clearcoatNormalMapUv:z&&F(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&F(V.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W0&&F(V.diffuseRoughnessMap.channel),iridescenceMapUv:$0&&F(V.iridescenceMap.channel),iridescenceThicknessMapUv:Y0&&F(V.iridescenceThicknessMap.channel),sheenColorMapUv:H0&&F(V.sheenColorMap.channel),sheenRoughnessMapUv:i&&F(V.sheenRoughnessMap.channel),specularMapUv:e&&F(V.specularMap.channel),specularColorMapUv:q0&&F(V.specularColorMap.channel),specularIntensityMapUv:h0&&F(V.specularIntensityMap.channel),transmissionMapUv:P&&F(V.transmissionMap.channel),thicknessMapUv:o&&F(V.thicknessMap.channel),alphaMapUv:G0&&F(V.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(WJ||f),vertexNormals:!!y.attributes.normal,vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!y.attributes.uv&&(E0||G0),fog:!!b,useFog:V.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:V.wireframe===!1&&(V.flatShading===!0||y.attributes.normal===void 0&&WJ===!1&&(V.isMeshLambertMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isMeshPhysicalMaterial)),sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:Z0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:z0,morphTextureStride:X0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:u.filter((M0)=>M0.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:N0,decodeVideoTexture:E0&&V.map.isVideoTexture===!0&&JJ.getTransfer(V.map.colorSpace)===HJ,decodeVideoTextureEmissive:kJ&&V.emissiveMap.isVideoTexture===!0&&JJ.getTransfer(V.emissiveMap.colorSpace)===HJ,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===A9,flipSided:V.side===nJ,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:_0&&V.extensions.clipCullDistance===!0&&K.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_0&&V.extensions.multiDraw===!0||V0)&&K.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:K.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return v0.vertexUv1s=Y.has(1),v0.vertexUv2s=Y.has(2),v0.vertexUv3s=Y.has(3),Y.clear(),v0}function L(V){let B=[];if(V.shaderID)B.push(V.shaderID);else B.push(V.customVertexShaderID),B.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let w in V.defines)B.push(w),B.push(V.defines[w]);if(V.isRawShaderMaterial===!1)O(B,V),E(B,V);return B.push(V.customProgramCacheKey),B.join()}function O(V,B){V.push(B.precision),V.push(B.outputColorSpace),V.push(B.envMapMode),V.push(B.envMapPMREM),V.push(B.envMapMaxLod),V.push(B.envMapSize),V.push(B.mapUv),V.push(B.alphaMapUv),V.push(B.lightMapUv),V.push(B.aoMapUv),V.push(B.bumpMapUv),V.push(B.normalMapUv),V.push(B.displacementMapUv),V.push(B.emissiveMapUv),V.push(B.metalnessMapUv),V.push(B.roughnessMapUv),V.push(B.anisotropyMapUv),V.push(B.clearcoatMapUv),V.push(B.clearcoatNormalMapUv),V.push(B.clearcoatRoughnessMapUv),V.push(B.diffuseRoughnessMapUv),V.push(B.iridescenceMapUv),V.push(B.iridescenceThicknessMapUv),V.push(B.sheenColorMapUv),V.push(B.sheenRoughnessMapUv),V.push(B.specularMapUv),V.push(B.specularColorMapUv),V.push(B.specularIntensityMapUv),V.push(B.transmissionMapUv),V.push(B.thicknessMapUv),V.push(B.combine),V.push(B.fogExp2),V.push(B.sizeAttenuation),V.push(B.morphTargetsCount),V.push(B.numSunLights),V.push(B.numDirLights),V.push(B.numPointLights),V.push(B.numSpotLights),V.push(B.numSpotLightMaps),V.push(B.numHemiLights),V.push(B.numRectAreaLights),V.push(B.numSunLightShadows),V.push(B.numDirLightShadows),V.push(B.numPointLightShadows),V.push(B.numSpotLightShadows),V.push(B.numSpotLightShadowsWithMaps),V.push(B.numLightProbeGrids),V.push(B.shadowMapType),V.push(B.toneMapping),V.push(B.numClippingPlanes),V.push(B.numClipIntersection),V.push(B.depthPacking)}function E(V,B){if(W.disableAll(),B.instancing)W.enable(0);if(B.instancingColor)W.enable(1);if(B.instancingMorph)W.enable(2);if(B.matcap)W.enable(3);if(B.envMap)W.enable(4);if(B.normalMapObjectSpace)W.enable(5);if(B.normalMapTangentSpace)W.enable(6);if(B.clearcoat)W.enable(7);if(B.iridescence)W.enable(8);if(B.alphaTest)W.enable(9);if(B.vertexColors)W.enable(10);if(B.vertexAlphas)W.enable(11);if(B.vertexUv1s)W.enable(12);if(B.vertexUv2s)W.enable(13);if(B.vertexUv3s)W.enable(14);if(B.vertexTangents)W.enable(15);if(B.anisotropy)W.enable(16);if(B.alphaHash)W.enable(17);if(B.batching)W.enable(18);if(B.dispersion)W.enable(19);if(B.retroreflection)W.enable(24);if(B.diffuseRoughness)W.enable(25);if(B.batchingColor)W.enable(20);if(B.gradientMap)W.enable(21);if(B.packedNormalMap)W.enable(22);if(B.vertexNormals)W.enable(23);if(V.push(W.mask),W.disableAll(),B.fog)W.enable(0);if(B.useFog)W.enable(1);if(B.flatShading)W.enable(2);if(B.logarithmicDepthBuffer)W.enable(3);if(B.reversedDepthBuffer)W.enable(4);if(B.skinning)W.enable(5);if(B.morphTargets)W.enable(6);if(B.morphNormals)W.enable(7);if(B.morphColors)W.enable(8);if(B.premultipliedAlpha)W.enable(9);if(B.shadowMapEnabled)W.enable(10);if(B.doubleSided)W.enable(11);if(B.flipSided)W.enable(12);if(B.useDepthPacking)W.enable(13);if(B.dithering)W.enable(14);if(B.transmission)W.enable(15);if(B.sheen)W.enable(16);if(B.opaque)W.enable(17);if(B.pointsUvs)W.enable(18);if(B.decodeVideoTexture)W.enable(19);if(B.decodeVideoTextureEmissive)W.enable(20);if(B.alphaToCoverage)W.enable(21);if(B.numLightProbeGrids>0)W.enable(22);if(B.hasPositionAttribute)W.enable(23);V.push(W.mask)}function R(V){let B=q[V.type],w;if(B){let v=S9[B];w=FX.clone(v.uniforms)}else w=V.uniforms;return w}function k(V,B){let w=H.get(B);if(w!==void 0)++w.usedTimes;else w=new V1(J,B,V,Z),G.push(w),H.set(B,w);return w}function C(V){if(--V.usedTimes===0){let B=G.indexOf(V);G[B]=G[G.length-1],G.pop(),H.delete(V.cacheKey),V.destroy()}}function I(V){X.remove(V)}function _(){X.dispose()}return{getParameters:D,getProgramCacheKey:L,getUniforms:R,acquireProgram:k,releaseProgram:C,releaseShaderCache:I,programs:G,dispose:_}}function M1(){let J=new WeakMap;function Q(W){return J.has(W)}function K(W){let X=J.get(W);if(X===void 0)X={},J.set(W,X);return X}function $(W){J.delete(W)}function Z(W,X,Y){J.get(W)[X]=Y}function U(){J=new WeakMap}return{has:Q,get:K,remove:$,update:Z,dispose:U}}function L1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function hX(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function xX(){let J=[],Q=0,K=[],$=[],Z=[];function U(){Q=0,K.length=0,$.length=0,Z.length=0}function W(q){let F=0;if(q.isInstancedMesh)F+=2;if(q.isSkinnedMesh)F+=1;return F}function X(q,F,D,L,O,E){let R=J[Q];if(R===void 0)R={id:q.id,object:q,geometry:F,material:D,materialVariant:W(q),groupOrder:L,renderOrder:q.renderOrder,z:O,group:E},J[Q]=R;else R.id=q.id,R.object=q,R.geometry=F,R.material=D,R.materialVariant=W(q),R.groupOrder=L,R.renderOrder=q.renderOrder,R.z=O,R.group=E;return Q++,R}function Y(q,F,D,L,O,E,R){if(R.reversedDepth===!0)O=-O;let k=X(q,F,D,L,O,E);if(D.transmission>0)$.push(k);else if(D.transparent===!0)Z.push(k);else K.push(k)}function G(q,F,D,L,O,E){let R=X(q,F,D,L,O,E);if(D.transmission>0)$.unshift(R);else if(D.transparent===!0)Z.unshift(R);else K.unshift(R)}function H(q,F){if(K.length>1)K.sort(q||L1);if($.length>1)$.sort(F||hX);if(Z.length>1)Z.sort(F||hX)}function N(){for(let q=Q,F=J.length;q<F;q++){let D=J[q];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:K,transmissive:$,transparent:Z,init:U,push:Y,unshift:G,finish:N,sort:H}}function B1(){let J=new WeakMap;function Q($,Z){let U=J.get($),W;if(U===void 0)W=new xX,J.set($,[W]);else if(Z>=U.length)W=new xX,U.push(W);else W=U[Z];return W}function K(){J=new WeakMap}return{get:Q,dispose:K}}function C1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let K;switch(Q.type){case"SunLight":case"DirectionalLight":K={direction:new l,color:new d0};break;case"SpotLight":K={position:new l,direction:new l,color:new d0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":K={position:new l,color:new d0,distance:0,decay:0};break;case"HemisphereLight":K={direction:new l,skyColor:new d0,groundColor:new d0};break;case"RectAreaLight":K={color:new d0,position:new l,halfWidth:new l,halfHeight:new l};break}return J[Q.id]=K,K}}}function I1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let K;switch(Q.type){case"SunLight":case"DirectionalLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n0};break;case"SpotLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n0};break;case"PointLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=K,K}}}var k1=0;function A1(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function _1(J){let Q=new C1,K=I1(),$={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Z=new l,U=new VJ,W=new VJ;function X(G){let H=0,N=0,q=0,F=0,D=0,L=0,O=0,E=0,R=0,k=0,C=0,I=0,_=0,V=0,B=0,w=0;G.sort(A1);for(let j=0,u=G.length;j<u;j++){let b=G[j],y=b.color,s=b.intensity,r=b.distance,h=null;if(b.shadow&&b.shadow.map)if(b.shadow.map.texture.format===M8)h=b.shadow.map.texture;else h=b.shadow.map.depthTexture||b.shadow.map.texture;if(b.isAmbientLight)H+=y.r*s,N+=y.g*s,q+=y.b*s;else if(b.isSunLight){let Q0=Q.get(b);if(Q0.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let c=b.shadow,t=K.get(b);t.shadowIntensity=c.intensity,t.shadowBias=c.bias,t.shadowNormalBias=c.normalBias,t.shadowRadius=c.radius,t.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),$.sunShadow[D]=t,$.sunShadowMap[D]=h;let z0=c.getViewportCount();for(let X0=0;X0<z0;X0++)$.sunShadowMatrix[L+X0]=c.getMatrix(X0),$.sunShadowCascade[L+X0]=c._cascadeData[X0];L+=z0,D++}$.sun[F]=Q0,F++}else if(b.isDirectionalLight){let Q0=Q.get(b);if(Q0.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let c=b.shadow,t=K.get(b);t.shadowIntensity=c.intensity,t.shadowBias=c.bias,t.shadowNormalBias=c.normalBias,t.shadowRadius=c.radius,t.shadowMapSize=c.mapSize,$.directionalShadow[O]=t,$.directionalShadowMap[O]=h,$.directionalShadowMatrix[O]=b.shadow.matrix,I++}$.directional[O]=Q0,O++}else if(b.isSpotLight){let Q0=Q.get(b);Q0.position.setFromMatrixPosition(b.matrixWorld),Q0.color.copy(y).multiplyScalar(s),Q0.distance=r,Q0.coneCos=Math.cos(b.angle),Q0.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),Q0.decay=b.decay,$.spot[R]=Q0;let c=b.shadow;if(b.map){if($.spotLightMap[B]=b.map,B++,c.updateMatrices(b),b.castShadow)w++}if($.spotLightMatrix[R]=c.matrix,b.castShadow){let t=K.get(b);t.shadowIntensity=c.intensity,t.shadowBias=c.bias,t.shadowNormalBias=c.normalBias,t.shadowRadius=c.radius,t.shadowMapSize=c.mapSize,$.spotShadow[R]=t,$.spotShadowMap[R]=h,V++}R++}else if(b.isRectAreaLight){let Q0=Q.get(b);Q0.color.copy(y).multiplyScalar(s),Q0.halfWidth.set(b.width*0.5,0,0),Q0.halfHeight.set(0,b.height*0.5,0),$.rectArea[k]=Q0,k++}else if(b.isPointLight){let Q0=Q.get(b);if(Q0.color.copy(b.color).multiplyScalar(b.intensity),Q0.distance=b.distance,Q0.decay=b.decay,b.castShadow){let c=b.shadow,t=K.get(b);t.shadowIntensity=c.intensity,t.shadowBias=c.bias,t.shadowNormalBias=c.normalBias,t.shadowRadius=c.radius,t.shadowMapSize=c.mapSize,t.shadowCameraNear=c.camera.near,t.shadowCameraFar=c.camera.far,$.pointShadow[E]=t,$.pointShadowMap[E]=h,$.pointShadowMatrix[E]=b.shadow.matrix,_++}$.point[E]=Q0,E++}else if(b.isHemisphereLight){let Q0=Q.get(b);Q0.skyColor.copy(b.color).multiplyScalar(s),Q0.groundColor.copy(b.groundColor).multiplyScalar(s),$.hemi[C]=Q0,C++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=L0.LTC_FLOAT_1,$.rectAreaLTC2=L0.LTC_FLOAT_2;else $.rectAreaLTC1=L0.LTC_HALF_1,$.rectAreaLTC2=L0.LTC_HALF_2;$.ambient[0]=H,$.ambient[1]=N,$.ambient[2]=q;let v=$.hash;if(v.sunLength!==F||v.directionalLength!==O||v.pointLength!==E||v.spotLength!==R||v.rectAreaLength!==k||v.hemiLength!==C||v.numSunShadows!==D||v.numDirectionalShadows!==I||v.numPointShadows!==_||v.numSpotShadows!==V||v.numSpotMaps!==B)$.sun.length=F,$.directional.length=O,$.spot.length=R,$.rectArea.length=k,$.point.length=E,$.hemi.length=C,$.sunShadow.length=D,$.sunShadowMap.length=D,$.sunShadowMatrix.length=L,$.sunShadowCascade.length=L,$.directionalShadow.length=I,$.directionalShadowMap.length=I,$.directionalShadowMatrix.length=I,$.pointShadow.length=_,$.pointShadowMap.length=_,$.pointShadowMatrix.length=_,$.spotShadow.length=V,$.spotShadowMap.length=V,$.spotLightMatrix.length=V+B-w,$.spotLightMap.length=B,$.numSpotLightShadowsWithMaps=w,v.sunLength=F,v.directionalLength=O,v.pointLength=E,v.spotLength=R,v.rectAreaLength=k,v.hemiLength=C,v.numSunShadows=D,v.numDirectionalShadows=I,v.numPointShadows=_,v.numSpotShadows=V,v.numSpotMaps=B,$.version=k1++}function Y(G,H){let N=0,q=0,F=0,D=0,L=0,O=0,E=H.matrixWorldInverse;for(let R=0,k=G.length;R<k;R++){let C=G[R];if(C.isSunLight){let I=$.sun[N];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(E),N++}else if(C.isDirectionalLight){let I=$.directional[q];I.direction.setFromMatrixPosition(C.matrixWorld),Z.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(Z),I.direction.transformDirection(E),q++}else if(C.isSpotLight){let I=$.spot[D];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(C.matrixWorld),Z.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(Z),I.direction.transformDirection(E),D++}else if(C.isRectAreaLight){let I=$.rectArea[L];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),W.identity(),U.copy(C.matrixWorld),U.premultiply(E),W.extractRotation(U),I.halfWidth.set(C.width*0.5,0,0),I.halfHeight.set(0,C.height*0.5,0),I.halfWidth.applyMatrix4(W),I.halfHeight.applyMatrix4(W),L++}else if(C.isPointLight){let I=$.point[F];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),F++}else if(C.isHemisphereLight){let I=$.hemi[O];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(E),O++}}}return{setup:X,setupView:Y,state:$}}function gX(J){let Q=new _1(J),K=[],$=[],Z=[];function U(N){H.camera=N,K.length=0,$.length=0,Z.length=0}function W(N){if(N.isLightProbeGrid)Z.push(N);else K.push(N)}function X(N){$.push(N)}function Y(){Q.setup(K),Z.sort((N,q)=>N.priority-q.priority||N.id-q.id)}function G(N){Q.setupView(K,N)}let H={lightsArray:K,shadowsArray:$,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:H,setupLights:Y,setupLightsView:G,pushLight:W,pushShadow:X}}function w1(J){let Q=new WeakMap;function K(Z,U=0){let W=Q.get(Z),X;if(W===void 0)X=new gX(J),Q.set(Z,[X]);else if(U>=W.length)X=new gX(J),W.push(X);else X=W[U];return X}function $(){Q=new WeakMap}return{get:K,dispose:$}}var P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`,S1=[new l(1,0,0),new l(-1,0,0),new l(0,1,0),new l(0,-1,0),new l(0,0,1),new l(0,0,-1)],j1=[new l(0,-1,0),new l(0,-1,0),new l(0,0,1),new l(0,0,-1),new l(0,-1,0),new l(0,-1,0)],pX=new VJ,a7=new l,DZ=new l;function v1(J,Q,K){let $=new Y7,Z=new n0,U=new n0,W=new EJ,X=new a$,Y=new r$,G={},H=K.maxTextureSize,N={[H7]:nJ,[nJ]:H7,[A9]:A9},q=new V9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n0},radius:{value:4}},vertexShader:P1,fragmentShader:T1}),F=q.clone();F.defines.HORIZONTAL_PASS=1;let D=new lJ;D.setAttribute("position",new k9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new MJ(D,q),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=x7;let E=this.type;this.render=function(_,V,B){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(_.length===0)return;if(this.type===FW)p0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=x7;let w=J.getRenderTarget(),v=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),u=J.state;if(u.setBlending(V8),u.buffers.depth.getReversed()===!0)u.buffers.color.setClear(0,0,0,0);else u.buffers.color.setClear(1,1,1,1);u.buffers.depth.setTest(!0),u.setScissorTest(!1);let b=E!==this.type;if(b)V.traverse(function(y){if(y.material)if(Array.isArray(y.material))y.material.forEach((s)=>s.needsUpdate=!0);else y.material.needsUpdate=!0});for(let y=0,s=_.length;y<s;y++){let r=_[y],h=r.shadow;if(h===void 0){p0("WebGLShadowMap:",r,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;Z.copy(h.mapSize);let Q0=h.getFrameExtents();if(Z.multiply(Q0),U.copy(h.mapSize),Z.x>H||Z.y>H){if(Z.x>H)U.x=Math.floor(H/Q0.x),Z.x=U.x*Q0.x,h.mapSize.x=U.x;if(Z.y>H)U.y=Math.floor(H/Q0.y),Z.y=U.y*Q0.y,h.mapSize.y=U.y}let c=J.state.buffers.depth.getReversed();if(h.camera._reversedDepth=c,h.map===null||b===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===G7){if(r.isPointLight){p0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new $9(Z.x,Z.y,{format:M8,type:P9,minFilter:K9,magFilter:K9,generateMipmaps:!1}),h.map.texture.name=r.name+".shadowMap",h.map.depthTexture=new W8(Z.x,Z.y,w9),h.map.depthTexture.name=r.name+".shadowMapDepth",h.map.depthTexture.format=R8,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=gJ,h.map.depthTexture.magFilter=gJ}else{if(r.isPointLight)h.map=new SQ(Z.x),h.map.depthTexture=new BQ(Z.x,U8);else h.map=new $9(Z.x,Z.y),h.map.depthTexture=new W8(Z.x,Z.y,U8);if(h.map.depthTexture.name=r.name+".shadowMap",h.map.depthTexture.format=R8,this.type===x7)h.map.depthTexture.compareFunction=c?x$:h$,h.map.depthTexture.minFilter=K9,h.map.depthTexture.magFilter=K9;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=gJ,h.map.depthTexture.magFilter=gJ}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==Z.x||h.map.height!==Z.y))h.map.setSize(Z.x,Z.y);let t=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(r.isPointLight!==!0)h.updateMatrices(r,B);let z0=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:B.layers;for(let X0=0;X0<t;X0++){let T=h.getCamera(X0);if(r.isPointLight){let{camera:x,matrix:p}=h,J0=r.distance||x.far;if(J0!==x.far)x.far=J0,x.updateProjectionMatrix();a7.setFromMatrixPosition(r.matrixWorld),x.position.copy(a7),DZ.copy(x.position),DZ.add(S1[X0]),x.up.copy(j1[X0]),x.lookAt(DZ),x.updateMatrixWorld(),p.makeTranslation(-a7.x,-a7.y,-a7.z),pX.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),h._frustum.setFromProjectionMatrix(pX,x.coordinateSystem,x.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)J.setRenderTarget(h.map,X0),J.clear();else{if(X0===0)J.setRenderTarget(h.map),J.clear();let x=h.getViewport(X0);W.set(U.x*x.x,U.y*x.y,U.x*x.z,U.y*x.w),u.viewport(W)}$=h.getFrustum(X0),C(V,B,T,r,z0,this.type)}if(h.isPointLightShadow!==!0&&this.type===G7)R(h,B);h.needsUpdate=!1}E=this.type,O.needsUpdate=!1,J.setRenderTarget(w,v,j)};function R(_,V){let B=Q.update(L);if(q.defines.VSM_SAMPLES!==_.blurSamples)q.defines.VSM_SAMPLES=_.blurSamples,F.defines.VSM_SAMPLES=_.blurSamples,q.needsUpdate=!0,F.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new $9(Z.x,Z.y,{format:M8,type:P9});else if(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)_.mapPass.setSize(_.map.width,_.map.height);q.uniforms.shadow_pass.value=_.map.depthTexture,q.uniforms.resolution.value.set(_.map.width,_.map.height),q.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(V,null,B,q,L,null),F.uniforms.shadow_pass.value=_.mapPass.texture,F.uniforms.resolution.value.set(_.map.width,_.map.height),F.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(V,null,B,F,L,null)}function k(_,V,B,w){let v=null,j=B.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(j!==void 0)v=j;else if(v=B.isPointLight===!0?Y:X,J.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let u=v.uuid,b=V.uuid,y=G[u];if(y===void 0)y={},G[u]=y;let s=y[b];if(s===void 0)s=v.clone(),y[b]=s,V.addEventListener("dispose",I);v=s}if(v.visible=V.visible,v.wireframe=V.wireframe,w===G7)v.side=V.shadowSide!==null?V.shadowSide:V.side;else v.side=V.shadowSide!==null?V.shadowSide:N[V.side];if(v.alphaMap=V.alphaMap,v.alphaTest=V.alphaToCoverage===!0?0.5:V.alphaTest,v.map=V.map,v.clipShadows=V.clipShadows,v.clippingPlanes=V.clippingPlanes,v.clipIntersection=V.clipIntersection,v.displacementMap=V.displacementMap,v.displacementScale=V.displacementScale,v.displacementBias=V.displacementBias,v.wireframeLinewidth=V.wireframeLinewidth,v.linewidth=V.linewidth,B.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let u=J.properties.get(v);u.light=B}return v}function C(_,V,B,w,v,j){if(_.visible===!1)return;if(_.layers.test(v)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&j===G7)&&(!_.frustumCulled||_.intersectsFrustum($))){_.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,_.matrixWorld);let y=Q.update(_),s=_.material;if(Array.isArray(s)){let r=y.groups;for(let h=0,Q0=r.length;h<Q0;h++){let c=r[h],t=s[c.materialIndex];if(t&&t.visible){let z0=k(_,t,w,j);_.onBeforeShadow(J,_,V,B,y,z0,c),J.renderBufferDirect(B,null,y,z0,_,c),_.onAfterShadow(J,_,V,B,y,z0,c)}}}else if(s.visible){let r=k(_,s,w,j);_.onBeforeShadow(J,_,V,B,y,r,null),J.renderBufferDirect(B,null,y,r,_,null),_.onAfterShadow(J,_,V,B,y,r,null)}}}let b=_.children;for(let y=0,s=b.length;y<s;y++)C(b[y],V,B,w,v,j)}function I(_){_.target.removeEventListener("dispose",I);for(let B in G){let w=G[B],v=_.target.uuid;if(v in w)w[v].dispose(),delete w[v]}}}function f1(J,Q){function K(){let P=!1,o=new EJ,U0=null,G0=new EJ(0,0,0,0);return{setMask:function(R0){if(U0!==R0&&!P)J.colorMask(R0,R0,R0,R0),U0=R0},setLocked:function(R0){P=R0},setClear:function(R0,B0,_0,N0,c0){if(c0===!0)R0*=N0,B0*=N0,_0*=N0;if(o.set(R0,B0,_0,N0),G0.equals(o)===!1)J.clearColor(R0,B0,_0,N0),G0.copy(o)},reset:function(){P=!1,U0=null,G0.set(-1,0,0,0)}}}function $(){let P=!1,o=!1,U0=null,G0=null,R0=null;return{setReversed:function(B0){if(o!==B0){let _0=Q.get("EXT_clip_control");if(B0)_0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.ZERO_TO_ONE_EXT);else _0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.NEGATIVE_ONE_TO_ONE_EXT);o=B0;let N0=R0;R0=null,this.setClear(N0)}},getReversed:function(){return o},setTest:function(B0){if(B0)Z0(J.DEPTH_TEST);else y0(J.DEPTH_TEST)},setMask:function(B0){if(U0!==B0&&!P)J.depthMask(B0),U0=B0},setFunc:function(B0){if(o)B0=HX[B0];if(G0!==B0){switch(B0){case yW:J.depthFunc(J.NEVER);break;case hW:J.depthFunc(J.ALWAYS);break;case xW:J.depthFunc(J.LESS);break;case lK:J.depthFunc(J.LEQUAL);break;case gW:J.depthFunc(J.EQUAL);break;case pW:J.depthFunc(J.GEQUAL);break;case mW:J.depthFunc(J.GREATER);break;case uW:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}G0=B0}},setLocked:function(B0){P=B0},setClear:function(B0){if(R0!==B0){if(R0=B0,o)B0=1-B0;J.clearDepth(B0)}},reset:function(){P=!1,U0=null,G0=null,R0=null,o=!1}}}function Z(){let P=!1,o=null,U0=null,G0=null,R0=null,B0=null,_0=null,N0=null,c0=null;return{setTest:function(v0){if(!P)if(v0)Z0(J.STENCIL_TEST);else y0(J.STENCIL_TEST)},setMask:function(v0){if(o!==v0&&!P)J.stencilMask(v0),o=v0},setFunc:function(v0,M0,o0){if(U0!==v0||G0!==M0||R0!==o0)J.stencilFunc(v0,M0,o0),U0=v0,G0=M0,R0=o0},setOp:function(v0,M0,o0){if(B0!==v0||_0!==M0||N0!==o0)J.stencilOp(v0,M0,o0),B0=v0,_0=M0,N0=o0},setLocked:function(v0){P=v0},setClear:function(v0){if(c0!==v0)J.clearStencil(v0),c0=v0},reset:function(){P=!1,o=null,U0=null,G0=null,R0=null,B0=null,_0=null,N0=null,c0=null}}}let U=new K,W=new $,X=new Z,Y={},G=new WeakMap,H={},N={},q={},F=new WeakMap,D=[],L=null,O=!1,E=null,R=null,k=null,C=null,I=null,_=null,V=null,B=new d0(0,0,0),w=0,v=!1,j=null,u=null,b=null,y=null,s=null,r=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,Q0=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)Q0=parseFloat(/^WebGL (\d)/.exec(c)[1]),h=Q0>=1;else if(c.indexOf("OpenGL ES")!==-1)Q0=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),h=Q0>=2;let t=null,z0={},X0=J.getParameter(J.SCISSOR_BOX),T=J.getParameter(J.VIEWPORT),x=new EJ().fromArray(X0),p=new EJ().fromArray(T);function J0(P,o,U0,G0){let R0=new Uint8Array(4),B0=J.createTexture();J.bindTexture(P,B0),J.texParameteri(P,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(P,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let _0=0;_0<U0;_0++)if(P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texImage3D(o,0,J.RGBA,1,1,G0,0,J.RGBA,J.UNSIGNED_BYTE,R0);else J.texImage2D(o+_0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,R0);return B0}let K0={};K0[J.TEXTURE_2D]=J0(J.TEXTURE_2D,J.TEXTURE_2D,1),K0[J.TEXTURE_CUBE_MAP]=J0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),K0[J.TEXTURE_2D_ARRAY]=J0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),K0[J.TEXTURE_3D]=J0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),W.setClear(1),X.setClear(0),Z0(J.DEPTH_TEST),W.setFunc(lK),WJ(!1),NJ(gK),Z0(J.CULL_FACE),ZJ(V8);function Z0(P){if(H[P]!==!0)J.enable(P),H[P]=!0}function y0(P){if(H[P]!==!1)J.disable(P),H[P]=!1}function V0(P,o){if(P===J.FRAMEBUFFER){if(q[J.DRAW_FRAMEBUFFER]===o&&q[J.READ_FRAMEBUFFER]===o)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,o),q[J.DRAW_FRAMEBUFFER]=o,q[J.READ_FRAMEBUFFER]=o,!0}if(q[P]===o)return!1;return J.bindFramebuffer(P,o),q[P]=o,!0}function E0(P){if(P===J.FRAMEBUFFER)P=J.DRAW_FRAMEBUFFER;return q[P]||null}function i0(P,o){let U0=D,G0=!1;if(P){if(U0=F.get(o),U0===void 0)U0=[],F.set(o,U0);let R0=P.textures;if(U0.length!==R0.length||U0[0]!==J.COLOR_ATTACHMENT0){for(let B0=0,_0=R0.length;B0<_0;B0++)U0[B0]=J.COLOR_ATTACHMENT0+B0;U0.length=R0.length,G0=!0}}else if(U0[0]!==J.BACK)U0[0]=J.BACK,G0=!0;if(G0)J.drawBuffers(U0)}function f0(P){if(L!==P)return J.useProgram(P),L=P,!0;return!1}let T0={[N7]:J.FUNC_ADD,[EW]:J.FUNC_SUBTRACT,[zW]:J.FUNC_REVERSE_SUBTRACT};T0[RW]=J.MIN,T0[MW]=J.MAX;let u0={[LW]:J.ZERO,[BW]:J.ONE,[CW]:J.SRC_COLOR,[kW]:J.SRC_ALPHA,[SW]:J.SRC_ALPHA_SATURATE,[PW]:J.DST_COLOR,[_W]:J.DST_ALPHA,[IW]:J.ONE_MINUS_SRC_COLOR,[AW]:J.ONE_MINUS_SRC_ALPHA,[TW]:J.ONE_MINUS_DST_COLOR,[wW]:J.ONE_MINUS_DST_ALPHA,[jW]:J.CONSTANT_COLOR,[vW]:J.ONE_MINUS_CONSTANT_COLOR,[fW]:J.CONSTANT_ALPHA,[bW]:J.ONE_MINUS_CONSTANT_ALPHA};function ZJ(P,o,U0,G0,R0,B0,_0,N0,c0,v0){if(P===V8){if(O===!0)y0(J.BLEND),O=!1;return}if(O===!1)Z0(J.BLEND),O=!0;if(P!==VW){if(P!==E||v0!==v){if(R!==N7||I!==N7)J.blendEquation(J.FUNC_ADD),R=N7,I=N7;if(v0)switch(P){case g7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case pK:J.blendFunc(J.ONE,J.ONE);break;case mK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case uK:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:g0("WebGLState: Invalid blending: ",P);break}else switch(P){case g7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case pK:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case mK:g0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uK:g0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:g0("WebGLState: Invalid blending: ",P);break}k=null,C=null,_=null,V=null,B.set(0,0,0),w=0,E=P,v=v0}return}if(R0=R0||o,B0=B0||U0,_0=_0||G0,o!==R||R0!==I)J.blendEquationSeparate(T0[o],T0[R0]),R=o,I=R0;if(U0!==k||G0!==C||B0!==_||_0!==V)J.blendFuncSeparate(u0[U0],u0[G0],u0[B0],u0[_0]),k=U0,C=G0,_=B0,V=_0;if(N0.equals(B)===!1||c0!==w)J.blendColor(N0.r,N0.g,N0.b,c0),B.copy(N0),w=c0;E=P,v=!1}function DJ(P,o){P.side===A9?y0(J.CULL_FACE):Z0(J.CULL_FACE);let U0=P.side===nJ;if(o)U0=!U0;WJ(U0),P.blending===g7&&P.transparent===!1?ZJ(V8):ZJ(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),W.setFunc(P.depthFunc),W.setTest(P.depthTest),W.setMask(P.depthWrite),U.setMask(P.colorWrite);let G0=P.stencilWrite;if(X.setTest(G0),G0)X.setMask(P.stencilWriteMask),X.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),X.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);BJ(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Z0(J.SAMPLE_ALPHA_TO_COVERAGE):y0(J.SAMPLE_ALPHA_TO_COVERAGE)}function WJ(P){if(j!==P){if(P)J.frontFace(J.CW);else J.frontFace(J.CCW);j=P}}function NJ(P){if(P!==OW){if(Z0(J.CULL_FACE),P!==u)if(P===gK)J.cullFace(J.BACK);else if(P===DW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else y0(J.CULL_FACE);u=P}function kJ(P){if(P!==b){if(h)J.lineWidth(P);b=P}}function BJ(P,o,U0){if(P){if(Z0(J.POLYGON_OFFSET_FILL),y!==o||s!==U0){if(y=o,s=U0,W.getReversed())o=-o,U0=-U0;J.polygonOffset(o,U0)}}else y0(J.POLYGON_OFFSET_FILL)}function PJ(P){if(P)Z0(J.SCISSOR_TEST);else y0(J.SCISSOR_TEST)}function f(P){if(P===void 0)P=J.TEXTURE0+r-1;if(t!==P)J.activeTexture(P),t=P}function fJ(P,o,U0){if(U0===void 0)if(t===null)U0=J.TEXTURE0+r-1;else U0=t;let G0=z0[U0];if(G0===void 0)G0={type:void 0,texture:void 0},z0[U0]=G0;if(G0.type!==P||G0.texture!==o){if(t!==U0)J.activeTexture(U0),t=U0;J.bindTexture(P,o||K0[P]),G0.type=P,G0.texture=o}}function KJ(){let P=z0[t];if(P!==void 0&&P.type!==void 0)J.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function zJ(){try{J.compressedTexImage2D(...arguments)}catch(P){g0("WebGLState:",P)}}function a(){try{J.compressedTexImage3D(...arguments)}catch(P){g0("WebGLState:",P)}}function A0(){try{J.texSubImage2D(...arguments)}catch(P){g0("WebGLState:",P)}}function O0(){try{J.texSubImage3D(...arguments)}catch(P){g0("WebGLState:",P)}}function I0(){try{J.compressedTexSubImage2D(...arguments)}catch(P){g0("WebGLState:",P)}}function t0(){try{J.compressedTexSubImage3D(...arguments)}catch(P){g0("WebGLState:",P)}}function A(){try{J.texStorage2D(...arguments)}catch(P){g0("WebGLState:",P)}}function z(){try{J.texStorage3D(...arguments)}catch(P){g0("WebGLState:",P)}}function g(){try{J.texImage2D(...arguments)}catch(P){g0("WebGLState:",P)}}function W0(){try{J.texImage3D(...arguments)}catch(P){g0("WebGLState:",P)}}function $0(P){if(N[P]!==void 0)return N[P];else return J.getParameter(P)}function Y0(P,o){if(N[P]!==o)J.pixelStorei(P,o),N[P]=o}function H0(P){if(x.equals(P)===!1)J.scissor(P.x,P.y,P.z,P.w),x.copy(P)}function i(P){if(p.equals(P)===!1)J.viewport(P.x,P.y,P.z,P.w),p.copy(P)}function e(P,o){let U0=G.get(o);if(U0===void 0)U0=new WeakMap,G.set(o,U0);let G0=U0.get(P);if(G0===void 0)G0=J.getUniformBlockIndex(o,P.name),J.uniformBlockBinding(o,G0,G0),U0.set(P,G0)}function q0(P,o,U0){let R0=G.get(o).get(P);if(Y[R0]!==U0)J.bindBufferBase(J.UNIFORM_BUFFER,R0,U0),Y[R0]=U0}function h0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),W.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),H={},N={},t=null,z0={},q={},Y={},F=new WeakMap,D=[],L=null,O=!1,E=null,R=null,k=null,C=null,I=null,_=null,V=null,B=new d0(0,0,0),w=0,v=!1,j=null,u=null,b=null,y=null,s=null,x.set(0,0,J.canvas.width,J.canvas.height),p.set(0,0,J.canvas.width,J.canvas.height),U.reset(),W.reset(),X.reset()}return{buffers:{color:U,depth:W,stencil:X},enable:Z0,disable:y0,bindFramebuffer:V0,getBoundFramebuffer:E0,drawBuffers:i0,useProgram:f0,setBlending:ZJ,setMaterial:DJ,setFlipSided:WJ,setCullFace:NJ,setLineWidth:kJ,setPolygonOffset:BJ,setScissorTest:PJ,activeTexture:f,bindTexture:fJ,unbindTexture:KJ,compressedTexImage2D:zJ,compressedTexImage3D:a,texImage2D:g,texImage3D:W0,pixelStorei:Y0,getParameter:$0,updateUBOMapping:e,uniformBlockBinding:q0,texStorage2D:A,texStorage3D:z,texSubImage2D:A0,texSubImage3D:O0,compressedTexSubImage2D:I0,compressedTexSubImage3D:t0,scissor:H0,viewport:i,reset:h0}}function b1(J,Q,K,$,Z,U,W){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),G=new n0,H=new WeakMap,N=new Set,q,F=new WeakMap,D=new Set,L=new FinalizationRegistry((A)=>D.delete(A)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function E(A,z){return O?new OffscreenCanvas(A,z):W7("canvas")}function R(A,z,g){let W0=1,$0=t0(A);if($0.width>g||$0.height>g)W0=g/Math.max($0.width,$0.height);if(W0<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y0=Math.floor(W0*$0.width),H0=Math.floor(W0*$0.height);if(q===void 0)q=E(Y0,H0);let i=z?E(Y0,H0):q;return i.width=Y0,i.height=H0,i.getContext("2d").drawImage(A,0,0,Y0,H0),p0("WebGLRenderer: Texture has been resized from ("+$0.width+"x"+$0.height+") to ("+Y0+"x"+H0+")."),i}else{if("data"in A)p0("WebGLRenderer: Image in DataTexture is too big ("+$0.width+"x"+$0.height+").");return A}return A}function k(A){if(A.type===w9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function C(A){J.generateMipmap(A)}function I(A){if(A.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function _(A,z,g,W0,$0,Y0=!1){if(A!==null){if(J[A]!==void 0)return J[A];p0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let H0;if(W0){if(H0=Q.get("EXT_texture_norm16"),!H0)p0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=z;if(z===J.RED){if(g===J.FLOAT)i=J.R32F;if(g===J.HALF_FLOAT)i=J.R16F;if(g===J.UNSIGNED_BYTE)i=J.R8;if(g===J.UNSIGNED_SHORT&&H0)i=H0.R16_EXT;if(g===J.SHORT&&H0)i=H0.R16_SNORM_EXT}if(z===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)i=J.R8UI;if(g===J.UNSIGNED_SHORT)i=J.R16UI;if(g===J.UNSIGNED_INT)i=J.R32UI;if(g===J.BYTE)i=J.R8I;if(g===J.SHORT)i=J.R16I;if(g===J.INT)i=J.R32I}if(z===J.RG){if(g===J.FLOAT)i=J.RG32F;if(g===J.HALF_FLOAT)i=J.RG16F;if(g===J.UNSIGNED_BYTE)i=J.RG8;if(g===J.UNSIGNED_SHORT&&H0)i=H0.RG16_EXT;if(g===J.SHORT&&H0)i=H0.RG16_SNORM_EXT}if(z===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)i=J.RG8UI;if(g===J.UNSIGNED_SHORT)i=J.RG16UI;if(g===J.UNSIGNED_INT)i=J.RG32UI;if(g===J.BYTE)i=J.RG8I;if(g===J.SHORT)i=J.RG16I;if(g===J.INT)i=J.RG32I}if(z===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)i=J.RGB8UI;if(g===J.UNSIGNED_SHORT)i=J.RGB16UI;if(g===J.UNSIGNED_INT)i=J.RGB32UI;if(g===J.BYTE)i=J.RGB8I;if(g===J.SHORT)i=J.RGB16I;if(g===J.INT)i=J.RGB32I}if(z===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(g===J.UNSIGNED_INT)i=J.RGBA32UI;if(g===J.BYTE)i=J.RGBA8I;if(g===J.SHORT)i=J.RGBA16I;if(g===J.INT)i=J.RGBA32I}if(z===J.RGB){if(g===J.UNSIGNED_SHORT&&H0)i=H0.RGB16_EXT;if(g===J.SHORT&&H0)i=H0.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)i=J.R11F_G11F_B10F}if(z===J.RGBA){let e=Y0?y$:JJ.getTransfer($0);if(g===J.FLOAT)i=J.RGBA32F;if(g===J.HALF_FLOAT)i=J.RGBA16F;if(g===J.UNSIGNED_BYTE)i=e===HJ?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&H0)i=H0.RGBA16_EXT;if(g===J.SHORT&&H0)i=H0.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function V(A,z){let g;if(A){if(z===null||z===U8||z===z8)g=J.DEPTH24_STENCIL8;else if(z===w9)g=J.DEPTH32F_STENCIL8;else if(z===u7)g=J.DEPTH24_STENCIL8,p0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(z===null||z===U8||z===z8)g=J.DEPTH_COMPONENT24;else if(z===w9)g=J.DEPTH_COMPONENT32F;else if(z===u7)g=J.DEPTH_COMPONENT16;return g}function B(A,z){if(k(A)===!0||A.isFramebufferTexture&&A.minFilter!==gJ&&A.minFilter!==K9)return Math.log2(Math.max(z.width,z.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return z.mipmaps.length;else return 1}function w(A){let z=new WeakRef(A);$.get(A).__ref=z,D.add(z),L.register(A,z,z)}function v(A){let z=$.get(A).__ref;if(z===void 0)return;D.delete(z),L.unregister(z)}function j(A){b(A.target)}function u(A){y(A.target)}function b(A){if(A.removeEventListener("dispose",j),v(A),r(A),A.isVideoTexture)H.delete(A);if(A.isHTMLTexture)N.delete(A)}function y(A){A.removeEventListener("dispose",u),v(A),Q0(A)}function s(){for(let A of D){let z=A.deref();if(z===void 0)continue;if(z.isRenderTarget===!0)y(z);else b(z)}D.clear(),N.clear()}function r(A){let z=$.get(A);if(z.__webglInit===void 0)return;let g=A.source,W0=F.get(g);if(W0){let $0=W0[z.__cacheKey];if($0.usedTimes--,$0.usedTimes===0)h(A);if(Object.keys(W0).length===0)F.delete(g)}$.remove(A)}function h(A){let z=$.get(A);J.deleteTexture(z.__webglTexture);let g=A.source,W0=F.get(g);delete W0[z.__cacheKey],W.memory.textures--}function Q0(A){let z=$.get(A);if(z.__depthDisposeCallback)z.__depthDisposeCallback();let g=A.depthTexture;if(g&&g.renderTarget===A)b(g);if(A.isWebGLCubeRenderTarget)for(let $0=0;$0<6;$0++){if(Array.isArray(z.__webglFramebuffer[$0]))for(let Y0=0;Y0<z.__webglFramebuffer[$0].length;Y0++)J.deleteFramebuffer(z.__webglFramebuffer[$0][Y0]);else J.deleteFramebuffer(z.__webglFramebuffer[$0]);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer[$0])}else{if(Array.isArray(z.__webglFramebuffer))for(let $0=0;$0<z.__webglFramebuffer.length;$0++)J.deleteFramebuffer(z.__webglFramebuffer[$0]);else J.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer);if(z.__webglMultisampledFramebuffer)J.deleteFramebuffer(z.__webglMultisampledFramebuffer);if(z.__webglColorRenderbuffer){for(let $0=0;$0<z.__webglColorRenderbuffer.length;$0++)if(z.__webglColorRenderbuffer[$0])J.deleteRenderbuffer(z.__webglColorRenderbuffer[$0])}if(z.__webglDepthRenderbuffer)J.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let W0=A.textures;for(let $0=0,Y0=W0.length;$0<Y0;$0++){let H0=$.get(W0[$0]);if(H0.__webglTexture)J.deleteTexture(H0.__webglTexture),W.memory.textures--;$.remove(W0[$0])}$.remove(A)}let c=0;function t(){c=0}function z0(){return c}function X0(A){c=A}function T(){let A=c;if(A>=Z.maxTextures)p0("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+Z.maxTextures);return c+=1,A}function x(A){let z=[];return z.push(A.wrapS),z.push(A.wrapT),z.push(A.wrapR||0),z.push(A.magFilter),z.push(A.minFilter),z.push(A.anisotropy),z.push(A.internalFormat),z.push(A.format),z.push(A.type),z.push(A.generateMipmaps),z.push(A.mipmapsAutoUpdate),z.push(A.premultiplyAlpha),z.push(A.flipY),z.push(A.unpackAlignment),z.push(A.colorSpace),z.join()}function p(A,z){let g=$.get(A);if(A.isVideoTexture)O0(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&g.__version!==A.version){let W0=A.image;if(W0===null)p0("WebGLRenderer: Texture marked for update but no image data found.");else if(W0.complete===!1)p0("WebGLRenderer: Texture marked for update but image is incomplete");else{ZJ(g,A,z);return}}else if(A.isExternalTexture)g.__webglTexture=A.sourceTexture?A.sourceTexture:null;K.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+z)}function J0(A,z){let g=$.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&g.__version!==A.version){ZJ(g,A,z);return}else if(A.isExternalTexture)g.__webglTexture=A.sourceTexture?A.sourceTexture:null;K.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+z)}function K0(A,z){let g=$.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&g.__version!==A.version){ZJ(g,A,z);return}K.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+z)}function Z0(A,z){let g=$.get(A);if(A.version>0&&g.__version!==A.version){DJ(g,A,z);return}K.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+z)}let y0={[l9]:J.REPEAT,[QQ]:J.CLAMP_TO_EDGE,[nW]:J.MIRRORED_REPEAT},V0={[gJ]:J.NEAREST,[KQ]:J.NEAREST_MIPMAP_NEAREST,[rK]:J.NEAREST_MIPMAP_LINEAR,[K9]:J.LINEAR,[sW]:J.LINEAR_MIPMAP_NEAREST,[q7]:J.LINEAR_MIPMAP_LINEAR},E0={[KX]:J.NEVER,[g$]:J.ALWAYS,[$X]:J.LESS,[h$]:J.LEQUAL,[ZX]:J.EQUAL,[x$]:J.GEQUAL,[UX]:J.GREATER,[WX]:J.NOTEQUAL};function i0(A,z){let{magFilter:g,minFilter:W0}=z;if(z.type===w9&&z.format!==R8&&z.format!==c9&&Q.has("OES_texture_float_linear")===!1){if(g!==gJ||W0!==gJ&&W0!==KQ)I9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");g=gJ,W0=W0!==gJ&&W0!==K9&&z.mipmaps.length>0?KQ:gJ}if(J.texParameteri(A,J.TEXTURE_WRAP_S,y0[z.wrapS]),J.texParameteri(A,J.TEXTURE_WRAP_T,y0[z.wrapT]),A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texParameteri(A,J.TEXTURE_WRAP_R,y0[z.wrapR]);if(J.texParameteri(A,J.TEXTURE_MAG_FILTER,V0[g]),J.texParameteri(A,J.TEXTURE_MIN_FILTER,V0[W0]),z.compareFunction)J.texParameteri(A,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(A,J.TEXTURE_COMPARE_FUNC,E0[z.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===gJ)return;if(z.minFilter!==rK&&z.minFilter!==q7)return;if(z.type===w9&&Q.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||$.get(z).__currentAnisotropy){let $0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(A,$0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,Z.getMaxAnisotropy())),$.get(z).__currentAnisotropy=z.anisotropy}}}function f0(A,z){let g=!1;if(A.__webglInit===void 0)A.__webglInit=!0,z.addEventListener("dispose",j),w(z);let W0=z.source,$0=F.get(W0);if($0===void 0)$0={},F.set(W0,$0);let Y0=x(z);if(Y0!==A.__cacheKey){if($0[Y0]===void 0)$0[Y0]={texture:J.createTexture(),usedTimes:0},W.memory.textures++,g=!0;$0[Y0].usedTimes++;let H0=$0[A.__cacheKey];if(H0!==void 0){if($0[A.__cacheKey].usedTimes--,H0.usedTimes===0)h(z)}A.__cacheKey=Y0,A.__webglTexture=$0[Y0].texture}return g}function T0(A,z,g){return Math.floor(Math.floor(A/g)/z)}function u0(A,z,g,W0){let Y0=A.updateRanges;if(Y0.length===0)K.texSubImage2D(J.TEXTURE_2D,0,0,0,z.width,z.height,g,W0,z.data);else{Y0.sort((h0,P)=>h0.start-P.start);let H0=0;for(let h0=1;h0<Y0.length;h0++){let P=Y0[H0],o=Y0[h0],U0=P.start+P.count,G0=T0(o.start,z.width,4),R0=T0(P.start,z.width,4);if(o.start<=U0+1&&G0===R0&&T0(o.start+o.count-1,z.width,4)===G0)P.count=Math.max(P.count,o.start+o.count-P.start);else++H0,Y0[H0]=o}Y0.length=H0+1;let i=K.getParameter(J.UNPACK_ROW_LENGTH),e=K.getParameter(J.UNPACK_SKIP_PIXELS),q0=K.getParameter(J.UNPACK_SKIP_ROWS);K.pixelStorei(J.UNPACK_ROW_LENGTH,z.width);for(let h0=0,P=Y0.length;h0<P;h0++){let o=Y0[h0],U0=Math.floor(o.start/4),G0=Math.ceil(o.count/4),R0=U0%z.width,B0=Math.floor(U0/z.width),_0=G0,N0=1;K.pixelStorei(J.UNPACK_SKIP_PIXELS,R0),K.pixelStorei(J.UNPACK_SKIP_ROWS,B0),K.texSubImage2D(J.TEXTURE_2D,0,R0,B0,_0,1,g,W0,z.data)}A.clearUpdateRanges(),K.pixelStorei(J.UNPACK_ROW_LENGTH,i),K.pixelStorei(J.UNPACK_SKIP_PIXELS,e),K.pixelStorei(J.UNPACK_SKIP_ROWS,q0)}}function ZJ(A,z,g){let W0=J.TEXTURE_2D;if(z.isDataArrayTexture||z.isCompressedArrayTexture)W0=J.TEXTURE_2D_ARRAY;if(z.isData3DTexture)W0=J.TEXTURE_3D;let $0=f0(A,z),Y0=z.source;K.bindTexture(W0,A.__webglTexture,J.TEXTURE0+g);let H0=$.get(Y0);if(Y0.version!==H0.__version||$0===!0){if(K.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let N0=JJ.getPrimaries(JJ.workingColorSpace),c0=z.colorSpace===L8?null:JJ.getPrimaries(z.colorSpace),v0=z.colorSpace===L8||N0===c0?J.NONE:J.BROWSER_DEFAULT_WEBGL;K.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),K.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),K.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,v0)}K.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment);let e=R(z.image,!1,Z.maxTextureSize);e=I0(z,e);let q0=U.convert(z.format,z.colorSpace),h0=U.convert(z.type),P=_(z.internalFormat,q0,h0,z.normalized,z.colorSpace,z.isVideoTexture);i0(W0,z);let o,U0=z.mipmaps,G0=z.isVideoTexture!==!0,R0=H0.__version===void 0||$0===!0,B0=Y0.dataReady,_0=B(z,e);if(z.isDepthTexture){if(P=V(z.format===c9,z.type),R0)if(G0)K.texStorage2D(J.TEXTURE_2D,1,P,e.width,e.height);else K.texImage2D(J.TEXTURE_2D,0,P,e.width,e.height,0,q0,h0,null)}else if(z.isDataTexture)if(U0.length>0){if(G0&&R0)K.texStorage2D(J.TEXTURE_2D,_0,P,U0[0].width,U0[0].height);for(let N0=0,c0=U0.length;N0<c0;N0++)if(o=U0[N0],G0){if(B0)K.texSubImage2D(J.TEXTURE_2D,N0,0,0,o.width,o.height,q0,h0,o.data)}else K.texImage2D(J.TEXTURE_2D,N0,P,o.width,o.height,0,q0,h0,o.data);z.generateMipmaps=!1}else if(G0){if(R0)K.texStorage2D(J.TEXTURE_2D,_0,P,e.width,e.height);if(B0)u0(z,e,q0,h0)}else K.texImage2D(J.TEXTURE_2D,0,P,e.width,e.height,0,q0,h0,e.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){if(G0&&R0)K.texStorage3D(J.TEXTURE_2D_ARRAY,_0,P,U0[0].width,U0[0].height,e.depth);for(let N0=0,c0=U0.length;N0<c0;N0++)if(o=U0[N0],z.format!==d9)if(q0!==null)if(G0){if(B0)if(z.layerUpdates.size>0){let v0=qZ(o.width,o.height,z.format,z.type);for(let M0 of z.layerUpdates){let o0=o.data.subarray(M0*v0/o.data.BYTES_PER_ELEMENT,(M0+1)*v0/o.data.BYTES_PER_ELEMENT);K.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,M0,o.width,o.height,1,q0,o0)}}else K.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,o.width,o.height,e.depth,q0,o.data)}else K.compressedTexImage3D(J.TEXTURE_2D_ARRAY,N0,P,o.width,o.height,e.depth,0,o.data,0,0);else p0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(G0){if(B0)K.texSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,o.width,o.height,e.depth,q0,h0,o.data)}else K.texImage3D(J.TEXTURE_2D_ARRAY,N0,P,o.width,o.height,e.depth,0,q0,h0,o.data);if(z.layerUpdates.size>0)z.clearLayerUpdates()}else{if(G0&&R0)K.texStorage2D(J.TEXTURE_2D,_0,P,U0[0].width,U0[0].height);for(let N0=0,c0=U0.length;N0<c0;N0++)if(o=U0[N0],z.format!==d9)if(q0!==null)if(G0){if(B0)K.compressedTexSubImage2D(J.TEXTURE_2D,N0,0,0,o.width,o.height,q0,o.data)}else K.compressedTexImage2D(J.TEXTURE_2D,N0,P,o.width,o.height,0,o.data);else p0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(G0){if(B0)K.texSubImage2D(J.TEXTURE_2D,N0,0,0,o.width,o.height,q0,h0,o.data)}else K.texImage2D(J.TEXTURE_2D,N0,P,o.width,o.height,0,q0,h0,o.data)}else if(z.isDataArrayTexture)if(G0){if(R0)K.texStorage3D(J.TEXTURE_2D_ARRAY,_0,P,e.width,e.height,e.depth);if(B0)if(z.layerUpdates.size>0){let N0=qZ(e.width,e.height,z.format,z.type);for(let c0 of z.layerUpdates){let v0=e.data.subarray(c0*N0/e.data.BYTES_PER_ELEMENT,(c0+1)*N0/e.data.BYTES_PER_ELEMENT);K.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,c0,e.width,e.height,1,q0,h0,v0)}z.clearLayerUpdates()}else K.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,q0,h0,e.data)}else K.texImage3D(J.TEXTURE_2D_ARRAY,0,P,e.width,e.height,e.depth,0,q0,h0,e.data);else if(z.isData3DTexture)if(G0){if(R0)K.texStorage3D(J.TEXTURE_3D,_0,P,e.width,e.height,e.depth);if(B0)K.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,q0,h0,e.data)}else K.texImage3D(J.TEXTURE_3D,0,P,e.width,e.height,e.depth,0,q0,h0,e.data);else if(z.isFramebufferTexture){if(R0)if(G0)K.texStorage2D(J.TEXTURE_2D,_0,P,e.width,e.height);else{let{width:N0,height:c0}=e;for(let v0=0;v0<_0;v0++)K.texImage2D(J.TEXTURE_2D,v0,P,N0,c0,0,q0,h0,null),N0>>=1,c0>>=1}}else if(z.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let N0=J.canvas;if(N0.getAttribute("content")!=="drawable")N0.setAttribute("content","drawable");if(!e.hasAttribute("drawable"))e.setAttribute("drawable","");if(e.parentNode!==N0){N0.appendChild(e),N.add(z),N0.onpaint=(o0)=>{let CJ=o0.changedElements;for(let rJ of N)if(CJ.includes(rJ.image))rJ.needsUpdate=!0},N0.requestPaint();return}let c0;try{c0=N0.getElementImageDefaultSize(e)}catch(o0){if(o0.name!=="InvalidStateError")throw o0;N0.requestPaint();return}let v0=Math.ceil(c0.width),M0=Math.ceil(c0.height);if(v0===0||M0===0)return;if(R0||A.__width!==v0||A.__height!==M0)K.texImage2D(J.TEXTURE_2D,0,J.RGBA8,v0,M0,0,J.RGBA,J.UNSIGNED_BYTE,null),A.__width=v0,A.__height=M0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,e,{width:v0,height:M0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(U0.length>0){if(G0&&R0){let N0=t0(U0[0]);K.texStorage2D(J.TEXTURE_2D,_0,P,N0.width,N0.height)}for(let N0=0,c0=U0.length;N0<c0;N0++)if(o=U0[N0],G0){if(B0)K.texSubImage2D(J.TEXTURE_2D,N0,0,0,q0,h0,o)}else K.texImage2D(J.TEXTURE_2D,N0,P,q0,h0,o);z.generateMipmaps=!1}else if(G0){if(R0){let N0=t0(e);K.texStorage2D(J.TEXTURE_2D,_0,P,N0.width,N0.height)}if(B0)K.texSubImage2D(J.TEXTURE_2D,0,0,0,q0,h0,e)}else K.texImage2D(J.TEXTURE_2D,0,P,q0,h0,e);if(k(z)&&z.mipmapsAutoUpdate===!0)C(W0);if(H0.__version=Y0.version,z.onUpdate)z.onUpdate(z)}A.__version=z.version}function DJ(A,z,g){if(z.image.length!==6)return;let W0=f0(A,z),$0=z.source;K.bindTexture(J.TEXTURE_CUBE_MAP,A.__webglTexture,J.TEXTURE0+g);let Y0=$.get($0);if($0.version!==Y0.__version||W0===!0){K.activeTexture(J.TEXTURE0+g);let H0=JJ.getPrimaries(JJ.workingColorSpace),i=z.colorSpace===L8?null:JJ.getPrimaries(z.colorSpace),e=z.colorSpace===L8||H0===i?J.NONE:J.BROWSER_DEFAULT_WEBGL;K.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),K.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),K.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment),K.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let q0=z.isCompressedTexture||z.image[0].isCompressedTexture,h0=z.image[0]&&z.image[0].isDataTexture,P=[];for(let M0=0;M0<6;M0++){if(!q0&&!h0)P[M0]=R(z.image[M0],!0,Z.maxCubemapSize);else P[M0]=h0?z.image[M0].image:z.image[M0];P[M0]=I0(z,P[M0])}let o=P[0],U0=U.convert(z.format,z.colorSpace),G0=U.convert(z.type),R0=_(z.internalFormat,U0,G0,z.normalized,z.colorSpace),B0=z.isVideoTexture!==!0,_0=Y0.__version===void 0||W0===!0,N0=$0.dataReady,c0=B(z,o);i0(J.TEXTURE_CUBE_MAP,z);let v0;if(z.isDepthTexture){if(R0=V(z.format===c9,z.type),_0)if(B0)K.texStorage2D(J.TEXTURE_CUBE_MAP,1,R0,o.width,o.height);else for(let M0=0;M0<6;M0++)K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,o.width,o.height,0,U0,G0,null)}else if(q0){if(B0&&_0)K.texStorage2D(J.TEXTURE_CUBE_MAP,c0,R0,o.width,o.height);for(let M0=0;M0<6;M0++){v0=P[M0].mipmaps;for(let o0=0;o0<v0.length;o0++){let CJ=v0[o0];if(z.format!==d9)if(U0!==null)if(B0){if(N0)K.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,o0,0,0,CJ.width,CJ.height,U0,CJ.data)}else K.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,o0,R0,CJ.width,CJ.height,0,CJ.data);else p0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(B0){if(N0)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,o0,0,0,CJ.width,CJ.height,U0,G0,CJ.data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,o0,R0,CJ.width,CJ.height,0,U0,G0,CJ.data)}}}else{if(v0=z.mipmaps,B0&&_0){if(v0.length>0)c0++;let M0=t0(P[0]);K.texStorage2D(J.TEXTURE_CUBE_MAP,c0,R0,M0.width,M0.height)}for(let M0=0;M0<6;M0++)if(h0){if(B0){if(N0)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,0,0,P[M0].width,P[M0].height,U0,G0,P[M0].data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,P[M0].width,P[M0].height,0,U0,G0,P[M0].data);for(let o0=0;o0<v0.length;o0++){let rJ=v0[o0].image[M0].image;if(B0){if(N0)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,o0+1,0,0,rJ.width,rJ.height,U0,G0,rJ.data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,o0+1,R0,rJ.width,rJ.height,0,U0,G0,rJ.data)}}else{if(B0){if(N0)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,0,0,U0,G0,P[M0])}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,U0,G0,P[M0]);for(let o0=0;o0<v0.length;o0++){let CJ=v0[o0];if(B0){if(N0)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,o0+1,0,0,U0,G0,CJ.image[M0])}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,o0+1,R0,U0,G0,CJ.image[M0])}}}if(k(z)&&z.mipmapsAutoUpdate===!0)C(J.TEXTURE_CUBE_MAP);if(Y0.__version=$0.version,z.onUpdate)z.onUpdate(z)}A.__version=z.version}function WJ(A,z,g,W0,$0,Y0){let H0=U.convert(g.format,g.colorSpace),i=U.convert(g.type),e=_(g.internalFormat,H0,i,g.normalized,g.colorSpace),q0=$.get(z),h0=$.get(g);if(h0.__renderTarget=z,!q0.__hasExternalTextures){let P=Math.max(1,z.width>>Y0),o=Math.max(1,z.height>>Y0);if($0===J.TEXTURE_3D||$0===J.TEXTURE_2D_ARRAY)K.texImage3D($0,Y0,e,P,o,z.depth,0,H0,i,null);else K.texImage2D($0,Y0,e,P,o,0,H0,i,null)}if(K.bindFramebuffer(J.FRAMEBUFFER,A),A0(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,W0,$0,h0.__webglTexture,0,a(z));else if($0===J.TEXTURE_2D||$0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&$0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,W0,$0,h0.__webglTexture,Y0);K.bindFramebuffer(J.FRAMEBUFFER,null)}function NJ(A,z,g){if(J.bindRenderbuffer(J.RENDERBUFFER,A),z.depthBuffer){let W0=z.depthTexture,$0=W0&&W0.isDepthTexture?W0.type:null,Y0=V(z.stencilBuffer,$0),H0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(A0(z))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a(z),Y0,z.width,z.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,a(z),Y0,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,Y0,z.width,z.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,H0,J.RENDERBUFFER,A)}else{let W0=z.textures;for(let $0=0;$0<W0.length;$0++){let Y0=W0[$0],H0=U.convert(Y0.format,Y0.colorSpace),i=U.convert(Y0.type),e=_(Y0.internalFormat,H0,i,Y0.normalized,Y0.colorSpace);if(A0(z))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a(z),e,z.width,z.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,a(z),e,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,e,z.width,z.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function kJ(A,z,g){let W0=z.isWebGLCubeRenderTarget===!0;if(K.bindFramebuffer(J.FRAMEBUFFER,A),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $0=$.get(z.depthTexture);$0.__renderTarget=z;let Y0=W0?z.depthTexture.image[0]:z.depthTexture.image;if(!$0.__webglTexture||Y0.width!==z.width||Y0.height!==z.height)Y0.width=z.width,Y0.height=z.height,z.depthTexture.needsUpdate=!0;if(W0)Z0(z.depthTexture,0);else p(z.depthTexture,0);let H0=$0.__webglTexture,i=a(z),e=W0?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,q0=z.depthTexture.format===c9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(z.depthTexture.format===R8)if(A0(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,q0,e,H0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,q0,e,H0,0);else if(z.depthTexture.format===c9)if(A0(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,q0,e,H0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,q0,e,H0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function BJ(A){let z=$.get(A),g=A.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==A.depthTexture){let W0=A.depthTexture;if(z.__depthDisposeCallback)z.__depthDisposeCallback();if(W0){let $0=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,W0.removeEventListener("dispose",$0)};W0.addEventListener("dispose",$0),z.__depthDisposeCallback=$0}z.__boundDepthTexture=W0}if(A.depthTexture&&!z.__autoAllocateDepthBuffer)if(g)for(let W0=0;W0<6;W0++)kJ(z.__webglFramebuffer[W0],A,W0);else if(A.texture.mipmaps.length>0)kJ(z.__webglFramebuffer[0],A,0);else kJ(z.__webglFramebuffer,A,0);else if(g){z.__webglDepthbuffer=[];for(let W0=0;W0<6;W0++)if(K.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[W0]),z.__webglDepthbuffer[W0]===void 0)z.__webglDepthbuffer[W0]=J.createRenderbuffer(),NJ(z.__webglDepthbuffer[W0],A,!1);else{let $0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=z.__webglDepthbuffer[W0];J.bindRenderbuffer(J.RENDERBUFFER,Y0),J.framebufferRenderbuffer(J.FRAMEBUFFER,$0,J.RENDERBUFFER,Y0)}}else{if(A.texture.mipmaps.length>0)K.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[0]);else K.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer);if(z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=J.createRenderbuffer(),NJ(z.__webglDepthbuffer,A,!1);else{let $0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=z.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Y0),J.framebufferRenderbuffer(J.FRAMEBUFFER,$0,J.RENDERBUFFER,Y0)}}K.bindFramebuffer(J.FRAMEBUFFER,null)}function PJ(A,z,g){let W0=$.get(A);if(z!==void 0)WJ(W0.__webglFramebuffer,A,A.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)BJ(A)}function f(A){let z=A.texture,g=$.get(A),W0=$.get(z);A.addEventListener("dispose",u),w(A);let $0=A.textures,Y0=A.isWebGLCubeRenderTarget===!0,H0=$0.length>1;if(!H0){if(W0.__webglTexture===void 0)W0.__webglTexture=J.createTexture();W0.__version=z.version,W.memory.textures++}if(Y0){g.__webglFramebuffer=[];for(let i=0;i<6;i++)if(z.mipmaps.length>0){g.__webglFramebuffer[i]=[];for(let e=0;e<z.mipmaps.length;e++)g.__webglFramebuffer[i][e]=J.createFramebuffer()}else g.__webglFramebuffer[i]=J.createFramebuffer()}else{if(z.mipmaps.length>0){g.__webglFramebuffer=[];for(let i=0;i<z.mipmaps.length;i++)g.__webglFramebuffer[i]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(H0)for(let i=0,e=$0.length;i<e;i++){let q0=$.get($0[i]);if(q0.__webglTexture===void 0)q0.__webglTexture=J.createTexture(),W.memory.textures++}if(A.samples>0&&A0(A)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],K.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let i=0;i<$0.length;i++){let e=$0[i];g.__webglColorRenderbuffer[i]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[i]);let q0=U.convert(e.format,e.colorSpace),h0=U.convert(e.type),P=_(e.internalFormat,q0,h0,e.normalized,e.colorSpace,A.isXRRenderTarget===!0),o=a(A);J.renderbufferStorageMultisample(J.RENDERBUFFER,o,P,A.width,A.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+i,J.RENDERBUFFER,g.__webglColorRenderbuffer[i])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),A.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),NJ(g.__webglDepthRenderbuffer,A,!0);K.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Y0){K.bindTexture(J.TEXTURE_CUBE_MAP,W0.__webglTexture),i0(J.TEXTURE_CUBE_MAP,z);for(let i=0;i<6;i++)if(z.mipmaps.length>0)for(let e=0;e<z.mipmaps.length;e++)WJ(g.__webglFramebuffer[i][e],A,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,e);else WJ(g.__webglFramebuffer[i],A,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(k(z))C(J.TEXTURE_CUBE_MAP);else if(z.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,z.mipmaps.length-1);K.unbindTexture()}else if(H0){for(let i=0,e=$0.length;i<e;i++){let q0=$0[i],h0=$.get(q0),P=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)P=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(K.bindTexture(P,h0.__webglTexture),i0(P,q0),WJ(g.__webglFramebuffer,A,q0,J.COLOR_ATTACHMENT0+i,P,0),k(q0))C(P)}K.unbindTexture()}else{let i=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)i=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(K.bindTexture(i,W0.__webglTexture),i0(i,z),z.mipmaps.length>0)for(let e=0;e<z.mipmaps.length;e++)WJ(g.__webglFramebuffer[e],A,z,J.COLOR_ATTACHMENT0,i,e);else WJ(g.__webglFramebuffer,A,z,J.COLOR_ATTACHMENT0,i,0);if(k(z))C(i);else if(z.mipmaps.length>0)J.texParameteri(i,J.TEXTURE_MAX_LEVEL,z.mipmaps.length-1);K.unbindTexture()}if(A.depthBuffer)BJ(A)}function fJ(A){let z=A.textures;for(let g=0,W0=z.length;g<W0;g++){let $0=z[g];if(k($0)&&$0.mipmapsAutoUpdate===!0){let Y0=I(A),H0=$.get($0).__webglTexture;K.bindTexture(Y0,H0),C(Y0),K.unbindTexture()}}}let KJ=[];function zJ(A){if(A.samples>0){if(A0(A)===!1){let{textures:z,width:g,height:W0}=A,$0=J.COLOR_BUFFER_BIT,Y0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=$.get(A),i=z.length>1;if(i)for(let q0=0;q0<z.length;q0++)K.bindFramebuffer(J.FRAMEBUFFER,H0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.RENDERBUFFER,null),K.bindFramebuffer(J.FRAMEBUFFER,H0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.TEXTURE_2D,null,0);if(K.bindFramebuffer(J.READ_FRAMEBUFFER,H0.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)K.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglFramebuffer[0]);else K.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglFramebuffer);for(let q0=0;q0<z.length;q0++){if(A.resolveDepthBuffer){if(A.depthBuffer)$0|=J.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)$0|=J.STENCIL_BUFFER_BIT}if(i){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,H0.__webglColorRenderbuffer[q0]);let h0=$.get(z[q0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,h0,0)}if(J.blitFramebuffer(0,0,g,W0,0,0,g,W0,$0,J.NEAREST),Y===!0){if(KJ.length=0,KJ.push(J.COLOR_ATTACHMENT0+q0),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)KJ.push(Y0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,KJ)}}if(K.bindFramebuffer(J.READ_FRAMEBUFFER,null),K.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),i)for(let q0=0;q0<z.length;q0++){K.bindFramebuffer(J.FRAMEBUFFER,H0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.RENDERBUFFER,H0.__webglColorRenderbuffer[q0]);let h0=$.get(z[q0]).__webglTexture;K.bindFramebuffer(J.FRAMEBUFFER,H0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.TEXTURE_2D,h0,0)}K.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Y){let z=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[z])}}}function a(A){return Math.min(Z.maxSamples,A.samples)}function A0(A){let z=$.get(A);return A.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function O0(A){let z=W.render.frame;if(H.get(A)!==z)H.set(A,z),A.update()}function I0(A,z){let{colorSpace:g,format:W0,type:$0}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return z;if(g!==b$&&g!==L8)if(JJ.getTransfer(g)===HJ){if(W0!==d9||$0!==D9)p0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else g0("WebGLTextures: Unsupported texture color space:",g);return z}function t0(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)G.width=A.naturalWidth||A.width,G.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)G.width=A.displayWidth,G.height=A.displayHeight;else G.width=A.width,G.height=A.height;return G}this.allocateTextureUnit=T,this.resetTextureUnits=t,this.getTextureUnits=z0,this.setTextureUnits=X0,this.setTexture2D=p,this.setTexture2DArray=J0,this.setTexture3D=K0,this.setTextureCube=Z0,this.rebindTextures=PJ,this.setupRenderTarget=f,this.updateRenderTargetMipmap=fJ,this.updateMultisampleRenderTarget=zJ,this.setupDepthRenderbuffer=BJ,this.setupFrameBufferTexture=WJ,this.useMultisampledRTT=A0,this.dispose=s}function y1(J,Q){function K($,Z=L8){let U,W=JJ.getTransfer(Z);if($===D9)return J.UNSIGNED_BYTE;if($===eK)return J.UNSIGNED_SHORT_4_4_4_4;if($===J$)return J.UNSIGNED_SHORT_5_5_5_1;if($===aW)return J.UNSIGNED_INT_5_9_9_9_REV;if($===rW)return J.UNSIGNED_INT_10F_11F_11F_REV;if($===iW)return J.BYTE;if($===oW)return J.SHORT;if($===u7)return J.UNSIGNED_SHORT;if($===tK)return J.INT;if($===U8)return J.UNSIGNED_INT;if($===w9)return J.FLOAT;if($===P9)return J.HALF_FLOAT;if($===tW)return J.ALPHA;if($===eW)return J.RGB;if($===d9)return J.RGBA;if($===R8)return J.DEPTH_COMPONENT;if($===c9)return J.DEPTH_STENCIL;if($===JX)return J.RED;if($===Q$)return J.RED_INTEGER;if($===M8)return J.RG;if($===K$)return J.RG_INTEGER;if($===$$)return J.RGBA_INTEGER;if($===$Q||$===ZQ||$===UQ||$===WQ)if(W===HJ)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if($===$Q)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===ZQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===UQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===WQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if($===$Q)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===ZQ)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===UQ)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===WQ)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===Z$||$===U$||$===W$||$===X$)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if($===Z$)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===U$)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===W$)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===X$)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===Y$||$===G$||$===H$||$===N$||$===q$||$===XQ||$===O$)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if($===Y$||$===G$)return W===HJ?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if($===H$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if($===N$)return U.COMPRESSED_R11_EAC;if($===q$)return U.COMPRESSED_SIGNED_R11_EAC;if($===XQ)return U.COMPRESSED_RG11_EAC;if($===O$)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if($===D$||$===F$||$===V$||$===E$||$===z$||$===R$||$===M$||$===L$||$===B$||$===C$||$===I$||$===k$||$===A$||$===_$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if($===D$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===F$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===V$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===E$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===z$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===R$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===M$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===L$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===B$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===C$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===I$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===k$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===A$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===_$)return W===HJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===w$||$===P$||$===T$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if($===w$)return W===HJ?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===P$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===T$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===S$||$===j$||$===YQ||$===v$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if($===S$)return U.COMPRESSED_RED_RGTC1_EXT;if($===j$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===YQ)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===v$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===z8)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:K}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x1=`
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

}`;class $Y{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let K=new CQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=K}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,K=new V9({vertexShader:h1,fragmentShader:x1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new MJ(new W9(20,20),K)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZY extends n9{constructor(J,Q){super();let K=this,$=null,Z=1,U=null,W="local-floor",X=1,Y=null,G=null,H=null,N=null,q=null,F=null,D=typeof XRWebGLBinding<"u",L=new $Y,O={},E=Q.getContextAttributes(),R=null,k=null,C=[],I=[],_=new n0,V=null,B=null,w=new cJ;w.viewport=new EJ;let v=new cJ;v.viewport=new EJ;let j=[w,v],u=new GZ,b=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let x=C[T];if(x===void 0)x=new d7,C[T]=x;return x.getTargetRaySpace()},this.getControllerGrip=function(T){let x=C[T];if(x===void 0)x=new d7,C[T]=x;return x.getGripSpace()},this.getHand=function(T){let x=C[T];if(x===void 0)x=new d7,C[T]=x;return x.getHandSpace()};function s(T){let x=I.indexOf(T.inputSource);if(x===-1)return;let p=C[x];if(p!==void 0)p.update(T.inputSource,T.frame,Y||U),p.dispatchEvent({type:T.type,data:T.inputSource})}function r(){$.removeEventListener("select",s),$.removeEventListener("selectstart",s),$.removeEventListener("selectend",s),$.removeEventListener("squeeze",s),$.removeEventListener("squeezestart",s),$.removeEventListener("squeezeend",s),$.removeEventListener("end",r),$.removeEventListener("inputsourceschange",h);for(let T=0;T<C.length;T++){let x=I[T];if(x===null)continue;I[T]=null,C[T].disconnect(x)}b=null,y=null,L.reset();for(let T in O)delete O[T];if(J.setRenderTarget(R),q=null,N=null,H=null,$=null,k=null,X0.stop(),K.isPresenting=!1,J.setPixelRatio(V),J.setSize(_.width,_.height,!1),B!==null){let T=B.camera;T.fov=B.fov,T.zoom=B.zoom,T.updateProjectionMatrix(),B=null}K.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){if(Z=T,K.isPresenting===!0)p0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){if(W=T,K.isPresenting===!0)p0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||U},this.setReferenceSpace=function(T){Y=T},this.getBaseLayer=function(){return N!==null?N:q},this.getBinding=function(){if(H===null&&D)H=new XRWebGLBinding($,Q);return H},this.getFrame=function(){return F},this.getSession=function(){return $},this.setSession=async function(T){if($=T,$!==null){if(R=J.getRenderTarget(),$.addEventListener("select",s),$.addEventListener("selectstart",s),$.addEventListener("selectend",s),$.addEventListener("squeeze",s),$.addEventListener("squeezestart",s),$.addEventListener("squeezeend",s),$.addEventListener("end",r),$.addEventListener("inputsourceschange",h),E.xrCompatible!==!0)await Q.makeXRCompatible();if(V=J.getPixelRatio(),J.getSize(_),!(D&&("createProjectionLayer"in XRWebGLBinding.prototype))){let p={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:Z};q=new XRWebGLLayer($,Q,p),$.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),k=new $9(q.framebufferWidth,q.framebufferHeight,{format:d9,type:D9,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}else{let p=null,J0=null,K0=null;if(E.depth)K0=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,p=E.stencil?c9:R8,J0=E.stencil?z8:U8;let Z0={colorFormat:Q.RGBA8,depthFormat:K0,scaleFactor:Z};H=this.getBinding(),N=H.createProjectionLayer(Z0),$.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),k=new $9(N.textureWidth,N.textureHeight,{format:d9,type:D9,depthTexture:new W8(N.textureWidth,N.textureHeight,J0,void 0,void 0,void 0,void 0,void 0,void 0,p),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(X),Y=null,U=await $.requestReferenceSpace(W),X0.setContext($),X0.start(),K.isPresenting=!0,K.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function h(T){for(let x=0;x<T.removed.length;x++){let p=T.removed[x],J0=I.indexOf(p);if(J0>=0)I[J0]=null,C[J0].disconnect(p)}for(let x=0;x<T.added.length;x++){let p=T.added[x],J0=I.indexOf(p);if(J0===-1){for(let Z0=0;Z0<C.length;Z0++)if(Z0>=I.length){I.push(p),J0=Z0;break}else if(I[Z0]===null){I[Z0]=p,J0=Z0;break}if(J0===-1)break}let K0=C[J0];if(K0)K0.connect(p)}}function Q0(T,x){if(x===null)T.matrixWorld.copy(T.matrix);else T.matrixWorld.multiplyMatrices(x.matrixWorld,T.matrix);T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if($===null)return;let{near:x,far:p}=T;if(L.texture!==null){if(L.depthNear>0)x=L.depthNear;if(L.depthFar>0)p=L.depthFar}if(u.near=v.near=w.near=x,u.far=v.far=w.far=p,b!==u.near||y!==u.far)$.updateRenderState({depthNear:u.near,depthFar:u.far}),b=u.near,y=u.far;u.layers.mask=T.layers.mask|6,w.layers.mask=u.layers.mask&-5,v.layers.mask=u.layers.mask&-3;let J0=T.parent,K0=u.cameras;Q0(u,J0);for(let Z0=0;Z0<K0.length;Z0++)Q0(K0[Z0],J0);if(u.projectionMatrix.copy(w.projectionMatrix),u.projectionMatrixInverse.copy(w.projectionMatrixInverse),B===null&&T.isPerspectiveCamera)B={camera:T,fov:T.fov,zoom:T.zoom};c(T,u,J0)};function c(T,x,p){if(p===null)T.matrix.copy(x.matrixWorld);else T.matrix.copy(p.matrixWorld),T.matrix.invert(),T.matrix.multiply(x.matrixWorld);if(T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(x.projectionMatrix),T.projectionMatrixInverse.copy(x.projectionMatrixInverse),T.isPerspectiveCamera)T.fov=t6*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1}this.getCamera=function(){return u},this.getFoveation=function(){if(N===null&&q===null)return;return X},this.setFoveation=function(T){if(X=T,N!==null)N.fixedFoveation=T;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=T},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(u)},this.getCameraTexture=function(T){return O[T]};let t=null;function z0(T,x){if(G=x.getViewerPose(Y||U),F=x,G!==null){let p=G.views;if(q!==null)J.setRenderTargetFramebuffer(k,q.framebuffer),J.setRenderTarget(k);let J0=!1;if(p.length!==u.cameras.length)u.cameras.length=0,J0=!0;for(let V0=0;V0<p.length;V0++){let E0=p[V0],i0=null;if(q!==null)i0=q.getViewport(E0);else{let T0=H.getViewSubImage(N,E0);if(i0=T0.viewport,V0===0)J.setRenderTargetTextures(k,T0.colorTexture,T0.depthStencilTexture),J.setRenderTarget(k)}let f0=j[V0];if(f0===void 0)f0=new cJ,f0.layers.enable(V0),f0.viewport=new EJ,j[V0]=f0;if(f0.matrix.fromArray(E0.transform.matrix),f0.matrix.decompose(f0.position,f0.quaternion,f0.scale),f0.projectionMatrix.fromArray(E0.projectionMatrix),f0.projectionMatrixInverse.copy(f0.projectionMatrix).invert(),f0.viewport.set(i0.x,i0.y,i0.width,i0.height),V0===0)u.matrix.copy(f0.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale);if(J0===!0)u.cameras.push(f0)}let K0=$.enabledFeatures;if(K0&&K0.includes("depth-sensing")&&$.depthUsage=="gpu-optimized"&&D){H=K.getBinding();let V0=H.getDepthInformation(p[0]);if(V0&&V0.isValid&&V0.texture)L.init(V0,$.renderState)}if(K0&&K0.includes("camera-access")&&D){J.state.unbindTexture(),H=K.getBinding();for(let V0=0;V0<p.length;V0++){let E0=p[V0].camera;if(E0){let i0=O[E0];if(!i0)i0=new CQ,O[E0]=i0;let f0=H.getCameraImage(E0);i0.sourceTexture=f0}}}}for(let p=0;p<C.length;p++){let J0=I[p],K0=C[p];if(J0!==null&&K0!==void 0)K0.update(J0,x,Y||U)}if(t)t(T,x);if(x.detectedPlanes)K.dispatchEvent({type:"planesdetected",data:x});F=null}let X0=new mX;X0.setAnimationLoop(z0),this.setAnimationLoop=function(T){t=T},this.dispose=function(){}}}var g1=new VJ,UY=new l0;UY.set(-1,0,0,0,1,0,0,0,1);function p1(J,Q){function K(O,E){if(O.matrixAutoUpdate===!0)O.updateMatrix();E.value.copy(O.matrix)}function $(O,E){if(E.color.getRGB(O.fogColor.value,i$(J)),E.isFog)O.fogNear.value=E.near,O.fogFar.value=E.far;else if(E.isFogExp2)O.fogDensity.value=E.density}function Z(O,E,R,k,C){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)U(O,E);else if(E.isMeshLambertMaterial){if(U(O,E),E.envMap)O.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)U(O,E),N(O,E);else if(E.isMeshPhongMaterial){if(U(O,E),H(O,E),E.envMap)O.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(U(O,E),q(O,E),E.isMeshPhysicalMaterial)F(O,E,C)}else if(E.isMeshMatcapMaterial)U(O,E),D(O,E);else if(E.isMeshDepthMaterial)U(O,E);else if(E.isMeshDistanceMaterial)U(O,E),L(O,E);else if(E.isMeshNormalMaterial)U(O,E);else if(E.isLineBasicMaterial){if(W(O,E),E.isLineDashedMaterial)X(O,E)}else if(E.isPointsMaterial)Y(O,E,R,k);else if(E.isSpriteMaterial)G(O,E);else if(E.isShadowMaterial)O.color.value.copy(E.color),O.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function U(O,E){if(O.opacity.value=E.opacity,E.color)O.diffuse.value.copy(E.color);if(E.emissive)O.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)O.map.value=E.map,K(E.map,O.mapTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,K(E.alphaMap,O.alphaMapTransform);if(E.bumpMap){if(O.bumpMap.value=E.bumpMap,K(E.bumpMap,O.bumpMapTransform),O.bumpScale.value=E.bumpScale,E.side===nJ)O.bumpScale.value*=-1}if(E.normalMap){if(O.normalMap.value=E.normalMap,K(E.normalMap,O.normalMapTransform),O.normalScale.value.copy(E.normalScale),E.side===nJ)O.normalScale.value.negate()}if(E.displacementMap)O.displacementMap.value=E.displacementMap,K(E.displacementMap,O.displacementMapTransform),O.displacementScale.value=E.displacementScale,O.displacementBias.value=E.displacementBias;if(E.emissiveMap)O.emissiveMap.value=E.emissiveMap,K(E.emissiveMap,O.emissiveMapTransform);if(E.specularMap)O.specularMap.value=E.specularMap,K(E.specularMap,O.specularMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest;let R=Q.get(E),k=R.envMap,C=R.envMapRotation;if(k){if(O.envMap.value=k,O.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(C)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(UY);O.reflectivity.value=E.reflectivity,O.ior.value=E.ior,O.refractionRatio.value=E.refractionRatio}if(E.lightMap)O.lightMap.value=E.lightMap,O.lightMapIntensity.value=E.lightMapIntensity,K(E.lightMap,O.lightMapTransform);if(E.aoMap)O.aoMap.value=E.aoMap,O.aoMapIntensity.value=E.aoMapIntensity,K(E.aoMap,O.aoMapTransform)}function W(O,E){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,E.map)O.map.value=E.map,K(E.map,O.mapTransform)}function X(O,E){O.dashSize.value=E.dashSize,O.totalSize.value=E.dashSize+E.gapSize,O.scale.value=E.scale}function Y(O,E,R,k){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,O.size.value=E.size*R,O.scale.value=k*0.5,E.map)O.map.value=E.map,K(E.map,O.uvTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,K(E.alphaMap,O.alphaMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest}function G(O,E){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,O.rotation.value=E.rotation,E.map)O.map.value=E.map,K(E.map,O.mapTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,K(E.alphaMap,O.alphaMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest}function H(O,E){O.specular.value.copy(E.specular),O.shininess.value=Math.max(E.shininess,0.0001)}function N(O,E){if(E.gradientMap)O.gradientMap.value=E.gradientMap}function q(O,E){if(O.metalness.value=E.metalness,E.metalnessMap)O.metalnessMap.value=E.metalnessMap,K(E.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=E.roughness,E.roughnessMap)O.roughnessMap.value=E.roughnessMap,K(E.roughnessMap,O.roughnessMapTransform);if(E.envMap)O.envMapIntensity.value=E.envMapIntensity}function F(O,E,R){if(O.ior.value=E.ior,E.diffuseRoughness>0){if(O.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)O.diffuseRoughnessMap.value=E.diffuseRoughnessMap,K(E.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(E.sheen>0){if(O.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),O.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)O.sheenColorMap.value=E.sheenColorMap,K(E.sheenColorMap,O.sheenColorMapTransform);if(E.sheenRoughnessMap)O.sheenRoughnessMap.value=E.sheenRoughnessMap,K(E.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(O.clearcoat.value=E.clearcoat,O.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)O.clearcoatMap.value=E.clearcoatMap,K(E.clearcoatMap,O.clearcoatMapTransform);if(E.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,K(E.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(O.clearcoatNormalMap.value=E.clearcoatNormalMap,K(E.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===nJ)O.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)O.dispersion.value=E.dispersion;if(E.retroreflectivity>0)O.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(O.iridescence.value=E.iridescence,O.iridescenceIOR.value=E.iridescenceIOR,O.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)O.iridescenceMap.value=E.iridescenceMap,K(E.iridescenceMap,O.iridescenceMapTransform);if(E.iridescenceThicknessMap)O.iridescenceThicknessMap.value=E.iridescenceThicknessMap,K(E.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(E.transmission>0){if(O.transmission.value=E.transmission,O.transmissionSamplerMap.value=R.texture,O.transmissionSamplerSize.value.set(R.width,R.height),E.transmissionMap)O.transmissionMap.value=E.transmissionMap,K(E.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=E.thickness,E.thicknessMap)O.thicknessMap.value=E.thicknessMap,K(E.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=E.attenuationDistance,O.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(O.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)O.anisotropyMap.value=E.anisotropyMap,K(E.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=E.specularIntensity,O.specularColor.value.copy(E.specularColor),E.specularColorMap)O.specularColorMap.value=E.specularColorMap,K(E.specularColorMap,O.specularColorMapTransform);if(E.specularIntensityMap)O.specularIntensityMap.value=E.specularIntensityMap,K(E.specularIntensityMap,O.specularIntensityMapTransform)}function D(O,E){if(E.matcap)O.matcap.value=E.matcap}function L(O,E){let R=Q.get(E).light;O.referencePosition.value.setFromMatrixPosition(R.matrixWorld),O.nearDistance.value=R.shadow.camera.near,O.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:Z}}function m1(J,Q,K,$){let Z={},U={};function W(R,k){let C=k.program;$.uniformBlockBinding(R,C,Z[R.id])}function X(R,k){let C=Z[R.id];if(C===void 0)D(R),C=Y(R),Z[R.id]=C,R.addEventListener("dispose",O);let I=k.program;$.updateUBOMapping(R,I);let _=Q.render.frame;if(U[R.id]!==_)G(R),U[R.id]=_}function Y(R){let k=J.createBuffer(),C=R.__size,I=R.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,C,I),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function G(R){let k=Z[R.id],C=R.uniforms,I=R.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let _=0,V=C.length;_<V;_++){let B=C[_];if(Array.isArray(B))for(let w=0,v=B.length;w<v;w++)H(B[w],_,w,I);else H(B,_,0,I)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function H(R,k,C,I){if(q(R,k,C,I)===!0){let{__offset:_,value:V}=R;if(Array.isArray(V)){let B=0;for(let w=0;w<V.length;w++){let v=V[w],j=L(v,!0);N(v,R.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else N(V,R.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,_,R.__data)}}function N(R,k,C){if(typeof R==="number"||typeof R==="boolean")k[C]=R;else if(R.isMatrix3)k[C]=R.elements[0],k[C+1]=R.elements[1],k[C+2]=R.elements[2],k[C+3]=0,k[C+4]=R.elements[3],k[C+5]=R.elements[4],k[C+6]=R.elements[5],k[C+7]=0,k[C+8]=R.elements[6],k[C+9]=R.elements[7],k[C+10]=R.elements[8],k[C+11]=0;else if(ArrayBuffer.isView(R))k.set(R.subarray(0,k.length-C),C);else R.toArray(k,C)}function q(R,k,C,I){let _=R.value,V=k+"_"+C;if(Array.isArray(_)){if(I[V]===void 0)I[V]=[];let B=I[V],w=!1;for(let v=0;v<_.length;v++)if(F(_[v],B,v)===!0)w=!0;return w}return F(_,I,V)}function F(R,k,C){if(k[C]===void 0){if(typeof R==="number"||typeof R==="boolean")k[C]=R;else if(ArrayBuffer.isView(R))k[C]=R.slice();else k[C]=R.clone();return!0}else{let I=k[C];if(typeof R==="number"||typeof R==="boolean"){if(I!==R)return k[C]=R,!0}else if(ArrayBuffer.isView(R))return!0;else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function D(R){let k=R.uniforms,C=0,I=16;for(let V=0,B=k.length;V<B;V++){let w=Array.isArray(k[V])?k[V]:[k[V]];for(let v=0,j=w.length;v<j;v++){let u=w[v],b=Array.isArray(u.value)?u.value:[u.value],y=Array.isArray(k[V])||Array.isArray(u.value),s=C;for(let h=0,Q0=b.length;h<Q0;h++){let c=b[h],t=L(c,y),z0=C%I,X0=z0%t.boundary,T=z0+X0;if(C+=X0,T!==0&&I-T<t.storage)C+=I-T;if(h===0)s=C;C+=t.storage}let r=u.type==="int"?Int32Array:u.type==="uint"?Uint32Array:Float32Array;u.__data=new r((C-s)/Float32Array.BYTES_PER_ELEMENT),u.__offset=s}}let _=C%I;if(_>0)C+=I-_;return R.__size=C,R.__cache={},this}function L(R,k){let C={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")C.boundary=4,C.storage=4;else if(R.isVector2)C.boundary=8,C.storage=8;else if(R.isVector3||R.isColor)C.boundary=16,C.storage=12;else if(R.isVector4)C.boundary=16,C.storage=16;else if(R.isMatrix3)C.boundary=16,C.storage=48;else if(R.isMatrix4)C.boundary=16,C.storage=64;else if(R.isTexture)p0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(R))C.boundary=16,C.storage=R.byteLength;else p0("WebGLRenderer: Unsupported uniform value type.",R);if(k===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function O(R){let k=R.target;k.removeEventListener("dispose",O),J.deleteBuffer(Z[k.id]),delete Z[k.id],delete U[k.id]}function E(){for(let R in Z)J.deleteBuffer(Z[R]);Z={},U={}}return{bind:W,update:X,dispose:E}}var u1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),T9=null;function l1(){if(T9===null)T9=new n$(u1,16,16,M8,P9),T9.name="DFG_LUT",T9.minFilter=K9,T9.magFilter=K9,T9.wrapS=QQ,T9.wrapT=QQ,T9.generateMipmaps=!1,T9.needsUpdate=!0;return T9}class EZ{constructor(J={}){let{canvas:Q=XX(),context:K=null,depth:$=!0,stencil:Z=!1,alpha:U=!1,antialias:W=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:Y=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:H=!1,reversedDepthBuffer:N=!1,outputBufferType:q=D9}=J;this.isWebGLRenderer=!0;let F;if(K!==null){if(typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=K.getContextAttributes().alpha}else F=U;let D=q,L=new Set([$$,K$,Q$]),O=new Set([D9,U8,u7,z8,eK,J$]),E=new Uint32Array(4),R=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,I=null,_=[],V=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,v=!1,j=null,u=null,b=null,y=null;this._outputColorSpace=GQ;let s=0,r=0,h=null,Q0=-1,c=null,t=new EJ,z0=new EJ,X0=null,T=new d0(0),x=0,p=Q.width,J0=Q.height,K0=1,Z0=null,y0=null,V0=new EJ(0,0,p,J0),E0=new EJ(0,0,p,J0),i0=!1,f0=new Y7,T0=new EQ,u0=!1,ZJ=!1,DJ=new VJ,WJ=new l,NJ=new EJ,kJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},BJ=!1;function PJ(){return h===null?K0:1}let f=K;function fJ(M,S){return Q.getContext(M,S)}let KJ,zJ,a,A0,O0,I0,t0,A,z,g,W0,$0,Y0,H0,i,e,q0,h0,P,o,U0,G0,R0;try{let M={alpha:!0,depth:$,stencil:Z,antialias:W,premultipliedAlpha:X,preserveDrawingBuffer:Y,powerPreference:G,failIfMajorPerformanceCaveat:H};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${qW}`);if(Q.addEventListener("webglcontextlost",N0,!1),Q.addEventListener("webglcontextrestored",c0,!1),Q.addEventListener("webglcontextcreationerror",v0,!1),f===null){if(f=fJ("webgl2",M),f===null)if(fJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}B0()}catch(M){throw Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",c0,!1),Q.removeEventListener("webglcontextcreationerror",v0,!1),g0("WebGLRenderer: "+M.message),M}function B0(){if(KJ=new Jq(f),KJ.init(),U0=new y1(f,KJ),zJ=new lN(f,KJ,J,U0),a=new f1(f,KJ),zJ.reversedDepthBuffer&&N)a.buffers.depth.setReversed(!0);u=f.createFramebuffer(),b=f.createFramebuffer(),y=f.createFramebuffer(),A0=new $q(f),O0=new M1,I0=new b1(f,KJ,a,O0,zJ,U0,A0),t0=new eN(w),A=new KG(f),G0=new mN(f,A),z=new Qq(f,A,A0,G0),g=new Uq(f,z,A,G0,A0),h0=new Zq(f,zJ,I0),i=new dN(O0),W0=new R1(w,t0,KJ,zJ,G0,i),$0=new p1(w,O0),Y0=new B1,H0=new w1(KJ),q0=new pN(w,t0,a,g,F,X),e=new v1(w,g,zJ),R0=new m1(f,A0,zJ,a),P=new uN(f,KJ,A0),o=new Kq(f,KJ,A0),A0.programs=W0.programs,w.capabilities=zJ,w.extensions=KJ,w.properties=O0,w.renderLists=Y0,w.shadowMap=e,w.state=a,w.info=A0}if(D!==D9)B=new Xq(D,Q.width,Q.height,W,$,Z);let _0=new ZY(w,f);this.xr=_0,this.getContext=function(){return f},this.getContextAttributes=function(){return f.getContextAttributes()},this.forceContextLoss=function(){let M=KJ.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=KJ.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return K0},this.setPixelRatio=function(M){if(M===void 0||M===K0)return;K0=M,this.setSize(p,J0,!1)},this.getSize=function(M){return M.set(p,J0)},this.setSize=function(M,S,n=!0){if(_0.isPresenting){p0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(p=M,J0=S,Q.width=Math.floor(M*K0),Q.height=Math.floor(S*K0),n===!0)Q.style.width=M+"px",Q.style.height=S+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,M,S)},this.getDrawingBufferSize=function(M){return M.set(p*K0,J0*K0).floor()},this.setDrawingBufferSize=function(M,S,n){if(p=M,J0=S,K0=n,Q.width=Math.floor(M*n),Q.height=Math.floor(S*n),B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,M,S)},this.setEffects=function(M){if(D===D9){g0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let S=0;S<M.length;S++)if(M[S].isOutputPass===!0){p0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(t)},this.getViewport=function(M){return M.copy(V0)},this.setViewport=function(M,S,n,m){if(M.isVector4)V0.set(M.x,M.y,M.z,M.w);else V0.set(M,S,n,m);a.viewport(t.copy(V0).multiplyScalar(PJ()).round())},this.getScissor=function(M){return M.copy(E0)},this.setScissor=function(M,S,n,m){if(M.isVector4)E0.set(M.x,M.y,M.z,M.w);else E0.set(M,S,n,m);a.scissor(z0.copy(E0).multiplyScalar(PJ()).round())},this.getScissorTest=function(){return i0},this.setScissorTest=function(M){a.setScissorTest(i0=M)},this.setOpaqueSort=function(M){Z0=M},this.setTransparentSort=function(M){y0=M},this.getClearColor=function(M){return M.copy(q0.getClearColor())},this.setClearColor=function(){q0.setClearColor(...arguments)},this.getClearAlpha=function(){return q0.getClearAlpha()},this.setClearAlpha=function(){q0.setClearAlpha(...arguments)},this.clear=function(M=!0,S=!0,n=!0){let m=0;if(M){let d=!1;if(h!==null){let D0=h.texture.format;d=L.has(D0)}if(d){let D0=h.texture.type,w0=O.has(D0),F0=q0.getClearColor(),C0=q0.getClearAlpha(),x0=F0.r,m0=F0.g,e0=F0.b;if(w0)E[0]=x0,E[1]=m0,E[2]=e0,E[3]=C0,f.clearBufferuiv(f.COLOR,0,E);else R[0]=x0,R[1]=m0,R[2]=e0,R[3]=C0,f.clearBufferiv(f.COLOR,0,R)}else m|=f.COLOR_BUFFER_BIT}if(S)m|=f.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(n)m|=f.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)f.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),j=M},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",c0,!1),Q.removeEventListener("webglcontextcreationerror",v0,!1),B!==null)B.dispose();q0.dispose(),Y0.dispose(),H0.dispose(),I0.dispose(),O0.dispose(),t0.dispose(),g.dispose(),z.dispose(),G0.dispose(),R0.dispose(),W0.dispose(),_0.dispose(),_0.removeEventListener("sessionstart",rZ),_0.removeEventListener("sessionend",tZ),Y8.stop()};function N0(M){M.preventDefault(),y7("WebGLRenderer: Context Lost."),v=!0}function c0(){y7("WebGLRenderer: Context Restored."),v=!1;let M=A0.autoReset,S=e.enabled,n=e.autoUpdate,m=e.needsUpdate,d=e.type;B0(),A0.autoReset=M,e.enabled=S,e.autoUpdate=n,e.needsUpdate=m,e.type=d}function v0(M){g0("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function M0(M){let S=M.target;S.removeEventListener("dispose",M0),o0(S)}function o0(M){CJ(M),O0.remove(M)}function CJ(M){let S=O0.get(M).programs;if(S!==void 0){if(S.forEach(function(n){W0.releaseProgram(n)}),M.isShaderMaterial||M.isNodeMaterial)W0.releaseShaderCache(M)}}this.renderBufferDirect=function(M,S,n,m,d,D0){if(S===null)S=kJ;let w0=d.isMesh&&d.matrixWorld.determinantAffine()<0,F0=CY(M,S,n,m,d);a.setMaterial(m,w0);let C0=n.index,x0=1;if(m.wireframe===!0){if(C0=z.getWireframeAttribute(n),C0===void 0)return;x0=2}let m0=n.drawRange,e0=n.attributes.position,j0=m0.start*x0,a0=(m0.start+m0.count)*x0;if(D0!==null)j0=Math.max(j0,D0.start*x0),a0=Math.min(a0,(D0.start+D0.count)*x0);if(C0!==null)j0=Math.max(j0,0),a0=Math.min(a0,C0.count);else if(e0!==void 0&&e0!==null)j0=Math.max(j0,0),a0=Math.min(a0,e0.count);let LJ=a0-j0;if(LJ<0||LJ===1/0)return;G0.setup(d,m,F0,n,C0);let qJ,GJ=P;if(C0!==null)qJ=A.get(C0),GJ=o,GJ.setIndex(qJ);if(d.isMesh)if(m.wireframe===!0)a.setLineWidth(m.wireframeLinewidth*PJ()),GJ.setMode(f.LINES);else GJ.setMode(f.TRIANGLES);else if(d.isLine){let bJ=m.linewidth;if(bJ===void 0)bJ=1;if(a.setLineWidth(bJ*PJ()),d.isLineSegments)GJ.setMode(f.LINES);else if(d.isLineLoop)GJ.setMode(f.LINE_LOOP);else GJ.setMode(f.LINE_STRIP)}else if(d.isPoints)GJ.setMode(f.POINTS);else if(d.isSprite)GJ.setMode(f.TRIANGLES);if(d.isBatchedMesh)if(!KJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:bJ,_multiDrawCounts:P0,_multiDrawCount:mJ}=d,UJ=C0?A.get(C0).bytesPerElement:1,G8=O0.get(m).currentProgram.getUniforms();for(let yJ=0;yJ<mJ;yJ++)G8.setValue(f,"_gl_DrawID",yJ),GJ.render(bJ[yJ]/UJ,P0[yJ])}else GJ.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)GJ.renderInstances(j0,LJ,d.count);else if(n.isInstancedBufferGeometry){let bJ=n._maxInstanceCount!==void 0?n._maxInstanceCount:1/0,P0=Math.min(n.instanceCount,bJ);GJ.renderInstances(j0,LJ,P0)}else GJ.render(j0,LJ)};function rJ(M,S,n,m){if(j!==null&&M.isNodeMaterial)j.setObject(m,M);if(u0===!0)i.setState(M,n,!1);if(M.transparent===!0&&M.side===A9&&M.forceSinglePass===!1)M.side=nJ,M.needsUpdate=!0,V7(M,S,m),M.side=H7,M.needsUpdate=!0,V7(M,S,m),M.side=A9;else V7(M,S,m)}this.compile=function(M,S,n=null){if(n===null)n=M;if(j!==null)j.renderStart(M,S,n);if(I=H0.get(n),I.init(S),V.push(I),n.traverseVisible(function(d){if(d.isLight&&d.layers.test(S.layers)){if(I.pushLight(d),d.castShadow)I.pushShadow(d)}}),M!==n)M.traverseVisible(function(d){if(d.isLight&&d.layers.test(S.layers)){if(I.pushLight(d),d.castShadow)I.pushShadow(d)}});if(I.setupLights(),j!==null)j.updateLights(I.state.lightsArray);if(ZJ=this.localClippingEnabled,u0=i.init(this.clippingPlanes,ZJ),u0===!0)i.setGlobalState(this.clippingPlanes,S);if(j!==null)e.render(I.state.shadowsArray,n,S);let m=new Set;if(M.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let D0=d.material;if(D0)if(Array.isArray(D0))for(let w0=0;w0<D0.length;w0++){let F0=D0[w0];rJ(F0,n,S,d),m.add(F0)}else rJ(D0,n,S,d),m.add(D0)}),I=V.pop(),j!==null)j.renderEnd();return m},this.compileAsync=function(M,S,n=null){let m=this.compile(M,S,n);return new Promise((d)=>{function D0(){if(m.forEach(function(w0){let C0=O0.get(w0).currentProgram;if(C0===void 0||C0.isReady())m.delete(w0)}),m.size===0){d(M);return}setTimeout(D0,10)}if(KJ.get("KHR_parallel_shader_compile")!==null)D0();else setTimeout(D0,10)})};let gQ=null;function LY(M){if(gQ)gQ(M)}function rZ(){Y8.stop()}function tZ(){Y8.start()}let Y8=new mX;if(Y8.setAnimationLoop(LY),typeof self<"u")Y8.setContext(self);this.setAnimationLoop=function(M){gQ=M,_0.setAnimationLoop(M),M===null?Y8.stop():Y8.start()},_0.addEventListener("sessionstart",rZ),_0.addEventListener("sessionend",tZ),this.render=function(M,S){if(S!==void 0&&S.isCamera!==!0){g0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(j!==null)j.renderStart(M,S);let n=_0.enabled===!0&&_0.isPresenting===!0,m=B!==null&&(h===null||n)&&B.begin(w,h);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(S.parent===null&&S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(_0.enabled===!0&&_0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(_0.cameraAutoUpdate===!0)_0.updateCamera(S);S=_0.getCamera()}if(M.isScene===!0)M.onBeforeRender(w,M,S,h);if(I=H0.get(M,V.length),I.init(S),I.state.textureUnits=I0.getTextureUnits(),V.push(I),DJ.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),S.isArrayCamera)T0.setFromArrayCamera(S);else f0.setFromProjectionMatrix(DJ,m$,S.reversedDepth);if(ZJ=this.localClippingEnabled,u0=i.init(this.clippingPlanes,ZJ),C=Y0.get(M,_.length),C.init(),_.push(C),this.info.render.frame++,_0.enabled===!0&&_0.isPresenting===!0){let w0=w.xr.getDepthSensingMesh();if(w0!==null)pQ(w0,S,-1/0,w.sortObjects)}if(pQ(M,S,0,w.sortObjects),C.finish(),j!==null)j.updateLights(I.state.lightsArray);if(w.sortObjects===!0)C.sort(Z0,y0);if(BJ=_0.enabled===!1||_0.isPresenting===!1||_0.hasDepthSensing()===!1,BJ)q0.addToRenderList(C,M);if(this.info.autoReset===!0)this.info.reset();if(u0===!0)i.beginShadows();let d=I.state.shadowsArray;if(e.render(d,M,S),u0===!0)i.endShadows();if((m&&B.hasRenderPass())===!1){let{opaque:w0,transmissive:F0}=C;if(I.setupLights(),S.isArrayCamera){let C0=S.cameras;if(F0.length>0)for(let x0=0,m0=C0.length;x0<m0;x0++){let e0=C0[x0];JU(w0,F0,M,e0)}if(BJ)q0.render(M);for(let x0=0,m0=C0.length;x0<m0;x0++){let e0=C0[x0];eZ(C,M,e0,e0.viewport)}}else{if(F0.length>0)JU(w0,F0,M,S);if(BJ)q0.render(M);eZ(C,M,S)}}if(h!==null&&r===0)I0.updateMultisampleRenderTarget(h),I0.updateRenderTargetMipmap(h);if(m)B.end(w);if(M.isScene===!0)M.onAfterRender(w,M,S);if(G0.resetDefaultState(),Q0=-1,c=null,V.pop(),V.length>0){if(I=V[V.length-1],I0.setTextureUnits(I.state.textureUnits),u0===!0)i.setGlobalState(w.clippingPlanes,I.state.camera)}else I=null;if(_.pop(),_.length>0)C=_[_.length-1];else C=null;if(j!==null)j.renderEnd()};function pQ(M,S,n,m){if(M.visible===!1)return;if(M.layers.test(S.layers)){if(M.isGroup)n=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(S)}else if(M.isLight){if(I.pushLight(M),M.castShadow)I.pushShadow(M)}else if(M.isSprite){let w0=S.isArrayCamera?T0:f0;if(!M.frustumCulled||M.intersectsFrustum(w0)){if(m)NJ.setFromMatrixPosition(M.matrixWorld).applyMatrix4(DJ);let F0=g.update(M),C0=M.material;if(C0.visible)C.push(M,F0,C0,n,NJ.z,null,S)}}else if(M.isMesh||M.isLine||M.isPoints){let w0=S.isArrayCamera?T0:f0;if(!M.frustumCulled||M.intersectsFrustum(w0)){let F0=g.update(M),C0=M.material;if(m){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();NJ.copy(M.boundingSphere.center)}else{if(F0.boundingSphere===null)F0.computeBoundingSphere();NJ.copy(F0.boundingSphere.center)}NJ.applyMatrix4(M.matrixWorld).applyMatrix4(DJ)}if(Array.isArray(C0)){let x0=F0.groups;for(let m0=0,e0=x0.length;m0<e0;m0++){let j0=x0[m0],a0=C0[j0.materialIndex];if(a0&&a0.visible)C.push(M,F0,a0,n,NJ.z,j0,S)}}else if(C0.visible)C.push(M,F0,C0,n,NJ.z,null,S)}}}let D0=M.children;for(let w0=0,F0=D0.length;w0<F0;w0++)pQ(D0[w0],S,n,m)}function eZ(M,S,n,m){let{opaque:d,transmissive:D0,transparent:w0}=M;if(I.setupLightsView(n),u0===!0)i.setGlobalState(w.clippingPlanes,n);if(m)a.viewport(t.copy(m));if(d.length>0)J6(d,S,n);if(D0.length>0)J6(D0,S,n);if(w0.length>0)J6(w0,S,n);a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),a.setPolygonOffset(!1)}function JU(M,S,n,m){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[m.id]===void 0){let j0=KJ.has("EXT_color_buffer_half_float")||KJ.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[m.id]=new $9(1,1,{generateMipmaps:!0,type:j0?P9:D9,minFilter:q7,samples:Math.max(4,zJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:JJ.workingColorSpace})}let D0=I.state.transmissionRenderTarget[m.id],w0=m.viewport||t;D0.setSize(w0.z*w.transmissionResolutionScale,w0.w*w.transmissionResolutionScale);let F0=w.getRenderTarget(),C0=w.getActiveCubeFace(),x0=w.getActiveMipmapLevel();if(w.setRenderTarget(D0),w.getClearColor(T),x=w.getClearAlpha(),x<1)w.setClearColor(16777215,0.5);if(w.clear(),BJ)q0.render(n);let m0=w.toneMapping;w.toneMapping=_9;let e0=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(I.setupLightsView(m),u0===!0)i.setGlobalState(w.clippingPlanes,m);if(J6(M,n,m),I0.updateMultisampleRenderTarget(D0),I0.updateRenderTargetMipmap(D0),KJ.has("WEBGL_multisampled_render_to_texture")===!1){let j0=!1;for(let a0=0,LJ=S.length;a0<LJ;a0++){let qJ=S[a0],{object:GJ,geometry:bJ,material:P0,group:mJ}=qJ;if(P0.side===A9&&GJ.layers.test(m.layers)){let UJ=P0.side;P0.side=nJ,P0.needsUpdate=!0,QU(GJ,n,m,bJ,P0,mJ),P0.side=UJ,P0.needsUpdate=!0,j0=!0}}if(j0===!0)I0.updateMultisampleRenderTarget(D0),I0.updateRenderTargetMipmap(D0)}if(w.setRenderTarget(F0,C0,x0),w.setClearColor(T,x),e0!==void 0)m.viewport=e0;w.toneMapping=m0}function J6(M,S,n){let m=S.isScene===!0?S.overrideMaterial:null;for(let d=0,D0=M.length;d<D0;d++){let w0=M[d],{object:F0,geometry:C0,group:x0}=w0,m0=w0.material;if(m0.allowOverride===!0&&m!==null)m0=m;if(F0.layers.test(n.layers))QU(F0,S,n,C0,m0,x0)}}function QU(M,S,n,m,d,D0){if(j!==null&&d.isNodeMaterial)j.setObject(M,d);if(M.onBeforeRender(w,S,n,m,d,D0),M.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),d.onBeforeRender(w,S,n,m,M,D0),d.transparent===!0&&d.side===A9&&d.forceSinglePass===!1)d.side=nJ,d.needsUpdate=!0,w.renderBufferDirect(n,S,m,d,M,D0),d.side=H7,d.needsUpdate=!0,w.renderBufferDirect(n,S,m,d,M,D0),d.side=A9;else w.renderBufferDirect(n,S,m,d,M,D0);M.onAfterRender(w,S,n,m,d,D0)}function KU(M){let S=0;for(let n of M)if(n.texture!==null)S++;return S}function V7(M,S,n){if(S.isScene!==!0)S=kJ;let m=O0.get(M),d=I.state.lights,D0=I.state.shadowsArray,w0=d.state.version,F0=W0.getParameters(M,d.state,D0,S,n,I.state.lightProbeGridArray),C0=W0.getProgramCacheKey(F0),x0=m.programs;m.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?S.environment:null,m.fog=S.fog;let m0=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(m.envMap=t0.get(M.envMap||m.environment,m0),m.envMapRotation=m.environment!==null&&M.envMap===null?S.environmentRotation:M.envMapRotation,x0===void 0)M.addEventListener("dispose",M0),x0=new Map,m.programs=x0,m.programVariants=new Map;let e0=x0.get(C0);if(e0!==void 0){if(m.currentProgram===e0&&m.lightsStateVersion===w0)return ZU(M,F0),e0}else{if(F0.uniforms=W0.getUniforms(M),j!==null&&M.isNodeMaterial)j.build(M,n,F0);M.onBeforeCompile(F0,w),e0=W0.acquireProgram(F0,C0),x0.set(C0,e0),m.uniforms=F0.uniforms}let j0=m.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)j0.clippingPlanes=i.uniform;if(ZU(M,F0),m.needsLights=kY(M),m.lightsStateVersion=w0,m.needsLights)j0.ambientLightColor.value=d.state.ambient,j0.sunLights.value=d.state.sun,j0.sunLightShadows.value=d.state.sunShadow,j0.directionalLights.value=d.state.directional,j0.directionalLightShadows.value=d.state.directionalShadow,j0.spotLights.value=d.state.spot,j0.spotLightShadows.value=d.state.spotShadow,j0.rectAreaLights.value=d.state.rectArea,j0.ltc_1.value=d.state.rectAreaLTC1,j0.ltc_2.value=d.state.rectAreaLTC2,j0.pointLights.value=d.state.point,j0.pointLightShadows.value=d.state.pointShadow,j0.hemisphereLights.value=d.state.hemi,j0.sunShadowMatrix.value=d.state.sunShadowMatrix,j0.sunShadowCascade.value=d.state.sunShadowCascade,j0.directionalShadowMatrix.value=d.state.directionalShadowMatrix,j0.spotLightMatrix.value=d.state.spotLightMatrix,j0.spotLightMap.value=d.state.spotLightMap,j0.pointShadowMatrix.value=d.state.pointShadowMatrix;return m.numLightProbeGrids=KU(I.state.lightProbeGridArray),m.currentProgram=e0,m.uniformsList=null,e0}function BY(M,S,n,m,d){let D0=O0.get(M),w0=D0.currentProgram.id+","+m+","+d,F0=D0.programVariants.get(w0);if(F0===void 0)F0=V7(M,S,n),D0.programVariants.set(w0,F0);else D0.currentProgram=F0,D0.uniformsList=null,D0.outputColorSpace=m,D0.toneMapping=d;return F0}function $U(M){if(M.uniformsList===null){let S=M.currentProgram.getUniforms();M.uniformsList=t7.seqWithValue(S.seq,M.uniforms)}return M.uniformsList}function ZU(M,S){let n=O0.get(M);n.outputColorSpace=S.outputColorSpace,n.batching=S.batching,n.batchingColor=S.batchingColor,n.instancing=S.instancing,n.instancingColor=S.instancingColor,n.instancingMorph=S.instancingMorph,n.skinning=S.skinning,n.morphTargets=S.morphTargets,n.morphNormals=S.morphNormals,n.morphColors=S.morphColors,n.morphTargetsCount=S.morphTargetsCount,n.numClippingPlanes=S.numClippingPlanes,n.numIntersection=S.numClipIntersection,n.vertexAlphas=S.vertexAlphas,n.vertexTangents=S.vertexTangents,n.toneMapping=S.toneMapping}function CY(M,S,n,m,d){if(S.isScene!==!0)S=kJ;I0.resetTextureUnits();let D0=S.fog,w0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?S.environment:null,F0=h===null?w.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:JJ.workingColorSpace,C0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,x0=t0.get(m.envMap||w0,C0),m0=m.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,e0=!!n.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),j0=!!n.morphAttributes.position,a0=!!n.morphAttributes.normal,LJ=!!n.morphAttributes.color,qJ=_9;if(m.toneMapped){if(h===null||h.isXRRenderTarget===!0)qJ=w.toneMapping}let GJ=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,bJ=GJ!==void 0?GJ.length:0,P0=O0.get(m),mJ=I.state.lights;if(u0===!0){if(ZJ===!0||M!==c){let FJ=M===c&&m.id===Q0;i.setState(m,M,FJ)}}let UJ=!1,G8=!1;if(m.version===P0.__version){if(P0.needsLights&&P0.lightsStateVersion!==mJ.state.version)UJ=!0;else if(d.isBatchedMesh&&P0.batching===!1)UJ=!0;else if(!d.isBatchedMesh&&P0.batching===!0)UJ=!0;else if(d.isBatchedMesh&&P0.batchingColor===!0&&d._colorsTexture===null)UJ=!0;else if(d.isBatchedMesh&&P0.batchingColor===!1&&d._colorsTexture!==null)UJ=!0;else if(d.isInstancedMesh&&P0.instancing===!1)UJ=!0;else if(!d.isInstancedMesh&&P0.instancing===!0)UJ=!0;else if(d.isSkinnedMesh&&P0.skinning===!1)UJ=!0;else if(!d.isSkinnedMesh&&P0.skinning===!0)UJ=!0;else if(d.isInstancedMesh&&P0.instancingColor===!0&&d.instanceColor===null)UJ=!0;else if(d.isInstancedMesh&&P0.instancingColor===!1&&d.instanceColor!==null)UJ=!0;else if(d.isInstancedMesh&&P0.instancingMorph===!0&&d.morphTexture===null)UJ=!0;else if(d.isInstancedMesh&&P0.instancingMorph===!1&&d.morphTexture!==null)UJ=!0;else if(P0.envMap!==x0)UJ=!0;else if(m.fog===!0&&P0.fog!==D0)UJ=!0;else if(P0.numClippingPlanes!==void 0&&(P0.numClippingPlanes!==i.numPlanes||P0.numIntersection!==i.numIntersection))UJ=!0;else if(P0.vertexAlphas!==m0)UJ=!0;else if(P0.vertexTangents!==e0)UJ=!0;else if(P0.morphTargets!==j0)UJ=!0;else if(P0.morphNormals!==a0)UJ=!0;else if(P0.morphColors!==LJ)UJ=!0;else if(P0.morphTargetsCount!==bJ)UJ=!0;else if(P0.numLightProbeGrids!==KU(I.state.lightProbeGridArray))UJ=!0;else if(P0.outputColorSpace!==F0||P0.toneMapping!==qJ)G8=!0}else UJ=!0,P0.__version=m.version;let yJ=P0.currentProgram;if(UJ===!0||G8===!0){if(yJ=G8===!0?BY(m,S,d,F0,qJ):V7(m,S,d),j&&m.isNodeMaterial)j.onUpdateProgram(m,yJ,P0)}let Q6=!1,o9=!1,H8=!1,$J=yJ.getUniforms(),TJ=P0.uniforms;if(a.useProgram(yJ.program))Q6=!0,o9=!0,H8=!0;if(m.id!==Q0)Q0=m.id,o9=!0;if(Q6||c!==M){if(a.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();$J.setValue(f,"projectionMatrix",M.projectionMatrix),$J.setValue(f,"viewMatrix",M.matrixWorldInverse);let AJ=$J.map.cameraPosition;if(AJ!==void 0)AJ.setValue(f,WJ.setFromMatrixPosition(M.matrixWorld));if(zJ.logarithmicDepthBuffer)$J.setValue(f,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)$J.setValue(f,"isOrthographic",M.isOrthographicCamera===!0);if(c!==M)c=M,o9=!0,H8=!0}if(P0.needsLights){if(mJ.state.sunShadowMap.length>0)$J.setValue(f,"sunShadowMap",mJ.state.sunShadowMap,I0);if(mJ.state.directionalShadowMap.length>0)$J.setValue(f,"directionalShadowMap",mJ.state.directionalShadowMap,I0);if(mJ.state.spotShadowMap.length>0)$J.setValue(f,"spotShadowMap",mJ.state.spotShadowMap,I0);if(mJ.state.pointShadowMap.length>0)$J.setValue(f,"pointShadowMap",mJ.state.pointShadowMap,I0)}if(d.isSkinnedMesh){$J.setOptional(f,d,"bindMatrix"),$J.setOptional(f,d,"bindMatrixInverse");let FJ=d.skeleton;if(FJ){if(FJ.boneTexture===null)FJ.computeBoneTexture();$J.setValue(f,"boneTexture",FJ.boneTexture,I0)}}if(d.isBatchedMesh){if($J.setOptional(f,d,"batchingTexture"),$J.setValue(f,"batchingTexture",d._matricesTexture,I0),$J.setOptional(f,d,"batchingIdTexture"),$J.setValue(f,"batchingIdTexture",d._indirectTexture,I0),$J.setOptional(f,d,"batchingColorTexture"),d._colorsTexture!==null)$J.setValue(f,"batchingColorTexture",d._colorsTexture,I0)}let Y9=n.morphAttributes;if(Y9.position!==void 0||Y9.normal!==void 0||Y9.color!==void 0)h0.update(d,n,yJ);if(o9||P0.receiveShadow!==d.receiveShadow)P0.receiveShadow=d.receiveShadow,$J.setValue(f,"receiveShadow",d.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&S.environment!==null)TJ.envMapIntensity.value=S.environmentIntensity;if(TJ.dfgLUT!==void 0)TJ.dfgLUT.value=l1();if(o9){if($J.setValue(f,"toneMappingExposure",w.toneMappingExposure),P0.needsLights)IY(TJ,H8);if(D0&&m.fog===!0)$0.refreshFogUniforms(TJ,D0);if($0.refreshMaterialUniforms(TJ,m,K0,J0,I.state.transmissionRenderTarget[M.id]),P0.needsLights&&P0.numLightProbeGrids>0){let FJ=k,AJ=0;for(let E9 of I.state.lightProbeGridArray){if(E9.texture===null)continue;FJ.textures[AJ]=E9.texture,FJ.min[AJ]=E9.boundingBox.min,FJ.max[AJ]=E9.boundingBox.max,FJ.resolution[AJ]=E9.resolution,FJ.intensity[AJ]=E9.intensity,AJ++}for(let E9 in FJ)FJ[E9].length=AJ;TJ.probesSH.value=FJ.textures,TJ.probesMin.value=FJ.min,TJ.probesMax.value=FJ.max,TJ.probesResolution.value=FJ.resolution,TJ.probesIntensity.value=FJ.intensity}t7.upload(f,$U(P0),TJ,I0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)t7.upload(f,$U(P0),TJ,I0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)$J.setValue(f,"center",d.center);if($J.setValue(f,"modelViewMatrix",d.modelViewMatrix),$J.setValue(f,"normalMatrix",d.normalMatrix),$J.setValue(f,"modelMatrix",d.matrixWorld),m.uniformsGroups!==void 0){let FJ=m.uniformsGroups;for(let AJ=0,E9=FJ.length;AJ<E9;AJ++){let WU=FJ[AJ];R0.update(WU,yJ),R0.bind(WU,yJ)}}return yJ}function IY(M,S){M.ambientLightColor.needsUpdate=S,M.sunLights.needsUpdate=S,M.sunLightShadows.needsUpdate=S,M.directionalLights.needsUpdate=S,M.directionalLightShadows.needsUpdate=S,M.pointLights.needsUpdate=S,M.pointLightShadows.needsUpdate=S,M.spotLights.needsUpdate=S,M.spotLightShadows.needsUpdate=S,M.rectAreaLights.needsUpdate=S,M.hemisphereLights.needsUpdate=S}function kY(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return s},this.getActiveMipmapLevel=function(){return r},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(M,S,n){let m=O0.get(M);if(m.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;O0.get(M.texture).__webglTexture=S,O0.get(M.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:n,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,S){let n=O0.get(M);n.__webglFramebuffer=S,n.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(M,S=0,n=0){h=M,s=S,r=n;let m=null,d=!1,D0=!1;if(M){let F0=O0.get(M);if(F0.__useDefaultFramebuffer!==void 0){a.bindFramebuffer(f.FRAMEBUFFER,F0.__webglFramebuffer),t.copy(M.viewport),z0.copy(M.scissor),X0=M.scissorTest,a.viewport(t),a.scissor(z0),a.setScissorTest(X0),Q0=-1;return}else if(F0.__webglFramebuffer===void 0)I0.setupRenderTarget(M);else if(F0.__hasExternalTextures)I0.rebindTextures(M,O0.get(M.texture).__webglTexture,O0.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let m0=M.depthTexture;if(F0.__boundDepthTexture!==m0){if(m0!==null&&O0.has(m0)&&(M.width!==m0.image.width||M.height!==m0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");I0.setupDepthRenderbuffer(M)}}let C0=M.texture;if(C0.isData3DTexture||C0.isDataArrayTexture||C0.isCompressedArrayTexture)D0=!0;let x0=O0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(x0[S]))m=x0[S][n];else m=x0[S];d=!0}else if(M.samples>0&&I0.useMultisampledRTT(M)===!1)m=O0.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(x0))m=x0[n];else m=x0;t.copy(M.viewport),z0.copy(M.scissor),X0=M.scissorTest}else t.copy(V0).multiplyScalar(K0).round(),z0.copy(E0).multiplyScalar(K0).round(),X0=i0;if(n!==0)m=u;if(a.bindFramebuffer(f.FRAMEBUFFER,m))a.drawBuffers(M,m);if(a.viewport(t),a.scissor(z0),a.setScissorTest(X0),d){let F0=O0.get(M.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_CUBE_MAP_POSITIVE_X+S,F0.__webglTexture,n)}else if(D0){let F0=S;for(let C0=0;C0<M.textures.length;C0++){let x0=O0.get(M.textures[C0]);f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0+C0,x0.__webglTexture,n,F0)}}else if(M!==null&&n!==0){let F0=O0.get(M.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,F0.__webglTexture,n)}Q0=-1};function UU(M){let S=O0.get(M);if(S.__readFormat!==M.format||S.__readType!==M.type)S.__readFormat=M.format,S.__readType=M.type,S.__formatReadable=zJ.textureFormatReadable(M.format),S.__typeReadable=zJ.textureTypeReadable(M.type);return S}if(this.readRenderTargetPixels=function(M,S,n,m,d,D0,w0,F0=0){if(!(M&&M.isWebGLRenderTarget)){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let C0=O0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&w0!==void 0)C0=C0[w0];if(Array.isArray(C0))C0=C0[0];if(C0){let x0=a.getBoundFramebuffer(f.READ_FRAMEBUFFER);a.bindFramebuffer(f.READ_FRAMEBUFFER,C0);try{let m0=M.textures[F0],e0=m0.format,j0=m0.type;if(M.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+F0);let a0=UU(m0);if(a0.__formatReadable===!1){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(a0.__typeReadable===!1){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(S>=0&&S<=M.width-m&&(n>=0&&n<=M.height-d))f.readPixels(S,n,m,d,U0.convert(e0),U0.convert(j0),D0)}finally{a.bindFramebuffer(f.READ_FRAMEBUFFER,x0)}}},this.readRenderTargetPixelsAsync=async function(M,S,n,m,d,D0,w0,F0=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let C0=O0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&w0!==void 0)C0=C0[w0];if(Array.isArray(C0))C0=C0[0];if(C0)if(S>=0&&S<=M.width-m&&(n>=0&&n<=M.height-d)){let x0=a.getBoundFramebuffer(f.READ_FRAMEBUFFER);a.bindFramebuffer(f.READ_FRAMEBUFFER,C0);let m0=M.textures[F0],e0=m0.format,j0=m0.type;if(M.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+F0);let a0=UU(m0);if(a0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(a0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let LJ=f.createBuffer();f.bindBuffer(f.PIXEL_PACK_BUFFER,LJ),f.bufferData(f.PIXEL_PACK_BUFFER,D0.byteLength,f.STREAM_READ),f.readPixels(S,n,m,d,U0.convert(e0),U0.convert(j0),0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(f.READ_FRAMEBUFFER,x0);let qJ=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),await GX(f,qJ,4),f.bindBuffer(f.PIXEL_PACK_BUFFER,LJ),f.getBufferSubData(f.PIXEL_PACK_BUFFER,0,D0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.deleteBuffer(LJ),f.deleteSync(qJ),D0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,S=null,n=0){let m=Math.pow(2,-n),d=Math.floor(M.image.width*m),D0=Math.floor(M.image.height*m),w0=S!==null?S.x:0,F0=S!==null?S.y:0;I0.setTexture2D(M,0),a.activeTexture(f.TEXTURE0),f.copyTexSubImage2D(f.TEXTURE_2D,n,0,0,w0,F0,d,D0),a.unbindTexture()},this.copyTextureToTexture=function(M,S,n=null,m=null,d=0,D0=0){let w0,F0,C0,x0,m0,e0,j0,a0,LJ,qJ=M.isCompressedTexture?M.mipmaps[D0]:M.image;if(n!==null)w0=n.max.x-n.min.x,F0=n.max.y-n.min.y,C0=n.isBox3?n.max.z-n.min.z:1,x0=n.min.x,m0=n.min.y,e0=n.isBox3?n.min.z:0;else{let $J=Math.pow(2,-d);if(w0=Math.floor(M.width*$J),F0=Math.floor(M.height*$J),M.isDataArrayTexture)C0=qJ.depth;else if(M.isData3DTexture)C0=Math.floor(qJ.depth*$J);else C0=1;x0=0,m0=0,e0=0}if(m!==null)j0=m.x,a0=m.y,LJ=m.z;else j0=0,a0=0,LJ=0;let GJ=U0.convert(S.format),bJ=U0.convert(S.type),P0;if(S.isData3DTexture)I0.setTexture3D(S,0),P0=f.TEXTURE_3D;else if(S.isDataArrayTexture||S.isCompressedArrayTexture)I0.setTexture2DArray(S,0),P0=f.TEXTURE_2D_ARRAY;else I0.setTexture2D(S,0),P0=f.TEXTURE_2D;a.activeTexture(f.TEXTURE0),a.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(f.UNPACK_ALIGNMENT,S.unpackAlignment);let mJ=a.getParameter(f.UNPACK_ROW_LENGTH),UJ=a.getParameter(f.UNPACK_IMAGE_HEIGHT),G8=a.getParameter(f.UNPACK_SKIP_PIXELS),yJ=a.getParameter(f.UNPACK_SKIP_ROWS),Q6=a.getParameter(f.UNPACK_SKIP_IMAGES);a.pixelStorei(f.UNPACK_ROW_LENGTH,qJ.width),a.pixelStorei(f.UNPACK_IMAGE_HEIGHT,qJ.height),a.pixelStorei(f.UNPACK_SKIP_PIXELS,x0),a.pixelStorei(f.UNPACK_SKIP_ROWS,m0),a.pixelStorei(f.UNPACK_SKIP_IMAGES,e0);let o9=M.isDataArrayTexture||M.isData3DTexture,H8=S.isDataArrayTexture||S.isData3DTexture;if(M.isDepthTexture){let $J=O0.get(M),TJ=O0.get(S),Y9=O0.get($J.__renderTarget),FJ=O0.get(TJ.__renderTarget);a.bindFramebuffer(f.READ_FRAMEBUFFER,Y9.__webglFramebuffer),a.bindFramebuffer(f.DRAW_FRAMEBUFFER,FJ.__webglFramebuffer);for(let AJ=0;AJ<C0;AJ++){if(o9)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,O0.get(M).__webglTexture,d,e0+AJ),f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,O0.get(S).__webglTexture,D0,LJ+AJ);f.blitFramebuffer(x0,m0,x0+w0,m0+F0,j0,a0,j0+w0,a0+F0,f.DEPTH_BUFFER_BIT,f.NEAREST)}a.bindFramebuffer(f.READ_FRAMEBUFFER,null),a.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(d!==0||M.isRenderTargetTexture||O0.has(M)){let $J=O0.get(M),TJ=O0.get(S);a.bindFramebuffer(f.READ_FRAMEBUFFER,b),a.bindFramebuffer(f.DRAW_FRAMEBUFFER,y);for(let Y9=0;Y9<C0;Y9++){if(o9)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,$J.__webglTexture,d,e0+Y9);else f.framebufferTexture2D(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,$J.__webglTexture,d);if(H8)f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,TJ.__webglTexture,D0,LJ+Y9);else f.framebufferTexture2D(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,TJ.__webglTexture,D0);if(d!==0)f.blitFramebuffer(x0,m0,x0+w0,m0+F0,j0,a0,j0+w0,a0+F0,f.COLOR_BUFFER_BIT,f.NEAREST);else if(H8)f.copyTexSubImage3D(P0,D0,j0,a0,LJ+Y9,x0,m0,w0,F0);else f.copyTexSubImage2D(P0,D0,j0,a0,x0,m0,w0,F0)}a.bindFramebuffer(f.READ_FRAMEBUFFER,null),a.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(H8)if(M.isDataTexture||M.isData3DTexture)f.texSubImage3D(P0,D0,j0,a0,LJ,w0,F0,C0,GJ,bJ,qJ.data);else if(S.isCompressedArrayTexture)f.compressedTexSubImage3D(P0,D0,j0,a0,LJ,qJ.width,qJ.height,C0,GJ,qJ.data);else f.texSubImage3D(P0,D0,j0,a0,LJ,w0,F0,C0,GJ,bJ,qJ);else if(M.isDataTexture)f.texSubImage2D(f.TEXTURE_2D,D0,j0,a0,w0,F0,GJ,bJ,qJ.data);else if(M.isCompressedTexture)f.compressedTexSubImage2D(f.TEXTURE_2D,D0,j0,a0,qJ.width,qJ.height,GJ,qJ.data);else f.texSubImage2D(f.TEXTURE_2D,D0,j0,a0,w0,F0,GJ,bJ,qJ);if(a.pixelStorei(f.UNPACK_ROW_LENGTH,mJ),a.pixelStorei(f.UNPACK_IMAGE_HEIGHT,UJ),a.pixelStorei(f.UNPACK_SKIP_PIXELS,G8),a.pixelStorei(f.UNPACK_SKIP_ROWS,yJ),a.pixelStorei(f.UNPACK_SKIP_IMAGES,Q6),D0===0&&S.generateMipmaps===!0&&S.mipmapsAutoUpdate===!0)f.generateMipmap(P0);a.unbindTexture()},this.initRenderTarget=function(M){if(O0.get(M).__webglFramebuffer===void 0)I0.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)I0.setTextureCube(M,0);else if(M.isData3DTexture)I0.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)I0.setTexture2DArray(M,0);else I0.setTexture2D(M,0);a.unbindTexture()},this.resetState=function(){s=0,r=0,h=null,a.reset(),G0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return m$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=JJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=JJ._getUnpackColorSpace()}}function dJ(J,Q=1){if(J.magFilter=gJ,J.minFilter=gJ,J.generateMipmaps=!1,J.colorSpace=GQ,Q>1)J.repeat.set(1/Q,1),J.offset.set(0,0);return J.needsUpdate=!0,J}var[fQ,F7]=_7.size,[XY,MZ]=_7.origin,zZ=1/_7.fps,d1=0.1,OJ=16,c1=4,LZ=-20,YY=-OJ/2,GY=LZ-OJ/2,n1=XY+YY,s1=MZ+GY,i1=(F7-(MZ+LZ))/F7,o1=0.07,HY=["#07060f","#1a1238","#32246a","#b04858","#2f86c9","#ffa765","#ffe684","#fff8e8"],RZ=HY.map((J)=>[parseInt(J.slice(1,3),16),parseInt(J.slice(3,5),16),parseInt(J.slice(5,7),16)]),a1=(J,Q)=>{let K=document.createElement("canvas");return K.width=J,K.height=Q,K},r1=(J)=>{for(let Q=0;Q<J.length;Q+=4){if(J[Q+3]===0)continue;let K=J[Q],$=J[Q+1],Z=J[Q+2],U=0,W=1/0;for(let H=0;H<RZ.length;H++){let[N,q,F]=RZ[H],D=K-N,L=$-q,O=Z-F,E=D*D+L*L+O*O;if(E<W)W=E,U=H}let[X,Y,G]=RZ[U];J[Q]=X,J[Q+1]=Y,J[Q+2]=G}},t1=(J,Q)=>{let{w:K,h:$,color:Z}=J;for(let U=0;U<OJ;U++){let W=s1+U;if(W<0||W>=$)continue;for(let X=0;X<OJ;X++){let Y=n1+X;if(Y<0||Y>=K)continue;let G=Q[U*OJ+X];if(G!==0)Z[W*K+Y]=G}}},WY=(J)=>{let{fx:Q,frame:K,imageData:$,ctx:Z,texture:U,actorPixels:W}=J;if(!Q)return;if(O6(K),Q.draw(K,"back"),W&&Q.t<o1)t1(K,W);Q.draw(K,"front"),GK(K,$.data,null,1),r1($.data),Z.putImageData($,0,0),U.needsUpdate=!0},e1=(J)=>{if(!J||typeof J!=="object")return!1;let Q=J;if(typeof Q.complete==="boolean"&&!Q.complete)return!1;if(typeof Q.naturalWidth==="number"&&Q.naturalWidth===0)return!1;if(typeof Q.width==="number"&&Q.width===0)return!1;return!0};function BZ(J,Q={}){let K=Math.max(1,Q.poolSize??6),$=Q.createCanvas??a1,Z=[];for(let D=0;D<K;D++){let L=$(fQ,F7),O=L.getContext("2d");if(!O)continue;let E=new LQ(L);dJ(E);let R=new Z9({map:E,transparent:!0,depthWrite:!1}),k=new F9(R);k.center.set(0.5,i1),k.visible=!1,J.add(k),Z.push({sprite:k,material:R,texture:E,ctx:O,imageData:O.createImageData(fQ,F7),frame:q6(fQ,F7,0,0),fx:null,actorPixels:null,accumulator:0,active:!1})}let U,W=null,X=[],Y=(D,L)=>{if(!e1(D))return null;if(D!==W)W=D,X=[];let O=Math.abs(Math.floor(L))%c1,E=X[O];if(E!==void 0)return E;if(U===void 0)U=$(OJ,OJ).getContext("2d");if(!U)return X[O]=null,null;U.clearRect(0,0,OJ,OJ),U.drawImage(D,O*OJ,0,OJ,OJ,0,0,OJ,OJ);let{data:R}=U.getImageData(0,0,OJ,OJ),k=new Uint8Array(OJ*OJ),C=new Uint32Array(OJ*OJ),I=!1;for(let V=0;V<k.length;V++){let B=V*4,w=R[B+3];if(w===0)continue;k[V]=1,C[V]=(w&255)<<24|(R[B+2]&255)<<16|(R[B+1]&255)<<8|R[B],I=!0}let _=I?{mask:{w:OJ,h:OJ,data:k},pixels:C,x:YY,y:GY,w:OJ,h:OJ,chest:[0,LZ]}:null;return X[O]=_,_},G=0;return{trigger:(D)=>{if(D.reducedMotion||Z.length===0)return!1;let L=Y(D.texture?.image,D.frame);if(!L)return!1;let O=Z[G];return G=(G+1)%Z.length,O.fx=B7(qK,{x:XY,y:MZ,palette:[...HY],seed:D.id|0||17,actor:L}),O.actorPixels=L.pixels,O.accumulator=0,O.active=!0,O.sprite.position.set(D.x,D.y,D.z),O.sprite.scale.set(D.scale*(fQ/OJ),D.scale*(F7/OJ),1),O.sprite.visible=!0,WY(O),!0},update:(D)=>{let L=Math.max(0,D)/1000;if(L===0)return;for(let O of Z){if(!O.active||!O.fx)continue;O.accumulator=Math.min(O.accumulator+L,d1);let E=!1;while(O.accumulator+0.000000001>=zZ)if(O.accumulator-=zZ,O.fx.update(zZ),E=!0,O.fx.done()){O.active=!1,O.fx=null,O.actorPixels=null,O.accumulator=0,O.sprite.visible=!1,E=!1;break}if(E)WY(O)}},clear:()=>{for(let D of Z)D.active=!1,D.fx=null,D.actorPixels=null,D.accumulator=0,D.sprite.visible=!1;G=0},dispose:()=>{for(let D of Z)J.remove(D.sprite),D.texture.dispose(),D.material.dispose();Z.length=0,X=[],W=null}}}function bQ(J,Q,K,$){if($||Q<=0||K===0)return 0;if(J<0||J>=Q)return 0;return Math.floor(J/30)%2===0?-K:K}var JO=3114697,QO=16775400,IZ=0.15,CZ=8*IZ,KO=4*IZ,yQ=IZ,$O=(J,Q,K)=>{let $=Q/CZ,Z=K/CZ;J.repeat.set($,Z),J.offset.set(0.5-$%1/2,0)},ZO=(J,Q,K)=>{let $=Q/CZ;J.repeat.set($,K?-1:1),J.offset.set(0.5-$%1/2,K?1:0)};function kZ(J,Q,K){let $=dJ(Q.load("./dist/assets/images/beam-tile.png"));$.wrapS=l9,$.wrapT=l9;let Z=dJ(Q.load("./dist/assets/images/gap-cap.png"));Z.wrapS=l9,Z.wrapT=l9;let U=new U9(1,1,1),W=new U9(1,1,1),X=new W9(1,1),Y=new sJ({color:JO}),G=new sJ({color:QO}),H=[Y,G],N=(O)=>{let E=new m9,R=$.clone();R.needsUpdate=!0;let k=new sJ({map:R}),C=new MJ(U,k);E.add(C);let I=new MJ(W,Y),_=new MJ(W,Y);E.add(I,_);let V=Z.clone();V.needsUpdate=!0;let B=new sJ({map:V}),w=new MJ(X,B);w.rotation.y=Math.PI,E.add(w);let v=new MJ(X,G);return v.rotation.x=O?Math.PI/2:-Math.PI/2,E.add(v),H.push(R,k,V,B),{group:E,body:C,bodyTex:R,leftRail:I,rightRail:_,cap:w,capTex:V,innerLip:v}},q=Array.from({length:K},()=>{let O=new m9;O.visible=!1;let E=N(!0),R=N(!1);return O.add(E.group,R.group),J.add(O),{root:O,upper:E,lower:R,lastWidth:-1,lastDepth:-1,lastGapBottom:-1,lastGapTop:-1}}),F=(O,E,R,k,C,I)=>{if(O.group.visible=C>0.01,!O.group.visible)return;O.group.position.set(0,I,0),O.body.scale.set(R,C,k),$O(O.bodyTex,R,C);let _=R/2-yQ/2;O.leftRail.position.set(-_,0,0),O.leftRail.scale.set(yQ,C,k+0.02),O.rightRail.position.set(_,0,0),O.rightRail.scale.set(yQ,C,k+0.02);let V=Math.max(0.01,R-yQ*2),B=Math.min(KO,C),w=E?-C/2+B/2:C/2-B/2;O.cap.position.set(0,w,-(k/2+0.015)),O.cap.scale.set(V,B,1),ZO(O.capTex,V,E);let v=E?-C/2-0.01:C/2+0.01;O.innerLip.position.set(0,v,0),O.innerLip.scale.set(V,k,1)};return{sync:(O,E,R)=>{for(let k=0;k<q.length;k++){let C=q[k],I=O[k];if(!I?.active){C.root.visible=!1;continue}if(C.root.visible=!0,C.root.position.set(0,0,I.z),C.lastWidth!==I.width||C.lastDepth!==I.depth||C.lastGapBottom!==I.gapBottom||C.lastGapTop!==I.gapTop){let _=Math.max(0,I.gapBottom-E),V=Math.max(0,R-I.gapTop);F(C.lower,!1,I.width,I.depth,_,E+_/2),F(C.upper,!0,I.width,I.depth,V,I.gapTop+V/2),C.lastWidth=I.width,C.lastDepth=I.depth,C.lastGapBottom=I.gapBottom,C.lastGapTop=I.gapTop}}},dispose:()=>{for(let O of q)J.remove(O.root);for(let O of H)O.dispose();$.dispose(),Z.dispose(),U.dispose(),W.dispose(),X.dispose()}}}var hQ=6,NY=50,AZ=70,UO=AZ+hQ*NY,WO=2;function _Z(J,Q,K=6){let $=dJ(Q.load("./dist/assets/images/debris-disintegrate.png"),hQ),Z=Array.from({length:Math.max(1,K)},()=>{let H=$.clone();H.needsUpdate=!0;let N=new Z9({map:H,transparent:!0,depthWrite:!1}),q=new F9(N);return q.visible=!1,J.add(q),{sprite:q,texture:H,material:N,elapsedMs:0,active:!1}}),U=0;return{trigger:(H,N,q,F,D)=>{if(D)return;let L=Z[U];U=(U+1)%Z.length,L.active=!0,L.elapsedMs=0;let O=F*WO;L.sprite.position.set(H,N,q),L.sprite.scale.set(O,O,1),L.sprite.visible=!1,L.texture.offset.x=0},update:(H)=>{for(let N of Z){if(!N.active)continue;if(N.elapsedMs+=H,N.elapsedMs<AZ){N.sprite.visible=!1;continue}if(N.elapsedMs>=UO){N.active=!1,N.sprite.visible=!1;continue}let q=Math.min(hQ-1,Math.floor((N.elapsedMs-AZ)/NY));N.texture.offset.x=q/hQ,N.sprite.visible=!0}},clear:()=>{for(let H of Z)H.active=!1,H.elapsedMs=0,H.sprite.visible=!1},dispose:()=>{for(let H of Z)J.remove(H.sprite),H.texture.dispose(),H.material.dispose();$.dispose()}}}var XO=70,wZ=4,YO=16775400;function PZ(J,Q,K=6){let $=new W9(1,1),Z=new d0(YO),U=Array.from({length:Math.max(1,K)},()=>{let N=new V9({uniforms:{uMap:{value:Q},uColor:{value:Z},uFrameOffset:{value:0},uFrameScale:{value:1/wZ}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1}),q=new MJ($,N);return q.rotation.y=Math.PI,q.visible=!1,J.add(q),{mesh:q,elapsedMs:0,active:!1}}),W=0;return{trigger:(N)=>{let q=U[W];W=(W+1)%U.length,q.active=!0,q.elapsedMs=0,q.mesh.visible=!0,q.mesh.position.set(N.x,N.y,N.z),q.mesh.scale.set(N.scale,N.scale,1);let F=N.reducedMotion?0:Math.abs(Math.floor(N.frame))%wZ;q.mesh.material.uniforms.uFrameOffset.value=F/wZ},update:(N)=>{for(let q of U){if(!q.active)continue;if(q.elapsedMs+=N,q.elapsedMs>=XO)q.active=!1,q.mesh.visible=!1}},clear:()=>{for(let N of U)N.active=!1,N.elapsedMs=0,N.mesh.visible=!1},dispose:()=>{for(let N of U)J.remove(N.mesh),N.mesh.material.dispose();$.dispose()}}}var TZ=4,GO=125,HO=3.6;function SZ(J,Q,K){let $=dJ(Q.load("./dist/assets/images/debris.png"),TZ),Z=new Z9({map:$,transparent:!0,depthWrite:!1}),U=Array.from({length:Math.max(0,K)},()=>{let Y=new F9(Z);return Y.visible=!1,J.add(Y),Y});return{baseTexture:$,sync:(Y,G,H)=>{let N=H?0:Math.floor(G/GO)%TZ;$.offset.x=N/TZ;for(let q=0;q<U.length;q++){let F=U[q],D=Y[q];if(!D?.active){F.visible=!1;continue}let L=D.radius*HO;F.visible=!0,F.position.set(D.x,D.y,D.z),F.scale.set(L,L,1)}},dispose:()=>{for(let Y of U)J.remove(Y);Z.dispose(),$.dispose()}}}function jZ(J=0.1){let Q=null;return{tick(K){if(Q===null)return Q=K,0;let $=(K-Q)/1000;return Q=K,Math.min(J,Math.max(0,$))},reset(){Q=null}}}var NO=16770692,qO=16775400;function vZ(J,Q){let K=new U9(0.24,0.24,1.1),$=new U9(0.12,0.12,0.85),Z=new sJ({color:NO}),U=new sJ({color:qO}),W=Array.from({length:Math.max(0,Q)},()=>{let G=new MJ(K,Z),H=new MJ($,U);return G.add(H),G.visible=!1,J.add(G),G});return{sync:(G)=>{for(let H=0;H<W.length;H++){let N=W[H],q=G[H];if(!q?.active){N.visible=!1;continue}N.visible=!0,N.position.set(q.x,q.y,q.z)}},dispose:()=>{for(let G of W)J.remove(G);K.dispose(),$.dispose(),Z.dispose(),U.dispose()}}}var fZ={panel:new d0(3286122),beam:new d0(3114697),text:new d0(16775400)},bZ=260,xQ=(J)=>{return J.value=J.value*1664525+1013904223>>>0,J.value/4294967296};function yZ(J){let Q=new Float32Array(bZ*3),K=new Float32Array(bZ*3),$={value:5350647};for(let X=0;X<bZ;X++){let Y=X*3;Q[Y]=(xQ($)-0.5)*140,Q[Y+1]=(xQ($)-0.4)*90,Q[Y+2]=65+xQ($)*45;let G=xQ($),H=G<0.7?fZ.panel:G<0.94?fZ.beam:fZ.text;K[Y]=H.r,K[Y+1]=H.g,K[Y+2]=H.b}let Z=new lJ;Z.setAttribute("position",new jJ(Q,3)),Z.setAttribute("color",new jJ(K,3));let U=new s7({size:Math.max(1,Math.round(J)),sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1}),W=new RQ(Z,U);return W.frustumCulled=!1,{points:W,setPixelSize:(X)=>{U.size=Math.max(1,Math.round(X))},dispose:()=>{Z.dispose(),U.dispose()}}}var OO={corridorWidth:10,corridorHeight:12,eventHorizonY:0,ceilingY:12,shipStartY:4.5,shipRadius:0.55,forwardSpeed:14,gravity:-24,boostVelocity:9.5,boostDurationMs:180,boostReducedDurationMs:100,eventHorizonDeathMs:280,crashDeathMs:600,reducedDeathMs:190,skipDeathFromMs:190,beamPoolSize:8,beamWidth:10,beamDepth:1.2,beamGapHeight:3,beamGapMargin:1.2,beamInitialSpawnDistance:56,beamSpawnDistance:70,beamSpawnIntervalMs:2500,beamClearOffsetZ:1.5,beamDespawnOffsetZ:16,beamClearScore:10,debrisPoolSize:12,debrisRadius:0.75,debrisVerticalMargin:1.4,debrisBeamClearanceZ:5,debrisInitialSpawnDistance:44,debrisSpawnDistance:72,debrisSpawnIntervalMs:1800,debrisDespawnOffsetZ:16,debrisDestroyScore:5,projectilePoolSize:8,projectileSpeed:65,projectileRadius:0.35,projectileMaxDistanceZ:90,fireCooldownMs:360},vJ=OO;var qY=460303,DO=3286122,FO=0.1,hZ=3,xZ=3,gZ=6,VO=4,EO=125,OY=vJ.debrisRadius*3.6,X8=2.4,DY=12*Math.PI/180,mZ=4,zO=28,FY=[0,0.006,0.026,0.064,0.124,0.214,0.35,0.565],RO=(J)=>{let Q=Math.max(0,Math.min(1,J));if(Q>=1)return 1;return FY[Math.floor(Q*FY.length)]},VY=(J)=>{return 1-(1-Math.max(0,Math.min(1,J)))**3},e7=(J,Q)=>Math.min(1,Math.floor(Math.max(0,Math.min(1,J))*Q)/Q),pZ=(J)=>Math.max(1,Math.ceil(J*0.05/16)),MO=(J,Q)=>{let K=[];for(let W=0;W<zO;W++){let X=(W-2)*mZ,Y=X+1.5;K.push(-J,Q,X,-J,Q,Y),K.push(J,Q,X,J,Q,Y)}let $=new lJ;$.setAttribute("position",new jJ(K,3));let Z=new n7({color:DO}),U=new zQ($,Z);return U.frustumCulled=!1,U};function uZ(J,Q,K){let $=new EZ({canvas:J,antialias:!1,powerPreference:"high-performance"});$.setClearColor(new d0(qY),1);let Z=new DQ;Z.background=new d0(qY);let U=new cJ(60,1,0.1,200),W=new kQ,X=dJ(W.load("./dist/assets/images/ship.png"),hZ),Y=dJ(W.load("./dist/assets/images/thruster-puff.png"),xZ),G=dJ(W.load("./dist/assets/images/black-hole-vortex.png"),gZ),H=dJ(W.load("./dist/assets/images/event-horizon-rim.png"));H.wrapS=l9;let N=vJ.corridorWidth*1.6;H.repeat.set(N/1.2,1);let q=new Z9({map:X,transparent:!0,depthWrite:!1}),F=new F9(q);F.scale.set(X8,X8,1),Z.add(F);let D=new Z9({map:Y,transparent:!0,depthWrite:!1}),L=new F9(D);L.position.set(0,-0.8125,-0.01),L.visible=!1,F.add(L);let O=new W9(18,9),E=new sJ({map:G,transparent:!0,depthWrite:!1}),R=new MJ(O,E);R.rotation.x=-Math.PI/2,R.position.set(0,vJ.eventHorizonY-0.12,2),Z.add(R);let k=new W9(N,0.45),C=new sJ({map:H,transparent:!0,depthWrite:!1}),I=new MJ(k,C);I.rotation.x=-Math.PI/2,I.position.set(0,vJ.eventHorizonY,0),Z.add(I);let _=MO(vJ.corridorWidth/2,vJ.eventHorizonY+0.02);Z.add(_);let V=yZ(pZ(Q.clientHeight||800));Z.add(V.points);let B=kZ(Z,W,vJ.beamPoolSize),w=SZ(Z,W,vJ.debrisPoolSize),v=vZ(Z,vJ.projectilePoolSize),j=PZ(Z,w.baseTexture),u=_Z(Z,W),b=new l,y=new Set,s=jZ(FO),r=null,h=null,Q0=null,c=null,t=K.getState().lastBeamClear,z0=K.getState().lastDebrisDestroyed,X0=K.getState().phase,T=0,x=0,p=0,J0=0,K0=0,Z0=0,y0=!1,V0=matchMedia("(prefers-reduced-motion: reduce)"),E0=V0.matches;K.setReducedMotion(E0);let i0=(a)=>{E0=a.matches,K.setReducedMotion(E0)};V0.addEventListener("change",i0);let f0=()=>{if(y0)return;let a=Math.max(1,Q.clientWidth),A0=Math.max(1,Q.clientHeight);U.aspect=a/A0,U.updateProjectionMatrix(),$.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),$.setSize(a,A0,!1),V.setPixelSize(pZ(A0))};window.addEventListener("resize",f0);let T0=(a)=>{a.preventDefault(),KJ()};J.addEventListener("webglcontextlost",T0),f0();let u0=(a)=>{let{ship:A0,deathElapsedMs:O0}=a;if(a.deathCause==="crash")X.offset.x=2/hZ;if(E0){F.position.set(A0.x,A0.y,A0.z),q.opacity=O0<70?1:1-e7((O0-70)/120,3);return}let I0=a.deathCause==="crash"?190:0,t0=a.deathCause==="crash"?290:160,A=I0+t0,z=120,g=vJ.eventHorizonY;if(O0<I0){F.position.set(A0.x,a.deathStartY,A0.z);return}if(O0<A){let H0=RO((O0-I0)/t0);F.position.set(A0.x,a.deathStartY+(g-a.deathStartY)*H0,A0.z),F.scale.set(X8*(1-0.5*H0),X8*(1+0.75*H0),1);return}let W0=e7((O0-A)/z,3);F.position.set(A0.x,g,A0.z),F.scale.set(X8*0.5*(1-W0),X8*1.75*(1-W0),1);let $0=(O0-A)/(z/2),Y0=$0<1?1+0.15*e7($0,2):1.15-0.15*e7($0-1,2);R.scale.set(Y0,Y0,1)},ZJ=(a)=>{if(L.visible=!0,E0){Y.offset.x=0,L.position.y=-0.8125;return}let A0=a<60?DY*VY(a/60):DY*(1-VY((a-60)/120));q.rotation=A0;let O0=Math.min(xZ-1,Math.floor(a/60));Y.offset.x=O0/xZ,L.position.y=-0.8125-0.25*e7(a/180,4)},DJ=(a)=>{let{phase:A0,ship:O0}=a;if(F.visible=A0!=="gameover",q.opacity=1,q.rotation=0,F.scale.set(X8,X8,1),L.visible=!1,R.scale.set(1,1,1),A0==="gameover")return;let I0=E0?0:Math.floor(Z0/250)%2;if(X.offset.x=I0/hZ,A0==="dying"){u0(a);return}if(F.position.set(O0.x,O0.y,O0.z),a.boostActive)ZJ(a.boostElapsedMs)},WJ=(a)=>{return 30*Math.tan(U.fov*Math.PI/360)/Math.max(1,a)*pZ(a)},NJ=(a)=>{let A0=K.getState(),{z:O0}=A0.ship,I0=A0.phase==="dying"&&A0.deathCause==="crash"?bQ(A0.deathElapsedMs-70,120,2,E0):0,t0=x>0?bQ(J0-p,x,T,E0):0,A=(I0+t0)*WJ(Q.clientHeight||800);U.position.set(0,12+A,O0-15),U.lookAt(0,5.2+A,O0+1),U.updateMatrixWorld();let z=E0?0:Math.floor(Z0/125)%gZ;G.offset.x=z/gZ,R.position.z=O0+2,I.position.z=O0,_.position.z=Math.floor(O0/mZ)*mZ,V.points.position.set(0,0,O0-15),B.sync(A0.beams,vJ.eventHorizonY,vJ.ceilingY),w.sync(A0.debris,Z0,E0),v.sync(A0.projectiles),DJ(A0);for(let g of y)g(A0,a);$.render(Z,U)},kJ=(a,A0,O0)=>{let I0=Math.max(1,Q.clientWidth),t0=Math.max(1,Q.clientHeight);return b.set(a,A0,O0).project(U),{x:(b.x*0.5+0.5)*I0,y:(-b.y*0.5+0.5)*t0}},BJ=(a,A0=120,O0=0)=>{if(E0||a===0||A0<=0)return;T=a,x=A0,p=Math.max(0,O0),J0=0},PJ=(a)=>{if(y0)return;if(K0=requestAnimationFrame(PJ),K.getState().paused){s.reset(),NJ(0);return}let A0=s.tick(a),O0=A0*1000;if(Z0+=O0,x>0){if(J0+=O0,J0>=p+x)x=0,p=0,T=0}j.update(O0),u.update(O0),K.step(A0);let I0=K.getState();if(X0!=="playing"&&I0.phase==="playing")j.clear(),u.clear(),z0=I0.lastDebrisDestroyed,t=I0.lastBeamClear;if(X0!=="dying"&&I0.phase==="dying"&&I0.deathCause)r?.(I0.deathCause);if(X0=I0.phase,NJ(A0),I0.lastBeamClear!==t){if(t=I0.lastBeamClear,I0.lastBeamClear&&h)h(I0.lastBeamClear,kJ(I0.ship.x,I0.ship.y,I0.ship.z))}if(I0.lastDebrisDestroyed!==z0){z0=I0.lastDebrisDestroyed;let t0=I0.lastDebrisDestroyed;if(t0){let A=E0?0:Math.floor(Z0/EO)%VO,z={id:t0.id,x:t0.x,y:t0.y,z:t0.z,frame:A,scale:OY,reducedMotion:E0,texture:w.baseTexture};if(!c||c(z)===!1)j.trigger(z);BJ(1,120,70),u.trigger(t0.x,t0.y,t0.z,OY,E0),Q0?.(t0,kJ(t0.x,t0.y,t0.z))}}},f=()=>{s.reset()},fJ=()=>{if(y0||K0!==0)return;s.reset(),K0=requestAnimationFrame(PJ)},KJ=()=>{if(K0!==0)cancelAnimationFrame(K0),K0=0};return{scene:Z,camera:U,start:fJ,stop:KJ,resetClock:f,resize:f0,dispose:()=>{y0=!0,KJ(),window.removeEventListener("resize",f0),V0.removeEventListener("change",i0),J.removeEventListener("webglcontextlost",T0),X.dispose(),Y.dispose(),G.dispose(),H.dispose(),q.dispose(),D.dispose(),O.dispose(),E.dispose(),k.dispose(),C.dispose(),_.geometry.dispose(),_.material.dispose(),B.dispose(),j.dispose(),u.dispose(),w.dispose(),v.dispose(),V.dispose(),$.dispose()},setOnDeath:(a)=>{r=a},setOnBeamClear:(a)=>{h=a},setOnDebrisDestroyed:(a)=>{Q0=a},setDebrisHitFlashHandler:(a)=>{c=a},triggerCameraShake:BJ,registerUpdater:(a)=>{return y.add(a),()=>{y.delete(a)}}}}var EY=400,LO=2.2,BO=200;function lZ(J,Q=vJ){let $=(Number.isNaN(J)?0:Math.min(EY,Math.max(0,J)))/EY,Z=1-(1-$)*(1-$),U=Q.forwardSpeed*24/14,W=Math.min(Q.beamGapHeight,Math.max(Q.beamGapHeight*2.5/3,Q.shipRadius*2*LO)),X=Math.min(Q.beamSpawnIntervalMs,Math.max(BO,Q.beamSpawnIntervalMs*1400/2500)),Y=Math.min(Q.debrisSpawnIntervalMs,Math.max(Q.fireCooldownMs,Q.debrisSpawnIntervalMs*900/1800));return{forwardSpeed:Q.forwardSpeed+(U-Q.forwardSpeed)*Z,beamGapHeight:Q.beamGapHeight+(W-Q.beamGapHeight)*Z,beamSpawnIntervalMs:Q.beamSpawnIntervalMs+(X-Q.beamSpawnIntervalMs)*Z,debrisSpawnIntervalMs:Q.debrisSpawnIntervalMs+(Y-Q.debrisSpawnIntervalMs)*Z}}function dZ(J){let Q=Math.max(0,Math.floor(J)),K=Array.from({length:Q},()=>({id:0,active:!1,z:0,width:0,depth:0,gapBottom:0,gapTop:0,cleared:!1})),$=1;return{items:K,acquire:(X,Y,G,H,N)=>{for(let q of K){if(q.active)continue;return q.id=$++,q.active=!0,q.z=X,q.width=Y,q.depth=G,q.gapBottom=H,q.gapTop=N,q.cleared=!1,q}return null},release:(X)=>{X.active=!1,X.cleared=!1},reset:()=>{for(let X of K)X.id=0,X.active=!1,X.z=0,X.cleared=!1;$=1}}}function cZ(J){let Q=Math.max(0,Math.floor(J)),K=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,radius:0})),$=1;return{items:K,acquire:(X,Y,G,H)=>{for(let N of K){if(N.active)continue;return N.id=$++,N.active=!0,N.x=X,N.y=Y,N.z=G,N.radius=H,N}return null},release:(X)=>{X.active=!1},reset:()=>{for(let X of K)X.id=0,X.active=!1,X.x=0,X.y=0,X.z=0,X.radius=0;$=1}}}function nZ(J){let Q=Math.max(0,Math.floor(J)),K=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,speed:0,radius:0})),$=1;return{items:K,acquire:(X,Y,G,H,N)=>{for(let q of K){if(q.active)continue;return q.id=$++,q.active=!0,q.x=X,q.y=Y,q.z=G,q.speed=H,q.radius=N,q}return null},release:(X)=>{X.active=!1},reset:()=>{for(let X of K)X.id=0,X.active=!1,X.x=0,X.y=0,X.z=0,X.speed=0,X.radius=0;$=1}}}var sZ=(J,Q,K,$,Z)=>({phase:"idle",paused:!1,ship:{x:0,y:J.shipStartY,z:0,vy:0},score:0,forwardSpeed:J.forwardSpeed,beams:K,debris:$,projectiles:Z,lastBeamClear:null,lastDebrisDestroyed:null,deathCause:null,deathStartY:J.shipStartY,deathElapsedMs:0,boostActive:!1,boostElapsedMs:0,reducedMotion:Q,elapsedMs:0});function iZ(J={},Q={}){let K={...vJ,...J},$=Q.rng??Math.random,Z=dZ(K.beamPoolSize),U=cZ(K.debrisPoolSize),W=nZ(K.projectilePoolSize),X=Q.reducedMotion??!1,Y=K.beamGapHeight,G=K.beamSpawnIntervalMs,H=0,N=K.debrisSpawnIntervalMs,q=0,F=0,D=sZ(K,X,Z.items,U.items,W.items),L=(T)=>{let x=T;for(let p=0;p<=Z.items.length;p++){let J0=!1;for(let K0 of Z.items){if(!K0.active)continue;let Z0=K0.depth/2+K.debrisRadius+K.debrisBeamClearanceZ;if(Math.abs(x-K0.z)<Z0)x=K0.z+Z0,J0=!0}if(!J0)return x}return null},O=(T)=>{if(U.items.length===0)return;let x=L(D.ship.z+T);if(x===null)return;let p=K.eventHorizonY+K.debrisVerticalMargin,J0=Math.max(p,K.ceilingY-K.debrisVerticalMargin),K0=Math.min(0.999999999,Math.max(0,$())),Z0=p+K0*(J0-p);U.acquire(0,Z0,x,K.debrisRadius)},E=(T)=>{let x=K.eventHorizonY+K.beamGapMargin,p=Math.max(x,K.ceilingY-K.beamGapMargin-Y),J0=Math.min(0.999999999,Math.max(0,$())),K0=x+J0*(p-x);Z.acquire(D.ship.z+T,K.beamWidth,K.beamDepth,K0,K0+Y)},R=()=>{let T=lZ(D.score,K);D.forwardSpeed=T.forwardSpeed,Y=T.beamGapHeight,G=T.beamSpawnIntervalMs,N=T.debrisSpawnIntervalMs},k=()=>{Z.reset(),U.reset(),W.reset(),H=0,q=0,F=0,D=sZ(K,X,Z.items,U.items,W.items),R()},C=()=>{Z.reset(),U.reset(),W.reset(),H=0,q=0,F=0,D=sZ(K,X,Z.items,U.items,W.items),R(),D.phase="playing",E(K.beamInitialSpawnDistance),O(K.debrisInitialSpawnDistance)},I=(T)=>{if(T){if(D.phase!=="playing"||D.paused)return!1;return D.paused=!0,!0}if(!D.paused)return!1;return D.paused=!1,!0},_=()=>{if(D.phase!=="playing"||D.paused)return!1;return D.ship.vy=K.boostVelocity,D.boostActive=!0,D.boostElapsedMs=0,!0},V=()=>{if(D.phase!=="playing"||D.paused)return!1;if(F>0.000001)return!1;let T=Math.max(K.projectileSpeed,D.forwardSpeed+1);if(!W.acquire(D.ship.x,D.ship.y,D.ship.z+K.shipRadius,T,K.projectileRadius))return!1;return F=K.fireCooldownMs,!0},B=(T)=>{X=T,D.reducedMotion=T},w=(T)=>{if(T.gapHeight!==void 0&&Number.isFinite(T.gapHeight)){let x=Math.max(K.shipRadius*2,K.ceilingY-K.eventHorizonY-K.beamGapMargin*2);Y=Math.min(x,Math.max(K.shipRadius*2,T.gapHeight))}if(T.spawnIntervalMs!==void 0&&Number.isFinite(T.spawnIntervalMs))G=Math.max(200,T.spawnIntervalMs)},v=(T)=>{if(T.spawnIntervalMs!==void 0&&Number.isFinite(T.spawnIntervalMs))N=Math.max(200,T.spawnIntervalMs)},j=()=>{if(D.phase!=="dying")return!1;if(D.deathElapsedMs+0.000001<K.skipDeathFromMs)return!1;return D.phase="gameover",!0},u=()=>{if(D.reducedMotion)return K.reducedDeathMs;return D.deathCause==="crash"?K.crashDeathMs:K.eventHorizonDeathMs},b=(T)=>{if(D.deathElapsedMs+=T,D.deathElapsedMs+0.000001>=u())D.phase="gameover"},y=(T,x,p)=>Math.min(K.ceilingY,T+x*p+0.5*K.gravity*p*p),s=(T)=>{let{ship:x}=D,p=x.y-K.eventHorizonY;if(x.y+x.vy*T+0.5*K.gravity*T*T>K.eventHorizonY+0.000000001)return null;let K0=x.vy*x.vy-2*K.gravity*p;return K.gravity<0&&K0>=0&&p>0?Math.min(T,Math.max(0,(-x.vy-Math.sqrt(K0))/K.gravity)):0},r=(T)=>{let{ship:x}=D,p=D.forwardSpeed,J0=K.shipRadius;if(p<=0)return null;let K0=null;for(let Z0 of Z.items){if(!Z0.active)continue;let y0=Z0.depth/2,V0=Math.max(0,(Z0.z-y0-J0-x.z)/p),E0=Math.min(T,(Z0.z+y0+J0-x.z)/p);if(V0>=E0)continue;let i0=Z0.gapBottom+J0,f0=Z0.gapTop-J0,T0=K.gravity<0?-x.vy/K.gravity:-1,u0=T0>V0&&T0<E0?[V0,T0,E0]:[V0,E0];for(let ZJ of u0){let DJ=y(x.y,x.vy,ZJ);if(DJ<i0-0.000000001||DJ>f0+0.000000001){if(K0===null||ZJ<K0)K0=ZJ;break}}}return K0},h=(T,x,p)=>{let J0=T.radius+x.radius;if(Math.abs(T.x-x.x)>J0+0.000000001)return null;if(Math.abs(T.y-x.y)>J0+0.000000001)return null;let K0=(x.z-J0-T.z)/T.speed;if((x.z+J0-T.z)/T.speed<-0.000000001||K0>p+0.000000001)return null;return Math.max(0,K0)},Q0=(T,x)=>{let p=null;for(let J0 of W.items){if(!J0.active)continue;let K0=h(J0,T,x);if(K0!==null&&(p===null||K0<p))p=K0}return p},c=(T)=>{let{ship:x}=D,p=D.forwardSpeed;if(p<=0)return null;let J0=null;for(let K0 of U.items){if(!K0.active)continue;let Z0=K.shipRadius+K0.radius;if(Math.abs(x.x-K0.x)>Z0+0.000000001)continue;let y0=Math.max(0,(K0.z-Z0-x.z)/p),V0=Math.min(T,(K0.z+Z0-x.z)/p);if(y0>V0+0.000000001)continue;let E0=K.gravity<0?-x.vy/K.gravity:-1,i0=E0>y0&&E0<V0?[y0,E0,V0]:[y0,V0],f0=null;for(let u0 of i0)if(Math.abs(y(x.y,x.vy,u0)-K0.y)<=Z0+0.000000001){f0=u0;break}if(f0===null)continue;let T0=Q0(K0,T);if(T0!==null&&T0<=f0+0.000000001)continue;if(J0===null||f0<J0)J0=f0}return J0},t=(T,x,p)=>{let{ship:J0}=D;for(let K0 of W.items){if(!K0.active)continue;let Z0=null,y0=1/0;for(let V0 of U.items){if(!V0.active)continue;let E0=h(K0,V0,T);if(E0!==null&&E0<=x+0.000000001&&E0<y0)y0=E0,Z0=V0}if(Z0){D.score+=K.debrisDestroyScore,R();let V0={id:Z0.id,x:Z0.x,y:Z0.y,z:Z0.z,score:D.score,elapsedMs:D.elapsedMs+y0*1000};U.release(Z0),W.release(K0),D.lastDebrisDestroyed=V0,Q.onDebrisDestroyed?.(V0);continue}if(p){if(K0.z+=K0.speed*T,K0.z>J0.z+K.projectileMaxDistanceZ)W.release(K0)}}},z0=(T,x,p)=>{let{ship:J0}=D,K0=Math.max(0,(p-x)*1000);if(J0.z+=D.forwardSpeed*x,J0.y=T==="eventHorizon"?K.eventHorizonY:Math.max(K.eventHorizonY,y(J0.y,J0.vy,x)),J0.vy=0,D.elapsedMs+=x*1000,D.boostActive=!1,D.phase="dying",D.deathCause=T,D.deathStartY=J0.y,D.deathElapsedMs=0,K0>0)b(K0)};return{getState:()=>D,isPaused:()=>D.paused,setPaused:I,start:C,reset:k,boost:_,fire:V,setReducedMotion:B,setBeamParams:w,setDebrisParams:v,skipDeath:j,step:(T)=>{if(!Number.isFinite(T)||T<=0||D.paused)return;let x=T*1000;if(D.phase==="dying"){b(x);return}if(D.phase!=="playing")return;let p=s(T),J0=r(T),K0=c(T),Z0=J0!==null&&K0!==null?Math.min(J0,K0):J0??K0;if(p!==null||Z0!==null){let T0=Z0!==null&&(p===null||Z0<=p),u0=T0?Z0:p;t(T,u0,!1),z0(T0?"crash":"eventHorizon",u0,T);return}let y0=D.forwardSpeed;t(T,T,!0);let{ship:V0}=D,E0=V0.y+V0.vy*T+0.5*K.gravity*T*T,i0=V0.vy+K.gravity*T,f0=V0.z+y0*T;if(E0>K.ceilingY)V0.y=K.ceilingY,V0.vy=Math.min(i0,0);else V0.y=E0,V0.vy=i0;V0.z=f0,D.elapsedMs+=x;for(let T0 of Z.items){if(!T0.active)continue;if(!T0.cleared&&T0.z+0.000000001<V0.z-K.beamClearOffsetZ){T0.cleared=!0,D.score+=K.beamClearScore,R();let u0={beamId:T0.id,z:T0.z,score:D.score,elapsedMs:D.elapsedMs};D.lastBeamClear=u0,Q.onBeamClear?.(u0)}if(T0.z<V0.z-K.beamDespawnOffsetZ)Z.release(T0)}for(let T0 of U.items)if(T0.active&&T0.z<V0.z-K.debrisDespawnOffsetZ)U.release(T0);F=Math.max(0,F-x),H+=x;while(H+0.000001>=G)H-=G,E(K.beamSpawnDistance);q+=x;while(q+0.000001>=N)q-=N,O(K.debrisSpawnDistance);if(D.boostActive){D.boostElapsedMs+=x;let T0=D.reducedMotion?K.boostReducedDurationMs:K.boostDurationMs;if(D.boostElapsedMs>=T0)D.boostActive=!1}}}}var CO=(J)=>!J.repeat&&(J.key==="ArrowUp"||J.key==="w"||J.key==="W"),zY=CO;var IO=(J)=>!J.repeat&&(J.key===" "||J.key==="f"||J.key==="F"),RY=IO;var MY="button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay, .pauseOverlay, .fireBtn3d",kO="input, textarea, select, [contenteditable='true']",AO=(J)=>j9().then((Q)=>Q?.savePersonalBest(J)).catch((Q)=>console.warn("Cloud sync failed; scores stay on this device.",Q));function aZ(){let J=b0("#startGameBtn"),Q=b0("#overlay"),K=b0("#toggleMusic"),$=b0("#musicLabel"),Z=b0("#toggleSettings"),U=b0("#resetScores"),W=b0("#cScore"),X=b0(".gameContainer"),Y=document.createElement("canvas");Y.className="game3dCanvas",Y.setAttribute("aria-hidden","true"),X.appendChild(Y);let G=document.createElement("div");G.className="clearStrip3d",G.setAttribute("aria-hidden","true"),X.appendChild(G);let H=document.createElement("span");H.className="scorePop3d",H.setAttribute("aria-hidden","true"),H.textContent="+10",X.appendChild(H);let N=$K(X,H),q=ZK(X),F=document.createElement("button");F.type="button",F.className="btn btnPrimary fireBtn3d hidden",F.setAttribute("aria-label","Fire"),F.textContent="Fire",(X.parentElement??document.body).appendChild(F);let D=new T8("./dist/assets/audio/bgMusic.ogg"),L=new T8("./dist/assets/audio/hit.mp3"),O=new T8("./dist/assets/audio/fire.wav"),E=new $6,R=iZ(),k=uZ(Y,X,R),C=BZ(k.scene),I=(localStorage.getItem(oZ)||"false")==="true",_=()=>{K.setAttribute("aria-pressed",`${I}`),$.textContent=I?"Music on":"Music off"},V=()=>{I=!I,_(),localStorage.setItem(oZ,I.toString())},B=()=>{if(I)D.loopOn(),D.play()},w=()=>Z.getAttribute("aria-expanded")==="true",v=()=>!Q.classList.contains("hidden")||w()||b.isPaused(),j=()=>{F.classList.toggle("hidden",v()||R.getState().phase!=="playing")},u,b=UK({simulation:R,isSettingsOpen:w,isMusicOn:()=>I,pauseAudio:()=>{D.stop()},resumeAudio:B,resetFrameClock:()=>{k.resetClock()},onPauseChange:(p)=>{if(p)u.show();else u.hide();j()}});u=WK(X.parentElement??document.body,()=>{b.resume()});let y=()=>{if(v()||!R.fire())return!1;if(I)O.sound.currentTime=0,O.play();return!0},s=()=>{W.textContent="0",N.clear(),q.clear(),C.clear(),X.classList.remove("isSwallowed","isCrashing","isSwallowing"),R.start(),b.reset(),Q.classList.add("hidden"),J.blur(),j(),B()},r=()=>{if(R.getState().phase==="dying"&&!R.skipDeath())R.step(1);Q.classList.add("isGameOver"),Q.classList.remove("hidden"),j(),uQ(b0(".screen")),J.focus(),sQ().catch((p)=>console.warn("Sign-in hint unavailable.",p))},h=(p)=>{if(N.clear(),q.clear(),j(),I)D.stop(),L.play();let J0=R.getState().score;mQ(X,p,()=>{try{oQ(E,J0)}catch(Z0){console.warn("Could not persist score locally.",Z0)}z7(AO(J0))},r)},Q0=(p)=>{if(p.key==="Escape"&&w()){Z6(),j();return}if(b.isPaused()){if(p.key==="Escape"&&!p.repeat)p.preventDefault(),b.resume();return}if(v())return;if(p.target instanceof Element&&p.target.closest(kO))return;if(RY(p)){if(p.key===" ")p.preventDefault();if(y()&&p.key!==" ")p.preventDefault();return}if(zY(p)&&R.boost())p.preventDefault()},c=()=>{if(document.hidden)b.pause()},t=()=>{b.pause()},z0=(p)=>{if(v())return;if(p.target instanceof Element&&p.target.closest(MY))return;p.preventDefault()},X0=(p)=>{if(v())return;if(p.target instanceof Element&&p.target.closest(MY))return;if(p.pointerType==="mouse"&&p.button===2){p.preventDefault(),y();return}if(p.pointerType==="mouse"&&p.button!==0)return;R.boost()},T=(p)=>{p.stopPropagation(),p.preventDefault(),y()},x=(p)=>{if(p.stopPropagation(),p.detail===0)y()};k.setOnDeath(h),k.setOnBeamClear((p,J0)=>{W.textContent=`${p.score}`,N.trigger(J0.x,J0.y,R.getState().reducedMotion)}),k.setOnDebrisDestroyed((p,J0)=>{W.textContent=`${p.score}`,q.trigger(J0.x,J0.y,R.getState().reducedMotion)}),k.setDebrisHitFlashHandler(C.trigger),k.registerUpdater((p,J0)=>{C.update(J0*1000)}),_(),E.updateLeaderboard(),J.addEventListener("click",s),K.addEventListener("click",V),U.addEventListener("click",()=>{E.resetLeaderBoard()}),Z.addEventListener("click",()=>{Z6(),j()}),F.addEventListener("pointerdown",T),F.addEventListener("click",x),X.addEventListener("contextmenu",z0),document.addEventListener("keydown",Q0),document.addEventListener("pointerdown",X0),document.addEventListener("visibilitychange",c),window.addEventListener("blur",t),k.start(),QK().catch((p)=>console.warn("Sign-in unavailable.",p))}document.addEventListener("DOMContentLoaded",()=>{aZ()});
