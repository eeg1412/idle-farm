// Play guides (docs/tasks/2026-12-17-guided-play.md §3, §8, §15.2): when a lesson's trigger
// conditions hold, its target, its completion from account statistics, and the player's choices.
// Conditions reuse the checks behind the pages' buttons, so "conditions hold" matches a usable button.
// Nothing here mutates the world except the three record actions at the end.
import catalog from '../content/game-data.json' with { type: 'json' };
import { purchasedTechLevels, techOffer } from './advancement.ts';
import { capsuleKinds, capsuleStep, capsuleUseOffer } from './capsules.ts';
import { availableToStockShop, isShopPlaced, shopTotalStock } from './commerce.ts';
import { decorationUnlocked } from './crop-decorations.ts';
import { countDecorations, decorationQuote } from './decoration-economy.ts';
import { expeditionOffer, expeditionStatus, suggestExpeditionCargo } from './expedition.ts';
import {
  HOUSE_COURSE_KIND, HOUSE_COURSE_TRIGGER_SHELLS,
  findCourseHouse, hasAnyHouse, nextHouseCourseStep,
} from './house-course.ts';
import { marketIsActive, marketRate } from './market.ts';
import { merchantTradeOffer } from './merchant.ts';
import { canDeliverOffered, canDeliverOrder, highBudgetHours } from './orders.ts';
import { qualityDrawOffer } from './quality.ts';
import { nearestEmptyPlot } from './production-lines.ts';
import { COMMERCE_TUTORIAL_SHOP_KIND, itemsForShop, shopKinds, shopStorageCapacity } from './shop-catalog.ts';
import { facilityOffer, farmSaleOffer, stationRequirements } from './world.ts';

// §3.1 order is the priority: when several lessons are due at one checkpoint the first one wins.
export const playGuideLessonIds = Object.freeze([
  'field', 'processing', 'research', 'refining', 'orders', 'upgrade', 'livestock', 'fish', 'mine',
  'capsule', 'expedition', 'merchantTrade', 'market', 'commerce', 'house', 'tech', 'sellFarm',
]);
const lessonIdSet = new Set(playGuideLessonIds);
export const isPlayGuideLesson = (id) => typeof id === 'string' && lessonIdSet.has(id);

export function emptyPlayGuides() {
  return { accepted: [], declined: [], done: [] };
}

const itemIds = Object.keys(catalog.items);
// Production lessons: the facility or station kind and the catalog kinds it produces.
const facilityLessons = { field: 'C', livestock: 'L', fish: 'F', mine: 'M' };
const stationLessons = { processing: 'I', refining: 'P' };
// Facility items match their kind exactly; station items match the first letter (I, IL, IF, IM / P…).
const producesKind = (kind, itemKind) => typeof itemKind === 'string' &&
  (kind === 'I' || kind === 'P' ? itemKind[0] === kind : itemKind === kind);

const records = (world) => world.playGuides ?? emptyPlayGuides();
const stat = (world, key) => world.achievementStats?.[key] ?? 0n;

// Account-wide history output (stats.produced is kept through farm sales) of one line kind.
function producedTotal(world, kind) {
  let total = 0n;
  for (const [id, count] of Object.entries(world.stats.produced ?? {}) as [string, any][]) {
    if (producesKind(kind, catalog.items[id]?.kind)) total += count;
  }
  return total;
}

const maxLevel = (slots) => slots.reduce((highest, slot) => {
  const level = BigInt(slot.level ?? '1');
  return level > highest ? level : highest;
}, 0n);

// Unlocked items a line of `kind` can be given, in catalog order (the selection grid's unfiltered set).
const unlockedOfKind = (world, kind) => {
  const unlocked = new Set(world.unlocked);
  return itemIds.filter((id) => unlocked.has(id) && producesKind(kind, catalog.items[id].kind));
};

// Field, livestock, fish and mine: nothing produced yet, no batch running, and an empty line (or, for
// livestock, fish and mine, a usable 「购买…」 button; slot null means buy first).
function facilityTarget(world, kind) {
  const item = unlockedOfKind(world, kind)[0];
  if (!item || producedTotal(world, kind) > 0n) return null;
  const slots = world.facilities[kind];
  if (slots.some((slot) => slot.batch)) return null;
  const empty = slots.findIndex((slot) => !slot.recipe);
  if (empty >= 0) return { kind, slot: empty, item };
  if (kind === 'C' || !facilityOffer(world, kind)?.affordable) return null;
  // The guided purchase places the new line on the empty plot nearest town, never over a decoration (§5.3).
  if (!nearestEmptyPlot(world)) return null;
  return { kind, slot: null, item };
}

// Workshop and studio: nothing produced yet, no batch running, an empty station, and an unlocked recipe
// whose one batch at that station's level is covered by free stock (stock less reserve and merchant hold),
// the same check a station runs when it starts. Recipes already set on a station of this kind are skipped:
// the guide chain does not lead to a recipe that is already arranged (§5.2).
function stationTarget(world, kind) {
  if (producedTotal(world, kind) > 0n) return null;
  const slots = world.stations[kind];
  if (slots.some((slot) => slot.batch)) return null;
  const empty = slots.findIndex((slot) => !slot.recipe);
  if (empty < 0) return null;
  const level = BigInt(slots[empty].level ?? '1');
  const arranged = new Set(slots.map((slot) => slot.recipe).filter(Boolean));
  const item = unlockedOfKind(world, kind).find((id) => !arranged.has(id) &&
    stationRequirements(world, id, level).every(({ owned, needed }) => owned >= needed));
  return item ? { kind, slot: empty, item } : null;
}

// After the first sale, all fields still level 1 and coins cover one level on some field.
function upgradeTarget(world) {
  if (world.stats.sold < 1n) return null;
  const slots = world.facilities.C;
  if (maxLevel(slots) !== 1n) return null;
  const affordable = slots.map((_slot, index) => index)
    .filter((index) => facilityOffer(world, 'C', index, 1n)?.affordable);
  // A planted field (running batch or crop set) first; only without one, the first empty field.
  const planted = affordable.find((index) => slots[index].batch || slots[index].recipe);
  const slot = planted ?? affordable[0];
  return slot === undefined ? null : { kind: 'C', slot };
}

// The production page footer's 「加速」 check: at least one 100-capsule step owned, a running batch of the
// category, and for workshop and studio a positive one-step use quote.
function capsuleUsable(world, kind) {
  const slots = world.stations[kind] ?? world.facilities[kind];
  if (!slots.some((slot) => slot.recipe && slot.batch)) return false;
  if (kind !== 'I' && kind !== 'P') return true;
  return capsuleUseOffer({ ...world, capsules: capsuleStep }, kind).maximum > 0n;
}

function capsuleTarget(world) {
  if ((world.capsules ?? 0n) < capsuleStep) return null;
  const kinds = capsuleKinds.filter((kind) => capsuleUsable(world, kind));
  return kinds.length ? { kinds } : null;
}

// A caravan waiting to be claimed; otherwise an idle caravan with departures left today whose one-tap
// load for 近郊集市 makes a valid departure.
function expeditionTarget(world) {
  const status = expeditionStatus(world);
  if (!status.unlocked) return null;
  if (status.state === 'ready') return { step: 'claim', route: 'suburb' };
  if (status.active || status.remainingToday <= 0) return null;
  const offer = expeditionOffer(world, 'suburb', suggestExpeditionCargo(world, 'suburb'));
  return offer.valid ? { step: 'start', route: 'suburb' } : null;
}

// Trading open, the wanted item still takes pieces and the warehouse has some (the 「选择数量」 button).
function merchantTradeTarget(world) {
  const id = world.merchant?.batch?.wanted?.id;
  if (!id) return null;
  const offer = merchantTradeOffer(world, 'sell', id, 0n);
  return offer && offer.maximum > 0n ? { item: id } : null;
}

// Today's market is live and the warehouse holds a rising item in stock; catalog order.
function marketTarget(world) {
  if (!marketIsActive(world)) return null;
  const items = itemIds.filter((id) => (world.inventory[id] ?? 0n) > 0n && marketRate(world, id) > 0);
  return items.length ? { items } : null;
}

// No research draw yet and 「研究一次」 is usable: the research page enables it on this same quote.
function researchTarget(world) {
  if ((world.qualityDraws ?? 0n) > 0n) return null;
  return qualityDrawOffer(world, 'single')?.affordable ? {} : null;
}

function techTarget(world) {
  if (world.completedRuns < 1 || purchasedTechLevels(world) !== 0) return null;
  const offer = techOffer(world, 'delegation');
  return offer?.eligible && offer.affordable ? { key: 'delegation' } : null;
}

// The starter main line is done (the same check that locks the sale) and the sale pays research points.
function sellFarmTarget(world) {
  const offer = farmSaleOffer(world);
  return !offer.guideLocked && offer.reward > 0n ? {} : null;
}

// Placed shop with free capacity and safe restockable stock; otherwise, when no shop is placed yet,
// the tutorial shop (shopRawMarket) when an empty plot exists, it is unlocked and affordable, and
// at least one raw material has safe stock available for auto-restock.
function commerceTarget(world) {
  let anyPlaced = false;
  for (const kind of shopKinds) {
    if (!isShopPlaced(world, kind)) continue;
    anyPlaced = true;
    const capacity = shopStorageCapacity(world.commerce?.shops?.[kind]?.storageLevel ?? 0, kind);
    if (shopTotalStock(world, kind) < capacity &&
        itemsForShop(kind).some((id) => availableToStockShop(world, id) > 0n)) {
      return { mode: 'restock', shopKind: kind };
    }
  }
  if (anyPlaced) return null;
  if (nearestEmptyPlot(world) == null) return null;
  const kind = COMMERCE_TUTORIAL_SHOP_KIND;
  const placed = countDecorations(world.decorations ?? []);
  const shells = world.decorationShells ?? 0n;
  const unlocked = world.unlocked ?? [];
  if (!decorationUnlocked(kind, unlocked)) return null;
  if (shells < decorationQuote(world, kind, null, placed).cost) return null;
  if (!itemsForShop(kind).some((id) => availableToStockShop(world, id) > 0n)) return null;
  return { mode: 'build', shopKind: kind };
}

// First house purchase and guided interior decoration course.
function houseTarget(world) {
  if (!hasAnyHouse(world)) {
    return (world.decorationShells ?? 0n) >= HOUSE_COURSE_TRIGGER_SHELLS && nearestEmptyPlot(world) != null
      ? { mode: 'buy', kind: HOUSE_COURSE_KIND }
      : null;
  }
  const rec = records(world);
  if (!rec.accepted.includes('house') || rec.declined.includes('house') || playGuideCompleted(world, 'house')) {
    return null;
  }
  const house = findCourseHouse(world);
  const next = house ? nextHouseCourseStep(world, house.instanceId) : null;
  if (!house || !next || (world.decorationShells ?? 0n) < next.cost) return null;
  return { mode: 'decorate', instanceId: house.instanceId, stepIndex: next.index, step: next.step, cost: next.cost };
}

// §5.4: the first order (board order) whose 「立即交付」, then 「交付」, then a new-recipe challenge's 「接受」,
// then any other 「接受」 is usable. challengeOnly keeps challenge orders only (firstChallenge).
export function orderGuideTarget(world, challengeOnly = false) {
  const orders = (world.orders?.active ?? []).filter((order) => !challengeOnly || order.type === 'challenge');
  const budget = highBudgetHours(world) - world.orders.acceptedHours;
  // acceptOrder succeeds for an offered order unless it is a high order over today's remaining budget.
  const acceptable = (order) => order.status === 'offered' && (order.type !== 'high' || order.hours <= budget);
  const steps: [(order: any) => boolean, string][] = [
    [(order) => canDeliverOffered(world, order.id), 'deliverNow'],
    [(order) => canDeliverOrder(world, order.id), 'deliver'],
    [(order) => order.type === 'challenge' && order.origin === 'unlock' && acceptable(order), 'accept'],
    [acceptable, 'accept'],
  ];
  for (const [usable, step] of steps) {
    const order = orders.find(usable);
    if (order) return { orderId: order.id, step };
  }
  return null;
}

// Each lesson's matching task (§3.2). Its receipt in taskRewards also completes the lesson, covering
// records from before some statistics existed (they read 0 there) and lines reset by a farm sale.
const lessonTasks = Object.freeze({
  field: 'firstHarvest', processing: 'firstFlour', research: 'breadRecipe', refining: 'firstBread', orders: 'firstOrder',
  upgrade: 'firstUpgrade', livestock: 'collectLivestock', fish: 'collectFish', mine: 'collectMining',
  capsule: 'firstCapsule', expedition: 'firstExpedition', merchantTrade: 'merchantTrade', market: 'marketSale',
  tech: 'firstTech', sellFarm: 'newFarm', commerce: 'firstShopRestock', house: 'firstHouseComplete',
});

// §3.2 completion: the account statistic reached, or the matching task's receipt is held, so players
// who already did it never see the lesson. sellFarm also counts a finished chain (done).
export function playGuideCompleted(world, id) {
  if (!isPlayGuideLesson(id)) return false;
  if ((world.taskRewards ?? []).includes(lessonTasks[id])) return true;
  switch (id) {
    case 'field': case 'livestock': case 'fish': case 'mine':
      return producedTotal(world, facilityLessons[id]) >= 1n;
    case 'processing': case 'refining':
      return producedTotal(world, stationLessons[id]) >= 1n;
    case 'orders': return (world.stats.ordersCompleted ?? 0n) >= 1n;
    case 'upgrade': return maxLevel(world.facilities.C) >= 2n;
    case 'capsule': return stat(world, 'capsulesSpent') >= 1n;
    case 'expedition': return stat(world, 'expeditions') >= 1n;
    case 'merchantTrade': return stat(world, 'merchantTrades') >= 1n;
    case 'market': return stat(world, 'marketSales') >= 1n;
    case 'research': return (world.qualityDraws ?? 0n) >= 1n;
    case 'tech': return purchasedTechLevels(world) >= 1;
    case 'sellFarm': return world.completedRuns >= 1 || records(world).done.includes('sellFarm');
    case 'commerce': return stat(world, 'shopRestocks') >= 1n;
    case 'house': return records(world).done.includes('house') || (world.taskRewards ?? []).includes('firstHouseComplete');
    default: return false;
  }
}

// §3.2 target while every trigger condition holds, otherwise null. Completion, declined and scene
// are left to the caller.
export function playGuideTarget(world, id) {
  if (Object.hasOwn(facilityLessons, id)) return facilityTarget(world, facilityLessons[id]);
  if (Object.hasOwn(stationLessons, id)) return stationTarget(world, stationLessons[id]);
  switch (id) {
    case 'research': return researchTarget(world);
    case 'orders': return orderGuideTarget(world);
    case 'upgrade': return upgradeTarget(world);
    case 'capsule': return capsuleTarget(world);
    case 'expedition': return expeditionTarget(world);
    case 'merchantTrade': return merchantTradeTarget(world);
    case 'market': return marketTarget(world);
    case 'tech': return techTarget(world);
    case 'sellFarm': return sellFarmTarget(world);
    case 'commerce': return commerceTarget(world);
    case 'house': return houseTarget(world);
    default: return null;
  }
}

// Due lessons in §3.1 order, leaving out completed and declined ones.
export function playGuideCandidates(world) {
  const declined = new Set(records(world).declined);
  const candidates = [];
  for (const id of playGuideLessonIds) {
    if (declined.has(id) || playGuideCompleted(world, id)) continue;
    const target = playGuideTarget(world, id);
    if (target) candidates.push({ id, target });
  }
  return candidates;
}

// Record actions: each replaces world.playGuides (nested records may be shared with projections)
// and adds the ID once. A false return writes nothing.
function record(world, key, id) {
  const current = records(world);
  if (!current[key].includes(id)) world.playGuides = { ...current, [key]: [...current[key], id] };
  return true;
}

// 「教教我」: re-checks the lesson, since conditions may have changed while the question was shown (§6.1).
export function acceptPlayGuide(world, id) {
  if (!isPlayGuideLesson(id) || playGuideCompleted(world, id) || !playGuideTarget(world, id)) return false;
  return record(world, 'accepted', id);
}

// 「不再提示」 confirmed.
export function declinePlayGuide(world, id) {
  if (!isPlayGuideLesson(id)) return false;
  return record(world, 'declined', id);
}

// The sellFarm and house chains record done on completion; no other lesson records done.
export function finishPlayGuide(world, id) {
  if (id !== 'sellFarm' && id !== 'house') return false;
  return record(world, 'done', id);
}
