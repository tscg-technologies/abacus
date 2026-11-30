/**
 * =========================================================================
 * ABACUS TRAINING INSTITUTE - DEMO INTERACTIVE SCRIPT
 * Vanilla JavaScript (ES6+)
 * 
 * Functions:
 * 1. Centralized WhatsApp configuration & link handler
 * 2. Responsive mobile navigation & backdrop toggle
 * 3. Sticky header styling on scroll
 * 4. Active navigation link indicator on scroll
 * 5. Interactive FAQ accordion with ARIA accessibility
 * 6. Dynamic copyright year
 * 7. Scroll reveal animations with IntersectionObserver
 * =========================================================================
 */

'use strict';

// =========================================================================
// 1. CLIENT CONFIGURATION (REPLACE WITH REAL CLIENT DETAILS BEFORE LAUNCH)
// =========================================================================
const INSTITUTE_CONFIG = {
  // Replace with the client's official WhatsApp business phone number with country code (no + or spaces)
  // Example for India: '919876543210'
  whatsappNumber: '91XXXXXXXXXX',
  
  // Default pre-filled message for WhatsApp enquiries
  defaultEnquiryMessage: 'Hello, I would like to know more about your Abacus training programme. Please share the course details.'
};

/**
 * Generates an encoded WhatsApp URL given a phone number and message
 * @param {string} phone 
 * @param {string} message 
 * @returns {string}
 */
function getWhatsAppUrl(phone, message) {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedMsg = encodeURIComponent(message || INSTITUTE_CONFIG.defaultEnquiryMessage);
  return `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
}

/**
 * Initialize all WhatsApp trigger buttons with the configured number and message
 */
function initWhatsAppButtons() {
  const whatsappButtons = document.querySelectorAll('.js-whatsapp-btn');
  
  whatsappButtons.forEach(button => {
    const customMessage = button.getAttribute('data-msg') || INSTITUTE_CONFIG.defaultEnquiryMessage;
    const finalUrl = getWhatsAppUrl(INSTUTE_CONFIG_PHONE(), customMessage);
    
    // Set target and href
    button.setAttribute('href', finalUrl);
    button.setAttribute('target', '_blank');
    button.setAttribute('rel', 'noopener noreferrer');

    // Helper click listener for resilience
    button.addEventListener('click', (e) => {
      // Ensure the href is always up to date if config is modified at runtime
      const currentUrl = getWhatsAppUrl(INSTUTE_CONFIG_PHONE(), customMessage);
      button.setAttribute('href', currentUrl);
    });
  });

  // Also update floating button if present
  const floatingBtn = document.getElementById('floating-whatsapp');
  if (floatingBtn) {
    const msg = floatingBtn.getAttribute('data-msg') || INSTITUTE_CONFIG.defaultEnquiryMessage;
    floatingBtn.setAttribute('href', getWhatsAppUrl(INSTUTE_CONFIG_PHONE(), msg));
  }
}

// Accessor for phone number
function INSTUTE_CONFIG_PHONE() {
  return INSTITUTE_CONFIG.whatsappNumber;
}

// =========================================================================
// 2. MOBILE NAVIGATION DRAWER
// =========================================================================
function initMobileNavigation() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNavCloseBtn = document.getElementById('mobile-nav-close');
  const mobileNav = document.getElementById('mobile-nav');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!mobileNav) return;

  function openMenu() {
    if (hamburgerBtn) {
      hamburgerBtn.classList.add('active');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
    }
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    if (backdrop) {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    if (hamburgerBtn) {
      hamburgerBtn.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    }
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    if (backdrop) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('menu-open');
  }

  // Toggle button click on header
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileNav.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  // Close button inside drawer header
  if (mobileNavCloseBtn) {
    mobileNavCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMenu();
      if (hamburgerBtn) hamburgerBtn.focus();
    });
  }

  // Close when clicking outside on backdrop
  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  // Close when pressing Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMenu();
      if (hamburgerBtn) hamburgerBtn.focus();
    }
  });

  // Close when clicking any nav link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        closeMenu();
      }
    });
  });
}

// =========================================================================
// 3. STICKY HEADER & ACTIVE NAV INDICATION
// =========================================================================
function initHeaderAndNavScroll() {
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  // Sticky header background transition & top-of-page nav state
  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Keep Home active when near the very top of the page
    if (window.scrollY < 100) {
      allNavLinks.forEach(link => {
        if (link.getAttribute('href') === '#home') {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // Active section indicator using IntersectionObserver
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          allNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));
  }
}

// =========================================================================
// 4. INTERACTIVE FAQ ACCORDION
// =========================================================================
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!questionBtn || !answer) return;

    questionBtn.addEventListener('click', () => {
      const isExpanded = questionBtn.getAttribute('aria-expanded') === 'true';

      // Close all other accordion items for clean accordion behavior
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-question');
          const otherAns = otherItem.querySelector('.faq-answer');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isExpanded) {
        item.classList.remove('active');
        questionBtn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// =========================================================================
// 5. DYNAMIC CURRENT COPYRIGHT YEAR
// =========================================================================
function initDynamicYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// =========================================================================
// 6. SUBTLE SCROLL REVEAL ANIMATIONS
// =========================================================================
function initScrollReveal() {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const elementsToReveal = document.querySelectorAll(
    '.hero-content, .hero-media, .about-media, .about-content, .intro-media, .intro-info-card, .course-card, .benefit-card, .process-step, .why-list-item, .why-media, .gallery-item, .testimonial-card, .faq-item, .final-cta-card, .contact-card, .map-placeholder-card'
  );

  elementsToReveal.forEach(el => {
    el.classList.add('reveal-on-scroll');
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target); // Unobserve once revealed for performance
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    elementsToReveal.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    elementsToReveal.forEach(el => el.classList.add('is-revealed'));
  }
}

// =========================================================================
// 7. INITIALIZE EVERYTHING ON DOM READY
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppButtons();
  initMobileNavigation();
  initHeaderAndNavScroll();
  initFaqAccordion();
  initDynamicYear();
  initScrollReveal();

  console.log('Abacus Learning Centre: Demo Website script initialized successfully.');
});
