// node scripts/render-farm-decor.mjs  (set CHROME_PATH outside Windows)
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { createServer } from 'vite'

const dir = 'assets/plot/reviews/farm-decor'
const field = (variety, stage) => ({ kind: 'farmField', variety, stage })
const overview = [
  field(), { kind: 'farmPond' }, { kind: 'farmRanch' },
  field('C01', 3), { kind: 'farmPond', variety: 'F02' }, { kind: 'farmRanch', variety: 'L02' },
  field('C05', 3), { kind: 'farmPond', variety: 'F06' }, { kind: 'farmRanch', variety: 'L07' },
]
const stages = ['C01', 'C05', 'C22'].flatMap(id => [0, 1, 2, 3].map(stage => field(id, stage)))
const file = ({ kind, variety, stage }) => join(dir, [kind, variety ?? 'empty', stage].filter(v => v != null).join('-') + '.png')
const png = url => Buffer.from(url.split(',')[1], 'base64')

// Serve a blank page and the card renderer only. Scale the render target
// uniformly so all camera, lighting and model choices stay with the game.
const server = await createServer({
  configFile: false, appType: 'custom', publicDir: false,
  server: { host: '127.0.0.1', hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [{
    name: 'farm-decor-export',
    enforce: 'pre',
    configureServer(vite) {
      vite.middlewares.use((req, res, next) => {
        if (req.url !== '/') return next()
        res.setHeader('Content-Type', 'text/html;charset=utf-8')
        res.end('<!doctype html><html lang="zh-CN"><title>田园装饰</title></html>')
      })
    },
    resolveId(id) {
      if (id === '/render-cards.js') return id
    },
    load(id) {
      if (id === '/render-cards.js') return `
        export { WebGLRenderer } from 'three'
        export { decorationCards } from '/src/harbor/decoration-cards.ts'
      `
    },
    transform(code, id) {
      if (!id.endsWith('/src/harbor/decoration-cards.ts')) return
      const scaled = code.replace('width=192,height=160', 'width=1152,height=960')
      if (scaled === code) throw new Error('Card dimensions changed')
      return scaled
    },
  }],
})

async function render(page) {
  await page.goto(server.resolvedUrls.local[0])
  await page.evaluate(async () => {
    const { WebGLRenderer, decorationCards } = await import('/render-cards.js')
    const renderer = new WebGLRenderer({ antialias: true, alpha: false })
    const cards = decorationCards(() => renderer)
    window.drawCard = async ({ kind, ...choice }) => {
      let release
      const texture = await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Card render timed out')), 30000)
        release = cards(kind, result => { clearTimeout(timer); resolve(result) }, choice)
      })
      const url = texture.source.context2D.canvas.toDataURL()
      release()
      return url
    }
  })
  const shots = new Map([...overview, ...stages].map(card => [file(card), card]))
  for (const [path, card] of shots) {
    const url = await page.evaluate(data => window.drawCard(data), card)
    await writeFile(path, png(url))
    console.log(path)
  }
}

// Chrome supplies CJK text shaping. Downsample each model once with sharp.
async function sheet(page, name, cards, { headers, captions, rows, cols = headers.length, cell, margin = 36 }) {
  const rail = rows ? 164 : 0, top = headers ? 100 : margin
  const step = cell * 5 / 6 + (captions ? 44 : 0)
  const layout = {
    headers, captions, rows, cols, cell, margin, rail, top, step,
    width: cols * cell + margin * 2 + rail,
    height: top + step * Math.ceil(cards.length / cols) + margin,
  }
  const backdrop = await page.evaluate(({ headers, captions, rows, cols, cell, margin, rail, top, step, width, height }) => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#fffbf1'
    ctx.fillRect(0, 0, width, height)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const label = (text, x, y, size) => {
      ctx.font = `600 ${size}px "Noto Sans SC", "Microsoft YaHei", sans-serif`
      ctx.fillStyle = '#304a3a'
      ctx.fillText(text, x, y)
    }
    const center = i => margin + rail + (i % cols + .5) * cell
    headers?.forEach((text, i) => {
      const x = center(i)
      ctx.fillStyle = '#dbdaca'
      ctx.fillRect(x - cell / 2 + 42, 66, cell / 2 - 122, 2)
      ctx.fillRect(x + 80, 66, cell / 2 - 122, 2)
      label(text, x, 65, 44)
    })
    captions?.forEach((text, i) => label(text, center(i), top + step * (1 + Math.floor(i / cols)) - 32, 37))
    rows?.forEach((text, i) => label(text, margin + rail / 2, top + step * (i + .5), 40))
    return canvas.toDataURL()
  }, layout)
  const models = []
  for (const [i, card] of cards.entries()) {
    models.push({
      input: await sharp(file(card)).resize(cell).png().toBuffer(),
      left: margin + rail + i % cols * cell,
      top: top + Math.floor(i / cols) * step,
    })
  }
  await sharp(png(backdrop)).composite(models).png().toFile(join(dir, name))
  console.log(join(dir, name))
}

let browser
try {
  await mkdir(dir, { recursive: true })
  await server.listen()
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage()
  page.on('pageerror', console.error)
  await render(page)
  await sheet(page, 'overview.png', overview, {
    cell: 720, headers: ['农田', '鱼塘', '牧场'],
    captions: ['空景', '空景', '空景', '小麦', '鲤鱼', '奶用水牛', '苹果树', '银鲑', '肉兔'],
  })
  await sheet(page, 'stages.png', stages, {
    cell: 600, headers: ['播种', '幼苗', '成长', '成熟'], rows: ['小麦', '苹果树', '莲藕'],
  })
  await sheet(page, 'field.png', [field(), field('C01', 3), field('C05', 3), field('C22', 3)], {
    cols: 2, cell: 582, margin: 18, captions: ['空田', '小麦', '苹果树', '莲藕'],
  })
} finally {
  await browser?.close()
  await server.close()
}
