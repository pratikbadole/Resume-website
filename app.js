// IT Resume Website - Fixed Doodle Interactions and Enhanced Animations

class TechResumeWebsite {
    constructor() {
        this.intersectionObserver = null;
        this.popupTimers = new Map();
        this.isNavMenuOpen = false;
        this.activePopups = new Set();
        
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupDoodleInteractions();
        this.animateProgressBars();
        this.setupTechBackgrounds();
        this.setupMobileNavigation();
        this.initializeAnimations();
        
        // Fix LinkedIn link functionality
        this.fixLinkedInLink();
        
        // Ensure animated backgrounds start immediately
        this.startAnimatedBackgrounds();
    }

    // Fix LinkedIn link to ensure it works properly
    fixLinkedInLink() {
        const linkedInLink = document.querySelector('a[href*="linkedin.com"]');
        if (linkedInLink) {
            linkedInLink.addEventListener('click', (e) => {
                e.preventDefault();
                window.open('https://www.linkedin.com/in/pratikbadole13', '_blank', 'noopener,noreferrer');
            });
        }
    }

    // Setup Intersection Observer for scroll animations
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        this.intersectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Add animation classes based on data attribute
                    const animationType = element.dataset.animate;
                    if (animationType) {
                        element.classList.add('animated');
                        this.applyScrollAnimation(element, animationType);
                    }
                    
                    // Trigger progress bar animations
                    if (element.classList.contains('skill-card')) {
                        this.animateSkillProgress(element);
                    }
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        document.querySelectorAll('[data-animate]').forEach(el => {
            this.intersectionObserver.observe(el);
        });

        // Observe skill cards
        document.querySelectorAll('.skill-card').forEach(el => {
            this.intersectionObserver.observe(el);
        });

        // Observe project cards
        document.querySelectorAll('.project-card').forEach(el => {
            this.intersectionObserver.observe(el);
        });

        // Observe education items
        document.querySelectorAll('.education-item, .certification-item').forEach(el => {
            this.intersectionObserver.observe(el);
        });
    }

    applyScrollAnimation(element, animationType) {
        element.style.transition = 'all 0.8s ease-out';
        
        switch(animationType) {
            case 'slide-right':
                element.style.transform = 'translateX(0)';
                element.style.opacity = '1';
                break;
            case 'slide-left':
                element.style.transform = 'translateX(0)';
                element.style.opacity = '1';
                break;
            case 'fade-up':
                element.style.transform = 'translateY(0)';
                element.style.opacity = '1';
                break;
            case 'fade-left':
                element.style.transform = 'translateX(0)';
                element.style.opacity = '1';
                break;
            case 'fade-right':
                element.style.transform = 'translateX(0)';
                element.style.opacity = '1';
                break;
            case 'slide-up':
                element.style.transform = 'translateY(0)';
                element.style.opacity = '1';
                break;
        }
    }

    // Setup smooth navigation
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');
        
        // Smooth scroll for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed nav
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (this.isNavMenuOpen) {
                        this.toggleMobileNav();
                    }
                }
            });
        });

        // Update active navigation link on scroll
        window.addEventListener('scroll', this.debounce(() => {
            let currentSection = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.offsetHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        }, 100));
    }

    // Setup mobile navigation
    setupMobileNavigation() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                this.toggleMobileNav();
            });
        }
    }

    toggleMobileNav() {
        const navMenu = document.querySelector('.nav-menu');
        const navToggle = document.querySelector('.nav-toggle');
        
        this.isNavMenuOpen = !this.isNavMenuOpen;
        
        if (this.isNavMenuOpen) {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'rgba(10, 10, 10, 0.95)';
            navMenu.style.padding = '20px';
            navMenu.style.borderTop = '1px solid rgba(0, 212, 255, 0.3)';
            navToggle.classList.add('active');
        } else {
            navMenu.style.display = '';
            navMenu.style.flexDirection = '';
            navMenu.style.position = '';
            navMenu.style.top = '';
            navMenu.style.left = '';
            navMenu.style.right = '';
            navMenu.style.background = '';
            navMenu.style.padding = '';
            navMenu.style.borderTop = '';
            navToggle.classList.remove('active');
        }
    }

    // Setup scroll effects
    setupScrollEffects() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateScrollEffects();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    updateScrollEffects() {
        const scrolled = window.scrollY;
        
        // Parallax effect for background elements
        const parallaxElements = document.querySelectorAll('.floating-shapes, .grid-pattern, .circuit-lines');
        parallaxElements.forEach((element, index) => {
            const speed = 0.3 + (index * 0.1);
            const currentTransform = element.style.transform || '';
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });

        // Navigation background opacity
        const nav = document.querySelector('.nav-fixed');
        if (nav) {
            const opacity = Math.min(scrolled / 200, 0.95);
            nav.style.background = `rgba(10, 10, 10, ${opacity})`;
        }

        // Create particle burst on fast scroll
        this.handleScrollParticles(scrolled);
    }

    // Enhanced doodle interactions with better popup handling
    setupDoodleInteractions() {
        const doodleItems = document.querySelectorAll('.doodle-item');
        
        doodleItems.forEach((item, index) => {
            const popup = item.querySelector('.doodle-popup');
            const techType = item.dataset.tech;
            
            if (!popup) {
                console.warn(`No popup found for doodle item: ${techType}`);
                return;
            }

            // Ensure popup is initially hidden
            popup.classList.add('hidden');
            popup.classList.remove('visible');

            // Hover interactions
            item.addEventListener('mouseenter', () => {
                this.handleDoodleHover(item, techType, true);
            });

            item.addEventListener('mouseleave', () => {
                this.handleDoodleHover(item, techType, false);
            });

            // Click interactions - immediate response
            item.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleDoodlePopup(item, techType);
            });

            // Popup close button
            const closeBtn = popup.querySelector('.popup-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.hideDoodlePopup(item, techType);
                });
            }

            // Keep popup open when hovering over it
            popup.addEventListener('mouseenter', () => {
                if (this.popupTimers.has(techType)) {
                    clearTimeout(this.popupTimers.get(techType));
                    this.popupTimers.delete(techType);
                }
            });

            popup.addEventListener('mouseleave', () => {
                if (this.activePopups.has(techType)) {
                    this.hideDoodlePopup(item, techType);
                }
            });
        });

        // Close popups when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.doodle-item')) {
                this.closeAllPopups();
            }
        });
    }

    handleDoodleHover(item, techType, isEntering) {
        if (isEntering) {
            // Add visual hover effects
            this.addDoodleGlow(item, techType);
            
            // Clear any existing timer
            if (this.popupTimers.has(techType)) {
                clearTimeout(this.popupTimers.get(techType));
            }

            // Set timer to show popup after hover delay
            const timer = setTimeout(() => {
                if (!this.activePopups.has(techType)) {
                    this.showDoodlePopup(item, techType);
                }
            }, 300);

            this.popupTimers.set(techType, timer);
        } else {
            // Remove visual hover effects
            this.removeDoodleGlow(item);
            
            // Clear timer if leaving before popup shows
            if (this.popupTimers.has(techType)) {
                clearTimeout(this.popupTimers.get(techType));
                this.popupTimers.delete(techType);
            }

            // Hide popup with delay to allow moving to popup
            const hideTimer = setTimeout(() => {
                if (this.activePopups.has(techType) && 
                    !item.matches(':hover') && 
                    !item.querySelector('.doodle-popup:hover')) {
                    this.hideDoodlePopup(item, techType);
                }
            }, 200);
        }
    }

    toggleDoodlePopup(item, techType) {
        if (this.activePopups.has(techType)) {
            this.hideDoodlePopup(item, techType);
        } else {
            // Close any other open popups first
            this.closeAllPopups();
            this.showDoodlePopup(item, techType);
        }
    }

    showDoodlePopup(item, techType) {
        const popup = item.querySelector('.doodle-popup');
        if (popup && !this.activePopups.has(techType)) {
            popup.classList.remove('hidden');
            popup.classList.add('visible');
            this.activePopups.add(techType);
            
            // Add entrance animation
            popup.style.animation = 'popupEnter 0.4s ease-out forwards';
            
            console.log(`Showing popup for ${techType}`);
        }
    }

    hideDoodlePopup(item, techType) {
        const popup = item.querySelector('.doodle-popup');
        if (popup && this.activePopups.has(techType)) {
            popup.style.animation = 'popupExit 0.3s ease-in forwards';
            
            setTimeout(() => {
                popup.classList.remove('visible');
                popup.classList.add('hidden');
                popup.style.animation = '';
                this.activePopups.delete(techType);
            }, 300);
            
            console.log(`Hiding popup for ${techType}`);
        }
    }

    closeAllPopups() {
        this.activePopups.forEach(techType => {
            const item = document.querySelector(`[data-tech="${techType}"]`);
            if (item) {
                this.hideDoodlePopup(item, techType);
            }
        });
    }

    addDoodleGlow(item, techType) {
        const doodle = item.querySelector('.tech-doodle');
        if (doodle) {
            const glowColors = {
                'desktop': 'drop-shadow(0 0 25px rgba(0, 212, 255, 0.8))',
                'server': 'drop-shadow(0 0 25px rgba(139, 92, 246, 0.8))',
                'router': 'drop-shadow(0 0 25px rgba(0, 255, 136, 0.8))',
                'database': 'drop-shadow(0 0 25px rgba(99, 102, 241, 0.8))'
            };
            
            doodle.style.filter = glowColors[techType] || glowColors['desktop'];
        }
    }

    removeDoodleGlow(item) {
        const doodle = item.querySelector('.tech-doodle');
        if (doodle) {
            doodle.style.filter = 'drop-shadow(0 0 10px rgba(0, 212, 255, 0.3))';
        }
    }

    animateSkillProgress(skillCard) {
        const progressBar = skillCard.querySelector('.progress-bar');
        if (progressBar && !progressBar.classList.contains('animated')) {
            const targetWidth = progressBar.dataset.width;
            
            setTimeout(() => {
                progressBar.style.width = targetWidth + '%';
                progressBar.classList.add('animated');
            }, 200);
        }
    }

    animateProgressBars() {
        const skillCards = document.querySelectorAll('.skill-card');
        skillCards.forEach(card => {
            this.intersectionObserver.observe(card);
        });
    }

    // Enhanced animated tech backgrounds
    setupTechBackgrounds() {
        this.createEnhancedFloatingShapes();
        this.createEnhancedParticleField();
        this.setupEnhancedGridAnimation();
        this.setupEnhancedCircuitAnimation();
    }

    startAnimatedBackgrounds() {
        // Ensure all background animations start immediately
        const backgrounds = ['.floating-shapes', '.grid-pattern', '.circuit-lines', '.particle-field'];
        
        backgrounds.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.opacity = '1';
                element.style.visibility = 'visible';
                element.style.display = 'block';
            }
        });

        // Force animations to start
        this.forceAnimationStart();
    }

    forceAnimationStart() {
        // Create additional visible floating elements
        const container = document.querySelector('.floating-shapes');
        if (container) {
            // Add more visible floating shapes
            for (let i = 0; i < 8; i++) {
                const shape = document.createElement('div');
                shape.className = `shape dynamic-${i}`;
                
                const shapeTypes = ['circle', 'square', 'triangle', 'hexagon', 'diamond'];
                const randomType = shapeTypes[i % shapeTypes.length];
                
                const size = 30 + Math.random() * 50;
                shape.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    opacity: 0.7;
                    z-index: 1;
                    pointer-events: none;
                `;

                switch(randomType) {
                    case 'circle':
                        shape.style.background = 'linear-gradient(135deg, #00D4FF, #6366F1)';
                        shape.style.borderRadius = '50%';
                        shape.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.6)';
                        break;
                    case 'square':
                        shape.style.background = 'linear-gradient(135deg, #00FFFF, #00FF88)';
                        shape.style.transform = 'rotate(45deg)';
                        shape.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.6)';
                        break;
                    case 'triangle':
                        shape.style.width = '0';
                        shape.style.height = '0';
                        shape.style.borderLeft = `${size/2}px solid transparent`;
                        shape.style.borderRight = `${size/2}px solid transparent`;
                        shape.style.borderBottom = `${size}px solid #00FF88`;
                        shape.style.filter = 'drop-shadow(0 0 15px rgba(0, 255, 136, 0.6))';
                        break;
                    case 'hexagon':
                        shape.style.background = '#8B5CF6';
                        shape.style.clipPath = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';
                        shape.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.6)';
                        break;
                    case 'diamond':
                        shape.style.background = 'linear-gradient(135deg, #FF6B35, #8B5CF6)';
                        shape.style.transform = 'rotate(45deg)';
                        shape.style.boxShadow = '0 0 20px rgba(255, 107, 53, 0.6)';
                        break;
                }

                // Animation
                const duration = 15 + Math.random() * 15;
                const delay = Math.random() * 5;
                shape.style.animation = `float ${duration}s infinite ease-in-out ${delay}s`;

                container.appendChild(shape);
            }
        }

        // Enhance existing particle field
        this.createVisibleParticles();
    }

    createEnhancedFloatingShapes() {
        // This is now handled in forceAnimationStart
    }

    createEnhancedParticleField() {
        this.lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', this.debounce(() => {
            const currentScrollY = window.scrollY;
            const scrollDelta = Math.abs(currentScrollY - this.lastScrollY);
            
            if (scrollDelta > 30) {
                this.createParticleBurst();
            }
            
            this.lastScrollY = currentScrollY;
        }, 50));
    }

    createVisibleParticles() {
        const particleField = document.querySelector('.particle-field');
        if (particleField) {
            // Create continuous particle stream
            setInterval(() => {
                this.createFloatingParticle();
            }, 500);
        }
    }

    createFloatingParticle() {
        const container = document.querySelector('.tech-background');
        if (!container) return;

        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: linear-gradient(45deg, #00D4FF, #00FFFF);
            border-radius: 50%;
            top: 100vh;
            left: ${Math.random() * 100}%;
            pointer-events: none;
            opacity: 0.8;
            box-shadow: 0 0 10px rgba(0, 212, 255, 0.6);
            animation: floatUp 8s linear forwards;
        `;

        container.appendChild(particle);

        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000);
    }

    handleScrollParticles(scrolled) {
        // Create particles based on scroll speed
        if (!this.lastScrollForParticles) {
            this.lastScrollForParticles = scrolled;
            return;
        }

        const scrollDelta = Math.abs(scrolled - this.lastScrollForParticles);
        if (scrollDelta > 50) {
            this.createParticleBurst();
            this.lastScrollForParticles = scrolled;
        }
    }

    createParticleBurst() {
        const container = document.querySelector('.tech-background');
        if (!container) return;
        
        const colors = ['#00D4FF', '#00FFFF', '#00FF88', '#6366F1', '#8B5CF6'];
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            const color = colors[i % colors.length];
            const size = 3 + Math.random() * 5;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                pointer-events: none;
                box-shadow: 0 0 10px ${color};
                animation: particleBurst 1.5s ease-out forwards;
                z-index: 1;
            `;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1500);
        }
    }

    setupEnhancedGridAnimation() {
        const gridPattern = document.querySelector('.grid-pattern');
        if (gridPattern) {
            let hue = 0;
            
            const animateGrid = () => {
                hue = (hue + 0.5) % 360;
                const color1 = `hsla(${hue}, 80%, 60%, 0.15)`;
                const color2 = `hsla(${(hue + 60) % 360}, 80%, 60%, 0.1)`;
                
                gridPattern.style.backgroundImage = `
                    linear-gradient(${color1} 1px, transparent 1px),
                    linear-gradient(90deg, ${color2} 1px, transparent 1px)
                `;
                
                requestAnimationFrame(animateGrid);
            };
            
            animateGrid();
        }
    }

    setupEnhancedCircuitAnimation() {
        const circuitLines = document.querySelector('.circuit-lines');
        if (circuitLines) {
            let time = 0;
            
            const animateCircuits = () => {
                time += 0.02;
                const opacity = 0.3 + Math.sin(time) * 0.2;
                circuitLines.style.opacity = opacity;
                
                requestAnimationFrame(animateCircuits);
            };
            
            animateCircuits();
        }
    }

    initializeAnimations() {
        // Add enhanced CSS animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes popupEnter {
                0% { 
                    opacity: 0; 
                    transform: scale(0.8) translateY(30px); 
                }
                100% { 
                    opacity: 1; 
                    transform: scale(1) translateY(0); 
                }
            }
            
            @keyframes popupExit {
                0% { 
                    opacity: 1; 
                    transform: scale(1) translateY(0); 
                }
                100% { 
                    opacity: 0; 
                    transform: scale(0.8) translateY(30px); 
                }
            }
            
            @keyframes particleBurst {
                0% { 
                    opacity: 1; 
                    transform: scale(1) translate(0, 0); 
                }
                100% { 
                    opacity: 0; 
                    transform: scale(3) translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px); 
                }
            }
            
            @keyframes floatUp {
                0% { 
                    transform: translateY(0) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% { 
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
            
            .nav-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .nav-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .nav-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        `;
        document.head.appendChild(style);
    }

    // Utility function for debouncing
    debounce(func, wait) {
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
}

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.classList.add('loading');
    
    // Initialize the main website class
    const website = new TechResumeWebsite();
    
    // Remove loading class after everything is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.classList.remove('loading');
            document.body.classList.add('loaded');
        }, 500);
    });

    // Add enhanced tech cursor effects
    const createTechCursor = () => {
        const cursor = document.createElement('div');
        cursor.classList.add('tech-cursor');
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid var(--electric-blue);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
            mix-blend-mode: difference;
            box-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
        `;
        document.body.appendChild(cursor);
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
        });
        
        // Change cursor on interactive elements
        document.addEventListener('mouseenter', (e) => {
            if (e.target.matches('.doodle-item, .btn, .contact-link, .nav-link')) {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.background = 'rgba(0, 212, 255, 0.3)';
                cursor.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.8)';
            }
        }, true);
        
        document.addEventListener('mouseleave', (e) => {
            if (e.target.matches('.doodle-item, .btn, .contact-link, .nav-link')) {
                cursor.style.transform = 'scale(1)';
                cursor.style.background = 'transparent';
                cursor.style.boxShadow = '0 0 10px rgba(0, 212, 255, 0.5)';
            }
        }, true);
    };

    // Initialize tech cursor (only on desktop)
    if (window.innerWidth > 768) {
        createTechCursor();
    }

    // Add click ripple effects
    document.addEventListener('click', (e) => {
        if (e.target.matches('.btn, .contact-link, .nav-link, .doodle-item')) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(0, 212, 255, 0.6);
                transform: scale(0);
                animation: rippleEffect 0.6s linear;
                pointer-events: none;
            `;
            
            const rect = e.target.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
            
            e.target.style.position = 'relative';
            e.target.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.remove();
                }
            }, 600);
        }
    });

    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close any open popups
            document.querySelectorAll('.doodle-popup.visible').forEach(popup => {
                popup.classList.remove('visible');
                popup.classList.add('hidden');
            });
        }
        
        // Arrow key navigation for doodles
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const doodles = document.querySelectorAll('.doodle-item');
            const focusedElement = document.activeElement;
            const currentIndex = Array.from(doodles).indexOf(focusedElement);
            
            if (currentIndex !== -1) {
                e.preventDefault();
                let nextIndex;
                
                if (e.key === 'ArrowRight') {
                    nextIndex = (currentIndex + 1) % doodles.length;
                } else {
                    nextIndex = (currentIndex - 1 + doodles.length) % doodles.length;
                }
                
                doodles[nextIndex].focus();
            }
        }
    });

    // Make doodle items focusable for keyboard navigation
    document.querySelectorAll('.doodle-item').forEach((item, index) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `View ${item.querySelector('h3').textContent} experience details`);
        
        // Add keyboard interaction
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
    });

    // Performance optimization for animations
    const optimizeAnimations = () => {
        // Pause animations when tab is not visible
        document.addEventListener('visibilitychange', () => {
            const animatedElements = document.querySelectorAll('.floating-shapes, .grid-pattern, .circuit-lines');
            
            if (document.hidden) {
                animatedElements.forEach(el => {
                    el.style.animationPlayState = 'paused';
                });
            } else {
                animatedElements.forEach(el => {
                    el.style.animationPlayState = 'running';
                });
            }
        });
    };

    optimizeAnimations();
});

// Service Worker for better performance (if needed)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        console.log('Tech Resume Website loaded successfully with enhanced animations!');
    });
}