# Semana 4 — Que la página recuerde

7 sesiones, a partir del **17/12**. Meta: **que los datos no se pierdan** al recargar
(puntos y proyectos guardados en el navegador con `localStorage`).

Se trabaja sobre el mismo proyecto: `C:\Users\pc1\Documents\web`
(ya publicado en https://dilan12345689.github.io).

> Las fechas son **orientativas**. Si un día no sale, la sesión se corre y listo:
> lo que importan son las 7 sesiones, no el calendario.
> El 24 y 25/12 (fiestas) **no hay práctica** y no generan deuda.

## Cómo se trabaja

- Se sigue usando `script.js` (crece hacia abajo: **`Ctrl + End` antes de escribir**).
- Un commit por sesión y `git push` al final (la web se actualiza sola en 1-2 min).
- La **consola** (F12) es la ventana al programa. Si algo no funciona: consola primero.
- Herramienta nueva de la semana: F12 → **Application** → *Local Storage*.
- Si una sesión te traba más de 40 minutos: anotá la duda y seguí.

## Sesión 1 — Guardar datos en el navegador

30. Qué es `localStorage`: una cajita del navegador que guarda **texto** y sobrevive al recargar.
31. Probarlo en la consola: `localStorage.setItem("nombre", "Dilan")` y `localStorage.getItem("nombre")`.
32. Borrar un dato con `localStorage.removeItem("nombre")`.
33. Ver dónde vive: F12 → **Application** → *Local Storage*. Recargar y comprobar que sigue.

## Sesión 2 — Los puntos que no se pierden

34. Guardar al sumar: `localStorage.setItem("puntos", puntos)` dentro del listener.
35. Leer al cargar: `let puntos = Number(localStorage.getItem("puntos")) || 0;`
36. Mostrar ese valor en pantalla al abrir la página (`puntosTexto.textContent = puntos`).
37. Probar: sumar 3 → `F5` → siguen los 3. Reiniciar → 0 y también queda guardado.

## Sesión 3 — Arrays como texto (JSON)

38. `localStorage` guarda **solo texto**, no arrays → `JSON.stringify(proyectos)`.
39. Recuperarlo con `JSON.parse(...)`; si no hay nada guardado, arrancar con la lista base.
40. Mirar el texto guardado en *Application* y compararlo con el array.
41. Guardar después de cada `push` (los datos se guardan cuando cambian).

## Sesión 4 — Una función que dibuja la lista

42. Función `dibujarProyectos()`: vaciar la lista (`innerHTML = ""`) y recorrer el array.
43. Llamarla al cargar la página y después de agregar un proyecto (no repetir código).
44. Orden correcto: **primero cargar los datos, después dibujar**.

## Sesión 5 — Borrar un proyecto

45. Un botón `✕` dentro de cada `<li>` (con `createElement`).
46. Saber cuál borrar: usar el **índice** del `for` (`proyectos.indexOf(...)` o contador).
47. `splice` para sacarlo del array → guardar → `dibujarProyectos()`.

## Sesión 6 — Borrar todo y confirmar

48. Botón "Borrar todo" con `confirm("¿Seguro?")` (el navegador pregunta sí/no).
49. `localStorage.removeItem(...)` y volver a dibujar la lista vacía.
50. Repaso: dónde vive el estado, qué es una función, por qué se guarda después de cambiar.

## Sesión 7 — Cierre y publicación

51. Corregir la ortografía del `README.md` y agregar "ahora la página recuerda tus datos".
52. Verificar: validador W3C, `node --check script.js`, probar en el celular.
53. Commit + `git push` y mirar la página publicada.
54. Repaso general de la semana y decidir el tema de la Semana 5.

## Material

- **MDN — `localStorage`**: https://developer.mozilla.org/es/docs/Web/API/Window/localStorage
- **MDN — JSON**: https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/JSON
- **MDN — JavaScript** (español): https://developer.mozilla.org/es/docs/Learn/JavaScript
- **Consola y Application**: `F12` → *Console* y *Application*. Son las herramientas número uno.
