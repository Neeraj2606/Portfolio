// ===== Theme toggle (persisted) =====
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
});

// ===== Mobile navigation =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== Navbar border on scroll + active link highlighting =====
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 30);

    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 220) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Typed role rotator =====
const roles = ['AI Engineer', 'Data Scientist', 'Data Engineer', 'Data Analyst'];
const typedEl = document.getElementById('typed-role');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
    const word = roles[roleIndex];
    typedEl.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 90;
    if (!deleting && charIndex === word.length) {
        delay = 1800;
        deleting = true;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
    } else {
        charIndex += deleting ? -1 : 1;
    }
    setTimeout(typeLoop, delay);
}
typeLoop();

// ===== Animated stat counters =====
function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// ===== Scroll reveal animations =====
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
    '.stat-item, .timeline-item, .skill-category, .education-card, .contact-card, .about-content p'
).forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// ===== Projects carousel (centered active card) =====
const carousel = document.getElementById('projects-carousel');
const cards = document.querySelectorAll('.project-card');
const dotsContainer = document.getElementById('carousel-dots');
const totalSlides = cards.length;
let currentSlide = 0;
let autoTimer;

cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to project ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i, true));
    dotsContainer.appendChild(dot);
});
const dots = dotsContainer.querySelectorAll('button');

function slideMetrics() {
    if (window.innerWidth > 1024) return { width: 33.333, offset: 33.333 };
    if (window.innerWidth > 768) return { width: 50, offset: 25 };
    return { width: 100, offset: 0 };
}

function updateCarousel() {
    const { width, offset } = slideMetrics();
    carousel.style.transform = `translateX(${-(currentSlide * width) + offset}%)`;

    cards.forEach((card, i) => card.classList.toggle('center', i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}

function goToSlide(index, userTriggered = false) {
    currentSlide = (index + totalSlides) % totalSlides;
    updateCarousel();
    if (userTriggered) restartAutoAdvance();
}

function restartAutoAdvance() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
}

document.getElementById('prev-project').addEventListener('click', () => goToSlide(currentSlide - 1, true));
document.getElementById('next-project').addEventListener('click', () => goToSlide(currentSlide + 1, true));
window.addEventListener('resize', updateCarousel);

updateCarousel();
restartAutoAdvance();

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
