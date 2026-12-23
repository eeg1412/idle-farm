import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { Matrix4, OrthographicCamera, Vector3, Vector4 } from 'three'
import { createServer } from 'vite'

let server, Harbor, decorationKinds, decorationModel, lightLines, LocalLightPass
before(async () => {
  server = await createServer({
    configFile:false, server:{middlewareMode:true,hmr:false,ws:false,watch:null},
    optimizeDeps:{noDiscovery:true},
    plugins:[{name:'skip-inn-sign-image',load(id) {
      if (id.endsWith('/src/harbor/inn-sign.ts')) return 'export function mountInnSign(){return ()=>{}}'
    }}],
  })
  ;({ Harbor } = await server.ssrLoadModule('/src/harbor/scene.ts'))
  ;({ decorationKinds } = await server.ssrLoadModule('/src/game/production-lines.ts'))
  ;({ decorationModel } = await server.ssrLoadModule('/src/harbor/decorations.ts'))
  ;({ lightLines } = await server.ssrLoadModule('/src/harbor/line-light.ts'))
  ;({ LocalLightPass } = await server.ssrLoadModule('/src/harbor/local-light-pass.ts'))
})
after(async () => { await server?.close() })

// Table 2, independent of the model registration tables.
const styles = new Set([
  'cherry','maple','oak','bonsai','hedge','clipped','topiary','garden',
  'cropC53','cropC62','cropC64','cropC65','cropC77','cropC85','cropC86',
  'border','tulips','flowerPots','trellis','waterLilies','sunflower','daffodil','succulent','orchid',
  'path','crossroads','bridge','roseArch','pergola',
  'bench','picnic','swing','gazebo','well','hammock','sunLounger','teaTable',
  'chessTable','slide','seesaw','sandbox','bikeRack',
  'fountain','pond','rockery','statue','windmill','lighthouse','waterwheel',
  'cascade','zenGarden','stonePagoda','anchor','bellTower','sailboat',
])
const existing = ['lamp','tent','parking','farmField','farmPond','farmRanch','tavern','villa','villaLuxury','villaPalace']
const beds = ['garden','cropC53','cropC62','cropC64','cropC65','cropC77','cropC85','cropC86']
const haloOnly = new Set([
  ...beds,'bonsai','topiary','border','tulips','trellis','sunflower','succulent',
  'path','crossroads','bridge','slide',
  'fountain','rockery','statue','waterwheel','cascade','stonePagoda','anchor',
])
// The parasols and bell tower also have separate downward-facing lights.
const mixed = new Set(['sunLounger','teaTable','bellTower'])

function panes(root) {
  const glass = []
  root.traverse(node => {
    assert.ok(!node.isLight)
    if (node.name!=='ornament-halo' && node.material?.emissive?.getHex()) glass.push(node)
  })
  return glass
}

function capture(collect) {
  const lights = []
  collect({add(x,y,z,radius,power,color,decay,direction,selfRadius) {
    lights.push({position:new Vector3(x,y,z),radius,power,direction:direction?.clone(),selfRadius})
  }})
  return lights
}

function checkLighting(model,kind) {
  const halo = model.root.getObjectByName('ornament-halo')
  assert.equal(!!halo,haloOnly.has(kind) || mixed.has(kind),kind)
  if (halo) {
    assert.ok(halo.isInstancedMesh && halo.count>0,kind)
    assert.equal(halo.material.depthWrite,false,kind)
    assert.ok(halo.material.visible && halo.material.uniforms.strength.value>0,kind)
    assert.equal(model.root.userData.lawnLights,undefined,kind)
    assert.equal(model.root.userData.workLamp,undefined,kind)
  }
  if (haloOnly.has(kind) || !styles.has(kind)) {
    assert.equal(model.fixtures,undefined,kind)
    return
  }
  model.root.updateMatrixWorld(true)
  model.fixtures.place()
  const lamps = capture(pass => model.fixtures.submit(pass,1))
  assert.ok(lamps.length,kind)
  for (const {position,radius,power,direction} of lamps) {
    assert.ok(Number.isFinite(position.lengthSq()) && radius>0 && radius<4.5 && power>0 && Number.isFinite(power),kind)
    if (direction) assert.ok(Math.abs(direction.length()-1)<1e-6,kind)
  }
  if (mixed.has(kind)) assert.ok(lamps.every(l=>l.direction?.y<0),kind)
}

test('only the 55 listed styles gain glowing lenses and their build cards stay unlit at night', t => {
  lightLines(1)
  t.after(() => lightLines(0))
  const fitted = new Set()
  for (const kind of decorationKinds) {
    const model = decorationModel(kind)
    const glass = panes(model.root)
    checkLighting(model,kind)
    const lit = glass.some(m=>m.material.emissiveIntensity>0)
    if (existing.includes(kind)) assert.ok(lit,kind)
    else if (lit) fitted.add(kind)
    if (kind==='lamp' || kind==='tent') assert.equal(model.root.userData.lawnLights.anchors.length,kind==='lamp'?2:1)
    if (kind==='parking' || kind.startsWith('farm')) assert.ok(model.root.userData.workLamp,kind)
    if (styles.has(kind)) {
      assert.ok(glass.length && glass.every(m=>m.count && m.material.emissiveIntensity>0),kind)
      const preview = decorationModel(kind,0,{},'preview')
      checkLighting(preview,kind)
      const lifted = panes(preview.root)
      assert.deepEqual(lifted.map(m=>m.count),glass.map(m=>m.count),kind)
      assert.ok(lifted.every(m=>m.material.emissiveIntensity>0),kind)
      preview.dispose()
      const card = decorationModel(kind,0,{},'card')
      const still = panes(card.root)
      assert.equal(card.fixtures,undefined,kind)
      assert.equal(card.root.getObjectByName('ornament-halo'),undefined,kind)
      assert.deepEqual(still.map(m=>m.count),glass.map(m=>m.count),kind)
      assert.ok(still.every(m=>m.material.emissiveIntensity===0),kind)
      card.dispose()
    }
    model.dispose()
  }
  assert.equal(fitted.size,55)
  assert.deepEqual(fitted,styles)
})

const noop = () => {}
// Keep the real scene fields, placement, batches and light collector. Skip
// renderer attachment and unrelated town, traffic and character systems.
function harbor(t) {
  const scene = Object.assign(new Harbor(),{
    graphics:{minorLampMinScale:5},scale:10,night:1,
    backdrop:{invalidate:noop,restartLiveShadow:noop,live:noop},
    fx:{indexTaverns:noop,previewTavern:noop},land:{parking:noop,lightPower:0},
    casters:{covers:()=>true},visits:{index:noop},crew:{index:noop},
  })
  function frame(edit,decorations) {
    if (decorations) scene.sync({
      decorations, facilities:{C:[{},{}],L:[],M:[],F:[]},stations:{I:[{}],P:[{}]},
      pendingLines:[{kind:'C',index:0},{kind:'C',index:1},{kind:'I',index:0},{kind:'P',index:0}],
    })
    scene.place(edit)
    if (scene.layoutDirty) {
      scene.houses.begin()
      scene.gatherOrnaments(2,scene.camera)
      scene.houses.finish()
      scene.layoutDirty=false
    }
    if (edit) scene.tickDecorationPreview(1,scene.placement)
    scene.houses.animate()
    lightLines(scene.night)
    return capture(pass => scene.collectLamps(pass))
  }
  t.after(() => {
    frame(null,[])
    scene.houses.fixed.release()
    scene.houses.moving.release()
    lightLines(0)
  })
  return {scene,frame}
}

const origin = {kind:'bikeRack',x:160,z:-98,turn:0}
test('the lifted headlamp follows all turns, cancels, lands, gets covered and returns without stray light', t => {
  const {scene,frame} = harbor(t)
  const initial = frame(null,[origin])
  assert.equal(initial.length,1)
  const {position,direction,power} = initial[0]
  assert.ok(Math.hypot(direction.x,direction.z)>0)
  const source = scene.visibleOrnaments.get('160,-98').root
  const local = position.clone().sub(source.position)
  const lens = panes(source)[0].material
  const full = lens.emissiveIntensity
  scene.night=.4
  const dusk = frame(null)[0].power
  assert.ok(dusk>0 && dusk<power)
  assert.ok(Math.abs(dusk/power-lens.emissiveIntensity/full)<1e-6)
  scene.night=0
  assert.deepEqual(frame(null),[])
  assert.equal(lens.emissiveIntensity,0)
  scene.night=1
  scene.scale=4
  assert.deepEqual(frame(null),[])
  const moved = {...origin,z:-106,turn:3}
  for (const turn of [0,1,2,3]) {
    if (turn===2) scene.scale=10
    const held = frame({...moved,origin,turn,decor:true,index:-1})
    assert.equal(held.length,1)
    const root = scene.ghost.root
    assert.ok(root.position.y>0)
    assert.ok(held[0].position.distanceTo(root.localToWorld(local.clone()))<1e-6)
    assert.ok(held[0].direction.distanceTo(direction.clone().applyQuaternion(root.quaternion))<1e-6)
  }
  assert.deepEqual(frame(null),initial)
  frame({...moved,origin,decor:true,index:-1})
  const landed = frame(null,[moved])
  assert.equal(landed.length,1)
  const target = scene.visibleOrnaments.get('160,-106').root
  assert.ok(landed[0].position.distanceTo(target.localToWorld(local.clone()))<1e-6)
  assert.ok(landed[0].direction.distanceTo(direction.clone().applyQuaternion(target.quaternion))<1e-6)
  assert.deepEqual(frame({...moved,kind:'pine',decor:true,index:-1}),[])
  assert.deepEqual(frame(null),landed)
  assert.deepEqual(frame(null,[]),[])
})

function centers(meshes) {
  const matrix = new Matrix4(), points = []
  for (const mesh of meshes) {
    mesh.updateWorldMatrix(true,false)
    for (let i=0;i<mesh.count;i++) {
      mesh.getMatrixAt(i,matrix)
      points.push(new Vector3().setFromMatrixPosition(matrix).applyMatrix4(mesh.matrixWorld))
    }
  }
  return points
}

test('only the two lamp heads exclude their own supports, including during placement', t => {
  const {scene,frame} = harbor(t)
  // A town light has the same throw as the twin lamp. The tent shares its
  // collection path, and the bike uses the separate directional fixture path.
  scene.land.lightPower=.8
  scene.land.lights=[[144,5,-98]]
  const lamp = {...origin,kind:'lamp',z:-106}
  const peers = [{...origin,kind:'tent',x:152},origin]
  const baseline = frame(null,peers)
  assert.equal(baseline.length,3)
  assert.ok(baseline.every(l=>!l.selfRadius))
  function check(lights,root) {
    const heads = lights.filter(l=>l.selfRadius>0)
    assert.deepEqual(lights.filter(l=>!l.selfRadius),baseline)
    assert.equal(heads.length,2)
    const glass = centers(panes(root))
    assert.equal(glass.length,2)
    // Include the tray and the underside of the crossbar halfway to
    // the pole. The central post's collar must still block the light.
    const glassY = 4.64+1.01/2
    const trayCorner = Math.hypot((1-.026)/2,(1-.026)/2,glassY-4.47)
    const barCorner = Math.hypot(1,.37/2,glassY-4.23)
    for (const bulb of glass) {
      const head = heads.find(l=>l.position.distanceTo(bulb)<1e-5)
      assert.ok(head)
      assert.equal(head.radius,8)
      assert.equal(head.selfRadius,root.userData.lawnLights.selfRadius)
      const local = root.worldToLocal(bulb)
      assert.ok(head.selfRadius>=Math.max(trayCorner,barCorner))
      assert.ok(head.selfRadius<Math.hypot(local.x,local.z)-.32)
    }
  }
  const placed = frame(null,[lamp,...peers])
  check(placed,scene.visibleOrnaments.get('160,-106').root)
  const lifted = frame({...lamp,origin:lamp,turn:1,z:-114,decor:true,index:-1})
  check(lifted,scene.ghost.root)
  assert.deepEqual(frame(null,peers),baseline)
})

test('each upward button keeps its own halo through all four turns without lighting the ground', t => {
  const {scene,frame} = harbor(t)
  for (const kind of ['path','crossroads','bridge',...beds]) {
    const item = {...origin,kind}
    assert.deepEqual(frame(null,[item]),[],kind)
    const root = scene.visibleOrnaments.get('160,-98').root
    const glass = centers(panes(root))
    const halos = centers([root.getObjectByName('ornament-halo')])
    assert.equal(glass.length,kind==='bridge'?6:4,kind)
    assert.equal(halos.length,glass.length,kind)
    for (const p of glass) {
      assert.equal(halos.filter(h=>h.y>p.y && Math.hypot(h.x-p.x,h.z-p.z)<1e-5).length,1,kind)
    }
    const local = halos.map(p=>root.worldToLocal(p))
    for (const turn of [0,1,2,3]) {
      assert.deepEqual(frame({...item,origin:item,turn,decor:true,index:-1}),[],kind)
      const held = scene.ghost.root
      const lifted = centers([held.getObjectByName('ornament-halo')])
      assert.equal(lifted.length,local.length,kind)
      for (const p of local) {
        const expected = held.localToWorld(p.clone())
        assert.ok(lifted.some(h=>h.distanceTo(expected)<1e-5),kind)
      }
    }
    assert.deepEqual(frame(null),[],kind)
  }
})

test('connected paths share glass and halo batches and leave no ground lamps or stale instances', t => {
  const {scene,frame} = harbor(t)
  const row = Array.from({length:40},(_,i) => ({kind:'path',x:160,z:-98-i*8,turn:0}))
  assert.deepEqual(frame(null,row.slice(0,1)),[])
  const root = scene.visibleOrnaments.get('160,-98').root
  const glass = panes(root)[0].material
  const halo = root.getObjectByName('ornament-halo').material
  assert.notEqual(glass,halo)
  scene.night=0
  assert.deepEqual(frame(null),[])
  assert.equal(halo.visible,false)
  assert.equal(glass.emissiveIntensity,0)
  scene.night=1
  for (const n of [1,row.length,1,0]) {
    assert.deepEqual(frame(null,row.slice(0,n)),[])
    assert.ok(halo.visible && glass.emissiveIntensity>0)
    const meshes = [...scene.houses.fixed.root.children,...scene.houses.moving.root.children]
    for (const material of [glass,halo]) {
      const active = meshes.filter(m=>m.material===material && m.count)
      assert.equal(active.length,n?1:0)
      const points = centers(active)
      assert.equal(points.length,n*4)
      assert.equal(new Set(points.map(p=>p.toArray().join(','))).size,points.length)
    }
  }
})

test('direction and self-radius changes refresh cached masks and clear reused light slots', t => {
  const pass = new LocalLightPass()
  t.after(() => pass.dispose())
  const camera = new OrthographicCamera(-10,10,10,-10,.1,100)
  camera.position.set(10,0,0)
  camera.lookAt(0,0,0)
  camera.updateMatrixWorld()
  const axes = [],decays = []
  const renderer = {
    domElement:{width:32,height:32},shadowMap:{needsUpdate:false},
    getRenderTarget:()=>null,setRenderTarget:noop,
    getContext:()=>({FRAMEBUFFER_COMPLETE:1,checkFramebufferStatus:()=>1}),
    render(scene) {
      const mesh = scene.children.find(m=>m.geometry.hasAttribute('beamAxis'))
      axes.push(new Vector3().fromBufferAttribute(mesh.geometry.getAttribute('beamAxis'),0))
      const tint = mesh.geometry.getAttribute('colorDecay')
      decays.push(tint.getW(0))
      assert.equal(tint.getW(1),0)
    },
  }
  function mask(axis,selfRadius,decay=0) {
    pass.begin(camera)
    pass.add(0,0,0,2,1,undefined,decay,axis,selfRadius)
    for (let i=1;i<80;i++) pass.add(0,0,0,2,1)
    pass.staticMask(renderer,{},new Vector4(0,0,1,1),0)
  }
  const axis = new Vector3(0,0,1)
  mask(axis)
  mask(axis)
  mask(axis.clone().negate())
  mask(undefined)
  const expected = axis.clone().transformDirection(camera.matrixWorldInverse)
  assert.equal(axes.length,3)
  assert.ok(axes[0].distanceTo(expected)<1e-6)
  assert.ok(axes[1].distanceTo(expected.negate())<1e-6)
  assert.equal(axes[2].lengthSq(),0)
  // Negative values encode a local exclusion. A physical emitter keeps
  // its positive falloff exponent even if it reuses the same slot.
  mask(undefined,1.11)
  mask(undefined,1.11)
  mask(undefined)
  mask(undefined,1.11,2)
  assert.deepEqual(decays,[0,0,0,Math.fround(-1.11),0,2])
})
