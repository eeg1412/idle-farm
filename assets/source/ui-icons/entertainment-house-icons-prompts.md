# 四种房屋图标提示词

共 4 张。每张单独生成，不拼成一张大图。

1. 尺寸 1024×1024，PNG，**由制图工具直接输出原生透明背景**。不得先画纯色底再抠图；输出没有透明通道时重新生成。
2. 主体占画面约 85%，四周留空，不裁切。界面里显示为 34–40 像素，缩小后仍要能分清四种房屋。
3. 按「保存为」的路径和文件名保存。
4. 运行 `node scripts/export-harbor-icons.mjs entertainment-house`，导出 96×96 的 WebP。缺少的原图会列出，已有的照常导出。

四张都附上这张画风参考：`assets/source/ui-icons/raw/menu-house.png`。只参考像素画风、描边和角度，不照抄里面的房子与钥匙。

| 图标 | 用在哪里 |
| --- | --- |
| `house-type-studio-cabin` | 房屋页「独栋单间」卡片 |
| `house-type-villa` | 房屋页「田园别墅」卡片 |
| `house-type-villa-luxury` | 房屋页「法式别墅」卡片 |
| `house-type-villa-palace` | 房屋页「穹顶庄园」卡片 |

## house-type-studio-cabin 独栋单间

绿顶小木屋，四种里最小。

- 保存为：`assets/source/ui-icons/raw/house-type-studio-cabin.png`
- 参考图 2（房屋外观）：`assets/source/art/loading/houses/studioCabin-landscape.png`

```text
16-bit cozy pixel-art game UI icon, one centered building on a native transparent background, 1024x1024. Reference image 1 defines ONLY the pixel art style, outline weight and three-quarter viewing angle; do not copy its house or key. Reference image 2 shows the building to draw; simplify it strongly and leave out its garden, fence, trees and sky. Subject: a tiny compact single-room timber cabin, the smallest and simplest of a set of four houses: a moss-green gabled shingle roof, a small gabled timber porch in front, honey-wood lower walls with cream plaster above, dark oak corner posts, one wooden double door, one small glowing window and a short grey stone chimney. Low, narrow and snug silhouette. The green roof must read clearly at 32 pixels. Thick closed dark-brown outline, crisp stepped pixel edges, saturated warm colors, glossy highlights, bold simple shapes, few details. The building fills about 85% of the canvas width and is not cropped. No key, no people, no text, no numbers, no frame, no ground, no plants around it, no cast shadow, no halo, no border, not a 3D render, not toy bricks, no blur.
```

## house-type-villa 田园别墅

红瓦白墙，绿色百叶窗，比小屋宽。

- 保存为：`assets/source/ui-icons/raw/house-type-villa.png`
- 参考图 2（房屋外观）：`assets/source/art/loading/houses/villa-landscape.png`

```text
16-bit cozy pixel-art game UI icon, one centered building on a native transparent background, 1024x1024. Reference image 1 defines ONLY the pixel art style, outline weight and three-quarter viewing angle; do not copy its house or key. Reference image 2 shows the building to draw; simplify it strongly and leave out its garden, fence, trees and sky. Subject: a wide single-storey country villa: a broad terracotta-orange tiled gable roof, warm ivory stucco walls, a front porch with two wooden posts, a walnut French double door with glass panes, two windows with sage-green shutters, one window box with pink and yellow flowers, and a warm stone chimney. Clearly wider and friendlier than a cabin. The orange roof and green shutters must read clearly at 32 pixels. Thick closed dark-brown outline, crisp stepped pixel edges, saturated warm colors, glossy highlights, bold simple shapes, few details. The building fills about 85% of the canvas width and is not cropped. No key, no people, no text, no numbers, no frame, no ground, no garden, no cast shadow, no halo, no border, not a 3D render, not toy bricks, no blur.
```

## house-type-villa-luxury 法式别墅

深蓝灰陡坡屋顶，金色屋脊，浅色石墙。

- 保存为：`assets/source/ui-icons/raw/house-type-villa-luxury.png`
- 参考图 2（房屋外观）：`assets/source/art/loading/houses/villaLuxury-landscape.png`

```text
16-bit cozy pixel-art game UI icon, one centered building on a native transparent background, 1024x1024. Reference image 1 defines ONLY the pixel art style, outline weight and three-quarter viewing angle; do not copy its house or key. Reference image 2 shows the architectural style to draw; simplify it strongly to one compact block and leave out its garden, fountain, trees and sky. Subject: an elegant French villa: a tall steep dark slate-blue mansard roof with a flat top edged by a gold crest rail, one round-topped dormer window in the middle of the roof, champagne-cream stone walls with carved white corner blocks, two tall arched windows with small black iron balconies, and one dark mahogany double door with a gold trim. Upright and refined silhouette. The dark steep roof with its gold ridge must read clearly at 32 pixels. Thick closed dark-brown outline, crisp stepped pixel edges, saturated warm colors, glossy highlights, bold simple shapes, few details. The building fills about 85% of the canvas height and is not cropped. No key, no people, no text, no numbers, no frame, no ground, no garden, no cast shadow, no halo, no border, not a 3D render, not toy bricks, no blur.
```

## house-type-villa-palace 穹顶庄园

铜绿色大圆顶，白色立柱门廊，四种里最气派。

- 保存为：`assets/source/ui-icons/raw/house-type-villa-palace.png`
- 参考图 2（房屋外观）：`assets/source/art/loading/houses/villaPalace-landscape.png`

```text
16-bit cozy pixel-art game UI icon, one centered building on a native transparent background, 1024x1024. Reference image 1 defines ONLY the pixel art style, outline weight and three-quarter viewing angle; do not copy its house or key. Reference image 2 shows the architectural style to draw; simplify it strongly to one compact block and leave out its garden, fountain, trees and sky. Subject: a grand domed palace manor, the most majestic of a set of four houses: one very large ribbed verdigris-green copper dome with gold ribs and a golden finial on top, standing on a short white drum with small glowing windows, above an ivory-marble building with a triangular pediment carrying a small gold sunburst, four thick white columns, a dark double door, and a short crimson carpet on the front steps. The big green dome and the white columns must read clearly at 32 pixels. Thick closed dark-brown outline, crisp stepped pixel edges, saturated warm colors, glossy highlights, bold simple shapes, few details. The building fills about 85% of the canvas height and is not cropped. No key, no people, no text, no numbers, no frame, no ground, no garden, no cast shadow, no halo, no border, not a 3D render, not toy bricks, no blur.
```
