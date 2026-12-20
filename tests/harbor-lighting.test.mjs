import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  Box3, BoxGeometry, DepthTexture, DirectionalLight, InstancedMesh, MeshDepthMaterial,
  OrthographicCamera, Plane, Ray, ShaderLib, Vector3, Vector4, WebGLRenderTarget,
} from 'three'
import { createEstateClock, estateSunAt } from '../src/harbor/day-cycle.ts'
import { renderSunDirection, sunIntensity } from '../src/harbor/daylight.ts'
import { gullShadow } from '../src/harbor/gull-shadow.ts'
import { LocalLightPass } from '../src/harbor/local-light-pass.ts'
import { SunShadow } from '../src/harbor/sun-shadow.ts'
import { SunView } from '../src/harbor/sun-view.ts'
import { tierProfiles } from '../src/platform/graphics.ts'

test('low daylight limits flat shadows while preserving azimuth and direct strength', () => {
  for (const y of [0,1e-8,.05,.2,.4,.59]) {
    const radius = Math.sqrt(1-y*y)
    for (const sign of [-1,1]) {
      const source = Object.freeze([sign*.8*radius,y,-.6*radius])
      const [x,raised,z] = renderSunDirection(source)
      assert.ok(Math.abs(Math.hypot(x,raised,z)-1) < 1e-12)
      assert.ok(Math.abs(x*source[2]-z*source[0]) < 1e-12)
      assert.ok(x*source[0]+z*source[2] > 0)
      assert.ok(raised >= .45 && raised > y && raised < .6)
      assert.ok(Math.hypot(x,z)/raised < 2)
      assert.equal(sunIntensity(raised,.8,0),sunIntensity(y,.8,0))
    }
  }
})

test('rendered sunlight joins the high arc smoothly and leaves night directions alone', () => {
  const at = y => [Math.sqrt(1-y*y),y,0]
  const step = 1e-6
  const below = renderSunDirection(at(.6-step))
  assert.ok(Math.abs((.6-below[1])/step-1) < 1e-5)
  for (const y of [-1,-.1,.6,.9,1]) {
    const source = at(y)
    assert.deepEqual(renderSunDirection(source),source)
  }
  assert.equal(sunIntensity(renderSunDirection(at(0))[1],0,1),0)
})

test('a high sun respects the former horizontal irradiance without boosting low light', () => {
  const ceiling = 2.73 * 136 / Math.hypot(110,136,46)
  for (const y of [Math.cos(24 * Math.PI/180), 1]) {
    assert.ok(Math.abs(sunIntensity(y,1,0)*y - ceiling) < 1e-12)
  }
  assert.equal(sunIntensity(0,0,1), 0)
  assert.equal(sunIntensity(.3,.6,0), 2.73*.6)
  for (const night of [0,.25,.75,1]) {
    let last = 0
    for (let i=0; i<=100; i++) {
      const y = i/100, strength = y*(1-night)
      const intensity = sunIntensity(y,strength,night)
      assert.ok(intensity >= 0 && intensity <= 2.73*strength + 1e-12)
      assert.ok(intensity*y >= last-1e-12 && intensity*y <= ceiling+1e-12)
      last = intensity*y
    }
  }
})

// Inspect cache lifetime and render targets without simulating WebGL shading.
test('stationary lamp gains survive identical frames and expire after a live capture', t => {
  const pass = new LocalLightPass()
  const source = new WebGLRenderTarget(120,120,{depthTexture:new DepthTexture(120,120)})
  t.after(() => {pass.dispose(); source.dispose()})
  const camera = new OrthographicCamera(-5,5,5,-5,.1,100)
  const region = new Vector4(10/120,10/120,100/120,100/120)
  const draws = []
  let target = null
  const renderer = {
    domElement:{width:100,height:100}, shadowMap:{needsUpdate:true},
    capabilities:{maxTextureSize:2048,maxSamples:4},
    getContext:() => ({FRAMEBUFFER_COMPLETE:1,checkFramebufferStatus:() => 1}),
    getRenderTarget:() => target,
    setRenderTarget(value) {target=value},
    render() {draws.push(target)},
  }
  const collect = power => {
    pass.begin(camera)
    pass.add(5.9,5.9,-10,1,1)
    assert.equal(pass.active,false)
    pass.add(0,0,-10,2,power)
  }
  const bake = (power=1) => {
    collect(power)
    return pass.staticMask(renderer,source,region,0)
  }
  const mask = bake()
  assert.equal(mask,draws[0].texture)
  assert.equal(draws[0].depthBuffer,false)
  assert.equal(bake(),mask)
  assert.equal(draws.length,1)
  assert.equal(renderer.shadowMap.needsUpdate,true)
  bake(.5)
  region.x+=1/120
  bake(.5)
  pass.invalidate()
  bake(.5)
  assert.equal(draws.length,4)
  collect(.5)
  let capture
  pass.render(renderer,() => {capture=target})
  assert.ok(capture.depthTexture)
  assert.equal(draws.at(-1),null)
  assert.equal(bake(.5),capture.texture)
  assert.equal(draws.length,6)
  assert.equal(target,null)
})

test('local light view-space capsules match lamp spheres and +Z occlusion thickness while tier switches reallocate targets', t => {
  const pass = new LocalLightPass()
  const source = new WebGLRenderTarget(100,100,{depthTexture:new DepthTexture(100,100)})
  t.after(() => {pass.dispose(); source.dispose()})
  const camera = new OrthographicCamera(-20,20,20,-20,.1,100)
  camera.position.set(0,0,20)
  camera.lookAt(0,0,0)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()

  pass.begin(camera)
  assert.equal(pass.occludesSphere(new Vector3(0,0,0),1),false)
  assert.equal(pass.occludesBox(new Box3(new Vector3(-1,-1,-1),new Vector3(1,1,1))),false)
  // Radius 8 gives thickness = min(2.5, max(0.65, 2.56)) = 2.5 towards the camera (+Z).
  pass.add(0,0,0,8,1)
  assert.equal(pass.active,true)

  // Inside the lamp sphere.
  assert.equal(pass.occludesSphere(new Vector3(3,4,-5),.5),true)
  assert.equal(pass.occludesBox(new Box3(new Vector3(2,-1,-4),new Vector3(4,1,-2))),true)
  // Towards +Z within thickness + radius (would miss a bare sphere of radius 8 around z = 0).
  assert.equal(pass.occludesSphere(new Vector3(0,0,10),.4),true)
  assert.equal(pass.occludesBox(new Box3(new Vector3(-.5,-.5,9.8),new Vector3(.5,.5,10.6))),true)
  // Foreground high-altitude objects beyond thickness + radius (such as a closed roof hatch) miss.
  assert.equal(pass.occludesSphere(new Vector3(0,0,11.5),.5),false)
  assert.equal(pass.occludesBox(new Box3(new Vector3(-1,-1,11),new Vector3(1,1,13))),false)
  // Horizontally distant actors miss.
  assert.equal(pass.occludesSphere(new Vector3(10,0,0),1),false)
  assert.equal(pass.occludesBox(new Box3(new Vector3(8.5,-1,-1),new Vector3(10,1,1))),false)

  const draws = []
  let target = null
  const renderer = {
    domElement:{width:100,height:100}, shadowMap:{needsUpdate:false},
    capabilities:{maxTextureSize:2048,maxSamples:4},
    getContext:() => ({FRAMEBUFFER_COMPLETE:1,checkFramebufferStatus:() => 1}),
    getRenderTarget:() => target,
    setRenderTarget(value) {target=value},
    render() {draws.push(target)},
  }
  const region = new Vector4(0,0,1,1)
  let capture = null
  pass.render(renderer,() => {capture=target})
  assert.equal(capture.samples,4)

  pass.multisample = false
  pass.resample()
  pass.begin(camera)
  pass.add(0,0,0,8,1)
  pass.render(renderer,() => {capture=target})
  assert.equal(capture.samples,0)

  const beforeMask = draws.length
  pass.begin(camera)
  pass.add(0,0,0,8,1)
  pass.staticMask(renderer,source,region,0)
  assert.equal(draws.length,beforeMask+1)
  pass.begin(camera)
  pass.add(0,0,0,8,1)
  pass.staticMask(renderer,source,region,0)
  assert.equal(draws.length,beforeMask+1)

  pass.setMaxSteps(0)
  pass.begin(camera)
  pass.add(0,0,0,8,1)
  pass.staticMask(renderer,source,region,0)
  assert.equal(draws.length,beforeMask+2)
  pass.setMaxSteps(0)
  pass.begin(camera)
  pass.add(0,0,0,8,1)
  pass.staticMask(renderer,source,region,0)
  assert.equal(draws.length,beforeMask+2)
})

test('SunView clamps low-angle offscreen caster reach along the solar azimuth per tier', () => {
  const camera = new OrthographicCamera(-30,30,20,-20,.1,1080)
  const angle = .165, elevation = .747, arm = 435 * Math.cos(elevation)
  camera.position.set(arm*Math.sin(angle),435*Math.sin(elevation),arm*Math.cos(angle))
  camera.lookAt(0,0,0)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()

  const horiz = Math.sqrt(1-.05*.05)
  const sun = new Vector3().fromArray(renderSunDirection([.8*horiz,.05,-.6*horiz]))
  const view = new SunView()
  const unbounded = new SunView()
  assert.equal(unbounded.update(camera,sun,1),true)

  // High tier (2.5) exceeds renderSunDirection's ~1.985 ceiling and preserves the full strip.
  assert.equal(view.update(camera,sun,1,tierProfiles.high.maxCasterReachRatio),true)
  assert.equal(view.update(camera,sun,1,tierProfiles.high.maxCasterReachRatio),false)
  assert.equal(view.reach(10),20)
  assert.equal(view.reach(10),unbounded.reach(10))
  assert.equal(view.extentX(10),unbounded.extentX(10))
  assert.equal(view.extentY(10),unbounded.extentY(10))

  // Medium tier (1.3) and low tier (0.8) clamp along the same horizontal azimuth.
  for (const [ratio,expectedReach] of [
    [tierProfiles.medium.maxCasterReachRatio,15],
    [tierProfiles.low.maxCasterReachRatio,10],
  ]) {
    assert.equal(view.update(camera,sun,1,ratio),true)
    assert.equal(view.update(camera,sun,1,ratio),false)
    assert.equal(view.reach(10),expectedReach)
    const azimuthLen = Math.hypot(sun.x,sun.z)
    const ny = 1/Math.hypot(1,ratio)
    const sameAzimuth = new Vector3(sun.x/azimuthLen*ratio*ny,ny,sun.z/azimuthLen*ratio*ny)
    const reference = new SunView()
    reference.update(camera,sameAzimuth,1)
    assert.equal(view.reach(10),reference.reach(10))
    assert.equal(view.extentX(10),reference.extentX(10))
    assert.equal(view.extentY(10),reference.extentY(10))
  }
})

test('SunShadow throttles continuous traffic updates by minIntervalMs while flushing motion stops and matching tier profiles', t => {
  for (const tier of ['high','medium','low']) {
    const p = tierProfiles[tier]
    assert.equal(p.shadowFilter,'pcf')
    assert.equal(typeof p.localLightSteps,'number')
    assert.equal(typeof p.minorLampMinScale,'number')
    assert.ok(['full','backdrop','off'].includes(p.rainShadowFilter))
    assert.ok(p.sunRebakePixels > 0 && p.sunRebakeAngle > 0 && p.trafficShadowPixels > 0)
    assert.ok(p.minShadowIntervalMs >= 0 && p.maxCasterReachRatio > 0)
  }
  assert.equal(tierProfiles.high.antialias,true)
  assert.equal(tierProfiles.medium.antialias,false)
  assert.equal(tierProfiles.low.antialias,false)
  assert.deepEqual(
    [tierProfiles.high.localLightSteps,tierProfiles.medium.localLightSteps,tierProfiles.low.localLightSteps],
    [20,10,0]
  )
  assert.ok(tierProfiles.high.minShadowIntervalMs < tierProfiles.medium.minShadowIntervalMs)
  assert.ok(tierProfiles.medium.minShadowIntervalMs < tierProfiles.low.minShadowIntervalMs)
  assert.ok(tierProfiles.high.maxCasterReachRatio > tierProfiles.medium.maxCasterReachRatio)
  assert.ok(tierProfiles.medium.maxCasterReachRatio > tierProfiles.low.maxCasterReachRatio)

  const light = new DirectionalLight()
  light.shadow.mapSize.set(2048,2048)
  const dummyMap = new WebGLRenderTarget(16,16)
  light.shadow.map = dummyMap
  const sun = new SunShadow(light)
  t.after(() => {dummyMap.dispose(); sun.reset()})

  const camera = new OrthographicCamera(-30,30,20,-20,.1,1080)
  camera.position.set(0,300,300)
  camera.lookAt(0,0,0)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()

  sun.sample([0,1,0],1)
  sun.orient(camera,1)
  sun.sample([Math.sin(.01),Math.cos(.01),0],1)
  assert.equal(sun.moved(camera,1,1),true)

  sun.configure({
    rebakePixels:tierProfiles.low.sunRebakePixels,
    rebakeAngle:tierProfiles.low.sunRebakeAngle,
    trafficPixels:tierProfiles.low.trafficShadowPixels,
    minIntervalMs:tierProfiles.low.minShadowIntervalMs,
  })
  assert.equal(sun.moved(camera,1,1),false)

  // Initial seed frame.
  assert.equal(sun.peekDue(1000,'idle',16.67,0),true)
  assert.equal(sun.updateDue(1000,'idle',16.67,0),true)
  assert.equal(sun.peekDue(1016,'idle',16.67,0),false)

  // Traffic starts: immediate refresh, and peekDue does not consume the due state.
  assert.equal(sun.peekDue(1020,'traffic',16.67,200),true)
  assert.equal(sun.peekDue(1020,'traffic',16.67,200),true)
  assert.equal(sun.updateDue(1020,'traffic',16.67,200),true)

  // Fast traffic (1500 / 200 = 7.5 ms raw) is clamped to minIntervalMs = 100 ms.
  for (const now of [1036,1080,1119]) {
    assert.equal(sun.peekDue(now,'traffic',16.67,200),false)
    assert.equal(sun.updateDue(now,'traffic',16.67,200),false)
  }
  assert.equal(sun.peekDue(1120,'traffic',16.67,200),true)
  assert.equal(sun.updateDue(1120,'traffic',16.67,200),true)

  // Stopping motion (tracking true -> false) flushes the final shadow immediately within minIntervalMs.
  assert.equal(sun.peekDue(1136,'traffic',16.67,0),true)
  assert.equal(sun.updateDue(1136,'traffic',16.67,0),true)
  assert.equal(sun.peekDue(1152,'traffic',16.67,0),false)
  assert.equal(sun.peekDue(1152,'idle',16.67,0),true)
  assert.equal(sun.updateDue(1152,'idle',16.67,0),true)
  assert.equal(sun.peekDue(1168,'idle',16.67,0),false)

  // Visible gulls follow every low-tier frame even with no traffic.
  for (const now of [1185,1218,1251]) {
    assert.equal(sun.peekDue(now,'gulls',33,0),true)
    assert.equal(sun.updateDue(now,'gulls',33,0),true)
  }
  // Clear the departing flock once, then resume the adaptive interval (112 ms).
  assert.equal(sun.peekDue(1284,'adaptive',33,0),true)
  assert.equal(sun.updateDue(1284,'adaptive',33,0),true)
  assert.equal(sun.updateDue(1317,'adaptive',33,0),false)
  assert.equal(sun.updateDue(1396,'adaptive',33,0),true)

  sun.orient(camera,0)
  assert.equal(sun.peekDue(1429,'gulls',33,0),false)
  assert.equal(sun.updateDue(1429,'gulls',33,0),false)
})

test('gull shadows follow the live preview sun across cached light changes', t => {
  let now = 0
  const clock = createEstateClock(undefined,{preview:true,monotonicNow:() => now})
  clock.start()
  const sunlight = ms => {
    now = ms
    return renderSunDirection(estateSunAt(clock.sample()).direction)
  }
  const before = sunlight(7300), live = sunlight(7400), after = sunlight(7500)
  const geometry = new BoxGeometry()
  const depth = new MeshDepthMaterial()
  const mesh = new InstancedMesh(geometry,depth,1)
  mesh.customDepthMaterial = depth
  t.after(() => {mesh.dispose(); geometry.dispose(); depth.dispose()})
  const seaY = -1.4
  const shadow = gullShadow(mesh,seaY)
  const shader = {uniforms:{},vertexShader:ShaderLib.depth.vertexShader}
  depth.onBeforeCompile(shader)

  const sea = new Plane(new Vector3(0,1,0),-seaY)
  const point = new Vector3(4,9,22)
  const hit = (origin,sun) => new Ray(origin,sun.clone().negate()).intersectPlane(sea,new Vector3())
  const expected = hit(point,new Vector3().fromArray(live))
  for (const cached of [before,after]) {
    const direction = new Vector3().fromArray(cached)
    assert.ok(hit(point,direction).distanceTo(expected) > 1e-3)
    shadow.update(direction,live)
    const {gullShift,gullSeaY} = shader.uniforms
    const shift = new Vector3(gullShift.value.x,0,gullShift.value.y)
    const origin = point.clone().addScaledVector(shift,point.y-gullSeaY.value)
    assert.ok(hit(origin,direction).distanceTo(expected) < 1e-10)
  }
  assert.equal(shadow.update(undefined,live),undefined)
})
