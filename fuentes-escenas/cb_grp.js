/* ---------- modo en grupo (como en el Fuerte y la Defensa): la PC de la guía crea la sala y hasta 4 visores se unen con el código ----------
   Guiado: la guía empieza la escena para todos, todos votan y la guía cierra la votación (gana la más votada); todos ven la misma consecuencia.
   Equipo: la escena avanza junta; cualquiera elige la respuesta del grupo y cualquiera la corrige; se confirma a los 10 segundos.
   Libre: la guía empieza (y vuelve a empezar) para todos, pero cada uno responde y ve su propia consecuencia. */
const GCOL=['#e0a526','#2bb3a3','#d9487c','#7a6cf0','#5fb84a','#e06a2b'],MODES={guiado:'Guiado',equipo:'Equipo',libre:'Libre'};
const NET={on:false,host:false,id:null,name:'',code:'',peer:null,conns:{},hconn:null,bc:null,joined:0,poses:{},seq:-1,
 S:{mode:'guiado',members:{},ph:'inicio',el:0,pick:null,ans:{},team:null,by:null,until:0,seq:0}};
const gme=()=>NET.S.members[NET.id]||{},isGuide=()=>!!gme().guide,rid=()=>Math.random().toString(36).slice(2,8);
const synced=()=>NET.on&&NET.S.mode!=='libre';
const gesc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let TOT=null;function toast(m,c){if(typeof VRK!=='undefined')VRK.toast(m,c);const t=$('mtoast');t.textContent=m;t.style.borderLeftColor=c||'#e0a526';t.classList.add('on');clearTimeout(TOT);TOT=setTimeout(()=>t.classList.remove('on'),3800)}

/* transporte: PeerJS (o BroadcastChannel con ?net=local, para probar en una sola computadora) */
function loadPeer(){return new Promise((ok,ko)=>{if(window.Peer)return ok();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';s.onload=()=>ok();s.onerror=()=>ko(new Error('nolib'));document.head.appendChild(s)})}
const LOCAL=/[?&]net=local/.test(location.search),PID=code=>'invasiones-dec-'+CH.id+'-'+code;
async function netStart(host,code,name){NET.host=host;NET.code=code;NET.name=name;NET.id=host?'g'+code:'m'+rid();
 if(LOCAL){NET.bc=new BroadcastChannel('invdec-'+CH.id+'-'+code);NET.bc.onmessage=e=>{const m=e.data;if(m.to!==NET.id||m.from===NET.id)return;if(NET.host)hostRecv(m.from,m.d);else clientRecv(m.d)};NET.on=true;if(host)hostInit();else bcSend('g'+code,{k:'join',name});return}
 await loadPeer();
 return new Promise((ok,ko)=>{const P=new window.Peer(host?PID(code):undefined,{debug:0});NET.peer=P;let opened=false;
  P.on('open',()=>{opened=true;NET.on=true;if(host){hostInit();ok()}else{const c=P.connect(PID(code),{reliable:true});NET.hconn=c;c.on('open',()=>{c.send({k:'join',name,id:NET.id});ok()});c.on('data',d=>clientRecv(d));c.on('close',()=>netLost());c.on('error',()=>netLost());setTimeout(()=>{if(!c.open)ko(new Error('nohost'))},9000)}});
  P.on('connection',c=>{c.on('data',d=>{if(d&&d.k==='join'){c._mid=d.id||('m'+rid());NET.conns[c._mid]=c}hostRecv(c._mid,d)});c.on('close',()=>hostLeave(c._mid))});
  P.on('error',e=>{if(!opened||e.type==='peer-unavailable')ko(e);else grpStatus('Problema de conexión: '+(e.type||''))});P.on('disconnected',()=>{try{P.reconnect()}catch(e){}})})}
function bcSend(to,d){NET.bc.postMessage({from:NET.id,to,d})}
function toHost(d){if(!NET.on)return;if(NET.host)hostRecv(NET.id,d);else if(LOCAL)bcSend('g'+NET.code,{...d,id:NET.id});else if(NET.hconn&&NET.hconn.open)NET.hconn.send(d)}
function toAll(d){if(LOCAL){for(const id in NET.S.members)if(id!==NET.id)bcSend(id,d)}else for(const id in NET.conns){const c=NET.conns[id];if(c.open)c.send(d)}clientRecv(d)}
function netLost(){grpStatus('Se perdió la conexión con la guía.');toast('Se perdió la conexión con la guía. Seguís solo.');NET.on=false;grpUI()}

/* la guía (anfitriona) lleva el tiempo de la escena y decide la respuesta del grupo */
function hostInit(){const S=NET.S;S.members={};S.members[NET.id]={name:NET.name,color:GCOL[0],slot:0,guide:1,score:0};NET.joined=1;setInterval(hostTick,250);publish()}
function publish(){const S=NET.S;S.ph=phase;S.el=PT;S.pick=answered;toAll({k:'st',S})}
function hostLeave(id){if(!id||!NET.S.members[id])return;const n=NET.S.members[id].name;delete NET.S.members[id];delete NET.conns[id];delete NET.poses[id];toAll({k:'toast',m:n+' salió de la sala'});publish()}
function hostRecv(from,d){const S=NET.S;if(!d)return;if(LOCAL&&d.id)from=d.id;
 if(d.k==='join'){if(Object.keys(S.members).length>=5&&!S.members[from]){if(LOCAL)bcSend(from,{k:'full'});else{const c=NET.conns[from];c&&c.send({k:'full'})}return}
  const used=new Set(Object.values(S.members).map(m=>m.slot));let sl=1;while(used.has(sl))sl++;S.members[from]={name:(d.name||'Visor').slice(0,14),color:GCOL[sl%GCOL.length],slot:sl,guide:0,score:0};
  toAll({k:'toast',m:S.members[from].name+' se unió a la sala'});publish();return}
 const m=S.members[from];if(!m)return;
 if(d.k==='pose'){toAll({k:'pose',id:from,p:d.p});return}
 if(d.k==='mode'&&m.guide){S.mode=d.m;S.ans={};S.team=null;S.by=null;S.until=0;toAll({k:'toast',m:'Modo '+MODES[d.m]});publish();return}
 if(d.k==='again'&&m.guide){restart();return}
 if(d.k==='vote'){if(phase!=='pregunta'||S.mode==='libre')return;const o=d.o;
  if(S.mode==='equipo'){const ch=S.team!==null&&S.team!==o;S.team=o;S.by=from;S.until=Date.now()+10000;toAll({k:'toast',m:(ch?m.name+' corrigió: «':m.name+' eligió: «')+'ABC'[o]+'»',c:m.color});publish();return}
  const first=!Object.keys(S.ans).length,had=from in S.ans;S.ans[from]=o;if(first||!S.until)S.until=Date.now()+10000;
  if(Object.keys(S.ans).length>=Object.keys(S.members).length)S.until=Math.min(S.until,Date.now()+600);
  if(!had)toAll({k:'toast',ex:from,m:m.name+' ya votó ('+Object.keys(S.ans).length+' de '+Object.keys(S.members).length+')',c:m.color});publish();return}
 if(d.k==='force'){if(phase!=='pregunta')return;if(S.mode==='equipo'&&S.team===null)return;if(S.mode==='guiado'&&(!m.guide||!Object.keys(S.ans).length))return;S.until=Date.now();toAll({k:'toast',m:m.name+(S.mode==='guiado'?' cerró la votación':' confirmó la respuesta'),c:m.color});hostTick()}}
function hostTick(){const S=NET.S;if(!NET.on)return;
 if(phase==='pregunta'&&S.mode!=='libre'&&S.until&&Date.now()>=S.until){let pick=null;
  if(S.mode==='equipo'){pick=S.team;if(pick!==null&&S.members[S.by])S.members[S.by].score+=CH.opts[pick].ok?1:0}
  else{const cnt=CH.opts.map(()=>0);for(const k in S.ans)cnt[S.ans[k]]++;const mx=Math.max(...cnt);pick=mx>0?cnt.indexOf(mx):null;for(const k in S.ans)if(CH.opts[S.ans[k]].ok&&S.members[k])S.members[k].score++}
  S.ans={};S.team=null;S.by=null;S.until=0;if(pick===null)return;const ok=!!CH.opts[pick].ok;
  toAll({k:'toast',m:'Respuesta del grupo: '+'ABC'[pick]+(ok?' ✓ correcta':' ✗ incorrecta'),c:ok?'#3fae5a':'#d0453b'});answer(pick);return}
 if(!hostTick.n||Date.now()-hostTick.n>1000){hostTick.n=Date.now();publish()}}
// cada cambio de fase de la guía se manda enseguida a todos
function grpPhase(p){if(NET.on&&NET.host)publish();if(typeof VRK!=='undefined')VRK.dirty()}

/* cada visor sigue a la guía */
function clientRecv(d){if(!d)return;
 if(d.k==='pose'){if(d.id!==NET.id)NET.poses[d.id]={p:d.p,t:performance.now()};return}
 if(d.k==='toast'){if(d.ex&&d.ex===NET.id)return;toast(d.m,d.c);return}
 if(d.k==='full'){grpStatus('La sala ya tiene 4 visores y la guía.');return}
 if(d.k==='st'){if(NET.host){grpUI();qcardUI();return}const S=d.S,prevMode=NET.S.mode;NET.S=S;if(!NET.joined&&S.members[NET.id]){NET.joined=1;$('start').hidden=true;snd.init()}
  if(S.mode!=='libre'){if(phase!==S.ph){answered=S.pick;setPhase(S.ph);T0=now()-S.el;PT=S.el}else if(Math.abs(PT-S.el)>.8){T0=now()-S.el;PT=S.el}}
  else if(NET.seq!==S.seq&&S.ph==='intro'){answered=null;seedFade(0);setPhase('intro');T0=now()-S.el;PT=S.el}
  if(CH._t0!==undefined){if(phase==='intro')CH._t0=T0;else if(phase==='pregunta')CH._t0=T0-CH.introDur}
  NET.seq=S.seq;if(phase==='inicio'&&NET.joined)cap('Esperando a que la guía empiece la escena…');grpUI();qcardUI();return}}

/* cuadro de la pregunta en el navegador: estado de la votación y botón para cerrarla */
function voteText(){if(!NET.on||NET.S.mode==='libre')return'';const S=NET.S,n=Object.keys(S.members).length,s=S.until?Math.max(0,Math.ceil((S.until-Date.now())/1000)):0,tt=S.until?' Se confirma en '+s+' s.':'';
 if(S.mode==='equipo')return S.team===null?'Respuesta del grupo: elige quien responda primero; después cualquiera puede corregirla.':(S.members[S.by]||{}).name+' eligió la '+'ABC'[S.team]+'. Pueden corregirla.'+tt;
 return Object.keys(S.ans).length+' de '+n+' votaron. Gana la más votada; la guía cierra la votación.'+tt}
const myPick=()=>!synced()?null:NET.S.mode==='equipo'?NET.S.team:(NET.S.ans[NET.id]??null);
const canForce=()=>synced()&&phase==='pregunta'&&(NET.S.mode==='equipo'?NET.S.team!==null:isGuide()&&Object.keys(NET.S.ans).length>0);
const forceLabel=()=>NET.S.mode==='equipo'?'✔ Confirmar ya':'✔ Cerrar la votación';
function qcardUI(){const on=synced();$('qst').hidden=!on;$('qok').hidden=!on||!(NET.S.mode==='equipo'||isGuide());if(on){$('qst').textContent=voteText();$('qok').textContent=forceLabel();$('qok').disabled=!canForce()}
 const pk=myPick();[...$('opts').children].forEach((b,i)=>b.setAttribute('aria-pressed',pk===i))}
setInterval(()=>{if(synced()&&phase==='pregunta'&&NET.S.until){qcardUI();if(typeof VRK!=='undefined')VRK.dirty()}},500);

/* panel del grupo en el navegador */
function grpStatus(m){$('gstat').textContent=m}
function grpUI(){const S=NET.S,p=$('gpan');p.hidden=!NET.on;$('next').hidden=true;if(!NET.on){$('gbtn').textContent='👥 En grupo';if(CH.next)$('next').hidden=false;return}
 $('gbtn').textContent='👥 Sala '+NET.code;$('gcode').textContent=NET.code;$('gmode').textContent=MODES[S.mode];document.querySelectorAll('#gmodes button').forEach(b=>{b.hidden=!isGuide();b.setAttribute('aria-pressed',b.dataset.m===S.mode)});
 $('gmem').innerHTML=Object.entries(S.members).sort((a,b)=>a[1].slot-b[1].slot).map(([id,m])=>`<li><i style="background:${m.color}"></i><span>${gesc(m.name)}${m.guide?' · guía':''}${id===NET.id?' (vos)':''}</span><b>${m.score} ✓</b></li>`).join('');
 $('ghint').textContent=S.mode==='guiado'?'La guía empieza la escena y cierra la votación.':S.mode==='equipo'?'Una respuesta del grupo: cualquiera elige o corrige.':'Cada uno responde y ve su propia consecuencia.';if(typeof VRK!=='undefined')VRK.dirty()}
function grpOpen(){try{$('gname').value=localStorage.getItem('grpname')||''}catch(e){}$('gdlg').hidden=false;$('gname').focus()}
async function grpGo(host){const name=($('gname').value||'').trim()||(host?'Guía':'Visor');const code=host?String(1000+Math.floor(Math.random()*9000)):($('gcin').value||'').replace(/\D/g,'').slice(0,4);
 if(!host&&code.length!==4){grpStatus('Escribí el código de 4 números que muestra la guía.');return}try{localStorage.setItem('grpname',name)}catch(e){}
 grpStatus(host?'Creando la sala…':'Buscando la sala '+code+'…');
 try{await netStart(host,code,name);$('gdlg').hidden=true;grpUI();toast(host?'Sala '+code+' creada. Pasá el código a los visores.':'Te uniste a la sala '+code)}
 catch(e){NET.on=false;const t=e&&(e.type||e.message);grpStatus(t==='nolib'?'No se pudo cargar la conexión (¿internet bloqueado?).':t==='unavailable-id'?'Ese código está en uso; probá de nuevo.':t==='peer-unavailable'||t==='nohost'?'No se encontró la sala '+code+'. Revisá el código, que la guía la haya creado y que estén en la misma red.':'No se pudo conectar ('+t+'). Revisá que la red permita la conexión.')}}
$('gbtn').onclick=()=>{if(NET.on){$('gpan').hidden=!$('gpan').hidden;return}grpOpen()};$('gstart').onclick=()=>grpOpen();
$('ghost').onclick=()=>grpGo(true);$('gjoin').onclick=()=>grpGo(false);$('gcancel').onclick=()=>{$('gdlg').hidden=true};
$('gcin').addEventListener('keydown',e=>{if(e.key==='Enter')grpGo(false)});document.querySelectorAll('#gmodes button').forEach(b=>b.onclick=()=>toHost({k:'mode',m:b.dataset.m}));
$('greset').onclick=()=>restart();$('qok').onclick=()=>toHost({k:'force'});
if(location.hash==='#grupo')setTimeout(grpOpen,300);if(/[?&]sala=(\d{4})/.test(location.search)){const c=location.search.match(/sala=(\d{4})/)[1];setTimeout(()=>{grpOpen();$('gcin').value=c},300)}

/* los otros jugadores: cabeza con visor, cuerpo del color de cada uno y su nombre (como en el Fuerte) */
let MYPOSE=null;const AV={},NAMETEX={};
function avMesh(col){if(AV[col])return AV[col];return AV[col]=mk(g=>{g.sph(0,0,0,.13,col,10);g.box(-.1,-.04,-.16,.1,.05,-.06,'#1d1d22');g.cyl(0,-1.05,0,.17,.82,col,10,.12);g.sph(0,-.2,0,.09,'#e4c4a4',6)})}
function nameTex(n,col){const k=n+col;if(NAMETEX[k])return NAMETEX[k];const W=Math.max(160,n.length*26+60),c=cnv(W,64,g=>{g.fillStyle=col;g.beginPath();g.roundRect?g.roundRect(0,0,W,64,30):g.rect(0,0,W,64);g.fill();g.fillStyle='#fff';g.font='700 36px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,W/2,34)});return NAMETEX[k]={tex:texFrom(c),asp:W/64}}
function drawAvatars(camP){if(!NET.on)return;const n=performance.now();const L=[];for(const id in NET.poses){const P=NET.poses[id],m=NET.S.members[id];if(!m||id===NET.id||n-P.t>6000)continue;const p=P.p;P.s=P.s||p.slice();for(let i=0;i<4;i++)P.s[i]+=(i===3?Math.atan2(Math.sin(p[3]-P.s[3]),Math.cos(p[3]-P.s[3])):p[i]-P.s[i])*.2;
  drawM(avMesh(m.color),M.mul(M.tr(P.s[0],P.s[1],P.s[2]),M.ry(P.s[3])));L.push([P.s,m])}
 if(!L.length)return;const Pm=drawAvatars.P,Vm=drawAvatars.V;if(!Pm)return;gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 for(const[s,m]of L){const T=nameTex(m.name,m.color),d=Math.hypot(s[0]-camP[0],s[2]-camP[2]),h=Math.max(.12,d*.03);billboard(Pm,Vm,camP,T.tex,s[0],s[1]+.32+h*.5,s[2],h*T.asp,h,1)}
 gl.disable(gl.BLEND);setLit(Pm,Vm,camP)}
function grpPoseTick(){if(!NET.on||!MYPOSE)return;const n=performance.now();if(n-(NET.lastPose||0)<200)return;NET.lastPose=n;toHost({k:'pose',p:MYPOSE.map(v=>Math.round(v*100)/100)})}
