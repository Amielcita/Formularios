const formulario = document.getElementById("nombre2");
const nombre = document.getElementById("nombre");
const contrasena = document.getElementById("contrasena");

formulario.addEventListener("submit", function(event) {
    event.preventDefault(); 
    
    if (nombre.value === "" || contrasena.value.length <8) {
        formulario.style.backgroundColor = "red";
    } else {
        formulario.style.backgroundColor = "green";
    }
});