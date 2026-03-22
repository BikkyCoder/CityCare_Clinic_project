// ============================================
// PAGE LOADER
// ============================================

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hide');
    }, 2000);
});

// ============================================
// PARTICLE BACKGROUND
// ============================================

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ============================================
// NAVIGATION & SMOOTH SCROLLING
// ============================================

const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // If it's an anchor link (starts with #), prevent default and scroll
        if (href.startsWith('#')) {
            e.preventDefault();
            navMenu.classList.remove('active');
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // For page links (services.html, about.html, etc.), allow normal navigation
            navMenu.classList.remove('active');
        }
    });
});

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
    }
});

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = entry.target.dataset.animation || 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .doctor-card, .gallery-item, .contact-item, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.dataset.animation = 'fadeInUp 0.8s ease-out forwards';
    observer.observe(el);
});

// ============================================
// ANIMATED COUNTERS
// ============================================

const counters = document.querySelectorAll('.stat-number');
let hasRun = false;

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasRun) {
            hasRun = true;
            counters.forEach(counter => {
                const target = parseInt(counter.dataset.target);
                const duration = 2000;
                const start = Date.now();

                const updateCounter = () => {
                    const now = Date.now();
                    const progress = Math.min((now - start) / duration, 1);
                    const current = Math.floor(progress * target);
                    counter.textContent = current.toLocaleString();

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                };

                updateCounter();
            });
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// ============================================
// APPOINTMENT FORM VALIDATION
// ============================================

const appointmentForm = document.getElementById('appointmentForm');

if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(appointmentForm);
        const data = Object.fromEntries(formData);

        // Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;

        const inputs = appointmentForm.querySelectorAll('input, select, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff6b6b';
            } else {
                input.style.borderColor = '';
            }

            if (input.type === 'email' && input.value && !emailRegex.test(input.value)) {
                isValid = false;
                input.style.borderColor = '#ff6b6b';
            }

            if (input.type === 'tel' && input.value && !phoneRegex.test(input.value)) {
                isValid = false;
                input.style.borderColor = '#ff6b6b';
            }
        });

        if (isValid) {
            // Show loading state
            const submitBtn = appointmentForm.querySelector('.submit-btn');
            submitBtn.classList.add('loading');

            // Simulate API call
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                showNotification('Appointment booked successfully! We will contact you soon.', 'success');
                appointmentForm.reset();
            }, 2000);
        } else {
            showNotification('Please fill all fields correctly.', 'error');
        }
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        padding: 20px 30px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #25d366, #20ba58)' : 'linear-gradient(135deg, #ff6b6b, #ff5252)'};
        color: white;
        border-radius: 50px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out forwards';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ============================================
// TESTIMONIALS CAROUSEL
// ============================================

let currentSlide = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

function showSlide(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.remove('active', 'prev');
        if (i === index) {
            card.classList.add('active');
        } else if (i < index) {
            card.classList.add('prev');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
    showSlide(currentSlide);
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Auto slide every 5 seconds
    setInterval(nextSlide, 5000);
}

// Initialize first slide
if (testimonialCards.length > 0) {
    showSlide(0);
}

// ============================================
// GALLERY & LIGHTBOX
// ============================================

const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
let currentImageIndex = 0;

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentImageIndex = index;
        const galleryImage = item.querySelector('.gallery-image');
        
        if (galleryImage) {
            lightboxImg.src = galleryImage.src;
            lightboxImg.alt = galleryImage.alt;
            lightbox.classList.add('active');
        }
    });
});

function lightboxPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightboxImage();
}

function lightboxNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const galleryImage = galleryItems[currentImageIndex].querySelector('.gallery-image');
    if (galleryImage) {
        lightboxImg.src = galleryImage.src;
        lightboxImg.alt = galleryImage.alt;
    }
}

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('close-lightbox')) {
        lightbox.classList.remove('active');
    }
});

// Add prev/next button listeners
const lightboxPrevBtn = lightbox.querySelector('#lightbox-prev');
const lightboxNextBtn = lightbox.querySelector('#lightbox-next');
if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', lightboxPrevImage);
if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', lightboxNextImage);

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'ArrowLeft') lightboxPrevImage();
        if (e.key === 'ArrowRight') lightboxNextImage();
        if (e.key === 'Escape') lightbox.classList.remove('active');
    }
});

// ============================================
// CUSTOM CURSOR GLOW
// ============================================

const cursorGlow = document.getElementById('cursor-glow');

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX - 15 + 'px';
    cursorGlow.style.top = e.clientY - 15 + 'px';
});

document.addEventListener('mouseenter', () => {
    cursorGlow.classList.add('active');
});

document.addEventListener('mouseleave', () => {
    cursorGlow.classList.remove('active');
});

// Add glow effect on interactive elements
const interactiveElements = document.querySelectorAll('a, button, input, select, textarea');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorGlow.style.width = '50px';
        cursorGlow.style.height = '50px';
    });
    el.addEventListener('mouseleave', () => {
        cursorGlow.style.width = '30px';
        cursorGlow.style.height = '30px';
    });
});

// ============================================
// PARALLAX SCROLLING
// ============================================

const parallaxElements = document.querySelectorAll('[data-parallax]');

window.addEventListener('scroll', () => {
    parallaxElements.forEach(el => {
        const scrollPosition = window.pageYOffset;
        const elementOffset = el.offsetTop;
        const distance = scrollPosition - elementOffset;
        el.style.transform = `translateY(${distance * 0.5}px)`;
    });
});

// Add parallax to about image
const aboutImg = document.querySelector('.about-image img');
if (aboutImg) {
    aboutImg.setAttribute('data-parallax', 'true');
}

// ============================================
// MOBILE MENU ANIMATION
// ============================================

menuToggle.addEventListener('click', () => {
    const spans = menuToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});

// ============================================
// ACTIVE NAVIGATION LINK
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#00d4ff';
        } else {
            link.style.color = '';
        }
    });
});

// ============================================
// DOCTOR CARD FLIP EFFECT
// ============================================

const doctorImages = document.querySelectorAll('.doctor-image');
doctorImages.forEach(image => {
    image.addEventListener('mouseenter', () => {
        image.style.transform = 'perspective(1000px) rotateY(180deg)';
    });
    image.addEventListener('mouseleave', () => {
        image.style.transform = 'perspective(1000px) rotateY(0deg)';
    });
});

// ============================================
// SERVICE CARD TILT EFFECT
// ============================================

const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// ============================================
// FORM INPUT ANIMATIONS
// ============================================

const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
    });
});

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

document.documentElement.style.scrollBehavior = 'smooth';

function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 120px;
        right: 40px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #00d4ff, #2980b9);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 499;
        box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'translateY(-5px)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'translateY(0)';
    });
}

createScrollToTopButton();

// ============================================
// SECTION REVEAL ANIMATION ON SCROLL
// ============================================

const revealOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            revealOnScroll.unobserve(entry.target);
        }
    });
}, revealOptions);

document.querySelectorAll('.section-header, .appointment-content').forEach(el => {
    el.style.opacity = '0';
    revealOnScroll.observe(el);
});

// ============================================
// FLOATING ANIMATION ENHANCEMENT
// ============================================

const floatingCards = document.querySelectorAll('.floating-card');
floatingCards.forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-30px) rotate(5deg) scale(1.05)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ============================================
// LETTER SPACING ANIMATION ON HOVER
// ============================================

const headings = document.querySelectorAll('h1, h2, h3');
headings.forEach(heading => {
    heading.addEventListener('mouseenter', () => {
        heading.style.letterSpacing = '2px';
    });
    heading.addEventListener('mouseleave', () => {
        heading.style.letterSpacing = 'normal';
    });
});

// ============================================
// NEWSLETTER FORM
// ============================================

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (email) {
            emailInput.value = '';
            showNotification('Thanks for subscribing! Check your email for updates.', 'success');
        }
    });
}

// ============================================
// THEME & PERFORMANCE UTILITIES
// ============================================

// Reduce motion for users who prefer it
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none !important';
        el.style.transition = 'none !important';
    });
}