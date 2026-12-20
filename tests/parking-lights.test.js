import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { Matrix4, OrthographicCamera, ShaderLib, Vector3, Vector4 } from 'three'
import { createServer } from 'vite'
import { apron, bayOffset, parkedZ } from '../src/harbor/parking-apron.ts'

let server, decorationModel, Assembly, lampCenter, lightLines, previewLamp, bakeLampShadows, gardenLayouts
let ParkingVisits, PassageBook, parkingDrive, nextDriveTime
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  const load = name => server.ssrLoadModule('/src/harbor/'+name+'.ts')
  ;({ decorationModel } = await load('decorations'))
  ;({ Assembly } = await load('batches'))
  ;({ lampCenter, lightLines, previewLamp } = await load('line-light'))
  ;({ bakeLampShadows, gardenLayouts } = await load('lamp-shadows'))
  ;({ ParkingVisits } = await load('parking-visits'))
  ;({ PassageBook } = await load('passage-book'))
  ;({ parkingDrive, nextDriveTime } = await load('parking-drive'))
})
after(async () => { await server?.close() })

function model(t,view,kind='parking') {
  const rig = decorationModel(kind,0,{},view)
  t.after(() => rig.dispose())
  return rig.root
}

function instances(root,accept) {
  const points = []
  root.updateMatrixWorld(true)
  root.traverseVisible(mesh => {
    if (!mesh.isInstancedMesh || !accept(mesh)) return
    const matrix = new Matrix4()
    for (let i=0;i<mesh.count;i++) {
      mesh.getMatrixAt(i,matrix)
      points.push(new Vector3().setFromMatrixPosition(matrix.premultiply(mesh.matrixWorld)))
    }
  })
  return points.sort((a,b) => a.x-b.x)
}
const halo = mesh => mesh.material.uniforms?.intensity !== undefined
// The arms project 1.2 studs from the posts at -3.1, toward the parked cars.
const expectedLampZ = -1.9
const close = (a,b) => assert.ok(a.clone().sub(b).length()<1e-5, `${a.toArray()} != ${b.toArray()}`)

// Inspect the actual material bindings without compiling GLSL in a WebGL context.
function uniforms(root) {
  const materials = new Set()
  root.traverseVisible(mesh => {
    if (mesh.material?.isMeshStandardMaterial || mesh.material?.isMeshPhongMaterial) materials.add(mesh.material)
  })
  return Array.from(materials, material => {
    const shader = { ...(material.isMeshStandardMaterial ? ShaderLib.standard : ShaderLib.phong), uniforms:{} }
    material.onBeforeCompile(shader)
    return shader.uniforms
  })
}

test('paired P-sign lamps and both work lamps follow night on the map and preview only', t => {
  t.after(() => lightLines(0))
  const roots = ['map','preview','card'].map(view => model(t,view))
  const card = roots[2]
  previewLamp(roots[1])
  assert.equal(lampCenter(card),undefined)
  for (const night of [1,0]) {
    lightLines(night)
    for (const root of roots) {
      const lit = root!==card && night===1
      const sign = instances(root,mesh => mesh.name==='line-sign-lamp')
      const bulbs = instances(root,mesh => mesh.name!=='line-sign-lamp' &&
        mesh.material.isMeshPhongMaterial && !mesh.material.vertexColors)
      const glows = instances(root,halo)
      assert.equal(sign.length,2)
      assert.equal(bulbs.length,2)
      assert.equal(glows.length,root===card ? 0 : 2)
      for (const i of [0,1]) {
        close(sign[i],new Vector3(i ? .62 : -.62,3.34,-2.71))
        close(bulbs[i],new Vector3(i ? 2 : -2,3.72,expectedLampZ))
        if (root!==card) close(glows[i],new Vector3(i ? 2 : -2,3.71,expectedLampZ))
      }
      root.traverseVisible(mesh => {
        const mat = mesh.material
        if (mat?.isMeshPhongMaterial && !mat.vertexColors) assert.equal(mat.emissiveIntensity>0,lit)
        if (mat && halo(mesh)) assert.equal(mat.visible && mat.uniforms.intensity.value>0,lit)
      })
      const faces = uniforms(root).filter(u => u.signPower)
      assert.equal(faces.length,root===card ? 0 : 1)
      for (const face of faces) assert.equal(face.signPower.value>0,lit)
    }
  }
})

test('parking lamps bake separate depth faces while the adjacent garden keeps a single light', t => {
  const lot = model(t,'map'), garden = model(t,'map','farmField')
  const centers = [...instances(lot,halo), ...instances(garden,halo)]
  assert.equal(centers.length,3)
  assert.equal(lampCenter(garden).w,gardenLayouts.emptyField*4)
  close(centers[2],new Vector3().copy(lampCenter(garden)))
  let target
  const faces = centers.map(() => [])
  bakeLampShadows({
    shadowMap:{enabled:true}, getRenderTarget:() => target, setRenderTarget:value => { target=value },
    render(stage,camera) {
      assert.ok(stage.children.length)
      const index = centers.findIndex(p => p.distanceTo(camera.position)<1e-5)
      assert.ok(index>=0)
      faces[index].push(target.viewport.clone())
    },
  })
  const all = []
  for (const views of faces) {
    assert.equal(views.length,5)
    for (const v of views) {
      assert.ok(v.z>0 && v.w>0)
      for (const u of all) {
        assert.ok(v.x>=u.x+u.z || u.x>=v.x+v.z || v.y>=u.y+u.w || u.y>=v.y+v.w)
      }
      all.push(v)
    }
  }
})

const lots = [
  {x:160,z:-114,turn:0}, {x:160,z:-98,turn:1},
  {x:128,z:-59,turn:2}, {x:8,z:-154,turn:3},
]
const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)
for (const lot of lots) test(`turn ${lot.turn}: pavement, preview and both parked cars share the rotated lamp pair`, t => {
  lightLines(1)
  t.after(() => lightLines(0))
  const {x,z,dx,dz} = apron(lot)
  const center = new Vector4(x+expectedLampZ*dx,3.71,z+expectedLampZ*dz,gardenLayouts.parking*4+lot.turn)
  const map = model(t,'map'), preview = model(t,'preview')
  for (const root of [map,preview]) {
    root.position.set(x,0,z)
    root.rotation.y = lot.turn*Math.PI/2
  }
  const batch = new Assembly()
  t.after(() => { batch.fixed.release(); batch.moving.release() })
  batch.begin()
  batch.add(map,3)
  batch.finish()
  batch.animate()
  const lights = instances(batch.moving.root,halo)
  assert.equal(lights.length,2)
  const receivers = batch.fixed.root.children.filter(mesh => mesh.geometry?.attributes.workPosition)
  assert.ok(receivers.length)
  for (const mesh of receivers) {
    const attr = mesh.geometry.attributes.workPosition
    for (let i=0;i<mesh.count;i++) close(new Vector4().fromBufferAttribute(attr,i),center)
  }
  function checkUniforms(root) {
    const bound = uniforms(root).filter(u => u.workPosition)
    assert.ok(bound.length)
    for (const u of bound) {
      close(u.workPosition.value,center)
      assert.ok(u.workPower.value>0)
    }
  }
  previewLamp(preview)
  checkUniforms(preview)

  const book = new class extends PassageBook {
    set(owner,walk,drives) {
      super.set(owner,walk,drives)
      this.drives = drives
    }
  }()
  const visits = new ParkingVisits(() => .125,book)
  visits.index([lot],[{...lot,kind:'parking'}])
  t.after(() => visits.index([],[]))
  let ready = 14
  for (const bay of [0,1]) {
    const start = nextDriveTime(parkingDrive(lot,bay,false),ready,[])
    assert.ok(Number.isFinite(start))
    assert.ok(visits.tick(start,20*3600,1,camera,15))
    const [entry,exit] = book.drives
    const car = visits.root.children[0]
    assert.ok(visits.tick(entry.start+entry.drive.duration+.01,23*3600,1,camera,15))
    checkUniforms(car)
    const side = bayOffset(bay)
    assert.equal(side,bay ? 1.375 : -1.375)
    close(car.position,new Vector3(x+side*dz+parkedZ*dx,.22,z-side*dx+parkedZ*dz))
    // Each head sits outboard of the car centre, still above the same bay.
    const lampX = bay ? 2 : -2
    const overhead = new Vector3(center.x+lampX*dz,center.y,center.z-lampX*dx)
    const glow = lights.find(p => p.distanceTo(overhead)<1e-5)
    assert.ok(glow && glow.y>car.position.y)
    const rx = glow.x-car.position.x, rz = glow.z-car.position.z
    assert.ok(Math.abs(rx*dz-rz*dx)<Math.abs(side))
    // The shorter arm places the light over the front half of the 4.5-stud car.
    const forward = -(rx*dx+rz*dz)
    assert.ok(forward>0 && forward<4.5/2)
    ready = exit.start+exit.drive.duration+1
    assert.equal(visits.tick(ready,23*3600,1,camera,15),false)
  }
})
