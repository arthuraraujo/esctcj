// Estado da aplicação
let currentSlideIndex = 0;
const TOTAL_SLIDES = 13;

// Elementos DOM
let slidesContainer;
let slideNumber;
let controlCounter;
let prevBtn;
let nextBtn;
let fullscreenBtn;
let presentationContainer;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Obter referências dos elementos
    slidesContainer = document.getElementById('slides-container');
    slideNumber = document.getElementById('slide-number');
    controlCounter = document.getElementById('control-counter');
    prevBtn = document.getElementById('prev-btn');
    nextBtn = document.getElementById('next-btn');
    fullscreenBtn = document.getElementById('fullscreen-btn');
    presentationContainer = document.getElementById('presentation-container');

    // Carregar slides
    loadSlides();

    // Configurar event listeners
    setupEventListeners();

    // Configurar escala responsiva
    updateScale();
    window.addEventListener('resize', updateScale);

    // Mostrar primeiro slide
    showSlide(0);
});

// Carregar todos os slides no container
function loadSlides() {
    SLIDES_HTML.forEach(slideHTML => {
        slidesContainer.innerHTML += slideHTML;
    });
}

// Configurar todos os event listeners
function setupEventListeners() {
    // Botões de navegação
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    fullscreenBtn.addEventListener('click', toggleFullscreen);

    // Navegação por teclado
    document.addEventListener('keydown', handleKeyDown);

    // Clique no slide para avançar
    presentationContainer.addEventListener('click', function(e) {
        // Se não clicou nos controles, avança o slide
        if (!e.target.closest('.fixed')) {
            nextSlide();
        }
    });
}

// Navegar para slide anterior
function prevSlide() {
    if (currentSlideIndex > 0) {
        showSlide(currentSlideIndex - 1);
    }
}

// Navegar para próximo slide
function nextSlide() {
    if (currentSlideIndex < TOTAL_SLIDES - 1) {
        showSlide(currentSlideIndex + 1);
    }
}

// Mostrar slide específico
function showSlide(index) {
    // Validar índice
    if (index < 0 || index >= TOTAL_SLIDES) return;

    // Obter todos os slides
    const slides = document.querySelectorAll('.slide');

    // Remover classe active de todos
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    // Adicionar classe active ao slide atual
    slides[index].classList.add('active');

    // Atualizar índice
    currentSlideIndex = index;

    // Atualizar UI
    updateUI();
}

// Atualizar interface (números e botões)
function updateUI() {
    // Atualizar número do slide
    slideNumber.textContent = `Slide ${currentSlideIndex + 1} / ${TOTAL_SLIDES}`;
    controlCounter.textContent = `${currentSlideIndex + 1} / ${TOTAL_SLIDES}`;

    // Atualizar estado dos botões
    prevBtn.disabled = currentSlideIndex === 0;
    nextBtn.disabled = currentSlideIndex === TOTAL_SLIDES - 1;
}

// Alternar modo tela cheia
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Erro ao entrar em tela cheia:', err);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Gerenciar atalhos de teclado
function handleKeyDown(e) {
    switch(e.key) {
        case 'ArrowRight':
        case ' ':
        case 'Enter':
            e.preventDefault();
            nextSlide();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            prevSlide();
            break;
        case 'f':
        case 'F':
            e.preventDefault();
            toggleFullscreen();
            break;
        case 'Home':
            e.preventDefault();
            showSlide(0);
            break;
        case 'End':
            e.preventDefault();
            showSlide(TOTAL_SLIDES - 1);
            break;
        // Navegação por número (1-9, 0 para slide 10)
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
            e.preventDefault();
            const slideNum = parseInt(e.key) - 1;
            if (slideNum < TOTAL_SLIDES) {
                showSlide(slideNum);
            }
            break;
    }
}

// Atualizar escala responsiva
function updateScale() {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const targetWidth = 1280;
    const targetHeight = 720;

    const scaleX = windowWidth / targetWidth;
    const scaleY = windowHeight / targetHeight;
    
    // Escalar para caber, deixando margens se necessário
    const newScale = Math.min(scaleX, scaleY) * 0.95;
    
    presentationContainer.style.transform = `scale(${newScale})`;
}

// Navegação por gestos (opcional - para touch devices)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - próximo slide
            nextSlide();
        } else {
            // Swipe right - slide anterior
            prevSlide();
        }
    }
}

// Prevenir zoom no mobile (melhorar experiência)
document.addEventListener('gesturestart', function(e) {
    e.preventDefault();
});

// Log para debugging
console.log('Apresentação Escudo Tucuju carregada');
console.log(`Total de slides: ${TOTAL_SLIDES}`);
console.log('Atalhos de teclado:');
console.log('  → ou Espaço ou Enter: Próximo slide');
console.log('  ←: Slide anterior');
console.log('  F: Tela cheia');
console.log('  Home: Primeiro slide');
console.log('  End: Último slide');
console.log('  1-9: Ir para slide específico');
