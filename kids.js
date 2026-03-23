document.addEventListener('DOMContentLoaded', function() {
    // Cargar videos automáticamente
    const videos = document.querySelectorAll('.kid-video');
    
    videos.forEach(video => {
        // Precargar videos
        video.load();
        
        // Reproducir al hacer hover
        video.parentElement.addEventListener('mouseenter', function() {
            video.play().catch(e => console.log("Error de autoplay:", e));
        });
        
        // Pausar al salir
        video.parentElement.addEventListener('mouseleave', function() {
            video.pause();
            video.currentTime = 0;
        });
    });
    
    // Efecto de scroll suave entre secciones
    let isScrolling = false;
    let scrollTimeout;
    
    window.addEventListener('wheel', function(e) {
        e.preventDefault(); // Previene el scroll nativo
        if (isScrolling) return;
        
        isScrolling = true;
        const delta = e.deltaY;
        const currentSection = getCurrentSection();
        let nextSection;
        
        if (delta > 0) {
            // Scroll hacia abajo
            nextSection = currentSection.nextElementSibling;
            if (!nextSection) {
                isScrolling = false;
                return; // No hay más secciones abajo
            }
        } else {
            // Scroll hacia arriba
            nextSection = currentSection.previousElementSibling;
            if (!nextSection) {
                isScrolling = false;
                return; // No hay más secciones arriba
            }
        }
        
        nextSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start' // Asegura que la sección quede al inicio de la ventana
        });
        
        // Limpiar timeout anterior si existe
        clearTimeout(scrollTimeout);
        
        // Usamos el evento de finalización del scroll
        nextSection.addEventListener('scrollend', function onScrollEnd() {
            isScrolling = false;
            nextSection.removeEventListener('scrollend', onScrollEnd);
        }, { once: true });
        
        // Timeout de respaldo por si el evento scrollend no funciona
        scrollTimeout = setTimeout(() => {
            isScrolling = false;
        }, 800); // Tiempo reducido a 800ms
    }, { passive: false }); // passive:false permite preventDefault()
    
    function getCurrentSection() {
        const sections = document.querySelectorAll('.fullscreen-section');
        const viewportHeight = window.innerHeight;
        
        // Buscamos la sección cuyo top está más cerca del 20% de la ventana
        let closestSection = sections[0];
        let smallestDistance = Infinity;
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const distance = Math.abs(rect.top - (viewportHeight * 0.2));
            
            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestSection = section;
            }
        });
        
        return closestSection;
    }
    
    // Efecto de confeti al cargar la página
    setTimeout(() => {
        const colors = ['#f9ca24', '#f0932b', '#eb4d4b', '#6ab04c', '#4834d4'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.opacity = Math.random();
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }, 1000);
});

// Efecto de confeti (CSS adicional)
const style = document.createElement('style');
style.textContent = `
    .confetti {
        position: fixed;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        animation: fall linear forwards;
        z-index: 1000;
    }
    
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);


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