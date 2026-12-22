import { Container, Graphics, GraphicsContext, Sprite, Texture } from '../gl-ui/index.ts'

export type HouseActionId = 'edit' | 'rename' | 'enter'
export type HouseActionIconId = 'harbor-house-edit' | 'harbor-house-rename' | 'harbor-house-enter'
export type HouseActionIconLookup = (id: HouseActionIconId) => Texture | undefined
export type HouseRoofPoint = { x: number; y: number }
export type HouseTarget = { kind: string; x: number; z: number; turn: number; instanceId?: number }

const iconOffsetX = 42
const pairHalfSpan = 65
const marginX = 8
const iconSize = 32

type ActionIcon = {
  id: HouseActionId
  iconId: HouseActionIconId
  sprite: Sprite
}

export function mountHouseActions(
  parent: Container,
  {
    width,
    height,
    hudBottom,
    icon,
  }: {
    width: number
    height: number
    hudBottom: number
    icon?: HouseActionIconLookup
  },
) {
  const layer = parent.addChild(new Container({ label: 'house-actions', eventMode: 'none' }))
  layer.interactiveChildren = false

  const frame = new GraphicsContext()
  const fill = 0xfff6df
  const border = { color: 0x5a3a22, width: 1.5 }
  frame.roundRect(-63, -20, 126, 40, 10).fill(fill).stroke(border)
  frame.poly([-7, 18, 0, 26, 7, 18]).fill(fill)
  frame.moveTo(-6, 20).lineTo(0, 26).lineTo(6, 20).stroke(border)
  // Subtle dividers separating the three icon columns.
  frame.moveTo(-21, -12).lineTo(-21, 12).stroke({ color: 0x5a3a22, width: 1, alpha: 0.22 })
  frame.moveTo(21, -12).lineTo(21, 12).stroke({ color: 0x5a3a22, width: 1, alpha: 0.22 })
  layer.once('destroyed', () => frame.destroy())

  const bubble = layer.addChild(new Container({ label: 'house-actions-bubble' }))
  bubble.addChild(new Graphics(frame))
  bubble.visible = false

  const specs: readonly { id: HouseActionId; iconId: HouseActionIconId; offsetX: number }[] = [
    { id: 'edit', iconId: 'harbor-house-edit', offsetX: -iconOffsetX },
    { id: 'rename', iconId: 'harbor-house-rename', offsetX: 0 },
    { id: 'enter', iconId: 'harbor-house-enter', offsetX: iconOffsetX },
  ]

  function syncIcon(entry: ActionIcon): boolean {
    const raw = icon?.(entry.iconId)
    const texture = raw && !raw.destroyed ? raw : undefined
    if (!texture) {
      if (!entry.sprite.visible && entry.sprite.texture === Texture.EMPTY) return false
      entry.sprite.texture = Texture.EMPTY
      entry.sprite.visible = false
      return true
    }
    let changed = false
    if (entry.sprite.texture !== texture) {
      entry.sprite.texture = texture
      const maxDim = Math.max(texture.width, texture.height)
      entry.sprite.scale.set(maxDim > 0 ? iconSize / maxDim : 1)
      changed = true
    }
    if (!entry.sprite.visible) {
      entry.sprite.visible = true
      changed = true
    }
    return changed
  }

  const icons: ActionIcon[] = specs.map((spec) => {
    const sprite = bubble.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true }))
    sprite.anchor.set(0.5)
    sprite.position.set(spec.offsetX, 0)
    sprite.visible = false
    return {
      id: spec.id,
      iconId: spec.iconId,
      sprite,
    }
  })

  let selected: HouseTarget | null = null

  function dismiss(): boolean {
    const wasActive = selected !== null || bubble.visible
    selected = null
    if (!layer.destroyed) bubble.visible = false
    return wasActive
  }

  function topAt(roofY: number, zoom = 1): number {
    return Math.round(roofY) - 50 * zoom
  }

  function applyLayout(roof: HouseRoofPoint | null, zoom = 1): boolean {
    if (layer.destroyed || !selected || !roof) return dismiss()
    const y = Math.round(roof.y) - 28 * zoom
    if (y - 22 * zoom < hudBottom || y + 26 * zoom > height) return dismiss()

    const minX = marginX + pairHalfSpan * zoom
    const maxX = width - marginX - pairHalfSpan * zoom
    const x = minX <= maxX
      ? Math.round(Math.max(minX, Math.min(maxX, roof.x)))
      : Math.round(width / 2)

    let changed = false
    for (const entry of icons) {
      if (syncIcon(entry)) changed = true
    }
    if (bubble.x !== x || bubble.y !== y) {
      bubble.position.set(x, y)
      changed = true
    }
    if (bubble.scale.x !== zoom) {
      bubble.scale.set(zoom)
      changed = true
    }
    if (!bubble.visible) {
      bubble.visible = true
      changed = true
    }
    return changed
  }

  return {
    get visible() {
      return !layer.destroyed && bubble.visible && selected !== null
    },
    get selected() {
      return selected
    },
    topAt,
    open(target: HouseTarget, roof: HouseRoofPoint | null, zoom = 1): boolean {
      if (layer.destroyed) return false
      selected = { ...target }
      return applyLayout(roof, zoom)
    },
    update(roof: HouseRoofPoint | null, zoom = 1): boolean {
      if (!selected) return false
      return applyLayout(roof, zoom)
    },
    dismiss,
    hit(x: number, y: number): HouseActionId | null {
      if (layer.destroyed || !bubble.visible || !selected) return null
      const scale = bubble.scale.x || 1
      const lx = (x - bubble.x) / scale
      const ly = (y - bubble.y) / scale
      const inBody = Math.abs(lx) <= 63 && Math.abs(ly) <= 22
      const inTail = Math.abs(lx) <= 6 && ly > 22 && ly <= 26
      if (inBody || inTail) {
        if (lx < -21) return 'edit'
        if (lx <= 21) return 'rename'
        return 'enter'
      }
      return null
    },
  }
}
