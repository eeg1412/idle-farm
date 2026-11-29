import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canPlace, estateElements, merchantCampArea, moveElement, productionLabels, turnedPlacement, validEstate,
} from '../src/game/estate-grid.js';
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
  // Without the default roads, rows 7–9 at x 12–14 are free, so every facing fits.
  world.estate.decor = [];
  assert.ok(moveElement(world, orders, 12, 8, 0));
  assert.deepEqual(placement(world), [12, 8, 0, 3, 2]);
  const expected = [[12, 7, 1, 2, 3], [12, 8, 2, 3, 2], [12, 7, 3, 2, 3], [12, 8, 0, 3, 2]];
  for (let turn = 0; turn < 8; turn += 1) {
    const [x, y, dir] = placement(world);
    assert.ok(moveElement(world, orders, x, y, (dir + 1) % 4));
    assert.deepEqual(placement(world), expected[turn % 4]);
  }
  assert.deepEqual(world.estate.buildings.orders, [12, 8, 0]);
});

test('a turn that would leave the map fails without changing the element', () => {
  const world = newWorld(0);
  // Rows 0–4 are free on the default map; at [12, 0] facing 1 would start at row −1.
  assert.ok(moveElement(world, orders, 12, 0, 0));
  assert.equal(moveElement(world, orders, 12, 0, 1), false);
  assert.deepEqual(world.estate.buildings.orders, [12, 0, 0]);
});

test('the merchant holds a 2 × 2 block whose sleeping ground follows every facing', () => {
  const world = newWorld(0);
  const merchant = { group: 'building', id: 'merchant' };
  const element = estateElements(world).find(({ ref }) => ref.group === 'building' && ref.id === 'merchant');
  assert.deepEqual([element.x, element.y, element.w, element.h], [8, 5, 2, 2]);
  // The sleeping ground (front row y 6 at the default [8, 5]) collides like the stall.
  assert.deepEqual(merchantCampArea(world), { x: 8, y: 6, w: 2, h: 1, dir: 0 });
  for (const [x, y] of [[8, 6], [9, 6]]) assert.equal(canPlace(world, 'road', x, y), false);
  const expected = [
    { x: 8, y: 6, w: 2, h: 1, dir: 0 },
    { x: 8, y: 5, w: 1, h: 2, dir: 1 },
    { x: 8, y: 5, w: 2, h: 1, dir: 2 },
    { x: 9, y: 5, w: 1, h: 2, dir: 3 },
  ];
  for (const dir of [1, 2, 3, 0]) {
    assert.ok(moveElement(world, merchant, 8, 5, dir));
    // A square footprint keeps its cells when turned.
    assert.deepEqual(world.estate.buildings.merchant, [8, 5, dir]);
    const camp = merchantCampArea(world);
    assert.deepEqual(camp, expected[dir]);
    for (let dy = 0; dy < camp.h; dy += 1) {
      for (let dx = 0; dx < camp.w; dx += 1) assert.equal(canPlace(world, 'road', camp.x + dx, camp.y + dy), false);
    }
  }
});

test('a new estate has one connected road network touching every building front without overlaps', () => {
  const world = newWorld(0);
  assert.ok(validEstate(world));
  const roads = world.estate.decor.filter((entry) => entry.kind === 'road');
  assert.equal(roads.length, 75);
  assert.ok(roads.every((road) => road.dir === 0));
  const cells = new Set(roads.map(({ x, y }) => `${x},${y}`));
  assert.equal(cells.size, roads.length);
  // Breadth-first search over 4-neighbours from the first road reaches every road.
  const seen = new Set([`${roads[0].x},${roads[0].y}`]);
  const queue = [[roads[0].x, roads[0].y]];
  while (queue.length) {
    const [x, y] = queue.shift();
    for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
      const key = `${nx},${ny}`;
      if (cells.has(key) && !seen.has(key)) {
        seen.add(key);
        queue.push([nx, ny]);
      }
    }
  }
  assert.equal(seen.size, cells.size);
  // A building's front at facing 0 is its grid +y side: row y + h, columns x … x + w − 1.
  for (const element of estateElements(world).filter(({ ref }) => ref.group === 'building')) {
    const front = Array.from({ length: element.w }, (_, index) => `${element.x + index},${element.y + element.h}`);
    assert.ok(front.some((key) => cells.has(key)), element.type);
  }
});

test('management centres and production lines carry their map names', () => {
  const world = newWorld(0);
  const labels = Object.fromEntries(estateElements(world).filter(({ ref }) => ref.group === 'building')
    .map(({ type, label }) => [type, label]));
  assert.deepEqual([labels.field, labels.livestock, labels.fish, labels.mine, labels.processing, labels.refining],
    ['农业中心', '畜牧中心', '渔业中心', '矿业中心', '料坊中心', '工房中心']);
  assert.deepEqual(productionLabels, { C: '田地', L: '畜棚', F: '鱼塘', M: '矿洞', I: '料坊', P: '工房' });
});
