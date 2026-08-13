const AudioContextClass = window.AudioContext || window.webkitAudioContext;
let context;
let muted = localStorage.getItem('uselessai-muted') === 'true';
let unlocked = false;
const volume = 0.18;

function ensureContext() {
  if (!AudioContextClass || muted) return null;
  try {
    context ||= new AudioContextClass();
    if (context.state === 'suspended') context.resume().catch(() => {});
    unlocked = true;
    return context;
  } catch { return null; }
}

function tone(frequency, duration, type = 'sine', gain = volume, delay = 0) {
  const ctx = ensureContext();
  if (!ctx) return;
  const oscillator = ctx.createOscillator();
  const amp = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + delay);
  amp.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
  amp.gain.exponentialRampToValueAtTime(gain, ctx.currentTime + delay + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
  oscillator.connect(amp).connect(ctx.destination);
  oscillator.start(ctx.currentTime + delay);
  oscillator.stop(ctx.currentTime + delay + duration + 0.03);
}

export const soundManager = {
  unlock: () => ensureContext(),
  isMuted: () => muted,
  setMuted(value) { muted = value; localStorage.setItem('uselessai-muted', String(muted)); },
  toggle() { this.setMuted(!muted); return muted; },
  play(name) {
    if (muted || (!unlocked && !['click', 'hover'].includes(name))) return;
    try {
      if (name === 'hover') tone(520, 0.04, 'sine', 0.03);
      if (name === 'click') tone(220, 0.05, 'triangle', 0.06);
      if (name === 'boot') { tone(180, .08, 'sawtooth', .06); tone(360, .12, 'sine', .05, .09); }
      if (name === 'scan' || name === 'processing') { tone(140, .12, 'square', .035); tone(740, .06, 'sine', .025, .09); }
      if (name === 'result') { tone(90, .18, 'sawtooth', .12); tone(540, .22, 'triangle', .08, .05); }
      if (name === 'error') tone(80, .18, 'square', .1);
      if (name === 'meme') { tone(146, .25, 'sawtooth', .13); tone(110, .32, 'sawtooth', .11, .14); tone(73, .38, 'triangle', .1, .32); }
    } catch { /* audio is optional */ }
  },
};

window.addEventListener('pointerdown', () => soundManager.unlock(), { once: true });
