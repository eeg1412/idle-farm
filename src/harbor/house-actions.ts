import type { Container, Texture } from '../gl-ui/index.ts'
import { mountRoofBubbles, roofBubbleFits, roofBubbleTop, type RoofPoint } from './roof-bubble.ts'

export type HouseActionId = 'edit' | 'roofColor' | 'rename' | 'enter'
export type HouseActionIconId =
  | 'harbor-house-edit'
  | 'harbor-house-roof-color'
  | 'harbor-house-rename'
  | 'harbor-house-enter'
export type HouseActionIconLookup = (id: HouseActionIconId) => Texture | undefined
export type HouseRoofPoint = RoofPoint
export type HouseTarget = { kind: string; x: number; z: number; turn: number; instanceId?: number }

const actions = [
  { id: 'edit', iconId: 'harbor-house-edit' },
  { id: 'roofColor', iconId: 'harbor-house-roof-color' },
  { id: 'rename', iconId: 'harbor-house-rename' },
  { id: 'enter', iconId: 'harbor-house-enter' },
] as const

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
  const { layer, create } = mountRoofBubbles(parent, 'house-actions', actions.length)
  const bubble = create()
  let selected: HouseTarget | null = null

  function dismiss(): boolean {
    const wasActive = selected !== null || bubble.node.visible
    selected = null
    if (!layer.destroyed) bubble.node.visible = false
    return wasActive
  }

  function applyLayout(roof: HouseRoofPoint | null, zoom = 1): boolean {
    if (layer.destroyed || !selected || !roof) return dismiss()
    if (!roofBubbleFits(roof.y, zoom, hudBottom, height)) return dismiss()

    let changed = bubble.place(roof, zoom)
    for (let i = 0; i < actions.length; i++) {
      if (bubble.setIcon(i, icon?.(actions[i].iconId))) changed = true
    }
    return changed
  }

  return {
    get visible() {
      return !layer.destroyed && bubble.node.visible && selected !== null
    },
    get selected() {
      return selected
    },
    topAt: roofBubbleTop,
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
      if (!selected || x < 0 || x > width || y < hudBottom || y > height) return null
      const column = bubble.hitColumn(x, y)
      return column === null ? null : actions[column].id
    },
    actionBounds(id: HouseActionId): { left: number; top: number; right: number; bottom: number } | null {
      if (layer.destroyed || !selected || !bubble.node.visible) return null
      const index = actions.findIndex((action) => action.id === id)
      return index < 0 ? null : bubble.columnBounds(index)
    },
  }
}
