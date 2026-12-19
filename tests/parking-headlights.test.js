import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { AdditiveBlending, Box3, OrthographicCamera, Triangle, Vector3 } from 'three'
import { createServer } from 'vite'
import { apron, bayOffset, parkingHeight } from '../src/harbor/parking-apron.ts'
import { boardWidth } from '../src/harbor/plot-grid.ts'

const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)
let server, ParkingVisits, PassageBook, trafficCar, parkingDrive, nextDriveTime
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ PassageBook } = await server.ssrLoadModule('/src/harbor/passage-book.ts'))
  ;({ trafficCar } = await server.ssrLoadModule('/src/harbor/traffic-cars.ts'))
  ;({ parkingDrive, nextDriveTime } = await server.ssrLoadModule('/src/harbor/parking-drive.ts'))
})
after(async () => { await server?.close() })

const half = boardWidth/2, eps = 1e-5
const interior = new Box3(new Vector3(-half+eps,-1,-half+eps),new Vector3(half-eps,1,half-eps))
const close = (a,b) => assert.ok(Math.abs(a-b)<eps,`${a} != ${b}`)
function headlights(root) {
  const beams = root.children.filter(node => node.material?.isShaderMaterial)
  assert.equal(beams.length,1)
  const [beam] = beams
  assert.equal(beam.material.depthTest,true)
  assert.equal(beam.material.depthWrite,false)
  assert.equal(beam.material.blending,AdditiveBlending)
  return beam
}

// Read the triangles actually submitted for this pose, including the car's
// motion over the curb. Transform XZ to the lot's axes and keep world Y.
function checkProjection(beam,lot) {
  assert.ok(beam.visible && beam.material.uniforms.strength.value>0)
  beam.updateWorldMatrix(true,false)
  const {x,z,dx,dz} = apron(lot)
  const {attributes:{position,uv},drawRange:{start,count}} = beam.geometry
  assert.ok(count>0 && count%3===0 && start+count<=position.count)
  function vertex(i) {
    const p = new Vector3().fromBufferAttribute(position,i)
    close(uv.getX(i),.5+p.x/3.25)
    close(uv.getY(i),.5-p.z/3.5)
    assert.ok(Math.abs(p.x)<=3.25/2+eps && Math.abs(p.z)<=3.5/2+eps)
    p.applyMatrix4(beam.matrixWorld)
    return p.set((p.x-x)*dz-(p.z-z)*dx,p.y,(p.x-x)*dx+(p.z-z)*dz)
  }
  let area = 0, deck = 0
  for (let i=start;i<start+count;i+=3) {
    const face = new Triangle(vertex(i),vertex(i+1),vertex(i+2))
    const {a,b,c} = face
    close(a.y,b.y)
    close(a.y,c.y)
    const size = face.getArea()
    // A grazing edge can collapse when uploaded as Float32 vertices.
    if (size<1e-7) continue
    assert.ok(face.getNormal(new Vector3()).y>0)
    area += size
    if (face.intersectsBox(interior)) {
      for (const p of [a,b,c]) {
        assert.ok(Math.abs(p.x)<=half+eps && Math.abs(p.z)<=half+eps)
        close(p.y,.22+.045)
      }
      deck += size
    } else {
      const p = face.getMidpoint(new Vector3())
      if (Math.abs(p.x)<half && p.z>half && p.z<7.5) close(p.y,parkingHeight(p.z)+.045)
    }
  }
  close(area,3.25*3.5)
  return deck>eps && area-deck>eps
}

function dark(beam) {
  assert.equal(beam.visible,false)
  assert.equal(beam.material.uniforms.strength.value,0)
}

const lots = [
  {x:160,z:-114,turn:0}, {x:160,z:-98,turn:1},
  {x:128,z:-59,turn:2}, {x:8,z:-154,turn:3},
]
for (const lot of lots) test(`parking headlights follow both surfaces through turn ${lot.turn}, both bays`, () => {
  const book = new class extends PassageBook {
    set(owner,walk,drives) {
      super.set(owner,walk,drives)
      this.drives = drives
    }
  }()
  const visits = new ParkingVisits(() => .125,book)
  visits.index([lot],[{...lot,kind:'parking'}])
  const road = trafficCar(0), regular = headlights(road.root)
  road.update(0,1)
  const original = regular.geometry.attributes.position.array.slice()
  const {x,z,dx,dz} = apron(lot)
  let ready = 14
  for (const bay of [0,1]) {
    const start = nextDriveTime(parkingDrive(lot,bay,false),ready,[])
    assert.ok(Number.isFinite(start))
    assert.ok(visits.tick(start,20*3600,1,camera,15))
    const [entry,exit] = book.drives
    const car = visits.root.children[0], beam = headlights(car)
    assert.notEqual(beam.geometry,regular.geometry)
    const front = car.children.find(node => node.isGroup && node.position.x>0)
    // Close dispatch after the first departure to isolate one actual visit.
    const tick = (t,night=1) => assert.ok(visits.tick(t,23*3600,night,camera,15))
    for (const leg of [entry,exit]) {
      let splitOnBend = false
      for (let age=0;age<leg.drive.duration;age+=.1) {
        const p = leg.drive.sample(age)
        if (Math.hypot(p.x-x,p.z-z)>10) continue
        const t = leg.start+age
        tick(t)
        const split = checkProjection(beam,lot)
        const axle = front.getWorldPosition(new Vector3())
        const outside = (axle.x-x)*dx+(axle.z-z)*dz>half
        if (split && outside && Math.abs(Math.sin(2*car.rotation.y))>.01) {
          if (!splitOnBend) {
            tick(t,0)
            dark(beam)
          }
          splitOnBend = true
        }
      }
      assert.ok(splitOnBend,`bay ${bay}: no split beam during ${leg===entry?'entry':'reverse'}`)
      if (leg===entry) {
        tick(entry.start+entry.drive.duration+.01)
        close((car.position.x-x)*dz-(car.position.z-z)*dx,bayOffset(bay))
        dark(beam)
      }
    }
    ready = exit.start+exit.drive.duration+1
    assert.equal(visits.tick(ready,23*3600,1,camera,15),false)
  }
  assert.ok(regular.visible && regular.material.uniforms.strength.value>0)
  assert.deepEqual(regular.geometry.attributes.position.array,original)
})
