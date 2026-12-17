/* ===== Capítulo 2: hacia el Riachuelo · 26 y 27 de junio de 1806 =====
   Versión de la clase (mapa de las expediciones): el 26, Pedro de Arce sale a frenarlos con unos cientos de jinetes
   y milicianos, que se retiran casi sin combatir; el 27, en el Puente de Gálvez, los defensores se dispersan y queman
   el puente, pero los británicos cruzan igual el Riachuelo y ese mismo día entran en Buenos Aires.
   Llanura hacia -z; el Riachuelo corre a lo largo de x con centro en z=-170; la ciudad, chica, a unos 2,4 km. */
const WY=-.55,RZ=-170,RW=18,BRX=-10;// nivel del agua, centro y medio ancho del río, x del puente quemado
const N0=(x,z)=>Math.sin(x*.071+z*.033)*.5+Math.sin(x*.023-z*.051)*.5+Math.sin(x*.19+z*.13)*.2;
function groundY(x,z){const dz=Math.abs(z-RZ);if(dz<RW)return WY-1.1+.6*ss(RW-4,RW,dz);const base=.35+N0(x,z)*.14,loma=2.3*Math.exp(-(x*x+(z-40)*(z-40))/(2*26*26));
 const bank=ss(RW,RW+12,dz);return lerp(WY-.5,base,bank)+loma*bank}
// camino de la columna: pasa a unos 40 m de la loma de los jinetes y llega al puente
const CP0=[38,30],CP1=[BRX+4,-150],CLEN=Math.hypot(CP1[0]-CP0[0],CP1[1]-CP0[1]),CDIR=[(CP1[0]-CP0[0])/CLEN,(CP1[1]-CP0[1])/CLEN],CLAT=[-CDIR[1],CDIR[0]];
const colPt=(s,l)=>[CP0[0]+CDIR[0]*s+CLAT[0]*l,CP0[1]+CDIR[1]*s+CLAT[1]*l];
const GROUND=mk(g=>{const xs=[-3000,-1500,-800,-400,-250,-160],zs=[-3200,-2600,-2200,-1500,-900,-500,-300,-230];for(let x=-130;x<=130;x+=3.5)xs.push(x);xs.push(170,250,400,800,1500,3000);
 for(let z=-212;z<=-128;z+=2)zs.push(z);for(let z=-124;z<=90;z+=4)zs.push(z);zs.push(120,170,250,400,800,1500,3000);
 const col=(x,z)=>{const n=N0(x*1.7,z*1.3)*.5+.5,dz=Math.abs(z-RZ);if(dz<RW+2.5)return hex('#4e4232',n*.1);if(dz<RW+8)return hex('#6b5f45',(n-.5)*.15);
  const gr=hex(n>.55?'#66743f':'#72804a',(n-.5)*.2),dry=hex('#8e875a',(n-.5)*.15),wet=hex('#4f5a38',0);let c=L3(gr,dry,ss(.62,.95,n)*.65);const b=N0(x*.31+40,z*.27)*.5+.5;return L3(c,wet,ss(.78,.92,b)*.7)};
 const P=(x,z)=>[x,groundY(x,z),z];
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const a=P(xs[i],zs[j]),b=P(xs[i+1],zs[j]),c=P(xs[i+1],zs[j+1]),d=P(xs[i],zs[j+1]);
  const u=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],v=[b[0]-d[0],b[1]-d[1],b[2]-d[2]];let n=norm3(cross3(u,v));if(n[1]<0)n=n.map(q=>-q);
  g.quad(a,d,c,b,n,col((xs[i]+xs[i+1])/2,(zs[j]+zs[j+1])/2))}});
const VEG=mk(g=>{seed=777;
 // juncos en las dos orillas, cortaderas y algunos talas en la llanura
 for(let k=0;k<360;k++){const cx=-150+rnd()*300,side=rnd()<.5?-1:1,cz=RZ+side*(RW+1.5+rnd()*4);if(Math.abs(cx-BRX)<12||(cx>-2&&cx<40))continue;const n=3+Math.floor(rnd()*5);
  for(let i=0;i<n;i++){const x=cx+(rnd()-.5)*1.4,z=cz+(rnd()-.5)*1.4,h=1+rnd()*1.2,y=Math.max(WY-.1,groundY(x,z));g.cyl(x,y,z,.025,h,rnd()<.3?'#8a8a4a':'#4f6a34',4,0)}}
 for(let k=0;k<220;k++){const x=-170+rnd()*340,z=-120+rnd()*200;if(Math.abs(x)<16&&Math.abs(z-38)<12)continue;{const ux=x-CP0[0],uz=z-CP0[1],s=ux*CDIR[0]+uz*CDIR[1],l=ux*CLAT[0]+uz*CLAT[1];if((Math.abs(l)<5||Math.abs(l-26)<5)&&s>-420&&s<CLEN+5)continue}const y=groundY(x,z);g.ell(x,y+.25,z,.5+rnd()*.4,.45+rnd()*.3,.5+rnd()*.4,rnd()<.5?'#8f8a5a':'#6f7a44',8,5);for(let i=0;i<4;i++)g.cyl(x+(rnd()-.5)*.4,y+.4,z+(rnd()-.5)*.4,.012,.9+rnd()*.5,'#d9cfa8',3,0)}
 for(let k=0;k<60;k++){const x=-300+rnd()*600,z=-320+rnd()*200;if(Math.abs(x)<40)continue;const y=groundY(x,z);g.ell(x,y+.3,z,.7,.5,.7,'#7d7a50',7,4)}
 const tree=(x,z,s)=>{const y=groundY(x,z);g.cyl(x,y,z,.22*s,2.2*s,'#4a3a2a',7,.16*s);g.ell(x,y+2.6*s,z,2.2*s,1.4*s,2.0*s,'#3f5a2c',10,6);g.ell(x+.9*s,y+3.1*s,z-.4*s,1.5*s,1.0*s,1.4*s,'#4a6633',9,5);g.ell(x-.8*s,y+2.9*s,z+.5*s,1.4*s,.9*s,1.3*s,'#355026',9,5)};
 for(const[x,z,s]of[[-60,30,1.2],[-48,62,1],[52,58,1.3],[70,20,1],[-95,-40,1.2],[110,-60,1.1],[-70,-110,1],[60,-118,1.3],[-140,10,1.4],[-40,-230,1.2],[70,-260,1.1],[-120,-300,1.3]])tree(x,z,s);
});
// el Puente de Gálvez quemado: pilotes carbonizados, restos de vigas y tablones
const BRIDGE=mk(g=>{seed=99;for(let z=RZ-RW-1;z<=RZ+RW+1;z+=4)for(const sd of[-1.6,1.6]){const x=BRX+sd,y0=groundY(x,z)-.6,h=(WY+1.6)-y0-rnd()*1.6*(Math.abs(z-RZ)<RW?1:.3);g.cyl(x,y0,z,.17,h,rnd()<.5?'#1e1a17':'#2c2520',7,.12)}
 for(let z=RZ-RW+2;z<=RZ+RW-2;z+=4)if(rnd()<.55){const y=WY+1.3-rnd()*.6;g.box(BRX-1.9,y,z-.15,BRX+1.9,y+.25,z+.15,'#231d19')}
 for(let k=0;k<10;k++){const z=RZ-RW+rnd()*RW*2,x=BRX-2+rnd()*4,y=WY+.05;g.box(x-.15,y,z-1.2,x+.15,y+.12,z+1.2,'#2a221c')}
 for(const sd of[-1,1]){const z0=RZ+sd*(RW+1),z1=RZ+sd*(RW+14);for(let z=Math.min(z0,z1);z<Math.max(z0,z1);z+=1.2){g.box(BRX-1.8,groundY(BRX,z)+.02,z-.5,BRX+1.8,groundY(BRX,z)+.08,z+.5,'#5a4a36')}}});
// la ciudad, chica a lo lejos: casas bajas, azoteas, el Cabildo y las torres de las iglesias
const CITY=mk(g=>{seed=31;const z0=-2350;for(let k=0;k<160;k++){const x=-520+rnd()*1040,z=z0-rnd()*260,w=8+rnd()*18,d=8+rnd()*14,h=4+rnd()*4,y=groundY(x,z);g.box(x-w/2,y,z-d/2,x+w/2,y+h,z+d/2,rnd()<.7?'#ddd6c6':'#c9b896');if(rnd()<.35)g.box(x-w/2,y+h,z-d/2,x+w/2,y+h+.6,z+d/2,'#9a5a3a')}
 const tower=(x,z,h,dome)=>{const y=groundY(x,z);g.box(x-3,y,z-3,x+3,y+h,z+3,'#ece6d8');g.box(x-2.2,y+h,z-2.2,x+2.2,y+h+4,z+2.2,'#e6dfcf');if(dome)g.ell(x,y+h+4,z,2.6,3.2,2.6,'#c9c2b0',10,6);else g.cyl(x,y+h+4,z,2.4,5,'#8a7a62',8,0)};
 tower(-40,-2380,26,1);tower(60,-2420,30,1);tower(-160,-2460,22,0);tower(180,-2400,24,1);tower(0,-2520,34,1);
 {const x=-90,z=-2340,y=groundY(x,z);g.box(x-28,y,z-6,x+28,y+9,z+6,'#efe9db');g.box(x-4,y+9,z-4,x+4,y+20,z+4,'#efe9db')}});
const WATR=waterMesh([-6000,-2000,-800,-300,-120,-40,0,40,120,300,800,2000,6000],[RZ-RW-.5,RZ-RW/2,RZ,RZ+RW/2,RZ+RW+.5],WY);

/* ---------- la columna británica marcha por la llanura hacia el puente ---------- */
const colHead=t=>Math.min(CLEN-3,60+t*1.3);// metros recorridos por la cabeza de la columna
function walkP(ph,amp){return{lL:Math.sin(ph)*amp,lR:-Math.sin(ph)*amp,kL:Math.max(0,-Math.sin(ph))*-.35,kR:Math.max(0,Math.sin(ph))*-.35,aL:-Math.sin(ph)*.28,eL:-.35,eR:-.35,bob:Math.abs(Math.cos(ph))*.035}}
function drawColumn(t,P,V){const h=colHead(t),moving=h<CLEN-3.01,ph=t*5.2,face=faceTo(CDIR[0],CDIR[1]);
 COLS.forEach((C,ci)=>{const hc=Math.min(C.end,h-C.lag),mv=hc<C.end-.01&&moving;for(let i=0;i<C.n;i++){const p=colPt(hc-3-CR*RSP/2-i*CLENG,C.lat);drawCompany(p[0],p[1],face,C.kind(i),mv,ph,i+ci*40)}});
 const at2=(s,l)=>{const x=CP0[0]+CDIR[0]*s+CLAT[0]*l,z=CP0[1]+CDIR[1]*s+CLAT[1]*l;return[x,groundY(x,z),z]};
 // oficial a caballo adelante, tambor y abanderado con la bandera del 71
 {const p=at2(h+5,0);drawRider(MESH.off,HORSES[3],p[0],p[2],face+Math.PI,REINPOSE,t,7)}
 {const p=at2(h+1.5,-1.2);drawRig(MESH.gb,p[0],p[1],p[2],face+Math.PI,moving?walkP(ph,.38):{eL:-.3,eR:-.3})}}

/* ---------- compañías de soldados livianos (una pieza por compañía) para dar la sensación de 1.600 hombres ----------
   Cerca de la cámara cada hombre es una figura articulada; lejos, la compañía entera (6 filas de 4) es una sola pieza.
   Tres cuadros: pierna izquierda adelante, derecha adelante y quietos. */
function liteMan(g,x,z,fr,kind){// figura lejana (más de 90 m): pocas piezas
 const sw=fr*.17,coat=kind==='art'?'#22304f':'#a3221c',wh='#e6e1d3',bk='#1b1a19';
 for(const sd of[-1,1]){const lx=x+sd*.09,fz=z+sd*sw,hip=[lx,.88,z];
  if(kind==='hl'){g.rod(hip,[lx,.06,fz],.06,'#cdb89a',4);g.rod([lx,.42,z+(fz-z)*.55],[lx,.06,fz],.065,'#9b2f2a',4)}
  else{const kn=[lx,.42,z+(fz-z)*.55];g.rod(hip,kn,.07,wh,4);g.rod(kn,[lx,.05,fz],.072,bk,4)}
  g.box(lx-.06,0,fz-.05,lx+.06,.07,fz+.13,bk)}
 if(kind==='hl')g.box(x-.21,.52,z-.15,x+.21,.9,z+.15,'#24352b');
 g.box(x-.2,.84,z-.12,x+.2,1.42,z+.12,coat);
 g.rod([x-.17,1.39,z+.125],[x+.17,.95,z+.125],.022,wh,3);g.rod([x+.17,1.39,z+.125],[x-.17,.95,z+.125],.022,wh,3);
 g.rod([x-.24,1.38,z],[x-.27,.93,z-sw*.5],.055,coat,4);g.rod([x+.24,1.38,z],[x+.22,1.02,z+.1],.055,coat,4);
 g.rod([x+.2,.98,z+.08],[x+.12,2.02,z-.07],.022,'#3b2a1c',4);g.rod([x+.12,2.02,z-.07],[x+.11,2.3,z-.09],.008,'#b9b9b9',3);
 g.ell(x,1.53,z,.095,.11,.1,'#d2a07c',6,4);
 if(kind==='hl'){g.ell(x,1.66,z,.14,.07,.14,bk,6,3);g.ell(x+.05,1.75,z-.02,.08,.11,.08,bk,5,3)}
 else{g.cyl(x,1.6,z-.01,.105,.21,bk,6);g.ell(x,1.83,z+.04,.03,.06,.03,kind==='art'?'#c33':'#eee',4,3)}}
/* figura de distancia media (26 a 90 m): cuerpo redondeado, cara con ojos, cejas, nariz y boca, manos, mochila, faldones y vueltas,
   fusil al hombro izquierdo y el brazo derecho que acompaña el paso; cuatro tiempos de marcha y pequeñas diferencias entre uno y otro */
const SKN2=['#d9a983','#c8956e','#e0b593','#b98462','#d3a07a'];
function manMid(g,x,z,fr,kind,v){const W=fr<4,ph=fr*Math.PI/2,sL=W?Math.sin(ph)*.2:0,lift=W?Math.max(0,Math.cos(ph))*.07:0,liftR=W?Math.max(0,-Math.cos(ph))*.07:0;
 const s=v.h,hy=v.hy,coat=kind==='art'?'#24335a':'#a8241d',fac=kind==='art'?'#b8312a':kind==='hl'?'#e6d6a4':'#e8dcb4',wh='#ece7da',bk='#17150f',skin=SKN2[v.sk];
 const Y=y=>y*s,P=(a,b,c)=>[x+a,Y(b),z+c];
 // piernas
 for(const sd of[-1,1]){const lx=sd*.095,f=sd<0?sL:-sL,lf=sd<0?lift:liftR,hip=P(lx,.9,0),kn=P(lx,.5,f*.5+lf*1.2),an=P(lx,.1+lf,f);
  if(kind==='hl'){g.rod(hip,kn,.066,skin,5);g.rod(kn,an,.06,'#b8463d',5);g.rod(P(lx,.36+lf*.6,f*.35+lf),an,.062,'#efe6d6',5,.06)}
  else{g.rod(hip,kn,.075,wh,5,.068);g.rod(kn,an,.068,kind==='art'?wh:'#26231e',5,.07)}
  g.ell(an[0],an[1]-.03,an[2]+.05,.055,.04,.11,bk,6,3)}
 // cuerpo: casaca redondeada, faldones con vueltas blancas, cinturones cruzados y chapa, solapas, cuello y charreteras
 if(kind==='hl'){g.lathe(x,Y(.5),z,[[0,.2,.16],[.2,.205,.165],[.4,.19,.15]],'#22342a',8,[0,0]);g.box(x-.05,Y(.62),z+.15,x+.05,Y(.8),z+.19,'#f2efe6')}
 g.lathe(x,Y(.84),z,[[0,.185,.125],[.18,.178,.12],[.38,.2,.13],[.54,.215,.13],[.62,.13,.09]],coat,8,[1,0]);
 g.box(x-.16,Y(.6),z-.15,x+.16,Y(.9),z-.1,coat);g.box(x-.16,Y(.6),z-.152,x-.05,Y(.88),z-.148,wh);g.box(x+.05,Y(.6),z-.152,x+.16,Y(.88),z-.148,wh);
 g.box(x-.045,Y(.95),z+.118,x+.045,Y(1.4),z+.135,fac);
 for(const sd of[-1,1]){g.rod(P(-.15*sd,1.42,.128),P(.16*sd,.94,.128),.021,wh,4);g.rod(P(-.15*sd,1.42,-.128),P(.16*sd,.94,-.128),.021,wh,4)}
 g.box(x-.035,Y(1.14),z+.13,x+.035,Y(1.2),z+.142,'#d8b04a');
 g.cyl(x,Y(1.44),z,.075,Y(.07),fac,8);for(const sd of[-1,1])g.ell(x+sd*.21,Y(1.43),z,.07,.03,.08,wh,6,3);
 // mochila con manta enrollada y cantimplora
 g.box(x-.15,Y(1.02),z-.25,x+.15,Y(1.36),z-.13,'#2a2219');g.cyl(x-.17,Y(1.41),z-.19,.05,.34,'#6b6f7a',6,undefined,'x');g.ell(x+.16,Y(.98),z-.06,.06,.07,.03,'#5b7f9b',6,3);
 // brazos: el izquierdo sostiene el fusil al hombro; el derecho acompaña el paso
 const sh=[P(-.22,1.38,0),P(.22,1.38,0)],sa=-sL*.9;
 const eL=P(-.27,1.13,.05),hL=P(-.2,1.05,.1);g.rod(sh[0],eL,.058,coat,5);g.rod(eL,hL,.052,coat,5);g.ell(hL[0],hL[1],hL[2],.045,.05,.045,skin,6,3);
 const eR=P(.26,1.12,sa*.4),hR=P(.25,.9,sa);g.rod(sh[1],eR,.058,coat,5);g.rod(eR,hR,.052,coat,5);g.ell(hR[0],hR[1]-.02,hR[2],.045,.055,.045,skin,6,3);
 g.rod(P(-.19,.98,.12),P(-.1,2.04,-.17),.022,'#3b2a1c',5);g.rod(P(-.1,2.04,-.17),P(-.09,2.33,-.21),.008,'#bdbdbd',3);
 // cabeza: cuello, cara con ojos, cejas, nariz y boca (girada apenas), pelo con coleta
 const hx=x,hyY=Y(1.57),cs=Math.cos(hy),sn=Math.sin(hy),F=(a,b,c)=>[hx+a*cs+c*sn,hyY+b,z-a*sn+c*cs];
 g.cyl(x,Y(1.45),z,.055,Y(.08),skin,6);g.ell(hx,hyY,z,.093,.112,.1,skin,8,5);
 g.ell(...F(0,.03,-.03),.097,.09,.09,v.hair,7,4);g.rod(F(0,0,-.09),F(0,-.14,-.12),.025,v.hair,4);
 for(const sd of[-1,1]){g.ell(...F(sd*.034,.012,.088),.017,.012,.01,'#f4f1ea',5,3);g.ell(...F(sd*.034,.012,.095),.009,.009,.006,'#2b211b',4,2);g.ell(...F(sd*.036,.04,.09),.024,.007,.008,v.hair,4,2);g.ell(...F(sd*.095,0,0),.018,.03,.016,skin,4,3)}
 g.ell(...F(0,-.01,.1),.014,.028,.022,skin,5,3);g.ell(...F(0,-.055,.088),.028,.007,.008,'#8a4a3c',5,2);
 if(v.mus)g.ell(...F(0,-.04,.093),.035,.009,.01,v.hair,5,2);
 // sombrero: chacó con chapa y penacho, o bonete escocés con banda a cuadros y plumas
 if(kind==='hl'){g.cyl(x,Y(1.64),z,.104,.05,'#c9c3b4',10);for(let i=0;i<8;i++){const a=i/8*6.283;g.box(x+Math.sin(a)*.1-.012,Y(1.645),z+Math.cos(a)*.1-.012,x+Math.sin(a)*.1+.012,Y(1.685),z+Math.cos(a)*.1+.012,'#b02a24')}
  g.ell(x,Y(1.74),z-.01,.14,.08,.14,bk,8,4);g.ell(x+.08,Y(1.82),z-.02,.07,.11,.07,bk,6,4);g.ell(x+.05,Y(1.86),z+.02,.05,.08,.05,'#222',6,3)}
 else{g.cyl(x,Y(1.63),z-.01,.1,Y(.22),bk,10,.105);g.box(x-.05,Y(1.66),z+.093,x+.05,Y(1.78),z+.107,'#d8b04a');g.box(x-.1,Y(1.625),z+.05,x+.1,Y(1.635),z+.17,bk);g.ell(x,Y(1.9),z+.06,.028,.07,.028,kind==='art'?'#c43':'#f2f0ea',5,3)}}
const CR=6,CF=4,RSP=1.35,FSP=.95,CLENG=CR*RSP+2.5;// filas, hileras, separación y largo de una compañía
const LITE={};for(const k of['line','hl','art'])LITE[k]=[1,-1,0].map(fr=>mk(g=>{seed=k.length*17+fr*3+50;for(let r=0;r<CR;r++)for(let f=0;f<CF;f++)liteMan(g,(f-1.5)*FSP+(rnd()-.5)*.08,(2.5-r)*RSP+(rnd()-.5)*.1,fr,k)}));
const MIDM={};for(const k of['line','hl','art']){seed=k.length*31+7;const V=[];for(let r=0;r<CR;r++)for(let f=0;f<CF;f++)V.push({dx:(rnd()-.5)*.08,dz:(rnd()-.5)*.1,h:.95+rnd()*.09,hy:(rnd()-.5)*.5,sk:Math.floor(rnd()*SKN2.length),hair:rnd()<.5?'#2b1d14':rnd()<.5?'#5a3b22':'#7a5a38',mus:rnd()<.3});
 MIDM[k]=[0,1,2,3,4].map(fr=>mk(g=>{let n=0;for(let r=0;r<CR;r++)for(let f=0;f<CF;f++){const v=V[n++];manMid(g,(f-1.5)*FSP+v.dx,(2.5-r)*RSP+v.dz,fr,k,v)}}))}
function drawCompany(x,z,face,kind,moving,ph,id){const y=groundY(x,z),fx=Math.sin(face),fz=Math.cos(face);
 if(RIGCAM&&Math.hypot(x-RIGCAM[0],y-RIGCAM[1],z-RIGCAM[2])<26){// de cerca: figuras articuladas
  for(let r=0;r<CR;r++)for(let f=0;f<CF;f++){const a=(2.5-r)*RSP,b=(f-1.5)*FSP,px=x+fx*a+fz*b,pz=z+fz*a-fx*b;
   drawRig((r+f+id)%3?MESH.gb:MESH.row,px,groundY(px,pz),pz,face+Math.PI,moving?walkP(ph,.38):{eL:-.3,eR:-.3,hy:Math.sin(r*1.3+f+id)*.25})}return}
 const dc=RIGCAM?Math.hypot(x-RIGCAM[0],y-RIGCAM[1],z-RIGCAM[2]):999,bob=moving?Math.abs(Math.cos(ph))*.03:0,W=M.mul(M.tr(x,y+bob,z),M.ry(face));
 if(dc<90){const q=((Math.floor(ph/(Math.PI/2)+.5)%4)+4)%4;drawM(MIDM[kind][moving?q:4],W);return}
 const fr=moving?(Math.sin(ph)>0?0:1):2;drawM(LITE[kind][fr],W)}
// dos columnas: la más cercana a la loma (con los Highlanders del 71 adelante) y otra más atrás, a 26 m
const COLS=[{lat:0,lag:0,end:CLEN-3,n:30,kind:i=>i<10?'hl':'line'},{lat:26,lag:34,end:CLEN-12,n:24,kind:i=>i===5||i===6?'art':'line'}];
function flagAt(P,V,t){const h=colHead(t),x=CP0[0]+CDIR[0]*(h+1.5)+CLAT[0]*1.2,z=CP0[1]+CDIR[1]*(h+1.5)+CLAT[1]*1.2,y=groundY(x,z);drawM(POLE,M.tr(x,y,z));flagDraw(P,V,M.mul(M.mul(M.tr(x,y+2.1,z),M.ry(faceTo(CDIR[0],CDIR[1])+Math.PI/2)),M.sc(.9,.9,.9)),t)}
const POLE=mk(g=>{g.cyl(0,0,0,.025,3.2,'#6b4a2e',6)});

/* ---------- el cruce: botes que van y vienen junto al puente quemado ---------- */
const FERRY=[{x:8,off:0,crew:MESH.mar},{x:20,off:6,crew:MESH.mar},{x:32,off:11,crew:MESH.mar}];
const FB=[{z:-2.6,kind:'row'},{z:-1.4,kind:'row'},{z:-.2,kind:'sit'},{z:1,kind:'sit'},{z:2.2,kind:'sit'}];
function ferryState(f,t){const per=17,u=((t+f.off)%per)/per;// ida (cargado) y vuelta (vacío)
 const go=u<.5,k=ease(go?u*2:(u-.5)*2),zN=RZ+RW-3,zF=RZ-RW+3,z=go?lerp(zN,zF,k):lerp(zF,zN,k);return{x:f.x+Math.sin(u*6.28)*1.5,z,yaw:go?Math.PI:0,go,rowing:k>.02&&k<.98}}
function drawFerry(f,t){const s=ferryState(f,t);const W=M.mul(M.mul(M.tr(s.x,WY+Math.sin(t*1.3+f.x)*.04,s.z),M.ry(s.yaw)),M.rx(Math.sin(t*.9+f.x)*.02));
 drawBoatW(W,t,t*2*Math.PI/2+f.x,s.rowing,{benches:s.go?FB:FB.slice(0,2),crew:f.crew,officer:s.go?1:0,seed:f.x})}
// soldados que esperan en la orilla y la columna que ya cruzó y marcha hacia la ciudad
const WAITERS=Array.from({length:24},(_,i)=>({x:2+(i%8)*2.2+(Math.floor(i/8)%2)*.8,z:RZ+RW+6+Math.floor(i/8)*1.6,m:i%3?MESH.gb:MESH.row,hy:Math.sin(i*1.7)*.4}));
function drawCrossing(t){for(const w of WAITERS)drawRig(w.m,w.x,groundY(w.x,w.z),w.z,0,{hy:w.hy*Math.sin(t*.3+w.x),eL:-.3,eR:-.3});
 for(const f of FERRY)drawFerry(f,t);
 const ph=t*5.2,fN=faceTo(0,-1);
 for(let k=0;k<10;k++)drawCompany(-4+(k%5)*12.5,RZ+RW+15+Math.floor(k/5)*11,fN,k<4?'hl':'line',false,0,k);// esperan su turno
 const head=RZ-RW-70-t*1.3;for(let i=0;i<14;i++){const z=head+4+i*CLENG;if(z>RZ-RW-9)break;drawCompany(10,z,fN,i===3?'art':i<6?'hl':'line',true,ph,i+90)}}

/* ---------- jinetes de las milicias que observan desde una loma ---------- */
const OBS=[{x:-6,z:39.5,m:MESH.mes,H:HORSES[2]},{x:7.5,z:39,m:MESH.gau2,H:HORSES[1]},{x:12.5,z:41.5,m:MESH.ind,H:HORSES[4]},{x:-11.5,z:41.8,m:MESH.gau2,H:HORSES[3]}];
const obsPose=(t,i)=>Object.assign({},REINPOSE,{hy:Math.sin(t*.25+i*1.3)*.12});

const CH={id:'riachuelo',title:'Hacia el Riachuelo · 1806',
 kick:'Llanura del sur · 26 y 27 de junio de 1806',startTitle:'Los jinetes de la loma',
 startText:'Desde una loma, un grupo de jinetes de las milicias mira avanzar las columnas británicas por la llanura, rumbo al Riachuelo y a Buenos Aires. Vas a tener que decidir qué hicieron los invasores al llegar al río.',
 capIntro:'26 de junio de 1806. El coronel Pedro de Arce salió a frenarlos con unos cientos de jinetes y milicianos, que se retiraron casi sin combatir. Desde una loma, unos jinetes miran avanzar la columna británica hacia el Riachuelo.',introDur:17,
 q:'27 de junio de 1806. Los británicos llegan al Riachuelo y los defensores incendian el Puente de Gálvez. ¿Qué hacen los británicos?',
 opts:[{t:'Cruzan igual el Riachuelo: unos marineros pasan a nado, toman los botes y lanchas de la otra orilla, y en ellos pasa la tropa.',ok:true},
  {t:'Acampan junto al río y esperan varios días a que baje el agua para cruzar caminando.',cap:'Le avisaste a la ciudad que los británicos iban a esperar varios días junto al río… pero ese mismo día cruzaron el Riachuelo y entraron en Buenos Aires.',arr:{rx:-30,rz:-136,dx:1,dz:.2}},
  {t:'Vuelven a sus barcos para desembarcar directamente en el puerto de Buenos Aires.',cap:'Avisaste que los británicos volvían a sus barcos… la ciudad los esperó en el puerto, pero cruzaron el Riachuelo y entraron por el sur.',arr:{rx:-26,rz:14,dx:1,dz:-.3}}],
 capOk:'¡Correcto! El puente quemado no los detiene: en botes y lanchas, la tropa cruza el Riachuelo. Ese mismo día entran en Buenos Aires.',okDur:37,
 okTitle:'Cruzaron igual el Riachuelo y ese mismo día entraron en Buenos Aires',
 okHTML:'El 26 de junio de 1806, el coronel Pedro de Arce salió a frenar a los británicos con unos cientos de jinetes y milicianos, que se retiraron casi sin combatir. El 27, en el Puente de Gálvez, los defensores se dispersaron y quemaron el puente, pero los británicos cruzaron igual el Riachuelo, en botes y lanchas, y ese mismo día entraron en Buenos Aires casi sin resistencia.',
 okVR:'El 27 de junio de 1806, en el Puente de Gálvez, los defensores se dispersaron y quemaron el puente. Pero los británicos cruzaron igual el Riachuelo, en botes y lanchas, y ese mismo día entraron en Buenos Aires casi sin resistencia.',
 next:{href:'sobremonte3d.html',label:'Seguir: el virrey deja el Fuerte ▸'},
 sky:skyTex('#7d8793','#a7adb3','#cfcfca','#d8d4cb',.35),water:WATR,waterBase:[.40,.34,.25],foam:0,
 R0:{x:0,z:38,hf:-.5,mesh:MESH.gau,H:HORSE},
 arrest(i){const o=CH.opts[i]||CH.opts[2],a=o.arr||CH.opts[2].arr;const l=Math.hypot(a.dx,a.dz),d=[a.dx/l,a.dz/l],p=[-d[1],d[0]];return{rx:a.rx,rz:a.rz,dx:a.dx,dz:a.dz,horse:[a.rx-d[0]*3.4-p[0]*2.2,a.rz-d[1]*3.4-p[1]*2.2,-.9]}},
 riderPose(t){return Object.assign({},REINPOSE,{hy:Math.sin(t*.22)*.1})},
 drawStatic(t){drawM(GROUND,M.id());drawM(VEG,M.id());drawM(BRIDGE,M.id());drawM(CITY,M.id())},
 drawObservers(t,malB){OBS.forEach((o,i)=>drawRider(o.m,o.H,o.x,o.z,-.5,obsPose(t,i),t,i+2))},
 drawExtras(t){if(phase==='bien'||phase==='fin-bien')drawCrossing(phase==='fin-bien'?CH.okDur:PT);else drawColumn(phase==='inicio'?0:(now()-CH._t0),null,null)},
 drawFx(P,V,camP,t){// humo del puente y bandera de la columna
  for(let i=0;i<22;i++){const k=((t*.06+i/22)%1),x=BRX+Math.sin(i*2.3)*2.5+k*6,z=RZ+Math.sin(i*1.7)*RW*.8,y=WY+1+k*24,s=2+k*9;billboard(P,V,camP,T_SMK,x,y,z,s,s,(1-k)*.55)}
  if(!(phase==='bien'||phase==='fin-bien')){gl.disable(gl.BLEND);gl.depthMask(true);setLit(P,V,camP);flagAt(P,V,now()-CH._t0);gl.enable(gl.BLEND);gl.depthMask(false)}},
 SH:{intro:[[0,17,[-7,4.3,55],[30,0,-6],[-7,4.3,55],[30,0,-6]]]},
 camIntro(t){// 1) detrás de los jinetes, la columna pasa cerca; 2) al lado de la tropa, que avanza hacia la cámara y se pierde a lo lejos
  if(t>=17||t<7){const k=t>=17?1:ease(t/7);return{e:L3([-9,4.6,58],[-6,4.1,53],k),c:L3([36,0,4],[30,0,-8],k)}}
  const u=t-7,s=colHead(t)-40+u*.5,e=colPt(s,-5.5),c=colPt(s-60,1.5);return{e:[e[0],groundY(e[0],e[1])+1.55,e[1]],c:[c[0],groundY(c[0],c[1])+.9,c[1]]}},
 camBien(t){if(t<12){const k=ease(t/12);return{e:L3([-26,6.5,-116],[-20,4.5,-128],k),c:L3([6,-.5,-176],[12,-.5,-178],k)}}
  if(t<24){const k=ease((t-12)/12),s=ferryState(FERRY[1],t);return{e:[s.x+16-k*4,1.0+k*.4,s.z+6],c:[s.x,.3,s.z-2]}}
  const k=ease((t-24)/13);return{e:L3([15.5,1.7,-232],[14.5,1.8,-244],k),c:L3([3,1.2,-330],[1,3,-900],k)}},
 VR:{main:[2,46,32,0],bien:[-20,-128,8,-176]},
 _t0:performance.now()/1000,onPhase(p){if(p==='intro')CH._t0=now()},
 onTick(t){if(phase==='bien'&&PT<36&&t-(CH._sp||0)>.7){CH._sp=t;snd.splash()}if((phase==='intro'||phase==='pregunta')&&t-(CH._dr||0)>.46){CH._dr=t;snd.noise(140,.18,.16)}}};
