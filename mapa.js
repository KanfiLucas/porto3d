/* Porto do Açu em 3D — camada de mapa real extraída do index.html na v41.
   Script clássico (IIFE), carregado na mesma posição e ordem: áreas, fundeios,
   satélite EOX 2025 e navegação dos mapas reais. Entra no precache offline (sw.js).
   Coordenadas e números só com fonte pública e data; incerteza sinalizada. */
(()=>{const $=i=>document.getElementById(i),D={"areas":[[[-41.02403,-21.69745],[-40.79147,-21.75728],[-40.79147,-21.92705],[-40.979,-21.92705],[-41.02403,-21.69745]],[[-40.79147,-21.75728],[-40.737,-21.772],[-40.737,-21.927],[-40.79147,-21.92705],[-40.79147,-21.75728]]],"fund":[["1",[[-40.9635,-21.84583],[-40.92833,-21.84583],[-40.92833,-21.87083],[-40.9635,-21.87083],[-40.9635,-21.84583]]],["2",[[-40.9635,-21.87083],[-40.92833,-21.87083],[-40.92833,-21.89583],[-40.9635,-21.89583],[-40.9635,-21.87083]]],["3",[[-40.92833,-21.84583],[-40.89217,-21.84583],[-40.89217,-21.89583],[-40.92833,-21.89583],[-40.92833,-21.84583]]],["4",[[-40.92833,-21.90205],[-40.89217,-21.90205],[-40.89217,-21.92705],[-40.92833,-21.92705],[-40.92833,-21.90205]]],["5",[[-40.83027,-21.88952],[-40.86578,-21.88942],[-40.86577,-21.86445],[-40.83012,-21.86457],[-40.83027,-21.88952]]],["6",[[-40.95115,-21.7251],[-40.91685,-21.7345],[-40.93177,-21.78238],[-40.96622,-21.77285],[-40.95115,-21.7251]]],["7",[[-40.88283,-21.7439],[-40.84842,-21.75332],[-40.86362,-21.80125],[-40.89792,-21.79177],[-40.88283,-21.7439]]],["8",[[-40.82068,-21.75053],[-40.79482,-21.75728],[-40.80427,-21.78955],[-40.83037,-21.7829],[-40.82068,-21.75053]]],["9",[[-40.83138,-21.78723],[-40.8055,-21.794],[-40.81493,-21.82623],[-40.84102,-21.81942],[-40.83138,-21.78723]]],["10",[[-40.7755,-21.79683],[-40.73698,-21.79683],[-40.73698,-21.83017],[-40.7755,-21.83017],[-40.7755,-21.79683]]]],"boias":[["T1-01",-40.79633,-21.8355],["T1-02",-40.79667,-21.838],["T1-03",-40.816,-21.833],["T1-04",-40.81633,-21.8355],["T1-05",-40.8355,-21.8305],["T1-06",-40.83583,-21.833],["T1-07",-40.85483,-21.828],["T1-08",-40.8555,-21.8305],["T1-09",-40.8665,-21.825],["T1-10",-40.86733,-21.8275],["T1-11",-40.884,-21.8205],["T1-12",-40.88467,-21.82283],["T1-13",-40.90133,-21.81583],["T1-14",-40.902,-21.81833],["T1-15",-40.91867,-21.81133],["T1-16",-40.91933,-21.81383],["T1-17",-40.936,-21.80683],["T1-18",-40.93683,-21.80917],["T1-19",-40.95333,-21.80217],["T1-20",-40.95417,-21.80467],["T1-21",-40.97133,-21.7975],["T1-22",-40.972,-21.79983],["T1-23",-40.9825,-21.7905],["T1-24",-40.98133,-21.7975],["T1-25",-40.98817,-21.79183],["T1-27",-40.9905,-21.7965],["T1-29",-40.98933,-21.8005],["T1-31",-40.98667,-21.8025],["T2-01",-40.94333,-21.818],["T2-02",-40.94417,-21.82067],["T2-03",-40.9545,-21.81517],["T2-04",-40.95433,-21.82067],["T2-05",-40.9695,-21.819],["T2-06",-40.96333,-21.822],["T2-07",-40.97717,-21.8265],["T2-08",-40.97517,-21.82833],["T2-09",-40.98567,-21.83483],["T2-10",-40.98317,-21.83633],["T2-11",-40.995,-21.84217],["T2-12",-40.99467,-21.84533],["T2-13",-41.0185,-21.85317],["T2-14",-41.00683,-21.85167],["T2-15",-41.02017,-21.85683],["T2-16",-41.01367,-21.85433],["T2-17",-41.011,-21.87317],["T2-18",-41.01817,-21.85817],["T2-19",-41.007,-21.87933],["T2-20",-41.0165,-21.86083]],"far":[["Farolete T1-01",-40.9845,-21.81033],["Farolete T1-02",-40.98183,-21.81],["Farolete T1-03",-40.983,-21.80583],["Farolete T1-04",-40.98633,-21.812],["Farolete T1-05",-40.98067,-21.81167],["Farolete T1-06",-40.97717,-21.81083],["Farolete T1-07",-40.98067,-21.79833],["Farolete T1-08",-40.9805,-21.80033],["Farolete T1-09",-40.9795,-21.804]],"terra":[[-40.9818,-21.9111],[-40.9846,-21.9018],[-40.9868,-21.8936],[-40.9889,-21.8857],[-40.9917,-21.8723],[-40.993,-21.8643],[-40.9932,-21.8626],[-40.9947,-21.8543],[-40.9946,-21.8519],[-40.994,-21.8487],[-40.9975,-21.8431],[-40.9991,-21.8412],[-40.9993,-21.8385],[-40.9985,-21.8357],[-41.0002,-21.8337],[-41.003,-21.8239],[-41.0068,-21.8091],[-41.0082,-21.8026],[-41.0102,-21.7944],[-41.0152,-21.7741],[-41.0183,-21.7614],[-41.0197,-21.7548],[-41.0214,-21.7473],[-41.023,-21.7387],[-41.0239,-21.7326],[-41.0243,-21.7286],[-41.0248,-21.7186],[-41.0243,-21.7069],[-41.0237,-21.696],[-41.0227,-21.6854],[-41.0223,-21.6828],[-41.0197,-21.6698],[-41.0191,-21.6659],[-41.0173,-21.6562],[-41.0166,-21.6508],[-41.0155,-21.6445],[-41.0131,-21.6235],[-41.0123,-21.621],[-41.0142,-21.6198],[-41.0152,-21.6216],[-41.0167,-21.622],[-41.0182,-21.6214],[-41.0214,-21.6213],[-41.0219,-21.6225],[-41.0245,-21.6233],[-41.0276,-21.6231],[-41.0285,-21.6223],[-41.0298,-21.6223],[-41.0306,-21.6204],[-41.0355,-21.6198],[-41.0368,-21.6199],[-41.0399,-21.6208],[-41.0413,-21.6186],[-41.0437,-21.618],[-41.0454,-21.6183],[-41.0469,-21.6191],[-41.0481,-21.6178],[-41.0529,-21.618],[-41.0569,-21.6202],[-41.0672,-21.6256],[-41.0687,-21.6265],[-41.0763,-21.6322],[-41.0776,-21.6352],[-41.0801,-21.6374],[-41.084,-21.6441],[-41.0863,-21.6446],[-41.0886,-21.646],[-41.0899,-21.6474],[-41.0952,-21.6513],[-41.0973,-21.6543],[-41.0969,-21.6578],[-41.0974,-21.66],[-41.0984,-21.6619],[-41.0986,-21.665],[-41.098,-21.6706],[-41.099,-21.6728],[-41.1014,-21.6748],[-41.1034,-21.676],[-41.1081,-21.6773],[-41.1102,-21.6773],[-41.1142,-21.6759],[-41.1197,-21.6744],[-41.1219,-21.674],[-41.127,-21.6738],[-41.1301,-21.6742],[-41.1322,-21.6754],[-41.1344,-21.6779],[-41.1366,-21.6802],[-41.1378,-21.6826],[-41.1374,-21.6846],[-41.1394,-21.6864],[-41.146,-21.695],[-41.153,-21.6995],[-41.1579,-21.7036],[-41.1683,-21.7091],[-41.1722,-21.7133],[-41.1749,-21.7184],[-41.1787,-21.7217],[-41.183,-21.7239],[-41.188,-21.7237],[-41.1927,-21.725],[-41.1943,-21.7265],[-41.172,-21.7487],[-41.1719,-21.7518],[-41.1724,-21.7536],[-41.1765,-21.7725],[-41.1773,-21.7765],[-41.177,-21.7773],[-41.1707,-21.7845],[-41.1626,-21.7938],[-41.1617,-21.795],[-41.1492,-21.8186],[-41.149,-21.8204],[-41.1538,-21.8589],[-41.154,-21.8611],[-41.1555,-21.863],[-41.1582,-21.8639],[-41.1592,-21.8654],[-41.1597,-21.8688],[-41.1593,-21.8701],[-41.1536,-21.8823],[-41.1525,-21.8838],[-41.1347,-21.8999],[-41.134,-21.9008],[-41.1285,-21.9111],[-41.1279,-21.9119],[-41.089,-21.9117],[-41.0346,-21.9114],[-40.9818,-21.9111]]};
// cenas: os mapas em 3D saem; entram dois mapas planos


const k=111320*Math.cos(21.84*Math.PI/180),X=lo=>(lo+41)*k,Y=la=>-(la+21.84)*110570,P=q=>q.map(p=>X(p[0]).toFixed(0)+','+Y(p[1]).toFixed(0)).join(' ');
const L=(q,cor,w,extra='')=>`<polyline points="${P(q)}" fill="none" stroke="${cor}" stroke-width="${w}" vector-effect="non-scaling-stroke" ${extra}/>`;
const G=(q,fill,cor)=>`<polygon points="${P(q)}" fill="${fill}" stroke="${cor}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
const nomes=[];const N=(t,lo,la,nivel=0)=>nomes.push({t,x:X(lo),y:Y(la),nivel});
const g=(a,b)=>[-(40+b/60),-(21+a/60)];
const far=D.far.map(f=>[f[1],f[2]]),f=(i)=>far[i-1],pier=[f(1),f(3)],pc=[(f(1)[0]+f(3)[0])/2,(f(1)[1]+f(3)[1])/2],costa=[pc[0]-2900/k,pc[1]+780/110570];
const b=n=>{const q=D.boias.find(v=>v[0]===n);return[q[1],q[2]]},meio=(a,c)=>[(a[0]+c[0])/2,(a[1]+c[1])/2];
const t1=[];for(let i=1;i<=21;i+=2){const a=b('T1-'+String(i).padStart(2,'0')),c=b('T1-'+String(i+1).padStart(2,'0'));t1.push(meio(a,c))}
const t2=[[1,2],[5,6],[9,10],[11,12]].map(([a,c])=>meio(b('T2-'+String(a).padStart(2,'0')),b('T2-'+String(c).padStart(2,'0'))));
const interno=[t2[3],[-40.99613,-21.84453],[-41.01765,-21.85492],[-41.00537,-21.88267]];
let base=G(D.terra,'#2f4a34','#7fae86');
D.areas.forEach((a,i)=>base+=L(a.concat([a[0]]),i?'#4f8fb0':'#5fe0f0',i?1:2,i?'stroke-dasharray="6 5"':''));
D.fund.forEach(([n,q])=>{base+=G(q,'#f2c94c18','#f2c94c');N('Fundeio '+n,q.slice(0,4).reduce((s,p)=>s+p[0]/4,0),q.slice(0,4).reduce((s,p)=>s+p[1]/4,0))});
base+=L(t1,'#3aa0ff',7,'stroke-opacity=".55"')+L(t2,'#3aa0ff',7,'stroke-opacity=".55"')+L(interno,'#3aa0ff',7,'stroke-opacity=".55" stroke-dasharray="10 6"');
base+=L([f(6),f(9),f(8),f(7)],'#d9dee3',6)+L(pier,'#ffb84d',5)+L([costa,pc],'#fff1c9',2.5);
D.boias.forEach(([n,lo,la])=>base+=`<circle class="pt" cx="${X(lo)}" cy="${Y(la)}" fill="${+n.slice(3)%2?'#ff5a4d':'#3ddc75'}"/>`);
far.forEach(([lo,la])=>base+=`<circle class="pt" cx="${X(lo)}" cy="${Y(la)}" fill="#ffe066"/>`);
N('Terra (São João da Barra)',-41.07,-21.77);N('Oceano Atlântico',-40.87,-21.89);
N('T1 · píer e quebra-mar',pc[0],pc[1]+.004,0);N('Ponte (~3,1 km)',(pc[0]+costa[0])/2,(pc[1]+costa[1])/2,1);N('Canal do T1',t1[4][0],t1[4][1],0);N('Canal do T2',t2[1][0],t2[1][1],0);N('Canal interno (aprox.)',-41.0125,-21.868,1);
// chão por tiles com textura: o nível de zoom acompanha a aproximação e cobre a tela toda (sem cantos vazios)
const SAT={},AREAS={'Mapa real – área VTS':[-40.93,-21.82,11],'Mapa real – canais':[-40.94,-21.84,12],'Mapa real – estruturas':[-40.98,-21.805,13],'Complexo':[-40.995,-21.84,12]};
const ANO=2025;try{localStorage.removeItem('holo-ano')}catch(e){} // base unica EOX 2025 (a alternancia 2016/2025 foi removida na v27)
const CREDITO=()=>'EOxCloudless https://cloudless.eox.at by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2025) · CC BY-NC-SA 4.0, uso não comercial · ~10 m/pixel';
const GLc=document.querySelector('canvas').getContext('webgl'),TEX=new Map(),SOMBRAS=[];function textura(z,x,y,pre){const id=ANO+'/'+z+'/'+x+'/'+y;let t=TEX.get(id);if(t){if(!pre&&t.i&&!t.ok)t.i.fetchPriority='high';return t}t={ok:false};TEX.set(id,t);const i=new Image();t.i=i;i.decoding='async';i.fetchPriority=pre?'low':'high';window.pend=(window.pend||0)+1;const fim=()=>window.pend--;i.addEventListener('load',fim);i.addEventListener('error',fim);i.crossOrigin='anonymous';
 i.onload=()=>{if(i.naturalWidth<128){setTimeout(()=>TEX.delete(id),1500);return}t.t=GLc.createTexture();GLc.bindTexture(GLc.TEXTURE_2D,t.t);GLc.texImage2D(GLc.TEXTURE_2D,0,GLc.RGB,GLc.RGB,GLc.UNSIGNED_BYTE,i);for(const[p,v]of[[GLc.TEXTURE_WRAP_S,GLc.CLAMP_TO_EDGE],[GLc.TEXTURE_WRAP_T,GLc.CLAMP_TO_EDGE],[GLc.TEXTURE_MIN_FILTER,GLc.LINEAR],[GLc.TEXTURE_MAG_FILTER,GLc.LINEAR]])GLc.texParameteri(GLc.TEXTURE_2D,p,v);t.ok=true};
 i.onerror=()=>{setTimeout(()=>TEX.delete(id),2500)}; // v84: peca que falha volta a ser pedida logo, sem buraco longo
 i.src=`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/g/${z}/${y}/${x}.jpg`;return t}
function av(x){const e=document.querySelector('#topo span');if(e)e.textContent=x}
const txl=(lo,z)=>(lo+180)/360*2**z,tyl=(la,z)=>{const q=la*Math.PI/180;return(1-Math.log(Math.tan(q)+1/Math.cos(q))/Math.PI)/2*2**z};
const lox=(x,z)=>x/2**z*360-180,lay=(y,z)=>Math.atan(Math.sinh(Math.PI*(1-2*y/2**z)))*180/Math.PI;
// pre-carga medida (v49): fundo z-2 e centro de cada mapa primeiro, pegada conforme a
// orientacao da tela e prioridade baixa; 52 tiles (~383 KiB) em vez de 112 (~847 KiB).
// Em 3G, so o primeiro mapa; com economia de dados ou 2G, nada. Base EOX 2025 CC BY-NC-SA.
function preparar(todas){const c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
 // v72: na primeira entrada so o primeiro mapa e pre-carregado; os demais esperam,
 // para a pre-carga nao competir com a tela inicial nem com os tiles visiveis
 const areas=Object.values(AREAS).slice(0,!todas||(c&&/3g/.test(c.effectiveType||''))?1:4),deitado=innerWidth>innerHeight;
 for(const[lo,la,z]of areas)textura(z-2,Math.floor(txl(lo,z-2)),Math.floor(tyl(la,z-2)),1);
 for(const[lo,la,z]of areas){const cx=Math.floor(txl(lo,z)),cy=Math.floor(tyl(la,z)),lista=[];
  for(let i=deitado?-2:-1;i<=(deitado?2:1);i++)for(let j=deitado?-1:-2;j<=(deitado?1:2);j++)lista.push([i*i+j*j,cx+i,cy+j]);
  lista.sort((a,b)=>a[0]-b[0]).forEach(([,x,y])=>textura(z,x,y,1))}}
(window.requestIdleCallback?requestIdleCallback(()=>preparar(),{timeout:4000}):setTimeout(()=>preparar(),2500));
setTimeout(()=>preparar(true),15000);addEventListener('online',()=>preparar(true));
const sh=(t,c)=>{const o=GLc.createShader(t);GLc.shaderSource(o,c);GLc.compileShader(o);return o},PG=GLc.createProgram();
GLc.attachShader(PG,sh(GLc.VERTEX_SHADER,'attribute vec3 g;attribute vec2 u;uniform float a,s,d,inv,prof,meio;uniform vec2 incl,desl,tela;varying vec2 v;void main(){float co=cos(a),si=sin(a),x=g.x*co-g.z*si,z=g.x*si+g.z*co;float qy=inv*(g.y*incl.x+z*incl.y)*s+d;gl_Position=vec4(x*s*2./tela.x+desl.x,1.-2.*(meio+qy)/tela.y+desl.y,(z*incl.x-g.y*incl.y)/prof,1.);v=u;}'));
GLc.attachShader(PG,sh(GLc.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D m;uniform float sombra;uniform vec3 fundo;varying vec2 v;void main(){if(sombra>1.5){gl_FragColor=vec4(fundo,1.);}else if(sombra>0.){float r=length(v-.5)*2.;gl_FragColor=vec4(0.,0.,0.,.45*(1.-smoothstep(.35,1.,r)));}else{vec3 c=texture2D(m,v).rgb;gl_FragColor=vec4(min(c*1.06+.01,1.),1.);}}')); // v79: realce menor, emenda tonal menos amplificada
GLc.bindAttribLocation(PG,6,'g');GLc.bindAttribLocation(PG,7,'u');GLc.linkProgram(PG);const BF=GLc.createBuffer();
function quad(p,uv){const V=[];for(const i of[0,1,2,0,2,3])V.push(p[i][0],p[i][1],p[i][2],uv[i][0],uv[i][1]);GLc.bufferData(GLc.ARRAY_BUFFER,new Float32Array(V),GLc.STREAM_DRAW);GLc.drawArrays0(GLc.TRIANGLES,0,6)}
GLc.drawArrays0=GLc.drawArrays.bind(GLc);let prontoEm='';
GLc.drawArrays=(m,i,n)=>{const d3=D3.find(d=>T[atual].n.startsWith(d[0]));if(d3&&plano&&!GLc.isContextLost())chao(d3);GLc.drawArrays0(m,i,n)};
function chao([nome,lo0,la0]){const P=GLc.getParameter(GLc.CURRENT_PROGRAM),B=GLc.getParameter(GLc.ARRAY_BUFFER_BINDING),U=n=>GLc.getUniform(P,GLc.getUniformLocation(P,n));
 const a=U('a'),sc=U('s'),d=U('d'),inv=U('inv'),meio=U('meio'),incl=U('incl'),desl=U('desl'),tela=U('tela'),prof=U('prof');
 // inverte a câmera para saber que trecho do chão aparece na tela
 const C=[[-1.1,-1.1],[1.1,-1.1],[1.1,1.1],[-1.1,1.1]].map(([nx,ny])=>{const X=(nx-desl[0])*tela[0]/(2*sc),qy=(1-(ny-desl[1]))*tela[1]/2-meio,Z=((qy-d)/(inv*sc))/incl[1],x=X*Math.cos(a)+Z*Math.sin(a),z=-X*Math.sin(a)+Z*Math.cos(a);return[lo0+x/k,la0+z/110570]});
 const W=Math.min(...C.map(c=>c[0])),E=Math.max(...C.map(c=>c[0])),S=Math.min(...C.map(c=>c[1])),N=Math.max(...C.map(c=>c[1]));
 let z=Math.max(8,Math.min(14,Math.round(Math.log2(156543*.928*sc))));while(z>8&&(txl(E,z)-txl(W,z)+1)*(tyl(S,z)-tyl(N,z)+1)>70)z--;
 GLc.useProgram(PG);for(const[n,v]of[['a',a],['s',sc],['d',d],['inv',inv],['meio',meio],['prof',prof]])GLc.uniform1f(GLc.getUniformLocation(PG,n),v);
 for(const[n,v]of[['incl',incl],['desl',desl],['tela',tela]])GLc.uniform2fv(GLc.getUniformLocation(PG,n),v);
 const atrAntes=[6,7].map(i=>[GLc.getVertexAttrib(i,GLc.VERTEX_ATTRIB_ARRAY_ENABLED),GLc.getVertexAttrib(i,GLc.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),GLc.getVertexAttrib(i,GLc.VERTEX_ATTRIB_ARRAY_SIZE),GLc.getVertexAttrib(i,GLc.VERTEX_ATTRIB_ARRAY_TYPE),GLc.getVertexAttrib(i,GLc.VERTEX_ATTRIB_ARRAY_NORMALIZED),GLc.getVertexAttrib(i,GLc.VERTEX_ATTRIB_ARRAY_STRIDE),GLc.getVertexAttribOffset(i,GLc.VERTEX_ATTRIB_ARRAY_POINTER)]);
 GLc.bindBuffer(GLc.ARRAY_BUFFER,BF);GLc.enableVertexAttribArray(6);GLc.enableVertexAttribArray(7);GLc.vertexAttribPointer(6,3,GLc.FLOAT,false,20,0);GLc.vertexAttribPointer(7,2,GLc.FLOAT,false,20,12);GLc.depthMask(false);GLc.disable(GLc.DEPTH_TEST);
 const pt=(lo,la,y=-25)=>[(lo-lo0)*k,y,(la-la0)*110570];
 // v84: peca ausente nunca vira retangulo preto — fundo esquematico sob os tiles
 // e camada intermediaria z-1 entre o fundo z-2 e o nivel atual
 GLc.uniform3f(GLc.getUniformLocation(PG,'fundo'),.07,.2,.26);
 GLc.uniform1f(GLc.getUniformLocation(PG,'sombra'),2);
 quad([pt(W,N,-26),pt(E,N,-26),pt(E,S,-26),pt(W,S,-26)],[[0,0],[1,0],[1,1],[0,1]]);
 GLc.uniform1f(GLc.getUniformLocation(PG,'sombra'),0);let ok=0,tot=0;
 for(const zz of[...new Set([Math.max(8,z-2),Math.max(8,z-1),z])]){for(let x=Math.floor(txl(W,zz));x<=Math.floor(txl(E,zz));x++)for(let y=Math.floor(tyl(N,zz));y<=Math.floor(tyl(S,zz));y++){const t=textura(zz,x,y);if(zz===z){tot++;if(t.ok)ok++}if(!t.ok)continue;GLc.bindTexture(GLc.TEXTURE_2D,t.t);
   /* v79: sobreposicao minima com UV recuado esconde a borda do JPEG */ const cx=(lox(x,zz)+lox(x+1,zz))/2,cy=(lay(y,zz)+lay(y+1,zz))/2,ex=(lo,la)=>pt(cx+(lo-cx)*1.004,cy+(la-cy)*1.004);quad([ex(lox(x,zz),lay(y,zz)),ex(lox(x+1,zz),lay(y,zz)),ex(lox(x+1,zz),lay(y+1,zz)),ex(lox(x,zz),lay(y+1,zz))],[[.002,.002],[.998,.002],[.998,.998],[.002,.998]])}}
 if(SAT[nome]){GLc.enable(GLc.BLEND);GLc.blendFunc(GLc.SRC_ALPHA,GLc.ONE_MINUS_SRC_ALPHA);GLc.uniform1f(GLc.getUniformLocation(PG,'sombra'),1);
  for(const[x,w,r]of SOMBRAS)quad([[x-r,-24,w-r],[x+r,-24,w-r],[x+r,-24,w+r],[x-r,-24,w+r]],[[0,0],[1,0],[1,1],[0,1]]);GLc.disable(GLc.BLEND)}
 GLc.depthMask(true);GLc.enable(GLc.DEPTH_TEST);
 [6,7].forEach((i,k)=>{const[lig,buf,tam,tipo,norm,passo,off]=atrAntes[k];if(buf){GLc.bindBuffer(GLc.ARRAY_BUFFER,buf);GLc.vertexAttribPointer(i,tam,tipo,norm,passo,off)}if(lig)GLc.enableVertexAttribArray(i);else GLc.disableVertexAttribArray(i)});
 GLc.useProgram(P);GLc.bindBuffer(GLc.ARRAY_BUFFER,B);
 // troca o desenho pela foto só quando a maior parte dos blocos chegou
 if(!SAT[nome]&&tot&&ok>tot*.8){SAT[nome]=[];chaveAtual=null;mostrar()}
 const cr=document.getElementById('credito');cr.hidden=!SAT[nome];cr.textContent='Base '+ANO+' · '+CREDITO()}
// mapas reais em 3D: mar, terra em relevo, canais, fundeios em placa, boias e navios (altura e navios fora de escala)
const D3=[['Mapa real – área VTS',-40.95,-21.83,520,900,1],['Mapa real – canais',-40.95,-21.83,300,450,0],['Mapa real – estruturas',-40.95,-21.83,0,0,0],['Complexo',-41,-21.838,200,240,0]];
for(const[nome,lo0,la0,H,boia,fundeios]of D3){const t=T.find(t=>t.n.startsWith(nome));if(!t)continue;const antigo=t.f;
 const m=(lo,la)=>[(lo-lo0)*k,(la-la0)*110570];
 const face3=(p,c)=>M.push({p,c,agua:1});
 const piso=(anel,y,c)=>{for(const q of triangular(anel.map(p=>m(...p))))face3(q.map(v=>[v[0],y,v[1]]),c)};
 const bloco=(anel,y0,y1,topo,lado)=>{anel.slice(1).forEach((p,i)=>{const a=m(...anel[i]),d=m(...p),luz=.55+.45*Math.abs((d[0]-a[0])/(Math.hypot(d[0]-a[0],d[1]-a[1])||1));
   face3([[a[0],y0,a[1]],[d[0],y0,d[1]],[d[0],y1,d[1]],[a[0],y1,a[1]]],lado.map(v=>v*luz|0))});piso(anel,y1,topo)};
 const faixa=(q,w,y,c)=>q.slice(1).forEach((p,i)=>{const a=m(...q[i]),d=m(...p),h=Math.hypot(d[0]-a[0],d[1]-a[1])||1,x=-(d[1]-a[1])/h*w,z=(d[0]-a[0])/h*w;face3([[a[0]+x,y,a[1]+z],[d[0]+x,y,d[1]+z],[d[0]-x,y,d[1]-z],[a[0]-x,y,a[1]-z]],c)});
 const barco=(lo,la,L,graus,cor)=>{const[x,z]=m(lo,la),g=graus*Math.PI/180,u=[Math.sin(g),Math.cos(g)],B=L*.2,h=L*.08;SOMBRAS.push([x+L*.08,z-L*.08,L*.55]);
  const P=[[-.5,-.5],[.25,-.5],[.5,0],[.25,.5],[-.5,.5]].map(([a,b])=>[x+u[0]*a*L+u[1]*b*B,z+u[1]*a*L-u[0]*b*B]);
  P.forEach((p,i)=>{const q=P[(i+1)%5];face([[p[0],0,p[1]],[q[0],0,q[1]],[q[0],h,q[1]],[p[0],h,p[1]]],cor)});face(P.map(p=>[p[0],h,p[1]]),[215,120,90]);
  box(x-u[0]*L*.33,h,z-u[1]*L*.33,B*.8,h*1.6,B*.8,[240,244,248])};
 t.f=a=>{const sat=SAT[nome];SOMBRAS.length=0;const bh=Math.min(boia||1e9,13/(EP||.02));if(sat)for(const q of sat)M.push(q);if(!sat)piso([[-41.3,-22.1],[-40.65,-22.1],[-40.65,-21.58],[-41.3,-21.58],[-41.3,-22.1]],-H-60,[10,42,70]);
  if(H&&!sat){bloco(D.terra,-H,0,[58,104,66],[120,104,74]);faixa(D.terra,H*.12,8,[176,218,180])}
  if(fundeios&&!sat)D.fund.forEach(([n,q])=>bloco(q,-H,-H*.55,[104,90,36],[150,126,46]));
  if(boia){const yc=sat?-8:-H*.9,w=sat?.4:1;if(!sat){faixa(t1,170,yc,[36,124,200]);faixa(t2,170,yc,[36,124,200]);faixa(interno,70,14,[36,124,200])}
   for(const[n,lo,la]of D.boias){if(nome==='Complexo'&&lo>-40.945)continue;const[x,z]=m(lo,la);SOMBRAS.push([x+bh*.3,z-bh*.3,bh*.7]);box(x,0,z,bh*.28,bh,bh*.28,+n.slice(3)%2?[255,80,70]:[60,230,120])}}
  if(fundeios)for(const i of[0,2,5,6,8]){const q=D.fund[i][1];barco(q.slice(0,4).reduce((v,p)=>v+p[0]/4,0),q.slice(0,4).reduce((v,p)=>v+p[1]/4,0),1100,60,[50,70,104])}
  if(nome==='Complexo'&&!sat){faixa([f(6),f(9),f(8),f(7)],70,30,[215,220,228]);faixa(pier,55,34,[255,184,77]);faixa([costa,pc],30,26,[255,241,201]);barco(pc[0]+.0012,pc[1],420,345,[50,70,104]);barco(f(8)[0]-.0022,f(8)[1],420,345,[60,64,80]);barco(t2[1][0],t2[1][1],460,240,[150,50,45])}
  if(nome.includes('área')){const o=[-40.98488,-21.79533];faixa([...Array(33)].map((_,i)=>[o[0]+400*Math.cos(i*Math.PI/16)/k,o[1]+400*Math.sin(i*Math.PI/16)/110570]),.8/(EP||.02),5,[150,255,170]);for(const p of far){const[x,z]=m(...p),h=5/(EP||.02);box(x,0,z,h,h,h,[255,200,50])}}
  if(sat&&boia){const tr=(q,c)=>q.slice(1).forEach((p,i)=>{const a=q[i];for(let j=0;j<8;j+=2){const L=u=>[a[0]+(p[0]-a[0])*u/8,a[1]+(p[1]-a[1])*u/8];faixa([L(j),L(j+1)],1.1/(EP||.02),3,c)}});tr(t1,[120,200,255]);tr(t2,[120,200,255]);tr(interno,[120,200,255])}
  if(nome.includes('estruturas'))box(...((p)=>[p[0],0,p[1]])(m(...costa)),1,1,1,[255,241,201]);
  if(nome.includes('estruturas')){const linha=(Q,w,y,c)=>{const q=[];Q.slice(1).forEach((p,i)=>{for(let j=0;j<=10;j++)q.push([Q[i][0]+(p[0]-Q[i][0])*j/10,Q[i][1]+(p[1]-Q[i][1])*j/10])});q.slice(1).forEach((p,i)=>{if(i%2)return;const a=m(...q[i]),d=m(...p),h=Math.hypot(d[0]-a[0],d[1]-a[1])||1,u=-(d[1]-a[1])/h*w,v=(d[0]-a[0])/h*w;face([[a[0]+u,y,a[1]+v],[d[0]+u,y,d[1]+v],[d[0]-u,y,d[1]-v],[a[0]-u,y,a[1]-v]],c)})};linha([f(6),f(9),f(8),f(7)],18,6,[205,210,218]);linha(pier,14,8,[255,184,77])}
  if(nome.includes('estruturas')&&!sat){faixa([f(6),f(9),f(8),f(7)],22,8,[200,206,214]);faixa(pier,14,10,[255,184,77]);faixa([costa,pc],9,6,[255,241,201]);barco(pc[0]+.0009,pc[1]-.0006,190,345,[50,70,104]);barco(f(8)[0]-.0016,f(8)[1],190,345,[60,64,80])}
  if(!sat)antigo(a);else if(nome.includes('estruturas'))for(const p of far){const[x,z]=m(...p),h=Math.min(60,14/(EP||.1));SOMBRAS.push([x,z,h]);box(x,0,z,h*.4,h,h*.4,[255,200,50])}
  else if(fundeios){D.areas.forEach(q=>faixa(q,2/(EP||.02),0,[80,230,240]));D.fund.forEach(([n,q])=>faixa(q,1.7/(EP||.02),2,[255,210,80]))} // v78: contorno com largura de tela legivel
  if(sat&&nome.includes('estruturas')){const o=[-40.98488,-21.79533];faixa([...Array(41)].map((_,i)=>[o[0]+400*Math.cos(i*Math.PI/20)/k,o[1]+400*Math.sin(i*Math.PI/20)/110570]),1.2/(EP||.1),0,[80,230,240])}}}
{const c=T.find(t=>t.n.startsWith('Complexo'));if(c&&c.nomes){const fora=/^(N |Acesso|Quebra-mar|Píer)/;c.nomes=c.nomes.filter(n=>!fora.test(n[0]));c.nomes.forEach(n=>{if(n[0].startsWith('Ponte'))n[0]='T1: píer e quebra-mar'})}}
for(const t of T)if(t.mapa&&t.nomes)t.nomes=t.nomes.filter(n=>!/^(Porto$|Ref\. do porto)/.test(n[0]));
{const xz=(lo,la)=>[(lo+40.95)*k,(la+21.83)*110570];
 const can=T.find(t=>t.n.startsWith('Mapa real – canais'));if(can)can.nomes=[['Canal T1 (norte)',...xz(-40.935,-21.803)],['Canal T2 (sul)',...xz(-40.99,-21.851)]];
 const est=T.find(t=>t.n.startsWith('Mapa real – estruturas'));if(est){est.nomes=est.nomes.filter(n=>/^\d$/.test(n[0]));est.nomes.push(['Píer de minério (esquemático)',...xz(-40.9848,-21.808)],['Quebra-mar (esquemático)',...xz(-40.9795,-21.801)])}
 for(const t of T)if(t.mapa&&t.nomes&&!t.n.includes('área'))for(const n of t.nomes)if(n[0]==='F11'||n[0]==='Fundeio 11')n[0]='F11 (interno)'}
let vb=null,atualPlana=null;const M2=$('mapa');
function enquadrar(tipo){const q=tipo=='r'?D.areas[0].concat(D.areas[1],[[-41.07,-21.8]]):far.concat([costa,[-41.03,-21.885],[-40.955,-21.83]]);
 let a=1e9,c=-1e9,d=1e9,e=-1e9;for(const p of q){a=Math.min(a,X(p[0]));c=Math.max(c,X(p[0]));d=Math.min(d,Y(p[1]));e=Math.max(e,Y(p[1]))}
 const u=Math.max((c-a)/(innerWidth-30),(e-d)/(innerHeight-190));vb={cx:(a+c)/2,cy:(d+e)/2,u}}
function pintar(){const w=innerWidth*vb.u,h=innerHeight*vb.u,x=vb.cx-w/2,y=vb.cy-h/2,postos=[];let s=base;
 for(const n of nomes){if(n.nivel&&vb.u>14)continue;const px=(n.x-x)/vb.u,py=(n.y-y)/vb.u,l=n.t.length*6.2,curto=vb.u>22&&n.t.startsWith('Fundeio'),t=curto?'F'+n.t.slice(8):n.t,lw=t.length*6.2;
  if(postos.some(p=>Math.abs(p[0]-px)<(p[2]+lw)/2&&Math.abs(p[1]-py)<14))continue;postos.push([px,py,lw]);
  s+=`<text x="${n.x}" y="${n.y}" text-anchor="middle" font-size="${11.5*vb.u}" fill="#fff" stroke="#04101c" stroke-width="${3*vb.u}" paint-order="stroke">${t}</text>`}
 M2.innerHTML=`<svg viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none">${s}</svg>`;M2.querySelectorAll('.pt').forEach(c=>c.setAttribute('r',Math.max(2.6,Math.min(6,60/vb.u))*vb.u));
 const passo=[10,15,20,30,50,75,100,150,200,300,500,750,1000,1500,2000,3000,5000,7500,10000,15000,20000].find(v=>v/vb.u>=55)||20000;$('escala').style.width=Math.min(150,passo/vb.u)+'px';$('escala').textContent=passo<1000?passo+' m':passo/1000+' km'}
const dedos=new Map();let dist=0;
M2.onpointerdown=e=>{dedos.set(e.pointerId,[e.clientX,e.clientY]);M2.setPointerCapture(e.pointerId);dist=0};
M2.onpointerup=M2.onpointercancel=e=>{dedos.delete(e.pointerId);dist=0};
M2.onpointermove=e=>{const p=dedos.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY];dedos.set(e.pointerId,n);
 if(dedos.size>1){const[a,c]=[...dedos.values()],d=Math.hypot(a[0]-c[0],a[1]-c[1]);if(dist)vb.u=Math.max(1.5,Math.min(120,vb.u*dist/d));dist=d}else{vb.cx-=(n[0]-p[0])*vb.u;vb.cy-=(n[1]-p[1])*vb.u}pintar()};
M2.onwheel=e=>{e.preventDefault();vb.u=Math.max(1.5,Math.min(120,vb.u*(e.deltaY>0?1.15:.87)));pintar()};
const NORTE=/^(T1 –|T-ORE|T-OIL)/;
function mostrar(){const t=T[atual],pl=t.plana;const d3=D3.find(d=>t.n.startsWith(d[0]));if(d3){}
 if(!d3)$('credito').hidden=true;M2.hidden=$('escala').hidden=!pl;if(pl){enquadrar(pl);pintar()}
 $('topo').firstChild.textContent=t.n.split(' (')[0];$('topo').lastChild.textContent=t.i||'';$('topo').hidden=!$('capa').hidden||!$('nav').hidden;$('bv').textContent=plano?'Holograma':'Sair do holograma';$('bv').disabled=false;$('bv').style.opacity=t.mapa?.45:1;
 // v90: no mapa o Holograma fica esmaecido, mas explicando o porquê (title/leitor de tela e aviso ao tocar)
 const dica=t.mapa?'O holograma funciona nas maquetes: abra ☰ Cenas e escolha um terminal':'Ver esta maquete na pirâmide holográfica';
 $('bv').title=dica;$('bv').setAttribute('aria-label',dica)}
const orig=carregar;carregar=i=>{orig(i);mostrar()};
// bússola: fixa no mapa; no T1 acompanha o giro (+x do modelo = norte, aproximado)
const rot0=rotulos;rotulos=(a,W,Lh)=>{rot0(a,W,Lh);const t=T[atual],ok=t.mapa||(plano&&NORTE.test(t.n));$('bussola').style.display=ok?'':'none';
 if(ok)$('bussola').querySelector('g').setAttribute('transform','rotate('+(t.plana?0:(t.mapa?Math.atan2(-Math.sin(a),Math.cos(a)*Math.sin(incl)):Math.atan2(Math.cos(a),Math.sin(a)*Math.sin(incl)))*180/Math.PI)+')')};
function abrir(i){if(!plano)$('modo').click();perto=false;zoom=1;px0=py0=0;carregar(i);if($('capa').hidden)history.replaceState(null,'','#'+encodeURIComponent(T[i].n.split(' (')[0]));const em=innerHeight>innerWidth;yaw=T[i].mapa?0:em?(T[i].n.startsWith('T-ORE')?-.8:T[i].n.startsWith('T1 ')?1.55:1.22):.6;incl=T[i].mapa?.8:.85;zoom=T[i].n.includes('estruturas')?.8:1;girar=false;tour=false}
window.abrir=abrir;const folha=$('folha');function fechar(){folha.hidden=true}
function item(txt,fn){const b=document.createElement('button');b.textContent=txt;b.onclick=()=>{fechar();fn()};folha.append(b)}
const tit=t=>{const h=document.createElement('h3');h.textContent=t;folha.append(h)};
$('bc').onclick=()=>{if(!folha.hidden)return fechar();folha.innerHTML='';folha.hidden=false;
 const grupo=(nome,filtro)=>{tit(nome);const peso=n=>n.includes('área')?0:n.startsWith('Complexo')?1:2;T.map((t,i)=>[t,i]).sort((a,b)=>peso(a[0].n)-peso(b[0].n)).forEach(([t,i])=>filtro(t.n)&&item(t.n.split(' (')[0],()=>abrir(i)))};
 item(girar?'Pausar giro da câmera':'Girar a câmera',()=>{girar=!girar});grupo('MAPA REAL EM 3D',n=>T.some(t=>t.n===n&&t.mapa&&!t.plana));grupo('T1 · TERMINAL NO MAR',n=>NORTE.test(n));grupo('T2 · TERMINAIS E BASES',n=>!NORTE.test(n)&&!T.some(t=>t.n===n&&t.mapa))};
$('bl').onclick=()=>{if(!folha.hidden)return fechar();folha.innerHTML='';folha.hidden=false;const t=T[atual];
 const cor=(c,x)=>{const d=document.createElement('div');d.innerHTML=`<span style="display:inline-block;width:14px;height:14px;background:${c};border-radius:3px;vertical-align:-2px;margin-right:8px"></span>${x}`;d.style.margin='6px 0';folha.append(d)};
 tit('LEGENDA');if(t.mapa){const n=t.n;
 const V=n.includes('estruturas')?[['#ffc832','Faroletes numerados (coordenadas publicadas)'],['#50e6f0','Bacia de evolução, 800 m'],['#d9dee3','Quebra-mar (esquemático)'],['#ffb84d','Píer de minério (esquemático)']]
 :[['#78c8ff','Canal atual (tracejado esquemático)'],['#ff5046','Boia encarnada'],['#3ce678','Boia verde']];
 if(n.includes('área'))V.push(['transparent;border:2px solid #ffd250;box-sizing:border-box','Fundeios F1 a F10 (contorno). F11 é interno, no canal do T2'],['#50e6f0','Limite portuário (área VTS, administrativo e esquemático)']);
 if(n.startsWith('Complexo'))V.push(['#d7dce4','Quebra-mar (esquemático)'],['#ffb84d','Píer de minério (esquemático)']);
 if(n.includes('área'))V.push(['#ffc832','Balizas (faroletes) do T1, numeradas em Estruturas do T1'],['transparent;border:2px solid #96ffaa;border-radius:50%;box-sizing:border-box','Bacia de evolução do T1, 800 m']);
 for(const v of V){if(/Canal/.test(v[1]))v[0]='transparent;border-top:3px dashed #78c8ff;height:0';if(/^Boia/.test(v[1]))v[0]+=';border-radius:50%;width:10px;height:10px';if(/Limite/.test(v[1]))v[0]='transparent;border:2px solid #50e6f0;box-sizing:border-box'}V.forEach(v=>cor(...v));const d=document.createElement('p');d.textContent=(n.startsWith('Complexo')||n.includes('Mapa real')?'F11 é um fundeio interno, dentro do canal do T2. A foto de fundo (2025, cerca de 10 m por pixel) é ilustrativa. ':'')+'Fontes: Procedimento VTS do Porto do Açu, Ferroport e limite municipal (base IBGE, via municipal-brazilian-geodata). Alturas e navios fora de escala.';folha.append(d)}else if(t.plana){[['#2f4a34','Terra (limite do município, simplificado)'],['#3aa0ff','Canais'],['#d9dee3','Quebra-mar (esquemático)'],['#ffb84d','Píer de minério (esquemático)'],['#fff1c9','Ponte (direção aproximada)'],['#f2c94c','Áreas de fundeio'],['#5fe0f0','Área de monitoramento (VTS)'],['#ff5a4d','Boia encarnada'],['#3ddc75','Boia verde'],['#ffe066','Farolete']].forEach(v=>cor(...v))}
 else{[['#b04a3c','Navios'],['#ffc328','Guindastes e torres'],['#bcd8ee','Galpões e edificações'],['#788c9e','Cais e píeres'],['#e68c3c','Carretéis e tubulações']].forEach(v=>cor(...v));
  $('fontes').click();const d=document.createElement('div');d.style.cssText='margin-top:12px;font-size:13px';d.innerHTML=$('info').innerHTML.split('<b>De fontes:')[0];$('info').hidden=true;folha.append(d)}
 const a=document.createElement('p');a.textContent='Formas em terra são ilustrativas.';folha.append(a);item('Fechar',()=>{})};
$('bv').onclick=()=>{fechar();window.semAviso&&window.semAviso();if(T[atual].mapa){window.aviso('O holograma funciona nas maquetes. Abra ☰ Cenas e escolha um terminal.');return}$('modo').click();girar=false;mostrar()};
let antesAp=-1;$('ba').onclick=()=>{fechar();antesAp=atual;$('ini').click()};
// v78: sair da apresentacao deixa a pessoa na cena do passo exibido (nao volta
// para a cena anterior a apresentacao); explorar da capa mantem a cena de origem
for(const id of['ini','prox','ant','sair','exp','denovo','livre'])$(id)&&$(id).addEventListener('click',()=>setTimeout(()=>{const ap=!$('nav').hidden;$('barra').hidden=ap;if(id=='exp'||id=='livre'){abrir(antesAp>=0?antesAp:T.findIndex(t=>t.n.startsWith('Mapa real – área')));antesAp=-1}if(id=='sair')antesAp=-1;mostrar()},0));
addEventListener('resize',mostrar);abrir(T.findIndex(t=>t.n.startsWith('Mapa real – área')));
})();
