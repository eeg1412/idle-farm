import { cropDecorationKinds } from './crop-decorations.ts';
import { entertainmentDefinitions, entertainmentKinds, isEntertainmentKind } from './entertainment-catalog.ts';
import { isHouseKind } from './house-catalog.ts';
import { managerPassiveLevel } from './manager-affinity.ts';
import { isShopKind, shopBuildPrice, shopKinds } from './shop-catalog.ts';

// One permanent piece per purchase. Prices follow the order within each build tab.
export const decorationPrices: Readonly<Record<string, bigint>> = Object.freeze({
  cherry: 200n, maple: 200n, willow: 200n, oak: 200n, pine: 200n, cypress: 200n,
  birch: 200n, palm: 200n, bonsai: 200n, baobab: 200n, winter: 200n,
  ...Object.fromEntries(cropDecorationKinds('tree').map(kind => [kind, 200n])),

  shrub: 100n, hedge: 100n, berries: 100n, fern: 100n, groundcover: 100n,
  clipped: 150n, topiary: 150n, hydrangea: 150n, azalea: 150n, camellia: 150n,
  lilac: 150n, forsythia: 150n, holly: 100n, juniper: 100n, boxSpiral: 150n,
  heartHedge: 150n, rabbitHedge: 150n,

  garden: 150n, border: 150n, tulips: 100n, wildflowers: 100n, flowerPots: 150n,
  trellis: 500n, waterLilies: 500n,
  sunflower: 100n, lavender: 100n, daisy: 100n, poppy: 100n, iris: 100n,
  daffodil: 100n, bluebell: 100n, pampas: 100n, succulent: 150n, orchid: 100n,
  ...Object.fromEntries(cropDecorationKinds('bed').map(kind => [kind, 150n])),

  path: 100n, crossroads: 100n, bridge: 500n, roseArch: 500n, pergola: 500n,

  bench: 300n, picnic: 300n, swing: 300n, gazebo: 500n, lamp: 300n, well: 500n,
  hammock: 300n, sunLounger: 300n, teaTable: 300n, chessTable: 300n, slide: 300n,
  seesaw: 300n, sandbox: 300n, tent: 300n, bikeRack: 300n, telescope: 300n,

  fountain: 800n, pond: 500n, rockery: 500n, statue: 500n,
  windmill: 800n, lighthouse: 800n, waterwheel: 500n,
  sundial: 500n, birdbath: 500n, cascade: 800n, zenGarden: 500n, stonePagoda: 500n,
  anchor: 500n, bellTower: 500n, sailboat: 500n,

  parking: 1000n, tavern: 1000n,
  ...Object.fromEntries(shopKinds.map((kind) => [kind, shopBuildPrice])),

  farmField: 1000n, farmPond: 1000n, farmRanch: 1000n,

  studioCabin: 1000n, villa: 50000n, villaLuxury: 100000n, villaPalace: 200000n,
  ...Object.fromEntries(entertainmentKinds.map((kind) => [kind, entertainmentDefinitions[kind].buildCost])),
});

// Count placements on the map independently of permanent ownership and stock.
export function countDecorations(decorations: readonly { kind: string }[]) {
  const placed: Record<string, bigint> = {};
  for (const { kind } of decorations) placed[kind] = (placed[kind] ?? 0n) + 1n;
  return placed;
}

export function decorationAtLimit(kind: string, placed: Record<string, bigint>): boolean {
  const count = placed[kind] ?? 0n;
  if (kind === 'parking') return count >= 24n;
  if (kind === 'tavern' || kind === 'tent') return count >= 12n;
  if (isHouseKind(kind)) return count >= 3n;
  if (isShopKind(kind)) return count >= 1n;
  if (isEntertainmentKind(kind)) return count >= entertainmentDefinitions[kind].maxCount;
  return false;
}

const ceilDiv = (value: bigint, divisor: bigint): bigint => (value + divisor - 1n) / divisor;

export function decorationUnitPrice(world, kind: string): bigint {
  const base = decorationPrices[kind];
  if (base === undefined) return base;
  const owned: bigint = world?.decorationOwned?.[kind] ?? 0n;
  const scaled = isHouseKind(kind) && owned > 0n ? base * (1n << owned) : base;
  const level = managerPassiveLevel(world, 'construction');
  if (level <= 0) return scaled;
  const discounted = ceilDiv(scaled * BigInt(100 - level), 100n);
  return discounted > 1n ? discounted : 1n;
}

// A menu may share one count across its cards. Recount on the action draft at confirmation.
export function decorationQuote(world, kind: string, target?: { kind: string } | null,
    placed = countDecorations(world.decorations)) {
  const owned: bigint = world.decorationOwned[kind] ?? 0n;
  const stock = owned - (placed[kind] ?? 0n);
  const cost = target?.kind === kind || stock > 0n ? 0n : decorationUnitPrice(world, kind);
  return { stock, cost };
}
