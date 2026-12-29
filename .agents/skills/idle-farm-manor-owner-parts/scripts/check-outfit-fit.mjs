// 检查庄园主 2D 服装的袖口、领口与体型 A/B 是否对齐，并导出 8 倍特写。
//
//   node .agents/skills/idle-farm-manor-owner-parts/scripts/check-outfit-fit.mjs [--src <原素材目录>] [--only <文字>[,<文字>]] [--closeups <输出目录>]
//
//   --src       读取该目录 manifest.json 登记的 832×1248 原图；省略时读取 src/content/manor-owner.json 登记的运行期 WebP
//   --only      只检查 ID 含该文字的服装，多个用逗号分隔
//   --closeups  每套服装输出一张特写：两行为体型 A、B，浅肤色三列与深肤色三列依次为近侧袖口、领口、远侧袖口
//
// 错误（退出码 1）：
//   袖口断口    袖口内衬没有接到手臂外缘，中间露出背景
//   内衬压臂    袖口内衬画在手臂前面，沿手臂外缘盖住一条边，或在近侧手臂内缘残留一小块
//   领口缺描边  浅色领口与脖子之间没有深色描边
//   领口透底    脖子与领口之间有半透明细缝（仅检查原图；导出时的像素化会改变边缘透明度）
// 提醒（不影响退出码）：
//   袖子未跟随  体型 B 的近侧袖子没有随手臂移动，通常是照抄了体型 A
//
// 脚本只标出可疑位置，没有报错不等于通过，仍须逐张查看特写；例如内衬整片盖住手臂时外形仍连续，脚本查不出。
// 参数错误或素材缺失时退出码为 2。
import { mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import sharp from 'sharp'

const root = fileURLToPath(new URL('../../../../', import.meta.url))
const W = 470, H = 1020
const CROP = { left: 185, top: 165, width: W, height: H }
const BODIES = ['body_a', 'body_b']
const LABEL = { body_a: '体型 A', body_b: '体型 B' }
const NECK = { x0: 180, x1: 270, y0: 200, y1: 290 }
const FRONT = 1, BACK = 2, SKIN = 3

const fail = message => { console.error(message); process.exit(2) }
const lum = (d, i) => 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]

async function load(file) {
  let image = sharp(file)
  const { width, height } = await image.metadata()
  if (width === 832 && height === 1248) image = image.extract(CROP)
  else if (width !== W || height !== H) throw new Error(`尺寸须为 832×1248 或 ${W}×${H}：${file}（${width}×${height}）`)
  return image.ensureAlpha().raw().toBuffer()
}

async function outfits(src, catalog) {
  if (!src) return catalog.outfits.map(o => ({ id: o.id, hideBaseArms: o.hideBaseArms, ...Object.fromEntries(BODIES.map(b => [b, {
    front: path.join(root, 'public', o[b]), back: o[`${b}_back`] && path.join(root, 'public', o[`${b}_back`]),
  }])) }))
  const manifest = JSON.parse(await readFile(path.join(src, 'manifest.json'), 'utf8'))
  const byId = new Map()
  for (const b of BODIES) for (const o of manifest.assets?.[b]?.outfit ?? []) {
    const item = byId.get(o.id) ?? { id: o.id }
    item.hideBaseArms ||= o.hideBaseArms
    item[b] = { front: path.join(src, o.path), back: o.back_path && path.join(src, o.back_path) }
    byId.set(o.id, item)
  }
  return [...byId.values()]
}

// 按运行时叠层顺序求每个像素最上层的归属：FRONT／BACK 为服装，SKIN 为素体，0 为背景。
function layers(body, mask, split, front, back) {
  const own = new Uint8Array(W * H), cover = new Float32Array(W * H)
  for (let i = 0; i < W * H; i++) {
    const a = i * 4 + 3
    const arm = back && i % W < split ? body[a] * mask[a] / 255 : 0
    own[i] = front[a] >= 128 ? FRONT : arm >= 128 ? SKIN : back?.[a] >= 128 ? BACK : body[a] >= 128 ? SKIN : 0
    cover[i] = 1 - (1 - front[a] / 255) * (1 - arm / 255) * (1 - (back?.[a] ?? 0) / 255) * (1 - body[a] / 255)
  }
  return { own, cover }
}

// 手臂从袖子里露出的第一行；无袖或手臂不露出时返回 -1。
function cuffRow(own, mask, inArm) {
  let top = -1
  for (let y = 0; y < H; y++) {
    let n = 0, seen = 0
    for (let x = 0; x < W; x++) if (inArm(x) && mask[(y * W + x) * 4 + 3] >= 128) { n++; if (own[y * W + x] === SKIN) seen++ }
    if (n < 10) continue
    if (top < 0) top = y
    if (seen >= n / 2) return y - top < 10 ? -1 : y
  }
  return -1
}

// out：手臂外侧方向，近侧手臂为 -1（画面左），远侧手臂为 1（画面右）。
function checkCuff(own, body, mask, inArm, cuff, out) {
  const issues = []
  const skin = (x, y) => own[y * W + x] === SKIN && inArm(x) && mask[(y * W + x) * 4 + 3] >= 128
  const cloth = (x, y) => own[y * W + x] === FRONT || own[y * W + x] === BACK
  const edge = y => {
    if (out < 0) { for (let x = 0; x < W; x++) if (skin(x, y)) return x } else for (let x = W - 1; x >= 0; x--) if (skin(x, y)) return x
    return -1
  }
  const broken = []
  for (let y = cuff - 25; y < cuff + 25; y++) {
    const e = edge(y)
    if (e < 0) continue
    let gap = 0
    while (gap < 14 && !own[y * W + e + out * (gap + 1)]) gap++
    if (gap < 2 || gap >= 14 || !cloth(e + out * (gap + 1), y)) continue
    // 空隙上方紧贴布料，才是袖口内的断口，而不是袖子外侧的背景。
    const x = e + out * Math.ceil(gap / 2)
    let up = 0
    while (up < 8 && !own[(y - up) * W + x]) up++
    if (up < 8 && cloth(x, y - up)) broken.push([x, y])
  }
  if (broken.length >= 3) issues.push(['袖口断口', broken[0]])

  // 内衬的切边与手臂外缘平行时，会连续多行盖住手臂边缘 2–5 像素；正常袖口下沿只会斜着掠过。
  const covered = []
  for (let y = cuff - 25; y < cuff + 25; y++) {
    const e = edge(y)
    if (e < 0) continue
    let n = 0
    while (n < 8 && own[y * W + e + out * (n + 1)] === FRONT && body[(y * W + e + out * (n + 1)) * 4 + 3] >= 128) n++
    if (n >= 2 && n <= 5) covered.push([e, y])
  }
  if (covered.length >= 8) issues.push(['内衬压臂', covered[0]])

  // 近侧手臂内缘：残留的内衬小块会等宽盖住手臂数行，再在底边突然消失；正常袖口下沿逐行收窄。
  // 远侧手臂内缘被衣身遮挡，不检查。
  if (out < 0) {
    const widths = []
    for (let y = cuff - 5; y < cuff + 30; y++) {
      let end = -1, seen = -1
      for (let x = W - 1; x >= 0 && seen < 0; x--) {
        const i = y * W + x
        if (!inArm(x) || mask[i * 4 + 3] < 128 || body[i * 4 + 3] < 128) continue
        if (end < 0) end = x
        if (own[i] !== FRONT) seen = x
      }
      widths.push(seen < 0 ? Infinity : end - seen)
      const k = widths.length - 1, last = widths.slice(k - 3, k)
      if (k >= 3 && Math.min(...last) >= 4 && widths[k] <= 1 && Math.max(...last) <= 12 && Math.max(...last) - Math.min(...last) <= 1) {
        issues.push(['内侧内衬压臂', [end - last[2], y - 1]])
        break
      }
    }
  }
  return issues
}

function checkNeck(own, cover, front, back, body, source) {
  const issues = [], bare = new Set(), seam = []
  const tone = i => own[i] === FRONT ? lum(front, i) : own[i] === BACK ? lum(back, i) : lum(body, i)
  for (let y = NECK.y0; y < NECK.y1; y++) for (let x = NECK.x0; x < NECK.x1; x++) {
    const i = y * W + x
    if (source && cover[i] < 0.92 && cover[i] > 0.1) {
      for (const [a, b] of [[i - 1, i + 1], [i - W, i + W]]) {
        if (cover[a] > 0.97 && cover[b] > 0.97 && (own[a] === SKIN) !== (own[b] === SKIN) && own[a] && own[b]) { seam.push([x, y]); break }
      }
    }
    if (own[i] !== FRONT || ![i - 1, i + 1, i - W, i + W].some(j => own[j] === SKIN)) continue
    let min = 255, cloth = 0, n = 0
    for (let v = -4; v <= 4; v++) for (let u = -4; u <= 4; u++) {
      const j = i + v * W + u
      if (!own[j]) continue
      if (Math.abs(u) <= 2 && Math.abs(v) <= 2) min = Math.min(min, tone(j))
      if (own[j] === FRONT) { cloth += tone(j); n++ }
    }
    if (cloth / n > 150 && min > 135) bare.add(i)
  }
  // 连续 8 像素以上没有描边才报错，避免把描边的自然断笔当成缺陷。
  const seen = new Set()
  for (const i of bare) {
    if (seen.has(i)) continue
    const run = [i]
    seen.add(i)
    for (let k = 0; k < run.length; k++) for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) {
      const j = run[k] + v * W + u
      if (bare.has(j) && !seen.has(j)) { seen.add(j); run.push(j) }
    }
    if (run.length >= 8) { issues.push(['领口缺描边', [i % W, Math.floor(i / W)]]); break }
  }
  if (seam.length >= 8) issues.push(['领口透底', seam[0]])
  return issues
}

// 袖口上方 25 行内，B 相对 A 的袖子外缘位移与手臂外缘位移。
function follow(a, b, cuff) {
  const median = list => list.sort((p, q) => p - q)[list.length >> 1]
  const left = (d, y, x0) => { for (let x = x0; x < 220; x++) if (d[(y * W + x) * 4 + 3] >= 128) return x; return -1 }
  const sleeve = [], arm = []
  for (let y = cuff - 25; y < cuff - 3; y++) {
    const p = left(a.front, y, 0), q = left(b.front, y, 0)
    if (p >= 0 && q >= 0) sleeve.push(q - p)
  }
  for (let y = cuff; y < cuff + 20; y++) {
    const p = left(a.arm, y, 0), q = left(b.arm, y, 0)
    if (p >= 0 && q >= 0) arm.push(q - p)
  }
  return sleeve.length && arm.length ? { sleeve: median(sleeve), arm: median(arm) } : null
}

async function closeup(file, sheets) {
  const SIZE = 85, ZOOM = 8, STEP = SIZE * ZOOM + 8
  const tiles = []
  for (const { image, row, col, x, y } of sheets) {
    const left = Math.max(0, Math.min(W - SIZE, Math.round(x - SIZE / 2))), top = Math.max(0, Math.min(H - SIZE, Math.round(y - SIZE / 2)))
    tiles.push({ left: col * STEP, top: row * STEP, input: await sharp(image).extract({ left, top, width: SIZE, height: SIZE })
      .resize(SIZE * ZOOM, SIZE * ZOOM, { kernel: 'nearest' }).png().toBuffer() })
  }
  await sharp({ create: { width: 6 * STEP - 8, height: 2 * STEP - 8, channels: 3, background: '#ff00ff' } }).composite(tiles).png().toFile(file)
}

async function main() {
  let args
  try {
    args = parseArgs({ options: { src: { type: 'string' }, only: { type: 'string' }, closeups: { type: 'string' } } }).values
  } catch (error) { fail(error.message) }
  const catalog = JSON.parse(await readFile(path.join(root, 'src/content/manor-owner.json'), 'utf8'))
  const only = args.only?.split(',').map(s => s.trim()).filter(Boolean)
  const list = (await outfits(args.src && path.resolve(args.src), catalog)).filter(o => !only || only.some(s => o.id.includes(s)))
  if (!list.length) fail('没有匹配的服装')
  const incomplete = list.filter(o => BODIES.some(b => !o[b]))
  if (incomplete.length) fail(`缺少体型 A 或体型 B 的服装：${incomplete.map(o => o.id).join('、')}`)
  if (args.closeups) await mkdir(args.closeups, { recursive: true })

  const pub = rel => load(path.join(root, 'public', rel))
  const split = catalog.armMasks.frontMaxX
  const skins = ['porcelain', 'cocoa'].map(id => catalog.skins.find(s => s.id === id))
  const base = {}
  for (const b of BODIES) base[b] = { mask: await pub(catalog.armMasks[b]), skins: await Promise.all(skins.map(s => pub(s[b]))) }

  let errors = 0, warnings = 0
  await Promise.all(list.map(async outfit => {
    const lines = [], sheets = [], fit = {}
    for (const [row, b] of BODIES.entries()) {
      const { mask, skins: [body] } = base[b]
      const front = await load(outfit[b].front), back = outfit[b].back ? await load(outfit[b].back) : null
      const { own, cover } = layers(body, mask, split, front, back)
      const sides = [['近侧', x => x < split, -1], ['远侧', x => x >= split, 1]]
      const cuffs = outfit.hideBaseArms ? [-1, -1] : sides.map(([, inArm]) => cuffRow(own, mask, inArm))
      const report = (kind, place, [x, y]) => { errors++; lines.push(`  错误 ${LABEL[b]} ${place}${kind}（原图坐标 ${x + CROP.left}, ${y + CROP.top}）`) }
      sides.forEach(([side, inArm, out], k) => {
        if (cuffs[k] >= 0) for (const [kind, at] of checkCuff(own, body, mask, inArm, cuffs[k], out)) report(kind, side, at)
      })
      for (const [kind, at] of checkNeck(own, cover, front, back, body, Boolean(args.src))) report(kind, '', at)
      fit[b] = { front, cuff: cuffs[0], arm: body.map((v, i) => i % 4 === 3 ? Math.round(v * mask[i] / 255) : v) }

      if (!args.closeups) continue
      const center = (cuff, inArm) => {
        const y = cuff < 0 ? 350 : cuff
        let sum = 0, n = 0
        for (let x = 0; x < W; x++) if (inArm(x) && mask[(y * W + x) * 4 + 3] >= 128) { sum += x; n++ }
        return { x: n ? sum / n : W / 2, y }
      }
      const spots = [center(cuffs[0], sides[0][1]), { x: 227, y: 247 }, center(cuffs[1], sides[1][1])]
      for (const [s, skin] of base[b].skins.entries()) {
        const raw = { width: W, height: H, channels: 4 }
        const erased = outfit.hideBaseArms ? skin.map((v, i) => i % 4 === 3 ? Math.round(v * (255 - mask[i]) / 255) : v) : skin
        const near = back && !outfit.hideBaseArms ? skin.map((v, i) => i % 4 === 3 ? ((i >> 2) % W < split ? Math.round(v * mask[i] / 255) : 0) : v) : null
        const image = await sharp({ create: { width: W, height: H, channels: 4, background: '#7fb0d8' } })
          .composite([erased, back, near, front].filter(Boolean).map(input => ({ input: Buffer.from(input), raw }))).png().toBuffer()
        spots.forEach((spot, k) => sheets.push({ image, row, col: s * 3 + k, ...spot }))
      }
    }
    if (fit.body_a.cuff >= 0 && fit.body_b.cuff >= 0) {
      const f = follow(fit.body_a, fit.body_b, Math.min(fit.body_a.cuff, fit.body_b.cuff))
      if (f && Math.abs(f.arm) >= 3 && f.sleeve / f.arm < 0.4) {
        warnings++
        lines.push(`  提醒 体型 B 近侧袖子未跟随：手臂位移 ${f.arm} px，袖子位移 ${f.sleeve} px`)
      }
    }
    if (args.closeups) await closeup(path.join(args.closeups, `${outfit.id}.png`), sheets)
    outfit.lines = lines
  }))
  for (const { id, lines } of list) console.log([`${id}${lines.length ? '' : '：未发现可疑位置'}`, ...lines].join('\n'))
  console.log(`共 ${list.length} 套，错误 ${errors} 处，提醒 ${warnings} 处${args.closeups ? `；特写已写入 ${path.resolve(args.closeups)}` : ''}`)
  console.log('没有报错不等于通过，仍须逐张查看两种体型的袖口与领口特写。')
  process.exitCode = errors ? 1 : 0
}

main().catch(error => fail(error.message))
