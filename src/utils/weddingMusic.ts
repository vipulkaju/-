/**
 * Peaceful traditional Indian wedding instrumental engine (Shehnai, soft Dhol, Nagara & Tanpura)
 * synthesized cleanly with Web Audio API — zero external MP3 dependencies, works offline and
 * guarantees reliable autoplay on mobile Safari/Chrome when triggered from the ribbon tap/pull.
 */

interface MelodyNote {
  /** Frequency in Hz (0 = gentle rest/breath) */
  freq: number;
  /** Duration in beats */
  beats: number;
  /** Optional glide speed into this note in seconds (Indian meend) */
  glide?: number;
  /** Optional soft swell multiplier (0.0 - 1.0) */
  gain?: number;
}

const TARGET_VOLUME = 0.4;
const TEMPO_BPM = 76; // Peaceful, regal Gujarati wedding tempo
const BEAT_SEC = 60 / TEMPO_BPM;

// Auspicious D Major / Raag Bilawal-Yaman inspired wedding frequencies
const N = {
  REST: 0,
  D4: 293.66, // Sa
  E4: 329.63, // Re
  Fs4: 369.99, // Ga
  G4: 392.0, // Ma
  A4: 440.0, // Pa
  B4: 493.88, // Dha
  Cs5: 554.37, // Ni
  D5: 587.33, // Sa'
  E5: 659.25, // Re'
  Fs5: 739.99, // Ga'
} as const;

// Gentle, serene looping Shehnai phrases (total 48 beats = 6 Keherwa cycles of 8 beats)
const SHEHNAI_PHRASES: readonly MelodyNote[] = [
  // Phrase 1: Peaceful auspicious opening ascent (Sa - Ga - Pa - Dha - Pa)
  { freq: N.D4, beats: 1.5, glide: 0.08, gain: 0.72 },
  { freq: N.E4, beats: 0.75, glide: 0.1, gain: 0.78 },
  { freq: N.Fs4, beats: 1.75, glide: 0.12, gain: 0.9 },
  { freq: N.A4, beats: 2.0, glide: 0.14, gain: 0.95 },
  { freq: N.B4, beats: 1.0, glide: 0.1, gain: 0.85 },
  { freq: N.A4, beats: 1.0, glide: 0.12, gain: 0.72 },

  // Phrase 2: Tender descent back to Sa
  { freq: N.Fs4, beats: 1.5, glide: 0.12, gain: 0.88 },
  { freq: N.G4, beats: 0.5, glide: 0.08, gain: 0.78 },
  { freq: N.E4, beats: 1.5, glide: 0.11, gain: 0.82 },
  { freq: N.D4, beats: 2.5, glide: 0.14, gain: 0.75 },
  { freq: N.REST, beats: 2.0 },

  // Phrase 3: Joyful upper octave bloom (Pa - Dha - Ni - Sa' - Re' - Sa')
  { freq: N.A4, beats: 1.25, glide: 0.1, gain: 0.82 },
  { freq: N.B4, beats: 0.75, glide: 0.09, gain: 0.88 },
  { freq: N.Cs5, beats: 1.25, glide: 0.11, gain: 0.94 },
  { freq: N.D5, beats: 2.25, glide: 0.15, gain: 1.0 },
  { freq: N.E5, beats: 0.75, glide: 0.1, gain: 0.9 },
  { freq: N.D5, beats: 1.75, glide: 0.13, gain: 0.86 },

  // Phrase 4: Celebratory peak & graceful settle (Ni - Dha - Pa - Ga - Pa)
  { freq: N.Cs5, beats: 1.0, glide: 0.1, gain: 0.88 },
  { freq: N.B4, beats: 1.0, glide: 0.1, gain: 0.84 },
  { freq: N.A4, beats: 2.0, glide: 0.14, gain: 0.92 },
  { freq: N.Fs4, beats: 1.0, glide: 0.11, gain: 0.82 },
  { freq: N.G4, beats: 0.75, glide: 0.09, gain: 0.76 },
  { freq: N.Fs4, beats: 1.25, glide: 0.1, gain: 0.78 },
  { freq: N.REST, beats: 1.0 },

  // Phrase 5: Royal call (Sa' - Dha - Pa - Ga - Re - Sa)
  { freq: N.Fs4, beats: 1.0, glide: 0.1, gain: 0.8 },
  { freq: N.A4, beats: 1.0, glide: 0.11, gain: 0.88 },
  { freq: N.D5, beats: 1.75, glide: 0.14, gain: 0.95 },
  { freq: N.B4, beats: 1.0, glide: 0.1, gain: 0.84 },
  { freq: N.A4, beats: 1.25, glide: 0.12, gain: 0.86 },
  { freq: N.Fs4, beats: 1.0, glide: 0.1, gain: 0.78 },
  { freq: N.E4, beats: 1.0, glide: 0.1, gain: 0.74 },

  // Phrase 6: Calm resting cadence
  { freq: N.D4, beats: 3.0, glide: 0.16, gain: 0.78 },
  { freq: N.E4, beats: 0.75, glide: 0.09, gain: 0.72 },
  { freq: N.Fs4, beats: 1.25, glide: 0.11, gain: 0.76 },
  { freq: N.D4, beats: 1.5, glide: 0.13, gain: 0.7 },
  { freq: N.REST, beats: 1.5 },
];

function createTempleReverbImpulse(ctx: AudioContext, duration = 2.6, decay = 2.8): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay);
      // Warm gentle low-pass filtered noise tail mimicking a sandstone courtyard
      const white = Math.random() * 2 - 1;
      lp = lp * 0.62 + white * 0.38;
      channelData[i] = lp * env * 0.52;
    }
  }
  return impulse;
}

class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private reverbBus: ConvolverNode | null = null;
  private droneGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private isInitialized = false;
  private isPlaying = false;
  private isManuallyMuted = false;

  private schedulerTimer: number | null = null;
  private nextBeatTime = 0;
  private currentBeat = 0;
  private melodyIndex = 0;
  private nextMelodyTime = 0;
  private lastMelodyFreq: number = N.D4;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    // Gentle warm compressor so peaks never clip or startle guests
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, ctx.currentTime);
    compressor.knee.setValueAtTime(18, ctx.currentTime);
    compressor.ratio.setValueAtTime(3, ctx.currentTime);
    compressor.attack.setValueAtTime(0.02, ctx.currentTime);
    compressor.release.setValueAtTime(0.25, ctx.currentTime);

    const masterLowpass = ctx.createBiquadFilter();
    masterLowpass.type = 'lowpass';
    masterLowpass.frequency.setValueAtTime(3200, ctx.currentTime);
    masterLowpass.Q.setValueAtTime(0.6, ctx.currentTime);

    const dryBus = ctx.createGain();
    dryBus.gain.setValueAtTime(0.76, ctx.currentTime);

    const reverbBus = ctx.createConvolver();
    reverbBus.buffer = createTempleReverbImpulse(ctx, 2.5, 2.9);

    const reverbSend = ctx.createGain();
    reverbSend.gain.setValueAtTime(0.42, ctx.currentTime);

    dryBus.connect(masterLowpass);
    dryBus.connect(reverbBus);
    reverbBus.connect(reverbSend);
    reverbSend.connect(masterLowpass);
    masterLowpass.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Precompute short soft noise buffer for gentle dhol skin tap & distant ghungroo shimmer
    const noiseLen = Math.floor(ctx.sampleRate * 0.4);
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const noiseData = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.dryBus = dryBus;
    this.reverbBus = reverbBus;
    this.noiseBuffer = noiseBuf;
    this.isInitialized = true;

    this.startTanpuraDrone();
    return ctx;
  }

  private startTanpuraDrone() {
    if (!this.ctx || !this.dryBus || this.droneGain) return;
    const ctx = this.ctx;

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.11, ctx.currentTime);

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(480, ctx.currentTime);
    droneFilter.Q.setValueAtTime(1.1, ctx.currentTime);

    // Slow breathing filter swell like real plucked tanpura strings
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.11, ctx.currentTime);
    lfoGain.gain.setValueAtTime(140, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(droneFilter.frequency);
    lfo.start();

    // Classic Sa - Pa - Sa (D3, A3, D4) warm drone bed
    const droneFreqs = [
      { freq: 146.83, type: 'triangle' as OscillatorType, gain: 0.48 },
      { freq: 146.45, type: 'sine' as OscillatorType, gain: 0.35 },
      { freq: 220.0, type: 'triangle' as OscillatorType, gain: 0.24 },
      { freq: 293.66, type: 'sine' as OscillatorType, gain: 0.16 },
    ];

    for (const d of droneFreqs) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = d.type;
      osc.frequency.setValueAtTime(d.freq, ctx.currentTime);
      g.gain.setValueAtTime(d.gain, ctx.currentTime);
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
    }

    droneFilter.connect(droneGain);
    droneGain.connect(this.dryBus);
    this.droneGain = droneGain;
  }

  private playShehnaiNote(note: MelodyNote, startTime: number) {
    if (!this.ctx || !this.dryBus || note.freq <= 0) return;
    const ctx = this.ctx;
    const dur = Math.max(0.2, note.beats * BEAT_SEC);
    const glide = Math.min(note.glide ?? 0.1, dur * 0.35);
    const peakGain = (note.gain ?? 0.85) * 0.21;

    // Warm blended reed timbre: silky triangle fundamental + gentle nasal sawtooth + soft harmonic sine
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    const osc2 = ctx.createOscillator();
    osc2.type = 'sawtooth';
    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';

    const startFreq = this.lastMelodyFreq > 0 ? this.lastMelodyFreq : note.freq;
    osc1.frequency.setValueAtTime(startFreq, startTime);
    osc1.frequency.exponentialRampToValueAtTime(note.freq, startTime + glide);

    osc2.frequency.setValueAtTime(startFreq * 1.0025, startTime);
    osc2.frequency.exponentialRampToValueAtTime(note.freq * 1.0025, startTime + glide);

    osc3.frequency.setValueAtTime(startFreq * 2, startTime);
    osc3.frequency.exponentialRampToValueAtTime(note.freq * 2, startTime + glide);

    // Subtle expressive vibrato blooming gently into sustained notes
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    vib.type = 'sine';
    vib.frequency.setValueAtTime(5.1, startTime);
    vibGain.gain.setValueAtTime(0.0001, startTime);
    vibGain.gain.linearRampToValueAtTime(note.freq * 0.0075, startTime + Math.min(0.28, dur * 0.45));
    vib.connect(vibGain);
    vibGain.connect(osc1.frequency);
    vibGain.connect(osc2.frequency);

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.75, startTime);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.18, startTime);
    const g3 = ctx.createGain();
    g3.gain.setValueAtTime(0.11, startTime);

    // Formant resonance + warm lowpass to evoke authentic gentle wooden Shehnai sweetness
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(980, startTime);
    formant.Q.setValueAtTime(1.6, startTime);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(1680, startTime);
    lowpass.Q.setValueAtTime(0.9, startTime);

    const formantMix = ctx.createGain();
    formantMix.gain.setValueAtTime(0.45, startTime);
    const warmMix = ctx.createGain();
    warmMix.gain.setValueAtTime(0.65, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.14, dur * 0.25));
    env.gain.setValueAtTime(peakGain * 0.9, startTime + Math.max(0.16, dur - 0.16));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + 0.08);

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);
    g1.connect(formant);
    g2.connect(formant);
    g1.connect(lowpass);
    g2.connect(lowpass);
    g3.connect(lowpass);
    formant.connect(formantMix);
    lowpass.connect(warmMix);
    formantMix.connect(env);
    warmMix.connect(env);
    env.connect(this.dryBus);

    const stopAt = startTime + dur + 0.12;
    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    vib.start(startTime);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
    vib.stop(stopAt);

    this.lastMelodyFreq = note.freq;
  }

  private playSoftDholBoom(time: number, intensity = 1) {
    if (!this.ctx || !this.dryBus) return;
    const ctx = this.ctx;

    // Deep warm muted bayan / dhol bass drum
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(98, time);
    osc.frequency.exponentialRampToValueAtTime(52, time + 0.22);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(240, time);

    const g = ctx.createGain();
    const peak = 0.21 * intensity;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(peak, time + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.34);

    osc.connect(lp);
    lp.connect(g);
    g.connect(this.dryBus);

    osc.start(time);
    osc.stop(time + 0.38);

    // Subtle soft membrane touch
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(360, time);
      bp.Q.setValueAtTime(1.4, time);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.025 * intensity, time);
      ng.gain.exponentialRampToValueAtTime(0.0001, time + 0.06);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(this.dryBus);
      src.start(time);
      src.stop(time + 0.07);
    }
  }

  private playSoftNagaraTap(time: number, highPitch = false, intensity = 1) {
    if (!this.ctx || !this.dryBus) return;
    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    const startF = highPitch ? 265 : 195;
    const endF = highPitch ? 195 : 138;
    osc.frequency.setValueAtTime(startF, time);
    osc.frequency.exponentialRampToValueAtTime(endF, time + 0.095);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(820, time);

    const g = ctx.createGain();
    const peak = 0.085 * intensity;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(peak, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);

    osc.connect(lp);
    lp.connect(g);
    g.connect(this.dryBus);

    osc.start(time);
    osc.stop(time + 0.17);
  }

  private playGentleChime(time: number, intensity = 1) {
    if (!this.ctx || !this.dryBus || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(4200, time);
    hp.Q.setValueAtTime(4.5, time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.016 * intensity, time + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);

    src.connect(hp);
    hp.connect(g);
    g.connect(this.dryBus);
    src.start(time);
    src.stop(time + 0.2);
  }

  private scheduleBeat(beatInCycle: number, time: number) {
    // Gentle 8-beat Keherwa-inspired Dhol + Nagara wedding pulse
    switch (beatInCycle) {
      case 0: // Dha (warm downbeat)
        this.playSoftDholBoom(time, 0.95);
        this.playSoftNagaraTap(time, true, 0.72);
        this.playGentleChime(time, 0.85);
        break;
      case 1:
        this.playSoftDholBoom(time + BEAT_SEC * 0.5, 0.42);
        break;
      case 2: // Na
        this.playSoftNagaraTap(time, false, 0.65);
        break;
      case 3: // Ti
        this.playSoftNagaraTap(time, true, 0.48);
        break;
      case 4: // Na / soft pulse
        this.playSoftDholBoom(time, 0.62);
        this.playGentleChime(time, 0.5);
        break;
      case 5: // Ka
        this.playSoftNagaraTap(time, false, 0.46);
        break;
      case 6: // Dhi
        this.playSoftDholBoom(time, 0.78);
        this.playSoftNagaraTap(time, true, 0.58);
        break;
      case 7: // Na (gentle pickup)
        this.playSoftNagaraTap(time, false, 0.52);
        this.playSoftDholBoom(time + BEAT_SEC * 0.5, 0.35);
        break;
      default:
        break;
    }
  }

  private runScheduler = () => {
    if (!this.ctx || !this.isPlaying) return;
    const lookahead = 0.25;
    const now = this.ctx.currentTime;

    while (this.nextBeatTime < now + lookahead) {
      this.scheduleBeat(this.currentBeat % 8, this.nextBeatTime);
      this.nextBeatTime += BEAT_SEC;
      this.currentBeat++;
    }

    while (this.nextMelodyTime < now + lookahead) {
      const note = SHEHNAI_PHRASES[this.melodyIndex % SHEHNAI_PHRASES.length];
      this.playShehnaiNote(note, this.nextMelodyTime);
      this.nextMelodyTime += note.beats * BEAT_SEC;
      this.melodyIndex++;
    }
  };

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {
        // Browser may require another user gesture
      });
    }

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.isManuallyMuted = false;
      const now = ctx.currentTime;
      this.nextBeatTime = now + 0.08;
      this.nextMelodyTime = now + 0.16;

      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(TARGET_VOLUME, now + 1.35);

      if (this.schedulerTimer === null) {
        this.schedulerTimer = window.setInterval(this.runScheduler, 80);
      }
      this.runScheduler();
    } else if (this.isManuallyMuted) {
      this.setMuted(false);
    }

    return true;
  }

  public setMuted(muted: boolean) {
    this.isManuallyMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    if (muted) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      window.setTimeout(() => {
        if (this.isManuallyMuted && this.ctx && this.ctx.state === 'running') {
          this.ctx.suspend().catch(() => {});
        }
      }, 380);
    } else {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.nextBeatTime = Math.max(this.nextBeatTime, now + 0.06);
      this.nextMelodyTime = Math.max(this.nextMelodyTime, now + 0.12);
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(TARGET_VOLUME, now + 0.6);
    }
  }

  public handleVisibilityChange(hidden: boolean) {
    if (!this.ctx || !this.isPlaying || this.isManuallyMuted) return;
    if (hidden) {
      if (this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    } else if (this.ctx.state === 'suspended') {
      const now = this.ctx.currentTime;
      this.nextBeatTime = now + 0.08;
      this.nextMelodyTime = now + 0.14;
      this.ctx.resume().catch(() => {});
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.masterGain && this.isInitialized) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.0001, now);
      if (this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    }
  }
}

export const weddingMusic = new WeddingMusicEngine();
