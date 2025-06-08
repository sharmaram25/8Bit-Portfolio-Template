// 8-Bit Portfolio - Enhanced Interactive Experience
class PortfolioEngine {
    constructor() {
        this.particles = [];
        this.cursorTrail = [];
        this.konamiCode = [];
        this.konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
        
        this.init();
        this.setupEventListeners();
        this.initializeAnimations();
        this.createFloatingElements();
        this.initParticleSystem();
        this.setupCursorTrail();
        this.initLoadingScreen();
    }

    init() {
        // Initialize scroll observer for animations
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger skill bar animations
                    if (entry.target.classList.contains('skills-grid')) {
                        this.animateSkillBars();
                    }
                    
                    // Trigger counter animations
                    if (entry.target.querySelector('.stat-value')) {
                        this.animateCounters(entry.target);
                    }
                }
            });
        }, this.observerOptions);

        // Observe all fade-in elements
        document.querySelectorAll('.fade-in').forEach(el => {
            this.observer.observe(el);
        });
    }

    setupEventListeners() {
        // Smooth scrolling for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Enhanced form handling
        const form = document.querySelector('.contact-form');
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Parallax scrolling effect
        window.addEventListener('scroll', () => this.handleScroll());

        // Keyboard interactions (including Konami code)
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Window resize handler
        window.addEventListener('resize', () => this.handleResize());
    }

    // Loading Screen Management
    initLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (!loadingScreen) return;
        
        const progressBar = document.querySelector('.loading-progress');
        
        // Simulate loading progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                // Hide loading screen after completion
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                    document.body.style.overflow = 'auto';
                    this.startIntroAnimations();
                }, 500);
            }
            if (progressBar) {
                progressBar.style.width = progress + '%';
            }
        }, 150);
        
        // Ensure body doesn't scroll during loading
        document.body.style.overflow = 'hidden';
    }

    // Start intro animations after loading
    startIntroAnimations() {
        // Trigger typing animation
        const typingText = document.querySelector('.typing-text');
        if (typingText) {
            typingText.style.animation = 'typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite';
        }
        
        // Start particle system
        this.startParticleAnimation();
        
        // Animate stats counters
        setTimeout(() => {
            this.animateCounters(document.querySelector('.header'));
        }, 1000);
    }

    // Enhanced Particle System
    initParticleSystem() {
        this.particleCanvas = document.getElementById('particle-canvas');
        if (!this.particleCanvas) return;
        
        this.createParticles();
    }

    createParticles() {
        const colors = ['#00ff41', '#00d4ff', '#ff0080', '#ffb000', '#8a2be2'];
        
        for (let i = 0; i < 30; i++) {
            const particle = {
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 1.5,
                vy: (Math.random() - 0.5) * 1.5,
                size: Math.random() * 4 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                opacity: Math.random() * 0.5 + 0.2,
                element: this.createParticleElement()
            };
            
            this.particles.push(particle);
            this.particleCanvas.appendChild(particle.element);
        }
    }

    createParticleElement() {
        const element = document.createElement('div');
        element.style.position = 'absolute';
        element.style.borderRadius = '50%';
        element.style.pointerEvents = 'none';
        return element;
    }

    startParticleAnimation() {
        const animate = () => {
            this.particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around screen
                if (particle.x < 0) particle.x = window.innerWidth;
                if (particle.x > window.innerWidth) particle.x = 0;
                if (particle.y < 0) particle.y = window.innerHeight;
                if (particle.y > window.innerHeight) particle.y = 0;
                
                // Update element
                particle.element.style.left = particle.x + 'px';
                particle.element.style.top = particle.y + 'px';
                particle.element.style.width = particle.size + 'px';
                particle.element.style.height = particle.size + 'px';
                particle.element.style.backgroundColor = particle.color;
                particle.element.style.opacity = particle.opacity;
                particle.element.style.boxShadow = `0 0 ${particle.size * 2}px ${particle.color}`;
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    // Cursor Trail Effect
    setupCursorTrail() {
        this.cursorTrail = [];
        this.trailContainer = document.getElementById('cursor-trail');
        if (!this.trailContainer) return;
        
        document.addEventListener('mousemove', (e) => {
            this.addCursorParticle(e.clientX, e.clientY);
        });
    }

    addCursorParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        this.trailContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 800);
        
        // Limit number of particles
        if (this.trailContainer.children.length > 15) {
            this.trailContainer.removeChild(this.trailContainer.firstChild);
        }
    }

    // Enhanced Counter Animation
    animateCounters(container) {
        const counters = container.querySelectorAll('.stat-value[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current >= target) {
                    current = target;
                    counter.textContent = this.formatNumber(current);
                    
                    // Add completion effect
                    counter.style.textShadow = '0 0 20px var(--glow-green)';
                    setTimeout(() => {
                        counter.style.textShadow = '0 0 10px var(--glow-green)';
                    }, 500);
                    
                    return;
                }
                
                counter.textContent = this.formatNumber(Math.floor(current));
                requestAnimationFrame(updateCounter);
            };
            
            updateCounter();
        });
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    initializeAnimations() {
        // Add staggered animation delays to grid items
        this.staggerAnimations('.skill-card', 100);
        this.staggerAnimations('.project-card', 150);
        this.staggerAnimations('.nav-button', 80);
    }

    staggerAnimations(selector, delay) {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.style.animationDelay = `${index * delay}ms`;
        });
    }

    createFloatingElements() {
        const container = document.querySelector('.floating-elements');
        if (!container) return;

        const colors = ['--primary-neon', '--secondary-cyan', '--accent-magenta', '--warning-amber'];

        // Create initial floating elements
        for (let i = 0; i < 8; i++) {
            this.addFloatingPixel(container, colors);
        }

        // Continuously add new elements
        setInterval(() => {
            if (container.children.length < 12) {
                this.addFloatingPixel(container, colors);
            }
        }, 4000);
    }

    addFloatingPixel(container, colors) {
        const element = document.createElement('div');
        element.className = 'floating-pixel';
        element.style.left = Math.random() * 100 + '%';
        element.style.animationDuration = (Math.random() * 8 + 8) + 's';
        element.style.animationDelay = '-' + Math.random() * 4 + 's';

        // Set custom color
        const colorVar = colors[Math.floor(Math.random() * colors.length)];
        const color = getComputedStyle(document.documentElement).getPropertyValue(colorVar);
        element.style.background = color;

        container.appendChild(element);

        // Remove element after animation
        setTimeout(() => {
            if (element.parentNode) {
                element.remove();
            }
        }, 16000);
    }

    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.animation = 'fillBar 2.5s ease-out forwards';
            }, index * 150);
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const button = e.target.querySelector('.submit-button');
        const originalText = button.textContent;
        
        // Loading state
        button.textContent = 'SENDING...';
        button.style.background = 'linear-gradient(145deg, var(--warning-amber), #ff9500)';
        button.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            button.textContent = 'MESSAGE_SENT!';
            button.style.background = 'linear-gradient(145deg, var(--primary-neon), #00cc33)';
            
            // Success animation
            this.createSuccessParticles(button);
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = 'linear-gradient(145deg, var(--accent-magenta), #cc0066)';
                button.disabled = false;
                e.target.reset();
            }, 2500);
        }, 2000);
    }

    createSuccessParticles(element) {
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: var(--primary-neon);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
            `;
            
            document.body.appendChild(particle);
            
            // Animate particle
            const angle = (i / 6) * Math.PI * 2;
            const velocity = 3;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            this.animateParticle(particle, vx, vy);
        }
    }

    animateParticle(particle, vx, vy) {
        let x = 0;
        let y = 0;
        let opacity = 1;
        
        const animate = () => {
            x += vx;
            y += vy;
            opacity -= 0.02;
            
            particle.style.transform = `translate(${x}px, ${y}px)`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }

    handleScroll() {
        const scrolled = window.pageYOffset;
        
        // Header shrinking effect
        const header = document.querySelector('.header');
        if (header && scrolled > 100) {
            header.style.transform = 'perspective(800px) rotateX(3deg) scale(0.98)';
        } else if (header) {
            header.style.transform = 'perspective(800px) rotateX(3deg) scale(1)';
        }
    }

    handleKeyboard(e) {
        // Konami Code Easter Egg
        this.konamiCode.push(e.code);
        
        if (this.konamiCode.length > this.konamiSequence.length) {
            this.konamiCode.shift();
        }
        
        if (this.konamiCode.join(',') === this.konamiSequence.join(',')) {
            this.activateEasterEgg();
            this.konamiCode = [];
        }

        // Keyboard navigation
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    }

    activateEasterEgg() {
        // Rainbow mode activation
        document.body.style.animation = 'rainbowShift 2s ease-in-out infinite';
        
        // Add rainbow filter CSS
        if (!document.getElementById('rainbow-style')) {
            const style = document.createElement('style');
            style.id = 'rainbow-style';
            style.textContent = `
                @keyframes rainbowShift {
                    0% { filter: hue-rotate(0deg); }
                    25% { filter: hue-rotate(90deg); }
                    50% { filter: hue-rotate(180deg); }
                    75% { filter: hue-rotate(270deg); }
                    100% { filter: hue-rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }

        // Show easter egg message
        this.showNotification('🎮 RAINBOW MODE ACTIVATED! Konami Code detected!', 4000);
        
        // Deactivate after 8 seconds
        setTimeout(() => {
            document.body.style.animation = '';
        }, 8000);
    }

    handleResize() {
        // Recalculate particle positions
        if (this.particles.length > 0) {
            this.particles.forEach(particle => {
                if (particle.x > window.innerWidth) particle.x = window.innerWidth - 50;
                if (particle.y > window.innerHeight) particle.y = window.innerHeight - 50;
            });
        }
    }

    showNotification(message, duration = 3000) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(145deg, var(--primary-neon), #00cc33);
            color: var(--ink-black);
            padding: 15px 25px;
            border: 3px solid var(--ink-black);
            font-family: 'Press Start 2P', cursive;
            font-size: 0.8rem;
            z-index: 10000;
            border-radius: 8px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
            animation: slideInRight 0.5s ease-out;
        `;

        // Add CSS for notification animations if not exists
        if (!document.getElementById('notification-style')) {
            const style = document.createElement('style');
            style.id = 'notification-style';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    to { transform: translateX(100%); opacity: 0; }
                }
                .keyboard-navigation *:focus {
                    outline: 3px solid var(--primary-neon) !important;
                    outline-offset: 2px !important;
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-in forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 500);
        }, duration);
    }
}

// Initialize the portfolio engine when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const portfolio = new PortfolioEngine();
    
    // Add global styles for enhanced effects
    const globalStyles = document.createElement('style');
    globalStyles.textContent = `
        @keyframes fadeOut {
            to { opacity: 0; transform: scale(0); }
        }
        
        .pulse-animation {
            animation: pulse 1s ease-in-out infinite !important;
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
    `;
    document.head.appendChild(globalStyles);
    
    console.log('🎮 8-Bit Portfolio Engine Initialized! Try the Konami Code: ↑↑↓↓←→←→BA');
});
