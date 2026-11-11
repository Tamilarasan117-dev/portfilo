/**
 * Multi-Track Web Audio API Generative Sound Engine
 * Tracks:
 * 1. "CYBER NOIR" - Deep Blade Runner C-minor synth drone
 * 2. "ETHEREAL CALM" - Soothing F-major meditation chords with crystalline overtones
 * 3. "DEEP FOCUS" - Warm vintage tape-saturated Rhodes chords
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.sfxGain = null;
    this.analyser = null;
    this.isPlayingAmbient = false;
    this.isMuted = false;
    this.activeNodes = [];
    this.volume = 0.55;
    this.currentTrack = 'cyber-noir';
    this.tracks = [
      { id: 'cyber-noir', name: 'CYBER NOIR', desc: 'Deep atmospheric Blade Runner drone in C minor' },
      { id: 'ethereal-calm', name: 'ETHEREAL CALM', desc: 'Soothing meditative ambient chords in F major' },
      { id: 'deep-focus', name: 'DEEP FOCUS', desc: 'Warm tape-saturated Rhodes harmonics' }
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0.35, this.ctx.currentTime);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(0.45, this.ctx.currentTime);

      this.ambientGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  startAmbient(trackId = this.currentTrack) {
    if (!this.ensureContext()) return;
    this.stopAmbientInternal();

    this.isPlayingAmbient = true;
    this.currentTrack = trackId;
    const now = this.ctx.currentTime;

    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setValueAtTime(0.001, now);
    this.ambientGain.gain.exponentialRampToValueAtTime(0.35, now + 2.5);

    if (trackId === 'ethereal-calm') {
      this.buildEtherealTrack(now);
    } else if (trackId === 'deep-focus') {
      this.buildDeepFocusTrack(now);
    } else {
      this.buildCyberNoirTrack(now);
    }
  }

  buildCyberNoirTrack(now) {
    // C minor 9 frequencies (C2, G2, Eb3, Bb3, D4)
    const freqs = [65.41, 98.00, 155.56, 233.08, 293.66];
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, now);

    const filterLfo = this.ctx.createOscillator();
    const filterLfoGain = this.ctx.createGain();
    filterLfo.frequency.setValueAtTime(0.08, now);
    filterLfoGain.gain.setValueAtTime(250, now);
    filterLfo.connect(filter.frequency);
    filterLfo.start();

    const delay = this.ctx.createDelay();
    delay.delayTime.setValueAtTime(0.48, now);
    const feedback = this.ctx.createGain();
    feedback.gain.setValueAtTime(0.55, now);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(filter);
    filter.connect(this.ambientGain);

    this.activeNodes.push(filterLfo, filterLfoGain, delay, feedback, filter);

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq + (idx * 0.4 - 0.8), now);

      const tremolo = this.ctx.createOscillator();
      const tremoloGain = this.ctx.createGain();
      tremolo.frequency.setValueAtTime(0.1 + idx * 0.04, now);
      tremoloGain.gain.setValueAtTime(0.08, now);
      tremolo.connect(oscGain.gain);
      tremolo.start();

      oscGain.gain.setValueAtTime(0.11 / freqs.length, now);
      osc.connect(oscGain);
      oscGain.connect(filter);
      oscGain.connect(delay);
      osc.start();

      this.activeNodes.push(osc, oscGain, tremolo, tremoloGain);
    });
  }

  buildEtherealTrack(now) {
    // F major 9 pentatonic (F2, C3, A3, E4, G4)
    const freqs = [87.31, 130.81, 220.00, 329.63, 392.00];
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(650, now);

    const delay = this.ctx.createDelay();
    delay.delayTime.setValueAtTime(0.62, now);
    const feedback = this.ctx.createGain();
    feedback.gain.setValueAtTime(0.45, now);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(filter);
    filter.connect(this.ambientGain);

    this.activeNodes.push(delay, feedback, filter);

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * (1 + (idx - 2) * 0.0015), now);

      const tremolo = this.ctx.createOscillator();
      const tremoloGain = this.ctx.createGain();
      tremolo.frequency.setValueAtTime(0.15 + idx * 0.03, now);
      tremoloGain.gain.setValueAtTime(0.06, now);
      tremolo.connect(oscGain.gain);
      tremolo.start();

      oscGain.gain.setValueAtTime(0.1 / freqs.length, now);
      osc.connect(oscGain);
      oscGain.connect(filter);
      oscGain.connect(delay);
      osc.start();

      this.activeNodes.push(osc, oscGain, tremolo, tremoloGain);
    });
  }

  buildDeepFocusTrack(now) {
    // Warm Rhodes style (D2, A2, F#3, C#4)
    const freqs = [73.42, 110.00, 185.00, 277.18];
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(380, now);

    filter.connect(this.ambientGain);
    this.activeNodes.push(filter);

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      oscGain.gain.setValueAtTime(0.12 / freqs.length, now);
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();

      this.activeNodes.push(osc, oscGain);
    });
  }

  stopAmbientInternal() {
    this.activeNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (_) {}
    });
    this.activeNodes = [];
  }

  stopAmbient() {
    if (!this.isPlayingAmbient || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, now);
    this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    setTimeout(() => {
      this.stopAmbientInternal();
      this.isPlayingAmbient = false;
    }, 1300);
  }

  switchTrack(trackId) {
    if (!this.isPlayingAmbient) {
      this.currentTrack = trackId;
      return;
    }
    this.startAmbient(trackId);
  }

  toggleSound() {
    this.ensureContext();
    if (this.isPlayingAmbient) {
      this.stopAmbient();
      return false;
    } else {
      this.startAmbient(this.currentTrack);
      return true;
    }
  }

  playHover() {
    if (!this.ctx || this.isMuted) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.04);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (_) {}
  }

  playClick() {
    this.ensureContext();
    if (!this.ctx || this.isMuted) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.06);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch (_) {}
  }

  playKeypress() {
    this.ensureContext();
    if (!this.ctx || this.isMuted) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800 + Math.random() * 200, now);
      gain.gain.setValueAtTime(0.015, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.035);
    } catch (_) {}
  }

  playTransition() {
    this.ensureContext();
    if (!this.ctx || this.isMuted) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(200, now);
      filter.frequency.exponentialRampToValueAtTime(1800, now + 0.2);
      filter.frequency.exponentialRampToValueAtTime(100, now + 0.4);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.42);
    } catch (_) {}
  }

  playSuccess() {
    this.ensureContext();
    if (!this.ctx || this.isMuted) return;
    try {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.07, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.5);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.52);
      });
    } catch (_) {}
  }

  getFrequencyData() {
    if (!this.analyser) return new Uint8Array(16);
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    return data.slice(0, 16);
  }
}

export const sound = new SoundEngine();
