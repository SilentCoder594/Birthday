/**
 * Birthday Experience - Premium Interactive JavaScript
 * Enhanced with lightbox, video support, and smooth animations
 */

// ==================== CONFIGURATION ====================
const CONFIG = {
    // Set the target birthday (YYYY, MM-1, DD, HH, MM, SS)
    // Note: Month is 0-indexed (January = 0)
    targetBirthday: new Date(2026, 0, 9, 0, 0, 0), // January 9th, 2026

    // Photo slider interval (milliseconds)
    slideInterval: 4000,

    // Number of floating hearts
    heartsCount: 20,

    // Heart symbols for floating animation
    heartSymbols: ['💕', '💖', '💗', '💝', '💘', '❤️', '💓', '💞', '🌸', '✨'],

    // Confetti colors
    confettiColors: ['#ff4d6d', '#ff758f', '#ffd700', '#ff69b4', '#ff1493', '#ffb3c1']
};

// ==================== DOM ELEMENTS ====================
const elements = {
    hero: document.getElementById('hero'),
    giftSection: document.getElementById('gift-section'),
    giftBox: document.getElementById('gift-box'),
    mainContent: document.getElementById('main-content'),
    heartsContainer: document.getElementById('hearts-container'),
    particlesContainer: document.getElementById('particles-container'),
    musicToggle: document.getElementById('music-toggle'),
    birthdaySong: document.getElementById('birthday-song'),
    scrollTop: document.getElementById('scroll-top'),
    countdown: {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    },
    photoGrid: document.getElementById('photo-grid'),
    videoGrid: document.getElementById('video-grid'),
    lightbox: document.getElementById('lightbox'),
    lightboxImage: document.getElementById('lightbox-image'),
    lightboxCaption: document.getElementById('lightbox-caption')
};

// ==================== STATE ====================
let state = {
    isGiftOpened: false,
    isMusicPlaying: false,
    currentPhotoIndex: 0,
    photos: [],
    countdownTimer: null
};

// ==================== COUNTDOWN TIMER ====================
function updateCountdown() {
    const now = new Date();
    const diff = CONFIG.targetBirthday - now;

    if (diff <= 0) {
        // Birthday has arrived!
        clearInterval(state.countdownTimer);
        showGiftSection();
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    animateValue(elements.countdown.days, days);
    animateValue(elements.countdown.hours, hours);
    animateValue(elements.countdown.minutes, minutes);
    animateValue(elements.countdown.seconds, seconds);
}

function animateValue(element, value) {
    const formattedValue = String(value).padStart(2, '0');
    if (element.textContent !== formattedValue) {
        element.style.transform = 'scale(1.2)';
        element.textContent = formattedValue;
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 150);
    }
}

function startCountdown() {
    updateCountdown();
    state.countdownTimer = setInterval(updateCountdown, 1000);
}

// ==================== GIFT SECTION ====================
function showGiftSection() {
    elements.hero.classList.add('hidden');
    elements.giftSection.classList.remove('hidden');
    elements.giftSection.classList.add('fade-in');
}

function openGift() {
    if (state.isGiftOpened) return;
    state.isGiftOpened = true;

    // Intense confetti explosion!
    fireConfetti();

    // Play music
    playMusic();

    // Show music toggle
    elements.musicToggle.classList.remove('hidden');
    elements.musicToggle.classList.add('visible');

    // Animate gift box opening
    const giftBox = elements.giftBox;
    giftBox.style.animation = 'giftOpen 0.5s ease forwards';

    // Hide gift section and show main content
    setTimeout(() => {
        elements.giftSection.classList.add('hidden');
        elements.mainContent.classList.remove('hidden');
        elements.mainContent.classList.add('visible');

        // Enable scrolling
        document.body.classList.remove('no-scroll');

        // Initialize photo grid
        initPhotoGrid();

        // Add entrance animations to sections
        animateSections();

    }, 1500);
}

// ==================== CONFETTI EFFECT ====================
function fireConfetti() {
    const duration = 4000;
    const animationEnd = Date.now() + duration;

    // Multi-directional confetti
    (function frame() {
        // Left side
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.6 },
            colors: CONFIG.confettiColors
        });

        // Right side
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.6 },
            colors: CONFIG.confettiColors
        });

        if (Date.now() < animationEnd) {
            requestAnimationFrame(frame);
        }
    })();

    // Center burst
    setTimeout(() => {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6, x: 0.5 },
            colors: CONFIG.confettiColors,
            shapes: ['circle', 'square'],
            scalar: 1.2
        });
    }, 300);

    // Second wave
    setTimeout(() => {
        confetti({
            particleCount: 80,
            spread: 120,
            origin: { y: 0.7, x: 0.5 },
            colors: CONFIG.confettiColors
        });
    }, 800);

    // Star burst
    setTimeout(() => {
        confetti({
            particleCount: 50,
            spread: 360,
            origin: { y: 0.5, x: 0.5 },
            colors: ['#ffd700', '#ffed4a'],
            shapes: ['star'],
            scalar: 1.5
        });
    }, 1200);
}

// ==================== MUSIC CONTROLS ====================
function playMusic() {
    elements.birthdaySong.play().catch(e => {
        console.log('Music autoplay blocked by browser');
    });
    state.isMusicPlaying = true;
    elements.musicToggle.classList.add('playing');
}

function toggleMusic() {
    if (state.isMusicPlaying) {
        elements.birthdaySong.pause();
        state.isMusicPlaying = false;
        elements.musicToggle.classList.remove('playing');
    } else {
        elements.birthdaySong.play();
        state.isMusicPlaying = true;
        elements.musicToggle.classList.add('playing');
    }
}

// ==================== PHOTO GRID & LIGHTBOX ====================
function initPhotoGrid() {
    const photoItems = document.querySelectorAll('.photo-item');
    state.photos = Array.from(photoItems).map((item, index) => ({
        src: item.querySelector('.photo-image').src,
        caption: item.querySelector('.photo-caption')?.textContent || ''
    }));

    photoItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });
}

function openLightbox(index) {
    state.currentPhotoIndex = index;
    updateLightboxContent();
    elements.lightbox.classList.remove('hidden');

    // Fade in
    setTimeout(() => {
        elements.lightbox.classList.add('visible');
    }, 10);

    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    elements.lightbox.classList.remove('visible');
    setTimeout(() => {
        elements.lightbox.classList.add('hidden');
    }, 300);
    document.body.style.overflow = '';
}

function updateLightboxContent() {
    const photo = state.photos[state.currentPhotoIndex];
    elements.lightboxImage.src = photo.src;
    elements.lightboxCaption.textContent = photo.caption;
}

function nextPhoto() {
    state.currentPhotoIndex = (state.currentPhotoIndex + 1) % state.photos.length;
    updateLightboxContent();
}

function prevPhoto() {
    state.currentPhotoIndex = (state.currentPhotoIndex - 1 + state.photos.length) % state.photos.length;
    updateLightboxContent();
}

// ==================== FLOATING HEARTS ====================
function createFloatingHearts() {
    for (let i = 0; i < CONFIG.heartsCount; i++) {
        setTimeout(() => {
            createHeart();
        }, i * 400);
    }

    // Continuously create hearts
    setInterval(createHeart, 1500);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = CONFIG.heartSymbols[Math.floor(Math.random() * CONFIG.heartSymbols.length)];

    // Random position and animation
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
    heart.style.animationDelay = Math.random() * 3 + 's';
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';

    elements.heartsContainer.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 15000);
}

// ==================== SCROLL ANIMATIONS ====================
function animateSections() {
    const sections = document.querySelectorAll('.gallery-section, .video-section, .letter-section, .final-section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });
}

function handleScroll() {
    const scrollPosition = window.scrollY;

    // Show/hide scroll to top button
    if (scrollPosition > 500) {
        elements.scrollTop?.classList.add('visible');
    } else {
        elements.scrollTop?.classList.remove('visible');
    }

    // Parallax effect for particles
    if (elements.particlesContainer) {
        elements.particlesContainer.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ==================== VIDEO HANDLING ====================
function initVideos() {
    const videos = document.querySelectorAll('.video-player');

    videos.forEach(video => {
        // Pause other videos when one plays
        video.addEventListener('play', () => {
            videos.forEach(v => {
                if (v !== video && !v.paused) {
                    v.pause();
                }
            });
        });
    });
}

// ==================== KEYBOARD NAVIGATION ====================
function handleKeyboard(e) {
    if (!elements.lightbox.classList.contains('hidden')) {
        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                nextPhoto();
                break;
            case 'ArrowLeft':
                prevPhoto();
                break;
        }
    }
}

// ==================== INITIALIZATION ====================
function init() {
    // Prevent scrolling initially
    document.body.classList.add('no-scroll');

    // Check if birthday has already passed
    const now = new Date();
    if (now >= CONFIG.targetBirthday) {
        // Skip countdown, go directly to gift
        showGiftSection();
    } else {
        // Start countdown
        startCountdown();
    }

    // Create floating hearts
    createFloatingHearts();

    // Initialize videos
    initVideos();

    // Event listeners - Gift
    elements.giftBox?.addEventListener('click', openGift);

    // Event listeners - Music
    elements.musicToggle?.addEventListener('click', toggleMusic);

    // Event listeners - Scroll
    window.addEventListener('scroll', handleScroll);
    elements.scrollTop?.addEventListener('click', scrollToTop);

    // Event listeners - Lightbox
    document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    document.querySelector('.lightbox-next')?.addEventListener('click', nextPhoto);
    document.querySelector('.lightbox-prev')?.addEventListener('click', prevPhoto);
    elements.lightbox?.addEventListener('click', (e) => {
        if (e.target === elements.lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);

    // Add touch support for lightbox swipe
    let touchStartX = 0;
    elements.lightbox?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    elements.lightbox?.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextPhoto();
            } else {
                prevPhoto();
            }
        }
    });
}

// Start the experience
document.addEventListener('DOMContentLoaded', init);

// CSS for gift opening animation
const style = document.createElement('style');
style.textContent = `
    @keyframes giftOpen {
        0% { transform: scale(1); }
        50% { transform: scale(1.2) rotate(10deg); }
        100% { transform: scale(0) rotate(20deg); opacity: 0; }
    }
`;
document.head.appendChild(style);
