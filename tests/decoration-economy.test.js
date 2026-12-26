import assert from 'node:assert/strict';
import test from 'node:test';
import { techOffer, upgradeTech } from '../src/game/advancement.ts';
import { cropDecorations } from '../src/game/crop-decorations.ts';
import { countDecorations, decorationAtLimit, decorationPrices, decorationQuote, decorationUnitPrice } from '../src/game/decoration-economy.ts';
import { decorationGroups, decorationKinds, layoutOf, placeBrick, placeDecoration, plots } from '../src/game/harbor.ts';
import { buyFacility, facilityOffer, farmSaleOffer, newWorld, sellFarm } from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const [a, b, c] = plots.slice(4, 7);
const reload = world => decodeWorldRecord(encodeWorldRecord(world));
const place = (world, kind, plot, cost, target = null, turn = 0) =>
  placeDecoration(world, kind, plot.x, plot.z, turn, null, null, undefined, { cost, target });

test('all decorations charge their own price for the first additional piece', () => {
  const tiers = [
    [100n, 'path crossroads shrub hedge berries fern groundcover holly juniper tulips wildflowers sunflower lavender daisy poppy iris daffodil bluebell pampas orchid'],
    [150n, 'garden border flowerPots succulent clipped topiary hydrangea azalea camellia lilac forsythia boxSpiral heartHedge rabbitHedge'],
    [200n, 'cherry maple willow oak pine cypress birch palm bonsai baobab winter'],
    [300n, 'bench picnic swing lamp hammock sunLounger teaTable chessTable slide seesaw sandbox tent bikeRack telescope'],
    [500n, 'trellis waterLilies roseArch pergola gazebo well pond bridge rockery statue waterwheel sundial birdbath zenGarden stonePagoda anchor bellTower sailboat'],
    [800n, 'fountain windmill lighthouse cascade'],
    [1000n, 'parking tavern farmField farmPond farmRanch'],
    [3000n, 'shopRawMarket shopMaterialMarket shopBakery shopBeverage shopDeli shopSeafood shopApothecary shopTextile shopGeneral shopJewelry'],
    [1500n, 'mahjongParlor'],
    [1000n, 'studioCabin'],
    [50000n, 'villa'],
    [100000n, 'villaLuxury'],
    [200000n, 'villaPalace'],
  ];
  const entries = tiers.flatMap(([price, names]) => names.split(' ').map(kind => [kind, price]));
  // 86 regular decorations + 10 shops + 1 entertainment building + 4 houses.
  assert.equal(entries.length, 101);
  const trees = 'C05 C08 C09 C11 C12 C23 C24 C25 C26 C27 C28 C29 C30 C31 C32 C43 C44 C45 C46 C49 C67 C68 C83 C87'.split(' ');
  const beds = 'C53 C62 C64 C65 C77 C85 C86'.split(' ');
  assert.equal(cropDecorations.size, trees.length + beds.length);
  assert.deepEqual(decorationGroups.vegetationTab.filter(kind => kind.startsWith('crop')),
    [...trees, ...beds].map(id => 'crop' + id));
  for (const [ids, type, price] of [[trees, 'tree', 200n], [beds, 'bed', 150n]]) {
    for (const id of ids) {
      const kind = 'crop' + id;
      assert.deepEqual(cropDecorations.get(kind), { id, type });
      entries.push([kind, price]);
    }
  }
  assert.deepEqual(entries.map(([id]) => id).sort(), [...decorationKinds].sort());
  assert.deepEqual(decorationPrices, Object.fromEntries(entries));
  const world = newWorld(0);
  assert.equal(world.decorationShells, 0n);
  const initial = structuredClone(world.decorationOwned);
  const plot = { x: 48, z: -82 }; // Also permits parking facing the adjacent road.
  for (const [kind, price] of entries) {
    const preset = BigInt(world.decorations.filter(d => d.kind === kind).length);
    assert.equal(initial[kind] ?? 0n, preset, kind);
    assert.deepEqual(decorationQuote(world, kind), { cost: price, stock: 0n }, kind);
    world.decorationShells = price;
    const crop = cropDecorations.get(kind);
    if (crop) {
      assert.equal(preset, 0n);
      const locked = structuredClone(world);
      assert.equal(place(world, kind, plot, price, null, 1), false, kind);
      assert.deepEqual(world, locked);
      world.unlocked.push(crop.id);
    }
    assert.ok(place(world, kind, plot, price, null, 1), kind);
    assert.equal(world.decorationShells, 0n);
    assert.equal(world.decorationOwned[kind], preset + 1n);
    assert.ok(place(world, null, plot, 0n, world.decorations.at(-1)));
    assert.deepEqual(decorationQuote(world, kind), { cost: 0n, stock: 1n });
    assert.equal(world.decorationShells, 0n);
  }
  assert.deepEqual(reload(world), world);
});

test('crop styles reject locked stock, locked placements and farm field overrides', () => {
  for (const id of ['C05', 'C08', 'C53']) {
    const kind = 'crop' + id;
    const world = newWorld(0);
    world.decorationShells = 200n;
    const record = encodeWorldRecord(world);
    const placement = { kind, ...a, turn: 0 };
    assert.throws(() => decodeWorldRecord({ ...record, decorationOwned: { ...record.decorationOwned, [kind]: '1' } }),
      { code: 'corrupt-transfer' });
    // Omit ownership so only the placement itself can reject the record.
    delete record.decorationOwned;
    assert.throws(() => decodeWorldRecord({ ...record, decorations: [placement] }), { code: 'corrupt-transfer' });
    world.unlocked.push(id);
    const before = structuredClone(world);
    for (const choice of [{ stage: 0 }, { variety: id }, { variety: id, stage: 3 }]) {
      assert.equal(placeDecoration(world, kind, a.x, a.z, 0, null, null, choice), false);
      assert.throws(() => decodeWorldRecord({ ...record, unlocked: world.unlocked, decorations: [{ ...placement, ...choice }] }),
        { code: 'corrupt-transfer' });
    }
    assert.deepEqual(world, before);
  }
});

test('crop styles retain separate placed and stored copies through a sale and reload', () => {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  world.unlocked.push('C08', 'C53');
  world.decorationShells = 350n;
  assert.ok(place(world, 'cropC08', a, 200n));
  assert.ok(place(world, 'cropC53', a, 150n, world.decorations.at(-1), 2));
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  const sold = reload(world);
  assert.deepEqual(sold.decorations.at(-1), { kind: 'cropC53', ...a, turn: 2 });
  assert.deepEqual(decorationQuote(sold, 'cropC08'), { stock: 1n, cost: 0n });
  assert.deepEqual(decorationQuote(sold, 'cropC53'), { stock: 0n, cost: 150n });
  assert.ok(place(sold, 'cropC08', b, 0n));
  assert.equal(sold.decorationShells, 0n);
  assert.equal(sold.decorationOwned.cropC08, 1n);
  assert.equal(sold.decorationOwned.cropC53, 1n);
});

test('paid copies, free moves, replacement and retrieval preserve total ownership across a farm sale', () => {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  const original = structuredClone(world);
  world.decorationShells = 1117n;
  assert.ok(place(world, 'garden', a, 150n));
  assert.ok(place(world, 'garden', b, 150n));
  const first = world.decorations.at(-2);
  assert.ok(place(world, 'garden', a, 0n, first, 1));
  const rotated = world.decorations.find(d => d.x === a.x && d.z === a.z);
  assert.ok(placeDecoration(world, 'garden', c.x, c.z, 2, rotated));
  const moved = world.decorations.find(d => d.x === c.x && d.z === c.z);
  assert.equal(moved.turn, 2);
  assert.ok(place(world, 'fountain', c, 800n, moved));
  assert.equal(world.decorationShells, 17n);
  assert.deepEqual(decorationQuote(world, 'garden'), { stock: 1n, cost: 0n });
  assert.deepEqual(world.decorationOwned, { ...original.decorationOwned,
    garden: (original.decorationOwned.garden ?? 0n) + 2n, fountain: (original.decorationOwned.fountain ?? 0n) + 1n });
  assert.deepEqual(world, { ...original, decorationShells: 17n, decorationOwned: world.decorationOwned,
    decorations: [...original.decorations, { kind: 'fountain', ...c, turn: 0 }, { kind: 'garden', ...b, turn: 0 }] });
  const before = structuredClone(world);
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  const sold = reload(world);
  assert.equal(sold.decorationShells, 17n);
  assert.deepEqual(sold.decorationOwned, before.decorationOwned);
  assert.deepEqual(sold.decorations, before.decorations);
  const fountain = sold.decorations.at(-2);
  assert.ok(place(sold, 'garden', c, 0n, fountain));
  assert.deepEqual(decorationQuote(sold, 'fountain'), { stock: 1n, cost: 0n });
  assert.deepEqual(decorationQuote(sold, 'garden'), { stock: 0n, cost: 150n });
  assert.ok(place(sold, 'fountain', a, 0n));
  assert.equal(sold.decorationShells, 17n);
  assert.deepEqual(sold.decorationOwned, before.decorationOwned);
});

test('insufficient shells and stale destination or stock cannot commit a replacement or consume a site', () => {
  const world = newWorld(0);
  world.decorationShells = 399n;
  assert.ok(place(world, 'path', a, 100n));
  const path = world.decorations.at(-1);
  const site = { kind: 'I', ...a, turn: 0 };
  world.lineGhosts = [site];
  const replace = target => placeDecoration(world, 'bench', a.x, a.z, 0, null, site, undefined,
    { cost: 300n, target });
  const before = structuredClone(world);
  assert.equal(replace(path), false);
  assert.deepEqual(world, before);
  world.decorationShells = 600n;
  const funded = structuredClone(world);
  for (const stale of [null, { ...path, ...b }, { ...path, turn: 1 }, { ...path, kind: 'crossroads' }]) {
    assert.equal(replace(stale), false);
    assert.deepEqual(world, funded);
  }
  assert.ok(replace(path));
  assert.deepEqual(world.lineGhosts, []);
  assert.equal(world.decorationShells, 300n);
  assert.ok(place(world, null, a, 0n, world.decorations.at(-1)));
  const returned = structuredClone(world);
  assert.equal(place(world, 'bench', b, 300n), false);
  assert.deepEqual(world, returned);
  assert.ok(place(world, 'bench', c, 0n));
  const spent = structuredClone(world);
  assert.equal(place(world, 'bench', b, 0n), false);
  assert.deepEqual(world, spent);
});

test('automatic purchases and expansion return only the pieces at actual line destinations', () => {
  const world = newWorld(0);
  world.decorationShells = 407n;
  assert.ok(place(world, 'path', a, 100n));
  assert.ok(place(world, 'tent', c, 300n));
  world.completedRuns = 1;
  world.lineGhosts = [{ kind: 'I', ...c, turn: 1 }];
  const owned = structuredClone(world.decorationOwned);
  world.coins = 0n;
  const before = structuredClone(world);
  assert.equal(buyFacility(world, 'C'), false);
  assert.deepEqual(world, before);
  world.coins = facilityOffer(world, 'C').cost;
  assert.ok(buyFacility(world, 'C'));
  assert.deepEqual(world.bricks.at(-1), { kind: 'C', index: 2, ...a, turn: 0 });
  assert.deepEqual(decorationQuote(world, 'path'), { stock: 1n, cost: 0n });
  assert.equal(decorationQuote(world, 'tent').stock, 0n);
  world.researchPoints = techOffer(world, 'processorLines').cost;
  assert.ok(upgradeTech(world, 'processorLines', techOffer(world, 'processorLines')));
  assert.deepEqual(world.bricks.at(-1), { kind: 'I', index: 1, ...c, turn: 1 });
  assert.deepEqual(world.lineGhosts, []);
  assert.deepEqual(decorationQuote(world, 'tent'), { stock: 1n, cost: 0n });
  assert.equal(world.decorationSequence, before.decorationSequence);
  assert.ok(place(world, 'tent', b, 0n));
  assert.equal(world.decorations.at(-1).instanceId, before.decorationSequence + 1);
  assert.deepEqual(world.decorationOwned, owned);
  assert.equal(world.decorationShells, 7n);
});

test('a sale returns decorations only on restored sites, leaving unclaimed ghosts intact', () => {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  world.completedRuns = 1;
  world.pendingLines = [{ kind: 'I', index: 0 }];
  world.decorationShells = 405n;
  assert.ok(place(world, 'cherry', a, 200n));
  assert.ok(place(world, 'cherry', b, 200n));
  const ghost = { kind: 'F', ...b, turn: 0 };
  world.lineGhosts = [{ kind: 'I', ...a, turn: 2 }, ghost];
  const restored = reload(world);
  assert.equal(decorationQuote(restored, 'cherry').stock, 0n);
  assert.ok(sellFarm(restored, farmSaleOffer(restored)));
  assert.deepEqual(restored.bricks.find(line => line.kind === 'I'), { kind: 'I', index: 0, ...a, turn: 2 });
  assert.deepEqual(restored.lineGhosts, [ghost]);
  assert.deepEqual(restored.decorations.at(-1), { kind: 'cherry', ...b, turn: 0 });
  assert.equal(decorationQuote(restored, 'cherry').stock, 1n);
  assert.deepEqual(restored.decorationOwned, world.decorationOwned);
  assert.equal(restored.decorationShells, 5n);
});

test('implicit legacy positions return covered pieces after validating their original ownership', () => {
  const record = encodeWorldRecord(newWorld(0));
  delete record.bricks;
  record.decorations = [plots[0], b].map(plot => ({ kind: 'lamp', ...plot, turn: 0 }));
  record.decorationOwned = { lamp: '1' };
  assert.throws(() => decodeWorldRecord(record), { code: 'corrupt-transfer' });
  record.decorationOwned.lamp = '3';
  const restored = decodeWorldRecord(record);
  assert.deepEqual(restored.decorations, [record.decorations[1]]);
  assert.deepEqual(restored.decorationOwned, { lamp: 3n });
  assert.deepEqual(decorationQuote(restored, 'lamp'), { stock: 2n, cost: 0n });
  assert.deepEqual(reload(restored), restored);
});

test('legacy saves count every placed copy before returning covered pieces to stock', () => {
  const world = newWorld(0);
  assert.ok(placeBrick(world, 'C', 0, a.x, a.z, 0));
  const record = encodeWorldRecord(world);
  delete record.decorationOwned;
  delete record.decorationShells;
  record.decorations = [a, b].map(plot => ({ kind: 'lamp', ...plot, turn: 0 }));
  const migrated = decodeWorldRecord(record);
  assert.equal(migrated.decorationShells, 0n);
  assert.deepEqual(migrated.decorationOwned, { lamp: 2n });
  assert.deepEqual(migrated.decorations, [record.decorations[1]]);
  assert.deepEqual(decorationQuote(migrated, 'lamp'), { stock: 1n, cost: 0n });
  assert.ok(place(migrated, null, b, 0n, migrated.decorations[0]));
  const restored = reload(migrated);
  assert.deepEqual(decorationQuote(restored, 'lamp'), { stock: 2n, cost: 0n });
  assert.ok(place(restored, 'lamp', c, 0n));
  assert.ok(place(restored, 'lamp', b, 0n));
  restored.decorationShells = 9007199254740993n;
  restored.decorationOwned.bench = 9007199254740995n;
  const saved = encodeWorldRecord(restored);
  assert.equal(saved.decorationShells, '9007199254740993');
  assert.deepEqual(saved.decorationOwned, { lamp: '2', bench: '9007199254740995' });
  assert.deepEqual(decodeWorldRecord(saved), restored);
  for (const decorationOwned of [{}, { lamp: '1' }, { lamp: 2 }, { lamp: '2', unknown: '1' },
    { lamp: '2', bench: '-1' }, { lamp: '2', bench: '0' }]) {
    assert.throws(() => decodeWorldRecord({ ...saved, decorationOwned }), { code: 'corrupt-transfer' });
  }
  for (const decorationShells of [0, '-1', '1.2', null]) {
    assert.throws(() => decodeWorldRecord({ ...saved, decorationShells }), { code: 'corrupt-transfer' });
  }
});

test('house prices double per owned copy, stay free from stock without resetting, survive sellFarm, and cap at 3 placed', () => {
  const houseTiers = [
    ['studioCabin', 1000n],
    ['villa', 50000n],
    ['villaLuxury', 100000n],
    ['villaPalace', 200000n],
  ];
  // Minimal world without decorationOwned still resolves base price safely.
  assert.equal(decorationUnitPrice({}, 'studioCabin'), 1000n);
  assert.equal(decorationUnitPrice({}, 'villa'), 50000n);
  assert.equal(decorationUnitPrice({ decorationOwned: {} }, 'villaLuxury'), 100000n);

  for (const [kind, base] of houseTiers) {
    const world = newWorld(0);
    world.legacyGuideCompleted = true;
    const taken = new Set([...layoutOf(world), ...world.decorations].map(({ x, z }) => `${x},${z}`));
    const [p1, p2, p3, p4] = plots.filter(({ x, z }) => !taken.has(`${x},${z}`)).slice(0, 4);

    // 1st house: x1 base.
    assert.equal(decorationUnitPrice(world, kind), base);
    assert.deepEqual(decorationQuote(world, kind), { stock: 0n, cost: base });
    world.decorationShells = base + 17n;
    assert.ok(place(world, kind, p1, base));
    assert.equal(world.decorationShells, 17n);
    assert.equal(world.decorationOwned[kind], 1n);

    // Retrieving returns to stock for 0n without resetting x2 pricing; re-placing from stock is free.
    const firstPlaced = world.decorations.at(-1);
    assert.ok(place(world, null, p1, 0n, firstPlaced));
    assert.equal(world.decorationOwned[kind], 1n);
    assert.equal(decorationUnitPrice(world, kind), base * 2n);
    assert.deepEqual(decorationQuote(world, kind), { stock: 1n, cost: 0n });
    assert.ok(place(world, kind, p1, 0n));
    assert.equal(world.decorationShells, 17n);
    assert.equal(world.decorationOwned[kind], 1n);

    // Other house kinds remain at x1 base.
    for (const [other, otherBase] of houseTiers) {
      if (other !== kind) assert.equal(decorationUnitPrice(world, other), otherBase);
    }

    // 2nd house: x2 base; stale x1 quote is rejected.
    assert.deepEqual(decorationQuote(world, kind), { stock: 0n, cost: base * 2n });
    world.decorationShells = base * 2n + 17n;
    const beforeStale = structuredClone(world);
    assert.equal(place(world, kind, p2, base), false);
    assert.deepEqual(world, beforeStale);
    assert.ok(place(world, kind, p2, base * 2n));
    assert.equal(world.decorationShells, 17n);
    assert.equal(world.decorationOwned[kind], 2n);

    // Farm sale and reload preserve ownership and x4 pricing for the 3rd house.
    assert.ok(sellFarm(world, farmSaleOffer(world)));
    const sold = reload(world);
    assert.equal(sold.decorationOwned[kind], 2n);
    assert.equal(decorationUnitPrice(sold, kind), base * 4n);
    assert.deepEqual(decorationQuote(sold, kind), { stock: 0n, cost: base * 4n });

    // 3rd house: x4 base.
    sold.decorationShells = base * 4n + base * 8n;
    assert.ok(place(sold, kind, p3, base * 4n));
    assert.equal(sold.decorationShells, base * 8n);
    assert.equal(sold.decorationOwned[kind], 3n);

    // 4th house: rejected by the per-kind limit of 3 placed houses.
    const atLimit = structuredClone(sold);
    assert.equal(decorationUnitPrice(sold, kind), base * 8n);
    assert.equal(place(sold, kind, p4, base * 8n), false);
    assert.deepEqual(sold, atLimit);
  }
});

test('mahjongParlor costs 1500 shells, caps at 1 placed, protects its plot, and retains ownership across retrieve and sale', () => {
  const world = newWorld(0);
  world.legacyGuideCompleted = true;
  assert.equal(decorationPrices.mahjongParlor, 1500n);
  assert.equal(decorationUnitPrice(world, 'mahjongParlor'), 1500n);
  assert.deepEqual(decorationQuote(world, 'mahjongParlor'), { cost: 1500n, stock: 0n });
  assert.equal(decorationAtLimit('mahjongParlor', countDecorations(world.decorations)), false);

  world.decorationShells = 1499n;
  const underfunded = structuredClone(world);
  assert.equal(place(world, 'mahjongParlor', a, 1500n), false);
  assert.deepEqual(world, underfunded);

  world.decorationShells = 3000n;
  assert.ok(place(world, 'mahjongParlor', a, 1500n, null, 1));
  assert.equal(world.decorationShells, 1500n);
  assert.equal(world.decorationOwned.mahjongParlor, 1n);
  assert.equal(decorationAtLimit('mahjongParlor', countDecorations(world.decorations)), true);
  const placed = world.decorations.at(-1);
  assert.deepEqual(placed, { kind: 'mahjongParlor', ...a, turn: 1, instanceId: 1 });

  // Second copy is blocked by the 1-building limit even with sufficient shells.
  const atLimit = structuredClone(world);
  assert.equal(place(world, 'mahjongParlor', b, 1500n), false);
  assert.deepEqual(world, atLimit);

  // Protected building cannot be overwritten by another decoration or production line.
  assert.equal(place(world, 'garden', a, 150n, placed), false);
  assert.equal(placeBrick(world, 'C', 0, a.x, a.z, 0), false);
  assert.deepEqual(world, atLimit);

  // Moving preserves instanceId, ownership and shells.
  assert.ok(placeDecoration(world, 'mahjongParlor', b.x, b.z, 2, placed));
  const moved = world.decorations.at(-1);
  assert.deepEqual(moved, { kind: 'mahjongParlor', ...b, turn: 2, instanceId: 1 });
  assert.equal(world.decorationShells, 1500n);
  assert.equal(world.decorationOwned.mahjongParlor, 1n);

  // Retrieving returns to stock for 0n without losing ownership, then re-placing from stock is free.
  assert.ok(place(world, null, b, 0n, moved));
  assert.equal(world.decorationOwned.mahjongParlor, 1n);
  assert.deepEqual(decorationQuote(world, 'mahjongParlor'), { cost: 0n, stock: 1n });
  assert.equal(decorationAtLimit('mahjongParlor', countDecorations(world.decorations)), false);

  assert.ok(place(world, 'mahjongParlor', c, 0n, null, 3));
  assert.equal(world.decorationShells, 1500n);
  assert.equal(world.decorationOwned.mahjongParlor, 1n);
  assert.deepEqual(world.decorations.at(-1), { kind: 'mahjongParlor', ...c, turn: 3, instanceId: 2 });

  // Ownership and placement survive a farm sale and save round-trip.
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  const sold = reload(world);
  assert.equal(sold.decorationOwned.mahjongParlor, 1n);
  assert.equal(sold.decorationShells, 1500n);
  assert.deepEqual(sold.decorations.at(-1), { kind: 'mahjongParlor', ...c, turn: 3, instanceId: 2 });
  assert.equal(decorationAtLimit('mahjongParlor', countDecorations(sold.decorations)), true);
});
