# 大地图「产线」按钮图标

2026-12-19 · `harbor-lines` · [图像版本和证据清单](2026-12-19-harbor-lines.json)

## 退回单 A-01

用户指定[建造按钮](../../public/ui-icons/harbor-build.webp)为画风参考。用户指出第一版没有突出产线，只要求风格一致。[初稿](../../assets/source/ui-icons/raw/harbor-lines-v1.png)左上格及其 96×96 发布图中，红色积木和大齿轮占据上部，底部仅有一段短传送带。在 34 像素金色底上，两个按钮都以红色积木为主体。第一版不合格退回，保留[原始提示词](../../assets/source/ui-icons/harbor-lines-v1-prompt.txt)。

## 退回单 A-02

用户要求按游戏中「产线」的实际含义重画。[第二稿](../../assets/source/ui-icons/raw/harbor-lines-v2.png)前三格为机械臂搬运纸箱，右下格为工厂出货，四格都只表现工业输送。[第二稿提示词](../../assets/source/ui-icons/harbor-lines-v2-prompt.txt)所列左下格未导出到游戏。

按钮调用 `openEstateSite('field')`，打开田地页。`src/view/production-pages.ts` 的 `productionLineTabs` 在设施和工位管理页之间切换。玩家管理的是各块田地、牧场、鱼塘、矿洞及料坊和工房的工位，可查看各自的品种、配方和批次进度。第二稿不合格退回。

## 退回单 A-03

用户指出图案过于复杂。[第三稿](../../assets/source/ui-icons/raw/harbor-lines-v3.png)左上格在木框内同时展示三类图案和三条进度条，34 像素下仍需分辨多个小图形。撤回原静态通过结论，保留[第三稿提示词](../../assets/source/ui-icons/harbor-lines-v3-prompt.txt)。由原画所有者 `line_art` 重画，以默认打开的农业页中的一块田代表庄园产线。

## 第四稿复查

已查看内置 image_gen 按[提示词](../../assets/source/ui-icons/harbor-lines-prompt.txt)生成的[原画](../../assets/source/ui-icons/raw/harbor-lines.png)及[成品](../../public/ui-icons/harbor-lines.webp)。选用 1254×1254 透明原图左上格。两片绿叶一高一低，嫩芽和斜向田垄组成单一轮廓。原图选格四边 Alpha 最大值为 1。`node scripts/export-harbor-icons.mjs lines` 取 627×627 左上格输出 96×96 透明 WebP，质量 70、Alpha 质量 100，外边缘 Alpha 全为 0。

原画、成品及 34 像素金底静态对照通过。叶尖完整，田垄明暗可辨，未见邻格残片。深色描边与亮面高光沿用「建造」画风。`src/view/canvas-ui.ts` 沿用 `harbor-lines` 和 34 逻辑像素前置图标，点击打开农业页。游戏内显示与交互未验证，用户认可待确认。

证据图仅本地保存。路径和 SHA256 见同名 JSON。用 sharp 0.34.5 以 `#ffce45` 为底，原图四格按脚本同参数各转 WebP，按行序在 448×158 图上排四列，列宽 112，34 和 96 像素居中放在 y=10、54。各版对照图均以 608×450 为底，左列产线、右列建造，列宽 304，分别将发布图以 34、96、288 像素居中放在 y=8、50、154。缩放用最近邻，合成后默认参数输出 PNG。初稿及第三稿对照用归档原画左上格按相同参数导出。文件版本或尺寸变化后重新审阅。
