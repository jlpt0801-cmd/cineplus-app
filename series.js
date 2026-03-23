document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.series-container');
    const prevBtn = document.querySelector('.carousel-button.prev');
    const nextBtn = document.querySelector('.carousel-button.next');
    const seriesItems = document.querySelectorAll('.series-item');
    
    let isDragging = false;
    let startX;
    let scrollLeft;
    let autoScrollInterval;
    let isHovering = false;
    
    // Configuración del carrusel
    const itemWidth = seriesItems[0].offsetWidth + 15;
    const visibleItems = Math.floor(carousel.offsetWidth / itemWidth);
    const totalItems = seriesItems.length;
    
    // Iniciar auto-scroll
    startAutoScroll();
    
    // Navegación con botones
    prevBtn.addEventListener('click', () => {
        resetAutoScroll();
        carousel.scrollBy({ left: -itemWidth * visibleItems, behavior: 'smooth' });
    });
    
    nextBtn.addEventListener('click', () => {
        resetAutoScroll();
        carousel.scrollBy({ left: itemWidth * visibleItems, behavior: 'smooth' });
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
        const walk = (x - startX) * 2;
        carousel.scrollLeft = scrollLeft - walk;
    });
    
    carousel.addEventListener('mouseup', () => {
        isDragging = false;
        carousel.classList.remove('grabbing');
        resetAutoScroll();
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
        resetAutoScroll();
    });
    
    // Pausar auto-scroll al hacer hover
    carousel.addEventListener('mouseenter', () => {
        isHovering = true;
        pauseAutoScroll();
    });
    
    carousel.addEventListener('mouseleave', () => {
        isHovering = false;
        if (!isDragging) {
            startAutoScroll();
        }
    });
    
    // Control de videos al hacer hover
    document.querySelectorAll('.series-item').forEach(item => {
        const video = item.querySelector('.video-preview video');
        
        item.addEventListener('mouseenter', () => {
            if (!isDragging) {
                video.play().catch(e => console.log("Auto-play bloqueado:", e));
            }
        });
        
        item.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });

        // Click para abrir modal
        item.addEventListener('click', function(e) {
            if (isDragging) return;
            
            const img = this.querySelector('img');
            const serieName = img.getAttribute('alt');
            const videoSrc = this.querySelector('video source').getAttribute('src');
            
            openModal(serieName, videoSrc);
        });
    });
    
    // Funciones para el auto-scroll
    function startAutoScroll() {
        if (autoScrollInterval) clearInterval(autoScrollInterval);
        
        autoScrollInterval = setInterval(() => {
            if (!isHovering && !isDragging) {
                const maxScroll = carousel.scrollWidth - carousel.clientWidth;
                
                if (carousel.scrollLeft >= maxScroll - 10) {
                    carousel.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    carousel.scrollBy({ left: itemWidth, behavior: 'smooth' });
                }
            }
        }, 3000);
    }
    
    function pauseAutoScroll() {
        if (autoScrollInterval) {
            clearInterval(autoScrollInterval);
            autoScrollInterval = null;
        }
    }
    
    function resetAutoScroll() {
        pauseAutoScroll();
        if (!isHovering) {
            startAutoScroll();
        }
    }
    
    // Precarga inteligente de videos
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const video = entry.target.querySelector('.video-preview video');
                video.setAttribute('preload', 'auto');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.series-item').forEach(item => {
        observer.observe(item);
    });

    // ==============================================
    // FUNCIONALIDAD DEL MODAL MEJORADA
    // ==============================================

    const seriesData = {
        "rosario tijeras": {
            title: "Rosario Tijeras",
            seasons: 4,
            videos: {
                1: "videos/series-temp/serie1/temporada1.mp4",
                2: "videos/series-temp/serie1/temporada2.mp4",
                3: "videos/series-temp/serie1/temporada3.mp4",
                4: "videos/series-temp/serie1/temporada4.mp4"
            }
        },
        "wednesday": {
            title: "Wednesday",
            seasons: 2,
            videos: {
                1: "videos/series-temp/serie2/temporada1.mp4",
                2: "videos/series/serie2.mp4"
            }
        },
        "engaños": {
            title: "Engaños",
            seasons: 1,
            videos: {
                1: "videos/series/serie3.mp4"
            }
        },
        "the resident": {
            title: "The Resident",
            seasons: 6,
            videos: {
                1: "videos/series/serie4.mp4",
                2: "videos/series-temp/serie4/temporada2.mp4",
                3: "videos/series-temp/serie4/temporada3.mp4",
                4: "videos/series-temp/serie4/temporada4.mp4",
                5: "videos/series-temp/serie4/temporada5.mp4",
                6: "videos/series-temp/serie4/temporada6.mp4"
            }
        },
        "the rookie": {
            title: "The Rookie",
            seasons: 7,
            videos: {
                1: "videos/series/serie5.mp4",
                2: "videos/series-temp/serie5/temporada2.mp4",
                3: "videos/series-temp/serie5/temporada3.mp4",
                4: "videos/series-temp/serie5/temporada4.mp4",
                5: "videos/series-temp/serie5/temporada5.mp4",
                6: "videos/series-temp/serie5/temporada6.mp4",
                7: "videos/series-temp/serie5/temporada7.mp4"
            }
        },
        "squid game": {
            title: "Squid Game",
            seasons: 3,
            videos: {
                1: "videos/series/serie6.mp4",
                2: "videos/series-temp/serie6/temporada2.mp4",
                3: "videos/series-temp/serie6/temporada3.mp4"
            }
        },
        "the world": {
            title: "The World",
            seasons: 1,
            videos: {
                1: "videos/series/serie7.mp4"
            }
        },
        "neymar": {
            title: "Neymar",
            seasons: 1,
            videos: {
                1: "videos/series/serie8.mp4"
            }
        },
        "georgina": {
            title: "Georgina",
            seasons: 3,
            videos: {
                1: "videos/series/serie9.mp4",
                2: "videos/series-temp/serie9/temporada2.mp4",
                3: "videos/series-temp/serie9/temporada3.mp4"
            }
        },
        "bridgerton": {
            title: "Bridgerton",
            seasons: 4,
            videos: {
                1: "videos/series-temp/serie10/temporada1.mp4",
                2: "videos/series-temp/serie10/temporada2.mp4",
                3: "videos/series-temp/serie10/temporada3.mp4",
                4: "videos/series-temp/serie10/temporada4.mp4"
            }
        },
        "ronaldo": {
            title: "Ronaldo",
            seasons: 1,
            videos: {
                1: "videos/series/serie11.mp4"
            }
        }
    };

    function openModal(serieName, defaultVideo) {
        const modal = document.getElementById('videoModal');
        const modalVideo = document.getElementById('modalVideo');
        const seasonsList = document.getElementById('seasonsList');
        
        // Limpiar contenido previo
        modalVideo.innerHTML = '';
        seasonsList.innerHTML = '';
        
        // Normalizar nombre de la serie (minúsculas, sin espacios extras)
        const normalizedName = serieName.toLowerCase().trim();
        
        // Buscar la serie en los datos
        const serieInfo = seriesData[normalizedName] || {
            title: serieName,
            seasons: 1,
            videos: { 1: defaultVideo }
        };
        
        // Configurar el título
        const modalTitle = document.querySelector('.seasons-container h3');
        if (modalTitle) {
            modalTitle.textContent = serieInfo.title;
        }
        
        // Configurar las temporadas
        for (let i = 1; i <= serieInfo.seasons; i++) {
            const seasonBtn = document.createElement('button');
            seasonBtn.className = 'season-btn';
            seasonBtn.textContent = `Temporada ${i}`;
            
            const videoSrc = serieInfo.videos[i] || defaultVideo;
            
            seasonBtn.addEventListener('click', () => {
                // Actualizar video al seleccionar temporada
                document.querySelectorAll('.season-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                seasonBtn.classList.add('active');
                
                modalVideo.innerHTML = `<source src="${videoSrc}" type="video/mp4">`;
                modalVideo.load();
                
                // Intentar reproducir
                modalVideo.play().catch(e => {
                    console.log("Auto-play bloqueado:", e);
                    // Opcional: Mostrar controles si falla el autoplay
                    modalVideo.controls = true;
                });
            });
            
            seasonsList.appendChild(seasonBtn);
        }
        
        // Mostrar modal
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Activar primera temporada por defecto
        if (seasonsList.firstChild) {
            seasonsList.firstChild.click();
        } else {
            // Si no hay temporadas, cargar el video por defecto
            modalVideo.innerHTML = `<source src="${defaultVideo}" type="video/mp4">`;
            modalVideo.load();
            modalVideo.play().catch(e => console.log("Auto-play bloqueado:", e));
        }
    }

    // Cerrar modal
    document.querySelector('.close-modal').addEventListener('click', function() {
        const modal = document.getElementById('videoModal');
        const modalVideo = document.getElementById('modalVideo');
        
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        modalVideo.pause();
        modalVideo.currentTime = 0;
    });

    // Cerrar al hacer clic fuera del contenido
    document.getElementById('videoModal').addEventListener('click', function(e) {
        if (e.target === this) {
            document.querySelector('.close-modal').click();
        }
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