# 田园装饰「选择品种」图标审阅

2026-12-18，`harbor-variety`。原图、导出 WebP 和 34×34 静态合成通过。无退回单。

## 依据与范围

用户指定与相邻放置按钮保持一致。按任务卡打开 `public/ui-icons/` 下的取消、收回、旋转和确认四张参考图，参照 `src/view/canvas-ui.ts` 的 `drawPlacementPanel` 中 `iconOnlySize:34` 比较。以下对照图把新品放在中间，便于比较。接入状态由整合环节核对，未验证浏览器游戏运行。三维抽帧不适用于此二维按钮。用户对新品的认可待确认。

## 图像与裁切

- 实看内置 image_gen 生成的 1254×1254 透明 PNG 全幅。2×2 四个方案彼此分离，左上格的直立金边卡、后卡、双叶嫩芽和白色手套轮廓完整。深红褐阶梯描边、左上亮块和右下暗面与参考的光向和饱和色相符。
- 导出脚本截取左上 627×627 格，居中等比缩放至 96×96，透明补边，WebP 质量 70、Alpha 质量 100。以各图左上为零点，Alpha ≥128 的包围框含端点，源格为 (39,89) 至 (567,594)，成品为 (6,14) 至 (86,90)。源格四边最高 Alpha 仅 1/255，成品四边均为 0。
- 实看成品、深浅底 34×34 合成及最近邻放大图。卡片与指尖可分辨，白手套指向嫩芽且未盖住两片叶。金框与收回木箱的色调相近，绿色芽叶仍与确认勾形区分。缩小后手套指节细节弱化，指向动作仍可读。未见邻格、截断、可见底色或白雾。

## 精确版本与证据

证据图仅本地保存。输入文件与证据图的 SHA-256 如下，同名 JSON 清单记录尺寸及像素读取结果。

| 路径 | SHA-256 |
| --- | --- |
| `assets/source/ui-icons/raw/harbor-variety.png` | `77d0e40fe3635a86b4f0bf3b5b41e8ce4f9336843edf28be550a85e37b4bf7c1` |
| `public/ui-icons/harbor-cancel.webp` | `f4ed49025ffc3416369df510d0a2144777e0cdbe19cfa877592fc78fa783945c` |
| `public/ui-icons/harbor-retrieve.webp` | `878b79b037266d8b5d05e0fb6f0bb26b5b57145c529956420d3a000c49c6dbae` |
| `public/ui-icons/harbor-variety.webp` | `1ea721462746dc82fca277dace863e9177442d9f225e7d5e6ffbf029bf7f0610` |
| `public/ui-icons/harbor-rotate.webp` | `0072213961b4fc0614c2264b7fccda580f999e65f11c4d441f49d835cc6cd741` |
| `public/ui-icons/harbor-confirm.webp` | `5f6487a50b41ced3b1a23c521ffe6c095f33563b9e5495dd3d1b31e26a4ed4cd` |
| `scripts/export-harbor-variety.mjs` | `6258859b8147ac3e17798cdab2ee402cbf3333a0f0cb1d613cae87f87649cb63` |
| `assets/source/ui-icons/harbor-variety-prompt.txt` | `7c0e6ef4a4153ad0f931485988a36aaff2ab75303a8c9e5a2003efc738df4e1c` |
| `assets/source/ui-icons/reviews/harbor-variety-34.png` | `c3576749c00c8d3e943180308e3f41bf053a1407548c5ddc4c2b8081cd7ad99b` |
| `assets/source/ui-icons/reviews/harbor-variety-34-x4.png` | `c9e806e2626e5b8569b01ec79a1c5754429909b06483aa45133b3f64dd3e538f` |
| `assets/source/ui-icons/reviews/harbor-variety-96-x5.png` | `123e210817944c36c9fff01090f746c59a15ec9caac275425a22d468309870a7` |

## 静态合成方法

仓库根目录下将下列模块交给 `node --input-type=module` 的标准输入，使用 sharp 0.34.5、libvips 8.17.3。输入或证据图哈希变化时重新审阅。使用尺寸或用途变化时按新条件复查。

```js
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const dir = 'assets/source/ui-icons/reviews';
mkdirSync(dir, { recursive:true });
const cells = [];
for (const [i, name] of ['cancel','retrieve','variety','rotate','confirm'].entries()) {
  const source = 'public/ui-icons/harbor-' + name + '.webp';
  for (const [j, background] of ['#ffefd0','#243957'].entries()) {
    const input = await sharp(source).resize(34,34).flatten({background}).png().toBuffer();
    cells.push({input,left:14+i*62,top:14+j*62});
  }
}
const sheet = await sharp({create:{width:310,height:124,channels:3,background:'#ffefd0'}})
  .composite([{input:{create:{width:310,height:62,channels:3,background:'#243957'}},left:0,top:62}, ...cells])
  .png().toBuffer();
await sharp(sheet).png().toFile(dir+'/harbor-variety-34.png');
await sharp(sheet).resize(1240,496,{kernel:'nearest'}).png().toFile(dir+'/harbor-variety-34-x4.png');
await sharp('public/ui-icons/harbor-variety.webp').flatten({background:'#ffefd0'})
  .resize(480,480,{kernel:'nearest'}).png().toFile(dir+'/harbor-variety-96-x5.png');
```
