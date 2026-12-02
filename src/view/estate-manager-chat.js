// Lines a manager says when tapped on the estate map. The pool follows what the manager is
// doing at the tap: a work action or the merchant's wave, otherwise rain or ordinary chat.
// Pools live in the language pack (dialogue.js: <role>.<gender>.mapWork.<kind> / mapRain / mapChat).
import { hasText, tList } from '../i18n/index.js';

// The last line each manager said on the map, so the next tap picks a different one.
const lastLines = new Map();

function poolLines(key) {
  if (!hasText(key)) return [];
  return tList(key).filter((line) => typeof line === 'string' && line.trim());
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
