import { Container, Graphics, GraphicsContext, Sprite, Texture } from '../gl-ui/index.ts'

export type HouseActionId = 'edit' | 'enter'
export type HouseActionIconId = 'harbor-house-edit' | 'harbor-house-enter'
export type HouseActionIconLookup = (id: HouseActionIconId) => Texture | undefined
export type HouseRoofPoint = { x: number; y: number }
export type HouseTarget = { kind: string; x: number; z: number; turn: number; instanceId?: number }

const buttonOffsetX = 24
const pairHalfSpan = 44
const marginX = 8
const iconSize = 32

type ActionButton = {
  id: HouseActionId
  iconId: HouseActionIconId
  offsetX: number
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
  frame.roundRect(-20, -20, 40, 40, 10).fill(fill).stroke(border)
  frame.poly([-7, 18, 0, 26, 7, 18]).fill(fill)
  frame.moveTo(-6, 20).lineTo(0, 26).lineTo(6, 20).stroke(border)
  layer.once('destroyed', () => frame.destroy())

  const pair = layer.addChild(new Container({ label: 'house-actions-pair' }))
  pair.visible = false

  const specs: readonly { id: HouseActionId; iconId: HouseActionIconId; offsetX: number }[] = [
    { id: 'edit', iconId: 'harbor-house-edit', offsetX: -buttonOffsetX },
    { id: 'enter', iconId: 'harbor-house-enter', offsetX: buttonOffsetX },
  ]

  function syncIcon(btn: ActionButton): boolean {
    const raw = icon?.(btn.iconId)
    const texture = raw && !raw.destroyed ? raw : undefined
    if (!texture) {
      if (!btn.sprite.visible && btn.sprite.texture === Texture.EMPTY) return false
      btn.sprite.texture = Texture.EMPTY
      btn.sprite.visible = false
      return true
    }
    let changed = false
    if (btn.sprite.texture !== texture) {
      btn.sprite.texture = texture
      const maxDim = Math.max(texture.width, texture.height)
      btn.sprite.scale.set(maxDim > 0 ? iconSize / maxDim : 1)
      changed = true
    }
    if (!btn.sprite.visible) {
      btn.sprite.visible = true
      changed = true
    }
    return changed
  }

  const buttons: ActionButton[] = specs.map((spec) => {
    const node = pair.addChild(new Container({ label: 'house-action-' + spec.id }))
    node.position.set(spec.offsetX, 0)
    node.addChild(new Graphics(frame))

    const sprite = node.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true }))
    sprite.anchor.set(0.5)
    sprite.visible = false

    return {
      id: spec.id,
      iconId: spec.iconId,
      offsetX: spec.offsetX,
      sprite,
    }
  })

  let selected: HouseTarget | null = null

  function dismiss(): boolean {
    const wasActive = selected !== null || pair.visible
    selected = null
    if (!layer.destroyed) pair.visible = false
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
    for (const btn of buttons) {
      if (syncIcon(btn)) changed = true
    }
    if (pair.x !== x || pair.y !== y) {
      pair.position.set(x, y)
      changed = true
    }
    if (pair.scale.x !== zoom) {
      pair.scale.set(zoom)
      changed = true
    }
    if (!pair.visible) {
      pair.visible = true
      changed = true
    }
    return changed
  }

  return {
    get visible() {
      return !layer.destroyed && pair.visible && selected !== null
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
      if (layer.destroyed || !pair.visible || !selected) return null
      const scale = pair.scale.x || 1
      const lx = (x - pair.x) / scale
      const ly = (y - pair.y) / scale
      for (const btn of buttons) {
        const dx = Math.abs(lx - btn.offsetX)
        if ((dx <= 22 && Math.abs(ly) <= 22) || (dx <= 6 && ly > 22 && ly <= 26)) return btn.id
      }
      return null
    },
  }
}
