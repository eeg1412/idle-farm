import assert from 'node:assert/strict'
import test from 'node:test'
import { fireflyMask } from '../src/harbor/firefly-mask.ts'
import { boardOffset, boardWidth, plotWidth } from '../src/harbor/plot-grid.ts'

const corner = { kind: 'tavern', x: -160, z: -378 }
const neighbor = { ...corner, x: corner.x + plotWidth }
const parking = { ...corner, kind: 'parking', z: corner.z + plotWidth }

function pixel({ texture, origin }, x, z) {
  const { data, width, height } = texture.image
  const i = x - origin.x, j = z - origin.y
  assert.ok(i >= 0 && i < width && j >= 0 && j < height, `outside mask at ${x},${z}`)
  return data[j * width + i]
}

function checkBoard(mask, plot, value) {
  const start = boardOffset - boardWidth / 2
  for (let dx = start; dx <= start + boardWidth; dx++) {
    for (let dz = start; dz <= start + boardWidth; dz++) {
      assert.equal(pixel(mask, plot.x + dx, plot.z + dz), value)
    }
  }
}

test('adjacent taverns cover all wall corners and clear independently at the northwest map edge', t => {
  const mask = fireflyMask()
  t.after(() => mask.dispose())
  mask.indexTaverns([corner, neighbor, parking])
  checkBoard(mask, corner, 255)
  checkBoard(mask, neighbor, 255)
  checkBoard(mask, parking, 0)
  const edge = boardOffset - boardWidth / 2
  assert.equal(pixel(mask, corner.x + edge - 1, corner.z), 0)
  assert.equal(pixel(mask, corner.x, corner.z + edge - 1), 0)

  mask.indexTaverns([neighbor, parking])
  checkBoard(mask, corner, 0)
  checkBoard(mask, neighbor, 255)
  mask.indexTaverns([])
  assert.ok(mask.texture.image.data.every(value => value === 0))
})

test('moving and cancelling a tavern preview leaves the placed tavern mask intact', t => {
  const mask = fireflyMask()
  t.after(() => mask.dispose())
  mask.indexTaverns([corner])
  assert.equal(mask.preview.z, 0)
  for (const plot of [neighbor, { x: 160, z: -59 }]) {
    mask.previewTavern(plot)
    assert.deepEqual(mask.preview.toArray(), [plot.x + boardOffset, plot.z + boardOffset, 1])
    checkBoard(mask, plot, 0)
  }
  mask.previewTavern()
  assert.equal(mask.preview.z, 0)
  checkBoard(mask, corner, 255)
  checkBoard(mask, neighbor, 0)
})
