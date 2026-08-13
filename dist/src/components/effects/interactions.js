import { soundManager } from '../../utils/soundManager.js';
export function initTiltCards(scope = document) {
  if (innerWidth < 900 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  scope.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => { const r = card.getBoundingClientRect(); const x = (event.clientX - r.left) / r.width - .5; const y = (event.clientY - r.top) / r.height - .5; card.style.setProperty('--rx', `${-y * 7}deg`); card.style.setProperty('--ry', `${x * 7}deg`); card.style.setProperty('--mx', `${(x + .5) * 100}%`); card.style.setProperty('--my', `${(y + .5) * 100}%`); });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });
}
export function initMagneticButtons(scope = document) {
  scope.querySelectorAll('.button').forEach((button) => {
    button.addEventListener('pointerenter', () => soundManager.play('hover'));
    button.addEventListener('click', () => soundManager.play('click'));
    if (innerWidth < 900) return;
    button.addEventListener('pointermove', (event) => { const r = button.getBoundingClientRect(); button.style.setProperty('--bx', `${(event.clientX - r.left - r.width / 2) * .12}px`); button.style.setProperty('--by', `${(event.clientY - r.top - r.height / 2) * .12}px`); });
    button.addEventListener('pointerleave', () => { button.style.setProperty('--bx', '0px'); button.style.setProperty('--by', '0px'); });
  });
}
export function initRevealObserver(scope = document) {
  const items = scope.querySelectorAll('.reveal-on-scroll');
  if (!items.length) return;
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .18 });
  items.forEach((item) => observer.observe(item));
}
