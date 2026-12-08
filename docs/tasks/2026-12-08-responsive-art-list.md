# 横屏响应式重绘清单（RL-ART）

对应[横竖屏响应式任务卡](2026-12-08-responsive-layout.md)。现行横屏实装只用已有素材：加载页为居中竖向列加暗化背景，大地图两侧为镜像侧景。本清单的素材交付后，另开接入任务替换这两处画面；未交付前现行画面保持不变。

只有下列两组需要重画。功能页横幅、设施场景、管理员立绘与胸像、引导角色、物品图标都在 520 逻辑像素内容列内显示，横屏不改变其显示比例，不重画。

全部素材交付后，按 [farm-art-review](../../.agents/skills/farm-art-review/SKILL.md) 分别对照源图、成品与运行画面审图，不合格退回重画。

---

## A. 开屏加载横屏 CG（24 张，必需）

### 用途

开屏与离线开屏在横屏（视口宽 ≥ 高）时整幅以 cover 铺满画布。现行竖版 1024×1536 CG 在横屏只能放在中间窄列，两侧为暗化背景。

### 统一规格

| 项目 | 要求 |
|---|---|
| 画布 | 2048×1152（16:9），不透明 |
| 画风 | 与对应竖版 CG 相同：日系动画风精细插画，同一笔触、色板与暖色光照；不得改成写实、像素画或 3D 渲染 |
| 内容 | 与对应竖版 CG 是**同一场景、同一人物、同一工作动作**的横向扩展构图（镜头拉宽，左右补全环境），不是另一幅新故事 |
| 人物身份 | 以该角色全身立绘和竖版 CG 为身份输入，脸型、发型、发色、服装、配饰、体型一致 |
| 视线与朝向 | 头部视线与躯干朝向分别对照竖版 CG 锁定；不得把身体改成纯正面站立展示姿势 |
| 安全区 | 画面会按不同屏幕比例被裁切：手机横屏（约 2.16:1）上下各裁约 100 px，平板（4:3）左右各裁约 256 px。脸部、双手、主要道具必须位于中心安全区 x 256–1792、y 102–1050 内 |
| 脸部位置 | 脸部框落在 x 640–1408、y 330–720 内 |
| LOGO 区 | 中心安全区顶部 x 512–1536、y 102–340 叠放游戏 LOGO：此区只画天空、屋檐、窗光、树冠等低细节环境，不放人脸、手、文字或高对比细节 |
| 进度区 | 底部 y 880–1050 叠放进度条与按钮：只画地面、桌面、草地等低细节平面 |
| 禁止 | 文字、招牌字、水印、UI 元素、画框、黑边、多余人物 |

### 逐张清单

源图路径 `assets/source/art/loading/solo-landscape/{role}/{gender}.png`，发布路径 `public/art/loading/scenes-landscape/{role}-{gender}.webp`。每张输入两份参考：① 竖版 CG（下表「竖版参考」），② 该角色全身立绘（`public/art/managers/` 中同岗位同性别立绘）。

| # | ID | 岗位 | 竖版参考（场景与动作以此为准） |
|---|---|---|---|
| 1 | tasks-female | 任务 | `assets/source/art/loading/solo/tasks/female.png` |
| 2 | tasks-male | 任务 | `assets/source/art/loading/solo/tasks/male.png` |
| 3 | estate-female | 庄园 | `assets/source/art/loading/solo/estate/female.png` |
| 4 | estate-male | 庄园 | `assets/source/art/loading/solo/estate/male.png` |
| 5 | livestock-female | 畜牧 | `assets/source/art/loading/solo/livestock/female.png` |
| 6 | livestock-male | 畜牧 | `assets/source/art/loading/solo/livestock/male.png` |
| 7 | field-female | 田地 | `assets/source/art/loading/solo/field/female.png` |
| 8 | field-male | 田地 | `assets/source/art/loading/solo/field/male.png` |
| 9 | mine-female | 矿洞 | `assets/source/art/loading/solo/mine/female.png` |
| 10 | mine-male | 矿洞 | `assets/source/art/loading/solo/mine/male.png` |
| 11 | fish-female | 渔场 | `assets/source/art/loading/solo/fish/female.png` |
| 12 | fish-male | 渔场 | `assets/source/art/loading/solo/fish/male.png` |
| 13 | processing-female | 工房 | `assets/source/art/loading/solo/processing/female.png` |
| 14 | processing-male | 工房 | `assets/source/art/loading/solo/processing/male.png` |
| 15 | refining-female | 料坊 | `assets/source/art/loading/solo/refining/female.png` |
| 16 | refining-male | 料坊 | `assets/source/art/refining-v4/male-cg/original.png` |
| 17 | warehouse-female | 仓库 | `assets/source/art/loading/solo/warehouse/female.png` |
| 18 | warehouse-male | 仓库 | `assets/source/art/loading/solo/warehouse/male.png` |
| 19 | research-female | 研究 | `assets/source/art/loading/solo/research/female.png` |
| 20 | research-male | 研究 | `assets/source/art/loading/solo/research/male.png` |
| 21 | merchant-female | 行脚商 | `assets/source/art/loading/solo/merchant/female.png` |
| 22 | merchant-male | 行脚商 | `assets/source/art/loading/solo/merchant/male.png` |
| 23 | orders-female | 订单 | `assets/source/art/loading/solo/orders/redesign-v2/female-scene-v3.png`（室外突风中抬手压帽、另一手抓住包裹蓝签） |
| 24 | orders-male | 订单 | `assets/source/art/loading/solo/orders/redesign-v2/male-scene-v3.png`（乡路篷车旁系稳货物防雨罩） |

### 每张交付物

1. 源图 PNG 2048×1152。
2. 实际使用的提示词全文与生成记录（工具、日期、输入参考路径）。
3. 脸部框 `faceBounds {x, y, width, height}`（源图像素坐标），供登记到 `src/content/loading-scenes.json`。
4. WebP 转换（质量与 `docs/assets.md` 开屏 CG 相同）由接入任务执行，绘制方只交 PNG。

### 自检（绘制方交付前逐张确认）

- 与竖版 CG 并排对比：人物、服装、道具、动作、环境主色一致。
- 在 2048×1152 上画出中心安全区、LOGO 区与进度区三个框，确认脸部、手与主要道具在安全区内，LOGO 区与进度区无脸、手和文字。

---

## B. 大地图横屏侧景（左右各 1 张，可选升级）

### 用途

横屏时大地图收为居中地图列，两侧现行为地图边缘的水平镜像加暗层。本组交付后，用专用侧景替换镜像画面，让庄园外围看起来是连续的田野与森林。侧景不可点击，不放建筑。

### 地图原画参照

- 地图原画宽 816 px，纵向由三条运行图拼接：`public/art/estate/background-top.webp`（816×256，地图 y 0–256）、`background.webp`（816×1926，地图 y 224–2150）、`background-bottom.webp`（816×224，地图 y 2102–2326）。地图总高 2326 px。
- 地图内容：上下两端为整片树林；中段为草地、零星灌木丛、左侧边缘一排树丛；道路在地图内部，不延伸到左右边缘。
- 右边缘地图 y 约 1238–1367 处有一片蓝色水塘被画面切断，周围为沙滩（约再外扩 30 px）。

### 规格

| 项目 | 要求 |
|---|---|
| 画布 | 左侧景、右侧景各 960×2326，不透明 |
| 画风 | 与地图原画相同的俯视像素风、色板与草地纹理颗粒 |
| 接缝 | 左侧景的**右边缘**与地图左边缘、右侧景的**左边缘**与地图右边缘逐行像素连续（草色、树丛、沙滩、水面在接缝处无断层）。拼接时把地图原画放在中间对照 |
| 右侧水塘 | 右侧景在 y 约 1200–1420 补全被切断的水塘与沙滩，水塘在侧景内自然收口或延伸为小湖 |
| 上下两端 | y 0–256 与 y 2102–2326 和地图一样为整片树林，与地图上下树林连成一体 |
| 内容 | 草地、灌木、树丛、远处田埂、小溪、野花等低细节外围景观；越靠外缘可越密的树林 |
| 禁止 | 建筑、道路通向地图内、人物、动物、文字、门牌、看似可点击的物件、强烈高光（夜晚由程序整体加深） |

### 交付物

1. `assets/source/art/estate-side/left.png`、`assets/source/art/estate-side/right.png`（各 960×2326）。
2. 三联拼接对照图（左侧景 + 地图原画三条拼合 + 右侧景，2736×2326），用于检查接缝。
3. 实际提示词与生成记录。

---

## 不需要重画

| 素材 | 原因 |
|---|---|
| 功能页横幅（图鉴、出售、设置、任务等）、设施与产线场景、管理员立绘／胸像／横幅、引导角色 | 横屏下仍在 520 逻辑像素内容列内按原比例显示 |
| 大地图建筑、门牌、管理员、天气、飞鸟、萤火虫等图层 | 只在地图列内显示，地图列与竖屏同为按宽度等比缩放 |
| 游戏 LOGO `public/art/loading/logo.webp` | 横屏 CG 的 LOGO 区沿用同一 LOGO |
| 物品图标 | 尺寸与朝向无关 |
