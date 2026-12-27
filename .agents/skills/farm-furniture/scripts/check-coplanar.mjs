// 扫描室内家具的共面闪烁（Z-fighting）：两块积木有朝向相同、落在同一平面、互相重叠且外露的面。
// 只读取三维构建函数的几何，不渲染、不写仓库文件。活动零件按静止位置检查。
//
//   node .agents/skills/farm-furniture/scripts/check-coplanar.mjs            全部家具
//   node .agents/skills/farm-furniture/scripts/check-coplanar.mjs <ID> ...   指定家具
//   加 --near 列出间距小于 0.02 的面，用于核对新零件的间距；不影响退出码
//
// 有共面时退出码为 1，家具 ID 不存在或加载失败时为 2。
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Vector3 } from 'three'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..')
const args = process.argv.slice(2)
const near = args.includes('--near')
const wanted = args.filter(arg => !arg.startsWith('--'))
const unknownFlag = args.find(arg => arg.startsWith('--') && arg !== '--near')

const GAP = near ? 0.0195 : 0.002 // 两面间距不超过该值时列出
const MIN_AREA = 0.0003 // 外露重叠面积下限
const GRID = 24 // 外露面积的采样格数

const FILES = [
  ['furniture-part1', 'furniturePart1'],
  ['furniture-part2', 'furniturePart2'],
  ['furniture-part3', 'furniturePart3'],
  ['furniture-lighting', 'furnitureLighting'],
]

const area = p => p.reduce((sum, a, i) => {
  const b = p[(i + 1) % p.length]
  return sum + a[0] * b[1] - b[0] * a[1]
}, 0) / 2
const side = (a, b, q) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])

// 两个逆时针凸多边形的交集。
function intersect(subject, clip) {
  let poly = subject
  for (let e = 0; e < clip.length && poly.length; e++) {
    const a = clip[e], b = clip[(e + 1) % clip.length], next = []
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length], sp = side(a, b, p), sq = side(a, b, q)
      if (sp >= 0) next.push(p)
      if (sp >= 0 !== sq >= 0) {
        const t = sp / (sp - sq)
        next.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
      }
    })
    poly = next
  }
  return poly
}

// 构建一件家具，记下每块积木的矩阵、颜色与调用参数。
function collect(Kit, build) {
  const solids = []
  const show = v => typeof v !== 'number' ? v : v > 4096 ? `0x${v.toString(16).padStart(6, '0')}` : +v.toFixed(4)
  const record = (kit, kind) => {
    for (const method of ['box', 'flat', 'cyl']) {
      kit[method] = (...params) => {
        const before = new Map([...kit.parts].map(([shape, list]) => [shape, list.length]))
        Kit.prototype[method].apply(kit, params)
        for (const [key, list] of kit.parts) {
          for (const part of list.slice(before.get(key) ?? 0)) {
            const shape = key.slice(key.indexOf(':') + 1)
            const round = shape !== 'b' && shape !== 't'
            solids.push({
              kind, shape, round, ratio: round ? +shape : 0, color: part.color,
              matrix: part.matrix, inverse: part.matrix.clone().invert(),
              call: `${method}(${params.map(show).join(', ')})`,
            })
          }
        }
      }
    }
    return kit
  }
  const kit = kind => {
    const made = record(new Kit(), kind)
    record(made.water, 'water')
    return made
  }
  const parts = new Map()
  build(kit('body'), kit('lamp'), name => {
    if (!parts.has(name)) parts.set(name, kit(`part:${name}`))
    return parts.get(name)
  }, kit('display'))
  return solids
}

// 积木的平面部分。低画质用直角方块和平顶圆柱，平面更大。
function faces(solid, low) {
  const e = solid.matrix.elements
  const axes = [0, 4, 8].map(i => new Vector3(e[i], e[i + 1], e[i + 2]))
  const centre = new Vector3(e[12], e[13], e[14])
  const face = (axis, sign, u, v, outline) => {
    const origin = centre.clone().addScaledVector(axes[axis], 0.5 * sign)
    return {
      normal: axes[axis].clone().normalize().multiplyScalar(sign), origin,
      outline: outline.map(([i, j]) => origin.clone().addScaledVector(u, i).addScaledVector(v, j)),
    }
  }
  if (solid.round) {
    const radii = low ? [solid.ratio * 0.5, 0.5] : [solid.ratio * 0.45, 0.46]
    return [1, -1].flatMap((sign, i) => radii[i] <= 0 ? [] : [face(1, sign, axes[0], axes[2],
      Array.from({ length: 16 }, (_, s) => [radii[i] * Math.sin(s * Math.PI / 8), radii[i] * Math.cos(s * Math.PI / 8)]))])
  }
  const h = solid.shape === 'b' && !low ? 0.445 : 0.5
  return [0, 1, 2].flatMap(axis => [-1, 1].map(sign =>
    face(axis, sign, axes[(axis + 1) % 3], axes[(axis + 2) % 3], [[-h, -h], [h, -h], [h, h], [-h, h]])))
}

function contains(solid, point) {
  const q = point.clone().applyMatrix4(solid.inverse)
  if (Math.abs(q.y) > 0.5) return false
  if (!solid.round) return Math.abs(q.x) <= 0.5 && Math.abs(q.z) <= 0.5
  const radius = 0.5 + (solid.ratio * 0.5 - 0.5) * Math.min(1, (q.y + 0.5) / 0.925)
  return Math.hypot(q.x, q.z) <= radius * 0.97
}

// 颜色与材质相同的两块同类积木受光一致，共面时看不出来。方块与圆柱盖的法线不同，仍会闪。
const looksSame = (a, b) => a.color === b.color && a.round === b.round &&
  (a.kind === 'lamp') === (b.kind === 'lamp') && (a.kind === 'water') === (b.kind === 'water')

function direction(n) {
  for (const axis of ['x', 'y', 'z']) if (Math.abs(n[axis]) > 0.99) return (n[axis] > 0 ? '+' : '-') + axis
  return `(${n.toArray().map(v => v.toFixed(2)).join(', ')})`
}

function scan(solids) {
  const found = new Map()
  for (const low of [false, true]) {
    const flat = solids.map(solid => faces(solid, low))
    for (let i = 0; i < solids.length; i++) for (let j = i + 1; j < solids.length; j++) {
      const a = solids[i], b = solids[j]
      if (looksSame(a, b)) continue
      for (const f of flat[i]) for (const g of flat[j]) {
        // 镜头始终在上方，朝下的面看不到。
        if (f.normal.dot(g.normal) < 0.99999 || f.normal.y < -0.3) continue
        const gap = Math.abs(g.origin.clone().sub(f.origin).dot(f.normal))
        if (gap > GAP) continue
        const u = g.outline[1].clone().sub(g.outline[0]).normalize(), v = g.normal.clone().cross(u)
        const flatten = outline => {
          const p = outline.map(q => [q.clone().sub(f.origin).dot(u), q.clone().sub(f.origin).dot(v)])
          return area(p) < 0 ? p.reverse() : p
        }
        const overlap = intersect(flatten(f.outline), flatten(g.outline))
        if (overlap.length < 3 || area(overlap) < MIN_AREA) continue
        const xs = overlap.map(q => q[0]), ys = overlap.map(q => q[1])
        const x0 = Math.min(...xs), y0 = Math.min(...ys), dx = Math.max(...xs) - x0, dy = Math.max(...ys) - y0
        let total = 0, open = 0
        for (let r = 0; r < GRID; r++) for (let s = 0; s < GRID; s++) {
          const q = [x0 + dx * (r + 0.5) / GRID, y0 + dy * (s + 0.5) / GRID]
          if (!overlap.every((p, k) => side(p, overlap[(k + 1) % overlap.length], q) >= 0)) continue
          total++
          const point = f.origin.clone().addScaledVector(u, q[0]).addScaledVector(v, q[1])
            .addScaledVector(f.normal, GAP + 0.002)
          if (!solids.some((o, k) => k !== i && k !== j && o.kind !== 'water' && contains(o, point))) open++
        }
        const exposed = total ? area(overlap) * open / total : 0
        if (exposed < MIN_AREA) continue
        const key = `${i}/${j}/${direction(f.normal)}`
        const known = found.get(key)
        if (known) known.lowOnly &&= low
        else found.set(key, { a, b, dir: direction(f.normal), exposed, gap, lowOnly: low })
      }
    }
  }
  return [...found.values()]
}

// 只在加载模型时补上浏览器对象；图片不会加载。
globalThis.document ??= {
  baseURI: 'http://localhost/',
  createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }),
}
let server
try {
  if (unknownFlag) throw new Error(`未知参数 ${unknownFlag}`)
  server = await createServer({
    root, configFile: false, logLevel: 'error',
    cacheDir: path.join(os.tmpdir(), `farm-coplanar-${process.pid}`),
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  const { Kit } = await server.ssrLoadModule('/src/harbor/bricks.ts')
  const builders = {}
  for (const [file, name] of FILES) {
    Object.assign(builders, (await server.ssrLoadModule(`/src/harbor/interior/${file}.ts`))[name])
  }
  const missing = wanted.filter(id => !Object.hasOwn(builders, id))
  if (missing.length) throw new Error(`没有这些家具的构建函数：${missing.join('、')}`)
  const ids = wanted.length ? wanted : Object.keys(builders)
  let pairs = 0, items = 0
  for (const id of ids) {
    const hits = scan(collect(Kit, builders[id]))
    if (!hits.length) continue
    pairs += hits.length
    items++
    console.log(`${id}：${hits.length} 对`)
    for (const { a, b, dir, exposed, gap, lowOnly } of hits) {
      console.log(`  ${dir} 间距 ${gap.toFixed(4)} 外露 ${exposed.toFixed(4)}${lowOnly ? '（仅低画质）' : ''}`)
      console.log(`    ${a.kind} ${a.call}\n    ${b.kind} ${b.call}`)
    }
  }
  console.log(`${near ? '间距小于 0.02' : '共面'}：${pairs} 对，${items}／${ids.length} 件家具`)
  if (pairs && !near) process.exitCode = 1
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
} finally {
  await server?.close()
}
