import { loadBgmTrack, pageTrackGains, pickGlobalBgmTrack, type BgmScore, type BgmTrackId } from '../content/page-bgm.ts';
import { createProductionSoundscape } from './production-soundscape.ts';

// Seconds of notes queued ahead: a main-thread stall shorter than this does not affect the BGM.
const musicLookahead = 1;
const musicTickMs = 25;
const musicFadeSeconds = 0.04;
// Lead before the first note of a new score, or after a stall, so it is not scheduled in the past.
const musicResumeLead = 0.02;
// Music bus boost: 1.6, then +30% when the scores were replaced, then +200% (x3) twice, then -30% (x0.7), all at the user's request.
const musicGainMultiplier = 13.104;
// Dedicated gain for mahjong acoustic SFX before soft-limiting into effectsBus so their loudness matches BGM.
const mahjongGainMultiplier = 4.5;
// Music soft limiter: samples up to `musicKnee` pass unchanged; louder ones bend smoothly
// toward 1 instead of clipping. The curve covers inputs up to `musicLimitRange`.
const musicKnee = 0.7;
const musicLimitRange = 4;
function musicLimitCurve() {
  const size = 4097;
  const curve = new Float32Array(size);
  for (let i = 0; i < size; i += 1) {
    const x = (i / (size - 1) * 2 - 1) * musicLimitRange;
    const magnitude = Math.abs(x);
    const y = magnitude <= musicKnee ? magnitude
      : musicKnee + (1 - musicKnee) * Math.tanh((magnitude - musicKnee) / (1 - musicKnee));
    curve[i] = Math.sign(x) * y;
  }
  return curve;
}
const hz = (note) => 440 * 2 ** ((note - 69) / 12);
// One row per last visible slot: its pop, the bright star peak, then the softer echo.
const rewardPitches = [
  [72, 79, 84],
  [76, 81, 84],
  [79, 84, 88],
  [81, 84, 88],
  [84, 88, 91],
];

export type MahjongSfxKind =
  | 'select'
  | 'drawTile'
  | 'tile'
  | 'call'
  | 'riichi'
  | 'dealIn'
  | 'win'
  | 'draw'
  | 'scoreFlow'
  | 'matchEnd';

export function createFarmAudio() {
  let audio;
  let volume = { music: 0, sound: 0 };
  const track: BgmTrackId = pickGlobalBgmTrack();
  let trackScore: BgmScore | undefined;
  let trackLoad: Promise<void> | undefined;
  let musicSchedule;
  let visible = !document.hidden;
  let musicBus;
  let effectsBus;
  let mahjongBus;
  const rewardVoices = new Set<ReturnType<typeof tone>>();
  let lastTyping = -Infinity;
  let typingPulse;
  let rainAmount = 0;
  let rainBuffer;
  let rainVoice;
  let mahjongNoiseBuffer;
  let mahjongPluckBuffer;
  let mahjongPluckBaseHz = 220;
  const productionAmbience = createProductionSoundscape({
    getContext: () => audio,
    getBus: () => effectsBus,
    isEnabled: () => audio?.state === 'running' && visible && volume.sound > 0,
  });

  function syncRain() {
    const active = audio?.state === 'running' && visible && volume.sound > 0 && rainAmount > 0;
    if (!active) {
      if (!rainVoice || rainVoice.stopping) return;
      rainVoice.stopping = true;
      const now = audio.currentTime;
      rainVoice.gain.gain.setTargetAtTime(0, now, 0.02);
      rainVoice.source.stop(now + 0.1);
      return;
    }
    // A stopped BufferSource cannot be restarted. Let its short fade finish
    // before replacing it, including rapid page/volume/visibility changes.
    if (rainVoice?.stopping) return;
    if (!rainVoice) {
      if (!rainBuffer) {
        rainBuffer = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate);
        const samples = rainBuffer.getChannelData(0);
        for (let index = 0; index < samples.length; index += 1) samples[index] = Math.random() * 2 - 1;
      }
      const source = audio.createBufferSource();
      const highpass = audio.createBiquadFilter();
      const lowpass = audio.createBiquadFilter();
      const gain = audio.createGain();
      source.buffer = rainBuffer;
      source.loop = true;
      highpass.type = 'highpass';
      highpass.frequency.value = 180;
      highpass.Q.value = 0.5;
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 1800;
      lowpass.Q.value = 0.5;
      gain.gain.value = 0;
      source.connect(highpass).connect(lowpass).connect(gain).connect(effectsBus);
      const voice = { source, highpass, lowpass, gain, level: -1, stopping: false };
      rainVoice = voice;
      source.onended = () => {
        source.disconnect();
        highpass.disconnect();
        lowpass.disconnect();
        gain.disconnect();
        if (rainVoice === voice) {
          rainVoice = undefined;
          syncRain();
        }
      };
      source.start();
    }
    if (rainVoice.level !== rainAmount) {
      const increasing = rainAmount > rainVoice.level;
      rainVoice.level = rainAmount;
      rainVoice.gain.gain.setTargetAtTime(rainAmount * 0.006, audio.currentTime, increasing ? 0.8 : 0.055);
    }
  }

  function note(value, start, duration, bus, type, level, attack = 0.035, schedule) {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const rise = Math.min(attack, duration);
    oscillator.type = type;
    oscillator.frequency.value = hz(value);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + rise);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(bus);
    const voice = { oscillator, gain, start, duration, level, attack: rise, stopping: false };
    if (schedule) schedule.voices.add(voice);
    // Keep the onended property available for the dialogue pulse's own cleanup.
    oscillator.addEventListener('ended', () => {
      oscillator.disconnect();
      gain.disconnect();
      if (!schedule) return;
      schedule.voices.delete(voice);
      if (schedule.retired && !schedule.voices.size) schedule.gain.disconnect();
    }, { once: true });
    oscillator.start(start);
    oscillator.stop(start + duration + 0.01);
    return oscillator;
  }

  function effectsAudible() {
    return visible && volume.sound > 0 && audio?.state === 'running';
  }

  // One pitched effect voice: a short attack, then an exponential decay while the
  // pitch glides from `from` to `to` Hz. Pure tones, so no hiss.
  function tone(type, from, to, duration, level, attack, { glide = duration, bodyEnd = 0 } = {}) {
    const start = audio.currentTime;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    if (to !== from) oscillator.frequency.exponentialRampToValueAtTime(to, start + glide);
    gain.gain.value = 0;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + attack);
    // Let reward fundamentals ring before the tail. Knocks and overtones decay immediately.
    if (bodyEnd) gain.gain.exponentialRampToValueAtTime(level * 0.55, start + bodyEnd);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(effectsBus);
    const voice = { oscillator, gain, stopping: false };
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
      rewardVoices.delete(voice);
      if (typingPulse === voice) typingPulse = undefined;
    };
    oscillator.start(start);
    oscillator.stop(start + duration + 0.01);
    return voice;
  }

  function stopReward() {
    if (!rewardVoices.size) return;
    const now = audio.currentTime;
    for (const voice of rewardVoices) {
      const { oscillator, gain } = voice;
      // The context clock can freeze mid-release. Detach even fading voices before resume.
      if (audio.state !== 'running') {
        gain.disconnect();
        oscillator.stop(now);
        rewardVoices.delete(voice);
        continue;
      }
      if (voice.stopping) continue;
      voice.stopping = true;
      const level = gain.gain.value;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(level, now);
      gain.gain.linearRampToValueAtTime(0, now + 0.015);
      oscillator.stop(now + 0.015);
    }
  }

  // The banner emits only the current visual beat. Never queue the rest of the phrase.
  function rewardCue(phase: 'pop' | 'spark' | 'glint' | 'close', index: number) {
    if (!effectsAudible()) { stopReward(); return; }
    // A short glass strike. Roll off the higher partials as the melody climbs.
    const partial = (frequency: number, duration: number, level: number) => {
      const gain = level * Math.min(1, 1600 / frequency);
      rewardVoices.add(tone('sine', frequency, frequency, duration, gain, 0.0015));
    };
    if (phase === 'close') {
      stopReward();
      rewardVoices.add(tone('sine', hz(79), hz(72), 0.17, 0.27, 0.003, { glide: 0.08, bodyEnd: 0.045 }));
      partial(hz(79) * 2, 0.055, 0.045);
      return;
    }
    const [pop, spark, glint] = rewardPitches[index];
    if (phase === 'pop') {
      const pitch = hz(pop);
      rewardVoices.add(tone('sine', pitch, pitch, 0.205, 0.4, 0.002, { bodyEnd: 0.055 }));
      partial(pitch * 2.01, 0.15, 0.095);
      partial(pitch * 3.8, 0.055, 0.05);
    } else if (phase === 'spark') {
      const pitch = hz(spark);
      rewardVoices.add(tone('sine', pitch, pitch, 0.46, 0.315, 0.0025, { bodyEnd: 0.1 }));
      partial(pitch * 2.01, 0.27, 0.09);
      partial(pitch * 3.04, 0.095, 0.045);
    } else {
      const pitch = hz(glint);
      rewardVoices.add(tone('sine', pitch, pitch, 0.17, 0.15, 0.002, { bodyEnd: 0.055 }));
      partial(pitch * 2.01, 0.09, 0.035);
    }
  }

  // A soft wooden knock for a successful action: a low body that drops in pitch
  // and a quiet higher tick that marks the contact.
  function knock() {
    if (!effectsAudible()) return;
    tone('sine', 310, 185, 0.17, 0.34, 0.004);
    tone('triangle', 1250, 940, 0.055, 0.05, 0.002);
  }

  function mahjongJitter(spread = 0.035) {
    return 1 + (Math.random() * 2 - 1) * spread;
  }

  function ensureMahjongNoiseBuffer() {
    if (!mahjongNoiseBuffer) {
      const length = Math.max(1, Math.ceil(audio.sampleRate * 0.18));
      mahjongNoiseBuffer = audio.createBuffer(1, length, audio.sampleRate);
      const samples = mahjongNoiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
    }
    return mahjongNoiseBuffer;
  }

  // Pre-baked Karplus-Strong plucked string (A3 ~220Hz) for guzheng / koto / harp timbres.
  // Baked long enough (2.4s) so high-register playback rates (up to E6) still ring smoothly.
  function ensureMahjongPluckBuffer() {
    if (!mahjongPluckBuffer) {
      const sampleRate = audio.sampleRate;
      // 2-point averaging adds 0.5 sample group delay; record exact tuned base Hz.
      const period = Math.max(2, Math.round(sampleRate / 220 - 0.5));
      mahjongPluckBaseHz = sampleRate / (period + 0.5);
      const length = Math.max(period + 2, Math.ceil(sampleRate * 2.4));
      mahjongPluckBuffer = audio.createBuffer(1, length, sampleRate);
      const samples = mahjongPluckBuffer.getChannelData(0);
      let seed = 0x2f6e2b1;
      const nextRand = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return (seed / 0xffffffff) * 2 - 1;
      };
      let sum = 0;
      for (let i = 0; i < period; i += 1) {
        const v = nextRand();
        samples[i] = v;
        sum += v;
      }
      const mean = sum / period;
      for (let i = 0; i < period; i += 1) samples[i] -= mean;
      const scratch = new Float32Array(period);
      for (let pass = 0; pass < 2; pass += 1) {
        for (let i = 0; i < period; i += 1) {
          const prev = samples[(i - 1 + period) % period];
          const next = samples[(i + 1) % period];
          scratch[i] = 0.25 * prev + 0.5 * samples[i] + 0.25 * next;
        }
        samples.set(scratch);
      }
      let smoothMean = 0;
      for (let i = 0; i < period; i += 1) smoothMean += samples[i];
      smoothMean /= period;
      for (let i = 0; i < period; i += 1) samples[i] -= smoothMean;
      for (let i = period; i < length; i += 1) {
        const a = samples[i - period];
        const b = i - period - 1 >= 0 ? samples[i - period - 1] : samples[period - 1];
        samples[i] = 0.994 * 0.5 * (a + b);
      }
      const tailSamples = Math.min(length, Math.ceil(sampleRate * 0.04));
      for (let i = 0; i < tailSamples; i += 1) {
        samples[length - 1 - i] *= i / tailSamples;
      }
      let peak = 0;
      for (let i = 0; i < length; i += 1) {
        const abs = Math.abs(samples[i]);
        if (abs > peak) peak = abs;
      }
      if (peak > 0.0001) {
        const scale = 0.88 / peak;
        for (let i = 0; i < length; i += 1) samples[i] *= scale;
      }
    }
    return mahjongPluckBuffer;
  }

  function mahjongNoiseBurst(
    start: number,
    duration: number,
    level: number,
    freq: number,
    q: number,
    filterType: 'bandpass' | 'highpass' = 'bandpass',
    attack = 0.002,
  ) {
    if (level <= 0.0001) return;
    const buffer = ensureMahjongNoiseBuffer();
    const playDur = Math.max(0.005, Math.min(duration, buffer.duration - 0.01));
    const maxOffset = Math.max(0, buffer.duration - playDur - 0.008);
    const offset = Math.random() * maxOffset;
    const rise = Math.min(attack, playDur * 0.4);
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = buffer;
    filter.type = filterType;
    filter.frequency.value = Math.min(audio.sampleRate * 0.45, freq);
    filter.Q.value = q;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + rise);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + playDur);
    source.connect(filter).connect(gain).connect(mahjongBus);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    source.start(start, offset);
    source.stop(start + playDur + 0.006);
  }

  // Physical modal impact: a 2-4ms noise impulse excites parallel high-Q bandpass
  // resonators paired with matched damped sine partials for consistent bone/ceramic/wood hits.
  function modalHit(
    start: number,
    modes: Array<{ freq: number; q: number; gain: number; decay?: number }>,
    noiseLevel = 0.06,
    options: { jitter?: number; impulseDur?: number; noiseFreq?: number; noiseQ?: number } = {},
  ) {
    const buffer = ensureMahjongNoiseBuffer();
    const pitchScale = mahjongJitter(options.jitter ?? 0.035);
    const impulseDur = Math.max(0.002, Math.min(0.004, options.impulseDur ?? 0.003));
    const nyquistLimit = audio.sampleRate * 0.45;
    let maxDecay = 0.025;
    for (const mode of modes) {
      const decay = mode.decay ?? Math.min(0.045, Math.max(0.014, (mode.q / (Math.PI * mode.freq)) * 2.2));
      if (decay > maxDecay) maxDecay = decay;
    }
    const ringTail = Math.min(buffer.duration - 0.008, maxDecay + 0.025);
    const maxOffset = Math.max(0, buffer.duration - ringTail - 0.006);
    const offset = Math.random() * maxOffset;

    const source = audio.createBufferSource();
    const impulseGain = audio.createGain();
    source.buffer = buffer;
    impulseGain.gain.setValueAtTime(0, start);
    impulseGain.gain.linearRampToValueAtTime(1, start + 0.0006);
    impulseGain.gain.exponentialRampToValueAtTime(0.0001, start + impulseDur);
    impulseGain.gain.setValueAtTime(0, start + impulseDur + 0.0004);
    source.connect(impulseGain);

    const branchNodes: AudioNode[] = [];
    for (const mode of modes) {
      const f = Math.min(nyquistLimit, mode.freq * pitchScale * mahjongJitter(0.008));
      const decay = mode.decay ?? Math.min(0.045, Math.max(0.014, (mode.q / (Math.PI * f)) * 2.2));
      // Bandpass-excited surface resonance
      const filter = audio.createBiquadFilter();
      const modeGain = audio.createGain();
      filter.type = 'bandpass';
      filter.frequency.value = f;
      filter.Q.value = mode.q;
      const qComp = Math.min(4.5, Math.sqrt((mode.q * audio.sampleRate) / Math.max(400, 2 * f))) * 0.3;
      modeGain.gain.value = mode.gain * qComp;
      impulseGain.connect(filter).connect(modeGain).connect(mahjongBus);
      branchNodes.push(filter, modeGain);

      // Matched damped pure-sine modal partial (zero pitch glide) for solid acoustic clarity
      const bodyLevel = mode.gain * 0.34;
      if (bodyLevel > 0.0005) {
        const osc = audio.createOscillator();
        const oscGain = audio.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, start);
        oscGain.gain.setValueAtTime(0, start);
        oscGain.gain.linearRampToValueAtTime(bodyLevel, start + 0.0009);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
        osc.connect(oscGain).connect(mahjongBus);
        osc.onended = () => {
          osc.disconnect();
          oscGain.disconnect();
        };
        osc.start(start);
        osc.stop(start + decay + 0.008);
      }
    }

    source.onended = () => {
      source.disconnect();
      impulseGain.disconnect();
      for (const node of branchNodes) node.disconnect();
    };
    source.start(start, offset);
    source.stop(start + ringTail);

    if (noiseLevel > 0.0005) {
      mahjongNoiseBurst(
        start,
        impulseDur * 2.4,
        noiseLevel,
        (options.noiseFreq ?? 3000) * pitchScale,
        options.noiseQ ?? 1.5,
        'bandpass',
        0.0008,
      );
    }
  }

  function mahjongPluck(
    midi: number,
    start: number,
    duration: number,
    level: number,
    options: { lowpass?: number; attack?: number } = {},
  ) {
    if (level <= 0.0001) return;
    const buffer = ensureMahjongPluckBuffer();
    const freq = hz(midi);
    const rate = freq / mahjongPluckBaseHz;
    const maxPlayable = Math.max(0.04, buffer.duration / rate - 0.008);
    const actualDur = Math.max(0.04, Math.min(duration, maxPlayable));
    const rise = Math.min(options.attack ?? 0.0025, actualDur * 0.15);
    const mid = Math.max(rise + 0.005, actualDur * 0.55);

    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = buffer;
    source.playbackRate.setValueAtTime(rate, start);
    filter.type = 'lowpass';
    filter.frequency.value = Math.min(
      audio.sampleRate * 0.45,
      options.lowpass ?? Math.min(5800, Math.max(1800, freq * 4.8)),
    );
    filter.Q.value = 0.7;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + rise);
    if (mid < actualDur - 0.005) {
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, level * 0.45), start + mid);
    }
    gain.gain.exponentialRampToValueAtTime(0.0001, start + actualDur);
    source.connect(filter).connect(gain).connect(mahjongBus);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    source.start(start);
    source.stop(start + actualDur + 0.006);
  }

  // Delicate wind-chime / bell upper partials (pure sine, zero glide) layered over plucks.
  function mahjongBellOvertones(midi: number, start: number, duration: number, level: number) {
    if (level <= 0.0001) return;
    const base = hz(midi);
    const nyquistLimit = audio.sampleRate * 0.45;
    const partials = [
      { mult: 2.0, durScale: 1.0, gainScale: 1.0 },
      { mult: 2.756, durScale: 0.62, gainScale: 0.45 },
    ];
    for (const partial of partials) {
      const freq = base * partial.mult;
      if (freq >= nyquistLimit) continue;
      const dur = duration * partial.durScale;
      const amp = level * partial.gainScale * Math.min(1, 2400 / freq);
      if (amp <= 0.0002) continue;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(amp, start + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain).connect(mahjongBus);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(start);
      osc.stop(start + dur + 0.008);
    }
  }

  // Clean, tight acoustic taiko strike: pure sine 150Hz -> 72Hz in 42ms, 170ms clean decay.
  function mahjongTaikoHit(start: number, level: number) {
    if (level <= 0.0001) return;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, start);
    osc.frequency.exponentialRampToValueAtTime(72, start + 0.042);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + 0.002);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, level * 0.42), start + 0.048);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);
    osc.connect(gain).connect(mahjongBus);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(start);
    osc.stop(start + 0.18);
  }

  function playMahjong(kind: MahjongSfxKind) {
    if (!effectsAudible()) return;
    const now = audio.currentTime;

    if (kind === 'select') {
      // Crisp, light fingertip tap on an ivory mahjong tile (~35ms).
      modalHit(now, [
        { freq: 2300, q: 14, gain: 0.14, decay: 0.022 },
        { freq: 4200, q: 10, gain: 0.09, decay: 0.015 },
      ], 0.035, { impulseDur: 0.002, noiseFreq: 3400, noiseQ: 1.8 });
      return;
    }

    if (kind === 'drawTile') {
      // Soft felt brush (15ms @ 1600Hz) + delicate tile contact (3200Hz, ~55ms).
      mahjongNoiseBurst(now, 0.018, 0.09, 1600 * mahjongJitter(0.035), 1.6, 'bandpass', 0.004);
      modalHit(now + 0.016, [
        { freq: 1950, q: 12, gain: 0.11, decay: 0.022 },
        { freq: 3200, q: 14, gain: 0.14, decay: 0.018 },
      ], 0.03, { impulseDur: 0.0022, noiseFreq: 2800, noiseQ: 1.6 });
      return;
    }

    if (kind === 'tile') {
      // Authentic mahjong tile clack on felt wood table (~65ms): 3 ceramic modes + 14ms 460Hz felt thud.
      modalHit(now, [
        { freq: 460, q: 2.5, gain: 0.14, decay: 0.015 },
        { freq: 1380, q: 14, gain: 0.30, decay: 0.032 },
        { freq: 2750, q: 18, gain: 0.28, decay: 0.024 },
        { freq: 4850, q: 12, gain: 0.18, decay: 0.016 },
      ], 0.10, { impulseDur: 0.003, noiseFreq: 3100, noiseQ: 1.5 });
      mahjongNoiseBurst(now, 0.014, 0.22, 460 * mahjongJitter(0.035), 2.5, 'bandpass', 0.0012);
      return;
    }

    if (kind === 'call') {
      // Decisive two-beat hardwood hyoshigi clapper + ceramic snap (46ms spacing, ~140ms).
      modalHit(now, [
        { freq: 880, q: 11, gain: 0.24, decay: 0.034 },
        { freq: 1860, q: 16, gain: 0.30, decay: 0.028 },
        { freq: 3450, q: 14, gain: 0.20, decay: 0.018 },
      ], 0.11, { impulseDur: 0.003, noiseFreq: 2600, noiseQ: 1.6 });
      modalHit(now + 0.046, [
        { freq: 1080, q: 12, gain: 0.26, decay: 0.040 },
        { freq: 2280, q: 18, gain: 0.34, decay: 0.034 },
        { freq: 4150, q: 15, gain: 0.24, decay: 0.022 },
      ], 0.13, { impulseDur: 0.0032, noiseFreq: 3200, noiseQ: 1.7 });
      return;
    }

    if (kind === 'riichi') {
      // Sideways tile drop + riichi stick tap (+35ms) + pure-fifth koto/wind-chime E5 -> B5 (~520ms).
      modalHit(now, [
        { freq: 1380, q: 14, gain: 0.28, decay: 0.028 },
        { freq: 2750, q: 18, gain: 0.26, decay: 0.022 },
        { freq: 4850, q: 12, gain: 0.16, decay: 0.015 },
      ], 0.10, { impulseDur: 0.003, noiseFreq: 3000, noiseQ: 1.5 });
      mahjongNoiseBurst(now, 0.014, 0.20, 460 * mahjongJitter(0.035), 2.5, 'bandpass', 0.0012);
      modalHit(now + 0.035, [
        { freq: 2450, q: 16, gain: 0.22, decay: 0.026 },
        { freq: 4600, q: 15, gain: 0.20, decay: 0.018 },
      ], 0.06, { impulseDur: 0.0022, noiseFreq: 3800, noiseQ: 1.8 });
      mahjongPluck(76, now + 0.058, 0.34, 0.28, { lowpass: 4400 });
      mahjongBellOvertones(76, now + 0.058, 0.28, 0.045);
      mahjongPluck(83, now + 0.148, 0.37, 0.32, { lowpass: 5200 });
      mahjongBellOvertones(83, now + 0.148, 0.36, 0.055);
      return;
    }

    if (kind === 'dealIn') {
      // Clean punchy taiko impact + firework burst + 4 crisp staggered spark crackles (~460ms).
      mahjongNoiseBurst(now, 0.024, 0.34, 1800, 1.1, 'bandpass', 0.001);
      mahjongNoiseBurst(now, 0.028, 0.26, 5200, 1.2, 'highpass', 0.001);
      modalHit(now, [
        { freq: 1180, q: 10, gain: 0.22, decay: 0.024 },
        { freq: 2950, q: 12, gain: 0.20, decay: 0.018 },
      ], 0.08, { impulseDur: 0.003, noiseFreq: 3600, noiseQ: 1.2 });
      mahjongTaikoHit(now, 0.42);
      const sparks = [
        { delay: 0.045, freq: 4100, dur: 0.032, level: 0.22, q: 1.8 },
        { delay: 0.095, freq: 5600, dur: 0.028, level: 0.19, q: 2.0 },
        { delay: 0.150, freq: 4700, dur: 0.036, level: 0.17, q: 1.9 },
        { delay: 0.220, freq: 6100, dur: 0.042, level: 0.14, q: 1.7 },
      ];
      for (const spark of sparks) {
        const f = spark.freq * mahjongJitter(0.035);
        mahjongNoiseBurst(now + spark.delay, spark.dur, spark.level, f, spark.q, 'bandpass', 0.001);
        mahjongNoiseBurst(now + spark.delay + 0.004, spark.dur * 0.7, spark.level * 0.55, Math.min(6200, f * 1.15), 1.0, 'highpass', 0.001);
      }
      mahjongNoiseBurst(now + 0.26, 0.16, 0.055, 4400, 1.1, 'highpass', 0.015);
      return;
    }

    if (kind === 'win') {
      // Warm pentatonic guzheng arpeggio C5 -> D5 -> E5 -> G5 -> C6 + soft tonic chord overlay (~780ms).
      const notes = [
        { midi: 72, delay: 0.000, duration: 0.42, level: 0.24 },
        { midi: 74, delay: 0.060, duration: 0.40, level: 0.24 },
        { midi: 76, delay: 0.122, duration: 0.40, level: 0.25 },
        { midi: 79, delay: 0.188, duration: 0.42, level: 0.27 },
        { midi: 84, delay: 0.258, duration: 0.48, level: 0.31 },
      ];
      for (const item of notes) {
        mahjongPluck(item.midi, now + item.delay, item.duration, item.level);
      }
      mahjongPluck(76, now + 0.272, 0.46, 0.12, { lowpass: 3400 });
      mahjongPluck(79, now + 0.284, 0.46, 0.14, { lowpass: 3800 });
      mahjongBellOvertones(84, now + 0.258, 0.48, 0.04);
      return;
    }

    if (kind === 'scoreFlow') {
      // 4 cascading tenbo/ceramic-bead micro-taps (52ms spacing, rising pitch) + bright G5 pluck (~320ms).
      const beads = [1900, 2300, 2750, 3200];
      for (let i = 0; i < beads.length; i += 1) {
        const freq = beads[i];
        modalHit(now + i * 0.052, [
          { freq, q: 16, gain: 0.17 + i * 0.015, decay: 0.020 },
          { freq: freq * 1.78, q: 14, gain: 0.10, decay: 0.014 },
        ], 0.035, { jitter: 0.02, impulseDur: 0.0022, noiseFreq: freq * 1.35, noiseQ: 1.8 });
      }
      mahjongPluck(79, now + 0.185, 0.16, 0.20, { lowpass: 4600 });
      return;
    }

    if (kind === 'matchEnd') {
      // Grand ascending pentatonic guzheng flourish C5 -> E5 -> G5 -> A5 -> C6 -> E6 + wind-chime shimmer (~950ms).
      const notes = [
        { midi: 72, delay: 0.000, duration: 0.48, level: 0.24 },
        { midi: 76, delay: 0.072, duration: 0.46, level: 0.24 },
        { midi: 79, delay: 0.144, duration: 0.46, level: 0.25 },
        { midi: 81, delay: 0.218, duration: 0.46, level: 0.26 },
        { midi: 84, delay: 0.296, duration: 0.48, level: 0.30 },
        { midi: 88, delay: 0.382, duration: 0.40, level: 0.30 },
      ];
      for (const item of notes) {
        mahjongPluck(item.midi, now + item.delay, item.duration, item.level);
      }
      mahjongPluck(72, now + 0.382, 0.52, 0.16, { lowpass: 2800 });
      mahjongPluck(79, now + 0.394, 0.50, 0.14, { lowpass: 3600 });
      mahjongBellOvertones(84, now + 0.296, 0.48, 0.04);
      mahjongBellOvertones(88, now + 0.382, 0.55, 0.06);
      return;
    }

    // 'draw': restrained wooden-fish knock + soft low-passed descending guzheng G4 -> D4 (~480ms).
    modalHit(now, [
      { freq: 640, q: 12, gain: 0.22, decay: 0.048 },
      { freq: 1260, q: 14, gain: 0.14, decay: 0.032 },
    ], 0.04, { impulseDur: 0.0032, noiseFreq: 1400, noiseQ: 2.0 });
    mahjongPluck(67, now + 0.042, 0.30, 0.20, { lowpass: 1850 });
    mahjongPluck(62, now + 0.165, 0.31, 0.19, { lowpass: 1450 });
  }

  // Dialogue typing: a rounded "du" per beat. A low triangle tone, softened by a
  // low-pass, holds briefly and then releases, so consecutive beats read as du-du-du.
  // The pitch alternates between two close steps to sound like speech, not a ticker.
  const typingPitches = [415, 466];
  let typingTurn = 0;
  function blip() {
    if (!effectsAudible()) return;
    const start = audio.currentTime;
    const pitch = typingPitches[typingTurn++ % typingPitches.length];
    const oscillator = audio.createOscillator();
    const lowpass = audio.createBiquadFilter();
    const gain = audio.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(pitch, start);
    oscillator.frequency.linearRampToValueAtTime(pitch * 0.97, start + 0.075);
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 1300;
    lowpass.Q.value = 0.4;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.075, start + 0.008);
    gain.gain.setValueAtTime(0.075, start + 0.04);
    gain.gain.linearRampToValueAtTime(0, start + 0.075);
    oscillator.connect(lowpass).connect(gain).connect(effectsBus);
    const voice = { oscillator, gain };
    oscillator.onended = () => {
      oscillator.disconnect();
      lowpass.disconnect();
      gain.disconnect();
      if (typingPulse === voice) typingPulse = undefined;
    };
    oscillator.start(start);
    oscillator.stop(start + 0.085);
    return voice;
  }

  function applyVolume() {
    if (!audio) return;
    if (!effectsAudible()) stopReward();
    musicBus.gain.setTargetAtTime(volume.music / 100 * musicGainMultiplier * (visible ? 1 : 0), audio.currentTime, 0.03);
    effectsBus.gain.setTargetAtTime(volume.sound / 100 * (visible ? 1 : 0), audio.currentTime, 0.03);
  }

  // Quickly silences one schedule: stops its tick, fades its voices in 40 ms and
  // releases its gain node once the last voice has ended.
  function haltSchedule(schedule) {
    clearTimeout(schedule.timer);
    schedule.timer = undefined;
    schedule.retired = true;
    if (musicSchedule === schedule) musicSchedule = undefined;
    const now = audio.currentTime;
    for (const voice of schedule.voices) {
      if (voice.stopping) continue;
      voice.stopping = true;
      const { oscillator, gain, start, duration, level, attack } = voice;
      gain.gain.cancelScheduledValues(now);
      if (start >= now) {
        gain.gain.setValueAtTime(0, now);
        oscillator.stop(now);
        continue;
      }
      // Evaluate this note's original envelope before replacing its automation.
      // This also works where AudioParam.cancelAndHoldAtTime is unavailable.
      const elapsed = now - start;
      const current = elapsed < attack ? level * elapsed / attack
        : elapsed >= duration ? 0.0001
          : level * (0.0001 / level) ** ((elapsed - attack) / (duration - attack));
      gain.gain.setValueAtTime(current, now);
      gain.gain.linearRampToValueAtTime(0, now + musicFadeSeconds);
      oscillator.stop(Math.min(start + duration + 0.01, now + musicFadeSeconds));
    }
    if (!schedule.voices.size) schedule.gain.disconnect();
  }

  // Fast stop for music off, background and non-running audio.
  function stopMusic() {
    if (musicSchedule) haltSchedule(musicSchedule);
    musicSchedule = undefined;
  }

  function ensureTrackLoaded() {
    if (trackScore || trackLoad || volume.music <= 0) return;
    const pending = loadBgmTrack(track).then((score) => {
      trackScore = score;
      if (trackLoad === pending) trackLoad = undefined;
      syncMusic();
    }, () => {
      if (trackLoad === pending) trackLoad = undefined;
    });
    trackLoad = pending;
  }

  function musicEnabled() {
    return audio?.state === 'running' && visible && volume.music > 0;
  }

  function scheduleMusic(schedule) {
    if (musicSchedule !== schedule) return;
    schedule.timer = undefined;
    if (!musicEnabled()) { stopMusic(); return; }
    const now = audio.currentTime;
    // A stalled main thread let the scheduled notes run out: delay the score by the gap so
    // it pauses and then continues from the next unplayed note, without skipping or restarting.
    if (now > schedule.scheduledUntil) schedule.origin += now + musicResumeLead - schedule.scheduledUntil;
    const horizon = now + musicLookahead;
    schedule.scheduledUntil = horizon;
    const { score } = schedule;
    const secondsPerBeat = 60 / score.bpm;
    const loudness = pageTrackGains[schedule.track] ?? 1;
    score.voices.forEach((voice, index) => {
      if (!voice.notes.length) return;
      const position = schedule.positions[index];
      while (true) {
        const [beat, pitch, duration] = voice.notes[position.cursor];
        const start = schedule.origin + (position.loop * score.loopBeats + beat) * secondsPerBeat;
        if (start >= horizon) break;
        position.cursor += 1;
        if (position.cursor === voice.notes.length) {
          position.cursor = 0;
          position.loop += 1;
        }
        if (start < now) continue;
        note(pitch, start, duration * secondsPerBeat, schedule.gain, voice.type, voice.level * loudness, voice.attack, schedule);
      }
    });
    schedule.timer = setTimeout(() => scheduleMusic(schedule), musicTickMs);
  }

  function syncMusic() {
    if (visible && volume.music > 0) ensureTrackLoaded();
    if (!musicEnabled()) { stopMusic(); return; }
    if (musicSchedule || !trackScore) return;
    const now = audio.currentTime;
    // Each schedule owns a gain node: notes -> schedule gain -> musicBus.
    const gain = audio.createGain();
    gain.connect(musicBus);
    gain.gain.setValueAtTime(1, now);
    musicSchedule = {
      track,
      score: trackScore,
      gain,
      voices: new Set(),
      timer: undefined,
      retired: false,
      origin: now + musicResumeLead,
      // Notes starting before this audio time have been handed to the audio thread.
      scheduledUntil: now + musicResumeLead,
      positions: trackScore.voices.map(() => ({ cursor: 0, loop: 0 })),
    };
    scheduleMusic(musicSchedule);
  }

  return {
    configure(settings) { volume = { music: settings.music, sound: settings.sound }; applyVolume(); syncRain(); syncMusic(); productionAmbience.sync(); },
    setVisible(next) { visible = next; applyVolume(); syncRain(); syncMusic(); productionAmbience.sync(); },
    setProductionAmbience(state) { productionAmbience.setState(state); },
    setRain(amount) {
      rainAmount = Number.isFinite(amount) ? Math.round(Math.max(0, Math.min(1, amount)) * 100) / 100 : 0;
      syncRain();
    },
    async unlock() {
      if (!audio) {
        const Context = window.AudioContext ?? (window as any).webkitAudioContext;
        if (!Context) return;
        try {
          audio = new Context();
          musicBus = audio.createGain();
          effectsBus = audio.createGain();
          // musicBus -> scale into the curve's [-1, 1] input -> soft limiter -> output.
          const limiterInput = audio.createGain();
          limiterInput.gain.value = 1 / musicLimitRange;
          const limiter = audio.createWaveShaper();
          limiter.curve = musicLimitCurve();
          musicBus.connect(limiterInput).connect(limiter).connect(audio.destination);
          mahjongBus = audio.createGain();
          mahjongBus.gain.value = mahjongGainMultiplier;
          const mahjongLimiterInput = audio.createGain();
          mahjongLimiterInput.gain.value = 1 / musicLimitRange;
          const mahjongLimiter = audio.createWaveShaper();
          mahjongLimiter.curve = musicLimitCurve();
          mahjongBus.connect(mahjongLimiterInput).connect(mahjongLimiter).connect(effectsBus);
          effectsBus.connect(audio.destination);
          audio.addEventListener('statechange', () => {
            if (!effectsAudible()) stopReward();
            syncMusic(); syncRain(); productionAmbience.sync();
          });
          applyVolume();
        } catch { return; }
      }
      await audio.resume().catch(() => {});
      syncRain();
      syncMusic();
      productionAmbience.sync();
    },
    play() { knock(); },
    playMahjong,
    rewardCue,
    stopReward,
    typeDialogue() {
      if (!audio || audio.currentTime - lastTyping < 0.11) return;
      lastTyping = audio.currentTime;
      typingPulse = blip();
    },
    // Fades the current blip in a few milliseconds: a hard stop would click.
    stopDialogue() {
      if (!typingPulse) return;
      const { oscillator, gain } = typingPulse;
      const now = audio.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0, now, 0.004);
      oscillator.stop(now + 0.03);
      typingPulse = undefined;
    },
  };
}
