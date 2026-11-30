/* «¿Y si…?» de Recorrer, Set, Collections, Map y Queue. Comprobados con javac/java reales. */
Object.assign(WI,{
'recorrer':[
 {q:'¿Puedo cambiar la variable n dentro del for-each?',q_ca:'Puc canviar la variable n dins del for-each?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
for (String n : nombres) {
    n = n.toUpperCase();
}
System.out.println(nombres);`,
  a:'Compila, pero la lista no cambia: <code>[Ana, Luis, Eva]</code>. <code>n</code> es una copia de cada elemento; cambiarla no toca la lista. Para modificarla: <code>for</code> con índice y <code>set(i, …)</code>.',
  a_ca:'Compila, però la llista no canvia: <code>[Ana, Luis, Eva]</code>. <code>n</code> és una còpia de cada element; canviar-la no toca la llista. Per modificar-la: <code>for</code> amb índex i <code>set(i, …)</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('nombres',l,'List<String>');for(const n of ['Ana','Luis','Eva']){yield 2;rt.v('n',n,'String');yield 3;rt.v('n',n.toUpperCase(),'String');rt.note('Cambia n, no la lista')}yield 2;rt.drop('n');yield 5;rt.out(l);}},
 {q:'¿Cómo sé en qué posición estoy?',q_ca:'Com sé a quina posició soc?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
for (int i = 0; i < nombres.size(); i++) {
    System.out.println(i + ": " + nombres.get(i));
}`,
  a:'El for-each no te da la posición. Si la necesitas, usa el <code>for</code> clásico con índice y <code>get(i)</code>.',
  a_ca:'El for-each no et dona la posició. Si la necessites, fes servir el <code>for</code> clàssic amb índex i <code>get(i)</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('nombres',l,'List<String>');for(let i=0;i<3;i++){yield 2;rt.v('i',i,'int');yield 3;rt.out(i+': '+l.get(i))}yield 2;rt.drop('i');}},
 {q:'¿Cómo la recorro al revés?',q_ca:'Com la recorro al revés?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
for (int i = nombres.size() - 1; i >= 0; i--) {
    System.out.println(nombres.get(i));
}`,
  a:'Con un <code>for</code> que empieza en <code>size() - 1</code> y baja hasta 0. El for-each siempre va del primero al último.',
  a_ca:'Amb un <code>for</code> que comença a <code>size() - 1</code> i baixa fins a 0. El for-each sempre va del primer a l’últim.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('nombres',l,'List<String>');for(let i=2;i>=0;i--){yield 2;rt.v('i',i,'int');yield 3;rt.out(l.get(i))}yield 2;rt.drop('i');}},
 {q:'¿Y si la lista está vacía?',q_ca:'I si la llista és buida?',
  code:`List<String> nombres = new ArrayList<>();
for (String n : nombres) {
    System.out.println(n);
}
System.out.println("Fin");`,
  a:'El bucle no se ejecuta ninguna vez y no hay error: solo sale <code>Fin</code>.',
  a_ca:'El bucle no s’executa cap vegada i no hi ha error: només surt <code>Fin</code>.',
  run:function*(rt){yield 1;const l=new JList();rt.v('nombres',l,'List<String>');yield 2;rt.note('No hay elementos: no entra');yield 5;rt.out(T('Fin'));}},
 {q:'¿Y si llamo a next() más veces de la cuenta?',q_ca:'I si crido next() més vegades del compte?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
Iterator<String> it = nombres.iterator();
for (int i = 0; i < 4; i++) {
    System.out.println(it.next());
}`,
  a:'Los tres primeros salen bien; el cuarto <code>next()</code> lanza <code>NoSuchElementException</code>. Por eso se pregunta antes con <code>hasNext()</code>.',
  a_ca:'Els tres primers surten bé; el quart <code>next()</code> llança <code>NoSuchElementException</code>. Per això es pregunta abans amb <code>hasNext()</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('nombres',l,'List<String>');yield 2;const it=new JIterator(l);rt.v('it',it,'Iterator<String>');for(let i=0;i<4;i++){yield 3;rt.v('i',i,'int');yield 4;rt.out(it.next())}}},
],
'borrar-recorriendo':[
 {q:'¿Y con un for normal con índice?',q_ca:'I amb un for normal amb índex?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Leo", "Eva"));
for (int i = 0; i < nombres.size(); i++) {
    if (nombres.get(i).startsWith("L"))
        nombres.remove(i);
}
System.out.println(nombres);`,
  a:'No hay excepción, pero el resultado está mal: <code>[Ana, Leo, Eva]</code>. Al borrar Luis, Leo pasa a su posición y el <code>i++</code> se lo salta. Arreglos: recorrer hacia atrás, <code>Iterator</code> o <code>removeIf</code>.',
  a_ca:'No hi ha excepció, però el resultat és incorrecte: <code>[Ana, Leo, Eva]</code>. En esborrar Luis, Leo passa a la seva posició i l’<code>i++</code> se’l salta. Solucions: recórrer cap enrere, <code>Iterator</code> o <code>removeIf</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Leo','Eva');rt.v('nombres',l,'List<String>');for(let i=0;i<l.size();i++){yield 2;rt.v('i',i,'int');yield 3;if(l.get(i).startsWith('L')){yield 4;l.removeAt(i);rt.note('Todo lo que había detrás retrocede una posición')}}yield 2;rt.drop('i');yield 5;rt.out(l);}},
 {q:'¿Y si recorro hacia atrás?',q_ca:'I si recorro cap enrere?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Leo", "Eva"));
for (int i = nombres.size() - 1; i >= 0; i--) {
    if (nombres.get(i).startsWith("L"))
        nombres.remove(i);
}
System.out.println(nombres);`,
  a:'Funciona: <code>[Ana, Eva]</code>. Al borrar, solo se desplazan los que ya has revisado, así que no te saltas ninguno.',
  a_ca:'Funciona: <code>[Ana, Eva]</code>. En esborrar, només es desplacen els que ja has revisat, així que no te’n saltes cap.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Leo','Eva');rt.v('nombres',l,'List<String>');for(let i=3;i>=0;i--){yield 2;rt.v('i',i,'int');yield 3;if(l.get(i).startsWith('L')){yield 4;l.removeAt(i)}}yield 2;rt.drop('i');yield 5;rt.out(l);}},
 {q:'¿Y si añado mientras recorro?',q_ca:'I si afegeixo mentre recorro?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis"));
for (String n : nombres) {
    nombres.add("Copia de " + n);
}`,
  a:'También <code>ConcurrentModificationException</code>: dentro de un for-each no se puede ni añadir ni quitar. Si necesitas añadir, guarda lo nuevo en otra lista y después usa <code>addAll</code>.',
  a_ca:'També <code>ConcurrentModificationException</code>: dins d’un for-each no es pot ni afegir ni treure. Si necessites afegir, guarda el nou en una altra llista i després fes servir <code>addAll</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis');rt.v('nombres',l,'List<String>');const it=new JIterator(l);yield 2;const n=it.next();rt.v('n',n,'String');yield 3;l.add('Copia de '+n);rt.note('La lista ha cambiado durante el recorrido');yield 2;it.next();}},
 {q:'¿Por qué a veces no falla?',q_ca:'Per què de vegades no falla?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva", "Leo"));
for (String n : nombres) {
    if (n.equals("Eva"))
        nombres.remove(n);   // el penúltimo
}
System.out.println(nombres);`,
  a:'Sorpresa: <code>[Ana, Luis, Leo]</code> y sin excepción. Al borrar el penúltimo, el bucle cree que ya ha terminado y no vuelve a comprobar nada: Leo nunca se visita. Que no falle no significa que esté bien.',
  a_ca:'Sorpresa: <code>[Ana, Luis, Leo]</code> i sense excepció. En esborrar el penúltim, el bucle creu que ja ha acabat i no torna a comprovar res: Leo no es visita mai. Que no falli no vol dir que estigui bé.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva','Leo');rt.v('nombres',l,'List<String>');for(const n of ['Ana','Luis','Eva']){yield 2;rt.v('n',n,'String');yield 3;if(n==='Eva'){yield 4;l.remove(n);rt.note('Quedan 3 elementos y ya ha visitado 3: el bucle termina')}}yield 2;rt.drop('n');yield 5;rt.out(l);}},
 {q:'¿Y si llamo a it.remove() dos veces seguidas?',q_ca:'I si crido it.remove() dues vegades seguides?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis"));
Iterator<String> it = nombres.iterator();
it.next();
it.remove();
it.remove();`,
  a:'<code>IllegalStateException</code>: cada <code>remove()</code> borra el elemento del último <code>next()</code>, y solo se puede una vez por <code>next()</code>.',
  a_ca:'<code>IllegalStateException</code>: cada <code>remove()</code> esborra l’element de l’últim <code>next()</code>, i només es pot fer un cop per <code>next()</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis');rt.v('nombres',l,'List<String>');yield 2;const it=new JIterator(l);rt.v('it',it,'Iterator<String>');yield 3;it.next();yield 4;it.remove();rt.note('Borra "Ana"');yield 5;it.remove();}},
],
'set-invitados':[
 {q:'¿Qué devuelve add si ya estaba?',q_ca:'Què retorna add si ja hi era?',
  code:`Set<String> invitados = new HashSet<>();
System.out.println(invitados.add("Ana"));
System.out.println(invitados.add("Ana"));`,
  a:'<code>true</code> la primera vez y <code>false</code> la segunda. Es la forma de saber si algo es repetido sin usar <code>contains</code>.',
  a_ca:'<code>true</code> la primera vegada i <code>false</code> la segona. És la manera de saber si una cosa és repetida sense fer servir <code>contains</code>.',
  run:function*(rt){yield 1;const s=new JSet('HashSet');rt.v('invitados',s,'Set<String>');yield 2;rt.out(s.add('Ana'));yield 3;rt.out(s.add('Ana'));}},
 {q:'¿Puedo hacer get(0) en un Set?',q_ca:'Puc fer get(0) en un Set?',
  compile:{line:3,msg:'cannot find symbol\n  symbol:   method get(int)\n  location: variable invitados of type Set<String>'},
  code:`Set<String> invitados = new HashSet<>();
invitados.add("Ana");
System.out.println(invitados.get(0));`,
  a:'No compila: un Set no tiene posiciones. Para ver sus elementos se recorre con un for-each.',
  a_ca:'No compila: un Set no té posicions. Per veure’n els elements es recorre amb un for-each.',
  run:function*(){}},
 {q:'¿Distingue mayúsculas y minúsculas?',q_ca:'Distingeix majúscules i minúscules?',
  code:`Set<String> invitados = new HashSet<>();
invitados.add("Ana");
invitados.add("ana");
System.out.println(invitados + " " + invitados.size());`,
  a:'Sí: <code>"Ana"</code> y <code>"ana"</code> son distintos, así que entran los dos. Si no quieres eso, guarda los nombres normalizados, por ejemplo con <code>toLowerCase()</code>.',
  a_ca:'Sí: <code>"Ana"</code> i <code>"ana"</code> són diferents, així que hi entren tots dos. Si no ho vols, guarda els noms normalitzats, per exemple amb <code>toLowerCase()</code>.',
  run:function*(rt){yield 1;const s=new JSet('HashSet');rt.v('invitados',s,'Set<String>');yield 2;s.add('Ana');yield 3;rt.note('add("ana") → '+s.add('ana'));yield 4;rt.out(jstr(s)+' '+s.size());}},
 {q:'¿Y si borro algo que no está?',q_ca:'I si esborro una cosa que no hi és?',
  code:`Set<String> invitados = new HashSet<>();
invitados.add("Ana");
System.out.println(invitados.remove("Zoe"));
System.out.println(invitados);`,
  a:'Devuelve <code>false</code> y no pasa nada más, igual que en una List.',
  a_ca:'Retorna <code>false</code> i no passa res més, igual que en una List.',
  run:function*(rt){yield 1;const s=new JSet('HashSet');rt.v('invitados',s,'Set<String>');yield 2;s.add('Ana');yield 3;rt.out(s.remove('Zoe'));yield 4;rt.out(s);}},
],
'set-orden':[
 {q:'¿Y si una fruta empieza en minúscula?',q_ca:'I si una fruita comença en minúscula?',
  code:`Set<String> conjunto = new TreeSet<>();
String[] frutas = {"Pera", "Manzana", "Kiwi", "Uva", "pera"};
for (String f : frutas) {
    conjunto.add(f);
}
System.out.println(conjunto);`,
  a:'<code>[Kiwi, Manzana, Pera, Uva, pera]</code>: «pera» no es repetida (minúscula) y va al final, porque las minúsculas van después de todas las mayúsculas.',
  a_ca:'<code>[Kiwi, Manzana, Pera, Uva, pera]</code>: «pera» no és repetida (minúscula) i va al final, perquè les minúscules van després de totes les majúscules.',
  run:function*(rt){yield 1;const s=new JSet('TreeSet');rt.v('conjunto',s,'Set<String>');yield 2;const fr=['Pera','Manzana','Kiwi','Uva','pera'];for(const f of fr){yield 3;rt.v('f',f,'String');yield 4;s.add(f)}yield 3;rt.drop('f');yield 6;rt.out(s);}},
 {q:'En un LinkedHashSet, ¿si vuelvo a añadir uno se mueve al final?',q_ca:'En un LinkedHashSet, si torno a afegir-ne un, es mou al final?',
  code:`Set<String> conjunto = new LinkedHashSet<>(Arrays.asList("Pera", "Manzana", "Kiwi"));
conjunto.add("Pera");          // ya estaba
System.out.println(conjunto);
conjunto.remove("Pera");
conjunto.add("Pera");          // quitar y volver a poner
System.out.println(conjunto);`,
  a:'Añadir uno que ya está no lo mueve: <code>[Pera, Manzana, Kiwi]</code>. Si lo quitas y lo vuelves a poner, sí va al final: <code>[Manzana, Kiwi, Pera]</code>.',
  a_ca:'Afegir-ne un que ja hi és no el mou: <code>[Pera, Manzana, Kiwi]</code>. Si el treus i el tornes a posar, sí que va al final: <code>[Manzana, Kiwi, Pera]</code>.',
  run:function*(rt){yield 1;const s=new JSet('LinkedHashSet');['Pera','Manzana','Kiwi'].forEach(x=>s.add(x));rt.v('conjunto',s,'Set<String>');yield 2;rt.note('add("Pera") → '+s.add('Pera'));yield 3;rt.out(s);yield 4;s.remove('Pera');yield 5;s.add('Pera');yield 6;rt.out(s);}},
],
'set-repetidas':[
 {q:'¿Y si no hay ninguna repetida?',q_ca:'I si no n’hi ha cap de repetida?',
  code:`Set<String> vistas = new HashSet<>();
String[] palabras = {"uno", "dos", "tres"};
for (String p : palabras) {
    if (!vistas.add(p)) {
        System.out.println("Repetida: " + p);
    }
}
System.out.println(vistas.size() + " distintas: " + vistas);`,
  a:'No entra nunca en el <code>if</code>: todas las <code>add</code> devuelven <code>true</code>. Solo sale la última línea.',
  a_ca:'No entra mai a l’<code>if</code>: tots els <code>add</code> retornen <code>true</code>. Només surt l’última línia.',
  run:function*(rt){yield 1;const s=new JSet('HashSet');rt.v('vistas',s,'Set<String>');yield 2;for(const p of ['uno','dos','tres']){yield 3;rt.v('p',p,'String');yield 4;rt.note('add('+q(p)+') → '+s.add(p))}yield 3;rt.drop('p');yield 8;rt.out(s.size()+T(' distintas: ')+jstr(s));}},
 {q:'¿Y si una palabra sale tres veces?',q_ca:'I si una paraula surt tres vegades?',
  code:`Set<String> vistas = new HashSet<>();
String[] palabras = {"yo", "yo", "yo"};
for (String p : palabras) {
    if (!vistas.add(p)) {
        System.out.println("Repetida: " + p);
    }
}
System.out.println(vistas.size() + " distintas: " + vistas);`,
  a:'Sale «Repetida: yo» dos veces (la 2.ª y la 3.ª) y al final <code>1 distintas: [yo]</code>. Si solo quieres avisar una vez, guarda las repetidas en otro Set.',
  a_ca:'Surt «Repetida: yo» dues vegades (la 2a i la 3a) i al final <code>1 distintas: [yo]</code>. Si només vols avisar un cop, guarda les repetides en un altre Set.',
  run:function*(rt){yield 1;const s=new JSet('HashSet');rt.v('vistas',s,'Set<String>');yield 2;for(const p of ['yo','yo','yo']){yield 3;rt.v('p',p,'String');yield 4;if(!s.add(p)){yield 5;rt.out(T('Repetida: ')+p)}}yield 3;rt.drop('p');yield 8;rt.out(s.size()+T(' distintas: ')+jstr(s));}},
 {q:'¿«Yo» y «yo» cuentan como repetidas?',q_ca:'«Yo» i «yo» compten com a repetides?',
  code:`Set<String> vistas = new HashSet<>();
String[] palabras = {"Yo", "yo"};
for (String p : palabras) {
    if (!vistas.add(p)) {
        System.out.println("Repetida: " + p);
    }
}
System.out.println(vistas.size() + " distintas: " + vistas);`,
  a:'No: son textos distintos, <code>2 distintas</code>. Para ignorar mayúsculas: <code>vistas.add(p.toLowerCase())</code>.',
  a_ca:'No: són textos diferents, <code>2 distintas</code>. Per ignorar majúscules: <code>vistas.add(p.toLowerCase())</code>.',
  run:function*(rt){yield 1;const s=new JSet('HashSet');rt.v('vistas',s,'Set<String>');yield 2;for(const p of ['Yo','yo']){yield 3;rt.v('p',p,'String');yield 4;rt.note('add('+q(p)+') → '+s.add(p))}yield 3;rt.drop('p');yield 8;rt.out(s.size()+T(' distintas: ')+jstr(s));}},
],
'copiar-coleccion':[
 {q:'¿Puedo volver a tener una lista, sin repetidos y ordenada?',q_ca:'Puc tornar a tenir una llista, sense repetits i ordenada?',
  code:`List<Integer> nums = new ArrayList<>(Arrays.asList(7, 3, 7, 1, 3, 9));
List<Integer> limpia = new ArrayList<>(new TreeSet<>(nums));
System.out.println(limpia);`,
  a:'Sí: <code>[1, 3, 7, 9]</code>. El TreeSet quita repetidos y ordena; el ArrayList lo vuelve a convertir en lista (con posiciones y <code>get</code>).',
  a_ca:'Sí: <code>[1, 3, 7, 9]</code>. El TreeSet treu repetits i ordena; l’ArrayList ho torna a convertir en llista (amb posicions i <code>get</code>).',
  run:function*(rt){yield 1;const l=L(7,3,7,1,3,9);rt.v('nums',l,'List<Integer>');yield 2;const t=new JSet('TreeSet');l.a.forEach(x=>t.add(x));const r=new JList('ArrayList',t.toArray());rt.v('limpia',r,'List<Integer>');yield 3;rt.out(r);}},
 {q:'Si cambio la copia, ¿cambia la original?',q_ca:'Si canvio la còpia, canvia l’original?',
  code:`List<Integer> nums = new ArrayList<>(Arrays.asList(7, 3, 7));
Set<Integer> copia = new HashSet<>(nums);
copia.add(100);
System.out.println(nums);
System.out.println(copia);`,
  a:'No: son dos colecciones independientes. <code>nums</code> sigue <code>[7, 3, 7]</code>.',
  a_ca:'No: són dues col·leccions independents. <code>nums</code> continua <code>[7, 3, 7]</code>.',
  run:function*(rt){yield 1;const l=L(7,3,7);rt.v('nums',l,'List<Integer>');yield 2;const s=new JSet('HashSet');l.a.forEach(x=>s.add(x));rt.v('copia',s,'Set<Integer>');yield 3;s.add(100);yield 4;rt.out(l);yield 5;rt.out(s);}},
],
'set-unicas':[
 {q:'¿Cómo saco los elementos comunes a dos conjuntos?',q_ca:'Com trec els elements comuns a dos conjunts?',
  code:`Set<Integer> a = new HashSet<>(Arrays.asList(1, 2, 3));
Set<Integer> b = new HashSet<>(Arrays.asList(2, 3, 4));
a.retainAll(b);    // deja solo los que también están en b
System.out.println(a);`,
  a:'<code>[2, 3]</code>: <code>retainAll</code> es la intersección. <code>addAll</code> sería la unión y <code>removeAll</code> la diferencia.',
  a_ca:'<code>[2, 3]</code>: <code>retainAll</code> és la intersecció. <code>addAll</code> seria la unió i <code>removeAll</code> la diferència.',
  run:function*(rt){yield 1;const a=new JSet('HashSet');[1,2,3].forEach(x=>a.add(x));rt.v('a',a,'Set<Integer>');yield 2;const b=new JSet('HashSet');[2,3,4].forEach(x=>b.add(x));rt.v('b',b,'Set<Integer>');yield 3;a.remove(1);yield 4;rt.out(a);}},
 {q:'¿Y la unión de los dos?',q_ca:'I la unió dels dos?',
  code:`Set<Integer> a = new HashSet<>(Arrays.asList(1, 2, 3));
Set<Integer> b = new HashSet<>(Arrays.asList(2, 3, 4));
a.addAll(b);       // añade todos los de b (sin repetir)
System.out.println(a);`,
  a:'<code>[1, 2, 3, 4]</code>: los repetidos no se duplican porque es un Set.',
  a_ca:'<code>[1, 2, 3, 4]</code>: els repetits no es dupliquen perquè és un Set.',
  run:function*(rt){yield 1;const a=new JSet('HashSet');[1,2,3].forEach(x=>a.add(x));rt.v('a',a,'Set<Integer>');yield 2;const b=new JSet('HashSet');[2,3,4].forEach(x=>b.add(x));rt.v('b',b,'Set<Integer>');yield 3;[2,3,4].forEach(x=>a.add(x));yield 4;rt.out(a);}},
],
'reto-set':[
 {q:'¿Y si añado "10" dos veces?',q_ca:'I si afegeixo "10" dues vegades?',
  code:`Set<String> s = new HashSet<>();
System.out.println(s.add("10"));
System.out.println(s.add("10"));
System.out.println(s);`,
  a:'<code>true</code>, <code>false</code> y <code>[10]</code>: el segundo no entra.',
  a_ca:'<code>true</code>, <code>false</code> i <code>[10]</code>: el segon no hi entra.',
  run:function*(rt){yield 1;const s=new JSet('HashSet');rt.v('s',s,'Set<String>');yield 2;rt.out(s.add('10'));yield 3;rt.out(s.add('10'));yield 4;rt.out(s);}},
 {q:'¿Cómo ordena un TreeSet con mayúsculas y minúsculas?',q_ca:'Com ordena un TreeSet amb majúscules i minúscules?',
  code:`Set<String> s = new TreeSet<>();
s.add("Ana");
s.add("ana");
s.add("Bea");
System.out.println(s);`,
  a:'<code>[Ana, Bea, ana]</code>: primero todas las mayúsculas y después las minúsculas.',
  a_ca:'<code>[Ana, Bea, ana]</code>: primer totes les majúscules i després les minúscules.',
  run:function*(rt){yield 1;const s=new JSet('TreeSet');rt.v('s',s,'Set<String>');yield 2;s.add('Ana');yield 3;s.add('ana');yield 4;s.add('Bea');yield 5;rt.out(s);}},
],
'collections-texto':[
 {q:'¿Y si reemplazo algo que no está?',q_ca:'I si reemplaço una cosa que no hi és?',
  code:`List<String> p = new ArrayList<>(Arrays.asList("sol", "luna", "sol", "mar"));
System.out.println(Collections.replaceAll(p, "sal", "x"));
System.out.println(p);`,
  a:'Devuelve <code>false</code> y la lista no cambia. No es un error.',
  a_ca:'Retorna <code>false</code> i la llista no canvia. No és un error.',
  run:function*(rt){yield 1;const l=L('sol','luna','sol','mar');rt.v('p',l,'List<String>');yield 2;rt.out(Collections.replaceAll(l,'sal','x'));yield 3;rt.out(l);}},
 {q:'¿frequency distingue mayúsculas?',q_ca:'frequency distingeix majúscules?',
  code:`List<String> p = new ArrayList<>(Arrays.asList("sol", "luna", "sol"));
System.out.println(Collections.frequency(p, "Sol"));`,
  a:'Sí: <code>0</code>. <code>"Sol"</code> no es igual a <code>"sol"</code>.',
  a_ca:'Sí: <code>0</code>. <code>"Sol"</code> no és igual a <code>"sol"</code>.',
  run:function*(rt){yield 1;const l=L('sol','luna','sol');rt.v('p',l,'List<String>');yield 2;rt.out(Collections.frequency(l,'Sol'));}},
],
'map-paso':[
 {q:'¿Puede haber dos claves iguales?',q_ca:'Hi pot haver dues claus iguals?',
  code:`Map<String, String> capitales = new HashMap<>();
capitales.put("Italia", "Roma");
capitales.put("Italia", "ROMA");
System.out.println(capitales.size() + " " + capitales);`,
  a:'No: el segundo <code>put</code> sustituye el valor. Sigue habiendo 1 clave: <code>1 {Italia=ROMA}</code>.',
  a_ca:'No: el segon <code>put</code> substitueix el valor. Continua havent-hi 1 clau: <code>1 {Italia=ROMA}</code>.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('capitales',m,'Map<String, String>');yield 2;m.put('Italia','Roma');yield 3;m.put('Italia','ROMA');rt.note('La clave ya existía: se sustituye el valor');yield 4;rt.out(m.size()+' '+jstr(m));}},
 {q:'¿Y dos valores iguales?',q_ca:'I dos valors iguals?',
  code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
notas.put("Luis", 7);
System.out.println(notas);`,
  a:'Sí, sin problema: <code>{Ana=7, Luis=7}</code>. Lo único que no se repite son las claves.',
  a_ca:'Sí, sense problema: <code>{Ana=7, Luis=7}</code>. L’únic que no es repeteix són les claus.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;m.put('Luis',7);yield 4;rt.out(m);}},
 {q:'¿Y si borro una clave que no existe?',q_ca:'I si esborro una clau que no existeix?',
  code:`Map<String, String> capitales = new HashMap<>();
capitales.put("España", "Madrid");
System.out.println(capitales.remove("Japón"));
System.out.println(capitales);`,
  a:'Devuelve <code>null</code> y no pasa nada. Si existiera, devolvería su valor.',
  a_ca:'Retorna <code>null</code> i no passa res. Si existís, retornaria el seu valor.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('capitales',m,'Map<String, String>');yield 2;m.put('España','Madrid');yield 3;rt.out(String(m.remove('Japón')));yield 4;rt.out(m);}},
 {q:'¿get distingue mayúsculas?',q_ca:'get distingeix majúscules?',
  code:`Map<String, String> capitales = new HashMap<>();
capitales.put("Francia", "París");
System.out.println(capitales.get("francia"));`,
  a:'Sí: <code>null</code>. La clave tiene que ser exactamente igual.',
  a_ca:'Sí: <code>null</code>. La clau ha de ser exactament igual.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('capitales',m,'Map<String, String>');yield 2;m.put('Francia','París');yield 3;rt.out('null');}},
 {q:'¿Puedo buscar por valor?',q_ca:'Puc buscar per valor?',
  code:`Map<String, String> capitales = new HashMap<>();
capitales.put("España", "Madrid");
System.out.println(capitales.containsValue("Madrid"));
System.out.println(capitales.get("Madrid"));`,
  a:'Puedes saber si un valor existe (<code>containsValue</code> → <code>true</code>), pero <code>get</code> solo busca por clave: <code>get("Madrid")</code> → <code>null</code>.',
  a_ca:'Pots saber si un valor existeix (<code>containsValue</code> → <code>true</code>), però <code>get</code> només busca per clau: <code>get("Madrid")</code> → <code>null</code>.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('capitales',m,'Map<String, String>');yield 2;m.put('España','Madrid');yield 3;rt.out(m.containsValue('Madrid'));yield 4;rt.out('null');}},
],
'map-frecuencia':[
 {q:'¿Y si no compruebo si la palabra ya estaba?',q_ca:'I si no comprovo si la paraula ja hi era?',
  code:`Map<String, Integer> m = new HashMap<>();
String[] palabras = {"yo", "vine"};
for (String a : palabras) {
    m.put(a, m.get(a) + 1);
}`,
  a:'<code>NullPointerException</code> con la primera palabra: <code>m.get("yo")</code> devuelve <code>null</code> y <code>null + 1</code> no se puede calcular. Por eso hay que comprobar o usar <code>getOrDefault</code>.',
  a_ca:'<code>NullPointerException</code> amb la primera paraula: <code>m.get("yo")</code> retorna <code>null</code> i <code>null + 1</code> no es pot calcular. Per això cal comprovar-ho o fer servir <code>getOrDefault</code>.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('m',m,'Map<String, Integer>');yield 2;yield 3;rt.v('a','yo','String');yield 4;throw new JavaEx('NullPointerException','Cannot invoke "java.lang.Integer.intValue()" because the return value of "java.util.Map.get(Object)" is null');}},
 {q:'¿Cómo sé cuántas veces sale la más repetida?',q_ca:'Com sé quantes vegades surt la més repetida?',
  code:`Map<String, Integer> m = new HashMap<>();
String[] palabras = {"yo", "vine", "vi", "yo", "vi", "venci"};
for (String a : palabras) {
    m.put(a, m.getOrDefault(a, 0) + 1);
}
System.out.println(Collections.max(m.values()));`,
  a:'<code>2</code>: <code>values()</code> da todos los contadores y <code>Collections.max</code> el mayor. Para saber qué palabra es, hay que recorrer el <code>entrySet()</code>.',
  a_ca:'<code>2</code>: <code>values()</code> dona tots els comptadors i <code>Collections.max</code> el més gran. Per saber quina paraula és, cal recórrer l’<code>entrySet()</code>.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('m',m,'Map<String, Integer>');yield 2;for(const a of ['yo','vine','vi','yo','vi','venci']){yield 3;rt.v('a',a,'String');yield 4;m.put(a,m.getOrDefault(a,0)+1)}yield 3;rt.drop('a');yield 6;rt.out(Math.max(...m.values()));}},
],
'map-recorrer':[
 {q:'¿Puedo hacer get(0) como en una lista?',q_ca:'Puc fer get(0) com en una llista?',
  code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
System.out.println(notas.get(0));`,
  a:'Trampa: compila y devuelve <code>null</code>. <code>get</code> busca la clave <code>0</code>, que no existe; un Map no tiene posiciones.',
  a_ca:'Parany: compila i retorna <code>null</code>. <code>get</code> busca la clau <code>0</code>, que no existeix; un Map no té posicions.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;rt.out('null');rt.note('Busca la CLAVE 0, no la posición 0');}},
 {q:'¿Puedo recorrer solo los valores?',q_ca:'Puc recórrer només els valors?',
  code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
notas.put("Luis", 5);
notas.put("Eva", 9);
int suma = 0;
for (Integer n : notas.values()) {
    suma += n;
}
System.out.println(suma);`,
  a:'Sí, con <code>values()</code>: <code>21</code>. Sirve cuando no te importa de quién es cada valor (sumas, medias, máximos).',
  a_ca:'Sí, amb <code>values()</code>: <code>21</code>. Serveix quan no t’importa de qui és cada valor (sumes, mitjanes, màxims).',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;m.put('Luis',5);yield 4;m.put('Eva',9);yield 5;let s=0;rt.v('suma',0,'int');for(const n of m.values()){yield 6;rt.v('n',n,'Integer');yield 7;s+=n;rt.v('suma',s,'int')}yield 6;rt.drop('n');yield 9;rt.out(s);}},
 {q:'¿Cómo lo muestro ordenado por nombre?',q_ca:'Com ho mostro ordenat per nom?',
  code:`Map<String, Integer> notas = new TreeMap<>();
notas.put("Luis", 5);
notas.put("Eva", 9);
notas.put("Ana", 7);
for (Map.Entry<String, Integer> e : notas.entrySet()) {
    System.out.println(e.getKey() + ": " + e.getValue());
}`,
  a:'Con un <code>TreeMap</code>: las claves salen ordenadas (Ana, Eva, Luis) aunque se hayan añadido en otro orden.',
  a_ca:'Amb un <code>TreeMap</code>: les claus surten ordenades (Ana, Eva, Luis) encara que s’hagin afegit en un altre ordre.',
  run:function*(rt){yield 1;const m=new JMap('TreeMap');rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Luis',5);yield 3;m.put('Eva',9);yield 4;m.put('Ana',7);for(const e of m.entrySet()){yield 5;rt.v('e',e,'Map.Entry<String, Integer>');yield 6;rt.out(e.k+': '+e.v)}yield 5;rt.drop('e');}},
],
'map-null':[
 {q:'¿Y si lo guardo en un Integer en vez de int?',q_ca:'I si el guardo en un Integer en lloc d’int?',
  code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
Integer z = notas.get("Zoe");
System.out.println(z);`,
  a:'No falla: imprime <code>null</code>. Un <code>Integer</code> sí puede valer <code>null</code>; un <code>int</code> no. El problema llegará si después lo usas en una cuenta.',
  a_ca:'No falla: imprimeix <code>null</code>. Un <code>Integer</code> sí que pot valer <code>null</code>; un <code>int</code> no. El problema arribarà si després el fas servir en un càlcul.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;rt.v('z',null,'Integer');yield 4;rt.out('null');}},
 {q:'¿Y si después hago z + 1?',q_ca:'I si després faig z + 1?',
  code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
Integer z = notas.get("Zoe");
int siguiente = z + 1;`,
  a:'<code>NullPointerException</code>: para sumar, Java convierte <code>z</code> a <code>int</code>, y <code>null</code> no se puede convertir.',
  a_ca:'<code>NullPointerException</code>: per sumar, Java converteix <code>z</code> a <code>int</code>, i <code>null</code> no es pot convertir.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;rt.v('z',null,'Integer');yield 4;throw new JavaEx('NullPointerException','Cannot invoke "java.lang.Integer.intValue()" because "z" is null');}},
],
'reto-map':[
 {q:'¿Qué devuelve put?',q_ca:'Què retorna put?',
  code:`Map<String, Integer> m = new HashMap<>();
System.out.println(m.put("b", 1));
System.out.println(m.put("b", 3));`,
  a:'<code>null</code> la primera vez (no había nada) y <code>1</code> la segunda: devuelve el valor que había antes de sustituirlo.',
  a_ca:'<code>null</code> la primera vegada (no hi havia res) i <code>1</code> la segona: retorna el valor que hi havia abans de substituir-lo.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('m',m,'Map<String, Integer>');yield 2;rt.out(String(m.put('b',1)));yield 3;rt.out(String(m.put('b',3)));}},
 {q:'¿Y si hago m.get("z") + 1?',q_ca:'I si faig m.get("z") + 1?',
  code:`Map<String, Integer> m = new HashMap<>();
m.put("a", 2);
m.put("c", m.get("z") + 1);`,
  a:'<code>NullPointerException</code>: la clave <code>"z"</code> no existe, <code>get</code> devuelve <code>null</code> y no se puede sumar.',
  a_ca:'<code>NullPointerException</code>: la clau <code>"z"</code> no existeix, <code>get</code> retorna <code>null</code> i no es pot sumar.',
  run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('m',m,'Map<String, Integer>');yield 2;m.put('a',2);yield 3;throw new JavaEx('NullPointerException','Cannot invoke "java.lang.Integer.intValue()" because the return value of "java.util.Map.get(Object)" is null');}},
],
'queue-paso':[
 {q:'¿Y peek con la cola vacía?',q_ca:'I peek amb la cua buida?',
  code:`Queue<String> cola = new LinkedList<>();
System.out.println(cola.peek());
System.out.println(cola.element());`,
  a:'<code>peek()</code> devuelve <code>null</code>; <code>element()</code> hace lo mismo pero lanza <code>NoSuchElementException</code> si está vacía (como <code>poll</code> y <code>remove</code>).',
  a_ca:'<code>peek()</code> retorna <code>null</code>; <code>element()</code> fa el mateix però llança <code>NoSuchElementException</code> si és buida (com <code>poll</code> i <code>remove</code>).',
  run:function*(rt){yield 1;const c=new JList('LinkedList');rt.v('cola',c,'Queue<String>');yield 2;rt.out('null');yield 3;c.element();}},
 {q:'¿Puedo hacer get(0) en una cola?',q_ca:'Puc fer get(0) en una cua?',
  compile:{line:3,msg:'cannot find symbol\n  symbol:   method get(int)\n  location: variable cola of type Queue<String>'},
  code:`Queue<String> cola = new LinkedList<>();
cola.offer("Ana");
System.out.println(cola.get(0));`,
  a:'No compila: aunque el objeto sea un LinkedList, la variable es <code>Queue</code>, y Queue no tiene <code>get</code>. Para mirar el primero: <code>peek()</code>.',
  a_ca:'No compila: encara que l’objecte sigui un LinkedList, la variable és <code>Queue</code>, i Queue no té <code>get</code>. Per mirar el primer: <code>peek()</code>.',
  run:function*(){}},
 {q:'¿Puede haber repetidos en una cola?',q_ca:'Hi pot haver repetits en una cua?',
  code:`Queue<String> cola = new LinkedList<>();
cola.offer("Ana");
cola.offer("Ana");
System.out.println(cola + " " + cola.size());`,
  a:'Sí: <code>[Ana, Ana] 2</code>. Una cola es una List por dentro: admite repetidos.',
  a_ca:'Sí: <code>[Ana, Ana] 2</code>. Una cua és una List per dins: admet repetits.',
  run:function*(rt){yield 1;const c=new JList('LinkedList');rt.v('cola',c,'Queue<String>');yield 2;c.offer('Ana');yield 3;c.offer('Ana');yield 4;rt.out(jstr(c)+' '+c.size());}},
],
'cuenta-atras':[
 {q:'¿Y si no paso ningún argumento?',q_ca:'I si no passo cap argument?',
  code:`// Ejecutado sin argumentos: args está vacío
int t = Integer.parseInt(args[0]);`,
  a:'<code>ArrayIndexOutOfBoundsException</code>: <code>args</code> está vacío y <code>args[0]</code> no existe. Antes conviene comprobar <code>args.length &gt; 0</code>.',
  a_ca:'<code>ArrayIndexOutOfBoundsException</code>: <code>args</code> és buit i <code>args[0]</code> no existeix. Abans convé comprovar <code>args.length &gt; 0</code>.',
  run:function*(rt){rt.v('args',new JArray(0,[],'String'),'String[]');yield 2;throw new JavaEx('ArrayIndexOutOfBoundsException','Index 0 out of bounds for length 0');}},
 {q:'¿Y si el argumento no es un número?',q_ca:'I si l’argument no és un número?',
  code:`// Ejecutado con el argumento "cinco"
int t = Integer.parseInt(args[0]);`,
  a:'<code>NumberFormatException</code>: <code>parseInt</code> solo entiende textos con cifras. Pasa lo mismo con <code>Scanner.nextInt()</code> (<code>InputMismatchException</code>) si el usuario escribe letras.',
  a_ca:'<code>NumberFormatException</code>: <code>parseInt</code> només entén textos amb xifres. Passa el mateix amb <code>Scanner.nextInt()</code> (<code>InputMismatchException</code>) si l’usuari escriu lletres.',
  run:function*(rt){rt.v('args',new JArray(1,['cinco'],'String'),'String[]');yield 2;throw new JavaEx('NumberFormatException','For input string: "cinco"');}},
],
});
