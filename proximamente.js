document.addEventListener('DOMContentLoaded', function() {
    // Generar las versiones
    const versionsGrid = document.querySelector('.versions-grid');
    const totalVersions = 250;
    
    for (let i = 1; i <= totalVersions; i++) {
        const versionItem = document.createElement('div');
        versionItem.className = 'version-item';
        versionItem.textContent = `Versión: ${i}.000`;
        versionsGrid.appendChild(versionItem);
    }
    
    // Efecto hover para las tarjetas
// Elimina el efecto hover anterior y reemplázalo con esto:
document.addEventListener('DOMContentLoaded', function() {
    // Generar las versiones (mantén este código si lo necesitas)
    const versionsGrid = document.querySelector('.versions-grid');
    if(versionsGrid) {
        const totalVersions = 250;
        for (let i = 1; i <= totalVersions; i++) {
            const versionItem = document.createElement('div');
            versionItem.className = 'version-item';
            versionItem.textContent = `Versión: ${i}.000`;
            versionsGrid.appendChild(versionItem);
        }
    }

    // Agrega evento click a los botones de compra
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const movieTitle = this.closest('.movie-card').querySelector('h3').textContent;
            alert(`Has comprado entradas para: ${movieTitle}`);
        });
    });
});
});



// Verificar sesión al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    checkSession();
});

// Función para verificar sesión
function checkSession() {
    const sesionActiva = localStorage.getItem('sesionActiva') === 'true';
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
    
    if (sesionActiva && usuarioActual) {
        // Mostrar perfil de usuario
        const userProfileContainer = document.getElementById('userProfileContainer');
        const profileImage = document.getElementById('profileImage');
        const profileName = document.getElementById('profileName');
        
        userProfileContainer.style.display = 'block';
        profileImage.src = usuarioActual.avatar;
        profileName.textContent = usuarioActual.username;
        
        // Ocultar botón de login si existe
        const loginBtn = document.querySelector('.nav-tab a[href="login.html"]');
        if (loginBtn) {
            loginBtn.parentElement.style.display = 'none';
        }
    }
}

// Función para cerrar sesión
function cerrarSesion() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        localStorage.removeItem('sesionActiva');
        localStorage.removeItem('usuarioActual');
        window.location.href = 'index.html'; // Redirigir al inicio
    }
}