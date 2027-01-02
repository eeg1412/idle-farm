import { currentHarborLayout, migrateNorthPlots, migratePlots } from '../game/harbor-land.ts';
import { expansionParkDecorations, parkDecorations } from '../game/harbor-parks.ts';
import catalog from '../content/game-data.json' with { type: 'json' };
import { maxFacilityYieldBasis, mergeResearchManualLevels, techMaxLevels } from '../game/advancement.ts';
import { validAutoPlanSettings } from '../game/auto-plan.ts';
import { achievementStatKeys, dailyTaskPool } from '../game/daily-task-pool.ts';
import { decorationUnlocked } from '../game/crop-decorations.ts';
import { countDecorations } from '../game/decoration-economy.ts';
import { entertainmentDefinitions, isEntertainmentKind } from '../game/entertainment-catalog.ts';
import { readEntertainmentStats } from '../game/entertainment-stats.ts';
import { mahjongBuyIn, validateMahjongSnapshot } from '../game/mahjong/save.ts';
import { validateBoardGameSnapshot } from '../game/boardgame/save.ts';
import {
  defaultDoorId, defaultHouseRoofColor, doorById, floorById, furnitureById, houseLayouts, isHouseKind,
  isHouseRoofColorId, layoutDoorKeys, wallById,
  type HouseKind, type HouseRoofColorId,
} from '../game/house-catalog.ts';
import {
  canPlaceFurniture, countPlacedFurniture, defaultHouseInterior, normalizeFurnitureLight, normalizeHouseName,
  type HouseInterior,
} from '../game/house-interior.ts';
import { estateSurpriseCooldownMaxMs, estateSurpriseDailyCap, normalizeEstateSurprise } from '../game/estate-surprise.ts';
import { expeditionDailyCap, newExpedition, validExpeditionRoute } from '../game/expedition.ts';
import { managerDailyAffinityCap, managerIds, managerPassiveLevel, managerWishUnlockCount, newManagers,
  validManagerAffinityRemainder } from '../game/managers.ts';
import {
  marketRisingSlots, restoreMarketRates, restoreNewItemBoosts, validCalendarDay, validMarketRate,
} from '../game/market.ts';
import {
  legacyManorProfile, normalizeManorAppearance, normalizeManorName, type ManorProfile,
} from '../game/manor-profile.ts';
import { merchantItemTier, merchantProductionGate, merchantPurchaseMultipliers, merchantSalesGate, newMerchant } from '../game/merchant.ts';
import { achievementIds, legacyGuideCompleted, taskCapsuleRewardTotal, taskCoinRewards } from '../game/objectives.ts';
import { restoreOrders } from '../game/orders.ts';
import { emptyPlayGuides, isPlayGuideLesson } from '../game/play-guides.ts';
import { entertainmentSettleMs, newEntertainmentBusiness } from '../game/entertainment-business.ts';
import { newCommerce, newShopState, shopRestockStrategies } from '../game/commerce.ts';
import { decorationChoice, decorationKinds, layoutOf, lineBounds, lineTechKeys, needsDecorationInstanceId,
  plots, returnCoveredDecorations, validDecorationPlacement, validPlacement } from '../game/production-lines.ts';
import { decorationFootprint, isRoadside, parkingTurns } from '../game/parking.ts';
import { isShopKind, itemSoldInShop, shopKinds, shopMaxMarketingLevel, shopMaxStorageLevel } from '../game/shop-catalog.ts';
import { facilitySnapshotOutput, updateWorldWallTime, validLineUpgradeKinds, worldSchemaVersion } from '../game/world.ts';
import { prestigeLedgerVersion } from '../game/prestige-ledger.ts';

const databaseName = 'idle-farm-v7';
const developmentDatabaseName = 'idle-farm-v7-development';
const storeName = 'records';
const decimalPattern = /^(0|[1-9]\d*)$/;
const signedDecimalPattern = /^(0|-?[1-9]\d*)$/;
const facilityKinds = ['C', 'L', 'F', 'M'];
const stationKinds = ['I', 'P'];
const cardZoomLimits = { C: 2, L: 2, F: 2, M: 2, I: 2, P: 2, warehouse: 1, orders: 1 };
const seedPattern = /^[0-9a-f]{32}$/;

// Build number of the persisted fields, compared by cloud saving (docs/tasks/2026-12-28-cloud-save.md#存档构建号).
// Add 1 in every release that writes anything the previous release cannot read or would lose: a new field, a new
// meaning, a new catalog ID. This holds even when schemaVersion stays the same. A client with a lower number neither
// downloads nor overwrites the newer save. Never lower it. Rules: docs/development.md#存档兼容.
export const saveBuild = 4;

// Records of cloud saving, kept outside the world record and never exported.
const cloudKey = 'cloud';
const cloudReplacedKey = 'cloud-replaced';

// Written in the same transaction as a world. `update` runs inside the transaction and must not throw.
// `replaced` is a local save to keep until it reaches the cloud history.
export type CloudCommit = { update(stored: any, revision: number): any; replaced?: any };

export class WorldSaveError extends Error {
  declare code: any;
  declare revision: any;
  constructor(code, cause?) {
    super(code, { cause });
    this.name = 'WorldSaveError';
    this.code = code;
  }
}

export function openWorldSave({ development = false } = {}) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(development ? developmentDatabaseName : databaseName, 1);
    let blocked = false;
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => {
      const db = request.result;
      if (blocked) {
        db.close();
        return;
      }
      db.onversionchange = () => db.close();
      resolve(db);
    };
    request.onerror = () => reject(new WorldSaveError('unavailable', request.error));
    request.onblocked = () => {
      blocked = true;
      reject(new WorldSaveError('unavailable'));
    };
  });
}

export async function readWorldSave(db, slot = 'current') {
  if (slot !== 'current' && slot !== 'previous') throw new WorldSaveError('invalid-slot');
  const record = await new Promise((resolve, reject) => {
    const tx = db.transaction(storeName);
    const request = tx.objectStore(storeName).get(slot);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new WorldSaveError('unavailable', request.error));
    tx.onabort = () => reject(new WorldSaveError('unavailable', tx.error));
  });
  return record === undefined ? null : readRecord(record, slot);
}

function transact(db, operate, mode: IDBTransactionMode = 'readwrite', cloud?: CloudCommit) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    let result;
    let reason;
    const abort = (error) => {
      reason = error;
      tx.abort();
    };
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(reason ?? new WorldSaveError('unavailable', tx.error));
    // Requests finish in order, so every record is loaded once `previous` is.
    const record = cloud && store.get(cloudKey);
    const replaced = cloud?.replaced && store.get(cloudReplacedKey);
    const current = store.get('current');
    const previous = store.get('previous');
    const putCloud = (revision) => {
      if (!cloud) return;
      store.put(cloud.update(record.result, revision), cloudKey);
      if (replaced) store.put([...(replaced.result ?? []), cloud.replaced], cloudReplacedKey);
    };
    previous.onsuccess = () => {
      try {
        result = operate(store, current.result, previous.result, putCloud);
      } catch (error) {
        abort(error);
      }
    };
  });
}

// Per connection: the record this session last committed to `current`, so routine saves can
// skip re-decoding it. A full read and validation still runs on the first save, after any
// failure or mismatch, and on every fullCheckInterval-th save, so outside damage is found within a minute.
const fullCheckInterval = 12;
const lastWritten = new WeakMap();
const markerFields = ['revision', 'schemaVersion', 'prestigeLedgerVersion', 'wallAnchorMs', 'clockMs',
  'coins', 'productionValue', 'researchPoints'];

function recordMarker(record) {
  return markerFields.map((field) => record?.[field]);
}

function sameMarker(record, marker) {
  return record !== null && typeof record === 'object' && !Array.isArray(record) &&
    markerFields.every((field, index) => record[field] === marker[index]);
}

// The record each world was last stored as, for the upload of the same save. Committed worlds are never mutated.
const storedRecords = new WeakMap<object, any>();

// Read-only for the caller: it shares objects with the world.
export function storedWorldRecord(world) {
  const record = storedRecords.get(world);
  return record?.revision === world.revision ? record : encodeWorld(world);
}

export async function writeWorldSave(db, world, { replaceCorrupt = false, corruptRevision, cloud }: any = {}) {
  integer(world.revision, 'revision');
  const known = lastWritten.get(db);
  lastWritten.delete(db);
  let next;
  let checked;
  const revision = await transact(db, (store, current, previous, putCloud) => {
    let saved;
    // Trust `current` only when it still carries exactly the revision and marker this session wrote.
    checked = replaceCorrupt || !known || known.sinceFull + 1 >= fullCheckInterval ||
      known.marker[0] !== world.revision || !sameMarker(current, known.marker);
    if (!checked) {
      saved = { revision: recordRevision(current) };
    } else if (current !== undefined) {
      try {
        saved = readRecord(current, 'current');
      } catch (error) {
        if (!replaceCorrupt || error.code !== 'corrupt-current') throw error;
      }
    }
    if (replaceCorrupt && (current === undefined || saved ||
      (corruptRevision !== undefined && corruptRevision !== recordRevision(current)))) {
      throw new WorldSaveError('revision-conflict');
    }
    if (replaceCorrupt && previous !== undefined) {
      try {
        readRecord(previous, 'previous');
        throw new WorldSaveError('revision-conflict');
      } catch (error) {
        if (error.code !== 'corrupt-previous') throw error;
      }
    }
    if ((saved && saved.revision !== world.revision) || (current === undefined && world.revision !== 0)) {
      throw new WorldSaveError('revision-conflict');
    }
    const revision = nextRevision(world.revision, current, previous);
    next = encodeWorld({ ...world, revision }, checked ? 'renew' : 'reuse');
    if (saved) store.put(checked ? amounts(saved, decimalText, signedDecimalText) : current, 'previous');
    store.put(next, 'current');
    putCloud(revision);
    return revision;
  }, 'readwrite', cloud);
  // Reached only after the transaction committed; a rejection leaves no marker, forcing a full check next time.
  lastWritten.set(db, { marker: recordMarker(next), sinceFull: checked ? 0 : known.sinceFull + 1 });
  if (cloud) storedRecords.set(world, next);
  return revision;
}

export async function replaceWorldSave(db, world, expectedRevision, { clearBackup = false, cloud }: any = {}) {
  integer(expectedRevision, 'revision');
  return transact(db, (store, current, previous, putCloud) => {
    if (current === undefined) throw new WorldSaveError('revision-conflict');
    const saved = readRecord(current, 'current');
    if (saved.revision !== expectedRevision) throw new WorldSaveError('revision-conflict');
    const revision = nextRevision(expectedRevision, current, previous);
    const next = { ...world, revision };
    if (next.pendingOffline) next.pendingOffline = { ...next.pendingOffline, id: revision };
    const record = encodeWorld(next);
    if (clearBackup) store.delete('previous');
    else store.put(amounts(saved, decimalText, signedDecimalText), 'previous');
    store.put(record, 'current');
    putCloud(revision);
    return next;
  }, 'readwrite', cloud);
}

const invalidSchemaVersion = Symbol('invalid schema version');

function saveSlotState(record, slot) {
  if (record === undefined) return { state: 'missing' };
  let state = 'valid';
  try {
    readRecord(record, slot);
  } catch (error) {
    state = error.code;
  }
  const version = record?.schemaVersion;
  const schemaVersion = version !== null && typeof version === 'object' ? invalidSchemaVersion : version;
  return { state, revision: recordRevision(record), schemaVersion };
}

function unsupportedSaveState(current, previous) {
  const primary = saveSlotState(current, 'current');
  if (primary.state !== 'unsupported-version' && primary.state !== 'corrupt-current') return null;
  const backup = saveSlotState(previous, 'previous');
  return primary.state === 'unsupported-version' || backup.state === 'unsupported-version' ? [primary, backup] : null;
}

export function readUnsupportedWorldSave(db) {
  return transact(db, (_store, current, previous) => unsupportedSaveState(current, previous), 'readonly');
}

export function resetUnsupportedWorldSave(db, world, expected, { cloud }: any = {}) {
  return transact(db, (store, current, previous, putCloud) => {
    const actual = unsupportedSaveState(current, previous);
    if (!actual || !expected || actual.some(({ state, revision, schemaVersion }, index) => {
      const observed = expected[index];
      return !observed || state !== observed.state || revision !== observed.revision ||
        !Object.is(schemaVersion, observed.schemaVersion);
    })) throw new WorldSaveError('revision-conflict');
    const next = { ...world, revision: nextRevision(world.revision, current, previous) };
    const record = encodeWorld(next);
    store.delete('previous');
    store.put(record, 'current');
    putCloud(next.revision);
    return next;
  }, 'readwrite', cloud);
}

export function encodeWorldRecord(world) {
  return encodeWorld(world);
}

export function decodeWorldRecord(record) {
  return readRecord(record, 'transfer');
}

export async function restoreWorldSave(db, { corruptRevision, backupRevision, cloud }: any = {}) {
  return transact(db, (store, current, previous, putCloud) => {
    if (current === undefined) throw new WorldSaveError('revision-conflict');
    try {
      readRecord(current, 'current');
      throw new WorldSaveError('revision-conflict');
    } catch (error) {
      if (error.code !== 'corrupt-current') throw error;
    }
    if (previous === undefined) throw new WorldSaveError('no-backup');
    const backup = readRecord(previous, 'previous');
    if ((corruptRevision !== undefined && corruptRevision !== recordRevision(current)) ||
      (backupRevision !== undefined && backupRevision !== backup.revision)) {
      throw new WorldSaveError('revision-conflict');
    }
    const world = { ...backup, revision: nextRevision(backup.revision, current, previous) };
    store.put(encodeWorld(world), 'current');
    putCloud(world.revision);
    return world;
  }, 'readwrite', cloud);
}

function cloudTransaction(db, mode: IDBTransactionMode, operate) {
  return new Promise<any>((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    let result;
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(new WorldSaveError('unavailable', tx.error));
    operate(tx.objectStore(storeName), (value) => { result = value; });
  });
}

// `revision` and `wallAnchorMs` describe the stored world, readable or not; `exists` is false on a new device.
export function readCloudRecord(db) {
  return cloudTransaction(db, 'readonly', (store, done) => {
    const record = store.get(cloudKey);
    const current = store.get('current');
    current.onsuccess = () => done({
      record: record.result, exists: current.result !== undefined,
      revision: recordRevision(current.result), wallAnchorMs: current.result?.wallAnchorMs,
    });
  });
}

// Resolves to the written record, or undefined when `update` declined to write.
export function updateCloudRecord(db, update) {
  return cloudTransaction(db, 'readwrite', (store, done) => {
    const request = store.get(cloudKey);
    request.onsuccess = () => {
      const next = update(request.result);
      if (next === undefined) return;
      store.put(next, cloudKey);
      done(next);
    };
  });
}

// Keeps only the entries that pass `keep` and resolves to them.
export function filterCloudReplaced(db, keep: (entry: any) => boolean = () => true) {
  return cloudTransaction(db, 'readwrite', (store, done) => {
    const request = store.get(cloudReplacedKey);
    request.onsuccess = () => {
      const entries = request.result ?? [];
      const kept = entries.filter(keep);
      if (kept.length !== entries.length) {
        if (kept.length) store.put(kept, cloudReplacedKey);
        else store.delete(cloudReplacedKey);
      }
      done(kept);
    };
  });
}

function recordRevision(record) {
  return Number.isSafeInteger(record?.revision) && record.revision >= 0 ? record.revision : null;
}

function nextRevision(revision, ...records) {
  const revisions = records.map(recordRevision).filter((value) => value !== null);
  const next = Math.max(revision, ...revisions) + 1;
  if (!Number.isSafeInteger(next)) throw new WorldSaveError('revision-conflict');
  return next;
}

function valid(condition, field) {
  if (!condition) throw new Error(`Invalid save field: ${field}`);
}

function object(value, field) {
  valid(value !== null && typeof value === 'object' && !Array.isArray(value), field);
  return value;
}

function validateCardZoom(value) {
  const source = object(value, 'settings.cardZoom');
  for (const [key, level] of Object.entries(source) as [string, any][]) {
    valid(Object.hasOwn(cardZoomLimits, key) && Number.isInteger(level) &&
      level >= 0 && level <= cardZoomLimits[key], `settings.cardZoom.${key}`);
  }
  return source;
}

function recordCardZoom(settings) {
  const source = Object.hasOwn(settings, 'cardZoom') ? validateCardZoom(settings.cardZoom) : {};
  return Object.fromEntries(Object.keys(cardZoomLimits).map((key) => [key, source[key] ?? 0]));
}

function integer(value, field) {
  valid(Number.isSafeInteger(value) && value >= 0, field);
  return value;
}

// A time point on the production clock; capsule fast-forwards can move batch starts before clock zero.
function timePoint(value, field) {
  valid(Number.isSafeInteger(value), field);
  return value;
}

function decimal(value, field, minimum = 0n) {
  valid(typeof value === 'string' && decimalPattern.test(value), field);
  const amount = BigInt(value);
  valid(amount >= minimum, field);
  return amount;
}

function decimalText(value, field, minimum = 0n) {
  const text = typeof value === 'bigint' ? value.toString() : value;
  decimal(text, field, minimum);
  return text;
}

function signedDecimal(value, field) {
  valid(typeof value === 'string' && signedDecimalPattern.test(value), field);
  return BigInt(value);
}

function signedDecimalText(value, field) {
  const text = typeof value === 'bigint' ? value.toString() : value;
  signedDecimal(text, field);
  return text;
}

function quantityMap(value, field, convert) {
  return Object.fromEntries(Object.entries(object(value, field)).map(([id, amount]) => {
    valid(Object.hasOwn(catalog.items, id), `${field}.${id}`);
    return [id, convert(amount, `${field}.${id}`)];
  }));
}

function recordStats(value, convert) {
  const stats = object(value, 'stats');
  const revenue = convert(stats.revenue, 'stats.revenue');
  const warehouseRevenue = Object.hasOwn(stats, 'warehouseRevenue')
    ? convert(stats.warehouseRevenue, 'stats.warehouseRevenue') : revenue;
  valid(BigInt(warehouseRevenue) <= BigInt(revenue), 'stats.warehouseRevenue');
  const lifetimeRevenue = convert(stats.lifetimeRevenue, 'stats.lifetimeRevenue');
  // Order revenue fields arrived after the order center; older records start them at zero.
  const orderRevenue = convert(Object.hasOwn(stats, 'orderRevenue') ? stats.orderRevenue : '0', 'stats.orderRevenue');
  const lifetimeOrderRevenue = convert(Object.hasOwn(stats, 'lifetimeOrderRevenue') ? stats.lifetimeOrderRevenue : '0',
    'stats.lifetimeOrderRevenue');
  valid(BigInt(orderRevenue) <= BigInt(revenue), 'stats.orderRevenue');
  valid(BigInt(lifetimeOrderRevenue) <= BigInt(lifetimeRevenue), 'stats.lifetimeOrderRevenue');
  const shopRevenue = convert(Object.hasOwn(stats, 'shopRevenue') ? stats.shopRevenue : '0', 'stats.shopRevenue');
  const lifetimeShopRevenue = convert(Object.hasOwn(stats, 'lifetimeShopRevenue') ? stats.lifetimeShopRevenue : '0',
    'stats.lifetimeShopRevenue');
  valid(BigInt(shopRevenue) <= BigInt(revenue), 'stats.shopRevenue');
  valid(BigInt(lifetimeShopRevenue) <= BigInt(lifetimeRevenue), 'stats.lifetimeShopRevenue');
  return {
    produced: quantityMap(stats.produced, 'stats.produced', convert),
    sold: convert(stats.sold, 'stats.sold'),
    plots: convert(stats.plots, 'stats.plots'),
    revenue, warehouseRevenue,
    ordersCompleted: convert(Object.hasOwn(stats, 'ordersCompleted') ? stats.ordersCompleted : '0', 'stats.ordersCompleted'),
    orderRevenue, lifetimeOrderRevenue, shopRevenue, lifetimeShopRevenue, lifetimeRevenue,
    boughtL: convert(stats.boughtL, 'stats.boughtL'),
    boughtF: convert(stats.boughtF, 'stats.boughtF'),
    boughtM: convert(Object.hasOwn(stats, 'boughtM') ? stats.boughtM : '0', 'stats.boughtM'),
  };
}

function stationBatches(stations, convert) {
  object(stations, 'stations');
  return Object.fromEntries(stationKinds.map((kind) => {
    valid(Array.isArray(stations[kind]), `stations.${kind}`);
    return [kind, stations[kind].map((slot, index) => {
      object(slot, `stations.${kind}.${index}`);
      if (slot.batch === null) return { ...slot };
      const batch = object(slot.batch, `${kind}.batch`);
      const inputs = quantityMap(batch.inputs, `${kind}.batch.inputs`, (value, field) => convert(value, field, 1n));
      return { ...slot, batch: { ...batch, inputs } };
    })];
  }));
}

function offlineAmounts(summary, convert, convertSigned) {
  object(summary, 'pendingOffline');
  const id = integer(summary.id, 'pendingOffline.id');
  const elapsedMs = integer(summary.elapsedMs, 'pendingOffline.elapsedMs');
  valid(id > 0 && elapsedMs > 0, 'pendingOffline');
  const shopSold = Object.hasOwn(summary, 'shopSold') && summary.shopSold !== undefined
    ? quantityMap(summary.shopSold, 'pendingOffline.shopSold', (value, field) => convert(value, field, 1n))
    : null;
  const shopRevenue = Object.hasOwn(summary, 'shopRevenue') && summary.shopRevenue !== undefined
    ? convert(summary.shopRevenue, 'pendingOffline.shopRevenue', 1n)
    : null;
  const entertainmentShells = Object.hasOwn(summary, 'entertainmentShells') && summary.entertainmentShells !== undefined
    ? convert(summary.entertainmentShells, 'pendingOffline.entertainmentShells', 1n)
    : null;
  return {
    id, elapsedMs,
    produced: quantityMap(summary.produced, 'pendingOffline.produced', (value, field) => convert(value, field, 1n)),
    inventoryDelta: quantityMap(summary.inventoryDelta, 'pendingOffline.inventoryDelta', convertSigned),
    ...(shopSold && Object.keys(shopSold).length > 0 && { shopSold }),
    ...(shopRevenue !== null && { shopRevenue }),
    ...(entertainmentShells !== null && { entertainmentShells }),
  };
}

export function initializeAccountSeed(world) {
  if (world.accountSeed == null) {
    const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
    world.accountSeed = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }
  return world.accountSeed;
}

function marketRecord(value, unlocked, seed, promotionLevel, warehouseLevel) {
  if (value === null) return null;
  const { day, sequence, used, rates } = object(value, 'market');
  valid(validCalendarDay(day), 'market.day');
  valid(integer(sequence, 'market.sequence') === integer(used, 'market.used') &&
    used <= techMaxLevels.marketManipulation, 'market.used');
  if (rates === null) {
    valid(sequence === 0, 'market.sequence');
    return { day, sequence, used, rates };
  }
  valid(seed !== null, 'market.seed');
  const ids = new Set(unlocked);
  const entries = Object.entries(object(rates, 'market.rates'));
  // Older records also hold 0 and falling rates; they count toward the limit and are dropped on load,
  // since falling rates are derived. A day may hold no rising rate when every free slot went to new items.
  const slotLimit = marketRisingSlots(ids.size, promotionLevel) + warehouseLevel;
  valid(entries.length <= slotLimit, 'market.rates');
  for (const [id, rate] of entries) {
    valid(ids.has(id) && validMarketRate(rate), `market.rates.${id}`);
  }
  return { day, sequence, used, rates: restoreMarketRates(Object.fromEntries(entries)) };
}

function merchantRecord(value, world, market, seed, warehouseRevenue, merchantLevel, convert) {
  const legacy = !Object.hasOwn(world, 'merchant');
  const source = legacy ? newMerchant(market?.day ?? null) : object(value, 'merchant');
  const { day, freeUsed, manualUsed, sequence, version, produced, sales, batch } = source;
  const barter = !Object.hasOwn(source, 'directSales');
  valid(day === null || validCalendarDay(day), 'merchant.day');
  valid(typeof freeUsed === 'boolean', 'merchant.freeUsed');
  valid(integer(manualUsed, 'merchant.manualUsed') <= (world.tech.merchantRestock ?? 0), 'merchant.manualUsed');
  const amount = (value, field, minimum = 0n) =>
    convert(legacy && typeof value === 'bigint' ? value.toString() : value, `merchant.${field}`, minimum);
  const savedSequence = amount(sequence, 'sequence');
  const savedVersion = amount(version, 'version');
  valid(BigInt(savedVersion) >= BigInt(savedSequence), 'merchant.version');
  valid(BigInt(savedSequence) >= BigInt(manualUsed + Number(freeUsed)) &&
    (BigInt(savedSequence) === 0n || day !== null && seed !== null), 'merchant.sequence');

  const entries: [string, any][] = Object.entries(object(produced, 'merchant.produced'));
  const unlocked = new Set(world.unlocked);
  for (const [id, tier] of entries) {
    valid(unlocked.has(id) && merchantItemTier(id) === tier && BigInt(world.stats.produced[id] ?? 0n) > 0n,
      `merchant.produced.${id}`);
  }
  const totals = object(sales, 'merchant.sales');
  const salesByTier = Object.fromEntries([1, 2, 3].map((tier) => [tier, amount(totals[tier], 'sales.' + tier)]));
  const salesLevel12 = BigInt(salesByTier[1]) + BigInt(salesByTier[2]);
  const warehouseSales = salesLevel12 + BigInt(salesByTier[3]);
  valid(warehouseSales <= BigInt(warehouseRevenue), 'merchant.sales');
  const directSales = amount(barter ? '0' : source.directSales, 'directSales');
  const state = { day, freeUsed, manualUsed, sequence: savedSequence, version: savedVersion,
    produced: Object.fromEntries(entries), sales: salesByTier, directSales, batch: null };
  if (batch === null) return state;

  object(batch, 'merchant.batch');
  valid(salesLevel12 > merchantSalesGate && entries.filter(([, tier]) => tier < 3).length >= merchantProductionGate,
    'merchant.batch');
  const id = amount(batch.id, 'batch.id', 1n);
  valid(id === savedSequence, 'merchant.batch.id');
  const baseline = amount(batch.baseline, 'batch.baseline', merchantSalesGate + 1n);
  const spent = amount(batch.spent, 'batch.spent');
  const baselineAmount = BigInt(baseline);
  const salesGrowth = warehouseSales + BigInt(directSales) - baselineAmount;
  valid(salesGrowth >= 0n, 'merchant.batch.baseline');
  valid(salesGrowth > 0n || BigInt(spent) === 0n, 'merchant.batch.spent');
  const oldBudget = baselineAmount * 5n;
  if (barter) {
    valid(!Object.hasOwn(batch, 'trades') && !Object.hasOwn(batch, 'initialCost') &&
      !Object.hasOwn(batch, 'initialCostIsUpperBound') &&
      BigInt(spent) <= (warehouseSales - baselineAmount) * 5n, 'merchant.batch');
  }
  const initialCost = amount(barter ? oldBudget.toString() : batch.initialCost, 'batch.initialCost', 1n);
  const initialCostIsUpperBound = barter || batch.initialCostIsUpperBound;
  valid(typeof initialCostIsUpperBound === 'boolean' &&
    (!initialCostIsUpperBound || BigInt(initialCost) === oldBudget && baselineAmount <= warehouseSales),
    'merchant.batch.initialCostIsUpperBound');
  const trades = amount(barter ? '0' : batch.trades, 'batch.trades');
  valid(BigInt(trades) <= BigInt(savedVersion) - BigInt(savedSequence), 'merchant.batch.trades');
  const stock = quantityMap(batch.stock, 'merchant.batch.stock', convert);
  const ids = Object.keys(stock);
  const stockedUnits = Object.values(stock).reduce((total, count) => total + BigInt(count), 0n);
  const shelfLimit = Math.floor(entries.length / merchantProductionGate) + Math.floor(merchantLevel / 3);
  valid(ids.length >= 1 && ids.length <= shelfLimit &&
    ids.every((id) => state.produced[id] === 1 || state.produced[id] === 2) &&
    stockedUnits <= BigInt(initialCost) + BigInt(spent), 'merchant.batch.stock');
  valid(Array.isArray(batch.pending), 'merchant.batch.pending');
  const pending = new Set(batch.pending);
  valid(pending.size === batch.pending.length && pending.size === ids.filter((id) => BigInt(stock[id]) === 0n).length &&
    [...pending].every((id) => typeof id === 'string' && Object.hasOwn(stock, id) && BigInt(stock[id]) === 0n),
    'merchant.batch.pending');
  let wanted = null;
  if (batch.wanted !== null) {
    const { id, multiplier: savedMultiplier } = object(batch.wanted, 'merchant.batch.wanted');
    valid(typeof id === 'string' && Object.hasOwn(state.produced, id) && !Object.hasOwn(stock, id),
      'merchant.batch.wanted.id');
    const capacity = amount(batch.wanted.capacity, 'batch.wanted.capacity', 1n);
    const remaining = amount(batch.wanted.remaining, 'batch.wanted.remaining');
    valid(BigInt(remaining) <= BigInt(capacity) &&
      (!initialCostIsUpperBound || BigInt(capacity) <= oldBudget / 10n), 'merchant.batch.wanted.remaining');
    valid(!barter || !Object.hasOwn(batch.wanted, 'multiplier'), 'merchant.batch.wanted.multiplier');
    const multiplier = barter ? 200 : savedMultiplier;
    valid(merchantPurchaseMultipliers.includes(multiplier) && (!initialCostIsUpperBound || multiplier === 200),
      'merchant.batch.wanted.multiplier');
    wanted = { id, capacity, remaining, multiplier };
  }
  state.batch = { id, baseline, initialCost, initialCostIsUpperBound, spent, stock, pending: [...pending], wanted, trades };
  return state;
}

function managerRecord(world, merchant, seed, revenue, dailyCap, convert) {
  const legacy = !Object.hasOwn(world, 'managers');
  const managers = legacy ? newManagers(merchant.day, { legacyAllFemale: true }) : object(world.managers, 'managers');
  const { day, spent, roles } = managers;
  valid(day === null || validCalendarDay(day), 'managers.day');
  const amount = (value, field) => convert(legacy ? String(value) : value, `managers.${field}`);
  const savedSpent = amount(spent, 'spent');
  // Gifts are funded by all operating income of the run (warehouse, orders and expeditions).
  valid(BigInt(savedSpent) <= BigInt(revenue), 'managers.spent');
  const affinitySpent = amount(Object.hasOwn(managers, 'affinitySpent') ? managers.affinitySpent : '0', 'affinitySpent');
  valid(BigInt(affinitySpent) <= BigInt(savedSpent) && BigInt(affinitySpent) <= BigInt(world.productionValue),
    'managers.affinitySpent');
  object(roles, 'managers.roles');
  const addedIds = [
    ...(!Object.hasOwn(world, 'orders') && !Object.hasOwn(roles, 'orders') ? ['orders'] : []),
    ...(!Object.hasOwn(roles, 'construction') ? ['construction'] : []),
    ...(!Object.hasOwn(roles, 'commerce') ? ['commerce'] : []),
    ...(!Object.hasOwn(roles, 'entertainment') ? ['entertainment'] : []),
    ...(!Object.hasOwn(roles, 'house') ? ['house'] : []),
    ...(!Object.hasOwn(roles, 'robot') ? ['robot'] : []),
  ];
  const existingIds = managerIds.filter((id) => !addedIds.includes(id));
  valid(Object.keys(roles).length === existingIds.length && existingIds.every((id) => Object.hasOwn(roles, id)),
    'managers.roles');
  const defaults = addedIds.length ? newManagers(day).roles : null;
  const savedRoles = Object.fromEntries(managerIds.map((id) => {
    const field = `roles.${id}`;
    const added = addedIds.includes(id);
    const role = added ? defaults[id] : object(roles[id], `managers.${field}`);
    const roleAmount = (value, key) => amount(added ? String(value) : value, `${field}.${key}`);
    const { gender, affinity, dailyGain, wants, currentReturn, readyReturn, sequence } = role;
    valid(gender === 'female' || gender === 'male', `managers.${field}.gender`);
    const savedAffinity = roleAmount(affinity, 'affinity');
    const savedDailyGain = roleAmount(dailyGain, 'dailyGain');
    valid(BigInt(savedDailyGain) <= dailyCap && BigInt(savedDailyGain) <= BigInt(savedAffinity),
      `managers.${field}.dailyGain`);
    const affinityRemainder = roleAmount(Object.hasOwn(role, 'affinityRemainder') ? role.affinityRemainder : '0',
      'affinityRemainder');
    valid(validManagerAffinityRemainder(BigInt(savedAffinity), BigInt(savedDailyGain), BigInt(affinityRemainder), dailyCap) &&
      (day !== null || BigInt(affinityRemainder) === 0n), `managers.${field}.affinityRemainder`);
    valid(Array.isArray(wants) && wants.length <= 3 && new Set(wants).size === wants.length &&
      wants.every((itemId) => typeof itemId === 'string' && Object.hasOwn(merchant.produced, itemId)),
    `managers.${field}.wants`);
    return [id, { gender, affinity: savedAffinity, dailyGain: savedDailyGain, affinityRemainder, wants: [...wants],
      currentReturn: roleAmount(currentReturn, 'currentReturn'),
      readyReturn: roleAmount(readyReturn, 'readyReturn'), sequence: roleAmount(sequence, 'sequence'),
      // Ready capsules arrived with time capsules; older roles start at zero.
      readyCapsules: roleAmount(Object.hasOwn(role, 'readyCapsules') ? role.readyCapsules : '0', 'readyCapsules') }];
  }));
  const hasWishes = Object.values(savedRoles).some(({ wants }) => wants.length > 0);
  // An imported save can carry today's wishes for the original roles before the added roles draw theirs.
  const allOriginalWishes = managerIds.every((id) =>
    id === 'orders' || id === 'construction' || id === 'commerce' || id === 'entertainment' || id === 'house' ||
    id === 'robot' || savedRoles[id].wants.length > 0);
  valid(!hasWishes || allOriginalWishes && day !== null && seed !== null &&
    Object.keys(merchant.produced).length > managerWishUnlockCount, 'managers.wants');
  return { day, spent: savedSpent, affinitySpent, roles: savedRoles };
}

// Goods on the caravan's cart, already taken out of the warehouse. Records from before staged cargo carry none.
function expeditionCargoRecord(expedition, convert) {
  if (!Object.hasOwn(expedition, 'cargo')) return [];
  const cargo = expedition.cargo;
  valid(Array.isArray(cargo), 'expedition.cargo');
  const seen = new Set();
  return cargo.map((entry, index) => {
    const field = `expedition.cargo.${index}`;
    const { id, count } = object(entry, field);
    valid(typeof id === 'string' && Object.hasOwn(catalog.items, id) && !seen.has(id), field + '.id');
    seen.add(id);
    return { id, count: convert(count, field + '.count', 1n) };
  });
}

function expeditionRecord(world, convert) {
  if (!Object.hasOwn(world, 'expedition')) return newExpedition(world.merchant?.day ?? null);
  const { day, usedToday, active } = object(world.expedition, 'expedition');
  valid(day === null || validCalendarDay(day), 'expedition.day');
  valid(integer(usedToday, 'expedition.usedToday') <= expeditionDailyCap, 'expedition.usedToday');
  const cargo = expeditionCargoRecord(world.expedition, convert);
  // The remembered route; records from before it was saved carry none (null: the first route).
  const routeId = world.expedition.routeId ?? null;
  valid(routeId === null || validExpeditionRoute(routeId), 'expedition.routeId');
  if (active === null) return { day, usedToday, routeId, cargo, active };
  const field = 'expedition.active';
  const { routeId: activeRoute, startMs, endMs, cargoValue, coinReward, researchReward, capsuleReward } = object(active, field);
  valid(validExpeditionRoute(activeRoute), field + '.routeId');
  integer(startMs, field + '.startMs');
  valid(integer(endMs, field + '.endMs') > startMs, field + '.endMs');
  return {
    day, usedToday, routeId, cargo, active: {
      routeId: activeRoute, startMs, endMs,
      cargoValue: convert(cargoValue, field + '.cargoValue', 1n),
      coinReward: convert(coinReward, field + '.coinReward'),
      researchReward: convert(researchReward, field + '.researchReward'),
      capsuleReward: convert(capsuleReward, field + '.capsuleReward'),
    },
  };
}

function farmSaleHistoryRecords(world, convert) {
  const history = Object.hasOwn(world, 'farmSaleHistory') ? world.farmSaleHistory : [];
  valid(Array.isArray(history), 'farmSaleHistory');
  let previousRun = 0;
  return history.map((entry, index) => {
    const field = `farmSaleHistory.${index}`;
    const { run, soldAt, productionValue } = object(entry, field);
    integer(run, `${field}.run`);
    valid(run > previousRun && run <= world.completedRuns, `${field}.run`);
    previousRun = run;
    return { run, soldAt: integer(soldAt, `${field}.soldAt`),
      productionValue: convert(productionValue, `${field}.productionValue`) };
  });
}

function orderRecord(world, merchant, market, convert) {
  // On disk every quantity must be a decimal string. Live drafts already contain BigInts.
  const toAmount = convert === decimal ? decimal : (value, field, minimum) => {
    if (typeof value !== 'bigint') return decimal(value, field, minimum);
    valid(value >= minimum, field);
    return value;
  };
  const orders = restoreOrders(world.orders, { ...world, merchant, market }, toAmount);
  if (convert === decimal) return orders;
  // acceptedHours, deliveredMs and the order fields hours, tierHours, acceptDay and boosted are plain
  // numbers, strings or booleans and pass through unchanged.
  return { ...orders, sequence: orders.sequence.toString(),
    capacity: Object.fromEntries(Object.entries(orders.capacity).map(([item, peak]) => [item, peak.toString()])),
    active: orders.active.map((order) => ({
    ...order, count: order.count.toString(), reward: order.reward.toString(),
    ...(order.type === 'challenge' && { bonus: order.bonus.toString() }),
    ...(order.legacyResearch !== undefined && { legacyResearch: order.legacyResearch.toString() }),
  })) };
}

// Play guide choices (docs/tasks/2026-12-17-guided-play.md §8), account-level and kept across farm sales.
// Records from before play guides read as three empty lists without a schema bump. Each present list must
// be an array of strings; lesson IDs this build does not know are dropped and repeats kept once. done only
// records the sellFarm and house lessons.
function playGuideRecord(world) {
  if (!Object.hasOwn(world, 'playGuides')) return emptyPlayGuides();
  const stored = object(world.playGuides, 'playGuides');
  const list = (key, keep) => {
    if (!Object.hasOwn(stored, key)) return [];
    const ids = stored[key];
    valid(Array.isArray(ids) && ids.every((id) => typeof id === 'string'), `playGuides.${key}`);
    return [...new Set(ids.filter(keep))];
  };
  return {
    accepted: list('accepted', isPlayGuideLesson),
    declined: list('declined', isPlayGuideLesson),
    done: list('done', (id) => id === 'sellFarm' || id === 'house'),
  };
}

// Products whose first-challenge capsules were granted; an account-level list kept across farm sales.
function challengeCapsuleItemRecord(world) {
  const items = Object.hasOwn(world, 'challengeCapsuleItems') ? world.challengeCapsuleItems : [];
  valid(Array.isArray(items) && new Set(items).size === items.length && items.every((id) => typeof id === 'string' &&
    Object.hasOwn(catalog.items, id) && catalog.items[id].kind.startsWith('P')), 'challengeCapsuleItems');
  return [...items];
}

function estateSurpriseRecord(world) {
  const field = 'estateSurprise';
  if (Object.hasOwn(world, field)) {
    const stored = object(world.estateSurprise, field);
    // Records from before the wall-clock cooldown store the remaining foreground time; it migrates to readyAtMs.
    if (Object.hasOwn(stored, 'cooldownMs')) {
      valid(integer(stored.cooldownMs, `${field}.cooldownMs`) <= estateSurpriseCooldownMaxMs, `${field}.cooldownMs`);
    }
  }
  const state = normalizeEstateSurprise(world);
  valid(validCalendarDay(state.day), `${field}.day`);
  valid(integer(state.claimed, `${field}.claimed`) <= estateSurpriseDailyCap, `${field}.claimed`);
  integer(state.readyAtMs, `${field}.readyAtMs`);
  integer(state.sequence, `${field}.sequence`);
  return state;
}

const researchDrawGrantPoints = 500n;

// Adds a refund to a converted amount: a BigInt when decoding, a decimal string when encoding.
function withRefund(amount, refund) {
  if (refund === 0n) return amount;
  return typeof amount === 'bigint' ? amount + refund : (BigInt(amount) + refund).toString();
}

function restoreStationSpeeds(source) {
  for (const key of ['workshopSpeed', 'processorSpeed', 'refinerySpeed']) {
    if (!Object.hasOwn(source, key)) continue;
    const limit = techMaxLevels[key === 'workshopSpeed' ? 'processorSpeed' : key];
    valid(integer(source[key], `tech.${key}`) <= limit, `tech.${key}`);
  }
  if (!Object.hasOwn(source, 'workshopSpeed')) return source;
  const { workshopSpeed, ...tech } = source;
  if (Object.hasOwn(tech, 'processorSpeed')) valid(workshopSpeed === tech.processorSpeed, 'tech.processorSpeed');
  else tech.processorSpeed = workshopSpeed;
  return tech;
}

// Autosave drafts share the map and house parts with the committed world (projectWorld in src/main.ts), and
// actions replace them on a cloned draft, so routine saves reuse the last encoding while every input is the
// same object or value. Nothing may write a committed world's bricks, pendingLines, lineGhosts, decorations,
// unlocked or houseInteriors in place, nor an encoded record. Full checks encode again and renew the entry.
type EncodingUse = 'renew' | 'reuse';
type Encoding = { inputs: unknown[], value: any };
const placementEncodings = new WeakMap<object, Encoding>();
const interiorEncodings = new WeakMap<object, Encoding>();

// The first input is the key.
function encodeOnce(encodings: WeakMap<object, Encoding>, inputs: unknown[], use: EncodingUse | undefined, encode) {
  // An absent field takes a default that depends on more than its value.
  if (!use || inputs.includes(undefined)) return encode();
  const key = inputs[0] as object;
  const known = use === 'reuse' ? encodings.get(key) : undefined;
  if (known && inputs.every((input, index) => input === known.inputs[index])) return known.value;
  const value = encode();
  encodings.set(key, { inputs, value });
  return value;
}

function amounts(world, convert, convertSigned, use?: EncodingUse) {
  const source = object(world.tech, 'tech');
  const levels = convert === decimal ? restoreStationSpeeds(source) : source;
  // The research manual merge receipt: absent only in records from before the five manuals merged into
  // recipe notes. Those records merge their manual levels and get the overpaid points back.
  const researchManualsMergeMissing = !Object.hasOwn(world, 'researchManualsMerged');
  if (!researchManualsMergeMissing) valid(world.researchManualsMerged === true, 'researchManualsMerged');
  const { tech, refund: manualRefund, invalid: manualLevelsInvalid = false } = researchManualsMergeMissing
    ? mergeResearchManualLevels(levels) : { tech: levels, refund: 0n };
  valid(!manualLevelsInvalid, 'tech');
  // The research draw catch-up receipt: absent only in records from before the update.
  const researchDrawGrantMissing = !Object.hasOwn(world, 'researchDrawGrant');
  if (!researchDrawGrantMissing) valid(world.researchDrawGrant === true, 'researchDrawGrant');
  for (const [key, level] of Object.entries(tech)) {
    valid(Object.hasOwn(techMaxLevels, key) && integer(level, `tech.${key}`) <= techMaxLevels[key], `tech.${key}`);
  }
  const pendingOffline = Object.hasOwn(world, 'pendingOffline') && offlineAmounts(world.pendingOffline, convert, convertSigned);
  if (pendingOffline) valid(pendingOffline.id <= world.revision, 'pendingOffline.id');
  const settings = object(world.settings, 'settings');
  const { music, sound, pickerIconsOnly = false, giftAllMode = 'cap', giftAllEven = false,
    batchUpgradeEven = false } = settings;
  const cardZoom = recordCardZoom(settings);
  // The smart plan setting arrived without a schema bump; a missing or invalid one is not written and
  // reads as the default (auto-plan.ts autoPlanSettings). Its plan items (ruling 46) came later still: a
  // valid setting without them keeps them unwritten and reads as 'produced'.
  const autoPlan = validAutoPlanSettings(settings.autoPlan)
    ? { price: settings.autoPlan.price, kinds: [...settings.autoPlan.kinds],
      ...(settings.autoPlan.items !== undefined && { items: settings.autoPlan.items }) } : null;
  // The line upgrade kinds follow the same rule: a missing or invalid choice is not written and reads as
  // all six kinds (world.ts lineUpgradeKinds).
  const lineUpgradeKinds = validLineUpgradeKinds(settings.lineUpgradeKinds) ? [...settings.lineUpgradeKinds] : null;
  const accountSeed = Object.hasOwn(world, 'accountSeed') ? world.accountSeed : null;
  valid(accountSeed === null || typeof accountSeed === 'string' && seedPattern.test(accountSeed), 'accountSeed');
  const affinityWorld = { managers: { roles: Object.fromEntries(['estate', 'merchant', 'warehouse'].map((id) => {
    const affinity = world.managers?.roles?.[id]?.affinity;
    return [id, { affinity: BigInt(convert(affinity ?? '0', `managers.roles.${id}.affinity`)) }];
  })) } };
  const market = Object.hasOwn(world, 'market') ? marketRecord(world.market, world.unlocked, accountSeed,
    tech.marketPromotion ?? 0, managerPassiveLevel(affinityWorld, 'warehouse')) : null;
  const stats = recordStats(world.stats, convert);
  const merchant = merchantRecord(world.merchant, world, market, accountSeed, stats.warehouseRevenue,
    managerPassiveLevel(affinityWorld, 'merchant'), convert);
  const managers = managerRecord(world, merchant, accountSeed, stats.revenue,
    managerDailyAffinityCap(affinityWorld), convert);
  const orders = orderRecord(world, merchant, market, convert);
  // Time capsules arrived without a schema bump; older records start both balances at zero.
  const capsules = convert(Object.hasOwn(world, 'capsules') ? world.capsules : '0', 'capsules');
  const pendingTaskCapsules = convert(Object.hasOwn(world, 'pendingTaskCapsules') ? world.pendingTaskCapsules : '0',
    'pendingTaskCapsules');
  // Capsules left pending by a since-retired task still count toward the ceiling.
  valid(BigInt(pendingTaskCapsules) <= taskCapsuleRewardTotal + retiredTaskCapsuleRewardTotal, 'pendingTaskCapsules');
  const taskRewards = taskRewardIds(world);
  const result: any = {
    schemaVersion: world.schemaVersion,
    revision: world.revision,
    clockMs: world.clockMs,
    wallAnchorMs: world.wallAnchorMs,
    completedRuns: world.completedRuns,
    farmSaleHistory: farmSaleHistoryRecords(world, convert),
    prestigeLedgerVersion: world.prestigeLedgerVersion,
    unlocked: world.unlocked,
    quality: world.quality,
    tech,
    facilities: facilityRecords(world),
    settings: { music, sound, pickerIconsOnly, giftAllMode, giftAllEven, batchUpgradeEven, cardZoom, ...(autoPlan && { autoPlan }),
      ...(lineUpgradeKinds && { lineUpgradeKinds }) },
    taskRewards,
    achievementStats: achievementStatRecord(world, convert),
    achievementTimes: achievementTimeRecord(world, taskRewards),
    dailyTasks: dailyTaskRecord(world),
    coins: convert(world.coins, 'coins'),
    productionValue: convert(world.productionValue, 'productionValue'),
    researchPoints: withRefund(convert(world.researchPoints, 'researchPoints'), manualRefund),
    // Records from before research draws unlocked recipes get 500 basic research points once.
    basicResearchPoints: withRefund(
      convert(Object.hasOwn(world, 'basicResearchPoints') ? world.basicResearchPoints : '0', 'basicResearchPoints'),
      researchDrawGrantMissing ? researchDrawGrantPoints : 0n),
    researchDrawGrant: true,
    researchManualsMerged: true,
    qualityDraws: convert(Object.hasOwn(world, 'qualityDraws') ? world.qualityDraws : '0', 'qualityDraws'),
    accountSeed,
    capsules,
    estateSurprise: estateSurpriseRecord(world),
    expedition: expeditionRecord(world, convert),
    pendingTaskCapsules,
    challengeCapsuleItems: challengeCapsuleItemRecord(world),
    playGuides: playGuideRecord(world),
    market,
    // New item boosts arrived without a schema bump; older records read as none.
    newItemBoosts: restoreNewItemBoosts(Object.hasOwn(world, 'newItemBoosts') ? world.newItemBoosts : null, world.unlocked),
    merchant,
    managers,
    orders,
    lifetimeProductionValue: convert(world.lifetimeProductionValue, 'lifetimeProductionValue'),
    prestigeCredit: convert(world.prestigeCredit, 'prestigeCredit'),
    inventory: quantityMap(world.inventory, 'inventory', convert),
    reserves: quantityMap(world.reserves, 'reserves', convert),
    stats,
    stations: stationBatches(world.stations, convert),
    ...(pendingOffline && { pendingOffline }),
  };
  // Order plans run after the orders are restored, so plans of removed challenges are dropped too.
  const lockedOrderIds = new Set(orders.active.filter((order) => order.status === 'locked').map((order) => order.id));
  result.facilities = linePlanRecords(lineAutoRecords(result.facilities, facilityKinds), 'facilities', facilityKinds, lockedOrderIds);
  result.stations = linePlanRecords(lineAutoRecords(result.stations, stationKinds), 'stations', stationKinds, lockedOrderIds);
  // Locations are optional in earlier schema-3 records. Use the same path for
  // IndexedDB, backups, and transferred saves, after normalizing old mine lists.
  // Validate the original decoration layer separately, including legacy overlaps.
  const firstHarbor = convert === decimal && Object.hasOwn(world,'bricks') && !Object.hasOwn(world,'harborLayout');
  const gridVersion = convert === decimal
    ? (firstHarbor ? 1 : (Object.hasOwn(world, 'harborLayout') ? world.harborLayout : 3))
    : currentHarborLayout;
  valid(typeof gridVersion === 'number' && [1, 2, 3, 4].includes(gridVersion), 'harborLayout');
  result.harborLayout = currentHarborLayout;
  const { bricks, pendingLines, lineGhosts, decorations, decorationSequence, addedDecorations } = encodeOnce(
    placementEncodings, [world.decorations, world.bricks, world.pendingLines, world.lineGhosts, world.decorationSequence,
      world.unlocked, world.completedRuns, ...facilityKinds.map((kind) => result.facilities[kind]?.length),
      ...stationKinds.map((kind) => result.stations[kind]?.length)], use,
    () => placementRecords(world, result, gridVersion));
  result.bricks = bricks;
  result.pendingLines = pendingLines;
  result.lineGhosts = lineGhosts;
  result.decorations = decorations;
  result.decorationSequence = decorationSequence;
  result.decorationShells = convert === decimal && !Object.hasOwn(world, 'decorationShells')
    ? 0n : convert(world.decorationShells, 'decorationShells');
  result.decorationOwned = decorationOwnershipRecord(world, result.decorations, convert, addedDecorations);
  result.commerce = commerceRecord(world, result.decorations, convert);
  result.entertainmentBusiness = entertainmentBusinessRecord(world, convert);
  const mahjong = mahjongRecord(world, convert);
  if (mahjong !== undefined) result.mahjong = mahjong;
  const boardGame = boardGameRecord(world);
  if (boardGame !== undefined) result.boardGame = boardGame;
  // Match statistics arrived without a schema bump; older records have none.
  const entertainmentStats = world.entertainmentStats === undefined
    ? undefined : readEntertainmentStats(world.entertainmentStats, convertSigned);
  if (entertainmentStats !== undefined) result.entertainmentStats = entertainmentStats;
  result.houseFloorsUnlocked = houseSurfaceUnlockedRecord(world, 'houseFloorsUnlocked', floorById);
  result.houseWallsUnlocked = houseSurfaceUnlockedRecord(world, 'houseWallsUnlocked', wallById);
  result.houseDoorsUnlocked = houseSurfaceUnlockedRecord(world, 'houseDoorsUnlocked', doorById);
  const furnitureSequence = Object.hasOwn(world, 'furnitureSequence')
    ? integer(world.furnitureSequence, 'furnitureSequence') : 0;
  result.furnitureSequence = furnitureSequence;
  result.houseInteriors = encodeOnce(interiorEncodings, [world.houseInteriors, decorations, furnitureSequence], use,
    () => houseInteriorRecords(world, decorations, furnitureSequence));
  result.furnitureOwned = furnitureOwnershipRecord(world, result.houseInteriors, convert);
  // Freeze the old guide's stage once, while its original receipt and progress evidence is available.
  const oldGuide = Object.hasOwn(world, 'legacyGuideCompleted') ? world.legacyGuideCompleted
    : !Object.hasOwn(world, 'orders') && legacyGuideCompleted(result);
  valid(typeof oldGuide === 'boolean', 'legacyGuideCompleted');
  result.legacyGuideCompleted = oldGuide;
  // The opening plays only for a freshly created farm; records from before it read as already seen.
  const introPending = Object.hasOwn(world, 'introPending') ? world.introPending : false;
  valid(typeof introPending === 'boolean', 'introPending');
  // The former build acknowledged the opening automatically on load. A real
  // completion can only be trusted after the guided visit to the task board.
  result.introPending = firstHarbor || introPending;
  result.manorProfile = manorProfileRecord(world);
  return result;
}

// Manor owner profile arrived without a schema bump; older records read as already configured so
// returning players are not forced through first-time customization.
function manorProfileRecord(world): ManorProfile {
  if (!Object.hasOwn(world, 'manorProfile')) return legacyManorProfile();
  const raw = object(world.manorProfile, 'manorProfile');
  valid(typeof raw.completed === 'boolean', 'manorProfile.completed');
  const appearance = normalizeManorAppearance(raw.appearance);
  valid(appearance !== null, 'manorProfile.appearance');
  let ownerName: string | undefined;
  if (Object.hasOwn(raw, 'ownerName') && raw.ownerName !== undefined) {
    valid(typeof raw.ownerName === 'string', 'manorProfile.ownerName');
    const checked = normalizeManorName(raw.ownerName);
    valid(checked !== null && checked === raw.ownerName, 'manorProfile.ownerName');
    ownerName = checked;
  }
  let estateName: string | undefined;
  if (Object.hasOwn(raw, 'estateName') && raw.estateName !== undefined) {
    valid(typeof raw.estateName === 'string', 'manorProfile.estateName');
    const checked = normalizeManorName(raw.estateName);
    valid(checked !== null && checked === raw.estateName, 'manorProfile.estateName');
    estateName = checked;
  }
  return {
    completed: raw.completed,
    ...(ownerName !== undefined && { ownerName }),
    ...(estateName !== undefined && { estateName }),
    appearance,
  };
}

// Reads only the inputs that amounts() passes to encodeOnce, besides fixed catalogs.
function placementRecords(world, result, gridVersion) {
  const owners = new Set();
  const occupied = new Set();
  const bricks = Object.hasOwn(world, 'bricks')
    ? brickRecords(migratePlots(world.bricks, gridVersion), result, owners, occupied) : [];
  const pendingLines = Object.hasOwn(world, 'pendingLines') ? pendingLineRecords(world.pendingLines, result, owners) : [];
  const lineGhosts = Object.hasOwn(world, 'lineGhosts')
    ? lineGhostRecords(migrateNorthPlots(world.lineGhosts, gridVersion), occupied) : [];
  return { bricks, pendingLines, lineGhosts, ...decorationRecords(world, gridVersion, occupied) };
}

// A line may be missing from legacy records, but cannot be both on the map
// and waiting for placement after a sale.
function claimLine(world, owners, kind, index, field) {
  valid(typeof kind === 'string' && Object.hasOwn(lineTechKeys, kind), field);
  const lines = world.stations[kind] ?? world.facilities[kind];
  valid(integer(index, field) < lines.length && !owners.has(kind + index), field);
  owners.add(kind + index);
}

function pendingLineRecords(entries, world, owners) {
  valid(Array.isArray(entries) && entries.length <= plots.length, 'pendingLines');
  return Array.from(entries, (entry, i) => {
    const field = `pendingLines.${i}`;
    const { kind, index } = object(entry, field);
    claimLine(world, owners, kind, index, field);
    // When every plot is occupied, even a new line beyond the inherited count can be pending.
    valid(world.completedRuns > 0, field);
    return { kind, index };
  });
}

function claimPlot(occupied, x, z, turn, field) {
  valid(validPlacement(x, z, turn), field);
  const plot = `${x},${z}`;
  valid(!occupied.has(plot), field);
  occupied.add(plot);
}

function brickRecords(entries, world, owners, occupied) {
  valid(Array.isArray(entries) && entries.length <= plots.length, 'bricks');
  return Array.from(entries, (entry, i) => {
    const field = `bricks.${i}`;
    const { kind, index, x, z, turn } = object(entry, field);
    claimLine(world, owners, kind, index, field);
    claimPlot(occupied, x, z, turn, field);
    return { kind, index, x, z, turn };
  });
}

function lineGhostRecords(entries, occupied) {
  valid(Array.isArray(entries) && entries.length <= plots.length, 'lineGhosts');
  return Array.from(entries, (entry, i) => {
    const field = `lineGhosts.${i}`;
    const { kind, x, z, turn } = object(entry, field);
    valid(typeof kind === 'string' && Object.hasOwn(lineTechKeys, kind), field);
    claimPlot(occupied, x, z, turn, field);
    return { kind, x, z, turn };
  });
}

function decorationRecords(world, gridVersion, lineOccupied = new Set()) {
  const legacy = !Object.hasOwn(world, 'decorationSequence');
  let decorationSequence = legacy ? 0 : integer(world.decorationSequence, 'decorationSequence');
  // Records from before the harbor map have no decoration list; they get the same parks as a new farm.
  if (!Object.hasOwn(world, 'decorations')) {
    return { decorations: parkDecorations(), decorationSequence, addedDecorations: [] };
  }
  const entries = migrateNorthPlots(world.decorations, gridVersion);
  const { unlocked } = world;
  valid(Array.isArray(entries) && entries.length <= plots.length, 'decorations');
  const occupied = new Set();
  const instances = new Set<number>();
  const entertainmentCounts = new Map<string, bigint>();
  let ids: Set<string> | undefined;
  const isUnlocked = id => (ids ??= new Set<string>(unlocked)).has(id);
  const decorations = Array.from(entries, (entry, i) => {
    const field = `decorations.${i}`;
    const { kind: savedKind, x, z, turn } = object(entry, field);
    // Preserve placements made while the leisure slot still held the reading nook.
    const kind = savedKind === 'bookNook' ? 'bikeRack' : savedKind;
    valid(decorationKinds.includes(kind), field);
    if (isEntertainmentKind(kind)) {
      const nextCount = (entertainmentCounts.get(kind) ?? 0n) + 1n;
      valid(nextCount <= entertainmentDefinitions[kind].maxCount, field);
      entertainmentCounts.set(kind, nextCount);
    }
    if (isShopKind(kind)) {
      valid(validDecorationPlacement(kind, x, z, turn), field);
      for (const cell of decorationFootprint(kind, x, z, turn)) {
        const plot = `${cell.x},${cell.z}`;
        valid(!occupied.has(plot) && !lineOccupied.has(plot), field);
        occupied.add(plot);
      }
    } else {
      claimPlot(occupied, x, z, turn, field);
    }
    if (isRoadside(kind)) valid(parkingTurns(x, z).includes(turn), field);
    const selection = decorationChoice(kind, entry, isUnlocked);
    valid(selection, field);
    const placement = { kind, x, z, turn, ...selection };
    if (!needsDecorationInstanceId(kind)) return placement;
    // Migrate in save order once. Keep the counter even after the last retrieval.
    const instanceId = legacy ? ++decorationSequence : integer(entry.instanceId, field);
    valid(instanceId > 0 && instanceId <= decorationSequence && !instances.has(instanceId), field);
    instances.add(instanceId);
    return { ...placement, instanceId };
  });
  const addedDecorations = [];
  if (gridVersion < currentHarborLayout) {
    for (const item of expansionParkDecorations()) {
      const plot = `${item.x},${item.z}`;
      if (occupied.has(plot)) continue;
      occupied.add(plot);
      decorations.push(item);
      addedDecorations.push(item);
    }
  }
  return { decorations, decorationSequence, addedDecorations };
}

function commerceRecord(world, decorations, convert) {
  if (!Object.hasOwn(world, 'commerce')) return newCommerce();
  const source = object(world.commerce, 'commerce');
  const clockRemainderMs = integer(source.clockRemainderMs, 'commerce.clockRemainderMs');
  valid(clockRemainderMs < 60_000, 'commerce.clockRemainderMs');
  const rawShops = object(source.shops, 'commerce.shops');
  for (const key of Object.keys(rawShops)) {
    valid(isShopKind(key), `commerce.shops.${key}`);
  }
  const placedShops = new Set(decorations.map((item) => item.kind).filter(isShopKind));
  const shops = Object.fromEntries(shopKinds.map((kind) => {
    const field = `commerce.shops.${kind}`;
    const rawShop = Object.hasOwn(rawShops, kind) ? object(rawShops[kind], field) : newShopState();
    const storageLevel = integer(rawShop.storageLevel, `${field}.storageLevel`);
    valid(storageLevel <= shopMaxStorageLevel, `${field}.storageLevel`);
    const marketingLevel = integer(rawShop.marketingLevel, `${field}.marketingLevel`);
    valid(marketingLevel <= shopMaxMarketingLevel, `${field}.marketingLevel`);
    const restockStrategy = Object.hasOwn(rawShop, 'restockStrategy') ? rawShop.restockStrategy : 'highestPrice';
    valid(typeof restockStrategy === 'string' &&
      (shopRestockStrategies as readonly string[]).includes(restockStrategy), `${field}.restockStrategy`);
    const salesFractionBp = Object.hasOwn(rawShop, 'salesFractionBp')
      ? integer(rawShop.salesFractionBp, `${field}.salesFractionBp`) : 0;
    valid(salesFractionBp < 10_000, `${field}.salesFractionBp`);
    const rawStock = object(rawShop.stock, `${field}.stock`);
    const stock = Object.fromEntries(Object.entries(rawStock).map(([id, amount]) => {
      valid(Object.hasOwn(catalog.items, id) && itemSoldInShop(id, kind), `${field}.stock.${id}`);
      return [id, convert(amount, `${field}.stock.${id}`, 1n)];
    }));
    valid(placedShops.has(kind) || Object.keys(stock).length === 0, `${field}.stock`);
    return [kind, { storageLevel, marketingLevel, restockStrategy, salesFractionBp, stock }];
  }));
  return { clockRemainderMs, shops };
}

// Entertainment buildings started earning without a schema bump; older records start a new clock.
function entertainmentBusinessRecord(world, convert) {
  const field = 'entertainmentBusiness';
  if (!Object.hasOwn(world, field)) {
    const fresh = newEntertainmentBusiness();
    return { ...fresh, lifetimeShells: convert(String(fresh.lifetimeShells), `${field}.lifetimeShells`) };
  }
  const source = object(world[field], field);
  const clockRemainderMs = integer(source.clockRemainderMs, `${field}.clockRemainderMs`);
  valid(clockRemainderMs < entertainmentSettleMs, `${field}.clockRemainderMs`);
  const shellFractionBp = integer(source.shellFractionBp, `${field}.shellFractionBp`);
  valid(shellFractionBp < 10_000, `${field}.shellFractionBp`);
  return { clockRemainderMs, shellFractionBp,
    lifetimeShells: convert(source.lifetimeShells, `${field}.lifetimeShells`) };
}

function mahjongRecord(world, convert) {
  if (!Object.hasOwn(world, 'mahjong') || world.mahjong === undefined) return undefined;
  const source = object(world.mahjong, 'mahjong');
  const debt = convert(source.debt, 'mahjong.debt', 0n);
  const hasActive = Object.hasOwn(source, 'activeMatch') && source.activeMatch !== undefined;
  let activeMatch;
  if (hasActive) {
    const am = object(source.activeMatch, 'mahjong.activeMatch');
    const buyIn = convert(am.buyIn, 'mahjong.activeMatch.buyIn', 1n);
    const snapshot = validateMahjongSnapshot(am.snapshot);
    valid(BigInt(buyIn) === mahjongBuyIn(snapshot.mode), 'mahjong.activeMatch.buyIn');
    activeMatch = { buyIn, snapshot };
  }
  if (BigInt(debt) === 0n && !activeMatch) return undefined;
  return {
    debt,
    ...(activeMatch && { activeMatch }),
  };
}

function boardGameRecord(world) {
  if (!Object.hasOwn(world, 'boardGame') || world.boardGame === undefined) return undefined;
  const source = object(world.boardGame, 'boardGame');
  const hasActive = Object.hasOwn(source, 'activeMatch') && source.activeMatch !== undefined;
  if (!hasActive) return undefined;
  const am = object(source.activeMatch, 'boardGame.activeMatch');
  valid(['ludo', 'sugoroku', 'reversi', 'oldMaid'].includes(am.gameId), 'boardGame.activeMatch.gameId');
  const snapshot = validateBoardGameSnapshot(am.snapshot);
  valid(am.gameId === snapshot.gameId, 'boardGame.activeMatch.gameId');
  return {
    activeMatch: { gameId: am.gameId, snapshot },
  };
}

function decorationOwnershipRecord(world, decorations, convert, addedDecorations = []) {
  // Legacy ownership starts with the migrated map, including decorations hidden under lines.
  // Subsequent saves already include placed copies in the total.
  const placed = countDecorations(decorations);
  if (convert === decimal && !Object.hasOwn(world, 'decorationOwned')) return placed;
  const added = countDecorations(addedDecorations);
  const source = object(world.decorationOwned, 'decorationOwned');
  const owned = Object.fromEntries(Object.entries(source).map(([kind, quantity]) => {
    const field = `decorationOwned.${kind}`;
    valid(decorationKinds.includes(kind) && decorationUnlocked(kind, world.unlocked), field);
    const placedBefore = (placed[kind] ?? 0n) - (added[kind] ?? 0n);
    return [kind, convert(quantity, field, placedBefore > 0n ? placedBefore : 1n)];
  }));
  for (const [kind, total] of Object.entries(placed)) {
    if (total > (added[kind] ?? 0n)) valid(Object.hasOwn(owned, kind), `decorationOwned.${kind}`);
  }
  for (const [kind, count] of Object.entries(added)) {
    owned[kind] = (owned[kind] ?? 0n) + count;
  }
  return owned;
}

function houseSurfaceUnlockedRecord(world, field, catalogById) {
  if (!Object.hasOwn(world, field)) return [];
  const list = world[field];
  valid(Array.isArray(list), field);
  const seen = new Set();
  return list.map((id, index) => {
    valid(typeof id === 'string' && Object.hasOwn(catalogById, id) && !seen.has(id), `${field}.${index}`);
    seen.add(id);
    return id;
  });
}

function houseInteriorRecords(world, decorations, furnitureSequence) {
  const placedHouses = new Map<string, HouseKind>();
  for (const item of decorations) {
    if (isHouseKind(item.kind)) placedHouses.set(String(item.instanceId), item.kind);
  }
  const source = Object.hasOwn(world, 'houseInteriors') ? object(world.houseInteriors, 'houseInteriors') : {};
  for (const key of Object.keys(source)) {
    valid(placedHouses.has(key), `houseInteriors.${key}`);
  }
  const seenUids = new Set<number>();
  const interiors: Record<string, HouseInterior> = {};
  for (const [key, kind] of placedHouses) {
    if (!Object.hasOwn(source, key)) {
      interiors[key] = defaultHouseInterior(kind);
      continue;
    }
    const entry = object(source[key], `houseInteriors.${key}`);
    const layout = houseLayouts[kind];
    const rawRooms = object(entry.rooms, `houseInteriors.${key}.rooms`);
    valid(Object.keys(rawRooms).length === layout.rooms.length, `houseInteriors.${key}.rooms`);
    const rooms: Record<string, { floor: string, wall: string }> = {};
    for (const room of layout.rooms) {
      valid(Object.hasOwn(rawRooms, room.id), `houseInteriors.${key}.rooms.${room.id}`);
      const style = object(rawRooms[room.id], `houseInteriors.${key}.rooms.${room.id}`);
      valid(typeof style.floor === 'string' && Object.hasOwn(floorById, style.floor),
        `houseInteriors.${key}.rooms.${room.id}.floor`);
      valid(typeof style.wall === 'string' && Object.hasOwn(wallById, style.wall),
        `houseInteriors.${key}.rooms.${room.id}.wall`);
      rooms[room.id] = { floor: style.floor, wall: style.wall };
    }
    const doorKeys = layoutDoorKeys(layout);
    const doors: Record<string, string> = {};
    if (Object.hasOwn(entry, 'doors') && entry.doors !== undefined) {
      const rawDoors = object(entry.doors, `houseInteriors.${key}.doors`);
      for (const doorKey of doorKeys) {
        if (!Object.hasOwn(rawDoors, doorKey)) {
          doors[doorKey] = defaultDoorId;
          continue;
        }
        const style = rawDoors[doorKey];
        valid(typeof style === 'string' && Object.hasOwn(doorById, style),
          `houseInteriors.${key}.doors.${doorKey}`);
        doors[doorKey] = style;
      }
    } else {
      for (const doorKey of doorKeys) {
        doors[doorKey] = defaultDoorId;
      }
    }
    let normalizedName: string | undefined;
    if (Object.hasOwn(entry, 'name') && entry.name !== undefined) {
      valid(typeof entry.name === 'string', `houseInteriors.${key}.name`);
      const checked = normalizeHouseName(entry.name);
      valid(checked !== null && checked === entry.name, `houseInteriors.${key}.name`);
      normalizedName = checked;
    }
    let normalizedRoofColor: HouseRoofColorId | undefined;
    if (Object.hasOwn(entry, 'roofColor') && entry.roofColor !== undefined) {
      valid(
        typeof entry.roofColor === 'string' &&
        isHouseRoofColorId(entry.roofColor) &&
        entry.roofColor !== defaultHouseRoofColor[kind],
        `houseInteriors.${key}.roofColor`,
      );
      normalizedRoofColor = entry.roofColor;
    }
    valid(Array.isArray(entry.furniture), `houseInteriors.${key}.furniture`);
    const interior: HouseInterior = {
      ...(normalizedName !== undefined && { name: normalizedName }),
      ...(normalizedRoofColor !== undefined && { roofColor: normalizedRoofColor }),
      rooms,
      doors,
      furniture: [],
    };
    for (let i = 0; i < entry.furniture.length; i++) {
      const field = `houseInteriors.${key}.furniture.${i}`;
      const raw = object(entry.furniture[i], field);
      const { uid, id, x, z, turn } = raw;
      valid(integer(uid, `${field}.uid`) > 0 && uid <= furnitureSequence && !seenUids.has(uid), `${field}.uid`);
      seenUids.add(uid);
      valid(typeof id === 'string' && Object.hasOwn(furnitureById, id), `${field}.id`);
      valid(Number.isInteger(x) && Number.isInteger(z) && Number.isInteger(turn) && turn >= 0 && turn <= 3, field);
      const def = furnitureById[id];
      valid(canPlaceFurniture(layout, interior, def, x, z, turn), field);
      const hasLightColor = Object.hasOwn(raw, 'lightColor') && raw.lightColor !== undefined;
      const hasLightBrightness = Object.hasOwn(raw, 'lightBrightness') && raw.lightBrightness !== undefined;
      if (hasLightColor) {
        valid(
          Boolean(def.light) && typeof raw.lightColor === 'number' &&
          Number.isInteger(raw.lightColor) && raw.lightColor >= 0 && raw.lightColor <= 0xffffff,
          `${field}.lightColor`,
        );
      }
      if (hasLightBrightness) {
        valid(
          Boolean(def.light) && typeof raw.lightBrightness === 'number' &&
          Number.isInteger(raw.lightBrightness) && raw.lightBrightness >= 0 && raw.lightBrightness <= 200,
          `${field}.lightBrightness`,
        );
      }
      const normalizedLight = hasLightColor || hasLightBrightness
        ? normalizeFurnitureLight(id, {
          ...(hasLightColor && { lightColor: raw.lightColor }),
          ...(hasLightBrightness && { lightBrightness: raw.lightBrightness }),
        })
        : {};
      valid(normalizedLight !== null, field);
      interior.furniture.push({ uid, id, x, z, turn, ...normalizedLight });
    }
    interiors[key] = interior;
  }
  return interiors;
}

function furnitureOwnershipRecord(world, houseInteriors, convert) {
  const placed = countPlacedFurniture(houseInteriors);
  if (!Object.hasOwn(world, 'furnitureOwned')) {
    valid(Object.keys(placed).length === 0, 'furnitureOwned');
    return {};
  }
  const source = object(world.furnitureOwned, 'furnitureOwned');
  const owned = Object.fromEntries(Object.entries(source).map(([id, quantity]) => {
    const field = `furnitureOwned.${id}`;
    valid(Object.hasOwn(furnitureById, id), field);
    return [id, convert(quantity, field, placed[id] ?? 0n)];
  }));
  for (const id of Object.keys(placed)) valid(Object.hasOwn(owned, id), `furnitureOwned.${id}`);
  return owned;
}

function facilityRecords(world) {
  const facilities = object(world.facilities, 'facilities');
  const mines = Object.hasOwn(facilities, 'M') ? facilities.M : [];
  valid(Array.isArray(mines), 'facilities.M');
  return { ...facilities, M: mines.map((slot, index) => {
    object(slot, `facilities.M.${index}`);
    const recorded = Object.hasOwn(slot, 'mining');
    // Old active mines resume the current saved batch's phase, never the import time.
    const source = recorded ? slot.mining : slot.batch && slot.recipe === slot.batch.id
      ? { id: slot.batch.id, startedAt: slot.batch.start, durationMs: slot.batch.end - slot.batch.start } : undefined;
    if (source === undefined) return { ...slot };
    const mining = object(source, `facilities.M.${index}.mining`);
    return { ...slot, mining: { id: mining.id, startedAt: mining.startedAt, durationMs: mining.durationMs } };
  }) };
}

const orderIdPattern = /^[1-9]\d*$/;

// Smart plan marks (docs/tasks/2026-12-19-smart-production-plan.md §10.1): only `auto: true` on a line
// with a recipe and without order plan bindings is kept; any other `auto` field is dropped without
// failing the record. Runs before linePlanRecords, so a line saved with bindings loses its mark even
// when the bound orders are gone.
function lineAutoRecords(lists, kinds) {
  const records = { ...lists };
  for (const kind of kinds) {
    if (!Array.isArray(lists[kind])) continue;
    records[kind] = lists[kind].map((slot) => {
      if (slot === null || typeof slot !== 'object' || !Object.hasOwn(slot, 'auto')) return slot;
      const { auto, ...line } = slot;
      const plans = slot.plans;
      const keep = auto === true && typeof slot.recipe === 'string' && !(Array.isArray(plans) && plans.length > 0);
      return keep ? slot : line;
    });
  }
  return records;
}

// Locked order IDs each production line is planned for, ascending by value without repeats. A missing
// field is an empty set; IDs of orders no longer locked are dropped and an empty set is not written.
function linePlanRecords(lists, key, kinds, lockedOrderIds) {
  const records = { ...lists };
  for (const kind of kinds) {
    if (!Array.isArray(lists[kind])) continue;
    records[kind] = lists[kind].map((slot, index) => {
      if (slot === null || typeof slot !== 'object' || !Object.hasOwn(slot, 'plans')) return slot;
      const field = `${key}.${kind}.${index}.plans`;
      const { plans, ...line } = slot;
      valid(Array.isArray(plans) && plans.every((id, position) => typeof id === 'string' && orderIdPattern.test(id) &&
        (position === 0 || BigInt(plans[position - 1]) < BigInt(id))), field);
      valid(slot.recipe !== null || plans.length === 0, field);
      const kept = plans.filter((id) => lockedOrderIds.has(id));
      return kept.length > 0 ? { ...line, plans: kept } : line;
    });
  }
  return records;
}

// Receipts of tasks that no longer exist. They are dropped on load and import and never written
// back; rewards already paid for them stay as they are.
const retiredTaskIds = new Set(['itemCollection']);
// Capsule rewards those tasks once paid (itemCollection: 20,000).
const retiredTaskCapsuleRewardTotal = 20_000n;

function taskRewardIds(world) {
  const ids = world.taskRewards;
  valid(
    Array.isArray(ids) && new Set(ids).size === ids.length &&
      ids.every((id) => typeof id === 'string' &&
        (retiredTaskIds.has(id) || Object.hasOwn(taskCoinRewards, id))),
    'taskRewards',
  );
  return ids.filter((id) => !retiredTaskIds.has(id));
}

const achievements = new Set(achievementIds);
const dailyTargets = new Map(dailyTaskPool.map(({ id, target }) => [id, target]));

const achievementStatKeySet = new Set<string>(achievementStatKeys);
// Keys added after achievementStats shipped; older records omit them and start at zero.
const optionalAchievementStatKeys = new Set<string>(['shopRestocks', 'shopItemsSold']);

function achievementStatRecord(world, convert) {
  const field = 'achievementStats';
  const stats = Object.hasOwn(world, field) ? object(world[field], field) : null;
  if (stats) {
    for (const key of Object.keys(stats)) {
      valid(achievementStatKeySet.has(key), `${field}.${key}`);
    }
  }
  return Object.fromEntries(achievementStatKeys.map((key) => {
    const present = stats !== null && Object.hasOwn(stats, key);
    if (stats && !present) valid(optionalAchievementStatKeys.has(key), `${field}.${key}`);
    return [key, convert(present ? stats[key] : '0', `${field}.${key}`)];
  }));
}

function achievementTimeRecord(world, taskRewards) {
  const field = 'achievementTimes';
  // Older achievement receipts have no timestamp. Keep those entries absent.
  if (!Object.hasOwn(world, field)) return {};
  const receipts = new Set(taskRewards);
  return Object.fromEntries(Object.entries(object(world[field], field)).map(([id, time]) => {
    valid(achievements.has(id) && receipts.has(id), `${field}.${id}`);
    return [id, integer(time, `${field}.${id}`)];
  }));
}

function dailyTaskRecord(world) {
  const field = 'dailyTasks';
  if (!Object.hasOwn(world, field)) return { day: null, tasks: [], bonusRewarded: false };
  const { day, tasks, bonusRewarded } = object(world[field], field);
  valid(day === null || typeof day === 'string' && validCalendarDay(day), `${field}.day`);
  valid(Array.isArray(tasks) && tasks.length === (day === null ? 0 : 3), `${field}.tasks`);
  const ids = new Set();
  const records = Array.from(tasks, (task, index) => {
    const key = `${field}.tasks.${index}`;
    const { id, progress, rewarded } = object(task, key);
    valid(dailyTargets.has(id) && !ids.has(id), `${key}.id`);
    ids.add(id);
    const target = dailyTargets.get(id);
    valid(integer(progress, `${key}.progress`) <= target, `${key}.progress`);
    // Completed tasks may still await settlement on the next commit or day change.
    valid(typeof rewarded === 'boolean' && (!rewarded || progress === target), `${key}.rewarded`);
    return { id, progress, rewarded };
  });
  valid(typeof bonusRewarded === 'boolean' && (!bonusRewarded || records.length === 3 &&
    records.every((task) => task.rewarded)), `${field}.bonusRewarded`);
  return { day, tasks: records, bonusRewarded };
}

function validateRecipe(id, kind, field) {
  valid(typeof id === 'string' && Object.hasOwn(catalog.items, id) && catalog.items[id].kind.startsWith(kind), field);
}

function validatePlanting(world, slot, field) {
  if (slot.recipe === null) {
    valid(!Object.hasOwn(slot, 'planting'), `${field}.planting`);
    return;
  }
  const planting = object(slot.planting, `${field}.planting`);
  valid(planting.id === slot.recipe, `${field}.planting.id`);
  valid(timePoint(planting.start, `${field}.planting.start`) <= world.clockMs, `${field}.planting.start`);
  valid(integer(planting.duration, `${field}.planting.duration`) > 0, `${field}.planting.duration`);
  valid(Number.isSafeInteger(planting.start + planting.duration), `${field}.planting.duration`);
}

function validateFacilityLists(world, key, kinds) {
  const lists = object(world[key], key);
  let count = 0;
  for (const kind of kinds) {
    const slots = lists[kind];
    const { initial, limit } = lineBounds(world, kind);
    valid(Array.isArray(slots) && slots.length >= initial && slots.length <= limit, `${key}.${kind}`);
    count += slots.length;
    for (const [index, slot] of slots.entries()) {
      const field = `${key}.${kind}.${index}`;
      object(slot, field);
      if (slot.recipe !== null) validateRecipe(slot.recipe, kind, `${field}.recipe`);
      const level = decimal(slot.level, `${field}.level`, 1n);
      if (key === 'facilities' && kind === 'C') validatePlanting(world, slot, field);
      if (key === 'facilities' && kind === 'M') {
        if (slot.recipe === null) valid(!Object.hasOwn(slot, 'mining'), `${field}.mining`);
        else if (Object.hasOwn(slot, 'mining')) {
          const mining = object(slot.mining, `${field}.mining`);
          valid(mining.id === slot.recipe, `${field}.mining.id`);
          valid(timePoint(mining.startedAt, `${field}.mining.startedAt`) <= world.clockMs, `${field}.mining.startedAt`);
          valid(integer(mining.durationMs, `${field}.mining.durationMs`) > 0, `${field}.mining.durationMs`);
          valid(Number.isSafeInteger(mining.startedAt + mining.durationMs), `${field}.mining.durationMs`);
        }
      }
      if (key === 'stations') {
        valid(typeof slot.priority === 'boolean', `${field}.priority`);
        integer(slot.order, `${field}.order`);
      }
      if (slot.batch === null) continue;
      const batch = object(slot.batch, `${field}.batch`);
      validateRecipe(batch.id, kind, `${field}.batch.id`);
      const amount = decimal(batch.amount, `${field}.batch.amount`, 1n);
      if (key === 'facilities') {
        decimal(batch.yieldBase, `${field}.batch.yieldBase`, 1n);
        const basis = integer(batch.facilityYieldBasis, `${field}.batch.facilityYieldBasis`);
        valid(basis >= 10000 && basis <= maxFacilityYieldBasis && basis % 200 === 0, `${field}.batch.facilityYieldBasis`);
        valid(amount === facilitySnapshotOutput(batch, level), `${field}.batch.amount`);
      }
      const start = timePoint(batch.start, `${field}.batch.start`);
      const end = integer(batch.end, `${field}.batch.end`);
      valid(start <= world.clockMs && world.clockMs < end && Number.isSafeInteger(end - start), `${field}.batch`);
    }
  }
  return count;
}

function validateWorld(world) {
  valid(world.schemaVersion === worldSchemaVersion, 'schemaVersion');
  valid(world.prestigeLedgerVersion === prestigeLedgerVersion, 'prestigeLedgerVersion');
  integer(world.wallAnchorMs, 'wallAnchorMs');
  integer(world.clockMs, 'clockMs');
  integer(world.revision, 'revision');
  integer(world.completedRuns, 'completedRuns');
  valid(Array.isArray(world.unlocked), 'unlocked');
  const unlocked = new Set(world.unlocked);
  valid(unlocked.size === world.unlocked.length && world.unlocked.every((id) => typeof id === 'string' &&
    Object.hasOwn(catalog.items, id)) && catalog.initial.every((id) => unlocked.has(id)), 'unlocked');
  quantityMap(world.quality, 'quality', (value, field) => decimal(value, field, 1n));
  if (world.market) valid(world.market.used <= (world.tech.marketManipulation ?? 0), 'market.used');
  const settings = object(world.settings, 'settings');
  if (Object.hasOwn(settings, 'pickerIconsOnly')) {
    valid(typeof settings.pickerIconsOnly === 'boolean', 'settings.pickerIconsOnly');
  }
  if (Object.hasOwn(settings, 'giftAllEven')) valid(typeof settings.giftAllEven === 'boolean', 'settings.giftAllEven');
  if (Object.hasOwn(settings, 'batchUpgradeEven')) {
    valid(typeof settings.batchUpgradeEven === 'boolean', 'settings.batchUpgradeEven');
  }
  if (Object.hasOwn(settings, 'giftAllMode')) {
    valid(settings.giftAllMode === 'cap' || settings.giftAllMode === 'all', 'settings.giftAllMode');
  }
  if (Object.hasOwn(settings, 'cardZoom')) validateCardZoom(settings.cardZoom);
  for (const key of ['music', 'sound']) {
    valid(Number.isFinite(settings[key]) && settings[key] >= 0, `settings.${key}`);
  }
  const lines = validateFacilityLists(world, 'facilities', facilityKinds) +
    validateFacilityLists(world, 'stations', stationKinds);
  const ghosts = world.lineGhosts?.length ?? 0;
  valid(ghosts === 0 || world.completedRuns > 0, 'lineGhosts');
  // layoutOf fills unspecified legacy positions around the ghosts. Every non-pending line needs a plot.
  const placedLines = lines - (world.pendingLines?.length ?? 0);
  valid(placedLines + ghosts <= plots.length, 'lineGhosts');
  return placedLines;
}

function encodeWorld(world, use?: EncodingUse) {
  validateWorld(world);
  return amounts(world, decimalText, signedDecimalText, use);
}

function readRecord(record, slot) {
  if (record && typeof record === 'object' && !Array.isArray(record) &&
    record.schemaVersion !== worldSchemaVersion) {
    throw new WorldSaveError('unsupported-version');
  }
  try {
    object(record, slot);
    const world = amounts(record, decimal, signedDecimal);
    const placedLines = validateWorld(world);
    // Ownership must first include every original placement. Only legacy
    // layouts missing coordinates need to resolve the implicit line positions.
    if (world.decorations.length && placedLines) {
      const layout = world.bricks.length === placedLines ? world.bricks : layoutOf(world);
      returnCoveredDecorations(world, layout);
    }
    return world;
  } catch (error) {
    const failure = new WorldSaveError(`corrupt-${slot}`, error);
    failure.revision = recordRevision(record);
    throw failure;
  }
}

function quantityChanges(before, after) {
  const ids = new Set([...Object.keys(before), ...Object.keys(after)]);
  return Object.fromEntries([...ids].map((id): any[] => [id, (after[id] ?? 0n) - (before[id] ?? 0n)])
    .filter(([, change]) => change !== 0n));
}

function addChanges(previous, changes) {
  const totals = { ...previous };
  for (const [id, amount] of Object.entries(changes)) {
    const next = (totals[id] ?? 0n) + amount;
    if (next === 0n) delete totals[id];
    else totals[id] = next;
  }
  return totals;
}

function totalShopStock(world) {
  const totals: Record<string, bigint> = {};
  for (const shop of Object.values(world.commerce?.shops ?? {}) as any[]) {
    for (const [id, amount] of Object.entries(shop?.stock ?? {}) as [string, bigint][]) {
      totals[id] = (totals[id] ?? 0n) + amount;
    }
  }
  return totals;
}

export function settleOfflineWorld(before, draft, now) {
  const elapsedMs = updateWorldWallTime(draft, now);
  if (elapsedMs < 15000) return;
  const produced = quantityChanges(before.stats.produced, draft.stats.produced);
  const inventoryDelta = quantityChanges(before.inventory, draft.inventory);
  const beforeShopStock = totalShopStock(before);
  const afterShopStock = totalShopStock(draft);
  const shopSold: Record<string, bigint> = {};
  for (const [id, beforeAmount] of Object.entries(beforeShopStock)) {
    const sold = beforeAmount - (afterShopStock[id] ?? 0n);
    if (sold > 0n) shopSold[id] = sold;
  }
  const rawShopRevenue = (draft.stats.shopRevenue ?? 0n) - (before.stats.shopRevenue ?? 0n);
  const shopRevenue = rawShopRevenue > 0n ? rawShopRevenue : 0n;
  const entertainmentShells = (draft.entertainmentBusiness?.lifetimeShells ?? 0n) -
    (before.entertainmentBusiness?.lifetimeShells ?? 0n);
  if (!Object.keys(produced).length && !Object.keys(inventoryDelta).length &&
      !Object.keys(shopSold).length && shopRevenue <= 0n && entertainmentShells <= 0n) return;
  const pending = before.pendingOffline;
  const mergedShopSold = addChanges(pending?.shopSold, shopSold);
  const mergedShopRevenue = (pending?.shopRevenue ?? 0n) + shopRevenue;
  const mergedEntertainmentShells = (pending?.entertainmentShells ?? 0n) + entertainmentShells;
  draft.pendingOffline = {
    id: draft.revision + 1,
    elapsedMs: Math.min(Number.MAX_SAFE_INTEGER, (pending?.elapsedMs ?? 0) + elapsedMs),
    produced: addChanges(pending?.produced, produced),
    inventoryDelta: addChanges(pending?.inventoryDelta, inventoryDelta),
    ...(Object.keys(mergedShopSold).length > 0 && { shopSold: mergedShopSold }),
    ...(mergedShopRevenue > 0n && { shopRevenue: mergedShopRevenue }),
    ...(mergedEntertainmentShells > 0n && { entertainmentShells: mergedEntertainmentShells }),
  };
}

export function acknowledgeOffline(world, id) {
  if (world.pendingOffline?.id !== id) return false;
  delete world.pendingOffline;
  return true;
}
