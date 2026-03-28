// ========================================
// APEX AVIATION - Cinematic JavaScript
// Epic Animations & Interactions
// ========================================

// Global Variables
let bgVideo;
let isVideoMuted = true;

// ========================================
// PRELOADER
// ========================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('progressBar');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 50 + 20; // Faster progress
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('hidden');
                initAnimations();
                initVideoBackground();
            }, 200); // Reduced delay
        }
        progressBar.style.width = progress + '%';
    }, 150); // Faster updates
});

// ========================================
// VIDEO BACKGROUND WITH SOUND CONTROL
// ========================================
function initVideoBackground() {
    bgVideo = document.getElementById('bgVideo');
    const soundToggle = document.getElementById('soundToggle');
    const soundOnIcon = document.querySelector('.sound-on');
    const soundOffIcon = document.querySelector('.sound-off');
    
    if (!bgVideo || !soundToggle) return;
    
    // Set initial muted state with strike-through
    soundToggle.classList.add('muted');
    
    // Video optimization for mobile/slow connections
    if (window.innerWidth < 768) {
        // Reduce video quality on mobile
        bgVideo.setAttribute('preload', 'metadata');
    }
    
    // Ensure video plays with error handling
    bgVideo.play().catch(err => {
        console.log('Video autoplay prevented:', err);
        // Fallback: try playing on user interaction
        document.addEventListener('click', function playOnInteraction() {
            bgVideo.play().then(() => {
                document.removeEventListener('click', playOnInteraction);
            });
        }, { once: true });
    });
    
    // Pause video when not in viewport (performance optimization)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                bgVideo.play().catch(err => console.log('Play error:', err));
            } else {
                bgVideo.pause();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(bgVideo);
    
    // Sound toggle functionality
    soundToggle.addEventListener('click', () => {
        isVideoMuted = !isVideoMuted;
        bgVideo.muted = isVideoMuted;
        
        if (isVideoMuted) {
            soundToggle.classList.add('muted');
            soundOnIcon.style.display = 'none';
            soundOffIcon.style.display = 'block';
        } else {
            soundToggle.classList.remove('muted');
            soundOnIcon.style.display = 'block';
            soundOffIcon.style.display = 'none';
        }
    });
    
    console.log('🎥 Video background initialized with optimizations');
}

// ========================================
// CUSTOM CURSOR (Desktop Only)
// ========================================
const cursor = document.querySelector('.cursor-follower');
const cursorDot = document.querySelector('.cursor-dot');

// Only enable custom cursor on non-touch devices
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursorDot, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
        
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3
        });
    });

    // Cursor hover effects
    document.querySelectorAll('a, button, .dest-card, .fleet-item').forEach(element => {
        element.addEventListener('mouseenter', () => {
            gsap.to(cursor, {
                scale: 1.5,
                duration: 0.3
            });
        });
        
        element.addEventListener('mouseleave', () => {
            gsap.to(cursor, {
                scale: 1,
                duration: 0.3
            });
        });
    });
}

// ========================================
// NAVIGATION
// ========================================
const nav = document.querySelector('.main-nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Logo click - scroll to top
const navLogo = document.querySelector('.nav-logo');
if (navLogo) {
    navLogo.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    navLogo.style.cursor = 'pointer';
}

// Smooth scroll for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// ACTIVE NAVIGATION INDICATOR
// ========================================
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollPosition = window.pageYOffset + 150; // Offset for header
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = sectionId;
        }
    });
    
    // Special case for hero section (top of page)
    if (window.pageYOffset < 200) {
        current = '';
    }
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Update on scroll
window.addEventListener('scroll', updateActiveNav);

// Update on page load
window.addEventListener('load', updateActiveNav);

// Also update when clicking nav links (with delay for smooth scroll)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        setTimeout(updateActiveNav, 500);
    });
});

// Contact button
document.getElementById('btnContact').addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
});

// ========================================
// HERO BUTTONS
// ========================================
// Book Your Flight button (Primary)
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Explore Fleet button (Secondary)
document.querySelectorAll('.btn-secondary').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('fleet').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// ========================================
// BACKGROUND CANVAS ANIMATION
// ========================================
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 50; // Reduced for better performance

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
    
    draw() {
        ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Initialize particles
for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                ctx.strokeStyle = `rgba(212, 175, 55, ${0.1 * (1 - distance / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    
    // Update and draw particles
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    requestAnimationFrame(animateParticles);
}

animateParticles();

// Resize canvas
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ========================================
// GSAP ANIMATIONS
// ========================================
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Stats counter animation
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        gsap.to(stat, {
            innerHTML: target,
            duration: 2,
            delay: 1,
            snap: { innerHTML: 1 },
            onUpdate: function() {
                stat.innerHTML = Math.floor(this.targets()[0].innerHTML).toLocaleString();
            }
        });
    });
    
    // Section animations
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            y: 100,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });
    
    // About section animations
    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 60%',
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.about-visual', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 60%',
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.utils.toArray('.feature-item').forEach((feature, index) => {
        gsap.from(feature, {
            scrollTrigger: {
                trigger: feature,
                start: 'top 85%',
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.2,
            ease: 'power3.out'
        });
    });
    
    // Experience cards animation
    gsap.utils.toArray('.experience-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            y: 100,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });
    
    // Destination cards animation
    gsap.utils.toArray('.dest-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            scale: 0.8,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'back.out(1.7)'
        });
    });
    
    // Contact form animation
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 60%',
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 60%',
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    // Parallax effects
    gsap.utils.toArray('.visual-card').forEach(card => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            y: -100,
            ease: 'none'
        });
    });
}

// ========================================
// FLEET SLIDER
// ========================================
let currentSlide = 0;
const fleetTrack = document.querySelector('.fleet-track');
const fleetItems = document.querySelectorAll('.fleet-item');
const totalSlides = fleetItems.length;

// Create dots
const dotsContainer = document.querySelector('.fleet-dots');
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('fleet-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
}

// Add dot styles
const style = document.createElement('style');
style.textContent = `
    .fleet-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: transparent;
        border: 2px solid var(--gold);
        cursor: pointer;
        transition: all 0.3s;
    }
    .fleet-dot.active {
        background: var(--gold);
        transform: scale(1.2);
    }
    .fleet-dot:hover {
        transform: scale(1.1);
    }
`;
document.head.appendChild(style);

function updateSlider() {
    fleetTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    document.querySelectorAll('.fleet-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
}

document.querySelector('.fleet-next').addEventListener('click', nextSlide);
document.querySelector('.fleet-prev').addEventListener('click', prevSlide);

// Auto-advance slider
setInterval(nextSlide, 8000);


// ========================================
// FORM HANDLING
// ========================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        departure: document.getElementById('departure').value,
        destination: document.getElementById('destination').value,
        message: document.getElementById('message').value
    };
    
    // Animate submit button
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    gsap.to(submitBtn, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    
    submitBtn.innerHTML = '<span>SENDING...</span>';
    
    // Simulate API call
    setTimeout(() => {
        submitBtn.innerHTML = '<span>MESSAGE SENT ✓</span>';
        submitBtn.style.background = '#4CAF50';
        
        // Reset form
        setTimeout(() => {
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
        }, 3000);
        
        // Show success message
        showNotification('Thank you! We will contact you shortly.');
    }, 1500);
});

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 60px;
        background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
        color: var(--navy);
        padding: 20px 30px;
        border-radius: 10px;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(212, 175, 55, 0.4);
        opacity: 0;
        transform: translateX(100px);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    gsap.to(notification, {
        opacity: 1,
        x: 0,
        duration: 0.5,
        ease: 'power3.out'
    });
    
    setTimeout(() => {
        gsap.to(notification, {
            opacity: 0,
            x: 100,
            duration: 0.5,
            ease: 'power3.in',
            onComplete: () => notification.remove()
        });
    }, 4000);
}

// ========================================
// INTERACTIVE ELEMENTS
// ========================================

// Hero CTA buttons
document.querySelectorAll('.hero-cta button').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Destination cards hover effect
document.querySelectorAll('.dest-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        gsap.to(this.querySelector('.dest-info h3'), {
            y: -10,
            duration: 0.3,
            ease: 'power2.out'
        });
        
        gsap.to(this.querySelector('.dest-country'), {
            y: -10,
            duration: 0.3,
            delay: 0.1,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', function() {
        gsap.to(this.querySelector('.dest-info h3'), {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
        
        gsap.to(this.querySelector('.dest-country'), {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Fleet Book Now buttons
document.querySelectorAll('.btn-fleet').forEach(btn => {
    btn.addEventListener('click', function() {
        const fleetName = this.closest('.fleet-item').querySelector('.name-model').textContent;
        showNotification(`Booking ${fleetName}...`);
        // Scroll to contact form
        setTimeout(() => {
            document.getElementById('contact').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 500);
    });
});

// ========================================
// SCROLL PROGRESS INDICATOR
// ========================================
const progressIndicator = document.createElement('div');
progressIndicator.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 100%);
    z-index: 10000;
    transition: width 0.1s ease-out;
`;
document.body.appendChild(progressIndicator);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressIndicator.style.width = scrolled + '%';
});

// ========================================
// MAGNETIC BUTTONS
// ========================================
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-contact, .btn-fleet').forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(this, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    btn.addEventListener('mouseleave', function() {
        gsap.to(this, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)'
        });
    });
});

// ========================================
// PARALLAX MOUSE MOVEMENT
// ========================================
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    
    gsap.to('.hero-content', {
        x: moveX,
        y: moveY,
        duration: 1,
        ease: 'power2.out'
    });
});

// ========================================
// IMAGE LOADING EFFECT
// ========================================
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            gsap.to(entry.target, {
                opacity: 1,
                duration: 1,
                ease: 'power2.out'
            });
            imageObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.image-placeholder, .dest-image').forEach(img => {
    imageObserver.observe(img);
});

// ========================================
// MOBILE MENU
// ========================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
    let isMenuOpen = false;
    
    menuToggle.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            navMenu.style.display = 'flex';
            navMenu.style.position = 'fixed';
            navMenu.style.top = '80px';
            navMenu.style.left = '0';
            navMenu.style.width = '100%';
            navMenu.style.background = 'rgba(10, 17, 40, 0.98)';
            navMenu.style.flexDirection = 'column';
            navMenu.style.padding = '30px 20px';
            navMenu.style.gap = '20px';
            navMenu.style.zIndex = '9999';
            navMenu.style.backdropFilter = 'blur(20px)';
            navMenu.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
            menuToggle.style.transform = 'rotate(90deg)';
        } else {
            navMenu.style.display = 'none';
            menuToggle.style.transform = 'rotate(0deg)';
        }
    });
    
    // Close menu when clicking a nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) {
                navMenu.style.display = 'none';
                menuToggle.style.transform = 'rotate(0deg)';
                isMenuOpen = false;
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (isMenuOpen && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.style.display = 'none';
            menuToggle.style.transform = 'rotate(0deg)';
            isMenuOpen = false;
        }
    });
}

// ========================================
// EASTER EGG - Konami Code
// ========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        showNotification('🚀 APEX MODE ACTIVATED! You are a true aviation enthusiast!');
        document.body.style.animation = 'rainbow 2s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }
});

// Add rainbow animation
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Lazy loading for heavy content
const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            lazyObserver.unobserve(entry.target);
        }
    });
});

// ========================================
// CONSOLE MESSAGE
// ========================================
console.log('%c✈️ APEX AVIATION', 'font-size: 40px; font-weight: bold; background: linear-gradient(135deg, #D4AF37, #F4E5B8); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
console.log('%cWelcome to the pinnacle of luxury aviation.', 'font-size: 16px; color: #D4AF37;');
console.log('%cDeveloped with excellence and precision.', 'font-size: 14px; color: #A8A8A8;');

// ========================================
// READY STATE
// ========================================
console.log('🎬 APEX Aviation: All systems operational. Ready for takeoff.');


