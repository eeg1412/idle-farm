import type { Container, Texture } from '../gl-ui/index.ts'
import { isEntertainmentKind } from '../game/entertainment-catalog.ts'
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

const houseActionList = [
  { id: 'edit', iconId: 'harbor-house-edit' },
  { id: 'roofColor', iconId: 'harbor-house-roof-color' },
  { id: 'rename', iconId: 'harbor-house-rename' },
  { id: 'enter', iconId: 'harbor-house-enter' },
] as const

const entertainmentActionList = [
  { id: 'edit', iconId: 'harbor-house-edit' },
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
  const houseLayer = mountRoofBubbles(parent, 'house-actions', houseActionList.length)
  const houseBubble = houseLayer.create()
  const entertainmentLayer = mountRoofBubbles(parent, 'entertainment-actions', entertainmentActionList.length)
  const entertainmentBubble = entertainmentLayer.create()
  let selected: HouseTarget | null = null

  function destroyed(): boolean {
    return houseLayer.layer.destroyed || entertainmentLayer.layer.destroyed
  }

  function activeConfig() {
    if (selected && isEntertainmentKind(selected.kind)) {
      return { bubble: entertainmentBubble, other: houseBubble, list: entertainmentActionList }
    }
    return { bubble: houseBubble, other: entertainmentBubble, list: houseActionList }
  }

  function dismiss(): boolean {
    const wasActive = selected !== null || houseBubble.node.visible || entertainmentBubble.node.visible
    selected = null
    if (!houseLayer.layer.destroyed) houseBubble.node.visible = false
    if (!entertainmentLayer.layer.destroyed) entertainmentBubble.node.visible = false
    return wasActive
  }

  function applyLayout(roof: HouseRoofPoint | null, zoom = 1): boolean {
    if (destroyed() || !selected || !roof) return dismiss()
    if (!roofBubbleFits(roof.y, zoom, hudBottom, height)) return dismiss()

    const { bubble, other, list } = activeConfig()
    let changed = false
    if (other.node.visible) {
      other.node.visible = false
      changed = true
    }
    if (bubble.place(roof, zoom)) changed = true
    for (let i = 0; i < list.length; i++) {
      if (bubble.setIcon(i, icon?.(list[i].iconId))) changed = true
    }
    return changed
  }

  return {
    get visible() {
      if (destroyed() || selected === null) return false
      return activeConfig().bubble.node.visible
    },
    get selected() {
      return selected
    },
    topAt: roofBubbleTop,
    open(target: HouseTarget, roof: HouseRoofPoint | null, zoom = 1): boolean {
      if (destroyed()) return false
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
      const { bubble, list } = activeConfig()
      const column = bubble.hitColumn(x, y)
      return column === null ? null : list[column].id
    },
    actionBounds(id: HouseActionId): { left: number; top: number; right: number; bottom: number } | null {
      if (destroyed() || !selected) return null
      const { bubble, list } = activeConfig()
      if (!bubble.node.visible) return null
      const index = list.findIndex((action) => action.id === id)
      return index < 0 ? null : bubble.columnBounds(index)
    },
  }
}
