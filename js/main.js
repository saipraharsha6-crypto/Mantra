/* 
   RoamWild - Central JavaScript Code
   MANTRA 2026 Summer School Assignment
   Created by: Antigravity Code Assistant
*/

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Sticky Navigation Header
  // ==========================================
  const header = document.querySelector('.header-nav');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  // Call once on load in case of refresh midway
  handleScroll();
  window.addEventListener('scroll', handleScroll);

  // ==========================================
  // 2. Mobile Menu Navigation (Hamburger)
  // ==========================================
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const body = document.body;

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      
      // Prevent background scrolling when menu is open
      if (navLinks.classList.contains('open')) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
      }
    });

    // Close menu when clicking on any navigation link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
        body.style.overflow = '';
      });
    });
  }

  // ==========================================
  // 3. FAQ Accordion (Collapsible Sections)
  // ==========================================
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const bodyEl = item.querySelector('.faq-body');
      
      // Close other active FAQ items
      const activeItems = document.querySelectorAll('.faq-item.active');
      activeItems.forEach(activeItem => {
        if (activeItem !== item) {
          activeItem.classList.remove('active');
          activeItem.querySelector('.faq-body').style.maxHeight = null;
        }
      });

      // Toggle current FAQ item
      item.classList.toggle('active');
      
      if (item.classList.contains('active')) {
        bodyEl.style.maxHeight = bodyEl.scrollHeight + "px";
      } else {
        bodyEl.style.maxHeight = null;
      }
    });
  });

  // ==========================================
  // 4. Interactive Destination / Packages Filter
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const packageCards = document.querySelectorAll('.package-card');

  if (filterButtons.length > 0 && packageCards.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to current button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        packageCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          
          if (filterValue === 'all' || cardCategory === filterValue) {
            card.classList.remove('hidden');
            // Quick fade-in animation
            card.style.opacity = '0';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // ==========================================
  // 5. Image Lightbox (Gallery Page Modal)
  // ==========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  
  if (galleryItems.length > 0 && lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    const imagesData = Array.from(galleryItems).map(item => {
      const img = item.querySelector('img');
      const title = item.querySelector('h3').textContent;
      const desc = item.querySelector('p').textContent;
      return {
        src: img.getAttribute('src'),
        alt: img.getAttribute('alt'),
        caption: `${title} - ${desc}`
      };
    });

    const openLightbox = (index) => {
      currentIndex = index;
      const data = imagesData[currentIndex];
      lightboxImg.setAttribute('src', data.src);
      lightboxImg.setAttribute('alt', data.alt);
      lightboxCaption.textContent = data.caption;
      lightbox.classList.add('active');
      body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      body.style.overflow = '';
    };

    const showNextImage = () => {
      currentIndex = (currentIndex + 1) % imagesData.length;
      openLightbox(currentIndex);
    };

    const showPrevImage = () => {
      currentIndex = (currentIndex - 1 + imagesData.length) % imagesData.length;
      openLightbox(currentIndex);
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
    });

    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNextImage);
    prevBtn.addEventListener('click', showPrevImage);

    // Close lightbox on clicking outside content
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNextImage();
      if (e.key === 'ArrowLeft') showPrevImage();
    });
  }

  // ==========================================
  // 6. Booking Form Validation & Submission Modal
  // ==========================================
  const bookingForm = document.getElementById('bookingForm');
  const successModal = document.getElementById('successModal');

  if (bookingForm && successModal) {
    const inputs = bookingForm.querySelectorAll('input, select, textarea');
    const closeSuccessBtn = document.getElementById('closeSuccess');

    // Pre-select destination from query param
    const urlParams = new URLSearchParams(window.location.search);
    const destParam = urlParams.get('dest');
    if (destParam) {
      const destSelect = document.getElementById('destination');
      if (destSelect) {
        destSelect.value = destParam;
      }
    }

    // Remove invalid states on input/change
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (group) group.classList.remove('invalid');
      });
      if (input.tagName === 'SELECT') {
        input.addEventListener('change', () => {
          const group = input.closest('.form-group');
          if (group) group.classList.remove('invalid');
        });
      }
    });

    // Validation functions
    const validateEmail = (email) => {
      const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return re.test(String(email).toLowerCase());
    };

    const validatePhone = (phone) => {
      // Basic check for digits, allows spaces, dashes, parentheses
      const digits = phone.replace(/\D/g, '');
      return digits.length >= 8 && digits.length <= 15;
    };

    const validateForm = () => {
      let isValid = true;

      // 1. Full Name Validation
      const fullName = document.getElementById('fullName');
      if (fullName.value.trim().length < 3) {
        fullName.closest('.form-group').classList.add('invalid');
        isValid = false;
      }

      // 2. Email Validation
      const email = document.getElementById('email');
      if (!validateEmail(email.value.trim())) {
        email.closest('.form-group').classList.add('invalid');
        isValid = false;
      }

      // 3. Phone Validation
      const phone = document.getElementById('phone');
      if (!validatePhone(phone.value.trim())) {
        phone.closest('.form-group').classList.add('invalid');
        isValid = false;
      }

      // 4. Date Validation (must be in future)
      const travelDate = document.getElementById('travelDate');
      if (!travelDate.value) {
        travelDate.closest('.form-group').classList.add('invalid');
        isValid = false;
      } else {
        const selectedDate = new Date(travelDate.value);
        const today = new Date();
        today.setHours(0,0,0,0);
        if (selectedDate <= today) {
          travelDate.closest('.form-group').classList.add('invalid');
          const errorMsg = travelDate.closest('.form-group').querySelector('.error-message');
          if (errorMsg) errorMsg.textContent = 'Please choose a date in the future.';
          isValid = false;
        }
      }

      // 5. Destination Selection
      const destination = document.getElementById('destination');
      if (!destination.value) {
        destination.closest('.form-group').classList.add('invalid');
        isValid = false;
      }

      // 6. Number of Guests
      const guests = document.getElementById('guests');
      if (!guests.value || parseInt(guests.value) < 1) {
        guests.closest('.form-group').classList.add('invalid');
        isValid = false;
      }

      return isValid;
    };

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (validateForm()) {
        // Collect form data for display
        const nameVal = document.getElementById('fullName').value;
        const destVal = document.getElementById('destination').options[document.getElementById('destination').selectedIndex].text;
        const dateVal = document.getElementById('travelDate').value;
        
        // Populate modal with confirmation detail
        const confirmationDetails = document.getElementById('confirmationDetails');
        if (confirmationDetails) {
          confirmationDetails.innerHTML = `
            <strong>Name:</strong> ${nameVal}<br>
            <strong>Destination:</strong> ${destVal}<br>
            <strong>Date of Departure:</strong> ${dateVal}<br>
            We will contact you shortly to finalize your custom travel package.
          `;
        }

        // Show Success Modal
        successModal.classList.add('active');
        body.style.overflow = 'hidden';

        // Reset form
        bookingForm.reset();
      }
    });

    closeSuccessBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
      body.style.overflow = '';
    });

    // Close modal if user clicks backdrop
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('active');
        body.style.overflow = '';
      }
    });
  }

  // ==========================================
  // 7. General Page Interaction Alerts / Indicators
  // ==========================================
  // For static demo forms (like newsletter)
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim()) {
        // Modern custom notification using alert for simplicty since it's a secondary feature,
        // but styling it nicely or using modal is better. Let's do a beautiful mini notification element!
        showNotification(`Thank you! ${emailInput.value.trim()} has been subscribed to our newsletter.`);
        newsletterForm.reset();
      }
    });
  }

  // Create temporary toast notifications
  const showNotification = (message) => {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    
    // Style toast in JS dynamically to avoid cluttering CSS if it's dynamic
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      backgroundColor: 'var(--primary-dark)',
      color: 'var(--neutral-white)',
      padding: '1rem 2rem',
      borderRadius: 'var(--border-radius-sm)',
      boxShadow: 'var(--shadow-large)',
      zIndex: '10000',
      transform: 'translateY(100px)',
      opacity: '0',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      fontFamily: 'var(--font-headings)',
      fontSize: '0.9rem',
      fontWeight: '600',
      borderLeft: '5px solid var(--secondary-teal)'
    });

    body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    }, 100);

    // Animate out
    setTimeout(() => {
      toast.style.transform = 'translateY(100px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  };
});
