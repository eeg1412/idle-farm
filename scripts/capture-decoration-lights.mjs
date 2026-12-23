// Static map photographs. No player save, app tick loop or UI overlay.
import { mkdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const tag = process.argv[2] || 'single'
if (!/^[a-z0-9-]+$/.test(tag)) throw new Error('Invalid photo series name')
const selected = process.argv.slice(3)
const tier = selected[0]?.startsWith('--tier=') ? selected.shift().slice(7) : 'high'
if (!['high','medium','low'].includes(tier)) throw new Error('Invalid graphics tier')
const rotate = selected[0] === '--four'
if (rotate) selected.shift()
const turn = selected[0]?.startsWith('--turn=') ? Number(selected.shift().slice(7)) : 0
const turns = rotate ? [0,1,2,3] : [turn]
const folder = 'assets/plot/reviews/decoration-lights/' + tag
await mkdir(folder, { recursive: true })
const server = await createServer({
  configFile: false, define: { __DEV_TEST_MODE__: 'false' },
  server: { host: '127.0.0.1', watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [{ name: 'still-page', configureServer(s) {
    s.middlewares.use('/still', (_, res) => {
      res.setHeader('Content-Type', 'text/html')
      res.end('<!doctype html><meta charset="utf-8"><title>Decoration lighting</title>')
    })
  } }],
})
const portrait = selected.length === 1 && ['oak','birch'].includes(selected[0])
const width = portrait ? 768 : 384, height = width
let browser
try {
  await server.listen()
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true, args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage({ viewport:{width,height}, locale:'zh-CN',timezoneId:'Asia/Shanghai' })
  page.on('pageerror', e => console.error(e.message))
  page.on('console', m => { if (m.type()==='error') console.error(m.text().slice(0,800)) })
  await page.goto(server.resolvedUrls.local[0] + 'still')
  const catalogue = await page.evaluate(async ({width,height,selected,tier,portrait}) => {
    localStorage.setItem('idle-farm:graphics', JSON.stringify({mode:tier}))
    const { Harbor } = await import('/src/harbor/scene.ts')
    const { decorationKinds } = await import('/src/game/production-lines.ts')
    const { default: names } = await import('/src/locales/zh-CN/harbor.ts')
    const { waitForInnSign } = await import('/src/harbor/inn-sign.ts')
    const gen = Harbor.startup()
    let step = gen.next()
    while (!step.done) step = gen.next()
    const { scene } = step.value
    scene.resize(width,height)
    scene.angle = scene.targetAngle = .165
    const empty = {
      facilities:{ C:[{},{}], L:[], M:[], F:[] }, stations:{ I:[{}], P:[{}] },
      pendingLines:[{kind:'C',index:0},{kind:'C',index:1},{kind:'I',index:0},{kind:'P',index:0}],
    }
    let now = 1000
    window.drawStill = async (kind, hour, turn) => {
      const large = kind.startsWith('villa') || kind === 'tavern'
      scene.zoom = (portrait ? (kind === 'birch' ? 91 : 86) : large ? 25 : 32) * 87 / height
      if (portrait && kind === 'birch') scene.focus(32.04,-174.53)
      else if (portrait) scene.focus(31.9,-175.18)
      else scene.focus(32.5,large ? -172.65 : -172.25)
      const decorations = [{kind,x:32,z:-170,turn}]
      scene.sync({...empty, decorations})
      const clock = {sample:()=>({second:hour*3600,dayKey:'2026-12-23',rate:1,sunrise:21600,sunset:64800})}
      const draw = () => scene.frame(now+=16, hour*3600000,clock,0,true)
      // The first frames only compile. Wait for one that was drawn.
      while (!draw()) await new Promise(requestAnimationFrame)
      if (kind==='tavern' && hour===9) {
        let release
        await new Promise(resolve => { release = waitForInnSign(resolve) })
        release()
        scene.backdrop.invalidate()
        draw()
      }
      return scene.renderer.domElement.toDataURL()
    }
    return (selected.length?selected:decorationKinds).map(id=>({id,name:names[id]}))
  }, {width,height,selected,tier,portrait})
  const images = []
  for (const {id,name} of catalogue) {
    if (!name || !/^[a-zA-Z0-9]+$/.test(id)) throw new Error('Unknown decoration: ' + id)
    for (const facing of turns) for (const hour of [9,21]) {
      const image = await page.evaluate(args=>window.drawStill(...args),[id,hour,facing])
      const bytes = Buffer.from(image.split(',')[1],'base64')
      const path = folder + '/' + id + '-' + (facing*90) + '-' + hour + '.png'
      await writeFile(path,bytes)
      images.push({id,name,facing,hour,path,sha256:createHash('sha256').update(bytes).digest('hex')})
    }
    console.log(id)
  }
  await writeFile('docs/art-reviews/2026-12-23-decoration-lights-'+tag+'.json',
    JSON.stringify({note:'证据图仅本地保存',tag,tier,hours:[9,21],turns,selected,images},null,2)+'\n')
} finally {
  try { await browser?.close() } finally { await server.close() }
}
