import assert from 'node:assert/strict'
import { test } from 'node:test'
import { coastalPlots, sections } from '../src/game/harbor-land.ts'
import { safeStop, streetDelay } from '../src/harbor/inspection-traffic.ts'
import { apron } from '../src/harbor/parking-apron.ts'
import { boardOffset, boardWidth, grassBounds } from '../src/harbor/plot-grid.ts'
import { returnFromTavern, visitorWalk, walkToTavern } from '../src/harbor/visitor-walk.ts'

const lot = {kind:'parking',x:-16,z:-74,turn:0}
const tent = {kind:'tent',x:-40,z:-90,turn:2}
const time = 119

function checkPath(route,plot,enter) {
  const {x,z,dx,dz} = apron(plot)
  const {points,duration} = route
  assert.equal(route.doorOpen,undefined)
  assert.equal(streetDelay(points),0)
  const threshold = route.sample(enter ? duration : 0)
  assert.deepEqual([threshold.x,threshold.z,threshold.opacity],[x+dx*3,z+dz*3,0])
  assert.ok(Math.abs(Math.cos(threshold.yaw-Math.atan2(dx,dz))-(enter ? -1 : 1))<1e-6)
  const fading = route.sample(enter ? duration-.225 : .225)
  assert.ok(!fading.walking && Math.abs(fading.opacity-.5)<1e-6)
  const neighbors = coastalPlots.filter(p => (p.x!==plot.x || p.z!==plot.z) &&
    Math.abs(p.x-plot.x)<=8 && Math.abs(p.z-plot.z)<=8)
  const block = sections.find(b => Math.abs(b.x-plot.x)<=20 && Math.abs(b.z-plot.z)<=12)
  const {left,right,top,bottom} = grassBounds(!!block.strip)
  const lamps = [[block.x+left+.5,block.z+bottom-.5]]
  if (!block.strip) lamps.push([block.x+right-.5,block.z+top+.5])
  const gap = (a,b,c) => Math.max(0,Math.min(a,b)-c,c-Math.max(a,b))
  for (let i=1;i<points.length;i++) {
    const a = points[i-1], b = points[i]
    assert.ok(a.x===b.x || a.z===b.z)
    if (a.x===b.x && a.z===b.z) assert.ok(safeStop(a.x,a.z))
    for (const p of neighbors) {
      assert.ok(gap(a.x,b.x,p.x+boardOffset)>=boardWidth/2 ||
        gap(a.z,b.z,p.z+boardOffset)>=boardWidth/2)
    }
    for (const [lx,lz] of lamps) {
      assert.ok(Math.hypot(gap(a.x,b.x,lx),gap(a.z,b.z,lz))>=1)
    }
  }
}

test('tent flaps connect on all four sides at interior plots, corners and the waterfront strip', () => {
  for (const [parking,xs,zs] of [
    [lot,[-48,-40,-8],[-98,-90,-82,-74]],
    [{...lot,x:-80,z:-59},[-104,-88,-64],[-59]]
  ]) {
    for (const x of xs) for (const z of zs) for (let turn=0;turn<4;turn++) {
      const plot = {...tent,x,z,turn}
      const there = walkToTavern(parking,0,plot,time)
      const back = returnFromTavern(parking,0,plot,time)
      assert.ok(there && back,`tent at (${x},${z}) facing ${turn}`)
      checkPath(there,plot,true)
      checkPath(back,plot,false)
    }
  }
})

test('a mid-tour tent approach can be interrupted until the fade at the flap', () => {
  const trip = visitorWalk(lot,0,[tent],9,time)
  assert.deepEqual(trip.targets,[])
  const there = trip.toTavern(time+2,tent)
  assert.ok(there)
  checkPath(there,tent,true)
  const live = new Map([['-40,-90',tent]])
  const at = there.doorStartsAt
  assert.ok(Math.abs(at-time-there.duration+.45)<1e-6)
  assert.ok(there.needsReplan(at-1,new Map()))
  assert.ok(there.replan(at-1,new Map()))
  assert.ok(there.replan(at-1,live,true))
  assert.equal(there.replan(at,live,true),undefined)
  const field = {...tent,kind:'C',index:0,x:-80}
  const back = returnFromTavern(lot,0,tent,time,false,{
    seed:7,targets:[tent,{...tent,x:-32},lot,{...lot,kind:'tavern',x:-24},field]
  })
  assert.equal(back.doorOpen,undefined)
  assert.deepEqual(back.targets,[field])
  assert.deepEqual(back.lineVisits.map(v => v.line.x),[-80])
})
