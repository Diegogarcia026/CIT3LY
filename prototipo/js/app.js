// CIT3LY - Prototipo
// app.js: cambia de pantalla segun el usuario (cliente o administrador)

function mensaje(idElemento, texto, esError) {
  var el = document.getElementById(idElemento);
  el.innerHTML = texto;
  el.className = esError ? "mensaje error" : "mensaje ok";
}

function mostrarPantalla() {
  var usuario = usuarioActual();
  document.getElementById("pantallaLogin").style.display = "none";
  document.getElementById("pantallaCliente").style.display = "none";
  document.getElementById("pantallaAdmin").style.display = "none";
  document.getElementById("barraUsuario").style.display = "none";

  if (usuario == null) {
    document.getElementById("pantallaLogin").style.display = "block";
    return;
  }

  document.getElementById("barraUsuario").style.display = "block";
  document.getElementById("nombreUsuario").innerHTML = usuario.nombre + " (" + usuario.rol + ")";

  if (usuario.rol == "admin") {
    document.getElementById("pantallaAdmin").style.display = "block";
    llenarSelectEmpleadosReporte();
    mostrarAgenda();
  } else {
    document.getElementById("pantallaCliente").style.display = "block";
    llenarSelectServicios();
    mostrarServicios();
    mostrarMisCitas();
  }
}

window.onload = function () {
  document.getElementById("nombreNegocio").innerHTML = NEGOCIO.nombre + " · " +
    NEGOCIO.horaApertura + " a " + NEGOCIO.horaCierre;
  var d = new Date();
  var hoy = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  document.getElementById("citaFecha").min = hoy;
  mostrarPantalla();
};
