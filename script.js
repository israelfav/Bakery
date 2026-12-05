document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  mobileMenuToggle.addEventListener('click', function() {
    mainNav.classList.toggle('active');
    this.innerHTML = mainNav.classList.contains('active') ? 
      '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });

  // Smooth Scrolling for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      if (this.getAttribute('href') === '#') return;
      
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        // Close mobile menu if open
        if (mainNav.classList.contains('active')) {
          mainNav.classList.remove('active');
          mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
        
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });


// 1. Auto-Update Copyright Year
document.querySelector('.footer-bottom p').innerHTML = 
  `&copy; ${new Date().getFullYear()} Bella's Bakery. All rights reserved.`;

// 2. WhatsApp Message Template
const whatsappLinks = document.querySelectorAll('[href*="whatsapp.com"]');
whatsappLinks.forEach(link => {
  const defaultMessage = encodeURIComponent(
    "Hello! I'm interested in ordering a cake. Can you help me?"
  );
  link.href = link.href.replace('2348123456789', 'YOUR_REAL_NUMBER') + 
              `&text=${defaultMessage}`;
});

// 3. Form Validation
const form = document.getElementById('cakeOrderForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = form.querySelector('input[type="tel"]');
    
    // Nigerian phone number validation
    if (!/^(\+?234|0)[789]\d{9}$/.test(phone.value)) {
      phone.style.borderColor = 'red';
      alert('Please enter a valid Nigerian phone number');
      return;
    }
    
    // Success action (replace with actual form submission)
    alert('Order received! We\'ll call you within 1 hour.');
    form.reset();
  });
}

// 4. Scroll Progress Indicator (Premium Touch)
window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (window.scrollY / scrollable) * 100;
  document.documentElement.style.setProperty('--scroll', `${scrolled}%`);
});

// Add to CSS:
:root {
  --scroll: 0%;
}
.header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: var(--scroll);
  height: 3px;
  background: var(--primary);
  }
  });

  // Scroll Animation
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.usp-card, .menu-item, .testimonial-card');
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;

      if (elementPosition < screenPosition) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };

  // Set initial state for animations
  const animatedElements = document.querySelectorAll('.usp-card, .menu-item, .testimonial-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  // Trigger animations
  animateOnScroll();
  window.addEventListener('scroll', animateOnScroll);

  // Form Submission
  const contactForm = document.getElementById('cakeOrderForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Here you would typically send to a server
      console.log('Form submitted:', data);
      
      // Show success message
      alert('Thank you! We will contact you shortly to discuss your cake order.');
      this.reset();
    });
  }
  
