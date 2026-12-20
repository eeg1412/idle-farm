import { pageTrackGains, pageTracks } from '../content/page-bgm.ts';
import { createProductionSoundscape } from './production-soundscape.ts';

const musicLookahead = 0.12;
const musicTickMs = 25;
const musicFadeSeconds = 0.04;
// Lead before the first note of a new score, or after a stall, so it is not scheduled in the past.
const musicResumeLead = 0.02;
// Page-to-page track change: the old score keeps playing and fades out while the new one fades in.
const musicCrossfadeSeconds = 1.5;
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
  let track = 'farm';
  let musicSchedule;
  const fadingSchedules = new Set();
  let visible = !document.hidden;
  let musicBus;
  let effectsBus;
  const rewardVoices = new Set<ReturnType<typeof tone>>();
  let lastTyping = -Infinity;
  let typingPulse;
  let rainAmount = 0;
  let rainBuffer;
  let rainVoice;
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
    fadingSchedules.delete(schedule);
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

  // Fast stop for music off, background and non-running audio: current and fading schedules.
  function stopMusic() {
    if (musicSchedule) haltSchedule(musicSchedule);
    musicSchedule = undefined;
    for (const schedule of [...fadingSchedules]) haltSchedule(schedule);
  }

  // Value of a schedule gain's linear ramp at a context time.
  function scheduleGainAt(schedule, time) {
    const { from, to, start, end } = schedule.ramp;
    if (time >= end) return to;
    if (time <= start) return from;
    return from + (to - from) * (time - start) / (end - start);
  }

  // Ramps linearly from the gain's current value to `to` over the crossfade time.
  function rampScheduleGain(schedule, to, now) {
    const from = scheduleGainAt(schedule, now);
    const end = now + musicCrossfadeSeconds;
    schedule.ramp = { from, to, start: now, end };
    schedule.gain.gain.cancelScheduledValues(now);
    schedule.gain.gain.setValueAtTime(from, now);
    schedule.gain.gain.linearRampToValueAtTime(to, end);
  }

  // The schedule keeps adding notes while its gain falls to 0, then is halted.
  function fadeOutSchedule(schedule) {
    rampScheduleGain(schedule, 0, audio.currentTime);
    schedule.fadeEnd = schedule.ramp.end;
    fadingSchedules.add(schedule);
  }

  function musicEnabled() {
    return audio?.state === 'running' && visible && volume.music > 0;
  }

  function scheduleMusic(schedule) {
    const fading = fadingSchedules.has(schedule);
    if (musicSchedule !== schedule && !fading) return;
    schedule.timer = undefined;
    if (!musicEnabled()) { stopMusic(); return; }
    const now = audio.currentTime;
    // A fading score delayed this long has nothing worth resuming.
    if (fading && now - schedule.lastTime > 0.25) { haltSchedule(schedule); return; }
    // The fade-out has reached 0: stop adding notes and release the schedule.
    if (fading && now >= schedule.fadeEnd) { haltSchedule(schedule); return; }
    // A stalled main thread let the scheduled notes run out: delay the score by the gap so
    // it pauses and then continues from the next unplayed note, without skipping or restarting.
    if (now > schedule.scheduledUntil) schedule.origin += now + musicResumeLead - schedule.scheduledUntil;
    schedule.lastTime = now;
    const horizon = fading ? Math.min(now + musicLookahead, schedule.fadeEnd) : now + musicLookahead;
    schedule.scheduledUntil = horizon;
    const score = pageTracks[schedule.track];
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

  // fadeIn is true only when a track change replaces an audible schedule.
  function syncMusic(fadeIn = false) {
    if (!musicEnabled()) { stopMusic(); return; }
    if (musicSchedule) return;
    const now = audio.currentTime;
    // Each schedule owns a gain node: notes -> schedule gain -> musicBus.
    const gain = audio.createGain();
    gain.connect(musicBus);
    const level = fadeIn ? 0 : 1;
    gain.gain.setValueAtTime(level, now);
    musicSchedule = {
      track,
      gain,
      ramp: { from: level, to: level, start: now, end: now },
      voices: new Set(),
      timer: undefined,
      retired: false,
      fadeEnd: Infinity,
      origin: now + musicResumeLead,
      lastTime: now,
      // Notes starting before this audio time have been handed to the audio thread.
      scheduledUntil: now + musicResumeLead,
      positions: pageTracks[track].voices.map(() => ({ cursor: 0, loop: 0 })),
    };
    if (fadeIn) rampScheduleGain(musicSchedule, 1, now);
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
    setTrack(next) {
      if (track === next || !Object.prototype.hasOwnProperty.call(pageTracks, next)) return;
      track = next;
      const previous = musicSchedule;
      // First playback or muted/background state: no crossfade.
      if (!previous || !musicEnabled()) { stopMusic(); syncMusic(); return; }
      musicSchedule = undefined;
      fadeOutSchedule(previous);
      syncMusic(true);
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
