// CIT3LY - Prototipo
// servicios.js: catalogo con filtro (HU-09) y alta de servicios (HU-02)

function mostrarServicios() {
  var texto = document.getElementById("filtroNombre").value.toLowerCase();
  var precioMax = document.getElementById("filtroPrecio").value;
  var servicios = obtenerServicios();
  var html = "";

  for (var i = 0; i < servicios.length; i++) {
    var s = servicios[i];
    if (!s.activo) continue;   // RF-11: los desactivados no aparecen
    if (texto != "" && s.nombre.toLowerCase().indexOf(texto) == -1) continue;
    if (precioMax != "" && s.precio > parseFloat(precioMax)) continue;
    html += "<tr><td>" + s.nombre + "</td><td>" + s.descripcion + "</td><td>" +
            s.duracionMinutos + " min</td><td>$" + s.precio + "</td></tr>";
  }
  if (html == "") html = "<tr><td colspan='4'>No hay servicios con ese filtro.</td></tr>";
  document.getElementById("tablaServicios").innerHTML = html;
}

function agregarServicio() {
  var nombre = document.getElementById("srvNombre").value.trim();
  var descripcion = document.getElementById("srvDescripcion").value.trim();
  var duracion = parseInt(document.getElementById("srvDuracion").value);
  var precio = parseFloat(document.getElementById("srvPrecio").value);

  if (nombre == "" || isNaN(duracion) || duracion <= 0 || isNaN(precio)) {
    mensaje("msgServicio", "El servicio necesita nombre, duracion y precio.", true);
    return;
  }

  var servicios = obtenerServicios();
  servicios.push({
    id: servicios.length + 1, nombre: nombre, descripcion: descripcion,
    duracionMinutos: duracion, precio: precio, activo: true
  });
  guardar("servicios", servicios);
  mensaje("msgServicio", "Servicio guardado.", false);
  llenarSelectServicios();
}

function llenarSelectServicios() {
  var servicios = obtenerServicios();
  var html = "<option value=''>Elige un servicio</option>";
  for (var i = 0; i < servicios.length; i++) {
    if (servicios[i].activo) {
      html += "<option value='" + servicios[i].id + "'>" + servicios[i].nombre +
              " (" + servicios[i].duracionMinutos + " min)</option>";
    }
  }
  document.getElementById("citaServicio").innerHTML = html;
}
