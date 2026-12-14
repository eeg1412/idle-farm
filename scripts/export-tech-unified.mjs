import { mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'

const source = 'assets/source/ui-icons/raw'
// 旧版圆底重心未获认可，仅供历史审图复现。
const output = 'assets/source/ui-icons/reviews/2026-12-14-tech-unified/draft'
const registration = JSON.parse(await readFile(`${source}/tech-unified.json`, 'utf8'))
await mkdir(output, { recursive: true })

// 原稿的角标和主体可能处于同一裁切框，按登记分离连通区域。
function labelRegions(data, width, height) {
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
  return labels
}

const images = new Map()
for (const [name, file] of Object.entries(registration.sheets)) {
  const { data, info: { width, height } } = await sharp(`${source}/${file}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  images.set(name, { data, width, labels: labelRegions(data, width, height) })
}

async function extract({ sheet, crop: [left, top, width, height], size, parts }) {
  const image = images.get(sheet)
  const pixels = Buffer.alloc(width * height * 4)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (top + y) * image.width + left + x
      const region = image.labels[i]
      if (!region || (parts && !parts.includes(region))) continue
      image.data.copy(pixels, (y * width + x) * 4, i * 4, i * 4 + 4)
    }
  }
  return sharp(pixels, { raw: { width, height, channels: 4 } })
    .resize(size, size, { fit: 'inside' }).png().toBuffer({ resolveWithObject: true })
}

const badges = new Map()
for (const [name, spec] of Object.entries(registration.badges)) {
  const { data, info } = await extract(spec)
  badges.set(name, { input: data, left: 59 + Math.floor((36 - info.width) / 2), top: 59 + Math.floor((36 - info.height) / 2) })
}

for (const [group, entries] of Object.entries(registration.groups)) {
  const { data } = await extract(registration.subjects[group])
  for (const [key, badge] of Object.entries(entries)) {
    await sharp({ create: { width: 96, height: 96, channels: 4, background: '#00000000' } })
      .composite([{ input: data, left: 1, top: 1 }, badges.get(badge)])
      .webp({ quality: 70, alphaQuality: 100 })
      .toFile(`${output}/${key}.webp`)
  }
}
