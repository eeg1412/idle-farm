import type { Container, Texture } from '../gl-ui/index.ts'
import { mountRoofBubbles, roofBubbleFits, type RoofPoint } from './roof-bubble.ts'

export function mountTavernWarnings(parent: Container, hudBottom: number, icon: () => Texture | undefined) {
  const { layer, create } = mountRoofBubbles(parent, 'tavern-warnings', 1)
  const bubbles: ReturnType<typeof create>[] = []
  let visible = 0

  return {
    update(roofs?: readonly RoofPoint[], zoom = 1) {
      if (layer.destroyed) return false
      const texture = roofs?.length ? icon() : undefined
      let count = 0, changed = false
      if (texture && !texture.destroyed && roofs) for (const roof of roofs) {
        if (!roofBubbleFits(roof.y, zoom, hudBottom)) continue
        const bubble = bubbles[count] ??= create()
        count++
        if (bubble.setIcon(0, texture)) changed = true
        if (bubble.place(roof, zoom)) changed = true
      }
      for (let i = count; i < visible; i++) bubbles[i].node.visible = false
      changed ||= count !== visible
      visible = count
      return changed
    },
    hit(x: number, y: number) {
      for (let i = 0; i < visible; i++) {
        if (bubbles[i].hitColumn(x, y) !== null) return true
      }
      return false
    },
  }
}
