document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);
    
    initHeroAnimations();
    initNavbar();
    initCardAnimations();
    initSectionAnimations();
    initSmoothScroll();
});

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    gsap.to(navbar, {
        scrollTrigger: {
            trigger: navbar,
            start: 'top -100',
            toggleActions: 'play reverse play reverse'
        },
        backgroundColor: 'rgba(23, 23, 23, 0.95)',
        duration: 0.3
    });
}

function initHeroAnimations() {
    const heroLabel = document.querySelector('.hero-label');
    const heroHeadline = document.querySelector('.hero-headline');
    const heroSubtext = document.querySelector('.hero-subtext');
    const heroCta = document.querySelector('.hero-cta');
    const heroBg = document.querySelector('.hero-bg');
    const heroPattern = document.querySelector('.hero-pattern');
    
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.from(heroBg, { opacity: 0, duration: 1.2 }, 0)
      .from(heroPattern, { scale: 1.2, opacity: 0, duration: 1.5 }, 0.2)
      .from(heroLabel, { y: 30, opacity: 0, duration: 0.8 }, 0.3)
      .from(heroHeadline, { y: 50, opacity: 0, duration: 1, ease: 'power2.out' }, 0.5)
      .from(heroSubtext, { y: 30, opacity: 0, duration: 0.8 }, 0.8)
      .from(heroCta, { y: 20, opacity: 0, duration: 0.6 }, 1);
    
    gsap.to('.hero-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
}

function initCardAnimations() {
    const cards = document.querySelectorAll('.case-card');
    
    cards.forEach((card, index) => {
        const cardImage = card.querySelector('.card-image');
        const cardContent = card.querySelector('.card-content');
        
        gsap.set([cardImage, cardContent], { opacity: 0, y: 40 });
        
        gsap.to([cardImage, cardContent], {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none play reverse'
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });
    });
}

function initSectionAnimations() {
    const sections = document.querySelectorAll('.section-header, .about-content, .about-visual');
    
    sections.forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });
    
    const visualCards = document.querySelectorAll('.visual-card');
    gsap.from(visualCards, {
        scrollTrigger: {
            trigger: '.about-visual',
            start: 'top 75%'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });
    
    const features = document.querySelectorAll('.feature');
    gsap.from(features, {
        scrollTrigger: {
            trigger: '.about-features',
            start: 'top 80%'
        },
        x: -30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
    });
    
    animateNumbers();
}

function animateNumbers() {
    const statElements = document.querySelectorAll('.visual-stat, .metric-value');
    
    statElements.forEach(stat => {
        const text = stat.textContent;
        const hasPercent = text.includes('%');
        const hasPlus = text.includes('+');
        const endValue = parseFloat(text.replace(/[^0-9.]/g, ''));
        const originalText = text;
        const triggerElement = stat.closest('.case-card') || stat.closest('.visual-card') || document.querySelector('.about-section') || stat;
        
        const obj = { val: 0 };
        
        gsap.to(obj, {
            scrollTrigger: {
                trigger: triggerElement,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            val: endValue,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function() {
                const current = Math.round(obj.val);
                let display = hasPercent ? current + '%' : 
                            hasPlus ? current + '+' : 
                            current;
                stat.textContent = display;
            }
        });
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const navHeight = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}