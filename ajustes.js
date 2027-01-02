/* Porto do Açu em 3D — camadas de ajuste v28–v35 extraídas do index.html na v39.
   Script clássico, carregado na mesma posição e ordem: aproximação, layout/busca,
   arrastar a partir de rótulo, acessibilidade e botão Início. Entra no precache offline. */

// v28: aproximacao suave e ancorada no ponto tocado/cursor, com limites por tipo de cena
(()=>{const $=i=>document.getElementById(i),reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
let zAlvo=zoom,zAplicado=zoom,anc=[0,0],voltando=false,prevD=0,prevC=null;
const lim=()=>T[atual].n.includes('estruturas')?[.45,4.5]:T[atual].mapa?[.45,6]:[.45,2.8];
const trava=()=>{const mx=cv.width*Math.max(1,zoom),my=cv.height*Math.max(1,zoom);px0=Math.max(-mx,Math.min(mx,px0));py0=Math.max(-my,Math.min(my,py0))};
const aplicar=f=>{px0=anc[0]-f*(anc[0]-px0);py0=anc[1]-f*(anc[1]-py0);zoom*=f;zAplicado=zoom;trava()};
const pedir=(f,cx=0,cy=0)=>{if(!plano)return;const[mi,ma]=lim();zAlvo=Math.max(mi,Math.min(ma,zAlvo*f));anc=[cx,cy];voltando=false;if(reduz&&zoom)aplicar(zAlvo/zoom)};
const ponto=e=>{const k=cv.width/(cv.clientWidth||innerWidth);return[(e.clientX-innerWidth/2)*k,(e.clientY-innerHeight/2)*k,k]};
(function passo(){requestAnimationFrame(passo);
 if(zoom!==zAplicado){zAlvo=zAplicado=zoom;voltando=false;return}
 if(Math.abs(Math.log(zAlvo/zoom))>.0015)aplicar(Math.exp(Math.log(zAlvo/zoom)*(reduz?1:.12)));else if(zAlvo!==zoom)aplicar(zAlvo/zoom);
 if(voltando){px0+=(0-px0)*(reduz?1:.16);py0+=(0-py0)*(reduz?1:.16);if(Math.abs(px0)<1&&Math.abs(py0)<1){px0=py0=0;voltando=false}}})();
cv.onpointermove=e=>{const p=dedos.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];dedos.set(e.pointerId,[e.clientX,e.clientY]);moveu+=Math.abs(dx)+Math.abs(dy);
 if(dedos.size>1){const[a,b]=[...dedos.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),c=[(a[0]+b[0])/2,(a[1]+b[1])/2],k=cv.width/(cv.clientWidth||innerWidth);
  if(prevD&&prevC){pedir(d/prevD,(c[0]-innerWidth/2)*k,(c[1]-innerHeight/2)*k);if(plano){px0+=(c[0]-prevC[0])*k;py0+=(c[1]-prevC[1])*k;trava()}}
  prevD=d;prevC=c;dist=d;moveu=99}
 else if(plano&&zoom>1.05){const k=cv.width/(cv.clientWidth||innerWidth);px0+=dx*k;py0+=dy*k;trava()}
 else{yaw+=dx*.006;if(plano)incl=Math.max(.15,Math.min(1.5,incl+dy*.005))}};
const fim=e=>{dedos.delete(e.pointerId);if(dedos.size<2){prevD=0;prevC=null}dist=0};
cv.onpointerup=e=>{const era=dedos.size;fim(e);if(era&&!dedos.size&&moveu<8)$('ui').classList.toggle('off')};
cv.onpointercancel=fim;
cv.onwheel=e=>{e.preventDefault();const[cx,cy]=ponto(e),dy=Math.max(-60,Math.min(60,e.deltaY*(e.deltaMode?33:1)));pedir(Math.exp(-dy*.0007),cx,cy)};
cv.ondblclick=e=>{const[cx,cy]=ponto(e);pedir(e.shiftKey?.55:1.8,cx,cy)};
const[mais,menos,casa]=$('zm').children;
mais.onclick=()=>pedir(1.35);menos.onclick=()=>pedir(1/1.35);
casa.onclick=()=>{const[mi,ma]=lim();zAlvo=Math.max(mi,Math.min(ma,T[atual].n.includes('estruturas')?.8:1));anc=[0,0];voltando=true;yaw=T[atual].mapa?0:innerHeight>innerWidth?1.22:.6;incl=.8;if(reduz&&zoom)aplicar(zAlvo/zoom)};
addEventListener('keydown',e=>{if(e.target&&/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='+')pedir(1.3);if(e.key==='-')pedir(1/1.3);if(e.key==='0')casa.onclick()});
cv.addEventListener('pointerdown',()=>{if(dedos.size<2){prevD=0;prevC=null}});
const dg=$('dicag');if(dg)dg.textContent='Arraste: girar · pinça ou rolagem: aproximar · dois dedos: mover';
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
const dg=document.getElementById('dicag');if(dg)dg.textContent='Arraste para mover · pinça ou rolagem: aproximar · toque num nome: ficha'})();

// v33: acessibilidade — avisos anunciados e paineis identificados para leitores de tela
(()=>{const $=i=>document.getElementById(i);
$('av').setAttribute('role','status');$('av').setAttribute('aria-live','polite');
$('folha').setAttribute('role','dialog');$('folha').setAttribute('aria-label','Painel de cenas, legenda e informações');
$('carga').setAttribute('role','status');
for(const b of document.querySelectorAll('#barra button'))if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',b.textContent.trim())})();

// v35: botao Inicio discreto na barra, volta a capa sem sair do app
(()=>{const $=i=>document.getElementById(i),b=document.createElement('button');
b.id='binicio';b.textContent='⌂ Início';b.setAttribute('aria-label','Voltar à tela inicial');
b.onclick=()=>{$('folha').hidden=true;$('final').hidden=true;$('nav').hidden=true;$('leg').hidden=true;$('barra').hidden=true;$('topo').hidden=true;$('credito').hidden=true;$('capa').hidden=false;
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
