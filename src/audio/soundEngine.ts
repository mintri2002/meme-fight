import type { VfxEvent } from '../data/types.ts';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  public setMuted(m: boolean): void {
    this.muted = m;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      this.ctx = new AudioCtx();
    }
  }

  private getCtx(): AudioContext | null {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.22
  ): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + duration);
    gain.gain.setValueAtTime(gainPeak, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playNoise(duration: number, filterFreq: number, gainPeak = 0.16): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(gainPeak, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }

  public click(): void {
    this.playTone(540, 320, 0.06, 'triangle', 0.14);
  }

  public playEvents(events: VfxEvent[]): void {
    for (const ev of events) {
      switch (ev.type) {
        case 'swing':
          this.playNoise(ev.heavy ? 0.14 : 0.09, ev.heavy ? 700 : 1200, 0.11);
          break;
        case 'hit':
          this.playNoise(0.11, ev.heavy ? 450 : 900, ev.heavy ? 0.25 : 0.16);
          this.playTone(ev.heavy ? 180 : 260, 62, ev.heavy ? 0.16 : 0.1, 'sawtooth', ev.heavy ? 0.24 : 0.16);
          break;
        case 'bonk':
          // Iconic hollow wooden BONK
          this.playTone(620, 290, 0.18, 'triangle', 0.34);
          this.playTone(940, 410, 0.09, 'sine', 0.18);
          break;
        case 'crit':
          this.playTone(920, 220, 0.18, 'square', 0.22);
          this.playNoise(0.14, 1500, 0.2);
          break;
        case 'block':
          this.playTone(1350, 720, 0.09, 'square', 0.14);
          break;
        case 'guard_break':
          this.playTone(880, 120, 0.32, 'sawtooth', 0.26);
          this.playNoise(0.28, 2200, 0.24);
          break;
        case 'throw':
          this.playTone(220, 58, 0.28, 'sawtooth', 0.28);
          this.playNoise(0.22, 380, 0.24);
          break;
        case 'ult_start':
          this.playTone(150, 60, 0.52, 'sawtooth', 0.3);
          this.playTone(440, 880, 0.35, 'triangle', 0.2);
          break;
        case 'oiia_spin':
          [523, 659, 659, 784, 523, 784].forEach((n, idx) => {
            setTimeout(() => this.playTone(n, n * 1.08, 0.09, 'square', 0.14), idx * 90);
          });
          break;
        case 'sigma_bass':
          this.playTone(95, 36, 0.85, 'sawtooth', 0.34);
          break;
        case 'round_start':
          // Dojo gong
          this.playTone(210, 185, 0.55, 'triangle', 0.28);
          this.playTone(422, 370, 0.45, 'sine', 0.16);
          break;
        case 'ko':
          this.playTone(140, 38, 0.72, 'sawtooth', 0.32);
          this.playNoise(0.45, 500, 0.26);
          break;
        case 'roll':
          this.playNoise(0.11, 520, 0.09);
          break;
        case 'super_dash':
          this.playNoise(0.22, 1600, 0.18);
          this.playTone(260, 820, 0.18, 'triangle', 0.16);
          break;
        case 'vanish':
          // Iconic instant-transmission blip
          this.playTone(1480, 260, 0.11, 'sine', 0.24);
          this.playTone(980, 1760, 0.08, 'triangle', 0.16);
          break;
        case 'wall_bounce':
          this.playTone(150, 46, 0.28, 'sawtooth', 0.3);
          this.playNoise(0.2, 420, 0.24);
          break;
        case 'lv1_super':
          this.playTone(330, 880, 0.28, 'sawtooth', 0.22);
          this.playTone(523, 1046, 0.24, 'triangle', 0.18);
          break;
        case 'charge_pulse':
          this.playTone(220, 440, 0.12, 'sine', 0.08);
          break;
        default:
          break;
      }
    }
  }
}
