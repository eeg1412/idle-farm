import { orchardTree } from './crops/orchard'
import type { TreeSocket } from './tree-lights'

// Indices into the mature tree's tips, spread around the trunk. In particular
// the open peach and almond crowns use the low front pair and the rear limb.
const branches: Partial<Record<string, readonly [number, number, number]>> = {
  // On clipped evergreens and low citrus the middle pair lights the foliage
  // below. The lowest plates would conceal the entire throw from above.
  C05: [0, 1, 4], C08: [5, 6, 3], C09: [0, 1, 5], C11: [0, 4, 6],
  C12: [0, 1, 5], C23: [3, 4, 5], C24: [2, 3, 4], C25: [5, 6, 4],
  C26: [0, 1, 4], C27: [0, 1, 4], C28: [5, 6, 4], C29: [0, 1, 2],
  C30: [0, 1, 5], C31: [0, 1, 4], C32: [0, 1, 3], C44: [5, 1, 3],
  C46: [0, 1, 5], C49: [0, 1, 3], C67: [0, 1, 3], C68: [0, 1, 5],
  C83: [0, 1, 4], C87: [2, 3, 4],
}

// cropDecoration seats the unscaled single tree on the soil at .59. Limit
// the throw to its height above that surface, even for low citrus crowns.
function underLeaf(light: TreeSocket, x: number, y: number, z: number, trunkX: number, aimY: number, power = .74) {
  light(x, y + .59, z, Math.min(2.67, y), power, trunkX - x, aimY - y, -z)
}

function palmLights(coconut: boolean, light: TreeSocket) {
  // exotic.palm at stage 4, root (0,0). Use the descending outer leaf
  // sections, beyond the bunch of fruit underneath the central joint.
  const h = coconut ? 3.82 : 2.95, lean = coconut ? .32 : 0
  const count = coconut ? 8 : 6
  for (const i of coconut ? [0, 3, 5] : [0, 2, 4]) {
    const a = i * 2 * Math.PI / count + .17
    const len = .68 + .41 * Math.abs(Math.cos(a))
    const t = .72
    const r = len * (.61 + .39 * t)
    const y = h + .2 + .25 * (i % 3) - .45 * t - .12
    const aimY = y - 1.4
    underLeaf(light, lean + r * Math.cos(a), y, r * Math.sin(a), lean * aimY / h, aimY, coconut ? .42 : .24)
  }
}

export function cropTreeLights(id: string, light: TreeSocket): void {
  if (id === 'C43' || id === 'C45') return palmLights(id === 'C45', light)
  const tree = orchardTree(Number(id.slice(1))), indices = branches[id]
  if (!tree || !indices) throw new Error(`Missing tree light locations for ${id}`)

  // orchard.canopy centres its lower plate on the branch tip. Step inward
  // from the fruit and to the opposite side of the bend in orchard.grown.
  const { crown, fork, tips } = tree
  const halfHeight = crown === 'fan' || crown === 'weeping' ? .16
    : crown === 'tower' || crown === 'spray' ? .24 : .29
  const lean = id === 'C27' || id === 'C32' || id === 'C83' ? -.34 : 0
  for (const i of indices) {
    const [x, y, z] = tips[i]
    const r = Math.hypot(x, z)
    const px = x + (.26 * z - .2 * x) / r
    const pz = z - (.26 * x + .2 * z) / r
    const py = y - halfHeight - .12
    const aimY = Math.min(fork, py - .55)
    underLeaf(light, px, py, pz, lean * aimY / fork, aimY)
  }
}
