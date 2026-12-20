import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { OrthographicCamera } from 'three'
import { createServer } from 'vite'

let server, ParkingVisits, PassageBook, parkingDrive, nextDriveTime
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ PassageBook } = await server.ssrLoadModule('/src/harbor/passage-book.ts'))
  ;({ parkingDrive, nextDriveTime } = await server.ssrLoadModule('/src/harbor/parking-drive.ts'))
})
after(async () => { await server?.close() })

const lot = {kind:'parking',x:160,z:-98,turn:1,instanceId:1}
const place = {kind:'lamp',x:144,z:-98,turn:1}
const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)
const closes = 23*3600
const close = (a,b) => assert.ok(Math.abs(a-b)<1e-6,`${a} != ${b}`)

function reserve() {
  const book = new PassageBook()
  const visits = new ParkingVisits(() => .125,book)
  visits.index([lot],[lot,place])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  assert.ok(visits.tick(start,closes-1,1,camera,15))
  const [visit] = visits.active
  assert.equal(visit.passengers.length,1)
  const [owner] = visit.passengers
  const walk = owner.walk.route.points
  assert.ok(book.walkDelay(walk)>0)
  assert.equal(book.walkDelay(walk,owner),0)
  // Only the original visit may appear, even after cancelling a selection.
  const tick = t => visits.tick(t,closes,1,camera,15)
  return {visits,book,tick,owner,walk,entry:visit.entry}
}

function checkOpacity(root,alpha) {
  assert.ok(root.visible && root.parent)
  const materials = new Set()
  root.traverseVisible(({material}) => {
    if (material?.isMeshPhongMaterial || material?.isMeshStandardMaterial) materials.add(material)
  })
  assert.ok(materials.size)
  for (const material of materials) {
    close(material.opacity,alpha)
    if (alpha<1) assert.ok(material.transparent)
  }
}

function finished(visits,book,walk) {
  assert.equal(visits.selectionOpacity(lot),0)
  assert.equal(visits.root.visible,false)
  assert.equal(visits.root.children.length,0)
  assert.equal(visits.flashes.length,0)
  assert.equal(book.walkDelay(walk),0)
}

test('removing the last lot fades the walking visitor and parked car while preserving the booked path', () => {
  const {visits,book,tick,owner,walk} = reserve()
  const leg = walk.find((a,i) => {
    const b = walk[i+1]
    return b && b.at-a.at>.7 && (b.x!==a.x || b.z!==a.z) &&
      owner.walk.route.sample(a.at+.05-owner.walk.start).opacity===1
  })
  assert.ok(leg)
  assert.ok(tick(leg.at+.05))
  const person = owner.person.root, car = owner.visit.car.root
  const origin = person.position.clone(), parked = car.position.clone()
  visits.index([],[place])
  assert.equal(visits.selectionOpacity(lot),1)
  const start = leg.at+.1
  for (const [dt,alpha] of [[0,1],[.1125,.84375],[.225,.5],[.3375,.15625]]) {
    // Later layout updates must not restart a committed fade.
    visits.index([],[place])
    assert.ok(tick(start+dt))
    close(visits.selectionOpacity(lot),alpha)
    const pose = owner.walk.route.sample(start+dt-owner.walk.start)
    close(person.position.x,pose.x)
    close(person.position.z,pose.z)
    assert.ok(person.position.distanceTo(origin)>0)
    assert.ok(car.position.distanceTo(parked)<1e-6)
    checkOpacity(person,alpha*pose.opacity)
    checkOpacity(car,alpha)
    assert.ok(book.walkDelay([{x:pose.x,z:pose.z,at:start+dt}])>0)
  }
  assert.ok(tick(start+.449))
  assert.ok(book.walkDelay(walk)>0)
  assert.equal(tick(start+.451),false)
  finished(visits,book,walk)
})

test('removal during disembarking fades from the last visible opacity without finishing the fade-in', () => {
  const {visits,book,tick,owner,walk} = reserve()
  const normal = reserve()
  const t = walk[0].at+.1
  assert.ok(tick(t) && normal.tick(t))
  const initial = owner.walk.route.sample(t-owner.walk.start).opacity
  assert.ok(initial>0 && initial<1)
  const person = owner.person.root, other = normal.owner.person.root
  checkOpacity(person,initial)
  checkOpacity(other,initial)
  visits.index([],[place])

  // The next frame is later on the door animation, even at fade age 0.
  const start = t+.05
  for (const [dt,alpha] of [[0,1],[.1125,.84375],[.225,.5],[.3375,.15625]]) {
    assert.ok(tick(start+dt) && normal.tick(start+dt))
    const natural = normal.owner.walk.route.sample(start+dt-normal.owner.walk.start).opacity
    assert.ok(natural>initial)
    checkOpacity(other,natural)
    checkOpacity(person,initial*alpha)
  }
  assert.equal(tick(start+.451),false)
  finished(visits,book,walk)

  const boarding = normal.walk.at(-1).at-.1
  assert.ok(normal.tick(boarding))
  const returning = normal.owner.walk.route.sample(boarding-normal.owner.walk.start).opacity
  assert.ok(returning>0 && returning<1)
  checkOpacity(other,returning)
  normal.visits.index([],[])
})

for (const action of ['move','replace']) test(`committed ${action} fades the moving car and headlight beam`, () => {
  const {visits,book,tick,owner,entry,walk} = reserve()
  const now = entry.start+entry.drive.duration-1
  assert.ok(tick(now))
  const car = owner.visit.car.root
  const beam = car.children.find(node => node.material?.isShaderMaterial)
  const strength = beam.material.uniforms.strength.value
  assert.ok(beam.visible && strength>0)
  // A second instance of the same style exposes changes to shared materials.
  const other = reserve()
  assert.ok(other.tick(now))
  const target = action==='replace' ? {...lot,instanceId:2} : {...lot,z:-154}
  visits.index([target],[target,place])
  assert.ok(tick(now))
  close(visits.selectionOpacity(lot),1)
  assert.ok(tick(now+.1125))
  visits.index([target],[target,place])
  assert.ok(tick(now+.225))
  close(visits.selectionOpacity(lot),.5)
  const expected = entry.drive.sample(now+.225-entry.start)
  close(car.position.x,expected.x)
  close(car.position.z,expected.z)
  checkOpacity(car,.5)
  assert.ok(beam.visible)
  close(beam.material.uniforms.strength.value,strength*.5)
  const probe = [{x:expected.x,z:expected.z,at:now+.225}]
  assert.ok(book.walkDelay(probe)>0)
  assert.equal(book.walkDelay(probe,owner.visit),0)
  checkOpacity(other.owner.visit.car.root,1)
  assert.equal(other.visits.selectionOpacity(lot),0)
  assert.equal(tick(now+.451),false)
  finished(visits,book,walk)
  assert.equal(book.walkDelay(probe),0)
  other.visits.index([],[])
})

test('an active shutter flash dims after removal, then ends on its original schedule', () => {
  const {visits,tick,owner,walk,book} = reserve()
  const shot = walk.find((a,i) => {
    const b = walk[i+1]
    return b && a.x===b.x && a.z===b.z && owner.walk.route.sample((a.at+b.at)/2-owner.walk.start).photo
  })
  assert.ok(shot)
  // The existing flash holds peak intensity from shutter +.02 to +.06.
  const t = shot.at+.95+.02
  assert.ok(tick(t))
  const [light] = visits.flashes
  const peak = light.intensity
  assert.ok(peak>0)
  visits.index([],[place])
  assert.ok(tick(t))
  assert.ok(tick(t+.04))
  assert.equal(visits.flashes[0],light)
  assert.ok(light.intensity>0 && light.intensity<peak)
  close(light.intensity,peak*visits.selectionOpacity(lot))
  assert.ok(tick(t+.3))
  assert.equal(light.intensity,0)
  assert.equal(visits.flashes.length,0)
  assert.equal(tick(t+.451),false)
  finished(visits,book,walk)
})

test('a layout refresh with the same parking instance keeps the trip and reservations', () => {
  const {visits,book,tick,walk,owner} = reserve()
  const now = walk[0].at+.1
  assert.ok(tick(now))
  const same = {...lot}
  visits.index([same],[same,place])
  assert.equal(visits.selectionOpacity(lot),0)
  assert.ok(tick(now+.451))
  assert.equal(visits.active[0],owner.visit)
  checkOpacity(owner.visit.car.root,1)
  assert.ok(book.walkDelay(walk)>0)
})
