/* «¿Y si…?»: preguntas típicas de alumnos, cada una con su código y su respuesta.
   Salidas y mensajes comprobados con javac/java reales. */
const WI={
'array-fijo':[
 {q:'¿Y si leo una posición que no he rellenado?',q_ca:'I si llegeixo una posició que no he omplert?',
  code:`String[] nombres = new String[3];
nombres[0] = "Ana";
System.out.println(nombres[1]);`,
  a:'Imprime <code>null</code>. Java rellena los arrays de objetos con <code>null</code> al crearlos (en C habría basura). No es un error, pero si después haces <code>nombres[1].length()</code> salta <code>NullPointerException</code>.',
  a_ca:'Imprimeix <code>null</code>. Java omple els arrays d’objectes amb <code>null</code> en crear-los (en C hi hauria brossa). No és un error, però si després fas <code>nombres[1].length()</code> salta <code>NullPointerException</code>.',
  run:function*(rt){yield 1;const a=new JArray(3,null,'String');rt.v('nombres',a,'String[]');yield 2;a.set(0,'Ana');yield 3;rt.out('null');rt.note('La posición 1 nunca se rellenó: vale null');}},
 {q:'¿Y si es un array de números?',q_ca:'I si és un array de números?',
  code:`int[] notas = new int[3];
System.out.println(notas[0]);
System.out.println(notas.length);`,
  a:'Imprime <code>0</code> y <code>3</code>. Los arrays de números empiezan a 0; los de <code>boolean</code>, a <code>false</code>. <code>length</code> es el tamaño reservado, no cuántos has rellenado.',
  a_ca:'Imprimeix <code>0</code> i <code>3</code>. Els arrays de números comencen a 0; els de <code>boolean</code>, a <code>false</code>. <code>length</code> és la mida reservada, no quants n’has omplert.',
  run:function*(rt){yield 1;const a=new JArray(3,[0,0,0],'int');rt.v('notas',a,'int[]');yield 2;rt.out(0);yield 3;rt.out(3);}},
 {q:'¿Y si uso una posición negativa?',q_ca:'I si faig servir una posició negativa?',
  code:`String[] nombres = new String[3];
nombres[-1] = "Leo";`,
  a:'<code>ArrayIndexOutOfBoundsException</code>. En Java no hay índices negativos (en Python <code>a[-1]</code> es el último). El último es <code>nombres[nombres.length - 1]</code>.',
  a_ca:'<code>ArrayIndexOutOfBoundsException</code>. A Java no hi ha índexs negatius (a Python <code>a[-1]</code> és l’últim). L’últim és <code>nombres[nombres.length - 1]</code>.',
  run:function*(rt){yield 1;const a=new JArray(3,null,'String');rt.v('nombres',a,'String[]');yield 2;throw new JavaEx('ArrayIndexOutOfBoundsException','Index -1 out of bounds for length 3');}},
 {q:'¿Puedo hacer el array más grande después?',q_ca:'Puc fer l’array més gran després?',
  code:`String[] nombres = {"Ana", "Luis", "Eva"};
String[] mas = Arrays.copyOf(nombres, 4);  // otro array, más grande
mas[3] = "Leo";
System.out.println(Arrays.toString(mas));`,
  a:'No: un array nunca cambia de tamaño. Hay que crear otro más grande y copiar (<code>Arrays.copyOf</code>). Es justo lo que ArrayList hace sola por dentro cada vez que se llena.',
  a_ca:'No: un array mai canvia de mida. Cal crear-ne un altre de més gran i copiar (<code>Arrays.copyOf</code>). És just el que ArrayList fa sola per dins cada cop que s’omple.',
  run:function*(rt){yield 1;const a=new JArray(3,['Ana','Luis','Eva'],'String');rt.v('nombres',a,'String[]');yield 2;const m=new JArray(4,['Ana','Luis','Eva',null],'String');rt.v('mas',m,'String[]');rt.note('Array nuevo de 4: se copian los 3 y el último queda a null');yield 3;m.set(3,'Leo');yield 4;rt.out('[Ana, Luis, Eva, Leo]');}},
],
'arraylist-crece':[
 {q:'¿Y si borro algo que no está en la lista?',q_ca:'I si esborro una cosa que no és a la llista?',
  code:`List<String> nombres = new ArrayList<>();
nombres.add("Ana");
nombres.add("Eva");
System.out.println(nombres.remove("Zoe"));
System.out.println(nombres);`,
  a:'No da error: <code>remove</code> devuelve <code>false</code> y la lista queda igual. (En Python, <code>l.remove("Zoe")</code> lanzaría <code>ValueError</code>.) Si te importa saberlo, mira lo que devuelve.',
  a_ca:'No dona error: <code>remove</code> retorna <code>false</code> i la llista queda igual. (A Python, <code>l.remove("Zoe")</code> llançaria <code>ValueError</code>.) Si t’importa saber-ho, mira el que retorna.',
  run:function*(rt){yield 1;const l=new JList();rt.v('nombres',l,'List<String>');yield 2;l.add('Ana');yield 3;l.add('Eva');yield 4;rt.out(l.remove('Zoe'));rt.note('"Zoe" no está: remove devuelve false y no toca nada');yield 5;rt.out(l);}},
 {q:'¿Y si añado un nombre repetido?',q_ca:'I si afegeixo un nom repetit?',
  code:`List<String> nombres = new ArrayList<>();
nombres.add("Ana");
nombres.add("Ana");
System.out.println(nombres + " " + nombres.size());`,
  a:'Se guarda dos veces: <code>[Ana, Ana] 2</code>. Una List admite repetidos. Si no los quieres, la colección adecuada es un Set (martes).',
  a_ca:'Es guarda dues vegades: <code>[Ana, Ana] 2</code>. Una List admet repetits. Si no els vols, la col·lecció adequada és un Set (dimarts).',
  run:function*(rt){yield 1;const l=new JList();rt.v('nombres',l,'List<String>');yield 2;l.add('Ana');yield 3;rt.note('add("Ana") → '+l.add('Ana')+': se acepta aunque ya estaba');yield 4;rt.out(jstr(l)+' '+l.size());}},
 {q:'¿remove distingue mayúsculas y minúsculas?',q_ca:'remove distingeix majúscules i minúscules?',
  code:`List<String> nombres = new ArrayList<>();
nombres.add("Ana");
System.out.println(nombres.remove("ana"));
System.out.println(nombres);`,
  a:'Sí: <code>"ana"</code> y <code>"Ana"</code> son textos distintos, así que devuelve <code>false</code> y no borra nada. Lo mismo pasa con <code>contains</code> e <code>indexOf</code>.',
  a_ca:'Sí: <code>"ana"</code> i <code>"Ana"</code> són textos diferents, així que retorna <code>false</code> i no esborra res. El mateix passa amb <code>contains</code> i <code>indexOf</code>.',
  run:function*(rt){yield 1;const l=new JList();rt.v('nombres',l,'List<String>');yield 2;l.add('Ana');yield 3;rt.out(l.remove('ana'));rt.note('Compara con equals: "ana" ≠ "Ana"');yield 4;rt.out(l);}},
 {q:'¿Cómo ordena si hay mayúsculas y minúsculas?',q_ca:'Com ordena si hi ha majúscules i minúscules?',
  code:`List<String> nombres = new ArrayList<>(Arrays.asList("eva", "Ana", "Luis"));
Collections.sort(nombres);
System.out.println(nombres);`,
  a:'<code>[Ana, Luis, eva]</code>: todas las mayúsculas van antes que las minúsculas, porque ordena por el código de cada carácter. Para ignorarlo: <code>nombres.sort(String.CASE_INSENSITIVE_ORDER)</code>.',
  a_ca:'<code>[Ana, Luis, eva]</code>: totes les majúscules van abans que les minúscules, perquè ordena pel codi de cada caràcter. Per ignorar-ho: <code>nombres.sort(String.CASE_INSENSITIVE_ORDER)</code>.',
  run:function*(rt){yield 1;const l=L('eva','Ana','Luis');rt.v('nombres',l,'List<String>');yield 2;Collections.sort(l);rt.note('"L" (76) va antes que "e" (101)');yield 3;rt.out(l);}},
 {q:'¿Qué imprime una lista vacía?',q_ca:'Què imprimeix una llista buida?',
  code:`List<String> nombres = new ArrayList<>();
System.out.println(nombres);
System.out.println(nombres.size());
System.out.println(nombres.isEmpty());`,
  a:'<code>[]</code>, <code>0</code> y <code>true</code>. Una lista vacía no es <code>null</code>: existe, solo que no tiene elementos.',
  a_ca:'<code>[]</code>, <code>0</code> i <code>true</code>. Una llista buida no és <code>null</code>: existeix, només que no té elements.',
  run:function*(rt){yield 1;const l=new JList();rt.v('nombres',l,'List<String>');yield 2;rt.out(l);yield 3;rt.out(0);yield 4;rt.out(true);}},
 {q:'¿Puedo guardar null?',q_ca:'Puc guardar null?',
  code:`List<String> nombres = new ArrayList<>();
nombres.add("Ana");
nombres.add(null);
System.out.println(nombres + " " + nombres.size());`,
  a:'Sí, ArrayList acepta <code>null</code> y cuenta como un elemento: <code>[Ana, null] 2</code>. Normalmente es un error de programa: luego <code>get(1).length()</code> lanzaría <code>NullPointerException</code>.',
  a_ca:'Sí, ArrayList accepta <code>null</code> i compta com un element: <code>[Ana, null] 2</code>. Normalment és un error de programa: després <code>get(1).length()</code> llançaria <code>NullPointerException</code>.',
  run:function*(rt){yield 1;const l=new JList();rt.v('nombres',l,'List<String>');yield 2;l.add('Ana');yield 3;l.add(null);yield 4;rt.out('[Ana, null] '+l.size());}},
],
'list-metodos':[
 {q:'¿Y si hago get de una posición que no existe?',q_ca:'I si faig get d’una posició que no existeix?',
  code:`List<String> l = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
System.out.println(l.get(3));`,
  a:'<code>IndexOutOfBoundsException</code>: con 3 elementos las posiciones son 0, 1 y 2. El último es <code>l.get(l.size() - 1)</code>.',
  a_ca:'<code>IndexOutOfBoundsException</code>: amb 3 elements les posicions són 0, 1 i 2. L’últim és <code>l.get(l.size() - 1)</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('l',l,'List<String>');yield 2;l.get(3);}},
 {q:'¿Puedo usar get(-1) como en Python?',q_ca:'Puc fer servir get(-1) com a Python?',
  code:`List<String> l = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
System.out.println(l.get(-1));`,
  a:'No: <code>IndexOutOfBoundsException</code>. Java no tiene índices negativos. Para el último: <code>l.get(l.size() - 1)</code>.',
  a_ca:'No: <code>IndexOutOfBoundsException</code>. Java no té índexs negatius. Per a l’últim: <code>l.get(l.size() - 1)</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('l',l,'List<String>');yield 2;l.get(-1);}},
 {q:'¿Puedo usar set para añadir al final?',q_ca:'Puc fer servir set per afegir al final?',
  code:`List<String> l = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
l.set(3, "Leo");`,
  a:'No: <code>set</code> solo cambia una posición que ya existe; si no existe lanza <code>IndexOutOfBoundsException</code>. Para añadir: <code>add("Leo")</code> o <code>add(3, "Leo")</code>.',
  a_ca:'No: <code>set</code> només canvia una posició que ja existeix; si no existeix llança <code>IndexOutOfBoundsException</code>. Per afegir: <code>add("Leo")</code> o <code>add(3, "Leo")</code>.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('l',l,'List<String>');yield 2;l.set(3,'Leo');}},
 {q:'¿add(i, x) puede insertar justo al final? ¿Y más allá?',q_ca:'add(i, x) pot inserir just al final? I més enllà?',
  code:`List<String> l = new ArrayList<>(Arrays.asList("Ana", "Luis", "Eva"));
l.add(3, "Leo");     // justo al final
System.out.println(l);
l.add(9, "Zoe");     // ¿dejando huecos?`,
  a:'<code>add(3, …)</code> con 3 elementos funciona: es lo mismo que añadir al final. <code>add(9, …)</code> lanza <code>IndexOutOfBoundsException</code>: una lista no puede tener huecos.',
  a_ca:'<code>add(3, …)</code> amb 3 elements funciona: és el mateix que afegir al final. <code>add(9, …)</code> llança <code>IndexOutOfBoundsException</code>: una llista no pot tenir forats.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Eva');rt.v('l',l,'List<String>');yield 2;l.addAt(3,'Leo');rt.note('Posición 3 = justo detrás del último: permitido');yield 3;rt.out(l);yield 4;throw new JavaEx('IndexOutOfBoundsException','Index: 9, Size: 4');}},
 {q:'¿Qué devuelve indexOf si el elemento está repetido?',q_ca:'Què retorna indexOf si l’element està repetit?',
  code:`List<String> l = new ArrayList<>(Arrays.asList("Ana", "Luis", "Ana"));
System.out.println(l.indexOf("Ana"));
System.out.println(l.lastIndexOf("Ana"));`,
  a:'<code>0</code> y <code>2</code>: <code>indexOf</code> da la primera aparición y <code>lastIndexOf</code> la última.',
  a_ca:'<code>0</code> i <code>2</code>: <code>indexOf</code> dona la primera aparició i <code>lastIndexOf</code> l’última.',
  run:function*(rt){yield 1;const l=L('Ana','Luis','Ana');rt.v('l',l,'List<String>');yield 2;rt.out(l.indexOf('Ana'));yield 3;rt.out(2);}},
 {q:'¿Y si hago remove(0) con la lista vacía?',q_ca:'I si faig remove(0) amb la llista buida?',
  code:`List<String> l = new ArrayList<>();
l.remove(0);`,
  a:'<code>IndexOutOfBoundsException</code>: la posición 0 no existe si no hay elementos. Antes conviene comprobar <code>!l.isEmpty()</code>.',
  a_ca:'<code>IndexOutOfBoundsException</code>: la posició 0 no existeix si no hi ha elements. Abans convé comprovar <code>!l.isEmpty()</code>.',
  run:function*(rt){yield 1;const l=new JList();rt.v('l',l,'List<String>');yield 2;l.removeAt(0);}},
],
'trampa-remove':[
 {q:'¿Y si el valor que quiero borrar no está?',q_ca:'I si el valor que vull esborrar no hi és?',
  code:`List<Integer> nums = new ArrayList<>(Arrays.asList(10, 20, 30, 40));
System.out.println(nums.remove(Integer.valueOf(99)));
System.out.println(nums);`,
  a:'Devuelve <code>false</code> y no pasa nada más. Borrar por valor nunca da error.',
  a_ca:'Retorna <code>false</code> i no passa res més. Esborrar per valor mai no dona error.',
  run:function*(rt){yield 1;const l=L(10,20,30,40);rt.v('nums',l,'List<Integer>');yield 2;rt.out(l.remove(99));yield 3;rt.out(l);}},
 {q:'¿Y si la posición no existe?',q_ca:'I si la posició no existeix?',
  code:`List<Integer> nums = new ArrayList<>(Arrays.asList(10, 20, 30, 40));
nums.remove(10);   // ¿el número 10?`,
  a:'<code>IndexOutOfBoundsException</code>: Java lo lee como «posición 10», y solo hay 4. Es la prueba de que <code>remove(int)</code> es posición, aunque el 10 sí esté en la lista.',
  a_ca:'<code>IndexOutOfBoundsException</code>: Java ho llegeix com a «posició 10», i només n’hi ha 4. És la prova que <code>remove(int)</code> és posició, encara que el 10 sí que sigui a la llista.',
  run:function*(rt){yield 1;const l=L(10,20,30,40);rt.v('nums',l,'List<Integer>');yield 2;l.removeAt(10);}},
 {q:'¿Y si el valor está repetido?',q_ca:'I si el valor està repetit?',
  code:`List<Integer> nums = new ArrayList<>(Arrays.asList(10, 30, 30));
nums.remove(Integer.valueOf(30));
System.out.println(nums);`,
  a:'<code>[10, 30]</code>: solo borra la primera aparición. Para borrarlos todos: <code>nums.removeAll(Arrays.asList(30))</code> o <code>nums.removeIf(n -&gt; n == 30)</code>.',
  a_ca:'<code>[10, 30]</code>: només esborra la primera aparició. Per esborrar-los tots: <code>nums.removeAll(Arrays.asList(30))</code> o <code>nums.removeIf(n -&gt; n == 30)</code>.',
  run:function*(rt){yield 1;const l=L(10,30,30);rt.v('nums',l,'List<Integer>');yield 2;l.remove(30);rt.note('Solo la primera aparición');yield 3;rt.out(l);}},
 {q:'¿Con una lista de String pasa lo mismo?',q_ca:'Amb una llista de String passa el mateix?',
  code:`List<String> t = new ArrayList<>(Arrays.asList("0", "1", "2"));
t.remove("1");     // un texto: borra el valor
System.out.println(t);
t.remove(1);       // un int: borra la posición
System.out.println(t);`,
  a:'No hay confusión: <code>"1"</code> es un String, así que borra el valor <code>"1"</code> → <code>[0, 2]</code>. <code>remove(1)</code> sigue siendo posición → <code>[0]</code>. La trampa solo existe con <code>List&lt;Integer&gt;</code>.',
  a_ca:'No hi ha confusió: <code>"1"</code> és un String, així que esborra el valor <code>"1"</code> → <code>[0, 2]</code>. <code>remove(1)</code> continua sent posició → <code>[0]</code>. El parany només existeix amb <code>List&lt;Integer&gt;</code>.',
  run:function*(rt){yield 1;const l=L('0','1','2');rt.v('t',l,'List<String>');yield 2;l.remove('1');yield 3;rt.out(l);yield 4;l.removeAt(1);yield 5;rt.out(l);}},
],
'aslist-fija':[
 {q:'¿Y si intento quitar un elemento?',q_ca:'I si intento treure un element?',
  code:`List<String> fija = Arrays.asList("x", "y");
fija.remove("x");`,
  a:'También <code>UnsupportedOperationException</code>: ni añadir ni quitar, porque cambiaría el tamaño.',
  a_ca:'També <code>UnsupportedOperationException</code>: ni afegir ni treure, perquè canviaria la mida.',
  run:function*(rt){yield 1;const l=asList('x','y');rt.v('fija',l,'List<String>');yield 2;throw new JavaEx('UnsupportedOperationException','remove');}},
 {q:'¿Y si la ordeno?',q_ca:'I si l’ordeno?',
  code:`List<String> fija = Arrays.asList("y", "x");
Collections.sort(fija);
System.out.println(fija);`,
  a:'Funciona: <code>[x, y]</code>. Ordenar no cambia el tamaño, solo mueve elementos, igual que <code>set</code>.',
  a_ca:'Funciona: <code>[x, y]</code>. Ordenar no canvia la mida, només mou elements, igual que <code>set</code>.',
  run:function*(rt){yield 1;const l=asList('y','x');rt.v('fija',l,'List<String>');yield 2;Collections.sort(l);yield 3;rt.out(l);}},
 {q:'¿Y si cambio el array original?',q_ca:'I si canvio l’array original?',
  code:`String[] arr = {"x", "y"};
List<String> l = Arrays.asList(arr);
arr[0] = "Z";
System.out.println(l);`,
  a:'<code>[Z, y]</code>: la lista no es una copia, «mira» el mismo array. Con <code>new ArrayList&lt;&gt;(Arrays.asList(arr))</code> sí sería una copia independiente.',
  a_ca:'<code>[Z, y]</code>: la llista no és una còpia, «mira» el mateix array. Amb <code>new ArrayList&lt;&gt;(Arrays.asList(arr))</code> sí que seria una còpia independent.',
  run:function*(rt){yield 1;const a=new JArray(2,['x','y'],'String');rt.v('arr',a,'String[]');yield 2;const l=asList('x','y');rt.v('l',l,'List<String>');yield 3;a.set(0,'Z');l.set(0,'Z');rt.note('La lista y el array comparten los datos');yield 4;rt.out(l);}},
],
'genericos':[
 {q:'¿Puedo poner List<int>?',q_ca:'Puc posar List<int>?',
  compile:{line:1,msg:'unexpected type\n  required: reference\n  found:    int'},
  code:`List<int> nums = new ArrayList<>();`,
  a:'No compila: entre <code>&lt; &gt;</code> solo van clases. Para números: <code>List&lt;Integer&gt;</code> (y <code>Double</code>, <code>Character</code>, <code>Boolean</code> para los demás).',
  a_ca:'No compila: entre <code>&lt; &gt;</code> només hi van classes. Per a números: <code>List&lt;Integer&gt;</code> (i <code>Double</code>, <code>Character</code>, <code>Boolean</code> per als altres).',
  run:function*(){}},
 {q:'¿Puedo guardar un decimal en una List<Integer>?',q_ca:'Puc guardar un decimal en una List<Integer>?',
  compile:{line:2,msg:'incompatible types: double cannot be converted to Integer'},
  code:`List<Integer> nums = new ArrayList<>();
nums.add(3.5);`,
  a:'No compila. Si necesitas decimales, la lista tiene que ser <code>List&lt;Double&gt;</code>.',
  a_ca:'No compila. Si necessites decimals, la llista ha de ser <code>List&lt;Double&gt;</code>.',
  run:function*(){}},
 {q:'¿Y un entero en una List<Double>?',q_ca:'I un enter en una List<Double>?',
  compile:{line:2,msg:'incompatible types: int cannot be converted to Double'},
  code:`List<Double> precios = new ArrayList<>();
precios.add(7);`,
  a:'Sorpresa: tampoco compila. Java convierte <code>int</code> a <code>Integer</code>, pero no a <code>Double</code>. Hay que escribir <code>7.0</code>.',
  a_ca:'Sorpresa: tampoc no compila. Java converteix <code>int</code> a <code>Integer</code>, però no a <code>Double</code>. Cal escriure <code>7.0</code>.',
  run:function*(){}},
 {q:'¿Y si quiero guardar cosas de tipos distintos?',q_ca:'I si vull guardar coses de tipus diferents?',
  code:`List<Object> cosas = new ArrayList<>();
cosas.add(7);
cosas.add("hola");
System.out.println(cosas);`,
  a:'Con <code>List&lt;Object&gt;</code> se puede: <code>[7, hola]</code>. Pero al sacar cada elemento no sabes qué es y vuelves a necesitar casting. Casi nunca es buena idea.',
  a_ca:'Amb <code>List&lt;Object&gt;</code> es pot: <code>[7, hola]</code>. Però en treure cada element no saps què és i tornes a necessitar càsting. Gairebé mai no és bona idea.',
  run:function*(rt){yield 1;const l=new JList();rt.v('cosas',l,'List<Object>');yield 2;l.add(7);yield 3;l.add('hola');yield 4;rt.out(l);}},
],
'declara-interfaz':[
 {q:'¿Puedo hacer new List<>()?',q_ca:'Puc fer new List<>()?',
  compile:{line:1,msg:'List is abstract; cannot be instantiated'},
  code:`List<String> l = new List<>();`,
  a:'No: <code>List</code> es una interfaz, solo dice qué se puede hacer. Hay que crear una clase que lo haga: <code>new ArrayList&lt;&gt;()</code>.',
  a_ca:'No: <code>List</code> és una interfície, només diu què es pot fer. Cal crear una classe que ho faci: <code>new ArrayList&lt;&gt;()</code>.',
  run:function*(){}},
 {q:'¿Y si declaro la variable como ArrayList?',q_ca:'I si declaro la variable com a ArrayList?',
  code:`ArrayList<String> l = new ArrayList<>();
l.add("Ana");
System.out.println(l);`,
  a:'Funciona igual: <code>[Ana]</code>. Se recomienda <code>List</code> a la izquierda porque así puedes cambiar a LinkedList tocando solo la derecha.',
  a_ca:'Funciona igual: <code>[Ana]</code>. Es recomana <code>List</code> a l’esquerra perquè així pots canviar a LinkedList tocant només la dreta.',
  run:function*(rt){yield 1;const l=new JList();rt.v('l',l,'ArrayList<String>');yield 2;l.add('Ana');yield 3;rt.out(l);}},
 {q:'¿Puedo guardar un ArrayList en una variable LinkedList?',q_ca:'Puc guardar un ArrayList en una variable LinkedList?',
  compile:{line:1,msg:'incompatible types: cannot infer type arguments for ArrayList<>'},
  code:`LinkedList<String> l = new ArrayList<>();`,
  a:'No: son dos clases distintas. Las dos son <code>List</code>, pero un ArrayList no es un LinkedList. Por eso se declara con la interfaz común.',
  a_ca:'No: són dues classes diferents. Totes dues són <code>List</code>, però un ArrayList no és un LinkedList. Per això es declara amb la interfície comuna.',
  run:function*(){}},
],
'collections-numeros':[
 {q:'¿Y si busco el máximo de una lista vacía?',q_ca:'I si busco el màxim d’una llista buida?',
  code:`List<Integer> n = new ArrayList<>();
System.out.println(Collections.max(n));`,
  a:'<code>NoSuchElementException</code>: no hay ningún elemento que devolver. Antes conviene comprobar <code>!n.isEmpty()</code>.',
  a_ca:'<code>NoSuchElementException</code>: no hi ha cap element per retornar. Abans convé comprovar <code>!n.isEmpty()</code>.',
  run:function*(rt){yield 1;const l=new JList();rt.v('n',l,'List<Integer>');yield 2;throw new JavaEx('NoSuchElementException','');}},
 {q:'¿Y el máximo de una lista de textos con números?',q_ca:'I el màxim d’una llista de textos amb números?',
  code:`List<String> t = new ArrayList<>(Arrays.asList("10", "9", "100"));
System.out.println(Collections.max(t));`,
  a:'<code>9</code>: con textos compara carácter a carácter, y <code>"9"</code> va después de <code>"1"</code>. Si son números, guárdalos como <code>Integer</code>.',
  a_ca:'<code>9</code>: amb textos compara caràcter a caràcter, i <code>"9"</code> va després de <code>"1"</code>. Si són números, guarda’ls com a <code>Integer</code>.',
  run:function*(rt){yield 1;const l=L('10','9','100');rt.v('t',l,'List<String>');yield 2;rt.out(Collections.max(l));}},
 {q:'¿Cómo ordeno de mayor a menor?',q_ca:'Com ordeno de major a menor?',
  code:`List<Integer> n = new ArrayList<>(Arrays.asList(5, 2, 8, 1, 9));
Collections.sort(n, Collections.reverseOrder());
System.out.println(n);`,
  a:'<code>[9, 8, 5, 2, 1]</code>. También vale ordenar y luego <code>Collections.reverse(n)</code>.',
  a_ca:'<code>[9, 8, 5, 2, 1]</code>. També val ordenar i després <code>Collections.reverse(n)</code>.',
  run:function*(rt){yield 1;const l=L(5,2,8,1,9);rt.v('n',l,'List<Integer>');yield 2;Collections.sort(l);Collections.reverse(l);yield 3;rt.out(l);}},
 {q:'¿Y si uso binarySearch sin ordenar antes?',q_ca:'I si faig servir binarySearch sense ordenar abans?',
  code:`List<Integer> n = new ArrayList<>(Arrays.asList(5, 2, 8, 1, 9));
System.out.println(Collections.binarySearch(n, 2));`,
  a:'Imprime <code>-1</code> («no está»), aunque el 2 sí está. La búsqueda binaria solo funciona con la lista ordenada. Para buscar sin ordenar: <code>contains</code> o <code>indexOf</code>.',
  a_ca:'Imprimeix <code>-1</code> («no hi és»), encara que el 2 sí que hi és. La cerca binària només funciona amb la llista ordenada. Per buscar sense ordenar: <code>contains</code> o <code>indexOf</code>.',
  run:function*(rt){yield 1;const l=L(5,2,8,1,9);rt.v('n',l,'List<Integer>');yield 2;rt.out(-1);rt.note('Mira el centro (8), cree que el 2 está a la izquierda… y no lo encuentra');}},
],
'reto-list':[
 {q:'¿Y si pongo remove(Integer.valueOf(1))?',q_ca:'I si poso remove(Integer.valueOf(1))?',
  code:`List<Integer> l = new ArrayList<>(Arrays.asList(5, 6, 7));
l.remove(Integer.valueOf(1));
l.add(0, 9);
System.out.println(l + " " + l.indexOf(7));`,
  a:'<code>[9, 5, 6, 7] 3</code>: ahora busca el valor 1, no lo encuentra y no borra nada. El 7 pasa a la posición 3.',
  a_ca:'<code>[9, 5, 6, 7] 3</code>: ara busca el valor 1, no el troba i no esborra res. El 7 passa a la posició 3.',
  run:function*(rt){yield 1;const l=L(5,6,7);rt.v('l',l,'List<Integer>');yield 2;rt.note('remove(Integer.valueOf(1)) → '+l.remove(1));yield 3;l.addAt(0,9);yield 4;rt.out(jstr(l)+' '+l.indexOf(7));}},
 {q:'¿Y si hago indexOf de un número que no está?',q_ca:'I si faig indexOf d’un número que no hi és?',
  code:`List<Integer> l = new ArrayList<>(Arrays.asList(5, 6, 7));
System.out.println(l.indexOf(8));`,
  a:'<code>-1</code>, sin error. Es la forma de saber que no está (Python lanzaría <code>ValueError</code>).',
  a_ca:'<code>-1</code>, sense error. És la manera de saber que no hi és (Python llançaria <code>ValueError</code>).',
  run:function*(rt){yield 1;const l=L(5,6,7);rt.v('l',l,'List<Integer>');yield 2;rt.out(l.indexOf(8));}},
],
'collection-paso':[
 {q:'¿contains distingue mayúsculas?',q_ca:'contains distingeix majúscules?',
  code:`Collection<String> colores = new ArrayList<>();
colores.add("rojo");
System.out.println(colores.contains("Rojo"));`,
  a:'Sí: <code>false</code>. <code>"Rojo"</code> y <code>"rojo"</code> son textos distintos.',
  a_ca:'Sí: <code>false</code>. <code>"Rojo"</code> i <code>"rojo"</code> són textos diferents.',
  run:function*(rt){yield 1;const c=new JList();rt.v('colores',c,'Collection<String>');yield 2;c.add('rojo');yield 3;rt.out(c.contains('Rojo'));}},
 {q:'¿Y si hago clear dos veces?',q_ca:'I si faig clear dues vegades?',
  code:`Collection<String> colores = new ArrayList<>();
colores.add("rojo");
colores.clear();
colores.clear();
System.out.println(colores + " " + colores.size());`,
  a:'No pasa nada: <code>[] 0</code>. Vaciar una colección vacía no es un error.',
  a_ca:'No passa res: <code>[] 0</code>. Buidar una col·lecció buida no és un error.',
  run:function*(rt){yield 1;const c=new JList();rt.v('colores',c,'Collection<String>');yield 2;c.add('rojo');yield 3;c.clear();yield 4;c.clear();yield 5;rt.out('[] 0');}},
],
};
