document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.movies-carousel');
    const prevBtn = document.querySelector('.carousel-button.prev');
    const nextBtn = document.querySelector('.carousel-button.next');
    const movieCards = document.querySelectorAll('.movie-card');
    
    let isDragging = false;
    let startX;
    let scrollLeft;
    
    // Navegación con botones
    prevBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: -300, behavior: 'smooth' });
    });
    
    nextBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: 300, behavior: 'smooth' });
    });
    
    // Navegación con arrastre
    carousel.addEventListener('mousedown', (e) => {
        isDragging = true;
        carousel.classList.add('grabbing');
        startX = e.pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
    });
    
    carousel.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - carousel.offsetLeft;
        const walk = (x - startX) * 2; // Ajusta la velocidad de arrastre
        carousel.scrollLeft = scrollLeft - walk;
    });
    
    carousel.addEventListener('mouseup', () => {
        isDragging = false;
        carousel.classList.remove('grabbing');
    });
    
    carousel.addEventListener('mouseleave', () => {
        isDragging = false;
        carousel.classList.remove('grabbing');
    });
    
    // Touch events para móviles
    carousel.addEventListener('touchstart', (e) => {
        isDragging = true;
        carousel.classList.add('grabbing');
        startX = e.touches[0].pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
    });
    
    carousel.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const x = e.touches[0].pageX - carousel.offsetLeft;
        const walk = (x - startX) * 2;
        carousel.scrollLeft = scrollLeft - walk;
    });
    
    carousel.addEventListener('touchend', () => {
        isDragging = false;
        carousel.classList.remove('grabbing');
    });
    
    // Efecto hover mejorado para tarjetas
    movieCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (!isDragging) {
                card.style.transform = 'scale(1.05) translateY(-10px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'scale(1)';
        });
    });
});


// Control para hover + botón manual
document.querySelectorAll('.movie-card').forEach(card => {
    const video = card.querySelector('.movie-trailer');
    const playBtn = card.querySelector('.play-trailer-button');
    
    // Reproducir al hacer hover
    card.addEventListener('mouseenter', () => {
        video.play().catch(e => console.log("Auto-play bloqueado:", e));
    });
    
    card.addEventListener('mouseleave', () => {
        video.pause();
    });
    
    // Botón manual (opcional)
    if (playBtn) {
        playBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            video.paused ? video.play() : video.pause();
            playBtn.innerHTML = video.paused 
                ? '<svg...>VER TRÁILER</svg>' 
                : '<svg...>PAUSAR</svg>';
        });
    }
    
    // Precarga inteligente (solo cuando el usuario interactúa)
    video.setAttribute('preload', 'metadata');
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