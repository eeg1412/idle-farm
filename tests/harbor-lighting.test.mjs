import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DepthTexture, OrthographicCamera, Vector4, WebGLRenderTarget } from 'three'
import { renderSunDirection, sunIntensity } from '../src/harbor/daylight.ts'
import { LocalLightPass } from '../src/harbor/local-light-pass.ts'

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
