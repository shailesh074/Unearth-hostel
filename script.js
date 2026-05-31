/**
 * ==========================================================================
 * UNEARTH HOSTEL - EXQUISITE LUXURY HOSPITALITY SCRIPTS
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
   * 01. CUSTOM CURSOR AURA & LERP MECHANICS
   * -------------------------------------------------------------------------- */
  const cursorAura = document.getElementById('cursor-aura');
  const cursorDot = document.getElementById('cursor-dot');
  
  let mouseX = 0, mouseY = 0; // Target coordinates
  let auraX = 0, auraY = 0;   // Lerp coordinates
  
  // Track continuous cursor positions
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Direct placement for small dot
    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });

  // Smooth custom linear interpolation loop for outer aura ring
  function animateCursor() {
    const lx = mouseX - auraX;
    const ly = mouseY - auraY;
    
    // Move aura 15% closer to target each frame
    auraX += lx * 0.15;
    auraY += ly * 0.15;
    
    if (cursorAura) {
      cursorAura.style.left = `${auraX}px`;
      cursorAura.style.top = `${auraY}px`;
    }
    
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);

  // Toggle active class on hovered interactive links
  const targetLinks = document.querySelectorAll('a, button, select, input, option, .masonry-inner, .filter-item');
  targetLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-link');
    });
    link.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-link');
    });
  });


  /* --------------------------------------------------------------------------
   * 02. INTERACTIVE CANVAS SINE-WAVE MOTION GRAHIC (HERO BACKGROUND)
   * -------------------------------------------------------------------------- */
  const canvas = document.getElementById('hero-motion-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Handle high density displays (retina screens) smoothly
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    let waveTick = 0;
    let localMouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    // Capture cursor coordinates over canvas
    window.addEventListener('mousemove', (e) => {
      if (e.clientY < height) { // Only track if hovering hero bounds
        localMouse.targetX = e.clientX;
        localMouse.targetY = e.clientY;
      }
    });

    // Resize bounding listener
    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    });

    // Elegant animated drift lines representing Earth currents
    function drawAuraWaves() {
      ctx.clearRect(0, 0, width, height);

      // Dampen cursor position transitions
      localMouse.x += (localMouse.targetX - localMouse.x) * 0.05;
      localMouse.y += (localMouse.targetY - localMouse.y) * 0.05;

      // Draw elegant backdrop mesh grids
      ctx.strokeStyle = 'rgba(223, 207, 190, 0.02)';
      ctx.lineWidth = 1;
      const step = 80;
      for (let i = 0; i < width; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      for (let j = 0; j < height; j += step) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(width, j);
        ctx.stroke();
      }

      // Sine specifications
      const waveCount = 3;
      const waveSpeeds = [0.002, 0.003, 0.0015];
      const waveAmplitudes = [35, 20, 45];
      const waveWavelengths = [0.0015, 0.0025, 0.001];
      const waveColors = [
        'rgba(223, 207, 190, 0.12)', // Signature Gold
        'rgba(163, 181, 174, 0.09)', // Sage Green
        'rgba(223, 207, 190, 0.06)'  // Soft Sand
      ];

      waveTick += 1;

      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        ctx.strokeStyle = waveColors[w];
        ctx.lineWidth = w === 0 ? 1.5 : 1;

        for (let x = 0; x < width; x += 3) {
          // Calculate high precision sine curves
          let yBase = height * 0.55 + Math.sin(x * waveWavelengths[w] + waveTick * waveSpeeds[w]) * waveAmplitudes[w];
          
          // Introduce a mathematical warp based on local user mouse coordinates
          const distToMouse = Math.hypot(x - localMouse.x, yBase - localMouse.y);
          if (distToMouse < 280) {
            const influence = (1 - distToMouse / 280) * 35;
            yBase += (localMouse.y > yBase ? influence : -influence);
          }

          if (x === 0) {
            ctx.moveTo(x, yBase);
          } else {
            ctx.lineTo(x, yBase);
          }
        }
        ctx.stroke();
      }

      // Draw single floating orbits drifting on canvas
      ctx.beginPath();
      ctx.arc(localMouse.x, localMouse.y, 140, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(223, 207, 190, 0.015)';
      ctx.stroke();

      requestAnimationFrame(drawAuraWaves);
    }
    requestAnimationFrame(drawAuraWaves);
  }


  /* --------------------------------------------------------------------------
   * 03. FIXED FLOATING HEADER CONTROL ON VIEWPORT SCROLL
   * -------------------------------------------------------------------------- */
  const mainHeader = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  });


  /* --------------------------------------------------------------------------
   * 04. MULTI-LAYER OVERLAY FLOATING MENU NAVIGATION
   * -------------------------------------------------------------------------- */
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const fullscreenOverlayMenu = document.getElementById('fullscreen-overlay-menu');
  const overlayLinks = document.querySelectorAll('.overlay-link');

  function toggleOverlayMenu() {
    const isShowing = fullscreenOverlayMenu.classList.contains('show');
    
    if (isShowing) {
      fullscreenOverlayMenu.classList.remove('show');
      document.body.classList.remove('overlay-active');
      menuToggleBtn.classList.remove('overlay-active');
    } else {
      fullscreenOverlayMenu.classList.add('show');
      document.body.classList.add('overlay-active');
      menuToggleBtn.classList.add('overlay-active');
    }
  }

  if (menuToggleBtn && fullscreenOverlayMenu) {
    menuToggleBtn.addEventListener('click', toggleOverlayMenu);
  }

  // Smooth close overlay menu when jumping inside pages
  overlayLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Allow scroll browser transitions first, then close overlay
      setTimeout(() => {
        fullscreenOverlayMenu.classList.remove('show');
        document.body.classList.remove('overlay-active');
        menuToggleBtn.classList.remove('overlay-active');
      }, 350);
    });
  });


  /* --------------------------------------------------------------------------
   * 05. SCROLL TRIGGER REVEAL ENTRIES (INTERSECTION OBSERVER)
   * -------------------------------------------------------------------------- */
  const scrollElements = document.querySelectorAll('[data-scroll-reveal]');
  
  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Reveal only once per cycle
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before scrolling inside viewport
  });

  scrollElements.forEach(elem => {
    scrollObserver.observe(elem);
  });


  /* --------------------------------------------------------------------------
   * 06. THE TESTIMONIALS SLIDER ENGINE
   * -------------------------------------------------------------------------- */
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const pagDots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('slider-prev-btn');
  const nextBtn = document.getElementById('slider-next-btn');
  let currentSlideIndex = 0;

  function switchTestimonial(index) {
    if (index < 0) index = testimonialSlides.length - 1;
    if (index >= testimonialSlides.length) index = 0;
    
    currentSlideIndex = index;
    
    // Switch active slide overlay
    testimonialSlides.forEach(slide => slide.classList.remove('active'));
    testimonialSlides[currentSlideIndex].classList.add('active');
    
    // Switch active dot selector
    pagDots.forEach(dot => dot.classList.remove('active'));
    pagDots[currentSlideIndex].classList.add('active');
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => switchTestimonial(currentSlideIndex - 1));
    nextBtn.addEventListener('click', () => switchTestimonial(currentSlideIndex + 1));
  }

  pagDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.target.getAttribute('data-index'));
      switchTestimonial(idx);
    });
  });


  /* --------------------------------------------------------------------------
   * 07. INTERACTIVE GALLERY FILTERING & ACOUSTIC LIGHTBOX
   * -------------------------------------------------------------------------- */
  const filterItems = document.querySelectorAll('.filter-item');
  const galleryItems = document.querySelectorAll('.masonry-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.querySelector('.lightbox-close');
  const lightboxArrowLeft = document.querySelector('.arrow-left');
  const lightboxArrowRight = document.querySelector('.arrow-right');
  
  // Extract all official high-quality URLs in sequential order
  let activeGalleryUrls = [];
  let currentLightboxUrlIndex = 0;

  // Filter Trigger
  filterItems.forEach(filter => {
    filter.addEventListener('click', (e) => {
      filterItems.forEach(item => item.classList.remove('active'));
      e.target.classList.add('active');
      
      const filterCategory = e.target.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterCategory === 'all' || itemCategory === filterCategory) {
          item.style.display = 'block';
          // Smooth fade in transition
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 350);
        }
      });
    });
  });

  // Re-build active visible URLs array for cycle mapping inside active filters
  function extractActiveGalleryUrls() {
    activeGalleryUrls = [];
    galleryItems.forEach(item => {
      if (item.style.display !== 'none') {
        const innerNode = item.querySelector('.masonry-inner');
        if (innerNode) {
          const src = innerNode.getAttribute('data-src');
          const title = innerNode.querySelector('.mask-title').textContent;
          activeGalleryUrls.push({ src, title });
        }
      }
    });
  }

  // Open Lightbox
  const galleryInnerPickers = document.querySelectorAll('.masonry-inner');
  galleryInnerPickers.forEach(picker => {
    picker.addEventListener('click', (e) => {
      extractActiveGalleryUrls();
      const currentSrc = picker.getAttribute('data-src');
      const currentTitle = picker.querySelector('.mask-title').textContent;
      
      currentLightboxUrlIndex = activeGalleryUrls.findIndex(item => item.src === currentSrc);
      
      if (lightbox && lightboxImg && lightboxCaption) {
        lightboxImg.src = currentSrc;
        lightboxCaption.textContent = `UNEARTH VECTOR: ${currentTitle.toUpperCase()}`;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Block standard body scroll
      }
    });
  });

  // Control cycling inside lightbox
  function cycleLightboxImage(direction) {
    currentLightboxUrlIndex += direction;
    if (currentLightboxUrlIndex < 0) currentLightboxUrlIndex = activeGalleryUrls.length - 1;
    if (currentLightboxUrlIndex >= activeGalleryUrls.length) currentLightboxUrlIndex = 0;
    
    const nextElem = activeGalleryUrls[currentLightboxUrlIndex];
    if (nextElem && lightboxImg && lightboxCaption) {
      // Fast fade out, replacement, and fade back in
      lightboxImg.style.opacity = '0';
      setTimeout(() => {
        lightboxImg.src = nextElem.src;
        lightboxCaption.textContent = `UNEARTH VECTOR: ${nextElem.title.toUpperCase()}`;
        lightboxImg.style.opacity = '1';
      }, 150);
    }
  }

  if (lightboxArrowLeft && lightboxArrowRight) {
    lightboxArrowLeft.addEventListener('click', (e) => {
      e.stopPropagation();
      cycleLightboxImage(-1);
    });
    lightboxArrowRight.addEventListener('click', (e) => {
      e.stopPropagation();
      cycleLightboxImage(1);
    });
  }

  // Close Lightbox
  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Escape keyboard binder for lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      fullscreenOverlayMenu.classList.remove('show');
      document.body.classList.remove('overlay-active');
      menuToggleBtn.classList.remove('overlay-active');
    }
    if (lightbox && lightbox.classList.contains('active')) {
      if (e.key === 'ArrowLeft') cycleLightboxImage(-1);
      if (e.key === 'ArrowRight') cycleLightboxImage(1);
    }
  });


  /* --------------------------------------------------------------------------
   * 08. RESERVATION LIVE CALCULATOR & DYNAMIC LEDGER FORM
   * -------------------------------------------------------------------------- */
  const roomSelect = document.getElementById('room-select');
  const checkinDateInput = document.getElementById('checkin-date');
  const checkoutDateInput = document.getElementById('checkout-date');
  const guestsCountInput = document.getElementById('guests-count');
  const airportShuttleInput = document.getElementById('airport-shuttle');
  
  // Ledger view indicators
  const ledgerNights = document.getElementById('ledger-nights');
  const ledgerBasePrice = document.getElementById('ledger-base-price');
  const ledgerShuttleRow = document.getElementById('ledger-shuttle-row');
  const ledgerShuttlePrice = document.getElementById('ledger-shuttle-price');
  const ledgerTaxPrice = document.getElementById('ledger-tax-price');
  const ledgerTotalPrice = document.getElementById('ledger-total-price');

  // Set default initial calendar dates (Arriving: Tomorrow, Departing: 3 Days Later)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const departureDate = new Date(tomorrow);
  departureDate.setDate(departureDate.getDate() + 2);

  // Pad numbers with zero
  function formatISODateString(dateObj) {
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  if (checkinDateInput && checkoutDateInput) {
    checkinDateInput.value = formatISODateString(tomorrow);
    checkoutDateInput.value = formatISODateString(departureDate);
    // Bind minimum allowed dates
    checkinDateInput.min = formatISODateString(tomorrow);
    checkoutDateInput.min = formatISODateString(tomorrow);
  }

  // Perform grand calculation equations based on user changes
  function updateBookingCalculationLedger() {
    if (!roomSelect || !checkinDateInput || !checkoutDateInput || !ledgerNights) return;

    // Retrieve parameters
    const checkinVal = new Date(checkinDateInput.value);
    const checkoutVal = new Date(checkoutDateInput.value);
    
    // Prevent invalid reversed calendars
    if (checkoutVal <= checkinVal) {
      const revisedCheckout = new Date(checkinVal);
      revisedCheckout.setDate(revisedCheckout.getDate() + 1);
      checkoutDateInput.value = formatISODateString(revisedCheckout);
      return updateBookingCalculationLedger();
    }

    // Days span formula
    const diffMs = Math.abs(checkoutVal - checkinVal);
    let totalNights = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    if (isNaN(totalNights) || totalNights <= 0) totalNights = 1;

    // Base pricing factors
    const selectedOption = roomSelect.options[roomSelect.selectedIndex];
    const roomNightlyCost = parseInt(selectedOption.getAttribute('data-price')) || 1249;
    const baseAmountValue = roomNightlyCost * totalNights;

    // Logistics elements
    const shuttleOption = airportShuttleInput.options[airportShuttleInput.selectedIndex];
    const shuttleCost = parseInt(shuttleOption.getAttribute('data-price')) || 0;

    // Tax factors
    const preTaxSubtotal = baseAmountValue + shuttleCost;
    const taxEcoLevy = Math.round(preTaxSubtotal * 0.12); // Clean integer tax
    const estimatedInvoiceTotal = preTaxSubtotal + taxEcoLevy;

    // Output values dynamically inside render views
    ledgerNights.textContent = totalNights;
    ledgerBasePrice.textContent = `₹${baseAmountValue.toLocaleString('en-IN')}`;
    
    if (shuttleCost > 0) {
      ledgerShuttleRow.style.display = 'flex';
      ledgerShuttlePrice.textContent = `₹${shuttleCost.toLocaleString('en-IN')}`;
    } else {
      ledgerShuttleRow.style.display = 'none';
    }

    ledgerTaxPrice.textContent = `₹${taxEcoLevy.toLocaleString('en-IN')}`;
    ledgerTotalPrice.textContent = `₹${estimatedInvoiceTotal.toLocaleString('en-IN')}`;

    return {
      totalNights,
      baseAmountValue,
      estimatedInvoiceTotal,
      roomName: selectedOption.text.split('(')[0].trim()
    };
  }

  // Bind change listeners to trigger equation evaluations
  [roomSelect, checkinDateInput, checkoutDateInput, guestsCountInput, airportShuttleInput].forEach(field => {
    if (field) {
      field.addEventListener('change', updateBookingCalculationLedger);
    }
  });

  // Calculate once initially on startup
  updateBookingCalculationLedger();


  /* --------------------------------------------------------------------------
   * 09. FORM TRANSMISSION SIMULATOR & TRANSACTION FEEDBACK
   * -------------------------------------------------------------------------- */
  const reservationForm = document.getElementById('reservation-live-form');
  const submitBookingBtn = document.getElementById('submit-booking-btn');
  const bookingSuccessScreen = document.getElementById('booking-success-screen');
  const resetBookingBtn = document.getElementById('reset-booking-btn');
  
  // Success Card Labels inside success popups
  const sslInDate = document.getElementById('ssl-in-date');
  const sslRoomType = document.getElementById('ssl-room-type');
  const sslTotalPrice = document.getElementById('ssl-total-price');
  const successRefCodeLabel = document.getElementById('success-ref-code');

  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const ledgerCalculationData = updateBookingCalculationLedger();
      if (!ledgerCalculationData) return;

      // Enter pending state mechanics
      submitBookingBtn.disabled = true;
      const primaryTextSpan = submitBookingBtn.querySelector('.btn-primary-text');
      const sendingTextSpan = submitBookingBtn.querySelector('.btn-sending-text');
      
      if (primaryTextSpan && sendingTextSpan) {
        primaryTextSpan.style.display = 'none';
        sendingTextSpan.style.display = 'inline-block';
      }

      // Simulate network verification delays
      setTimeout(() => {
        // Compute randomized reservation serial blocks
        const randomHex = Math.floor(100000 + Math.random() * 900000);
        const codeChar = ['A', 'B', 'Z', 'X', 'Y', 'N'][Math.floor(Math.random() * 6)];
        const generatedReferenceNo = `UN-${randomHex}${codeChar}`;

        // Populate Success popup labels
        if (sslInDate) sslInDate.textContent = checkinDateInput.value;
        if (sslRoomType) sslRoomType.textContent = ledgerCalculationData.roomName;
        if (sslTotalPrice) sslTotalPrice.textContent = `₹${ledgerCalculationData.estimatedInvoiceTotal.toLocaleString('en-IN')}`;
        if (successRefCodeLabel) successRefCodeLabel.textContent = generatedReferenceNo;

        // Transition views
        bookingSuccessScreen.style.display = 'flex';
        
        // Reset primary buttons state
        submitBookingBtn.disabled = false;
        if (primaryTextSpan && sendingTextSpan) {
          primaryTextSpan.style.display = 'inline-block';
          sendingTextSpan.style.display = 'none';
        }
      }, 1500);
    });
  }

  // Restore Booking Form logic
  if (resetBookingBtn) {
    resetBookingBtn.addEventListener('click', () => {
      bookingSuccessScreen.style.display = 'none';
      if (reservationForm) reservationForm.reset();
      
      // Sync default dates once more
      checkinDateInput.value = formatISODateString(tomorrow);
      checkoutDateInput.value = formatISODateString(departureDate);
      
      updateBookingCalculationLedger();
    });
  }


  /* --------------------------------------------------------------------------
   * 10. JUMP TO CHECKIN PRESELECT LINK CLICKS
   * -------------------------------------------------------------------------- */
  const selectRoomActionButtons = document.querySelectorAll('.suite-booking-btn');
  selectRoomActionButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const roomClass = btn.getAttribute('data-room-type');
      if (roomClass && roomSelect) {
        roomSelect.value = roomClass;
        updateBookingCalculationLedger();
      }
    });
  });

});
