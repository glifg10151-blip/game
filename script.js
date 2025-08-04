// ===== STARSHIP LOG INTERACTIVE SCRIPT =====

// Global Variables
let audioEnabled = false;
let scrollPosition = 0;
let particlesInitialized = false;

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    const loadingProgress = document.querySelector('.loading-progress');
    const loadingPercentage = document.querySelector('.loading-percentage');
    
    let progress = 0;
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        loadingProgress.style.width = `${progress}%`;
        loadingPercentage.textContent = `${Math.floor(progress)}%`;
        
        if (progress === 100) {
            clearInterval(loadingInterval);
            setTimeout(() => {
                loadingScreen.classList.add('loaded');
                initializeAnimations();
                initializeParticles();
            }, 500);
        }
    }, 100);
});

// ===== PARTICLES.JS CONFIGURATION =====
function initializeParticles() {
    if (particlesInitialized) return;
    
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#FFD700'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.3,
                random: true,
                anim: {
                    enable: true,
                    speed: 0.5,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 2,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    size_min: 0.1,
                    sync: false
                }
            },
            line_linked: {
                enable: false
            },
            move: {
                enable: true,
                speed: 0.5,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false,
                attract: {
                    enable: false
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'bubble'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                bubble: {
                    distance: 100,
                    size: 4,
                    duration: 0.3,
                    opacity: 0.8,
                    speed: 3
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });
    
    particlesInitialized = true;
}

// ===== GSAP ANIMATIONS =====
function initializeAnimations() {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Parallax Background
    gsap.to('.background-image', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Log Entry Animations
    gsap.utils.toArray('.log-entry').forEach((entry, index) => {
        gsap.fromTo(entry, 
            {
                opacity: 0,
                y: 100,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                delay: index * 0.2,
                scrollTrigger: {
                    trigger: entry,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
    
    // Hero Content Stagger Animation
    gsap.timeline()
        .from('.hero-title', { opacity: 0, y: 50, duration: 1, delay: 0.5 })
        .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8 }, '-=0.5')
        .from('.hero-indicators', { opacity: 0, scale: 0.8, duration: 0.8 }, '-=0.3')
        .from('.scroll-indicator', { opacity: 0, y: 20, duration: 0.6 }, '-=0.2');
}

// ===== NAVIGATION =====
document.querySelectorAll('.nav-button').forEach(button => {
    button.addEventListener('click', () => {
        const target = button.getAttribute('data-target');
        const section = document.getElementById(target);
        
        if (section) {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            button.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
            
            // Smooth scroll to section
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== AUDIO CONTROL =====
const audioToggle = document.querySelector('.audio-toggle');
const ambientSound = document.getElementById('ambient-sound');

audioToggle.addEventListener('click', () => {
    if (!audioEnabled) {
        ambientSound.play().catch(e => console.log('Audio play failed:', e));
        audioToggle.classList.add('playing');
        audioEnabled = true;
    } else {
        ambientSound.pause();
        audioToggle.classList.remove('playing');
        audioEnabled = false;
    }
});

// ===== DECRYPT BUTTONS =====
document.querySelectorAll('.decrypt-btn:not(.disabled)').forEach(button => {
    button.addEventListener('click', function() {
        const logEntry = this.closest('.log-entry');
        const content = logEntry.querySelector('.log-content');
        
        // Create decryption effect
        const originalText = content.innerHTML;
        let iterations = 0;
        
        const decryptInterval = setInterval(() => {
            content.innerHTML = content.textContent
                .split('')
                .map((char, index) => {
                    if (index < iterations) {
                        return originalText[index];
                    }
                    return String.fromCharCode(33 + Math.random() * 94);
                })
                .join('');
            
            iterations += 2;
            
            if (iterations >= originalText.length) {
                clearInterval(decryptInterval);
                content.innerHTML = originalText;
                this.textContent = 'DECRYPTED';
                this.classList.add('disabled');
                
                // Add success glow
                logEntry.style.boxShadow = '0 0 30px var(--console-green)';
                setTimeout(() => {
                    logEntry.style.boxShadow = '';
                }, 1000);
            }
        }, 30);
    });
});

// ===== CONTACT FORM =====
const contactForm = document.querySelector('.contact-form');
const transmitBtn = document.querySelector('.transmit-btn');
const btnStatus = document.querySelector('.btn-status');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Transmission animation
    btnStatus.textContent = 'TRANSMITTING...';
    transmitBtn.classList.add('transmitting');
    
    // Simulate transmission
    setTimeout(() => {
        btnStatus.textContent = 'SENT';
        transmitBtn.classList.remove('transmitting');
        
        // Reset form
        setTimeout(() => {
            contactForm.reset();
            btnStatus.textContent = 'READY';
        }, 2000);
    }, 2000);
});

// ===== HOTSPOTS =====
document.querySelectorAll('.hotspot').forEach(hotspot => {
    hotspot.addEventListener('click', () => {
        const messageId = hotspot.getAttribute('data-reveal');
        const message = document.getElementById(messageId);
        
        if (message) {
            message.classList.add('active');
            
            // Auto-hide after 3 seconds
            setTimeout(() => {
                message.classList.remove('active');
            }, 3000);
        }
    });
});

// Click outside to close hidden messages
document.addEventListener('click', (e) => {
    if (!e.target.closest('.hotspot') && !e.target.closest('.hidden-message')) {
        document.querySelectorAll('.hidden-message').forEach(msg => {
            msg.classList.remove('active');
        });
    }
});

// ===== GLITCH EFFECT ON SCROLL =====
let lastScrollY = window.scrollY;
let ticking = false;

function updateGlitchEffect() {
    const scrollDelta = Math.abs(window.scrollY - lastScrollY);
    
    if (scrollDelta > 50) {
        document.body.classList.add('glitching');
        setTimeout(() => {
            document.body.classList.remove('glitching');
        }, 200);
    }
    
    lastScrollY = window.scrollY;
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateGlitchEffect);
        ticking = true;
    }
});

// ===== CUSTOM CURSOR (Desktop Only) =====
if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    const cursorInner = document.createElement('div');
    cursorInner.classList.add('cursor-inner');
    cursor.appendChild(cursorInner);
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Cursor hover effects
    document.querySelectorAll('button, a, .hotspot').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize animations on mobile
if (window.innerWidth <= 768) {
    document.body.classList.add('reduced-motion');
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'Escape':
            // Close all modals
            document.querySelectorAll('.hidden-message').forEach(msg => {
                msg.classList.remove('active');
            });
            break;
        case '1':
            document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
            break;
        case '2':
            document.getElementById('logs').scrollIntoView({ behavior: 'smooth' });
            break;
        case '3':
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            break;
    }
});

// ===== INITIALIZE ON DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
    // Add CSS for custom cursor
    const cursorStyles = `
        .custom-cursor {
            position: fixed;
            width: 20px;
            height: 20px;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: difference;
        }
        
        .cursor-inner {
            width: 100%;
            height: 100%;
            border: 2px solid var(--primary-accent);
            border-radius: 50%;
            transition: transform 0.2s ease;
        }
        
        .custom-cursor.hover .cursor-inner {
            transform: scale(1.5);
            background: var(--primary-accent);
            opacity: 0.5;
        }
        
        .ripple {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: var(--primary-accent);
            transform: translate(-50%, -50%);
            animation: ripple-effect 0.6s ease-out;
        }
        
        @keyframes ripple-effect {
            to {
                width: 100px;
                height: 100px;
                opacity: 0;
            }
        }
        
        .transmitting {
            animation: transmit-pulse 1s infinite;
        }
        
        @keyframes transmit-pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }
        
        body.glitching {
            animation: body-glitch 0.2s;
        }
        
        @keyframes body-glitch {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-2px); }
            40% { transform: translateX(2px); }
            60% { transform: translateX(-1px); }
            80% { transform: translateX(1px); }
        }
        
        body.reduced-motion * {
            animation-duration: 0.01s !important;
            transition-duration: 0.01s !important;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = cursorStyles;
    document.head.appendChild(styleSheet);
});

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Script error:', e.error);
});

// ===== VISIBILITY CHANGE HANDLING =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden && audioEnabled) {
        ambientSound.pause();
    } else if (!document.hidden && audioEnabled) {
        ambientSound.play().catch(e => console.log('Audio resume failed:', e));
    }
});