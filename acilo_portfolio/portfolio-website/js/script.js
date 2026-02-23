/* ========================================
   PORTFOLIO JAVASCRIPT
   Dark/Light Mode Toggle & Form Handling
   ======================================== */

// ========================================
// DARK/LIGHT MODE TOGGLE
// Switch between dark and light theme
// ========================================

// Get the theme toggle button
const themeToggle = document.getElementById('themeToggle');

// Check if user has a saved theme preference
const savedTheme = localStorage.getItem('theme');

// Apply saved theme on page load
if (savedTheme) {
  document.body.classList.add(savedTheme);
  updateThemeIcon(savedTheme);
}

// Listen for theme toggle button clicks
themeToggle.addEventListener('click', () => {
  // Toggle the 'dark-mode' class on the body
  document.body.classList.toggle('dark-mode');
  
  // Get current theme
  const currentTheme = document.body.classList.contains('dark-mode') ? 'dark-mode' : '';
  
  // Save theme preference to localStorage
  localStorage.setItem('theme', currentTheme);
  
  // Update the icon
  updateThemeIcon(currentTheme);
});

// Function to update the theme icon
function updateThemeIcon(theme) {
  const icon = themeToggle.querySelector('i');
  if (theme === 'dark-mode') {
    // Show sun icon when in dark mode (to switch to light)
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    // Show moon icon when in light mode (to switch to dark)
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
}

// ========================================
// CONTACT FORM HANDLING
// Formspree integration and form submission
// ========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    // The form will be submitted to Formspree automatically
    // Formspree handles server-side processing
    console.log('Contact form submitted to Formspree');
  });
}

// ========================================
// SMOOTH SCROLLING & ACTIVE LINK HIGHLIGHTING
// Smooth scroll to sections when navbar links are clicked
// ========================================

// Handle navbar link clicks with smooth scrolling
const navLinks = document.querySelectorAll('.nav-links a');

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
      
      // Update active link styling
      navLinks.forEach(navLink => {
        navLink.classList.remove('active');
      });
      link.classList.add('active');
    }
  });
});

// Highlight active link as you scroll
window.addEventListener('scroll', () => {
  let current = '';
  
  // Get all sections
  const sections = document.querySelectorAll('section[id]');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    // Check if section is in view
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  // Update active link based on current section
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

// ========================================
// OPTIONAL: ADD LOADING ANIMATION
// For better UX when page loads
// ========================================

window.addEventListener('load', () => {
  document.body.style.animation = 'fadeIn 0.5s ease-in';
});

// Add fade-in animation (can be added to CSS if needed)
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);
