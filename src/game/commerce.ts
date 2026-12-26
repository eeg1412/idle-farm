import catalog from '../content/game-data.json' with { type: 'json' };
import { unitPrice } from './advancement.ts';
import { recordAchievementStat } from './daily-task-pool.ts';
import { managerPassiveLevel } from './manager-affinity.ts';
import { marketRate } from './market.ts';
import { activeMerchantHoldQuantity } from './orders.ts';
import {
  isShopKind,
  itemsForShop,
  itemSoldInShop,
  shopBaseSalesPerMinute,
  shopKinds,
  shopMarketingUpgradeBaseCost,
  shopMaxMarketingLevel,
  shopMaxStorageLevel,
  shopStockTier,
  shopStorageCapacity,
  shopStorageUpgradeBaseCost,
  type ShopKind,
  type ShopStockTier,
} from './shop-catalog.ts';

export type ShopRestockStrategy = 'highestPrice' | 'risingFirst' | 'mostStock';
export const shopRestockStrategies = ['highestPrice', 'risingFirst', 'mostStock'] as const;

export type ShopState = {
  storageLevel: number;
  marketingLevel: number;
  stock: Record<string, bigint>;
  restockStrategy: ShopRestockStrategy;
  salesFractionBp: number;
};

export type CommerceState = {
  clockRemainderMs: number;
  shops: Record<ShopKind, ShopState>;
};

export type CommerceTrafficBonus = {
  parking: number;
  tavern: number;
  tent: number;
  bonusBp: number;
  multiplierBp: number;
};

export type ShopMarkupBreakdown = {
  baseBp: number;
  techBp: number;
  managerBp: number;
  totalExtraBp: number;
};

export type ShopStorageUpgradeOffer = {
  level: number;
  maxLevel: number;
  atMax: boolean;
  nextLevel: number;
  currentCapacity: bigint;
  nextCapacity: bigint;
  baseCost: bigint;
  discountBp: number;
  cost: bigint;
  affordable: boolean;
};

export type ShopMarketingUpgradeOffer = {
  level: number;
  maxLevel: number;
  atMax: boolean;
  nextLevel: number;
  currentBaseRate: bigint;
  nextBaseRate: bigint;
  baseCost: bigint;
  discountBp: number;
  cost: bigint;
  affordable: boolean;
};

export type ShopRestockItem = {
  id: string;
  count: bigint;
};

export type ShopRestockResult = {
  added: bigint;
  items: ShopRestockItem[];
};

export type RestockAllShopsResult = {
  added: bigint;
  shopsRestocked: number;
  shops: Partial<Record<ShopKind, ShopRestockResult>>;
};

export type CommerceSettlementResult = {
  sold: bigint;
  revenue: bigint;
};

const shopRestockStrategySet: ReadonlySet<string> = new Set(shopRestockStrategies);
const maxDiscountTechLevel = 50;
const minuteMs = 60_000;

type CatalogItemEntry = {
  readonly output?: string | number | bigint;
  readonly batch?: string | number | bigint;
  readonly inputs?: Readonly<Record<string, string | number | bigint>>;
};
const catalogItems = catalog.items as Readonly<Record<string, CatalogItemEntry>>;

const ceilDiv = (value: bigint, divisor: bigint): bigint => (value + divisor - 1n) / divisor;
const compareIds = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const compareBigIntDesc = (a: bigint, b: bigint): number => (a > b ? -1 : a < b ? 1 : 0);

// Local copy of stationMultiplier W(L) = 1 + j + floor(j^2/64) to avoid circular imports with world.ts.
function stationMultiplierLocal(level: unknown): bigint {
  let lvl = 1n;
  if (typeof level === 'bigint') lvl = level;
  else if (typeof level === 'number' && Number.isFinite(level)) lvl = BigInt(Math.floor(level));
  else if (typeof level === 'string' && /^(0|[1-9]\d*)$/.test(level)) lvl = BigInt(level);
  if (lvl <= 1n) return 1n;
  const j = lvl - 1n;
  return 1n + j + (j * j) / 64n;
}

function catalogBatchOutput(item: CatalogItemEntry | undefined): bigint {
  const raw = item?.output ?? item?.batch ?? 1;
  const parsed = typeof raw === 'bigint' ? raw : BigInt(raw);
  return parsed > 0n ? parsed : 1n;
}

function orderShortfall(world, id: string, need: bigint): bigint {
  if (need <= 0n) return 0n;
  const owned: bigint = world?.inventory?.[id] ?? 0n;
  const hold = activeMerchantHoldQuantity(world, id);
  const free = owned > hold ? owned - hold : 0n;
  return need > free ? need - free : 0n;
}

function assignedStationNextBatchInputNeed(world, itemId: string): bigint {
  const stations = world?.stations;
  if (!stations || typeof stations !== 'object') return 0n;
  let total = 0n;
  for (const kind of ['I', 'P'] as const) {
    const list = stations[kind];
    if (!Array.isArray(list)) continue;
    for (const station of list) {
      const recipe = station?.recipe;
      if (typeof recipe !== 'string' || !recipe) continue;
      const inputs = catalogItems[recipe]?.inputs;
      if (!inputs || !Object.hasOwn(inputs, itemId)) continue;
      const amount = BigInt(inputs[itemId]);
      if (amount <= 0n) continue;
      total += amount * stationMultiplierLocal(station.level);
    }
  }
  return total;
}

function lockedOrderUpstreamNeed(world, itemId: string): bigint {
  const active = world?.orders?.active;
  if (!Array.isArray(active) || active.length === 0) return 0n;

  const directNeeds = new Map<string, bigint>();
  for (const order of active) {
    if (order?.status !== 'locked' || typeof order.item !== 'string') continue;
    const count = typeof order.count === 'bigint' ? order.count : BigInt(order.count ?? 0);
    if (count > 0n) directNeeds.set(order.item, (directNeeds.get(order.item) ?? 0n) + count);
  }
  if (directNeeds.size === 0) return 0n;

  const tier2Need = new Map<string, bigint>();
  for (const [id, directNeed] of directNeeds) {
    const shortfall = orderShortfall(world, id, directNeed);
    if (shortfall <= 0n) continue;
    const item = catalogItems[id];
    const inputs = item?.inputs;
    if (!inputs) continue;
    const entries = Object.entries(inputs);
    if (entries.length === 0) continue;
    const batches = ceilDiv(shortfall, catalogBatchOutput(item));
    for (const [inputId, amt] of entries) {
      const need = batches * BigInt(amt);
      if (need > 0n) tier2Need.set(inputId, (tier2Need.get(inputId) ?? 0n) + need);
    }
  }
  if (tier2Need.size === 0) return 0n;

  const tier1Need = new Map<string, bigint>();
  for (const [id, need] of tier2Need) {
    const item = catalogItems[id];
    const inputs = item?.inputs;
    if (!inputs) continue;
    const entries = Object.entries(inputs);
    if (entries.length === 0) continue;
    const shortfall = orderShortfall(world, id, need);
    if (shortfall <= 0n) continue;
    const batches = ceilDiv(shortfall, catalogBatchOutput(item));
    for (const [inputId, amt] of entries) {
      const rawNeed = batches * BigInt(amt);
      if (rawNeed > 0n) tier1Need.set(inputId, (tier1Need.get(inputId) ?? 0n) + rawNeed);
    }
  }

  return (tier2Need.get(itemId) ?? 0n) + (tier1Need.get(itemId) ?? 0n);
}

function clampDiscountTechLevel(level: unknown): number {
  if (typeof level !== 'number' || !Number.isFinite(level) || level <= 0) return 0;
  const floored = Math.floor(level);
  return floored > maxDiscountTechLevel ? maxDiscountTechLevel : floored;
}

function discountedShellCost(baseCost: bigint, techLevel: number): bigint {
  if (baseCost <= 0n) return 0n;
  const discounted = ceilDiv(baseCost * BigInt(10_000 - 100 * techLevel), 10_000n);
  return discounted > 1n ? discounted : 1n;
}

function ensureShopState(world, shopKind: ShopKind): ShopState {
  if (!world.commerce) world.commerce = newCommerce();
  if (!world.commerce.shops) {
    const shops = {} as Record<ShopKind, ShopState>;
    for (const kind of shopKinds) shops[kind] = newShopState();
    world.commerce.shops = shops;
  }
  if (!world.commerce.shops[shopKind]) world.commerce.shops[shopKind] = newShopState();
  return world.commerce.shops[shopKind];
}

export function isShopRestockStrategy(value: unknown): value is ShopRestockStrategy {
  return typeof value === 'string' && shopRestockStrategySet.has(value);
}

export function newShopState(): ShopState {
  return {
    storageLevel: 0,
    marketingLevel: 0,
    stock: {},
    restockStrategy: 'highestPrice',
    salesFractionBp: 0,
  };
}

export function newCommerce(): CommerceState {
  const shops = {} as Record<ShopKind, ShopState>;
  for (const kind of shopKinds) shops[kind] = newShopState();
  return {
    clockRemainderMs: 0,
    shops,
  };
}

export function resetCommerceRun(world): void {
  if (!world.commerce) {
    world.commerce = newCommerce();
    return;
  }
  const shops = {} as Record<ShopKind, ShopState>;
  for (const kind of shopKinds) {
    const existing = world.commerce.shops?.[kind];
    shops[kind] = {
      storageLevel: existing?.storageLevel ?? 0,
      marketingLevel: existing?.marketingLevel ?? 0,
      stock: {},
      restockStrategy: isShopRestockStrategy(existing?.restockStrategy) ? existing.restockStrategy : 'highestPrice',
      salesFractionBp: 0,
    };
  }
  world.commerce = {
    clockRemainderMs: 0,
    shops,
  };
}

export function returnShopStockToInventory(world, shopKind: ShopKind): bigint {
  if (!isShopKind(shopKind)) return 0n;
  const shop = world?.commerce?.shops?.[shopKind];
  if (!shop) return 0n;
  let returned = 0n;
  const inventory = (world.inventory ??= {});
  for (const [itemId, qty] of Object.entries(shop.stock ?? {})) {
    if (typeof qty !== 'bigint' || qty <= 0n) continue;
    inventory[itemId] = (inventory[itemId] ?? 0n) + qty;
    returned += qty;
  }
  shop.stock = {};
  shop.salesFractionBp = 0;
  return returned;
}

export function commerceTrafficBonus(world): CommerceTrafficBonus {
  let parking = 0;
  let tavern = 0;
  let tent = 0;
  for (const item of world?.decorations ?? []) {
    if (item?.kind === 'parking') parking += 1;
    else if (item?.kind === 'tavern') tavern += 1;
    else if (item?.kind === 'tent') tent += 1;
  }
  const bonusBp = parking * 500 + tavern * 500 + tent * 100;
  return {
    parking,
    tavern,
    tent,
    bonusBp,
    multiplierBp: 10_000 + bonusBp,
  };
}

export function shopMarkupBreakdown(world): ShopMarkupBreakdown {
  const baseBp = 5_000;
  const techBp = 100 * (world?.tech?.commerceMarkup ?? 0);
  const managerBp = 500 * managerPassiveLevel(world, 'commerce');
  return {
    baseBp,
    techBp,
    managerBp,
    totalExtraBp: baseBp + techBp + managerBp,
  };
}

export function shopUnitPrice(world, itemId: string): bigint {
  const base = unitPrice(world, itemId);
  if (base <= 0n) return 0n;
  const marketBp = 10_000 + marketRate(world, itemId) * 100;
  const totalBp = marketBp + shopMarkupBreakdown(world).totalExtraBp;
  const rounded = (base * BigInt(totalBp) + 5_000n) / 10_000n;
  return rounded > 0n ? rounded : 1n;
}

export function shopTotalStock(world, shopKind: ShopKind): bigint {
  if (!isShopKind(shopKind)) return 0n;
  const stock = world?.commerce?.shops?.[shopKind]?.stock;
  if (!stock) return 0n;
  let total = 0n;
  for (const qty of Object.values(stock)) {
    if (typeof qty === 'bigint' && qty > 0n) total += qty;
  }
  return total;
}

export function shopStockVisualTier(world, shopKind: ShopKind): ShopStockTier {
  if (!isShopKind(shopKind)) return 0;
  const level = world?.commerce?.shops?.[shopKind]?.storageLevel ?? 0;
  return shopStockTier(shopTotalStock(world, shopKind), shopStorageCapacity(level, shopKind));
}

export function isShopPlaced(world, shopKind: ShopKind): boolean {
  if (!isShopKind(shopKind)) return false;
  return Boolean(world?.decorations?.some((item) => item?.kind === shopKind));
}

export function shopEffectiveRateBp(world, shopKind: ShopKind): bigint {
  if (!isShopKind(shopKind)) return 0n;
  const marketingLevel = world?.commerce?.shops?.[shopKind]?.marketingLevel ?? 0;
  return shopBaseSalesPerMinute(marketingLevel, shopKind) * BigInt(commerceTrafficBonus(world).multiplierBp);
}

export function shopRemainingSellMs(world, shopKind: ShopKind): number | null {
  if (!isShopPlaced(world, shopKind)) return null;
  const total = shopTotalStock(world, shopKind);
  const rateBp = shopEffectiveRateBp(world, shopKind);
  if (total <= 0n || rateBp <= 0n) return null;
  const shop = world?.commerce?.shops?.[shopKind];
  const prevFraction = Number.isSafeInteger(shop?.salesFractionBp) && shop.salesFractionBp >= 0
    ? BigInt(shop.salesFractionBp)
    : 0n;
  const neededBp = total * 10_000n - prevFraction;
  const minutes = neededBp <= 0n ? 1n : ceilDiv(neededBp, rateBp);
  const rem = Number.isFinite(world?.commerce?.clockRemainderMs) && world.commerce.clockRemainderMs >= 0
    ? Math.min(minuteMs - 1, world.commerce.clockRemainderMs)
    : 0;
  if (minutes > 100_000_000n) return Number.MAX_SAFE_INTEGER;
  return Math.max(1000, Number(minutes) * minuteMs - rem);
}

// Shop upgrades consume decoration shells and only apply their own commerce discount technology
// (never the construction manager discount).
export function shopStorageUpgradeOffer(world, shopKind: ShopKind): ShopStorageUpgradeOffer | null {
  if (!isShopKind(shopKind)) return null;
  const level = world?.commerce?.shops?.[shopKind]?.storageLevel ?? 0;
  const atMax = level >= shopMaxStorageLevel;
  const nextLevel = atMax ? level : level + 1;
  const baseCost = atMax ? 0n : shopStorageUpgradeBaseCost(nextLevel);
  const techLevel = clampDiscountTechLevel(world?.tech?.commerceStorageDiscount ?? 0);
  const cost = atMax ? 0n : discountedShellCost(baseCost, techLevel);
  return {
    level,
    maxLevel: shopMaxStorageLevel,
    atMax,
    nextLevel,
    currentCapacity: shopStorageCapacity(level, shopKind),
    nextCapacity: shopStorageCapacity(nextLevel, shopKind),
    baseCost,
    discountBp: 100 * techLevel,
    cost,
    affordable: !atMax && (world?.decorationShells ?? 0n) >= cost,
  };
}

export function shopMarketingUpgradeOffer(world, shopKind: ShopKind): ShopMarketingUpgradeOffer | null {
  if (!isShopKind(shopKind)) return null;
  const level = world?.commerce?.shops?.[shopKind]?.marketingLevel ?? 0;
  const atMax = level >= shopMaxMarketingLevel;
  const nextLevel = atMax ? level : level + 1;
  const baseCost = atMax ? 0n : shopMarketingUpgradeBaseCost(nextLevel);
  const techLevel = clampDiscountTechLevel(world?.tech?.commerceMarketingDiscount ?? 0);
  const cost = atMax ? 0n : discountedShellCost(baseCost, techLevel);
  return {
    level,
    maxLevel: shopMaxMarketingLevel,
    atMax,
    nextLevel,
    currentBaseRate: shopBaseSalesPerMinute(level, shopKind),
    nextBaseRate: shopBaseSalesPerMinute(nextLevel, shopKind),
    baseCost,
    discountBp: 100 * techLevel,
    cost,
    affordable: !atMax && (world?.decorationShells ?? 0n) >= cost,
  };
}

export function upgradeShopStorage(world, shopKind: ShopKind, expectedCost?: bigint): boolean {
  const offer = shopStorageUpgradeOffer(world, shopKind);
  if (!offer || !offer.affordable) return false;
  if (expectedCost !== undefined && offer.cost !== expectedCost) return false;
  const shop = ensureShopState(world, shopKind);
  world.decorationShells = (world.decorationShells ?? 0n) - offer.cost;
  shop.storageLevel = offer.nextLevel;
  return true;
}

export function upgradeShopMarketing(world, shopKind: ShopKind, expectedCost?: bigint): boolean {
  const offer = shopMarketingUpgradeOffer(world, shopKind);
  if (!offer || !offer.affordable) return false;
  if (expectedCost !== undefined && offer.cost !== expectedCost) return false;
  const shop = ensureShopState(world, shopKind);
  world.decorationShells = (world.decorationShells ?? 0n) - offer.cost;
  shop.marketingLevel = offer.nextLevel;
  return true;
}

export function setShopRestockStrategy(world, shopKind: ShopKind, strategy: ShopRestockStrategy): boolean {
  if (!isShopKind(shopKind) || !isShopRestockStrategy(strategy)) return false;
  const shop = ensureShopState(world, shopKind);
  shop.restockStrategy = strategy;
  return true;
}

// Safe stock available for auto-restock: warehouse quantity minus processing reserves,
// active merchant hold, direct demand of accepted (locked) orders, and upstream material
// protection (the greater of assigned stations' next-batch input need and locked orders'
// upstream material shortfall).
export function availableToStockShop(world, itemId: string): bigint {
  if (typeof itemId !== 'string') return 0n;
  const owned: bigint = world?.inventory?.[itemId] ?? 0n;
  const reserved: bigint = world?.reserves?.[itemId] ?? 0n;
  const merchantHold = activeMerchantHoldQuantity(world, itemId);
  const producible = owned - reserved - merchantHold;
  if (producible <= 0n) return 0n;
  let lockedOrderNeed = 0n;
  for (const order of world?.orders?.active ?? []) {
    if (order?.status === 'locked' && order.item === itemId) {
      lockedOrderNeed += typeof order.count === 'bigint' ? order.count : BigInt(order.count ?? 0);
    }
  }
  const stationInputNeed = assignedStationNextBatchInputNeed(world, itemId);
  const upstreamOrderNeed = lockedOrderUpstreamNeed(world, itemId);
  const upstreamNeed = stationInputNeed > upstreamOrderNeed ? stationInputNeed : upstreamOrderNeed;
  const available = producible - lockedOrderNeed - upstreamNeed;
  return available > 0n ? available : 0n;
}

function depositItemToShop(world, shopKind: ShopKind, itemId: string, count: bigint): bigint {
  if (!isShopKind(shopKind) || !isShopPlaced(world, shopKind)) return 0n;
  if (typeof itemId !== 'string' || !itemSoldInShop(itemId, shopKind)) return 0n;
  if (typeof count !== 'bigint' || count <= 0n) return 0n;
  const owned: bigint = world?.inventory?.[itemId] ?? 0n;
  if (owned <= 0n) return 0n;
  const shop = ensureShopState(world, shopKind);
  const free = shopStorageCapacity(shop.storageLevel, shopKind) - shopTotalStock(world, shopKind);
  if (free <= 0n) return 0n;
  let amount = count;
  if (owned < amount) amount = owned;
  if (free < amount) amount = free;
  if (amount <= 0n) return 0n;
  world.inventory[itemId] = owned - amount;
  shop.stock[itemId] = (shop.stock[itemId] ?? 0n) + amount;
  return amount;
}

export function depositToShop(world, shopKind: ShopKind, itemId: string, count: bigint): bigint {
  const amount = depositItemToShop(world, shopKind, itemId, count);
  if (amount > 0n) recordAchievementStat(world, 'shopRestocks', 1n);
  return amount;
}

export function withdrawFromShop(world, shopKind: ShopKind, itemId: string, count: bigint): bigint {
  if (!isShopKind(shopKind) || typeof itemId !== 'string' || typeof count !== 'bigint' || count <= 0n) return 0n;
  const shop = world?.commerce?.shops?.[shopKind];
  if (!shop?.stock) return 0n;
  const stocked = shop.stock[itemId];
  if (typeof stocked !== 'bigint' || stocked <= 0n) return 0n;
  const amount = count < stocked ? count : stocked;
  const remaining = stocked - amount;
  if (remaining <= 0n) delete shop.stock[itemId];
  else shop.stock[itemId] = remaining;
  const inventory = (world.inventory ??= {});
  inventory[itemId] = (inventory[itemId] ?? 0n) + amount;
  return amount;
}

export function restockShop(world, shopKind: ShopKind, strategy?: ShopRestockStrategy): ShopRestockResult {
  if (!isShopKind(shopKind) || !isShopPlaced(world, shopKind)) return { added: 0n, items: [] };
  if (strategy !== undefined && !isShopRestockStrategy(strategy)) return { added: 0n, items: [] };
  const shop = ensureShopState(world, shopKind);
  let remaining = shopStorageCapacity(shop.storageLevel, shopKind) - shopTotalStock(world, shopKind);
  if (remaining <= 0n) return { added: 0n, items: [] };

  const activeStrategy: ShopRestockStrategy =
    strategy ?? (isShopRestockStrategy(shop.restockStrategy) ? shop.restockStrategy : 'highestPrice');

  const candidates: { id: string; available: bigint; price: bigint; rising: boolean }[] = [];
  for (const id of itemsForShop(shopKind)) {
    const available = availableToStockShop(world, id);
    if (available <= 0n) continue;
    candidates.push({
      id,
      available,
      price: shopUnitPrice(world, id),
      rising: marketRate(world, id) > 0,
    });
  }
  if (candidates.length === 0) return { added: 0n, items: [] };

  if (activeStrategy === 'risingFirst') {
    candidates.sort((a, b) =>
      (a.rising === b.rising ? 0 : a.rising ? -1 : 1) ||
      compareBigIntDesc(a.price, b.price) ||
      compareIds(a.id, b.id),
    );
  } else if (activeStrategy === 'mostStock') {
    candidates.sort((a, b) =>
      compareBigIntDesc(a.available, b.available) ||
      compareBigIntDesc(a.price, b.price) ||
      compareIds(a.id, b.id),
    );
  } else {
    candidates.sort((a, b) => compareBigIntDesc(a.price, b.price) || compareIds(a.id, b.id));
  }

  let added = 0n;
  const items: ShopRestockItem[] = [];
  for (const candidate of candidates) {
    if (remaining <= 0n) break;
    const take = candidate.available < remaining ? candidate.available : remaining;
    const deposited = depositItemToShop(world, shopKind, candidate.id, take);
    if (deposited > 0n) {
      added += deposited;
      remaining -= deposited;
      items.push({ id: candidate.id, count: deposited });
    }
  }
  if (added > 0n) recordAchievementStat(world, 'shopRestocks', 1n);
  return { added, items };
}

export function restockAllShops(world): RestockAllShopsResult {
  let added = 0n;
  let shopsRestocked = 0;
  const shops: Partial<Record<ShopKind, ShopRestockResult>> = {};
  for (const shopKind of shopKinds) {
    if (!isShopPlaced(world, shopKind)) continue;
    const result = restockShop(world, shopKind);
    shops[shopKind] = result;
    if (result.added > 0n) {
      added += result.added;
      shopsRestocked += 1;
    }
  }
  return { added, shopsRestocked, shops };
}

export function settleCommerceElapsed(world, elapsedMs: number): CommerceSettlementResult {
  if (!world?.commerce || !Number.isFinite(elapsedMs) || elapsedMs <= 0) {
    return { sold: 0n, revenue: 0n };
  }
  const prevRemainder = Number.isFinite(world.commerce.clockRemainderMs) && world.commerce.clockRemainderMs >= 0
    ? world.commerce.clockRemainderMs
    : 0;
  const totalMs = prevRemainder + elapsedMs;
  const minutes = Math.floor(totalMs / minuteMs);
  world.commerce.clockRemainderMs = totalMs % minuteMs;
  if (minutes <= 0) return { sold: 0n, revenue: 0n };

  const placedShops = new Set<ShopKind>();
  for (const item of world.decorations ?? []) {
    if (isShopKind(item?.kind)) placedShops.add(item.kind);
  }
  if (placedShops.size === 0) return { sold: 0n, revenue: 0n };

  const minutesBig = BigInt(minutes);
  const multiplierBp = BigInt(commerceTrafficBonus(world).multiplierBp);
  let totalSold = 0n;
  let totalRevenue = 0n;

  for (const shopKind of shopKinds) {
    if (!placedShops.has(shopKind)) continue;
    const shop = world.commerce.shops?.[shopKind];
    if (!shop?.stock) continue;

    const entries: { id: string; qty: bigint; price: bigint }[] = [];
    let totalStock = 0n;
    for (const [id, qty] of Object.entries(shop.stock)) {
      if (typeof qty !== 'bigint' || qty <= 0n) continue;
      entries.push({ id, qty, price: shopUnitPrice(world, id) });
      totalStock += qty;
    }
    if (totalStock <= 0n) continue;

    const rateBp = shopBaseSalesPerMinute(shop.marketingLevel, shopKind) * multiplierBp;
    const prevFraction = Number.isSafeInteger(shop.salesFractionBp) && shop.salesFractionBp >= 0
      ? shop.salesFractionBp
      : 0;
    const totalBp = BigInt(prevFraction) + minutesBig * rateBp;
    const quota = totalBp / 10_000n;

    if (quota > 0n) {
      entries.sort((a, b) => compareBigIntDesc(a.price, b.price) || compareIds(a.id, b.id));
      let remainingQuota = quota;
      for (const entry of entries) {
        if (remainingQuota <= 0n) break;
        const sellCount = entry.qty < remainingQuota ? entry.qty : remainingQuota;
        const left = entry.qty - sellCount;
        if (left <= 0n) delete shop.stock[entry.id];
        else shop.stock[entry.id] = left;
        remainingQuota -= sellCount;
        totalStock -= sellCount;
        totalSold += sellCount;
        totalRevenue += sellCount * entry.price;
      }
    }

    shop.salesFractionBp = totalStock <= 0n ? 0 : Number(totalBp % 10_000n);
  }

  if (totalSold > 0n || totalRevenue > 0n) {
    world.coins += totalRevenue;
    world.stats.sold += totalSold;
    world.stats.revenue += totalRevenue;
    world.stats.shopRevenue = (world.stats.shopRevenue ?? 0n) + totalRevenue;
    world.stats.lifetimeRevenue += totalRevenue;
    world.stats.lifetimeShopRevenue = (world.stats.lifetimeShopRevenue ?? 0n) + totalRevenue;
    if (totalSold > 0n) recordAchievementStat(world, 'shopItemsSold', totalSold);
  }

  return { sold: totalSold, revenue: totalRevenue };
}
