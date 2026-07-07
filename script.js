document.addEventListener('DOMContentLoaded', () => {

  // ===== Active page detection =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // ===== Navbar scroll effect =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===== Hamburger / Mobile overlay =====
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobileOverlay');
  const closeBtn = document.getElementById('mobileClose');

  function openMobile() {
    hamburger.classList.add('active');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobile() {
    hamburger.classList.remove('active');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', openMobile);
  closeBtn?.addEventListener('click', closeMobile);
  document.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
    link.addEventListener('click', closeMobile);
  });

  // ===== Hero typing (index page only) =====
  const heroHighlight = document.querySelector('.hero-highlight');
  if (heroHighlight) {
    const phrases = [
      "that don't feel like templates",
      "light, animated, and fast",
      "built with care and code"
    ];
    let idx = 0, charIdx = 0, deleting = false, paused = false, tid = null;

    function typeLoop() {
      if (paused) return;
      const phrase = phrases[idx];
      charIdx = deleting ? charIdx - 1 : charIdx + 1;
      const text = phrase.substring(0, charIdx);
      heroHighlight.innerHTML = text + '<span class="hero-cursor">|</span>';

      if (!deleting && charIdx === phrase.length) {
        paused = true;
        clearTimeout(tid);
        tid = setTimeout(() => { paused = false; deleting = true; typeLoop(); }, 2000);
        return;
      }
      if (deleting && charIdx === 0) {
        deleting = false;
        idx = (idx + 1) % phrases.length;
      }
      clearTimeout(tid);
      tid = setTimeout(typeLoop, deleting ? 28 : 50);
    }
    heroHighlight.innerHTML = '';
    setTimeout(typeLoop, 600);

    const s = document.createElement('style');
    s.textContent = `.hero-cursor{display:inline-block;font-weight:300;color:var(--violet);animation:blink 0.8s step-end infinite}@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`;
    document.head.appendChild(s);
  }

  // ===== Scroll reveal =====
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-up').forEach(el => revealObserver.observe(el));

  // ===== Skill bars =====
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const w = bar.dataset.width;
        if (w) bar.style.width = w + '%';
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.skill-fill').forEach(bar => skillObserver.observe(bar));

  // ===== Counters =====
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        if (el.dataset.symbol === 'true') {
          el.textContent = target + suffix;
        } else {
          let current = 0;
          const steps = Math.min(30, target);
          const stepVal = Math.max(1, Math.floor(target / steps));
          const timer = setInterval(() => {
            current += stepVal;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current + suffix;
          }, Math.floor(1200 / steps));
        }
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

  // ===== Contact form =====
  document.getElementById('contactForm')?.addEventListener('submit', () => {
    // Formspree handles the submission — redirects to thank-you page
  });

});
