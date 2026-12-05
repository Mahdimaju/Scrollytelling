// Procedural Web Audio API nature ambience (low forest breeze -> high alpine wind).
// Muted by default and created lazily after an explicit user click.

class AmbienceEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private lfoGain: GainNode | null = null;
  private active = false;
  private currentAltitudeRatio = 0.2;

  public isActive(): boolean {
    return this.active;
  }

  public toggle(): boolean {
    if (this.active) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start(): void {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Pink-ish noise for warm natural wind and foliage rustle.
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        output[i] = (b0 + b1 + b2 + white * 0.04) * 0.45;
      }

      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 320;
      filter.Q.value = 0.9;

      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.14;

      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 110;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      source.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      source.start();
      lfo.start();

      this.ctx = ctx;
      this.filter = filter;
      this.lfoGain = lfoGain;
      this.masterGain = masterGain;
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(
        0.16,
        this.ctx.currentTime + 0.6
      );
    }
    this.active = true;
    this.setAltitudeRatio(this.currentAltitudeRatio);
  }

  public stop(): void {
    this.active = false;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(
        0.0001,
        this.ctx.currentTime + 0.4
      );
    }
  }

  public setAltitudeRatio(ratio: number): void {
    const clamped = Math.max(0, Math.min(1, ratio));
    this.currentAltitudeRatio = clamped;
    if (!this.active || !this.ctx || !this.filter || !this.lfoGain) return;

    // Forest floor (low soft rustle ~260 Hz) transitions to high summit ridge wind (~760 Hz).
    const targetFreq = 260 + clamped * 500;
    const targetQ = 0.75 + clamped * 1.45;
    this.filter.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.35);
    this.filter.Q.setTargetAtTime(targetQ, this.ctx.currentTime, 0.35);
    this.lfoGain.gain.setTargetAtTime(
      90 + clamped * 180,
      this.ctx.currentTime,
      0.35
    );
  }
}

export const ambienceEngine = new AmbienceEngine();
