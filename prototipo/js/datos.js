// CIT3LY - Prototipo
// datos.js: datos de prueba y funciones para guardar en localStorage
// (en el prototipo no hay base de datos; en la version final se usa MySQL)

var NEGOCIO = {
  nombre: "Barberia El Puerto",
  direccion: "Av. Ruiz Cortines 120, Boca del Rio",
  telefono: "229 000 0000",
  horaApertura: "09:00",
  horaCierre: "20:00"
};

var EMPLEADOS = [
  { id: 1, nombre: "Luis Hernandez", especialidad: "Cortes", servicios: [1, 2] },
  { id: 2, nombre: "Ana Lopez", especialidad: "Color", servicios: [1, 3] }
];

var SERVICIOS_INICIALES = [
  { id: 1, nombre: "Corte de cabello", descripcion: "Corte clasico o moderno", duracionMinutos: 30, precio: 120, activo: true },
  { id: 2, nombre: "Arreglo de barba", descripcion: "Perfilado y toalla caliente", duracionMinutos: 20, precio: 80, activo: true },
  { id: 3, nombre: "Tinte", descripcion: "Color completo", duracionMinutos: 90, precio: 450, activo: true }
];

var USUARIOS_INICIALES = [
  { nombre: "Administrador", correo: "admin@cit3ly.com", telefono: "2290000001", contrasena: "admin123", rol: "admin" },
  { nombre: "Cliente Demo", correo: "cliente@cit3ly.com", telefono: "2290000002", contrasena: "cliente123", rol: "cliente" }
];

function leer(clave, valorInicial) {
  var texto = localStorage.getItem(clave);
  if (texto == null) {
    guardar(clave, valorInicial);
    return valorInicial;
  }
  return JSON.parse(texto);
}

function guardar(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor));
}

function obtenerUsuarios() { return leer("usuarios", USUARIOS_INICIALES); }
function obtenerServicios() { return leer("servicios", SERVICIOS_INICIALES); }
function obtenerCitas() { return leer("citas", []); }

function buscarServicio(id) {
  var servicios = obtenerServicios();
  for (var i = 0; i < servicios.length; i++) {
    if (servicios[i].id == id) return servicios[i];
  }
  return null;
}

function buscarEmpleado(id) {
  for (var i = 0; i < EMPLEADOS.length; i++) {
    if (EMPLEADOS[i].id == id) return EMPLEADOS[i];
  }
  return null;
}

function reiniciarDatos() {
  localStorage.clear();
  location.reload();
}
