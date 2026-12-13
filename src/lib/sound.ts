/**
 * Studio-crafted, zero-dependency Web Audio UI sound effects
 * inspired by minimal procedural sound libraries (sonics, tonely, tiks).
 *
 * - Zero network requests or MP3 payloads (0ms latency, works offline on GitHub Pages)
 * - Soft, warm, non-fatiguing gain levels (~0.07–0.09)
 * - Lazy AudioContext initialization inside user gestures (iOS Safari / Chrome safe)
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

function getContext(): AudioContext | null {
  if (typeof window === "undefined" || isSoundMuted()) return null;
  const Ctx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Plays a soft damped tactile transient (warm ceramic/pull-switch micro-click). */
function playTactileClick(ctx: AudioContext, now: number, filterHz: number, gainPeak: number) {
  const duration = 0.018;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    const env = Math.pow(1 - i / bufferSize, 3.2);
    data[i] = (Math.random() * 2 - 1) * env;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(filterHz, now);
  filter.Q.setValueAtTime(1.4, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainPeak, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
}

/** Plays a velvety harmonic tone (soft sine fundamental + gentle overtone). */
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
  gain.gain.linearRampToValueAtTime(peak, startAt + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  harmGain.gain.setValueAtTime(0.0001, startAt);
  harmGain.gain.linearRampToValueAtTime(peak * 0.14, startAt + 0.006);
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
 * - Switching to Night (evening): tactile click + gentle descending C5 -> G4 warmth
 * - Switching to Day (morning): tactile click + airy ascending A4 -> D5 chime
 */
export function playThemeToggleSound(toNight: boolean) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  if (toNight) {
    playTactileClick(ctx, now, 1900, 0.065);
    playSoftTone(ctx, now + 0.006, 523.25, 0.16, 0.055); // C5
    playSoftTone(ctx, now + 0.055, 392.0, 0.24, 0.06); // G4 (warm settling interval)
  } else {
    playTactileClick(ctx, now, 2500, 0.06);
    playSoftTone(ctx, now + 0.006, 440.0, 0.15, 0.05); // A4
    playSoftTone(ctx, now + 0.052, 587.33, 0.23, 0.058); // D5 (bright morning lift)
  }
}

/** Whisper-soft tactile tap for season preview dots & tab switcher. */
export function playSoftTick() {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(640, now);
  osc.frequency.exponentialRampToValueAtTime(460, now + 0.032);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.038, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}

/** Gentle two-note confirmation when copying email or BibTeX. */
export function playSoftConfirm() {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playSoftTone(ctx, now, 587.33, 0.11, 0.038); // D5
  playSoftTone(ctx, now + 0.048, 783.99, 0.15, 0.042); // G5
}
