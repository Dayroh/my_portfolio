/* =====================================================
   KENNEDY MUUO VICKY — PORTFOLIO SCRIPTS
   script.js
   ===================================================== */

/* ── Loading Screen ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 2200);
});

/* ── AOS Initialisation ── */
AOS.init({
  duration: 700,
  easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  once: true,
  offset: 60,
});

/* ── Sticky Navbar + Active Link Highlighting ── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

const onScroll = () => {
  // Sticky shadow
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link
  let currentId = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) {
      currentId = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentId}`) {
      link.classList.add('active');
    }
  });

  // Scroll-to-top button
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }
};

window.addEventListener('scroll', onScroll, { passive: true });

/* ── Smooth Scroll for Nav Links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();

    // Close mobile nav if open
    const navCollapse = document.getElementById('navMenu');
    if (navCollapse && navCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      bsCollapse && bsCollapse.hide();
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── Scroll-to-top Button ── */
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Skill Progress Bars (trigger on scroll into view) ── */
const fillBars = () => {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60 && !bar.classList.contains('filled')) {
      bar.style.width = bar.dataset.width + '%';
      bar.classList.add('filled');
    }
  });
};

window.addEventListener('scroll', fillBars, { passive: true });
fillBars(); // Run once on load in case already in view

/* ── Typing Effect ── */
const typedEl = document.getElementById('typed-text');
const typedWords = [
  'Responsive Websites',
  'Network Solutions',
  'IT Support Systems',
  'Backend APIs',
  'Real-World Tech',
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

const typeEffect = () => {
  const word = typedWords[wordIndex];

  if (isDeleting) {
    typedEl.textContent = word.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = word.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 55 : 90;

  if (!isDeleting && charIndex === word.length) {
    delay = 1800; // Pause at full word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typedWords.length;
    delay = 350;
  }

  typingTimeout = setTimeout(typeEffect, delay);
};

// Delay start until loader is done
setTimeout(typeEffect, 2400);

/* ── Dark / Light Mode Toggle ── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const htmlEl = document.documentElement;

// Load saved preference
const savedTheme = localStorage.getItem('kmv-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle && themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('kmv-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  if (!themeIcon) return;
  themeIcon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
}

/* ── Contact Form ── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    // Simulate sending — replace with your own form API (e.g. Formspree)
    const btn = contactForm.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin me-2"></i>Sending…';

    setTimeout(() => {
      contactForm.classList.add('d-none');
      if (formSuccess) formSuccess.classList.remove('d-none');
    }, 1800);
  });
}

/* ── Footer Year ── */
const footerYear = document.getElementById('footerYear');
if (footerYear) footerYear.textContent = new Date().getFullYear();

/* ── Cursor sparkle (desktop) ── */
if (window.innerWidth > 768) {
  const sparkles = [];
  const MAX_SPARKS = 8;

  document.addEventListener('mousemove', e => {
    if (Math.random() > 0.3) return; // Throttle

    const spark = document.createElement('div');
    spark.style.cssText = `
      position:fixed;
      left:${e.clientX}px;
      top:${e.clientY}px;
      width:5px;height:5px;
      border-radius:50%;
      background:var(--accent);
      pointer-events:none;
      z-index:9998;
      opacity:0.7;
      transform:translate(-50%,-50%) scale(1);
      transition:opacity 0.6s,transform 0.6s;
    `;
    document.body.appendChild(spark);
    sparkles.push(spark);

    // Animate out
    requestAnimationFrame(() => {
      spark.style.opacity = '0';
      spark.style.transform = 'translate(-50%,-50%) scale(2.5)';
    });

    // Remove
    setTimeout(() => {
      spark.remove();
      const idx = sparkles.indexOf(spark);
      if (idx > -1) sparkles.splice(idx, 1);
    }, 600);

    // Cap
    if (sparkles.length > MAX_SPARKS) {
      const old = sparkles.shift();
      old && old.remove();
    }
  });
}
