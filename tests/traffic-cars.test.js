import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { Box3, Matrix4, OrthographicCamera, Vector3 } from 'three'
import { createServer } from 'vite'

let server, cars, roadCount, carHalfLength, carHalfWidth, traffic, period, ParkingVisits, parkingDrive, nextDriveTime
const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)

before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  const { trafficCar, carCount, parkingCarCount } = await server.ssrLoadModule('/src/harbor/traffic-cars.ts')
  ;({ carHalfLength, carHalfWidth } = await server.ssrLoadModule('/src/harbor/inspection-traffic.ts'))
  ;({ traffic } = await server.ssrLoadModule('/src/harbor/traffic.ts'))
  ;({ period } = await server.ssrLoadModule('/src/harbor/traffic-network.ts'))
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ parkingDrive, nextDriveTime } = await server.ssrLoadModule('/src/harbor/parking-drive.ts'))
  roadCount = carCount
  cars = Array.from({length:parkingCarCount}, (_,style) => trafficCar(style))
})
after(async () => { await server?.close() })

// Kit shares each primitive across builds. Compare its instances in body space,
// independent of paint, draw order, the car's world pose and moving wheels.
function bodySignature(root) {
  const body = root.children.find(group => group.position.x===0 &&
    group.children.some(mesh => mesh.material.isMeshStandardMaterial))
  assert.ok(body, 'missing brick body')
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

test('24 road cars and four parking coaches have distinct geometry and fit the traffic envelope', () => {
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

test('scheduled road trips bring all 24 road cars into view and exclude the parking coaches', () => {
  const road = traffic(), seen = new Set()
  for (let cycle=0;cycle<roadCount;cycle++) {
    road.tick(cycle*period,0,camera,15)
    for (const car of road.root.children) if (car.visible) seen.add(car)
  }
  assert.deepEqual(missingStyles(seen),cars.slice(roadCount).map((_,i)=>roadCount+i))
})

test('parking arrivals can use every body', () => {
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
})
