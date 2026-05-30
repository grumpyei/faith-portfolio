/* ═══════════════════════════════════════════
   ALEX RIVERA — PORTFOLIO SCRIPT
   Vanilla JS only — no frameworks
═══════════════════════════════════════════ */

'use strict';

/* ────────────────────────────────────────
   LOADER
──────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Trigger hero reveals after loader
    document.querySelectorAll('#hero .reveal-left, #hero .reveal-right, #hero .reveal-up')
      .forEach(el => el.classList.add('revealed'));
  }, 1800);
});
document.body.style.overflow = 'hidden'; // Prevent scroll during load

/* ────────────────────────────────────────
   CUSTOM CURSOR (desktop only)
──────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
    // Follower lags slightly (CSS transition handles it)
    follower.style.left = mouseX + 'px';
    follower.style.top  = mouseY + 'px';
  });

  // Grow follower on interactive elements
  document.querySelectorAll('a, button, .project-card, .service-card, .skill-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      follower.style.width  = '54px';
      follower.style.height = '54px';
      follower.style.opacity = '0.25';
    });
    el.addEventListener('mouseleave', () => {
      follower.style.width  = '32px';
      follower.style.height = '32px';
      follower.style.opacity = '0.5';
    });
  });
}

/* ────────────────────────────────────────
   DARK MODE TOGGLE
──────────────────────────────────────── */
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Respect saved preference
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

/* ────────────────────────────────────────
   NAVBAR: scroll behavior + active links
──────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', () => {
  // Scrolled state
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link highlighting
  let currentId = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) currentId = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentId) {
      link.classList.add('active');
    }
  });

  // Back-to-top visibility
  const btt = document.getElementById('back-to-top');
  if (window.scrollY > 600) btt.classList.add('visible');
  else btt.classList.remove('visible');
});

/* ────────────────────────────────────────
   HAMBURGER / MOBILE MENU
──────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ────────────────────────────────────────
   SMOOTH SCROLL
──────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ────────────────────────────────────────
   BACK TO TOP
──────────────────────────────────────── */
document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ────────────────────────────────────────
   TYPING EFFECT
──────────────────────────────────────── */
const typingPhrases = [
  'compelling stories.',
  'clean websites.',
  'deep research.',
  'social content.',
  'academic essays.',
  'brand identities.',
];
let tPhrase = 0, tChar = 0, deleting = false;
const typingEl = document.getElementById('typing-text');

function typeEffect() {
  const phrase = typingPhrases[tPhrase];
  if (!deleting) {
    typingEl.textContent = phrase.substring(0, tChar + 1);
    tChar++;
    if (tChar === phrase.length) {
      deleting = true;
      setTimeout(typeEffect, 1600);
      return;
    }
  } else {
    typingEl.textContent = phrase.substring(0, tChar - 1);
    tChar--;
    if (tChar === 0) {
      deleting = false;
      tPhrase = (tPhrase + 1) % typingPhrases.length;
    }
  }
  setTimeout(typeEffect, deleting ? 55 : 90);
}
setTimeout(typeEffect, 2200);

/* ────────────────────────────────────────
   INTERSECTION OBSERVER — SCROLL REVEALS
──────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  // Don't re-observe hero elements (handled by loader)
  if (!el.closest('#hero')) revealObserver.observe(el);
});

/* ────────────────────────────────────────
   COUNTER ANIMATIONS (About Stats)
──────────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const startTime = performance.now();

  function update(time) {
    const elapsed = time - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out expo
    const eased = 1 - Math.pow(2, -10 * progress);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

/* ────────────────────────────────────────
   SKILL BARS ANIMATION
──────────────────────────────────────── */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const w = bar.getAttribute('data-width');
        bar.style.width = w + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-card').forEach(card => skillObserver.observe(card));

/* ────────────────────────────────────────
   PROJECT FILTERING + SEARCH
──────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const searchInput = document.getElementById('project-search');
const noResults = document.getElementById('no-results');

let activeFilter = 'all';
let searchQuery = '';

function applyFilters() {
  let visible = 0;
  projectCards.forEach(card => {
    const cat = card.getAttribute('data-category');
    const title = card.getAttribute('data-title');
    const matchFilter = activeFilter === 'all' || cat === activeFilter;
    const matchSearch = title.includes(searchQuery) ||
      card.textContent.toLowerCase().includes(searchQuery);
    if (matchFilter && matchSearch) {
      card.classList.remove('hidden');
      visible++;
    } else {
      card.classList.add('hidden');
    }
  });
  noResults.style.display = visible === 0 ? 'block' : 'none';
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.getAttribute('data-filter');
    applyFilters();
  });
});

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.toLowerCase().trim();
  applyFilters();
});

/* ────────────────────────────────────────
   TESTIMONIALS CAROUSEL
──────────────────────────────────────── */
const track = document.getElementById('testimonials-track');
const slides = track.querySelectorAll('.testimonial-slide');
const dotsContainer = document.getElementById('t-dots');
const totalSlides = slides.length;
let currentSlide = 0;
let autoSlideTimer;

// Build dots
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.classList.add('t-dot');
  if (i === 0) dot.classList.add('active');
  dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function goToSlide(index) {
  currentSlide = (index + totalSlides) % totalSlides;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dotsContainer.querySelectorAll('.t-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
  resetAutoSlide();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoSlide() { autoSlideTimer = setInterval(nextSlide, 5000); }
function resetAutoSlide() { clearInterval(autoSlideTimer); startAutoSlide(); }

document.getElementById('t-next').addEventListener('click', () => goToSlide(currentSlide + 1));
document.getElementById('t-prev').addEventListener('click', () => goToSlide(currentSlide - 1));

// Touch/swipe support
let touchStartX = 0;
track.addEventListener('touchstart', e => touchStartX = e.touches[0].clientX, { passive: true });
track.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
});

startAutoSlide();

/* ────────────────────────────────────────
   CONTACT FORM VALIDATION
──────────────────────────────────────── */
const form = document.getElementById('contact-form');
const fields = {
  name:    { el: document.getElementById('name'),    err: document.getElementById('name-error') },
  email:   { el: document.getElementById('email'),   err: document.getElementById('email-error') },
  subject: { el: document.getElementById('subject'), err: document.getElementById('subject-error') },
  message: { el: document.getElementById('message'), err: document.getElementById('message-error') },
};
const submitBtn   = document.getElementById('submit-btn');
const submitText  = document.getElementById('submit-text');
const submitLoad  = document.getElementById('submit-loading');
const formSuccess = document.getElementById('form-success');
const formError   = document.getElementById('form-error');

function setError(field, msg) {
  field.el.classList.add('invalid');
  field.err.textContent = msg;
}
function clearError(field) {
  field.el.classList.remove('invalid');
  field.err.textContent = '';
}

function validateField(key) {
  const f = fields[key];
  const val = f.el.value.trim();
  if (!val) {
    setError(f, 'This field is required.'); return false;
  }
  if (key === 'email') {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(val)) { setError(f, 'Please enter a valid email address.'); return false; }
  }
  if (key === 'message' && val.length < 20) {
    setError(f, 'Please write at least 20 characters.'); return false;
  }
  clearError(f); return true;
}

// Live validation on blur
Object.keys(fields).forEach(key => {
  fields[key].el.addEventListener('blur', () => validateField(key));
  fields[key].el.addEventListener('input', () => {
    if (fields[key].el.classList.contains('invalid')) validateField(key);
  });
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formSuccess.style.display = 'none';
  formError.style.display = 'none';

  const valid = Object.keys(fields).map(validateField).every(Boolean);

  if (!valid) {
    formError.style.display = 'flex';
    return;
  }

  // Simulate sending (no backend)
  submitBtn.disabled = true;
  submitText.style.display = 'none';
  submitLoad.style.display = 'inline';

  await new Promise(r => setTimeout(r, 1800)); // simulate async

  submitBtn.disabled = false;
  submitText.style.display = 'inline';
  submitLoad.style.display = 'none';

  form.reset();
  Object.keys(fields).forEach(key => clearError(fields[key]));
  formSuccess.style.display = 'flex';

  setTimeout(() => { formSuccess.style.display = 'none'; }, 6000);
});

/* ────────────────────────────────────────
   SECTION TRANSITION ANIMATION
   (subtle scale + fade for section headers)
──────────────────────────────────────── */
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.setProperty('--visible', '1');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(s => sectionObserver.observe(s));

/* ────────────────────────────────────────
   FLOATING SOCIAL — show on scroll
──────────────────────────────────────── */
const floatingSocial = document.querySelector('.floating-social');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    floatingSocial.style.opacity = '1';
    floatingSocial.style.transform = 'translateX(0)';
  } else {
    floatingSocial.style.opacity = '0';
    floatingSocial.style.transform = 'translateX(-10px)';
  }
}, { passive: true });

// Initial state
floatingSocial.style.opacity = '0';
floatingSocial.style.transform = 'translateX(-10px)';
floatingSocial.style.transition = 'opacity 0.4s ease, transform 0.4s ease';