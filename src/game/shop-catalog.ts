import shopTagsData from '../content/shop-tags.json' with { type: 'json' };

export const shopKinds = [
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
};

export const shopDefinitions: Readonly<Record<ShopKind, ShopDefinition>> = Object.freeze({
  shopBakery: Object.freeze({
    kind: 'shopBakery',
    icon: 'shop-bakery',
    buildCost: shopBuildPrice,
    accentColor: 0xd97b36,
    trimColor: 0xf4e3c1,
    awningColor: 0xc84b31,
  }),
  shopBeverage: Object.freeze({
    kind: 'shopBeverage',
    icon: 'shop-beverage',
    buildCost: shopBuildPrice,
    accentColor: 0x2f7d57,
    trimColor: 0xe9dfc8,
    awningColor: 0x1e5c45,
  }),
  shopDeli: Object.freeze({
    kind: 'shopDeli',
    icon: 'shop-deli',
    buildCost: shopBuildPrice,
    accentColor: 0xb83a2d,
    trimColor: 0xf0d9b5,
    awningColor: 0x8f241c,
  }),
  shopSeafood: Object.freeze({
    kind: 'shopSeafood',
    icon: 'shop-seafood',
    buildCost: shopBuildPrice,
    accentColor: 0x2b6fa8,
    trimColor: 0xe6f0f5,
    awningColor: 0x1b4d7a,
  }),
  shopApothecary: Object.freeze({
    kind: 'shopApothecary',
    icon: 'shop-apothecary',
    buildCost: shopBuildPrice,
    accentColor: 0x3b8c6e,
    trimColor: 0xeadbc0,
    awningColor: 0x256651,
  }),
  shopTextile: Object.freeze({
    kind: 'shopTextile',
    icon: 'shop-textile',
    buildCost: shopBuildPrice,
    accentColor: 0x7a4b94,
    trimColor: 0xf3e8dc,
    awningColor: 0x56326e,
  }),
  shopGeneral: Object.freeze({
    kind: 'shopGeneral',
    icon: 'shop-general',
    buildCost: shopBuildPrice,
    accentColor: 0xc98a2c,
    trimColor: 0xebe3d5,
    awningColor: 0x8c5a1e,
  }),
  shopJewelry: Object.freeze({
    kind: 'shopJewelry',
    icon: 'shop-jewelry',
    buildCost: shopBuildPrice,
    accentColor: 0x2a4f9e,
    trimColor: 0xf0d27a,
    awningColor: 0x1a3570,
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

export function shopStorageCapacity(level: number): bigint {
  const L = clampLevel(level, shopMaxStorageLevel);
  return 50n + 25n * L + 5n * L * L;
}

export function shopUpgradeBaseCost(targetLevel: number): bigint {
  if (!Number.isFinite(targetLevel) || targetLevel < 1) return 0n;
  const k = BigInt(Math.floor(targetLevel) - 1);
  return 100n + 50n * k + 15n * k * k;
}

export function shopStorageUpgradeBaseCost(targetLevel: number): bigint {
  return shopUpgradeBaseCost(targetLevel);
}

export function shopBaseSalesPerMinute(level: number): bigint {
  const L = clampLevel(level, shopMaxMarketingLevel);
  return 2n + L + (L * L) / 10n;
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

const tagsByItem: Record<string, readonly ShopKind[]> = {};
const itemsByShopMutable: Record<ShopKind, string[]> = {
  shopBakery: [],
  shopBeverage: [],
  shopDeli: [],
  shopSeafood: [],
  shopApothecary: [],
  shopTextile: [],
  shopGeneral: [],
  shopJewelry: [],
};

for (const [itemId, rawTags] of Object.entries(shopTagsData.tags as Record<string, readonly string[]>)) {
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
