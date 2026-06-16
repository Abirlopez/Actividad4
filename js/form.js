const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const edad = document.getElementById("edad");
    const pais = document.getElementById("pais");
    const terminos = document.getElementById("terminos");


    let esValido = true;

    const nombreVal = nombre.value.trim();
    if (nombreVal.length < 5) {
        alert("El nombre debe tener al menos 5 caracteres.");
        esValido = false;
    }

    const emailVal = email.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(emailVal)) {
         alert("Debe ingresar un correo electrónico válido.");
        esValido = false;
    }

    const edadVal = parseInt(edad.value);
    if (isNaN(edadVal) || edadVal < 18 || edadVal > 60) {
        alert("La edad debe estar comprendida entre 18 y 60 años.") ;
        esValido = false;
    }

    const paisVal = paisSelect.value;
    if (paisVal === "") {
        alert("Debe seleccionar un país.");
        esValido = false;
    }

    if (!terminosCheckbox.checked) {
        alert("Debe aceptar los términos para continuar.");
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