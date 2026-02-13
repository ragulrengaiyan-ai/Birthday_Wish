const revealBtn = document.getElementById('reveal-btn');
const scrollPaper = document.getElementById('scroll-paper');
let fireworkInterval = null;

revealBtn.addEventListener('click', () => {
    if (scrollPaper.classList.contains('open')) {
        scrollPaper.classList.remove('open');
        revealBtn.innerText = "OPEN THE SCROLL";

        // Stop the celebration
        document.querySelector('.happy-birthday').classList.remove('shimmer-text');
        if (fireworkInterval) {
            clearInterval(fireworkInterval);
            fireworkInterval = null;
        }
    } else {
        scrollPaper.classList.add('open');
        revealBtn.innerText = "CLOSE THE SCROLL";

        // Trigger animations
        document.querySelector('.happy-birthday').classList.add('shimmer-text');
        createGoldSparkles();
        createGoldenBalloons();

        // Start Infinite Fireworks
        startInfiniteFireworks();
    }
});

function startInfiniteFireworks() {
    // Initial burst
    for (let i = 0; i < 3; i++) {
        setTimeout(() => launchFireworkInstance(), i * 400);
    }

    // Continuous loop
    fireworkInterval = setInterval(() => {
        launchFireworkInstance();
    }, 1500); // Launch every 1.5 seconds
}

function launchFireworkInstance() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.4) + (window.innerHeight * 0.1);
    launchFirework(x, y);
}

function createGoldSparkles() {
    for (let i = 0; i < 60; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.width = Math.random() * 6 + 2 + 'px';
        sparkle.style.height = sparkle.style.width;
        sparkle.style.backgroundColor = i % 2 === 0 ? '#ffd700' : '#d4af37';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '100';
        sparkle.style.boxShadow = '0 0 10px rgba(255, 215, 0, 0.5)';

        const startX = window.innerWidth / 2;
        const startY = window.innerHeight / 2;

        sparkle.style.left = startX + 'px';
        sparkle.style.top = startY + 'px';

        document.body.appendChild(sparkle);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 300 + 100;
        const targetX = startX + Math.cos(angle) * velocity;
        const targetY = startY + Math.sin(angle) * velocity;

        const anim = sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${targetX - startX}px, ${targetY - startY}px) scale(0)`, opacity: 0 }
        ], {
            duration: Math.random() * 1500 + 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });

        anim.onfinish = () => sparkle.remove();
    }
}

function createGoldenBalloons() {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            if (!scrollPaper.classList.contains('open')) return; // Stop if closed
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            balloon.innerHTML = `
                <svg width="60" height="80" viewBox="0 0 60 80">
                    <defs>
                        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#f9e8af" />
                            <stop offset="50%" style="stop-color:#ffd700" />
                            <stop offset="100%" style="stop-color:#aa8d2e" />
                        </linearGradient>
                    </defs>
                    <ellipse cx="30" cy="35" rx="25" ry="30" fill="url(#goldGrad)" />
                    <path d="M30 65 L30 80" stroke="#ffd700" stroke-width="2" />
                    <path d="M30 65 L25 70 L35 70 Z" fill="#aa8d2e" />
                </svg>
            `;
            balloon.style.left = Math.random() * 90 + 5 + 'vw';
            document.body.appendChild(balloon);
            balloon.addEventListener('animationend', () => balloon.remove());
        }, i * 400);
    }
}

function launchFirework(x, y) {
    const particleCount = 50;
    const colors = ['#fff700', '#ffd700', '#ffffff', '#ffaa00']; // Brighter colors

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        const size = Math.random() * 5 + 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Enhanced glow
        particle.style.boxShadow = `0 0 ${size * 3}px ${particle.style.backgroundColor}, 0 0 ${size * 5}px rgba(255,255,255,0.5)`;

        particle.style.left = x + 'px';
        particle.style.top = y + 'px';

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 200 + 80; // Bigger range
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        particle.style.animationDuration = (Math.random() * 0.8 + 0.7) + 's';

        document.body.appendChild(particle);
        particle.addEventListener('animationend', () => particle.remove());
    }
}
