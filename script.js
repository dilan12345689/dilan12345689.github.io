console.log("Hola desde JavaScript");

let nombre = "Dilan";
const edad = 14;

console.log(nombre);
console.log(edad);

nombre = "Dilan Zarza";
console.log(nombre);

console.log(`Hola, ${nombre}, tenés ${edad} años.`);

const marca = document.querySelector(".marca");
console.log(marca);

marca.textContent = "Dilan Zarza";

const titulo = document.querySelector("h1");
console.log(titulo.textContent);
titulo.textContent = "Hola, soy Dilan y estoy aprendiendo JavaScript";

const subtitulo = document.querySelector("h2");
subtitulo.classList.add("destacado");

document.title = "Dilan — aprendiendo a programar";

document.querySelector(".no-existe").textContent = "hola";