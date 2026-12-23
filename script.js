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

const boton = document.querySelector("#btn-saludo");
const mensaje = document.querySelector("#mensaje");

console.log(boton);
console.log(mensaje);

boton.addEventListener("click", function () {
  mensaje.textContent = "¡Hola! Gracias por hacer clic 👋";
});

const btnColor = document.querySelector("#btn-color");

btnColor.addEventListener("click", () => {
  titulo.style.color = "#e53935";
});

function saludar() {
  console.log("¡Hola desde la función!");
}

boton.addEventListener("click", saludar);

let puntos = Number(localStorage.getItem("puntos")) || 0;

const puntosTexto = document.querySelector("#puntos");
const btnSumar = document.querySelector("#btn-sumar");
const btnReiniciar = document.querySelector("#btn-reiniciar");
const aviso = document.querySelector("#aviso");
puntosTexto.textContent = puntos;

btnSumar.addEventListener("click", () => {
  puntos = puntos + 1;
  puntosTexto.textContent = puntos;
  localStorage.setItem("puntos", puntos);

    if (puntos >= 10) {
    aviso.textContent = "¡Vas bien! 🎉";
  }
});

btnReiniciar.addEventListener("click", () => {
  puntos = 0;
  puntosTexto.textContent = puntos;
  localStorage.setItem("puntos", puntos);
  aviso.textContent = "";
});

let proyectos = ["Mi página", "Contador de puntos", "Adivinador", "Mi portfolio"];

const guardado = localStorage.getItem("proyectos");
if (guardado) {
  proyectos = JSON.parse(guardado);
}

console.log(proyectos);
console.log(proyectos[0]);
console.log(proyectos.length);

const listaProyectos = document.querySelector("#lista-proyectos");

function dibujarProyectos() {
  listaProyectos.innerHTML = "";
  for (let i = 0; i < proyectos.length; i++) {
    const li = document.createElement("li");
    li.textContent = proyectos[i];
    const boton = document.createElement("button");
    boton.textContent = "✕";
    boton.classList.add("boton-borrar");
    boton.addEventListener("click", () => {
      proyectos.splice(i, 1);
      localStorage.setItem("proyectos", JSON.stringify(proyectos));
      dibujarProyectos();
    });
    li.appendChild(boton);
    listaProyectos.appendChild(li);
  }
}

dibujarProyectos();

const inputProyecto = document.querySelector("#nuevo-proyecto");
const btnAgregar = document.querySelector("#btn-agregar");
let agregados = 0;

btnAgregar.addEventListener("click", () => {
  const texto = inputProyecto.value;

    if (texto === "") {
    aviso.textContent = "Escribí un nombre primero";
    return;
  }
  proyectos.push(texto);
  localStorage.setItem("proyectos", JSON.stringify(proyectos));

  dibujarProyectos();

  inputProyecto.value = "";

  agregados = agregados + 1;
  aviso.textContent = `Agregaste ${agregados} proyecto(s)`;
});

inputProyecto.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    btnAgregar.click();
  }
});
