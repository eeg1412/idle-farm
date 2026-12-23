import assert from 'node:assert/strict'
import test from 'node:test'
import { Container, Sprite, Texture } from '../src/gl-ui/index.ts'
import { mountHouseActions } from '../src/harbor/house-actions.ts'
import { mountTavernWarnings } from '../src/harbor/tavern-warnings.ts'

function fixture(t) {
  const parent = new Container()
  t.after(() => parent.destroy({ children: true }))
  const hudBottom = 60
  const warnings = mountTavernWarnings(parent, hudBottom, () => Texture.WHITE)
  return { parent, warnings, hudBottom, layer: parent.children[0] }
}

for (const zoom of [.58, 1, 5.5]) {
  test(`inn parking warning tracks the roof, tap area and HUD at zoom ${zoom}`, t => {
    const { warnings, hudBottom, layer } = fixture(t)
    const roof = { x: 200.2, y: 499.8 }
    const x = 200, y = 500 - 28 * zoom
    assert.ok(warnings.update([roof], zoom))
    const [bubble] = layer.children
    assert.deepEqual([bubble.x, bubble.y, bubble.scale.x, bubble.scale.y], [x, y, zoom, zoom])
    const image = bubble.children.find(child => child instanceof Sprite)
    assert.equal(image.texture, Texture.WHITE)
    assert.equal(image.width * bubble.scale.x, 32 * zoom)
    assert.equal(warnings.update([roof], zoom), false)
    const hit = (dx, dy) => warnings.hit(x + dx * zoom, y + dy * zoom)
    assert.ok(hit(0, 0) && hit(-21.9, -21.9) && hit(21.9, 21.9))
    assert.ok(!hit(22.1, 0) && !hit(-22.1, 0) && !hit(0, -22.1))
    assert.ok(hit(5.9, 25.9) && hit(-5.9, 23))
    assert.ok(!hit(6.1, 23) && !hit(0, 26.1))
    const edge = hudBottom + Math.round(50 * zoom)
    assert.ok(warnings.update([{ x, y: edge + 1 }], zoom))
    const visibleY = bubble.y
    assert.ok(bubble.visible && warnings.hit(x, visibleY))
    assert.ok(warnings.update([{ x, y: edge - 1 }], zoom))
    assert.ok(!bubble.visible && !warnings.hit(x, visibleY))
    assert.ok(warnings.update([roof], zoom))
    assert.ok(bubble.visible && hit(0, 0))
    assert.ok(warnings.update(undefined, zoom))
    assert.ok(!bubble.visible && !hit(0, 0))
  })
}

test('zoom alone updates warning hits when the bubble centre remains fixed', t => {
  const { warnings, layer } = fixture(t)
  warnings.update([{ x: 200, y: 428 }], 1)
  assert.equal(warnings.hit(240, 400), false)
  assert.ok(warnings.update([{ x: 200, y: 554 }], 5.5))
  const [bubble] = layer.children
  assert.deepEqual([bubble.x, bubble.y], [200, 400])
  assert.ok(warnings.hit(240, 400))
})

test('house and parking bubbles stay centred on the roof even when wider than the viewport', t => {
  const { parent, warnings, hudBottom, layer } = fixture(t)
  const width = 320
  const actions = mountHouseActions(parent, { width, height: 640, hudBottom, icon: () => Texture.WHITE })
  const target = { kind: 'villa', x: 5, z: 8, turn: 0 }
  const [house] = parent.children[1].children
  const left = { x: 1.2, y: 499.8 }, right = { x: width - 1.2, y: 499.8 }
  assert.ok(actions.open(target, left))
  for (const zoom of [.58, 1, 5.5]) {
    const y = 500 - 28 * zoom
    for (const roof of [left, right]) {
      assert.ok(actions.update(roof, zoom))
      assert.ok(warnings.update([roof], zoom))
      const x = Math.round(roof.x)
      for (const node of [house, layer.children[0]]) {
        assert.deepEqual([node.x, node.y, node.scale.x, node.scale.y], [x, y, zoom, zoom])
      }
      assert.deepEqual(actions.selected, target)
      assert.equal(actions.update(roof, zoom), false)
      assert.equal(actions.hit(x, y), 'rename')
      assert.equal(actions.hit(x, y + 25 * zoom), 'rename')
      assert.ok(warnings.hit(x, y + 25 * zoom))
      assert.equal(actions.hit(x - 42 * zoom, y), roof === left ? null : 'edit')
      assert.equal(actions.hit(x + 42 * zoom, y), roof === right ? null : 'enter')
    }
  }
  assert.ok(actions.update(null))
  assert.equal(actions.selected, null)
  assert.ok(!house.visible && !actions.visible)
  assert.equal(actions.hit(house.x, house.y), null)
  assert.equal(actions.update(left), false)
  assert.ok(warnings.update([]))
  assert.ok(!warnings.hit(house.x, house.y))
})

test('house actions dismiss when the roof no longer clears the HUD', t => {
  const { parent, hudBottom } = fixture(t)
  const actions = mountHouseActions(parent, { width: 320, height: 640, hudBottom })
  const roof = { x: 160, y: hudBottom + 100 }
  assert.equal(actions.topAt(roof.y, 2), hudBottom)
  actions.open({ kind: 'villa', x: 5, z: 8, turn: 0 }, roof, 2)
  assert.ok(actions.visible)
  assert.ok(actions.update({ x: roof.x, y: roof.y - 1 }, 2))
  assert.equal(actions.selected, null)
  assert.equal(actions.hit(160, hudBottom + 44), null)
})
