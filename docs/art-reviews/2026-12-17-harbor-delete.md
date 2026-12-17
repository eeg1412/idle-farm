# 虚影删除图标静态审阅

2026-12-17 · GD3 · `harbor-delete` · [文件版本与证据清单](2026-12-17-harbor-delete.json)

## 原画与发布图

**原画左上格通过。** 已打开 GD1 按[提示词](../../assets/source/ui-icons/harbor-delete-prompt.txt)生成的[透明原画](../../assets/source/ui-icons/raw/harbor-delete.png)。1254×1254 的 PNG 分为 2×2 格，四个候选各有独立的盖、提手和桶底。选用左上三槽款，桶盖外伸，桶身收窄，提手镂空。左上 627×627 格的四边 Alpha 最大值为 1（满值 255），Alpha ≥ 2 的范围为 x = 99–552、y = 36–595，主体与邻格隔开。其余三格不发布。

**[发布图](../../public/ui-icons/harbor-delete.webp)通过。** [导出脚本](../../scripts/export-harbor-icons.mjs)的 `delete` 分组从 (0, 0) 裁取该格，等比缩至 96×96，WebP 质量 70，Alpha 质量 100。已查看成品原尺寸与最近邻三倍放大。外圈 Alpha 全为 0，提手内孔透出按钮底色，未见邻格残片、底色或杂边。深红阶梯描边、左上浅粉高光与右下暗红色块和现用取消图标一致。

## 34 像素对照

**静态辨识通过。** 按任务卡指定的现用摆放图标对照。已逐一打开[取消](../../public/ui-icons/harbor-cancel.webp)、[收回](../../public/ui-icons/harbor-retrieve.webp)、[旋转](../../public/ui-icons/harbor-rotate.webp)和[确定](../../public/ui-icons/harbor-confirm.webp)。浅底合成中，删除与取消同为红色，垃圾桶的提手、横盖与三道暗槽在 34 像素仍清楚，与红叉、箭头入箱、环形箭头和绿勾的外形各自分明。

[界面源码](../../src/view/canvas-ui.ts)在 `uiIconKeys` 登记独立键 `harbor-delete`。`drawPlacementPanel` 的 `ghostSelection` 分支将红叉绑定到 `map.cancel`，垃圾桶绑定到 `map.removeGhost`。按钮请求图标边长 34 像素，实际边长受按钮宽高限制。此处只审阅素材与源码，**未验证浏览器游戏运行**，实际绘制与点击效果未验证，用户认可待确认。三维抽帧不适用。无退回单。

## 证据留存

证据图仅本地保存。路径为 `assets/source/ui-icons/reviews/harbor-delete/comparison.png`，SHA256 为 `2907dd53c49cb4f870c99d07e2078c8592d17575c2f33e3b052a3323146e5b00`。

用 sharp 0.34.5 分别创建 304×450 的 RGB 列，依次放取消、删除、收回、旋转、确定。删除底色为 `#f5ddce`，确定为 `#ffce45`，其余为 `#f6e9d0`。各列从原 WebP 分别生成 34、96、288 像素方形 PNG，前两行用 Lanczos3，末行用最近邻，水平居中合成在 y = 8、50、154。每列转 PNG 后从左至右无间隔拼到 1520×450 的 RGB 白底上，以默认参数输出 PNG。重生成哈希不符或原稿、发布图、使用尺寸变更时重新审阅。
