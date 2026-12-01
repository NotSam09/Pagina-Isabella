
function mostrarSeccion(nombre) {

    // Ocultar la pantalla inicial
    document.getElementById("inicio").style.display = "none";

    // Ocultar todas las secciones
    document.querySelectorAll(".seccion").forEach(function(seccion) {
        seccion.style.display = "none";
    });

    // Mostrar la sección seleccionada
    document.getElementById(nombre).style.display = "block";
}

function volverInicio() {

    // Ocultar todas las secciones
    document.querySelectorAll(".seccion").forEach(function(seccion) {
        seccion.style.display = "none";
    });

    // Mostrar la pantalla inicial
    document.getElementById("inicio").style.display = "block";
}

function abrirCarta() {

    const sobre = document.getElementById("sobre");
    const carta = document.getElementById("mensajeCarta");

    // Iniciar animación del sobre
    sobre.classList.add("abriendo");

    // Esperar a que termine la animación
    setTimeout(function() {

        // Ocultar el sobre
        sobre.style.display = "none";

        // Mostrar la carta
        carta.style.display = "block";

        // Iniciar animación de aparición
        carta.classList.add("aparecer");

    }, 700);

}
