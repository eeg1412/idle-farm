import test from 'node:test';
import assert from 'node:assert/strict';
import { decorationQuote } from '../src/game/decoration-economy.ts';
import { decorationGroups, farmDecorKind, layoutOf, placeBrick, placeDecoration, plots } from '../src/game/harbor.ts';
import { farmSaleOffer, newWorld, sellFarm } from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const { x, z } = plots[4];
const other = plots[5];
const reload = world => decodeWorldRecord(encodeWorldRecord(world));
const empty = kind => ({ kind, x, z, turn: 0 });

function farm() {
  const world = newWorld(0);
  world.decorations = [];
  world.decorationOwned = { farmField: 1n, farmPond: 1n, farmRanch: 1n, pond: 1n, bench: 1n };
  return world;
}

test('farm scenery starts empty even without livestock or fish and never grants a production line', () => {
  const world = farm();
  const before = structuredClone(world);
  assert.deepEqual(decorationGroups.farmTab.map(farmDecorKind), ['C', 'F', 'L']);
  assert.equal(farmDecorKind('pond'), undefined);
  for (const kind of decorationGroups.farmTab) {
    assert.ok(placeDecoration(world, kind, x, z));
    assert.deepEqual(world, { ...before, decorations: [empty(kind)] });
    assert.deepEqual(reload(world).decorations, world.decorations);
  }
});

test('crop stages and varieties can change in place, move intact and clear without accepting a stale edit', () => {
  const world = farm();
  world.unlocked.push('C02');
  const before = structuredClone(world);
  const kind = 'farmField';
  assert.ok(placeDecoration(world, kind, x, z));
  const edit = (origin, choice) => placeDecoration(world, kind, x, z, 0, origin, null, choice);
  for (const stage of [0, 1, 2, 3]) {
    const choice = { variety: 'C01', stage };
    const original = world.decorations[0];
    assert.ok(edit(original, choice));
    assert.equal(edit(world.decorations[0], choice), false);
    assert.equal(edit(original, {}), false);
    assert.deepEqual(reload(world).decorations, [{ ...empty(kind), ...choice }]);
  }
  const original = world.decorations[0];
  const next = { variety: 'C02', stage: 3 };
  assert.ok(edit(original, next));
  assert.equal(placeDecoration(world, null, x, z, 0, original), false);
  assert.equal(placeDecoration(world, kind, other.x, other.z, 2, original), false);
  assert.ok(placeDecoration(world, kind, other.x, other.z, 2, world.decorations[0]));
  assert.deepEqual(world, { ...before, decorations: [{ kind, x: other.x, z: other.z, turn: 2, ...next }] });
  assert.ok(placeDecoration(world, kind, other.x, other.z, 2, world.decorations[0], null, {}));
  assert.deepEqual(world.decorations, [{ kind, x: other.x, z: other.z, turn: 2 }]);
});

test('invalid, locked, or mismatched selections cannot be committed or imported', () => {
  const world = farm();
  world.unlocked.push('F01', 'L01');
  const before = structuredClone(world);
  const record = encodeWorldRecord(world);
  for (const [kind, choice] of [
    ['farmField', { variety: 'C01' }],
    ['farmField', { stage: 0 }],
    ['farmField', { variety: 'C02', stage: 1 }],
    ['farmField', { variety: 'F01', stage: 3 }],
    ['farmField', { variety: 'I01', stage: 0 }],
    ...[-1, 4, 0.5, '2', null].map(stage => ['farmField', { variety: 'C01', stage }]),
    ['farmPond', { variety: 'F01', stage: 0 }],
    ['farmPond', { variety: 'L01' }],
    ['farmRanch', { variety: 'L02' }],
    ['farmRanch', { variety: 'F01' }],
    ['pond', { variety: 'F01' }],
  ]) {
    assert.equal(placeDecoration(world, kind, x, z, 0, null, null, choice), false);
    assert.throws(() => decodeWorldRecord({ ...record, decorations: [{ ...empty(kind), ...choice }] }),
      { code: 'corrupt-transfer' });
  }
  assert.deepEqual(world, before);
});

test('covered farm scenery returns to stock without its variety and stays available after a sale', () => {
  const world = farm();
  world.legacyGuideCompleted = true;
  world.unlocked.push('F01', 'L01');
  const pond = { ...empty('farmPond'), variety: 'F01' };
  assert.ok(placeDecoration(world, pond.kind, x, z, 0, null, null, { variety: pond.variety }));
  assert.ok(placeBrick(world, 'C', 0, x, z, 1));
  assert.deepEqual(world.decorations, []);
  assert.deepEqual(decorationQuote(world, pond.kind), { stock: 1n, cost: 0n });
  assert.equal(placeDecoration(world, pond.kind, x, z, 0, pond, null, {}), false);
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  const restored = reload(world);
  assert.deepEqual(restored.decorations, []);
  assert.deepEqual(decorationQuote(restored, pond.kind), { stock: 1n, cost: 0n });
  const line = layoutOf(restored).find(item => item.x === x && item.z === z);
  assert.ok(placeBrick(restored, 'C', line.index, plots[0].x, plots[0].z, 0));
  assert.deepEqual(restored.decorations, []);
  assert.ok(placeDecoration(restored, pond.kind, x, z));
  assert.deepEqual(restored.decorations, [empty(pond.kind)]);
  assert.equal(decorationQuote(restored, pond.kind).stock, 0n);
  assert.equal(restored.decorationOwned.farmPond, 1n);
  assert.equal(restored.decorationShells, 0n);
  assert.ok(placeDecoration(restored, 'farmRanch', x, z, 0, null, null, { variety: 'L01' }));
  assert.deepEqual(reload(restored).decorations, [{ ...empty('farmRanch'), variety: 'L01' }]);
  assert.ok(placeDecoration(restored, 'farmRanch', x, z));
  assert.deepEqual(restored.decorations, [empty('farmRanch')]);
  assert.ok(placeDecoration(restored, 'bench', x, z));
  assert.deepEqual(restored.decorations, [empty('bench')]);
});

test('a ghost is consumed only when both the approved site and the selection are valid', () => {
  const world = farm();
  const site = { kind: 'F', x, z, turn: 1 };
  world.completedRuns = 1;
  world.lineGhosts = [site];
  const before = structuredClone(world);
  const place = (approved, variety) => placeDecoration(world, 'farmField', x, z, 2, null, approved,
    { variety, stage: 0 });
  assert.equal(place(null, 'C01'), false);
  assert.equal(place({ ...site, turn: 0 }, 'C01'), false);
  assert.equal(place(site, 'C02'), false);
  assert.deepEqual(world, before);
  assert.ok(place(site, 'C01'));
  assert.deepEqual(world.lineGhosts, []);
  assert.deepEqual(world.decorations, [{ kind: 'farmField', x, z, turn: 2, variety: 'C01', stage: 0 }]);
});
