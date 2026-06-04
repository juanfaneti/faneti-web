/* ====================================================
   FANETI — main.js
   ==================================================== */

// ─── Footer year ─────────────────────────────────────
document.getElementById('footer-year').textContent = new Date().getFullYear();

// ─── Navbar scroll shadow ─────────────────────────────
const navbar = document.getElementById('navbar');
function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
  backToTop.classList.toggle('visible', window.scrollY > 400);
  highlightNav();
}
window.addEventListener('scroll', onScroll, { passive: true });

// ─── Mobile burger menu ───────────────────────────────
const burgerBtn = document.getElementById('burger-btn');
const navMenu   = document.getElementById('nav-menu');

burgerBtn.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  burgerBtn.setAttribute('aria-expanded', isOpen);
  burgerBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});

// Close on nav-link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    burgerBtn.setAttribute('aria-label', 'Abrir menú');
  });
});

// ─── Active nav link on scroll ───────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function highlightNav() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

// ─── Back to top ──────────────────────────────────────
const backToTop = document.getElementById('back-to-top');
backToTop.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Scroll fade-in animations ────────────────────────
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const fadeTargets = [
    '.service-card',
    '.feature',
    '.section-header',
    '.why-us__text',
    '.contact-form',
    '.contact-info',
  ];
  fadeTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => el.classList.add('fade-in'));
  });

  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ─── Contact form validation ──────────────────────────
const form      = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formSuccess = document.getElementById('form-success');

const rules = {
  name:    { required: true, minLength: 2, msg: 'Por favor, introduce tu nombre completo.' },
  email:   { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, msg: 'Introduce un correo electrónico válido.' },
  service: { required: true, msg: 'Selecciona el servicio que te interesa.' },
  message: { required: true, minLength: 10, msg: 'Describe brevemente tu proyecto (mínimo 10 caracteres).' },
};

function validateField(field) {
  const rule = rules[field.name];
  if (!rule) return true;
  const value = field.value.trim();
  const errorEl = document.getElementById(`${field.name}-error`);

  let error = '';
  if (rule.required && !value) error = rule.msg;
  else if (rule.minLength && value.length < rule.minLength) error = rule.msg;
  else if (rule.pattern && !rule.pattern.test(value)) error = rule.msg;

  field.classList.toggle('is-error', !!error);
  if (errorEl) errorEl.textContent = error;
  return !error;
}

// Validate on blur
Object.keys(rules).forEach(name => {
  const field = form.elements[name];
  if (field) field.addEventListener('blur', () => validateField(field));
});

form.addEventListener('submit', async e => {
  e.preventDefault();

  let valid = true;
  Object.keys(rules).forEach(name => {
    const field = form.elements[name];
    if (field && !validateField(field)) valid = false;
  });

  if (!valid) {
    const firstError = form.querySelector('.is-error');
    if (firstError) firstError.focus();
    return;
  }

  submitBtn.classList.add('btn--loading');
  submitBtn.disabled = true;

  try {
    const data = new FormData(form);
    const res  = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: data,
    });
    const json = await res.json();

    if (json.success) {
      form.reset();
      formSuccess.hidden = false;
      formSuccess.focus();
      setTimeout(() => { formSuccess.hidden = true; }, 6000);
    } else {
      throw new Error(json.message || 'Error al enviar');
    }
  } catch {
    alert('Ha ocurrido un error al enviar el formulario. Por favor inténtalo de nuevo o contáctanos por WhatsApp.');
  } finally {
    submitBtn.classList.remove('btn--loading');
    submitBtn.disabled = false;
  }
});
