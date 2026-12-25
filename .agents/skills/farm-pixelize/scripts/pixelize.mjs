/**
 * 素材像素滤镜：原尺寸硬化线条与明暗边缘，并给色块加轻微颗粒，不缩放、不改坐标。
 * 用法：node .agents/skills/farm-pixelize/scripts/pixelize.mjs --in <文件或目录> --out <文件或目录>
 *   [--skin body] [--eyes eyes] [--line 0.4] [--tone 1] [--grain 0.4] [--smooth 0.5]
 *   [--preview <名称>] [--crop x,y,w,h] [--zoom 3]
 * 对比图写入 assets/source/ui-reviews/pixelize/<名称>.png，该目录不入库；同名文件会被覆盖。
 */
import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import sharp from 'sharp'

const PREVIEWS = fileURLToPath(new URL('../../../../assets/source/ui-reviews/pixelize/', import.meta.url))
const CELL = 2
// crisp：硬化强度；edge：开始与完全硬化的局部亮度差；grain／step：颗粒强度与色阶；
// keepAlpha：外轮廓保留的平滑过渡比例，0 为全硬边，1 为原样。
export const STYLE = { line: { crisp: 0.4, edge: [18, 60] }, tone: { crisp: 1, edge: [6, 26] }, grain: 0.4, step: 12, keepAlpha: 0.5 }

const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b
const clamp = (v, a = 0, b = 255) => Math.max(a, Math.min(b, v))
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16 - 0.5)
const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 - 0.5 }

// 线条蒙版：闭运算减原图得到细暗线，再外扩 1px 覆盖线条两侧的过渡像素。
function lineMask(L, on, W, H) {
  const pass = (A, r, pick, init) => {
    const o = new Float32Array(W * H)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) {
      let m = init
      for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) if (on(x + u, y + v)) m = pick(m, A[(y + v) * W + x + u])
      o[y * W + x] = m
    }
    return o
  }
  const closed = pass(pass(L, 2, Math.max, -1), 2, Math.min, 999)
  return pass(closed.map((v, i) => v - L[i]), 1, Math.max, 0).map(v => smooth(6, 18, v))
}

// src 为 W×H 的 RGBA 数据。skin：皮肤，轻微去橙且不加颗粒；soft：眼睛等小面积半透明图层，保留透明度并减弱硬化。
export function pixelize(src, W, H, { skin = false, soft = false, style = STYLE } = {}) {
  const { line, tone, grain, step, keepAlpha } = style
  const on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && src[(y * W + x) * 4 + 3] >= (soft ? 200 : 128)
  const L = new Float32Array(W * H)
  for (let i = 0; i < W * H; i++) L[i] = lum(src[i * 4], src[i * 4 + 1], src[i * 4 + 2])
  const mask = lineMask(L, on, W, H), curve = (p, r) => p.crisp * smooth(p.edge[0], p.edge[1], r)
  const o = Buffer.alloc(src.length)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!src[(y * W + x) * 4 + 3]) continue
    const i = y * W + x, k = i * 4
    // 线条硬化：过渡像素向邻域最深或最浅的一侧靠拢，得到像素阶梯而不加粗、不加黑。
    let lo = i, hi = i, sum = 0, n = 0, wl = 999, wh = -1
    for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) if (on(x + u, y + v)) {
      const j = i + v * W + u
      if (Math.abs(u) < 2 && Math.abs(v) < 2) { if (L[j] < L[lo]) lo = j; if (L[j] > L[hi]) hi = j }
      wl = Math.min(wl, L[j]); wh = Math.max(wh, L[j])
    }
    const range = L[hi] - L[lo], to = L[i] - L[lo] < L[hi] - L[i] ? lo : hi
    const t = !on(x, y) ? 0 : (soft ? 0.6 * curve(line, range) : mask[i] * curve(line, range) + (1 - mask[i]) * curve(tone, range))
    const c = [0, 1, 2].map(q => src[k + q] + (src[to * 4 + q] - src[k + q]) * t)
    if (skin) { c[1] += 4; c[2] += 10 }
    // 颗粒：按 2px 格统计亮度，量化成色阶；色阶交界处形成颗粒，细节处减弱。
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL)
    for (let v = 0; v < CELL; v++) for (let u = 0; u < CELL; u++) if (on(cx * CELL + u, cy * CELL + v)) { sum += L[(cy * CELL + v) * W + cx * CELL + u]; n++ }
    const m = n ? sum / n : L[i], d = 0.45 * BAYER[(cy & 3) * 4 + (cx & 3)] + 0.75 * hash(cx, cy)
    const level = Math.round(m / step + d) * step
    const flat = 1 - 0.85 * smooth(20, 70, wh - wl)
    const g = soft || skin || !on(x, y) ? 0 : grain * flat * (1 - mask[i]) * (level - m)
    // 按比例改亮度，保留色相；接近白色的部分减弱，避免显脏。
    const f = 1 + g / Math.max(60, m) * (m > 225 ? 0.6 : 1)
    for (let q = 0; q < 3; q++) o[k + q] = Math.round(clamp(c[q] * f))
    // keepAlpha：外轮廓保留多少原有平滑过渡，0 为全硬边，1 为原样。
    o[k + 3] = soft ? src[k + 3] : Math.round(src[k + 3] * keepAlpha + (on(x, y) ? 255 : 0) * (1 - keepAlpha))
  }
  return o
}

const IMAGE = /\.(png|webp)$/i
const list = async dir => (await readdir(dir, { recursive: true })).filter(f => IMAGE.test(f)).map(f => f.replaceAll('\\', '/')).sort()
const within = (root, p) => { const r = path.relative(root, p); return !r.startsWith('..') && !path.isAbsolute(r) }

async function main() {
  const { values: a } = parseArgs({ options: {
    in: { type: 'string' }, out: { type: 'string' }, skin: { type: 'string', default: '' }, eyes: { type: 'string', default: '' },
    line: { type: 'string', default: '0.4' }, tone: { type: 'string', default: '1' }, grain: { type: 'string', default: '0.4' }, smooth: { type: 'string', default: '0.5' },
    preview: { type: 'string' }, crop: { type: 'string' }, zoom: { type: 'string', default: '3' },
  } })
  if (!a.in || !a.out) throw new Error('必须提供 --in 与 --out')
  const level = key => { const v = Number(a[key]); if (!a[key] || !(v >= 0 && v <= 1)) throw new Error(`--${key} 必须为 0–1`); return v }
  const style = { ...STYLE, line: { ...STYLE.line, crisp: level('line') }, tone: { ...STYLE.tone, crisp: level('tone') }, grain: level('grain'), keepAlpha: level('smooth') }

  const input = path.resolve(a.in), output = path.resolve(a.out), isDir = (await stat(input)).isDirectory()
  // 结果覆盖原图后无法重跑，再次处理还会叠加滤镜。
  if (input === output || (isDir && within(input, output))) throw new Error('--out 不能是原素材本身或位于原素材目录内')
  if (!isDir && (!IMAGE.test(input) || !IMAGE.test(output))) throw new Error('单文件的输入与输出都必须是 .png 或 .webp')
  if (a.preview !== undefined && (!a.preview || /[\\/:]/.test(a.preview))) throw new Error('--preview 只填名称，不含路径')
  const files = isDir ? await list(input) : ['']
  if (!files.length) throw new Error('没有找到 PNG 或 WebP')

  // 名称按完整的目录名或文件名（不含扩展名）匹配，逗号分隔多个。
  const matcher = names => { const set = new Set(names.split(',').filter(Boolean)); return f => f.replace(IMAGE, '').split('/').some(p => set.has(p)) }
  const isSkin = matcher(a.skin), isEyes = matcher(a.eyes)
  const convert = async file => {
    const from = path.join(input, file), to = path.join(output, file), key = file || path.basename(input)
    const { data, info } = await sharp(from).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    const { width, height } = info
    const image = sharp(pixelize(data, width, height, { skin: isSkin(key), soft: isEyes(key), style }), { raw: { width, height, channels: 4 } })
    await mkdir(path.dirname(to), { recursive: true })
    await (/\.webp$/i.test(to) ? image.webp({ lossless: true }) : image.png({ compressionLevel: 9 })).toFile(to)
  }
  // 4 路并行：编码在 sharp 线程中进行，同时限制大图内存占用。
  const queue = [...files]
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await convert(queue.shift()) }))
  console.log(`已转换 ${files.length} 张`)
  if (isDir) {
    const stale = (await list(output)).filter(f => !files.includes(f))
    if (stale.length) console.warn('以下结果已无对应原素材：\n' + stale.join('\n'))
  }

  if (a.preview) {
    // 每行一张素材（最多 4 张），左原图、右结果，最近邻放大。
    const preview = path.join(PREVIEWS, a.preview.replace(/\.png$/i, '') + '.png')
    const zoom = Number(a.zoom), rows = files.slice(0, 4), box = a.crop?.split(',').map(Number)
    if (!Number.isInteger(zoom) || zoom < 1) throw new Error('--zoom 必须为正整数')
    if (box && (box.length !== 4 || box.some(v => !Number.isInteger(v)))) throw new Error('--crop 格式为 x,y,w,h')
    const tiles = []
    let top = 0, width = 0
    for (const file of rows) {
      const meta = await sharp(path.join(input, file)).metadata()
      const [left, y, w, h] = box ?? [0, 0, meta.width, meta.height]
      for (const [i, root] of [input, output].entries()) {
        const cut = await sharp(path.join(root, file)).ensureAlpha().extract({ left, top: y, width: w, height: h }).png().toBuffer()
        tiles.push({ input: await sharp(cut).resize(w * zoom, h * zoom, { kernel: 'nearest' }).png().toBuffer(), left: i * w * zoom, top })
      }
      top += h * zoom; width = Math.max(width, 2 * w * zoom)
    }
    await mkdir(path.dirname(preview), { recursive: true })
    await sharp({ create: { width, height: top, channels: 4, background: '#d9d3c7' } }).composite(tiles).png().toFile(preview)
    console.log('对比图：' + preview)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
