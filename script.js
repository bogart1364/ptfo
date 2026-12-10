// ============================================
// LOADER
// ============================================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('loaded');
    document.body.classList.add('loaded');
  }, 400);
});

// Fallback: force hide loader if something goes wrong
setTimeout(() => {
  const loader = document.getElementById('loader');
  if (loader && !loader.classList.contains('loaded')) {
    loader.classList.add('loaded');
    document.body.classList.add('loaded');
  }
}, 1800);

// ============================================
// PARTICLES
// ============================================
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.1;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(107, 115, 255, ${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.min(80, Math.floor(window.innerWidth / 15));
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}
initParticles();

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  // Draw connections
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(107, 115, 255, ${0.06 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ============================================
// MENU TOGGLE
// ============================================
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav?.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(!!isOpen));
});

const navLinks = document.querySelectorAll('.main-nav a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (mainNav?.classList.contains('open')) {
      mainNav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    }
  });
});

// ============================================
// TYPEWRITER EFFECT
// ============================================
const typewriter = document.querySelector('.typewriter');
if (typewriter) {
  const text = typewriter.getAttribute('data-text');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && text) {
    typewriter.setAttribute('aria-label', text);
    typewriter.textContent = '';
    let i = 0;
    const type = () => {
      if (i < text.length) {
        typewriter.textContent += text.charAt(i++);
        setTimeout(type, 14);
      }
    };
    setTimeout(type, 500);
    // Safety net: never leave the hero text incomplete
    setTimeout(() => { typewriter.textContent = text; i = text.length; }, 3500);
  }
}

// ============================================
// GLITCH EFFECT
// ============================================
const glitch = document.querySelector('.glitch');
if (glitch) {
  setInterval(() => {
    glitch.classList.add('glitching');
    setTimeout(() => glitch.classList.remove('glitching'), 200);
  }, 4000);
}

// ============================================
// SCROLL REVEAL
// ============================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = entry.target.style.getPropertyValue('--i') || 0;
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// COUNTER ANIMATION
// ============================================
const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseFloat(entry.target.getAttribute('data-target'));
      const isDecimal = target % 1 !== 0;
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;

        if (isDecimal) {
          entry.target.textContent = current.toFixed(1);
        } else {
          entry.target.textContent = Math.floor(current);
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          if (isDecimal) {
            entry.target.textContent = target.toFixed(1);
          } else {
            entry.target.textContent = target;
          }
        }
      }
      requestAnimationFrame(updateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

// ============================================
// MAGNETIC EFFECT
// ============================================
const magneticElements = document.querySelectorAll('.magnetic');
magneticElements.forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0, 0)';
  });
});

// ============================================
// SMOOTH SCROLL FOR NAV
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (!href || href.length < 2) return;
    let target = null;
    try { target = document.querySelector(href); } catch (_) { return; }
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================
// HEADER SCROLL EFFECT
// ============================================
const header = document.querySelector('.site-header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});

// ============================================
// PARALLAX ON HERO
// ============================================
const heroImage = document.querySelector('.hero-image-wrap');
const heroCopy = document.querySelector('.hero-copy');
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  if (heroImage && scrolled < window.innerHeight) {
    heroImage.style.transform = `translateY(${scrolled * 0.15}px)`;
    heroCopy.style.transform = `translateY(${scrolled * 0.08}px)`;
  }
});

// ============================================
// CONTACT FORM (sent through FormSubmit)
// ============================================
const contactFormEl = document.querySelector('.contact-form');
if (contactFormEl) {
  const status = document.createElement('p');
  status.className = 'form-status';
  status.setAttribute('role', 'status');
  contactFormEl.appendChild(status);
  contactFormEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactFormEl.querySelector('button[type="submit"]');
    btn.disabled = true;
    status.textContent = 'Sending...';
    const data = Object.fromEntries(new FormData(contactFormEl).entries());
    try {
      const res = await fetch('https://formsubmit.co/ajax/Ali.peirovii@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: 'New message from your portfolio', _captcha: 'false' })
      });
      const out = await res.json();
      if (!res.ok || String(out.success) !== 'true') throw new Error('send failed');
      status.textContent = 'Thanks, your message was sent.';
      contactFormEl.reset();
    } catch (_) {
      status.textContent = 'The message could not be sent. Please email Ali.peirovii@gmail.com directly.';
    }
    btn.disabled = false;
  });
}
