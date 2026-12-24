# 独栋单间购屋与安家课程 4 项支线任务图标审阅

2026-12-24 · `firstHouseBuild` / `firstHouseSurface` / `firstHouseFurnish` / `firstHouseComplete`

## 1. 审阅范围、消费路径与已认可参考

- **审阅对象（4 项房屋支线任务图标）**：
  - `firstHouseBuild`（购置小屋）：[firstHouseBuild.webp](../../public/ui-icons/objectives/firstHouseBuild.webp)
  - `firstHouseSurface`（焕新内饰）：[firstHouseSurface.webp](../../public/ui-icons/objectives/firstHouseSurface.webp)
  - `firstHouseFurnish`（置办家具）：[firstHouseFurnish.webp](../../public/ui-icons/objectives/firstHouseFurnish.webp)
  - `firstHouseComplete`（温馨新家）：[firstHouseComplete.webp](../../public/ui-icons/objectives/firstHouseComplete.webp)
- **原生透明源图（2×2 布局）**：[house-objectives.png](../../assets/source/ui-icons/raw/house-objectives.png)（1024×1024 RGBA PNG，四格对应左上 `firstHouseBuild`、右上 `firstHouseSurface`、左下 `firstHouseFurnish`、右下 `firstHouseComplete`）。
- **已认可画风参考**：[firstShopBuild.webp](../../public/ui-icons/objectives/firstShopBuild.webp)（96×96 RGBA WebP，暖木与奶油色等距像素建筑风格，暖深棕封闭外轮廓与离散像素明暗）。
- **运行时资产链核对**：
  - [management-pages.ts](../../src/view/management-pages.ts#L784-L789) 已将 `firstHouseBuild`、`firstHouseSurface`、`firstHouseFurnish`、`firstHouseComplete` 映射为 `objectives/<id>` 并汇入 `objectiveIconKeys`，由 [canvas-ui.ts](../../src/view/canvas-ui.ts#L61) 统一登记加载。
  - [game.ts](../../src/locales/zh-CN/game.ts#L163-L185) 对应 4 项支线任务标题与条件，任务页通过 `entry.feature(taskArt[goal.id], ..., { ratio: 0.32 })` 渲染任务卡片主图，大地图任务气泡同步复用该图标。
- **溯源缺口（待确认）**：仓库 `assets/source/ui-icons/` 目录中当前未见 `house-objectives` 对应的独立提示词文本文件与批量导出脚本登记项，源图生成提示词全文及 96×96 WebP 导出缩放／压缩参数标注为「待确认」。

## 2. 技术与像素核验数据

### 2.1 文件元数据、哈希与透明通道统计

| 对象 / ID | 路径 | 格式与尺寸 | 体积 (bytes) | 非零外沿像素 (`borderNonZero`) | 有效包围盒 (`a>16`) | 四周留白 (左/右/上/下 px) | 全不透明占比 (`a=255 / a>0`) | 中性亮色半透明残边 (`16<a<240, luma>180, chroma<30`) | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 参考：`firstShopBuild` | `public/ui-icons/objectives/firstShopBuild.webp` | WebP 96×96 RGBA | 5,246 | 0 | `[6,4,89,91]` (84×88) | 6 / 6 / 4 / 4 | 82.2% (4,578 / 5,569) | 0 | `cf567e5a17ec20eec1e0d8fae92b3d53b297fcd43c1646e753c95be0b3e26b5d` |
| 源图：`house-objectives` | `assets/source/ui-icons/raw/house-objectives.png` | PNG 1024×1024 RGBA | 1,754,970 | 0 | `[30,60,986,976]` (957×917) | 30 / 37 / 60 / 47 | 95.6% (`a>=250`: 383,627 / 401,365) | 0 | `760a8044093fe4d0c822aa2abb15814a83c74a11874a150198e78ad087300219` |
| `firstHouseBuild` | `public/ui-icons/objectives/firstHouseBuild.webp` | WebP 96×96 RGBA | 3,162 | 0 | `[7,6,88,89]` (82×84) | 7 / 7 / 6 / 6 | 81.7% (4,243 / 5,191) | 0 | `a6fa438b1d3b31648851698721fb5ce1db7db01c558e693ebf9f1996d025912d` |
| `firstHouseSurface` | `public/ui-icons/objectives/firstHouseSurface.webp` | WebP 96×96 RGBA | 3,858 | 0 | `[8,6,86,89]` (79×84) | 8 / 9 / 6 / 6 | 62.9% (2,883 / 4,580) | 0 | `c641da9034589dcea24fbb7fdb7bc0c8773b60406917295852442ed56ff45cd2` |
| `firstHouseFurnish` | `public/ui-icons/objectives/firstHouseFurnish.webp` | WebP 96×96 RGBA | 3,334 | 0 | `[7,6,88,89]` (82×84) | 7 / 7 / 6 / 6 | 66.2% (2,411 / 3,641) | 0 | `e1d2623ea030400aacba3710463eb190b7880ec6134bcb6a18c549b74fb9e7d1` |
| `firstHouseComplete` | `public/ui-icons/objectives/firstHouseComplete.webp` | WebP 96×96 RGBA | 3,646 | 0 | `[6,8,89,86]` (84×79) | 6 / 6 / 8 / 9 | 76.7% (3,701 / 4,828) | 0 | `0470802f1ff9ef45e0d67158f9e34d82bea7c1083d7176f139e153faa86e5d51` |

### 2.2 源图 2×2 格间隔离与极低 Alpha 噪点核查

- **象限严格隔离**：源图 `house-objectives.png` 四角 Alpha 为 `[0, 0, 0, 0]`；水平中线带 `y ∈ [508..515]` 与垂直中线带 `x ∈ [508..515]` 内非零 Alpha 像素数均为 `0`，四格之间无跨格粘连、无网格线与文字污染。
- **单格包围盒（相对各自 512×512 象限）**：
  - 左上格 `firstHouseBuild`：`[57..462, 60..472]`（406×413，四边留白 57 / 49 / 60 / 39 px）
  - 右上格 `firstHouseSurface`：`[66..440, 63..464]`（375×402，四边留白 66 / 71 / 63 / 47 px）
  - 左下格 `firstHouseFurnish`：`[30..458, 14..462]`（429×449，四边留白 30 / 53 / 14 / 49 px）
  - 右下格 `firstHouseComplete`：`[36..474, 51..464]`（439×414，四边留白 36 / 37 / 51 / 47 px）
- **半透明边缘与孤立像素说明**：
  - 源图 `house-objectives.png` 中 8-邻域全为透明的孤立非零像素共 150 个，最大 Alpha 值为 `3`（`a > 8` 的孤立像素为 `0`），正常合成不可见。
  - `firstHouseBuild.webp`、`firstHouseSurface.webp`、`firstHouseFurnish.webp` 三张成品均无孤立非零像素，且 `16 < a < 240, luma > 180` 像素数为 `0`。
  - `firstHouseComplete.webp` 中 `16 < a < 240, luma > 180` 的 54 个像素色度均满足 `chroma >= 30`（暖金色 `#ffd278` 附近），对应小屋周围的金色四角星庆祝闪光，中性白晕像素数（`chroma < 30`）为 `0`；检出的 2 个孤立像素 Alpha 均为 `1`（`1/255`），正常合成不可见。

## 3. 逐项视觉审阅与本地对照证据

已直接打开并查看 1 张风格参考（`firstShopBuild.webp`）、1 张 1024×1024 源图（`house-objectives.png`）、4 张 96×96 发布 WebP，以及本地合成的多底色多尺寸对照证据图（**证据图仅本地保存，不提交仓库**）：

- **本地多底色与多尺寸对照证据图（证据图仅本地保存）**：`C:/Users/eb231/.gemini/antigravity/brain/8afc8e43-da48-402f-afe3-372208172867/scratch/house-objectives-review-proof.png`（SHA-256: `7066e1e803656b531e6e5f3f844d62ca5aadc1e57ebb57f1764b9cde5591ec14`）。合成方法：横向并排 5 列（`firstShopBuild` 参考与 4 张新增房屋任务图标），第 1 行为深灰底 `#181c24` 上 `192×192`（2× 最近邻），第 2 行为暖米白底 `#fff9ee` 上 `192×192`（2× 最近邻），第 3 行为暖沙底 `#f6e9d0` 上 `96×96`、`48×48`、`36×36` 并排预览。新环境复现时读取该 5 张发布 WebP 按相同布局合成并核对 SHA-256；不一致时以新生成版本重新审阅。

### 3.1 风格一致性（对照 `firstShopBuild.webp`）

- **视角与轮廓**：4 张图标均采用与 `firstShopBuild.webp` 一致的等距视角、暖深棕色闭合外轮廓与清晰像素阶梯边缘，无拟真柔光渐变、无照片滤镜质感、无过度粗块抹平细节。
- **色彩与体量**：暖木梁柱、奶油灰泥墙面与低饱和灰绿／灰蓝辅色与现有任务图标色系一致；4 张成品在 96×96 画布中的主体跨度为 `79–84 px`（高 `79–84 px`），与 `firstShopBuild.webp`（84×88 px）视觉体量对齐，四周均保留 `6–9 px` 安全留白。

### 3.2 题材贴合度与小尺寸可读性（逐 ID 核对）

| ID | 审阅要点与视觉事实 | 96×96 / 48×48 / 36×36 可读性 | 静态审图结论 |
| --- | --- | --- | --- |
| `firstHouseBuild` | 绿瓦人字坡顶独栋单间木屋，带砖砌烟囱、木构山墙、奶油粉墙与竖条木护墙、石质角柱基座及绑有红丝带结的双开木门，与「购置小屋」及参考图 `firstShopBuild` 的开业红丝带语汇呼应。 | 96px 下瓦片纹理、红丝带与烟囱细节清楚；48px 与 36px 下绿顶小屋与红色蝴蝶结仍可一眼识别。 | 通过 |
| `firstHouseSurface` | 等距剖面墙板（鼠尾草绿木护墙＋奶油白上墙）、2×2 奶白地砖样板、沾有鼠尾草绿漆的木柄滚筒刷与开口金属漆桶，精准对应「焕新内饰」；滚筒金属支架弯折处内侧透底干净。 | 96px 与 48px 下墙面、地砖与滚筒刷分层清晰；36px 下墙板＋地砖＋绿色滚筒的装修组合轮廓保持清楚。 | 通过 |
| `firstHouseFurnish` | 暖木床架配蓝白格纹被单与米白枕头的单人床、带四眼灶头与橙铜煎锅的燃气灶烤箱、上方悬垂的暖光木框方顶灯，三件主体间距充足无重叠，精准对应「置办家具」。 | 96px 与 48px 下床铺蓝格、灶具与亮灯吊灯均清晰可辨；36px 下三件独立轮廓仍无粘连。 | 通过 |
| `firstHouseComplete` | 同款绿瓦独栋木屋转为入住亮灯状态：窗格与敞开木门透出暖黄室内灯光、门侧墙灯点亮，四周环绕三枚冷银蓝五角星铂金币与金色四角星光点（星形币面简化适配小尺寸辨识，与暖金普通金币色彩区隔明确），与 `firstHouseBuild` 形成建房前后对照，精准对应「温馨新家」。 | 96px 与 48px 下暖光门窗、门灯与三枚冷银铂金币辨识度高；36px 下亮灯绿顶小屋与两侧银币剪影清晰。 | 通过 |

### 3.3 透明底与边缘质量

- 在深底 `#181c24` 与浅底 `#fff9ee`、`#f6e9d0` 的 2× 最近邻放大对照下，4 张成品外轮廓均闭合完整，无白边、无灰雾、无锯齿残缺、无边缘裁切、无可见半透明杂点；`firstHouseSurface.webp` 滚筒架缝隙与 `firstHouseFurnish.webp` 三件家具间的负空间均严格透明。

## 4. 分类结论与未验证边界

| 维度 | 状态 | 范围与说明 |
| --- | --- | --- |
| 原生透明源图（`house-objectives.png`） | **通过** | 静态图像画风、2×2 象限隔离、透明通道完整度与题材准确性全部达标。 |
| 4 张 96×96 发布成品（`firstHouseBuild` / `firstHouseSurface` / `firstHouseFurnish` / `firstHouseComplete`） | **通过** | 静态图像风格一致性、题材贴合度、透明边缘质量与 96/48/36px 多底色可读性全部达标；静态源码 `src/view/management-pages.ts` 与 `src/view/canvas-ui.ts` 消费键对应正确。 |
| 源图提示词与导出脚本登记 | **待确认** | 仓库尚未收录 `house-objectives` 的独立提示词文本与导出脚本参数登记。 |
| 运行界面实机预览 | **未验证** | 本次独立审图未启动浏览器或预览脚本，任务页卡片与大地图任务气泡的实际渲染表现尚未验证。 |
| `npm run art:check`、`npm test`、`npm run build` | **未验证** | 依据当前未授权测试、检查与构建的约束，上述命令均未执行，待全部交付齐备后由 PM 统一执行最终构建核验。 |
| 用户最终认可 | **待确认** | 内部静态审图通过不代替用户最终确认。 |

- **复查触发条件**：源图重绘、象限裁切或缩放／WebP 压缩参数变更、或任务图标实际显示尺寸与背景方案变更时，须重新执行静态与多底色对照审阅。
