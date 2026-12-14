# 2026-12-14 农业、畜牧、水产经营改良图标初版归档

**已被替代。** 用户指出初版图标风格不统一，经营改良全部 45 项改用统一设计。这 18 张初版 WebP 已移出发布目录。下表仅保留当时的内部静态辨识度记录，初版整体未获用户认可。

按本次六种经营效果审阅。对照[现有扩建系列](2026-12-14-tech-lines.md)中 tech-crop-lines、tech-livestock-lines、tech-fish-lines 三张图，比较棕色阶梯轮廓、分区明暗、产业主体及效果标记的区分度。

## 原稿与导出成品

各组取科技键前缀 crop、livestock、fish 接下表后缀。每格分别记录对应科技的主体。原稿及成品结论各适用于该行三项。成品含 96 像素原尺寸与 54、42、32、26 像素静态缩图。

| 后缀 | 农业 | 畜牧 | 水产 | 原稿 | 成品 |
| --- | --- | --- | --- | --- | --- |
| Buy | 麦田 | 草窝母鸡 | 石池跃鱼 | 通过，金币前有绿色下箭头 | 通过，与扩建绿加号可区分 |
| Upgrade | 麦田 | 草窝母鸡 | 石池跃鱼 | 通过，锤与扳手交叉 | 通过，工具未遮主体 |
| Yield | 三捆系红带的麦束 | 草窝内六枚蛋 | 三尾分开的蓝鱼 | 通过，多份收获明确 | 通过，成组轮廓完整 |
| Processing | 单穗麦 | 鸡蛋与红羽 | 单尾蓝鱼 | 通过，银灰齿轮中空 | 通过，齿轮区别于时钟 |
| Cycle | 单穗麦 | 鸡蛋与红羽 | 单尾蓝鱼 | 通过，红框白面钟有双针 | 通过，红圈及指针可见 |
| Refining | 卷口麦标面粉袋 | 透明盖扣合蛋盒 | 拉环鱼罐头 | 通过，包装带金星 | 通过，星形和包装可分辨 |

已分别打开三张 1536×1024 透明 PNG 原稿，按每张三列两行核对。浅底合成未见原始查看器的暗色光晕。农业 Refining 的星角贴住纸袋下缘，与提示词期望的留缝有差异，未遮住麦穗、袋口及星形主体。18 张成品放大后未见邻格混入、边缘截断或底色残留。26 像素的下箭头、工具与钟针细节较弱，仍可凭外形和配色区分。

三组 image_gen 提示词与逐格坐标见 `assets/source/ui-icons/raw/tech-industries-{crop,livestock,fish}.json`。[导出脚本](../../scripts/export-tech-industries.mjs)清除 Alpha 低于 160 的像素，等比缩放至 92 像素框内，四边各补 2 像素，WebP 质量 70、透明通道质量 100。18 张成品均为 96×96 WebP，Alpha 范围 0–255。

## 使用范围

初版以 `tech-<产业>-<效果>` 为图标键。研究树 54、42 像素、查找 32 像素及前置 26 像素均以静态合成审阅。实际画布及详情未验证。新版资源及映射另行审阅。

## 证据图仅本地保存

目录为 `assets/source/ui-icons/reviews/2026-12-14-tech-industries/`。[版本清单](2026-12-14-tech-industries.json)逐项记录原稿、登记、导出脚本、参考、成品和证据图。

| 文件 | 内容 | SHA-256 |
| --- | --- | --- |
| sheet.png | 农业、畜牧、水产原稿浅底合成 | f2d39bebf699459005552ecc5da1d5073e694581abc930fe236305688ef4c0e7 |
| grid.png | 三行六列 96 像素成品，列序与上表后缀一致 | f9e7a47afe7edd091f6ab0971e507f5a35e9f7f86c10d338f2a57a19b200c311 |
| sizes.png | 每组从上到下为 54、42、32、26 像素，末列扩建参考 | 14802077393ab8d567cab926513d8cea7644099711f15ee353a798d69e36063c |
| zoom.png | 最近邻两倍，末列扩建参考 | 5d20f252d0b279605412b219e89f41fd06ba3b9504686e807ccaabdd276da861 |

18 张初版 WebP 仅在上述目录的 `draft/` 子目录保存。新环境缺少整套草稿时，在仓库根目录运行 `node scripts/export-tech-industries.mjs` 从原稿重建。同名文件已存在时脚本停止。清单分别记录归档脚本和原始导出脚本的哈希。归档脚本未运行验证。使用 Node.js 模块模式运行下方合成脚本可生成对照图，哈希变化时重新审阅。

```js
import sharp from 'sharp'
import {readFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const out='assets/source/ui-icons/reviews/2026-12-14-tech-industries/'
mkdirSync(out,{recursive:true})
const groups=['crop','livestock','fish']
const effects=['buy','upgrade','yield','processing','cycle','refining']
const files=[]
async function record(path){
  const row={path,sha256:createHash('sha256').update(readFileSync(path)).digest('hex')}
  if (/png$|webp$/.test(path)){
    const {width,height,format,hasAlpha}=await sharp(path).metadata()
    Object.assign(row,{width,height,format,hasAlpha})
    if(format==='webp'){
      const a=await sharp(path).extractChannel('alpha').raw().toBuffer()
      row.alpha=[Math.min(...a),Math.max(...a)]
    }
  }
  files.push(row)
}
const bg='#fff0ce'
const layers={sheet:[],grid:[],sizes:[],zoom:[]}
for(const [r,group] of groups.entries()){
  const source='assets/source/ui-icons/raw/tech-industries-'+group+'.png'
  await record(source)
  layers.sheet.push({input:await sharp(source).flatten({background:bg}).resize(600).png().toBuffer(),left:r*600,top:0})
  for(const [c,effect] of [...effects,'lines'].entries()){
    const file=(effect==='lines'?'public/ui-icons/':out+'draft/')+'tech-'+group+'-'+effect+'.webp'
    await record(file)
    if(c<6)layers.grid.push({input:readFileSync(file),left:c*120+12,top:r*120+12})
    for(const [size,top] of [[54,2],[42,65],[32,118],[26,160]]){
      const input=await sharp(file).resize(size).png().toBuffer()
      layers.sizes.push({input,left:c*88+44-size/2,top:r*206+top})
    }
    const input=await sharp(file).resize(192,192,{kernel:'nearest'}).png().toBuffer()
    layers.zoom.push({input,left:c*200+4,top:r*200+4})
  }
}
for(const [name,width,height] of [['sheet',1800,400],['grid',720,360],['sizes',616,618],['zoom',1400,600]]){
  const path=out+name+'.png'
  await sharp({create:{width,height,channels:3,background:bg}}).composite(layers[name]).png().toFile(path)
  await record(path)
}
for(const group of groups) await record('assets/source/ui-icons/raw/tech-industries-'+group+'.json')
await record('scripts/export-tech-industries.mjs')
console.log(files)
```
