import { initScene } from './scene.js';
import './style.css';

// ========== INIT THREE.JS ==========
initScene();

// ========== TYPING EFFECT ==========
const typingLines = [
  'Full-Stack Developer',
  'Android Engineer',
  'Spring Boot Specialist',
  'Hackathon Champion',
  'Problem Solver',
];

const typingEl = document.querySelector('.typing-text');
let lineIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 80;

function typeEffect() {
  const currentLine = typingLines[lineIndex];

  if (isDeleting) {
    typingEl.textContent = currentLine.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 40;
  } else {
    typingEl.textContent = currentLine.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 80;
  }

  if (!isDeleting && charIndex === currentLine.length) {
    isDeleting = true;
    typeSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    lineIndex = (lineIndex + 1) % typingLines.length;
    typeSpeed = 500; // Pause before next line
  }

  setTimeout(typeEffect, typeSpeed);
}

setTimeout(typeEffect, 2000);

// ========== COUNTER ANIMATION ==========
function animateCounters() {
  const counters = document.querySelectorAll('.stat-value[data-count]');
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute('data-count'));
    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

setTimeout(animateCounters, 2500);

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll('.reveal-element');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ========== SKILL BAR ANIMATION ==========
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const level = entry.target.getAttribute('data-level');
        entry.target.style.width = level + '%';
      }
    });
  },
  { threshold: 0.5 }
);

skillFills.forEach((fill) => skillObserver.observe(fill));

// ========== ACTIVE NAV LINK ==========
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('data-section') === id);
        });
      }
    });
  },
  {
    threshold: 0.3,
    rootMargin: '-80px 0px -50% 0px',
  }
);

sections.forEach((section) => navObserver.observe(section));

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile menu if open
      document.getElementById('mobile-nav-overlay').classList.remove('active');
      document.getElementById('menu-toggle').classList.remove('active');
    }
  });
});

// ========== MOBILE MENU ==========
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav-overlay');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  mobileNav.classList.toggle('active');
});

// ========== NAV BACKGROUND ON SCROLL ==========
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  if (window.scrollY > 100) {
    nav.style.background = 'rgba(3, 0, 20, 0.95)';
  } else {
    nav.style.background = 'linear-gradient(180deg, rgba(3, 0, 20, 0.95) 0%, transparent 100%)';
  }
});

// ========== GLITCH EFFECT ON HOVER FOR SECTION TITLES ==========
document.querySelectorAll('.section-title').forEach((title) => {
  title.addEventListener('mouseenter', () => {
    title.style.animation = 'none';
    void title.offsetWidth; // Trigger reflow
    title.style.animation = '';
  });
});

console.log('%c[SYSTEM] Portfolio initialized successfully', 'color: #00f0ff; font-family: monospace;');
console.log('%c[SYSTEM] Welcome to Pavan Balpande\'s digital space', 'color: #b300ff; font-family: monospace;');
