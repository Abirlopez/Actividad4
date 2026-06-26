const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const edad = document.getElementById("edad");
  const pais = document.getElementById("pais");
  const terminos = document.getElementById("terminos");
  const mensajeError =document.getElementById("mensajeError");

  let esValido = true;


    if (mensajeError) {
      mensajeError.textContent = "";
      mensajeError.style.color = "red";
    }

  const nombreVal = nombre.value.trim();
  if (nombreVal.length < 5) {
    mensajeError.textContent = "El nombre debe tener al menos 5 letras.";
    esValido = false;
  }

  const emailVal = email.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(emailVal)) {
    mensajeError.textContent = "El formato de correo electronico no es valido."
    esValido = false;
  }

  const edadVal = parseInt(edad.value);
  if (isNaN(edadVal) || edadVal < 18 || edadVal > 60) {
    mensajeError.textContent = "La edad debe estar comprendida entre 18 y 60 años. "
    esValido = false;
  }

  
  const paisVal = pais.value;
  if (paisVal === "") {
    mensajeError.textContent = "Debe seleccionar un pais."
    esValido = false;
  }

  
  if (!terminos.checked) {
    mensajeError
    mensajeError.textContent = "Debe aceptar los terminos y condiciones para continuar."
    esValido = false;
  }

  if (esValido) {
    const params = new URLSearchParams();
    params.append("nombre", nombreVal);
    params.append("email", emailVal);
    params.append("edad", edadVal);
    params.append("pais", paisVal);

    window.location.href = `../pages/registro.html?${params.toString()}`;
  }
});
