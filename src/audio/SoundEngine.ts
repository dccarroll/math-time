type SoundType = 'tap' | 'correct' | 'wrong' | 'coin' | 'levelComplete' | 'perfect';

interface ThemeSoundProfile {
  tapFreq: number;
  tapType: OscillatorType;
  correctNotes: number[];
  correctType: OscillatorType;
  correctSpeed: number;       // time between notes
  wrongFreq: number;
  wrongType: OscillatorType;
  coinFreqStart: number;
  coinFreqEnd: number;
  levelNotes: number[];
}

const PROFILES: Record<string, ThemeSoundProfile> = {
  rainbow: {
    tapFreq: 800, tapType: 'square',
    correctNotes: [523.25, 659.25, 783.99],  // C-E-G
    correctType: 'sine',
    correctSpeed: 0.1,
    wrongFreq: 200, wrongType: 'sawtooth',
    coinFreqStart: 1200, coinFreqEnd: 1800,
    levelNotes: [523.25, 659.25, 783.99, 1046.5],
  },
  ocean: {
    tapFreq: 400, tapType: 'sine',
    correctNotes: [329.63, 392.0, 523.25],  // E4-G4-C5 — warm, deep
    correctType: 'sine',
    correctSpeed: 0.15,
    wrongFreq: 130, wrongType: 'sawtooth',
    coinFreqStart: 800, coinFreqEnd: 1200,
    levelNotes: [261.63, 329.63, 392.0, 523.25],
  },
  space: {
    tapFreq: 1200, tapType: 'sine',
    correctNotes: [659.25, 880.0, 1046.5, 1318.5],  // E5-A5-C6-E6 — ethereal
    correctType: 'triangle',
    correctSpeed: 0.12,
    wrongFreq: 180, wrongType: 'triangle',
    coinFreqStart: 1500, coinFreqEnd: 2200,
    levelNotes: [440.0, 659.25, 880.0, 1318.5],
  },
  leprechaun: {
    tapFreq: 900, tapType: 'square',
    correctNotes: [587.33, 659.25, 783.99, 880.0],  // D5-E5-G5-A5 — jig-like
    correctType: 'square',
    correctSpeed: 0.08,
    wrongFreq: 196, wrongType: 'sawtooth',
    coinFreqStart: 1400, coinFreqEnd: 2000,
    levelNotes: [392.0, 493.88, 587.33, 783.99, 1046.5],
  },
  candy: {
    tapFreq: 1000, tapType: 'sine',
    correctNotes: [783.99, 987.77, 1174.66],  // G5-B5-D6 — bouncy, bright
    correctType: 'sine',
    correctSpeed: 0.07,
    wrongFreq: 220, wrongType: 'triangle',
    coinFreqStart: 1600, coinFreqEnd: 2400,
    levelNotes: [523.25, 783.99, 1046.5, 1318.5],
  },
  forest: {
    tapFreq: 600, tapType: 'triangle',
    correctNotes: [392.0, 493.88, 587.33],  // G4-B4-D5 — soft wind chime
    correctType: 'sine',
    correctSpeed: 0.18,
    wrongFreq: 165, wrongType: 'sine',
    coinFreqStart: 900, coinFreqEnd: 1400,
    levelNotes: [293.66, 392.0, 493.88, 587.33],
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  theme: string = 'rainbow';

  private getContext(): AudioContext | null {
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as Record<string, typeof AudioContext>).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this._setupUnlock();
      this._setupVisibilityHandler();
    }
    return this.ctx;
  }

  private _setupUnlock(): void {
    const unlock = () => {
      const ctx = this.ctx;
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      if (ctx.state === 'running') {
        document.removeEventListener('touchstart', unlock, true);
        document.removeEventListener('mousedown', unlock, true);
        document.removeEventListener('keydown', unlock, true);
      }
    };
    document.addEventListener('touchstart', unlock, true);
    document.addEventListener('mousedown', unlock, true);
    document.addEventListener('keydown', unlock, true);
  }

  private _setupVisibilityHandler(): void {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    });
  }

  private get profile(): ThemeSoundProfile {
    return PROFILES[this.theme] ?? PROFILES.rainbow;
  }

  init(): void {
    this.getContext();
  }

  play(sound: SoundType): void {
    try {
      const ctx = this.getContext();
      if (!ctx || ctx.state === 'closed') return;

      if (ctx.state === 'suspended') {
        ctx.resume();
        return; // unlock listener will keep the context alive for the next gesture
      }

      const p = this.profile;
      switch (sound) {
        case 'tap':       this.playTap(ctx, p); break;
        case 'correct':   this.playCorrect(ctx, p); break;
        case 'wrong':     this.playWrong(ctx, p); break;
        case 'coin':      this.playCoin(ctx, p); break;
        case 'levelComplete': this.playLevelComplete(ctx, p); break;
        case 'perfect':   this.playPerfect(ctx, p); break;
      }
    } catch (e) {
      console.warn('SoundEngine error:', e);
    }
  }

  private playTap(ctx: AudioContext, p: ThemeSoundProfile): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = p.tapType;
    osc.frequency.setValueAtTime(p.tapFreq, now);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(now + 0.05);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  }

  private playCorrect(ctx: AudioContext, p: ThemeSoundProfile): void {
    const now = ctx.currentTime;
    p.correctNotes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = p.correctType;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now + i * p.correctSpeed);
      gain.gain.linearRampToValueAtTime(0.15, now + i * p.correctSpeed + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * p.correctSpeed + 0.3);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * p.correctSpeed);
      osc.stop(now + i * p.correctSpeed + 0.3);
      osc.onended = () => { osc.disconnect(); gain.disconnect(); };
    });
  }

  private playWrong(ctx: AudioContext, p: ThemeSoundProfile): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = p.wrongType;
    osc.frequency.setValueAtTime(p.wrongFreq, now);
    osc.frequency.linearRampToValueAtTime(p.wrongFreq * 0.75, now + 0.3);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(now + 0.4);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  }

  private playCoin(ctx: AudioContext, p: ThemeSoundProfile): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(p.coinFreqStart, now);
    osc.frequency.exponentialRampToValueAtTime(p.coinFreqEnd, now + 0.08);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(now + 0.15);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  }

  private playLevelComplete(ctx: AudioContext, p: ThemeSoundProfile): void {
    const now = ctx.currentTime;
    p.levelNotes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = p.correctType;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now + i * 0.15);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.15 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.5);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.15);
      osc.stop(now + i * 0.15 + 0.5);
      osc.onended = () => { osc.disconnect(); gain.disconnect(); };
    });
  }

  private playPerfect(ctx: AudioContext, p: ThemeSoundProfile): void {
    const now = ctx.currentTime;
    const notes = [...p.levelNotes, p.levelNotes[p.levelNotes.length - 1] * 1.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = p.correctType;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now + i * 0.1);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.6);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.6);
      osc.onended = () => { osc.disconnect(); gain.disconnect(); };
    });
  }
}

export const soundEngine = new SoundEngine();
