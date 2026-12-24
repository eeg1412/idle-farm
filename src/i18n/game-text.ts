// Display text for IDs and internal values produced by the logic layer (src/game).
// The logic layer keeps only IDs; every page reads names through these functions.
import { hasText, t } from './index.ts';
import { compact } from '../view/numbers.ts';

// Internal source / branch values (kept as-is in src/game) → locale keys.
const sourceKeys = {
  农业: 'crop',
  畜牧: 'livestock',
  水产: 'fish',
  矿业: 'mining',
  通用: 'general',
  料坊: 'processor',
  工房: 'refinery',
  全部: 'all',
  复合: 'mixed',
  经营: 'management',
  市场: 'market',
  行脚商: 'merchantTech',
  行商: 'merchant',
  角色: 'managers',
  订单: 'orders',
  商业: 'commerce',
  房屋: '房屋',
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
  if (effectKey === 'processorSpeed' || effectKey === 'refinerySpeed') {
    return t(`research.techEffects.${effectKey}`);
  }
  return t(`game.techEffect.${effectKey}`);
}

// techOffer().effect.unit → unit text; 'none' has no text.
export function techUnitLabel(unit) {
  return unit === 'none' ? '' : t(`game.techUnit.${unit}`);
}

// `entry` is the entry ID under game.objective, chosen by the caller; it defaults to the task ID.
// Quality-draw titles carry their draw count and shared collection-tier titles their target;
// other titles ignore the parameters.
export function objectiveTitle(task, entry = task.id) {
  return t(`game.objective.${entry}.title`, { count: String(task.required), target: compact(task.required) });
}

// `entry` is chosen by the caller and defaults to the task ID.
// The target is formatted the same way the task card formats `required`.
export function objectiveCondition(task, entry = task.id) {
  return t(`game.objective.${entry}.condition`, { target: compact(task.required) });
}

export function dailyTaskTitle(task) {
  return t(`game.daily.${task.id}.title`, { target: compact(task.target) });
}

export function dailyTaskCondition(task) {
  return t(`game.daily.${task.id}.condition`, { target: compact(task.target) });
}
