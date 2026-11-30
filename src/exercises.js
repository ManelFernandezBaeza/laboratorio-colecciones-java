/* ===== Ejercicios (código mostrado + programa que simula su ejecución) ===== */
const q=s=>'"'+s+'"';
const L=(...xs)=>new JList('ArrayList',xs);
const EX=[
/* ---------- Por qué colecciones ---------- */
{id:'inicio',kind:'inicio',group:'Empieza aquí',title:'Cómo funciona esta web',desc:'Qué es cada parte de la web y por qué está hecha así.',variants:[{code:''}]},
{id:'array-fijo',group:'Por qué colecciones',title:'El array se queda corto',
 desc:'Un array tiene tamaño fijo, decidido al crearlo. ¿Qué pasa al guardar un cuarto nombre?',bp:[6],
 why:'nombres tiene 3 posiciones (0, 1 y 2). Escribir en la posición 3 lanza ArrayIndexOutOfBoundsException y el programa se detiene: "Fin" nunca se imprime.',
 variants:[{code:`String[] nombres = new String[3];
nombres[0] = "Ana";
nombres[1] = "Luis";
nombres[2] = "Eva";
System.out.println(nombres.length);
nombres[3] = "Leo";   // ¿cabe?
System.out.println("Fin");`,
 run:function*(rt){yield 1;const a=new JArray(3,null,'String');rt.v('nombres',a,'String[]');rt.note('Se crean 3 huecos, todos a null');
  yield 2;a.set(0,'Ana');yield 3;a.set(1,'Luis');yield 4;a.set(2,'Eva');rt.note('El array ya está lleno');
  yield 5;rt.out(a.length);yield 6;a.set(3,'Leo');yield 7;rt.out(T('Fin'));}}]},
{id:'arraylist-crece',group:'Por qué colecciones',title:'ArrayList crece sola',
 desc:'El mismo problema con una colección: añadir, borrar y ordenar en una línea cada uno.',bp:[5],
 why:'ArrayList amplía su array interno cuando hace falta. remove("Luis") busca el objeto y lo quita; Collections.sort ordena alfabéticamente.',
 variants:[{code:`List<String> nombres = new ArrayList<>();
nombres.add("Ana");
nombres.add("Luis");
nombres.add("Eva");
nombres.add("Leo");        // sin problema
nombres.remove("Luis");    // borrar: 1 línea
Collections.sort(nombres); // ordenar: 1 línea
System.out.println(nombres);`,
 run:function*(rt){yield 1;const l=new JList();rt.v('nombres',l,'List<String>');rt.note('Lista vacía: size() = 0');
  for(const [i,n] of [[2,'Ana'],[3,'Luis'],[4,'Eva'],[5,'Leo']]){yield i;rt.note(`add(${q(n)}) → ${l.add(n)}, size() = ${l.size()}`)}
  yield 6;rt.note('remove("Luis") → '+l.remove('Luis')+': Eva y Leo se desplazan una posición');
  yield 7;Collections.sort(l);rt.note('Ordenada por orden natural (alfabético)');yield 8;rt.out(l);}}]},
/* ---------- Genéricos y Collection ---------- */
{id:'mapa',kind:'mapa',group:'Interfaces y genéricos',title:'El mapa de las colecciones',
 desc:'Toda la familia de colecciones de un vistazo. Pulsa una interfaz para ver su fila en la tabla, o una implementación para ir a su ejercicio.',variants:[{code:''}]},
{id:'metodos',kind:'metodos',group:'Interfaces y genéricos',title:'Métodos de cada interfaz',
 desc:'Chuleta: qué métodos tiene cada interfaz, qué devuelven y un ejemplo de uso. Las de abajo heredan los de Collection.',variants:[{code:''}]},
{id:'reto-elegir',kind:'quiz',group:'Interfaces y genéricos',title:'Reto: ¿qué colección uso?',reto:true,
 desc:'Para cada situación, elige la colección más adecuada. Piensa: ¿puede repetirse?, ¿importa el orden?, ¿busco por una clave?',variants:[{code:''}]},
{id:'declara-interfaz',group:'Interfaces y genéricos',title:'Declara con la interfaz',
 desc:'Cambia solo la implementación (pestañas 1 y 2) o solo la interfaz (pestaña 3) y observa qué pasa.',bp:[],
 why:'Con List da igual crear un ArrayList o un LinkedList: el programa hace lo mismo. Pero si declaras la variable como Collection, solo puedes usar los métodos de Collection, y Collection no tiene get(i) porque no todas las colecciones tienen posiciones (un Set no las tiene). La interfaz decide QUÉ puedes hacer; la implementación, CÓMO se guarda.',
 variants:[
 ...['ArrayList','LinkedList'].map(impl=>({label:'List = new '+impl,code:`List<String> l = new ${impl}<>();
l.add("Ana");
l.add("Luis");
System.out.println(l.get(0));
System.out.println(l);`,
 run:function*(rt){yield 1;const l=new JList(impl);rt.v('l',l,'List<String>');rt.note('La variable es de tipo List; el objeto es un '+impl);yield 2;l.add('Ana');yield 3;l.add('Luis');
  yield 4;rt.out(l.get(0));rt.note('get(0) existe porque List lo define');yield 5;rt.out(l);}})),
 {label:'Collection = new ArrayList',compile:{line:4,msg:'cannot find symbol\n  symbol:   method get(int)\n  location: variable c of type Collection<String>'},code:`Collection<String> c = new ArrayList<>();
c.add("Ana");
c.add("Luis");
System.out.println(c.get(0));   // ¿existe get en Collection?
System.out.println(c);`,run:function*(){}},
 {label:'Collection (corregido)',code:`Collection<String> c = new ArrayList<>();
c.add("Ana");
c.add("Luis");
System.out.println(c.contains("Ana"));   // contains sí está en Collection
System.out.println(c);`,
 run:function*(rt){yield 1;const c=new JList();rt.v('c',c,'Collection<String>');rt.note('Solo se pueden usar los métodos de Collection');yield 2;c.add('Ana');yield 3;c.add('Luis');yield 4;rt.out(c.contains('Ana'));yield 5;rt.out(c);}}]},
{id:'genericos',group:'Interfaces y genéricos',title:'Tipos genéricos',
 desc:'Compara una colección sin tipo con una ArrayList<Integer>. Cambia de pestaña y ejecuta cada versión.',bp:[],
 why:'Sin genéricos todo es Object: el error de tipos solo aparece al ejecutar (ClassCastException). Con <Integer> el compilador lo detecta antes y además no hace falta casting.',
 variants:[
 {label:'Sin genéricos',code:`ArrayList lista = new ArrayList();   // sin tipo
lista.add(7);
lista.add("hola");                   // ¡mezcla tipos!
int total = ((Integer) lista.get(0)).intValue();
System.out.println(total);
int otro = ((Integer) lista.get(1)).intValue();
System.out.println(otro);`,
 run:function*(rt){yield 1;const l=new JList();rt.v('lista',l,'ArrayList');yield 2;l.add(7);rt.note('add(7) → true (se guarda como Object)');
  yield 3;l.add('hola');rt.note('Se acepta: el compilador no sabe qué tipo debería tener');
  yield 4;rt.v('total',l.get(0),'int');rt.note('Casting a Integer: correcto, era un 7');yield 5;rt.out(7);
  yield 6;throw new JavaEx('ClassCastException','class java.lang.String cannot be cast to class java.lang.Integer');}},
 {label:'Con genéricos',compile:{line:3,msg:'incompatible types: String cannot be converted to Integer'},code:`ArrayList<Integer> lista = new ArrayList<Integer>();
lista.add(7);
lista.add("hola");          // ERROR de compilación
int total = lista.get(0);   // sin casting
System.out.println(total);`,run:function*(){}},
 {label:'Corregido',code:`ArrayList<Integer> lista = new ArrayList<>();
lista.add(7);
lista.add(35);
int total = lista.get(0) + lista.get(1);   // sin casting
System.out.println(total);`,
 run:function*(rt){yield 1;const l=new JList();rt.v('lista',l,'ArrayList<Integer>');rt.note('El operador diamante <> deduce <Integer>');yield 2;l.add(7);yield 3;l.add(35);
  yield 4;rt.v('total',l.get(0)+l.get(1),'int');rt.note('get() ya devuelve Integer: se suma sin casting');yield 5;rt.out(42);}}]},
{id:'collection-paso',group:'Interfaces y genéricos',title:'Collection paso a paso',
 desc:'Los métodos básicos de toda Collection: add, size, contains, remove, isEmpty y clear.',bp:[6],
 why:'println de una colección muestra sus elementos entre [ ]. isEmpty() solo es true tras clear().',
 variants:[{code:`Collection<String> colores = new ArrayList<>();
colores.add("rojo");                 // añade y devuelve true
colores.add("verde");
colores.add("azul");
System.out.println(colores.size());             // ¿cuántos?
System.out.println(colores.contains("verde")); // ¿está?
colores.remove("verde");             // lo quita
System.out.println(colores);
System.out.println(colores.isEmpty());
colores.clear();                     // la vacía entera
System.out.println(colores.isEmpty());`,
 run:function*(rt){yield 1;const c=new JList();rt.v('colores',c,'Collection<String>');
  for(const [i,n] of [[2,'rojo'],[3,'verde'],[4,'azul']]){yield i;rt.note(`add(${q(n)}) → ${c.add(n)}`)}
  yield 5;rt.out(c.size());rt.note('size() → 3');yield 6;rt.out(c.contains('verde'));rt.note('contains("verde") → true');
  yield 7;rt.note('remove("verde") → '+c.remove('verde'));yield 8;rt.out(c);yield 9;rt.out(c.isEmpty());
  yield 10;c.clear();rt.note('clear(): size() = 0');yield 11;rt.out(c.isEmpty());}}]},
/* ---------- Recorrer ---------- */
{id:'recorrer',group:'Recorrer una colección',title:'for-each o Iterator',
 desc:'Dos formas de recorrer. Mira la variable it en la versión Iterator: el cursor avanza con cada next().',bp:[],
 why:'Las dos imprimen lo mismo. for-each usa un Iterator por dentro sin que lo veas; el Iterator explícito sirve para borrar mientras recorres.',
 variants:[
 {label:'for-each',code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
for (String n : nombres) {
    System.out.println(n);
}`,
 run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('nombres',l,'List<String>');const it=l.iterator();
  while(true){yield 2;if(!it.hasNext()){rt.drop('n');rt.note('No quedan elementos: sale del bucle');break}const n=it.next();rt.v('n',n,'String');rt.note('n = '+q(n));yield 3;rt.out(n);}}},
 {label:'Iterator',code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
Iterator<String> it = nombres.iterator();
while (it.hasNext()) {
    String n = it.next();
    System.out.println(n);
}`,
 run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('nombres',l,'List<String>');yield 2;const it=l.iterator();rt.v('it',it,'Iterator<String>');rt.note('El cursor empieza antes del primer elemento');
  while(true){yield 3;const h=it.hasNext();rt.note('hasNext() → '+h);if(!h){rt.drop('n');break}yield 4;const n=it.next();rt.v('n',n,'String');rt.note('next() devuelve '+q(n)+' y avanza el cursor');yield 5;rt.out(n);}}}]},
{id:'borrar-recorriendo',group:'Recorrer una colección',title:'Borrar mientras recorres',
 desc:'Queremos quitar los nombres que empiezan por L. Ejecuta la versión incorrecta y observa el iterador oculto del for-each.',bp:[4],
 why:'El for-each recuerda cuántas modificaciones esperaba. Al borrar con nombres.remove() la lista cambia a sus espaldas y el siguiente next() lanza ConcurrentModificationException. it.remove() borra a través del propio iterador y lo mantiene sincronizado.',
 variants:[
 {label:'Incorrecto',code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva", "Leo"));
for (String n : nombres) {
    if (n.startsWith("L"))
        nombres.remove(n);    // ¡MAL!
}
System.out.println(nombres);`,
 ps:['nombres ← ["Ana", "Luis", "Eva", "Leo"]', 'PARA CADA n EN nombres HACER', '    SI n empieza por "L" ENTONCES', '        borrar n de nombres          // ¡MAL! mientras se recorre', 'FIN PARA', 'escribir nombres'],
 ps_ca:['nombres ← ["Ana", "Luis", "Eva", "Leo"]', 'PER CADA n A nombres FER', '    SI n comença per "L" LLAVORS', '        esborrar n de nombres        // MALAMENT! mentre es recorre', 'FI PER', 'escriure nombres'],
 run:function*(rt){yield 1;const l=L('Ana','Luis','Eva','Leo');rt.v('nombres',l,'List<String>');const it=l.iterator();rt.v('(iterador del for)',it,'Iterator oculto');
  while(true){yield 2;if(!it.hasNext()){rt.drop('n');break}const n=it.next();rt.v('n',n,'String');yield 3;const b=n.startsWith('L');rt.note(q(n)+'.startsWith("L") → '+b);
   if(b){yield 4;l.remove(n);rt.note('La lista ha cambiado sin que el iterador lo sepa');}}
  yield 6;rt.out(l);}},
 {label:'Correcto: Iterator',code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva", "Leo"));
Iterator<String> it = nombres.iterator();
while (it.hasNext()) {
    if (it.next().startsWith("L"))
        it.remove();   // borra el último next()
}
System.out.println(nombres);`,
 ps:['nombres ← ["Ana", "Luis", "Eva", "Leo"]', 'it ← iterador de nombres', 'MIENTRAS it tiene siguiente HACER', '    SI siguiente de it empieza por "L" ENTONCES', '        borrar el actual a través de it', 'FIN MIENTRAS', 'escribir nombres'],
 ps_ca:['nombres ← ["Ana", "Luis", "Eva", "Leo"]', 'it ← iterador de nombres', 'MENTRE it té següent FER', '    SI següent de it comença per "L" LLAVORS', "        esborrar l'actual a través de it", 'FI MENTRE', 'escriure nombres'],
 run:function*(rt){yield 1;const l=L('Ana','Luis','Eva','Leo');rt.v('nombres',l,'List<String>');yield 2;const it=l.iterator();rt.v('it',it,'Iterator<String>');
  while(true){yield 3;if(!it.hasNext()){rt.note('hasNext() → false');break}yield 4;const n=it.next();const b=n.startsWith('L');rt.note('next() → '+q(n)+', startsWith("L") → '+b);
   if(b){yield 5;it.remove();rt.note(q(n)+' borrado a través del iterador: sigue sincronizado');}}
  yield 7;rt.out(l);}},
 {label:'Atajo: removeIf',code:`List<String> nombres = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva", "Leo"));
nombres.removeIf(n -> n.startsWith("L"));
System.out.println(nombres);`,
 ps:['nombres ← ["Ana", "Luis", "Eva", "Leo"]', 'borrar de nombres los que empiezan por "L"', 'escribir nombres'],
 ps_ca:['nombres ← ["Ana", "Luis", "Eva", "Leo"]', 'esborrar de nombres els que comencen per "L"', 'escriure nombres'],
 run:function*(rt){yield 1;const l=L('Ana','Luis','Eva','Leo');rt.v('nombres',l,'List<String>');yield 2;l.removeIf(n=>n.startsWith('L'));rt.note('removeIf (Java 8) recorre y borra con un Iterator por dentro');yield 3;rt.out(l);}}]},
/* ---------- Set ---------- */
{id:'cme-contadores',kind:'cme',group:'Recorrer una colección',title:'Por qué salta la excepción',
 desc:'El mismo bucle del ejercicio anterior, pero viendo los dos contadores internos. Avanza paso a paso y compara las dos versiones.',variants:[{code:''}]},
{id:'set-invitados',group:'Set',title:'Un conjunto sin duplicados',
 desc:'add() devuelve un boolean: false si el elemento ya estaba.',bp:[4],
 why:'El segundo add("Ana") devuelve false y no cambia nada, por eso size() es 2.',
 variants:[{code:`Set<String> invitados = new HashSet<>();
invitados.add("Ana");    // true → entra
invitados.add("Luis");   // true → entra
invitados.add("Ana");    // false → ya estaba
System.out.println(invitados.size());
System.out.println(invitados);`,
 run:function*(rt){yield 1;const s=new JSet('HashSet');rt.v('invitados',s,'Set<String>');
  for(const [i,n] of [[2,'Ana'],[3,'Luis'],[4,'Ana']]){yield i;const r=s.add(n);rt.note(`add(${q(n)}) → ${r}`+(r?': entra':': ya estaba, no se añade'))}
  yield 5;rt.out(s.size());yield 6;rt.out(s);}}]},
{id:'set-orden',group:'Set',title:'Mismo código, distinto orden',
 desc:'Cambia la implementación con las pestañas y compara el orden de la salida.',bp:[],
 why:'HashSet: orden de su tabla hash (impredecible, la más rápida). LinkedHashSet: orden de inserción. TreeSet: orden natural, siempre ordenado. En las tres el segundo "Pera" no entra.',
 variants:['HashSet','LinkedHashSet','TreeSet'].map(impl=>({label:impl,code:`Set<String> conjunto = new ${impl}<>();
String[] frutas = {"Pera", "Manzana", "Kiwi", "Uva", "Pera"};
for (String f : frutas) {
    conjunto.add(f);
}
System.out.println(conjunto);`,
 run:function*(rt){yield 1;const s=new JSet(impl);rt.v('conjunto',s,'Set<String>');yield 2;const fr=new JArray(0,['Pera','Manzana','Kiwi','Uva','Pera'],'String');rt.v('frutas',fr,'String[]');
  for(const f of fr.a){yield 3;rt.v('f',f,'String');yield 4;rt.note(`add(${q(f)}) → ${s.add(f)}`)}yield 3;rt.drop('f');yield 6;rt.out(s);}}))},
{id:'hash-dentro',kind:'hash',group:'Set',title:'Por dentro de HashSet',
 desc:'Añade las frutas una a una y mira en qué caja cae cada una. También puedes probar con tus propias palabras.',variants:[{code:''}]},
{id:'set-repetidas',group:'Set',title:'Detectar palabras repetidas',
 desc:'El programa recibe las palabras por args. Cambia los argumentos y vuelve a ejecutar.',args:'yo vine vi yo vi venci',bp:[5],
 why:'!vistas.add(p) es true justo cuando p ya estaba: así se detectan las repetidas en una sola llamada. El orden final es el de la tabla hash.',
 variants:[{code:`Set<String> vistas = new HashSet<>();
for (String p : args) {
    // add() devuelve false si ya estaba
    if (!vistas.add(p)) {
        System.out.println("Repetida: " + p);
    }
}
System.out.println(vistas.size() + " distintas: " + vistas);`,
 ps:['vistas ← nuevo Conjunto de Textos', 'PARA CADA p EN args HACER', '    // añadir devuelve FALSO si ya estaba', '    SI NO añadir p a vistas ENTONCES', '        escribir "Repetida: ", p', '    FIN SI', 'FIN PARA', 'escribir tamaño de vistas, " distintas: ", vistas'],
 ps_ca:['vistas ← nou Conjunt de Textos', 'PER CADA p A args FER', '    // afegir retorna FALS si ja hi era', '    SI NO afegir p a vistas LLAVORS', '        escriure "Repetida: ", p', '    FI SI', 'FI PER', 'escriure mida de vistas, " diferents: ", vistas'],
 run:function*(rt){const A=new JArray(0,rt.args,'String');rt.v('args',A,'String[]');yield 1;const s=new JSet();rt.v('vistas',s,'Set<String>');
  for(const p of A.a){yield 2;rt.v('p',p,'String');yield 4;const r=s.add(p);rt.note(`add(${q(p)}) → ${r}`+(r?'':' → es repetida'));if(!r){yield 5;rt.out(T('Repetida: ')+p)}}
  yield 2;rt.drop('p');yield 8;rt.out(s.size()+T(' distintas: ')+jstr(s));}}]},
{id:'copiar-coleccion',group:'Set',prof:true,title:'Copiar una colección en otra',
 desc:'Una lista con números repetidos se copia en un Set usando su constructor. Cambia la implementación con las pestañas.',bp:[3],
 why:'Todas las colecciones tienen un constructor que recibe otra colección y copia sus elementos. Al copiar una List en un Set, los duplicados desaparecen solos: HashSet no garantiza el orden, LinkedHashSet mantiene el de la lista y TreeSet los ordena. La lista original no cambia.',
 variants:['HashSet','LinkedHashSet','TreeSet'].map(impl=>({label:impl,code:`List<Integer> nums = new ArrayList<>(Arrays.asList(7, 3, 7, 1, 3, 9));
System.out.println(nums);
Set<Integer> sinRepes = new ${impl}<>(nums);   // copia y quita duplicados
System.out.println(sinRepes);
System.out.println(nums.size() + " → " + sinRepes.size());`,
 run:function*(rt){yield 1;const l=L(7,3,7,1,3,9);rt.v('nums',l,'List<Integer>');yield 2;rt.out(l);
  yield 3;const s=new JSet(impl);for(const x of l.a)s.add(x);rt.v('sinRepes',s,'Set<Integer>');rt.note(T('El constructor recorre nums y añade cada elemento: los repetidos no entran'));
  yield 4;rt.out(s);yield 5;rt.out(l.size()+' → '+s.size());}}))},
{id:'set-unicas',group:'Set',title:'Separar únicas y repetidas',
 desc:'Dos conjuntos y una diferencia de conjuntos con removeAll.',args:'yo vine vi yo vi venci',bp:[8],
 why:'unicas acaba con todas las palabras distintas; removeAll(repes) le quita las que aparecieron más de una vez.',
 variants:[{code:`Set<String> unicas = new HashSet<>();
Set<String> repes = new HashSet<>();
for (String p : args) {
    if (!unicas.add(p)) {   // ya estaba
        repes.add(p);       // → es repetida
    }
}
unicas.removeAll(repes);    // diferencia de conjuntos
System.out.println("Sin repetir: " + unicas);
System.out.println("Repetidas:   " + repes);`,
 ps:['unicas ← nuevo Conjunto de Textos', 'repes ← nuevo Conjunto de Textos', 'PARA CADA p EN args HACER', '    SI NO añadir p a unicas ENTONCES     // ya estaba', '        añadir p a repes', '    FIN SI', 'FIN PARA', 'quitar de unicas todo lo que está en repes', 'escribir "Sin repetir: ", unicas', 'escribir "Repetidas: ", repes'],
 ps_ca:['unicas ← nou Conjunt de Textos', 'repes ← nou Conjunt de Textos', 'PER CADA p A args FER', '    SI NO afegir p a unicas LLAVORS     // ja hi era', '        afegir p a repes', '    FI SI', 'FI PER', "treure d'unicas tot el que hi ha a repes", 'escriure "Sense repetir: ", unicas', 'escriure "Repetides: ", repes'],
 run:function*(rt){const A=new JArray(0,rt.args,'String');rt.v('args',A,'String[]');yield 1;const u=new JSet();rt.v('unicas',u,'Set<String>');yield 2;const r=new JSet();rt.v('repes',r,'Set<String>');
  for(const p of A.a){yield 3;rt.v('p',p,'String');yield 4;const ok=u.add(p);rt.note(`unicas.add(${q(p)}) → ${ok}`);if(!ok){yield 5;rt.note(`repes.add(${q(p)}) → ${r.add(p)}`)}}
  yield 3;rt.drop('p');yield 8;u.removeAll(r);rt.note('Quita de unicas todo lo que está en repes');yield 9;rt.out(T('Sin repetir: ')+jstr(u));yield 10;rt.out(T('Repetidas:   ')+jstr(r));}}]},
{id:'reto-set',group:'Set',title:'Reto: ¿qué imprime?',reto:true,
 desc:'Escribe tu predicción para cada implementación antes de ejecutar.',bp:[],
 why:'Los String se ordenan como en un diccionario, carácter a carácter: "10" va antes que "9" porque "1" < "9". Con TreeSet<Integer> el orden es numérico.',
 variants:[['HashSet','String'],['LinkedHashSet','String'],['TreeSet','String'],['TreeSet','Integer']].map(([impl,t])=>{const vs=['10','9','100','2'].map(x=>t==='String'?x:Number(x));const lit=x=>t==='String'?q(x):x;
 return {label:impl+(t==='Integer'?'<Integer>':''),code:`Set<${t}> s = new ${impl}<>();
${vs.map(x=>`s.add(${lit(x)});`).join('\n')}
System.out.println(s);`,
 run:function*(rt){yield 1;const s=new JSet(impl);rt.v('s',s,`Set<${t}>`);for(let i=0;i<4;i++){yield i+2;s.add(vs[i])}yield 6;rt.out(s);}}})},
/* ---------- List ---------- */
{id:'list-metodos',group:'List',title:'Todo gira alrededor del índice',
 desc:'Los métodos que List añade a Collection. Cada línea parte de cómo dejó la lista la anterior.',bp:[4],
 why:'set devuelve el valor que había antes; remove(int) devuelve el elemento quitado; indexOf devuelve -1 si no está; subList es una vista, no una copia.',
 variants:[{code:`List<String> l = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
System.out.println(l.get(1));
System.out.println(l.set(1, "Leo"));
l.add(0, "Bea");
System.out.println(l.remove(0));
System.out.println(l.indexOf("Eva"));
System.out.println(l.indexOf("Zoe"));
List<String> sub = l.subList(0, 2);
System.out.println(sub);`,
 run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('l',l,'List<String>');yield 2;rt.out(l.get(1));rt.note('get(1) → "Luis"');
  yield 3;const o=l.set(1,'Leo');rt.out(o);rt.note('set(1, "Leo") devuelve el valor antiguo: "Luis"');yield 4;l.addAt(0,'Bea');rt.note('add(0, "Bea"): el resto se desplaza a la derecha');
  yield 5;rt.out(l.removeAt(0));rt.note('remove(0) quita y devuelve "Bea"');yield 6;rt.out(l.indexOf('Eva'));yield 7;rt.out(l.indexOf('Zoe'));rt.note('"Zoe" no está → -1');
  yield 8;rt.v('sub',l.subList(0,2),'List<String>');rt.note('Vista de las posiciones 0 y 1 (el 2 no se incluye)');yield 9;rt.out(l.subList(0,2));}}]},
{id:'ejemplo-arraylist',group:'List',title:'EjemploArrayList',
 desc:'Añade los argumentos, baraja con semilla 42 y accede por posición. Prueba con LinkedList y Vector, o deja args vacío.',args:'uno dos tres cuatro',bp:[8],
 why:'La salida no cambia con LinkedList ni con Vector: las tres implementan List. Cambia cómo se guardan los datos, no lo que hace el programa. Con args vacío, get(0) lanza IndexOutOfBoundsException.',
 variants:['ArrayList','LinkedList','Vector'].map(impl=>({label:impl,code:`List<String> lista = new ${impl}<>();
for (String a : args) {
    lista.add(a);            // añade al final
}
System.out.println(lista);   // orden de inserción
// Baraja la lista. La semilla 42 hace que
// salga siempre igual (útil para probar)
Collections.shuffle(lista, new Random(42));
System.out.println(lista);
// Acceso por posición
System.out.println("Primera: " + lista.get(0));`,
 run:function*(rt){const A=new JArray(0,rt.args,'String');rt.v('args',A,'String[]');yield 1;const l=new JList(impl);rt.v('lista',l,'List<String>');
  for(const a of A.a){yield 2;rt.v('a',a,'String');yield 3;l.add(a)}yield 2;rt.drop('a');yield 5;rt.out(l);
  yield 8;Collections.shuffle(l,new JRandom(42));rt.note('Barajada con java.util.Random(42): siempre el mismo orden');yield 9;rt.out(l);yield 11;rt.out(T('Primera: ')+l.get(0));}}))},
{id:'cine-tren',kind:'cinetren',group:'List',title:'ArrayList o LinkedList: el cine y el tren',desc:'La misma operación en las dos listas: cuántos pasos necesita cada una y cuándo conviene cada una.',variants:[{code:''}]},
{id:'trampa-remove',group:'List',title:'Trampa: remove(int) o remove(Object)',
 desc:'En una List<Integer>, remove(1) no borra el número 1.',bp:[2],
 why:'remove(1) recibe un int y lo interpreta como posición. Para borrar un valor hay que pasar un objeto: Integer.valueOf(30).',
 variants:[{code:`List<Integer> nums = new ArrayList<>(Arrays.asList(10, 20, 30, 40));
nums.remove(1);                   // ¿posición o valor?
System.out.println(nums);
nums.remove(Integer.valueOf(30)); // borra el VALOR 30
System.out.println(nums);`,
 run:function*(rt){yield 1;const l=L(10,20,30,40);rt.v('nums',l,'List<Integer>');yield 2;l.removeAt(1);rt.note('remove(int): borra la POSICIÓN 1, que contenía 20');yield 3;rt.out(l);
  yield 4;l.remove(30);rt.note('remove(Object): busca el valor 30 y lo borra');yield 5;rt.out(l);}}]},
{id:'aslist-fija',group:'List',title:'Trampa: Arrays.asList es de tamaño fijo',
 desc:'Se puede modificar un elemento, pero no añadir ni quitar.',bp:[],
 why:'Arrays.asList envuelve un array: set funciona, add y remove lanzan UnsupportedOperationException. La solución es copiarla en una ArrayList nueva.',
 variants:[
 {label:'Arrays.asList',code:`List<String> fija = Arrays.asList("x", "y");
fija.set(0, "X");   // se puede
System.out.println(fija);
fija.add("z");      // ¿y esto?
System.out.println(fija);`,
 run:function*(rt){yield 1;const l=asList('x','y');rt.v('fija',l,'List<String>');rt.note('Lista respaldada por un array de 2 posiciones');yield 2;l.set(0,'X');yield 3;rt.out(l);yield 4;l.add('z');yield 5;rt.out(l);}},
 {label:'Solución',code:`List<String> libre = new ArrayList<>(Arrays.asList("x", "y"));
libre.set(0, "X");
System.out.println(libre);
libre.add("z");     // ahora sí
System.out.println(libre);`,
 run:function*(rt){yield 1;const l=L('x','y');rt.v('libre',l,'List<String>');rt.note('Copia en una ArrayList normal');yield 2;l.set(0,'X');yield 3;rt.out(l);yield 4;l.add('z');yield 5;rt.out(l);}}]},
{id:'reto-list',group:'List',title:'Reto: piensa antes de ejecutar',reto:true,
 desc:'¿Qué imprime? Escribe la salida exacta y comprueba.',bp:[],
 why:'remove(1) quita la posición 1 (el 6) → [5, 7]. add(0, 9) inserta delante → [9, 5, 7]. El 7 está en la posición 2.',
 variants:[{code:`List<Integer> l = new ArrayList<>(Arrays.asList(5, 6, 7));
l.remove(1);
l.add(0, 9);
System.out.println(l + " " + l.indexOf(7));`,
 run:function*(rt){yield 1;const l=L(5,6,7);rt.v('l',l,'List<Integer>');yield 2;l.removeAt(1);rt.note('remove(1) es remove(int): quita la posición 1');yield 3;l.addAt(0,9);yield 4;rt.out(jstr(l)+' '+l.indexOf(7));}}]},
/* ---------- Collections ---------- */
{id:'collections-numeros',group:'La clase Collections',title:'Algoritmos sobre una lista',
 desc:'sort, binarySearch, reverse, rotate, swap, max y fill aplicados uno tras otro.',bp:[5],
 why:'binarySearch solo es fiable si la lista está ordenada, por eso va justo después de sort. rotate(n, 2) desplaza todo dos posiciones a la derecha y los últimos pasan al principio.',
 variants:[{code:`List<Integer> n = new ArrayList<>(Arrays.asList(5, 2, 8, 1, 9));
Collections.sort(n);
int pos = Collections.binarySearch(n, 8);
Collections.reverse(n);
Collections.rotate(n, 2);
Collections.swap(n, 0, 4);
int mayor = Collections.max(n);
Collections.fill(n, 0);
System.out.println(n + " pos=" + pos + " mayor=" + mayor);`,
 run:function*(rt){yield 1;const n=L(5,2,8,1,9);rt.v('n',n,'List<Integer>');yield 2;Collections.sort(n);rt.note('Orden ascendente');
  yield 3;const p=Collections.binarySearch(n,8);rt.v('pos',p,'int');rt.note('El 8 está en la posición '+p);yield 4;Collections.reverse(n);rt.note('Invierte el orden');
  yield 5;Collections.rotate(n,2);rt.note('Cada elemento avanza 2 posiciones; 2 y 1 dan la vuelta al principio');yield 6;Collections.swap(n,0,4);rt.note('Intercambia las posiciones 0 y 4');
  yield 7;const m=Collections.max(n);rt.v('mayor',m,'int');yield 8;Collections.fill(n,0);rt.note('Todos los elementos pasan a 0; el tamaño no cambia');yield 9;rt.out(jstr(n)+' pos='+p+' mayor='+m);}}]},
{id:'collections-texto',group:'La clase Collections',title:'replaceAll y frequency',
 desc:'Sustituir todas las apariciones de un valor y contarlas.',bp:[],
 why:'replaceAll cambia cada "sol" por "estrella"; frequency cuenta cuántas veces aparece un valor.',
 variants:[{code:`List<String> p = new ArrayList<>(Arrays.asList("sol", "luna", "sol", "mar"));
Collections.replaceAll(p, "sol", "estrella");
int veces = Collections.frequency(p, "estrella");
System.out.println(p + " " + veces);`,
 run:function*(rt){yield 1;const p=L('sol','luna','sol','mar');rt.v('p',p,'List<String>');yield 2;Collections.replaceAll(p,'sol','estrella');rt.note('replaceAll → true (había al menos uno)');
  yield 3;const v=Collections.frequency(p,'estrella');rt.v('veces',v,'int');yield 4;rt.out(jstr(p)+' '+v);}}]}
,
/* ---------- Colecciones (II): Map ---------- */
{id:'map-paso',part:'II',group:'Map',title:'Map paso a paso',
 desc:'Un mapa de países y capitales: añadir, consultar, sustituir y borrar parejas clave → valor.',bp:[6],
 why:'put con una clave nueva añade la pareja y devuelve null; con una clave que ya existe sustituye el valor y devuelve el antiguo ("Roma"). get devuelve null si la clave no está. Un Map no tiene claves repetidas, pero los valores sí pueden repetirse.',
 variants:[{code:`Map<String, String> capitales = new HashMap<>();
capitales.put("España", "Madrid");
capitales.put("Francia", "París");
capitales.put("Italia", "Roma");
System.out.println(capitales.get("Francia"));
System.out.println(capitales.put("Italia", "ROMA"));  // clave repetida
System.out.println(capitales.get("Japón"));           // no está
System.out.println(capitales.containsKey("España"));
capitales.remove("Francia");
System.out.println(capitales.size() + " " + capitales);`,
 run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('capitales',m,'Map<String, String>');rt.note(T('Mapa vacío: cada entrada será una pareja clave → valor'));
  for(const [i,k,v] of [[2,'España','Madrid'],[3,'Francia','París'],[4,'Italia','Roma']]){yield i;m.put(k,v);rt.note(`put(${q(k)}, ${q(v)}) → null`+T(': clave nueva, se añade'))}
  yield 5;rt.out(m.get('Francia'));rt.note(T('get busca por la clave y devuelve su valor'));
  yield 6;const o=m.put('Italia','ROMA');rt.out(o);rt.note(T('La clave ya existía: sustituye el valor y devuelve el antiguo'));
  yield 7;rt.out(m.get('Japón'));rt.note(T('La clave no está: get devuelve null'));
  yield 8;rt.out(m.containsKey('España'));yield 9;m.remove('Francia');rt.note(T('remove borra la pareja entera (clave y valor)'));
  yield 10;rt.out(m.size()+' '+jstr(m));}}]},
{id:'map-frecuencia',part:'II',group:'Map',title:'Contar palabras',
 desc:'El ejemplo Frecuencia: cuenta cuántas veces aparece cada argumento. Compara HashMap, TreeMap y LinkedHashMap, y la versión con getOrDefault.',args:'yo vine vi yo vi venci',bp:[4],
 why:'Es el patrón «actualizar un valor»: se lee el valor actual con get y se vuelve a guardar con put. Si get devuelve null, es la primera vez. El orden de salida funciona igual que en los Set: HashMap, el de su tabla; TreeMap, alfabético; LinkedHashMap, el de aparición. getOrDefault hace lo mismo en una línea.',
 variants:[...['HashMap','TreeMap','LinkedHashMap'].map(impl=>({label:impl,code:`Map<String, Integer> m = new ${impl}<>();
for (String a : args) {
    Integer f = m.get(a);
    m.put(a, (f == null) ? 1 : f + 1);
}
System.out.println(m.size() + " palabras distintas:");
System.out.println(m);`,
 ps:['m ← nuevo Mapa de Texto → Entero', 'PARA CADA a EN args HACER', '    f ← m[a]                 // NULO si a no está', '    SI f es NULO ENTONCES m[a] ← 1 SINO m[a] ← f + 1', 'FIN PARA', 'escribir tamaño de m, " palabras distintas:"', 'escribir m'],
 ps_ca:['m ← nou Mapa de Text → Enter', 'PER CADA a A args FER', '    f ← m[a]                 // NUL si a no hi és', '    SI f és NUL LLAVORS m[a] ← 1 SINÓ m[a] ← f + 1', 'FI PER', 'escriure mida de m, " paraules diferents:"', 'escriure m'],
 run:function*(rt){const A=new JArray(0,rt.args,'String');rt.v('args',A,'String[]');yield 1;const m=new JMap(impl);rt.v('m',m,'Map<String, Integer>');
  for(const a of A.a){yield 2;rt.v('a',a,'String');yield 3;const f=m.get(a);rt.v('f',f,'Integer');rt.note(`get(${q(a)}) → ${jstr(f)}`+(f===null?T(': primera vez'):''));
   yield 4;m.put(a,f===null?1:f+1);rt.note(`put(${q(a)}, ${f===null?1:f+1})`)}
  yield 2;rt.drop('a');rt.drop('f');yield 6;rt.out(m.size()+T(' palabras distintas:'));yield 7;rt.out(m);}})),
 {label:'getOrDefault',code:`Map<String, Integer> m = new HashMap<>();
for (String a : args) {
    m.put(a, m.getOrDefault(a, 0) + 1);   // si no está, cuenta desde 0
}
System.out.println(m.size() + " palabras distintas:");
System.out.println(m);`,
 ps:['m ← nuevo Mapa de Texto → Entero', 'PARA CADA a EN args HACER', '    m[a] ← (m[a], o 0 si no está) + 1', 'FIN PARA', 'escribir tamaño de m, " palabras distintas:"', 'escribir m'],
 ps_ca:['m ← nou Mapa de Text → Enter', 'PER CADA a A args FER', '    m[a] ← (m[a], o 0 si no hi és) + 1', 'FI PER', 'escriure mida de m, " paraules diferents:"', 'escriure m'],
 run:function*(rt){const A=new JArray(0,rt.args,'String');rt.v('args',A,'String[]');yield 1;const m=new JMap('HashMap');rt.v('m',m,'Map<String, Integer>');
  for(const a of A.a){yield 2;rt.v('a',a,'String');yield 3;const d=m.getOrDefault(a,0);m.put(a,d+1);rt.note(`getOrDefault(${q(a)}, 0) → ${d}, put(${q(a)}, ${d+1})`)}
  yield 2;rt.drop('a');yield 5;rt.out(m.size()+T(' palabras distintas:'));yield 6;rt.out(m);}}]},
{id:'map-recorrer',part:'II',group:'Map',title:'Recorrer un Map',
 desc:'Mostrar las notas de una clase guardadas en un Map. Dos formas: entrySet y keySet.',bp:[],
 why:'entrySet() da las parejas completas: con getKey() y getValue() tienes la clave y el valor sin volver a buscar. keySet() da solo las claves y hay que pedir cada valor con get. Las dos recorren en el orden del mapa (aquí, el de la tabla hash).',
 variants:[
 {label:'entrySet',code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
notas.put("Luis", 5);
notas.put("Eva", 9);
for (Map.Entry<String, Integer> e : notas.entrySet()) {
    System.out.println(e.getKey() + ": " + e.getValue());
}`,
 ps:['notas ← nuevo Mapa de Texto → Entero','notas["Ana"] ← 7','notas["Luis"] ← 5','notas["Eva"] ← 9','PARA CADA (clave, valor) EN las parejas de notas HACER','    escribir clave, ": ", valor','FIN PARA'],
 ps_ca:['notas ← nou Mapa de Text → Enter','notas["Ana"] ← 7','notas["Luis"] ← 5','notas["Eva"] ← 9','PER CADA (clau, valor) A les parelles de notas FER','    escriure clau, ": ", valor','FI PER'],
 run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;m.put('Luis',5);yield 4;m.put('Eva',9);
  for(const e of m.entrySet()){yield 5;rt.v('e',e,'Map.Entry<String, Integer>');rt.note(T('Cada vuelta, e es una pareja: getKey() → ')+q(e.k)+T(', getValue() → ')+e.v);yield 6;rt.out(e.k+': '+e.v)}
  yield 5;rt.drop('e');rt.note(T('No quedan parejas: sale del bucle'));}},
 {label:'keySet',code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
notas.put("Luis", 5);
notas.put("Eva", 9);
for (String nombre : notas.keySet()) {
    System.out.println(nombre + ": " + notas.get(nombre));
}`,
 ps:['notas ← nuevo Mapa de Texto → Entero','notas["Ana"] ← 7','notas["Luis"] ← 5','notas["Eva"] ← 9','PARA CADA nombre EN las claves de notas HACER','    escribir nombre, ": ", notas[nombre]','FIN PARA'],
 ps_ca:['notas ← nou Mapa de Text → Enter','notas["Ana"] ← 7','notas["Luis"] ← 5','notas["Eva"] ← 9','PER CADA nombre A les claus de notas FER','    escriure nombre, ": ", notas[nombre]','FI PER'],
 run:function*(rt){yield 1;const m=new JMap('HashMap');rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;m.put('Luis',5);yield 4;m.put('Eva',9);
  for(const p of m.keySet()){yield 5;rt.v('nombre',p,'String');rt.note(T('Cada vuelta, nombre es una clave; el valor se pide con get'));yield 6;rt.out(p+': '+m.get(p))}
  yield 5;rt.drop('nombre');rt.note(T('No quedan claves: sale del bucle'));}}]},
{id:'map-null',part:'II',group:'Map',title:'Trampa: get devuelve null',
 desc:'Pedir el valor de una clave que no existe y guardarlo en un int.',bp:[5],
 why:'get devuelve un Integer, y si la clave no existe devuelve null. Al guardarlo en un int, Java intenta convertir null en número y lanza NullPointerException. Antes de usar el valor, comprueba con containsKey o usa getOrDefault.',
 variants:[
 {label:'Incorrecto',code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
int a = notas.get("Ana");     // existe: 7
System.out.println(a);
int z = notas.get("Zoe");     // ¿y si no existe?
System.out.println(z);`,
 run:function*(rt){yield 1;const m=new JMap();rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;rt.v('a',7,'int');rt.note(T('get devuelve el Integer 7 y se convierte en int sin problema'));yield 4;rt.out(7);
  yield 5;throw new JavaEx('NullPointerException','Cannot invoke "java.lang.Integer.intValue()" because the return value of "java.util.Map.get(Object)" is null');}},
 {label:'Correcto',code:`Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 7);
if (notas.containsKey("Zoe")) {
    System.out.println(notas.get("Zoe"));
} else {
    System.out.println("No existe");
}
int z = notas.getOrDefault("Zoe", 0);   // o un valor por defecto
System.out.println(z);`,
 run:function*(rt){yield 1;const m=new JMap();rt.v('notas',m,'Map<String, Integer>');yield 2;m.put('Ana',7);yield 3;rt.note(T('containsKey("Zoe") → false'));yield 6;rt.out(T('No existe'));
  yield 8;rt.v('z',m.getOrDefault('Zoe',0),'int');rt.note(T('La clave no está: getOrDefault devuelve el 0 que le hemos dado'));yield 9;rt.out(0);}}]},
{id:'reto-map',part:'II',group:'Map',title:'Reto: ¿qué imprime el Map?',reto:true,
 desc:'Escribe tu predicción para cada implementación antes de ejecutar.',bp:[],
 why:'El segundo put("b", …) no añade una clave nueva: sustituye el 1 por un 3. En LinkedHashMap, "b" conserva su posición original (la primera), porque la clave no se vuelve a insertar. HashMap y TreeMap coinciden aquí por casualidad: con claves de una letra, la tabla hash también queda en orden alfabético.',
 variants:['HashMap','LinkedHashMap','TreeMap'].map(impl=>({label:impl,code:`Map<String, Integer> m = new ${impl}<>();
m.put("b", 1);
m.put("a", 2);
m.put("b", 3);
m.put("c", m.get("a") + 1);
System.out.println(m);`,
 run:function*(rt){yield 1;const m=new JMap(impl);rt.v('m',m,'Map<String, Integer>');yield 2;m.put('b',1);yield 3;m.put('a',2);yield 4;m.put('b',3);yield 5;m.put('c',m.get('a')+1);yield 6;rt.out(m);}}))},
/* ---------- Colecciones (II): Queue ---------- */
{id:'queue-paso',part:'II',group:'Queue',title:'Queue paso a paso',
 desc:'Una cola FIFO: el primero que entra es el primero que sale. Fíjate en qué pasa al sacar de una cola vacía.',bp:[10],
 why:'offer añade al final, peek mira la cabeza sin sacarla y poll la saca. Con la cola vacía, poll y peek devuelven null, mientras que remove() y element() lanzan NoSuchElementException: cada operación tiene una versión que devuelve un valor especial y otra que lanza excepción.',
 variants:[{code:`Queue<String> cola = new LinkedList<>();
cola.offer("Ana");
cola.offer("Luis");
cola.offer("Eva");
System.out.println(cola.peek());    // mira la cabeza
System.out.println(cola.poll());    // saca la cabeza
System.out.println(cola);
cola.poll();
cola.poll();
System.out.println(cola.poll());    // vacía: devuelve null
System.out.println(cola.remove());  // vacía: lanza excepción`,
 run:function*(rt){yield 1;const c=new JList('LinkedList');rt.v('cola',c,'Queue<String>');rt.note(T('La cabeza de la cola es la posición 0'));
  for(const [i,n] of [[2,'Ana'],[3,'Luis'],[4,'Eva']]){yield i;c.offer(n);rt.note(`offer(${q(n)}) → true`+T(': entra por el final'))}
  yield 5;rt.out(c.peek());rt.note(T('peek devuelve "Ana" pero no la saca'));yield 6;rt.out(c.poll());rt.note(T('poll saca y devuelve la cabeza: "Ana"'));
  yield 7;rt.out(c);yield 8;c.poll();yield 9;c.poll();rt.note(T('La cola se ha quedado vacía'));yield 10;rt.out(c.poll());rt.note(T('poll con la cola vacía devuelve null, sin error'));
  yield 11;c.removeHead();}}]},
{id:'cuenta-atras',part:'II',group:'Queue',title:'Cuenta atrás',
 desc:'El ejemplo CuentaAtras: carga los números de n a 0 en una cola y los va sacando. Cambia el argumento.',args:'5',bp:[],
 why:'Los números salen en el mismo orden en que entraron (FIFO). Como se añadieron de n a 0, salen de n a 0. Thread.sleep(1000) espera un segundo entre número y número; aquí no esperamos para no hacerte perder tiempo.',
 variants:[{code:`int t = Integer.parseInt(args[0]);
Queue<Integer> cola = new LinkedList<>();
for (int i = t; i >= 0; i--) {
    cola.add(i);
}
while (!cola.isEmpty()) {
    System.out.println(cola.remove());
    Thread.sleep(1000);   // espera 1 segundo
}`,
 ps:['t ← convertir a entero args[0]', 'cola ← nueva Cola de Enteros', 'PARA i DESDE t HASTA 0 PASO -1 HACER', '    encolar i en cola', 'FIN PARA', 'MIENTRAS cola no está vacía HACER', '    escribir desencolar de cola', '    esperar 1 segundo', 'FIN MIENTRAS'],
 ps_ca:['t ← convertir a enter args[0]', "cola ← nova Cua d'Enters", 'PER i DES DE t FINS A 0 PAS -1 FER', '    encuar i a cola', 'FI PER', 'MENTRE cola no és buida FER', '    escriure desencuar de cola', '    esperar 1 segon', 'FI MENTRE'],
 run:function*(rt){const A=new JArray(0,rt.args,'String');rt.v('args',A,'String[]');yield 1;const a0=A.get(0);if(!/^-?\d+$/.test(a0))throw new JavaEx('NumberFormatException',`For input string: "${a0}"`);
  const t=parseInt(a0,10);rt.v('t',t,'int');yield 2;const c=new JList('LinkedList');rt.v('cola',c,'Queue<Integer>');
  for(let i=t;i>=0;i--){yield 3;rt.v('i',i,'int');yield 4;c.add(i)}yield 3;rt.drop('i');
  while(true){yield 6;if(c.isEmpty()){rt.note(T('isEmpty() → true: sale del bucle'));break}yield 7;rt.out(c.removeHead());yield 8;rt.note(T('Thread.sleep(1000): aquí no esperamos el segundo'))}}}]}
];