// 扫描三维小人与手持道具的共面闪烁（Z-fighting）。
//
//   node .agents/skills/idle-farm-manor-owner-3d/scripts/check-figures-coplanar.mjs [范围 ...] [--only <文字>] [--near]
//
// 范围：managers（30 位管理员，站姿、坐姿、雨衣）、owner（庄园主服装、鞋、发型、头饰、表情）、
//       visitors（随机游客）、props（巡检工具、机器人工具、互动道具、餐食）。省略时检查全部。
//   --only 只检查名称含该文字的组合，例如 --only commerce-female、--only outfit_f9
//   --near 列出间距小于 0.005 的面，用于核对新零件；不影响退出码
//
// 有共面时退出码为 1，参数错误或加载失败时为 2。
import fs from 'node:fs'
import path from 'node:path'
import { Matrix4 } from 'three'
import { root, scan, sightline, solidsOf, traceParts, withModules } from '../../farm-furniture/scripts/coplanar.mjs'

const SCOPES = ['managers', 'owner', 'visitors', 'props']
const VISITORS = 300
const HIP = 0.892 // citizens.ts 的 hipHeight

const args = process.argv.slice(2)
const near = args.includes('--near')
const onlyAt = args.indexOf('--only')
const only = onlyAt < 0 ? '' : args[onlyAt + 1]
const scopes = args.filter((arg, i) => !arg.startsWith('--') && (onlyAt < 0 || i !== onlyAt + 1))
const wrong = args.find((arg, i) => arg.startsWith('--') ? !['--near', '--only'].includes(arg)
  : (onlyAt < 0 || i !== onlyAt + 1) && !SCOPES.includes(arg))
const has = scope => !scopes.length || scopes.includes(scope)
// 小人的装饰件常按 0.005 分层，比家具小。
const gap = near ? 0.0048 : 0.0024

let checked = 0
const matched = new Set(), found = new Map()
function check(group, name, solids, options) {
  if (only && !name.includes(only)) return
  checked++
  name = `${group} ${name}`
  for (const hit of scan(solids, { gap, minArea: 0.0002, grid: 12, ...options })) {
    matched.add(name)
    // 左右对称和多个组合里的同一对零件只列一次。
    const key = [hit.a.call, hit.b.call].join('|').replaceAll('(-', '(')
    const known = found.get(key)
    if (known) {
      known.names.add(name)
      known.dirs.add(hit.dir)
    } else found.set(key, { ...hit, names: new Set([name]), dirs: new Set([hit.dir]) })
  }
}

// 双腿、小腿与躯干之间只绕 X 轴转动，左右侧面始终平行；其他骨骼之间的共面随动作一闪而过，不检查。
const legs = new Set([0, 4, 5, 6, 7])
const still = (a, b, n) => a.tag === b.tag || legs.has(a.tag) && legs.has(b.tag) && Math.abs(n.x) > 0.9999
const sameBone = (a, b) => a.tag === b.tag

function checkFigure(group, name, parts, { move, keep = still } = {}) {
  if (only && !name.includes(only)) return
  const solids = parts.flatMap(({ kit, bone }) => solidsOf(kit, `骨骼${bone}`, bone, move?.(bone)))
  check(group, name, solids, { meshes: ['figure'], keep, visible: sightline(solids) })
}

await withModules(async load => {
  if (wrong || onlyAt >= 0 && !only) throw new Error(`参数错误：${wrong ?? '--only 缺少文字'}`)
  const { Kit } = await load('/src/harbor/bricks.ts')
  traceParts(Kit)
  const { seatedKneeY } = await load('/src/harbor/figures/manor-owner/outfit.ts')
  // 坐姿：大腿绕髋关节前转 90 度，小腿仍竖直。
  const thigh = new Matrix4().makeTranslation(0, HIP, 0)
    .multiply(new Matrix4().makeRotationX(-Math.PI / 2)).multiply(new Matrix4().makeTranslation(0, -HIP, 0))
  const shin = new Matrix4().makeTranslation(0, HIP - seatedKneeY, HIP - seatedKneeY)
  const sit = bone => bone === 4 || bone === 5 ? m => m.premultiply(thigh) : bone > 5 ? m => m.premultiply(shin) : undefined
  // 记下 make() 期间所有生成网格的 Kit。
  const built = make => {
    const kits = [], { build } = Kit.prototype
    Kit.prototype.build = function (...params) {
      kits.push(this)
      return build.apply(this, params)
    }
    try { make()?.dispose?.() } finally { Kit.prototype.build = build }
    return kits
  }

  if (has('managers')) {
    const { figure } = await load('/src/harbor/figures/index.ts')
    const { seatFigure } = await load('/src/harbor/figures/seated.ts')
    const { __rainGear } = await load('/src/harbor/citizens.ts')
    const [coat, hood] = ['rain', 'hood'].map(kind => built(() => { __rainGear(kind) })[0])
    const lift = bone => m => m.premultiply(new Matrix4().makeTranslation(0, bone ? HIP + 1.095 : HIP + 0.098, 0))
    checkFigure('雨衣', 'raincoat', [{ kit: coat, bone: 0 }, { kit: hood, bone: 1 }], { move: lift })
    const files = fs.readdirSync(path.join(root, 'src/harbor/figures'))
    for (const file of files) {
      const [, role, gender] = file.match(/^(\w+)-(female|male)\.ts$/) ?? []
      if (!role) continue
      const { name, parts } = figure(role, gender === 'female')
      checkFigure('管理员站姿', name, parts)
      checkFigure('管理员坐姿', name, seatFigure(parts), { move: sit })
    }
  }

  if (has('owner')) {
    const { buildManorOwnerParts, buildManorOwnerSeatedParts } = await load('/src/harbor/figures/manor-owner/index.ts')
    const data = JSON.parse(fs.readFileSync(path.join(root, 'src/content/manor-owner.json'), 'utf8'))
    const ids = list => list.map(item => item.id ?? item)
    const base = { ...data.defaultAppearance, headwear: null }
    const outfits = ids(data.outfits), hair = ids(data.hair), hats = ids(data.headwear)
    const bones = (parts, ...wanted) => parts.filter(({ bone }) => wanted.includes(bone))
    const shoes = ids(data.shoes)
    for (const bodyType of ['body_a', 'body_b']) for (const outfit of outfits) {
      const look = { ...base, bodyType, outfit }
      checkFigure('庄园主服装', `${bodyType}/${outfit}`, buildManorOwnerParts(look))
      checkFigure('庄园主服装坐姿', `${bodyType}/${outfit}`, buildManorOwnerSeatedParts(look), { move: sit })
      // 鞋只与腿、裙摆相接。
      if (bodyType === 'body_b') for (const shoe of shoes) {
        const dressed = { ...look, shoes: shoe }
        checkFigure('庄园主鞋', `${outfit}/${shoe}`, bones(buildManorOwnerParts(dressed), 0, 4))
        checkFigure('庄园主鞋坐姿', `${outfit}/${shoe}`, bones(buildManorOwnerSeatedParts(dressed), 0, 4, 6), { move: sit })
      }
    }
    // 服装也会在头部骨骼上放领饰。
    for (const style of hair) {
      for (const hat of [null, ...hats]) {
        checkFigure('庄园主发型与头饰', `${style}/${hat}`, bones(buildManorOwnerParts({ ...base, hair: style, headwear: hat }), 0, 1))
      }
      for (const outfit of outfits) {
        checkFigure('庄园主发型与服装', `${style}/${outfit}`, bones(buildManorOwnerParts({ ...base, hair: style, outfit }), 0, 1))
      }
    }
    for (const eyes of ids(data.eyes)) for (const expression of data.expressions) {
      checkFigure('庄园主表情', `${eyes}/${expression}`, bones(buildManorOwnerParts({ ...base, eyes }, expression), 1))
    }
  }

  if (has('visitors')) {
    const { visitorModel } = await load('/src/harbor/visitor-model.ts')
    // visitor-model.ts 中 bake() 的零件顺序。
    const bones = [1, 2, 3, 4, 5, 0, 1, 6, 7, 8, 9]
    for (let seed = 1; seed <= VISITORS; seed++) {
      if (only && !`visitor${seed}`.includes(only)) continue
      const kits = built(() => visitorModel(seed * 7919))
      if (kits.length !== bones.length) throw new Error('visitor-model.ts 的零件组数量已改变，须更新本脚本的骨骼顺序')
      checkFigure('游客', `visitor${seed}`, kits.map((kit, i) => ({ kit, bone: bones[i] })), { keep: sameBone })
    }
  }

  if (has('props')) {
    const kits = []
    const { TOOL_BUILDERS } = await load('/src/harbor/interior/robot-motion.ts')
    for (const id in TOOL_BUILDERS) kits.push([`robot-${id}`, TOOL_BUILDERS[id]()])
    const { __props } = await load('/src/harbor/interior/owner-use.ts')
    for (const { key, kit } of __props) kits.push([`use-${key}`, kit()])
    const { __makeTool } = await load('/src/harbor/inspection-motion.ts')
    for (const kind of 'CFMIP') kits.push([`inspection-${kind}`, built(() => { __makeTool(kind) })[0]])
    const { MEAL_MENUS, createMealSet } = await load('/src/harbor/interior/meal-props.ts')
    for (const menu of MEAL_MENUS) {
      built(() => createMealSet(menu)).forEach((kit, i) => kits.push([`meal-${menu}-${i + 1}`, kit]))
    }
    for (const [name, kit] of kits) check('道具', name, solidsOf(kit, name), { meshes: ['fine', 'low'] })
  }

  if (!checked) throw new Error(`没有名称含「${only}」的组合`)
  for (const { a, b, names, dirs, gap: distance, exposed } of found.values()) {
    const list = [...names]
    console.log(`${list.slice(0, 3).join('、')}${list.length > 3 ? ` 等 ${list.length} 个组合` : ''}`)
    console.log(`  ${[...dirs].join(' ')} 间距 ${distance.toFixed(4)} 外露 ${exposed.toFixed(4)}`)
    console.log(`    ${a.label} ${a.call} 0x${a.color.toString(16)}\n    ${b.label} ${b.call} 0x${b.color.toString(16)}`)
  }
  console.log(`${near ? '间距小于 0.005' : '共面'}：${found.size} 处，${matched.size}／${checked} 个组合`)
  if (found.size && !near) process.exitCode = 1
}, {
  '/src/harbor/citizens.ts': '\nexport { rainGear as __rainGear }\n',
  '/src/harbor/interior/owner-use.ts': '\nexport { PROPS as __props }\n',
  '/src/harbor/inspection-motion.ts': '\nexport { makeTool as __makeTool }\n',
})
