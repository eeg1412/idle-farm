# 语言入口图标审阅

2026-12-02 · `menu-language` · 右上菜单 32 逻辑像素、设置语言区块 27 逻辑像素。

| 项目 | 素材与结论 |
| --- | --- |
| 风格参考 | 游戏现有[右上菜单图标表](../../assets/source/ui-icons/menu-entries.png)，另在证据图并排查看地图、鱼塘、研究、设置的发布 WebP |
| 草稿 | 内置绘图生成的地球仪，原稿 SHA-256 `36e714e7952dfa3d646064021af4c8e2149dbed8560966991614d5a2a1472010`。用户提出改用地球和对话气泡，草稿退出发布路径 |
| 修订原稿 | 内置绘图以菜单图标表为风格参考，生成透明 2×2 四个候选。采用右下格。[原图 RGBA 1269×1239](../../assets/source/ui-icons/raw/menu-language.png) · [完整提示词](../../assets/source/ui-icons/menu-language-prompt.txt) |
| 导出 | 透明边缘裁切，最近邻等比缩入 88×88 容纳框，居中至 96×96。[透明 PNG](../../assets/source/ui-icons/menu-language.png) · [透明 WebP](../../public/ui-icons/menu-language.webp)，WebP 品质 70、Alpha 品质 100 |
| 静态审图 | 27、32 像素均能辨认蓝绿地球与奶油色带尖尾的对话气泡。96 像素图上轮廓完整，阶梯像素边缘清楚，无可见底色或邻格残边。地球的蓝绿与气泡的米黄、棕色轮廓和参考图标一致 |
| 画布接入 | `src/view/canvas-ui.js` 的右上菜单与设置区块均使用 `menu-language`，沿现有图标纹理加载路径 |
| 运行与用户确认 | 游戏画布未验证。用户提出构图方向，未确认成品 |

证据图仅本地保存，路径和 SHA-256 见[证据清单](2026-12-02-language-menu-icon.json)。运行 `node assets/source/ui-icons/export-menu-language.mjs --review` 可重新导出资源和三个对照尺寸。
