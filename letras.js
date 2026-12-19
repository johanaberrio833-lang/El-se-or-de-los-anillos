// Escrituras de la Tierra Media: Tengwar (élfico cursivo), Cirth (runas enanas de Khazad-dûm) y letra uncial.
import {PLACES,PEOPLE} from './data.js';
const $=s=>document.querySelector(s),esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

// Trazos angulosos estilo Cirth (Enanos de Erebor y Khazad-dûm)
const F=['M7 0V-14','M7 0V-14M3-14H11','M7 0V-9a4 4 0 0 1 4-5','M7 0V-7L3-14M7-7L11-14','M7 0L4-5L10-9L6-14','M4 0V-12M10 0V-12','M7 0V-8a3 3 0 1 1 .01 0','M7 0V-14M7-7L12-11','M7 0V-9a4 4 0 0 0-4-5','M7 0V-6L3-13H11L7-6','M7 0V-7M3-4L11-13M11-4L3-13'];
const PAIRS=['pb','td','cg','fv','sz','mn','lr','kq','jh','ñy','xw'],MK={};
PAIRS.forEach((p,i)=>{MK[p[0]]=[F[i],0];MK[p[1]]=[F[i],1]});
const VO={a:[[5,-7]],e:[[5,7]],i:[[2.5,-7],[7.5,-7]],u:[[2.5,7],[7.5,7]]};

// Trazos curvos inspirados en Tengwar (Quenya / Sindarin)
const TW={
  p:'M3-12V6M3-4C11-10 13 0 3 2',b:'M3-12V6M3-4C11-10 13 0 3 2M3-8C11-14 13-4 3-2',
  t:'M3-12V2M3-4C10-10 12-2 3 0',d:'M3-12V2M3-4C10-10 12-2 3 0M6-8V0',
  c:'M10-12V6M10-4C2-10 0 0 10 2',g:'M10-12V6M10-4C2-10 0 0 10 2M10-8C2-14 0-4 10-2',
  f:'M3-12V8M3-4C11-10 13-2 3 2',v:'M3-12V8M3-4C11-10 13-2 3 2M3-7C11-12 13-4 3-1',
  s:'M3-8C12-12 12-2 3 2C12 6 12 10 3 10',z:'M3-8C12-12 12-2 3 2M6-4L11 4',
  m:'M2-6C5-11 8-11 8-6V2M8-6C11-11 14-11 14-6V2',n:'M3-6C7-12 12-12 12-6V2',
  l:'M3-10V2C3 7 11 7 12 1',r:'M3-6C8-12 12-6 10 2M3-6V2',
  k:'M10-12V6M10-4C3-10 2-2 10 1',q:'M10-12V8M10-4C3-10 2-2 10 1',
  j:'M4-10V6C4 10 11 10 12 5',h:'M3-12V2C3-4 11-4 11 2V6',
  'ñ':'M3-6C7-12 12-12 12-6V2M4-12C7-14 10-14 12-12',y:'M3-10V0C3 5 11 5 11-10M11 0C11 7 5 9 3 7',
  x:'M2-8L12 2M12-8L2 2',w:'M2-8V0C2 5 7 5 7-4C7 5 12 5 12-8'
};

const plain=s=>s.toLowerCase().replace(/ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0001/g,'ñ');

function word(w){
  let x=9,line='M5.5 0H9',g='';
  for(const c of plain(w)){
    if(MK[c]){const[p,d]=MK[c];g+=`<path transform="translate(${x} 0)${d?' scale(1 -1)':''}" d="${p}"/>`;line+='q3.5-2 7 0t7 0';x+=14}
    else if(VO[c]){g+=VO[c].map(q=>`<circle class="dr" cx="${x+q[0]}" cy="${q[1]}" r="1.9"/>`).join('');line+='q2.5-2 5 0t5 0';x+=10}
    else if(c=='o'){g+=`<circle cx="${x+5}" cy="0" r="4"/>`;line+='h1m8 0h1';x+=10}
    else if(/\d/.test(c)){const n=+c;g+=n?Array.from({length:n%5},(_,i)=>`<path d="M${x+2+i*2.6}-4V4"/>`).join('')+(n>4?`<path d="M${x+1}-8H${x+12}"/>`:''):`<path d="M${x+7}-5l5 5-5 5-5-5z"/>`;line+='h14';x+=14}
  }
  if(x==9)return'';
  return`<svg class="sg" viewBox="0 -19 ${x+5} 38" style="width:${((x+5)/38).toFixed(3)}em" aria-hidden="true"><circle cx="3" cy="0" r="2.5"/><path d="${line}h3"/>${g}</svg>`;
}

function wordTengwar(w){
  let x=4,g='';
  for(const c of plain(w)){
    if(TW[c]){g+=`<path transform="translate(${x} 0)" d="${TW[c]}"/>`;x+=15}
    else if(c=='a'){g+=`<path transform="translate(${x-4} -14)" d="M0 0L2.5-4L5 0M2.5-4V-5"/>`;x+=4}
    else if(c=='e'){g+=`<path transform="translate(${x-3} -14)" d="M0-4L4 0"/>`;x+=4}
    else if(c=='i'){g+=`<circle class="dr" cx="${x-1}" cy="-15" r="1.4"/>`;x+=4}
    else if(c=='o'){g+=`<path transform="translate(${x-3} -14)" d="M0 0C0-5 5-5 5-1"/>`;x+=4}
    else if(c=='u'){g+=`<path transform="translate(${x-3} -14)" d="M0-4C0 0 5 0 5-4"/>`;x+=4}
  }
  if(x==4)return'';
  return`<svg class="sg" viewBox="0 -21 ${x+4} 36" style="width:${((x+4)/36).toFixed(3)}em" aria-hidden="true">${g}</svg>`;
}

export const signos=t=>`<span class="sgs" role="img" aria-label="${esc(t)}, en runas Cirth">${t.split(/[\s-]+/).map(word).join('')}</span>`;
export const tengwar=t=>`<span class="sgs" role="img" aria-label="${esc(t)}, en escritura Tengwar">${t.split(/[\s-]+/).map(wordTengwar).join('')}</span>`;

let txt='No es oro todo lo que reluce',modo='tengwar',tinta=0,pts=0,tot=0;
const TIN=[['Pergamino de Gondor','#ecdcb4','#1b2a27'],['Piedra de Moria','#4a5357','#e6ebe6'],['Noche en Rivendel','#16233a','#f0cf7c'],['Sello del Anillo','#6f1f1b','#f3e2ba']];
const HIST=[
 ['Sarati','Dentro de la ficción, la escritura más antigua de la Tierra Media, atribuida al elfo Rúmil de Valinor.','HTM y El Silmarillion'],
 ['Tengwar','Creada por Fëanor. Sus letras combinan un trazo vertical (telco) y uno o dos arcos (lúva), guardando relación con el sonido. Las vocales (tehtar) suelen colocarse encima de las consonantes.','Apéndice E'],
 ['Cirth (Angerthas)','Signos angulosos pensados para grabarse en piedra o madera. Atribuidos a Daeron de Doriath y adoptados por los Enanos de Khazad-dûm y Erebor; aparecen en la tumba de Balin.','Apéndice E'],
 ['Quenya y Sindarin','Las dos grandes lenguas élficas creadas por Tolkien. El Quenya es el alto élfico (lengua de sabiduría) y el Sindarin es la lengua hablada por los elfos en la Tierra Media.','El Señor de los Anillos'],
 ['Runas de El Hobbit','Para el mapa de Thrór, Tolkien adaptó las runas anglosajonas históricas (futhorc) para escribir en inglés, distintas de las Cirth de Moria.','El Hobbit'],
 ['La Lengua Negra','Creada por Sauron para Mordor. Su inscripción más famosa está grabada en Tengwar cursiva en el Anillo Único.','La Comunidad del Anillo'],
];

export function viewLetras(b){
  b.innerHTML=`<h1>Escrituras de la Tierra Media</h1><p class="lead">Escribe una frase y obsérvala en escritura élfica <b>Tengwar</b> (Quenya/Sindarin), en runas enanas <b>Cirth</b> (Khazad-dûm) o en letra uncial.</p>
  <label for="lt">Tu texto</label><input id="lt" class="tx" maxlength="90" autocomplete="off"><div class="filt" id="lm"><button data-m="tengwar">Tengwar (élfico)</button><button data-m="signos">Runas Cirth (enano)</button><button data-m="uncial">Letra uncial</button><button data-m="ambas">Todas</button></div><div id="hoja" aria-live="polite"></div><div class="filt" id="li">${TIN.map((t,i)=>`<button data-i="${i}">${t[0]}</button>`).join('')}</div>
  <section class="lsec"><h2>Cómo se leen las runas Cirth</h2><p class="lead">Cada palabra se lee de izquierda a derecha sobre una línea continua, como los grabados en piedra de Khazad-dûm. Las consonantes emparejadas comparten trazo invertido; las vocales se marcan con puntos sobre o bajo la línea, salvo la «o», que es un anillo.</p><div class="lkey">${PAIRS.map(p=>`<div>${p.split('').map(c=>`<span>${signos(c)}<b>${c}</b></span>`).join('')}</div>`).join('')}${['ae','iu','o'].map(p=>`<div>${p.split('').map(c=>`<span>${signos(c)}<b>${c}</b></span>`).join('')}</div>`).join('')}</div></section>
  <section class="lsec"><h2>Descifra el nombre</h2><p class="lead">Es un lugar o un personaje de la Tierra Media. Usa la tabla de arriba.</p><div id="quiz"></div></section>
  <section class="lsec"><h2>Las lenguas y escrituras de Tolkien</h2><p class="lead">Guía en texto. Las tablas fonéticas originales están en el Apéndice E de El Señor de los Anillos.</p><div class="lhist">${HIST.map(h=>`<article><h3>${h[0]}</h3><p>${h[1]}</p><span class="src">${h[2]}</span></article>`).join('')}</div></section>`;
  const inp=$('#lt');inp.value=txt;
  const paint=()=>{
    const t=txt.trim()||'Escribe algo',[,bg,ink]=TIN[tinta],h=$('#hoja');
    h.style.background=bg;h.style.color=ink;
    h.innerHTML=
      (modo=='tengwar'||modo=='ambas'?`<div class="grande">${tengwar(t)}</div>`:'')+
      (modo=='signos'||modo=='ambas'?`<div class="grande">${signos(t)}</div>`:'')+
      (modo=='uncial'||modo=='ambas'?`<p class="unc">${esc(t)}</p>`:'');
    b.querySelectorAll('[data-m]').forEach(x=>{x.classList.toggle('on',x.dataset.m==modo);x.setAttribute('aria-pressed',x.dataset.m==modo)});
    b.querySelectorAll('[data-i]').forEach(x=>{x.classList.toggle('on',+x.dataset.i==tinta);x.setAttribute('aria-pressed',+x.dataset.i==tinta)});
  };
  inp.oninput=()=>{txt=inp.value;paint()};
  $('#lm').onclick=e=>{if(e.target.dataset.m){modo=e.target.dataset.m;paint()}};
  $('#li').onclick=e=>{if(e.target.dataset.i){tinta=+e.target.dataset.i;paint()}};
  const pool=[...PLACES,...PEOPLE].map(i=>i.n).filter(n=>n.length<15);
  const quiz=()=>{
    const o=[...pool].sort(()=>Math.random()-.5).slice(0,4),r=o[Math.random()*4|0],q=$('#quiz');
    let done=false;
    q.innerHTML=`<div class="grande qz">${signos(r).replace(/aria-label="[^"]*"/,'aria-label="Nombre por descifrar, en runas Cirth"')}</div><div class="filt">${o.map((n,i)=>`<button data-q="${i}">${n}</button>`).join('')}</div><p id="qr" aria-live="polite">${tot?`Aciertos: ${pts} de ${tot}.`:''}</p>`;
    q.onclick=e=>{
      if('next'in e.target.dataset)return quiz();
      const k=e.target.dataset.q;if(k===undefined||done)return;
      done=true;tot++;const ok=o[k]==r;if(ok)pts++;
      q.querySelectorAll('[data-q]').forEach((x,i)=>{x.classList.toggle('on',o[i]==r);x.disabled=true});
      $('#qr').innerHTML=`${ok?'Correcto.':'Era '+r+'.'} Aciertos: ${pts} de ${tot}. <button class="ib" data-next>Otro nombre</button>`;
    };
  };
  quiz();paint();
}
