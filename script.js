// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Parallax effect for hero background
    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    });

    // Intersection Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, ob) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                ob.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    // Initial load animations
    setTimeout(() => {
        const revealTextElements = document.querySelectorAll('.reveal-text');
        const fadeInElements = document.querySelectorAll('.hero .fade-in');
        
        revealTextElements.forEach(el => el.classList.add('visible'));
        fadeInElements.forEach(el => el.classList.add('visible'));
    }, 100);

    // Elements to observe
    const elementsToAnimate = document.querySelectorAll('.fade-up, .fade-in:not(.hero .fade-in)');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

});
