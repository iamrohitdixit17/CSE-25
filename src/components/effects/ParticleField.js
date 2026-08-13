export function particleField() { return '<canvas class="particle-field" aria-hidden="true"></canvas>'; }
export function initParticleField(root = document) {
  const canvas = root.querySelector('.particle-field');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const ctx = canvas.getContext('2d');
  let raf; let mouseX = 0; let mouseY = 0;
  const particles = Array.from({ length: innerWidth < 700 ? 26 : 68 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .4, vx: (Math.random() - .5) * .00018, vy: (Math.random() - .5) * .00015, a: Math.random() * .35 + .08 }));
  const resize = () => { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; canvas.style.width = '100%'; canvas.style.height = '100%'; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); };
  const pointer = (event) => { mouseX = (event.clientX / innerWidth - .5) * 14; mouseY = (event.clientY / innerHeight - .5) * 14; };
  const draw = () => { ctx.clearRect(0, 0, innerWidth, innerHeight); for (const p of particles) { p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1; ctx.beginPath(); ctx.fillStyle = `rgba(125, 211, 252, ${p.a})`; ctx.arc(p.x * innerWidth + mouseX, p.y * innerHeight + mouseY, p.r, 0, Math.PI * 2); ctx.fill(); } raf = requestAnimationFrame(draw); };
  resize(); addEventListener('resize', resize); addEventListener('pointermove', pointer, { passive: true }); draw();
  return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', pointer); };
}
