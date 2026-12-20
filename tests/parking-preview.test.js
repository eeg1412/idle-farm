import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { OrthographicCamera } from 'three'
import { createServer } from 'vite'

let server, Harbor, ParkingVisits, LineGhosts, parkingDrive, nextDriveTime, traffic
before(async () => {
  server = await createServer({
    configFile:false,
    server:{middlewareMode:true,hmr:false,ws:false,watch:null},
    optimizeDeps:{noDiscovery:true},
    // The inn sign fetches an image using the browser document.
    plugins:[{name:'skip-inn-sign-image',load(id) {
      if (id.endsWith('/src/harbor/inn-sign.ts')) return 'export function mountInnSign(){return ()=>{}}'
    }}],
  })
  ;({ Harbor } = await server.ssrLoadModule('/src/harbor/scene.ts'))
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ LineGhosts } = await server.ssrLoadModule('/src/harbor/line-ghosts.ts'))
  ;({ parkingDrive, nextDriveTime } = await server.ssrLoadModule('/src/harbor/parking-drive.ts'))
  ;({ traffic } = await server.ssrLoadModule('/src/harbor/traffic.ts'))
})
after(async () => { await server?.close() })

const lot = {kind:'parking',x:160,z:-98,turn:1,instanceId:1}
const lamp = {kind:'lamp',x:144,z:-98,turn:1}
const line = {kind:'C',index:0,x:lot.x,z:lot.z,turn:0}
const key = p => p.x+','+p.z
const noop = () => {}
const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)

// Exercise Harbor.sync -> place -> gatherOrnaments with the real models and
// visit index, bypassing the WebGL renderer and unrelated scene systems.
function harbor(t,decorations) {
  const scene = Object.assign(Object.create(Harbor.prototype),{
    production:{changed:()=>false,index:noop},crew:{index:noop},
    parcels:[],ornaments:[],lineGhosts:new LineGhosts(),
    visits:new ParkingVisits(()=>.125),heldDriveways:new Map(),parkingLots:[],
    lawnLights:[],visibleOrnaments:new Map(),missingParking:new Set(),
    backdrop:{invalidate:noop,restartLiveShadow:noop,live:noop},
    land:{parking:items=>{scene.approaches=items}},marks:{hide:noop},
    fx:{indexTaverns:noop,previewTavern:noop},houses:{add:noop},
    casters:{covers:()=>true},angle:0,elevation:.75,cx:0,cz:0,camera,
  })
  const world = {
    decorations,facilities:{C:[{},{}],L:[],M:[],F:[]},stations:{I:[{}],P:[{}]},
    pendingLines:[{kind:'C',index:0},{kind:'C',index:1},{kind:'I',index:0},{kind:'P',index:0}],
  }
  function update(edit,changes) {
    if (changes) scene.sync({...world,...changes})
    scene.place(edit)
    if (scene.layoutDirty) {
      scene.gatherOrnaments(2,camera)
      scene.layoutDirty=false
    }
  }
  t.after(() => {
    scene.place(null)
    for (const model of scene.visibleOrnaments.values()) model.dispose()
  })
  update(null,{})
  return {scene,update,world,visits:scene.visits}
}

const estate = {accountSeed:'1234567890abcdef1234567890abcdef',completedRuns:0}
const seconds = 45678.75
for (const [name,initial,account,rate,offset] of [
  ['saved lot',[lot],estate,undefined,4*86400+seconds],
  ['no lot',[],estate,1,14],
  ['accelerated preview',[lot],estate,1440,14],
  ['no account',[lot],{},1,14],
  ['invalid run count',[lot],{...estate,completedRuns:-1},1,14],
]) test(`${name} establishes the traffic phase once, after indexing`, t => {
  const {scene,update,visits} = harbor(t,initial)
  update(null,account)
  scene.cars=traffic()
  scene.casters.covers=()=>false
  scene.night=0
  scene.scale=15
  scene.daylight={second:seconds-.15}
  const calls=[]
  visits.seedEstate = (seed,runs) => calls.push(['seed',seed,runs,visits.stops.size])
  visits.tick = (elapsed,second) => calls.push(['tick',elapsed,second])
  scene.tickTraffic(100,{second:seconds,rate})
  if (account===estate) assert.deepEqual(calls.shift(),['seed',estate.accountSeed,0,initial.length])
  assert.deepEqual(calls,[['tick',offset,seconds]])
  assert.equal(scene.cars.elapsed,offset)
  calls.length=0
  // Acquiring a lot or changing the clock must not teleport traffic.
  update(null,{...estate,decorations:[lot],completedRuns:1})
  scene.tickTraffic(102.5,{second:9})
  assert.deepEqual(calls,[['seed',estate.accountSeed,1,1],['tick',offset+2.5,9]])
  assert.equal(scene.cars.elapsed,offset+2.5)
})

test('a standalone traffic clock opens at fourteen seconds', () => {
  const cars = traffic()
  cars.tick(300,0,camera,15,{covers:()=>false})
  assert.equal(cars.elapsed,14)
  cars.tick(320,0,camera,15,{covers:()=>false},4*86400)
  assert.equal(cars.elapsed,34)
})

test('reconstruction is bounded by the latest matching farm sale, using the fresh civil clock', t => {
  const {scene,update,visits} = harbor(t,[lot])
  scene.cars=traffic()
  scene.casters.covers=()=>false
  scene.daylight={epochMs:2000,second:seconds-.15}
  const ages=[]
  visits.seedEstate = (_seed,_runs,age) => ages.push(age)
  visits.tick = noop
  const sample = (run,soldAt,epochMs) => {
    update(null,{...estate,completedRuns:2,farmSaleHistory:[{run,soldAt}]})
    scene.tickTraffic(100+ages.length,{second:seconds,epochMs})
  }
  sample(2,1000,2150)
  sample(2,2150,1000)
  sample(1,1000,2150)
  sample(2,NaN,2150)
  sample(2,1000,undefined)
  assert.deepEqual(ages,[1.15,0,undefined,undefined,undefined])
})

for (const kind of ['parking','tavern','tent']) test(`${kind} preview and cancellation preserve the original site`, t => {
  const origin = {...lot,kind}
  const edit = {...origin,origin,decor:true,index:-1}
  const remoteLot = {...lot,z:-154,instanceId:2}
  const {scene,update,visits} = harbor(t,[origin,remoteLot,lamp])
  const revision = visits.revision
  const warning = kind!=='parking'
  assert.equal(scene.missingParking.has(key(origin)),warning)
  update(edit)
  const door = []
  if (kind==='tavern') {
    assert.equal(typeof scene.ghost.setDoorOpen,'function')
    scene.ghost.setDoorOpen = amount => door.push(amount)
    visits.doorOpen = () => .5
  }
  scene.tickDecorationPreview(1,scene.placement)
  assert.ok(scene.ghost.root.position.y>0)
  assert.equal(scene.visibleOrnaments.has(key(origin)),false)
  assert.ok(visits.targets.has(key(origin)))
  assert.equal(scene.missingParking.has(key(origin)),warning)
  if (kind!=='tent') assert.ok(scene.approaches.includes(origin))
  update({...edit,z:-106})
  scene.tickDecorationPreview(2,scene.placement)
  if (kind==='tavern') assert.deepEqual(door,[.5,0])
  if (kind==='parking') assert.equal(scene.visibleOrnaments.has(key(origin)),false)
  else assert.equal(scene.visibleOrnaments.get(key(origin)).kind,kind)
  assert.equal(visits.targets.has('160,-106'),false)
  update(null)
  assert.equal(scene.ghost,undefined)
  assert.equal(visits.revision,revision)
  assert.equal(scene.visibleOrnaments.get(key(origin)).kind,kind)
  // Hovering a different building over the same site keeps its registration.
  update({...lamp,x:origin.x,z:origin.z,decor:true,index:-1})
  assert.equal(visits.targets.get(key(origin)).kind,kind)
  update(null)
  assert.equal(visits.revision,revision)
})

test('the lifted lot stays out of static batches while the original stop remains booked', t => {
  const other = {...lot,z:-154,instanceId:2}
  const {scene,visits,update} = harbor(t,[lot,other,lamp])
  const selected = {...lot,origin:{...lot},decor:true,index:-1}
  const original = scene.visibleOrnaments.get(key(lot)).root
  const stop = visits.stops.get(key(lot))
  const index = visits.index.bind(visits)
  const indexed = []
  visits.index = (lots,targets,origin) => {
    indexed.push(origin)
    index(lots,targets,origin)
  }
  update(selected)
  const preview = scene.ghost
  update({...selected,turn:2})
  update({...selected,z:-106})
  update({...selected,z:-114})
  assert.equal(scene.ghost,preview)
  assert.deepEqual(indexed,[lot])
  assert.equal(indexed[0],lot)
  assert.equal(visits.stops.get(key(lot)),stop)
  assert.ok(scene.approaches.includes(lot))
  assert.equal(scene.visibleOrnaments.has(key(lot)),false)
  assert.ok(scene.visibleOrnaments.has(key(other)))
  // Camera-only rebake while the preview is away from the original site.
  const batch = []
  scene.houses.add = root => batch.push(root)
  scene.gatherOrnaments(2,camera)
  assert.equal(scene.visibleOrnaments.has(key(lot)),false)
  assert.equal(batch.includes(original),false)
  assert.equal(scene.lawnLights.includes(original),false)
  assert.equal(indexed.length,1)
  update({...selected,origin:{...other},z:-114})
  assert.equal(indexed.at(-1),other)
  assert.ok(scene.visibleOrnaments.has(key(lot)))
  assert.equal(scene.visibleOrnaments.has(key(other)),false)
  update({...selected,origin:null,z:-114})
  assert.equal(indexed.at(-1),undefined)
  assert.ok(scene.visibleOrnaments.has(key(other)))
  update(null)
  assert.equal(scene.ghost,undefined)
})

test('a line preview never covers or reveals a reception site before commit', t => {
  const {scene,update,visits,world} = harbor(t,[lot,lamp])
  update({...line,index:-1,recipe:null})
  assert.ok(visits.targets.has(key(lot)))
  update(null,{bricks:[line],pendingLines:world.pendingLines.slice(1)})
  assert.equal(visits.targets.has(key(lot)),false)
  update({...line,z:-106,recipe:null})
  assert.equal(visits.targets.has(key(lot)),false)
  assert.equal(scene.visibleOrnaments.has(key(lot)),false)
  update(null,{lineGhosts:[line]})
  update({...lamp,x:lot.x,z:lot.z,decor:true,index:-1})
  assert.equal(visits.targets.has(key(lot)),false)
  update(null,{lineGhosts:[]})
  assert.ok(visits.targets.has(key(lot)))
})

test('a parked car reappears on cancellation without restarting the passenger walk', t => {
  const {visits,update} = harbor(t,[lot,lamp])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  const close = 23*3600
  assert.ok(visits.tick(start,close-1,1,camera,15))
  const [trip] = visits.active
  const passenger = trip.passengers[0],walk = passenger.walk
  const tick = dt => visits.tick(walk.start+dt,close,1,camera,15)
  tick(.1)
  assert.ok(trip.car.root.visible)
  const edit = {...lot,origin:{...lot},decor:true,index:-1}
  update(edit)
  tick(.2)
  assert.ok(!trip.car?.root.visible)
  update({...edit,z:-154})
  tick(.8)
  assert.ok(!trip.car?.root.visible)
  update(null)
  tick(.9)
  assert.ok(trip.car.root.visible)
  assert.equal(passenger.walk,walk)
  assert.equal(visits.active[0],trip)
})

for (const change of ['remove','move','replace','cover']) test(`only a committed ${change} retires the existing visit`, t => {
  const {scene,visits,update,world} = harbor(t,[lot,lamp])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  const close = 23*3600
  assert.ok(visits.tick(start,close-1,1,camera,15))
  const [trip] = visits.active
  const edit = {...lot,origin:lot,decor:true,index:-1}
  const moved = {...lot,z:-154}
  const now = trip.entry.start+trip.entry.drive.duration-1
  const tick = dt => visits.tick(now+dt,close,1,camera,15)
  assert.ok(tick(0))
  update(edit)
  update({...edit,z:moved.z})
  assert.equal(tick(.5),false)
  assert.ok(!trip.car?.root.visible)
  update(null)
  assert.ok(tick(.5))
  assert.ok(trip.car.root.visible)
  assert.equal(visits.active[0],trip)
  assert.equal(visits.selectionOpacity(lot),0)
  const changes = {
    remove:{decorations:[lamp]},
    move:{decorations:[moved,lamp]},
    replace:{decorations:[{...lot,instanceId:2},lamp]},
    cover:{bricks:[line],pendingLines:world.pendingLines.slice(1)},
  }
  update(null,changes[change])
  assert.ok(scene.approaches.some(p=>key(p)===key(lot)))
  assert.equal(scene.heldDriveways.size,change==='replace'?0:1)
  assert.ok(tick(.51))
  assert.ok(tick(.735))
  assert.ok(Math.abs(visits.selectionOpacity(lot)-.5)<1e-6)
  tick(.961)
  assert.equal(visits.active.includes(trip),false)
  scene.releaseDriveways()
  update(null)
  assert.equal(scene.heldDriveways.size,0)
  assert.equal(scene.approaches.some(p=>key(p)===key(lot)),change==='replace')
})

for (const closeTogether of [true,false]) test(`a committed move keeps the original car hidden with ${closeTogether?'immediate':'delayed'} panel closure`, t => {
  const {scene,visits,update} = harbor(t,[lot,lamp])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  const close = 23*3600
  assert.ok(visits.tick(start,close-1,1,camera,15))
  const [trip] = visits.active
  const now = trip.entry.start+trip.entry.drive.duration-1
  const tick = dt => visits.tick(now+dt,close,1,camera,15)
  assert.ok(tick(0))
  const moved = {...lot,z:-154}
  const edit = {...moved,origin:{...lot},decor:true,index:-1}
  update(edit)
  tick(.05)
  assert.ok(!trip.car?.root.visible)
  update(closeTogether?null:edit,{decorations:[moved,lamp]})
  tick(.1)
  assert.ok(!trip.car?.root.visible)
  assert.equal(scene.visibleOrnaments.has(key(lot)),false)
  if (!closeTogether) {
    assert.equal(scene.visibleOrnaments.has(key(moved)),false)
    update(null)
  }
  tick(.2)
  assert.ok(!trip.car?.root.visible)
  assert.ok(scene.visibleOrnaments.has(key(moved)))
  assert.equal(scene.visibleOrnaments.has(key(lot)),false)
  tick(.56)
  assert.equal(visits.active.includes(trip),false)
})
