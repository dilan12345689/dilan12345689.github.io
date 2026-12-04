# Semana 2 — HTML y CSS

Del 30 de noviembre al 6 de diciembre. Meta: **una página personal publicada en internet**.

## Cómo se trabaja

- Un solo archivo que crece: `index.html` (más `style.css` desde el día 2).
- Antes de guardar, **predecí** qué va a cambiar en pantalla. Después `F5` y comparás.
- Cada día termina con el validador sin errores: https://validator.w3.org/#validate_by_upload
- Si un día te traba más de 40 minutos: anotalo en el cuaderno y seguí al día siguiente.
- Un commit por día (desde el día 2).

## Día 1 — Estructura válida y etiquetas de texto (30/11) ✅

1. Cerrar el `<head>` **después** del `</style>`, no antes.
2. Mover el `</body>` al final, justo antes de `</html>`.
3. Agregar un `<h3>` con un subtítulo propio.
4. Agregar una lista ordenada `<ol>` con tus 3 metas para esta semana.
5. Agregar un link con `<a href="...">Mi GitHub</a>` a tu perfil.
6. Validar el archivo y dejarlo sin errores.

## Día 2 — CSS en archivo aparte y clases (1/12)

7. Crear `style.css` y pasar todas las reglas ahí. Borrar el `<style>` del HTML.
8. Enlazarlo con `<link rel="stylesheet" href="style.css">` adentro del `<head>`.
9. Crear una clase `.destacado` y aplicarla a un párrafo.
10. Agrupar selectores: `h1, h2 { ... }`.
11. `git init` en la carpeta `web` y primer commit.

## Día 3 — La caja: margin, padding, border (2/12)

12. Agregar `* { box-sizing: border-box; }` y entender qué cambia.
13. Envolver el contenido en un `<div class="contenedor">` con `max-width: 700px; margin: 0 auto;`.
14. Convertir la lista en una **tarjeta**: `padding`, `border`, `border-radius`.
15. Agregar `box-shadow` y comparar con y sin sombra.

## Día 4 — Flexbox (3/12)

16. Armar una barra de navegación `<nav>` con `display: flex` y `gap`.
17. Poner los `<li>` de la lista en fila con `justify-content: space-between`.
18. Probar `align-items: center` y anotar la diferencia con `flex-start`.

## Día 5 — Tipografía, colores y hover (4/12)

19. Definir variables de color en `:root { --azul: #1e88e5; }` y usarlas con `var(--azul)`.
20. `line-height: 1.6` en el `body` y tamaños en `rem`.
21. Agregar `:hover` + `transition` a los links y a un botón.

## Día 6 — Responsive (4/12, junto con el día 5)

22. `img { max-width: 100%; height: auto; }` y agregar una foto propia.
23. `@media (max-width: 600px)` que ponga el `nav` en columna.
24. Probar achicando la ventana del navegador hasta que parezca un celular.

## Día 7 — Publicar con GitHub Pages (7/12)

25. Escribir `README.md` explicando qué es la página.
26. Crear el repo `dilan12345689.github.io` en GitHub y subir todo.
27. Activar Pages en *Settings → Pages* y esperar el link.
28. Abrir la página desde el celular con datos móviles.

## Material de la semana

- **MDN en español** — https://developer.mozilla.org/es/docs/Learn — la referencia oficial.
- **freeCodeCamp** — https://www.freecodecamp.org/espanol/learn/responsive-web-design/ — certificación gratuita de diseño web responsivo.
- **Validador W3C** — https://validator.w3.org/#validate_by_upload — el mismo que usan los profesionales.
- **CSS Diner** — https://flukeout.github.io/ — juego para practicar selectores (en inglés, se entiende solo).
