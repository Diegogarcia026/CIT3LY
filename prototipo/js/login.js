// CIT3LY - Prototipo
// login.js: registro e inicio de sesion (HU-01, RF-01)
// Nota: en el prototipo la contrasena no se cifra; en la version final se usa bcrypt (RNF-02)

function iniciarSesion() {
  var correo = document.getElementById("loginCorreo").value.trim();
  var contrasena = document.getElementById("loginContrasena").value;
  var usuarios = obtenerUsuarios();

  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].correo == correo && usuarios[i].contrasena == contrasena) {
      guardar("sesion", usuarios[i]);
      mostrarPantalla();
      return;
    }
  }
  mensaje("msgLogin", "Correo o contrasena incorrectos.", true);
}

function registrarse() {
  var nombre = document.getElementById("regNombre").value.trim();
  var correo = document.getElementById("regCorreo").value.trim();
  var telefono = document.getElementById("regTelefono").value.trim();
  var contrasena = document.getElementById("regContrasena").value;

  if (nombre == "" || correo == "" || telefono == "" || contrasena == "") {
    mensaje("msgRegistro", "Llena todos los campos.", true);
    return;
  }

  var usuarios = obtenerUsuarios();
  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].correo == correo) {
      mensaje("msgRegistro", "El correo ya esta registrado.", true);
      return;
    }
  }

  usuarios.push({ nombre: nombre, correo: correo, telefono: telefono, contrasena: contrasena, rol: "cliente" });
  guardar("usuarios", usuarios);
  mensaje("msgRegistro", "Registro correcto, ya puedes iniciar sesion.", false);
}

function cerrarSesion() {
  localStorage.removeItem("sesion");
  mostrarPantalla();
}

function usuarioActual() {
  var texto = localStorage.getItem("sesion");
  if (texto == null) return null;
  return JSON.parse(texto);
}
