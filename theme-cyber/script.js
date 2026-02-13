const message = "DATA DECRYPTED: Anisha, your leadership is the ultimate algorithm for our success. Happy Birthday to the one who hacks the impossible into possible.";
const typedMessage = document.getElementById('typed-message');
const rebootBtn = document.getElementById('reboot-btn');
const systemStatus = document.getElementById('system-status');
const neonTitle = document.querySelector('.neon-title');

let index = 0;
let celebrationActive = false;
let celebrationInterval = null;

function typeMessage() {
    if (index < message.length) {
        typedMessage.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeMessage, 30);
    } else {
        systemStatus.innerText = "SYSTEM: CELEBRATION_READY";
        systemStatus.style.color = "#bc13fe";
        systemStatus.style.textShadow = "0 0 10px #bc13fe";
    }
}

rebootBtn.addEventListener('click', () => {
    if (!celebrationActive) {
        startCelebration();
    } else {
        stopCelebration();
    }
});

function startCelebration() {
    celebrationActive = true;
    rebootBtn.innerText = "TERMINATE CELEBRATION";
    systemStatus.innerText = "SYSTEM: OVERRIDE_ACTIVE // BIRTHDAY_LEVEL_MAX";
    systemStatus.style.color = "#ff0055";
    neonTitle.classList.add('glitch-intense');

    // Start infinite loops
    celebrationInterval = setInterval(() => {
        createCyberFireworks();
        if (Math.random() > 0.7) createCyberBalloons();
    }, 1000);

    // Initial burst
    for (let i = 0; i < 3; i++) createCyberFireworks();
}

function stopCelebration() {
    celebrationActive = false;
    rebootBtn.innerText = "INITIATE CELEBRATION";
    systemStatus.innerText = "SYSTEM: CELEBRATION_READY";
    systemStatus.style.color = "#bc13fe";
    neonTitle.classList.remove('glitch-intense');

    if (celebrationInterval) {
        clearInterval(celebrationInterval);
        celebrationInterval = null;
    }
}

function createCyberFireworks() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.6;
    const colors = ['#0ff', '#bc13fe', '#ff0055', '#fff'];
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'cyber-firework';
        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.style.background = color;
        particle.style.boxShadow = `0 0 10px ${color}`;
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';

        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 200 + 50;
        particle.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        particle.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);

        document.body.appendChild(particle);
        particle.addEventListener('animationend', () => particle.remove());
    }
}

function createCyberBalloons() {
    const balloon = document.createElement('div');
    balloon.className = 'cyber-balloon';
    const color = Math.random() > 0.5 ? '#0ff' : '#bc13fe';

    balloon.innerHTML = `
        <svg width="60" height="80" viewBox="0 0 60 80">
            <ellipse cx="30" cy="35" rx="25" ry="30" fill="none" stroke="${color}" stroke-width="2" />
            <path d="M30 65 L30 80" stroke="${color}" stroke-width="1" />
            <text x="30" y="40" text-anchor="middle" fill="${color}" font-family="Orbitron" font-size="10">HB</text>
            <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </svg>
    `;
    balloon.style.left = Math.random() * 90 + 5 + 'vw';
    balloon.style.filter = `drop-shadow(0 0 10px ${color})`;

    document.body.appendChild(balloon);
    balloon.addEventListener('animationend', () => balloon.remove());
}

// Start auto-typing on load
window.addEventListener('load', () => {
    setTimeout(typeMessage, 1500);
});
