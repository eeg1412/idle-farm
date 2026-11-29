import test from 'node:test';
import assert from 'node:assert/strict';
import { estateElements, moveElement, turnedPlacement } from '../src/game/estate-grid.js';
import { newWorld } from '../src/game/world.js';

const orders = { group: 'building', id: 'orders' };
const placement = (world) => {
  const element = estateElements(world).find(({ ref }) => ref.group === 'building' && ref.id === 'orders');
  return [element.x, element.y, element.dir, element.w, element.h];
};

test('turning a rectangular footprint in place alternates rounding and never drifts', () => {
  // 3 × 2 at facing 0: odd facings move up one row, even facings return to the start.
  assert.deepEqual(turnedPlacement('orders', 7, 3, 0, 1), [7, 2]);
  assert.deepEqual(turnedPlacement('orders', 7, 2, 1, 2), [7, 3]);
  assert.deepEqual(turnedPlacement('orders', 7, 3, 2, 3), [7, 2]);
  assert.deepEqual(turnedPlacement('orders', 7, 2, 3, 0), [7, 3]);
  assert.deepEqual(turnedPlacement('orders', 7, 3, 0, 2), [7, 3]);
  assert.deepEqual(turnedPlacement('orders', 7, 2, 1, 3), [7, 2]);
  assert.deepEqual(turnedPlacement('field', 4, 4, 0, 1), [4, 4]);
});

test('eight consecutive turns of the order center return to the starting cell and facing', () => {
  const world = newWorld(0);
  // Rows 2–4 at x 7–9 are free on the default map, so every facing fits.
  assert.ok(moveElement(world, orders, 7, 3, 0));
  assert.deepEqual(placement(world), [7, 3, 0, 3, 2]);
  const expected = [[7, 2, 1, 2, 3], [7, 3, 2, 3, 2], [7, 2, 3, 2, 3], [7, 3, 0, 3, 2]];
  for (let turn = 0; turn < 8; turn += 1) {
    const [x, y, dir] = placement(world);
    assert.ok(moveElement(world, orders, x, y, (dir + 1) % 4));
    assert.deepEqual(placement(world), expected[turn % 4]);
  }
  assert.deepEqual(world.estate.buildings.orders, [7, 3, 0]);
});

test('a turn that would leave the map fails without changing the element', () => {
  const world = newWorld(0);
  // At the default [10, 0], facing 1 would start at row −1.
  assert.equal(moveElement(world, orders, 10, 0, 1), false);
  assert.deepEqual(world.estate.buildings.orders, [10, 0, 0]);
});
