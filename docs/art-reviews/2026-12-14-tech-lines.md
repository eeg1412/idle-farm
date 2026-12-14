# 2026-12-14 永久产线扩建图标审阅

依据[扩建式样 §3.7](../tasks/2026-12-14-permanent-production-lines.md#37-图标绘制规格)。按表序对照仓库现用 menu-field、menu-livestock、menu-fish、menu-mine、menu-processing、menu-refining。后两项为式样指定的入口参考。各图的阶梯棕边与分区明暗和入口图标一致。

| 科技键 | 原稿 | 成品 96 及静态 42、54 | 观察 |
| --- | --- | --- | --- |
| cropLines | 通过 | 通过 | 金麦与空土垄相邻，土垄清晰。 |
| livestockLines | 通过 | 通过 | 木栏上露出黑白牛头，红顶完整。 |
| fishLines | 通过 | 通过 | 跃鱼、蓝塘、石圈可区分，保留水花。 |
| miningLines | 通过 | 通过 | 深洞与木架明暗分离，双轨向外。 |
| processorLines | 通过 | 通过 | 棕木轮辐清楚，左侧蓝水跨过轮叶。 |
| refineryLines | 通过 | 通过 | 烟囱、红砖拱与橙色炉火均可辨。 |

原稿为 image_gen 透明 PNG，1536×1024，三列两行。看过原幅和浅色合成，六个主体完整独立，无邻格污染、文字或其他标识。[提示词与裁切登记](../../assets/source/ui-icons/raw/tech-lines.json)按实际区域记录主体，格线附近的部位随主体保留。[导出脚本](../../scripts/export-tech-lines.mjs)按 Alpha ≥ 160 四连通区域取图，共用右下格草绿色等臂加号，sharp WebP 质量 70、透明通道质量 100。

六张成品均为 96×96 WebP，Alpha 最小 0、最大 255。加号放在 (67,67)，宽高各 28，沿 x=81、y=81 取四端坐标 67、94，Alpha 均在 239–254。浅底合成及最近邻放大未见底色残留。畜舍下方绿叶与水轮下方石块贴近加号描边，未遮挡识别特征。两档缩图均能辨认加号。无退回项。

[研究页](../../src/view/research-page.js) techArt 六键与登记对应，techIcon 供节点及详情取图。[研究树](../../src/view/research-tree.js)绘制包含 42 和 54 两档。六项研究树、查找节点列表、详情的实际界面均未验证，待取得画布证据后复查缩放、遮挡与清晰度。用户已确认图标设计。本报告记录导出成品的内部审阅。

## 证据图仅本地保存

[文件版本与 SHA-256 清单](2026-12-14-tech-lines.json)包含原稿、登记、导出脚本、参考、成品与证据。证据目录为 `assets/source/ui-icons/reviews/2026-12-14-tech-lines/`。

- `sheet.png` 为浅底原稿，SHA-256 `a24503d37e3ae7bc48bac1b680327bb6487a1ef9d3b7416a34736fe0deaea855`。
- `sizes.png` 从上至下为参考、成品、42、54、最近邻两倍，SHA-256 `8eeb9dae4e769369ca9a7cac6b20a43ae7f58e053bbcf790b81bc157f12bcfa1`。

在仓库根目录用 Node.js 模块模式执行下方合成脚本。与清单哈希不一致时重新审阅。

```js
import sharp from 'sharp'
import { readFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
const out = 'assets/source/ui-icons/reviews/2026-12-14-tech-lines/'
mkdirSync(out,{recursive:true})
const raw='assets/source/ui-icons/raw/tech-lines.'
const files = [raw+'png',raw+'json','scripts/export-tech-lines.mjs']
const refs = ['field','livestock','fish','mine','processing','refining']
const stamps = []
async function record(path){
  const row = {path,sha256:createHash('sha256').update(readFileSync(path)).digest('hex')}
  if (/png$|webp$/.test(path)){
    const {width,height,hasAlpha,format} = await sharp(path).metadata()
    Object.assign(row,{width,height,hasAlpha,format})
  }
  stamps.push(row)
}
for(const f of files) await record(f)
await sharp(files[0]).flatten({background:'#fff0ce'}).resize(960).png().toFile(out+'sheet.png')
const layers = []
for(const [i,{key}] of JSON.parse(readFileSync(files[1])).cells.entries()){
  const ref='public/ui-icons/menu-'+refs[i]+'.webp'
  const file='public/ui-icons/'+key+'.webp'
  await record(ref)
  await record(file)
  for(const [src,size,top] of [[ref,96,0],[file,96,100],[file,42,210],[file,54,262],[file,192,330]]){
    const input=await sharp(src).resize(size,size,size===192?{kernel:'nearest'}:{}).png().toBuffer()
    layers.push({input,left:i*200+100-size/2,top})
  }
}
await sharp({create:{width:1200,height:530,channels:3,background:'#fff0ce'}}).composite(layers).png().toFile(out+'sizes.png')
for(const file of ['sheet.png','sizes.png']) await record(out+file)
console.log(stamps)
```
