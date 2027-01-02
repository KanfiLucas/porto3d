/* Porto do Açu em 3D — camadas de ajuste v28–v35 extraídas do index.html na v39.
   Script clássico, carregado na mesma posição e ordem: aproximação, layout/busca,
   arrastar a partir de rótulo, acessibilidade e botão Início. Entra no precache offline. */

// v28: aproximacao suave e ancorada no ponto tocado/cursor, com limites por tipo de cena
// v56: sensacao de zoom refeita para o toque (feedback do Lucas no aparelho). Antes a
// pinca so definia um alvo e a suavizacao aplicava 12% do caminho por quadro: numa
// pinca abrindo 2%/quadro o zoom ficava 13% atras dos dedos e levava ~600 ms para
// assentar depois de soltar, com a ancora deslizando (deslocamento imediato, zoom nao).
// Agora: pinca direta 1:1 ancorada no meio dos dedos (como mapa no celular), limite
// elastico com retorno ao soltar, um dedo move o mapa em qualquer zoom (antes girava),
// duplo toque aproxima/afasta ancorado, inercia curta ao soltar o arrasto e suavizacao
// com constante de tempo (90 ms) so para rolagem, botoes e duplo toque.
(()=>{const $=i=>document.getElementById(i),reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
let zAlvo=zoom,zAplicado=zoom,anc=[0,0],voltando=false,prevD=0,prevC=null,vel=[0,0],ultimoT=0,inercia=false,ultimoToque=null,inicio2=0,centro2=null,fichaPendente=0,ultimoZoomDuplo=0;
const lim=()=>T[atual].n.includes('estruturas')?[.45,4.5]:T[atual].mapa?[.45,6]:[.45,2.8];
const trava=()=>{const mx=cv.width*Math.max(1,zoom),my=cv.height*Math.max(1,zoom);px0=Math.max(-mx,Math.min(mx,px0));py0=Math.max(-my,Math.min(my,py0))};
const aplicar=f=>{px0=anc[0]-f*(anc[0]-px0);py0=anc[1]-f*(anc[1]-py0);zoom*=f;zAplicado=zoom;trava()};
const pedir=(f,cx=0,cy=0)=>{if(!plano)return;const[mi,ma]=lim();zAlvo=Math.max(mi,Math.min(ma,zAlvo*f));anc=[cx,cy];voltando=false;inercia=false;if(reduz&&zoom)aplicar(zAlvo/zoom)};
// pinca: aplica ja, no mesmo quadro do movimento dos dedos; passar do limite tem
// resistencia (expoente 0,35, teto de 12% alem) e volta sozinho ao soltar (passo).
const direto=(f,cx,cy)=>{if(!plano||!zoom)return;const[mi,ma]=lim();let alvo=zoom*f;
 if(alvo>ma)alvo=Math.min(ma*1.12,ma*Math.pow(alvo/ma,.35));
 if(alvo<mi)alvo=Math.max(mi/1.12,mi*Math.pow(alvo/mi,.35));
 anc=[cx,cy];voltando=false;inercia=false;aplicar(alvo/zoom);zAlvo=zoom};
const ponto=e=>{const k=cv.width/(cv.clientWidth||innerWidth);return[(e.clientX-innerWidth/2)*k,(e.clientY-innerHeight/2)*k,k]};
let tAnt=0;
(function passo(t){requestAnimationFrame(passo);const dt=Math.min(50,t-(tAnt||t));tAnt=t;
 if(zoom!==zAplicado){zAlvo=zAplicado=zoom;voltando=false;return}
 // v71: só recolhe o excesso elástico se não houver pedido pendente — recentrar
 // ou duplo toque durante o retorno não podem ser cancelados por este recolhimento
 if(!dedos.size&&zAlvo===zoom){const[mi,ma]=lim();if(zoom<mi||zoom>ma)zAlvo=Math.max(mi,Math.min(ma,zoom))}
 if(Math.abs(Math.log(zAlvo/zoom))>.0015)aplicar(Math.exp(Math.log(zAlvo/zoom)*(reduz?1:1-Math.exp(-dt/90))));else if(zAlvo!==zoom)aplicar(zAlvo/zoom);
 if(voltando){const q=reduz?1:1-Math.exp(-dt/120);px0+=(0-px0)*q;py0+=(0-py0)*q;if(Math.abs(px0)<1&&Math.abs(py0)<1){px0=py0=0;voltando=false}}
 else if(inercia&&plano&&!dedos.size){px0+=vel[0]*dt;py0+=vel[1]*dt;trava();const q=Math.exp(-dt/180);vel[0]*=q;vel[1]*=q;
  if(Math.hypot(vel[0],vel[1])<.02)inercia=false}})();
const registraVel=(dx,dy,t)=>{const dt=t-ultimoT;ultimoT=t;if(dt>0&&dt<100){const q=.5;
 vel[0]=vel[0]*(1-q)+Math.max(-2.5,Math.min(2.5,dx/dt))*q;vel[1]=vel[1]*(1-q)+Math.max(-2.5,Math.min(2.5,dy/dt))*q}};
cv.onpointermove=e=>{const p=dedos.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];dedos.set(e.pointerId,[e.clientX,e.clientY]);moveu+=Math.abs(dx)+Math.abs(dy);
 if(moveu>8&&fichaPendente){clearTimeout(fichaPendente);fichaPendente=0}
 if(dedos.size>1){const[a,b]=[...dedos.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),c=[(a[0]+b[0])/2,(a[1]+b[1])/2],k=cv.width/(cv.clientWidth||innerWidth);
  if(prevD&&prevC&&plano){const dcx=(c[0]-prevC[0])*k,dcy=(c[1]-prevC[1])*k;px0+=dcx;py0+=dcy;trava();registraVel(dcx,dcy,e.timeStamp);
   const f=d/prevD;if(Math.abs(Math.log(f))>.002)direto(f,(c[0]-innerWidth/2)*k,(c[1]-innerHeight/2)*k)}
  prevD=d;prevC=c;dist=d;moveu=99}
 else if(plano&&T[atual].mapa){const k=cv.width/(cv.clientWidth||innerWidth);px0+=dx*k;py0+=dy*k;trava();registraVel(dx*k,dy*k,e.timeStamp)}
 // v68: na maquete um dedo gira sempre, mesmo aproximada; mover e com dois dedos.
 else{yaw+=dx*.0085;if(plano)incl=Math.max(.15,Math.min(1.5,incl+dy*.007))}};
const fim=e=>{dedos.delete(e.pointerId);if(dedos.size<2){prevD=0;prevC=null}dist=0};
cv.onpointerup=e=>{const era=dedos.size;fim(e);
 if(era===2&&plano&&centro2&&e.timeStamp-inicio2<350&&moveu<24){ // toque com dois dedos: afasta
  const k=cv.width/(cv.clientWidth||innerWidth);pedir(1/1.8,(centro2[0]-innerWidth/2)*k,(centro2[1]-innerHeight/2)*k);centro2=null;return}
 if(era&&!dedos.size&&plano&&moveu<8){ // v90: duplo toque/clique sempre aproxima 1,8x ancorado, sem abrir ficha e sem alternar de volta no teto (pedir clampa no limite; afastar é pinça, dois dedos ou botão −)
  const agora=e.timeStamp;
  if(ultimoToque&&agora-ultimoToque[0]<450&&Math.hypot(e.clientX-ultimoToque[1],e.clientY-ultimoToque[2])<48){
   ultimoToque=null;ultimoZoomDuplo=agora;clearTimeout(fichaPendente);fichaPendente=0;window.__fichaSuprimirAte=Date.now()+600;const[cx,cy]=ponto(e);pedir(1.8,cx,cy);return}
  ultimoToque=[agora,e.clientX,e.clientY];
  // toque curto perto de um rotulo abre a ficha; espera um instante para o
  // segundo toque do duplo toque poder cancelar e virar zoom.
  const x=e.clientX,y=e.clientY;
  clearTimeout(fichaPendente);
  fichaPendente=setTimeout(()=>{fichaPendente=0;
   if(!plano||dedos.size||!$('capa').hidden||!$('folha').hidden||!$('nav').hidden)return;
   let melhor=null,menor=1e9;
   for(const sp of rot.children){if(sp.style.display==='none')continue;const r=sp.getBoundingClientRect();
    if(!r.width&&!r.height)continue;
    const dx=Math.max(0,Math.abs(x-(r.left+r.right)/2)-Math.max(24,r.width/2)),
     dy=Math.max(0,Math.abs(y-(r.top+r.bottom)/2)-Math.max(20,r.height/2)),
     d=Math.hypot(dx,dy);
    if(d<menor){menor=d;melhor=sp}}
   if(melhor&&menor<=28&&window.abrirFichaRotulo)window.abrirFichaRotulo(melhor.textContent)},380)}
 if(era&&!dedos.size&&plano&&moveu>=8&&!reduz&&Math.hypot(vel[0],vel[1])>.15)inercia=true;
 if(era&&!dedos.size&&moveu<8)$('ui').classList.toggle('off')};
cv.onpointercancel=fim;
cv.onwheel=e=>{e.preventDefault();const[cx,cy]=ponto(e);
 if(e.ctrlKey)pedir(Math.exp(-e.deltaY*.01),cx,cy); // pinca do trackpad
 else{const dy=Math.max(-160,Math.min(160,e.deltaY*(e.deltaMode?33:1)));
  pedir(Math.exp(-dy*(T[atual].mapa?.0024:.0016)),cx,cy)}};
// rolagem sobre rotulo/cabecalho tambem chega ao zoom da cena (painel e barra nao)
addEventListener('wheel',e=>{if(!plano||e.target===cv)return;
 if(e.target.closest&&e.target.closest('#folha,#barra,#capa,#nav,#holo,input,select,textarea'))return;
 cv.onwheel(e)},{passive:false});
// v90: o dblclick do mouse chega depois do duplo toque detectado no pointerup;
// ele só cancela a ficha (e fecha a que o primeiro clique lento possa ter aberto),
// sem somar um segundo zoom. Shift+duplo clique afasta, como antes.
cv.ondblclick=e=>{clearTimeout(fichaPendente);fichaPendente=0;window.__fichaSuprimirAte=Date.now()+600;
 const fo=$('folha');if(fo&&!fo.hidden&&Date.now()-(window.__fichaAbertaEm||0)<900)fo.hidden=true;
 if(e.shiftKey){const[cx,cy]=ponto(e);pedir(.55,cx,cy);return}
 if(e.timeStamp-ultimoZoomDuplo>500){const[cx,cy]=ponto(e);pedir(1.8,cx,cy)}};
const[mais,menos,casa]=$('zm').children;
mais.onclick=()=>pedir(1.4);menos.onclick=()=>pedir(1/1.4);
casa.onclick=()=>{const[mi,ma]=lim();zAlvo=Math.max(mi,Math.min(ma,T[atual].n.includes('estruturas')?.8:1));anc=[0,0];voltando=true;inercia=false;yaw=T[atual].mapa?0:innerHeight>innerWidth?1.22:.6;incl=.8;if(reduz&&zoom)aplicar(zAlvo/zoom)};
addEventListener('keydown',e=>{if(e.target&&/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='+')pedir(1.3);if(e.key==='-')pedir(1/1.3);if(e.key==='0')casa.onclick()});
cv.addEventListener('pointerdown',e=>{inercia=false;vel=[0,0];ultimoT=performance.now();
 if(dedos.size===2){inicio2=e.timeStamp;const[a,b]=[...dedos.values()];
  centro2=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  // pinca ja nasce com distancia/centro: o primeiro movimento ja aproxima
  prevD=Math.hypot(a[0]-b[0],a[1]-b[1]);prevC=centro2;
  clearTimeout(fichaPendente);fichaPendente=0;ultimoToque=null}
 if(dedos.size<2){prevD=0;prevC=null}});
const dg=$('dicag');if(dg)dg.textContent='Pinça: aproximar/mover · um dedo: girar a maquete ou mover o mapa · duplo toque: aproximar';
})();

// v31: subtitulo recolhivel/expansivel ao toque e busca acessivel direto da barra
(()=>{const $=i=>document.getElementById(i),sp=$('topo').lastChild;
sp.title='Toque para expandir ou recolher';sp.setAttribute('role','button');sp.setAttribute('tabindex','0');sp.setAttribute('aria-expanded','false');
const alterna=()=>{sp.classList.toggle('aberto');sp.setAttribute('aria-expanded',sp.classList.contains('aberto'))};
sp.addEventListener('click',alterna);
sp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();alterna()}});
const bb=document.createElement('button');bb.id='bbusca';bb.textContent='⌕ Buscar';bb.setAttribute('aria-label','Buscar estrutura');
bb.onclick=()=>{if($('folha').hidden)$('bc').click();setTimeout(()=>{const b=$('busca');if(b)b.focus()},80)};
$('barra').append(bb)})();

// v32: arrastar comecando num rotulo tambem move a cena; toque curto continua abrindo a ficha
(()=>{const c=document.querySelector('canvas');
let iniR=null,arrastando=false;
rot.addEventListener('pointerdown',e=>{if(e.target!==rot){iniR=e;arrastando=false}});
rot.addEventListener('pointermove',e=>{if(!iniR||e.pointerId!==iniR.pointerId)return;
 if(!arrastando&&Math.hypot(e.clientX-iniR.clientX,e.clientY-iniR.clientY)>8){arrastando=true;if(c.onpointerdown)c.onpointerdown(iniR)}
 if(arrastando&&c.onpointermove)c.onpointermove(e)});
for(const tipo of['pointerup','pointercancel'])
 rot.addEventListener(tipo,e=>{if(arrastando&&c['on'+tipo])c['on'+tipo](e);iniR=null;arrastando=false});
// subtitulo: arrastar nao expande; so o toque curto alterna
const sp=document.getElementById('topo').lastChild;let ini=null;
sp.addEventListener('pointerdown',e=>ini=[e.clientX,e.clientY]);
sp.addEventListener('click',e=>{if(ini&&Math.hypot(e.clientX-ini[0],e.clientY-ini[1])>8){e.stopImmediatePropagation();e.preventDefault()}ini=null},true);
const dg=document.getElementById('dicag');if(dg)dg.textContent='Pinça: aproximar/mover · um dedo: girar a maquete ou mover o mapa · duplo toque: aproximar · toque num nome: ficha'})();

// v33: acessibilidade — avisos anunciados e paineis identificados para leitores de tela
(()=>{const $=i=>document.getElementById(i);
$('av').setAttribute('role','status');$('av').setAttribute('aria-live','polite');
$('folha').setAttribute('role','dialog');$('folha').setAttribute('aria-label','Painel de cenas, legenda e informações');
$('carga').setAttribute('role','status');
for(const b of document.querySelectorAll('#barra button'))if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',b.textContent.trim())})();

// v35: botao Inicio discreto na barra, volta a capa sem sair do app
(()=>{const $=i=>document.getElementById(i),b=document.createElement('button');
b.id='binicio';b.textContent='⌂ Início';b.setAttribute('aria-label','Voltar à tela inicial');
b.onclick=()=>{if(!plano)document.getElementById('modo').click();
 carregar(T.findIndex(t=>t.n.startsWith('Mapa real – área')));zoom=1;px0=py0=0;yaw=0;incl=.8; // v84: capa volta ao enquadramento inicial, sem residuo da ultima cena
$('folha').hidden=true;$('final').hidden=true;$('nav').hidden=true;$('leg').hidden=true;$('barra').hidden=true;$('topo').hidden=true;$('credito').hidden=true;$('capa').hidden=false;
 history.pushState(null,'',location.pathname)};
$('barra').prepend(b)})();

// v53: acessibilidade — botoes Cenas/Legenda anunciam a abertura do painel
(()=>{const $=i=>document.getElementById(i),F=$('folha');let ultimo=null;
for(const id of['bc','bl']){const b=$(id);if(!b)continue;
 b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');
 b.addEventListener('click',()=>ultimo=b)}
new MutationObserver(()=>{for(const id of['bc','bl']){const b=$(id);
 if(b)b.setAttribute('aria-expanded',String(!F.hidden&&b===ultimo))}})
 .observe(F,{attributes:true,attributeFilter:['hidden']})})();

// v61: descanso da interface — apos 6 s sem toque na exploracao livre, barra,
// bussola e recentrar esmaecem (classe no body); qualquer toque/mouse/tecla acorda.
// Nao atua na capa, na apresentacao, no holograma nem com painel aberto.
(()=>{let t=0;const acordar=()=>{document.body.classList.remove('descanso');clearTimeout(t);
  t=setTimeout(()=>{const livre=plano&&document.getElementById('capa').hidden&&document.getElementById('nav').hidden&&document.getElementById('folha').hidden&&document.getElementById('final').hidden;
   if(livre)document.body.classList.add('descanso')},6000)};
 for(const e of['pointerdown','pointermove','wheel','keydown','touchstart'])addEventListener(e,acordar,{passive:true});
 acordar()})();
