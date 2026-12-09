/* Página de un ejercicio de práctica para el examen */
const EXL={
es:{dif:'Dificultad',dn:['','Fácil','Media','Difícil'],ent:'Entrada',sal:'Salida esperada',ej:'Ejemplo',copy:'Copiar',copied:'Copiado',
 chk:'Comprueba tu salida',chkh:'Ejecuta tu programa en el IDE con esta entrada y pega aquí lo que imprime.',btn:'Comprobar',
 ok:'¡Correcto! Tu salida es exactamente la esperada.',empty:'Pega primero la salida de tu programa.',
 bad:(n,e,y)=>`No coincide en la línea ${n}. Se esperaba <code>${e}</code> y tu programa da <code>${y}</code>.`,
 nl:'(línea vacía)',miss:'(falta esta línea)',extra:'(sobra esta línea)',
 pista:'Pista',vpista:n=>'Ver pista '+n,sol:'Ver una solución',solh:'Inténtalo antes de mirarla. Hay más de una forma correcta de resolverlo.',hsol:'Ocultar la solución',
 next:'Siguiente ejercicio',prev:'Anterior',mt:'¿Seguro que quieres ver la solución?',mb:'Inténtalo primero. En el examen no tendrás ninguna solución delante: si te has atascado, mira antes las pistas o vuelve a leer el enunciado.',my:'Sí, ver la solución',mn:'Volver a intentarlo',
 r:{noset:'<b>Atención:</b> está prohibido usar Sets.',metodes:'<b>Atención:</b> los únicos métodos de listas permitidos son <code>add</code>, <code>remove</code>, <code>contains</code>, <code>indexOf</code>, <code>get</code>, <code>set</code> y <code>size</code>.',dicc:'<b>Atención:</b> este ejercicio se tiene que hacer con diccionarios (Map).'},
 note:'Las palabras de la salida (TANCAT, Total, NO ES POT…) están en catalán, como en el examen: tu programa tiene que imprimirlas igual.'},
ca:{dif:'Dificultat',dn:['','Fàcil','Mitjana','Difícil'],ent:'Entrada',sal:'Sortida esperada',ej:'Exemple',copy:'Copia',copied:'Copiat',
 chk:'Comprova la teva sortida',chkh:'Executa el teu programa a l’IDE amb aquesta entrada i enganxa aquí el que imprimeix.',btn:'Comprova',
 ok:'Correcte! La teva sortida és exactament l’esperada.',empty:'Enganxa primer la sortida del teu programa.',
 bad:(n,e,y)=>`No coincideix a la línia ${n}. S’esperava <code>${e}</code> i el teu programa dona <code>${y}</code>.`,
 nl:'(línia buida)',miss:'(falta aquesta línia)',extra:'(sobra aquesta línia)',
 pista:'Pista',vpista:n=>'Mostra la pista '+n,sol:'Mostra una solució',solh:'Intenta-ho abans de mirar-la. Hi ha més d’una manera correcta de resoldre-ho.',hsol:'Amaga la solució',
 next:'Exercici següent',prev:'Anterior',mt:'Segur que vols veure la solució?',mb:'Intenta-ho primer. A l’examen no tindràs cap solució al davant: si t’has encallat, mira abans les pistes o torna a llegir l’enunciat.',my:'Sí, mostra la solució',mn:'Torna-ho a intentar',
 r:{noset:'<b>Atenció:</b> està prohibit fer servir Sets.',metodes:'<b>Atenció:</b> els únics mètodes de llistes permesos són <code>add</code>, <code>remove</code>, <code>contains</code>, <code>indexOf</code>, <code>get</code>, <code>set</code> i <code>size</code>.',dicc:'<b>Atenció:</b> aquest exercici s’ha de fer amb diccionaris (Map).'},
 note:''}};
function examenPage(P){
 const L=EXL[LANG==='ca'?'ca':'es'],lg=LANG==='ca'?'ca':'es',X=EXAM.find(x=>'ex-'+x.k===st.ex.id);if(!X){P.innerHTML='';return}
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const D={1:2,2:2,3:3,4:1}[X.n]||2,idx=EXAM.indexOf(X),nx=EXAM[idx+1],pv=EXAM[idx-1];
 P.innerHTML=`<div class="exm" data-notr>
 <div class="exmh"><span class="exmp d${D}" title="${L.dif}: ${L.dn[D]}">${L.dif}: <span class="exmst">${'●'.repeat(D)}${'○'.repeat(3-D)}</span> ${L.dn[D]}</span>${X.r?`<div class="exmr">${L.r[X.r]}</div>`:''}</div>
 <div class="exms">${X.s[lg]}</div>
 ${X.ex.map((e,i)=>`<section class="exme"><h3>${L.ej} ${i+1}</h3><div class="exmio">
  <div><div class="exml">${L.ent}<button class="exmc" data-c="i${i}">${L.copy}</button></div><pre id="exI${i}">${esc(e.i)}</pre></div>
  <div><div class="exml">${L.sal}</div><pre>${esc(e.o)}</pre></div></div>
  <details class="exmk"><summary>${L.chk}</summary><p>${L.chkh}</p><textarea id="exT${i}" rows="4" spellcheck="false"></textarea><button class="exmb" data-k="${i}">${L.btn}</button><div class="exmv" id="exV${i}" aria-live="polite"></div></details></section>`).join('')}
 ${L.note&&X.k!=='b4'&&X.k!=='c2'&&X.k!=='d2'?`<p class="exmn">${L.note}</p>`:''}
 <div class="exmhs"><div class="vzbar"><button id="exH">${L.vpista(1)}</button></div><ol id="exHL"></ol></div>
 <div class="exmsol"><div class="vzbar"><button id="exS">${L.sol}</button></div><pre class="exmcode" id="exSC" hidden>${X.sol.split('\n').map(l=>hl(l)).join('\n')}</pre></div>
 <div class="exmnav vzbar">${pv?`<button id="exPv" title="${esc(pv.t[lg])}">← ${L.prev}: ${pv.sim}${pv.n}</button>`:'<span></span>'}${nx?`<button class="go" id="exNx">${L.next}: ${nx.sim}${nx.n}. ${esc(nx.t[lg])} →</button>`:''}</div>
 </div>`;
 P.querySelectorAll('.exmc').forEach(b=>b.onclick=()=>{const t=X.ex[+b.dataset.c.slice(1)].i;try{navigator.clipboard.writeText(t)}catch(e){}b.textContent=L.copied;setTimeout(()=>b.textContent=L.copy,1200)});
 const norm=s=>s.replace(/\r/g,'').split('\n').map(l=>l.replace(/\s+$/,'')).join('\n').replace(/\n+$/,'').replace(/^\n+/,'');
 P.querySelectorAll('.exmb').forEach(b=>b.onclick=()=>{const i=+b.dataset.k,v=$('exV'+i),y=norm($('exT'+i).value),e=norm(X.ex[i].o);
  if(!y){v.className='exmv bad';v.innerHTML=L.empty;return}
  if(y===e){v.className='exmv ok';v.innerHTML='✓ '+L.ok;burstFrom(b,30);return}
  const a=e.split('\n'),c=y.split('\n');let n=0;while(n<Math.max(a.length,c.length)&&a[n]===c[n])n++;
  const sh=s=>s===undefined?null:(s===''?L.nl:esc(s));
  v.className='exmv bad';v.innerHTML='✗ '+L.bad(n+1,sh(a[n])??L.extra,sh(c[n])??L.miss)});
 let hs=0;$('exH').onclick=()=>{const H=X.h[lg];if(hs<H.length){$('exHL').insertAdjacentHTML('beforeend',`<li><b>${L.pista} ${hs+1}.</b> ${H[hs]}</li>`);hs++}
  if(hs>=H.length)$('exH').hidden=true;else $('exH').textContent=L.vpista(hs+1)};
 const showSol=v=>{$('exSC').hidden=!v;$('exS').textContent=v?L.hsol:L.sol;if(v)$('exSC').scrollIntoView({behavior:'smooth',block:'nearest'})};
 $('exS').onclick=()=>{if(!$('exSC').hidden){showSol(false);return}
  const M=document.createElement('div');M.className='exmodal';M.setAttribute('data-notr','');
  M.innerHTML=`<div class="exmdlg" role="dialog" aria-modal="true" aria-labelledby="exMt"><div class="exmico">⚠️</div><h2 id="exMt">${L.mt}</h2><p>${L.mb}</p><div class="vzbar"><button class="go" id="exMn">${L.mn}</button><button id="exMy">${L.my}</button></div></div>`;
  document.body.appendChild(M);const close=()=>{M.remove();document.removeEventListener('keydown',k);$('exS').focus()};
  const k=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',k);
  M.onclick=e=>{if(e.target===M)close()};$('exMn').onclick=close;$('exMy').onclick=()=>{close();showSol(true)};$('exMn').focus()};
 if(pv)$('exPv').onclick=()=>{location.hash='ex-'+pv.k;window.scrollTo(0,0)};
 if(nx)$('exNx').onclick=()=>{location.hash='ex-'+nx.k;window.scrollTo(0,0)};
}
