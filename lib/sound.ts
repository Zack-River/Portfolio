import { useSyncExternalStore } from 'react';

/**
 * A few soft wooden notes made in the browser, and one real recording: a page being turned.
 * Off until the visitor asks for them. Their choice is remembered.
 * The page turn plays when a drawing starts. Scrolling and typing are silent.
 */
type Name = 'page' | 'stamp' | 'tick' | 'stop' | 'done';

const KEY = 'sound-soft';
const listeners = new Set<() => void>();
let on = false;
try { on = localStorage.getItem(KEY) === 'on'; } catch { /* storage blocked: stay silent */ }

let ctx: AudioContext | undefined;
let out: AudioNode;

function boot() {
  if (ctx) return ctx;
  ctx = new AudioContext();
  // Everything sharp is taken away here, whatever a sound is made of
  const soft = ctx.createBiquadFilter();
  soft.type = 'lowpass';
  soft.frequency.value = 1500;
  soft.Q.value = 0.5;
  soft.connect(ctx.destination);
  out = soft;
  return ctx;
}

/** One note, like a soft mallet on wood: a gentle start, then it fades by itself. */
function note(at: number, pitch: number, level: number, length = 0.35) {
  const c = ctx!;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.frequency.value = pitch;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(level, at + 0.008);
  gain.gain.setTargetAtTime(0, at + 0.008, length / 5);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + length * 1.6);
}

// All from one chord (C, E, G), so any two that overlap still agree
const SOUNDS: Record<Name, (t: number) => void> = {
  stamp: (t) => note(t, 261.6, 0.1, 0.18),
  tick: (t) => note(t, 392, 0.06, 0.15),
  page: (t) => { note(t, 196, 0.08, 0.3); note(t + 0.09, 261.6, 0.08, 0.35); },
  stop: (t) => { note(t, 196, 0.1, 0.25); note(t + 0.13, 164.8, 0.1, 0.35); },
  done: (t) => { note(t, 261.6, 0.08, 0.35); note(t + 0.09, 329.6, 0.08, 0.35); note(t + 0.18, 392, 0.08, 0.55); },
};

let last = 0;

export function play(name: Name) {
  if (!on || document.hidden || !navigator.userActivation?.hasBeenActive) return;
  // A client's voice note is playing: let them speak
  if ([...document.querySelectorAll('audio')].some((a) => !a.paused)) return;
  const now = performance.now();
  if (now - last < 90) return;
  last = now;
  const c = boot();
  const start = () => SOUNDS[name](c.currentTime + 0.005);
  if (c.state === 'running') start();
  // The audio device can take a moment to wake. Too late makes no sense, so then stay silent.
  else c.resume().then(() => { if (performance.now() - now < 300) start(); }).catch(() => {});
}

// A page turn, freesound.org/s/136778, public domain (CC0). Cut and softened.
/** The file played while something is drawn. Empty: drawing is silent. */
const DRAW_SOUND = '/audio/page-turn.mp3' as string;
let drawn: Promise<AudioBuffer> | undefined;
const loadDraw = () => (drawn ??= fetch(DRAW_SOUND).then((r) => r.arrayBuffer()).then((b) => boot().decodeAudioData(b)));
if (on && DRAW_SOUND) loadDraw().catch(() => {});

/** The page turn at the start of a drawing. Returns a way to cut it short. */
export function playDraw(): () => void {
  let lifted = false;
  let lift = () => { lifted = true; };
  if (!DRAW_SOUND || !on || document.hidden) return lift;
  const asked = performance.now();
  const c = boot();
  Promise.all([loadDraw(), c.resume()]).then(([sound]) => {
    // Before the first click browsers hold audio back. The drawing is over by then, so stay silent.
    if (lifted || !on || performance.now() - asked > 500) return;
    const source = c.createBufferSource();
    const gain = c.createGain();
    source.buffer = sound;
    source.connect(gain).connect(c.destination);
    source.start();
    lift = () => { gain.gain.setTargetAtTime(0, c.currentTime, 0.04); source.stop(c.currentTime + 0.2); };
  }).catch(() => {});
  return () => lift();
}

export function setSound(next: boolean) {
  on = next;
  try { localStorage.setItem(KEY, next ? 'on' : 'off'); } catch { /* not remembered */ }
  listeners.forEach((l) => l());
  if (!next) return;
  if (!DRAW_SOUND) { boot().resume().then(() => play('done')).catch(() => {}); return; }
  // On the cover, the page answers by drawing itself again, with sound
  loadDraw().catch(() => {}).then(() => { if (!window.dispatchEvent(new Event('draw-again', { cancelable: true }))) return; play('done'); });
  boot().resume().catch(() => {});
}

export const useSound = () => useSyncExternalStore(
  (l) => { listeners.add(l); return () => listeners.delete(l); },
  () => on,
  () => false,
);
