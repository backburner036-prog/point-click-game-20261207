// audio.js — tiny WebAudio bleeps, generated in code, no sound files.
// A soft pluck on pickup, a chime on unlock, a low thud on a locked chest.
// Audio starts only after the first user gesture (browser autoplay rule).

let ctx = null;

function ensure() {
  if (!ctx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    } catch {
      ctx = null;
    }
  }
  if (ctx && ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gain, when = 0) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ac.currentTime + when;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playClick() {
  tone(620, 0.08, 'triangle', 0.08);
}

export function playPickup() {
  tone(523, 0.14, 'sine', 0.12);
  tone(784, 0.2, 'sine', 0.12, 0.09);
}

export function playUnlock() {
  tone(392, 0.16, 'triangle', 0.12);
  tone(523, 0.16, 'triangle', 0.12, 0.1);
  tone(659, 0.28, 'triangle', 0.14, 0.2);
}

export function playLocked() {
  tone(160, 0.16, 'square', 0.06);
  tone(120, 0.2, 'square', 0.06, 0.1);
}

// A gentle pentatonic loop the player can toggle with M (off by default,
// so the game never surprises anyone with sound).
let musicTimer = null;
const PENTA = [262, 294, 330, 392, 440, 523];
export function toggleMusic(on) {
  if (on && !musicTimer) {
    let i = 0;
    musicTimer = setInterval(() => {
      tone(PENTA[i % PENTA.length], 0.5, 'sine', 0.03);
      i += i % 3 === 0 ? 2 : 1;
    }, 620);
  } else if (!on && musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  return musicTimer !== null;
}
