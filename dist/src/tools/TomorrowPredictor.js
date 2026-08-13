import { $, progressSequence, resultCard } from '../components/ui.js';
import { soundManager } from '../utils/soundManager.js';

export function tomorrowPredictor(container) {
  container.innerHTML = `
    <section class="glass tool-panel hologram-panel temporal-console">
      <p class="eyebrow">Advanced temporal forecasting technology</p>
      <h2>TOMORROW PREDICTION ENGINE™</h2>
      <label class="field"><span>What would you like to know about tomorrow?</span><input class="input" placeholder="Optional, because tomorrow is happening either way" /></label>
      <div class="temporal-preview"><div class="radar small"><span></span><i></i></div><p class="mono">TEMPORAL CHANNEL: CONNECTED<br>DATE OFFSET: +1 DAY<br>CAUSALITY: UNSTABLE<br>FUTURE SIGNAL: DETECTED</p></div><button class="button primary" id="predictTomorrow">Predict Tomorrow</button>
    </section>`;
  $('#predictTomorrow', container).addEventListener('click', () => progressSequence(container, 'TEMPORAL FORECASTING', [
    'Collecting atmospheric data...', 'Analyzing planetary alignment...', 'Scanning 82,391 historical Tuesdays...', 'Training temporal neural network...', 'Training second neural network to verify first neural network...', 'Calculating probability fields...', 'Consulting astronomical databases...', 'Consulting astrology databases...', 'Consulting one suspicious uncle...', 'Running Monte Carlo simulation...', 'Finalizing temporal prediction...',
  ], () => {
    soundManager.play('result');
    container.innerHTML = resultCard('TOMORROW WILL HAPPEN.', `
      <div class="timeline"><span></span><span></span><span></span><span></span></div><div class="giant-answer">99.98%</div>
      <div class="metric-grid">
        ${['CONFIDENCE: 99.98%', 'SCIENTIFICITY: 0.00%', 'USEFULNESS: NEGATIVE', 'Tomorrow will be after today: 100%', 'Probability of tomorrow being tomorrow: 99.4%' ].map((metric) => `<div class="metric mono">${metric}</div>`).join('')}
      </div>
      <p class="hero-subtitle">Our most advanced models agree: Tomorrow is probably tomorrow.</p>`);
  }, { temporal: true }));
}
