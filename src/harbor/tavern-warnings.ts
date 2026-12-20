import { Container, Graphics, GraphicsContext, Sprite, Texture } from '../gl-ui/index.ts'

type Roof = { x: number, y: number }

// The map surface handles taps and drags. The frame, icon and hit boxes
// share the bubble's local coordinates at the camera's default zoom.
export function mountTavernWarnings(parent: Container, hudBottom: number, icon: () => Texture | undefined) {
  const layer = parent.addChild(new Container({ label: 'tavern-warnings', eventMode: 'none' }))
  const frame = new GraphicsContext()
  const fill = 0xfff6df
  const border = { color: 0x5a3a22, width: 1.5 }
  frame.roundRect(-20, -20, 40, 40, 10).fill(fill).stroke(border)
  frame.poly([-7, 18, 0, 26, 7, 18]).fill(fill)
  frame.moveTo(-6, 20).lineTo(0, 26).lineTo(6, 20).stroke(border)
  layer.once('destroyed', () => frame.destroy())

  const bubbles: { node: Container, image: Sprite }[] = []
  let visible = 0
  function createBubble() {
    const node = layer.addChild(new Container())
    node.addChild(new Graphics(frame))
    const image = node.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true }))
    image.anchor.set(.5)
    const bubble = { node, image }
    bubbles.push(bubble)
    return bubble
  }

  return {
    update(roofs?: readonly Roof[], zoom = 1) {
      const texture = roofs?.length ? icon() : undefined
      let count = 0, changed = false
      if (texture && roofs) for (const roof of roofs) {
        const x = Math.round(roof.x), y = Math.round(roof.y) - 28 * zoom
        if (y - 22 * zoom < hudBottom) continue
        const { node, image } = bubbles[count] ?? createBubble()
        count++
        if (image.texture !== texture) {
          image.texture = texture
          image.scale.set(32 / Math.max(texture.width, texture.height))
          changed = true
        }
        if (node.x !== x || node.y !== y || node.scale.x !== zoom) {
          node.position.set(x, y)
          node.scale.set(zoom)
          changed = true
        }
        node.visible = true
      }
      for (let i = count; i < visible; i++) bubbles[i].node.visible = false
      changed ||= count !== visible
      visible = count
      return changed
    },
    hit(x: number, y: number) {
      for (let i = 0; i < visible; i++) {
        const { node } = bubbles[i]
        const dx = Math.abs(x - node.x) / node.scale.x, dy = (y - node.y) / node.scale.y
        if ((dx <= 22 && Math.abs(dy) <= 22) || (dx <= 6 && dy > 22 && dy <= 26)) return true
      }
      return false
    },
  }
}
