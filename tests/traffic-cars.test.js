import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { Box3, Color, Matrix4, OrthographicCamera, Vector3 } from 'three'
import { createServer } from 'vite'

let server, cars, trafficCar, roadCount, carHalfLength, carHalfWidth, traffic, period, trips, ParkingVisits, parkingDrive, nextDriveTime
const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)

before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  const models = await server.ssrLoadModule('/src/harbor/traffic-cars.ts')
  trafficCar = models.trafficCar
  ;({ carHalfLength, carHalfWidth } = await server.ssrLoadModule('/src/harbor/inspection-traffic.ts'))
  ;({ traffic } = await server.ssrLoadModule('/src/harbor/traffic.ts'))
  ;({ period, trips } = await server.ssrLoadModule('/src/harbor/traffic-network.ts'))
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ parkingDrive, nextDriveTime } = await server.ssrLoadModule('/src/harbor/parking-drive.ts'))
  roadCount = models.carCount
  cars = Array.from({length:models.parkingCarCount}, (_,style) => trafficCar(style))
})
after(async () => { await server?.close() })

function brickBody(root) {
  const body = root.children.find(group => group.position.x===0 &&
    group.children.some(mesh => mesh.material.isMeshStandardMaterial))
  assert.ok(body, 'missing brick body')
  return body
}

// Kit shares each primitive across builds. Compare its instances in body space,
// independent of paint, draw order, the car's world pose and moving wheels.
function bodySignature(root) {
  const body = brickBody(root)
  const parts = [], matrix = new Matrix4()
  for (const mesh of body.children) {
    for (let i=0;i<mesh.count;i++) {
      mesh.getMatrixAt(i,matrix)
      parts.push([mesh.geometry.id,...matrix.elements].join(','))
    }
  }
  return parts.sort().join('|')
}

// Include the lenses, tyres and rims. Only the projected road beam is omitted.
// Transform actual vertices so a rotated primitive's empty corners don't count.
function footprint(root, throughX=Infinity) {
  const box = new Box3(), matrix = new Matrix4(), point = new Vector3()
  root.updateMatrixWorld(true)
  root.traverse(mesh => {
    if (!mesh.isInstancedMesh) return
    const vertices = mesh.geometry.getAttribute('position')
    for (let i=0;i<mesh.count;i++) {
      mesh.getMatrixAt(i,matrix)
      matrix.premultiply(mesh.matrixWorld)
      for (let j=0;j<vertices.count;j++) {
        point.fromBufferAttribute(vertices,j).applyMatrix4(matrix)
        if (point.x<=throughX) box.expandByPoint(point)
      }
    }
  })
  return box
}

test('24 cars and four coaches have distinct geometry and fit the traffic envelope', () => {
  assert.equal(roadCount,24)
  assert.equal(cars.length,roadCount+4)
  const styles = new Map()
  for (const [style,{root}] of cars.entries()) {
    const key = bodySignature(root)
    assert.ok(!styles.has(key), `styles ${styles.get(key)} and ${style} have the same body`)
    styles.set(key,style)
    const {min,max} = footprint(root)
    assert.ok(min.x>=-carHalfLength && max.x<=carHalfLength, `style ${style} x: ${min.x}..${max.x}`)
    assert.ok(min.z>=-carHalfWidth && max.z<=carHalfWidth, `style ${style} z: ${min.z}..${max.z}`)
    if (style>=roadCount) {
      assert.ok(max.y+.22<4, `coach ${style} exceeds traffic clearance on the deck`)
      // Lamp centre is 1.525 behind the axle midpoint. Include the brass
      // bezel and check the whole rear strip, covering either outer side.
      const rear = footprint(root,-1.525+.35)
      assert.ok(rear.max.y+.22<3.75-.292, `coach ${style} clips the bay lamp`)
    }
  }
})

test('both axles roll with distance and the headlights, tail lights and beam follow night', () => {
  for (const {root,update} of cars) {
    const axles = root.children.filter(node => node.isGroup && node.position.x!==0)
    const lenses = [], beam = root.children.find(node => node.material?.isShaderMaterial)
    root.traverse(node => {
      if (node.isInstancedMesh && node.material.isMeshPhongMaterial && !node.material.vertexColors) lenses.push(node)
    })
    assert.equal(axles.length,2)
    assert.deepEqual(axles.map(axle=>axle.position.x).sort((a,b)=>a-b),[-1.26,1.26])
    assert.equal(lenses.length,2)
    const lensEnds = new Set(), matrix = new Matrix4()
    for (const lens of lenses) {
      lens.getMatrixAt(0,matrix)
      lensEnds.add(Math.sign(matrix.elements[12]))
    }
    assert.deepEqual(lensEnds,new Set([-1,1]))
    update(.49,1)
    for (const axle of axles) {
      assert.equal(axle.rotation.z,-1)
      const {min,max} = footprint(axle)
      assert.ok(min.z<-.9 && max.z>.9, 'wheels on both sides of the axle')
    }
    for (const lens of lenses) {
      assert.equal(lens.count,2)
      assert.ok(lens.material.emissiveIntensity>0)
    }
    assert.ok(beam.visible && beam.material.uniforms.strength.value>0)
    update(0,0)
    for (const axle of axles) assert.ok(axle.rotation.z===0)
    for (const lens of lenses) assert.equal(lens.material.emissiveIntensity,0)
    assert.equal(beam.visible,false)
    assert.equal(beam.material.uniforms.strength.value,0)
  }
})

function missingStyles(roots) {
  const seen = new Set(Array.from(roots,bodySignature))
  return cars.flatMap(({root},style) => seen.has(bodySignature(root)) ? [] : [style])
}

// Sample an exposed painted fender shared by all chassis. Cache the instance
// location, but read its actual colour again after each use of a pooled car.
function fender(root) {
  const matrix = new Matrix4(), color = new Color()
  for (const mesh of brickBody(root).children) {
    for (let i=0;i<mesh.count;i++) {
      mesh.getMatrixAt(i,matrix)
      if (Math.abs(matrix.elements[12]-1.26)<.001 && Math.abs(matrix.elements[14]-1.04)<.001) {
        return {
          mesh,
          paint() {
            mesh.getColorAt(i,color)
            return color.getHex()
          }
        }
      }
    }
  }
  assert.fail('missing painted fender')
}

test('each body can change paint and return to its original finish without recolouring a sibling', () => {
  for (const [style,sibling] of cars.entries()) {
    const car = trafficCar(style), {mesh,paint} = fender(car.root), other = fender(sibling.root)
    const original = other.paint()
    let restore, variant, changed
    for (let seed=0;seed<512 && (restore===undefined || variant===undefined);seed++) {
      car.setSkin(seed)
      if (paint()===original) restore = seed
      else {
        variant = seed
        changed = paint()
        assert.equal(other.paint(),original)
      }
    }
    assert.notEqual(restore,undefined,`style ${style} missing original paint`)
    assert.notEqual(variant,undefined,`style ${style} missing alternate paint`)
    car.setSkin(restore)
    assert.equal(paint(),original)
    const version = mesh.instanceColor.version
    car.setSkin(variant)
    assert.equal(paint(),changed)
    assert.ok(mesh.instanceColor.version>version,'paint change must request a GPU upload')
    assert.equal(other.paint(),original)
  }
})

test('scheduled road trips vary paint on all 24 cars and four occasional coaches', () => {
  const road = traffic(0x751a), fleet = new Map()
  const styles = new Map(cars.map(({root},style) => [bodySignature(root),style]))
  const paints = cars.map(() => new Set())
  let coaches = 0, total = 0
  for (let cycle=0;cycle<192;cycle++) {
    road.tick(cycle*period,0,camera,15)
    for (const car of road.root.children) if (car.visible) {
      if (!fleet.has(car)) {
        const style = styles.get(bodySignature(car))
        assert.notEqual(style,undefined)
        fleet.set(car,{style,paint:fender(car).paint})
      }
      const {style,paint} = fleet.get(car)
      paints[style].add(paint())
      if (style>=roadCount) coaches++
      total++
    }
  }
  for (const [style,seen] of paints.entries()) assert.ok(seen.size>1,`style ${style} observed ${seen.size} paints`)
  assert.ok(coaches<total/4,`coaches dominate road traffic: ${coaches}/${total}`)
})

test('a trip retains its seeded appearance across motion, night and leaving the view', () => {
  const away = camera.clone()
  away.position.x = 2000
  away.updateMatrixWorld()
  const {route,at} = trips[0]
  function sample(seed) {
    const road = traffic(seed)
    function appearance(seconds) {
      road.tick(seconds,seconds===0 ? 0 : 1,camera,15,undefined,at)
      const p = {}
      route.sample(route.center+seconds,p)
      const car = road.root.children.find(c => c.visible && Math.hypot(c.position.x-p.x,c.position.z-p.z)<.001)
      assert.ok(car,'missing scheduled trip')
      return [bodySignature(car),fender(car).paint()]
    }
    const start = appearance(0)
    assert.equal(road.tick(.5,0,away,15),false)
    assert.deepEqual(appearance(1),start)
    return start
  }
  const sequence = () => Array.from({length:6},(_,seed) => sample(seed))
  const first = sequence()
  assert.deepEqual(sequence(),first)
  assert.ok(new Set(first.map(([body]) => body)).size>1)
})

test('parking arrivals can use every body and alternate paint', () => {
  const lot = { x:160, z:-98, turn:1, kind:'parking' }
  // Six production kinds and four decorations qualify this lot for coaches.
  const sights = ['C','L','F','M','I','P','lamp','bench','fountain','statue']
    .map((kind,i) => ({kind,x:152-8*(i%4),z:-98+8*Math.floor(i/4),turn:i%4,
      ...(i<6 ? {index:0} : {instanceId:i})}))
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  assert.ok(Number.isFinite(start))
  const seen = new Set()
  // Consecutive session seeds sample the first reservation at the same
  // traffic slot, without replaying hours of walks and parking manoeuvres.
  for (let seed=0;seed<cars.length;seed++) {
    const visits = new ParkingVisits(() => seed/2**32)
    visits.index([lot],[lot,...sights])
    assert.ok(visits.tick(start,6*3600,1,camera,15))
    for (const car of visits.root.children) if (car.visible && car.name!=='visitor') seen.add(car)
  }
  assert.deepEqual(missingStyles(seen),[])
  const originals = new Map(cars.map(({root}) => [bodySignature(root),fender(root).paint()]))
  assert.ok([...seen].some(root => fender(root).paint()!==originals.get(bodySignature(root))),
    'all parking arrivals kept their default paint')
})
