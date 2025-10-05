
    // Set active page in navigation
    function setActivePage() {
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.nav-menu a');
        
        navLinks.forEach(link => {
            // Remove active class from all links
            link.classList.remove('active');
            
            // Add active class to the current page link
            if (link.getAttribute('href') === currentPage || 
                (currentPage === '' && link.getAttribute('href') === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    // Call setActivePage when DOM is loaded
    setActivePage();

    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form validation for contact form (if added later)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (name === '' || email === '' || message === '') {
                alert('Please fill in all fields');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // If validation passes, you would normally send the form data to a server here
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Add animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    document.querySelectorAll('.about-section, .academics-section, .facilities-section, .gallery-section, .contact-section, .news-section, .events-section, .principal-section, .video-section, .map-section, .introduction-section').forEach(section => {
        observer.observe(section);
    });

    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .about-section, .academics-section, .facilities-section, .gallery-section, .contact-section, .news-section, .events-section, .principal-section, .video-section, .map-section, .introduction-section {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .about-section.animate, .academics-section.animate, .facilities-section.animate, 
        .gallery-section.animate, .contact-section.animate, .news-section.animate, .events-section.animate,
        .principal-section.animate, .video-section.animate, .map-section.animate,
        .introduction-section.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .program-card, .facility-item, .stat-item, .method-item, .activity-item, .infrastructure-item, .safety-item,
        .gallery-item, .video-item, .news-item, .event-item {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        
        .animate .program-card, .animate .facility-item, .animate .stat-item, .animate .method-item, 
        .animate .activity-item, .animate .infrastructure-item, .animate .safety-item,
        .animate .gallery-item, .animate .video-item, .animate .news-item, .animate .event-item {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Stagger the animations for cards */
        .animate .program-card:nth-child(1), .animate .facility-item:nth-child(1), .animate .stat-item:nth-child(1),
        .animate .method-item:nth-child(1), .animate .activity-item:nth-child(1), .animate .infrastructure-item:nth-child(1),
        .animate .safety-item:nth-child(1), .animate .gallery-item:nth-child(1), .animate .video-item:nth-child(1),
        .animate .news-item:nth-child(1), .animate .event-item:nth-child(1) {
            transition-delay: 0.1s;
        }
        
        .animate .program-card:nth-child(2), .animate .facility-item:nth-child(2), .animate .stat-item:nth-child(2),
        .animate .method-item:nth-child(2), .animate .activity-item:nth-child(2), .animate .infrastructure-item:nth-child(2),
        .animate .safety-item:nth-child(2), .animate .gallery-item:nth-child(2), .animate .video-item:nth-child(2),
        .animate .news-item:nth-child(2), .animate .event-item:nth-child(2) {
            transition-delay: 0.2s;
        }
        
        .animate .program-card:nth-child(3), .animate .facility-item:nth-child(3), .animate .stat-item:nth-child(3),
        .animate .method-item:nth-child(3), .animate .activity-item:nth-child(3), .animate .infrastructure-item:nth-child(3),
        .animate .safety-item:nth-child(3), .animate .gallery-item:nth-child(3), .animate .video-item:nth-child(3),
        .animate .news-item:nth-child(3), .animate .event-item:nth-child(3) {
            transition-delay: 0.3s;
        }
        
        .animate .program-card:nth-child(4), .animate .facility-item:nth-child(4), .animate .stat-item:nth-child(4),
        .animate .method-item:nth-child(4), .animate .activity-item:nth-child(4), .animate .infrastructure-item:nth-child(4),
        .animate .safety-item:nth-child(4), .animate .gallery-item:nth-child(4), .animate .video-item:nth-child(4),
        .animate .news-item:nth-child(4), .animate .event-item:nth-child(4) {
            transition-delay: 0.4s;
        }
        
        .animate .program-card:nth-child(5), .animate .facility-item:nth-child(5), .animate .stat-item:nth-child(5),
        .animate .method-item:nth-child(5), .animate .activity-item:nth-child(5), .animate .infrastructure-item:nth-child(5),
        .animate .safety-item:nth-child(5), .animate .gallery-item:nth-child(5), .animate .video-item:nth-child(5),
        .animate .news-item:nth-child(5), .animate .event-item:nth-child(5) {
            transition-delay: 0.5s;
        }
    `;
    document.head.appendChild(style);

// Testimonial Slider Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the homepage (has testimonials section)
    if (document.querySelector('.testimonials-section')) {
        let currentSlide = 0;
        const slides = document.querySelectorAll('.testimonial-item');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const totalSlides = slides.length;
        
        // Show the first slide
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        
        // Function to show a specific slide
        function showSlide(index) {
            // Remove active class from all slides and dots
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            // Add active class to current slide and dot
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            
            currentSlide = index;
        }
        
        // Next button functionality
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                let nextIndex = currentSlide + 1;
                if (nextIndex >= totalSlides) {
                    nextIndex = 0;
                }
                showSlide(nextIndex);
            });
        }
        
        // Previous button functionality
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                let prevIndex = currentSlide - 1;
                if (prevIndex < 0) {
                    prevIndex = totalSlides - 1;
                }
                showSlide(prevIndex);
            });
        }
        
        // Dot navigation functionality
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                showSlide(index);
            });
        });
        
        // Auto-advance slides every 5 seconds
        setInterval(function() {
            let nextIndex = currentSlide + 1;
            if (nextIndex >= totalSlides) {
                nextIndex = 0;
            }
            showSlide(nextIndex);
        }, 5000);
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickInsideHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickInsideHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Prevent right-click context menu on images (optional security)
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// Lazy load non-critical JavaScript
window.addEventListener('load', function() {
    // Add any non-critical functionality that can be loaded after the main content
    console.log('Non-critical JavaScript loaded');
});

// Performance optimization: Defer non-essential operations
if ('requestIdleCallback' in window) {
    requestIdleCallback(function() {
        // Perform non-essential tasks during idle time
        console.log('Performing background tasks during idle time');
    });
} else {
    // Fallback for browsers that don't support requestIdleCallback
    setTimeout(function() {
        console.log('Performing background tasks with setTimeout fallback');
    }, 2000);
}

// Animated Counter Functionality
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower
    
    counters.forEach(counter => {
        const animate = () => {
            const value = +counter.getAttribute('data-target');
            const data = +counter.innerText.replace('%', ''); // Remove % for comparison
            
            const time = value / speed;
            if(data < value) {
                const append = counter.getAttribute('data-append') || '';
                counter.innerText = Math.ceil(data + time) + append;
                setTimeout(animate, 1);
            } else {
                const append = counter.getAttribute('data-append') || '';
                counter.innerText = value + append;
            }
        }
        
        animate();
    });
}

// Trigger counter animation when hero section is in view
const heroSection = document.querySelector('.hero-section');
if (heroSection) {
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                // Stop observing after animation starts
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    heroObserver.observe(heroSection);
}