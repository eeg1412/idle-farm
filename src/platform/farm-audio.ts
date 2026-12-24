import { loadBgmTrack, pageTrackGains, pickGlobalBgmTrack, type BgmScore, type BgmTrackId } from '../content/page-bgm.ts';
import { createProductionSoundscape } from './production-soundscape.ts';

const musicLookahead = 0.12;
const musicTickMs = 25;
const musicFadeSeconds = 0.04;
// Lead before the first note of a new score, or after a stall, so it is not scheduled in the past.
const musicResumeLead = 0.02;
// Music bus boost: 1.6, then +30% when the scores were replaced, then +200% (x3) twice, then -30% (x0.7), all at the user's request.
const musicGainMultiplier = 13.104;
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
  const rewardVoices = new Set<ReturnType<typeof tone>>();
  let lastTyping = -Infinity;
  let typingPulse;
  let rainAmount = 0;
  let rainBuffer;
  let rainVoice;
  let mahjongNoiseBuffer;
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

  function mahjongTone(
    type: OscillatorType,
    from: number,
    to: number,
    start: number,
    duration: number,
    level: number,
    attack = 0.003,
    lowpassFreq?: number,
  ) {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const rise = Math.min(attack, duration * 0.5);
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    if (to !== from) oscillator.frequency.exponentialRampToValueAtTime(to, start + duration);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + rise);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    let filter;
    if (lowpassFreq) {
      filter = audio.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = lowpassFreq;
      filter.Q.value = 0.6;
      oscillator.connect(filter).connect(gain).connect(effectsBus);
    } else {
      oscillator.connect(gain).connect(effectsBus);
    }
    oscillator.onended = () => {
      oscillator.disconnect();
      if (filter) filter.disconnect();
      gain.disconnect();
    };
    oscillator.start(start);
    oscillator.stop(start + duration + 0.01);
  }

  function mahjongNoise(start: number, duration: number, level: number, freq: number, q: number) {
    if (!mahjongNoiseBuffer) {
      const length = Math.max(1, Math.ceil(audio.sampleRate * 0.06));
      mahjongNoiseBuffer = audio.createBuffer(1, length, audio.sampleRate);
      const samples = mahjongNoiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
    }
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = mahjongNoiseBuffer;
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter).connect(gain).connect(effectsBus);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    source.start(start);
    source.stop(start + Math.min(duration + 0.01, mahjongNoiseBuffer.duration));
  }

  function playMahjong(kind: 'tile' | 'call' | 'riichi' | 'win' | 'draw') {
    if (!effectsAudible()) return;
    const now = audio.currentTime;
    if (kind === 'tile') {
      // Crisp ivory-on-felt tile clack (~45ms): high-mid noise burst + woody 900Hz->380Hz pop.
      mahjongNoise(now, 0.028, 0.22, 2400, 1.8);
      mahjongTone('triangle', 900, 380, now, 0.045, 0.26, 0.002);
      mahjongTone('sine', 2100, 1400, now, 0.022, 0.07, 0.001);
      return;
    }
    if (kind === 'call') {
      // Assertive two-tone wooden/bamboo snap for pon/chi/kan/kita (~90ms).
      mahjongNoise(now, 0.022, 0.2, 2800, 2.0);
      mahjongTone('triangle', 760, 440, now, 0.042, 0.26, 0.002);
      mahjongNoise(now + 0.042, 0.024, 0.22, 3200, 2.2);
      mahjongTone('triangle', 1120, 680, now + 0.042, 0.048, 0.3, 0.002);
      return;
    }
    if (kind === 'riichi') {
      // Dramatic crisp clink + rising fifth chime E5 -> B5 (~260ms).
      mahjongNoise(now, 0.022, 0.18, 3600, 2.5);
      mahjongTone('sine', 2800, 2200, now, 0.035, 0.1, 0.001);
      const e5 = hz(76);
      const b5 = hz(83);
      mahjongTone('sine', e5, e5, now + 0.015, 0.14, 0.24, 0.003);
      mahjongTone('triangle', e5 * 2, e5 * 2, now + 0.015, 0.09, 0.06, 0.002);
      mahjongTone('sine', b5, b5, now + 0.08, 0.18, 0.28, 0.003);
      mahjongTone('triangle', b5 * 2, b5 * 2, now + 0.08, 0.12, 0.07, 0.002);
      return;
    }
    if (kind === 'win') {
      // Warm pentatonic celebratory chord arpeggio C5 -> E5 -> G5 -> C6 (~420ms).
      const notes = [
        { midi: 72, delay: 0, duration: 0.26, level: 0.22 },
        { midi: 76, delay: 0.07, duration: 0.25, level: 0.22 },
        { midi: 79, delay: 0.14, duration: 0.24, level: 0.24 },
        { midi: 84, delay: 0.21, duration: 0.21, level: 0.28 },
      ];
      for (const item of notes) {
        const pitch = hz(item.midi);
        mahjongTone('sine', pitch, pitch, now + item.delay, item.duration, item.level, 0.004);
        mahjongTone('triangle', pitch * 2, pitch * 2, now + item.delay, item.duration * 0.55, item.level * 0.2, 0.003, 3600);
      }
      return;
    }
    // 'draw': soft descending muted two-note chime G4 -> D4 (~220ms).
    const g4 = hz(67);
    const d4 = hz(62);
    mahjongTone('triangle', g4, g4, now, 0.11, 0.18, 0.005, 1100);
    mahjongTone('triangle', d4, d4, now + 0.08, 0.14, 0.16, 0.005, 900);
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
