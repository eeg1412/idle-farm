# 风格规范与核对清单

新模型的风格以现有已认可 GLB 和生成它们的源码为准。下列规则是硬规则；任一项与参考不一致，审图结论为“不合格退回”，由模型所有者改源场景重新导出。

## 1. 已认可参考

| 类别 | 参考 GLB | 源码 |
| --- | --- | --- |
| 城镇建筑 | `public/art/estate-live/{operations,tasks,merchant,merchant-closed,orders,research,warehouse}.glb` | `assets/source/art/estate-ink/scenes/civic.mjs` |
| 生产建筑 | `public/art/estate-live/{field,livestock,fish,mine}.glb` | `scenes/rural.mjs` |
| 加工建筑 | `public/art/estate-live/{processing,refining}.glb` | `scenes/industry.mjs` |
| 建筑动件 | `public/art/estate-live/motion/*.glb` | `assets/source/art/estate-ink/motion/*.mjs` |
| 人物 | `public/art/estate-live-managers/*.glb`（12 个角色 × 女／男） | `assets/source/art/estate-managers/*.mjs` |

每张任务卡写明本次对照的参考文件（至少一份同类建筑或同角色），审图只按任务卡指定参考判定。

## 2. 硬规则

### 2.1 调色板

- 建筑命名材质（`scripts/estate-ink-kit.mjs:4-10`）：

  | 名称 | 色值 | 名称 | 色值 | 名称 | 色值 |
  | --- | --- | --- | --- | --- | --- |
  | grass | `#819346` | path | `#bb955a` | wood | `#a26b3c` |
  | darkwood | `#65412d` | cream | `#e3c18b` | stone | `#999180` |
  | roof | `#ba6940` | blue | `#4d7c88` | teal | `#608c80` |
  | slate | `#637278` | plum | `#856f87` | white | `#ece0c4` |
  | gold | `#d3a246` | brick | `#9e5c48` | iron | `#7c7a70` |
  | green | `#6c8870` | water | `#69a2a0` | deepwater | `#397e8b` |
  | window | `#536c72` | dark | `#49362e` | rust | `#a96442` |

- 场景局部色：沿用现有场景常量，例如 `rural.mjs:6-20`（oak `#976039`、bark `#70462f`、ochre `#dca24b`、moss `#659644`、leaf `#7aad4e`、fern `#466e37`、wheat `#e5ac36`、hay `#eabb5b`、soil `#8c5530`、darkSoil `#78432b`、coral `#e87f97`、pink `#f2a9b1`、ivory `#f4e1b8`、barnRed `#b8503f`、barnDarkRed `#8e3c34`）。新增局部色必须在任务卡列出色值与用途，并与参考并排审过；需要木板／砌石／灰泥纹理的新色值，必须加入 `timber`／`masonry`／`stucco` 集合（`estate-ink-kit.mjs:52-58`），否则导出为纯色块。
- 人物共用色（`assets/source/art/estate-managers/model.mjs:3-7`）：ink `#252331`、cream `#f3e2c6`、paper `#ffedd9`、gold `#e8ae62`、darkWood `#4d3440`。阴影色 = 本色向 ink 混 0.28，亮色 = 本色向 paper 混 0.24（`model.mjs:18-19`）。角色色板只在 `profiles-*.mjs` 的 `skin`／`hair`／`hairLight`／`cloth`／`trim`／`accent`／`hatColor`／`eye` 字段中定义。

### 2.2 明暗阶数

- 建筑纹理：每种像素材质由 `ramps` 展开为 5 阶离散色（`boulder`、`slate` 为 7 阶）（`scripts/estate-pixel-materials.mjs:356-374`），不插值渐变。
- GLB 导出默认 `albedo: true`（`scripts/estate-live-glb.mjs:85`），纹理只存固有色与色阶；受光明暗由运行时平行光与环境色计算（`src/view/estate-live-scene.js:133-144`），不在纹理里烘焙阳光方向。
- 人物：导出传 `litByScene: true`（`scripts/export-estate-live-managers.mjs:30`），`loft` 各面用同一本色（`model.mjs:43-50`）；明暗层次只来自显式的 `darken`／`lighten` 色块与场景光。

### 2.3 描边

- 不使用后处理描边或反向外壳描边。轮廓靠深色几何件：建筑屋檐与山墙边的 `darkwood` 梁（`estate-ink-kit.mjs:235`、`:240`）、门窗框（`:423`、`:433`）、场景中的深色压条（例如 `civic.mjs:6` 的 shadow `#503624`）；人物用 `outline()` 沿点链放 `beam`（`model.mjs:29-31`），鞋底用 ink 色（`model.mjs:65`）。
- 建筑开口、檐口、门窗必须有深色框件；人物衣缘、帽沿、披肩边必须有 trim 色压边。

### 2.4 像素密度与采样

- 建筑与铺面纹理 26 像素／单位（`estate-ink-kit.mjs:35`、`:416`）；短于 0.095 的面为纯色（`:161`）。
- 图集大小：建筑主体默认 1024×4096（`estate-ink-kit.mjs:82`），门扇 128×256（`export-estate-live-buildings.mjs:38`），动件 512×1024（`export-estate-live-motion.mjs:22`），人物 256×1024（`export-estate-live-managers.mjs:31`）。
- 采样器一律最近邻（`estate-live-glb.mjs:133-136`）。不使用外部贴图、法线贴图文件或写实照片纹理。

### 2.5 相机

- 正交；俯仰 `pitch = 0.46` 弧度（约 26.4°），偏航 `yaws` 左 -0.5／右 0.5，画幅 536×320（`assets/source/art/estate-ink/manifest.json`：`pitch`、`yaws`、`canvas`）。
- 格子化大地图（2026-11-29 起）：运行时为等距正交相机，偏航 45°（叠加元素朝向 dir×90°）、俯角 30°，地面格子屏幕上为 2:1 菱形。新模型审图截图使用该相机的四个朝向；旧 manifest 相机只用于复核现有模型的历史审图。
- 审图截图使用 manifest 相机参数。

### 2.6 比例与尺度

- 现有建筑单位按米：人物运行时统一缩放到 1.76 单位高（`src/view/estate-manager-roaming.js:8`、`:216`），建筑场景地块约 9.8×5.8 单位（`rural.mjs:157`）。
- 格子化新模型 1 格 = 3.2 个 ink 单位：2×2 格生产建筑与住房 = 6.4×6.4 单位，管理建筑 3×3 格 = 9.6×9.6 单位，1×1 格道路与装饰 = 3.2×3.2 单位；全部模型同一比例渲染，运行时不对单个模型缩放；人物仍为 1.76 单位高。
- 造型：矮胖 Q 版、圆润、轮廓一眼可认（素材清单 1.2）；人物约 2.6 头身（按 `model.mjs` 坐标推算：脚底 0.012，下巴 3.05，头顶 4.97；未经审图核对）。

### 2.7 面数档位

- 格子化新模型：生产建筑 ≤ 3,000、管理建筑 ≤ 4,000、住房五级合计 ≤ 2,500、道路与装饰 ≤ 600 三角面（素材清单 1.1）。
- 现有建筑、动件、人物的面数档位：未统计（待确认：人物与动件的上限）。

### 2.8 材质参数

- `MASK` 透明、阈值 0.5、双面、金属度 0、粗糙度 1（`estate-live-glb.mjs:69-80`）；只有烟雾类动件用 `unlit`（`export-estate-live-motion.mjs:66`）。

## 3. 风格核对清单

审图报告逐项填写“符合／不符合／缺证据”，并给出证据图本地路径与 sha256：

1. 参考：本次对照的参考 GLB 已在任务卡写明，并在同一相机、同一光照下与新模型并排截图。
2. 调色板：所用颜色全部来自 2.1 的命名材质、场景常量或任务卡列出的新增色；没有饱和度或明度明显跳出参考的色块。
3. 色阶：纹理为离散色阶，无平滑渐变、无烘焙阳光高光。
4. 描边：开口、檐口、衣缘有深色框件或 trim 压边，粗细与参考同级。
5. 像素密度：缩放到相同屏幕尺寸时，纹理像素块大小与参考一致；最近邻采样，无模糊。
6. 相机：格子化新模型截图使用大地图等距相机（偏航 45°＋dir×90°、俯角 30°、正交），四个朝向各一张；复核旧模型历史审图时使用 manifest 相机。
7. 尺度：格子模型按 1 格 = 3 单位占满且不越出占地；与 1.76 单位人物、相邻参考建筑并排时比例符合任务卡。
8. 轮廓：130px 缩小截图中用途可辨，轮廓闭合。
9. 面数：三角面数不超过 2.7 的档位，报告写出实际数值。
10. 材质参数：符合 2.8；无外部贴图引用。
11. 人物另核：头身比、肩宽、男女差异与参考一致；与 `public/art/managers/portraits/<role>/` 立绘的发型、发色、服装、配件一致（见 [人物工作流](characters.md)）。
