import { navigation, systemMessages } from '../data/comedyData.js';
import { soundManager } from '../utils/soundManager.js';

export const root = document.querySelector('#root');
export const $ = (selector, scope = document) => scope.querySelector(selector);
export const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

export function navbar(currentPage) {
  return `
    <nav class="navbar" aria-label="Main navigation">
      <button class="brand glitch-mini" data-page="home" aria-label="Go to UselessAI home">USELESS<span>AI™</span></button>
      <div class="nav-links">
        ${navigation.map((item) => `<button class="nav-button ${currentPage === item.id ? 'active' : ''}" data-page="${item.id}">${item.label}</button>`).join('')}
      </div>
      <button class="core-status status-joke" aria-label="System status">● USELESSAI CORE ONLINE</button>
    </nav>`;
}

export function soundToggle() {
  return `<button class="sound-toggle" id="soundToggle" aria-label="Toggle sound">${soundManager.isMuted() ? '🔇 MUTED' : '🔊 SOUND ON'}</button>`;
}

export function bindSoundToggle() {
  $('#soundToggle')?.addEventListener('click', () => {
    const muted = soundManager.toggle();
    $('#soundToggle').textContent = muted ? '🔇 MUTED' : '🔊 SOUND ON';
    if (!muted) soundManager.play('boot');
  });
}

export function footer() {
  return `
    <footer class="site-footer reveal-on-scroll">
      <strong>USELESSAI™</strong>
      <p>Artificial Intelligence for Problems That Don't Exist.</p>
      <p>© 2026 UselessAI™</p>
      <p class="mono">SYSTEM IDLE // Not responsible for incorrect mathematics, temporal confusion, premium arithmetic disappointment, or unnecessary confidence.</p>
    </footer>`;
}

export function systemLog() {
  return `
    <aside class="glass system-log scanline" aria-live="polite">
      <p class="eyebrow">Live System Log</p>
      ${systemMessages.slice(0, 7).map((message) => `<p class="mono">&gt; ${message}</p>`).join('')}
      <div class="data-stream mono"><span>NODE_07 ONLINE</span><span>NODE_08 THINKING</span><span>NODE_09 CONFUSED</span><span>LATENCY 0.002ms</span></div>
      <div class="metrics-mini">
        <span>Neural Confidence <b>99.97%</b></span>
        <span>Actual Accuracy <b>¯\\_(ツ)_/¯</b></span>
      </div>
    </aside>`;
}

export function resultCard(title, body, className = '') {
  return `
    <section class="glass glow result-card ${className}" aria-live="polite">
      <p class="eyebrow">Result Analysis</p>
      <h2 class="result-title">${title}</h2>
      ${body}
    </section>`;
}

export function progressSequence(container, title, stages, onComplete, options = {}) {
  container.innerHTML = `
    <section class="glass glow processor cinematic-mode ${options.temporal ? 'temporal-mode' : ''}" role="status" aria-live="polite">
      <div class="processor-visual">${options.temporal ? '<div class="radar"><span></span><i></i></div>' : '<div class="math-orb"><span></span><span></span><span></span></div>'}</div>
      <p class="eyebrow">${title}</p>
      <div class="progress-shell"><div class="progress-bar" style="width: 0%"></div></div>
      <p class="mono progress-readout">0% complete · confidence 100%</p>
      <div class="stage-list">
        ${stages.map((stage) => `<p class="stage mono">○ ${stage}</p>`).join('')}
      </div>
    </section>`;

  let current = 0;
  const timer = setInterval(() => {
    current += 1;
    const percent = Math.round((current / stages.length) * 100);
    $('.progress-bar', container).style.width = `${percent}%`;
    $('.progress-readout', container).textContent = `${percent}% complete · confidence ${Math.max(4, 100 - percent)}%`;
    $$('.stage', container).forEach((stage, index) => {
      if (index < current) {
        stage.classList.add('complete');
        stage.textContent = `✓ ${stages[index]}`;
      }
    });
    if (current === 1) soundManager.play('processing');
    if (current === Math.ceil(stages.length * .7)) soundManager.play(options.temporal ? 'scan' : 'error');
    if (current >= stages.length) {
      clearInterval(timer);
      setTimeout(onComplete, 520);
    }
  }, 520);
}
