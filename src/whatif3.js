/* «¿Y si…?» poco habituales. Comprobados con javac/java reales. */
const WI3={
'list-metodos':[
 {q:'Si hago b = a, ¿tengo una copia?',q_ca:'Si faig b = a, tinc una còpia?',
  code:`List<String> a = new ArrayList<>(Arrays.asList("Ana", "Luis"));
List<String> b = a;              // ¿copia?
b.add("Eva");
System.out.println(a);`,
  a:'No: <code>a</code> y <code>b</code> son <b>la misma lista</b> con dos nombres, así que Eva aparece también en <code>a</code>: <code>[Ana, Luis, Eva]</code>. Es como copiar un puntero en C. Para una copia de verdad: <code>List&lt;String&gt; b = new ArrayList&lt;&gt;(a);</code>',
  a_ca:'No: <code>a</code> i <code>b</code> són <b>la mateixa llista</b> amb dos noms, així que Eva apareix també a <code>a</code>: <code>[Ana, Luis, Eva]</code>. És com copiar un punter en C. Per a una còpia de debò: <code>List&lt;String&gt; b = new ArrayList&lt;&gt;(a);</code>',
  run:function*(rt){yield 1;const l=L('Ana','Luis');rt.v('a',l,'List<String>');yield 2;rt.v('b',l,'List<String>');rt.note('b apunta a la MISMA lista que a');yield 3;l.add('Eva');rt.v('a',l,'List<String>');rt.v('b',l,'List<String>');yield 4;rt.out(l);}},
 {q:'Con new ArrayList<>(100), ¿tengo 100 posiciones?',q_ca:'Amb new ArrayList<>(100), tinc 100 posicions?',
  code:`List<String> l = new ArrayList<>(100);
System.out.println(l.size());
System.out.println(l.get(0));`,
  a:'No: el 100 es solo espacio reservado por dentro. La lista sigue vacía: <code>size()</code> da <code>0</code> y <code>get(0)</code> lanza <code>IndexOutOfBoundsException</code>.',
  a_ca:'No: el 100 és només espai reservat per dins. La llista continua buida: <code>size()</code> dona <code>0</code> i <code>get(0)</code> llança <code>IndexOutOfBoundsException</code>.',
  run:function*(rt){yield 1;const l=new JList();rt.v('l',l,'List<String>');rt.note('Capacidad 100, pero 0 elementos');yield 2;rt.out(0);yield 3;l.get(0);}},
 {q:'¿Puedo escribir l[0] como en un array?',q_ca:'Puc escriure l[0] com en un array?',
  compile:{line:2,msg:'array required, but List<String> found'},
  code:`List<String> l = new ArrayList<>(Arrays.asList("Ana"));
String primero = l[0];`,
  a:'No compila: los corchetes solo valen para arrays. Con listas siempre es <code>l.get(0)</code>.',
  a_ca:'No compila: els claudàtors només serveixen per a arrays. Amb llistes sempre és <code>l.get(0)</code>.',
  run:function*(){}},
 {q:'¿Dos listas con lo mismo son iguales?',q_ca:'Dues llistes amb el mateix són iguals?',
  code:`List<Integer> a = new ArrayList<>(Arrays.asList(1, 2));
List<Integer> b = new ArrayList<>(Arrays.asList(1, 2));
List<Integer> c = new ArrayList<>(Arrays.asList(2, 1));
System.out.println(a == b);
System.out.println(a.equals(b));
System.out.println(a.equals(c));`,
  a:'<code>==</code> da <code>false</code>: son dos objetos distintos. <code>equals</code> compara el contenido <b>y el orden</b>: <code>a.equals(b)</code> → <code>true</code>, <code>a.equals(c)</code> → <code>false</code>.',
  a_ca:'<code>==</code> dona <code>false</code>: són dos objectes diferents. <code>equals</code> compara el contingut <b>i l’ordre</b>: <code>a.equals(b)</code> → <code>true</code>, <code>a.equals(c)</code> → <code>false</code>.',
  run:function*(rt){yield 1;rt.v('a',L(1,2),'List<Integer>');yield 2;rt.v('b',L(1,2),'List<Integer>');yield 3;rt.v('c',L(2,1),'List<Integer>');yield 4;rt.out(false);yield 5;rt.out(true);yield 6;rt.out(false);}},
],
'arraylist-crece':[
 {q:'Me sale «cannot find symbol» en ArrayList',q_ca:'Em surt «cannot find symbol» a ArrayList',
  compile:{line:3,msg:'cannot find symbol\n  symbol:   class ArrayList\n  location: class Main'},
  code:`// falta: import java.util.*;
public class Main {
    List<String> nombres = new ArrayList<>();
}`,
  a:'Falta el <code>import java.util.*;</code> (o <code>import java.util.ArrayList;</code>) al principio del fichero. Las colecciones están en el paquete <code>java.util</code>.',
  a_ca:'Falta l’<code>import java.util.*;</code> (o <code>import java.util.ArrayList;</code>) al principi del fitxer. Les col·leccions són al paquet <code>java.util</code>.',
  run:function*(){}},
 {q:'«reference to List is ambiguous»',q_ca:'«reference to List is ambiguous»',
  compile:{line:3,msg:'reference to List is ambiguous\n  both interface java.util.List in java.util and class java.awt.List in java.awt match'},
  code:`import java.util.*;
import java.awt.*;        // lo ha añadido el IDE
List<String> nombres = new ArrayList<>();`,
  a:'Hay dos <code>List</code>: la de colecciones (<code>java.util</code>) y una de ventanas gráficas (<code>java.awt</code>). Con los dos <code>import *</code> Java no sabe cuál quieres. Borra el import que no toca (normalmente lo añade el IDE al autocompletar).',
  a_ca:'Hi ha dues <code>List</code>: la de col·leccions (<code>java.util</code>) i una de finestres gràfiques (<code>java.awt</code>). Amb els dos <code>import *</code> Java no sap quina vols. Esborra l’import que no toca (normalment l’afegeix l’IDE en autocompletar).',
  run:function*(){}},
 {q:'¿Puedo meter una lista dentro de sí misma?',q_ca:'Puc ficar una llista dins de si mateixa?',
  code:`List<Object> l = new ArrayList<>();
l.add("Ana");
l.add(l);
System.out.println(l);`,
  a:'Sí, y Java lo detecta al imprimir para no entrar en un bucle infinito: <code>[Ana, (this Collection)]</code>. Curioso, pero no tiene ninguna utilidad.',
  a_ca:'Sí, i Java ho detecta en imprimir per no entrar en un bucle infinit: <code>[Ana, (this Collection)]</code>. Curiós, però no té cap utilitat.',
  run:function*(rt){yield 1;const l=new JList();rt.v('l',l,'List<Object>');yield 2;l.add('Ana');yield 3;rt.note('La lista se contiene a sí misma');yield 4;rt.out('[Ana, (this Collection)]');}},
],
'array-fijo':[
 {q:'¿Por qué al imprimir un array sale algo raro?',q_ca:'Per què en imprimir un array surt una cosa estranya?',
  code:`String[] nombres = {"Ana", "Luis"};
System.out.println(nombres);
System.out.println(Arrays.toString(nombres));`,
  a:'Un array no sabe imprimirse: sale su tipo y una dirección, como <code>[Ljava.lang.String;@24d46ca6</code> (el número cambia en cada ejecución). Para ver el contenido: <code>Arrays.toString(nombres)</code>. Las listas, en cambio, sí se imprimen bien.',
  a_ca:'Un array no sap imprimir-se: surt el seu tipus i una adreça, com <code>[Ljava.lang.String;@24d46ca6</code> (el número canvia a cada execució). Per veure el contingut: <code>Arrays.toString(nombres)</code>. Les llistes, en canvi, sí que s’imprimeixen bé.',
  run:function*(rt){yield 1;rt.v('nombres',new JArray(2,['Ana','Luis'],'String'),'String[]');yield 2;rt.out('[Ljava.lang.String;@24d46ca6');rt.note('Tipo + dirección de memoria, no el contenido');yield 3;rt.out('[Ana, Luis]');}},
],
'set-orden':[
 {q:'¡El HashSet ordena los números!',q_ca:'El HashSet ordena els números!',
  code:`Set<Integer> a = new HashSet<>(Arrays.asList(3, 1, 2));
System.out.println(a);
Set<Integer> b = new HashSet<>(Arrays.asList(3, 1, 2, 20, 17));
System.out.println(b);`,
  a:'Parece que sí con números pequeños (<code>[1, 2, 3]</code>), pero es casualidad: el hash de un Integer es el propio número y cae en la casilla de su valor. Con 17 y 20 se ve que no: <code>[1, 17, 2, 3, 20]</code>. Si necesitas orden, TreeSet.',
  a_ca:'Ho sembla amb números petits (<code>[1, 2, 3]</code>), però és casualitat: el hash d’un Integer és el mateix número i cau a la casella del seu valor. Amb 17 i 20 es veu que no: <code>[1, 17, 2, 3, 20]</code>. Si necessites ordre, TreeSet.',
  run:function*(rt){yield 1;const a=new JSet('HashSet');[3,1,2].forEach(x=>a.add(x));rt.v('a',a,'Set<Integer>');yield 2;rt.out(a);yield 3;const b=new JSet('HashSet');[3,1,2,20,17].forEach(x=>b.add(x));rt.v('b',b,'Set<Integer>');rt.note('17 cae en la casilla 1 (17 % 16) y 20 en la 4');yield 4;rt.out(b);}},
 {q:'¿Puedo guardar null en un TreeSet?',q_ca:'Puc guardar null en un TreeSet?',
  code:`Set<String> t = new TreeSet<>();
t.add(null);`,
  a:'No: <code>NullPointerException</code>, porque para ordenarlo tiene que compararlo con los demás. Un HashSet sí acepta un <code>null</code>.',
  a_ca:'No: <code>NullPointerException</code>, perquè per ordenar-lo l’ha de comparar amb els altres. Un HashSet sí que accepta un <code>null</code>.',
  run:function*(rt){yield 1;rt.v('t',new JSet('TreeSet'),'Set<String>');yield 2;throw new JavaEx('NullPointerException','Cannot invoke "java.lang.Comparable.compareTo(Object)" because "k1" is null');}},
],
'genericos':[
 {q:'¿Puedo comparar dos Integer con ==?',q_ca:'Puc comparar dos Integer amb ==?',
  code:`Integer a = 127, b = 127;
System.out.println(a == b);
Integer c = 128, d = 128;
System.out.println(c == d);
System.out.println(c.equals(d));`,
  a:'Trampa: <code>true</code> con 127 pero <code>false</code> con 128. Java reutiliza los objetos Integer de −128 a 127, así que <code>==</code> «funciona» hasta que deja de hacerlo. Con objetos, siempre <code>equals</code>.',
  a_ca:'Parany: <code>true</code> amb 127 però <code>false</code> amb 128. Java reutilitza els objectes Integer de −128 a 127, així que <code>==</code> «funciona» fins que deixa de fer-ho. Amb objectes, sempre <code>equals</code>.',
  run:function*(rt){yield 1;rt.v('a',127,'Integer');rt.v('b',127,'Integer');yield 2;rt.out(true);rt.note('Mismo objeto reutilizado (caché de −128 a 127)');yield 3;rt.v('c',128,'Integer');rt.v('d',128,'Integer');yield 4;rt.out(false);rt.note('128 está fuera de la caché: dos objetos distintos');yield 5;rt.out(true);}},
],
'aslist-fija':[
 {q:'¿Y Arrays.asList con un int[]?',q_ca:'I Arrays.asList amb un int[]?',
  code:`int[] nums = {1, 2, 3};
System.out.println(Arrays.asList(nums).size());
Integer[] nums2 = {1, 2, 3};
System.out.println(Arrays.asList(nums2).size());`,
  a:'Con <code>int[]</code> da <b>1</b>, no 3: crea una lista con un solo elemento, el array entero (porque <code>int</code> es primitivo y no puede ir en una lista). Con <code>Integer[]</code> sí da 3.',
  a_ca:'Amb <code>int[]</code> dona <b>1</b>, no 3: crea una llista amb un sol element, l’array sencer (perquè <code>int</code> és primitiu i no pot anar en una llista). Amb <code>Integer[]</code> sí que dona 3.',
  run:function*(rt){yield 1;rt.v('nums',new JArray(3,[1,2,3],'int'),'int[]');yield 2;rt.out(1);rt.note('List<int[]> con un único elemento: el array');yield 3;rt.v('nums2',new JArray(3,[1,2,3],'Integer'),'Integer[]');yield 4;rt.out(3);}},
 {q:'¿List.of es como un ArrayList?',q_ca:'List.of és com un ArrayList?',
  code:`List<String> l = List.of("a", "b");
System.out.println(l);
l.add("c");`,
  a:'No: <code>List.of</code> crea una lista <b>inmutable</b>. Se imprime bien, pero <code>add</code>, <code>remove</code> y hasta <code>set</code> lanzan <code>UnsupportedOperationException</code>.',
  a_ca:'No: <code>List.of</code> crea una llista <b>immutable</b>. S’imprimeix bé, però <code>add</code>, <code>remove</code> i fins i tot <code>set</code> llancen <code>UnsupportedOperationException</code>.',
  run:function*(rt){yield 1;rt.v('l',asList('a','b'),'List<String>');yield 2;rt.out('[a, b]');yield 3;throw new JavaEx('UnsupportedOperationException','');}},
],
'collections-numeros':[
 {q:'¿Puedo ordenar una lista con null?',q_ca:'Puc ordenar una llista amb null?',
  code:`List<String> l = new ArrayList<>(Arrays.asList("b", null, "a"));
Collections.sort(l);`,
  a:'No: <code>NullPointerException</code>. Para ordenar hay que comparar, y <code>null</code> no se puede comparar con nada.',
  a_ca:'No: <code>NullPointerException</code>. Per ordenar cal comparar, i <code>null</code> no es pot comparar amb res.',
  run:function*(rt){yield 1;rt.v('l',L('b',null,'a'),'List<String>');yield 2;throw new JavaEx('NullPointerException','Cannot invoke "java.lang.Comparable.compareTo(Object)" because "a[runHi]" is null');}},
],
};
for(const k in WI3)WI[k]=(WI[k]||[]).concat(WI3[k]);
for(const ex of EX){const w=WI[ex.id];if(!w)continue;for(const c of w)ex.variants.push(Object.assign({wi:true,label:c.q},c));}
