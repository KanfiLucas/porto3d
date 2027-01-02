/* Porto do Açu em 3D — baixar/importar dados reais no aparelho, extraído do index.html na v43.
   Script clássico (IIFE), carregado na mesma posição e ordem. Entra no precache offline (sw.js).
   Mantém o comportamento anterior, sem mudar fontes nem destinos. */
// Baixa dados reais direto no aparelho (precisa de internet)
(()=>{const $=i=>document.getElementById(i),BB=[-41.12,-21.95,-40.92,-21.72],av=t=>$('nome').textContent=t;
const botao=(txt,fn)=>{const b=document.createElement('button');b.textContent=txt;b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){av('Download bloqueado ou sem internet ('+e.message+'). Use o botão “Usar print do mapa”, que funciona sem internet.')}b.disabled=false};$('fontes').after(b);return b};
let ter=null;try{ter=localStorage.getItem('holo-terreno')}catch(e){}
// junta relevo, satélite e OpenStreetMap numa cena só, na mesma projeção
function unir(mostrar=true){if(!ter||!dados)return false;const J=JSON.parse(ter),F=JSON.parse(dados).features,[W,S,E,N]=J.bbox,k=111320*Math.cos((S+N)/2*Math.PI/180),
 X=lo=>(lo-(W+E)/2)*k,Z=la=>(la-(S+N)/2)*110570,H=(lo,la)=>{const i=Math.min(J.nx-1,Math.max(0,Math.floor((lo-W)/(E-W)*J.nx))),j=Math.min(J.ny-1,Math.max(0,Math.floor((N-la)/(N-S)*J.ny)));return J.alt[j*J.nx+i]*4},
 dentro=([lo,la])=>lo>=W&&lo<=E&&la>=S&&la<=N,
 COR={vias:[245,225,150],ferrovias:[255,120,90],linha_costeira:[120,240,255],pieres_cais:[255,190,90],quebra_mares:[210,210,215],corpos_hidricos:[60,160,230],lagoas:[60,160,230],instalacoes:[255,150,60],edificacoes:[235,240,250],terrenos_industriais:[110,140,165],vegetacao:[70,190,90]};
 let cache=null;const nomes=[];
 for(const q of F){const n=q.properties.name,c=q.geometry.type=='Polygon'?q.geometry.coordinates[0]:q.geometry.coordinates,p=c[c.length>>1];
  if(n&&nomes.length<12&&q.properties.camada!='vias'&&dentro(p)&&!nomes.some(v=>v[0]==n||Math.hypot(v[1]-X(p[0]),v[2]-Z(p[1]))<1500))nomes.push([n,X(p[0]),Z(p[1])])}
 function construir(){const V=(i,j)=>{const n=j*J.nx+i,lo=W+(i+.5)/J.nx*(E-W),la=N-(j+.5)/J.ny*(N-S);return{p:[X(lo),J.alt[n]*4,Z(la)],c:J.rgb[n]}};
  for(let j=0;j<J.ny-1;j++)for(let i=0;i<J.nx-1;i++){const v=[V(i,j),V(i+1,j),V(i+1,j+1),V(i,j+1)];M.push({p:v.map(a=>a.p),cs:v.map(a=>a.c),c:v[0].c,agua:1})}
  let predios=0;for(const q of F){const cam=q.properties.camada,c=COR[cam]||[200,200,200],P=q.geometry.type=='Polygon'?q.geometry.coordinates[0]:q.geometry.coordinates;
   if(cam=='edificacoes'&&q.geometry.type=='Polygon'){if(predios++>1500||!P.every(dentro))continue;const y=H(...P[0])+2,t=y+(+q.properties['building:levels']||2)*12,m=P.map(([a,b])=>[X(a),Z(b)]);
    for(let i=1;i<m.length;i++)face([[m[i-1][0],y,m[i-1][1]],[m[i][0],y,m[i][1]],[m[i][0],t,m[i][1]],[m[i-1][0],t,m[i-1][1]]],[170,180,195]);
    for(const tri of triangular(m))face(tri.map(v=>[v[0],t,v[1]]),c);continue}
   const w=cam=='pieres_cais'||cam=='quebra_mares'?60:cam=='vias'?28:40;let a=null;
   P.forEach((p,i)=>{if(!dentro(p)){a=null;return}const b=[X(p[0]),H(...p)+6,Z(p[1])];if(a){const d=Math.hypot(b[0]-a[0],b[2]-a[2]);if(d<45&&i<P.length-1)return;const u=-(b[2]-a[2])/(d||1)*w,v=(b[0]-a[0])/(d||1)*w;
     face([[a[0]+u,a[1],a[2]+v],[b[0]+u,b[1],b[2]+v],[b[0]-u,b[1],b[2]-v],[a[0]-u,a[1],a[2]-v]],c)}a=b})}
  box(X(W),0,Z(N),1,1,1,[0,0,0]);box(X(E),0,Z(S),1,1,1,[0,0,0])}
 const sc={n:'Mapa real 3D',mapa:1,est:1,canto:1,nomes:[...nomes,['N ↑',0,Z(N)+300]],i:'Relevo (ampliado 4×), satélite de 2025 e © colaboradores do OpenStreetMap',f(){if(!cache){const antes=M;M=[];construir();cache=M;M=antes}for(const q of cache)M.push(q)}};
 let i=T.findIndex(t=>t.n==sc.n);if(i<0){i=T.push(sc)-1;window.botao()}else T[i]=sc;lista();if(mostrar){carregar(i);incl=.9}return true}
let dados=null;try{dados=localStorage.getItem('holo-osm')}catch(e){}
function camada(t){if(t.building)return'edificacoes';if(/pier|quay|bridge/.test(t.man_made))return'pieres_cais';if(/breakwater|groyne/.test(t.man_made))return'quebra_mares';if(t.man_made||t.power)return'instalacoes';
 if(/lagoon|lake/.test(t.water))return'lagoas';if(t.natural=='water'||t.waterway)return'corpos_hidricos';if(/wood|scrub|wetland|grassland/.test(t.natural)||t.landuse=='forest')return'vegetacao';if(t.landuse)return'terrenos_industriais';if(t.natural=='coastline')return'linha_costeira';if(t.railway)return'ferrovias';return'vias'}
async function osm(){av('Baixando o mapa… pode levar um minuto.');const b=`(${BB[1]},${BB[0]},${BB[3]},${BB[2]})`;
 const q='[out:json][timeout:90];('+['["building"]','["man_made"]','["landuse"~"industrial|harbour|forest"]','["natural"~"coastline|water|wood|scrub|wetland"]','["waterway"]','["highway"~"motorway|trunk|primary|secondary|tertiary|unclassified|service"]','["railway"]','["power"~"plant|substation|line"]'].map(x=>'way'+x+b+';').join('')+');out geom;';
 let j=null,erro;for(const u of['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter']){try{const r=await fetch(u,{method:'POST',body:new URLSearchParams({data:q})});if(!r.ok)throw Error('servidor '+r.status);j=await r.json();break}catch(e){erro=e}}
 if(!j)throw erro;const F=j.elements.filter(e=>e.geometry&&e.geometry.length>1).map(e=>{const c=e.geometry.map(p=>[p.lon,p.lat]),t=e.tags||{},area=c.length>3&&String(c[0])==String(c[c.length-1])&&!t.highway;
  return{type:'Feature',geometry:{type:area?'Polygon':'LineString',coordinates:area?[c]:c},properties:Object.assign({},t,{camada:camada(t),classe:'B',fonte:'© colaboradores do OpenStreetMap (ODbL)',url:'https://www.openstreetmap.org/way/'+e.id,data_aquisicao:new Date().toISOString().slice(0,10),crs:'EPSG:4326'})}});
 if(!F.length)throw Error('o servidor não devolveu nada');dados=JSON.stringify({type:'FeatureCollection',features:F});importar(dados);try{localStorage.setItem('holo-osm',dados);localStorage.setItem('holo-mapa',dados)}catch(e){}
 salvar.hidden=false;if(!unir())av('Mapa real: '+F.length+' elementos · © colaboradores do OpenStreetMap')}
const img=u=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>no(Error('imagem indisponível'));i.src=u});
async function satelite(){av('Baixando satélite e relevo…');const z=13,n=2**z,px=lo=>(lo+180)/360*n*256,py=la=>{const r=la*Math.PI/180;return(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n*256};
 const[W,S,E,N]=BB,x0=Math.floor(px(W)/256),x1=Math.floor(px(E)/256),y0=Math.floor(py(N)/256),y1=Math.floor(py(S)/256);
 async function mosaico(url){const c=document.createElement('canvas');c.width=(x1-x0+1)*256;c.height=(y1-y0+1)*256;const g=c.getContext('2d'),L=[];
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)L.push(img(url(x,y)).then(i=>g.drawImage(i,(x-x0)*256,(y-y0)*256)));await Promise.all(L);return g.getImageData(0,0,c.width,c.height)}
 const[cor,alt]=await Promise.all([mosaico((x,y)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/g/${z}/${y}/${x}.jpg`),mosaico((x,y)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`)]);
 const NX=100,NY=116,rgb=[],h=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const X=Math.floor(px(W+(i+.5)/NX*(E-W))-x0*256),Y=Math.floor(py(N-(j+.5)/NY*(N-S))-y0*256),k=(Y*cor.width+X)*4;
  rgb.push([cor.data[k],cor.data[k+1],cor.data[k+2]]);h.push(Math.max(0,Math.round(alt.data[k]*256+alt.data[k+1]+alt.data[k+2]/256-32768)))}
 const t=JSON.stringify({type:'terreno',bbox:BB,nx:NX,ny:NY,alt:h,rgb,fontes:['Sentinel-2 cloudless 2025 (EOX, contém dados Copernicus; CC BY-NC-SA 4.0)','Terrain Tiles (AWS)']});
 importar(t);try{localStorage.setItem('holo-terreno',t)}catch(e){}ter=t;unir()}
botao('Satélite e relevo',satelite);
// print de satélite (ou qualquer foto aérea) vira o piso 3D, sem internet
const arq=document.createElement('input');arq.type='file';arq.accept='image/*';arq.hidden=true;document.body.append(arq);
function doPrint(t){const J=JSON.parse(t);terreno(J,'Meu print em 3D');lista()}
arq.onchange=()=>{const f=arq.files[0];if(!f)return;const i=new Image(),u=URL.createObjectURL(f);
 i.onerror=()=>av('Não consegui ler essa imagem.');
 i.onload=()=>{const nx=160,ny=Math.max(20,Math.min(300,Math.round(nx*i.height/i.width))),c=document.createElement('canvas');c.width=nx;c.height=ny;const g=c.getContext('2d');g.drawImage(i,0,0,nx,ny);const d=g.getImageData(0,0,nx,ny).data,rgb=[];
  for(let k=0;k<d.length;k+=4)rgb.push([d[k],d[k+1],d[k+2]]);URL.revokeObjectURL(u);
  const t=JSON.stringify({type:'terreno',bbox:[-41.1,-21.9,-41,-21.9+.1*.928*ny/nx],nx,ny,alt:Array(nx*ny).fill(0),rgb,semNorte:1,fontes:['Imagem enviada por você; sem escala nem coordenadas']});
  doPrint(t);if(!plano)$('modo').click();incl=1.1;try{localStorage.setItem('holo-print',t)}catch(e){}};
 i.src=u;arq.value=''};
botao('Usar print do mapa',async()=>arq.click());
try{const t=localStorage.getItem('holo-print');if(t){const antes=atual;doPrint(t);carregar(antes);lista()}}catch(e){}botao('Baixar mapa real',osm);
const salvar=botao('Salvar dados do mapa',async()=>{const f=new File([dados],'porto_osm.geojson',{type:'application/geo+json'});
 if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}});salvar.hidden=!dados;
try{const t=localStorage.getItem('holo-terreno');if(t){const antes=atual;importar(t);unir(false);carregar(antes);lista()}}catch(e){}
})();
