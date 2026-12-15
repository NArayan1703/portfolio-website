// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinksContainer = document.getElementById('nav-links');

if (navToggle && navLinksContainer) {
  const closeMobileMenu = () => {
    navLinksContainer.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.textContent = 'Menu';
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.textContent = isOpen ? 'Close' : 'Menu';
  });

  navLinksContainer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  document.addEventListener('click', (e) => {
    if (navLinksContainer.classList.contains('open') && !e.target.closest('nav')) {
      closeMobileMenu();
    }
  });
}

// Progressive scroll reveal without hiding above-the-fold or crawler content
const fadeEls = document.querySelectorAll('.fade-up');
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-anim');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });

  fadeEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add('visible');
    } else {
      observer.observe(el);
    }
  });
}

// Nav active state
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });
  navLinks.forEach((a) => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
}, { passive: true });

// Formspree AJAX submission
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (form && statusEl && submitBtn) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        statusEl.className = 'form-status success';
        statusEl.textContent = '✓ Message sent! I\'ll get back to you soon.';
        form.reset();
        submitBtn.textContent = 'Send Message →';
        submitBtn.disabled = false;
      } else {
        const data = await res.json();
        throw new Error(data.errors ? data.errors.map((err) => err.message).join(', ') : 'Submission failed.');
      }
    } catch (err) {
      statusEl.className = 'form-status error';
      statusEl.textContent = '✗ ' + (err.message || 'Something went wrong. Please try emailing me directly.');
      submitBtn.textContent = 'Send Message →';
      submitBtn.disabled = false;
    }
  });
}
