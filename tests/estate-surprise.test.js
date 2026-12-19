import assert from 'node:assert/strict';
import test from 'node:test';
import { accountRandom } from '../src/game/account-random.ts';
import { canSpawnEstateSurprise, claimEstateSurprise } from '../src/game/estate-surprise.ts';
import { assignFacility, completeIntro, farmSaleOffer, newWorld, sellFarm } from '../src/game/world.ts';
import { decodeWorldRecord, encodeWorldRecord } from '../src/platform/world-save.ts';

const seed = '0123456789abcdef0123456789abcdef';
const initialShells = 9_007_199_254_740_993n;
const reload = world => decodeWorldRecord(encodeWorldRecord(world));

function readyWorld(running) {
  const world = newWorld(new Date(2026, 11, 20, 12).getTime(), seed);
  completeIntro(world);
  world.wallAnchorMs = world.estateSurprise.readyAtMs;
  world.decorationShells = initialShells;
  if (running) assert.ok(assignFacility(world, 'C', 0, 'C01'));
  return world;
}

// Find a reproducible account sequence for each branch without sampling the claim itself.
function sequenceFor(running, kindRoll, shellRoll) {
  for (let sequence = 6; sequence < 512; sequence++) {
    const draw = accountRandom(seed, 'estate-surprise', BigInt(sequence));
    if (draw(running ? 4n : 3n) !== kindRoll) continue;
    if (shellRoll === undefined || draw(3n) === shellRoll) return { sequence, draw };
  }
  assert.fail('Missing seeded crate reward fixture');
}

for (const running of [false, true]) {
  const state = running ? 'one running field' : 'idle lines';
  test(`crate shells with ${state} award exactly one tier and start the normal cooldown`, () => {
    for (const [index, amount] of [50n, 100n, 150n].entries()) {
      const world = readyWorld(running);
      const { sequence, draw } = sequenceFor(running, 2n, BigInt(index));
      world.estateSurprise.sequence = sequence;
      world.dailyTasks = { day: world.estateSurprise.day, tasks: [
        { id: 'dailySurprise', progress: 0, rewarded: false },
      ], bonusRewarded: false };
      const batch = structuredClone(world.facilities.C[0].batch);
      const readyAtMs = world.wallAnchorMs + (600 + Number(draw(301n))) * 1000;
      assert.deepEqual(claimEstateSurprise(world), { ok: true, kind: 'shells', amount });
      assert.equal(world.decorationShells, initialShells + amount);
      assert.equal(world.capsules, 0n);
      assert.equal(world.basicResearchPoints, 0n);
      assert.deepEqual(world.facilities.C[0].batch, batch);
      assert.deepEqual(world.inventory, {});
      assert.equal(world.dailyTasks.tasks[0].progress, 1);
      assert.deepEqual(world.estateSurprise, { day: world.dailyTasks.day, claimed: 1, sequence: sequence + 1, readyAtMs });

      const claimed = structuredClone(world);
      assert.deepEqual(claimEstateSurprise(world), { ok: false });
      assert.deepEqual(world, claimed);
      world.wallAnchorMs = readyAtMs - 1;
      assert.equal(canSpawnEstateSurprise(world), false);
      world.wallAnchorMs++;
      assert.equal(canSpawnEstateSurprise(world), true);
    }
  });

  test(`other crate rewards with ${state} leave shells unchanged`, () => {
    const kinds = running ? ['capsules', 'research', 'progress'] : ['capsules', 'research'];
    for (const kind of kinds) {
      const world = readyWorld(running);
      const roll = { capsules: 0n, research: 1n, progress: 3n }[kind];
      world.estateSurprise.sequence = sequenceFor(running, roll).sequence;
      const reward = claimEstateSurprise(world);
      assert.equal(reward.ok, true);
      assert.equal(reward.kind, kind);
      assert.equal(world.decorationShells, initialShells);
    }
  });
}

test('the sixth shell claim replays from save and stays capped after sale and reload', () => {
  const world = readyWorld(false);
  world.legacyGuideCompleted = true;
  world.estateSurprise.claimed = 5;
  world.estateSurprise.sequence = sequenceFor(false, 2n, 1n).sequence;
  const restored = reload(world);
  assert.deepEqual(claimEstateSurprise(world), { ok: true, kind: 'shells', amount: 100n });
  assert.deepEqual(claimEstateSurprise(restored), { ok: true, kind: 'shells', amount: 100n });
  assert.equal(world.estateSurprise.claimed, 6);
  assert.deepEqual(restored.estateSurprise, world.estateSurprise);
  assert.ok(sellFarm(restored, farmSaleOffer(restored)));
  const sold = reload(restored);
  assert.deepEqual(sold.estateSurprise, world.estateSurprise);
  sold.wallAnchorMs = sold.estateSurprise.readyAtMs;
  assert.equal(canSpawnEstateSurprise(sold), false);
  assert.deepEqual(claimEstateSurprise(sold), { ok: false });
  assert.equal(sold.decorationShells, initialShells + 100n);
  assert.deepEqual(sold.estateSurprise, world.estateSurprise);
});
