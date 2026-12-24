# 铂金币图标审阅

2026-12-24 · `decoration-shell` · [文件与哈希](2026-12-24-platinum-coin.json)

## 审阅范围与参考

- **对象与键名**：铂金币（原装饰贝改名），继续复用界面图标键 `decoration-shell`（发布路径 `public/ui-icons/decoration-shell.webp`）。
- **已认可参考**：现行金币图标 `public/ui-icons/coin.webp`（96×96 透明像素圆币，主体跨度 78×80 像素）。
- **生成与处理来源**：由 Nano Banana（`image-generator`）以 `public/ui-icons/coin.webp` 为直接参考直接输出 1024×1024 原生透明背景 PNG（RGBA 四通道，四角 Alpha 均为 0，零抠图处理），原样收录为 [platinum-coin.png](../../assets/source/ui-icons/raw/platinum-coin.png)（提示词见 [platinum-coin-prompt.txt](../../assets/source/ui-icons/platinum-coin-prompt.txt)）；再仅按 Alpha > 16 的包络（812×854）以最近邻缩放到 79×79 视觉直径并居中于 96×96 透明画布，以 `webp({ lossless: true })` 导出为 [decoration-shell.webp](../../public/ui-icons/decoration-shell.webp)。

## 审阅结论

- **源图与导出成品静态审阅**：通过。
- **实际浏览器运行验收**：未验证（本次仅执行静态图片与多尺寸对照审阅）。
- **用户认可**：待用户确认。

### 视觉与技术核对

1. **画风与参考一致性**：与 `coin.webp` 并排对照，圆形外轮廓、厚边立体环、内凹币面、左上角白色高光与粗阶梯像素描边保持一致；主体直径与 `coin.webp`（79px）对齐。
2. **配色区分度**：冷银白／淡冰蓝／深钢灰的铂金质感与暖金色金币区分明确，在 `#fff9ee` 与 `#f6e9d0` 界面底色上均有清晰边界。
3. **主题与小尺寸辨识度**：币面中央浮雕为尖顶房屋与工匠小锤，呼应“建筑建造”用途；在 96px、50px、30px、25px 下屋顶、门洞与锤子轮廓清楚可辨；在 18px、15px 下银白圆币与中央建筑图案仍可区分。
4. **背景与边缘**：原生透明通道保留完整，128px 最近邻放大复核外轮廓，无杂边、无白雾、无多余投影或文字。

## 证据图说明

证据图仅本地保存，不提交到仓库。路径：`assets/source/ui-icons/reviews/platinum-coin-20261224/compare.png`（sha256 见同目录 JSON 清单）。对照图尺寸 488×292，底色 `#fff9ee` 并于横坐标 170 处叠加宽 120、高 292 的 `#f6e9d0` 色带，上下两行分别排布铂金币与参考金币的 96、50、30、25、18、15 像素缩略图及 128 像素最近邻放大图。
