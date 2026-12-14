import { readFile } from 'node:fs/promises'
import sharp from 'sharp'
const source = 'assets/source/ui-icons/raw/tech-lines.png'
const { data, info: { width, height } } = await sharp(source).raw().toBuffer({ resolveWithObject: true })
const labels = new Uint32Array(width * height)
let label = 0
for (let start = 0; start < labels.length; start++) {
  if (labels[start] || data[start * 4 + 3] < 160) continue
  labels[start] = ++label
  const stack = [start]
  while (stack.length) {
    const i = stack.pop()
    for (const n of [i - width, i + width, i - 1, i + 1]) {
      if (n < 0 || n >= labels.length || labels[n] || data[n * 4 + 3] < 160) continue
      labels[n] = label
      stack.push(n)
    }
  }
}

const registration = JSON.parse(await readFile('assets/source/ui-icons/raw/tech-lines.json', 'utf8'))

function extract({ parts, crop: [left, top, w, h], target: [outW, outH] }) {
  const pixels = Buffer.alloc(w * h * 4)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (top + y) * width + left + x
      if (parts.includes(labels[i])) data.copy(pixels, (y * w + x) * 4, i * 4, i * 4 + 4)
    }
  }
  return sharp(pixels, { raw: { width: w, height: h, channels: 4 } })
    .resize(outW, outH, { fit: 'fill' }).png().toBuffer()
}

const plus = await extract(registration.plus)
for (const cell of registration.cells) {
  const [, , left, top] = cell.target
  await sharp({ create: { width: 96, height: 96, channels: 4, background: '#00000000' } })
    .composite([
      { input: await extract(cell), left, top },
      { input: plus, left: registration.plus.target[2], top: registration.plus.target[3] }
    ])
    .webp({ quality: 70, alphaQuality: 100 })
    .toFile(`public/ui-icons/${cell.key}.webp`)
}
