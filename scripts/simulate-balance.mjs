import assert from 'node:assert/strict';
import { catalog, farmSaleOffer, newWorld, productionDurationMs } from '../src/game/world.ts';
const { items, research, initial } = catalog;

function reachable() {
  const complete = new Set(initial);
  let size = 0;
  while (size !== complete.size) {
    size = complete.size;
    for (const [id, node] of Object.entries(research)) {
      if (node.requires.every((dependency) => complete.has(dependency))) {
        complete.add(id);
      }
    }
  }
  return complete;
}

const reachableItems = reachable();
assert.equal(reachableItems.size, Object.keys(items).length);
console.log(JSON.stringify({ reachable: reachableItems.size }));

for (const [id, baseSeconds, output] of [
  ['I100', 2954, '3'], ['I108', 845, '3'], ['I127', 1085, '2'],
  ['P160', 7436, '1'], ['P169', 15246, '1'], ['PT50', 7623, '1'],
]) {
  const item = items[id];
  const inputValue = Object.entries(item.inputs).reduce((sum, [input, count]) =>
    sum + BigInt(items[input].price) * BigInt(count), 0n);
  assert.equal(item.durationMs, baseSeconds * 1000);
  assert.equal(item.output, output);
  const speedKey = item.kind.startsWith('I') ? 'processorSpeed' : 'refinerySpeed';
  const durationAt = (level) => productionDurationMs({ ...newWorld(0), tech: { [speedKey]: level } }, id);
  assert.equal(durationAt(5), Math.ceil(item.durationMs * 10000 / 11000));
  assert.equal(durationAt(50), Math.ceil(item.durationMs / 2));
  console.log(JSON.stringify({ id, baseSeconds, upgradedSeconds: durationAt(50) / 1000,
    batchesPerHour: [0, 50].map((level) => 3600000 / durationAt(level)),
    margin: (BigInt(item.price) * BigInt(item.output) - inputValue).toString() }));
}

function researchPoints(productionValue, appraisalLevel) {
  return farmSaleOffer({ ...newWorld(0), productionValue, tech: { appraisal: appraisalLevel } }).reward;
}
assert.deepEqual([0, 2, 5].map((level) => researchPoints(31000n, level)), [5n, 7n, 10n]);
assert.deepEqual([3264n, 6120n].map((value) => researchPoints(value, 0)), [2n, 2n]);
assert.equal(researchPoints(1000000n, 5), 18n);

assert.equal(researchPoints(620n, 2), 0n);
assert.equal(researchPoints(999n, 5), 0n);
assert.equal(researchPoints(1000n, 0), 1n);
