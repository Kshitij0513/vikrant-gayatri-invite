/**
 * Synthesizes a delicate, dreamy parchment-unroll flourish (soft paper rustle
 * followed by ascending Raga Bhupali santoor/temple-bell chimes) on user tap.
 */
export function playUnrollSound(): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const now = ctx.currentTime;

    // 1. Soft parchment paper unfurl whisper (bandpass-filtered gentle noise)
    const bufferSize = Math.floor(ctx.sampleRate * 1.4);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.25;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 1.1);
    filter.Q.setValueAtTime(1.8, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.linearRampToValueAtTime(0.06, now + 0.25);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 1.4);

    // 2. Ascending Raga Bhupali pentatonic chime arpeggio (Sa Re Ga Pa Dha Sa')
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    notes.forEach((freq, idx) => {
      const t = now + 0.08 + idx * 0.19;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);

      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, t);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.14, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.75);

      osc.connect(gain);
      harmonic.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      harmonic.start(t);
      osc.stop(t + 1.8);
      harmonic.stop(t + 1.8);
    });

    setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 3400);
  } catch {
    // Ignore audio context restrictions cleanly
  }
}
