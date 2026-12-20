import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PassageBook } from '../src/harbor/passage-book.ts'
import { harborRoutine } from '../src/harbor/routine.ts'
import { planInspection } from '../src/harbor/inspection-trip.ts'

const lines = [{ kind:'C', index:0, x:-160, z:-378, turn:2 }]

test('reservations reproduce the sampled walk, including quiet time at a board', () => {
  const trip = planInspection('field', lines, 51, 2, min => min)
  const { points } = trip
  assert.equal(trip.lineVisits.length,1)
  const [visit] = trip.lineVisits
  assert.equal(visit.role,'inspection')
  assert.deepEqual(visit.line,lines[0])
  assert.ok(visit.from>points[0].at && visit.to<points.at(-1).at)
  assert.equal(points[0].at, 51)
  assert.equal(points.at(-1).at, 51 + trip.duration)
  let stationary = 0
  for (let i=1; i<points.length; i++) {
    const a=points[i-1], b=points[i]
    assert.ok(b.at > a.at)
    const pose=trip.sample((a.at+b.at)/2, lines)
    assert.ok(Math.abs(pose.x-12-(a.x+b.x)/2) < 1e-8)
    assert.ok(Math.abs(pose.z+20-(a.z+b.z)/2) < 1e-8)
    if (pose.action === 'inspection') {
      assert.ok(visit.from<=a.at && visit.to>=b.at)
      assert.equal(a.x, b.x)
      assert.equal(a.z, b.z)
      stationary += b.at-a.at
    }
  }
  assert.ok(Math.abs(stationary-120) < 1e-8)
})

class Recorder extends PassageBook {
  tries=[]
  walkDelay(points, ignore, lineVisits) {
    this.tries.push(points)
    return super.walkDelay(points, ignore, lineVisits)
  }
  set(owner, points, drives, lineVisits) {
    if (owner === 'field') {
      this.reserved=points
      this.visits=lineVisits
    }
    super.set(owner, points, drives, lineVisits)
  }
  remove(owner) {
    if (owner === 'field') this.reserved=undefined
    super.remove(owner)
  }
}

// Compressed shifts have only one outing. Find one that selects inspection,
// independent of the random branch used to align an ordinary return.
const clock = t => ({ dayKey:Math.floor(t/240), second:t%240*360, rate:360 })
function departure() {
  for (let seed=0; seed<32; seed++) {
    const book=new Recorder()
    harborRoutine('field', seed, book)(clock(190), false, 190, lines)
    if (book.reserved) return { seed, at:book.reserved[0].at, visit:book.visits[0] }
  }
  assert.fail('no inspection in sample shifts')
}

test('an earlier visitor defers the field inspection even with no pedestrian obstruction', () => {
  const { seed, at, visit }=departure()
  const book=new Recorder()
  const visitor={role:'visitor',line:{...lines[0]},from:visit.from-58,to:visit.from+2}
  book.set('visitor',[],[],[visitor])
  const sample=harborRoutine('field', seed, book)
  sample(clock(at), false, at, lines)
  assert.ok(book.tries.length>1)
  assert.ok(book.reserved[0].at>at)
  const [later]=book.visits
  assert.deepEqual(later.line,visit.line)
  assert.ok(later.from>=visitor.to)
  assert.equal(book.walkDelay(book.reserved,'field',book.visits),0)
  const probe={...later,role:'visitor'}
  assert.equal(book.lineAvailable(probe),false)
  const home=book.reserved.at(-1).at+1
  sample(clock(home), false, home, [])
  assert.ok(book.lineAvailable(probe))
})

test('a blocked crossing defers departure indoors and the booking survives midnight', () => {
  const { seed, at }=departure()
  const book=new Recorder()
  book.set('visitor', [{x:-20,z:10,at}, {x:-20,z:10,at:at+24}])
  const sample=harborRoutine('field', seed, book)
  const waiting=sample(clock(at), false, at, lines)
  assert.equal(waiting.door, 0)
  assert.equal(waiting.pose, undefined)
  const walk=book.reserved
  assert.ok(walk && walk[0].at > at)
  assert.ok(book.tries.length > 1)
  assert.equal(book.walkDelay(walk, 'field'), 0)
  assert.equal(sample(clock(walk[0].at), false, walk[0].at, lines).door, 1)
  sample(clock(241), false, 241, lines)
  assert.equal(book.reserved, walk)
  const home=walk.at(-1).at+1
  sample(clock(home), false, home, [])
  assert.equal(book.reserved, undefined)
})

test('a rate reset releases the old walk and an occupied demo point cannot defer forever', () => {
  const { seed, at }=departure()
  const book=new Recorder()
  const sample=harborRoutine('field', seed, book)
  sample(clock(at), false, at, lines)
  assert.ok(book.reserved)
  sample({ ...clock(at), rate:1 }, false, at, [])
  assert.equal(book.reserved, undefined)
  book.set('demo', [{x:-20,z:10,at}, {x:-20,z:10,at:Number.MAX_SAFE_INTEGER}])
  sample(clock(at), false, at, lines)
  assert.equal(book.reserved, undefined)
})
