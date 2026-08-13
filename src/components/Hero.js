import { terminal } from './effects/Terminal.js';
import { telemetry } from './effects/Telemetry.js';

export function hero() {
  return `
    <section class="wrap hero-section hero-depth reveal-on-scroll">
      <div class="hero-copy">
        <p class="eyebrow classified">CLASSIFIED AI RESEARCH FACILITY</p>
        <h1 class="glitch" data-text="USELESSAI™">USELESSAI™</h1>
        <p class="hero-kicker">THE WORLD'S MOST ADVANCED<br>USELESS ARTIFICIAL INTELLIGENCE</p>
        <p class="hero-subtitle">Artificial Intelligence for Problems That Don't Exist — a secret laboratory for extremely overengineered nonsense.</p>
        <div class="hero-actions">
          <button class="button primary enter-lab">ENTER THE LAB</button>
          <button class="button secondary enter-lab">I Have Absolutely No Reason To Be Here</button>
        </div>
      </div>
      <div class="glass command-panel hologram-panel">
        ${terminal(['INITIALIZING USELESSAI CORE', 'LOADING NEURAL NONSENSE', 'CONNECTING TO TEMPORAL DATABASE', 'WARNING: DATABASE DOES NOT EXIST', 'CONTINUING ANYWAY...'])}
        ${telemetry([
          { label: 'USEFULNESS', value: '0.00%', joke: 'This value is surprisingly stable.' },
          { label: 'COMMON SENSE', value: 'OFFLINE', hint: 'Last seen: never.', joke: 'Last seen: never.' },
          { label: 'AI CONFIDENCE', value: '99.99%', joke: 'Confidence and correctness are not legally related.' },
          { label: 'COMPUTE WASTE', value: '1,284%', joke: 'The lab is now warm enough to toast bread.' },
        ])}
      </div>
    </section>`;
}

export function bootOverlay() {
  if (sessionStorage.getItem('uselessai-booted')) return '';
  sessionStorage.setItem('uselessai-booted', 'true');
  return `<div class="boot-overlay" role="status" aria-live="polite"><div class="boot-core mono"><p>INITIALIZING USELESSAI CORE...</p><p>LOADING NEURAL NONSENSE...</p><p>CALIBRATING ABSOLUTELY NOTHING...</p><p>BYPASSING COMMON SENSE...</p><strong>SYSTEM READY</strong></div></div>`;
}
