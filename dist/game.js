import{a as Q5,b as zY,c as cQ,d as hZ,e as gQ,i as tZ,k as aZ,l as oQ,m as rZ}from"./chunks/app-ewg6qwz0.js";var OY={crash:600,eventHorizon:280};function yQ(J,Q,$,K){let Z=Q==="crash"?"isCrashing":"isSwallowing",W=()=>{clearTimeout(G),clearTimeout(Y),document.removeEventListener("keydown",U),J.classList.remove(Z),J.classList.add("isSwallowed"),K()},U=(N)=>{if(N.key==="Escape")W()},X=matchMedia("(prefers-reduced-motion: reduce)").matches,Y=setTimeout(W,X?190:OY[Q]),G=setTimeout(()=>document.addEventListener("keydown",U),190);J.classList.add(Z),$()}var DY=(J)=>[" ","ArrowUp","w","W","f","F","Enter"].includes(J.key),E6,Q7,FY=(J)=>{if("key"in J&&!DY(J))return;if(J.type.endsWith("down")&&!J.repeat)Q7=J.timeStamp-E6<400;E6=J.timeStamp},VY=(J)=>{if(!Q7||J.timeStamp-E6>=400)return;E6=J.timeStamp,J.stopImmediatePropagation()},EY=(J)=>{if(Q7)J.preventDefault()};function hQ(J){E6=performance.now(),Q7=!0;for(let Q of["keydown","keyup","pointerdown","pointerup"])document.addEventListener(Q,FY,!0);J.addEventListener("mousedown",EY),J.addEventListener("click",VY,!0)}var k8={apiKey:"AIzaSyBabmYyDxfj308dAPS9x39u9TltKPzrW4w",authDomain:"space-runner-6017e.firebaseapp.com",projectId:"space-runner-6017e",appId:"1:956634800492:web:306c106b52446438f1d349",appCheckSiteKey:""};var xQ;function P9(J=k8){return xQ??=J.projectId?import("./chunks/connect-cloud-7vksee8s.js").then((Q)=>Q.default(J)).catch((Q)=>{throw xQ=void 0,Q}):Promise.resolve(null),xQ}function pQ(){if(localStorage.getItem(gQ))return!1;return localStorage.setItem(gQ,"true"),!0}var g0=(J)=>{let Q=document.querySelectorAll(J);if(!Q)throw Error(`Element with selector '${J}' is not found`);return Q.length===1?Q[0]:Q},oZ=(J)=>{let Q=new Date(J);return Number.isNaN(Q.getTime())?"A few days ago!":Q.toLocaleDateString()},mQ=(J)=>{return J.sort((Q,$)=>{let K=Object.values(Q)[0];return Object.values($)[0]-K})};async function uQ(J=P9){let Q=await J(),$=Q?.auth.currentUser?.isAnonymous===!1;if(!Q||$||g0("#overlay").classList.contains("hidden"))return;if(pQ())g0("#signInHint").classList.remove("hidden")}function lQ(J,Q){let $=g0("#bestLine"),K=g0("#startGameBtn"),Z=J>Q;g0("#startInfo").classList.add("hidden"),g0("#gameOverInfo").classList.remove("hidden"),g0("#lastScore").textContent=`${J}`,$.classList.toggle("isNewBest",Z),$.textContent=Z?"New Best":`Best ${Q}`,K.textContent="Play Again",K.setAttribute("aria-describedby","gameOverInfo")}function dQ(J,Q){lQ(Q,J.best),J.save(Q)}class $7{topScores;lowestScore;constructor(){this.topScores=[],this.lowestScore=0}get best(){return this.topScores.length?Object.values(this.topScores[0])[0]:0}updateLeaderboard(){let J=g0("#tScore"),Q=g0("#leaderboard"),$=this.topScores?.length?this.topScores:aZ();if($.length){this.topScores=mQ($),this.lowestScore=Object.values(this.topScores[this.topScores.length-1])[0];let K=this.topScores.reduce((Z,W)=>{let U=Number(Object.keys(W)[0]),X=Object.values(W)[0],Y=oZ(U);return Z=`${Z}<li class="lbScore"><span>${X}</span><span class="lbDate">${Y}</span></li>`,Z},"");Q.innerHTML=K}else Q.innerHTML="",this.lowestScore=0;J.textContent=`${this.best}`}resetLeaderBoard(){localStorage.removeItem(cQ),this.topScores=[],setTimeout(()=>{this.updateLeaderboard()},100)}save(J){if(rZ.keep(J),!Number.isNaN(J)&&(this.topScores.length<5||J>this.lowestScore&&this.lowestScore!==0)&&J!==0){let Q={[`${Date.now()}`]:J};this.topScores.push(Q);let $=mQ(this.topScores);this.topScores=$.slice(0,5),localStorage.setItem(cQ,JSON.stringify(this.topScores)),this.updateLeaderboard()}}}var nQ=0,LY=async()=>(await P9()).fetchLeaderboard();async function z6(J,Q=k8.projectId?LY:null,$=8000){if(!Q)return;let K=++nQ,Z=g0("#globalScores"),W=g0("#globalStatus");g0("#globalBoard").classList.remove("hidden"),g0("#boards").tabIndex=0,Z.replaceChildren(),W.textContent="Loading...";try{let U=await tZ(J.catch(()=>{}).then(Q),$);if(K!==nQ)return;Z.replaceChildren(...U.map(({score:X})=>{let Y=document.createElement("li");return Y.textContent=`${X}`,Y})),W.textContent=U.length?"":"No global scores yet."}catch(U){if(K!==nQ)return;console.warn("Global Leaderboard unavailable.",U),W.textContent="Global scores unavailable."}}var RY={"auth/wrong-password":"Wrong password. Nothing was deleted.","auth/invalid-credential":"Wrong password. Nothing was deleted.","auth/user-mismatch":"That is a different Google account. Nothing was deleted.","auth/popup-closed-by-user":"Cancelled. Nothing was deleted.","auth/cancelled-popup-request":"Cancelled. Nothing was deleted.","auth/popup-blocked":"Allow popups for this site and try again. Nothing was deleted.","auth/too-many-requests":"Too many tries. Wait a while. Nothing was deleted.","auth/network-request-failed":"No connection. Nothing was deleted.","cloud/account-kept":"Your data is deleted, your account is not. Delete again to finish.","cloud/timeout":"The cloud is not answering. Delete again to make sure."};function iQ(J){let Q=J?.code??"";return RY[Q]??"Deletion failed. Try again later."}var MY={"auth/wrong-password":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/invalid-credential":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/user-not-found":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/email-already-in-use":"That email already has a Player. Use the sign-in method you used before.","auth/credential-already-in-use":"That email already has a Player. Use the sign-in method you used before.","auth/account-exists-with-different-credential":"That email already has a Player. Use the sign-in method you used before.","auth/popup-closed-by-user":"Sign-in cancelled.","auth/cancelled-popup-request":"Sign-in cancelled.","auth/popup-blocked":"Popup blocked. Allow popups for this site and try again.","auth/invalid-email":"That email address is not valid.","auth/weak-password":"Password needs at least 8 characters.","auth/password-does-not-meet-requirements":"Password is too weak.","auth/network-request-failed":"No connection. Try again when online.","cloud/timeout":"The cloud is not answering. Try again later."};function sQ(J){let Q=J?.code??"";return`${MY[Q]??"Sign-in failed. Try again later."} Your Scores are still on this device.`}async function aQ(J=k8.projectId?P9:null){if(!J)return;let Q=g0("#profileChip"),$=g0("#profileBest"),K=g0("#signInOptions"),Z=g0("#profileStatus"),W=g0("#googleSignIn"),U=g0("#emailSignIn"),X=g0("#signInEmail"),Y=g0("#signInPassword"),G=g0("#emailSubmit"),N=g0("#signInHint"),H=g0("#toggleSettings"),q=g0("#forgotPassword"),O=g0("#playerOptions"),E=g0("#verifyEmail"),z=g0("#checkVerified"),F=g0("#resendVerification"),D=g0("#signOut"),R=g0("#deleteAccount"),C=g0("#deleteForm"),I=g0("#deletePasswordField"),_=g0("#deletePassword"),k=g0("#confirmDelete"),V=g0("#cancelDelete"),B=[W,G,q,z,F,D,R,k],w,v,j=!1,p=!1,f=0,b=(G0)=>{if(!G0)return p?"Guest, offline":"Guest, connecting...";if(G0.isAnonymous)return"Guest";return`Player: ${G0.email??G0.providerData[0]?.email??"signed in"}`},d=()=>{C.classList.add("hidden"),R.classList.remove("hidden"),C.reset()},a=()=>{let G0=w?.auth.currentUser,i=G0?.isAnonymous===!1;Q.textContent=b(G0),$.textContent=i?`Personal Best: ${v??"-"}`:"",K.classList.toggle("hidden",i),O.classList.toggle("hidden",!i),E.classList.toggle("hidden",!i||G0.emailVerified);for(let $0 of B)$0.disabled=j||!G0;if(i)N.classList.add("hidden");else d()},y=async(G0="")=>{if(j)return!1;let i=++f;p=!1,a();let $0=!1;try{if(!w){let A0=await J();if(!w)w=A0,w.watchUser(a)}let N0=await w.savePersonalBest(0);if(i!==f)return!1;v=N0,Z.textContent=G0,$0=!0}catch(N0){if(i!==f)return!1;console.warn("Cloud sync failed; scores stay on this device.",N0),p=!0;let A0=N0.code==="permission-denied"&&w?.auth.currentUser?.isAnonymous===!1;Z.textContent=A0?"The cloud refused to save. If you were deleting this account, press Delete account.":"Cannot reach the cloud. Reopen Settings to try again."}return a(),$0},t=()=>{if(!g0("#globalBoard").classList.contains("hidden"))z6(Promise.resolve())},c=async(G0,i,$0,N0)=>{j=!0,f++,p=!1,Z.textContent=i;let A0="",E0=!1;try{let x=$0();a(),A0=await x,E0=!0}catch(x){console.warn("Account action did not complete.",x),A0=N0(x)}if(j=!1,Z.textContent=A0,a(),!E0)G0.focus();return Z.scrollIntoView({block:"nearest"}),E0},r=async(G0,i)=>{if(v=void 0,await c(G0,"Signing in...",async()=>{return v=await i(),U.reset(),w.auth.currentUser?.emailVerified?"Signed in.":"Signed in. Verify your email to make your Score public."},($0)=>w?.auth.currentUser?.isAnonymous===!1?"Signed in. Your Personal Best will sync after your next Run.":sQ($0)),w?.auth.currentUser?.isAnonymous===!1)t()},M0=async(G0,i,$0,N0,A0)=>{if(!await c(G0,i,async()=>{return await $0(),v=void 0,U.reset(),N0},A0))return;t(),await y(N0)};W.addEventListener("click",()=>{r(W,()=>w.upgradeWithGoogle(oQ()))}),U.addEventListener("submit",(G0)=>{G0.preventDefault(),r(G,()=>w.upgradeWithEmail(X.value,Y.value,oQ()))}),q.addEventListener("click",()=>{if(!X.reportValidity())return;c(q,"Sending...",async()=>{return await w.requestPasswordReset(X.value),"If that email has a password account, a reset link is on its way."},()=>"Could not send the reset email. Try again later.")}),F.addEventListener("click",()=>{c(F,"Sending...",async()=>{return await w.resendVerification(),"Verification email sent. Check your inbox."},()=>"Could not send the email. Wait a while and try again.")}),z.addEventListener("click",async()=>{if(Z.textContent="Checking...",!await y())return;if(!w.auth.currentUser?.emailVerified){Z.textContent="Not verified yet. Open the link in the email, then check again.";return}Z.textContent="Email verified. Your best Score is public from now on.",t()}),D.addEventListener("click",()=>{M0(D,"Signing out...",()=>w.signOutPlayer(),"Signed out. You are a Guest now.",()=>"Could not sign out. Try again.")}),R.addEventListener("click",()=>{let G0=w.auth.currentUser.providerData.some((i)=>i.providerId==="password");I.classList.toggle("hidden",!G0),_.required=G0,R.classList.add("hidden"),C.classList.remove("hidden"),(G0?_:k).focus()}),V.addEventListener("click",()=>{d(),R.focus()}),C.addEventListener("submit",(G0)=>{G0.preventDefault(),M0(k,"Deleting...",()=>w.deletePlayer(_.value),"Your account and data are deleted. You are a Guest now.",iQ)}),H.addEventListener("click",()=>{if(H.getAttribute("aria-expanded")!=="true")y()},{capture:!0}),window.addEventListener("online",()=>y()),g0("#openSignIn").addEventListener("click",(G0)=>{if(G0.stopPropagation(),N.classList.add("hidden"),H.getAttribute("aria-expanded")!=="true")H.click();W.focus()});for(let G0 of["#dismissSignInHint","#startGameBtn"])g0(G0).addEventListener("click",()=>N.classList.add("hidden"));g0("#profile").classList.remove("hidden"),await y()}class A8{sound;constructor(J){let Q=document.createElement("audio");Q.src=J,Q.setAttribute("preload","auto"),this.sound=Q,document.body.appendChild(this.sound)}play(){this.sound.play().catch((J)=>{if(J.name!=="AbortError")console.warn("Audio playback failed",this.sound.src,J)})}stop(){this.sound.pause()}loopOn(){this.sound.loop=!0}}var BY=120,eZ;function K7(){let J=g0("#settingsModal"),Q=g0("#toggleSettings"),$=Q.getAttribute("aria-expanded")!=="true";if(clearTimeout(eZ),J.classList.toggle("isClosing",!$),Q.setAttribute("aria-expanded",`${$}`),$)J.classList.remove("hidden"),J.focus();else Q.focus(),eZ=setTimeout(()=>{J.classList.add("hidden"),J.classList.remove("isClosing")},BY)}function Z7(J,Q){J.classList.remove(Q),J.offsetWidth,J.classList.add(Q)}var JW=120,rQ=480;function tQ(J,Q){let $=null,K=0,Z=0,W=null,U=0,X=0,Y=null,G=!1,N=(z)=>{K=z,Z=Date.now(),$=setTimeout(()=>{J.classList.remove("isCleared3d"),$=null,K=0},z)},H=(z)=>{U=z,X=Date.now(),W=setTimeout(()=>{Y?.cancel(),Y=null,W=null,U=0},z)},q=()=>{if($!==null)clearTimeout($),$=null;if(W!==null)clearTimeout(W),W=null;K=0,U=0,J.classList.remove("isCleared3d"),Y?.cancel(),Y=null};return{trigger:(z,F,D)=>{q();let R=Math.round(z),C=Math.round(F);if(!D)if(G)K=JW;else Z7(J,"isCleared3d"),N(JW);if(typeof Q.animate==="function"){let I=D?[{transform:`translate(${R}px, ${C}px)`,opacity:1},{transform:`translate(${R}px, ${C}px)`,opacity:1}]:[{transform:`translate(${R}px, ${C}px)`,opacity:1,offset:0},{transform:`translate(${R}px, ${C-16}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${R}px, ${C-24}px)`,opacity:0,offset:1}];if(Y=Q.animate(I,{duration:rQ,easing:D?"steps(1)":"steps(8)",fill:"none"}),G)Y.pause?.(),U=rQ;else H(rQ)}},setPaused:(z)=>{if(G===z)return;if(G=z,G){if($!==null)clearTimeout($),$=null,K=Math.max(0,K-(Date.now()-Z)),J.classList.remove("isCleared3d");if(W!==null)clearTimeout(W),W=null,U=Math.max(0,U-(Date.now()-X));Y?.pause?.();return}if(K>0)Z7(J,"isCleared3d"),N(K);if(U>0&&Y)Y.play?.(),H(U)},clear:q}}function eQ(J,Q=6){let $=Array.from({length:Math.max(1,Q)},()=>{let O=document.createElement("span");return O.className="scorePop3d scorePopDebris3d",O.setAttribute("aria-hidden","true"),J.appendChild(O),{el:O,delayTimer:null,endTimer:null,remainingMs:0,startedAt:0,pending:null,animation:null}}),K=0,Z=!1,W=(O)=>{if(O.delayTimer!==null)clearTimeout(O.delayTimer),O.delayTimer=null;if(O.endTimer!==null)clearTimeout(O.endTimer),O.endTimer=null;O.remainingMs=0,O.pending=null,O.animation?.cancel(),O.animation=null},U=(O,E)=>{O.remainingMs=E,O.startedAt=Date.now(),O.endTimer=setTimeout(()=>{O.animation?.cancel(),O.animation=null,O.endTimer=null,O.remainingMs=0},E)},X=(O)=>{let E=O.pending;if(O.pending=null,!E||typeof O.el.animate!=="function"){O.remainingMs=0;return}let{x:z,y:F,reducedMotion:D}=E,R=D?[{transform:`translate(${z}px, ${F}px)`,opacity:1},{transform:`translate(${z}px, ${F}px)`,opacity:1}]:[{transform:`translate(${z}px, ${F}px)`,opacity:1,offset:0},{transform:`translate(${z}px, ${F-11}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${z}px, ${F-16}px)`,opacity:0,offset:1}];O.animation=O.el.animate(R,{duration:400,easing:D?"steps(1)":"steps(8)",fill:"none"}),U(O,400)},Y=(O,E)=>{O.remainingMs=E,O.startedAt=Date.now(),O.delayTimer=setTimeout(()=>{O.delayTimer=null,X(O)},E)},G=()=>{for(let O of $)W(O)};return{trigger:(O,E,z,F)=>{let D=$[K];if(K=(K+1)%$.length,W(D),D.el.textContent=`+${F}`,D.pending={x:Math.round(O),y:Math.round(E),reducedMotion:z},Z){D.remainingMs=70;return}Y(D,70)},setPaused:(O)=>{if(Z===O)return;Z=O;for(let E of $){if(Z){if(E.delayTimer!==null)clearTimeout(E.delayTimer),E.delayTimer=null,E.remainingMs=Math.max(0,E.remainingMs-(Date.now()-E.startedAt));if(E.endTimer!==null)clearTimeout(E.endTimer),E.endTimer=null,E.remainingMs=Math.max(0,E.remainingMs-(Date.now()-E.startedAt));E.animation?.pause?.();continue}if(E.pending&&E.remainingMs>0)Y(E,E.remainingMs);else if(E.animation&&E.remainingMs>0)E.animation.play?.(),U(E,E.remainingMs)}},clear:G,dispose:()=>{G();for(let O of $)O.el.remove()}}}function J$(J){let{simulation:Q,isSettingsOpen:$,isMusicOn:K,pauseAudio:Z,resumeAudio:W,resetFrameClock:U,onPauseChange:X}=J;return{isPaused:()=>Q.isPaused(),pause:()=>{if($()||!Q.setPaused(!0))return!1;return Z(),X?.(!0),!0},resume:()=>{if(!Q.setPaused(!1))return!1;if(U(),K())W();return X?.(!1),!0},reset:()=>{let H=Q.setPaused(!1);if(U(),H)X?.(!1)}}}function Q$(J,Q){let $=document.createElement("section");$.className="pauseOverlay hidden",$.setAttribute("role","dialog"),$.setAttribute("aria-modal","true"),$.setAttribute("aria-label","Game paused");let K=document.createElement("div");K.className="pauseCard";let Z=document.createElement("h2");Z.className="pauseTitle",Z.textContent="Paused";let W=document.createElement("button");W.type="button",W.className="btn btnPrimary pauseResumeBtn",W.textContent="Resume",K.append(Z,W),$.appendChild(K),J.appendChild($),W.addEventListener("click",Q);let U=(X)=>{if($.classList.contains("hidden")||X.key!=="Tab")return;X.preventDefault(),W.focus({preventScroll:!0})};return{show:()=>{$.classList.remove("hidden"),document.addEventListener("keydown",U),W.focus({preventScroll:!0})},hide:()=>{document.removeEventListener("keydown",U),W.blur(),$.classList.add("hidden")},dispose:()=>{document.removeEventListener("keydown",U),W.removeEventListener("click",Q),$.remove()}}}var W7=Math.PI*2,tJ=(J,Q=0,$=1)=>J<Q?Q:J>$?$:J;var QW={linear:(J)=>J,inQuad:(J)=>J*J,outQuad:(J)=>1-(1-J)*(1-J),inOutQuad:(J)=>J<0.5?2*J*J:1-Math.pow(-2*J+2,2)/2,inCubic:(J)=>J*J*J,outCubic:(J)=>1-Math.pow(1-J,3),inOutCubic:(J)=>J<0.5?4*J*J*J:1-Math.pow(-2*J+2,3)/2,inQuart:(J)=>J*J*J*J,outQuart:(J)=>1-Math.pow(1-J,4),inExpo:(J)=>J<=0?0:Math.pow(2,10*J-10),outExpo:(J)=>J>=1?1:1-Math.pow(2,-10*J),inSine:(J)=>1-Math.cos(J*Math.PI/2),outSine:(J)=>Math.sin(J*Math.PI/2),inOutSine:(J)=>-(Math.cos(Math.PI*J)-1)/2,inBack:(J,Q=1.70158)=>J<=0?0:J>=1?1:(Q+1)*J*J*J-Q*J*J,outBack:(J,Q=1.70158)=>J<=0?0:J>=1?1:1+(Q+1)*Math.pow(J-1,3)+Q*Math.pow(J-1,2),outElastic:(J)=>J<=0?0:J>=1?1:Math.pow(2,-10*J)*Math.sin((J*10-0.75)*(2*Math.PI/3))+1,outBounce:(J)=>{if(J<0.36363636363636365)return 7.5625*J*J;if(J<0.7272727272727273)return 7.5625*(J-=0.5454545454545454)*J+0.75;if(J<0.9090909090909091)return 7.5625*(J-=0.8181818181818182)*J+0.9375;return 7.5625*(J-=0.9545454545454546)*J+0.984375}};class L6{constructor(J=1){this.s=J>>>0||1}next(){let J=this.s=this.s+1831565813>>>0;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}range(J,Q){return J+(Q-J)*this.next()}int(J,Q){return Math.floor(this.range(J,Q+1))}chance(J){return this.next()<J}sign(){return this.next()<0.5?-1:1}pick(J){return J[Math.floor(this.next()*J.length)]}gauss(){return(this.next()+this.next()+this.next()+this.next()-2)*1.732}}var U7=(J,Q,$)=>-16777216|($&255)<<16|(Q&255)<<8|J&255,w8=(J)=>J&255,P8=(J)=>J>>>8&255,T8=(J)=>J>>>16&255;function WJ(J){if(typeof J==="number")return J;let Q=J.replace("#","");if(Q.length===3)Q=Q[0]+Q[0]+Q[1]+Q[1]+Q[2]+Q[2];let $=parseInt(Q.slice(0,6),16);return U7($>>16&255,$>>8&255,$&255)}var $W=(J)=>"#"+[w8(J),P8(J),T8(J)].map((Q)=>Q.toString(16).padStart(2,"0")).join("");function S8(J,Q,$){return $=tJ($),U7(w8(J)+(w8(Q)-w8(J))*$,P8(J)+(P8(Q)-P8(J))*$,T8(J)+(T8(Q)-T8(J))*$)}var KW=(J)=>(0.299*w8(J)+0.587*P8(J)+0.114*T8(J))/255,IY=(J)=>J.map(WJ);function X7(J,Q){if(J=J.map(WJ),J.length===Q)return J;return Array.from({length:Q},($,K)=>J[Math.round(K*(J.length-1)/Math.max(1,Q-1))])}var CY={fire:["#1f0b10","#4a1118","#8c1d1c","#cc3a1a","#f2701f","#ffae35","#ffe27a","#fff8d6"],ember:["#1a0a0e","#3d1012","#701a14","#a8301a","#e0561e","#ff8a2a","#ffc46a"],lava:["#14060a","#380a10","#6e1210","#ac2410","#e8501a","#ff8c2a","#ffd25a"],smoke:["#0e0c12","#1d1a22","#2e2a35","#433e4b","#5c5664","#7b7484","#a39cab"],dust:["#1c1610","#33281c","#4f3f2c","#6e5a40","#927a58","#b89f78","#dcc8a2"],ice:["#0c1430","#162c5c","#1f4f94","#2f7fcc","#58b4ec","#9bdcff","#d8f4ff","#ffffff"],water:["#081830","#0e2e5a","#14508c","#1c76bc","#36a2e0","#78ccf4","#c4ecff","#ffffff"],electric:["#0a0f2e","#172a78","#2550d0","#3f8cff","#7cc8ff","#c8f0ff","#ffffff"],volt:["#24160a","#5e3a0c","#a8680f","#e8a218","#ffd23c","#fff08a","#ffffff"],poison:["#0d1a0c","#173a14","#265e18","#3f8a1e","#6cb82a","#a8e04a","#e0ff8a"],holy:["#2a1c08","#5a3e10","#9a6c18","#d8a428","#ffd84a","#fff09a","#fffbe6","#ffffff"],heal:["#08201a","#0f3f2c","#17663e","#24924e","#3ec466","#7ee88a","#c8ffc4","#ffffff"],arcane:["#140a26","#2b1252","#481c88","#6b2cc0","#9a48ec","#c684ff","#ecc8ff","#ffffff"],shadow:["#050308","#0f0a18","#1c1230","#2c1a4a","#432468","#5e3290","#8048b8","#a970e0"],blood:["#14040a","#3a0a14","#6a101c","#a01824","#d42a30","#ff5a50","#ff9a8a"],earth:["#140e0a","#2a1e14","#47321e","#69492a","#8e6638","#b88a52","#dcb47c"],stone:["#0e0e12","#1c1c24","#2c2c38","#42424f","#5c5c6b","#7d7d8c","#a4a4b2","#d0d0da"],gold:["#1e1206","#4a2c08","#86520c","#c48412","#f0b424","#ffe066","#fff6c4","#ffffff"],leaf:["#0c1a0e","#163418","#225224","#357530","#4f9a3a","#7cc048","#b4e070","#e4ffb0"],wood:["#160c06","#2e1a0c","#4a2c14","#6a421e","#8e5c2c","#b47c40","#d8a464"],metal:["#0c0e14","#1c2230","#2e3648","#4a5468","#6e7a90","#9aa6ba","#d0d8e6","#ffffff"],bone:["#1a1814","#3a352c","#5e5648","#8a806c","#b8ad96","#e4dcc8","#fffaf0"],neon:["#1a0516","#3d0a33","#701560","#b0228f","#f53cd1","#ff86e6","#ffd2f6","#ffffff"],cyber:["#041418","#08303a","#0c5260","#108088","#18b4b0","#4ce8d8","#b4fff0","#ffffff"],matrix:["#020a04","#05200c","#0a3c16","#106624","#1a9a34","#3cd650","#a4ffa8","#e8ffe8"],candy:["#ff4a5a","#ff9a2a","#ffe03c","#5ad84a","#3cc8ff","#7a6cff","#f53cd1"],night:["#07060d","#0c0a18","#131026","#1b1734","#241f44","#2f2956"]},WD=Object.fromEntries(Object.entries(CY).map(([J,Q])=>[J,IY(Q)])),T9=WJ("#ffffff"),UD=WJ("#000000"),XD=WJ("#0b0a10"),YD=WJ("#f53cd1");var _Y={A:".#.|#.#|###|#.#|#.#",B:"##.|#.#|##.|#.#|##.",C:".##|#..|#..|#..|.##",D:"##.|#.#|#.#|#.#|##.",E:"###|#..|##.|#..|###",F:"###|#..|##.|#..|#..",G:".##|#..|#.#|#.#|.##",H:"#.#|#.#|###|#.#|#.#",I:"###|.#.|.#.|.#.|###",J:"..#|..#|..#|#.#|.#.",K:"#.#|#.#|##.|#.#|#.#",L:"#..|#..|#..|#..|###",M:"#.#|###|###|#.#|#.#",N:"##.|#.#|#.#|#.#|#.#",O:".#.|#.#|#.#|#.#|.#.",P:"##.|#.#|##.|#..|#..",Q:".#.|#.#|#.#|##.|.##",R:"##.|#.#|##.|#.#|#.#",S:".##|#..|.#.|..#|##.",T:"###|.#.|.#.|.#.|.#.",U:"#.#|#.#|#.#|#.#|###",V:"#.#|#.#|#.#|#.#|.#.",W:"#.#|#.#|###|###|#.#",X:"#.#|#.#|.#.|#.#|#.#",Y:"#.#|#.#|.#.|.#.|.#.",Z:"###|..#|.#.|#..|###",0:"###|#.#|#.#|#.#|###",1:".#.|##.|.#.|.#.|###",2:"##.|..#|.#.|#..|###",3:"##.|..#|.#.|..#|##.",4:"#.#|#.#|###|..#|..#",5:"###|#..|##.|..#|##.",6:".##|#..|###|#.#|###",7:"###|..#|.#.|.#.|.#.",8:"###|#.#|###|#.#|###",9:"###|#.#|###|..#|##.","+":"...|.#.|###|.#.|...","-":"...|...|###|...|...","!":"#|#|#|.|#","?":"##.|..#|.#.|...|.#.",".":".|.|.|.|#",",":"..|..|..|.#|#.",":":".|#|.|#|.","/":"..#|..#|.#.|#..|#..","%":"#.#|..#|.#.|#..|#.#",x:"...|#.#|.#.|#.#|...","*":"#.#|.#.|#.#|...|...","'":"#|#|.|.|.","(":".#|#.|#.|#.|.#",")":"#.|.#|.#|.#|#.","<":"..#|.#.|#..|.#.|..#",">":"#..|.#.|..#|.#.|#..","=":"...|###|...|###|...",_:"...|...|...|...|###","#":"#.#|###|#.#|###|#.#"},kY={A:".###.|#...#|#...#|#####|#...#|#...#|#...#",B:"####.|#...#|#...#|####.|#...#|#...#|####.",C:".###.|#...#|#....|#....|#....|#...#|.###.",D:"####.|#...#|#...#|#...#|#...#|#...#|####.",E:"#####|#....|#....|####.|#....|#....|#####",F:"#####|#....|#....|####.|#....|#....|#....",G:".###.|#...#|#....|#.###|#...#|#...#|.####",H:"#...#|#...#|#...#|#####|#...#|#...#|#...#",I:"###|.#.|.#.|.#.|.#.|.#.|###",J:"..###|...#.|...#.|...#.|...#.|#..#.|.##..",K:"#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",L:"#....|#....|#....|#....|#....|#....|#####",M:"#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",N:"#...#|#...#|##..#|#.#.#|#..##|#...#|#...#",O:".###.|#...#|#...#|#...#|#...#|#...#|.###.",P:"####.|#...#|#...#|####.|#....|#....|#....",Q:".###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#",R:"####.|#...#|#...#|####.|#.#..|#..#.|#...#",S:".####|#....|#....|.###.|....#|....#|####.",T:"#####|..#..|..#..|..#..|..#..|..#..|..#..",U:"#...#|#...#|#...#|#...#|#...#|#...#|.###.",V:"#...#|#...#|#...#|#...#|#...#|.#.#.|..#..",W:"#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.",X:"#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",Y:"#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",Z:"#####|....#|...#.|..#..|.#...|#....|#####",0:".###.|#...#|#..##|#.#.#|##..#|#...#|.###.",1:".#.|##.|.#.|.#.|.#.|.#.|###",2:".###.|#...#|....#|...#.|..#..|.#...|#####",3:"#####|...#.|..#..|...#.|....#|#...#|.###.",4:"...#.|..##.|.#.#.|#..#.|#####|...#.|...#.",5:"#####|#....|####.|....#|....#|#...#|.###.",6:"..##.|.#...|#....|####.|#...#|#...#|.###.",7:"#####|....#|...#.|..#..|.#...|.#...|.#...",8:".###.|#...#|#...#|.###.|#...#|#...#|.###.",9:".###.|#...#|#...#|.####|....#|...#.|.##..","!":"#|#|#|#|#|.|#","?":".###.|#...#|....#|...#.|..#..|.....|..#..","+":".....|..#..|..#..|#####|..#..|..#..|.....","-":"....|....|....|####|....|....|....",".":".|.|.|.|.|.|#",",":"..|..|..|..|..|.#|#.",":":".|.|#|.|.|#|.","/":"....#|....#|...#.|..#..|.#...|#....|#....","%":"##...|##..#|...#.|..#..|.#...|#..##|...##",x:".....|.....|#...#|.#.#.|..#..|.#.#.|#...#","*":".....|..#..|#.#.#|.###.|#.#.#|..#..|.....","'":"#|#|.|.|.|.|.","<":"...#|..#.|.#..|#...|.#..|..#.|...#",">":"#...|.#..|..#.|...#|..#.|.#..|#...","=":"....|....|####|....|####|....|....","(":"..#|.#.|#..|#..|#..|.#.|..#",")":"#..|.#.|..#|..#|..#|.#.|#..","#":".#.#.|.#.#.|#####|.#.#.|#####|.#.#.|.#.#."};function ZW(J,Q){let $={};for(let[K,Z]of Object.entries(J)){let W=Z.split("|");if($[K]={w:W[0].length,rows:W.map((U)=>[...U].map((X)=>X==="#"))},W.length!==Q)throw Error(`glyph ${K} has ${W.length} rows, expected ${Q}`)}return $}var R6={mini:{h:5,space:2,gap:1,glyphs:ZW(_Y,5)},big:{h:7,space:3,gap:1,glyphs:ZW(kY,7)}};function Y7(J,Q="mini"){let $=R6[Q],K=0;for(let Z of String(J)){let W=$.glyphs[Z]??$.glyphs[Z.toUpperCase()];K+=(W?W.w:$.space)+$.gap}return Math.max(0,K-$.gap)}function G7(J,Q,$){let K=R6[Q],Z=0;for(let W of String(J)){let U=K.glyphs[W]??K.glyphs[W.toUpperCase()];if(!U){Z+=K.space+K.gap;continue}for(let X=0;X<K.h;X++)for(let Y=0;Y<U.w;Y++)if(U.rows[X][Y])$(Z+Y,X);Z+=U.w+K.gap}}var AY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map((J)=>(J+0.5)/16),wY={c:0,a:1,l:0,k:0},WW=new WeakMap,MJ=(J,...Q)=>typeof J==="function"?J(...Q):J;class H7{constructor(J){this.frame=J,this.reset()}reset(){let J=this.frame;return this.w=J.w,this.h=J.h,this.ox=J.ox|0,this.oy=J.oy|0,this.C=J.color,this.L=J.light,this.tx=0,this.ty=0,this.fx=1,this.cs=1,this.sn=0,this.fade=1,this.lightK=1,this.layer="front",this}place(J,Q,$=!1,K=0){return this.tx=J,this.ty=Q,this.fx=$?-1:1,this.cs=Math.cos(K),this.sn=Math.sin(K),this}toX(J,Q){return this.tx+J*this.fx*this.cs-Q*this.sn}toY(J,Q){return this.ty+J*this.fx*this.sn+Q*this.cs}fromX(J,Q){let $=J-this.tx,K=Q-this.ty;return($*this.cs+K*this.sn)*this.fx}fromY(J,Q){let $=J-this.tx,K=Q-this.ty;return-$*this.sn+K*this.cs}cellX(J,Q){return Math.floor(this.toX(Math.floor(J)+0.5,Math.floor(Q)+0.5))}cellY(J,Q){return Math.floor(this.toY(Math.floor(J)+0.5,Math.floor(Q)+0.5))}put(J,Q,$,K=1){if(!$)return;if(K*=this.fade,K<1&&K<=AY[(Q&3)<<2|J&3])return;let Z=J-this.ox,W=Q-this.oy;if(Z<0||W<0||Z>=this.w||W>=this.h)return;this.C[W*this.w+Z]=$}add(J,Q,$,K=1){if(K*=this.fade*this.lightK,K<=0.004)return;let Z=J-this.ox,W=Q-this.oy;if(Z<0||W<0||Z>=this.w||W>=this.h)return;let U=W*this.w+Z,X=this.L[U],Y=Math.min(255,(X&255)+($&255)*K)|0,G=Math.min(255,(X>>>8&255)+($>>>8&255)*K)|0,N=Math.min(255,(X>>>16&255)+($>>>16&255)*K)|0;this.L[U]=-16777216|N<<16|G<<8|Y}blendPx(J,Q,$,K){if(K*=this.fade,!$||K<=0.004)return;let Z=J-this.ox,W=Q-this.oy;if(Z<0||W<0||Z>=this.w||W>=this.h)return;let U=W*this.w+Z,X=this.C[U],Y=(X>>>24)/255,G=K+Y*(1-K),N=K/G,H=(q)=>($>>>q&255)*N+(X>>>q&255)*(1-N)&255;this.C[U]=(G*255&255)<<24|H(16)<<16|H(8)<<8|H(0)}blend(J,Q,$,K){this.blendPx(this.cellX(J,Q),this.cellY(J,Q),$,K)}disc(J,Q,$,K,Z){if($<0.5)return this.blend(J,Q,MJ(K,0,0),MJ(Z,0,0));this.each(J-$,Q-$,J+$,Q+$,(W,U,X,Y)=>{let G=W-J,N=U-Q,H=G*G+N*N;if(H>$*$)return;let q=Math.sqrt(H)/$,O=Math.atan2(N,G);this.blendPx(X,Y,MJ(K,q,O),MJ(Z,q,O))})}get(J,Q){let $=this.cellX(J,Q)-this.ox,K=this.cellY(J,Q)-this.oy;return $<0||K<0||$>=this.w||K>=this.h?0:this.C[K*this.w+$]}px(J,Q,$){this.put(this.cellX(J,Q),this.cellY(J,Q),$,1)}dot(J,Q,$,K=1){if(K>0)this.put(this.cellX(J,Q),this.cellY(J,Q),$,K)}light(J,Q,$,K=1){this.add(this.cellX(J,Q),this.cellY(J,Q),$,K)}each(J,Q,$,K,Z){let W=1/0,U=-1/0,X=1/0,Y=-1/0;for(let O=0;O<4;O++){let E=O&1?$:J,z=O&2?K:Q,F=this.toX(E,z),D=this.toY(E,z);if(F<W)W=F;if(F>U)U=F;if(D<X)X=D;if(D>Y)Y=D}let G=Math.max(Math.floor(W),this.ox),N=Math.min(Math.ceil(U),this.ox+this.w-1),H=Math.max(Math.floor(X),this.oy),q=Math.min(Math.ceil(Y),this.oy+this.h-1);for(let O=H;O<=q;O++)for(let E=G;E<=N;E++){let z=E+0.5,F=O+0.5;Z(this.fromX(z,F),this.fromY(z,F),E,O)}}shade(J,Q,$,K,Z){let W=wY;this.each(J,Q,$,K,(U,X,Y,G)=>{W.c=0,W.a=1,W.l=0,W.k=0;let N=Z(U,X,W)||W.c;if(N)this.put(Y,G,N,W.a);if(W.k>0)this.add(Y,G,W.l||N,W.k)})}line(J,Q,$,K,Z,W=1){let U=this.cellX(J,Q),X=this.cellY(J,Q),Y=this.cellX($,K),G=this.cellY($,K),N=Math.abs(Y-U),H=-Math.abs(G-X),q=U<Y?1:-1,O=X<G?1:-1,E=Math.max(N,-H)||1,z=typeof Z==="function",F=typeof W==="function",D=N+H,R=0;for(;;){let C=R++/E;if(this.put(U,X,z?Z(C):Z,F?W(C):W),U===Y&&X===G)break;let I=2*D;if(I>=H)D+=H,U+=q;if(I<=N)D+=N,X+=O}}polyline(J,Q,$=1){for(let K=1;K<J.length;K++)this.line(J[K-1][0],J[K-1][1],J[K][0],J[K][1],Q,$)}beam(J,Q,$,K,Z,W,U=1){let X=Z/2,Y=$-J,G=K-Q,N=Y*Y+G*G||0.000000001;this.shade(Math.min(J,$)-X,Math.min(Q,K)-X,Math.max(J,$)+X,Math.max(Q,K)+X,(H,q,O)=>{let E=tJ(((H-J)*Y+(q-Q)*G)/N),z=J+Y*E-H,F=Q+G*E-q,D=z*z+F*F;if(D>X*X)return;let R=Math.sqrt(D)/X;O.c=MJ(W,E,R),O.a=MJ(U,E,R)})}circle(J,Q,$,K,Z=1){if($<0.6)return this.dot(J,Q,MJ(K,0,0),MJ(Z,0,0));this.shade(J-$,Q-$,J+$,Q+$,(W,U,X)=>{let Y=W-J,G=U-Q,N=Y*Y+G*G;if(N>$*$)return;let H=Math.sqrt(N)/$,q=Math.atan2(G,Y);X.c=MJ(K,H,q),X.a=MJ(Z,H,q)})}ellipse(J,Q,$,K,Z,W=1){if($<=0||K<=0)return;this.shade(J-$,Q-K,J+$,Q+K,(U,X,Y)=>{let G=(U-J)/$,N=(X-Q)/K,H=G*G+N*N;if(H>1)return;let q=Math.sqrt(H),O=Math.atan2(N,G);Y.c=MJ(Z,q,O),Y.a=MJ(W,q,O)})}ring(J,Q,$,K,Z,W=1){let U=Math.max(0,$-K);this.shade(J-$,Q-$,J+$,Q+$,(X,Y,G)=>{let N=X-J,H=Y-Q,q=N*N+H*H;if(q>$*$||q<U*U)return;let O=K>0?(Math.sqrt(q)-U)/($-U||1):1,E=Math.atan2(H,N);G.c=MJ(Z,O,E),G.a=MJ(W,O,E)})}arc(J,Q,$,K,Z,W,U,X=1){let Y=W-Z,G=typeof K==="function";this.shade(J-$,Q-$,J+$,Q+$,(N,H,q)=>{let O=N-J,E=H-Q,z=Math.sqrt(O*O+E*E);if(z>$)return;let F=Math.atan2(E,O)-Z;if(F-=Math.floor(F/(Math.PI*2))*Math.PI*2,F>Y)return;let D=F/Y,R=G?K(D):K;if(R<=0||z<$-R)return;let C=(z-($-R))/R;q.c=MJ(U,D,C),q.a=MJ(X,D,C)})}rect(J,Q,$,K,Z,W=1){if(this.sn===0){let U=Math.round(J),X=Math.round(Q),Y=Math.round(J+$),G=Math.round(Q+K);for(let N=X;N<G;N++)for(let H=U;H<Y;H++)this.put(this.cellX(H,N),this.cellY(H,N),Z,W);return}this.shade(J,Q,J+$,Q+K,(U,X,Y)=>{if(U<J||X<Q||U>=J+$||X>=Q+K)return;Y.c=Z,Y.a=W})}poly(J,Q,$=1){let K=1/0,Z=1/0,W=-1/0,U=-1/0;for(let[Y,G]of J){if(Y<K)K=Y;if(Y>W)W=Y;if(G<Z)Z=G;if(G>U)U=G}let X=J.length;this.shade(K,Z,W,U,(Y,G,N)=>{let H=!1;for(let q=0,O=X-1;q<X;O=q++){let[E,z]=J[q],[F,D]=J[O];if(z>G!==D>G&&Y<(F-E)*(G-z)/(D-z)+E)H=!H}if(!H)return;N.c=MJ(Q,Y,G),N.a=MJ($,Y,G)})}tri(J,Q,$,K,Z,W,U,X=1){this.poly([[J,Q],[$,K],[Z,W]],U,X)}glow(J,Q,$,K,Z=0.5){if($<1||Z<=0.004)return;let W=this.toX(J,Q),U=this.toY(J,Q),X=Math.floor(W-$),Y=Math.ceil(W+$),G=Math.floor(U-$),N=Math.ceil(U+$);for(let H=G;H<=N;H++){let q=(H+0.5-U)/$;for(let O=X;O<=Y;O++){let E=(O+0.5-W)/$,z=E*E+q*q;if(z>=1)continue;let F=1-Math.sqrt(z);this.add(O,H,K,F*F*Z)}}}glowLine(J,Q,$,K,Z,W,U=0.5){if(Z<1||U<=0.004)return;let X=this.toX(J,Q),Y=this.toY(J,Q),G=this.toX($,K),N=this.toY($,K),H=G-X,q=N-Y,O=H*H+q*q||0.000000001,E=Math.floor(Math.min(X,G)-Z),z=Math.ceil(Math.max(X,G)+Z),F=Math.floor(Math.min(Y,N)-Z),D=Math.ceil(Math.max(Y,N)+Z);for(let R=F;R<=D;R++)for(let C=E;C<=z;C++){let I=C+0.5,_=R+0.5,k=tJ(((I-X)*H+(_-Y)*q)/O),V=X+H*k-I,B=Y+q*k-_,w=Math.sqrt(V*V+B*B)/Z;if(w>=1)continue;let v=1-w;this.add(C,R,W,v*v*U)}}glowRing(J,Q,$,K,Z,W=0.5){if(K<1||W<=0.004)return;let U=this.toX(J,Q),X=this.toY(J,Q),Y=$+K;for(let G=Math.floor(X-Y);G<=Math.ceil(X+Y);G++)for(let N=Math.floor(U-Y);N<=Math.ceil(U+Y);N++){let H=Math.abs(Math.hypot(N+0.5-U,G+0.5-X)-$)/K;if(H>=1)continue;let q=1-H;this.add(N,G,Z,q*q*W)}}sprite(J,Q,$,K,Z={}){let W=WW.get(J);if(!W)WW.set(J,W=J.map((N)=>[...N]));let U=Z.scale??1,X=Z.a??1,Y=W[0]?.length??0,G={};for(let N=0;N<W.length;N++)for(let H=0;H<W[N].length;H++){let q=W[N][H];if(q==="."||q===" ")continue;let O=Z.tint;if(O===void 0){if(O=G[q],O===void 0)O=G[q]=Q[q]===void 0?0:WJ(Q[q])}if(!O)continue;let E=Z.flip?Y-1-H:H,z=Z.flipY?W.length-1-N:N;if(U===1)this.dot($+E,K+z,O,X);else this.rect($+E*U,K+z*U,U,U,O,X)}}text(J,Q,$,K,Z={}){let W=Z.font??"mini",U=Z.scale??1,X=Z.a??1,Y=Y7(J,W)*U,G=Math.round(Z.align==="center"?Q-Y/2:Z.align==="right"?Q-Y:Q),N=Math.round($),H=Z.outline,q=Z.shadow;if(H!==void 0)G7(J,W,(O,E)=>this.rect(G+O*U-1,N+E*U-1,U+2,U+2,H,X));if(q!==void 0)G7(J,W,(O,E)=>this.rect(G+O*U+1,N+E*U+1,U,U,q,X));G7(J,W,(O,E)=>this.rect(G+O*U,N+E*U,U,U,MJ(K,O,E),X))}measure(J,Q={}){let $=Q.scale??1;return[Y7(J,Q.font??"mini")*$,R6[Q.font??"mini"].h*$]}mask(J,Q,$,K,Z=1){for(let W=0;W<J.h;W++)for(let U=0;U<J.w;U++)if(J.data[W*J.w+U])this.dot(Q+U,$+W,MJ(K,U,W),MJ(Z,U,W))}outline(J,Q,$,K,Z=1){let W=(U,X)=>U>=0&&X>=0&&U<J.w&&X<J.h&&J.data[X*J.w+U];for(let U=-1;U<=J.h;U++)for(let X=-1;X<=J.w;X++)if(!W(X,U)&&(W(X-1,U)||W(X+1,U)||W(X,U-1)||W(X,U+1)))this.dot(Q+X,$+U,MJ(K,X,U),MJ(Z,X,U))}}var $$=["....kkkkk...","..kkhhhhhk..",".khhhhhhhhk.",".khhhhhhhhhk",".khhssssshhk",".khsessesshk",".khsessesshk","..ksssssssk.","...kkSSSkk..","..kttttttk..",".kttTttTttk.",".ksttTTttsk.",".kstttttttk.","..kbbbbbbk..","..kppkkppk..","..kppk.kppk.","..kppk.kppk.","..koook.kook","..kkkkk.kkkk"],YW={k:"#17121f",h:"#7a4128",s:"#f3c49d",S:"#c98b6c",e:"#17121f",t:"#5f6f94",T:"#46536f",b:"#8a5a32",p:"#38334a",o:"#6a4030",H:"#a35d34",w:"#ffffff",m:"#a3564a",g:"#e8c060",L:"#7f90b6",O:"#8f5a3f",P:"#4b4560",c:"#f53cd1",C:"#ff8fe6",D:"#a31f8a"},j8={k:"#0e0c14",A:"#e4e6ec",B:"#b6b9c3",C:"#868995",D:"#5c5e6a",E:"#6e707c",F:"#4b4d58",G:"#34353f",J:"#2a2b33",m:"#f53cd1"},M6=["...........kkk..........","..........kAABk.........",".........kAAABJk........",".........kABBJJk........",".........kBBBJCDk.......",".........kBCJDDDk.......",".........kkJJJDk........",".......kkkkABBJCkk......","......kAABCJBCCCkDk.....","......kABBCJCCCmDkDk....","......kBBCDDJCDDDkDk....","......kABCDJDDDDDkk.....",".....kAABDkDDDDJkk......",".....kABCDkDDJJGkk......",".....kABCkJJJGGGkk......","....kJJCDkFFFGGGk.......","....kAJJDkJJJGGGk.......","....kJCJJkABBJGGk.......",".....kJCCkBBCDJJJk......",".....kCCCJBBCDJJDk......",".....kCCCDJCCDkJDDk.....","......kCDDJBCDkDDDk.....",".......kDJJJCDkDDDkk....",".......kJBCJCDkDDDkk....",".......kBDJBCDkCDDkk....","........kJJBCDkCDDk.....","........kBBBCDkCCDDk....","........kBBBCDkCCDDk....",".........kBBCDkJDDDk....","........kBJJJJkCJJJk....","........kBBCCDkCCDDk....","........kBBCDDkCDDk.....","........kBBCDkCCDDk.....","........kBCCDkCCDDk.....","........kBCDDkCDDDk.....",".......kJBCJkkkDJkkkk...",".......kAJJAAAAkCCCCCk..","........kkkkkkkkkkkkk..."];function UW(J,Q=1){let $=J.length*Q,K=J[0].length*Q,Z=new Uint8Array(K*$);return J.forEach((W,U)=>[...W].forEach((X,Y)=>{if(X===".")return;for(let G=0;G<Q*Q;G++)Z[(U*Q+(G/Q|0))*K+Y*Q+G%Q]=1})),{w:K,h:$,data:Z}}var PY={1:UW($$,1),2:UW(M6,1)};function XW(J,Q){let $=J[0].length,K=new Uint32Array($*J.length);return J.forEach((Z,W)=>[...Z].forEach((U,X)=>K[W*$+X]=U==="."?0:WJ(Q[U]))),K}var TY={1:XW($$,YW),2:XW(M6,j8)};function N7(J=1){J=J===2?2:1;let Q=PY[J],$=-Math.floor(Q.w/2),K=-Q.h;return{mask:Q,pixels:TY[J],x:$,y:K,w:Q.w,h:Q.h,k:J,head:[0,K],chest:[0,J===2?-26:K+11],...J===2?{eyes:[[13,3],[15,3]]}:{}}}function q7(J,Q,$=0,K=0){return{w:J,h:Q,ox:$,oy:K,color:new Uint32Array(J*Q),light:new Uint32Array(J*Q)}}function O7(J){return J.color.fill(0),J.light.fill(0),J}var GW=new WeakMap;function K$(J){let Q=GW.get(J);if(!Q)GW.set(J,Q=new H7(J));return Q.reset()}var HW=0.3,NW=(J)=>Array.isArray(J)&&J.length>0&&J.every((Q)=>typeof Q==="number"||/^#[0-9a-f]{3,8}$/i.test(Q));function qW(J,Q={}){let $={...J.options??{},...Q};for(let[K,Z]of Object.entries(J.options??{}))if(NW(Z)&&NW(Q[K])&&Q[K].length!==Z.length)$[K]=X7(Q[K],Z.length).map($W);if(J.actor&&!$.actor)$.actor=N7(J.actor===2?2:1);return $}function B6(J,Q={}){let $=J.meta??{},K=qW($,Q),Z=J.create?J.create(K):J,W=$.duration??1,U=0,X=1/0;return{meta:$,options:K,get t(){return U},update(Y){if(U+=Y,!Z.update)return;let G=Math.max(1,Math.ceil(Y*120-0.000000001));for(let N=0;N<G;N++)Z.update(Y/G,K)},draw(Y,G){let N=K$(Y);N.place(K.x??0,K.y??0,!!K.flip,K.angle??0),N.fade=X===1/0?1:tJ(1-(U-X)/HW),N.lightK=K.light??1;let H=$.loop?U%W:Math.min(U,W);if(G!=="front"&&Z.drawBack)N.layer="back",Z.drawBack(N,H,K);if(G!=="back")N.layer="front",Z.draw(N,H,K)},stop(){if(X===1/0)X=U},done(){return U-X>=HW||!$.loop&&U>=W}}}function Z$(J,Q,$=null,K=1){let Z=J.w*J.h,W=J.color,U=J.light,X=typeof $==="number";for(let Y=0;Y<Z;Y++){let G=W[Y],N=U[Y]&16777215,H,q,O,E,z=G>>>24;if(z===255)H=G&255,q=G>>>8&255,O=G>>>16&255,E=255;else if($===null)H=G&255,q=G>>>8&255,O=G>>>16&255,E=z;else{let D=X?$:$[Y],R=z/255;H=(G&255)*R+(D&255)*(1-R),q=(G>>>8&255)*R+(D>>>8&255)*(1-R),O=(G>>>16&255)*R+(D>>>16&255)*(1-R),E=255}if(N){let D=(N&255)*K,R=(N>>>8&255)*K,C=(N>>>16&255)*K;if(E<255){let I=E/255,_=H*I+D,k=q*I+R,V=O*I+C,B=Math.min(1,Math.max(I,Math.max(D,R,C)/255));if(B>0)H=Math.min(255,_/B),q=Math.min(255,k/B),O=Math.min(255,V/B),E=B*255}else H=Math.min(255,H+D),q=Math.min(255,q+R),O=Math.min(255,O+C)}let F=Y*4;Q[F]=H,Q[F+1]=q,Q[F+2]=O,Q[F+3]=E}return Q}var X$={};Q5(X$,{meta:()=>A6,create:()=>Z5,act:()=>$5});var TD=["#fff3a6","#ffe26b","#ff8a2a","#f2561d"].map(WJ),SY=["#ffffff","#fff3a6","#ffe26b","#ffc23d","#ff8a2a","#f2561d","#c9281f","#8a1f17","#4a1712"].map(WJ),jY=["#7b6f72","#5d5660","#433d48","#2b2630","#1a171e"].map(WJ);var D7={SPARK:0,MOTE:1,STREAK:2,FLAKE:3,VAPOUR:4,DUST:5,STAR:6,EMBER:7,SMOKE:8,FIRE:9,BRAND:10,GRIT:11};var SD=new Set([D7.VAPOUR,D7.DUST,D7.SMOKE]);class F7{constructor(){this.list=[]}add(J,Q,$,K,Z,W){this.list.push({x:J,y:Q,r:$,color:WJ(K),k:Z,life:W,max:W})}update(J){for(let Q=this.list.length-1;Q>=0;Q--)if((this.list[Q].life-=J)<=0)this.list.splice(Q,1)}draw(J){for(let Q of this.list){let $=Q.life/Q.max;J.glow(Q.x,Q.y,Q.r*(0.55+0.45*$),Q.color,Q.k*$*$)}}}var yD=WJ("#15131d"),hD=WJ("#0d0b14"),xD=WJ("#221d33"),gD=WJ("#4a4263"),pD=WJ("#2b2639"),mD=WJ("#211d2d"),uD=WJ("#1a1724");var Y9=Object.fromEntries(Object.entries(j8).map(([J,Q])=>[J,WJ(Q)>>>0])),nD=Y9.k,iD=Y9.J,sD=Y9.m,oD=[Y9.A,Y9.B,Y9.C,Y9.D],aD=[Y9.E,Y9.F,Y9.G,Y9.G],F9=Math.PI/180;var eJ=(J,Q)=>[J[0]+Q[0],J[1]+Q[1],J[2]+Q[2]],S9=(J,Q)=>[J[0]-Q[0],J[1]-Q[1],J[2]-Q[2]],V9=(J,Q)=>[J[0]*Q,J[1]*Q,J[2]*Q],E7=(J,Q)=>J[0]*Q[0]+J[1]*Q[1]+J[2]*Q[2],k6=(J,Q)=>[J[1]*Q[2]-J[2]*Q[1],J[2]*Q[0]-J[0]*Q[2],J[0]*Q[1]-J[1]*Q[0]],h8=(J)=>Math.hypot(J[0],J[1],J[2]),J9=(J)=>V9(J,1/(h8(J)||0.000001)),v8=(J)=>{let Q=Math.cos(J),$=Math.sin(J);return[Q,0,$,0,1,0,-$,0,Q]},f8=(J)=>{let Q=Math.cos(J),$=Math.sin(J);return[Q,-$,0,$,Q,0,0,0,1]},b8=(J,Q)=>{let $=[,,,,,,,,,];for(let K=0;K<3;K++)for(let Z=0;Z<3;Z++)$[K*3+Z]=J[K*3]*Q[Z]+J[K*3+1]*Q[3+Z]+J[K*3+2]*Q[6+Z];return $},I6=(J,Q)=>[J[0]*Q[0]+J[1]*Q[1]+J[2]*Q[2],J[3]*Q[0]+J[4]*Q[1]+J[5]*Q[2],J[6]*Q[0]+J[7]*Q[1]+J[8]*Q[2]];var vY=(J)=>Math.max(0,Math.min(1,J)),OJ={pelvis:19.7,spine1:2.8,spine2:4.6,shoulderUp:2.5,shoulderOut:5.9,neckUp:4,headUp:3.1,hipDown:1.1,hipOut:2.8,thigh:8.6,shin:8.3,upper:7.6,fore:7.4,turn:36*F9},_6={lean:0,crouch:0,yaw:0,fx:-3,fy:-15,bx:5,by:-15,ffx:-2,ffy:-4,fbx:3,fby:-4};function C6(J,Q,$,K,Z){let W=S9(Q,J),U=h8(W),X=$+K-0.02;if(U>X)W=V9(W,X/U),U=X;let Y=J9(W),G=($*$-K*K+U*U)/(2*U),N=Math.sqrt(Math.max(0,$*$-G*G)),H=S9(Z,V9(Y,E7(Z,Y)));return H=h8(H)<0.0001?J9(k6(Y,[0,0,1])):J9(H),{joint:eJ(J,eJ(V9(Y,G),V9(H,N))),end:eJ(J,W),u:Y,v:H}}function i9(J,Q){return{t:J,R:Q}}function n9(J,Q,$){let K=J9(S9(Q,J)),Z=S9($,V9(K,E7($,K)));Z=h8(Z)<0.0001?J9(k6(K,[0,0,1])):J9(Z);let W=k6(K,Z);return i9(J,[K[0],Z[0],W[0],K[1],Z[1],W[1],K[2],Z[2],W[2]])}var OW=(J)=>nY[J];function fY(J){let Q={..._6,...J},$=Q.lean,K=Q.weapon&&OW(Q.weapon),Z=Q.offWeapon&&OW(Q.offWeapon),W=Q.sa??0,U=Q.wl??1,X=Math.sqrt(Math.max(0,1-U*U))*(Q.wz??1),Y=[Math.cos(W)*U,-Math.sin(W)*U,X],G=[-Math.sin(W),-Math.cos(W),0],N=!!(Q.two&&K),H=Q.fz??(N?3:4.5),q=(Q.fx-_6.fx)/24,O=N?0:(Q.bx-_6.bx)/22,E=OJ.turn+(q>=0?-44*F9*Math.min(1,q):28*F9*Math.min(1,-q*1.8));if(E+=(O>0?34*F9*Math.min(1,O):0)+(Q.twist??0)*4*F9,Q.turn!==void 0)E=Q.turn;let z=OJ.turn+(E-OJ.turn)*0.45,F=Math.atan2($,13),D=b8(f8(-F*0.25),v8(-z)),R=b8(f8(-F),v8(-E)),C=[Q.ffx,-Q.ffy-1.8,Q.fzz??2.4],I=[Q.fbx,-Q.fby-1.8,Q.bzz??-2.4],_=[$*0.2,OJ.pelvis-Q.crouch,0],k=(X0)=>eJ(_,I6(D,[0,-OJ.hipDown,X0*OJ.hipOut])),V=(OJ.thigh+OJ.shin)*0.995;for(let[X0,O0]of[[1,C],[-1,I]]){let B0=k(X0),T0=B0[0]-O0[0],p0=B0[2]-O0[2],l0=T0*T0+p0*p0;if(l0<V*V){let e0=O0[1]+Math.sqrt(V*V-l0);if(B0[1]>e0)_=[_[0],_[1]-(B0[1]-e0),_[2]]}}let B=eJ(_,[Math.sin(F*0.45)*OJ.spine1,Math.cos(F*0.45)*OJ.spine1,0]),w=eJ(B,[Math.sin(F)*OJ.spine2,Math.cos(F)*OJ.spine2,0]),v=eJ(w,I6(R,[0,OJ.neckUp,0])),j=OJ.turn*0.9+(E-OJ.turn)*0.35,p=F*0.35+(Q.hy??0)*7*F9,f=(Q.hx??0)*7*F9,b=b8(f8(-p-f),v8(-j)),d=eJ(v,I6(b,[0.15,OJ.headUp,0])),a=(X0,O0)=>{let B0=eJ(w,I6(R,[0,OJ.shoulderUp,X0*OJ.shoulderOut])),T0=S9(O0,B0),p0=h8(T0);return eJ(B0,V9(J9(T0),Math.min(1.8,Math.max(0,p0-11)*0.35)))},y=[Q.fx,-Q.fy,H],t=N?[Q.fx+Y[0]*K.two,-Q.fy+Y[1]*K.two,H+Y[2]*K.two]:[Q.bx,-Q.by,Q.bz??(Q.armsFront?5.5:-4.5)],c=a(1,y),r=a(-1,t),M0=(X0,O0,B0,T0)=>{let p0=vY((O0[1]-B0[1]+2)/10),l0=[-0.55+p0*1.1,-1+p0*0.9,X0*(0.45+p0*0.5)];if(!T0)return l0;let e0=J9(S9(O0,B0)),ZJ=l0,NJ=1/0;for(let BJ=0;BJ<16;BJ++){let S=BJ/16*Math.PI*2,s0=J9(k6(e0,[0.3,1,0.2])),Z0=k6(e0,s0),j0=eJ(V9(s0,Math.cos(S)),V9(Z0,Math.sin(S))),J0=C6(B0,O0,OJ.upper,OJ.fore,j0),o0=J9(S9(J0.end,J0.joint)),S0=Math.abs(E7(o0,T0))*0.7+(1-E7(J9(l0),j0))*0.55;if(S0<NJ)NJ=S0,ZJ=j0}return ZJ},G0=K?K.across?G:Y:null,i=N?K.across?G:Y:Z?[Math.cos(Q.sb??Math.PI),-Math.sin(Q.sb??Math.PI),0]:null,$0=C6(c,y,OJ.upper,OJ.fore,M0(1,y,c,G0)),N0=C6(r,t,OJ.upper,OJ.fore,M0(-1,t,r,i)),A0=(X0)=>I6(D,[1,0,X0*0.35]),E0=k(1),x=k(-1),Q0=C6(E0,C,OJ.thigh,OJ.shin,A0(1)),h=C6(x,I,OJ.thigh,OJ.shin,A0(-1)),W0=(X0)=>{let O0=z*0.6+X0*8*F9;return[Math.cos(O0),0,Math.sin(O0)]},H0={pelvis:i9(_,D),waist:i9(B,b8(f8(-F*0.6),v8(-(E+z)/2))),chest:i9(w,R),head:i9(d,b),neck:i9(v,b),upperN:n9(c,$0.joint,$0.v),foreN:n9($0.joint,$0.end,$0.v),upperF:n9(r,N0.joint,N0.v),foreF:n9(N0.joint,N0.end,N0.v),thighN:n9(E0,Q0.joint,Q0.v),shinN:n9(Q0.joint,Q0.end,Q0.v),thighF:n9(x,h.joint,h.v),shinF:n9(h.joint,h.end,h.v)};return H0.footN=i9(Q0.end,b8(v8(-Math.atan2(W0(1)[2],W0(1)[0])),f8(Q.toeF?-55*F9:0))),H0.footF=i9(h.end,b8(v8(-Math.atan2(W0(-1)[2],W0(-1)[0])),f8(Q.toeB?-55*F9:0))),{B:H0,W:K,OW:Z,q:Q,axis:Y,side:G,armN:$0,armF:N0,legN:Q0,legF:h,sN:c,sF:r,hipN:E0,hipF:x,turn:E}}var j9=300,s9=240,bY=150,yY=180,DW=new Float32Array(j9*s9),hY=new Float32Array(j9*s9),FW=new Int8Array(j9*s9),xY=new Int8Array(j9*s9),gY=new Int8Array(j9*s9),pY=new Float32Array(j9*s9),mY=new Float32Array(j9*s9),uY=new Uint32Array(j9*s9),lY=[],rD=J9([-0.55,0.72,0.5]);var EW=0;var VW=0;function dY(J,Q,$,K,Z,W,U,X){if(VW&&K!==VW)return;if(FW[J]===0)lY.push(J);else if(Q<=DW[J])return;DW[J]=Q,hY[J]=$,FW[J]=K,xY[J]=Z,gY[J]=EW,pY[J]=W,mY[J]=U,uY[J]=X}var cY={pelvis:1,waist:2,chest:3,neck:4,head:5,face:6,upperN:7,elbowN:8,foreN:9,handN:10,upperF:11,elbowF:12,foreF:13,handF:14,thighN:15,kneeN:16,shinN:17,footN:18,thighF:19,kneeF:20,shinF:21,footF:22,weapon:23,offWeapon:24};var y0=Object.fromEntries(Object.entries({hi:"#ffffff",a:"#e8edf6",b:"#a4afc6",d:"#68748f",gold:"#ffd84a",goldD:"#b8862a",grip:"#7a3a2a",gripD:"#4a2018",wood:"#8a5a32",woodD:"#5a3820",dark:"#3a3448",darkD:"#262033",olive:"#58663f",oliveA:"#7d8c58",oliveD:"#3a4529"}).map(([J,Q])=>[J,WJ(Q)>>>0]));function V7(J,Q,$,K){for(let Z=Q;Z<=Q+$+0.01;Z+=0.4){let W=Z-Q,U=W>$-5?Math.max(0,($-W)/5*K):K;for(let X=-U;X<=U+0.01;X+=0.4)J(Z,X,X<-K*0.4?y0.hi:X>K*0.4?y0.d:y0.a)}}var y8=(J,Q,$,K,Z,W=0.8)=>{for(let U=Q;U<=$;U+=0.4)for(let X=-W;X<=W+0.01;X+=0.4)J(U,X,X>0.1?Z:K)},nY={sword:{two:-4.4,draw(J,Q){let $=Q.two?-6.5:-2.6;y8(J,$,2.2,y0.grip,y0.gripD);for(let K=-1.4;K<=1.4;K+=0.4)J($-0.4,K,y0.gold);for(let K=-4.6;K<=4.6;K+=0.4)J(2.6,K,Math.abs(K)>3.8?y0.goldD:y0.gold),J(3,K,y0.goldD);V7(J,3.2,25,2.2)}},greatsword:{two:-4.8,draw(J){y8(J,-7.2,2.2,y0.grip,y0.gripD);for(let Q=-1.8;Q<=1.8;Q+=0.4)J(-7.6,Q,y0.gold);for(let Q=-6.6;Q<=6.6;Q+=0.4)J(2.6,Q,Math.abs(Q)>5.6?y0.goldD:y0.gold),J(3,Q,y0.goldD);V7(J,3.2,31,3);for(let Q=4;Q<=28;Q+=0.4)J(Q,0,y0.b)}},dagger:{draw(J){y8(J,-2.4,1.8,y0.grip,y0.gripD);for(let Q=-2.6;Q<=2.6;Q+=0.4)J(2.2,Q,y0.goldD);V7(J,2.6,10,1.3)}},spear:{two:-12,draw(J){y8(J,-18,36,y0.wood,y0.woodD,0.5),V7(J,36,11,2);for(let Q=-2.4;Q<=2.4;Q+=0.4)J(36,Q,y0.goldD)}},hammer:{two:-7,draw(J){for(let Q of[-0.8,0,0.8])for(let $=-10;$<=18;$+=0.4)for(let K=-0.8;K<=0.81;K+=0.4)J($,K,K>0.1?y0.woodD:y0.wood,Q);for(let Q=18;Q<=28;Q+=0.4)for(let $=-9;$<=9;$+=0.4){let K=Math.abs($)>7.4?$<0?y0.a:y0.d:Q<20?y0.hi:Q>26.4?y0.d:Math.abs($)<2?y0.gold:y0.b;if(J(Q,$,K,4.5),J(Q,$,K,-4.5),Q<18.4||Q>27.6||Math.abs($)>8.6)for(let Z=-4;Z<=4;Z+=0.4)J(Q,$,$<0?y0.a:Q>27.6?y0.d:y0.b,Z)}}},scythe:{two:-11,draw(J){y8(J,-16,31,y0.dark,y0.darkD,0.5);for(let Q=0;Q<=28;Q+=0.4){let $=Q/28,K=3.2*(1-$)+0.3,Z=31.5-$*$*12;for(let W=-K;W<=K;W+=0.4)J(Z+W,Q+0.8,W>K*0.3?y0.hi:W<-K*0.4?y0.d:y0.b)}}},claw:{draw(J){for(let Q of[-2.4,0,2.4])for(let $=2;$<=9.5;$+=0.4){let K=($-2)/7.5,Z=Q+K*K*1.8;if(J($,Z,K>0.55?y0.hi:y0.a),K<0.6)J($,Z+0.8,y0.d)}}},bow:{across:!0,draw(J,Q,$){for(let X=-1;X<=1.001;X+=0.025){let Y=X*17,G=6*(1-X*X)-1;J(G,Y,Math.abs(X)>0.85?y0.goldD:y0.wood),J(G+0.8,Y,y0.woodD)}let K=J.at(-1,-17),Z=J.at(-1,17),W=Q.pull?$:J.at(-1,0),U=(X,Y,G)=>{let N=Math.max(2,Math.ceil(h8(S9(Y,X))/0.4)),H=y0.a;for(let q=0;q<=N;q++){let O=eJ(X,V9(S9(Y,X),q/N)),E=Math.round(O[0]),z=Math.round(O[1]),F=(yY-z)*j9+(bY+E);EW=-1,dY(F,O[2]+0.05,2,cY.weapon,2,E,z,G??H)}};if(U(K,W),U(Z,W),Q.nocked){let X=W,Y=J.at(13,0);U(X,Y,y0.wood);for(let G=9;G<=13;G+=0.4)for(let N=-(13-G)*0.45;N<=(13-G)*0.45;N+=0.4)J(G,N,y0.hi)}}},pistol:{across:!0,draw(J){for(let Q=-1;Q<=9.5;Q+=0.4)for(let $=-4.2;$<=-2.4;$+=0.4)J(Q,$,$<-3.6?y0.a:$>-2.9?y0.d:y0.b);for(let Q=-1.2;Q<=1.2;Q+=0.4)for(let $=-2.4;$<=2.4;$+=0.4)J(Q,$,y0.gripD);J(9,-4.6,y0.hi)}},launcher:{two:-9,draw(J){for(let Q=-14;Q<=22;Q+=0.4)for(let $=-6;$<=-1;$+=0.4)J(Q,$,$<-4.8?y0.oliveA:$>-2.2?y0.oliveD:Math.abs(Q-3)<1.4?y0.gold:y0.olive);for(let Q=-6.8;Q<=-0.2;Q+=0.4)J(22.4,Q,y0.b),J(-14.4,Q,y0.d)}},handle:{draw(J){y8(J,-2.6,6,y0.grip,y0.gripD);for(let Q=-1.6;Q<=1.6;Q+=0.4)J(-3,Q,y0.gold),J(6.4,Q,y0.gold)}}};var iY=null;iY=fY({}).B;var W$=38,zW=52,P0=Object.fromEntries(Object.entries({ink:"#0b0a1a",wood:"#724c2e",woodL:"#a0703a",woodD:"#4e331f",straw:"#d2aa55",strawL:"#f0d98a",burlapD:"#86643a",burlap:"#b38b57",burlapL:"#c9a26c",red:"#9a2f3c",redL:"#c4434f",white:"#ffffff"}).map(([J,Q])=>[J,WJ(Q)])),ZF=["#efe7dc","#c9bfb8","#8f8693","#5a5468"].map(WJ),rY=new Uint32Array(W$*zW);(function(){let Q=(Z,W,U)=>{if(Z>=0&&W>=0&&Z<W$&&W<zW)rY[W*W$+Z]=U},$=(Z,W,U,X,Y)=>{for(let G=0;G<X;G++)for(let N=0;N<U;N++)Q(Z+N,W+G,Y)};$(15,38,8,14,P0.ink),$(16,34,6,18,P0.wood),$(16,34,2,18,P0.woodL),$(20,34,2,18,P0.woodD),$(1,18,36,1,P0.ink),$(1,23,36,1,P0.ink),$(1,19,36,4,P0.wood),$(1,19,36,1,P0.woodL),$(1,22,36,1,P0.woodD);for(let[Z,W]of[[0,-1],[33,1]]){$(Z,17,5,8,P0.straw);for(let[U,X,Y]of[[2,16,P0.straw],[3,15,P0.strawL],[1,17,P0.strawL],[2,25,P0.straw],[1,26,P0.strawL],[3,25,P0.burlapD],[2,19,P0.strawL],[3,21,P0.strawL],[1,22,P0.burlapD],[2,23,P0.strawL]])Q(Z+U,X,Y);Q(W<0?Z-1:Z+5,19,P0.straw),Q(W<0?Z-1:Z+5,22,P0.strawL)}let K=(Z,W,U,X)=>{$(Z+1,W,U-2,1,P0.ink),$(Z+1,W+X-1,U-2,1,P0.ink),$(Z,W+1,1,X-2,P0.ink),$(Z+U-1,W+1,1,X-2,P0.ink),$(Z+1,W+1,U-2,X-2,P0.burlap),$(Z+U-4,W+1,3,X-2,P0.burlapD),$(Z+1,W+X-3,U-2,2,P0.burlapD),$(Z+1,W+1,1,X-4,P0.burlapL),$(Z+1,W+1,U-6,1,P0.burlapL);for(let Y=W+2;Y<W+X-2;Y+=3)for(let G=Z+3+Y%2;G<Z+U-4;G+=4)Q(G,Y,P0.burlapD)};K(9,17,20,24);for(let Z=19;Z<36;Z++)for(let W=11;W<27;W++){let U=Math.hypot(W-18.5,Z-27);if(U>4&&U<5.4||U<1.9)Q(W,Z,W+Z<45?P0.redL:P0.red)}for(let Z=10;Z<28;Z++)Q(Z,36,Z&1?P0.woodL:P0.straw),Q(Z,37,Z&1?P0.woodD:P0.wood);for(let[Z,W,U]of[[11,41,P0.straw],[12,42,P0.strawL],[14,41,P0.strawL],[15,42,P0.straw],[23,41,P0.straw],[24,42,P0.strawL],[26,41,P0.straw],[13,43,P0.straw],[25,43,P0.straw]])Q(Z,W,U);K(10,1,18,16);for(let Z of[14,23])for(let W=-2;W<=2;W++)Q(Z+W,7+W,P0.ink),Q(Z-W,7+W,P0.ink);for(let Z=14;Z<24;Z++)Q(Z,12,Z&1?P0.ink:P0.burlapD);for(let Z of[15,18,21])Q(Z,11,P0.ink),Q(Z,13,P0.ink);for(let Z=12;Z<26;Z++)Q(Z,16,Z&1?P0.woodL:P0.straw),Q(Z,17,Z&1?P0.wood:P0.woodD);for(let[Z,W,U]of[[13,0,P0.straw],[15,0,P0.strawL],[18,0,P0.straw],[21,0,P0.strawL],[24,0,P0.straw],[9,4,P0.straw],[28,6,P0.straw],[8,7,P0.strawL],[29,3,P0.strawL]])Q(Z,W,U)})();var tY={flash:[P0.white,1],char:[WJ("#1a0c0e"),0.72],ice:[WJ("#a8e8ff"),0.72],shadow:[WJ("#3a1a70"),0.5],holy:[WJ("#fff4c0"),0.5],red:[WJ("#ff2040"),0.45],shock:[WJ("#8fd6ff"),0.6],poison:[WJ("#58c43a"),0.5]},WF=[P0.strawL,P0.straw,P0.straw,P0.burlapD,P0.burlapD];var LW=new Uint8Array(912),eY=new Uint32Array(912);M6.forEach((J,Q)=>[...J].forEach(($,K)=>{if($!==".")LW[Q*24+K]=1,eY[Q*24+K]=WJ(j8[$])}));var J5=new Int16Array(912).fill(-1);for(let J=0;J<38;J++)for(let Q=0;Q<24;Q++){let $=-1,K=1e9;for(let Z=Math.max(0,J-7);Z<Math.min(38,J+8);Z++)for(let W=Math.max(0,Q-7);W<Math.min(24,Q+8);W++){let U=(W-Q)*(W-Q)+(Z-J)*(Z-J);if(LW[Z*24+W]&&U<K)K=U,$=Z*24+W}J5[J*24+Q]=$}var z7={crouch:3,fx:11,fy:-21,bx:9,by:-21,ffx:7,fbx:-7};var A6={name:"Hit flash",desc:"The character takes damage: a white frame, then their own colors flushed red and blinking white, cooling off, while comic hit lines jab in at them.",tags:["impact","hit","damage","hurt","flash","blink","actor","comic","one-shot"],size:[80,64],origin:[40,54],duration:0.5,loop:!1,fps:30,bg:"ground",actor:2,options:{palette:["#14040a","#3a0a14","#6a101c","#a01824","#d42a30","#ff5a50","#ff9a8a"],lines:7,side:1,seed:17}},U$={x:-5,crouch:4,lean:-5,hx:-1,fx:8,fy:-33,bx:-11,by:-27,ffx:9,ffy:-7,fbx:-6},$5={onBody:!0,poses:[[-0.26,{...z7,x:0}],[0,U$,"snap"],[0.16,{...U$,x:-8,crouch:5}],[0.42,{...U$,x:-8,crouch:5,lean:-2,fx:9,fy:-22,bx:6,by:-20,ffy:-4}],[0.86,{...z7,x:0}]],hits:[{t:0,stop:0.07,shake:0.14,amp:2}]},K5=[[0.025,"white"],[0.058,"white2"],[0.125,"red"],[0.158,"rim"],[0.36,"cool"]];function Z5(J){let Q=X7(J.palette,7),$=new L6(J.seed),K=J.actor,Z=K.mask,W=K.pixels,U=J.side,[X,Y]=K.chest,G=X+U*12,N=Y-5,H=new F7;H.add(G,N,34,T9,0.6,0.1),H.add(X,Y,30,Q[4],0.5,0.35);let q=new Uint32Array(W.length),O=new Uint32Array(W.length);for(let R=0;R<W.length;R++){if(!W[R])continue;let C=KW(W[R]|4278190080);q[R]=Q[tJ(Math.round(2+C*5),2,6)],O[R]=S8(W[R]|4278190080,Q[4],0.55)}let E=Array.from({length:J.lines},(R,C)=>{return{a:-Math.PI-0.3+(C+$.range(0.25,0.75))/J.lines*(Math.PI+0.6),d:$.range(15,19),len:$.range(6,9),t0:$.range(0,0.04)}}),z=0,F=()=>{for(let[R,C]of K5)if(z<R)return C;return null},D=(R,C)=>R.mask(Z,K.x,K.y,(I,_)=>C(_*Z.w+I));return{update(R){z+=R,H.update(R)},draw(R){let C=F();if(C==="white"||C==="white2")D(R,()=>T9),R.outline(Z,K.x,K.y,C==="white"?Q[6]:Q[5]);else if(C==="red")D(R,(_)=>q[_]),R.outline(Z,K.x,K.y,Q[5]);else if(C==="rim")R.outline(Z,K.x,K.y,T9);else if(C==="cool"){let _=1-(z-0.158)/0.20199999999999999;if(D(R,(k)=>S8(W[k]|4278190080,O[k],_)),_>0.5)R.outline(Z,K.x,K.y,Q[4],(_-0.5)*2)}if(z<0.07){let _=z<0.035?1:1.3,k=z<0.035?0:1;for(let V=0;V<8;V++){let B=V/8*W7+0.2,w=(V%2?4:9)*_;R.line(G+Math.cos(B)*w*0.45*k,N+Math.sin(B)*w*0.45*k,G+Math.cos(B)*w,N+Math.sin(B)*w,(v)=>v<0.45&&!k?T9:v<0.75?Q[6]:Q[4])}if(!k)for(let[V,B]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])R.px(G+V,N+B,T9);R.glow(G,N,14,Q[6],0.5*(1-z/0.07))}for(let _ of E){let k=(z-_.t0)/0.16;if(k<0||k>=1)continue;let V=_.d-6*QW.outCubic(k),B=_.len*(1-k),w=Math.cos(_.a),v=Math.sin(_.a)*1.15;if(B<1)continue;let j=(2.8-1.6*k)/2,p=-v*j,f=w*j,b=X+w*(V+B),d=Y+v*(V+B),a=X+w*V,y=Y+v*V;R.poly([[a-w,y-v],[b+p*1.5+w,d+f*1.5+v],[b-p*1.5+w,d-f*1.5+v]],Q[3]),R.poly([[a,y],[b+p,d+f],[b-p,d-f]],k<0.5?T9:Q[6])}let I=Math.exp(-z/0.08);if(I>0.02)R.glow(X,Y,26,C==="white"||C==="white2"?T9:Q[5],0.35*I);H.draw(R)}}}var aW="188";var rW=0,v$=1,tW=2;var h6=1,eW=2,X6=3,Y6=0,dJ=1,I9=2,O8=0,x6=1,f$=2,b$=3,y$=4,JU=5;var G6=100,QU=101,$U=102,KU=103,ZU=104,WU=200,UU=201,XU=202,YU=203,GU=204,HU=205,NU=206,qU=207,OU=208,DU=209,FU=210,VU=211,EU=212,zU=213,LU=214,RU=0,MU=1,BU=2,h$=3,IU=4,CU=5,_U=6,kU=7,AU=0,wU=1,PU=2,C9=0,x$=1,g$=2,p$=3,m$=4,u$=5,l$=6,d$=7;var D8=301,J8=302,g6=303,p6=304,TU=1000,r7=1001,SU=1002,yJ=1003,t7=1004;var c$=1005;var $9=1006,jU=1007;var H6=1008;var O9=1009,vU=1010,fU=1011,m6=1012,n$=1013,Q8=1014,_9=1015,k9=1016,i$=1017,s$=1018,F8=1020,bU=35902,yU=35899,hU=1021,xU=1022,g9=1023,V8=1026,p9=1027,gU=1028,o$=1029,E8=1030,a$=1031;var r$=1033,e7=33776,JQ=33777,QQ=33778,$Q=33779,t$=35840,e$=35841,JK=35842,QK=35843,$K=36196,KK=37492,ZK=37496,WK=37488,UK=37489,KQ=37490,XK=37491,YK=37808,GK=37809,HK=37810,NK=37811,qK=37812,OK=37813,DK=37814,FK=37815,VK=37816,EK=37817,zK=37818,LK=37819,RK=37820,MK=37821,BK=36492,IK=36494,CK=36495,_K=36283,kK=36284,ZQ=36285,AK=36286;var wK=0,pU=1,z8="",WQ="srgb",PK="srgb-linear",TK="linear",FJ="srgb";var mU=512,uU=513,lU=514,SK=515,dU=516,cU=517,jK=518,vK=519;var fK="300 es",bK=2000;function W5(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var U5={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")U5.Float16Array=Float16Array;function X5(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function Z6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function nU(){let J=Z6("canvas");return J.style.display="block",J}var RW={},W6=null;function b6(...J){let Q="THREE."+J.shift();if(W6)W6("log",Q,...J);else console.log(Q,...J)}function iU(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function i0(...J){J=iU(J);let Q="THREE."+J.shift();if(W6)W6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function c0(...J){J=iU(J);let Q="THREE."+J.shift();if(W6)W6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function M9(...J){let Q=J.join(" ");if(Q in RW)return;RW[Q]=!0,i0(...J)}function sU(J,Q,$){return new Promise(function(K,Z){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:K()}}setTimeout(W,$)})}var oU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class m9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,W=K.length;Z<W;Z++)K[Z].call(this,J);J.target=null}}}var fJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Y$=Math.PI/180,a7=180/Math.PI;function L8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(fJ[J&255]+fJ[J>>8&255]+fJ[J>>16&255]+fJ[J>>24&255]+"-"+fJ[Q&255]+fJ[Q>>8&255]+"-"+fJ[Q>>16&15|64]+fJ[Q>>24&255]+"-"+fJ[$&63|128]+fJ[$>>8&255]+"-"+fJ[$>>16&255]+fJ[$>>24&255]+fJ[K&255]+fJ[K>>8&255]+fJ[K>>16&255]+fJ[K>>24&255]).toLowerCase()}function YJ(J,Q,$){return Math.max(Q,Math.min($,J))}function Y5(J,Q){return(J%Q+Q)%Q}function G$(J,Q,$){return(1-$)*J+$*Q}function UQ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function XQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aU(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=XQ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function rU(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=XQ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class t0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=YJ(this.x,J.x,Q.x),this.y=YJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=YJ(this.x,J,Q),this.y=YJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(YJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(YJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,W=this.y-J.y;return this.x=Z*$-W*K+J.x,this.y=Z*K+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class u9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,W,U){let X=$[K+0],Y=$[K+1],G=$[K+2],N=$[K+3],H=Z[W+0],q=Z[W+1],O=Z[W+2],E=Z[W+3];if(N!==E||X!==H||Y!==q||G!==O){let z=X*H+Y*q+G*O+N*E;if(z<0)H=-H,q=-q,O=-O,E=-E,z=-z;let F=1-U;if(z<0.9995){let D=Math.acos(z),R=Math.sin(D);F=Math.sin(F*D)/R,U=Math.sin(U*D)/R,X=X*F+H*U,Y=Y*F+q*U,G=G*F+O*U,N=N*F+E*U}else{X=X*F+H*U,Y=Y*F+q*U,G=G*F+O*U,N=N*F+E*U;let D=1/Math.sqrt(X*X+Y*Y+G*G+N*N);X*=D,Y*=D,G*=D,N*=D}}J[Q]=X,J[Q+1]=Y,J[Q+2]=G,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,K,Z,W){let U=$[K],X=$[K+1],Y=$[K+2],G=$[K+3],N=Z[W],H=Z[W+1],q=Z[W+2],O=Z[W+3];return J[Q]=U*O+G*N+X*q-Y*H,J[Q+1]=X*O+G*H+Y*N-U*q,J[Q+2]=Y*O+G*q+U*H-X*N,J[Q+3]=G*O-U*N-X*H-Y*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:W}=J,U=Math.cos,X=Math.sin,Y=U($/2),G=U(K/2),N=U(Z/2),H=X($/2),q=X(K/2),O=X(Z/2);switch(W){case"XYZ":this._x=H*G*N+Y*q*O,this._y=Y*q*N-H*G*O,this._z=Y*G*O+H*q*N,this._w=Y*G*N-H*q*O;break;case"YXZ":this._x=H*G*N+Y*q*O,this._y=Y*q*N-H*G*O,this._z=Y*G*O-H*q*N,this._w=Y*G*N+H*q*O;break;case"ZXY":this._x=H*G*N-Y*q*O,this._y=Y*q*N+H*G*O,this._z=Y*G*O+H*q*N,this._w=Y*G*N-H*q*O;break;case"ZYX":this._x=H*G*N-Y*q*O,this._y=Y*q*N+H*G*O,this._z=Y*G*O-H*q*N,this._w=Y*G*N+H*q*O;break;case"YZX":this._x=H*G*N+Y*q*O,this._y=Y*q*N+H*G*O,this._z=Y*G*O-H*q*N,this._w=Y*G*N-H*q*O;break;case"XZY":this._x=H*G*N-Y*q*O,this._y=Y*q*N-H*G*O,this._z=Y*G*O+H*q*N,this._w=Y*G*N+H*q*O;break;default:i0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],W=Q[1],U=Q[5],X=Q[9],Y=Q[2],G=Q[6],N=Q[10],H=$+U+N;if(H>0){let q=0.5/Math.sqrt(H+1);this._w=0.25/q,this._x=(G-X)*q,this._y=(Z-Y)*q,this._z=(W-K)*q}else if($>U&&$>N){let q=2*Math.sqrt(1+$-U-N);this._w=(G-X)/q,this._x=0.25*q,this._y=(K+W)/q,this._z=(Z+Y)/q}else if(U>N){let q=2*Math.sqrt(1+U-$-N);this._w=(Z-Y)/q,this._x=(K+W)/q,this._y=0.25*q,this._z=(X+G)/q}else{let q=2*Math.sqrt(1+N-$-U);this._w=(W-K)/q,this._x=(Z+Y)/q,this._y=(X+G)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(YJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:W}=J,U=Q._x,X=Q._y,Y=Q._z,G=Q._w;return this._x=$*G+W*U+K*Y-Z*X,this._y=K*G+W*X+Z*U-$*Y,this._z=Z*G+W*Y+$*X-K*U,this._w=W*G-$*U-K*X-Z*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:W}=J,U=this.dot(J);if(U<0)$=-$,K=-K,Z=-Z,W=-W,U=-U;let X=1-Q;if(U<0.9995){let Y=Math.acos(U),G=Math.sin(Y);X=Math.sin(X*Y)/G,Q=Math.sin(Q*Y)/G,this._x=this._x*X+$*Q,this._y=this._y*X+K*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+W*Q,this._onChangeCallback()}else this._x=this._x*X+$*Q,this._y=this._y*X+K*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class l{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(MW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(MW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,W=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*W,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*W,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,W=J.y,U=J.z,X=J.w,Y=2*(W*K-U*$),G=2*(U*Q-Z*K),N=2*(Z*$-W*Q);return this.x=Q+X*Y+W*N-U*G,this.y=$+X*G+U*Y-Z*N,this.z=K+X*N+Z*G-W*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=YJ(this.x,J.x,Q.x),this.y=YJ(this.y,J.y,Q.y),this.z=YJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=YJ(this.x,J,Q),this.y=YJ(this.y,J,Q),this.z=YJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(YJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,W=Q.x,U=Q.y,X=Q.z;return this.x=K*X-Z*U,this.y=Z*W-$*X,this.z=$*U-K*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return H$.copy(this).projectOnVector(J),this.sub(H$)}reflect(J){return this.sub(H$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(YJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var H$=new l,MW=new u9;class r0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,W,U,X,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,W,U,X,Y)}set(J,Q,$,K,Z,W,U,X,Y){let G=this.elements;return G[0]=J,G[1]=K,G[2]=U,G[3]=Q,G[4]=Z,G[5]=X,G[6]=$,G[7]=W,G[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,W=$[0],U=$[3],X=$[6],Y=$[1],G=$[4],N=$[7],H=$[2],q=$[5],O=$[8],E=K[0],z=K[3],F=K[6],D=K[1],R=K[4],C=K[7],I=K[2],_=K[5],k=K[8];return Z[0]=W*E+U*D+X*I,Z[3]=W*z+U*R+X*_,Z[6]=W*F+U*C+X*k,Z[1]=Y*E+G*D+N*I,Z[4]=Y*z+G*R+N*_,Z[7]=Y*F+G*C+N*k,Z[2]=H*E+q*D+O*I,Z[5]=H*z+q*R+O*_,Z[8]=H*F+q*C+O*k,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],U=J[5],X=J[6],Y=J[7],G=J[8];return Q*W*G-Q*U*Y-$*Z*G+$*U*X+K*Z*Y-K*W*X}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],U=J[5],X=J[6],Y=J[7],G=J[8],N=G*W-U*Y,H=U*X-G*Z,q=Y*Z-W*X,O=Q*N+$*H+K*q;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/O;return J[0]=N*E,J[1]=(K*Y-G*$)*E,J[2]=(U*$-K*W)*E,J[3]=H*E,J[4]=(G*Q-K*X)*E,J[5]=(K*Z-U*Q)*E,J[6]=q*E,J[7]=($*X-Y*Q)*E,J[8]=(W*Q-$*Z)*E,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,W,U){let X=Math.cos(Z),Y=Math.sin(Z);return this.set($*X,$*Y,-$*(X*W+Y*U)+W+J,-K*Y,K*X,-K*(-Y*W+X*U)+U+Q,0,0,1),this}scale(J,Q){return M9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(N$.makeScale(J,Q)),this}rotate(J){return M9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(N$.makeRotation(-J)),this}translate(J,Q){return M9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(N$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var N$=new r0,BW=new r0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),IW=new r0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function G5(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,W,U){if(this.enabled===!1||W===U||!W||!U)return Z;if(this.spaces[W].transfer==="srgb")Z.r=x9(Z.r),Z.g=x9(Z.g),Z.b=x9(Z.b);if(this.spaces[W].primaries!==this.spaces[U].primaries)Z.applyMatrix3(this.spaces[W].toXYZ),Z.applyMatrix3(this.spaces[U].fromXYZ);if(this.spaces[U].transfer==="srgb")Z.r=K6(Z.r),Z.g=K6(Z.g),Z.b=K6(Z.b);return Z},workingToColorSpace:function(Z,W){return this.convert(Z,this.workingColorSpace,W)},colorSpaceToWorking:function(Z,W){return this.convert(Z,W,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,W=this.workingColorSpace){return Z.fromArray(this.spaces[W].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,W,U){return Z.copy(this.spaces[U].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:BW,fromXYZ:IW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:BW,fromXYZ:IW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var XJ=G5();function x9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function K6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var x8;class yK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(x8===void 0)x8=Z6("canvas");x8.width=J.width,x8.height=J.height;let K=x8.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=x8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=Z6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let W=0;W<Z.length;W++)Z[W]=x9(Z[W]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(x9(Q[$]/255)*255);else Q[$]=x9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return i0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var H5=0;class u6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H5++}),this.uuid=L8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let W=0,U=K.length;W<U;W++)if(K[W].isDataTexture)Z.push(q$(K[W].image));else Z.push(q$(K[W]))}else Z=q$(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function q$(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return yK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return i0("Texture: Unable to serialize Texture."),{}}var N5=0,O$=new l;class SJ extends m9{constructor(J=SJ.DEFAULT_IMAGE,Q=SJ.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,W=1008,U=1023,X=1009,Y=SJ.DEFAULT_ANISOTROPY,G=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:N5++}),this.uuid=L8(),this.name="",this.source=new u6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=W,this.anisotropy=Y,this.format=U,this.internalFormat=null,this.type=X,this.offset=new t0(0,0),this.repeat=new t0(1,1),this.center=new t0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new r0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=G,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(O$).x}get height(){return this.source.getSize(O$).y}get depth(){return this.source.getSize(O$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){i0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){i0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}SJ.DEFAULT_IMAGE=null;SJ.DEFAULT_MAPPING=300;SJ.DEFAULT_ANISOTROPY=1;class EJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*K+W[12]*Z,this.y=W[1]*Q+W[5]*$+W[9]*K+W[13]*Z,this.z=W[2]*Q+W[6]*$+W[10]*K+W[14]*Z,this.w=W[3]*Q+W[7]*$+W[11]*K+W[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=YJ(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,W=0.01,U=0.1,X=J.elements,Y=X[0],G=X[4],N=X[8],H=X[1],q=X[5],O=X[9],E=X[2],z=X[6],F=X[10];if(Math.abs(G-H)<0.01&&Math.abs(N-E)<0.01&&Math.abs(O-z)<0.01){if(Math.abs(G+H)<0.1&&Math.abs(N+E)<0.1&&Math.abs(O+z)<0.1&&Math.abs(Y+q+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let R=(Y+1)/2,C=(q+1)/2,I=(F+1)/2,_=(G+H)/4,k=(N+E)/4,V=(O+z)/4;if(R>C&&R>I)if(R<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(R),K=_/$,Z=k/$;else if(C>I)if(C<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(C),$=_/K,Z=V/K;else if(I<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(I),$=k/Z,K=V/Z;return this.set($,K,Z,Q),this}let D=Math.sqrt((z-O)*(z-O)+(N-E)*(N-E)+(H-G)*(H-G));if(Math.abs(D)<0.001)D=1;return this.x=(z-O)/D,this.y=(N-E)/D,this.z=(H-G)/D,this.w=Math.acos((Y+q+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=YJ(this.x,J.x,Q.x),this.y=YJ(this.y,J.y,Q.y),this.z=YJ(this.z,J.z,Q.z),this.w=YJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=YJ(this.x,J,Q),this.y=YJ(this.y,J,Q),this.z=YJ(this.z,J,Q),this.w=YJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(YJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hK extends m9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new EJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new EJ(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new SJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,W=this.textures.length;Z<W;Z++){let U=this.textures[Z],X=U.images?U.images[0]:U.image;if(X.width=J,X.height=Q,X.depth=$,U.isData3DTexture!==!0)U.isArrayTexture=X.depth>1}let K=this._depthTexture;if(this.textures.length===0&&K!==null&&K.renderTarget===this)K.image.width=J,K.image.height=Q,K.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new u6(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class K9 extends hK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class YQ extends SJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class xK extends SJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class RJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,W,U,X,Y,G,N,H,q,O,E,z){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,W,U,X,Y,G,N,H,q,O,E,z)}set(J,Q,$,K,Z,W,U,X,Y,G,N,H,q,O,E,z){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=K,F[1]=Z,F[5]=W,F[9]=U,F[13]=X,F[2]=Y,F[6]=G,F[10]=N,F[14]=H,F[3]=q,F[7]=O,F[11]=E,F[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new RJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/g8.setFromMatrixColumn(J,0).length(),Z=1/g8.setFromMatrixColumn(J,1).length(),W=1/g8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,W=Math.cos($),U=Math.sin($),X=Math.cos(K),Y=Math.sin(K),G=Math.cos(Z),N=Math.sin(Z);if(J.order==="XYZ"){let H=W*G,q=W*N,O=U*G,E=U*N;Q[0]=X*G,Q[4]=-X*N,Q[8]=Y,Q[1]=q+O*Y,Q[5]=H-E*Y,Q[9]=-U*X,Q[2]=E-H*Y,Q[6]=O+q*Y,Q[10]=W*X}else if(J.order==="YXZ"){let H=X*G,q=X*N,O=Y*G,E=Y*N;Q[0]=H+E*U,Q[4]=O*U-q,Q[8]=W*Y,Q[1]=W*N,Q[5]=W*G,Q[9]=-U,Q[2]=q*U-O,Q[6]=E+H*U,Q[10]=W*X}else if(J.order==="ZXY"){let H=X*G,q=X*N,O=Y*G,E=Y*N;Q[0]=H-E*U,Q[4]=-W*N,Q[8]=O+q*U,Q[1]=q+O*U,Q[5]=W*G,Q[9]=E-H*U,Q[2]=-W*Y,Q[6]=U,Q[10]=W*X}else if(J.order==="ZYX"){let H=W*G,q=W*N,O=U*G,E=U*N;Q[0]=X*G,Q[4]=O*Y-q,Q[8]=H*Y+E,Q[1]=X*N,Q[5]=E*Y+H,Q[9]=q*Y-O,Q[2]=-Y,Q[6]=U*X,Q[10]=W*X}else if(J.order==="YZX"){let H=W*X,q=W*Y,O=U*X,E=U*Y;Q[0]=X*G,Q[4]=E-H*N,Q[8]=O*N+q,Q[1]=N,Q[5]=W*G,Q[9]=-U*G,Q[2]=-Y*G,Q[6]=q*N+O,Q[10]=H-E*N}else if(J.order==="XZY"){let H=W*X,q=W*Y,O=U*X,E=U*Y;Q[0]=X*G,Q[4]=-N,Q[8]=Y*G,Q[1]=H*N+E,Q[5]=W*G,Q[9]=q*N-O,Q[2]=O*N-q,Q[6]=U*G,Q[10]=E*N+H}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(q5,J,O5)}lookAt(J,Q,$){let K=this.elements;if(nJ.subVectors(J,Q),nJ.lengthSq()===0)nJ.z=1;if(nJ.normalize(),o9.crossVectors($,nJ),o9.lengthSq()===0){if(Math.abs($.z)===1)nJ.x+=0.0001;else nJ.z+=0.0001;nJ.normalize(),o9.crossVectors($,nJ)}return o9.normalize(),L7.crossVectors(nJ,o9),K[0]=o9.x,K[4]=L7.x,K[8]=nJ.x,K[1]=o9.y,K[5]=L7.y,K[9]=nJ.y,K[2]=o9.z,K[6]=L7.z,K[10]=nJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,W=$[0],U=$[4],X=$[8],Y=$[12],G=$[1],N=$[5],H=$[9],q=$[13],O=$[2],E=$[6],z=$[10],F=$[14],D=$[3],R=$[7],C=$[11],I=$[15],_=K[0],k=K[4],V=K[8],B=K[12],w=K[1],v=K[5],j=K[9],p=K[13],f=K[2],b=K[6],d=K[10],a=K[14],y=K[3],t=K[7],c=K[11],r=K[15];return Z[0]=W*_+U*w+X*f+Y*y,Z[4]=W*k+U*v+X*b+Y*t,Z[8]=W*V+U*j+X*d+Y*c,Z[12]=W*B+U*p+X*a+Y*r,Z[1]=G*_+N*w+H*f+q*y,Z[5]=G*k+N*v+H*b+q*t,Z[9]=G*V+N*j+H*d+q*c,Z[13]=G*B+N*p+H*a+q*r,Z[2]=O*_+E*w+z*f+F*y,Z[6]=O*k+E*v+z*b+F*t,Z[10]=O*V+E*j+z*d+F*c,Z[14]=O*B+E*p+z*a+F*r,Z[3]=D*_+R*w+C*f+I*y,Z[7]=D*k+R*v+C*b+I*t,Z[11]=D*V+R*j+C*d+I*c,Z[15]=D*B+R*p+C*a+I*r,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],W=J[1],U=J[5],X=J[9],Y=J[13],G=J[2],N=J[6],H=J[10],q=J[14],O=J[3],E=J[7],z=J[11],F=J[15],D=X*q-Y*H,R=U*q-Y*N,C=U*H-X*N,I=W*q-Y*G,_=W*H-X*G,k=W*N-U*G;return Q*(E*D-z*R+F*C)-$*(O*D-z*I+F*_)+K*(O*R-E*I+F*k)-Z*(O*C-E*_+z*k)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],W=J[5],U=J[9],X=J[2],Y=J[6],G=J[10];return Q*(W*G-U*Y)-$*(Z*G-U*X)+K*(Z*Y-W*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],U=J[5],X=J[6],Y=J[7],G=J[8],N=J[9],H=J[10],q=J[11],O=J[12],E=J[13],z=J[14],F=J[15],D=Q*U-$*W,R=Q*X-K*W,C=Q*Y-Z*W,I=$*X-K*U,_=$*Y-Z*U,k=K*Y-Z*X,V=G*E-N*O,B=G*z-H*O,w=G*F-q*O,v=N*z-H*E,j=N*F-q*E,p=H*F-q*z,f=D*p-R*j+C*v+I*w-_*B+k*V;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/f;return J[0]=(U*p-X*j+Y*v)*b,J[1]=(K*j-$*p-Z*v)*b,J[2]=(E*k-z*_+F*I)*b,J[3]=(H*_-N*k-q*I)*b,J[4]=(X*w-W*p-Y*B)*b,J[5]=(Q*p-K*w+Z*B)*b,J[6]=(z*C-O*k-F*R)*b,J[7]=(G*k-H*C+q*R)*b,J[8]=(W*j-U*w+Y*V)*b,J[9]=($*w-Q*j-Z*V)*b,J[10]=(O*_-E*C+F*D)*b,J[11]=(N*C-G*_-q*D)*b,J[12]=(U*B-W*v-X*V)*b,J[13]=(Q*v-$*B+K*V)*b,J[14]=(E*R-O*I-z*D)*b,J[15]=(G*I-N*R+H*D)*b,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,W=J.x,U=J.y,X=J.z,Y=Z*W,G=Z*U;return this.set(Y*W+$,Y*U-K*X,Y*X+K*U,0,Y*U+K*X,G*U+$,G*X-K*W,0,Y*X-K*U,G*X+K*W,Z*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,W){return this.set(1,$,Z,0,J,1,W,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,W=Q._y,U=Q._z,X=Q._w,Y=Z+Z,G=W+W,N=U+U,H=Z*Y,q=Z*G,O=Z*N,E=W*G,z=W*N,F=U*N,D=X*Y,R=X*G,C=X*N,I=$.x,_=$.y,k=$.z;return K[0]=(1-(E+F))*I,K[1]=(q+C)*I,K[2]=(O-R)*I,K[3]=0,K[4]=(q-C)*_,K[5]=(1-(H+F))*_,K[6]=(z+D)*_,K[7]=0,K[8]=(O+R)*k,K[9]=(z-D)*k,K[10]=(1-(H+E))*k,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let W=g8.set(K[0],K[1],K[2]).length(),U=g8.set(K[4],K[5],K[6]).length(),X=g8.set(K[8],K[9],K[10]).length();if(Z<0)W=-W;G9.copy(this);let Y=1/W,G=1/U,N=1/X;return G9.elements[0]*=Y,G9.elements[1]*=Y,G9.elements[2]*=Y,G9.elements[4]*=G,G9.elements[5]*=G,G9.elements[6]*=G,G9.elements[8]*=N,G9.elements[9]*=N,G9.elements[10]*=N,Q.setFromRotationMatrix(G9),$.x=W,$.y=U,$.z=X,this}makePerspective(J,Q,$,K,Z,W,U=2000,X=!1){let Y=this.elements,G=2*Z/(Q-J),N=2*Z/($-K),H=(Q+J)/(Q-J),q=($+K)/($-K),O,E;if(X)O=Z/(W-Z),E=W*Z/(W-Z);else if(U===2000)O=-(W+Z)/(W-Z),E=-2*W*Z/(W-Z);else if(U===2001)O=-W/(W-Z),E=-W*Z/(W-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+U);return Y[0]=G,Y[4]=0,Y[8]=H,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=q,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=O,Y[14]=E,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,K,Z,W,U=2000,X=!1){let Y=this.elements,G=2/(Q-J),N=2/($-K),H=-(Q+J)/(Q-J),q=-($+K)/($-K),O,E;if(X)O=1/(W-Z),E=W/(W-Z);else if(U===2000)O=-2/(W-Z),E=-(W+Z)/(W-Z);else if(U===2001)O=-1/(W-Z),E=-Z/(W-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+U);return Y[0]=G,Y[4]=0,Y[8]=0,Y[12]=H,Y[1]=0,Y[5]=N,Y[9]=0,Y[13]=q,Y[2]=0,Y[6]=0,Y[10]=O,Y[14]=E,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var g8=new l,G9=new RJ,q5=new l(0,0,0),O5=new l(1,1,1),o9=new l,L7=new l,nJ=new l,CW=new RJ,_W=new u9;class e9{constructor(J=0,Q=0,$=0,K=e9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],W=K[4],U=K[8],X=K[1],Y=K[5],G=K[9],N=K[2],H=K[6],q=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(YJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-G,q),this._z=Math.atan2(-W,Z);else this._x=Math.atan2(H,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-YJ(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(U,q),this._z=Math.atan2(X,Y);else this._y=Math.atan2(-N,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(YJ(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(-N,q),this._z=Math.atan2(-W,Y);else this._y=0,this._z=Math.atan2(X,Z);break;case"ZYX":if(this._y=Math.asin(-YJ(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(H,q),this._z=Math.atan2(X,Z);else this._x=0,this._z=Math.atan2(-W,Y);break;case"YZX":if(this._z=Math.asin(YJ(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-G,Y),this._y=Math.atan2(-N,Z);else this._x=0,this._y=Math.atan2(U,q);break;case"XZY":if(this._z=Math.asin(-YJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(H,Y),this._y=Math.atan2(U,Z);else this._x=Math.atan2(-G,q),this._y=0;break;default:i0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return CW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(CW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return _W.setFromEuler(this),this.setFromQuaternion(_W,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}e9.DEFAULT_ORDER="XYZ";class GQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var D5=0,kW=new l,p8=new u9,v9=new RJ,R7=new l,w6=new l,F5=new l,V5=new u9,AW=new l(1,0,0),wW=new l(0,1,0),PW=new l(0,0,1),TW={type:"added"},E5={type:"removed"},m8={type:"childadded",child:null},D$={type:"childremoved",child:null},F$=!0,V$=!0;class Z9 extends m9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:D5++}),this.uuid=L8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Z9.DEFAULT_UP.clone();let J=new l,Q=new e9,$=new u9,K=new l(1,1,1);function Z(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new RJ},normalMatrix:{value:new r0}}),this.matrix=new RJ,this.matrixWorld=new RJ,this.matrixAutoUpdate=F$,this.matrixWorldAutoUpdate=V$,this.matrixWorldNeedsUpdate=!1,this.layers=new GQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return p8.setFromAxisAngle(J,Q),this.quaternion.multiply(p8),this}rotateOnWorldAxis(J,Q){return p8.setFromAxisAngle(J,Q),this.quaternion.premultiply(p8),this}rotateX(J){return this.rotateOnAxis(AW,J)}rotateY(J){return this.rotateOnAxis(wW,J)}rotateZ(J){return this.rotateOnAxis(PW,J)}translateOnAxis(J,Q){return kW.copy(J).applyQuaternion(this.quaternion),this.position.add(kW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(AW,J)}translateY(J){return this.translateOnAxis(wW,J)}translateZ(J){return this.translateOnAxis(PW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(v9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)R7.copy(J);else R7.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),w6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)v9.lookAt(w6,R7,this.up);else v9.lookAt(R7,w6,this.up);if(this.quaternion.setFromRotationMatrix(v9),K)v9.extractRotation(K.matrixWorld),p8.setFromRotationMatrix(v9),this.quaternion.premultiply(p8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return c0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(TW),m8.child=J,this.dispatchEvent(m8),m8.child=null;else c0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(E5),D$.child=J,this.dispatchEvent(D$),D$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),v9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),v9.multiply(J.parent.matrixWorld);return J.applyMatrix4(v9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(TW),m8.child=J,this.dispatchEvent(m8),m8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,W=K.length;Z<W;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(w6,J,F5),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(w6,V5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null){if(K.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let W=0,U=Z.length;W<U;W++)Z[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,K.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)K.count=this.count;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)K.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((U)=>({...U,boundingBox:U.boundingBox?U.boundingBox.toJSON():void 0,boundingSphere:U.boundingSphere?U.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((U)=>({...U})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(U,X){if(U[X.uuid]===void 0)U[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let U=this.geometry.parameters;if(U!==void 0&&U.shapes!==void 0){let X=U.shapes;if(Array.isArray(X))for(let Y=0,G=X.length;Y<G;Y++){let N=X[Y];Z(J.shapes,N)}else Z(J.shapes,X)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let U=[];for(let X=0,Y=this.material.length;X<Y;X++)U.push(Z(J.materials,this.material[X]));K.material=U}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let U=0;U<this.children.length;U++)K.children.push(this.children[U].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let U=0;U<this.animations.length;U++){let X=this.animations[U];K.animations.push(Z(J.animations,X))}}if(Q){let U=W(J.geometries),X=W(J.materials),Y=W(J.textures),G=W(J.images),N=W(J.shapes),H=W(J.skeletons),q=W(J.animations),O=W(J.nodes);if(U.length>0)$.geometries=U;if(X.length>0)$.materials=X;if(Y.length>0)$.textures=Y;if(G.length>0)$.images=G;if(N.length>0)$.shapes=N;if(H.length>0)$.skeletons=H;if(q.length>0)$.animations=q;if(O.length>0)$.nodes=O}return $.object=K,$;function W(U){let X=[];for(let Y in U){let G=U[Y];delete G.metadata,X.push(G)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return M9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),F$}static set DEFAULT_MATRIX_AUTO_UPDATE(J){M9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),F$=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return M9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),V$}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){M9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),V$=J}}Z9.DEFAULT_UP=new l(0,1,0);class $6 extends Z9{constructor(){super();this.isGroup=!0,this.type="Group"}}var z5={type:"move"};class l6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new $6,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new $6,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new l,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new l;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new $6,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new l,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new l,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,W=null,U=this._targetRay,X=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){W=!0;for(let E of J.hand.values()){let z=Q.getJointPose(E,$),F=this._getHandJoint(Y,E);if(z!==null)F.matrix.fromArray(z.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=z.radius;F.visible=z!==null}let G=Y.joints["index-finger-tip"],N=Y.joints["thumb-tip"],H=G.position.distanceTo(N.position),q=0.02,O=0.005;if(Y.inputState.pinching&&H>q+O)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&H<=q-O)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(U!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1;this.dispatchEvent(z5)}}}if(U!==null)U.visible=K!==null;if(X!==null)X.visible=Z!==null;if(Y!==null)Y.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new $6;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var tU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},H9={h:0,s:0,l:0},Y8={h:0,s:0,l:0};function E$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class a0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,XJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=XJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,XJ.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=XJ.workingColorSpace){if(J=Y5(J,1),Q=YJ(Q,0,1),$=YJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-Z;this.r=E$(W,Z,J+0.3333333333333333),this.g=E$(W,Z,J),this.b=E$(W,Z,J-0.3333333333333333)}return XJ.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)i0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,W=K[1],U=K[2];switch(W){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(U))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(U))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(U))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:i0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],W=Z.length;if(W===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(Z,16),Q);else i0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=tU[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else i0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=x9(J.r),this.g=x9(J.g),this.b=x9(J.b),this}copyLinearToSRGB(J){return this.r=K6(J.r),this.g=K6(J.g),this.b=K6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return XJ.workingToColorSpace(bJ.copy(this),J),Math.round(YJ(bJ.r*255,0,255))*65536+Math.round(YJ(bJ.g*255,0,255))*256+Math.round(YJ(bJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=XJ.workingColorSpace){XJ.workingToColorSpace(bJ.copy(this),Q);let{r:$,g:K,b:Z}=bJ,W=Math.max($,K,Z),U=Math.min($,K,Z),X,Y,G=(U+W)/2;if(U===W)X=0,Y=0;else{let N=W-U;switch(Y=G<=0.5?N/(W+U):N/(2-W-U),W){case $:X=(K-Z)/N+(K<Z?6:0);break;case K:X=(Z-$)/N+2;break;case Z:X=($-K)/N+4;break}X/=6}return J.h=X,J.s=Y,J.l=G,J}getRGB(J,Q=XJ.workingColorSpace){return XJ.workingToColorSpace(bJ.copy(this),Q),J.r=bJ.r,J.g=bJ.g,J.b=bJ.b,J}getStyle(J="srgb"){XJ.workingToColorSpace(bJ.copy(this),J);let{r:Q,g:$,b:K}=bJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(H9),this.setHSL(H9.h+J,H9.s+Q,H9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(H9),J.getHSL(Y8),H9.s===0)H9.h=Y8.h;if(Y8.s===0)Y8.h=H9.h;let $=G$(H9.h,Y8.h,Q),K=G$(H9.s,Y8.s,Q),Z=G$(H9.l,Y8.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var bJ=new a0;a0.NAMES=tU;class HQ extends Z9{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new e9,this.environmentIntensity=1,this.environmentRotation=new e9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var N9=new l,f9=new l,z$=new l,b9=new l,u8=new l,l8=new l,SW=new l,L$=new l,R$=new l,M$=new l,B$=new EJ,I$=new EJ,C$=new EJ;class R9{constructor(J=new l,Q=new l,$=new l){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),N9.subVectors(J,Q),K.cross(N9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){N9.subVectors(K,Q),f9.subVectors($,Q),z$.subVectors(J,Q);let W=N9.dot(N9),U=N9.dot(f9),X=N9.dot(z$),Y=f9.dot(f9),G=f9.dot(z$),N=W*Y-U*U;if(N===0)return Z.set(0,0,0),null;let H=1/N,q=(Y*X-U*G)*H,O=(W*G-U*X)*H;return Z.set(1-q-O,O,q)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,b9)===null)return!1;return b9.x>=0&&b9.y>=0&&b9.x+b9.y<=1}static getInterpolation(J,Q,$,K,Z,W,U,X){if(this.getBarycoord(J,Q,$,K,b9)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(Z,b9.x),X.addScaledVector(W,b9.y),X.addScaledVector(U,b9.z),X}static getInterpolatedAttribute(J,Q,$,K,Z,W){return B$.setScalar(0),I$.setScalar(0),C$.setScalar(0),B$.fromBufferAttribute(J,Q),I$.fromBufferAttribute(J,$),C$.fromBufferAttribute(J,K),W.setScalar(0),W.addScaledVector(B$,Z.x),W.addScaledVector(I$,Z.y),W.addScaledVector(C$,Z.z),W}static isFrontFacing(J,Q,$,K){return N9.subVectors($,Q),f9.subVectors(J,Q),N9.cross(f9).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return N9.subVectors(this.c,this.b),f9.subVectors(this.a,this.b),N9.cross(f9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return R9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return R9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return R9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return R9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return R9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,W,U;u8.subVectors(K,$),l8.subVectors(Z,$),L$.subVectors(J,$);let X=u8.dot(L$),Y=l8.dot(L$);if(X<=0&&Y<=0)return Q.copy($);R$.subVectors(J,K);let G=u8.dot(R$),N=l8.dot(R$);if(G>=0&&N<=G)return Q.copy(K);let H=X*N-G*Y;if(H<=0&&X>=0&&G<=0&&X-G>0)return W=X/(X-G),Q.copy($).addScaledVector(u8,W);M$.subVectors(J,Z);let q=u8.dot(M$),O=l8.dot(M$);if(O>=0&&q<=O)return Q.copy(Z);let E=q*Y-X*O;if(E<=0&&Y>=0&&O<=0)return U=Y/(Y-O),Q.copy($).addScaledVector(l8,U);let z=G*O-q*N;if(z<=0&&N-G>=0&&q-O>=0)return SW.subVectors(Z,K),U=(N-G)/(N-G+(q-O)),Q.copy(K).addScaledVector(SW,U);let F=1/(z+E+H);return W=E*F,U=H*F,Q.copy($).addScaledVector(u8,W).addScaledVector(l8,U)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class R8{constructor(J=new l(1/0,1/0,1/0),Q=new l(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(q9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(q9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=q9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,U=Z.count;W<U;W++){if(J.isMesh===!0)J.getVertexPosition(W,q9);else q9.fromBufferAttribute(Z,W);q9.applyMatrix4(J.matrixWorld),this.expandByPoint(q9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();M7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();M7.copy($.boundingBox)}M7.applyMatrix4(J.matrixWorld),this.union(M7)}}let K=J.children;for(let Z=0,W=K.length;Z<W;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,q9),q9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(P6),B7.subVectors(this.max,P6),d8.subVectors(J.a,P6),c8.subVectors(J.b,P6),n8.subVectors(J.c,P6),!_$(L5,d8,c8,n8,B7))return!1;a9.subVectors(c8,d8),r9.subVectors(n8,c8),G8.subVectors(d8,n8);let Q=[0,-a9.z,a9.y,0,-r9.z,r9.y,0,-G8.z,G8.y,a9.z,0,-a9.x,r9.z,0,-r9.x,G8.z,0,-G8.x,-a9.y,a9.x,0,-r9.y,r9.x,0,-G8.y,G8.x,0];if(!_$(Q,d8,c8,n8,B7))return!1;return I7.crossVectors(a9,r9),Q=[I7.x,I7.y,I7.z],_$(Q,d8,c8,n8,B7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,q9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(q9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return y9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),y9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),y9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),y9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),y9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),y9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),y9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),y9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(y9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var y9=[new l,new l,new l,new l,new l,new l,new l,new l],q9=new l,M7=new R8,d8=new l,c8=new l,n8=new l,a9=new l,r9=new l,G8=new l,P6=new l,B7=new l,I7=new l,H8=new l,L5=[1,0,0,0,1,0,0,0,1];function _$(J,Q,$,K,Z){for(let W=0,U=J.length-3;W<=U;W+=3){H8.fromArray(J,W);let X=Z.x*Math.abs(H8.x)+Z.y*Math.abs(H8.y)+Z.z*Math.abs(H8.z),Y=Q.dot(H8),G=$.dot(H8),N=K.dot(H8);if(Math.max(-Math.max(Y,G,N),Math.min(Y,G,N))>X)return!1}return!0}var _J=new l,C7=new t0,R5=0;class B9 extends m9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?XQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)C7.fromBufferAttribute(this,Q),C7.applyMatrix3(J),this.setXY(Q,C7.x,C7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)_J.fromBufferAttribute(this,Q),_J.applyMatrix3(J),this.setXYZ(Q,_J.x,_J.y,_J.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)_J.fromBufferAttribute(this,Q),_J.applyMatrix4(J),this.setXYZ(Q,_J.x,_J.y,_J.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)_J.fromBufferAttribute(this,Q),_J.applyNormalMatrix(J),this.setXYZ(Q,_J.x,_J.y,_J.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)_J.fromBufferAttribute(this,Q),_J.transformDirection(J),this.setXYZ(Q,_J.x,_J.y,_J.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):aU(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):rU(J,this.array)}}class NQ extends B9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class qQ extends B9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class lJ extends B9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var M5=new R8,T6=new l,k$=new l;class N6{constructor(J=new l,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else M5.setFromPoints(J).getCenter($);let K=0;for(let Z=0,W=J.length;Z<W;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;T6.subVectors(J,this.center);let Q=T6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(T6,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else k$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(T6.copy(J.center).add(k$)),this.expandByPoint(T6.copy(J.center).sub(k$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var B5=0,Q9=new RJ,A$=new Z9,i8=new l,iJ=new R8,S6=new R8,E9=new l,_7=new l,k7=new l;class W9 extends m9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B5++}),this.uuid=L8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((W5(J))?qQ:NQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new r0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return Q9.makeRotationFromQuaternion(J),this.applyMatrix4(Q9),this}rotateX(J){return Q9.makeRotationX(J),this.applyMatrix4(Q9),this}rotateY(J){return Q9.makeRotationY(J),this.applyMatrix4(Q9),this}rotateZ(J){return Q9.makeRotationZ(J),this.applyMatrix4(Q9),this}translate(J,Q,$){return Q9.makeTranslation(J,Q,$),this.applyMatrix4(Q9),this}scale(J,Q,$){return Q9.makeScale(J,Q,$),this.applyMatrix4(Q9),this}lookAt(J){return A$.lookAt(J),A$.updateMatrix(),this.applyMatrix4(A$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(i8).negate(),this.translate(i8.x,i8.y,i8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let W=J[K];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new lJ($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)i0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new R8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){c0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new l(-1/0,-1/0,-1/0),new l(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(iJ.setFromBufferAttribute(Z),this.morphTargetsRelative)_7.addVectors(this.boundingBox.min,iJ.min),k7.addVectors(this.boundingBox.max,iJ.max),this.boundingBox.expandByPoint(_7),this.boundingBox.expandByPoint(k7);else this.boundingBox.expandByPoint(iJ.min),this.boundingBox.expandByPoint(iJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))c0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new N6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){c0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new l,1/0);return}if(J){let $=this.boundingSphere.center;if(iJ.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let U=Q[Z];if(S6.setFromBufferAttribute(U),this.morphTargetsRelative)_7.addVectors(iJ.min,S6.min),k7.addVectors(iJ.max,S6.max),iJ.expandByPoint(_7),iJ.expandByPoint(k7);else iJ.expandByPoint(S6.min),iJ.expandByPoint(S6.max)}iJ.getCenter($);let K=0;for(let Z=0,W=J.count;Z<W;Z++)E9.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(E9));if(Q)for(let Z=0,W=Q.length;Z<W;Z++){let U=Q[Z],X=this.morphTargetsRelative;for(let Y=0,G=U.count;Y<G;Y++){if(E9.fromBufferAttribute(U,Y),X)i8.fromBufferAttribute(J,Y),E9.add(i8);K=Math.max(K,$.distanceToSquared(E9))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))c0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){c0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new B9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let U=[],X=[],Y=new Uint8Array($.count);for(let B=0;B<$.count;B++)U[B]=new l,X[B]=new l;let G=new l,N=new l,H=new l,q=new t0,O=new t0,E=new t0,z=new l,F=new l;function D(B,w,v){Y[B]=Y[w]=Y[v]=1,G.fromBufferAttribute($,B),N.fromBufferAttribute($,w),H.fromBufferAttribute($,v),q.fromBufferAttribute(Z,B),O.fromBufferAttribute(Z,w),E.fromBufferAttribute(Z,v),N.sub(G),H.sub(G),O.sub(q),E.sub(q);let j=1/(O.x*E.y-E.x*O.y);if(!isFinite(j))return;z.copy(N).multiplyScalar(E.y).addScaledVector(H,-O.y).multiplyScalar(j),F.copy(H).multiplyScalar(O.x).addScaledVector(N,-E.x).multiplyScalar(j),U[B].add(z),U[w].add(z),U[v].add(z),X[B].add(F),X[w].add(F),X[v].add(F)}let R=this.groups;if(R.length===0)R=[{start:0,count:J.count}];for(let B=0,w=R.length;B<w;++B){let v=R[B],j=v.start,p=v.count;for(let f=j,b=Math.min(J.count,j+p);f<b;f+=3)D(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let C=new l,I=new l,_=new l,k=new l;function V(B){_.fromBufferAttribute(K,B),k.copy(_);let w=U[B];if(C.copy(w),C.sub(_.multiplyScalar(_.dot(w))).normalize(),C.lengthSq()===0){if(Math.abs(k.x)<0.9)C.set(1,0,0);else C.set(0,1,0);C.crossVectors(k,C).normalize()}I.crossVectors(k,w);let j=I.dot(X[B])<0?-1:1;W.setXYZW(B,C.x,C.y,C.z,j)}for(let B=0,w=$.count;B<w;++B)if(Y[B])V(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new B9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let H=0,q=$.count;H<q;H++)$.setXYZ(H,0,0,0);let K=new l,Z=new l,W=new l,U=new l,X=new l,Y=new l,G=new l,N=new l;if(J)for(let H=0,q=J.count;H<q;H+=3){let O=J.getX(H+0),E=J.getX(H+1),z=J.getX(H+2);K.fromBufferAttribute(Q,O),Z.fromBufferAttribute(Q,E),W.fromBufferAttribute(Q,z),G.subVectors(W,Z),N.subVectors(K,Z),G.cross(N),U.fromBufferAttribute($,O),X.fromBufferAttribute($,E),Y.fromBufferAttribute($,z),U.add(G),X.add(G),Y.add(G),$.setXYZ(O,U.x,U.y,U.z),$.setXYZ(E,X.x,X.y,X.z),$.setXYZ(z,Y.x,Y.y,Y.z)}else for(let H=0,q=Q.count;H<q;H+=3)K.fromBufferAttribute(Q,H+0),Z.fromBufferAttribute(Q,H+1),W.fromBufferAttribute(Q,H+2),G.subVectors(W,Z),N.subVectors(K,Z),G.cross(N),$.setXYZ(H+0,G.x,G.y,G.z),$.setXYZ(H+1,G.x,G.y,G.z),$.setXYZ(H+2,G.x,G.y,G.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)E9.fromBufferAttribute(J,Q),E9.normalize(),J.setXYZ(Q,E9.x,E9.y,E9.z)}toNonIndexed(){function J(U,X){let{array:Y,itemSize:G,normalized:N}=U,H=new Y.constructor(X.length*G),q=0,O=0;for(let E=0,z=X.length;E<z;E++){if(U.isInterleavedBufferAttribute)q=X[E]*U.data.stride+U.offset;else q=X[E]*G;for(let F=0;F<G;F++)H[O++]=Y[q++]}return new B9(H,G,N)}if(this.index===null)return i0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new W9,$=this.index.array,K=this.attributes;for(let U in K){let X=K[U],Y=J(X,$);Q.setAttribute(U,Y)}let Z=this.morphAttributes;for(let U in Z){let X=[],Y=Z[U];for(let G=0,N=Y.length;G<N;G++){let H=Y[G],q=J(H,$);X.push(q)}Q.morphAttributes[U]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let U=0,X=W.length;U<X;U++){let Y=W[U];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let Y in X)if(X[Y]!==void 0)J[Y]=X[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let Y=$[X];J.data.attributes[X]=Y.toJSON(J.data)}let K={},Z=!1;for(let X in this.morphAttributes){let Y=this.morphAttributes[X],G=[];for(let N=0,H=Y.length;N<H;N++){let q=Y[N];G.push(q.toJSON(J.data))}if(G.length>0)K[X]=G,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let U=this.boundingSphere;if(U!==null)J.data.boundingSphere=U.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let Y in K){let G=K[Y];this.setAttribute(Y,G.clone(Q))}let Z=J.morphAttributes;for(let Y in Z){let G=[],N=Z[Y];for(let H=0,q=N.length;H<q;H++)G.push(N[H].clone(Q));this.morphAttributes[Y]=G}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let Y=0,G=W.length;Y<G;Y++){let N=W[Y];this.addGroup(N.start,N.count,N.materialIndex)}let U=J.boundingBox;if(U!==null)this.boundingBox=U.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gK{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=L8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=jW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=jW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function jW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=L8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var pJ=new l;class y6{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?XQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.applyMatrix4(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.applyNormalMatrix(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.transformDirection(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){b6("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new B9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new y6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){b6("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):aU(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):rU(J,this.data.array)}}var w$=new l,I5=new l,C5=new r0;class L9{constructor(J=new l(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=w$.subVectors($,Q).cross(I5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(w$),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(K,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||C5.getNormalMatrix(J),K=this.coplanarPoint(w$).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var _5=0;class $8 extends m9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:_5++}),this.uuid=L8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new a0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){i0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){i0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let W=[];for(let U in Z){let X=Z[U];delete X.metadata,W.push(X)}return W}if(Q){let Z=K(J.textures),W=K(J.images);if(Z.length>0)$.textures=Z;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new a0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new L9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new t0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new t0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class mJ extends $8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new a0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var s8,j6=new l,o8=new l,a8=new l,r8=new t0,v6=new t0,eU=new RJ,A7=new l,f6=new l,w7=new l,vW=new t0,P$=new t0,fW=new t0;class cJ extends Z9{constructor(J=new mJ){super();if(this.isSprite=!0,this.type="Sprite",s8===void 0){s8=new W9;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new gK(Q,5);s8.setIndex([0,1,2,0,2,3]),s8.setAttribute("position",new y6($,3,0,!1)),s8.setAttribute("uv",new y6($,2,3,!1))}this.geometry=s8,this.material=J,this.center=new t0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)c0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(o8.setFromMatrixScale(this.matrixWorld),eU.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),a8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)o8.multiplyScalar(-a8.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let W=this.center;P7(A7.set(-0.5,-0.5,0),a8,W,o8,K,Z),P7(f6.set(0.5,-0.5,0),a8,W,o8,K,Z),P7(w7.set(0.5,0.5,0),a8,W,o8,K,Z),vW.set(0,0),P$.set(1,0),fW.set(1,1);let U=J.ray.intersectTriangle(A7,f6,w7,!1,j6);if(U===null){if(P7(f6.set(-0.5,0.5,0),a8,W,o8,K,Z),P$.set(0,1),U=J.ray.intersectTriangle(A7,w7,f6,!1,j6),U===null)return}let X=J.ray.origin.distanceTo(j6);if(X<J.near||X>J.far)return;Q.push({distance:X,point:j6.clone(),uv:R9.getInterpolation(j6,A7,f6,w7,vW,P$,fW,new t0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function P7(J,Q,$,K,Z,W){if(r8.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)v6.x=W*r8.x-Z*r8.y,v6.y=Z*r8.x+W*r8.y;else v6.copy(r8);J.copy(Q),J.x+=v6.x,J.y+=v6.y,J.applyMatrix4(eU)}var h9=new l,T$=new l,T7=new l,S7=new l;class OQ{constructor(J=new l,Q=new l(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,h9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=h9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return h9.copy(this.origin).addScaledVector(this.direction,Q),h9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){T$.copy(J).add(Q).multiplyScalar(0.5),T7.copy(Q).sub(J).normalize(),S7.copy(this.origin).sub(T$);let Z=J.distanceTo(Q)*0.5,W=-this.direction.dot(T7),U=S7.dot(this.direction),X=-S7.dot(T7),Y=S7.lengthSq(),G=Math.abs(1-W*W),N,H,q,O;if(G>0)if(N=W*X-U,H=W*U-X,O=Z*G,N>=0)if(H>=-O)if(H<=O){let E=1/G;N*=E,H*=E,q=N*(N+W*H+2*U)+H*(W*N+H+2*X)+Y}else H=Z,N=Math.max(0,-(W*H+U)),q=-N*N+H*(H+2*X)+Y;else H=-Z,N=Math.max(0,-(W*H+U)),q=-N*N+H*(H+2*X)+Y;else if(H<=-O)N=Math.max(0,-(-W*Z+U)),H=N>0?-Z:Math.min(Math.max(-Z,-X),Z),q=-N*N+H*(H+2*X)+Y;else if(H<=O)N=0,H=Math.min(Math.max(-Z,-X),Z),q=H*(H+2*X)+Y;else N=Math.max(0,-(W*Z+U)),H=N>0?Z:Math.min(Math.max(-Z,-X),Z),q=-N*N+H*(H+2*X)+Y;else H=W>0?-Z:Z,N=Math.max(0,-(W*H+U)),q=-N*N+H*(H+2*X)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(K)K.copy(T$).addScaledVector(T7,H);return q}intersectSphere(J,Q){if(J.radius<0)return null;h9.subVectors(J.center,this.origin);let $=h9.dot(this.direction),K=h9.dot(h9)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let W=Math.sqrt(Z-K),U=$-W,X=$+W;if(X<0)return null;if(U<0)return this.at(X,Q);return this.at(U,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,W,U,X,Y=1/this.direction.x,G=1/this.direction.y,N=1/this.direction.z,H=this.origin;if(Y>=0)$=(J.min.x-H.x)*Y,K=(J.max.x-H.x)*Y;else $=(J.max.x-H.x)*Y,K=(J.min.x-H.x)*Y;if(G>=0)Z=(J.min.y-H.y)*G,W=(J.max.y-H.y)*G;else Z=(J.max.y-H.y)*G,W=(J.min.y-H.y)*G;if($>W||Z>K)return null;if(Z>$||isNaN($))$=Z;if(W<K||isNaN(K))K=W;if(N>=0)U=(J.min.z-H.z)*N,X=(J.max.z-H.z)*N;else U=(J.max.z-H.z)*N,X=(J.min.z-H.z)*N;if($>X||U>K)return null;if(U>$||$!==$)$=U;if(X<K||K!==K)K=X;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,h9)!==null}intersectTriangle(J,Q,$,K,Z){let W=this.origin,U=this.direction,X=U.x,Y=U.y,G=U.z,N=J.x-W.x,H=J.y-W.y,q=J.z-W.z,O=Q.x-W.x,E=Q.y-W.y,z=Q.z-W.z,F=$.x-W.x,D=$.y-W.y,R=$.z-W.z,C=Math.abs(X),I=Math.abs(Y),_=Math.abs(G),k,V,B,w,v,j,p,f,b,d,a,y;if(C>=I&&C>=_)if(B=X,j=N,b=O,y=F,X>=0)k=Y,V=G,w=H,v=q,p=E,f=z,d=D,a=R;else k=G,V=Y,w=q,v=H,p=z,f=E,d=R,a=D;else if(I>=_)if(B=Y,j=H,b=E,y=D,Y>=0)k=G,V=X,w=q,v=N,p=z,f=O,d=R,a=F;else k=X,V=G,w=N,v=q,p=O,f=z,d=F,a=R;else if(B=G,j=q,b=z,y=R,G>=0)k=X,V=Y,w=N,v=H,p=O,f=E,d=F,a=D;else k=Y,V=X,w=H,v=N,p=E,f=O,d=D,a=F;if(B===0)return null;let t=k/B,c=V/B,r=1/B,M0=w-t*j,G0=v-c*j,i=p-t*b,$0=f-c*b,N0=d-t*y,A0=a-c*y,E0=N0*$0-A0*i,x=M0*A0-G0*N0,Q0=i*G0-$0*M0;if(K){if(E0<0||x<0||Q0<0)return null}else if((E0<0||x<0||Q0<0)&&(E0>0||x>0||Q0>0))return null;let h=E0+x+Q0;if(h===0)return null;let W0=r*(E0*j+x*b+Q0*y);if(h>0?W0<0:W0>0)return null;return this.at(W0/h,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class q6 extends $8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new a0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new e9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var bW=new RJ,N8=new OQ,j7=new N6,yW=new l,v7=new l,f7=new l,b7=new l,hW=new l,xW=new l,gW=new l,y7=new t0,h7=new t0,x7=new t0,S$=new EJ,g7=new EJ,pW=new l,p7=new l;class hJ extends Z9{constructor(J=new W9,Q=new q6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let U=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=Z}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let K=this.geometry,Z=K.attributes[J],W=K.morphAttributes[J],U=K.morphTargetsRelative;$.fromBufferAttribute(Z,Q);let X=this.morphTargetInfluences;if(W&&X){g7.setScalar(0);for(let Y=0,G=W.length;Y<G;Y++){let N=X[Y];if(N===0)continue;if(S$.fromBufferAttribute(W[Y],Q),U)g7.addScaledVector(S$,N);else g7.addScaledVector(S$.sub($),N)}$.add(g7)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(j7.copy($.boundingSphere),j7.applyMatrix4(Z),N8.copy(J.ray).recast(J.near),j7.containsPoint(N8.origin)===!1){if(N8.intersectSphere(j7,yW)===null)return;if(N8.origin.distanceToSquared(yW)>(J.far-J.near)**2)return}if(bW.copy(Z).invert(),N8.copy(J.ray).applyMatrix4(bW),$.boundingBox!==null){if(N8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,N8)}_computeIntersections(J,Q,$){let K,Z=this.geometry,W=this.material,U=Z.index,X=Z.attributes.position,Y=Z.attributes.uv,G=Z.attributes.uv1,N=Z.attributes.normal,H=Z.groups,q=Z.drawRange;if(U!==null)if(Array.isArray(W))for(let O=0,E=H.length;O<E;O++){let z=H[O],F=W[z.materialIndex],D=Math.max(z.start,q.start),R=Math.min(U.count,Math.min(z.start+z.count,q.start+q.count));for(let C=D,I=R;C<I;C+=3){let _=U.getX(C),k=U.getX(C+1),V=U.getX(C+2);if(K=m7(this,F,J,$,Y,G,N,_,k,V),K)K.faceIndex=Math.floor(C/3),K.face.materialIndex=z.materialIndex,Q.push(K)}}else{let O=Math.max(0,q.start),E=Math.min(U.count,q.start+q.count);for(let z=O,F=E;z<F;z+=3){let D=U.getX(z),R=U.getX(z+1),C=U.getX(z+2);if(K=m7(this,W,J,$,Y,G,N,D,R,C),K)K.faceIndex=Math.floor(z/3),Q.push(K)}}else if(X!==void 0)if(Array.isArray(W))for(let O=0,E=H.length;O<E;O++){let z=H[O],F=W[z.materialIndex],D=Math.max(z.start,q.start),R=Math.min(X.count,Math.min(z.start+z.count,q.start+q.count));for(let C=D,I=R;C<I;C+=3){let _=C,k=C+1,V=C+2;if(K=m7(this,F,J,$,Y,G,N,_,k,V),K)K.faceIndex=Math.floor(C/3),K.face.materialIndex=z.materialIndex,Q.push(K)}}else{let O=Math.max(0,q.start),E=Math.min(X.count,q.start+q.count);for(let z=O,F=E;z<F;z+=3){let D=z,R=z+1,C=z+2;if(K=m7(this,W,J,$,Y,G,N,D,R,C),K)K.faceIndex=Math.floor(z/3),Q.push(K)}}}}function k5(J,Q,$,K,Z,W,U,X){let Y;if(Q.side===1)Y=K.intersectTriangle(U,W,Z,!0,X);else Y=K.intersectTriangle(Z,W,U,Q.side===0,X);if(Y===null)return null;p7.copy(X),p7.applyMatrix4(J.matrixWorld);let G=$.ray.origin.distanceTo(p7);if(G<$.near||G>$.far)return null;return{distance:G,point:p7.clone(),object:J}}function m7(J,Q,$,K,Z,W,U,X,Y,G){J.getVertexAttribute("position",X,v7),J.getVertexAttribute("position",Y,f7),J.getVertexAttribute("position",G,b7);let N=k5(J,Q,$,K,v7,f7,b7,pW);if(N){let H=new l;if(R9.getBarycoord(pW,v7,f7,b7,H),Z)J.getVertexAttribute("uv",X,y7),J.getVertexAttribute("uv",Y,h7),J.getVertexAttribute("uv",G,x7),N.uv=new t0().addScaledVector(y7,H.x).addScaledVector(h7,H.y).addScaledVector(x7,H.z);if(W)J.getVertexAttribute("uv1",X,y7),J.getVertexAttribute("uv1",Y,h7),J.getVertexAttribute("uv1",G,x7),N.uv1=new t0().addScaledVector(y7,H.x).addScaledVector(h7,H.y).addScaledVector(x7,H.z);if(U){if(J.getVertexAttribute("normal",X,hW),J.getVertexAttribute("normal",Y,xW),J.getVertexAttribute("normal",G,gW),N.normal=new l().addScaledVector(hW,H.x).addScaledVector(xW,H.y).addScaledVector(gW,H.z),N.normal.dot(K.direction)>0)N.normal.multiplyScalar(-1)}let q={a:X,b:Y,c:G,normal:new l,materialIndex:0};R9.getNormal(v7,f7,b7,q.normal),N.face=q,N.barycoord=H}return N}class pK extends SJ{constructor(J=null,Q=1,$=1,K,Z,W,U,X,Y=1003,G=1003,N,H){super(null,W,U,X,Y,G,K,Z,N,H);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var q8=new N6,A5=new t0(0.5,0.5),u7=new l;class U6{constructor(J=new L9,Q=new L9,$=new L9,K=new L9,Z=new L9,W=new L9){this.planes=[J,Q,$,K,Z,W]}set(J,Q,$,K,Z,W){let U=this.planes;return U[0].copy(J),U[1].copy(Q),U[2].copy($),U[3].copy(K),U[4].copy(Z),U[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,W=Z[0],U=Z[1],X=Z[2],Y=Z[3],G=Z[4],N=Z[5],H=Z[6],q=Z[7],O=Z[8],E=Z[9],z=Z[10],F=Z[11],D=Z[12],R=Z[13],C=Z[14],I=Z[15];if(K[0].setComponents(Y-W,q-G,F-O,I-D).normalize(),K[1].setComponents(Y+W,q+G,F+O,I+D).normalize(),K[2].setComponents(Y+U,q+N,F+E,I+R).normalize(),K[3].setComponents(Y-U,q-N,F-E,I-R).normalize(),$)K[4].setComponents(X,H,z,C).normalize(),K[5].setComponents(Y-X,q-H,F-z,I-C).normalize();else if(K[4].setComponents(Y-X,q-H,F-z,I-C).normalize(),Q===2000)K[5].setComponents(Y+X,q+H,F+z,I+C).normalize();else if(Q===2001)K[5].setComponents(X,H,z,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();q8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();q8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(q8)}intersectsSprite(J){q8.center.set(0,0,0);let Q=A5.distanceTo(J.center);return q8.radius=0.7071067811865476+Q,q8.applyMatrix4(J.matrixWorld),this.intersectsSphere(q8)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(u7.x=K.normal.x>0?J.max.x:J.min.x,u7.y=K.normal.y>0?J.max.y:J.min.y,u7.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(u7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var mW=new RJ;class DQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if(mW.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new U6;$[K].setFromProjectionMatrix(mW,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new U6;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new DQ().copy(this)}}class d6 extends $8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new a0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var uW=new RJ,j$=new OQ,l7=new N6,d7=new l;class FQ extends Z9{constructor(J=new W9,Q=new d6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(l7.copy($.boundingSphere),l7.applyMatrix4(K),l7.radius+=Z,J.ray.intersectsSphere(l7)===!1)return;uW.copy(K).invert(),j$.copy(J.ray).applyMatrix4(uW);let U=Z/K.getMaxScaleOnAxis(),X=U*U,Y=$.index,N=$.attributes.position;if(Y!==null){let H=Math.max(0,W.start),q=Math.min(Y.count,W.start+W.count);for(let O=H,E=q;O<E;O++){let z=Y.getX(O);d7.fromBufferAttribute(N,z),lW(d7,z,X,K,J,Q,this)}}else{let H=Math.max(0,W.start),q=Math.min(N.count,W.start+W.count);for(let O=H,E=q;O<E;O++)d7.fromBufferAttribute(N,O),lW(d7,O,X,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let U=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=Z}}}}}function lW(J,Q,$,K,Z,W,U){let X=j$.distanceSqToPoint(J);if(X<$){let Y=new l;j$.closestPointToPoint(J,Y),Y.applyMatrix4(K);let G=Z.ray.origin.distanceTo(Y);if(G<Z.near||G>Z.far)return;W.push({distance:G,distanceToRay:Math.sqrt(X),point:Y,index:Q,face:null,faceIndex:null,barycoord:null,object:U})}}class VQ extends SJ{constructor(J=[],Q=301,$,K,Z,W,U,X,Y,G){super(J,Q,$,K,Z,W,U,X,Y,G);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class EQ extends SJ{constructor(J,Q,$,K,Z,W,U,X,Y){super(J,Q,$,K,Z,W,U,X,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class K8 extends SJ{constructor(J,Q,$=1014,K,Z,W,U=1003,X=1003,Y,G=1026,N=1){if(G!==1026&&G!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let H={width:J,height:Q,depth:N};super(H,K,Z,W,U,X,G,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new u6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class zQ extends K8{constructor(J,Q=1014,$=301,K,Z,W=1003,U=1003,X,Y=1026){let G={width:J,height:J,depth:1},N=[G,G,G,G,G,G];super(J,J,Q,$,K,Z,W,U,X,Y);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class LQ extends SJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class l9 extends W9{constructor(J=1,Q=1,$=1,K=1,Z=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:W};let U=this;K=Math.floor(K),Z=Math.floor(Z),W=Math.floor(W);let X=[],Y=[],G=[],N=[],H=0,q=0;O("z","y","x",-1,-1,$,Q,J,W,Z,0),O("z","y","x",1,-1,$,Q,-J,W,Z,1),O("x","z","y",1,1,J,$,Q,K,W,2),O("x","z","y",1,-1,J,$,-Q,K,W,3),O("x","y","z",1,-1,J,Q,$,K,Z,4),O("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(X),this.setAttribute("position",new lJ(Y,3)),this.setAttribute("normal",new lJ(G,3)),this.setAttribute("uv",new lJ(N,2));function O(E,z,F,D,R,C,I,_,k,V,B){let w=C/k,v=I/V,j=C/2,p=I/2,f=_/2,b=k+1,d=V+1,a=0,y=0,t=new l;for(let c=0;c<d;c++){let r=c*v-p;for(let M0=0;M0<b;M0++){let G0=M0*w-j;t[E]=G0*D,t[z]=r*R,t[F]=f,Y.push(t.x,t.y,t.z),t[E]=0,t[z]=0,t[F]=_>0?1:-1,G.push(t.x,t.y,t.z),N.push(M0/k),N.push(1-c/V),a+=1}}for(let c=0;c<V;c++)for(let r=0;r<k;r++){let M0=H+r+b*c,G0=H+r+b*(c+1),i=H+(r+1)+b*(c+1),$0=H+(r+1)+b*c;X.push(M0,G0,$0),X.push(G0,i,$0),y+=6}U.addGroup(q,y,B),q+=y,H+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new l9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class d9 extends W9{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,W=Q/2,U=Math.floor($),X=Math.floor(K),Y=U+1,G=X+1,N=J/U,H=Q/X,q=[],O=[],E=[],z=[];for(let F=0;F<G;F++){let D=F*H-W;for(let R=0;R<Y;R++){let C=R*N-Z;O.push(C,-D,0),E.push(0,0,1),z.push(R/U),z.push(1-F/X)}}for(let F=0;F<X;F++)for(let D=0;D<U;D++){let R=D+Y*F,C=D+Y*(F+1),I=D+1+Y*(F+1),_=D+1+Y*F;q.push(R,C,_),q.push(C,I,_)}this.setIndex(q),this.setAttribute("position",new lJ(O,3)),this.setAttribute("normal",new lJ(E,3)),this.setAttribute("uv",new lJ(z,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d9(J.width,J.height,J.widthSegments,J.heightSegments)}}function M8(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(dW(Z))if(Z.isRenderTargetTexture)i0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(dW(Z[0])){let W=[];for(let U=0,X=Z.length;U<X;U++)W[U]=Z[U].clone();Q[$][K]=W}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function xJ(J){let Q={};for(let $=0;$<J.length;$++){let K=M8(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function dW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function w5(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function mK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return XJ.workingColorSpace}var JX={clone:M8,merge:xJ},P5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sJ extends $8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P5,this.fragmentShader=T5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=M8(J.uniforms),this.uniformsGroups=w5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let W=this.uniforms[K].value;if(W&&W.isTexture)Q.uniforms[K]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[K]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[K]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[K]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[K]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[K]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[K]={type:"m4",value:W.toArray()};else Q.uniforms[K]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new a0().setHex(K.value);break;case"v2":this.uniforms[$].value=new t0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new l().fromArray(K.value);break;case"v4":this.uniforms[$].value=new EJ().fromArray(K.value);break;case"m3":this.uniforms[$].value=new r0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new RJ().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class uK extends sJ{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lK extends $8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class dK extends $8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function t8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function c7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class B8{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let W;Q:{K:if(!(J<K)){for(let U=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===U)break;if(Z=K,K=Q[++$],J<K)break J}W=Q.length;break Q}if(!(J>=Z)){let U=Q[1];if(J<U)$=2,Z=U;for(let X=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}W=$,$=0;break Q}break $}while($<W){let U=$+W>>>1;if(J<Q[U])W=U;else $=U+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let W=0;W!==K;++W)Q[W]=$[Z+W];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class cK extends B8{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,W=J+1,U=K[Z],X=K[W];if(U===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,U=2*Q-$;break;case 2402:Z=K.length-2,U=Q+K[Z]-K[Z+1];break;default:Z=J,U=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,X=2*$-Q;break;case 2402:W=1,X=$+K[1]-K[0];break;default:W=J-1,X=Q}let Y=($-Q)*0.5,G=this.valueSize;this._weightPrev=Y/(Q-U),this._weightNext=Y/(X-$),this._offsetPrev=Z*G,this._offsetNext=W*G}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,U=this.valueSize,X=J*U,Y=X-U,G=this._offsetPrev,N=this._offsetNext,H=this._weightPrev,q=this._weightNext,O=($-Q)/(K-Q),E=O*O,z=E*O,F=-H*z+2*H*E-H*O,D=(1+H)*z+(-1.5-2*H)*E+(-0.5+H)*O+1,R=(-1-q)*z+(1.5+q)*E+0.5*O,C=q*z-q*E;for(let I=0;I!==U;++I)Z[I]=F*W[G+I]+D*W[Y+I]+R*W[X+I]+C*W[N+I];return Z}}class nK extends B8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,U=this.valueSize,X=J*U,Y=X-U,G=($-Q)/(K-Q),N=1-G;for(let H=0;H!==U;++H)Z[H]=W[Y+H]*N+W[X+H]*G;return Z}}class iK extends B8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class sK extends B8{interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,U=this.valueSize,X=J*U,Y=X-U,G=this.inTangents,N=this.outTangents;if(!G||!N){let O=($-Q)/(K-Q),E=1-O;for(let z=0;z!==U;++z)Z[z]=W[Y+z]*E+W[X+z]*O;return Z}let H=U*2,q=J-1;for(let O=0;O!==U;++O){let E=W[Y+O],z=W[X+O],F=q*H+O*2,D=N[F],R=N[F+1],C=J*H+O*2,I=G[C],_=G[C+1],k=j5($,Q,D,I,K);Z[O]=QX(k,E,R,_,z)}return Z}}function QX(J,Q,$,K,Z){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*K+J*J*J*Z}function S5(J,Q,$,K,Z){let W=1-J;return 3*W*W*($-Q)+6*W*J*(K-$)+3*J*J*(Z-K)}function j5(J,Q,$,K,Z){let W=(J-Q)/(Z-Q);for(let U=0;U<8;U++){let X=QX(W,Q,$,K,Z)-J;if(Math.abs(X)<0.0000000001)break;let Y=S5(W,Q,$,K,Z);if(Math.abs(Y)<0.0000000001)break;W=Math.max(0,Math.min(1,W-X/Y))}return W}class U9{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=t8(Q,this.TimeBufferType),this.values=t8($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:t8(J.times,Array),values:t8(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(c7(J.settings))$.settings={inTangents:t8(J.settings.inTangents,Array),outTangents:t8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new iK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new nK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new cK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new sK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return i0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(c7(this.settings))cW(this.settings.inTangents,J),cW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(c7(this.settings))nW(this.settings.inTangents,J),nW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,W=K-1;while(Z!==K&&$[Z]<J)++Z;while(W!==-1&&$[W]>Q)--W;if(++W,Z!==0||W!==K){if(Z>=W)W=Math.max(W,1),Z=W-1;let U=this.getValueSize();this.times=$.slice(Z,W),this.values=this.values.slice(Z*U,W*U)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)c0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)c0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let U=0;U!==Z;U++){let X=$[U];if(typeof X==="number"&&isNaN(X)){c0("KeyframeTrack: Time is not a valid number.",this,U,X),J=!1;break}if(W!==null&&W>X){c0("KeyframeTrack: Out of order keys.",this,U,X,W),J=!1;break}W=X}if(K!==void 0){if(X5(K))for(let U=0,X=K.length;U!==X;++U){let Y=K[U];if(isNaN(Y)){c0("KeyframeTrack: Value is not a valid number.",this,U,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,W=1;for(let U=1;U<Z;++U){let X=!1,Y=J[U],G=J[U+1];if(Y!==G&&(U!==1||Y!==J[0]))if(!K){let N=U*$,H=N-$,q=N+$;for(let O=0;O!==$;++O){let E=Q[N+O];if(E!==Q[H+O]||E!==Q[q+O]){X=!0;break}}}else X=!0;if(X){if(U!==W){J[W]=J[U];let N=U*$,H=W*$;for(let q=0;q!==$;++q)Q[H+q]=Q[N+q]}++W}}if(Z>0){J[W]=J[Z];for(let U=Z*$,X=W*$,Y=0;Y!==$;++Y)Q[X+Y]=Q[U+Y];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,c7(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function cW(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function nW(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}U9.prototype.ValueTypeName="";U9.prototype.TimeBufferType=Float32Array;U9.prototype.ValueBufferType=Float32Array;U9.prototype.DefaultInterpolation=2301;class I8 extends U9{constructor(J,Q,$){super(J,Q,$)}}I8.prototype.ValueTypeName="bool";I8.prototype.ValueBufferType=Array;I8.prototype.DefaultInterpolation=2300;I8.prototype.InterpolantFactoryMethodLinear=void 0;I8.prototype.InterpolantFactoryMethodSmooth=void 0;class oK extends U9{constructor(J,Q,$,K){super(J,Q,$,K)}}oK.prototype.ValueTypeName="color";class aK extends U9{constructor(J,Q,$,K){super(J,Q,$,K)}}aK.prototype.ValueTypeName="number";class rK extends B8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,U=this.valueSize,X=($-Q)/(K-Q),Y=J*U;for(let G=Y+U;Y!==G;Y+=4)u9.slerpFlat(Z,0,W,Y-U,W,Y,X);return Z}}class RQ extends U9{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new rK(this.times,this.values,this.getValueSize(),J)}}RQ.prototype.ValueTypeName="quaternion";RQ.prototype.InterpolantFactoryMethodSmooth=void 0;class C8 extends U9{constructor(J,Q,$){super(J,Q,$)}}C8.prototype.ValueTypeName="string";C8.prototype.ValueBufferType=Array;C8.prototype.DefaultInterpolation=2300;C8.prototype.InterpolantFactoryMethodLinear=void 0;C8.prototype.InterpolantFactoryMethodSmooth=void 0;class tK extends U9{constructor(J,Q,$,K){super(J,Q,$,K)}}tK.prototype.ValueTypeName="vector";var o7={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(iW(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(iW(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function iW(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class eK{constructor(J,Q,$){let K=this,Z=!1,W=0,U=0,X=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(G){if(U++,Z===!1){if(K.onStart!==void 0)K.onStart(G,W,U)}Z=!0},this.itemEnd=function(G){if(W++,K.onProgress!==void 0)K.onProgress(G,W,U);if(W===U){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(G){if(K.onError!==void 0)K.onError(G)},this.resolveURL=function(G){if(G=G.normalize("NFC"),X)return X(G);return G},this.setURLModifier=function(G){return X=G,this},this.addHandler=function(G,N){return Y.push(G,N),this},this.removeHandler=function(G){let N=Y.indexOf(G);if(N!==-1)Y.splice(N,2);return this},this.getHandler=function(G){for(let N=0,H=Y.length;N<H;N+=2){let q=Y[N],O=Y[N+1];if(q.global)q.lastIndex=0;if(q.test(G))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var $X=new eK;class c6{constructor(J){if(this.manager=J!==void 0?J:$X,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}c6.DEFAULT_MATERIAL_NAME="__DEFAULT";var e8=new WeakMap;class JZ extends c6{constructor(J){super(J)}load(J,Q,$,K){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,W=o7.get(`image:${J}`);if(W!==void 0){if(W.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(W);Z.manager.itemEnd(J)},0);else{let N=e8.get(W);if(N===void 0)N=[],e8.set(W,N);N.push({onLoad:Q,onError:K})}return W}let U=Z6("img");function X(){if(G(),Q)Q(this);let N=e8.get(this)||[];for(let H=0;H<N.length;H++){let q=N[H];if(q.onLoad)q.onLoad(this)}e8.delete(this),Z.manager.itemEnd(J)}function Y(N){if(G(),K)K(N);o7.remove(`image:${J}`);let H=e8.get(this)||[];for(let q=0;q<H.length;q++){let O=H[q];if(O.onError)O.onError(N)}e8.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function G(){U.removeEventListener("load",X,!1),U.removeEventListener("error",Y,!1)}if(U.addEventListener("load",X,!1),U.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)U.crossOrigin=this.crossOrigin}return o7.add(`image:${J}`,U),Z.manager.itemStart(J),U.fetchPriority=this.priority,U.src=J,U}}class MQ extends c6{constructor(J){super(J)}load(J,Q,$,K){let Z=new SJ,W=new JZ(this.manager);return W.setPriority(this.priority),W.setCache(this.cache),W.setCrossOrigin(this.crossOrigin),W.setPath(this.path),W.load(J,function(U){if(Z.image=U,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,K),Z}}var n7=new l,i7=new u9,z9=new l;class BQ extends Z9{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new RJ,this.projectionMatrix=new RJ,this.projectionMatrixInverse=new RJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(n7,i7,z9),z9.x===1&&z9.y===1&&z9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(n7,i7,z9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let K=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(n7,i7,z9),z9.x===1&&z9.y===1&&z9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(n7,i7,z9.set(1,1,1)).invert();return K}clone(){return new this.constructor().copy(this)}}var t9=new l,sW=new t0,oW=new t0;class uJ extends BQ{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=a7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(Y$*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return a7*2*Math.atan(Math.tan(Y$*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){t9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(t9.x,t9.y).multiplyScalar(-J/t9.z),t9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(t9.x,t9.y).multiplyScalar(-J/t9.z)}getViewSize(J,Q){return this.getViewBounds(J,sW,oW),Q.subVectors(oW,sW)}setViewOffset(J,Q,$,K,Z,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(Y$*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:Y}=W;Z+=W.offsetX*K/X,Q-=W.offsetY*$/Y,K*=W.width/X,$*=W.height/Y}let U=this.filmOffset;if(U!==0)Z+=J*U/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class QZ extends BQ{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,W=$+J,U=K+Q,X=K-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,G=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=Y*this.view.offsetX,W=Z+Y*this.view.width,U-=G*this.view.offsetY,X=U-G*this.view.height}this.projectionMatrix.makeOrthographic(Z,W,U,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var J6=-90,Q6=1;class n6 extends Z9{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new uJ(J6,Q6,J,Q);K.layers=this.layers,this.add(K);let Z=new uJ(J6,Q6,J,Q);Z.layers=this.layers,this.add(Z);let W=new uJ(J6,Q6,J,Q);W.layers=this.layers,this.add(W);let U=new uJ(J6,Q6,J,Q);U.layers=this.layers,this.add(U);let X=new uJ(J6,Q6,J,Q);X.layers=this.layers,this.add(X);let Y=new uJ(J6,Q6,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,W,U,X]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),U.up.set(0,1,0),U.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),U.up.set(0,-1,0),U.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,W,U,X,Y,G]=this.children,N=J.getRenderTarget(),H=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let E=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let z=!1;if(J.isWebGLRenderer===!0)z=J.state.buffers.depth.getReversed();else z=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,3,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,4,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=E,J.setRenderTarget($,5,K),z&&J.autoClear===!1)J.clearDepth();J.render(Q,G),J.setRenderTarget(N,H,q),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class $Z extends uJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var KZ="\\[\\]\\.:\\/",v5=new RegExp("["+KZ+"]","g"),ZZ="[^"+KZ+"]",f5="[^"+KZ.replace("\\.","")+"]",b5=/((?:WC+[\/:])*)/.source.replace("WC",ZZ),y5=/(WCOD+)?/.source.replace("WCOD",f5),h5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ZZ),x5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ZZ),g5=new RegExp("^"+b5+y5+h5+x5+"$"),p5=["material","materials","bones","map"],s7=["__proto__","constructor","prototype"];class KX{constructor(J,Q,$){let K=$||qJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class qJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||qJ.parseTrackName(Q),this.node=qJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new qJ(J,Q,$);else return new qJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(v5,"")}static parseTrackName(J){let Q=g5.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(p5.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let W=0;W<Z.length;W++){let U=Z[W];if(U.name===Q||U.uuid===Q)return U;let X=$(U.children);if(X)return X}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=qJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){i0("PropertyBinding: No target node found for track: "+this.path+".");return}if(s7.includes($)||s7.includes(Q.objectIndex)||s7.includes(K)||s7.includes(Z)){c0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){c0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){c0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){c0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let G=0;G<J.length;G++)if(J[G].name===Y){Y=G;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){c0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){c0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){c0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){c0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let W=J[K];if(W===void 0){let Y=Q.nodeName;c0("PropertyBinding: Trying to update property for track: "+Y+"."+K+" but it wasn't found.",J);return}let U=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)U=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)U=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){c0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){c0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}if(W[Z]===void 0){c0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}X=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=Z}else if(W.fromArray!==void 0&&W.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))X=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=K;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][U]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}qJ.Composite=KX;qJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qJ.prototype.GetterByBindingType=[qJ.prototype._getValue_direct,qJ.prototype._getValue_array,qJ.prototype._getValue_arrayElement,qJ.prototype._getValue_toArray];qJ.prototype.SetterByBindingTypeAndVersioning=[[qJ.prototype._setValue_direct,qJ.prototype._setValue_direct_setNeedsUpdate,qJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qJ.prototype._setValue_array,qJ.prototype._setValue_array_setNeedsUpdate,qJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qJ.prototype._setValue_arrayElement,qJ.prototype._setValue_arrayElement_setNeedsUpdate,qJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qJ.prototype._setValue_fromArray,qJ.prototype._setValue_fromArray_setNeedsUpdate,qJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aF=new Float32Array(1);class ZX{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}function WZ(J,Q,$,K){let Z=m5(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function m5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)i0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function kX(){let J=null,Q=!1,$=null,K=null;function Z(W,U){K=J.requestAnimationFrame(Z),$(W,U)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function u5(J){let Q=new WeakMap;function $(Y,G){let{array:N,usage:H}=Y,q=N.byteLength,O=J.createBuffer();J.bindBuffer(G,O),J.bufferData(G,N,H),Y.onUploadCallback();let E;if(N instanceof Float32Array)E=J.FLOAT;else if(typeof Float16Array<"u"&&N instanceof Float16Array)E=J.HALF_FLOAT;else if(N instanceof Uint16Array)E=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)E=J.SHORT;else if(N instanceof Uint32Array)E=J.UNSIGNED_INT;else if(N instanceof Int32Array)E=J.INT;else if(N instanceof Int8Array)E=J.BYTE;else if(N instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:O,type:E,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:q}}function K(Y,G,N){let{array:H,updateRanges:q}=G;if(J.bindBuffer(N,Y),q.length===0)J.bufferSubData(N,0,H);else{q.sort(Z);let O=0;for(let E=1;E<q.length;E++){let z=q[O],F=q[E];if(F.start<=z.start+z.count+1)z.count=Math.max(z.count,F.start+F.count-z.start);else++O,q[O]=F}q.length=O+1;for(let E=0,z=q.length;E<z;E++){let F=q[E];J.bufferSubData(N,F.start*H.BYTES_PER_ELEMENT,H,F.start,F.count)}G.clearUpdateRanges()}G.onUploadCallback()}function Z(Y,G){return Y.start-G.start}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let G=Q.get(Y);if(G)J.deleteBuffer(G.buffer),Q.delete(Y)}function X(Y,G){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let H=Q.get(Y);if(!H||H.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,G));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(N.buffer,Y,G),N.version=Y.version}}return{get:W,remove:U,update:X}}var l5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d5=`#ifdef USE_ALPHAHASH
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
#endif`,c5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o5=`#ifdef USE_AOMAP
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
#endif`,a5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r5=`#ifdef USE_BATCHING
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
#endif`,t5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$G=`#ifdef USE_IRIDESCENCE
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
#endif`,KG=`#ifdef USE_BUMPMAP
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
#endif`,ZG=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,UG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,HG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,NG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qG=`#define PI 3.141592653589793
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
} // validated`,OG=`vec3 transformedNormal = objectNormal;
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
#endif`,DG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zG="gl_FragColor = linearToOutputTexel( gl_FragColor );",LG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RG=`#ifdef USE_ENVMAP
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
#endif`,MG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,BG=`#ifdef USE_ENVMAP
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
#endif`,IG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CG=`#ifdef USE_ENVMAP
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
#endif`,_G=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PG=`#ifdef USE_GRADIENTMAP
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
}`,TG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,SG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vG=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fG=`#ifdef USE_ANISOTROPY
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
#endif`,bG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gG=`PhysicalMaterial material;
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
#endif`,pG=`uniform sampler2D dfgLUT;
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
}`,mG=`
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
#endif`,uG=`#if defined( RE_IndirectDiffuse )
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
#endif`,lG=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dG=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oG=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rG=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tG=`#if defined( USE_POINTS_UV )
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
#endif`,eG=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$H=`#if defined( USE_MORPHCOLORS )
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
#endif`,KH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZH=`#ifdef USE_MORPHTARGETS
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
#endif`,WH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UH=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XH=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NH=`#ifdef USE_NORMALMAP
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
#endif`,qH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OH=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,LH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_H=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,AH=`float getShadowMask() {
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
}`,wH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PH=`#ifdef USE_SKINNING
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
#endif`,TH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SH=`#ifdef USE_SKINNING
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
#endif`,jH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yH=`#ifdef USE_TRANSMISSION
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
#endif`,hH=`#ifdef USE_TRANSMISSION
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
#endif`,xH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lH=`uniform sampler2D t2D;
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
}`,dH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cH=`uniform float backgroundBlurriness;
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
}`,nH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sH=`#include <common>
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
}`,oH=`#if DEPTH_PACKING == 3200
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
}`,aH=`#define DISTANCE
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
}`,rH=`#define DISTANCE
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
}`,tH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JN=`uniform float scale;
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
}`,QN=`uniform vec3 diffuse;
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
}`,$N=`#include <common>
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
}`,KN=`uniform vec3 diffuse;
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
}`,ZN=`#define LAMBERT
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
}`,WN=`#define LAMBERT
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
}`,UN=`#define MATCAP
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
}`,XN=`#define MATCAP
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
}`,YN=`#define NORMAL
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
}`,GN=`#define NORMAL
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
}`,HN=`#define PHONG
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
}`,NN=`#define PHONG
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
}`,qN=`#define STANDARD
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
}`,ON=`#define STANDARD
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
}`,DN=`#define TOON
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
}`,FN=`#define TOON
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
}`,VN=`uniform float size;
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
}`,EN=`uniform vec3 diffuse;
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
}`,zN=`#include <common>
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
}`,LN=`uniform vec3 color;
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
}`,RN=`uniform float rotation;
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
}`,MN=`uniform vec3 diffuse;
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
}`,QJ={alphahash_fragment:l5,alphahash_pars_fragment:d5,alphamap_fragment:c5,alphamap_pars_fragment:n5,alphatest_fragment:i5,alphatest_pars_fragment:s5,aomap_fragment:o5,aomap_pars_fragment:a5,batching_pars_vertex:r5,batching_vertex:t5,begin_vertex:e5,beginnormal_vertex:JG,bsdfs:QG,iridescence_fragment:$G,bumpmap_pars_fragment:KG,clipping_planes_fragment:ZG,clipping_planes_pars_fragment:WG,clipping_planes_pars_vertex:UG,clipping_planes_vertex:XG,color_fragment:YG,color_pars_fragment:GG,color_pars_vertex:HG,color_vertex:NG,common:qG,defaultnormal_vertex:OG,displacementmap_pars_vertex:DG,displacementmap_vertex:FG,emissivemap_fragment:VG,emissivemap_pars_fragment:EG,colorspace_fragment:zG,colorspace_pars_fragment:LG,envmap_fragment:RG,envmap_common_pars_fragment:MG,envmap_pars_fragment:BG,envmap_pars_vertex:IG,envmap_physical_pars_fragment:fG,envmap_vertex:CG,fog_vertex:_G,fog_pars_vertex:kG,fog_fragment:AG,fog_pars_fragment:wG,gradientmap_pars_fragment:PG,lightmap_pars_fragment:TG,lights_lambert_fragment:SG,lights_lambert_pars_fragment:jG,lights_pars_begin:vG,lights_toon_fragment:bG,lights_toon_pars_fragment:yG,lights_phong_fragment:hG,lights_phong_pars_fragment:xG,lights_physical_fragment:gG,lights_physical_pars_fragment:pG,lights_fragment_begin:mG,lights_fragment_maps:uG,lights_fragment_end:lG,lightprobes_pars_fragment:dG,logdepthbuf_fragment:cG,logdepthbuf_pars_fragment:nG,logdepthbuf_pars_vertex:iG,logdepthbuf_vertex:sG,map_fragment:oG,map_pars_fragment:aG,map_particle_fragment:rG,map_particle_pars_fragment:tG,metalnessmap_fragment:eG,metalnessmap_pars_fragment:JH,morphinstance_vertex:QH,morphcolor_vertex:$H,morphnormal_vertex:KH,morphtarget_pars_vertex:ZH,morphtarget_vertex:WH,normal_fragment_begin:UH,normal_fragment_maps:XH,normal_pars_fragment:YH,normal_pars_vertex:GH,normal_vertex:HH,normalmap_pars_fragment:NH,clearcoat_normal_fragment_begin:qH,clearcoat_normal_fragment_maps:OH,clearcoat_pars_fragment:DH,iridescence_pars_fragment:FH,opaque_fragment:VH,packing:EH,premultiplied_alpha_fragment:zH,project_vertex:LH,dithering_fragment:RH,dithering_pars_fragment:MH,roughnessmap_fragment:BH,roughnessmap_pars_fragment:IH,shadowmap_pars_fragment:CH,shadowmap_pars_vertex:_H,shadowmap_vertex:kH,shadowmask_pars_fragment:AH,skinbase_vertex:wH,skinning_pars_vertex:PH,skinning_vertex:TH,skinnormal_vertex:SH,specularmap_fragment:jH,specularmap_pars_fragment:vH,tonemapping_fragment:fH,tonemapping_pars_fragment:bH,transmission_fragment:yH,transmission_pars_fragment:hH,uv_pars_fragment:xH,uv_pars_vertex:gH,uv_vertex:pH,worldpos_vertex:mH,background_vert:uH,background_frag:lH,backgroundCube_vert:dH,backgroundCube_frag:cH,cube_vert:nH,cube_frag:iH,depth_vert:sH,depth_frag:oH,distance_vert:aH,distance_frag:rH,equirect_vert:tH,equirect_frag:eH,linedashed_vert:JN,linedashed_frag:QN,meshbasic_vert:$N,meshbasic_frag:KN,meshlambert_vert:ZN,meshlambert_frag:WN,meshmatcap_vert:UN,meshmatcap_frag:XN,meshnormal_vert:YN,meshnormal_frag:GN,meshphong_vert:HN,meshphong_frag:NN,meshphysical_vert:qN,meshphysical_frag:ON,meshtoon_vert:DN,meshtoon_frag:FN,points_vert:VN,points_frag:EN,shadow_vert:zN,shadow_frag:LN,sprite_vert:RN,sprite_frag:MN};class AQ extends K9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new VQ(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new l9(5,5,5),Z=new sJ({name:"CubemapFromEquirect",uniforms:M8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:dJ,blending:O8});Z.uniforms.tEquirect.value=Q;let W=new hJ(K,Z),U=Q.minFilter;if(Q.minFilter===H6)Q.minFilter=$9;return new n6(1,10,this).update(J,W),Q.minFilter=U,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,K);J.setRenderTarget(Z)}}class GZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new n6(1,10,null),this._boxMesh=new hJ(new l9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===D8||J.mapping===J8){if(this._cubemapMaterial===null)this._cubemapMaterial=UX(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=WX(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=UX(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=WX(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function _Q(J,Q,$){return new AQ(J,{minFilter:H6,generateMipmaps:Q,type:k9,colorSpace:PK,depthBuffer:$})}function O6(J,Q,$){return new sJ({name:J,uniforms:Q,vertexShader:QJ.cube_vert,fragmentShader:$,side:dJ,blending:O8,depthTest:!1,depthWrite:!1})}function WX(J){return O6(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function UX(J){return O6(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var BN=256,XX=256,IN=512;class AX{constructor(J){this._cubeMapGenerator=new GZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let K=Q*9-1,Z=(K<0?Math.max(K+1,0):Math.pow(2,K))/64,W=Math.min(Math.max(UQ(6/Z),16),BN),U=Math.min(2*W,XX),X=2/U,Y=2/W,G=Math.max(Math.sqrt(Math.max(Z*Z-Y*Y/3-X*X/6,0)),0.25*Y);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=_Q(W,!1,!1),$.texture.minFilter=$9;let N=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=CN();let H=this._blurMaterial.uniforms;return H.envMap.value=N.texture,H.falloff.value=-0.5/(G*G),H.level.value=Math.log2(N.width/U),H.sourceSize.value=U,H.radius.value=W>16?Math.ceil(4*G/X):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,K=J.mapping===D8||J.mapping===J8?Q[0].width||Q[0].image.width:Q.width/8,Z=Math.min(Math.max(UQ(K),XX),IN);if(this._sourceTarget!==null&&this._sourceTarget.width!==Z)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=_Q(Z,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function CN(){return O6("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _0={common:{diffuse:{value:new a0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new r0}},envmap:{envMap:{value:null},envMapRotation:{value:new r0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new r0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new r0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new r0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new r0},normalScale:{value:new t0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new r0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new r0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new r0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new r0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new a0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new a0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0},uvTransform:{value:new r0}},sprite:{diffuse:{value:new a0(16777215)},opacity:{value:1},center:{value:new t0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}}},w9={basic:{uniforms:xJ([_0.common,_0.specularmap,_0.envmap,_0.aomap,_0.lightmap,_0.fog]),vertexShader:QJ.meshbasic_vert,fragmentShader:QJ.meshbasic_frag},lambert:{uniforms:xJ([_0.common,_0.specularmap,_0.envmap,_0.aomap,_0.lightmap,_0.emissivemap,_0.bumpmap,_0.normalmap,_0.displacementmap,_0.fog,_0.lights,{emissive:{value:new a0(0)},envMapIntensity:{value:1}}]),vertexShader:QJ.meshlambert_vert,fragmentShader:QJ.meshlambert_frag},phong:{uniforms:xJ([_0.common,_0.specularmap,_0.envmap,_0.aomap,_0.lightmap,_0.emissivemap,_0.bumpmap,_0.normalmap,_0.displacementmap,_0.fog,_0.lights,{emissive:{value:new a0(0)},specular:{value:new a0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphong_vert,fragmentShader:QJ.meshphong_frag},standard:{uniforms:xJ([_0.common,_0.envmap,_0.aomap,_0.lightmap,_0.emissivemap,_0.bumpmap,_0.normalmap,_0.displacementmap,_0.roughnessmap,_0.metalnessmap,_0.fog,_0.lights,{emissive:{value:new a0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag},toon:{uniforms:xJ([_0.common,_0.aomap,_0.lightmap,_0.emissivemap,_0.bumpmap,_0.normalmap,_0.displacementmap,_0.gradientmap,_0.fog,_0.lights,{emissive:{value:new a0(0)}}]),vertexShader:QJ.meshtoon_vert,fragmentShader:QJ.meshtoon_frag},matcap:{uniforms:xJ([_0.common,_0.bumpmap,_0.normalmap,_0.displacementmap,_0.fog,{matcap:{value:null}}]),vertexShader:QJ.meshmatcap_vert,fragmentShader:QJ.meshmatcap_frag},points:{uniforms:xJ([_0.points,_0.fog]),vertexShader:QJ.points_vert,fragmentShader:QJ.points_frag},dashed:{uniforms:xJ([_0.common,_0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:QJ.linedashed_vert,fragmentShader:QJ.linedashed_frag},depth:{uniforms:xJ([_0.common,_0.displacementmap]),vertexShader:QJ.depth_vert,fragmentShader:QJ.depth_frag},normal:{uniforms:xJ([_0.common,_0.bumpmap,_0.normalmap,_0.displacementmap,{opacity:{value:1}}]),vertexShader:QJ.meshnormal_vert,fragmentShader:QJ.meshnormal_frag},sprite:{uniforms:xJ([_0.sprite,_0.fog]),vertexShader:QJ.sprite_vert,fragmentShader:QJ.sprite_frag},background:{uniforms:{uvTransform:{value:new r0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:QJ.background_vert,fragmentShader:QJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new r0}},vertexShader:QJ.backgroundCube_vert,fragmentShader:QJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:QJ.cube_vert,fragmentShader:QJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:QJ.equirect_vert,fragmentShader:QJ.equirect_frag},distance:{uniforms:xJ([_0.common,_0.displacementmap,{referencePosition:{value:new l},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:QJ.distance_vert,fragmentShader:QJ.distance_frag},shadow:{uniforms:xJ([_0.lights,_0.fog,{color:{value:new a0(0)},opacity:{value:1}}]),vertexShader:QJ.shadow_vert,fragmentShader:QJ.shadow_frag}};w9.physical={uniforms:xJ([w9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new r0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new r0},clearcoatNormalScale:{value:new t0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new r0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new r0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new r0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new r0},sheen:{value:0},sheenColor:{value:new a0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new r0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new r0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new r0},transmissionSamplerSize:{value:new t0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new r0},attenuationDistance:{value:0},attenuationColor:{value:new a0(0)},specularColor:{value:new a0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new r0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new r0},anisotropyVector:{value:new t0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new r0}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag};var IQ={r:0,b:0,g:0},_N=new RJ,wX=new r0;wX.set(-1,0,0,0,1,0,0,0,1);function kN(J,Q,$,K,Z,W){let U=new a0(0),X=Z===!0?0:1,Y,G,N=null,H=0,q=null,O=new WeakMap,E=null;function z(_){let k=_.isScene===!0?_.background:null;if(k&&k.isTexture){let V=k.mapping;if((V===D8||V===J8||V===g6||V===p6)&&_.backgroundBlurriness>0&&k.isPMREMTexture===!1)k=F(_);else k=Q.get(k)}return k}function F(_){let k=_.background,V=O.get(_);if(V===void 0)V={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){V.texture.removeEventListener("dispose",V.onTextureDispose),V.texture=null,V.renderTarget.dispose(),V.renderTarget=null}},O.set(_,V);let B=_.backgroundBlurriness;if(V.texture!==k||V.version!==k.pmremVersion||V.blurriness!==B){let w=k.image;if(!(w&&(k.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;if(E===null)E=new AX(J);if(V.renderTarget=E.fromTexture(k,B,V.renderTarget),V.texture!==k){if(V.texture!==null)V.texture.removeEventListener("dispose",V.onTextureDispose);k.addEventListener("dispose",V.onTextureDispose),V.texture=k}V.version=k.pmremVersion,V.blurriness=B}return V.renderTarget.texture}function D(_){let k=!1,V=z(_);if(V===null)C(U,X);else if(V&&V.isColor)C(V,1),k=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(B==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||k)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function R(_,k){let V=z(k);if(V&&V.isCubeTexture){if(G===void 0)G=new hJ(new l9(1,1,1),new sJ({name:"BackgroundCubeMaterial",uniforms:M8(w9.backgroundCube.uniforms),vertexShader:w9.backgroundCube.vertexShader,fragmentShader:w9.backgroundCube.fragmentShader,side:dJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(B,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(G);if(G.material.uniforms.envMap.value=V,G.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(_N.makeRotationFromEuler(k.backgroundRotation)).transpose(),V.isRenderTargetTexture===!1)G.material.uniforms.backgroundRotation.value.premultiply(wX);if(G.material.toneMapped=XJ.getTransfer(V.colorSpace)!==FJ,N!==V||H!==V.version||q!==J.toneMapping)G.material.needsUpdate=!0,N=V,H=V.version,q=J.toneMapping;G.layers.enableAll(),_.unshift(G,G.geometry,G.material,0,0,null)}else if(V&&V.isTexture){if(Y===void 0)Y=new hJ(new d9(2,2),new sJ({name:"BackgroundMaterial",uniforms:M8(w9.background.uniforms),vertexShader:w9.background.vertexShader,fragmentShader:w9.background.fragmentShader,side:Y6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(Y);if(Y.material.uniforms.t2D.value=V,Y.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,Y.material.toneMapped=XJ.getTransfer(V.colorSpace)!==FJ,V.matrixAutoUpdate===!0)V.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(V.matrix),N!==V||H!==V.version||q!==J.toneMapping)Y.material.needsUpdate=!0,N=V,H=V.version,q=J.toneMapping;Y.layers.enableAll(),_.unshift(Y,Y.geometry,Y.material,0,0,null)}}function C(_,k){_.getRGB(IQ,mK(J)),$.buffers.color.setClear(IQ.r,IQ.g,IQ.b,k,W)}function I(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(O=new WeakMap,E!==null)E.dispose(),E=null}return{getClearColor:function(){return U},setClearColor:function(_,k=1){U.set(_),X=k,C(U,X)},getClearAlpha:function(){return X},setClearAlpha:function(_){X=_,C(U,X)},render:D,addToRenderList:R,dispose:I}}function AN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=q(null),W=Z,U=!1;function X(j,p,f,b,d){let a=!1,y=H(j,b,f,p);if(W!==y)W=y,G(W.object);if(a=O(j,b,f,d),a)E(j,b,f,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(a||U){if(U=!1,I(j,p,f,b),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function Y(){return J.createVertexArray()}function G(j){return J.bindVertexArray(j)}function N(j){return J.deleteVertexArray(j)}function H(j,p,f,b){let d=b.wireframe===!0,a=K[p.id];if(a===void 0)a={},K[p.id]=a;let y=j.isInstancedMesh===!0?j.id:0,t=a[y];if(t===void 0)t={},a[y]=t;let c=t[f.id];if(c===void 0)c={},t[f.id]=c;let r=c[d];if(r===void 0)r=q(Y()),c[d]=r;return r}function q(j){let p=[],f=[],b=[];for(let d=0;d<$;d++)p[d]=0,f[d]=0,b[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:f,attributeDivisors:b,object:j,attributes:{},index:null}}function O(j,p,f,b){let d=W.attributes,a=p.attributes,y=0,t=f.getAttributes();for(let c in t)if(t[c].location>=0){let M0=d[c],G0=a[c];if(G0===void 0){if(c==="instanceMatrix"&&j.instanceMatrix)G0=j.instanceMatrix;if(c==="instanceColor"&&j.instanceColor)G0=j.instanceColor}if(M0===void 0)return!0;if(M0.attribute!==G0)return!0;if(G0&&M0.data!==G0.data)return!0;y++}if(W.attributesNum!==y)return!0;if(W.index!==b)return!0;return!1}function E(j,p,f,b){let d={},a=p.attributes,y=0,t=f.getAttributes();for(let c in t)if(t[c].location>=0){let M0=a[c];if(M0===void 0){if(c==="instanceMatrix"&&j.instanceMatrix)M0=j.instanceMatrix;if(c==="instanceColor"&&j.instanceColor)M0=j.instanceColor}let G0={};if(G0.attribute=M0,M0&&M0.data)G0.data=M0.data;d[c]=G0,y++}W.attributes=d,W.attributesNum=y,W.index=b}function z(){let j=W.newAttributes;for(let p=0,f=j.length;p<f;p++)j[p]=0}function F(j){D(j,0)}function D(j,p){let{newAttributes:f,enabledAttributes:b,attributeDivisors:d}=W;if(f[j]=1,b[j]===0)J.enableVertexAttribArray(j),b[j]=1;if(d[j]!==p)J.vertexAttribDivisor(j,p),d[j]=p}function R(){let{newAttributes:j,enabledAttributes:p}=W;for(let f=0,b=p.length;f<b;f++)if(p[f]!==j[f])J.disableVertexAttribArray(f),p[f]=0}function C(j,p,f,b,d,a,y){if(y===!0)J.vertexAttribIPointer(j,p,f,d,a);else J.vertexAttribPointer(j,p,f,b,d,a)}function I(j,p,f,b){z();let d=b.attributes,a=f.getAttributes(),y=p.defaultAttributeValues;for(let t in a){let c=a[t];if(c.location>=0){let r=d[t];if(r===void 0){if(t==="instanceMatrix"&&j.instanceMatrix)r=j.instanceMatrix;if(t==="instanceColor"&&j.instanceColor)r=j.instanceColor}if(r!==void 0){let{normalized:M0,itemSize:G0}=r,i=Q.get(r);if(i===void 0)continue;let{buffer:$0,type:N0,bytesPerElement:A0}=i,E0=N0===J.INT||N0===J.UNSIGNED_INT||r.gpuType===n$;if(r.isInterleavedBufferAttribute){let x=r.data,Q0=x.isInterleavedBuffer===!0?x.stride:x.itemSize,h=r.offset;if(x.isInstancedInterleavedBuffer||x.isInstancedBufferAttribute){for(let W0=0;W0<c.locationSize;W0++)D(c.location+W0,x.meshPerAttribute);if(j.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=x.meshPerAttribute*x.count}else for(let W0=0;W0<c.locationSize;W0++)F(c.location+W0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let W0=0;W0<c.locationSize;W0++)C(c.location+W0,G0/c.locationSize,N0,M0,Q0*A0,(h+G0/c.locationSize*W0)*A0,E0)}else{if(r.isInstancedBufferAttribute){for(let x=0;x<c.locationSize;x++)D(c.location+x,r.meshPerAttribute);if(j.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=r.meshPerAttribute*r.count}else for(let x=0;x<c.locationSize;x++)F(c.location+x);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let x=0;x<c.locationSize;x++)C(c.location+x,G0/c.locationSize,N0,M0,G0*A0,G0/c.locationSize*x*A0,E0)}}else if(y!==void 0){let M0=y[t];if(M0!==void 0)switch(M0.length){case 2:J.vertexAttrib2fv(c.location,M0);break;case 3:J.vertexAttrib3fv(c.location,M0);break;case 4:J.vertexAttrib4fv(c.location,M0);break;default:J.vertexAttrib1fv(c.location,M0)}}}}R()}function _(){w();for(let j in K){let p=K[j];for(let f in p){let b=p[f];for(let d in b){let a=b[d];for(let y in a)N(a[y].object),delete a[y];delete b[d]}}delete K[j]}}function k(j){if(K[j.id]===void 0)return;let p=K[j.id];for(let f in p){let b=p[f];for(let d in b){let a=b[d];for(let y in a)N(a[y].object),delete a[y];delete b[d]}}delete K[j.id]}function V(j){for(let p in K){let f=K[p];for(let b in f){let d=f[b];if(d[j.id]===void 0)continue;let a=d[j.id];for(let y in a)N(a[y].object),delete a[y];delete d[j.id]}}}function B(j){for(let p in K){let f=K[p],b=j.isInstancedMesh===!0?j.id:0,d=f[b];if(d===void 0)continue;for(let a in d){let y=d[a];for(let t in y)N(y[t].object),delete y[t];delete d[a]}if(delete f[b],Object.keys(f).length===0)delete K[p]}}function w(){if(v(),U=!0,W===Z)return;W=Z,G(W.object)}function v(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:X,reset:w,resetDefaultState:v,dispose:_,releaseStatesOfGeometry:k,releaseStatesOfObject:B,releaseStatesOfProgram:V,initAttributes:z,enableAttribute:F,disableUnusedAttributes:R}}function wN(J,Q,$){let K;function Z(Y){K=Y}function W(Y,G){J.drawArrays(K,Y,G),$.update(G,K,1)}function U(Y,G,N){if(N===0)return;J.drawArraysInstanced(K,Y,G,N),$.update(G,K,N)}function X(Y,G,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,Y,0,G,0,N);let q=0;for(let O=0;O<N;O++)q+=G[O];$.update(q,K,1)}this.setMode=Z,this.render=W,this.renderInstances=U,this.renderMultiDraw=X}function PN(J,Q,$,K){let Z;function W(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let V=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function U(V){if(V!==g9&&K.convert(V)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(V){let B=V===k9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(V!==O9&&V!==_9&&!B&&K.convert(V)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(V){if(V==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";V="mediump"}if(V==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let G=$.precision!==void 0?$.precision:"highp",N=Y(G);if(N!==G)i0("WebGLRenderer:",G,"not supported, using",N,"instead."),G=N;let H=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=$.logarithmicDepthBuffer===!0&&H===!1;if($.reversedDepthBuffer===!0&&H===!1)i0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&H===!0)i0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),E=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),R=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),C=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),k=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:Y,textureFormatReadable:U,textureTypeReadable:X,precision:G,logarithmicDepthBuffer:q,reversedDepthBuffer:H,maxTextures:O,maxVertexTextures:E,maxTextureSize:z,maxCubemapSize:F,maxAttributes:D,maxVertexUniforms:R,maxVaryings:C,maxFragmentUniforms:I,maxSamples:_,samples:k}}function TN(J){let Q=this,$=null,K=0,Z=!1,W=!1,U=new L9,X=new r0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(H,q){let O=H.length!==0||q||K!==0||Z;return Z=q,K=H.length,O},this.beginShadows=function(){W=!0,N(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(H,q){$=N(H,q,0)},this.setState=function(H,q,O){let{clippingPlanes:E,clipIntersection:z,clipShadows:F}=H,D=J.get(H);if(!Z||E===null||E.length===0||W&&!F)if(W)N(null);else G();else{let R=W?0:K,C=R*4,I=D.clippingState||null;Y.value=I,I=N(E,q,C,O);for(let _=0;_!==C;++_)I[_]=$[_];D.clippingState=I,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=R}};function G(){if(Y.value!==$)Y.value=$,Y.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function N(H,q,O,E){let z=H!==null?H.length:0,F=null;if(z!==0){if(F=Y.value,E!==!0||F===null){let D=O+z*4,R=q.matrixWorldInverse;if(X.getNormalMatrix(R),F===null||F.length<D)F=new Float32Array(D);for(let C=0,I=O;C!==z;++C,I+=4)U.copy(H[C]).applyMatrix4(R,X),U.normal.toArray(F,I),F[I+3]=U.constant}Y.value=F,Y.needsUpdate=!0}return Q.numPlanes=z,Q.numIntersection=0,F}}var YX=256,SN=3,jN=20,PX=256,TX=16,vN=3,fN=new l,bN=new a0;class kQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new GZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:W=256,position:U=fN}=Z,X=this._renderer;this._setSize(W);let Y=this._allocateTarget(),G=this._getSourceTarget(!0);if(Q>0)G.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:H,autoClearDepth:q,autoClearStencil:O}=X,E=J.background;if(X.autoClear=!0,X.autoClearColor=!0,X.autoClearDepth=!0,X.autoClearStencil=!0,E===null)J.background=X.getClearColor(bN);let z=new n6($,K,G);if(z.position.copy(U),z.update(X,J),X.autoClear=N,X.autoClearColor=H,X.autoClearDepth=q,X.autoClearStencil=O,J.background=E,Q>0)G.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(YX,UQ(J))}_fromTexture(J,Q){if(J.mapping===D8||J.mapping===J8)this._setSize(J.image.length===0?YX:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=_Q(J,!1,!1),$=Math.log2(J)-SN;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=_Q(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=yN(),this._integrationMaterial=hN();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/TX);for(let W=0;W<=$;W++){let U=kQ.lodToRoughness(W,$);if(W>$-vN)Z.roughness.value=U,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let X=U>0?Math.log2(Q)+0.5*Math.log2(6/(PX*Math.pow(U,4)))+0.5:0;K.roughness.value=U,K.lodBias.value=X,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=xN();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._cubeMapGenerator.render(J,0,$),K.envMap.value=J.texture,this._cubeMapGenerator.render(Z,0,$)}}function yN(){return O6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${PX}u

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
	`)}function hN(){return O6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:TX}},`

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
	`)}function xN(){return O6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jN}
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
	`)}function gN(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(q,O=!1){if(q===null||q===void 0)return null;if(O)return U(q);return W(q)}function W(q){if(q&&q.isTexture){let O=q.mapping;if(O===g6||O===p6)if(Q.has(q)){let E=Q.get(q).texture;return X(E,q.mapping)}else{let E=q.image;if(E&&E.height>0){let z=new AQ(E.height);return z.fromEquirectangularTexture(J,q),Q.set(q,z),q.addEventListener("dispose",G),X(z.texture,q.mapping)}else return null}}return q}function U(q){if(q&&q.isTexture&&q.isPMREMTexture!==!0){let O=q.mapping,E=O===g6||O===p6,z=O===D8||O===J8;if(E||z){let F=$.get(q),D=F!==void 0?F.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==D){if(K===null)K=new kQ(J);return F=E?K.fromEquirectangular(q,F):K.fromCubemap(q,F),F.texture.pmremVersion=q.pmremVersion,$.set(q,F),F.texture}else if(F!==void 0)return F.texture;else{let R=q.image;if(E&&R&&R.height>0||z&&R&&Y(R)){if(K===null)K=new kQ(J);return F=E?K.fromEquirectangular(q):K.fromCubemap(q),F.texture.pmremVersion=q.pmremVersion,$.set(q,F),q.addEventListener("dispose",N),F.texture}else return null}}}return q}function X(q,O){if(O===g6)q.mapping=D8;else if(O===p6)q.mapping=J8;return q}function Y(q){let O=0,E=6;for(let z=0;z<E;z++)if(q[z]!==void 0)O++;return O===E}function G(q){let O=q.target;O.removeEventListener("dispose",G);let E=Q.get(O);if(E!==void 0)Q.delete(O),E.dispose()}function N(q){let O=q.target;O.removeEventListener("dispose",N);let E=$.get(O);if(E!==void 0)$.delete(O),E.dispose()}function H(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:H}}function pN(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)M9("WebGLRenderer: "+K+" extension not supported.");return Z}}}function mN(J,Q,$,K){let Z={},W=new WeakMap,U=new FinalizationRegistry((E)=>delete Z[E]);function X(E){Y(E.target)}function Y(E){if(E.index!==null)Q.remove(E.index);for(let F in E.attributes)Q.remove(E.attributes[F]);E.removeEventListener("dispose",X),delete Z[E.id],U.unregister(E);let z=W.get(E);if(z)Q.remove(z),W.delete(E);if(K.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;$.memory.geometries--}function G(E,z){if(Z[z.id]!==void 0)return z;return z.addEventListener("dispose",X),Z[z.id]=new WeakRef(z),U.register(z,z.id,z),$.memory.geometries++,z}function N(E){let z=E.attributes;for(let F in z)Q.update(z[F],J.ARRAY_BUFFER)}function H(E){let z=E.index,F=E.attributes.position,D=0;if(F===void 0)return;let R=z!==null?z.count:F.count-1,I=new(F.count>=65535?qQ:NQ)(Math.ceil(R/3)*6,1),_=I.array;if(z!==null){let V=z.array;D=z.version;for(let B=0,w=0;B<R;B+=3){let v=V[B+0],j=V[B+1],p=V[B+2];_[w++]=v,_[w++]=j,_[w++]=j,_[w++]=p,_[w++]=p,_[w++]=v}}else{D=F.version;for(let V=0,B=0;V<R;V+=3){let w=V+0,v=V+1,j=V+2;_[B++]=w,_[B++]=v,_[B++]=v,_[B++]=j,_[B++]=j,_[B++]=w}}I.version=D;let k=W.get(E);if(k)Q.remove(k);W.set(E,I)}function q(E){let z=W.get(E);if(z){let F=E.index;if(F!==null){if(z.version<F.version)H(E)}}else H(E);return W.get(E)}function O(){for(let E in Z){let z=Z[E].deref();if(z!==void 0)Y(z)}}return{get:G,update:N,getWireframeAttribute:q,dispose:O}}function uN(J,Q,$){let K;function Z(H){K=H}let W,U;function X(H){W=H.type,U=H.bytesPerElement}function Y(H,q){J.drawElements(K,q,W,H*U),$.update(q,K,1)}function G(H,q,O){if(O===0)return;J.drawElementsInstanced(K,q,W,H*U,O),$.update(q,K,O)}function N(H,q,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,q,0,W,H,0,O);let z=0;for(let F=0;F<O;F++)z+=q[F];$.update(z,K,1)}this.setMode=Z,this.setIndex=X,this.render=Y,this.renderInstances=G,this.renderMultiDraw=N}function lN(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(W,U,X){switch($.calls++,U){case J.TRIANGLES:$.triangles+=X*(W/3);break;case J.LINES:$.lines+=X*(W/2);break;case J.LINE_STRIP:$.lines+=X*(W-1);break;case J.LINE_LOOP:$.lines+=X*W;break;case J.POINTS:$.points+=X*W;break;default:c0("WebGLInfo: Unknown draw mode:",U);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function dN(J,Q,$){let K=new WeakMap,Z=new EJ;function W(U,X,Y){let G=U.morphTargetInfluences,N=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,H=N!==void 0?N.length:0,q=K.get(X);if(q===void 0||q.count!==H){let w=function(){V.dispose(),K.delete(X),X.removeEventListener("dispose",w)};if(q!==void 0)q.texture.dispose();let O=X.morphAttributes.position!==void 0,E=X.morphAttributes.normal!==void 0,z=X.morphAttributes.color!==void 0,F=X.morphAttributes.position||[],D=X.morphAttributes.normal||[],R=X.morphAttributes.color||[],C=0;if(O===!0)C=1;if(E===!0)C=2;if(z===!0)C=3;let I=X.attributes.position.count*C,_=1;if(I>Q.maxTextureSize)_=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let k=new Float32Array(I*_*4*H),V=new YQ(k,I,_,H);V.type=_9,V.needsUpdate=!0;let B=C*4;for(let v=0;v<H;v++){let j=F[v],p=D[v],f=R[v],b=I*_*4*v;for(let d=0;d<j.count;d++){let a=d*B;if(O===!0)Z.fromBufferAttribute(j,d),k[b+a+0]=Z.x,k[b+a+1]=Z.y,k[b+a+2]=Z.z,k[b+a+3]=0;if(E===!0)Z.fromBufferAttribute(p,d),k[b+a+4]=Z.x,k[b+a+5]=Z.y,k[b+a+6]=Z.z,k[b+a+7]=0;if(z===!0)Z.fromBufferAttribute(f,d),k[b+a+8]=Z.x,k[b+a+9]=Z.y,k[b+a+10]=Z.z,k[b+a+11]=f.itemSize===4?Z.w:1}}q={count:H,texture:V,size:new t0(I,_)},K.set(X,q),X.addEventListener("dispose",w)}if(U.isInstancedMesh===!0&&U.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",U.morphTexture,$);else{let O=0;for(let z=0;z<G.length;z++)O+=G[z];let E=X.morphTargetsRelative?1:1-O;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",E),Y.getUniforms().setValue(J,"morphTargetInfluences",G)}Y.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:W}}function cN(J,Q,$,K,Z){let W=new WeakMap;function U(G){let N=Z.render.frame,H=G.geometry,q=Q.get(G,H);if(W.get(q)!==N)Q.update(q),W.set(q,N);if(G.isInstancedMesh){if(G.hasEventListener("dispose",Y)===!1)G.addEventListener("dispose",Y);if(W.get(G)!==N){if($.update(G.instanceMatrix,J.ARRAY_BUFFER),G.instanceColor!==null)$.update(G.instanceColor,J.ARRAY_BUFFER);W.set(G,N)}}if(G.isSkinnedMesh){let O=G.skeleton;if(W.get(O)!==N)O.update(),W.set(O,N)}return q}function X(){W=new WeakMap}function Y(G){let N=G.target;if(N.removeEventListener("dispose",Y),K.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:U,dispose:X}}var nN={[x$]:"LINEAR_TONE_MAPPING",[g$]:"REINHARD_TONE_MAPPING",[p$]:"CINEON_TONE_MAPPING",[m$]:"ACES_FILMIC_TONE_MAPPING",[l$]:"AGX_TONE_MAPPING",[d$]:"NEUTRAL_TONE_MAPPING",[u$]:"CUSTOM_TONE_MAPPING"};function iN(J,Q,$,K,Z,W){let U=new K9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:W,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,Y=null,G=null,N=new W9;N.setAttribute("position",new lJ([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new lJ([0,2,0,0,2,0],2));let H=new uK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new hJ(N,H),O=new QZ(-1,1,1,-1,0,1),E=null,z=null,F=!1,D,R=null,C=[],I=!1,_=performance.now();this.setSize=function(k,V){if(U.setSize(k,V),X!==null)X.setSize(k,V);if(Y!==null)Y.setSize(k,V);for(let B=0;B<C.length;B++){let w=C[B];if(w.setSize)w.setSize(k,V)}},this.setEffects=function(k){C=k,I=C.length>0&&C[0].isRenderPass===!0;let{width:V,height:B}=U;if(C.length>0&&X===null)X=new K9(V,B,{type:k9,depthBuffer:!1,stencilBuffer:!1}),Y=new K9(V,B,{type:k9,depthBuffer:!1,stencilBuffer:!1});let w=Z===!0&&C.some((v)=>v.needsDepthTexture===!0);if(w!==(U.depthTexture!==null)){if(w===!0&&G===null){if(G=new K8(V,B),W===!0)G.format=p9,G.type=F8}U.dispose(),U.depthTexture=w?G:null,U.resolveDepthBuffer=w,U.storeMultisampledDepthBuffer=w}for(let v=0;v<C.length;v++){let j=C[v];if(j.setSize)j.setSize(V,B);if(w&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(G)}},this.begin=function(k,V){if(F)return!1;if(k.toneMapping===C9&&C.length===0)return!1;if(R=V,V!==null){let{width:B,height:w}=V;if(U.width!==B||U.height!==w)this.setSize(B,w)}if(I===!1)k.setRenderTarget(U);return D=k.toneMapping,k.toneMapping=C9,!0},this.hasRenderPass=function(){return I},this.end=function(k){k.toneMapping=D,F=!0;let V=performance.now(),B=(V-_)/1000;_=V;let w=U,v=X;for(let j=0;j<C.length;j++){let p=C[j];if(p.enabled===!1)continue;if(p.render(k,v,w,B),p.needsSwap!==!1)w=v,v=v===X?Y:X}if(E!==k.outputColorSpace||z!==k.toneMapping){if(E=k.outputColorSpace,z=k.toneMapping,H.defines={},XJ.getTransfer(E)===FJ)H.defines.SRGB_TRANSFER="";let j=nN[z];if(j)H.defines[j]="";H.needsUpdate=!0}H.uniforms.tDiffuse.value=w.texture,k.setRenderTarget(R),k.render(q,O),R=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(U.dispose(),X!==null)X.dispose();if(Y!==null)Y.dispose();if(G!==null)G.dispose();N.dispose(),H.dispose()}}var SX=new SJ,jX=new K8(1,1),vX=new zQ(1),fX=new YQ,bX=new xK,yX=new VQ,GX=[],HX=[],NX=new Float32Array(16),qX=new Float32Array(9),OX=new Float32Array(4);function D6(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,W=GX[Z];if(W===void 0)W=new Float32Array(Z),GX[Z]=W;if(Q!==0){K.toArray(W,0);for(let U=1,X=0;U!==Q;++U)X+=$,J[U].toArray(W,X)}return W}function wJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function PJ(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function wQ(J,Q){let $=HX[Q];if($===void 0)$=new Int32Array(Q),HX[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function sN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function oN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(wJ($,Q))return;J.uniform2fv(this.addr,Q),PJ($,Q)}}function aN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(wJ($,Q))return;J.uniform3fv(this.addr,Q),PJ($,Q)}}function rN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(wJ($,Q))return;J.uniform4fv(this.addr,Q),PJ($,Q)}}function tN(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(wJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),PJ($,Q)}else{if(wJ($,K))return;OX.set(K),J.uniformMatrix2fv(this.addr,!1,OX),PJ($,K)}}function eN(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(wJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),PJ($,Q)}else{if(wJ($,K))return;qX.set(K),J.uniformMatrix3fv(this.addr,!1,qX),PJ($,K)}}function Jq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(wJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),PJ($,Q)}else{if(wJ($,K))return;NX.set(K),J.uniformMatrix4fv(this.addr,!1,NX),PJ($,K)}}function Qq(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function $q(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(wJ($,Q))return;J.uniform2iv(this.addr,Q),PJ($,Q)}}function Kq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(wJ($,Q))return;J.uniform3iv(this.addr,Q),PJ($,Q)}}function Zq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(wJ($,Q))return;J.uniform4iv(this.addr,Q),PJ($,Q)}}function Wq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function Uq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(wJ($,Q))return;J.uniform2uiv(this.addr,Q),PJ($,Q)}}function Xq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(wJ($,Q))return;J.uniform3uiv(this.addr,Q),PJ($,Q)}}function Yq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(wJ($,Q))return;J.uniform4uiv(this.addr,Q),PJ($,Q)}}function PQ(J){if(J.version===0)J.compareFunction=vK,J.needsUpdate=!0;return J}function Gq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=PQ(jX);else W=SX;$.setTexture2D(Q||W,Z)}function Hq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||bX,Z)}function Nq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=PQ(vX);else W=yX;$.setTextureCube(Q||W,Z)}function qq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||fX,Z)}function Oq(J){switch(J){case 5126:return sN;case 35664:return oN;case 35665:return aN;case 35666:return rN;case 35674:return tN;case 35675:return eN;case 35676:return Jq;case 5124:case 35670:return Qq;case 35667:case 35671:return $q;case 35668:case 35672:return Kq;case 35669:case 35673:return Zq;case 5125:return Wq;case 36294:return Uq;case 36295:return Xq;case 36296:return Yq;case 35678:case 36198:case 36298:case 36306:case 35682:return Gq;case 35679:case 36299:case 36307:return Hq;case 35680:case 36300:case 36308:case 36293:return Nq;case 36289:case 36303:case 36311:case 36292:return qq}}function Dq(J,Q){J.uniform1fv(this.addr,Q)}function Fq(J,Q){let $=D6(Q,this.size,2);J.uniform2fv(this.addr,$)}function Vq(J,Q){let $=D6(Q,this.size,3);J.uniform3fv(this.addr,$)}function Eq(J,Q){let $=D6(Q,this.size,4);J.uniform4fv(this.addr,$)}function zq(J,Q){let $=D6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function Lq(J,Q){let $=D6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function Rq(J,Q){let $=D6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function Mq(J,Q){J.uniform1iv(this.addr,Q)}function Bq(J,Q){J.uniform2iv(this.addr,Q)}function Iq(J,Q){J.uniform3iv(this.addr,Q)}function Cq(J,Q){J.uniform4iv(this.addr,Q)}function _q(J,Q){J.uniform1uiv(this.addr,Q)}function kq(J,Q){J.uniform2uiv(this.addr,Q)}function Aq(J,Q){J.uniform3uiv(this.addr,Q)}function wq(J,Q){J.uniform4uiv(this.addr,Q)}function Pq(J,Q,$){let K=this.cache,Z=Q.length,W=wQ($,Z);if(!wJ(K,W))J.uniform1iv(this.addr,W),PJ(K,W);let U;if(this.type===J.SAMPLER_2D_SHADOW)U=PQ(jX);else U=SX;for(let X=0;X!==Z;++X)$.setTexture2D(Q[X]||U,W[X])}function Tq(J,Q,$){let K=this.cache,Z=Q.length,W=wQ($,Z);if(!wJ(K,W))J.uniform1iv(this.addr,W),PJ(K,W);for(let U=0;U!==Z;++U)$.setTexture3D(Q[U]||bX,W[U])}function Sq(J,Q,$){let K=this.cache,Z=Q.length,W=wQ($,Z);if(!wJ(K,W))J.uniform1iv(this.addr,W),PJ(K,W);let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=PQ(vX);else U=yX;for(let X=0;X!==Z;++X)$.setTextureCube(Q[X]||U,W[X])}function jq(J,Q,$){let K=this.cache,Z=Q.length,W=wQ($,Z);if(!wJ(K,W))J.uniform1iv(this.addr,W),PJ(K,W);for(let U=0;U!==Z;++U)$.setTexture2DArray(Q[U]||fX,W[U])}function vq(J){switch(J){case 5126:return Dq;case 35664:return Fq;case 35665:return Vq;case 35666:return Eq;case 35674:return zq;case 35675:return Lq;case 35676:return Rq;case 5124:case 35670:return Mq;case 35667:case 35671:return Bq;case 35668:case 35672:return Iq;case 35669:case 35673:return Cq;case 5125:return _q;case 36294:return kq;case 36295:return Aq;case 36296:return wq;case 35678:case 36198:case 36298:case 36306:case 35682:return Pq;case 35679:case 36299:case 36307:return Tq;case 35680:case 36300:case 36308:case 36293:return Sq;case 36289:case 36303:case 36311:case 36292:return jq}}class hX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=Oq(Q.type)}}class xX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=vq(Q.type)}}class gX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,W=K.length;Z!==W;++Z){let U=K[Z];U.setValue(J,Q[U.id],$)}}}var UZ=/(\w+)(\])?(\[|\.)?/g;function DX(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function fq(J,Q,$){let K=J.name,Z=K.length;UZ.lastIndex=0;while(!0){let W=UZ.exec(K),U=UZ.lastIndex,X=W[1],Y=W[2]==="]",G=W[3];if(Y)X=X|0;if(G===void 0||G==="["&&U+2===Z){DX($,G===void 0?new hX(X,J,Q):new xX(X,J,Q));break}else{let H=$.map[X];if(H===void 0)H=new gX(X),DX($,H);$=H}}}class o6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let U=J.getActiveUniform(Q,W),X=J.getUniformLocation(Q,U.name);fq(U,X,this)}let K=[],Z=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(W);else Z.push(W);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,W=Q.length;Z!==W;++Z){let U=Q[Z],X=$[U.id];if(X.needsUpdate!==!1)U.setValue(J,X.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let W=J[K];if(W.id in Q)$.push(W)}return $}}function FX(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var bq=37297,yq=0;function hq(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let U=Z;U<W;U++){let X=U+1;K.push(`${X===Q?">":" "} ${X}: ${$[U]}`)}return K.join(`
`)}var VX=new r0;function xq(J){XJ._getMatrix(VX,XJ.workingColorSpace,J);let Q=`mat3( ${VX.elements.map(($)=>$.toFixed(4))} )`;switch(XJ.getTransfer(J)){case TK:return[Q,"LinearTransferOETF"];case FJ:return[Q,"sRGBTransferOETF"];default:return i0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function EX(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(K&&W==="")return"";let U=/ERROR: 0:(\d+)/.exec(W);if(U){let X=parseInt(U[1]);return $.toUpperCase()+`

`+W+`

`+hq(J.getShaderSource(Q),X)}else return W}function gq(J,Q){let $=xq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pq={[x$]:"Linear",[g$]:"Reinhard",[p$]:"Cineon",[m$]:"ACESFilmic",[l$]:"AgX",[d$]:"Neutral",[u$]:"Custom"};function mq(J,Q){let $=pq[Q];if($===void 0)return i0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var CQ=new l;function uq(){XJ.getLuminanceCoefficients(CQ);let J=CQ.x.toFixed(4),Q=CQ.y.toFixed(4),$=CQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function lq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(s6).join(`
`)}function dq(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function cq(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let W=J.getActiveAttrib(Q,Z),U=W.name,X=1;if(W.type===J.FLOAT_MAT2)X=2;if(W.type===J.FLOAT_MAT3)X=3;if(W.type===J.FLOAT_MAT4)X=4;$[U]={type:W.type,location:J.getAttribLocation(Q,U),locationSize:X}}return $}function s6(J){return J!==""}function zX(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function LX(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var nq=/^[ \t]*#include +<([\w\d./]+)>/gm;function YZ(J){return J.replace(nq,iq)}function iq(J,Q){let $=QJ[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return YZ($)}var sq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function RX(J){return J.replace(sq,oq)}function oq(J,Q,$,K){let Z="";for(let W=parseInt(Q);W<parseInt($);W++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return Z}function MX(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var aq={[h6]:"SHADOWMAP_TYPE_PCF",[X6]:"SHADOWMAP_TYPE_VSM"};function rq(J){return aq[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tq={[J8]:"ENVMAP_MODE_REFRACTION"};function eq(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return tq[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J1={[AU]:"ENVMAP_BLENDING_MULTIPLY",[wU]:"ENVMAP_BLENDING_MIX",[PU]:"ENVMAP_BLENDING_ADD"};function Q1(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return J1[J.combine]||"ENVMAP_BLENDING_NONE"}function $1(J,Q,$,K){let Z=J.getContext(),W=$.defines,U=$.vertexShader,X=$.fragmentShader,Y=rq($),G=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=eq($),H=Q1($),q=lq($),O=dq(W),E=Z.createProgram(),z,F,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(z=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(s6).join(`
`),z.length>0)z+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(s6).join(`
`),F.length>0)F+=`
`}else z=[MX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(s6).join(`
`),F=[MX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.envMap?"#define "+N:"",$.envMap?"#define "+H:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==C9?"#define TONE_MAPPING":"",$.toneMapping!==C9?QJ.tonemapping_pars_fragment:"",$.toneMapping!==C9?mq("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",QJ.colorspace_pars_fragment,gq("linearToOutputTexel",$.outputColorSpace),uq(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(s6).join(`
`);if(U=YZ(U),U=zX(U,$),U=LX(U,$),X=YZ(X),X=zX(X,$),X=LX(X,$),U=RX(U),X=RX(X),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,z=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+z,F=["#define varying in",$.glslVersion===fK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===fK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let R=D+z+U,C=D+F+X,I=FX(Z,Z.VERTEX_SHADER,R),_=FX(Z,Z.FRAGMENT_SHADER,C);if(Z.attachShader(E,I),Z.attachShader(E,_),$.index0AttributeName!==void 0)Z.bindAttribLocation(E,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(E,0,"position");Z.linkProgram(E);function k(v){if(J.debug.checkShaderErrors){let j=Z.getProgramInfoLog(E)||"",p=Z.getShaderInfoLog(I)||"",f=Z.getShaderInfoLog(_)||"",b=j.trim(),d=p.trim(),a=f.trim(),y=!0,t=!0;if(Z.getProgramParameter(E,Z.LINK_STATUS)===!1)if(y=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,E,I,_);else{let c=EX(Z,I,"vertex"),r=EX(Z,_,"fragment");c0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(E,Z.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+b+`
`+c+`
`+r)}else if(b!=="")i0("WebGLProgram: Program Info Log:",b);else if(d===""||a==="")t=!1;if(t)v.diagnostics={runnable:y,programLog:b,vertexShader:{log:d,prefix:z},fragmentShader:{log:a,prefix:F}}}Z.deleteShader(I),Z.deleteShader(_),V=new o6(Z,E),B=cq(Z,E)}let V;this.getUniforms=function(){if(V===void 0)k(this);return V};let B;this.getAttributes=function(){if(B===void 0)k(this);return B};let w=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=Z.getProgramParameter(E,bq);return w},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(E),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=yq++,this.cacheKey=Q,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=_,this}var K1=0;class pX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new mX(J),Q.set(J,$);return $}}class mX{constructor(J){this.id=K1++,this.code=J,this.usedTimes=0}}function Z1(J){return J===E8||J===KQ||J===ZQ}function W1(J,Q,$,K,Z,W){let U=new GQ,X=new pX,Y=new Set,G=[],N=new Map,H=K.logarithmicDepthBuffer,q={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(V){if(Y.add(V),V===0)return"uv";return`uv${V}`}function E(V,B,w,v,j,p){let f=v.fog,b=j.geometry,d=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?v.environment:null,a=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,y=Q.get(V.envMap||d,a),t=q[V.type],c=K.precision;if(V.precision!==null){if(c=K.getMaxPrecision(V.precision),c!==V.precision)i0("WebGLProgram.getParameters:",V.precision,"not supported, using",c,"instead.")}let r=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,M0=r!==void 0?r.length:0,G0=0;if(b.morphAttributes.position!==void 0)G0=1;if(b.morphAttributes.normal!==void 0)G0=2;if(b.morphAttributes.color!==void 0)G0=3;let i,$0,N0,A0;if(t){let C0=w9[t];i=C0.vertexShader,$0=C0.fragmentShader}else{i=V.vertexShader,$0=V.fragmentShader;let C0=X.getVertexShaderStage(V),$J=X.getFragmentShaderStage(V);X.update(V,C0,$J),N0=C0.id,A0=$J.id}let E0=J.getRenderTarget(),x=J.state.buffers.depth.getReversed(),Q0=j.isInstancedMesh===!0,h=j.isBatchedMesh===!0,W0=!!V.map,H0=!!V.matcap,X0=!!y,O0=X0&&y.isPMREMTexture===!0,B0=!!V.aoMap,T0=!!V.lightMap,p0=!!V.bumpMap&&V.wireframe===!1,l0=!!V.normalMap,e0=!!V.displacementMap,ZJ=!!V.emissiveMap,NJ=!!V.metalnessMap,BJ=!!V.roughnessMap,S=V.anisotropy>0,s0=V.clearcoat>0,Z0=V.diffuseRoughness>0,j0=V.dispersion>0,J0=V.retroreflectivity>0,o0=V.iridescence>0,S0=V.sheen>0,d0=V.transmission>0,kJ=S&&!!V.anisotropyMap,A=s0&&!!V.clearcoatMap,L=s0&&!!V.clearcoatNormalMap,g=s0&&!!V.clearcoatRoughnessMap,Y0=Z0&&!!V.diffuseRoughnessMap,K0=o0&&!!V.iridescenceMap,D0=o0&&!!V.iridescenceThicknessMap,z0=S0&&!!V.sheenColorMap,s=S0&&!!V.sheenRoughnessMap,e=!!V.specularMap,V0=!!V.specularColorMap,m0=!!V.specularIntensityMap,P=d0&&!!V.transmissionMap,o=d0&&!!V.thicknessMap,U0=!!V.gradientMap,q0=!!V.alphaMap,I0=V.alphaTest>0,k0=!!V.alphaHash,v0=!!V.extensions,F0=C9;if(V.toneMapped){if(E0===null||E0.isXRRenderTarget===!0)F0=J.toneMapping}let JJ=O0?y.isCompressedCubeTexture?y.image[0].mipmaps:y.mipmaps:null,x0={shaderID:t,shaderType:V.type,shaderName:V.name,vertexShader:i,fragmentShader:$0,defines:V.defines,customVertexShaderID:N0,customFragmentShaderID:A0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:c,batching:h,batchingColor:h&&j._colorsTexture!==null,instancing:Q0,instancingColor:Q0&&j.instanceColor!==null,instancingMorph:Q0&&j.morphTexture!==null,outputColorSpace:E0===null?J.outputColorSpace:E0.isXRRenderTarget===!0?E0.texture.colorSpace:XJ.workingColorSpace,alphaToCoverage:!!V.alphaToCoverage,map:W0,matcap:H0,envMap:X0,envMapMode:X0&&y.mapping,envMapPMREM:O0,envMapMaxLod:O0?JJ.length-1:null,envMapSize:O0?JJ[0].width:null,aoMap:B0,lightMap:T0,bumpMap:p0,normalMap:l0,displacementMap:e0,emissiveMap:ZJ,normalMapObjectSpace:l0&&V.normalMapType===pU,normalMapTangentSpace:l0&&V.normalMapType===wK,packedNormalMap:l0&&V.normalMapType===wK&&Z1(V.normalMap.format),metalnessMap:NJ,roughnessMap:BJ,anisotropy:S,anisotropyMap:kJ,clearcoat:s0,clearcoatMap:A,clearcoatNormalMap:L,clearcoatRoughnessMap:g,diffuseRoughness:Z0,diffuseRoughnessMap:Y0,dispersion:j0,retroreflection:J0,iridescence:o0,iridescenceMap:K0,iridescenceThicknessMap:D0,sheen:S0,sheenColorMap:z0,sheenRoughnessMap:s,specularMap:e,specularColorMap:V0,specularIntensityMap:m0,transmission:d0,transmissionMap:P,thicknessMap:o,gradientMap:U0,opaque:V.transparent===!1&&V.blending===x6&&V.alphaToCoverage===!1,alphaMap:q0,alphaTest:I0,alphaHash:k0,combine:V.combine,mapUv:W0&&O(V.map.channel),aoMapUv:B0&&O(V.aoMap.channel),lightMapUv:T0&&O(V.lightMap.channel),bumpMapUv:p0&&O(V.bumpMap.channel),normalMapUv:l0&&O(V.normalMap.channel),displacementMapUv:e0&&O(V.displacementMap.channel),emissiveMapUv:ZJ&&O(V.emissiveMap.channel),metalnessMapUv:NJ&&O(V.metalnessMap.channel),roughnessMapUv:BJ&&O(V.roughnessMap.channel),anisotropyMapUv:kJ&&O(V.anisotropyMap.channel),clearcoatMapUv:A&&O(V.clearcoatMap.channel),clearcoatNormalMapUv:L&&O(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&O(V.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y0&&O(V.diffuseRoughnessMap.channel),iridescenceMapUv:K0&&O(V.iridescenceMap.channel),iridescenceThicknessMapUv:D0&&O(V.iridescenceThicknessMap.channel),sheenColorMapUv:z0&&O(V.sheenColorMap.channel),sheenRoughnessMapUv:s&&O(V.sheenRoughnessMap.channel),specularMapUv:e&&O(V.specularMap.channel),specularColorMapUv:V0&&O(V.specularColorMap.channel),specularIntensityMapUv:m0&&O(V.specularIntensityMap.channel),transmissionMapUv:P&&O(V.transmissionMap.channel),thicknessMapUv:o&&O(V.thicknessMap.channel),alphaMapUv:q0&&O(V.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(l0||S),vertexNormals:!!b.attributes.normal,vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!b.attributes.uv&&(W0||q0),fog:!!f,useFog:V.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:V.wireframe===!1&&(V.flatShading===!0||b.attributes.normal===void 0&&l0===!1&&(V.isMeshLambertMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isMeshPhysicalMaterial)),sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:H,reversedDepthBuffer:x,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:M0,morphTextureStride:G0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:p.filter((C0)=>C0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:F0,decodeVideoTexture:W0&&V.map.isVideoTexture===!0&&XJ.getTransfer(V.map.colorSpace)===FJ,decodeVideoTextureEmissive:ZJ&&V.emissiveMap.isVideoTexture===!0&&XJ.getTransfer(V.emissiveMap.colorSpace)===FJ,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===I9,flipSided:V.side===dJ,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:v0&&V.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(v0&&V.extensions.multiDraw===!0||h)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return x0.vertexUv1s=Y.has(1),x0.vertexUv2s=Y.has(2),x0.vertexUv3s=Y.has(3),Y.clear(),x0}function z(V){let B=[];if(V.shaderID)B.push(V.shaderID);else B.push(V.customVertexShaderID),B.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let w in V.defines)B.push(w),B.push(V.defines[w]);if(V.isRawShaderMaterial===!1)F(B,V),D(B,V);return B.push(V.customProgramCacheKey),B.join()}function F(V,B){V.push(B.precision),V.push(B.outputColorSpace),V.push(B.envMapMode),V.push(B.envMapPMREM),V.push(B.envMapMaxLod),V.push(B.envMapSize),V.push(B.mapUv),V.push(B.alphaMapUv),V.push(B.lightMapUv),V.push(B.aoMapUv),V.push(B.bumpMapUv),V.push(B.normalMapUv),V.push(B.displacementMapUv),V.push(B.emissiveMapUv),V.push(B.metalnessMapUv),V.push(B.roughnessMapUv),V.push(B.anisotropyMapUv),V.push(B.clearcoatMapUv),V.push(B.clearcoatNormalMapUv),V.push(B.clearcoatRoughnessMapUv),V.push(B.diffuseRoughnessMapUv),V.push(B.iridescenceMapUv),V.push(B.iridescenceThicknessMapUv),V.push(B.sheenColorMapUv),V.push(B.sheenRoughnessMapUv),V.push(B.specularMapUv),V.push(B.specularColorMapUv),V.push(B.specularIntensityMapUv),V.push(B.transmissionMapUv),V.push(B.thicknessMapUv),V.push(B.combine),V.push(B.fogExp2),V.push(B.sizeAttenuation),V.push(B.morphTargetsCount),V.push(B.numSunLights),V.push(B.numDirLights),V.push(B.numPointLights),V.push(B.numSpotLights),V.push(B.numSpotLightMaps),V.push(B.numHemiLights),V.push(B.numRectAreaLights),V.push(B.numSunLightShadows),V.push(B.numDirLightShadows),V.push(B.numPointLightShadows),V.push(B.numSpotLightShadows),V.push(B.numSpotLightShadowsWithMaps),V.push(B.numLightProbeGrids),V.push(B.shadowMapType),V.push(B.toneMapping),V.push(B.numClippingPlanes),V.push(B.numClipIntersection),V.push(B.depthPacking)}function D(V,B){if(U.disableAll(),B.instancing)U.enable(0);if(B.instancingColor)U.enable(1);if(B.instancingMorph)U.enable(2);if(B.matcap)U.enable(3);if(B.envMap)U.enable(4);if(B.normalMapObjectSpace)U.enable(5);if(B.normalMapTangentSpace)U.enable(6);if(B.clearcoat)U.enable(7);if(B.iridescence)U.enable(8);if(B.alphaTest)U.enable(9);if(B.vertexColors)U.enable(10);if(B.vertexAlphas)U.enable(11);if(B.vertexUv1s)U.enable(12);if(B.vertexUv2s)U.enable(13);if(B.vertexUv3s)U.enable(14);if(B.vertexTangents)U.enable(15);if(B.anisotropy)U.enable(16);if(B.alphaHash)U.enable(17);if(B.batching)U.enable(18);if(B.dispersion)U.enable(19);if(B.retroreflection)U.enable(24);if(B.diffuseRoughness)U.enable(25);if(B.batchingColor)U.enable(20);if(B.gradientMap)U.enable(21);if(B.packedNormalMap)U.enable(22);if(B.vertexNormals)U.enable(23);if(V.push(U.mask),U.disableAll(),B.fog)U.enable(0);if(B.useFog)U.enable(1);if(B.flatShading)U.enable(2);if(B.logarithmicDepthBuffer)U.enable(3);if(B.reversedDepthBuffer)U.enable(4);if(B.skinning)U.enable(5);if(B.morphTargets)U.enable(6);if(B.morphNormals)U.enable(7);if(B.morphColors)U.enable(8);if(B.premultipliedAlpha)U.enable(9);if(B.shadowMapEnabled)U.enable(10);if(B.doubleSided)U.enable(11);if(B.flipSided)U.enable(12);if(B.useDepthPacking)U.enable(13);if(B.dithering)U.enable(14);if(B.transmission)U.enable(15);if(B.sheen)U.enable(16);if(B.opaque)U.enable(17);if(B.pointsUvs)U.enable(18);if(B.decodeVideoTexture)U.enable(19);if(B.decodeVideoTextureEmissive)U.enable(20);if(B.alphaToCoverage)U.enable(21);if(B.numLightProbeGrids>0)U.enable(22);if(B.hasPositionAttribute)U.enable(23);V.push(U.mask)}function R(V){let B=q[V.type],w;if(B){let v=w9[B];w=JX.clone(v.uniforms)}else w=V.uniforms;return w}function C(V,B){let w=N.get(B);if(w!==void 0)++w.usedTimes;else w=new $1(J,B,V,Z),G.push(w),N.set(B,w);return w}function I(V){if(--V.usedTimes===0){let B=G.indexOf(V);G[B]=G[G.length-1],G.pop(),N.delete(V.cacheKey),V.destroy()}}function _(V){X.remove(V)}function k(){X.dispose()}return{getParameters:E,getProgramCacheKey:z,getUniforms:R,acquireProgram:C,releaseProgram:I,releaseShaderCache:_,programs:G,dispose:k}}function U1(){let J=new WeakMap;function Q(U){return J.has(U)}function $(U){let X=J.get(U);if(X===void 0)X={},J.set(U,X);return X}function K(U){J.delete(U)}function Z(U,X,Y){J.get(U)[X]=Y}function W(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:W}}function X1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function BX(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function IX(){let J=[],Q=0,$=[],K=[],Z=[];function W(){Q=0,$.length=0,K.length=0,Z.length=0}function U(q){let O=0;if(q.isInstancedMesh)O+=2;if(q.isSkinnedMesh)O+=1;return O}function X(q,O,E,z,F,D){let R=J[Q];if(R===void 0)R={id:q.id,object:q,geometry:O,material:E,materialVariant:U(q),groupOrder:z,renderOrder:q.renderOrder,z:F,group:D},J[Q]=R;else R.id=q.id,R.object=q,R.geometry=O,R.material=E,R.materialVariant=U(q),R.groupOrder=z,R.renderOrder=q.renderOrder,R.z=F,R.group=D;return Q++,R}function Y(q,O,E,z,F,D,R){if(R.reversedDepth===!0)F=-F;let C=X(q,O,E,z,F,D);if(E.transmission>0)K.push(C);else if(E.transparent===!0)Z.push(C);else $.push(C)}function G(q,O,E,z,F,D){let R=X(q,O,E,z,F,D);if(E.transmission>0)K.unshift(R);else if(E.transparent===!0)Z.unshift(R);else $.unshift(R)}function N(q,O){if($.length>1)$.sort(q||X1);if(K.length>1)K.sort(O||BX);if(Z.length>1)Z.sort(O||BX)}function H(){for(let q=Q,O=J.length;q<O;q++){let E=J[q];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:W,push:Y,unshift:G,finish:H,sort:N}}function Y1(){let J=new WeakMap;function Q(K,Z){let W=J.get(K),U;if(W===void 0)U=new IX,J.set(K,[U]);else if(Z>=W.length)U=new IX,W.push(U);else U=W[Z];return U}function $(){J=new WeakMap}return{get:Q,dispose:$}}function G1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new l,color:new a0};break;case"SpotLight":$={position:new l,direction:new l,color:new a0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new l,color:new a0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new l,skyColor:new a0,groundColor:new a0};break;case"RectAreaLight":$={color:new a0,position:new l,halfWidth:new l,halfHeight:new l};break}return J[Q.id]=$,$}}}function H1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var N1=0;function q1(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function O1(J){let Q=new G1,$=H1(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Z=new l,W=new RJ,U=new RJ;function X(G){let N=0,H=0,q=0,O=0,E=0,z=0,F=0,D=0,R=0,C=0,I=0,_=0,k=0,V=0,B=0,w=0;G.sort(q1);for(let j=0,p=G.length;j<p;j++){let f=G[j],b=f.color,d=f.intensity,a=f.distance,y=null;if(f.shadow&&f.shadow.map)if(f.shadow.map.texture.format===E8)y=f.shadow.map.texture;else y=f.shadow.map.depthTexture||f.shadow.map.texture;if(f.isAmbientLight)N+=b.r*d,H+=b.g*d,q+=b.b*d;else if(f.isSunLight){let t=Q.get(f);if(t.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let c=f.shadow,r=$.get(f);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),K.sunShadow[E]=r,K.sunShadowMap[E]=y;let M0=c.getViewportCount();for(let G0=0;G0<M0;G0++)K.sunShadowMatrix[z+G0]=c.getMatrix(G0),K.sunShadowCascade[z+G0]=c._cascadeData[G0];z+=M0,E++}K.sun[O]=t,O++}else if(f.isDirectionalLight){let t=Q.get(f);if(t.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let c=f.shadow,r=$.get(f);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,K.directionalShadow[F]=r,K.directionalShadowMap[F]=y,K.directionalShadowMatrix[F]=f.shadow.matrix,_++}K.directional[F]=t,F++}else if(f.isSpotLight){let t=Q.get(f);t.position.setFromMatrixPosition(f.matrixWorld),t.color.copy(b).multiplyScalar(d),t.distance=a,t.coneCos=Math.cos(f.angle),t.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),t.decay=f.decay,K.spot[R]=t;let c=f.shadow;if(f.map){if(K.spotLightMap[B]=f.map,B++,c.updateMatrices(f),f.castShadow)w++}if(K.spotLightMatrix[R]=c.matrix,f.castShadow){let r=$.get(f);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,K.spotShadow[R]=r,K.spotShadowMap[R]=y,V++}R++}else if(f.isRectAreaLight){let t=Q.get(f);t.color.copy(b).multiplyScalar(d),t.halfWidth.set(f.width*0.5,0,0),t.halfHeight.set(0,f.height*0.5,0),K.rectArea[C]=t,C++}else if(f.isPointLight){let t=Q.get(f);if(t.color.copy(f.color).multiplyScalar(f.intensity),t.distance=f.distance,t.decay=f.decay,f.castShadow){let c=f.shadow,r=$.get(f);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,r.shadowCameraNear=c.camera.near,r.shadowCameraFar=c.camera.far,K.pointShadow[D]=r,K.pointShadowMap[D]=y,K.pointShadowMatrix[D]=f.shadow.matrix,k++}K.point[D]=t,D++}else if(f.isHemisphereLight){let t=Q.get(f);t.skyColor.copy(f.color).multiplyScalar(d),t.groundColor.copy(f.groundColor).multiplyScalar(d),K.hemi[I]=t,I++}}if(C>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=_0.LTC_FLOAT_1,K.rectAreaLTC2=_0.LTC_FLOAT_2;else K.rectAreaLTC1=_0.LTC_HALF_1,K.rectAreaLTC2=_0.LTC_HALF_2;K.ambient[0]=N,K.ambient[1]=H,K.ambient[2]=q;let v=K.hash;if(v.sunLength!==O||v.directionalLength!==F||v.pointLength!==D||v.spotLength!==R||v.rectAreaLength!==C||v.hemiLength!==I||v.numSunShadows!==E||v.numDirectionalShadows!==_||v.numPointShadows!==k||v.numSpotShadows!==V||v.numSpotMaps!==B)K.sun.length=O,K.directional.length=F,K.spot.length=R,K.rectArea.length=C,K.point.length=D,K.hemi.length=I,K.sunShadow.length=E,K.sunShadowMap.length=E,K.sunShadowMatrix.length=z,K.sunShadowCascade.length=z,K.directionalShadow.length=_,K.directionalShadowMap.length=_,K.directionalShadowMatrix.length=_,K.pointShadow.length=k,K.pointShadowMap.length=k,K.pointShadowMatrix.length=k,K.spotShadow.length=V,K.spotShadowMap.length=V,K.spotLightMatrix.length=V+B-w,K.spotLightMap.length=B,K.numSpotLightShadowsWithMaps=w,v.sunLength=O,v.directionalLength=F,v.pointLength=D,v.spotLength=R,v.rectAreaLength=C,v.hemiLength=I,v.numSunShadows=E,v.numDirectionalShadows=_,v.numPointShadows=k,v.numSpotShadows=V,v.numSpotMaps=B,K.version=N1++}function Y(G,N){let H=0,q=0,O=0,E=0,z=0,F=0,D=N.matrixWorldInverse;for(let R=0,C=G.length;R<C;R++){let I=G[R];if(I.isSunLight){let _=K.sun[H];_.direction.setFromMatrixPosition(I.matrixWorld),_.direction.transformDirection(D),H++}else if(I.isDirectionalLight){let _=K.directional[q];_.direction.setFromMatrixPosition(I.matrixWorld),Z.setFromMatrixPosition(I.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(D),q++}else if(I.isSpotLight){let _=K.spot[E];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(D),_.direction.setFromMatrixPosition(I.matrixWorld),Z.setFromMatrixPosition(I.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(D),E++}else if(I.isRectAreaLight){let _=K.rectArea[z];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(D),U.identity(),W.copy(I.matrixWorld),W.premultiply(D),U.extractRotation(W),_.halfWidth.set(I.width*0.5,0,0),_.halfHeight.set(0,I.height*0.5,0),_.halfWidth.applyMatrix4(U),_.halfHeight.applyMatrix4(U),z++}else if(I.isPointLight){let _=K.point[O];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(D),O++}else if(I.isHemisphereLight){let _=K.hemi[F];_.direction.setFromMatrixPosition(I.matrixWorld),_.direction.transformDirection(D),F++}}}return{setup:X,setupView:Y,state:K}}function CX(J){let Q=new O1(J),$=[],K=[],Z=[];function W(H){N.camera=H,$.length=0,K.length=0,Z.length=0}function U(H){if(H.isLightProbeGrid)Z.push(H);else $.push(H)}function X(H){K.push(H)}function Y(){Q.setup($),Z.sort((H,q)=>H.priority-q.priority||H.id-q.id)}function G(H){Q.setupView($,H)}let N={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:N,setupLights:Y,setupLightsView:G,pushLight:U,pushShadow:X}}function D1(J){let Q=new WeakMap;function $(Z,W=0){let U=Q.get(Z),X;if(U===void 0)X=new CX(J),Q.set(Z,[X]);else if(W>=U.length)X=new CX(J),U.push(X);else X=U[W];return X}function K(){Q=new WeakMap}return{get:$,dispose:K}}var F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V1=`uniform sampler2D shadow_pass;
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
}`,E1=[new l(1,0,0),new l(-1,0,0),new l(0,1,0),new l(0,-1,0),new l(0,0,1),new l(0,0,-1)],z1=[new l(0,-1,0),new l(0,-1,0),new l(0,0,1),new l(0,0,-1),new l(0,-1,0),new l(0,-1,0)],_X=new RJ,i6=new l,XZ=new l;function L1(J,Q,$){let K=new U6,Z=new t0,W=new t0,U=new EJ,X=new lK,Y=new dK,G={},N=$.maxTextureSize,H={[Y6]:dJ,[dJ]:Y6,[I9]:I9},q=new sJ({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new t0},radius:{value:4}},vertexShader:F1,fragmentShader:V1}),O=q.clone();O.defines.HORIZONTAL_PASS=1;let E=new W9;E.setAttribute("position",new B9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new hJ(E,q),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=h6;let D=this.type;this.render=function(k,V,B){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(k.length===0)return;if(this.type===eW)i0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=h6;let w=J.getRenderTarget(),v=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending(O8),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let f=D!==this.type;if(f)V.traverse(function(b){if(b.material)if(Array.isArray(b.material))b.material.forEach((d)=>d.needsUpdate=!0);else b.material.needsUpdate=!0});for(let b=0,d=k.length;b<d;b++){let a=k[b],y=a.shadow;if(y===void 0){i0("WebGLShadowMap:",a,"has no shadow.");continue}if(y.autoUpdate===!1&&y.needsUpdate===!1)continue;Z.copy(y.mapSize);let t=y.getFrameExtents();if(Z.multiply(t),W.copy(y.mapSize),Z.x>N||Z.y>N){if(Z.x>N)W.x=Math.floor(N/t.x),Z.x=W.x*t.x,y.mapSize.x=W.x;if(Z.y>N)W.y=Math.floor(N/t.y),Z.y=W.y*t.y,y.mapSize.y=W.y}let c=J.state.buffers.depth.getReversed();if(y.camera._reversedDepth=c,y.map===null||f===!0){if(y.map!==null){if(y.map.depthTexture!==null)y.map.depthTexture.dispose(),y.map.depthTexture=null;y.map.dispose()}if(this.type===X6){if(a.isPointLight){i0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}y.map=new K9(Z.x,Z.y,{format:E8,type:k9,minFilter:$9,magFilter:$9,generateMipmaps:!1}),y.map.texture.name=a.name+".shadowMap",y.map.depthTexture=new K8(Z.x,Z.y,_9),y.map.depthTexture.name=a.name+".shadowMapDepth",y.map.depthTexture.format=V8,y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=yJ,y.map.depthTexture.magFilter=yJ}else{if(a.isPointLight)y.map=new AQ(Z.x),y.map.depthTexture=new zQ(Z.x,Q8);else y.map=new K9(Z.x,Z.y),y.map.depthTexture=new K8(Z.x,Z.y,Q8);if(y.map.depthTexture.name=a.name+".shadowMap",y.map.depthTexture.format=V8,this.type===h6)y.map.depthTexture.compareFunction=c?jK:SK,y.map.depthTexture.minFilter=$9,y.map.depthTexture.magFilter=$9;else y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=yJ,y.map.depthTexture.magFilter=yJ}y.camera.updateProjectionMatrix()}if(y.map.isWebGLCubeRenderTarget!==!0&&(y.map.width!==Z.x||y.map.height!==Z.y))y.map.setSize(Z.x,Z.y);let r=y.map.isWebGLCubeRenderTarget?6:y.getViewportCount();if(a.isPointLight!==!0)y.updateMatrices(a,B);let M0=(y.camera.layers.mask&4294967294)!==0?y.camera.layers:B.layers;for(let G0=0;G0<r;G0++){let i=y.getCamera(G0);if(a.isPointLight){let{camera:$0,matrix:N0}=y,A0=a.distance||$0.far;if(A0!==$0.far)$0.far=A0,$0.updateProjectionMatrix();i6.setFromMatrixPosition(a.matrixWorld),$0.position.copy(i6),XZ.copy($0.position),XZ.add(E1[G0]),$0.up.copy(z1[G0]),$0.lookAt(XZ),$0.updateMatrixWorld(),N0.makeTranslation(-i6.x,-i6.y,-i6.z),_X.multiplyMatrices($0.projectionMatrix,$0.matrixWorldInverse),y._frustum.setFromProjectionMatrix(_X,$0.coordinateSystem,$0.reversedDepth)}if(y.map.isWebGLCubeRenderTarget)J.setRenderTarget(y.map,G0),J.clear();else{if(G0===0)J.setRenderTarget(y.map),J.clear();let $0=y.getViewport(G0);U.set(W.x*$0.x,W.y*$0.y,W.x*$0.z,W.y*$0.w),p.viewport(U)}K=y.getFrustum(G0),I(V,B,i,a,M0,this.type)}if(y.isPointLightShadow!==!0&&this.type===X6)R(y,B);y.needsUpdate=!1}D=this.type,F.needsUpdate=!1,J.setRenderTarget(w,v,j)};function R(k,V){let B=Q.update(z);if(q.defines.VSM_SAMPLES!==k.blurSamples)q.defines.VSM_SAMPLES=k.blurSamples,O.defines.VSM_SAMPLES=k.blurSamples,q.needsUpdate=!0,O.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new K9(Z.x,Z.y,{format:E8,type:k9});else if(k.mapPass.width!==k.map.width||k.mapPass.height!==k.map.height)k.mapPass.setSize(k.map.width,k.map.height);q.uniforms.shadow_pass.value=k.map.depthTexture,q.uniforms.resolution.value.set(k.map.width,k.map.height),q.uniforms.radius.value=k.radius,J.setRenderTarget(k.mapPass),J.clear(),J.renderBufferDirect(V,null,B,q,z,null),O.uniforms.shadow_pass.value=k.mapPass.texture,O.uniforms.resolution.value.set(k.map.width,k.map.height),O.uniforms.radius.value=k.radius,J.setRenderTarget(k.map),J.clear(),J.renderBufferDirect(V,null,B,O,z,null)}function C(k,V,B,w){let v=null,j=B.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(j!==void 0)v=j;else if(v=B.isPointLight===!0?Y:X,J.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let p=v.uuid,f=V.uuid,b=G[p];if(b===void 0)b={},G[p]=b;let d=b[f];if(d===void 0)d=v.clone(),b[f]=d,V.addEventListener("dispose",_);v=d}if(v.visible=V.visible,v.wireframe=V.wireframe,w===X6)v.side=V.shadowSide!==null?V.shadowSide:V.side;else v.side=V.shadowSide!==null?V.shadowSide:H[V.side];if(v.alphaMap=V.alphaMap,v.alphaTest=V.alphaToCoverage===!0?0.5:V.alphaTest,v.map=V.map,v.clipShadows=V.clipShadows,v.clippingPlanes=V.clippingPlanes,v.clipIntersection=V.clipIntersection,v.displacementMap=V.displacementMap,v.displacementScale=V.displacementScale,v.displacementBias=V.displacementBias,v.wireframeLinewidth=V.wireframeLinewidth,v.linewidth=V.linewidth,B.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let p=J.properties.get(v);p.light=B}return v}function I(k,V,B,w,v,j){if(k.visible===!1)return;if(k.layers.test(v)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&j===X6)&&(!k.frustumCulled||k.intersectsFrustum(K))){k.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,k.matrixWorld);let b=Q.update(k),d=k.material;if(Array.isArray(d)){let a=b.groups;for(let y=0,t=a.length;y<t;y++){let c=a[y],r=d[c.materialIndex];if(r&&r.visible){let M0=C(k,r,w,j);k.onBeforeShadow(J,k,V,B,b,M0,c),J.renderBufferDirect(B,null,b,M0,k,c),k.onAfterShadow(J,k,V,B,b,M0,c)}}}else if(d.visible){let a=C(k,d,w,j);k.onBeforeShadow(J,k,V,B,b,a,null),J.renderBufferDirect(B,null,b,a,k,null),k.onAfterShadow(J,k,V,B,b,a,null)}}}let f=k.children;for(let b=0,d=f.length;b<d;b++)I(f[b],V,B,w,v,j)}function _(k){k.target.removeEventListener("dispose",_);for(let B in G){let w=G[B],v=k.target.uuid;if(v in w)w[v].dispose(),delete w[v]}}}function R1(J,Q){function $(){let P=!1,o=new EJ,U0=null,q0=new EJ(0,0,0,0);return{setMask:function(I0){if(U0!==I0&&!P)J.colorMask(I0,I0,I0,I0),U0=I0},setLocked:function(I0){P=I0},setClear:function(I0,k0,v0,F0,JJ){if(JJ===!0)I0*=F0,k0*=F0,v0*=F0;if(o.set(I0,k0,v0,F0),q0.equals(o)===!1)J.clearColor(I0,k0,v0,F0),q0.copy(o)},reset:function(){P=!1,U0=null,q0.set(-1,0,0,0)}}}function K(){let P=!1,o=!1,U0=null,q0=null,I0=null;return{setReversed:function(k0){if(o!==k0){let v0=Q.get("EXT_clip_control");if(k0)v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.ZERO_TO_ONE_EXT);else v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.NEGATIVE_ONE_TO_ONE_EXT);o=k0;let F0=I0;I0=null,this.setClear(F0)}},getReversed:function(){return o},setTest:function(k0){if(k0)x(J.DEPTH_TEST);else Q0(J.DEPTH_TEST)},setMask:function(k0){if(U0!==k0&&!P)J.depthMask(k0),U0=k0},setFunc:function(k0){if(o)k0=oU[k0];if(q0!==k0){switch(k0){case RU:J.depthFunc(J.NEVER);break;case MU:J.depthFunc(J.ALWAYS);break;case BU:J.depthFunc(J.LESS);break;case h$:J.depthFunc(J.LEQUAL);break;case IU:J.depthFunc(J.EQUAL);break;case CU:J.depthFunc(J.GEQUAL);break;case _U:J.depthFunc(J.GREATER);break;case kU:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}q0=k0}},setLocked:function(k0){P=k0},setClear:function(k0){if(I0!==k0){if(I0=k0,o)k0=1-k0;J.clearDepth(k0)}},reset:function(){P=!1,U0=null,q0=null,I0=null,o=!1}}}function Z(){let P=!1,o=null,U0=null,q0=null,I0=null,k0=null,v0=null,F0=null,JJ=null;return{setTest:function(x0){if(!P)if(x0)x(J.STENCIL_TEST);else Q0(J.STENCIL_TEST)},setMask:function(x0){if(o!==x0&&!P)J.stencilMask(x0),o=x0},setFunc:function(x0,C0,$J){if(U0!==x0||q0!==C0||I0!==$J)J.stencilFunc(x0,C0,$J),U0=x0,q0=C0,I0=$J},setOp:function(x0,C0,$J){if(k0!==x0||v0!==C0||F0!==$J)J.stencilOp(x0,C0,$J),k0=x0,v0=C0,F0=$J},setLocked:function(x0){P=x0},setClear:function(x0){if(JJ!==x0)J.clearStencil(x0),JJ=x0},reset:function(){P=!1,o=null,U0=null,q0=null,I0=null,k0=null,v0=null,F0=null,JJ=null}}}let W=new $,U=new K,X=new Z,Y={},G=new WeakMap,N={},H={},q={},O=new WeakMap,E=[],z=null,F=!1,D=null,R=null,C=null,I=null,_=null,k=null,V=null,B=new a0(0,0,0),w=0,v=!1,j=null,p=null,f=null,b=null,d=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),y=!1,t=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(c)[1]),y=t>=1;else if(c.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),y=t>=2;let r=null,M0={},G0=J.getParameter(J.SCISSOR_BOX),i=J.getParameter(J.VIEWPORT),$0=new EJ().fromArray(G0),N0=new EJ().fromArray(i);function A0(P,o,U0,q0){let I0=new Uint8Array(4),k0=J.createTexture();J.bindTexture(P,k0),J.texParameteri(P,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(P,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let v0=0;v0<U0;v0++)if(P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texImage3D(o,0,J.RGBA,1,1,q0,0,J.RGBA,J.UNSIGNED_BYTE,I0);else J.texImage2D(o+v0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,I0);return k0}let E0={};E0[J.TEXTURE_2D]=A0(J.TEXTURE_2D,J.TEXTURE_2D,1),E0[J.TEXTURE_CUBE_MAP]=A0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),E0[J.TEXTURE_2D_ARRAY]=A0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),E0[J.TEXTURE_3D]=A0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),U.setClear(1),X.setClear(0),x(J.DEPTH_TEST),U.setFunc(h$),l0(!1),e0(v$),x(J.CULL_FACE),T0(O8);function x(P){if(N[P]!==!0)J.enable(P),N[P]=!0}function Q0(P){if(N[P]!==!1)J.disable(P),N[P]=!1}function h(P,o){if(P===J.FRAMEBUFFER){if(q[J.DRAW_FRAMEBUFFER]===o&&q[J.READ_FRAMEBUFFER]===o)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,o),q[J.DRAW_FRAMEBUFFER]=o,q[J.READ_FRAMEBUFFER]=o,!0}if(q[P]===o)return!1;return J.bindFramebuffer(P,o),q[P]=o,!0}function W0(P){if(P===J.FRAMEBUFFER)P=J.DRAW_FRAMEBUFFER;return q[P]||null}function H0(P,o){let U0=E,q0=!1;if(P){if(U0=O.get(o),U0===void 0)U0=[],O.set(o,U0);let I0=P.textures;if(U0.length!==I0.length||U0[0]!==J.COLOR_ATTACHMENT0){for(let k0=0,v0=I0.length;k0<v0;k0++)U0[k0]=J.COLOR_ATTACHMENT0+k0;U0.length=I0.length,q0=!0}}else if(U0[0]!==J.BACK)U0[0]=J.BACK,q0=!0;if(q0)J.drawBuffers(U0)}function X0(P){if(z!==P)return J.useProgram(P),z=P,!0;return!1}let O0={[G6]:J.FUNC_ADD,[QU]:J.FUNC_SUBTRACT,[$U]:J.FUNC_REVERSE_SUBTRACT};O0[KU]=J.MIN,O0[ZU]=J.MAX;let B0={[WU]:J.ZERO,[UU]:J.ONE,[XU]:J.SRC_COLOR,[GU]:J.SRC_ALPHA,[FU]:J.SRC_ALPHA_SATURATE,[OU]:J.DST_COLOR,[NU]:J.DST_ALPHA,[YU]:J.ONE_MINUS_SRC_COLOR,[HU]:J.ONE_MINUS_SRC_ALPHA,[DU]:J.ONE_MINUS_DST_COLOR,[qU]:J.ONE_MINUS_DST_ALPHA,[VU]:J.CONSTANT_COLOR,[EU]:J.ONE_MINUS_CONSTANT_COLOR,[zU]:J.CONSTANT_ALPHA,[LU]:J.ONE_MINUS_CONSTANT_ALPHA};function T0(P,o,U0,q0,I0,k0,v0,F0,JJ,x0){if(P===O8){if(F===!0)Q0(J.BLEND),F=!1;return}if(F===!1)x(J.BLEND),F=!0;if(P!==JU){if(P!==D||x0!==v){if(R!==G6||_!==G6)J.blendEquation(J.FUNC_ADD),R=G6,_=G6;if(x0)switch(P){case x6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case f$:J.blendFunc(J.ONE,J.ONE);break;case b$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case y$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:c0("WebGLState: Invalid blending: ",P);break}else switch(P){case x6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case f$:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case b$:c0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case y$:c0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:c0("WebGLState: Invalid blending: ",P);break}C=null,I=null,k=null,V=null,B.set(0,0,0),w=0,D=P,v=x0}return}if(I0=I0||o,k0=k0||U0,v0=v0||q0,o!==R||I0!==_)J.blendEquationSeparate(O0[o],O0[I0]),R=o,_=I0;if(U0!==C||q0!==I||k0!==k||v0!==V)J.blendFuncSeparate(B0[U0],B0[q0],B0[k0],B0[v0]),C=U0,I=q0,k=k0,V=v0;if(F0.equals(B)===!1||JJ!==w)J.blendColor(F0.r,F0.g,F0.b,JJ),B.copy(F0),w=JJ;D=P,v=!1}function p0(P,o){P.side===I9?Q0(J.CULL_FACE):x(J.CULL_FACE);let U0=P.side===dJ;if(o)U0=!U0;l0(U0),P.blending===x6&&P.transparent===!1?T0(O8):T0(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),U.setFunc(P.depthFunc),U.setTest(P.depthTest),U.setMask(P.depthWrite),W.setMask(P.colorWrite);let q0=P.stencilWrite;if(X.setTest(q0),q0)X.setMask(P.stencilWriteMask),X.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),X.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);NJ(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?x(J.SAMPLE_ALPHA_TO_COVERAGE):Q0(J.SAMPLE_ALPHA_TO_COVERAGE)}function l0(P){if(j!==P){if(P)J.frontFace(J.CW);else J.frontFace(J.CCW);j=P}}function e0(P){if(P!==rW){if(x(J.CULL_FACE),P!==p)if(P===v$)J.cullFace(J.BACK);else if(P===tW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else Q0(J.CULL_FACE);p=P}function ZJ(P){if(P!==f){if(y)J.lineWidth(P);f=P}}function NJ(P,o,U0){if(P){if(x(J.POLYGON_OFFSET_FILL),b!==o||d!==U0){if(b=o,d=U0,U.getReversed())o=-o,U0=-U0;J.polygonOffset(o,U0)}}else Q0(J.POLYGON_OFFSET_FILL)}function BJ(P){if(P)x(J.SCISSOR_TEST);else Q0(J.SCISSOR_TEST)}function S(P){if(P===void 0)P=J.TEXTURE0+a-1;if(r!==P)J.activeTexture(P),r=P}function s0(P,o,U0){if(U0===void 0)if(r===null)U0=J.TEXTURE0+a-1;else U0=r;let q0=M0[U0];if(q0===void 0)q0={type:void 0,texture:void 0},M0[U0]=q0;if(q0.type!==P||q0.texture!==o){if(r!==U0)J.activeTexture(U0),r=U0;J.bindTexture(P,o||E0[P]),q0.type=P,q0.texture=o}}function Z0(){let P=M0[r];if(P!==void 0&&P.type!==void 0)J.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function j0(){try{J.compressedTexImage2D(...arguments)}catch(P){c0("WebGLState:",P)}}function J0(){try{J.compressedTexImage3D(...arguments)}catch(P){c0("WebGLState:",P)}}function o0(){try{J.texSubImage2D(...arguments)}catch(P){c0("WebGLState:",P)}}function S0(){try{J.texSubImage3D(...arguments)}catch(P){c0("WebGLState:",P)}}function d0(){try{J.compressedTexSubImage2D(...arguments)}catch(P){c0("WebGLState:",P)}}function kJ(){try{J.compressedTexSubImage3D(...arguments)}catch(P){c0("WebGLState:",P)}}function A(){try{J.texStorage2D(...arguments)}catch(P){c0("WebGLState:",P)}}function L(){try{J.texStorage3D(...arguments)}catch(P){c0("WebGLState:",P)}}function g(){try{J.texImage2D(...arguments)}catch(P){c0("WebGLState:",P)}}function Y0(){try{J.texImage3D(...arguments)}catch(P){c0("WebGLState:",P)}}function K0(P){if(H[P]!==void 0)return H[P];else return J.getParameter(P)}function D0(P,o){if(H[P]!==o)J.pixelStorei(P,o),H[P]=o}function z0(P){if($0.equals(P)===!1)J.scissor(P.x,P.y,P.z,P.w),$0.copy(P)}function s(P){if(N0.equals(P)===!1)J.viewport(P.x,P.y,P.z,P.w),N0.copy(P)}function e(P,o){let U0=G.get(o);if(U0===void 0)U0=new WeakMap,G.set(o,U0);let q0=U0.get(P);if(q0===void 0)q0=J.getUniformBlockIndex(o,P.name),J.uniformBlockBinding(o,q0,q0),U0.set(P,q0)}function V0(P,o,U0){let I0=G.get(o).get(P);if(Y[I0]!==U0)J.bindBufferBase(J.UNIFORM_BUFFER,I0,U0),Y[I0]=U0}function m0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),U.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},H={},r=null,M0={},q={},Y={},O=new WeakMap,E=[],z=null,F=!1,D=null,R=null,C=null,I=null,_=null,k=null,V=null,B=new a0(0,0,0),w=0,v=!1,j=null,p=null,f=null,b=null,d=null,$0.set(0,0,J.canvas.width,J.canvas.height),N0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),U.reset(),X.reset()}return{buffers:{color:W,depth:U,stencil:X},enable:x,disable:Q0,bindFramebuffer:h,getBoundFramebuffer:W0,drawBuffers:H0,useProgram:X0,setBlending:T0,setMaterial:p0,setFlipSided:l0,setCullFace:e0,setLineWidth:ZJ,setPolygonOffset:NJ,setScissorTest:BJ,activeTexture:S,bindTexture:s0,unbindTexture:Z0,compressedTexImage2D:j0,compressedTexImage3D:J0,texImage2D:g,texImage3D:Y0,pixelStorei:D0,getParameter:K0,updateUBOMapping:e,uniformBlockBinding:V0,texStorage2D:A,texStorage3D:L,texSubImage2D:o0,texSubImage3D:S0,compressedTexSubImage2D:d0,compressedTexSubImage3D:kJ,scissor:z0,viewport:s,reset:m0}}function M1(J,Q,$,K,Z,W,U){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),G=new t0,N=new WeakMap,H=new Set,q,O=new WeakMap,E=new Set,z=new FinalizationRegistry((A)=>E.delete(A)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function D(A,L){return F?new OffscreenCanvas(A,L):Z6("canvas")}function R(A,L,g){let Y0=1,K0=kJ(A);if(K0.width>g||K0.height>g)Y0=g/Math.max(K0.width,K0.height);if(Y0<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let D0=Math.floor(Y0*K0.width),z0=Math.floor(Y0*K0.height);if(q===void 0)q=D(D0,z0);let s=L?D(D0,z0):q;return s.width=D0,s.height=z0,s.getContext("2d").drawImage(A,0,0,D0,z0),i0("WebGLRenderer: Texture has been resized from ("+K0.width+"x"+K0.height+") to ("+D0+"x"+z0+")."),s}else{if("data"in A)i0("WebGLRenderer: Image in DataTexture is too big ("+K0.width+"x"+K0.height+").");return A}return A}function C(A){if(A.type===_9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function I(A){J.generateMipmap(A)}function _(A){if(A.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function k(A,L,g,Y0,K0,D0=!1){if(A!==null){if(J[A]!==void 0)return J[A];i0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let z0;if(Y0){if(z0=Q.get("EXT_texture_norm16"),!z0)i0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let s=L;if(L===J.RED){if(g===J.FLOAT)s=J.R32F;if(g===J.HALF_FLOAT)s=J.R16F;if(g===J.UNSIGNED_BYTE)s=J.R8;if(g===J.UNSIGNED_SHORT&&z0)s=z0.R16_EXT;if(g===J.SHORT&&z0)s=z0.R16_SNORM_EXT}if(L===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.R8UI;if(g===J.UNSIGNED_SHORT)s=J.R16UI;if(g===J.UNSIGNED_INT)s=J.R32UI;if(g===J.BYTE)s=J.R8I;if(g===J.SHORT)s=J.R16I;if(g===J.INT)s=J.R32I}if(L===J.RG){if(g===J.FLOAT)s=J.RG32F;if(g===J.HALF_FLOAT)s=J.RG16F;if(g===J.UNSIGNED_BYTE)s=J.RG8;if(g===J.UNSIGNED_SHORT&&z0)s=z0.RG16_EXT;if(g===J.SHORT&&z0)s=z0.RG16_SNORM_EXT}if(L===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RG8UI;if(g===J.UNSIGNED_SHORT)s=J.RG16UI;if(g===J.UNSIGNED_INT)s=J.RG32UI;if(g===J.BYTE)s=J.RG8I;if(g===J.SHORT)s=J.RG16I;if(g===J.INT)s=J.RG32I}if(L===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RGB8UI;if(g===J.UNSIGNED_SHORT)s=J.RGB16UI;if(g===J.UNSIGNED_INT)s=J.RGB32UI;if(g===J.BYTE)s=J.RGB8I;if(g===J.SHORT)s=J.RGB16I;if(g===J.INT)s=J.RGB32I}if(L===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)s=J.RGBA16UI;if(g===J.UNSIGNED_INT)s=J.RGBA32UI;if(g===J.BYTE)s=J.RGBA8I;if(g===J.SHORT)s=J.RGBA16I;if(g===J.INT)s=J.RGBA32I}if(L===J.RGB){if(g===J.UNSIGNED_SHORT&&z0)s=z0.RGB16_EXT;if(g===J.SHORT&&z0)s=z0.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)s=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)s=J.R11F_G11F_B10F}if(L===J.RGBA){let e=D0?TK:XJ.getTransfer(K0);if(g===J.FLOAT)s=J.RGBA32F;if(g===J.HALF_FLOAT)s=J.RGBA16F;if(g===J.UNSIGNED_BYTE)s=e===FJ?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&z0)s=z0.RGBA16_EXT;if(g===J.SHORT&&z0)s=z0.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)s=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)s=J.RGB5_A1}if(s===J.R16F||s===J.R32F||s===J.RG16F||s===J.RG32F||s===J.RGBA16F||s===J.RGBA32F)Q.get("EXT_color_buffer_float");return s}function V(A,L){let g;if(A){if(L===null||L===Q8||L===F8)g=J.DEPTH24_STENCIL8;else if(L===_9)g=J.DEPTH32F_STENCIL8;else if(L===m6)g=J.DEPTH24_STENCIL8,i0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===Q8||L===F8)g=J.DEPTH_COMPONENT24;else if(L===_9)g=J.DEPTH_COMPONENT32F;else if(L===m6)g=J.DEPTH_COMPONENT16;return g}function B(A,L){if(C(A)===!0||A.isFramebufferTexture&&A.minFilter!==yJ&&A.minFilter!==$9)return Math.log2(Math.max(L.width,L.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return L.mipmaps.length;else return 1}function w(A){let L=new WeakRef(A);K.get(A).__ref=L,E.add(L),z.register(A,L,L)}function v(A){let L=K.get(A).__ref;if(L===void 0)return;E.delete(L),z.unregister(L)}function j(A){f(A.target)}function p(A){b(A.target)}function f(A){if(A.removeEventListener("dispose",j),v(A),a(A),A.isVideoTexture)N.delete(A);if(A.isHTMLTexture)H.delete(A)}function b(A){A.removeEventListener("dispose",p),v(A),t(A)}function d(){for(let A of E){let L=A.deref();if(L===void 0)continue;if(L.isRenderTarget===!0)b(L);else f(L)}E.clear(),H.clear()}function a(A){let L=K.get(A);if(L.__webglInit===void 0)return;let g=A.source,Y0=O.get(g);if(Y0){let K0=Y0[L.__cacheKey];if(K0.usedTimes--,K0.usedTimes===0)y(A);if(Object.keys(Y0).length===0)O.delete(g)}K.remove(A)}function y(A){let L=K.get(A);J.deleteTexture(L.__webglTexture);let g=A.source,Y0=O.get(g);delete Y0[L.__cacheKey],U.memory.textures--}function t(A){let L=K.get(A);if(L.__depthDisposeCallback)L.__depthDisposeCallback();let g=A.depthTexture;if(g&&g.renderTarget===A)f(g);if(A.isWebGLCubeRenderTarget)for(let K0=0;K0<6;K0++){if(Array.isArray(L.__webglFramebuffer[K0]))for(let D0=0;D0<L.__webglFramebuffer[K0].length;D0++)J.deleteFramebuffer(L.__webglFramebuffer[K0][D0]);else J.deleteFramebuffer(L.__webglFramebuffer[K0]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[K0])}else{if(Array.isArray(L.__webglFramebuffer))for(let K0=0;K0<L.__webglFramebuffer.length;K0++)J.deleteFramebuffer(L.__webglFramebuffer[K0]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let K0=0;K0<L.__webglColorRenderbuffer.length;K0++)if(L.__webglColorRenderbuffer[K0])J.deleteRenderbuffer(L.__webglColorRenderbuffer[K0])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Y0=A.textures;for(let K0=0,D0=Y0.length;K0<D0;K0++){let z0=K.get(Y0[K0]);if(z0.__webglTexture)J.deleteTexture(z0.__webglTexture),U.memory.textures--;K.remove(Y0[K0])}K.remove(A)}let c=0;function r(){c=0}function M0(){return c}function G0(A){c=A}function i(){let A=c;if(A>=Z.maxTextures)i0("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+Z.maxTextures);return c+=1,A}function $0(A){let L=[];return L.push(A.wrapS),L.push(A.wrapT),L.push(A.wrapR||0),L.push(A.magFilter),L.push(A.minFilter),L.push(A.anisotropy),L.push(A.internalFormat),L.push(A.format),L.push(A.type),L.push(A.generateMipmaps),L.push(A.mipmapsAutoUpdate),L.push(A.premultiplyAlpha),L.push(A.flipY),L.push(A.unpackAlignment),L.push(A.colorSpace),L.join()}function N0(A,L){let g=K.get(A);if(A.isVideoTexture)S0(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&g.__version!==A.version){let Y0=A.image;if(Y0===null)i0("WebGLRenderer: Texture marked for update but no image data found.");else if(Y0.complete===!1)i0("WebGLRenderer: Texture marked for update but image is incomplete");else{T0(g,A,L);return}}else if(A.isExternalTexture)g.__webglTexture=A.sourceTexture?A.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+L)}function A0(A,L){let g=K.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&g.__version!==A.version){T0(g,A,L);return}else if(A.isExternalTexture)g.__webglTexture=A.sourceTexture?A.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+L)}function E0(A,L){let g=K.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&g.__version!==A.version){T0(g,A,L);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+L)}function x(A,L){let g=K.get(A);if(A.version>0&&g.__version!==A.version){p0(g,A,L);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+L)}let Q0={[TU]:J.REPEAT,[r7]:J.CLAMP_TO_EDGE,[SU]:J.MIRRORED_REPEAT},h={[yJ]:J.NEAREST,[t7]:J.NEAREST_MIPMAP_NEAREST,[c$]:J.NEAREST_MIPMAP_LINEAR,[$9]:J.LINEAR,[jU]:J.LINEAR_MIPMAP_NEAREST,[H6]:J.LINEAR_MIPMAP_LINEAR},W0={[mU]:J.NEVER,[vK]:J.ALWAYS,[uU]:J.LESS,[SK]:J.LEQUAL,[lU]:J.EQUAL,[jK]:J.GEQUAL,[dU]:J.GREATER,[cU]:J.NOTEQUAL};function H0(A,L){let{magFilter:g,minFilter:Y0}=L;if(L.type===_9&&L.format!==V8&&L.format!==p9&&Q.has("OES_texture_float_linear")===!1){if(g!==yJ||Y0!==yJ&&Y0!==t7)M9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");g=yJ,Y0=Y0!==yJ&&Y0!==$9&&L.mipmaps.length>0?t7:yJ}if(J.texParameteri(A,J.TEXTURE_WRAP_S,Q0[L.wrapS]),J.texParameteri(A,J.TEXTURE_WRAP_T,Q0[L.wrapT]),A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texParameteri(A,J.TEXTURE_WRAP_R,Q0[L.wrapR]);if(J.texParameteri(A,J.TEXTURE_MAG_FILTER,h[g]),J.texParameteri(A,J.TEXTURE_MIN_FILTER,h[Y0]),L.compareFunction)J.texParameteri(A,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(A,J.TEXTURE_COMPARE_FUNC,W0[L.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===yJ)return;if(L.minFilter!==c$&&L.minFilter!==H6)return;if(L.type===_9&&Q.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||K.get(L).__currentAnisotropy){let K0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(A,K0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,Z.getMaxAnisotropy())),K.get(L).__currentAnisotropy=L.anisotropy}}}function X0(A,L){let g=!1;if(A.__webglInit===void 0)A.__webglInit=!0,L.addEventListener("dispose",j),w(L);let Y0=L.source,K0=O.get(Y0);if(K0===void 0)K0={},O.set(Y0,K0);let D0=$0(L);if(D0!==A.__cacheKey){if(K0[D0]===void 0)K0[D0]={texture:J.createTexture(),usedTimes:0},U.memory.textures++,g=!0;K0[D0].usedTimes++;let z0=K0[A.__cacheKey];if(z0!==void 0){if(K0[A.__cacheKey].usedTimes--,z0.usedTimes===0)y(L)}A.__cacheKey=D0,A.__webglTexture=K0[D0].texture}return g}function O0(A,L,g){return Math.floor(Math.floor(A/g)/L)}function B0(A,L,g,Y0){let D0=A.updateRanges;if(D0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,L.width,L.height,g,Y0,L.data);else{D0.sort((m0,P)=>m0.start-P.start);let z0=0;for(let m0=1;m0<D0.length;m0++){let P=D0[z0],o=D0[m0],U0=P.start+P.count,q0=O0(o.start,L.width,4),I0=O0(P.start,L.width,4);if(o.start<=U0+1&&q0===I0&&O0(o.start+o.count-1,L.width,4)===q0)P.count=Math.max(P.count,o.start+o.count-P.start);else++z0,D0[z0]=o}D0.length=z0+1;let s=$.getParameter(J.UNPACK_ROW_LENGTH),e=$.getParameter(J.UNPACK_SKIP_PIXELS),V0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,L.width);for(let m0=0,P=D0.length;m0<P;m0++){let o=D0[m0],U0=Math.floor(o.start/4),q0=Math.ceil(o.count/4),I0=U0%L.width,k0=Math.floor(U0/L.width),v0=q0,F0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,I0),$.pixelStorei(J.UNPACK_SKIP_ROWS,k0),$.texSubImage2D(J.TEXTURE_2D,0,I0,k0,v0,1,g,Y0,L.data)}A.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,s),$.pixelStorei(J.UNPACK_SKIP_PIXELS,e),$.pixelStorei(J.UNPACK_SKIP_ROWS,V0)}}function T0(A,L,g){let Y0=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)Y0=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)Y0=J.TEXTURE_3D;let K0=X0(A,L),D0=L.source;$.bindTexture(Y0,A.__webglTexture,J.TEXTURE0+g);let z0=K.get(D0);if(D0.version!==z0.__version||K0===!0){if($.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let F0=XJ.getPrimaries(XJ.workingColorSpace),JJ=L.colorSpace===z8?null:XJ.getPrimaries(L.colorSpace),x0=L.colorSpace===z8||F0===JJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,x0)}$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);let e=R(L.image,!1,Z.maxTextureSize);e=d0(L,e);let V0=W.convert(L.format,L.colorSpace),m0=W.convert(L.type),P=k(L.internalFormat,V0,m0,L.normalized,L.colorSpace,L.isVideoTexture);H0(Y0,L);let o,U0=L.mipmaps,q0=L.isVideoTexture!==!0,I0=z0.__version===void 0||K0===!0,k0=D0.dataReady,v0=B(L,e);if(L.isDepthTexture){if(P=V(L.format===p9,L.type),I0)if(q0)$.texStorage2D(J.TEXTURE_2D,1,P,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,P,e.width,e.height,0,V0,m0,null)}else if(L.isDataTexture)if(U0.length>0){if(q0&&I0)$.texStorage2D(J.TEXTURE_2D,v0,P,U0[0].width,U0[0].height);for(let F0=0,JJ=U0.length;F0<JJ;F0++)if(o=U0[F0],q0){if(k0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,o.width,o.height,V0,m0,o.data)}else $.texImage2D(J.TEXTURE_2D,F0,P,o.width,o.height,0,V0,m0,o.data);L.generateMipmaps=!1}else if(q0){if(I0)$.texStorage2D(J.TEXTURE_2D,v0,P,e.width,e.height);if(k0)B0(L,e,V0,m0)}else $.texImage2D(J.TEXTURE_2D,0,P,e.width,e.height,0,V0,m0,e.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if(q0&&I0)$.texStorage3D(J.TEXTURE_2D_ARRAY,v0,P,U0[0].width,U0[0].height,e.depth);for(let F0=0,JJ=U0.length;F0<JJ;F0++)if(o=U0[F0],L.format!==g9)if(V0!==null)if(q0){if(k0)if(L.layerUpdates.size>0){let x0=WZ(o.width,o.height,L.format,L.type);for(let C0 of L.layerUpdates){let $J=o.data.subarray(C0*x0/o.data.BYTES_PER_ELEMENT,(C0+1)*x0/o.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,C0,o.width,o.height,1,V0,$J)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,0,o.width,o.height,e.depth,V0,o.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,F0,P,o.width,o.height,e.depth,0,o.data,0,0);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q0){if(k0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,0,o.width,o.height,e.depth,V0,m0,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,F0,P,o.width,o.height,e.depth,0,V0,m0,o.data);if(L.layerUpdates.size>0)L.clearLayerUpdates()}else{if(q0&&I0)$.texStorage2D(J.TEXTURE_2D,v0,P,U0[0].width,U0[0].height);for(let F0=0,JJ=U0.length;F0<JJ;F0++)if(o=U0[F0],L.format!==g9)if(V0!==null)if(q0){if(k0)$.compressedTexSubImage2D(J.TEXTURE_2D,F0,0,0,o.width,o.height,V0,o.data)}else $.compressedTexImage2D(J.TEXTURE_2D,F0,P,o.width,o.height,0,o.data);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q0){if(k0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,o.width,o.height,V0,m0,o.data)}else $.texImage2D(J.TEXTURE_2D,F0,P,o.width,o.height,0,V0,m0,o.data)}else if(L.isDataArrayTexture)if(q0){if(I0)$.texStorage3D(J.TEXTURE_2D_ARRAY,v0,P,e.width,e.height,e.depth);if(k0)if(L.layerUpdates.size>0){let F0=WZ(e.width,e.height,L.format,L.type);for(let JJ of L.layerUpdates){let x0=e.data.subarray(JJ*F0/e.data.BYTES_PER_ELEMENT,(JJ+1)*F0/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,JJ,e.width,e.height,1,V0,m0,x0)}L.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,V0,m0,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,P,e.width,e.height,e.depth,0,V0,m0,e.data);else if(L.isData3DTexture)if(q0){if(I0)$.texStorage3D(J.TEXTURE_3D,v0,P,e.width,e.height,e.depth);if(k0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,V0,m0,e.data)}else $.texImage3D(J.TEXTURE_3D,0,P,e.width,e.height,e.depth,0,V0,m0,e.data);else if(L.isFramebufferTexture){if(I0)if(q0)$.texStorage2D(J.TEXTURE_2D,v0,P,e.width,e.height);else{let{width:F0,height:JJ}=e;for(let x0=0;x0<v0;x0++)$.texImage2D(J.TEXTURE_2D,x0,P,F0,JJ,0,V0,m0,null),F0>>=1,JJ>>=1}}else if(L.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let F0=J.canvas;if(F0.getAttribute("content")!=="drawable")F0.setAttribute("content","drawable");if(!e.hasAttribute("drawable"))e.setAttribute("drawable","");if(e.parentNode!==F0){F0.appendChild(e),H.add(L),F0.onpaint=($J)=>{let CJ=$J.changedElements;for(let rJ of H)if(CJ.includes(rJ.image))rJ.needsUpdate=!0},F0.requestPaint();return}let JJ;try{JJ=F0.getElementImageDefaultSize(e)}catch($J){if($J.name!=="InvalidStateError")throw $J;F0.requestPaint();return}let x0=Math.ceil(JJ.width),C0=Math.ceil(JJ.height);if(x0===0||C0===0)return;if(I0||A.__width!==x0||A.__height!==C0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,x0,C0,0,J.RGBA,J.UNSIGNED_BYTE,null),A.__width=x0,A.__height=C0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,e,{width:x0,height:C0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(U0.length>0){if(q0&&I0){let F0=kJ(U0[0]);$.texStorage2D(J.TEXTURE_2D,v0,P,F0.width,F0.height)}for(let F0=0,JJ=U0.length;F0<JJ;F0++)if(o=U0[F0],q0){if(k0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,V0,m0,o)}else $.texImage2D(J.TEXTURE_2D,F0,P,V0,m0,o);L.generateMipmaps=!1}else if(q0){if(I0){let F0=kJ(e);$.texStorage2D(J.TEXTURE_2D,v0,P,F0.width,F0.height)}if(k0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,V0,m0,e)}else $.texImage2D(J.TEXTURE_2D,0,P,V0,m0,e);if(C(L)&&L.mipmapsAutoUpdate===!0)I(Y0);if(z0.__version=D0.version,L.onUpdate)L.onUpdate(L)}A.__version=L.version}function p0(A,L,g){if(L.image.length!==6)return;let Y0=X0(A,L),K0=L.source;$.bindTexture(J.TEXTURE_CUBE_MAP,A.__webglTexture,J.TEXTURE0+g);let D0=K.get(K0);if(K0.version!==D0.__version||Y0===!0){$.activeTexture(J.TEXTURE0+g);let z0=XJ.getPrimaries(XJ.workingColorSpace),s=L.colorSpace===z8?null:XJ.getPrimaries(L.colorSpace),e=L.colorSpace===z8||z0===s?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let V0=L.isCompressedTexture||L.image[0].isCompressedTexture,m0=L.image[0]&&L.image[0].isDataTexture,P=[];for(let C0=0;C0<6;C0++){if(!V0&&!m0)P[C0]=R(L.image[C0],!0,Z.maxCubemapSize);else P[C0]=m0?L.image[C0].image:L.image[C0];P[C0]=d0(L,P[C0])}let o=P[0],U0=W.convert(L.format,L.colorSpace),q0=W.convert(L.type),I0=k(L.internalFormat,U0,q0,L.normalized,L.colorSpace),k0=L.isVideoTexture!==!0,v0=D0.__version===void 0||Y0===!0,F0=K0.dataReady,JJ=B(L,o);H0(J.TEXTURE_CUBE_MAP,L);let x0;if(L.isDepthTexture){if(I0=V(L.format===p9,L.type),v0)if(k0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,I0,o.width,o.height);else for(let C0=0;C0<6;C0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,0,I0,o.width,o.height,0,U0,q0,null)}else if(V0){if(k0&&v0)$.texStorage2D(J.TEXTURE_CUBE_MAP,JJ,I0,o.width,o.height);for(let C0=0;C0<6;C0++){x0=P[C0].mipmaps;for(let $J=0;$J<x0.length;$J++){let CJ=x0[$J];if(L.format!==g9)if(U0!==null)if(k0){if(F0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,$J,0,0,CJ.width,CJ.height,U0,CJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,$J,I0,CJ.width,CJ.height,0,CJ.data);else i0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(k0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,$J,0,0,CJ.width,CJ.height,U0,q0,CJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,$J,I0,CJ.width,CJ.height,0,U0,q0,CJ.data)}}}else{if(x0=L.mipmaps,k0&&v0){if(x0.length>0)JJ++;let C0=kJ(P[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,JJ,I0,C0.width,C0.height)}for(let C0=0;C0<6;C0++)if(m0){if(k0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,0,0,0,P[C0].width,P[C0].height,U0,q0,P[C0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,0,I0,P[C0].width,P[C0].height,0,U0,q0,P[C0].data);for(let $J=0;$J<x0.length;$J++){let rJ=x0[$J].image[C0].image;if(k0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,$J+1,0,0,rJ.width,rJ.height,U0,q0,rJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,$J+1,I0,rJ.width,rJ.height,0,U0,q0,rJ.data)}}else{if(k0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,0,0,0,U0,q0,P[C0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,0,I0,U0,q0,P[C0]);for(let $J=0;$J<x0.length;$J++){let CJ=x0[$J];if(k0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,$J+1,0,0,U0,q0,CJ.image[C0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,$J+1,I0,U0,q0,CJ.image[C0])}}}if(C(L)&&L.mipmapsAutoUpdate===!0)I(J.TEXTURE_CUBE_MAP);if(D0.__version=K0.version,L.onUpdate)L.onUpdate(L)}A.__version=L.version}function l0(A,L,g,Y0,K0,D0){let z0=W.convert(g.format,g.colorSpace),s=W.convert(g.type),e=k(g.internalFormat,z0,s,g.normalized,g.colorSpace),V0=K.get(L),m0=K.get(g);if(m0.__renderTarget=L,!V0.__hasExternalTextures){let P=Math.max(1,L.width>>D0),o=Math.max(1,L.height>>D0);if(K0===J.TEXTURE_3D||K0===J.TEXTURE_2D_ARRAY)$.texImage3D(K0,D0,e,P,o,L.depth,0,z0,s,null);else $.texImage2D(K0,D0,e,P,o,0,z0,s,null)}if($.bindFramebuffer(J.FRAMEBUFFER,A),o0(L))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Y0,K0,m0.__webglTexture,0,J0(L));else if(K0===J.TEXTURE_2D||K0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&K0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Y0,K0,m0.__webglTexture,D0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function e0(A,L,g){if(J.bindRenderbuffer(J.RENDERBUFFER,A),L.depthBuffer){let Y0=L.depthTexture,K0=Y0&&Y0.isDepthTexture?Y0.type:null,D0=V(L.stencilBuffer,K0),z0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(o0(L))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,J0(L),D0,L.width,L.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,J0(L),D0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,D0,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,z0,J.RENDERBUFFER,A)}else{let Y0=L.textures;for(let K0=0;K0<Y0.length;K0++){let D0=Y0[K0],z0=W.convert(D0.format,D0.colorSpace),s=W.convert(D0.type),e=k(D0.internalFormat,z0,s,D0.normalized,D0.colorSpace);if(o0(L))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,J0(L),e,L.width,L.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,J0(L),e,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,e,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function ZJ(A,L,g){let Y0=L.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,A),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K0=K.get(L.depthTexture);K0.__renderTarget=L;let D0=Y0?L.depthTexture.image[0]:L.depthTexture.image;if(!K0.__webglTexture||D0.width!==L.width||D0.height!==L.height)D0.width=L.width,D0.height=L.height,L.depthTexture.needsUpdate=!0;if(Y0)x(L.depthTexture,0);else N0(L.depthTexture,0);let z0=K0.__webglTexture,s=J0(L),e=Y0?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,V0=L.depthTexture.format===p9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(L.depthTexture.format===V8)if(o0(L))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,V0,e,z0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,V0,e,z0,0);else if(L.depthTexture.format===p9)if(o0(L))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,V0,e,z0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,V0,e,z0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function NJ(A){let L=K.get(A),g=A.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==A.depthTexture){let Y0=A.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(Y0){let K0=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Y0.removeEventListener("dispose",K0)};Y0.addEventListener("dispose",K0),L.__depthDisposeCallback=K0}L.__boundDepthTexture=Y0}if(A.depthTexture&&!L.__autoAllocateDepthBuffer)if(g)for(let Y0=0;Y0<6;Y0++)ZJ(L.__webglFramebuffer[Y0],A,Y0);else if(A.texture.mipmaps.length>0)ZJ(L.__webglFramebuffer[0],A,0);else ZJ(L.__webglFramebuffer,A,0);else if(g){L.__webglDepthbuffer=[];for(let Y0=0;Y0<6;Y0++)if($.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[Y0]),L.__webglDepthbuffer[Y0]===void 0)L.__webglDepthbuffer[Y0]=J.createRenderbuffer(),e0(L.__webglDepthbuffer[Y0],A,!1);else{let K0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=L.__webglDepthbuffer[Y0];J.bindRenderbuffer(J.RENDERBUFFER,D0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,D0)}}else{if(A.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer);if(L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),e0(L.__webglDepthbuffer,A,!1);else{let K0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,D0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,D0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function BJ(A,L,g){let Y0=K.get(A);if(L!==void 0)l0(Y0.__webglFramebuffer,A,A.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)NJ(A)}function S(A){let L=A.texture,g=K.get(A),Y0=K.get(L);A.addEventListener("dispose",p),w(A);let K0=A.textures,D0=A.isWebGLCubeRenderTarget===!0,z0=K0.length>1;if(!z0){if(Y0.__webglTexture===void 0)Y0.__webglTexture=J.createTexture();Y0.__version=L.version,U.memory.textures++}if(D0){g.__webglFramebuffer=[];for(let s=0;s<6;s++)if(L.mipmaps.length>0){g.__webglFramebuffer[s]=[];for(let e=0;e<L.mipmaps.length;e++)g.__webglFramebuffer[s][e]=J.createFramebuffer()}else g.__webglFramebuffer[s]=J.createFramebuffer()}else{if(L.mipmaps.length>0){g.__webglFramebuffer=[];for(let s=0;s<L.mipmaps.length;s++)g.__webglFramebuffer[s]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(z0)for(let s=0,e=K0.length;s<e;s++){let V0=K.get(K0[s]);if(V0.__webglTexture===void 0)V0.__webglTexture=J.createTexture(),U.memory.textures++}if(A.samples>0&&o0(A)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let s=0;s<K0.length;s++){let e=K0[s];g.__webglColorRenderbuffer[s]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[s]);let V0=W.convert(e.format,e.colorSpace),m0=W.convert(e.type),P=k(e.internalFormat,V0,m0,e.normalized,e.colorSpace,A.isXRRenderTarget===!0),o=J0(A);J.renderbufferStorageMultisample(J.RENDERBUFFER,o,P,A.width,A.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+s,J.RENDERBUFFER,g.__webglColorRenderbuffer[s])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),A.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),e0(g.__webglDepthRenderbuffer,A,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(D0){$.bindTexture(J.TEXTURE_CUBE_MAP,Y0.__webglTexture),H0(J.TEXTURE_CUBE_MAP,L);for(let s=0;s<6;s++)if(L.mipmaps.length>0)for(let e=0;e<L.mipmaps.length;e++)l0(g.__webglFramebuffer[s][e],A,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,e);else l0(g.__webglFramebuffer[s],A,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0);if(C(L))I(J.TEXTURE_CUBE_MAP);else if(L.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}else if(z0){for(let s=0,e=K0.length;s<e;s++){let V0=K0[s],m0=K.get(V0),P=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)P=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(P,m0.__webglTexture),H0(P,V0),l0(g.__webglFramebuffer,A,V0,J.COLOR_ATTACHMENT0+s,P,0),C(V0))I(P)}$.unbindTexture()}else{let s=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)s=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,Y0.__webglTexture),H0(s,L),L.mipmaps.length>0)for(let e=0;e<L.mipmaps.length;e++)l0(g.__webglFramebuffer[e],A,L,J.COLOR_ATTACHMENT0,s,e);else l0(g.__webglFramebuffer,A,L,J.COLOR_ATTACHMENT0,s,0);if(C(L))I(s);else if(L.mipmaps.length>0)J.texParameteri(s,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);$.unbindTexture()}if(A.depthBuffer)NJ(A)}function s0(A){let L=A.textures;for(let g=0,Y0=L.length;g<Y0;g++){let K0=L[g];if(C(K0)&&K0.mipmapsAutoUpdate===!0){let D0=_(A),z0=K.get(K0).__webglTexture;$.bindTexture(D0,z0),I(D0),$.unbindTexture()}}}let Z0=[];function j0(A){if(A.samples>0){if(o0(A)===!1){let{textures:L,width:g,height:Y0}=A,K0=J.COLOR_BUFFER_BIT,D0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,z0=K.get(A),s=L.length>1;if(s)for(let V0=0;V0<L.length;V0++)$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+V0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+V0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,z0.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglFramebuffer);for(let V0=0;V0<L.length;V0++){if(A.resolveDepthBuffer){if(A.depthBuffer)K0|=J.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)K0|=J.STENCIL_BUFFER_BIT}if(s){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,z0.__webglColorRenderbuffer[V0]);let m0=K.get(L[V0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,m0,0)}if(J.blitFramebuffer(0,0,g,Y0,0,0,g,Y0,K0,J.NEAREST),Y===!0){if(Z0.length=0,Z0.push(J.COLOR_ATTACHMENT0+V0),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)Z0.push(D0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,Z0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),s)for(let V0=0;V0<L.length;V0++){$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+V0,J.RENDERBUFFER,z0.__webglColorRenderbuffer[V0]);let m0=K.get(L[V0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+V0,J.TEXTURE_2D,m0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Y){let L=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function J0(A){return Math.min(Z.maxSamples,A.samples)}function o0(A){let L=K.get(A);return A.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function S0(A){let L=U.render.frame;if(N.get(A)!==L)N.set(A,L),A.update()}function d0(A,L){let{colorSpace:g,format:Y0,type:K0}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return L;if(g!==PK&&g!==z8)if(XJ.getTransfer(g)===FJ){if(Y0!==g9||K0!==O9)i0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else c0("WebGLTextures: Unsupported texture color space:",g);return L}function kJ(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)G.width=A.naturalWidth||A.width,G.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)G.width=A.displayWidth,G.height=A.displayHeight;else G.width=A.width,G.height=A.height;return G}this.allocateTextureUnit=i,this.resetTextureUnits=r,this.getTextureUnits=M0,this.setTextureUnits=G0,this.setTexture2D=N0,this.setTexture2DArray=A0,this.setTexture3D=E0,this.setTextureCube=x,this.rebindTextures=BJ,this.setupRenderTarget=S,this.updateRenderTargetMipmap=s0,this.updateMultisampleRenderTarget=j0,this.setupDepthRenderbuffer=NJ,this.setupFrameBufferTexture=l0,this.useMultisampledRTT=o0,this.dispose=d}function B1(J,Q){function $(K,Z=z8){let W,U=XJ.getTransfer(Z);if(K===O9)return J.UNSIGNED_BYTE;if(K===i$)return J.UNSIGNED_SHORT_4_4_4_4;if(K===s$)return J.UNSIGNED_SHORT_5_5_5_1;if(K===bU)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===yU)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===vU)return J.BYTE;if(K===fU)return J.SHORT;if(K===m6)return J.UNSIGNED_SHORT;if(K===n$)return J.INT;if(K===Q8)return J.UNSIGNED_INT;if(K===_9)return J.FLOAT;if(K===k9)return J.HALF_FLOAT;if(K===hU)return J.ALPHA;if(K===xU)return J.RGB;if(K===g9)return J.RGBA;if(K===V8)return J.DEPTH_COMPONENT;if(K===p9)return J.DEPTH_STENCIL;if(K===gU)return J.RED;if(K===o$)return J.RED_INTEGER;if(K===E8)return J.RG;if(K===a$)return J.RG_INTEGER;if(K===r$)return J.RGBA_INTEGER;if(K===e7||K===JQ||K===QQ||K===$Q)if(U===FJ)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(K===e7)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===JQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===QQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===$Q)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(K===e7)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===JQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===QQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===$Q)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===t$||K===e$||K===JK||K===QK)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(K===t$)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===e$)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===JK)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===QK)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===$K||K===KK||K===ZK||K===WK||K===UK||K===KQ||K===XK)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(K===$K||K===KK)return U===FJ?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(K===ZK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(K===WK)return W.COMPRESSED_R11_EAC;if(K===UK)return W.COMPRESSED_SIGNED_R11_EAC;if(K===KQ)return W.COMPRESSED_RG11_EAC;if(K===XK)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===YK||K===GK||K===HK||K===NK||K===qK||K===OK||K===DK||K===FK||K===VK||K===EK||K===zK||K===LK||K===RK||K===MK)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(K===YK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===GK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===HK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===NK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===qK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===OK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===DK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===FK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===VK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===EK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===zK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===LK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===RK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===MK)return U===FJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===BK||K===IK||K===CK)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(K===BK)return U===FJ?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===IK)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===CK)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===_K||K===kK||K===ZQ||K===AK)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(K===_K)return W.COMPRESSED_RED_RGTC1_EXT;if(K===kK)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===ZQ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===AK)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===F8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`;class uX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new LQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new sJ({vertexShader:I1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new hJ(new d9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lX extends m9{constructor(J,Q){super();let $=this,K=null,Z=1,W=null,U="local-floor",X=1,Y=null,G=null,N=null,H=null,q=null,O=null,E=typeof XRWebGLBinding<"u",z=new uX,F={},D=Q.getContextAttributes(),R=null,C=null,I=[],_=[],k=new t0,V=null,B=null,w=new uJ;w.viewport=new EJ;let v=new uJ;v.viewport=new EJ;let j=[w,v],p=new $Z,f=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let $0=I[i];if($0===void 0)$0=new l6,I[i]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(i){let $0=I[i];if($0===void 0)$0=new l6,I[i]=$0;return $0.getGripSpace()},this.getHand=function(i){let $0=I[i];if($0===void 0)$0=new l6,I[i]=$0;return $0.getHandSpace()};function d(i){let $0=_.indexOf(i.inputSource);if($0===-1)return;let N0=I[$0];if(N0!==void 0)N0.update(i.inputSource,i.frame,Y||W),N0.dispatchEvent({type:i.type,data:i.inputSource})}function a(){K.removeEventListener("select",d),K.removeEventListener("selectstart",d),K.removeEventListener("selectend",d),K.removeEventListener("squeeze",d),K.removeEventListener("squeezestart",d),K.removeEventListener("squeezeend",d),K.removeEventListener("end",a),K.removeEventListener("inputsourceschange",y);for(let i=0;i<I.length;i++){let $0=_[i];if($0===null)continue;_[i]=null,I[i].disconnect($0)}f=null,b=null,z.reset();for(let i in F)delete F[i];if(J.setRenderTarget(R),q=null,H=null,N=null,K=null,C=null,G0.stop(),$.isPresenting=!1,J.setPixelRatio(V),J.setSize(k.width,k.height,!1),B!==null){let i=B.camera;i.fov=B.fov,i.zoom=B.zoom,i.updateProjectionMatrix(),B=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(Z=i,$.isPresenting===!0)i0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(U=i,$.isPresenting===!0)i0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||W},this.setReferenceSpace=function(i){Y=i},this.getBaseLayer=function(){return H!==null?H:q},this.getBinding=function(){if(N===null&&E)N=new XRWebGLBinding(K,Q);return N},this.getFrame=function(){return O},this.getSession=function(){return K},this.setSession=async function(i){if(K=i,K!==null){if(R=J.getRenderTarget(),K.addEventListener("select",d),K.addEventListener("selectstart",d),K.addEventListener("selectend",d),K.addEventListener("squeeze",d),K.addEventListener("squeezestart",d),K.addEventListener("squeezeend",d),K.addEventListener("end",a),K.addEventListener("inputsourceschange",y),D.xrCompatible!==!0)await Q.makeXRCompatible();if(V=J.getPixelRatio(),J.getSize(k),!(E&&("createProjectionLayer"in XRWebGLBinding.prototype))){let N0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:Z};q=new XRWebGLLayer(K,Q,N0),K.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),C=new K9(q.framebufferWidth,q.framebufferHeight,{format:g9,type:O9,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}else{let N0=null,A0=null,E0=null;if(D.depth)E0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,N0=D.stencil?p9:V8,A0=D.stencil?F8:Q8;let x={colorFormat:Q.RGBA8,depthFormat:E0,scaleFactor:Z};N=this.getBinding(),H=N.createProjectionLayer(x),K.updateRenderState({layers:[H]}),J.setPixelRatio(1),J.setSize(H.textureWidth,H.textureHeight,!1),C=new K9(H.textureWidth,H.textureHeight,{format:g9,type:O9,depthTexture:new K8(H.textureWidth,H.textureHeight,A0,void 0,void 0,void 0,void 0,void 0,void 0,N0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:H.ignoreDepthValues===!1,resolveStencilBuffer:H.ignoreDepthValues===!1,storeMultisampledDepthBuffer:H.ignoreDepthValues===!1,storeMultisampledStencilBuffer:H.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(X),Y=null,W=await K.requestReferenceSpace(U),G0.setContext(K),G0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return z.getDepthTexture()};function y(i){for(let $0=0;$0<i.removed.length;$0++){let N0=i.removed[$0],A0=_.indexOf(N0);if(A0>=0)_[A0]=null,I[A0].disconnect(N0)}for(let $0=0;$0<i.added.length;$0++){let N0=i.added[$0],A0=_.indexOf(N0);if(A0===-1){for(let x=0;x<I.length;x++)if(x>=_.length){_.push(N0),A0=x;break}else if(_[x]===null){_[x]=N0,A0=x;break}if(A0===-1)break}let E0=I[A0];if(E0)E0.connect(N0)}}function t(i,$0){if($0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices($0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if(K===null)return;let{near:$0,far:N0}=i;if(z.texture!==null){if(z.depthNear>0)$0=z.depthNear;if(z.depthFar>0)N0=z.depthFar}if(p.near=v.near=w.near=$0,p.far=v.far=w.far=N0,f!==p.near||b!==p.far)K.updateRenderState({depthNear:p.near,depthFar:p.far}),f=p.near,b=p.far;p.layers.mask=i.layers.mask|6,w.layers.mask=p.layers.mask&-5,v.layers.mask=p.layers.mask&-3;let A0=i.parent,E0=p.cameras;t(p,A0);for(let x=0;x<E0.length;x++)t(E0[x],A0);if(p.projectionMatrix.copy(w.projectionMatrix),p.projectionMatrixInverse.copy(w.projectionMatrixInverse),B===null&&i.isPerspectiveCamera)B={camera:i,fov:i.fov,zoom:i.zoom};c(i,p,A0)};function c(i,$0,N0){if(N0===null)i.matrix.copy($0.matrixWorld);else i.matrix.copy(N0.matrixWorld),i.matrix.invert(),i.matrix.multiply($0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy($0.projectionMatrix),i.projectionMatrixInverse.copy($0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=a7*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return p},this.getFoveation=function(){if(H===null&&q===null)return;return X},this.setFoveation=function(i){if(X=i,H!==null)H.fixedFoveation=i;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=i},this.hasDepthSensing=function(){return z.texture!==null},this.getDepthSensingMesh=function(){return z.getMesh(p)},this.getCameraTexture=function(i){return F[i]};let r=null;function M0(i,$0){if(G=$0.getViewerPose(Y||W),O=$0,G!==null){let N0=G.views;if(q!==null)J.setRenderTargetFramebuffer(C,q.framebuffer),J.setRenderTarget(C);let A0=!1;if(N0.length!==p.cameras.length)p.cameras.length=0,A0=!0;for(let h=0;h<N0.length;h++){let W0=N0[h],H0=null;if(q!==null)H0=q.getViewport(W0);else{let O0=N.getViewSubImage(H,W0);if(H0=O0.viewport,h===0)J.setRenderTargetTextures(C,O0.colorTexture,O0.depthStencilTexture),J.setRenderTarget(C)}let X0=j[h];if(X0===void 0)X0=new uJ,X0.layers.enable(h),X0.viewport=new EJ,j[h]=X0;if(X0.matrix.fromArray(W0.transform.matrix),X0.matrix.decompose(X0.position,X0.quaternion,X0.scale),X0.projectionMatrix.fromArray(W0.projectionMatrix),X0.projectionMatrixInverse.copy(X0.projectionMatrix).invert(),X0.viewport.set(H0.x,H0.y,H0.width,H0.height),h===0)p.matrix.copy(X0.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);if(A0===!0)p.cameras.push(X0)}let E0=K.enabledFeatures;if(E0&&E0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&E){N=$.getBinding();let h=N.getDepthInformation(N0[0]);if(h&&h.isValid&&h.texture)z.init(h,K.renderState)}if(E0&&E0.includes("camera-access")&&E){J.state.unbindTexture(),N=$.getBinding();for(let h=0;h<N0.length;h++){let W0=N0[h].camera;if(W0){let H0=F[W0];if(!H0)H0=new LQ,F[W0]=H0;let X0=N.getCameraImage(W0);H0.sourceTexture=X0}}}}for(let N0=0;N0<I.length;N0++){let A0=_[N0],E0=I[N0];if(A0!==null&&E0!==void 0)E0.update(A0,$0,Y||W)}if(r)r(i,$0);if($0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:$0});O=null}let G0=new kX;G0.setAnimationLoop(M0),this.setAnimationLoop=function(i){r=i},this.dispose=function(){}}}var _1=new RJ,dX=new r0;dX.set(-1,0,0,0,1,0,0,0,1);function k1(J,Q){function $(F,D){if(F.matrixAutoUpdate===!0)F.updateMatrix();D.value.copy(F.matrix)}function K(F,D){if(D.color.getRGB(F.fogColor.value,mK(J)),D.isFog)F.fogNear.value=D.near,F.fogFar.value=D.far;else if(D.isFogExp2)F.fogDensity.value=D.density}function Z(F,D,R,C,I){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)W(F,D);else if(D.isMeshLambertMaterial){if(W(F,D),D.envMap)F.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)W(F,D),H(F,D);else if(D.isMeshPhongMaterial){if(W(F,D),N(F,D),D.envMap)F.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(W(F,D),q(F,D),D.isMeshPhysicalMaterial)O(F,D,I)}else if(D.isMeshMatcapMaterial)W(F,D),E(F,D);else if(D.isMeshDepthMaterial)W(F,D);else if(D.isMeshDistanceMaterial)W(F,D),z(F,D);else if(D.isMeshNormalMaterial)W(F,D);else if(D.isLineBasicMaterial){if(U(F,D),D.isLineDashedMaterial)X(F,D)}else if(D.isPointsMaterial)Y(F,D,R,C);else if(D.isSpriteMaterial)G(F,D);else if(D.isShadowMaterial)F.color.value.copy(D.color),F.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(F,D){if(F.opacity.value=D.opacity,D.color)F.diffuse.value.copy(D.color);if(D.emissive)F.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)F.map.value=D.map,$(D.map,F.mapTransform);if(D.alphaMap)F.alphaMap.value=D.alphaMap,$(D.alphaMap,F.alphaMapTransform);if(D.bumpMap){if(F.bumpMap.value=D.bumpMap,$(D.bumpMap,F.bumpMapTransform),F.bumpScale.value=D.bumpScale,D.side===dJ)F.bumpScale.value*=-1}if(D.normalMap){if(F.normalMap.value=D.normalMap,$(D.normalMap,F.normalMapTransform),F.normalScale.value.copy(D.normalScale),D.side===dJ)F.normalScale.value.negate()}if(D.displacementMap)F.displacementMap.value=D.displacementMap,$(D.displacementMap,F.displacementMapTransform),F.displacementScale.value=D.displacementScale,F.displacementBias.value=D.displacementBias;if(D.emissiveMap)F.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,F.emissiveMapTransform);if(D.specularMap)F.specularMap.value=D.specularMap,$(D.specularMap,F.specularMapTransform);if(D.alphaTest>0)F.alphaTest.value=D.alphaTest;let R=Q.get(D),C=R.envMap,I=R.envMapRotation;if(C){if(F.envMap.value=C,F.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(I)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(dX);F.reflectivity.value=D.reflectivity,F.ior.value=D.ior,F.refractionRatio.value=D.refractionRatio}if(D.lightMap)F.lightMap.value=D.lightMap,F.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,F.lightMapTransform);if(D.aoMap)F.aoMap.value=D.aoMap,F.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,F.aoMapTransform)}function U(F,D){if(F.diffuse.value.copy(D.color),F.opacity.value=D.opacity,D.map)F.map.value=D.map,$(D.map,F.mapTransform)}function X(F,D){F.dashSize.value=D.dashSize,F.totalSize.value=D.dashSize+D.gapSize,F.scale.value=D.scale}function Y(F,D,R,C){if(F.diffuse.value.copy(D.color),F.opacity.value=D.opacity,F.size.value=D.size*R,F.scale.value=C*0.5,D.map)F.map.value=D.map,$(D.map,F.uvTransform);if(D.alphaMap)F.alphaMap.value=D.alphaMap,$(D.alphaMap,F.alphaMapTransform);if(D.alphaTest>0)F.alphaTest.value=D.alphaTest}function G(F,D){if(F.diffuse.value.copy(D.color),F.opacity.value=D.opacity,F.rotation.value=D.rotation,D.map)F.map.value=D.map,$(D.map,F.mapTransform);if(D.alphaMap)F.alphaMap.value=D.alphaMap,$(D.alphaMap,F.alphaMapTransform);if(D.alphaTest>0)F.alphaTest.value=D.alphaTest}function N(F,D){F.specular.value.copy(D.specular),F.shininess.value=Math.max(D.shininess,0.0001)}function H(F,D){if(D.gradientMap)F.gradientMap.value=D.gradientMap}function q(F,D){if(F.metalness.value=D.metalness,D.metalnessMap)F.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=D.roughness,D.roughnessMap)F.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,F.roughnessMapTransform);if(D.envMap)F.envMapIntensity.value=D.envMapIntensity}function O(F,D,R){if(F.ior.value=D.ior,D.diffuseRoughness>0){if(F.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)F.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(D.sheen>0){if(F.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),F.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)F.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,F.sheenColorMapTransform);if(D.sheenRoughnessMap)F.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(F.clearcoat.value=D.clearcoat,F.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)F.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,F.clearcoatMapTransform);if(D.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(F.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===dJ)F.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)F.dispersion.value=D.dispersion;if(D.retroreflectivity>0)F.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(F.iridescence.value=D.iridescence,F.iridescenceIOR.value=D.iridescenceIOR,F.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)F.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,F.iridescenceMapTransform);if(D.iridescenceThicknessMap)F.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(D.transmission>0){if(F.transmission.value=D.transmission,F.transmissionSamplerMap.value=R.texture,F.transmissionSamplerSize.value.set(R.width,R.height),D.transmissionMap)F.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=D.thickness,D.thicknessMap)F.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=D.attenuationDistance,F.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(F.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)F.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=D.specularIntensity,F.specularColor.value.copy(D.specularColor),D.specularColorMap)F.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,F.specularColorMapTransform);if(D.specularIntensityMap)F.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,F.specularIntensityMapTransform)}function E(F,D){if(D.matcap)F.matcap.value=D.matcap}function z(F,D){let R=Q.get(D).light;F.referencePosition.value.setFromMatrixPosition(R.matrixWorld),F.nearDistance.value=R.shadow.camera.near,F.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function A1(J,Q,$,K){let Z={},W={};function U(R,C){let I=C.program;K.uniformBlockBinding(R,I,Z[R.id])}function X(R,C){let I=Z[R.id];if(I===void 0)E(R),I=Y(R),Z[R.id]=I,R.addEventListener("dispose",F);let _=C.program;K.updateUBOMapping(R,_);let k=Q.render.frame;if(W[R.id]!==k)G(R),W[R.id]=k}function Y(R){let C=J.createBuffer(),I=R.__size,_=R.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,I,_),J.bindBuffer(J.UNIFORM_BUFFER,null),C}function G(R){let C=Z[R.id],I=R.uniforms,_=R.__cache;J.bindBuffer(J.UNIFORM_BUFFER,C);for(let k=0,V=I.length;k<V;k++){let B=I[k];if(Array.isArray(B))for(let w=0,v=B.length;w<v;w++)N(B[w],k,w,_);else N(B,k,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(R,C,I,_){if(q(R,C,I,_)===!0){let{__offset:k,value:V}=R;if(Array.isArray(V)){let B=0;for(let w=0;w<V.length;w++){let v=V[w],j=z(v,!0);H(v,R.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else H(V,R.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,k,R.__data)}}function H(R,C,I){if(typeof R==="number"||typeof R==="boolean")C[I]=R;else if(R.isMatrix3)C[I]=R.elements[0],C[I+1]=R.elements[1],C[I+2]=R.elements[2],C[I+3]=0,C[I+4]=R.elements[3],C[I+5]=R.elements[4],C[I+6]=R.elements[5],C[I+7]=0,C[I+8]=R.elements[6],C[I+9]=R.elements[7],C[I+10]=R.elements[8],C[I+11]=0;else if(ArrayBuffer.isView(R))C.set(R.subarray(0,C.length-I),I);else R.toArray(C,I)}function q(R,C,I,_){let k=R.value,V=C+"_"+I;if(Array.isArray(k)){if(_[V]===void 0)_[V]=[];let B=_[V],w=!1;for(let v=0;v<k.length;v++)if(O(k[v],B,v)===!0)w=!0;return w}return O(k,_,V)}function O(R,C,I){if(C[I]===void 0){if(typeof R==="number"||typeof R==="boolean")C[I]=R;else if(ArrayBuffer.isView(R))C[I]=R.slice();else C[I]=R.clone();return!0}else{let _=C[I];if(typeof R==="number"||typeof R==="boolean"){if(_!==R)return C[I]=R,!0}else if(ArrayBuffer.isView(R))return!0;else if(_.equals(R)===!1)return _.copy(R),!0}return!1}function E(R){let C=R.uniforms,I=0,_=16;for(let V=0,B=C.length;V<B;V++){let w=Array.isArray(C[V])?C[V]:[C[V]];for(let v=0,j=w.length;v<j;v++){let p=w[v],f=Array.isArray(p.value)?p.value:[p.value],b=Array.isArray(C[V])||Array.isArray(p.value),d=I;for(let y=0,t=f.length;y<t;y++){let c=f[y],r=z(c,b),M0=I%_,G0=M0%r.boundary,i=M0+G0;if(I+=G0,i!==0&&_-i<r.storage)I+=_-i;if(y===0)d=I;I+=r.storage}let a=p.type==="int"?Int32Array:p.type==="uint"?Uint32Array:Float32Array;p.__data=new a((I-d)/Float32Array.BYTES_PER_ELEMENT),p.__offset=d}}let k=I%_;if(k>0)I+=_-k;return R.__size=I,R.__cache={},this}function z(R,C){let I={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")I.boundary=4,I.storage=4;else if(R.isVector2)I.boundary=8,I.storage=8;else if(R.isVector3||R.isColor)I.boundary=16,I.storage=12;else if(R.isVector4)I.boundary=16,I.storage=16;else if(R.isMatrix3)I.boundary=16,I.storage=48;else if(R.isMatrix4)I.boundary=16,I.storage=64;else if(R.isTexture)i0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(R))I.boundary=16,I.storage=R.byteLength;else i0("WebGLRenderer: Unsupported uniform value type.",R);if(C===!0)I.boundary=16,I.storage=Math.ceil(I.storage/16)*16;return I}function F(R){let C=R.target;C.removeEventListener("dispose",F),J.deleteBuffer(Z[C.id]),delete Z[C.id],delete W[C.id]}function D(){for(let R in Z)J.deleteBuffer(Z[R]);Z={},W={}}return{bind:U,update:X,dispose:D}}var w1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),A9=null;function P1(){if(A9===null)A9=new pK(w1,16,16,E8,k9),A9.name="DFG_LUT",A9.minFilter=$9,A9.magFilter=$9,A9.wrapS=r7,A9.wrapT=r7,A9.generateMipmaps=!1,A9.needsUpdate=!0;return A9}class HZ{constructor(J={}){let{canvas:Q=nU(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:W=!1,antialias:U=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:Y=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:H=!1,outputBufferType:q=O9}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=W;let E=q,z=new Set([r$,a$,o$]),F=new Set([O9,Q8,m6,F8,i$,s$]),D=new Uint32Array(4),R=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,_=null,k=[],V=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=C9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,v=!1,j=null,p=null,f=null,b=null;this._outputColorSpace=WQ;let d=0,a=0,y=null,t=-1,c=null,r=new EJ,M0=new EJ,G0=null,i=new a0(0),$0=0,N0=Q.width,A0=Q.height,E0=1,x=null,Q0=null,h=new EJ(0,0,N0,A0),W0=new EJ(0,0,N0,A0),H0=!1,X0=new U6,O0=new DQ,B0=!1,T0=!1,p0=new RJ,l0=new l,e0=new EJ,ZJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},NJ=!1;function BJ(){return y===null?E0:1}let S=$;function s0(M,T){return Q.getContext(M,T)}let Z0,j0,J0,o0,S0,d0,kJ,A,L,g,Y0,K0,D0,z0,s,e,V0,m0,P,o,U0,q0,I0;try{let M={alpha:!0,depth:K,stencil:Z,antialias:U,premultipliedAlpha:X,preserveDrawingBuffer:Y,powerPreference:G,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${aW}`);if(Q.addEventListener("webglcontextlost",F0,!1),Q.addEventListener("webglcontextrestored",JJ,!1),Q.addEventListener("webglcontextcreationerror",x0,!1),S===null){if(S=s0("webgl2",M),S===null)if(s0("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}k0()}catch(M){throw Q.removeEventListener("webglcontextlost",F0,!1),Q.removeEventListener("webglcontextrestored",JJ,!1),Q.removeEventListener("webglcontextcreationerror",x0,!1),c0("WebGLRenderer: "+M.message),M}function k0(){if(Z0=new pN(S),Z0.init(),U0=new B1(S,Z0),j0=new PN(S,Z0,J,U0),J0=new R1(S,Z0),j0.reversedDepthBuffer&&H)J0.buffers.depth.setReversed(!0);p=S.createFramebuffer(),f=S.createFramebuffer(),b=S.createFramebuffer(),o0=new lN(S),S0=new U1,d0=new M1(S,Z0,J0,S0,j0,U0,o0),kJ=new gN(w),A=new u5(S),q0=new AN(S,A),L=new mN(S,A,o0,q0),g=new cN(S,L,A,q0,o0),m0=new dN(S,j0,d0),s=new TN(S0),Y0=new W1(w,kJ,Z0,j0,q0,s),K0=new k1(w,S0),D0=new Y1,z0=new D1(Z0),V0=new kN(w,kJ,J0,g,O,X),e=new L1(w,g,j0),I0=new A1(S,o0,j0,J0),P=new wN(S,Z0,o0),o=new uN(S,Z0,o0),o0.programs=Y0.programs,w.capabilities=j0,w.extensions=Z0,w.properties=S0,w.renderLists=D0,w.shadowMap=e,w.state=J0,w.info=o0}if(E!==O9)B=new iN(E,Q.width,Q.height,U,K,Z);let v0=new lX(w,S);this.xr=v0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let M=Z0.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=Z0.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return E0},this.setPixelRatio=function(M){if(M===void 0||M===E0)return;E0=M,this.setSize(N0,A0,!1)},this.getSize=function(M){return M.set(N0,A0)},this.setSize=function(M,T,n=!0){if(v0.isPresenting){i0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(N0=M,A0=T,Q.width=Math.floor(M*E0),Q.height=Math.floor(T*E0),n===!0)Q.style.width=M+"px",Q.style.height=T+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,M,T)},this.getDrawingBufferSize=function(M){return M.set(N0*E0,A0*E0).floor()},this.setDrawingBufferSize=function(M,T,n){if(N0=M,A0=T,E0=n,Q.width=Math.floor(M*n),Q.height=Math.floor(T*n),B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,M,T)},this.setEffects=function(M){if(E===O9){c0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let T=0;T<M.length;T++)if(M[T].isOutputPass===!0){i0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(r)},this.getViewport=function(M){return M.copy(h)},this.setViewport=function(M,T,n,m){if(M.isVector4)h.set(M.x,M.y,M.z,M.w);else h.set(M,T,n,m);J0.viewport(r.copy(h).multiplyScalar(BJ()).round())},this.getScissor=function(M){return M.copy(W0)},this.setScissor=function(M,T,n,m){if(M.isVector4)W0.set(M.x,M.y,M.z,M.w);else W0.set(M,T,n,m);J0.scissor(M0.copy(W0).multiplyScalar(BJ()).round())},this.getScissorTest=function(){return H0},this.setScissorTest=function(M){J0.setScissorTest(H0=M)},this.setOpaqueSort=function(M){x=M},this.setTransparentSort=function(M){Q0=M},this.getClearColor=function(M){return M.copy(V0.getClearColor())},this.setClearColor=function(){V0.setClearColor(...arguments)},this.getClearAlpha=function(){return V0.getClearAlpha()},this.setClearAlpha=function(){V0.setClearAlpha(...arguments)},this.clear=function(M=!0,T=!0,n=!0){let m=0;if(M){let u=!1;if(y!==null){let L0=y.texture.format;u=z.has(L0)}if(u){let L0=y.texture.type,f0=F.has(L0),R0=V0.getClearColor(),w0=V0.getClearAlpha(),u0=R0.r,n0=R0.g,UJ=R0.b;if(f0)D[0]=u0,D[1]=n0,D[2]=UJ,D[3]=w0,S.clearBufferuiv(S.COLOR,0,D);else R[0]=u0,R[1]=n0,R[2]=UJ,R[3]=w0,S.clearBufferiv(S.COLOR,0,R)}else m|=S.COLOR_BUFFER_BIT}if(T)m|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(n)m|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)S.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),j=M},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",F0,!1),Q.removeEventListener("webglcontextrestored",JJ,!1),Q.removeEventListener("webglcontextcreationerror",x0,!1),B!==null)B.dispose();V0.dispose(),D0.dispose(),z0.dispose(),d0.dispose(),S0.dispose(),kJ.dispose(),g.dispose(),L.dispose(),q0.dispose(),I0.dispose(),Y0.dispose(),v0.dispose(),v0.removeEventListener("sessionstart",gZ),v0.removeEventListener("sessionend",pZ),W8.stop()};function F0(M){M.preventDefault(),b6("WebGLRenderer: Context Lost."),v=!0}function JJ(){b6("WebGLRenderer: Context Restored."),v=!1;let M=o0.autoReset,T=e.enabled,n=e.autoUpdate,m=e.needsUpdate,u=e.type;k0(),o0.autoReset=M,e.enabled=T,e.autoUpdate=n,e.needsUpdate=m,e.type=u}function x0(M){c0("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function C0(M){let T=M.target;T.removeEventListener("dispose",C0),$J(T)}function $J(M){CJ(M),S0.remove(M)}function CJ(M){let T=S0.get(M).programs;if(T!==void 0){if(T.forEach(function(n){Y0.releaseProgram(n)}),M.isShaderMaterial||M.isNodeMaterial)Y0.releaseShaderCache(M)}}this.renderBufferDirect=function(M,T,n,m,u,L0){if(T===null)T=ZJ;let f0=u.isMesh&&u.matrixWorld.determinantAffine()<0,R0=HY(M,T,n,m,u);J0.setMaterial(m,f0);let w0=n.index,u0=1;if(m.wireframe===!0){if(w0=L.getWireframeAttribute(n),w0===void 0)return;u0=2}let n0=n.drawRange,UJ=n.attributes.position,h0=n0.start*u0,KJ=(n0.start+n0.count)*u0;if(L0!==null)h0=Math.max(h0,L0.start*u0),KJ=Math.min(KJ,(L0.start+L0.count)*u0);if(w0!==null)h0=Math.max(h0,0),KJ=Math.min(KJ,w0.count);else if(UJ!==void 0&&UJ!==null)h0=Math.max(h0,0),KJ=Math.min(KJ,UJ.count);let IJ=KJ-h0;if(IJ<0||IJ===1/0)return;q0.setup(u,m,R0,n,w0);let VJ,DJ=P;if(w0!==null)VJ=A.get(w0),DJ=o,DJ.setIndex(VJ);if(u.isMesh)if(m.wireframe===!0)J0.setLineWidth(m.wireframeLinewidth*BJ()),DJ.setMode(S.LINES);else DJ.setMode(S.TRIANGLES);else if(u.isLine){let jJ=m.linewidth;if(jJ===void 0)jJ=1;if(J0.setLineWidth(jJ*BJ()),u.isLineSegments)DJ.setMode(S.LINES);else if(u.isLineLoop)DJ.setMode(S.LINE_LOOP);else DJ.setMode(S.LINE_STRIP)}else if(u.isPoints)DJ.setMode(S.POINTS);else if(u.isSprite)DJ.setMode(S.TRIANGLES);if(u.isBatchedMesh)if(!Z0.get("WEBGL_multi_draw")){let{_multiDrawStarts:jJ,_multiDrawCounts:b0,_multiDrawCount:gJ}=u,HJ=w0?A.get(w0).bytesPerElement:1,U8=S0.get(m).currentProgram.getUniforms();for(let vJ=0;vJ<gJ;vJ++)U8.setValue(S,"_gl_DrawID",vJ),DJ.render(jJ[vJ]/HJ,b0[vJ])}else DJ.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else if(u.isInstancedMesh)DJ.renderInstances(h0,IJ,u.count);else if(n.isInstancedBufferGeometry){let jJ=n._maxInstanceCount!==void 0?n._maxInstanceCount:1/0,b0=Math.min(n.instanceCount,jJ);DJ.renderInstances(h0,IJ,b0)}else DJ.render(h0,IJ)};function rJ(M,T,n,m){if(j!==null&&M.isNodeMaterial)j.setObject(m,M);if(B0===!0)s.setState(M,n,!1);if(M.transparent===!0&&M.side===I9&&M.forceSinglePass===!1)M.side=dJ,M.needsUpdate=!0,V6(M,T,m),M.side=Y6,M.needsUpdate=!0,V6(M,T,m),M.side=I9;else V6(M,T,m)}this.compile=function(M,T,n=null){if(n===null)n=M;if(j!==null)j.renderStart(M,T,n);if(_=z0.get(n),_.init(T),V.push(_),n.traverseVisible(function(u){if(u.isLight&&u.layers.test(T.layers)){if(_.pushLight(u),u.castShadow)_.pushShadow(u)}}),M!==n)M.traverseVisible(function(u){if(u.isLight&&u.layers.test(T.layers)){if(_.pushLight(u),u.castShadow)_.pushShadow(u)}});if(_.setupLights(),j!==null)j.updateLights(_.state.lightsArray);if(T0=this.localClippingEnabled,B0=s.init(this.clippingPlanes,T0),B0===!0)s.setGlobalState(this.clippingPlanes,T);if(j!==null)e.render(_.state.shadowsArray,n,T);let m=new Set;if(M.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let L0=u.material;if(L0)if(Array.isArray(L0))for(let f0=0;f0<L0.length;f0++){let R0=L0[f0];rJ(R0,n,T,u),m.add(R0)}else rJ(L0,n,T,u),m.add(L0)}),_=V.pop(),j!==null)j.renderEnd();return m},this.compileAsync=function(M,T,n=null){let m=this.compile(M,T,n);return new Promise((u)=>{function L0(){if(m.forEach(function(f0){let w0=S0.get(f0).currentProgram;if(w0===void 0||w0.isReady())m.delete(f0)}),m.size===0){u(M);return}setTimeout(L0,10)}if(Z0.get("KHR_parallel_shader_compile")!==null)L0();else setTimeout(L0,10)})};let fQ=null;function YY(M){if(fQ)fQ(M)}function gZ(){W8.stop()}function pZ(){W8.start()}let W8=new kX;if(W8.setAnimationLoop(YY),typeof self<"u")W8.setContext(self);this.setAnimationLoop=function(M){fQ=M,v0.setAnimationLoop(M),M===null?W8.stop():W8.start()},v0.addEventListener("sessionstart",gZ),v0.addEventListener("sessionend",pZ),this.render=function(M,T){if(T!==void 0&&T.isCamera!==!0){c0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(j!==null)j.renderStart(M,T);let n=v0.enabled===!0&&v0.isPresenting===!0,m=B!==null&&(y===null||n)&&B.begin(w,y);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(T.parent===null&&T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(v0.enabled===!0&&v0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(v0.cameraAutoUpdate===!0)v0.updateCamera(T);T=v0.getCamera()}if(M.isScene===!0)M.onBeforeRender(w,M,T,y);if(_=z0.get(M,V.length),_.init(T),_.state.textureUnits=d0.getTextureUnits(),V.push(_),p0.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera)O0.setFromArrayCamera(T);else X0.setFromProjectionMatrix(p0,bK,T.reversedDepth);if(T0=this.localClippingEnabled,B0=s.init(this.clippingPlanes,T0),I=D0.get(M,k.length),I.init(),k.push(I),this.info.render.frame++,v0.enabled===!0&&v0.isPresenting===!0){let f0=w.xr.getDepthSensingMesh();if(f0!==null)bQ(f0,T,-1/0,w.sortObjects)}if(bQ(M,T,0,w.sortObjects),I.finish(),j!==null)j.updateLights(_.state.lightsArray);if(w.sortObjects===!0)I.sort(x,Q0);if(NJ=v0.enabled===!1||v0.isPresenting===!1||v0.hasDepthSensing()===!1,NJ)V0.addToRenderList(I,M);if(this.info.autoReset===!0)this.info.reset();if(B0===!0)s.beginShadows();let u=_.state.shadowsArray;if(e.render(u,M,T),B0===!0)s.endShadows();if((m&&B.hasRenderPass())===!1){let{opaque:f0,transmissive:R0}=I;if(_.setupLights(),T.isArrayCamera){let w0=T.cameras;if(R0.length>0)for(let u0=0,n0=w0.length;u0<n0;u0++){let UJ=w0[u0];uZ(f0,R0,M,UJ)}if(NJ)V0.render(M);for(let u0=0,n0=w0.length;u0<n0;u0++){let UJ=w0[u0];mZ(I,M,UJ,UJ.viewport)}}else{if(R0.length>0)uZ(f0,R0,M,T);if(NJ)V0.render(M);mZ(I,M,T)}}if(y!==null&&a===0)d0.updateMultisampleRenderTarget(y),d0.updateRenderTargetMipmap(y);if(m)B.end(w);if(M.isScene===!0)M.onAfterRender(w,M,T);if(q0.resetDefaultState(),t=-1,c=null,V.pop(),V.length>0){if(_=V[V.length-1],d0.setTextureUnits(_.state.textureUnits),B0===!0)s.setGlobalState(w.clippingPlanes,_.state.camera)}else _=null;if(k.pop(),k.length>0)I=k[k.length-1];else I=null;if(j!==null)j.renderEnd()};function bQ(M,T,n,m){if(M.visible===!1)return;if(M.layers.test(T.layers)){if(M.isGroup)n=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(T)}else if(M.isLight){if(_.pushLight(M),M.castShadow)_.pushShadow(M)}else if(M.isSprite){let f0=T.isArrayCamera?O0:X0;if(!M.frustumCulled||M.intersectsFrustum(f0)){if(m)e0.setFromMatrixPosition(M.matrixWorld).applyMatrix4(p0);let R0=g.update(M),w0=M.material;if(w0.visible)I.push(M,R0,w0,n,e0.z,null,T)}}else if(M.isMesh||M.isLine||M.isPoints){let f0=T.isArrayCamera?O0:X0;if(!M.frustumCulled||M.intersectsFrustum(f0)){let R0=g.update(M),w0=M.material;if(m){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();e0.copy(M.boundingSphere.center)}else{if(R0.boundingSphere===null)R0.computeBoundingSphere();e0.copy(R0.boundingSphere.center)}e0.applyMatrix4(M.matrixWorld).applyMatrix4(p0)}if(Array.isArray(w0)){let u0=R0.groups;for(let n0=0,UJ=u0.length;n0<UJ;n0++){let h0=u0[n0],KJ=w0[h0.materialIndex];if(KJ&&KJ.visible)I.push(M,R0,KJ,n,e0.z,h0,T)}}else if(w0.visible)I.push(M,R0,w0,n,e0.z,null,T)}}}let L0=M.children;for(let f0=0,R0=L0.length;f0<R0;f0++)bQ(L0[f0],T,n,m)}function mZ(M,T,n,m){let{opaque:u,transmissive:L0,transparent:f0}=M;if(_.setupLightsView(n),B0===!0)s.setGlobalState(w.clippingPlanes,n);if(m)J0.viewport(r.copy(m));if(u.length>0)e6(u,T,n);if(L0.length>0)e6(L0,T,n);if(f0.length>0)e6(f0,T,n);J0.buffers.depth.setTest(!0),J0.buffers.depth.setMask(!0),J0.buffers.color.setMask(!0),J0.setPolygonOffset(!1)}function uZ(M,T,n,m){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[m.id]===void 0){let h0=Z0.has("EXT_color_buffer_half_float")||Z0.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[m.id]=new K9(1,1,{generateMipmaps:!0,type:h0?k9:O9,minFilter:H6,samples:Math.max(4,j0.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:XJ.workingColorSpace})}let L0=_.state.transmissionRenderTarget[m.id],f0=m.viewport||r;L0.setSize(f0.z*w.transmissionResolutionScale,f0.w*w.transmissionResolutionScale);let R0=w.getRenderTarget(),w0=w.getActiveCubeFace(),u0=w.getActiveMipmapLevel();if(w.setRenderTarget(L0),w.getClearColor(i),$0=w.getClearAlpha(),$0<1)w.setClearColor(16777215,0.5);if(w.clear(),NJ)V0.render(n);let n0=w.toneMapping;w.toneMapping=C9;let UJ=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(_.setupLightsView(m),B0===!0)s.setGlobalState(w.clippingPlanes,m);if(e6(M,n,m),d0.updateMultisampleRenderTarget(L0),d0.updateRenderTargetMipmap(L0),Z0.has("WEBGL_multisampled_render_to_texture")===!1){let h0=!1;for(let KJ=0,IJ=T.length;KJ<IJ;KJ++){let VJ=T[KJ],{object:DJ,geometry:jJ,material:b0,group:gJ}=VJ;if(b0.side===I9&&DJ.layers.test(m.layers)){let HJ=b0.side;b0.side=dJ,b0.needsUpdate=!0,lZ(DJ,n,m,jJ,b0,gJ),b0.side=HJ,b0.needsUpdate=!0,h0=!0}}if(h0===!0)d0.updateMultisampleRenderTarget(L0),d0.updateRenderTargetMipmap(L0)}if(w.setRenderTarget(R0,w0,u0),w.setClearColor(i,$0),UJ!==void 0)m.viewport=UJ;w.toneMapping=n0}function e6(M,T,n){let m=T.isScene===!0?T.overrideMaterial:null;for(let u=0,L0=M.length;u<L0;u++){let f0=M[u],{object:R0,geometry:w0,group:u0}=f0,n0=f0.material;if(n0.allowOverride===!0&&m!==null)n0=m;if(R0.layers.test(n.layers))lZ(R0,T,n,w0,n0,u0)}}function lZ(M,T,n,m,u,L0){if(j!==null&&u.isNodeMaterial)j.setObject(M,u);if(M.onBeforeRender(w,T,n,m,u,L0),M.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),u.onBeforeRender(w,T,n,m,M,L0),u.transparent===!0&&u.side===I9&&u.forceSinglePass===!1)u.side=dJ,u.needsUpdate=!0,w.renderBufferDirect(n,T,m,u,M,L0),u.side=Y6,u.needsUpdate=!0,w.renderBufferDirect(n,T,m,u,M,L0),u.side=I9;else w.renderBufferDirect(n,T,m,u,M,L0);M.onAfterRender(w,T,n,m,u,L0)}function dZ(M){let T=0;for(let n of M)if(n.texture!==null)T++;return T}function V6(M,T,n){if(T.isScene!==!0)T=ZJ;let m=S0.get(M),u=_.state.lights,L0=_.state.shadowsArray,f0=u.state.version,R0=Y0.getParameters(M,u.state,L0,T,n,_.state.lightProbeGridArray),w0=Y0.getProgramCacheKey(R0),u0=m.programs;m.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,m.fog=T.fog;let n0=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(m.envMap=kJ.get(M.envMap||m.environment,n0),m.envMapRotation=m.environment!==null&&M.envMap===null?T.environmentRotation:M.envMapRotation,u0===void 0)M.addEventListener("dispose",C0),u0=new Map,m.programs=u0,m.programVariants=new Map;let UJ=u0.get(w0);if(UJ!==void 0){if(m.currentProgram===UJ&&m.lightsStateVersion===f0)return nZ(M,R0),UJ}else{if(R0.uniforms=Y0.getUniforms(M),j!==null&&M.isNodeMaterial)j.build(M,n,R0);M.onBeforeCompile(R0,w),UJ=Y0.acquireProgram(R0,w0),u0.set(w0,UJ),m.uniforms=R0.uniforms}let h0=m.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)h0.clippingPlanes=s.uniform;if(nZ(M,R0),m.needsLights=qY(M),m.lightsStateVersion=f0,m.needsLights)h0.ambientLightColor.value=u.state.ambient,h0.sunLights.value=u.state.sun,h0.sunLightShadows.value=u.state.sunShadow,h0.directionalLights.value=u.state.directional,h0.directionalLightShadows.value=u.state.directionalShadow,h0.spotLights.value=u.state.spot,h0.spotLightShadows.value=u.state.spotShadow,h0.rectAreaLights.value=u.state.rectArea,h0.ltc_1.value=u.state.rectAreaLTC1,h0.ltc_2.value=u.state.rectAreaLTC2,h0.pointLights.value=u.state.point,h0.pointLightShadows.value=u.state.pointShadow,h0.hemisphereLights.value=u.state.hemi,h0.sunShadowMatrix.value=u.state.sunShadowMatrix,h0.sunShadowCascade.value=u.state.sunShadowCascade,h0.directionalShadowMatrix.value=u.state.directionalShadowMatrix,h0.spotLightMatrix.value=u.state.spotLightMatrix,h0.spotLightMap.value=u.state.spotLightMap,h0.pointShadowMatrix.value=u.state.pointShadowMatrix;return m.numLightProbeGrids=dZ(_.state.lightProbeGridArray),m.currentProgram=UJ,m.uniformsList=null,UJ}function GY(M,T,n,m,u){let L0=S0.get(M),f0=L0.currentProgram.id+","+m+","+u,R0=L0.programVariants.get(f0);if(R0===void 0)R0=V6(M,T,n),L0.programVariants.set(f0,R0);else L0.currentProgram=R0,L0.uniformsList=null,L0.outputColorSpace=m,L0.toneMapping=u;return R0}function cZ(M){if(M.uniformsList===null){let T=M.currentProgram.getUniforms();M.uniformsList=o6.seqWithValue(T.seq,M.uniforms)}return M.uniformsList}function nZ(M,T){let n=S0.get(M);n.outputColorSpace=T.outputColorSpace,n.batching=T.batching,n.batchingColor=T.batchingColor,n.instancing=T.instancing,n.instancingColor=T.instancingColor,n.instancingMorph=T.instancingMorph,n.skinning=T.skinning,n.morphTargets=T.morphTargets,n.morphNormals=T.morphNormals,n.morphColors=T.morphColors,n.morphTargetsCount=T.morphTargetsCount,n.numClippingPlanes=T.numClippingPlanes,n.numIntersection=T.numClipIntersection,n.vertexAlphas=T.vertexAlphas,n.vertexTangents=T.vertexTangents,n.toneMapping=T.toneMapping}function HY(M,T,n,m,u){if(T.isScene!==!0)T=ZJ;d0.resetTextureUnits();let L0=T.fog,f0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,R0=y===null?w.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:XJ.workingColorSpace,w0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,u0=kJ.get(m.envMap||f0,w0),n0=m.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,UJ=!!n.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),h0=!!n.morphAttributes.position,KJ=!!n.morphAttributes.normal,IJ=!!n.morphAttributes.color,VJ=C9;if(m.toneMapped){if(y===null||y.isXRRenderTarget===!0)VJ=w.toneMapping}let DJ=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,jJ=DJ!==void 0?DJ.length:0,b0=S0.get(m),gJ=_.state.lights;if(B0===!0){if(T0===!0||M!==c){let LJ=M===c&&m.id===t;s.setState(m,M,LJ)}}let HJ=!1,U8=!1;if(m.version===b0.__version){if(b0.needsLights&&b0.lightsStateVersion!==gJ.state.version)HJ=!0;else if(u.isBatchedMesh&&b0.batching===!1)HJ=!0;else if(!u.isBatchedMesh&&b0.batching===!0)HJ=!0;else if(u.isBatchedMesh&&b0.batchingColor===!0&&u._colorsTexture===null)HJ=!0;else if(u.isBatchedMesh&&b0.batchingColor===!1&&u._colorsTexture!==null)HJ=!0;else if(u.isInstancedMesh&&b0.instancing===!1)HJ=!0;else if(!u.isInstancedMesh&&b0.instancing===!0)HJ=!0;else if(u.isSkinnedMesh&&b0.skinning===!1)HJ=!0;else if(!u.isSkinnedMesh&&b0.skinning===!0)HJ=!0;else if(u.isInstancedMesh&&b0.instancingColor===!0&&u.instanceColor===null)HJ=!0;else if(u.isInstancedMesh&&b0.instancingColor===!1&&u.instanceColor!==null)HJ=!0;else if(u.isInstancedMesh&&b0.instancingMorph===!0&&u.morphTexture===null)HJ=!0;else if(u.isInstancedMesh&&b0.instancingMorph===!1&&u.morphTexture!==null)HJ=!0;else if(b0.envMap!==u0)HJ=!0;else if(m.fog===!0&&b0.fog!==L0)HJ=!0;else if(b0.numClippingPlanes!==void 0&&(b0.numClippingPlanes!==s.numPlanes||b0.numIntersection!==s.numIntersection))HJ=!0;else if(b0.vertexAlphas!==n0)HJ=!0;else if(b0.vertexTangents!==UJ)HJ=!0;else if(b0.morphTargets!==h0)HJ=!0;else if(b0.morphNormals!==KJ)HJ=!0;else if(b0.morphColors!==IJ)HJ=!0;else if(b0.morphTargetsCount!==jJ)HJ=!0;else if(b0.numLightProbeGrids!==dZ(_.state.lightProbeGridArray))HJ=!0;else if(b0.outputColorSpace!==R0||b0.toneMapping!==VJ)U8=!0}else HJ=!0,b0.__version=m.version;let vJ=b0.currentProgram;if(HJ===!0||U8===!0){if(vJ=U8===!0?GY(m,T,u,R0,VJ):V6(m,T,u),j&&m.isNodeMaterial)j.onUpdateProgram(m,vJ,b0)}let J7=!1,c9=!1,X8=!1,GJ=vJ.getUniforms(),TJ=b0.uniforms;if(J0.useProgram(vJ.program))J7=!0,c9=!0,X8=!0;if(m.id!==t)t=m.id,c9=!0;if(J7||c!==M){if(J0.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();GJ.setValue(S,"projectionMatrix",M.projectionMatrix),GJ.setValue(S,"viewMatrix",M.matrixWorldInverse);let AJ=GJ.map.cameraPosition;if(AJ!==void 0)AJ.setValue(S,l0.setFromMatrixPosition(M.matrixWorld));if(j0.logarithmicDepthBuffer)GJ.setValue(S,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)GJ.setValue(S,"isOrthographic",M.isOrthographicCamera===!0);if(c!==M)c=M,c9=!0,X8=!0}if(b0.needsLights){if(gJ.state.sunShadowMap.length>0)GJ.setValue(S,"sunShadowMap",gJ.state.sunShadowMap,d0);if(gJ.state.directionalShadowMap.length>0)GJ.setValue(S,"directionalShadowMap",gJ.state.directionalShadowMap,d0);if(gJ.state.spotShadowMap.length>0)GJ.setValue(S,"spotShadowMap",gJ.state.spotShadowMap,d0);if(gJ.state.pointShadowMap.length>0)GJ.setValue(S,"pointShadowMap",gJ.state.pointShadowMap,d0)}if(u.isSkinnedMesh){GJ.setOptional(S,u,"bindMatrix"),GJ.setOptional(S,u,"bindMatrixInverse");let LJ=u.skeleton;if(LJ){if(LJ.boneTexture===null)LJ.computeBoneTexture();GJ.setValue(S,"boneTexture",LJ.boneTexture,d0)}}if(u.isBatchedMesh){if(GJ.setOptional(S,u,"batchingTexture"),GJ.setValue(S,"batchingTexture",u._matricesTexture,d0),GJ.setOptional(S,u,"batchingIdTexture"),GJ.setValue(S,"batchingIdTexture",u._indirectTexture,d0),GJ.setOptional(S,u,"batchingColorTexture"),u._colorsTexture!==null)GJ.setValue(S,"batchingColorTexture",u._colorsTexture,d0)}let X9=n.morphAttributes;if(X9.position!==void 0||X9.normal!==void 0||X9.color!==void 0)m0.update(u,n,vJ);if(c9||b0.receiveShadow!==u.receiveShadow)b0.receiveShadow=u.receiveShadow,GJ.setValue(S,"receiveShadow",u.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&T.environment!==null)TJ.envMapIntensity.value=T.environmentIntensity;if(TJ.dfgLUT!==void 0)TJ.dfgLUT.value=P1();if(c9){if(GJ.setValue(S,"toneMappingExposure",w.toneMappingExposure),b0.needsLights)NY(TJ,X8);if(L0&&m.fog===!0)K0.refreshFogUniforms(TJ,L0);if(K0.refreshMaterialUniforms(TJ,m,E0,A0,_.state.transmissionRenderTarget[M.id]),b0.needsLights&&b0.numLightProbeGrids>0){let LJ=C,AJ=0;for(let D9 of _.state.lightProbeGridArray){if(D9.texture===null)continue;LJ.textures[AJ]=D9.texture,LJ.min[AJ]=D9.boundingBox.min,LJ.max[AJ]=D9.boundingBox.max,LJ.resolution[AJ]=D9.resolution,LJ.intensity[AJ]=D9.intensity,AJ++}for(let D9 in LJ)LJ[D9].length=AJ;TJ.probesSH.value=LJ.textures,TJ.probesMin.value=LJ.min,TJ.probesMax.value=LJ.max,TJ.probesResolution.value=LJ.resolution,TJ.probesIntensity.value=LJ.intensity}o6.upload(S,cZ(b0),TJ,d0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)o6.upload(S,cZ(b0),TJ,d0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)GJ.setValue(S,"center",u.center);if(GJ.setValue(S,"modelViewMatrix",u.modelViewMatrix),GJ.setValue(S,"normalMatrix",u.normalMatrix),GJ.setValue(S,"modelMatrix",u.matrixWorld),m.uniformsGroups!==void 0){let LJ=m.uniformsGroups;for(let AJ=0,D9=LJ.length;AJ<D9;AJ++){let sZ=LJ[AJ];I0.update(sZ,vJ),I0.bind(sZ,vJ)}}return vJ}function NY(M,T){M.ambientLightColor.needsUpdate=T,M.sunLights.needsUpdate=T,M.sunLightShadows.needsUpdate=T,M.directionalLights.needsUpdate=T,M.directionalLightShadows.needsUpdate=T,M.pointLights.needsUpdate=T,M.pointLightShadows.needsUpdate=T,M.spotLights.needsUpdate=T,M.spotLightShadows.needsUpdate=T,M.rectAreaLights.needsUpdate=T,M.hemisphereLights.needsUpdate=T}function qY(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return d},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(M,T,n){let m=S0.get(M);if(m.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;S0.get(M.texture).__webglTexture=T,S0.get(M.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:n,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,T){let n=S0.get(M);n.__webglFramebuffer=T,n.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(M,T=0,n=0){y=M,d=T,a=n;let m=null,u=!1,L0=!1;if(M){let R0=S0.get(M);if(R0.__useDefaultFramebuffer!==void 0){J0.bindFramebuffer(S.FRAMEBUFFER,R0.__webglFramebuffer),r.copy(M.viewport),M0.copy(M.scissor),G0=M.scissorTest,J0.viewport(r),J0.scissor(M0),J0.setScissorTest(G0),t=-1;return}else if(R0.__webglFramebuffer===void 0)d0.setupRenderTarget(M);else if(R0.__hasExternalTextures)d0.rebindTextures(M,S0.get(M.texture).__webglTexture,S0.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let n0=M.depthTexture;if(R0.__boundDepthTexture!==n0){if(n0!==null&&S0.has(n0)&&(M.width!==n0.image.width||M.height!==n0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");d0.setupDepthRenderbuffer(M)}}let w0=M.texture;if(w0.isData3DTexture||w0.isDataArrayTexture||w0.isCompressedArrayTexture)L0=!0;let u0=S0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(u0[T]))m=u0[T][n];else m=u0[T];u=!0}else if(M.samples>0&&d0.useMultisampledRTT(M)===!1)m=S0.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(u0))m=u0[n];else m=u0;r.copy(M.viewport),M0.copy(M.scissor),G0=M.scissorTest}else r.copy(h).multiplyScalar(E0).round(),M0.copy(W0).multiplyScalar(E0).round(),G0=H0;if(n!==0)m=p;if(J0.bindFramebuffer(S.FRAMEBUFFER,m))J0.drawBuffers(M,m);if(J0.viewport(r),J0.scissor(M0),J0.setScissorTest(G0),u){let R0=S0.get(M.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+T,R0.__webglTexture,n)}else if(L0){let R0=T;for(let w0=0;w0<M.textures.length;w0++){let u0=S0.get(M.textures[w0]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+w0,u0.__webglTexture,n,R0)}}else if(M!==null&&n!==0){let R0=S0.get(M.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,R0.__webglTexture,n)}t=-1};function iZ(M){let T=S0.get(M);if(T.__readFormat!==M.format||T.__readType!==M.type)T.__readFormat=M.format,T.__readType=M.type,T.__formatReadable=j0.textureFormatReadable(M.format),T.__typeReadable=j0.textureTypeReadable(M.type);return T}if(this.readRenderTargetPixels=function(M,T,n,m,u,L0,f0,R0=0){if(!(M&&M.isWebGLRenderTarget)){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let w0=S0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&f0!==void 0)w0=w0[f0];if(Array.isArray(w0))w0=w0[0];if(w0){let u0=J0.getBoundFramebuffer(S.READ_FRAMEBUFFER);J0.bindFramebuffer(S.READ_FRAMEBUFFER,w0);try{let n0=M.textures[R0],UJ=n0.format,h0=n0.type;if(M.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+R0);let KJ=iZ(n0);if(KJ.__formatReadable===!1){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(KJ.__typeReadable===!1){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(T>=0&&T<=M.width-m&&(n>=0&&n<=M.height-u))S.readPixels(T,n,m,u,U0.convert(UJ),U0.convert(h0),L0)}finally{J0.bindFramebuffer(S.READ_FRAMEBUFFER,u0)}}},this.readRenderTargetPixelsAsync=async function(M,T,n,m,u,L0,f0,R0=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let w0=S0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&f0!==void 0)w0=w0[f0];if(Array.isArray(w0))w0=w0[0];if(w0)if(T>=0&&T<=M.width-m&&(n>=0&&n<=M.height-u)){let u0=J0.getBoundFramebuffer(S.READ_FRAMEBUFFER);J0.bindFramebuffer(S.READ_FRAMEBUFFER,w0);let n0=M.textures[R0],UJ=n0.format,h0=n0.type;if(M.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+R0);let KJ=iZ(n0);if(KJ.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(KJ.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let IJ=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,IJ),S.bufferData(S.PIXEL_PACK_BUFFER,L0.byteLength,S.STREAM_READ),S.readPixels(T,n,m,u,U0.convert(UJ),U0.convert(h0),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),J0.bindFramebuffer(S.READ_FRAMEBUFFER,u0);let VJ=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await sU(S,VJ,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,IJ),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,L0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(IJ),S.deleteSync(VJ),L0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,T=null,n=0){let m=Math.pow(2,-n),u=Math.floor(M.image.width*m),L0=Math.floor(M.image.height*m),f0=T!==null?T.x:0,R0=T!==null?T.y:0;d0.setTexture2D(M,0),J0.activeTexture(S.TEXTURE0),S.copyTexSubImage2D(S.TEXTURE_2D,n,0,0,f0,R0,u,L0),J0.unbindTexture()},this.copyTextureToTexture=function(M,T,n=null,m=null,u=0,L0=0){let f0,R0,w0,u0,n0,UJ,h0,KJ,IJ,VJ=M.isCompressedTexture?M.mipmaps[L0]:M.image;if(n!==null)f0=n.max.x-n.min.x,R0=n.max.y-n.min.y,w0=n.isBox3?n.max.z-n.min.z:1,u0=n.min.x,n0=n.min.y,UJ=n.isBox3?n.min.z:0;else{let GJ=Math.pow(2,-u);if(f0=Math.floor(M.width*GJ),R0=Math.floor(M.height*GJ),M.isDataArrayTexture)w0=VJ.depth;else if(M.isData3DTexture)w0=Math.floor(VJ.depth*GJ);else w0=1;u0=0,n0=0,UJ=0}if(m!==null)h0=m.x,KJ=m.y,IJ=m.z;else h0=0,KJ=0,IJ=0;let DJ=U0.convert(T.format),jJ=U0.convert(T.type),b0;if(T.isData3DTexture)d0.setTexture3D(T,0),b0=S.TEXTURE_3D;else if(T.isDataArrayTexture||T.isCompressedArrayTexture)d0.setTexture2DArray(T,0),b0=S.TEXTURE_2D_ARRAY;else d0.setTexture2D(T,0),b0=S.TEXTURE_2D;J0.activeTexture(S.TEXTURE0),J0.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,T.flipY),J0.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),J0.pixelStorei(S.UNPACK_ALIGNMENT,T.unpackAlignment);let gJ=J0.getParameter(S.UNPACK_ROW_LENGTH),HJ=J0.getParameter(S.UNPACK_IMAGE_HEIGHT),U8=J0.getParameter(S.UNPACK_SKIP_PIXELS),vJ=J0.getParameter(S.UNPACK_SKIP_ROWS),J7=J0.getParameter(S.UNPACK_SKIP_IMAGES);J0.pixelStorei(S.UNPACK_ROW_LENGTH,VJ.width),J0.pixelStorei(S.UNPACK_IMAGE_HEIGHT,VJ.height),J0.pixelStorei(S.UNPACK_SKIP_PIXELS,u0),J0.pixelStorei(S.UNPACK_SKIP_ROWS,n0),J0.pixelStorei(S.UNPACK_SKIP_IMAGES,UJ);let c9=M.isDataArrayTexture||M.isData3DTexture,X8=T.isDataArrayTexture||T.isData3DTexture;if(M.isDepthTexture){let GJ=S0.get(M),TJ=S0.get(T),X9=S0.get(GJ.__renderTarget),LJ=S0.get(TJ.__renderTarget);J0.bindFramebuffer(S.READ_FRAMEBUFFER,X9.__webglFramebuffer),J0.bindFramebuffer(S.DRAW_FRAMEBUFFER,LJ.__webglFramebuffer);for(let AJ=0;AJ<w0;AJ++){if(c9)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S0.get(M).__webglTexture,u,UJ+AJ),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S0.get(T).__webglTexture,L0,IJ+AJ);S.blitFramebuffer(u0,n0,u0+f0,n0+R0,h0,KJ,h0+f0,KJ+R0,S.DEPTH_BUFFER_BIT,S.NEAREST)}J0.bindFramebuffer(S.READ_FRAMEBUFFER,null),J0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(u!==0||M.isRenderTargetTexture||S0.has(M)){let GJ=S0.get(M),TJ=S0.get(T);J0.bindFramebuffer(S.READ_FRAMEBUFFER,f),J0.bindFramebuffer(S.DRAW_FRAMEBUFFER,b);for(let X9=0;X9<w0;X9++){if(c9)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,GJ.__webglTexture,u,UJ+X9);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,GJ.__webglTexture,u);if(X8)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,TJ.__webglTexture,L0,IJ+X9);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,TJ.__webglTexture,L0);if(u!==0)S.blitFramebuffer(u0,n0,u0+f0,n0+R0,h0,KJ,h0+f0,KJ+R0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(X8)S.copyTexSubImage3D(b0,L0,h0,KJ,IJ+X9,u0,n0,f0,R0);else S.copyTexSubImage2D(b0,L0,h0,KJ,u0,n0,f0,R0)}J0.bindFramebuffer(S.READ_FRAMEBUFFER,null),J0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(X8)if(M.isDataTexture||M.isData3DTexture)S.texSubImage3D(b0,L0,h0,KJ,IJ,f0,R0,w0,DJ,jJ,VJ.data);else if(T.isCompressedArrayTexture)S.compressedTexSubImage3D(b0,L0,h0,KJ,IJ,VJ.width,VJ.height,w0,DJ,VJ.data);else S.texSubImage3D(b0,L0,h0,KJ,IJ,f0,R0,w0,DJ,jJ,VJ);else if(M.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,L0,h0,KJ,f0,R0,DJ,jJ,VJ.data);else if(M.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,L0,h0,KJ,VJ.width,VJ.height,DJ,VJ.data);else S.texSubImage2D(S.TEXTURE_2D,L0,h0,KJ,f0,R0,DJ,jJ,VJ);if(J0.pixelStorei(S.UNPACK_ROW_LENGTH,gJ),J0.pixelStorei(S.UNPACK_IMAGE_HEIGHT,HJ),J0.pixelStorei(S.UNPACK_SKIP_PIXELS,U8),J0.pixelStorei(S.UNPACK_SKIP_ROWS,vJ),J0.pixelStorei(S.UNPACK_SKIP_IMAGES,J7),L0===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0)S.generateMipmap(b0);J0.unbindTexture()},this.initRenderTarget=function(M){if(S0.get(M).__webglFramebuffer===void 0)d0.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)d0.setTextureCube(M,0);else if(M.isData3DTexture)d0.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)d0.setTexture2DArray(M,0);else d0.setTexture2D(M,0);J0.unbindTexture()},this.resetState=function(){d=0,a=0,y=null,J0.reset(),q0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=XJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=XJ._getUnpackColorSpace()}}function oJ(J,Q=1){if(J.magFilter=yJ,J.minFilter=yJ,J.generateMipmaps=!1,J.colorSpace=WQ,Q>1)J.repeat.set(1/Q,1),J.offset.set(0,0);return J.needsUpdate=!0,J}var[TQ,F6]=A6.size,[nX,OZ]=A6.origin,NZ=1/A6.fps,T1=0.1,zJ=16,S1=4,DZ=-20,iX=-zJ/2,sX=DZ-zJ/2,j1=nX+iX,v1=OZ+sX,f1=(F6-(OZ+DZ))/F6,b1=0.07,oX=["#07060f","#1a1238","#32246a","#b04858","#2f86c9","#ffa765","#ffe684","#fff8e8"],qZ=oX.map((J)=>[parseInt(J.slice(1,3),16),parseInt(J.slice(3,5),16),parseInt(J.slice(5,7),16)]),y1=(J,Q)=>{let $=document.createElement("canvas");return $.width=J,$.height=Q,$},h1=(J)=>{for(let Q=0;Q<J.length;Q+=4){if(J[Q+3]===0)continue;let $=J[Q],K=J[Q+1],Z=J[Q+2],W=0,U=1/0;for(let N=0;N<qZ.length;N++){let[H,q,O]=qZ[N],E=$-H,z=K-q,F=Z-O,D=E*E+z*z+F*F;if(D<U)U=D,W=N}let[X,Y,G]=qZ[W];J[Q]=X,J[Q+1]=Y,J[Q+2]=G}},x1=(J,Q)=>{let{w:$,h:K,color:Z}=J;for(let W=0;W<zJ;W++){let U=v1+W;if(U<0||U>=K)continue;for(let X=0;X<zJ;X++){let Y=j1+X;if(Y<0||Y>=$)continue;let G=Q[W*zJ+X];if(G!==0)Z[U*$+Y]=G}}},cX=(J)=>{let{fx:Q,frame:$,imageData:K,ctx:Z,texture:W,actorPixels:U}=J;if(!Q)return;if(O7($),Q.draw($,"back"),U&&Q.t<b1)x1($,U);Q.draw($,"front"),Z$($,K.data,null,1),h1(K.data),Z.putImageData(K,0,0),W.needsUpdate=!0},g1=(J)=>{if(!J||typeof J!=="object")return!1;let Q=J;if(typeof Q.complete==="boolean"&&!Q.complete)return!1;if(typeof Q.naturalWidth==="number"&&Q.naturalWidth===0)return!1;if(typeof Q.width==="number"&&Q.width===0)return!1;return!0};function FZ(J,Q={}){let $=Math.max(1,Q.poolSize??6),K=Q.createCanvas??y1,Z=[];for(let z=0;z<$;z++){let F=K(TQ,F6),D=F.getContext("2d");if(!D)continue;let R=new EQ(F);oJ(R);let C=new mJ({map:R,transparent:!0,depthWrite:!1}),I=new cJ(C);I.center.set(0.5,f1),I.renderOrder=1,I.visible=!1,J.add(I),Z.push({sprite:I,material:C,texture:R,ctx:D,imageData:D.createImageData(TQ,F6),frame:q7(TQ,F6,0,0),fx:null,actorPixels:null,accumulator:0,active:!1})}let W=null,U,X=null,Y=[],G=(z,F)=>{if(!g1(z))return null;if(z!==X)X=z,Y=[];let D=Math.abs(Math.floor(F))%S1,R=Y[D];if(R!==void 0)return R;if(U===void 0)W=K(zJ,zJ),U=W.getContext("2d");if(!U)return Y[D]=null,null;U.clearRect(0,0,zJ,zJ),U.drawImage(z,D*zJ,0,zJ,zJ,0,0,zJ,zJ);let{data:C}=U.getImageData(0,0,zJ,zJ),I=new Uint8Array(zJ*zJ),_=new Uint32Array(zJ*zJ),k=!1;for(let B=0;B<I.length;B++){let w=B*4,v=C[w+3];if(v===0)continue;I[B]=1,_[B]=(v&255)<<24|(C[w+2]&255)<<16|(C[w+1]&255)<<8|C[w],k=!0}let V=k?{mask:{w:zJ,h:zJ,data:I},pixels:_,x:iX,y:sX,w:zJ,h:zJ,chest:[0,DZ]}:null;return Y[D]=V,V},N=0;return{trigger:(z)=>{if(z.reducedMotion||Z.length===0)return!1;let F=G(z.texture?.image,z.frame);if(!F)return!1;let D=Z[N];return N=(N+1)%Z.length,D.fx=B6(X$,{x:nX,y:OZ,palette:[...oX],seed:z.id|0||17,actor:F}),D.actorPixels=F.pixels,D.accumulator=0,D.active=!0,D.sprite.position.set(z.x,z.y,z.z),D.sprite.scale.set(z.scale*(TQ/zJ),z.scale*(F6/zJ),1),D.sprite.visible=!0,cX(D),!0},update:(z)=>{let F=Math.max(0,z)/1000;if(F===0)return;for(let D of Z){if(!D.active||!D.fx)continue;D.accumulator=Math.min(D.accumulator+F,T1);let R=!1;while(D.accumulator+0.000000001>=NZ)if(D.accumulator-=NZ,D.fx.update(NZ),R=!0,D.fx.done()){D.active=!1,D.fx=null,D.actorPixels=null,D.accumulator=0,D.sprite.visible=!1,R=!1;break}if(R)cX(D)}},clear:()=>{for(let z of Z)z.active=!1,z.fx=null,z.actorPixels=null,z.accumulator=0,z.sprite.visible=!1;N=0},dispose:()=>{for(let z of Z)J.remove(z.sprite),z.texture.dispose(),z.material.dispose();Z.length=0,W=null,U=null,Y=[],X=null}}}function SQ(J,Q,$,K){if(K||Q<=0||$===0)return 0;if(J<0||J>=Q)return 0;return Math.floor(J/30)%2===0?-$:$}var p1=[3114697,1739928,10119392,13127864],m1=16775400,u1=460303,l1=3,d1=100,VZ=12,aX=1000,c1=`
  varying vec2 vPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPos = vec2(position.x, world.y);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,n1=`
  uniform vec3 uColor;
  uniform vec3 uHot;
  uniform vec3 uVoid;
  uniform float uTime;
  uniform float uSeed;
  uniform vec4 uOpenings;
  uniform vec3 uCracks[${VZ}];
  varying vec2 vPos;
  const float PX = 0.15;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float outside(vec2 opening) {
    return max(opening.x - vPos.y, vPos.y - opening.y);
  }

  void main() {
    float edge = min(outside(uOpenings.xy), outside(uOpenings.zw));
    if (edge < 0.0) discard;

    vec2 cell = floor(vPos / PX);
    float x = abs(cell.x + 0.5) * PX;
    float flow = hash(vec2(floor(cell.x / 2.0) + uSeed, floor((cell.y - floor(uTime * 14.0)) / 6.0)));
    vec3 color = uColor;
    float alpha = 1.0;

    if (x < 0.2) {
      color = mix(uColor, uHot, flow > 0.35 ? 0.85 : 0.6);
    } else if (x < 0.4) {
      color = mix(uColor, uHot, flow > 0.7 ? 0.45 : 0.2);
    } else if (x > 0.6) {
      alpha = x < 0.8 ? 0.4 : x < 1.05 ? 0.2 : x < 1.35 ? 0.09 : 0.0;
      if (hash(vec2(cell.x + uSeed, cell.y - floor(uTime * 5.0))) > 0.975) {
        color = uHot;
        alpha = 0.85 - x * 0.4;
      }
    }

    if (x < 0.6) {
      for (int i = 0; i < ${VZ}; i++) {
        vec3 crack = uCracks[i];
        if (crack.z < 0.5 || vPos.y < crack.x || vPos.y > crack.y) continue;
        float first = abs(mod(cell.y + uSeed, 6.0) - 3.0) - 2.0;
        float second = 1.0 - abs(mod(cell.y + uSeed, 8.0) - 4.0);
        if (cell.x == first || (crack.z > 1.5 && (cell.x == second || cell.x == second - 1.0))) color = uVoid;
      }
    }

    if (edge < PX * 2.0 && x < 0.75) {
      color = uHot;
      alpha = 1.0;
    }
    if (alpha == 0.0) discard;
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;function EZ(J,Q){let $=new d9(l1,d1),K=new a0(m1),Z=new a0(u1),W=new l,U=-1,X=Array.from({length:Q},()=>{let H=new sJ({uniforms:{uColor:{value:new a0},uHot:{value:K},uVoid:{value:Z},uTime:{value:0},uSeed:{value:0},uOpenings:{value:new EJ},uCracks:{value:Array.from({length:VZ},()=>new l)}},vertexShader:c1,fragmentShader:n1,transparent:!0,depthWrite:!1}),q=new hJ($,H);return q.visible=!1,J.add(q),{mesh:q,uniforms:H.uniforms,beamId:0}}),Y=()=>{let H=p1.filter((q)=>q!==U);return U=H[Math.floor(Math.random()*H.length)],U};return{sync:(H,q,O)=>{q.getWorldDirection(W);let E=Math.atan2(-W.x,-W.z);X.forEach((z,F)=>{let{mesh:D,uniforms:R}=z,C=H[F];if(D.visible=Boolean(C?.active),!D.visible){z.beamId=0;return}if(z.beamId!==C.id)z.beamId=C.id,R.uColor.value.set(Y()),R.uSeed.value=C.id%97;D.position.set(0,0,C.z),D.rotation.y=E,R.uTime.value=O/1000,R.uOpenings.value.set(C.gapBottom,C.gapTop,C.breach?.bottom??aX,C.breach?.top??aX),R.uCracks.value.forEach((I,_)=>{let k=C.cracks[_];I.set(k?.bottom??0,k?.top??0,k?.hits??0)})})},dispose:()=>{for(let{mesh:H}of X)J.remove(H),H.material.dispose();$.dispose()}}}var jQ=6,rX=50,zZ=70,i1=zZ+jQ*rX,s1=2;function LZ(J,Q,$=6){let K=oJ(Q.load("./dist/assets/images/debris-disintegrate.png"),jQ),Z=Array.from({length:Math.max(1,$)},()=>{let N=K.clone();N.needsUpdate=!0;let H=new mJ({map:N,transparent:!0,depthWrite:!1}),q=new cJ(H);return q.renderOrder=2,q.visible=!1,J.add(q),{sprite:q,texture:N,material:H,elapsedMs:0,active:!1}}),W=0;return{trigger:(N,H,q,O,E)=>{if(E)return;let z=Z[W];W=(W+1)%Z.length,z.active=!0,z.elapsedMs=0;let F=O*s1;z.sprite.position.set(N,H,q),z.sprite.scale.set(F,F,1),z.sprite.visible=!1,z.texture.offset.x=0},update:(N)=>{for(let H of Z){if(!H.active)continue;if(H.elapsedMs+=N,H.elapsedMs<zZ){H.sprite.visible=!1;continue}if(H.elapsedMs>=i1){H.active=!1,H.sprite.visible=!1;continue}let q=Math.min(jQ-1,Math.floor((H.elapsedMs-zZ)/rX));H.texture.offset.x=q/jQ,H.sprite.visible=!0}},clear:()=>{for(let N of Z)N.active=!1,N.elapsedMs=0,N.sprite.visible=!1},dispose:()=>{for(let N of Z)J.remove(N.sprite),N.texture.dispose(),N.material.dispose();K.dispose()}}}var o1=70,RZ=4,a1=16775400;function MZ(J,Q,$=6){let K=new d9(1,1),Z=new a0(a1),W=Array.from({length:Math.max(1,$)},()=>{let H=new sJ({uniforms:{uMap:{value:Q},uColor:{value:Z},uFrameOffset:{value:0},uFrameScale:{value:1/RZ}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1}),q=new hJ(K,H);return q.rotation.y=Math.PI,q.renderOrder=1,q.visible=!1,J.add(q),{mesh:q,elapsedMs:0,active:!1}}),U=0;return{trigger:(H)=>{let q=W[U];U=(U+1)%W.length,q.active=!0,q.elapsedMs=0,q.mesh.visible=!0,q.mesh.position.set(H.x,H.y,H.z),q.mesh.scale.set(H.scale,H.scale,1),q.mesh.material.uniforms.uMap.value=H.texture??Q;let O=H.reducedMotion?0:Math.abs(Math.floor(H.frame))%RZ;q.mesh.material.uniforms.uFrameOffset.value=O/RZ},update:(H)=>{for(let q of W){if(!q.active)continue;if(q.elapsedMs+=H,q.elapsedMs>=o1)q.active=!1,q.mesh.visible=!1}},clear:()=>{for(let H of W)H.active=!1,H.elapsedMs=0,H.mesh.visible=!1},dispose:()=>{for(let H of W)J.remove(H.mesh),H.mesh.material.dispose();K.dispose()}}}var _8=4,r1=125,t1=3.6;function BZ(J,Q,$){let K=(O)=>oJ(Q.load(`./dist/assets/images/${O}.png`),_8),Z=(O)=>new mJ({map:O,transparent:!0,depthWrite:!1}),W={rock:K("debris"),heavy:K("debris-heavy"),drifter:K("debris-drifter")},U=Z(W.rock),X=Z(W.drifter),Y=Array.from({length:_8},(O,E)=>{let z=W.heavy.clone();return z.offset.x=E/_8,z.needsUpdate=!0,Z(z)}),G=Array.from({length:Math.max(0,$)},()=>{let O=new cJ(U);return O.visible=!1,J.add(O),O}),N=({kind:O,hitsTaken:E})=>{if(O==="heavy")return Y[Math.min(E,_8-1)];return O==="drifter"?X:U};return{textures:W,sync:(O,E,z)=>{let F=z?0:Math.floor(E/r1)%_8;W.rock.offset.x=F/_8,W.drifter.offset.x=F/_8;for(let D=0;D<G.length;D++){let R=G[D],C=O[D];if(!C?.active){R.visible=!1;continue}let I=C.radius*t1;R.visible=!0,R.material=N(C),R.position.set(C.x,C.y,C.z),R.scale.set(I,I,1)}},dispose:()=>{for(let O of G)J.remove(O);for(let O of[U,X,...Y])O.map?.dispose(),O.dispose();W.heavy.dispose()}}}function IZ(J=0.1){let Q=null;return{tick($){if(Q===null)return Q=$,0;let K=($-Q)/1000;return Q=$,Math.min(J,Math.max(0,K))},reset(){Q=null}}}var e1=16770692,JO=16775400;function CZ(J,Q){let $=new l9(0.24,0.24,1.1),K=new l9(0.12,0.12,0.85),Z=new q6({color:e1}),W=new q6({color:JO}),U=Array.from({length:Math.max(0,Q)},()=>{let G=new hJ($,Z),N=new hJ(K,W);return G.add(N),G.visible=!1,J.add(G),G});return{sync:(G)=>{for(let N=0;N<U.length;N++){let H=U[N],q=G[N];if(!q?.active){H.visible=!1;continue}H.visible=!0,H.position.set(q.x,q.y,q.z)}},dispose:()=>{for(let G of U)J.remove(G);$.dispose(),K.dispose(),Z.dispose(),W.dispose()}}}var _Z={panel:new a0(3286122),beam:new a0(3114697),text:new a0(16775400)},QO=600,$O=90,a6=[{kind:"comet",duration:2800,fall:0.16,size:0.22},{kind:"meteor",duration:1500,fall:0.32,size:0.15},{kind:"hole",duration:6800,fall:0,size:0.19},{kind:"nova",duration:1900,fall:0,size:0.2},{kind:"cruiser",duration:3800,fall:0,size:0.16}],tX=(J)=>{return J.value=J.value*1664525+1013904223>>>0,J.value/4294967296};function kZ(J){let Q=new W9,$=new d6({sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1}),K=new FQ(Q,$);K.frustumCulled=!1,K.position.z=-$O,K.renderOrder=-1;let Z=0,W=oJ(J.load("./dist/assets/images/sky-events.png"),a6.length),U=new cJ(new mJ({map:W,depthWrite:!1}));U.renderOrder=-1,K.add(U);let X=a6[0],Y=0,G=0,N=0,H=(F)=>{if(F>=Y+X.duration)Y=F+500+Math.random()*2000;if(F<Y){U.visible=!1;return}if(!U.visible){let k=Math.floor(Math.random()*a6.length);X=a6[k],W.offset.x=k/a6.length,N=0.18+Math.random()*0.24,G=0.22+Math.random()*0.16,U.visible=!0}let D=(F-Y)/X.duration,R=K.scale.x/K.scale.y,C=X.kind==="nova",I=C?0.09:1.1,_=X.size*Math.min(1,R*1.6)*(C?0.2+D:1);U.scale.set(_/R,_,1),U.position.set(N-D*I,G-D*X.fall,0),U.material.rotation=Math.atan2(X.fall,I*R),U.material.opacity=0.65*Math.min(1,D*6,(1-D)*3)},q=-1,O=-1,E=-1;return{points:K,update(F,D,R){let C=F-Z;if(Z=F,R||D===0){U.visible=!1,Y=D;return}if(C<=0)return;H(D);let I=Q.getAttribute("position");for(let _=0;_<I.count;_++){let k=_<I.count*0.7?0.002:_<I.count*0.94?0.005:0.01,V=I.getX(_)-C*k;I.setX(_,V-Math.floor(V+0.5))}I.needsUpdate=!0},resize:(F,D,R)=>{let C=Math.max(1,Math.round(R)),I=Math.max(1,F),_=Math.max(1,D),k=Math.max(1,Math.floor(I/C)),V=Math.max(1,Math.floor(_/C));if($.size=C,k===q&&V===O&&C===E)return;q=k,O=V,E=C;let B=Math.min(QO,Math.max(1,Math.round(k*V/650))),w=new Float32Array(B*3),v=new Float32Array(B*3),j=Math.round(B*0.7),p=j+Math.round(B*0.24),f={value:5350647};for(let b=0;b<B;b++){let d=b*3,a=Math.floor(tX(f)*k),y=Math.floor(tX(f)*V);w[d]=(a+0.5)/k-0.5,w[d+1]=0.5-(y+0.5)/V;let t=b<j?_Z.panel:b<p?_Z.beam:_Z.text;v[d]=t.r,v[d+1]=t.g,v[d+2]=t.b}Q.setAttribute("position",new lJ(w,3)),Q.setAttribute("color",new lJ(v,3))},dispose:()=>{W.dispose(),U.material.dispose(),Q.dispose(),$.dispose()}}}var KO={stages:[{fromScore:0,forwardSpeed:7,beamGapHeight:3.3,beamSpawnIntervalMs:4500,debrisSpawnIntervalMs:1/0,debrisKinds:[]},{fromScore:30,forwardSpeed:10,beamGapHeight:3.3,beamSpawnIntervalMs:3500,debrisSpawnIntervalMs:3000,debrisKinds:["rock"]},{fromScore:50,forwardSpeed:14,beamGapHeight:3.2,beamSpawnIntervalMs:2500,debrisSpawnIntervalMs:1800,debrisKinds:["rock","rock","heavy"]},{fromScore:80,forwardSpeed:19,beamGapHeight:3.1,beamSpawnIntervalMs:1900,debrisSpawnIntervalMs:1300,debrisKinds:["rock","rock","heavy","drifter"]},{fromScore:120,forwardSpeed:20,beamGapHeight:3,beamSpawnIntervalMs:1800,debrisSpawnIntervalMs:1200,debrisKinds:["rock","heavy","drifter"]},{fromScore:400,forwardSpeed:24,beamGapHeight:2.75,beamSpawnIntervalMs:1400,debrisSpawnIntervalMs:900,debrisKinds:["rock","heavy","drifter"]}],corridorHeight:13.5,eventHorizonY:-1.5,swirlHeight:1.5,ceilingY:12,shipStartY:8,shipRadius:0.55,gravity:-24,boostVelocity:9.5,boostDurationMs:180,boostReducedDurationMs:100,eventHorizonDeathMs:280,crashDeathMs:600,reducedDeathMs:190,skipDeathFromMs:190,beamPoolSize:8,beamWidth:0.7,beamDepth:1.2,beamGapMargin:1.2,beamInitialSpawnDistance:35,beamSpawnDistance:84,beamClearOffsetZ:1.15,beamDespawnOffsetZ:16,beamClearScore:10,beamBreachScore:5,beamBreachHits:3,debrisPoolSize:12,debrisRadius:0.75,debrisVerticalMargin:1.4,debrisBeamClearanceZ:5,debrisInitialSpawnDistance:44,debrisSpawnDistance:72,debrisDespawnOffsetZ:16,debrisDestroyScore:5,heavyRadius:1.15,heavyHits:3,heavyDestroyScore:10,drifterReach:1.6,drifterPeriodMs:2600,drifterDestroyScore:10,projectilePoolSize:8,projectileSpeed:65,projectileRadius:0.35,projectileMaxDistanceZ:28,fireCooldownMs:125},aJ=KO;function AZ(J,Q){let{corridorHeight:$,eventHorizonY:K}=aJ,Z=K+$/2-0.85,W=$+4.5,U=W/(2*Math.tan(J.fov*Math.PI/360)),X=Math.atan(1.25/Q),Y=Math.PI/24,G=U*Math.cos(Y);return J.aspect=Q,J.updateProjectionMatrix(),J.position.set(-G*Math.cos(X),Z+U*Math.sin(Y),-G*Math.sin(X)),J.lookAt(0,Z,0),J.translateX(W*Q*0.27),J.updateMatrixWorld(),W}var eX=460303,ZO=0.1,wZ=3,PZ=3,TZ=6,WO=4,UO=125,Z8=1.8,JY=12*Math.PI/180,QY=[0,0.006,0.026,0.064,0.124,0.214,0.35,0.565],XO=(J)=>{let Q=Math.max(0,Math.min(1,J));if(Q>=1)return 1;return QY[Math.floor(Q*QY.length)]},$Y=(J)=>{return 1-(1-Math.max(0,Math.min(1,J)))**3},r6=(J,Q)=>Math.min(1,Math.floor(Math.max(0,Math.min(1,J))*Q)/Q),KY=(J)=>Math.max(1,Math.ceil(J*0.05/16));function SZ(J,Q,$){let K=new HZ({canvas:J,antialias:!1,powerPreference:"high-performance"});K.setClearColor(new a0(eX),1);let Z=new HQ;Z.background=new a0(eX);let W=new uJ(38,1,0.1,200),U=new l,X=0;Z.add(W);let Y=new MQ,G=oJ(Y.load("./dist/assets/images/ship.png"),wZ),N=oJ(Y.load("./dist/assets/images/thruster-puff.png"),PZ),H=oJ(Y.load("./dist/assets/images/black-hole-vortex.png"),TZ),q=new mJ({map:G,transparent:!0,depthWrite:!1}),O=new cJ(q);O.scale.set(Z8,Z8,1),O.renderOrder=4,Z.add(O);let E=new mJ({map:N,transparent:!0,depthWrite:!1}),z=new cJ(E);z.position.set(0,-0.8125,-0.01),z.visible=!1,z.renderOrder=4,O.add(z);let F=new mJ({map:H,depthWrite:!1,depthTest:!1}),D=new cJ(F);D.position.y=aJ.eventHorizonY-0.12,D.renderOrder=3,Z.add(D);let R=kZ(Y);W.add(R.points);let C=new t0,I=EZ(Z,aJ.beamPoolSize),_=BZ(Z,Y,aJ.debrisPoolSize),k=CZ(Z,aJ.projectilePoolSize),V=MZ(Z,_.textures.rock),B=LZ(Z,Y),w=new l,v=new Set,j=IZ(ZO),p=[],f=[],b=null,d=null,a=null,y=null,t=$.getState().phase,c=0,r=0,M0=0,G0=0,i=0,$0=0,N0=!1,A0=matchMedia("(prefers-reduced-motion: reduce)"),E0=A0.matches;$.setReducedMotion(E0);let x=(Z0)=>{E0=Z0.matches,$.setReducedMotion(E0)};A0.addEventListener("change",x);let Q0=()=>{if(N0)return;let Z0=Math.max(1,Q.clientWidth),j0=Math.max(1,Q.clientHeight);X=AZ(W,Z0/j0),U.copy(W.position),W.getViewSize(-R.points.position.z,C),R.points.scale.set(C.x,C.y,1),K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize(Z0,j0,!1),R.resize(Z0,j0,KY(j0))};window.addEventListener("resize",Q0);let h=(Z0)=>{Z0.preventDefault(),S()};J.addEventListener("webglcontextlost",h),Q0();let W0=(Z0)=>{let{ship:j0,deathElapsedMs:J0}=Z0;if(Z0.deathCause==="crash")G.offset.x=2/wZ;if(E0){O.position.set(j0.x,j0.y,j0.z),q.opacity=J0<70?1:1-r6((J0-70)/120,3);return}let o0=Z0.deathCause==="crash"?190:0,S0=Z0.deathCause==="crash"?290:160,d0=o0+S0,kJ=120,A=aJ.eventHorizonY;if(J0<o0){O.position.set(j0.x,Z0.deathStartY,j0.z);return}if(J0<d0){let K0=XO((J0-o0)/S0);O.position.set(j0.x,Z0.deathStartY+(A-Z0.deathStartY)*K0,j0.z),O.scale.set(Z8*(1-0.5*K0),Z8*(1+0.75*K0),1);return}let L=r6((J0-d0)/kJ,3);O.position.set(j0.x,A,j0.z),O.scale.set(Z8*0.5*(1-L),Z8*1.75*(1-L),1);let g=(J0-d0)/(kJ/2),Y0=g<1?1+0.15*r6(g,2):1.15-0.15*r6(g-1,2);D.scale.multiplyScalar(Y0)},H0=(Z0)=>{if(z.visible=!0,E0){N.offset.x=0,z.position.y=-0.8125;return}let j0=Z0<60?JY*$Y(Z0/60):JY*(1-$Y((Z0-60)/120));q.rotation=j0;let J0=Math.min(PZ-1,Math.floor(Z0/60));N.offset.x=J0/PZ,z.position.y=-0.8125-0.25*r6(Z0/180,4)},X0=(Z0)=>{let{phase:j0,ship:J0}=Z0;O.visible=j0!=="gameover",q.opacity=1,q.rotation=0,O.scale.set(Z8,Z8,1),z.visible=!1;let o0=Math.min(14,X*W.aspect*0.9);if(D.scale.set(o0,o0*0.42,1),j0==="gameover")return;let S0=E0?0:Math.floor($0/250)%2;if(G.offset.x=S0/wZ,j0==="dying"){W0(Z0);return}if(O.position.set(J0.x,J0.y,J0.z),Z0.boostActive)H0(Z0.boostElapsedMs)},O0=(Z0)=>{return X/Math.max(1,Z0)*KY(Z0)},B0=(Z0)=>{let{z:j0}=Z0.ship,J0=Z0.phase==="dying"&&Z0.deathCause==="crash"?SQ(Z0.deathElapsedMs-70,120,2,E0):0,o0=r>0?SQ(G0-M0,r,c,E0):0,S0=(J0+o0)*O0(Q.clientHeight||800);W.position.copy(U),W.position.y+=S0,W.position.z+=j0,W.updateMatrixWorld()},T0=(Z0)=>{let{z:j0}=Z0.ship,J0=E0?0:Math.floor($0/125)%TZ;H.offset.x=J0/TZ,D.position.z=j0,R.update(j0,Z0.elapsedMs,E0),I.sync(Z0.beams,W,E0?0:$0),_.sync(Z0.debris,$0,E0),k.sync(Z0.projectiles),X0(Z0),K.render(Z,W)},p0=(Z0,j0,J0)=>{let o0=Math.max(1,Q.clientWidth),S0=Math.max(1,Q.clientHeight);return w.set(Z0,j0,J0).project(W),{x:(w.x*0.5+0.5)*o0,y:(-w.y*0.5+0.5)*S0}},l0=(Z0,j0=120,J0=0)=>{if(E0||Z0===0||j0<=0)return;c=Z0,r=j0,M0=Math.max(0,J0),G0=0},e0=(Z0)=>{if(f.length>0){let j0=E0?0:Math.floor($0/UO)%WO;for(let J0 of f){let o0=J0.radius*3.6,S0={id:J0.id,x:J0.x,y:J0.y,z:J0.z,frame:J0.kind==="heavy"?aJ.heavyHits-1:j0,scale:o0,reducedMotion:E0,texture:_.textures[J0.kind]};if(!y||y(S0)===!1)V.trigger(S0);l0(1,120,70),B.trigger(J0.x,J0.y,J0.z,o0,E0),a?.(J0,p0(J0.x,J0.y,J0.z))}f.length=0}if(p.length>0){for(let j0 of p)d?.(j0,p0(Z0.ship.x,Z0.ship.y,Z0.ship.z));p.length=0}},ZJ=(Z0)=>{if(N0)return;i=requestAnimationFrame(ZJ);let j0=$.getState();if(j0.paused){j.reset(),B0(j0),T0(j0);return}let J0=j.tick(Z0),o0=J0*1000;if($0+=o0,r>0){if(G0+=o0,G0>=M0+r)r=0,M0=0,c=0}if(t!=="playing"&&j0.phase==="playing")V.clear(),B.clear(),p.length=0,f.length=0;V.update(o0),B.update(o0);for(let d0 of v)d0(j0,J0);$.step(J0);let S0=$.getState();if(t!=="dying"&&S0.phase==="dying"&&S0.deathCause)b?.(S0.deathCause);t=S0.phase,B0(S0),e0(S0),T0(S0)},NJ=()=>{j.reset()},BJ=()=>{if(N0||i!==0)return;j.reset(),i=requestAnimationFrame(ZJ)},S=()=>{if(i!==0)cancelAnimationFrame(i),i=0};return{scene:Z,camera:W,start:BJ,stop:S,resetClock:NJ,resize:Q0,dispose:()=>{N0=!0,S(),window.removeEventListener("resize",Q0),A0.removeEventListener("change",x),J.removeEventListener("webglcontextlost",h),G.dispose(),N.dispose(),H.dispose(),q.dispose(),E.dispose(),F.dispose(),I.dispose(),V.dispose(),B.dispose(),_.dispose(),k.dispose(),R.dispose(),K.dispose()},setOnDeath:(Z0)=>{b=Z0},setOnBeamClear:(Z0)=>{d=Z0},setOnDebrisDestroyed:(Z0)=>{a=Z0},queueBeamClear:(Z0)=>{p.push(Z0)},queueDebrisDestroyed:(Z0)=>{f.push(Z0)},setDebrisHitFlashHandler:(Z0)=>{y=Z0},triggerCameraShake:l0,registerUpdater:(Z0)=>{return v.add(Z0),()=>{v.delete(Z0)}}}}var vQ=(J,Q,$)=>Number.isFinite(J)?J+(Q-J)*$:J;function t6(J,Q=aJ.stages){let $=Q.filter((U)=>U.fromScore<=J).length,K=Q[Math.max(0,$-1)],Z=Q[$];if($===0||!Z)return K;let W=(J-K.fromScore)/(Z.fromScore-K.fromScore);return{...K,forwardSpeed:vQ(K.forwardSpeed,Z.forwardSpeed,W),beamGapHeight:vQ(K.beamGapHeight,Z.beamGapHeight,W),beamSpawnIntervalMs:vQ(K.beamSpawnIntervalMs,Z.beamSpawnIntervalMs,W),debrisSpawnIntervalMs:vQ(K.debrisSpawnIntervalMs,Z.debrisSpawnIntervalMs,W)}}function jZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,z:0,width:0,depth:0,gapBottom:0,gapTop:0,cleared:!1,cracks:[],breach:null,passedOutsideGap:!1})),K=1;return{items:$,acquire:(X,Y,G,N,H)=>{for(let q of $){if(q.active)continue;return q.id=K++,q.active=!0,q.z=X,q.width=Y,q.depth=G,q.gapBottom=N,q.gapTop=H,q.cleared=!1,q.cracks=[],q.breach=null,q.passedOutsideGap=!1,q}return null},release:(X)=>{X.active=!1,X.cleared=!1},reset:()=>{for(let X of $)X.id=0,X.active=!1,X.z=0,X.cleared=!1;K=1}}}function vZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,kind:"rock",hitsTaken:0,x:0,y:0,baseY:0,z:0,radius:0})),K=1;return{items:$,acquire:(X,Y,G,N,H="rock")=>{for(let q of $){if(q.active)continue;return q.id=K++,q.active=!0,q.kind=H,q.hitsTaken=0,q.x=X,q.y=Y,q.baseY=Y,q.z=G,q.radius=N,q}return null},release:(X)=>{X.active=!1},reset:()=>{for(let X of $)X.id=0,X.active=!1,X.x=0,X.y=0,X.z=0,X.radius=0;K=1}}}function fZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,speed:0,radius:0})),K=1;return{items:$,acquire:(X,Y,G,N,H)=>{for(let q of $){if(q.active)continue;return q.id=K++,q.active=!0,q.x=X,q.y=Y,q.z=G,q.speed=N,q.radius=H,q}return null},release:(X)=>{X.active=!1},reset:()=>{for(let X of $)X.id=0,X.active=!1,X.x=0,X.y=0,X.z=0,X.speed=0,X.radius=0;K=1}}}function bZ({gapBottom:J,gapTop:Q},$){let K=(Q-J)/2;if($>=Q){let U=Math.floor(($-Q)/K),X=Q+U*K;return{index:U+1,bottom:X,top:X+K,hits:0}}let Z=Math.floor((J-$)/K),W=J-Z*K;return{index:-Z-1,bottom:W-K,top:W,hits:0}}var ZY=(J,Q,$,K,Z)=>({phase:"idle",countdownMs:0,paused:!1,ship:{x:0,y:J.shipStartY,z:0,vy:0},score:0,forwardSpeed:t6(0,J.stages).forwardSpeed,beams:$,debris:K,projectiles:Z,lastBeamClear:null,lastDebrisDestroyed:null,deathCause:null,deathStartY:J.shipStartY,deathElapsedMs:0,boostActive:!1,boostElapsedMs:0,reducedMotion:Q,elapsedMs:0});function yZ(J={},Q={}){let $={...aJ,...J},K=Q.rng??Math.random,Z=jZ($.beamPoolSize),W=vZ($.debrisPoolSize),U=fZ($.projectilePoolSize),X=Q.reducedMotion??!1,Y=0,G=0,N=0,H=ZY($,X,Z.items,W.items,U.items),q=()=>Math.min(0.999999999,Math.max(0,K())),O=$.eventHorizonY+$.swirlHeight,E=(x,Q0)=>{let h=x;for(let W0=0;W0<=Z.items.length;W0++){let H0=!1;for(let X0 of Z.items){if(!X0.active)continue;let O0=X0.depth/2+Q0+$.debrisBeamClearanceZ;if(Math.abs(h-X0.z)<O0-0.000000001)h=X0.z+O0,H0=!0}if(!H0)return h}return null},z=(x)=>{let Q0=Z.items.filter((h)=>h.active&&!h.cleared&&h.z<x).length;return t6(H.score+Q0*$.beamClearScore,$.stages)},F=(x,Q0)=>{let h=q(),W0=Q0.length>1?Q0[Math.floor(q()*Q0.length)]:Q0[0],H0=W0==="heavy"?$.heavyRadius:$.debrisRadius,X0=E(x,H0);if(X0===null)return x;let O0=$.debrisVerticalMargin+(H0-$.debrisRadius)+(W0==="drifter"?$.drifterReach:0),B0=O+O0,T0=Math.max(B0,$.ceilingY-O0);return W.acquire(0,B0+h*(T0-B0),X0,H0,W0),X0},D=(x,Q0)=>{let h=O+$.beamGapMargin,W0=Math.max(h,$.ceilingY-$.beamGapMargin-Q0),H0=h+q()*(W0-h);Z.acquire(x,$.beamWidth,$.beamDepth,H0,H0+Q0)},R=()=>{while(Y<=H.ship.z+$.beamSpawnDistance+0.000001){let{beamGapHeight:Q0,forwardSpeed:h,beamSpawnIntervalMs:W0}=z(Y);D(Y,Q0),Y+=h*W0/1000}if(W.items.length===0)return;let x=H.ship.z+$.debrisSpawnDistance;while(G<=x+0.000001){let{debrisKinds:Q0,forwardSpeed:h,debrisSpawnIntervalMs:W0}=z(G);if(W0===1/0){G=x;return}G=F(G,Q0)+h*W0/1000}},C=()=>{H.forwardSpeed=t6(H.score,$.stages).forwardSpeed},I=()=>{Z.reset(),W.reset(),U.reset(),Y=$.beamInitialSpawnDistance,G=$.debrisInitialSpawnDistance,N=0,H=ZY($,X,Z.items,W.items,U.items)},_=(x=0)=>{I(),H.countdownMs=x*1000,H.phase=H.countdownMs>0?"countdown":"playing",R()},k=(x)=>{if(x){if(H.phase!=="playing"&&H.phase!=="countdown"||H.paused)return!1;return H.paused=!0,!0}if(!H.paused)return!1;return H.paused=!1,!0},V=()=>{if(H.phase!=="playing"||H.paused)return!1;return H.ship.vy=$.boostVelocity,H.boostActive=!0,H.boostElapsedMs=0,!0},B=()=>{if(H.phase!=="playing"||H.paused)return!1;if(N>0.000001)return!1;let x=Math.max($.projectileSpeed,H.forwardSpeed+1);if(!U.acquire(H.ship.x,H.ship.y,H.ship.z+$.shipRadius,x,$.projectileRadius))return!1;return N=$.fireCooldownMs,!0},w=(x)=>{X=x,H.reducedMotion=x},v=(x=!1)=>{if(H.phase!=="dying")return!1;if(!x&&H.deathElapsedMs+0.000001<$.skipDeathFromMs)return!1;return H.phase="gameover",!0},j=()=>{if(H.reducedMotion)return $.reducedDeathMs;return H.deathCause==="crash"?$.crashDeathMs:$.eventHorizonDeathMs},p=(x)=>{if(H.deathElapsedMs+=x,H.deathElapsedMs+0.000001>=j())H.phase="gameover"},f=(x,Q0,h)=>Math.min($.ceilingY,x+Q0*h+0.5*$.gravity*h*h),b=(x)=>{let{ship:Q0}=H,h=Q0.y-$.eventHorizonY;if(Q0.y+Q0.vy*x+0.5*$.gravity*x*x>$.eventHorizonY+0.000000001)return null;let H0=Q0.vy*Q0.vy-2*$.gravity*h;return $.gravity<0&&H0>=0&&h>0?Math.min(x,Math.max(0,(-Q0.vy-Math.sqrt(H0))/$.gravity)):0},d=({gapBottom:x,gapTop:Q0,breach:h})=>{let W0={bottom:x,top:Q0};if(!h)return[W0];if(Math.abs(h.index)>1)return[W0,h];return[{bottom:Math.min(x,h.bottom),top:Math.max(Q0,h.top)}]},a=(x,Q0)=>{if(x.breach)return;let h=bZ(x,Q0);if(!(Math.abs(h.index)===1||h.bottom>=O&&h.top<=$.ceilingY+$.shipRadius))return;let H0=x.cracks.find((X0)=>X0.index===h.index);if(!H0)H0=h,x.cracks.push(H0);if(H0.hits++,H0.hits>=$.beamBreachHits)x.breach=H0,x.cracks=[]},y=(x)=>{let{ship:Q0}=H,h=H.forwardSpeed,W0=$.shipRadius;if(h<=0)return null;let H0=null;for(let X0 of Z.items){if(!X0.active)continue;let O0=X0.depth/2,B0=Math.max(0,(X0.z-O0-W0-Q0.z)/h),T0=Math.min(x,(X0.z+O0+W0-Q0.z)/h);if(B0>T0+0.000000001)continue;let p0=$.gravity<0?-Q0.vy/$.gravity:-1,l0=p0>B0&&p0<T0?[B0,p0,T0]:[B0,T0],e0=[],ZJ=d(X0);for(let{bottom:BJ,top:S}of ZJ){let s0=l0.find((Z0)=>{let j0=f(Q0.y,Q0.vy,Z0);return j0<BJ+W0-0.000000001||j0>S-W0+0.000000001});if(s0!==void 0)e0.push(s0)}if(e0.length<ZJ.length)continue;let NJ=Math.max(...e0);if(H0===null||NJ<H0)H0=NJ}return H0},t=(x,Q0,h,W0,H0,X0)=>{if(h===0){if(Q0===0)return null;let ZJ=(W0-x)/Q0;return ZJ>=H0-0.000000001&&ZJ<=X0+0.000000001?Math.min(X0,Math.max(H0,ZJ)):null}let O0=Q0*Q0-2*h*(x-W0);if(O0<0)return null;let B0=Math.sqrt(O0),T0=(-Q0-B0)/h,p0=(-Q0+B0)/h,l0=Math.min(T0,p0),e0=Math.max(T0,p0);if(l0>=H0-0.000000001&&l0<=X0+0.000000001)return Math.min(X0,Math.max(H0,l0));if(e0>=H0-0.000000001&&e0<=X0+0.000000001)return Math.min(X0,Math.max(H0,e0));return null},c=({kind:x})=>x==="heavy"?$.heavyHits:1,r=({kind:x})=>{if(x==="heavy")return $.heavyDestroyScore;return x==="drifter"?$.drifterDestroyScore:$.debrisDestroyScore},M0=(x,Q0,h)=>{let W0=x.radius+Q0.radius;if(Math.abs(x.x-Q0.x)>W0+0.000000001)return null;if(Math.abs(x.y-Q0.y)>W0+0.000000001)return null;let H0=(Q0.z-W0-x.z)/x.speed;if((Q0.z+W0-x.z)/x.speed<-0.000000001||H0>h+0.000000001)return null;return Math.max(0,H0)},G0=(x,Q0,h)=>{let W0=Q0.depth/2,H0=(Q0.z-W0-x.radius-x.z)/x.speed;if((Q0.z+W0-x.z)/x.speed<0||H0>h+0.000000001)return null;let{y:O0}=x;if(d(Q0).some(({bottom:B0,top:T0})=>O0>=B0&&O0<=T0))return null;return Math.max(0,H0)},i=(x)=>{let Q0=[];for(let O0 of U.items){if(!O0.active)continue;for(let B0 of W.items){if(!B0.active)continue;let T0=M0(O0,B0,x);if(T0!==null)Q0.push({projectile:O0,target:{debris:B0},t:T0})}for(let B0 of Z.items){if(!B0.active)continue;let T0=G0(O0,B0,x);if(T0!==null)Q0.push({projectile:O0,target:{beam:B0},t:T0})}}Q0.sort((O0,B0)=>O0.t-B0.t||O0.projectile.id-B0.projectile.id);let h=new Set,W0=new Map,H0=new Map,X0=[];for(let O0 of Q0){let{projectile:B0,target:T0,t:p0}=O0;if(h.has(B0.id))continue;if("debris"in T0){let{debris:l0}=T0;if(H0.has(l0.id))continue;let e0=(W0.get(l0.id)??l0.hitsTaken)+1;if(W0.set(l0.id,e0),e0>=c(l0))H0.set(l0.id,p0)}h.add(B0.id),X0.push(O0)}return{hits:X0,destroyedAt:H0}},$0=(x,Q0)=>{let{ship:h}=H,W0=H.forwardSpeed;if(W0<=0)return null;let H0=null;for(let X0 of W.items){if(!X0.active)continue;let O0=$.shipRadius+X0.radius;if(Math.abs(h.x-X0.x)>O0+0.000000001)continue;let B0=Math.max(0,(X0.z-O0-h.z)/W0),T0=Math.min(x,(X0.z+O0-h.z)/W0);if(B0>T0+0.000000001)continue;let p0=X0.y-O0-0.000000001,l0=X0.y+O0+0.000000001;if($.ceilingY<p0)continue;let e0=f(h.y,h.vy,B0),ZJ=null;if(e0>=p0&&e0<=l0)ZJ=B0;else if(e0<p0)ZJ=t(h.y,h.vy,$.gravity,p0,B0,T0);else ZJ=t(h.y,h.vy,$.gravity,l0,B0,T0);if(ZJ===null)continue;let NJ=Q0.get(X0.id);if(NJ!==void 0&&NJ<=ZJ+0.000000001)continue;if(H0===null||ZJ<H0)H0=ZJ}return H0},N0=(x,Q0,h,W0)=>{let{ship:H0}=H;for(let{projectile:X0,target:O0,t:B0}of x){if(B0>h+0.000000001)continue;if(U.release(X0),"beam"in O0){a(O0.beam,X0.y);continue}let{debris:T0}=O0;if(T0.hitsTaken++,T0.hitsTaken<c(T0))continue;let p0=r(T0);H.score+=p0,C();let l0={id:T0.id,kind:T0.kind,x:T0.x,y:T0.y,z:T0.z,radius:T0.radius,points:p0,score:H.score,elapsedMs:H.elapsedMs+B0*1000};W.release(T0),H.lastDebrisDestroyed=l0,Q.onDebrisDestroyed?.(l0)}if(!W0)return;for(let X0 of U.items){if(!X0.active)continue;if(X0.z+=X0.speed*Q0,X0.z>H0.z+$.projectileMaxDistanceZ)U.release(X0)}},A0=(x,Q0,h,W0)=>{let{ship:H0}=H,X0=Math.max(0,(h-Q0)*1000);if(H0.z+=W0*Q0,H0.y=x==="eventHorizon"?$.eventHorizonY:Math.max($.eventHorizonY,f(H0.y,H0.vy,Q0)),H0.vy=0,H.elapsedMs+=Q0*1000,H.boostActive=!1,H.phase="dying",H.deathCause=x,H.deathStartY=H0.y,H.deathElapsedMs=0,X0>0)p(X0)};return{getState:()=>H,isPaused:()=>H.paused,setPaused:k,start:_,reset:I,boost:V,fire:B,setReducedMotion:w,skipDeath:v,step:(x)=>{if(!Number.isFinite(x)||x<=0||H.paused)return;let Q0=x*1000;if(H.phase==="countdown"){if(H.countdownMs-=Q0,H.countdownMs<=0.000001)H.countdownMs=0,H.phase="playing";return}if(H.phase==="dying"){p(Q0);return}if(H.phase!=="playing")return;let h=H.forwardSpeed,{hits:W0,destroyedAt:H0}=i(x),X0=b(x),O0=y(x),B0=$0(x,H0),T0=O0!==null&&B0!==null?Math.min(O0,B0):O0??B0;if(X0!==null||T0!==null){let s0=T0!==null&&(X0===null||T0<=X0),Z0=s0?T0:X0;N0(W0,x,Z0,!1),A0(s0?"crash":"eventHorizon",Z0,x,h);return}N0(W0,x,x,!0);let{ship:p0}=H,{y:l0,vy:e0,z:ZJ}=p0,NJ=p0.y+p0.vy*x+0.5*$.gravity*x*x,BJ=p0.vy+$.gravity*x,S=p0.z+h*x;if(NJ>$.ceilingY)p0.y=$.ceilingY,p0.vy=Math.min(BJ,0);else p0.y=NJ,p0.vy=BJ;p0.z=S,H.elapsedMs+=Q0;for(let s0 of Z.items){if(!s0.active)continue;if(s0.z>ZJ&&s0.z<=S){let Z0=f(l0,e0,(s0.z-ZJ)/h);s0.passedOutsideGap=Z0<s0.gapBottom||Z0>s0.gapTop}if(!s0.cleared&&s0.z<=p0.z-$.beamClearOffsetZ+0.000000001){s0.cleared=!0;let Z0=s0.passedOutsideGap?$.beamBreachScore:$.beamClearScore;H.score+=Z0,C();let j0={beamId:s0.id,z:s0.z,points:Z0,score:H.score,elapsedMs:H.elapsedMs};H.lastBeamClear=j0,Q.onBeamClear?.(j0)}if(s0.z<p0.z-$.beamDespawnOffsetZ)Z.release(s0)}for(let s0 of W.items){if(!s0.active)continue;if(s0.kind==="drifter"){let Z0=H.elapsedMs/$.drifterPeriodMs*2*Math.PI+s0.id;s0.y=s0.baseY+$.drifterReach*Math.sin(Z0)}if(s0.z<p0.z-$.debrisDespawnOffsetZ)W.release(s0)}if(N=Math.max(0,N-Q0),R(),H.boostActive){H.boostElapsedMs+=Q0;let s0=H.reducedMotion?$.boostReducedDurationMs:$.boostDurationMs;if(H.boostElapsedMs>=s0)H.boostActive=!1}}}}var YO=(J)=>!J.repeat&&(J.key==="ArrowUp"||J.key==="w"||J.key==="W"),WY=YO;var GO=(J)=>!J.repeat&&(J.key===" "||J.key==="f"||J.key==="F"),UY=GO;var XY="button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay, .pauseOverlay, .fireBtn3d",HO="input, textarea, select, [contenteditable='true']",NO=(J)=>P9().then((Q)=>Q?.savePersonalBest(J)).catch((Q)=>console.warn("Cloud sync failed; scores stay on this device.",Q));function xZ(){let J=g0("#startGameBtn"),Q=g0("#overlay"),$=g0("#toggleMusic"),K=g0("#musicLabel"),Z=g0("#toggleSettings"),W=g0("#resetScores"),U=g0("#cScore"),X=g0(".gameContainer"),Y=document.createElement("canvas");Y.className="game3dCanvas",Y.setAttribute("aria-hidden","true"),X.appendChild(Y);let G=document.createElement("div");G.className="countdown3d",G.setAttribute("role","status"),X.appendChild(G);let N=document.createElement("div");N.className="clearStrip3d",N.setAttribute("aria-hidden","true"),X.appendChild(N);let H=document.createElement("span");H.className="scorePop3d",H.setAttribute("aria-hidden","true"),X.appendChild(H);let q=tQ(X,H),O=eQ(X),E=document.createElement("button");E.type="button",E.className="btn btnPrimary fireBtn3d hidden",E.textContent="Fire",(X.parentElement??document.body).appendChild(E);let z=new Audio().canPlayType('audio/ogg; codecs="vorbis"')?"ogg":"mp3",F=new A8(`./dist/assets/audio/bgMusic.${z}`),D=new A8("./dist/assets/audio/hit.mp3"),R=new A8("./dist/assets/audio/fire.wav"),C=new $7,I=null,_=yZ(void 0,{onBeamClear:(h)=>{I?.queueBeamClear(h)},onDebrisDestroyed:(h)=>{I?.queueDebrisDestroyed(h)}});I=SZ(Y,X,_);let k=FZ(I.scene),V=(localStorage.getItem(hZ)||"false")==="true",B,w=(h,W0=h)=>{if(!V||!B)return;let H0=B.createOscillator(),X0=B.createGain(),O0=B.currentTime;H0.type="triangle",H0.frequency.setValueAtTime(h,O0),H0.frequency.exponentialRampToValueAtTime(W0,O0+0.12),X0.gain.setValueAtTime(0,O0),X0.gain.linearRampToValueAtTime(0.22,O0+0.005),X0.gain.exponentialRampToValueAtTime(0.001,O0+0.14),H0.connect(X0).connect(B.destination),H0.start(O0),H0.stop(O0+0.14)},v=()=>{$.setAttribute("aria-pressed",`${V}`),K.textContent=V?"Music on":"Music off"},j=()=>{if(V=!V,v(),V)p();else F.stop(),D.stop(),R.stop();localStorage.setItem(hZ,V.toString())},p=()=>{if(V){if(F.loopOn(),F.play(),window.AudioContext){if(B??=new AudioContext,B.state!=="running")B.resume().catch(console.warn)}}},f=()=>Z.getAttribute("aria-expanded")==="true",b=()=>!Q.classList.contains("hidden")||f()||y.isPaused(),d=()=>{E.classList.toggle("hidden",b()||_.getState().phase!=="playing")},a,y=J$({simulation:_,isSettingsOpen:f,isMusicOn:()=>V,pauseAudio:()=>{F.stop()},resumeAudio:p,resetFrameClock:()=>{I.resetClock()},onPauseChange:(h)=>{if(q.setPaused(h),O.setPaused(h),h)a.show();else a.hide();d()}});a=Q$(X.parentElement??document.body,()=>{y.resume()});let t=()=>{if(!_.boost())return!1;return w(260,800),!0},c=()=>{if(b()||!_.fire())return!1;if(V)R.sound.currentTime=0,R.play();return!0},r=()=>{U.textContent="0",q.clear(),O.clear(),k.clear(),X.classList.remove("isSwallowed","isCrashing","isSwallowing"),_.start(3),y.reset(),Q.classList.add("hidden"),J.blur(),d(),p()},M0=()=>{_.skipDeath(!0),Q.classList.add("isGameOver"),Q.classList.remove("hidden"),d(),hQ(g0(".screen")),J.focus(),uQ().catch((h)=>console.warn("Sign-in hint unavailable.",h))},G0=(h)=>{if(q.clear(),O.clear(),d(),V)F.stop(),D.play();let W0=_.getState().score;yQ(X,h,()=>{try{dQ(C,W0)}catch(X0){console.warn("Could not persist score locally.",X0)}z6(NO(W0))},M0)},i=(h)=>{if(h.key==="Escape"&&f()){K7(),d();return}if(y.isPaused()){if(h.key==="Escape"&&!h.repeat)h.preventDefault(),y.resume();return}if(b())return;if(h.target instanceof Element&&h.target.closest(HO))return;if(h.key===" ")h.preventDefault();if(UY(h)){if(c()&&h.key!==" ")h.preventDefault();return}if(WY(h)&&t())h.preventDefault()},$0=()=>{if(document.hidden)N0()},N0=()=>{if(!y.pause())F.stop()},A0=(h)=>{if(b())return;if(h.target instanceof Element&&h.target.closest(XY))return;h.preventDefault()},E0=(h)=>{if(b())return;if(h.target instanceof Element&&h.target.closest(XY))return;if(h.pointerType==="mouse"&&h.button===2){h.preventDefault(),c();return}if(h.pointerType==="mouse"&&h.button!==0)return;t()},x=(h)=>{h.stopPropagation(),h.preventDefault(),c()},Q0=(h)=>{if(h.stopPropagation(),h.detail===0)c()};I.setOnDeath(G0),I.setOnBeamClear((h,W0)=>{U.textContent=`${h.score}`,H.textContent=`+${h.points}`,q.trigger(W0.x,W0.y,_.getState().reducedMotion)}),I.setOnDebrisDestroyed((h,W0)=>{U.textContent=`${h.score}`,O.trigger(W0.x,W0.y,_.getState().reducedMotion,h.points)}),I.setDebrisHitFlashHandler(k.trigger),I.registerUpdater((h,W0)=>{let H0=h.countdownMs>0?String(Math.ceil(h.countdownMs/1000)):"";if(G.textContent!==H0)G.textContent=H0,w(H0?440:880),d();k.update(W0*1000)}),v(),C.updateLeaderboard(),J.addEventListener("click",r),$.addEventListener("click",j),W.addEventListener("click",()=>{C.resetLeaderBoard()}),Z.addEventListener("click",()=>{K7(),d()}),E.addEventListener("pointerdown",x),E.addEventListener("click",Q0),X.addEventListener("contextmenu",A0),document.addEventListener("keydown",i),document.addEventListener("pointerdown",E0),document.addEventListener("visibilitychange",$0),window.addEventListener("blur",N0),I.start(),aQ().catch((h)=>console.warn("Sign-in unavailable.",h))}document.addEventListener("DOMContentLoaded",()=>{xZ()});
