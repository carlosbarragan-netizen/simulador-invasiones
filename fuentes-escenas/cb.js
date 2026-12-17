/* ---------- estado de la escena (común a todos los capítulos) ---------- */
// fases: inicio → intro → pregunta → bien | mal → fin-bien | fin-mal
let phase='inicio',T0=performance.now()/1000,PT=0;const now=()=>performance.now()/1000;
function setPhase(p){phase=p;T0=now();PT=0;onPhase(p)}
let answered=null;
// arresto: dónde (según la opción elegida) y planos de cámara calculados a partir del jinete y de ese lugar
function curArrest(){const A=CH.arrest(answered);const l=Math.hypot(A.dx,A.dz)||1;A.d=[A.dx/l,A.dz/l];A.p=[-A.d[1],A.d[0]];A.sx=A.rx+A.d[0]*4;A.sz=A.rz+A.d[1]*4;return A}
const at=(A,fd,fp,y)=>[A.rx+A.d[0]*fd+A.p[0]*fp,y,A.rz+A.d[1]*fd+A.p[1]*fp];
function riderSide(){const R=CH.R0;return[Math.cos(R.hf),-Math.sin(R.hf)]}
function malShots(){const R=CH.R0,sd=riderSide(),A=curArrest(),gy=groundY(R.x,R.z),ga=groundY(A.rx,A.rz);
 return[CH.panShot?CH.panShot():[0,6.5,[R.x+sd[0]*3.4,gy+.6,R.z+sd[1]*3.4],[R.x,gy+1,R.z],[R.x+sd[0]*2.8,gy+2.7,R.z+sd[1]*2.8],[R.x,gy+2.55,R.z]],
  [6.5,11,at(A,.4,5,ga+1.7),at(A,1.8,.1,ga+1.4),at(A,1,4,ga+1.7),at(A,1.8,.1,ga+1.4)],
  [11,19,at(A,1.1,1.7,ga+1.5),at(A,.8,0,ga+1.25),at(A,.95,1.2,ga+1.42),at(A,.8,0,ga+1.22)]]}
function camList(list,t){let s=list[0];for(const q of list)if(t>=q[0])s=q;const k=ease((t-s[0])/(s[1]-s[0]));return{e:L3(s[2],s[4],k),c:L3(s[3],s[5],k)}}

/* ---------- interfaz del navegador ---------- */
document.title=CH.title;$('ttl').textContent=CH.title;$('skick').textContent=CH.kick;$('stitle').textContent=CH.startTitle;$('stext').textContent=CH.startText;
$('qt').textContent=CH.q;$('arrt').textContent=CH.arrestTitle||'Arresto por brindar información falsa sobre el invasor';$('arrsub').textContent=CH.arrestSub||'';$('arrsub').hidden=!CH.arrestSub;$('okt').textContent=CH.okTitle;$('oktext').textContent=CH.okHTML;
if(CH.next&&!NET.on){const a=$('next');a.href=CH.next.href;a.textContent=CH.next.label;a.hidden=false}
$('opts').innerHTML=CH.opts.map((o,i)=>`<button data-i="${i}"><b>${'ABC'[i]}.</b> ${o.t}</button>`).join('');
$('opts').onclick=e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.i)};
let CAPT='';const cap=(t)=>{CAPT=t||'';VRK.caption(CAPT);const c=$('cap');if(!t){c.classList.add('off');return}c.textContent=t;c.classList.remove('off')};
// elegir: solo o en Libre se responde enseguida; en Guiado y Equipo la elección va a la guía (votación o respuesta del equipo)
function choose(i){if(phase!=='pregunta')return;if(synced()){toHost({k:'vote',o:i});return}answer(i)}
function answer(i){if(phase!=='pregunta')return;answered=i;$('qcard').hidden=true;setPhase(CH.opts[i].ok?'bien':'mal')}
function onPhase(p){if(CH.onPhase)CH.onPhase(p);$('okcard').hidden=true;$('arrest').hidden=true;$('qcard').hidden=true;VRK.phase(p);grpPhase(p);
 if(p==='intro'){cap(CH.capIntro);snd.amb(true)}
 if(p==='pregunta'){cap('');$('qcard').hidden=false;qcardUI()}
 if(p==='bien')cap(CH.capOk);
 if(p==='mal')cap(CH.opts[answered]&&CH.opts[answered].cap||'');
 if(p==='fin-bien'){cap('');$('okcard').hidden=false}
 if(p==='fin-mal'){cap('');$('arrest').hidden=false}}
function restart(){if(synced()&&!isGuide()){toast('Solo la guía vuelve a empezar la escena para todo el grupo.');return}answered=null;seedFade(0);if(NET.on&&NET.host)NET.S.seq++;setPhase('intro')}
$('again1').onclick=restart;$('again2').onclick=restart;
$('go').onclick=()=>{$('start').hidden=true;snd.init();if(synced()&&!isGuide())return;if(NET.on&&NET.host)NET.S.seq++;setPhase('intro')};
$('go2').onclick=()=>{$('start').hidden=true;snd.init();enterVR()};
let FADE=0;const seedFade=v=>{FADE=v;$('fade').style.opacity=v};

/* ---------- sonido (sintetizado) ---------- */
const snd={on:true,ctx:null,ambG:null,init(){if(this.ctx)return;try{this.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}const c=this.ctx;
  const len=c.sampleRate*3,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let b=0;for(let i=0;i<len;i++){b=b*.985+(Math.random()*2-1)*.06;d[i]=b}
  const src=c.createBufferSource();src.buffer=buf;src.loop=true;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=600;const g=c.createGain();g.gain.value=0;src.connect(lp);lp.connect(g);g.connect(c.destination);src.start();this.ambG=g},
 amb(on){if(!this.ctx)return;this.ambOn=on;this.ambG.gain.setTargetAtTime(on&&this.on?.35:0,this.ctx.currentTime,.8)},
 hit(f=180,dur=.35,vol=.5){if(!this.ctx||!this.on)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(vol,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);
  const o2=c.createOscillator();o2.type='triangle';o2.frequency.value=f*2.76;o2.connect(g);o.connect(g);g.connect(c.destination);o.start();o2.start();o.stop(c.currentTime+dur);o2.stop(c.currentTime+dur)},
 noise(freq,vol,dur){if(!this.ctx||!this.on)return;const c=this.ctx,len=c.sampleRate*dur,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);const s=c.createBufferSource();s.buffer=buf;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;const g=c.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(c.destination);s.start()},
 splash(){this.noise(900,.12,.4)},drum(){this.noise(140,.35,.18)}};

/* ---------- dibujo ---------- */
const FOG=CH.light?CH.light.fog:[.82,.82,.79],LSUN=CH.light?CH.light.sun:SUNV,LFN=CH.light?CH.light.fn:120,LFF=CH.light?CH.light.ff:3200;
function setLit(P,V,camP){gl.useProgram(LIT.p);gl.uniformMatrix4fv(LIT.u.uP,false,P);gl.uniformMatrix4fv(LIT.u.uV,false,V);gl.uniform3fv(LIT.u.uSun,LSUN);gl.uniform3fv(LIT.u.uCam,camP);gl.uniform3fv(LIT.u.uFog,FOG);gl.uniform1f(LIT.u.uFn,LFN);gl.uniform1f(LIT.u.uFf,LFF);gl.uniform1f(LIT.u.uFlash,0);setTint(null)}
function texDraw(P,V,camP,tex,model,k,fog){gl.useProgram(TEX.p);gl.uniformMatrix4fv(TEX.u.uP,false,P);gl.uniformMatrix4fv(TEX.u.uV,false,V);gl.uniformMatrix4fv(TEX.u.uM,false,model);gl.uniform4fv(TEX.u.uK,k||[1,1,1,1]);gl.uniform3fv(TEX.u.uCam,camP);gl.uniform3fv(TEX.u.uFog,FOG);gl.uniform1f(TEX.u.uFn,LFN);gl.uniform1f(TEX.u.uFf,LFF);gl.uniform1f(TEX.u.uFogOn,fog?1:0);gl.uniform1i(TEX.u.uT,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)}
// cartel que mira a la cámara (humo, etc.)
function billboard(P,V,camP,tex,x,y,z,w,h,alpha){const yaw=Math.atan2(camP[0]-x,camP[2]-z);texDraw(P,V,camP,tex,M.mul(M.mul(M.tr(x,y,z),M.ry(yaw)),M.sc(w,h,1)),[1,1,1,alpha],true);gl.bindVertexArray(QUAD.vao);gl.drawArrays(gl.TRIANGLES,0,QUAD.n)}
function drawArrest(t){const T=phase==='fin-mal'?19:PT,A=curArrest(),R=CH.R0,d=A.d,p=A.p;
 // caballo del paisano atado detrás; paisano de pie con las manos adelante; soldado que llega y pone los grilletes; otro soldado con fusil
 if(R.H&&A.horse)drawAnimal(R.H,A.horse[0],groundY(A.horse[0],A.horse[1]),A.horse[1],A.horse[2],{t,seed:1.3,graze:1});
 const hk=ease((T-11.4)/1.3);const rp={aL:lerp(0,-1.32,hk),aR:lerp(0,-1.32,hk),eL:lerp(-.25,-.15,hk),eR:lerp(-.25,-.15,hk),sL:lerp(0,-.28,hk),sR:lerp(0,-.28,hk),hx:lerp(0,.22,hk),hy:-.1};
 // los soldados caminan de frente hacia la persona detenida (antes avanzaban de espaldas)
 const ry=faceTo(d[0],d[1]),ry2=faceTo(-d[0],-d[1])+Math.PI,gy=groundY(A.rx,A.rz);drawRig(R.mesh,A.rx,gy,A.rz,ry,rp);
 const wk=ease((T-7)/3.6),f=lerp(4+5,4-2.25,wk),sx=A.rx+d[0]*f,sz=A.rz+d[1]*f,walking=T>7&&T<10.6,ph=T*6.2;
 const reach=ease((T-12.6)/1.2)*(1-ease((T-15.4)/.8));const sp=walking?{lL:Math.sin(ph)*.42,lR:-Math.sin(ph)*.42,aL:-Math.sin(ph)*.25,aR:Math.sin(ph)*.25,eL:-.3,eR:-.3,bob:Math.abs(Math.cos(ph))*.04}:{aL:-1.25*reach,aR:-1.25*reach,eL:-.25-.2*reach,eR:-.25-.2*reach,sL:-.25*reach,sR:-.25*reach,lean:.15*reach,hx:.3*reach};
 drawRig(MESH.fijoH,sx,groundY(sx,sz),sz,ry2,sp);
 const gf=lerp(4+7,4-.2,ease((T-8)/3.6)),gx=A.rx+d[0]*gf+p[0]*1.3,gz=A.rz+d[1]*gf+p[1]*1.3;drawRig(MESH.fijo,gx,groundY(gx,gz),gz,ry2,T>8&&T<11.6?{lL:Math.sin(ph+1)*.4,lR:-Math.sin(ph+1)*.4,eL:-.3,eR:-.3,bob:Math.abs(Math.cos(ph+1))*.04}:{eL:-.3,eR:-.3});
 const h2x=A.rx+d[0]*10+p[0]*4,h2z=A.rz+d[1]*10+p[1]*4;drawAnimal(HORSE2,h2x,groundY(h2x,h2z),h2z,faceTo(d[0],d[1]),{t,seed:4});
 if(T>=13.6){const WL=wristM(A.rx,gy,A.rz,ry,rp,-1),WR=wristM(A.rx,gy,A.rz,ry,rp,1);drawM(IRON,WL);drawM(IRON,WR);const a=[WL[12],WL[13]-.03,WL[14]],b=[WR[12],WR[13]-.03,WR[14]];
  for(let i=1;i<8;i++){const f2=i/8,q=L3(a,b,f2);q[1]-=Math.sin(f2*Math.PI)*.07;drawM(LINK,M.mul(M.tr(...q),M.ry(i%2?0:Math.PI/2)))}}}
function drawWorld(P,V,camP,t,vr){gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
 if(CH.drawBack)CH.drawBack(P,V,camP,t);if(CH.sky){gl.depthMask(false);texDraw(P,V,camP,CH.sky,M.tr(camP[0],camP[1]-60,camP[2]),[1,1,1,1],false);gl.bindVertexArray(SKY.vao);gl.drawArrays(gl.TRIANGLES,0,SKY.n);gl.depthMask(true)}
 if(CH.water){gl.useProgram(WAT.p);gl.uniformMatrix4fv(WAT.u.uP,false,P);gl.uniformMatrix4fv(WAT.u.uV,false,V);gl.uniform3fv(WAT.u.uSun,SUNV);gl.uniform3fv(WAT.u.uCam,camP);gl.uniform3fv(WAT.u.uFog,FOG);gl.uniform3fv(WAT.u.uBase,CH.waterBase);gl.uniform1f(WAT.u.uFoam,CH.foam);gl.uniform1f(WAT.u.uT,t);gl.uniform1f(WAT.u.uFn,120);gl.uniform1f(WAT.u.uFf,3200);gl.bindVertexArray(CH.water.vao);gl.drawArrays(gl.TRIANGLES,0,CH.water.n)}
 setLit(P,V,camP);RIGCAM=camP;BASE=M.id();drawAvatars.P=P;drawAvatars.V=V;
 CH.drawStatic(t);
 const malB=phase==='mal'&&PT>=6.5||phase==='fin-mal';
 const R=CH.R0;if(!malB){if(CH.drawR0)CH.drawR0(t);else drawRider(R.mesh,R.H,R.x,R.z,R.hf,CH.riderPose(t),t,1.3)}else drawArrest(t);
 CH.drawObservers(t,malB);CH.drawExtras(t);drawAvatars(camP);
 if(CH.drawFx){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);CH.drawFx(P,V,camP,t);gl.depthMask(true);gl.disable(gl.BLEND);setLit(P,V,camP)}}

/* ---------- bucle (computadora y navegador del visor) ---------- */
let yawO=0,pitchO=0,drag=null;
cvv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};cvv.classList.add('drag')});
addEventListener('pointerup',()=>{drag=null;cvv.classList.remove('drag')});
addEventListener('pointermove',e=>{if(!drag)return;if(phase==='bien'||phase==='mal')return;yawO+=(e.clientX-drag.x)*.004;pitchO=clamp(pitchO+(e.clientY-drag.y)*.003,-.6,.6);drag={x:e.clientX,y:e.clientY}});
function resize(){const r=Math.min(devicePixelRatio||1,2);const w=Math.round(innerWidth*r),h=Math.round(innerHeight*r);if(cvv.width!==w||cvv.height!==h){cvv.width=w;cvv.height=h}}
function tick(){const t=now();PT=t-T0;
 if(phase==='intro'&&PT>CH.introDur)setPhase('pregunta');
 if(phase==='bien'&&PT>CH.okDur)setPhase('fin-bien');
 if(phase==='mal'&&PT>10.5&&!$('cap').classList.contains('off'))cap('');// el primer plano de los grilletes queda despejado
 if(phase==='mal'){if(Math.abs(PT-13.6)<.03&&!tick.clank){tick.clank=1;snd.hit(160,.5,.45);setTimeout(()=>snd.hit(230,.35,.3),180)}if(PT<13)tick.clank=0;
  const f=PT>6.1&&PT<6.9?1-Math.abs(PT-6.5)/.4:PT>18.2?ease((PT-18.2)/.8):0;seedFade(f*.95);if(PT>19.2){setPhase('fin-mal')}}
 if(phase==='fin-mal')seedFade(.55);if(phase!=='mal'&&phase!=='fin-mal'&&FADE)seedFade(0);
 if(CH.onTick)CH.onTick(t);return t}
function frame(){if(xrSession)return;requestAnimationFrame(frame);const t=tick();resize();gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cvv.width,cvv.height);gl.clearColor(FOG[0],FOG[1],FOG[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 let C;
 if(phase==='bien')C=CH.camBien(PT);else if(phase==='fin-bien')C=CH.camBien(CH.okDur);
 else if(phase==='mal')C=camList(malShots(),PT);else if(phase==='fin-mal')C=camList(malShots(),19);
 else{const ti=phase==='pregunta'?99:phase==='inicio'?0:PT;C=CH.camIntro?CH.camIntro(ti):camList(CH.SH.intro,ti)}
 if(window.__CAM)C={e:__CAM.e.slice(),c:__CAM.c.slice()};
 if(phase==='inicio'||phase==='intro'||phase==='pregunta'){const d=[C.c[0]-C.e[0],C.c[1]-C.e[1],C.c[2]-C.e[2]],a=Math.atan2(d[0],-d[2])+yawO,h=Math.hypot(d[0],d[2]),pp=Math.atan2(d[1],h)+pitchO;C.c=[C.e[0]+Math.sin(a)*Math.cos(pp)*100,C.e[1]+Math.sin(pp)*100,C.e[2]-Math.cos(a)*Math.cos(pp)*100]}
 const P=M.persp(window.__CAM?(__CAM.f||.95):phase==='mal'&&PT>11?.62:.95,cvv.width/cvv.height,.05,9000),V=lookAt(C.e,C.c);drawWorld(P,V,C.e,t,false)}

