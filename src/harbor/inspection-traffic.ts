import { period, trips } from './traffic-network.ts'

// Four trafficCar styles, including lamps, plates and wheel hubs. Keep room
// for the inspector's hat in any orientation, plus a gap on each side.
const halfLength = 2.25, halfWidth = 1.25, clearance = 1.3 + .15
const turningRadius = Math.hypot(halfLength, halfWidth)
const cell = 12, step = .125

type Sweep = {
  minX:number, maxX:number, minZ:number, maxZ:number
  from:number, to:number, starts:number[]
}
type Route = typeof trips[number]['route']
type Grid = Map<number, Map<number, Sweep[]>>
const bucket = (value:number) => Math.floor(value / cell)

function buildGrid() {
  const grid:Grid = new Map()
  const schedules = new Map<Route, number[]>()
  for (const {route, at} of trips) {
    let starts = schedules.get(route)
    if (!starts) schedules.set(route, starts = [])
    starts.push(at - route.center)
  }
  for (const [route, starts] of schedules) {
    const p = {x:0, z:0, yaw:0, distance:0}
    route.sample(0, p)
    for (let from = 0; from < route.duration; from += step) {
      const {x, z, yaw} = p
      const to = Math.min(from + step, route.duration)
      route.sample(to, p)
      // Even the shortest quarter turn lasts > .75 s, with straight
      // sections between turns. Both coordinates are monotone within this
      // slice, including across speed changes and straight/arc joins.
      const straight = yaw === p.yaw
      const dx = clearance + (straight ? (x === p.x ? halfWidth : halfLength) : turningRadius)
      const dz = clearance + (straight ? (z === p.z ? halfWidth : halfLength) : turningRadius)
      const box = {
        minX:Math.min(x, p.x) - dx, maxX:Math.max(x, p.x) + dx,
        minZ:Math.min(z, p.z) - dz, maxZ:Math.max(z, p.z) + dz,
        from, to, starts
      }
      for (let i = bucket(box.minX); i <= bucket(box.maxX); i++) {
        let column = grid.get(i)
        if (!column) grid.set(i, column = new Map())
        for (let j = bucket(box.minZ); j <= bucket(box.maxZ); j++) {
          let boxes = column.get(j)
          if (!boxes) column.set(j, boxes = [])
          boxes.push(box)
        }
      }
    }
  }
  return grid
}

// Built once on the first route request, independent of camera and fleet.
let grid:Grid | undefined
export function safeStop(x:number, z:number):boolean {
  const boxes = (grid ??= buildGrid()).get(bucket(x))?.get(bucket(z))
  if (boxes) for (const b of boxes) {
    if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) return false
  }
  return true
}

// One axis-aligned leg between safe stops. All times are traffic elapsed
// seconds. A sweep occupied during [from,to] and reached by the walker
// during [enter,exit] forbids departures in [from-exit,to-enter].
export function safeDeparture(ax:number, az:number, bx:number, bz:number, earliest:number, speed:number):number {
  const horizontal = ax !== bx
  const start = horizontal ? ax : az, end = horizontal ? bx : bz
  const duration = Math.abs(end - start) / speed
  const rate = Math.sign(end - start) / speed
  const minX = Math.min(ax, bx), maxX = Math.max(ax, bx)
  const minZ = Math.min(az, bz), maxZ = Math.max(az, bz)
  const firstX = bucket(minX), firstZ = bucket(minZ)
  const index = (grid ??= buildGrid())
  type Window = {lo:number, hi:number, starts:number[]}
  const windows:Window[] = []
  let last:Window | undefined
  for (let i = firstX; i <= bucket(maxX); i++) {
    const column = index.get(i)
    if (!column) continue
    for (let j = firstZ; j <= bucket(maxZ); j++) {
      const boxes = column.get(j)
      if (!boxes) continue
      for (const b of boxes) {
        if (b.maxX < minX || b.minX > maxX || b.maxZ < minZ || b.minZ > maxZ) continue
        // A sweep spanning cells belongs to the first shared cell only.
        if ((i > firstX && b.minX < i * cell) || (j > firstZ && b.minZ < j * cell)) continue
        const a = ((horizontal ? b.minX : b.minZ) - start) * rate
        const c = ((horizontal ? b.maxX : b.maxZ) - start) * rate
        const enter = Math.max(0, Math.min(a, c)), exit = Math.min(duration, Math.max(a, c))
        // Combine adjacent slices before expanding the route's timetable.
        const lo = b.from - exit, hi = b.to - enter
        if (last && last.starts === b.starts && lo <= last.hi && hi >= last.lo) {
          last.lo = Math.min(last.lo, lo)
          last.hi = Math.max(last.hi, hi)
        } else {
          last = {lo, hi, starts:b.starts}
          windows.push(last)
        }
      }
    }
  }
  if (!last) return earliest
  const blocked:{lo:number, hi:number}[] = []
  let wait = 0
  for (const w of windows) {
    // Pad closed endpoints so a departure after waiting clears the box.
    const width = w.hi - w.lo + .002
    if (width >= period) return Infinity
    for (const offset of w.starts) {
      // Fold around earliest, retaining the tail across the cycle seam.
      const t = offset + w.lo - .001 - earliest
      const lo = t - Math.floor(t / period) * period, hi = lo + width
      if (hi > period) wait = Math.max(wait, hi - period)
      if (lo === 0) wait = Math.max(wait, hi)
      blocked.push({lo, hi})
    }
  }
  if (!wait) return earliest
  blocked.sort((a, b) => a.lo - b.lo)
  for (const {lo, hi} of blocked) {
    if (lo > wait) break
    wait = Math.max(wait, hi)
    if (wait >= period) return Infinity
  }
  return earliest + wait
}
