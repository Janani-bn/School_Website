/**
 * Sri Sankara Global Academy - Interactive Client Application
 * Implements accessible navigation, scrollspy, hero slider, tab switchers,
 * interactive forms, filterable gallery, lightbox, dialog modals, and stats counters.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================================================
  // 1. Toast Notification Utility
  // ==========================================================================
  const toastContainer = document.getElementById('toast-container');

  function showToast(title, message, type = 'success', duration = 4500) {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'alert');

    const icon = type === 'success' ? '✓' : (type === 'error' ? '!' : 'ℹ');

    toast.innerHTML = `
      <div class="toast__icon" aria-hidden="true">${icon}</div>
      <div class="toast__content">
        <h4>${escapeHTML(title)}</h4>
        <p>${escapeHTML(message)}</p>
      </div>
    `;

    toastContainer.appendChild(toast);

    // Trigger entrance animation
    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });

    // Auto dismiss
    setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.addEventListener('transitionend', () => {
        toast.remove();
      }, { once: true });
    }, duration);
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ==========================================================================
  // 2. Sticky Header & Mobile Navigation Drawer
  // ==========================================================================
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const primaryMenu = document.getElementById('primary-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header background transition on scroll
  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Mobile menu toggle
  if (menuToggle && header && primaryMenu) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      toggleMobileMenu(!isExpanded);
    });

    // Close mobile menu on clicking any link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (header.classList.contains('is-menu-open')) {
          toggleMobileMenu(false);
        }
      });
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.classList.contains('is-menu-open')) {
        toggleMobileMenu(false);
        menuToggle.focus();
      }
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (header.classList.contains('is-menu-open') &&
          !header.contains(e.target)) {
        toggleMobileMenu(false);
      }
    });
  }

  function toggleMobileMenu(open) {
    if (!menuToggle || !header) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      header.classList.add('is-menu-open');
    } else {
      header.classList.remove('is-menu-open');
    }
  }

  // ==========================================================================
  // 3. Scrollspy Navigation (Modern Web Guidance)
  // ==========================================================================
  const sections = document.querySelectorAll('main section[id]');

  if (sections.length > 0 && navLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const targetHref = link.getAttribute('href');
            const isActive = targetHref === `#${currentId}`;
            link.classList.toggle('target-current', isActive);
            if (isActive) {
              link.setAttribute('aria-current', 'page');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  // ==========================================================================
  // 4. Hero Carousel / Image Slider (Modern Web Guidance compliant)
  // ==========================================================================
  const heroTrack = document.getElementById('hero-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  const liveStatus = document.getElementById('carousel-live-status');

  if (heroTrack) {
    const slides = Array.from(heroTrack.querySelectorAll('.carousel-slide'));
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoPlayTimer = null;
    let isInteracting = false;

    // Build accessible indicator dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((slide, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Go to slide ${idx + 1} of ${totalSlides}`);
        if (idx === 0) {
          dot.setAttribute('aria-current', 'true');
        }
        dot.addEventListener('click', () => {
          goToSlide(idx);
          resetAutoPlay();
        });
        dotsContainer.appendChild(dot);
      });
    }

    const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll('.carousel-dot')) : [];

    function updateActiveState(index) {
      currentIndex = index;
      slides.forEach((slide, idx) => {
        slide.classList.toggle('is-active', idx === index);
      });

      dots.forEach((dot, idx) => {
        if (idx === index) {
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }
      });

      if (liveStatus) {
        liveStatus.textContent = `Slide ${index + 1} of ${totalSlides}`;
      }
    }

    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;

      const targetSlide = slides[index];
      if (targetSlide) {
        heroTrack.scrollTo({
          left: targetSlide.offsetLeft,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
        updateActiveState(index);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        resetAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        resetAutoPlay();
      });
    }

    // Keyboard navigation within carousel track
    heroTrack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        goToSlide(currentIndex + 1);
        resetAutoPlay();
      } else if (e.key === 'ArrowLeft') {
        goToSlide(currentIndex - 1);
        resetAutoPlay();
      }
    });

    // Track scroll snap settlement
    let scrollTimeout;
    heroTrack.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const scrollLeft = heroTrack.scrollLeft;
        const width = heroTrack.clientWidth;
        const newIndex = Math.round(scrollLeft / width);
        if (newIndex !== currentIndex && newIndex >= 0 && newIndex < totalSlides) {
          updateActiveState(newIndex);
        }
      }, 100);
    }, { passive: true });

    // Autoplay setup with pause on user interaction
    function startAutoPlay() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      stopAutoPlay();
      autoPlayTimer = setInterval(() => {
        if (!isInteracting) {
          goToSlide(currentIndex + 1);
        }
      }, 6000);
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    function resetAutoPlay() {
      stopAutoPlay();
      startAutoPlay();
    }

    heroTrack.parentElement.addEventListener('mouseenter', () => { isInteracting = true; });
    heroTrack.parentElement.addEventListener('mouseleave', () => { isInteracting = false; });
    heroTrack.parentElement.addEventListener('focusin', () => { isInteracting = true; });
    heroTrack.parentElement.addEventListener('focusout', () => { isInteracting = false; });

    startAutoPlay();
  }

  // ==========================================================================
  // 5. Academics Tabs Controller
  // ==========================================================================
  const tabButtons = document.querySelectorAll('.tabs-nav .tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  if (tabButtons.length > 0 && tabPanels.length > 0) {
    tabButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        activateTab(button);
      });

      // Arrow key tab navigation (WAI-ARIA tabs pattern)
      button.addEventListener('keydown', (e) => {
        let targetIndex = null;
        if (e.key === 'ArrowRight') {
          targetIndex = (index + 1) % tabButtons.length;
        } else if (e.key === 'ArrowLeft') {
          targetIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        } else if (e.key === 'Home') {
          targetIndex = 0;
        } else if (e.key === 'End') {
          targetIndex = tabButtons.length - 1;
        }

        if (targetIndex !== null) {
          e.preventDefault();
          tabButtons[targetIndex].focus();
          activateTab(tabButtons[targetIndex]);
        }
      });
    });

    function activateTab(activeBtn) {
      const controlsId = activeBtn.getAttribute('aria-controls');

      tabButtons.forEach(btn => {
        const isMatch = btn === activeBtn;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
      });

      tabPanels.forEach(panel => {
        const isTarget = panel.getAttribute('id') === controlsId;
        panel.classList.toggle('is-active', isTarget);
        if (isTarget) {
          panel.removeAttribute('hidden');
        } else {
          panel.setAttribute('hidden', '');
        }
      });
    }
  }

  // ==========================================================================
  // 6. Statistics Counter Animation
  // ==========================================================================
  const statsContainer = document.getElementById('stats-counter');
  const statElements = document.querySelectorAll('.stat-card__number[data-target]');

  if (statsContainer && statElements.length > 0) {
    let hasAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          animateStats();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsContainer);

    function animateStats() {
      statElements.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10) || 0;
        const suffix = el.textContent.includes('%') ? '%' : '+';
        const duration = 1800; // ms
        const startTime = performance.now();

        function updateCount(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const easeOutProgress = 1 - Math.pow(1 - progress, 3);
          const currentCount = Math.floor(easeOutProgress * target);

          el.textContent = `${currentCount}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            el.textContent = `${target}${suffix}`;
          }
        }

        requestAnimationFrame(updateCount);
      });
    }
  }

  // ==========================================================================
  // 7. Filterable Gallery & Lightbox Dialog
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.gallery-filters .filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-grid .gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxTag = document.getElementById('lightbox-tag');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

  // Category Filtering
  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            requestAnimationFrame(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            });
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 200);
          }
        });
      });
    });
  }

  // Lightbox Modal open & close
  if (lightboxModal && galleryItems.length > 0) {
    galleryItems.forEach(item => {
      const openLightbox = () => {
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-caption');
        const tag = item.querySelector('.gallery-category');

        if (img && lightboxImg) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt || 'Gallery photo';
        }
        if (caption && lightboxTitle) {
          lightboxTitle.textContent = caption.textContent;
        }
        if (tag && lightboxTag) {
          lightboxTag.textContent = tag.textContent;
        }

        lightboxModal.showModal();
      };

      item.addEventListener('click', openLightbox);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox();
        }
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', () => {
        lightboxModal.close();
      });
    }

    // Modern Web Guidance: Close dialog when clicking outside modal bounds
    lightboxModal.addEventListener('pointerup', (e) => {
      const rect = lightboxModal.getBoundingClientRect();
      const isOutside = (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
      if (isOutside) {
        lightboxModal.close();
      }
    });
  }

  // ==========================================================================
  // 8. Admission & Enquiry Modal Dialog
  // ==========================================================================
  const enquiryModal = document.getElementById('enquiry-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const openEnquiryButtons = document.querySelectorAll('.open-enquiry-modal');
  const modalGradeSelect = document.getElementById('modal-grade-select');

  if (enquiryModal) {
    openEnquiryButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Pre-select preferred grade if specified on button
        const prefGrade = btn.getAttribute('data-pref-grade');
        if (prefGrade && modalGradeSelect) {
          for (let i = 0; i < modalGradeSelect.options.length; i++) {
            if (modalGradeSelect.options[i].text.toLowerCase().includes(prefGrade.toLowerCase()) ||
                modalGradeSelect.options[i].value.toLowerCase().includes(prefGrade.toLowerCase())) {
              modalGradeSelect.selectedIndex = i;
              break;
            }
          }
        }
        enquiryModal.showModal();
      });
    });

    const closeModal = () => enquiryModal.close();

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeModal);

    // Modern Web Guidance: Dismiss dialog when clicking backdrop
    enquiryModal.addEventListener('pointerup', (e) => {
      const content = enquiryModal.querySelector('.modal-dialog__content');
      if (content) {
        const rect = content.getBoundingClientRect();
        const isOutside = (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
        if (isOutside) {
          enquiryModal.close();
        }
      }
    });
  }

  // ==========================================================================
  // 9. Interactive Forms Validation & Handling
  // ==========================================================================

  // A. Main Admission & Enquiry Form
  const admissionForm = document.getElementById('admission-enquiry-form');
  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const studentName = document.getElementById('student-name');
      const grade = document.getElementById('grade-applying');
      const parentName = document.getElementById('parent-name');
      const phone = document.getElementById('parent-phone');
      const email = document.getElementById('parent-email');
      const consent = document.getElementById('consent-check');

      // Clear existing errors
      clearErrors(admissionForm);

      if (!studentName.value.trim()) {
        showError('error-student-name', studentName, 'Please enter the student full name.');
        isValid = false;
      }

      if (!grade.value) {
        showError('error-grade-applying', grade, 'Please select the grade applying for.');
        isValid = false;
      }

      if (!parentName.value.trim()) {
        showError('error-parent-name', parentName, 'Please enter the parent or guardian name.');
        isValid = false;
      }

      const phoneRegex = /^[0-9]{10}$/;
      if (!phone.value.trim() || !phoneRegex.test(phone.value.trim().replace(/\D/g, ''))) {
        showError('error-parent-phone', phone, 'Please enter a valid 10-digit mobile number.');
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        showError('error-parent-email', email, 'Please enter a valid email address.');
        isValid = false;
      }

      if (consent && !consent.checked) {
        showError('error-consent-check', consent, 'Please agree to the communications terms to proceed.');
        isValid = false;
      }

      if (isValid) {
        const submitBtn = admissionForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Submitting Application...</span>`;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          admissionForm.reset();

          showToast(
            'Enquiry Submitted Successfully!',
            `Thank you for registering interest for ${escapeHTML(studentName.value)}. Our Admissions Counsellor will reach out at ${escapeHTML(phone.value)} shortly.`,
            'success',
            6000
          );
        }, 1000);
      }
    });
  }

  // B. Modal Enquiry Form
  const modalEnquiryForm = document.getElementById('modal-enquiry-form');
  if (modalEnquiryForm) {
    modalEnquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const studentName = document.getElementById('modal-student-name');
      const parentName = document.getElementById('modal-parent-name');
      const phone = document.getElementById('modal-parent-phone');
      const email = document.getElementById('modal-parent-email');
      const grade = document.getElementById('modal-grade-select');

      clearErrors(modalEnquiryForm);

      if (!studentName.value.trim()) {
        showError('error-modal-student-name', studentName, 'Please enter student name.');
        isValid = false;
      }
      if (!parentName.value.trim()) {
        showError('error-modal-parent-name', parentName, 'Please enter parent name.');
        isValid = false;
      }
      const phoneRegex = /^[0-9]{10}$/;
      if (!phone.value.trim() || !phoneRegex.test(phone.value.trim().replace(/\D/g, ''))) {
        showError('error-modal-parent-phone', phone, 'Enter valid 10-digit phone number.');
        isValid = false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        showError('error-modal-parent-email', email, 'Enter valid email address.');
        isValid = false;
      }
      if (!grade.value) {
        showError('error-modal-grade', grade, 'Select applying grade.');
        isValid = false;
      }

      if (isValid) {
        const submitBtn = modalEnquiryForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing...';

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Enquiry & Book Tour';
          modalEnquiryForm.reset();
          if (enquiryModal) enquiryModal.close();

          showToast(
            'Tour & Visit Scheduled!',
            `We look forward to meeting your family. A confirmation email has been dispatched to ${escapeHTML(email.value)}.`,
            'success',
            6000
          );
        }, 900);
      }
    });
  }

  // C. General Contact Form
  const contactForm = document.getElementById('general-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = document.getElementById('contact-name');
      const email = document.getElementById('contact-email');
      const phone = document.getElementById('contact-phone');
      const subject = document.getElementById('contact-subject');
      const message = document.getElementById('contact-message');

      clearErrors(contactForm);

      if (!name.value.trim()) {
        showError('error-contact-name', name, 'Please enter your name.');
        isValid = false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        showError('error-contact-email', email, 'Please enter a valid email.');
        isValid = false;
      }
      const phoneRegex = /^[0-9]{10}$/;
      if (!phone.value.trim() || !phoneRegex.test(phone.value.trim().replace(/\D/g, ''))) {
        showError('error-contact-phone', phone, 'Please enter a 10-digit phone number.');
        isValid = false;
      }
      if (!subject.value) {
        showError('error-contact-subject', subject, 'Please choose a subject.');
        isValid = false;
      }
      if (!message.value.trim()) {
        showError('error-contact-message', message, 'Please enter your message.');
        isValid = false;
      }

      if (isValid) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending Message...</span>`;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Send Message</span>`;
          contactForm.reset();

          showToast(
            'Message Received!',
            'Thank you for reaching out. The school administration office will reply within 1 business day.',
            'success'
          );
        }, 800);
      }
    });
  }

  // D. Newsletter Subscription Form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const errorEl = document.getElementById('error-newsletter');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        if (errorEl) errorEl.textContent = 'Please enter a valid email address.';
        emailInput.classList.add('is-invalid');
      } else {
        if (errorEl) errorEl.textContent = '';
        emailInput.classList.remove('is-invalid');
        const emailVal = emailInput.value;
        emailInput.value = '';

        showToast(
          'Subscribed to Sankara Darpan',
          `You'll receive our monthly editions at ${escapeHTML(emailVal)}. Welcome to our community!`,
          'success'
        );
      }
    });
  }

  // E. Prospectus Download Action
  const downloadBrochureBtn = document.getElementById('download-brochure-btn');
  if (downloadBrochureBtn) {
    downloadBrochureBtn.addEventListener('click', () => {
      showToast(
        'Prospectus Download Started',
        'Downloading "Sri_Sankara_Global_Academy_Prospectus_2026.pdf". Check your downloads.',
        'info',
        5000
      );
    });
  }

  // F. View All Notices Button
  const viewNoticesBtn = document.getElementById('view-all-notices-btn');
  if (viewNoticesBtn) {
    viewNoticesBtn.addEventListener('click', () => {
      showToast(
        'Notice Board Archive',
        'Official circulars and examination notifications are updated weekly.',
        'info'
      );
    });
  }

  // Form error helper routines
  function showError(errorId, inputElement, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (inputElement) {
      inputElement.classList.add('is-invalid');
      inputElement.addEventListener('input', () => {
        inputElement.classList.remove('is-invalid');
        if (errorEl) errorEl.textContent = '';
      }, { once: true });
    }
  }

  function clearErrors(form) {
    form.querySelectorAll('.field-error').forEach(el => {
      el.textContent = '';
    });
    form.querySelectorAll('.is-invalid').forEach(el => {
      el.classList.remove('is-invalid');
    });
  }

  // ==========================================================================
  // 10. Back to Top Button
  // ==========================================================================
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    });
  }
});
