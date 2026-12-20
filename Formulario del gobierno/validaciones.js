// Cogemos el formulario del HTML y le decimos qué hacer cuando se pulse "Aceptar"
var formulario = document.getElementById("miFormulario");
formulario.addEventListener("submit", validarTodo);

// Variable donde vamos a ir juntando todos los mensajes de error en formato lista HTML
var errores = "";

// Función principal que llama a todas las validaciones una por una
function validarTodo(evento) {
  // Frenamos el envío automático del formulario
  evento.preventDefault();

  // Borramos los errores anteriores cada vez que pulsamos el botón
  errores = "";
  var caja = document.getElementById("caja-errores");
  caja.innerHTML = "";

  // Llamamos a cada función de validación de forma independiente
  let okNombre = validarNombre();
  let okApellido = validarPrimerApellido();
  let okFecha = validarFecha();
  let okDocumento = validarDocumento();
  let okContrasena = validarContrasena();
  let okSoporte = validarSoporte();
  let okCorreo = validarCorreo();
  let okTelefono = validarTelefono();
  let okDeclaraciones = validarDeclaraciones();

  // Si todas han devuelto true, preguntamos si quiere enviar
  if (
    okNombre &&
    okApellido &&
    okFecha &&
    okDocumento &&
    okContrasena &&
    okSoporte &&
    okCorreo &&
    okTelefono &&
    okDeclaraciones
  ) {
    let confirmar = confirm("¿Estás seguro de que quieres enviar los datos?");
    if (confirmar == true) {
      formulario.submit();
    }
  } else {
    // Si algo falló, pintamos la lista de errores en la pantalla
    caja.innerHTML = "<b>Errores:</b><ul>" + errores + "</ul>";

    window.scrollTo(0, 0);
  }
}

// 1. Validar que el Nombre no esté vacío
function validarNombre() {
  let nombre = document.getElementById("nombre").value;

  if (nombre == "") {
    errores = errores + '<li>El campo "Nombre" es obligatorio.</li>';
    return false;
  }
  return true;
}

// 2. Validar que el Primer apellido no esté vacío
function validarPrimerApellido() {
  let apellido1 = document.getElementById("apellido1").value;

  if (apellido1 == "") {
    errores = errores + '<li>Debe rellenar el campo "primer apellido".</li>';
    return false;
  }
  return true;
}

// 3. Validar formato de fecha dd/mm/aaaa y que sea mayor de edad (18 años)
function validarFecha() {
  let fecha = document.getElementById("fecha").value;
  let formato = /^\d{2}\/\d{2}\/\d{4}$/;

  if (formato.test(fecha) == false) {
    errores = errores + '<li>El formato del campo "fecha de nacimiento" no es correcto, el formato es dd/mm/aaaa.</li>';
    return false;
  }

  // Separamos el día, el mes y el año cortando por la barra "/"
  let trozos = fecha.split("/");
  let dia = Number(trozos[0]);
  let mes = Number(trozos[1]);
  let anio = Number(trozos[2]);

  if (mes < 1 || mes > 12 || dia < 1 || dia > 31) {
    errores = errores + "<li>La fecha introducida no es válida.</li>";
    return false;
  }

  // Cogemos la fecha actual del ordenador para no tener que cambiar el código en el futuro
  let hoy = new Date();
  let anioHoy = hoy.getFullYear();
  let mesHoy = hoy.getMonth() + 1;
  let diaHoy = hoy.getDate();

  let edad = anioHoy - anio;

  // Si aún no ha llegado su cumpleaños este año, le restamos 1 año
  if (mes > mesHoy || (mes == mesHoy && dia > diaHoy)) {
    edad = edad - 1;
  }

  if (edad < 18) {
    errores = errores + "<li>Debe ser mayor de edad para registrarse.</li>";
    return false;
  }

  return true;
}

// 4. Validar DNI o NIE
function validarDocumento() {
  let tipo = document.getElementById("tipoDoc").value;
  let doc = document.getElementById("numDoc").value.toUpperCase();
  let letrasValidas = "TRWAGMYFPDXBNJZSQVHLCKE";

  if (tipo == "DNI") {
    let formatoDNI = /^[0-9]{8}[A-Z]$/;

    if (formatoDNI.test(doc) == false) {
      errores = errores + "<li>El Tipo de documento seleccionado en el registro es DNI. Revise los campos Tipo de documento y Documento.</li>";
      errores = errores + "<li>Si es un DNI, consta de 9 caracteres, 8 numéricos y una letra al final. Si su DNI tiene menos de 9 caracteres, complete con 0 a la izquierda hasta completar el número de caracteres necesarios.</li>";
      return false;
    }

    // Calculamos la letra correcta dividiendo el número entre 23
    let numero = Number(doc.substring(0, 8));
    let letraUsuario = doc.charAt(8);
    let letraBuena = letrasValidas.charAt(numero % 23);

    if (letraUsuario != letraBuena) {
      errores = errores + "<li>La letra del DNI no es válida.</li>";
      return false;
    }
  }

  if (tipo == "NIE") {
    let formatoNIE = /^[XYZ][0-9]{7}[A-Z]$/;

    if (formatoNIE.test(doc) == false) {
      errores = errores + "<li>El formato del NIE no es correcto.</li>";
      return false;
    }

    // Cambiamos la primera letra del NIE por su número correspondiente
    let nieCambiado = doc.replace("X", "0").replace("Y", "1").replace("Z", "2");
    let numeroNie = Number(nieCambiado.substring(0, 8));
    let letraUsuarioNie = doc.charAt(8);
    let letraBuenaNie = letrasValidas.charAt(numeroNie % 23);

    if (letraUsuarioNie != letraBuenaNie) {
      errores = errores + "<li>La letra del NIE no es válida.</li>";
      return false;
    }
  }

  return true;
}

// 5. Validar Contraseña (más de 12 caracteres, número, símbolo y que coincidan)
function validarContrasena() {
  let pass1 = document.getElementById("pass1").value;
  let pass2 = document.getElementById("pass2").value;

  if (pass1 == "") {
    errores = errores + '<li>Debe rellenar el campo "contraseña".</li>';
    return false;
  }

  if (pass2 == "") {
    errores = errores + '<li>Debe rellenar el campo "repetir contraseña".</li>';
    return false;
  }

  if (pass1 != pass2) {
    errores = errores + "<li>Las contraseñas no coinciden.</li>";
    return false;
  }

  let correcta = true;

  if (pass1.length < 12) {
    errores = errores + "<li>La contraseña debe tener al menos 12 caracteres.</li>";
    correcta = false;
  }

  let tieneNumero = /[0-9]/.test(pass1);
  if (tieneNumero == false) {
    errores = errores + "<li>La contraseña debe contener al menos un número (0-9).</li>";
    correcta = false;
  }

  let tieneSimbolo = /[!@#%^&*]/.test(pass1);
  if (tieneSimbolo == false) {
    errores = errores + "<li>La contraseña debe contener al menos un símbolo (!@#%^&*).</li>";
    correcta = false;
  }

  return correcta;
}
// 6. Validar Número de soporte / IDESP / IXESP
function validarSoporte() {
  let soporte = document.getElementById("soporte").value;

  if (soporte == "") {
    errores = errores + '<li>El campo "Número de soporte/IDESP/IXESP" es obligatorio.</li>';
    return false;
  }
  return true;
}

// 7. Validar Correo electrónico
function validarCorreo() {
  let correo1 = document.getElementById("correo1").value;
  let correo2 = document.getElementById("correo2").value;
  let formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (correo1 == "") {
    errores = errores + '<li>Debe rellenar el campo "Correo electrónico".</li>';
    return false;
  }

  if (formatoCorreo.test(correo1) == false) {
    errores = errores + "<li>La dirección de correo electrónico no tiene un formato correcto.</li>";
    return false;
  }

  if (correo1 != correo2) {
    errores = errores + "<li>Los correos electrónicos no coinciden.</li>";
    return false;
  }

  return true;
}

// 8. Validar Teléfono móvil (empieza por 6, 7, 8, 9 o + y tiene al menos 9 números)
function validarTelefono() {
  let telefono = document.getElementById("telefono").value;

  if (telefono == "") {
    errores = errores + '<li>Debe rellenar el campo "Teléfono móvil".</li>';
    return false;
  }

  let primera = telefono.charAt(0);
  if (primera != "6" && primera != "7" && primera != "8" && primera != "9" && primera != "+") {
    errores = errores + "<li>El teléfono móvil debe empezar por 6, 7, 8, 9 o +.</li>";
    return false;
  }

  // Contamos uno a uno cuántos números tiene el teléfono
  let totalNumeros = 0;
  for (let i = 0; i < telefono.length; i++) {
    let letra = telefono.charAt(i);
    if (letra >= "0" && letra <= "9") {
      totalNumeros = totalNumeros + 1;
    }
  }

  if (totalNumeros < 9) {
    errores = errores + "<li>El teléfono móvil debe tener al menos 9 dígitos.</li>";
    return false;
  }

  return true;
}

// 9. Validar las casillas de Declaraciones
function validarDeclaraciones() {
  let check1 = document.getElementById("checkVeracidad").checked;
  let check2 = document.getElementById("checkConsentimiento").checked;

  if (check1 == false || check2 == false) {
    errores = errores + '<li>Debe dar su consentimiento, en el apartado "DECLARACIONES", al tratamiento de sus datos de carácter personal.</li>';
    return false;
  }

  return true;
}