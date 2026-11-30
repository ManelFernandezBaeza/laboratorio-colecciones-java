/* Página de inicio: cómo funciona la web y por qué (ES / CA) */
const KEYI='<svg class="keyi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="12" r="4.6"/><path d="M11.6 12H22M18.2 12v4.2M21 12v3.2"/></svg>';
const INICIO={
es:`
<p class="ilead">Esta web sirve para <b>ver por dentro</b> qué hace Java con las colecciones. Cada apartado es un programa pequeño que se ejecuta aquí mismo, línea a línea, como en el depurador de un IDE, pero sin tener que instalar ni escribir nada.</p>
<div class="iwhy"><b>¿Por qué así?</b> Con las colecciones, lo difícil no es escribir <code>lista.add(x)</code>, sino saber qué pasa después: qué hay dentro de la lista, qué devuelve el método, en qué orden sale todo o por qué salta un error. Aquí lo ves en cada momento.</div>

<h2>Cómo estudiar con un apartado</h2>
<ol class="isteps">
<li><b>Lee «La idea».</b> El recuadro azul de arriba resume en pocas líneas lo que tienes que entender.</li>
<li><b>Piensa qué imprimirá</b> el programa antes de ejecutarlo. Si quieres, escríbelo en «Tu predicción»: al final te dirá si has acertado.</li>
<li><b>Ejecútalo paso a paso</b> con el botón <b>Paso</b> y mira cómo cambian las variables en cada línea.</li>
<li><b>Lee «Por qué»</b> al terminar: explica la clave del ejercicio.</li>
<li><b>Prueba los «¿Y si…?»</b>: variantes del mismo código con las dudas más habituales (¿y si borro algo que no está?, ¿y si la lista está vacía?…).</li>
</ol>
<p class="inote">Equivocarte en la predicción no es malo: es justo cuando más se aprende, porque descubres qué creías y qué hace Java de verdad.</p>

<h2>La lista de apartados (a la izquierda)</h2>
<div class="igrid">
<div><h4>Colecciones (I) y (II)</h4>Los apartados siguen el orden del temario: primero listas y conjuntos (I), después mapas y colas (II). Dentro, están agrupados por tema.</div>
<div><h4><span class="ikey">${KEYI}</span> La llave</h4>Marca lo <b>imprescindible</b>: lo que tienes que dominar sí o sí. Los apartados sin llave sirven para ampliar o practicar. Con la casilla «Ver solo lo imprescindible» se ocultan los demás.</div>
<div><h4><span class="itag">reto</span> Retos</h4>Apartados pensados para <b>predecir</b> la salida antes de ejecutar. No tienen trampa escondida: solo hay que aplicar lo que has visto.</div>
<div><h4>El día de clase</h4>La etiqueta de color indica <b>qué día se trabaja en clase</b> cada apartado, con su fecha:
<ul><li><span class="tag day d-lun">Lun 30/11</span> <b>lunes 30 de noviembre</b>: listas y cómo elegir colección.</li>
<li><span class="tag day d-mar">Mar 1/12</span> <b>martes 1 de diciembre</b>: conjuntos (Set) y recorrer.</li>
<li><span class="tag day d-vie">Vie 4/12</span> <b>viernes 4 de diciembre</b>: mapas (Map) y colas (Queue).</li></ul>
Los apartados sin etiqueta no se dan en clase: son para ampliar por tu cuenta. Sirve para repasar lo de cada día o adelantarte al siguiente.</div>
<div><h4>El selector «Clase»</h4>Arriba de la lista. Si eliges un día, solo verás los apartados de esa clase, <b>numerados en el orden</b> en que se ven. Con «Todos los apartados» vuelves a la lista completa.</div>
<div><h4>Enlaces</h4>Cada apartado tiene su propia dirección: puedes guardarla o compartirla y se abrirá directamente en ese apartado.</div>
</div>

<h2>Las partes de cada apartado</h2>
<div class="igrid">
<div><h4>La idea</h4>El recuadro azul: la teoría justa para entender el ejemplo. Léelo antes de ejecutar.</div>
<div><h4>Pestañas</h4>Algunos apartados tienen varias versiones del mismo programa (por ejemplo HashSet, LinkedHashSet y TreeSet). Cambia de pestaña para <b>comparar</b>: así ves qué cambia y qué no.</div>
<div><h4>¿Y si…?</h4>El recuadro amarillo. Cada pregunta cambia el código para probar una duda concreta. Piensa qué pasará antes de ejecutar. Con «Volver al ejemplo» regresas al programa original.</div>
<div><h4>Los botones</h4><ul>
<li><b>Ejecutar</b>: hasta el final (o hasta el siguiente breakpoint).</li>
<li><b>Paso</b>: solo la línea marcada. El mejor para entender.</li>
<li><b>Atrás</b>: deshace la última línea, para volver a mirarla.</li>
<li><b>Animar</b>: avanza solo, línea a línea.</li>
<li><b>Reiniciar</b>: vuelve al principio.</li></ul></div>
<div><h4>El código</h4><ul>
<li><span class="isw" style="background:var(--blueSoft);border-left:3px solid var(--blue)"></span>Línea azul: la <b>siguiente</b> que se va a ejecutar (aún no lo ha hecho).</li>
<li><span class="isw" style="background:var(--red);border-radius:50%"></span>Punto rojo: un <b>breakpoint</b>. Pulsa a la izquierda del número de línea para ponerlo o quitarlo; «Ejecutar» se parará ahí.</li>
<li><span class="isw" style="background:var(--redSoft);border-left:3px solid var(--red)"></span>Línea roja: donde salta un error.</li></ul></div>
<div><h4>Java + pseudocódigo</h4>En los apartados con un algoritmo puedes ver el mismo programa en pseudocódigo al lado. La línea resaltada avanza a la vez en los dos, para relacionar la idea con el código Java.</div>
<div><h4>La línea de tiempo</h4>La barra bajo los botones es toda la ejecución. Arrástrala para saltar a cualquier momento, hacia delante o hacia atrás.</div>
<div><h4>Qué acaba de pasar</h4>A la derecha: explica la línea que se acaba de ejecutar y lo que ha devuelto. Es lo que te diría un profesor a tu lado.</div>
<div><h4>Variables</h4>Lo que contiene cada variable en ese momento. Las listas y los arrays se dibujan como casillas con su posición debajo; los Set, como un grupo sin posiciones; los Map, como parejas clave → valor. El borde azul indica que acaba de cambiar.</div>
<div><h4>Consola</h4>Lo que imprime el programa, igual que en el IDE, incluidos los errores con su nombre (<code>IndexOutOfBoundsException</code>…). Aprender a leer esos nombres te ahorrará mucho tiempo.</div>
<div><h4>Tu predicción</h4>Escribe lo que crees que saldrá, una línea por cada <code>println</code>. Al terminar se compara con la salida real.</div>
<div><h4>Por qué</h4>Aparece al terminar la ejecución: la explicación de lo que ha pasado y la clave del ejercicio.</div>
</div>

<h2>Páginas especiales</h2>
<div class="igrid">
<div><h4>El mapa de las colecciones</h4>Toda la familia de un vistazo: qué interfaces hay, qué clases las implementan y en qué se diferencian.</div>
<div><h4>Métodos de cada interfaz</h4>Una chuleta: los conceptos básicos explicados (qué es una interfaz, un método, un genérico…) y todos los métodos con lo que devuelven y un ejemplo.</div>
<div><h4>Reto: ¿qué colección uso?</h4>Situaciones reales: eliges la colección adecuada y te explica por qué.</div>
<div><h4>Por dentro…</h4>Visualizaciones de cómo funciona una estructura por dentro (por ejemplo, por qué un HashSet no guarda el orden).</div>
</div>

<h2>Arriba a la derecha</h2>
<p><b>Castellano / Català</b> cambia el idioma de toda la web. El <b>sol</b> y la <b>luna</b> cambian entre modo claro y oscuro. La web recuerda lo que elijas.</p>
<p class="ifoot">Empieza por <a href="#array-fijo">«El array se queda corto»</a>, el primer apartado.</p>`,
ca:`
<p class="ilead">Aquesta web serveix per <b>veure per dins</b> què fa Java amb les col·leccions. Cada apartat és un programa petit que s’executa aquí mateix, línia a línia, com al depurador d’un IDE, però sense haver d’instal·lar ni escriure res.</p>
<div class="iwhy"><b>Per què així?</b> Amb les col·leccions, el difícil no és escriure <code>lista.add(x)</code>, sinó saber què passa després: què hi ha dins la llista, què retorna el mètode, en quin ordre surt tot o per què salta un error. Aquí ho veus a cada moment.</div>

<h2>Com estudiar amb un apartat</h2>
<ol class="isteps">
<li><b>Llegeix «La idea».</b> El requadre blau de dalt resumeix en poques línies el que has d’entendre.</li>
<li><b>Pensa què imprimirà</b> el programa abans d’executar-lo. Si vols, escriu-ho a «La teva predicció»: al final et dirà si l’has encertat.</li>
<li><b>Executa’l pas a pas</b> amb el botó <b>Pas</b> i mira com canvien les variables a cada línia.</li>
<li><b>Llegeix «Per què»</b> en acabar: explica la clau de l’exercici.</li>
<li><b>Prova els «I si…?»</b>: variants del mateix codi amb els dubtes més habituals (i si esborro una cosa que no hi és?, i si la llista és buida?…).</li>
</ol>
<p class="inote">Equivocar-te en la predicció no és dolent: és just quan més s’aprèn, perquè descobreixes què et pensaves i què fa Java de debò.</p>

<h2>La llista d’apartats (a l’esquerra)</h2>
<div class="igrid">
<div><h4>Col·leccions (I) i (II)</h4>Els apartats segueixen l’ordre del temari: primer llistes i conjunts (I), després mapes i cues (II). A dins, estan agrupats per tema.</div>
<div><h4><span class="ikey">${KEYI}</span> La clau</h4>Marca l’<b>imprescindible</b>: el que has de dominar sí o sí. Els apartats sense clau serveixen per ampliar o practicar. Amb la casella «Mostra només l’imprescindible» s’amaguen els altres.</div>
<div><h4><span class="itag">repte</span> Reptes</h4>Apartats pensats per <b>predir</b> la sortida abans d’executar. No tenen cap parany amagat: només cal aplicar el que has vist.</div>
<div><h4>El dia de classe</h4>L’etiqueta de color indica <b>quin dia es treballa a classe</b> cada apartat, amb la seva data:
<ul><li><span class="tag day d-lun">Dl 30/11</span> <b>dilluns 30 de novembre</b>: llistes i com triar col·lecció.</li>
<li><span class="tag day d-mar">Dt 1/12</span> <b>dimarts 1 de desembre</b>: conjunts (Set) i recórrer.</li>
<li><span class="tag day d-vie">Dv 4/12</span> <b>divendres 4 de desembre</b>: mapes (Map) i cues (Queue).</li></ul>
Els apartats sense etiqueta no es fan a classe: són per ampliar pel teu compte. Serveix per repassar el de cada dia o avançar-te al següent.</div>
<div><h4>El selector «Classe»</h4>A dalt de la llista. Si tries un dia, només veuràs els apartats d’aquella classe, <b>numerats en l’ordre</b> en què es veuen. Amb «Tots els apartats» tornes a la llista completa.</div>
<div><h4>Enllaços</h4>Cada apartat té la seva pròpia adreça: la pots desar o compartir i s’obrirà directament en aquell apartat.</div>
</div>

<h2>Les parts de cada apartat</h2>
<div class="igrid">
<div><h4>La idea</h4>El requadre blau: la teoria justa per entendre l’exemple. Llegeix-lo abans d’executar.</div>
<div><h4>Pestanyes</h4>Alguns apartats tenen diverses versions del mateix programa (per exemple HashSet, LinkedHashSet i TreeSet). Canvia de pestanya per <b>comparar</b>: així veus què canvia i què no.</div>
<div><h4>I si…?</h4>El requadre groc. Cada pregunta canvia el codi per provar un dubte concret. Pensa què passarà abans d’executar. Amb «Tornar a l’exemple» tornes al programa original.</div>
<div><h4>Els botons</h4><ul>
<li><b>Executa</b>: fins al final (o fins al següent breakpoint).</li>
<li><b>Pas</b>: només la línia marcada. El millor per entendre.</li>
<li><b>Enrere</b>: desfà l’última línia, per tornar-la a mirar.</li>
<li><b>Anima</b>: avança sol, línia a línia.</li>
<li><b>Reinicia</b>: torna al principi.</li></ul></div>
<div><h4>El codi</h4><ul>
<li><span class="isw" style="background:var(--blueSoft);border-left:3px solid var(--blue)"></span>Línia blava: la <b>següent</b> que s’executarà (encara no ho ha fet).</li>
<li><span class="isw" style="background:var(--red);border-radius:50%"></span>Punt vermell: un <b>breakpoint</b>. Prem a l’esquerra del número de línia per posar-lo o treure’l; «Executa» s’hi aturarà.</li>
<li><span class="isw" style="background:var(--redSoft);border-left:3px solid var(--red)"></span>Línia vermella: on salta un error.</li></ul></div>
<div><h4>Java + pseudocodi</h4>Als apartats amb un algorisme pots veure el mateix programa en pseudocodi al costat. La línia ressaltada avança alhora a tots dos, per relacionar la idea amb el codi Java.</div>
<div><h4>La línia de temps</h4>La barra sota els botons és tota l’execució. Arrossega-la per saltar a qualsevol moment, endavant o enrere.</div>
<div><h4>Què acaba de passar</h4>A la dreta: explica la línia que s’acaba d’executar i el que ha retornat. És el que et diria un professor al teu costat.</div>
<div><h4>Variables</h4>El que conté cada variable en aquell moment. Les llistes i els arrays es dibuixen com a caselles amb la posició a sota; els Set, com un grup sense posicions; els Map, com a parelles clau → valor. La vora blava indica que acaba de canviar.</div>
<div><h4>Consola</h4>El que imprimeix el programa, igual que a l’IDE, inclosos els errors amb el seu nom (<code>IndexOutOfBoundsException</code>…). Aprendre a llegir aquests noms t’estalviarà molt de temps.</div>
<div><h4>La teva predicció</h4>Escriu el que creus que sortirà, una línia per cada <code>println</code>. En acabar es compara amb la sortida real.</div>
<div><h4>Per què</h4>Apareix en acabar l’execució: l’explicació del que ha passat i la clau de l’exercici.</div>
</div>

<h2>Pàgines especials</h2>
<div class="igrid">
<div><h4>El mapa de les col·leccions</h4>Tota la família d’un cop d’ull: quines interfícies hi ha, quines classes les implementen i en què es diferencien.</div>
<div><h4>Mètodes de cada interfície</h4>Una xuleta: els conceptes bàsics explicats (què és una interfície, un mètode, un genèric…) i tots els mètodes amb el que retornen i un exemple.</div>
<div><h4>Repte: quina col·lecció faig servir?</h4>Situacions reals: tries la col·lecció adequada i t’explica per què.</div>
<div><h4>Per dins…</h4>Visualitzacions de com funciona una estructura per dins (per exemple, per què un HashSet no guarda l’ordre).</div>
</div>

<h2>A dalt a la dreta</h2>
<p><b>Castellano / Català</b> canvia l’idioma de tota la web. El <b>sol</b> i la <b>lluna</b> canvien entre mode clar i fosc. La web recorda el que triïs.</p>
<p class="ifoot">Comença per <a href="#array-fijo">«L’array es queda curt»</a>, el primer apartat.</p>`};
