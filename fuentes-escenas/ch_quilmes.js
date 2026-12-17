/* ===== Capítulo 1: el desembarco en Quilmes · 25 de junio de 1806 =====
   La orilla corre a lo largo de x en z=0; el río hacia -z y la tierra hacia +z. */
const WY=-.15;// nivel del agua
const N0=(x,z)=>Math.sin(x*.071+z*.033)*.5+Math.sin(x*.023-z*.051)*.5+Math.sin(x*.19+z*.13)*.2;
function groundY(x,z){if(z<0)return WY-.25+z*.02;const b=ss(0,7,z)*.35,bar=ss(40,90,z)*2.2,und=N0(x,z)*.18*ss(6,20,z);return -.2+b+bar+und}
const GROUND=mk(g=>{const xs=[-3000,-1500,-800,-400,-250,-160],zs=[];for(let x=-120;x<=120;x+=3)xs.push(x);xs.push(160,250,400,800,1500,3000);
 for(let z=-14;z<=4;z+=1)zs.push(z);for(let z=6;z<=60;z+=3)zs.push(z);zs.push(75,90,110,140,200,300,500,900,1600,3000);
 const col=(x,z)=>{const n=N0(x*1.7,z*1.3)*.5+.5;if(z<.6)return hex('#5f5038',n*.1);if(z<5)return hex(z<2?'#7a6847':'#9c8962',(n-.5)*.12);const gr=hex(n>.55?'#6e7c43':'#7d8a4c',(n-.5)*.2),dry=hex('#9a8f5a',(n-.5)*.15);return L3(gr,dry,ss(.65,.95,n)*.6)};
 const P=(x,z)=>[x,groundY(x,z),z];
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const a=P(xs[i],zs[j]),b=P(xs[i+1],zs[j]),c=P(xs[i+1],zs[j+1]),d=P(xs[i],zs[j+1]);
  const u=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],v=[b[0]-d[0],b[1]-d[1],b[2]-d[2]];let n=norm3(cross3(u,v));if(n[1]<0)n=n.map(q=>-q);
  g.quad(a,d,c,b,n,col((xs[i]+xs[i+1])/2,(zs[j]+zs[j+1])/2))}});
const VEG=mk(g=>{seed=4242;
 for(let k=0;k<420;k++){const cx=-140+rnd()*280,cz=-7+rnd()*8.5;if(cx>-46&&cx<36)continue;const n=4+Math.floor(rnd()*6);
  for(let i=0;i<n;i++){const x=cx+(rnd()-.5)*1.2,z=cz+(rnd()-.5)*1.2,h=1.1+rnd()*1.3,y=Math.max(WY-.1,groundY(x,z));g.cyl(x,y,z,.025,h,rnd()<.3?'#8a8a4a':'#4f6a34',4,0)}}
 for(let k=0;k<160;k++){const x=-160+rnd()*320,z=8+rnd()*70;if(Math.abs(x-3)<9&&z<20)continue;const y=groundY(x,z);g.ell(x,y+.25,z,.5+rnd()*.4,.45+rnd()*.3,.5+rnd()*.4,rnd()<.5?'#8f8a5a':'#6f7a44',8,5);for(let i=0;i<4;i++)g.cyl(x+(rnd()-.5)*.4,y+.4,z+(rnd()-.5)*.4,.012,.9+rnd()*.5,'#d9cfa8',3,0)}
 const tree=(x,z,s)=>{const y=groundY(x,z);g.cyl(x,y,z,.22*s,2.2*s,'#4a3a2a',7,.16*s);g.ell(x,y+2.6*s,z,2.2*s,1.4*s,2.0*s,'#3f5a2c',10,6);g.ell(x+.9*s,y+3.1*s,z-.4*s,1.5*s,1.0*s,1.4*s,'#4a6633',9,5);g.ell(x-.8*s,y+2.9*s,z+.5*s,1.4*s,.9*s,1.3*s,'#355026',9,5)};
 for(const[x,z,s]of[[-38,34,1.2],[-30,52,1],[26,46,1.3],[48,30,1],[60,66,1.4],[-70,60,1.1],[-95,40,.9],[95,55,1.2],[12,78,1],[-12,95,1.3]])tree(x,z,s);
 {const x=-60,z=110,y=groundY(x,z);g.box(x-4,y,z-2.5,x+4,y+2.4,z+2.5,'#b8a888');for(const sd of[-1,1])g.quad([x-4.6,y+2.3,z+sd*3.1],[x+4.6,y+2.3,z+sd*3.1],[x+4.6,y+3.9,z],[x-4.6,y+3.9,z],norm3([0,1,sd]),hex('#9a8450'));g.box(x-.6,y,z+2.45,x+.6,y+1.9,z+2.6,'#3a2a1e')}
});
const SHIPW=(x,z,yaw,s)=>M.mul(M.mul(M.tr(x,WY-.15*s,z),M.ry(yaw)),M.sc(s,s,s));
const SHIPS=[{x:-34,z:-330,yaw:Math.PI/2+.12,s:20},{x:210,z:-560,yaw:Math.PI/2-.2,s:15},{x:-300,z:-720,yaw:Math.PI/2+.3,s:14}];
// botes: salen del costado del navío y reman hasta la playa
const BOATS=Array.from({length:6},(_,i)=>{const sx=-52+i*7.5,sz=-322+(i%2)*6,ex=-30+i*11,ez=-4.6;return{sx,sz,ex,ez,delay:i*1.6+(i%2)*.7,dur:40-i*.8,ph:i*.9,crew:i%2?MESH.row2:MESH.row}});
function boatState(b,t){const k=clamp((t-b.delay)/b.dur,0,1),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const x=lerp(b.sx,b.ex,e)+Math.sin(k*3.1+b.ph)*3*(1-k)*k*4,z=lerp(b.sz,b.ez,e);const yaw=Math.atan2(b.ex-b.sx,b.ez-b.sz);
 return{x,z,yaw,rowing:k>0&&k<1,k,bob:Math.sin(t*1.3+b.ph)*.05}}
const QB=[{z:-2.6,kind:'row'},{z:-1.4,kind:'row'},{z:-.2,kind:'row'},{z:1,kind:'row'},{z:2.2,kind:'row'}];
function drawBoat(b,t){const s=boatState(b,t);const W=M.mul(M.mul(M.tr(s.x,WY+s.bob,s.z),M.ry(s.yaw)),M.rx(Math.sin(t*.9+b.ph)*.02));drawBoatW(W,t,t*2*Math.PI/2.3+b.ph,s.rowing,{benches:QB,crew:b.crew,officer:1,bow:1,seed:b.ph})}
function boatsMid(t){let x=0,z=0;for(const b of BOATS){const q=boatState(b,t);x+=q.x;z+=q.z}return[x/BOATS.length,z/BOATS.length]}
const WATQ=waterMesh([-6000,-2000,-800,-300,-120,-40,0,40,120,300,800,2000,6000],[-6000,-2000,-800,-400,-200,-100,-50,-25,-12,-6,-3,-1,0,.6],WY);

const CH={id:'quilmes',title:'El desembarco en Quilmes · 1806',
 kick:'Costa de Quilmes · 25 de junio de 1806',startTitle:'Un paisano vigila el río',
 startText:'Al amanecer, un hombre a caballo recorre la costa. A lo lejos, en el Río de la Plata, aparece un barco de guerra británico. Vas a tener que decidir qué pasó después.',
 capIntro:'Costa de Quilmes, amanecer del 25 de junio de 1806. Un paisano vigila el río desde su caballo… y ve un barco de guerra británico.',introDur:9,
 q:'En junio de 1806 los británicos entraron por el Río de la Plata y al llegar a Quilmes:',
 opts:[{t:'Desembarcaron y marcharon hasta Buenos Aires.',ok:true},{t:'Decidieron regresar hasta La Plata, porque las aguas eran más profundas, para desembarcar allí.'},{t:'Navegaron hasta Buenos Aires y anclaron frente al fuerte de la ciudad.'}],
 capOk:'¡Correcto! Los barcos grandes no podían acercarse a la costa: los soldados bajan a los botes y reman hacia la playa.',okDur:46.5,
 okTitle:'Desembarcaron en Quilmes y marcharon hasta Buenos Aires',
 okHTML:'El 25 de junio de 1806, unos 1.600 soldados británicos al mando del general William Carr Beresford bajaron a tierra en la costa de Quilmes. El río es tan poco profundo que los barcos grandes no podían acercarse: los soldados llegaron a la orilla en botes. El 27 de junio entraron en Buenos Aires.',
 okVR:'El 25 de junio de 1806, unos 1.600 soldados británicos al mando de Beresford bajaron a tierra en Quilmes, en botes: el río es muy poco profundo para los barcos grandes. El 27 de junio entraron en Buenos Aires.',
 next:{href:'riachuelo3d.html',label:'Seguir: hacia el Riachuelo ▸'},
 sky:skyTex('#6f86a3','#a9b6c2','#d8d6cc','#e4dccb',1),water:WATQ,waterBase:[.46,.37,.25],foam:1,
 R0:{x:1.8,z:9.5,hf:0,mesh:MESH.gau,H:HORSE},
 arrest:()=>({rx:2.2,rz:8.4,dx:1,dz:0,horse:[-1.2,6.2,-.9]}),
 riderPose(t){const p=Object.assign({},REINPOSE,{lean:.1,hy:Math.sin(t*.3)*.15});const pt=phase==='intro'?PT:phase==='pregunta'?99:-1;
  if(pt>=0){const k=ease((pt-5.2)/1.2)*(phase==='intro'?1:1-ease((PT-3)/1.2));p.aR=lerp(-.62,-1.5,k);p.eR=lerp(-.78,-.06,k);p.sR=lerp(-.14,-.05,k);p.hy=lerp(p.hy,-.25,k);p.tw=-.18*k}return p},
 drawStatic(t){drawM(GROUND,M.id());drawM(VEG,M.id());for(const s of SHIPS)drawM(SHIP,M.mul(SHIPW(s.x,s.z,s.yaw,s.s),M.rz(Math.sin(t*.35+s.x)*.004)))},
 drawObservers(t,malB){},
 drawExtras(t){if(phase==='bien'||phase==='fin-bien'){const tb=phase==='fin-bien'?99:PT;for(const b of BOATS)drawBoat(b,tb)}},
 SH:{intro:[[0,9,[-10,2.4,26],[-30,6,-330],[-3.2,2.05,16.5],[-16,2,-330]]]},
 camBien(t){if(t<11){const k=ease(t/11);return{e:L3([-3.2,2.05,16.5],[-6,2.2,12],k),c:L3([-28,2,-300],[-34,2,-250],k)}}
  if(t<25){const k=ease((t-11)/14),m=boatsMid(t);return{e:[m[0]-26+k*6,1.3+k*.6,m[1]+10+k*4],c:[m[0]+2,.4,m[1]-2]}}
  const k=ease((t-25)/21);return{e:L3([-3,2.6,10],[2,2.2,6],k),c:L3([-12,.5,-60],[-6,.5,-8],k)}},
 VR:{main:[-3.2,16.5,-16,-330]},
 onTick(t){if(phase==='bien'&&PT>2&&PT<44&&t-(CH._sp||0)>.55){CH._sp=t;snd.splash()}}};
