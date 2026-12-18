import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'
import { sections } from '../src/game/harbor-land.ts'
import { grassBounds } from '../src/harbor/plot-grid.ts'

test('production lamps occupy corner studs and face the adjoining paved road', async t => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  const { productionStreetlights } = await server.ssrLoadModule('/src/harbor/coast.ts')
  const { roadPlan } = await server.ssrLoadModule('/src/harbor/production-roads.ts')
  const { lamp } = await server.ssrLoadModule('/src/harbor/gardens.ts')
  const { Kit } = await server.ssrLoadModule('/src/harbor/bricks.ts')

  // A shared road tile can belong to either block, including at the short wings.
  const roads = roadPlan().blocks.flat()
  const paved = (x, z) => roads.some(([a, b, w, d]) => x >= a && x < a+w && z >= b && z < b+d)
  const corners = new Map()
  for (const { x, z, strip } of sections) {
    const { left, right, top, bottom } = grassBounds(!!strip)
    corners.set([x+left+.5, z+bottom-.5].join(), -1)
    if (!strip) corners.set([x+right-.5, z+top+.5].join(), 1)
  }
  productionStreetlights((posts, x, z, style, direction) => {
    const key = [x, z].join()
    assert.equal(style, 3)
    assert.equal(direction, corners.get(key), key)
    assert.ok(corners.delete(key), key)
    assert.ok(!paved(x, z) && paved(x+direction, z) && paved(x, z-direction), key)

    const lenses = new Kit(), lights = []
    lamp(posts, lenses, lights, x, z, style, 0, direction)
    const [shade, cap] = posts.parts.get('b').slice(-2)
    for (const { matrix } of [shade, cap]) {
      const e = matrix.elements
      assert.equal(Math.sign(e[1]), direction, key)
      assert.equal(Math.sign(e[12] - x), direction, key)
    }
    const [lens] = lenses.parts.get('b')
    const m = lens.matrix.elements
    assert.equal(m[12], x + 1.611 * direction, key)
    assert.equal(m[14], z, key)
    assert.ok(paved(m[12], m[14]), key)
    assert.equal(Math.sign(m[1]), direction, key)
    assert.ok(Math.abs(m[13] - 5.33) < 1e-9, key)
    assert.deepEqual(lights, [[m[12], 5.33, z, 1.96]], key)
  })
  assert.equal(corners.size, 0)
})
