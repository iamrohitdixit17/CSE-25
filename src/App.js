import { tools } from './data/comedyData.js';
import { $, $$, bindSoundToggle, footer, navbar, root, soundToggle, systemLog } from './components/ui.js';
import { bootOverlay, hero } from './components/Hero.js';
import { scamCalculator } from './tools/ScamCalculator.js';
import { tomorrowPredictor } from './tools/TomorrowPredictor.js';
import { particleField, initParticleField } from './components/effects/ParticleField.js';
import { cursorGlow, initCursorGlow } from './components/effects/CursorGlow.js';
import { gridBackground } from './components/effects/GridBackground.js';
import { initMagneticButtons, initRevealObserver, initTiltCards } from './components/effects/interactions.js';
import { initTelemetry } from './components/effects/Telemetry.js';
import { initTerminal } from './components/effects/Terminal.js';

let page = 'home';
let activeTool = null;
let cleanupEffects = [];

const toolLaunchers = {
  'scam-calculator': scamCalculator,
  'tomorrow-predictor': tomorrowPredictor,
};

function dashboard() {
  if (activeTool) {
    return `
      <section class="wrap laboratory-layout reveal-on-scroll">
        <button class="button secondary" id="backToLab">← Back to Laboratory</button>
        <div class="tool-grid">
          <div id="toolHost" class="tool-host"></div>
          ${systemLog()}
        </div>
      </section>`;
  }

  return `
    <section class="wrap lab-dashboard reveal-on-scroll">
      <p class="eyebrow">AI Control Room // Two Tool Deployment</p>
      <h1 class="section-title">Choose one of two problems that still did not need solving.</h1>
      <div class="tool-cards two-tool-layout" aria-label="UselessAI two-tool laboratory">
        ${tools.map((tool, index) => `
          <article class="glass tool-card premium-tool-card tilt-card hologram-panel" style="--delay:${index * 120}ms">
            <div class="tool-emoji" aria-hidden="true">${tool.emoji}</div>
            <p class="eyebrow">${tool.channel}</p>
            <h2>${tool.title}</h2>
            <p class="tool-description">${tool.description}</p>
            <div class="tool-metrics mono">
              ${tool.metrics.map((metric) => `<button class="micro metric-line" data-joke="${metric.joke}">${metric.label}: ${metric.value}</button>`).join('')}
            </div>
            <div class="card-radar" aria-hidden="true"></div>
            <button class="button primary launch-tool" data-tool="${tool.id}">${tool.action}</button>
            <p class="micro-joke" aria-live="polite"></p>
          </article>`).join('')}
      </div>
    </section>`;
}

function about() {
  return `
    <section class="wrap about-section reveal-on-scroll">
      <div class="glass glow hologram-panel">
        <p class="eyebrow">About the lab</p>
        <h1 class="section-title">Why does this exist?</h1>
        <div class="about-copy">
          <p>Someone gave an AI too much computing power and absolutely no useful problem to solve.</p>
          <p>So we built UselessAI™.</p>
          <p class="cyan">Built for solving problems nobody asked us to solve.</p>
        </div>
        <div class="telemetry-grid about-telemetry">
          <button class="telemetry-item" data-joke="This value is surprisingly stable."><span>USEFULNESS</span><strong>0%</strong></button>
          <button class="telemetry-item" data-joke="Finance department refused to validate this lab."><span>RESEARCH FUNDING</span><strong>₹0</strong></button>
          <button class="telemetry-item" data-joke="Rejected by Journal of Obvious Conclusions."><span>SCIENTIFIC PAPERS</span><strong>0</strong></button>
          <button class="telemetry-item" data-joke="Reviewer 2 said: why?"><span>PEER REVIEW</span><strong>FAILED</strong></button>
          <button class="telemetry-item" title="Last seen: never." data-joke="Last seen: never."><span>COMMON SENSE</span><strong>OFFLINE</strong></button>
        </div>
        <p class="micro-joke" aria-live="polite"></p>
      </div>
    </section>`;
}

function bindEvents() {
  $$('[data-page]').forEach((button) => button.addEventListener('click', () => { page = button.dataset.page; activeTool = null; render(); }));
  $$('.enter-lab').forEach((button) => button.addEventListener('click', () => { page = 'lab'; render(); }));
  $$('.launch-tool').forEach((button) => button.addEventListener('click', () => { activeTool = button.dataset.tool; render(); }));
  $('#backToLab')?.addEventListener('click', () => { activeTool = null; render(); });
  $('.status-joke')?.addEventListener('click', () => alert('We checked. It is technically online.'));
  $$('.micro').forEach((item) => item.addEventListener('click', () => { const out = item.closest('.glass')?.querySelector('.micro-joke'); if (out) out.textContent = item.dataset.joke; }));
  bindSoundToggle();
}

function initEffects() {
  cleanupEffects.forEach((cleanup) => cleanup?.()); cleanupEffects = [];
  cleanupEffects.push(initParticleField(document));
  cleanupEffects.push(initCursorGlow());
  initTiltCards(document); initMagneticButtons(document); initRevealObserver(document); initTelemetry(document); initTerminal(document);
}

function render() {
  const body = page === 'home' ? hero() : page === 'about' ? about() : dashboard();
  root.innerHTML = `<div class="ambient-bg" aria-hidden="true"></div>${gridBackground()}${particleField()}${cursorGlow()}${bootOverlay()}${navbar(page)}${soundToggle()}<main>${body}</main>${footer()}`;
  bindEvents();
  if (activeTool && toolLaunchers[activeTool]) toolLaunchers[activeTool]($('#toolHost'));
  initEffects();
}

render();
