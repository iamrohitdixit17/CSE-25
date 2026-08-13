export function cursorGlow() { return '<div class="cursor-glow" aria-hidden="true"></div>'; }
export function initCursorGlow() {
  const glow = document.querySelector('.cursor-glow');
  if (!glow || innerWidth < 900 || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, raf;
  const pointer = (event) => { tx = event.clientX; ty = event.clientY; document.documentElement.style.setProperty('--cursor-x', `${tx}px`); document.documentElement.style.setProperty('--cursor-y', `${ty}px`); };
  const loop = () => { x += (tx - x) * .12; y += (ty - y) * .12; glow.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`; raf = requestAnimationFrame(loop); };
  addEventListener('pointermove', pointer, { passive: true }); loop();
  return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', pointer); };
}
