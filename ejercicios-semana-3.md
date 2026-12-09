# Semana 3 — JavaScript

7 sesiones, a partir del **9/12**. Meta: **que tu página reaccione** (botones, clics, datos).

Se trabaja sobre el mismo proyecto: `C:\Users\pc1\Documents\web`
(ya publicado en https://dilan12345689.github.io).

> Las fechas son **orientativas**. Si un día no sale, la sesión se corre y listo:
> lo que importan son las 7 sesiones, no el calendario.

## Cómo se trabaja

- Un archivo nuevo: `script.js`.
- Un commit por sesión y `git push` al final (la web se actualiza sola en 1-2 min).
- La **consola** (F12) es tu ventana al programa: ahí ves los errores y tus mensajes.
- Si algo no funciona: **abrí la consola primero**, siempre.
- Si una sesión te traba más de 40 minutos: anotá la duda y seguí.

## Sesión 1 — Primer script y la consola

1. Crear `script.js` y enlazarlo con `<script src="script.js" defer></script>` al final del `<body>`.
2. `console.log("Hola desde JavaScript")` y verlo en la consola (F12).
3. Variables: `let` (cambia) y `const` (no cambia). Guardar nombre y edad.
4. Mostrar un saludo con template string: `` `Hola, ${nombre}` ``.
5. Provocar un error a propósito y leerlo en la consola.

## Sesión 2 — Buscar elementos y cambiarlos

6. `document.querySelector(".marca")` y verlo con `console.log`.
7. Cambiar el texto de un elemento con `.textContent`.
8. Agregar y quitar una clase con `.classList.add()` / `.classList.remove()`.
9. Cambiar el `title` de la pestaña desde JavaScript.

## Sesión 3 — Eventos: el clic

10. Agregar al HTML un `<button id="btn-saludo">Saludame</button>`.
11. `addEventListener("click", ...)` y una función que muestre un mensaje.
12. Escribir la misma función como función flecha y comparar.
13. Un botón que cambie el color del título al hacer clic.

## Sesión 4 — Condicionales y contador

14. Contador: `let puntos = 0`, botón que sume 1 y muestre el total en la página.
15. Botón "reiniciar" que vuelva a 0.
16. `if` para mostrar "¡Vas bien!" a partir de 10 puntos.
17. Mostrar el número en un `<span id="puntos">` con `textContent`.

## Sesión 5 — Listas de datos y bucles

18. Un array: `const proyectos = ["Mi página", "Calculadora", "Adivinador"]`.
19. Recorrerlo con `for...of` y mostrar cada uno con `console.log`.
20. Generar los `<li>` desde el array (con `innerHTML` o `createElement`).
21. Agregar un proyecto nuevo al array y ver cómo aparece solo al recargar.

## Sesión 6 — Formularios e input

22. `<input id="nombre" placeholder="Tu nombre">` + botón.
23. Leer el valor con `.value` y mostrar un saludo personalizado.
24. Si el campo está vacío, mostrar un aviso en vez de saludar (`if`).
25. Contar cuántas veces se usó el saludo (otro contador).

## Sesión 7 — Publicar y cerrar

26. `git push` y verificar los cambios en https://dilan12345689.github.io
27. Probar en el celular.
28. Escribir `README.md` explicando qué es la página y qué aprendiste.
29. Repaso: qué es una variable, una función, un evento, el DOM.

## Material

- **MDN — JavaScript** (español): https://developer.mozilla.org/es/docs/Learn/JavaScript
- **javascript.info** (inglés, el mejor tutorial que existe): https://javascript.info
- **Consola del navegador**: `F12` → pestaña *Console*. Es la herramienta número uno.
