import catalog from '../content/game-data.json' with { type: 'json' };
import shopTagsData from '../content/shop-tags.json' with { type: 'json' };

export const shopKinds = [
  'shopRawMarket',
  'shopMaterialMarket',
  'shopBakery',
  'shopBeverage',
  'shopDeli',
  'shopSeafood',
  'shopApothecary',
  'shopTextile',
  'shopGeneral',
  'shopJewelry',
] as const;

export type ShopKind = (typeof shopKinds)[number];

export const COMMERCE_TUTORIAL_SHOP_KIND = 'shopRawMarket' as const;

const shopKindSet: ReadonlySet<string> = new Set(shopKinds);

export function isShopKind(kind: string): kind is ShopKind {
  return typeof kind === 'string' && shopKindSet.has(kind);
}

export const shopBuildPrice = 3_000n;
export const shopMaxStorageLevel = 9999;
export const shopMaxMarketingLevel = 9999;

export type ShopDefinition = {
  readonly kind: ShopKind;
  readonly icon: string;
  readonly buildCost: bigint;
  readonly accentColor: number;
  readonly trimColor: number;
  readonly awningColor: number;
  readonly capacityMultiplier: bigint;
  readonly salesMultiplier: bigint;
};

export const shopDefinitions: Readonly<Record<ShopKind, ShopDefinition>> = Object.freeze({
  shopRawMarket: Object.freeze({
    kind: 'shopRawMarket',
    icon: 'shop-raw-market',
    buildCost: shopBuildPrice,
    accentColor: 0x6b8e3d,
    trimColor: 0xf4e8c8,
    awningColor: 0x4f7a2d,
    capacityMultiplier: 4n,
    salesMultiplier: 4n,
  }),
  shopMaterialMarket: Object.freeze({
    kind: 'shopMaterialMarket',
    icon: 'shop-material-market',
    buildCost: shopBuildPrice,
    accentColor: 0x5c768d,
    trimColor: 0xe8e0d2,
    awningColor: 0x3f586e,
    capacityMultiplier: 2n,
    salesMultiplier: 2n,
  }),
  shopBakery: Object.freeze({
    kind: 'shopBakery',
    icon: 'shop-bakery',
    buildCost: shopBuildPrice,
    accentColor: 0xd97b36,
    trimColor: 0xf4e3c1,
    awningColor: 0xc84b31,
    capacityMultiplier: 1n,
    salesMultiplier: 1n,
  }),
  shopBeverage: Object.freeze({
    kind: 'shopBeverage',
    icon: 'shop-beverage',
    buildCost: shopBuildPrice,
    accentColor: 0x2f7d57,
    trimColor: 0xe9dfc8,
    awningColor: 0x1e5c45,
    capacityMultiplier: 1n,
    salesMultiplier: 1n,
  }),
  shopDeli: Object.freeze({
    kind: 'shopDeli',
    icon: 'shop-deli',
    buildCost: shopBuildPrice,
    accentColor: 0xb83a2d,
    trimColor: 0xf0d9b5,
    awningColor: 0x8f241c,
    capacityMultiplier: 1n,
    salesMultiplier: 1n,
  }),
  shopSeafood: Object.freeze({
    kind: 'shopSeafood',
    icon: 'shop-seafood',
    buildCost: shopBuildPrice,
    accentColor: 0x2b6fa8,
    trimColor: 0xe6f0f5,
    awningColor: 0x1b4d7a,
    capacityMultiplier: 1n,
    salesMultiplier: 1n,
  }),
  shopApothecary: Object.freeze({
    kind: 'shopApothecary',
    icon: 'shop-apothecary',
    buildCost: shopBuildPrice,
    accentColor: 0x3b8c6e,
    trimColor: 0xeadbc0,
    awningColor: 0x256651,
    capacityMultiplier: 1n,
    salesMultiplier: 1n,
  }),
  shopTextile: Object.freeze({
    kind: 'shopTextile',
    icon: 'shop-textile',
    buildCost: shopBuildPrice,
    accentColor: 0x7a4b94,
    trimColor: 0xf3e8dc,
    awningColor: 0x56326e,
    capacityMultiplier: 1n,
    salesMultiplier: 1n,
  }),
  shopGeneral: Object.freeze({
    kind: 'shopGeneral',
    icon: 'shop-general',
    buildCost: shopBuildPrice,
    accentColor: 0xc98a2c,
    trimColor: 0xebe3d5,
    awningColor: 0x8c5a1e,
    capacityMultiplier: 1n,
    salesMultiplier: 1n,
  }),
  shopJewelry: Object.freeze({
    kind: 'shopJewelry',
    icon: 'shop-jewelry',
    buildCost: shopBuildPrice,
    accentColor: 0x2a4f9e,
    trimColor: 0xf0d27a,
    awningColor: 0x1a3570,
    capacityMultiplier: 1n,
    salesMultiplier: 1n,
  }),
});

export const shopDefinitionList: readonly ShopDefinition[] = Object.freeze(
  shopKinds.map((kind) => shopDefinitions[kind]),
);

function clampLevel(level: number, maxLevel: number): bigint {
  if (!Number.isFinite(level) || level <= 0) return 0n;
  const floored = Math.floor(level);
  return BigInt(floored > maxLevel ? maxLevel : floored);
}

export function shopStorageCapacity(level: number, shopKind?: ShopKind): bigint {
  const L = clampLevel(level, shopMaxStorageLevel);
  const base = 50n + 25n * L + 5n * L * L;
  const multiplier = shopKind !== undefined && isShopKind(shopKind)
    ? shopDefinitions[shopKind].capacityMultiplier
    : 1n;
  return base * multiplier;
}

export function shopUpgradeBaseCost(targetLevel: number): bigint {
  if (!Number.isFinite(targetLevel) || targetLevel < 1) return 0n;
  const k = BigInt(Math.floor(targetLevel) - 1);
  return 100n + 50n * k + 15n * k * k;
}

export function shopStorageUpgradeBaseCost(targetLevel: number): bigint {
  return shopUpgradeBaseCost(targetLevel);
}

export function shopBaseSalesPerMinute(level: number, shopKind?: ShopKind): bigint {
  const L = clampLevel(level, shopMaxMarketingLevel);
  const base = 2n + L + (L * L) / 10n;
  const multiplier = shopKind !== undefined && isShopKind(shopKind)
    ? shopDefinitions[shopKind].salesMultiplier
    : 1n;
  return base * multiplier;
}

export function shopMarketingUpgradeBaseCost(targetLevel: number): bigint {
  return shopUpgradeBaseCost(targetLevel);
}

export type ShopStockTier = 0 | 1 | 2 | 3 | 4;

export function shopStockTier(totalStock: bigint, capacity: bigint): ShopStockTier {
  if (totalStock <= 0n) return 0;
  if (capacity <= 0n || totalStock >= capacity) return 4;
  if (totalStock * 4n <= capacity) return 1;
  if (totalStock * 10n <= capacity * 6n) return 2;
  return 3;
}

const emptyShopTags: readonly ShopKind[] = Object.freeze([]);
const emptyItemIds: readonly string[] = Object.freeze([]);

const rawItemKinds: ReadonlySet<string> = new Set(['C', 'L', 'F', 'M']);
const materialItemKinds: ReadonlySet<string> = new Set(['I', 'IL', 'IF', 'IM']);
const rawMarketTags: readonly ShopKind[] = Object.freeze(['shopRawMarket']);
const materialMarketTags: readonly ShopKind[] = Object.freeze(['shopMaterialMarket']);

const tagsByItem: Record<string, readonly ShopKind[]> = {};
const itemsByShopMutable: Record<ShopKind, string[]> = {
  shopRawMarket: [],
  shopMaterialMarket: [],
  shopBakery: [],
  shopBeverage: [],
  shopDeli: [],
  shopSeafood: [],
  shopApothecary: [],
  shopTextile: [],
  shopGeneral: [],
  shopJewelry: [],
};

for (const [itemId, item] of Object.entries(catalog.items as Record<string, { kind?: string }>)) {
  const kind = item?.kind;
  if (typeof kind !== 'string') continue;
  if (rawItemKinds.has(kind)) {
    tagsByItem[itemId] = rawMarketTags;
    itemsByShopMutable.shopRawMarket.push(itemId);
  } else if (materialItemKinds.has(kind)) {
    tagsByItem[itemId] = materialMarketTags;
    itemsByShopMutable.shopMaterialMarket.push(itemId);
  }
}

for (const [itemId, rawTags] of Object.entries(shopTagsData.tags as Record<string, readonly string[]>)) {
  if (Object.hasOwn(tagsByItem, itemId)) continue;
  const valid: ShopKind[] = [];
  for (const tag of rawTags) {
    if (isShopKind(tag) && !valid.includes(tag)) {
      valid.push(tag);
      itemsByShopMutable[tag].push(itemId);
    }
  }
  tagsByItem[itemId] = Object.freeze(valid);
}

const shopItemsByKind: Readonly<Record<ShopKind, readonly string[]>> = Object.freeze({
  shopRawMarket: Object.freeze(itemsByShopMutable.shopRawMarket),
  shopMaterialMarket: Object.freeze(itemsByShopMutable.shopMaterialMarket),
  shopBakery: Object.freeze(itemsByShopMutable.shopBakery),
  shopBeverage: Object.freeze(itemsByShopMutable.shopBeverage),
  shopDeli: Object.freeze(itemsByShopMutable.shopDeli),
  shopSeafood: Object.freeze(itemsByShopMutable.shopSeafood),
  shopApothecary: Object.freeze(itemsByShopMutable.shopApothecary),
  shopTextile: Object.freeze(itemsByShopMutable.shopTextile),
  shopGeneral: Object.freeze(itemsByShopMutable.shopGeneral),
  shopJewelry: Object.freeze(itemsByShopMutable.shopJewelry),
});

const shopItemSetByKind: Readonly<Record<ShopKind, ReadonlySet<string>>> = Object.freeze({
  shopRawMarket: new Set(shopItemsByKind.shopRawMarket),
  shopMaterialMarket: new Set(shopItemsByKind.shopMaterialMarket),
  shopBakery: new Set(shopItemsByKind.shopBakery),
  shopBeverage: new Set(shopItemsByKind.shopBeverage),
  shopDeli: new Set(shopItemsByKind.shopDeli),
  shopSeafood: new Set(shopItemsByKind.shopSeafood),
  shopApothecary: new Set(shopItemsByKind.shopApothecary),
  shopTextile: new Set(shopItemsByKind.shopTextile),
  shopGeneral: new Set(shopItemsByKind.shopGeneral),
  shopJewelry: new Set(shopItemsByKind.shopJewelry),
});

export function shopTagsForItem(itemId: string): readonly ShopKind[] {
  return Object.hasOwn(tagsByItem, itemId) ? tagsByItem[itemId] : emptyShopTags;
}

export function itemSoldInShop(itemId: string, shopKind: ShopKind): boolean {
  return isShopKind(shopKind) && shopItemSetByKind[shopKind].has(itemId);
}

export function itemsForShop(shopKind: ShopKind): readonly string[] {
  return isShopKind(shopKind) ? shopItemsByKind[shopKind] : emptyItemIds;
}
