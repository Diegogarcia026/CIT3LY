// CIT3LY - Prototipo
// pruebas.js: pruebas automaticas de las reglas de negocio (reglas.js)
// Se usa una fecha "ahora" fija para que el resultado siempre sea el mismo

var AHORA = new Date("2026-12-10T12:00");
var NEGOCIO_PRUEBA = { horaApertura: "09:00", horaCierre: "20:00" };
var resultados = [];

function probar(id, regla, descripcion, esperado, obtenido) {
  resultados.push({ id: id, regla: regla, descripcion: descripcion,
                    esperado: esperado, obtenido: obtenido, paso: esperado == obtenido });
}

function cita(empleadoId, fecha, horaInicio, duracion, estado) {
  return { empleadoId: empleadoId, fecha: fecha, horaInicio: horaInicio,
           horaFin: calcularHoraFin(horaInicio, duracion), estado: estado || "pendiente" };
}

// CP-03 (RF-06): cita valida de 30 min manana a las 10:00
var c3 = cita(1, "2026-12-11", "10:00", 30);
probar("CP-03", "RF-06", "Cita valida: corte de 30 min, manana 10:00",
       "valida, de 10:00 a 10:30",
       (validarCita(c3, [], NEGOCIO_PRUEBA, AHORA) == "" ? "valida" : "rechazada") + ", de " + c3.horaInicio + " a " + c3.horaFin);

// CP-04 (RN-01): fecha de ayer
var c4 = cita(1, "2026-12-09", "10:00", 30);
probar("CP-04", "RN-01", "Cita con fecha de ayer", "rechazada",
       validarCita(c4, [], NEGOCIO_PRUEBA, AHORA) == "" ? "valida" : "rechazada");

// CP-05 (RN-02): 22:00 con cierre a las 20:00
var c5 = cita(1, "2026-12-11", "22:00", 30);
probar("CP-05", "RN-02", "Cita a las 22:00 con cierre a las 20:00", "rechazada",
       validarCita(c5, [], NEGOCIO_PRUEBA, AHORA) == "" ? "valida" : "rechazada");

// CP-06 (RN-03): dos citas al mismo empleado a las 10:00
var existentes = [cita(1, "2026-12-11", "10:00", 30)];
var c6 = cita(1, "2026-12-11", "10:00", 30);
probar("CP-06", "RN-03", "Segunda cita al mismo empleado a las 10:00", "rechazada",
       validarCita(c6, existentes, NEGOCIO_PRUEBA, AHORA) == "" ? "valida" : "rechazada");

// CP-07 (RN-04): cancelar una cita que empieza en 1 hora
var c7 = cita(1, "2026-12-10", "13:00", 30);
probar("CP-07", "RN-04", "Cancelar cita que empieza en 1 hora", "no permite",
       puedeCancelar(c7, AHORA) ? "permite" : "no permite");

// CP-08 (RN-04 y RN-05): cancelar con 5 horas y que el horario vuelva a estar libre
var c8 = cita(1, "2026-12-10", "17:00", 30);
var sePuede = puedeCancelar(c8, AHORA);
c8.estado = "cancelada";
var libre = horariosLibres(1, "2026-12-10", 30, [c8], NEGOCIO_PRUEBA, AHORA).indexOf("17:00") != -1;
probar("CP-08", "RN-05", "Cancelar cita con 5 horas; el horario vuelve a estar libre",
       "permite y queda libre",
       (sePuede ? "permite" : "no permite") + " y " + (libre ? "queda libre" : "sigue ocupado"));

// Mostrar resultados
var html = "";
var pasaron = 0;
for (var i = 0; i < resultados.length; i++) {
  var r = resultados[i];
  if (r.paso) pasaron++;
  html += "<tr class='" + (r.paso ? "ok" : "error") + "'><td>" + r.id + "</td><td>" + r.regla + "</td><td>" +
          r.descripcion + "</td><td>" + r.esperado + "</td><td>" + r.obtenido + "</td><td>" +
          (r.paso ? "PASO" : "FALLO") + "</td></tr>";
}
document.getElementById("tablaPruebas").innerHTML = html;
document.getElementById("resumen").innerHTML = pasaron + " de " + resultados.length + " pruebas pasaron.";
