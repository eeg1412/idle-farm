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
    │   ├── body/
    │   ├── outfit/{feminine,masculine}/
    │   └── shoes/{feminine,masculine}/
    └── body_b/                           # 体型 B 专属
        ├── body/
        ├── outfit/{feminine,masculine}/
        └── shoes/{feminine,masculine}/

public/manor-owner/                       # 像素化并裁切压缩后的运行时 WebP 资产（由 scripts/export-manor-owner.mjs --src <目录> 导出）
src/content/manor-owner.json              # 运行时清单与渲染规则配置（由导出脚本生成）
```

## 3. 核心拼接规则（Rendering Rules）

### 规则 A：坐标对齐与图层 Z-Order

所有图层均在 `(0, 0)` 原点直接 `source-over` 叠加，无需任何位移或缩放。`headwear_back` 与 `hair_back` 为**可选后层**（对应条目在 `manifest.json` 中配置了 `back_path` 时加载，未配置则跳过，完全兼容单层资源）。

1. **默认图层顺序（由底到顶）**：

   ```
   0. headwear_back   (头饰后层，可选：后帽檐、后帽舌、垂带后段、花环后半圈)
   1. hair_back       (发型后层，可选：披肩长发后段、垂落马尾等位于肩背之后的头发)
   2. body            (素体：按玩家所选 bodyType + skinTone 加载)
   3. shoes           (鞋子：按 bodyType + shoesId 加载)
   4. outfit          (服装：按 bodyType + outfitId 加载)
   5. eyes            (眼睛/默认表情：从 shared/eyes 加载)
   6. hair_front      (发型前层：刘海、头顶、鬓角；未拆分的单层发型直接绘制于此层)
   7. headwear_front  (头饰前层：帽冠、前帽檐、正面饰品；未拆分的单层头饰直接绘制于此层)
   ```

2. **长筒靴特例（`shoes_over_outfit_ids`）**：

   * 当 `shoesId === "shoes_m2_riding_boots"`（深棕骑士长靴）时，需要将 `shoes` 提到 `outfit` 之上，避免长裤裤腿盖住高筒靴筒：

   ```
   0. headwear_back → 1. hair_back → 2. body → 3. outfit → 4. shoes → 5. eyes → 6. hair_front → 7. headwear_front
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

    1. 仅扫描 `headwear_front` 的 alpha 通道（阈值 `> 16`，覆盖抗锯齿边缘），仅在帽体自身覆盖的列范围内，清除帽顶轮廓上方（`y < yTop[x] + 4`）以及帽冠与帽舌/蝴蝶结之间 `y < 292` 内凹空隙（`y < min(292, yBot[x])`）里的 `hair_front` / `hair_back` 像素；**不对帽体左右外部做水平硬切**，避免产生平切口。

    2. 对 `y < 320` 区域做 8 连通域检测，清除裁切后残留的面积 `< 150 px` 的断连发尖孤岛。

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