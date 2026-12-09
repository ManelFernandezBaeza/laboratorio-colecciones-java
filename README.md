# Laboratorio de colecciones Java

## 👉 [Abrir la web](https://manelfernandezbaeza.github.io/laboratorio-colecciones-java/)

**https://manelfernandezbaeza.github.io/laboratorio-colecciones-java/**

Funciona en el navegador del ordenador y del móvil; no hace falta instalar nada ni tener cuenta.

---

Web interactiva para aprender las colecciones de Java (UF5A02 · M03 · DAM): List, Set, Map y Queue.

Cada apartado es un programa corto que se ejecuta en el navegador **línea a línea**, como en el depurador de un IDE: se ven las variables, la consola, los errores y la explicación de cada paso. No hace falta instalar nada.

## Qué incluye

- Colecciones (I): arrays frente a colecciones, interfaces y genéricos, List, Set, recorrer y borrar mientras se recorre, la clase Collections.
- Colecciones (II): Map y Queue.
- Practicar para el examen: 20 ejercicios con el formato del examen (5 simulacros), con comprobación de la salida, pistas y una solución.
- Breakpoints, ejecución paso a paso y hacia atrás, línea de tiempo y predicción de la salida.
- Preguntas «¿Y si…?» en cada apartado, con las dudas más habituales.
- Vista Java + pseudocódigo en los algoritmos.
- Páginas especiales: mapa de las colecciones, métodos de cada interfaz, ArrayList frente a LinkedList (el cine y el tren), visualizaciones por dentro.
- Castellano y catalán, modo claro y oscuro, y versión para móvil.

La ejecución es **simulada**: no compila Java de verdad, pero las salidas y los mensajes de error se han comprobado con `javac` y `java` reales.

## Cómo modificarla

El código fuente está en `src/`:

| Fichero | Contenido |
|---|---|
| `shell.html` | Estructura, estilos e interfaz |
| `engine_inline.js` | Motor que simula las colecciones de Java (ArrayList, HashSet, TreeMap…) |
| `exercises.js` | Los apartados: código Java y su ejecución paso a paso |
| `whatif*.js` | Las preguntas «¿Y si…?» |
| `teoria.js` | Los textos de «La idea» |
| `ca.js`, `i18n.js` | Traducción al catalán |
| `inicio.js`, `cinetren.js`, `metodos*.js` | Página de inicio y páginas especiales |
| `examen.js`, `examen_page.js` | Ejercicios de práctica para el examen y su página |

Después de cambiar algo en `src/`, genera de nuevo la web:

```bash
python3 build.py
```

Esto crea `index.html`, un único fichero que funciona sin servidor.
