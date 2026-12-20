// The estate's civil clock and daylight. The game view owns the clock;
// the harbour scene lights itself from estateDayAt.
import zoneCoordinates from '../content/estate-time-zone-latitudes.json' with { type: 'json' };

const estateDaylight = {
  sky: [0.55, 0.58, 0.64],
  bounce: [0.33, 0.31, 0.30],
  radiance: [0.86, 0.79, 0.68],
};

const minute = 60;
const hour = 60 * minute;
const daySeconds = 24 * hour;
const dayMilliseconds = daySeconds * 1000;
const radians = Math.PI / 180;

function civilDateTime(epochMs, formatter?) {
  const date = new Date(epochMs);
  const fraction = date.getMilliseconds() / 1000;
  if (!formatter) {
    return {
      year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate(),
      second: date.getHours() * hour + date.getMinutes() * minute + date.getSeconds() + fraction,
    };
  }
  const parts = Object.fromEntries(formatter.formatToParts(date).map(({ type, value }) => [type, Number(value)]));
  return {
    year: parts.year, month: parts.month, day: parts.day,
    second: parts.hour * hour + parts.minute * minute + parts.second + fraction,
  };
}

function civilDateUtc({ year, month, day }) {
  return new Date(0).setUTCFullYear(year, month - 1, day);
}

function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

function localOffsetAt(epochMs, formatter) {
  const civil = civilDateTime(epochMs, formatter);
  return (civilDateUtc(civil) - epochMs) / 1000 + civil.second;
}

function solarSchedule(dateUtc, formatter, coordinates) {
  if (!coordinates) return { sunrise: 6 * hour, sunset: 18 * hour };

  // Choose the solar transit belonging to this civil date, including cities
  // whose UTC date differs from the local date across the date line.
  const utcNoon = dateUtc + dayMilliseconds / 2;
  const nearLocalNoon = utcNoon - localOffsetAt(utcNoon, formatter) * 1000;
  const offset = localOffsetAt(nearLocalNoon, formatter);
  const meanNoon = utcNoon - coordinates[1] * hour * 1000 / 15;
  const transit = meanNoon + Math.round((nearLocalNoon - meanNoon) / dayMilliseconds) * dayMilliseconds;
  const noonMs = Math.round(transit - solarPosition(transit, coordinates).equationOfTime * minute * 1000);
  const localNoon = (noonMs - dateUtc) / 1000 + offset;

  // Only on a change of civil date. Bracket each horizon crossing in UTC
  // using the same altitude that drives direct light. Convert each event
  // with its own offset so a DST transition cannot shift the other event.
  const above = (ms: number) => solarPosition(ms, coordinates).altitudeSine > 0;
  const daylightAtNoon = above(noonMs);
  function crossing(side: -1 | 1) {
    if (!daylightAtNoon) return localNoon;
    let light = noonMs, dark = noonMs + side * dayMilliseconds / 2;
    if (above(dark)) return localNoon + side * 12 * hour;
    while (Math.abs(dark - light) > 1000) {
      const middle = Math.floor((light + dark) / 2);
      if (above(middle)) light = middle;
      else dark = middle;
    }
    const event = Math.round((light + dark) / 2);
    return (event - dateUtc) / 1000 + localOffsetAt(event, formatter);
  }
  const rise = crossing(-1), set = crossing(1);
  const halfDay = (set - rise) / 2;

  // Polar days retain 4–20 hours of daylight, with both twilight periods inside the civil date.
  const earliestSunrise = 2 * hour;
  const latestSunset = 22 * hour + 30 * minute;
  const minimumHalfDay = 2 * hour;
  const noon = clamp((rise + set) / 2, earliestSunrise + minimumHalfDay, latestSunset - minimumHalfDay);
  const playableHalfDay = clamp(
    halfDay, minimumHalfDay, Math.min(10 * hour, noon - earliestSunrise, latestSunset - noon),
  );
  return { sunrise: Math.round(noon - playableHalfDay), sunset: Math.round(noon + playableHalfDay) };
}

function solarPosition(epochMs, [latitude, longitude]) {
  // NOAA General Solar Position Calculations, evaluated on the UTC clock.
  const year = new Date(epochMs).getUTCFullYear();
  const startOfYear = civilDateUtc({ year, month: 1, day: 1 });
  const startOfNextYear = civilDateUtc({ year: year + 1, month: 1, day: 1 });
  const elapsedDays = (epochMs - startOfYear) / dayMilliseconds;
  const daysInYear = (startOfNextYear - startOfYear) / dayMilliseconds;
  const yearAngle = 2 * Math.PI * (elapsedDays - 0.5) / daysInYear;
  const cosYear = Math.cos(yearAngle);
  const sinYear = Math.sin(yearAngle);
  const cosTwiceYear = Math.cos(2 * yearAngle);
  const sinTwiceYear = Math.sin(2 * yearAngle);
  const equationOfTime = 229.18 * (0.000075 + 0.001868 * cosYear - 0.032077 * sinYear
    - 0.014615 * cosTwiceYear - 0.040849 * sinTwiceYear);
  const declination = 0.006918 - 0.399912 * cosYear + 0.070257 * sinYear
    - 0.006758 * cosTwiceYear + 0.000907 * sinTwiceYear
    - 0.002697 * Math.cos(3 * yearAngle) + 0.00148 * Math.sin(3 * yearAngle);
  const utcMinutes = (elapsedDays % 1) * daySeconds / minute;
  const hourAngle = ((utcMinutes + equationOfTime) / 4 + longitude - 180) * radians;
  const cosLatitude = Math.cos(latitude * radians);
  const sinLatitude = Math.sin(latitude * radians);
  const cosDeclination = Math.cos(declination);
  const sinDeclination = Math.sin(declination);
  const meridian = cosDeclination * Math.cos(hourAngle);
  const altitudeSine = cosLatitude * meridian + sinLatitude * sinDeclination;

  // West is screen-right and south is toward the camera. Using horizontal
  // components directly keeps the unit vector defined at the zenith and poles.
  return {
    direction: [
      cosDeclination * Math.sin(hourAngle),
      altitudeSine,
      sinLatitude * meridian - cosLatitude * sinDeclination,
    ],
    altitudeSine, equationOfTime,
  };
}

function createEstatePreviewClock(monotonicNow) {
  const rate = daySeconds / 60;
  const startSecond = 4 * hour + 30 * minute;
  const baseCycleIndex = civilDateUtc(civilDateTime(Date.now())) / dayMilliseconds;
  let startedAt;
  let cycleIndex;
  let dayKey;

  return {
    start(at = monotonicNow()) {
      startedAt ??= at;
    },
    sample() {
      const elapsedMs = startedAt === undefined ? 0 : Math.max(0, monotonicNow() - startedAt);
      const elapsedSeconds = startSecond + elapsedMs * rate / 1000;
      const nextIndex = baseCycleIndex + Math.floor(elapsedSeconds / daySeconds);
      if (cycleIndex !== nextIndex) {
        cycleIndex = nextIndex;
        dayKey = new Date(cycleIndex * dayMilliseconds).toISOString().slice(0, 10);
      }
      return { dayKey, cycleIndex, second: elapsedSeconds % daySeconds, sunrise: 6 * hour, sunset: 18 * hour, rate };
    },
  };
}

export function createEstateClock(timeZone?: string, { preview = false, monotonicNow = () => performance.now() }: any = {}) {
  if (preview) return createEstatePreviewClock(monotonicNow);
  let formatter;
  if (timeZone !== undefined) {
    try {
      formatter = new Intl.DateTimeFormat('en-CA-u-ca-gregory-nu-latn', {
        timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric', second: 'numeric',
      });
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
    }
  }

  // Representative city coordinates and linking names from IANA tzdb 2026c's
  // public-domain zone1970.tab, zone.tab and tzdata.zi. Fixed-offset zones have no city.
  const resolvedZone = formatter?.resolvedOptions().timeZone;
  const coordinatesFor = (zone) => Object.hasOwn(zoneCoordinates, zone) ? zoneCoordinates[zone] : undefined;
  let cachedDate;
  let cachedSample;

  return {
    sample(epochMs = Date.now()) {
      const civil = civilDateTime(epochMs, formatter);
      if (cachedDate?.year !== civil.year || cachedDate.month !== civil.month || cachedDate.day !== civil.day) {
        const zone = timeZone ?? new Intl.DateTimeFormat().resolvedOptions().timeZone;
        const coordinates = timeZone === undefined || formatter
          ? coordinatesFor(zone) ?? coordinatesFor(resolvedZone)
          : undefined;
        const dateUtc = civilDateUtc(civil);
        const dayKey = [
          String(civil.year).padStart(4, '0'),
          String(civil.month).padStart(2, '0'),
          String(civil.day).padStart(2, '0'),
        ].join('-');
        cachedDate = civil;
        cachedSample = {
          dayKey,
          cycleIndex: dateUtc / dayMilliseconds,
          ...solarSchedule(dateUtc, formatter, coordinates),
          coordinates,
        };
      }
      return { ...cachedSample, second: civil.second, epochMs };
    },
  };
}

// Use the same sky and surface fill as the established noon map. These are
// linear-light colors except for the tint of the painted terrain.
const night = {
  sky: [0.085, 0.123, 0.22],
  bounce: [0.042, 0.057, 0.105],
  radiance: [0.88, 0.45, 0.27],
  terrainTint: [0.37, 0.46, 0.68],
};
const dawn = {
  sky: [0.37, 0.40, 0.56],
  bounce: [0.19, 0.20, 0.32],
  radiance: [0.97, 0.54, 0.37],
  terrainTint: [0.78, 0.74, 0.91],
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

const sunTilt = 24 * radians;
const zenithY = Math.cos(sunTilt);
const noonBack = Math.sin(sunTilt);

function smooth(low, high, value) {
  const t = clamp((value - low) / (high - low), 0, 1);
  return t * t * (3 - 2 * t);
}

function blend(a, b, amount) {
  return a.map((channel, i) => channel + (b[i] - channel) * amount);
}

function artisticSunPosition(second, sunriseSecond, sunsetSecond) {
  let angle;
  if (second < sunriseSecond) angle = -Math.PI / 2 * (1 - second / sunriseSecond);
  else if (second > sunsetSecond) angle = Math.PI * (1 + (second - sunsetSecond) / (2 * (daySeconds - sunsetSecond)));
  else angle = Math.PI * (second - sunriseSecond) / (sunsetSecond - sunriseSecond);
  const altitudeSine = Math.sin(angle);
  // The preview and zones without a representative city retain the original arc.
  return { direction: [-Math.cos(angle), altitudeSine * zenithY, altitudeSine * noonBack], altitudeSine };
}

function eveningNightLevel(second, sunsetSecond) {
  return smooth(sunsetSecond - 12 * minute, sunsetSecond + 45 * minute, second);
}

export type Twilight = { dawn: number, sunrise: number, sunset: number, dusk: number }

export function estateSunAt(sample: any) {
  const { second, sunrise, sunset, coordinates, epochMs } = sample;
  return coordinates ? solarPosition(epochMs, coordinates) : artisticSunPosition(second, sunrise, sunset);
}

export function estateDayAt(sample: any) {
  const { second, sunrise: sunriseSecond, sunset: sunsetSecond } = sample;
  const { direction, altitudeSine } = estateSunAt(sample);
  const strength = smooth(0, 0.14, altitudeSine) * (0.38 + 0.62 * Math.sqrt(Math.max(0, altitudeSine)));
  const daylight = sunsetSecond - sunriseSecond;
  const palettes = [
    [0, night], [sunriseSecond - 70 * minute, night], [sunriseSecond - 30 * minute, dawn],
    [sunriseSecond, sunrise], [sunriseSecond + 0.26 * daylight, midday],
    [sunriseSecond + 0.70 * daylight, midday], [sunsetSecond, sunset],
    [sunsetSecond + 25 * minute, dusk], [sunsetSecond + 65 * minute, night], [daySeconds, night],
  ];
  const next = palettes.findIndex(([time]) => second < time);
  const [fromTime, from] = palettes[next - 1];
  const [toTime, to] = palettes[next];
  const amount = smooth(fromTime, toTime, second);
  // Lighting and the final map grade use the same two palette stops.
  const weight = (stop: typeof dawn) => from === stop ? 1 - amount : to === stop ? amount : 0;
  const twilight: Twilight = {
    dawn: weight(dawn), sunrise: weight(sunrise), sunset: weight(sunset), dusk: weight(dusk),
  };
  return {
    ...sample,
    seconds: second, direction, strength, twilight,
    radiance: blend(from.radiance, to.radiance, amount),
    sky: blend(from.sky, to.sky, amount),
    bounce: blend(from.bounce, to.bounce, amount),
    terrainTint: blend(from.terrainTint, to.terrainTint, amount),
    night: second < (sunriseSecond + sunsetSecond) / 2
      ? 1 - smooth(sunriseSecond - 40 * minute, sunriseSecond + 15 * minute, second)
      : eveningNightLevel(second, sunsetSecond),
  };
}
