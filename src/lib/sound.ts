/**
 * Studio-crafted, zero-dependency Web Audio UI sound effects.
 * - Awaits AudioContext.resume() before scheduling so the very first click always plays cleanly.
 * - Calibrated for clear, soft, pleasant audibility on laptop & phone speakers without harshness.
 */

let audioCtx: AudioContext | null = null;
const MUTE_KEY = "portfolio_sound_muted";

export function isSoundMuted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    /* ignore */
  }
}

/** Pre-unlocks the shared AudioContext on pointerdown so click/drag playback has 0ms latency. */
export function unlockAudio() {
  if (typeof window === "undefined" || isSoundMuted()) return;
  const Ctx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

function withContext(play: (ctx: AudioContext) => void) {
  if (typeof window === "undefined" || isSoundMuted()) return;
  const Ctx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }

  const ctx = audioCtx;
  if (ctx.state === "suspended") {
    ctx
      .resume()
      .then(() => play(ctx))
      .catch(() => {});
  } else {
    play(ctx);
  }
}

/** Plays a soft damped tactile transient (warm physical pull-switch click). */
function playTactileClick(ctx: AudioContext, now: number, filterHz: number, gainPeak: number) {
  const duration = 0.024;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    const env = Math.pow(1 - i / bufferSize, 2.8);
    data[i] = (Math.random() * 2 - 1) * env;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(filterHz, now);
  filter.Q.setValueAtTime(1.2, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainPeak, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
}

/** Plays a warm, velvety harmonic tone (sine fundamental + soft triangle overtone). */
function playSoftTone(
  ctx: AudioContext,
  startAt: number,
  freq: number,
  duration: number,
  peak: number,
) {
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();
  const harmGain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, startAt);

  harmonic.type = "triangle";
  harmonic.frequency.setValueAtTime(freq * 2, startAt);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(peak, startAt + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  harmGain.gain.setValueAtTime(0.0001, startAt);
  harmGain.gain.linearRampToValueAtTime(peak * 0.16, startAt + 0.008);
  harmGain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration * 0.65);

  osc.connect(gain);
  harmonic.connect(harmGain);
  gain.connect(ctx.destination);
  harmGain.connect(ctx.destination);

  osc.start(startAt);
  harmonic.start(startAt);
  osc.stop(startAt + duration + 0.02);
  harmonic.stop(startAt + duration + 0.02);
}

/**
 * Soft, aesthetic lamp pull-cord switch sound for Day ↔ Night toggle.
 * - Switching to Night (evening): tactile click + warm descending C5 -> G4 chime
 * - Switching to Day (morning): tactile click + airy ascending A4 -> D5 chime
 */
export function playThemeToggleSound(toNight: boolean) {
  withContext((ctx) => {
    const now = ctx.currentTime + 0.005;
    if (toNight) {
      playTactileClick(ctx, now, 1800, 0.26);
      playSoftTone(ctx, now + 0.008, 523.25, 0.2, 0.2); // C5
      playSoftTone(ctx, now + 0.068, 392.0, 0.28, 0.22); // G4
    } else {
      playTactileClick(ctx, now, 2400, 0.24);
      playSoftTone(ctx, now + 0.008, 440.0, 0.18, 0.18); // A4
      playSoftTone(ctx, now + 0.064, 587.33, 0.27, 0.22); // D5
    }
  });
}

/** Soft tactile wooden/droplet tap for season preview dots & tab switcher. */
export function playSoftTick() {
  withContext((ctx) => {
    const now = ctx.currentTime + 0.003;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  });
}

/** Gentle two-note confirmation when copying email or BibTeX. */
export function playSoftConfirm() {
  withContext((ctx) => {
    const now = ctx.currentTime + 0.004;
    playSoftTone(ctx, now, 587.33, 0.14, 0.15); // D5
    playSoftTone(ctx, now + 0.055, 783.99, 0.19, 0.17); // G5
  });
}
