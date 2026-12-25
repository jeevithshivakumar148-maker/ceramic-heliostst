(function () {
  window.CH = window.CH || {};

  class WorkshopAudio {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.ambientGain = null;
      this.noiseBuffer = null;
      this.muted = false;
      this.started = false;
      this.shardCombo = 0;
      this.lastShardTime = 0;
    }

    unlock() {
      if (this.started) {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.72;
        this.masterGain.connect(this.ctx.destination);

        // Build reusable short white-noise buffer for dust/clay/wind foley
        const sr = this.ctx.sampleRate;
        const length = sr * 2;
        this.noiseBuffer = this.ctx.createBuffer(1, length, sr);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        this._startAmbience();
        this.started = true;
      } catch (e) {
        // Ignore if audio context cannot start
      }
    }

    setMuted(muted) {
      this.muted = muted;
      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, now, 0.04);
      }
    }

    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }

    _startAmbience() {
      if (!this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.0;
      this.ambientGain.connect(this.masterGain);

      // Soft warm workshop draft (filtered noise)
      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = this.noiseBuffer;
      windSrc.loop = true;

      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 320;
      windFilter.Q.value = 1.4;

      // Gentle slow LFO breathing on the breeze filter
      const lfo = this.ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.11;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 110;
      lfo.connect(lfoGain);
      lfoGain.connect(windFilter.frequency);

      const windVol = this.ctx.createGain();
      windVol.gain.value = 0.085;

      windSrc.connect(windFilter);
      windFilter.connect(windVol);
      windVol.connect(this.ambientGain);
      windSrc.start(now);
      lfo.start(now);

      // Distant echoing kiln hall drone (very faint warm fifth)
      const droneA = this.ctx.createOscillator();
      droneA.type = 'sine';
      droneA.frequency.value = 110;
      const droneB = this.ctx.createOscillator();
      droneB.type = 'triangle';
      droneB.frequency.value = 164.81;
      const droneFilter = this.ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 240;
      const droneVol = this.ctx.createGain();
      droneVol.gain.value = 0.025;

      droneA.connect(droneFilter);
      droneB.connect(droneFilter);
      droneFilter.connect(droneVol);
      droneVol.connect(this.ambientGain);
      droneA.start(now);
      droneB.start(now);

      this.ambientGain.gain.setTargetAtTime(1.0, now, 1.2);
    }

    playStep(surface = 'stone') {
      if (!this.ctx || !this.noiseBuffer || this.muted) return;
      const now = this.ctx.currentTime;

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      const pitchJitter = 0.88 + Math.random() * 0.24;
      if (surface === 'wood') {
        filter.type = 'bandpass';
        filter.frequency.value = 520 * pitchJitter;
        filter.Q.value = 3.2;
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

        // Slight hollow plank knock
        const osc = this.ctx.createOscillator();
        const og = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(175 * pitchJitter, now);
        osc.frequency.exponentialRampToValueAtTime(92 * pitchJitter, now + 0.06);
        og.gain.setValueAtTime(0.075, now);
        og.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        osc.connect(og);
        og.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.075);
      } else if (surface === 'clay') {
        filter.type = 'lowpass';
        filter.frequency.value = 680 * pitchJitter;
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      } else {
        filter.type = 'bandpass';
        filter.frequency.value = 1150 * pitchJitter;
        filter.Q.value = 1.6;
        gain.gain.setValueAtTime(0.075, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      }

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(now, Math.random() * 0.8, 0.12);
    }

    playJump() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.18);

      // Soft cloak cloth puff
      if (this.noiseBuffer) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(600, now);
        filter.frequency.exponentialRampToValueAtTime(1350, now + 0.12);
        filter.Q.value = 1.2;
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.07, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        src.connect(filter);
        filter.connect(ng);
        ng.connect(this.masterGain);
        src.start(now, Math.random(), 0.15);
      }
    }

    playLand(impact = 0.5, surface = 'stone') {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const strength = Math.max(0.25, Math.min(1, impact));

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = surface === 'wood' ? 'triangle' : 'sine';
      const baseFreq = surface === 'wood' ? 140 : 112;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.11);
      gain.gain.setValueAtTime(0.14 * strength, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.14);

      if (this.noiseBuffer) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = surface === 'wood' ? 760 : 950;
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.11 * strength, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        src.connect(filter);
        filter.connect(ng);
        ng.connect(this.masterGain);
        src.start(now, Math.random(), 0.12);
      }
    }

    playShard() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      if (now - this.lastShardTime < 2.2) {
        this.shardCombo = Math.min(this.shardCombo + 1, 6);
      } else {
        this.shardCombo = 0;
      }
      this.lastShardTime = now;

      // Warm Lydian/pentatonic ancient ceramic chime
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
      const base = scale[this.shardCombo % scale.length];

      [base, base * 1.5].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        gain.gain.setValueAtTime(idx === 0 ? 0.16 : 0.06, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.045 + 0.72);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.78);
      });
    }

    playPotClink(cracked = false) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const freqs = cracked ? [680, 1020, 1510, 890] : [760, 1140];
      freqs.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        const delay = i * (cracked ? 0.018 : 0.01);
        osc.frequency.setValueAtTime(f * (0.94 + Math.random() * 0.12), now + delay);
        osc.frequency.exponentialRampToValueAtTime(f * 0.85, now + delay + 0.16);
        gain.gain.setValueAtTime(cracked ? 0.07 : 0.055, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + (cracked ? 0.2 : 0.12));
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now + delay);
        osc.stop(now + delay + 0.22);
      });
    }

    playCheckpoint() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const notes = [329.63, 440.0, 554.37, 659.25];
      notes.forEach((f, idx) => {
        const t = now + idx * 0.08;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.9);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.95);
      });
    }

    playComplete() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      // Resonant ancient bronze-and-kiln bell chord
      const chord = [220, 329.63, 440, 554.37, 659.25, 880];
      chord.forEach((f, idx) => {
        const t = now + idx * 0.11;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(0.0007, t + 2.4);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 2.5);
      });
    }

    playInspect() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.22);
    }

    playSoftReset() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.22);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.26);
    }

    playMirrorGrab(grab = true) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      if (grab) {
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(360, now + 0.08);
      } else {
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.09);
      }
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.12);
    }

    playMirrorTick(angleNorm = 0.5) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const base = 360 + Math.max(0, Math.min(1, angleNorm)) * 180;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 0.62, now + 0.032);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.05);
    }

    playBeamPulse(progress = 0.5) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const freq = 330 + progress * 330;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    playReceptorIgnite(isMain = false) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const notes = isMain
        ? [392.0, 493.88, 587.33, 783.99, 987.77]
        : [440.0, 554.37, 659.25];
      notes.forEach((f, idx) => {
        const t = now + idx * 0.065;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(isMain ? 0.13 : 0.1, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + (isMain ? 1.5 : 0.9));
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + (isMain ? 1.6 : 1.0));
      });
    }

    playDoorOpen() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 180;
      osc.frequency.setValueAtTime(72, now);
      osc.frequency.linearRampToValueAtTime(54, now + 1.1);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.25);

      if (this.noiseBuffer) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const nf = this.ctx.createBiquadFilter();
        nf.type = 'bandpass';
        nf.frequency.value = 210;
        nf.Q.value = 1.1;
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.09, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 1.15);
        src.connect(nf);
        nf.connect(ng);
        ng.connect(this.masterGain);
        src.start(now, Math.random() * 0.5, 1.2);
      }
    }

    playRelayAwaken() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((f, idx) => {
        const t = now + idx * 0.045;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.55);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.6);
      });
    }

    playCollectorHum(progress = 0.5) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const base = 180 + progress * 260;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.linearRampToValueAtTime(base * 1.12, now + 0.16);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055 + progress * 0.03, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.24);
    }

    playKilnIgnite() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      // Grand resonant kiln turbine ignition chord
      const chord = [110, 164.81, 220, 277.18, 329.63, 440, 659.25, 880];
      chord.forEach((f, idx) => {
        const t = now + idx * 0.075;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx < 3 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(idx < 2 ? 0.11 : 0.095, t);
        gain.gain.exponentialRampToValueAtTime(0.0007, t + 2.8);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 2.9);
      });
      // Soft furnace rush whoosh
      if (this.noiseBuffer) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const nf = this.ctx.createBiquadFilter();
        nf.type = 'lowpass';
        nf.frequency.setValueAtTime(180, now);
        nf.frequency.exponentialRampToValueAtTime(920, now + 0.45);
        nf.frequency.exponentialRampToValueAtTime(220, now + 2.1);
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.001, now);
        ng.gain.linearRampToValueAtTime(0.14, now + 0.22);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
        src.connect(nf);
        nf.connect(ng);
        ng.connect(this.masterGain);
        src.start(now, 0, 2.3);
      }
    }

    playBlockSlide() {
      if (!this.ctx || !this.noiseBuffer || this.muted) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 340 + Math.random() * 90;
      filter.Q.value = 2.0;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(now, Math.random() * 0.6, 0.095);
    }

    playPolarityConnect() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const notes = [392.0, 523.25, 659.25, 783.99];
      notes.forEach((f, idx) => {
        const t = now + idx * 0.032;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.03, t + 0.25);
        gain.gain.setValueAtTime(0.09, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.46);
      });
    }

    playPolarityRepel() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(105, now + 0.14);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    playCircuitComplete() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
      chord.forEach((f, idx) => {
        const t = now + idx * 0.06;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx < 2 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 1.4);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 1.5);
      });
    }

    playBridgeBuild() {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      // Ascending crystallized bridge chord
      const chord = [220, 277.18, 329.63, 440, 554.37, 659.25, 880];
      chord.forEach((f, idx) => {
        const t = now + idx * 0.055;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx < 2 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.015, t + 0.55);
        gain.gain.setValueAtTime(idx < 2 ? 0.1 : 0.085, t);
        gain.gain.exponentialRampToValueAtTime(0.0007, t + 1.25);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 1.35);
      });
    }
  }

  window.CH.WorkshopAudio = WorkshopAudio;
})();
