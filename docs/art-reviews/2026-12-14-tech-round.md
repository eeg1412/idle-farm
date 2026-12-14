# 2026-12-14 经营改良 45 项圆底图标复审

## 退回单 IC12-01

**整版 45 项不合格退回。** 用户否定同组共用主体、仅换效果符号的设计。见下方 uniform.png 第 2 至 5 行，每行七项复用同一幅主体，具体对应见清单的 group 与 badge。其余六组也使用该拼合方案，研究树等入口无法靠主体分辨同组科技。由原画及导出负责人按每项功能独立重画，保持统一画风、尺寸和圆底居中。新原稿、提示词、成品及两档圆底对照另见[独立场景复审](2026-12-14-tech-scenes.md)。

以下保留用户退回前的静态审阅记录，原判定仅适用于当时的构图规格。历史清单 files 中的 public 路径与导出脚本哈希对应原版。复现时先在根目录执行 `node scripts/export-tech-round.mjs`，仅写入 `assets/source/ui-icons/reviews/2026-12-14-tech-round/draft/`，再运行文末合成脚本。归档导出脚本 SHA-256 为 `48c646004faf436772e9fd3f8bb7f66778c6bf24e6741ddb60d0b39d7ce87aeb`。归档后未运行旧版。

[上一版](2026-12-14-tech-unified.md)因圆底上的视觉重心退回。本次按十组重绘主体与效果符号，复审主体居中、符号下中嵌合、统一尺寸及圆底边界。结论覆盖静态图片。研究树、查找、前置及详情的游戏画布未验证。

## 原稿

已分别打开五张透明 PNG 和浅底合成。[登记](../../assets/source/ui-icons/raw/tech-round.json)保存 image_gen 提示词及裁切坐标。以下结论只涉及实际采用区域。深棕阶梯轮廓与离散明暗一致，浅底无明显残色，分格裁切后主体和水花完整。

| 原稿，位于 assets/source/ui-icons/raw/ | 采用内容 | 原稿判定 |
| --- | --- | --- |
| tech-round-primary.png | 麦田、奶牛畜舍、鱼塘、矿洞、水轮 | 通过，左上摊开书弃用 |
| tech-round-secondary.png | 拱炉、市场、货车、订单板 | 通过，炉口和车轮轮廓完整 |
| tech-round-effects.png | 降价币、工具、上箭头、齿轮、时钟、星 | 通过，齿轮孔与工具开口可辨 |
| tech-round-symbols.png | 加号、双箭头、灯泡、宝石、药瓶、刷新、金币 | 通过，第二行第二格扁眼弃用 |
| tech-round-book.png | 蓝色立书、圆眼 | 通过，替代上述两格，羽毛与眼眶完整 |

## 成品

[版本清单](2026-12-14-tech-round.json)的 rows 按下表列出每一科技键。各行结论覆盖对应行全部成品。图标路径为 `public/ui-icons/tech/<科技键>.webp`。[导出脚本](../../scripts/export-tech-round.mjs)先清除原稿 Alpha 低于 160 的像素，缩放并按可见边界对齐，WebP 质量 70、透明通道质量 100。

| 组 | 下中符号顺序 | 静态审阅 |
| --- | --- | --- |
| 通用 | 灯泡、宝石、时钟、药瓶 | 通过。书身偏窄，羽毛和嫩芽可见 |
| 农业 | 降价币、工具、上箭头、齿轮、时钟、星、加号 | 通过。麦穗上缘完整 |
| 畜牧 | 同农业 | 通过。奶牛头部在符号上方 |
| 水产 | 同农业 | 通过。跃鱼与水花清楚 |
| 矿业 | 同农业 | 通过。洞口、木架清楚，符号压住轨道末端 |
| 料坊 | 双箭头、加号 | 通过。两侧水流与轮轴清楚 |
| 工房 | 双箭头、加号 | 通过。加号遮住部分炉火下缘，仍可辨认火焰与炉拱 |
| 市场 | 圆眼、刷新、上箭头、金币 | 通过。红白条篷完整，圆眼落在柜台中央 |
| 行脚商 | 刷新、降价币 | 通过。顶篷及左右车轮可辨 |
| 订单 | 加号、刷新、金币 | 通过。夹板上沿和勾选标记清楚 |

45 张 96×96 成品逐张读取 Alpha ≥ 128 的像素，包围框顶行 6、底行 89，总高 84。以像素中心至画布中心的距离计，各图最远可见半径为 41.7433–44.3001，均低于 47。清单 bounds 为左、上、宽、高，radius 为最远半径。

为分开测量被覆盖的主体和前景，根据原稿登记独立合成 Alpha 蒙版。清单 subjectBounds 和 badgeBounds 分别为两层可见边界，overlap 为两层均达到阈值的像素数。主体高 70，符号长边 36，底行统一为 89。两层各自水平中心与画布中心偏差至多 0.5 像素。每项有 349–649 像素重合。逐张对照成品及最近邻放大，符号均嵌入主体下部中央，同组主体及跨组同效果符号的落点和轮廓一致。

按[研究树源码](../../src/view/research-tree.js)静态合成。42 像素图与直径 42 的圆同心，54 像素图比直径 58 的圆心高 1 像素。普通卡底 #fff9ee、圆底 #f8edd9，亮态取已完成卡底 #e4efda、圆底 #fff9ee。两档均未见越界或符号脱离。26、32 像素时工具、钟针细节减弱，整体效果可区分。无静态退回项。

## 证据图仅本地保存

目录为 `assets/source/ui-icons/reviews/2026-12-14-tech-round/`。下列图像仅为合成对照，未运行游戏。

| 文件 | 内容 | SHA-256 |
| --- | --- | --- |
| sheet.png | 五张原稿浅底合成 | 4f859404bc27cfb0d8a1523be44d3c278f78f1e3a6d09f81a4001870d0861e1f |
| uniform.png | 十组统一 54 像素图、58 像素圆 | 816280a989723a8475e0c7de18446396543d223fbc1064497da0c711b49128b1 |
| grid.png | 普通态，每项左 42 右 54 | a198dbd8b7ce79c6952d305a8adc2d58be671dcc9268ebeb083905b26cf9dfb2 |
| bright.png | 已完成亮态，每项左 42 右 54 | e1a01089fc10d2a558d60a4d166050eaa964239cc9808a8dcf026ab9cd639b8e |
| small.png | 每项左 26 右 32 | 27599f946cd7ff1ca839f0a08151377dcd29bcbb98fdbb85b37eb0c2b2aff817 |
| raw.png | 96 像素成品 | 2180fcb46cc68ad0a4d3373f0527b8ad0d16e2f49dbace28c9d9d20feb8062ca |
| zoom.png | 最近邻两倍 | f8ceddb577777d5a9774aae1d4028643f8f380eab79b31ed7b22c40a5a98a0f1 |

在仓库根目录以 Node.js 模块模式运行下方合成脚本。分组文字使用 Windows 微软雅黑粗体，环境差异可改变文字像素。哈希改变时重新审阅。

```js
import sharp from 'sharp'
import {readFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const out='assets/source/ui-icons/reviews/2026-12-14-tech-round/'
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
      Object.assign(row,metrics(a))
    }
  }
  files.push(row)
  return row
}
const bg='#fff9ee'
async function output(name,width,height,layers){
  const path=out+name+'.png'
  await sharp({create:{width,height,channels:3,background:bg}}).composite(layers).png().toFile(path)
  await record(path)
}
const sheets=[]
for(const [i,name] of ['primary','secondary','effects','symbols','book'].entries()){
  const src='assets/source/ui-icons/raw/tech-round-'+name+'.png'
  await record(src)
  const input=await sharp(src).flatten({background:bg}).resize(540).png().toBuffer()
  sheets.push({input,left:[0,540,0,540,540][i],top:[0,0,360,540,810][i]})
}
await output('sheet',1080,1080,sheets)
function metrics(a, width=96){
  const pos=[]
  for(let i=0;i<a.length;i++)if(a[i]>=128)pos.push([i%width,Math.floor(i/width)])
  const x=pos.map(p=>p[0]),y=pos.map(p=>p[1])
  const l=Math.min(...x),t=Math.min(...y),w=Math.max(...x)-l+1,h=Math.max(...y)-t+1
  const radius=Math.max(...pos.map(([x,y])=>Math.hypot(x-47.5,y-47.5)))
  return {bounds:[l,t,w,h],radius:+radius.toFixed(4)}
}
const uniform=[],grid=[],bright=[],raw=[],sizes=[],zoom=[]
function disk(dst,cx,cy,d,bright=false){
  const fill=bright?'#fff9ee':'#f8edd9'
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">'+
    (bright?'<rect width="64" height="64" rx="8" fill="#e4efda"/>':'')+
    '<circle cx="32" cy="32" r="'+d/2+'" fill="'+fill+'"/></svg>'
  dst.push({input:Buffer.from(svg),left:cx-32,top:cy-32})
}
const tech=JSON.parse(readFileSync('assets/source/ui-icons/raw/tech-round.json'))
const layers={}
for(const [type,registry] of Object.entries({subjects:tech.subjects,badges:tech.badges}))
for(const [key,[name,left,top,width,height]] of Object.entries(registry)){
  const alpha=await sharp('assets/source/ui-icons/raw/tech-round-'+name+'.png')
    .extract({left,top,width,height}).extractChannel('alpha').raw().toBuffer()
  for(let i=0;i<alpha.length;i++)if(alpha[i]<160)alpha[i]=0
  const badge=type==='badges'
  const {data,info}=await sharp(alpha,{raw:{width,height,channels:1}})
    .resize(badge?{width:36,height:36,fit:'inside'}:{height:70}).greyscale().raw().toBuffer({resolveWithObject:true})
  const [x,y,w,h]=metrics(data,info.width).bounds
  const a=await sharp(data,{raw:{width:info.width,height:info.height,channels:1}}).extract({left:x,top:y,width:w,height:h})
    .resize(info.width,info.height,{kernel:'nearest',fit:'fill'}).greyscale().raw().toBuffer()
  const mask=new Uint8Array(9216)
  const dx=Math.round((96-info.width)/2),dy=badge?90-info.height:6
  for(let i=0;i<a.length;i++)mask[(Math.floor(i/info.width)+dy)*96+i%info.width+dx]=a[i]
  layers[key]=mask
}
for(const [r,keys] of rows.entries()){
  const {data,info}=await sharp({text:{text:'<span foreground="#613816">'+labels[r]+'</span>',font:'Microsoft YaHei Bold 18',fontfile:'C:/Windows/Fonts/msyhbd.ttc',rgba:true}}).png().toBuffer({resolveWithObject:true})
  for(const dst of [grid,bright,uniform])dst.push({input:data,left:44-Math.floor(info.width/2),top:r*78+39-Math.floor(info.height/2)})
  for(const [c,key] of keys.entries()){
    const file=out+'draft/'+key+'.webp'
    const row=await record(file)
    const group=Object.keys(tech.groups).find(g=>tech.groups[g][key]),badge=tech.groups[group][key]
    const s=layers[group],b=layers[badge]
    const overlap=s.reduce((n,v,i)=>n+(v>=128&&b[i]>=128?1:0),0)
    Object.assign(row,{group,badge,subjectBounds:metrics(s).bounds,badgeBounds:metrics(b).bounds,overlap})
    for(const size of [42,54,26,32,96,192]){
      const input=await sharp(file).resize(size,size,{kernel:'nearest'}).png().toBuffer()
      if(size===96||size===192){
        const step=size+4
        ;(size===96?raw:zoom).push({input,left:c*step,top:r*step})
      }else if(size<42){
        sizes.push({input,left:c*94+(size===26?4:47),top:r*42+21-size/2})
      }else{
        const x=115+c*138+(size===42?0:60),y=r*78+39
        if(size===54){
          const cx=126+c*84
          disk(uniform,cx,y,58)
          uniform.push({input,left:cx-27,top:y-28})
        }
        for(const dst of [grid,bright]){
          disk(dst,x,y,size===42?42:58,dst===bright)
          dst.push({input,left:x-size/2,top:y-size/2-(size===54?1:0)})
        }
      }
    }
  }
}
for(const [name,width,height,dst] of [['uniform',680,780,uniform],['grid',1040,780,grid],['bright',1040,780,bright],['small',658,420,sizes],['raw',700,1000,raw],['zoom',1372,1960,zoom]])await output(name,width,height,dst)
await record('assets/source/ui-icons/raw/tech-round.json')
await record('scripts/export-tech-round.mjs')
console.log(files)
```
