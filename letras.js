// Escrituras de la Tierra Media: letra uncial élfica y runas de estilo Cirth (Enanos de Khazad-dûm).
import {PLACES,PEOPLE} from './data.js';
const $=s=>document.querySelector(s),esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const F=['M7 0V-14','M7 0V-14M3-14H11','M7 0V-9a4 4 0 0 1 4-5','M7 0V-7L3-14M7-7L11-14','M7 0L4-5L10-9L6-14','M4 0V-12M10 0V-12','M7 0V-8a3 3 0 1 1 .01 0','M7 0V-14M7-7L12-11','M7 0V-9a4 4 0 0 0-4-5','M7 0V-6L3-13H11L7-6','M7 0V-7M3-4L11-13M11-4L3-13'];
const PAIRS=['pb','td','cg','fv','sz','mn','lr','kq','jh','ñy','xw'],MK={};PAIRS.forEach((p,i)=>{MK[p[0]]=[F[i],0];MK[p[1]]=[F[i],1]});
const VO={a:[[5,-7]],e:[[5,7]],i:[[2.5,-7],[7.5,-7]],u:[[2.5,7],[7.5,7]]};
const plain=s=>s.toLowerCase().replace(/ñ/g,'\u0001').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\u0001/g,'ñ');
function word(w){let x=9,line='M5.500 0H9',g='';for(const c of plain(w)){
    if(MK[c]){const[p,d]=MK[c];g+=`<path transform="translate(${x} 0)${d?' scale(1 -1)':''}" d="${p}"/>`;line+='q3.500-2 7 0t7 0';x+=14}
    else if(VO[c]){g+=VO[c].map(q=>`<circle class="dr" cx="${x+q[0]}" cy="${q[1]}" r="1.900"/>`).join('');line+='q2.500-2 5 0t5 0';x+=10}
    else if(c=='o'){g+=`<circle cx="${x+5}" cy="0" r="4"/>`;line+='h1m8 0h1';x+=10}
    else if(/\d/.test(c)){const n=+c;g+=n?Array.from({length:n%5},(_,i)=>`<path d="M${x+2+i*2.600}-4V4"/>`).join('')+(n>4?`<path d="M${x+1}-8H${x+12}"/>`:''):`<path d="M${x+7}-5l5 5-5 5-5-5z"/>`;line+='h14';x+=14}}
  if(x==9)return'';return`<svg class="sg" viewBox="0 -19 ${x+5} 38" style="width:${((x+5)/38).toFixed(3)}em" aria-hidden="true"><circle cx="3" cy="0" r="2.500"/><path d="${line}h3"/>${g}</svg>`}
export const signos=t=>`<span class="sgs" role="img" aria-label="${esc(t)}, en runas de la Tierra Media">${t.split(/[\s-]+/).map(word).join('')}</span>`;
let txt='No es oro todo lo que reluce',modo='uncial',tinta=0,pts=0,tot=0;
const TIN=[['Pergamino de Gondor','#ecdcb4','#1b2a27'],['Piedra de Moria','#4a5357','#e6ebe6'],['Noche en Rivendel','#16233a','#f0cf7c'],['Sello del Anillo','#6f1f1b','#f3e2ba']];
const HIST=[
 ['Sarati','Dentro de la ficción, la escritura más antigua, atribuida al elfo Rúmil de Valinor.','HTM y El Silmarillion'],
 ['Tengwar','La atribuida a Fëanor. Sus letras combinan un trazo vertical y uno o dos arcos, y esa forma guarda relación con el sonido. En muchos usos las vocales son signos colocados encima de las consonantes.','Apéndice E'],
 ['Cirth','Signos angulosos, pensados para grabarse en madera o piedra. La tradición los atribuye a Daeron, de Doriath, y los Enanos los adoptaron. Aparecen en la tumba de Balin.','Apéndice E'],
 ['Runas de El Hobbit','No son un invento suyo: adaptó las runas anglosajonas históricas para escribir en inglés. Por eso no coinciden con los Cirth.','El Hobbit'],
 ['Su propia caligrafía','Tolkien aprendió caligrafía de su madre y practicó letras de tradición medieval. La uncial de esta página pertenece a esa misma familia histórica, pero no reproduce su mano.','Contexto biográfico'],
 ['El rótulo de las películas','El logotipo del cine es un diseño aparte, hecho para la adaptación. No es una letra creada por Tolkien.','Adaptación'],
];
export function viewLetras(b){
  b.innerHTML=`<h1>Escrituras de la Tierra Media</h1><p class="lead">Escribe una frase y obsérvala en letra uncial de tradición medieval o en runas inspiradas en los trazos de la Tierra Media.</p>
  <label for="lt">Tu texto</label><input id="lt" class="tx" maxlength="90" autocomplete="off"><div class="filt" id="lm"><button data-m="uncial">Letra uncial</button><button data-m="signos">Runas (estilo Cirth)</button><button data-m="ambas">Las dos</button></div><div id="hoja" aria-live="polite"></div><div class="filt" id="li">${TIN.map((t,i)=>`<button data-i="${i}">${t[0]}</button>`).join('')}</div>
  <section class="lsec"><h2>Cómo se leen estas runas</h2><p class="lead">Cada palabra se lee de izquierda a derecha sobre una línea continua, como los grabados en piedra de Khazad-dûm. Las consonantes emparejadas comparten trazo invertido; las vocales se marcan con puntos sobre o bajo la línea, salvo la «o», que es un anillo.</p><div class="lkey">${PAIRS.map(p=>`<div>${p.split('').map(c=>`<span>${signos(c)}<b>${c}</b></span>`).join('')}</div>`).join('')}${['ae','iu','o'].map(p=>`<div>${p.split('').map(c=>`<span>${signos(c)}<b>${c}</b></span>`).join('')}</div>`).join('')}</div></section>
  <section class="lsec"><h2>Descifra el nombre</h2><p class="lead">Es un lugar o un personaje de la Tierra Media. Usa la tabla de arriba.</p><div id="quiz"></div></section>
  <section class="lsec"><h2>Las escrituras de Tolkien</h2><p class="lead">Guía en texto. Sus alfabetos oficiales no se reproducen aquí; las tablas originales están en el Apéndice E de El Señor de los Anillos.</p><div class="lhist">${HIST.map(h=>`<article><h3>${h[0]}</h3><p>${h[1]}</p><span class="src">${h[2]}</span></article>`).join('')}</div></section>`;
  const inp=$('#lt');inp.value=txt;
  const paint=()=>{const t=txt.trim()||'Escribe algo',[,bg,ink]=TIN[tinta],h=$('#hoja');h.style.background=bg;h.style.color=ink;h.innerHTML=(modo!='signos'?`<p class="unc">${esc(t)}</p>`:'')+(modo!='uncial'?`<div class="grande">${signos(t)}</div>`:'');b.querySelectorAll('[data-m]').forEach(x=>{x.classList.toggle('on',x.dataset.m==modo);x.setAttribute('aria-pressed',x.dataset.m==modo)});b.querySelectorAll('[data-i]').forEach(x=>{x.classList.toggle('on',+x.dataset.i==tinta);x.setAttribute('aria-pressed',+x.dataset.i==tinta)})};
  inp.oninput=()=>{txt=inp.value;paint()};$('#lm').onclick=e=>{if(e.target.dataset.m){modo=e.target.dataset.m;paint()}};$('#li').onclick=e=>{if(e.target.dataset.i){tinta=+e.target.dataset.i;paint()}};
  const pool=[...PLACES,...PEOPLE].map(i=>i.n).filter(n=>n.length<15);
  const quiz=()=>{const o=[...pool].sort(()=>Math.random()-.5).slice(0,4),r=o[Math.random()*4|0],q=$('#quiz');let done=false;q.innerHTML=`<div class="grande qz">${signos(r).replace(/aria-label="[^"]*"/,'aria-label="Nombre por descifrar, en runas"')}</div><div class="filt">${o.map((n,i)=>`<button data-q="${i}">${n}</button>`).join('')}</div><p id="qr" aria-live="polite">${tot?`Aciertos: ${pts} de ${tot}.`:''}</p>`;
    q.onclick=e=>{if('next'in e.target.dataset)return quiz();const k=e.target.dataset.q;if(k===undefined||done)return;done=true;tot++;const ok=o[k]==r;if(ok)pts++;q.querySelectorAll('[data-q]').forEach((x,i)=>{x.classList.toggle('on',o[i]==r);x.disabled=true});$('#qr').innerHTML=`${ok?'Correcto.':'Era '+r+'.'} Aciertos: ${pts} de ${tot}. <button class="ib" data-next>Otro nombre</button>`}};
  quiz();paint()}
