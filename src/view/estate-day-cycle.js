import { estateDaylight } from './estate-light-space.js';

export const estateDaySeconds = 60;

export const estateDaySchedule = {
  sunrise: 4,
  noon: 19,
  sunset: 34,
  wake: 7,
  returnHome: 29,
  sleep: 38,
};

// Use the same sky and surface fill as the established noon map. These are
// linear-light colors except for the tint of the painted terrain.
const night = {
  sky: [0.085, 0.123, 0.22],
  bounce: [0.042, 0.057, 0.105],
  radiance: [0.88, 0.45, 0.27],
  terrainTint: [0.37, 0.46, 0.68],
};
const dawn = {
  sky: [0.31, 0.245, 0.39],
  bounce: [0.18, 0.13, 0.21],
  radiance: [0.97, 0.54, 0.37],
  terrainTint: [0.77, 0.62, 0.76],
};
const sunrise = {
  sky: [0.51, 0.42, 0.45],
  bounce: [0.26, 0.215, 0.24],
  radiance: [0.99, 0.68, 0.48],
  terrainTint: [0.98, 0.8, 0.72],
};
const midday = { ...estateDaylight, terrainTint: [1, 1, 1] };
const sunset = {
  sky: [0.52, 0.32, 0.42],
  bounce: [0.29, 0.16, 0.19],
  radiance: [0.99, 0.47, 0.23],
  terrainTint: [1, 0.69, 0.55],
};
const dusk = {
  sky: [0.265, 0.18, 0.34],
  bounce: [0.135, 0.09, 0.17],
  radiance: [0.93, 0.42, 0.31],
  terrainTint: [0.7, 0.52, 0.69],
};

const palettes = [
  [0, dawn], [estateDaySchedule.sunrise, sunrise], [12, midday], [25, midday],
  [estateDaySchedule.sunset - 1, sunset], [36, dusk], [estateDaySchedule.sleep, night],
  [55, night], [estateDaySeconds, dawn],
];

const latitude = 24 * Math.PI / 180;
const zenithY = Math.cos(latitude);
const noonBack = Math.sin(latitude);
const lampDuskJitter = 2.3;

function smooth(low, high, value) {
  const t = Math.max(0, Math.min(1, (value - low) / (high - low)));
  return t * t * (3 - 2 * t);
}

function blend(a, b, amount) {
  return a.map((channel, i) => channel + (b[i] - channel) * amount);
}

function solarHourAngle(seconds) {
  return 2 * Math.PI * (seconds - estateDaySchedule.sunrise) / estateDaySeconds;
}

function nightLevel(altitude) {
  return 1 - smooth(-0.31, 0.08, altitude);
}

export function estateBuildingNightLevel(day, id) {
  // Stagger dusk only. At midnight and through dawn every fixture is back on the common curve.
  if (!(day.seconds > estateDaySchedule.noon && day.seconds < estateDaySchedule.sleep + 4)) {
    return day.night ?? 0;
  }
  const building = id === 'merchant-closed' ? 'merchant' : id;
  let seed = 0x811c9dc5 ^ (day.cycleIndex ?? 0);
  for (let i = 0; i < building.length; i++) seed = Math.imul(seed ^ building.charCodeAt(i), 0x01000193);
  seed = Math.imul(seed ^ (seed >>> 16), 0x85ebca6b);
  seed = Math.imul(seed ^ (seed >>> 13), 0xc2b2ae35);
  const fraction = ((seed ^ (seed >>> 16)) >>> 0) / 0x100000000;
  const delay = (fraction * 2 - 1) * lampDuskJitter;
  return nightLevel(Math.sin(solarHourAngle(day.seconds - delay)));
}

export function estateDayAt(totalSeconds) {
  const seconds = ((totalSeconds % estateDaySeconds) + estateDaySeconds) % estateDaySeconds;
  const hourAngle = solarHourAngle(seconds);
  const altitude = Math.sin(hourAngle);
  // An equinox sun at 24 degrees latitude. East is screen-left and the
  // noon sun is slightly toward the viewer. Ground shadows use this vector.
  const direction = [-Math.cos(hourAngle), altitude * zenithY, altitude * noonBack];
  const strength = smooth(0, 0.14, altitude) * (0.38 + 0.62 * Math.sqrt(Math.max(0, altitude)));
  const next = palettes.findIndex(([time]) => seconds < time);
  const [fromTime, from] = palettes[next - 1];
  const [toTime, to] = palettes[next];
  const amount = smooth(fromTime, toTime, seconds);
  return {
    seconds, direction, strength,
    radiance: blend(from.radiance, to.radiance, amount),
    sky: blend(from.sky, to.sky, amount),
    bounce: blend(from.bounce, to.bounce, amount),
    terrainTint: blend(from.terrainTint, to.terrainTint, amount),
    night: nightLevel(altitude),
  };
}
