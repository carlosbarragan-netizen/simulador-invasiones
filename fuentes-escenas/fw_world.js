/* ===== El Fuerte de Buenos Aires y la plaza, tomados de la escena del Fuerte (fuerte3d.html) ===== */
/* ===================== Fuerte de Buenos Aires · escena detallada ===================== */
/* Coordenadas de plano: x = este (río), y = norte, z = arriba. En WebGL: [x, z, -y]. */
const P3=(x,y,z)=>[x,z,-y];
const MID={none:0,cal:1,piedra:2,madera:3,teja:4,pasto:5,tierra:6,agua:7,hierro:8,cielo:9,calL:10};
const me=id=>0;// sin materiales del Fuerte: el motor de estas escenas usa solo el color
const WG=new G();
const cc=c=>typeof c==='string'?hex(c):c;
const jit=c=>{const k=(rnd()-.5)*.04;return[c[0]+k,c[1]+k,c[2]+k]};
function nrm(a,b,c){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1;return n.map(v=>v/l)}
// polígono plano convexo (puntos de plano [x,y,z]); hint = dirección hacia afuera en plano
function newell(A){let x=0,y=0,z=0;for(let i=0;i<A.length;i++){const p=A[i],q=A[(i+1)%A.length];x+=(p[1]-q[1])*(p[2]+q[2]);y+=(p[2]-q[2])*(p[0]+q[0]);z+=(p[0]-q[0])*(p[1]+q[1])}const l=Math.hypot(x,y,z);return l>1e-9?[x/l,y/l,z/l]:[0,1,0]}
function poly(pts,col,id,hint,g=WG){const A=pts.map(p=>P3(...p));let n=newell(A);if(hint){const h=P3(...hint);if(n[0]*h[0]+n[1]*h[1]+n[2]*h[2]<0)n=n.map(v=>-v)}const c=jit(cc(col));for(let i=1;i<A.length-1;i++)for(const q of[A[0],A[i],A[i+1]])g.v(q[0],q[1],q[2],n[0],n[1],n[2],c,me(id))}
function centroid(p){let x=0,y=0;for(const q of p){x+=q[0];y+=q[1]}return[x/p.length,y/p.length]}
function inN(a,b,c){let nx=-(b[1]-a[1]),ny=b[0]-a[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(nx*(c[0]-m[0])+ny*(c[1]-m[1])<0){nx=-nx;ny=-ny}return[nx,ny]}
function offsetPoly(p,d){const n=p.length,c=centroid(p),N=[],K=[];for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],q=inN(a,b,c);N.push(q);K.push(q[0]*a[0]+q[1]*a[1]+(d[i]||0))}
 const out=[];for(let i=0;i<n;i++){const j=(i-1+n)%n,a1=N[j][0],b1=N[j][1],c1=K[j],a2=N[i][0],b2=N[i][1],c2=K[i],det=a1*b2-a2*b1;
  if(Math.abs(det)<1e-6)out.push([p[i][0]+N[i][0]*(d[i]||0),p[i][1]+N[i][1]*(d[i]||0)]);else out.push([(c1*b2-c2*b1)/det,(a1*c2-a2*c1)/det])}return out}
// prisma con talud: ib/it = retiros por arista abajo/arriba
function prism(base,z0,z1,col,id,o={}){const n=base.length,B=offsetPoly(base,o.ib||[]),T=offsetPoly(base,o.it||[]),c=centroid(base);
 for(let i=0;i<n;i++){const j=(i+1)%n;if(o.skip&&o.skip[i])continue;const q=inN(base[i],base[j],c);poly([[B[i][0],B[i][1],z0],[B[j][0],B[j][1],z0],[T[j][0],T[j][1],z1],[T[i][0],T[i][1],z1]],(o.sideCol&&o.sideCol[i])||col,id,[-q[0],-q[1],0])}
 if(!o.noTop)poly(T.map(t=>[t[0],t[1],z1]),o.topCol||col,o.topId??id,[0,0,1]);if(o.bottom)poly(B.map(t=>[t[0],t[1],z0]),col,id,[0,0,-1]);return T}
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
function boxP(x0,y0,z0,x1,y1,z1,col,id,o){return prism(rect(x0,y0,x1,y1),z0,z1,col,id,o)}
function obox(p,q,w,z0,z1,col,id,o){const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,px=-dy/l*w/2,py=dx/l*w/2;return prism([[p[0]+px,p[1]+py],[q[0]+px,q[1]+py],[q[0]-px,q[1]-py],[p[0]-px,p[1]-py]],z0,z1,col,id,o)}
function rod(a,b,r,col,id,seg=6,g=WG){const A=P3(...a),B=P3(...b),u=norm(sub(B,A));let v=Math.abs(u[1])<.9?cross(u,[0,1,0]):cross(u,[1,0,0]);v=norm(v);const w=cross(u,v),c=jit(cc(col));
 for(let i=0;i<seg;i++){const a0=i/seg*6.2832,a1=(i+1)/seg*6.2832;const R=a=>v.map((vv,k)=>vv*Math.cos(a)+w[k]*Math.sin(a));const r0=R(a0),r1=R(a1),rm=R((a0+a1)/2);
  const pa=k=>[A[0]+k[0]*r,A[1]+k[1]*r,A[2]+k[2]*r],pb=k=>[B[0]+k[0]*r,B[1]+k[1]*r,B[2]+k[2]*r];for(const q of[pa(r0),pa(r1),pb(r1),pa(r0),pb(r1),pb(r0)])g.v(q[0],q[1],q[2],rm[0],rm[1],rm[2],c,me(id))}}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
function lat(x,y,z,R,col,seg=16,caps=[1,1],id=0,g=WG){g.lathe(x,z,-y,R,col,seg,caps,me(id))}
// fachada: origen (plano), u = a lo largo (derecha del observador), n = hacia afuera
function Fac(ox,oy,ux,uy,nx,ny){const L=(s,h,d)=>[ox+ux*s+nx*d,oy+uy*s+ny*d,h];const H=[nx,ny,0];
 const F={L,
  rect(s0,h0,s1,h1,d,col,id){poly([L(s0,h0,d),L(s1,h0,d),L(s1,h1,d),L(s0,h1,d)],col,id,H)},
  box(s0,h0,s1,h1,d0,d1,col,id){const a=L(s0,0,d0),b=L(s1,0,d0),c=L(s1,0,d1),e=L(s0,0,d1);prism([[a[0],a[1]],[b[0],b[1]],[c[0],c[1]],[e[0],e[1]]],h0,h1,col,id,{bottom:1})},
  arch(sc,h0,w,hs,d,col,id){const r=w/2;F.rect(sc-r,h0,sc+r,hs,d,col,id);const n=12,c=L(sc,hs,d);for(let k=0;k<n;k++){const a0=k/n*Math.PI,a1=(k+1)/n*Math.PI;poly([c,L(sc+r*Math.cos(a0),hs+r*Math.sin(a0),d),L(sc+r*Math.cos(a1),hs+r*Math.sin(a1),d)],col,id,H)}},
  ring(sc,hs,r,t,d,col,id,full){const n=12;for(let k=0;k<n;k++){const a0=k/n*Math.PI,a1=(k+1)/n*Math.PI;const p=(a,rr)=>L(sc+rr*Math.cos(a),hs+rr*Math.sin(a),d);poly([p(a0,r),p(a1,r),p(a1,r+t),p(a0,r+t)],col,id,H)}},
  spandrel(sc,hs,r,top,d,col,id){const n=12;for(let k=0;k<n;k++){const a0=k/n*Math.PI,a1=(k+1)/n*Math.PI,x0=r*Math.cos(a0),x1=r*Math.cos(a1);poly([L(sc+x0,hs+r*Math.sin(a0),d),L(sc+x1,hs+r*Math.sin(a1),d),L(sc+x1,top,d),L(sc+x0,top,d)],col,id,H)}},
  bars(s0,s1,h0,h1,n,d,col){for(let k=0;k<n;k++){const s=s0+(s1-s0)*(k+.5)/n;rod(L(s,h0,d),L(s,h1,d),.022,col,MID.hierro,4)}},
  seg(sc,h0,r,rise,d,col,id,t){const n=10,yy=x=>h0+rise*(1-(x/r)*(x/r));const H=L(sc,h0,d);for(let k=0;k<n;k++){const x0=-r+2*r*k/n,x1=-r+2*r*(k+1)/n;
    if(t)poly([L(sc+x0,yy(x0),d),L(sc+x1,yy(x1),d),L(sc+x1*(1+t/r),yy(x1)+t,d),L(sc+x0*(1+t/r),yy(x0)+t,d)],col,id,[L(0,0,1)[0]-L(0,0,0)[0],L(0,0,1)[1]-L(0,0,0)[1],0]);
    else poly([L(sc,h0,d),L(sc+x0,yy(x0),d),L(sc+x1,yy(x1),d)],col,id,[L(0,0,1)[0]-L(0,0,0)[0],L(0,0,1)[1]-L(0,0,0)[1],0])}},
  window(sc,h0,w,hh,o={}){const r=w/2,ri=r*.42;F.box(sc-r-.12,h0-.14,sc+r+.12,h0,-.02,.16,o.sill||'#d9d0bd',MID.cal);
   F.rect(sc-r,h0,sc+r,h0+hh,.01,'#241e1a',0);F.seg(sc,h0+hh,r,ri,.012,'#241e1a',0);
   F.box(sc-r-.14,h0,sc-r,h0+hh,-.02,.1,o.sill||'#d9d0bd',MID.cal);F.box(sc+r,h0,sc+r+.14,h0+hh,-.02,.1,o.sill||'#d9d0bd',MID.cal);F.seg(sc,h0+hh,r+.14,ri+.05,.1,o.sill||'#d9d0bd',MID.cal,.16);
   if(o.shut!==false){for(const sd of[-1,1]){const a=sd<0?sc-r-r*.95:sc+r+.04,b=sd<0?sc-r-.04:sc+r+r*.95;F.box(a,h0+.04,b,h0+hh-.04,.02,.07,o.shutC||'#4f5e45',MID.madera);for(let y=h0+.25;y<h0+hh-.15;y+=.16)F.box(a+.05,y,b-.05,y+.04,.07,.09,'#2f3a2a',MID.madera)}}
   if(o.reja){F.bars(sc-r,sc+r,h0,h0+hh+ri*.6,5,.12,'#2a2a2a');for(const hh2 of[h0+.08,h0+hh*.5,h0+hh-.08])rod(L(sc-r-.05,hh2,.12),L(sc+r+.05,hh2,.12),.02,'#2a2a2a',MID.hierro,4)}
   if(o.balc){F.box(sc-r-.45,h0-.18,sc+r+.45,h0,0,.75,'#bdb4a2',MID.piedra);F.box(sc-r-.5,h0-.24,sc+r+.5,h0-.18,0,.8,'#cfc5b1',MID.piedra);
    for(const s2 of[sc-r-.25,sc,sc+r+.25]){F.box(s2-.07,h0-.5,s2+.07,h0-.24,0,.55,'#cfc5b1',MID.piedra);F.box(s2-.07,h0-.72,s2+.07,h0-.5,0,.3,'#cfc5b1',MID.piedra)}
    F.bars(sc-r-.4,sc+r+.4,h0,h0+1,9,.7,'#2a2a2a');rod(L(sc-r-.42,h0+1,.7),L(sc+r+.42,h0+1,.7),.03,'#2a2a2a',MID.hierro,4);rod(L(sc-r-.42,h0+.15,.7),L(sc+r+.42,h0+.15,.7),.025,'#2a2a2a',MID.hierro,4);
    for(let k=0;k<4;k++){const s3=sc-r-.2+(2*r+.4)*(k+.5)/4;const n=8;for(let j=0;j<n;j++){const a0=j/n*6.2832,a1=(j+1)/n*6.2832;rod(L(s3+.13*Math.cos(a0),h0+.55+.18*Math.sin(a0),.7),L(s3+.13*Math.cos(a1),h0+.55+.18*Math.sin(a1),.7),.012,'#2a2a2a',MID.hierro,3)}}
    for(const sd of[-1,1])rod(L(sc+sd*(r+.42),h0+1,.7),L(sc+sd*(r+.42),h0+1,.05),.03,'#2a2a2a',MID.hierro,4)}},
  door(sc,w,hh,o={}){const r=w/2;if(o.arch){F.arch(sc,0,w,hh-r,.02,o.col||'#5a3d26',MID.madera);F.ring(sc,hh-r,r,.28,.1,o.frame||'#cfc5b1',MID.piedra)}else F.rect(sc-r,0,sc+r,hh,.02,o.col||'#5a3d26',MID.madera);
   F.box(sc-r-.3,0,sc-r,hh-(o.arch?r:0),-.02,.12,o.frame||'#cfc5b1',MID.piedra);F.box(sc+r,0,sc+r+.3,hh-(o.arch?r:0),-.02,.12,o.frame||'#cfc5b1',MID.piedra);if(!o.arch)F.box(sc-r-.3,hh,sc+r+.3,hh+.3,-.02,.14,o.frame||'#cfc5b1',MID.piedra);
   F.rect(sc-.03,0,sc+.03,hh-(o.arch?r:0),.035,'#2a1c12',0);
   {const top=hh-(o.arch?r:0)-.25,pc=o.col?'#3a2616':'#6b4a2e';for(const sd of[-1,1]){const x0=sd<0?sc-r+.12:sc+.1,x1=sd<0?sc-.1:sc+r-.12;const hs=[[.25,top*.42],[top*.48,top*.72],[top*.78,top]];for(const[y0,y1]of hs)if(y1-y0>.2)F.box(x0,y0,x1,y1,.03,.06,pc,MID.madera)}
    for(const sd of[-1,1])F.box(sc+sd*.18-.02,1.0,sc+sd*.18+.02,1.12,.06,.12,'#2a2a2a',MID.hierro)}},
  cornice(s0,s1,h,dp=.3){F.box(s0-.15,h,s1+.15,h+.18,-.01,dp,'#ddd4c2',MID.cal);F.box(s0-.25,h+.18,s1+.25,h+.32,-.01,dp+.1,'#e4dccb',MID.cal)},
  pil(s,h0,h1,w=.55,dp=.14){F.box(s-w/2,h0,s+w/2,h1,-.01,dp,'#e9e1d0',MID.cal)}};
 return F}
function gable(x0,y0,x1,y1,zE,zR,col,axis,ov=.5,wallCol){// techo a dos aguas; axis 'y' = cumbrera a lo largo de y
 if(axis==='y'){const xm=(x0+x1)/2;poly([[x0-ov,y0-ov,zE-.15],[x0-ov,y1+ov,zE-.15],[xm,y1+ov,zR],[xm,y0-ov,zR]],col,MID.teja,[-1,0,1]);poly([[x1+ov,y0-ov,zE-.15],[x1+ov,y1+ov,zE-.15],[xm,y1+ov,zR],[xm,y0-ov,zR]],col,MID.teja,[1,0,1]);
  for(const yy of[y0,y1])poly([[x0,yy,zE],[x1,yy,zE],[xm,yy,zR-.05]],wallCol||'#ece4d3',MID.cal,[0,yy===y0?-1:1,0]);rod([xm,y0-ov,zR+.05],[xm,y1+ov,zR+.05],.13,col,MID.teja,6)}
 else{const ym=(y0+y1)/2;poly([[x0-ov,y0-ov,zE-.15],[x1+ov,y0-ov,zE-.15],[x1+ov,ym,zR],[x0-ov,ym,zR]],col,MID.teja,[0,-1,1]);poly([[x0-ov,y1+ov,zE-.15],[x1+ov,y1+ov,zE-.15],[x1+ov,ym,zR],[x0-ov,ym,zR]],col,MID.teja,[0,1,1]);
  for(const xx of[x0,x1])poly([[xx,y0,zE],[xx,y1,zE],[xx,ym,zR-.05]],wallCol||'#ece4d3',MID.cal,[xx===x0?-1:1,0,0]);rod([x0-ov,ym,zR+.05],[x1+ov,ym,zR+.05],.13,col,MID.teja,6)}}
function pretil(pts,z,h=.8,w=.35,col='#e6decd'){for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];obox(a,b,w,z,z+h,col,MID.cal)}}
function finial(x,y,z,s=1){lat(x,y,z,[[0,.18*s,.18*s],[.12*s,.2*s,.2*s],[.16*s,.12*s,.12*s],[.4*s,.09*s,.09*s],[.55*s,.16*s,.16*s],[.75*s,.11*s,.11*s],[.9*s,.02*s,.02*s]],'#e6decd',10,[1,1],MID.cal)}

/* ---------- constantes del Fuerte ----------
   Planta tomada del «Plano del Fuerte de la Ciudad de Buenos Ayres» (ca. 1800).
   IM(px,py): de píxeles del plano (1000×645) a metros. Escala del plano: 100 varas ≈ 343 px → 0,254 m por píxel.
   En el plano el río queda arriba (este) y la plaza abajo (oeste). */
const S_PX=.254,IM=(px,py)=>[(462-py)*S_PX,65+(517-px)*S_PX];
const Ht=7,Hb=-2.5,TT=5.59,BAT=1.3,GC=65,GW=5,SPR=3.6;
const batAt=z=>BAT*(z-Hb)/(Ht-Hb);
const CAL='#e8dfcb',CALW='#efe8d8',PIED='#a8987c',TEJA='#a65a3a',MAD='#6b4a2c',HIER='#2c2c2c';
seed=11;
function area2(p){let a=0;for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length];a+=q[0]*r[1]-r[0]*q[1]}return a/2}
function earcut(pts){let P=pts.map(p=>p.slice());if(area2(P)<0)P.reverse();const T=[];let g=0;const eq=(u,v)=>Math.abs(u[0]-v[0])<1e-6&&Math.abs(u[1]-v[1])<1e-6;
 const sd=(u,v,w)=>(v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0]);
 while(P.length>3&&g++<20000){let f=false;for(let i=0;i<P.length;i++){const a=P[(i-1+P.length)%P.length],b=P[i],c=P[(i+1)%P.length];if(sd(a,b,c)<=1e-9)continue;let ok=true;
   for(const p of P){if(eq(p,a)||eq(p,b)||eq(p,c))continue;if(sd(a,b,p)>=0&&sd(b,c,p)>=0&&sd(c,a,p)>=0){ok=false;break}}if(ok){T.push([a,b,c]);P.splice(i,1);f=true;break}}if(!f)P.splice(0,1)}
 if(P.length===3)T.push(P);return T}
function flat(pts,z,col,id){for(const t of earcut(pts))poly(t.map(p=>[p[0],p[1],z]),col,id,[0,0,1])}
function inPoly(p,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
// contorno exterior de la muralla (escarpa) y del foso (contraescarpa), en píxeles del plano
const ESC=[[250,190],[215,68],[368,72],[372,100],[772,100],[777,74],[900,78],[832,158],[818,172],[772,418],[806,428],[800,522],[700,500],[700,462],[527,462],[507,462],[342,462],[342,500],[210,530],[242,402],[252,398]].map(p=>IM(...p));
const CSC=[[160,45],[382,50],[386,92],[770,92],[775,50],[975,62],[857,325],[825,550],[800,562],[600,545],[592,588],[517,603],[442,588],[434,545],[200,565],[172,520],[210,300]].map(p=>IM(...p));
/* ---------- terreno ---------- */
poly([[-700,-700,0],[-40,-700,0],[-40,800,0],[-700,800,0]],'#a68e68',MID.tierra,[0,0,1]); // plaza y ciudad
poly([[-40,160,0],[140,160,0],[140,800,0],[-40,800,0]],'#8f9a62',MID.pasto,[0,0,1]);
poly([[-40,-700,0],[140,-700,0],[140,-55,0],[-40,-55,0]],'#8f9a62',MID.pasto,[0,0,1]);
// terreno alrededor del foso (rectángulo con el foso como agujero)
{let H=CSC.slice();if(area2(H)>0)H.reverse();let k=0;for(let i=1;i<H.length;i++)if(H[i][0]>H[k][0])k=i;H=H.slice(k).concat(H.slice(0,k));const hy=H[0][1];
 flat([[-40,-55],[140,-55],[140,hy],...H,H[0].slice(),[140,hy+1e-4],[140,160],[-40,160]],0,'#a08a64',MID.tierra)}
flat(CSC,Hb,'#7b8650',MID.pasto); // foso seco, con pasto
for(let i=0;i<CSC.length;i++){const a=CSC[i],b=CSC[(i+1)%CSC.length];obox(a,b,.8,Hb,.15,PIED,MID.piedra)}
// barranca, playa, río
poly([[140,-700,0],[152,-700,-4.7],[152,800,-4.7],[140,800,0]],'#9a8158',MID.tierra,[1,0,1]);
poly([[152,-700,-4.7],[205,-700,-4.95],[205,800,-4.95],[152,800,-4.7]],'#cdb98f',MID.tierra,[0,0,1]);
poly([[205,-2000,-5],[2600,-2000,-5],[2600,2000,-5],[205,2000,-5]],'#8a6b45',MID.agua,[0,0,1]);
poly([[-700,800,0],[205,800,-5],[205,2200,-5],[-700,2200,0]],'#a68e68',MID.tierra,[0,0,1]);poly([[-700,-700,0],[205,-700,-5],[205,-2000,-5],[-700,-2000,0]],'#a68e68',MID.tierra,[0,0,1]);
// patio
flat(ESC,0,'#bba987',MID.tierra);
/* ---------- murallas ---------- */
function wall(base,outer,z0=Hb,z1=Ht,col=CALW){const n=base.length,ib=[],it=[];for(let i=0;i<n;i++){ib.push(outer[i]?batAt(z0):0);it.push(outer[i]?batAt(z1):0)}
 const zs=Math.min(z1,Math.max(z0,Hb+2.2));
 if(zs>z0){const it2=[];for(let i=0;i<n;i++)it2.push(outer[i]?batAt(zs):0);prism(base,z0,zs,PIED,MID.piedra,{ib,it:it2,noTop:zs<z1})}
 if(z1>zs){const ib2=[];for(let i=0;i<n;i++)ib2.push(outer[i]?batAt(zs):0);return prism(base,zs,z1,col,MID.calL,{ib:ib2,it,topCol:'#cfc3a6',topId:MID.tierra})}}
// cortinas (cuadriláteros en píxeles del plano; la arista exterior va marcada con 1)
const CURT=[[[[372,100],[772,100],[772,122],[372,122]],[1,0,0,0]],[[[252,190],[282,190],[282,398],[252,398]],[0,0,0,1]],
 [[[342,440],[507,440],[507,462],[342,462]],[0,0,1,0]],[[[527,440],[700,440],[700,462],[527,462]],[0,0,1,0]],
 [[[818,172],[798,172],[752,420],[772,418]],[0,0,0,1]]];
const CTOP=[];for(const[b,o]of CURT){const base=b.map(p=>IM(...p));CTOP.push({base,o,top:wall(base,o)})}
wall(rect(0,GC-GW/2,TT,GC+GW/2),[0,0,0,1],Hb,0);
// arco del portón a través de la muralla
{const F0=Fac(batAt(0)-.01,GC,0,-1,-1,0);const r=GW/2;
 prism(rect(0,GC-GW/2,TT,GC+GW/2),SPR+r,Ht,CALW,MID.calL,{ib:[0,0,0,batAt(SPR+r)],it:[0,0,0,batAt(Ht)],topCol:'#cfc3a6',topId:MID.tierra});
 const n=12;for(let k=0;k<n;k++){const a0=k/n*Math.PI,a1=(k+1)/n*Math.PI;const p=(a,x)=>[x,GC-r*Math.cos(a),SPR+r*Math.sin(a)];poly([p(a0,0),p(a1,0),p(a1,TT),p(a0,TT)],'#d6ccb6',MID.cal,[0,0,-1])
  for(const x of[0,TT]){poly([p(a0,x),p(a1,x),[x,GC-r*Math.cos(a1),SPR+r],[x,GC-r*Math.cos(a0),SPR+r]],CALW,MID.cal,[x?1:-1,0,0])}}}
// baluartes (forma tomada del plano): polígono, aristas exteriores y vértice de la punta
const BDEF=[['O',[[215,68],[368,72],[372,100],[372,122],[282,190],[250,190]],[1,1,0,0,0,1],0],
 ['K',[[777,74],[900,78],[832,158],[818,172],[798,172],[772,122]],[1,1,1,0,0,1],1],
 ['X',[[700,440],[772,418],[806,428],[800,522],[700,500]],[0,1,1,1,1],3],
 ['T',[[210,530],[242,402],[282,398],[342,440],[342,500]],[1,1,0,1,1],0]];
const BAST=[];
for(const[n,pp,o,si]of BDEF){const base=pp.map(p=>IM(...p));const top=wall(base,o);const c=centroid(base),s=top[si];const d=norm([s[0]-c[0],s[1]-c[1],0]);BAST.push({n,base,top,o,sal:s,out:[d[0],d[1]]})}
// parapetos con troneras, cordón y cañones
const CANNONS=[];
function parapet(a,b,cx,cy,emb){// a,b = puntos del borde superior exterior; emb = posiciones (0..1) de troneras
 const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;let[nx,ny]=inN(a,b,[cx,cy]);// hacia adentro
 const w=1.6,off=w/2,P=t=>[a[0]+ux*t+nx*off,a[1]+uy*t+ny*off];
 const cuts=emb.map(e=>e*l).sort((p,q)=>p-q);let t0=0;
 for(const c of cuts){if(c-.75>t0+.2)obox(P(t0),P(c-.75),w,Ht,Ht+1.25,'#e2d9c4',MID.calL);t0=c+.75;
  const m=P(c);CANNONS.push({x:m[0]+nx*1.9,y:m[1]+ny*1.9,z:Ht,dir:Math.atan2(-ny,-nx)});boxP(m[0]-.75,m[1]-.75,Ht,m[0]+.75,m[1]+.75,Ht+.45,'#e2d9c4',MID.calL)}
 if(l-t0>.2)obox(P(t0),P(l),w,Ht,Ht+1.25,'#e2d9c4',MID.calL);
 // cordón magistral
 const o2=-.12;rod([a[0]-nx*.12,a[1]-ny*.12,Ht-.1],[b[0]-nx*.12,b[1]-ny*.12,Ht-.1],.2,'#bfb196',MID.piedra,6)}
for(const B of BAST){const c=centroid(B.base),t=B.top,n=t.length;for(let i=0;i<n;i++){if(!B.o[i])continue;const a=t[i],b=t[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<2.5)continue;
 const k=l>26?[.3,.65]:l>12?[.5]:[];parapet(a,b,c[0],c[1],k)}}
for(const C of CTOP){const c=centroid(C.base),t=C.top,n=t.length;for(let i=0;i<n;i++){if(!C.o[i])continue;const a=t[i],b=t[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
 const k=[];const m=Math.floor(l/22);for(let j=0;j<m;j++)k.push((j+.5)/m);parapet(a,b,c[0],c[1],k)}}
{const it=batAt(Ht);obox([it,GC-GW/2],[it,GC+GW/2],1.6,Ht,Ht+1.25,'#e2d9c4',MID.calL)}
// garitas cilíndricas en las puntas
for(const B of BAST){const s=B.sal,o=B.out,x=s[0]-o[0]*.75,y=s[1]-o[1]*.75;
 lat(x,y,Ht-1.9,[[0,.15,.15],[.6,.45,.45],[1.3,.8,.8],[1.75,.98,.98],[1.9,1.02,1.02],[1.95,.92,.92],[4.0,.92,.92],[4.15,1.02,1.02],[4.3,1.02,1.02],[4.4,.95,.95],[4.75,.8,.8],[5.1,.52,.52],[5.3,.2,.2],[5.5,.08,.08],[5.65,0,0]],(y2)=>y2>Ht-1.9+4.3?'#d9cfb8':CAL,16,[1,1],MID.cal);
 const ang=Math.atan2(o[1],o[0]);for(const da of[-.9,0,.9]){const a=ang+da;const px=x+Math.cos(a)*.93,py=y+Math.sin(a)*.93;obox([px-Math.sin(a)*.08,py+Math.cos(a)*.08],[px+Math.sin(a)*.08,py-Math.cos(a)*.08],.06,Ht+1.0,Ht+1.6,'#1c1a18',0)}
 const a=ang+Math.PI,px=x+Math.cos(a)*.93,py=y+Math.sin(a)*.93;obox([px-Math.sin(a)*.35,py+Math.cos(a)*.35],[px+Math.sin(a)*.35,py-Math.cos(a)*.35],.06,Ht,Ht+1.75,'#2a1e16',MID.madera)}
// rampa interior (en el plano, junto a la cortina del río)
function rampL(p,q,w,z0,z1){const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),nx=-dy/l*w/2,ny=dx/l*w/2;
 poly([[p[0]+nx,p[1]+ny,z0],[q[0]+nx,q[1]+ny,z1],[q[0]-nx,q[1]-ny,z1],[p[0]-nx,p[1]-ny,z0]],'#c2b393',MID.tierra,[0,0,1]);
 for(const sd of[1,-1])poly([[p[0]+sd*nx,p[1]+sd*ny,0],[q[0]+sd*nx,q[1]+sd*ny,0],[q[0]+sd*nx,q[1]+sd*ny,z1],[p[0]+sd*nx,p[1]+sd*ny,z0]],CALW,MID.calL,[sd*nx,sd*ny,0])}
rampL([78.4,75],[78.4,32],3.2,0,Ht);
/* ---------- portada del Fuerte ---------- */
{const x0=-.7,F=Fac(x0,GC,0,-1,-1,0),r=GW/2,top=SPR+r;
 // pilares y cuerpo superior (el vano queda abierto)
 boxP(x0,GC+r,0,batAt(0)+.3,GC+5.2,8.4,CAL,MID.cal);boxP(x0,GC-5.2,0,batAt(0)+.3,GC-r,8.4,CAL,MID.cal);
 boxP(x0,GC-r,top,batAt(0)+.3,GC+r,8.4,CAL,MID.cal);
 F.spandrel(0,SPR,r,top,0,CAL,MID.cal);
 const n=12;for(let k=0;k<n;k++){const a0=k/n*Math.PI,a1=(k+1)/n*Math.PI;const p=(a,x)=>[x,GC-r*Math.cos(a),SPR+r*Math.sin(a)];poly([p(a0,x0),p(a1,x0),p(a1,batAt(0)+.3),p(a0,batAt(0)+.3)],'#d6ccb6',MID.cal,[0,0,-1])}
 F.ring(0,SPR,r,.45,.06,'#c9bea6',MID.piedra);F.box(-r-.45,0,-r,SPR,0,.06,'#c9bea6',MID.piedra);F.box(r,0,r+.45,SPR,0,.06,'#c9bea6',MID.piedra);
 for(const s of[-4.4,4.4]){F.box(s-.5,0,s+.5,7.4,0,.35,'#ece4d2',MID.cal);F.box(s-.62,0,s+.62,.6,0,.45,'#c9bea6',MID.piedra);F.box(s-.65,7.2,s+.65,7.5,0,.45,'#ddd3bf',MID.cal)}
 F.box(-5.4,7.5,5.4,8.0,0,.5,'#e4dccb',MID.cal);F.box(-5.6,8.0,5.6,8.4,0,.6,'#ddd3bf',MID.cal);
 // frontón
 poly([F.L(-5.4,8.4,.3),F.L(5.4,8.4,.3),F.L(0,10.6,.3)],CAL,MID.cal,[-1,0,0]);
 rod(F.L(-5.6,8.5,.45),F.L(0,10.75,.45),.12,'#ddd3bf',MID.cal,5);rod(F.L(5.6,8.5,.45),F.L(0,10.75,.45),.12,'#ddd3bf',MID.cal,5);
 // escudo real
 const e=F.L(0,9.25,.42);
 lat(e[0]-.05,e[1],e[2]-.55,[[0,0,0],[.15,.1,.42],[.6,.1,.5],[1.05,.1,.42],[1.15,0,0]],(y2)=>y2>.55?'#b3242a':'#d4b24c',12,[1,1],0);
 finial(F.L(-5.4,8.4,.3)[0],F.L(-5.4,8.4,.3)[1],8.4,1.4);finial(F.L(5.4,8.4,.3)[0],F.L(5.4,8.4,.3)[1],8.4,1.4);finial(F.L(0,10.6,.3)[0],F.L(0,10.6,.3)[1],10.6,1.6);
 // hojas del portón abiertas hacia adentro
 obox([TT-.15,GC-r+.08],[TT-.15-2.45,GC-r+.08],.14,0,5.4,'#5a3d26',MID.madera);obox([TT-.15,GC+r-.08],[TT-.15-2.45,GC+r-.08],.14,0,5.4,'#5a3d26',MID.madera);
 for(const yy of[GC-r+.18,GC+r-.18])for(const z of[1,2.6,4.2])rod([TT-.3,yy,z],[TT-2.5,yy,z],.03,HIER,MID.hierro,4);}

/* ---------- rebellín delante del portón ---------- */
function clipX(P,keepLess,X){const out=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ia=keepLess?a[0]<=X:a[0]>=X,ib=keepLess?b[0]<=X:b[0]>=X;if(ia)out.push(a);if(ia!==ib){const t=(X-a[0])/(b[0]-a[0]);out.push([X,a[1]+t*(b[1]-a[1])])}}return out}
const RAVP=[[455,505],[579,505],[579,545],[517,570],[455,545]];
for(const half of[clipX(RAVP,true,507),clipX(RAVP,false,527)]){const base=half.map(p=>IM(...p));const o=half.map((p,i)=>{const q=half[(i+1)%half.length];return(Math.abs(p[0]-q[0])<1e-6&&(p[0]===507||p[0]===527))?0:1});
 const top=wall(base,o,Hb,Ht-1.5);const c=centroid(base);
 for(let i=0;i<top.length;i++){if(!o[i])continue;const a=top[i],b=top[(i+1)%top.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<3)continue;
  const dx=b[0]-a[0],dy=b[1]-a[1];let[nx,ny]=inN(a,b,c);const w=1.4,P=t=>[a[0]+dx/l*t+nx*w/2,a[1]+dy/l*t+ny*w/2];
  const front=Math.abs(dy)>.5&&Math.abs(dx)>.5;const ht=Ht-1.5;
  if(front){const m=l/2;obox(P(0),P(m-.75),w,ht,ht+1.1,'#e2d9c4',MID.calL);obox(P(m+.75),P(l),w,ht,ht+1.1,'#e2d9c4',MID.calL);const q=P(m);CANNONS.push({x:q[0]+nx*1.8,y:q[1]+ny*1.8,z:ht,dir:Math.atan2(-ny,-nx)})}
  else obox(P(0),P(l),w,ht,ht+1.1,'#e2d9c4',MID.calL)}}
// paso a través del rebellín
{const a=IM(507,505),b=IM(527,570);boxP(b[0],b[1],-.4,a[0],a[1],0,'#a69a80',MID.piedra)}
/* ---------- puentes ---------- */
function bridge(x0,x1,piers){boxP(x0,GC-2.6,-.4,x1,GC+2.6,0,'#6e5034',MID.madera);for(const x of piers)boxP(x-.6,GC-2.4,Hb,x+.6,GC+2.4,-.4,PIED,MID.piedra);
 for(let x=x0+.4;x<=x1-.3;x+=2.6)for(const sd of[-1,1])rod([x,GC+sd*2.45,0],[x,GC+sd*2.45,1.05],.07,'#5a3d26',MID.madera,5);
 for(const sd of[-1,1]){rod([x0,GC+sd*2.45,1.05],[x1,GC+sd*2.45,1.05],.06,'#5a3d26',MID.madera,5);rod([x0,GC+sd*2.45,.55],[x1,GC+sd*2.45,.55],.05,'#5a3d26',MID.madera,5)}}
{const rb=IM(517,505)[0],rt=IM(517,570)[0],cs=IM(517,603)[0];
 bridge(rb,-.7,[(rb-.7)/2]);bridge(cs,rt,[(cs+rt)/2]);
 for(const sd of[-1,1]){rod([rb+2.5,GC+sd*2.3,.05],[-.6,GC+sd*2.3,7.2],.045,'#3a3a3a',MID.hierro,4);lat(-.55,GC+sd*2.3,7.05,[[0,.12,.12],[.3,.12,.12]],'#3a3a3a',8,[1,1],MID.hierro)}
 rod([rb+2.5,GC-2.5,0],[rb+2.5,GC+2.5,0],.12,'#4a3a2a',MID.madera,6)}
/* ---------- edificios interiores (ubicados según el plano) ---------- */
// edificio genérico: centro, largo L (a lo largo del ángulo ang), ancho Wd, alto H; fachadas por lado: f=frente(+n), b=fondo, r=lado(+u), l=lado(-u)
const BLDF=[];
function bld(o){const a=(o.ang||0)*Math.PI/180,u=[Math.cos(a),Math.sin(a)],n=[-Math.sin(a),Math.cos(a)],L=o.L,Wd=o.W,H=o.H,c=o.c;BLDF.push({c,u,n,L,W:Wd});
 const p=(s,t)=>[c[0]+u[0]*s+n[0]*t,c[1]+u[1]*s+n[1]*t];const base=[p(-L/2,-Wd/2),p(L/2,-Wd/2),p(L/2,Wd/2),p(-L/2,Wd/2)];
 const col=o.col||CALW;
 if(o.roof==='gable'){prism(base,0,H,col,MID.cal,{noTop:1});const ov=.45,zR=H+Wd*.28;
  for(const sd of[1,-1]){poly([[...p(-L/2-ov,sd*(Wd/2+ov)),H-.15],[...p(L/2+ov,sd*(Wd/2+ov)),H-.15],[...p(L/2+ov,0),zR],[...p(-L/2-ov,0),zR]],TEJA,MID.teja,[n[0]*sd,n[1]*sd,1])}
  for(const sd of[1,-1])poly([[...p(sd*L/2,-Wd/2),H],[...p(sd*L/2,Wd/2),H],[...p(sd*L/2,0),zR-.05]],col,MID.cal,[u[0]*sd,u[1]*sd,0]);
  rod([...p(-L/2-ov,0),zR+.05],[...p(L/2+ov,0),zR+.05],.13,TEJA,MID.teja,6)}
 else if(o.roof==='mono'){const g=o.gal||0,zB=H+1.6,zF=H-.2-(g?.9:0);prism(base,0,H,col,MID.cal,{noTop:1});
  const zAt=t=>zB+(zF-zB)*(t+Wd/2)/(Wd+g);poly([[...p(-L/2-.4,-Wd/2-.4),zAt(-Wd/2-.4)],[...p(L/2+.4,-Wd/2-.4),zAt(-Wd/2-.4)],[...p(L/2+.4,Wd/2+g),zAt(Wd/2+g)],[...p(-L/2-.4,Wd/2+g),zAt(Wd/2+g)]],TEJA,MID.teja,[n[0],n[1],2]);
  poly([[...p(-L/2,-Wd/2),H],[...p(L/2,-Wd/2),H],[...p(L/2,-Wd/2),zAt(-Wd/2)],[...p(-L/2,-Wd/2),zAt(-Wd/2)]],col,MID.cal,[-n[0],-n[1],0]);
  for(const sd of[1,-1])poly([[...p(sd*L/2,-Wd/2),H],[...p(sd*L/2,Wd/2),Math.min(H,zAt(Wd/2))],[...p(sd*L/2,-Wd/2),zAt(-Wd/2)]],col,MID.cal,[u[0]*sd,u[1]*sd,0]);
  if(g){const zt=zAt(Wd/2+g-.3);for(let s=-L/2+.5;s<=L/2-.3;s+=3.2){const q=p(s,Wd/2+g-.3);const q0=p(s-.13,Wd/2+g-.43),q1=p(s+.13,Wd/2+g-.17);prism([[q0[0],q0[1]],[...p(s+.13,Wd/2+g-.43)],[q1[0],q1[1]],[...p(s-.13,Wd/2+g-.17)]],0,zt-.25,'#5e4128',MID.madera);
    obox(p(s-.55,Wd/2+g-.3),p(s+.55,Wd/2+g-.3),.3,zt-.42,zt-.25,'#5e4128',MID.madera)}
   obox(p(-L/2-.4,Wd/2+g-.3),p(L/2+.4,Wd/2+g-.3),.3,zt-.25,zt-.05,'#5e4128',MID.madera);
   prism([p(-L/2-.4,Wd/2),p(L/2+.4,Wd/2),p(L/2+.4,Wd/2+g),p(-L/2-.4,Wd/2+g)],0,.18,'#a99b80',MID.piedra)}}
 else{prism(base,0,H,col,MID.cal,{topCol:'#cdc4b2'});pretil(base,H,o.pre||.8,.32)}
 prism([p(-L/2-.1,Wd/2-.1),p(L/2+.1,Wd/2-.1),p(L/2+.1,Wd/2+.12),p(-L/2-.1,Wd/2+.12)],0,.45,'#c9bea6',MID.piedra);
 const FS={f:()=>[Fac(...p(L/2,Wd/2),-u[0],-u[1],n[0],n[1]),L],b:()=>[Fac(...p(-L/2,-Wd/2),u[0],u[1],-n[0],-n[1]),L],r:()=>[Fac(...p(L/2,-Wd/2),n[0],n[1],u[0],u[1]),Wd],l:()=>[Fac(...p(-L/2,Wd/2),-n[0],-n[1],-u[0],-u[1]),Wd]};
 for(const k in(o.fac||{})){const d=o.fac[k],[F,len]=FS[k](),fl=d.floors||1,nb=d.n||Math.max(1,Math.floor(len/4.3)),bw=len/nb,hf=(d.H||H)/fl;
  if(d.pil)for(let i=0;i<=nb;i+=d.pil)F.pil(i*bw,.45,(d.H||H),.55,.15);
  for(let f=1;f<fl;f++)F.cornice(0,len,f*hf,.22);if(o.roof!=='gable'&&o.roof!=='mono')F.cornice(0,len,(d.H||H)-.35,.3);
  for(let i=0;i<nb;i++){const sc=(i+.5)*bw;const isDoor=d.doors==='alt'?i%3===1:(d.door!==undefined?i===d.door:i===(nb>>1));
   if(isDoor&&d.portal){F.box(sc-2.3,.45,sc+2.3,hf,0,.28,'#f1ebdd',MID.cal);for(const sd of[-1,1])F.box(sc+sd*2.3-.25,hf,sc+sd*2.3+.25,hf*fl-.35,0,.16,'#f1ebdd',MID.cal);F.door(sc,2.6,4.3,{arch:1,col:'#4d331f'});
    if(fl>1){F.box(sc-2.2,hf+.05,sc+2.2,hf+.4,.28,.6,'#ddd3bf',MID.cal);F.window(sc,hf+.45,1.8,2.7,{balc:1,shut:false})}
    const e=F.L(sc,0,.5);lat(e[0],e[1],hf*fl-1.3,[[0,0,0],[.1,.08,.08],[.5,.35,.35],[.9,.3,.3],[1,0,0]],(y2)=>y2>.5?'#b3242a':'#d4b24c',12,[1,1],0);continue}
   if(isDoor)F.door(sc,d.big?2.2:1.4,d.big?3.2:2.6,{col:d.big?'#4a3a2a':'#5a3d26'});else F.window(sc,1.2,1.2,1.8,{reja:d.reja!==false});
   for(let f=1;f<fl;f++)F.window(sc,f*hf+.4,1.25,2.5,{balc:!!d.balc})}}}
// Palacio: casa del virrey, Real Audiencia, oficinas y capilla (bloques del plano)
bld({c:[59,34.5],L:51,W:26,ang:90,H:10.2,fac:{f:{floors:2,n:12,portal:1,door:6,pil:2,balc:1},l:{floors:2,n:6,balc:1}}}); // ala grande (frente al patio de armas)
bld({c:[58,64],L:34,W:6.5,H:10.2,fac:{}});bld({c:[58,94],L:34,W:6,H:10.2,fac:{f:{floors:2,n:8}}});
bld({c:[43.5,79],L:24,W:5,ang:90,H:10.2,fac:{}});bld({c:[72.5,79],L:24,W:5,ang:90,H:10.2,fac:{b:{floors:2,n:5}}});
bld({c:[27.7,66.5],L:26.4,W:13,H:6.8,fac:{b:{floors:1,n:6,door:2,pil:1}}});bld({c:[27.7,87],L:26.4,W:4,H:6.8,fac:{}});
bld({c:[17.3,79],L:16,W:5.6,ang:90,H:6.8,fac:{}});bld({c:[38.6,79],L:16,W:4.8,ang:90,H:6.8,fac:{}});
// espadaña de la capilla sobre el frente del palacio
{const x=33,y=60;boxP(x-2.2,y-.4,6.8,x+2.2,y+.5,10.6,CALW,MID.cal);const F=Fac(x+2.2,y-.4,-1,0,0,-1);for(const s of[1.2,3.2]){F.arch(s,7.9,1.1,9.2,.02,'#211c18',0);F.ring(s,9.2,.55,.15,.05,'#cfc5b1',MID.piedra)}
 poly([[x-2.2,y-.4,10.6],[x+2.2,y-.4,10.6],[x,y-.4,11.8]],CALW,MID.cal,[0,-1,0]);poly([[x-2.2,y+.5,10.6],[x+2.2,y+.5,10.6],[x,y+.5,11.8]],CALW,MID.cal,[0,1,0]);
 for(const s of[1.2,3.2]){const q=F.L(s,0,-.45);lat(q[0],q[1],8.1,[[0,0,0],[.05,.32,.32],[.45,.3,.3],[.8,.22,.22],[.95,.13,.13],[1.05,0,0]],'#8a6a2a',10,[1,1],MID.hierro)}
 rod([x,y,11.8],[x,y,13.1],.06,HIER,MID.hierro,4);rod([x-.4,y,12.7],[x+.4,y,12.7],.05,HIER,MID.hierro,4)}
// Almacenes junto a la cortina norte
bld({c:[42.4,114.5],L:53.4,W:10.2,H:5.4,roof:'gable',fac:{b:{n:12,doors:'alt',big:1}}});
// Cajas Reales (Contaduría, Tesorería y depósito de caudales), paralelas a la cortina sur
bld({c:[32,6.9],L:41.5,W:8.9,ang:169.5,H:6.2,fac:{b:{n:9,doors:'alt',pil:1}}});
// cuerpos de guardia a los lados del portón, con galería hacia el patio
bld({c:[7.9,89],L:42,W:4.6,ang:-90,H:4.2,roof:'mono',gal:3,fac:{f:{n:9,doors:'alt'}}});
bld({c:[9.4,45.2],L:33,W:7.6,ang:-90,H:4.6,fac:{f:{n:8,doors:'alt'}}});
// cuarteles junto a la cortina del río
bld({c:[83.2,66.7],L:63.5,W:6.4,ang:90,H:4.4,roof:'mono',gal:0,fac:{f:{n:14,doors:'alt'}}});
bld({c:[80,8.6],L:16.2,W:12.7,ang:90,H:5.2,fac:{f:{n:4},r:{n:3}}});
// enlosado y camino
boxP(42.5,9,0,46,60,.07,'#b8ad98',MID.piedra);boxP(5.6,62.5,0,15,67.5,.06,'#b8ad98',MID.piedra);
// Aljibe
{const x=22,y=50;lat(x,y,0,[[0,1.35,1.35],[.85,1.3,1.3],[.85,1.45,1.45],[1.0,1.45,1.45],[1.0,1.0,1.0],[.8,1.0,1.0]],(y2,a,i)=>i>=2?'#c9bea6':CAL,20,[1,0],MID.cal);
 for(const sd of[-1,1])rod([x+sd*1.25,y,1],[x+sd*1.25,y,2.6],.05,HIER,MID.hierro,5);const n=10;for(let k=0;k<n;k++){const a0=k/n*Math.PI,a1=(k+1)/n*Math.PI;rod([x+1.25*Math.cos(a0),y,2.6+.9*Math.sin(a0)],[x+1.25*Math.cos(a1),y,2.6+.9*Math.sin(a1)],.045,HIER,MID.hierro,4)}
 lat(x,y,3.05,[[0,.18,.18],[.12,.18,.18]],'#5a3d26',10,[1,1],MID.madera);rod([x,y,3.1],[x,y,1.9],.01,'#8a7a5a',0,3);lat(x,y,1.45,[[0,.17,.17],[.42,.22,.22]],'#6b4a2c',10,[1,0],MID.madera)}
// Mástil
const MAST=[30,36];
{const[x,y]=MAST;boxP(x-.9,y-.9,0,x+.9,y+.9,.7,'#c9bea6',MID.piedra);lat(x,y,.7,[[0,.18,.18],[21,.08,.08],[21.2,.14,.14],[21.4,0,0]],'#d8cdb8',8,[1,1],MID.cal)}
// pilas de balas, barriles y cajones
function balls(x,y){for(let l=0;l<4;l++){const n=4-l;for(let i=0;i<n;i++)for(let j=0;j<n;j++){WG.sph(x+(i-(n-1)/2)*.24,.12+l*.19,-(y+(j-(n-1)/2)*.24),.12,cc('#2a2a2a'),6,1,me(MID.hierro))}}}
balls(14.5,18);balls(41,14);balls(16,104);balls(86,116);
function barrel(x,y,z=0){lat(x,y,z,[[0,.3,.3],[.45,.36,.36],[.9,.3,.3]],(y2)=>(Math.abs(y2-.08)<.04||Math.abs(y2-.82)<.04||Math.abs(y2-.3)<.03||Math.abs(y2-.6)<.03)?'#3a3a3a':'#7a5530',12,[1,1],MID.madera)}
for(const[x,y]of[[70,113],[70.8,113.6],[70,114.3],[44,20],[44.8,20.4],[44.2,21.2]])barrel(x,y);
for(const[x,y,s]of[[42,24,1.1],[43.2,24.2,.9]])boxP(x-s/2,y-.4,0,x+s/2,y+.4,.7,'#7a5a38',MID.madera);
// carreta en el patio
function carreta(x,y,ang,withOx){const ca=Math.cos(ang),sa=Math.sin(ang),T=(u,v)=>[x+ca*u-sa*v,y+sa*u+ca*v];
 obox(T(-2,0),T(2,0),1.6,1.25,1.4,'#6b4a2c',MID.madera);for(const v of[-.78,.78])obox(T(-2,v),T(2,v),.08,1.4,2.2,'#7a5a38',MID.madera);obox(T(2,0),T(-2,0),.08,1.4,2.2,'#7a5a38',MID.madera);
 for(let k=0;k<5;k++){const u=-1.8+k*.9;for(let j=0;j<6;j++){const a0=j/6*Math.PI,a1=(j+1)/6*Math.PI;rod([...T(u,-.8*Math.cos(a0)),2.2+.8*Math.sin(a0)],[...T(u,-.8*Math.cos(a1)),2.2+.8*Math.sin(a1)],.035,'#5a3d26',MID.madera,4)}}
 for(let j=0;j<6;j++){const a0=j/6*Math.PI,a1=(j+1)/6*Math.PI,v0=-.8*Math.cos(a0),v1=-.8*Math.cos(a1),z0=2.2+.8*Math.sin(a0),z1=2.2+.8*Math.sin(a1);poly([[...T(-1.9,v0),z0],[...T(1.9,v0),z0],[...T(1.9,v1),z1],[...T(-1.9,v1),z1]],'#c2a878',MID.tierra,[0,0,1])}
 for(const v of[-.95,.95]){const w=T(0,v);const n=14;const R=1.2;const G2=WG;for(let k=0;k<n;k++){const a0=k/n*6.2832,a1=(k+1)/n*6.2832;const p=(a,rr,dv)=>{const q=T(rr*Math.cos(a),v+dv);return[q[0],q[1],R+rr*Math.sin(a)]};rod(p(a0,R,0),p(a1,R,0),.07,'#4a3220',MID.madera,4)}
  for(let k=0;k<8;k++){const a=k/8*6.2832;const q=T(R*Math.cos(a),v);rod([w[0],w[1],R],[q[0],q[1],R+R*Math.sin(a)],.035,'#5a3d26',MID.madera,4)}lat(w[0],w[1],R-.15,[[0,.14,.14],[.3,.14,.14]],'#4a3220',8,[1,1],MID.madera)}
 rod([...T(0,-1.1),1.2],[...T(0,1.1),1.2],.07,'#4a3220',MID.madera,5);rod([...T(2,0),1.3],[...T(6.5,0),.8],.07,'#5a3d26',MID.madera,5);
 if(withOx)for(const v of[-.7,.7]){const o=T(5.6,v);WG.ell(o[0],1.15,-o[1],.42,.5,.95,cc('#6e4a30'),10,6,me(0));const hd=T(6.6,v);WG.ell(hd[0],1.2,-hd[1],.2,.24,.32,cc('#5a3a24'),8,6,me(0));for(const du of[-.6,.6])for(const dv of[-.25,.25]){const l=T(5.6+du,v+dv);rod([l[0],l[1],0],[l[0],l[1],.8],.08,'#5a3a24',0,4)}rod([...T(6.4,v-.25),1.45],[...T(6.4,v+.25),1.45],.05,'#e8e0c8',0,4)}}
carreta(38,18,0.4,false);

/* ---------- la plaza en 1806: Recova, Cabildo, Catedral y casas ----------
   Ejes (metros): la Recova corre sobre la línea de Defensa/Reconquista (x≈-116) y su arco central queda en el eje del portón del Fuerte (y=GC).
   Plaza Mayor (de la Victoria): x -245…-122; plaza del Fuerte: x -110…-36. Lado norte (calle Rivadavia): y=127; lado sur (Hipólito Yrigoyen): y=3.
   Fuentes: Recova de 1802-1804 con el Arco de los Virreyes y dos alas de once arcos; Cabildo de Blanqui con frente de unos sesenta metros,
   once arcos por planta y torre central (fotografía de 1852); Catedral sin el pórtico, que se empezó en 1822. */
const RC='#ece4d3',RCD='#d6ccb8',RIN='#9c8f7c',RINC='#857866';
// arquería real: pilares, enjutas, intradós, galería con techo, muro del fondo y puertas
function arcade(F,s0,n,mod,span,spring,H,gd,hb=0,o={}){const r=span/2,wt=o.wt||.75,hc=spring+r+.3,col=o.col||RC;
 for(let k=0;k<n;k++){const sc=s0+(k+.5)*mod;
  F.box(sc-mod/2,hb,sc-r,hb+spring,-wt,0,col,MID.cal);F.box(sc+r,hb,sc+mod/2,hb+spring,-wt,0,col,MID.cal);
  F.box(sc-mod/2-.02,hb,sc-r,hb+.55,-wt-.02,.04,RCD,MID.cal);F.box(sc+r,hb,sc+mod/2+.02,hb+.55,-wt-.02,.04,RCD,MID.cal);
  F.box(sc-r-.12,hb+spring-.18,sc-r,hb+spring,-wt,.06,RCD,MID.cal);F.box(sc+r,hb+spring-.18,sc+r+.12,hb+spring,-wt,.06,RCD,MID.cal);
  F.spandrel(sc,hb+spring,r,hb+H,0,col,MID.cal);F.spandrel(sc,hb+spring,r,hb+hc,-wt,RIN,MID.cal);
  F.ring(sc,hb+spring,r,.2,.05,RCD,MID.cal);
  const N=12;for(let j=0;j<N;j++){const a0=j/N*Math.PI,a1=(j+1)/N*Math.PI,P=(a,d)=>F.L(sc+r*Math.cos(a),hb+spring+r*Math.sin(a),d),am=(a0+a1)/2;
   const c=F.L(sc,hb+spring,0),m=F.L(sc+r*Math.cos(am),hb+spring+r*Math.sin(am),0);poly([P(a0,0),P(a1,0),P(a1,-wt),P(a0,-wt)],RIN,MID.cal,[c[0]-m[0],c[1]-m[1],c[2]-m[2]])}
  if(o.doors!==false){F.rect(sc-.62,hb,sc+.62,hb+2.5,-gd+.03,'#3b2c1e',MID.madera);F.box(sc-.74,hb,sc-.62,hb+2.6,-gd,-gd+.08,RINC,MID.cal);F.box(sc+.62,hb,sc+.74,hb+2.6,-gd,-gd+.08,RINC,MID.cal);F.box(sc-.74,hb+2.5,sc+.74,hb+2.62,-gd,-gd+.08,RINC,MID.cal)}
  if(o.rail){F.bars(sc-r,sc+r,hb,hb+1.0,9,-.15,'#2a2a2a');rod(F.L(sc-r,hb+1,-.15),F.L(sc+r,hb+1,-.15),.03,'#2a2a2a',MID.hierro,4)}}
 const L0=s0,L1=s0+n*mod;
 poly([F.L(L0,hb+hc,-wt),F.L(L1,hb+hc,-wt),F.L(L1,hb+hc,-gd),F.L(L0,hb+hc,-gd)],RINC,MID.cal,[0,0,-1]);
 F.rect(L0,hb,L1,hb+hc,-gd,RIN,MID.cal);
 F.box(L0,hb,L1,hb+.12,-gd,-wt*.5,'#a8957a',MID.piedra)}
function crown(F,sc,hw,z0,rise,d0,d1,col){// remate curvo (frontón de arco rebajado) extruido entre d0 y d1
 const N=14,P=(i,d)=>{const t=i/N,s=sc-hw+2*hw*t;return F.L(s,z0+rise*Math.sin(t*Math.PI),d)};
 for(let i=0;i<N;i++){for(const d of[d0,d1])poly([F.L(sc-hw+2*hw*i/N,z0,d),F.L(sc-hw+2*hw*(i+1)/N,z0,d),P(i+1,d),P(i,d)],col,MID.cal,d===d1?[...F.L(0,0,1).slice(0,2).map((v,k)=>v-F.L(0,0,0)[k]),0]:[...F.L(0,0,-1).slice(0,2).map((v,k)=>v-F.L(0,0,0)[k]),0]);
  poly([P(i,d0),P(i+1,d0),P(i+1,d1),P(i,d1)],col,MID.cal,[0,0,1])}}
/* --- Recova --- */
const RX0=-122,RX1=-110,RY0=8,RY1=122,RH=5.8,RG=3.6,AW=6;
{const wings=[[RY0,GC-AW],[GC+AW,RY1]];
 for(const[y0,y1]of wings){const L=y1-y0,n=11,mod=L/n;
  const E=Fac(RX1,y0,0,1,1,0),W=Fac(RX0,y1,0,-1,-1,0);
  for(const F of[E,W]){arcade(F,0,n,mod,2.9,3.0,RH,RG);F.cornice(0,L,RH-.35,.3)}
  boxP(RX0+RG,y0,0,RX1-RG,y1,RH,RCD,MID.cal,{noTop:1});
  boxP(RX0,y0,RH,RX1,y1,RH+.3,RC,MID.cal,{topCol:'#c9bfac'});
  pretil([[RX0,y0],[RX1,y0],[RX1,y1],[RX0,y1]],RH+.3,.75,.3,RC);
  for(let k=0;k<=n;k++)for(const x of[RX0,RX1])boxP(x-.2,y0+k*mod-.2,RH+.3,x+.2,y0+k*mod+.2,RH+1.35,RC,MID.cal);
  for(const y of[y0,y1]){if(Math.abs(y-GC)<AW+.1)continue;boxP(RX0,y-(y===y0?0:.7),0,RX1,y+(y===y0?.7:0),RH,RC,MID.cal,{noTop:1});
   const F=y===y0?Fac(RX0,y0,1,0,0,-1):Fac(RX1,y1,-1,0,0,1);F.door(6,1.6,3,{arch:1,col:'#4d331f'});F.cornice(0,12,RH-.35,.3)}}
 // Arco de los Virreyes
 const x0=RX0-.7,x1=RX1+.7,ya=GC-AW,yb=GC+AW,r=2.9,sp=4.5,HB=9.4;
 boxP(x0,ya,0,x1,GC-r,HB,RC,MID.cal,{noTop:1});boxP(x0,GC+r,0,x1,yb,HB,RC,MID.cal,{noTop:1});
 boxP(x0,GC-r,sp+r+.6,x1,GC+r,HB,RC,MID.cal,{noTop:1,bottom:1});
 boxP(x0-.05,ya-.05,HB,x1+.05,yb+.05,HB+.35,RCD,MID.cal,{topCol:'#c9bfac'});
 for(let j=0;j<14;j++){const a0=j/14*Math.PI,a1=(j+1)/14*Math.PI,Q=(a,x)=>[x,GC+r*Math.cos(a),sp+r*Math.sin(a)],am=(a0+a1)/2;poly([Q(a0,x0),Q(a1,x0),Q(a1,x1),Q(a0,x1)],RIN,MID.cal,[0,-Math.cos(am),-Math.sin(am)])}
 for(const[ox,oy,uy,nx]of[[x1,ya,1,1],[x0,yb,-1,-1]]){const F=Fac(ox,oy,0,uy,nx,0),c=AW;
  F.spandrel(c,sp,r,sp+r+.6,0,RC,MID.cal);F.ring(c,sp,r,.45,.08,RCD,MID.cal);F.box(c-.4,sp+r-.2,c+.4,sp+r+.75,-.02,.2,RCD,MID.cal);
  for(const s of[.45,1.65,AW*2-2.35,AW*2-1.15])F.box(s,0,s+.7,HB-.7,-.02,.28,'#f1ead9',MID.cal),F.box(s-.12,0,s+.82,.7,-.02,.36,RCD,MID.cal);
  F.box(0,sp-.2,c-r,sp+.05,-.02,.2,RCD,MID.cal);F.box(c+r,sp-.2,AW*2,sp+.05,-.02,.2,RCD,MID.cal);
  F.box(-.1,HB-.75,AW*2+.1,HB-.45,-.02,.32,RCD,MID.cal);F.cornice(0,AW*2,HB-.45,.38);
  F.box(1.3,HB+.35,AW*2-1.3,HB+1.6,-.4,0,RC,MID.cal);crown(F,c,AW-1.3,HB+1.6,1.25,-.4,0,RC);
  F.rect(c-1.6,HB+.55,c+1.6,HB+1.45,.01,'#ddd3bf',MID.cal)}
 boxP(x0+.4+.0,GC-AW+1.3,HB+.35,x1-.4,GC+AW-1.3,HB+1.6,RC,MID.cal);
 {const F=Fac(x1,ya,0,1,1,0);crown(F,AW,AW-1.3,HB+1.6,1.25,-(x1-x0)+.4,-.4,RC)}
 finial((x0+x1)/2,GC,HB+2.85,1.6);for(const y of[ya+.6,yb-.6])for(const x of[x0+.6,x1-.6])finial(x,y,HB+.35,1.3)}
/* --- Cabildo (frente de 60 m sobre la plaza, once arcos por planta, torre central) --- */
const CBX=-255,CBY0=35,CBY1=95;
{const D=14,G1=4,TW=4.6,y0=CBY0,y1=CBY1,yc=(y0+y1)/2,H1=5.2,H2=10.2;
 boxP(CBX-D,y0,0,CBX-G1,y1,H2,RC,MID.cal,{noTop:1});gable(CBX-D,y0,CBX,y1,H2,H2+2.6,TEJA,'y',.7);
 boxP(CBX-G1,y0,H1-.15,CBX,y1,H1+.2,RCD,MID.cal);
 for(const[ya,yb]of[[y0,yc-TW],[yc+TW,y1]]){const F=Fac(CBX,ya,0,1,1,0),L=yb-ya,mod=L/5;
  arcade(F,0,5,mod,3.1,2.6,H1,G1,0,{});arcade(F,0,5,mod,3.1,2.4,H2-H1,G1,H1,{rail:1});
  F.box(0,H1-.25,L,H1+.05,-.02,.55,RCD,MID.cal);F.cornice(0,L,H2-.4,.35);
  for(let k=0;k<=5;k++){F.box(k*mod-.25,0,k*mod+.25,H1-.3,-.02,.12,'#f1ead9',MID.cal);F.box(k*mod-.25,H1+.05,k*mod+.25,H2-.45,-.02,.12,'#f1ead9',MID.cal)}
  boxP(CBX-G1,ya-(ya===y0?0:.01),0,CBX+.01,ya+.6,H2,RC,MID.cal,{noTop:1});boxP(CBX-G1,yb-.6,0,CBX+.01,yb,H2,RC,MID.cal,{noTop:1});
  rod(F.L(0,H1+1.05,.5),F.L(L,H1+1.05,.5),.035,'#2a2a2a',MID.hierro,4)}
 // cuerpo central
 const tx0=CBX-D+1,tx1=CBX+.8;boxP(tx0,yc-TW,0,tx1,yc+TW,H2+1.2,RC,MID.cal,{noTop:1});
 {const F=Fac(tx1,yc-TW,0,1,1,0),c=TW;F.door(c,2.6,4.4,{arch:1,col:'#4a3220'});
  F.box(c-2.2,H1+.15,c+2.2,H1+.3,0,.6,RCD,MID.piedra);F.window(c,H1+.3,1.7,2.3,{balc:1,shut:false});
  for(const s of[.4,1.2,2*TW-1.6,2*TW-.8])F.box(s,0,s+.45,H2+.6,-.02,.22,'#f1ead9',MID.cal);
  F.box(-.1,H2+.6,2*TW+.1,H2+.9,-.02,.38,RCD,MID.cal);F.box(-.15,H2+.9,2*TW+.15,H2+1.2,-.02,.48,'#e4dccb',MID.cal);
  F.box(.9,H2+1.2,2*TW-.9,H2+2.0,-.5,0,RC,MID.cal);crown(F,c,TW-.9,H2+2.0,.9,-.5,0,RC)}
 boxP(tx0,yc-TW+.9,H2+1.2,tx1-.5,yc+TW-.9,H2+2.0,RC,MID.cal);
 for(const y of[yc-TW+.3,yc+TW-.3])finial(tx1-.3,y,H2+1.2,1.4);
 // torre
 const tcx=CBX-4.2,S=3.1,T0=H2+1.2,T1=T0+7.5,T2=T1+4.2;
 boxP(tcx-S,yc-S,T0,tcx+S,yc+S,T1,RC,MID.cal,{noTop:1});boxP(tcx-S-.15,yc-S-.15,T1,tcx+S+.15,yc+S+.15,T1+.35,RCD,MID.cal);
 boxP(tcx-S+.2,yc-S+.2,T1+.35,tcx+S-.2,yc+S-.2,T2,RC,MID.cal,{noTop:1});boxP(tcx-S,yc-S,T2,tcx+S,yc+S,T2+.4,RCD,MID.cal,{topCol:'#c9bfac'});
 for(const[ox,oy,ux,uy,nx,ny]of[[tcx+S,yc-S,0,1,1,0],[tcx-S,yc+S,0,-1,-1,0],[tcx+S,yc+S,-1,0,0,1],[tcx-S,yc-S,1,0,0,-1]]){const F=Fac(ox,oy,ux,uy,nx,ny);
  F.window(S,T0+1.2,1.0,1.6,{shut:false,reja:1});
  if(nx>0){const cp=F.L(S,T0+5.1,.05);const N=16;for(let j=0;j<N;j++){const a0=j/N*6.2832,a1=(j+1)/N*6.2832;poly([F.L(S,T0+5.1,.06),F.L(S+.85*Math.cos(a0),T0+5.1+.85*Math.sin(a0),.06),F.L(S+.85*Math.cos(a1),T0+5.1+.85*Math.sin(a1),.06)],'#f3efe4',0,[1,0,0])}
   F.ring(S,T0+5.1-.85,.85,.12,.07,'#3a3a3a',MID.hierro);F.ring(S,T0+5.1,.85,.12,.07,'#3a3a3a',MID.hierro);
   const h=(a,l)=>rod(F.L(S,T0+5.1,.1),F.L(S+l*Math.cos(a),T0+5.1+l*Math.sin(a),.1),.035,'#1a1a1a',MID.hierro,4);h(1.2,.5);h(-.3,.7)}
  else F.rect(S-.4,T0+4.6,S+.4,T0+5.6,.01,'#d9d0bd',MID.cal);
  F.arch(S,T1+.6,2.0,T2-1.3,.02,'#1e1a16',0);F.ring(S,T2-1.3,1.0,.18,.06,RCD,MID.cal);F.bars(S-1,S+1,T1+.6,T1+1.5,6,.1,'#2a2a2a')}
 for(const sx of[-1,1])for(const sy of[-1,1]){finial(tcx+sx*(S-.25),yc+sy*(S-.25),T2+.4,1.5)}
 lat(tcx,yc,T2+.4,[[0,2.7,2.7],[.3,2.7,2.7],[.35,2.5,2.5],[1.4,2.25,2.25],[2.3,1.6,1.6],[2.9,.8,.8],[3.15,.25,.25],[3.2,0,0]],(y)=>y<.35?RCD:'#c98a5a',18,[1,1],MID.cal);
 lat(tcx,yc,T2+3.6,[[0,.18,.18],[.3,.24,.24],[.5,.12,.12],[.7,.18,.18],[.85,.05,.05]],'#c9bfac',10,[1,1],MID.cal);
 rod([tcx,yc,T2+4.4],[tcx,yc,T2+5.9],.05,HIER,MID.hierro,4);rod([tcx,yc-.45,T2+5.4],[tcx,yc+.45,T2+5.4],.05,HIER,MID.hierro,4)}
/* --- Catedral, todavía sin el pórtico de columnas (se empezó en 1822) --- */
{const cx0=-200,cx1=-168,fy=137,ny=222,cxm=(cx0+cx1)/2,HN=17;
 boxP(cx0+4,fy,0,cx1-4,ny,HN,RC,MID.cal,{noTop:1});gable(cx0+4,fy+1,cx1-4,ny,HN,HN+4.5,TEJA,'y',.4);
 for(const sx of[cx0,cx1-4])boxP(sx,fy+1,0,sx+4,ny,11,RC,MID.cal,{topCol:'#c9bfac'});
 for(const sx of[cx0,cx1-7])boxP(sx,fy+52,0,sx+7,fy+70,HN,RC,MID.cal,{noTop:1}),gable(sx,fy+52,sx+7,fy+70,HN,HN+3,TEJA,'x',.3);
 // frente liso, sin terminar: muro alto con ladrillo a la vista en partes
 boxP(cx0,fy-.6,0,cx1,fy+1,HN+3.2,RC,MID.calL,{topCol:'#bfb4a0'});
 {const F=Fac(cx0,fy-.6,1,0,0,-1),W=cx1-cx0,c=W/2;F.door(c,3.4,7.2,{arch:1,col:'#4a3220',frame:'#d9d0bd'});F.door(c-9,2.2,5.2,{arch:1,col:'#4a3220',frame:'#d9d0bd'});F.door(c+9,2.2,5.2,{arch:1,col:'#4a3220',frame:'#d9d0bd'});
  F.window(c,10.2,2.0,3.0,{shut:false});for(const s of[c-9,c+9])F.window(s,8.6,1.4,2.2,{shut:false});
  F.cornice(0,W,11,.3);F.cornice(0,W,HN+2.9,.35);for(const s of[0,4,W-4,W])F.pil(s,0,HN+2.9,.8,.18);
  boxP(cx0+7,fy-2.6,0,cx1-7,fy-.6,.45,'#b9ad96',MID.piedra);boxP(cx0+7.5,fy-1.6,.45,cx1-7.5,fy-.6,.9,'#b9ad96',MID.piedra)}
 // cúpula sobre el crucero
 const dy=fy+61,R=6.8,Z0=HN+1;lat(cxm,dy,Z0,[[0,R+.3,R+.3],[6.2,R+.3,R+.3],[6.5,R+.6,R+.6],[6.9,R+.6,R+.6],[7.0,R,R]],(y)=>y>6.1?RCD:RC,24,[1,0],MID.cal);
 for(let k=0;k<16;k++){const a=k/16*6.2832;boxP(cxm+Math.cos(a)*(R+.3)-.25,dy+Math.sin(a)*(R+.3)-.25,Z0,cxm+Math.cos(a)*(R+.3)+.25,dy+Math.sin(a)*(R+.3)+.25,Z0+6.2,'#f1ead9',MID.cal)}
 for(let k=0;k<8;k++){const a=(k+.5)/8*6.2832;const F=Fac(cxm+Math.cos(a)*(R+.32)-Math.sin(a)*.9,dy+Math.sin(a)*(R+.32)+Math.cos(a)*.9,Math.sin(a),-Math.cos(a),Math.cos(a),Math.sin(a));F.arch(.9,Z0+2.2,1.2,Z0+4.2,.01,'#2a2420',0)}
 lat(cxm,dy,Z0+7,[[0,R,R],[1.6,R*.96,R*.96],[3.6,R*.82,R*.82],[5.4,R*.6,R*.6],[6.8,R*.32,R*.32],[7.3,1.3,1.3],[7.35,0,0]],(y)=>'#b9a083',28,[0,1],MID.cal);
 for(let k=0;k<12;k++){const a=k/12*6.2832;for(let j=0;j<6;j++){const t0=j/6,t1=(j+1)/6,rr=t=>R*Math.cos(t*1.38)+.06,zz=t=>Z0+7+7.3*Math.sin(t*1.38);rod([cxm+Math.cos(a)*rr(t0),dy+Math.sin(a)*rr(t0),zz(t0)],[cxm+Math.cos(a)*rr(t1),dy+Math.sin(a)*rr(t1),zz(t1)],.12,'#d9cdb6',MID.cal,4)}}
 lat(cxm,dy,Z0+14.3,[[0,1.4,1.4],[.25,1.4,1.4],[.3,1.1,1.1],[2.2,1.1,1.1],[2.4,1.35,1.35],[2.6,1.35,1.35],[3.6,.5,.5],[4.0,.12,.12],[4.1,0,0]],(y)=>y>2.3?'#b9a083':RC,12,[1,1],MID.cal);
 rod([cxm,dy,Z0+18.3],[cxm,dy,Z0+20.3],.06,HIER,MID.hierro,4);rod([cxm,dy-.5,Z0+19.6],[cxm,dy+.5,Z0+19.6],.06,HIER,MID.hierro,4)}
// manzanas de casas
seed=23;
function house(x0,y0,x1,y1,face,H,roof,o={}){// face: 'S','N','E','W'
 boxP(x0,y0,0,x1,y1,H,o.col||(rnd()<.5?'#efe7d6':'#e9dfc9'),rnd()<.25?MID.calL:MID.cal,{noTop:roof==='teja',topCol:'#c9bfac'});
 if(roof==='teja'){if(x1-x0>y1-y0)gable(x0,y0,x1,y1,H,H+2,TEJA,'x',.35);else gable(x0,y0,x1,y1,H,H+2,TEJA,'y',.35)}else pretil([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],H,.5,.25);
 if(o.lite===2){const mx=(x0+x1)/2,my=(y0+y1)/2;if(face==='S')boxP(mx-.7,y0-.05,0,mx+.7,y0+.02,2.5,'#4d3a28',MID.madera);else if(face==='N')boxP(mx-.7,y1-.02,0,mx+.7,y1+.05,2.5,'#4d3a28',MID.madera);else if(face==='E')boxP(x1-.02,my-.7,0,x1+.05,my+.7,2.5,'#4d3a28',MID.madera);else boxP(x0-.05,my-.7,0,x0+.02,my+.7,2.5,'#4d3a28',MID.madera);return}
 let F,len;if(face==='S'){F=Fac(x0,y0,1,0,0,-1);len=x1-x0}else if(face==='N'){F=Fac(x1,y1,-1,0,0,1);len=x1-x0}else if(face==='E'){F=Fac(x1,y0,0,1,1,0);len=y1-y0}else{F=Fac(x0,y1,0,-1,-1,0);len=y1-y0}
 const two=H>7.5,nw=o.lite?Math.max(1,Math.floor(len/6.5)):Math.max(1,Math.floor(len/4.5));for(let k=0;k<nw;k++){const sc=(k+.5)*len/nw;if(k===(nw>>1))F.door(sc,1.4,2.7,{col:pick(['#5a3d26','#3f4f3a','#4d331f'])});else F.window(sc,1.2,1.1,1.6,o.lite?{shut:false,reja:false}:{shut:rnd()<.6,shutC:pick(['#4f5e45','#5a3d26','#3f5266']),reja:rnd()<.5});
  if(two)F.window(sc,H/2+.9,1.0,1.8,o.lite?{shut:false}:{balc:rnd()<.6,shut:rnd()<.5,shutC:pick(['#4f5e45','#3f5266'])})}
 if(two)F.cornice(0,len,H/2+.5,.2);F.box(-.02,0,len+.02,.35,0,.06,'#cfc4ae',MID.cal)}
function block(x0,y0,x1,y1,o={}){const dep=12;
 for(const[face]of[['S'],['N'],['E'],['W']]){let a=face==='S'||face==='N'?x0:y0,b=face==='S'||face==='N'?x1:y1;let t=a+(face==='E'||face==='W'?dep:0);const end=b-(face==='E'||face==='W'?dep:0);
  if(o.skip&&o.skip.includes(face))continue;
  while(t<end-3){const w=Math.min(end-t,7+rnd()*7);const tall=(o.tall&&o.tall.includes(face))?rnd()<.6:rnd()<.12;const H=3.8+rnd()*2.2+(tall?4.2:0),roof=rnd()<.35?'teja':'azotea';
   if(face==='S')house(t,y0,t+w,y0+dep,'S',H,roof);else if(face==='N')house(t,y1-dep,t+w,y1,'N',H,roof);else if(face==='E')house(x1-dep,t,x1,t+w,'E',H,roof);else house(x0,t,x0+dep,t+w,'W',H,roof);t+=w}}}
// lado norte (Rivadavia): «algunas buenas casas»; lado sur: tiendas bajas
block(-350,137,-212,247,{tall:['S']});block(-111,137,-40,247,{tall:['S']});
{let t=-166;while(t<-122){const w=Math.min(-122-t,8+rnd()*5);house(t,137,t+w,149,'S',rnd()<.6?8.6:5,rnd()<.4?'teja':'azotea');t+=w}}
block(-245,-117,-121,-7,{});block(-111,-117,-40,-7,{});block(-362,-117,-255,-7,{});
block(-480,3,-372,127,{});block(-362,137,-255,247,{});
// a los costados del Cabildo, sobre la misma línea
{let t=3;while(t<CBY0-1){const w=Math.min(CBY0-t,7+rnd()*5);house(CBX-12,t,CBX,t+w,'E',4.4+rnd()*1.8,'teja');t+=w}t=CBY1;while(t<127-1){const w=Math.min(127-t,7+rnd()*5);house(CBX-12,t,CBX,t+w,'E',4.4+rnd()*1.8,'teja');t+=w}}

// ---------- el resto de la ciudad: manzanas cada vez menos edificadas al alejarse del centro, como en el plano británico de 1807 ----------
{seed=57;const CX=-180,CY=65;
 const tapia=(x0,y0,x1,y1)=>boxP(x0,y0,0,x1,y1,2.3,'#e3d9c4',MID.cal,{topCol:'#cfc4ae'});
 const tree=(x,y,k=1)=>{rod([x,y,0],[x,y,2.4*k],.18*k,'#5a4330',MID.madera,5);WG.sph(x,3.4*k,-y,(1.8+rnd()*.8)*k,cc(pick(['#56703a','#4c6634','#637a40','#5b7a3a'])),7,.8,me(MID.pasto))};
 const huerta=(x0,y0,x1,y1)=>{for(let y=y0;y<y1;y+=2.2)boxP(x0,y,0,x1,y+1.1,.25,pick(['#6b7a3a','#7d8a44','#5f6e34']),MID.pasto)};
 function side(x0,y0,x1,y1,face,dep,gap,lvl){const along=face==='S'||face==='N';let t=along?x0:y0+dep;const end=along?x1:y1-dep;
  while(t<end-3){const w=Math.min(end-t,7+rnd()*7);const H=lvl>=2?3.8+rnd()*1.8+(rnd()<.08?4.2:0):3.6+rnd()*1.0,roof=rnd()<.4?'teja':'azotea';
   if(rnd()<gap){if(face==='S')tapia(t,y0,t+w,y0+.45);else if(face==='N')tapia(t,y1-.45,t+w,y1);else if(face==='E')tapia(x1-.45,t,x1,t+w);else tapia(x0,t,x0+.45,t+w)}
   else{const LT={lite:lvl>=3?1:2};if(face==='S')house(t,y0,t+w,y0+dep,'S',H,roof,LT);else if(face==='N')house(t,y1-dep,t+w,y1,'N',H,roof,LT);else if(face==='E')house(x1-dep,t,x1,t+w,'E',H,roof,LT);else house(x0,t,x0+dep,t+w,'W',H,roof,LT)}t+=w}}
 function wallSide(x0,y0,x1,y1,face,dots){const along=face==='S'||face==='N';const a=along?x0:y0,b=along?x1:y1;for(let t=a;t<b-1;t+=dots?9:200){const e=Math.min(b,t+(dots?5:b-a));if(face==='S')tapia(t,y0,e,y0+.45);else if(face==='N')tapia(t,y1-.45,e,y1);else if(face==='E')tapia(x1-.45,t,x1,e);else tapia(x0,t,x0+.45,e)}}
 function cityBlock(x0,y0,x1,y1,lvl,skip=[]){const cx=(x0+x1)/2,cy=(y0+y1)/2;const toC=[Math.abs(cx-CX)>Math.abs(cy-CY)?(cx<CX?'E':'W'):(cy<CY?'N':'S'),Math.abs(cx-CX)>Math.abs(cy-CY)?(cy<CY?'N':'S'):(cx<CX?'E':'W')];
  for(const f of['S','N','E','W']){if(skip.includes(f))continue;
   if(lvl>=2)side(x0,y0,x1,y1,f,12,lvl>=3?.04:.14,lvl);
   else if(lvl===1){if(toC.includes(f))side(x0,y0,x1,y1,f,11,.35,1);else wallSide(x0,y0,x1,y1,f,false)}
   else{if(f===toC[0]&&rnd()<.8){const L=(f==='S'||f==='N')?x1-x0:y1-y0;const s0=rnd()<.5?0:L-14;if(f==='S')house(x0+s0,y0,x0+s0+14,y0+11,'S',3.8,'teja',{lite:2});else if(f==='N')house(x0+s0,y1-11,x0+s0+14,y1,'N',3.8,'teja',{lite:2});else if(f==='E')house(x1-11,y0+s0,x1,y0+s0+14,'E',3.8,'teja',{lite:2});else house(x0,y0+s0,x0+11,y0+s0+14,'W',3.8,'teja',{lite:2})}wallSide(x0,y0,x1,y1,f,true)}}
  flat([[x0+12.5,y0+12.5],[x1-12.5,y0+12.5],[x1-12.5,y1-12.5],[x0+12.5,y1-12.5]],.012,pick(['#8a8258','#857f55','#8f8660']),MID.tierra);
  const nt=lvl>=2?2:lvl===1?5:7;for(let k=0;k<nt;k++)tree(x0+18+rnd()*(x1-x0-36),y0+18+rnd()*(y1-y0-36),.85+rnd()*.4);
  if(lvl<=1){const hx=x0+20+rnd()*(x1-x0-60),hy=y0+20+rnd()*(y1-y0-60);huerta(hx,hy,hx+22,hy+18)}}
 const COLS=[[-111,-40],[-245,-121],[-362,-255],[-480,-372],[-598,-490],[-716,-608],[-834,-726],[-952,-844],[-30,130]];
 const ROWS=[[3,127],[137,247],[257,367],[377,487],[497,607],[617,727],[-117,-7],[-237,-127],[-357,-247],[-477,-367],[-597,-487]];
 const USED=[[-350,137,-212,247],[-111,137,-40,247],[-245,-117,-121,-7],[-111,-117,-40,-7],[-362,-117,-255,-7],[-480,3,-372,127],[-362,137,-255,247],[-245,137,-121,247],[-245,3,-121,127],[-111,3,-40,127]];
 const ov=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
 // la manzana del Cabildo: casas por detrás y a los costados
 cityBlock(-362,3,-270,127,3,['E']);
 for(const[cx0,cx1]of COLS)for(const[ry0,ry1]of ROWS){let y0=ry0,y1=ry1;
  if(cx0===-30){if(y1>-61&&y0<166){if(y0>=137)y0=176;else if(y1<=-7)y1=-71;else continue}}
  const R=[cx0,y0,cx1,y1];if(USED.some(u=>ov(R,u)))continue;
  const d=Math.hypot((cx0+cx1)/2-CX,(y0+y1)/2-CY);const lvl=d<300?3:d<470?2:d<680?1:d<900?0:-1;if(lvl<0)continue;
  cityBlock(cx0,y0,cx1,y1,lvl)}
 // torres y cúpulas de las iglesias que se veían desde la plaza (ubicación aproximada)
 const church=(x,y,h)=>{boxP(x-7,y-16,0,x+7,y+16,11,'#e6dcc6',MID.cal,{topCol:'#cdc4b2'});boxP(x-3,y+12,11,x+3,y+18,h-6,'#ece3d0',MID.cal);boxP(x-2.6,y+12.4,h-6,x+2.6,y+17.6,h-2.5,'#e4dac4',MID.cal);lat(x,y+15,h-2.5,[[0,2.4,2.4],[2.2,1.6,1.6],[3.6,.4,.4],[4,0,0]],'#b9ab8e',10,[1,1],MID.cal);WG.sph(x,12.5,-(y-6),5.2,cc('#c9bba0'),12,.7,me(MID.cal));rod([x,y+15,h+1.4],[x,y+15,h+3],.08,'#d8cdb8',MID.cal,4)};
 church(-75,-62,27);church(-72,-180,25);church(-305,-60,26);church(-60,196,24);
 // árboles en los patios de las manzanas del centro
 for(const u of USED.slice(0,7))for(let k=0;k<2;k++)tree(u[0]+20+rnd()*(u[2]-u[0]-40),u[1]+20+rnd()*(u[3]-u[1]-40),.9)}
// suelo de la plaza: huellas de carretas y charcos
seed=31;for(let k=0;k<22;k++){const x=-240+rnd()*200,y=8+rnd()*112;if(x>RX0-2&&x<RX1+2||Math.hypot(x+97,y-62.5)<14)continue;const r=.8+rnd()*2;const P=[];for(let j=0;j<14;j++){const a=j/14*6.2832;const q=.8+.25*Math.sin(a*3+k);P.push([x+Math.cos(a)*r*q,y+Math.sin(a)*r*.6*q])}flat(P,.012,'#8a7a5c',MID.tierra)}
for(const yy of[GC-1.1,GC+1.1])obox([-245,yy],[-36,yy],.5,.008,.012,'#8c7856',MID.tierra);

/* ---------- bote en el río ---------- */
{const x=235,y=40,z=-5;const R=[];for(let k=0;k<=6;k++){const t=k/6*Math.PI/2;R.push([-Math.cos(t)*.75,Math.sin(t)*1.5+.001,Math.sin(t)*3.9+.001])}
 WG.lathe(x,z+.45,-y,R.map(([yy,rz,rx])=>[yy,rx,rz]),'#5e4128',14,[0,0],me(MID.madera));
 boxP(x-3.2,y-1.0,z+.02,x+3.2,y+1.0,z+.14,'#7a5a38',MID.madera);
 for(const u of[-1.6,0,1.6])boxP(x+u-.18,y-1.3,z+.32,x+u+.18,y+1.3,z+.4,'#7a5a38',MID.madera);
 for(const sd of[-1,1]){rod([x-.8,y+sd*1.4,z+.5],[x+.6,y+sd*3.4,z-.2],.04,'#c2a070',MID.madera,4)}}

/* ---------- muelle, al norte del Fuerte (referencia 10 del plano británico) ---------- */
{const y0=222,y1=229,zt=-3.4;poly([[140,y0,0],[152,y0,zt],[152,y1,zt],[140,y1,0]],'#a89c84',MID.piedra,[0,0,1]);
 for(const yy of[y0,y1])poly([[140,yy,0],[152,yy,zt],[152,yy,-5],[140,yy,-5]],'#9a8c72',MID.piedra,[0,yy===y0?-1:1,0]);
 boxP(152,y0,-5.3,330,y1,zt,'#9a8c72',MID.piedra,{topCol:'#b3a68c'});boxP(326,y0-4,-5.3,338,y1+4,zt+.2,'#9a8c72',MID.piedra,{topCol:'#b3a68c'});
 for(let x=160;x<330;x+=8)for(const yy of[y0+.3,y1-.3])lat(x,yy,zt,[[0,.18,.18],[.7,.15,.15],[.8,.2,.2]],'#5a4a3a',8,[1,1],MID.madera);
 for(let x=154;x<330;x+=24)obox([x,y0+.2],[x+20,y0+.2],.25,zt,zt+.6,'#a2947a',MID.piedra),obox([x,y1-.2],[x+20,y1-.2],.25,zt,zt+.6,'#a2947a',MID.piedra);
 barrel(300,y0+2.5,zt);barrel(301,y0+3.3,zt);barrel(318,y1-2,zt);boxP(290,y0+1.5,zt,292,y0+3,zt+.8,'#7a5a38',MID.madera);}
/* ---------- barcos en el río (aguas marrones) ---------- */
function shipM(x,y,ang,L,nm,flag){const ca=Math.cos(ang),sa=Math.sin(ang),T=(u,v)=>[x+ca*u-sa*v,y+sa*u+ca*v];const Z0=-5,B=L*.14,D=L*.11,fb=L*.055;
 const st=[];for(let k=0;k<=14;k++){const u=-L/2+L*k/14,f=(u+L/2)/L;const b=B*Math.pow(Math.max(0,1-Math.pow(Math.abs(u/(L/2)),f>.5?1.7:3.2)),.5)*(f<.08?.75:1);st.push([u,Math.max(b,.05)])}
 const sec=(u,b)=>[[u,-b,Z0+fb],[u,-b*.86,Z0+fb*.15-D*.35],[u,0,Z0-D],[u,b*.86,Z0+fb*.15-D*.35],[u,b,Z0+fb]];
 const S=st.map(([u,b])=>sec(u,b).map(([uu,v,z])=>[...T(uu,v),z]));
 for(let i=0;i<S.length-1;i++)for(let j=0;j<4;j++){const a=S[i][j],b2=S[i+1][j],c2=S[i+1][j+1],d2=S[i][j+1];const mid=[(a[0]+c2[0])/2-x,(a[1]+c2[1])/2-y,0];poly([a,b2,c2,d2],j===0||j===3?'#3b2a1c':'#2f2216',MID.madera,[...mid.slice(0,2),.2])}
 // franja ocre y troneras
 for(let i=0;i<S.length-1;i++)for(const j of[0,4]){const a=S[i][j],b2=S[i+1][j];const sd=j?1:-1;poly([[a[0],a[1],a[2]-.55*fb],[b2[0],b2[1],b2[2]-.55*fb],[b2[0],b2[1],b2[2]-.25*fb],[a[0],a[1],a[2]-.25*fb]],'#b8954a',MID.madera,[-sa*sd,ca*sd,0])}
 if(nm>=3)for(let u=-L*.32;u<L*.3;u+=L*.07)for(const sd of[-1,1]){const k=Math.round((u+L/2)/L*14),b=st[Math.min(13,k)][1];const p=T(u,sd*(b+.02));boxP(p[0]-.3,p[1]-.3,Z0+fb*.32,p[0]+.3,p[1]+.3,Z0+fb*.5,'#141010',0)}
 // cubierta, castillo de popa, bauprés
 const dk=st.map(([u,b])=>T(u,b*.97)).concat(st.slice().reverse().map(([u,b])=>T(u,-b*.97)));for(const t of earcut(dk))poly(t.map(p=>[p[0],p[1],Z0+fb-.05]),'#8a6a44',MID.madera,[0,0,1]);
 {const q=[T(-L/2+.3,-B*.75),T(-L*.32,-B*.85),T(-L*.32,B*.85),T(-L/2+.3,B*.75)];prism(q,Z0+fb-.05,Z0+fb+L*.035,'#3b2a1c',MID.madera,{topCol:'#8a6a44'})}
 rod([...T(L/2-.3,0),Z0+fb],[...T(L/2+L*.28,0),Z0+fb+L*.12],.12+L*.003,'#4a3220',MID.madera,6);
 // mástiles, vergas y velas cuadras
 const MP=nm===1?[[.05,.95]]:nm===2?[[.2,.9],[-.15,.95]]:[[.3,.85],[.02,1],[-.28,.72]];
 MP.forEach(([pu,ph],mi)=>{const base=T(pu*L,0),H=L*ph;rod([...base,Z0+fb],[...base,Z0+fb+H],.1+L*.005,'#4a3220',MID.madera,6);
  const lv=nm===1?[.45,.85]:[.28,.55,.78,.95];const sw=B*(nm===1?1.6:2.3);
  for(let k=0;k<lv.length-1;k++){const z0=Z0+fb+H*lv[k]+.3,z1=Z0+fb+H*lv[k+1],w0=sw*(1-lv[k]*.45),w1=sw*(1-lv[k+1]*.45);
   rod([...T(pu*L,-w1),z1],[...T(pu*L,w1),z1],.06,'#4a3220',MID.madera,4);
   const bel=L*.012*(1-k*.2);poly([[...T(pu*L+bel*.3,-w0*.95),z0],[...T(pu*L+bel*.3,w0*.95),z0],[...T(pu*L+bel,w1*.95),(z0+z1)/2],[...T(pu*L+bel,-w1*.95),(z0+z1)/2]],'#e9dfc6',0,[ca,sa,0]);
   poly([[...T(pu*L+bel,-w1*.95),(z0+z1)/2],[...T(pu*L+bel,w1*.95),(z0+z1)/2],[...T(pu*L,w1*.95),z1-.15],[...T(pu*L,-w1*.95),z1-.15]],'#efe7d2',0,[ca,sa,0])}
  if(nm===1){rod([...T(pu*L,0),Z0+fb+1],[...T(-L*.45,0),Z0+fb+1.2],.07,'#4a3220',MID.madera,4);poly([[...T(pu*L-.2,0),Z0+fb+1.3],[...T(-L*.43,0),Z0+fb+1.4],[...T(pu*L-.2,0),Z0+fb+H*.9]],'#e6dbc0',0,[-sa,ca,0])}
  // jarcias
  for(const sd of[-1,1])rod([...T(pu*L,sd*B*.95),Z0+fb],[...base,Z0+fb+H*.8],.025,'#2a2420',0,3)});
 if(nm>1){const fm=T(MP[0][0]*L,0);rod([...T(L/2+L*.26,0),Z0+fb+L*.12],[...fm,Z0+fb+L*MP[0][1]*.8],.03,'#2a2420',0,3);poly([[...T(L/2+L*.22,0),Z0+fb+L*.1],[...T(L/2,0),Z0+fb+.6],[...T(L*.36,0),Z0+fb+L*MP[0][1]*.6]],'#e6dbc0',0,[-sa,ca,0])}
 // bandera en la popa
 const fp=T(-L/2+.2,0);rod([fp[0],fp[1],Z0+fb+L*.035],[fp[0],fp[1],Z0+fb+L*.035+L*.09],.05,'#3a2a1c',0,4);
 const f0=Z0+fb+L*.035+L*.06,fh=L*.035,fw=L*.06;const fq=(a,b,c)=>poly([[...T(-L/2+.2-fw*a,0),f0+fh*b],[...T(-L/2+.2-fw*c,0),f0+fh*b],[...T(-L/2+.2-fw*c,0),f0+fh*(b+(flag==='uk'?1:.25))],[...T(-L/2+.2-fw*a,0),f0+fh*(b+(flag==='uk'?1:.25))]],flag==='uk'?'#1f3f8f':(b===.25?'#e0b02a':'#b3242a'),0,[-sa,ca,0]);
 if(flag==='uk')fq(0,0,1);else{fq(0,0,1);fq(0,.25,1);fq(0,.5,1);fq(0,.75,1)}}
shipM(520,-60,1.75,42,3,'es');shipM(780,190,2.05,38,3,'es');shipM(420,120,1.4,26,2,'es');shipM(330,-30,.3,16,1,'es');shipM(640,330,1.2,24,2,'es');shipM(1150,40,1.6,40,3,'uk');shipM(1250,-160,1.9,36,3,'uk');shipM(360,260,-.4,14,1,'es');shipM(980,-300,1.5,22,2,'es');
// carretas y lanchas en la playa
function lancha(x,y,ang,z=-5){const ca=Math.cos(ang),sa=Math.sin(ang),T=(u,v)=>[x+ca*u-sa*v,y+sa*u+ca*v];const st=[];for(let k=0;k<=8;k++){const u=-3.2+6.4*k/8;const b=1.05*Math.sqrt(Math.max(.02,1-Math.pow(Math.abs(u/3.3),2.4)));st.push([u,b])}
 for(let i=0;i<8;i++)for(const sd of[-1,1]){const[a,b]=st[i],[c,d]=st[i+1];poly([[...T(a,sd*b),z+.55],[...T(c,sd*d),z+.55],[...T(c,sd*d*.3),z],[...T(a,sd*b*.3),z]],'#5e4128',MID.madera,[-sa*sd,ca*sd,.3])}
 for(const t of earcut(st.map(([u,b])=>T(u,b*.95)).concat(st.slice().reverse().map(([u,b])=>T(u,-b*.95)))))poly(t.map(p=>[p[0],p[1],z+.15]),'#7a5a38',MID.madera,[0,0,1]);
 for(const u of[-1.4,0,1.4])obox(T(u,-.95),T(u,.95),.32,z+.35,z+.43,'#7a5a38',MID.madera)}
lancha(170,40,1.2,-4.95);lancha(176,52,1.0,-4.95);lancha(162,30,.2,-4.75);lancha(184,80,1.5,-5.0);
/* ---------- caballos, bueyes y pertrechos ---------- */
const ANIM=[],AMESH={};
function horse(x,y,dir,col,saddle){const th={'+x':0,'-x':Math.PI,'+y':Math.PI/2,'-y':-Math.PI/2}[dir];const k='h'+col+saddle;AMESH[k]=AMESH[k]||animal({kind:'horse',col,saddle:saddle||null,bridle:1,mane:hex(col,-.35)});ANIM.push({k,x,y,th,seed:x*.7+y*.3,graze:!saddle})}
function ox(x,y,s,col){const k='o'+col;AMESH[k]=AMESH[k]||animal({kind:'ox',col});ANIM.push({k,x,y,th:s>0?0:Math.PI,seed:x+y,graze:0})}
function carretaBueyes(x,y,s){// carreta de ruedas altas orientada en x, con yunta
 const ang=s>0?0:Math.PI;carreta(x,y,ang,false);for(const v of[-.62,.62])ox(x+s*5.6,y+v*1.0,s,v<0?'#6e4a30':'#8a6a48');rod([x+s*4.9,y-1.2,1.35],[x+s*4.9,y+1.2,1.35],.08,'#5a3d26',MID.madera,5)}
carretaBueyes(-62,52,1);carretaBueyes(-92,78,-1);carretaBueyes(-70,30,1);
// vida en la plaza: carretas, caballos atados y puestos junto a la Recova
carretaBueyes(-92,98,-1);carretaBueyes(-62,30,1);horse(-78,96,'-x','#5a3a24','#1f3f8f');horse(-84,31,'+y','#2e2420',0);carretaBueyes(-178,100,1);carreta(-101,33,Math.PI/2,false);
for(const[x,y]of[[-101.6,30.5],[-100.2,30.8],[-101,29.4]])barrel(x,y);
horse(-105.5,46,'+x','#6b4a2e','#7a1f1f');horse(-105.5,47.6,'+x','#c9b48a',0);rod([-107.2,44.5,1.1],[-107.2,49.5,1.1],.05,'#5a3d26',MID.madera,4);for(const y of[44.5,49.5])rod([-107.2,y,0],[-107.2,y,1.15],.07,'#5a3d26',MID.madera,5);
horse(-160,42,'-y','#3a2a20','#5a3d26');horse(-130.4,39.6,'+x','#d9c9a8',0);horse(-210,88,'+y','#8a6a48',0);
for(const[x,y]of[[-108.4,58],[-108.4,74],[-123.6,52],[-123.6,80],[-108.4,100],[-123.6,20]]){boxP(x-.9,y-.6,0,x+.9,y+.6,.75,'#6b4a2c',MID.madera,{topCol:'#7a5a38'});
 for(let k=0;k<4;k++)lat(x-.6+k*.4,y+(k%2?.2:-.15),.75,[[0,.16,.16],[.12,.18,.18],[.24,0,0]],pick(['#c8a050','#8a3a2a','#b5b07a','#d9c9a0']),8,[1,1],0)}
for(const[x,y]of[[-109,85],[-124.5,66.5],[-109,23]]){lat(x,y,0,[[0,.28,.28],[.5,.33,.33],[.62,.22,.22]],'#c9b48a',10,[1,1],0);lat(x+.6,y+.3,0,[[0,.25,.25],[.45,.3,.3],[.55,.2,.2]],'#b8a070',10,[1,1],0)}
// en el patio
horse(16,24,'+y','#5a3a24','#7a1f1f');horse(17.6,24.4,'+y','#8a6a48','#1f3f8f');horse(40,60,'-x','#2e2420',0);
rod([15,27,0],[15,27,1.2],.08,'#5a3d26',MID.madera,5);rod([18.5,27,0],[18.5,27,1.2],.08,'#5a3d26',MID.madera,5);rod([14.8,27,1.1],[18.7,27,1.1],.06,'#5a3d26',MID.madera,4);
horse(-48,82,'+x','#6b4a2e','#5a3d26');horse(-44,90,'-y','#c9b48a',0);horse(-38,60,'+x','#3a2a20','#7a1f1f');
// pertrechos: barriles, cajones, balas, cureñas de repuesto, fardos
for(let l=0;l<3;l++)for(let i=0;i<4-l;i++)barrel(34+i*.75+l*.37,54,l*.88);
for(let i=0;i<3;i++)for(let j=0;j<2;j++)boxP(38+i*1.1,51.6+j*.9,0,38.95+i*1.1,52.4+j*.9,.7,'#7a5a38',MID.madera);boxP(38.5,51.8,.7,39.5,52.6,1.3,'#6b4a2c',MID.madera);
balls(30,57);balls(14.5,58);
for(const yy of[60.6,61.6])rod([24,yy,.35],[27.4,yy,.35],.22,'#2e3032',MID.hierro,10);for(const xx of[24.6,26.8])boxP(xx-.2,60.1,0,xx+.2,62.1,.15,'#5a3d26',MID.madera);
for(const[x,y]of[[12.5,40],[12.6,41.6],[13.6,40.8]]){lat(x,y,0,[[0,.55,.55],[.5,.6,.6],[.9,.4,.4],[1.0,0,0]],'#c9b07a',10,[1,1],MID.tierra)}
boxP(20,30,0,23,30.6,.55,'#6b4a2c',MID.madera);// bebedero
for(const[x,y]of[[-56,64],[-60,66],[-58,70]])boxP(x-.5,y-.4,0,x+.5,y+.4,.6,'#8a5a32',MID.madera);
for(let i=0;i<4;i++){const x=-58+i*1.6;lat(x,60.5,0,[[0,.35,.35],[.5,.42,.42],[.9,.35,.35]],'#6a4528',10,[1,1],MID.madera)}
// olla de la mazamorrera, banco junto a la Recova, tinas y ropa de las lavanderas en la playa
lat(-150.7,69.2,0,[[0,.2,.2],[.28,.3,.3],[.4,.22,.22],[.42,0,0]],'#3a2a20',10,[1,1],MID.tierra);boxP(-151.2,68.7,0,-150.2,69.7,.08,'#5a4a3a',MID.piedra);
boxP(-123.9,98.4,0,-123.1,102.6,.46,'#6b4a2c',MID.madera);
for(const[x,y,c1,c2]of[[-136,36,'#7a2e22','#e9d8b0'],[-134.2,36.2,'#2b2b2b','#c8a050'],[-137.6,37.9,'#5a3a2a','#d9603e']]){boxP(x-.7,y-.9,0,x+.7,y+.9,.03,c1,MID.tierra);for(let k=-.6;k<.7;k+=.3)boxP(x-.7,y+k,0,x+.7,y+k+.1,.04,c2,MID.tierra)}
for(let k=0;k<6;k++)rod([-132.6+k*.08,35.2,0],[-132.9+k*.13,35.5,.9],.05,'#e8e2d0',MID.cal,4);

for(const[x,y]of[[157.1,184],[157.3,186.6]])lat(x,y,-4.7,[[0,.36,.36],[.3,.46,.46],[.32,0,0]],'#6b4a2c',12,[1,1],MID.madera);
for(const[x,y,c]of[[160,183,'#f4f0e6'],[161.5,186,'#e8e2d0'],[159.2,188.4,'#9db3c9'],[162.4,184.4,'#f2efe6']])boxP(x-.8,y-.6,-4.7,x+.8,y+.6,-4.66,c,MID.cal);
const WORLD=WG.mesh();

/* ---------- cañones (malla aparte) ---------- */
const CANON=(()=>{const g=new G();const s0=g.p.length/3;
 g.lathe(0,0,0,[[-.12,0,0],[-.1,.09,.09],[0,.07,.07],[.02,.24,.24],[.12,.26,.26],[.5,.25,.25],[.55,.27,.27],[.6,.235,.235],[1.15,.21,.21],[1.2,.225,.225],[1.25,.2,.2],[2.25,.165,.165],[2.32,.2,.2],[2.42,.2,.2],[2.42,.08,.08]],'#2e3032',14,[1,1]);
 const s1=g.p.length/3;for(let i=s0;i<s1;i++){for(const arr of[g.p,g.n]){const y=arr[i*3+1],z=arr[i*3+2];arr[i*3+1]=z;arr[i*3+2]=-y}g.p[i*3+1]+=.75}
 g.cyl(-.33,.75,-1.05,.07,.66,'#2e3032',8,undefined,'x');g.cyl(-.02,.75,-2.43,.08,.02,'#0c0c0c',10,undefined,'z');
 for(const sx of[-.28,.2])g.box(sx,.25,-1.4,sx+.08,.78,.35,'#6b4a2c');g.box(-.28,.25,-1.5,.28,.38,.4,'#5e4128');
 for(const sz of[-1.25,.2])for(const sx of[-.42,.32]){g.cyl(sx,.2,sz,.2,.1,'#4a3220',10,undefined,'x');g.cyl(sx+.1,.2,sz,.06,.02,'#2a2a2a',6,undefined,'x')}
 for(const sz of[-1.25,.2])g.cyl(-.42,.2,sz,.045,.84,'#3a2a1e',6,undefined,'x');
 return g.mesh()})();
function inBld(x,y){for(const B of BLDF){const dx=x-B.c[0],dy=y-B.c[1];if(Math.abs(dx*B.u[0]+dy*B.u[1])<B.L/2+.35&&Math.abs(dx*B.n[0]+dy*B.n[1])<B.W/2+.35)return true}return false}
const inCorr=(x,y)=>x>=-36&&x<=1.5&&Math.abs(y-GC)<=2.4;
// ¿se puede pasar de (x0,y0) a (x,y)? Zonas válidas: fuera del foso, dentro del Fuerte y el pasillo del puente
function canStep(x0,y0,x,y){if(x<-190||x>146||y<-110||y>250)return false;if(inCorr(x,y))return!inBld(x,y);
 const inE=inPoly([x,y],ESC),inC=inPoly([x,y],CSC);if(inC&&!inE)return false;if(!inCorr(x0,y0)&&inPoly([x0,y0],ESC)!==inE)return false;if(inBld(x,y)&&!inBld(x0,y0))return false;return true}
// paradas especiales (sobre la muralla o en un barco): solo se camina cerca y a la misma altura
function groundZ(x,y){if(x>=-36&&x<=0&&y>=GC-2.6&&y<=GC+2.6)return 0;if(inPoly([x,y],ESC))return 0;if(inPoly([x,y],CSC))return Hb;if(x>=205)return -4.86;if(x>=152)return -4.7;if(x>=140)return -(x-140)/12*4.7;return 0}
