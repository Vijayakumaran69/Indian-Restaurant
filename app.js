/* 
   Saffron Maharaja - Interactive Logic (2026 Premium Experience)
*/

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroParticles();
  initScrollReveal();
  initRegionalTabs();
  initSpiceSlider();
  initStatCounters();
  initFaqAccordion();
  initReservationForm();
});

/* --- Header & Mobile Navbar --- */
function initNavbar() {
  const header = document.querySelector('header');
  const mobileToggle = document.getElementById('mobileNavToggle');
  const nav = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('nav ul a');

  // Header background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile navigation menu toggle
  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (nav.classList.contains('open')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }
}

/* --- Floating Spice Particles in Hero --- */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const particleCount = 25;
  for (let i = 0; i < particleCount; i++) {
    createParticle(container);
  }
}

function createParticle(container) {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  
  // Random horizontal position, delay, size, and speed
  const posX = Math.random() * 100;
  const delay = Math.random() * 8;
  const duration = 5 + Math.random() * 5;
  const scale = 0.5 + Math.random() * 1.5;
  
  particle.style.left = `${posX}%`;
  particle.style.animationDelay = `${delay}s`;
  particle.style.animationDuration = `${duration}s`;
  particle.style.transform = `scale(${scale})`;
  
  // Saffron/golden/spice gradient tint
  const colors = [
    'rgba(230, 126, 34, 0.45)', // Saffron
    'rgba(212, 175, 55, 0.45)',  // Gold
    'rgba(184, 115, 51, 0.4)'    // Copper
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];
  particle.style.background = `radial-gradient(circle, ${color} 0%, rgba(212, 175, 55, 0) 70%)`;

  container.appendChild(particle);

  // Recalculate positions after animation ends to make it continuous
  particle.addEventListener('animationiteration', () => {
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = '0s';
  });
}

/* --- Reveal on Scroll --- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));
}

/* --- Regional Menu Tabs --- */
function initRegionalTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const regionPanels = document.querySelectorAll('.region-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetRegion = btn.getAttribute('data-region');

      // Toggle active classes on buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Toggle active classes on panels
      regionPanels.forEach(panel => {
        if (panel.id === `${targetRegion}Region`) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });
}

/* --- Spice Cards Slider --- */
function initSpiceSlider() {
  const container = document.getElementById('spiceSlider');
  const prevBtn = document.getElementById('prevSpice');
  const nextBtn = document.getElementById('nextSpice');

  if (!container || !prevBtn || !nextBtn) return;

  const scrollAmount = 380; // approximate width of spice-card + gap

  prevBtn.addEventListener('click', () => {
    container.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  });

  nextBtn.addEventListener('click', () => {
    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  });
}

/* --- Animated Stats Counters --- */
function initStatCounters() {
  const statsSection = document.querySelector('.stats');
  const counters = document.querySelectorAll('.stat-number');
  if (!statsSection || counters.length === 0) return;

  let started = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        counters.forEach(counter => {
          animateCounter(counter);
        });
      }
    });
  }, {
    threshold: 0.3
  });

  counterObserver.observe(statsSection);
}

function animateCounter(counter) {
  const target = +counter.getAttribute('data-target');
  const duration = 2000; // 2 seconds
  const stepTime = 25;
  const totalSteps = duration / stepTime;
  const increment = target / totalSteps;
  
  let current = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    current += increment;

    if (step >= totalSteps) {
      clearInterval(timer);
      // Format number nicely
      if (target >= 10000) {
        counter.textContent = formatStatNumber(target) + '+';
      } else {
        counter.textContent = Math.round(target) + (counter.id === 'statSpices' || counter.id === 'statYears' ? '+' : '');
      }
    } else {
      if (target >= 10000) {
        counter.textContent = formatStatNumber(Math.round(current)) + '+';
      } else {
        counter.textContent = Math.round(current);
      }
    }
  }, stepTime);
}

function formatStatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/* --- FAQ Accordion --- */
function initFaqAccordion() {
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.faq-content');
      
      // Close other accordion items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-content').style.maxHeight = null;
        }
      });

      // Toggle current accordion item
      item.classList.toggle('active');
      if (item.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = null;
      }
    });
  });
}

/* --- Reservation System & Notifications --- */
function initReservationForm() {
  const form = document.getElementById('reservationForm');
  const notification = document.getElementById('bookingNotification');

  if (!form || !notification) return;

  // Set minimum date to today
  const dateInput = document.getElementById('reserveDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation check
    const name = document.getElementById('reserveName').value.trim();
    const email = document.getElementById('reserveEmail').value.trim();
    const date = document.getElementById('reserveDate').value;
    const time = document.getElementById('reserveTime').value;
    const guests = document.getElementById('reserveGuests').value;

    if (!name || !email || !date || !time || !guests) {
      alert('Please fill out all reservation fields.');
      return;
    }

    // Custom success sound or effect trigger (mock)
    showNotification(name, date, time, guests);
    form.reset();
  });
}

function showNotification(name, date, time, guests) {
  const notification = document.getElementById('bookingNotification');
  const title = notification.querySelector('h4');
  const desc = notification.querySelector('p');

  // Format date nicely
  const options = { weekday: 'short', month: 'short', day: 'numeric' };
  const formattedDate = new Date(date).toLocaleDateString('en-US', options);

  title.textContent = `Table Reserved, ${name}!`;
  desc.textContent = `Your Royal Feast for ${guests} guests is set for ${formattedDate} at ${time}.`;

  notification.classList.add('show');

  // Hide notification after 6 seconds
  setTimeout(() => {
    notification.classList.remove('show');
  }, 6000);
}
