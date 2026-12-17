/* ===== Capítulo 3: el virrey Sobremonte deja el Fuerte · fines de junio de 1806 =====
   Versión de la clase (mapa de las expediciones): el virrey deja la ciudad con los caudales reales y se dirige a Córdoba por el Camino Real,
   pasando por Luján; los británicos alcanzan el tesoro en Luján y lo envían a Londres. El Fuerte y la plaza son los de la escena del Fuerte.
   Coordenadas de plano del Fuerte: x = este, y = norte; en WebGL [x, z, -y] (P3). Las figuras y los carros miran hacia -z de su malla: giro YAW(rumbo). */
MATON=0;
/*FWORLD*/
MATON=1;
/*FPEOPLE*/
const WY=-80;// sin agua cerca de la plaza
function groundY(x,z){return groundZ(x,-z)}
const PL=(x,y,h=0)=>P3(x,y,h);
// recorrido del cortejo (plano): del patio del Fuerte, por el puente levadizo, cruza la plaza y sale por una calle hacia el oeste
const PATH=[[24,65],[1,65],[-36,65],[-70,65],[-110,58],[-124,40],[-124,0],[-124,-120]];
const PLEN=[];{let s=0;for(let i=0;i<PATH.length-1;i++){PLEN.push(s);s+=Math.hypot(PATH[i+1][0]-PATH[i][0],PATH[i+1][1]-PATH[i][1])}PLEN.push(s)}
const GATE_S=23;// distancia del portón desde el comienzo del recorrido
function pathAt(s){if(s<=0){const a=PATH[0],b=PATH[1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),th=Math.atan2(b[1]-a[1],b[0]-a[0]);return[a[0]+(b[0]-a[0])/l*s,a[1]+(b[1]-a[1])/l*s,th]}
 for(let i=0;i<PATH.length-1;i++){const L=PLEN[i+1]-PLEN[i];if(s<=PLEN[i+1]||i===PATH.length-2){const a=PATH[i],b=PATH[i+1],f=(s-PLEN[i])/L;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])]}}}
// con el rumbo suavizado en las esquinas
function pathAtS(s){const a=pathAt(s-2),b=pathAt(s+2),p=pathAt(s);return[p[0],p[1],Math.atan2(b[1]-a[1],b[0]-a[0])]}
const side=(p,l)=>[p[0]-Math.sin(p[2])*l,p[1]+Math.cos(p[2])*l,p[2]];// desplazamiento lateral (izquierda positiva)

/* ---------- el carruaje del virrey (berlina) y las carretas del tesoro ---------- */
const COACH=mk(g=>{const body='#1f2c24',trim='#c9a646',wd='#3b2a1c';
 g.box(-.8,1.05,-1.25,.8,2.25,1.15,body);g.box(-.86,2.25,-1.32,.86,2.36,1.22,trim);g.box(-.82,2.36,-1.2,.82,2.5,1.1,'#18201b');
 for(const sd of[-1,1]){g.box(sd*.81-.01,1.55,-.85,sd*.81+.01,2.05,-.05,'#0e1210');g.box(sd*.81-.01,1.55,.15,sd*.81+.01,2.05,.85,'#0e1210');g.box(sd*.815-.01,1.1,-.02,sd*.815+.01,2.2,.12,trim);
  g.ell(sd*.82,1.5,.05,.02,.14,.14,trim,6,4)}
 g.box(-.8,1.0,-1.26,.8,1.06,1.16,trim);
 // pescante del cochero y caja de atrás
 g.box(-.7,1.55,-2.05,.7,1.65,-1.3,wd);g.box(-.7,1.0,-2.1,.7,1.55,-1.9,wd);g.box(-.6,1.05,1.15,.6,1.5,1.65,wd);
 // ejes, varas y ruedas (las de atrás más grandes)
 g.box(-.06,.55,-3.6,.06,.68,1.6,wd);g.box(-1.05,.5,-1.6,1.05,.6,-1.48,wd);g.box(-1.05,.6,.95,1.05,.7,1.07,wd);
 for(const sd of[-1,1]){for(const[z,r]of[[-1.55,.55],[1.0,.68]]){g.cyl(sd*.98,r,z,r,.07,'#6a4a2a',16,undefined,'x');g.cyl(sd*1.0,r,z,r*.18,.12,'#2a2a2a',8,undefined,'x');for(let i=0;i<6;i++){const a=i/6*Math.PI;g.rod([sd*1.02,r+Math.cos(a)*r*.92,z+Math.sin(a)*r*.92],[sd*1.02,r-Math.cos(a)*r*.92,z-Math.sin(a)*r*.92],.02,'#5a3d26',4)}}}
 g.box(-.18,1.06,-.02,.18,1.1,.02,trim)});
const CHEST=(g,x,y,z,w,d,h,col)=>{g.box(x-w/2,y,z-d/2,x+w/2,y+h,z+d/2,col);for(const f of[-.35,.35])g.box(x-w/2-.01,y,z+f*d-.03,x+w/2+.01,y+h+.01,z+f*d+.03,'#3a3a3a');g.box(x-.06,y+h*.55,z-d/2-.02,x+.06,y+h*.8,z-d/2,'#c9a646')};
const TCART=mk(g=>{const wd='#7a5a38';g.box(-.85,1.05,-1.6,.85,1.18,1.6,wd);for(const sd of[-1,1]){g.box(sd*.85-.05,1.18,-1.6,sd*.85+.05,1.6,1.6,wd);g.cyl(sd*1.0,1.05,0,1.05,.12,'#6b4a2c',18,undefined,'x');g.cyl(sd*1.02,1.05,0,.16,.2,'#3a2a1e',8,undefined,'x');
  for(let i=0;i<8;i++){const a=i/8*Math.PI;g.rod([sd*1.05,1.05+Math.cos(a)*1.0,Math.sin(a)*1.0],[sd*1.05,1.05-Math.cos(a)*1.0,-Math.sin(a)*1.0],.03,'#5a3d26',4)}}
 g.box(-.08,.9,-4.4,.08,1.0,-1.5,wd);g.box(-1.1,1.0,-.06,1.1,1.1,.06,'#5a3d26');
 CHEST(g,-.4,1.18,-.9,.65,.5,.45,'#5a3a22');CHEST(g,.38,1.18,-.85,.6,.5,.42,'#4a2e1a');CHEST(g,-.35,1.18,.1,.62,.55,.5,'#5e3c24');CHEST(g,.4,1.18,.2,.6,.5,.44,'#4e321e');CHEST(g,0,1.63,-.4,.62,.5,.4,'#563620');CHEST(g,0,1.18,1.05,.7,.5,.4,'#4a2e1a');
 g.box(-.9,1.6,.9,.9,1.66,1.6,'#d9cdb0')});
const OXEN=animal({kind:'ox',col:'#6e4a30'}),OXEN2=animal({kind:'ox',col:'#8a6a48'});
const HCOL=['#3a2a20','#2a2420','#5a3a24','#6b4a2e','#8a6a48','#c9b48a'];const HM={};const hmesh=(c,saddle)=>HM[c+saddle]||(HM[c+saddle]=animal({kind:'horse',col:c,saddle:saddle||null,bridle:1,mane:hex(c,-.35)}));
MESH.drag=rig({buttons:'#d4b24c',must:1,skin:'#e8c19b',hair:'#3a2a1e',torso:'#c9a646',torsoF:y=>y>1.388?'#1f3f8f':'#c9a646',thigh:'#ece7db',shin:'#1b1b1b',sleeve:'#c9a646',cuff:'#1f3f8f',hat:'bicorne',sword:1,tails:1,lapel:'#1f3f8f'});// dragón de escolta
MESH.vir=rig({buttons:'#d4b24c',skin:'#efc9a4',hair:'#d8d4cc',torso:'#2b3f73',torsoF:y=>y>1.388?'#b3242a':'#2b3f73',thigh:'#ece7db',shin:'#ece7db',sleeve:'#2b3f73',cuff:'#b3242a',hat:'bicorne',epaul:1,lapel:'#b3242a',sword:1});
MESH.vec=rig({buttons:'#3a3a3a',skin:'#d9a983',hair:'#3a2a1e',must:1,torso:'#efe9dc',torsoF:(y,a)=>y<.97?'#3a3a44':(Math.abs(Math.sin(a))>.35&&y<1.38)?'#5a3a2a':'#efe9dc',thigh:'#3a3a44',shoe:'#2a2420',sleeve:'#efe9dc',hat:'round'});// vecino armado, de civil
// su cinturón con el sable a la izquierda y la pistola adelante (la figura mira hacia -z de su malla; su izquierda es -x)
const VECARMS=mk(g=>{g.lathe(0,.95,0,[[0,.19,.135],[.07,.19,.135]],'#4a3020',14,[0,0]);g.box(-.04,.95,-.142,.04,1.02,-.13,'#c9a646');
 g.rod([-.2,.98,.02],[-.3,.36,.36],.022,'#2a1d14',6);g.rod([-.3,.36,.36],[-.31,.3,.39],.024,'#b8a070',6);g.rod([-.2,.98,.02],[-.19,1.0,-.03],.026,'#b8a070',6);
 g.rod([-.19,1.0,-.03],[-.16,1.13,-.12],.018,'#3a2a1e',5);g.lathe(-.19,1.0,-.04,[[0,.045,.045],[.012,.045,.045]],'#b8a070',10,[1,1]);g.rod([-.16,1.13,-.12],[-.18,.99,-.17],.007,'#b8a070',4);
 g.rod([.08,1.0,-.165],[.1,.8,-.15],.018,'#5a5a5e',6);g.rod([.08,1.0,-.165],[.05,1.13,-.24],.03,'#5a3d26',6);g.ell(.045,1.15,-.25,.034,.028,.034,'#5a3d26',6,4);g.box(.06,.97,-.2,.1,1.0,-.165,'#b8a070');g.rod([.08,.99,-.19],[.1,.96,-.22],.006,'#5a5a5e',4)});
MESH.vend=rig({skin:'#5a3826',hair:'#120c09',torso:'#f1ece2',sleeve:'#f1ece2',skirt:'#9a3a2a',hat:'scarf',scarf:'#e0a030',manton:'#3e5a74'});

/* ---------- el cortejo: [tipo, distancia detrás de la cabeza, datos] ---------- */
const COR=[['ride',0,{m:'drag',h:'#3a2a20',l:1.1}],['ride',0,{m:'drag',h:'#2a2420',l:-1.1}],['ride',-5,{m:'drag',h:'#5a3a24',l:1.1}],['ride',-5,{m:'drag',h:'#3a2a20',l:-1.1}],
 ['coach',-14,{}],['ride',-20,{m:'ofi',h:'#6b4a2e',l:1.5}],['ride',-20,{m:'drag',h:'#2a2420',l:-1.5}],
 ['foot',-25,{m:'fijo',l:.9}],['foot',-25,{m:'fijo2',l:-.9}],['foot',-27,{m:'fijo2',l:.9}],['foot',-27,{m:'fijo',l:-.9}],
 ['serv',-31,{m:'afm',l:1.2,load:'chest'}],['serv',-32,{m:'afv',l:-1.1,load:'basket'}],['serv',-34,{m:'afm',l:-1.2,load:'bundle'}],['lead',-35,{m:'nin',l:1.4,h:'#8a6a48'}],
 ['cart',-43,{o:OXEN}],['foot',-48,{m:'fijo',l:1.6}],['cart',-54,{o:OXEN2}],['serv',-58,{m:'afm',l:1.5,load:'goad'}],['cart',-65,{o:OXEN}],
 ['foot',-70,{m:'fijo2',l:.9}],['foot',-70,{m:'fijo',l:-.9}],['ride',-75,{m:'drag',h:'#5a3a24',l:0}]];
const CSPEED=2.1;
const corHead=t=>GATE_S+4+t*CSPEED;// la cabeza sale por el portón a los pocos segundos
const LOADS={chest:mk(g=>CHEST(g,0,0,0,.6,.42,.38,'#5a3a22')),bundle:mk(g=>{g.ell(0,.18,0,.3,.2,.22,'#d9cdb0',8,5);g.rod([-.25,.2,0],[.25,.2,0],.03,'#7a5a38',4)})};
function drawCortege(t){const H=corHead(t);
 for(const[ty,off,o]of COR){const s=H+off;if(s<-2||s>PLEN[PLEN.length-1]-2)continue;const p0=pathAtS(s),p=side(p0,o.l||0),yw=YAW(p0[2]),ph=s*1.6;
  if(ty==='ride'||ty==='lead'){const hm=hmesh(o.h,ty==='ride'?'#5a3d26':null);drawAnimal(hm,...PL(p[0],p[1]),yw,{t,seed:off,walk:1,ph});
   if(ty==='ride')drawRig(MESH[o.m],...PL(p[0],p[1],.78),yw,{...RIDERP,bob:Math.abs(Math.sin(ph))*.04,hy:Math.sin(t*.4+off)*.3,id:'c'+off+o.l});
   else{const q=side(pathAtS(s+2.2),(o.l||0)-.6);drawRig(MESH[o.m],...PL(q[0],q[1]),yw,{...walkPose(s*2.6,.3),aR:-.9,eR:.4,id:'ld'+off})}}
  else if(ty==='coach'){const W=M.mul(M.tr(...PL(p[0],p[1])),M.ry(yw));drawM(COACH,M.mul(W,M.tr(0,Math.sin(ph*2)*.015,0)));
   drawRig(MESH.civ,...M.tp(W,0,1.65,-1.7).slice(0,3),yw,{lL:1.5,kL:1.4,lR:1.5,kR:1.4,bob:-.45,aL:-.7,eL:1.1,aR:-.8,eR:1.0,lean:.1,id:'coch'});
   drawRig(MESH.vir,...M.tp(W,.3,1.0,.3).slice(0,3),yw+Math.PI/2*.9,{lL:1.5,kL:1.4,lR:1.5,kR:1.4,bob:-.44,aL:-.3,eL:1.1,aR:-.3,eR:1.1,hy:Math.sin(t*.5)*.4,id:'vir'});
   for(const[dz,dl]of[[-4.2,.65],[-4.2,-.65],[-6.9,.65],[-6.9,-.65]]){const q=side(pathAtS(s-dz),dl);drawAnimal(hmesh(dl>0?'#2a2420':'#3a2a20','#1f2c24'),...PL(q[0],q[1]),YAW(pathAtS(s-dz)[2]),{t,seed:dz+dl,walk:1,ph:ph+dl})}}
  else if(ty==='cart'){const W=M.mul(M.tr(...PL(p[0],p[1])),M.ry(yw));drawM(TCART,W);for(const dl of[.62,-.62]){const q=side(pathAtS(s+5.4),dl);drawAnimal(o.o,...PL(q[0],q[1]),YAW(pathAtS(s+5.4)[2]),{t,seed:off+dl,walk:1,ph:ph*.8+dl})}}
  else if(ty==='foot')drawRig(MESH[o.m],...PL(p[0],p[1]),yw,{...walkPose(s*2.4,.32),aR:0,eR:.3,hy:Math.sin(t*.3+off)*.2,id:'f'+off+o.l});
  else if(ty==='serv'){const ld=o.load,pose={...walkPose(s*2.6,.3),hy:Math.sin(t*.4+off)*.25,id:'s'+off};if(ld==='chest'||ld==='bundle'||ld==='basket'){pose.aL=-2.75;pose.eL=.55;pose.aR=-2.75;pose.eR=.55;pose.hy=0}if(ld==='goad'){pose.aR=-1.1;pose.eR=.3}
   drawRig(MESH[o.m],...PL(p[0],p[1]),yw,pose);const top=M.mul(M.tr(...PL(p[0],p[1],1.78)),M.ry(yw));if(ld==='chest'||ld==='bundle')drawM(LOADS[ld],top);if(ld==='basket')drawM(BASKET,top);if(ld==='goad')drawM(REIN,M.mul(M.mul(M.tr(...PL(p[0],p[1],1.0)),M.ry(yw)),M.mul(M.rx(-1.1),M.sc(1,1,2.6))))}}}

/* ---------- la plaza: la gente de la escena del Fuerte, menos la que quedaría en el camino del cortejo ---------- */
function nearPath(x,y,r){for(let i=0;i<PATH.length-1;i++){const a=PATH[i],b=PATH[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L));if(Math.hypot(x-a[0]-dx*u,y-a[1]-dy*u)<r)return true}return false}
const VX=-58,VY=74;// la vendedora, en plano
const STILL2=STILL.filter(e=>!nearPath(e[1],e[2],4.5)&&Math.hypot(e[1]-VX,e[2]-VY)>10&&Math.hypot(e[1]-(VX-10),e[2]-(VY+6))>9);
const WALK2=WALK.filter(([k,p])=>{for(let f=0;f<=1;f+=.05){const x=p[0][0]+(p[1][0]-p[0][0])*f,y=p[0][1]+(p[1][1]-p[0][1])*f;if(nearPath(x,y,3.5)||Math.hypot(x-VX,y-VY)<6)return false}return true});
const MOVERS2=MOVERS.filter(m=>m[2]!==LOOP_B);
const ANIM2=ANIM.filter(a=>!nearPath(a.x,a.y,6.5));
function drawPlaza(t){for(const c of CANNONS)drawM(CANON,M.mul(M.tr(...P3(c.x,c.y,c.z)),M.ry(YAW(c.dir))));
 for(const a of ANIM2)drawAnimal(AMESH[a.k],...P3(a.x,a.y,0),YAW(a.th),{t,seed:a.seed,graze:a.graze});
 for(const e of STILL2){const[k,x,y,z,th,p]=e;const q=idlePose(t,x*1.7+y);let px=x,py=y,pt=th,pose;if(p.act){const r=ACT[p.act](t,x*.71+y*.37,e);pose={...q,...r.p};if(r.x!==undefined){px=r.x;py=r.y;pt=r.th}}else pose={...q,...p,hy:q.hy};drawRig(MESH[k],...P3(px,py,z),YAW(pt),{...pose,sc:p.sc,id:e});if(p.carry)drawM(BASKET,M.tr(...P3(px,py,z+1.78*(p.sc||1))))}
 for(const[ty,k,path,v,off,o]of MOVERS2){const d=t*v+off;const[x,y,th]=loopAt(path,d,o.pong);
  if(ty==='ride'){const hk='rh'+o.horse;AMESH[hk]=AMESH[hk]||animal({kind:'horse',col:o.horse,saddle:'#5a3d26',bridle:1,mane:hex(o.horse,-.35)});const W0=M.mul(M.tr(...P3(x,y,0)),M.ry(YAW(th)));
   drawAnimal(AMESH[hk],...P3(x,y,0),YAW(th),{t,seed:off,walk:1,ph:d*2.2});if(o.prop==='milk')drawM(MILK,W0);if(o.prop==='bread')drawM(BREAD,W0);
   drawRig(MESH[k],...P3(x,y,.78),YAW(th),{...RIDERP,sc:o.sc,bob:Math.abs(Math.sin(d*2.2))*.04,hy:Math.sin(t*.4+off)*.4,id:'r'+off})}
  else if(ty==='walk'){drawRig(MESH[k],...P3(x,y,0),YAW(th),{...walkPose(d*2.6,.3),...(o.carpet?{aL:-.25,eL:1.5,sL:.2}:{}),hy:Math.sin(t*.4+off)*.25,id:'w'+off});if(o.carpet)drawM(CARPET,M.mul(M.mul(M.tr(...P3(x,y,0)),M.ry(YAW(th))),M.tr(-.3,1.02,0)))}
  else{const ok='oxw';AMESH[ok]=AMESH[ok]||animal({kind:'ox',col:'#6e4a30'});const f=loopAt(path,d+3.1,o.pong),b=loopAt(path,d-1.2,o.pong);
   drawAnimal(AMESH[ok],...P3(f[0],f[1],0),YAW(th),{t,seed:off,walk:1,ph:d*2});drawM(CART,M.mul(M.tr(...P3(x,y,0)),M.ry(YAW(th))));
   drawRig(MESH[k],...P3(b[0]+Math.sin(th)*1.3,b[1]-Math.cos(th)*1.3,0),YAW(th),{...walkPose(d*2.6,.3),aR:-1.1,eR:.3,id:'ag'})}}
 for(const[k,path,v,wo]of WALK2){const a=path[0],b=path[1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let s=(t*v+L*.37*k.length)%(2*L);let dir=1;if(s>L){s=2*L-s;dir=-1}const f=s/L;const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;let th=Math.atan2(b[1]-a[1],b[0]-a[0]);if(dir<0)th+=Math.PI;
  const ph=t*v*4.2;const cr=wo&&wo.carry;drawRig(MESH[k],...P3(x,y,a[2]),YAW(th),{...walkPose(ph,.36),...(cr?{aL:-2.75,eL:.55,aR:-2.75,eR:.55}:{}),hy:cr?0:Math.sin(t*.4+v*3)*.3});if(cr)drawM(BASKET,M.tr(...P3(x,y,a[2]+1.78)))}}

/* ---------- la vendedora y, si acierta, el soldado que la escucha ---------- */
const GTH=Math.atan2(65-VY,0-VX);// rumbo de la vendedora hacia el portón
const SX0=-40,SY0=80;// de dónde viene el soldado
const SOLD=t=>{const k=ease((t-4.5)/5),tx=VX+Math.cos(GTH+.5)*1.25,ty=VY+Math.sin(GTH+.5)*1.25;return{x:lerp(SX0,tx,k),y:lerp(SY0,ty,k),th:k<1?Math.atan2(ty-SY0,tx-SX0):Math.atan2(VY-ty,VX-tx),walk:t>4.5&&t<9.5}};
// dónde conversan: punto medio y lado desde donde se ven las dos caras
const CIV=[VX+Math.cos(GTH+.5)*1.25,VY+Math.sin(GTH+.5)*1.25],MIDC=[(VX+CIV[0])/2,(VY+CIV[1])/2],PERP=GTH+.5-Math.PI/2,TWO=d=>[MIDC[0]+Math.cos(PERP)*d,MIDC[1]+Math.sin(PERP)*d];
function drawVend(t,bien){const T=phase==='fin-bien'?CH.okDur:PT;let th=GTH,pose={...idlePose(t,3.1),aL:-2.75,eL:.55,hy:Math.sin(t*.35)*.35};
 if(bien&&T>8){const s=SOLD(T);th=Math.atan2(s.y-VY,s.x-VX);const r=ACT[(T%9)<4.5?'talk':'point'](T,1.7,null).p;pose={...pose,...r,aL:-2.75,eL:.55,hy:(T%9)<4.5?0:.5}}
 else if(phase==='intro'||phase==='pregunta'){const h=pathAtS(corHead(now()-CH._t0)-14);th=Math.atan2(h[1]-VY,h[0]-VX);pose.hy=0}
 drawRig(MESH.vend,...P3(VX,VY,0),YAW(th),{...pose,id:'vend'});drawM(BASKET,M.tr(...P3(VX,VY,1.78)))}
function drawSoldier(T){const s=SOLD(T);const pose=s.walk?{...walkPose(T*5,.34),eR:.3}:{...idlePose(T,5),...ACT[(T%9)<4.5?'look':'talk'](T,2.3,null).p,eR:.3};drawRig(MESH.vec,...P3(s.x,s.y,0),YAW(s.th),{...pose,id:'sold'});drawM(VECARMS,M.mul(M.tr(...P3(s.x,s.y,pose.bob||0)),M.ry(YAW(s.th))))}

/* ---------- el capítulo ---------- */
const VW=P3(VX,VY,0),G3=P3(0,65,0);
const CH={id:'sobremonte',title:'El virrey deja el Fuerte · 1806',
 kick:'Plaza Mayor de Buenos Aires · fines de junio de 1806',startTitle:'La vendedora de la plaza',
 startText:'Una vendedora ambulante recorre la plaza con su canasta. Del Fuerte sale el carruaje del virrey Sobremonte, con escolta, sirvientes y carretas cargadas. Vas a tener que decidir qué hizo el virrey.',
 capIntro:'Fines de junio de 1806. Los británicos avanzan sobre Buenos Aires. Desde la plaza, una vendedora ambulante ve salir del Fuerte el carruaje del virrey Sobremonte, con su escolta, sirvientes y carretas cargadas de cofres.',introDur:24,
 q:'Fines de junio de 1806. Los británicos avanzan sobre Buenos Aires y el virrey Sobremonte sale del Fuerte. ¿Qué hace el virrey?',
 opts:[{t:'Sale al encuentro de los invasores y muere en combate, luchando por el rey.',cap:'Avisaste que el virrey iba a pelear hasta la muerte… pero Sobremonte dejó la ciudad con el tesoro real, rumbo a Córdoba. El 27 de junio los británicos entraron en Buenos Aires.',arr:{x:-47,y:80,dx:1,dz:.35}},
  {t:'Abandona la ciudad con el tesoro real y se refugia en Córdoba.',ok:true},
  {t:'Organiza milicias de vecinos armados y resiste en la ciudad, que nunca cae en manos británicas.',cap:'Avisaste que el virrey organizaba la resistencia de los vecinos… pero Sobremonte se fue con el tesoro real, y el 27 de junio los británicos entraron en Buenos Aires casi sin lucha.',arr:{x:-80,y:96,dx:-.4,dz:1}}],
 arrestTitle:'Arresto por brindar información falsa sobre el virrey',arrestSub:'Ya le llegará la hora del juicio por traición.',
 capOk:'¡Correcto! El virrey abandona la ciudad con el tesoro real, rumbo a Córdoba.',okDur:32,
 okTitle:'Sobremonte abandonó la ciudad con el tesoro real y se refugió en Córdoba',
 okHTML:'A fines de junio de 1806, mientras los británicos avanzaban sobre Buenos Aires, el virrey Sobremonte dejó la ciudad con los caudales reales y se dirigió a Córdoba por el Camino Real, pasando por Luján. Los británicos alcanzaron el tesoro en Luján y lo enviaron a Londres, donde lo pasearon por las calles en carros. La ciudad cayó el 27 de junio, pero el 12 de agosto de 1806 fue reconquistada.',
 okVR:'El virrey Sobremonte dejó Buenos Aires con los caudales reales y se refugió en Córdoba. Los británicos alcanzaron el tesoro en Luján y lo enviaron a Londres. La ciudad cayó el 27 de junio y fue reconquistada el 12 de agosto de 1806.',
 next:null,sky:null,water:null,light:{sun:norm3([-.28,.56,-.78]),fog:hex('#dde3e2'),fn:160,ff:1700},
 R0:{x:VW[0],z:VW[2],hf:0,mesh:MESH.vend,H:null},
 arrest(i){const o=CH.opts[i]||CH.opts[0],a=o.arr||CH.opts[0].arr,w=P3(a.x,a.y,0);const l=Math.hypot(a.dx,a.dz),d=[a.dx/l,a.dz/l];return{rx:w[0],rz:w[2],dx:a.dx,dz:a.dz,horse:null}},
 panShot(){const e1=P3(VX-2.2,VY+2.6,0),c=P3(VX,VY,0);return[0,6.5,[e1[0],1.0,e1[2]],[c[0],1.2,c[2]],[e1[0]+.3,1.75,e1[2]+.3],[c[0],1.6,c[2]]]},
 drawBack(P,V,camP,t){gl.useProgram(WP.p);gl.uniformMatrix4fv(WP.u.uP,false,P);gl.uniformMatrix4fv(WP.u.uV,false,V);gl.uniform3fv(WP.u.uSun,LSUN);gl.uniform3fv(WP.u.uCam,camP);gl.uniform3fv(WP.u.uFog,FOG);gl.uniform1f(WP.u.uFn,LFN);gl.uniform1f(WP.u.uFf,LFF);gl.uniform1f(WP.u.uTime,t);gl.uniform1f(WP.u.uHQ,0);gl.bindVertexArray(SKYW.vao);gl.drawArrays(gl.TRIANGLES,0,SKYW.n);gl.bindVertexArray(WORLD.vao);gl.drawArrays(gl.TRIANGLES,0,WORLD.n)},
 drawStatic(t){drawPlaza(t)},
 drawR0(t){drawVend(t,phase==='bien'||phase==='fin-bien')},
 drawObservers(t,malB){if(malB){const A=curArrest();drawM(BASKET,M.tr(A.rx+A.p[0]*.7,0,A.rz+A.p[1]*.7))}},
 drawExtras(t){drawCortege(phase==='inicio'?0:(now()-CH._t0));if(phase==='bien'||phase==='fin-bien')drawSoldier(phase==='fin-bien'?CH.okDur:PT)},
 drawFx(P,V,camP,t){gl.disable(gl.BLEND);gl.depthMask(true);gl.useProgram(FFLAGP.p);gl.uniformMatrix4fv(FFLAGP.u.uP,false,P);gl.uniformMatrix4fv(FFLAGP.u.uV,false,V);gl.uniform1f(FFLAGP.u.uTime,t);gl.uniform3fv(FFLAGP.u.uCam,camP);gl.uniform3fv(FFLAGP.u.uFog,FOG);gl.uniform1f(FFLAGP.u.uFn,LFN);gl.uniform1f(FFLAGP.u.uFf,LFF);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,FT_FLAG);gl.uniform1i(FFLAGP.u.uT,0);gl.uniformMatrix4fv(FFLAGP.u.uM,false,FLAGM);gl.bindVertexArray(FFLAGMESH.vao);gl.drawArrays(gl.TRIANGLES,0,FFLAGMESH.n);gl.enable(gl.BLEND);gl.depthMask(false);
  for(const[x,y,z,s]of CLOUDS){const a=Math.atan2(camP[0]-x,camP[2]-z);texDraw(P,V,camP,T_CLOUD,M.mul(M.mul(M.tr(x,y,z),M.ry(a)),M.sc(s,s*.45,1)),[1,1,1,.85],false);gl.bindVertexArray(QUAD.vao);gl.drawArrays(gl.TRIANGLES,0,QUAD.n)}},
 // cámara de la computadora: 1) detrás de la vendedora; 2) junto al puente, pasa el carruaje; 3) sobre el hombro de la vendedora, pasan las carretas
 camIntro(t){const E=(x,y,h)=>P3(x,y,h);if(t>=24||t<7){const k=t>=24?1:ease(t/7);return{e:L3(E(-68,80,1.75),E(-65,78,1.7),k),c:L3(E(-12,64,3.5),E(-20,64,2.5),k)}}
  if(t<15){const k=ease((t-7)/8);return{e:L3(E(-44,57,1.5),E(-46,58,1.6),k),c:L3(E(-16,66,2.2),E(-30,66,1.8),k)}}
  const k=ease((t-15)/9);return{e:L3(E(VX-2,VY+2.2,1.62),E(VX-2.4,VY+2,1.62),k),c:L3(E(-30,64,1.4),E(-45,64,1.4),k)}},
 SH:{intro:[[0,1,[0,0,0],[0,0,-1],[0,0,0],[0,0,-1]]]},
 camBien(t){const E=(x,y,h)=>P3(x,y,h);if(t<5){const k=ease(t/5);return{e:L3(E(-60,82,2.2),E(-64,83,2.4),k),c:L3(E(-110,58,2),E(-120,40,2),k)}}
  if(t<13){const s=SOLD(t),k=ease((t-5)/8);return{e:L3(E(VX-5.5,VY+3.6,1.7),E(VX-4,VY+2.8,1.65),k),c:L3(E(s.x,s.y,1.45),E(MIDC[0],MIDC[1],1.45),k)}}
  // de costado, las dos caras: ella le cuenta y él contesta
  const k=ease((t-13)/19),a=TWO(3.4),b=TWO(2.6);return{e:L3(E(a[0],a[1],1.62),E(b[0],b[1],1.6),k),c:E(MIDC[0],MIDC[1],1.45)}},
 VR:{pan:(()=>{const a=P3(VX-2.6,VY+2.2,0),b=P3(VX,VY,0);return[a[0],a[2],b[0],b[2]]})(),main:(()=>{const a=P3(VX-2.2,VY+2.4,0),b=P3(-10,64,0);return[a[0],a[2],b[0],b[2]]})(),bien:(()=>{const p=TWO(2.4),a=P3(p[0],p[1],0),b=P3(MIDC[0],MIDC[1],0);return[a[0],a[2],b[0],b[2]]})()},
 walkR:12,walkOK:(x,z)=>canStep(XW.x,-XW.z,x,-z),
 _t0:performance.now()/1000,
 onPhase(p){if(p==='intro')CH._t0=now();CH._c1=CH._c2=0},
 onTick(t){const tc=now()-CH._t0;if((phase==='intro'||phase==='pregunta'||phase==='bien')&&t-(CH._hv||0)>.42){CH._hv=t;const h=pathAtS(corHead(tc)-14),dd=Math.hypot(h[0]-VX,h[1]-VY);if(dd<70)snd.noise(1200+Math.random()*500,.05*Math.max(.15,1-dd/70),.06)}
  if(phase==='bien'){if(PT>8&&!CH._c1){CH._c1=1;cap('La vendedora le cuenta a un vecino armado lo que vio: el virrey se va con el tesoro real, rumbo a Córdoba.')}
   if(PT>16&&!CH._c2){CH._c2=1;cap('«La ciudad podrá caer, señora, pero los valientes que la reconquisten sabrán valorar lo que usted me ha contado.»')}}}};
// cielo del Fuerte (degradé, sin luz) y bandera de España en el mástil
const SKYW=(()=>{const g=new G();const R=[];for(let k=0;k<=12;k++){const t=k/12*Math.PI/2;R.push([Math.sin(t)*1700-60,Math.cos(t)*2400+1,Math.cos(t)*2400+1])}
 g.lathe(0,0,0,R,(y)=>{const k=Math.max(0,Math.min(1,(y+60)/1100));const a=hex('#e3e7e4'),b=hex('#6f9cc8');const kk=Math.pow(k,.55);return[a[0]+(b[0]-a[0])*kk,a[1]+(b[1]-a[1])*kk,a[2]+(b[2]-a[2])*kk]},24,[0,0],9/16);const _m=MATON;MATON=0;const m=g.mesh();MATON=_m;return m})();
const FLAGM=M.mul(M.tr(...P3(MAST[0]+.1,MAST[1],18.6)),M.sc(3,3,3));
