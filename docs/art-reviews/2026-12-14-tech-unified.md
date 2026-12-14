# 2026-12-14 经营改良 45 项统一图标旧版归档

**整版退回重绘。** 用户指出本版图标在圆底上的视觉重心不合要求。以下记录仅保留退回前的浅底静态审阅结果，未覆盖圆底构图。新版 45 张图沿用相同文件名，须按版本哈希区分。

用户确认统一设计范围为全部 45 项。按组内主体一致、相同效果共用角标且尺寸、位置和描边一致的要求复查。[初版](2026-12-14-tech-industries.md)曾在同一产业内交替使用设施、原料与包装，用户指出风格不统一。此次同一产业的七项均采用一张设施主体。

## 原稿

已打开下列原稿及浅底合成，按对应区域审阅。新绘图与复用图均为透明 PNG。棕色阶梯外轮廓与分块明暗延续[扩建图](2026-12-14-tech-lines.md)风格。无混入邻格的标记、裁断或可见底色。

| 文件名 | 采用范围 | 原稿判定 |
| --- | --- | --- |
| tech-unified-subjects.png | 研究书、市场摊位、行脚商货车、订单夹板 | 通过。四个主体各自完整，车轮与夹板边角清楚 |
| tech-unified-badges.png | 灯泡、宝石、药瓶、眼睛、刷新、上箭头、金币、星、加号 | 通过。九个符号独立，轮廓完整 |
| tech-lines.png | 麦田、畜舍、鱼塘、矿洞、水轮、拱炉 | 通过。仅用主体，鱼塘保留水花 |
| tech-speeds.png | 左格双箭头 | 通过。两箭头朝右，分隔清晰 |
| tech-industries-crop.png | 降价金币、工具、齿轮、时钟 | 通过。单独取四个符号，旧版麦田与包装未进入新图 |

[登记](../../assets/source/ui-icons/raw/tech-unified.json)含 image_gen 提示词、原稿来源、逐项裁切、主体及角标映射。复用原稿的生成记录见各自同名 JSON。[导出脚本](../../scripts/export-tech-unified.mjs)按 Alpha ≥ 160 四连通区域隔离。每组主体在 (1,1) 放置，同一组内使用同一份缩放结果。每种角标只裁切缩放一次，含描边长边 36 像素，在 (59,59) 起的 36×36 范围居中。WebP 质量 70、透明通道质量 100。

## 成品与跨组比较

[精确版本清单](2026-12-14-tech-unified.json)的 rows 按下表逐行列出各科技键。所有成品为 96×96 WebP，Alpha 范围 0–255。各行结论覆盖该行每一项的原尺寸、最近邻放大和 54、42、32、26 像素静态缩图。

| 组 | 主体 | 角标，从左至右 | 成品 |
| --- | --- | --- | --- |
| 通用 | 研究书 | 灯泡、宝石、时钟、药瓶 | 通过 |
| 农业 | 麦田 | 降价金币、工具、上箭头、齿轮、时钟、星、加号 | 通过 |
| 畜牧 | 畜舍 | 同农业七列 | 通过 |
| 水产 | 鱼塘 | 同农业七列 | 通过 |
| 矿业 | 矿洞 | 同农业七列 | 通过 |
| 料坊 | 水轮 | 双箭头、加号 | 通过 |
| 工房 | 拱炉 | 双箭头、加号 | 通过 |
| 市场 | 摊位 | 眼睛、刷新、上箭头、金币 | 通过 |
| 行脚商 | 货车 | 刷新、降价金币 | 通过 |
| 订单 | 夹板 | 加号、刷新、金币 | 通过 |

同组主体在各列的轮廓和落点一致。四产业逐列对齐，绿色上箭头与绿色加号可区分。料坊和工房双箭头的描边、尺寸和位置一致。降价金币与普通金币有无绿色下箭头的区别在 26 像素下仍可见，但箭头及钟针的细节减弱。市场、行脚商及订单的刷新符号统一。

市场主体按比例缩入 56×56，红白篷顶和柜台可辨。取每组首图角标区外像素的 Alpha 总和除以 255，市场约 2,421，工房约 2,320，十组中位数约 3,051。两组比中位数轻，浅底并排时可凭篷顶与炉火辨认。此项仅记录画面占比差异。

旧版历史路径为 `public/ui-icons/tech/<科技键>.webp`。清单逐项保留 historicalPath 和旧版 WebP 哈希。研究树、查找、前置与详情实际画布未验证。

## 证据图仅本地保存

目录为 `assets/source/ui-icons/reviews/2026-12-14-tech-unified/`。

| 文件 | 内容 | SHA-256 |
| --- | --- | --- |
| sheet.png | 新绘与复用原稿浅底合成 | 934498b9fce83181e41cc7f71e3f308b100ce8b1d629402b7f3579379bcb96dc |
| grid.png | 中文组名，十组各一行，96 像素 | 879abe8636747ae0c962d77131f6fbf15abcc6040a23a6c92aabe5b9b266de75 |
| sizes.png | 左前五组、右后五组，每组由上至下 54、42、32、26 像素 | 3fe2ab6e459df23b266d0ad7d6596ef7bdf23abe919d2049449fb092947e6046 |
| zoom.png | 最近邻两倍 | 9d96d45609aa6f3c5e46a122c42bc59254d08e3c9b0489fd3cc351a5a25078c4 |

归档后的 `scripts/export-tech-unified.mjs` 只将旧版 WebP 写入上述证据目录的 `draft/`。清单中的 WebP 路径 path 为复现目标，原始版本哈希保持不变。清单中的脚本项以 originalExportSha256 记录旧导出脚本，以 sha256 记录归档脚本。归档时未运行旧版导出或证据合成。

历史复现流程为在仓库根目录使用上述归档脚本从旧版原稿生成草稿，核对旧版 WebP 哈希后，以 Node.js 模块模式运行下方合成脚本。分组文字使用 Windows 微软雅黑粗体，环境差异可改变文字像素。哈希变化时重新审阅。

```js
import sharp from 'sharp'
import {readFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const out='assets/source/ui-icons/reviews/2026-12-14-tech-unified/'
mkdirSync(out,{recursive:true})
const labels=['通用','农业','畜牧','水产','矿业','料坊','工房','市场','行脚商','订单']
const rows=[
  ['recipeDiscount','appraisal','delegation','basicResearchRate'],
  ...['crop','livestock','fish','mining'].map(group=>['Buy','Upgrade','Yield','Processing','Cycle','Refining','Lines'].map(k=>group+k)),
  ['processorSpeed','processorLines'],['refinerySpeed','refineryLines'],
  ['marketForecast','marketManipulation','marketPromotion','premiumSales'],
  ['merchantRestock','merchantBargaining'],['orderExpansion','orderNegotiation','orderPremium']
]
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
const bg='#fff6e3'
async function output(name,width,height,layers){
  const path=out+name+'.png'
  await sharp({create:{width,height,channels:3,background:bg}}).composite(layers).png().toFile(path)
  await record(path)
}
const layers=[]
for(const [i,name] of ['unified-subjects','unified-badges','lines','speeds','industries-crop'].entries()){
  const src='assets/source/ui-icons/raw/tech-'+name+'.png'
  await record(src)
  const input=await sharp(src).flatten({background:bg}).resize(460).png().toBuffer()
  layers.push({input,left:i<2?i*460:(i-2)*460,top:i<2?0:480})
}
await output('sheet',1380,800,layers)
const grid=[],sizes=[],zoom=[]
for(const [r,keys] of rows.entries()){
  const {data,info}=await sharp({text:{text:'<span foreground="#613816">'+labels[r]+'</span>',font:'Microsoft YaHei Bold 21',fontfile:'C:/Windows/Fonts/msyhbd.ttc',rgba:true}}).png().toBuffer({resolveWithObject:true})
  grid.push({input:data,left:54-Math.floor(info.width/2),top:r*108+54-Math.floor(info.height/2)})
  for(const [c,key] of keys.entries()){
    const file=out+'draft/'+key+'.webp'
    await record(file)
    grid.push({input:readFileSync(file),left:110+c*110,top:r*108+6})
    for(const [size,dy] of [[54,0],[42,58],[32,104],[26,140]]){
      const input=await sharp(file).resize(size).png().toBuffer()
      sizes.push({input,left:(r>=5?490:0)+c*68+34-size/2,top:r%5*182+dy})
    }
    const input=await sharp(file).resize(192,192,{kernel:'nearest'}).png().toBuffer()
    zoom.push({input,left:c*196,top:r*196})
  }
}
await output('grid',880,1080,grid)
await output('sizes',770,910,sizes)
await output('zoom',1372,1960,zoom)
for(const name of ['unified','speeds','lines','industries-crop'])await record('assets/source/ui-icons/raw/tech-'+name+'.json')
await record('scripts/export-tech-unified.mjs')
console.log(files)
```
