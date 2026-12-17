const REIN=mk(g=>{g.rod([0,0,0],[0,0,1],.008,'#2a1c12',4)});
// más personajes para los capítulos: marinero británico, paisanos de las milicias
MESH.mar=rig({queue:1,skin:'#f3d2b3',hair:'#6b4a2e',torso:'#efe9dc',torsoF:(y)=>y>1.2&&y<1.25?'#1f3f8f':'#efe9dc',thigh:'#efe9dc',sleeve:'#1f3f8f',hat:'round'});
MESH.gau2=rig({must:1,skin:'#c98e62',hair:'#1a1412',torso:'#e9e4d8',thigh:'#e9e4d8',shin:'#b08a64',shoe:'#8a6a4a',sleeve:'#e9e4d8',poncho:'#4b5d7a',ponchoB:'#d9c9a8',chiripa:'#5a2a2a',hat:'sombrero',kerchief:'#e9e4d8'});
MESH.mes=rig({skin:'#a86c45',hair:'#1a1412',torso:'#e9e4d8',thigh:'#e9e4d8',shin:'#b08a64',shoe:'#8a6a4a',sleeve:'#e9e4d8',poncho:'#8a6a3a',ponchoB:'#2b2b2b',chiripa:'#4a3a2a',hat:'sombrero',kerchief:'#3e5a74'});
MESH.ind=rig({skin:'#8a5a3a',hair:'#0e0b0a',torso:'#d9c9a8',thigh:'#d9c9a8',shin:'#8a5a3a',shoe:'#6b4a30',sleeve:'#d9c9a8',poncho:'#5a2e22',ponchoB:'#e9d8b0',chiripa:'#3a2a1e',kerchief:'#c8102e'});
const HORSES=[HORSE,HORSE2,animal({kind:'horse',col:'#8a6a48',saddle:'#3a2a1e',bridle:1,mane:'#3a2a1e'}),animal({kind:'horse',col:'#2a2420',saddle:'#5a3d26',bridle:1,mane:'#120d0a'}),animal({kind:'horse',col:'#c9b48a',saddle:'#2e2420',bridle:1,mane:'#8a7050'})];

// jinete quieto con las manos en las riendas (pose fija: listo para salir al galope)
const REINPOSE={lL:-.6,lR:-.6,kL:-.62,kR:-.62,ab:.42,aL:-.62,aR:-.62,eL:-.78,eR:-.78,sL:-.14,sR:-.14,lean:.12,hx:-.05};
// caballo en (x,z) mirando hacia «hf» (ángulo de su malla: la cabeza va hacia -z); el jinete mira igual
function drawRider(R,H,x,z,hf,pose,t,seed){const gy=groundY(x,z);drawAnimal(H,x,gy,z,hf,{t,seed:seed||1});
 const off=M.mul(M.mul(M.tr(x,gy,z),M.ry(hf)),M.tr(0,.76,-.06));const rf=hf+Math.PI;drawRigAb(R,off[12],off[13],off[14],rf,pose);drawReins(x,gy,z,hf,off[13],off[14],rf,pose,off[12])}
// riendas con x del jinete explícito (la versión de Quilmes asume el jinete en la misma x que el caballo)
function drawReins(hx,hy,hz,hface,ry,rz,rface,p,rx){rx=rx===undefined?hx:rx;const mo=M.mul(M.mul(M.tr(hx,hy,hz),M.ry(hface)),M.tr(0,1.74,-1.22));const m=[mo[12],mo[13],mo[14]];
 for(const sd of[-1,1]){const W=wristM(rx,ry,rz,rface,p,sd);const a=[W[12],W[13]-.04,W[14]],d=[m[0]-a[0],m[1]-a[1],m[2]-a[2]],l=Math.hypot(...d);const yaw=Math.atan2(d[0],d[2]),pit=-Math.asin(d[1]/l);drawM(REIN,M.mul(M.mul(M.mul(M.tr(...a),M.ry(yaw)),M.rx(pit)),M.sc(1,1,l)))}}

/* ---------- mallas compartidas ---------- */
// bote: proa hacia +z; origen en la línea de agua
const BOAT=mk(g=>{const L=8.6,Bm=1.05,H=.55,K=-.32,N=12;const hw=f=>Bm*Math.pow(Math.max(0,1-Math.pow(Math.abs(f*2-1),2.4)),.55)+.06;
 const sec=i=>{const f=i/N,z=-L/2+L*f,w=hw(f)*(f<.08?.9:1);return[[-w,H,z],[-w*.86,.05,z],[0,K,z],[w*.86,.05,z],[w,H,z]]};
 for(let i=0;i<N;i++){const A=sec(i),B=sec(i+1);for(let j=0;j<4;j++){const n=norm3(cross3([B[j][0]-A[j][0],B[j][1]-A[j][1],B[j][2]-A[j][2]],[A[j+1][0]-A[j][0],A[j+1][1]-A[j][1],A[j+1][2]-A[j][2]]));
  g.quad(A[j],B[j],B[j+1],A[j+1],n,hex(j===0||j===3?'#4a3420':'#3a2818'));g.quad(A[j+1],B[j+1],B[j],A[j],n.map(q=>-q),hex('#6b4a2e'))}
  for(const j of[0,4]){const a=A[j],b=B[j];g.box(Math.min(a[0],b[0])-.05,H-.04,a[2],Math.max(a[0],b[0])+.05,H+.05,b[2],'#2a1c12')}}
 for(const z of[-2.6,-1.4,-.2,1,2.2])g.box(-hw((z+L/2)/L)*.95,.12,z-.14,hw((z+L/2)/L)*.95,.18,z+.14,'#7a5a3a');
 g.box(-.7,.05,-3.9,.7,.4,-3.6,'#7a5a3a');g.box(-.06,-.1,-4.5,.06,.7,-4.2,'#3a2818')});
const OAR=mk(g=>{g.rod([-1.15,0,0],[2.4,0,0],.03,'#b08a5a',6);g.box(2.4,-.02,-.11,3.3,.02,.11,'#b08a5a')});
const IRON=mk(g=>{g.cyl(0,-.03,0,.052,.06,'#2b2b2e',12,null,'y');g.cyl(0,-.025,0,.058,.05,'#3a3a3e',12,null,'y')});
const LINK=mk(g=>{g.ell(0,0,0,.018,.03,.008,'#3a3a3e',6,4)});
const SEATED={lL:-1.45,lR:-1.45,kL:-1.4,kR:-1.4,eL:-.3,eR:-.3};
// bote en la matriz W (y = línea de agua); ph = fase de la paleada; benches: [{z,kind:'row'|'sit'}]
function drawBoatW(W,t,ph,rowing,o){drawM(BOAT,W);const st=rowing?1:0,yaw=Math.atan2(W[8],W[10]);
 for(const B of o.benches){for(const sd of[-1,1]){const lp=M.mul(W,M.tr(sd*.42,0,B.z));
   if(B.kind==='row'){const u=st?(1-Math.cos(ph))/2:.4;drawRig(o.crew,lp[12],lp[13]+.16-.92,lp[14],yaw+Math.PI,{lL:-1.45,lR:-1.45,kL:-1.4,kR:-1.4,lean:.32-.48*u,aL:-1.3+.85*u,aR:-1.3+.85*u,eL:-.12-1.05*u,eR:-.12-1.05*u,sL:-.12,sR:-.12,hx:.05});
    const O=M.mul(W,M.mul(M.mul(M.tr(sd*.98,.6,B.z+.35),M.ry(sd*(.12+(st?.42*(1-2*u):0)))),M.rz(sd*(-.22-(st?.13*Math.sin(ph):0)))));drawM(OAR,sd<0?M.mul(O,M.sc(-1,1,1)):O)}
   else drawRig(o.pass||MESH.gb,lp[12],lp[13]+.16-.92,lp[14],yaw,SEATED)}}
 if(o.officer){const p=M.mul(W,M.tr(0,0,-3.75));drawRig(MESH.off,p[12],p[13]+.4,p[14],yaw,{hy:Math.sin(t*.4+(o.seed||0))*.3,eL:-.25,eR:-.25})}
 if(o.bow)for(const sd of[-1,1]){const p=M.mul(W,M.tr(sd*.38,0,3.35));drawRig(MESH.gb,p[12],p[13]+.16-.92,p[14],yaw,SEATED)}}

/* ---------- agua, cielo y humo ---------- */
const WAT=prog(`#version 300 es
layout(location=0)in vec3 P;uniform mat4 uP,uV;out vec3 vW;void main(){vW=P;gl_Position=uP*uV*vec4(P,1.);}`,
`#version 300 es
precision highp float;in vec3 vW;uniform vec3 uSun,uCam,uFog,uBase;uniform float uT,uFn,uFf,uFoam;out vec4 o;
void main(){vec2 p=vW.xz;float t=uT;
 vec2 d=vec2(cos(p.x*.31+t*.9)*.5+cos(p.x*.07+p.y*.05+t*.5)*.6+cos(p.x*1.3-p.y*.4+t*1.7)*.18, sin(p.y*.27+t*.8)*.5+sin(p.y*.09-p.x*.03+t*.45)*.6+sin(p.y*1.1+p.x*.5+t*1.5)*.18);
 vec3 n=normalize(vec3(d.x*.06,1.,d.y*.06));vec3 V=normalize(uCam-vW);float fr=pow(1.-max(dot(n,V),0.),4.);
 vec3 sky=vec3(.70,.72,.72);vec3 c=mix(uBase*(.75+.25*max(dot(n,uSun),0.)),sky,fr*.75);
 vec3 H=normalize(uSun+V);c+=vec3(1.,.92,.78)*pow(max(dot(n,H),0.),180.)*.9;
 float sh=smoothstep(-.6,.0,vW.z)*(.5+.5*sin(vW.x*.9+t*1.3+vW.z*2.));c=mix(c,vec3(.85,.82,.74),uFoam*sh*.18*smoothstep(-1.2,-.1,vW.z));
 float f=clamp((distance(vW,uCam)-uFn)/(uFf-uFn),0.,1.);o=vec4(mix(c,uFog,f*f*.95),1.);}`);
function waterMesh(X,S,y){const d=[];for(let i=0;i<X.length-1;i++)for(let j=0;j<S.length-1;j++){const q=(a,b)=>[X[a],y,S[b]];const A=q(i,j),B=q(i+1,j),C=q(i+1,j+1),D=q(i,j+1);for(const v of[A,B,C,A,C,D])d.push(...v)}
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindVertexArray(null);return{vao,n:d.length/3}}
function texMesh(d){const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);gl.bindVertexArray(null);return{vao,n:d.length/5}}
const QUAD=texMesh([-.5,-.5,0,0,1, .5,-.5,0,1,1, .5,.5,0,1,0, -.5,-.5,0,0,1, .5,.5,0,1,0, -.5,.5,0,0,0]);
const SKY=(()=>{const d=[],nu=48,nv=16,R=8000;const P=(i,j)=>{const a=i/nu*Math.PI*2,e=-.08+j/nv*(Math.PI/2+.08);return[Math.cos(e)*Math.cos(a)*R,Math.sin(e)*R,Math.cos(e)*Math.sin(a)*R,i/nu,1-j/nv]};
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1);for(const v of[A,B,C,A,C,D])d.push(...v)}return texMesh(d)})();
function skyTex(top,mid,hor,low,sunA){return texFrom(cnv(2048,512,(g,W,H)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,top);gr.addColorStop(.55,mid);gr.addColorStop(.86,hor);gr.addColorStop(1,low);g.fillStyle=gr;g.fillRect(0,0,W,H);
 let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let k=0;k<260;k++){const x=r()*W,y=H*(.2+r()*.62),w=60+r()*260,h=8+r()*26;const cg=g.createRadialGradient(x,y,1,x,y,w);cg.addColorStop(0,`rgba(244,240,232,${.18+r()*.3})`);cg.addColorStop(1,'rgba(244,240,232,0)');g.fillStyle=cg;g.save();g.translate(x,y);g.scale(1,h/w);g.beginPath();g.arc(0,0,w,0,7);g.fill();g.restore()}
 if(sunA){const sx=W*.68,sy=H*.7;const sg=g.createRadialGradient(sx,sy,2,sx,sy,170);sg.addColorStop(0,`rgba(255,246,220,${.95*sunA})`);sg.addColorStop(.12,`rgba(255,236,200,${.6*sunA})`);sg.addColorStop(1,'rgba(255,236,200,0)');g.fillStyle=sg;g.fillRect(0,0,W,H)}}))}
const SUNV=norm3([-.35,.32,-.88]);
const T_BLACK=texFrom(cnv(4,4,g=>{g.fillStyle='#000';g.fillRect(0,0,4,4)}));
const T_SMK=texFrom(cnv(128,128,g=>{const r=g.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'rgba(70,64,58,.85)');r.addColorStop(.5,'rgba(90,84,78,.45)');r.addColorStop(1,'rgba(110,104,98,0)');g.fillStyle=r;g.fillRect(0,0,128,128)}));
