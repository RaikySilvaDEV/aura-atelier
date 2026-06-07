document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. NAVIGATION & MOBILE MENU
     ========================================================================== */
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const navLinksList = document.querySelectorAll('.nav-links a');

  // Change nav height & bg on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Hamburger Toggle
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close nav on link click & smooth scroll adjustments
  navLinksList.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      navLinks.classList.remove('open');
      
      if (targetSection) {
        const headerOffset = 100;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        
        // Set active class manual fallback
        navLinksList.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  // Scrollspy: active nav link based on scroll section
  const sections = document.querySelectorAll('section');
  const scrollspyOptions = {
    threshold: 0.25,
    rootMargin: "-90px 0px -20% 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksList.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, scrollspyOptions);

  sections.forEach(section => observer.observe(section));


  /* ==========================================================================
     2. BENTO CARDS SPOTLIGHT HOVER EFFECT (Design Vault / Godly)
     ========================================================================== */
  const bentoCards = document.querySelectorAll('.bento-card');
  
  bentoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });


  /* ==========================================================================
     3. BEFORE & AFTER INTERACTIVE SLIDER (Design Spells)
     ========================================================================== */
  const slider = document.getElementById('before-after-slider');
  const clipImage = document.getElementById('after-image-clip');
  const handle = document.getElementById('slider-handle');
  let isDraggingSlider = false;

  const updateSlider = (clientX) => {
    const rect = slider.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    
    // Bounds check
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    
    // Apply changes smoothly
    clipImage.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  };

  // Drag mouse events
  slider.addEventListener('mousedown', (e) => {
    isDraggingSlider = true;
    updateSlider(e.clientX);
    slider.style.cursor = 'ew-resize';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDraggingSlider) return;
    updateSlider(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    if (isDraggingSlider) {
      isDraggingSlider = false;
      slider.style.cursor = 'default';
    }
  });

  // Touch support for mobile devices
  slider.addEventListener('touchstart', (e) => {
    isDraggingSlider = true;
    updateSlider(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDraggingSlider) return;
    updateSlider(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDraggingSlider = false;
  });


  /* ==========================================================================
     4. GALLERY LIGHTBOX (Godly Style)
     ========================================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-img-src');
      const alt = item.querySelector('img').getAttribute('alt');
      
      lightboxImg.setAttribute('src', src);
      lightboxImg.setAttribute('alt', alt);
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock scrolling
    });
  });

  const closeLightbox = () => {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Unlock scroll
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Close lightbox on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });


  /* ==========================================================================
     5. FAQ ACCORDION (Design Spells Style)
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items (accordion behavior)
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-content').style.maxHeight = '0px';
        }
      });
      
      if (!isActive) {
        item.classList.add('active');
        // Set dynamic height according to actual content size
        content.style.maxHeight = `${content.scrollHeight}px`;
      } else {
        item.classList.remove('active');
        content.style.maxHeight = '0px';
      }
    });
  });


  /* ==========================================================================
     6. REVIEW CAROUSEL SWIPER
     ========================================================================== */
  const swiper = document.getElementById('reviews-swiper');
  const btnPrev = document.getElementById('review-prev');
  const btnNext = document.getElementById('review-next');

  btnNext.addEventListener('click', () => {
    const cardWidth = swiper.querySelector('.review-card').offsetWidth;
    swiper.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
  });

  btnPrev.addEventListener('click', () => {
    const cardWidth = swiper.querySelector('.review-card').offsetWidth;
    swiper.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
  });


  /* ==========================================================================
     7. BOOKING WIZARD (Mobbin Flow & Custom Logic)
     ========================================================================== */
  
  // State variables
  let bookingState = {
    services: [], // Array of { name, price, duration }
    date: null,   // Date object
    time: null,   // String e.g. "14:30"
    name: "",
    phone: ""
  };
  
  let currentStep = 1;
  const totalSteps = 3;
  
  // Element selections
  const serviceCards = document.querySelectorAll('.service-select-card');
  const wizardProgress = document.getElementById('wizard-progress');
  const stepNodes = document.querySelectorAll('.step-node');
  const stepLabels = document.querySelectorAll('.wizard-step-labels span');
  const prevBtn = document.getElementById('wizard-prev-btn');
  const nextBtn = document.getElementById('wizard-next-btn');
  const timeSlots = document.querySelectorAll('.time-slot-btn');
  const clientNameInput = document.getElementById('client-name');
  const clientPhoneInput = document.getElementById('client-phone');
  
  // Summary outputs
  const sumServices = document.getElementById('summary-services');
  const sumDatetime = document.getElementById('summary-datetime');
  const sumDuration = document.getElementById('summary-duration');
  const sumPrice = document.getElementById('summary-price');
  
  // Connect Bento Grid clicks directly to Step 1 select of services
  const bentoServiceCards = document.querySelectorAll('.bento-card[data-service-id]');
  bentoServiceCards.forEach(bento => {
    bento.addEventListener('click', () => {
      const id = bento.getAttribute('data-service-id');
      let targetCard;
      if (id === 'unhas-gel') {
        targetCard = document.querySelector('.service-select-card[data-service="Alongamento de Unhas em Gel"]');
      } else if (id === 'cilios-volume') {
        targetCard = document.querySelector('.service-select-card[data-service="Extensão de Cílios Volume Russo"]');
      } else if (id === 'sobrancelhas') {
        targetCard = document.querySelector('.service-select-card[data-service="Design de Sobrancelha + Henna"]');
      }
      
      if (targetCard) {
        // Toggle selection
        targetCard.classList.add('selected');
        updateSelectedServices();
        
        // Scroll smoothly to booking wizard
        document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Handle service selection clicks
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('selected');
      updateSelectedServices();
    });
  });
  
  function updateSelectedServices() {
    bookingState.services = [];
    document.querySelectorAll('.service-select-card.selected').forEach(selectedCard => {
      bookingState.services.push({
        name: selectedCard.getAttribute('data-service'),
        price: parseFloat(selectedCard.getAttribute('data-price')),
        duration: parseInt(selectedCard.getAttribute('data-duration'))
      });
    });
    updateCheckoutSummary();
  }
  
  function updateCheckoutSummary() {
    if (bookingState.services.length === 0) {
      sumServices.textContent = "Nenhum selecionado";
      sumPrice.textContent = "R$ 0";
      sumDuration.textContent = "0h";
      return;
    }
    
    // Services string list
    sumServices.textContent = bookingState.services.map(s => s.name).join(', ');
    
    // Total price
    const totalPrice = bookingState.services.reduce((total, s) => total + s.price, 0);
    sumPrice.textContent = `R$ ${totalPrice}`;
    
    // Total duration in hours & mins
    const totalMins = bookingState.services.reduce((total, s) => total + s.duration, 0);
    const hrs = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    sumDuration.textContent = hrs > 0 ? `${hrs}h${mins > 0 ? mins + 'm' : ''}` : `${mins}m`;
  }

  // --- CALENDAR SYSTEM (Vanilla rendering) ---
  const monthYearLabel = document.getElementById('calendar-month-year');
  const calPrevBtn = document.getElementById('cal-prev');
  const calNextBtn = document.getElementById('cal-next');
  const calendarGrid = document.getElementById('calendar-grid-days');
  
  let calendarDate = new Date(2026, 5, 1); // June 2026 (0-indexed month)
  
  function renderCalendar() {
    // Clear previous calendar days (preserve weekdays headers)
    const dayButtons = calendarGrid.querySelectorAll('.calendar-day-btn');
    dayButtons.forEach(btn => btn.remove());
    
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    
    // Set Header
    const monthNames = [
      "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", 
      "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];
    monthYearLabel.textContent = `${monthNames[month]} ${year}`;
    
    // Calculate calendar parameters
    const firstDayIndex = new Date(year, month, 1).getDay(); // Week day of first of month
    const totalDays = new Date(year, month + 1, 0).getDate(); // Last day of month
    
    // Inject empty spaces for initial offset padding
    for (let i = 0; i < firstDayIndex; i++) {
      const spacer = document.createElement('div');
      spacer.className = 'calendar-day-btn';
      spacer.style.pointerEvents = 'none';
      calendarGrid.appendChild(spacer);
    }
    
    // Inject month days
    const today = new Date();
    for (let day = 1; day <= totalDays; day++) {
      const button = document.createElement('button');
      button.className = 'calendar-day-btn';
      button.type = 'button';
      button.textContent = day;
      
      const thisDate = new Date(year, month, day);
      
      // Disable past days and Sundays (Sunday is 0)
      if (thisDate < today || thisDate.getDay() === 0) {
        button.disabled = true;
      }
      
      // Check if selected
      if (bookingState.date && 
          bookingState.date.getDate() === day && 
          bookingState.date.getMonth() === month && 
          bookingState.date.getFullYear() === year) {
        button.classList.add('selected');
      }
      
      button.addEventListener('click', () => {
        calendarGrid.querySelectorAll('.calendar-day-btn').forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        bookingState.date = thisDate;
        updateDatetimeSummary();
      });
      
      calendarGrid.appendChild(button);
    }
  }
  
  calPrevBtn.addEventListener('click', () => {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
  });
  
  calNextBtn.addEventListener('click', () => {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderCalendar();
  });
  
  // Render initially
  renderCalendar();

  // Time Slot Selection clicks
  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(btn => btn.classList.remove('selected'));
      slot.classList.add('selected');
      bookingState.time = slot.textContent;
      updateDatetimeSummary();
    });
  });
  
  function updateDatetimeSummary() {
    if (!bookingState.date || !bookingState.time) {
      sumDatetime.textContent = "Não selecionado";
      return;
    }
    
    const formattedDate = bookingState.date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    sumDatetime.textContent = `${formattedDate} às ${bookingState.time}`;
  }

  // --- WIZARD NAVIGATION CONTROLS ---
  function updateWizardUI() {
    // Show correct panel
    document.querySelectorAll('.wizard-step-panel').forEach(panel => panel.classList.remove('active'));
    document.getElementById(`step-panel-${currentStep}`).classList.add('active');
    
    // Update progress steps visual styles
    stepNodes.forEach((node, idx) => {
      const stepNum = idx + 1;
      node.classList.remove('active', 'completed');
      stepLabels[idx].classList.remove('active');
      
      if (stepNum === currentStep) {
        node.classList.add('active');
        stepLabels[idx].classList.add('active');
      } else if (stepNum < currentStep) {
        node.classList.add('completed');
      }
    });
    
    // Progress line width
    const progressWidth = ((currentStep - 1) / (totalSteps - 1)) * 100;
    wizardProgress.style.width = `${progressWidth}%`;
    
    // Buttons visibility
    if (currentStep === 1) {
      prevBtn.style.visibility = 'hidden';
      nextBtn.textContent = 'Avançar';
    } else {
      prevBtn.style.visibility = 'visible';
      if (currentStep === totalSteps) {
        nextBtn.textContent = 'Agendar via WhatsApp';
      } else {
        nextBtn.textContent = 'Avançar';
      }
    }
  }
  
  // Validation for transitions
  function validateStep(step) {
    if (step === 1) {
      if (bookingState.services.length === 0) {
        alert("Por favor, selecione pelo menos um serviço antes de avançar.");
        return false;
      }
    }
    if (step === 2) {
      if (!bookingState.date || !bookingState.time) {
        alert("Por favor, selecione uma data e um horário disponível.");
        return false;
      }
    }
    if (step === 3) {
      const name = clientNameInput.value.trim();
      const phone = clientPhoneInput.value.trim();
      if (!name || !phone) {
        alert("Por favor, digite seu nome e número do WhatsApp para prosseguirmos.");
        return false;
      }
      bookingState.name = name;
      bookingState.phone = phone;
    }
    return true;
  }
  
  nextBtn.addEventListener('click', () => {
    if (!validateStep(currentStep)) return;
    
    if (currentStep < totalSteps) {
      currentStep++;
      updateWizardUI();
    } else {
      // Completed, trigger scheduling final state
      triggerSuccessBooking();
    }
  });
  
  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateWizardUI();
    }
  });

  // --- SCHEDULING FINALIZATION (WhatsApp Link & Confetti) ---
  const successOverlay = document.getElementById('success-overlay');
  const successConfirmBtn = document.getElementById('success-confirm-btn');
  
  function triggerSuccessBooking() {
    // Reveal modal
    successOverlay.classList.add('active');
    
    // Play confetti
    startConfetti();
  }
  
  successConfirmBtn.addEventListener('click', () => {
    // Generate text message for WhatsApp API
    const servicesList = bookingState.services.map(s => s.name).join(', ');
    const formattedDate = bookingState.date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    
    const totalPrice = bookingState.services.reduce((total, s) => total + s.price, 0);
    
    const textMsg = `Olá Aura Atelier! Gostaria de agendar um horário para procedimentos de beleza.
    
*Serviço(s):* ${servicesList}
*Data e Hora:* ${formattedDate} às ${bookingState.time}
*Meu Nome:* ${bookingState.name}
*WhatsApp:* ${bookingState.phone}
*Valor Estimado:* R$ ${totalPrice}

Por favor, confirmem se este horário está disponível no sistema! Obrigado.`;
    
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(textMsg)}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Clear modal & reset booking
    successOverlay.classList.remove('active');
    resetBookingWizard();
  });
  
  function resetBookingWizard() {
    // Clear selections
    document.querySelectorAll('.service-select-card.selected').forEach(card => card.classList.remove('selected'));
    bookingState = { services: [], date: null, time: null, name: "", phone: "" };
    clientNameInput.value = "";
    clientPhoneInput.value = "";
    currentStep = 1;
    updateSelectedServices();
    updateWizardUI();
  }


  /* ==========================================================================
     8. NATIVE CANVAS CONFETTI SIMULATOR (Design Spells)
     ========================================================================== */
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  
  let animationFrameId;
  let particles = [];
  const colors = ['#E6C59E', '#E8A598', '#A59BB5', '#F5F2FA', '#10B981', '#3B82F6'];
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  
  class ConfettiParticle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * -100 - 20;
      this.size = Math.random() * 8 + 6;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.speedX = Math.random() * 4 - 2;
      this.speedY = Math.random() * 5 + 4;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 4 - 2;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
      
      // Swing movement simulating gravity wind resistance
      this.speedX += Math.sin(this.y / 30) * 0.05;
    }
    
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      // Draw rectangular confetti sheets
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 1.5);
      ctx.restore();
    }
  }
  
  function startConfetti() {
    resizeCanvas();
    particles = [];
    
    // Spawn 150 particles
    for (let i = 0; i < 150; i++) {
      particles.push(new ConfettiParticle());
    }
    
    cancelAnimationFrame(animationFrameId);
    animateConfetti();
    
    // Stop spawning/running after 5 seconds to free system resources
    setTimeout(() => {
      cancelAnimationFrame(animationFrameId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 6000);
  }
  
  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = 0;
    
    particles.forEach(p => {
      if (p.y < canvas.height + 20) {
        p.update();
        p.draw();
        activeParticles++;
      }
    });
    
    if (activeParticles > 0) {
      animationFrameId = requestAnimationFrame(animateConfetti);
    }
  }

  /* ==========================================================================
     9. NEW ADVANCED ANIMATIONS (21st.dev / Godly Style)
     ========================================================================== */

  // A. Preloader Fade-out & Scroll Reveal Init
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      setTimeout(() => {
        preloader.classList.add('loaded');
        
        // Inicializa as animações de scroll reveal somente após a splashscreen terminar de subir
        // (800ms de transição da splashscreen + 200ms de pausa elegante = 1000ms de atraso)
        setTimeout(() => {
          initScrollReveal();
        }, 1000);
      }, 800);
    } else {
      initScrollReveal();
    }
  });

  // B. Scroll Reveal Observer Definition
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px"
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
  }

  // C. Magnetic Elements (Tactile Button Attraction)
  const magneticElements = document.querySelectorAll('.btn-primary, .btn-secondary, .reviews-nav-btn, .social-btn, .logo');
  
  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const elX = rect.left + rect.width / 2;
      const elY = rect.top + rect.height / 2;
      
      const diffX = e.clientX - elX;
      const diffY = e.clientY - elY;
      const distance = Math.sqrt(diffX * diffX + diffY * diffY);
      
      if (distance < 60) {
        const pullX = diffX * 0.3;
        const pullY = diffY * 0.3;
        el.style.transform = `translate(${pullX}px, ${pullY}px)`;
      } else {
        el.style.transform = '';
      }
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  // D. Interactive Nebula Tracker
  const nebula1 = document.querySelector('.nebula-1');
  const nebula2 = document.querySelector('.nebula-2');
  
  if (nebula1 && nebula2) {
    window.addEventListener('mousemove', (e) => {
      const xOffset = (e.clientX / window.innerWidth - 0.5) * 50; // shift in px
      const yOffset = (e.clientY / window.innerHeight - 0.5) * 50;
      
      nebula1.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      nebula2.style.transform = `translate(${-xOffset}px, ${-yOffset}px)`;
    });
  }

});
