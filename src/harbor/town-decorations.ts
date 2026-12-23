import { Matrix4 } from 'three'
import { Kit } from './bricks'
import { bush, flower } from './gardens'
import { tree, type LeafAnchor } from './trees'

const slate = 0x607584, stone = 0xb2c2be
const wood = 0x98552a, cream = 0xfff4cf, clay = 0xd66832
const sides = [-1, 1]

// Town trees start at zero. Move their feet onto the soil and scale small
// garden sets as a whole, including their fixed-width tiles, before batching.
function mount(k: Kit, y: number, scale: number, draw: (piece: Kit) => void) {
  const piece = new Kit()
  draw(piece)
  const transform = new Matrix4().makeScale(scale, scale, scale).setPosition(0, y, 0)
  for (const [shape, parts] of piece.parts) {
    for (const part of parts) part.matrix.premultiply(transform)
    const batch = k.parts.get(shape)
    if (batch) batch.push(...parts)
    else k.parts.set(shape, parts)
  }
}

function shrubs(k: Kit, kind: string) {
  if (kind === 'hedge') {
    bush(k, 0, 0, 1, 1.35, .4)
    for (const s of sides) bush(k, 2 * s, 0, 4, .92, .4)
  } else if (kind === 'clipped') {
    k.tile(0, .4, 0, 5, 3, stone, .2)
    k.tile(0, .6, 0, 3, 3, slate)
    bush(k, 0, 0, 4, 1.65, 1)
    for (const s of sides) bush(k, 2 * s, 1, 4, 1, .6)
  } else if (kind === 'groundcover') {
    mount(k, .4, 2.5, p => bush(p, 0, 0, 5))
  } else if (kind === 'fern') {
    bush(k, 0, -1, 2, 1.6, .4)
    for (const s of sides) bush(k, s, 1, 2, 1, .4)
  } else if (kind === 'berries') {
    bush(k, 0, 0, 3, 2, .4)
  } else {
    bush(k, 0, -1, 0, 1.55, .4)
    for (const s of sides) bush(k, 2 * s, 1, 0, 1, .4)
  }
}

function flowerBed(k: Kit, kind: string) {
  if (kind === 'flowerPots') {
    mount(k, .4, 2, p => flower(p, 0, 0, 0))
  } else if (kind === 'border') {
    // Two tiers keep even the shortest blossoms visible from the front.
    for (const s of sides) {
      const z = .5 + s
      const height = s < 0 ? .8 : .2
      k.tile(0, .4, z, 5, 2, clay, height)
      flower(k, 0, z, 1, 1, .4 + height)
      for (const t of sides) k.plate(2 * t, .4 + height, z, 1, 2, cream, .3)
    }
  } else if (kind === 'trellis') {
    k.tile(0, .4, 0, 5, 3, wood)
    mount(k, .8, 2, p => flower(p, 0, 0, 2))
  } else if (kind === 'wildflowers') {
    mount(k, .4, 2.5, p => flower(p, 0, 0, 4))
  } else {
    const pond = kind === 'waterLilies'
    const edge = pond ? stone : wood
    k.tile(0, .4, 0, 5, 5, pond ? slate : clay)
    // Scale just the flowers. The pond's bricks share the stone rim's pitch.
    if (pond) flower(k, 0, 0, 'waterLilies', 1.5, .8)
    else mount(k, .8, 1.5, p => flower(p, 0, 0, 3))
    for (const s of sides) {
      k.tile(0, .8, 2 * s, 5, 1, edge)
      k.tile(2 * s, .8, 0, 1, 3, edge)
      for (const t of sides) k.gridStud(2 * s, 1.19, 2 * t, edge)
    }
  }
}

function specimen(k: Kit, type: number) {
  if (type === 6) {
    k.tile(0, .4, 0, 5, 3, wood)
    k.tile(0, .8, 0, 5, 3, slate, .2)
    mount(k, 1, .92, p => tree(p, 0, 0, type, 1))
    return
  }
  mount(k, .4, 1, p => tree(p, 0, 0, type, 1))
}

export function townDecoration(k: Kit, kind: string, underLeaf?: LeafAnchor): void {
  switch (kind) {
    case 'shrub': case 'hedge': case 'fern': case 'berries': case 'clipped': case 'groundcover':
      return shrubs(k, kind)
    case 'flowerPots': case 'border': case 'trellis': case 'tulips': case 'wildflowers': case 'waterLilies':
      return flowerBed(k, kind)
    case 'birch':
      return mount(k, .4, 1, p => tree(p, 0, 0, 4, 1, 0,
        underLeaf && ((x,y,z) => underLeaf(x, y + .4, z))))
    case 'palm': return specimen(k, 5)
    case 'bonsai': return specimen(k, 6)
    case 'baobab': return specimen(k, 8)
    case 'winter': return specimen(k, 9)
  }
}
