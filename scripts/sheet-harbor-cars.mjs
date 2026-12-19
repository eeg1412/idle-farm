// Run after the individual harbor car views have been rendered.
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const root = new URL('../', import.meta.url)
const directory = 'assets/plot/reviews/harbor-cars'
const local = path => fileURLToPath(new URL(path, root))
const evidence = (path, bytes) => ({ path, sha256: createHash('sha256').update(bytes).digest('hex') })

function models(firstStyle, names) {
  return names.map((name, index) => ({
    number: String(index + 1).padStart(2, '0'),
    style: firstStyle + index,
    name,
    images: {},
  }))
}

// 保持与 docs/tasks/2026-12-19-fleet.md 的登记顺序一致。两组独立编号。
const cars = models(4, [
  '短顶三门两厢', '常规五门两厢', '高顶方形微车', '圆顶复古两厢', '短鼻纯电两厢',
  '短尾紧凑三厢', '方窗三厢', '长后排三厢', '四门掀背', '低顶全景天窗轿车',
  '短尾小型跨界', '方正紧凑 SUV', '斜背跨界', '长窗七座 SUV', '高腰线纯电 SUV',
  '低顶斜尾旅行车', '直尾长窗旅行车', '短鼻紧凑 MPV', '大斜前窗 MPV', '双侧滑门家用 MPV',
])
const reference = models(0, ['红色轿跑', '薄荷绿皮卡', '黄色厢式车', '蓝白旅行车'])

// Use the system's Chinese fonts via Chrome, independently of libvips font configuration.
async function lettering(page, layout) {
  const png = await page.evaluate(({ width, height, margin, title, angle, tiles, photoWidth, photoHeight }) => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    ctx.textBaseline = 'middle'
    const ink = '#19344a'
    const accent = '#187376'
    function label(text, x, y, size, weight, color, align) {
      ctx.font = weight + ' ' + size + 'px "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif'
      ctx.textAlign = align
      ctx.fillStyle = color
      ctx.fillText(text, x, y)
    }
    label(title, margin, 58, 46, 700, ink, 'left')
    label(angle, width - margin, 60, 34, 700, accent, 'right')
    for (const { left, top, number, name } of tiles) {
      const y = top + photoHeight + 36
      const x = left + photoWidth / 2
      ctx.font = '700 30px "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif'
      const start = x - (ctx.measureText(number + name).width + 20) / 2
      const offset = ctx.measureText(number).width + 20
      label(number, start, y, 30, 700, accent, 'left')
      label(name, start + offset, y, 30, 700, ink, 'left')
    }
    return canvas.toDataURL().split(',')[1]
  }, layout)
  return Buffer.from(png, 'base64')
}

async function sheet(page, view, angle, filename, entries, columns, title) {
  const margin = 32
  const gap = 16
  const photoWidth = 520
  const photoHeight = 364
  const header = 116
  const rowHeight = photoHeight + 80
  const width = margin * 2 + columns * photoWidth + (columns - 1) * gap
  const height = header + Math.ceil(entries.length / columns) * rowHeight + 8
  const tiles = entries.map(({ number, name }, i) => ({
    number, name,
    left: margin + (i % columns) * (photoWidth + gap),
    top: header + Math.floor(i / columns) * rowHeight,
  }))
  const layers = []
  for (const [i, entry] of entries.entries()) {
    const path = `${directory}/${view}/${entry.number}.png`
    const bytes = await readFile(local(path))
    entry.images[view] = evidence(path, bytes)
    const input = await sharp(bytes)
      .resize(photoWidth, photoHeight, { fit: 'contain', background: '#f1f5f8' })
      .png().toBuffer()
    layers.push({ input, left: tiles[i].left, top: tiles[i].top })
  }
  const text = await lettering(page, { width, height, margin, title, angle, tiles, photoWidth, photoHeight })
  layers.push({ input: text, left: 0, top: 0 })
  const bytes = await sharp({ create: { width, height, channels: 3, background: '#ffffff' } })
    .composite(layers).png().toBuffer()
  const path = `${directory}/${filename}.png`
  await writeFile(local(path), bytes)
  return evidence(path, bytes)
}

const browser = await chromium.launch(process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH, headless: true }
  : { channel: 'chrome', headless: true })
try {
  const page = await browser.newPage()
  const title = '海港私家车图鉴'
  const sheets = {
    front: await sheet(page, 'front', '前侧视角', 'overview', cars, 5, title),
    side: await sheet(page, 'side', '侧视角', 'side', cars, 5, title),
    rear: await sheet(page, 'rear', '后侧视角', 'rear', cars, 5, title),
    reference: await sheet(page, 'reference', '前侧视角', 'reference', reference, 4, '原版车型参考'),
  }
  const manifest = { note: '证据图仅本地保存', sheets, cars, reference }
  await mkdir(local('docs/art-reviews/'), { recursive: true })
  await writeFile(local('docs/art-reviews/harbor-cars.json'), JSON.stringify(manifest, null, 2) + '\n')
} finally {
  await browser.close()
}
