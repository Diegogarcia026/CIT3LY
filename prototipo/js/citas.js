// CIT3LY - Prototipo
// citas.js: agendar cita (HU-06, HU-05) y mis citas / cancelar (HU-07)

// Paso 1: al elegir servicio se muestran los empleados que lo atienden
function cambiarServicio() {
  var servicioId = document.getElementById("citaServicio").value;
  var html = "<option value=''>Elige un empleado</option>";
  for (var i = 0; i < EMPLEADOS.length; i++) {
    if (EMPLEADOS[i].servicios.indexOf(parseInt(servicioId)) != -1) {
      html += "<option value='" + EMPLEADOS[i].id + "'>" + EMPLEADOS[i].nombre + "</option>";
    }
  }
  document.getElementById("citaEmpleado").innerHTML = html;
  mostrarHorarios();
}

// Paso 2: con empleado y fecha se muestran los horarios libres
function mostrarHorarios() {
  var servicio = buscarServicio(document.getElementById("citaServicio").value);
  var empleadoId = document.getElementById("citaEmpleado").value;
  var fecha = document.getElementById("citaFecha").value;
  var select = document.getElementById("citaHora");

  if (servicio == null || empleadoId == "" || fecha == "") {
    select.innerHTML = "<option value=''>Primero elige servicio, empleado y fecha</option>";
    return;
  }

  var libres = horariosLibres(empleadoId, fecha, servicio.duracionMinutos, obtenerCitas(), NEGOCIO, new Date());
  if (libres.length == 0) {
    select.innerHTML = "<option value=''>No hay horarios libres ese dia</option>";
    return;
  }
  var html = "";
  for (var i = 0; i < libres.length; i++) {
    html += "<option value='" + libres[i] + "'>" + libres[i] + "</option>";
  }
  select.innerHTML = html;
}

// Paso 3: confirmar. Se vuelve a validar por si otro cliente ocupo el horario
function agendarCita() {
  var usuario = usuarioActual();
  var servicio = buscarServicio(document.getElementById("citaServicio").value);
  var empleadoId = document.getElementById("citaEmpleado").value;
  var fecha = document.getElementById("citaFecha").value;
  var hora = document.getElementById("citaHora").value;

  if (servicio == null || empleadoId == "" || fecha == "" || hora == "") {
    mensaje("msgCita", "Completa todos los datos de la cita.", true);
    return;
  }

  var cita = {
    id: Date.now(),
    cliente: usuario.correo,
    servicioId: servicio.id,
    empleadoId: parseInt(empleadoId),
    fecha: fecha,
    horaInicio: hora,
    horaFin: calcularHoraFin(hora, servicio.duracionMinutos),
    estado: "pendiente"
  };

  var citas = obtenerCitas();
  var error = validarCita(cita, citas, NEGOCIO, new Date());
  if (error != "") {
    mensaje("msgCita", error, true);
    mostrarHorarios();
    return;
  }

  citas.push(cita);
  guardar("citas", citas);
  mensaje("msgCita", "Cita agendada: " + fecha + " de " + cita.horaInicio + " a " + cita.horaFin + " (pendiente).", false);
  mostrarHorarios();
  mostrarMisCitas();
}

function mostrarMisCitas() {
  var usuario = usuarioActual();
  var citas = obtenerCitas();
  var ahora = new Date();
  var html = "";

  for (var i = 0; i < citas.length; i++) {
    var c = citas[i];
    if (c.cliente != usuario.correo) continue;   // RF-07: solo sus citas
    var boton = puedeCancelar(c, ahora)
      ? "<button onclick='cancelarMiCita(" + c.id + ")'>Cancelar</button>"
      : "";
    html += "<tr><td>" + c.fecha + "</td><td>" + c.horaInicio + " - " + c.horaFin + "</td><td>" +
            buscarServicio(c.servicioId).nombre + "</td><td>" + buscarEmpleado(c.empleadoId).nombre +
            "</td><td>" + c.estado + "</td><td>" + boton + "</td></tr>";
  }
  if (html == "") html = "<tr><td colspan='6'>Todavia no tienes citas.</td></tr>";
  document.getElementById("tablaMisCitas").innerHTML = html;
}

function cancelarMiCita(id) {
  var citas = obtenerCitas();
  for (var i = 0; i < citas.length; i++) {
    if (citas[i].id == id) {
      if (!puedeCancelar(citas[i], new Date())) {
        alert("Solo puedes cancelar con al menos 2 horas de anticipacion.");
        return;
      }
      if (!confirm("Seguro que quieres cancelar la cita?")) return;
      citas[i].estado = "cancelada";   // RN-05: el horario queda libre otra vez
    }
  }
  guardar("citas", citas);
  mostrarMisCitas();
  mostrarHorarios();
}
