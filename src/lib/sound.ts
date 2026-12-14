/**
 * Refined anime-style Web Audio UI sound effects (zero external files, 0ms network latency).
 * Inspired by Japanese fūrin (glass wind-chimes), celesta sparkles, and clean anime menu UIs:
 * - Awaits AudioContext.resume() before scheduling so the very first tap always plays cleanly.
 * - Calibrated for crisp, gentle audibility on laptop & phone speakers without disrupting flow.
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

/** Soft physical pull-cord transient before the glass wind-chime rings. */
function playTactileClick(ctx: AudioContext, now: number, filterHz: number, gainPeak: number) {
  const duration = 0.018;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    const env = Math.pow(1 - i / bufferSize, 3.0);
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

/**
 * Crystalline anime celesta / fūrin bell tone:
 * pure sine fundamental + glassy shimmer harmonic (2.76× bell partial or 2× octave).
 */
function playCrystalNote(
  ctx: AudioContext,
  startAt: number,
  freq: number,
  duration: number,
  peak: number,
  shimmerRatio = 2.0,
) {
  const osc = ctx.createOscillator();
  const shimmer = ctx.createOscillator();
  const gain = ctx.createGain();
  const shimmerGain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, startAt);

  shimmer.type = "sine";
  shimmer.frequency.setValueAtTime(freq * shimmerRatio, startAt);

  // Crisp bell-like attack with silky exponential decay
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(peak, startAt + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  shimmerGain.gain.setValueAtTime(0.0001, startAt);
  shimmerGain.gain.linearRampToValueAtTime(peak * 0.22, startAt + 0.004);
  shimmerGain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration * 0.52);

  osc.connect(gain);
  shimmer.connect(shimmerGain);
  gain.connect(ctx.destination);
  shimmerGain.connect(ctx.destination);

  osc.start(startAt);
  shimmer.start(startAt);
  osc.stop(startAt + duration + 0.02);
  shimmer.stop(startAt + duration + 0.02);
}

/**
 * Anime-style Japanese fūrin (glass wind-chime) + twilight sparkle for Day ↔ Night toggle.
 * - To Night (evening): tactile click + descending pentatonic sparkle E6 → B5 → F#5
 * - To Day (morning): tactile click + ascending dawn celesta D5 → A5 → E6
 */
export function playThemeToggleSound(toNight: boolean) {
  withContext((ctx) => {
    const now = ctx.currentTime + 0.004;
    if (toNight) {
      playTactileClick(ctx, now, 2000, 0.16);
      playCrystalNote(ctx, now + 0.008, 1318.51, 0.16, 0.13, 2.0); // E6
      playCrystalNote(ctx, now + 0.062, 987.77, 0.2, 0.15, 2.0); // B5
      playCrystalNote(ctx, now + 0.118, 739.99, 0.28, 0.16, 2.756); // F#5 (glass bell tail)
    } else {
      playTactileClick(ctx, now, 2600, 0.15);
      playCrystalNote(ctx, now + 0.008, 587.33, 0.15, 0.14, 2.0); // D5
      playCrystalNote(ctx, now + 0.056, 880.0, 0.18, 0.15, 2.0); // A5
      playCrystalNote(ctx, now + 0.106, 1318.51, 0.27, 0.15, 2.0); // E6 (bright dawn chime)
    }
  });
}

/** Crisp anime menu cursor pip (lightweight upward crystal blip for tabs, dots & lightbox). */
export function playSoftTick() {
  withContext((ctx) => {
    const now = ctx.currentTime + 0.003;
    const osc = ctx.createOscillator();
    const sparkle = ctx.createOscillator();
    const gain = ctx.createGain();
    const sparkleGain = ctx.createGain();

    // Clean upward anime UI cursor pop (A5 -> E6 glide)
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1318.51, now + 0.036);

    // Subtle high starlight glint
    sparkle.type = "triangle";
    sparkle.frequency.setValueAtTime(1760, now + 0.012);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.062);

    sparkleGain.gain.setValueAtTime(0.0001, now + 0.012);
    sparkleGain.gain.linearRampToValueAtTime(0.045, now + 0.016);
    sparkleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);

    osc.connect(gain);
    sparkle.connect(sparkleGain);
    gain.connect(ctx.destination);
    sparkleGain.connect(ctx.destination);

    osc.start(now);
    sparkle.start(now + 0.012);
    osc.stop(now + 0.075);
    sparkle.stop(now + 0.078);
  });
}

/** Anime "kira-kira" 3-note sparkle confirmation chime for Email & BibTeX copy. */
export function playSoftConfirm() {
  withContext((ctx) => {
    const now = ctx.currentTime + 0.003;
    playCrystalNote(ctx, now, 880.0, 0.12, 0.12, 2.0); // A5
    playCrystalNote(ctx, now + 0.046, 1108.73, 0.14, 0.13, 2.0); // C#6
    playCrystalNote(ctx, now + 0.092, 1318.51, 0.22, 0.15, 2.0); // E6
  });
}
