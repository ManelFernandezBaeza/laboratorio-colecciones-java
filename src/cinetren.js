/* ArrayList vs LinkedList: el cine y el tren (ES / CA) */
const CT={
es:{ops:['Buscar al 5º: get(4)','Colar a alguien delante: add(0, x)','Se va el primero: remove(0)','Llega uno al final: add(x)'],
 at:'ArrayList = butacas de cine numeradas',as:'Cada uno tiene su número de asiento fijo',
 lt:'LinkedList = tren de vagones',ls:'Cada vagón solo sabe cuál va detrás',
 paso:'paso',pasos:'pasos',inicio:'inicio',
 hint:'Pulsa una situación. Fíjate en cuánta gente (o cuántos vagones) tiene que moverse en cada caso.',
 g1:'En el cine, la acomodadora va directa a la butaca 4: sabe dónde está sin mirar las demás.',
 g2:'En el tren, el revisor no sabe dónde está el 5º vagón: tiene que entrar por el primero e ir pasando de uno en uno.',
 g3:'Gana ArrayList: 1 paso frente a 5. Para leer por posición, las butacas numeradas son imbatibles.',
 gb:'Con 1.000 elementos, para leer el último: ArrayList 1 paso · LinkedList 1.000 pasos.',
 a1:'Llega Xavi y quiere la butaca 0. En el cine, todos tienen que levantarse y correrse un asiento, empezando por el último.',
 a2:'En el tren, Xavi solo engancha un vagón nuevo delante del primero y se mueve el cartel de «inicio». Nadie más se mueve.',
 a3:n=>'Gana LinkedList: 2 pasos (enganchar y mover «inicio») frente a '+n+'. Cuanta más gente en la fila, peor para el cine.',
 ab:'Con 1.000 elementos: ArrayList 1.001 pasos · LinkedList 2 pasos.',
 r1:'Ana se va del cine. Como la butaca 0 no puede quedar vacía, todos los demás se corren un asiento hacia ella.',
 r2:'En el tren, se desengancha el primer vagón y el cartel de «inicio» pasa al siguiente. Los demás vagones ni se enteran.',
 r3:n=>'Gana LinkedList: 1 paso frente a '+n+'. Por eso las colas (Queue), donde siempre sale el primero, usan LinkedList.',
 rb:'Con 1.000 elementos: ArrayList 1.000 pasos · LinkedList 1 paso.',
 e1:'Llega Xavi al final: en el cine se sienta en la primera butaca libre (la 6) y en el tren se engancha un vagón al final.',
 e2:'Empate: 1 paso cada uno, nadie más se mueve. Como añadir al final y leer por posición es lo más habitual, ArrayList es la opción por defecto.',
 eb:'Con 1.000 elementos: ArrayList 1 paso · LinkedList 1 paso.',
 sum:'<b>Resumen:</b> usa <b>ArrayList</b> casi siempre (añadir al final y leer por posición). Usa <b>LinkedList</b> cuando se añade o se quita mucho por el principio, como en una cola.'},
ca:{ops:['Buscar el 5è: get(4)','Colar algú davant: add(0, x)','Se’n va el primer: remove(0)','N’arriba un al final: add(x)'],
 at:'ArrayList = butaques de cinema numerades',as:'Cadascú té el seu número de seient fix',
 lt:'LinkedList = tren de vagons',ls:'Cada vagó només sap quin va darrere',
 paso:'pas',pasos:'passos',inicio:'inici',
 hint:'Prem una situació. Fixa’t en quanta gent (o quants vagons) s’ha de moure en cada cas.',
 g1:'Al cinema, l’acomodadora va directa a la butaca 4: sap on és sense mirar les altres.',
 g2:'Al tren, el revisor no sap on és el 5è vagó: ha d’entrar pel primer i anar passant d’un en un.',
 g3:'Guanya ArrayList: 1 pas contra 5. Per llegir per posició, les butaques numerades són imbatibles.',
 gb:'Amb 1.000 elements, per llegir l’últim: ArrayList 1 pas · LinkedList 1.000 passos.',
 a1:'Arriba en Xavi i vol la butaca 0. Al cinema, tothom s’ha d’aixecar i córrer-se un seient, començant per l’últim.',
 a2:'Al tren, en Xavi només enganxa un vagó nou davant del primer i es mou el cartell d’«inici». Ningú més no es mou.',
 a3:n=>'Guanya LinkedList: 2 passos (enganxar i moure «inici») contra '+n+'. Com més gent a la fila, pitjor per al cinema.',
 ab:'Amb 1.000 elements: ArrayList 1.001 passos · LinkedList 2 passos.',
 r1:'L’Ana se’n va del cinema. Com que la butaca 0 no pot quedar buida, tots els altres es corren un seient cap a ella.',
 r2:'Al tren, es desenganxa el primer vagó i el cartell d’«inici» passa al següent. Els altres vagons ni se n’assabenten.',
 r3:n=>'Guanya LinkedList: 1 pas contra '+n+'. Per això les cues (Queue), on sempre surt el primer, fan servir LinkedList.',
 rb:'Amb 1.000 elements: ArrayList 1.000 passos · LinkedList 1 pas.',
 e1:'Arriba en Xavi al final: al cinema s’asseu a la primera butaca lliure (la 6) i al tren s’enganxa un vagó al final.',
 e2:'Empat: 1 pas cadascun, ningú més no es mou. Com que afegir al final i llegir per posició és el més habitual, ArrayList és l’opció per defecte.',
 eb:'Amb 1.000 elements: ArrayList 1 pas · LinkedList 1 pas.',
 sum:'<b>Resum:</b> fes servir <b>ArrayList</b> gairebé sempre (afegir al final i llegir per posició). Fes servir <b>LinkedList</b> quan s’afegeix o es treu molt pel principi, com en una cua.'}};
function cineTren(P){
 const L=CT[LANG==='ca'?'ca':'es'],gen=vzGen,alive=()=>gen===vzGen;
 P.innerHTML=`<div class="ct" data-notr><div class="ctops" id="ctOps">${['get','addFirst','rem0','addEnd'].map((o,i)=>`<button data-op="${o}" aria-pressed="false">${L.ops[i]}</button>`).join('')}</div>
 <div class="ctlane"><div class="ctlh"><div><div class="ctt">${L.at}</div><div class="cts">${L.as}</div></div><div class="ctm"><span id="ctA">0 ${L.pasos}</span><div class="ctbar"><i id="ctBA"></i></div></div></div><div class="ctst" id="ctCine"></div></div>
 <div class="ctlane"><div class="ctlh"><div><div class="ctt">${L.lt}</div><div class="cts">${L.ls}</div></div><div class="ctm"><span id="ctL">0 ${L.pasos}</span><div class="ctbar"><i id="ctBL"></i></div></div></div><div class="ctst" id="ctTren"></div></div>
 <div class="ctv" id="ctV">${L.hint}</div><div class="ctbig" id="ctBig"></div><div class="ctsum">${L.sum}</div></div>`;
 const NAMES=['Ana','Bea','Carla','Dani','Eva','Fran'],COLS=['#AFA9EC','#5DCAA5','#F0997B','#ED93B1','#85B7EB','#97C459','#FAC775'];
 const W=66,OFF=78,TOFF=78,g=i=>document.getElementById(i),sl=ms=>new Promise(r=>setTimeout(r,ms));
 let busy=false,people=[],wags=[];
 const cnt=(a,l)=>{if(!alive())return;g('ctA').textContent=a+' '+(a===1?L.paso:L.pasos);g('ctL').textContent=l+' '+(l===1?L.paso:L.pasos);g('ctBA').style.width=Math.min(100,a*12)+'%';g('ctBL').style.width=Math.min(100,l*12)+'%'};
 const say=t=>{if(alive())g('ctV').textContent=t};
 function mkP(n,col,i,top){const d=document.createElement('div');d.className='ctp';d.style.cssText=`left:${OFF+i*W}px;--pc:${col}`+(top!=null?`;top:${top}px`:'');d.innerHTML=`<div class="h"></div><div class="b"></div><span>${n}</span>`;g('ctCine').appendChild(d);return d}
 function mkW(n,i,top){const d=document.createElement('div');d.className='ctw';d.style.left=(TOFF+i*W)+'px';if(top!=null)d.style.top=top+'px';d.textContent=n;g('ctTren').appendChild(d);return d}
 function cpl(){g('ctTren').querySelectorAll('.ctc').forEach(e=>e.remove());wags.forEach((w,i)=>{if(i<wags.length-1){const x=parseFloat(w.style.left)+56;g('ctTren').insertAdjacentHTML('beforeend',`<div class="ctc" style="left:${x-2}px;width:${W-52}px"></div>`)}})}
 function build(){const c=g('ctCine');c.innerHTML='';for(let i=0;i<7;i++)c.insertAdjacentHTML('beforeend',`<div class="ctseat" style="left:${OFF+i*W}px"></div><div class="ctnum" style="left:${OFF+i*W}px">${i}</div>`);
  people=NAMES.map((n,i)=>mkP(n,COLS[i],i));const t=g('ctTren');t.innerHTML=`<div class="ctrail"></div><div class="ctflag" id="ctFlag" style="left:${TOFF}px">${L.inicio}</div>`;wags=NAMES.map((n,i)=>mkW(n,i));cpl()}
 function marker(where,x){const m=document.createElement('div');m.className='ctwho';m.textContent='▼';m.style.left=x+'px';g(where).appendChild(m);return m}
 async function run(op){if(busy)return;busy=true;build();cnt(0,0);g('ctBig').textContent='';
  g('ctOps').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.op===op));let a=0,l=0;
  const W8=async ms=>{await sl(ms);if(!alive())throw 0};
  try{
  if(op==='get'){say(L.g1);const m=marker('ctCine',OFF-W);await W8(400);m.style.left=(OFF+4*W)+'px';await W8(450);people[4].querySelector('span').classList.add('ok');a=1;cnt(a,l);await W8(600);
   say(L.g2);const r=marker('ctTren',TOFF-W);for(let i=0;i<=4;i++){r.style.left=(TOFF+i*W)+'px';wags[i].classList.add(i<4?'hot':'ok');l++;cnt(a,l);await W8(520);if(i<4)wags[i].classList.remove('hot')}
   say(L.g3);g('ctBig').textContent=L.gb}
  if(op==='addFirst'){say(L.a1);const x=mkP('Xavi',COLS[6],-1,-40);x.style.opacity='0';
   for(let i=5;i>=0;i--){people[i].style.top='22px';await W8(120);people[i].style.left=(OFF+(i+1)*W)+'px';people[i].style.top='30px';people[i].querySelector('span').classList.add('hot');a++;cnt(a,l);await W8(300)}
   x.style.opacity='1';x.style.left=OFF+'px';x.style.top='30px';x.querySelector('span').classList.add('ok');a++;cnt(a,l);await W8(700);
   say(L.a2);const nw=mkW('Xavi',-1,-40);nw.style.opacity='0';await W8(50);nw.style.opacity='1';nw.style.top='34px';nw.classList.add('ok');l++;cnt(a,l);await W8(550);
   wags.unshift(nw);cpl();g('ctFlag').style.left=(TOFF-W)+'px';l++;cnt(a,l);await W8(400);say(L.a3(a));g('ctBig').textContent=L.ab}
  if(op==='rem0'){say(L.r1);people[0].style.top='-40px';people[0].style.opacity='0';a++;cnt(a,l);await W8(450);
   for(let i=1;i<6;i++){people[i].style.top='22px';await W8(100);people[i].style.left=(OFF+(i-1)*W)+'px';people[i].style.top='30px';people[i].querySelector('span').classList.add('hot');a++;cnt(a,l);await W8(280)}
   await W8(500);say(L.r2);wags[0].style.top='-40px';wags[0].style.opacity='0';const c0=g('ctTren').querySelector('.ctc');if(c0)c0.style.opacity='0';await W8(350);g('ctFlag').style.left=(TOFF+W)+'px';wags[1].classList.add('ok');l=1;cnt(a,l);await W8(400);
   say(L.r3(a));g('ctBig').textContent=L.rb}
  if(op==='addEnd'){say(L.e1);const x=mkP('Xavi',COLS[6],6,-40);await W8(50);x.style.top='30px';x.querySelector('span').classList.add('ok');a=1;
   const nw=mkW('Xavi',6,-40);await W8(50);nw.style.top='34px';nw.classList.add('ok');wags.push(nw);await W8(450);cpl();l=1;cnt(a,l);say(L.e2);g('ctBig').textContent=L.eb}
  }catch(e){}
  busy=false}
 g('ctOps').onclick=e=>{const b=e.target.closest('button');if(b)run(b.dataset.op)};
 build();
}
