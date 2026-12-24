# 独栋单间（studioCabin）进入室内加载背景插画审阅

2026-12-24 · `studioCabin-portrait`、`studioCabin-landscape`

## 1. 审阅范围与已认可参考

- **审阅对象与用途**：新增房屋装饰建筑「独栋单间（`studioCabin`）」进入三维室内场景时的竖版／横版全屏加载背景插画（共 2 套，含 2 张无损源图 PNG 与 2 张发布图 WebP）。
- **已认可画风参考**：[villa-landscape.webp](../../public/art/loading/houses/villa-landscape.webp)（来自 [2026-12-21 房屋加载背景审阅](2026-12-21-house-bubble-and-loading-art.md)，手绘田园绘本暖光水彩线稿体系），同时作为防模板雷同对照基准。
- **已认可尺寸与编码规格**：沿用 [2026-12-21 房屋加载背景审阅](2026-12-21-house-bubble-and-loading-art.md) 中房屋加载背景规格：
  - 源图 PNG 保存于 `assets/source/art/loading/houses/studioCabin-{portrait,landscape}.png`（竖版 `832×1248`、横版 `1344×756`，3 通道 RGB 无损）；
  - 发布图 WebP 保存于 `public/art/loading/houses/studioCabin-{portrait,landscape}.webp`（竖版 `1024×1536`、横版 `2048×1152`，3 通道 RGB，WebP 质量 `82`）。
- **建筑冻结外观基准**：单层紧凑原木灰泥小屋、松林绿双坡瓦顶、左侧石砌烟囱、居中木柱挑檐前廊、双开 `2×2` 木格玻璃木门、门廊暖光双壁灯、窗台花箱、低矮蜂蜜木栅栏与门柱灯、庭院花圃与围栏外松树／橡树。

## 2. 原图来源与修订记录

1. **生成来源**：现行竖版与横版原稿均由绘图工具（Nano Banana）独立绘制为整幅场景插画，非程序绘制、非三维场景截图。
2. **退回与修订记录**：
   - 初版横版稿因与 `villa-landscape` 构图雷同已退回；
   - 现行横版稿 `studio_cabin_landscape_1798079563111.jpg` 以现行竖版稿 `studio_cabin_portrait_1798079501908.jpg` 为唯一同建筑参考原创重绘，经并排核验与 `villa-landscape` 无模板复用。
3. **归档与发布转换**：
   - 竖版原稿 `832×1248`（精确 `2:3`）无损转存为 PNG 归档，等比放大至 `1024×1536`（放大倍率 `1.2308×`，无画面裁切）并编码为 WebP（质量 `82`）；
   - 横版原稿 `1344×756`（精确 `16:9`）无损转存为 PNG 归档，等比放大至 `2048×1152`（放大倍率 `1.5238×`，无画面裁切）并编码为 WebP（质量 `82`）。

## 3. 技术核验数据

已对落盘的 2 张源图 PNG 与 2 张发布图 WebP 执行独立字节数、SHA-256 与像素元数据读取，结果与归档导出所有者提供的校验清单完全一致（原稿 JPEG 字节数与 SHA-256 依据归档导出所有者登记记录，本次未读取工作区外原始 JPEG 文件）。

| 名称 | 原始 JPEG 登记（尺寸 / 大小 / SHA-256） | 源图 PNG 实测（路径 / 尺寸 / 通道 / 大小 / SHA-256） | 发布图 WebP 实测（路径 / 尺寸 / 通道 / 大小 / SHA-256） |
| --- | --- | --- | --- |
| `studioCabin-portrait` | `studio_cabin_portrait_1798079501908.jpg`<br>832×1248 · 1,071,771 B<br>`265954b196c5a029d0e8087de6d71953c2aa7e3d8f30136c70e502857d899cc2` | `assets/source/art/loading/houses/studioCabin-portrait.png`<br>832×1248 · RGB (`ch=3, alpha=false`) · 2,763,135 B<br>`1287469ad749579544e40098ae1d6b7fae85a9cb3167b4b8a07d64ed446e979b` | `public/art/loading/houses/studioCabin-portrait.webp`<br>1024×1536 · RGB (`ch=3, alpha=false`) · 300,742 B<br>`e033445c1a60f87603c02ff6133864e24ba0c0cf726a0d3dbeb911ec57457edc` |
| `studioCabin-landscape` | `studio_cabin_landscape_1798079563111.jpg`<br>1344×756 · 1,058,830 B<br>`d49dffc1201d2faf2b8e5deda3edff64c25af638d32387c09e5c84213b76f35e` | `assets/source/art/loading/houses/studioCabin-landscape.png`<br>1344×756 · RGB (`ch=3, alpha=false`) · 2,682,565 B<br>`97f905419145e4b23f07fff031489baa50405d7a17a082c3381387b8d6802500` | `public/art/loading/houses/studioCabin-landscape.webp`<br>2048×1152 · RGB (`ch=3, alpha=false`) · 353,456 B<br>`ccad431f4d9bca7179ce70ff3a1f8f15b602647595a2a542de48535c2973b0fd` |

## 4. 视觉审阅记录

已直接高分辨率目视打开并逐对核查 [studioCabin-portrait.png](../../assets/source/art/loading/houses/studioCabin-portrait.png)、[studioCabin-landscape.png](../../assets/source/art/loading/houses/studioCabin-landscape.png)、[studioCabin-portrait.webp](../../public/art/loading/houses/studioCabin-portrait.webp)、[studioCabin-landscape.webp](../../public/art/loading/houses/studioCabin-landscape.webp) 以及画风参考图 [villa-landscape.webp](../../public/art/loading/houses/villa-landscape.webp)。本次静态审阅未生成额外本地合成证据图。

### 4.1 画风一致性与原创构图核验

- **画风统一**：`studioCabin` 竖版与横版均采用柔和深棕手绘勾线、水彩层叠明暗与暖金色午后日光，与 `villa-landscape.webp` 属于同一绘本插画体系，未出现三维渲染硬边、像素块或程序矢量质感。
- **与 `villa-landscape.webp` 无模板雷同**：
  - `villa-landscape.webp` 主体位于画面右半区、左后方为开阔远山草丘，建筑为红陶瓦白墙乡间小屋、单开拱顶木门、右侧无三角山墙挑檐前廊、白色矮木栅栏、左右紫藤木架与分岔石路；
  - `studioCabin-landscape` 主体居中（正面略朝右的 3/4 视角），背景为贴近院落的松树、橡树与挂果树林地，建筑为松林绿瓦单层原木灰泥小屋、居中人字形木桁架前廊、双开木格玻璃木门、石基蜂蜜木栅栏与正面直入石板小径，两图构图、地形、建筑形态与庭院陈设完全独立。

### 4.2 建筑特征与冻结规格逐项核对

| 核对项 | 冻结规格要求 | 竖版 (`studioCabin-portrait`) 实见 | 横版 (`studioCabin-landscape`) 实见 | 判定 |
| --- | --- | --- | --- | --- |
| 建筑体量与外墙 | 单层紧凑原木灰泥小屋 | 单层紧凑体量，米白灰泥上墙、水平原木下护墙与外露木柱框梁 | 与竖版同体量、同墙面分段与木构框架 | 符合 |
| 屋顶 | 松林绿双坡瓦顶 | 松林绿瓦片双坡顶，带细微青苔点缀，前廊垂直交接同色瓦顶 | 与竖版同色瓦片、坡度与前廊屋顶交接 | 符合 |
| 烟囱 | 左侧石砌烟囱 | 屋顶左侧立有浅褐石砌烟囱，顶部飘出轻烟 | 同位置、同砌筑纹理石砌烟囱与轻烟 | 符合 |
| 前廊 | 居中木柱挑檐前廊 | 正立面居中人字形木桁架挑檐前廊、弧形斜撑木柱、两侧原木护栏与三级木台阶 | 与竖版同结构前廊、护栏与三级木台阶 | 符合 |
| 入户大门 | 双开 `2×2` 木格玻璃木门 | 前廊正中双开木门，每扇上半部为 `2×2` 透暖光木格玻璃、下半部为木板并带对称拉手与铁艺合页 | 与竖版完全一致的双开 `2×2` 木格玻璃木门 | 符合 |
| 门廊壁灯 | 门廊暖光双壁灯 | 双开门左右墙面各悬 1 盏点亮的暖光黑色铁艺壁灯 | 同位置对称双暖光铁艺壁灯 | 符合 |
| 窗户与花箱 | 窗台花箱 | 左山墙 1 扇带花箱格子窗（上方带山墙小方窗）、前廊左墙 1 扇格子窗及垂挂花篮、前廊右侧 1 扇带花箱格子窗 | 开窗位置、格数、窗台花箱与廊柱吊篮均与竖版一一对应 | 符合 |
| 围栏与门柱灯 | 低矮蜂蜜木栅栏与门柱灯 | 矮石基托起蜂蜜色竖条木栅栏，入口双粗木门柱各配 1 盏点亮暖光顶灯，左扇院门向院内敞开 | 同材质矮石基蜂蜜木栅栏、双顶灯门柱、敞开左扇院门，并向左右完整延展 | 符合 |
| 庭院与周围林木 | 庭院花圃与围栏外松树／橡树 | 院内木框花圃与花草，围栏外左侧橡树、右后方针叶松树与右侧挂果小树 | 与竖版同建筑周边植被，并向左右延展出更多木框花圃及两侧橡树、针叶松林 | 符合 |

### 4.3 构图留白与 WebP 压缩质量核验

- **横版留白（`studioCabin-landscape`）**：
  - 顶部标题区：屋顶上方至画面顶沿为开阔浅蓝与暖金渐变天空及柔和淡云，中央无枝叶或前景遮挡，仅左右两侧边缘为橡树树冠；
  - 底部进度条区：底部居中为铺向画面底沿的石板小径，两侧为低矮草地、石基木栅栏前缘与花卉，进度条不遮挡建筑主体与入户大门。
- **竖版留白（`studioCabin-portrait`）**：
  - 顶部标题区：画面顶部正中央保持开阔的浅蓝天空与低对比度淡云留白；顶部最上方左右两角分别垂挂前景紫藤枝叶与紫色花穗（左上与右上对称呈景框状，垂挂范围位于画面上部三分之一以内的左右两侧边角区域），构成角落轻微装饰。若标题居中排版则落在正中天空留白区，若顶部左右角存在界面元素或超宽标题则与紫藤枝叶重叠（具体叠层可读性以运行态实景预览核验为准）；
  - 底部进度条区：底部居中为连续暖灰褐色石板小径，两侧为低矮雏菊与薰衣草花草，进度条落位区域画面平稳、不遮挡门廊与主体建筑。
- **WebP 压缩质量对比（`quality: 82`）**：
  - 逐对对比竖版、横版的 PNG 源图与 WebP 发布图，天空渐变未见明显色带，深棕勾线、瓦片纹理、双开 `2×2` 玻璃门格、壁灯高光、木栅栏竖条与花圃叶片边缘均保持清晰，无明显块效应、振铃伪影或糊化。

## 5. 审阅结论与验证边界

### 5.1 静态审阅结论

| 资源 | 审阅结论 | 结论适用范围 |
| --- | --- | --- |
| `assets/source/art/loading/houses/studioCabin-portrait.png` | **通过** | 静态原图画风、原创性、建筑规格匹配度、构图留白、尺寸（`832×1248`）与 RGB 格式 |
| `public/art/loading/houses/studioCabin-portrait.webp` | **通过** | 静态发布图等比缩放、尺寸（`1024×1536`）、RGB 格式、WebP 质量 `82` 视觉保真度 |
| `assets/source/art/loading/houses/studioCabin-landscape.png` | **通过** | 静态原图画风、与 `villa-landscape` 无雷同、与竖版同建筑一致性、构图留白、尺寸（`1344×756`）与 RGB 格式 |
| `public/art/loading/houses/studioCabin-landscape.webp` | **通过** | 静态发布图等比缩放、尺寸（`2048×1152`）、RGB 格式、WebP 质量 `82` 视觉保真度 |

### 5.2 未验证项与待确认项

以下项目本次均**未执行**，不纳入上述通过范围：

- **室外 `7×7` 三维模型 6 视角离屏抽帧审图**：未验证（本次用户明确要求不测试、不构建）。
- **运行态加载画面实景预览**（含横竖屏铺满裁切、顶部标题与竖版两角紫藤枝叶的实际叠层效果、底部进度条对比度）：未验证（本次用户明确要求不测试、不构建）。
- **`npm run art:check`**：未验证（本次用户明确要求不测试、不构建）。
- **`npm test`**：未验证（本次用户明确要求不测试、不构建）。
- **`npm run build`**：未验证（本次用户明确要求不测试、不构建）。
- **用户最终认可**：待确认（静态审图通过不替代用户最终认可）。

### 5.3 复查触发条件

以下任一情形发生时须重新审阅：
1. `studioCabin-portrait` 或 `studioCabin-landscape` 任意源图版本重新生成、局部重绘或替换；
2. WebP 导出目标尺寸、裁切策略（`fit`）或压缩质量参数调整；
3. 运行态加载界面实景预览中发现竖版顶部两角紫藤枝叶与界面文字重叠影响可读性而触发构图修订。
