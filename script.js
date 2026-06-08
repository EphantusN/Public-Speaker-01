// Mobile menu toggle
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Navbar background on scroll
const navbar = document.getElementById('navbar');
const navLogoText = document.getElementById('nav-logo-text');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-primary', 'shadow-lg');
        navbar.classList.remove('bg-transparent');
    } else {
        navbar.classList.remove('bg-primary', 'shadow-lg');
        navbar.classList.add('bg-transparent');
    }
});

// Scroll reveal animation
const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

scrollRevealElements.forEach(el => observer.observe(el));

// Contact form handler - sends to Gmail via mailto
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const eventDate = formData.get('event-date');
    const message = formData.get('message');
    
    // Create mailto link to giksephantus@gmail.com
    const subject = encodeURIComponent(`Event Booking Inquiry from ${name}`);
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nEvent Date: ${eventDate}\n\nMessage:\n${message}`
    );
    
    window.location.href = `mailto:giksephantus@gmail.com?subject=${subject}&body=${body}`;
    
    // Show success message
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '✓ Opening Email Client...';
    submitBtn.classList.add('bg-green-600');
    submitBtn.classList.remove('bg-accent');
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('bg-green-600');
        submitBtn.classList.add('bg-accent');
        contactForm.reset();
    }, 3000);
});

// WhatsApp submit handler
const whatsappSubmitBtn = document.getElementById('whatsapp-submit');
whatsappSubmitBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const eventDate = document.getElementById('event-date').value;
    const message = document.getElementById('message').value;

    if (!name || !email || !eventDate || !message) {
        alert('Please fill in all fields before sending via WhatsApp.');
        return;
    }

    const whatsappMessage = encodeURIComponent(
        `Hello Ephantus! I'd like to book you for an event.\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Event Date: ${eventDate}\n\n` +
        `Message: ${message}`
    );

    window.open(`https://wa.me/254115322003?text=${whatsappMessage}`, '_blank');

    const originalText = whatsappSubmitBtn.innerHTML;
    whatsappSubmitBtn.innerHTML = '✓ Opening WhatsApp...';
    
    setTimeout(() => {
        whatsappSubmitBtn.innerHTML = originalText;
    }, 3000);
});

// Smooth scroll for anchor links (fallback)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});