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
 return[[0,6.5,[R.x+sd[0]*3.4,gy+.6,R.z+sd[1]*3.4],[R.x,gy+1,R.z],[R.x+sd[0]*2.8,gy+2.7,R.z+sd[1]*2.8],[R.x,gy+2.55,R.z]],
  [6.5,11,at(A,.4,5,ga+1.7),at(A,1.8,.1,ga+1.4),at(A,1,4,ga+1.7),at(A,1.8,.1,ga+1.4)],
  [11,19,at(A,1.1,1.7,ga+1.5),at(A,.8,0,ga+1.25),at(A,.95,1.2,ga+1.42),at(A,.8,0,ga+1.22)]]}
function camList(list,t){let s=list[0];for(const q of list)if(t>=q[0])s=q;const k=ease((t-s[0])/(s[1]-s[0]));return{e:L3(s[2],s[4],k),c:L3(s[3],s[5],k)}}

/* ---------- interfaz del navegador ---------- */
document.title=CH.title;$('ttl').textContent=CH.title;$('skick').textContent=CH.kick;$('stitle').textContent=CH.startTitle;$('stext').textContent=CH.startText;
$('qt').textContent=CH.q;$('okt').textContent=CH.okTitle;$('oktext').textContent=CH.okHTML;
if(CH.next){const a=$('next');a.href=CH.next.href;a.textContent=CH.next.label;a.hidden=false}
$('opts').innerHTML=CH.opts.map((o,i)=>`<button data-i="${i}"><b>${'ABC'[i]}.</b> ${o.t}</button>`).join('');
$('opts').onclick=e=>{const b=e.target.closest('button');if(b)answer(+b.dataset.i)};
const cap=(t)=>{const c=$('cap');if(!t){c.classList.add('off');return}c.textContent=t;c.classList.remove('off')};
function answer(i){if(phase!=='pregunta')return;answered=i;$('qcard').hidden=true;VRUI.q=false;setPhase(CH.opts[i].ok?'bien':'mal')}
function onPhase(p){if(CH.onPhase)CH.onPhase(p);$('okcard').hidden=true;$('arrest').hidden=true;$('qcard').hidden=true;VRUI.end=null;
 if(p==='intro'){cap(CH.capIntro);snd.amb(true)}
 if(p==='pregunta'){cap('');$('qcard').hidden=false;VRUI.q=true;VRUI.dirty=1}
 if(p==='bien')cap(CH.capOk);
 if(p==='mal')cap(CH.opts[answered]&&CH.opts[answered].cap||'');
 if(p==='fin-bien'){cap('');$('okcard').hidden=false;VRUI.end='bien';VRUI.dirty=1}
 if(p==='fin-mal'){cap('');$('arrest').hidden=false;VRUI.end='mal';VRUI.dirty=1}}
function restart(){answered=null;seedFade(0);setPhase('intro')}
$('again1').onclick=restart;$('again2').onclick=restart;
$('go').onclick=()=>{$('start').hidden=true;snd.init();setPhase('intro')};
$('go2').onclick=()=>{$('start').hidden=true;snd.init();enterVR()};
let FADE=0;const seedFade=v=>{FADE=v;$('fade').style.opacity=v};

/* ---------- sonido (sintetizado) ---------- */
const snd={ctx:null,ambG:null,init(){if(this.ctx)return;try{this.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}const c=this.ctx;
  const len=c.sampleRate*3,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let b=0;for(let i=0;i<len;i++){b=b*.985+(Math.random()*2-1)*.06;d[i]=b}
  const src=c.createBufferSource();src.buffer=buf;src.loop=true;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=600;const g=c.createGain();g.gain.value=0;src.connect(lp);lp.connect(g);g.connect(c.destination);src.start();this.ambG=g},
 amb(on){if(!this.ctx)return;this.ambG.gain.setTargetAtTime(on?.35:0,this.ctx.currentTime,.8)},
 hit(f=180,dur=.35,vol=.5){if(!this.ctx)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(vol,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);
  const o2=c.createOscillator();o2.type='triangle';o2.frequency.value=f*2.76;o2.connect(g);o.connect(g);g.connect(c.destination);o.start();o2.start();o.stop(c.currentTime+dur);o2.stop(c.currentTime+dur)},
 noise(freq,vol,dur){if(!this.ctx)return;const c=this.ctx,len=c.sampleRate*dur,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);const s=c.createBufferSource();s.buffer=buf;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;const g=c.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(c.destination);s.start()},
 splash(){this.noise(900,.12,.4)},drum(){this.noise(140,.35,.18)}};

/* ---------- dibujo ---------- */
const FOG=[.82,.82,.79];
function setLit(P,V,camP){gl.useProgram(LIT.p);gl.uniformMatrix4fv(LIT.u.uP,false,P);gl.uniformMatrix4fv(LIT.u.uV,false,V);gl.uniform3fv(LIT.u.uSun,SUNV);gl.uniform3fv(LIT.u.uCam,camP);gl.uniform3fv(LIT.u.uFog,FOG);gl.uniform1f(LIT.u.uFn,120);gl.uniform1f(LIT.u.uFf,3200);gl.uniform1f(LIT.u.uFlash,0);setTint(null)}
function texDraw(P,V,camP,tex,model,k,fog){gl.useProgram(TEX.p);gl.uniformMatrix4fv(TEX.u.uP,false,P);gl.uniformMatrix4fv(TEX.u.uV,false,V);gl.uniformMatrix4fv(TEX.u.uM,false,model);gl.uniform4fv(TEX.u.uK,k||[1,1,1,1]);gl.uniform3fv(TEX.u.uCam,camP);gl.uniform3fv(TEX.u.uFog,FOG);gl.uniform1f(TEX.u.uFn,120);gl.uniform1f(TEX.u.uFf,3200);gl.uniform1f(TEX.u.uFogOn,fog?1:0);gl.uniform1i(TEX.u.uT,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex)}
// cartel que mira a la cámara (humo, etc.)
function billboard(P,V,camP,tex,x,y,z,w,h,alpha){const yaw=Math.atan2(camP[0]-x,camP[2]-z);texDraw(P,V,camP,tex,M.mul(M.mul(M.tr(x,y,z),M.ry(yaw)),M.sc(w,h,1)),[1,1,1,alpha],true);gl.bindVertexArray(QUAD.vao);gl.drawArrays(gl.TRIANGLES,0,QUAD.n)}
function drawArrest(t){const T=phase==='fin-mal'?19:PT,A=curArrest(),R=CH.R0,d=A.d,p=A.p;
 // caballo del paisano atado detrás; paisano de pie con las manos adelante; soldado que llega y pone los grilletes; otro soldado con fusil
 drawAnimal(R.H,A.horse[0],groundY(A.horse[0],A.horse[1]),A.horse[1],A.horse[2],{t,seed:1.3,graze:1});
 const hk=ease((T-11.4)/1.3);const rp={aL:lerp(0,-1.32,hk),aR:lerp(0,-1.32,hk),eL:lerp(-.25,-.15,hk),eR:lerp(-.25,-.15,hk),sL:lerp(0,-.28,hk),sR:lerp(0,-.28,hk),hx:lerp(0,.22,hk),hy:-.1};
 const ry=faceTo(d[0],d[1]),ry2=faceTo(-d[0],-d[1]),gy=groundY(A.rx,A.rz);drawRig(R.mesh,A.rx,gy,A.rz,ry,rp);
 const wk=ease((T-7)/3.6),f=lerp(4+5,4-2.25,wk),sx=A.rx+d[0]*f,sz=A.rz+d[1]*f,walking=T>7&&T<10.6,ph=T*6.2;
 const reach=ease((T-12.6)/1.2)*(1-ease((T-15.4)/.8));const sp=walking?{lL:Math.sin(ph)*.42,lR:-Math.sin(ph)*.42,aL:-Math.sin(ph)*.25,aR:Math.sin(ph)*.25,eL:-.3,eR:-.3,bob:Math.abs(Math.cos(ph))*.04}:{aL:-1.25*reach,aR:-1.25*reach,eL:-.25-.2*reach,eR:-.25-.2*reach,sL:-.25*reach,sR:-.25*reach,lean:.15*reach,hx:.3*reach};
 drawRig(MESH.fijoH,sx,groundY(sx,sz),sz,ry2,sp);
 const gf=lerp(4+7,4-.2,ease((T-8)/3.6)),gx=A.rx+d[0]*gf+p[0]*1.3,gz=A.rz+d[1]*gf+p[1]*1.3;drawRig(MESH.fijo,gx,groundY(gx,gz),gz,ry2,T>8&&T<11.6?{lL:Math.sin(ph+1)*.4,lR:-Math.sin(ph+1)*.4,eL:-.3,eR:-.3,bob:Math.abs(Math.cos(ph+1))*.04}:{eL:-.3,eR:-.3});
 const h2x=A.rx+d[0]*10+p[0]*4,h2z=A.rz+d[1]*10+p[1]*4;drawAnimal(HORSE2,h2x,groundY(h2x,h2z),h2z,faceTo(d[0],d[1]),{t,seed:4});
 if(T>=13.6){const WL=wristM(A.rx,gy,A.rz,ry,rp,-1),WR=wristM(A.rx,gy,A.rz,ry,rp,1);drawM(IRON,WL);drawM(IRON,WR);const a=[WL[12],WL[13]-.03,WL[14]],b=[WR[12],WR[13]-.03,WR[14]];
  for(let i=1;i<8;i++){const f2=i/8,q=L3(a,b,f2);q[1]-=Math.sin(f2*Math.PI)*.07;drawM(LINK,M.mul(M.tr(...q),M.ry(i%2?0:Math.PI/2)))}}}
function drawWorld(P,V,camP,t,vr){gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
 gl.depthMask(false);texDraw(P,V,camP,CH.sky,M.tr(camP[0],camP[1]-60,camP[2]),[1,1,1,1],false);gl.bindVertexArray(SKY.vao);gl.drawArrays(gl.TRIANGLES,0,SKY.n);gl.depthMask(true);
 gl.useProgram(WAT.p);gl.uniformMatrix4fv(WAT.u.uP,false,P);gl.uniformMatrix4fv(WAT.u.uV,false,V);gl.uniform3fv(WAT.u.uSun,SUNV);gl.uniform3fv(WAT.u.uCam,camP);gl.uniform3fv(WAT.u.uFog,FOG);gl.uniform3fv(WAT.u.uBase,CH.waterBase);gl.uniform1f(WAT.u.uFoam,CH.foam);gl.uniform1f(WAT.u.uT,t);gl.uniform1f(WAT.u.uFn,120);gl.uniform1f(WAT.u.uFf,3200);gl.bindVertexArray(CH.water.vao);gl.drawArrays(gl.TRIANGLES,0,CH.water.n);
 setLit(P,V,camP);RIGCAM=camP;BASE=M.id();
 CH.drawStatic(t);
 const malB=phase==='mal'&&PT>=6.5||phase==='fin-mal';
 const R=CH.R0;if(!malB)drawRider(R.mesh,R.H,R.x,R.z,R.hf,CH.riderPose(t),t,1.3);else drawArrest(t);
 CH.drawObservers(t,malB);CH.drawExtras(t);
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
function frame(){if(xrSession)return;requestAnimationFrame(frame);const t=tick();resize();gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cvv.width,cvv.height);gl.clearColor(.8,.8,.78,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 let C;
 if(phase==='bien')C=CH.camBien(PT);else if(phase==='fin-bien')C=CH.camBien(CH.okDur);
 else if(phase==='mal')C=camList(malShots(),PT);else if(phase==='fin-mal')C=camList(malShots(),19);
 else{const ti=phase==='pregunta'?99:phase==='inicio'?0:PT;C=CH.camIntro?CH.camIntro(ti):camList(CH.SH.intro,ti)}
 if(window.__CAM)C={e:__CAM.e.slice(),c:__CAM.c.slice()};
 if(phase==='inicio'||phase==='intro'||phase==='pregunta'){const d=[C.c[0]-C.e[0],C.c[1]-C.e[1],C.c[2]-C.e[2]],a=Math.atan2(d[0],-d[2])+yawO,h=Math.hypot(d[0],d[2]),pp=Math.atan2(d[1],h)+pitchO;C.c=[C.e[0]+Math.sin(a)*Math.cos(pp)*100,C.e[1]+Math.sin(pp)*100,C.e[2]-Math.cos(a)*Math.cos(pp)*100]}
 const P=M.persp(window.__CAM?(__CAM.f||.95):phase==='mal'&&PT>11?.62:.95,cvv.width/cvv.height,.05,9000),V=lookAt(C.e,C.c);drawWorld(P,V,C.e,t,false)}

/* ---------- realidad virtual ---------- */
let xrSession=null,baseRef=null,xrRef=null;
// lugar del visor: [x, z, mirar hacia x, z]; en el arresto se calcula a partir del jinete y del lugar elegido
function vrPos(spot){if(spot==='pan'){const R=CH.R0,sd=riderSide();return[R.x+sd[0]*3.2,R.z+sd[1]*3.2,R.x,R.z]}
 if(spot==='arrest'){const A=curArrest(),e=at(A,1.2,2.4,0),c=at(A,1,0,0);return[e[0],e[2],c[0],c[2]]}return CH.VR[spot]||CH.VR.main}
let vrSpot='main',vrSpotSet=null,vrCutT=0;
function xrSetRef(){const s=vrPos(vrSpot);const yaw=Math.atan2(-(s[2]-s[0]),-(s[3]-s[1]));const q=[0,Math.sin(yaw/2),0,Math.cos(yaw/2)];
 xrRef=baseRef.getOffsetReferenceSpace(new XRRigidTransform({x:s[0],y:groundY(s[0],s[1]),z:s[1]},{x:q[0],y:q[1],z:q[2],w:q[3]}).inverse);vrSpotSet=vrSpot}
const VRUI={q:false,end:null,dirty:1,tex:null,c:null,btn:[],M:null,W:1024,H:620,hov:-1};
function drawVRPanel(){const c=VRUI.c||(VRUI.c=document.createElement('canvas'));c.width=VRUI.W;c.height=VRUI.H;const g=c.getContext('2d'),W=c.width,H=c.height;VRUI.btn=[];
 const box=(bg,bd)=>{g.fillStyle=bg;g.beginPath();g.roundRect(8,8,W-16,H-16,34);g.fill();g.strokeStyle=bd;g.lineWidth=5;g.stroke()};
 const wrap=(t,x,y,w,lh,font,col)=>{g.font=font;g.fillStyle=col;let line='';const out=[];for(const wd of t.split(' ')){const tt=line?line+' '+wd:wd;if(g.measureText(tt).width>w&&line){out.push(line);line=wd}else line=tt}if(line)out.push(line);out.forEach((l,i)=>g.fillText(l,x,y+i*lh));return y+out.length*lh};
 const btn=(x,y,w,h,label,id,fill,col)=>{g.fillStyle=fill;g.beginPath();g.roundRect(x,y,w,h,18);g.fill();g.fillStyle=col;g.font='bold 32px sans-serif';g.fillText(label,x+24,y+h/2+11);VRUI.btn.push({x,y,w,h,i:id})};
 g.textBaseline='alphabetic';
 if(VRUI.q){box('rgba(24,20,17,.95)','rgba(232,196,106,.85)');let y=wrap(CH.q,44,82,W-88,46,'bold 38px Georgia,serif','#e8c46a')+14;
  CH.opts.forEach((o,i)=>{g.font='30px sans-serif';const lines=[];let line='';for(const wd of(('ABC'[i])+'. '+o.t).split(' ')){const tt=line?line+' '+wd:wd;if(g.measureText(tt).width>W-140&&line){lines.push(line);line=wd}else line=tt}lines.push(line);
   const h=lines.length*38+30;g.fillStyle=VRUI.hov===i?'rgba(232,196,106,.35)':'rgba(255,255,255,.1)';g.beginPath();g.roundRect(40,y,W-80,h,18);g.fill();g.fillStyle='#f4efe6';lines.forEach((l,k)=>g.fillText(l,64,y+44+k*38));VRUI.btn.push({x:40,y,w:W-80,h,i});y+=h+14})}
 else if(VRUI.end==='bien'){box('rgba(24,20,17,.95)','#8fd39a');let y=wrap('¡Respuesta correcta!',44,80,W-88,44,'bold 40px Georgia,serif','#8fd39a');
  y=wrap(CH.okVR,44,y+16,W-88,40,'30px sans-serif','#f4efe6');
  if(CH.next){btn(40,y+20,(W-100)/2,80,'↻ Volver a empezar','again',VRUI.hov==='again'?'rgba(232,196,106,.5)':'rgba(232,196,106,.3)','#f4efe6');btn(60+(W-100)/2,y+20,(W-100)/2,80,CH.next.label,'next',VRUI.hov==='next'?'rgba(143,211,154,.5)':'rgba(143,211,154,.3)','#f4efe6')}
  else btn(40,y+20,W-80,80,'↻ Volver a empezar','again',VRUI.hov==='again'?'rgba(232,196,106,.5)':'rgba(232,196,106,.35)','#f4efe6')}
 else if(VRUI.end==='mal'){g.fillStyle='#f4ead2';g.beginPath();g.roundRect(8,8,W-16,H-16,10);g.fill();g.strokeStyle='#7a1f1f';g.lineWidth=10;g.stroke();g.textAlign='center';
  let y=wrap('Arresto por brindar información falsa sobre el invasor',W/2,150,W-120,62,'bold 52px Georgia,serif','#7a1f1f');g.fillStyle=VRUI.hov==='again'?'rgba(122,31,31,.25)':'rgba(122,31,31,.12)';g.beginPath();g.roundRect(W/2-230,y+40,460,84,18);g.fill();g.fillStyle='#2a1a10';g.font='bold 32px sans-serif';g.fillText('↻ Volver a intentar',W/2,y+94);VRUI.btn.push({x:W/2-230,y:y+40,w:460,h:84,i:'again'});g.textAlign='left'}
 if(!VRUI.tex)VRUI.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,VRUI.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);VRUI.dirty=0}
function placeVRPanel(head,fwd){const l=Math.hypot(fwd[0],fwd[2])||1,f=[fwd[0]/l,0,fwd[2]/l],yaw=Math.atan2(-f[0],-f[2]);const w=1.15;VRUI.M=M.mul(M.mul(M.tr(head[0]+f[0]*1.4,head[1]-.12,head[2]+f[2]*1.4),M.ry(yaw)),M.sc(w,w*VRUI.H/VRUI.W,1))}
function panelHit(o,d){if(!VRUI.M)return null;const Mi=M.inv(VRUI.M);const tp=v=>[Mi[0]*v[0]+Mi[4]*v[1]+Mi[8]*v[2],Mi[1]*v[0]+Mi[5]*v[1]+Mi[9]*v[2],Mi[2]*v[0]+Mi[6]*v[1]+Mi[10]*v[2]];
 const lo=tp(o).map((v,i)=>v+Mi[12+i]),ld=tp(d);if(Math.abs(ld[2])<1e-6)return null;const t=-lo[2]/ld[2];if(t<=0)return null;const x=lo[0]+ld[0]*t,y=lo[1]+ld[1]*t;if(Math.abs(x)>.5||Math.abs(y)>.5)return null;
 const px=(x+.5)*VRUI.W,py=(.5-y)*VRUI.H;const b=VRUI.btn.find(b=>px>=b.x&&px<=b.x+b.w&&py>=b.y&&py<=b.y+b.h);return{t,b:b?b.i:null,p:[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t]}}
function vrPress(b){if(b===null||b===undefined)return;if(b==='again'){restart();return}if(b==='next'&&CH.next){if(xrSession)xrSession.end();location.href=CH.next.href;return}if(typeof b==='number')answer(b)}
const RAYM=mk(g=>{g.box(-.003,-.003,-3,.003,.003,0,'#f4efe6',1)});const DOT=mk(g=>{g.sph(0,0,0,.012,'#e8c46a',8,1,1)});
const TRG={};let lastPress=0;
async function enterVR(){if(!navigator.xr)return;try{const s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});xrSession=s;
  await gl.makeXRCompatible();s.updateRenderState({baseLayer:new XRWebGLLayer(s,gl)});try{baseRef=await s.requestReferenceSpace('local-floor')}catch(e){baseRef=await s.requestReferenceSpace('local')}xrFrame.fl=0;vrSpot='main';xrSetRef();
  s.addEventListener('end',()=>{xrSession=null;$('start').hidden=phase!=='inicio';requestAnimationFrame(frame)});
  s.addEventListener('select',ev=>{if(performance.now()-lastPress<600)return;const p=ev.frame.getPose(ev.inputSource.targetRaySpace,xrRef);if(!p)return;const m=p.transform.matrix,h=panelHit([m[12],m[13],m[14]],[-m[8],-m[9],-m[10]]);if(h){lastPress=performance.now();vrPress(h.b)}});
  if(phase==='inicio')setPhase('intro');VRUI.M=null;s.requestAnimationFrame(xrFrame)}catch(e){console.warn(e)}}
$('vrb').onclick=()=>{$('start').hidden=true;snd.init();enterVR()};
if(navigator.xr&&navigator.xr.isSessionSupported)navigator.xr.isSessionSupported('immersive-vr').then(ok=>{if(ok){$('vrb').hidden=false;$('go2').hidden=false}}).catch(()=>{});
function xrFrame(tt,fr){const s=fr.session;s.requestAnimationFrame(xrFrame);
 // los ojos siempre a 1,60 m sobre el piso de la escena, informe lo que informe la Quest
 if((xrFrame.fl||0)<12){const vb=fr.getViewerPose(baseRef);if(vb&&++xrFrame.fl===12){const y=vb.transform.position.y;if(Math.abs(y-1.6)>.05){baseRef=baseRef.getOffsetReferenceSpace(new XRRigidTransform({x:0,y:y-1.6,z:0}));xrSetRef()}}}
 const t=tick();
 // lugar del visor según la fase (cortes con fundido, sin movimientos de cámara que mareen)
 const want=phase==='mal'?(PT<6.5?'pan':'arrest'):phase==='fin-mal'?'arrest':(phase==='bien'||phase==='fin-bien')&&CH.VR.bien?'bien':'main';if(want!==vrSpotSet){vrSpot=want;xrSetRef();VRUI.M=null;vrCutT=t}
 const pose=fr.getViewerPose(xrRef);if(!pose)return;const hm=pose.transform.matrix,head=[hm[12],hm[13],hm[14]],fwd=[-hm[8],-hm[9],-hm[10]];
 const showPanel=VRUI.q||VRUI.end;if(showPanel){if(!VRUI.M)placeVRPanel(head,fwd);if(VRUI.dirty)drawVRPanel()}else VRUI.M=null;
 const rays=[];let hov=-1;for(const src of s.inputSources){if(!src.targetRaySpace)continue;const p=fr.getPose(src.targetRaySpace,xrRef);if(!p)continue;const m=p.transform.matrix,o=[m[12],m[13],m[14]],d=[-m[8],-m[9],-m[10]];
  const h=showPanel?panelHit(o,d):null;rays.push({m,h});if(h&&h.b!==null)hov=h.b;
  const gp=src.gamepad,tr=!!(gp&&gp.buttons[0]&&(gp.buttons[0].pressed||gp.buttons[0].value>.6)),k='t'+src.handedness;if(tr&&!TRG[k]&&h&&h.b!==null&&performance.now()-lastPress>600){lastPress=performance.now();vrPress(h.b)}TRG[k]=tr}
 if(hov!==VRUI.hov){VRUI.hov=hov;VRUI.dirty=1}
 const L=s.renderState.baseLayer;gl.bindFramebuffer(gl.FRAMEBUFFER,L.framebuffer);gl.clearColor(.8,.8,.78,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const cutF=Math.max(0,1-(t-vrCutT)/.7);
 const fadeV=Math.max(cutF,phase==='mal'?(PT>18.2?ease((PT-18.2)/.8)*.9:0):phase==='fin-mal'?.55:0);
 for(const v of pose.views){const vp=L.getViewport(v);gl.viewport(vp.x,vp.y,vp.width,vp.height);const P=v.projectionMatrix,V=v.transform.inverse.matrix,cp=[v.transform.position.x,v.transform.position.y,v.transform.position.z];
  drawWorld(P,V,cp,t,true);
  setLit(P,V,cp);for(const r of rays){drawM(RAYM,r.h?M.mul(r.m,M.sc(1,1,r.h.t/3)):r.m);if(r.h)drawM(DOT,M.tr(...r.h.p))}
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  if(fadeV>0){gl.disable(gl.DEPTH_TEST);texDraw(P,V,cp,T_BLACK,M.mul(M.mul(M.tr(head[0]+fwd[0]*.3,head[1]+fwd[1]*.3,head[2]+fwd[2]*.3),M.ry(Math.atan2(-fwd[0],-fwd[2]))),M.sc(3,3,1)),[1,1,1,fadeV],false);gl.bindVertexArray(QUAD.vao);gl.drawArrays(gl.TRIANGLES,0,QUAD.n);gl.enable(gl.DEPTH_TEST)}
  if(showPanel&&VRUI.M&&VRUI.tex){gl.disable(gl.DEPTH_TEST);texDraw(P,V,cp,VRUI.tex,VRUI.M,[1,1,1,1],false);gl.bindVertexArray(QUAD.vao);gl.drawArrays(gl.TRIANGLES,0,QUAD.n);gl.enable(gl.DEPTH_TEST);
   setLit(P,V,cp);for(const r of rays){if(r.h)drawM(DOT,M.tr(...r.h.p))}}
  gl.disable(gl.BLEND)}}
addEventListener('keydown',e=>{if(e.key==='Escape'&&xrSession)xrSession.end()});
requestAnimationFrame(frame);
window.__D={setPhase,get phase(){return phase},get PT(){return PT},T0:()=>T0,shift:d=>{T0-=d},answer,VRUI,CH,setAnswered:i=>{answered=i}};
