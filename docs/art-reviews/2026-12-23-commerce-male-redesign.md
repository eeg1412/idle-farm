# 商业管理员（蜜可／克洛）全新 2:3 全身立绘导出审图与哈希清单 · 2026-12-23

## 交付范围与导出结论

本批交付覆盖商业女管理员蜜可（`commerce/female`）与新版商业男管理员克洛（`commerce/male`）共 8 张 `2:3`（`832×1248`）全身原生透明像素立绘的胸像裁切发布导出（`public/art/managers/portraits/commerce/{female,male}-{smile,happy,sad,angry}.webp`）、立绘锚点更新（`src/content/manager-portraits.json`）及既有三维积木风格人仔造型同步记录（`src/harbor/figures/commerce-male.ts`）。

- **零抠图与原生透明通道核验**：8 张源图均为 `832×1248` 原生 RGBA（4 通道、左上角 `tlA = 0`）PNG。导出全程使用纯 Node.js + `sharp` 直接基于原生 alpha 通道统计各性别 4 表情在胸像高度内的最小外接并集（`alpha >= 8`，与 `scripts/export-manager-art.py` 的可见墨迹判定阈值一致），裁切后使用 `kernel: 'lanczos3'` 等比缩放到高 `283px`、顶部补 `6px` 透明边形成 `width×289`，输出 `webp({ quality: 92, alphaQuality: 100, effort: 6 })`，未执行任何白底去背、flood-fill 或色键抠图处理。
- **胸像裁切比例与锚点参数**：
  - **蜜可（`commerce.female`）**：因角色为娇小体型，采用完整半身至马甲下摆尖角下缘裁切（`y = 0..570`），4 表情共用裁切框 `(75, 0, 610, 570)` → 等比缩放 `303×283` + 顶部 `6px` 透明边 → 输出 **`303×289`** RGBA WebP；完整保留铜手铃与星光、绿丝带与铃铛发夹、红金披肩、绿领结与金扣、酒红马甲及三排金绳扣、马甲下摆双金边尖角、左手木夹板与两枚价签及袖口。实测锚点 `{ width: 303, height: 289, faceX: 181.8, inkLeft: 0, inkRight: 303 }`（头脸中心按原图 `x = 441` 换算）。
  - **克洛（`commerce.male`）**：对标 `scripts/export-manager-art.py` `566/1536 ≈ 0.3685` → `832×1248` 顶部 `y = 0..460`，4 表情共用裁切框 `(184, 0, 487, 460)` → 等比缩放 `300×283` + 顶部 `6px` 透明边 → 输出 **`300×289`** RGBA WebP；完整保留白金银短发与祖母绿挑染、金色发夹、右眼金色单片眼镜与细链、酒红金边立领与流苏肩章、奶油白褶皱领结、墨绿马甲前两颗金扣及左手高举的古铜金怀表与黑手套。实测锚点 `{ width: 300, height: 289, faceX: 145.4, inkLeft: 0, inkRight: 300 }`（头脸中心按原图 `x = 420` 换算）。
- **同姿势四表情一致审查**：
  - `commerce/female` 4 张源图在 `y = 0..570`（`alpha >= 8`）的水平边界完全重合（`x = [75, 684]`），导出 4 张 WebP 实测水平墨迹完全一致（`ink = [0, 303]`），切表情零位移抖动。
  - `commerce/male` 4 张源图在 `y = 0..460`（`alpha >= 8`）的水平边界完全重合（`x = [184, 671]`），导出 4 张 WebP 实测水平墨迹完全一致（`ink = [0, 300]`），切表情零位移抖动。
- **基准对照与像素锐度**：已用 `read_file` 将 `commerce/female-smile.webp`、`commerce/male-smile.webp` 与基准图 `public/art/managers/portraits/construction/female-smile.webp`、`construction/male-smile.webp` 并排核对；头身大小、脸部垂直高度（`y ≈ 60..184`）、胸口底部截断位置及 `lanczos3` 缩放后的像素锐度与边缘净度均与基准一致，无非整数 `nearest` 锯齿或白边残留。
- **三维人仔同步（前序记录）**：`src/harbor/figures/commerce-male.ts` 已同步白金银短发 `0xdbe0e4` + 祖母绿挑染 `0x1f7a4f` + 金色发夹 + 右眼金色单片眼镜与链条 + 深酒红金边披肩式燕尾外套与金色肩章 + 墨绿马甲 + 奶油白褶皱领结衬衫 + 深色手套裤装 + 左手持古铜金怀表（本次导出任务未改动三维模型代码）。
- **验证状态**：源图与成品静态抽查（`read_file`）、基准并排对比及通道／包围盒数值校验已通过；浏览器运行态显示、大地图 3D 人仔实装渲染及用户最终认可为**未验证／待确认**。

## 成品 `read_file` 抽查记录

| 抽查成品 | 分辨率与通道 | 抽查结论 |
| --- | --- | --- |
| `public/art/managers/portraits/commerce/female-smile.webp` | 303×289 RGBA | 与 `construction/female-smile.webp`、`commerce/male-smile.webp` 及 `tasks/female-smile.webp` 头身比例协调；完整展示铜手铃与星光、披肩、绿领结、酒红马甲与三排金绳扣、马甲下摆双金边尖角、木夹板与两枚价签，清晰锐利无锯齿与白边。 |
| `public/art/managers/portraits/commerce/female-angry.webp` | 303×289 RGBA | 与 `female-smile.webp` 姿势、轮廓与画布坐标完全重合，仅眉眼与嘴型变为怒容，无偏移或杂点。 |
| `public/art/managers/portraits/commerce/male-smile.webp` | 300×289 RGBA | 与 `construction/female-smile.webp` 头身大小与胸口截断一致；银发绿挑染、单片眼镜、酒红金边立领与流苏肩章、奶油白领结、墨绿马甲及左手怀表完整清晰，边缘干净锐利。 |
| `public/art/managers/portraits/commerce/male-angry.webp` | 300×289 RGBA | 与 `male-smile.webp` 姿势、轮廓、怀表位置与画布坐标完全重合，仅眉眼与嘴型变为怒容，无残留重影或透明边杂点。 |

## 源图清单与 SHA-256（全部 `832×1248` 原生 4ch RGBA PNG，`tlA = 0`）

| 角色与表情 | 归档路径 | 尺寸 | 通道 | `tlA` | 字节数 | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| 蜜可·微笑（`female-smile`） | `docs/Pixel-Characters-Complete-Pack/立绘/14_商业管理/商业管理_女_微笑.png` | 832×1248 | 4ch | 0 | 1,621,144 | `6eed0f8a38267e06d192088a73f2060cb84f26ca3f41dad7626992ead95de207` |
| 蜜可·高兴（`female-happy`） | `docs/Pixel-Characters-Complete-Pack/立绘/14_商业管理/商业管理_女_高兴.png` | 832×1248 | 4ch | 0 | 1,725,015 | `604b1864b316da3190f43e5f6ba82bdf0e2e222bc4b7daad0addaf35ed0b6ed5` |
| 蜜可·难过（`female-sad`） | `docs/Pixel-Characters-Complete-Pack/立绘/14_商业管理/商业管理_女_不高兴.png` | 832×1248 | 4ch | 0 | 1,697,895 | `0988c722dac180aafd1021e28cd45434df26581f102aed625f3fb82c8321d9c7` |
| 蜜可·生气（`female-angry`） | `docs/Pixel-Characters-Complete-Pack/立绘/14_商业管理/商业管理_女_生气.png` | 832×1248 | 4ch | 0 | 1,702,643 | `abb3e2e0f6651755d36ea4cc562f0525b80c4e55bab3888804bb94f0062d06ad` |
| 克洛·微笑（`male-smile`） | `docs/Pixel-Characters-Complete-Pack/立绘/14_商业管理/商业管理_男_微笑.png` | 832×1248 | 4ch | 0 | 1,496,487 | `5e3c342c6284763478a6b9ed377bda5bdf8f6c4b53bd469233ff0a769dcb6cbf` |
| 克洛·高兴（`male-happy`） | `docs/Pixel-Characters-Complete-Pack/立绘/14_商业管理/商业管理_男_高兴.png` | 832×1248 | 4ch | 0 | 1,611,717 | `ac1e85e6da85104841a1784cedd3a034a2a85e2aeb9d7e61caf57f6399155100` |
| 克洛·难过（`male-sad`） | `docs/Pixel-Characters-Complete-Pack/立绘/14_商业管理/商业管理_男_不高兴.png` | 832×1248 | 4ch | 0 | 1,613,688 | `6cd613e4a5a12354673e42b9231fad54e28f589b855c94bf5ea38544ddd4849a` |
| 克洛·生气（`male-angry`） | `docs/Pixel-Characters-Complete-Pack/立绘/14_商业管理/商业管理_男_生气.png` | 832×1248 | 4ch | 0 | 1,594,794 | `34be74f4296cb161e106272652e23217b38759e506e3f79758ab263a840b9abf` |

## 发布 WebP 清单与 SHA-256

（全部为原生 RGBA WebP，`lanczos3` 缩放至 `h = 283` + 顶部 `6px` 透明边，`webp({ quality: 92, alphaQuality: 100, effort: 6 })`，零抠图）

| 角色与表情 | 发布路径 | 裁切窗口 | 尺寸 | 通道 | `tlA` | 字节数 | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 蜜可·微笑 | `public/art/managers/portraits/commerce/female-smile.webp` | `(75, 0, 610, 570)` | 303×289 | 4ch | 0 | 33,224 | `a9eabd559acac8444f27b050b26cdfc662e92b418061d33988e741d5e5ad2872` |
| 蜜可·高兴 | `public/art/managers/portraits/commerce/female-happy.webp` | `(75, 0, 610, 570)` | 303×289 | 4ch | 0 | 33,022 | `14270660cbefc472c76963813ec171996fee0d49b547d6442d67e41bd42340b0` |
| 蜜可·难过 | `public/art/managers/portraits/commerce/female-sad.webp` | `(75, 0, 610, 570)` | 303×289 | 4ch | 0 | 33,060 | `f79acc8d58fd5900e2b489a860c9fbff6b5e20b15d16d44d355d36ee81ec0b72` |
| 蜜可·生气 | `public/art/managers/portraits/commerce/female-angry.webp` | `(75, 0, 610, 570)` | 303×289 | 4ch | 0 | 33,234 | `c584d841e80e91c41eba9ba7459b627a4f84b549aed8a5f8ff120eec9e4a9bdd` |
| 克洛·微笑 | `public/art/managers/portraits/commerce/male-smile.webp` | `(184, 0, 487, 460)` | 300×289 | 4ch | 0 | 28,858 | `dcdabe2c3d51f3e4924af9e5459f62ae97ffb502d1b4072ffc77c764596e0217` |
| 克洛·高兴 | `public/art/managers/portraits/commerce/male-happy.webp` | `(184, 0, 487, 460)` | 300×289 | 4ch | 0 | 28,812 | `f9601fbad2ade1dd16d65e22650bb94c382e06d36613a23613fd42ddb8be241e` |
| 克洛·难过 | `public/art/managers/portraits/commerce/male-sad.webp` | `(184, 0, 487, 460)` | 300×289 | 4ch | 0 | 28,494 | `e83a6d4d61625fa5f6f7a9b952ef28221c03fa0044dfc099bffb6cd3647ce2d2` |
| 克洛·生气 | `public/art/managers/portraits/commerce/male-angry.webp` | `(184, 0, 487, 460)` | 300×289 | 4ch | 0 | 28,668 | `2abcdbc5d8285978152ee5e9ae4292630e1b129917e12b4328cd0c8bc854bc01` |
