// CIT3LY - Prototipo
// reglas.js: reglas de negocio de las citas (RN-01 a RN-05)
// No usa la pagina, por eso se puede probar sola en pruebas/pruebas.html

// "10:30" -> 630 minutos
function aMinutos(hora) {
  var partes = hora.split(":");
  return parseInt(partes[0]) * 60 + parseInt(partes[1]);
}

// 630 -> "10:30"
function aHora(minutos) {
  var h = Math.floor(minutos / 60);
  var m = minutos % 60;
  return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
}

// RF-06: la hora de fin sale de la duracion del servicio
function calcularHoraFin(horaInicio, duracionMinutos) {
  return aHora(aMinutos(horaInicio) + duracionMinutos);
}

// RN-01 a RN-03. Regresa "" si la cita es valida o el mensaje de error
function validarCita(cita, citas, negocio, ahora) {
  var inicioCita = new Date(cita.fecha + "T" + cita.horaInicio);

  // RN-01: no fechas u horas pasadas
  if (inicioCita < ahora) {
    return "No se puede agendar en una fecha u hora que ya paso.";
  }

  // RN-02: dentro del horario de atencion
  if (aMinutos(cita.horaInicio) < aMinutos(negocio.horaApertura) ||
      aMinutos(cita.horaFin) > aMinutos(negocio.horaCierre)) {
    return "La cita esta fuera del horario de atencion (" + negocio.horaApertura + " a " + negocio.horaCierre + ").";
  }

  // RN-03: el empleado no puede tener dos citas que se crucen
  for (var i = 0; i < citas.length; i++) {
    var otra = citas[i];
    if (otra.empleadoId == cita.empleadoId && otra.fecha == cita.fecha && otra.estado != "cancelada") {
      if (aMinutos(cita.horaInicio) < aMinutos(otra.horaFin) &&
          aMinutos(otra.horaInicio) < aMinutos(cita.horaFin)) {
        return "El empleado ya tiene una cita en ese horario.";
      }
    }
  }
  return "";
}

// RN-04: el cliente solo cancela con 2 horas o mas de anticipacion
function puedeCancelar(cita, ahora) {
  if (cita.estado == "cancelada" || cita.estado == "completada") return false;
  var inicioCita = new Date(cita.fecha + "T" + cita.horaInicio);
  var diferenciaHoras = (inicioCita - ahora) / (1000 * 60 * 60);
  return diferenciaHoras >= 2;
}

// RF-05: horarios libres de un empleado (cada 30 min).
// RN-05: las citas canceladas no ocupan horario, asi que ese hueco vuelve a salir libre
function horariosLibres(empleadoId, fecha, duracionMinutos, citas, negocio, ahora) {
  var libres = [];
  var inicio = aMinutos(negocio.horaApertura);
  var cierre = aMinutos(negocio.horaCierre);
  for (var m = inicio; m + duracionMinutos <= cierre; m += 30) {
    var prueba = {
      empleadoId: empleadoId,
      fecha: fecha,
      horaInicio: aHora(m),
      horaFin: aHora(m + duracionMinutos)
    };
    if (validarCita(prueba, citas, negocio, ahora) == "") {
      libres.push(prueba.horaInicio);
    }
  }
  return libres;
}
