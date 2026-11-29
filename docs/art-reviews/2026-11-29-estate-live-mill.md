# 庄园料坊实时 GLB 审阅

审阅范围为庄园大地图的 `processing` 入口。视觉参考采用已认可的独立 PixiJS 预览。地图位置、相机、门洞和水轮轴位以原发布右视图及其登记数据为准。

| 对象 | 审阅结论 | 依据 |
| --- | --- | --- |
| 原画与参考 | 已打开右视源图和独立预览。两者对应同一座橙瓦斜屋顶、条纹门篷、三扇正墙窗、石阶和贴墙水槽的料坊。独立预览的构图以展示单座建筑为用，游戏采用地图的发布机位。 | `assets/source/art/estate-ink/candidates/processing-right.png`、`../ink-pixi-glb-proof/mill-pixi-preview.png` |
| 发布成品 | 二进制审阅通过。GLB 2.0 为 630,716 字节，建筑主体、门扇和水轮各有一个网格，分别为 3,754、36 和 2,504 个三角形。三个像素色块图集均为内嵌 PNG，共用最近邻采样与边缘钳制，材质启用 Alpha 裁切，阈值 0.5。 | [`processing.glb`](../../public/art/estate-live/processing.glb)、[导出器](../../scripts/export-estate-live-mill.mjs) |
| 投影与轴位 | 源码及数据核对通过。运行视图采用原 `536 × 320` 正交机位，偏航 `0.5`、俯角 `0.46` 弧度，正交半宽为 `5.211514` 世界单位。地图沿用右视图的 `−16 px` 纵向偏移和建筑缩放。水轮模型轴心 `[0.96, 0.83, 1.88]` 投影为 `[267.65, 213.89]`，原锚点为 `[267.6, 213.9]`。烟囱锚点投影为 `[319.12, 15.79]`，原锚点为 `[319.1, 15.8]`。 | [原机位登记](../../assets/source/art/estate-ink/manifest.json)、[实时视图](../../src/view/estate-live-scene.js) |
| 水轮与门扇 | 资产和源码核对通过。水轮使用原轴位及 `0.9` 缩放。8 秒绕 Z 轴负向转一圈，GLB 含 0、2、4、6、8 秒的四元数关键帧，地图沿用原周期相位驱动。门扇几何用原门轴 `[-1.985, 0.18, 1.205]` 作局部原点，门轴投影 `x = 151.38` 对齐原过门遮罩左边 `x = 150.3`。门沿原方向最多旋转 `0.51π`，现有 `0.52` 秒开关门时序驱动门扇，管理员路线、伸手点和过门遮罩沿用原登记。 | [原建筑与门轴](../../assets/source/art/estate-ink/scenes/industry.mjs)、[巡游路线](../../src/content/estate-manager-routes.json)、[管理员驱动](../../src/view/estate-manager-roaming.js) |
| 正式地图接入 | 源码核对通过。WebGL 2 的正式地图在料坊进入预载范围后请求 GLB。建筑、水轮和门扇均由实时模型绘制。加载中、加载失败或设备不支持时，原建筑区域显示相应状态，木牌和点击区域仍可使用。三维模型就绪后，烟囱动效、管理员巡游和料坊地面投影才显示。布局编辑器沿用现有二维编辑预览。 | [地图接入](../../src/view/estate-map.js)、[实时视图](../../src/view/estate-live-scene.js)、[管理员驱动](../../src/view/estate-manager-roaming.js) |

## 图像证据与运行验收

修订后的正式构建在 Chromium WebGL 2、`390 × 844` 视口下通过。带内容散列的 GLB 返回 `200` 后，屋顶、门扇、水轮、烟囱和木牌都落在原地图位置。橙瓦、门篷及水槽可辨，轮缘和窗框略软。实时版采用独立预览的三维光源，与原二维版相比屋顶和正墙更暗。截图记录了管理员位于门阶的一刻。

另一次运行强制 GLB 返回 `404`。原建筑区域显示「料坊模型加载失败」和料坊木牌，区域内未出现二维替代图、烟囱烟雾、料坊管理员或料坊地面投影。成功与失败两次均可从原点击区进入料坊页，均无页面异常。在服务工作线程停用的浏览器检查中，两次均未请求旧版料坊底图、照明图、门图或水轮图集。检查入口为 `../estate-live-mill-evidence/browser-check.mjs`。

水轮连续播放、管理员完整出入循环、实际设备性能及不支持 WebGL 2 的设备未独立实测。

证据图仅本地保存。SHA-256 如下。

| 文件 | SHA-256 |
| --- | --- |
| `../ink-pixi-glb-proof/mill-pixi-preview.png` | `fadbc22d8cf47067f389e4fbc3fa1b309689b28a4aae6c2d37b26051dd72f511` |
| `assets/source/art/estate-ink/candidates/processing-right.png` | `5ebbad9de9d1a7f6b137b5978f8d35cd4d13061ea7dce3dabf99c61191ea9ca0` |
| `public/art/estate-live/processing.glb` | `638b3bad1b4e112027a11d3234b44f3c6bc16ec886e7819d819ddd2e5c60893c` |
| `../estate-live-mill-evidence/game-live.png` | `c313311535bca370edb835cfe89c8608cb1aac875c8f68e182f90426527195f6` |
| `../estate-live-mill-evidence/game-load-error.png` | `7ccde24bb9ad650f29a833237c83329b30a6d37cba458b312f535221f2473471` |
