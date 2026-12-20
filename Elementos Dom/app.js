// Referencias
let formulario = document.getElementById("formulario-grupo");
let nombreInput = document.getElementById("nombre-grupo");
let estiloSelect = document.getElementById("estilo-grupo");
let mensaje = document.getElementById("mensaje");
let contador = document.getElementById("contador");
let listaGrupos = document.getElementById("lista-grupos");
let btnResaltar = document.getElementById("btn-resaltar");
let btnLimpiar = document.getElementById("btn-limpiar");
let titulo = document.getElementById("titulo");
  
// Añade un grupo a la lista y actualiza el contador
function anadirGrupo(nombre, estilo) {
  let li = document.createElement("li");
  li.textContent = nombre + " (" + estilo + ")";
  listaGrupos.appendChild(li);
  contador.textContent = "Total de grupos: " + listaGrupos.children.length;
}
 
// Deja en la lista solo los grupos del PDF
function listarGrupos() {
  listaGrupos.innerHTML = "";
  anadirGrupo("Kortatu", "Punk");
  anadirGrupo("Zea Mays", "Rock");
  anadirGrupo("Esne Beltza", "Folk");
  mensaje.textContent = "";
}

// Botón "Listar grupos" creado desde JavaScript
let btnListar = document.createElement("button");
btnListar.type = "button";
btnListar.textContent = "Listar grupos";
btnLimpiar.parentNode.appendChild(btnListar);

listarGrupos();

formulario.addEventListener("submit", function (event) {
  event.preventDefault();
  let nombre = nombreInput.value.trim();

  if (nombre === "") {
    mensaje.textContent = "Debes escribir un nombre de grupo";
    mensaje.style.color = "red";
  } else {
    anadirGrupo(nombre, estiloSelect.value);
    nombreInput.value = "";
    mensaje.textContent = "Grupo añadido correctamente";
    mensaje.style.color = "green";
  }
});

btnResaltar.addEventListener("click", function () {
  titulo.className = titulo.className === "destacado" ? "" : "destacado";
});

btnLimpiar.addEventListener("click", function () {
  listaGrupos.innerHTML = "";
  contador.textContent = "Total de grupos: 0";
  mensaje.textContent = "";
});

btnListar.addEventListener("click", listarGrupos);