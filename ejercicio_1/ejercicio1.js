const formulario = document.getElementById("registro");
formulario.addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que el formulario se envíe automáticamente
    const valorNombre = document.getElementById("nombre").value;
    if (valorNombre.trim() === "") 
        alert("El campo nombre no puede estar vacío.");
    else 
        alert("Formulario enviado correctamente.");
});