var notas = JSON.parse(localStorage.getItem("notas")) || [];
var editando = null;
var lista = document.getElementById("lista-notas");
var form = document.getElementById("form-nota");
var buscar = document.getElementById("buscar-nota");

function guardar() {
  localStorage.setItem("notas", JSON.stringify(notas));
  pintar();
}

function pintar() {
  var q = buscar.value.toLowerCase();
  lista.innerHTML = "";
  notas.forEach(function (n, i) {
    if ((n.titulo + " " + n.texto).toLowerCase().indexOf(q) === -1) return;

    var t = document.createElement("article");
    t.className = "tarjeta";
    var h = document.createElement("h3");
    h.textContent = n.titulo;
    var p = document.createElement("p");
    p.textContent = n.texto;

    var bEditar = document.createElement("button");
    bEditar.textContent = "Editar";
    bEditar.onclick = function () {
      form.titulo.value = n.titulo;
      form.texto.value = n.texto;
      editando = i;
      form.titulo.focus();
    };

    var bBorrar = document.createElement("button");
    bBorrar.textContent = "Eliminar";
    bBorrar.onclick = function () {
      if (confirm("¿Eliminar esta nota?")) {
        notas.splice(i, 1);
        guardar();
      }
    };

    t.append(h, p, bEditar, bBorrar);
    lista.appendChild(t);
  });
}

form.onsubmit = function (e) {
  e.preventDefault();
  var nota = { titulo: form.titulo.value, texto: form.texto.value };
  if (!nota.titulo && !nota.texto) return;
  if (editando === null) notas.unshift(nota);
  else notas[editando] = nota;
  editando = null;
  form.reset();
  guardar();
};

buscar.oninput = pintar;
pintar();