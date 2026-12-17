/* ---------- realidad virtual: lo acordado en el instructivo (como en el Fuerte y la Defensa) ----------
   · ojos siempre a 1,60 m del piso de la escena · palanca izquierda camina siempre (botón lateral: corre), palanca derecha gira en forma continua
   · paneles al costado de la vista (pregunta a la derecha, final a la izquierda, a 1,3 m y por debajo de los ojos); quedan quietos y solo
     acompañan si te alejás, te das vuelta o cambia mucho la altura · la letra se achica o el panel crece para que no haya frases cortadas
   · gatillo leído en cada cuadro sobre los botones (y el evento select como respaldo, sin repetir) · B o Y abre el menú · en grupo, cada uno a un costado */
const DVER='17/12 18:00';
let xrSession=null,baseRef=null,xrRef=null;
// lugar del visor: [x, z, mirar hacia x, z]; en el arresto se calcula a partir del personaje y del lugar elegido
function vrPos(spot){if(spot==='pan'&&CH.VR.pan)return CH.VR.pan;if(spot==='pan'){const R=CH.R0,sd=riderSide();return[R.x+sd[0]*3.2,R.z+sd[1]*3.2,R.x,R.z]}
 if(spot==='arrest'){const A=curArrest(),e=at(A,1.2,2.4,0),c=at(A,1,0,0);return[e[0],e[2],c[0],c[2]]}return CH.VR[spot]||CH.VR.main}
const SLOTOFF=[0,1.3,-1.3,2.6,-2.6];
let vrSpot='main',vrSpotSet=null,vrCutT=-9,SPOT=null,XW={x:0,z:0,cx:0,cz:0},xrYaw=0;
const spotYaw=s=>Math.atan2(-(s[2]-s[0]),-(s[3]-s[1]));
// llegar a un lugar: cada jugador del grupo queda a un costado según su lugar en la sala
function xrSpotGo(){const s=vrPos(vrSpot);SPOT=s;const f=[s[2]-s[0],s[3]-s[1]],l=Math.hypot(f[0],f[1])||1,r=[-f[1]/l,f[0]/l],sl=NET.on?SLOTOFF[(gme().slot||0)%5]:0;
 XW={x:s[0]+r[0]*sl,z:s[1]+r[1]*sl,cx:s[0],cz:s[1]};xrYaw=0;vrSpotSet=vrSpot}
function xrApply(){const yaw=spotYaw(SPOT)+xrYaw;xrRef=baseRef.getOffsetReferenceSpace(new XRRigidTransform({x:XW.x,y:groundY(XW.x,XW.z),z:XW.z},{x:0,y:Math.sin(yaw/2),z:0,w:Math.cos(yaw/2)}).inverse)}
const turnRate=(x,mx)=>{const a=Math.abs(x);if(a<.12)return 0;const k=Math.min(1,(a-.12)/.83);return Math.sign(x)*mx*k*k*(1.6-.6*k)};
// caminar: dentro de un radio alrededor del lugar, sin meterse al agua
function walkOK(x,z){const R=vrSpot==='main'||vrSpot==='bien'?(CH.walkR||10):4;if(Math.hypot(x-XW.cx,z-XW.cz)>R)return false;if(typeof WY==='number'&&groundY(x,z)<WY+.02)return false;return CH.walkOK?CH.walkOK(x,z):true}

const VRK=(()=>{
 const mkP=(W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;return{c,g:c.getContext('2d'),W,H,tex:null,M:null,B:[],hov:-1,cur:null,dirty:1,plc:null,pos:null,fol:0,on:false}};
 const QP=mkP(1024,720),EP=mkP(1024,700),CP=mkP(1000,220),TP=mkP(1000,150),HUD=mkP(840,150),MEN=mkP(1024,800);
 const PLC={q:{a:-.6,d:1.3,y:-.38,w:1.0},e:{a:.55,d:1.3,y:-.42,w:1.1},c:{a:0,d:1.6,y:-.6,w:.95}};
 let hp=[0,1.6,0],hf=[0,0,-1],head=null,open=false,capT='',tst=null,tstK=null,lastPress=0,bPrev={},TRG={},CTR=[];
 const rr=(g,r,k)=>{g.beginPath();g.roundRect?g.roundRect(r[0],r[1],r[2],r[3],k):g.rect(r[0],r[1],r[2],r[3])};
 const wrapL=(g,t,w)=>{const out=[];let l='';for(const wd of String(t).split(' ')){const x=l?l+' '+wd:wd;if(g.measureText(x).width>w&&l){out.push(l);l=wd}else l=x}if(l)out.push(l);return out};
 function btn(P,r,label,id,fn,o={}){const g=P.g,i=P.B.length,hv=P.hov===i;P.B.push({r,id,fn});g.fillStyle=o.sel?'#e8c46a':o.red?(hv?'#e0484e':'#c0353b'):o.green?(hv?'#4fae5c':'#3d8f49'):hv?'rgba(127,196,255,.38)':'rgba(255,255,255,.14)';rr(g,r,18);g.fill();if(hv){g.strokeStyle='#7fc4ff';g.lineWidth=6;g.stroke()}
  g.fillStyle=o.sel?'#1a1a1a':'#fff';let f=o.fs||34;g.font='bold '+f+'px sans-serif';while(g.measureText(label).width>r[2]-28&&f>14){f-=2;g.font='bold '+f+'px sans-serif'}g.textAlign='center';g.textBaseline='middle';g.fillText(label,r[0]+r[2]/2,r[1]+r[3]/2+2);g.textAlign='left';g.textBaseline='alphabetic'}
 const grow=(P,need,min)=>{const h=Math.max(min,Math.min(1400,Math.ceil(need)));if(P.c.height!==h){P.c.height=h;P.H=h;if(P.pos)setPM(P,P.pos)}};
 // pregunta: todo con ajuste de línea; si no entra, letra un poco más chica y, si hace falta, el panel crece
 function dQP(P){const g=P.g,pk=myPick(),grp=synced();let L;
  for(const k of[1,.9,.82]){const qf=Math.round(40*k),of=Math.round(31*k),lh=Math.round(of*1.25);g.font='bold '+qf+'px Georgia,serif';const ql=wrapL(g,CH.q,920);let y=96+qf;const qy=y;y+=(ql.length-1)*Math.round(qf*1.2)+30;g.font=of+'px sans-serif';
   const ob=CH.opts.map((o,i)=>{const ls=wrapL(g,'ABC'[i]+'. '+o.t,880);const h=Math.max(Math.round(80*k),ls.length*lh+28);const r={ls,r:[48,y,928,h]};y+=h+12;return r});let foot=y;if(grp){g.font=Math.round(26*k)+'px sans-serif';const st=wrapL(g,voteText(),920);foot+=st.length*32+16+(isGuide()||NET.S.mode==='equipo'?Math.round(86*k)+14:0);L={k,qf,of,lh,ql,qy,ob,ay:y,st}}else L={k,qf,of,lh,ql,qy,ob,ay:y,st:[]};L.need=foot+30;if(L.need<=720)break}
  grow(P,L.need,720);const W=P.W,H=P.H;g.clearRect(0,0,W,H);g.fillStyle='rgba(20,24,30,.96)';rr(g,[6,6,W-12,H-12],34);g.fill();g.strokeStyle='#e8c46a';g.lineWidth=5;g.stroke();
  g.fillStyle='#e8c46a';g.font='bold 28px sans-serif';g.fillText(grp?'PREGUNTA DEL GRUPO · MODO '+MODES[NET.S.mode].toUpperCase():'PREGUNTA',48,62);
  g.fillStyle='#fff';g.font='bold '+L.qf+'px Georgia,serif';L.ql.forEach((l,i)=>g.fillText(l,48,L.qy+i*Math.round(L.qf*1.2)));
  L.ob.forEach((b,i)=>{const sel=pk===i,hv=P.hov===P.B.length;P.B.push({r:b.r,id:i,fn:()=>choose(i)});g.fillStyle=sel?'#e8c46a':hv?'rgba(127,196,255,.38)':'rgba(255,255,255,.12)';rr(g,b.r,18);g.fill();if(hv){g.strokeStyle='#7fc4ff';g.lineWidth=6;g.stroke()}g.fillStyle=sel?'#1a1a1a':'#fff';g.font=L.of+'px sans-serif';b.ls.forEach((l,j)=>g.fillText(l,b.r[0]+22,b.r[1]+14+L.of+j*L.lh))});
  if(grp){let y=L.ay+10;g.fillStyle='rgba(244,239,230,.78)';g.font=Math.round(26*L.k)+'px sans-serif';L.st.forEach((l,i)=>g.fillText(l,48,y+26+i*32));y+=L.st.length*32+16;if(isGuide()||NET.S.mode==='equipo')btn(P,[48,y,928,Math.round(86*L.k)],forceLabel(),'ok',()=>toHost({k:'force'}),{sel:canForce(),fs:Math.round(32*L.k)})}}
 // final: correcto (verde) o arresto (papel con borde rojo); en Guiado y Equipo solo la guía vuelve a empezar
 function dEP(P){const g=P.g,ok=phase==='fin-bien',canAgain=!synced()||isGuide(),next=CH.next&&!NET.on;
  if(ok){let L;for(const k of[1,.9,.82]){g.font='bold '+Math.round(40*k)+'px Georgia,serif';const tl=wrapL(g,'¡Respuesta correcta!',920);g.font=Math.round(30*k)+'px sans-serif';const bl=wrapL(g,CH.okVR,920);L={k,tl,bl,need:80+tl.length*Math.round(48*k)+20+bl.length*Math.round(40*k)+40+90+40};if(L.need<=700)break}
   grow(P,L.need,560);const W=P.W,H=P.H;g.clearRect(0,0,W,H);g.fillStyle='rgba(24,20,17,.95)';rr(g,[6,6,W-12,H-12],34);g.fill();g.strokeStyle='#8fd39a';g.lineWidth=5;g.stroke();
   let y=80;g.fillStyle='#8fd39a';g.font='bold '+Math.round(40*L.k)+'px Georgia,serif';L.tl.forEach(l=>{g.fillText(l,48,y);y+=Math.round(48*L.k)});y+=10;g.fillStyle='#f4efe6';g.font=Math.round(30*L.k)+'px sans-serif';L.bl.forEach(l=>{g.fillText(l,48,y);y+=Math.round(40*L.k)});y+=24;
   if(canAgain&&next){btn(P,[48,y,454,90],'↻ Volver a empezar','again',restart);btn(P,[522,y,454,90],CH.next.label,'next',goNext,{green:1})}else if(canAgain)btn(P,[48,y,928,90],'↻ Volver a empezar','again',restart);else{g.fillStyle='rgba(244,239,230,.7)';g.font='28px sans-serif';g.fillText('La guía puede volver a empezar la escena.',48,y+50)}}
  else{const tt=CH.arrestTitle||'Arresto por brindar información falsa sobre el invasor',sub=CH.arrestSub||'';let L;for(const k of[1,.9,.82]){g.font='bold '+Math.round(52*k)+'px Georgia,serif';const tl=wrapL(g,tt,880);g.font='italic '+Math.round(32*k)+'px Georgia,serif';const sl=sub?wrapL(g,sub,880):[];L={k,tl,sl,need:110+tl.length*Math.round(62*k)+(sl.length?20+sl.length*Math.round(42*k):0)+50+90+40};if(L.need<=700)break}
   grow(P,L.need,560);const W=P.W,H=P.H;g.clearRect(0,0,W,H);g.fillStyle='#f4ead2';rr(g,[8,8,W-16,H-16],10);g.fill();g.strokeStyle='#7a1f1f';g.lineWidth=10;g.stroke();g.textAlign='center';
   let y=120;g.fillStyle='#7a1f1f';g.font='bold '+Math.round(52*L.k)+'px Georgia,serif';L.tl.forEach(l=>{g.fillText(l,W/2,y);y+=Math.round(62*L.k)});if(L.sl.length){y+=10;g.fillStyle='#3a2418';g.font='italic '+Math.round(32*L.k)+'px Georgia,serif';L.sl.forEach(l=>{g.fillText(l,W/2,y);y+=Math.round(42*L.k)})}g.textAlign='left';y+=24;
   if(canAgain){const i=P.B.length,hv=P.hov===i;P.B.push({r:[W/2-240,y,480,90],id:'again',fn:restart});g.fillStyle=hv?'rgba(122,31,31,.3)':'rgba(122,31,31,.12)';rr(g,[W/2-240,y,480,90],18);g.fill();if(hv){g.strokeStyle='#7fc4ff';g.lineWidth=6;g.stroke()}g.fillStyle='#2a1a10';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('↻ Volver a intentar',W/2,y+57);g.textAlign='left'}
   else{g.fillStyle='#3a2418';g.font='28px sans-serif';g.textAlign='center';g.fillText('La guía puede volver a empezar la escena.',W/2,y+50);g.textAlign='left'}}}
 function dCP(P){const g=P.g;g.font='32px sans-serif';const ls=wrapL(g,capT,900);grow(P,ls.length*42+56,100);const W=P.W,H=P.H;g.clearRect(0,0,W,H);g.fillStyle='rgba(24,20,17,.9)';rr(g,[4,4,W-8,H-8],26);g.fill();g.fillStyle='#f4efe6';g.textAlign='center';g.font='32px sans-serif';ls.forEach((l,i)=>g.fillText(l,W/2,48+i*42));g.textAlign='left'}
 function dTP(P,m,c){const g=P.g;g.font='bold 40px sans-serif';const ls=wrapL(g,m,P.W-80).slice(0,5);const h=Math.max(150,ls.length*50+50);if(P.c.height!==h){P.c.height=h;P.H=h}g.clearRect(0,0,P.W,P.H);g.fillStyle='rgba(20,24,30,.92)';rr(g,[4,4,P.W-8,P.H-8],24);g.fill();g.fillStyle=c||'#e8c46a';g.fillRect(4,22,14,P.H-44);g.fillStyle='#fff';g.font='bold 40px sans-serif';ls.forEach((l,i)=>g.fillText(l,40,52+i*50))}
 function dHUD(P){btn(P,[160,10,262,130],'☰  Menú','menu',toggle,{sel:open,fs:40});btn(P,[442,10,262,130],'✕  Salir','exit',exit,{red:1,fs:40})}
 function items(){const L=[];if(NET.on){L.push({t:'Grupo · sala '+NET.code+' · modo '+MODES[NET.S.mode]+(isGuide()?' · sos la guía':'')});if(isGuide())L.push(['guiado','equipo','libre'].map(m=>({l:MODES[m],sel:NET.S.mode===m,fn:()=>toHost({k:'mode',m})})))}
  L.push({t:CH.title+' · versión '+DVER});const r=[];if(!synced()||isGuide())r.push({l:'↻ Volver a empezar',fn:restart,close:1});r.push({l:snd.on?'Sonido: sí':'Sonido: no',fn:()=>{snd.on=!snd.on;snd.amb(snd.ambOn)}});L.push(r);return L}
 function dMEN(P){const g=P.g,W=P.W,H=P.H;g.clearRect(0,0,W,H);g.fillStyle='rgba(20,24,30,.96)';rr(g,[6,6,W-12,H-12],34);g.fill();g.strokeStyle='#e8c46a';g.lineWidth=5;g.stroke();g.fillStyle='#e8c46a';g.font='bold 48px Georgia,serif';g.fillText('Menú',48,82);btn(P,[920,24,80,80],'✕','close',close,{fs:40});
  let y=130;for(const row of items()){if(row.t){g.fillStyle='rgba(255,255,255,.7)';g.font='bold 26px sans-serif';wrapL(g,row.t.toUpperCase(),920).forEach(l=>{g.fillText(l,48,y+24);y+=34});y+=8;continue}const n=row.length,w=(928-(n-1)*20)/n;row.forEach((b,i)=>btn(P,[48+i*(w+20),y,w,92],b.l,'m'+i,()=>{b.fn();if(b.close)close()},{sel:b.sel}));y+=112}
  g.fillStyle='rgba(255,255,255,.6)';g.font='24px sans-serif';g.fillText('Gatillo: elegir · palanca izquierda: caminar · derecha: girar · B o Y: menú',48,H-162);
  btn(P,[48,H-130,452,104],'Volver a la escena','back',close);btn(P,[524,H-130,452,104],'Salir de la RV','exitm',()=>{close();exit()},{red:1})}
 const DRAW=new Map([[QP,dQP],[EP,dEP],[CP,dCP],[HUD,dHUD],[MEN,dMEN]]);
 function upd(P){if(!P.dirty)return;P.dirty=0;P.B=[];P.g.clearRect(0,0,P.W,P.H);if(DRAW.has(P))DRAW.get(P)(P);if(P.cur){const g=P.g;g.fillStyle='#fff';g.strokeStyle='#1b4f80';g.lineWidth=4;g.beginPath();g.arc(P.cur[0],P.cur[1],11,0,7);g.fill();g.stroke()}
  if(!P.tex)P.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,P.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,P.c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
 // ubicación igual que en la Defensa: según hacia dónde mirás, una vez; después queda quieto
 function sideTarget(P){const c=P.plc,l=Math.hypot(hf[0],hf[2])||1,a=Math.atan2(-hf[0]/l,-hf[2]/l)+c.a;return{x:hp[0]-Math.sin(a)*c.d,y:hp[1]+c.y,z:hp[2]-Math.cos(a)*c.d,yaw:a}}
 function setPM(P,T){P.pos=T;const w=P.plc.w;P.M=M.mul(M.mul(M.tr(T.x,T.y,T.z),M.ry(T.yaw)),M.sc(w,w*P.H/P.W,1))}
 function place(P){P.fol=0;setPM(P,sideTarget(P));P.dirty=1}
 function follow(P){if(!P.pos)return;const C=P.pos,dx=C.x-hp[0],dz=C.z-hp[2],d=Math.hypot(dx,dz)||1,fl=Math.hypot(hf[0],hf[2])||1,cs=(dx*hf[0]+dz*hf[2])/(d*fl);
  if(!P.fol&&(d>2.3||cs<Math.cos(1.0)||Math.abs(C.y-(hp[1]+P.plc.y))>.7))P.fol=1;if(!P.fol)return;
  const T=sideTarget(P);let dy=T.yaw-C.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));const k=.12;setPM(P,{x:C.x+(T.x-C.x)*k,y:C.y+(T.y-C.y)*k,z:C.z+(T.z-C.z)*k,yaw:C.yaw+dy*k});if(Math.hypot(T.x-P.pos.x,T.z-P.pos.z)<.05&&Math.abs(dy)<.03)P.fol=0}
 QP.plc=PLC.q;EP.plc=PLC.e;CP.plc=PLC.c;
 function hit(P,o,d){if(!P.M)return null;const I=M.inv(P.M),tp=(m,x,y,z,w)=>[m[0]*x+m[4]*y+m[8]*z+m[12]*w,m[1]*x+m[5]*y+m[9]*z+m[13]*w,m[2]*x+m[6]*y+m[10]*z+m[14]*w];const lo=tp(I,o[0],o[1],o[2],1),ld=tp(I,d[0],d[1],d[2],0);if(Math.abs(ld[2])<1e-6)return null;const t=-lo[2]/ld[2];if(t<=0)return null;const lx=lo[0]+ld[0]*t,ly=lo[1]+ld[1]*t;if(Math.abs(lx)>.5||Math.abs(ly)>.5)return null;
  const px=(lx+.5)*P.W,py=(.5-ly)*P.H;let b=-1;P.B.forEach((B,i)=>{const r=B.r;if(px>r[0]&&px<r[0]+r[2]&&py>r[1]&&py<r[1]+r[3])b=i});return{b,px,py,t:Math.hypot(ld[0]*t*(P.plc?P.plc.w:1),ld[1]*t,ld[2]*t)&&t*Math.hypot(...[d[0],d[1],d[2]])}}
 const order=()=>[HUD,...(open?[MEN]:[]),...[QP,EP].filter(P=>P.on)];
 function exit(){try{xrSession&&xrSession.end()}catch(e){}}
 function openM(){const f=[hf[0],0,hf[2]],l=Math.hypot(f[0],f[2])||1,a=Math.atan2(-f[0]/l,-f[2]/l);MEN.M=M.mul(M.mul(M.tr(hp[0]-Math.sin(a)*1.05,hp[1]-.12,hp[2]-Math.cos(a)*1.05),M.ry(a)),M.sc(.96,.96*MEN.H/MEN.W,1));open=true;MEN.dirty=1;HUD.dirty=1}
 function close(){open=false;HUD.dirty=1}
 function toggle(){open?close():openM()}
 function press(o,d){for(const P of order()){const h=hit(P,o,d);if(!h)continue;if(h.b>=0){const B=P.B[h.b];if(B){lastPress=performance.now();B.fn();P.dirty=1;HUD.dirty=1}}return true}if(open){close();return true}return false}
 // en cada cuadro: cabeza, rayos, botones resaltados y el gatillo (flanco de subida)
 function frame(s,fr,pose){const m=pose.transform.matrix;head=new Float32Array(m);hp=[m[12],m[13],m[14]];hf=[-m[8],-m[9],-m[10]];
  HUD.M=M.mul(head,M.mul(M.mul(M.tr(.17,.19,-.72),M.ry(-.3)),M.sc(.375,.067,1)));
  QP.on=phase==='pregunta';EP.on=phase==='fin-bien'||phase==='fin-mal';CP.on=!!capT&&!QP.on&&!EP.on;
  for(const P of[QP,EP,CP]){if(P.on){if(!P.M)place(P);else follow(P)}else{P.M=null;P.pos=null}}
  CTR=[];const hv=new Map();for(const src of s.inputSources){const gp=src.gamepad;if(gp){const k=src.handedness,bp=!!(gp.buttons[5]&&gp.buttons[5].pressed);if(bp&&!bPrev[k])toggle();bPrev[k]=bp}
   if(!src.targetRaySpace)continue;const p=fr.getPose(src.targetRaySpace,xrRef);if(!p)continue;const q=p.transform.matrix,o=[q[12],q[13],q[14]],d=[-q[8],-q[9],-q[10]];const cr={m:new Float32Array(q),len:3,hit:null};CTR.push(cr);
   for(const P of order()){const h=hit(P,o,d);if(!h)continue;cr.len=h.t;cr.hit=[o[0]+d[0]*h.t,o[1]+d[1]*h.t,o[2]+d[2]*h.t];if(!hv.has(P)||src.handedness==='right')hv.set(P,{b:h.b,c:[h.px,h.py]});break}
   const tr=!!(gp&&gp.buttons[0]&&(gp.buttons[0].pressed||gp.buttons[0].value>.6)),k='t'+src.handedness;if(tr&&!TRG[k]&&performance.now()-lastPress>600)press(o,d);TRG[k]=tr}
  for(const P of[HUD,MEN,QP,EP]){const h=hv.get(P)||{b:-1,c:null},near=(a,b)=>(!a&&!b)||(a&&b&&Math.hypot(a[0]-b[0],a[1]-b[1])<4);if(h.b!==P.hov||!near(h.c,P.cur)){P.hov=h.b;P.cur=h.c;P.dirty=1}}
  upd(HUD);if(open)upd(MEN);for(const P of[QP,EP,CP])if(P.on)upd(P)}
 function select(ev){if(performance.now()-lastPress<600)return;const p=ev.frame.getPose(ev.inputSource.targetRaySpace,xrRef);if(!p)return;const q=p.transform.matrix;press([q[12],q[13],q[14]],[-q[8],-q[9],-q[10]])}
 function quad(P,V,cp,tex,Mx){texDraw(P,V,cp,tex,Mx,[1,1,1,1],false);gl.bindVertexArray(QUAD.vao);gl.drawArrays(gl.TRIANGLES,0,QUAD.n)}
 function draw(Pm,Vm,cp){if(!head)return;gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  {const n=performance.now();if(tst&&n-tst.t<4500){if(tstK!==tst){tstK=tst;dTP(TP,tst.m,tst.c);if(!TP.tex)TP.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TP.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,TP.c);gl.generateMipmap(gl.TEXTURE_2D)}TP.M=M.mul(head,M.mul(M.tr(0,-.24,-.85),M.sc(.56,.56*TP.H/TP.W,1)))}else TP.M=null}
  for(const P of[CP,QP,EP,...(open?[MEN]:[]),HUD,TP])if(P.M&&P.tex&&(P===HUD||P===TP||P===MEN||P.on))quad(Pm,Vm,cp,P.tex,P.M);
  setLit(Pm,Vm,cp);for(const c of CTR){drawM(RAYM,M.mul(c.m,M.sc(1,1,c.len/3)));if(c.hit)drawM(DOT,M.tr(...c.hit))}
  gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST)}
 function refresh(){for(const P of[QP,EP,CP,TP,HUD,MEN]){P.dirty=1;P.tex=null}tstK=null;bPrev={};TRG={}}
 function reset(){for(const P of[QP,EP,CP]){P.M=null;P.pos=null}open=false;head=null}
 // punto del mundo donde está un botón (para las pruebas)
 function btnWorld(id){for(const P of order()){const B=P.B.find(b=>b.id===id);if(!B||!P.M)continue;const x=(B.r[0]+B.r[2]/2)/P.W-.5,y=.5-(B.r[1]+B.r[3]/2)/P.H,m=P.M;return[m[0]*x+m[4]*y+m[12],m[1]*x+m[5]*y+m[13],m[2]*x+m[6]*y+m[14]]}return null}
 return{frame,draw,select,refresh,reset,btnWorld,replace:()=>{for(const P of[QP,EP,CP]){P.M=null;P.pos=null}},
  phase:p=>{for(const P of[QP,EP,CP]){P.dirty=1;if(p!==phase)P.M=null}},caption:t=>{capT=t;CP.dirty=1;CP.M=null},toast:(m,c)=>{tst={m,c,t:performance.now()}},dirty:()=>{QP.dirty=1;EP.dirty=1;MEN.dirty=1;HUD.dirty=1},
  get QP(){return QP},get EP(){return EP},get CP(){return CP},get open(){return open}}})();
function goNext(){if(!CH.next)return;if(xrSession)xrSession.end();location.href=CH.next.href}
const RAYM=mk(g=>{g.box(-.003,-.003,-3,.003,.003,0,'#f4efe6',1)});const DOT=mk(g=>{g.sph(0,0,0,.012,'#e8c46a',8,1,1)});

async function enterVR(){if(!navigator.xr)return;try{const s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});xrSession=s;
  await gl.makeXRCompatible();s.updateRenderState({baseLayer:new XRWebGLLayer(s,gl)});try{baseRef=await s.requestReferenceSpace('local-floor')}catch(e){baseRef=await s.requestReferenceSpace('local')}xrFrame.fl=0;xrFrame.lt=0;vrSpot='main';xrSpotGo();xrApply();VRK.reset();
  s.addEventListener('end',()=>{xrSession=null;MYPOSE=null;VRK.reset();$('start').hidden=phase!=='inicio'||(NET.on&&NET.joined);requestAnimationFrame(frame)});
  s.addEventListener('select',ev=>VRK.select(ev));
  s.addEventListener('visibilitychange',()=>{if(s.visibilityState==='visible')VRK.refresh()});s.addEventListener('inputsourceschange',()=>VRK.refresh());
  if(phase==='inicio'&&!(synced()&&!isGuide())){if(NET.on&&NET.host)NET.S.seq++;setPhase('intro')}s.requestAnimationFrame(xrFrame)}catch(e){console.warn(e)}}
$('vrb').onclick=()=>{$('start').hidden=true;snd.init();enterVR()};
if(navigator.xr&&navigator.xr.isSessionSupported)navigator.xr.isSessionSupported('immersive-vr').then(ok=>{if(ok){$('vrb').hidden=false;$('go2').hidden=false}}).catch(()=>{});
function xrFrame(tt,fr){const s=fr.session;s.requestAnimationFrame(xrFrame);const dt=Math.min(.05,Math.max(0,(tt-(xrFrame.lt||tt))/1000));xrFrame.lt=tt;
 // los ojos siempre a 1,60 m sobre el piso de la escena, informe lo que informe la Quest (se mide a los 12 cuadros)
 if((xrFrame.fl||0)<12){const vb=fr.getViewerPose(baseRef);if(vb&&++xrFrame.fl===12){const y=vb.transform.position.y;if(Math.abs(y-1.6)>.05)baseRef=baseRef.getOffsetReferenceSpace(new XRRigidTransform({x:0,y:y-1.6,z:0}))}}
 const t=tick();
 // lugar según la fase: cortes con fundido (sin movimientos de cámara que mareen)
 const want=phase==='mal'?(PT<6.5?'pan':'arrest'):phase==='fin-mal'?'arrest':(phase==='bien'||phase==='fin-bien')&&CH.VR.bien?'bien':'main';if(want!==vrSpotSet){vrSpot=want;xrSpotGo();VRK.replace();vrCutT=t}
 // palanca izquierda: caminar hacia donde se mira (siempre, en cualquier modo); botón lateral: correr; palanca derecha: girar en forma continua
 {let mx=0,my=0,run=false;for(const src of s.inputSources){const gp=src.gamepad;if(!gp||gp.axes.length<4)continue;if(gp.buttons[1]&&gp.buttons[1].pressed)run=true;if(src.handedness==='right')xrYaw-=turnRate(gp.axes[2],1.9)*dt;else if(src.handedness==='left'){mx=gp.axes[2];my=gp.axes[3]}}
  xrApply();if(Math.hypot(mx,my)>.15){const vp=fr.getViewerPose(xrRef);if(vp){const m=vp.transform.matrix;let fx=-m[8],fz=-m[10];const fl=Math.hypot(fx,fz)||1;fx/=fl;fz/=fl;const rx=-fz,rz=fx,sp=(run?5.2:2.2)*dt*Math.min(1,Math.hypot(mx,my));
   const nx=XW.x+(fx*-my+rx*mx)*sp,nz=XW.z+(fz*-my+rz*mx)*sp;if(walkOK(nx,nz)){XW.x=nx;XW.z=nz}else if(walkOK(nx,XW.z))XW.x=nx;else if(walkOK(XW.x,nz))XW.z=nz;xrApply()}}}
 const pose=fr.getViewerPose(xrRef);if(!pose)return;{const m=pose.transform.matrix;MYPOSE=[m[12],m[13],m[14],Math.atan2(m[8],m[10])]}grpPoseTick();
 VRK.frame(s,fr,pose);const hm=pose.transform.matrix,head=[hm[12],hm[13],hm[14]],fwd=[-hm[8],-hm[9],-hm[10]];
 const L=s.renderState.baseLayer;gl.bindFramebuffer(gl.FRAMEBUFFER,L.framebuffer);gl.clearColor(.8,.8,.78,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const cutF=Math.max(0,1-(t-vrCutT)/.7),fadeV=Math.max(cutF,phase==='mal'?(PT>18.2?ease((PT-18.2)/.8)*.9:0):phase==='fin-mal'?.55:0);
 for(const v of pose.views){const vp=L.getViewport(v);gl.viewport(vp.x,vp.y,vp.width,vp.height);const P=v.projectionMatrix,V=v.transform.inverse.matrix,cp=[v.transform.position.x,v.transform.position.y,v.transform.position.z];
  drawWorld(P,V,cp,t,true);
  if(fadeV>0){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);texDraw(P,V,cp,T_BLACK,M.mul(M.mul(M.tr(head[0]+fwd[0]*.3,head[1]+fwd[1]*.3,head[2]+fwd[2]*.3),M.ry(Math.atan2(-fwd[0],-fwd[2]))),M.sc(3,3,1)),[1,1,1,fadeV],false);gl.bindVertexArray(QUAD.vao);gl.drawArrays(gl.TRIANGLES,0,QUAD.n);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND)}
  VRK.draw(P,V,cp)}}
addEventListener('keydown',e=>{if(e.key==='Escape'&&xrSession)xrSession.end()});
requestAnimationFrame(frame);
window.__D={setPhase,get phase(){return phase},get PT(){return PT},T0:()=>T0,shift:d=>{T0-=d;if(CH._t0)CH._t0-=d},answer,choose,VRK,CH,get NET(){return NET},get XW(){return XW},setAnswered:i=>{answered=i}};
