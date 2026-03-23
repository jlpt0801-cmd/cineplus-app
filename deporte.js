document.addEventListener('DOMContentLoaded', function() {
    const bgVideo = document.getElementById('bg-video');
    const dynamicBg = document.querySelector('.dynamic-bg-video');
    const matchItems = document.querySelectorAll('.match-item');
    const matchesContainer = document.querySelector('.matches-container');
    const prevBtn = document.querySelector('.carousel-button.prev');
    const nextBtn = document.querySelector('.carousel-button.next');
    
    // Configuración inicial del video
    bgVideo.muted = true; // Comenzar con audio muteado por políticas de autoplay
    bgVideo.volume = 0.3; // Volumen bajo (30%) para cuando se active
    
    // Control del video de fondo con audio
    matchItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const videoSrc = this.getAttribute('data-video');
            
            // Cambiar el video de fondo
            bgVideo.innerHTML = `<source src="${videoSrc}" type="video/mp4">`;
            bgVideo.load();
            
            // Intentar reproducir con audio
            const playPromise = bgVideo.play().then(() => {
                // Si la reproducción es exitosa, intentar desmutear
                bgVideo.muted = false;
            }).catch(error => {
                console.log("Auto-play prevenido:", error);
                bgVideo.muted = true;
                bgVideo.play();
            });
            
            dynamicBg.classList.add('active');
        });
        
        item.addEventListener('mouseleave', function() {
            // Pausar y resetear el video
            bgVideo.pause();
            bgVideo.currentTime = 0;
            bgVideo.muted = true; // Muteamos al salir
            dynamicBg.classList.remove('active');
        });
    });
    
    // Control del carrusel mejorado
    prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        matchesContainer.scrollBy({
            left: -320,
            behavior: 'smooth'
        });
    });
    
    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        matchesContainer.scrollBy({
            left: 320,
            behavior: 'smooth'
        });
    });
    
    // Auto-scroll mejorado
    let autoScrollInterval = setInterval(() => {
        const maxScroll = matchesContainer.scrollWidth - matchesContainer.clientWidth;
        const currentScroll = matchesContainer.scrollLeft;
        
        if (currentScroll >= maxScroll - 10) {
            matchesContainer.scrollTo({
                left: 0,
                behavior: 'smooth'
            });
        } else {
            matchesContainer.scrollBy({
                left: 320,
                behavior: 'smooth'
            });
        }
    }, 5000);
    
    // Pausar auto-scroll al interactuar
    matchesContainer.addEventListener('mouseenter', () => {
        clearInterval(autoScrollInterval);
    });
    
    matchesContainer.addEventListener('mouseleave', () => {
        autoScrollInterval = setInterval(() => {
            const maxScroll = matchesContainer.scrollWidth - matchesContainer.clientWidth;
            const currentScroll = matchesContainer.scrollLeft;
            
            if (currentScroll >= maxScroll - 10) {
                matchesContainer.scrollTo({
                    left: 0,
                    behavior: 'smooth'
                });
            } else {
                matchesContainer.scrollBy({
                    left: 320,
                    behavior: 'smooth'
                });
            }
        }, 5000);
    });
    
    // Opcional: Control de volumen manual
    const volumeBtn = document.createElement('button');
    volumeBtn.className = 'volume-control';
    volumeBtn.innerHTML = '🔇';
    volumeBtn.style.position = 'fixed';
    volumeBtn.style.bottom = '20px';
    volumeBtn.style.right = '20px';
    volumeBtn.style.zIndex = '1000';
    volumeBtn.style.background = 'rgba(0,0,0,0.7)';
    volumeBtn.style.color = 'white';
    volumeBtn.style.border = 'none';
    volumeBtn.style.padding = '10px';
    volumeBtn.style.borderRadius = '50%';
    volumeBtn.style.cursor = 'pointer';
    document.body.appendChild(volumeBtn);
    
    volumeBtn.addEventListener('click', () => {
        bgVideo.muted = !bgVideo.muted;
        volumeBtn.textContent = bgVideo.muted ? '🔇' : '🔊';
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