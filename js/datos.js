const params = new URLSearchParams(window.location.search);

const nombre = params.get("nombre");
const email = params.get("email");
const edad = params.get("edad");
const pais = params.get("pais");

document.getElementById("datos").innerHTML = `
    Nombre: ${nombre} <br>
    Email: ${email} <br>
    Edad: ${edad} <br>
    País: ${pais}
`;
