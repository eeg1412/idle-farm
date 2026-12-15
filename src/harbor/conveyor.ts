import visuals from '../content/workshop-visuals.json' with { type: 'json' }
import {
  syncWorkshopMotion, workshopConveyorPace, workshopInputSchedule, workshopMaterialMix,
} from '../view/workshop-layout.js'
import { Kit } from './bricks'
import { boardWidth } from './plot-grid'
import { Line, smooth } from './line-parts'

// Convert the original pixels/ms and spacing to studs. The visible part of
// each run extends from just inside the housing to the outermost roller.
const { conveyor } = visuals
// Six working columns, with the seventh reserved for the progress lights.
// Keep physical links, shadows and both product paths on the same axis.
export const beltSpan = boardWidth-1, beltX = -.5, beltZ = 1.5
const halfDeck = beltSpan/2
const unit = 1.47 / conveyor.inputSize
const inputSize = unit * conveyor.inputSize, outputSize = unit * conveyor.outputSize
const inputGap = unit * (conveyor.inputSize + conveyor.inputGap)
const outputGap = outputSize * (1 - conveyor.outputOverlap)
const inside = .58, edge = halfDeck-.22, distance = edge - inside
const inputSlots = Math.ceil(distance / inputGap)
const outputSlots = Math.ceil(distance / outputGap)
// A boosted batch shorter than one trip still has time to take one ingredient.
const speedFor = (duration: number) => Math.max(unit * conveyor.speed, distance / duration)

type Batch = { start: number, end: number, inputs: [string, number][] }
type Settled = { start: number, duration: number, amount: number }
type Motion = { id: string, batch?: Batch, outputs?: Settled[] }
type Icon = ReturnType<Line['icon']>

function inputPlan(batch: Batch, id: string) {
  const duration = batch.end - batch.start
  const speed = speedFor(duration)
  const total = batch.inputs.reduce((sum, [, count]) => sum + count, 0)
  const travel = Math.min(duration, distance / speed)
  const { count, interval } = workshopInputSchedule(total, duration, speed, inputGap, travel)
  const material = workshopMaterialMix(batch.inputs, id, batch.start, count)
  return { speed, travel, count, interval, material }
}

function outputPlan({ start, duration, amount }: Settled, index: number, windows: Settled[]) {
  const speed = speedFor(duration)
  const { count, interval } = workshopConveyorPace(amount, duration, speed, outputGap)
  // Trim emissions if the following batch was faster.
  const limit = (windows[index + 1]?.start ?? Infinity) - outputGap / speed + 1e-6
  const last = interval ? Math.min(count - 1, Math.floor((limit - start) / interval)) : -1
  return { start, speed, travel: distance / speed, interval, last }
}

// After production stops, advance only for the time covered by real product
// trips. Overlapping trips share the same belt, sparse ones leave idle gaps.
function tailOffset(windows: ReturnType<typeof outputPlan>[], now: number) {
  const tail = windows.at(-1)
  if (!tail || tail.last < 0) return 0
  const { start, speed, interval, travel, last } = tail
  const elapsed = Math.max(0, now - start)
  const i = Math.min(last, Math.floor(elapsed / interval))
  const moving = i * Math.min(travel, interval) + Math.min(travel, elapsed - i * interval)
  let offset = moving * speed
  // A speed-up can leave a slower product from an older window in flight.
  let until = start + last * interval + travel
  for (let j = windows.length - 2; j >= 0 && now > until; j--) {
    const prev = windows[j]
    if (prev.last < 0) continue
    const end = prev.start + prev.last * prev.interval + prev.travel
    if (end > until) {
      offset += (Math.min(now, end) - until) * prev.speed
      until = end
    }
  }
  return offset
}

export function conveyorMotion(line: Line, inputs: string[], pitch: number, moveBelt: (offset: number) => void) {
  const id = line.id
  moveBelt(0)
  if (!id) return

  function pool(item: string, count: number, size: number) {
    return Array.from({ length: count }, () => {
      const icon = line.icon(item, 0, 1.61, beltZ, size)
      icon.center.set(.5, .21)
      icon.visible = false
      return icon
    })
  }
  const materials = new Map(inputs.map(item => [item, pool(item, inputSlots, inputSize)]))
  const products = pool(id, outputSlots, outputSize)
  // Share the same thin disk geometry and fade material across all recipes.
  // Only simultaneous crossings need a shadow, regardless of ingredient count.
  const disk = new Kit()
  disk.cyl(0,0,0,.5,.006,0x142036)
  const shadows = Array.from({ length: inputSlots + outputSlots }, () => {
    const group = line.part(disk, 0, 1.47, beltZ)
    group.traverse(part => { part.castShadow = false })
    group.scale.z = .52
    const fade = line.fade(group)
    fade(0)
    return { group, fade }
  })
  const visible: Icon[] = []
  function clearIcons() {
    for (let i = 0; i < visible.length; i++) {
      visible[i].visible = false
      shadows[i].fade(0)
    }
    visible.length = 0
  }
  function show(icon: Icon, x: number) {
    const d = Math.abs(x)
    // The front casting and lintel occlude the billboard. Fade the remaining
    // sliver inside the dark throat for views looking along the conveyor.
    icon.userData.opacity = smooth(d, inside, 1.18) * (1 - smooth(d, edge-.65, edge))
    icon.position.x = beltX + x
    icon.visible = true
    const shadow = shadows[visible.length]
    shadow.group.position.x = icon.position.x
    shadow.group.scale.x = Math.min(.66 * icon.scale.x, 2 * (halfDeck - .1 - d))
    shadow.fade(.55 * icon.userData.opacity)
    visible.push(icon)
  }

  let motion: Motion = { id }
  let feed: ReturnType<typeof inputPlan> | undefined
  let outputs: ReturnType<typeof outputPlan>[] = []
  let phase = 0
  line.onReset.push(() => {
    motion = { id }
    feed = undefined
    outputs = []
    phase = 0
    moveBelt(phase)
    clearIcons()
  })
  line.actions.push((_t, _p, running, now, station) => {
    clearIcons()
    if (!station) return
    const previous = motion.batch, next = station.batch
    // Paid inputs and yield are locked for each station batch. Cache the mix
    // and emission windows at rollover, including a transition to idle.
    if (previous?.start !== next?.start || previous?.end !== next?.end) {
      if (previous && feed) {
        const elapsed = Math.max(0, Math.min(now, previous.end) - previous.start)
        phase = (phase + elapsed * feed.speed) % pitch
        moveBelt(phase)
      } else if (next) {
        phase = (phase + tailOffset(outputs, next.start)) % pitch
      }
      syncWorkshopMotion(motion, station, now)
      feed = motion.batch && inputPlan(motion.batch, id)
      outputs = (motion.outputs ?? []).map(outputPlan)
    }
    if (running && motion.batch && feed) {
      // A snapshot can outlive its scheduled end until the next world tick.
      const since = Math.max(0, Math.min(now, motion.batch.end) - motion.batch.start)
      const { travel, speed, interval, count, material } = feed
      moveBelt((phase + since * speed) % pitch)
      const first = Math.max(0, Math.floor((since - travel) / interval) + 1)
      const last = Math.min(count - 1, Math.floor(since / interval))
      for (let i = first; i <= last; i++) {
        const icon = materials.get(material(i))?.[i % inputSlots]
        if (icon) show(icon, -edge + speed * (since - i * interval))
      }
    }

    // Only a settled batch emits products. Keep the press and mill stopped
    // when the conveyor is just clearing the last batch.
    if (!motion.batch && outputs.length) moveBelt((phase + tailOffset(outputs, now)) % pitch)
    let slot = 0
    for (const { start, speed, travel, interval, last } of outputs) {
      const since = now - start
      if (last < 0 || since < 0 || since >= last * interval + travel) continue
      const first = Math.max(0, Math.floor((since - travel) / interval) + 1)
      const latest = Math.min(last, Math.floor(since / interval))
      for (let i = first; i <= latest && slot < products.length; i++) {
        show(products[slot++], inside + speed * (since - i * interval))
      }
    }
  })
}
