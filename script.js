const root = document.documentElement;
const body = document.body;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const navLinks = [...document.querySelectorAll('.menu a')];

const immersiveStyles = document.createElement('link');
immersiveStyles.rel = 'stylesheet';
immersiveStyles.href = 'immersive.css';
const usabilityStyles = document.createElement('link');
usabilityStyles.rel = 'stylesheet';
usabilityStyles.href = 'usability.css';
const brandSystemStyles = document.createElement('link');
brandSystemStyles.rel = 'stylesheet';
brandSystemStyles.href = 'brand-system.css';
document.head.append(immersiveStyles, usabilityStyles, brandSystemStyles);
body.insertAdjacentHTML('afterbegin', '<div class="ambient-grain" aria-hidden="true"></div>');

navLinks.forEach((link, index) => { link.dataset.index = String(index + 1).padStart(2, '0'); });

function setMenu(open) {
  if (!menu || !menuToggle) return;
  menu.classList.toggle('open', open);
  body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-hidden', String(!open));
}

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });
  setMenu(false);
}

const hero = document.querySelector('.hero');
if (hero && !prefersReducedMotion && window.matchMedia('(pointer:fine)').matches) {
  let frame;
  hero.addEventListener('pointermove', (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      hero.style.setProperty('--mouse-x', `${x * 9}px`);
      hero.style.setProperty('--mouse-y', `${y * 7}px`);
    });
  });
  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--mouse-x', '0px');
    hero.style.setProperty('--mouse-y', '0px');
  });
}

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealItems = [...document.querySelectorAll('main section:not(.hero), footer')];
  root.classList.add('motion-ready');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: .12 });
  revealItems.forEach((element) => observer.observe(element));
}

function placeholderSubmit(event, message) {
  event.preventDefault();
  event.currentTarget.querySelector('.form-note').textContent = message;
}
const loginForm = document.querySelector('#login-form');
const contactForm = document.querySelector('#contact-form');
if (loginForm) loginForm.addEventListener('submit', (event) => placeholderSubmit(event, 'Demo: el acceso privado se conectará al sistema de miembros.'));
if (contactForm) contactForm.addEventListener('submit', (event) => placeholderSubmit(event, 'Gracias. Este formulario es demostrativo y aún no envía mensajes.'));
document.querySelectorAll('#year').forEach((year) => { year.textContent = new Date().getFullYear(); });
