// Run after capture-farm-decor.mjs. Optionally pass output names, e.g. 01-build.png.
// Set CHROME_PATH outside Windows.
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const dir = 'assets/plot/reviews/farm-flow'
const frameWidth = 390, frameHeight = 844, margin = 14, gap = 12, top = 68
const left = i => margin + i * (frameWidth + gap)

const build = [
  ['map', '点击右下角「建造」'],
  ['build', '选择「装饰」'],
  ['decor', '切换到「田园」'],
  ['farm', '选择田园装饰'],
]
function placement(kind, name, pick) {
  return [
    [`${kind}-empty`, `${name}空景 · 点击选种`],
    [`${kind}-pick`, pick],
    ...(kind === 'field' ? [['field-stage', '切至成熟 · 选择小麦']] : []),
    [`${kind}-preview`, '预览并确认摆放'],
    [`${kind}-done`, `${name}已摆放`],
  ]
}

async function compose(page, name, steps) {
  const frames = []
  for (const [i, [id]] of steps.entries()) {
    const path = join(dir, 'frames', `${id}.png`)
    const frame = sharp(path)
    const { width, height } = await frame.metadata()
    const scale = width / frameWidth
    if (![1, 2].includes(scale) || height !== frameHeight * scale) {
      throw new Error(`${path}: expected ${frameWidth}×${frameHeight} at 1x or 2x, got ${width}×${height}`)
    }
    const input = scale === 1 ? path : await frame.resize(frameWidth).png().toBuffer()
    frames.push({ input, left: left(i), top })
  }

  // Chrome draws only the caption strip. Show every frame at its full CSS size.
  const width = left(steps.length - 1) + frameWidth + margin
  const background = '#fffbf1'
  const labels = steps.map(([, label], i) => ({ label, x: left(i) + frameWidth / 2 }))
  const header = await page.evaluate(({ width, top, labels, background }) => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = top
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = background
    ctx.fillRect(0, 0, width, top)
    ctx.textBaseline = 'middle'
    const y = top / 2
    labels.forEach(({ label, x }, i) => {
      ctx.font = '600 26px "Microsoft YaHei", "Noto Sans SC", sans-serif'
      const cx = Math.round(x - (ctx.measureText(label).width + 12) / 2)
      ctx.fillStyle = '#245544'
      ctx.beginPath()
      ctx.arc(cx, y, 19, 0, 2 * Math.PI)
      ctx.fill()
      ctx.textAlign = 'left'
      ctx.fillText(label, cx + 31, y)
      ctx.font = 'bold 24px Arial, sans-serif'
      ctx.fillStyle = background
      ctx.textAlign = 'center'
      ctx.fillText(String(i + 1), cx, y + 1)
    })
    return canvas.toDataURL()
  }, { width, top, labels, background })

  const output = join(dir, name)
  await sharp({ create: { width, height: top + frameHeight + margin, channels: 3, background } })
    .composite([{ input: Buffer.from(header.split(',')[1], 'base64'), left: 0, top: 0 }, ...frames])
    .png().toFile(output)
  console.log(output)
}

const sheets = new Map([
  ['01-build.png', build],
  ['02-field.png', placement('field', '农田', '查看幼苗期')],
  ['03-pond.png', placement('pond', '鱼塘', '选择鲤鱼')],
  ['04-ranch.png', placement('ranch', '牧场', '选择肉兔')],
])
const names = process.argv.slice(2)
for (const name of names) {
  if (!sheets.has(name)) throw new Error(`Unknown output: ${name}`)
}

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
})
try {
  const page = await browser.newPage({ locale: 'zh-CN' })
  for (const name of names.length ? names : sheets.keys()) {
    await compose(page, name, sheets.get(name))
  }
} finally {
  await browser.close()
}
