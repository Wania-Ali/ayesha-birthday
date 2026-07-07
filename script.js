// Current screen index
let currentScreen = 0;
const screens = document.querySelectorAll('.screen');
const navBtns = document.querySelectorAll('.nav-btn');

// Password validation
function checkPassword() {
    const input = document.getElementById('passwordInput');
    const error = document.getElementById('errorMessage');
    const password = input.value.trim();

    if (password === '2026') {
        error.textContent = '';
        input.value = '';
        goToScreen(1);
        createParticles();
    } else {
        error.textContent = '❌ Wrong password. Try again!';
        input.value = '';
        input.focus();
    }
}

// Allow Enter key to submit password
document.getElementById('passwordInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkPassword();
    }
});

// Screen navigation
function goToScreen(index) {
    if (index >= 0 && index < screens.length) {
        screens[currentScreen].style.display = 'none';
        navBtns[currentScreen].classList.remove('active');

        currentScreen = index;
        screens[currentScreen].style.display = 'flex';
        navBtns[currentScreen].classList.add('active');

        // Save current screen to localStorage
        localStorage.setItem('currentScreen', index);

        // Update countdown when screen 3 is shown
        if (index === 2) {
            updateCountdown();
            setInterval(updateCountdown, 1000);
        }

        // Add floating hearts when screen 6 is shown
        if (index === 5) {
            createFloatingHearts();
        }
    }
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight') {
        if (currentScreen < screens.length - 1) goToScreen(currentScreen + 1);
    } else if (e.key === 'ArrowLeft') {
        if (currentScreen > 0) goToScreen(currentScreen - 1);
    }
});

// Create particles for welcome screen
function createParticles() {
    const container = document.getElementById('particlesContainer');
    container.innerHTML = '';
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = Math.random() > 0.5 ? '❤️' : '✨';
        
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        const randomDuration = 4 + Math.random() * 4;
        const randomDelay = Math.random() * 2;
        const randomTx = (Math.random() - 0.5) * 200;
        const randomTy = (Math.random() - 0.5) * 200;

        particle.style.left = randomX + '%';
        particle.style.top = randomY + '%';
        particle.style.setProperty('--tx', randomTx + 'px');
        particle.style.setProperty('--ty', randomTy + 'px');
        particle.style.animation = `drift ${randomDuration}s infinite ${randomDelay}s`;
        particle.style.fontSize = '20px';

        container.appendChild(particle);
    }
}

// Update countdown timer
function updateCountdown() {
    const targetDate = new Date('2026-09-01T00:00:00').getTime();
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference < 0) {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('days').textContent = String(days).padStart(3, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
}

// Create floating hearts for ending
function createFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'glowing-heart';
        heart.textContent = '❤️';
        
        const randomX = Math.random() * window.innerWidth;
        const randomDuration = 2 + Math.random() * 2;

        heart.style.left = randomX + 'px';
        heart.style.top = window.innerHeight + 'px';
        heart.style.animation = `floatHeart ${randomDuration}s ease-in forwards`;
        heart.style.fontSize = (15 + Math.random() * 15) + 'px';

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), randomDuration * 1000);
    }, 300);
}

// Celebrate button click
function celebrateClick() {
    createConfetti();
}

// Create confetti effect
function createConfetti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'glowing-heart';
        confetti.textContent = Math.random() > 0.5 ? '❤️' : '✨';
        
        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * window.innerHeight;
        const randomDuration = 2 + Math.random() * 2;

        confetti.style.left = randomX + 'px';
        confetti.style.top = randomY + 'px';
        confetti.style.fontSize = (20 + Math.random() * 20) + 'px';
        confetti.style.animation = `floatHeart ${randomDuration}s ease-out forwards`;

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), randomDuration * 1000);
    }
}

// Initialize
document.getElementById('passwordInput').focus();

// Restore last viewed screen
window.addEventListener('load', function() {
    const savedScreen = localStorage.getItem('currentScreen');
    if (savedScreen && savedScreen !== '0') {
        goToScreen(parseInt(savedScreen));
    }
});