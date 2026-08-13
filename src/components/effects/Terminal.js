export function terminal(lines = []) { return `<div class="terminal scanline" aria-live="polite" data-lines='${JSON.stringify(lines)}'></div>`; }
export function initTerminal(scope = document) {
  const terminals = [...scope.querySelectorAll('.terminal')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  terminals.forEach((term) => { const lines = JSON.parse(term.dataset.lines || '[]'); if (reduce) { term.innerHTML = lines.map((line) => `<p>&gt; ${line}</p>`).join(''); return; } let i = 0; const tick = () => { if (i >= lines.length) return; term.insertAdjacentHTML('beforeend', `<p>&gt; ${lines[i++]}</p>`); setTimeout(tick, 170); }; tick(); });
}
