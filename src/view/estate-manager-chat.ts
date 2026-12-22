// Lines a manager says when tapped on the estate map. The pool follows what the manager is
// doing at the tap: a work action or the merchant's wave, otherwise rain or ordinary chat.
// Pools live in the language pack (dialogue.ts: <role>.<gender>.mapWork.<kind> / mapRain / mapChat).
import { hasText, tList } from '../i18n/index.ts';

// The last line each manager said on the map, so the next tap picks a different one.
const lastLines = new Map();
// The last house-chat pool picked per speaker, so consecutive taps vary across topics.
const lastHousePools = new Map();

function poolLines(key) {
  if (!hasText(key)) return [];
  return tList(key).filter((line) => typeof line === 'string' && line.trim());
}

function pickWeighted(entries) {
  let total = 0;
  for (const entry of entries) total += entry.weight;
  if (!(total > 0)) return entries[0];
  let roll = Math.random() * total;
  for (const entry of entries) {
    roll -= entry.weight;
    if (roll <= 0) return entry;
  }
  return entries[entries.length - 1];
}

// { role, gender, activity, raining } from the map's tap query; returns a line, or undefined
// when the language pack has no line for this manager.
export function estateManagerChatLine({ role, gender, activity, raining }) {
  const base = `dialogue.${role}.${gender === 'male' ? 'male' : 'female'}.`;
  const keys = [];
  if (activity) keys.push(`${base}mapWork.${activity}`);
  if (raining) keys.push(`${base}mapRain`);
  keys.push(`${base}mapChat`);
  // A pool missing from the language pack falls back to the next one in this order.
  let lines = [];
  for (const key of keys) {
    lines = poolLines(key);
    if (lines.length) break;
  }
  if (!lines.length) return undefined;
  const speaker = `${role}/${gender}`;
  const previous = lastLines.get(speaker);
  const choices = lines.length > 1 ? lines.filter((line) => line !== previous) : lines;
  const line = choices[Math.floor(Math.random() * choices.length)] ?? lines[0];
  lastLines.set(speaker, line);
  return line;
}

// The line a manager with a wish bubble says when tapped: one of dialogue.<role>.<gender>.mapWish
// with {item} replaced by the shown item's name, never the same pick twice in a row. Undefined
// when the language pack has no such pool.
export function estateManagerWishLine({ role, gender, item }) {
  const lines = poolLines(`dialogue.${role}.${gender === 'male' ? 'male' : 'female'}.mapWish`);
  if (!lines.length) return undefined;
  const speaker = `wish:${role}/${gender}`;
  const previous = lastLines.get(speaker);
  const choices = lines.length > 1 ? lines.filter((line) => line !== previous) : lines;
  const line = choices[Math.floor(Math.random() * choices.length)] ?? lines[0];
  lastLines.set(speaker, line);
  return line.replace(/\{item\}/g, () => item);
}

// Lines the shift robot says when tapped inside or outside a decorated house. Only pools whose
// environmental conditions strictly hold at the tap enter the weighted candidate list, preventing
// contradictory remarks; consecutive taps avoid repeating the same pool and line when possible.
export function houseRobotChatLine(ctx) {
  if (!ctx) return undefined;
  const role = ctx.role || 'robot';
  const gender = ctx.gender === 'male' ? 'male' : 'female';
  const base = `dialogue.${role}.${gender}.`;
  const houseBase = `${base}houseChat.`;
  const daytime = ctx.timePeriod === 'morning' || ctx.timePeriod === 'day';
  const darkTime = ctx.timePeriod === 'evening' || ctx.timePeriod === 'night';

  const specs = [];
  if (ctx.zone === 'indoor' && !ctx.roomHasAnyLamp && daytime) specs.push(['noLampDay', 3]);
  if (ctx.zone === 'indoor' && !ctx.roomHasActiveLight && darkTime) specs.push(['darkRoom', 4]);
  if (ctx.zone === 'indoor' && ctx.roomHasActiveLight && darkTime) specs.push(['litRoom', 2.5]);
  if (ctx.zone === 'indoor' && ctx.raining) specs.push(['rainIndoor', 3.5]);
  if (ctx.zone === 'outdoor' && ctx.raining && ctx.wearingRainwear) specs.push(['rainOutdoor', 4]);
  if (!ctx.raining && ctx.timePeriod === 'morning') specs.push(['morningClear', 2]);
  if (!ctx.raining && ctx.timePeriod === 'day') specs.push(['dayClear', 2]);
  if (!ctx.raining && ctx.timePeriod === 'evening') specs.push(['eveningClear', 2.5]);
  if (!ctx.raining && ctx.timePeriod === 'night' && ctx.zone === 'indoor') specs.push(['nightIndoor', 2.5]);
  if (!ctx.raining && ctx.timePeriod === 'night' && ctx.zone === 'outdoor' && ctx.firefliesVisible) {
    specs.push(['nightFirefly', 4]);
  }
  if (ctx.furnitureCount === 0) specs.push(['emptyHouse', 3.5]);
  if (ctx.furnitureCount > 0 && !ctx.hasBed) specs.push(['noBed', 3]);
  if (ctx.furnitureCount > 0 && !ctx.hasToilet) specs.push(['noToilet', 3]);
  if (ctx.furnitureCount > 0 && !ctx.hasKitchen) specs.push(['noKitchen', 2.5]);
  if (ctx.action) specs.push(['housework', 2]);

  const candidates = [];
  for (const [pool, weight] of specs) {
    const lines = poolLines(`${houseBase}${pool}`);
    if (lines.length) candidates.push({ pool, weight, lines });
  }
  if (!candidates.length) {
    const fallback = poolLines(`${base}hello`);
    if (!fallback.length) return undefined;
    candidates.push({ pool: 'hello', weight: 1, lines: fallback });
  }

  const speaker = `house:${role}/${gender}`;
  const previousPool = lastHousePools.get(speaker);
  const previousLine = lastLines.get(speaker);
  const distinctPools = candidates.length > 1
    ? candidates.filter((entry) => entry.pool !== previousPool)
    : candidates;
  const chosen = pickWeighted(distinctPools.length ? distinctPools : candidates);
  const choices = chosen.lines.length > 1
    ? chosen.lines.filter((line) => line !== previousLine)
    : chosen.lines;
  const line = choices[Math.floor(Math.random() * choices.length)] ?? chosen.lines[0];
  lastHousePools.set(speaker, chosen.pool);
  lastLines.set(speaker, line);
  return line;
}
