// Verificar al cargar la página Y al navegar con el historial (evento 'pageshow')
window.addEventListener('load', verificarSesion);
window.addEventListener('pageshow', verificarSesion); // <- Clave para el botón Atrás/Adelante

function verificarSesion() {
    const sesionActiva = localStorage.getItem("sesionActiva");
    if (!sesionActiva || sesionActiva !== "true") {
        window.location.href = "index.html";
    }
}