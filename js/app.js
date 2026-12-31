{
const $=i=>document.getElementById(i),pad=n=>String(n).padStart(3,'0'),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const C={Normal:'#8d8371',Lucha:'#b5392b',Volador:'#5f86d6',Veneno:'#8e3fb0',Tierra:'#b9822f',Roca:'#8a7340',Bicho:'#7a9a12',Fantasma:'#5d4a94',Acero:'#5f8096',Fuego:'#e4572e',Agua:'#2476d2','Eléctrico':'#c99700',Planta:'#2f9145','Psíquico':'#dd3f7c',Hielo:'#2b9fae','Dragón':'#4a45c9',Siniestro:'#4b3f48',Hada:'#cf5fae'};
// Regiones del menú, en orden. Las que no tienen archivo en regiones/ salen como "Próximamente"
const MENU=[['kanto','Kanto'],['johto','Johto'],['hoenn','Hoenn'],['sinnoh','Sinnoh'],['unova','Unova'],['kalos','Kalos'],['alola','Alola'],['galar','Galar'],['paldea','Paldea']];
// La dirección dice dónde estás: sin nada es el menú, #galar abre Galar
const TODAS=window.REGIONES,enUrl=()=>TODAS.find(x=>x.id===location.hash.slice(1));
const R=enUrl()||TODAS[0];
const P=R.lista.map(([n,name,t,via,how,pre,loc])=>({n,name,t,via,how,pre,loc,c:C[t[0]],box:Math.ceil(n/30),r:Math.floor((n-1)%30/6)+1,k:(n-1)%6+1})),by=n=>P[n-1],TOT=P.length,NB=Math.ceil(TOT/30);
// Gema: el símbolo es el tipo, el tamaño y las capas son la etapa, y el corte sale del número
const poly=(k,r,a,s=1)=>Array.from({length:k*2},(_,i)=>{const q=a+i*Math.PI/k,m=i%2?r*s:r;return(50+m*Math.cos(q)).toFixed(1)+','+(50+m*Math.sin(q)).toFixed(1)}).join(' ');
const IC={Normal:'<circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-width="4"/>',
Lucha:'<path d="M5 11h14v5q0 5-7 5t-7-5zM5 5h3v5H5zM9 4h3v6H9zM13 4h3v6h-3zM17 5h2.500v5H17z"/>',
Volador:'<path d="M2 17Q7 4 22 4q-1 5-6 6 3 0 3 1-2 4-7 4 2 0 2 1-4 4-12 1z"/>',
Veneno:'<path d="M9 2h6v2h-1v5l6 10q1 3-2 3H6q-3 0-2-3l6-10V4H9z"/>',
Tierra:'<path d="M1 20L8 8l4 6 3-4 8 10z"/>',
Roca:'<path d="M7 4l8-1 6 7-2 9-11 2-6-8z"/><path d="M7 4l4 8 8 7M11 12l10-2" stroke="#0004" stroke-width="1.500" fill="none"/>',
Bicho:'<ellipse cx="12" cy="14" rx="5" ry="7"/><path d="M9 7L6 2M15 7l3-5M7 12H2M17 12h5M8 17l-5 3M16 17l5 3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
Fantasma:'<path d="M17 3a9.500 9.500 0 100 18A11 11 0 0117 3z"/><circle cx="18" cy="12" r="2"/>',
Acero:'<path d="M7 3h10l5 9-5 9H7l-5-9zM12 8a4 4 0 100 8 4 4 0 000-8z" fill-rule="evenodd"/>',
Fuego:'<path d="M13 1q1 5 5 9 4 6-1 11-5 3-10 0-5-5-1-11 1 2 3 3-1-7 4-12z"/>',
Agua:'<path d="M12 1q8 10 8 14a8 8 0 01-16 0q0-4 8-14z"/>',
Planta:'<path d="M21 3Q5 2 4 13q0 3 1 5l-3 4 2 1 3-4q3 1 6 0 9-3 8-16z"/>',
'Eléctrico':'<path d="M14 1L4 14h6l-2 9 12-14h-7z"/>',
'Psíquico':'<path d="M1 12q11-14 22 0-11 14-22 0zM12 8a4 4 0 100 8 4 4 0 000-8z" fill-rule="evenodd"/>',
Hielo:'<path d="M12 1v22M2.500 6.500l19 11M21.500 6.500l-19 11M9 3l3 3 3-3M9 21l3-3 3 3" stroke="#fff" stroke-width="2.500" stroke-linecap="round" fill="none"/>',
'Dragón':'<path d="M4 2q5 7 4 20Q1 14 4 2zM11 1q5 8 3 21-6-9-3-21zM18 3q5 8 1 18-5-8-1-18z"/>',
Siniestro:'<path d="M2 7q5 3 10 2 5 1 10-2 0 11-6 11-3 0-4-4-1 4-4 4-6 0-6-11z"/>',
Hada:'<path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>'};
const rank=n=>R.legendarios.includes(n)?'leg':R.raros.some(([a,b])=>n>=a&&n<=b)?'rar':'';
const stage=p=>p.pre?1+stage(by(p.pre)):1;
const gema=(p,x='')=>{const n=p.n,g=stage(p),k=5+n%4,a=(n*37%60)/57,R=[0,37,42,47][g]+(rank(n)==='leg'?6:0),c2=C[p.t[1]]||p.c,i=(t,x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})" fill="#fff">${IC[t]}</g>`;
return `<svg class="tk" ${x} viewBox="0 0 100 100" aria-hidden="true"><polygon points="${poly(k,Math.min(R,49),a,[1,.96,.86,.78][g])}" fill="${c2}"/>${g>1?`<polygon points="${poly(k,R-4,a+Math.PI/k,.9)}" fill="#fff" fill-opacity=".45"/>`:''}<polygon points="${poly(k,R-7,a+(g>1?Math.PI/k:0),.97)}" fill="${p.c}"/>${p.t[1]?i(p.t[0],25,24,1.25)+i(p.t[1],52,51,1):i(p.t[0],27,27,1.9)}</svg>`};
// Imagen de cada uno: sale de la API. La gema queda mientras carga, sin internet o si algo falla
const API='https://pokeapi.co/api/v2/pokemon/{id}',KS='catch:sprites';
let urls={};try{urls=JSON.parse(localStorage.getItem(KS))||{}}catch{}
async function traerImagen(id){
  if(!Number.isInteger(id)||id<1)throw new TypeError('El ID debe ser un número entero positivo');
  if(urls[id])return urls[id];
  const r=await fetch(API.replace('{id}',id));
  if(!r.ok)throw new Error(`La API respondió ${r.status} para el ID ${id}`);
  const url=(await r.json())?.sprites?.front_default;
  if(!url)throw new Error(`El ID ${id} no tiene imagen`);
  urls[id]=url;try{localStorage.setItem(KS,JSON.stringify(urls))}catch{}
  return url;
}
// La API apunta a GitHub, que corta las descargas seguidas (429). jsDelivr sirve los mismos archivos sin ese límite
const cdn=u=>u.replace('https://raw.githubusercontent.com/PokeAPI/sprites/master/','https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/');
// Pixel art animado para la ficha. Parte el normal y se cambia cuando el animado termina de bajar; si no existe o no hay internet, queda el normal
const GIF='https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/versions/generation-v/black-white/animated/{id}.gif';
function animar(p){
  const id=idApi(p);if(!id||calm)return;
  const g=new Image();
  g.onload=()=>{
    const d=$('dlg'),t=d.querySelector('.dh .tk');if(!d.open||+d.dataset.n!==p.n||!t)return;
    const i=document.createElement('img');i.className='tk vivo';i.alt='';i.draggable=false;i.dataset.p=p.n;
    // cada animado viene recortado distinto: el margen mantiene el tamaño real entre ellos
    i.style.padding=Math.max(0,(128-Math.max(g.naturalWidth,g.naturalHeight)*4/3)/2)+'px';
    i.src=g.src;t.replaceWith(i);
  };
  g.src=GIF.replace('{id}',id);
}
const idApi=p=>R.api?.[p.n-1];
const img=(p,url)=>`<img class="tk" src="${cdn(url)}" alt="" data-p="${p.n}" draggable="false">`;
const tk=p=>{const id=idApi(p);return !id?gema(p):urls[id]?img(p,urls[id]):gema(p,`data-pide="${p.n}"`)};
// Pide de a 6 y solo lo que sigue en pantalla
const cola=new Set();let activos=0;
const gemas=n=>document.querySelectorAll(`svg[data-pide="${n}"]`);
function pedir(){
  for(const n of cola){
    if(activos>=6)return;
    cola.delete(n);
    if(!gemas(n).length)continue;
    activos++;
    traerImagen(idApi(by(n))).then(url=>gemas(n).forEach(g=>g.outerHTML=img(by(n),url)))
      .catch(e=>{console.warn(e.message);gemas(n).forEach(g=>g.removeAttribute('data-pide'))})
      .finally(()=>{activos--;pedir()});
  }
}
new MutationObserver(()=>{document.querySelectorAll('svg[data-pide]').forEach(g=>cola.add(+g.dataset.pide));pedir()}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('error',e=>{const i=e.target;if(i.matches?.('img.tk'))i.outerHTML=gema(by(+i.dataset.p))},true);
const star='<svg class="st" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7 7 .6-5.300 4.800L18.400 22 12 18l-6.400 4 1.700-7.600L2 9.600 9 9z"/></svg>';
const KEY='catch:'+R.id;let ls={};try{ls=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let h={...ls.h},w={...ls.w},box=Math.min(ls.box||1,NB),tab='cajas',lim=40,sug=0,tt;
const say=t=>$('sync').textContent=t;
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify({h,w,box}));say('')}catch{say('Este navegador no deja guardar el avance. Copia tu código en Avance antes de cerrar.')}};
const has=n=>!!h[n],cnt=a=>a.filter(p=>has(p.n)).length;
// Código de respaldo: región + un bit por número (tengo) + un bit por número (objetivos)
const pack=o=>{const u=new Uint8Array(Math.ceil(TOT/8));P.forEach(p=>{if(o[p.n])u[p.n-1>>3]|=1<<(p.n-1&7)});return btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unpack=t=>{const b=atob(t.replace(/-/g,'+').replace(/_/g,'/')),o={};if(b.length!==Math.ceil(TOT/8))throw 0;P.forEach(p=>{if(b.charCodeAt(p.n-1>>3)&1<<(p.n-1&7))o[p.n]=true});return o};
const code=()=>`${R.id}.${pack(h)}.${pack(w)}`;
function load(t){const[id,a,b]=t.trim().split('.');if(id!==R.id||!a||!b)throw 0;const nh=unpack(a),nw=unpack(b),old=[h,w];h=nh;w=nw;keep();render();toast(`Cargado: tienes ${cnt(P)} de ${TOT}`,()=>{[h,w]=old;keep();render()})}
// Foto del avance para que Deshacer deje todo igual, también los objetivos
const foto=()=>{const a={...h},b={...w};return()=>{h=a;w=b;keep();render()}};
let varios=false;
function modo(v){varios=v;boxes()}
function cajaEntera(){const b=P.filter(p=>p.box===box),v=cnt(b)<b.length,volver=foto();b.forEach(p=>{h[p.n]=v;if(v)w[p.n]=false});keep();render();v?boom(`Caja ${box} completa`,volver):toast(`Quitaste la caja ${box}`,volver)}
function mark(n,v,quiet){const p=by(n),b=P.filter(x=>x.box===p.box),was=cnt(b)===b.length,volver=foto();h[n]=v;if(v)w[n]=false;keep();render();
 const after=()=>{if(!quiet){toast(v?`${p.name} va en la caja ${p.box}, fila ${p.r}, columna ${p.k}`:`Quitaste ${p.name}`,volver)}if(v&&!was&&cnt(b)===b.length)boom(`Caja ${p.box} completa`,volver)
 if(v)document.querySelectorAll(`.s[data-n="${n}"]`).forEach(el=>el.classList.add('pop'))};
 if(v&&!quiet)caught(p).then(after);else after()}
// Captura: seis cristales giran, se cierran sobre la gema y estallan. Tocar la salta
function caught(p){const d=$('fx');if(matchMedia('(prefers-reduced-motion:reduce)').matches||d.open)return Promise.resolve();
 const lg=rank(p.n)==='leg',c1=lg?'#ffd23f':p.c,c2=lg?'#fff3b8':C[p.t[1]]||'#ffffff',N=lg?36:22;d.style.setProperty('--c',lg?'#b87a00':p.c);
 d.innerHTML=`<svg viewBox="-300 -300 600 600" aria-hidden="true"><g class="rays">${Array.from({length:12},(_,i)=>`<path d="M0 0L-56 -900H56z" fill="${c2}" transform="rotate(${i*30})"/>`).join('')}</g><circle class="rg1" r="110"/><circle class="rg2" r="110"/>${Array.from({length:N},(_,i)=>`<g transform="rotate(${i*360/N+i%3*5})"><path class="sp" style="--d:${-150-i*53%130}px" d="M0-9L5 0 0 9-5 0z" fill="${i%2?'#fff':c1}"/></g>`).join('')}<g class="gm"><g transform="translate(-55 -55) scale(1.1)">${urls[idApi(p)]?`<image href="${cdn(urls[idApi(p)])}" x="-15" y="-15" width="130" height="130"/>`:gema(p,'width="100" height="100"')}</g></g><g class="orb">${Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60})"><g class="sh"><path d="M0-52L24-8 0 26-24-8z" fill="${c1}"/><path d="M0-52L24-8 0 26z" fill="${c2}" fill-opacity=".55"/><path d="M0-52L24-8 0 26-24-8z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g></g>`).join('')}</g><circle class="fl1" r="190"/></svg><div class="tx"><strong>${lg?'¡Legendario!':'¡Atrapado!'}</strong><b>${pad(p.n)} ${p.name}</b><span>Llevas ${cnt(P)} de ${TOT}</span></div>`;
 d.showModal();return new Promise(ok=>{const t=setTimeout(()=>d.close(),lg?3600:2800);d.onpointerdown=()=>d.close();d.onclose=()=>{clearTimeout(t);d.innerHTML='';ok()}})}
function wish(n){w[n]=!w[n];keep();render()}
function toast(t,undo){clearTimeout(tt);const e=$('toast');e.textContent=t;if(undo){const b=document.createElement('button');b.textContent='Deshacer';b.onclick=()=>{e.hidden=true;undo()};e.append(b)}($('pd').open?$('pd'):document.body).append(e);e.hidden=false;tt=setTimeout(()=>e.hidden=true,5000)}
function boom(t,undo){toast(t,undo);const c=Object.values(C);$('boom').innerHTML=Array.from({length:50},(_,i)=>`<i style="left:${Math.random()*100}%;background:${c[i%18]};animation-delay:${Math.random()*.5}s"></i>`).join('');setTimeout(()=>$('boom').innerHTML='',2600)}
const row=p=>`<button class="row" data-n="${p.n}">${tk(p)}<div><b>${pad(p.n)} ${p.name}</b><small>${p.how}</small></div><em>${has(p.n)?'Lo tengo':'Caja '+p.box}</em></button>`;
const bar=(l,a,t,c,x='')=>`<button class="pl" ${x} style="--c:${c||'var(--rojo)'}"><span>${l}</span><b>${a}</b><i><b style="width:${t}%"></b></i></button>`;
const cells=(b,min=0,lab=p=>pad(p.n))=>b.map(p=>`<button class="s ${has(p.n)?'on':''} ${rank(p.n)}" data-n="${p.n}" style="--c:${p.c}" aria-label="${pad(p.n)} ${p.name}, ${has(p.n)?'lo tengo':'me falta'}">${tk(p)}<span>${lab(p)}</span><u>${p.name}</u>${w[p.n]?star:''}</button>`).join('')+'<div class="s no"></div>'.repeat(Math.max(0,min-b.length));
function boxes(){const b=P.filter(p=>p.box===box);$('bn').textContent='Caja '+box;$('bi').textContent=`${pad(b[0].n)} a ${pad(b.at(-1).n)}, tienes ${cnt(b)} de ${b.length}`;
 $('grid').innerHTML=cells(b,30);
 $('qm').textContent=varios?'Listo':'Marcar varios';$('qm').className=varios?'a':'';$('qm').setAttribute('aria-pressed',varios);$('qb').classList.toggle('uno',!varios);
 $('qa').hidden=!varios;$('qa').textContent=cnt(b)===b.length?'Quitar toda la caja':'Marcar toda la caja';
 $('qh').textContent=varios?'Toca los que ya tienes. Vuelve a tocar para quitar. Puedes deslizar a otra caja.':'Desliza hacia los lados para cambiar de caja. Toca un espacio para ver su ficha. Mantenlo presionado para marcarlo al tiro.';
 $('pick').innerHTML=Array.from({length:NB},(_,i)=>{const q=P.filter(p=>p.box===i+1);return `<button data-b="${i+1}" class="${i+1===box?'a':''} ${cnt(q)===q.length?'f':''}" aria-label="Caja ${i+1}">${i+1}</button>`}).join('')}
const K={campo:'#4f9a3a',lago:'#2476d2',bosque:'#1f7a5c',mina:'#7a5f4c',ciudad:'#d8483a',nieve:'#3d9db0',arena:'#c07f1f',roca:'#8a6a9e',costa:'#1f8aa8'};
// El mapa se dibuja en 360 de ancho; las posiciones vienen en píxeles de la imagen
const EM=360/R.mapa.ancho,HM=R.mapa.alto*EM,ZM=R.mapa.zonas||[];
const M=R.mapa.lugares.map(([l,x,y,k,z=-1])=>({l:l.replace('|',' '),t:l.split('|'),x:x*EM,y:y*EM,k,z}));
const at=l=>P.filter(p=>p.loc.includes(l)||R.regalos[l]?.includes(p.n)),FULL=[0,0,360,HM];let zona=-1,here='',onlyNo=false,fr=0;
const vista=()=>zona<0?[...FULL]:ZM[zona].recorte.map(v=>v*EM);
let vb=vista();
// Marca con cuántos faltan: el anillo es el avance
function marca(x,y,t,a,color,attr,r=15){
  const k=cnt(a),f=a.length-k,c=2*Math.PI*r,lb=t.map((q,i)=>`<text y="${r+15+i*14}">${q}</text>`).join('');
  return `<g class="n" tabindex="0" role="button" ${attr} aria-label="${t.join(' ')}, te faltan ${f} de ${a.length}" transform="translate(${x} ${y}) scale(${vista()[2]/360})"><rect x="-24" y="${-r-6}" width="48" height="${r*2+22}" fill="transparent"/><circle r="${r+2}" fill="#fff"/><circle r="${r}" fill="${color}"/><circle class="rg" r="${r}" fill="none" stroke="#fff" stroke-width="4"/><circle r="${r}" fill="none" stroke="#1d1d20" stroke-width="4" stroke-dasharray="${c*k/(a.length||1)} ${c}" transform="rotate(-90)"/><text class="c" y="5">${f||'✓'}</text>${lb}</g>`;
}
function map(){
  const lugares=M.filter(m=>m.z===zona).map(m=>{
    const a=at(m.l);if(a.length)return marca(m.x,m.y,m.t,a,K[m.k],`data-l="${m.l}"`);
    return `<g transform="translate(${m.x} ${m.y}) scale(${vista()[2]/360})"><rect x="-7" y="-7" width="14" height="14" rx="4" fill="#fff" stroke="${K[m.k]}" stroke-width="4"/>${m.t.map((q,i)=>`<text y="${22+i*14}">${q}</text>`).join('')}</g>`});
  const zonas=zona>=0?[]:ZM.map((z,i)=>marca(z.x*EM,z.y*EM,z.nombre.split('|'),P.filter(p=>M.some(m=>m.z===i&&at(m.l).includes(p))),'#d32f2f',`data-z="${i}"`,20));
  $('map').innerHTML=`<image href="${R.mapa.imagen}" width="360" height="${HM}" preserveAspectRatio="none"/>${lugares.join('')}${zonas.join('')}`;
  const v=vista();$('map').style.aspectRatio=`${v[2]} / ${v[3]}`;$('map').setAttribute('viewBox',vb.join(' '));
  $('mz').hidden=zona<0;$('mh').textContent=zona<0?'Mapa de '+R.nombre:ZM[zona].nombre.replace('|',' ');
  $('mi').textContent=zona<0?'El número es cuántos te faltan ahí. Toca un lugar para verlo, o un Área Silvestre para acercarte.':'Ubicación aproximada. Toca un lugar para ver qué hay.';
}
async function verZona(i){
  const de=zona;zona=i;$('map').querySelectorAll('g').forEach(g=>g.remove());
  $('map').style.aspectRatio=`${vista()[2]} / ${vista()[3]}`;
  if(i>=0)scrollTo(0,0);else $('map').scrollIntoView({block:'start'});
  if(i<0&&de>=0){const c=$('map').getBoundingClientRect();scrollTo(0,scrollY+c.top+c.height*ZM[de].y/R.mapa.alto-innerHeight/2)}
  await fly(vista());map();
}
function fly(to){cancelAnimationFrame(fr);const from=[...vb],t0=performance.now();return new Promise(ok=>{const st=t=>{const q=calm?1:Math.min(1,Math.max(0,(t-t0)/520)),e=1-(1-q)**3;vb=from.map((v,i)=>v+(to[i]-v)*e);$('map').setAttribute('viewBox',vb.join(' '));if(q<1)fr=requestAnimationFrame(st);else ok()};fr=requestAnimationFrame(st)})}
async function zoom(l){const m=M.find(x=>x.l===l);if(!m)return;if(m.z!==zona)await verZona(m.z);const g=[...document.querySelectorAll('#map .n')].find(x=>x.dataset.l===l);g?.scrollIntoView({block:'center'});
 // el recorte conserva la proporción y mantiene el lugar a la altura en que se tocó
 const[bx,by0,bw,bh]=vista(),q=.4;await fly([m.x-(m.x-bx)*q,m.y-(m.y-by0)*q,bw*q,bh*q]);here=l;onlyNo=false;place(true);if(!$('pd').open)$('pd').showModal();$('pd').scrollTop=0}
const SC={campo:'<path d="M0 88Q90 50 200 84T400 70V130H0z" fill="#8cc152"/><path d="M0 108Q130 78 260 104T400 98V130H0z" fill="#4f9a3a"/><path d="M60 108v-14M66 108l5-12M54 108l-5-10M300 112v-14M306 112l5-12" stroke="#2c6b25" stroke-width="4" stroke-linecap="round"/>',
lago:'<path d="M0 78L70 40l60 30 70-42 90 46 60-26 50 30V130H0z" fill="#7f9fd0"/><path d="M0 78H400V130H0z" fill="#2476d2"/><path d="M40 94h70M160 106h90M290 92h60M80 118h50" stroke="#a8d2ff" stroke-width="4" stroke-linecap="round"/>',
bosque:'<path d="M0 100H400V130H0z" fill="#14523e"/>'+[20,75,120,180,235,290,345,385].map((x,i)=>`<path d="M${x} ${20+i%3*14}l30 ${84-i%3*14}h-60z" fill="${i%2?'#1f7a5c':'#2c9b74'}"/>`).join(''),
mina:'<path d="M0 0H400V130H0z" fill="#4a382e"/><path d="M110 130Q110 30 200 30t90 100z" fill="#1f1613"/><path d="M40 90l14-26 14 26-14 16zM330 70l12-22 12 22-12 14z" fill="#f2b600"/><path d="M160 130l26-60M240 130l-26-60M168 112h64M178 92h44" stroke="#a58168" stroke-width="5"/>',
ciudad:'<path d="M0 112H400V130H0z" fill="#7b4a56"/>'+[[20,60],[80,34],[130,74],[185,20],[240,56],[300,40],[350,70]].map(([x,y],i)=>`<path d="M${x} ${y}h42V112h-42z" fill="${i%2?'#d8483a':'#a83a45'}"/><path d="M${x+10} ${y+14}h8v10h-8zM${x+25} ${y+14}h8v10h-8z" fill="#ffd98a"/>`).join(''),
nieve:'<path d="M-20 130L90 24l90 106zM120 130L240 10l130 120zM290 130l80-76 60 76z" fill="#5fa9bb"/><path d="M90 24l30 35-18-6-14 12-16-12-10 1zM240 10l38 35-22-4-16 14-18-14-17 5z" fill="#fff"/><path d="M0 110Q200 90 400 112V130H0z" fill="#fff"/>',
arena:'<path d="M0 90Q80 50 190 86T400 66V130H0z" fill="#e8b45c"/><path d="M0 112Q120 84 240 108T400 100V130H0z" fill="#c07f1f"/><path d="M300 100V60M300 84h-16V68M300 78h16V62" stroke="#3f7d3a" stroke-width="8" stroke-linecap="round" fill="none"/>',
roca:'<path d="M0 104H400V130H0z" fill="#6d5480"/><path d="M40 104l18-62 34-8 20 70zM170 104l10-84 40-6 24 90zM290 104l14-46 36 2 16 44z" fill="#8a6a9e"/><path d="M92 34l20 70H86zM220 14l24 90h-32zM340 60l16 44h-22z" fill="#5a4470"/>',
costa:'<path d="M0 70H400V130H0z" fill="#1f8aa8"/><path d="M0 104Q120 84 220 108T400 112V130H0z" fill="#f0d08c"/><path d="M60 84h60M180 90h80M300 82h70" stroke="#b5e6f2" stroke-width="4" stroke-linecap="round"/>'};
function place(first){const m=M.find(x=>x.l===here),a=at(here),k=cnt(a),v=onlyNo?a.filter(p=>!has(p.n)):a,d=$('pd'),tst=$('toast');if(tst.parentNode===d)document.body.append(tst);
 d.innerHTML=`<div class="ph"><svg class="sc ${first?'in':''}" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0H400V130H0z" fill="#ffe08a"/><circle cx="330" cy="34" r="20" fill="#fff6d8"/>${SC[m.k]}</svg></div><div class="pb"><h2>${here}</h2><p class="hint" style="margin-top:4px">Tienes ${k} de ${a.length}${k===a.length?'. ¡Lugar completo!':`, te faltan ${a.length-k}`}</p><div class="two"><button id="pf" class="${onlyNo?'a':''}" aria-pressed="${onlyNo}">Solo los que faltan</button><button id="px">Volver al mapa</button></div><div class="gr" id="pg">${cells(v,0,p=>best(p.n,here)||pad(p.n))}</div>${v.length?'':'<p class="hint">Ya los tienes todos aquí.</p>'}<p class="hint">El % es su mejor probabilidad aquí. "Fijo" está paseando a la vista. Toca uno para ver la parte exacta, el nivel y el clima. No incluye los que solo salen en incursiones.</p></div>`;
 if(!tst.hidden)d.append(tst);$('pf').onclick=()=>{onlyNo=!onlyNo;place()};$('px').onclick=()=>d.close();touch($('pg'),false)}
function list(){const q=norm($('q').value.trim()),e=$('fe').value,v=$('fv').value,t=$('ft').value,l=$('fl').value;
 const r=P.filter(p=>(!q||(/^\d+$/.test(q)?p.n===+q||pad(p.n).startsWith(q):norm(p.name).includes(q)))&&(!e||(e==='ob'?w[p.n]:has(p.n)===(e==='si')))&&(!v||p.via===v)&&(!t||p.t.includes(t))&&(!l||p.loc.includes(l)));
 $('nres').textContent=r.length?`${r.length} ${r.length===1?'resultado':'resultados'}`:'Nada con esos filtros. Prueba con el estado en Todos.';$('list').innerHTML=r.slice(0,lim).map(row).join('');$('more').hidden=r.length<=lim}
function pickSug(){const m=P.filter(p=>!has(p.n)&&p.loc.length&&p.n!==sug);sug=m.length?m[Math.random()*m.length|0].n:0}
function plan(){if(!sug||has(sug))pickSug();const p=sug&&by(sug);
 $('hero').innerHTML=p?`${tk(p)}<div><small>Busca este hoy</small><strong>${pad(p.n)} ${p.name}</strong><small>${p.how}</small></div>`:'<strong>No te queda nada por atrapar en el mapa.</strong>';if(p)$('hero').dataset.n=p.n;else delete $('hero').dataset.n;$('roll').hidden=!p;
 const o=P.filter(p=>w[p.n]&&!has(p.n));$('obj').innerHTML=o.map(row).join('')||'<p class="hint">Marca un objetivo desde su ficha y lo verás aquí.</p>';
 const m={};P.forEach(p=>{if(!has(p.n))p.loc.forEach(l=>m[l]=(m[l]||0)+1)});const s=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,10);
 $('places').innerHTML=s.map(([l,n])=>bar(l,n,n/s[0][1]*100,'',`data-l="${l}"`)).join('');
 $('evo').innerHTML=P.filter(p=>!has(p.n)&&p.pre&&has(p.pre)).map(row).join('')||'<p class="hint">Nada por ahora.</p>'}
function stats(){$('types').innerHTML=Object.keys(C).map(t=>{const a=P.filter(p=>p.t.includes(t)),k=cnt(a);return bar(t,`${k} de ${a.length}`,k/a.length*100,C[t],`data-t="${t}"`)}).join('');
 const m={};P.forEach(p=>{if(!has(p.n))m[p.via]=(m[p.via]||0)+1});const s=Object.entries(m).sort((a,b)=>b[1]-a[1]);$('vias').innerHTML=s.map(([v,n])=>bar(v,n,n/s[0][1]*100,'',`data-v="${v}"`)).join('')}
function render(){const c=cnt(P);$('cnt').textContent=c;$('sub').textContent=`${R.nombre}, ${R.juego}. `+(c===TOT?'Colección completa':`Te faltan ${TOT-c}`);
 $('bars').innerHTML=Array.from({length:NB},(_,i)=>{const q=P.filter(p=>p.box===i+1);return `<i><b style="width:${cnt(q)/q.length*100}%"></b></i>`}).join('');
 if($('pd').open)place();({cajas:boxes,mapa:map,lista:list,plan,tipos:tipos.render,avance:stats})[tab]();if($('dlg').open)card(+$('dlg').dataset.n)}
// Dónde aparece: el % es dentro de cada forma de aparecer y, si cambia, según el clima
const FORMAS=['Visible en el pasto','Escondido en el pasto alto (!)','Fijo, paseando a la vista','Visible en el agua','Fijo, nadando','Volando','Remolino de tierra','Pescando en burbujas','Sacudiendo un árbol de bayas','Encuentro único','Regalo','Cambio con un personaje'];
const CLIMAS=['Despejado','Nublado','Lluvia','Tormenta','Sol intenso','Nieve','Ventisca','Tormenta de arena','Niebla'];
const top=v=>Array.isArray(v)?Math.max(...v):v,days=v=>Array.isArray(v)?v.filter(Boolean).length:9;
const rate=v=>{if(!Array.isArray(v))return `<b>${v}%</b>`;const g={};v.forEach((x,i)=>{if(x)(g[x]??=[]).push(i)});return Object.entries(g).sort((a,b)=>b[0]-a[0]).map(([x,a])=>`<b>${x}%</b> ${a.length>=7?'con cualquier clima menos '+CLIMAS.filter((_,i)=>!a.includes(i)).join(' y ').toLowerCase():a.map(i=>CLIMAS[i]).join(', ')}`).join('<br>')};
const spot=([l,a,m,lo,hi,v],en)=>`<li class="${l===en?'en':''}"><strong>${l}${a?`<span>, ${a}</span>`:''}</strong><small>${FORMAS[m]}, nivel ${lo}${hi>lo?` a ${hi}`:''}</small>${m>8?'':`<i><b style="width:${top(v)}%"></b></i><p>${m===2||m===4?(days(v)===9?'Siempre está':'Aparece con '+v.map((x,i)=>x?CLIMAS[i].toLowerCase():0).filter(Boolean).join(', ')+(top(v)<100?` (${top(v)}%)`:'')):rate(v)}</p>`}</li>`;
function where(n,en){const d=[...(R.donde?.[n]||[])].sort((a,b)=>(b[0]===en)-(a[0]===en)||top(b[5])-top(a[5])||days(b[5])-days(a[5])),z=R.nidos?.[n]||[];if(!d.length&&!z.length)return '';
 const more=(a,f,k)=>a.slice(0,k).map(f).join('')+(a.length>k?`<li class="mm"><details><summary>Ver ${a.length-k} más</summary><ul class="wh">${a.slice(k).map(f).join('')}</ul></details></li>`:'');
 return `${d.length?`<h4>Dónde encontrarlo</h4><ul class="wh">${more(d,x=>spot(x,en),4)}</ul>`:''}${z.length?`<h4>En incursiones</h4><ul class="wh">${more(z,([l,a,b,p,q])=>`<li class="${l===en?'en':''}"><strong>${l}</strong><small>${a===b?a:`${a} a ${b}`} ${b===1?'estrella':'estrellas'}, ${['nido común','nido raro (luz morada)','nido común o raro'][q]}</small><p>Hasta <b>${p}%</b></p></li>`,2)}</ul>`:''}`}
const best=(n,l)=>{const a=(R.donde?.[n]||[]).filter(x=>x[0]===l&&x[2]<9);if(!a.length)return '';return a.some(x=>x[2]===2||x[2]===4)?'Fijo':Math.max(...a.map(x=>top(x[5])))+'%'};
function card(n){const p=by(n),d=$('dlg'),first=!d.open||+d.dataset.n!==n;d.dataset.n=n;let r=p;while(r.pre)r=by(r.pre);const f=[r];for(let i=0;i<f.length;i++)P.forEach(x=>{if(x.pre===f[i].n)f.push(x)});
 d.innerHTML=`<div class="dh" style="--c:${p.c}">${tk(p)}<div><b>${pad(n)}</b><h2>${p.name}</h2>${p.t.map(t=>`<span class="ty" style="background:${C[t]}">${t}</span>`).join('')}${rank(n)?`<span class="rk ${rank(n)}">${rank(n)==='leg'?'Legendario':'Raro'}</span>`:''}</div></div><div class="db"><p><b>Su lugar:</b> caja ${p.box}, fila ${p.r}, columna ${p.k}</p>${p.via==='Atrapar'&&R.donde?.[n]&&p.loc.length?(p.how.includes('. O: ')?`<p><b>También:</b> ${p.how.split('. O: ')[1]}</p>`:''):`<p><b>${p.via}:</b> ${p.how}</p>`}${f.length>1?`<div class="fam">${f.map(x=>`<button data-go="${x.n}" class="${x.n===n?'me':''} ${has(x.n)?'':'off'}">${tk(x)}${x.name}</button>`).join('')}</div>`:''}<button class="more" id="dm" style="margin:0 0 8px">${has(n)?'Quitar de mis cajas':'¡Lo atrapé!'}</button><div class="two"><button id="dw">${w[n]?'Quitar objetivo':'Marcar objetivo'}</button><button id="dx">Cerrar</button></div><button id="dt">Ver a qué es débil</button>${where(n,$('pd').open?here:'')}</div>`;if(first)d.scrollTop=0;
 $('dm').onclick=()=>{d.close();mark(n,!has(n))};$('dw').onclick=()=>wish(n);$('dx').onclick=()=>d.close();$('dt').onclick=()=>{d.close();if($('pd').open)$('pd').close();tipos.abrir(n);go('tipos');tipos.ver()};if(!d.open)d.showModal();animar(p)}
const tipos=crearTipos({$,C,IC,P,tk,pad,norm,card});
const go=t=>{tab=t;varios=false;for(const x of['cajas','mapa','lista','plan','tipos','avance'])$('v-'+x).hidden=x!==t;document.querySelectorAll('#tabs button').forEach(b=>{b.classList.toggle('a',b.dataset.t===t);b.setAttribute('aria-current',b.dataset.t===t)});render();scrollTo(0,0)};
const filt=(id,v)=>{for(const i of['q','fv','ft','fl'])$(i).value='';$('fe').value='no';$(id).value=v;lim=40;go('lista')};
const ic={mapa:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',cajas:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',lista:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',plan:'<path d="M12 21s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',tipos:'<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM12 12l8-4.500M12 12v9M12 12L4 7.500"/>',avance:'<path d="M5 20v-7M12 20V4M19 20v-11"/>'};
$('tabs').innerHTML=[['cajas','Cajas'],['mapa','Mapa'],['lista','Buscar'],['plan','Qué busco'],['tipos','Tipos'],['avance','Avance']].map(([t,l])=>`<button data-t="${t}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">${ic[t]}</svg>${l}</button>`).join('');
const opt=(id,a)=>$(id).insertAdjacentHTML('beforeend',a.map(x=>`<option>${x}</option>`).join(''));
opt('fv',[...new Set(P.map(p=>p.via))].sort());opt('ft',Object.keys(C).sort((a,b)=>a.localeCompare(b)));opt('fl',[...new Set(P.flatMap(p=>p.loc))].sort((a,b)=>a.localeCompare(b,'es',{numeric:true})));
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tr=$('tr'),inB=k=>P.filter(p=>p.box===k),wrap=k=>(k+NB-1)%NB+1;let sliding=false,gd=0;
const ghost=(d,k)=>{if(gd===d)return;tr.querySelector('.gh')?.remove();gd=d;if(!d)return;const g=document.createElement('div');g.className='gr gh';g.inert=true;g.style.left=d>0?'calc(100% + 14px)':'calc(-100% - 14px)';g.innerHTML=cells(inB(k),30);tr.append(g)};
async function slide(d,k,from=0){if(sliding||k===box&&d)return;sliding=true;const W=tr.offsetWidth+14;if(d)ghost(d,k);
 if(!calm)try{await tr.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${-d*W}px)`}],{duration:d&&!from?340:240,easing:'cubic-bezier(.2,.8,.3,1)',fill:'none'}).finished}catch{}
 tr.style.transform='';gd=0;tr.querySelector('.gh')?.remove();if(d){box=k;keep()}boxes();sliding=false}
const mv=d=>slide(d,wrap(box+d));$('prev').onclick=()=>mv(-1);$('next').onclick=()=>mv(1);
$('pick').onclick=e=>{const b=e.target.closest('button');if(b)slide(Math.sign(+b.dataset.b-box),+b.dataset.b)};
// Tocar abre la ficha, mantener marca; en Cajas además se arrastra con el dedo
function touch(G,swipe){let hold,held=false,x0=0,y0=0,dx=0,drag=false,down=false;
 G.onpointerdown=e=>{if(sliding)return;held=drag=false;down=true;dx=0;x0=e.clientX;y0=e.clientY;clearTimeout(hold);const c=e.target.closest('.s[data-n]');if(c&&!(swipe&&varios))hold=setTimeout(()=>{held=true;down=false;const n=+c.dataset.n;mark(n,!has(n))},480)};
 G.onpointermove=e=>{if(!down)return;const X=e.clientX-x0,Y=e.clientY-y0;if(Math.hypot(X,Y)>10)clearTimeout(hold);if(!swipe)return;if(!drag&&Math.abs(X)>10&&Math.abs(X)>Math.abs(Y)*1.2){drag=true;try{G.setPointerCapture(e.pointerId)}catch{}}if(drag){dx=X;const d=dx<0?1:-1;ghost(d,wrap(box+d));tr.style.transform=`translateX(${dx}px)`}};
 const end=c=>{clearTimeout(hold);if(down&&drag){held=true;const d=dx<0?1:-1;setTimeout(()=>held=false,60);if(!c&&Math.abs(dx)>55)slide(d,wrap(box+d),dx);else slide(0,box,dx)}down=drag=false};
 G.onpointerup=()=>end(false);G.onpointercancel=()=>end(true);G.oncontextmenu=e=>e.preventDefault();
 G.onclick=e=>{if(held){held=false;return}const c=e.target.closest('.s[data-n]');if(!c)return;const n=+c.dataset.n;if(swipe&&varios){mark(n,!has(n),true);$('grid').querySelector(`[data-n="${n}"]`)?.focus({preventScroll:true})}else card(n)}}
touch($('gw'),true);$('qm').onclick=()=>modo(!varios);$('qa').onclick=()=>{if(!sliding)cajaEntera()};
$('map').onclick=e=>{const g=e.target.closest('.n');if(g)g.dataset.z?verZona(+g.dataset.z):zoom(g.dataset.l)};$('mz').onclick=()=>verZona(-1);$('map').onkeydown=e=>{const g=e.target.closest('.n');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dataset.z?verZona(+g.dataset.z):zoom(g.dataset.l)}};
$('pd').onclose=()=>{document.body.append($('toast'));fly(vista())};$('pd').onclick=e=>{if(e.target===$('pd'))$('pd').close()};
for(const i of['list','obj','evo'])$(i).onclick=e=>{const r=e.target.closest('.row');if(r)card(+r.dataset.n)};
$('hero').onclick=()=>{if($('hero').dataset.n)card(+$('hero').dataset.n)};$('roll').onclick=()=>{pickSug();plan()};
$('places').onclick=e=>{const b=e.target.closest('.pl');if(b){go('mapa');zoom(b.dataset.l)}};$('types').onclick=e=>{const b=e.target.closest('.pl');if(b)filt('ft',b.dataset.t)};$('vias').onclick=e=>{const b=e.target.closest('.pl');if(b)filt('fv',b.dataset.v)};
for(const i of['q','fe','fv','ft','fl'])$(i).oninput=()=>{lim=40;list()};$('more').onclick=()=>{lim+=60;list()};
$('dlg').onclick=e=>{const b=e.target.closest('[data-go]');if(b)card(+b.dataset.go);else if(e.target===$('dlg'))$('dlg').close()};
$('tot').textContent='de '+TOT;$('bars').style.gridTemplateColumns=`repeat(${NB},1fr)`;
// Menú de regiones: favoritas primero, luego las listas y después las que vienen
const KF='catch:favoritas';let favs=[];try{favs=JSON.parse(localStorage.getItem(KF))||[]}catch{}if(!Array.isArray(favs))favs=[];
const llevas=x=>{if(x===R)return cnt(P);try{return Object.values(JSON.parse(localStorage.getItem('catch:'+x.id))?.h||{}).filter(Boolean).length}catch{return 0}};
function menu(){
  const todas=[...MENU,...TODAS.filter(x=>!MENU.some(([id])=>id===x.id)).map(x=>[x.id,x.nombre])].map(([id,nombre])=>({id,nombre,x:TODAS.find(r=>r.id===id),fav:favs.includes(id)}));
  todas.sort((a,b)=>b.fav-a.fav||!!b.x-!!a.x);
  $('regs').innerHTML=todas.map(({id,nombre,x,fav})=>`<li data-id="${id}" class="${x?'':'pronto'}"><button class="fav" aria-pressed="${fav}" aria-label="${nombre}, favorita"><svg viewBox="0 0 24 24" fill="${fav?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.500l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.700l-6.100 3.400 1.400-6.800L2.200 9.600l6.900-.8z"/></svg></button>${x?`<a href="#${id}"><b>${nombre}</b><span>${llevas(x)} de ${x.lista.length}</span></a>`:`<div><b>${nombre}</b><span>Próximamente</span></div>`}</li>`).join('');
}
$('regs').onclick=e=>{
  const b=e.target.closest('.fav');if(!b)return;
  const id=b.parentNode.dataset.id,antes={};
  for(const l of $('regs').children)antes[l.dataset.id]=l.offsetTop;
  favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];try{localStorage.setItem(KF,JSON.stringify(favs))}catch{}
  menu();
  for(const l of $('regs').children){
    const d=antes[l.dataset.id]-l.offsetTop;
    if(d&&!calm)l.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.3,1)'});
    if(l.dataset.id===id)l.querySelector('.fav').focus({preventScroll:true});
  }
};
let desdeMenu=false;
function ruta(){
  const x=enUrl();if(x&&x!==R)return location.reload();
  for(const d of['fx','dlg','pd'])if($(d).open)$(d).close();
  $('toast').hidden=true;document.body.classList.toggle('en-menu',!x);$('inicio').hidden=!!x;
  for(const i of['region','nav'])$(i).hidden=!x;
  if(x)go('cajas');else{desdeMenu=true;menu()}
  scrollTo(0,0);
}
$('volver').onclick=()=>{if(desdeMenu)history.back();else{history.replaceState(null,'',location.pathname);ruta()}};
addEventListener('hashchange',ruta);ruta();
$('copy').onclick=async()=>{const c=code();$('cod').value=c;try{await navigator.clipboard.writeText(c);toast('Código copiado. Guárdalo en tus notas.')}catch{$('cod').select();toast('Copia el código del recuadro')}};
$('paste').onclick=()=>{try{load($('cod').value);$('cod').value=''}catch{toast(`Ese código no sirve para ${R.nombre}. Pégalo completo.`)}};
try{navigator.storage?.persist?.()}catch{}
// Instalación
const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone,ios=/iPhone|iPad|iPod/.test(navigator.userAgent);let ask=null;
const ins=()=>{let no=false;try{no=localStorage.getItem('catch:noinst')}catch{}$('ins').hidden=app||!!no||!(ios||ask);$('insgo').hidden=!ask;$('instx').textContent=ask?'Queda como app en tu inicio y funciona sin internet.':'En Safari toca Compartir y luego Agregar a inicio. Tu avance se guarda en la app, así que instálala antes de empezar a marcar.'};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;ins()});addEventListener('appinstalled',()=>{ask=null;$('ins').hidden=true});
$('insgo').onclick=async()=>{const e=ask;ask=null;await e?.prompt();ins()};$('insno').onclick=()=>{try{localStorage.setItem('catch:noinst','1')}catch{}$('ins').hidden=true};ins();
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
