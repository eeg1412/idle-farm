// 扫描室内家具的共面闪烁（Z-fighting）。活动零件按静止位置检查。
//
//   node .agents/skills/farm-furniture/scripts/check-coplanar.mjs            全部家具
//   node .agents/skills/farm-furniture/scripts/check-coplanar.mjs <ID> ...   指定家具
//   加 --near 列出间距小于 0.02 的面，用于核对新零件的间距；不影响退出码
//
// 有共面时退出码为 1，家具 ID 不存在或加载失败时为 2。
import { scan, solidsOf, traceParts, withModules } from './coplanar.mjs'

const args = process.argv.slice(2)
const near = args.includes('--near')
const wanted = args.filter(arg => !arg.startsWith('--'))
const unknownFlag = args.find(arg => arg.startsWith('--') && arg !== '--near')

const FILES = [
  ['furniture-part1', 'furniturePart1'],
  ['furniture-part2', 'furniturePart2'],
  ['furniture-part3', 'furniturePart3'],
  ['furniture-lighting', 'furnitureLighting'],
]

function collect(Kit, build) {
  const kits = new Map()
  const kit = label => {
    if (!kits.has(label)) kits.set(label, new Kit())
    return kits.get(label)
  }
  build(kit('body'), kit('lamp'), name => kit(`part:${name}`), kit('display'))
  return [...kits].flatMap(([label, made]) => solidsOf(made, label))
}

await withModules(async load => {
  if (unknownFlag) throw new Error(`未知参数 ${unknownFlag}`)
  const { Kit } = await load('/src/harbor/bricks.ts')
  traceParts(Kit)
  const builders = {}
  for (const [file, name] of FILES) Object.assign(builders, (await load(`/src/harbor/interior/${file}.ts`))[name])
  const missing = wanted.filter(id => !Object.hasOwn(builders, id))
  if (missing.length) throw new Error(`没有这些家具的构建函数：${missing.join('、')}`)
  const ids = wanted.length ? wanted : Object.keys(builders)
  let pairs = 0, items = 0
  for (const id of ids) {
    const hits = scan(collect(Kit, builders[id]), { meshes: ['fine', 'low'], gap: near ? 0.0195 : 0.002 })
    if (!hits.length) continue
    pairs += hits.length
    items++
    console.log(`${id}：${hits.length} 对`)
    for (const { a, b, dir, exposed, gap, meshes } of hits) {
      console.log(`  ${dir} 间距 ${gap.toFixed(4)} 外露 ${exposed.toFixed(4)}${meshes.includes('fine') ? '' : '（仅低画质）'}`)
      console.log(`    ${a.label} ${a.call}\n    ${b.label} ${b.call}`)
    }
  }
  console.log(`${near ? '间距小于 0.02' : '共面'}：${pairs} 对，${items}／${ids.length} 件家具`)
  if (pairs && !near) process.exitCode = 1
})
