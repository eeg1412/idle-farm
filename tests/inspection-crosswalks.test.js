import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addresses } from '../src/harbor/addresses.ts'
import { inspectionStop } from '../src/harbor/inspection-paths.ts'
import { inspectionKind, planInspection } from '../src/harbor/inspection-trip.ts'
import { crosswalks } from '../src/harbor/production-roads.ts'
import { roadStudMask } from '../src/harbor/road-studs.ts'

test('all six inspectors use crossings on departure, between distant plots and on return', () => {
  const { left, top, width, data } = roadStudMask()
  const walks = crosswalks()
  const roles = ['field', 'livestock', 'fish', 'mine', 'processing', 'refining']
  for (const id of roles) {
    const [, homeX, homeZ] = addresses.find(([key]) => key === id)
    const kind = inspectionKind(id), side = Math.sign(homeX)
    // Continue past the shifted short-wing road and the bend at -12 on both sides.
    const southWing = id === 'livestock' || id === 'mine'
    const lines = [
      { kind, index: 0, x: -160*side, z: -378, turn: 2 },
      { kind, index: 1, x: 64*side, z: southWing ? 20 : -59, turn: 0 },
    ]
    // Choose both plots in order. At two studs/s each sample advances at most 1/4 stud.
    const trip = planInspection(id, lines, 0, 2, min => min)
    assert.ok(trip && Number.isFinite(trip.duration), id)
    const crossed = [false, false, false]
    let visits = 0, inspecting = false
    for (let t = 0; t < trip.duration; t += .125) {
      const pose = trip.sample(t, lines)
      const x = homeX+pose.x, z = homeZ+pose.z
      if (pose.action === 'inspection' && !inspecting) {
        const stop = inspectionStop(lines[visits++])
        assert.equal(x, stop.x, id)
        assert.equal(z, stop.z, id)
      }
      inspecting = pose.action === 'inspection'
      if (!data[(Math.floor(z)-top)*width + Math.floor(x)-left]) continue
      assert.ok(pose.walk > 0, `${id} stopped on the road at ${x},${z}`)
      // The south houses open onto the near edge of the waterfront road.
      if (homeZ === 20 && Math.abs(x) < 48 && Math.abs(x-homeX) < 10 && z >= 26 && z <= 26.75) continue
      const onCrossing = walks.some(w => w.horizontal
        ? x === w.x && Math.abs(z-w.z) <= w.width/2+.15
        : z === w.z && Math.abs(x-w.x) <= w.width/2)
      assert.ok(onCrossing, `${id} off crossing at ${x},${z}`)
      crossed[visits] = true
    }
    assert.equal(visits, 2, id)
    assert.deepEqual(crossed, [true, true, true], id)
    const start = trip.sample(0, lines), end = trip.sample(trip.duration, lines)
    assert.deepEqual([end.x, end.z], [start.x, start.z], id)
  }
})
