const curtain = document.getElementById('curtain');
const credits = document.getElementById('credits');
const dustContainer = document.getElementById('dust');
const cinemaContainer = document.querySelector('.cinema-container');
const spotlight = document.querySelector('.spotlight');

let celebrationInterval = null;

// Curtain Logic
window.addEventListener('load', () => {
    setTimeout(() => {
        openCurtains();
    }, 2000);
});

function openCurtains() {
    curtain.classList.add('open');
    credits.classList.add('visible');

    // Start Cinematic Celebration after curtain opens
    setTimeout(() => {
        startCinematicCelebration();
    }, 1500);
}

function startCinematicCelebration() {
    cinemaContainer.classList.add('celebrating');
    spotlight.classList.add('spotlight-active');

    // Initial high-end burst
    for (let i = 0; i < 3; i++) {
        setTimeout(() => launchCinematicFirework(), i * 500);
    }

    // Infinite Loop
    celebrationInterval = setInterval(() => {
        launchCinematicFirework();
    }, 2000);
}

function launchCinematicFirework() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.5) + (window.innerHeight * 0.1);

    const colors = ['#ffd700', '#ffffff', '#fff700', '#aa8d2e'];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'firework-cinema';
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 4 + 2;

        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.background = color;
        p.style.boxShadow = `0 0 ${size * 3}px ${color}, 0 0 ${size * 6}px white`;
        p.style.left = x + 'px';
        p.style.top = y + 'px';

        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 200 + 100;
        p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        p.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);

        p.style.animationDuration = (Math.random() * 1.5 + 1) + 's';

        document.body.appendChild(p);
        p.addEventListener('animationend', () => p.remove());
    }
}

// Dust Particles
function createDust() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = Math.random() * 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 215, 0, 0.3)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.zIndex = '1';
        particle.style.pointerEvents = 'none';

        dustContainer.appendChild(particle);

        const duration = Math.random() * 10000 + 10000;
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 0 },
            { transform: `translate(${Math.random() * 100 - 50}px, -100px) scale(1.5)`, opacity: 0.5 },
            { transform: `translate(${Math.random() * 200 - 100}px, -200px) scale(0)`, opacity: 0 }
        ], {
            duration: duration,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
    }
}

createDust();

// Re-open curtains if clicked
curtain.addEventListener('click', () => {
    if (curtain.classList.contains('open')) {
        curtain.classList.remove('open');
        credits.classList.remove('visible');
        cinemaContainer.classList.remove('celebrating');
        spotlight.classList.remove('spotlight-active');
        if (celebrationInterval) clearInterval(celebrationInterval);

        setTimeout(() => {
            openCurtains();
        }, 3000);
    }
});
