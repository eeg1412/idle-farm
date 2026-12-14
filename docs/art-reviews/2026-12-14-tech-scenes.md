# 2026-12-14 经营改良独立场景与辅助标复审

[IC12-01](2026-12-14-tech-round.md) 整版退回。用户要求 45 项按各自功能独立重画，尺寸一致，圆底居中。后续要求在独立场景上结合辅助小标。画风以项目暖色棕边、阶梯外轮廓和分区明暗为依据。无用户认可的独立科技成品参考。

核对[科技名与扩建效果](../../src/locales/zh-CN/game.js)、[改良效果](../../src/locales/zh-CN/research.js)、[研究页](../../src/view/research-page.js)与[路径映射](../../src/view/canvas-ui.js)。[原稿登记](../../assets/source/ui-icons/raw/tech-scenes.json)按行从左到右对应各科技键。[版本清单](2026-12-14-tech-scenes.json)逐项列出原稿、登记、导出脚本、成品、证据图的路径与 SHA-256，rows 对应分组图从上往下、每行从左到右的科技键。

## 原稿和成品

**45 项采用原稿与成品静态审阅通过。** 实际游戏画布、查找、前置及详情中的交互体验未验证，用户认可待确认。每张 image_gen 场景原稿的提示词及顺序见 raw 下同名 JSON。逐张打开六幅透明原稿和浅底合成，逐项对照 WebP 原尺寸、最近邻放大及两档圆底。各图用独立场景表达操作或结果，未见复用组主体后叠加效果标记的构图。下表静态判定逐项覆盖各行列出的内容，按证据图顺序排列。

| 组 | 各项采用画面 | 原稿及成品判定 |
| --- | --- | --- |
| 通用 | 羽笔记菜谱、放大镜查账、夜空沙漏、三瓶蓝色试剂 | 通过。账本与菜谱细节可区分，试剂气泡保留 |
| 农业 | 交接麦纹钱币、铲土、满麦篮、磨粉、萌芽至成穗、袋装面包、双片麦田 | 通过。1 号初稿白底已由透明修订替代，提篮和磨盘柄间无白底 |
| 畜牧 | 挂价牌的牛舍、钉栅栏、母鸡与蛋、搅奶、破壳、乳品礼盒、双畜舍 | 通过。搅奶液滴和碎蛋壳保留，单舍与双舍易辨 |
| 水产 | 跃鱼池边付钱、铲修石塘、满网鱼、绞鱼肉、三阶段鱼、拉环鱼罐头、双鱼塘 | 通过。绞机动线、三条鱼和气泡均归本格 |
| 矿业 | 钥匙与金币购洞、敲钉加固、满载矿车、碎矿、挥镐、戒盒、双矿洞 | 通过。采掘火花和滚轮下碎矿完整，钥匙与加固木梁可区分 |
| 料坊 | 涌水的水轮、并排石磨 | 通过。水花和右侧磨台棕色外缘完整 |
| 工房 | 旺火砖炉、双炉 | 通过。拱口、炉火与双炉烟囱清楚 |
| 市场 | 水晶球行情线、按压天平、喇叭彩带、价签与成摞金币 | 通过。走势箭头位于球内，天平左侧动线未串格 |
| 行脚商 | 飞驰篷车、钱袋换货包 | 通过。车后速度线完整，蓝袖棕边抵原稿右沿，手与包裹轮廓完整 |
| 订单 | 多份封卷、契约前握手、红绳卷与金币 | 通过。按数量、协商动作及报酬区分 |

[导出脚本](../../scripts/export-tech-scenes.mjs)按透明间隙分格，去除 Alpha 低于 96 的像素，每项等比缩放并居中，WebP 质量 70、透明通道质量 100。成品为 `public/ui-icons/tech/<科技键>.webp`，均为 96×96，Alpha 范围 0–255。清单 px96、px42、px54 按 Alpha ≥ 128 记录左上宽高 bounds、包围框中心相对圆心偏移 centerOffset、可见像素中心距包围框中心的最大距离 boxRadius 和距圆心最大距离 radius。

96 像素独立场景的 badge.scene.boxRadius 为 44.6542–45.3679，符合本次 45±0.8 像素目标。每轴中心偏差至多 0.5 像素。加标后组合轮廓水平中心偏差至多 0.5 像素，下沿随标记向下延伸，组合包围框中心在两档圆底最多偏低 3 像素。42 与 54 像素两档最远可见点分别距圆心 19.9123 和 26.2011 像素，均在圆内。26、32 像素下鱼塘金币、麦纹和锤钉细节减弱。科技名提供具体效果含义，图像本身未表示倍率或次数。

## IC15 辅助标复查

核对 [tech-round.json](../../assets/source/ui-icons/raw/tech-round.json) 的 badges 坐标和两张透明原稿。effects 首行第一、三格提供降价与增幅标，symbols 首行第一、二格和次行第三格提供扩建、提速和刷新标。采用格轮廓完整，浅底下无雾边。各标去除 Alpha 低于 160 的像素，长边 28 像素。逐项对照独立版与组合版，判定如下。

| 辅助标 | 适用项 | 静态判定 |
| --- | --- | --- |
| 金币绿下箭头 9 项 | 四行业购置与改造、采购议价 | 通过。降价标压住铲土下缘，铲头、牛脸、投币、洞口钥匙和钱袋交换动作仍可辨 |
| 绿上箭头 9 项 | 四行业增产、经营评估、普通研发点倍率、市场推广、溢价销售、订单溢价 | 通过。箭头未挡住收获物、放大镜、试剂瓶口、喇叭、价签或卷轴 |
| 金双箭头 14 项 | 四行业加工、周期、制作专精，料坊与工房提速 | 通过。粉袋、奶桶和礼盒下部局部覆盖，食材、工具及炉火仍可辨 |
| 绿加号 7 项 | 六项扩建与商路拓展 | 通过。双设施轮廓、两侧入口和成叠卷轴保留 |
| 蓝刷新 3 项 | 市场操纵、商路调度、客户协商 | 通过。刷新标压住部分天平底座、车轮和契约下缘，按秤、载货、握手动作可见 |
| 无标 3 项 | 配方笔记、代管时长、市场预测 | 通过。与独立版 SHA-256 相同 |

按独立版透明通道和小标蒙版复算位置，清单 badge.bounds 为辅助标边界，overlap 为两层 Alpha 均达到 128 的重合像素数，covered 为重合占场景可见面积的百分比。42 项均水平居中，重合 55–411 像素，覆盖 2.30%–13.96%。最近邻放大复看两档，未见标记悬空、明显横偏或超出圆底。

first/grid.png 第四行第五项的鱼群双箭头初版仅重合 27 像素，第三行第七项双舍加号初版使整体包围框下偏 8.5 像素。导出负责人分别将底行从 88、91 调到 85、84，其余标底行 91。复查两项的重合增至 55、294 像素，三条鱼与两扇舍门仍可辨。

## 退回单 IC13-01

原稿 2、3、4 首格的 livestockBuy、fishBuy、miningBuy 均以双手转交行业纹样钱币表现议价。见 draft/titled.png 第 3 至 5 行第一列，与第 2 行土地议价的主体动作近似。三项退回原画及导出负责人，保留其余 42 项及尺寸规范。复查第 6 张替代原稿与三枚成品通过，牛舍价牌、鱼塘投币、矿洞钥匙三个交易场景已区分。原稿 2、3、4 首格在登记中为 null。

## 证据图仅本地保存

目录 `assets/source/ui-icons/reviews/2026-12-14-tech-scenes/`，各文件尺寸与 SHA-256 见[版本清单](2026-12-14-tech-scenes.json)。source-1.png 至 source-6.png 为原稿原尺寸浅底合成。raw.png 为 96 像素成品，zoom.png 为两倍最近邻放大，small.png 每项左 26 右 32。按[研究树](../../src/view/research-tree.js)合成普通态 grid.png、已完成亮态 bright.png，每项左 42 右 54。42 像素图与直径 42 的圆同心，54 像素图比直径 58 的圆心高 1 像素。uniform.png 和逐项标注科技名的 titled.png 全部采用后一档。

effects.png、symbols.png 是小标原稿浅底合成。independent/titled.png 保留加标前的中文图。pair.png 每项左为独立版，右为最终版。复现历史证据时，从仓库根目录执行[导出脚本](../../scripts/export-tech-scenes.mjs)的本地副本，只编辑副本。以下目录均相对于上述证据目录，设置 output 时填写含证据目录的仓库相对路径。已存在的历史文件可跳过生成。

- independent/ 保存无标版本。将副本 output 指向 independent/，将 `if (badge) {` 改为 `if (false) {` 后运行。
- first/grid.png 保留位置调整前的双档图。将未修改的副本 output 指向 first/，将 placement 调用的第三个参数改为 91 后运行。另复制下方合成脚本，删去读取 first/grid.png 的语句，将读取 public 图标的目录改为 first/，仅保留 grid 的 render 输出并将输出名改为 first/grid，删去写入版本清单的语句。其余草稿就绪后运行此副本。
- draft/ 保存三枚议价草稿。取无标副本，将 output 改为 `assets/source/ui-icons/reviews/2026-12-14-tech-scenes/draft`，将最后一行循环内的 `if (key) await exportIcon(icons[i], key)` 改为 `if (key === null) await exportIcon(icons[i], sheets['tech-scenes-6.png'][Number(name.split('-')[2][0])-2])`。从仓库根目录运行该副本，按 2、3、4 号原稿依次恢复三枚旧版议价。已存在这三枚本地草稿时跳过此步。

在仓库根目录使用 Node.js 模块模式运行下方合成脚本，读取现有成品并重建证据图和清单。标题使用 Windows 微软雅黑粗体。字体或图像库版本差异可能改变输出，哈希变化时按新版本复查。

```js
import sharp from 'sharp'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const name = '2026-12-14-tech-scenes'
const out = 'assets/source/ui-icons/reviews/' + name + '/'
const source = 'assets/source/ui-icons/raw/tech-scenes'
const doc = 'docs/art-reviews/' + name
mkdirSync(out, { recursive: true })
const { labels, rows } = JSON.parse(readFileSync('docs/art-reviews/2026-12-14-tech-round.json'))
const titles = readFileSync('src/locales/zh-CN/game.js','utf8').split('  tech: {')[1].split('  },')[0]
const files = []
async function record(path) {
  const file = { path, sha256: createHash('sha256').update(readFileSync(path)).digest('hex') }
  if (/\.(png|webp)$/.test(path)) {
    const { width, height, format, hasAlpha } = await sharp(path).metadata()
    Object.assign(file, { width, height, format, hasAlpha })
  }
  files.push(file)
  return file
}
const background = '#fff9ee'
async function render(id, width, height, layers) {
  const path = out + id + '.png'
  await sharp({create:{width,height,channels:3,background}}).composite(layers).png().toFile(path)
  await record(path)
}
function measure(data, n, offset=0) {
  let l=n, t=n, r=-1, b=-1, radius=0
  for (let i=0;i<data.length;i++) {
    if (data[i]<128) continue
    const x=i%n, y=Math.floor(i/n)
    l=Math.min(l,x)
    t=Math.min(t,y)
    r=Math.max(r,x)
    b=Math.max(b,y)
    radius=Math.max(radius,Math.hypot(x+.5-n/2,y+.5-n/2-offset))
  }
  let boxRadius=0
  for(let i=0;i<data.length;i++) if(data[i]>=128) {
    boxRadius=Math.max(boxRadius,Math.hypot(i%n-(l+r)/2,Math.floor(i/n)-(t+b)/2))
  }
  return {boxRadius:+boxRadius.toFixed(4),bounds:[l,t,r-l+1,b-t+1],centerOffset:[(l+r+1-n)/2,(t+b+1-n)/2-offset],radius:+radius.toFixed(4)}
}
async function label(layers,text,x,y,size=18) {
  const {data,info} = await sharp({text:{
    text:'<span foreground="#613816">'+text+'</span>',
    font:'Microsoft YaHei Bold '+size,fontfile:'C:/Windows/Fonts/msyhbd.ttc',rgba:true
  }}).png().toBuffer({resolveWithObject:true})
  layers.push({input:data,left:x-Math.floor(info.width/2),top:y-Math.floor(info.height/2)})
}
function disk(layers,input,n,x,y,bright=false) {
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">'+
    (bright?'<rect width="64" height="64" rx="8" fill="#e4efda"/>':'')+
    '<circle cx="32" cy="32" r="'+(n===54?29:21)+'" fill="'+(bright?'#fff9ee':'#f8edd9')+'"/></svg>'
  layers.push({input:Buffer.from(svg),left:x-32,top:y-32})
  layers.push({input,left:x-n/2,top:y-n/2-(n===54?1:0)})
}

await record(out+'first/grid.png')
await record(source+'.json')
await record('scripts/export-tech-scenes.mjs')
for (let i=1;i<=6;i++) {
  await record(source+'-'+i+'.json')
  const file=await record(source+'-'+i+'.png')
  await render('source-'+i,file.width,file.height,[{input:file.path,left:0,top:0}])
}
const badgeSource='assets/source/ui-icons/raw/tech-round'
await record(badgeSource+'.json')
for (const group of ['effects','symbols']) {
  const file=await record(badgeSource+'-'+group+'.png')
  await render(group,file.width,file.height,[{input:file.path,left:0,top:0}])
}
const {badges}=JSON.parse(readFileSync(badgeSource+'.json'))
const {badgeGroups,badgeBottom}=JSON.parse(readFileSync(source+'.json'))
const marks={}
for(const [type,keys] of Object.entries(badgeGroups)) {
  if(type==='none') continue
  const [sheet,left,top,width,height]=badges[type]
  const a=await sharp(badgeSource+'-'+sheet+'.png').extract({left,top,width,height})
    .extractChannel('alpha').raw().toBuffer()
  for(let i=0;i<a.length;i++) if(a[i]<160) a[i]=0
  const {data,info}=await sharp(a,{raw:{width,height,channels:1}})
    .resize(28,28,{fit:'inside'}).greyscale().raw().toBuffer({resolveWithObject:true})
  const [x,y,w,h]=measure(data,info.width).bounds
  const points=[]
  for(let i=0;i<data.length;i++) if(data[i]>=128) points.push([i%info.width-x,Math.floor(i/info.width)-y])
  for(const key of keys) marks[key]={type,w,h,points}
}
async function placement(key,path) {
  const a=await sharp(path).extractChannel('alpha').raw().toBuffer()
  const scene=measure(a,96)
  if(!marks[key]) return {scene,type:'none'}
  const {type,w,h,points}=marks[key]
  const l=Math.floor((96-w)/2)
  const area=a.reduce((s,v)=>s+Number(v>=128),0)
  for (let t=(badgeBottom[key]??91)+1-h;t>=48;t--) {
    const overlap=points.filter(([x,y])=>a[(t+y)*96+l+x]>=128).length
    if(overlap>=24) return {scene,type,bounds:[l,t,w,h],overlap,covered:+(100*overlap/area).toFixed(2)}
  }
}
const baseTitles=[], pair=[]
const oldTitles=[], oldKeys=['livestockBuy','fishBuy','miningBuy']
const uniform=[], titled=[], grid=[], bright=[], small=[], raw=[], zoom=[]
for (const [r,keys] of rows.entries()) {
  for (const dst of [uniform,grid,bright]) await label(dst,labels[r],44,r*78+39)
  await label(titled,labels[r],44,r*102+44)
  for (const dst of [oldTitles,baseTitles]) dst.push(titled.at(-1))
  for (const [c,key] of keys.entries()) {
    const file=await record('public/ui-icons/tech/'+key+'.webp')
    file.key=key
    file.title=titles.match(new RegExp('\\b'+key+": '([^']+)'"))[1]
    await label(titled,file.title,150+c*122,r*102+82,15)
    for (const dst of [oldTitles,baseTitles]) dst.push(titled.at(-1))
    const base=await record(out+'independent/'+key+'.webp')
    file.badge=await placement(key,base.path)
    const before=await sharp(base.path).resize(54,54,{kernel:'nearest'}).png().toBuffer()
    disk(baseTitles,before,54,150+c*122,r*102+39)
    disk(pair,before,54,c*144+36,r*78+39)
    let old=base
    if (oldKeys.includes(key)) old=await record(out+'draft/'+key+'.webp')
    const img=await sharp(old.path).resize(54,54,{kernel:'nearest'}).png().toBuffer()
    disk(oldTitles,img,54,150+c*122,r*102+39)
    for (const n of [42,54,26,32,96,192]) {
      const input=await sharp(file.path).resize(n,n,{kernel:'nearest'}).png().toBuffer()
      if (n===96||n===42||n===54) {
        const a=await sharp(input).extractChannel('alpha').raw().toBuffer()
        file['px'+n]=measure(a,n,n===54?1:0)
        if (n===96) file.alpha=[Math.min(...a),Math.max(...a)]
      }
      if (n>=96) {
        const dst=n===96?raw:zoom
        dst.push({input,left:c*(n+4),top:r*(n+4)})
      } else if (n<42) {
        small.push({input,left:c*94+(n===26?4:47),top:r*42+21-n/2})
      } else {
        const x=115+c*138+(n===42?0:60), y=r*78+39
        disk(grid,input,n,x,y)
        disk(bright,input,n,x,y,true)
        if (n===54) {
          disk(pair,input,n,c*144+104,y)
          disk(uniform,input,n,126+c*84,y)
          disk(titled,input,n,150+c*122,r*102+39)
        }
      }
    }
  }
}
await render('draft/titled',948,1020,oldTitles)
await render('independent/titled',948,1020,baseTitles)
await render('pair',1008,780,pair)
await render('uniform',680,780,uniform)
await render('titled',948,1020,titled)
await render('grid',1040,780,grid)
await render('bright',1040,780,bright)
await render('small',658,420,small)
await render('raw',700,1000,raw)
await render('zoom',1372,1960,zoom)
writeFileSync(doc+'.json', JSON.stringify({note:'证据图仅本地保存',generator:doc+'.md',labels,rows,files},null,2)+'\n')
```
