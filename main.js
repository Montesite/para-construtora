// ===== DOM Elements =====
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

// ===== Header Scroll Effect & Reveal =====
let lastScrollTop = 0;
const scrollThreshold = 100;

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    // Header Shadow/Padding Effect & Top Bar Handling
    if (currentScroll > 36) { // Height of top bar
        header.classList.add('scrolled');
        document.body.classList.add('scrolled-body');
    } else {
        header.classList.remove('scrolled');
        document.body.classList.remove('scrolled-body');
    }

    // Header Reveal Effect (Show only after scrolling down)
    if (currentScroll > 100) {
        header.classList.add('header-visible');
    } else {
        header.classList.remove('header-visible');
    }

    lastScrollTop = currentScroll;
});

// ===== Mobile Navigation Toggle =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    nav.classList.toggle('active');
});

// ===== Close Mobile Nav on Link Click =====
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        nav.classList.remove('active');
    });
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Adjust offset based on whether header is visible or not, but usually we want it visible
            header.classList.add('header-visible');
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight - 20; // Extra padding

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

function highlightNavOnScroll() {
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavOnScroll);

// ===== Carousel Functionality (Multiple Carousels) =====
function initCarousel(carouselContainer) {
    const track = carouselContainer.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = carouselContainer.querySelector('.next-btn');
    const prevButton = carouselContainer.querySelector('.prev-btn');
    const dotsNav = carouselContainer.querySelector('.carousel-nav');

    if (slides.length === 0) return;

    // Create indicators based on number of slides
    if (dotsNav) {
        dotsNav.innerHTML = ''; // Clear existing
        slides.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.classList.add('carousel-indicator');
            if (index === 0) indicator.classList.add('current-slide');
            dotsNav.appendChild(indicator);
        });
    }

    const dots = dotsNav ? Array.from(dotsNav.children) : [];

    const updateSlidePosition = () => {
        const slideWidth = slides[0].getBoundingClientRect().width;
        slides.forEach((slide, index) => {
            slide.style.left = slideWidth * index + 'px';
        });
    };

    // Initial position set
    updateSlidePosition();
    // Update on resize
    window.addEventListener('resize', updateSlidePosition);

    const moveToSlide = (currentSlide, targetSlide) => {
        track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
        currentSlide.classList.remove('current-slide');
        targetSlide.classList.add('current-slide');
    };

    const updateDots = (currentDot, targetDot) => {
        if (!currentDot || !targetDot) return;
        currentDot.classList.remove('current-slide');
        targetDot.classList.add('current-slide');
    };

    const goToNextSlide = () => {
        const currentSlide = track.querySelector('.current-slide');
        const currentIndex = slides.indexOf(currentSlide);
        const nextIndex = (currentIndex + 1) % slides.length;
        const nextSlide = slides[nextIndex];
        const currentDot = dotsNav ? dotsNav.querySelector('.current-slide') : null;
        const nextDot = dots.length > 0 ? dots[nextIndex] : null;

        moveToSlide(currentSlide, nextSlide);
        updateDots(currentDot, nextDot);
    };

    const goToPrevSlide = () => {
        const currentSlide = track.querySelector('.current-slide');
        const currentIndex = slides.indexOf(currentSlide);
        const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
        const prevSlide = slides[prevIndex];
        const currentDot = dotsNav ? dotsNav.querySelector('.current-slide') : null;
        const prevDot = dots.length > 0 ? dots[prevIndex] : null;

        moveToSlide(currentSlide, prevSlide);
        updateDots(currentDot, prevDot);
    };

    // Next Button Click
    if (nextButton) {
        nextButton.addEventListener('click', goToNextSlide);
    }

    // Prev Button Click
    if (prevButton) {
        prevButton.addEventListener('click', goToPrevSlide);
    }

    // Dot Indicator Click
    if (dotsNav) {
        dotsNav.addEventListener('click', e => {
            const targetDot = e.target.closest('button');
            if (!targetDot) return;

            const currentSlide = track.querySelector('.current-slide');
            const currentDot = dotsNav.querySelector('.current-slide');
            const targetIndex = dots.indexOf(targetDot);
            const targetSlide = slides[targetIndex];

            moveToSlide(currentSlide, targetSlide);
            updateDots(currentDot, targetDot);
        });
    }

    // Auto Play
    let autoPlayInterval;

    const startAutoPlay = () => {
        autoPlayInterval = setInterval(goToNextSlide, 5000);
    };

    const stopAutoPlay = () => {
        clearInterval(autoPlayInterval);
    };

    startAutoPlay();

    // Pause on hover
    carouselContainer.addEventListener('mouseenter', stopAutoPlay);
    carouselContainer.addEventListener('mouseleave', startAutoPlay);
}

// Initialize all carousels
document.querySelectorAll('.carousel-container, .hero-carousel-container').forEach(initCarousel);


// ===== Fade In Animation on Scroll =====
const fadeElements = document.querySelectorAll('.valor-card, .service-category-block, .galeria-item, .info-item, .service-grid-card');

fadeElements.forEach(element => {
    element.classList.add('fade-in');
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

fadeElements.forEach(element => {
    observer.observe(element);
});

// ===== Accordion Functionality =====
const accordions = document.querySelectorAll('.accordion-header');

accordions.forEach(accordion => {
    accordion.addEventListener('click', () => {
        // Toggle active class
        accordion.classList.toggle('active');

        // Toggle panel visibility
        const panel = accordion.nextElementSibling;
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
});

// ===== Sidebar Active State on Scroll =====
const serviceBlocks = document.querySelectorAll('.service-category-block');
const sidebarLinks = document.querySelectorAll('.sidebar-link');

function highlightSidebarOnScroll() {
    const scrollY = window.scrollY;

    serviceBlocks.forEach(block => {
        const blockHeight = block.offsetHeight;
        const blockTop = block.offsetTop - 200; // Offset for better triggering
        const blockId = block.getAttribute('id');
        const sidebarLink = document.querySelector(`.sidebar-link[href="#${blockId}"]`);

        if (scrollY > blockTop && scrollY <= blockTop + blockHeight) {
            sidebarLinks.forEach(link => link.classList.remove('active'));
            if (sidebarLink) sidebarLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightSidebarOnScroll);

// ===== Close Mobile Nav on Outside Click =====
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        navToggle.classList.remove('active');
        nav.classList.remove('active');
    }
});

// ===== Prevent Scroll When Mobile Nav is Open =====
function toggleBodyScroll() {
    if (nav.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

navToggle.addEventListener('click', toggleBodyScroll);
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        document.body.style.overflow = '';
    });
});

// ===== Initial Scroll Check =====
// Ensure header is in correct state if page is reloaded while scrolled
window.dispatchEvent(new Event('scroll'));
