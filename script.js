// DOM Elements
const questionSection = document.getElementById('questionSection');
const boardingPassSection = document.getElementById('boardingPassSection');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const hintMessage = document.getElementById('hintMessage');
const heartsContainer = document.getElementById('heartsContainer');
const celebrationOverlay = document.getElementById('celebrationOverlay');

// Playful messages when trying to click No
const noMessages = [
    "Haha, nice try! But that's not the right answer 😏",
    "Oops! That button seems to be broken... 🤭",
    "Are you sure? Let me help you find the right one! 💕",
    "The 'No' button is feeling shy today... 😅",
    "Wrong answer! Try again, sweetheart 💖"
];

// Track attempts (for cycling through messages)
let noAttempts = 0;

// Store last mouse position for dodge calculation
let lastMouseX = 0;
let lastMouseY = 0;

// Track mouse position globally
document.addEventListener('mousemove', (e) => {
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
});

// Initialize floating hearts
function createFloatingHearts() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘', '🌹', '✨'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createHeart(hearts[Math.floor(Math.random() * hearts.length)]);
        }, i * 500);
    }
    
    // Keep creating hearts
    setInterval(() => {
        createHeart(hearts[Math.floor(Math.random() * hearts.length)]);
    }, 2000);
}

function createHeart(heart) {
    const heartEl = document.createElement('div');
    heartEl.className = 'floating-heart';
    heartEl.textContent = heart;
    heartEl.style.left = Math.random() * 100 + '%';
    heartEl.style.animationDuration = (Math.random() * 10 + 10) + 's';
    heartEl.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heartsContainer.appendChild(heartEl);
    
    // Remove after animation
    setTimeout(() => {
        heartEl.remove();
    }, 20000);
}

// Get random position as percentage within the card
function getRandomPositionInBounds() {
    // Return percentage values (0-100) for positioning within card
    const padding = 10; // percentage padding from edges
    
    // Random X between 10% and 90% of card width
    const xPercent = padding + Math.random() * (100 - padding * 2 - 25); // -25 for button width
    // Random Y between 10% and 85% of card height
    const yPercent = padding + Math.random() * (100 - padding * 2 - 15); // -15 for button height
    
    return { xPercent, yPercent };
}

// No longer needed - button uses percentage positioning within card

// Move the No button away from cursor
function moveNoButton(e) {
    noAttempts++;
    
    // Show playful message (cycle through them)
    const messageIndex = (noAttempts - 1) % noMessages.length;
    hintMessage.textContent = noMessages[messageIndex];
    hintMessage.style.animation = 'none';
    hintMessage.offsetHeight; // Trigger reflow
    hintMessage.style.animation = 'fadeInMessage 0.3s ease';
    
    // Get mouse position from event or use last known position
    let mouseX = lastMouseX;
    let mouseY = lastMouseY;
    
    if (e) {
        if (e.type === 'touchstart' && e.touches && e.touches[0]) {
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
        } else if (e.clientX !== undefined) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        }
    }
    
    // Move the button
    if (!noBtn.classList.contains('moving')) {
        noBtn.classList.add('moving');
    }
    
    const { xPercent, yPercent } = getRandomPositionInBounds();
    
    // Get the card element
    const card = document.querySelector('.letter');
    
    // Move button inside the card if not already there
    if (noBtn.parentElement !== card) {
        card.appendChild(noBtn);
    }
    
    // Use absolute positioning within the card
    noBtn.style.position = 'absolute';
    noBtn.style.zIndex = '1000';
    noBtn.style.transition = 'left 0.15s ease-out, top 0.15s ease-out';
    noBtn.style.left = xPercent + '%';
    noBtn.style.top = yPercent + '%';
}


// Handle Yes button click
function handleYesClick() {
    // Add celebration effect
    createConfetti();
    
    // Hide question section and show boarding pass
    questionSection.style.opacity = '0';
    questionSection.style.transform = 'scale(0.9)';
    questionSection.style.transition = 'all 0.5s ease';
    
    setTimeout(() => {
        questionSection.style.display = 'none';
        boardingPassSection.classList.remove('hidden');
        
        // More confetti!
        setTimeout(() => {
            createConfetti();
        }, 500);
    }, 500);
}

// Create confetti celebration
function createConfetti() {
    const colors = ['#ff6b9d', '#ff4081', '#ffd700', '#ff69b4', '#ff1493', '#ff85a2', '#ffc1d4'];
    const shapes = ['❤️', '💕', '💖', '✨', '🌟', '💗', '🎉'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Mix of shapes and colored squares
            if (Math.random() > 0.5) {
                confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
                confetti.style.background = 'transparent';
                confetti.style.fontSize = (Math.random() * 20 + 10) + 'px';
            } else {
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            }
            
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            
            celebrationOverlay.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 4500);
        }, i * 20);
    }
}

// Event Listeners
noBtn.addEventListener('mouseenter', (e) => moveNoButton(e));
noBtn.addEventListener('click', (e) => moveNoButton(e));
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton(e);
});

yesBtn.addEventListener('click', handleYesClick);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    
    // Add some initial sparkle
    setTimeout(() => {
        yesBtn.style.animation = 'pulse 2s ease-in-out infinite';
    }, 1000);
});

// No longer needed - button uses percentage positioning within card

// Prevent scrolling when No button is being dodgy
document.addEventListener('touchmove', (e) => {
    if (noBtn.classList.contains('moving')) {
        e.preventDefault();
    }
}, { passive: false });

// Easter egg: Konami code shows extra love message
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        alert('🎮 Secret unlocked! 💕 I love you more than video games! 🎮');
        createConfetti();
    }
});
