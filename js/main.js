document.addEventListener('DOMContentLoaded', () => {


  const promoRibbon = document.querySelector('.promo-ribbon');
  const closePromoBtn = document.querySelector('.promo-ribbon .close-btn');

  if (closePromoBtn && promoRibbon) {
    closePromoBtn.addEventListener('click', () => {
      promoRibbon.classList.add('hidden');
    });
  }

  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroPrev = document.querySelector('.arrow-prev');
  const heroNext = document.querySelector('.arrow-next');
  let currentHeroSlideIndex = 0;
  let heroInterval;

  function showHeroSlide(index) {
    heroSlides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
    currentHeroSlideIndex = index;
  }

  function nextHeroSlide() {
    let nextIndex = (currentHeroSlideIndex + 1) % heroSlides.length;
    showHeroSlide(nextIndex);
  }

  function prevHeroSlide() {
    let prevIndex = (currentHeroSlideIndex - 1 + heroSlides.length) % heroSlides.length;
    showHeroSlide(prevIndex);
  }

  if (heroSlides.length > 0) {
    showHeroSlide(currentHeroSlideIndex);

    if (heroPrev) {
      heroPrev.addEventListener('click', () => {
        prevHeroSlide();
        resetHeroInterval();
      });
    }

    if (heroNext) {
      heroNext.addEventListener('click', () => {
        nextHeroSlide();
        resetHeroInterval();
      });
    }

    function startHeroInterval() {
      heroInterval = setInterval(nextHeroSlide, 6000);
    }

    function resetHeroInterval() {
      clearInterval(heroInterval);
      startHeroInterval();
    }

    startHeroInterval();
  }


  const countdownDuration = (2 * 24 * 60 * 60 * 1000) + (4 * 60 * 60 * 1000) + (32 * 60 * 1000);
  const targetTime = Date.now() + countdownDuration;

  const daysVal = document.getElementById('timer-days');
  const hoursVal = document.getElementById('timer-hours');
  const minsVal = document.getElementById('timer-mins');
  const secsVal = document.getElementById('timer-secs');

  function updateCountdown() {
    const now = Date.now();
    const difference = targetTime - now;

    if (difference <= 0) {
      if (daysVal) daysVal.innerText = '00';
      if (hoursVal) hoursVal.innerText = '00';
      if (minsVal) minsVal.innerText = '00';
      if (secsVal) secsVal.innerText = '00';
      clearInterval(timerInterval);
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    if (daysVal) daysVal.innerText = days.toString().padStart(2, '0');
    if (hoursVal) hoursVal.innerText = hours.toString().padStart(2, '0');
    if (minsVal) minsVal.innerText = minutes.toString().padStart(2, '0');
    if (secsVal) secsVal.innerText = seconds.toString().padStart(2, '0');
  }

  updateCountdown();
  const timerInterval = setInterval(updateCountdown, 1000);

  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      tabContents.forEach(content => {
        if (content.id === `${targetTab}-content`) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });

  let cartCount = 0;
  const cartBadge = document.querySelector('.badge-count');
  const cartIconBtn = document.querySelector('.action-icon-btn[title="Cart"]');
  const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');

  addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();

      cartCount++;
      if (cartBadge) {
        cartBadge.innerText = cartCount;
        cartBadge.style.transform = 'scale(1.4)';
        setTimeout(() => {
          cartBadge.style.transform = 'scale(1)';
        }, 200);
      }

      if (cartIconBtn) {
        cartIconBtn.style.transform = 'translateY(-4px) scale(1.1)';
        setTimeout(() => {
          cartIconBtn.style.transform = '';
        }, 300);
      }

      showNotification("Item added to cart successfully!");
    });
  });

  function showNotification(message) {
    let toastWrapper = document.getElementById('toast-wrapper');
    if (!toastWrapper) {
      toastWrapper = document.createElement('div');
      toastWrapper.id = 'toast-wrapper';
      toastWrapper.style.position = 'fixed';
      toastWrapper.style.bottom = '20px';
      toastWrapper.style.right = '20px';
      toastWrapper.style.zIndex = '9999';
      toastWrapper.style.display = 'flex';
      toastWrapper.style.flexDirection = 'column';
      toastWrapper.style.gap = '10px';
      document.body.appendChild(toastWrapper);
    }

    const toast = document.createElement('div');
    toast.innerText = message;
    toast.style.backgroundColor = '#222222';
    toast.style.color = '#ffffff';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '30px';
    toast.style.fontSize = '0.9rem';
    toast.style.fontWeight = '500';
    toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

    toastWrapper.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 50);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-20px)';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3000);
  }

  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const testPrev = document.querySelector('.test-prev');
  const testNext = document.querySelector('.test-next');
  let currentTestIndex = 0;

  function showTestimonial(index) {
    testimonialSlides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
    currentTestIndex = index;
  }

  if (testimonialSlides.length > 0) {
    showTestimonial(currentTestIndex);

    if (testPrev) {
      testPrev.addEventListener('click', () => {
        let prevIndex = (currentTestIndex - 1 + testimonialSlides.length) % testimonialSlides.length;
        showTestimonial(prevIndex);
      });
    }

    if (testNext) {
      testNext.addEventListener('click', () => {
        let nextIndex = (currentTestIndex + 1) % testimonialSlides.length;
        showTestimonial(nextIndex);
      });
    }
  }

  const mobileToggle = document.querySelector('.mobile-menu-toggle');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      showNotification("Navigation menu toggled. This is a responsive demo.");
    });
  }
});
