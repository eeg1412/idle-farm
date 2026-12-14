import { mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'

const source = 'assets/source/ui-icons/raw'
const output = 'public/ui-icons/tech'
const { sheets, badgeGroups, badgeBottom } = JSON.parse(await readFile(`${source}/tech-scenes.json`, 'utf8'))
const { badges } = JSON.parse(await readFile(`${source}/tech-round.json`, 'utf8'))
const size = 96
const target = 45

// 在每行、每列的透明间隙切分，保留与主体分离的水花、动作符号和第二座设施。
function cuts(density) {
  const len = density.length
  return [0, ...[1, 2].map(i => {
    const center = Math.round(i * len / 3)
    let cut = center
    for (let j = 1; j <= len / 12; j++) {
      for (const p of [center - j, center + j]) {
        if (density[p] < density[cut]) cut = p
      }
    }
    return cut
  }), len]
}

function scenes({ data, info: { width, height } }, rowCount) {
  if (data[3] >= 128) throw Error('需要透明原稿')
  const rows = new Uint32Array(height)
  for (let i = 0; i < width * height; i++) {
    if (data[i * 4 + 3] < 96) data.writeUInt32LE(0, i * 4)
    else rows[Math.floor(i / width)]++
  }
  const ys = rowCount === 1 ? [0, height] : cuts(rows)
  const regions = []
  for (let row = 0; row < rowCount; row++) {
    const cols = new Uint32Array(width)
    for (let y = ys[row]; y < ys[row + 1]; y++) {
      for (let x = 0; x < width; x++) {
        if (data[(y * width + x) * 4 + 3]) cols[x]++
      }
    }
    const xs = cuts(cols)
    for (let col = 0; col < 3; col++) {
      const region = sharp(data, { raw: { width, height, channels: 4 } })
        .extract({ left: xs[col], top: ys[row], width: xs[col + 1] - xs[col], height: ys[row + 1] - ys[row] })
      regions.push(region)
    }
  }
  return regions
}

function bounds({ data, info: { width, height } }) {
  let left = width, right = -1, top = height, bottom = -1
  const edges = []
  for (let y = 0; y < height; y++) {
    let min = width, max = -1
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 128) continue
      min = Math.min(min, x)
      max = Math.max(max, x)
    }
    if (max < min) continue
    edges.push([min, y], [max, y])
    left = Math.min(left, min)
    right = Math.max(right, max)
    top = Math.min(top, y)
    bottom = Math.max(bottom, y)
  }
  if (!edges.length) throw Error('场景为空')
  const cx = (left + right) / 2, cy = (top + bottom) / 2
  const radius = Math.max(...edges.map(([x, y]) => Math.hypot(x - cx, y - cy)))
  return { box: { left, top, width: right - left + 1, height: bottom - top + 1 }, radius }
}

async function loadBadge([sheet, left, top, width, height]) {
  const pixels = await sharp(`${source}/tech-round-${sheet}.png`).ensureAlpha()
    .extract({ left, top, width, height }).raw().toBuffer()
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] < 160) pixels[i] = 0
  }
  const resized = await sharp(pixels, { raw: { width, height, channels: 4 } })
    .resize(28, 28, { fit: 'inside' }).raw().toBuffer({ resolveWithObject: true })
  return sharp(resized.data, { raw: resized.info }).extract(bounds(resized).box)
    .raw().toBuffer({ resolveWithObject: true })
}

const overlays = new Map()
for (const [name, keys] of Object.entries(badgeGroups)) {
  const badge = name === 'none' ? null : await loadBadge(badges[name])
  for (const key of keys) overlays.set(key, badge)
}

function placement(scene, badge, bottom = 91) {
  const { width, height } = badge.info
  const left = Math.floor((size - width) / 2)
  for (let top = bottom + 1 - height; top >= size / 2; top--) {
    let overlap = 0
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (badge.data[(y * width + x) * 4 + 3] < 128) continue
        if (scene[((y + top) * size + x + left) * 4 + 3] >= 128) overlap++
      }
    }
    if (overlap >= 24) return { input: badge.data, raw: badge.info, left, top }
  }
  throw Error('辅助标无法贴合场景下缘')
}

async function exportIcon(region, key) {
  const crop = await region.raw().toBuffer({ resolveWithObject: true })
  const { box, radius } = bounds(crop)
  const base = Math.round(Math.max(box.width, box.height) * target / radius)
  let best
  // 缩小后按实际轮廓修正取整误差，每次均从原图等比缩放。
  for (const delta of [0, 1, -1, 2, -2, 3, -3]) {
    const side = base + delta
    const icon = await sharp(crop.data, { raw: crop.info }).extract(box)
      .resize(side, side, { fit: 'inside' }).raw().toBuffer({ resolveWithObject: true })
    const visible = bounds(icon)
    const error = Math.abs(visible.radius - target)
    if (!best || error < best.error) best = { icon, visible, error }
    if (error < 0.35) break
  }
  const { icon, visible } = best
  const { width, height } = visible.box
  console.log(key, width, height, visible.radius.toFixed(2))
  if (best.error > 0.8) {
    console.error(`${key} 超出圆底安全范围`)
    process.exitCode = 1
    return
  }
  const dx = Math.floor((size - width) / 2), dy = Math.floor((size - height) / 2)
  const scene = sharp(icon.data, { raw: icon.info }).extract(visible.box).extend({
    top: dy, bottom: size - height - dy,
    left: dx, right: size - width - dx, background: '#00000000',
  })
  const badge = overlays.get(key)
  if (badge === undefined) throw Error(`${key} 缺少辅助标登记`)
  let result = scene
  if (badge) {
    const layer = await scene.raw().toBuffer({ resolveWithObject: true })
    const overlay = placement(layer.data, badge, badgeBottom[key])
    console.log('辅助标', badge.info.width, badge.info.height, '底行', overlay.top + badge.info.height - 1)
    result = sharp(layer.data, { raw: layer.info }).composite([overlay])
  }
  await result.webp({ quality: 70, alphaQuality: 100 }).toFile(`${output}/${key}.webp`)
}

await mkdir(output, { recursive: true })
const selected = process.argv.slice(2)
for (const [name, keys] of Object.entries(sheets)) {
  if (selected.length && !selected.includes(name)) continue
  const image = await sharp(`${source}/${name}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const icons = scenes(image, keys.length / 3)
  for (const [i, key] of keys.entries()) {
    if (key) await exportIcon(icons[i], key)
  }
}
