// ============================================
// Contador de Tempo
// ============================================

function updateCounter() {
    // Data de início: 12 de maio de 2025
    const startDate = new Date('2025-05-12T00:00:00').getTime();
    const now = new Date().getTime();
    const difference = now - startDate;

    if (difference > 0) {
        // Calculo: dias totais, horas restantes (0-23), minutos restantes (0-59), segundos restantes (0-59)
        const totalDays = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        // Atualizar elementos com formatação correta
        document.getElementById('days').textContent = String(totalDays).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        document.getElementById('total-days').textContent = `${totalDays} dias de amor, risadas e memórias incríveis`;
    }
}

// Atualizar contador a cada segundo
setInterval(updateCounter, 1000);
updateCounter(); // Chamar uma vez ao carregar

// ============================================
// Efeito de Corações Caindo
// ============================================

function createFallingHeart() {
    const container = document.getElementById('falling-hearts-container');
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    heart.textContent = '💕';
    
    const left = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = 3 + Math.random() * 2;
    const size = 20 + Math.random() * 15;
    
    heart.style.left = `${left}%`;
    heart.style.top = '-50px';
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.animationDelay = `${delay}s`;
    
    container.appendChild(heart);
    
    // Remover elemento após a animação
    setTimeout(() => {
        heart.remove();
    }, (duration + delay) * 1000);
}

// Criar corações periodicamente
setInterval(createFallingHeart, 2000);

// Criar alguns corações iniciais
for (let i = 0; i < 5; i++) {
    setTimeout(() => createFallingHeart(), i * 400);
}

// ============================================
// Efeito de Confete ao Clicar
// ============================================

function createConfetti(x, y) {
    const colors = ['#e8a8b8', '#f4a89f', '#d4af8a', '#fce4ec', '#ffe0b2'];
    const confettiPieces = 30;
    
    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        const angle = (Math.PI * 2 * i) / confettiPieces;
        const velocity = 5 + Math.random() * 10;
        const tx = Math.cos(angle) * velocity * 50;
        const ty = Math.sin(angle) * velocity * 50 - 100;
        
        confetti.style.setProperty('--tx', tx + 'px');
        confetti.style.setProperty('--ty', ty + 'px');
        confetti.style.animation = `confetti-burst 1s ease-out forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 1000);
    }
}

// Adicionar evento de clique para confete
document.addEventListener('click', (e) => {
    if (e.target.closest('.time-box') || e.target.closest('.mensagem-card') || e.target.closest('.galeria-frame')) {
        createConfetti(e.clientX, e.clientY);
    }
});

// ============================================
// Scroll Animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fade-in-up 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animação ao scroll
document.querySelectorAll('.time-unit, .mensagem-card, .galeria-item').forEach((el) => {
    observer.observe(el);
});

// ============================================
// Smooth Scroll para Links de Navegação
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Efeito de Hover em Cards
// ============================================

document.querySelectorAll('.time-box, .mensagem-card, .galeria-frame').forEach((card) => {
    card.addEventListener('mouseenter', function () {
        this.style.transition = 'all 0.3s ease';
    });
});

// ============================================
// Inicialização
// ============================================

console.log('🎉 Site de Aniversário de Namoro Carregado com Sucesso!');
console.log('💕 8 Meses de Amor - Celebrando cada momento especial');
