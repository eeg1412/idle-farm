// 共面闪烁（Z-fighting）扫描的公共部分：两块积木有朝向相同、落在同一平面、互相重叠且外露的面。
// 只读取三维构建函数的几何，不渲染、不写仓库文件。
// 入口：check-coplanar.mjs（室内家具）、
// ../../idle-farm-manor-owner-3d/scripts/check-figures-coplanar.mjs（三维小人与手持道具）。
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Vector3 } from 'three'
import { createServer } from 'vite'

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..')

// 加载项目模块并执行 run(load)。`patch` 以源码路径结尾为键，在内存中给模块追加代码。
export async function withModules(run, patch = {}) {
  // 只在加载模型时补上浏览器对象；图片不会加载。
  globalThis.document ??= {
    baseURI: 'http://localhost/',
    createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }),
  }
  let server
  try {
    server = await createServer({
      root, configFile: false, logLevel: 'error',
      cacheDir: path.join(os.tmpdir(), `farm-coplanar-${process.pid}`),
      server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      optimizeDeps: { noDiscovery: true },
      plugins: [{
        name: 'coplanar-patch',
        enforce: 'pre',
        transform(code, id) {
          const key = Object.keys(patch).find(file => id.replace(/\\/g, '/').endsWith(file))
          return key ? { code: code + patch[key], map: null } : null
        },
      }],
    })
    await run(file => server.ssrLoadModule(file))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 2
  } finally {
    await server?.close()
  }
}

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

const show = v => typeof v !== 'number' ? v : v > 4096 ? `0x${v.toString(16).padStart(6, '0')}` : +v.toFixed(4)

// 小人手掌的侧面轮廓，由 bricks.ts 提供。
let mittOutline = []

// 从此刻起，Kit 新增的每块零件都在矩阵上记下调用参数；矩阵复制后仍保留。
export function traceParts(Kit) {
  mittOutline = Kit.mittOutline
  for (const method of ['box', 'flat', 'cyl', 'mitt']) {
    const original = Kit.prototype[method]
    Kit.prototype[method] = function (...params) {
      const before = new Map([...this.parts].map(([shape, list]) => [shape, list.length]))
      original.apply(this, params)
      for (const [shape, list] of this.parts) {
        for (const part of list.slice(before.get(shape) ?? 0)) {
          const { matrix } = part, call = `${method}(${params.map(show).join(', ')})`
          const { clone } = matrix
          const keep = function () {
            const copy = clone.call(this)
            copy.call = call
            copy.clone = keep
            return copy
          }
          matrix.call = call
          matrix.clone = keep
        }
      }
    }
  }
}

// 一个 Kit 的全部积木。`label` 为输出中的归属名，`tag` 供入口脚本自用，`move` 可改写矩阵。
export function solidsOf(kit, label, tag, move) {
  const solids = []
  for (const [key, list] of kit.parts) {
    const at = key.indexOf(':'), shape = key.slice(at + 1)
    if (shape === 'stud' || shape === 'groundStud') continue
    const round = !['b', 't', 'mitt'].includes(shape)
    for (const part of list) {
      const matrix = move ? move(part.matrix.clone()) : part.matrix
      const e = matrix.elements
      solids.push({
        label, tag, shape, round, ratio: round ? +shape : 0, color: part.color, material: key.slice(0, at + 1),
        matrix, inverse: matrix.clone().invert(), call: part.matrix.call ?? shape,
        centre: new Vector3(e[12], e[13], e[14]),
        reach: (Math.hypot(e[0], e[1], e[2]) + Math.hypot(e[4], e[5], e[6]) + Math.hypot(e[8], e[9], e[10])) / 2,
      })
    }
  }
  return solids
}

// 三种网格：fine 为圆角方块与带倒角的圆柱；low 为直角方块与 6 边圆柱；
// figure 为 citizens.ts 的 bake()，长度超过 0.57 的零件用圆角方块与 10 边圆柱，其余用直角方块与 7 边圆柱。
function faces(solid, mesh) {
  const e = solid.matrix.elements
  const axes = [0, 4, 8].map(i => new Vector3(e[i], e[i + 1], e[i + 2]))
  const large = mesh === 'fine' || mesh === 'figure' && solid.matrix.getMaxScaleOnAxis() > 0.57
  const at = (x, y, z) => solid.centre.clone()
    .addScaledVector(axes[0], x).addScaledVector(axes[1], y).addScaledVector(axes[2], z)
  // `even`：整面受光一致。圆柱侧面与带倒角的圆柱盖受光渐变。
  const face = (outline, even) => {
    const normal = outline[1].clone().sub(outline[0]).cross(outline[2].clone().sub(outline[0])).normalize()
    const middle = outline.reduce((sum, p) => sum.add(p), new Vector3()).divideScalar(outline.length)
    if (middle.sub(solid.centre).dot(normal) < 0) normal.negate()
    return { normal, origin: outline[0], depth: outline[0].dot(normal), outline, even }
  }
  if (solid.shape === 'mitt') {
    return [
      ...[-0.5, 0.5].map(x => face(mittOutline.map(([y, z]) => at(x, y, z)), true)),
      ...mittOutline.map((p, i) => {
        const q = mittOutline[(i + 1) % mittOutline.length]
        return face([at(-0.5, ...p), at(0.5, ...p), at(0.5, ...q), at(-0.5, ...q)], true)
      }),
    ]
  }
  if (!solid.round) {
    const h = solid.shape === 'b' && large ? 0.445 : 0.5
    return [0, 1, 2].flatMap(axis => [-0.5, 0.5].map(sign => face([[-h, -h], [h, -h], [h, h], [-h, h]].map(([i, j]) => {
      const p = [0, 0, 0]
      p[axis] = sign
      p[(axis + 1) % 3] = i
      p[(axis + 2) % 3] = j
      return at(...p)
    }), true)))
  }
  const fine = mesh === 'fine'
  const count = fine ? solid.shape === '1' ? 12 : 16 : mesh === 'low' ? 6 : large ? 10 : 7
  const ring = (r, y) => Array.from({ length: count }, (_, i) =>
    at(r * Math.sin(i * 2 * Math.PI / count), y, r * Math.cos(i * 2 * Math.PI / count)))
  const lower = ring(0.5, fine ? -0.45 : -0.5), upper = ring(solid.ratio * 0.5, fine ? 0.425 : 0.5)
  const list = lower.map((p, i) => {
    const next = (i + 1) % count
    return face([p, lower[next], upper[next], upper[i]], false)
  })
  if (solid.ratio > 0.01) list.push(face(fine ? ring(solid.ratio * 0.45, 0.5) : upper, !fine))
  list.push(face(fine ? ring(0.46, -0.5) : lower, !fine))
  return list
}

function contains(solid, point) {
  const q = point.clone().applyMatrix4(solid.inverse)
  if (Math.abs(q.y) > 0.5) return false
  if (solid.shape === 'mitt') {
    return Math.abs(q.x) <= 0.5 && mittOutline.every((p, i) => side(p, mittOutline[(i + 1) % mittOutline.length], [q.y, q.z]) >= 0)
  }
  if (!solid.round) return Math.abs(q.x) <= 0.5 && Math.abs(q.z) <= 0.5
  const radius = 0.5 + (solid.ratio * 0.5 - 0.5) * Math.min(1, (q.y + 0.5) / 0.925)
  return Math.hypot(q.x, q.z) <= radius * 0.95
}

// 颜色、材质与受光都相同时，共面看不出来。
function looksSame(a, b, f, g) {
  if (a.color !== b.color || a.material !== b.material || a.label === 'lamp' !== (b.label === 'lamp')) return false
  if (f.even && g.even) return true
  return a.shape === b.shape && a.matrix.elements.every((v, i) => i === 13 || Math.abs(v - b.matrix.elements[i]) < 1e-6)
}

export function direction(n) {
  for (const axis of ['x', 'y', 'z']) if (Math.abs(n[axis]) > 0.999) return (n[axis] > 0 ? '+' : '-') + axis
  return `(${n.toArray().map(v => v.toFixed(2)).join(', ')})`
}

// 逐对列出间距不超过 `gap` 的面。`keep(a, b, normal)` 返回 false 时忽略；
// `visible(point, normal)` 返回 false 的位置不计入外露面积，`grid` 为面积的采样格数。
export function scan(solids, { meshes, gap, minArea = 0.0003, grid = 24, keep, visible }) {
  const found = new Map()
  for (const mesh of meshes) {
    const flat = solids.map(solid => faces(solid, mesh))
    for (let i = 0; i < solids.length; i++) for (let j = i + 1; j < solids.length; j++) {
      const a = solids[i], b = solids[j]
      if (a.centre.distanceTo(b.centre) > a.reach + b.reach + gap) continue
      let others
      for (const f of flat[i]) for (const g of flat[j]) {
        // 镜头始终在上方，朝下的面看不到。
        if (f.normal.dot(g.normal) < 0.99999 || f.normal.y < -0.3) continue
        const distance = Math.abs(g.origin.dot(f.normal) - f.depth)
        if (distance > gap || looksSame(a, b, f, g) || keep && !keep(a, b, f.normal)) continue
        const u = g.outline[1].clone().sub(g.outline[0]).normalize(), v = g.normal.clone().cross(u)
        const flatten = outline => {
          const p = outline.map(q => [q.clone().sub(f.origin).dot(u), q.clone().sub(f.origin).dot(v)])
          return area(p) < 0 ? p.reverse() : p
        }
        const overlap = intersect(flatten(f.outline), flatten(g.outline))
        if (overlap.length < 3 || area(overlap) < minArea) continue
        others ??= solids.filter((o, k) => k !== i && k !== j && o.material !== 'water:' &&
          o.centre.distanceTo(a.centre) < o.reach + a.reach + 0.1)
        const xs = overlap.map(q => q[0]), ys = overlap.map(q => q[1])
        const x0 = Math.min(...xs), y0 = Math.min(...ys), dx = Math.max(...xs) - x0, dy = Math.max(...ys) - y0
        let total = 0, open = 0
        for (let r = 0; r < grid; r++) for (let s = 0; s < grid; s++) {
          const q = [x0 + dx * (r + 0.5) / grid, y0 + dy * (s + 0.5) / grid]
          if (!overlap.every((p, k) => side(p, overlap[(k + 1) % overlap.length], q) >= 0)) continue
          total++
          const point = f.origin.clone().addScaledVector(u, q[0]).addScaledVector(v, q[1])
            .addScaledVector(f.normal, gap + 0.002)
          if (!others.some(o => contains(o, point)) && (!visible || visible(point, f.normal))) open++
        }
        const exposed = total ? area(overlap) * open / total : 0
        if (exposed < minArea) continue
        const dir = direction(f.normal), key = `${i}/${j}/${dir}`, known = found.get(key)
        if (!known) found.set(key, { a, b, dir, exposed, gap: distance, meshes: [mesh] })
        else if (!known.meshes.includes(mesh)) known.meshes.push(mesh)
      }
    }
  }
  return [...found.values()]
}

// 从 `point` 沿水平一圈、仰角 5、30、50 度看出去，任一方向没有积木遮挡即为可见。
const VIEWS = [5, 30, 50].flatMap(elevation => Array.from({ length: 12 }, (_, i) => {
  const e = elevation * Math.PI / 180, a = i * Math.PI / 6
  return new Vector3(Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a))
}))
export function sightline(solids, range = 2.4) {
  return (point, normal) => VIEWS.some(view => {
    if (view.dot(normal) < 0.12) return false
    const near = solids.filter(solid => {
      const d = solid.centre.clone().sub(point)
      return d.addScaledVector(view, -Math.max(0, d.dot(view))).length() <= solid.reach
    })
    for (let t = 0; t < range; t += 0.03) {
      const q = point.clone().addScaledVector(view, t)
      if (near.some(solid => contains(solid, q))) return false
    }
    return true
  })
}
