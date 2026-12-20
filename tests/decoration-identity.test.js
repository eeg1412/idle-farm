import assert from 'node:assert/strict';
import test from 'node:test';
import { countDecorations, decorationAtLimit, decorationPrices, decorationQuote } from '../src/game/decoration-economy.ts';
import { layoutOf, placeBrick, placeDecoration, plots } from '../src/game/harbor.ts';
import { parkingTurns } from '../src/game/parking.ts';
import { farmSaleOffer, newWorld, sellFarm } from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const reload = world => decodeWorldRecord(encodeWorldRecord(world));
const corner = [48, -98, 1];
const destination = [24, -98, 2];

function otherRoads(world) {
  const reserved = [corner, destination, ...layoutOf(world).map(({ x, z }) => [x, z])];
  return plots.filter(({ x, z }) => !reserved.some(([a, b]) => a === x && b === z))
    .map(({ x, z }) => [x, z, parkingTurns(x, z)[0]])
    .filter(([, , turn]) => turn !== undefined);
}

for (const [kind, limit] of [['parking', 24], ['tavern', 12], ['tent', 12]]) {
  test(`${kind} limits net additions to ${limit} on the map regardless of stock and quote age`, () => {
    const world = newWorld(0);
    world.decorations = [];
    world.decorationOwned = {};
    world.decorationShells = 100000n;
    const [extra, ...roads] = otherRoads(world);
    for (const plot of roads.slice(0, limit - 1)) assert.ok(placeDecoration(world, kind, ...plot));
    assert.equal(decorationAtLimit(kind, countDecorations(world.decorations)), false);
    const quote = { cost: decorationQuote(world, kind).cost, target: null };
    assert.ok(placeDecoration(world, kind, ...corner));
    assert.equal(decorationAtLimit(kind, countDecorations(world.decorations)), true);
    const full = structuredClone(world);
    assert.equal(placeDecoration(world, kind, ...destination, null, null, undefined, quote), false);
    assert.deepEqual(world, full);

    assert.ok(placeDecoration(world, 'path', ...extra));
    const target = world.decorations.at(-1);
    const site = { kind: 'I', x: target.x, z: target.z, turn: 0 };
    world.lineGhosts = [site];
    world.decorationOwned[kind] += 1n;
    const replace = () => placeDecoration(world, kind, ...extra, null, site, undefined, { cost: 0n, target });
    const stocked = structuredClone(world);
    assert.equal(placeDecoration(world, kind, ...destination), false);
    assert.equal(replace(), false);
    assert.deepEqual(world, stocked);

    assert.ok(placeDecoration(world, kind, 48, -98, 2));
    const rotated = world.decorations.at(-2);
    assert.ok(placeDecoration(world, kind, ...destination, rotated));
    assert.equal(world.decorations.at(-2).instanceId, rotated.instanceId);
    assert.ok(placeDecoration(world, null, ...destination));
    assert.ok(replace());
    assert.deepEqual(world.lineGhosts, []);
    assert.equal(world.decorationShells, stocked.decorationShells);
    assert.equal(countDecorations(world.decorations)[kind], BigInt(limit));
    assert.deepEqual(decorationQuote(world, kind), { cost: 0n, stock: 1n });

    const covered = world.decorations.at(-1);
    assert.ok(placeBrick(world, 'C', 0, ...extra));
    assert.equal(decorationAtLimit(kind, countDecorations(world.decorations)), false);
    assert.deepEqual(decorationQuote(world, kind), { cost: 0n, stock: 2n });
    assert.ok(placeBrick(world, 'C', 0, plots[0].x, plots[0].z, 0));
    assert.equal(world.decorations.some(d => d.x === covered.x && d.z === covered.z), false);
    assert.ok(placeDecoration(world, kind, ...extra));
    assert.notEqual(world.decorations.at(-1).instanceId, covered.instanceId);
    assert.equal(world.decorationShells, stocked.decorationShells);
  });
}

test('an over-limit legacy map preserves uncovered buildings and keeps each placement limit independent', () => {
  const world = newWorld(0);
  const legacy = encodeWorldRecord(world);
  delete legacy.decorationSequence;
  delete legacy.decorationOwned;
  const roads = otherRoads(world);
  legacy.decorations = roads.slice(0, 25).map(([x, z, turn]) => ({ kind: 'parking', x, z, turn }));
  const restored = decodeWorldRecord(legacy);
  restored.decorationShells = 50000n;
  assert.equal(restored.decorations.length, 25);
  assert.equal(placeDecoration(restored, 'parking', ...corner), false);
  assert.ok(placeDecoration(restored, 'tavern', ...corner));
  assert.ok(placeDecoration(restored, 'tent', ...destination));
  for (const plot of roads.slice(25, 50)) assert.ok(placeDecoration(restored, 'path', ...plot));
  assert.deepEqual(countDecorations(restored.decorations), { parking: 25n, tavern: 1n, tent: 1n, path: 25n });
  assert.deepEqual(reload(restored), restored);
  assert.ok(placeDecoration(restored, null, ...roads[0]));
  assert.equal(placeDecoration(restored, 'parking', ...roads[0]), false);
  assert.ok(placeDecoration(restored, null, ...roads[1]));
  assert.ok(placeDecoration(restored, 'parking', ...roads[0]));
});

for (const kind of ['parking', 'tavern', 'tent']) {
  test(`${kind} keeps its identity through rotation, moving, farm sale and reload but not retrieval`, () => {
    const world = newWorld(0);
    world.legacyGuideCompleted = true;
    world.decorationShells = decorationPrices[kind];
    assert.ok(placeDecoration(world, kind, ...corner));
    const original = world.decorations.at(-1);
    assert.equal(original.instanceId, 1);
    assert.equal(world.decorationShells, 0n);
    assert.ok(placeDecoration(world, kind, 48, -98, 2));
    const rotated = world.decorations.at(-1);
    assert.equal(rotated.instanceId, original.instanceId);
    assert.ok(placeDecoration(world, kind, ...destination, rotated));
    const moved = world.decorations.at(-1);
    assert.equal(moved.instanceId, original.instanceId);
    assert.ok(sellFarm(world, farmSaleOffer(world)));
    const sold = reload(world);
    assert.deepEqual(sold.decorations.at(-1), moved);
    assert.ok(placeDecoration(sold, null, ...destination, moved));
    const restored = reload(sold);
    assert.deepEqual(decorationQuote(restored, kind), { cost: 0n, stock: 1n });
    assert.ok(placeDecoration(restored, kind, ...destination));
    assert.notEqual(restored.decorations.at(-1).instanceId, moved.instanceId);
    assert.equal(restored.decorationOwned[kind], 1n);
    assert.equal(restored.decorationShells, 0n);
    const before = structuredClone(restored);
    assert.equal(placeDecoration(restored, kind, ...corner, moved), false);
    assert.equal(placeDecoration(restored, null, ...destination, moved), false);
    assert.equal(placeDecoration(restored, null, ...destination, null, null, undefined,
      { cost: 0n, target: moved }), false);
    assert.deepEqual(restored, before);
  });
}

test('only committed tourism placements consume an identity, including replacements from stock', () => {
  const world = newWorld(0);
  world.decorationShells = 1400n;
  assert.ok(placeDecoration(world, 'parking', ...corner));
  assert.equal(placeDecoration(world, 'tavern', ...corner), false);
  assert.equal(placeDecoration(world, 'parking', ...corner), false);
  assert.ok(placeDecoration(world, 'tent', ...corner));
  assert.equal(world.decorations.at(-1).instanceId, 2);
  assert.ok(placeDecoration(world, 'path', ...corner));
  assert.equal(Object.hasOwn(world.decorations.at(-1), 'instanceId'), false);
  assert.ok(placeDecoration(world, 'parking', ...corner));
  assert.equal(world.decorations.at(-1).instanceId, 3);
  assert.deepEqual(reload(world), world);
});

test('legacy tourism buildings get stable, distinct identities and invalid saved IDs are rejected', () => {
  const legacy = encodeWorldRecord(newWorld(0));
  delete legacy.decorationSequence;
  delete legacy.decorationOwned;
  legacy.decorations = [
    { kind: 'parking', x: 48, z: -98, turn: 1 },
    { kind: 'path', x: 24, z: -82, turn: 0 },
    { kind: 'tent', x: 144, z: -90, turn: 0 },
    { kind: 'tavern', x: 24, z: -98, turn: 2 },
  ];
  const migrated = decodeWorldRecord(legacy);
  assert.deepEqual(migrated.decorations.map(d => d.instanceId), [1, undefined, 2, 3]);
  assert.deepEqual(reload(migrated), migrated);
  const saved = encodeWorldRecord(migrated);
  for (const instanceId of [undefined, 0, 2, 4, '1', 1.5]) {
    saved.decorations[0].instanceId = instanceId;
    assert.throws(() => decodeWorldRecord(saved), { code: 'corrupt-transfer' });
  }
});
