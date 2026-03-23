function cerrarSesion() {
    localStorage.removeItem("sesionActiva");
    localStorage.removeItem("usuarioActual");
    // Opcional: Forzar recarga sin caché
    window.location.href = "index.html?nocache=" + Date.now();
}