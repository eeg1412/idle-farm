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

export type BoardGameSfxKind =
  | 'matchStart'
  | 'rankReveal'
  | 'diceRoll'
  | 'diceLand'
  | 'takeoff'
  | 'step'
  | 'jump'
  | 'shortcut'
  | 'bump'
  | 'arrive'
  | 'win'
  | 'click'
  | 'sugorokuBoost'
  | 'sugorokuSlip'
  | 'sugorokuEvent'
  | 'sugorokuItem'
  | 'sugorokuSwap'
  | 'sugorokuRest'
  | 'sugorokuShield'
  | 'sugorokuCalloutGood'
  | 'sugorokuCalloutBad'
  | 'sugorokuCalloutNeutral'
  | 'reversiPlace'
  | 'reversiFlip'
  | 'reversiPass'
  | 'reversiCorner'
  | 'oldMaidDeal'
  | 'oldMaidDraw'
  | 'oldMaidPair'
  | 'oldMaidGhost'
  | 'oldMaidShuffle'
  | 'oldMaidRaise'
  | 'oldMaidOut';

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

  function boardGameTone(
    type: OscillatorType,
    fromHz: number,
    toHz: number,
    start: number,
    duration: number,
    level: number,
    attack = 0.003,
  ) {
    if (level <= 0.0001) return;
    const nyquistLimit = audio.sampleRate * 0.45;
    const startFreq = Math.min(nyquistLimit, Math.max(20, fromHz));
    const endFreq = Math.min(nyquistLimit, Math.max(20, toHz));
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const rise = Math.min(attack, duration * 0.4);
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, start);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    }
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + rise);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(mahjongBus);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(start);
    osc.stop(start + duration + 0.008);
  }

  function boardGameSweep(
    start: number,
    duration: number,
    fromFreq: number,
    toFreq: number,
    level: number,
    q = 2.0,
    attack = 0.015,
  ) {
    if (level <= 0.0001) return;
    const buffer = ensureMahjongNoiseBuffer();
    const nyquistLimit = audio.sampleRate * 0.45;
    const f0 = Math.min(nyquistLimit, Math.max(80, fromFreq));
    const f1 = Math.min(nyquistLimit, Math.max(80, toFreq));
    const rise = Math.min(attack, duration * 0.4);
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = buffer;
    source.loop = true;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(f0, start);
    filter.frequency.exponentialRampToValueAtTime(f1, start + duration);
    filter.Q.value = q;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + rise);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter).connect(gain).connect(mahjongBus);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    source.start(start, Math.random() * Math.max(0.01, buffer.duration - 0.02));
    source.stop(start + duration + 0.008);
  }

  function playBoardGame(kind: BoardGameSfxKind) {
    if (!effectsAudible()) return;
    const now = audio.currentTime;

    if (kind === 'matchStart') {
      // 4 crisp, warm maple piece drops with gently rising pitch + breezy G5 -> C6 -> E6 chime (~420ms).
      const drops = [
        { delay: 0.000, scale: 0.94, gain: 0.80 },
        { delay: 0.042, scale: 1.00, gain: 0.88 },
        { delay: 0.084, scale: 1.07, gain: 0.94 },
        { delay: 0.126, scale: 1.15, gain: 1.00 },
      ];
      for (const drop of drops) {
        modalHit(now + drop.delay, [
          { freq: 560 * drop.scale, q: 6.5, gain: 0.14 * drop.gain, decay: 0.022 },
          { freq: 1380 * drop.scale, q: 12, gain: 0.20 * drop.gain, decay: 0.019 },
          { freq: 2760 * drop.scale, q: 11, gain: 0.10 * drop.gain, decay: 0.013 },
        ], 0.036 * drop.gain, { jitter: 0.025, impulseDur: 0.0022, noiseFreq: 2150, noiseQ: 1.7 });
      }
      const notes = [
        { midi: 79, delay: 0.152, duration: 0.19, level: 0.17 },
        { midi: 84, delay: 0.198, duration: 0.21, level: 0.19 },
        { midi: 88, delay: 0.246, duration: 0.24, level: 0.21 },
      ];
      for (const item of notes) {
        mahjongPluck(item.midi, now + item.delay, item.duration, item.level, { lowpass: 4600 });
      }
      mahjongBellOvertones(88, now + 0.246, 0.22, 0.042);
      return;
    }

    if (kind === 'rankReveal') {
      // Crisp wooden tap + soft G5 marimba overtone for row-by-row ranking reveal (~120ms).
      const pitch = hz(79);
      modalHit(now, [
        { freq: 680, q: 7.5, gain: 0.13, decay: 0.020 },
        { freq: 1620, q: 11, gain: 0.16, decay: 0.016 },
        { freq: 3120, q: 10, gain: 0.08, decay: 0.011 },
      ], 0.028, { jitter: 0.025, impulseDur: 0.002, noiseFreq: 2300, noiseQ: 1.6 });
      boardGameTone('sine', pitch * 0.99, pitch, now + 0.003, 0.115, 0.14, 0.0025);
      boardGameTone('triangle', pitch * 2, pitch * 2, now + 0.003, 0.055, 0.042, 0.002);
      return;
    }

    if (kind === 'diceRoll') {
      // Warm wooden die tumbling across a hardwood board with light felt brush (~250ms).
      const taps = [
        { delay: 0.000, scale: 0.94, gain: 0.85 },
        { delay: 0.044, scale: 1.06, gain: 0.95 },
        { delay: 0.092, scale: 0.98, gain: 0.90 },
        { delay: 0.136, scale: 1.12, gain: 0.80 },
        { delay: 0.184, scale: 1.02, gain: 0.72 },
        { delay: 0.224, scale: 1.16, gain: 0.60 },
      ];
      boardGameSweep(now, 0.23, 750, 1250, 0.045, 1.3, 0.02);
      for (const tap of taps) {
        const t = now + tap.delay + (tap.delay > 0 ? (Math.random() - 0.5) * 0.008 : 0);
        modalHit(t, [
          { freq: 540 * tap.scale, q: 6.5, gain: 0.13 * tap.gain, decay: 0.024 },
          { freq: 1380 * tap.scale, q: 11, gain: 0.19 * tap.gain, decay: 0.020 },
          { freq: 2780 * tap.scale, q: 10, gain: 0.11 * tap.gain, decay: 0.014 },
        ], 0.045 * tap.gain, { jitter: 0.04, impulseDur: 0.0024, noiseFreq: 1900, noiseQ: 1.6 });
      }
      return;
    }

    if (kind === 'diceLand') {
      // Settled hardwood die drop on the table + short micro-bounce (~115ms).
      modalHit(now, [
        { freq: 390, q: 4.5, gain: 0.24, decay: 0.032 },
        { freq: 940, q: 10, gain: 0.28, decay: 0.026 },
        { freq: 2150, q: 12, gain: 0.16, decay: 0.018 },
      ], 0.08, { jitter: 0.03, impulseDur: 0.003, noiseFreq: 1650, noiseQ: 1.5 });
      mahjongNoiseBurst(now, 0.018, 0.18, 430 * mahjongJitter(0.03), 2.2, 'bandpass', 0.0012);
      modalHit(now + 0.044, [
        { freq: 540, q: 6, gain: 0.11, decay: 0.020 },
        { freq: 1320, q: 12, gain: 0.14, decay: 0.017 },
        { freq: 2680, q: 11, gain: 0.08, decay: 0.012 },
      ], 0.035, { jitter: 0.035, impulseDur: 0.002, noiseFreq: 2100, noiseQ: 1.7 });
      return;
    }

    if (kind === 'takeoff') {
      // Crisp wooden piece lift + breezy ascending takeoff glide + bright fifth accent (~320ms).
      modalHit(now, [
        { freq: 620, q: 7, gain: 0.16, decay: 0.024 },
        { freq: 1520, q: 12, gain: 0.20, decay: 0.020 },
      ], 0.04, { impulseDur: 0.0022, noiseFreq: 2200, noiseQ: 1.6 });
      boardGameSweep(now + 0.015, 0.20, 850, 2600, 0.075, 2.2, 0.02);
      boardGameTone('triangle', 340, 880, now + 0.018, 0.19, 0.15, 0.012);
      boardGameTone('sine', 520, 1180, now + 0.028, 0.17, 0.09, 0.015);
      mahjongPluck(79, now + 0.08, 0.20, 0.18, { lowpass: 4200 });
      mahjongPluck(84, now + 0.145, 0.24, 0.22, { lowpass: 4800 });
      return;
    }

    if (kind === 'step') {
      // Crisp, warm maple pawn hop (~55ms) with gentle organic pitch jitter.
      modalHit(now, [
        { freq: 580, q: 6.5, gain: 0.16, decay: 0.022 },
        { freq: 1420, q: 12, gain: 0.24, decay: 0.020 },
        { freq: 2850, q: 11, gain: 0.12, decay: 0.014 },
      ], 0.04, { jitter: 0.045, impulseDur: 0.0022, noiseFreq: 2200, noiseQ: 1.7 });
      return;
    }

    if (kind === 'jump') {
      // Bouncy two-note wooden-marimba hop C5 -> G5 with crisp wood attacks (~230ms).
      const notes = [
        { midi: 72, delay: 0.000, duration: 0.14, level: 0.22 },
        { midi: 79, delay: 0.072, duration: 0.17, level: 0.25 },
      ];
      for (const item of notes) {
        const t = now + item.delay;
        const pitch = hz(item.midi);
        modalHit(t, [
          { freq: pitch * 2.1, q: 10, gain: 0.12, decay: 0.016 },
          { freq: pitch * 3.8, q: 9, gain: 0.07, decay: 0.012 },
        ], 0.028, { jitter: 0.02, impulseDur: 0.002, noiseFreq: 2400, noiseQ: 1.6 });
        boardGameTone('sine', pitch * 0.98, pitch, t, item.duration, item.level, 0.0025);
        boardGameTone('triangle', pitch * 2, pitch * 2, t, item.duration * 0.45, item.level * 0.28, 0.002);
      }
      return;
    }

    if (kind === 'shortcut') {
      // Airy flight-lane whoosh + sparkling ascending pentatonic arpeggio (~480ms).
      boardGameSweep(now, 0.28, 620, 3200, 0.095, 2.0, 0.022);
      const notes = [
        { midi: 72, delay: 0.010, duration: 0.24, level: 0.20 },
        { midi: 74, delay: 0.052, duration: 0.24, level: 0.21 },
        { midi: 76, delay: 0.094, duration: 0.25, level: 0.22 },
        { midi: 79, delay: 0.138, duration: 0.28, level: 0.24 },
        { midi: 84, delay: 0.184, duration: 0.34, level: 0.28 },
      ];
      for (const item of notes) {
        mahjongPluck(item.midi, now + item.delay, item.duration, item.level, { lowpass: 5000 });
      }
      mahjongBellOvertones(84, now + 0.184, 0.32, 0.045);
      return;
    }

    if (kind === 'bump') {
      // Solid wooden collision knock + snappy elastic bounce + trailing tumble tap (~210ms).
      modalHit(now, [
        { freq: 480, q: 6, gain: 0.24, decay: 0.026 },
        { freq: 1240, q: 11, gain: 0.26, decay: 0.022 },
        { freq: 2560, q: 12, gain: 0.16, decay: 0.015 },
      ], 0.075, { jitter: 0.03, impulseDur: 0.0028, noiseFreq: 1950, noiseQ: 1.5 });
      boardGameTone('sine', 520, 235, now + 0.004, 0.052, 0.22, 0.002);
      boardGameTone('triangle', 285, 560, now + 0.052, 0.075, 0.17, 0.004);
      modalHit(now + 0.105, [
        { freq: 720, q: 9, gain: 0.12, decay: 0.020 },
        { freq: 1780, q: 12, gain: 0.13, decay: 0.015 },
      ], 0.03, { jitter: 0.04, impulseDur: 0.002, noiseFreq: 2300, noiseQ: 1.7 });
      return;
    }

    if (kind === 'arrive') {
      // Crisp, clear arrival bell chime C6 -> E6 over a warm G5 pluck (~560ms).
      mahjongPluck(79, now, 0.34, 0.17, { lowpass: 3800 });
      const chimes = [
        { midi: 84, delay: 0.012, duration: 0.38, level: 0.21, overtone: 0.055 },
        { midi: 88, delay: 0.072, duration: 0.44, level: 0.23, overtone: 0.065 },
      ];
      for (const chime of chimes) {
        const t = now + chime.delay;
        const pitch = hz(chime.midi);
        boardGameTone('sine', pitch, pitch, t, chime.duration, chime.level, 0.002);
        mahjongBellOvertones(chime.midi, t, chime.duration, chime.overtone);
      }
      return;
    }

    if (kind === 'win') {
      // Cheerful upbeat major fanfare arpeggio + warm C-major chord bloom (~880ms).
      const fanfare = [
        { midi: 72, delay: 0.000, duration: 0.36, level: 0.22 },
        { midi: 76, delay: 0.058, duration: 0.36, level: 0.22 },
        { midi: 79, delay: 0.116, duration: 0.38, level: 0.24 },
        { midi: 84, delay: 0.176, duration: 0.46, level: 0.27 },
        { midi: 88, delay: 0.240, duration: 0.50, level: 0.28 },
        { midi: 91, delay: 0.312, duration: 0.52, level: 0.26 },
      ];
      for (const item of fanfare) {
        mahjongPluck(item.midi, now + item.delay, item.duration, item.level, { lowpass: 5200 });
      }
      // Warm chord bloom on the final peak
      const chordStart = now + 0.312;
      boardGameTone('sine', hz(72), hz(72), chordStart, 0.52, 0.14, 0.008);
      boardGameTone('sine', hz(76), hz(76), chordStart + 0.012, 0.50, 0.12, 0.008);
      boardGameTone('sine', hz(79), hz(79), chordStart + 0.024, 0.50, 0.13, 0.008);
      mahjongBellOvertones(84, now + 0.176, 0.42, 0.04);
      mahjongBellOvertones(91, chordStart, 0.54, 0.06);
      return;
    }

    if (kind === 'sugorokuBoost') {
      // Cheerful ascending bouncy arpeggio with light tailwind whoosh (~280ms).
      boardGameSweep(now, 0.19, 900, 2900, 0.068, 2.1, 0.014);
      modalHit(now, [
        { freq: 720, q: 8, gain: 0.13, decay: 0.018 },
        { freq: 1680, q: 11, gain: 0.15, decay: 0.015 },
      ], 0.028, { jitter: 0.025, impulseDur: 0.002, noiseFreq: 2350, noiseQ: 1.6 });
      const notes = [
        { midi: 72, delay: 0.000, duration: 0.11, level: 0.18 },
        { midi: 76, delay: 0.042, duration: 0.11, level: 0.20 },
        { midi: 79, delay: 0.084, duration: 0.13, level: 0.22 },
        { midi: 84, delay: 0.128, duration: 0.155, level: 0.24 },
      ];
      for (const item of notes) {
        const t = now + item.delay;
        const pitch = hz(item.midi);
        boardGameTone('sine', pitch * 0.98, pitch, t, item.duration, item.level, 0.0025);
        boardGameTone('triangle', pitch * 2, pitch * 2, t, item.duration * 0.45, item.level * 0.26, 0.002);
      }
      mahjongBellOvertones(84, now + 0.128, 0.15, 0.036);
      return;
    }

    if (kind === 'sugorokuSlip') {
      // Playful downward slide + light wooden bounce tap (~260ms).
      boardGameSweep(now, 0.14, 2100, 720, 0.042, 2.4, 0.01);
      boardGameTone('triangle', 840, 260, now, 0.165, 0.18, 0.006);
      boardGameTone('sine', 1120, 340, now + 0.006, 0.155, 0.11, 0.006);
      modalHit(now + 0.168, [
        { freq: 520, q: 7, gain: 0.15, decay: 0.022 },
        { freq: 1280, q: 11, gain: 0.16, decay: 0.017 },
      ], 0.034, { jitter: 0.03, impulseDur: 0.0022, noiseFreq: 1950, noiseQ: 1.6 });
      boardGameTone('sine', 290, 410, now + 0.172, 0.085, 0.16, 0.003);
      return;
    }

    if (kind === 'sugorokuEvent') {
      // Festive surprise reveal bell arpeggio F5 -> A5 -> C6 -> E6 (~360ms).
      boardGameSweep(now, 0.15, 1100, 3100, 0.045, 2.2, 0.012);
      modalHit(now, [
        { freq: 860, q: 9, gain: 0.11, decay: 0.018 },
        { freq: 2040, q: 12, gain: 0.12, decay: 0.014 },
      ], 0.024, { jitter: 0.02, impulseDur: 0.002, noiseFreq: 2500, noiseQ: 1.7 });
      const notes = [
        { midi: 77, delay: 0.000, duration: 0.20, level: 0.18 },
        { midi: 81, delay: 0.046, duration: 0.22, level: 0.19 },
        { midi: 84, delay: 0.092, duration: 0.24, level: 0.21 },
        { midi: 88, delay: 0.138, duration: 0.22, level: 0.22 },
      ];
      for (const item of notes) {
        mahjongPluck(item.midi, now + item.delay, item.duration, item.level, { lowpass: 5000 });
      }
      boardGameTone('sine', hz(88), hz(88), now + 0.138, 0.22, 0.14, 0.002);
      mahjongBellOvertones(84, now + 0.092, 0.24, 0.036);
      mahjongBellOvertones(88, now + 0.138, 0.22, 0.052);
      return;
    }

    if (kind === 'sugorokuItem') {
      // Crisp gacha pop + bright ding-dong fifth G5 -> D6 (~220ms).
      modalHit(now, [
        { freq: 920, q: 10, gain: 0.14, decay: 0.018 },
        { freq: 2240, q: 13, gain: 0.15, decay: 0.014 },
      ], 0.032, { jitter: 0.025, impulseDur: 0.002, noiseFreq: 2600, noiseQ: 1.8 });
      boardGameTone('sine', hz(79), hz(79), now + 0.010, 0.11, 0.18, 0.002);
      mahjongPluck(79, now + 0.010, 0.12, 0.14, { lowpass: 4600 });
      boardGameTone('sine', hz(86), hz(86), now + 0.078, 0.14, 0.21, 0.002);
      mahjongBellOvertones(86, now + 0.078, 0.14, 0.052);
      return;
    }

    if (kind === 'sugorokuSwap') {
      // Playful swirling back-and-forth whoosh + twin criss-cross glides (~340ms).
      boardGameSweep(now, 0.17, 680, 2600, 0.075, 2.2, 0.016);
      boardGameSweep(now + 0.15, 0.185, 2400, 820, 0.072, 2.2, 0.015);
      boardGameTone('triangle', 420, 960, now + 0.012, 0.145, 0.16, 0.008);
      boardGameTone('triangle', 920, 480, now + 0.155, 0.155, 0.15, 0.008);
      mahjongPluck(76, now + 0.055, 0.12, 0.15, { lowpass: 4200 });
      mahjongPluck(79, now + 0.215, 0.125, 0.18, { lowpass: 4600 });
      modalHit(now + 0.285, [
        { freq: 760, q: 9, gain: 0.11, decay: 0.018 },
        { freq: 1740, q: 11, gain: 0.11, decay: 0.014 },
      ], 0.025, { jitter: 0.03, impulseDur: 0.002, noiseFreq: 2200, noiseQ: 1.6 });
      return;
    }

    if (kind === 'sugorokuRest') {
      // Warm gentle descending wooden marimba pair E5 -> C5 (~260ms).
      const notes = [
        { midi: 76, delay: 0.000, duration: 0.14, level: 0.18 },
        { midi: 72, delay: 0.095, duration: 0.165, level: 0.17 },
      ];
      for (const item of notes) {
        const t = now + item.delay;
        const pitch = hz(item.midi);
        modalHit(t, [
          { freq: pitch * 1.9, q: 8, gain: 0.09, decay: 0.018 },
          { freq: pitch * 3.1, q: 7, gain: 0.05, decay: 0.013 },
        ], 0.016, { jitter: 0.02, impulseDur: 0.0022, noiseFreq: 1650, noiseQ: 1.5 });
        boardGameTone('sine', pitch * 1.005, pitch, t, item.duration, item.level, 0.006);
        boardGameTone('triangle', pitch * 2, pitch * 2, t, item.duration * 0.38, item.level * 0.16, 0.005);
      }
      return;
    }

    if (kind === 'sugorokuShield') {
      // Bright crystalline shield deflect chime (~240ms).
      modalHit(now, [
        { freq: 1480, q: 14, gain: 0.16, decay: 0.022 },
        { freq: 3250, q: 16, gain: 0.14, decay: 0.018 },
      ], 0.03, { jitter: 0.02, impulseDur: 0.002, noiseFreq: 3200, noiseQ: 2.0 });
      boardGameTone('sine', hz(83), hz(84), now + 0.004, 0.16, 0.19, 0.002);
      boardGameTone('triangle', hz(88), hz(88) * 1.01, now + 0.024, 0.15, 0.09, 0.003);
      mahjongBellOvertones(84, now + 0.004, 0.23, 0.062);
      mahjongBellOvertones(91, now + 0.032, 0.205, 0.042);
      return;
    }

    if (kind === 'sugorokuCalloutGood') {
      // Instant joyful party celesta: G5->C6 spring + C6/E6 major-third attack -> G6 hop -> C7 major bloom (~365ms).
      boardGameTone('sine', hz(79), hz(84), now, 0.032, 0.14, 0.0015);
      boardGameTone('sine', hz(84), hz(84), now, 0.15, 0.19, 0.002);
      boardGameTone('triangle', hz(84) * 2, hz(84) * 2, now, 0.065, 0.05, 0.002);
      boardGameTone('sine', hz(88), hz(88), now, 0.15, 0.16, 0.002);
      mahjongBellOvertones(88, now, 0.14, 0.042);

      const stepStart = now + 0.064;
      boardGameTone('sine', hz(91), hz(91), stepStart, 0.14, 0.20, 0.002);
      boardGameTone('triangle', hz(91) * 2, hz(91) * 2, stepStart, 0.055, 0.042, 0.002);
      mahjongBellOvertones(91, stepStart, 0.14, 0.046);
      boardGameTone('sine', hz(88), hz(88), stepStart, 0.11, 0.09, 0.002);

      const peakStart = now + 0.124;
      boardGameTone('sine', hz(96) * 0.992, hz(96), peakStart, 0.24, 0.22, 0.002);
      mahjongBellOvertones(96, peakStart, 0.24, 0.068);
      boardGameTone('sine', hz(91), hz(91), peakStart, 0.22, 0.13, 0.003);
      boardGameTone('sine', hz(88), hz(88), peakStart, 0.21, 0.12, 0.003);
      boardGameTone('sine', hz(100), hz(100), now + 0.132, 0.18, 0.045, 0.004);
      return;
    }

    if (kind === 'sugorokuCalloutBad') {
      // Playful descending "uh-oh" drop F5 -> D5 -> Bb4 with comedic droop + muted wooden tap (~215ms).
      const notes = [
        { midi: 77, delay: 0.000, duration: 0.068, triFrom: 1.02, triTo: 0.99, sineTo: 0.985, triLevel: 0.13, sineLevel: 0.12 },
        { midi: 74, delay: 0.056, duration: 0.072, triFrom: 1.02, triTo: 0.985, sineTo: 0.98, triLevel: 0.13, sineLevel: 0.12 },
        { midi: 70, delay: 0.114, duration: 0.100, triFrom: 1.015, triTo: 0.935, sineTo: 0.94, triLevel: 0.14, sineLevel: 0.13 },
      ];
      for (const item of notes) {
        const t = now + item.delay;
        const pitch = hz(item.midi);
        boardGameTone('triangle', pitch * item.triFrom, pitch * item.triTo, t, item.duration, item.triLevel, 0.003);
        boardGameTone('sine', pitch, pitch * item.sineTo, t, item.duration, item.sineLevel, 0.003);
      }
      modalHit(now + 0.148, [
        { freq: 440, q: 5.5, gain: 0.14, decay: 0.028 },
        { freq: 960, q: 8.5, gain: 0.11, decay: 0.020 },
      ], 0.026, { jitter: 0.025, impulseDur: 0.0026, noiseFreq: 1350, noiseQ: 1.4 });
      return;
    }

    if (kind === 'sugorokuCalloutNeutral') {
      // Crisp wooden sign-pop + suspended perfect-fourth chime E5 -> A5 (~185ms).
      modalHit(now, [
        { freq: 760, q: 9, gain: 0.12, decay: 0.018 },
        { freq: 1840, q: 12, gain: 0.13, decay: 0.014 },
      ], 0.024, { jitter: 0.02, impulseDur: 0.002, noiseFreq: 2300, noiseQ: 1.7 });
      mahjongPluck(76, now + 0.008, 0.095, 0.14, { lowpass: 4200 });
      boardGameTone('sine', hz(76), hz(76), now + 0.008, 0.088, 0.14, 0.002);
      mahjongPluck(81, now + 0.068, 0.117, 0.16, { lowpass: 4800 });
      boardGameTone('sine', hz(81), hz(81), now + 0.068, 0.117, 0.16, 0.002);
      mahjongBellOvertones(81, now + 0.068, 0.117, 0.038);
      return;
    }

    if (kind === 'reversiPlace') {
      // Thick disc set down on felt over wood: a dry clack with a padded low body (~90ms).
      modalHit(now, [
        { freq: 420, q: 5, gain: 0.22, decay: 0.030 },
        { freq: 1180, q: 12, gain: 0.26, decay: 0.024 },
        { freq: 2480, q: 13, gain: 0.14, decay: 0.016 },
      ], 0.06, { jitter: 0.03, impulseDur: 0.0026, noiseFreq: 1900, noiseQ: 1.6 });
      mahjongNoiseBurst(now, 0.02, 0.15, 360 * mahjongJitter(0.03), 2.0, 'bandpass', 0.0014);
      return;
    }

    if (kind === 'reversiFlip') {
      // Light disc clack (~40ms). Up to 25 per second play in one turn, so it stays short and quiet.
      modalHit(now, [
        { freq: 760, q: 8, gain: 0.10, decay: 0.017 },
        { freq: 1760, q: 13, gain: 0.15, decay: 0.015 },
      ], 0.026, { jitter: 0.07, impulseDur: 0.002, noiseFreq: 2400, noiseQ: 1.7 });
      return;
    }

    if (kind === 'reversiPass') {
      // Two muted wooden taps stepping down, without a "mistake" color (~230ms).
      const taps = [
        { midi: 69, delay: 0.000, level: 0.16 },
        { midi: 64, delay: 0.105, level: 0.14 },
      ];
      for (const tap of taps) {
        const t = now + tap.delay;
        const pitch = hz(tap.midi);
        modalHit(t, [
          { freq: pitch * 1.5, q: 7, gain: 0.11, decay: 0.022 },
          { freq: pitch * 2.9, q: 8, gain: 0.06, decay: 0.015 },
        ], 0.018, { jitter: 0.02, impulseDur: 0.0024, noiseFreq: 1500, noiseQ: 1.5 });
        boardGameTone('sine', pitch, pitch * 0.99, t, 0.12, tap.level, 0.004);
      }
      return;
    }

    if (kind === 'reversiCorner') {
      // Golden chime C6 -> G6 above the placement clack that plays at the same moment (~420ms).
      const chimes = [
        { midi: 84, delay: 0.020, duration: 0.30, level: 0.15 },
        { midi: 91, delay: 0.090, duration: 0.33, level: 0.17 },
      ];
      for (const chime of chimes) {
        const t = now + chime.delay;
        const pitch = hz(chime.midi);
        boardGameTone('sine', pitch, pitch, t, chime.duration, chime.level, 0.002);
        mahjongBellOvertones(chime.midi, t, chime.duration, 0.045);
      }
      mahjongPluck(79, now + 0.020, 0.26, 0.12, { lowpass: 4200 });
      return;
    }

    if (kind === 'oldMaidDeal') {
      // One card sliding off the deck and tapping the cloth (~75ms). Repeats quickly while dealing.
      boardGameSweep(now, 0.055, 2300 * mahjongJitter(0.08), 3600, 0.075, 1.1, 0.008);
      mahjongNoiseBurst(now + 0.045, 0.022, 0.10, 1250 * mahjongJitter(0.08), 1.4, 'bandpass', 0.001);
      return;
    }

    if (kind === 'oldMaidDraw') {
      // Longer slide of a card leaving a hand, with a small flick at the end (~190ms).
      boardGameSweep(now, 0.145, 1500, 4100, 0.10, 1.2, 0.022);
      mahjongNoiseBurst(now + 0.130, 0.020, 0.15, 2900 * mahjongJitter(0.05), 1.5, 'bandpass', 0.001);
      boardGameTone('triangle', 520, 700, now + 0.128, 0.05, 0.055, 0.003);
      return;
    }

    if (kind === 'oldMaidPair') {
      // Two cards slapped down together, then a happy E5 + G5 -> C6 (~300ms).
      for (const delay of [0, 0.032]) {
        mahjongNoiseBurst(now + delay, 0.026, 0.17, 1150 * mahjongJitter(0.05), 1.3, 'bandpass', 0.001);
      }
      boardGameTone('sine', 240, 165, now, 0.055, 0.14, 0.002);
      mahjongPluck(76, now + 0.040, 0.16, 0.15, { lowpass: 4200 });
      mahjongPluck(79, now + 0.046, 0.17, 0.15, { lowpass: 4400 });
      boardGameTone('sine', hz(84), hz(84), now + 0.110, 0.19, 0.17, 0.002);
      mahjongBellOvertones(84, now + 0.110, 0.18, 0.040);
      return;
    }

    if (kind === 'oldMaidGhost') {
      // Cartoon ghost: a hollow "woo" that rises, wobbles and sinks (~560ms).
      const glides = [
        { from: 330, to: 520, delay: 0.000, duration: 0.20, level: 0.17, attack: 0.045 },
        { from: 500, to: 440, delay: 0.140, duration: 0.17, level: 0.15, attack: 0.040 },
        { from: 470, to: 235, delay: 0.260, duration: 0.30, level: 0.17, attack: 0.040 },
      ];
      for (const glide of glides) {
        const t = now + glide.delay;
        boardGameTone('sine', glide.from, glide.to, t, glide.duration, glide.level, glide.attack);
        // Slightly detuned twin: the beating gives the voice its shiver
        boardGameTone('sine', glide.from * 1.018, glide.to * 1.024, t, glide.duration, glide.level * 0.6, glide.attack);
      }
      boardGameSweep(now, 0.46, 520, 980, 0.040, 1.8, 0.09);
      return;
    }

    if (kind === 'oldMaidShuffle') {
      // Riffle of ten card edges speeding up, closed by a squaring tap (~380ms).
      let delay = 0;
      for (let i = 0; i < 10; i += 1) {
        const level = 0.075 + i * 0.006;
        mahjongNoiseBurst(now + delay, 0.016, level, (1700 + i * 130) * mahjongJitter(0.06), 1.5, 'bandpass', 0.001);
        delay += 0.040 - i * 0.0018;
      }
      mahjongNoiseBurst(now + delay + 0.030, 0.028, 0.16, 900 * mahjongJitter(0.04), 1.4, 'bandpass', 0.0012);
      boardGameTone('sine', 260, 180, now + delay + 0.030, 0.045, 0.10, 0.002);
      return;
    }

    if (kind === 'oldMaidRaise') {
      // Sly little lift: a card brush under two quick rising notes (~160ms).
      boardGameSweep(now, 0.085, 1800, 3400, 0.060, 1.3, 0.012);
      boardGameTone('triangle', hz(74), hz(76), now + 0.010, 0.075, 0.11, 0.004);
      boardGameTone('triangle', hz(79), hz(81), now + 0.070, 0.090, 0.12, 0.004);
      return;
    }

    if (kind === 'oldMaidOut') {
      // Hand cleared: relieved upward run G5 -> C6 -> E6 -> G6 with a bell tail (~520ms).
      const notes = [
        { midi: 79, delay: 0.000, duration: 0.24, level: 0.18 },
        { midi: 84, delay: 0.062, duration: 0.26, level: 0.20 },
        { midi: 88, delay: 0.124, duration: 0.28, level: 0.21 },
        { midi: 91, delay: 0.190, duration: 0.33, level: 0.22 },
      ];
      for (const item of notes) {
        mahjongPluck(item.midi, now + item.delay, item.duration, item.level, { lowpass: 5000 });
      }
      boardGameTone('sine', hz(84), hz(84), now + 0.190, 0.30, 0.10, 0.006);
      mahjongBellOvertones(91, now + 0.190, 0.33, 0.055);
      return;
    }

    // 'click': subtle warm wooden button tick (~35ms).
    modalHit(now, [
      { freq: 1150, q: 10, gain: 0.14, decay: 0.020 },
      { freq: 2450, q: 11, gain: 0.10, decay: 0.014 },
    ], 0.025, { jitter: 0.03, impulseDur: 0.002, noiseFreq: 2400, noiseQ: 1.7 });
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
    playBoardGame,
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
