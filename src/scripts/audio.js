/* ==========================================================================
   WEB AUDIO API ATMOSPHERIC SOUND SYNTHESIZER
   Royalty-Free Procedural Ambient Cosmic Hum & Energy Spark SFX
   ========================================================================== */

export class AudioSynthesizer {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.osc1 = null;
    this.osc2 = null;
    this.masterGain = null;
    this.filter = null;
    
    this.btn = document.getElementById('audio-toggle');
    this.iconOff = document.getElementById('audio-icon-off');
    this.eqBars = document.getElementById('equalizer-bars');

    this.bindEvents();
  }

  bindEvents() {
    if (!this.btn) return;
    this.btn.addEventListener('click', () => this.toggleAudio());

    // Add subtle UI click sound to interactive buttons & links
    document.querySelectorAll('button, a, .skill-card, .project-card').forEach(el => {
      el.addEventListener('mouseenter', () => this.playEnergySpark(400, 0.04));
      el.addEventListener('click', () => this.playEnergySpark(700, 0.08));
    });
  }

  initAudioContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContextClass();
    }
  }

  startAmbientHum() {
    this.initAudioContext();
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    // Sub-bass ambient oscillator
    this.osc1 = this.audioCtx.createOscillator();
    this.osc2 = this.audioCtx.createOscillator();
    this.filter = this.audioCtx.createBiquadFilter();
    this.masterGain = this.audioCtx.createGain();

    this.osc1.type = 'sine';
    this.osc1.frequency.setValueAtTime(55, this.audioCtx.currentTime); // Low A

    this.osc2.type = 'triangle';
    this.osc2.frequency.setValueAtTime(110, this.audioCtx.currentTime); // A2

    // Lowpass filter for deep cosmic drone
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(220, this.audioCtx.currentTime);

    this.masterGain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);

    this.osc1.connect(this.filter);
    this.osc2.connect(this.filter);
    this.filter.connect(this.masterGain);
    this.masterGain.connect(this.audioCtx.destination);

    this.osc1.start();
    this.osc2.start();

    this.isPlaying = true;
    this.updateUIState();
  }

  stopAmbientHum() {
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + 0.5);
      setTimeout(() => {
        if (this.osc1) this.osc1.stop();
        if (this.osc2) this.osc2.stop();
        this.isPlaying = false;
        this.updateUIState();
      }, 500);
    }
  }

  toggleAudio() {
    if (this.isPlaying) {
      this.stopAmbientHum();
    } else {
      this.startAmbientHum();
    }
  }

  updateUIState() {
    if (this.isPlaying) {
      this.iconOff.classList.add('hidden');
      this.eqBars.classList.remove('hidden');
    } else {
      this.iconOff.classList.remove('hidden');
      this.eqBars.classList.add('hidden');
    }
  }

  playEnergySpark(freq = 600, duration = 0.05) {
    if (!this.isPlaying || !this.audioCtx) return;
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.3, this.audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(0.05, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (e) {
      // Ignore audio glitches if muted
    }
  }
}
