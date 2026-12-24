import { Container, Graphics, GraphicsContext, Sprite, Texture } from '../gl-ui/index.ts'

export type RoofPoint = { x: number; y: number }

const rise = 28
const hitHalfHeight = 22
const tailTip = 26
const columnWidth = 42

export function roofBubbleTop(roofY: number, zoom = 1) {
  return Math.round(roofY) - (rise + hitHalfHeight) * zoom
}

export function roofBubbleFits(roofY: number, zoom: number, hudBottom: number, height = Infinity) {
  const bottom = Math.round(roofY) - rise * zoom + tailTip * zoom
  return roofBubbleTop(roofY, zoom) >= hudBottom && bottom <= height
}

// One frame per layer, shared by all the pooled nodes in it. The map handles
// gestures, so hit tests use the same local coordinates as the frame and icons.
export function mountRoofBubbles(parent: Container, label: string, columns: number) {
  const layer = parent.addChild(new Container({ label, eventMode: 'none' }))
  layer.interactiveChildren = false

  const halfWidth = columns === 1 ? 20 : columns * columnWidth / 2
  const hitHalfWidth = columns === 1 ? 22 : halfWidth
  const frame = new GraphicsContext()
  const fill = 0xfff6df
  const border = { color: 0x5a3a22, width: 1.5 }
  frame.roundRect(-halfWidth, -20, halfWidth * 2, 40, 10).fill(fill).stroke(border)
  frame.poly([-7, 18, 0, tailTip, 7, 18]).fill(fill)
  frame.moveTo(-6, 20).lineTo(0, tailTip).lineTo(6, 20).stroke(border)
  for (let i = 1; i < columns; i++) {
    const x = (i - columns / 2) * columnWidth
    frame.moveTo(x, -12).lineTo(x, 12).stroke({ color: border.color, width: 1, alpha: 0.22 })
  }
  layer.once('destroyed', () => frame.destroy())

  function create() {
    const node = layer.addChild(new Container({ label: `${label}-bubble` }))
    node.visible = false
    node.addChild(new Graphics(frame))
    const images = Array.from({ length: columns }, (_, index) => {
      const image = node.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true }))
      image.anchor.set(.5)
      image.x = (index - (columns - 1) / 2) * columnWidth
      image.visible = false
      return image
    })

    function setIcon(index: number, texture?: Texture) {
      const image = images[index]
      const visible = !!texture && !texture.destroyed
      const next = visible ? texture : Texture.EMPTY
      if (image.texture === next && image.visible === visible) return false
      image.texture = next
      image.visible = visible
      if (visible) {
        const size = Math.max(next.width, next.height)
        image.scale.set(size > 0 ? 32 / size : 1)
      }
      return true
    }

    function place(roof: RoofPoint, zoom: number) {
      // Clip at the canvas edge. Moving the node to fit would detach the tail.
      const x = Math.round(roof.x), y = Math.round(roof.y) - rise * zoom
      if (node.visible && node.x === x && node.y === y && node.scale.x === zoom) return false
      node.position.set(x, y)
      node.scale.set(zoom)
      node.visible = true
      return true
    }

    function hitColumn(x: number, y: number): number | null {
      if (layer.destroyed || !node.visible) return null
      const dx = (x - node.x) / node.scale.x, dy = (y - node.y) / node.scale.y
      const body = Math.abs(dx) <= hitHalfWidth && Math.abs(dy) <= hitHalfHeight
      const tail = Math.abs(dx) <= 6 && dy > hitHalfHeight && dy <= tailTip
      if (!body && !tail) return null
      if (columns === 1) return 0
      return Math.max(0, Math.min(columns - 1, Math.floor((dx + halfWidth) / columnWidth)))
    }

    function columnBounds(index: number): { left: number; top: number; right: number; bottom: number } | null {
      if (layer.destroyed || !node.visible || index < 0 || index >= columns) return null
      const scaleX = node.scale.x
      const scaleY = node.scale.y
      const colLeft = columns === 1 ? -hitHalfWidth : -halfWidth + index * columnWidth
      const colRight = columns === 1 ? hitHalfWidth : colLeft + columnWidth
      return {
        left: node.x + colLeft * scaleX,
        top: node.y - hitHalfHeight * scaleY,
        right: node.x + colRight * scaleX,
        bottom: node.y + hitHalfHeight * scaleY,
      }
    }

    return { node, setIcon, place, hitColumn, columnBounds }
  }

  return { layer, create }
}
