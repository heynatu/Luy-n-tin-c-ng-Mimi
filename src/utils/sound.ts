// Web Audio API synthesizer for kid-friendly audio feedback (zero external audio dependencies)

let sharedAudioCtx: AudioContext | null = null;
let soundEnabledFlag = true;

export function setGlobalSoundEnabled(enabled: boolean): void {
  soundEnabledFlag = enabled;
}

export function isGlobalSoundEnabled(): boolean {
  return soundEnabledFlag;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  startOffsetSec = 0,
): void {
  if (!soundEnabledFlag) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + startOffsetSec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Gracefully ignore if browser audio autoplay policy blocks
  }
}

/** Cheerful bright "tinh" chime when student types or clicks correctly */
export function playCorrectSound(): void {
  playTone(659.25, 0.11, 'sine', 0.13, 0); // E5
  playTone(880.0, 0.16, 'triangle', 0.11, 0.06); // A5
}

/** Soft gentle "bụp" boop when student makes a mistake (never harsh) */
export function playMistakeSound(): void {
  playTone(240, 0.14, 'sine', 0.12, 0);
  playTone(190, 0.16, 'sine', 0.09, 0.06);
}

/** Subtle pop for UI clicks / drag drops */
export function playClickSound(): void {
  playTone(520, 0.06, 'triangle', 0.09, 0);
}

/** Short triumphant fanfare when finishing a level */
export function playSuccessFanfare(): void {
  const notes = [
    { freq: 523.25, offset: 0.0, dur: 0.13 }, // C5
    { freq: 659.25, offset: 0.11, dur: 0.13 }, // E5
    { freq: 783.99, offset: 0.22, dur: 0.14 }, // G5
    { freq: 1046.5, offset: 0.34, dur: 0.34 }, // C6
  ];
  notes.forEach((n) => playTone(n.freq, n.dur, 'triangle', 0.15, n.offset));
}
