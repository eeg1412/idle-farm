# 放置庄园（Idle Farm）庄园主模块化立绘素材与拼接规范

## 1. 素材库总览

* **画布尺寸与格式**：统一 `832 × 1248 px`、`RGBA` 32-bit 原生透明背景 PNG。

* **朝向与比例**：微向右 3/4 正面朝向（与任务管理员 `01-tasks.png` 对齐），约 5.5 头身。

* **双体型零偏移共用架构**：

  * `body_a`（挺拔舒展站姿）：各档肤色素体 + A 版服装 + A 版鞋子。

  * `body_b`（柔和轻盈站姿）：各档肤色素体 + B 版服装 + B 版鞋子。

  * `shared`（体型 A/B 100% 零偏移共用）：统一默认微笑眼 + 发型 + 头饰。

  * **头部锁点验证**：体型 A 与体型 B 头顶均为 `y = 225`、水平中心均为 `x = 404`，`head_offset_px = [0, 0]`，所有头部组件及未来表情差分均无需双份制作。

* **肤色梯度**：`porcelain (#FDE2C9)` → `peach (#F4C099)` → `wheat (#E1AA80)` → `caramel (#DE9D6F)` → `cocoa (#9E6647)`。

## 2. 目录结构

```
<本地未入库的原素材目录>/                   # 832×1248 高清原图仅本地留存，不提交仓库
├── manifest.json                         # 原图清单与渲染规则配置
└── assets/
    ├── shared/                           # 体型 A/B 通用
    │   ├── eyes/{feminine,masculine}/
    │   ├── hair/{feminine,masculine}/
    │   └── headwear/{feminine,masculine}/
    ├── body_a/                           # 体型 A 专属
    │   ├── body/                         # 各档肤色素体 + 双臂前景遮罩 body_a_arms_mask.png
    │   ├── outfit/{feminine,masculine}/  # 单层 <id>.png；双层裙装另含 <id>_back.png
    │   └── shoes/{feminine,masculine}/
    └── body_b/                           # 体型 B 专属
        ├── body/                         # 各档肤色素体 + 双臂前景遮罩 body_b_arms_mask.png
        ├── outfit/{feminine,masculine}/  # 单层 <id>.png；双层裙装另含 <id>_back.png
        └── shoes/{feminine,masculine}/

public/manor-owner/                       # 像素化并裁切压缩后的运行时 WebP 资产（由 scripts/export-manor-owner.mjs --src <目录> 导出）
src/content/manor-owner.json              # 运行时清单与渲染规则配置（由导出脚本生成）
```

## 3. 核心拼接规则（Rendering Rules）

### 规则 A：坐标对齐与图层 Z-Order

所有图层均在 `(0, 0)` 原点直接 `source-over` 叠加，无需任何位移或缩放。`headwear_back`、`hair_back` 与 `outfit_back` 为**可选后层**（仅对应条目配置了后层路径时加载，未配置则跳过，完全兼容单层资源）。

#### 双层服装、素体双臂遮罩（`armMasks`）与 `hideBaseArms` 规则

* **素体双臂遮罩（`armMasks`）**：`src/content/manor-owner.json` 顶级字段 `armMasks` 登记 `body_a` 与 `body_b` 各自对应的完整双臂及双手透明遮罩（`manor-owner/body_a/body/body_a_arms_mask.webp`、`manor-owner/body_b/body/body_b_arms_mask.webp`）以及近景侧水平分界线 `frontMaxX`（`832 × 1248` 原图空间为 `405`，`470 × 1020` 运行时裁切空间为 `220`）。仅在当前服装配置了对应体型后层（`body_a_back` / `body_b_back`）或设置了 `hideBaseArms: true` 时按需加载，普通单层裤装不加载。
* **3/4 视角双层服装（`outfit_back` + `outfit_front`）**：
  * **前后层归属**：
    * `outfit_front`（主层 `body_a` / `body_b`，原图 `<id>.png`）：上衣、领口、袖子、袖口（喇叭袖的正面亮面荷叶边在前层）、**围裙胸挡与腰带／正面蝴蝶结**。
    * `outfit_back`（后层 `body_a_back` / `body_b_back`，原图 `<id>_back.png`，源清单字段 `back_path`）：裙摆、**围裙裙摆下段（腰线以下）**、**后腰大蝴蝶结／后飘带**，以及喇叭袖中位于手臂后方的背面阴影内衬折边。
  * **合成遮挡**：因角色为微向右 3/4 正面朝向，当服装存在对应后层且 `hideBaseArms` 未开启时，渲染器仅在水平区域 `x ∈ [0, frontMaxX)` 内以 `armMasks[bodyType]` 对 `body` 执行 `destination-in`，提取**近景侧角色右臂（画面左侧）**组成 `body_front_arm` 图层，并在 `outfit_back` 之后、`outfit_front` 之前平铺直接叠合（不绘制接触阴影），自动兼容全部 5 档肤色；**远景侧角色左臂（画面右侧，`x >= frontMaxX`）**保留在 `body` 层（即 `outfit_back` 后方），体现 3/4 视角纵深。
  * **先整图生成、再像素级无损拆层**：禁止让生图模型分别生成独立的上衣与裙摆两张图（会导致腰线、布纹、褶皱与色温错位）。标准流程为先用 Nano Banana 生成完整单张服装图，再使用 `scripts/split_outfit_layers.mjs`（Node.js + `sharp`）做像素级无损拆层，并在 `outfit_back` 紧邻 `outfit_front` 100% 不透明区域（`alpha >= 250`）的接缝处向上／向内保留 `2–3 px` 防缝重叠（取相邻后层像素填充，避免 `1 px` 透缝与浅色袖口渗色）。
  * **分级作业策略（仅画面左侧 `x < frontMaxX` 影响近景手臂）**：
    * 裤装、背带裤及不遮挡近景侧手臂的窄裙：看不到袖口内衬时保持单层（不拆层、无 `_back`）；看得到时，仅将近景侧袖口内衬拆入 `outfit_back`。
    * 短袖、无袖、泡泡袖连衣裙（袖口高于腰线）：使用 `scripts/split_outfit_layers.mjs` 按 `--waist-y` / `--waist-poly` 或 `--config` 批量半自动拆层；看得到的近景侧袖口内衬用 `--back-poly` / `backPolys` 归入 `outfit_back`。
    * 五分袖、七分喇叭袖、长袖大蓬裙：重点精修画面左侧（`x < frontMaxX`）袖口曲线（`--left-cuff-poly`）；画面右侧（`x >= frontMaxX`）不前置手臂，无需精细拆袖。喇叭袖含前后双层荷叶边内壁时，将背面阴影内衬归入 `outfit_back`（`--back-poly` / `backPolys`）、正面亮面荷叶边保留在 `outfit_front`。
  * **袖口与领口对齐（所有袖长，含背带裤）**：
    * **体型 B 袖子位置**：`body_b` 近景侧手臂在袖口高度（原图 `y = 510..545`）比 `body_a` 偏右约 `6–9 px`。`body_b` 的肩、袖、袖口与领口位置以 `body_b` 素体为准，`body_a` 成品图只提供款式、配色与花纹。
    * **近景侧袖口内衬**：按完整椭圆绘制并放入 `outfit_back`，由手臂自然遮挡；不得留在 `outfit_front` 压住手臂轮廓，也不得沿手臂切断。
    * **远景侧袖口内衬**：远景侧手臂位于 `outfit_back` 下方，内衬须按各体型手臂外缘分别裁齐，与手臂轮廓相接，不留空隙、不盖住手臂。
    * **领口**：领口开口内保持透明，清除会遮挡脖子的后领内壁时，只清除开口内部，领边与两侧领尖的深色描边必须完整保留。
    * **检查**：新增或修改服装后运行 `scripts/check-outfit-fit.mjs --src <目录> --closeups <证据目录>`，处理全部错误，并逐张查看两种体型、深浅两种肤色的近侧袖口、领口、远侧袖口 8 倍特写。`verify_and_composite.mjs` 的 `AUDIT PASS` 只表示图片格式、尺寸与透明度合格，不表示已对齐。
* **隐藏素体双臂预留（`hideBaseArms`）**：任意服装条目支持可选布尔字段 `hideBaseArms`（默认省略，等效 `false`）。当 `hideBaseArms === true` 时，渲染器使用完整的 `armMasks[bodyType]`（全画布宽度）对 `body` 执行 `destination-out` 擦除**双臂**，并跳过 `body_front_arm` 叠加，由服装自身绘制手臂（单层或双层服装均适用）。

1. **默认图层顺序（`!shoes.overOutfit`，由底到顶）**：

   ```
   0. headwear_back   (头饰后层，可选：后帽檐、后帽舌、垂带后段、花环后半圈)
   1. hair_back       (发型后层，可选：披肩长发后段、垂落马尾等位于肩背之后的头发)
   2. body            (素体：按 bodyType + skin 加载；若 outfit.hideBaseArms === true 且存在 armMasks，则用完整双臂遮罩以 destination-out 擦除双臂)
   3. shoes           (鞋子：按 bodyType + shoesId 加载，!shoes.overOutfit 时绘制于此)
   4. outfit_back     (服装后层，可选：裙摆/后袖/披风，按 body_a_back / body_b_back 加载；远景侧左臂保留在本层之后)
   5. body_front_arm  (素体近景侧右臂前景层：仅当存在 outfit_back 且 !outfit.hideBaseArms 且存在 armMasks 时，限定 x ∈ [0, frontMaxX) 由 body 与 armMasks[bodyType] 经 destination-in 提取后直接叠合)
   6. outfit_front    (服装前层：按 body_a / body_b 加载；单层服装直接绘制于此层)
   7. eyes            (眼睛/表情：从 shared/eyes 加载)
   8. hair_front      (发型前层：刘海、头顶、鬓角；未拆分的单层发型直接绘制于此层)
   9. headwear_front  (头饰前层：帽冠、前帽檐、正面饰品；未拆分的单层头饰直接绘制于此层)
   ```

2. **长筒靴特例（`shoes_over_outfit_ids` / `shoes.overOutfit === true`）**：

   * 当 `shoesId === "shoes_m2_riding_boots"`（深棕骑士长靴）时，将 `shoes` 移至 `outfit_front` 之后、`eyes` 之前绘制，避免裤腿或裙摆遮住高筒靴筒：

   ```
   0. headwear_back → 1. hair_back → 2. body (hideBaseArms 时擦除双臂) → 3. outfit_back → 4. body_front_arm (x < frontMaxX) → 5. outfit_front → 6. shoes → 7. eyes → 8. hair_front → 9. headwear_front
   ```

### 规则 B：闭顶帽发顶收束遮罩（Hat-Crown Hair Tucking）

为了让蓬松/刺猬发型（如 `hair_m5_mahogany_spiky`、`hair_m3_copper_wolf`）在不戴帽或佩戴发卡/花环/额头护目镜时保留完整动态轮廓，同时在佩戴**闭顶帽**时不出现发尖穿透帽顶，渲染器在叠加 `hair` 之前对 `closed_crown_hat_ids` 中的闭顶帽执行自动发顶收束：

* **闭顶帽清单（`closed_crown_hat_ids`）**：
  `headwear_f1_straw_hat`、`headwear_f4_lace_bonnet`、`headwear_m2_cowboy_straw`、`headwear_m3_bucket_hat`、`headwear_m5_deerstalker`

* **不触发遮罩的开放式头饰**：
  `headwear_f2_floral_wreath`（花环）、`headwear_f3_gingham_bow`（蝴蝶结发带）、`headwear_f5_cherry_clips`（樱桃发卡）、`headwear_m4_goggles`（额头护目镜）

* **美术包络约定（帽口安全区）**：所有发型在耳上后脑区域（`y < 295`）须贴合头骨外轮廓收顺（左后脑保持 `x >= 338`），不画向后横向飞出的炸毛，蓬松卷度与发尖留在刘海、头顶及耳下颈后区域，从而确保紧身闭顶帽（报童帽、猎鹿帽等）直接自然包覆，无需对帽外头发做水平硬切。

* **算法步骤（见 `reference_compositor/composite.ts` 与 `scripts/verify_and_composite.mjs`）**：

  * **可选精确覆写（`clip_poly`）**：若极端异形帽在 `manifest.json` 中配置了 `clip_poly`，直接对 `hair_front` 与 `hair_back` 执行 `destination-out` 裁切并清除 `y < 320` 内面积 `< 150 px` 的孤岛。

  * **默认通用收束（未配置 `clip_poly` 时启用）**：

    1. **帽体边界量测**：扫描 `headwear_front` 的 alpha 通道（阈值 `> 16`，覆盖抗锯齿边缘），记录每列顶底边界 `yTop[x]`、`yBot[x]`、帽体最左／最右列 `hatMinX`、`hatMaxX`，以及左右帽檐参考底高 `leftBrimBotY`（`[hatMinX, hatMinX + 4]` 内最大 `yBot`）与 `rightBrimBotY`（`[hatMaxX - 4, hatMaxX]` 内最大 `yBot`）。

    2. **帽檐外侧柔性向内压发（仅超出帽体宽度的侧边触发，零副作用）**：
       * 左侧扫描 `y <= leftBrimBotY + 4` 区域内头发（`alpha > 16`）最左列 `leftHairMinX`：若 `leftHairMinX >= hatMinX + 2`，左侧不形变；否则计算 `leftOverflow = min(28, (hatMinX + 2) - leftHairMinX)`（在 `832 × 1248` 原图与 `470 × 1020` 裁切空间同为 1:1 像素尺度）。右侧按 `y <= rightBrimBotY + 4` 内的 `rightHairMaxX > hatMaxX - 2` 镜像计算 `rightOverflow`。
       * 水平锚点限定在外侧发卷区，不进入面部刘海与眼区：左侧 `leftAnchorX = min(cropLeft + round(contentW × 0.42), hatMinX + 42)`，右侧 `rightAnchorX = max(cropLeft + round(contentW × 0.58), hatMaxX - 42)`（`470 × 1020` 下 `cropLeft = 0, contentW = 470`；`832 × 1248` 下 `cropLeft = 185, contentW = 470`）。
       * 垂直衰减：`y <= brimBotY` 压缩系数 `vy = 1`；`y ∈ (brimBotY, brimBotY + 44]` 经三次 smoothstep 从 `1` 平滑衰减至 `0`；`y > brimBotY + 44` 为 `0`（完整保留下方发尾蓬松度）。
       * 反向映射采样（预乘 Alpha 水平双线性插值）：在受影响行内，锚点与边缘之间线性压缩映射回原区（`dstMinX = leftHairMinX + vy × leftOverflow`；`x < dstMinX` 按 `sx = x - shift` 连续平移，使帽檐以下外扩波浪长发保持连续不断丝，帽檐以上自然落入透明区；右侧镜像），完整保留头发原有深色外描边，消除帽檐端点处的垂直断崖。

    3. **帽顶与凹腔清除**：仅在帽体自身覆盖的列范围内，清除帽顶轮廓上方（`y < yTop[x] + 4`）以及帽冠与帽舌／蝴蝶结之间凹腔（`470 × 1020` 下 `y < min(127, yBot[x])`，`832 × 1248` 下 `y < min(292, yBot[x])`）里的 `hair_front` / `hair_back` 像素；**不对帽体左右外部做水平硬切**，避免产生平切口。

    4. **浮岛清理**：对上方区域（`470 × 1020` 下 `y < 155`，`832 × 1248` 下 `y < 320`）做 8 连通域检测，清除裁切后残留的面积 `< 150 px` 的断连发尖孤岛。

### 规则 C：角色展示安全裁切框（UI 显示与头像裁剪）

* 角色主体全部位于 `x: [185, 655], y: [165, 1185]`（宽 `470 px` × 高 `1020 px`）安全区内。

* 游戏内立绘 UI 展示或导出头像时，可直接按安全框裁切渲染（例如半身立绘框 `x: [220, 610], y: [165, 700]`，全身立绘框 `x: [185, 655], y: [165, 1185]`）。

## 4. 表情差分规范（4 档情绪）

* 所有素体（`body_a`、`body_b` 各档肤色）的面部均为**纯空白（无眼、无眉、无嘴，仅保留鼻尖点）**。

* 每款 `shared/eyes` 均配置完整 4 档表情差分（登记在 `manifest.json` 的 `expressions` 字段中，体型 A/B、全部肤色与服装鞋子 100% 零偏移共用）：

  * `smile`（默认微笑）：`path` / `<id>.png` — 睁眼 + 温和闭口微笑。
  * `happy`（高兴）：`<id>_happy.png` — 亮眼微笑下眼睑 + 上扬眉 + 柔和腮红 + 开心张口笑。
  * `unhappy`（不高兴）：`<id>_unhappy.png` — 八字微蹙眉 + 略垂眸 + 委屈下撇嘴。
  * `angry`（生气）：`<id>_angry.png` — 倒八字怒眉 + 微眯锐利眼神 + 紧绷怒嘴。

* 渲染时直接按当前 `expression`（缺省为 `smile`）从 `eye.expressions[expression]` 加载对应 PNG 替换 `eyes` 图层即可，无需位移或额外合成步骤。