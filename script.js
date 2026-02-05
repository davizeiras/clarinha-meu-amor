// ═══════════════════════════════════════════════════════════
// VARIÁVEIS GLOBAIS
// ═══════════════════════════════════════════════════════════
let currentSection = 1;
const totalSections = 7;
let musicPlaying = false;
const bgMusic = document.getElementById('bgMusic');
const musicControl = document.getElementById('musicControl');
const musicIcon = document.getElementById('musicIcon');

// ═══════════════════════════════════════════════════════════
// CURSOR CUSTOMIZADO DE PARTÍCULAS
// ═══════════════════════════════════════════════════════════
let customCursor;
let cursorParticles = [];

function initCustomCursor() {
    // Criar container do cursor
    customCursor = document.createElement('div');
    customCursor.className = 'custom-cursor';
    document.body.appendChild(customCursor);
    
    // Criar 5 partículas de coração
    const hearts = ['💗', '🤍', '💕', '💖', '💓'];
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        particle.textContent = hearts[i % hearts.length];
        customCursor.appendChild(particle);
        cursorParticles.push(particle);
    }
    
    // Seguir o mouse
    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
    });
    
    // Explosão ao clicar
    document.addEventListener('mousedown', explodeCursor);
}

function explodeCursor(e) {
    cursorParticles.forEach((particle, index) => {
        // Calcular direção aleatória para cada partícula
        const angle = (Math.PI * 2 * index) / cursorParticles.length + (Math.random() - 0.5);
        const distance = 40 + Math.random() * 40;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        particle.classList.add('explode');
    });
    
    // Resetar após a animação
    setTimeout(() => {
        cursorParticles.forEach(particle => {
            particle.classList.remove('explode');
            particle.style.removeProperty('--tx');
            particle.style.removeProperty('--ty');
        });
    }, 600);
}

// ═══════════════════════════════════════════════════════════
// INICIALIZAÇÃO
// ═══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initParticles();
    initTypewriter();
    initGlowEffect();
    initMusicControl();
    initPhotoCards();
    initStoryBlocks();
    initLetter();
});

// ═══════════════════════════════════════════════════════════
// NAVEGAÇÃO ENTRE SEÇÕES
// ═══════════════════════════════════════════════════════════
function nextSection() {
    const current = document.getElementById(`section${currentSection}`);
    current.classList.remove('active');
    
    currentSection++;
    
    if (currentSection <= totalSections) {
        const next = document.getElementById(`section${currentSection}`);
        next.classList.add('active');
        
        // Inicia música na segunda seção
        if (currentSection === 2 && !musicPlaying) {
            playMusic();
        }
        
        // Anima blocos de história quando a seção aparece
        if (currentSection === 2 || currentSection === 3) {
            animateStoryBlocks();
        }
        
        // Anima fotos na galeria
        if (currentSection === 4) {
            animatePhotos();
        }
        
        // Anima carta
        if (currentSection === 5) {
            animateLetter();
        }
    }
    
    createClickParticles(event);
}

// ═══════════════════════════════════════════════════════════
// SISTEMA DE PARTÍCULAS FLUTUANTES
// ═══════════════════════════════════════════════════════════
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particles = ['🤍', '💗', '🌸', '✨', '💫'];
    
    setInterval(() => {
        if (document.querySelectorAll('.particle').length < 15) {
            createFloatingParticle(particlesContainer, particles);
        }
    }, 2000);
}

function createFloatingParticle(container, particles) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = particles[Math.floor(Math.random() * particles.length)];
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 5 + 5) + 's';
    particle.style.fontSize = (Math.random() * 15 + 15) + 'px';
    
    container.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 10000);
}

// ═══════════════════════════════════════════════════════════
// PARTÍCULAS DE CLIQUE
// ═══════════════════════════════════════════════════════════
document.addEventListener('click', createClickParticles);

function createClickParticles(e) {
    const particles = ['🤍', '💗', '✨'];
    const count = 5;
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.style.position = 'fixed';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        particle.style.fontSize = '20px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.transition = 'all 1s ease-out';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            const angle = (Math.PI * 2 * i) / count;
            const distance = 50 + Math.random() * 50;
            particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
            particle.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// ═══════════════════════════════════════════════════════════
// EFEITO DE BRILHO SEGUINDO O MOUSE
// ═══════════════════════════════════════════════════════════
function initGlowEffect() {
    const glow = document.createElement('div');
    glow.className = 'glow';
    document.body.appendChild(glow);
    
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
        glow.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        glow.style.opacity = '0';
    });
}

// ═══════════════════════════════════════════════════════════
// EFEITO TYPEWRITER (ABERTURA)
// ═══════════════════════════════════════════════════════════
function initTypewriter() {
    const text = "Algumas pessoas não chegam fazendo barulho...";
    const element = document.getElementById('openingText');
    element.textContent = ''; // Limpar conteúdo inicial
    let index = 0;
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, 80);
        }
    }
    
    setTimeout(type, 500);
}

// ═══════════════════════════════════════════════════════════
// CONTROLE DE MÚSICA
// ═══════════════════════════════════════════════════════════
function initMusicControl() {
    musicControl.addEventListener('click', toggleMusic);
}

function toggleMusic() {
    if (musicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function playMusic() {
    bgMusic.play().then(() => {
        musicPlaying = true;
        musicIcon.textContent = '🎵';
        musicControl.classList.add('playing');
    }).catch(err => {
        console.log('Música não disponível:', err);
    });
}

function pauseMusic() {
    bgMusic.pause();
    musicPlaying = false;
    musicIcon.textContent = '🔇';
    musicControl.classList.remove('playing');
}

// ═══════════════════════════════════════════════════════════
// ANIMAÇÃO DOS BLOCOS DE HISTÓRIA
// ═══════════════════════════════════════════════════════════
function initStoryBlocks() {
    // Preparação inicial
}

function animateStoryBlocks() {
    const blocks = document.querySelectorAll(`#section${currentSection} .story-block`);
    
    blocks.forEach((block, index) => {
        setTimeout(() => {
            block.classList.add('visible');
        }, index * 800);
    });
}

// ═══════════════════════════════════════════════════════════
// GALERIA DE FOTOS INTERATIVA
// ═══════════════════════════════════════════════════════════
function initPhotoCards() {
    const photoCards = document.querySelectorAll('.photo-card');
    
    photoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.classList.add('breathe');
        });
        
        card.addEventListener('mouseleave', () => {
            card.classList.remove('breathe');
        });
        
        card.addEventListener('click', (e) => {
            createHeartBurst(e.clientX, e.clientY);
        });
    });
}

function animatePhotos() {
    const photos = document.querySelectorAll('.photo-card');
    
    photos.forEach((photo, index) => {
        setTimeout(() => {
            photo.style.opacity = '0';
            photo.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                photo.style.transition = 'all 0.6s ease';
                photo.style.opacity = '1';
                photo.style.transform = 'scale(1)';
            }, 50);
        }, index * 200);
    });
}

function createHeartBurst(x, y) {
    const hearts = ['🤍', '💗', '💕', '💖'];
    const count = 8;
    
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.transition = 'all 1.5s ease-out';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            const angle = (Math.PI * 2 * i) / count;
            const distance = 100 + Math.random() * 100;
            heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(1.5)`;
            heart.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            heart.remove();
        }, 1500);
    }
}

// ═══════════════════════════════════════════════════════════
// CARTA COM EFEITO DE ESCRITA
// ═══════════════════════════════════════════════════════════
function initLetter() {
    // Preparação
}

function animateLetter() {
    const letterText = "Ana Clara,\n\nEu não quero te apressar.\nQuero caminhar.\n\nCom calma.\nCom respeito.\nMas com vontade.\n\nQuero cuidado.\nVerdade.\nE a chance de viver isso com você.";
    const element = document.getElementById('letterText');
    let index = 0;
    
    element.textContent = '';
    
    function typeWriter() {
        if (index < letterText.length) {
            const char = letterText.charAt(index);
            if (char === '\n') {
                element.innerHTML += '<br>';
            } else {
                element.textContent += char;
            }
            index++;
            setTimeout(typeWriter, 50);
        }
    }
    
    setTimeout(typeWriter, 300);
}

// ═══════════════════════════════════════════════════════════
// CELEBRAÇÃO FINAL
// ═══════════════════════════════════════════════════════════
function celebrate() {
    const current = document.getElementById(`section${currentSection}`);
    current.classList.remove('active');
    
    currentSection = 7;
    const celebration = document.getElementById('section7');
    celebration.classList.add('active');
    
    // Aumenta volume da música
    if (musicPlaying) {
        bgMusic.volume = 0.8;
    } else {
        playMusic();
    }
    
    // Criar coração de partículas
    createParticleHeart();
    
    // Explosão de corações
    setTimeout(() => {
        createHeartsExplosion();
    }, 4000);
    
    // Confete contínuo
    setTimeout(() => {
        setInterval(() => {
            createConfetti();
        }, 300);
    }, 5000);
}

// ═══════════════════════════════════════════════════════════
// CORAÇÃO DE PARTÍCULAS
// ═══════════════════════════════════════════════════════════
function createParticleHeart() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    const loveMessage = document.getElementById('loveMessage');
    const celebrationText = document.getElementById('celebrationText');
    const celebrationSubtitle = document.getElementById('celebrationSubtitle');
    
    // Configurar canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';
    
    // Partículas
    const particles = [];
    const particleCount = 300;
    
    // Função para criar forma de coração
    function heartShape(t) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        return { x, y };
    }
    
    // Criar partículas ao longo da forma do coração
    for (let i = 0; i < particleCount; i++) {
        const t = (i / particleCount) * Math.PI * 2;
        const pos = heartShape(t);
        
        const scale = Math.min(canvas.width, canvas.height) / 40;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2 - 50;
        
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            targetX: centerX + pos.x * scale,
            targetY: centerY + pos.y * scale,
            size: Math.random() * 3 + 2,
            color: `rgba(255, ${Math.floor(Math.random() * 50)}, ${Math.floor(Math.random() * 50)}, ${Math.random() * 0.5 + 0.5})`,
            speed: 0.02
        });
    }
    
    // Animar partículas
    let frame = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            // Mover em direção ao alvo
            particle.x += (particle.targetX - particle.x) * particle.speed;
            particle.y += (particle.targetY - particle.y) * particle.speed;
            
            // Desenhar partícula
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
            
            // Adicionar brilho
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ff1744';
        });
        
        frame++;
        
        // Após 3 segundos, começar transição
        if (frame === 180) {
            // Fade out do texto da celebração
            celebrationText.classList.add('fade-out-text');
            celebrationSubtitle.classList.add('fade-out-text');
            
            // Fade in da mensagem de amor
            setTimeout(() => {
                loveMessage.style.display = 'block';
                loveMessage.classList.add('fade-in-love');
            }, 500);
        }
        
        // Continuar animação indefinidamente para manter o coração
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ═══════════════════════════════════════════════════════════
// BOTÃO "NÃO" QUE FOGE
// ═══════════════════════════════════════════════════════════
function runAway() {
    const btnNo = document.getElementById('btnNo');
    const btnYes = document.querySelectorAll('.btn-yes')[0];
    
    // Mudar para position fixed na primeira vez
    if (!btnNo.classList.contains('teleporting')) {
        btnNo.classList.add('teleporting');
    }
    
    // Pegar dimensões da janela e dos botões
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const btnNoWidth = btnNo.offsetWidth;
    const btnNoHeight = btnNo.offsetHeight;
    
    // Pegar posição do botão "Sim"
    const yesRect = btnYes.getBoundingClientRect();
    
    let randomX, randomY;
    let attempts = 0;
    const maxAttempts = 50;
    
    // Tentar encontrar uma posição que não sobreponha o botão "Sim"
    do {
        randomX = Math.random() * (windowWidth - btnNoWidth - 40) + 20;
        randomY = Math.random() * (windowHeight - btnNoHeight - 40) + 20;
        attempts++;
        
        // Verificar se a nova posição não sobrepõe o botão "Sim"
        const distance = Math.sqrt(
            Math.pow(randomX - yesRect.left, 2) + 
            Math.pow(randomY - yesRect.top, 2)
        );
        
        // Se a distância for maior que 200px, está seguro
        if (distance > 200 || attempts >= maxAttempts) {
            break;
        }
    } while (true);
    
    // Mover o botão para a nova posição
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
    
    // Mensagens engraçadas aleatórias
    const messages = [
        'Ops! 😅',
        'Quase! 💗',
        'Tenta de novo 🤍',
        'Não vai conseguir! 😊',
        'Eu fujo! 💨',
        'Hmm... não! 💕',
        'Corre que lá vem! 🏃',
        'Peguei você! 😜',
        'Impossível! 💫',
        'Desiste! 💖',
        'Nem pensar! 🙈',
        'Fui! 🌟',
        'Até logo! 👋',
        'Tchau tchau! 💝',
        'Nãããão! 😄'
    ];
    
    btnNo.textContent = messages[Math.floor(Math.random() * messages.length)];
    
    // Voltar o texto original depois de 1 segundo
    setTimeout(() => {
        btnNo.textContent = 'Não 💔';
    }, 1000);
}

function createHeartsExplosion() {
    const container = document.getElementById('heartsExplosion');
    const hearts = ['🤍', '💗', '💕', '💖', '💝', '💓'];
    const count = 50;
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.transition = 'all 2s ease-out';
            
            container.appendChild(heart);
            
            setTimeout(() => {
                const angle = Math.random() * Math.PI * 2;
                const distance = 200 + Math.random() * 300;
                heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(${Math.random() * 360}deg) scale(${Math.random() + 0.5})`;
                heart.style.opacity = '0';
            }, 50);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 30);
    }
}

function createConfetti() {
    const confetti = document.createElement('div');
    const symbols = ['🤍', '💗', '✨', '💫', '🌸', '🌷', '🌹'];
    
    confetti.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    confetti.style.position = 'fixed';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-50px';
    confetti.style.fontSize = (Math.random() * 25 + 15) + 'px';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.transition = 'all 3s ease-in';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.style.top = '110vh';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.opacity = '0';
    }, 50);
    
    setTimeout(() => {
        confetti.remove();
    }, 3000);
}

// ═══════════════════════════════════════════════════════════
// EFEITOS DE HOVER EM ELEMENTOS
// ═══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.classList.add('shimmer');
        });
        
        button.addEventListener('mouseleave', () => {
            button.classList.remove('shimmer');
        });
    });
});

// ═══════════════════════════════════════════════════════════
// RESPONSIVIDADE - AJUSTES PARA MOBILE
// ═══════════════════════════════════════════════════════════
if ('ontouchstart' in window) {
    // Adiciona feedback tátil para mobile
    document.addEventListener('touchstart', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.classList.contains('photo-card')) {
            e.target.style.transform = 'scale(0.95)';
        }
    });
    
    document.addEventListener('touchend', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.classList.contains('photo-card')) {
            e.target.style.transform = '';
        }
    });
}
