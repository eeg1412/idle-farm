// Display text for IDs and internal values produced by the logic layer (src/game).
// The logic layer keeps only IDs; every page reads names through these functions.
import { hasText, t } from './index.js';
import { compact } from '../view/numbers.js';

// Internal source / branch values (kept as-is in src/game) → locale keys.
const sourceKeys = {
  农业: 'crop',
  畜牧: 'livestock',
  水产: 'fish',
  矿业: 'mining',
  通用: 'general',
  全部: 'all',
  复合: 'mixed',
  经营: 'management',
  市场: 'market',
  行脚商: 'merchant',
  订单: 'orders',
};

export function itemName(id) {
  return t(`items.${id}`);
}

// Name of the raised or planted subject (subjects category, generated); null when the ID has none.
export function itemSubject(id) {
  return hasText(`subjects.${id}`) ? t(`subjects.${id}`) : null;
}

export function sourceLabel(source) {
  const key = sourceKeys[source];
  return key ? t(`game.source.${key}`) : String(source);
}

export function techName(key) {
  return t(`game.tech.${key}`);
}

// techOffer().effect.effectKey → effect label.
export function techEffectLabel(effectKey) {
  return t(`game.techEffect.${effectKey}`);
}

// techOffer().effect.unit → unit text; 'none' has no text.
export function techUnitLabel(unit) {
  return unit === 'none' ? '' : t(`game.techUnit.${unit}`);
}

// Quality-draw titles carry their draw count; other titles ignore the parameter.
export function objectiveTitle(task) {
  return t(`game.objective.${task.id}.title`, { count: String(task.required) });
}

// The target is formatted the same way the task card formats `required`.
export function objectiveCondition(task) {
  return t(`game.objective.${task.id}.condition`, { target: compact(task.required) });
}
