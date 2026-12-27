# 娱乐建筑共用终局结算舞台 UI 视觉审查报告（2026-12-27-entertainment-result-v5）

> 证据图仅本地保存，位于 `assets/source/ui-reviews/2026-12-27-entertainment-result-v5/`，证据清单见 [2026-12-27-entertainment-result-v5.json](2026-12-27-entertainment-result-v5.json)。

## 审查范围与命令

- 场景脚本：[scripts/ui-scenes/entertainment-result.mjs](../../scripts/ui-scenes/entertainment-result.mjs)
- 最终执行命令：`node scripts/render-ui.mjs scripts/ui-scenes/entertainment-result.mjs --tag 2026-12-27-entertainment-result-v5 --locales zh-CN`
- 覆盖视口：全部 6 个默认视口（竖屏 `320×693`、`390×844`、`480×1040`；横屏手机 `667×375`、`844×390`；桌面 `1280×720`），语种：简体中文（`zh-CN`）。
- 覆盖调用方：共用组件 [src/view/entertainment-result-stage.ts](../../src/view/entertainment-result-stage.ts) 的全部两个调用入口——桌游社飞行棋（[src/view/boardgame-club-ui.ts](../../src/view/boardgame-club-ui.ts)）与麻将馆（[src/view/mahjong-overlays.ts](../../src/view/mahjong-overlays.ts)）。
- 自动化清单核对：`errors: []`，全部 24 张截图 `settled: true`、`overflow: []`。

## 逐轮发现问题与修改记录

### Round 1（`2026-12-27-entertainment-result-v3`，全 6 视口 `zh-CN`）
逐张看图后发现 4 处视觉缺陷：
1. **`667×375` 横屏手机误入竖屏布局**：`entertainment-result-stage.ts` 原横屏阈值为 `width >= 680`，导致 `667×375` 落入竖屏布局并截断 4 人局第 4 行。已改为 `width >= 600 && width > height`。
2. **桌游社横屏双斜切金线叠加**：底图 `public/art/boardgame/settlement-board.webp` 自带彩绘斜金边，原 `veilAlphaWide: 0.42` 过浅导致与舞台斜切金线并排重叠。已将桌游社 `veilColor` 调为 `0x0d1412`、`veilAlphaWide` 调为 `0.80`、`dividerAlpha` 调为 `0.72`，形成干净单斜切金线。
3. **矮横屏（`844×390`、`667×375`、`693×320`）排行行底部被滚动裁切 & 冠军台词孤行标点**：在 `entertainment-result-stage.ts` 为 `isWide && stageH < 430` 增加紧凑顶底间距与左下名牌台词折行宽优化，并对无扩展区（`!buildExtraBody`）的排行区按可用 `scrollH - 6` 自动等比适配行高，确保 2 人/4 人全部行一屏完整呈现无滚动条。
4. **飞行棋竖屏无金币明细时下方大面积空白 & 立绘名牌下沿 3–4px 余边**：新增可选参数 `maxPortraitStageHeight`（飞行棋传入 2 人 `430` / 4 人 `530`，麻将馆未传维持全高零变化），并将竖屏 `charMask` 下沿收齐至名牌底边 `heroH - 4`。

### Round 2（`2026-12-27-entertainment-result-v5`，全 6 视口 `zh-CN`，终轮）
全部 24 张截图逐张看图复核，4 项问题均已修复且无新回归。

## 逐状态最终结论

| 状态 | 覆盖视口 | 结论 | 对应本地证据图（`assets/source/ui-reviews/2026-12-27-entertainment-result-v5/`） |
| --- | --- | --- | --- |
| 飞行棋 2 人局终局（人类玩家夺冠） | 6/6 全视口 | 通过 | `*-zh-CN-01-ludo-2p-human-win.png`（6 张）：无框全身立绘自然立于桌游社实景地板、单斜切金线、标题透明笔触无白边杂边、2 行舒展清晰、竖屏紧凑居中无空洞 |
| 飞行棋 2 人局实时横竖切换（`ui.rotate()`） | 6/6 全视口 | 通过 | `*-zh-CN-02-ludo-2p-rotated.png`（6 张）：旋转后仍停留在终局舞台，按新方向实时重排，含 `693×320` 极矮横屏无裁切与残留 |
| 飞行棋 4 人局终局（AI 管理员夺冠 + 胜利台词） | 6/6 全视口 | 通过 | `*-zh-CN-03-ludo-4p-ai-win.png`（6 张）：4 行一屏完整展示无滚出、队伍色条与抵达数清晰、米绒全身立绘与胜利台词无孤行标点、竖屏名牌下沿零余边 |
| 麻将馆终局结算（共用组件回归） | 6/6 全视口 | 通过 | `*-zh-CN-04-mahjong-final-result.png`（6 张）：红笔刷标题、日式夜景斜切底图、露斐立绘与名牌、4 行点数与「返回大厅」按钮保持原貌，且 `667×375` 同步修正为横屏完整展示 |

## 未验证说明

- 本轮仅执行用户指示的界面渲染与视觉审查（`zh-CN`）；未执行 `npm run build` / `npm run build-dev` 编译、`npm test` 单元测试、`art:check` 资源检查及多语言 UI 审查。
- 无头浏览器静态截图不能证明真机动画帧率、触控手感、音效播放与高画质彩纸流畅度，上述运行时体验属未验证。
