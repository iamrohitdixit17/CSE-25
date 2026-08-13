import { $, $$, progressSequence, resultCard } from '../components/ui.js';
import { badMath } from '../utils/generators.js';
import { soundManager } from '../utils/soundManager.js';

let expression = '';
const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', '0', 'C', '=', '+'];

export function scamCalculator(container) {
  container.innerHTML = `
    <section class="glass tool-panel hologram-panel scanline">
      <p class="eyebrow">Premium Arithmetic Interface</p>
      <h2>SCAM CALCULATOR™</h2>
      <div class="calculator-display mono" aria-live="polite">${expression || '0'}</div>
      <div class="calculator-grid" aria-label="Calculator keypad">
        ${keys.map((key) => `<button class="button calc-key" aria-label="Calculator ${key}">${key}</button>`).join('')}
      </div>
    </section>`;

  $$('.calc-key', container).forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.textContent;
      if (key === 'C') expression = '';
      else if (key === '=' && expression.trim()) return analyze(container);
      else if (key !== '=') expression += ` ${key} `;
      scamCalculator(container);
    });
  });
}

function analyze(container) {
  const normalized = expression.replace(/\s/g, '');
  progressSequence(container, 'ANALYZING EXPRESSION', [
    'PARSING EXPRESSION...',
    'BUILDING MATHEMATICAL GRAPH...',
    'CONSULTING 7,293,291 FAKE EQUATIONS...',
    normalized === '1+1' ? 'ESCALATING DANGEROUSLY PRIMITIVE EQUATION...' : 'VERIFYING LOGICAL CONSISTENCY...',
    'CROSS-VALIDATING AGAINST 4,821 MATHEMATICAL MODELS...',
    'WARNING: MATHEMATICS REFUSED TO COOPERATE.',
    normalized === '2+2' ? 'THIS PROBLEM HAS BEEN CLASSIFIED AS DANGEROUSLY SIMPLE.' : 'DETERMINING WHETHER REALITY CAN BE OVERRIDDEN...',
  ], () => showPaywall(container));
}

function showPaywall(container) {
  container.innerHTML = `
    <section class="glass glow payment-card">
      <p class="eyebrow">Payment Simulation™</p>
      <h2>PREMIUM CALCULATION REQUIRED</h2>
      <p>Your free mathematical computation has expired.</p>
      <div class="metric featured"><span>Premium Mathematics™</span><strong>₹199 / 3 months</strong></div>
      <p class="disclaimer">No real payment processing. Do not enter card numbers, UPI IDs, OTPs, bank credentials, or common sense.</p>
      <button class="button primary" id="upgradeMath">Upgrade My Mathematics</button>
    </section>`;
  $('#upgradeMath', container).addEventListener('click', () => {
    progressSequence(container, 'SECURE PAYMENT INITIALIZING', [
      'Connecting to Bank of Mathematics...',
      'Authenticating imaginary customer...',
      'Verifying absolutely no payment information...',
      'Charging ₹199...',
      'Congratulations. You have successfully paid absolutely nothing.',
    ], () => showResult(container));
  });
}

function showResult(container) {
  const answer = badMath(expression);
  soundManager.play(answer === '4' ? 'meme' : 'result');
  document.body.classList.add('screen-pulse');
  setTimeout(() => document.body.classList.remove('screen-pulse'), 650);
  container.innerHTML = resultCard('RESULT VERIFIED', `
    <p class="eyebrow">Major scientific discovery</p>
    <div class="equation-reveal mono"><span>${expression}</span><b>=</b></div>
    <div class="giant-answer impact-answer">${answer}</div>
    <div class="particle-burst" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="metric-grid"><div class="metric mono">SCIENTIFIC VALIDITY <strong>0.00%</strong></div><div class="metric mono">CONFIDENCE <strong>99.999%</strong></div><div class="metric mono">USEFULNESS <strong>NEGATIVE</strong></div><div class="metric mono">MATHEMATICAL INTEGRITY <strong>QUESTIONABLE</strong></div></div>
    <p class="hero-subtitle">Premium calculation completed successfully.</p>
    <p class="disclaimer">Premium results may be mathematically different from reality.</p>
    <button class="button secondary" id="scamAgain">Scam Again</button>`);
  $('#scamAgain', container).addEventListener('click', () => { expression = ''; scamCalculator(container); });
}
