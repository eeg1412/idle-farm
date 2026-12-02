# 存档管理入口图标审阅

2026-12-02 · `menu-save` · 大地图右上菜单的存档管理入口为 32 逻辑像素，设置页存档管理区块为 27 逻辑像素。

| 项目 | 素材与结论 |
| --- | --- |
| 风格参考 | [游戏现有右上菜单图标表](../../assets/source/ui-icons/menu-entries.png)。对照图并列地图、鱼塘、研究、设置与语言的发布图标 |
| 重绘原稿 | 内置绘图以菜单图标表为风格参考，新绘藏蓝色软盘，正面有银色挡片与米黄色标签。透明 2×2 原图只有右下格含图案。[原图](../../assets/source/ui-icons/raw/menu-save.png) · [提示词](../../assets/source/ui-icons/menu-save-prompt.txt) |
| 导出 | 裁切右下格透明边缘，使用最近邻缩入 88×88 容纳框，居中至 96×96。[透明 PNG](../../assets/source/ui-icons/menu-save.png) · [透明 WebP](../../public/ui-icons/menu-save.webp)，WebP 品质 70、Alpha 品质 100 |
| 静态审图 | 原图、PNG、WebP 及 27、32、96 像素奶油底对照图已查看。27 和 32 像素下可辨认挡片、标签和切角。96 像素下阶梯边缘完整，未见背景或邻格残留。深棕轮廓和有限的明暗色阶与现有菜单图标一致。素材静态审阅通过 |
| 运行与用户确认 | 按钮实际画布显示未验证，成品待用户确认 |

证据图仅本地保存，路径和 SHA-256 见[证据清单](2026-12-02-save-menu-icon.json)。执行 `node assets/source/ui-icons/export-menu-language.mjs --save --review` 可重建发布图与对照图。
