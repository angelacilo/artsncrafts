// Get all navigation links and sections
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// ========================================
// SMOOTH SCROLLING
// Scroll smoothly when clicking navbar links
// ========================================
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      // Smooth scroll to the target section
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Update active link
      navLinks.forEach(navLink => {
        navLink.classList.remove('active');
      });
      link.classList.add('active');
    }
  });
});

// ========================================
// UPDATE ACTIVE LINK ON SCROLL
// Highlight current section in navbar
// ========================================
function updateActiveLink() {
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.pageYOffset >= sectionTop - 100) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    // The form will be submitted to Formspree automatically
    // Formspree handles server-side processing
    console.log('Contact form submitted to Formspree');
  });
}

// Update active link on scroll
window.addEventListener('scroll', updateActiveLink);

// Update active link on page load
document.addEventListener('DOMContentLoaded', updateActiveLink);
