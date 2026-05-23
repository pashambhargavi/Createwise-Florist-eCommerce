/* =============================================
   FLORISTA — Main JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ──────────────────────
  const nav = document.getElementById('nav');
  const handleNavScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // ── Mobile hamburger ──────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // ── Smooth scroll for anchor links ───────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Scroll reveal ─────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('in-view');
        }, entry.target.dataset.delay || 0);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Apply reveal to sections and cards
  const revealTargets = document.querySelectorAll(
    '.occasion-card, .product-card, .feature-card, .testimonial-card, .section-header, .hero__stats, .newsletter__inner > *, .why-us__inner > *'
  );
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.dataset.delay = (i % 4) * 80;
    revealObserver.observe(el);
  });

  // ── Product tabs ──────────────────────────────
  const tabs = document.querySelectorAll('.products__tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('products__tab--active'));
      tab.classList.add('products__tab--active');
      // Animate products grid on tab switch
      const grid = document.querySelector('.products__grid');
      grid.style.opacity = '0';
      grid.style.transform = 'translateY(12px)';
      setTimeout(() => {
        grid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        grid.style.opacity = '1';
        grid.style.transform = 'translateY(0)';
      }, 100);
    });
  });

  // ── Wishlist toggle ───────────────────────────
  document.querySelectorAll('.product-card__wishlist').forEach(btn => {
    btn.addEventListener('click', () => {
      const svg = btn.querySelector('svg path');
      if (btn.dataset.active === 'true') {
        btn.dataset.active = 'false';
        svg.setAttribute('fill', 'none');
        svg.parentElement.style.color = '';
        btn.style.color = '';
      } else {
        btn.dataset.active = 'true';
        svg.setAttribute('fill', '#d94057');
        svg.parentElement.style.color = '#d94057';
        btn.style.color = '#d94057';
        // Little bounce
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => { btn.style.transform = ''; }, 200);
      }
    });
  });

  // ── Add to cart button ────────────────────────
  document.querySelectorAll('.product-card .btn--primary').forEach(btn => {
    btn.addEventListener('click', () => {
      const orig = btn.textContent;
      btn.textContent = '✓ Added!';
      btn.style.background = '#4a7c59';
      btn.style.borderColor = '#4a7c59';
      btn.disabled = true;
      // Update cart count
      const cartCount = document.querySelector('.nav__cart-count');
      if (cartCount) {
        const current = parseInt(cartCount.textContent) || 0;
        cartCount.textContent = current + 1;
        cartCount.style.transform = 'scale(1.4)';
        setTimeout(() => { cartCount.style.transform = ''; }, 300);
      }
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
      }, 2000);
    });
  });

  // ── Newsletter form ───────────────────────────
  const form = document.getElementById('newsletterForm');
  const success = document.getElementById('nlSuccess');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('nl-name').value.trim();
      const email = document.getElementById('nl-email').value.trim();
      if (!name || !email) return;
      // Simulate API call
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Joining...';
      btn.disabled = true;
      setTimeout(() => {
        form.style.display = 'none';
        success.classList.add('show');
      }, 1000);
    });
  }

  // ── Back to top ───────────────────────────────
  const btt = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btt.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btt.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Parallax hero bg ──────────────────────────
  const heroBg = document.querySelector('.hero__bg-pattern');
  window.addEventListener('scroll', () => {
    if (heroBg) {
      heroBg.style.transform = `translateY(${window.scrollY * 0.25}px)`;
    }
  }, { passive: true });

  // ── Occasion card hover ripple ────────────────
  document.querySelectorAll('.occasion-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.cursor = 'pointer';
    });
  });

  // ── Testimonials auto-highlight ───────────────
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  if (testimonialCards.length > 1) {
    let current = 0;
    setInterval(() => {
      testimonialCards[current].style.transform = '';
      current = (current + 1) % testimonialCards.length;
    }, 4000);
  }

  console.log('%c🌹 Florista — Blooms That Speak Every Emotion', 'color: #d94057; font-size: 14px; font-weight: bold;');
});
