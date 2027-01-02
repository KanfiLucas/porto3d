/* Porto do Açu em 3D — núcleo WebGL e cenas esquemáticas extraído do index.html na v42.
   Script clássico carregado na mesma posição e ordem (primeiro script do corpo):
   declarações de topo (cv, gl, cenas, câmera) seguem visíveis às camadas seguintes.
   Entra no precache offline (sw.js). Modelo esquemático, não é carta náutica. */
const cv=document.getElementById('c'),gl=cv.getContext('webgl',{antialias:true})||cv.getContext('experimental-webgl'),$=id=>document.getElementById(id);
let M=[];
// caixa: centro x,z; base y; comprimento, altura, largura (metros)
// v54: faces montadas direto, sem tabela de índices nem map/slice por caixa (o modelo
// das maquetes reconstrói ~15x/s); cantos compartilhados entre as faces da mesma caixa.
// Saída idêntica à anterior, verificada em bancada (inclusive cores fracionárias).
function box(x,y,z,l,h,w,c){
 const a=x-l/2,b=x+l/2,d=z-w/2,e=z+w/2,t=y+h;
 const P0=[a,y,d],P1=[b,y,d],P2=[b,y,e],P3=[a,y,e],P4=[a,t,d],P5=[b,t,d],P6=[b,t,e],P7=[a,t,e];
 M.push({p:[P4,P5,P6,P7],c:[c[0]|0,c[1]|0,c[2]|0]},
        {p:[P0,P1,P5,P4],c:[c[0]*.7|0,c[1]*.7|0,c[2]*.7|0]},
        {p:[P2,P3,P7,P6],c:[c[0]*.8|0,c[1]*.8|0,c[2]*.8|0]},
        {p:[P1,P2,P6,P5],c:[c[0]*.55|0,c[1]*.55|0,c[2]*.55|0]},
        {p:[P3,P0,P4,P7],c:[c[0]*.6|0,c[1]*.6|0,c[2]*.6|0]});
}
function face(p,c){M.push({p,c})}
function cil(x,y,z,d,h,c,n=16){const R=d/2,P=[...Array(n)].map((_,i)=>[x+R*Math.cos(i*2*Math.PI/n),z+R*Math.sin(i*2*Math.PI/n)]);
 P.forEach((p,i)=>{const q=P[(i+1)%n];face([[p[0],y,p[1]],[q[0],y,q[1]],[q[0],y+h,q[1]],[p[0],y+h,p[1]]],c);M[M.length-1].brilho=.14});face(P.map(p=>[p[0],y+h,p[1]]),c.map(v=>Math.min(255,v*1.15|0)));M[M.length-1].brilho=.2}
function navio(x,z,L,B,tipo){if(!L)return;const n0=M.length;
 // v64: sombra de contato sobre a água (assenta o navio; fora do enquadramento e do contorno)
 sombraElipse(x,z,L*.55,B*.74,.34);
 casco(x,z,L,B,tipo);
 // v73: luzes de navegação (proa branca, bombordo vermelha, boreste verde) — leitura
 // imediata de orientação do navio na maquete e no reflexo da pirâmide
 const luz=(lx,ly,lz,c)=>{const n=M.length;box(lx,ly,lz,3,3,3,c);for(let i=n;i<M.length;i++)M[i].brilho=.7};
 luz(x+L*.47,34,z,[255,250,225]);luz(x-L*.42,40,z,[255,250,225]);
 luz(x+L*.3,26,z+B*.52,[255,70,60]);luz(x+L*.3,26,z-B*.52,[60,255,140]);
 for(let i=n0;i<M.length;i++)M[i].nav=x+','+z}
function casco(x,z,L,B,tipo){
 const h=22,a=x-L/2,q=x+L/2-L*.13,w=B/2;
 // meio contorno: popa arredondada, costado reto e proa em curva
 const m=[[0,.55],[.02,.82],[.06,.96],[.12,1],[.76,1],[.83,.95],[.89,.8],[.94,.58],[.975,.34],[1,0]];
 const base=m.map(([u,v])=>[a+u*L,z-v*w]).concat(m.slice(0,-1).reverse().map(([u,v])=>[a+u*L,z+v*w]));
 face(base.map(p=>[p[0],h,p[1]]),tipo=='oleo'?[170,75,55]:[150,60,50]);
 base.forEach((p,i)=>{const n=base[(i+1)%base.length];[[0,8,[165,40,35]],[8,h-2,tipo=='apoio'?({Molhe:[35,110,80],'GO ':[200,120,30],Aliseo:[110,60,130],Inter:[30,100,160],DOME:[150,40,45],NOV:[30,120,130]}[Object.keys({Molhe:1,'GO ':1,Aliseo:1,Inter:1,DOME:1,NOV:1}).find(k=>T[atual].n.startsWith(k))]||[45,62,90]):[45,62,90]],[h-2,h,[225,230,235]]].forEach(([y0,y1,c])=>{
  face([[p[0],y0,p[1]],[n[0],y0,n[1]],[n[0],y1,n[1]],[p[0],y1,p[1]]],c);if(y0>=8)M[M.length-1].brilho=.1;});});
if(plano)base.forEach((p,i)=>{const n=base[(i+1)%base.length],o=q=>[x+(q[0]-x)*1.025,z+(q[1]-z)*1.22],P=o(p),Q=o(n);
  face([[p[0],.6,p[1]],[n[0],.6,n[1]],[Q[0],.6,Q[1]],[P[0],.6,P[1]]],[150,200,220])});
 if(tipo=='apoio'){ // apoio offshore: superestrutura na proa e convés livre a ré
  const W=[235,240,245],V=[30,60,90],C=[[190,70,55],[50,110,170],[60,140,90],[200,150,50]];
  for(let i=0;i<3;i++){box(a+L*(.73-i*.005),h+i*9,z,L*(.2-i*.02),7,B*(.82-i*.07),W);box(a+L*(.73-i*.005),h+i*9+7,z,L*(.19-i*.02),2,B*(.78-i*.07),V)}
  box(a+L*.715,h+27,z,L*.11,6,B*1.02,W);box(a+L*.715,h+29,z,L*.112,2.5,B*1.03,V);box(a+L*.715,h+33,z,L*.09,2,B*.7,W);
  for(const k of[-1,1]){box(a+L*.62,h,z+k*B*.3,L*.025,38,B*.11,[255,160,40]);box(a+L*.34,h,z+k*w*.86,L*.54,7,2,[170,60,50])}
  cil(a+L*.855,h+22,z,B*.66,2,[60,150,110],8);box(a+L*.855,h,z,3,22,3,W);box(a+L*.7,h+35,z,2,18,2,W);cil(a+L*.7,h+53,z,7,5,W,8);
  if(L>=180&&/TechnipFMC|NOV|DOME/.test(T[atual].n)){cil(a+L*.22,h,z,B*.82,3,[90,95,105],20);cil(a+L*.22,h+3,z,B*.68,9,[230,140,60],20);cil(a+L*.22,h+12,z,B*.24,3,[40,45,55],12);
   const u=a+L*.42;for(const k of[-1,1]){viga([u-14,h,z+k*B*.3],[u,h+62,z+k*5],1.6,[255,195,40]);viga([u+14,h,z+k*B*.3],[u,h+62,z+k*5],1.6,[255,195,40])}box(u,h+60,z,12,7,14,[255,195,40]);viga([u,h+64,z],[a+L*.02,h+4,z],.8,[30,30,35])}
  else{const n=T[atual].n,Y=[255,195,40],K=[55,60,70];
   if(n.startsWith('Inter')){ // manuseio de âncoras: guinchos, rolo de popa, âncoras e pórtico
    for(const u of[.5,.4]){box(a+L*u,h,z,L*.06,8,B*.55,K);cil(a+L*u,h+8,z,B*.28,6,Y,14)}box(a+L*.015,h-2,z,L*.03,5,B*.8,K);
    for(const k of[-1,1]){viga([a+L*.08,h,z+k*B*.42],[a+L*.05,h+34,z+k*B*.22],1.8,Y);box(a+L*.22,h,z+k*B*.2,L*.13,3,3,K);box(a+L*.16,h,z+k*B*.2,3,3,B*.3,K)}box(a+L*.05,h+32,z,4,4,B*.5,Y)}
   else if(n.startsWith('Molhe')){ // granéis: tanques no convés
    for(let i=0;i<5;i++)for(const k of[-1,1])cil(a+L*(.12+i*.095),h,z+k*B*.2,B*.27,13,[215,222,228],14)}
   else if(n.startsWith('GO ')){ // resposta ambiental: carretéis de barreira e braço recolhedor
    for(let i=0;i<3;i++){cil(a+L*(.14+i*.14),h,z-B*.14,B*.4,9,[250,120,30],16);cil(a+L*(.14+i*.14),h+9,z-B*.14,B*.16,2,K,10)}viga([a+L*.45,h+6,z+B*.3],[a+L*.2,h+4,z+B*1.1],1.6,Y)}
   else if(n.startsWith('Aliseo')){ // tubos no convés
    for(let i=0;i<5;i++)for(let k=0;k<2;k++)box(a+L*.34,h+k*4,z-B*.3+i*B*.15+k*2,L*.5,3.4,3.4,[[170,100,70],[140,85,60]][k])}
   else for(let i=0;i<5;i++)box(a+L*(.1+i*.085),h,z+(i%2?-1:1)*B*.18,L*.065,5+i%3*2,B*.34,C[i%4])}
  box(a+L*.52,h,z-B*.3,6,24,6,[255,195,40]);viga([a+L*.52,h+24,z-B*.3],[a+L*.38,h+34,z],1.3,[255,195,40]);
  if(plano)for(let u=.14;u<.74;u+=.1)for(const k of[-1,1])box(a+u*L,5,z+k*(w+1.2),6,9,2.4,[25,28,32]);
  return}
 // casario em andares, passadiço, janelas, chaminé e mastro
 for(let i=0;i<4;i++){box(a+L*.09,h+i*8,z,L*(.095-i*.008),6,B*(.85-i*.05),[235,240,245]);box(a+L*.09,h+i*8+6,z,L*(.085-i*.008),2,B*(.8-i*.05),[40,70,100])}
 if(plano)for(let u=.16;u<.74;u+=.08)for(const k of[-1,1]){box(a+u*L,5,z+k*(w+1.2),6,9,2.4,[25,28,32]);box(a+u*L,h,z+k*(w-2),3,3,3,[240,200,40])}
 box(a+L*.095,h+32,z,L*.05,6,B*.98,[235,240,245]);cil(a+L*.045,h,z,11,44,[255,160,40],12);box(a+L*.1,h+38,z,2,18,2,[220,220,220]);box(x+L*.47,h,z,2,14,2,[220,220,220]);
 if(plano){box(a+L*.9,h,z,L*.05,5,B*.4,[90,100,115]);for(const k of[-1,1]){cil(a+L*.9,h+5,z+k*B*.22,5,4,[255,195,40],10);box(a+L*.13,h+24,z+k*(w-1),L*.07,5,4,[255,120,40])}} // guincho de âncora e baleeiras
 if(tipo=='minerio')for(let i=0;i<7;i++){box(a+L*(.2+i*.095),h,z,L*.07,4,B*.6,[230,150,70]);
  if(plano){box(a+L*(.2+i*.095),h+4,z,L*.072,1,B*.62,[190,110,55]);for(const k of[-1,1])box(a+L*(.2+i*.095),h,z+k*B*.34,L*.075,2,2,[90,95,105]);if(i<6)box(a+L*(.2475+i*.095),h,z,3,5,B*.66,[165,95,50])}} // tampas, trilhos e travamentos das escotilhas
 if(tipo=='oleo'){box(x+L*.03,h,z,L*.68,3,5,[255,220,90]);for(let i=0;i<4;i++)box(a+L*(.28+i*.14),h,z,6,7,B*.7,[200,200,120]);
  if(plano){box(x,h,z-B*.28,16,8,10,[190,195,205]);for(let i=0;i<3;i++)cil(x-6+i*6,h+8,z-B*.28,3.4,5,[90,220,255],10);box(x,h+3,z-B*.14,3,3,B*.3,[255,220,90]);box(x+L*.03,h+7,z,L*.66,1.2,3.4,[210,215,222]);for(let u=.22;u<.84;u+=.1){box(a+L*u,h+3,z,1.6,4,3,[120,130,140]);cil(a+L*u,h+3,z-B*.18,2.6,3,[230,80,60],8)}}} // manifold, passarela central e válvulas
 if(tipo=='gas')for(let i=0;i<4;i++){const cx=a+L*(.27+i*.15);cil(cx,h,z,B*.7,16,[210,230,255]);cil(cx,h+16,z,B*.45,7,[240,250,255]);
  if(plano)cil(cx,h+8,z,B*.72,1.4,[120,170,220],16)} // faixa dos tanques esféricos
 if(tipo=='apoio'){box(q-L*.12,h,z,L*.14,26,B*.8,[235,240,245]);box(a+L*.4,h,z,L*.4,3,B*.7,[120,200,140]);box(a+L*.4,h,z,7,30,7,[255,210,60]);box(a+L*.47,h+30,z,L*.16,4,5,[255,210,60])}
 if(tipo=='carga')for(let i=0;i<4;i++){box(a+L*(.27+i*.15),h,z,26,8,B*.65,[60,190,140]);box(a+L*(.35+i*.15),h,z,7,28,7,[255,210,60])}
}
function quebramar(z,l){if(plano){const n=Math.round(l/8);for(let i=0;i<=n;i++)for(let k=0;k<5;k++){const h=[5,11,15,11,5][k]+((i*7+k*3)%4),x=-l/2+i*l/n+((i+k)%3)*1.6,q=z-18+k*9+((i*5+k)%3),w=8+(i+k*2)%4,c=[[128,122,112],[150,144,132],[104,102,98]][(i*2+k)%3];
  const a=x-w/2,b=x+w/2,e=q-5,d=q+5,t=[x+((i*3+k)%5-2),h,q+((i+k*3)%5-2)];for(const[p,r]of[[[a,e],[b,e]],[[b,e],[b,d]],[[b,d],[a,d]],[[a,d],[a,e]]])face([[p[0],0,p[1]],[r[0],0,r[1]],t],c)}
 box(0,14,z,l,4,6,[195,200,206]);
 for(const u of[-.48,0,.48]){cil(u*l,18,z,6,16,[240,240,240],10);cil(u*l,34,z,7.5,4,[255,90,70],10);box(u*l,38,z,3,3,3,[255,245,190])} // faroletes do quebra-mar (ilustrativos)
 return}
 for(let i=0;i<14;i++)box(-l/2+i*l/13,0,z+(i%2)*5,l/15,12,34,[120,125,135])}
// v69: sombra de contato de pier/caixoes sobre a agua (assenta a estrutura;
// agua=2 fica fora do enquadramento e do contorno)
// v91: sombra de contato com borda em degraus (halo maior e mais claro sob o
// nucleo escuro) — de perto nao le mais como retangulo de borda dura
// v96: sombra com gradiente de verdade por vertice (cs): aneis concentricos
// interpolados no shader, da cor quase da agua ate o nucleo escuro. Os degraus
// chapados da v91 diferiam pouco entre si, mas o externo saltava direto para a
// agua clara (verde +52, azul +64) e a borda lia dura no navegador real.
function sombraGradiente(anel){ // anel(escala) -> pontos [x,y,z] do contorno
 const cores=plano?[[15,80,110],[10,52,76],[6,34,52]]:[[10,52,76],[7,38,58],[4,26,44]],
  escalas=[1.22,1.1,1],aneis=escalas.map(anel);
 for(let r=0;r<2;r++)for(let i=0;i<aneis[r].length;i++){const j=(i+1)%aneis[r].length;
  M.push({p:[aneis[r][i],aneis[r][j],aneis[r+1][j],aneis[r+1][i]],
   cs:[cores[r],cores[r],cores[r+1],cores[r+1]],c:cores[r+1],agua:2})}
 face(aneis[2],cores[2]);M[M.length-1].agua=2}
function sombraAgua(x,z,l,w){sombraGradiente(e=>{const P=[];
 for(let i=0;i<28;i++){const g=i*Math.PI/14,co=Math.cos(g),si=Math.sin(g);
  P.push([x+Math.sign(co)*Math.pow(Math.abs(co),.55)*(l/2+14)*e,.3,z+Math.sign(si)*Math.pow(Math.abs(si),.55)*(w/2+11)*e])}return P})}
function sombraElipse(x,z,rx,rz,y=.32){sombraGradiente(e=>{const P=[];
 for(let i=0;i<24;i++){const g=i*Math.PI/12;P.push([x+Math.cos(g)*rx*e,y,z+Math.sin(g)*rz*e])}return P})}
function pier(x,z,l,w){sombraAgua(x,z,l+24,w+30);box(x,11,z,l,5,w,[170,185,195]);for(let i=0;i<=10;i++)box(x-l/2+i*l/10,0,z,7,11,w*.8,[90,110,125])}
// guindaste móvel portuário: chassi, sapatas, torre, cabine e lança que gira
function movel(x,z,g){const Y=[255,195,40],K=[40,45,55],px=x+Math.sin(g)*55,pz=z-Math.cos(g)*55;
 box(x,19,z,30,7,14,K);for(const i of[-18,18])for(const k of[-12,12]){box(x+i,16,z+k,6,3,6,K);viga([x,23,z],[x+i,19,z+k],1,Y)}
 box(x,26,z,16,8,14,Y);box(x,34,z,6,38,6,Y);box(x+6,56,z,8,8,8,[235,240,245]);box(x-Math.sin(g)*12,28,z+Math.cos(g)*12,14,9,9,K);
 viga([x,50,z],[px,86,pz],1.6,Y);viga([x,72,z],[px,86,pz],.5,K);viga([px,86,pz],[px,40,pz],.3,K);box(px,37,pz,9,3,5,[230,80,50])}
function viga(a,b,e,c){face([[a[0]-e,a[1],a[2]],[a[0]+e,a[1],a[2]],[b[0]+e,b[1],b[2]],[b[0]-e,b[1],b[2]]],c);face([[a[0],a[1]-e,a[2]],[a[0],a[1]+e,a[2]],[b[0],b[1]+e,b[2]],[b[0],b[1]-e,b[2]]],c)}
function guindaste(x,z,lado){if(plano){const Y=[255,195,40],K=[40,45,55],p=z+lado*41;
 for(const i of[-12,12])for(const k of[-8,8]){box(x+i,16,z+k,4,45,4,Y);box(x+i,16,z+k,8,4,6,K)}
 for(const k of[-8,8]){viga([x-12,20,z+k],[x+12,58,z+k],.8,Y);viga([x+12,20,z+k],[x-12,58,z+k],.8,Y)}
 box(x,61,z,32,5,22,Y);box(x,66,z,16,11,16,[235,240,245]);box(x,69,z+lado*8,12,5,1.5,[40,90,130]);box(x,66,z-lado*17,20,9,9,K);
 viga([x,66,z+lado*8],[x,72,p],1.8,Y);box(x,66,z-lado*5,4,30,4,Y);viga([x,96,z-lado*5],[x,72,p],.6,K);viga([x,96,z-lado*5],[x,75,z-lado*18],.6,K);
 viga([x,72,p],[x,40,p],.35,K);box(x,37,p,14,3,6,[230,80,50]);return}
 box(x-12,16,z,6,45,6,[255,205,50]);box(x+12,16,z,6,45,6,[255,205,50]);box(x,61,z,34,8,16,[255,205,50]);box(x,65,z+lado*30,7,5,66,[255,225,110])}
function longo(x0,x1,y,z,h,w,c){const n=Math.ceil((x1-x0)/50),p=(x1-x0)/n;for(let i=0;i<n;i++)box(x0+p*(i+.5),y,z,p,h,w,c)
 if(plano&&y>=8&&w>=12)for(let i=0;i<=n*2;i++)for(const k of[-.38,.38])box(x0+p*i/2,0,z+k*w,2.5,y,2.5,[95,105,115])
 if(plano&&y>=8&&w>=15)for(let i=1;i<n;i+=2){box(x0+p*i,y+h,z+w*.45,1.4,20,1.4,[150,160,170]);box(x0+p*i,y+h+20,z+w*.4,5,2,4,[255,245,190])}}
function ponte(x0,x1,t){longo(x0,x1,11,0,4,16,[170,185,195]);longo(x0,x1,17,-4,3,4,[230,120,40]);
 if(plano){box((x0+x1)/2,15,7.5,x1-x0,1.2,1.2,[200,205,212]);for(let x=x0+20;x<x1;x+=60){box(x,15,6,1.4,16,1.4,[150,160,170]);box(x,31,3.5,5,2.2,4,[255,245,190])}} // guarda-corpo e postes da ponte (ilustrativos)
 for(let x=x0;x<x1;x+=45)box(x,0,0,5,11,13,[90,110,125]);
 for(let i=0;i<(x1-x0)/40;i++)box(x0+(i*40+t*18)%(x1-x0),20,-4,11,3,4,[255,90,50])}
function rebocadores(x){longo(x-85,x+85,11,30,5,22,[150,165,175]);
 for(const d of[-45,45]){sombraElipse(x+d,58,24,10);box(x+d,0,58,36,9,13,[235,120,40]);box(x+d-5,9,58,12,9,9,[240,240,245]);
  if(plano){box(x+d-5,18,58,13,1.6,10,[60,110,150]);cil(x+d+8,9,58,3,12,[40,45,55],8);box(x+d+8,21,58,3.4,3.4,3.4,[255,245,190]);
   for(const u of[-14,14])box(x+d+u,9,52,4,4,4,[25,28,32])}} // rebocadores em detalhe (ilustrativo, só plano)
 if(plano)for(let u=-70;u<=70;u+=35){box(x+u,16,24,3,3,3,[240,200,40]);box(x+u,3,43,6,10,3,[25,28,32])}}
// v60: amarras do navio aos cabeços do cais (leitura de atracação; ilustrativo)
function amarras(x,z,L,B,zq,yq=16,sgn=1){if(!plano)return;const K=[35,40,48];for(const s of[-1,1]){viga([x+s*L*.4,20,z+sgn*B*.3],[x+s*L*.47,yq,zq],.35,K);viga([x+s*L*.3,20,z+sgn*B*.38],[x+s*L*.38,yq,zq],.35,K);box(x+s*L*.47,yq,zq,3,3,3,[240,200,40]);box(x+s*L*.38,yq,zq,3,3,3,[240,200,40])}}
// detalhe de berço das bases do T2: defensas flutuantes, escada de acesso e
// postes de amarração extras (ilustrativo, só no modo plano)
function berco(x,z,L,B,zq,sgn=1){if(!plano)return;const n=Math.max(3,Math.round(L/45));
 for(let i=0;i<n;i++){const u=x-L*.36+i*(L*.72/(n-1));box(u,0,z+sgn*(B/2+3),14,7,6,[25,28,32]);box(u,7,z+sgn*(B/2+3),14,1.6,6,[240,200,40])}
 viga([x+L*.18,16,zq],[x+L*.24,26,z+sgn*B*.32],.9,[200,205,212]);viga([x+L*.18,16,zq],[x+L*.24,23,z+sgn*B*.32],.5,[120,130,140]);
 for(const s of[-1,1]){box(x+s*L*.52,16,zq,3.4,4,3.4,[240,200,40]);box(x+s*L*.52,20,zq,5,1.6,5,[90,100,115])}}
// remapeia as faces criadas por fn (para girar ou espelhar um conjunto)
// v98/v102: boias de canal no entorno das maquetes (T-ORE, T-MULT, GNA e bases do T2) (ilustrativas, só no plano):
// vermelha/verde alternadas com luz no topo, leitura de via navegável
function boia(x,z,cor){if(!plano)return;cil(x,0,z,7,5,cor,10);cil(x,5,z,3,7,[60,65,75],8);box(x,12,z,3.4,3.4,3.4,cor)}
function canalBoias(x0,z0,dx,dz,n,sep){for(let i=0;i<n;i++){boia(x0+dx*i*sep,z0+dz*i*sep,[225,60,50]);boia(x0+dx*i*sep-dz*90,z0+dz*i*sep+dx*90,[40,190,110])}}
function mover(fn,m){const n=M.length;fn();for(let i=n;i<M.length;i++)M[i].p=M[i].p.map(m)}
// T-ORE conforme Informações Portuárias da Ferroport (jun/2025). +x = norte, +z = oeste
function minerio(x,t){sombraAgua(x,0,470,58);longo(x-221,x+221,3,0,5,25,[170,185,195]);
 for(const k of[-1,1])for(let i=0;i<14;i++){const u=x-195+i*30;
  box(u,3,k*14.1,3,3.6,3.3,[25,28,32]); // 14 defensas por berço, a cada 30 m
  box(u,8,k*10.5,2.4,2.4,2.4,[240,200,40])} // 14 pontos de amarração
 canalBoias(x-260,-190,1,0,4,170);navio(x,-40.8,300,50,'minerio');navio(x,40.8,300,50,'minerio');amarras(x,-40.8,300,50,-11,10);amarras(x,40.8,300,50,11,10,-1);
 if(plano){viga([x+118,8,-12],[x+132,24,-24],.8,[200,205,212]);viga([x+118,8,12],[x+132,24,24],.8,[200,205,212])} // escadas de acesso aos navios (ilustrativas)
 // um único carregador, atendendo um berço de cada vez
 const c=x+Math.sin(t*.25)*90,lado=Math.sin(t*.08)>0?1:-1;guindaste(c,0,lado);
 if(plano){box(x,15,-7.5,430,5,6,[198,204,212]);for(let u=-200;u<=200;u+=50)box(x+u,8,-7.5,3,7,3,[120,130,140]);box(x-196,8,-7.5,20,28,17,[225,230,238]);box(x-196,36,-7.5,22,2,19,[60,110,150])} // galeria de correia e torre (ilustrativos)
 box(x,8,0,442,2,4,[70,70,75]);for(let i=0;i<14;i++){const u=x-221+((i*32+t*14)%Math.max(32,c-x+221));box(u,10,0,9,2,3,[170,80,50])}
 // ponte chega pelo oeste na extremidade sul; píer de rebocadores no lado norte
 box(x-232,0,478,440,9,96,[66,108,70]);box(x-232,0,427,440,5,8,[196,180,132]); // costa (ponte encurtada)
 mover(()=>ponte(12,436,t),([u,y,w])=>[x-226+w,y,u]);
 box(x-214,3,135,18,5,100,[150,165,175]);for(const d of[112,158]){box(x-197,0,d,11,7,32,[235,120,40]);box(x-197,7,d+5,8,7,10,[240,240,245])}}
function caixoes(x0){sombraAgua(x0+712,36,1460,86);for(let i=0;i<47;i++){const x=x0+i*1424/47+15;box(x,0,48,28,19,30,[125,130,138]);box(x,0,18,28,14,24,[170,185,195])}
 if(!plano)return;const P=[[230,140,60],[80,190,120],[215,222,228]];
 // muro, enrocamento do lado do mar, tubulações, postes, sala de controle e faróis
 box(x0+712,19,61,1420,9,4,[185,190,198]);
 for(let i=0;i<190;i++){const x=x0+i*7.5+4;for(let k=0;k<3;k++)box(x+(k%2)*3,0,69+k*9,8,13-k*4+(i*7+k*5)%4,9,[[125,118,108],[150,144,132],[102,100,96]][(i+k)%3])}
 P.forEach((c,k)=>{box(x0+712,21,38+k*6,1380,2.2,2.6,c);for(let x=x0+60;x<x0+1400;x+=70)box(x,19,38+k*6,2,2,4,[60,65,75])});
 for(let x=x0+40;x<x0+1420;x+=110){box(x,19,55,1.6,24,1.6,[150,160,170]);box(x,43,53,6,2.5,4,[255,245,190])}
 box(x0+90,19,50,46,16,18,[225,230,238]);box(x0+90,35,50,48,2,20,[60,110,150]);
 for(const x of[x0+18,x0+1425]){cil(x,19,48,9,30,[240,240,240],12);cil(x,49,48,12,6,[255,90,70],12)}}
function toil(x0){caixoes(x0);canalBoias(x0+90,-215,1,0,5,310);[[250,300,50],[700,340,61],[1150,340,61]].forEach(b=>{const x=x0+b[0];navio(x,-20-b[2]/2,b[1],b[2],'oleo');
 for(const d of[-66,0,66]){if(!plano){box(x+d,14,8,7,24,7,[90,220,255]);box(x+d,36,-8,5,4,34,[90,220,255]);continue}
  // braço de carregamento articulado sobre plataforma
  const c=[90,220,255];box(x+d,14,12,14,5,14,[190,195,205]);box(x+d,19,12,4,22,4,c);viga([x+d,41,12],[x+d,54,-4],1.6,c);viga([x+d,54,-4],[x+d,24,-20-b[2]*.22],1.2,c);box(x+d,41,17,5,6,6,[60,65,75])}
 // dolfins com defensas e passarela
 if(plano)for(const u of[-.3,-.1,.1,.3]){box(x+u*b[1],0,-13,14,13,12,[165,172,182]);box(x+u*b[1],4,-19.5,10,8,3,[25,28,32]);box(x+u*b[1],11,-2,3,2,18,[150,160,170])}amarras(x,-20-b[2]/2,b[1],b[2],-8,14);
 if(plano){viga([x+b[1]*.32,20,-11],[x+b[1]*.32+15,31,-20-b[2]*.28],.8,[200,205,212]);viga([x+b[1]*.32+3,20,-11],[x+b[1]*.32+18,31,-20-b[2]*.28],.8,[200,205,212]);box(x+b[1]*.32+1.5,19,-9,9,1.5,6,[150,160,170])} // escada de acesso ao petroleiro (ilustrativa)
 })}
// usina em ciclo combinado (ilustrativa): 3 turbinas a gás, caldeiras, turbina a vapor e subestação
function usina(){const G=[105,120,130],W=[225,230,238],A=[60,120,170],K=[70,75,85];
 box(0,16,83,5,3,120,[255,220,90]);box(0,0,188,380,12,100,G);box(0,12,142,370,.8,6,[60,65,75]);
 for(let i=0;i<3;i++){const x=-145+i*68;box(x,12,160,26,14,14,K);box(x,12,176,22,18,18,W);box(x,30,176,23,2,19,A);
  box(x,12,197,30,34,22,[170,180,192]);for(let k=0;k<3;k++)box(x,18+k*10,197,31,1,23,[90,100,115]);cil(x,12,218,11,74,[235,238,242],16);cil(x,80,218,11.6,6,[230,80,60],16)
  viga([x+13,30,197],[x+34,30,168],1,[230,140,60])}
 armazem(68,172,52,40);for(let i=0;i<8;i++){box(35+i*10,12,213,8,9,20,[150,165,180]);cil(35+i*10,21,213,6,2,K,10)}
 for(let i=0;i<4;i++)for(let k=0;k<3;k++){const x=115+i*20,z=158+k*22;box(x,12,z,10,9,8,K);box(x,21,z,2,7,2,W);box(x,12,z+9,1.4,22,1.4,[180,185,195])}
 for(let k=0;k<3;k++)viga([115,34,167+k*22],[175,34,167+k*22],.6,[180,185,195]);
 for(const x of[205,265]){box(x,0,188,8,4,8,G);for(const a of[-6,6])for(const b of[-6,6])viga([x+a,4,188+b],[x,62,188],.7,[180,185,195]);box(x,56,188,2,2,24,[180,185,195])}
 for(const z of[177,199])viga([175,32,z],[205,56,z],.35,K),viga([205,56,z],[265,56,z],.35,K)}
const T=[
{n:'T1 – Visão geral',kz:1.3,i:'T-ORE e T-OIL: quebra-mar paralelo a leste do píer, a cerca de 560 m (estimado pelos faroletes); ponte encurtada',f(t){minerio(0,t);mover(()=>toil(-712),([x,y,z])=>[x,y,-z-512])}},
{n:'T-ORE – Minério de ferro',kz:1.3,i:'Píer de 442 × 25 m, berços Leste e Oeste, um carregador, ponte pelo oeste',f(t){minerio(0,t)}},
{n:'T-OIL – Petróleo',i:'Quebra-mar de 47 caixões (1.424 m); berços Sul, Central e Norte',f(){toil(-712)}},
{n:'T-MULT – Multicargas (T2)',i:'Cais de 500 m; dois berços para Panamax (navio-tipo de 250 × 40 m); pátios ilustrativos',f(t){
 longo(-250,250,0,0,16,120,[105,120,130]);if(plano){ // cais: faixas, borda de segurança, postes, pilhas de contêineres e caminhões (ilustrativos)
  box(0,16,-57,500,1,4,[245,200,40]);for(let x=-238;x<=238;x+=28)box(x,3,-61,7,11,3,[25,28,32]); // defensas do caisfor(const z of[-6,14])for(let x=-240;x<240;x+=22)box(x,16,z,11,.6,1.4,[230,235,235]);
  for(let x=-230;x<=230;x+=92){box(x,16,56,2,38,2,[150,160,170]);box(x,54,53,8,3,5,[255,245,190])}
  const C=[[190,70,55],[50,110,170],[60,140,90],[200,150,50]];
  for(let i=0;i<4;i++)for(let k=0;k<1+i%3;k++){box(233,16+k*8,21+i*10,17,7.6,9,C[(i+k)%4]);box(224.4,16+k*8,21+i*10,.6,7.6,8.4,[35,40,48])} // portas dos conteineres
  {const x=205+Math.sin(t*.35)*18;box(x,18,36,26,4,10,[50,55,65]);box(x-4,22,36,10,9,9,[235,240,245]);for(const u of[-9,9])for(const k of[-5,5])box(x+u,16,36+k,5,5,2,[20,20,25]);viga([x+6,30,36],[x+24,52,36],2.2,[255,195,40]);box(x+26,49,36,16,3,9,[255,195,40])} // reach stacker (ilustrativo)
  for(let i=0;i<3;i++){const d=i%2?-1:1,x=((t*22*d+i*170)%460+460)%460-230,z=4+d*6;
   box(x,18,z,24,3,8,[50,55,65]);box(x-d*3,21,z,17,8,8,C[(i+1)%4]);box(x+d*9,21,z,6,9,8,[235,240,245]);
   for(const u of[-9,-4,9])for(const k of[-4,4])box(x+d*u,16,z+k,3.5,3.5,1.5,[20,20,25])}}canalBoias(-330,-240,1,0,4,220);navio(-122,-83,250,40,'carga');navio(128,-83,250,40,'carga');amarras(-122,-83,250,40,-58);amarras(128,-83,250,40,-58);
 if(plano){ // v89: berços do T-MULT em detalhe (ilustrativo, só no plano): cabeços, escadas aos navios, moegas de granel e pá carregadeira junto às pilhas
  for(let x=-235;x<=235;x+=47)box(x,16,-52,3.6,3.6,3.6,[240,200,40]);
  for(const x of[-210,40]){viga([x,17,-56],[x+14,27,-70],.8,[200,205,212]);viga([x+3,17,-56],[x+17,27,-70],.8,[200,205,212]);box(x+1.5,16.5,-54,8,1.5,5,[150,160,170])}
  for(const x of[-165,-35]){for(const u of[-9,9])for(const k of[-7,7])box(x+u,16,-32+k,2,20,2,[120,130,140]);
   face([[x-13,44,-43],[x+13,44,-43],[x+4,34,-36],[x-4,34,-36]],[190,120,60]);face([[x-13,44,-21],[x+13,44,-21],[x+4,34,-28],[x-4,34,-28]],[165,105,52]);
   face([[x-13,44,-43],[x-13,44,-21],[x-4,34,-28],[x-4,34,-36]],[175,112,56]);face([[x+13,44,-43],[x+13,44,-21],[x+4,34,-28],[x+4,34,-36]],[150,96,48]);
   box(x,16,-32,9,18,9,[90,100,115])}
  {const x=-118,z=8;box(x,19,z,17,6,9,[255,195,40]);box(x-3,25,z,8,7,8,[235,240,245]);
   for(const u of[-6,6])for(const k of[-5,5])cil(x+u,16,z+k,4.4,2.4,[20,20,25],10);
   viga([x+7,26,z-3],[x+20,20,z-3],1.1,[255,195,40]);viga([x+7,26,z+3],[x+20,20,z+3],1.1,[255,195,40]);
   box(x+23,16.5,z,7,5,13,[120,130,140])}}
 for(const x of[-125,125]){const l=Math.sin(t*.4+x)*25;if(plano)movel(x+l,-42,Math.sin(t*.3+x)*.5);else{box(x+l,16,-42,16,8,16,[90,90,95]);box(x+l,24,-42,7,40,7,[255,205,50]);box(x+l,62,-66,5,5,56,[255,225,110])}
  box(x+55,16,-25,20,16,18,[90,220,255])}
 if(plano)for(let i=0;i<4;i++){const x=-200+i*65;monte(x,30,27,19,23,i%2?[196,128,66]:[132,120,112]);box(x+31,16,30,2,6,40,[165,170,178])}else for(let i=0;i<4;i++){const x=-200+i*65;for(let k=0;k<3;k++)box(x,16+k*7,30,48-k*14,7,38-k*11,i%2?[190,120,60]:[120,110,105])}
 for(const x of[90,180]){if(plano){armazem(x,32,70,40);continue}box(x,16,32,70,20,40,[60,150,200]);box(x,36,32,74,5,24,[140,210,235])}}},
{n:'GNA – Regaseificação de GNL (T2)',i:'FSRU atracada; metaneiro ao lado e usina são ilustrativos',f(){
 canalBoias(-330,-260,1,0,4,220);pier(0,20,360,26);if(plano)for(let x=-170;x<=170;x+=34)box(x,3,5,7,11,3,[25,28,32]);navio(0,-34,300,52,'gas');navio(-10,-118,285,45,'gas');amarras(0,-34,300,52,9);
 if(plano){ // v88: berço da GNA em detalhe (ilustrativo, só no plano): defensas flutuantes e mangotes entre FSRU e metaneiro, passarela ao píer e cabeços
  for(const x of[-120,-60,0,60,120]){cil(x,2,-78,9,7,[25,28,32],12);cil(x,9,-78,9.6,1.6,[245,200,40],12)}
  for(const x of[-60,0,60]){let p=[x,26,-58];for(let i=1;i<=5;i++){const q=[x,26-Math.sin(i/5*Math.PI)*7,-58-i*7.6];viga(p,q,.9,[215,222,228]);p=q}box(x,24,-58,6,4,4,[230,140,60]);box(x,24,-96,6,4,4,[230,140,60])}
  viga([-95,17,8],[-95,25,-10],.8,[200,205,212]);viga([-92,17,8],[-92,25,-10],.8,[200,205,212]);box(-93.5,16.5,10,7,1.5,5,[150,160,170]);
  for(let x=-150;x<=150;x+=50)box(x,16,9,3.4,3.4,3.4,[240,200,40]);
  for(let x=-160;x<=160;x+=64){box(x,16,31,1.6,22,1.6,[150,160,170]);box(x,38,29,6,2.5,4,[255,245,190])}}
 if(plano){for(const x of[-105,-35,35,105]){box(x,16,27,26,11,10,[150,165,178]);cil(x-6,27,27,7,8,[210,225,235],12);cil(x+7,27,27,5,6,[230,140,60],10)}box(0,29,13,320,2,3,[230,140,60])} // skids de regaseificação e linha de vapor (ilustrativos)
 [-60,0,60].forEach(x=>{box(x,16,20,7,30,7,[90,220,255]);box(x,44,8,7,5,32,[90,220,255])});
 if(plano){usina()}else{box(0,16,95,6,4,130,[255,220,90]);box(0,0,190,220,12,80,[105,120,130]);
 for(let i=-1;i<=1;i++){box(i*60,12,185,42,30,40,[200,205,215]);box(i*60+12,42,200,9,55,9,[255,120,80])}}
 quebramar(250,500)}}];
// Demais terminais do T2: dimensões do navio-tipo oficiais; cais e apoios são hipóteses ilustrativas
function cais(L,B,tipo,extra){const C=L*1.35;box(0,0,B/2+34,C,16,60,[105,120,130]);if(plano)for(let x=-C/2+14;x<C/2;x+=30)box(x,3,B/2+2,7,11,3,[25,28,32]);
 for(let i=0;i<=8;i++)box(-C/2+i*C/8,16,B/2+8,4,4,4,[255,220,90]);navio(0,0,L,B,tipo);amarras(0,0,L,B,B/2+8);if(tipo=='oleo'&&L==185){box(C*.95,0,44,C*.55,16,60,[105,120,130]);navio(C*.95,0,95,20,'apoio')}if(extra)extra(C,B/2+45);if(plano)vestir(C,B)}
// cais das bases: borda, pista, postes, guindaste móvel, caminhão e paletes (ilustrativos)
function vestir(C,B){const z=B/2,t=performance.now()/1000,n=Math.floor(C/22);
 box(0,16,z+5.5,C,1,2.5,[245,200,40]);for(let i=0;i<n;i++)box(-C/2+(i+.5)*C/n,16,z+46,C/n*.5,.6,1.2,[230,235,235]);
 for(let i=0;i<5;i++){const x=-C/2+4+i*(C-8)/4;box(x,16,z+62,1.6,30,1.6,[150,160,170]);box(x,46,z+60,6,2.5,4,[255,245,190])}
 if(C>180)movel(-C*.3,z+19,Math.sin(t*.3)*.5);
 const x=(t*14%C)-C/2;box(x,18,z+46,18,2.5,7,[50,55,65]);box(x-3,20.5,z+46,12,6,7,[190,70,55]);box(x+7,20.5,z+46,4.5,7,7,[235,240,245]);
 for(const u of[-6,6])for(const k of[-3.5,3.5])box(x+u,16,z+46+k,3,3,1.4,[20,20,25]);
 for(let i=0;i<4;i++)box(C*.18+i*11,16,z+15,8,4+i%2*3,7,[[60,140,90],[50,110,170]][i%2])}
// galpão com telhado de duas águas, portão e janelas
// monte de granel: cone alongado e irregular
function monte(x,z,rx,rz,h,c){const n=18,P=[...Array(n)].map((_,i)=>{const g=i*2*Math.PI/n,v=1+((i*7)%5-2)*.025;return[x+Math.cos(g)*rx*v,z+Math.sin(g)*rz*v]});
 P.forEach((p,i)=>{const q=P[(i+1)%n],m=.88+((i*5)%4)*.06;face([[p[0],16,p[1]],[q[0],16,q[1]],[x+3,16+h,z],[x-3,16+h,z]],c.map(v=>Math.min(255,v*m|0)))})}
function armazem(x,z,w,d){const a=x-w/2,b=x+w/2,e=z-d/2,f=z+d/2;box(x,16,z,w,16,d,[75,145,185]);
 face([[a,32,e],[b,32,e],[b,40,z],[a,40,z]],[190,215,230]);face([[a,32,f],[b,32,f],[b,40,z],[a,40,z]],[150,180,200]);
 for(const k of[a,b])face([[k,32,e],[k,32,f],[k,40,z]],[75,145,185]);
 if(plano){const E=[235,240,245];box(x,39.6,z,w+1,1,1.6,E);for(const q of[e,f]){box(x,31.4,q,w+2,1.2,1.4,E);box(a,16,q,1.4,16,1.4,E);box(b,16,q,1.4,16,1.4,E)}
  for(let i=-2;i<=2;i++){viga([x+i*w/6,32.4,e+.3],[x+i*w/6,40.4,z],.28,E);viga([x+i*w/6,32.4,f-.3],[x+i*w/6,40.4,z],.28,E)} // costuras do telhado
  box(x,16,f+.4,w*.22,11,.8,[35,45,60]);for(const i of[-.36,-.23,.23,.36])box(x+i*w,24,f+.4,w*.07,4,.8,[255,230,150]);for(const i of[-.3,0,.3])cil(x+i*w,38,z,4,4,[160,168,178],8)}
 box(x,16,e-.4,w*.22,11,.8,[35,45,60]);for(const i of[-.36,-.23,.23,.36])box(x+i*w,24,e-.4,w*.07,4,.8,[255,230,150])}
const tanques=(C,z)=>{if(plano)box(0,19,z-C/13,C*.72,1.6,1.6,[230,140,60]);for(let i=-2;i<=2;i++){if(plano){cil(i*C/6,27,z,C/8.8,1.6,[60,150,200],20);box(i*C/6,19,z-C/26,1.6,1.6,C/13,[230,140,60])}cil(i*C/6,16,z,C/9,18,[220,225,230],20);cil(i*C/6,34,z,C/16,4,[255,255,255])}};
const galpao=(C,z)=>{for(let i=-1;i<=1;i++){if(plano){armazem(i*C/3.4,z,C/4.5,28);continue}box(i*C/3.4,16,z,C/4.5,18,28,[60,150,200]);box(i*C/3.4,34,z,C/5,5,18,[120,200,230])}};
const bobinas=(C,z)=>{for(let i=-3;i<=3;i++){if(plano){const x=i*C/8,d=C/10;cil(x,16,z,d,2,[120,90,60]);cil(x,18,z,d*.75,8,[230,140,60]);cil(x,26,z,d,2,[150,115,75]);cil(x,28,z,d*.2,1,[40,40,45]);continue}box(i*C/8,16,z,C/14,8,22,[230,140,60]);box(i*C/8,24,z,C/28,6,12,[255,190,100])}};
// Cada base com arranjo próprio. Itens documentados na descrição; posições e formas em terra são ilustrativas.
{const G=[105,120,130],Y=[255,195,40],K=[40,45,55],O=[230,140,60],Bc=[215,222,228];
const chaoCais=(x0,x1,z0,z1)=>{box((x0+x1)/2,0,(z0+z1)/2,x1-x0,16,z1-z0,G);box((x0+x1)/2,16,z0+2,x1-x0,1,3,[245,200,40]);
 for(let x=x0+12;x<x1;x+=30)box(x,16,z0+7,4,4,4,[255,220,90]);for(let x=x0+25;x<x1;x+=90){box(x,16,z1-4,1.6,30,1.6,[150,160,170]);box(x,46,z1-6,6,2.5,4,[255,245,190])}};
function carretel(x,z,d,t){cil(x,16,z,d,2,[90,95,105],20);cil(x,18,z,d*.82,7,O,20);cil(x,25,z,d*.82,.5,[60,60,65],20);cil(x,25.5,z,d*.3,2,K,12);
 const g=t*.3+x;viga([x,28,z],[x+Math.cos(g)*d*.45,28,z+Math.sin(g)*d*.45],.8,Y)}
function torre(x,z,h){for(const i of[-7,7])for(const k of[-7,7])box(x+i,16,z+k,2,h,2,Y);for(let y=16;y<h;y+=14){viga([x-7,y,z-7],[x+7,y+14,z-7],.6,Y);viga([x+7,y,z+7],[x-7,y+14,z+7],.6,Y)}
 box(x,16+h,z,20,5,20,Y);cil(x,21+h,z,14,4,K,12);viga([x,20+h,z],[x,30,z-38],1.1,[30,30,34])}
function ancora(x,z){box(x,16,z,3,3,26,K);box(x,16,z-12,22,3,3,K);for(const k of[-1,1])viga([x,18,z+13],[x+k*10,18,z+5],1.6,K);box(x,17,z+14,7,3,3,[120,125,135])}
function darsena(x,z){ // dársena coberta, aberta para o mar
 for(const k of[-1,1])box(x+k*16,0,z,4,26,116,G);
 if(plano){box(x,25,z-18,34,3,5,[255,195,40]);box(x+6,21,z-18,8,4,8,[40,45,55]);viga([x+6,21,z-18],[x+6,12,z-18],.35,[40,45,55]);
  for(const k of[-1,1]){box(x+k*13.5,10,z,2,3,104,[90,100,115]);for(let u=-48;u<=48;u+=16)box(x+k*15.5,24,z+u,1.6,2,5,[255,245,190])} // trilhos e luzes internas
  box(x,26,z-56,36,3,3,[120,130,140])} // viga da boca da darsena (ilustrativos)
 for(const k of[-1,1])face([[x+k*18,26,z-58],[x,38,z-58],[x,38,z+58],[x+k*18,26,z+58]],k<0?[190,215,230]:[140,175,200]);
 navio(x,z,0,0,'apoio')}
function barco(x,z,L,B){mover(()=>navio(0,0,L,B,'apoio'),([u,y,w])=>[x+w,y,z-u])} // atracado de popa
function def(n,d,info,fn){T.push({n:n+' – '+d+' (T2)',kz:1.3,i:info,f(t){fn(t)}})}
def('Molhe Sul','Atracação e apoio','Quebra-mar com atracação; navio-tipo até 230 × 34 m (NPCP-CPM, 2023)',t=>{
 if(plano){for(let i=0;i<46;i++){const x=-170+i*7.5;for(let k=0;k<4;k++){const h=18-Math.abs(k-1.5)*6+((i*7+k*3)%5);box(x+((i+k)%3)*2,0,45+k*11,9,h,10,[[120,115,105],[145,140,128],[100,98,92]][(i+k)%3])}}}
 else{box(0,0,62,350,14,44,[125,120,110]);box(0,14,62,350,3,30,[145,140,128])} // v103: enrocamento simplificado na piramide (desempenho no reflexo)
 canalBoias(-300,-170,1,0,4,200);chaoCais(-130,130,20,38);for(const x of[-150,150]){box(x,0,8,10,18,10,G);viga([x,16,8],[x-Math.sign(x)*22,16,24],.8,Bc)}navio(0,0,230,34,'apoio');amarras(0,0,230,34,22);berco(0,0,230,34,22)});
def('GO Tratch','Soluções ambientais','Berço 1: até 91,1 × 25 m (Parâmetros Operacionais, fev/2026); tanques e galpão ilustrativos',t=>{
 canalBoias(-240,-150,1,0,3,240);navio(0,0,91,25,'apoio');amarras(0,0,91,25,17);berco(0,0,91,25,17);chaoCais(-65,65,15,115);armazem(-30,88,52,30);for(let i=0;i<3;i++)for(let k=0;k<2;k++){cil(14+i*19,16,62+k*24,14,14,[220,225,230],18);cil(14+i*19,30,62+k*24,5,3,[60,150,200],12)}
 box(33,19,47,48,2,2,O);box(-40,16,45,26,8,14,[60,140,90]);
 for(let i=0;i<14;i++){const a=i/13*Math.PI;box(Math.cos(a)*62,0,-4-Math.sin(a)*24,8,2.5,3,[250,120,30])}}); // barreira de contenção
def('TLA','Terminal de líquidos','2 berços; tancagem em implantação (11 tanques, 38,6 mil m³ na 1ª fase, licenciado para 108 mil m³, Vast; expansível a 300 mil; em dez/2026 o terminal estava pronto e em comissionamento final, com testes e início do fornecimento de biocombustíveis a rebocadores (Datamar, dez/2026) e contratos âncora Vibra/efen de cerca de 30 mil m³ (BNamericas, dez/2026) e expansão da efen com 3 tanques dedicados (+20 mil m³) prevista para o início de 2027 (efen, dez/2026); confirmação de início da tancagem a conferir)',t=>{
 canalBoias(-320,-180,1,0,4,210);navio(0,0,185,33,'oleo');amarras(0,0,185,33,21);berco(0,0,185,33,21);chaoCais(-125,125,19,190);
 for(let i=0;i<4;i++)for(let k=0;k<2;k++){const x=-87+i*58,z=92+k*56;cil(x,16,z,44,22,[222,226,230],28);cil(x,38,z,30,3,Bc,28);if(plano){for(let j=0;j<12;j++){const g=j*.22-2.4;box(x+Math.cos(g)*23,16+j*1.8,z+Math.sin(g)*23,4,1,4,[90,100,115])}for(let j=0;j<18;j++){const g=j*Math.PI/9;box(x+Math.cos(g)*21.5,38,z+Math.sin(g)*21.5,.8,4,.8,Y)}}cil(x,24,z,44.6,1.5,[60,150,200],28);viga([x+22,16,z],[x+8,39,z-20],.5,Y)}
 for(const z of[62,182])box(0,16,z,236,3,2,[150,160,170]);for(const x of[-118,118])box(x,16,122,2,3,120,[150,160,170]);
 for(const k of[0,5,10])box(0,19+k/3,42+k,210,1.6,1.6,[O,[80,190,120],Bc][k/5]);for(const x of[-30,0,30])viga([x,19,42],[x,32,4],1,[90,220,255]);
 chaoCais(160,270,8,60);navio(215,-4,95,20,'apoio');amarras(215,-4,95,20,10);berco(215,-4,95,20,10)});
def('DOME','Soluções para energia','Cais, posição SPBD e posição MED 1 (atracação de popa)',t=>{
 canalBoias(-330,-180,1,0,4,220);chaoCais(-125,125,19,120);navio(0,0,207,33,'apoio');amarras(0,0,207,33,21);berco(0,0,207,33,21);barco(155,10,95,24);chaoCais(125,185,62,120);
 armazem(-70,92,80,38);armazem(25,95,60,32);for(let i=0;i<6;i++)for(let k=0;k<2;k++)cil(62+i*11,16,50+k*12,6,9+k*3,[O,[60,150,200]][k],10);
 for(let i=0;i<5;i++)box(-100+i*24,16,48,18,3+i%3*2,10,[150,90,60]);movel(35,45,Math.sin(t*.3))});
def('Aliseo','Soluções em logística','Berços de apoio (158 × 32 m) e de balsa (105 × 30 m), Parâmetros Operacionais, fev/2026',t=>{
 canalBoias(-330,-180,1,0,4,220);chaoCais(-175,150,17,140);navio(-70,0,158,32,'apoio');amarras(-70,0,158,32,19);berco(-70,0,158,32,19);berco(85,1,105,30,19);
 box(85,0,1,105,9,30,[150,80,50]);box(85,9,1,96,1,26,[120,125,130]);for(let i=0;i<3;i++)box(55+i*30,10,1,22,7,18,[[190,70,55],[50,110,170],[60,140,90]][i]);
 const C=[[190,70,55],[50,110,170],[60,140,90],[200,150,50]];for(let i=0;i<8;i++)for(let j=0;j<4;j++)for(let k=0;k<1+(i+j)%3;k++)box(-155+i*19,16+k*7,58+j*11,17,6.6,9,C[(i+j+k)%4]);
 for(let i=0;i<4;i++)for(let k=0;k<5;k++)cil(30+i*24,16+0,60+k*9,6,4,Bc,8);armazem(80,118,110,30);movel(5,40,Math.sin(t*.25)*.8)});
def('B-Port','Base de apoio offshore','9 dársenas cobertas registradas nas condições gerais do terminal (Brasil Port, 2022; a ECO cita 9 de 25,2 m na conclusão final) e slips 1–9 com calados de 6,3 a 7,6 m nos Parâmetros Operacionais do Porto do Açu (nov/2025), cais reto de 567 m e dique flutuante de 13.700 t (ECO/Chouest); estágio físico atual a conferir',t=>{
 canalBoias(-360,-210,1,0,4,240);chaoCais(-205,205,128,215);for(let i=0;i<9;i++){const x=-180+i*45;darsena(x,70);box(x,0,68,18,9,78,[150,60,50])}
 navio(-95,-55,183,31,'apoio');amarras(-95,-55,183,31,-24);berco(-95,-55,183,31,-24,-1);chaoCais(-205,15,-37,-22);
 box(140,0,-60,140,5,54,[190,60,50]);for(const k of[-1,1]){box(140,5,-60+k*25,140,24,6,[215,80,60]);box(100,29,-60+k*25,14,8,6,Bc)}navio(140,-60,120,26,'apoio');
 if(plano){for(const k of[-1,1])box(140,29,-60+k*25,7,27,7,Y);box(140,56,-60,9,6,64,Y);box(140,50,-60,12,6,12,K);viga([140,50,-60],[140,26,-60],.4,K);box(140,23,-60,16,3,10,[230,80,50])} // pórtico do dique (ilustrativo)
 for(let i=0;i<4;i++)armazem(-150+i*100,180,66,34)});
def('Intermoor','Serviços de ancoragem','90 m de frente de cais (Acteon, sem data; conferir vigência); âncoras, amarras e estacas ilustrativos',t=>{
 canalBoias(-300,-170,1,0,3,300);chaoCais(-55,55,18,150);navio(20,0,183,33,'apoio');amarras(20,0,183,33,20);berco(20,0,183,33,20);
 for(let i=0;i<4;i++)for(let k=0;k<2;k++)ancora(-38+i*26,70+k*28);
 for(let k=0;k<4;k++)for(let x=-45;x<45;x+=4.6)box(x,16,117+k*4,3.2,2+(Math.round(x)%2?0:1),2.2,[75,70,68]);
 for(let i=0;i<6;i++){viga([-48+i*5,19,135],[-48+i*5,19,148],2,[150,80,50])}armazem(28,135,44,24);movel(30,35,.9+Math.sin(t*.3)*.4)});
def('NOV','Fábrica de flexíveis','Frente de cais de 210 m e área de 121,9 mil m² (divulgação da expansão, 2026); capacidade de cerca de 220 km/ano segundo o Porto do Açu via BNamericas (out/2026); outro anúncio de 2026 citou 250 km/ano, valor já presente em material do porto de 2020',t=>{
 canalBoias(-320,-180,1,0,4,210);chaoCais(-105,105,19,175);navio(0,0,183,33,'apoio');amarras(0,0,183,33,21);berco(0,0,183,33,21);
 for(let i=0;i<5;i++)for(let k=0;k<2;k++)carretel(-80+i*40,58+k*40,34,t);armazem(-40,150,120,36);armazem(72,150,54,36);
 box(0,24,30,7,2,44,O);torre(74,32,34)});
def('TechnipFMC','Fábrica de flexíveis','Fábrica de flexíveis e spoolbase com mais de 2 km de extensão em área de mais de 100 mil m² na OSX Açu (OSX, relatório de 2023); comprimento do cais próprio a conferir — os 460 m citados em materiais do complexo são do cais da DOME',t=>{
 canalBoias(-420,-200,1,0,5,210);chaoCais(-250,250,18,210);navio(-90,0,183,33,'apoio');navio(130,0,207,33,'apoio');amarras(-90,0,183,33,20);amarras(130,0,207,33,20);berco(-90,0,183,33,20);berco(130,0,207,33,20);
 torre(-72,4,70);for(let i=0;i<3;i++)carretel(30+i*70,62,56,t);for(let i=0;i<6;i++)carretel(-225+i*34,62,27,t);
 armazem(-160,150,150,52);armazem(30,150,170,52);armazem(185,150,95,52);
 cil(-225,16,115,12,80,[210,215,220],12);box(0,16,100,470,.6,3,K);box((t*18%440)-220,17,100,22,8,10,Y);movel(-20,38,Math.sin(t*.3))});
}
// Porto inteiro em escala (m). Posição relativa T1/T2 é hipótese.
function chao(x0,z0,x1,z1,c,y){face([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],c);M[M.length-1].agua=2}
// Complexo em escala, por coordenadas publicadas (VTS do porto e Ferroport). g(minLat,minLon): graus 21°S e 40°/41°W
{const g=(la,lo,d=40)=>[((-(d+lo/60))+41)*103340,((-(21+la/60))+21.838)*110570];
const far=[[48.62,59.07],[48.35,58.98],[48.65,58.63],[48.24,58.77],[48.02,58.83],[47.90,58.84]].map(p=>g(...p));
const [p1,p3,f6,f9,f8,f7]=far,pc=[(p1[0]+p3[0])/2,(p1[1]+p3[1])/2],costa=[pc[0]-2900,pc[1]+780];
const t1=[[48.13,57.20],[48.28,57.25],[47.85,58.28],[47.99,58.32],[47.43,58.95],[47.85,58.88],[47.51,59.29]].map(p=>g(...p));
const t2=[[49.08,56.60],[49.24,56.65],[48.91,57.27],[49.24,57.26],[49.14,58.17],[49.32,57.80],[49.59,58.63],[49.70,58.51],[50.09,59.14],[50.18,58.99],[50.53,59.70],[50.72,59.68]].map(p=>g(...p))
 .concat([[51.19,1.11],[51.10,.41],[51.41,1.21],[51.26,.82],[52.39,.66],[51.49,1.09],[52.76,.42],[51.65,.99]].map(p=>g(p[0],p[1],41)));
const eixo=[[t2[0],t2[1]],[t2[4],t2[5]],[t2[8],t2[9]],[t2[10],t2[11]]].map(([a,b])=>[(a[0]+b[0])/2,(a[1]+b[1])/2]),f11=g(52.96,.322,41),
 interno=[eixo[3],g(50.672,59.768),g(51.295,1.059,41),f11];
function linha(a,b,w,h,c){const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/d*w/2,z=(b[0]-a[0])/d*w/2,A=[a[0]+x,a[1]+z],B=[b[0]+x,b[1]+z],C=[b[0]-x,b[1]-z],D=[a[0]-x,a[1]-z],Q=[A,B,C,D];
 face(Q.map(p=>[p[0],h,p[1]]),c);if(h>0)Q.forEach((p,i)=>{const q=Q[(i+1)%4];face([[p[0],0,p[1]],[q[0],0,q[1]],[q[0],h,q[1]],[p[0],h,p[1]]],c)})}
const cadeia=(q,w,h,c)=>q.slice(1).forEach((p,i)=>linha(q[i],p,w,h,c));
T.push({n:'Complexo – posições reais',mapa:1,i:'T1 e T2 em posição real (coordenadas publicadas). Quebra-mar, píer e direção da ponte são esquemáticos',
 nomes:[['Píer de minério (T1)',pc[0]-200,pc[1]],['Quebra-mar e T-OIL',f7[0],f7[1]+200],['Ponte (cerca de 3,1 km)',(pc[0]+costa[0])/2,(pc[1]+costa[1])/2],['Acesso ao T2',eixo[1][0],eixo[1][1]-200],['Canal interno (aprox.)',interno[1][0],interno[1][1]],['Fundeio 11',f11[0]-306,f11[1]+739],['N ↑',-2200,f7[1]+500]],
 f(){cadeia(eixo,300,0,[20,95,165]);cadeia(interno,270,0,[20,120,190]);
  cadeia([f6,f9,f8,f7],60,30,[175,180,190]);linha(p1,p3,50,30,[255,190,90]);linha(costa,pc,40,20,[225,225,210]);
  for(const L of[t1,t2])L.forEach(([x,z],i)=>box(x,0,z,90,70,90,i%2?[60,230,100]:[255,70,60]))}});}
// Coordenadas publicadas: Procedimento VTS PO.PA.COR.005 (Porto do Açu).
(()=>{const D={"area":[[-7650,14656],[16382,8040],[16382,-10731],[-2997,-10731]],"adj":[[16382,8040],[22011,6413],[22011,-10725],[16382,-10731]],"F":[[[-1395,-1751],[2239,-1751],[2239,-4515],[-1395,-4515]],[[-1395,-4515],[2239,-4515],[2239,-7279],[-1395,-7279]],[[2239,-1751],[5976,-1751],[5976,-7279],[2239,-7279]],[[2239,-7967],[5976,-7967],[5976,-10731],[2239,-10731]],[[12373,-6581],[8703,-6570],[8704,-3809],[12388,-3822]],[[-119,11599],[3426,10559],[1884,5265],[-1676,6319]],[[6941,9520],[10497,8479],[8927,3179],[5382,4227]],[[13363,8787],[16036,8040],[15060,4473],[12363,5208]],[[12258,4729],[14932,3981],[13957,417],[11262,1170]],[[18032,3667],[22013,3667],[22013,-18],[18032,-18]]],"f11":[-5721,-5823],"b1":[[1,15880,-608],[2,15845,-885],[3,13847,-332],[4,13813,-608],[5,11832,-55],[6,11798,-332],[7,9834,221],[8,9765,-55],[9,8629,553],[10,8543,276],[11,6820,1050],[12,6751,792],[13,5029,1566],[14,4960,1290],[15,3238,2064],[16,3169,1788],[17,1447,2562],[18,1361,2304],[19,-344,3077],[20,-431,2801],[21,-2204,3594],[22,-2273,3336],[23,-3358,4368],[24,-3238,3594],[25,-3944,4220],[27,-4185,3704],[29,-4065,3262],[31,-3789,3041]],"b2":[[1,689,1327],[2,603,1032],[3,-465,1640],[4,-448,1032],[5,-2015,1216],[6,-1378,885],[7,-2807,387],[8,-2601,184],[9,-3686,-534],[10,-3427,-700],[11,-4650,-1345],[12,-4616,-1695],[13,-7079,-2562],[14,-5873,-2396],[15,-7251,-2967],[16,-6579,-2690],[17,-6304,-4773],[18,-7044,-3114],[19,-5890,-5455],[20,-6872,-3409]],"ref":[-9283,-1283],"pier":[-4527,2486]};
function traco(a,b,e,c){const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/d*e,z=(b[0]-a[0])/d*e;face([[a[0]+x,0,a[1]+z],[b[0]+x,0,b[1]+z],[b[0]-x,0,b[1]-z],[a[0]-x,0,a[1]-z]],c)}
const anel=(q,e,c)=>q.forEach((p,i)=>traco(p,q[(i+1)%q.length],e,c)),meio=q=>[q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length];
function canais(e,h){for(const B of[D.b1,D.b2]){const lim=B===D.b1?22:12;
 for(const[i,x,z]of B){box(x,0,z,h*.6,h,h*.6,i%2?[255,70,60]:[60,230,100]);const n=B.find(q=>q[0]===i+2);if(n&&i+2<=lim)traco([x,z],[n[1],n[2]],e,i%2?[170,60,55]:[50,160,80])}}}
const refs=h=>{for(const[x,z]of[D.ref,D.pier])box(x,0,z,h,h*2,h,[255,190,60])};
T.push({n:'Mapa real – área VTS',mapa:1,i:'Área de monitoramento; fundeios F1 a F10 contornados e F11 interno no canal do T2 (coordenadas do porto)',
 nomes:D.F.map((q,i)=>['F'+(i+1),...meio(q)]).concat([['F11',D.f11[0],D.f11[1]],['Porto',...D.ref]]),
 f(){anel(D.area,110,[80,230,240]);anel(D.adj,45,[60,130,170]);D.F.forEach(q=>anel(q,80,[240,200,70]));box(D.f11[0],0,D.f11[1],300,200,300,[240,200,70]);canais(80,300);refs(320)}});
T.push({n:'Mapa real – canais T1 e T2',mapa:1,i:'Boias em coordenadas publicadas; linhas ligam as boias. T1 ao norte, T2 ao sul',
 nomes:[['Canal T1',D.b1[8][1],D.b1[8][2]+200],['Canal T2',D.b2[4][1],D.b2[4][2]-500],['Ponte-cais (ref. OSM)',...D.pier],['Ref. do porto',...D.ref]],
 f(){canais(60,240);refs(170)}});
})();
{const FAR=[[-3565, 2175], [-3290, 2211], [-3410, 2672], [-3755, 1990], [-3169, 2027], [-2807, 2119], [-3169, 3501], [-3152, 3280], [-3048, 2875]],BAC=[-3605, 3833],PIER=[-4527, 2486];
T.push({n:'Mapa real – estruturas do T1',mapa:1,i:'Faroletes das estruturas (píer, berços, quebra-mar, ponte) e bacia de evolução de 800 m, em coordenadas publicadas',
 nomes:[...FAR.map(([x,z],i)=>[String(i+1),x,z]),['Bacia de evolução',BAC[0],BAC[1]+430],['Ponte-cais (ref. OSM)',...PIER]],
 f(){for(const[x,z]of FAR){box(x,0,z,35,30,35,[255,200,50]);box(x,30,z,10,30,10,[255,240,200])}
  for(let i=0;i<40;i++){const p=j=>[BAC[0]+400*Math.cos(j*Math.PI/20),BAC[1]+400*Math.sin(j*Math.PI/20)],[a,b]=p(i),[c,d]=p(i+1),e=8,h=Math.hypot(c-a,d-b),u=-(d-b)/h*e,v=(c-a)/h*e;face([[a+u,0,b+v],[c+u,0,d+v],[c-u,0,d-v],[a-u,0,b-v]],[80,230,240])}
  box(PIER[0],0,PIER[1],40,30,40,[255,110,60])}});
}
const CORES={terrenos_industriais:[95,95,110],edificacoes:[215,215,225],pieres_cais:[200,190,160],quebra_mares:[150,150,155],corpos_hidricos:[25,80,150],lagoas:[30,95,165],vegetacao:[45,120,60],instalacoes:[230,140,60]};
// triangulação por corte de orelhas (anel externo)
function triangular(P){const q=P.slice(0,-1),A=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),T=[];let s=0;q.forEach((p,i)=>{const n=q[(i+1)%q.length];s+=p[0]*n[1]-n[0]*p[1]});if(s<0)q.reverse();
 let v=q.map((_,i)=>i),g=0;while(v.length>2&&g++<5000){let ok=false;for(let i=0;i<v.length;i++){const a=q[v[(i+v.length-1)%v.length]],b=q[v[i]],c=q[v[(i+1)%v.length]];if(A(a,b,c)<=0)continue;
  if(v.some(j=>{const p=q[j];return p!==a&&p!==b&&p!==c&&A(a,b,p)>=0&&A(b,c,p)>=0&&A(c,a,p)>=0}))continue;T.push([a,b,c]);v.splice(i,1);ok=true;break}if(!ok)break}return T}
function terreno(J,nome='Terreno e satélite'){const[W,S,E,N]=J.bbox,k=111320*Math.cos((S+N)/2*Math.PI/180),dx=(E-W)*k/J.nx,dz=(N-S)*110570/J.ny,x0=-(E-W)*k/2,z0=(N-S)*110570/2;
 const V=(i,j)=>{const n=j*J.nx+i;return{p:[x0+(i+.5)*dx,J.alt[n]*4,z0-(j+.5)*dz],c:J.rgb[n]}};
 const sc={n:nome,mapa:1,est:1,canto:1,nomes:J.semNorte?[]:[['N ↑',0,z0+400]],i:(J.fontes||[]).join(' · ')+(J.semNorte?'':' · relevo ampliado 4×'),f(){
  for(let j=0;j<J.ny-1;j++)for(let i=0;i<J.nx-1;i++){const q=[V(i,j),V(i+1,j),V(i+1,j+1),V(i,j+1)];M.push({p:q.map(v=>v.p),cs:q.map(v=>v.c),c:q[0].c,agua:1});}
  box(x0,0,z0,1,1,1,[0,0,0]);box(-x0,0,-z0,1,1,1,[0,0,0])}};
 let i=T.findIndex(t=>t.n==sc.n);if(i<0){i=T.push(sc)-1;botao()}else T[i]=sc;carregar(i)}
function importar(txt){const J=JSON.parse(txt),L=[],PT=[],AR=[];if(J.type=='terreno')return terreno(J);
 (J.features||[]).forEach(f=>{const g=f.geometry,c=CORES[(f.properties||{}).camada];if(c&&g){const P=g.type=='Polygon'?[g.coordinates]:g.type=='MultiPolygon'?g.coordinates:[];P.forEach(p=>AR.push([p[0],c,f.properties]))}});
 if(J.elements){const N={};J.elements.forEach(e=>{if(e.type=='node')N[e.id]=[e.lon,e.lat]});
  J.elements.flatMap(e=>[e,...(e.members||[])]).forEach(e=>{const l=e.geometry?e.geometry.filter(Boolean).map(p=>[p.lon,p.lat]):(e.nodes||[]).map(i=>N[i]).filter(Boolean);if(l.length>1)L.push(l)})}
 else (function w(o,nome){if(!o)return;if(Array.isArray(o)){if(o[0]&&typeof o[0][0]=='number')L.push(o);else o.forEach(q=>w(q,nome))}
  else{const nm=(o.properties&&o.properties.name)||nome;if(o.type=='Point')PT.push([o.coordinates,nm||'Ponto']);else if(o.type=='MultiPoint')o.coordinates.forEach(c=>PT.push([c,nm||'Ponto']));else w(o.features||o.geometry||o.geometries||o.coordinates,nm)}})(J);
 const P=L.flat().concat(PT.map(p=>p[0]));if(!P.length||!P.every(p=>isFinite(p[0])&&isFinite(p[1])))throw 0;
 const mid=i=>{let a=1e9,b=-1e9;for(const p of P){a=Math.min(a,p[i]);b=Math.max(b,p[i])}return(a+b)/2},lo=mid(0),la=mid(1),k=111320*Math.cos(la*Math.PI/180),m=p=>[(p[0]-lo)*k,(p[1]-la)*110570];
 const A2=AR.map(([r,c,p])=>[triangular(r.map(m)),c,p.camada=='edificacoes'?(+p['building:levels']||2)*3:2]),Q=L.map(l=>l.map(m)),R=P.reduce((a,p)=>Math.max(a,Math.hypot(...m(p))),500),e=R/250,
 S=Q.map(l=>{const o=[l[0]];for(let i=1;i<l.length;i++){const p=o[o.length-1];if(i==l.length-1||Math.hypot(l[i][0]-p[0],l[i][1]-p[1])>R/150)o.push(l[i])}return o}),
 M2=PT.map(([c,n])=>[String(n).slice(0,48),...m(c)]);
 const sc={n:'Mapa importado',mapa:1,est:1,nomes:M2,i:L.length?'Contornos do arquivo':PT.length+' pontos de referência (o arquivo não traz contornos)',f(){for(const[tri,c,h]of A2)for(const t of tri)face(t.map(p=>[p[0],h,p[1]]),c);
  for(const l of S)for(let i=1;i<l.length;i++){const[x,z]=l[i-1],[u,v]=l[i],d=Math.hypot(u-x,v-z)||1,a=-(v-z)/d*e,b=(u-x)/d*e;face([[x+a,0,z+b],[u+a,0,v+b],[u-a,0,v-b],[x-a,0,z-b]],[90,240,240])}
  for(const[,x,z]of M2){box(x,0,z,R/22,R/40,R/22,[255,190,60]);box(x,R/40,z,R/60,R/16,R/60,[255,240,200])}}};
 let i=T.findIndex(t=>t.n==sc.n);if(i<0){i=T.push(sc)-1;botao()}else T[i]=sc;carregar(i)}
let EP=0,DX=0,DY=0,perto=false,px0=0,py0=0,plano=false,zoom=1,incl=.6,atual=0,yaw=0,mesmo=true,girar=true,tour=false,inv=false,guia=false,modelo,raio,t0=0;
let chaveAtual=null,tamanhos=[0,0];
function carregar(i){chaveAtual=null;if(i!==atual){px0=py0=0;if(plano&&T[i].mapa)yaw=innerHeight>innerWidth&&T[i].n.startsWith('Porto')?Math.PI/2:0}atual=i;const q=document.querySelector('select');if(q)q.value=i;M=[];T[i].f(0);modelo=M;raio=M.reduce((m,f)=>f.p.reduce((n,p)=>Math.max(n,Math.hypot(p[0],p[2])),m),175);
 $('nome').textContent=T[i].n+' · '+T[i].i;
 [...$('bts').children].forEach((b,k)=>b.setAttribute('aria-pressed',k==i))}
T.forEach((t,i)=>{const b=document.createElement('button');b.textContent=i?t.n.split(' – ')[0]:'T1';b.onclick=()=>{zoom=1;carregar(i)};$('bts').append(b)});
function botao(){const i=T.length-1,b=document.createElement('button');b.textContent='Mapa';b.onclick=()=>carregar(i);$('bts').append(b)}
let cvW=0,cvH=0; // medidas CSS do canvas em cache (v46): ler clientWidth/Height a cada quadro forçava layout
function medirCanvas(){cvW=cv.clientWidth||innerWidth;cvH=cv.clientHeight||innerHeight}
function resize(){if(!cvW)medirCanvas();const d=Math.min(devicePixelRatio||1,window.tetoRes||2.5),w=Math.round(cvW*d),h=Math.round(cvH*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}}
addEventListener('resize',()=>{medirCanvas();resize()});medirCanvas();resize();
let realce=true,mar=true,contorno=true;
// rebocador em movimento (ilustrativo); fica fora do cálculo de enquadramento
function rebocador(t){const i=M.length,x=Math.sin(t*.25)*130,d=Math.cos(t*.25)>0?1:-1,z=-135;
 sombraElipse(x,z,20,10,.35);
 box(x,0,z,34,9,13,[240,120,40]);box(x-d*4,9,z,13,9,9,[240,240,245]);box(x-d*7,18,z,3,8,3,[255,210,60]);
 for(let k=1;k<5;k++)box(x-d*(17+k*9),0,z,5,1,3+k*3,[190,225,255]);
 for(let k=i;k<M.length;k++)M[k].agua=2}
let nMar=56,antes=0,media=25,ajuste=0;
function malhaMar(){const a=performance.now(),d=a-antes;antes=a;if(d<250)media=media*.95+d*.05;
 if(a-ajuste>2500){if(media>38&&nMar>36){nMar-=8;ajuste=a}else if(media<20&&nMar<72){nMar+=8;ajuste=a}}return nMar} // v100: malha mais fina em vista ampla, ajuste por desempenho mantido
// v54: vértices, cores e faces das ondas em pools reutilizados entre reconstruções
// (antes eram ~2.400 objetos de vértice e ~1.800 faces novas a cada reconstrução,
// ~15x/s nas maquetes). Seguro porque só há uma chamada de ondas por reconstrução e
// o modelo antigo é descartado antes da leitura (malha/enquadrar/limites ignoram ou
// leem já o modelo novo). Saída idêntica à anterior, verificada em bancada.
let marP=[],marC=[],marF=[];
function ondas(t){
 const mapa=T[atual].mapa;
 if(plano){ // superfície com ondulação, brilho nas cristas e borda que some no escuro
  const R=raio*(mapa?1.25:1.7),N=malhaMar(),p=2*R/N,L=R/(mapa?18:15),y0=mapa?-8:-4,W=N+1,total=W*W;
  // v66: pools dimensionados em separado — a piramide (que roda na abertura, antes
  // do mapa) deixa marP maior que marC; crescer os dois juntos deixava marC curto e
  // ondas() morria em marC[idx] undefined a cada quadro, congelando a cena no mapa
  while(marP.length<total)marP.push([0,0,0]);while(marC.length<total)marC.push([0,0,0])
  for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const x=-R+i*p,z=-R+j*p,idx=i*W+j,
   // ondas cruzadas com fases distorcidas, para não formar um padrão repetido
   u=x/L+1.3*Math.sin(z/L*.37+t*.3),w=z/L+1.1*Math.sin(x/L*.29-t*.25),
   h=Math.sin(u*.9+w*.45+t*1.3)+.6*Math.sin(w*1.6-u*.5-t*1.7)+.35*Math.sin(u*.4-w*2.4+t*2.3),
   dist=Math.hypot(x,z),fe=Math.max(0,Math.min(1,(.94-dist/R)/.22)),f=fe*fe*(3-2*fe),c=Math.pow(Math.max(0,h-.7),2)*10+(mapa?0:Math.pow(Math.max(0,Math.sin(x*.045+z*.07+t*2.2)),24)*10),
   prof=Math.max(0,1-dist/R*1.6),pt=marP[idx],col=marC[idx];
   // v96: vertices deslocados por hash estavel (grade irregular, sem linhas
   // retas) e cor sem ruido independente por vertice — o ruido da v91 e o
   // brilho por face desenhavam losangos na agua vazia. Variacao suave so
   // das ondas cruzadas, com coeficientes menores.
   const jx=(Math.abs(Math.sin(i*269.5+j*183.3)*28001.8384)%1-.5)*p*.44,
    jz=(Math.abs(Math.sin(i*113.7+j*347.9)*19341.2718)%1-.5)*p*.44,
    borda=(i==0||j==0||i==N||j==N)?0:1;
   pt[0]=x+jx*borda;pt[1]=y0+(mapa?0:h*.25);pt[2]=z+jz*borda; // v100: altura menor, normais vizinhas mais parecidas
   col[0]=Math.max(0,8+(10+h*.9+c*.6+prof*6-8)*f|0); // v100: contraste tonal entre facetas grandes menor; crista c mantem o brilho do sol
   col[1]=Math.max(0,20+(62+h*3.2+c*1.4+prof*34-20)*f|0);
   col[2]=Math.max(0,34+(100+h*4.5+c*1.5+prof*30-34)*f|0)}
  let nf=0;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const mx=-R+i*p+p/2,mz=-R+j*p+p/2;
   if(Math.hypot(mx,mz)>R*1.03||(mapa&&mx<-1500))continue;
   const a=i*W+j;let fc=marF[nf];
   if(!fc)fc=marF[nf]={p:[null,null,null,null],cs:[null,null,null,null],c:null,agua:1};
   if(!fc.cs)fc.cs=[null,null,null,null];
   // v72: diagonal alternada por celula; v91: escolha pseudoaleatoria estavel
   // por celula (hash) em vez da paridade — a paridade ainda desenhava losangos
   const alt=(Math.abs(Math.sin(i*127.1+j*311.7)*43758.5453)%1)<.5?1:0;fc.p[0]=marP[a];fc.p[1]=marP[alt?a+1:a+W];fc.p[2]=marP[a+W+1];fc.p[3]=marP[alt?a+W:a+1];
   fc.cs[0]=marC[a];fc.cs[1]=marC[alt?a+1:a+W];fc.cs[2]=marC[a+W+1];fc.cs[3]=marC[alt?a+W:a+1];
   fc.c=marC[a];fc.spec=.14;fc.agua=1;M.push(fc);nf++} // v100: especular por face menor, sem poligono tonal em vista ampla
  return}
 // pirâmide: cristas como fitas com gradiente por vértice sobre fundo preto. A cor
 // varia de forma contínua no espaço e some nas pontas e nas bordas; a versão
 // anterior usava uma cor chapada por ponto da grade e o brilho alternava por
 // índice, o que desenhava um padrão quadriculado no reflexo.
 const R=raio*.9,l=R*.105,e=R*.012;let np=0,nf=0,nc=0;
 const corPiramide=(x,z,peso)=>{
  while(marC.length<=nc)marC.push([0,0,0]);
  const col=marC[nc++],d=Math.min(1,Math.hypot(x,z)/R),
   fase=x/R*5.1+z/R*3.7+t*1.35+1.4*Math.sin(z/R*2.3-t*.37)+.9*Math.sin(x/R*1.7+t*.29),
   onda=Math.pow(.5+.5*Math.sin(fase),1.5),
   b=peso*(1-d*.72)*(.42+.58*onda);
  col[0]=18*b|0;col[1]=122*b|0;col[2]=208*b|0;return col};
 for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
  const x=(i+((j&1)*.5-.25))*R/5.4+Math.sin(j*1.7)*R*.018,
   z=j*R/5.4+Math.sin(i*1.3)*R*.012;
  if(Math.hypot(x,z)>R)continue;
  for(let k=0;k<6;k++){
   const s0=k/6,s1=(k+1)/6,x0=x-l/2+s0*l,x1=x-l/2+s1*l,
    z0=z+Math.sin(Math.PI*s0)*l*.16,z1=z+Math.sin(Math.PI*s1)*l*.16,
    fim0=Math.pow(Math.sin(Math.PI*s0),.7),fim1=Math.pow(Math.sin(Math.PI*s1),.7);
   for(let faixa=0;faixa<2;faixa++){
    const o0=faixa?0:-e,o1=faixa?e:0,w0=faixa?1:0,w1=faixa?0:1;
    while(marP.length<np+4)marP.push([0,0,0]);
    const q0=marP[np],q1=marP[np+1],q2=marP[np+2],q3=marP[np+3];np+=4;
    q0[0]=x0;q0[1]=0;q0[2]=z0+o0;q1[0]=x1;q1[1]=0;q1[2]=z1+o0;
    q2[0]=x1;q2[1]=0;q2[2]=z1+o1;q3[0]=x0;q3[1]=0;q3[2]=z0+o1;
    let fc=marF[nf];if(!fc)fc=marF[nf]={p:[null,null,null,null],cs:[null,null,null,null],c:null,agua:1};
    if(!fc.cs)fc.cs=[null,null,null,null];
    fc.p[0]=q0;fc.p[1]=q1;fc.p[2]=q2;fc.p[3]=q3;
    fc.cs[0]=corPiramide(x0,z0+o0,fim0*w0);fc.cs[1]=corPiramide(x1,z1+o0,fim1*w0);
    fc.cs[2]=corPiramide(x1,z1+o1,fim1*w1);fc.cs[3]=corPiramide(x0,z0+o1,fim0*w1);
    fc.c=fc.cs[faixa?0:3];fc.spec=.18;fc.agua=1;M.push(fc);nf++}}}}
if(!gl)$('nome').textContent='Este navegador não suporta 3D (WebGL).';
// v58: luz de verdade no shader (modelagem/pirâmide são o carro-chefe): normal por
// face no buffer, luz direcional com céu, brilho especular na água das ondas, névoa
// de profundidade sutil nas maquetes e brilho reforçado na pirâmide para o reflexo.
// Iluminação de dois lados (abs) porque a ordem dos vértices varia entre construtores.
const VS=`attribute vec3 p,c;attribute vec4 n;uniform float a,s,d,th,inv,prof;uniform vec2 incl;uniform float persp;uniform vec2 desl;uniform vec3 e;uniform vec2 tela;uniform float meio;varying vec3 cor;varying vec4 norm;varying float prof2;
void main(){float co=cos(a),si=sin(a),ce=incl.x,se=incl.y;
float x=p.x*co-p.z*e.z*si,z=p.x*si+p.z*e.z*co,y=p.y*e.y;
vec2 q=vec2(x*s,inv*(y*ce+z*se)*s+d);
vec2 r=vec2(q.x*cos(th)-q.y*sin(th),q.x*sin(th)+q.y*cos(th));
gl_Position=vec4(r.x*2./tela.x,1.-2.*(meio+r.y)/tela.y,(z*ce-y*se)/prof,1.+persp*(z*ce-y*se));gl_Position.xy+=desl*gl_Position.w;cor=c;
vec3 nn=vec3(n.x*co-n.z*e.z*si,n.y,n.x*si+n.z*e.z*co);
nn=vec3(nn.x,inv*(nn.y*ce+nn.z*se),-nn.y*se+nn.z*ce);
norm=vec4(nn.x*cos(th)-nn.y*sin(th),nn.x*sin(th)+nn.y*cos(th),nn.z,n.w);prof2=(z*ce-y*se)/prof;}`,
FS=`precision mediump float;varying vec3 cor;varying vec4 norm;varying float prof2;
uniform float brilho,nevoa;uniform vec3 fundo;
void main(){vec3 col=cor;
if(length(norm.xyz)>.1){vec3 N=normalize(norm.xyz);
 vec3 L=normalize(vec3(-.45,.8,.35));
 float dif=(abs(dot(N,L))+.35)/1.35;
 float ceu=.5+.5*abs(N.y);
 col=cor*(.5+.5*dif+.12*ceu);
 vec3 H=normalize(L+vec3(0.,.55,.85));
 col+=pow(abs(dot(N,H)),48.)*norm.w*vec3(.75,.9,1.);}
 col*=brilho;
 {float lum=dot(col,vec3(.299,.587,.114));col=mix(vec3(lum),col,brilho>1.01?1.19:1.05);}
 if(brilho>1.01){col=mix(col,col/(col+vec3(.38))*1.16,.75); // v83: ombro mais forte, branco ~0,95 sem estourar e médios vivos
  col=mix(col,sqrt(max(col,vec3(0.))),.09); // v95: sombras mais legiveis no reflexo, branco segue ~0,95
  if(length(norm.xyz)>.1)col+=pow(1.-abs(normalize(norm.xyz).z),3.)*.17*vec3(.55,.85,1.);} // v99: contorno luminoso mais presente no reflexo
 col=mix(col,fundo,smoothstep(-.02,.12,prof2)*nevoa);
 gl_FragColor=vec4(col,1.);}`;
// v104: o fechamento da linha do rim estava dentro do comentario do FS desde a v99;
// o shader nao compilava, o programa nao linkava e o canvas ficava vazio com a
// interface viva (rotulos DOM). A bancada de cenas agora reprova esse sintoma.
// v106: programa com reserva — se o shader principal nao compilar/linkar neste
// aparelho, usa um fragmento simples (cor chapada) em vez de canvas vazio.
function programa(fs){const p=gl.createProgram();let ok=true;
 for(const[tp,src]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(tp);gl.shaderSource(h,src);gl.compileShader(h);
  if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){ok=false;console.error('Porto 3D: shader nao compilou',gl.getShaderInfoLog(h))}gl.attachShader(p,h)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){ok=false;console.error('Porto 3D: programa nao linkou',gl.getProgramInfoLog(p))}
 return ok?p:null}
const pr=programa(FS)||programa('precision mediump float;varying vec3 cor;varying vec4 norm;varying float prof2;uniform float brilho,nevoa;uniform vec3 fundo;void main(){gl_FragColor=vec4(cor*brilho,1.);}');
gl.useProgram(pr);const bufPrincipal=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufPrincipal);gl.enable(gl.DEPTH_TEST);
const atrPrincipal=[['p',3,0],['c',3,12],['n',4,24]].map(([n,tam,off])=>[gl.getAttribLocation(pr,n),tam,off]);
// v63: o chao de satelite (mapa.js) usa outro programa e os atributos 6/7 e altera
// estado global do WebGL; religar programa, buffer e atributos principais a cada
// quadro garante que a maquete nao herde estado quebrado ao sair do mapa.
function religarPrincipal(){gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,bufPrincipal);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
 for(const[l,tam,off]of atrPrincipal)if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,tam,gl.FLOAT,false,40,off)}}
religarPrincipal();
const U=n=>gl.getUniformLocation(pr,n),u={};['a','s','d','th','inv','prof','e','tela','meio','incl','persp','desl','brilho','nevoa','fundo'].forEach(n=>u[n]=U(n));
// triângulos e, depois deles, as arestas em cor mais clara
// v50: buffer tipado pré-dimensionado (contagem + preenchimento direto), sem arrays
// intermediários nem concat; saída idêntica à anterior (verificado em bancada: mesmo
// buffer, ~10x mais rápido num modelo sintético de 5.300 faces)
function malha(){let nv=0,nl=0;const linhas=contorno&&!(plano&&T[atual].mapa);
 for(const f of modelo){nv+=(f.p.length-2)*3;if(linhas&&!f.agua)nl+=f.p.length*2}
 const buf=new Float32Array((nv+nl)*10);let o=0,ol=nv*10;
 for(const f of modelo){
  const A=f.p[0],B=f.p[1],C=f.p[2],ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],wx=C[0]-A[0],wy=C[1]-A[1],wz=C[2]-A[2];
  let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const t=Math.hypot(nx,ny,nz)||1;nx/=t;ny/=t;nz/=t;
  const spec=f.cs?(f.spec??.55):f.agua===2?.25:(f.brilho||0);
  for(let i=1;i<f.p.length-1;i++)for(const n of[0,i,i+1]){const q=f.p[n],k=f.cs?f.cs[n]:f.c;
   buf[o++]=q[0];buf[o++]=q[1];buf[o++]=q[2];buf[o++]=k[0]/255;buf[o++]=k[1]/255;buf[o++]=k[2]/255;
   buf[o++]=nx;buf[o++]=ny;buf[o++]=nz;buf[o++]=spec}
  if(linhas&&!f.agua){const c=f.c,k=plano?[c[0]*.35|0,c[1]*.35|0,c[2]*.35|0]:[Math.min(255,c[0]*1.5+60),Math.min(255,c[1]*1.5+60),Math.min(255,c[2]*1.5+60)];
   for(let i=0;i<f.p.length;i++)for(const q of[f.p[i],f.p[(i+1)%f.p.length]]){
    buf[ol++]=q[0];buf[ol++]=q[1];buf[ol++]=q[2];buf[ol++]=k[0]/255;buf[ol++]=k[1]/255;buf[ol++]=k[2]/255;
    buf[ol++]=0;buf[ol++]=0;buf[ol++]=0;buf[ol++]=0}}}
 gl.bufferData(gl.ARRAY_BUFFER,buf,gl.DYNAMIC_DRAW);return[nv,nl]}
// acha o centro e a escala que mais preenchem o triângulo de cada face
function enquadrar(S,ky,kz,sinal){const P=[],angs=mesmo?[-.25,0,.25].map(d=>yaw+(girar?d:0)):[...Array(12)].map((_,i)=>i*Math.PI/6);
 for(const a of angs){const co=Math.cos(a),si=Math.sin(a);for(const f of modelo)if(!f.agua)for(const p of f.p)
  P.push(p[0]*co-p[2]*kz*si,sinal*(p[1]*ky*.9004+(p[0]*si+p[2]*kz*co)*.435))}
 let a=1e9,b=-1e9;for(let i=1;i<P.length;i+=2){a=Math.min(a,P[i]);b=Math.max(b,P[i])}
 const vc=(a+b)/2,meia=(b-a)/2;let melhor={s:0};
 // v71: margens menores no triângulo da pirâmide (topo .49→.495, base .04→.025,
 // lateral .95→.98): escala ~3% maior sem sair do triângulo, medido em bancada
 for(let r=.2;r<=.4;r+=.02){const c=S*r;let esc=Math.min((.495*S-c)/meia,(c-.025*S)/meia);
  for(let i=0;i<P.length;i+=2){const q=Math.abs(P[i])-(P[i+1]-vc);if(q>0)esc=Math.min(esc,c*.98/q)}
  if(esc>melhor.s)melhor={s:esc,c,vc}}
 return melhor}
let painelChave='',ladoCache=0,painelCache=0,enqChave='',enqCache=null,limChave='',limCache=null;
const uiEl=$('ui'),afaEl=$('afa'),tamEl=$('tam'); // v50: referências em cache, sem getElementById a cada quadro
let errosQuadro=0;
function loop(t){try{quadro(t)}catch(e){if(++errosQuadro<=3)console.warn('quadro',e);chaveAtual=null}requestAnimationFrame(loop)}
function quadro(t){
 resize();
 const dt=Math.min(t-t0,50);t0=t;
 if(girar&&!mesmo)yaw+=dt*.0002;
 const ang=yaw+(mesmo&&girar?Math.sin(t*.0004)*.25:0);
 if(tour&&t-tour>12000){tour=t;let p=(atual+1)%T.length;while(!plano&&T[p].mapa)p=(p+1)%T.length;carregar(p)}
 // v78: a chave inclui a escala real do mapa (EP em degraus): sem isso, reentrar
 // apos o Inicio reusava contornos dimensionados com a escala antiga, quase invisiveis
 const chave=[atual,plano,contorno,mar,realce,Math.round(Math.log2(zoom)*3),T[atual].mapa?Math.round(Math.log2(EP||.02)*2):0,T[atual].est||T[atual].mapa?0:Math.floor(t/66)].join(),nova=chave!==chaveAtual;
 if(nova){M=[];T[atual].f(t/1000);try{if(!T[atual].mapa){if(mar)ondas(t/1000);rebocador(t/1000)}else if(plano&&mar&&T[atual].n.startsWith('Porto'))ondas(t/1000)}catch(e){if(++errosQuadro<=3)console.warn('ondas',e)}modelo=M;}
 // com o painel aberto, desenha só na área livre (medidas em cache, v46)
 const ui=uiEl,pk=ui.className+'|'+innerWidth+'x'+innerHeight+'|'+cv.width+'x'+cv.height;
 if(pk!==painelChave){painelChave=pk;ladoCache=!ui.classList.contains('off')&&ui.offsetWidth<innerWidth*.6?ui.offsetWidth*(cv.width/innerWidth):0;
  painelCache=ladoCache||ui.classList.contains('off')?0:ui.offsetHeight*(cv.height/innerHeight||1)}
 const lado=ladoCache,W=cv.width-lado,H=cv.height,painel=painelCache;
 const L=H-(painel||0),S=Math.min(W,L),c=S*(.15+afaEl.value/100),larg=c/1.45*tamEl.value/100;
 gl.viewport(0,0,W,H);gl.clearColor(...(plano?[8/255,20/255,34/255,1]:[0,0,0,1]));gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(nova){tamanhos=malha();chaveAtual=chave}const[n,nl]=tamanhos;gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);
 const ky=plano?1.25:realce?Math.min(3.2,Math.max(1.8,raio/130)):1,kz=realce&&!plano&&T[atual].kz?T[atual].kz:realce&&!plano&&!T[atual].mapa?Math.min(3.5,Math.max(1,raio/200)):1,sinal=inv?-1:1;
 // no modo plano escala/deslocamento são recalculados abaixo: não enquadrar à toa (v46)
 let esc=0,desl=0,vcq=0;
 if(!plano){const ek=[chaveAtual,S,ky.toFixed(3),kz.toFixed(3),sinal,mesmo,girar?Math.round(yaw*50):0].join('|');
  if(ek!==enqChave){enqChave=ek;enqCache=enquadrar(S,ky,kz,sinal)}
  esc=enqCache.s*tamEl.value/100;desl=enqCache.c+(afaEl.value-17)*S/100;vcq=enqCache.vc}
 gl.uniform3f(u.e,1,ky,kz);gl.uniform2f(u.tela,W,H);gl.uniform1f(u.meio,L/2);gl.uniform1f(u.s,esc);
 gl.uniform1f(u.d,desl-vcq*esc);gl.uniform1f(u.inv,sinal);gl.uniform1f(u.prof,raio*8);
 gl.uniform2f(u.incl,.9004,.435);gl.uniform2f(u.desl,0,0);gl.uniform1f(u.persp,plano&&!T[atual].mapa?.22/raio:0);
 gl.uniform1f(u.brilho,plano?1:1.17); // v108: reflexo um pouco mais vivo, branco segue abaixo do estouro pelo ombro do shader
gl.uniform1f(u.nevoa,plano&&!T[atual].mapa?.16:0); // v83: nevoa das maquetes volta a ser aplicada
 if(plano)gl.uniform3f(u.fundo,8/255,20/255,34/255);else gl.uniform3f(u.fundo,0,0,0);
 rotulos(ang,W,L);
 if(plano){gl.uniform2f(u.incl,Math.cos(incl),Math.sin(incl));gl.uniform1f(u.s,Math.min(W,L)/((T[atual].mapa?2.1:1.75)*raio)*zoom);gl.uniform1f(u.d,0);gl.uniform1f(u.inv,-1);
  let dx=0,dy=0;{const lk=[chaveAtual,Math.round(ang*1000),Math.round(incl*1000),perto].join('|');
   if(lk!==limChave){limChave=lk;const co=Math.cos(ang),si=Math.sin(ang),se=Math.sin(incl),ce=Math.cos(incl);let a=1e9,b=-1e9,c=1e9,d=-1e9;
    const so=perto&&(M.find(q=>q.nav)||{}).nav;for(const q of(T[atual].canto?M.slice(-10):M))if(q.agua!==1&&(!so||q.nav===so))for(const[x,y,z]of q.p){const X=x*co-z*si,Y=(x*si+z*co)*se+y*ce*1.25;a=Math.min(a,X);b=Math.max(b,X);c=Math.min(c,Y);d=Math.max(d,Y)}
    limCache=b>a?[a,b,c,d,so]:null}
   if(limCache){const[a,b,c,d,so]=limCache,vts=T[atual].n.includes('área VTS'),e=(vts?.5:so?.62:.96)*Math.min(W/(b-a),L*(vts||so?.66:.8)/(d-c))*zoom;gl.uniform1f(u.s,e);dx=-(a+b)/2*e;dy=-(c+d)/2*e+(vts?L*.045:0);EP=e;DX=dx;DY=dy}}
  gl.uniform2f(u.desl,2*(dx+px0)/W,2*(dy-py0)/H)}
 religarPrincipal();
 for(let k=0;k<(plano?1:4);k++){gl.uniform1f(u.a,mesmo?ang:ang-k*Math.PI/2);gl.uniform1f(u.th,-k*Math.PI/2);gl.drawArrays(gl.TRIANGLES,0,n);if(nl)gl.drawArrays(gl.LINES,n,nl)}
 // guia de centralização: pontos no centro e cantos do quadrado central
 if(guia&&!plano){const m=Math.round(S*.04);gl.enable(gl.SCISSOR_TEST);gl.clearColor(1,1,1,1);
  for(const[x,y]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]]){gl.scissor(W/2+x*m-3,H-L/2+y*m-3,6,6);gl.clear(gl.COLOR_BUFFER_BIT)}gl.disable(gl.SCISSOR_TEST)}
}
const alterna=(id,v)=>$(id).setAttribute('aria-pressed',v);
$('giro').onclick=()=>alterna('giro',girar=!girar);
$('inv').onclick=()=>alterna('inv',inv=!inv);
$('realce').onclick=()=>alterna('realce',realce=!realce);
$('mar').onclick=()=>alterna('mar',mar=!mar);
$('mesmo').onclick=()=>alterna('mesmo',mesmo=!mesmo);
$('contorno').onclick=()=>alterna('contorno',contorno=!contorno);
$('guia').onclick=()=>alterna('guia',guia=!guia);
$('tour').onclick=()=>alterna('tour',!!(tour=tour?false:performance.now()));
function aviso(){const v=$('aviso');v.textContent='Este navegador bloqueou a tela cheia. Os controles foram ocultados; toque para voltar.';v.hidden=false;setTimeout(()=>v.hidden=true,4000)}
$('full').onclick=()=>{const e=document.documentElement,sair=document.exitFullscreen||document.webkitExitFullscreen;
 if(document.fullscreenElement||document.webkitFullscreenElement){sair.call(document);return}
 $('ui').classList.add('off');const pedir=e.requestFullscreen||e.webkitRequestFullscreen;
 try{if(!pedir)aviso();else{const r=pedir.call(e);r&&r.catch&&r.catch(aviso)}}catch(x){aviso()}
 navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})};
['fullscreenchange','webkitfullscreenchange','orientationchange'].forEach(n=>document.addEventListener(n,()=>setTimeout(()=>{medirCanvas();resize()},300)));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('ui').classList.contains('off'))navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})});
window.visualViewport&&visualViewport.addEventListener('resize',()=>{medirCanvas();resize()});
const dedos=new Map();let moveu=0,dist=0;
cv.onpointerdown=e=>{if(!dedos.size)moveu=0;dedos.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(x){}dist=0};
cv.onpointermove=e=>{const p=dedos.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];dedos.set(e.pointerId,[e.clientX,e.clientY]);moveu+=Math.abs(dx)+Math.abs(dy);
 if(dedos.size>1){const[a,b]=[...dedos.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(dist)zoom=Math.max(.4,Math.min(12,zoom*d/dist));dist=d;moveu=99;if(plano){const k=cv.width/cv.clientWidth/2;px0+=dx*k;py0+=dy*k}}
 else{yaw+=dx*.01;if(plano)incl=Math.max(.15,Math.min(1.5,incl+dy*.008))}};
cv.onpointerup=e=>{dedos.delete(e.pointerId);if(!dedos.size&&moveu<8)$('ui').classList.toggle('off')};
cv.onpointercancel=e=>dedos.delete(e.pointerId);
cv.onwheel=e=>{e.preventDefault();zoom=Math.max(.4,Math.min(12,zoom*(e.deltaY<0?1.1:.9)))};
addEventListener('keydown',e=>{if(T[e.key-1])carregar(e.key-1);if(e.key=='ArrowRight')carregar((atual+1)%T.length);if(e.key=='ArrowLeft')carregar((atual+T.length-1)%T.length);if(e.key=='h')$('ui').classList.toggle('off')});
$('molde').onclick=()=>{const B=10*Math.max(4,+$('base').value||6),t=B/6,h=B*3.5/6,W=B+10,H=h+20;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}"><path d="M5 5H${5+B}L${5+(B+t)/2} ${5+h}H${5+(B-t)/2}Z" fill="none" stroke="black" stroke-width=".3"/><text x="5" y="${H-4}" font-size="${B/18}">Recorte 4 iguais. Imprima em 100%.</text></svg>`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));a.download='molde-piramide.svg';a.click()};
for(const id of['tam','afa','base']){try{const v=localStorage.getItem('holo-'+id);if(v)$(id).value=v}catch(e){}
 $(id).addEventListener('input',()=>{try{localStorage.setItem('holo-'+id,$(id).value)}catch(e){}})}
$('modo').onclick=()=>{alterna('modo',plano=!plano);zoom=1;yaw=plano?(!T[atual].mapa?.9:innerHeight>innerWidth?Math.PI/2:0):0;px0=py0=0;carregar(atual)};
const BASE=$('info').innerHTML,FERRO='Ferroport, Informações Portuárias, jun/2025';
const FICHA={'T-ORE':['Píer 442 × 25 m, dois berços, direção 345°–165°','Convés a 8 m; 14 defensas e 14 pontos de amarração por berço, a cada 30 m','Navio máximo: 300 m, boca 50 m, 220 mil t, calado 18,5 m','Carregamento: 13.000 t/h de projeto, 8.000 t/h em média','Minério chega por mineroduto, é filtrado e vai ao píer por correia'],
 'T1 ':['Canal de acesso: cerca de 18,5 km, 280 m de largura, 24,5 m mínimos, um navio por vez (Anexo A da NPCP-CPM, sem data; material de 2018/2020 cita 14 km — divergência a conferir)','Bacia de evolução: 800 m de diâmetro no material recente; material anterior cita 700 m de raio — divergência a conferir; círculo esquemático, fora de escala','Quebra-mar paralelo ao píer de minério, pelo lado leste']};
const PARAM={"T-OIL": ["Berços Norte e Central: até 340 × 61 m, calado 21 m", "Berço Sul: até 300 × 50 m, calado 17,2 m", "47 caixões; extensão total de 1.424 m"], "T-MULT": ["Cais de 500 m", "Navio-tipo: 250 × 40 m, calado 12,5 m, 106 mil t", "Manobra especial de FSRU citada nos parâmetros (conferir dimensões)"], "GNA": ["Metaneiro-tipo: 300 × 52 m, calado 11,7 m (Parâmetros Operacionais, fev/2026; conferir vigência)"], "Molhe Sul": ["Até 230 × 34 m, calado 9,07 m"], "GO Tratch": ["Berço 1: até 91,1 × 25 m, calado 7,5 m"], "TLA": ["Berço 1 (tanque): até 185 × 33 m, calado 11,9 m", "Berço 2 (apoio): até 95 × 20 m, calado 9 m"], "DOME": ["Cais: até 207 × 33 m, calado 8,5 m", "SPBD: 207 × 33,43 m; MED 1: 95 × 24,05 m"], "Aliseo": ["Berços 1, 2 e 6: até 158 × 32 m, calado 8,5 m", "Berço 5: até 105 × 30 m, calado 4,3 m"], "B-Port": ["Cais Sul: até 183 × 31,2 m; Cais Norte: 183 × 30 m", "Dársenas: até 100 × 20 m; diques Sul e Norte: até 123 m"], "Intermoor": ["Apoio marítimo: até 183 × 33 m, calado 8,9 m"], "NOV": ["Apoio marítimo: até 183 × 33 m, calado 8,9 m"], "TechnipFMC": ["Até 183 × 30 m, ou 207 × 33 m com propulsores extras; calado 9,1 m"], "Complexo": ["Canal de acesso do T2: cerca de 4,6 km, 300 m de largura, 14,5 m de profundidade", "Canal interno em L: 2.663 m leste-oeste e 3.721 m norte-sul", "Bacias de evolução: 700 m e 500 m de diâmetro"]};
$('fontes').onclick=()=>{const n=T[atual].n,k=Object.keys(FICHA).find(k=>(n+' ').startsWith(k));
 $('info').innerHTML=(k?'<b>Ficha ('+FERRO+')</b><br>• '+FICHA[k].join('<br>• ')+'<br>':'')+Object.keys(PARAM).filter(q=>(n+' ').startsWith(q)).map(q=>'<b>Ficha (Parâmetros Operacionais do Porto do Açu, fev/2026)</b><br>• '+PARAM[q].join('<br>• ')+'<br>').join('')+BASE;$('info').hidden=!$('info').hidden};
$('geo').onclick=()=>$('arq').click();
$('arq').multiple=true;$('arq').onchange=async e=>{const fs=[...e.target.files];if(!fs.length)return;try{
 const J=await Promise.all(fs.map(async f=>JSON.parse(await f.text())));
 const t=JSON.stringify(J.length==1?J[0]:J.some(j=>j.elements)?{elements:J.flatMap(j=>j.elements||[])}:{type:'FeatureCollection',features:J.flatMap(j=>j.features||(j.type=='Feature'?[j]:[]))});
 importar(t);lista();try{localStorage.setItem('holo-mapa',t)}catch(x){}}catch(x){$('nome').textContent='Arquivo sem dados de mapa válidos.'}e.target.value=''};
// painel compacto: lista de terminais e ajustes recolhidos
const sel=document.createElement('select');sel.setAttribute('aria-label','Terminal');sel.style.cssText='font:inherit;padding:8px;max-width:95%;background:#062a33;color:#dff;border:1px solid #2aa;border-radius:6px';
$('bts').before(sel);$('bts').style.display='none';
function lista(){sel.innerHTML='';T.forEach((t,i)=>sel.add(new Option(t.n,i)));sel.value=atual}
let autoMapa=false;
sel.onchange=()=>{zoom=1;const i=+sel.value,mapa=!!T[i].mapa;
 if(mapa&&!plano){$('modo').click();autoMapa=true}else if(!mapa&&plano&&autoMapa){$('modo').click();autoMapa=false}carregar(i);incl=mapa?1.35:.6};
$('modo').addEventListener('click',e=>{if(e.isTrusted)autoMapa=false});
const aj=document.createElement('details'),su=document.createElement('summary');su.textContent='Ajustes e molde';su.style.padding='8px';aj.append(su);
['inv','realce','mar','mesmo','contorno','guia','geo','arq','molde'].forEach(i=>aj.append($(i)));
for(const i of['base','tam','afa'])aj.append($(i).parentElement);$('ui').append(aj);
const rot=document.createElement('div');rot.style.cssText='position:fixed;inset:0;z-index:10;pointer-events:none;font-size:11px;text-shadow:0 0 3px #000';document.body.append(rot);
const NOMES=[['T1 minério',1500,1400],['T1 petróleo',2050,900],['Ponte 3 km',0,1400],['T2 canal interno',-4100,-3400],['Acesso ao T2',1000,-1400]].map(([n,x,z])=>{const e=document.createElement('span');e.textContent=n;e.style.cssText='position:absolute;transform:translate(-50%,-130%);white-space:nowrap';rot.append(e);return[e,x,z]});
let mostrarNomes=true,donoNomes=null,lista2=[];
function rotulos(a,W,L){const t=T[atual],fonte=t.nomes||(t.n.startsWith('Porto')?NOMES:null);rot.hidden=!(plano&&mostrarNomes&&fonte&&fonte.length);if(rot.hidden)return;
 if(donoNomes!==fonte){donoNomes=fonte;rot.textContent='';lista2=fonte===NOMES?NOMES:fonte.map(([n,x,z])=>{const e=document.createElement('span');e.textContent=n;
   // F11 (v51): o centro do rótulo já cai sobre a água do canal (conferido no satélite
   // 2025 na coordenada oficial), mas a caixa opaca cobria ~3 km na escala inicial do
   // VTS e escondia o canal estreito, parecendo terra. Sem caixa: só o texto com sombra
   // forte, centrado no marcador, área de toque preservada pelo padding transparente.
   // v55: no VTS livre o canal de 300 m tem ~4 px na escala inicial, então nenhum
   // rótulo legível cabe inteiro sobre a água sem descolar do marcador; o texto ficou
   // menor e acima do marcador (norte no enquadramento inicial), longe da margem sul.
   e.style.cssText=n==='F11'
    ?'position:absolute;transform:translate(-50%,-150%);width:max-content;max-width:42vw;text-align:center;background:transparent;border:none;padding:10px;font-size:10px;color:#ffe9a8;font-weight:700;text-shadow:0 0 4px #000,0 0 4px #000,0 1px 2px #000'
    :n.startsWith('F11')
    ?'position:absolute;transform:translate(-50%,-50%);width:max-content;max-width:42vw;text-align:center;background:transparent;border:none;padding:8px 10px;color:#ffe9a8;font-weight:700;text-shadow:0 0 4px #000,0 0 4px #000,0 1px 2px #000'
    :'position:absolute;transform:translate(-50%,-160%);width:max-content;max-width:42vw;text-align:center;background:#04202ccc;border:1px solid #3bd;border-radius:6px;padding:2px 6px;color:#eaffff';return[e,x,z]});lista2.forEach(q=>rot.append(q[0]))}
 const k=(cvW||cv.clientWidth)/cv.width,e=EP,co=Math.cos(a),si=Math.sin(a);
 for(const[el,x,z]of lista2){const ex=Math.round((W/2+px0+DX+(x*co-z*si)*e)*k*2)/2,ey=Math.round((L/2+py0-DY-(x*si+z*co)*Math.sin(incl)*e)*k*2)/2;
  if(el._ex!==ex){el._ex=ex;el.style.left=ex+'px'}if(el._ey!==ey){el._ey=ey;el.style.top=ey+'px'}}}
try{const m=localStorage.getItem('holo-mapa');if(m)importar(m)}catch(e){}
lista();const VISTAS=[['Vista: perspectiva',.6],['Vista: de cima',1.5],['Vista: do mar',.18]];let vi=0;
const bv=document.createElement('button');bv.textContent=VISTAS[0][0];bv.onclick=()=>{vi=(vi+1)%3;bv.textContent=VISTAS[vi][0];incl=VISTAS[vi][1]};
const bc=document.createElement('button');bc.textContent='Recentrar';bc.onclick=()=>{zoom=1;px0=py0=0;incl=VISTAS[vi][1]};
const bp=document.createElement('button');bp.textContent='De perto';bp.setAttribute('aria-pressed','false');
bp.onclick=()=>{perto=!perto;bp.setAttribute('aria-pressed',perto);zoom=1;px0=py0=0};
$('modo').after(bv,bp,bc);$('modo').addEventListener('click',()=>bp.hidden=!plano);bp.hidden=true;const vis=()=>bv.hidden=bc.hidden=!plano;$('modo').addEventListener('click',vis);vis();
carregar(1);requestAnimationFrame(loop);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();const n=$('nome');if(n)n.textContent='O 3D foi interrompido pelo navegador; restaurando.'});
cv.addEventListener('webglcontextrestored',()=>{try{if(sessionStorage.getItem('holo-ctx'))return;sessionStorage.setItem('holo-ctx','1')}catch(e){}location.reload()});
