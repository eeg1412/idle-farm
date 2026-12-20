# 停车场缺失标志审图 · 2026-12-20

以下为初版记录。现行气泡以 1 倍镜头为基准，图标边长为 32 × 镜头倍率，外框边长为 40 × 镜头倍率。远近尺寸对照见[停车标志变焦尺寸对照](inn-sign.md#停车标志变焦尺寸对照)。

任务 A2。大地图可点击标志使用 `needs-parking`，内部贴图边长 32 逻辑像素。外框和尾尖由界面绘制。任务卡指定的风格参照为现用的 `harbor-delete`、`harbor-lines`、`harbor-cancel`。已打开三张参照 WebP、原稿 PNG、成品 WebP 和下列对照图。版本、路径和 SHA-256 见[证据清单](needs-parking.json)。

## 结论

- 源图通过。素材所有者 sign 提交的单幅 `assets/source/ui-icons/raw/needs-parking.png` 为 1254 × 1254，提示词见 `assets/source/ui-icons/needs-parking-prompt.txt`。蓝牌、白色 P 和右下橙色感叹号完整。阶梯转角、深色描边和左上高光与参照一致。无杆、投影或额外底板。最外圈 Alpha 最高为 1/255。
- 成品通过。按交付记录，sharp 对全图最近邻缩放至 96 × 96，以 quality 70、alphaQuality 100 导出 `public/ui-icons/needs-parking.webp`。最外圈 Alpha 为 0，Alpha ≥ 128 的范围从 (8, 9) 至 (89, 90)，含端点。最近邻放大后，白字边缘有轻微的浅蓝过渡。两种底色下未见可辨的底框、雾边或断角。
- 32 像素静态辨识通过。P 字内孔清楚，橙色笔画与圆点之间有深色分隔，均未压住白字。24 和 20 像素仅作对照。无退回项。
- 静态接入。 `src/view/canvas-ui.ts` 将该键映射至 `ui-icons/needs-parking.webp`，从 `parkingWarningIcon` 提供纹理。`src/harbor/interface.ts` 将其传给 `src/harbor/tavern-warnings.ts` 的 `mountTavernWarnings`，图标长边缩至 32 像素，置于 40 像素方框内。
- 未验证浏览器游戏运行。实际加载、外框与尾尖组合、地图遮挡和点击响应待运行核对。三维抽帧不适用。用户认可待确认。变更贴图、用途或显示尺寸时复查对应项。

## 本地证据

证据图仅本地保存。路径为 `assets/source/ui-icons/reviews/needs-parking/sizes.png`，SHA-256 为 `00d026b9941a03ef8d87dcec588189f8ca2a54cd15bf21e7c1bb43fc0b21809e`。

重建时用 sharp 0.34.5 创建 720 × 800 三通道画布。上下两块 720 × 400 三通道纯色 PNG 分别为 `#fff5d7` 和 `#243242`。每块按标志、删除、产线、取消四行排放，行中心距块顶 50、150、250、350 像素。列中心距左缘 40、115、175、256 像素，依次将各 WebP 全图最近邻缩放至 32、24、20、96 像素并编码为 PNG。另将标志放大至 384 像素，中心距左缘 520、距块顶 200 像素。底色与贴图按上述顺序一次 composite，默认 PNG 编码。哈希不一致时重新审阅。
