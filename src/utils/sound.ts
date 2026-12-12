let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  enabled: boolean,
  type: 'click' | 'win' | 'lose' | 'spin' | 'tick'
): void {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const beep = (freq: number, startOffset: number, duration: number, oscType: OscillatorType = 'sine', gainVal = 0.08) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = oscType;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(gainVal, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration);
  };

  if (type === 'click') {
    beep(540, 0, 0.055, 'triangle', 0.06);
  } else if (type === 'tick') {
    beep(780, 0, 0.03, 'square', 0.03);
  } else if (type === 'spin') {
    beep(420, 0, 0.08, 'triangle', 0.06);
    beep(620, 0.07, 0.09, 'triangle', 0.06);
  } else if (type === 'win') {
    beep(523.25, 0, 0.12, 'triangle', 0.09);
    beep(659.25, 0.09, 0.12, 'triangle', 0.09);
    beep(783.99, 0.18, 0.16, 'triangle', 0.1);
    beep(1046.5, 0.28, 0.24, 'sine', 0.11);
  } else if (type === 'lose') {
    beep(280, 0, 0.14, 'sawtooth', 0.06);
    beep(200, 0.12, 0.2, 'sawtooth', 0.06);
  }
}
