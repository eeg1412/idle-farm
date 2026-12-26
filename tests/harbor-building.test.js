import test from 'node:test';
import assert from 'node:assert/strict';
import { cropDecorations } from '../src/game/crop-decorations.ts';
import { decorationQuote } from '../src/game/decoration-economy.ts';
import {
  commerceKinds, decorationGroups, decorationKinds, entertainmentKinds, isEnterableDecoration,
  isNonSightDecoration, isProtectedDecoration, layoutOf, needsDecorationInstanceId, pendingLines,
  placeBrick, placeDecoration, plots, removeLineGhost,
} from '../src/game/harbor.ts';
import { houseKinds } from '../src/game/house-catalog.ts';
import { shopKinds } from '../src/game/shop-catalog.ts';
import { isRoadside, parkingTurns, tourismRadius, withinTourismRange } from '../src/game/parking.ts';
import { resetProductionLines } from '../src/game/production-lines.ts';
import {
  arrangeStation, facilityOffer, farmSaleOffer, newWorld, sellFarm,
} from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const reload = (world) => decodeWorldRecord(encodeWorldRecord(world));
const lineIds = (lines) => lines.map(({ kind, index }) => kind + index).sort();
const baseLines = ['C0', 'C1', 'I0', 'P0'];

// Before remembered sites, a sale put all opening lines in the placement queue.
function reloadOldSale(world) {
  const record = encodeWorldRecord(world);
  delete record.lineGhosts;
  record.pendingLines = layoutOf(world).map(({ kind, index }) => ({ kind, index }));
  record.bricks = [];
  return decodeWorldRecord(record);
}

test('legacy farms keep implicit and moved lines and can edit decorations on free plots', () => {
  const original = newWorld(0);
  const { x, z } = plots.at(-1);
  const legacy = encodeWorldRecord(original);
  delete legacy.decorations;
  delete legacy.decorationSequence;
  delete legacy.decorationShells;
  delete legacy.decorationOwned;
  delete legacy.pendingLines;
  delete legacy.bricks;
  delete legacy.lineGhosts;
  const world = decodeWorldRecord(legacy);
  assert.deepEqual(world.lineGhosts, []);
  assert.deepEqual(original.lineGhosts, []);
  // A farm saved before the harbor map gets the same parks as a new farm.
  assert.deepEqual(world.decorations, original.decorations);
  assert.deepEqual(world.decorationOwned, original.decorationOwned);
  assert.equal(world.decorationShells, 0n);
  assert.ok(world.decorations.length > 0);
  world.decorations = [];
  for (const { id } of cropDecorations.values()) world.unlocked.push(id);
  world.decorationOwned = Object.fromEntries(decorationKinds.map(kind => [kind, 1n]));
  assert.deepEqual(pendingLines(world), []);
  assert.deepEqual(layoutOf(world), layoutOf(original));
  assert.deepEqual(lineIds(layoutOf(world)), baseLines);
  const occupied = layoutOf(world)[0];
  const before = structuredClone(world);
  assert.equal(placeDecoration(world, 'garden', occupied.x, occupied.z), false);
  assert.deepEqual(world, before);

  assert.deepEqual(Object.fromEntries(Object.entries(decorationGroups).map(([key, ids]) => [key, ids.length])), {
    vegetationTab: 76, roadsTab: 5, leisureTab: 15, sceneryTab: 15, farmTab: 3,
  });
  assert.equal(new Set(decorationKinds).size, 130);
  assert.deepEqual(decorationGroups.roadsTab, ['path', 'crossroads', 'bridge', 'roseArch', 'pergola']);
  assert.deepEqual(commerceKinds, ['parking', 'tavern', 'tent', ...shopKinds]);
  assert.deepEqual(entertainmentKinds, ['mahjongParlor']);
  assert.deepEqual(decorationKinds.filter(isRoadside), ['parking', 'tavern']);
  assert.deepEqual(decorationKinds.filter(needsDecorationInstanceId), [
    ...commerceKinds, ...houseKinds, ...entertainmentKinds,
  ]);
  assert.deepEqual(decorationKinds.filter(isProtectedDecoration), [
    ...shopKinds, ...houseKinds, ...entertainmentKinds,
  ]);
  assert.deepEqual(decorationKinds.filter(isEnterableDecoration), [
    ...shopKinds, ...entertainmentKinds,
  ]);
  assert.deepEqual(decorationKinds.filter(isNonSightDecoration), [
    ...commerceKinds, ...houseKinds, ...entertainmentKinds,
  ]);
  let nextInstanceId = 0;
  for (const [i, kind] of decorationKinds.entries()) {
    const turn = isRoadside(kind) ? 0 : i % 4;
    assert.ok(placeDecoration(world, kind, x, z, turn), kind);
    const expected = { kind, x, z, turn };
    if (needsDecorationInstanceId(kind)) expected.instanceId = ++nextInstanceId;
    assert.deepEqual(world.decorations, [expected]);
    if (isProtectedDecoration(kind)) {
      assert.equal(placeDecoration(world, 'windmill', x, z, 0), false, kind);
      assert.ok(placeDecoration(world, null, x, z), kind);
      assert.deepEqual(world.decorations, []);
    }
  }
  assert.equal(nextInstanceId, 16);
  assert.ok(placeDecoration(world, 'windmill', x, z, 3));
  assert.deepEqual(reload(world).decorations, [{ kind: 'windmill', x, z, turn: 3 }]);
  assert.ok(placeDecoration(world, null, x, z));
  assert.deepEqual(world, { ...before, decorationSequence: nextInstanceId });

  assert.ok(placeBrick(world, 'C', 0, x, z, 1));
  const moved = decodeWorldRecord({ ...legacy, bricks: world.bricks });
  assert.deepEqual(layoutOf(moved), layoutOf(world));
  moved.decorationShells = 300n;
  assert.ok(placeDecoration(moved, 'bench', occupied.x, occupied.z));
});

test('parking faces only adjacent roads, including corner and waterfront strip choices', () => {
  assert.deepEqual(parkingTurns(24, -74), [0]);
  assert.deepEqual(parkingTurns(48, -82), [1]);
  assert.deepEqual(parkingTurns(24, -98), [2]);
  assert.deepEqual(parkingTurns(8, -82), [3]);
  assert.deepEqual(parkingTurns(48, -98), [1, 2]);
  assert.deepEqual(parkingTurns(-80, -59), [0, 2]);
  assert.deepEqual(parkingTurns(-104, -59), [0, 2, 3]);
  assert.deepEqual(parkingTurns(24, -82), []);
  assert.deepEqual(parkingTurns(52, -82), []);
});

test('tourism tents can face any direction on an interior plot and survive reload', () => {
  const world = newWorld(0);
  world.decorations = [];
  world.decorationOwned = { tent: 1n };
  const x = 144, z = -90;
  assert.deepEqual(parkingTurns(x, z), []);
  for (const turn of [0, 1, 2, 3]) {
    assert.ok(placeDecoration(world, 'tent', x, z, turn));
    assert.deepEqual(reload(world).decorations, [{ kind: 'tent', x, z, turn, instanceId: 1 }]);
  }
});

test('the tourism range includes the circle edge but excludes points outside it', () => {
  const lot = { x: -16, z: -74 };
  assert.equal(tourismRadius, 48);
  assert.ok(withinTourismRange(lot, { x: -64, z: -74 }));
  assert.ok(withinTourismRange(lot, { x: -48, z: -98 }));
  assert.equal(withinTourismRange(lot, { x: -64, z: -82 }), false);
});

for (const kind of ['parking', 'tavern']) test(`invalid ${kind} actions preserve the source and destination, and invalid records are rejected`, () => {
  const world = newWorld(0);
  world.decorations = [];
  world.decorationShells = 2000n;
  assert.ok(placeDecoration(world, kind, 48, -82, 1));
  const [origin] = world.decorations;
  const before = structuredClone(world);
  const record = encodeWorldRecord(world);
  for (const [x, z, turn] of [[24, -82, 0], [48, -82, 0], [24, -98, 1]]) {
    assert.equal(placeDecoration(world, kind, x, z, turn), false);
    assert.equal(placeDecoration(world, kind, x, z, turn, origin), false);
    assert.deepEqual(world, before);
    assert.throws(() => decodeWorldRecord({
      ...record, decorations: [{ ...origin, x, z, turn }],
    }), { code: 'corrupt-transfer' });
  }
  assert.ok(placeDecoration(world, kind, 24, -98, 2, origin));
  const moved = reload(world);
  assert.deepEqual(moved.decorations, [{ kind, x: 24, z: -98, turn: 2, instanceId: origin.instanceId }]);
  assert.equal(moved.decorationShells, 1000n);
  assert.ok(placeDecoration(moved, null, 24, -98, 0, moved.decorations[0]));
  assert.deepEqual(moved.decorations, []);
});

test('outdoor bike racks keep the plot and rotation of a previously placed reading nook', () => {
  const record = encodeWorldRecord(newWorld(0));
  delete record.decorationOwned;
  delete record.decorationShells;
  const { x, z } = plots.at(-1);
  record.decorations = [{ kind: 'bookNook', x, z, turn: 2 }];
  const world = decodeWorldRecord(record);
  assert.deepEqual(world.decorations, [{ kind: 'bikeRack', x, z, turn: 2 }]);
  assert.deepEqual(world.decorationOwned, { bikeRack: 1n });
  assert.deepEqual(reload(world).decorations, world.decorations);
});

test('moves commit once and stale retrieval cannot delete a replacement or a piece returned to stock', () => {
  const world = newWorld(0);
  world.decorationShells = 100n;
  const [origin, other] = world.decorations;
  const free = plots[4];
  const before = structuredClone(world);
  const move = (plot, turn) => placeDecoration(world, origin.kind, plot.x, plot.z, turn, origin);
  const retrieve = () => placeDecoration(world, null, origin.x, origin.z, origin.turn, origin);
  assert.equal(move(other, 1), false);
  assert.equal(move(plots[0], 2), false);
  assert.deepEqual(world, before);
  assert.ok(move(free, 3));
  assert.equal(retrieve(), false);
  assert.equal(world.decorations.length, before.decorations.length);
  assert.deepEqual(reload(world).decorations[0], { ...origin, ...free, turn: 3 });
  assert.ok(placeDecoration(world, 'tulips', origin.x, origin.z));
  assert.equal(retrieve(), false);
  const replacement = world.decorations.at(-1);
  assert.ok(placeBrick(world, 'C', 0, origin.x, origin.z, 1));
  assert.equal(placeDecoration(world, null, origin.x, origin.z, 0, replacement), false);
  assert.ok(placeBrick(world, 'C', 0, plots[0].x, plots[0].z, 1));
  assert.equal(placeDecoration(world, null, origin.x, origin.z, 0, replacement), false);
  assert.deepEqual(decorationQuote(world, 'tulips'), { stock: 1n, cost: 0n });
  assert.equal(world.decorations.length, before.decorations.length);
});

test('invalid decoration actions and redundant edits leave the entire world unchanged', () => {
  const world = newWorld(0);
  world.decorationShells = 600n;
  const { x, z } = plots[4];
  assert.ok(placeDecoration(world, 'lamp', x, z));
  const before = structuredClone(world);
  for (const args of [
    ['lamp', x, z], [null, plots[5].x, plots[5].z], ['C', x, z], [undefined, x, z],
    ['pine', 999999, z], ['pine', x, 999999], ['pine', String(x), z], ['pine', x, z + 0.5],
    ['pine', x, z, -1], ['pine', x, z, 4], [null, x, z, 0.5],
  ]) {
    assert.equal(placeDecoration(world, ...args), false);
    assert.deepEqual(world, before);
  }
});

test('a remembered site and failed line placement leave the decoration on the map', () => {
  const world = newWorld(0);
  const { x, z } = plots[4];
  world.decorationShells = 100n;
  assert.ok(placeDecoration(world, 'path', x, z));
  const site = { kind: 'I', x, z, turn: 0 };
  world.lineGhosts = [site];
  const before = structuredClone(world);
  assert.equal(placeBrick(world, 'C', 0, x, z, 0), false);
  assert.deepEqual(world, before);
  assert.ok(removeLineGhost(world, site));
  assert.deepEqual(world.decorations, before.decorations);
  assert.deepEqual(decorationQuote(world, 'path'), { cost: 100n, stock: 0n });
});

test('moving an active station returns the decoration to stock without restoring it when the station leaves', () => {
  const world = newWorld(0);
  world.decorationShells = 1000n;
  world.inventory.C01 = 2n;
  assert.ok(arrangeStation(world, 'I', 0, 'I01'));
  const { x, z } = plots[4];
  assert.ok(placeDecoration(world, 'fountain', x, z, 2));
  const before = structuredClone(world);
  assert.ok(placeBrick(world, 'I', 0, x, z, 3));
  const remaining = before.decorations.filter(d => d.x !== x || d.z !== z);
  assert.deepEqual(world, { ...before, bricks: world.bricks, decorations: remaining });
  const restored = reload(world);
  assert.deepEqual(restored.decorations, remaining);
  assert.deepEqual(decorationQuote(restored, 'fountain'), { stock: 1n, cost: 0n });
  assert.deepEqual(restored.stations, before.stations);
  const covered = structuredClone(restored);
  for (const kind of ['pine', null]) {
    assert.equal(placeDecoration(restored, kind, x, z), false);
    assert.deepEqual(restored, covered);
  }
  assert.ok(placeBrick(restored, 'I', 0, plots[5].x, plots[5].z, 0));
  assert.deepEqual(restored.decorations, remaining);
  assert.equal(placeDecoration(restored, null, x, z), false);
  assert.ok(placeDecoration(restored, 'fountain', x, z, 2));
  assert.deepEqual(restored.decorations, before.decorations);
  assert.equal(restored.decorationShells, before.decorationShells);
});

test('buying over a decoration charges the quoted price once and a sale retires the paid line', () => {
  const world = newWorld(0);
  world.decorationShells = 450n;
  world.legacyGuideCompleted = true;
  const { x, z } = plots.find(plot => plot.z < -250 && plot !== plots[4]);
  // appendLines uses the first free plot before the manual destination is committed.
  assert.ok(placeDecoration(world, 'path', plots[4].x, plots[4].z));
  const remaining = structuredClone(world.decorations);
  assert.ok(placeDecoration(world, 'garden', x, z, 1));
  const { count, cost } = facilityOffer(world, 'C');
  world.coins = cost;
  const before = structuredClone(world);
  assert.equal(placeBrick(world, 'C', -1, x, z, 2, null, cost + 1n), false);
  assert.equal(placeBrick(world, 'C', -1, x, z, 2, 'I01', cost), false);
  assert.deepEqual(world, before);
  assert.ok(placeBrick(world, 'C', -1, x, z, 2, null, cost));
  assert.equal(world.coins, 0n);
  assert.equal(world.stats.plots, 1n);
  assert.equal(world.facilities.C.length, count + 1);
  assert.deepEqual(world.decorations, remaining);
  assert.deepEqual(world.decorationOwned, before.decorationOwned);
  assert.deepEqual(decorationQuote(world, 'garden'), { stock: 1n, cost: 0n });
  assert.equal(placeDecoration(world, null, x, z), false);
  const offer = farmSaleOffer(world);
  assert.ok(sellFarm(world, offer));
  assert.equal(world.coins, offer.startingCoins);
  assert.deepEqual(lineIds(layoutOf(world)), baseLines);
  assert.deepEqual(pendingLines(world), []);
  const site = { kind: 'C', x, z, turn: 2 };
  assert.deepEqual(world.lineGhosts, [site]);
  assert.deepEqual(world.decorations, remaining);
  assert.equal(placeDecoration(world, 'pine', x, z), false);
  assert.ok(placeDecoration(world, 'pine', x, z, 0, null, site));
  assert.deepEqual(world.lineGhosts, []);

  const next = facilityOffer(world, 'C');
  world.coins = next.cost;
  assert.ok(placeBrick(world, 'C', -1, x, z, 0, null, next.cost));
  const record = encodeWorldRecord(world);
  const restored = decodeWorldRecord(record);
  assert.deepEqual(restored.decorations, remaining);
  assert.deepEqual(decorationQuote(restored, 'pine'), { stock: 1n, cost: 0n });
  assert.deepEqual(pendingLines(restored), []);
  assert.deepEqual(lineIds(layoutOf(restored)), [...baseLines, 'C2'].sort());
  assert.deepEqual(layoutOf(restored).find(b => b.kind === 'C' && b.index === 2),
    { kind: 'C', index: 2, x, z, turn: 0 });
  assert.throws(() => decodeWorldRecord({
    ...record, pendingLines: [{ kind: 'C', index: 2 }],
  }), { code: 'corrupt-transfer' });
  assert.throws(() => decodeWorldRecord({
    ...record, pendingLines: [{ kind: 'C', index: 3 }],
  }), { code: 'corrupt-transfer' });
});

test('all six kinds reclaim their sites and older sales still allow partial placement by index', () => {
  const world = newWorld(0);
  world.decorationShells = 300n;
  world.legacyGuideCompleted = true;
  world.tech = {
    cropLines: 1, livestockLines: 1, fishLines: 1, miningLines: 1, processorLines: 1, refineryLines: 1,
  };
  resetProductionLines(world);
  const expected = [...baseLines, 'C2', 'L0', 'F0', 'M0', 'I1', 'P1'].sort();
  const { x, z } = plots[10];
  assert.ok(placeDecoration(world, 'bench', x, z, 2));
  assert.ok(placeBrick(world, 'I', 1, x, z, 3));
  const sites = lines => lines.map(({ kind, x, z, turn }) => [kind, x, z, turn]).sort();
  const originalSites = sites(layoutOf(world));
  const offer = farmSaleOffer(world);
  assert.ok(sellFarm(world, offer));
  const restored = reload(world);
  assert.deepEqual(sites(layoutOf(restored)), originalSites);
  assert.deepEqual(lineIds(layoutOf(restored)), expected);
  assert.deepEqual(restored.lineGhosts, []);
  assert.deepEqual(pendingLines(restored), []);
  const sold = reloadOldSale(restored);
  assert.deepEqual(layoutOf(sold), []);
  assert.deepEqual(lineIds(pendingLines(sold)), expected);
  assert.deepEqual(sold.decorations, world.decorations);
  assert.equal(sold.decorations.some(d => d.x === x && d.z === z), false);
  assert.deepEqual(decorationQuote(sold, 'bench'), { stock: 1n, cost: 0n });
  assert.ok(placeDecoration(sold, 'bench', x, z, 2));
  assert.deepEqual(sold.decorations.find(d => d.x === x && d.z === z), { kind: 'bench', x, z, turn: 2 });
  assert.equal(sold.coins, offer.startingCoins);
  assert.equal(sold.researchPoints, offer.reward);
  const before = structuredClone(sold);
  assert.equal(placeBrick(sold, 'I', 1, x, z, 1, null, 1n), false);
  assert.equal(placeBrick(sold, 'I', 2, x, z, 1), false);
  assert.equal(placeBrick(sold, 'I', 1, x, z, 1, 'I01'), false);
  assert.deepEqual(sold, before);
  assert.ok(placeBrick(sold, 'I', 1, x, z, 1));
  const partial = reload(sold);
  assert.deepEqual(partial.decorations, world.decorations);
  assert.deepEqual(decorationQuote(partial, 'bench'), { stock: 1n, cost: 0n });
  assert.deepEqual(layoutOf(partial), [{ kind: 'I', index: 1, x, z, turn: 1 }]);
  assert.deepEqual(lineIds(pendingLines(partial)), expected.filter((id) => id !== 'I1'));
  assert.equal(placeBrick(partial, 'C', 0, x, z, 0), false);
  assert.deepEqual(partial, sold);
  for (const [i, { kind, index }] of pendingLines(partial).entries()) {
    assert.ok(placeBrick(partial, kind, index, plots[i].x, plots[i].z, 0));
  }
  assert.deepEqual(pendingLines(partial), []);
  assert.deepEqual(lineIds(layoutOf(partial)), expected);
  assert.deepEqual(reload(partial), { ...before, bricks: partial.bricks, pendingLines: [], decorations: world.decorations });
});

test('new parks occupy the two wings and can be removed, built over and replanted', () => {
  const world = newWorld(0);
  world.decorationShells = 200n;
  const parks = world.decorations;
  assert.equal(parks.length, 216);
  assert.equal(parks.filter(d => d.x < 0).length, 108);
  assert.equal(new Set(parks.map(d => d.kind)).size, 24);
  assert.ok(parks.every(d => decorationKinds.includes(d.kind)));
  const positions = items => new Set(items.map(d => d.x + ',' + d.z));
  assert.deepEqual(positions(parks), positions(plots.filter(p => p.z > -66)));
  const {x,z} = parks[0];
  assert.ok(placeDecoration(world, null, x, z));
  assert.ok(placeBrick(world, 'C', 0, x, z, 0));
  const restored = reload(world);
  assert.equal(restored.decorations.length, 215);
  assert.equal(placeDecoration(restored, 'maple', x, z), false);
  assert.ok(placeBrick(restored, 'C', 0, plots[0].x, plots[0].z, 0));
  assert.ok(placeDecoration(restored, 'maple', x, z));
  assert.deepEqual(newWorld(0).decorations, parks);
});

test('save decoding rejects duplicate plots, invalid decorations and conflicting pending lines', () => {
  let world = newWorld(0);
  assert.throws(() => decodeWorldRecord({
    ...encodeWorldRecord(world), pendingLines: [{ kind: 'C', index: 0 }],
  }), { code: 'corrupt-transfer' });
  world.legacyGuideCompleted = true;
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  world = reloadOldSale(world);
  world.decorationShells = 300n;
  const { x, z } = plots[0];
  assert.ok(placeDecoration(world, 'lamp', x, z));
  assert.ok(placeBrick(world, 'C', 0, x, z, 0));
  const record = encodeWorldRecord(world);
  assert.deepEqual(decodeWorldRecord(record), world);
  const lamp = record.decorations[0];
  const pending = record.pendingLines;
  for (const change of [
    { decorations: {} }, { decorations: [lamp, { ...lamp, kind: 'bench' }] },
    { decorations: [{ ...lamp, kind: 'C' }] }, { decorations: [{ ...lamp, turn: 4 }] },
    { decorations: [{ ...lamp, x: 999999 }] }, { pendingLines: {} },
    { pendingLines: [...pending, pending[0]] }, { pendingLines: [...pending, { kind: 'C', index: 0 }] },
    { pendingLines: [{ kind: 'C', index: 2 }] }, { pendingLines: [{ kind: 'C', index: '1' }] },
    { pendingLines: [{ kind: 'lamp', index: 0 }] },
  ]) {
    assert.throws(() => decodeWorldRecord({ ...record, ...change }), { code: 'corrupt-transfer' });
  }
});
