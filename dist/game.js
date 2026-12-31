import{a as I5,b as pY,c as aQ,d as rZ,e as dQ,i as qU,k as HU,l as J$,m as NU}from"./chunks/app-ewg6qwz0.js";var bY={crash:600,eventHorizon:280};function mQ(J,Q,$,K){let Z=Q==="crash"?"isCrashing":"isSwallowing",U=()=>{clearTimeout(G),clearTimeout(Y),document.removeEventListener("keydown",X),J.classList.remove(Z),J.classList.add("isSwallowed"),K()},X=(H)=>{if(H.key==="Escape")U()},W=matchMedia("(prefers-reduced-motion: reduce)").matches,Y=setTimeout(U,W?190:bY[Q]),G=setTimeout(()=>document.addEventListener("keydown",X),190);J.classList.add(Z),$()}var yY=(J)=>[" ","ArrowUp","w","W","f","F","Enter"].includes(J.key),E6,$7,hY=(J)=>{if("key"in J&&!yY(J))return;if(J.type.endsWith("down")&&!J.repeat)$7=J.timeStamp-E6<400;E6=J.timeStamp},xY=(J)=>{if(!$7||J.timeStamp-E6>=400)return;E6=J.timeStamp,J.stopImmediatePropagation()},gY=(J)=>{if($7)J.preventDefault()};function uQ(J){E6=performance.now(),$7=!0;for(let Q of["keydown","keyup","pointerdown","pointerup"])document.addEventListener(Q,hY,!0);J.addEventListener("mousedown",gY),J.addEventListener("click",xY,!0)}var P8={apiKey:"AIzaSyBabmYyDxfj308dAPS9x39u9TltKPzrW4w",authDomain:"space-runner-6017e.firebaseapp.com",projectId:"space-runner-6017e",appId:"1:956634800492:web:306c106b52446438f1d349",appCheckSiteKey:""};var lQ;function j9(J=P8){return lQ??=J.projectId?import("./chunks/connect-cloud-7vksee8s.js").then((Q)=>Q.default(J)).catch((Q)=>{throw lQ=void 0,Q}):Promise.resolve(null),lQ}function cQ(){if(localStorage.getItem(dQ))return!1;return localStorage.setItem(dQ,"true"),!0}var f0=(J)=>{let Q=document.querySelectorAll(J);if(!Q)throw Error(`Element with selector '${J}' is not found`);return Q.length===1?Q[0]:Q},GU=(J)=>{let Q=new Date(J);return Number.isNaN(Q.getTime())?"A few days ago!":Q.toLocaleDateString()},nQ=(J)=>{return J.sort((Q,$)=>{let K=Object.values(Q)[0];return Object.values($)[0]-K})};async function sQ(J=j9){let Q=await J(),$=Q?.auth.currentUser?.isAnonymous===!1;if(!Q||$||f0("#overlay").classList.contains("hidden"))return;if(cQ())f0("#signInHint").classList.remove("hidden")}function iQ(J,Q){let $=f0("#bestLine"),K=f0("#startGameBtn"),Z=J>Q;f0("#startInfo").classList.add("hidden"),f0("#gameOverInfo").classList.remove("hidden"),f0("#lastScore").textContent=`${J}`,$.classList.toggle("isNewBest",Z),$.textContent=Z?"New Best":`Best ${Q}`,K.textContent="Play Again",K.setAttribute("aria-describedby","gameOverInfo")}function oQ(J,Q){iQ(Q,J.best),J.save(Q)}class K7{topScores;lowestScore;constructor(){this.topScores=[],this.lowestScore=0}get best(){return this.topScores.length?Object.values(this.topScores[0])[0]:0}updateLeaderboard(){let J=f0("#tScore"),Q=f0("#leaderboard"),$=this.topScores?.length?this.topScores:HU();if($.length){this.topScores=nQ($),this.lowestScore=Object.values(this.topScores[this.topScores.length-1])[0];let K=this.topScores.reduce((Z,U)=>{let X=Number(Object.keys(U)[0]),W=Object.values(U)[0],Y=GU(X);return Z=`${Z}<li class="lbScore"><span>${W}</span><span class="lbDate">${Y}</span></li>`,Z},"");Q.innerHTML=K}else Q.innerHTML="",this.lowestScore=0;J.textContent=`${this.best}`}resetLeaderBoard(){localStorage.removeItem(aQ),this.topScores=[],setTimeout(()=>{this.updateLeaderboard()},100)}save(J){if(NU.keep(J),!Number.isNaN(J)&&(this.topScores.length<5||J>this.lowestScore&&this.lowestScore!==0)&&J!==0){let Q={[`${Date.now()}`]:J};this.topScores.push(Q);let $=nQ(this.topScores);this.topScores=$.slice(0,5),localStorage.setItem(aQ,JSON.stringify(this.topScores)),this.updateLeaderboard()}}}var rQ=0,mY=async()=>(await j9()).fetchLeaderboard();async function z6(J,Q=P8.projectId?mY:null,$=8000){if(!Q)return;let K=++rQ,Z=f0("#globalScores"),U=f0("#globalStatus");f0("#globalBoard").classList.remove("hidden"),f0("#boards").tabIndex=0,Z.replaceChildren(),U.textContent="Loading...";try{let X=await qU(J.catch(()=>{}).then(Q),$);if(K!==rQ)return;Z.replaceChildren(...X.map(({score:W})=>{let Y=document.createElement("li");return Y.textContent=`${W}`,Y})),U.textContent=X.length?"":"No global scores yet."}catch(X){if(K!==rQ)return;console.warn("Global Leaderboard unavailable.",X),U.textContent="Global scores unavailable."}}var uY={"auth/wrong-password":"Wrong password. Nothing was deleted.","auth/invalid-credential":"Wrong password. Nothing was deleted.","auth/user-mismatch":"That is a different Google account. Nothing was deleted.","auth/popup-closed-by-user":"Cancelled. Nothing was deleted.","auth/cancelled-popup-request":"Cancelled. Nothing was deleted.","auth/popup-blocked":"Allow popups for this site and try again. Nothing was deleted.","auth/too-many-requests":"Too many tries. Wait a while. Nothing was deleted.","auth/network-request-failed":"No connection. Nothing was deleted.","cloud/account-kept":"Your data is deleted, your account is not. Delete again to finish.","cloud/timeout":"The cloud is not answering. Delete again to make sure."};function tQ(J){let Q=J?.code??"";return uY[Q]??"Deletion failed. Try again later."}var lY={"auth/wrong-password":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/invalid-credential":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/user-not-found":"Wrong email or password. New Players need 8 characters. Used Google before? Use it.","auth/email-already-in-use":"That email already has a Player. Use the sign-in method you used before.","auth/credential-already-in-use":"That email already has a Player. Use the sign-in method you used before.","auth/account-exists-with-different-credential":"That email already has a Player. Use the sign-in method you used before.","auth/popup-closed-by-user":"Sign-in cancelled.","auth/cancelled-popup-request":"Sign-in cancelled.","auth/popup-blocked":"Popup blocked. Allow popups for this site and try again.","auth/invalid-email":"That email address is not valid.","auth/weak-password":"Password needs at least 8 characters.","auth/password-does-not-meet-requirements":"Password is too weak.","auth/network-request-failed":"No connection. Try again when online.","cloud/timeout":"The cloud is not answering. Try again later."};function eQ(J){let Q=J?.code??"";return`${lY[Q]??"Sign-in failed. Try again later."} Your Scores are still on this device.`}async function Q$(J=P8.projectId?j9:null){if(!J)return;let Q=f0("#profileChip"),$=f0("#profileBest"),K=f0("#signInOptions"),Z=f0("#profileStatus"),U=f0("#googleSignIn"),X=f0("#emailSignIn"),W=f0("#signInEmail"),Y=f0("#signInPassword"),G=f0("#emailSubmit"),H=f0("#signInHint"),q=f0("#toggleSettings"),N=f0("#forgotPassword"),D=f0("#playerOptions"),F=f0("#verifyEmail"),z=f0("#checkVerified"),O=f0("#resendVerification"),V=f0("#signOut"),M=f0("#deleteAccount"),k=f0("#deleteForm"),I=f0("#deletePasswordField"),C=f0("#deletePassword"),A=f0("#confirmDelete"),E=f0("#cancelDelete"),B=[U,G,N,z,O,V,M,A],_,S,T=!1,p=!1,y=0,h=(Y0)=>{if(!Y0)return p?"Guest, offline":"Guest, connecting...";if(Y0.isAnonymous)return"Guest";return`Player: ${Y0.email??Y0.providerData[0]?.email??"signed in"}`},n=()=>{k.classList.add("hidden"),M.classList.remove("hidden"),k.reset()},o=()=>{let Y0=_?.auth.currentUser,i=Y0?.isAnonymous===!1;Q.textContent=h(Y0),$.textContent=i?`Personal Best: ${S??"-"}`:"",K.classList.toggle("hidden",i),D.classList.toggle("hidden",!i),F.classList.toggle("hidden",!i||Y0.emailVerified);for(let f of B)f.disabled=T||!Y0;if(i)H.classList.add("hidden");else n()},x=async(Y0="")=>{if(T)return!1;let i=++y;p=!1,o();let f=!1;try{if(!_){let r=await J();if(!_)_=r,_.watchUser(o)}let v=await _.savePersonalBest(0);if(i!==y)return!1;S=v,Z.textContent=Y0,f=!0}catch(v){if(i!==y)return!1;console.warn("Cloud sync failed; scores stay on this device.",v),p=!0;let r=v.code==="permission-denied"&&_?.auth.currentUser?.isAnonymous===!1;Z.textContent=r?"The cloud refused to save. If you were deleting this account, press Delete account.":"Cannot reach the cloud. Reopen Settings to try again."}return o(),f},Q0=()=>{if(!f0("#globalBoard").classList.contains("hidden"))z6(Promise.resolve())},d=async(Y0,i,f,v)=>{T=!0,y++,p=!1,Z.textContent=i;let r="",W0=!1;try{let e=f();o(),r=await e,W0=!0}catch(e){console.warn("Account action did not complete.",e),r=v(e)}if(T=!1,Z.textContent=r,o(),!W0)Y0.focus();return Z.scrollIntoView({block:"nearest"}),W0},J0=async(Y0,i)=>{if(S=void 0,await d(Y0,"Signing in...",async()=>{return S=await i(),X.reset(),_.auth.currentUser?.emailVerified?"Signed in.":"Signed in. Verify your email to make your Score public."},(f)=>_?.auth.currentUser?.isAnonymous===!1?"Signed in. Your Personal Best will sync after your next Run.":eQ(f)),_?.auth.currentUser?.isAnonymous===!1)Q0()},M0=async(Y0,i,f,v,r)=>{if(!await d(Y0,i,async()=>{return await f(),S=void 0,X.reset(),v},r))return;Q0(),await x(v)};U.addEventListener("click",()=>{J0(U,()=>_.upgradeWithGoogle(J$()))}),X.addEventListener("submit",(Y0)=>{Y0.preventDefault(),J0(G,()=>_.upgradeWithEmail(W.value,Y.value,J$()))}),N.addEventListener("click",()=>{if(!W.reportValidity())return;d(N,"Sending...",async()=>{return await _.requestPasswordReset(W.value),"If that email has a password account, a reset link is on its way."},()=>"Could not send the reset email. Try again later.")}),O.addEventListener("click",()=>{d(O,"Sending...",async()=>{return await _.resendVerification(),"Verification email sent. Check your inbox."},()=>"Could not send the email. Wait a while and try again.")}),z.addEventListener("click",async()=>{if(Z.textContent="Checking...",!await x())return;if(!_.auth.currentUser?.emailVerified){Z.textContent="Not verified yet. Open the link in the email, then check again.";return}Z.textContent="Email verified. Your best Score is public from now on.",Q0()}),V.addEventListener("click",()=>{M0(V,"Signing out...",()=>_.signOutPlayer(),"Signed out. You are a Guest now.",()=>"Could not sign out. Try again.")}),M.addEventListener("click",()=>{let Y0=_.auth.currentUser.providerData.some((i)=>i.providerId==="password");I.classList.toggle("hidden",!Y0),C.required=Y0,M.classList.add("hidden"),k.classList.remove("hidden"),(Y0?C:A).focus()}),E.addEventListener("click",()=>{n(),M.focus()}),k.addEventListener("submit",(Y0)=>{Y0.preventDefault(),M0(A,"Deleting...",()=>_.deletePlayer(C.value),"Your account and data are deleted. You are a Guest now.",tQ)}),q.addEventListener("click",()=>{if(q.getAttribute("aria-expanded")!=="true")x()},{capture:!0}),window.addEventListener("online",()=>x()),f0("#openSignIn").addEventListener("click",(Y0)=>{if(Y0.stopPropagation(),H.classList.add("hidden"),q.getAttribute("aria-expanded")!=="true")q.click();U.focus()});for(let Y0 of["#dismissSignInHint","#startGameBtn"])f0(Y0).addEventListener("click",()=>H.classList.add("hidden"));f0("#profile").classList.remove("hidden"),await x()}class T8{sound;constructor(J){let Q=document.createElement("audio");Q.src=J,Q.setAttribute("preload","auto"),this.sound=Q,document.body.appendChild(this.sound)}play(){this.sound.play()}stop(){this.sound.pause()}loopOn(){this.sound.loop=!0}}var dY=120,DU;function Z7(){let J=f0("#settingsModal"),Q=f0("#toggleSettings"),$=Q.getAttribute("aria-expanded")!=="true";if(clearTimeout(DU),J.classList.toggle("isClosing",!$),Q.setAttribute("aria-expanded",`${$}`),$)J.classList.remove("hidden"),J.focus();else Q.focus(),DU=setTimeout(()=>{J.classList.add("hidden"),J.classList.remove("isClosing")},dY)}function U7(J,Q){J.classList.remove(Q),J.offsetWidth,J.classList.add(Q)}var OU=120,$$=480;function K$(J,Q){let $=null,K=0,Z=0,U=null,X=0,W=0,Y=null,G=!1,H=(z)=>{K=z,Z=Date.now(),$=setTimeout(()=>{J.classList.remove("isCleared3d"),$=null,K=0},z)},q=(z)=>{X=z,W=Date.now(),U=setTimeout(()=>{Y?.cancel(),Y=null,U=null,X=0},z)},N=()=>{if($!==null)clearTimeout($),$=null;if(U!==null)clearTimeout(U),U=null;K=0,X=0,J.classList.remove("isCleared3d"),Y?.cancel(),Y=null};return{trigger:(z,O,V)=>{N();let M=Math.round(z),k=Math.round(O);if(!V)if(G)K=OU;else U7(J,"isCleared3d"),H(OU);if(typeof Q.animate==="function"){let I=V?[{transform:`translate(${M}px, ${k}px)`,opacity:1},{transform:`translate(${M}px, ${k}px)`,opacity:1}]:[{transform:`translate(${M}px, ${k}px)`,opacity:1,offset:0},{transform:`translate(${M}px, ${k-16}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${M}px, ${k-24}px)`,opacity:0,offset:1}];if(Y=Q.animate(I,{duration:$$,easing:V?"steps(1)":"steps(8)",fill:"none"}),G)Y.pause?.(),X=$$;else q($$)}},setPaused:(z)=>{if(G===z)return;if(G=z,G){if($!==null)clearTimeout($),$=null,K=Math.max(0,K-(Date.now()-Z)),J.classList.remove("isCleared3d");if(U!==null)clearTimeout(U),U=null,X=Math.max(0,X-(Date.now()-W));Y?.pause?.();return}if(K>0)U7(J,"isCleared3d"),H(K);if(X>0&&Y)Y.play?.(),q(X)},clear:N}}function Z$(J,Q=6){let $=Array.from({length:Math.max(1,Q)},()=>{let D=document.createElement("span");return D.className="scorePop3d scorePopDebris3d",D.setAttribute("aria-hidden","true"),D.textContent="+5",J.appendChild(D),{el:D,delayTimer:null,endTimer:null,remainingMs:0,startedAt:0,pending:null,animation:null}}),K=0,Z=!1,U=(D)=>{if(D.delayTimer!==null)clearTimeout(D.delayTimer),D.delayTimer=null;if(D.endTimer!==null)clearTimeout(D.endTimer),D.endTimer=null;D.remainingMs=0,D.pending=null,D.animation?.cancel(),D.animation=null},X=(D,F)=>{D.remainingMs=F,D.startedAt=Date.now(),D.endTimer=setTimeout(()=>{D.animation?.cancel(),D.animation=null,D.endTimer=null,D.remainingMs=0},F)},W=(D)=>{let F=D.pending;if(D.pending=null,!F||typeof D.el.animate!=="function"){D.remainingMs=0;return}let{x:z,y:O,reducedMotion:V}=F,M=V?[{transform:`translate(${z}px, ${O}px)`,opacity:1},{transform:`translate(${z}px, ${O}px)`,opacity:1}]:[{transform:`translate(${z}px, ${O}px)`,opacity:1,offset:0},{transform:`translate(${z}px, ${O-11}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${z}px, ${O-16}px)`,opacity:0,offset:1}];D.animation=D.el.animate(M,{duration:400,easing:V?"steps(1)":"steps(8)",fill:"none"}),X(D,400)},Y=(D,F)=>{D.remainingMs=F,D.startedAt=Date.now(),D.delayTimer=setTimeout(()=>{D.delayTimer=null,W(D)},F)},G=()=>{for(let D of $)U(D)};return{trigger:(D,F,z)=>{let O=$[K];if(K=(K+1)%$.length,U(O),O.pending={x:Math.round(D),y:Math.round(F),reducedMotion:z},Z){O.remainingMs=70;return}Y(O,70)},setPaused:(D)=>{if(Z===D)return;Z=D;for(let F of $){if(Z){if(F.delayTimer!==null)clearTimeout(F.delayTimer),F.delayTimer=null,F.remainingMs=Math.max(0,F.remainingMs-(Date.now()-F.startedAt));if(F.endTimer!==null)clearTimeout(F.endTimer),F.endTimer=null,F.remainingMs=Math.max(0,F.remainingMs-(Date.now()-F.startedAt));F.animation?.pause?.();continue}if(F.pending&&F.remainingMs>0)Y(F,F.remainingMs);else if(F.animation&&F.remainingMs>0)F.animation.play?.(),X(F,F.remainingMs)}},clear:G,dispose:()=>{G();for(let D of $)D.el.remove()}}}function U$(J){let{simulation:Q,isSettingsOpen:$,isMusicOn:K,pauseAudio:Z,resumeAudio:U,resetFrameClock:X,onPauseChange:W}=J;return{isPaused:()=>Q.isPaused(),pause:()=>{if($()||!Q.setPaused(!0))return!1;return Z(),W?.(!0),!0},resume:()=>{if(!Q.setPaused(!1))return!1;if(X(),Q.getState().phase==="playing"&&K())U();return W?.(!1),!0},reset:()=>{let q=Q.setPaused(!1);if(X(),q)W?.(!1)}}}function X$(J,Q){let $=document.createElement("section");$.className="pauseOverlay hidden",$.setAttribute("role","dialog"),$.setAttribute("aria-modal","true"),$.setAttribute("aria-label","Game paused");let K=document.createElement("div");K.className="pauseCard";let Z=document.createElement("h2");Z.className="pauseTitle",Z.textContent="Paused";let U=document.createElement("button");U.type="button",U.className="btn btnPrimary pauseResumeBtn",U.textContent="Resume",K.append(Z,U),$.appendChild(K),J.appendChild($),U.addEventListener("click",Q);let X=(W)=>{if($.classList.contains("hidden")||W.key!=="Tab")return;W.preventDefault(),U.focus({preventScroll:!0})};return{show:()=>{$.classList.remove("hidden"),document.addEventListener("keydown",X),U.focus({preventScroll:!0})},hide:()=>{document.removeEventListener("keydown",X),U.blur(),$.classList.add("hidden")},dispose:()=>{document.removeEventListener("keydown",X),U.removeEventListener("click",Q),$.remove()}}}var X7=Math.PI*2,tJ=(J,Q=0,$=1)=>J<Q?Q:J>$?$:J;var FU={linear:(J)=>J,inQuad:(J)=>J*J,outQuad:(J)=>1-(1-J)*(1-J),inOutQuad:(J)=>J<0.5?2*J*J:1-Math.pow(-2*J+2,2)/2,inCubic:(J)=>J*J*J,outCubic:(J)=>1-Math.pow(1-J,3),inOutCubic:(J)=>J<0.5?4*J*J*J:1-Math.pow(-2*J+2,3)/2,inQuart:(J)=>J*J*J*J,outQuart:(J)=>1-Math.pow(1-J,4),inExpo:(J)=>J<=0?0:Math.pow(2,10*J-10),outExpo:(J)=>J>=1?1:1-Math.pow(2,-10*J),inSine:(J)=>1-Math.cos(J*Math.PI/2),outSine:(J)=>Math.sin(J*Math.PI/2),inOutSine:(J)=>-(Math.cos(Math.PI*J)-1)/2,inBack:(J,Q=1.70158)=>J<=0?0:J>=1?1:(Q+1)*J*J*J-Q*J*J,outBack:(J,Q=1.70158)=>J<=0?0:J>=1?1:1+(Q+1)*Math.pow(J-1,3)+Q*Math.pow(J-1,2),outElastic:(J)=>J<=0?0:J>=1?1:Math.pow(2,-10*J)*Math.sin((J*10-0.75)*(2*Math.PI/3))+1,outBounce:(J)=>{if(J<0.36363636363636365)return 7.5625*J*J;if(J<0.7272727272727273)return 7.5625*(J-=0.5454545454545454)*J+0.75;if(J<0.9090909090909091)return 7.5625*(J-=0.8181818181818182)*J+0.9375;return 7.5625*(J-=0.9545454545454546)*J+0.984375}};class R6{constructor(J=1){this.s=J>>>0||1}next(){let J=this.s=this.s+1831565813>>>0;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}range(J,Q){return J+(Q-J)*this.next()}int(J,Q){return Math.floor(this.range(J,Q+1))}chance(J){return this.next()<J}sign(){return this.next()<0.5?-1:1}pick(J){return J[Math.floor(this.next()*J.length)]}gauss(){return(this.next()+this.next()+this.next()+this.next()-2)*1.732}}var W7=(J,Q,$)=>-16777216|($&255)<<16|(Q&255)<<8|J&255,S8=(J)=>J&255,j8=(J)=>J>>>8&255,v8=(J)=>J>>>16&255;function JJ(J){if(typeof J==="number")return J;let Q=J.replace("#","");if(Q.length===3)Q=Q[0]+Q[0]+Q[1]+Q[1]+Q[2]+Q[2];let $=parseInt(Q.slice(0,6),16);return W7($>>16&255,$>>8&255,$&255)}var VU=(J)=>"#"+[S8(J),j8(J),v8(J)].map((Q)=>Q.toString(16).padStart(2,"0")).join("");function f8(J,Q,$){return $=tJ($),W7(S8(J)+(S8(Q)-S8(J))*$,j8(J)+(j8(Q)-j8(J))*$,v8(J)+(v8(Q)-v8(J))*$)}var EU=(J)=>(0.299*S8(J)+0.587*j8(J)+0.114*v8(J))/255,cY=(J)=>J.map(JJ);function Y7(J,Q){if(J=J.map(JJ),J.length===Q)return J;return Array.from({length:Q},($,K)=>J[Math.round(K*(J.length-1)/Math.max(1,Q-1))])}var nY={fire:["#1f0b10","#4a1118","#8c1d1c","#cc3a1a","#f2701f","#ffae35","#ffe27a","#fff8d6"],ember:["#1a0a0e","#3d1012","#701a14","#a8301a","#e0561e","#ff8a2a","#ffc46a"],lava:["#14060a","#380a10","#6e1210","#ac2410","#e8501a","#ff8c2a","#ffd25a"],smoke:["#0e0c12","#1d1a22","#2e2a35","#433e4b","#5c5664","#7b7484","#a39cab"],dust:["#1c1610","#33281c","#4f3f2c","#6e5a40","#927a58","#b89f78","#dcc8a2"],ice:["#0c1430","#162c5c","#1f4f94","#2f7fcc","#58b4ec","#9bdcff","#d8f4ff","#ffffff"],water:["#081830","#0e2e5a","#14508c","#1c76bc","#36a2e0","#78ccf4","#c4ecff","#ffffff"],electric:["#0a0f2e","#172a78","#2550d0","#3f8cff","#7cc8ff","#c8f0ff","#ffffff"],volt:["#24160a","#5e3a0c","#a8680f","#e8a218","#ffd23c","#fff08a","#ffffff"],poison:["#0d1a0c","#173a14","#265e18","#3f8a1e","#6cb82a","#a8e04a","#e0ff8a"],holy:["#2a1c08","#5a3e10","#9a6c18","#d8a428","#ffd84a","#fff09a","#fffbe6","#ffffff"],heal:["#08201a","#0f3f2c","#17663e","#24924e","#3ec466","#7ee88a","#c8ffc4","#ffffff"],arcane:["#140a26","#2b1252","#481c88","#6b2cc0","#9a48ec","#c684ff","#ecc8ff","#ffffff"],shadow:["#050308","#0f0a18","#1c1230","#2c1a4a","#432468","#5e3290","#8048b8","#a970e0"],blood:["#14040a","#3a0a14","#6a101c","#a01824","#d42a30","#ff5a50","#ff9a8a"],earth:["#140e0a","#2a1e14","#47321e","#69492a","#8e6638","#b88a52","#dcb47c"],stone:["#0e0e12","#1c1c24","#2c2c38","#42424f","#5c5c6b","#7d7d8c","#a4a4b2","#d0d0da"],gold:["#1e1206","#4a2c08","#86520c","#c48412","#f0b424","#ffe066","#fff6c4","#ffffff"],leaf:["#0c1a0e","#163418","#225224","#357530","#4f9a3a","#7cc048","#b4e070","#e4ffb0"],wood:["#160c06","#2e1a0c","#4a2c14","#6a421e","#8e5c2c","#b47c40","#d8a464"],metal:["#0c0e14","#1c2230","#2e3648","#4a5468","#6e7a90","#9aa6ba","#d0d8e6","#ffffff"],bone:["#1a1814","#3a352c","#5e5648","#8a806c","#b8ad96","#e4dcc8","#fffaf0"],neon:["#1a0516","#3d0a33","#701560","#b0228f","#f53cd1","#ff86e6","#ffd2f6","#ffffff"],cyber:["#041418","#08303a","#0c5260","#108088","#18b4b0","#4ce8d8","#b4fff0","#ffffff"],matrix:["#020a04","#05200c","#0a3c16","#106624","#1a9a34","#3cd650","#a4ffa8","#e8ffe8"],candy:["#ff4a5a","#ff9a2a","#ffe03c","#5ad84a","#3cc8ff","#7a6cff","#f53cd1"],night:["#07060d","#0c0a18","#131026","#1b1734","#241f44","#2f2956"]},bO=Object.fromEntries(Object.entries(nY).map(([J,Q])=>[J,cY(Q)])),v9=JJ("#ffffff"),yO=JJ("#000000"),hO=JJ("#0b0a10"),xO=JJ("#f53cd1");var sY={A:".#.|#.#|###|#.#|#.#",B:"##.|#.#|##.|#.#|##.",C:".##|#..|#..|#..|.##",D:"##.|#.#|#.#|#.#|##.",E:"###|#..|##.|#..|###",F:"###|#..|##.|#..|#..",G:".##|#..|#.#|#.#|.##",H:"#.#|#.#|###|#.#|#.#",I:"###|.#.|.#.|.#.|###",J:"..#|..#|..#|#.#|.#.",K:"#.#|#.#|##.|#.#|#.#",L:"#..|#..|#..|#..|###",M:"#.#|###|###|#.#|#.#",N:"##.|#.#|#.#|#.#|#.#",O:".#.|#.#|#.#|#.#|.#.",P:"##.|#.#|##.|#..|#..",Q:".#.|#.#|#.#|##.|.##",R:"##.|#.#|##.|#.#|#.#",S:".##|#..|.#.|..#|##.",T:"###|.#.|.#.|.#.|.#.",U:"#.#|#.#|#.#|#.#|###",V:"#.#|#.#|#.#|#.#|.#.",W:"#.#|#.#|###|###|#.#",X:"#.#|#.#|.#.|#.#|#.#",Y:"#.#|#.#|.#.|.#.|.#.",Z:"###|..#|.#.|#..|###",0:"###|#.#|#.#|#.#|###",1:".#.|##.|.#.|.#.|###",2:"##.|..#|.#.|#..|###",3:"##.|..#|.#.|..#|##.",4:"#.#|#.#|###|..#|..#",5:"###|#..|##.|..#|##.",6:".##|#..|###|#.#|###",7:"###|..#|.#.|.#.|.#.",8:"###|#.#|###|#.#|###",9:"###|#.#|###|..#|##.","+":"...|.#.|###|.#.|...","-":"...|...|###|...|...","!":"#|#|#|.|#","?":"##.|..#|.#.|...|.#.",".":".|.|.|.|#",",":"..|..|..|.#|#.",":":".|#|.|#|.","/":"..#|..#|.#.|#..|#..","%":"#.#|..#|.#.|#..|#.#",x:"...|#.#|.#.|#.#|...","*":"#.#|.#.|#.#|...|...","'":"#|#|.|.|.","(":".#|#.|#.|#.|.#",")":"#.|.#|.#|.#|#.","<":"..#|.#.|#..|.#.|..#",">":"#..|.#.|..#|.#.|#..","=":"...|###|...|###|...",_:"...|...|...|...|###","#":"#.#|###|#.#|###|#.#"},iY={A:".###.|#...#|#...#|#####|#...#|#...#|#...#",B:"####.|#...#|#...#|####.|#...#|#...#|####.",C:".###.|#...#|#....|#....|#....|#...#|.###.",D:"####.|#...#|#...#|#...#|#...#|#...#|####.",E:"#####|#....|#....|####.|#....|#....|#####",F:"#####|#....|#....|####.|#....|#....|#....",G:".###.|#...#|#....|#.###|#...#|#...#|.####",H:"#...#|#...#|#...#|#####|#...#|#...#|#...#",I:"###|.#.|.#.|.#.|.#.|.#.|###",J:"..###|...#.|...#.|...#.|...#.|#..#.|.##..",K:"#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",L:"#....|#....|#....|#....|#....|#....|#####",M:"#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",N:"#...#|#...#|##..#|#.#.#|#..##|#...#|#...#",O:".###.|#...#|#...#|#...#|#...#|#...#|.###.",P:"####.|#...#|#...#|####.|#....|#....|#....",Q:".###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#",R:"####.|#...#|#...#|####.|#.#..|#..#.|#...#",S:".####|#....|#....|.###.|....#|....#|####.",T:"#####|..#..|..#..|..#..|..#..|..#..|..#..",U:"#...#|#...#|#...#|#...#|#...#|#...#|.###.",V:"#...#|#...#|#...#|#...#|#...#|.#.#.|..#..",W:"#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.",X:"#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",Y:"#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",Z:"#####|....#|...#.|..#..|.#...|#....|#####",0:".###.|#...#|#..##|#.#.#|##..#|#...#|.###.",1:".#.|##.|.#.|.#.|.#.|.#.|###",2:".###.|#...#|....#|...#.|..#..|.#...|#####",3:"#####|...#.|..#..|...#.|....#|#...#|.###.",4:"...#.|..##.|.#.#.|#..#.|#####|...#.|...#.",5:"#####|#....|####.|....#|....#|#...#|.###.",6:"..##.|.#...|#....|####.|#...#|#...#|.###.",7:"#####|....#|...#.|..#..|.#...|.#...|.#...",8:".###.|#...#|#...#|.###.|#...#|#...#|.###.",9:".###.|#...#|#...#|.####|....#|...#.|.##..","!":"#|#|#|#|#|.|#","?":".###.|#...#|....#|...#.|..#..|.....|..#..","+":".....|..#..|..#..|#####|..#..|..#..|.....","-":"....|....|....|####|....|....|....",".":".|.|.|.|.|.|#",",":"..|..|..|..|..|.#|#.",":":".|.|#|.|.|#|.","/":"....#|....#|...#.|..#..|.#...|#....|#....","%":"##...|##..#|...#.|..#..|.#...|#..##|...##",x:".....|.....|#...#|.#.#.|..#..|.#.#.|#...#","*":".....|..#..|#.#.#|.###.|#.#.#|..#..|.....","'":"#|#|.|.|.|.|.","<":"...#|..#.|.#..|#...|.#..|..#.|...#",">":"#...|.#..|..#.|...#|..#.|.#..|#...","=":"....|....|####|....|####|....|....","(":"..#|.#.|#..|#..|#..|.#.|..#",")":"#..|.#.|..#|..#|..#|.#.|#..","#":".#.#.|.#.#.|#####|.#.#.|#####|.#.#.|.#.#."};function zU(J,Q){let $={};for(let[K,Z]of Object.entries(J)){let U=Z.split("|");if($[K]={w:U[0].length,rows:U.map((X)=>[...X].map((W)=>W==="#"))},U.length!==Q)throw Error(`glyph ${K} has ${U.length} rows, expected ${Q}`)}return $}var M6={mini:{h:5,space:2,gap:1,glyphs:zU(sY,5)},big:{h:7,space:3,gap:1,glyphs:zU(iY,7)}};function G7(J,Q="mini"){let $=M6[Q],K=0;for(let Z of String(J)){let U=$.glyphs[Z]??$.glyphs[Z.toUpperCase()];K+=(U?U.w:$.space)+$.gap}return Math.max(0,K-$.gap)}function H7(J,Q,$){let K=M6[Q],Z=0;for(let U of String(J)){let X=K.glyphs[U]??K.glyphs[U.toUpperCase()];if(!X){Z+=K.space+K.gap;continue}for(let W=0;W<K.h;W++)for(let Y=0;Y<X.w;Y++)if(X.rows[W][Y])$(Z+Y,W);Z+=X.w+K.gap}}var oY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map((J)=>(J+0.5)/16),aY={c:0,a:1,l:0,k:0},RU=new WeakMap,RJ=(J,...Q)=>typeof J==="function"?J(...Q):J;class N7{constructor(J){this.frame=J,this.reset()}reset(){let J=this.frame;return this.w=J.w,this.h=J.h,this.ox=J.ox|0,this.oy=J.oy|0,this.C=J.color,this.L=J.light,this.tx=0,this.ty=0,this.fx=1,this.cs=1,this.sn=0,this.fade=1,this.lightK=1,this.layer="front",this}place(J,Q,$=!1,K=0){return this.tx=J,this.ty=Q,this.fx=$?-1:1,this.cs=Math.cos(K),this.sn=Math.sin(K),this}toX(J,Q){return this.tx+J*this.fx*this.cs-Q*this.sn}toY(J,Q){return this.ty+J*this.fx*this.sn+Q*this.cs}fromX(J,Q){let $=J-this.tx,K=Q-this.ty;return($*this.cs+K*this.sn)*this.fx}fromY(J,Q){let $=J-this.tx,K=Q-this.ty;return-$*this.sn+K*this.cs}cellX(J,Q){return Math.floor(this.toX(Math.floor(J)+0.5,Math.floor(Q)+0.5))}cellY(J,Q){return Math.floor(this.toY(Math.floor(J)+0.5,Math.floor(Q)+0.5))}put(J,Q,$,K=1){if(!$)return;if(K*=this.fade,K<1&&K<=oY[(Q&3)<<2|J&3])return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;this.C[U*this.w+Z]=$}add(J,Q,$,K=1){if(K*=this.fade*this.lightK,K<=0.004)return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;let X=U*this.w+Z,W=this.L[X],Y=Math.min(255,(W&255)+($&255)*K)|0,G=Math.min(255,(W>>>8&255)+($>>>8&255)*K)|0,H=Math.min(255,(W>>>16&255)+($>>>16&255)*K)|0;this.L[X]=-16777216|H<<16|G<<8|Y}blendPx(J,Q,$,K){if(K*=this.fade,!$||K<=0.004)return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;let X=U*this.w+Z,W=this.C[X],Y=(W>>>24)/255,G=K+Y*(1-K),H=K/G,q=(N)=>($>>>N&255)*H+(W>>>N&255)*(1-H)&255;this.C[X]=(G*255&255)<<24|q(16)<<16|q(8)<<8|q(0)}blend(J,Q,$,K){this.blendPx(this.cellX(J,Q),this.cellY(J,Q),$,K)}disc(J,Q,$,K,Z){if($<0.5)return this.blend(J,Q,RJ(K,0,0),RJ(Z,0,0));this.each(J-$,Q-$,J+$,Q+$,(U,X,W,Y)=>{let G=U-J,H=X-Q,q=G*G+H*H;if(q>$*$)return;let N=Math.sqrt(q)/$,D=Math.atan2(H,G);this.blendPx(W,Y,RJ(K,N,D),RJ(Z,N,D))})}get(J,Q){let $=this.cellX(J,Q)-this.ox,K=this.cellY(J,Q)-this.oy;return $<0||K<0||$>=this.w||K>=this.h?0:this.C[K*this.w+$]}px(J,Q,$){this.put(this.cellX(J,Q),this.cellY(J,Q),$,1)}dot(J,Q,$,K=1){if(K>0)this.put(this.cellX(J,Q),this.cellY(J,Q),$,K)}light(J,Q,$,K=1){this.add(this.cellX(J,Q),this.cellY(J,Q),$,K)}each(J,Q,$,K,Z){let U=1/0,X=-1/0,W=1/0,Y=-1/0;for(let D=0;D<4;D++){let F=D&1?$:J,z=D&2?K:Q,O=this.toX(F,z),V=this.toY(F,z);if(O<U)U=O;if(O>X)X=O;if(V<W)W=V;if(V>Y)Y=V}let G=Math.max(Math.floor(U),this.ox),H=Math.min(Math.ceil(X),this.ox+this.w-1),q=Math.max(Math.floor(W),this.oy),N=Math.min(Math.ceil(Y),this.oy+this.h-1);for(let D=q;D<=N;D++)for(let F=G;F<=H;F++){let z=F+0.5,O=D+0.5;Z(this.fromX(z,O),this.fromY(z,O),F,D)}}shade(J,Q,$,K,Z){let U=aY;this.each(J,Q,$,K,(X,W,Y,G)=>{U.c=0,U.a=1,U.l=0,U.k=0;let H=Z(X,W,U)||U.c;if(H)this.put(Y,G,H,U.a);if(U.k>0)this.add(Y,G,U.l||H,U.k)})}line(J,Q,$,K,Z,U=1){let X=this.cellX(J,Q),W=this.cellY(J,Q),Y=this.cellX($,K),G=this.cellY($,K),H=Math.abs(Y-X),q=-Math.abs(G-W),N=X<Y?1:-1,D=W<G?1:-1,F=Math.max(H,-q)||1,z=typeof Z==="function",O=typeof U==="function",V=H+q,M=0;for(;;){let k=M++/F;if(this.put(X,W,z?Z(k):Z,O?U(k):U),X===Y&&W===G)break;let I=2*V;if(I>=q)V+=q,X+=N;if(I<=H)V+=H,W+=D}}polyline(J,Q,$=1){for(let K=1;K<J.length;K++)this.line(J[K-1][0],J[K-1][1],J[K][0],J[K][1],Q,$)}beam(J,Q,$,K,Z,U,X=1){let W=Z/2,Y=$-J,G=K-Q,H=Y*Y+G*G||0.000000001;this.shade(Math.min(J,$)-W,Math.min(Q,K)-W,Math.max(J,$)+W,Math.max(Q,K)+W,(q,N,D)=>{let F=tJ(((q-J)*Y+(N-Q)*G)/H),z=J+Y*F-q,O=Q+G*F-N,V=z*z+O*O;if(V>W*W)return;let M=Math.sqrt(V)/W;D.c=RJ(U,F,M),D.a=RJ(X,F,M)})}circle(J,Q,$,K,Z=1){if($<0.6)return this.dot(J,Q,RJ(K,0,0),RJ(Z,0,0));this.shade(J-$,Q-$,J+$,Q+$,(U,X,W)=>{let Y=U-J,G=X-Q,H=Y*Y+G*G;if(H>$*$)return;let q=Math.sqrt(H)/$,N=Math.atan2(G,Y);W.c=RJ(K,q,N),W.a=RJ(Z,q,N)})}ellipse(J,Q,$,K,Z,U=1){if($<=0||K<=0)return;this.shade(J-$,Q-K,J+$,Q+K,(X,W,Y)=>{let G=(X-J)/$,H=(W-Q)/K,q=G*G+H*H;if(q>1)return;let N=Math.sqrt(q),D=Math.atan2(H,G);Y.c=RJ(Z,N,D),Y.a=RJ(U,N,D)})}ring(J,Q,$,K,Z,U=1){let X=Math.max(0,$-K);this.shade(J-$,Q-$,J+$,Q+$,(W,Y,G)=>{let H=W-J,q=Y-Q,N=H*H+q*q;if(N>$*$||N<X*X)return;let D=K>0?(Math.sqrt(N)-X)/($-X||1):1,F=Math.atan2(q,H);G.c=RJ(Z,D,F),G.a=RJ(U,D,F)})}arc(J,Q,$,K,Z,U,X,W=1){let Y=U-Z,G=typeof K==="function";this.shade(J-$,Q-$,J+$,Q+$,(H,q,N)=>{let D=H-J,F=q-Q,z=Math.sqrt(D*D+F*F);if(z>$)return;let O=Math.atan2(F,D)-Z;if(O-=Math.floor(O/(Math.PI*2))*Math.PI*2,O>Y)return;let V=O/Y,M=G?K(V):K;if(M<=0||z<$-M)return;let k=(z-($-M))/M;N.c=RJ(X,V,k),N.a=RJ(W,V,k)})}rect(J,Q,$,K,Z,U=1){if(this.sn===0){let X=Math.round(J),W=Math.round(Q),Y=Math.round(J+$),G=Math.round(Q+K);for(let H=W;H<G;H++)for(let q=X;q<Y;q++)this.put(this.cellX(q,H),this.cellY(q,H),Z,U);return}this.shade(J,Q,J+$,Q+K,(X,W,Y)=>{if(X<J||W<Q||X>=J+$||W>=Q+K)return;Y.c=Z,Y.a=U})}poly(J,Q,$=1){let K=1/0,Z=1/0,U=-1/0,X=-1/0;for(let[Y,G]of J){if(Y<K)K=Y;if(Y>U)U=Y;if(G<Z)Z=G;if(G>X)X=G}let W=J.length;this.shade(K,Z,U,X,(Y,G,H)=>{let q=!1;for(let N=0,D=W-1;N<W;D=N++){let[F,z]=J[N],[O,V]=J[D];if(z>G!==V>G&&Y<(O-F)*(G-z)/(V-z)+F)q=!q}if(!q)return;H.c=RJ(Q,Y,G),H.a=RJ($,Y,G)})}tri(J,Q,$,K,Z,U,X,W=1){this.poly([[J,Q],[$,K],[Z,U]],X,W)}glow(J,Q,$,K,Z=0.5){if($<1||Z<=0.004)return;let U=this.toX(J,Q),X=this.toY(J,Q),W=Math.floor(U-$),Y=Math.ceil(U+$),G=Math.floor(X-$),H=Math.ceil(X+$);for(let q=G;q<=H;q++){let N=(q+0.5-X)/$;for(let D=W;D<=Y;D++){let F=(D+0.5-U)/$,z=F*F+N*N;if(z>=1)continue;let O=1-Math.sqrt(z);this.add(D,q,K,O*O*Z)}}}glowLine(J,Q,$,K,Z,U,X=0.5){if(Z<1||X<=0.004)return;let W=this.toX(J,Q),Y=this.toY(J,Q),G=this.toX($,K),H=this.toY($,K),q=G-W,N=H-Y,D=q*q+N*N||0.000000001,F=Math.floor(Math.min(W,G)-Z),z=Math.ceil(Math.max(W,G)+Z),O=Math.floor(Math.min(Y,H)-Z),V=Math.ceil(Math.max(Y,H)+Z);for(let M=O;M<=V;M++)for(let k=F;k<=z;k++){let I=k+0.5,C=M+0.5,A=tJ(((I-W)*q+(C-Y)*N)/D),E=W+q*A-I,B=Y+N*A-C,_=Math.sqrt(E*E+B*B)/Z;if(_>=1)continue;let S=1-_;this.add(k,M,U,S*S*X)}}glowRing(J,Q,$,K,Z,U=0.5){if(K<1||U<=0.004)return;let X=this.toX(J,Q),W=this.toY(J,Q),Y=$+K;for(let G=Math.floor(W-Y);G<=Math.ceil(W+Y);G++)for(let H=Math.floor(X-Y);H<=Math.ceil(X+Y);H++){let q=Math.abs(Math.hypot(H+0.5-X,G+0.5-W)-$)/K;if(q>=1)continue;let N=1-q;this.add(H,G,Z,N*N*U)}}sprite(J,Q,$,K,Z={}){let U=RU.get(J);if(!U)RU.set(J,U=J.map((H)=>[...H]));let X=Z.scale??1,W=Z.a??1,Y=U[0]?.length??0,G={};for(let H=0;H<U.length;H++)for(let q=0;q<U[H].length;q++){let N=U[H][q];if(N==="."||N===" ")continue;let D=Z.tint;if(D===void 0){if(D=G[N],D===void 0)D=G[N]=Q[N]===void 0?0:JJ(Q[N])}if(!D)continue;let F=Z.flip?Y-1-q:q,z=Z.flipY?U.length-1-H:H;if(X===1)this.dot($+F,K+z,D,W);else this.rect($+F*X,K+z*X,X,X,D,W)}}text(J,Q,$,K,Z={}){let U=Z.font??"mini",X=Z.scale??1,W=Z.a??1,Y=G7(J,U)*X,G=Math.round(Z.align==="center"?Q-Y/2:Z.align==="right"?Q-Y:Q),H=Math.round($),q=Z.outline,N=Z.shadow;if(q!==void 0)H7(J,U,(D,F)=>this.rect(G+D*X-1,H+F*X-1,X+2,X+2,q,W));if(N!==void 0)H7(J,U,(D,F)=>this.rect(G+D*X+1,H+F*X+1,X,X,N,W));H7(J,U,(D,F)=>this.rect(G+D*X,H+F*X,X,X,RJ(K,D,F),W))}measure(J,Q={}){let $=Q.scale??1;return[G7(J,Q.font??"mini")*$,M6[Q.font??"mini"].h*$]}mask(J,Q,$,K,Z=1){for(let U=0;U<J.h;U++)for(let X=0;X<J.w;X++)if(J.data[U*J.w+X])this.dot(Q+X,$+U,RJ(K,X,U),RJ(Z,X,U))}outline(J,Q,$,K,Z=1){let U=(X,W)=>X>=0&&W>=0&&X<J.w&&W<J.h&&J.data[W*J.w+X];for(let X=-1;X<=J.h;X++)for(let W=-1;W<=J.w;W++)if(!U(W,X)&&(U(W-1,X)||U(W+1,X)||U(W,X-1)||U(W,X+1)))this.dot(Q+W,$+X,RJ(K,W,X),RJ(Z,W,X))}}var W$=["....kkkkk...","..kkhhhhhk..",".khhhhhhhhk.",".khhhhhhhhhk",".khhssssshhk",".khsessesshk",".khsessesshk","..ksssssssk.","...kkSSSkk..","..kttttttk..",".kttTttTttk.",".ksttTTttsk.",".kstttttttk.","..kbbbbbbk..","..kppkkppk..","..kppk.kppk.","..kppk.kppk.","..koook.kook","..kkkkk.kkkk"],BU={k:"#17121f",h:"#7a4128",s:"#f3c49d",S:"#c98b6c",e:"#17121f",t:"#5f6f94",T:"#46536f",b:"#8a5a32",p:"#38334a",o:"#6a4030",H:"#a35d34",w:"#ffffff",m:"#a3564a",g:"#e8c060",L:"#7f90b6",O:"#8f5a3f",P:"#4b4560",c:"#f53cd1",C:"#ff8fe6",D:"#a31f8a"},b8={k:"#0e0c14",A:"#e4e6ec",B:"#b6b9c3",C:"#868995",D:"#5c5e6a",E:"#6e707c",F:"#4b4d58",G:"#34353f",J:"#2a2b33",m:"#f53cd1"},L6=["...........kkk..........","..........kAABk.........",".........kAAABJk........",".........kABBJJk........",".........kBBBJCDk.......",".........kBCJDDDk.......",".........kkJJJDk........",".......kkkkABBJCkk......","......kAABCJBCCCkDk.....","......kABBCJCCCmDkDk....","......kBBCDDJCDDDkDk....","......kABCDJDDDDDkk.....",".....kAABDkDDDDJkk......",".....kABCDkDDJJGkk......",".....kABCkJJJGGGkk......","....kJJCDkFFFGGGk.......","....kAJJDkJJJGGGk.......","....kJCJJkABBJGGk.......",".....kJCCkBBCDJJJk......",".....kCCCJBBCDJJDk......",".....kCCCDJCCDkJDDk.....","......kCDDJBCDkDDDk.....",".......kDJJJCDkDDDkk....",".......kJBCJCDkDDDkk....",".......kBDJBCDkCDDkk....","........kJJBCDkCDDk.....","........kBBBCDkCCDDk....","........kBBBCDkCCDDk....",".........kBBCDkJDDDk....","........kBJJJJkCJJJk....","........kBBCCDkCCDDk....","........kBBCDDkCDDk.....","........kBBCDkCCDDk.....","........kBCCDkCCDDk.....","........kBCDDkCDDDk.....",".......kJBCJkkkDJkkkk...",".......kAJJAAAAkCCCCCk..","........kkkkkkkkkkkkk..."];function MU(J,Q=1){let $=J.length*Q,K=J[0].length*Q,Z=new Uint8Array(K*$);return J.forEach((U,X)=>[...U].forEach((W,Y)=>{if(W===".")return;for(let G=0;G<Q*Q;G++)Z[(X*Q+(G/Q|0))*K+Y*Q+G%Q]=1})),{w:K,h:$,data:Z}}var rY={1:MU(W$,1),2:MU(L6,1)};function LU(J,Q){let $=J[0].length,K=new Uint32Array($*J.length);return J.forEach((Z,U)=>[...Z].forEach((X,W)=>K[U*$+W]=X==="."?0:JJ(Q[X]))),K}var tY={1:LU(W$,BU),2:LU(L6,b8)};function q7(J=1){J=J===2?2:1;let Q=rY[J],$=-Math.floor(Q.w/2),K=-Q.h;return{mask:Q,pixels:tY[J],x:$,y:K,w:Q.w,h:Q.h,k:J,head:[0,K],chest:[0,J===2?-26:K+11],...J===2?{eyes:[[13,3],[15,3]]}:{}}}function D7(J,Q,$=0,K=0){return{w:J,h:Q,ox:$,oy:K,color:new Uint32Array(J*Q),light:new Uint32Array(J*Q)}}function O7(J){return J.color.fill(0),J.light.fill(0),J}var IU=new WeakMap;function Y$(J){let Q=IU.get(J);if(!Q)IU.set(J,Q=new N7(J));return Q.reset()}var kU=0.3,CU=(J)=>Array.isArray(J)&&J.length>0&&J.every((Q)=>typeof Q==="number"||/^#[0-9a-f]{3,8}$/i.test(Q));function wU(J,Q={}){let $={...J.options??{},...Q};for(let[K,Z]of Object.entries(J.options??{}))if(CU(Z)&&CU(Q[K])&&Q[K].length!==Z.length)$[K]=Y7(Q[K],Z.length).map(VU);if(J.actor&&!$.actor)$.actor=q7(J.actor===2?2:1);return $}function B6(J,Q={}){let $=J.meta??{},K=wU($,Q),Z=J.create?J.create(K):J,U=$.duration??1,X=0,W=1/0;return{meta:$,options:K,get t(){return X},update(Y){if(X+=Y,!Z.update)return;let G=Math.max(1,Math.ceil(Y*120-0.000000001));for(let H=0;H<G;H++)Z.update(Y/G,K)},draw(Y,G){let H=Y$(Y);H.place(K.x??0,K.y??0,!!K.flip,K.angle??0),H.fade=W===1/0?1:tJ(1-(X-W)/kU),H.lightK=K.light??1;let q=$.loop?X%U:Math.min(X,U);if(G!=="front"&&Z.drawBack)H.layer="back",Z.drawBack(H,q,K);if(G!=="back")H.layer="front",Z.draw(H,q,K)},stop(){if(W===1/0)W=X},done(){return X-W>=kU||!$.loop&&X>=U}}}function G$(J,Q,$=null,K=1){let Z=J.w*J.h,U=J.color,X=J.light,W=typeof $==="number";for(let Y=0;Y<Z;Y++){let G=U[Y],H=X[Y]&16777215,q,N,D,F,z=G>>>24;if(z===255)q=G&255,N=G>>>8&255,D=G>>>16&255,F=255;else if($===null)q=G&255,N=G>>>8&255,D=G>>>16&255,F=z;else{let V=W?$:$[Y],M=z/255;q=(G&255)*M+(V&255)*(1-M),N=(G>>>8&255)*M+(V>>>8&255)*(1-M),D=(G>>>16&255)*M+(V>>>16&255)*(1-M),F=255}if(H){let V=(H&255)*K,M=(H>>>8&255)*K,k=(H>>>16&255)*K;if(F<255){let I=F/255,C=q*I+V,A=N*I+M,E=D*I+k,B=Math.min(1,Math.max(I,Math.max(V,M,k)/255));if(B>0)q=Math.min(255,C/B),N=Math.min(255,A/B),D=Math.min(255,E/B),F=B*255}else q=Math.min(255,q+V),N=Math.min(255,N+M),D=Math.min(255,D+k)}let O=Y*4;Q[O]=q,Q[O+1]=N,Q[O+2]=D,Q[O+3]=F}return Q}var q$={};I5(q$,{meta:()=>A6,create:()=>w5,act:()=>k5});var XF=["#fff3a6","#ffe26b","#ff8a2a","#f2561d"].map(JJ),eY=["#ffffff","#fff3a6","#ffe26b","#ffc23d","#ff8a2a","#f2561d","#c9281f","#8a1f17","#4a1712"].map(JJ),J5=["#7b6f72","#5d5660","#433d48","#2b2630","#1a171e"].map(JJ);var F7={SPARK:0,MOTE:1,STREAK:2,FLAKE:3,VAPOUR:4,DUST:5,STAR:6,EMBER:7,SMOKE:8,FIRE:9,BRAND:10,GRIT:11};var WF=new Set([F7.VAPOUR,F7.DUST,F7.SMOKE]);class V7{constructor(){this.list=[]}add(J,Q,$,K,Z,U){this.list.push({x:J,y:Q,r:$,color:JJ(K),k:Z,life:U,max:U})}update(J){for(let Q=this.list.length-1;Q>=0;Q--)if((this.list[Q].life-=J)<=0)this.list.splice(Q,1)}draw(J){for(let Q of this.list){let $=Q.life/Q.max;J.glow(Q.x,Q.y,Q.r*(0.55+0.45*$),Q.color,Q.k*$*$)}}}var qF=JJ("#15131d"),DF=JJ("#0d0b14"),OF=JJ("#221d33"),FF=JJ("#4a4263"),VF=JJ("#2b2639"),EF=JJ("#211d2d"),zF=JJ("#1a1724");var G9=Object.fromEntries(Object.entries(b8).map(([J,Q])=>[J,JJ(Q)>>>0])),BF=G9.k,IF=G9.J,kF=G9.m,CF=[G9.A,G9.B,G9.C,G9.D],wF=[G9.E,G9.F,G9.G,G9.G],z9=Math.PI/180;var eJ=(J,Q)=>[J[0]+Q[0],J[1]+Q[1],J[2]+Q[2]],f9=(J,Q)=>[J[0]-Q[0],J[1]-Q[1],J[2]-Q[2]],R9=(J,Q)=>[J[0]*Q,J[1]*Q,J[2]*Q],z7=(J,Q)=>J[0]*Q[0]+J[1]*Q[1]+J[2]*Q[2],w6=(J,Q)=>[J[1]*Q[2]-J[2]*Q[1],J[2]*Q[0]-J[0]*Q[2],J[0]*Q[1]-J[1]*Q[0]],p8=(J)=>Math.hypot(J[0],J[1],J[2]),J9=(J)=>R9(J,1/(p8(J)||0.000001)),y8=(J)=>{let Q=Math.cos(J),$=Math.sin(J);return[Q,0,$,0,1,0,-$,0,Q]},h8=(J)=>{let Q=Math.cos(J),$=Math.sin(J);return[Q,-$,0,$,Q,0,0,0,1]},x8=(J,Q)=>{let $=[,,,,,,,,,];for(let K=0;K<3;K++)for(let Z=0;Z<3;Z++)$[K*3+Z]=J[K*3]*Q[Z]+J[K*3+1]*Q[3+Z]+J[K*3+2]*Q[6+Z];return $},I6=(J,Q)=>[J[0]*Q[0]+J[1]*Q[1]+J[2]*Q[2],J[3]*Q[0]+J[4]*Q[1]+J[5]*Q[2],J[6]*Q[0]+J[7]*Q[1]+J[8]*Q[2]];var Q5=(J)=>Math.max(0,Math.min(1,J)),GJ={pelvis:19.7,spine1:2.8,spine2:4.6,shoulderUp:2.5,shoulderOut:5.9,neckUp:4,headUp:3.1,hipDown:1.1,hipOut:2.8,thigh:8.6,shin:8.3,upper:7.6,fore:7.4,turn:36*z9},C6={lean:0,crouch:0,yaw:0,fx:-3,fy:-15,bx:5,by:-15,ffx:-2,ffy:-4,fbx:3,fby:-4};function k6(J,Q,$,K,Z){let U=f9(Q,J),X=p8(U),W=$+K-0.02;if(X>W)U=R9(U,W/X),X=W;let Y=J9(U),G=($*$-K*K+X*X)/(2*X),H=Math.sqrt(Math.max(0,$*$-G*G)),q=f9(Z,R9(Y,z7(Z,Y)));return q=p8(q)<0.0001?J9(w6(Y,[0,0,1])):J9(q),{joint:eJ(J,eJ(R9(Y,G),R9(q,H))),end:eJ(J,U),u:Y,v:q}}function r9(J,Q){return{t:J,R:Q}}function a9(J,Q,$){let K=J9(f9(Q,J)),Z=f9($,R9(K,z7($,K)));Z=p8(Z)<0.0001?J9(w6(K,[0,0,1])):J9(Z);let U=w6(K,Z);return r9(J,[K[0],Z[0],U[0],K[1],Z[1],U[1],K[2],Z[2],U[2]])}var AU=(J)=>O5[J];function $5(J){let Q={...C6,...J},$=Q.lean,K=Q.weapon&&AU(Q.weapon),Z=Q.offWeapon&&AU(Q.offWeapon),U=Q.sa??0,X=Q.wl??1,W=Math.sqrt(Math.max(0,1-X*X))*(Q.wz??1),Y=[Math.cos(U)*X,-Math.sin(U)*X,W],G=[-Math.sin(U),-Math.cos(U),0],H=!!(Q.two&&K),q=Q.fz??(H?3:4.5),N=(Q.fx-C6.fx)/24,D=H?0:(Q.bx-C6.bx)/22,F=GJ.turn+(N>=0?-44*z9*Math.min(1,N):28*z9*Math.min(1,-N*1.8));if(F+=(D>0?34*z9*Math.min(1,D):0)+(Q.twist??0)*4*z9,Q.turn!==void 0)F=Q.turn;let z=GJ.turn+(F-GJ.turn)*0.45,O=Math.atan2($,13),V=x8(h8(-O*0.25),y8(-z)),M=x8(h8(-O),y8(-F)),k=[Q.ffx,-Q.ffy-1.8,Q.fzz??2.4],I=[Q.fbx,-Q.fby-1.8,Q.bzz??-2.4],C=[$*0.2,GJ.pelvis-Q.crouch,0],A=(A0)=>eJ(C,I6(V,[0,-GJ.hipDown,A0*GJ.hipOut])),E=(GJ.thigh+GJ.shin)*0.995;for(let[A0,m0]of[[1,k],[-1,I]]){let u0=A(A0),n0=u0[0]-m0[0],d0=u0[2]-m0[2],r0=n0*n0+d0*d0;if(r0<E*E){let qJ=m0[1]+Math.sqrt(E*E-r0);if(u0[1]>qJ)C=[C[0],C[1]-(u0[1]-qJ),C[2]]}}let B=eJ(C,[Math.sin(O*0.45)*GJ.spine1,Math.cos(O*0.45)*GJ.spine1,0]),_=eJ(B,[Math.sin(O)*GJ.spine2,Math.cos(O)*GJ.spine2,0]),S=eJ(_,I6(M,[0,GJ.neckUp,0])),T=GJ.turn*0.9+(F-GJ.turn)*0.35,p=O*0.35+(Q.hy??0)*7*z9,y=(Q.hx??0)*7*z9,h=x8(h8(-p-y),y8(-T)),n=eJ(S,I6(h,[0.15,GJ.headUp,0])),o=(A0,m0)=>{let u0=eJ(_,I6(M,[0,GJ.shoulderUp,A0*GJ.shoulderOut])),n0=f9(m0,u0),d0=p8(n0);return eJ(u0,R9(J9(n0),Math.min(1.8,Math.max(0,d0-11)*0.35)))},x=[Q.fx,-Q.fy,q],Q0=H?[Q.fx+Y[0]*K.two,-Q.fy+Y[1]*K.two,q+Y[2]*K.two]:[Q.bx,-Q.by,Q.bz??(Q.armsFront?5.5:-4.5)],d=o(1,x),J0=o(-1,Q0),M0=(A0,m0,u0,n0)=>{let d0=Q5((m0[1]-u0[1]+2)/10),r0=[-0.55+d0*1.1,-1+d0*0.9,A0*(0.45+d0*0.5)];if(!n0)return r0;let qJ=J9(f9(m0,u0)),CJ=r0,BJ=1/0;for(let PJ=0;PJ<16;PJ++){let b=PJ/16*Math.PI*2,vJ=J9(w6(qJ,[0.3,1,0.2])),UJ=w6(qJ,vJ),EJ=eJ(R9(vJ,Math.cos(b)),R9(UJ,Math.sin(b))),q0=k6(u0,m0,GJ.upper,GJ.fore,EJ),WJ=J9(f9(q0.end,q0.joint)),$0=Math.abs(z7(WJ,n0))*0.7+(1-z7(J9(r0),EJ))*0.55;if($0<BJ)BJ=$0,CJ=EJ}return CJ},Y0=K?K.across?G:Y:null,i=H?K.across?G:Y:Z?[Math.cos(Q.sb??Math.PI),-Math.sin(Q.sb??Math.PI),0]:null,f=k6(d,x,GJ.upper,GJ.fore,M0(1,x,d,Y0)),v=k6(J0,Q0,GJ.upper,GJ.fore,M0(-1,Q0,J0,i)),r=(A0)=>I6(V,[1,0,A0*0.35]),W0=A(1),e=A(-1),Z0=k6(W0,k,GJ.thigh,GJ.shin,r(1)),R0=k6(e,I,GJ.thigh,GJ.shin,r(-1)),V0=(A0)=>{let m0=z*0.6+A0*8*z9;return[Math.cos(m0),0,Math.sin(m0)]},p0={pelvis:r9(C,V),waist:r9(B,x8(h8(-O*0.6),y8(-(F+z)/2))),chest:r9(_,M),head:r9(n,h),neck:r9(S,h),upperN:a9(d,f.joint,f.v),foreN:a9(f.joint,f.end,f.v),upperF:a9(J0,v.joint,v.v),foreF:a9(v.joint,v.end,v.v),thighN:a9(W0,Z0.joint,Z0.v),shinN:a9(Z0.joint,Z0.end,Z0.v),thighF:a9(e,R0.joint,R0.v),shinF:a9(R0.joint,R0.end,R0.v)};return p0.footN=r9(Z0.end,x8(y8(-Math.atan2(V0(1)[2],V0(1)[0])),h8(Q.toeF?-55*z9:0))),p0.footF=r9(R0.end,x8(y8(-Math.atan2(V0(-1)[2],V0(-1)[0])),h8(Q.toeB?-55*z9:0))),{B:p0,W:K,OW:Z,q:Q,axis:Y,side:G,armN:f,armF:v,legN:Z0,legF:R0,sN:d,sF:J0,hipN:W0,hipF:e,turn:F}}var b9=300,t9=240,K5=150,Z5=180,_U=new Float32Array(b9*t9),U5=new Float32Array(b9*t9),PU=new Int8Array(b9*t9),X5=new Int8Array(b9*t9),W5=new Int8Array(b9*t9),Y5=new Float32Array(b9*t9),G5=new Float32Array(b9*t9),H5=new Uint32Array(b9*t9),N5=[],AF=J9([-0.55,0.72,0.5]);var SU=0;var TU=0;function q5(J,Q,$,K,Z,U,X,W){if(TU&&K!==TU)return;if(PU[J]===0)N5.push(J);else if(Q<=_U[J])return;_U[J]=Q,U5[J]=$,PU[J]=K,X5[J]=Z,W5[J]=SU,Y5[J]=U,G5[J]=X,H5[J]=W}var D5={pelvis:1,waist:2,chest:3,neck:4,head:5,face:6,upperN:7,elbowN:8,foreN:9,handN:10,upperF:11,elbowF:12,foreF:13,handF:14,thighN:15,kneeN:16,shinN:17,footN:18,thighF:19,kneeF:20,shinF:21,footF:22,weapon:23,offWeapon:24};var S0=Object.fromEntries(Object.entries({hi:"#ffffff",a:"#e8edf6",b:"#a4afc6",d:"#68748f",gold:"#ffd84a",goldD:"#b8862a",grip:"#7a3a2a",gripD:"#4a2018",wood:"#8a5a32",woodD:"#5a3820",dark:"#3a3448",darkD:"#262033",olive:"#58663f",oliveA:"#7d8c58",oliveD:"#3a4529"}).map(([J,Q])=>[J,JJ(Q)>>>0]));function E7(J,Q,$,K){for(let Z=Q;Z<=Q+$+0.01;Z+=0.4){let U=Z-Q,X=U>$-5?Math.max(0,($-U)/5*K):K;for(let W=-X;W<=X+0.01;W+=0.4)J(Z,W,W<-K*0.4?S0.hi:W>K*0.4?S0.d:S0.a)}}var g8=(J,Q,$,K,Z,U=0.8)=>{for(let X=Q;X<=$;X+=0.4)for(let W=-U;W<=U+0.01;W+=0.4)J(X,W,W>0.1?Z:K)},O5={sword:{two:-4.4,draw(J,Q){let $=Q.two?-6.5:-2.6;g8(J,$,2.2,S0.grip,S0.gripD);for(let K=-1.4;K<=1.4;K+=0.4)J($-0.4,K,S0.gold);for(let K=-4.6;K<=4.6;K+=0.4)J(2.6,K,Math.abs(K)>3.8?S0.goldD:S0.gold),J(3,K,S0.goldD);E7(J,3.2,25,2.2)}},greatsword:{two:-4.8,draw(J){g8(J,-7.2,2.2,S0.grip,S0.gripD);for(let Q=-1.8;Q<=1.8;Q+=0.4)J(-7.6,Q,S0.gold);for(let Q=-6.6;Q<=6.6;Q+=0.4)J(2.6,Q,Math.abs(Q)>5.6?S0.goldD:S0.gold),J(3,Q,S0.goldD);E7(J,3.2,31,3);for(let Q=4;Q<=28;Q+=0.4)J(Q,0,S0.b)}},dagger:{draw(J){g8(J,-2.4,1.8,S0.grip,S0.gripD);for(let Q=-2.6;Q<=2.6;Q+=0.4)J(2.2,Q,S0.goldD);E7(J,2.6,10,1.3)}},spear:{two:-12,draw(J){g8(J,-18,36,S0.wood,S0.woodD,0.5),E7(J,36,11,2);for(let Q=-2.4;Q<=2.4;Q+=0.4)J(36,Q,S0.goldD)}},hammer:{two:-7,draw(J){for(let Q of[-0.8,0,0.8])for(let $=-10;$<=18;$+=0.4)for(let K=-0.8;K<=0.81;K+=0.4)J($,K,K>0.1?S0.woodD:S0.wood,Q);for(let Q=18;Q<=28;Q+=0.4)for(let $=-9;$<=9;$+=0.4){let K=Math.abs($)>7.4?$<0?S0.a:S0.d:Q<20?S0.hi:Q>26.4?S0.d:Math.abs($)<2?S0.gold:S0.b;if(J(Q,$,K,4.5),J(Q,$,K,-4.5),Q<18.4||Q>27.6||Math.abs($)>8.6)for(let Z=-4;Z<=4;Z+=0.4)J(Q,$,$<0?S0.a:Q>27.6?S0.d:S0.b,Z)}}},scythe:{two:-11,draw(J){g8(J,-16,31,S0.dark,S0.darkD,0.5);for(let Q=0;Q<=28;Q+=0.4){let $=Q/28,K=3.2*(1-$)+0.3,Z=31.5-$*$*12;for(let U=-K;U<=K;U+=0.4)J(Z+U,Q+0.8,U>K*0.3?S0.hi:U<-K*0.4?S0.d:S0.b)}}},claw:{draw(J){for(let Q of[-2.4,0,2.4])for(let $=2;$<=9.5;$+=0.4){let K=($-2)/7.5,Z=Q+K*K*1.8;if(J($,Z,K>0.55?S0.hi:S0.a),K<0.6)J($,Z+0.8,S0.d)}}},bow:{across:!0,draw(J,Q,$){for(let W=-1;W<=1.001;W+=0.025){let Y=W*17,G=6*(1-W*W)-1;J(G,Y,Math.abs(W)>0.85?S0.goldD:S0.wood),J(G+0.8,Y,S0.woodD)}let K=J.at(-1,-17),Z=J.at(-1,17),U=Q.pull?$:J.at(-1,0),X=(W,Y,G)=>{let H=Math.max(2,Math.ceil(p8(f9(Y,W))/0.4)),q=S0.a;for(let N=0;N<=H;N++){let D=eJ(W,R9(f9(Y,W),N/H)),F=Math.round(D[0]),z=Math.round(D[1]),O=(Z5-z)*b9+(K5+F);SU=-1,q5(O,D[2]+0.05,2,D5.weapon,2,F,z,G??q)}};if(X(K,U),X(Z,U),Q.nocked){let W=U,Y=J.at(13,0);X(W,Y,S0.wood);for(let G=9;G<=13;G+=0.4)for(let H=-(13-G)*0.45;H<=(13-G)*0.45;H+=0.4)J(G,H,S0.hi)}}},pistol:{across:!0,draw(J){for(let Q=-1;Q<=9.5;Q+=0.4)for(let $=-4.2;$<=-2.4;$+=0.4)J(Q,$,$<-3.6?S0.a:$>-2.9?S0.d:S0.b);for(let Q=-1.2;Q<=1.2;Q+=0.4)for(let $=-2.4;$<=2.4;$+=0.4)J(Q,$,S0.gripD);J(9,-4.6,S0.hi)}},launcher:{two:-9,draw(J){for(let Q=-14;Q<=22;Q+=0.4)for(let $=-6;$<=-1;$+=0.4)J(Q,$,$<-4.8?S0.oliveA:$>-2.2?S0.oliveD:Math.abs(Q-3)<1.4?S0.gold:S0.olive);for(let Q=-6.8;Q<=-0.2;Q+=0.4)J(22.4,Q,S0.b),J(-14.4,Q,S0.d)}},handle:{draw(J){g8(J,-2.6,6,S0.grip,S0.gripD);for(let Q=-1.6;Q<=1.6;Q+=0.4)J(-3,Q,S0.gold),J(6.4,Q,S0.gold)}}};var F5=null;F5=$5({}).B;var H$=38,jU=52,w0=Object.fromEntries(Object.entries({ink:"#0b0a1a",wood:"#724c2e",woodL:"#a0703a",woodD:"#4e331f",straw:"#d2aa55",strawL:"#f0d98a",burlapD:"#86643a",burlap:"#b38b57",burlapL:"#c9a26c",red:"#9a2f3c",redL:"#c4434f",white:"#ffffff"}).map(([J,Q])=>[J,JJ(Q)])),fF=["#efe7dc","#c9bfb8","#8f8693","#5a5468"].map(JJ),R5=new Uint32Array(H$*jU);(function(){let Q=(Z,U,X)=>{if(Z>=0&&U>=0&&Z<H$&&U<jU)R5[U*H$+Z]=X},$=(Z,U,X,W,Y)=>{for(let G=0;G<W;G++)for(let H=0;H<X;H++)Q(Z+H,U+G,Y)};$(15,38,8,14,w0.ink),$(16,34,6,18,w0.wood),$(16,34,2,18,w0.woodL),$(20,34,2,18,w0.woodD),$(1,18,36,1,w0.ink),$(1,23,36,1,w0.ink),$(1,19,36,4,w0.wood),$(1,19,36,1,w0.woodL),$(1,22,36,1,w0.woodD);for(let[Z,U]of[[0,-1],[33,1]]){$(Z,17,5,8,w0.straw);for(let[X,W,Y]of[[2,16,w0.straw],[3,15,w0.strawL],[1,17,w0.strawL],[2,25,w0.straw],[1,26,w0.strawL],[3,25,w0.burlapD],[2,19,w0.strawL],[3,21,w0.strawL],[1,22,w0.burlapD],[2,23,w0.strawL]])Q(Z+X,W,Y);Q(U<0?Z-1:Z+5,19,w0.straw),Q(U<0?Z-1:Z+5,22,w0.strawL)}let K=(Z,U,X,W)=>{$(Z+1,U,X-2,1,w0.ink),$(Z+1,U+W-1,X-2,1,w0.ink),$(Z,U+1,1,W-2,w0.ink),$(Z+X-1,U+1,1,W-2,w0.ink),$(Z+1,U+1,X-2,W-2,w0.burlap),$(Z+X-4,U+1,3,W-2,w0.burlapD),$(Z+1,U+W-3,X-2,2,w0.burlapD),$(Z+1,U+1,1,W-4,w0.burlapL),$(Z+1,U+1,X-6,1,w0.burlapL);for(let Y=U+2;Y<U+W-2;Y+=3)for(let G=Z+3+Y%2;G<Z+X-4;G+=4)Q(G,Y,w0.burlapD)};K(9,17,20,24);for(let Z=19;Z<36;Z++)for(let U=11;U<27;U++){let X=Math.hypot(U-18.5,Z-27);if(X>4&&X<5.4||X<1.9)Q(U,Z,U+Z<45?w0.redL:w0.red)}for(let Z=10;Z<28;Z++)Q(Z,36,Z&1?w0.woodL:w0.straw),Q(Z,37,Z&1?w0.woodD:w0.wood);for(let[Z,U,X]of[[11,41,w0.straw],[12,42,w0.strawL],[14,41,w0.strawL],[15,42,w0.straw],[23,41,w0.straw],[24,42,w0.strawL],[26,41,w0.straw],[13,43,w0.straw],[25,43,w0.straw]])Q(Z,U,X);K(10,1,18,16);for(let Z of[14,23])for(let U=-2;U<=2;U++)Q(Z+U,7+U,w0.ink),Q(Z-U,7+U,w0.ink);for(let Z=14;Z<24;Z++)Q(Z,12,Z&1?w0.ink:w0.burlapD);for(let Z of[15,18,21])Q(Z,11,w0.ink),Q(Z,13,w0.ink);for(let Z=12;Z<26;Z++)Q(Z,16,Z&1?w0.woodL:w0.straw),Q(Z,17,Z&1?w0.wood:w0.woodD);for(let[Z,U,X]of[[13,0,w0.straw],[15,0,w0.strawL],[18,0,w0.straw],[21,0,w0.strawL],[24,0,w0.straw],[9,4,w0.straw],[28,6,w0.straw],[8,7,w0.strawL],[29,3,w0.strawL]])Q(Z,U,X)})();var M5={flash:[w0.white,1],char:[JJ("#1a0c0e"),0.72],ice:[JJ("#a8e8ff"),0.72],shadow:[JJ("#3a1a70"),0.5],holy:[JJ("#fff4c0"),0.5],red:[JJ("#ff2040"),0.45],shock:[JJ("#8fd6ff"),0.6],poison:[JJ("#58c43a"),0.5]},bF=[w0.strawL,w0.straw,w0.straw,w0.burlapD,w0.burlapD];var vU=new Uint8Array(912),L5=new Uint32Array(912);L6.forEach((J,Q)=>[...J].forEach(($,K)=>{if($!==".")vU[Q*24+K]=1,L5[Q*24+K]=JJ(b8[$])}));var B5=new Int16Array(912).fill(-1);for(let J=0;J<38;J++)for(let Q=0;Q<24;Q++){let $=-1,K=1e9;for(let Z=Math.max(0,J-7);Z<Math.min(38,J+8);Z++)for(let U=Math.max(0,Q-7);U<Math.min(24,Q+8);U++){let X=(U-Q)*(U-Q)+(Z-J)*(Z-J);if(vU[Z*24+U]&&X<K)K=X,$=Z*24+U}B5[J*24+Q]=$}var R7={crouch:3,fx:11,fy:-21,bx:9,by:-21,ffx:7,fbx:-7};var A6={name:"Hit flash",desc:"The character takes damage: a white frame, then their own colors flushed red and blinking white, cooling off, while comic hit lines jab in at them.",tags:["impact","hit","damage","hurt","flash","blink","actor","comic","one-shot"],size:[80,64],origin:[40,54],duration:0.5,loop:!1,fps:30,bg:"ground",actor:2,options:{palette:["#14040a","#3a0a14","#6a101c","#a01824","#d42a30","#ff5a50","#ff9a8a"],lines:7,side:1,seed:17}},N$={x:-5,crouch:4,lean:-5,hx:-1,fx:8,fy:-33,bx:-11,by:-27,ffx:9,ffy:-7,fbx:-6},k5={onBody:!0,poses:[[-0.26,{...R7,x:0}],[0,N$,"snap"],[0.16,{...N$,x:-8,crouch:5}],[0.42,{...N$,x:-8,crouch:5,lean:-2,fx:9,fy:-22,bx:6,by:-20,ffy:-4}],[0.86,{...R7,x:0}]],hits:[{t:0,stop:0.07,shake:0.14,amp:2}]},C5=[[0.025,"white"],[0.058,"white2"],[0.125,"red"],[0.158,"rim"],[0.36,"cool"]];function w5(J){let Q=Y7(J.palette,7),$=new R6(J.seed),K=J.actor,Z=K.mask,U=K.pixels,X=J.side,[W,Y]=K.chest,G=W+X*12,H=Y-5,q=new V7;q.add(G,H,34,v9,0.6,0.1),q.add(W,Y,30,Q[4],0.5,0.35);let N=new Uint32Array(U.length),D=new Uint32Array(U.length);for(let M=0;M<U.length;M++){if(!U[M])continue;let k=EU(U[M]|4278190080);N[M]=Q[tJ(Math.round(2+k*5),2,6)],D[M]=f8(U[M]|4278190080,Q[4],0.55)}let F=Array.from({length:J.lines},(M,k)=>{return{a:-Math.PI-0.3+(k+$.range(0.25,0.75))/J.lines*(Math.PI+0.6),d:$.range(15,19),len:$.range(6,9),t0:$.range(0,0.04)}}),z=0,O=()=>{for(let[M,k]of C5)if(z<M)return k;return null},V=(M,k)=>M.mask(Z,K.x,K.y,(I,C)=>k(C*Z.w+I));return{update(M){z+=M,q.update(M)},draw(M){let k=O();if(k==="white"||k==="white2")V(M,()=>v9),M.outline(Z,K.x,K.y,k==="white"?Q[6]:Q[5]);else if(k==="red")V(M,(C)=>N[C]),M.outline(Z,K.x,K.y,Q[5]);else if(k==="rim")M.outline(Z,K.x,K.y,v9);else if(k==="cool"){let C=1-(z-0.158)/0.20199999999999999;if(V(M,(A)=>f8(U[A]|4278190080,D[A],C)),C>0.5)M.outline(Z,K.x,K.y,Q[4],(C-0.5)*2)}if(z<0.07){let C=z<0.035?1:1.3,A=z<0.035?0:1;for(let E=0;E<8;E++){let B=E/8*X7+0.2,_=(E%2?4:9)*C;M.line(G+Math.cos(B)*_*0.45*A,H+Math.sin(B)*_*0.45*A,G+Math.cos(B)*_,H+Math.sin(B)*_,(S)=>S<0.45&&!A?v9:S<0.75?Q[6]:Q[4])}if(!A)for(let[E,B]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])M.px(G+E,H+B,v9);M.glow(G,H,14,Q[6],0.5*(1-z/0.07))}for(let C of F){let A=(z-C.t0)/0.16;if(A<0||A>=1)continue;let E=C.d-6*FU.outCubic(A),B=C.len*(1-A),_=Math.cos(C.a),S=Math.sin(C.a)*1.15;if(B<1)continue;let T=(2.8-1.6*A)/2,p=-S*T,y=_*T,h=W+_*(E+B),n=Y+S*(E+B),o=W+_*E,x=Y+S*E;M.poly([[o-_,x-S],[h+p*1.5+_,n+y*1.5+S],[h-p*1.5+_,n-y*1.5+S]],Q[3]),M.poly([[o,x],[h+p,n+y],[h-p,n-y]],A<0.5?v9:Q[6])}let I=Math.exp(-z/0.08);if(I>0.02)M.glow(W,Y,26,k==="white"||k==="white2"?v9:Q[5],0.35*I);q.draw(M)}}}var OX="188";var FX=0,g$=1,VX=2;var x6=1,EX=2,G6=3,H6=0,nJ=1,w9=2,V8=0,g6=1,p$=2,m$=3,u$=4,zX=5;var N6=100,RX=101,MX=102,LX=103,BX=104,IX=200,kX=201,CX=202,wX=203,AX=204,_X=205,PX=206,TX=207,SX=208,jX=209,vX=210,fX=211,bX=212,yX=213,hX=214,xX=0,gX=1,pX=2,l$=3,mX=4,uX=5,lX=6,dX=7,cX=0,nX=1,sX=2,A9=0,d$=1,c$=2,n$=3,s$=4,i$=5,o$=6,a$=7;var E8=301,Z8=302,p6=303,m6=304,l9=1000,$Q=1001,iX=1002,gJ=1003,KQ=1004;var r$=1005;var $9=1006,oX=1007;var q6=1008;var O9=1009,aX=1010,rX=1011,u6=1012,t$=1013,U8=1014,_9=1015,P9=1016,e$=1017,JK=1018,z8=1020,tX=35902,eX=35899,JW=1021,QW=1022,d9=1023,R8=1026,c9=1027,$W=1028,QK=1029,M8=1030,$K=1031;var KK=1033,ZQ=33776,UQ=33777,XQ=33778,WQ=33779,ZK=35840,UK=35841,XK=35842,WK=35843,YK=36196,GK=37492,HK=37496,NK=37488,qK=37489,YQ=37490,DK=37491,OK=37808,FK=37809,VK=37810,EK=37811,zK=37812,RK=37813,MK=37814,LK=37815,BK=37816,IK=37817,kK=37818,CK=37819,wK=37820,AK=37821,_K=36492,PK=36494,TK=36495,SK=36283,jK=36284,GQ=36285,vK=36286;var fK=0,KW=1,L8="",HQ="srgb",bK="srgb-linear",yK="linear",NJ="srgb";var ZW=512,UW=513,XW=514,hK=515,WW=516,YW=517,xK=518,gK=519;var pK="300 es",mK=2000;function A5(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var _5={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")_5.Float16Array=Float16Array;function P5(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function X6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function GW(){let J=X6("canvas");return J.style.display="block",J}var fU={},W6=null;function y6(...J){let Q="THREE."+J.shift();if(W6)W6("log",Q,...J);else console.log(Q,...J)}function HW(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function g0(...J){J=HW(J);let Q="THREE."+J.shift();if(W6)W6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function x0(...J){J=HW(J);let Q="THREE."+J.shift();if(W6)W6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function k9(...J){let Q=J.join(" ");if(Q in fU)return;fU[Q]=!0,g0(...J)}function NW(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}var qW={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class n9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var hJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var D$=Math.PI/180,e7=180/Math.PI;function B8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(hJ[J&255]+hJ[J>>8&255]+hJ[J>>16&255]+hJ[J>>24&255]+"-"+hJ[Q&255]+hJ[Q>>8&255]+"-"+hJ[Q>>16&15|64]+hJ[Q>>24&255]+"-"+hJ[$&63|128]+hJ[$>>8&255]+"-"+hJ[$>>16&255]+hJ[$>>24&255]+hJ[K&255]+hJ[K>>8&255]+hJ[K>>16&255]+hJ[K>>24&255]).toLowerCase()}function KJ(J,Q,$){return Math.max(Q,Math.min($,J))}function T5(J,Q){return(J%Q+Q)%Q}function O$(J,Q,$){return(1-$)*J+$*Q}function NQ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function qQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=qQ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function OW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=qQ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class o0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=KJ(this.x,J.x,Q.x),this.y=KJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=KJ(this.x,J,Q),this.y=KJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(KJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(KJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class s9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,X){let W=$[K+0],Y=$[K+1],G=$[K+2],H=$[K+3],q=Z[U+0],N=Z[U+1],D=Z[U+2],F=Z[U+3];if(H!==F||W!==q||Y!==N||G!==D){let z=W*q+Y*N+G*D+H*F;if(z<0)q=-q,N=-N,D=-D,F=-F,z=-z;let O=1-X;if(z<0.9995){let V=Math.acos(z),M=Math.sin(V);O=Math.sin(O*V)/M,X=Math.sin(X*V)/M,W=W*O+q*X,Y=Y*O+N*X,G=G*O+D*X,H=H*O+F*X}else{W=W*O+q*X,Y=Y*O+N*X,G=G*O+D*X,H=H*O+F*X;let V=1/Math.sqrt(W*W+Y*Y+G*G+H*H);W*=V,Y*=V,G*=V,H*=V}}J[Q]=W,J[Q+1]=Y,J[Q+2]=G,J[Q+3]=H}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let X=$[K],W=$[K+1],Y=$[K+2],G=$[K+3],H=Z[U],q=Z[U+1],N=Z[U+2],D=Z[U+3];return J[Q]=X*D+G*H+W*N-Y*q,J[Q+1]=W*D+G*q+Y*H-X*N,J[Q+2]=Y*D+G*N+X*q-W*H,J[Q+3]=G*D-X*H-W*q-Y*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,X=Math.cos,W=Math.sin,Y=X($/2),G=X(K/2),H=X(Z/2),q=W($/2),N=W(K/2),D=W(Z/2);switch(U){case"XYZ":this._x=q*G*H+Y*N*D,this._y=Y*N*H-q*G*D,this._z=Y*G*D+q*N*H,this._w=Y*G*H-q*N*D;break;case"YXZ":this._x=q*G*H+Y*N*D,this._y=Y*N*H-q*G*D,this._z=Y*G*D-q*N*H,this._w=Y*G*H+q*N*D;break;case"ZXY":this._x=q*G*H-Y*N*D,this._y=Y*N*H+q*G*D,this._z=Y*G*D+q*N*H,this._w=Y*G*H-q*N*D;break;case"ZYX":this._x=q*G*H-Y*N*D,this._y=Y*N*H+q*G*D,this._z=Y*G*D-q*N*H,this._w=Y*G*H+q*N*D;break;case"YZX":this._x=q*G*H+Y*N*D,this._y=Y*N*H+q*G*D,this._z=Y*G*D-q*N*H,this._w=Y*G*H-q*N*D;break;case"XZY":this._x=q*G*H-Y*N*D,this._y=Y*N*H-q*G*D,this._z=Y*G*D+q*N*H,this._w=Y*G*H+q*N*D;break;default:g0("Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],X=Q[5],W=Q[9],Y=Q[2],G=Q[6],H=Q[10],q=$+X+H;if(q>0){let N=0.5/Math.sqrt(q+1);this._w=0.25/N,this._x=(G-W)*N,this._y=(Z-Y)*N,this._z=(U-K)*N}else if($>X&&$>H){let N=2*Math.sqrt(1+$-X-H);this._w=(G-W)/N,this._x=0.25*N,this._y=(K+U)/N,this._z=(Z+Y)/N}else if(X>H){let N=2*Math.sqrt(1+X-$-H);this._w=(Z-Y)/N,this._x=(K+U)/N,this._y=0.25*N,this._z=(W+G)/N}else{let N=2*Math.sqrt(1+H-$-X);this._w=(U-K)/N,this._x=(Z+Y)/N,this._y=(W+G)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(KJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,X=Q._x,W=Q._y,Y=Q._z,G=Q._w;return this._x=$*G+U*X+K*Y-Z*W,this._y=K*G+U*W+Z*X-$*Y,this._z=Z*G+U*Y+$*W-K*X,this._w=U*G-$*X-K*W-Z*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,X=this.dot(J);if(X<0)$=-$,K=-K,Z=-Z,U=-U,X=-X;let W=1-Q;if(X<0.9995){let Y=Math.acos(X),G=Math.sin(Y);W=Math.sin(W*Y)/G,Q=Math.sin(Q*Y)/G,this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this._onChangeCallback()}else this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class u{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(bU.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(bU.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,X=J.z,W=J.w,Y=2*(U*K-X*$),G=2*(X*Q-Z*K),H=2*(Z*$-U*Q);return this.x=Q+W*Y+U*H-X*G,this.y=$+W*G+X*Y-Z*H,this.z=K+W*H+Z*G-U*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=KJ(this.x,J.x,Q.x),this.y=KJ(this.y,J.y,Q.y),this.z=KJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=KJ(this.x,J,Q),this.y=KJ(this.y,J,Q),this.z=KJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(KJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,X=Q.y,W=Q.z;return this.x=K*W-Z*X,this.y=Z*U-$*W,this.z=$*X-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return F$.copy(this).projectOnVector(J),this.sub(F$)}reflect(J){return this.sub(F$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(KJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var F$=new u,bU=new s9;class c0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,U,X,W,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,X,W,Y)}set(J,Q,$,K,Z,U,X,W,Y){let G=this.elements;return G[0]=J,G[1]=K,G[2]=X,G[3]=Q,G[4]=Z,G[5]=W,G[6]=$,G[7]=U,G[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],X=$[3],W=$[6],Y=$[1],G=$[4],H=$[7],q=$[2],N=$[5],D=$[8],F=K[0],z=K[3],O=K[6],V=K[1],M=K[4],k=K[7],I=K[2],C=K[5],A=K[8];return Z[0]=U*F+X*V+W*I,Z[3]=U*z+X*M+W*C,Z[6]=U*O+X*k+W*A,Z[1]=Y*F+G*V+H*I,Z[4]=Y*z+G*M+H*C,Z[7]=Y*O+G*k+H*A,Z[2]=q*F+N*V+D*I,Z[5]=q*z+N*M+D*C,Z[8]=q*O+N*k+D*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],X=J[5],W=J[6],Y=J[7],G=J[8];return Q*U*G-Q*X*Y-$*Z*G+$*X*W+K*Z*Y-K*U*W}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],X=J[5],W=J[6],Y=J[7],G=J[8],H=G*U-X*Y,q=X*W-G*Z,N=Y*Z-U*W,D=Q*H+$*q+K*N;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/D;return J[0]=H*F,J[1]=(K*Y-G*$)*F,J[2]=(X*$-K*U)*F,J[3]=q*F,J[4]=(G*Q-K*W)*F,J[5]=(K*Z-X*Q)*F,J[6]=N*F,J[7]=($*W-Y*Q)*F,J[8]=(U*Q-$*Z)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,X){let W=Math.cos(Z),Y=Math.sin(Z);return this.set($*W,$*Y,-$*(W*U+Y*X)+U+J,-K*Y,K*W,-K*(-Y*U+W*X)+X+Q,0,0,1),this}scale(J,Q){return k9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(V$.makeScale(J,Q)),this}rotate(J){return k9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(V$.makeRotation(-J)),this}translate(J,Q){return k9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(V$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var V$=new c0,yU=new c0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),hU=new c0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function S5(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,X){if(this.enabled===!1||U===X||!U||!X)return Z;if(this.spaces[U].transfer==="srgb")Z.r=u9(Z.r),Z.g=u9(Z.g),Z.b=u9(Z.b);if(this.spaces[U].primaries!==this.spaces[X].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")Z.r=U6(Z.r),Z.g=U6(Z.g),Z.b=U6(Z.b);return Z},workingToColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},colorSpaceToWorking:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,X){return Z.copy(this.spaces[X].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:yU,fromXYZ:hU,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:yU,fromXYZ:hU,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var $J=S5();function u9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function U6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var m8;class uK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(m8===void 0)m8=X6("canvas");m8.width=J.width,m8.height=J.height;let K=m8.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=m8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=X6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=u9(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(u9(Q[$]/255)*255);else Q[$]=u9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return g0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var j5=0;class l6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j5++}),this.uuid=B8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,X=K.length;U<X;U++)if(K[U].isDataTexture)Z.push(E$(K[U].image));else Z.push(E$(K[U]))}else Z=E$(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function E$(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return uK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return g0("Texture: Unable to serialize Texture."),{}}var v5=0,z$=new u;class SJ extends n9{constructor(J=SJ.DEFAULT_IMAGE,Q=SJ.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,X=1023,W=1009,Y=SJ.DEFAULT_ANISOTROPY,G=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:v5++}),this.uuid=B8(),this.name="",this.source=new l6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=Y,this.format=X,this.internalFormat=null,this.type=W,this.offset=new o0(0,0),this.repeat=new o0(1,1),this.center=new o0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new c0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=G,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(z$).x}get height(){return this.source.getSize(z$).y}get depth(){return this.source.getSize(z$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){g0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){g0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}SJ.DEFAULT_IMAGE=null;SJ.DEFAULT_MAPPING=300;SJ.DEFAULT_ANISOTROPY=1;class zJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=KJ(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,X=0.1,W=J.elements,Y=W[0],G=W[4],H=W[8],q=W[1],N=W[5],D=W[9],F=W[2],z=W[6],O=W[10];if(Math.abs(G-q)<0.01&&Math.abs(H-F)<0.01&&Math.abs(D-z)<0.01){if(Math.abs(G+q)<0.1&&Math.abs(H+F)<0.1&&Math.abs(D+z)<0.1&&Math.abs(Y+N+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let M=(Y+1)/2,k=(N+1)/2,I=(O+1)/2,C=(G+q)/4,A=(H+F)/4,E=(D+z)/4;if(M>k&&M>I)if(M<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(M),K=C/$,Z=A/$;else if(k>I)if(k<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(k),$=C/K,Z=E/K;else if(I<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(I),$=A/Z,K=E/Z;return this.set($,K,Z,Q),this}let V=Math.sqrt((z-D)*(z-D)+(H-F)*(H-F)+(q-G)*(q-G));if(Math.abs(V)<0.001)V=1;return this.x=(z-D)/V,this.y=(H-F)/V,this.z=(q-G)/V,this.w=Math.acos((Y+N+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=KJ(this.x,J.x,Q.x),this.y=KJ(this.y,J.y,Q.y),this.z=KJ(this.z,J.z,Q.z),this.w=KJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=KJ(this.x,J,Q),this.y=KJ(this.y,J,Q),this.z=KJ(this.z,J,Q),this.w=KJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(KJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lK extends n9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new zJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new zJ(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new SJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,U=this.textures.length;Z<U;Z++){let X=this.textures[Z],W=X.images?X.images[0]:X.image;if(W.width=J,W.height=Q,W.depth=$,X.isData3DTexture!==!0)X.isArrayTexture=W.depth>1}let K=this._depthTexture;if(this.textures.length===0&&K!==null&&K.renderTarget===this)K.image.width=J,K.image.height=Q,K.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new l6(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class K9 extends lK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class DQ extends SJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class dK extends SJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class VJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,U,X,W,Y,G,H,q,N,D,F,z){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,X,W,Y,G,H,q,N,D,F,z)}set(J,Q,$,K,Z,U,X,W,Y,G,H,q,N,D,F,z){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=K,O[1]=Z,O[5]=U,O[9]=X,O[13]=W,O[2]=Y,O[6]=G,O[10]=H,O[14]=q,O[3]=N,O[7]=D,O[11]=F,O[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new VJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/u8.setFromMatrixColumn(J,0).length(),Z=1/u8.setFromMatrixColumn(J,1).length(),U=1/u8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),X=Math.sin($),W=Math.cos(K),Y=Math.sin(K),G=Math.cos(Z),H=Math.sin(Z);if(J.order==="XYZ"){let q=U*G,N=U*H,D=X*G,F=X*H;Q[0]=W*G,Q[4]=-W*H,Q[8]=Y,Q[1]=N+D*Y,Q[5]=q-F*Y,Q[9]=-X*W,Q[2]=F-q*Y,Q[6]=D+N*Y,Q[10]=U*W}else if(J.order==="YXZ"){let q=W*G,N=W*H,D=Y*G,F=Y*H;Q[0]=q+F*X,Q[4]=D*X-N,Q[8]=U*Y,Q[1]=U*H,Q[5]=U*G,Q[9]=-X,Q[2]=N*X-D,Q[6]=F+q*X,Q[10]=U*W}else if(J.order==="ZXY"){let q=W*G,N=W*H,D=Y*G,F=Y*H;Q[0]=q-F*X,Q[4]=-U*H,Q[8]=D+N*X,Q[1]=N+D*X,Q[5]=U*G,Q[9]=F-q*X,Q[2]=-U*Y,Q[6]=X,Q[10]=U*W}else if(J.order==="ZYX"){let q=U*G,N=U*H,D=X*G,F=X*H;Q[0]=W*G,Q[4]=D*Y-N,Q[8]=q*Y+F,Q[1]=W*H,Q[5]=F*Y+q,Q[9]=N*Y-D,Q[2]=-Y,Q[6]=X*W,Q[10]=U*W}else if(J.order==="YZX"){let q=U*W,N=U*Y,D=X*W,F=X*Y;Q[0]=W*G,Q[4]=F-q*H,Q[8]=D*H+N,Q[1]=H,Q[5]=U*G,Q[9]=-X*G,Q[2]=-Y*G,Q[6]=N*H+D,Q[10]=q-F*H}else if(J.order==="XZY"){let q=U*W,N=U*Y,D=X*W,F=X*Y;Q[0]=W*G,Q[4]=-H,Q[8]=Y*G,Q[1]=q*H+F,Q[5]=U*G,Q[9]=N*H-D,Q[2]=D*H-N,Q[6]=X*G,Q[10]=F*H+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(f5,J,b5)}lookAt(J,Q,$){let K=this.elements;if(iJ.subVectors(J,Q),iJ.lengthSq()===0)iJ.z=1;if(iJ.normalize(),e9.crossVectors($,iJ),e9.lengthSq()===0){if(Math.abs($.z)===1)iJ.x+=0.0001;else iJ.z+=0.0001;iJ.normalize(),e9.crossVectors($,iJ)}return e9.normalize(),M7.crossVectors(iJ,e9),K[0]=e9.x,K[4]=M7.x,K[8]=iJ.x,K[1]=e9.y,K[5]=M7.y,K[9]=iJ.y,K[2]=e9.z,K[6]=M7.z,K[10]=iJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],X=$[4],W=$[8],Y=$[12],G=$[1],H=$[5],q=$[9],N=$[13],D=$[2],F=$[6],z=$[10],O=$[14],V=$[3],M=$[7],k=$[11],I=$[15],C=K[0],A=K[4],E=K[8],B=K[12],_=K[1],S=K[5],T=K[9],p=K[13],y=K[2],h=K[6],n=K[10],o=K[14],x=K[3],Q0=K[7],d=K[11],J0=K[15];return Z[0]=U*C+X*_+W*y+Y*x,Z[4]=U*A+X*S+W*h+Y*Q0,Z[8]=U*E+X*T+W*n+Y*d,Z[12]=U*B+X*p+W*o+Y*J0,Z[1]=G*C+H*_+q*y+N*x,Z[5]=G*A+H*S+q*h+N*Q0,Z[9]=G*E+H*T+q*n+N*d,Z[13]=G*B+H*p+q*o+N*J0,Z[2]=D*C+F*_+z*y+O*x,Z[6]=D*A+F*S+z*h+O*Q0,Z[10]=D*E+F*T+z*n+O*d,Z[14]=D*B+F*p+z*o+O*J0,Z[3]=V*C+M*_+k*y+I*x,Z[7]=V*A+M*S+k*h+I*Q0,Z[11]=V*E+M*T+k*n+I*d,Z[15]=V*B+M*p+k*o+I*J0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],X=J[5],W=J[9],Y=J[13],G=J[2],H=J[6],q=J[10],N=J[14],D=J[3],F=J[7],z=J[11],O=J[15],V=W*N-Y*q,M=X*N-Y*H,k=X*q-W*H,I=U*N-Y*G,C=U*q-W*G,A=U*H-X*G;return Q*(F*V-z*M+O*k)-$*(D*V-z*I+O*C)+K*(D*M-F*I+O*A)-Z*(D*k-F*C+z*A)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],U=J[5],X=J[9],W=J[2],Y=J[6],G=J[10];return Q*(U*G-X*Y)-$*(Z*G-X*W)+K*(Z*Y-U*W)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],X=J[5],W=J[6],Y=J[7],G=J[8],H=J[9],q=J[10],N=J[11],D=J[12],F=J[13],z=J[14],O=J[15],V=Q*X-$*U,M=Q*W-K*U,k=Q*Y-Z*U,I=$*W-K*X,C=$*Y-Z*X,A=K*Y-Z*W,E=G*F-H*D,B=G*z-q*D,_=G*O-N*D,S=H*z-q*F,T=H*O-N*F,p=q*O-N*z,y=V*p-M*T+k*S+I*_-C*B+A*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let h=1/y;return J[0]=(X*p-W*T+Y*S)*h,J[1]=(K*T-$*p-Z*S)*h,J[2]=(F*A-z*C+O*I)*h,J[3]=(q*C-H*A-N*I)*h,J[4]=(W*_-U*p-Y*B)*h,J[5]=(Q*p-K*_+Z*B)*h,J[6]=(z*k-D*A-O*M)*h,J[7]=(G*A-q*k+N*M)*h,J[8]=(U*T-X*_+Y*E)*h,J[9]=($*_-Q*T-Z*E)*h,J[10]=(D*C-F*k+O*V)*h,J[11]=(H*k-G*C-N*V)*h,J[12]=(X*B-U*S-W*E)*h,J[13]=(Q*S-$*B+K*E)*h,J[14]=(F*M-D*I-z*V)*h,J[15]=(G*I-H*M+q*V)*h,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,X=J.y,W=J.z,Y=Z*U,G=Z*X;return this.set(Y*U+$,Y*X-K*W,Y*W+K*X,0,Y*X+K*W,G*X+$,G*W-K*U,0,Y*W-K*X,G*W+K*U,Z*W*W+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,X=Q._z,W=Q._w,Y=Z+Z,G=U+U,H=X+X,q=Z*Y,N=Z*G,D=Z*H,F=U*G,z=U*H,O=X*H,V=W*Y,M=W*G,k=W*H,I=$.x,C=$.y,A=$.z;return K[0]=(1-(F+O))*I,K[1]=(N+k)*I,K[2]=(D-M)*I,K[3]=0,K[4]=(N-k)*C,K[5]=(1-(q+O))*C,K[6]=(z+V)*C,K[7]=0,K[8]=(D+M)*A,K[9]=(z-V)*A,K[10]=(1-(q+F))*A,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let U=u8.set(K[0],K[1],K[2]).length(),X=u8.set(K[4],K[5],K[6]).length(),W=u8.set(K[8],K[9],K[10]).length();if(Z<0)U=-U;H9.copy(this);let Y=1/U,G=1/X,H=1/W;return H9.elements[0]*=Y,H9.elements[1]*=Y,H9.elements[2]*=Y,H9.elements[4]*=G,H9.elements[5]*=G,H9.elements[6]*=G,H9.elements[8]*=H,H9.elements[9]*=H,H9.elements[10]*=H,Q.setFromRotationMatrix(H9),$.x=U,$.y=X,$.z=W,this}makePerspective(J,Q,$,K,Z,U,X=2000,W=!1){let Y=this.elements,G=2*Z/(Q-J),H=2*Z/($-K),q=(Q+J)/(Q-J),N=($+K)/($-K),D,F;if(W)D=Z/(U-Z),F=U*Z/(U-Z);else if(X===2000)D=-(U+Z)/(U-Z),F=-2*U*Z/(U-Z);else if(X===2001)D=-U/(U-Z),F=-U*Z/(U-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return Y[0]=G,Y[4]=0,Y[8]=q,Y[12]=0,Y[1]=0,Y[5]=H,Y[9]=N,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=D,Y[14]=F,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,X=2000,W=!1){let Y=this.elements,G=2/(Q-J),H=2/($-K),q=-(Q+J)/(Q-J),N=-($+K)/($-K),D,F;if(W)D=1/(U-Z),F=U/(U-Z);else if(X===2000)D=-2/(U-Z),F=-(U+Z)/(U-Z);else if(X===2001)D=-1/(U-Z),F=-Z/(U-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return Y[0]=G,Y[4]=0,Y[8]=0,Y[12]=q,Y[1]=0,Y[5]=H,Y[9]=0,Y[13]=N,Y[2]=0,Y[6]=0,Y[10]=D,Y[14]=F,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var u8=new u,H9=new VJ,f5=new u(0,0,0),b5=new u(1,1,1),e9=new u,M7=new u,iJ=new u,xU=new VJ,gU=new s9;class K8{constructor(J=0,Q=0,$=0,K=K8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],X=K[8],W=K[1],Y=K[5],G=K[9],H=K[2],q=K[6],N=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(KJ(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-G,N),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(q,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-KJ(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(X,N),this._z=Math.atan2(W,Y);else this._y=Math.atan2(-H,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(KJ(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-H,N),this._z=Math.atan2(-U,Y);else this._y=0,this._z=Math.atan2(W,Z);break;case"ZYX":if(this._y=Math.asin(-KJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(q,N),this._z=Math.atan2(W,Z);else this._x=0,this._z=Math.atan2(-U,Y);break;case"YZX":if(this._z=Math.asin(KJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-G,Y),this._y=Math.atan2(-H,Z);else this._x=0,this._y=Math.atan2(X,N);break;case"XZY":if(this._z=Math.asin(-KJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(q,Y),this._y=Math.atan2(X,Z);else this._x=Math.atan2(-G,N),this._y=0;break;default:g0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return xU.makeRotationFromQuaternion(J),this.setFromRotationMatrix(xU,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return gU.setFromEuler(this),this.setFromQuaternion(gU,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}K8.DEFAULT_ORDER="XYZ";class OQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var y5=0,pU=new u,l8=new s9,y9=new VJ,L7=new u,_6=new u,h5=new u,x5=new s9,mU=new u(1,0,0),uU=new u(0,1,0),lU=new u(0,0,1),dU={type:"added"},g5={type:"removed"},d8={type:"childadded",child:null},R$={type:"childremoved",child:null},M$=!0,L$=!0;class aJ extends n9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:y5++}),this.uuid=B8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=aJ.DEFAULT_UP.clone();let J=new u,Q=new K8,$=new s9,K=new u(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new VJ},normalMatrix:{value:new c0}}),this.matrix=new VJ,this.matrixWorld=new VJ,this.matrixAutoUpdate=M$,this.matrixWorldAutoUpdate=L$,this.matrixWorldNeedsUpdate=!1,this.layers=new OQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return l8.setFromAxisAngle(J,Q),this.quaternion.multiply(l8),this}rotateOnWorldAxis(J,Q){return l8.setFromAxisAngle(J,Q),this.quaternion.premultiply(l8),this}rotateX(J){return this.rotateOnAxis(mU,J)}rotateY(J){return this.rotateOnAxis(uU,J)}rotateZ(J){return this.rotateOnAxis(lU,J)}translateOnAxis(J,Q){return pU.copy(J).applyQuaternion(this.quaternion),this.position.add(pU.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(mU,J)}translateY(J){return this.translateOnAxis(uU,J)}translateZ(J){return this.translateOnAxis(lU,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(y9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)L7.copy(J);else L7.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),_6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)y9.lookAt(_6,L7,this.up);else y9.lookAt(L7,_6,this.up);if(this.quaternion.setFromRotationMatrix(y9),K)y9.extractRotation(K.matrixWorld),l8.setFromRotationMatrix(y9),this.quaternion.premultiply(l8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return x0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(dU),d8.child=J,this.dispatchEvent(d8),d8.child=null;else x0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(g5),R$.child=J,this.dispatchEvent(R$),R$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),y9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),y9.multiply(J.parent.matrixWorld);return J.applyMatrix4(y9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(dU),d8.child=J,this.dispatchEvent(d8),d8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_6,J,h5),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_6,x5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null){if(K.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let U=0,X=Z.length;U<X;U++)Z[U].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,K.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)K.count=this.count;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)K.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((X)=>({...X})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(X,W){if(X[W.uuid]===void 0)X[W.uuid]=W.toJSON(J);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let W=X.shapes;if(Array.isArray(W))for(let Y=0,G=W.length;Y<G;Y++){let H=W[Y];Z(J.shapes,H)}else Z(J.shapes,W)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let W=0,Y=this.material.length;W<Y;W++)X.push(Z(J.materials,this.material[W]));K.material=X}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let X=0;X<this.children.length;X++)K.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let X=0;X<this.animations.length;X++){let W=this.animations[X];K.animations.push(Z(J.animations,W))}}if(Q){let X=U(J.geometries),W=U(J.materials),Y=U(J.textures),G=U(J.images),H=U(J.shapes),q=U(J.skeletons),N=U(J.animations),D=U(J.nodes);if(X.length>0)$.geometries=X;if(W.length>0)$.materials=W;if(Y.length>0)$.textures=Y;if(G.length>0)$.images=G;if(H.length>0)$.shapes=H;if(q.length>0)$.skeletons=q;if(N.length>0)$.animations=N;if(D.length>0)$.nodes=D}return $.object=K,$;function U(X){let W=[];for(let Y in X){let G=X[Y];delete G.metadata,W.push(G)}return W}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return k9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),M$}static set DEFAULT_MATRIX_AUTO_UPDATE(J){k9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),M$=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return k9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),L$}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){k9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),L$=J}}aJ.DEFAULT_UP=new u(0,1,0);class m9 extends aJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var p5={type:"move"};class d6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new m9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new m9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new u,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new u;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new m9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new u,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new u,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,X=this._targetRay,W=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){U=!0;for(let F of J.hand.values()){let z=Q.getJointPose(F,$),O=this._getHandJoint(Y,F);if(z!==null)O.matrix.fromArray(z.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=z.radius;O.visible=z!==null}let G=Y.joints["index-finger-tip"],H=Y.joints["thumb-tip"],q=G.position.distanceTo(H.position),N=0.02,D=0.005;if(Y.inputState.pinching&&q>N+D)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&q<=N-D)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(W!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;if(W.eventsEnabled)W.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(p5)}}}if(X!==null)X.visible=K!==null;if(W!==null)W.visible=Z!==null;if(Y!==null)Y.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new m9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var FW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},N9={h:0,s:0,l:0},N8={h:0,s:0,l:0};function B$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class s0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,$J.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=$J.workingColorSpace){return this.r=J,this.g=Q,this.b=$,$J.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=$J.workingColorSpace){if(J=T5(J,1),Q=KJ(Q,0,1),$=KJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=B$(U,Z,J+0.3333333333333333),this.g=B$(U,Z,J),this.b=B$(U,Z,J-0.3333333333333333)}return $J.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)g0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],X=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:g0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else g0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=FW[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else g0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=u9(J.r),this.g=u9(J.g),this.b=u9(J.b),this}copyLinearToSRGB(J){return this.r=U6(J.r),this.g=U6(J.g),this.b=U6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return $J.workingToColorSpace(xJ.copy(this),J),Math.round(KJ(xJ.r*255,0,255))*65536+Math.round(KJ(xJ.g*255,0,255))*256+Math.round(KJ(xJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=$J.workingColorSpace){$J.workingToColorSpace(xJ.copy(this),Q);let{r:$,g:K,b:Z}=xJ,U=Math.max($,K,Z),X=Math.min($,K,Z),W,Y,G=(X+U)/2;if(X===U)W=0,Y=0;else{let H=U-X;switch(Y=G<=0.5?H/(U+X):H/(2-U-X),U){case $:W=(K-Z)/H+(K<Z?6:0);break;case K:W=(Z-$)/H+2;break;case Z:W=($-K)/H+4;break}W/=6}return J.h=W,J.s=Y,J.l=G,J}getRGB(J,Q=$J.workingColorSpace){return $J.workingToColorSpace(xJ.copy(this),Q),J.r=xJ.r,J.g=xJ.g,J.b=xJ.b,J}getStyle(J="srgb"){$J.workingToColorSpace(xJ.copy(this),J);let{r:Q,g:$,b:K}=xJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(N9),this.setHSL(N9.h+J,N9.s+Q,N9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(N9),J.getHSL(N8),N9.s===0)N9.h=N8.h;if(N8.s===0)N8.h=N9.h;let $=O$(N9.h,N8.h,Q),K=O$(N9.s,N8.s,Q),Z=O$(N9.l,N8.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var xJ=new s0;s0.NAMES=FW;class FQ extends aJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new K8,this.environmentIntensity=1,this.environmentRotation=new K8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var q9=new u,h9=new u,I$=new u,x9=new u,c8=new u,n8=new u,cU=new u,k$=new u,C$=new u,w$=new u,A$=new zJ,_$=new zJ,P$=new zJ;class I9{constructor(J=new u,Q=new u,$=new u){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),q9.subVectors(J,Q),K.cross(q9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){q9.subVectors(K,Q),h9.subVectors($,Q),I$.subVectors(J,Q);let U=q9.dot(q9),X=q9.dot(h9),W=q9.dot(I$),Y=h9.dot(h9),G=h9.dot(I$),H=U*Y-X*X;if(H===0)return Z.set(0,0,0),null;let q=1/H,N=(Y*W-X*G)*q,D=(U*G-X*W)*q;return Z.set(1-N-D,D,N)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,x9)===null)return!1;return x9.x>=0&&x9.y>=0&&x9.x+x9.y<=1}static getInterpolation(J,Q,$,K,Z,U,X,W){if(this.getBarycoord(J,Q,$,K,x9)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(Z,x9.x),W.addScaledVector(U,x9.y),W.addScaledVector(X,x9.z),W}static getInterpolatedAttribute(J,Q,$,K,Z,U){return A$.setScalar(0),_$.setScalar(0),P$.setScalar(0),A$.fromBufferAttribute(J,Q),_$.fromBufferAttribute(J,$),P$.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(A$,Z.x),U.addScaledVector(_$,Z.y),U.addScaledVector(P$,Z.z),U}static isFrontFacing(J,Q,$,K){return q9.subVectors($,Q),h9.subVectors(J,Q),q9.cross(h9).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return q9.subVectors(this.c,this.b),h9.subVectors(this.a,this.b),q9.cross(h9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return I9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return I9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return I9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return I9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return I9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,X;c8.subVectors(K,$),n8.subVectors(Z,$),k$.subVectors(J,$);let W=c8.dot(k$),Y=n8.dot(k$);if(W<=0&&Y<=0)return Q.copy($);C$.subVectors(J,K);let G=c8.dot(C$),H=n8.dot(C$);if(G>=0&&H<=G)return Q.copy(K);let q=W*H-G*Y;if(q<=0&&W>=0&&G<=0&&W-G>0)return U=W/(W-G),Q.copy($).addScaledVector(c8,U);w$.subVectors(J,Z);let N=c8.dot(w$),D=n8.dot(w$);if(D>=0&&N<=D)return Q.copy(Z);let F=N*Y-W*D;if(F<=0&&Y>=0&&D<=0)return X=Y/(Y-D),Q.copy($).addScaledVector(n8,X);let z=G*D-N*H;if(z<=0&&H-G>=0&&N-D>=0)return cU.subVectors(Z,K),X=(H-G)/(H-G+(N-D)),Q.copy(K).addScaledVector(cU,X);let O=1/(z+F+q);return U=F*O,X=q*O,Q.copy($).addScaledVector(c8,U).addScaledVector(n8,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class I8{constructor(J=new u(1/0,1/0,1/0),Q=new u(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(D9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(D9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=D9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let U=0,X=Z.count;U<X;U++){if(J.isMesh===!0)J.getVertexPosition(U,D9);else D9.fromBufferAttribute(Z,U);D9.applyMatrix4(J.matrixWorld),this.expandByPoint(D9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();B7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();B7.copy($.boundingBox)}B7.applyMatrix4(J.matrixWorld),this.union(B7)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,D9),D9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(P6),I7.subVectors(this.max,P6),s8.subVectors(J.a,P6),i8.subVectors(J.b,P6),o8.subVectors(J.c,P6),!T$(m5,s8,i8,o8,I7))return!1;J8.subVectors(i8,s8),Q8.subVectors(o8,i8),q8.subVectors(s8,o8);let Q=[0,-J8.z,J8.y,0,-Q8.z,Q8.y,0,-q8.z,q8.y,J8.z,0,-J8.x,Q8.z,0,-Q8.x,q8.z,0,-q8.x,-J8.y,J8.x,0,-Q8.y,Q8.x,0,-q8.y,q8.x,0];if(!T$(Q,s8,i8,o8,I7))return!1;return k7.crossVectors(J8,Q8),Q=[k7.x,k7.y,k7.z],T$(Q,s8,i8,o8,I7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,D9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(D9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return g9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),g9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),g9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),g9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),g9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),g9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),g9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),g9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(g9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var g9=[new u,new u,new u,new u,new u,new u,new u,new u],D9=new u,B7=new I8,s8=new u,i8=new u,o8=new u,J8=new u,Q8=new u,q8=new u,P6=new u,I7=new u,k7=new u,D8=new u,m5=[1,0,0,0,1,0,0,0,1];function T$(J,Q,$,K,Z){for(let U=0,X=J.length-3;U<=X;U+=3){D8.fromArray(J,U);let W=Z.x*Math.abs(D8.x)+Z.y*Math.abs(D8.y)+Z.z*Math.abs(D8.z),Y=Q.dot(D8),G=$.dot(D8),H=K.dot(D8);if(Math.max(-Math.max(Y,G,H),Math.min(Y,G,H))>W)return!1}return!0}var kJ=new u,C7=new o0,u5=0;class C9 extends n9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?qQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)C7.fromBufferAttribute(this,Q),C7.applyMatrix3(J),this.setXY(Q,C7.x,C7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)kJ.fromBufferAttribute(this,Q),kJ.applyMatrix3(J),this.setXYZ(Q,kJ.x,kJ.y,kJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)kJ.fromBufferAttribute(this,Q),kJ.applyMatrix4(J),this.setXYZ(Q,kJ.x,kJ.y,kJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)kJ.fromBufferAttribute(this,Q),kJ.applyNormalMatrix(J),this.setXYZ(Q,kJ.x,kJ.y,kJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)kJ.fromBufferAttribute(this,Q),kJ.transformDirection(J),this.setXYZ(Q,kJ.x,kJ.y,kJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):DW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):OW(J,this.array)}}class VQ extends C9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class EQ extends C9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class jJ extends C9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var l5=new I8,T6=new u,S$=new u;class k8{constructor(J=new u,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else l5.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;T6.subVectors(J,this.center);let Q=T6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(T6,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else S$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(T6.copy(J.center).add(S$)),this.expandByPoint(T6.copy(J.center).sub(S$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var d5=0,Q9=new VJ,j$=new aJ,a8=new u,oJ=new I8,S6=new I8,M9=new u,w7=new u,A7=new u;class lJ extends n9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d5++}),this.uuid=B8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((A5(J))?EQ:VQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new c0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return Q9.makeRotationFromQuaternion(J),this.applyMatrix4(Q9),this}rotateX(J){return Q9.makeRotationX(J),this.applyMatrix4(Q9),this}rotateY(J){return Q9.makeRotationY(J),this.applyMatrix4(Q9),this}rotateZ(J){return Q9.makeRotationZ(J),this.applyMatrix4(Q9),this}translate(J,Q,$){return Q9.makeTranslation(J,Q,$),this.applyMatrix4(Q9),this}scale(J,Q,$){return Q9.makeScale(J,Q,$),this.applyMatrix4(Q9),this}lookAt(J){return j$.lookAt(J),j$.updateMatrix(),this.applyMatrix4(j$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a8).negate(),this.translate(a8.x,a8.y,a8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new jJ($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)g0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new I8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new u(-1/0,-1/0,-1/0),new u(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(oJ.setFromBufferAttribute(Z),this.morphTargetsRelative)w7.addVectors(this.boundingBox.min,oJ.min),A7.addVectors(this.boundingBox.max,oJ.max),this.boundingBox.expandByPoint(w7),this.boundingBox.expandByPoint(A7);else this.boundingBox.expandByPoint(oJ.min),this.boundingBox.expandByPoint(oJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))x0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new k8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new u,1/0);return}if(J){let $=this.boundingSphere.center;if(oJ.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let X=Q[Z];if(S6.setFromBufferAttribute(X),this.morphTargetsRelative)w7.addVectors(oJ.min,S6.min),A7.addVectors(oJ.max,S6.max),oJ.expandByPoint(w7),oJ.expandByPoint(A7);else oJ.expandByPoint(S6.min),oJ.expandByPoint(S6.max)}oJ.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)M9.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(M9));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let X=Q[Z],W=this.morphTargetsRelative;for(let Y=0,G=X.count;Y<G;Y++){if(M9.fromBufferAttribute(X,Y),W)a8.fromBufferAttribute(J,Y),M9.add(a8);K=Math.max(K,$.distanceToSquared(M9))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))x0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){x0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,U=this.getAttribute("tangent");if(U===void 0||U.count!==$.count)U=new C9(new Float32Array(4*$.count),4),this.setAttribute("tangent",U);let X=[],W=[],Y=new Uint8Array($.count);for(let B=0;B<$.count;B++)X[B]=new u,W[B]=new u;let G=new u,H=new u,q=new u,N=new o0,D=new o0,F=new o0,z=new u,O=new u;function V(B,_,S){Y[B]=Y[_]=Y[S]=1,G.fromBufferAttribute($,B),H.fromBufferAttribute($,_),q.fromBufferAttribute($,S),N.fromBufferAttribute(Z,B),D.fromBufferAttribute(Z,_),F.fromBufferAttribute(Z,S),H.sub(G),q.sub(G),D.sub(N),F.sub(N);let T=1/(D.x*F.y-F.x*D.y);if(!isFinite(T))return;z.copy(H).multiplyScalar(F.y).addScaledVector(q,-D.y).multiplyScalar(T),O.copy(q).multiplyScalar(D.x).addScaledVector(H,-F.x).multiplyScalar(T),X[B].add(z),X[_].add(z),X[S].add(z),W[B].add(O),W[_].add(O),W[S].add(O)}let M=this.groups;if(M.length===0)M=[{start:0,count:J.count}];for(let B=0,_=M.length;B<_;++B){let S=M[B],T=S.start,p=S.count;for(let y=T,h=Math.min(J.count,T+p);y<h;y+=3)V(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let k=new u,I=new u,C=new u,A=new u;function E(B){C.fromBufferAttribute(K,B),A.copy(C);let _=X[B];if(k.copy(_),k.sub(C.multiplyScalar(C.dot(_))).normalize(),k.lengthSq()===0){if(Math.abs(A.x)<0.9)k.set(1,0,0);else k.set(0,1,0);k.crossVectors(A,k).normalize()}I.crossVectors(A,_);let T=I.dot(W[B])<0?-1:1;U.setXYZW(B,k.x,k.y,k.z,T)}for(let B=0,_=$.count;B<_;++B)if(Y[B])E(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new C9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,N=$.count;q<N;q++)$.setXYZ(q,0,0,0);let K=new u,Z=new u,U=new u,X=new u,W=new u,Y=new u,G=new u,H=new u;if(J)for(let q=0,N=J.count;q<N;q+=3){let D=J.getX(q+0),F=J.getX(q+1),z=J.getX(q+2);K.fromBufferAttribute(Q,D),Z.fromBufferAttribute(Q,F),U.fromBufferAttribute(Q,z),G.subVectors(U,Z),H.subVectors(K,Z),G.cross(H),X.fromBufferAttribute($,D),W.fromBufferAttribute($,F),Y.fromBufferAttribute($,z),X.add(G),W.add(G),Y.add(G),$.setXYZ(D,X.x,X.y,X.z),$.setXYZ(F,W.x,W.y,W.z),$.setXYZ(z,Y.x,Y.y,Y.z)}else for(let q=0,N=Q.count;q<N;q+=3)K.fromBufferAttribute(Q,q+0),Z.fromBufferAttribute(Q,q+1),U.fromBufferAttribute(Q,q+2),G.subVectors(U,Z),H.subVectors(K,Z),G.cross(H),$.setXYZ(q+0,G.x,G.y,G.z),$.setXYZ(q+1,G.x,G.y,G.z),$.setXYZ(q+2,G.x,G.y,G.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)M9.fromBufferAttribute(J,Q),M9.normalize(),J.setXYZ(Q,M9.x,M9.y,M9.z)}toNonIndexed(){function J(X,W){let{array:Y,itemSize:G,normalized:H}=X,q=new Y.constructor(W.length*G),N=0,D=0;for(let F=0,z=W.length;F<z;F++){if(X.isInterleavedBufferAttribute)N=W[F]*X.data.stride+X.offset;else N=W[F]*G;for(let O=0;O<G;O++)q[D++]=Y[N++]}return new C9(q,G,H)}if(this.index===null)return g0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new lJ,$=this.index.array,K=this.attributes;for(let X in K){let W=K[X],Y=J(W,$);Q.setAttribute(X,Y)}let Z=this.morphAttributes;for(let X in Z){let W=[],Y=Z[X];for(let G=0,H=Y.length;G<H;G++){let q=Y[G],N=J(q,$);W.push(N)}Q.morphAttributes[X]=W}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let X=0,W=U.length;X<W;X++){let Y=U[X];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let W=this.parameters;for(let Y in W)if(W[Y]!==void 0)J[Y]=W[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let W in $){let Y=$[W];J.data.attributes[W]=Y.toJSON(J.data)}let K={},Z=!1;for(let W in this.morphAttributes){let Y=this.morphAttributes[W],G=[];for(let H=0,q=Y.length;H<q;H++){let N=Y[H];G.push(N.toJSON(J.data))}if(G.length>0)K[W]=G,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let Y in K){let G=K[Y];this.setAttribute(Y,G.clone(Q))}let Z=J.morphAttributes;for(let Y in Z){let G=[],H=Z[Y];for(let q=0,N=H.length;q<N;q++)G.push(H[q].clone(Q));this.morphAttributes[Y]=G}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let Y=0,G=U.length;Y<G;Y++){let H=U[Y];this.addGroup(H.start,H.count,H.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let W=J.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cK{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=B8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=nU(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=nU(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function nU(J){if(J.buffer._uuid===void 0)J.buffer._uuid=B8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var uJ=new u;class h6{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?qQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)uJ.fromBufferAttribute(this,Q),uJ.applyMatrix4(J),this.setXYZ(Q,uJ.x,uJ.y,uJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)uJ.fromBufferAttribute(this,Q),uJ.applyNormalMatrix(J),this.setXYZ(Q,uJ.x,uJ.y,uJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)uJ.fromBufferAttribute(this,Q),uJ.transformDirection(J),this.setXYZ(Q,uJ.x,uJ.y,uJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){y6("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new C9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new h6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){y6("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):DW(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):OW(J,this.data.array)}}var v$=new u,c5=new u,n5=new c0;class B9{constructor(J=new u(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=v$.subVectors($,Q).cross(c5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(v$),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(U<0||U>1))return null;return Q.copy(J.start).addScaledVector(K,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||n5.getNormalMatrix(J),K=this.coplanarPoint(v$).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var s5=0;class i9 extends n9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:s5++}),this.uuid=B8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new s0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){g0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){g0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let X in Z){let W=Z[X];delete W.metadata,U.push(W)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new s0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new B9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new o0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new o0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class Z9 extends i9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new s0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var r8,j6=new u,t8=new u,e8=new u,J6=new o0,v6=new o0,VW=new VJ,_7=new u,f6=new u,P7=new u,sU=new o0,f$=new o0,iU=new o0;class F9 extends aJ{constructor(J=new Z9){super();if(this.isSprite=!0,this.type="Sprite",r8===void 0){r8=new lJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new cK(Q,5);r8.setIndex([0,1,2,0,2,3]),r8.setAttribute("position",new h6($,3,0,!1)),r8.setAttribute("uv",new h6($,2,3,!1))}this.geometry=r8,this.material=J,this.center=new o0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)x0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(t8.setFromMatrixScale(this.matrixWorld),VW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),e8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)t8.multiplyScalar(-e8.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let U=this.center;T7(_7.set(-0.5,-0.5,0),e8,U,t8,K,Z),T7(f6.set(0.5,-0.5,0),e8,U,t8,K,Z),T7(P7.set(0.5,0.5,0),e8,U,t8,K,Z),sU.set(0,0),f$.set(1,0),iU.set(1,1);let X=J.ray.intersectTriangle(_7,f6,P7,!1,j6);if(X===null){if(T7(f6.set(-0.5,0.5,0),e8,U,t8,K,Z),f$.set(0,1),X=J.ray.intersectTriangle(_7,P7,f6,!1,j6),X===null)return}let W=J.ray.origin.distanceTo(j6);if(W<J.near||W>J.far)return;Q.push({distance:W,point:j6.clone(),uv:I9.getInterpolation(j6,_7,f6,P7,sU,f$,iU,new o0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function T7(J,Q,$,K,Z,U){if(J6.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)v6.x=U*J6.x-Z*J6.y,v6.y=Z*J6.x+U*J6.y;else v6.copy(J6);J.copy(Q),J.x+=v6.x,J.y+=v6.y,J.applyMatrix4(VW)}var p9=new u,b$=new u,S7=new u,j7=new u;class c6{constructor(J=new u,Q=new u(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,p9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=p9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return p9.copy(this.origin).addScaledVector(this.direction,Q),p9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){b$.copy(J).add(Q).multiplyScalar(0.5),S7.copy(Q).sub(J).normalize(),j7.copy(this.origin).sub(b$);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(S7),X=j7.dot(this.direction),W=-j7.dot(S7),Y=j7.lengthSq(),G=Math.abs(1-U*U),H,q,N,D;if(G>0)if(H=U*W-X,q=U*X-W,D=Z*G,H>=0)if(q>=-D)if(q<=D){let F=1/G;H*=F,q*=F,N=H*(H+U*q+2*X)+q*(U*H+q+2*W)+Y}else q=Z,H=Math.max(0,-(U*q+X)),N=-H*H+q*(q+2*W)+Y;else q=-Z,H=Math.max(0,-(U*q+X)),N=-H*H+q*(q+2*W)+Y;else if(q<=-D)H=Math.max(0,-(-U*Z+X)),q=H>0?-Z:Math.min(Math.max(-Z,-W),Z),N=-H*H+q*(q+2*W)+Y;else if(q<=D)H=0,q=Math.min(Math.max(-Z,-W),Z),N=q*(q+2*W)+Y;else H=Math.max(0,-(U*Z+X)),q=H>0?Z:Math.min(Math.max(-Z,-W),Z),N=-H*H+q*(q+2*W)+Y;else q=U>0?-Z:Z,H=Math.max(0,-(U*q+X)),N=-H*H+q*(q+2*W)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,H);if(K)K.copy(b$).addScaledVector(S7,q);return N}intersectSphere(J,Q){if(J.radius<0)return null;p9.subVectors(J.center,this.origin);let $=p9.dot(this.direction),K=p9.dot(p9)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),X=$-U,W=$+U;if(W<0)return null;if(X<0)return this.at(W,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,X,W,Y=1/this.direction.x,G=1/this.direction.y,H=1/this.direction.z,q=this.origin;if(Y>=0)$=(J.min.x-q.x)*Y,K=(J.max.x-q.x)*Y;else $=(J.max.x-q.x)*Y,K=(J.min.x-q.x)*Y;if(G>=0)Z=(J.min.y-q.y)*G,U=(J.max.y-q.y)*G;else Z=(J.max.y-q.y)*G,U=(J.min.y-q.y)*G;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(H>=0)X=(J.min.z-q.z)*H,W=(J.max.z-q.z)*H;else X=(J.max.z-q.z)*H,W=(J.min.z-q.z)*H;if($>W||X>K)return null;if(X>$||$!==$)$=X;if(W<K||K!==K)K=W;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,p9)!==null}intersectTriangle(J,Q,$,K,Z){let U=this.origin,X=this.direction,W=X.x,Y=X.y,G=X.z,H=J.x-U.x,q=J.y-U.y,N=J.z-U.z,D=Q.x-U.x,F=Q.y-U.y,z=Q.z-U.z,O=$.x-U.x,V=$.y-U.y,M=$.z-U.z,k=Math.abs(W),I=Math.abs(Y),C=Math.abs(G),A,E,B,_,S,T,p,y,h,n,o,x;if(k>=I&&k>=C)if(B=W,T=H,h=D,x=O,W>=0)A=Y,E=G,_=q,S=N,p=F,y=z,n=V,o=M;else A=G,E=Y,_=N,S=q,p=z,y=F,n=M,o=V;else if(I>=C)if(B=Y,T=q,h=F,x=V,Y>=0)A=G,E=W,_=N,S=H,p=z,y=D,n=M,o=O;else A=W,E=G,_=H,S=N,p=D,y=z,n=O,o=M;else if(B=G,T=N,h=z,x=M,G>=0)A=W,E=Y,_=H,S=q,p=D,y=F,n=O,o=V;else A=Y,E=W,_=q,S=H,p=F,y=D,n=V,o=O;if(B===0)return null;let Q0=A/B,d=E/B,J0=1/B,M0=_-Q0*T,Y0=S-d*T,i=p-Q0*h,f=y-d*h,v=n-Q0*x,r=o-d*x,W0=v*f-r*i,e=M0*r-Y0*v,Z0=i*Y0-f*M0;if(K){if(W0<0||e<0||Z0<0)return null}else if((W0<0||e<0||Z0<0)&&(W0>0||e>0||Z0>0))return null;let R0=W0+e+Z0;if(R0===0)return null;let V0=J0*(W0*T+e*h+Z0*x);if(R0>0?V0<0:V0>0)return null;return this.at(V0/R0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sJ extends i9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new s0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new K8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var oU=new VJ,O8=new c6,v7=new k8,aU=new u,f7=new u,b7=new u,y7=new u,rU=new u,tU=new u,eU=new u,h7=new o0,x7=new o0,g7=new o0,y$=new zJ,p7=new zJ,JX=new u,m7=new u;class MJ extends aJ{constructor(J=new lJ,Q=new sJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let X=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=Z}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let K=this.geometry,Z=K.attributes[J],U=K.morphAttributes[J],X=K.morphTargetsRelative;$.fromBufferAttribute(Z,Q);let W=this.morphTargetInfluences;if(U&&W){p7.setScalar(0);for(let Y=0,G=U.length;Y<G;Y++){let H=W[Y];if(H===0)continue;if(y$.fromBufferAttribute(U[Y],Q),X)p7.addScaledVector(y$,H);else p7.addScaledVector(y$.sub($),H)}$.add(p7)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(v7.copy($.boundingSphere),v7.applyMatrix4(Z),O8.copy(J.ray).recast(J.near),v7.containsPoint(O8.origin)===!1){if(O8.intersectSphere(v7,aU)===null)return;if(O8.origin.distanceToSquared(aU)>(J.far-J.near)**2)return}if(oU.copy(Z).invert(),O8.copy(J.ray).applyMatrix4(oU),$.boundingBox!==null){if(O8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,O8)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,X=Z.index,W=Z.attributes.position,Y=Z.attributes.uv,G=Z.attributes.uv1,H=Z.attributes.normal,q=Z.groups,N=Z.drawRange;if(X!==null)if(Array.isArray(U))for(let D=0,F=q.length;D<F;D++){let z=q[D],O=U[z.materialIndex],V=Math.max(z.start,N.start),M=Math.min(X.count,Math.min(z.start+z.count,N.start+N.count));for(let k=V,I=M;k<I;k+=3){let C=X.getX(k),A=X.getX(k+1),E=X.getX(k+2);if(K=u7(this,O,J,$,Y,G,H,C,A,E),K)K.faceIndex=Math.floor(k/3),K.face.materialIndex=z.materialIndex,Q.push(K)}}else{let D=Math.max(0,N.start),F=Math.min(X.count,N.start+N.count);for(let z=D,O=F;z<O;z+=3){let V=X.getX(z),M=X.getX(z+1),k=X.getX(z+2);if(K=u7(this,U,J,$,Y,G,H,V,M,k),K)K.faceIndex=Math.floor(z/3),Q.push(K)}}else if(W!==void 0)if(Array.isArray(U))for(let D=0,F=q.length;D<F;D++){let z=q[D],O=U[z.materialIndex],V=Math.max(z.start,N.start),M=Math.min(W.count,Math.min(z.start+z.count,N.start+N.count));for(let k=V,I=M;k<I;k+=3){let C=k,A=k+1,E=k+2;if(K=u7(this,O,J,$,Y,G,H,C,A,E),K)K.faceIndex=Math.floor(k/3),K.face.materialIndex=z.materialIndex,Q.push(K)}}else{let D=Math.max(0,N.start),F=Math.min(W.count,N.start+N.count);for(let z=D,O=F;z<O;z+=3){let V=z,M=z+1,k=z+2;if(K=u7(this,U,J,$,Y,G,H,V,M,k),K)K.faceIndex=Math.floor(z/3),Q.push(K)}}}}function i5(J,Q,$,K,Z,U,X,W){let Y;if(Q.side===1)Y=K.intersectTriangle(X,U,Z,!0,W);else Y=K.intersectTriangle(Z,U,X,Q.side===0,W);if(Y===null)return null;m7.copy(W),m7.applyMatrix4(J.matrixWorld);let G=$.ray.origin.distanceTo(m7);if(G<$.near||G>$.far)return null;return{distance:G,point:m7.clone(),object:J}}function u7(J,Q,$,K,Z,U,X,W,Y,G){J.getVertexAttribute("position",W,f7),J.getVertexAttribute("position",Y,b7),J.getVertexAttribute("position",G,y7);let H=i5(J,Q,$,K,f7,b7,y7,JX);if(H){let q=new u;if(I9.getBarycoord(JX,f7,b7,y7,q),Z)J.getVertexAttribute("uv",W,h7),J.getVertexAttribute("uv",Y,x7),J.getVertexAttribute("uv",G,g7),H.uv=new o0().addScaledVector(h7,q.x).addScaledVector(x7,q.y).addScaledVector(g7,q.z);if(U)J.getVertexAttribute("uv1",W,h7),J.getVertexAttribute("uv1",Y,x7),J.getVertexAttribute("uv1",G,g7),H.uv1=new o0().addScaledVector(h7,q.x).addScaledVector(x7,q.y).addScaledVector(g7,q.z);if(X){if(J.getVertexAttribute("normal",W,rU),J.getVertexAttribute("normal",Y,tU),J.getVertexAttribute("normal",G,eU),H.normal=new u().addScaledVector(rU,q.x).addScaledVector(tU,q.y).addScaledVector(eU,q.z),H.normal.dot(K.direction)>0)H.normal.multiplyScalar(-1)}let N={a:W,b:Y,c:G,normal:new u,materialIndex:0};I9.getNormal(f7,b7,y7,N.normal),H.face=N,H.barycoord=q}return H}class nK extends SJ{constructor(J=null,Q=1,$=1,K,Z,U,X,W,Y=1003,G=1003,H,q){super(null,U,X,W,Y,G,K,Z,H,q);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var F8=new k8,o5=new o0(0.5,0.5),l7=new u;class Y6{constructor(J=new B9,Q=new B9,$=new B9,K=new B9,Z=new B9,U=new B9){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(K),X[4].copy(Z),X[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,U=Z[0],X=Z[1],W=Z[2],Y=Z[3],G=Z[4],H=Z[5],q=Z[6],N=Z[7],D=Z[8],F=Z[9],z=Z[10],O=Z[11],V=Z[12],M=Z[13],k=Z[14],I=Z[15];if(K[0].setComponents(Y-U,N-G,O-D,I-V).normalize(),K[1].setComponents(Y+U,N+G,O+D,I+V).normalize(),K[2].setComponents(Y+X,N+H,O+F,I+M).normalize(),K[3].setComponents(Y-X,N-H,O-F,I-M).normalize(),$)K[4].setComponents(W,q,z,k).normalize(),K[5].setComponents(Y-W,N-q,O-z,I-k).normalize();else if(K[4].setComponents(Y-W,N-q,O-z,I-k).normalize(),Q===2000)K[5].setComponents(Y+W,N+q,O+z,I+k).normalize();else if(Q===2001)K[5].setComponents(W,q,z,k).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();F8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();F8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(F8)}intersectsSprite(J){F8.center.set(0,0,0);let Q=o5.distanceTo(J.center);return F8.radius=0.7071067811865476+Q,F8.applyMatrix4(J.matrixWorld),this.intersectsSphere(F8)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(l7.x=K.normal.x>0?J.max.x:J.min.x,l7.y=K.normal.y>0?J.max.y:J.min.y,l7.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(l7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var QX=new VJ;class zQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if(QX.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new Y6;$[K].setFromProjectionMatrix(QX,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new Y6;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new zQ().copy(this)}}class n6 extends i9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new s0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var JQ=new u,QQ=new u,$X=new VJ,b6=new c6,d7=new k8,h$=new u,KX=new u;class sK extends aJ{constructor(J=new lJ,Q=new n6){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let K=1,Z=Q.count;K<Z;K++)JQ.fromBufferAttribute(Q,K-1),QQ.fromBufferAttribute(Q,K),$[K]=$[K-1],$[K]+=JQ.distanceTo(QQ);J.setAttribute("lineDistance",new jJ($,1))}else g0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Line.threshold,U=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(d7.copy($.boundingSphere),d7.applyMatrix4(K),d7.radius+=Z,J.ray.intersectsSphere(d7)===!1)return;$X.copy(K).invert(),b6.copy(J.ray).applyMatrix4($X);let X=Z/K.getMaxScaleOnAxis(),W=X*X,Y=this.isLineSegments?2:1,G=$.index,q=$.attributes.position;if(G!==null){let N=Math.max(0,U.start),D=Math.min(G.count,U.start+U.count);for(let F=N,z=D-1;F<z;F+=Y){let O=G.getX(F),V=G.getX(F+1),M=c7(this,J,b6,W,O,V,F);if(M)Q.push(M)}if(this.isLineLoop){let F=G.getX(D-1),z=G.getX(N),O=c7(this,J,b6,W,F,z,D-1);if(O)Q.push(O)}}else{let N=Math.max(0,U.start),D=Math.min(q.count,U.start+U.count);for(let F=N,z=D-1;F<z;F+=Y){let O=c7(this,J,b6,W,F,F+1,F);if(O)Q.push(O)}if(this.isLineLoop){let F=c7(this,J,b6,W,D-1,N,D-1);if(F)Q.push(F)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let X=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=Z}}}}}function c7(J,Q,$,K,Z,U,X){let W=J.geometry.attributes.position;if(JQ.fromBufferAttribute(W,Z),QQ.fromBufferAttribute(W,U),$.distanceSqToSegment(JQ,QQ,h$,KX)>K)return;h$.applyMatrix4(J.matrixWorld);let G=Q.ray.origin.distanceTo(h$);if(G<Q.near||G>Q.far)return;return{distance:G,point:KX.clone().applyMatrix4(J.matrixWorld),index:X,face:null,faceIndex:null,barycoord:null,object:J}}var ZX=new u,UX=new u;class RQ extends sK{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let K=0,Z=Q.count;K<Z;K+=2)ZX.fromBufferAttribute(Q,K),UX.fromBufferAttribute(Q,K+1),$[K]=K===0?0:$[K-1],$[K+1]=$[K]+ZX.distanceTo(UX);J.setAttribute("lineDistance",new jJ($,1))}else g0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class s6 extends i9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new s0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var XX=new VJ,x$=new c6,n7=new k8,s7=new u;class MQ extends aJ{constructor(J=new lJ,Q=new s6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,U=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(n7.copy($.boundingSphere),n7.applyMatrix4(K),n7.radius+=Z,J.ray.intersectsSphere(n7)===!1)return;XX.copy(K).invert(),x$.copy(J.ray).applyMatrix4(XX);let X=Z/K.getMaxScaleOnAxis(),W=X*X,Y=$.index,H=$.attributes.position;if(Y!==null){let q=Math.max(0,U.start),N=Math.min(Y.count,U.start+U.count);for(let D=q,F=N;D<F;D++){let z=Y.getX(D);s7.fromBufferAttribute(H,z),WX(s7,z,W,K,J,Q,this)}}else{let q=Math.max(0,U.start),N=Math.min(H.count,U.start+U.count);for(let D=q,F=N;D<F;D++)s7.fromBufferAttribute(H,D),WX(s7,D,W,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let X=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=Z}}}}}function WX(J,Q,$,K,Z,U,X){let W=x$.distanceSqToPoint(J);if(W<$){let Y=new u;x$.closestPointToPoint(J,Y),Y.applyMatrix4(K);let G=Z.ray.origin.distanceTo(Y);if(G<Z.near||G>Z.far)return;U.push({distance:G,distanceToRay:Math.sqrt(W),point:Y,index:Q,face:null,faceIndex:null,barycoord:null,object:X})}}class LQ extends SJ{constructor(J=[],Q=301,$,K,Z,U,X,W,Y,G){super(J,Q,$,K,Z,U,X,W,Y,G);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class BQ extends SJ{constructor(J,Q,$,K,Z,U,X,W,Y){super(J,Q,$,K,Z,U,X,W,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class X8 extends SJ{constructor(J,Q,$=1014,K,Z,U,X=1003,W=1003,Y,G=1026,H=1){if(G!==1026&&G!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let q={width:J,height:Q,depth:H};super(q,K,Z,U,X,W,G,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new l6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class IQ extends X8{constructor(J,Q=1014,$=301,K,Z,U=1003,X=1003,W,Y=1026){let G={width:J,height:J,depth:1},H=[G,G,G,G,G,G];super(J,J,Q,$,K,Z,U,X,W,Y);this.image=H,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class kQ extends SJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class U9 extends lJ{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let X=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let W=[],Y=[],G=[],H=[],q=0,N=0;D("z","y","x",-1,-1,$,Q,J,U,Z,0),D("z","y","x",1,-1,$,Q,-J,U,Z,1),D("x","z","y",1,1,J,$,Q,K,U,2),D("x","z","y",1,-1,J,$,-Q,K,U,3),D("x","y","z",1,-1,J,Q,$,K,Z,4),D("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(W),this.setAttribute("position",new jJ(Y,3)),this.setAttribute("normal",new jJ(G,3)),this.setAttribute("uv",new jJ(H,2));function D(F,z,O,V,M,k,I,C,A,E,B){let _=k/A,S=I/E,T=k/2,p=I/2,y=C/2,h=A+1,n=E+1,o=0,x=0,Q0=new u;for(let d=0;d<n;d++){let J0=d*S-p;for(let M0=0;M0<h;M0++){let Y0=M0*_-T;Q0[F]=Y0*V,Q0[z]=J0*M,Q0[O]=y,Y.push(Q0.x,Q0.y,Q0.z),Q0[F]=0,Q0[z]=0,Q0[O]=C>0?1:-1,G.push(Q0.x,Q0.y,Q0.z),H.push(M0/A),H.push(1-d/E),o+=1}}for(let d=0;d<E;d++)for(let J0=0;J0<A;J0++){let M0=q+J0+h*d,Y0=q+J0+h*(d+1),i=q+(J0+1)+h*(d+1),f=q+(J0+1)+h*d;W.push(M0,Y0,f),W.push(Y0,i,f),x+=6}X.addGroup(N,x,B),N+=x,q+=o}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class X9 extends lJ{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,X=Math.floor($),W=Math.floor(K),Y=X+1,G=W+1,H=J/X,q=Q/W,N=[],D=[],F=[],z=[];for(let O=0;O<G;O++){let V=O*q-U;for(let M=0;M<Y;M++){let k=M*H-Z;D.push(k,-V,0),F.push(0,0,1),z.push(M/X),z.push(1-O/W)}}for(let O=0;O<W;O++)for(let V=0;V<X;V++){let M=V+Y*O,k=V+Y*(O+1),I=V+1+Y*(O+1),C=V+1+Y*O;N.push(M,k,C),N.push(k,I,C)}this.setIndex(N),this.setAttribute("position",new jJ(D,3)),this.setAttribute("normal",new jJ(F,3)),this.setAttribute("uv",new jJ(z,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X9(J.width,J.height,J.widthSegments,J.heightSegments)}}function C8(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(YX(Z))if(Z.isRenderTargetTexture)g0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(YX(Z[0])){let U=[];for(let X=0,W=Z.length;X<W;X++)U[X]=Z[X].clone();Q[$][K]=U}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function pJ(J){let Q={};for(let $=0;$<J.length;$++){let K=C8(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function YX(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function a5(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function iK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return $J.workingColorSpace}var EW={clone:C8,merge:pJ},r5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class V9 extends i9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r5,this.fragmentShader=t5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=C8(J.uniforms),this.uniformsGroups=a5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new s0().setHex(K.value);break;case"v2":this.uniforms[$].value=new o0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new u().fromArray(K.value);break;case"v4":this.uniforms[$].value=new zJ().fromArray(K.value);break;case"m3":this.uniforms[$].value=new c0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new VJ().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class oK extends V9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class aK extends i9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class rK extends i9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function Q6(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function i7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class w8{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let X=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let X=Q[1];if(J<X)$=2,Z=X;for(let W=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===W)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let X=$+U>>>1;if(J<Q[X])U=X;else $=X+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class tK extends w8{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,X=K[Z],W=K[U];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,X=2*Q-$;break;case 2402:Z=K.length-2,X=Q+K[Z]-K[Z+1];break;default:Z=J,X=$}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,W=2*$-Q;break;case 2402:U=1,W=$+K[1]-K[0];break;default:U=J-1,W=Q}let Y=($-Q)*0.5,G=this.valueSize;this._weightPrev=Y/(Q-X),this._weightNext=Y/(W-$),this._offsetPrev=Z*G,this._offsetNext=U*G}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,X=this.valueSize,W=J*X,Y=W-X,G=this._offsetPrev,H=this._offsetNext,q=this._weightPrev,N=this._weightNext,D=($-Q)/(K-Q),F=D*D,z=F*D,O=-q*z+2*q*F-q*D,V=(1+q)*z+(-1.5-2*q)*F+(-0.5+q)*D+1,M=(-1-N)*z+(1.5+N)*F+0.5*D,k=N*z-N*F;for(let I=0;I!==X;++I)Z[I]=O*U[G+I]+V*U[Y+I]+M*U[W+I]+k*U[H+I];return Z}}class eK extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,X=this.valueSize,W=J*X,Y=W-X,G=($-Q)/(K-Q),H=1-G;for(let q=0;q!==X;++q)Z[q]=U[Y+q]*H+U[W+q]*G;return Z}}class JZ extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class QZ extends w8{interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,X=this.valueSize,W=J*X,Y=W-X,G=this.inTangents,H=this.outTangents;if(!G||!H){let D=($-Q)/(K-Q),F=1-D;for(let z=0;z!==X;++z)Z[z]=U[Y+z]*F+U[W+z]*D;return Z}let q=X*2,N=J-1;for(let D=0;D!==X;++D){let F=U[Y+D],z=U[W+D],O=N*q+D*2,V=H[O],M=H[O+1],k=J*q+D*2,I=G[k],C=G[k+1],A=JG($,Q,V,I,K);Z[D]=zW(A,F,M,C,z)}return Z}}function zW(J,Q,$,K,Z){let U=1-J;return U*U*U*Q+3*U*U*J*$+3*U*J*J*K+J*J*J*Z}function e5(J,Q,$,K,Z){let U=1-J;return 3*U*U*($-Q)+6*U*J*(K-$)+3*J*J*(Z-K)}function JG(J,Q,$,K,Z){let U=(J-Q)/(Z-Q);for(let X=0;X<8;X++){let W=zW(U,Q,$,K,Z)-J;if(Math.abs(W)<0.0000000001)break;let Y=e5(U,Q,$,K,Z);if(Math.abs(Y)<0.0000000001)break;U=Math.max(0,Math.min(1,U-W/Y))}return U}class W9{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=Q6(Q,this.TimeBufferType),this.values=Q6($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:Q6(J.times,Array),values:Q6(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(i7(J.settings))$.settings={inTangents:Q6(J.settings.inTangents,Array),outTangents:Q6(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new JZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new eK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new tK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new QZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return g0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(i7(this.settings))GX(this.settings.inTangents,J),GX(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(i7(this.settings))HX(this.settings.inTangents,J),HX(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let X=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*X,U*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)x0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)x0("KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let X=0;X!==Z;X++){let W=$[X];if(typeof W==="number"&&isNaN(W)){x0("KeyframeTrack: Time is not a valid number.",this,X,W),J=!1;break}if(U!==null&&U>W){x0("KeyframeTrack: Out of order keys.",this,X,W,U),J=!1;break}U=W}if(K!==void 0){if(P5(K))for(let X=0,W=K.length;X!==W;++X){let Y=K[X];if(isNaN(Y)){x0("KeyframeTrack: Value is not a valid number.",this,X,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let X=1;X<Z;++X){let W=!1,Y=J[X],G=J[X+1];if(Y!==G&&(X!==1||Y!==J[0]))if(!K){let H=X*$,q=H-$,N=H+$;for(let D=0;D!==$;++D){let F=Q[H+D];if(F!==Q[q+D]||F!==Q[N+D]){W=!0;break}}}else W=!0;if(W){if(X!==U){J[U]=J[X];let H=X*$,q=U*$;for(let N=0;N!==$;++N)Q[q+N]=Q[H+N]}++U}}if(Z>0){J[U]=J[Z];for(let X=Z*$,W=U*$,Y=0;Y!==$;++Y)Q[W+Y]=Q[X+Y];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,i7(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function GX(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function HX(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}W9.prototype.ValueTypeName="";W9.prototype.TimeBufferType=Float32Array;W9.prototype.ValueBufferType=Float32Array;W9.prototype.DefaultInterpolation=2301;class A8 extends W9{constructor(J,Q,$){super(J,Q,$)}}A8.prototype.ValueTypeName="bool";A8.prototype.ValueBufferType=Array;A8.prototype.DefaultInterpolation=2300;A8.prototype.InterpolantFactoryMethodLinear=void 0;A8.prototype.InterpolantFactoryMethodSmooth=void 0;class $Z extends W9{constructor(J,Q,$,K){super(J,Q,$,K)}}$Z.prototype.ValueTypeName="color";class KZ extends W9{constructor(J,Q,$,K){super(J,Q,$,K)}}KZ.prototype.ValueTypeName="number";class ZZ extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,X=this.valueSize,W=($-Q)/(K-Q),Y=J*X;for(let G=Y+X;Y!==G;Y+=4)s9.slerpFlat(Z,0,U,Y-X,U,Y,W);return Z}}class CQ extends W9{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new ZZ(this.times,this.values,this.getValueSize(),J)}}CQ.prototype.ValueTypeName="quaternion";CQ.prototype.InterpolantFactoryMethodSmooth=void 0;class _8 extends W9{constructor(J,Q,$){super(J,Q,$)}}_8.prototype.ValueTypeName="string";_8.prototype.ValueBufferType=Array;_8.prototype.DefaultInterpolation=2300;_8.prototype.InterpolantFactoryMethodLinear=void 0;_8.prototype.InterpolantFactoryMethodSmooth=void 0;class UZ extends W9{constructor(J,Q,$,K){super(J,Q,$,K)}}UZ.prototype.ValueTypeName="vector";var t7={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(NX(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(NX(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function NX(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class XZ{constructor(J,Q,$){let K=this,Z=!1,U=0,X=0,W=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(G){if(X++,Z===!1){if(K.onStart!==void 0)K.onStart(G,U,X)}Z=!0},this.itemEnd=function(G){if(U++,K.onProgress!==void 0)K.onProgress(G,U,X);if(U===X){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(G){if(K.onError!==void 0)K.onError(G)},this.resolveURL=function(G){if(G=G.normalize("NFC"),W)return W(G);return G},this.setURLModifier=function(G){return W=G,this},this.addHandler=function(G,H){return Y.push(G,H),this},this.removeHandler=function(G){let H=Y.indexOf(G);if(H!==-1)Y.splice(H,2);return this},this.getHandler=function(G){for(let H=0,q=Y.length;H<q;H+=2){let N=Y[H],D=Y[H+1];if(N.global)N.lastIndex=0;if(N.test(G))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var RW=new XZ;class i6{constructor(J){if(this.manager=J!==void 0?J:RW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}i6.DEFAULT_MATERIAL_NAME="__DEFAULT";var $6=new WeakMap;class WZ extends i6{constructor(J){super(J)}load(J,Q,$,K){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,U=t7.get(`image:${J}`);if(U!==void 0){if(U.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(U);Z.manager.itemEnd(J)},0);else{let H=$6.get(U);if(H===void 0)H=[],$6.set(U,H);H.push({onLoad:Q,onError:K})}return U}let X=X6("img");function W(){if(G(),Q)Q(this);let H=$6.get(this)||[];for(let q=0;q<H.length;q++){let N=H[q];if(N.onLoad)N.onLoad(this)}$6.delete(this),Z.manager.itemEnd(J)}function Y(H){if(G(),K)K(H);t7.remove(`image:${J}`);let q=$6.get(this)||[];for(let N=0;N<q.length;N++){let D=q[N];if(D.onError)D.onError(H)}$6.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function G(){X.removeEventListener("load",W,!1),X.removeEventListener("error",Y,!1)}if(X.addEventListener("load",W,!1),X.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)X.crossOrigin=this.crossOrigin}return t7.add(`image:${J}`,X),Z.manager.itemStart(J),X.fetchPriority=this.priority,X.src=J,X}}class wQ extends i6{constructor(J){super(J)}load(J,Q,$,K){let Z=new SJ,U=new WZ(this.manager);return U.setPriority(this.priority),U.setCache(this.cache),U.setCrossOrigin(this.crossOrigin),U.setPath(this.path),U.load(J,function(X){if(Z.image=X,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,K),Z}}var o7=new u,a7=new s9,L9=new u;class AQ extends aJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new VJ,this.projectionMatrix=new VJ,this.projectionMatrixInverse=new VJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(o7,a7,L9),L9.x===1&&L9.y===1&&L9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(o7,a7,L9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let K=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(o7,a7,L9),L9.x===1&&L9.y===1&&L9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(o7,a7,L9.set(1,1,1)).invert();return K}clone(){return new this.constructor().copy(this)}}var $8=new u,qX=new o0,DX=new o0;class cJ extends AQ{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=e7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(D$*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return e7*2*Math.atan(Math.tan(D$*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){$8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set($8.x,$8.y).multiplyScalar(-J/$8.z),$8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set($8.x,$8.y).multiplyScalar(-J/$8.z)}getViewSize(J,Q){return this.getViewBounds(J,qX,DX),Q.subVectors(DX,qX)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(D$*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:Y}=U;Z+=U.offsetX*K/W,Q-=U.offsetY*$/Y,K*=U.width/W,$*=U.height/Y}let X=this.filmOffset;if(X!==0)Z+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class YZ extends AQ{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,X=K+Q,W=K-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,G=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=Y*this.view.offsetX,U=Z+Y*this.view.width,X-=G*this.view.offsetY,W=X-G*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,X,W,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var K6=-90,Z6=1;class o6 extends aJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new cJ(K6,Z6,J,Q);K.layers=this.layers,this.add(K);let Z=new cJ(K6,Z6,J,Q);Z.layers=this.layers,this.add(Z);let U=new cJ(K6,Z6,J,Q);U.layers=this.layers,this.add(U);let X=new cJ(K6,Z6,J,Q);X.layers=this.layers,this.add(X);let W=new cJ(K6,Z6,J,Q);W.layers=this.layers,this.add(W);let Y=new cJ(K6,Z6,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,X,W]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,X,W,Y,G]=this.children,H=J.getRenderTarget(),q=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let z=!1;if(J.isWebGLRenderer===!0)z=J.state.buffers.depth.getReversed();else z=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,2,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,4,K),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=F,J.setRenderTarget($,5,K),z&&J.autoClear===!1)J.clearDepth();J.render(Q,G),J.setRenderTarget(H,q,N),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class GZ extends cJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var HZ="\\[\\]\\.:\\/",QG=new RegExp("["+HZ+"]","g"),NZ="[^"+HZ+"]",$G="[^"+HZ.replace("\\.","")+"]",KG=/((?:WC+[\/:])*)/.source.replace("WC",NZ),ZG=/(WCOD+)?/.source.replace("WCOD",$G),UG=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",NZ),XG=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",NZ),WG=new RegExp("^"+KG+ZG+UG+XG+"$"),YG=["material","materials","bones","map"],r7=["__proto__","constructor","prototype"];class MW{constructor(J,Q,$){let K=$||YJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class YJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||YJ.parseTrackName(Q),this.node=YJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new YJ(J,Q,$);else return new YJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(QG,"")}static parseTrackName(J){let Q=WG.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(YG.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let X=Z[U];if(X.name===Q||X.uuid===Q)return X;let W=$(X.children);if(W)return W}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=YJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){g0("PropertyBinding: No target node found for track: "+this.path+".");return}if(r7.includes($)||r7.includes(Q.objectIndex)||r7.includes(K)||r7.includes(Z)){x0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){x0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){x0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let G=0;G<J.length;G++)if(J[G].name===Y){Y=G;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){x0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){x0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){x0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let U=J[K];if(U===void 0){let Y=Q.nodeName;x0("PropertyBinding: Trying to update property for track: "+Y+"."+K+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}if(U[Z]===void 0){x0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}W=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))W=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}YJ.Composite=MW;YJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};YJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};YJ.prototype.GetterByBindingType=[YJ.prototype._getValue_direct,YJ.prototype._getValue_array,YJ.prototype._getValue_arrayElement,YJ.prototype._getValue_toArray];YJ.prototype.SetterByBindingTypeAndVersioning=[[YJ.prototype._setValue_direct,YJ.prototype._setValue_direct_setNeedsUpdate,YJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_array,YJ.prototype._setValue_array_setNeedsUpdate,YJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_arrayElement,YJ.prototype._setValue_arrayElement_setNeedsUpdate,YJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_fromArray,YJ.prototype._setValue_fromArray_setNeedsUpdate,YJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wV=new Float32Array(1);class LW{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}function qZ(J,Q,$,K){let Z=GG(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function GG(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)g0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function lW(){let J=null,Q=!1,$=null,K=null;function Z(U,X){K=J.requestAnimationFrame(Z),$(U,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function HG(J){let Q=new WeakMap;function $(Y,G){let{array:H,usage:q}=Y,N=H.byteLength,D=J.createBuffer();J.bindBuffer(G,D),J.bufferData(G,H,q),Y.onUploadCallback();let F;if(H instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&H instanceof Float16Array)F=J.HALF_FLOAT;else if(H instanceof Uint16Array)F=J.UNSIGNED_SHORT;else if(H instanceof Int16Array)F=J.SHORT;else if(H instanceof Uint32Array)F=J.UNSIGNED_INT;else if(H instanceof Int32Array)F=J.INT;else if(H instanceof Int8Array)F=J.BYTE;else if(H instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:D,type:F,bytesPerElement:H.BYTES_PER_ELEMENT,version:Y.version,size:N}}function K(Y,G,H){let{array:q,updateRanges:N}=G;if(J.bindBuffer(H,Y),N.length===0)J.bufferSubData(H,0,q);else{N.sort(Z);let D=0;for(let F=1;F<N.length;F++){let z=N[D],O=N[F];if(O.start<=z.start+z.count+1)z.count=Math.max(z.count,O.start+O.count-z.start);else++D,N[D]=O}N.length=D+1;for(let F=0,z=N.length;F<z;F++){let O=N[F];J.bufferSubData(H,O.start*q.BYTES_PER_ELEMENT,q,O.start,O.count)}G.clearUpdateRanges()}G.onUploadCallback()}function Z(Y,G){return Y.start-G.start}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function X(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let G=Q.get(Y);if(G)J.deleteBuffer(G.buffer),Q.delete(Y)}function W(Y,G){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let q=Q.get(Y);if(!q||q.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let H=Q.get(Y);if(H===void 0)Q.set(Y,$(Y,G));else if(H.version<Y.version){if(H.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(H.buffer,Y,G),H.version=Y.version}}return{get:U,remove:X,update:W}}var NG=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qG=`#ifdef USE_ALPHAHASH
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
#endif`,DG=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OG=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FG=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VG=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,EG=`#ifdef USE_AOMAP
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
#endif`,zG=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RG=`#ifdef USE_BATCHING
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
#endif`,MG=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LG=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kG=`#ifdef USE_IRIDESCENCE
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
#endif`,CG=`#ifdef USE_BUMPMAP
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
#endif`,wG=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,AG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_G=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,PG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,TG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,SG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fG=`#define PI 3.141592653589793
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
} // validated`,bG=`vec3 transformedNormal = objectNormal;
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
#endif`,yG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pG="gl_FragColor = linearToOutputTexel( gl_FragColor );",mG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uG=`#ifdef USE_ENVMAP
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
#endif`,lG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dG=`#ifdef USE_ENVMAP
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
#endif`,cG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nG=`#ifdef USE_ENVMAP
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
#endif`,sG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rG=`#ifdef USE_GRADIENTMAP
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
}`,tG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QH=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$H=`#ifdef USE_ANISOTROPY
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
#endif`,KH=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,UH=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WH=`PhysicalMaterial material;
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
#endif`,YH=`uniform sampler2D dfgLUT;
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
}`,GH=`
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
#endif`,HH=`#if defined( RE_IndirectDiffuse )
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
#endif`,NH=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qH=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,DH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EH=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zH=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RH=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,MH=`#if defined( USE_POINTS_UV )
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
#endif`,LH=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kH=`#if defined( USE_MORPHCOLORS )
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
#endif`,CH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wH=`#ifdef USE_MORPHTARGETS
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
#endif`,AH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_H=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PH=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,TH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vH=`#ifdef USE_NORMALMAP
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
#endif`,fH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bH=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oH=`float getShadowMask() {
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
}`,aH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rH=`#ifdef USE_SKINNING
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
#endif`,tH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eH=`#ifdef USE_SKINNING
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
#endif`,JN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$N=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZN=`#ifdef USE_TRANSMISSION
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
#endif`,UN=`#ifdef USE_TRANSMISSION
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
#endif`,XN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NN=`uniform sampler2D t2D;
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
}`,qN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DN=`uniform float backgroundBlurriness;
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
}`,ON=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VN=`#include <common>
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
}`,EN=`#if DEPTH_PACKING == 3200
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
}`,zN=`#define DISTANCE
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
}`,RN=`#define DISTANCE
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
}`,MN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BN=`uniform float scale;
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
}`,IN=`uniform vec3 diffuse;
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
}`,kN=`#include <common>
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
}`,CN=`uniform vec3 diffuse;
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
}`,wN=`#define LAMBERT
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
}`,AN=`#define LAMBERT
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
}`,_N=`#define MATCAP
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
}`,PN=`#define MATCAP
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
}`,TN=`#define NORMAL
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
}`,SN=`#define NORMAL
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
}`,jN=`#define PHONG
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
}`,vN=`#define PHONG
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
}`,fN=`#define STANDARD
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
}`,bN=`#define STANDARD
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
}`,yN=`#define TOON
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
}`,hN=`#define TOON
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
}`,xN=`uniform float size;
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
}`,gN=`uniform vec3 diffuse;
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
}`,pN=`#include <common>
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
}`,mN=`uniform vec3 color;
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
}`,uN=`uniform float rotation;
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
}`,lN=`uniform vec3 diffuse;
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
}`,a0={alphahash_fragment:NG,alphahash_pars_fragment:qG,alphamap_fragment:DG,alphamap_pars_fragment:OG,alphatest_fragment:FG,alphatest_pars_fragment:VG,aomap_fragment:EG,aomap_pars_fragment:zG,batching_pars_vertex:RG,batching_vertex:MG,begin_vertex:LG,beginnormal_vertex:BG,bsdfs:IG,iridescence_fragment:kG,bumpmap_pars_fragment:CG,clipping_planes_fragment:wG,clipping_planes_pars_fragment:AG,clipping_planes_pars_vertex:_G,clipping_planes_vertex:PG,color_fragment:TG,color_pars_fragment:SG,color_pars_vertex:jG,color_vertex:vG,common:fG,defaultnormal_vertex:bG,displacementmap_pars_vertex:yG,displacementmap_vertex:hG,emissivemap_fragment:xG,emissivemap_pars_fragment:gG,colorspace_fragment:pG,colorspace_pars_fragment:mG,envmap_fragment:uG,envmap_common_pars_fragment:lG,envmap_pars_fragment:dG,envmap_pars_vertex:cG,envmap_physical_pars_fragment:$H,envmap_vertex:nG,fog_vertex:sG,fog_pars_vertex:iG,fog_fragment:oG,fog_pars_fragment:aG,gradientmap_pars_fragment:rG,lightmap_pars_fragment:tG,lights_lambert_fragment:eG,lights_lambert_pars_fragment:JH,lights_pars_begin:QH,lights_toon_fragment:KH,lights_toon_pars_fragment:ZH,lights_phong_fragment:UH,lights_phong_pars_fragment:XH,lights_physical_fragment:WH,lights_physical_pars_fragment:YH,lights_fragment_begin:GH,lights_fragment_maps:HH,lights_fragment_end:NH,lightprobes_pars_fragment:qH,logdepthbuf_fragment:DH,logdepthbuf_pars_fragment:OH,logdepthbuf_pars_vertex:FH,logdepthbuf_vertex:VH,map_fragment:EH,map_pars_fragment:zH,map_particle_fragment:RH,map_particle_pars_fragment:MH,metalnessmap_fragment:LH,metalnessmap_pars_fragment:BH,morphinstance_vertex:IH,morphcolor_vertex:kH,morphnormal_vertex:CH,morphtarget_pars_vertex:wH,morphtarget_vertex:AH,normal_fragment_begin:_H,normal_fragment_maps:PH,normal_pars_fragment:TH,normal_pars_vertex:SH,normal_vertex:jH,normalmap_pars_fragment:vH,clearcoat_normal_fragment_begin:fH,clearcoat_normal_fragment_maps:bH,clearcoat_pars_fragment:yH,iridescence_pars_fragment:hH,opaque_fragment:xH,packing:gH,premultiplied_alpha_fragment:pH,project_vertex:mH,dithering_fragment:uH,dithering_pars_fragment:lH,roughnessmap_fragment:dH,roughnessmap_pars_fragment:cH,shadowmap_pars_fragment:nH,shadowmap_pars_vertex:sH,shadowmap_vertex:iH,shadowmask_pars_fragment:oH,skinbase_vertex:aH,skinning_pars_vertex:rH,skinning_vertex:tH,skinnormal_vertex:eH,specularmap_fragment:JN,specularmap_pars_fragment:QN,tonemapping_fragment:$N,tonemapping_pars_fragment:KN,transmission_fragment:ZN,transmission_pars_fragment:UN,uv_pars_fragment:XN,uv_pars_vertex:WN,uv_vertex:YN,worldpos_vertex:GN,background_vert:HN,background_frag:NN,backgroundCube_vert:qN,backgroundCube_frag:DN,cube_vert:ON,cube_frag:FN,depth_vert:VN,depth_frag:EN,distance_vert:zN,distance_frag:RN,equirect_vert:MN,equirect_frag:LN,linedashed_vert:BN,linedashed_frag:IN,meshbasic_vert:kN,meshbasic_frag:CN,meshlambert_vert:wN,meshlambert_frag:AN,meshmatcap_vert:_N,meshmatcap_frag:PN,meshnormal_vert:TN,meshnormal_frag:SN,meshphong_vert:jN,meshphong_frag:vN,meshphysical_vert:fN,meshphysical_frag:bN,meshtoon_vert:yN,meshtoon_frag:hN,points_vert:xN,points_frag:gN,shadow_vert:pN,shadow_frag:mN,sprite_vert:uN,sprite_frag:lN};class jQ extends K9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new LQ(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new U9(5,5,5),Z=new V9({name:"CubemapFromEquirect",uniforms:C8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:nJ,blending:V8});Z.uniforms.tEquirect.value=Q;let U=new MJ(K,Z),X=Q.minFilter;if(Q.minFilter===q6)Q.minFilter=$9;return new o6(1,10,this).update(J,U),Q.minFilter=X,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}class VZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new o6(1,10,null),this._boxMesh=new MJ(new U9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===E8||J.mapping===Z8){if(this._cubemapMaterial===null)this._cubemapMaterial=IW(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=BW(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let U=J.width>>Q;J.viewport.set(0,0,U,U),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=IW(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=BW(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function TQ(J,Q,$){return new jQ(J,{minFilter:q6,generateMipmaps:Q,type:P9,colorSpace:bK,depthBuffer:$})}function D6(J,Q,$){return new V9({name:J,uniforms:Q,vertexShader:a0.cube_vert,fragmentShader:$,side:nJ,blending:V8,depthTest:!1,depthWrite:!1})}function BW(J){return D6(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function IW(J){return D6(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dN=256,kW=256,cN=512;class dW{constructor(J){this._cubeMapGenerator=new VZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let K=Q*9-1,Z=(K<0?Math.max(K+1,0):Math.pow(2,K))/64,U=Math.min(Math.max(NQ(6/Z),16),dN),X=Math.min(2*U,kW),W=2/X,Y=2/U,G=Math.max(Math.sqrt(Math.max(Z*Z-Y*Y/3-W*W/6,0)),0.25*Y);if($!==null&&$.width!==U)$.dispose(),$=null;if($===null)$=TQ(U,!1,!1),$.texture.minFilter=$9;let H=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=nN();let q=this._blurMaterial.uniforms;return q.envMap.value=H.texture,q.falloff.value=-0.5/(G*G),q.level.value=Math.log2(H.width/X),q.sourceSize.value=X,q.radius.value=U>16?Math.ceil(4*G/W):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,K=J.mapping===E8||J.mapping===Z8?Q[0].width||Q[0].image.width:Q.width/8,Z=Math.min(Math.max(NQ(K),kW),cN);if(this._sourceTarget!==null&&this._sourceTarget.width!==Z)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=TQ(Z,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function nN(){return D6("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var I0={common:{diffuse:{value:new s0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new c0},alphaMap:{value:null},alphaMapTransform:{value:new c0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new c0}},envmap:{envMap:{value:null},envMapRotation:{value:new c0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new c0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new c0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new c0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new c0},normalScale:{value:new o0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new c0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new c0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new c0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new c0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new s0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new s0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new c0},alphaTest:{value:0},uvTransform:{value:new c0}},sprite:{diffuse:{value:new s0(16777215)},opacity:{value:1},center:{value:new o0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new c0},alphaMap:{value:null},alphaMapTransform:{value:new c0},alphaTest:{value:0}}},S9={basic:{uniforms:pJ([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.fog]),vertexShader:a0.meshbasic_vert,fragmentShader:a0.meshbasic_frag},lambert:{uniforms:pJ([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,I0.lights,{emissive:{value:new s0(0)},envMapIntensity:{value:1}}]),vertexShader:a0.meshlambert_vert,fragmentShader:a0.meshlambert_frag},phong:{uniforms:pJ([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,I0.lights,{emissive:{value:new s0(0)},specular:{value:new s0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:a0.meshphong_vert,fragmentShader:a0.meshphong_frag},standard:{uniforms:pJ([I0.common,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.roughnessmap,I0.metalnessmap,I0.fog,I0.lights,{emissive:{value:new s0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag},toon:{uniforms:pJ([I0.common,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.gradientmap,I0.fog,I0.lights,{emissive:{value:new s0(0)}}]),vertexShader:a0.meshtoon_vert,fragmentShader:a0.meshtoon_frag},matcap:{uniforms:pJ([I0.common,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,{matcap:{value:null}}]),vertexShader:a0.meshmatcap_vert,fragmentShader:a0.meshmatcap_frag},points:{uniforms:pJ([I0.points,I0.fog]),vertexShader:a0.points_vert,fragmentShader:a0.points_frag},dashed:{uniforms:pJ([I0.common,I0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:a0.linedashed_vert,fragmentShader:a0.linedashed_frag},depth:{uniforms:pJ([I0.common,I0.displacementmap]),vertexShader:a0.depth_vert,fragmentShader:a0.depth_frag},normal:{uniforms:pJ([I0.common,I0.bumpmap,I0.normalmap,I0.displacementmap,{opacity:{value:1}}]),vertexShader:a0.meshnormal_vert,fragmentShader:a0.meshnormal_frag},sprite:{uniforms:pJ([I0.sprite,I0.fog]),vertexShader:a0.sprite_vert,fragmentShader:a0.sprite_frag},background:{uniforms:{uvTransform:{value:new c0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:a0.background_vert,fragmentShader:a0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new c0}},vertexShader:a0.backgroundCube_vert,fragmentShader:a0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:a0.cube_vert,fragmentShader:a0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:a0.equirect_vert,fragmentShader:a0.equirect_frag},distance:{uniforms:pJ([I0.common,I0.displacementmap,{referencePosition:{value:new u},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:a0.distance_vert,fragmentShader:a0.distance_frag},shadow:{uniforms:pJ([I0.lights,I0.fog,{color:{value:new s0(0)},opacity:{value:1}}]),vertexShader:a0.shadow_vert,fragmentShader:a0.shadow_frag}};S9.physical={uniforms:pJ([S9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new c0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new c0},clearcoatNormalScale:{value:new o0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new c0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new c0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new c0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new c0},sheen:{value:0},sheenColor:{value:new s0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new c0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new c0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new c0},transmissionSamplerSize:{value:new o0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new c0},attenuationDistance:{value:0},attenuationColor:{value:new s0(0)},specularColor:{value:new s0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new c0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new c0},anisotropyVector:{value:new o0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new c0}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag};var _Q={r:0,b:0,g:0},sN=new VJ,cW=new c0;cW.set(-1,0,0,0,1,0,0,0,1);function iN(J,Q,$,K,Z,U){let X=new s0(0),W=Z===!0?0:1,Y,G,H=null,q=0,N=null,D=new WeakMap,F=null;function z(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let E=A.mapping;if((E===E8||E===Z8||E===p6||E===m6)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=O(C);else A=Q.get(A)}return A}function O(C){let A=C.background,E=D.get(C);if(E===void 0)E={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){E.texture.removeEventListener("dispose",E.onTextureDispose),E.texture=null,E.renderTarget.dispose(),E.renderTarget=null}},D.set(C,E);let B=C.backgroundBlurriness;if(E.texture!==A||E.version!==A.pmremVersion||E.blurriness!==B){let _=A.image;if(!(_&&(A.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;if(F===null)F=new dW(J);if(E.renderTarget=F.fromTexture(A,B,E.renderTarget),E.texture!==A){if(E.texture!==null)E.texture.removeEventListener("dispose",E.onTextureDispose);A.addEventListener("dispose",E.onTextureDispose),E.texture=A}E.version=A.pmremVersion,E.blurriness=B}return E.renderTarget.texture}function V(C){let A=!1,E=z(C);if(E===null)k(X,W);else if(E&&E.isColor)k(E,1),A=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")$.buffers.color.setClear(0,0,0,1,U);else if(B==="alpha-blend")$.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||A)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(C,A){let E=z(A);if(E&&E.isCubeTexture){if(G===void 0)G=new MJ(new U9(1,1,1),new V9({name:"BackgroundCubeMaterial",uniforms:C8(S9.backgroundCube.uniforms),vertexShader:S9.backgroundCube.vertexShader,fragmentShader:S9.backgroundCube.fragmentShader,side:nJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(B,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(G);if(G.material.uniforms.envMap.value=E,G.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(sN.makeRotationFromEuler(A.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1)G.material.uniforms.backgroundRotation.value.premultiply(cW);if(G.material.toneMapped=$J.getTransfer(E.colorSpace)!==NJ,H!==E||q!==E.version||N!==J.toneMapping)G.material.needsUpdate=!0,H=E,q=E.version,N=J.toneMapping;G.layers.enableAll(),C.unshift(G,G.geometry,G.material,0,0,null)}else if(E&&E.isTexture){if(Y===void 0)Y=new MJ(new X9(2,2),new V9({name:"BackgroundMaterial",uniforms:C8(S9.background.uniforms),vertexShader:S9.background.vertexShader,fragmentShader:S9.background.fragmentShader,side:H6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(Y);if(Y.material.uniforms.t2D.value=E,Y.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,Y.material.toneMapped=$J.getTransfer(E.colorSpace)!==NJ,E.matrixAutoUpdate===!0)E.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(E.matrix),H!==E||q!==E.version||N!==J.toneMapping)Y.material.needsUpdate=!0,H=E,q=E.version,N=J.toneMapping;Y.layers.enableAll(),C.unshift(Y,Y.geometry,Y.material,0,0,null)}}function k(C,A){C.getRGB(_Q,iK(J)),$.buffers.color.setClear(_Q.r,_Q.g,_Q.b,A,U)}function I(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(D=new WeakMap,F!==null)F.dispose(),F=null}return{getClearColor:function(){return X},setClearColor:function(C,A=1){X.set(C),W=A,k(X,W)},getClearAlpha:function(){return W},setClearAlpha:function(C){W=C,k(X,W)},render:V,addToRenderList:M,dispose:I}}function oN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=N(null),U=Z,X=!1;function W(T,p,y,h,n){let o=!1,x=q(T,h,y,p);if(U!==x)U=x,G(U.object);if(o=D(T,h,y,n),o)F(T,h,y,n);if(n!==null)Q.update(n,J.ELEMENT_ARRAY_BUFFER);if(o||X){if(X=!1,I(T,p,y,h),n!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(n).buffer)}}function Y(){return J.createVertexArray()}function G(T){return J.bindVertexArray(T)}function H(T){return J.deleteVertexArray(T)}function q(T,p,y,h){let n=h.wireframe===!0,o=K[p.id];if(o===void 0)o={},K[p.id]=o;let x=T.isInstancedMesh===!0?T.id:0,Q0=o[x];if(Q0===void 0)Q0={},o[x]=Q0;let d=Q0[y.id];if(d===void 0)d={},Q0[y.id]=d;let J0=d[n];if(J0===void 0)J0=N(Y()),d[n]=J0;return J0}function N(T){let p=[],y=[],h=[];for(let n=0;n<$;n++)p[n]=0,y[n]=0,h[n]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:y,attributeDivisors:h,object:T,attributes:{},index:null}}function D(T,p,y,h){let n=U.attributes,o=p.attributes,x=0,Q0=y.getAttributes();for(let d in Q0)if(Q0[d].location>=0){let M0=n[d],Y0=o[d];if(Y0===void 0){if(d==="instanceMatrix"&&T.instanceMatrix)Y0=T.instanceMatrix;if(d==="instanceColor"&&T.instanceColor)Y0=T.instanceColor}if(M0===void 0)return!0;if(M0.attribute!==Y0)return!0;if(Y0&&M0.data!==Y0.data)return!0;x++}if(U.attributesNum!==x)return!0;if(U.index!==h)return!0;return!1}function F(T,p,y,h){let n={},o=p.attributes,x=0,Q0=y.getAttributes();for(let d in Q0)if(Q0[d].location>=0){let M0=o[d];if(M0===void 0){if(d==="instanceMatrix"&&T.instanceMatrix)M0=T.instanceMatrix;if(d==="instanceColor"&&T.instanceColor)M0=T.instanceColor}let Y0={};if(Y0.attribute=M0,M0&&M0.data)Y0.data=M0.data;n[d]=Y0,x++}U.attributes=n,U.attributesNum=x,U.index=h}function z(){let T=U.newAttributes;for(let p=0,y=T.length;p<y;p++)T[p]=0}function O(T){V(T,0)}function V(T,p){let{newAttributes:y,enabledAttributes:h,attributeDivisors:n}=U;if(y[T]=1,h[T]===0)J.enableVertexAttribArray(T),h[T]=1;if(n[T]!==p)J.vertexAttribDivisor(T,p),n[T]=p}function M(){let{newAttributes:T,enabledAttributes:p}=U;for(let y=0,h=p.length;y<h;y++)if(p[y]!==T[y])J.disableVertexAttribArray(y),p[y]=0}function k(T,p,y,h,n,o,x){if(x===!0)J.vertexAttribIPointer(T,p,y,n,o);else J.vertexAttribPointer(T,p,y,h,n,o)}function I(T,p,y,h){z();let n=h.attributes,o=y.getAttributes(),x=p.defaultAttributeValues;for(let Q0 in o){let d=o[Q0];if(d.location>=0){let J0=n[Q0];if(J0===void 0){if(Q0==="instanceMatrix"&&T.instanceMatrix)J0=T.instanceMatrix;if(Q0==="instanceColor"&&T.instanceColor)J0=T.instanceColor}if(J0!==void 0){let{normalized:M0,itemSize:Y0}=J0,i=Q.get(J0);if(i===void 0)continue;let{buffer:f,type:v,bytesPerElement:r}=i,W0=v===J.INT||v===J.UNSIGNED_INT||J0.gpuType===t$;if(J0.isInterleavedBufferAttribute){let e=J0.data,Z0=e.isInterleavedBuffer===!0?e.stride:e.itemSize,R0=J0.offset;if(e.isInstancedInterleavedBuffer||e.isInstancedBufferAttribute){for(let V0=0;V0<d.locationSize;V0++)V(d.location+V0,e.meshPerAttribute);if(T.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=e.meshPerAttribute*e.count}else for(let V0=0;V0<d.locationSize;V0++)O(d.location+V0);J.bindBuffer(J.ARRAY_BUFFER,f);for(let V0=0;V0<d.locationSize;V0++)k(d.location+V0,Y0/d.locationSize,v,M0,Z0*r,(R0+Y0/d.locationSize*V0)*r,W0)}else{if(J0.isInstancedBufferAttribute){for(let e=0;e<d.locationSize;e++)V(d.location+e,J0.meshPerAttribute);if(T.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=J0.meshPerAttribute*J0.count}else for(let e=0;e<d.locationSize;e++)O(d.location+e);J.bindBuffer(J.ARRAY_BUFFER,f);for(let e=0;e<d.locationSize;e++)k(d.location+e,Y0/d.locationSize,v,M0,Y0*r,Y0/d.locationSize*e*r,W0)}}else if(x!==void 0){let M0=x[Q0];if(M0!==void 0)switch(M0.length){case 2:J.vertexAttrib2fv(d.location,M0);break;case 3:J.vertexAttrib3fv(d.location,M0);break;case 4:J.vertexAttrib4fv(d.location,M0);break;default:J.vertexAttrib1fv(d.location,M0)}}}}M()}function C(){_();for(let T in K){let p=K[T];for(let y in p){let h=p[y];for(let n in h){let o=h[n];for(let x in o)H(o[x].object),delete o[x];delete h[n]}}delete K[T]}}function A(T){if(K[T.id]===void 0)return;let p=K[T.id];for(let y in p){let h=p[y];for(let n in h){let o=h[n];for(let x in o)H(o[x].object),delete o[x];delete h[n]}}delete K[T.id]}function E(T){for(let p in K){let y=K[p];for(let h in y){let n=y[h];if(n[T.id]===void 0)continue;let o=n[T.id];for(let x in o)H(o[x].object),delete o[x];delete n[T.id]}}}function B(T){for(let p in K){let y=K[p],h=T.isInstancedMesh===!0?T.id:0,n=y[h];if(n===void 0)continue;for(let o in n){let x=n[o];for(let Q0 in x)H(x[Q0].object),delete x[Q0];delete n[o]}if(delete y[h],Object.keys(y).length===0)delete K[p]}}function _(){if(S(),X=!0,U===Z)return;U=Z,G(U.object)}function S(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:W,reset:_,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:B,releaseStatesOfProgram:E,initAttributes:z,enableAttribute:O,disableUnusedAttributes:M}}function aN(J,Q,$){let K;function Z(Y){K=Y}function U(Y,G){J.drawArrays(K,Y,G),$.update(G,K,1)}function X(Y,G,H){if(H===0)return;J.drawArraysInstanced(K,Y,G,H),$.update(G,K,H)}function W(Y,G,H){if(H===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,Y,0,G,0,H);let N=0;for(let D=0;D<H;D++)N+=G[D];$.update(N,K,1)}this.setMode=Z,this.render=U,this.renderInstances=X,this.renderMultiDraw=W}function rN(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let E=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function X(E){if(E!==d9&&K.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(E){let B=E===P9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(E!==O9&&E!==_9&&!B&&K.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(E){if(E==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";E="mediump"}if(E==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let G=$.precision!==void 0?$.precision:"highp",H=Y(G);if(H!==G)g0("WebGLRenderer:",G,"not supported, using",H,"instead."),G=H;let q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=$.logarithmicDepthBuffer===!0&&q===!1;if($.reversedDepthBuffer===!0&&q===!1)g0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&q===!0)g0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),V=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:Y,textureFormatReadable:X,textureTypeReadable:W,precision:G,logarithmicDepthBuffer:N,reversedDepthBuffer:q,maxTextures:D,maxVertexTextures:F,maxTextureSize:z,maxCubemapSize:O,maxAttributes:V,maxVertexUniforms:M,maxVaryings:k,maxFragmentUniforms:I,maxSamples:C,samples:A}}function tN(J){let Q=this,$=null,K=0,Z=!1,U=!1,X=new B9,W=new c0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(q,N){let D=q.length!==0||N||K!==0||Z;return Z=N,K=q.length,D},this.beginShadows=function(){U=!0,H(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(q,N){$=H(q,N,0)},this.setState=function(q,N,D){let{clippingPlanes:F,clipIntersection:z,clipShadows:O}=q,V=J.get(q);if(!Z||F===null||F.length===0||U&&!O)if(U)H(null);else G();else{let M=U?0:K,k=M*4,I=V.clippingState||null;Y.value=I,I=H(F,N,k,D);for(let C=0;C!==k;++C)I[C]=$[C];V.clippingState=I,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=M}};function G(){if(Y.value!==$)Y.value=$,Y.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function H(q,N,D,F){let z=q!==null?q.length:0,O=null;if(z!==0){if(O=Y.value,F!==!0||O===null){let V=D+z*4,M=N.matrixWorldInverse;if(W.getNormalMatrix(M),O===null||O.length<V)O=new Float32Array(V);for(let k=0,I=D;k!==z;++k,I+=4)X.copy(q[k]).applyMatrix4(M,W),X.normal.toArray(O,I),O[I+3]=X.constant}Y.value=O,Y.needsUpdate=!0}return Q.numPlanes=z,Q.numIntersection=0,O}}var CW=256,eN=3,Jq=20,nW=256,sW=16,Qq=3,$q=new u,Kq=new s0;class SQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new VZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:U=256,position:X=$q}=Z,W=this._renderer;this._setSize(U);let Y=this._allocateTarget(),G=this._getSourceTarget(!0);if(Q>0)G.texture.mipmapsAutoUpdate=!1;let{autoClear:H,autoClearColor:q,autoClearDepth:N,autoClearStencil:D}=W,F=J.background;if(W.autoClear=!0,W.autoClearColor=!0,W.autoClearDepth=!0,W.autoClearStencil=!0,F===null)J.background=W.getClearColor(Kq);let z=new o6($,K,G);if(z.position.copy(X),z.update(W,J),W.autoClear=H,W.autoClearColor=q,W.autoClearDepth=N,W.autoClearStencil=D,J.background=F,Q>0)G.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(CW,NQ(J))}_fromTexture(J,Q){if(J.mapping===E8||J.mapping===Z8)this._setSize(J.image.length===0?CW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=TQ(J,!1,!1),$=Math.log2(J)-eN;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=TQ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=Zq(),this._integrationMaterial=Uq();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/sW);for(let U=0;U<=$;U++){let X=SQ.lodToRoughness(U,$);if(U>$-Qq)Z.roughness.value=X,this._cubeMapGenerator.render(J,U,this._integrationMaterial);else{let W=X>0?Math.log2(Q)+0.5*Math.log2(6/(nW*Math.pow(X,4)))+0.5:0;K.roughness.value=X,K.lodBias.value=W,this._cubeMapGenerator.render(J,U,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=Xq();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._cubeMapGenerator.render(J,0,$),K.envMap.value=J.texture,this._cubeMapGenerator.render(Z,0,$)}}function Zq(){return D6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nW}u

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
	`)}function Uq(){return D6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sW}},`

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
	`)}function Xq(){return D6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jq}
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
	`)}function Wq(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(N,D=!1){if(N===null||N===void 0)return null;if(D)return X(N);return U(N)}function U(N){if(N&&N.isTexture){let D=N.mapping;if(D===p6||D===m6)if(Q.has(N)){let F=Q.get(N).texture;return W(F,N.mapping)}else{let F=N.image;if(F&&F.height>0){let z=new jQ(F.height);return z.fromEquirectangularTexture(J,N),Q.set(N,z),N.addEventListener("dispose",G),W(z.texture,N.mapping)}else return null}}return N}function X(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let D=N.mapping,F=D===p6||D===m6,z=D===E8||D===Z8;if(F||z){let O=$.get(N),V=O!==void 0?O.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==V){if(K===null)K=new SQ(J);return O=F?K.fromEquirectangular(N,O):K.fromCubemap(N,O),O.texture.pmremVersion=N.pmremVersion,$.set(N,O),O.texture}else if(O!==void 0)return O.texture;else{let M=N.image;if(F&&M&&M.height>0||z&&M&&Y(M)){if(K===null)K=new SQ(J);return O=F?K.fromEquirectangular(N):K.fromCubemap(N),O.texture.pmremVersion=N.pmremVersion,$.set(N,O),N.addEventListener("dispose",H),O.texture}else return null}}}return N}function W(N,D){if(D===p6)N.mapping=E8;else if(D===m6)N.mapping=Z8;return N}function Y(N){let D=0,F=6;for(let z=0;z<F;z++)if(N[z]!==void 0)D++;return D===F}function G(N){let D=N.target;D.removeEventListener("dispose",G);let F=Q.get(D);if(F!==void 0)Q.delete(D),F.dispose()}function H(N){let D=N.target;D.removeEventListener("dispose",H);let F=$.get(D);if(F!==void 0)$.delete(D),F.dispose()}function q(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:q}}function Yq(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)k9("WebGLRenderer: "+K+" extension not supported.");return Z}}}function Gq(J,Q,$,K){let Z={},U=new WeakMap,X=new FinalizationRegistry((F)=>delete Z[F]);function W(F){Y(F.target)}function Y(F){if(F.index!==null)Q.remove(F.index);for(let O in F.attributes)Q.remove(F.attributes[O]);F.removeEventListener("dispose",W),delete Z[F.id],X.unregister(F);let z=U.get(F);if(z)Q.remove(z),U.delete(F);if(K.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;$.memory.geometries--}function G(F,z){if(Z[z.id]!==void 0)return z;return z.addEventListener("dispose",W),Z[z.id]=new WeakRef(z),X.register(z,z.id,z),$.memory.geometries++,z}function H(F){let z=F.attributes;for(let O in z)Q.update(z[O],J.ARRAY_BUFFER)}function q(F){let z=F.index,O=F.attributes.position,V=0;if(O===void 0)return;let M=z!==null?z.count:O.count-1,I=new(O.count>=65535?EQ:VQ)(Math.ceil(M/3)*6,1),C=I.array;if(z!==null){let E=z.array;V=z.version;for(let B=0,_=0;B<M;B+=3){let S=E[B+0],T=E[B+1],p=E[B+2];C[_++]=S,C[_++]=T,C[_++]=T,C[_++]=p,C[_++]=p,C[_++]=S}}else{V=O.version;for(let E=0,B=0;E<M;E+=3){let _=E+0,S=E+1,T=E+2;C[B++]=_,C[B++]=S,C[B++]=S,C[B++]=T,C[B++]=T,C[B++]=_}}I.version=V;let A=U.get(F);if(A)Q.remove(A);U.set(F,I)}function N(F){let z=U.get(F);if(z){let O=F.index;if(O!==null){if(z.version<O.version)q(F)}}else q(F);return U.get(F)}function D(){for(let F in Z){let z=Z[F].deref();if(z!==void 0)Y(z)}}return{get:G,update:H,getWireframeAttribute:N,dispose:D}}function Hq(J,Q,$){let K;function Z(q){K=q}let U,X;function W(q){U=q.type,X=q.bytesPerElement}function Y(q,N){J.drawElements(K,N,U,q*X),$.update(N,K,1)}function G(q,N,D){if(D===0)return;J.drawElementsInstanced(K,N,U,q*X,D),$.update(N,K,D)}function H(q,N,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,N,0,U,q,0,D);let z=0;for(let O=0;O<D;O++)z+=N[O];$.update(z,K,1)}this.setMode=Z,this.setIndex=W,this.render=Y,this.renderInstances=G,this.renderMultiDraw=H}function Nq(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,X,W){switch($.calls++,X){case J.TRIANGLES:$.triangles+=W*(U/3);break;case J.LINES:$.lines+=W*(U/2);break;case J.LINE_STRIP:$.lines+=W*(U-1);break;case J.LINE_LOOP:$.lines+=W*U;break;case J.POINTS:$.points+=W*U;break;default:x0("WebGLInfo: Unknown draw mode:",X);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function qq(J,Q,$){let K=new WeakMap,Z=new zJ;function U(X,W,Y){let G=X.morphTargetInfluences,H=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,q=H!==void 0?H.length:0,N=K.get(W);if(N===void 0||N.count!==q){let _=function(){E.dispose(),K.delete(W),W.removeEventListener("dispose",_)};if(N!==void 0)N.texture.dispose();let D=W.morphAttributes.position!==void 0,F=W.morphAttributes.normal!==void 0,z=W.morphAttributes.color!==void 0,O=W.morphAttributes.position||[],V=W.morphAttributes.normal||[],M=W.morphAttributes.color||[],k=0;if(D===!0)k=1;if(F===!0)k=2;if(z===!0)k=3;let I=W.attributes.position.count*k,C=1;if(I>Q.maxTextureSize)C=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let A=new Float32Array(I*C*4*q),E=new DQ(A,I,C,q);E.type=_9,E.needsUpdate=!0;let B=k*4;for(let S=0;S<q;S++){let T=O[S],p=V[S],y=M[S],h=I*C*4*S;for(let n=0;n<T.count;n++){let o=n*B;if(D===!0)Z.fromBufferAttribute(T,n),A[h+o+0]=Z.x,A[h+o+1]=Z.y,A[h+o+2]=Z.z,A[h+o+3]=0;if(F===!0)Z.fromBufferAttribute(p,n),A[h+o+4]=Z.x,A[h+o+5]=Z.y,A[h+o+6]=Z.z,A[h+o+7]=0;if(z===!0)Z.fromBufferAttribute(y,n),A[h+o+8]=Z.x,A[h+o+9]=Z.y,A[h+o+10]=Z.z,A[h+o+11]=y.itemSize===4?Z.w:1}}N={count:q,texture:E,size:new o0(I,C)},K.set(W,N),W.addEventListener("dispose",_)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let D=0;for(let z=0;z<G.length;z++)D+=G[z];let F=W.morphTargetsRelative?1:1-D;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",F),Y.getUniforms().setValue(J,"morphTargetInfluences",G)}Y.getUniforms().setValue(J,"morphTargetsTexture",N.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:U}}function Dq(J,Q,$,K,Z){let U=new WeakMap;function X(G){let H=Z.render.frame,q=G.geometry,N=Q.get(G,q);if(U.get(N)!==H)Q.update(N),U.set(N,H);if(G.isInstancedMesh){if(G.hasEventListener("dispose",Y)===!1)G.addEventListener("dispose",Y);if(U.get(G)!==H){if($.update(G.instanceMatrix,J.ARRAY_BUFFER),G.instanceColor!==null)$.update(G.instanceColor,J.ARRAY_BUFFER);U.set(G,H)}}if(G.isSkinnedMesh){let D=G.skeleton;if(U.get(D)!==H)D.update(),U.set(D,H)}return N}function W(){U=new WeakMap}function Y(G){let H=G.target;if(H.removeEventListener("dispose",Y),K.releaseStatesOfObject(H),$.remove(H.instanceMatrix),H.instanceColor!==null)$.remove(H.instanceColor)}return{update:X,dispose:W}}var Oq={[d$]:"LINEAR_TONE_MAPPING",[c$]:"REINHARD_TONE_MAPPING",[n$]:"CINEON_TONE_MAPPING",[s$]:"ACES_FILMIC_TONE_MAPPING",[o$]:"AGX_TONE_MAPPING",[a$]:"NEUTRAL_TONE_MAPPING",[i$]:"CUSTOM_TONE_MAPPING"};function Fq(J,Q,$,K,Z,U){let X=new K9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:U,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),W=null,Y=null,G=null,H=new lJ;H.setAttribute("position",new jJ([-1,3,0,-1,-1,0,3,-1,0],3)),H.setAttribute("uv",new jJ([0,2,0,0,2,0],2));let q=new oK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new MJ(H,q),D=new YZ(-1,1,1,-1,0,1),F=null,z=null,O=!1,V,M=null,k=[],I=!1,C=performance.now();this.setSize=function(A,E){if(X.setSize(A,E),W!==null)W.setSize(A,E);if(Y!==null)Y.setSize(A,E);for(let B=0;B<k.length;B++){let _=k[B];if(_.setSize)_.setSize(A,E)}},this.setEffects=function(A){k=A,I=k.length>0&&k[0].isRenderPass===!0;let{width:E,height:B}=X;if(k.length>0&&W===null)W=new K9(E,B,{type:P9,depthBuffer:!1,stencilBuffer:!1}),Y=new K9(E,B,{type:P9,depthBuffer:!1,stencilBuffer:!1});let _=Z===!0&&k.some((S)=>S.needsDepthTexture===!0);if(_!==(X.depthTexture!==null)){if(_===!0&&G===null){if(G=new X8(E,B),U===!0)G.format=c9,G.type=z8}X.dispose(),X.depthTexture=_?G:null,X.resolveDepthBuffer=_,X.storeMultisampledDepthBuffer=_}for(let S=0;S<k.length;S++){let T=k[S];if(T.setSize)T.setSize(E,B);if(_&&T.needsDepthTexture===!0&&T.setDepthTexture)T.setDepthTexture(G)}},this.begin=function(A,E){if(O)return!1;if(A.toneMapping===A9&&k.length===0)return!1;if(M=E,E!==null){let{width:B,height:_}=E;if(X.width!==B||X.height!==_)this.setSize(B,_)}if(I===!1)A.setRenderTarget(X);return V=A.toneMapping,A.toneMapping=A9,!0},this.hasRenderPass=function(){return I},this.end=function(A){A.toneMapping=V,O=!0;let E=performance.now(),B=(E-C)/1000;C=E;let _=X,S=W;for(let T=0;T<k.length;T++){let p=k[T];if(p.enabled===!1)continue;if(p.render(A,S,_,B),p.needsSwap!==!1)_=S,S=S===W?Y:W}if(F!==A.outputColorSpace||z!==A.toneMapping){if(F=A.outputColorSpace,z=A.toneMapping,q.defines={},$J.getTransfer(F)===NJ)q.defines.SRGB_TRANSFER="";let T=Oq[z];if(T)q.defines[T]="";q.needsUpdate=!0}q.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(M),A.render(N,D),M=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(X.dispose(),W!==null)W.dispose();if(Y!==null)Y.dispose();if(G!==null)G.dispose();H.dispose(),q.dispose()}}var iW=new SJ,oW=new X8(1,1),aW=new IQ(1),rW=new DQ,tW=new dK,eW=new LQ,wW=[],AW=[],_W=new Float32Array(16),PW=new Float32Array(9),TW=new Float32Array(4);function O6(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=wW[Z];if(U===void 0)U=new Float32Array(Z),wW[Z]=U;if(Q!==0){K.toArray(U,0);for(let X=1,W=0;X!==Q;++X)W+=$,J[X].toArray(U,W)}return U}function AJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function _J(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function vQ(J,Q){let $=AW[Q];if($===void 0)$=new Int32Array(Q),AW[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function Vq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function Eq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(AJ($,Q))return;J.uniform2fv(this.addr,Q),_J($,Q)}}function zq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(AJ($,Q))return;J.uniform3fv(this.addr,Q),_J($,Q)}}function Rq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(AJ($,Q))return;J.uniform4fv(this.addr,Q),_J($,Q)}}function Mq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(AJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),_J($,Q)}else{if(AJ($,K))return;TW.set(K),J.uniformMatrix2fv(this.addr,!1,TW),_J($,K)}}function Lq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(AJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),_J($,Q)}else{if(AJ($,K))return;PW.set(K),J.uniformMatrix3fv(this.addr,!1,PW),_J($,K)}}function Bq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(AJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),_J($,Q)}else{if(AJ($,K))return;_W.set(K),J.uniformMatrix4fv(this.addr,!1,_W),_J($,K)}}function Iq(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function kq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(AJ($,Q))return;J.uniform2iv(this.addr,Q),_J($,Q)}}function Cq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(AJ($,Q))return;J.uniform3iv(this.addr,Q),_J($,Q)}}function wq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(AJ($,Q))return;J.uniform4iv(this.addr,Q),_J($,Q)}}function Aq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function _q(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(AJ($,Q))return;J.uniform2uiv(this.addr,Q),_J($,Q)}}function Pq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(AJ($,Q))return;J.uniform3uiv(this.addr,Q),_J($,Q)}}function Tq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(AJ($,Q))return;J.uniform4uiv(this.addr,Q),_J($,Q)}}function fQ(J){if(J.version===0)J.compareFunction=gK,J.needsUpdate=!0;return J}function Sq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)U=fQ(oW);else U=iW;$.setTexture2D(Q||U,Z)}function jq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||tW,Z)}function vq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=fQ(aW);else U=eW;$.setTextureCube(Q||U,Z)}function fq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||rW,Z)}function bq(J){switch(J){case 5126:return Vq;case 35664:return Eq;case 35665:return zq;case 35666:return Rq;case 35674:return Mq;case 35675:return Lq;case 35676:return Bq;case 5124:case 35670:return Iq;case 35667:case 35671:return kq;case 35668:case 35672:return Cq;case 35669:case 35673:return wq;case 5125:return Aq;case 36294:return _q;case 36295:return Pq;case 36296:return Tq;case 35678:case 36198:case 36298:case 36306:case 35682:return Sq;case 35679:case 36299:case 36307:return jq;case 35680:case 36300:case 36308:case 36293:return vq;case 36289:case 36303:case 36311:case 36292:return fq}}function yq(J,Q){J.uniform1fv(this.addr,Q)}function hq(J,Q){let $=O6(Q,this.size,2);J.uniform2fv(this.addr,$)}function xq(J,Q){let $=O6(Q,this.size,3);J.uniform3fv(this.addr,$)}function gq(J,Q){let $=O6(Q,this.size,4);J.uniform4fv(this.addr,$)}function pq(J,Q){let $=O6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function mq(J,Q){let $=O6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function uq(J,Q){let $=O6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function lq(J,Q){J.uniform1iv(this.addr,Q)}function dq(J,Q){J.uniform2iv(this.addr,Q)}function cq(J,Q){J.uniform3iv(this.addr,Q)}function nq(J,Q){J.uniform4iv(this.addr,Q)}function sq(J,Q){J.uniform1uiv(this.addr,Q)}function iq(J,Q){J.uniform2uiv(this.addr,Q)}function oq(J,Q){J.uniform3uiv(this.addr,Q)}function aq(J,Q){J.uniform4uiv(this.addr,Q)}function rq(J,Q,$){let K=this.cache,Z=Q.length,U=vQ($,Z);if(!AJ(K,U))J.uniform1iv(this.addr,U),_J(K,U);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=fQ(oW);else X=iW;for(let W=0;W!==Z;++W)$.setTexture2D(Q[W]||X,U[W])}function tq(J,Q,$){let K=this.cache,Z=Q.length,U=vQ($,Z);if(!AJ(K,U))J.uniform1iv(this.addr,U),_J(K,U);for(let X=0;X!==Z;++X)$.setTexture3D(Q[X]||tW,U[X])}function eq(J,Q,$){let K=this.cache,Z=Q.length,U=vQ($,Z);if(!AJ(K,U))J.uniform1iv(this.addr,U),_J(K,U);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=fQ(aW);else X=eW;for(let W=0;W!==Z;++W)$.setTextureCube(Q[W]||X,U[W])}function J1(J,Q,$){let K=this.cache,Z=Q.length,U=vQ($,Z);if(!AJ(K,U))J.uniform1iv(this.addr,U),_J(K,U);for(let X=0;X!==Z;++X)$.setTexture2DArray(Q[X]||rW,U[X])}function Q1(J){switch(J){case 5126:return yq;case 35664:return hq;case 35665:return xq;case 35666:return gq;case 35674:return pq;case 35675:return mq;case 35676:return uq;case 5124:case 35670:return lq;case 35667:case 35671:return dq;case 35668:case 35672:return cq;case 35669:case 35673:return nq;case 5125:return sq;case 36294:return iq;case 36295:return oq;case 36296:return aq;case 35678:case 36198:case 36298:case 36306:case 35682:return rq;case 35679:case 36299:case 36307:return tq;case 35680:case 36300:case 36308:case 36293:return eq;case 36289:case 36303:case 36311:case 36292:return J1}}class JY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=bq(Q.type)}}class QY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=Q1(Q.type)}}class $Y{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let X=K[Z];X.setValue(J,Q[X.id],$)}}}var DZ=/(\w+)(\])?(\[|\.)?/g;function SW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function $1(J,Q,$){let K=J.name,Z=K.length;DZ.lastIndex=0;while(!0){let U=DZ.exec(K),X=DZ.lastIndex,W=U[1],Y=U[2]==="]",G=U[3];if(Y)W=W|0;if(G===void 0||G==="["&&X+2===Z){SW($,G===void 0?new JY(W,J,Q):new QY(W,J,Q));break}else{let q=$.map[W];if(q===void 0)q=new $Y(W),SW($,q);$=q}}}class t6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let U=0;U<$;++U){let X=J.getActiveUniform(Q,U),W=J.getUniformLocation(Q,X.name);$1(X,W,this)}let K=[],Z=[];for(let U of this.seq)if(U.type===J.SAMPLER_2D_SHADOW||U.type===J.SAMPLER_CUBE_SHADOW||U.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(U);else Z.push(U);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let X=Q[Z],W=$[X.id];if(W.needsUpdate!==!1)X.setValue(J,W.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function jW(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var K1=37297,Z1=0;function U1(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let X=Z;X<U;X++){let W=X+1;K.push(`${W===Q?">":" "} ${W}: ${$[X]}`)}return K.join(`
`)}var vW=new c0;function X1(J){$J._getMatrix(vW,$J.workingColorSpace,J);let Q=`mat3( ${vW.elements.map(($)=>$.toFixed(4))} )`;switch($J.getTransfer(J)){case yK:return[Q,"LinearTransferOETF"];case NJ:return[Q,"sRGBTransferOETF"];default:return g0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function fW(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=(J.getShaderInfoLog(Q)||"").trim();if(K&&U==="")return"";let X=/ERROR: 0:(\d+)/.exec(U);if(X){let W=parseInt(X[1]);return $.toUpperCase()+`

`+U+`

`+U1(J.getShaderSource(Q),W)}else return U}function W1(J,Q){let $=X1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y1={[d$]:"Linear",[c$]:"Reinhard",[n$]:"Cineon",[s$]:"ACESFilmic",[o$]:"AgX",[a$]:"Neutral",[i$]:"Custom"};function G1(J,Q){let $=Y1[Q];if($===void 0)return g0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var PQ=new u;function H1(){$J.getLuminanceCoefficients(PQ);let J=PQ.x.toFixed(4),Q=PQ.y.toFixed(4),$=PQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function N1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(r6).join(`
`)}function q1(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function D1(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),X=U.name,W=1;if(U.type===J.FLOAT_MAT2)W=2;if(U.type===J.FLOAT_MAT3)W=3;if(U.type===J.FLOAT_MAT4)W=4;$[X]={type:U.type,location:J.getAttribLocation(Q,X),locationSize:W}}return $}function r6(J){return J!==""}function bW(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function yW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function FZ(J){return J.replace(O1,F1)}function F1(J,Q){let $=a0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return FZ($)}var V1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hW(J){return J.replace(V1,E1)}function E1(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function xW(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var z1={[x6]:"SHADOWMAP_TYPE_PCF",[G6]:"SHADOWMAP_TYPE_VSM"};function R1(J){return z1[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M1={[Z8]:"ENVMAP_MODE_REFRACTION"};function L1(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return M1[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B1={[cX]:"ENVMAP_BLENDING_MULTIPLY",[nX]:"ENVMAP_BLENDING_MIX",[sX]:"ENVMAP_BLENDING_ADD"};function I1(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return B1[J.combine]||"ENVMAP_BLENDING_NONE"}function k1(J,Q,$,K){let Z=J.getContext(),U=$.defines,X=$.vertexShader,W=$.fragmentShader,Y=R1($),G=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",H=L1($),q=I1($),N=N1($),D=q1(U),F=Z.createProgram(),z,O,V=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(z=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(r6).join(`
`),z.length>0)z+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(r6).join(`
`),O.length>0)O+=`
`}else z=[xW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+H:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(r6).join(`
`),O=[xW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.envMap?"#define "+H:"",$.envMap?"#define "+q:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==A9?"#define TONE_MAPPING":"",$.toneMapping!==A9?a0.tonemapping_pars_fragment:"",$.toneMapping!==A9?G1("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",a0.colorspace_pars_fragment,W1("linearToOutputTexel",$.outputColorSpace),H1(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(r6).join(`
`);if(X=FZ(X),X=bW(X,$),X=yW(X,$),W=FZ(W),W=bW(W,$),W=yW(W,$),X=hW(X),W=hW(W),$.isRawShaderMaterial!==!0)V=`#version 300 es
`,z=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+z,O=["#define varying in",$.glslVersion===pK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===pK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let M=V+z+X,k=V+O+W,I=jW(Z,Z.VERTEX_SHADER,M),C=jW(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(F,I),Z.attachShader(F,C),$.index0AttributeName!==void 0)Z.bindAttribLocation(F,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(F,0,"position");Z.linkProgram(F);function A(S){if(J.debug.checkShaderErrors){let T=Z.getProgramInfoLog(F)||"",p=Z.getShaderInfoLog(I)||"",y=Z.getShaderInfoLog(C)||"",h=T.trim(),n=p.trim(),o=y.trim(),x=!0,Q0=!0;if(Z.getProgramParameter(F,Z.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,F,I,C);else{let d=fW(Z,I,"vertex"),J0=fW(Z,C,"fragment");x0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(F,Z.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+h+`
`+d+`
`+J0)}else if(h!=="")g0("WebGLProgram: Program Info Log:",h);else if(n===""||o==="")Q0=!1;if(Q0)S.diagnostics={runnable:x,programLog:h,vertexShader:{log:n,prefix:z},fragmentShader:{log:o,prefix:O}}}Z.deleteShader(I),Z.deleteShader(C),E=new t6(Z,F),B=D1(Z,F)}let E;this.getUniforms=function(){if(E===void 0)A(this);return E};let B;this.getAttributes=function(){if(B===void 0)A(this);return B};let _=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=Z.getProgramParameter(F,K1);return _},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(F),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=Z1++,this.cacheKey=Q,this.usedTimes=1,this.program=F,this.vertexShader=I,this.fragmentShader=C,this}var C1=0;class KY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new ZY(J),Q.set(J,$);return $}}class ZY{constructor(J){this.id=C1++,this.code=J,this.usedTimes=0}}function w1(J){return J===M8||J===YQ||J===GQ}function A1(J,Q,$,K,Z,U){let X=new OQ,W=new KY,Y=new Set,G=[],H=new Map,q=K.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(E){if(Y.add(E),E===0)return"uv";return`uv${E}`}function F(E,B,_,S,T,p){let y=S.fog,h=T.geometry,n=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?S.environment:null,o=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,x=Q.get(E.envMap||n,o),Q0=N[E.type],d=K.precision;if(E.precision!==null){if(d=K.getMaxPrecision(E.precision),d!==E.precision)g0("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead.")}let J0=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,M0=J0!==void 0?J0.length:0,Y0=0;if(h.morphAttributes.position!==void 0)Y0=1;if(h.morphAttributes.normal!==void 0)Y0=2;if(h.morphAttributes.color!==void 0)Y0=3;let i,f,v,r;if(Q0){let B0=S9[Q0];i=B0.vertexShader,f=B0.fragmentShader}else{i=E.vertexShader,f=E.fragmentShader;let B0=W.getVertexShaderStage(E),t0=W.getFragmentShaderStage(E);W.update(E,B0,t0),v=B0.id,r=t0.id}let W0=J.getRenderTarget(),e=J.state.buffers.depth.getReversed(),Z0=T.isInstancedMesh===!0,R0=T.isBatchedMesh===!0,V0=!!E.map,p0=!!E.matcap,A0=!!x,m0=A0&&x.isPMREMTexture===!0,u0=!!E.aoMap,n0=!!E.lightMap,d0=!!E.bumpMap&&E.wireframe===!1,r0=!!E.normalMap,qJ=!!E.displacementMap,CJ=!!E.emissiveMap,BJ=!!E.metalnessMap,PJ=!!E.roughnessMap,b=E.anisotropy>0,vJ=E.clearcoat>0,UJ=E.diffuseRoughness>0,EJ=E.dispersion>0,q0=E.retroreflectivity>0,WJ=E.iridescence>0,$0=E.sheen>0,G0=E.transmission>0,b0=b&&!!E.anisotropyMap,w=vJ&&!!E.clearcoatMap,R=vJ&&!!E.clearcoatNormalMap,g=vJ&&!!E.clearcoatRoughnessMap,X0=UJ&&!!E.diffuseRoughnessMap,K0=WJ&&!!E.iridescenceMap,H0=WJ&&!!E.iridescenceThicknessMap,D0=$0&&!!E.sheenColorMap,s=$0&&!!E.sheenRoughnessMap,t=!!E.specularMap,F0=!!E.specularColorMap,y0=!!E.specularIntensityMap,P=G0&&!!E.transmissionMap,a=G0&&!!E.thicknessMap,U0=!!E.gradientMap,N0=!!E.alphaMap,L0=E.alphaTest>0,k0=!!E.alphaHash,_0=!!E.extensions,O0=A9;if(E.toneMapped){if(W0===null||W0.isXRRenderTarget===!0)O0=J.toneMapping}let i0=m0?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,v0={shaderID:Q0,shaderType:E.type,shaderName:E.name,vertexShader:i,fragmentShader:f,defines:E.defines,customVertexShaderID:v,customFragmentShaderID:r,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:R0,batchingColor:R0&&T._colorsTexture!==null,instancing:Z0,instancingColor:Z0&&T.instanceColor!==null,instancingMorph:Z0&&T.morphTexture!==null,outputColorSpace:W0===null?J.outputColorSpace:W0.isXRRenderTarget===!0?W0.texture.colorSpace:$J.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:V0,matcap:p0,envMap:A0,envMapMode:A0&&x.mapping,envMapPMREM:m0,envMapMaxLod:m0?i0.length-1:null,envMapSize:m0?i0[0].width:null,aoMap:u0,lightMap:n0,bumpMap:d0,normalMap:r0,displacementMap:qJ,emissiveMap:CJ,normalMapObjectSpace:r0&&E.normalMapType===KW,normalMapTangentSpace:r0&&E.normalMapType===fK,packedNormalMap:r0&&E.normalMapType===fK&&w1(E.normalMap.format),metalnessMap:BJ,roughnessMap:PJ,anisotropy:b,anisotropyMap:b0,clearcoat:vJ,clearcoatMap:w,clearcoatNormalMap:R,clearcoatRoughnessMap:g,diffuseRoughness:UJ,diffuseRoughnessMap:X0,dispersion:EJ,retroreflection:q0,iridescence:WJ,iridescenceMap:K0,iridescenceThicknessMap:H0,sheen:$0,sheenColorMap:D0,sheenRoughnessMap:s,specularMap:t,specularColorMap:F0,specularIntensityMap:y0,transmission:G0,transmissionMap:P,thicknessMap:a,gradientMap:U0,opaque:E.transparent===!1&&E.blending===g6&&E.alphaToCoverage===!1,alphaMap:N0,alphaTest:L0,alphaHash:k0,combine:E.combine,mapUv:V0&&D(E.map.channel),aoMapUv:u0&&D(E.aoMap.channel),lightMapUv:n0&&D(E.lightMap.channel),bumpMapUv:d0&&D(E.bumpMap.channel),normalMapUv:r0&&D(E.normalMap.channel),displacementMapUv:qJ&&D(E.displacementMap.channel),emissiveMapUv:CJ&&D(E.emissiveMap.channel),metalnessMapUv:BJ&&D(E.metalnessMap.channel),roughnessMapUv:PJ&&D(E.roughnessMap.channel),anisotropyMapUv:b0&&D(E.anisotropyMap.channel),clearcoatMapUv:w&&D(E.clearcoatMap.channel),clearcoatNormalMapUv:R&&D(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&D(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X0&&D(E.diffuseRoughnessMap.channel),iridescenceMapUv:K0&&D(E.iridescenceMap.channel),iridescenceThicknessMapUv:H0&&D(E.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&D(E.sheenColorMap.channel),sheenRoughnessMapUv:s&&D(E.sheenRoughnessMap.channel),specularMapUv:t&&D(E.specularMap.channel),specularColorMapUv:F0&&D(E.specularColorMap.channel),specularIntensityMapUv:y0&&D(E.specularIntensityMap.channel),transmissionMapUv:P&&D(E.transmissionMap.channel),thicknessMapUv:a&&D(E.thicknessMap.channel),alphaMapUv:N0&&D(E.alphaMap.channel),vertexTangents:!!h.attributes.tangent&&(r0||b),vertexNormals:!!h.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!h.attributes.color&&h.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!h.attributes.uv&&(V0||N0),fog:!!y,useFog:E.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||h.attributes.normal===void 0&&r0===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:q,reversedDepthBuffer:e,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:h.attributes.position!==void 0,morphTargets:h.morphAttributes.position!==void 0,morphNormals:h.morphAttributes.normal!==void 0,morphColors:h.morphAttributes.color!==void 0,morphTargetsCount:M0,morphTextureStride:Y0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:p.filter((B0)=>B0.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:E.dithering,shadowMapEnabled:J.shadowMap.enabled&&_.length>0,shadowMapType:J.shadowMap.type,toneMapping:O0,decodeVideoTexture:V0&&E.map.isVideoTexture===!0&&$J.getTransfer(E.map.colorSpace)===NJ,decodeVideoTextureEmissive:CJ&&E.emissiveMap.isVideoTexture===!0&&$J.getTransfer(E.emissiveMap.colorSpace)===NJ,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===w9,flipSided:E.side===nJ,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:_0&&E.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_0&&E.extensions.multiDraw===!0||R0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return v0.vertexUv1s=Y.has(1),v0.vertexUv2s=Y.has(2),v0.vertexUv3s=Y.has(3),Y.clear(),v0}function z(E){let B=[];if(E.shaderID)B.push(E.shaderID);else B.push(E.customVertexShaderID),B.push(E.customFragmentShaderID);if(E.defines!==void 0)for(let _ in E.defines)B.push(_),B.push(E.defines[_]);if(E.isRawShaderMaterial===!1)O(B,E),V(B,E);return B.push(E.customProgramCacheKey),B.join()}function O(E,B){E.push(B.precision),E.push(B.outputColorSpace),E.push(B.envMapMode),E.push(B.envMapPMREM),E.push(B.envMapMaxLod),E.push(B.envMapSize),E.push(B.mapUv),E.push(B.alphaMapUv),E.push(B.lightMapUv),E.push(B.aoMapUv),E.push(B.bumpMapUv),E.push(B.normalMapUv),E.push(B.displacementMapUv),E.push(B.emissiveMapUv),E.push(B.metalnessMapUv),E.push(B.roughnessMapUv),E.push(B.anisotropyMapUv),E.push(B.clearcoatMapUv),E.push(B.clearcoatNormalMapUv),E.push(B.clearcoatRoughnessMapUv),E.push(B.diffuseRoughnessMapUv),E.push(B.iridescenceMapUv),E.push(B.iridescenceThicknessMapUv),E.push(B.sheenColorMapUv),E.push(B.sheenRoughnessMapUv),E.push(B.specularMapUv),E.push(B.specularColorMapUv),E.push(B.specularIntensityMapUv),E.push(B.transmissionMapUv),E.push(B.thicknessMapUv),E.push(B.combine),E.push(B.fogExp2),E.push(B.sizeAttenuation),E.push(B.morphTargetsCount),E.push(B.numSunLights),E.push(B.numDirLights),E.push(B.numPointLights),E.push(B.numSpotLights),E.push(B.numSpotLightMaps),E.push(B.numHemiLights),E.push(B.numRectAreaLights),E.push(B.numSunLightShadows),E.push(B.numDirLightShadows),E.push(B.numPointLightShadows),E.push(B.numSpotLightShadows),E.push(B.numSpotLightShadowsWithMaps),E.push(B.numLightProbeGrids),E.push(B.shadowMapType),E.push(B.toneMapping),E.push(B.numClippingPlanes),E.push(B.numClipIntersection),E.push(B.depthPacking)}function V(E,B){if(X.disableAll(),B.instancing)X.enable(0);if(B.instancingColor)X.enable(1);if(B.instancingMorph)X.enable(2);if(B.matcap)X.enable(3);if(B.envMap)X.enable(4);if(B.normalMapObjectSpace)X.enable(5);if(B.normalMapTangentSpace)X.enable(6);if(B.clearcoat)X.enable(7);if(B.iridescence)X.enable(8);if(B.alphaTest)X.enable(9);if(B.vertexColors)X.enable(10);if(B.vertexAlphas)X.enable(11);if(B.vertexUv1s)X.enable(12);if(B.vertexUv2s)X.enable(13);if(B.vertexUv3s)X.enable(14);if(B.vertexTangents)X.enable(15);if(B.anisotropy)X.enable(16);if(B.alphaHash)X.enable(17);if(B.batching)X.enable(18);if(B.dispersion)X.enable(19);if(B.retroreflection)X.enable(24);if(B.diffuseRoughness)X.enable(25);if(B.batchingColor)X.enable(20);if(B.gradientMap)X.enable(21);if(B.packedNormalMap)X.enable(22);if(B.vertexNormals)X.enable(23);if(E.push(X.mask),X.disableAll(),B.fog)X.enable(0);if(B.useFog)X.enable(1);if(B.flatShading)X.enable(2);if(B.logarithmicDepthBuffer)X.enable(3);if(B.reversedDepthBuffer)X.enable(4);if(B.skinning)X.enable(5);if(B.morphTargets)X.enable(6);if(B.morphNormals)X.enable(7);if(B.morphColors)X.enable(8);if(B.premultipliedAlpha)X.enable(9);if(B.shadowMapEnabled)X.enable(10);if(B.doubleSided)X.enable(11);if(B.flipSided)X.enable(12);if(B.useDepthPacking)X.enable(13);if(B.dithering)X.enable(14);if(B.transmission)X.enable(15);if(B.sheen)X.enable(16);if(B.opaque)X.enable(17);if(B.pointsUvs)X.enable(18);if(B.decodeVideoTexture)X.enable(19);if(B.decodeVideoTextureEmissive)X.enable(20);if(B.alphaToCoverage)X.enable(21);if(B.numLightProbeGrids>0)X.enable(22);if(B.hasPositionAttribute)X.enable(23);E.push(X.mask)}function M(E){let B=N[E.type],_;if(B){let S=S9[B];_=EW.clone(S.uniforms)}else _=E.uniforms;return _}function k(E,B){let _=H.get(B);if(_!==void 0)++_.usedTimes;else _=new k1(J,B,E,Z),G.push(_),H.set(B,_);return _}function I(E){if(--E.usedTimes===0){let B=G.indexOf(E);G[B]=G[G.length-1],G.pop(),H.delete(E.cacheKey),E.destroy()}}function C(E){W.remove(E)}function A(){W.dispose()}return{getParameters:F,getProgramCacheKey:z,getUniforms:M,acquireProgram:k,releaseProgram:I,releaseShaderCache:C,programs:G,dispose:A}}function _1(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let W=J.get(X);if(W===void 0)W={},J.set(X,W);return W}function K(X){J.delete(X)}function Z(X,W,Y){J.get(X)[W]=Y}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function P1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function gW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function pW(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function X(N){let D=0;if(N.isInstancedMesh)D+=2;if(N.isSkinnedMesh)D+=1;return D}function W(N,D,F,z,O,V){let M=J[Q];if(M===void 0)M={id:N.id,object:N,geometry:D,material:F,materialVariant:X(N),groupOrder:z,renderOrder:N.renderOrder,z:O,group:V},J[Q]=M;else M.id=N.id,M.object=N,M.geometry=D,M.material=F,M.materialVariant=X(N),M.groupOrder=z,M.renderOrder=N.renderOrder,M.z=O,M.group=V;return Q++,M}function Y(N,D,F,z,O,V,M){if(M.reversedDepth===!0)O=-O;let k=W(N,D,F,z,O,V);if(F.transmission>0)K.push(k);else if(F.transparent===!0)Z.push(k);else $.push(k)}function G(N,D,F,z,O,V){let M=W(N,D,F,z,O,V);if(F.transmission>0)K.unshift(M);else if(F.transparent===!0)Z.unshift(M);else $.unshift(M)}function H(N,D){if($.length>1)$.sort(N||P1);if(K.length>1)K.sort(D||gW);if(Z.length>1)Z.sort(D||gW)}function q(){for(let N=Q,D=J.length;N<D;N++){let F=J[N];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:Y,unshift:G,finish:q,sort:H}}function T1(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),X;if(U===void 0)X=new pW,J.set(K,[X]);else if(Z>=U.length)X=new pW,U.push(X);else X=U[Z];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function S1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new u,color:new s0};break;case"SpotLight":$={position:new u,direction:new u,color:new s0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new u,color:new s0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new u,skyColor:new s0,groundColor:new s0};break;case"RectAreaLight":$={color:new s0,position:new u,halfWidth:new u,halfHeight:new u};break}return J[Q.id]=$,$}}}function j1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var v1=0;function f1(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function b1(J){let Q=new S1,$=j1(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Z=new u,U=new VJ,X=new VJ;function W(G){let H=0,q=0,N=0,D=0,F=0,z=0,O=0,V=0,M=0,k=0,I=0,C=0,A=0,E=0,B=0,_=0;G.sort(f1);for(let T=0,p=G.length;T<p;T++){let y=G[T],h=y.color,n=y.intensity,o=y.distance,x=null;if(y.shadow&&y.shadow.map)if(y.shadow.map.texture.format===M8)x=y.shadow.map.texture;else x=y.shadow.map.depthTexture||y.shadow.map.texture;if(y.isAmbientLight)H+=h.r*n,q+=h.g*n,N+=h.b*n;else if(y.isSunLight){let Q0=Q.get(y);if(Q0.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let d=y.shadow,J0=$.get(y);J0.shadowIntensity=d.intensity,J0.shadowBias=d.bias,J0.shadowNormalBias=d.normalBias,J0.shadowRadius=d.radius,J0.shadowMapSize.copy(d.mapSize).multiply(d.getFrameExtents()),K.sunShadow[F]=J0,K.sunShadowMap[F]=x;let M0=d.getViewportCount();for(let Y0=0;Y0<M0;Y0++)K.sunShadowMatrix[z+Y0]=d.getMatrix(Y0),K.sunShadowCascade[z+Y0]=d._cascadeData[Y0];z+=M0,F++}K.sun[D]=Q0,D++}else if(y.isDirectionalLight){let Q0=Q.get(y);if(Q0.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let d=y.shadow,J0=$.get(y);J0.shadowIntensity=d.intensity,J0.shadowBias=d.bias,J0.shadowNormalBias=d.normalBias,J0.shadowRadius=d.radius,J0.shadowMapSize=d.mapSize,K.directionalShadow[O]=J0,K.directionalShadowMap[O]=x,K.directionalShadowMatrix[O]=y.shadow.matrix,C++}K.directional[O]=Q0,O++}else if(y.isSpotLight){let Q0=Q.get(y);Q0.position.setFromMatrixPosition(y.matrixWorld),Q0.color.copy(h).multiplyScalar(n),Q0.distance=o,Q0.coneCos=Math.cos(y.angle),Q0.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),Q0.decay=y.decay,K.spot[M]=Q0;let d=y.shadow;if(y.map){if(K.spotLightMap[B]=y.map,B++,d.updateMatrices(y),y.castShadow)_++}if(K.spotLightMatrix[M]=d.matrix,y.castShadow){let J0=$.get(y);J0.shadowIntensity=d.intensity,J0.shadowBias=d.bias,J0.shadowNormalBias=d.normalBias,J0.shadowRadius=d.radius,J0.shadowMapSize=d.mapSize,K.spotShadow[M]=J0,K.spotShadowMap[M]=x,E++}M++}else if(y.isRectAreaLight){let Q0=Q.get(y);Q0.color.copy(h).multiplyScalar(n),Q0.halfWidth.set(y.width*0.5,0,0),Q0.halfHeight.set(0,y.height*0.5,0),K.rectArea[k]=Q0,k++}else if(y.isPointLight){let Q0=Q.get(y);if(Q0.color.copy(y.color).multiplyScalar(y.intensity),Q0.distance=y.distance,Q0.decay=y.decay,y.castShadow){let d=y.shadow,J0=$.get(y);J0.shadowIntensity=d.intensity,J0.shadowBias=d.bias,J0.shadowNormalBias=d.normalBias,J0.shadowRadius=d.radius,J0.shadowMapSize=d.mapSize,J0.shadowCameraNear=d.camera.near,J0.shadowCameraFar=d.camera.far,K.pointShadow[V]=J0,K.pointShadowMap[V]=x,K.pointShadowMatrix[V]=y.shadow.matrix,A++}K.point[V]=Q0,V++}else if(y.isHemisphereLight){let Q0=Q.get(y);Q0.skyColor.copy(y.color).multiplyScalar(n),Q0.groundColor.copy(y.groundColor).multiplyScalar(n),K.hemi[I]=Q0,I++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=I0.LTC_FLOAT_1,K.rectAreaLTC2=I0.LTC_FLOAT_2;else K.rectAreaLTC1=I0.LTC_HALF_1,K.rectAreaLTC2=I0.LTC_HALF_2;K.ambient[0]=H,K.ambient[1]=q,K.ambient[2]=N;let S=K.hash;if(S.sunLength!==D||S.directionalLength!==O||S.pointLength!==V||S.spotLength!==M||S.rectAreaLength!==k||S.hemiLength!==I||S.numSunShadows!==F||S.numDirectionalShadows!==C||S.numPointShadows!==A||S.numSpotShadows!==E||S.numSpotMaps!==B)K.sun.length=D,K.directional.length=O,K.spot.length=M,K.rectArea.length=k,K.point.length=V,K.hemi.length=I,K.sunShadow.length=F,K.sunShadowMap.length=F,K.sunShadowMatrix.length=z,K.sunShadowCascade.length=z,K.directionalShadow.length=C,K.directionalShadowMap.length=C,K.directionalShadowMatrix.length=C,K.pointShadow.length=A,K.pointShadowMap.length=A,K.pointShadowMatrix.length=A,K.spotShadow.length=E,K.spotShadowMap.length=E,K.spotLightMatrix.length=E+B-_,K.spotLightMap.length=B,K.numSpotLightShadowsWithMaps=_,S.sunLength=D,S.directionalLength=O,S.pointLength=V,S.spotLength=M,S.rectAreaLength=k,S.hemiLength=I,S.numSunShadows=F,S.numDirectionalShadows=C,S.numPointShadows=A,S.numSpotShadows=E,S.numSpotMaps=B,K.version=v1++}function Y(G,H){let q=0,N=0,D=0,F=0,z=0,O=0,V=H.matrixWorldInverse;for(let M=0,k=G.length;M<k;M++){let I=G[M];if(I.isSunLight){let C=K.sun[q];C.direction.setFromMatrixPosition(I.matrixWorld),C.direction.transformDirection(V),q++}else if(I.isDirectionalLight){let C=K.directional[N];C.direction.setFromMatrixPosition(I.matrixWorld),Z.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(Z),C.direction.transformDirection(V),N++}else if(I.isSpotLight){let C=K.spot[F];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(V),C.direction.setFromMatrixPosition(I.matrixWorld),Z.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(Z),C.direction.transformDirection(V),F++}else if(I.isRectAreaLight){let C=K.rectArea[z];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(V),X.identity(),U.copy(I.matrixWorld),U.premultiply(V),X.extractRotation(U),C.halfWidth.set(I.width*0.5,0,0),C.halfHeight.set(0,I.height*0.5,0),C.halfWidth.applyMatrix4(X),C.halfHeight.applyMatrix4(X),z++}else if(I.isPointLight){let C=K.point[D];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(V),D++}else if(I.isHemisphereLight){let C=K.hemi[O];C.direction.setFromMatrixPosition(I.matrixWorld),C.direction.transformDirection(V),O++}}}return{setup:W,setupView:Y,state:K}}function mW(J){let Q=new b1(J),$=[],K=[],Z=[];function U(q){H.camera=q,$.length=0,K.length=0,Z.length=0}function X(q){if(q.isLightProbeGrid)Z.push(q);else $.push(q)}function W(q){K.push(q)}function Y(){Q.setup($),Z.sort((q,N)=>q.priority-N.priority||q.id-N.id)}function G(q){Q.setupView($,q)}let H={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:H,setupLights:Y,setupLightsView:G,pushLight:X,pushShadow:W}}function y1(J){let Q=new WeakMap;function $(Z,U=0){let X=Q.get(Z),W;if(X===void 0)W=new mW(J),Q.set(Z,[W]);else if(U>=X.length)W=new mW(J),X.push(W);else W=X[U];return W}function K(){Q=new WeakMap}return{get:$,dispose:K}}var h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`,g1=[new u(1,0,0),new u(-1,0,0),new u(0,1,0),new u(0,-1,0),new u(0,0,1),new u(0,0,-1)],p1=[new u(0,-1,0),new u(0,-1,0),new u(0,0,1),new u(0,0,-1),new u(0,-1,0),new u(0,-1,0)],uW=new VJ,a6=new u,OZ=new u;function m1(J,Q,$){let K=new Y6,Z=new o0,U=new o0,X=new zJ,W=new aK,Y=new rK,G={},H=$.maxTextureSize,q={[H6]:nJ,[nJ]:H6,[w9]:w9},N=new V9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o0},radius:{value:4}},vertexShader:h1,fragmentShader:x1}),D=N.clone();D.defines.HORIZONTAL_PASS=1;let F=new lJ;F.setAttribute("position",new C9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new MJ(F,N),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=x6;let V=this.type;this.render=function(A,E,B){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(A.length===0)return;if(this.type===EX)g0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=x6;let _=J.getRenderTarget(),S=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending(V8),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let y=V!==this.type;if(y)E.traverse(function(h){if(h.material)if(Array.isArray(h.material))h.material.forEach((n)=>n.needsUpdate=!0);else h.material.needsUpdate=!0});for(let h=0,n=A.length;h<n;h++){let o=A[h],x=o.shadow;if(x===void 0){g0("WebGLShadowMap:",o,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;Z.copy(x.mapSize);let Q0=x.getFrameExtents();if(Z.multiply(Q0),U.copy(x.mapSize),Z.x>H||Z.y>H){if(Z.x>H)U.x=Math.floor(H/Q0.x),Z.x=U.x*Q0.x,x.mapSize.x=U.x;if(Z.y>H)U.y=Math.floor(H/Q0.y),Z.y=U.y*Q0.y,x.mapSize.y=U.y}let d=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=d,x.map===null||y===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===G6){if(o.isPointLight){g0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new K9(Z.x,Z.y,{format:M8,type:P9,minFilter:$9,magFilter:$9,generateMipmaps:!1}),x.map.texture.name=o.name+".shadowMap",x.map.depthTexture=new X8(Z.x,Z.y,_9),x.map.depthTexture.name=o.name+".shadowMapDepth",x.map.depthTexture.format=R8,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=gJ,x.map.depthTexture.magFilter=gJ}else{if(o.isPointLight)x.map=new jQ(Z.x),x.map.depthTexture=new IQ(Z.x,U8);else x.map=new K9(Z.x,Z.y),x.map.depthTexture=new X8(Z.x,Z.y,U8);if(x.map.depthTexture.name=o.name+".shadowMap",x.map.depthTexture.format=R8,this.type===x6)x.map.depthTexture.compareFunction=d?xK:hK,x.map.depthTexture.minFilter=$9,x.map.depthTexture.magFilter=$9;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=gJ,x.map.depthTexture.magFilter=gJ}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==Z.x||x.map.height!==Z.y))x.map.setSize(Z.x,Z.y);let J0=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(o.isPointLight!==!0)x.updateMatrices(o,B);let M0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:B.layers;for(let Y0=0;Y0<J0;Y0++){let i=x.getCamera(Y0);if(o.isPointLight){let{camera:f,matrix:v}=x,r=o.distance||f.far;if(r!==f.far)f.far=r,f.updateProjectionMatrix();a6.setFromMatrixPosition(o.matrixWorld),f.position.copy(a6),OZ.copy(f.position),OZ.add(g1[Y0]),f.up.copy(p1[Y0]),f.lookAt(OZ),f.updateMatrixWorld(),v.makeTranslation(-a6.x,-a6.y,-a6.z),uW.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),x._frustum.setFromProjectionMatrix(uW,f.coordinateSystem,f.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,Y0),J.clear();else{if(Y0===0)J.setRenderTarget(x.map),J.clear();let f=x.getViewport(Y0);X.set(U.x*f.x,U.y*f.y,U.x*f.z,U.y*f.w),p.viewport(X)}K=x.getFrustum(Y0),I(E,B,i,o,M0,this.type)}if(x.isPointLightShadow!==!0&&this.type===G6)M(x,B);x.needsUpdate=!1}V=this.type,O.needsUpdate=!1,J.setRenderTarget(_,S,T)};function M(A,E){let B=Q.update(z);if(N.defines.VSM_SAMPLES!==A.blurSamples)N.defines.VSM_SAMPLES=A.blurSamples,D.defines.VSM_SAMPLES=A.blurSamples,N.needsUpdate=!0,D.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new K9(Z.x,Z.y,{format:M8,type:P9});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);N.uniforms.shadow_pass.value=A.map.depthTexture,N.uniforms.resolution.value.set(A.map.width,A.map.height),N.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(E,null,B,N,z,null),D.uniforms.shadow_pass.value=A.mapPass.texture,D.uniforms.resolution.value.set(A.map.width,A.map.height),D.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(E,null,B,D,z,null)}function k(A,E,B,_){let S=null,T=B.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)S=T;else if(S=B.isPointLight===!0?Y:W,J.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let p=S.uuid,y=E.uuid,h=G[p];if(h===void 0)h={},G[p]=h;let n=h[y];if(n===void 0)n=S.clone(),h[y]=n,E.addEventListener("dispose",C);S=n}if(S.visible=E.visible,S.wireframe=E.wireframe,_===G6)S.side=E.shadowSide!==null?E.shadowSide:E.side;else S.side=E.shadowSide!==null?E.shadowSide:q[E.side];if(S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?0.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,B.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let p=J.properties.get(S);p.light=B}return S}function I(A,E,B,_,S,T){if(A.visible===!1)return;if(A.layers.test(S)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&T===G6)&&(!A.frustumCulled||A.intersectsFrustum(K))){A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld);let h=Q.update(A),n=A.material;if(Array.isArray(n)){let o=h.groups;for(let x=0,Q0=o.length;x<Q0;x++){let d=o[x],J0=n[d.materialIndex];if(J0&&J0.visible){let M0=k(A,J0,_,T);A.onBeforeShadow(J,A,E,B,h,M0,d),J.renderBufferDirect(B,null,h,M0,A,d),A.onAfterShadow(J,A,E,B,h,M0,d)}}}else if(n.visible){let o=k(A,n,_,T);A.onBeforeShadow(J,A,E,B,h,o,null),J.renderBufferDirect(B,null,h,o,A,null),A.onAfterShadow(J,A,E,B,h,o,null)}}}let y=A.children;for(let h=0,n=y.length;h<n;h++)I(y[h],E,B,_,S,T)}function C(A){A.target.removeEventListener("dispose",C);for(let B in G){let _=G[B],S=A.target.uuid;if(S in _)_[S].dispose(),delete _[S]}}}function u1(J,Q){function $(){let P=!1,a=new zJ,U0=null,N0=new zJ(0,0,0,0);return{setMask:function(L0){if(U0!==L0&&!P)J.colorMask(L0,L0,L0,L0),U0=L0},setLocked:function(L0){P=L0},setClear:function(L0,k0,_0,O0,i0){if(i0===!0)L0*=O0,k0*=O0,_0*=O0;if(a.set(L0,k0,_0,O0),N0.equals(a)===!1)J.clearColor(L0,k0,_0,O0),N0.copy(a)},reset:function(){P=!1,U0=null,N0.set(-1,0,0,0)}}}function K(){let P=!1,a=!1,U0=null,N0=null,L0=null;return{setReversed:function(k0){if(a!==k0){let _0=Q.get("EXT_clip_control");if(k0)_0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.ZERO_TO_ONE_EXT);else _0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.NEGATIVE_ONE_TO_ONE_EXT);a=k0;let O0=L0;L0=null,this.setClear(O0)}},getReversed:function(){return a},setTest:function(k0){if(k0)e(J.DEPTH_TEST);else Z0(J.DEPTH_TEST)},setMask:function(k0){if(U0!==k0&&!P)J.depthMask(k0),U0=k0},setFunc:function(k0){if(a)k0=qW[k0];if(N0!==k0){switch(k0){case xX:J.depthFunc(J.NEVER);break;case gX:J.depthFunc(J.ALWAYS);break;case pX:J.depthFunc(J.LESS);break;case l$:J.depthFunc(J.LEQUAL);break;case mX:J.depthFunc(J.EQUAL);break;case uX:J.depthFunc(J.GEQUAL);break;case lX:J.depthFunc(J.GREATER);break;case dX:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}N0=k0}},setLocked:function(k0){P=k0},setClear:function(k0){if(L0!==k0){if(L0=k0,a)k0=1-k0;J.clearDepth(k0)}},reset:function(){P=!1,U0=null,N0=null,L0=null,a=!1}}}function Z(){let P=!1,a=null,U0=null,N0=null,L0=null,k0=null,_0=null,O0=null,i0=null;return{setTest:function(v0){if(!P)if(v0)e(J.STENCIL_TEST);else Z0(J.STENCIL_TEST)},setMask:function(v0){if(a!==v0&&!P)J.stencilMask(v0),a=v0},setFunc:function(v0,B0,t0){if(U0!==v0||N0!==B0||L0!==t0)J.stencilFunc(v0,B0,t0),U0=v0,N0=B0,L0=t0},setOp:function(v0,B0,t0){if(k0!==v0||_0!==B0||O0!==t0)J.stencilOp(v0,B0,t0),k0=v0,_0=B0,O0=t0},setLocked:function(v0){P=v0},setClear:function(v0){if(i0!==v0)J.clearStencil(v0),i0=v0},reset:function(){P=!1,a=null,U0=null,N0=null,L0=null,k0=null,_0=null,O0=null,i0=null}}}let U=new $,X=new K,W=new Z,Y={},G=new WeakMap,H={},q={},N={},D=new WeakMap,F=[],z=null,O=!1,V=null,M=null,k=null,I=null,C=null,A=null,E=null,B=new s0(0,0,0),_=0,S=!1,T=null,p=null,y=null,h=null,n=null,o=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,Q0=0,d=J.getParameter(J.VERSION);if(d.indexOf("WebGL")!==-1)Q0=parseFloat(/^WebGL (\d)/.exec(d)[1]),x=Q0>=1;else if(d.indexOf("OpenGL ES")!==-1)Q0=parseFloat(/^OpenGL ES (\d)/.exec(d)[1]),x=Q0>=2;let J0=null,M0={},Y0=J.getParameter(J.SCISSOR_BOX),i=J.getParameter(J.VIEWPORT),f=new zJ().fromArray(Y0),v=new zJ().fromArray(i);function r(P,a,U0,N0){let L0=new Uint8Array(4),k0=J.createTexture();J.bindTexture(P,k0),J.texParameteri(P,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(P,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let _0=0;_0<U0;_0++)if(P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texImage3D(a,0,J.RGBA,1,1,N0,0,J.RGBA,J.UNSIGNED_BYTE,L0);else J.texImage2D(a+_0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,L0);return k0}let W0={};W0[J.TEXTURE_2D]=r(J.TEXTURE_2D,J.TEXTURE_2D,1),W0[J.TEXTURE_CUBE_MAP]=r(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),W0[J.TEXTURE_2D_ARRAY]=r(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),W0[J.TEXTURE_3D]=r(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),X.setClear(1),W.setClear(0),e(J.DEPTH_TEST),X.setFunc(l$),r0(!1),qJ(g$),e(J.CULL_FACE),n0(V8);function e(P){if(H[P]!==!0)J.enable(P),H[P]=!0}function Z0(P){if(H[P]!==!1)J.disable(P),H[P]=!1}function R0(P,a){if(P===J.FRAMEBUFFER){if(N[J.DRAW_FRAMEBUFFER]===a&&N[J.READ_FRAMEBUFFER]===a)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,a),N[J.DRAW_FRAMEBUFFER]=a,N[J.READ_FRAMEBUFFER]=a,!0}if(N[P]===a)return!1;return J.bindFramebuffer(P,a),N[P]=a,!0}function V0(P){if(P===J.FRAMEBUFFER)P=J.DRAW_FRAMEBUFFER;return N[P]||null}function p0(P,a){let U0=F,N0=!1;if(P){if(U0=D.get(a),U0===void 0)U0=[],D.set(a,U0);let L0=P.textures;if(U0.length!==L0.length||U0[0]!==J.COLOR_ATTACHMENT0){for(let k0=0,_0=L0.length;k0<_0;k0++)U0[k0]=J.COLOR_ATTACHMENT0+k0;U0.length=L0.length,N0=!0}}else if(U0[0]!==J.BACK)U0[0]=J.BACK,N0=!0;if(N0)J.drawBuffers(U0)}function A0(P){if(z!==P)return J.useProgram(P),z=P,!0;return!1}let m0={[N6]:J.FUNC_ADD,[RX]:J.FUNC_SUBTRACT,[MX]:J.FUNC_REVERSE_SUBTRACT};m0[LX]=J.MIN,m0[BX]=J.MAX;let u0={[IX]:J.ZERO,[kX]:J.ONE,[CX]:J.SRC_COLOR,[AX]:J.SRC_ALPHA,[vX]:J.SRC_ALPHA_SATURATE,[SX]:J.DST_COLOR,[PX]:J.DST_ALPHA,[wX]:J.ONE_MINUS_SRC_COLOR,[_X]:J.ONE_MINUS_SRC_ALPHA,[jX]:J.ONE_MINUS_DST_COLOR,[TX]:J.ONE_MINUS_DST_ALPHA,[fX]:J.CONSTANT_COLOR,[bX]:J.ONE_MINUS_CONSTANT_COLOR,[yX]:J.CONSTANT_ALPHA,[hX]:J.ONE_MINUS_CONSTANT_ALPHA};function n0(P,a,U0,N0,L0,k0,_0,O0,i0,v0){if(P===V8){if(O===!0)Z0(J.BLEND),O=!1;return}if(O===!1)e(J.BLEND),O=!0;if(P!==zX){if(P!==V||v0!==S){if(M!==N6||C!==N6)J.blendEquation(J.FUNC_ADD),M=N6,C=N6;if(v0)switch(P){case g6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case p$:J.blendFunc(J.ONE,J.ONE);break;case m$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case u$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:x0("WebGLState: Invalid blending: ",P);break}else switch(P){case g6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case p$:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case m$:x0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case u$:x0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:x0("WebGLState: Invalid blending: ",P);break}k=null,I=null,A=null,E=null,B.set(0,0,0),_=0,V=P,S=v0}return}if(L0=L0||a,k0=k0||U0,_0=_0||N0,a!==M||L0!==C)J.blendEquationSeparate(m0[a],m0[L0]),M=a,C=L0;if(U0!==k||N0!==I||k0!==A||_0!==E)J.blendFuncSeparate(u0[U0],u0[N0],u0[k0],u0[_0]),k=U0,I=N0,A=k0,E=_0;if(O0.equals(B)===!1||i0!==_)J.blendColor(O0.r,O0.g,O0.b,i0),B.copy(O0),_=i0;V=P,S=!1}function d0(P,a){P.side===w9?Z0(J.CULL_FACE):e(J.CULL_FACE);let U0=P.side===nJ;if(a)U0=!U0;r0(U0),P.blending===g6&&P.transparent===!1?n0(V8):n0(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),X.setFunc(P.depthFunc),X.setTest(P.depthTest),X.setMask(P.depthWrite),U.setMask(P.colorWrite);let N0=P.stencilWrite;if(W.setTest(N0),N0)W.setMask(P.stencilWriteMask),W.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),W.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);BJ(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?e(J.SAMPLE_ALPHA_TO_COVERAGE):Z0(J.SAMPLE_ALPHA_TO_COVERAGE)}function r0(P){if(T!==P){if(P)J.frontFace(J.CW);else J.frontFace(J.CCW);T=P}}function qJ(P){if(P!==FX){if(e(J.CULL_FACE),P!==p)if(P===g$)J.cullFace(J.BACK);else if(P===VX)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else Z0(J.CULL_FACE);p=P}function CJ(P){if(P!==y){if(x)J.lineWidth(P);y=P}}function BJ(P,a,U0){if(P){if(e(J.POLYGON_OFFSET_FILL),h!==a||n!==U0){if(h=a,n=U0,X.getReversed())a=-a,U0=-U0;J.polygonOffset(a,U0)}}else Z0(J.POLYGON_OFFSET_FILL)}function PJ(P){if(P)e(J.SCISSOR_TEST);else Z0(J.SCISSOR_TEST)}function b(P){if(P===void 0)P=J.TEXTURE0+o-1;if(J0!==P)J.activeTexture(P),J0=P}function vJ(P,a,U0){if(U0===void 0)if(J0===null)U0=J.TEXTURE0+o-1;else U0=J0;let N0=M0[U0];if(N0===void 0)N0={type:void 0,texture:void 0},M0[U0]=N0;if(N0.type!==P||N0.texture!==a){if(J0!==U0)J.activeTexture(U0),J0=U0;J.bindTexture(P,a||W0[P]),N0.type=P,N0.texture=a}}function UJ(){let P=M0[J0];if(P!==void 0&&P.type!==void 0)J.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function EJ(){try{J.compressedTexImage2D(...arguments)}catch(P){x0("WebGLState:",P)}}function q0(){try{J.compressedTexImage3D(...arguments)}catch(P){x0("WebGLState:",P)}}function WJ(){try{J.texSubImage2D(...arguments)}catch(P){x0("WebGLState:",P)}}function $0(){try{J.texSubImage3D(...arguments)}catch(P){x0("WebGLState:",P)}}function G0(){try{J.compressedTexSubImage2D(...arguments)}catch(P){x0("WebGLState:",P)}}function b0(){try{J.compressedTexSubImage3D(...arguments)}catch(P){x0("WebGLState:",P)}}function w(){try{J.texStorage2D(...arguments)}catch(P){x0("WebGLState:",P)}}function R(){try{J.texStorage3D(...arguments)}catch(P){x0("WebGLState:",P)}}function g(){try{J.texImage2D(...arguments)}catch(P){x0("WebGLState:",P)}}function X0(){try{J.texImage3D(...arguments)}catch(P){x0("WebGLState:",P)}}function K0(P){if(q[P]!==void 0)return q[P];else return J.getParameter(P)}function H0(P,a){if(q[P]!==a)J.pixelStorei(P,a),q[P]=a}function D0(P){if(f.equals(P)===!1)J.scissor(P.x,P.y,P.z,P.w),f.copy(P)}function s(P){if(v.equals(P)===!1)J.viewport(P.x,P.y,P.z,P.w),v.copy(P)}function t(P,a){let U0=G.get(a);if(U0===void 0)U0=new WeakMap,G.set(a,U0);let N0=U0.get(P);if(N0===void 0)N0=J.getUniformBlockIndex(a,P.name),J.uniformBlockBinding(a,N0,N0),U0.set(P,N0)}function F0(P,a,U0){let L0=G.get(a).get(P);if(Y[L0]!==U0)J.bindBufferBase(J.UNIFORM_BUFFER,L0,U0),Y[L0]=U0}function y0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),H={},q={},J0=null,M0={},N={},Y={},D=new WeakMap,F=[],z=null,O=!1,V=null,M=null,k=null,I=null,C=null,A=null,E=null,B=new s0(0,0,0),_=0,S=!1,T=null,p=null,y=null,h=null,n=null,f.set(0,0,J.canvas.width,J.canvas.height),v.set(0,0,J.canvas.width,J.canvas.height),U.reset(),X.reset(),W.reset()}return{buffers:{color:U,depth:X,stencil:W},enable:e,disable:Z0,bindFramebuffer:R0,getBoundFramebuffer:V0,drawBuffers:p0,useProgram:A0,setBlending:n0,setMaterial:d0,setFlipSided:r0,setCullFace:qJ,setLineWidth:CJ,setPolygonOffset:BJ,setScissorTest:PJ,activeTexture:b,bindTexture:vJ,unbindTexture:UJ,compressedTexImage2D:EJ,compressedTexImage3D:q0,texImage2D:g,texImage3D:X0,pixelStorei:H0,getParameter:K0,updateUBOMapping:t,uniformBlockBinding:F0,texStorage2D:w,texStorage3D:R,texSubImage2D:WJ,texSubImage3D:$0,compressedTexSubImage2D:G0,compressedTexSubImage3D:b0,scissor:D0,viewport:s,reset:y0}}function l1(J,Q,$,K,Z,U,X){let W=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),G=new o0,H=new WeakMap,q=new Set,N,D=new WeakMap,F=new Set,z=new FinalizationRegistry((w)=>F.delete(w)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function V(w,R){return O?new OffscreenCanvas(w,R):X6("canvas")}function M(w,R,g){let X0=1,K0=b0(w);if(K0.width>g||K0.height>g)X0=g/Math.max(K0.width,K0.height);if(X0<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let H0=Math.floor(X0*K0.width),D0=Math.floor(X0*K0.height);if(N===void 0)N=V(H0,D0);let s=R?V(H0,D0):N;return s.width=H0,s.height=D0,s.getContext("2d").drawImage(w,0,0,H0,D0),g0("WebGLRenderer: Texture has been resized from ("+K0.width+"x"+K0.height+") to ("+H0+"x"+D0+")."),s}else{if("data"in w)g0("WebGLRenderer: Image in DataTexture is too big ("+K0.width+"x"+K0.height+").");return w}return w}function k(w){if(w.type===_9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return w.generateMipmaps}function I(w){J.generateMipmap(w)}function C(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(w,R,g,X0,K0,H0=!1){if(w!==null){if(J[w]!==void 0)return J[w];g0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let D0;if(X0){if(D0=Q.get("EXT_texture_norm16"),!D0)g0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let s=R;if(R===J.RED){if(g===J.FLOAT)s=J.R32F;if(g===J.HALF_FLOAT)s=J.R16F;if(g===J.UNSIGNED_BYTE)s=J.R8;if(g===J.UNSIGNED_SHORT&&D0)s=D0.R16_EXT;if(g===J.SHORT&&D0)s=D0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.R8UI;if(g===J.UNSIGNED_SHORT)s=J.R16UI;if(g===J.UNSIGNED_INT)s=J.R32UI;if(g===J.BYTE)s=J.R8I;if(g===J.SHORT)s=J.R16I;if(g===J.INT)s=J.R32I}if(R===J.RG){if(g===J.FLOAT)s=J.RG32F;if(g===J.HALF_FLOAT)s=J.RG16F;if(g===J.UNSIGNED_BYTE)s=J.RG8;if(g===J.UNSIGNED_SHORT&&D0)s=D0.RG16_EXT;if(g===J.SHORT&&D0)s=D0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RG8UI;if(g===J.UNSIGNED_SHORT)s=J.RG16UI;if(g===J.UNSIGNED_INT)s=J.RG32UI;if(g===J.BYTE)s=J.RG8I;if(g===J.SHORT)s=J.RG16I;if(g===J.INT)s=J.RG32I}if(R===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RGB8UI;if(g===J.UNSIGNED_SHORT)s=J.RGB16UI;if(g===J.UNSIGNED_INT)s=J.RGB32UI;if(g===J.BYTE)s=J.RGB8I;if(g===J.SHORT)s=J.RGB16I;if(g===J.INT)s=J.RGB32I}if(R===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)s=J.RGBA16UI;if(g===J.UNSIGNED_INT)s=J.RGBA32UI;if(g===J.BYTE)s=J.RGBA8I;if(g===J.SHORT)s=J.RGBA16I;if(g===J.INT)s=J.RGBA32I}if(R===J.RGB){if(g===J.UNSIGNED_SHORT&&D0)s=D0.RGB16_EXT;if(g===J.SHORT&&D0)s=D0.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)s=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)s=J.R11F_G11F_B10F}if(R===J.RGBA){let t=H0?yK:$J.getTransfer(K0);if(g===J.FLOAT)s=J.RGBA32F;if(g===J.HALF_FLOAT)s=J.RGBA16F;if(g===J.UNSIGNED_BYTE)s=t===NJ?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&D0)s=D0.RGBA16_EXT;if(g===J.SHORT&&D0)s=D0.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)s=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)s=J.RGB5_A1}if(s===J.R16F||s===J.R32F||s===J.RG16F||s===J.RG32F||s===J.RGBA16F||s===J.RGBA32F)Q.get("EXT_color_buffer_float");return s}function E(w,R){let g;if(w){if(R===null||R===U8||R===z8)g=J.DEPTH24_STENCIL8;else if(R===_9)g=J.DEPTH32F_STENCIL8;else if(R===u6)g=J.DEPTH24_STENCIL8,g0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===U8||R===z8)g=J.DEPTH_COMPONENT24;else if(R===_9)g=J.DEPTH_COMPONENT32F;else if(R===u6)g=J.DEPTH_COMPONENT16;return g}function B(w,R){if(k(w)===!0||w.isFramebufferTexture&&w.minFilter!==gJ&&w.minFilter!==$9)return Math.log2(Math.max(R.width,R.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return R.mipmaps.length;else return 1}function _(w){let R=new WeakRef(w);K.get(w).__ref=R,F.add(R),z.register(w,R,R)}function S(w){let R=K.get(w).__ref;if(R===void 0)return;F.delete(R),z.unregister(R)}function T(w){y(w.target)}function p(w){h(w.target)}function y(w){if(w.removeEventListener("dispose",T),S(w),o(w),w.isVideoTexture)H.delete(w);if(w.isHTMLTexture)q.delete(w)}function h(w){w.removeEventListener("dispose",p),S(w),Q0(w)}function n(){for(let w of F){let R=w.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)h(R);else y(R)}F.clear(),q.clear()}function o(w){let R=K.get(w);if(R.__webglInit===void 0)return;let g=w.source,X0=D.get(g);if(X0){let K0=X0[R.__cacheKey];if(K0.usedTimes--,K0.usedTimes===0)x(w);if(Object.keys(X0).length===0)D.delete(g)}K.remove(w)}function x(w){let R=K.get(w);J.deleteTexture(R.__webglTexture);let g=w.source,X0=D.get(g);delete X0[R.__cacheKey],X.memory.textures--}function Q0(w){let R=K.get(w);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let g=w.depthTexture;if(g&&g.renderTarget===w)y(g);if(w.isWebGLCubeRenderTarget)for(let K0=0;K0<6;K0++){if(Array.isArray(R.__webglFramebuffer[K0]))for(let H0=0;H0<R.__webglFramebuffer[K0].length;H0++)J.deleteFramebuffer(R.__webglFramebuffer[K0][H0]);else J.deleteFramebuffer(R.__webglFramebuffer[K0]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[K0])}else{if(Array.isArray(R.__webglFramebuffer))for(let K0=0;K0<R.__webglFramebuffer.length;K0++)J.deleteFramebuffer(R.__webglFramebuffer[K0]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let K0=0;K0<R.__webglColorRenderbuffer.length;K0++)if(R.__webglColorRenderbuffer[K0])J.deleteRenderbuffer(R.__webglColorRenderbuffer[K0])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X0=w.textures;for(let K0=0,H0=X0.length;K0<H0;K0++){let D0=K.get(X0[K0]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),X.memory.textures--;K.remove(X0[K0])}K.remove(w)}let d=0;function J0(){d=0}function M0(){return d}function Y0(w){d=w}function i(){let w=d;if(w>=Z.maxTextures)g0("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+Z.maxTextures);return d+=1,w}function f(w){let R=[];return R.push(w.wrapS),R.push(w.wrapT),R.push(w.wrapR||0),R.push(w.magFilter),R.push(w.minFilter),R.push(w.anisotropy),R.push(w.internalFormat),R.push(w.format),R.push(w.type),R.push(w.generateMipmaps),R.push(w.mipmapsAutoUpdate),R.push(w.premultiplyAlpha),R.push(w.flipY),R.push(w.unpackAlignment),R.push(w.colorSpace),R.join()}function v(w,R){let g=K.get(w);if(w.isVideoTexture)$0(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&g.__version!==w.version){let X0=w.image;if(X0===null)g0("WebGLRenderer: Texture marked for update but no image data found.");else if(X0.complete===!1)g0("WebGLRenderer: Texture marked for update but image is incomplete");else{n0(g,w,R);return}}else if(w.isExternalTexture)g.__webglTexture=w.sourceTexture?w.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+R)}function r(w,R){let g=K.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&g.__version!==w.version){n0(g,w,R);return}else if(w.isExternalTexture)g.__webglTexture=w.sourceTexture?w.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+R)}function W0(w,R){let g=K.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&g.__version!==w.version){n0(g,w,R);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+R)}function e(w,R){let g=K.get(w);if(w.version>0&&g.__version!==w.version){d0(g,w,R);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+R)}let Z0={[l9]:J.REPEAT,[$Q]:J.CLAMP_TO_EDGE,[iX]:J.MIRRORED_REPEAT},R0={[gJ]:J.NEAREST,[KQ]:J.NEAREST_MIPMAP_NEAREST,[r$]:J.NEAREST_MIPMAP_LINEAR,[$9]:J.LINEAR,[oX]:J.LINEAR_MIPMAP_NEAREST,[q6]:J.LINEAR_MIPMAP_LINEAR},V0={[ZW]:J.NEVER,[gK]:J.ALWAYS,[UW]:J.LESS,[hK]:J.LEQUAL,[XW]:J.EQUAL,[xK]:J.GEQUAL,[WW]:J.GREATER,[YW]:J.NOTEQUAL};function p0(w,R){let{magFilter:g,minFilter:X0}=R;if(R.type===_9&&R.format!==R8&&R.format!==c9&&Q.has("OES_texture_float_linear")===!1){if(g!==gJ||X0!==gJ&&X0!==KQ)k9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");g=gJ,X0=X0!==gJ&&X0!==$9&&R.mipmaps.length>0?KQ:gJ}if(J.texParameteri(w,J.TEXTURE_WRAP_S,Z0[R.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,Z0[R.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,Z0[R.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,R0[g]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,R0[X0]),R.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,V0[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===gJ)return;if(R.minFilter!==r$&&R.minFilter!==q6)return;if(R.type===_9&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||K.get(R).__currentAnisotropy){let K0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(w,K0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,Z.getMaxAnisotropy())),K.get(R).__currentAnisotropy=R.anisotropy}}}function A0(w,R){let g=!1;if(w.__webglInit===void 0)w.__webglInit=!0,R.addEventListener("dispose",T),_(R);let X0=R.source,K0=D.get(X0);if(K0===void 0)K0={},D.set(X0,K0);let H0=f(R);if(H0!==w.__cacheKey){if(K0[H0]===void 0)K0[H0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,g=!0;K0[H0].usedTimes++;let D0=K0[w.__cacheKey];if(D0!==void 0){if(K0[w.__cacheKey].usedTimes--,D0.usedTimes===0)x(R)}w.__cacheKey=H0,w.__webglTexture=K0[H0].texture}return g}function m0(w,R,g){return Math.floor(Math.floor(w/g)/R)}function u0(w,R,g,X0){let H0=w.updateRanges;if(H0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,g,X0,R.data);else{H0.sort((y0,P)=>y0.start-P.start);let D0=0;for(let y0=1;y0<H0.length;y0++){let P=H0[D0],a=H0[y0],U0=P.start+P.count,N0=m0(a.start,R.width,4),L0=m0(P.start,R.width,4);if(a.start<=U0+1&&N0===L0&&m0(a.start+a.count-1,R.width,4)===N0)P.count=Math.max(P.count,a.start+a.count-P.start);else++D0,H0[D0]=a}H0.length=D0+1;let s=$.getParameter(J.UNPACK_ROW_LENGTH),t=$.getParameter(J.UNPACK_SKIP_PIXELS),F0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let y0=0,P=H0.length;y0<P;y0++){let a=H0[y0],U0=Math.floor(a.start/4),N0=Math.ceil(a.count/4),L0=U0%R.width,k0=Math.floor(U0/R.width),_0=N0,O0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,L0),$.pixelStorei(J.UNPACK_SKIP_ROWS,k0),$.texSubImage2D(J.TEXTURE_2D,0,L0,k0,_0,1,g,X0,R.data)}w.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,s),$.pixelStorei(J.UNPACK_SKIP_PIXELS,t),$.pixelStorei(J.UNPACK_SKIP_ROWS,F0)}}function n0(w,R,g){let X0=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)X0=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)X0=J.TEXTURE_3D;let K0=A0(w,R),H0=R.source;$.bindTexture(X0,w.__webglTexture,J.TEXTURE0+g);let D0=K.get(H0);if(H0.version!==D0.__version||K0===!0){if($.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let O0=$J.getPrimaries($J.workingColorSpace),i0=R.colorSpace===L8?null:$J.getPrimaries(R.colorSpace),v0=R.colorSpace===L8||O0===i0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,v0)}$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let t=M(R.image,!1,Z.maxTextureSize);t=G0(R,t);let F0=U.convert(R.format,R.colorSpace),y0=U.convert(R.type),P=A(R.internalFormat,F0,y0,R.normalized,R.colorSpace,R.isVideoTexture);p0(X0,R);let a,U0=R.mipmaps,N0=R.isVideoTexture!==!0,L0=D0.__version===void 0||K0===!0,k0=H0.dataReady,_0=B(R,t);if(R.isDepthTexture){if(P=E(R.format===c9,R.type),L0)if(N0)$.texStorage2D(J.TEXTURE_2D,1,P,t.width,t.height);else $.texImage2D(J.TEXTURE_2D,0,P,t.width,t.height,0,F0,y0,null)}else if(R.isDataTexture)if(U0.length>0){if(N0&&L0)$.texStorage2D(J.TEXTURE_2D,_0,P,U0[0].width,U0[0].height);for(let O0=0,i0=U0.length;O0<i0;O0++)if(a=U0[O0],N0){if(k0)$.texSubImage2D(J.TEXTURE_2D,O0,0,0,a.width,a.height,F0,y0,a.data)}else $.texImage2D(J.TEXTURE_2D,O0,P,a.width,a.height,0,F0,y0,a.data);R.generateMipmaps=!1}else if(N0){if(L0)$.texStorage2D(J.TEXTURE_2D,_0,P,t.width,t.height);if(k0)u0(R,t,F0,y0)}else $.texImage2D(J.TEXTURE_2D,0,P,t.width,t.height,0,F0,y0,t.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(N0&&L0)$.texStorage3D(J.TEXTURE_2D_ARRAY,_0,P,U0[0].width,U0[0].height,t.depth);for(let O0=0,i0=U0.length;O0<i0;O0++)if(a=U0[O0],R.format!==d9)if(F0!==null)if(N0){if(k0)if(R.layerUpdates.size>0){let v0=qZ(a.width,a.height,R.format,R.type);for(let B0 of R.layerUpdates){let t0=a.data.subarray(B0*v0/a.data.BYTES_PER_ELEMENT,(B0+1)*v0/a.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,O0,0,0,B0,a.width,a.height,1,F0,t0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,O0,0,0,0,a.width,a.height,t.depth,F0,a.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,O0,P,a.width,a.height,t.depth,0,a.data,0,0);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(N0){if(k0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,O0,0,0,0,a.width,a.height,t.depth,F0,y0,a.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,O0,P,a.width,a.height,t.depth,0,F0,y0,a.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(N0&&L0)$.texStorage2D(J.TEXTURE_2D,_0,P,U0[0].width,U0[0].height);for(let O0=0,i0=U0.length;O0<i0;O0++)if(a=U0[O0],R.format!==d9)if(F0!==null)if(N0){if(k0)$.compressedTexSubImage2D(J.TEXTURE_2D,O0,0,0,a.width,a.height,F0,a.data)}else $.compressedTexImage2D(J.TEXTURE_2D,O0,P,a.width,a.height,0,a.data);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(N0){if(k0)$.texSubImage2D(J.TEXTURE_2D,O0,0,0,a.width,a.height,F0,y0,a.data)}else $.texImage2D(J.TEXTURE_2D,O0,P,a.width,a.height,0,F0,y0,a.data)}else if(R.isDataArrayTexture)if(N0){if(L0)$.texStorage3D(J.TEXTURE_2D_ARRAY,_0,P,t.width,t.height,t.depth);if(k0)if(R.layerUpdates.size>0){let O0=qZ(t.width,t.height,R.format,R.type);for(let i0 of R.layerUpdates){let v0=t.data.subarray(i0*O0/t.data.BYTES_PER_ELEMENT,(i0+1)*O0/t.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,i0,t.width,t.height,1,F0,y0,v0)}R.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,F0,y0,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,P,t.width,t.height,t.depth,0,F0,y0,t.data);else if(R.isData3DTexture)if(N0){if(L0)$.texStorage3D(J.TEXTURE_3D,_0,P,t.width,t.height,t.depth);if(k0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,F0,y0,t.data)}else $.texImage3D(J.TEXTURE_3D,0,P,t.width,t.height,t.depth,0,F0,y0,t.data);else if(R.isFramebufferTexture){if(L0)if(N0)$.texStorage2D(J.TEXTURE_2D,_0,P,t.width,t.height);else{let{width:O0,height:i0}=t;for(let v0=0;v0<_0;v0++)$.texImage2D(J.TEXTURE_2D,v0,P,O0,i0,0,F0,y0,null),O0>>=1,i0>>=1}}else if(R.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let O0=J.canvas;if(O0.getAttribute("content")!=="drawable")O0.setAttribute("content","drawable");if(!t.hasAttribute("drawable"))t.setAttribute("drawable","");if(t.parentNode!==O0){O0.appendChild(t),q.add(R),O0.onpaint=(t0)=>{let IJ=t0.changedElements;for(let rJ of q)if(IJ.includes(rJ.image))rJ.needsUpdate=!0},O0.requestPaint();return}let i0;try{i0=O0.getElementImageDefaultSize(t)}catch(t0){if(t0.name!=="InvalidStateError")throw t0;O0.requestPaint();return}let v0=Math.ceil(i0.width),B0=Math.ceil(i0.height);if(v0===0||B0===0)return;if(L0||w.__width!==v0||w.__height!==B0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,v0,B0,0,J.RGBA,J.UNSIGNED_BYTE,null),w.__width=v0,w.__height=B0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,t,{width:v0,height:B0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(U0.length>0){if(N0&&L0){let O0=b0(U0[0]);$.texStorage2D(J.TEXTURE_2D,_0,P,O0.width,O0.height)}for(let O0=0,i0=U0.length;O0<i0;O0++)if(a=U0[O0],N0){if(k0)$.texSubImage2D(J.TEXTURE_2D,O0,0,0,F0,y0,a)}else $.texImage2D(J.TEXTURE_2D,O0,P,F0,y0,a);R.generateMipmaps=!1}else if(N0){if(L0){let O0=b0(t);$.texStorage2D(J.TEXTURE_2D,_0,P,O0.width,O0.height)}if(k0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,F0,y0,t)}else $.texImage2D(J.TEXTURE_2D,0,P,F0,y0,t);if(k(R)&&R.mipmapsAutoUpdate===!0)I(X0);if(D0.__version=H0.version,R.onUpdate)R.onUpdate(R)}w.__version=R.version}function d0(w,R,g){if(R.image.length!==6)return;let X0=A0(w,R),K0=R.source;$.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+g);let H0=K.get(K0);if(K0.version!==H0.__version||X0===!0){$.activeTexture(J.TEXTURE0+g);let D0=$J.getPrimaries($J.workingColorSpace),s=R.colorSpace===L8?null:$J.getPrimaries(R.colorSpace),t=R.colorSpace===L8||D0===s?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,t);let F0=R.isCompressedTexture||R.image[0].isCompressedTexture,y0=R.image[0]&&R.image[0].isDataTexture,P=[];for(let B0=0;B0<6;B0++){if(!F0&&!y0)P[B0]=M(R.image[B0],!0,Z.maxCubemapSize);else P[B0]=y0?R.image[B0].image:R.image[B0];P[B0]=G0(R,P[B0])}let a=P[0],U0=U.convert(R.format,R.colorSpace),N0=U.convert(R.type),L0=A(R.internalFormat,U0,N0,R.normalized,R.colorSpace),k0=R.isVideoTexture!==!0,_0=H0.__version===void 0||X0===!0,O0=K0.dataReady,i0=B(R,a);p0(J.TEXTURE_CUBE_MAP,R);let v0;if(R.isDepthTexture){if(L0=E(R.format===c9,R.type),_0)if(k0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,L0,a.width,a.height);else for(let B0=0;B0<6;B0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,L0,a.width,a.height,0,U0,N0,null)}else if(F0){if(k0&&_0)$.texStorage2D(J.TEXTURE_CUBE_MAP,i0,L0,a.width,a.height);for(let B0=0;B0<6;B0++){v0=P[B0].mipmaps;for(let t0=0;t0<v0.length;t0++){let IJ=v0[t0];if(R.format!==d9)if(U0!==null)if(k0){if(O0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,t0,0,0,IJ.width,IJ.height,U0,IJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,t0,L0,IJ.width,IJ.height,0,IJ.data);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(k0){if(O0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,t0,0,0,IJ.width,IJ.height,U0,N0,IJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,t0,L0,IJ.width,IJ.height,0,U0,N0,IJ.data)}}}else{if(v0=R.mipmaps,k0&&_0){if(v0.length>0)i0++;let B0=b0(P[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,i0,L0,B0.width,B0.height)}for(let B0=0;B0<6;B0++)if(y0){if(k0){if(O0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,0,0,P[B0].width,P[B0].height,U0,N0,P[B0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,L0,P[B0].width,P[B0].height,0,U0,N0,P[B0].data);for(let t0=0;t0<v0.length;t0++){let rJ=v0[t0].image[B0].image;if(k0){if(O0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,t0+1,0,0,rJ.width,rJ.height,U0,N0,rJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,t0+1,L0,rJ.width,rJ.height,0,U0,N0,rJ.data)}}else{if(k0){if(O0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,0,0,U0,N0,P[B0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0,L0,U0,N0,P[B0]);for(let t0=0;t0<v0.length;t0++){let IJ=v0[t0];if(k0){if(O0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,t0+1,0,0,U0,N0,IJ.image[B0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,t0+1,L0,U0,N0,IJ.image[B0])}}}if(k(R)&&R.mipmapsAutoUpdate===!0)I(J.TEXTURE_CUBE_MAP);if(H0.__version=K0.version,R.onUpdate)R.onUpdate(R)}w.__version=R.version}function r0(w,R,g,X0,K0,H0){let D0=U.convert(g.format,g.colorSpace),s=U.convert(g.type),t=A(g.internalFormat,D0,s,g.normalized,g.colorSpace),F0=K.get(R),y0=K.get(g);if(y0.__renderTarget=R,!F0.__hasExternalTextures){let P=Math.max(1,R.width>>H0),a=Math.max(1,R.height>>H0);if(K0===J.TEXTURE_3D||K0===J.TEXTURE_2D_ARRAY)$.texImage3D(K0,H0,t,P,a,R.depth,0,D0,s,null);else $.texImage2D(K0,H0,t,P,a,0,D0,s,null)}if($.bindFramebuffer(J.FRAMEBUFFER,w),WJ(R))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,K0,y0.__webglTexture,0,q0(R));else if(K0===J.TEXTURE_2D||K0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&K0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,X0,K0,y0.__webglTexture,H0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function qJ(w,R,g){if(J.bindRenderbuffer(J.RENDERBUFFER,w),R.depthBuffer){let X0=R.depthTexture,K0=X0&&X0.isDepthTexture?X0.type:null,H0=E(R.stencilBuffer,K0),D0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(WJ(R))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(R),H0,R.width,R.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(R),H0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,w)}else{let X0=R.textures;for(let K0=0;K0<X0.length;K0++){let H0=X0[K0],D0=U.convert(H0.format,H0.colorSpace),s=U.convert(H0.type),t=A(H0.internalFormat,D0,s,H0.normalized,H0.colorSpace);if(WJ(R))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(R),t,R.width,R.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(R),t,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,t,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function CJ(w,R,g){let X0=R.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,w),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K0=K.get(R.depthTexture);K0.__renderTarget=R;let H0=X0?R.depthTexture.image[0]:R.depthTexture.image;if(!K0.__webglTexture||H0.width!==R.width||H0.height!==R.height)H0.width=R.width,H0.height=R.height,R.depthTexture.needsUpdate=!0;if(X0)e(R.depthTexture,0);else v(R.depthTexture,0);let D0=K0.__webglTexture,s=q0(R),t=X0?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,F0=R.depthTexture.format===c9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===R8)if(WJ(R))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,F0,t,D0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,F0,t,D0,0);else if(R.depthTexture.format===c9)if(WJ(R))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,F0,t,D0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,F0,t,D0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function BJ(w){let R=K.get(w),g=w.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==w.depthTexture){let X0=w.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(X0){let K0=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,X0.removeEventListener("dispose",K0)};X0.addEventListener("dispose",K0),R.__depthDisposeCallback=K0}R.__boundDepthTexture=X0}if(w.depthTexture&&!R.__autoAllocateDepthBuffer)if(g)for(let X0=0;X0<6;X0++)CJ(R.__webglFramebuffer[X0],w,X0);else if(w.texture.mipmaps.length>0)CJ(R.__webglFramebuffer[0],w,0);else CJ(R.__webglFramebuffer,w,0);else if(g){R.__webglDepthbuffer=[];for(let X0=0;X0<6;X0++)if($.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[X0]),R.__webglDepthbuffer[X0]===void 0)R.__webglDepthbuffer[X0]=J.createRenderbuffer(),qJ(R.__webglDepthbuffer[X0],w,!1);else{let K0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=R.__webglDepthbuffer[X0];J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,H0)}}else{if(w.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),qJ(R.__webglDepthbuffer,w,!1);else{let K0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,H0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function PJ(w,R,g){let X0=K.get(w);if(R!==void 0)r0(X0.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)BJ(w)}function b(w){let R=w.texture,g=K.get(w),X0=K.get(R);w.addEventListener("dispose",p),_(w);let K0=w.textures,H0=w.isWebGLCubeRenderTarget===!0,D0=K0.length>1;if(!D0){if(X0.__webglTexture===void 0)X0.__webglTexture=J.createTexture();X0.__version=R.version,X.memory.textures++}if(H0){g.__webglFramebuffer=[];for(let s=0;s<6;s++)if(R.mipmaps.length>0){g.__webglFramebuffer[s]=[];for(let t=0;t<R.mipmaps.length;t++)g.__webglFramebuffer[s][t]=J.createFramebuffer()}else g.__webglFramebuffer[s]=J.createFramebuffer()}else{if(R.mipmaps.length>0){g.__webglFramebuffer=[];for(let s=0;s<R.mipmaps.length;s++)g.__webglFramebuffer[s]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(D0)for(let s=0,t=K0.length;s<t;s++){let F0=K.get(K0[s]);if(F0.__webglTexture===void 0)F0.__webglTexture=J.createTexture(),X.memory.textures++}if(w.samples>0&&WJ(w)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let s=0;s<K0.length;s++){let t=K0[s];g.__webglColorRenderbuffer[s]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[s]);let F0=U.convert(t.format,t.colorSpace),y0=U.convert(t.type),P=A(t.internalFormat,F0,y0,t.normalized,t.colorSpace,w.isXRRenderTarget===!0),a=q0(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,a,P,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+s,J.RENDERBUFFER,g.__webglColorRenderbuffer[s])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),qJ(g.__webglDepthRenderbuffer,w,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(H0){$.bindTexture(J.TEXTURE_CUBE_MAP,X0.__webglTexture),p0(J.TEXTURE_CUBE_MAP,R);for(let s=0;s<6;s++)if(R.mipmaps.length>0)for(let t=0;t<R.mipmaps.length;t++)r0(g.__webglFramebuffer[s][t],w,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,t);else r0(g.__webglFramebuffer[s],w,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0);if(k(R))I(J.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}else if(D0){for(let s=0,t=K0.length;s<t;s++){let F0=K0[s],y0=K.get(F0),P=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)P=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(P,y0.__webglTexture),p0(P,F0),r0(g.__webglFramebuffer,w,F0,J.COLOR_ATTACHMENT0+s,P,0),k(F0))I(P)}$.unbindTexture()}else{let s=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)s=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,X0.__webglTexture),p0(s,R),R.mipmaps.length>0)for(let t=0;t<R.mipmaps.length;t++)r0(g.__webglFramebuffer[t],w,R,J.COLOR_ATTACHMENT0,s,t);else r0(g.__webglFramebuffer,w,R,J.COLOR_ATTACHMENT0,s,0);if(k(R))I(s);else if(R.mipmaps.length>0)J.texParameteri(s,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}if(w.depthBuffer)BJ(w)}function vJ(w){let R=w.textures;for(let g=0,X0=R.length;g<X0;g++){let K0=R[g];if(k(K0)&&K0.mipmapsAutoUpdate===!0){let H0=C(w),D0=K.get(K0).__webglTexture;$.bindTexture(H0,D0),I(H0),$.unbindTexture()}}}let UJ=[];function EJ(w){if(w.samples>0){if(WJ(w)===!1){let{textures:R,width:g,height:X0}=w,K0=J.COLOR_BUFFER_BIT,H0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=K.get(w),s=R.length>1;if(s)for(let F0=0;F0<R.length;F0++)$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let F0=0;F0<R.length;F0++){if(w.resolveDepthBuffer){if(w.depthBuffer)K0|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)K0|=J.STENCIL_BUFFER_BIT}if(s){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[F0]);let y0=K.get(R[F0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,y0,0)}if(J.blitFramebuffer(0,0,g,X0,0,0,g,X0,K0,J.NEAREST),Y===!0){if(UJ.length=0,UJ.push(J.COLOR_ATTACHMENT0+F0),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)UJ.push(H0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,UJ)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),s)for(let F0=0;F0<R.length;F0++){$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[F0]);let y0=K.get(R[F0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+F0,J.TEXTURE_2D,y0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Y){let R=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function q0(w){return Math.min(Z.maxSamples,w.samples)}function WJ(w){let R=K.get(w);return w.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function $0(w){let R=X.render.frame;if(H.get(w)!==R)H.set(w,R),w.update()}function G0(w,R){let{colorSpace:g,format:X0,type:K0}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return R;if(g!==bK&&g!==L8)if($J.getTransfer(g)===NJ){if(X0!==d9||K0!==O9)g0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else x0("WebGLTextures: Unsupported texture color space:",g);return R}function b0(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)G.width=w.naturalWidth||w.width,G.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)G.width=w.displayWidth,G.height=w.displayHeight;else G.width=w.width,G.height=w.height;return G}this.allocateTextureUnit=i,this.resetTextureUnits=J0,this.getTextureUnits=M0,this.setTextureUnits=Y0,this.setTexture2D=v,this.setTexture2DArray=r,this.setTexture3D=W0,this.setTextureCube=e,this.rebindTextures=PJ,this.setupRenderTarget=b,this.updateRenderTargetMipmap=vJ,this.updateMultisampleRenderTarget=EJ,this.setupDepthRenderbuffer=BJ,this.setupFrameBufferTexture=r0,this.useMultisampledRTT=WJ,this.dispose=n}function d1(J,Q){function $(K,Z=L8){let U,X=$J.getTransfer(Z);if(K===O9)return J.UNSIGNED_BYTE;if(K===e$)return J.UNSIGNED_SHORT_4_4_4_4;if(K===JK)return J.UNSIGNED_SHORT_5_5_5_1;if(K===tX)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===eX)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===aX)return J.BYTE;if(K===rX)return J.SHORT;if(K===u6)return J.UNSIGNED_SHORT;if(K===t$)return J.INT;if(K===U8)return J.UNSIGNED_INT;if(K===_9)return J.FLOAT;if(K===P9)return J.HALF_FLOAT;if(K===JW)return J.ALPHA;if(K===QW)return J.RGB;if(K===d9)return J.RGBA;if(K===R8)return J.DEPTH_COMPONENT;if(K===c9)return J.DEPTH_STENCIL;if(K===$W)return J.RED;if(K===QK)return J.RED_INTEGER;if(K===M8)return J.RG;if(K===$K)return J.RG_INTEGER;if(K===KK)return J.RGBA_INTEGER;if(K===ZQ||K===UQ||K===XQ||K===WQ)if(X===NJ)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===ZQ)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===UQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===XQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===WQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===ZQ)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===UQ)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===XQ)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===WQ)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===ZK||K===UK||K===XK||K===WK)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===ZK)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===UK)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===XK)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===WK)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===YK||K===GK||K===HK||K===NK||K===qK||K===YQ||K===DK)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===YK||K===GK)return X===NJ?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===HK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if(K===NK)return U.COMPRESSED_R11_EAC;if(K===qK)return U.COMPRESSED_SIGNED_R11_EAC;if(K===YQ)return U.COMPRESSED_RG11_EAC;if(K===DK)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===OK||K===FK||K===VK||K===EK||K===zK||K===RK||K===MK||K===LK||K===BK||K===IK||K===kK||K===CK||K===wK||K===AK)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===OK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===FK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===VK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===EK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===zK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===RK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===MK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===LK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===BK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===IK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===kK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===CK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===wK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===AK)return X===NJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===_K||K===PK||K===TK)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===_K)return X===NJ?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===PK)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===TK)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===SK||K===jK||K===GQ||K===vK)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===SK)return U.COMPRESSED_RED_RGTC1_EXT;if(K===jK)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===GQ)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===vK)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===z8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`;class UY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new kQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new V9({vertexShader:c1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new MJ(new X9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class XY extends n9{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,X="local-floor",W=1,Y=null,G=null,H=null,q=null,N=null,D=null,F=typeof XRWebGLBinding<"u",z=new UY,O={},V=Q.getContextAttributes(),M=null,k=null,I=[],C=[],A=new o0,E=null,B=null,_=new cJ;_.viewport=new zJ;let S=new cJ;S.viewport=new zJ;let T=[_,S],p=new GZ,y=null,h=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let f=I[i];if(f===void 0)f=new d6,I[i]=f;return f.getTargetRaySpace()},this.getControllerGrip=function(i){let f=I[i];if(f===void 0)f=new d6,I[i]=f;return f.getGripSpace()},this.getHand=function(i){let f=I[i];if(f===void 0)f=new d6,I[i]=f;return f.getHandSpace()};function n(i){let f=C.indexOf(i.inputSource);if(f===-1)return;let v=I[f];if(v!==void 0)v.update(i.inputSource,i.frame,Y||U),v.dispatchEvent({type:i.type,data:i.inputSource})}function o(){K.removeEventListener("select",n),K.removeEventListener("selectstart",n),K.removeEventListener("selectend",n),K.removeEventListener("squeeze",n),K.removeEventListener("squeezestart",n),K.removeEventListener("squeezeend",n),K.removeEventListener("end",o),K.removeEventListener("inputsourceschange",x);for(let i=0;i<I.length;i++){let f=C[i];if(f===null)continue;C[i]=null,I[i].disconnect(f)}y=null,h=null,z.reset();for(let i in O)delete O[i];if(J.setRenderTarget(M),N=null,q=null,H=null,K=null,k=null,Y0.stop(),$.isPresenting=!1,J.setPixelRatio(E),J.setSize(A.width,A.height,!1),B!==null){let i=B.camera;i.fov=B.fov,i.zoom=B.zoom,i.updateProjectionMatrix(),B=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(Z=i,$.isPresenting===!0)g0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(X=i,$.isPresenting===!0)g0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||U},this.setReferenceSpace=function(i){Y=i},this.getBaseLayer=function(){return q!==null?q:N},this.getBinding=function(){if(H===null&&F)H=new XRWebGLBinding(K,Q);return H},this.getFrame=function(){return D},this.getSession=function(){return K},this.setSession=async function(i){if(K=i,K!==null){if(M=J.getRenderTarget(),K.addEventListener("select",n),K.addEventListener("selectstart",n),K.addEventListener("selectend",n),K.addEventListener("squeeze",n),K.addEventListener("squeezestart",n),K.addEventListener("squeezeend",n),K.addEventListener("end",o),K.addEventListener("inputsourceschange",x),V.xrCompatible!==!0)await Q.makeXRCompatible();if(E=J.getPixelRatio(),J.getSize(A),!(F&&("createProjectionLayer"in XRWebGLBinding.prototype))){let v={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:Z};N=new XRWebGLLayer(K,Q,v),K.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),k=new K9(N.framebufferWidth,N.framebufferHeight,{format:d9,type:O9,colorSpace:J.outputColorSpace,stencilBuffer:V.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let v=null,r=null,W0=null;if(V.depth)W0=V.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,v=V.stencil?c9:R8,r=V.stencil?z8:U8;let e={colorFormat:Q.RGBA8,depthFormat:W0,scaleFactor:Z};H=this.getBinding(),q=H.createProjectionLayer(e),K.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),k=new K9(q.textureWidth,q.textureHeight,{format:d9,type:O9,depthTexture:new X8(q.textureWidth,q.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,v),stencilBuffer:V.stencil,colorSpace:J.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(W),Y=null,U=await K.requestReferenceSpace(X),Y0.setContext(K),Y0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return z.getDepthTexture()};function x(i){for(let f=0;f<i.removed.length;f++){let v=i.removed[f],r=C.indexOf(v);if(r>=0)C[r]=null,I[r].disconnect(v)}for(let f=0;f<i.added.length;f++){let v=i.added[f],r=C.indexOf(v);if(r===-1){for(let e=0;e<I.length;e++)if(e>=C.length){C.push(v),r=e;break}else if(C[e]===null){C[e]=v,r=e;break}if(r===-1)break}let W0=I[r];if(W0)W0.connect(v)}}function Q0(i,f){if(f===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices(f.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if(K===null)return;let{near:f,far:v}=i;if(z.texture!==null){if(z.depthNear>0)f=z.depthNear;if(z.depthFar>0)v=z.depthFar}if(p.near=S.near=_.near=f,p.far=S.far=_.far=v,y!==p.near||h!==p.far)K.updateRenderState({depthNear:p.near,depthFar:p.far}),y=p.near,h=p.far;p.layers.mask=i.layers.mask|6,_.layers.mask=p.layers.mask&-5,S.layers.mask=p.layers.mask&-3;let r=i.parent,W0=p.cameras;Q0(p,r);for(let e=0;e<W0.length;e++)Q0(W0[e],r);if(p.projectionMatrix.copy(_.projectionMatrix),p.projectionMatrixInverse.copy(_.projectionMatrixInverse),B===null&&i.isPerspectiveCamera)B={camera:i,fov:i.fov,zoom:i.zoom};d(i,p,r)};function d(i,f,v){if(v===null)i.matrix.copy(f.matrixWorld);else i.matrix.copy(v.matrixWorld),i.matrix.invert(),i.matrix.multiply(f.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy(f.projectionMatrix),i.projectionMatrixInverse.copy(f.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=e7*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return p},this.getFoveation=function(){if(q===null&&N===null)return;return W},this.setFoveation=function(i){if(W=i,q!==null)q.fixedFoveation=i;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=i},this.hasDepthSensing=function(){return z.texture!==null},this.getDepthSensingMesh=function(){return z.getMesh(p)},this.getCameraTexture=function(i){return O[i]};let J0=null;function M0(i,f){if(G=f.getViewerPose(Y||U),D=f,G!==null){let v=G.views;if(N!==null)J.setRenderTargetFramebuffer(k,N.framebuffer),J.setRenderTarget(k);let r=!1;if(v.length!==p.cameras.length)p.cameras.length=0,r=!0;for(let R0=0;R0<v.length;R0++){let V0=v[R0],p0=null;if(N!==null)p0=N.getViewport(V0);else{let m0=H.getViewSubImage(q,V0);if(p0=m0.viewport,R0===0)J.setRenderTargetTextures(k,m0.colorTexture,m0.depthStencilTexture),J.setRenderTarget(k)}let A0=T[R0];if(A0===void 0)A0=new cJ,A0.layers.enable(R0),A0.viewport=new zJ,T[R0]=A0;if(A0.matrix.fromArray(V0.transform.matrix),A0.matrix.decompose(A0.position,A0.quaternion,A0.scale),A0.projectionMatrix.fromArray(V0.projectionMatrix),A0.projectionMatrixInverse.copy(A0.projectionMatrix).invert(),A0.viewport.set(p0.x,p0.y,p0.width,p0.height),R0===0)p.matrix.copy(A0.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);if(r===!0)p.cameras.push(A0)}let W0=K.enabledFeatures;if(W0&&W0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&F){H=$.getBinding();let R0=H.getDepthInformation(v[0]);if(R0&&R0.isValid&&R0.texture)z.init(R0,K.renderState)}if(W0&&W0.includes("camera-access")&&F){J.state.unbindTexture(),H=$.getBinding();for(let R0=0;R0<v.length;R0++){let V0=v[R0].camera;if(V0){let p0=O[V0];if(!p0)p0=new kQ,O[V0]=p0;let A0=H.getCameraImage(V0);p0.sourceTexture=A0}}}}for(let v=0;v<I.length;v++){let r=C[v],W0=I[v];if(r!==null&&W0!==void 0)W0.update(r,f,Y||U)}if(J0)J0(i,f);if(f.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:f});D=null}let Y0=new lW;Y0.setAnimationLoop(M0),this.setAnimationLoop=function(i){J0=i},this.dispose=function(){}}}var s1=new VJ,WY=new c0;WY.set(-1,0,0,0,1,0,0,0,1);function i1(J,Q){function $(O,V){if(O.matrixAutoUpdate===!0)O.updateMatrix();V.value.copy(O.matrix)}function K(O,V){if(V.color.getRGB(O.fogColor.value,iK(J)),V.isFog)O.fogNear.value=V.near,O.fogFar.value=V.far;else if(V.isFogExp2)O.fogDensity.value=V.density}function Z(O,V,M,k,I){if(V.isNodeMaterial)V.uniformsNeedUpdate=!1;else if(V.isMeshBasicMaterial)U(O,V);else if(V.isMeshLambertMaterial){if(U(O,V),V.envMap)O.envMapIntensity.value=V.envMapIntensity}else if(V.isMeshToonMaterial)U(O,V),q(O,V);else if(V.isMeshPhongMaterial){if(U(O,V),H(O,V),V.envMap)O.envMapIntensity.value=V.envMapIntensity}else if(V.isMeshStandardMaterial){if(U(O,V),N(O,V),V.isMeshPhysicalMaterial)D(O,V,I)}else if(V.isMeshMatcapMaterial)U(O,V),F(O,V);else if(V.isMeshDepthMaterial)U(O,V);else if(V.isMeshDistanceMaterial)U(O,V),z(O,V);else if(V.isMeshNormalMaterial)U(O,V);else if(V.isLineBasicMaterial){if(X(O,V),V.isLineDashedMaterial)W(O,V)}else if(V.isPointsMaterial)Y(O,V,M,k);else if(V.isSpriteMaterial)G(O,V);else if(V.isShadowMaterial)O.color.value.copy(V.color),O.opacity.value=V.opacity;else if(V.isShaderMaterial)V.uniformsNeedUpdate=!1}function U(O,V){if(O.opacity.value=V.opacity,V.color)O.diffuse.value.copy(V.color);if(V.emissive)O.emissive.value.copy(V.emissive).multiplyScalar(V.emissiveIntensity);if(V.map)O.map.value=V.map,$(V.map,O.mapTransform);if(V.alphaMap)O.alphaMap.value=V.alphaMap,$(V.alphaMap,O.alphaMapTransform);if(V.bumpMap){if(O.bumpMap.value=V.bumpMap,$(V.bumpMap,O.bumpMapTransform),O.bumpScale.value=V.bumpScale,V.side===nJ)O.bumpScale.value*=-1}if(V.normalMap){if(O.normalMap.value=V.normalMap,$(V.normalMap,O.normalMapTransform),O.normalScale.value.copy(V.normalScale),V.side===nJ)O.normalScale.value.negate()}if(V.displacementMap)O.displacementMap.value=V.displacementMap,$(V.displacementMap,O.displacementMapTransform),O.displacementScale.value=V.displacementScale,O.displacementBias.value=V.displacementBias;if(V.emissiveMap)O.emissiveMap.value=V.emissiveMap,$(V.emissiveMap,O.emissiveMapTransform);if(V.specularMap)O.specularMap.value=V.specularMap,$(V.specularMap,O.specularMapTransform);if(V.alphaTest>0)O.alphaTest.value=V.alphaTest;let M=Q.get(V),k=M.envMap,I=M.envMapRotation;if(k){if(O.envMap.value=k,O.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(I)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(WY);O.reflectivity.value=V.reflectivity,O.ior.value=V.ior,O.refractionRatio.value=V.refractionRatio}if(V.lightMap)O.lightMap.value=V.lightMap,O.lightMapIntensity.value=V.lightMapIntensity,$(V.lightMap,O.lightMapTransform);if(V.aoMap)O.aoMap.value=V.aoMap,O.aoMapIntensity.value=V.aoMapIntensity,$(V.aoMap,O.aoMapTransform)}function X(O,V){if(O.diffuse.value.copy(V.color),O.opacity.value=V.opacity,V.map)O.map.value=V.map,$(V.map,O.mapTransform)}function W(O,V){O.dashSize.value=V.dashSize,O.totalSize.value=V.dashSize+V.gapSize,O.scale.value=V.scale}function Y(O,V,M,k){if(O.diffuse.value.copy(V.color),O.opacity.value=V.opacity,O.size.value=V.size*M,O.scale.value=k*0.5,V.map)O.map.value=V.map,$(V.map,O.uvTransform);if(V.alphaMap)O.alphaMap.value=V.alphaMap,$(V.alphaMap,O.alphaMapTransform);if(V.alphaTest>0)O.alphaTest.value=V.alphaTest}function G(O,V){if(O.diffuse.value.copy(V.color),O.opacity.value=V.opacity,O.rotation.value=V.rotation,V.map)O.map.value=V.map,$(V.map,O.mapTransform);if(V.alphaMap)O.alphaMap.value=V.alphaMap,$(V.alphaMap,O.alphaMapTransform);if(V.alphaTest>0)O.alphaTest.value=V.alphaTest}function H(O,V){O.specular.value.copy(V.specular),O.shininess.value=Math.max(V.shininess,0.0001)}function q(O,V){if(V.gradientMap)O.gradientMap.value=V.gradientMap}function N(O,V){if(O.metalness.value=V.metalness,V.metalnessMap)O.metalnessMap.value=V.metalnessMap,$(V.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=V.roughness,V.roughnessMap)O.roughnessMap.value=V.roughnessMap,$(V.roughnessMap,O.roughnessMapTransform);if(V.envMap)O.envMapIntensity.value=V.envMapIntensity}function D(O,V,M){if(O.ior.value=V.ior,V.diffuseRoughness>0){if(O.diffuseRoughness.value=V.diffuseRoughness,V.diffuseRoughnessMap)O.diffuseRoughnessMap.value=V.diffuseRoughnessMap,$(V.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(V.sheen>0){if(O.sheenColor.value.copy(V.sheenColor).multiplyScalar(V.sheen),O.sheenRoughness.value=V.sheenRoughness,V.sheenColorMap)O.sheenColorMap.value=V.sheenColorMap,$(V.sheenColorMap,O.sheenColorMapTransform);if(V.sheenRoughnessMap)O.sheenRoughnessMap.value=V.sheenRoughnessMap,$(V.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(V.clearcoat>0){if(O.clearcoat.value=V.clearcoat,O.clearcoatRoughness.value=V.clearcoatRoughness,V.clearcoatMap)O.clearcoatMap.value=V.clearcoatMap,$(V.clearcoatMap,O.clearcoatMapTransform);if(V.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=V.clearcoatRoughnessMap,$(V.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(V.clearcoatNormalMap){if(O.clearcoatNormalMap.value=V.clearcoatNormalMap,$(V.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(V.clearcoatNormalScale),V.side===nJ)O.clearcoatNormalScale.value.negate()}}if(V.dispersion>0)O.dispersion.value=V.dispersion;if(V.retroreflectivity>0)O.retroreflectivity.value=V.retroreflectivity;if(V.iridescence>0){if(O.iridescence.value=V.iridescence,O.iridescenceIOR.value=V.iridescenceIOR,O.iridescenceThicknessMinimum.value=V.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=V.iridescenceThicknessMaximum,V.iridescenceMap)O.iridescenceMap.value=V.iridescenceMap,$(V.iridescenceMap,O.iridescenceMapTransform);if(V.iridescenceThicknessMap)O.iridescenceThicknessMap.value=V.iridescenceThicknessMap,$(V.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(V.transmission>0){if(O.transmission.value=V.transmission,O.transmissionSamplerMap.value=M.texture,O.transmissionSamplerSize.value.set(M.width,M.height),V.transmissionMap)O.transmissionMap.value=V.transmissionMap,$(V.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=V.thickness,V.thicknessMap)O.thicknessMap.value=V.thicknessMap,$(V.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=V.attenuationDistance,O.attenuationColor.value.copy(V.attenuationColor)}if(V.anisotropy>0){if(O.anisotropyVector.value.set(V.anisotropy*Math.cos(V.anisotropyRotation),V.anisotropy*Math.sin(V.anisotropyRotation)),V.anisotropyMap)O.anisotropyMap.value=V.anisotropyMap,$(V.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=V.specularIntensity,O.specularColor.value.copy(V.specularColor),V.specularColorMap)O.specularColorMap.value=V.specularColorMap,$(V.specularColorMap,O.specularColorMapTransform);if(V.specularIntensityMap)O.specularIntensityMap.value=V.specularIntensityMap,$(V.specularIntensityMap,O.specularIntensityMapTransform)}function F(O,V){if(V.matcap)O.matcap.value=V.matcap}function z(O,V){let M=Q.get(V).light;O.referencePosition.value.setFromMatrixPosition(M.matrixWorld),O.nearDistance.value=M.shadow.camera.near,O.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function o1(J,Q,$,K){let Z={},U={};function X(M,k){let I=k.program;K.uniformBlockBinding(M,I,Z[M.id])}function W(M,k){let I=Z[M.id];if(I===void 0)F(M),I=Y(M),Z[M.id]=I,M.addEventListener("dispose",O);let C=k.program;K.updateUBOMapping(M,C);let A=Q.render.frame;if(U[M.id]!==A)G(M),U[M.id]=A}function Y(M){let k=J.createBuffer(),I=M.__size,C=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,I,C),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function G(M){let k=Z[M.id],I=M.uniforms,C=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let A=0,E=I.length;A<E;A++){let B=I[A];if(Array.isArray(B))for(let _=0,S=B.length;_<S;_++)H(B[_],A,_,C);else H(B,A,0,C)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function H(M,k,I,C){if(N(M,k,I,C)===!0){let{__offset:A,value:E}=M;if(Array.isArray(E)){let B=0;for(let _=0;_<E.length;_++){let S=E[_],T=z(S,!0);q(S,M.__data,B),B+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else q(E,M.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,M.__data)}}function q(M,k,I){if(typeof M==="number"||typeof M==="boolean")k[I]=M;else if(M.isMatrix3)k[I]=M.elements[0],k[I+1]=M.elements[1],k[I+2]=M.elements[2],k[I+3]=0,k[I+4]=M.elements[3],k[I+5]=M.elements[4],k[I+6]=M.elements[5],k[I+7]=0,k[I+8]=M.elements[6],k[I+9]=M.elements[7],k[I+10]=M.elements[8],k[I+11]=0;else if(ArrayBuffer.isView(M))k.set(M.subarray(0,k.length-I),I);else M.toArray(k,I)}function N(M,k,I,C){let A=M.value,E=k+"_"+I;if(Array.isArray(A)){if(C[E]===void 0)C[E]=[];let B=C[E],_=!1;for(let S=0;S<A.length;S++)if(D(A[S],B,S)===!0)_=!0;return _}return D(A,C,E)}function D(M,k,I){if(k[I]===void 0){if(typeof M==="number"||typeof M==="boolean")k[I]=M;else if(ArrayBuffer.isView(M))k[I]=M.slice();else k[I]=M.clone();return!0}else{let C=k[I];if(typeof M==="number"||typeof M==="boolean"){if(C!==M)return k[I]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function F(M){let k=M.uniforms,I=0,C=16;for(let E=0,B=k.length;E<B;E++){let _=Array.isArray(k[E])?k[E]:[k[E]];for(let S=0,T=_.length;S<T;S++){let p=_[S],y=Array.isArray(p.value)?p.value:[p.value],h=Array.isArray(k[E])||Array.isArray(p.value),n=I;for(let x=0,Q0=y.length;x<Q0;x++){let d=y[x],J0=z(d,h),M0=I%C,Y0=M0%J0.boundary,i=M0+Y0;if(I+=Y0,i!==0&&C-i<J0.storage)I+=C-i;if(x===0)n=I;I+=J0.storage}let o=p.type==="int"?Int32Array:p.type==="uint"?Uint32Array:Float32Array;p.__data=new o((I-n)/Float32Array.BYTES_PER_ELEMENT),p.__offset=n}}let A=I%C;if(A>0)I+=C-A;return M.__size=I,M.__cache={},this}function z(M,k){let I={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")I.boundary=4,I.storage=4;else if(M.isVector2)I.boundary=8,I.storage=8;else if(M.isVector3||M.isColor)I.boundary=16,I.storage=12;else if(M.isVector4)I.boundary=16,I.storage=16;else if(M.isMatrix3)I.boundary=16,I.storage=48;else if(M.isMatrix4)I.boundary=16,I.storage=64;else if(M.isTexture)g0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))I.boundary=16,I.storage=M.byteLength;else g0("WebGLRenderer: Unsupported uniform value type.",M);if(k===!0)I.boundary=16,I.storage=Math.ceil(I.storage/16)*16;return I}function O(M){let k=M.target;k.removeEventListener("dispose",O),J.deleteBuffer(Z[k.id]),delete Z[k.id],delete U[k.id]}function V(){for(let M in Z)J.deleteBuffer(Z[M]);Z={},U={}}return{bind:X,update:W,dispose:V}}var a1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),T9=null;function r1(){if(T9===null)T9=new nK(a1,16,16,M8,P9),T9.name="DFG_LUT",T9.minFilter=$9,T9.magFilter=$9,T9.wrapS=$Q,T9.wrapT=$Q,T9.generateMipmaps=!1,T9.needsUpdate=!0;return T9}class EZ{constructor(J={}){let{canvas:Q=GW(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:X=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:Y=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:H=!1,reversedDepthBuffer:q=!1,outputBufferType:N=O9}=J;this.isWebGLRenderer=!0;let D;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=$.getContextAttributes().alpha}else D=U;let F=N,z=new Set([KK,$K,QK]),O=new Set([O9,U8,u6,z8,e$,JK]),V=new Uint32Array(4),M=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,C=null,A=[],E=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=A9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1,T=null,p=null,y=null,h=null;this._outputColorSpace=HQ;let n=0,o=0,x=null,Q0=-1,d=null,J0=new zJ,M0=new zJ,Y0=null,i=new s0(0),f=0,v=Q.width,r=Q.height,W0=1,e=null,Z0=null,R0=new zJ(0,0,v,r),V0=new zJ(0,0,v,r),p0=!1,A0=new Y6,m0=new zQ,u0=!1,n0=!1,d0=new VJ,r0=new u,qJ=new zJ,CJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},BJ=!1;function PJ(){return x===null?W0:1}let b=$;function vJ(L,j){return Q.getContext(L,j)}let UJ,EJ,q0,WJ,$0,G0,b0,w,R,g,X0,K0,H0,D0,s,t,F0,y0,P,a,U0,N0,L0;try{let L={alpha:!0,depth:K,stencil:Z,antialias:X,premultipliedAlpha:W,preserveDrawingBuffer:Y,powerPreference:G,failIfMajorPerformanceCaveat:H};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${OX}`);if(Q.addEventListener("webglcontextlost",O0,!1),Q.addEventListener("webglcontextrestored",i0,!1),Q.addEventListener("webglcontextcreationerror",v0,!1),b===null){if(b=vJ("webgl2",L),b===null)if(vJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}k0()}catch(L){throw Q.removeEventListener("webglcontextlost",O0,!1),Q.removeEventListener("webglcontextrestored",i0,!1),Q.removeEventListener("webglcontextcreationerror",v0,!1),x0("WebGLRenderer: "+L.message),L}function k0(){if(UJ=new Yq(b),UJ.init(),U0=new d1(b,UJ),EJ=new rN(b,UJ,J,U0),q0=new u1(b,UJ),EJ.reversedDepthBuffer&&q)q0.buffers.depth.setReversed(!0);p=b.createFramebuffer(),y=b.createFramebuffer(),h=b.createFramebuffer(),WJ=new Nq(b),$0=new _1,G0=new l1(b,UJ,q0,$0,EJ,U0,WJ),b0=new Wq(_),w=new HG(b),N0=new oN(b,w),R=new Gq(b,w,WJ,N0),g=new Dq(b,R,w,N0,WJ),y0=new qq(b,EJ,G0),s=new tN($0),X0=new A1(_,b0,UJ,EJ,N0,s),K0=new i1(_,$0),H0=new T1,D0=new y1(UJ),F0=new iN(_,b0,q0,g,D,W),t=new m1(_,g,EJ),L0=new o1(b,WJ,EJ,q0),P=new aN(b,UJ,WJ),a=new Hq(b,UJ,WJ),WJ.programs=X0.programs,_.capabilities=EJ,_.extensions=UJ,_.properties=$0,_.renderLists=H0,_.shadowMap=t,_.state=q0,_.info=WJ}if(F!==O9)B=new Fq(F,Q.width,Q.height,X,K,Z);let _0=new XY(_,b);this.xr=_0,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let L=UJ.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=UJ.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return W0},this.setPixelRatio=function(L){if(L===void 0||L===W0)return;W0=L,this.setSize(v,r,!1)},this.getSize=function(L){return L.set(v,r)},this.setSize=function(L,j,c=!0){if(_0.isPresenting){g0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(v=L,r=j,Q.width=Math.floor(L*W0),Q.height=Math.floor(j*W0),c===!0)Q.style.width=L+"px",Q.style.height=j+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(v*W0,r*W0).floor()},this.setDrawingBufferSize=function(L,j,c){if(v=L,r=j,W0=c,Q.width=Math.floor(L*c),Q.height=Math.floor(j*c),B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,L,j)},this.setEffects=function(L){if(F===O9){x0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let j=0;j<L.length;j++)if(L[j].isOutputPass===!0){g0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(J0)},this.getViewport=function(L){return L.copy(R0)},this.setViewport=function(L,j,c,m){if(L.isVector4)R0.set(L.x,L.y,L.z,L.w);else R0.set(L,j,c,m);q0.viewport(J0.copy(R0).multiplyScalar(PJ()).round())},this.getScissor=function(L){return L.copy(V0)},this.setScissor=function(L,j,c,m){if(L.isVector4)V0.set(L.x,L.y,L.z,L.w);else V0.set(L,j,c,m);q0.scissor(M0.copy(V0).multiplyScalar(PJ()).round())},this.getScissorTest=function(){return p0},this.setScissorTest=function(L){q0.setScissorTest(p0=L)},this.setOpaqueSort=function(L){e=L},this.setTransparentSort=function(L){Z0=L},this.getClearColor=function(L){return L.copy(F0.getClearColor())},this.setClearColor=function(){F0.setClearColor(...arguments)},this.getClearAlpha=function(){return F0.getClearAlpha()},this.setClearAlpha=function(){F0.setClearAlpha(...arguments)},this.clear=function(L=!0,j=!0,c=!0){let m=0;if(L){let l=!1;if(x!==null){let E0=x.texture.format;l=z.has(E0)}if(l){let E0=x.texture.type,P0=O.has(E0),z0=F0.getClearColor(),C0=F0.getClearAlpha(),h0=z0.r,l0=z0.g,QJ=z0.b;if(P0)V[0]=h0,V[1]=l0,V[2]=QJ,V[3]=C0,b.clearBufferuiv(b.COLOR,0,V);else M[0]=h0,M[1]=l0,M[2]=QJ,M[3]=C0,b.clearBufferiv(b.COLOR,0,M)}else m|=b.COLOR_BUFFER_BIT}if(j)m|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(c)m|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)b.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),T=L},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",O0,!1),Q.removeEventListener("webglcontextrestored",i0,!1),Q.removeEventListener("webglcontextcreationerror",v0,!1),B!==null)B.dispose();F0.dispose(),H0.dispose(),D0.dispose(),G0.dispose(),$0.dispose(),b0.dispose(),g.dispose(),R.dispose(),N0.dispose(),L0.dispose(),X0.dispose(),_0.dispose(),_0.removeEventListener("sessionstart",eZ),_0.removeEventListener("sessionend",JU),Y8.stop()};function O0(L){L.preventDefault(),y6("WebGLRenderer: Context Lost."),S=!0}function i0(){y6("WebGLRenderer: Context Restored."),S=!1;let L=WJ.autoReset,j=t.enabled,c=t.autoUpdate,m=t.needsUpdate,l=t.type;k0(),WJ.autoReset=L,t.enabled=j,t.autoUpdate=c,t.needsUpdate=m,t.type=l}function v0(L){x0("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function B0(L){let j=L.target;j.removeEventListener("dispose",B0),t0(j)}function t0(L){IJ(L),$0.remove(L)}function IJ(L){let j=$0.get(L).programs;if(j!==void 0){if(j.forEach(function(c){X0.releaseProgram(c)}),L.isShaderMaterial||L.isNodeMaterial)X0.releaseShaderCache(L)}}this.renderBufferDirect=function(L,j,c,m,l,E0){if(j===null)j=CJ;let P0=l.isMesh&&l.matrixWorld.determinantAffine()<0,z0=jY(L,j,c,m,l);q0.setMaterial(m,P0);let C0=c.index,h0=1;if(m.wireframe===!0){if(C0=R.getWireframeAttribute(c),C0===void 0)return;h0=2}let l0=c.drawRange,QJ=c.attributes.position,j0=l0.start*h0,e0=(l0.start+l0.count)*h0;if(E0!==null)j0=Math.max(j0,E0.start*h0),e0=Math.min(e0,(E0.start+E0.count)*h0);if(C0!==null)j0=Math.max(j0,0),e0=Math.min(e0,C0.count);else if(QJ!==void 0&&QJ!==null)j0=Math.max(j0,0),e0=Math.min(e0,QJ.count);let LJ=e0-j0;if(LJ<0||LJ===1/0)return;N0.setup(l,m,z0,c,C0);let DJ,HJ=P;if(C0!==null)DJ=w.get(C0),HJ=a,HJ.setIndex(DJ);if(l.isMesh)if(m.wireframe===!0)q0.setLineWidth(m.wireframeLinewidth*PJ()),HJ.setMode(b.LINES);else HJ.setMode(b.TRIANGLES);else if(l.isLine){let bJ=m.linewidth;if(bJ===void 0)bJ=1;if(q0.setLineWidth(bJ*PJ()),l.isLineSegments)HJ.setMode(b.LINES);else if(l.isLineLoop)HJ.setMode(b.LINE_LOOP);else HJ.setMode(b.LINE_STRIP)}else if(l.isPoints)HJ.setMode(b.POINTS);else if(l.isSprite)HJ.setMode(b.TRIANGLES);if(l.isBatchedMesh)if(!UJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:bJ,_multiDrawCounts:T0,_multiDrawCount:mJ}=l,XJ=C0?w.get(C0).bytesPerElement:1,G8=$0.get(m).currentProgram.getUniforms();for(let yJ=0;yJ<mJ;yJ++)G8.setValue(b,"_gl_DrawID",yJ),HJ.render(bJ[yJ]/XJ,T0[yJ])}else HJ.renderMultiDraw(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount);else if(l.isInstancedMesh)HJ.renderInstances(j0,LJ,l.count);else if(c.isInstancedBufferGeometry){let bJ=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,T0=Math.min(c.instanceCount,bJ);HJ.renderInstances(j0,LJ,T0)}else HJ.render(j0,LJ)};function rJ(L,j,c,m){if(T!==null&&L.isNodeMaterial)T.setObject(m,L);if(u0===!0)s.setState(L,c,!1);if(L.transparent===!0&&L.side===w9&&L.forceSinglePass===!1)L.side=nJ,L.needsUpdate=!0,V6(L,j,m),L.side=H6,L.needsUpdate=!0,V6(L,j,m),L.side=w9;else V6(L,j,m)}this.compile=function(L,j,c=null){if(c===null)c=L;if(T!==null)T.renderStart(L,j,c);if(C=D0.get(c),C.init(j),E.push(C),c.traverseVisible(function(l){if(l.isLight&&l.layers.test(j.layers)){if(C.pushLight(l),l.castShadow)C.pushShadow(l)}}),L!==c)L.traverseVisible(function(l){if(l.isLight&&l.layers.test(j.layers)){if(C.pushLight(l),l.castShadow)C.pushShadow(l)}});if(C.setupLights(),T!==null)T.updateLights(C.state.lightsArray);if(n0=this.localClippingEnabled,u0=s.init(this.clippingPlanes,n0),u0===!0)s.setGlobalState(this.clippingPlanes,j);if(T!==null)t.render(C.state.shadowsArray,c,j);let m=new Set;if(L.traverse(function(l){if(!(l.isMesh||l.isPoints||l.isLine||l.isSprite))return;let E0=l.material;if(E0)if(Array.isArray(E0))for(let P0=0;P0<E0.length;P0++){let z0=E0[P0];rJ(z0,c,j,l),m.add(z0)}else rJ(E0,c,j,l),m.add(E0)}),C=E.pop(),T!==null)T.renderEnd();return m},this.compileAsync=function(L,j,c=null){let m=this.compile(L,j,c);return new Promise((l)=>{function E0(){if(m.forEach(function(P0){let C0=$0.get(P0).currentProgram;if(C0===void 0||C0.isReady())m.delete(P0)}),m.size===0){l(L);return}setTimeout(E0,10)}if(UJ.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let gQ=null;function TY(L){if(gQ)gQ(L)}function eZ(){Y8.stop()}function JU(){Y8.start()}let Y8=new lW;if(Y8.setAnimationLoop(TY),typeof self<"u")Y8.setContext(self);this.setAnimationLoop=function(L){gQ=L,_0.setAnimationLoop(L),L===null?Y8.stop():Y8.start()},_0.addEventListener("sessionstart",eZ),_0.addEventListener("sessionend",JU),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){x0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T!==null)T.renderStart(L,j);let c=_0.enabled===!0&&_0.isPresenting===!0,m=B!==null&&(x===null||c)&&B.begin(_,x);if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(_0.enabled===!0&&_0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(_0.cameraAutoUpdate===!0)_0.updateCamera(j);j=_0.getCamera()}if(L.isScene===!0)L.onBeforeRender(_,L,j,x);if(C=D0.get(L,E.length),C.init(j),C.state.textureUnits=G0.getTextureUnits(),E.push(C),d0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera)m0.setFromArrayCamera(j);else A0.setFromProjectionMatrix(d0,mK,j.reversedDepth);if(n0=this.localClippingEnabled,u0=s.init(this.clippingPlanes,n0),I=H0.get(L,A.length),I.init(),A.push(I),this.info.render.frame++,_0.enabled===!0&&_0.isPresenting===!0){let P0=_.xr.getDepthSensingMesh();if(P0!==null)pQ(P0,j,-1/0,_.sortObjects)}if(pQ(L,j,0,_.sortObjects),I.finish(),T!==null)T.updateLights(C.state.lightsArray);if(_.sortObjects===!0)I.sort(e,Z0);if(BJ=_0.enabled===!1||_0.isPresenting===!1||_0.hasDepthSensing()===!1,BJ)F0.addToRenderList(I,L);if(this.info.autoReset===!0)this.info.reset();if(u0===!0)s.beginShadows();let l=C.state.shadowsArray;if(t.render(l,L,j),u0===!0)s.endShadows();if((m&&B.hasRenderPass())===!1){let{opaque:P0,transmissive:z0}=I;if(C.setupLights(),j.isArrayCamera){let C0=j.cameras;if(z0.length>0)for(let h0=0,l0=C0.length;h0<l0;h0++){let QJ=C0[h0];$U(P0,z0,L,QJ)}if(BJ)F0.render(L);for(let h0=0,l0=C0.length;h0<l0;h0++){let QJ=C0[h0];QU(I,L,QJ,QJ.viewport)}}else{if(z0.length>0)$U(P0,z0,L,j);if(BJ)F0.render(L);QU(I,L,j)}}if(x!==null&&o===0)G0.updateMultisampleRenderTarget(x),G0.updateRenderTargetMipmap(x);if(m)B.end(_);if(L.isScene===!0)L.onAfterRender(_,L,j);if(N0.resetDefaultState(),Q0=-1,d=null,E.pop(),E.length>0){if(C=E[E.length-1],G0.setTextureUnits(C.state.textureUnits),u0===!0)s.setGlobalState(_.clippingPlanes,C.state.camera)}else C=null;if(A.pop(),A.length>0)I=A[A.length-1];else I=null;if(T!==null)T.renderEnd()};function pQ(L,j,c,m){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)c=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(j)}else if(L.isLight){if(C.pushLight(L),L.castShadow)C.pushShadow(L)}else if(L.isSprite){let P0=j.isArrayCamera?m0:A0;if(!L.frustumCulled||L.intersectsFrustum(P0)){if(m)qJ.setFromMatrixPosition(L.matrixWorld).applyMatrix4(d0);let z0=g.update(L),C0=L.material;if(C0.visible)I.push(L,z0,C0,c,qJ.z,null,j)}}else if(L.isMesh||L.isLine||L.isPoints){let P0=j.isArrayCamera?m0:A0;if(!L.frustumCulled||L.intersectsFrustum(P0)){let z0=g.update(L),C0=L.material;if(m){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();qJ.copy(L.boundingSphere.center)}else{if(z0.boundingSphere===null)z0.computeBoundingSphere();qJ.copy(z0.boundingSphere.center)}qJ.applyMatrix4(L.matrixWorld).applyMatrix4(d0)}if(Array.isArray(C0)){let h0=z0.groups;for(let l0=0,QJ=h0.length;l0<QJ;l0++){let j0=h0[l0],e0=C0[j0.materialIndex];if(e0&&e0.visible)I.push(L,z0,e0,c,qJ.z,j0,j)}}else if(C0.visible)I.push(L,z0,C0,c,qJ.z,null,j)}}}let E0=L.children;for(let P0=0,z0=E0.length;P0<z0;P0++)pQ(E0[P0],j,c,m)}function QU(L,j,c,m){let{opaque:l,transmissive:E0,transparent:P0}=L;if(C.setupLightsView(c),u0===!0)s.setGlobalState(_.clippingPlanes,c);if(m)q0.viewport(J0.copy(m));if(l.length>0)J7(l,j,c);if(E0.length>0)J7(E0,j,c);if(P0.length>0)J7(P0,j,c);q0.buffers.depth.setTest(!0),q0.buffers.depth.setMask(!0),q0.buffers.color.setMask(!0),q0.setPolygonOffset(!1)}function $U(L,j,c,m){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[m.id]===void 0){let j0=UJ.has("EXT_color_buffer_half_float")||UJ.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[m.id]=new K9(1,1,{generateMipmaps:!0,type:j0?P9:O9,minFilter:q6,samples:Math.max(4,EJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$J.workingColorSpace})}let E0=C.state.transmissionRenderTarget[m.id],P0=m.viewport||J0;E0.setSize(P0.z*_.transmissionResolutionScale,P0.w*_.transmissionResolutionScale);let z0=_.getRenderTarget(),C0=_.getActiveCubeFace(),h0=_.getActiveMipmapLevel();if(_.setRenderTarget(E0),_.getClearColor(i),f=_.getClearAlpha(),f<1)_.setClearColor(16777215,0.5);if(_.clear(),BJ)F0.render(c);let l0=_.toneMapping;_.toneMapping=A9;let QJ=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(C.setupLightsView(m),u0===!0)s.setGlobalState(_.clippingPlanes,m);if(J7(L,c,m),G0.updateMultisampleRenderTarget(E0),G0.updateRenderTargetMipmap(E0),UJ.has("WEBGL_multisampled_render_to_texture")===!1){let j0=!1;for(let e0=0,LJ=j.length;e0<LJ;e0++){let DJ=j[e0],{object:HJ,geometry:bJ,material:T0,group:mJ}=DJ;if(T0.side===w9&&HJ.layers.test(m.layers)){let XJ=T0.side;T0.side=nJ,T0.needsUpdate=!0,KU(HJ,c,m,bJ,T0,mJ),T0.side=XJ,T0.needsUpdate=!0,j0=!0}}if(j0===!0)G0.updateMultisampleRenderTarget(E0),G0.updateRenderTargetMipmap(E0)}if(_.setRenderTarget(z0,C0,h0),_.setClearColor(i,f),QJ!==void 0)m.viewport=QJ;_.toneMapping=l0}function J7(L,j,c){let m=j.isScene===!0?j.overrideMaterial:null;for(let l=0,E0=L.length;l<E0;l++){let P0=L[l],{object:z0,geometry:C0,group:h0}=P0,l0=P0.material;if(l0.allowOverride===!0&&m!==null)l0=m;if(z0.layers.test(c.layers))KU(z0,j,c,C0,l0,h0)}}function KU(L,j,c,m,l,E0){if(T!==null&&l.isNodeMaterial)T.setObject(L,l);if(L.onBeforeRender(_,j,c,m,l,E0),L.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),l.onBeforeRender(_,j,c,m,L,E0),l.transparent===!0&&l.side===w9&&l.forceSinglePass===!1)l.side=nJ,l.needsUpdate=!0,_.renderBufferDirect(c,j,m,l,L,E0),l.side=H6,l.needsUpdate=!0,_.renderBufferDirect(c,j,m,l,L,E0),l.side=w9;else _.renderBufferDirect(c,j,m,l,L,E0);L.onAfterRender(_,j,c,m,l,E0)}function ZU(L){let j=0;for(let c of L)if(c.texture!==null)j++;return j}function V6(L,j,c){if(j.isScene!==!0)j=CJ;let m=$0.get(L),l=C.state.lights,E0=C.state.shadowsArray,P0=l.state.version,z0=X0.getParameters(L,l.state,E0,j,c,C.state.lightProbeGridArray),C0=X0.getProgramCacheKey(z0),h0=m.programs;m.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?j.environment:null,m.fog=j.fog;let l0=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;if(m.envMap=b0.get(L.envMap||m.environment,l0),m.envMapRotation=m.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,h0===void 0)L.addEventListener("dispose",B0),h0=new Map,m.programs=h0,m.programVariants=new Map;let QJ=h0.get(C0);if(QJ!==void 0){if(m.currentProgram===QJ&&m.lightsStateVersion===P0)return XU(L,z0),QJ}else{if(z0.uniforms=X0.getUniforms(L),T!==null&&L.isNodeMaterial)T.build(L,c,z0);L.onBeforeCompile(z0,_),QJ=X0.acquireProgram(z0,C0),h0.set(C0,QJ),m.uniforms=z0.uniforms}let j0=m.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)j0.clippingPlanes=s.uniform;if(XU(L,z0),m.needsLights=fY(L),m.lightsStateVersion=P0,m.needsLights)j0.ambientLightColor.value=l.state.ambient,j0.sunLights.value=l.state.sun,j0.sunLightShadows.value=l.state.sunShadow,j0.directionalLights.value=l.state.directional,j0.directionalLightShadows.value=l.state.directionalShadow,j0.spotLights.value=l.state.spot,j0.spotLightShadows.value=l.state.spotShadow,j0.rectAreaLights.value=l.state.rectArea,j0.ltc_1.value=l.state.rectAreaLTC1,j0.ltc_2.value=l.state.rectAreaLTC2,j0.pointLights.value=l.state.point,j0.pointLightShadows.value=l.state.pointShadow,j0.hemisphereLights.value=l.state.hemi,j0.sunShadowMatrix.value=l.state.sunShadowMatrix,j0.sunShadowCascade.value=l.state.sunShadowCascade,j0.directionalShadowMatrix.value=l.state.directionalShadowMatrix,j0.spotLightMatrix.value=l.state.spotLightMatrix,j0.spotLightMap.value=l.state.spotLightMap,j0.pointShadowMatrix.value=l.state.pointShadowMatrix;return m.numLightProbeGrids=ZU(C.state.lightProbeGridArray),m.currentProgram=QJ,m.uniformsList=null,QJ}function SY(L,j,c,m,l){let E0=$0.get(L),P0=E0.currentProgram.id+","+m+","+l,z0=E0.programVariants.get(P0);if(z0===void 0)z0=V6(L,j,c),E0.programVariants.set(P0,z0);else E0.currentProgram=z0,E0.uniformsList=null,E0.outputColorSpace=m,E0.toneMapping=l;return z0}function UU(L){if(L.uniformsList===null){let j=L.currentProgram.getUniforms();L.uniformsList=t6.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function XU(L,j){let c=$0.get(L);c.outputColorSpace=j.outputColorSpace,c.batching=j.batching,c.batchingColor=j.batchingColor,c.instancing=j.instancing,c.instancingColor=j.instancingColor,c.instancingMorph=j.instancingMorph,c.skinning=j.skinning,c.morphTargets=j.morphTargets,c.morphNormals=j.morphNormals,c.morphColors=j.morphColors,c.morphTargetsCount=j.morphTargetsCount,c.numClippingPlanes=j.numClippingPlanes,c.numIntersection=j.numClipIntersection,c.vertexAlphas=j.vertexAlphas,c.vertexTangents=j.vertexTangents,c.toneMapping=j.toneMapping}function jY(L,j,c,m,l){if(j.isScene!==!0)j=CJ;G0.resetTextureUnits();let E0=j.fog,P0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?j.environment:null,z0=x===null?_.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:$J.workingColorSpace,C0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,h0=b0.get(m.envMap||P0,C0),l0=m.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,QJ=!!c.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),j0=!!c.morphAttributes.position,e0=!!c.morphAttributes.normal,LJ=!!c.morphAttributes.color,DJ=A9;if(m.toneMapped){if(x===null||x.isXRRenderTarget===!0)DJ=_.toneMapping}let HJ=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,bJ=HJ!==void 0?HJ.length:0,T0=$0.get(m),mJ=C.state.lights;if(u0===!0){if(n0===!0||L!==d){let FJ=L===d&&m.id===Q0;s.setState(m,L,FJ)}}let XJ=!1,G8=!1;if(m.version===T0.__version){if(T0.needsLights&&T0.lightsStateVersion!==mJ.state.version)XJ=!0;else if(l.isBatchedMesh&&T0.batching===!1)XJ=!0;else if(!l.isBatchedMesh&&T0.batching===!0)XJ=!0;else if(l.isBatchedMesh&&T0.batchingColor===!0&&l._colorsTexture===null)XJ=!0;else if(l.isBatchedMesh&&T0.batchingColor===!1&&l._colorsTexture!==null)XJ=!0;else if(l.isInstancedMesh&&T0.instancing===!1)XJ=!0;else if(!l.isInstancedMesh&&T0.instancing===!0)XJ=!0;else if(l.isSkinnedMesh&&T0.skinning===!1)XJ=!0;else if(!l.isSkinnedMesh&&T0.skinning===!0)XJ=!0;else if(l.isInstancedMesh&&T0.instancingColor===!0&&l.instanceColor===null)XJ=!0;else if(l.isInstancedMesh&&T0.instancingColor===!1&&l.instanceColor!==null)XJ=!0;else if(l.isInstancedMesh&&T0.instancingMorph===!0&&l.morphTexture===null)XJ=!0;else if(l.isInstancedMesh&&T0.instancingMorph===!1&&l.morphTexture!==null)XJ=!0;else if(T0.envMap!==h0)XJ=!0;else if(m.fog===!0&&T0.fog!==E0)XJ=!0;else if(T0.numClippingPlanes!==void 0&&(T0.numClippingPlanes!==s.numPlanes||T0.numIntersection!==s.numIntersection))XJ=!0;else if(T0.vertexAlphas!==l0)XJ=!0;else if(T0.vertexTangents!==QJ)XJ=!0;else if(T0.morphTargets!==j0)XJ=!0;else if(T0.morphNormals!==e0)XJ=!0;else if(T0.morphColors!==LJ)XJ=!0;else if(T0.morphTargetsCount!==bJ)XJ=!0;else if(T0.numLightProbeGrids!==ZU(C.state.lightProbeGridArray))XJ=!0;else if(T0.outputColorSpace!==z0||T0.toneMapping!==DJ)G8=!0}else XJ=!0,T0.__version=m.version;let yJ=T0.currentProgram;if(XJ===!0||G8===!0){if(yJ=G8===!0?SY(m,j,l,z0,DJ):V6(m,j,l),T&&m.isNodeMaterial)T.onUpdateProgram(m,yJ,T0)}let Q7=!1,o9=!1,H8=!1,ZJ=yJ.getUniforms(),TJ=T0.uniforms;if(q0.useProgram(yJ.program))Q7=!0,o9=!0,H8=!0;if(m.id!==Q0)Q0=m.id,o9=!0;if(Q7||d!==L){if(q0.buffers.depth.getReversed()&&L.reversedDepth!==!0)L._reversedDepth=!0,L.updateProjectionMatrix();ZJ.setValue(b,"projectionMatrix",L.projectionMatrix),ZJ.setValue(b,"viewMatrix",L.matrixWorldInverse);let wJ=ZJ.map.cameraPosition;if(wJ!==void 0)wJ.setValue(b,r0.setFromMatrixPosition(L.matrixWorld));if(EJ.logarithmicDepthBuffer)ZJ.setValue(b,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)ZJ.setValue(b,"isOrthographic",L.isOrthographicCamera===!0);if(d!==L)d=L,o9=!0,H8=!0}if(T0.needsLights){if(mJ.state.sunShadowMap.length>0)ZJ.setValue(b,"sunShadowMap",mJ.state.sunShadowMap,G0);if(mJ.state.directionalShadowMap.length>0)ZJ.setValue(b,"directionalShadowMap",mJ.state.directionalShadowMap,G0);if(mJ.state.spotShadowMap.length>0)ZJ.setValue(b,"spotShadowMap",mJ.state.spotShadowMap,G0);if(mJ.state.pointShadowMap.length>0)ZJ.setValue(b,"pointShadowMap",mJ.state.pointShadowMap,G0)}if(l.isSkinnedMesh){ZJ.setOptional(b,l,"bindMatrix"),ZJ.setOptional(b,l,"bindMatrixInverse");let FJ=l.skeleton;if(FJ){if(FJ.boneTexture===null)FJ.computeBoneTexture();ZJ.setValue(b,"boneTexture",FJ.boneTexture,G0)}}if(l.isBatchedMesh){if(ZJ.setOptional(b,l,"batchingTexture"),ZJ.setValue(b,"batchingTexture",l._matricesTexture,G0),ZJ.setOptional(b,l,"batchingIdTexture"),ZJ.setValue(b,"batchingIdTexture",l._indirectTexture,G0),ZJ.setOptional(b,l,"batchingColorTexture"),l._colorsTexture!==null)ZJ.setValue(b,"batchingColorTexture",l._colorsTexture,G0)}let Y9=c.morphAttributes;if(Y9.position!==void 0||Y9.normal!==void 0||Y9.color!==void 0)y0.update(l,c,yJ);if(o9||T0.receiveShadow!==l.receiveShadow)T0.receiveShadow=l.receiveShadow,ZJ.setValue(b,"receiveShadow",l.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&j.environment!==null)TJ.envMapIntensity.value=j.environmentIntensity;if(TJ.dfgLUT!==void 0)TJ.dfgLUT.value=r1();if(o9){if(ZJ.setValue(b,"toneMappingExposure",_.toneMappingExposure),T0.needsLights)vY(TJ,H8);if(E0&&m.fog===!0)K0.refreshFogUniforms(TJ,E0);if(K0.refreshMaterialUniforms(TJ,m,W0,r,C.state.transmissionRenderTarget[L.id]),T0.needsLights&&T0.numLightProbeGrids>0){let FJ=k,wJ=0;for(let E9 of C.state.lightProbeGridArray){if(E9.texture===null)continue;FJ.textures[wJ]=E9.texture,FJ.min[wJ]=E9.boundingBox.min,FJ.max[wJ]=E9.boundingBox.max,FJ.resolution[wJ]=E9.resolution,FJ.intensity[wJ]=E9.intensity,wJ++}for(let E9 in FJ)FJ[E9].length=wJ;TJ.probesSH.value=FJ.textures,TJ.probesMin.value=FJ.min,TJ.probesMax.value=FJ.max,TJ.probesResolution.value=FJ.resolution,TJ.probesIntensity.value=FJ.intensity}t6.upload(b,UU(T0),TJ,G0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)t6.upload(b,UU(T0),TJ,G0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)ZJ.setValue(b,"center",l.center);if(ZJ.setValue(b,"modelViewMatrix",l.modelViewMatrix),ZJ.setValue(b,"normalMatrix",l.normalMatrix),ZJ.setValue(b,"modelMatrix",l.matrixWorld),m.uniformsGroups!==void 0){let FJ=m.uniformsGroups;for(let wJ=0,E9=FJ.length;wJ<E9;wJ++){let YU=FJ[wJ];L0.update(YU,yJ),L0.bind(YU,yJ)}}return yJ}function vY(L,j){L.ambientLightColor.needsUpdate=j,L.sunLights.needsUpdate=j,L.sunLightShadows.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function fY(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return n},this.getActiveMipmapLevel=function(){return o},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(L,j,c){let m=$0.get(L);if(m.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;$0.get(L.texture).__webglTexture=j,$0.get(L.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:c,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,j){let c=$0.get(L);c.__webglFramebuffer=j,c.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,c=0){x=L,n=j,o=c;let m=null,l=!1,E0=!1;if(L){let z0=$0.get(L);if(z0.__useDefaultFramebuffer!==void 0){q0.bindFramebuffer(b.FRAMEBUFFER,z0.__webglFramebuffer),J0.copy(L.viewport),M0.copy(L.scissor),Y0=L.scissorTest,q0.viewport(J0),q0.scissor(M0),q0.setScissorTest(Y0),Q0=-1;return}else if(z0.__webglFramebuffer===void 0)G0.setupRenderTarget(L);else if(z0.__hasExternalTextures)G0.rebindTextures(L,$0.get(L.texture).__webglTexture,$0.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let l0=L.depthTexture;if(z0.__boundDepthTexture!==l0){if(l0!==null&&$0.has(l0)&&(L.width!==l0.image.width||L.height!==l0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G0.setupDepthRenderbuffer(L)}}let C0=L.texture;if(C0.isData3DTexture||C0.isDataArrayTexture||C0.isCompressedArrayTexture)E0=!0;let h0=$0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(h0[j]))m=h0[j][c];else m=h0[j];l=!0}else if(L.samples>0&&G0.useMultisampledRTT(L)===!1)m=$0.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(h0))m=h0[c];else m=h0;J0.copy(L.viewport),M0.copy(L.scissor),Y0=L.scissorTest}else J0.copy(R0).multiplyScalar(W0).round(),M0.copy(V0).multiplyScalar(W0).round(),Y0=p0;if(c!==0)m=p;if(q0.bindFramebuffer(b.FRAMEBUFFER,m))q0.drawBuffers(L,m);if(q0.viewport(J0),q0.scissor(M0),q0.setScissorTest(Y0),l){let z0=$0.get(L.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+j,z0.__webglTexture,c)}else if(E0){let z0=j;for(let C0=0;C0<L.textures.length;C0++){let h0=$0.get(L.textures[C0]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+C0,h0.__webglTexture,c,z0)}}else if(L!==null&&c!==0){let z0=$0.get(L.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,z0.__webglTexture,c)}Q0=-1};function WU(L){let j=$0.get(L);if(j.__readFormat!==L.format||j.__readType!==L.type)j.__readFormat=L.format,j.__readType=L.type,j.__formatReadable=EJ.textureFormatReadable(L.format),j.__typeReadable=EJ.textureTypeReadable(L.type);return j}if(this.readRenderTargetPixels=function(L,j,c,m,l,E0,P0,z0=0){if(!(L&&L.isWebGLRenderTarget)){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let C0=$0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&P0!==void 0)C0=C0[P0];if(Array.isArray(C0))C0=C0[0];if(C0){let h0=q0.getBoundFramebuffer(b.READ_FRAMEBUFFER);q0.bindFramebuffer(b.READ_FRAMEBUFFER,C0);try{let l0=L.textures[z0],QJ=l0.format,j0=l0.type;if(L.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+z0);let e0=WU(l0);if(e0.__formatReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(e0.__typeReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=L.width-m&&(c>=0&&c<=L.height-l))b.readPixels(j,c,m,l,U0.convert(QJ),U0.convert(j0),E0)}finally{q0.bindFramebuffer(b.READ_FRAMEBUFFER,h0)}}},this.readRenderTargetPixelsAsync=async function(L,j,c,m,l,E0,P0,z0=0){if(!(L&&L.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let C0=$0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&P0!==void 0)C0=C0[P0];if(Array.isArray(C0))C0=C0[0];if(C0)if(j>=0&&j<=L.width-m&&(c>=0&&c<=L.height-l)){let h0=q0.getBoundFramebuffer(b.READ_FRAMEBUFFER);q0.bindFramebuffer(b.READ_FRAMEBUFFER,C0);let l0=L.textures[z0],QJ=l0.format,j0=l0.type;if(L.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+z0);let e0=WU(l0);if(e0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(e0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let LJ=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,LJ),b.bufferData(b.PIXEL_PACK_BUFFER,E0.byteLength,b.STREAM_READ),b.readPixels(j,c,m,l,U0.convert(QJ),U0.convert(j0),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),q0.bindFramebuffer(b.READ_FRAMEBUFFER,h0);let DJ=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await NW(b,DJ,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,LJ),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,E0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(LJ),b.deleteSync(DJ),E0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,j=null,c=0){let m=Math.pow(2,-c),l=Math.floor(L.image.width*m),E0=Math.floor(L.image.height*m),P0=j!==null?j.x:0,z0=j!==null?j.y:0;G0.setTexture2D(L,0),q0.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,c,0,0,P0,z0,l,E0),q0.unbindTexture()},this.copyTextureToTexture=function(L,j,c=null,m=null,l=0,E0=0){let P0,z0,C0,h0,l0,QJ,j0,e0,LJ,DJ=L.isCompressedTexture?L.mipmaps[E0]:L.image;if(c!==null)P0=c.max.x-c.min.x,z0=c.max.y-c.min.y,C0=c.isBox3?c.max.z-c.min.z:1,h0=c.min.x,l0=c.min.y,QJ=c.isBox3?c.min.z:0;else{let ZJ=Math.pow(2,-l);if(P0=Math.floor(L.width*ZJ),z0=Math.floor(L.height*ZJ),L.isDataArrayTexture)C0=DJ.depth;else if(L.isData3DTexture)C0=Math.floor(DJ.depth*ZJ);else C0=1;h0=0,l0=0,QJ=0}if(m!==null)j0=m.x,e0=m.y,LJ=m.z;else j0=0,e0=0,LJ=0;let HJ=U0.convert(j.format),bJ=U0.convert(j.type),T0;if(j.isData3DTexture)G0.setTexture3D(j,0),T0=b.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)G0.setTexture2DArray(j,0),T0=b.TEXTURE_2D_ARRAY;else G0.setTexture2D(j,0),T0=b.TEXTURE_2D;q0.activeTexture(b.TEXTURE0),q0.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,j.flipY),q0.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),q0.pixelStorei(b.UNPACK_ALIGNMENT,j.unpackAlignment);let mJ=q0.getParameter(b.UNPACK_ROW_LENGTH),XJ=q0.getParameter(b.UNPACK_IMAGE_HEIGHT),G8=q0.getParameter(b.UNPACK_SKIP_PIXELS),yJ=q0.getParameter(b.UNPACK_SKIP_ROWS),Q7=q0.getParameter(b.UNPACK_SKIP_IMAGES);q0.pixelStorei(b.UNPACK_ROW_LENGTH,DJ.width),q0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,DJ.height),q0.pixelStorei(b.UNPACK_SKIP_PIXELS,h0),q0.pixelStorei(b.UNPACK_SKIP_ROWS,l0),q0.pixelStorei(b.UNPACK_SKIP_IMAGES,QJ);let o9=L.isDataArrayTexture||L.isData3DTexture,H8=j.isDataArrayTexture||j.isData3DTexture;if(L.isDepthTexture){let ZJ=$0.get(L),TJ=$0.get(j),Y9=$0.get(ZJ.__renderTarget),FJ=$0.get(TJ.__renderTarget);q0.bindFramebuffer(b.READ_FRAMEBUFFER,Y9.__webglFramebuffer),q0.bindFramebuffer(b.DRAW_FRAMEBUFFER,FJ.__webglFramebuffer);for(let wJ=0;wJ<C0;wJ++){if(o9)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,$0.get(L).__webglTexture,l,QJ+wJ),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,$0.get(j).__webglTexture,E0,LJ+wJ);b.blitFramebuffer(h0,l0,h0+P0,l0+z0,j0,e0,j0+P0,e0+z0,b.DEPTH_BUFFER_BIT,b.NEAREST)}q0.bindFramebuffer(b.READ_FRAMEBUFFER,null),q0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(l!==0||L.isRenderTargetTexture||$0.has(L)){let ZJ=$0.get(L),TJ=$0.get(j);q0.bindFramebuffer(b.READ_FRAMEBUFFER,y),q0.bindFramebuffer(b.DRAW_FRAMEBUFFER,h);for(let Y9=0;Y9<C0;Y9++){if(o9)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ZJ.__webglTexture,l,QJ+Y9);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ZJ.__webglTexture,l);if(H8)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,TJ.__webglTexture,E0,LJ+Y9);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,TJ.__webglTexture,E0);if(l!==0)b.blitFramebuffer(h0,l0,h0+P0,l0+z0,j0,e0,j0+P0,e0+z0,b.COLOR_BUFFER_BIT,b.NEAREST);else if(H8)b.copyTexSubImage3D(T0,E0,j0,e0,LJ+Y9,h0,l0,P0,z0);else b.copyTexSubImage2D(T0,E0,j0,e0,h0,l0,P0,z0)}q0.bindFramebuffer(b.READ_FRAMEBUFFER,null),q0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(H8)if(L.isDataTexture||L.isData3DTexture)b.texSubImage3D(T0,E0,j0,e0,LJ,P0,z0,C0,HJ,bJ,DJ.data);else if(j.isCompressedArrayTexture)b.compressedTexSubImage3D(T0,E0,j0,e0,LJ,DJ.width,DJ.height,C0,HJ,DJ.data);else b.texSubImage3D(T0,E0,j0,e0,LJ,P0,z0,C0,HJ,bJ,DJ);else if(L.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,E0,j0,e0,P0,z0,HJ,bJ,DJ.data);else if(L.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,E0,j0,e0,DJ.width,DJ.height,HJ,DJ.data);else b.texSubImage2D(b.TEXTURE_2D,E0,j0,e0,P0,z0,HJ,bJ,DJ);if(q0.pixelStorei(b.UNPACK_ROW_LENGTH,mJ),q0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,XJ),q0.pixelStorei(b.UNPACK_SKIP_PIXELS,G8),q0.pixelStorei(b.UNPACK_SKIP_ROWS,yJ),q0.pixelStorei(b.UNPACK_SKIP_IMAGES,Q7),E0===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0)b.generateMipmap(T0);q0.unbindTexture()},this.initRenderTarget=function(L){if($0.get(L).__webglFramebuffer===void 0)G0.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)G0.setTextureCube(L,0);else if(L.isData3DTexture)G0.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)G0.setTexture2DArray(L,0);else G0.setTexture2D(L,0);q0.unbindTexture()},this.resetState=function(){n=0,o=0,x=null,q0.reset(),N0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=$J._getDrawingBufferColorSpace(J),Q.unpackColorSpace=$J._getUnpackColorSpace()}}function dJ(J,Q=1){if(J.magFilter=gJ,J.minFilter=gJ,J.generateMipmaps=!1,J.colorSpace=HQ,Q>1)J.repeat.set(1/Q,1),J.offset.set(0,0);return J.needsUpdate=!0,J}var[bQ,F6]=A6.size,[GY,MZ]=A6.origin,zZ=1/A6.fps,t1=0.1,OJ=16,e1=4,LZ=-20,HY=-OJ/2,NY=LZ-OJ/2,JD=GY+HY,QD=MZ+NY,$D=(F6-(MZ+LZ))/F6,KD=0.07,qY=["#07060f","#1a1238","#32246a","#b04858","#2f86c9","#ffa765","#ffe684","#fff8e8"],RZ=qY.map((J)=>[parseInt(J.slice(1,3),16),parseInt(J.slice(3,5),16),parseInt(J.slice(5,7),16)]),ZD=(J,Q)=>{let $=document.createElement("canvas");return $.width=J,$.height=Q,$},UD=(J)=>{for(let Q=0;Q<J.length;Q+=4){if(J[Q+3]===0)continue;let $=J[Q],K=J[Q+1],Z=J[Q+2],U=0,X=1/0;for(let H=0;H<RZ.length;H++){let[q,N,D]=RZ[H],F=$-q,z=K-N,O=Z-D,V=F*F+z*z+O*O;if(V<X)X=V,U=H}let[W,Y,G]=RZ[U];J[Q]=W,J[Q+1]=Y,J[Q+2]=G}},XD=(J,Q)=>{let{w:$,h:K,color:Z}=J;for(let U=0;U<OJ;U++){let X=QD+U;if(X<0||X>=K)continue;for(let W=0;W<OJ;W++){let Y=JD+W;if(Y<0||Y>=$)continue;let G=Q[U*OJ+W];if(G!==0)Z[X*$+Y]=G}}},YY=(J)=>{let{fx:Q,frame:$,imageData:K,ctx:Z,texture:U,actorPixels:X}=J;if(!Q)return;if(O7($),Q.draw($,"back"),X&&Q.t<KD)XD($,X);Q.draw($,"front"),G$($,K.data,null,1),UD(K.data),Z.putImageData(K,0,0),U.needsUpdate=!0},WD=(J)=>{if(!J||typeof J!=="object")return!1;let Q=J;if(typeof Q.complete==="boolean"&&!Q.complete)return!1;if(typeof Q.naturalWidth==="number"&&Q.naturalWidth===0)return!1;if(typeof Q.width==="number"&&Q.width===0)return!1;return!0};function BZ(J,Q={}){let $=Math.max(1,Q.poolSize??6),K=Q.createCanvas??ZD,Z=[];for(let z=0;z<$;z++){let O=K(bQ,F6),V=O.getContext("2d");if(!V)continue;let M=new BQ(O);dJ(M);let k=new Z9({map:M,transparent:!0,depthWrite:!1}),I=new F9(k);I.center.set(0.5,$D),I.renderOrder=1,I.visible=!1,J.add(I),Z.push({sprite:I,material:k,texture:M,ctx:V,imageData:V.createImageData(bQ,F6),frame:D7(bQ,F6,0,0),fx:null,actorPixels:null,accumulator:0,active:!1})}let U=null,X,W=null,Y=[],G=(z,O)=>{if(!WD(z))return null;if(z!==W)W=z,Y=[];let V=Math.abs(Math.floor(O))%e1,M=Y[V];if(M!==void 0)return M;if(X===void 0)U=K(OJ,OJ),X=U.getContext("2d");if(!X)return Y[V]=null,null;X.clearRect(0,0,OJ,OJ),X.drawImage(z,V*OJ,0,OJ,OJ,0,0,OJ,OJ);let{data:k}=X.getImageData(0,0,OJ,OJ),I=new Uint8Array(OJ*OJ),C=new Uint32Array(OJ*OJ),A=!1;for(let B=0;B<I.length;B++){let _=B*4,S=k[_+3];if(S===0)continue;I[B]=1,C[B]=(S&255)<<24|(k[_+2]&255)<<16|(k[_+1]&255)<<8|k[_],A=!0}let E=A?{mask:{w:OJ,h:OJ,data:I},pixels:C,x:HY,y:NY,w:OJ,h:OJ,chest:[0,LZ]}:null;return Y[V]=E,E},H=0;return{trigger:(z)=>{if(z.reducedMotion||Z.length===0)return!1;let O=G(z.texture?.image,z.frame);if(!O)return!1;let V=Z[H];return H=(H+1)%Z.length,V.fx=B6(q$,{x:GY,y:MZ,palette:[...qY],seed:z.id|0||17,actor:O}),V.actorPixels=O.pixels,V.accumulator=0,V.active=!0,V.sprite.position.set(z.x,z.y,z.z),V.sprite.scale.set(z.scale*(bQ/OJ),z.scale*(F6/OJ),1),V.sprite.visible=!0,YY(V),!0},update:(z)=>{let O=Math.max(0,z)/1000;if(O===0)return;for(let V of Z){if(!V.active||!V.fx)continue;V.accumulator=Math.min(V.accumulator+O,t1);let M=!1;while(V.accumulator+0.000000001>=zZ)if(V.accumulator-=zZ,V.fx.update(zZ),M=!0,V.fx.done()){V.active=!1,V.fx=null,V.actorPixels=null,V.accumulator=0,V.sprite.visible=!1,M=!1;break}if(M)YY(V)}},clear:()=>{for(let z of Z)z.active=!1,z.fx=null,z.actorPixels=null,z.accumulator=0,z.sprite.visible=!1;H=0},dispose:()=>{for(let z of Z)J.remove(z.sprite),z.texture.dispose(),z.material.dispose();Z.length=0,U=null,X=null,Y=[],W=null}}}function yQ(J,Q,$,K){if(K||Q<=0||$===0)return 0;if(J<0||J>=Q)return 0;return Math.floor(J/30)%2===0?-$:$}var YD=3114697,GD=16775400,kZ=0.15,IZ=8*kZ,HD=4*kZ,hQ=kZ,ND=(J,Q,$)=>{let K=Q/IZ,Z=$/IZ;J.repeat.set(K,Z),J.offset.set(0.5-K%1/2,0)},qD=(J,Q,$)=>{let K=Q/IZ;J.repeat.set(K,$?-1:1),J.offset.set(0.5-K%1/2,$?1:0)};function CZ(J,Q,$){let K=dJ(Q.load("./dist/assets/images/beam-tile.png"));K.wrapS=l9,K.wrapT=l9;let Z=dJ(Q.load("./dist/assets/images/gap-cap.png"));Z.wrapS=l9,Z.wrapT=l9;let U=new U9(1,1,1),X=new U9(1,1,1),W=new X9(1,1),Y=new sJ({color:YD}),G=new sJ({color:GD}),H=[Y,G],q=(O)=>{let V=new m9,M=K.clone();M.needsUpdate=!0;let k=new sJ({map:M}),I=new MJ(U,k);V.add(I);let C=new MJ(X,Y),A=new MJ(X,Y);V.add(C,A);let E=Z.clone();E.needsUpdate=!0;let B=new sJ({map:E}),_=new MJ(W,B);_.rotation.y=Math.PI,V.add(_);let S=new MJ(W,G);return S.rotation.x=O?Math.PI/2:-Math.PI/2,V.add(S),H.push(M,k,E,B),{group:V,body:I,bodyTex:M,leftRail:C,rightRail:A,cap:_,capTex:E,innerLip:S}},N=Array.from({length:$},()=>{let O=new m9;O.visible=!1;let V=q(!0),M=q(!1);return O.add(V.group,M.group),J.add(O),{root:O,upper:V,lower:M,lastWidth:-1,lastDepth:-1,lastGapBottom:-1,lastGapTop:-1}}),D=(O,V,M,k,I,C)=>{if(O.group.visible=I>0.01,!O.group.visible)return;O.group.position.set(0,C,0),O.body.scale.set(M,I,k),ND(O.bodyTex,M,I);let A=M/2-hQ/2;O.leftRail.position.set(-A,0,0),O.leftRail.scale.set(hQ,I,k+0.02),O.rightRail.position.set(A,0,0),O.rightRail.scale.set(hQ,I,k+0.02);let E=Math.max(0.01,M-hQ*2),B=Math.min(HD,I),_=V?-I/2+B/2:I/2-B/2;O.cap.position.set(0,_,-(k/2+0.015)),O.cap.scale.set(E,B,1),qD(O.capTex,E,V);let S=V?-I/2-0.01:I/2+0.01;O.innerLip.position.set(0,S,0),O.innerLip.scale.set(E,k,1)};return{sync:(O,V,M)=>{for(let k=0;k<N.length;k++){let I=N[k],C=O[k];if(!C?.active){I.root.visible=!1;continue}if(I.root.visible=!0,I.root.position.set(0,0,C.z),I.lastWidth!==C.width||I.lastDepth!==C.depth||I.lastGapBottom!==C.gapBottom||I.lastGapTop!==C.gapTop){let A=Math.max(0,C.gapBottom-V),E=Math.max(0,M-C.gapTop);D(I.lower,!1,C.width,C.depth,A,V+A/2),D(I.upper,!0,C.width,C.depth,E,C.gapTop+E/2),I.lastWidth=C.width,I.lastDepth=C.depth,I.lastGapBottom=C.gapBottom,I.lastGapTop=C.gapTop}}},dispose:()=>{for(let O of N)J.remove(O.root);for(let O of H)O.dispose();K.dispose(),Z.dispose(),U.dispose(),X.dispose(),W.dispose()}}}var xQ=6,DY=50,wZ=70,DD=wZ+xQ*DY,OD=2;function AZ(J,Q,$=6){let K=dJ(Q.load("./dist/assets/images/debris-disintegrate.png"),xQ),Z=Array.from({length:Math.max(1,$)},()=>{let H=K.clone();H.needsUpdate=!0;let q=new Z9({map:H,transparent:!0,depthWrite:!1}),N=new F9(q);return N.renderOrder=2,N.visible=!1,J.add(N),{sprite:N,texture:H,material:q,elapsedMs:0,active:!1}}),U=0;return{trigger:(H,q,N,D,F)=>{if(F)return;let z=Z[U];U=(U+1)%Z.length,z.active=!0,z.elapsedMs=0;let O=D*OD;z.sprite.position.set(H,q,N),z.sprite.scale.set(O,O,1),z.sprite.visible=!1,z.texture.offset.x=0},update:(H)=>{for(let q of Z){if(!q.active)continue;if(q.elapsedMs+=H,q.elapsedMs<wZ){q.sprite.visible=!1;continue}if(q.elapsedMs>=DD){q.active=!1,q.sprite.visible=!1;continue}let N=Math.min(xQ-1,Math.floor((q.elapsedMs-wZ)/DY));q.texture.offset.x=N/xQ,q.sprite.visible=!0}},clear:()=>{for(let H of Z)H.active=!1,H.elapsedMs=0,H.sprite.visible=!1},dispose:()=>{for(let H of Z)J.remove(H.sprite),H.texture.dispose(),H.material.dispose();K.dispose()}}}var FD=70,_Z=4,VD=16775400;function PZ(J,Q,$=6){let K=new X9(1,1),Z=new s0(VD),U=Array.from({length:Math.max(1,$)},()=>{let q=new V9({uniforms:{uMap:{value:Q},uColor:{value:Z},uFrameOffset:{value:0},uFrameScale:{value:1/_Z}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1}),N=new MJ(K,q);return N.rotation.y=Math.PI,N.renderOrder=1,N.visible=!1,J.add(N),{mesh:N,elapsedMs:0,active:!1}}),X=0;return{trigger:(q)=>{let N=U[X];X=(X+1)%U.length,N.active=!0,N.elapsedMs=0,N.mesh.visible=!0,N.mesh.position.set(q.x,q.y,q.z),N.mesh.scale.set(q.scale,q.scale,1);let D=q.reducedMotion?0:Math.abs(Math.floor(q.frame))%_Z;N.mesh.material.uniforms.uFrameOffset.value=D/_Z},update:(q)=>{for(let N of U){if(!N.active)continue;if(N.elapsedMs+=q,N.elapsedMs>=FD)N.active=!1,N.mesh.visible=!1}},clear:()=>{for(let q of U)q.active=!1,q.elapsedMs=0,q.mesh.visible=!1},dispose:()=>{for(let q of U)J.remove(q.mesh),q.mesh.material.dispose();K.dispose()}}}var TZ=4,ED=125,zD=3.6;function SZ(J,Q,$){let K=dJ(Q.load("./dist/assets/images/debris.png"),TZ),Z=new Z9({map:K,transparent:!0,depthWrite:!1}),U=Array.from({length:Math.max(0,$)},()=>{let Y=new F9(Z);return Y.visible=!1,J.add(Y),Y});return{baseTexture:K,sync:(Y,G,H)=>{let q=H?0:Math.floor(G/ED)%TZ;K.offset.x=q/TZ;for(let N=0;N<U.length;N++){let D=U[N],F=Y[N];if(!F?.active){D.visible=!1;continue}let z=F.radius*zD;D.visible=!0,D.position.set(F.x,F.y,F.z),D.scale.set(z,z,1)}},dispose:()=>{for(let Y of U)J.remove(Y);Z.dispose(),K.dispose()}}}function jZ(J=0.1){let Q=null;return{tick($){if(Q===null)return Q=$,0;let K=($-Q)/1000;return Q=$,Math.min(J,Math.max(0,K))},reset(){Q=null}}}var RD=16770692,MD=16775400;function vZ(J,Q){let $=new U9(0.24,0.24,1.1),K=new U9(0.12,0.12,0.85),Z=new sJ({color:RD}),U=new sJ({color:MD}),X=Array.from({length:Math.max(0,Q)},()=>{let G=new MJ($,Z),H=new MJ(K,U);return G.add(H),G.visible=!1,J.add(G),G});return{sync:(G)=>{for(let H=0;H<X.length;H++){let q=X[H],N=G[H];if(!N?.active){q.visible=!1;continue}q.visible=!0,q.position.set(N.x,N.y,N.z)}},dispose:()=>{for(let G of X)J.remove(G);$.dispose(),K.dispose(),Z.dispose(),U.dispose()}}}var fZ={panel:new s0(3286122),beam:new s0(3114697),text:new s0(16775400)},LD=600,bZ=90,yZ=12,FY=5.2,VY=16,BD=Math.tan(60*Math.PI/360),OY=(J)=>{return J.value=J.value*1664525+1013904223>>>0,J.value/4294967296},EY=Math.hypot(FY-yZ,VY),zY=(FY-yZ)/EY,RY=VY/EY,ID=RY,kD=-zY;function hZ(J,Q,$){let K=new lJ,Z=new s6({size:Math.max(1,Math.round($)),sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1}),U=new MQ(K,Z);U.frustumCulled=!1;let X=-1,W=-1,Y=-1,G=(H,q,N)=>{let D=Math.max(1,Math.round(N)),F=Math.max(1,H),z=Math.max(1,q),O=Math.max(1,Math.floor(F/D)),V=Math.max(1,Math.floor(z/D));if(Z.size=D,O===X&&V===W&&D===Y)return;X=O,W=V,Y=D;let M=Math.min(LD,Math.max(1,Math.round(O*V/650))),k=new Float32Array(M*3),I=new Float32Array(M*3),C=Math.round(M*0.7),A=C+Math.round(M*0.24),E=bZ*BD,B=E*(F/z),_={value:5350647};for(let S=0;S<M;S++){let T=S*3,p=Math.floor(OY(_)*O),y=Math.floor(OY(_)*V),h=(p+0.5)/O*2-1,n=1-(y+0.5)/V*2;k[T]=h*B,k[T+1]=yZ+zY*bZ+ID*(n*E),k[T+2]=RY*bZ+kD*(n*E);let o=S<C?fZ.panel:S<A?fZ.beam:fZ.text;I[T]=o.r,I[T+1]=o.g,I[T+2]=o.b}K.setAttribute("position",new jJ(k,3)),K.setAttribute("color",new jJ(I,3))};return G(J,Q,$),{points:U,resize:G,dispose:()=>{K.dispose(),Z.dispose()}}}var CD={corridorWidth:10,corridorHeight:12,eventHorizonY:0,ceilingY:12,shipStartY:4.5,shipRadius:0.55,forwardSpeed:14,gravity:-24,boostVelocity:9.5,boostDurationMs:180,boostReducedDurationMs:100,eventHorizonDeathMs:280,crashDeathMs:600,reducedDeathMs:190,skipDeathFromMs:190,beamPoolSize:8,beamWidth:10,beamDepth:1.2,beamGapHeight:3,beamGapMargin:1.2,beamInitialSpawnDistance:56,beamSpawnDistance:70,beamSpawnIntervalMs:2500,beamClearOffsetZ:15,beamDespawnOffsetZ:16,beamClearScore:10,debrisPoolSize:12,debrisRadius:0.75,debrisVerticalMargin:1.4,debrisBeamClearanceZ:5,debrisInitialSpawnDistance:44,debrisSpawnDistance:72,debrisSpawnIntervalMs:1800,debrisDespawnOffsetZ:16,debrisDestroyScore:5,projectilePoolSize:8,projectileSpeed:65,projectileRadius:0.35,projectileMaxDistanceZ:90,fireCooldownMs:360},fJ=CD;var MY=460303,wD=3286122,AD=0.1,CY=12,uZ=15,_D=5.2,PD=1,TD=Math.hypot(uZ,CY),xZ=3,gZ=3,pZ=6,SD=4,jD=125,LY=fJ.debrisRadius*3.6,W8=2.4,BY=12*Math.PI/180,lZ=4,vD=28,IY=[0,0.006,0.026,0.064,0.124,0.214,0.35,0.565],fD=(J)=>{let Q=Math.max(0,Math.min(1,J));if(Q>=1)return 1;return IY[Math.floor(Q*IY.length)]},kY=(J)=>{return 1-(1-Math.max(0,Math.min(1,J)))**3},e6=(J,Q)=>Math.min(1,Math.floor(Math.max(0,Math.min(1,J))*Q)/Q),mZ=(J)=>Math.max(1,Math.ceil(J*0.05/16)),bD=(J,Q)=>{let $=[];for(let X=0;X<vD;X++){let W=(X-2)*lZ,Y=W+1.5;$.push(-J,Q,W,-J,Q,Y),$.push(J,Q,W,J,Q,Y)}let K=new lJ;K.setAttribute("position",new jJ($,3));let Z=new n6({color:wD}),U=new RQ(K,Z);return U.frustumCulled=!1,U};function dZ(J,Q,$){let K=new EZ({canvas:J,antialias:!1,powerPreference:"high-performance"});K.setClearColor(new s0(MY),1);let Z=new FQ;Z.background=new s0(MY);let U=new cJ(60,1,0.1,200),X=new wQ,W=dJ(X.load("./dist/assets/images/ship.png"),xZ),Y=dJ(X.load("./dist/assets/images/thruster-puff.png"),gZ),G=dJ(X.load("./dist/assets/images/black-hole-vortex.png"),pZ),H=dJ(X.load("./dist/assets/images/event-horizon-rim.png"));H.wrapS=l9;let q=fJ.corridorWidth*1.6;H.repeat.set(q/1.2,1);let N=new Z9({map:W,transparent:!0,depthWrite:!1}),D=new F9(N);D.scale.set(W8,W8,1),Z.add(D);let F=new Z9({map:Y,transparent:!0,depthWrite:!1}),z=new F9(F);z.position.set(0,-0.8125,-0.01),z.visible=!1,D.add(z);let O=new X9(18,9),V=new sJ({map:G,transparent:!0,depthWrite:!1}),M=new MJ(O,V);M.rotation.x=-Math.PI/2,M.position.set(0,fJ.eventHorizonY-0.12,2),Z.add(M);let k=new X9(q,0.45),I=new sJ({map:H,transparent:!0,depthWrite:!1}),C=new MJ(k,I);C.rotation.x=-Math.PI/2,C.position.set(0,fJ.eventHorizonY,0),Z.add(C);let A=bD(fJ.corridorWidth/2,fJ.eventHorizonY+0.02);Z.add(A);let E=hZ(Q.clientWidth||800,Q.clientHeight||800,mZ(Q.clientHeight||800));Z.add(E.points);let B=CZ(Z,X,fJ.beamPoolSize),_=SZ(Z,X,fJ.debrisPoolSize),S=vZ(Z,fJ.projectilePoolSize),T=PZ(Z,_.baseTexture),p=AZ(Z,X),y=new u,h=new Set,n=jZ(AD),o=[],x=[],Q0=null,d=null,J0=null,M0=null,Y0=$.getState().phase,i=0,f=0,v=0,r=0,W0=0,e=0,Z0=!1,R0=matchMedia("(prefers-reduced-motion: reduce)"),V0=R0.matches;$.setReducedMotion(V0);let p0=($0)=>{V0=$0.matches,$.setReducedMotion(V0)};R0.addEventListener("change",p0);let A0=()=>{if(Z0)return;let $0=Math.max(1,Q.clientWidth),G0=Math.max(1,Q.clientHeight);U.aspect=$0/G0,U.updateProjectionMatrix(),K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize($0,G0,!1),E.resize($0,G0,mZ(G0))};window.addEventListener("resize",A0);let m0=($0)=>{$0.preventDefault(),q0()};J.addEventListener("webglcontextlost",m0),A0();let u0=($0)=>{let{ship:G0,deathElapsedMs:b0}=$0;if($0.deathCause==="crash")W.offset.x=2/xZ;if(V0){D.position.set(G0.x,G0.y,G0.z),N.opacity=b0<70?1:1-e6((b0-70)/120,3);return}let w=$0.deathCause==="crash"?190:0,R=$0.deathCause==="crash"?290:160,g=w+R,X0=120,K0=fJ.eventHorizonY;if(b0<w){D.position.set(G0.x,$0.deathStartY,G0.z);return}if(b0<g){let t=fD((b0-w)/R);D.position.set(G0.x,$0.deathStartY+(K0-$0.deathStartY)*t,G0.z),D.scale.set(W8*(1-0.5*t),W8*(1+0.75*t),1);return}let H0=e6((b0-g)/X0,3);D.position.set(G0.x,K0,G0.z),D.scale.set(W8*0.5*(1-H0),W8*1.75*(1-H0),1);let D0=(b0-g)/(X0/2),s=D0<1?1+0.15*e6(D0,2):1.15-0.15*e6(D0-1,2);M.scale.set(s,s,1)},n0=($0)=>{if(z.visible=!0,V0){Y.offset.x=0,z.position.y=-0.8125;return}let G0=$0<60?BY*kY($0/60):BY*(1-kY(($0-60)/120));N.rotation=G0;let b0=Math.min(gZ-1,Math.floor($0/60));Y.offset.x=b0/gZ,z.position.y=-0.8125-0.25*e6($0/180,4)},d0=($0)=>{let{phase:G0,ship:b0}=$0;if(D.visible=G0!=="gameover",N.opacity=1,N.rotation=0,D.scale.set(W8,W8,1),z.visible=!1,M.scale.set(1,1,1),G0==="gameover")return;let w=V0?0:Math.floor(e/250)%2;if(W.offset.x=w/xZ,G0==="dying"){u0($0);return}if(D.position.set(b0.x,b0.y,b0.z),$0.boostActive)n0($0.boostElapsedMs)},r0=($0)=>{return 2*TD*Math.tan(U.fov*Math.PI/360)/Math.max(1,$0)*mZ($0)},qJ=($0)=>{let{z:G0}=$0.ship,b0=$0.phase==="dying"&&$0.deathCause==="crash"?yQ($0.deathElapsedMs-70,120,2,V0):0,w=f>0?yQ(r-v,f,i,V0):0,R=(b0+w)*r0(Q.clientHeight||800);U.position.set(0,CY+R,G0-uZ),U.lookAt(0,_D+R,G0+PD),U.updateMatrixWorld()},CJ=($0)=>{let{z:G0}=$0.ship,b0=V0?0:Math.floor(e/125)%pZ;G.offset.x=b0/pZ,M.position.z=G0+2,C.position.z=G0,A.position.z=Math.floor(G0/lZ)*lZ,E.points.position.set(0,0,G0-uZ),B.sync($0.beams,fJ.eventHorizonY,fJ.ceilingY),_.sync($0.debris,e,V0),S.sync($0.projectiles),d0($0),K.render(Z,U)},BJ=($0,G0,b0)=>{let w=Math.max(1,Q.clientWidth),R=Math.max(1,Q.clientHeight);return y.set($0,G0,b0).project(U),{x:(y.x*0.5+0.5)*w,y:(-y.y*0.5+0.5)*R}},PJ=($0,G0=120,b0=0)=>{if(V0||$0===0||G0<=0)return;i=$0,f=G0,v=Math.max(0,b0),r=0},b=($0)=>{if(x.length>0){let G0=V0?0:Math.floor(e/jD)%SD;for(let b0 of x){let w={id:b0.id,x:b0.x,y:b0.y,z:b0.z,frame:G0,scale:LY,reducedMotion:V0,texture:_.baseTexture};if(!M0||M0(w)===!1)T.trigger(w);PJ(1,120,70),p.trigger(b0.x,b0.y,b0.z,LY,V0),J0?.(b0,BJ(b0.x,b0.y,b0.z))}x.length=0}if(o.length>0){for(let G0 of o)d?.(G0,BJ($0.ship.x,$0.ship.y,$0.ship.z));o.length=0}},vJ=($0)=>{if(Z0)return;W0=requestAnimationFrame(vJ);let G0=$.getState();if(G0.paused){n.reset(),qJ(G0),CJ(G0);return}let b0=n.tick($0),w=b0*1000;if(e+=w,f>0){if(r+=w,r>=v+f)f=0,v=0,i=0}if(Y0!=="playing"&&G0.phase==="playing")T.clear(),p.clear(),o.length=0,x.length=0;T.update(w),p.update(w);for(let g of h)g(G0,b0);$.step(b0);let R=$.getState();if(Y0!=="dying"&&R.phase==="dying"&&R.deathCause)Q0?.(R.deathCause);Y0=R.phase,qJ(R),b(R),CJ(R)},UJ=()=>{n.reset()},EJ=()=>{if(Z0||W0!==0)return;n.reset(),W0=requestAnimationFrame(vJ)},q0=()=>{if(W0!==0)cancelAnimationFrame(W0),W0=0};return{scene:Z,camera:U,start:EJ,stop:q0,resetClock:UJ,resize:A0,dispose:()=>{Z0=!0,q0(),window.removeEventListener("resize",A0),R0.removeEventListener("change",p0),J.removeEventListener("webglcontextlost",m0),W.dispose(),Y.dispose(),G.dispose(),H.dispose(),N.dispose(),F.dispose(),O.dispose(),V.dispose(),k.dispose(),I.dispose(),A.geometry.dispose(),A.material.dispose(),B.dispose(),T.dispose(),p.dispose(),_.dispose(),S.dispose(),E.dispose(),K.dispose()},setOnDeath:($0)=>{Q0=$0},setOnBeamClear:($0)=>{d=$0},setOnDebrisDestroyed:($0)=>{J0=$0},queueBeamClear:($0)=>{o.push($0)},queueDebrisDestroyed:($0)=>{x.push($0)},setDebrisHitFlashHandler:($0)=>{M0=$0},triggerCameraShake:PJ,registerUpdater:($0)=>{return h.add($0),()=>{h.delete($0)}}}}var wY=400,yD=2.2,hD=200;function cZ(J,Q=fJ){let K=(Number.isNaN(J)?0:Math.min(wY,Math.max(0,J)))/wY,Z=1-(1-K)*(1-K),U=Q.forwardSpeed*24/14,X=Math.min(Q.beamGapHeight,Math.max(Q.beamGapHeight*2.5/3,Q.shipRadius*2*yD)),W=Math.min(Q.beamSpawnIntervalMs,Math.max(hD,Q.beamSpawnIntervalMs*1400/2500)),Y=Math.min(Q.debrisSpawnIntervalMs,Math.max(Q.fireCooldownMs,Q.debrisSpawnIntervalMs*900/1800));return{forwardSpeed:Q.forwardSpeed+(U-Q.forwardSpeed)*Z,beamGapHeight:Q.beamGapHeight+(X-Q.beamGapHeight)*Z,beamSpawnIntervalMs:Q.beamSpawnIntervalMs+(W-Q.beamSpawnIntervalMs)*Z,debrisSpawnIntervalMs:Q.debrisSpawnIntervalMs+(Y-Q.debrisSpawnIntervalMs)*Z}}function nZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,z:0,width:0,depth:0,gapBottom:0,gapTop:0,cleared:!1})),K=1;return{items:$,acquire:(W,Y,G,H,q)=>{for(let N of $){if(N.active)continue;return N.id=K++,N.active=!0,N.z=W,N.width=Y,N.depth=G,N.gapBottom=H,N.gapTop=q,N.cleared=!1,N}return null},release:(W)=>{W.active=!1,W.cleared=!1},reset:()=>{for(let W of $)W.id=0,W.active=!1,W.z=0,W.cleared=!1;K=1}}}function sZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,radius:0})),K=1;return{items:$,acquire:(W,Y,G,H)=>{for(let q of $){if(q.active)continue;return q.id=K++,q.active=!0,q.x=W,q.y=Y,q.z=G,q.radius=H,q}return null},release:(W)=>{W.active=!1},reset:()=>{for(let W of $)W.id=0,W.active=!1,W.x=0,W.y=0,W.z=0,W.radius=0;K=1}}}function iZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,speed:0,radius:0})),K=1;return{items:$,acquire:(W,Y,G,H,q)=>{for(let N of $){if(N.active)continue;return N.id=K++,N.active=!0,N.x=W,N.y=Y,N.z=G,N.speed=H,N.radius=q,N}return null},release:(W)=>{W.active=!1},reset:()=>{for(let W of $)W.id=0,W.active=!1,W.x=0,W.y=0,W.z=0,W.speed=0,W.radius=0;K=1}}}var oZ=(J,Q,$,K,Z)=>({phase:"idle",paused:!1,ship:{x:0,y:J.shipStartY,z:0,vy:0},score:0,forwardSpeed:J.forwardSpeed,beams:$,debris:K,projectiles:Z,lastBeamClear:null,lastDebrisDestroyed:null,deathCause:null,deathStartY:J.shipStartY,deathElapsedMs:0,boostActive:!1,boostElapsedMs:0,reducedMotion:Q,elapsedMs:0});function aZ(J={},Q={}){let $={...fJ,...J},K=Q.rng??Math.random,Z=nZ($.beamPoolSize),U=sZ($.debrisPoolSize),X=iZ($.projectilePoolSize),W=Q.reducedMotion??!1,Y=$.beamGapHeight,G=$.beamSpawnIntervalMs,H=0,q=$.debrisSpawnIntervalMs,N=0,D=0,F=oZ($,W,Z.items,U.items,X.items),z=(f)=>{let v=f;for(let r=0;r<=Z.items.length;r++){let W0=!1;for(let e of Z.items){if(!e.active)continue;let Z0=e.depth/2+$.debrisRadius+$.debrisBeamClearanceZ;if(Math.abs(v-e.z)<Z0-0.000000001)v=e.z+Z0,W0=!0}if(!W0)return v}return null},O=(f)=>{if(U.items.length===0)return;let v=z(F.ship.z+f);if(v===null)return;let r=$.eventHorizonY+$.debrisVerticalMargin,W0=Math.max(r,$.ceilingY-$.debrisVerticalMargin),e=Math.min(0.999999999,Math.max(0,K())),Z0=r+e*(W0-r);U.acquire(0,Z0,v,$.debrisRadius)},V=(f)=>{let v=$.eventHorizonY+$.beamGapMargin,r=Math.max(v,$.ceilingY-$.beamGapMargin-Y),W0=Math.min(0.999999999,Math.max(0,K())),e=v+W0*(r-v);Z.acquire(F.ship.z+f,$.beamWidth,$.beamDepth,e,e+Y)},M=()=>{let f=cZ(F.score,$);F.forwardSpeed=f.forwardSpeed,Y=f.beamGapHeight,G=f.beamSpawnIntervalMs,q=f.debrisSpawnIntervalMs},k=()=>{Z.reset(),U.reset(),X.reset(),H=0,N=0,D=0,F=oZ($,W,Z.items,U.items,X.items),M()},I=()=>{Z.reset(),U.reset(),X.reset(),H=0,N=0,D=0,F=oZ($,W,Z.items,U.items,X.items),M(),F.phase="playing",V($.beamInitialSpawnDistance),O($.debrisInitialSpawnDistance)},C=(f)=>{if(f){if(F.phase!=="playing"||F.paused)return!1;return F.paused=!0,!0}if(!F.paused)return!1;return F.paused=!1,!0},A=()=>{if(F.phase!=="playing"||F.paused)return!1;return F.ship.vy=$.boostVelocity,F.boostActive=!0,F.boostElapsedMs=0,!0},E=()=>{if(F.phase!=="playing"||F.paused)return!1;if(D>0.000001)return!1;let f=Math.max($.projectileSpeed,F.forwardSpeed+1);if(!X.acquire(F.ship.x,F.ship.y,F.ship.z+$.shipRadius,f,$.projectileRadius))return!1;return D=$.fireCooldownMs,!0},B=(f)=>{W=f,F.reducedMotion=f},_=(f)=>{if(f.gapHeight!==void 0&&Number.isFinite(f.gapHeight)){let v=Math.max($.shipRadius*2,$.ceilingY-$.eventHorizonY-$.beamGapMargin*2);Y=Math.min(v,Math.max($.shipRadius*2,f.gapHeight))}if(f.spawnIntervalMs!==void 0&&Number.isFinite(f.spawnIntervalMs))G=Math.max(200,f.spawnIntervalMs)},S=(f)=>{if(f.spawnIntervalMs!==void 0&&Number.isFinite(f.spawnIntervalMs))q=Math.max(200,f.spawnIntervalMs)},T=(f=!1)=>{if(F.phase!=="dying")return!1;if(!f&&F.deathElapsedMs+0.000001<$.skipDeathFromMs)return!1;return F.phase="gameover",!0},p=()=>{if(F.reducedMotion)return $.reducedDeathMs;return F.deathCause==="crash"?$.crashDeathMs:$.eventHorizonDeathMs},y=(f)=>{if(F.deathElapsedMs+=f,F.deathElapsedMs+0.000001>=p())F.phase="gameover"},h=(f,v,r)=>Math.min($.ceilingY,f+v*r+0.5*$.gravity*r*r),n=(f)=>{let{ship:v}=F,r=v.y-$.eventHorizonY;if(v.y+v.vy*f+0.5*$.gravity*f*f>$.eventHorizonY+0.000000001)return null;let e=v.vy*v.vy-2*$.gravity*r;return $.gravity<0&&e>=0&&r>0?Math.min(f,Math.max(0,(-v.vy-Math.sqrt(e))/$.gravity)):0},o=(f)=>{let{ship:v}=F,r=F.forwardSpeed,W0=$.shipRadius;if(r<=0)return null;let e=null;for(let Z0 of Z.items){if(!Z0.active)continue;let R0=Z0.depth/2,V0=Math.max(0,(Z0.z-R0-W0-v.z)/r),p0=Math.min(f,(Z0.z+R0+W0-v.z)/r);if(V0>p0+0.000000001)continue;let A0=Z0.gapBottom+W0,m0=Z0.gapTop-W0,u0=$.gravity<0?-v.vy/$.gravity:-1,n0=u0>V0&&u0<p0?[V0,u0,p0]:[V0,p0];for(let d0 of n0){let r0=h(v.y,v.vy,d0);if(r0<A0-0.000000001||r0>m0+0.000000001){if(e===null||d0<e)e=d0;break}}}return e},x=(f,v,r,W0,e,Z0)=>{if(r===0){if(v===0)return null;let n0=(W0-f)/v;return n0>=e-0.000000001&&n0<=Z0+0.000000001?Math.min(Z0,Math.max(e,n0)):null}let R0=v*v-2*r*(f-W0);if(R0<0)return null;let V0=Math.sqrt(R0),p0=(-v-V0)/r,A0=(-v+V0)/r,m0=Math.min(p0,A0),u0=Math.max(p0,A0);if(m0>=e-0.000000001&&m0<=Z0+0.000000001)return Math.min(Z0,Math.max(e,m0));if(u0>=e-0.000000001&&u0<=Z0+0.000000001)return Math.min(Z0,Math.max(e,u0));return null},Q0=(f,v,r)=>{let W0=f.radius+v.radius;if(Math.abs(f.x-v.x)>W0+0.000000001)return null;if(Math.abs(f.y-v.y)>W0+0.000000001)return null;let e=(v.z-W0-f.z)/f.speed;if((v.z+W0-f.z)/f.speed<-0.000000001||e>r+0.000000001)return null;return Math.max(0,e)},d=(f)=>{let v=[];for(let Z0 of X.items){if(!Z0.active)continue;for(let R0 of U.items){if(!R0.active)continue;let V0=Q0(Z0,R0,f);if(V0!==null)v.push({projectile:Z0,debris:R0,t:V0})}}v.sort((Z0,R0)=>Z0.t-R0.t||Z0.projectile.id-R0.projectile.id||Z0.debris.id-R0.debris.id);let r=new Set,W0=new Map,e=[];for(let Z0 of v){if(r.has(Z0.projectile.id)||W0.has(Z0.debris.id))continue;r.add(Z0.projectile.id),W0.set(Z0.debris.id,Z0.t),e.push(Z0)}return{hits:e,destroyedAt:W0}},J0=(f,v)=>{let{ship:r}=F,W0=F.forwardSpeed;if(W0<=0)return null;let e=null;for(let Z0 of U.items){if(!Z0.active)continue;let R0=$.shipRadius+Z0.radius;if(Math.abs(r.x-Z0.x)>R0+0.000000001)continue;let V0=Math.max(0,(Z0.z-R0-r.z)/W0),p0=Math.min(f,(Z0.z+R0-r.z)/W0);if(V0>p0+0.000000001)continue;let A0=Z0.y-R0-0.000000001,m0=Z0.y+R0+0.000000001;if($.ceilingY<A0)continue;let u0=h(r.y,r.vy,V0),n0=null;if(u0>=A0&&u0<=m0)n0=V0;else if(u0<A0)n0=x(r.y,r.vy,$.gravity,A0,V0,p0);else n0=x(r.y,r.vy,$.gravity,m0,V0,p0);if(n0===null)continue;let d0=v.get(Z0.id);if(d0!==void 0&&d0<=n0+0.000000001)continue;if(e===null||n0<e)e=n0}return e},M0=(f,v,r,W0)=>{let{ship:e}=F;for(let Z0 of f){if(Z0.t>r+0.000000001)continue;F.score+=$.debrisDestroyScore,M();let R0={id:Z0.debris.id,x:Z0.debris.x,y:Z0.debris.y,z:Z0.debris.z,score:F.score,elapsedMs:F.elapsedMs+Z0.t*1000};U.release(Z0.debris),X.release(Z0.projectile),F.lastDebrisDestroyed=R0,Q.onDebrisDestroyed?.(R0)}if(!W0)return;for(let Z0 of X.items){if(!Z0.active)continue;if(Z0.z+=Z0.speed*v,Z0.z>e.z+$.projectileMaxDistanceZ)X.release(Z0)}},Y0=(f,v,r,W0)=>{let{ship:e}=F,Z0=Math.max(0,(r-v)*1000);if(e.z+=W0*v,e.y=f==="eventHorizon"?$.eventHorizonY:Math.max($.eventHorizonY,h(e.y,e.vy,v)),e.vy=0,F.elapsedMs+=v*1000,F.boostActive=!1,F.phase="dying",F.deathCause=f,F.deathStartY=e.y,F.deathElapsedMs=0,Z0>0)y(Z0)};return{getState:()=>F,isPaused:()=>F.paused,setPaused:C,start:I,reset:k,boost:A,fire:E,setReducedMotion:B,setBeamParams:_,setDebrisParams:S,skipDeath:T,step:(f)=>{if(!Number.isFinite(f)||f<=0||F.paused)return;let v=f*1000;if(F.phase==="dying"){y(v);return}if(F.phase!=="playing")return;let r=F.forwardSpeed,{hits:W0,destroyedAt:e}=d(f),Z0=n(f),R0=o(f),V0=J0(f,e),p0=R0!==null&&V0!==null?Math.min(R0,V0):R0??V0;if(Z0!==null||p0!==null){let d0=p0!==null&&(Z0===null||p0<=Z0),r0=d0?p0:Z0;M0(W0,f,r0,!1),Y0(d0?"crash":"eventHorizon",r0,f,r);return}M0(W0,f,f,!0);let{ship:A0}=F,m0=A0.y+A0.vy*f+0.5*$.gravity*f*f,u0=A0.vy+$.gravity*f,n0=A0.z+r*f;if(m0>$.ceilingY)A0.y=$.ceilingY,A0.vy=Math.min(u0,0);else A0.y=m0,A0.vy=u0;A0.z=n0,F.elapsedMs+=v;for(let d0 of Z.items){if(!d0.active)continue;if(!d0.cleared&&d0.z<=A0.z-$.beamClearOffsetZ+0.000000001){d0.cleared=!0,F.score+=$.beamClearScore,M();let r0={beamId:d0.id,z:d0.z,score:F.score,elapsedMs:F.elapsedMs};F.lastBeamClear=r0,Q.onBeamClear?.(r0)}if(d0.z<A0.z-$.beamDespawnOffsetZ)Z.release(d0)}for(let d0 of U.items)if(d0.active&&d0.z<A0.z-$.debrisDespawnOffsetZ)U.release(d0);D=Math.max(0,D-v),H+=v;while(H+0.000001>=G)H-=G,V($.beamSpawnDistance);N+=v;while(N+0.000001>=q)N-=q,O($.debrisSpawnDistance);if(F.boostActive){F.boostElapsedMs+=v;let d0=F.reducedMotion?$.boostReducedDurationMs:$.boostDurationMs;if(F.boostElapsedMs>=d0)F.boostActive=!1}}}}var xD=(J)=>!J.repeat&&(J.key==="ArrowUp"||J.key==="w"||J.key==="W"),AY=xD;var gD=(J)=>!J.repeat&&(J.key===" "||J.key==="f"||J.key==="F"),_Y=gD;var PY="button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay, .pauseOverlay, .fireBtn3d",pD="input, textarea, select, [contenteditable='true']",mD=(J)=>j9().then((Q)=>Q?.savePersonalBest(J)).catch((Q)=>console.warn("Cloud sync failed; scores stay on this device.",Q));function tZ(){let J=f0("#startGameBtn"),Q=f0("#overlay"),$=f0("#toggleMusic"),K=f0("#musicLabel"),Z=f0("#toggleSettings"),U=f0("#resetScores"),X=f0("#cScore"),W=f0(".gameContainer"),Y=document.createElement("canvas");Y.className="game3dCanvas",Y.setAttribute("aria-hidden","true"),W.appendChild(Y);let G=document.createElement("div");G.className="clearStrip3d",G.setAttribute("aria-hidden","true"),W.appendChild(G);let H=document.createElement("span");H.className="scorePop3d",H.setAttribute("aria-hidden","true"),H.textContent="+10",W.appendChild(H);let q=K$(W,H),N=Z$(W),D=document.createElement("button");D.type="button",D.className="btn btnPrimary fireBtn3d hidden",D.textContent="Fire",(W.parentElement??document.body).appendChild(D);let F=new T8("./dist/assets/audio/bgMusic.ogg"),z=new T8("./dist/assets/audio/hit.mp3"),O=new T8("./dist/assets/audio/fire.wav"),V=new K7,M=null,k=aZ(void 0,{onBeamClear:(v)=>{M?.queueBeamClear(v)},onDebrisDestroyed:(v)=>{M?.queueDebrisDestroyed(v)}});M=dZ(Y,W,k);let I=BZ(M.scene),C=(localStorage.getItem(rZ)||"false")==="true",A=()=>{$.setAttribute("aria-pressed",`${C}`),K.textContent=C?"Music on":"Music off"},E=()=>{C=!C,A(),localStorage.setItem(rZ,C.toString())},B=()=>{if(C)F.loopOn(),F.play()},_=()=>Z.getAttribute("aria-expanded")==="true",S=()=>!Q.classList.contains("hidden")||_()||y.isPaused(),T=()=>{D.classList.toggle("hidden",S()||k.getState().phase!=="playing")},p,y=U$({simulation:k,isSettingsOpen:_,isMusicOn:()=>C,pauseAudio:()=>{F.stop()},resumeAudio:B,resetFrameClock:()=>{M.resetClock()},onPauseChange:(v)=>{if(q.setPaused(v),N.setPaused(v),v)p.show();else p.hide();T()}});p=X$(W.parentElement??document.body,()=>{y.resume()});let h=()=>{if(S()||!k.fire())return!1;if(C)O.sound.currentTime=0,O.play();return!0},n=()=>{X.textContent="0",q.clear(),N.clear(),I.clear(),W.classList.remove("isSwallowed","isCrashing","isSwallowing"),k.start(),y.reset(),Q.classList.add("hidden"),J.blur(),T(),B()},o=()=>{k.skipDeath(!0),Q.classList.add("isGameOver"),Q.classList.remove("hidden"),T(),uQ(f0(".screen")),J.focus(),sQ().catch((v)=>console.warn("Sign-in hint unavailable.",v))},x=(v)=>{if(q.clear(),N.clear(),T(),C)F.stop(),z.play();let r=k.getState().score;mQ(W,v,()=>{try{oQ(V,r)}catch(e){console.warn("Could not persist score locally.",e)}z6(mD(r))},o)},Q0=(v)=>{if(v.key==="Escape"&&_()){Z7(),T();return}if(y.isPaused()){if(v.key==="Escape"&&!v.repeat)v.preventDefault(),y.resume();return}if(S())return;if(v.target instanceof Element&&v.target.closest(pD))return;if(v.key===" ")v.preventDefault();if(_Y(v)){if(h()&&v.key!==" ")v.preventDefault();return}if(AY(v)&&k.boost())v.preventDefault()},d=()=>{if(document.hidden)y.pause()},J0=()=>{y.pause()},M0=(v)=>{if(S())return;if(v.target instanceof Element&&v.target.closest(PY))return;v.preventDefault()},Y0=(v)=>{if(S())return;if(v.target instanceof Element&&v.target.closest(PY))return;if(v.pointerType==="mouse"&&v.button===2){v.preventDefault(),h();return}if(v.pointerType==="mouse"&&v.button!==0)return;k.boost()},i=(v)=>{v.stopPropagation(),v.preventDefault(),h()},f=(v)=>{if(v.stopPropagation(),v.detail===0)h()};M.setOnDeath(x),M.setOnBeamClear((v,r)=>{X.textContent=`${v.score}`,q.trigger(r.x,r.y,k.getState().reducedMotion)}),M.setOnDebrisDestroyed((v,r)=>{X.textContent=`${v.score}`,N.trigger(r.x,r.y,k.getState().reducedMotion)}),M.setDebrisHitFlashHandler(I.trigger),M.registerUpdater((v,r)=>{I.update(r*1000)}),A(),V.updateLeaderboard(),J.addEventListener("click",n),$.addEventListener("click",E),U.addEventListener("click",()=>{V.resetLeaderBoard()}),Z.addEventListener("click",()=>{Z7(),T()}),D.addEventListener("pointerdown",i),D.addEventListener("click",f),W.addEventListener("contextmenu",M0),document.addEventListener("keydown",Q0),document.addEventListener("pointerdown",Y0),document.addEventListener("visibilitychange",d),window.addEventListener("blur",J0),M.start(),Q$().catch((v)=>console.warn("Sign-in unavailable.",v))}document.addEventListener("DOMContentLoaded",()=>{tZ()});
