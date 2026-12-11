// CIT3LY - Prototipo
// admin.js: agenda del dia y cambio de estado (HU-08), reporte (HU-10)

function mostrarAgenda() {
  var fecha = document.getElementById("agendaFecha").value;
  var citas = obtenerCitas();
  var html = "";

  for (var i = 0; i < citas.length; i++) {
    var c = citas[i];
    if (fecha != "" && c.fecha != fecha) continue;
    html += "<tr><td>" + c.fecha + "</td><td>" + c.horaInicio + " - " + c.horaFin + "</td><td>" +
            c.cliente + "</td><td>" + buscarServicio(c.servicioId).nombre + "</td><td>" +
            buscarEmpleado(c.empleadoId).nombre + "</td><td>" + c.estado + "</td><td>" +
            "<button onclick=\"cambiarEstado(" + c.id + ",'confirmada')\">Confirmar</button> " +
            "<button onclick=\"cambiarEstado(" + c.id + ",'cancelada')\">Cancelar</button> " +
            "<button onclick=\"cambiarEstado(" + c.id + ",'completada')\">Completar</button></td></tr>";
  }
  if (html == "") html = "<tr><td colspan='7'>No hay citas para esa fecha.</td></tr>";
  document.getElementById("tablaAgenda").innerHTML = html;
}

function cambiarEstado(id, nuevoEstado) {
  var citas = obtenerCitas();
  for (var i = 0; i < citas.length; i++) {
    if (citas[i].id == id) {
      // CU-06 E1: una cita cancelada no se puede completar
      if (citas[i].estado == "cancelada" && nuevoEstado == "completada") {
        alert("No se puede completar una cita cancelada.");
        return;
      }
      citas[i].estado = nuevoEstado;
    }
  }
  guardar("citas", citas);
  mostrarAgenda();
}

function generarReporte() {
  var fecha = document.getElementById("repFecha").value;
  var empleadoId = document.getElementById("repEmpleado").value;
  var estado = document.getElementById("repEstado").value;
  var citas = obtenerCitas();
  var html = "";
  var total = 0;

  for (var i = 0; i < citas.length; i++) {
    var c = citas[i];
    if (fecha != "" && c.fecha != fecha) continue;
    if (empleadoId != "" && c.empleadoId != empleadoId) continue;
    if (estado != "" && c.estado != estado) continue;
    total++;
    html += "<tr><td>" + c.fecha + "</td><td>" + c.horaInicio + "</td><td>" + c.cliente + "</td><td>" +
            buscarEmpleado(c.empleadoId).nombre + "</td><td>" + c.estado + "</td></tr>";
  }
  document.getElementById("tablaReporte").innerHTML = html;
  document.getElementById("totalReporte").innerHTML = "Total de citas: " + total;
}

function llenarSelectEmpleadosReporte() {
  var html = "<option value=''>Todos</option>";
  for (var i = 0; i < EMPLEADOS.length; i++) {
    html += "<option value='" + EMPLEADOS[i].id + "'>" + EMPLEADOS[i].nombre + "</option>";
  }
  document.getElementById("repEmpleado").innerHTML = html;
}
