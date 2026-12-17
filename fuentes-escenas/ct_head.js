const gbF2=(fac)=>(y)=>y>1.388?fac:'#b3242a';
const fijoF=y=>y>1.388?'#c8102e':'#25356a';
const faceTo=(dx,dz)=>Math.atan2(dx,dz);// las figuras miran hacia +z de su malla
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
const L3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
function lookAt(e,c){const f=norm3([c[0]-e[0],c[1]-e[1],c[2]-e[2]]);let s=norm3(cross3(f,[0,1,0]));const u=cross3(s,f);const m=M.id();
 m[0]=s[0];m[4]=s[1];m[8]=s[2];m[1]=u[0];m[5]=u[1];m[9]=u[2];m[2]=-f[0];m[6]=-f[1];m[10]=-f[2];m[12]=-(s[0]*e[0]+s[1]*e[1]+s[2]*e[2]);m[13]=-(u[0]*e[0]+u[1]*e[1]+u[2]*e[2]);m[14]=f[0]*e[0]+f[1]*e[1]+f[2]*e[2];return m}
function norm3(v){const l=Math.hypot(...v)||1;return v.map(x=>x/l)}
function cross3(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function setTint(c){if(c){gl.uniform3fv(LIT.u.uTint,c);gl.uniform1f(LIT.u.uTintK,1)}else gl.uniform1f(LIT.u.uTintK,0)}

/* ---------- personajes ---------- */
// paisano con poncho, chiripá y sombrero (el observador)
MESH.gau=rig({must:1,beard:1,skin:'#a86c45',hair:'#2a1d15',torso:'#e9e4d8',thigh:'#e9e4d8',shin:'#b08a64',shoe:'#8a6a4a',sleeve:'#e9e4d8',poncho:'#7a3b2e',ponchoB:'#e3c8a0',chiripa:'#3a3a4a',hat:'sombrero',kerchief:'#c8102e'});
// remero británico (sin fusil en la mano) y soldados de pie en los botes
MESH.row=rig({queue:1,buttons:'#d8d8d0',skin:'#f0caa4',hair:'#4a3020',torso:'#b3242a',torsoF:gbF2('#e8d9b0'),thigh:'#ece7db',gaiter:'#1b1b1b',sleeve:'#b3242a',cuff:'#e8d9b0',collar:'#e8d9b0',hat:'shako',tails:1,belts:'#f4f0e6'});
MESH.row2=rig({queue:1,buttons:'#d8d8d0',skin:'#f3d2b3',hair:'#6b4a2e',torso:'#b3242a',torsoF:gbF2('#e8d9b0'),thigh:'#ece7db',gaiter:'#1b1b1b',sleeve:'#b3242a',cuff:'#e8d9b0',collar:'#e8d9b0',hat:'shako',tails:1,belts:'#f4f0e6'});
// soldados del Regimiento Fijo de Buenos Aires (uniforme español): uno con fusil y otro que pone los grilletes
MESH.fijo=rig({buttons:'#d4b24c',must:1,skin:'#e8c19b',hair:'#2a1d15',torso:'#25356a',torsoF:fijoF,thigh:'#ece7db',gaiter:'#1b1b1b',sleeve:'#25356a',cuff:'#c8102e',hat:'bicorne',musket:1,tails:1,belts:'#f4f0e6',lapel:'#c8102e'});
MESH.fijoH=rig({buttons:'#d4b24c',must:1,skin:'#c98e62',hair:'#1a1412',torso:'#25356a',torsoF:fijoF,thigh:'#ece7db',gaiter:'#1b1b1b',sleeve:'#25356a',cuff:'#c8102e',hat:'bicorne',tails:1,belts:'#f4f0e6',lapel:'#c8102e'});
const HORSE=animal({kind:'horse',col:'#5a3a24',saddle:'#2e2420',bridle:1,mane:'#1d1510'});
const HORSE2=animal({kind:'horse',col:'#3a2a20',saddle:'#25356a',bridle:1,mane:'#120d0a'});

// dibuja una figura con las piernas abiertas (para ir montado: ab = apertura de las piernas)
function drawRigAb(R,x,y,z,face,p){const legs={l:R.legL,r:R.legR};const R2=Object.assign({},R,{legL:null,legR:null});if(R.lo)R2.lo=Object.assign({},R.lo,{legL:null,legR:null});
 drawRig(R2,x,y,z,face,p);const W=M.mul(M.tr(x,y+(p.bob||0),z),M.ry(face));
 for(const[Lg,sx,l,k,ab]of[[legs.l,-.095,p.lL||0,p.kL||0,-(p.ab||0)],[legs.r,.095,p.lR||0,p.kR||0,(p.ab||0)]]){if(!Lg)continue;const T=M.mul(W,M.mul(M.mul(M.tr(sx,.9,0),M.rz(ab)),M.rx(l)));drawM(Lg.t,T);drawM(Lg.s,M.mul(T,M.mul(M.tr(0,-.46,0),M.rx(-k))))}}
// matriz de la muñeca (para los grilletes), con la misma cadena que drawRig para los brazos
function wristM(x,y,z,face,p,side){const W=M.mul(M.tr(x,y,z),M.ry(face));const sx=side<0?-.215:.215,s=side<0?(-.08-(p.sL||0)):(.08+(p.sR||0)),a=side<0?(p.aL||0):(p.aR||0),e=side<0?(p.eL??.18):(p.eR??.18);
 const T=M.mul(W,M.mul(M.mul(M.tr(sx,1.39,0),M.rz(s)),M.rx(a)));return M.mul(T,M.mul(M.mul(M.tr(0,-.3,0),M.rx(e)),M.tr(0,-.25,0)))}

