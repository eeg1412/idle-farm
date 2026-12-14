# 2026-12-14 料坊与工房提速图标审阅

依据[拆分式样 §5](../tasks/2026-12-14-processor-refinery-tech.md#5-两张提速图标)，对照用户确认保留的两张扩建图。两张扩建图的 SHA-256 与[扩建审图清单](2026-12-14-tech-lines.json)一致。

| 新科技与对应参考 | 原稿 | 96×96 WebP | 42、54 静态并排 |
| --- | --- | --- | --- |
| processorSpeed 与 processorLines | 通过。新木槽、金色轮轴与木支架区别于扩建的石基水轮。 | 通过。轮辐间透明，木轮轮叶与蓝水轮廓完整。 | 通过。蓝水、轮叶与箭头可辨，箭头避开支架。 |
| refinerySpeed 与 refineryLines | 通过。新穹顶砖炉有高烟囱与炉内燃料，砖拱重绘。 | 通过。深色炉膛与橙黄火焰分明，砖拱完整。 | 通过。烟囱与火焰可辨，箭头位于炉脚外。 |

已看 [image_gen 原稿](../../assets/source/ui-icons/raw/tech-speeds.png)与浅底合成。1774×887 透明 PNG，左水轮右拱炉。阶梯轮廓、棕色描边与分区高光延续扩建像素风格。全幅未见相邻格粘连、残底或主体裁断。[登记](../../assets/source/ui-icons/raw/tech-speeds.json)保留生成与去底提示词、主体及同格双箭头裁切位置。[脚本](../../scripts/export-tech-speeds.mjs)按 Alpha ≥ 160 四连通区域分离，sharp 导出质量 70、透明通道质量 100。

两张成品的 Alpha 范围均为 0–255。双箭头含深棕描边占 x=64–91、y=67–88，位于 (64,64) 起的 28×28 标记区内。最近邻放大可见两枚独立右向箭头。两档缩图中金黄色双箭头与草绿色加号的形状和颜色均可区分，无退回项。

[研究页](../../src/view/research-page.js)的 techArt 分别映射 tech-processor-speed、tech-processor-lines、tech-refinery-speed、tech-refinery-lines，节点与详情读取 techIcon。[画布资源](../../src/view/canvas-ui.js)的 uiIconKeys 注册四键，runtimeAssetPaths 遍历该集合并按 ui-icons 目录取图。以上为源码核读。两组研究树、查找列表与节点详情的实际界面均未验证，待取得画布证据后复查。提速图为内部审阅，用户认可情况待确认。

## 证据图仅本地保存

[版本清单](2026-12-14-tech-speeds.json)记录原稿、登记、脚本、成品、参考和证据图。目录为 `assets/source/ui-icons/reviews/2026-12-14-tech-speeds/`。

- `sheet.png` 为浅底原稿，SHA-256 `6a0174030ae7afce5db10df3e9b49202e57d9991de681a267c1b0a82c492bdec`。
- `sizes.png` 从左至右为料坊提速、料坊扩建、工房提速、工房扩建，从上至下为 96、42、54 和 192 像素，SHA-256 `99e8b311d07392724f125c6274afe03e48284378387b2d8f93de9dfd4bc8abe6`。

在仓库根目录用 Node.js 模块模式执行下方合成脚本。哈希变化时重新审阅。

```js
import sharp from 'sharp'
import { readFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
const out = 'assets/source/ui-icons/reviews/2026-12-14-tech-speeds/'
mkdirSync(out,{recursive:true})
const raw='assets/source/ui-icons/raw/tech-speeds.'
const files = [raw+'png',raw+'json','scripts/export-tech-speeds.mjs']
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
let i=0
for(const {key} of JSON.parse(readFileSync(files[1])).cells){
  for(const id of [key,key.replace('-speed','-lines')]){
    const src='public/ui-icons/'+id+'.webp'
    await record(src)
    for(const [size,top] of [[96,0],[42,110],[54,162],[192,230]]){
      const input=await sharp(src).resize(size,size,size===192?{kernel:'nearest'}:{}).png().toBuffer()
      layers.push({input,left:i*200+100-size/2,top})
    }
    i++
  }
}
await sharp({create:{width:800,height:430,channels:3,background:'#fff0ce'}}).composite(layers).png().toFile(out+'sizes.png')
for(const file of ['sheet.png','sizes.png']) await record(out+file)
console.log(stamps)
```
