import assert from 'node:assert/strict'
import { test } from 'node:test'
import { productionTotals, recordProduction, trackProduction } from '../src/game/production-notices.ts'

test('a projection and a save replay the same completion without doubling its quantity', () => {
  const source = {}, projection = {}, save = {}, next = {}
  recordProduction(source, 'C', 0, 'C01', 42n)
  assert.equal(productionTotals(source), undefined)
  for (const draft of [projection, save]) {
    trackProduction(source, draft)
    recordProduction(draft, 'C', 0, 'C01', 2n)
  }
  assert.deepEqual(productionTotals(projection), productionTotals(save))
  trackProduction(save, next)
  recordProduction(next, 'C', 0, 'C01', 3n)
  recordProduction(next, 'C', 1, 'C01', 4n)
  assert.equal(productionTotals(next).get('C0').amount, 5n)
  assert.equal(productionTotals(next).get('C1').amount, 4n)
  assert.equal(productionTotals(save).get('C0').amount, 2n)
  recordProduction(next, 'C', 0, 'C05', 1n)
  assert.deepEqual(productionTotals(next).get('C0'), { id: 'C05', amount: 1n })
  assert.deepEqual(next, {})
})
