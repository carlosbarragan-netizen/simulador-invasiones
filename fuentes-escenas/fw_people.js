/* ---------- personas ---------- */
const fijoF2=y=>y>1.388?'#c8102e':'#25356a';
MESH.fijo=rig({buttons:'#d4b24c',must:1,skin:'#e8c19b',hair:'#2a1d15',torso:'#25356a',torsoF:fijoF2,thigh:'#ece7db',gaiter:'#1b1b1b',sleeve:'#25356a',cuff:'#c8102e',hat:'bicorne',musket:1,tails:1,belts:'#f4f0e6',lapel:'#c8102e'});
MESH.fijo2=rig({buttons:'#d4b24c',skin:'#c98e62',hair:'#1a1412',torso:'#25356a',torsoF:fijoF2,thigh:'#ece7db',gaiter:'#1b1b1b',sleeve:'#25356a',cuff:'#c8102e',hat:'bicorne',musket:1,tails:1,belts:'#f4f0e6',lapel:'#c8102e'});
MESH.ofi=rig({buttons:'#d4b24c',must:1,skin:'#f0caa4',hair:'#6b4a2e',torso:'#25356a',torsoF:fijoF2,thigh:'#ece7db',shin:'#1b1b1b',sleeve:'#25356a',cuff:'#c8102e',hat:'bicorne',sword:1,tails:1,epaul:1,lapel:'#c8102e'});
MESH.pat2=rig({buttons:'#d4b24c',collar:'#c8102e',band:'#e9e4d8',skin:'#8d5a3b',hair:'#1a1412',torso:'#2b4c7e',torsoF:patF,thigh:'#e9e4d8',sleeve:'#2b4c7e',cuff:'#c8102e',hat:'round',musket:1,belts:'#f4f0e6'});
MESH.pat3=rig({buttons:'#d4b24c',collar:'#c8102e',band:'#e9e4d8',beard:1,skin:'#e8c19b',hair:'#4a3020',torso:'#2b4c7e',torsoF:patF,thigh:'#e9e4d8',sleeve:'#2b4c7e',cuff:'#c8102e',hat:'round',musket:1,belts:'#f4f0e6'});
MESH.gau=rig({must:1,beard:1,skin:'#a86c45',hair:'#2a1d15',torso:'#e9e4d8',thigh:'#e9e4d8',shin:'#b08a64',shoe:'#8a6a4a',sleeve:'#e9e4d8',poncho:'#7a3b2e',ponchoB:'#e3c8a0',chiripa:'#3a3a4a',hat:'sombrero',kerchief:'#c8102e'});
MESH.gau2=rig({must:1,skin:'#c98e62',hair:'#1a1412',torso:'#e9e4d8',thigh:'#e9e4d8',shin:'#b08a64',shoe:'#8a6a4a',sleeve:'#e9e4d8',poncho:'#4b5d7a',ponchoB:'#d9c9a8',chiripa:'#5a2a2a',hat:'sombrero',kerchief:'#e9e4d8'});
MESH.muj=rig({skin:'#e8c19b',hair:'#2a1d15',torso:'#efe9dc',sleeve:'#efe9dc',skirt:'#7d3b3b',manton:'#2c2420',bun:1});
MESH.muj2=rig({skin:'#6e4630',hair:'#1a1412',torso:'#efe9dc',sleeve:'#efe9dc',skirt:'#3e5a74',manton:'#5a4a3a',hat:'scarf',scarf:'#e9e4d8'});
MESH.muj3=rig({skin:'#c98e62',hair:'#3a2a1e',torso:'#efe9dc',sleeve:'#efe9dc',skirt:'#6b5a2e',manton:'#2a3442',bun:1});
MESH.civ=rig({buttons:'#3a3a3a',skin:'#f0caa4',hair:'#4a3020',torso:'#efe9dc',torsoF:(y,a)=>y<.97?'#3a3a44':(Math.abs(Math.sin(a))>.35&&y<1.38)?'#2a3a4a':'#efe9dc',thigh:'#3a3a44',shoe:'#2a2420',sleeve:'#efe9dc',hat:'round'});
MESH.mar=rig({queue:1,skin:'#f3d2b3',hair:'#6b4a2e',torso:'#efe9dc',torsoF:(y)=>y>1.2&&y<1.25?'#1f3f8f':'#efe9dc',thigh:'#efe9dc',sleeve:'#1f3f8f',hat:'round'});
MESH.afv=rig({skin:'#4a2e1f',hair:'#120c09',torso:'#f1ece2',sleeve:'#f1ece2',skirt:'#b8432f',hat:'scarf',scarf:'#e0a030'});
MESH.afv2=rig({skin:'#5a3826',hair:'#120c09',torso:'#efe9dc',sleeve:'#efe9dc',skirt:'#2e6b5a',hat:'scarf',scarf:'#f4f0e6',manton:'#7a3b2e'});
MESH.lav=rig({skin:'#3e271a',hair:'#120c09',torso:'#f4f0e6',sleeve:'#f4f0e6',skirt:'#3e5a74',hat:'scarf',scarf:'#c8102e'});
MESH.afm=rig({skin:'#3e271a',hair:'#120c09',torso:'#efe9dc',sleeve:'#efe9dc',thigh:'#e6e0d2',shin:'#e6e0d2',shoe:'#3e271a',hat:'round'});
MESH.par=rig({skin:'#8d5a3b',hair:'#1a1412',must:1,buttons:'#3a3a3a',torso:'#efe9dc',torsoF:(y,a)=>y<.97?'#4a3a2a':(Math.abs(Math.sin(a))>.35&&y<1.38)?'#6b4a2e':'#efe9dc',thigh:'#4a3a2a',shoe:'#2a2420',sleeve:'#efe9dc',hat:'round'});
MESH.mes=rig({skin:'#a86c45',hair:'#1a1412',torso:'#e9e4d8',thigh:'#e9e4d8',shin:'#b08a64',shoe:'#8a6a4a',sleeve:'#e9e4d8',poncho:'#8a6a3a',ponchoB:'#2b2b2b',chiripa:'#4a3a2a',hat:'sombrero',kerchief:'#3e5a74'});
MESH.ind=rig({skin:'#8a5a3a',hair:'#0e0b0a',torso:'#d9c9a8',thigh:'#d9c9a8',shin:'#8a5a3a',shoe:'#6b4a30',sleeve:'#d9c9a8',poncho:'#5a2e22',ponchoB:'#e9d8b0',chiripa:'#3a2a1e',kerchief:'#c8102e'});
MESH.ina=rig({skin:'#8a5a3a',hair:'#0e0b0a',torso:'#d9c9a8',sleeve:'#d9c9a8',skirt:'#3a2a5a',manton:'#a0522d'});
MESH.nin=rig({skin:'#5a3826',hair:'#120c09',torso:'#efe9dc',sleeve:'#efe9dc',thigh:'#e6e0d2',shin:'#5a3826',shoe:'#5a3826'});
MESH.nin2=rig({skin:'#b07a52',hair:'#2a1d15',torso:'#e8d9b8',sleeve:'#e8d9b8',thigh:'#6b5a3a',shin:'#b07a52',shoe:'#b07a52'});
const BASKET=(()=>{const g=new G();g.lathe(0,0,0,[[0,.13,.13],[.13,.2,.2],[.15,.21,.21],[.15,0,0]],'#a8824a',10,[1,1]);const F=['#c8102e','#e0a030','#5f7a3a','#d9b45a'];[[.05,.2,.03],[-.06,.21,.02],[0,.22,-.07],[.07,.19,-.05]].forEach(([a,b,c],i)=>g.sph(a,b,c,.07,F[i],6));return g.mesh()})();
// acciones: cada figura hace algo
const KNEEL={bob:-.43,lL:1.5,kL:1.5,lR:-.12,kR:1.55};
const ACT={
 talk:(t,s)=>{const g=Math.max(0,Math.sin(t*1.9+s)),sp=Math.sin(t*.45+s)>0;return{p:{aR:sp?-.45-.7*g:.05,eR:sp?1.15:.3,aL:sp?-.15*g:.08,hy:Math.sin(t*.5+s)*.25,hx:.05+Math.sin(t*1.3+s)*.05,mouth:sp?(Math.sin(t*9+s)>0?.5:.15):0}}},
 sell:(t,s)=>{const w=Math.sin(t*1.6+s);return{p:{aL:-.7,eL:.9,aR:-.9-.5*Math.max(0,w),eR:.7+.4*w,lean:.18,hx:.25,mouth:Math.sin(t*.7+s)>.3?.4:0}}},
 call:(t,s)=>{const c=(t*.8+s)%3<1.3;return{p:{aR:-2.0,eR:2.3,aL:.15,eL:1.6,sL:.25,hx:c?-.25:.05,lean:c?-.06:.02,mouth:c?.85:0}}},
 stir:(t,s)=>({p:{aR:-.8+.25*Math.sin(t*2.5),eR:1.0,sR:.2*Math.cos(t*2.5),aL:-.5,eL:1.2,lean:.25,hx:.3,mouth:(t+s)%4<1.2?.6:0}}),
 look:(t,s)=>({p:{hx:.1,hy:Math.sin(t*.3+s)*.6}}),
 sitg:(t,s)=>({p:{lL:1.5,kL:.15,lR:1.5,kR:.15,bob:-.72,lean:-.05,aL:-.35,eL:.6,aR:-.5-.3*Math.max(0,Math.sin(t*1.2+s)),eR:.8,hy:Math.sin(t*.4+s)*.5,mouth:Math.sin(t*.5+s)>.6?.4:0}}),
 sit:(t,s)=>{const sp=Math.sin(t*.4+s)>0;return{p:{lL:1.45,kL:1.45,lR:1.45,kR:1.45,bob:-.44,lean:.08,aL:-.35,eL:1.2,aR:sp?-.6-.4*Math.max(0,Math.sin(t*2+s)):-.3,eR:1.2,hy:Math.sin(t*.5+s)*.4,mouth:sp&&Math.sin(t*8+s)>0?.4:0}}},
 lift:(t,s)=>{const k=.5-.5*Math.cos(t*2.1+s);return{p:{lean:.55*k,aL:-.6-.9*(1-k),aR:-.6-.9*(1-k),eL:.5,eR:.5,lL:.45*k,kL:.9*k,lR:.45*k,kR:.9*k,bob:-.16*k,hx:.2*k}}},
 wash:(t,s)=>{const w=Math.sin(t*4+s);return{p:{...KNEEL,lean:.55,aL:-1.0+.3*w,aR:-1.0-.3*w,eL:.4,eR:.4,hx:.45,mouth:(t*.5+s)%5<1.5?.45:0}}},
 groom:(t,s)=>{const w=Math.sin(t*3+s);return{p:{aR:-1.2+.35*w,eR:.6,sR:.3*w,aL:-.3,eL:.8,lean:.1,hy:-.3}}},
 sentry:(t,s)=>({p:{hy:Math.sin(t*.35+s)*.9,hx:.05+Math.sin(t*.2+s)*.05,aR:0}}),
 point:(t,s)=>{const c=(t*1.2)%4<2;return{p:{aR:c?-1.55+.1*Math.sin(t*2):.2,eR:c?.05:.4,aL:.15,eL:1.4,sL:.25,hy:Math.sin(t*.5)*.5,mouth:c&&Math.sin(t*9)>0?.55:0}}},
 haul:(t,s)=>{const w=Math.sin(t*2+s);return{p:{lean:-.35+.15*w,aL:-1.3,aR:-1.1,eL:.3,eR:.3,lL:.5,kL:.2,lR:-.3,kR:.4,mouth:w>.7?.4:0}}},
 drill:(t,s)=>{const c=t%8;if(c>3.4&&c<6.6)return{p:aimPose(t,s*.1,c>5.6&&c<5.9?1:0)};return{p:{aR:c>3&&c<3.4?-.5:0,eR:.3,hy:0,hx:0}}},
 run:(t,s,e)=>{const p=e[5],a=t*1.6+p.ph;const x=e[1]+Math.cos(a)*p.r,y=e[2]+Math.sin(a)*p.r;return{x,y,th:a+Math.PI/2,p:{...walkPose(t*9+p.ph,.55),lean:.15,mouth:Math.sin(t*3+p.ph)>.6?.6:0}}}};
const YAW=th=>th-Math.PI/2;
MESH.sen=rig({skin:'#f0caa4',hair:'#2a1d15',torso:'#1d1b1b',sleeve:'#1d1b1b',skirt:'#1d1b1b',manton:'#121212',hat:'scarf',scarf:'#121212'});
MESH.sen2=rig({skin:'#e8c19b',hair:'#3a2a1e',torso:'#2a2420',sleeve:'#2a2420',skirt:'#3a2a3a',manton:'#141414',hat:'scarf',scarf:'#141414'});
const MILK=(()=>{const g=new G();for(const sx of[-.46,.46])for(const sz of[-.28,.12]){g.cyl(sx,.95,sz,.12,.42,'#b8bcc0',10);g.cyl(sx,1.37,sz,.06,.08,'#9aa0a6',8)}return g.mesh()})();
const BREAD=(()=>{const g=new G();for(const sx of[-.5,.5]){g.box(sx-.14,.8,-.35,sx+.14,1.45,.35,'#c9b48a');g.box(sx-.15,1.4,-.36,sx+.15,1.48,.36,'#8a6a48')}return g.mesh()})();
const CARPET=(()=>{const g=new G();g.cyl(0,0,-.45,.09,.9,'#9b2d20',10,undefined,'z');g.cyl(0,0,-.46,.095,.06,'#d4b24c',10,undefined,'z');g.cyl(0,0,.4,.095,.06,'#d4b24c',10,undefined,'z');return g.mesh()})();
const CART=(()=>{const g=new G();g.cyl(-.62,1.45,0,.6,1.24,'#a07a4a',14,undefined,'x');for(const x of[-.5,0,.5])g.cyl(x-.03,1.35,0,.57,.06,'#3a3a3a',14,undefined,'x');
 for(const sx of[-.92,.8]){g.cyl(sx,.72,0,.72,.1,'#7a5a38',16,undefined,'x');g.cyl(sx-.02,.78,0,.12,.14,'#2a2a2a',8,undefined,'x')}g.box(-.75,.72,-.06,.75,.84,.06,'#5a3d26');
 for(const sx of[-.42,.38])g.box(sx,1.0,-3.1,sx+.08,1.1,.2,'#5e4128');g.cyl(-.12,1.85,0,.08,.25,'#5e4128',6);return g.mesh()})();
const WHEELROT=0;
const RIDERP={lL:1.05,kL:1.25,lR:1.05,kR:1.25,aL:-.55,eL:1.1,aR:-.45,eR:1.1,lean:.06};
function loopAt(path,d,pong){const P=path,L=[];let tot=0;const n=pong?P.length-1:P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%P.length];const l=Math.hypot(b[0]-a[0],b[1]-a[1]);L.push(l);tot+=l}
 let u=pong?(d%(2*tot)):(((d%tot)+tot)%tot),back=false;if(pong&&u>tot){u=2*tot-u;back=true}for(let i=0;i<n;i++){if(u<=L[i]){const a=P[i],b=P[(i+1)%P.length],f=u/L[i];let th=Math.atan2(b[1]-a[1],b[0]-a[0]);if(back)th+=Math.PI;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,th]}u-=L[i]}const a=P[0];return[a[0],a[1],0]}
// recorridos: [tipo, malla, camino, velocidad (m/s), desfase (m), extra]
const LOOP_A=[[-232,14],[-133,14],[-133,116],[-232,116]],LOOP_B=[[-100,16],[-46,16],[-46,114],[-100,114]];
const MOVERS=[
 ['ride','nin2',LOOP_A,1.6,0,{horse:'#6b4a2e',prop:'milk',sc:.82}],          // lechero (Vidal, «Milk Boys»)
 ['ride','afm',LOOP_A,1.6,140,{horse:'#c9b48a',prop:'bread'}],               // panadero a caballo
 ['ride','mes',[[-360,132],[-40,132]],1.3,60,{horse:'#3a2a20',pong:1}],      // mendigo a caballo (Vidal, «Beggar on Horseback»)
 ['ride','gau',LOOP_B,1.9,40,{horse:'#8a6a48'}],
 ['walk','sen',LOOP_A,.9,60,{}],['walk','afv2',LOOP_A,.9,58.3,{carpet:1}],  // señora en traje de paseo y su criada con la alfombra para la iglesia
 ['walk','sen2',LOOP_B,.9,120,{}],['walk','afv',LOOP_B,.9,118.3,{carpet:1}],
 ['cart','afm',[[-236,8],[-40,8]],.8,30,{pong:1}]];                          // aguatero con su carro y el buey
 // de ángulo en planta a giro del muñeco
// figuras fijas: [malla, x, y, z, ángulo en planta, pose]
const STILL=[['fijo',-2.2,GC-3.1,0,Math.PI,{act:'sentry'}],['fijo2',-2.2,GC+3.1,0,Math.PI,{act:'sentry'}],['ofi',28.6,31,0,-Math.PI/2,{act:'point'}],
 ['mar',237.6,41.0,-4.88,Math.PI,{act:'haul'}],['mar',234.2,42.7,-4.88,Math.PI,{act:'haul'}],['fijo',94,108,Ht,0,{act:'sentry'}],['muj',-50,58,0,.2,{act:'talk'}],['afm',-51.4,59.2,0,-2.9,{act:'talk'}],['gau2',-57.4,64,0,-.4,{act:'lift'}]];
for(let i=0;i<6;i++)STILL.push([['pat','pat2','pat3'][i%3],27.4+(i%3)*1.2,25+Math.floor(i/3)*1.3,0,Math.PI/2,{act:'drill'}]);
// figuras que caminan: [malla, puntos del recorrido (plano), velocidad]
const Y1806=/[?&]y1806/.test(location.search);
if(Y1806){for(const q of STILL)if(q[0]==='fijo'||q[0]==='fijo2')q[0]='gb';}
// la plaza: vendedores, compradores, conversaciones, niños, changadores; españoles, criollos, afrodescendientes, pardos, mestizos e indígenas
STILL.push(['afv',-107.2,58,0,Math.PI,{act:'sell'}],['civ',-109.8,58.2,0,0,{act:'talk'}],
 ['par',-107.2,74,0,Math.PI,{act:'sell'}],['muj3',-109.9,73.7,0,.15,{act:'talk'}],['nin',-110.5,74.9,0,-.3,{act:'look',sc:.62}],
 ['ina',-124.9,52,0,0,{act:'sell'}],['muj',-122.3,52.3,0,Math.PI,{act:'talk'}],
 ['mes',-124.9,80,0,0,{act:'call'}],['afv2',-108.2,100.8,0,Math.PI,{act:'sell'}],['afm',-110.4,101.2,0,-.2,{act:'talk'}],['ind',-122.4,20.6,0,Math.PI,{act:'sell'}],
 ['afv',-150,70,0,-.5,{act:'stir'}],['nin',-148.7,69.2,0,2.6,{act:'look',sc:.6}],['par',-151.4,71.6,0,-1.2,{act:'talk'}],
 ['gau',-88,48,0,1.3,{act:'talk'}],['ina',-86.5,48.6,0,-1.8,{act:'talk'}],['pat3',-99.5,90,0,-1.8,{act:'talk'}],['afm',-100.8,89.3,0,1.3,{act:'talk'}],
 ['par',-185,98,0,-.3,{act:'talk'}],['gau2',-183.6,97.6,0,2.8,{act:'talk'}],['ind',-232,62,0,0,{act:'talk'}],['ina',-230.6,62.4,0,Math.PI,{act:'talk'}],
 ['muj2',-66,40,0,2.0,{act:'talk'}],['mes',-67.4,41.2,0,-1.2,{act:'talk'}],['civ',-60,79,0,2.8,{act:'talk'}],['muj',-61.4,79.6,0,-.4,{act:'talk'}],
 ['civ',-123.5,99.4,0,Math.PI,{act:'sit'}],['par',-123.5,101.6,0,Math.PI,{act:'sit'}],
 ['nin',-170,40,0,0,{act:'run',r:3,ph:0,sc:.6}],['nin2',-170,40,0,0,{act:'run',r:3,ph:2.1,sc:.62}],['nin',-170,40,0,0,{act:'run',r:3,ph:4.2,sc:.58}],
 ['afm',-102.8,31.4,0,.3,{act:'lift'}],['ind',-99.2,31.2,0,2.8,{act:'lift'}],['mes',-104.2,48.2,0,Math.PI/2,{act:'groom'}],
 ['ina',-136,34.2,0,Math.PI/2,{act:'sitg'}],['ina',-134.4,34.3,0,Math.PI/2,{act:'sitg'}],['ind',-131.8,37.4,0,Math.PI,{act:'sell'}],
 ['lav',156.2,184,-4.7,0,{act:'wash'}],['afv2',156.4,186.6,-4.7,0,{act:'wash'}],['nin2',158.6,185.4,-4.7,Math.PI,{act:'look',sc:.6}],
 ['muj3',-82,44,0,.5,{act:'talk'}],['afv',-80.8,45,0,-2.6,{act:'talk'}],['gau',-72,88,0,-2.2,{act:'talk'}],['par',-73.2,86.8,0,1.0,{act:'talk'}],['pat2',-86,74,0,-.4,{act:'sentry'}]);
if(Y1806)STILL.push(['gb',-68,60,0,Math.PI,{act:'drill'}],['gb',-68,64,0,Math.PI,{act:'drill'}],['gb',-68,68,0,Math.PI,{act:'drill'}],['gb',-66.6,62,0,Math.PI,{act:'drill'}],['gb',-66.6,66,0,Math.PI,{act:'drill'}],
 ['gb',-30,58.2,0,Math.PI,{act:'sentry'}],['gb',-30,71.8,0,Math.PI,{act:'sentry'}],['off',-44,63,0,Math.PI*.9,{act:'point'}],['gb',-43,61.6,0,Math.PI*.95,{act:'talk'}]);
const WALK=[...(Y1806?[['gb',[[-52,36,0],[-52,94,0]],.8]]:[]),[Y1806?'gb':'fijo2',[[87.7,8,Ht],[87.7,95,Ht]],1.0],['muj',[[-99,15,0],[-99,112,0]],.8],['civ',[[-130,104,0],[-215,58,0]],1.0],['gau',[[-58,28,0],[-100,104,0]],1.1],['muj2',[[-238,18,0],[-140,28,0]],.9],['mar',[[-150,10,0],[-150,120,0]],1.0],['gau',[[-100,20,0],[-40,58,0]],1.1],['muj2',[[-95,120,0],[-45,72,0]],.9],['civ',[[-40,62,0],[-100,40,0]],1.2],['muj3',[[-130,95,0],[-170,40,0]],.8],['gau2',[[-120,-30,0],[-60,30,0]],1.0],['afv',[[-60,20,0],[-200,110,0]],.8,{carry:1}],['ina',[[-140,15,0],[-140,118,0]],.75,{carry:1}],['afm',[[-30,40,0],[-118,40,0]],1.0],['par',[[-200,20,0],[-130,90,0]],1.05],['ind',[[-235,100,0],[-150,120,0]],.9],['mes',[[-90,10,0],[-90,120,0]],1.1],['afv2',[[-110,-2,0],[-240,-2,0]],.85,{carry:1}],['lav',[[-35,132,0],[-235,132,0]],.8,{carry:1}]];


/* ---------- bandera de España (roja y gualda, la de las fortalezas) ---------- */
const FFLAGP=prog(`#version 300 es
layout(location=0)in vec3 P;layout(location=1)in vec2 T;uniform mat4 uP,uV,uM;uniform float uTime;out vec2 vT;out float vS;out vec3 vW;
void main(){vec3 p=P;float a=P.x*4.0-uTime*3.0;p.z+=sin(a)*0.09*P.x;vS=.8+.2*cos(a);vT=T;vec4 w=uM*vec4(p,1.);vW=w.xyz;gl_Position=uP*uV*w;}`,
`#version 300 es
precision highp float;in vec2 vT;in float vS;in vec3 vW;uniform sampler2D uT;uniform vec3 uCam,uFog;uniform float uFn,uFf;out vec4 o;void main(){vec4 t=texture(uT,vT);float f=clamp((distance(vW,uCam)-uFn)/(uFf-uFn),0.,1.);o=vec4(mix(t.rgb*vS,uFog,f*f*.9),1.);}`);
const FFLAGMESH=(()=>{const d=[],nx=28,ny=12,W=1.5,H=1.0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const q=(a,b)=>[a/nx*W,H-b/ny*H,0,a/nx,b/ny];const A=q(i,j),B=q(i+1,j),C=q(i+1,j+1),D=q(i,j+1);for(const v of[A,B,C,A,C,D])d.push(...v)}
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);gl.bindVertexArray(null);return{vao,n:d.length/5}})();
const FT_FLAG=texFrom(cnv(450,300,(g,W,H)=>{g.fillStyle='#c60b1e';g.fillRect(0,0,W,H);g.fillStyle='#ffc400';g.fillRect(0,H*.25,W,H*.5);g.fillStyle='#c60b1e';g.beginPath();g.ellipse(W*.3,H*.5,22,28,0,0,7);g.fill();g.fillStyle='#d9b24c';g.fillRect(W*.3-16,H*.5-44,32,12);g.globalAlpha=.15;for(let i=0;i<500;i++){g.fillStyle=Math.random()<.5?'#000':'#fff';g.fillRect(Math.random()*W,Math.random()*H,2,2)}}));
const T_CLOUD=texFrom(cnv(256,128,(g,W,H)=>{for(let i=0;i<26;i++){const x=40+Math.random()*176,y=50+Math.random()*40,r=18+Math.random()*30;const rg=g.createRadialGradient(x,y,2,x,y,r);rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(0,0,W,H)}}));
const CLOUDS=[];seed=5;for(let i=0;i<16;i++){const a=rnd()*6.2832,d=900+rnd()*900;CLOUDS.push([Math.cos(a)*d+60,220+rnd()*260,-Math.sin(a)*d-60,300+rnd()*260])}

/* ---------- programa del mundo con texturas procedurales ---------- */
const WP=prog(`#version 300 es
layout(location=0)in vec3 P;layout(location=1)in vec3 N;layout(location=2)in vec4 C;
uniform mat4 uP,uV;out vec3 vN;out vec4 vC;out vec3 vW;
void main(){vW=P;vN=N;vC=C;gl_Position=uP*uV*vec4(P,1.);}`,
`#version 300 es
precision highp float;in vec3 vN;in vec4 vC;in vec3 vW;uniform vec3 uSun,uCam,uFog;uniform float uFn,uFf,uTime,uHQ;uniform highp sampler2D uSh;uniform mat4 uSM;out vec4 o;
float shd(vec3 w,vec3 n){if(uHQ<.5)return 1.;vec4 q=uSM*vec4(w+n*.18,1.);vec3 p=q.xyz/q.w*.5+.5;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)return 1.;float s=0.;vec2 tx=1./vec2(textureSize(uSh,0));for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){vec2 o=vec2(float(i)+.5*float(j&1),float(j))*tx*.9;float z=texture(uSh,p.xy+o).r;s+=p.z-.0004>z?0.:1.;}return s/25.;}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .5*vn(p)+.3*vn(p*2.13+7.1)+.2*vn(p*4.37+3.3);}
void main(){int id=int(vC.a*16.+.5);vec3 base=vC.rgb;
 if(id==9){o=vec4(base,1.);return;}
 vec3 n=normalize(vN);bool vert=abs(n.y)<.55;vec2 uv;
 if(vert){vec2 t=normalize(vec2(-n.z,n.x));uv=vec2(dot(vW.xz,t),vW.y);}else uv=vW.xz;
 float dist=distance(vW,uCam);float lod=clamp(1.-dist/220.,0.,1.);float k=1.;
 if(id==1||id==10){k*=.92+.14*fbm(uv*.7);
  if(vert){k*=1.-.07*smoothstep(.55,.85,vn(vec2(uv.x*1.7,uv.y*.12)))*lod;k*=1.-.16*(1.-smoothstep(-.3,1.1,vW.y))*(vW.y<.5?1.:0.)+.0;}
  if(id==10&&vert){float m=fbm(uv*.45+3.);if(m>.71){vec2 b=uv/vec2(.32,.11);b.x+=mod(floor(b.y),2.)*.5;vec2 f=fract(b);float mort=step(.1,f.y)*step(.06,f.x);
   vec3 br=vec3(.66,.47,.37)*(.85+.3*h21(floor(b)));base=mix(base,mix(vec3(.78,.74,.66),br,mort),smoothstep(.71,.75,m)*mix(.35,.85,lod));}}}
 else if(id==2){vec2 s=vert?uv/vec2(.95,.48):uv/vec2(.9,.6);float row=floor(s.y);s.x+=mod(row,2.)*.5;vec2 f=fract(s);float e=min(min(f.x,1.-f.x)*.95,min(f.y,1.-f.y)*.48);
  k*=(.8+.28*h21(floor(s)))*(.9+.15*fbm(uv*2.));k*=mix(1.,mix(.62,1.,smoothstep(.015,.04,e)),lod);}
 else if(id==3){float pl=vert?uv.y/.22:uv.x/.28;vec2 pq=vert?uv.yx:uv;k*=.82+.2*h21(vec2(floor(pl),3.));k*=.9+.1*sin(pq.y*30.+vn(pq*vec2(2.,24.))*5.);k*=mix(1.,mix(.6,1.,smoothstep(.03,.08,fract(pl))),lod);}
 else if(id==4){vec2 d2=length(n.xz)>.01?normalize(n.xz):vec2(0,1);vec2 ac=vec2(-d2.y,d2.x);float s=dot(vW.xz,ac),r=dot(vW.xz,d2)/max(.2,length(n.xz));
  k*=mix(1.,.62+.38*pow(abs(sin(s*3.1416/.24)),.45),lod*.9+.1);k*=mix(1.,.82+.18*smoothstep(0.,.25,fract(r/.42)),lod);k*=.86+.24*h21(floor(vec2(s/.24,r/.42)))+.08*fbm(vW.xz*.2);}
 else if(id==5){float m=fbm(uv*.09);base=mix(base,vec3(.58,.55,.36),m*.55);k*=.78+.34*fbm(uv*.55)+.12*vn(uv*4.)*lod;}
 else if(id==6){float m=fbm(uv*.05);k*=.8+.3*fbm(uv*.32)+.1*vn(uv*3.)*lod;base=mix(base,base*vec3(.85,.85,.8),smoothstep(.55,.75,m));
  float tr=fbm(uv*.02+9.);k*=1.-.08*smoothstep(.7,.72,tr);}
 else if(id==7){vec2 q=uv;float w1=sin(q.x*.9+uTime*1.3+sin(q.y*.4)*2.)+sin(q.y*1.6-uTime*1.1+q.x*.3);float w2=vn(q*.8+uTime*.3)-.5;
  n=normalize(vec3(.045*w1+.08*w2,1.,.04*cos(q.y*1.2+uTime)+.08*w2));}
 else if(id==8){k*=.9+.2*vn(uv*6.);}
 vec3 L=normalize(uSun);float d=max(dot(n,L),0.)*shd(vW,normalize(vN));float hemi=.5+.5*n.y;
 vec3 amb=mix(vec3(.36,.33,.29),vec3(.52,.57,.64),hemi);vec3 c=base*k*(amb+vec3(1.,.93,.8)*d*.72);
 if(id==7){vec3 V=normalize(uCam-vW);float fr=pow(1.-max(dot(n,V),0.),4.);vec3 sky=vec3(.66,.7,.72);float mud=fbm(vW.xz*.004+uTime*.004);vec3 bb=base*(.85+.3*mud);c=mix(bb*(.7+.3*d),sky,.08+.35*fr);float sp=pow(max(dot(reflect(-L,n),V),0.),60.);c+=vec3(1.,.9,.75)*sp*.25;}
 if(id==8){vec3 V=normalize(uCam-vW);c+=vec3(.8)*pow(max(dot(reflect(-L,n),V),0.),30.)*.25;}
 float f=clamp((dist-uFn)/(uFf-uFn),0.,1.);o=vec4(mix(c,uFog,f*f*.92),1.);}`);

/* ===================== recorrido, cámara, dibujo y realidad virtual ===================== */