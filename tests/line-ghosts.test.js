import test from 'node:test';
import assert from 'node:assert/strict';
import { techOffer, upgradeTech } from '../src/game/advancement.ts';
import { grantDevelopmentTools } from '../src/game/development-tools.ts';
import {
  layoutOf, nearestLineGhost, pendingLines, placeBrick, placeDecoration, plots, removeLineGhost,
} from '../src/game/harbor.ts';
import {
  buyFacility, buyStation, facilityOffer, farmSaleOffer, newWorld, sellFarm, stationOffer,
} from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const reload = world => decodeWorldRecord(encodeWorldRecord(world));
const site = (kind, plot, turn) => ({ kind, ...plot, turn });
const brick = (world, kind, index) => layoutOf(world).find(b => b.kind === kind && b.index === index);
const sell = world => assert.ok(sellFarm(world, farmSaleOffer(world)));
function soldWorld() {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  sell(world);
  return world;
}
function buyAt(world, { kind, x, z, turn }) {
  const { cost } = facilityOffer(world, kind);
  world.coins = cost;
  assert.ok(placeBrick(world, kind, -1, x, z, turn, null, cost));
}
function expandCrops(world) {
  world.researchPoints = techOffer(world, 'cropLines').cost;
  assert.ok(upgradeTech(world, 'cropLines', techOffer(world, 'cropLines')));
  assert.equal(world.researchPoints, 0n);
}

test('sales rank real and unused sites together by distance from town (0, -10), retaining only pose and kind', () => {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  // The southern site is closer to the coordinate origin, but farther from town.
  const north = site('C', { x: -64, z: -20 }, 2);
  const south = site('C', { x: -64, z: 4 }, 3);
  const middle = site('C', plots.find(p => p.z < -150), 1);
  const far = site('C', plots.find(p => p.z < -250), 2);
  assert.ok(placeBrick(world, 'C', 0, far.x, far.z, far.turn));
  assert.ok(placeBrick(world, 'C', 1, middle.x, middle.z, middle.turn));
  buyAt(world, south);
  buyAt(world, north);
  sell(world);
  const next = reload(world);
  assert.deepEqual(brick(next, 'C', 0), { ...north, index: 0 });
  assert.deepEqual(brick(next, 'C', 1), { ...south, index: 1 });
  assert.equal(next.facilities.C.length, 2);
  assert.equal(next.lineGhosts.length, 2);
  assert.deepEqual(nearestLineGhost(next, 'C'), middle);
  const moved = site('C', plots.find(p => p.z < -330), 3);
  assert.ok(placeBrick(next, 'C', 0, moved.x, moved.z, moved.turn));
  sell(next);
  const third = reload(next);
  assert.deepEqual(brick(third, 'C', 0), { ...south, index: 0 });
  assert.deepEqual(brick(third, 'C', 1), { ...middle, index: 1 });
  assert.deepEqual(new Set(third.lineGhosts), new Set([far, moved]));
  assert.deepEqual(pendingLines(third), []);
});

test('an unplaced opening line has no site to pass on and cannot claim a different kind', () => {
  const world = soldWorld();
  const pending = { kind: 'C', index: 1 };
  world.bricks = layoutOf(world).filter(b => b.kind !== 'C' || b.index !== 1);
  world.pendingLines = [pending];
  const other = site('I', plots[5], 2);
  world.lineGhosts = [other];
  sell(world);
  const next = reload(world);
  assert.deepEqual(pendingLines(next), [pending]);
  assert.deepEqual(next.lineGhosts, [other]);
  assert.equal(brick(next, 'C', 1), undefined);
  buyAt(next, site('C', plots[4], 3));
  assert.deepEqual(pendingLines(next), [pending]);
  assert.deepEqual(brick(next, 'C', 2), { ...plots[4], turn: 3, kind: 'C', index: 2 });
  assert.ok(placeBrick(next, 'C', 1, other.x, other.z, 1, null, 0n, { ...other }));
  assert.deepEqual(pendingLines(next), []);
  assert.deepEqual(reload(next).lineGhosts, []);
});

test('purchases, permanent upgrades and development grants restore only newly appended lines', () => {
  const world = soldWorld();
  const near = site('C', { x: -64, z: -20 }, 2);
  const far = site('C', { x: -64, z: 4 }, 3);
  const mill = site('I', plots[5], 1);
  const pond = site('F', plots[6], 2);
  const lake = site('F', plots.find(p => p.z < -200), 3);
  world.lineGhosts = [lake, far, mill, pond, near];
  const originals = layoutOf(world);
  assert.deepEqual(nearestLineGhost(world, 'C'), near);
  world.coins = facilityOffer(world, 'C').cost;
  assert.ok(buyFacility(world, 'C'));
  assert.equal(world.coins, 0n);
  assert.deepEqual(brick(world, 'C', 2), { ...near, index: 2 });
  world.coins = stationOffer(world, 'I').cost;
  assert.ok(buyStation(world, 'I'));
  assert.equal(world.coins, 0n);
  assert.deepEqual(brick(world, 'I', 1), { ...mill, index: 1 });
  expandCrops(world);
  assert.deepEqual(brick(world, 'C', 3), { ...far, index: 3 });
  assert.deepEqual(new Set(world.lineGhosts), new Set([lake, pond]));
  assert.ok(grantDevelopmentTools(world));
  assert.deepEqual(brick(world, 'F', 0), { ...pond, index: 0 });
  assert.deepEqual(brick(world, 'F', 1), { ...lake, index: 1 });
  assert.deepEqual(world.lineGhosts, []);
  assert.deepEqual(pendingLines(world), []);
  for (const line of originals) assert.deepEqual(brick(world, line.kind, line.index), line);
});

test('explicit purchases keep other sites and require a current approval, price and recipe before replacement', () => {
  const world = soldWorld();
  const nearby = site('C', plots[4], 2);
  const chosen = site('C', plots[7], 1);
  const other = site('P', plots[8], 3);
  world.lineGhosts = [nearby, chosen, other];
  const free = site('C', plots[9], 1);
  buyAt(world, free);
  assert.deepEqual(brick(world, 'C', 2), { ...free, index: 2 });
  assert.deepEqual(world.lineGhosts, [nearby, chosen, other]);
  buyAt(world, chosen);
  assert.deepEqual(world.lineGhosts, [nearby, other]);
  const { cost } = facilityOffer(world, 'C');
  world.coins = cost;
  const before = structuredClone(world);
  const purchase = (approval, price = cost, recipe = null) =>
    placeBrick(world, 'C', -1, other.x, other.z, 1, recipe, price, approval);
  for (const approval of [null, nearby, { ...other, kind: 'I' }, { ...other, turn: 0 }, { ...other, ...plots[7] }]) {
    assert.equal(purchase(approval), false);
    assert.deepEqual(world, before);
  }
  assert.equal(purchase(other, cost + 1n), false);
  assert.equal(purchase(other, cost, 'I01'), false);
  assert.deepEqual(world, before);
  assert.ok(purchase({ ...other }));
  assert.equal(world.coins, 0n);
  assert.equal(world.stats.plots, before.stats.plots + 1n);
  assert.deepEqual(brick(world, 'C', 4), { kind: 'C', index: 4, ...plots[8], turn: 1 });
  assert.deepEqual(reload(world).lineGhosts, [nearby]);
  assert.ok(placeBrick(world, 'C', 0, nearby.x, nearby.z, 0));
  assert.deepEqual(world.lineGhosts, []);
});

test('removing a site exposes its protected lower layer and invalidates outstanding approvals', () => {
  const world = soldWorld();
  world.decorationShells = 600n;
  const siteA = site('I', plots[5], 2);
  const siteB = site('P', plots[6], 3);
  const { x, z } = siteA;
  assert.ok(placeDecoration(world, 'bench', x, z, 1));
  const lower = world.decorations.at(-1);
  world.lineGhosts = [siteA, siteB];
  const before = structuredClone(world);
  assert.equal(placeDecoration(world, null, x, z, 1, lower, siteA), false);
  assert.equal(placeDecoration(world, 'bench', plots[4].x, plots[4].z, 1, lower), false);
  assert.equal(placeDecoration(world, 'lamp', x, z, 1, null, { ...siteA, turn: 0 }), false);
  assert.equal(removeLineGhost(world, { ...siteA, kind: 'P' }), false);
  assert.equal(removeLineGhost(world, { ...siteA, turn: 0 }), false);
  assert.deepEqual(world, before);
  assert.ok(removeLineGhost(world, { ...siteA }));
  const exposed = reload(world);
  assert.deepEqual(exposed.decorations, before.decorations);
  assert.deepEqual(exposed.lineGhosts, [siteB]);
  assert.equal(removeLineGhost(world, siteA), false);
  assert.equal(placeBrick(world, 'C', 0, x, z, 0, null, 0n, siteA), false);
  assert.equal(placeDecoration(world, 'lamp', x, z, 0, null, siteA), false);
  assert.deepEqual(world, exposed);
  assert.equal(placeDecoration(world, 'bench', siteB.x, siteB.z, 3, lower), false);
  assert.deepEqual(world, exposed);
  assert.ok(placeDecoration(world, 'bench', siteB.x, siteB.z, 3, lower, { ...siteB }));
  assert.deepEqual(world.lineGhosts, []);
  assert.deepEqual(world.decorations.at(-1), { ...siteB, kind: 'bench' });
});

test('a full map queues unmatched grants without overwriting remembered sites or losing paid lines', () => {
  const world = soldWorld();
  const occupied = layoutOf(world);
  const sites = plots.filter(p => !occupied.some(b => b.x === p.x && b.z === p.z)).map(p => site('F', p, 2));
  world.lineGhosts = sites;
  expandCrops(world);
  world.coins = facilityOffer(world, 'C').cost;
  assert.ok(buyFacility(world, 'C'));
  const restored = reload(world);
  assert.equal(restored.coins, 0n);
  assert.deepEqual(layoutOf(restored), occupied);
  assert.deepEqual(restored.lineGhosts, sites);
  assert.deepEqual(pendingLines(restored), [{ kind: 'C', index: 2 }, { kind: 'C', index: 3 }]);
  const free = sites[0];
  assert.ok(removeLineGhost(restored, free));
  assert.ok(placeBrick(restored, 'C', 3, free.x, free.z, 0));
  assert.deepEqual(pendingLines(reload(restored)), [{ kind: 'C', index: 2 }]);
});

test('save records reject premature, malformed, overlapping and over-capacity sites', () => {
  const record = encodeWorldRecord(soldWorld());
  const valid = site('C', plots[5], 1);
  const rejects = (data, lineGhosts) => assert.throws(
    () => decodeWorldRecord({ ...data, lineGhosts }), { code: 'corrupt-transfer' });
  rejects(encodeWorldRecord(newWorld(0)), [valid]);
  for (const entries of [
    {}, null, [null], [{ ...valid, kind: 'bench' }], [{ ...valid, kind: 'constructor' }],
    [{ ...valid, turn: 4 }], [{ ...valid, turn: 1.5 }], [{ ...valid, x: String(valid.x) }],
    [{ ...valid, z: 999999 }], [valid, { ...valid, kind: 'F' }], [site('P', plots[0], 0)],
  ]) rejects(record, entries);
  rejects({ ...record, bricks: [] }, plots.map(p => site('C', p, 0)));
});
