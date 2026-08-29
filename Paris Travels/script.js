/* ================================================
   LUMIÈRE PARIS — JavaScript
   Navigation, Scroll Animations, Form Handling
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll behaviour ----
  const navbar = document.getElementById('navbar');

  const updateNavbar = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // ---- Reveal on scroll (IntersectionObserver) ----
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once visible, no need to keep observing
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));

  // ---- Parallax on hero image ----
  const heroImg = document.querySelector('.hero-img');

  const heroParallax = () => {
    if (!heroImg) return;
    const scrolled = window.scrollY;
    const rate = scrolled * 0.25;
    heroImg.style.transform = `scale(1.08) translateY(${rate}px)`;
  };

  window.addEventListener('scroll', heroParallax, { passive: true });

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionH = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionH) {
        navAnchors.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === `#${sectionId}`) {
            a.style.color = 'var(--color-gold)';
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  // ---- Contact form submission ----
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const btn = form.querySelector('.btn-primary');
      const originalText = btn.textContent;

      btn.textContent = '✦ Enquiry Sent!';
      btn.style.background = 'var(--color-gold)';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  // ---- Smooth hover lift on experience cards ----
  const expCards = document.querySelectorAll('.exp-card');
  expCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.zIndex = '2';
    });
    card.addEventListener('mouseleave', () => {
      card.style.zIndex = '';
    });
  });

  // ---- Gold shimmer on stat numbers ----
  const statNums = document.querySelectorAll('.stat-num');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => countObserver.observe(el));

  function animateCount(el) {
    const target = el.textContent;
    const numMatch = target.match(/[\d.]+/);
    if (!numMatch) return;

    const endVal = parseFloat(numMatch[0]);
    const suffix = target.replace(/[\d.]+/, '');
    const duration = 1600;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * endVal);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

  // ---- Cursor glow effect on hero ----
  const hero = document.getElementById('hero');
  if (hero) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: absolute;
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%);
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
      transform: translate(-50%, -50%);
      transition: left 0.5s ease, top 0.5s ease;
    `;
    hero.appendChild(glow);

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      glow.style.left = (e.clientX - rect.left) + 'px';
      glow.style.top = (e.clientY - rect.top) + 'px';
    });
  }

  // ---- Mobile hamburger (simple toggle) ----
  const hamburger = document.getElementById('hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      // Simple mobile nav — toggle class on navbar
      navbar.classList.toggle('mobile-open');
    });
  }

  // ---- Gold line shimmer animation on hero cards ----
  const heroDivider = document.querySelector('.hero-divider');
  if (heroDivider) {
    heroDivider.style.background = `linear-gradient(
      to bottom,
      transparent,
      rgba(201,168,76,0.5) 30%,
      rgba(201,168,76,0.5) 70%,
      transparent
    )`;
  }

});
