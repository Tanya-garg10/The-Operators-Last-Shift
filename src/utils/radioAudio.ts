// Silent-by-default Web Audio API synthesizer + Web Speech API operator voice.
// Never plays automatically; requires explicit user interaction.

const TRANSMISSION_SEGMENTS = [
  'If you can hear this, the station is gone.',
  'But the way home is still open.',
  'I left the light on. Follow the signal.',
];

class RadioAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseGain: GainNode | null = null;
  private toneGain: GainNode | null = null;
  private osc: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private enabled = false;
  private speaking = false;
  private speakSessionId = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isSpeechSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public toggle(signalStrength: number, isLocked: boolean): boolean {
    if (this.enabled) {
      this.disable();
      return false;
    }
    this.enable(signalStrength, isLocked);
    return true;
  }

  public enable(signalStrength: number, isLocked: boolean): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();

      // Generate warm pink-filtered radio static buffer
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.96300 * b1 + white * 0.2965164;
        b2 = 0.57000 * b2 + white * 1.0526913;
        output[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.1848) * 0.28));
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'bandpass';
      this.filter.frequency.value = 1150;
      this.filter.Q.value = 0.8;

      this.noiseGain = this.ctx.createGain();
      this.noiseGain.gain.value = 0;

      noiseSource.connect(this.filter);
      this.filter.connect(this.noiseGain);
      this.noiseGain.connect(this.ctx.destination);
      noiseSource.start();

      // Gentle carrier heterodyne tone
      this.osc = this.ctx.createOscillator();
      this.osc.type = 'sine';
      this.osc.frequency.value = 432;

      this.toneGain = this.ctx.createGain();
      this.toneGain.gain.value = 0;

      this.osc.connect(this.toneGain);
      this.toneGain.connect(this.ctx.destination);
      this.osc.start();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.enabled = true;
    this.update(signalStrength, isLocked);
  }

  public update(signalStrength: number, isLocked: boolean): void {
    if (
      !this.enabled ||
      !this.ctx ||
      !this.noiseGain ||
      !this.toneGain ||
      !this.osc ||
      !this.filter
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    // Audible yet restrained vintage radio levels
    const staticLevel = isLocked
      ? this.speaking
        ? 0.015
        : 0.025
      : Math.max(0.035, (1 - signalStrength) * 0.14);
    const toneLevel = isLocked
      ? 0.014
      : Math.max(0, (signalStrength - 0.45) * 0.065);
    const toneFreq = isLocked ? 440 : 380 + signalStrength * 60;

    this.noiseGain.gain.setTargetAtTime(staticLevel, now, 0.06);
    this.toneGain.gain.setTargetAtTime(toneLevel, now, 0.06);
    this.osc.frequency.setTargetAtTime(toneFreq, now, 0.06);
    this.filter.frequency.setTargetAtTime(isLocked ? 720 : 1300, now, 0.08);
  }

  public playLockChime(): void {
    if (!this.enabled || !this.ctx) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.16);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  public speakTransmission(onStateChange?: (isSpeaking: boolean) => void): void {
    if (!this.isSpeechSupported()) {
      onStateChange?.(false);
      return;
    }

    this.stopVoice();
    const sessionId = ++this.speakSessionId;

    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    const preferredVoice =
      voices.find(
        (v) =>
          v.lang.toLowerCase().startsWith('en') &&
          /daniel|david|alex|google uk|natural|aria|mark/i.test(v.name),
      ) || voices.find((v) => v.lang.toLowerCase().startsWith('en'));

    this.speaking = true;
    onStateChange?.(true);

    const speakNext = (index: number) => {
      if (sessionId !== this.speakSessionId) return;
      if (index >= TRANSMISSION_SEGMENTS.length) {
        this.speaking = false;
        onStateChange?.(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(TRANSMISSION_SEGMENTS[index]);
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      utterance.lang = 'en-US';
      utterance.rate = 0.86;
      utterance.pitch = 0.84;
      utterance.volume = 0.95;

      utterance.onend = () => {
        if (sessionId !== this.speakSessionId) return;
        window.setTimeout(() => speakNext(index + 1), 280);
      };

      utterance.onerror = () => {
        if (sessionId !== this.speakSessionId) return;
        this.speaking = false;
        onStateChange?.(false);
      };

      synth.speak(utterance);
    };

    speakNext(0);
  }

  public stopVoice(): void {
    this.speakSessionId += 1;
    this.speaking = false;
    if (this.isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  public disable(): void {
    this.enabled = false;
    this.stopVoice();
    if (this.ctx && this.noiseGain && this.toneGain) {
      const now = this.ctx.currentTime;
      this.noiseGain.gain.setTargetAtTime(0, now, 0.04);
      this.toneGain.gain.setTargetAtTime(0, now, 0.04);
    }
  }

  public dispose(): void {
    this.disable();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const radioAudio = new RadioAudioEngine();
