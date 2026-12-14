import { mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'

const source = 'assets/source/ui-icons/raw'
// 整版退回。历史成品仅供本地审阅。
const output = 'assets/source/ui-icons/reviews/2026-12-14-tech-round/draft'
const registration = JSON.parse(await readFile(`${source}/tech-round.json`, 'utf8'))
await mkdir(output, { recursive: true })

const sheets = new Map()
for (const name of Object.keys(registration.prompts)) {
  sheets.set(name, sharp(`${source}/tech-round-${name}.png`).ensureAlpha())
}

// 以可见轮廓对齐，消除缩放后边缘不足半透明的空行和空列。
function bounds(data, width, height) {
  let left = width, right = -1, top = height, bottom = -1
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 128) continue
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
    }
  }
  return { left, top, width: right - left + 1, height: bottom - top + 1 }
}

async function layer([sheet, left, top, width, height], foreground) {
  const raw = { width, height, channels: 4 }
  const pixels = await sheets.get(sheet).clone().extract({ left, top, width, height }).raw().toBuffer()
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] < 160) pixels[i] = 0
  }
  const size = foreground ? { width: 36, height: 36, fit: 'inside' } : { height: 70 }
  const { data, info } = await sharp(pixels, { raw }).resize(size).raw().toBuffer({ resolveWithObject: true })
  const crop = bounds(data, info.width, info.height)
  const input = await sharp(data, { raw: info }).extract(crop)
    .resize(info.width, info.height, { fit: 'fill', kernel: 'nearest' }).png().toBuffer()
  return { input, left: Math.round((96 - info.width) / 2), top: foreground ? 90 - info.height : 6 }
}

const badges = new Map()
for (const [name, spec] of Object.entries(registration.badges)) {
  badges.set(name, await layer(spec, true))
}

for (const [group, entries] of Object.entries(registration.groups)) {
  const subject = await layer(registration.subjects[group], false)
  for (const [key, badge] of Object.entries(entries)) {
    await sharp({ create: { width: 96, height: 96, channels: 4, background: '#00000000' } })
      .composite([subject, badges.get(badge)])
      .webp({ quality: 70, alphaQuality: 100 })
      .toFile(`${output}/${key}.webp`)
  }
}
