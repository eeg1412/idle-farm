import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parkingTurns } from '../src/game/parking.ts'
import { plots } from '../src/game/production-lines.ts'
import { initialPlot } from '../src/harbor/initial-plot.ts'
import { boardOffset, plotWidth } from '../src/harbor/plot-grid.ts'

const distance = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2
const at = p => ({ cx: p.x + boardOffset, cz: p.z + boardOffset, parcels: [], ornaments: [] })
const roadside = p => parkingTurns(p.x, p.z).length > 0

test('a bare plot beyond the old one-plot penalty wins over a decoration at the camera', () => {
  const near = plots.find(roadside)
  const far = plots.find(p => roadside(p) && distance(p, near) > plotWidth ** 2)
  const map = at(near)
  map.parcels = plots.filter(p => p !== near && p !== far)
  map.ornaments = [{ ...near, kind: 'parking' }]
  for (const kind of ['C', 'bench', 'tavern']) {
    assert.deepEqual(initialPlot(map, [], kind, null, null), far)
  }
  // A remembered line now reserves the only bare plot. A move cannot overwrite.
  assert.deepEqual(initialPlot(map, [far], 'C', null, null), near)
  assert.equal(initialPlot(map, [far], 'bench', null, far), null)
})

test('ties keep plot order and occupancy updates across previews', () => {
  const [a, b] = plots
  const map = at({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2 })
  map.parcels = plots.slice(2)
  assert.deepEqual(initialPlot(map, [], 'C', null, null), a)
  assert.deepEqual(initialPlot(map, [a], 'C', null, null), b)
  map.ornaments = [{ ...b, kind: 'tavern' }, { ...a, kind: 'parking' }]
  assert.deepEqual(initialPlot(map, [], 'C', null, null), a)
  assert.equal(initialPlot(map, [a, b], 'C', null, null), null)
})

test('roadside selection uses the tapped anchor and never replaces the same kind', () => {
  const interior = plots.find(p => !roadside(p))
  const byTap = plots.filter(roadside).sort((a, b) => distance(a, interior) - distance(b, interior))
  const near = byTap[0], far = byTap.at(-1)
  const map = at(far)
  for (const kind of ['parking', 'tavern']) {
    map.ornaments = []
    assert.deepEqual(initialPlot(map, [], kind, null, null), far)
    assert.deepEqual(initialPlot(map, [], kind, interior, null), near)
    map.ornaments = byTap.map(p => ({ ...p, kind }))
    assert.equal(initialPlot(map, [], kind, interior, null), null)
    map.ornaments.at(-1).kind = kind === 'parking' ? 'tavern' : 'parking'
    assert.deepEqual(initialPlot(map, [], kind, interior, null), far)
  }
})
