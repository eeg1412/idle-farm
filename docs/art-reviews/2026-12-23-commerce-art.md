# 商业系统像素素材审图与哈希清单 · 2026-12-23

## 交付范围与导出结论

本批交付覆盖商业系统的 12 枚像素图标、1 张管理大厅日间背景与 5 张时段/天气变体，以及 8 张商业管理员原生透明立绘（蜜可 4 表情、克洛 4 表情），全部由无抠图脚本 `scripts/export-commerce-art.mjs`（纯 Node.js + `sharp`）按源图原生通道导出。

- **零抠图核验**：3 张 2×2 像素图标表与 8 张管理员立绘原图均为原生 RGBA（4 通道、左上角 `tlA = 0`）PNG。导出过程未执行任何白底去背、flood-fill 或色键处理，仅依据原生 alpha 通道统计非透明包围盒、裁切并以 `kernel: 'nearest'` 保持像素锐利边缘输出 WebP。
- **静态审图结论**：原图、成品与锚点参数静态验收通过。浏览器运行态渲染、大地图牌匾实装光照及用户最终认可处于**未验证／待确认**状态。

## 关键锚点与注册参数

- **大地图商业牌匾可见行范围（`alpha >= 92`，对应 Three.js `alphaTest = 0.36`）**：
  - `public/ui-icons/menu-commerce.webp`：`[7, 89)`（供 `src/harbor/plaques.ts` 的 `printRows.commerce` 使用）。
- **管理员立绘裁切与锚点（已写入 `src/content/manager-portraits.json` 的 `commerce` 项，其余 14 项未改动）**：
  - `commerce.female`（蜜可）：4 表情并集裁切框 `(124, 20, 970×736)`，底部贴合 `y = 755` 腰部裁切边，`nearest` 缩放至 `373×283`，顶部补 `6px`、左右居中透明补齐至 `480×289`（左 `53px`、右 `54px`）。实测结果：`{ width: 480, height: 289, faceX: 266.2, inkLeft: 53, inkRight: 426 }`（`faceX` 按顶部 12%–42% 高度内头部主连通区水平重心测得，排除左上高举摇铃）。
  - `commerce.male`（克洛）：4 表情并集裁切框 `(279, 24, 738×732)`，底部贴合 `y = 755` 腰部裁切边，`nearest` 缩放至 `285×283`，顶部补 `6px`、左右居中透明补齐至 `480×289`（左 `97px`、右 `98px`）。实测结果：`{ width: 480, height: 289, faceX: 239, inkLeft: 97, inkRight: 382 }`。
- **管理背景 3:1 裁切与变体系数**：
  - 源图 `1344×756` 裁切 `(0, 110, 1344×448)` 缩放至 `960×320` RGB WebP（`quality: 84`），完整包含顶灯（含吊环灯座）、绿色天平挂旗、黄铜天平、账本、算盘、右侧木架瓶罐礼盒与中央商业街拱门。
  - 5 张变体按 RGB 通道系数生成：`dawn` `(0.77, 0.74, 0.97)`、`sunset` `(0.84, 0.58, 0.48)`、`night` `(0.39, 0.39, 0.55)`、`rain-day` `(0.70, 0.74, 0.78)`、`rain-night` `(0.63, 0.58, 0.56)`。

## 成品 `read_file` 抽查记录

| 抽查成品 | 分辨率与通道 | 抽查结论 |
| --- | --- | --- |
| `public/ui-icons/menu-commerce.webp` | 96×96 RGBA | 商铺红白雨棚、木柜台与金币像素边缘锐利，无白边杂点，透明背景干净，居中无截断。 |
| `public/ui-icons/shop-bakery.webp` | 96×96 RGBA | 面包、牛角包与麦穗轮廓清晰，像素颗粒锐利，原生透明通道完整，居中留白均匀。 |
| `public/art/managers/backgrounds/commerce.webp` | 960×320 RGB | 3:1 构图完整覆盖顶灯吊座、挂旗、天平、算盘、货架及海景商业街拱门，无裁切缺失。 |
| `public/art/scene-variants/managers/backgrounds/commerce-night.webp` | 960×320 RGB | 夜间蓝暗调色准确，画面层次与轮廓保持清晰。 |
| `public/art/managers/portraits/commerce/female-smile.webp` | 480×289 RGBA | 蜜可呆毛、摇铃与闪光、夹板与价签完整无截断，像素边缘锐利无白边，腰线贴底。 |
| `public/art/managers/portraits/commerce/female-angry.webp` | 480×289 RGBA | 与 `female-smile` 姿势、轮廓与坐标严格对齐，仅表情变化，无白边与边缘残影。 |
| `public/art/managers/portraits/commerce/male-smile.webp` | 480×289 RGBA | 克洛眼镜、马甲、领带、账本与怀表链细节清晰，边缘锐利干净，腰线贴底。 |
| `public/art/managers/portraits/commerce/male-angry.webp` | 480×289 RGBA | 与 `male-smile` 同姿势同包围盒对齐，仅眉眼与嘴型变化，透明边缘干净。 |

## 源图清单与 SHA-256

| 类别 | 源图路径 | 尺寸 | 通道 | `tlA` | 字节数 | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| 图标表（核心+科技） | `assets/source/ui-icons/raw/commerce-core.png` | 1024×1024 | 4ch | 0 | 1,690,021 | `d5cd1958fc3807a95a0a153acc0d6a80067bbd76b3e6642f0666cbc2aff4ca96` |
| 图标表（商铺 1–4） | `assets/source/ui-icons/raw/commerce-shops-1.png` | 1024×1024 | 4ch | 0 | 1,590,958 | `5dcb4aaae42a6c2bc4d0173804892513c9104d51e883e78b48651cfbf028d38e` |
| 图标表（商铺 5–8） | `assets/source/ui-icons/raw/commerce-shops-2.png` | 1024×1024 | 4ch | 0 | 1,637,467 | `149b0f0717df08600fda336b279e22240cfb3a27c76a590d3cfe31005e309ab1` |
| 管理大厅日间原图 | `assets/source/art/managers/commerce/background-day.png` | 1344×756 | 3ch | N/A | 2,646,532 | `871836e523330d284b0823e3aa5357e6283a0768c6a820bbf6edb793d449ceff` |
| 立绘（蜜可·微笑） | `assets/source/art/managers/commerce/female-smile.png` | 1344×756 | 4ch | 0 | 1,739,159 | `762d4bcd51f80cbbe098e515a362706972bdeda509a4cc0c6a30116416f7d369` |
| 立绘（蜜可·高兴） | `assets/source/art/managers/commerce/female-happy.png` | 1344×756 | 4ch | 0 | 1,761,894 | `03e87645e28b87e6e35e881f2998c8f6c960321e16c9d068cd5be4a2f7a910be` |
| 立绘（蜜可·难过） | `assets/source/art/managers/commerce/female-sad.png` | 1344×756 | 4ch | 0 | 1,776,659 | `5bff009d39e50f5e32f57453e9fd594be30c67bdd146bf1c9588c5145eb03e8b` |
| 立绘（蜜可·生气） | `assets/source/art/managers/commerce/female-angry.png` | 1344×756 | 4ch | 0 | 1,788,610 | `778b124637f9a53d3390b5f12f7063602f621e5df65a7dbf1b5bcd50917522d9` |
| 立绘（克洛·微笑） | `assets/source/art/managers/commerce/male-smile.png` | 1344×756 | 4ch | 0 | 1,646,477 | `59d15cb8af082fc76b2bc1defa3e1ae3244e00204d1f7adc480434b37adb264c` |
| 立绘（克洛·高兴） | `assets/source/art/managers/commerce/male-happy.png` | 1344×756 | 4ch | 0 | 1,597,151 | `6f8e6540b7598e480c0f735c72557fc082b0fc651aa7eacf73696d99a411b7c7` |
| 立绘（克洛·难过） | `assets/source/art/managers/commerce/male-sad.png` | 1344×756 | 4ch | 0 | 1,652,747 | `b1e099a4d40767c2eaedb6dbf13228e4997e1a69a1e7d26c2789ee00df691a13` |
| 立绘（克洛·生气） | `assets/source/art/managers/commerce/male-angry.png` | 1344×756 | 4ch | 0 | 1,693,843 | `634b9a70f3e90ee0af0eae1356a41636f0b0e297022374837bcf11da40e7e6f5` |

## 成品清单与 SHA-256

### 像素图标（12 枚，96×96 RGBA WebP，`quality: 70, alphaQuality: 100`）

| 成品路径 | 尺寸 | 通道 | `tlA` | 字节数 | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `public/ui-icons/menu-commerce.webp` | 96×96 | 4ch | 0 | 2,208 | `56144618642b9557cbe5811fe3d2c979898a703f97f75daec158d6da8ec1e798` |
| `public/ui-icons/tech/commerceMarkup.webp` | 96×96 | 4ch | 0 | 2,996 | `3f9f59c41d9578a7f217435b942570b2830f20c07ba2e2dd703f6d105f66a1db` |
| `public/ui-icons/tech/commerceMarketingDiscount.webp` | 96×96 | 4ch | 0 | 2,890 | `7aac8e5b7c826d90cefaf47e218d314804ea15b5ccb9c41aca57b6cb9537aeba` |
| `public/ui-icons/tech/commerceStorageDiscount.webp` | 96×96 | 4ch | 0 | 2,598 | `039eb6141e6a1267278b4694ead671071c197b26467b8dfd5b5db4c4f5f97b3d` |
| `public/ui-icons/shop-bakery.webp` | 96×96 | 4ch | 0 | 2,388 | `517b858e10f89548c0b385adb5fd5cad63e55afceccbd0d2535660fec01ca47d` |
| `public/ui-icons/shop-beverage.webp` | 96×96 | 4ch | 0 | 2,130 | `7c2978d2b53bb939df26739a230d73c5e12f6a71b49f4ccc37cf671e7dd3916f` |
| `public/ui-icons/shop-deli.webp` | 96×96 | 4ch | 0 | 2,366 | `bdda22e2dc8be43046d1820ec0c2ecdc28c15fa48743c7c4e65f938cce89a3ea` |
| `public/ui-icons/shop-seafood.webp` | 96×96 | 4ch | 0 | 3,060 | `cb1687bd56521b39a82c40938c67c134b38021dd5beca0420108a0b2d4eeae3c` |
| `public/ui-icons/shop-apothecary.webp` | 96×96 | 4ch | 0 | 2,760 | `b2d58960bb6e9b947c81a4f498183ce2e3ad67186716936826b5d37c44437d5a` |
| `public/ui-icons/shop-textile.webp` | 96×96 | 4ch | 0 | 2,792 | `2258a2f5650b8d530433231093cb2d1969942248771a237229e7ae2334863a5e` |
| `public/ui-icons/shop-general.webp` | 96×96 | 4ch | 0 | 2,358 | `a9ad2c51967264e7530bf8e72b2c96d87fdbcc8324bf9a70b8cba100b427cc29` |
| `public/ui-icons/shop-jewelry.webp` | 96×96 | 4ch | 0 | 3,622 | `7e5d1c67b6c521c37c935582b08baaa90198528523a20f742c3116d2e5253f3b` |

### 管理大厅背景与时段/天气变体（6 张，960×320 RGB WebP，`quality: 84`）

| 成品路径 | 尺寸 | 通道 | 字节数 | SHA-256 |
| --- | --- | --- | --- | --- |
| `public/art/managers/backgrounds/commerce.webp` | 960×320 | 3ch | 87,900 | `1a9e640f366e36fa1754c118aec9f4244c01e3b3417cc9297dcf8af3cfca814c` |
| `public/art/scene-variants/managers/backgrounds/commerce-dawn.webp` | 960×320 | 3ch | 74,356 | `a9bb41f90f91837fdb7607dfac3b0e411a98a39f11deab81369999152c52bde2` |
| `public/art/scene-variants/managers/backgrounds/commerce-sunset.webp` | 960×320 | 3ch | 69,550 | `0f2f795fd586a9bc9eec2158ecf161a296b8dacdcec121716dfd046bf77be4d5` |
| `public/art/scene-variants/managers/backgrounds/commerce-night.webp` | 960×320 | 3ch | 44,808 | `ae07393d025ebff057f02348ae6518292630ba2cb8efd99461c19c86e7d44f2a` |
| `public/art/scene-variants/managers/backgrounds/commerce-rain-day.webp` | 960×320 | 3ch | 71,486 | `75e9cc9b33b908a6af6a0b6510b534d45c49c97f898ed3a66271f936f5f9c6a3` |
| `public/art/scene-variants/managers/backgrounds/commerce-rain-night.webp` | 960×320 | 3ch | 61,854 | `9439369aa47d1020adfb70f77ac15eda2fb6c42d798c6712e4b1b993afa401ec` |

### 商业管理员立绘（8 张，480×289 RGBA WebP，`quality: 88, alphaQuality: 100`）

| 成品路径 | 尺寸 | 通道 | `tlA` | 字节数 | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `public/art/managers/portraits/commerce/female-smile.webp` | 480×289 | 4ch | 0 | 30,992 | `7880b567c3a511bd64c57605f40fdf3482ce2dbafc184b09d525ad8f573bd86b` |
| `public/art/managers/portraits/commerce/female-happy.webp` | 480×289 | 4ch | 0 | 30,768 | `104e63c109c7b84658d16f1ed6ecb87415bcb52ea1c1bf9e04a0e01196d4ef9f` |
| `public/art/managers/portraits/commerce/female-sad.webp` | 480×289 | 4ch | 0 | 30,898 | `cddd5cf7107a3d5a26928bf4eefe29f81e3501ca2df5e7af817fb755d6e78bdf` |
| `public/art/managers/portraits/commerce/female-angry.webp` | 480×289 | 4ch | 0 | 31,156 | `6545fbbd4c51b11a4f6403afeaff93e023e66ed43957c34f1f64ec4c6519df85` |
| `public/art/managers/portraits/commerce/male-smile.webp` | 480×289 | 4ch | 0 | 21,080 | `2f31c8d25c93b2537e95d1f4d6299468f690c00bf49f444b79a851a79cd165bc` |
| `public/art/managers/portraits/commerce/male-happy.webp` | 480×289 | 4ch | 0 | 20,898 | `716c53ae5ddffc89becef99d586f67b1dd750ca446c2029e1dc52bc460002ec5` |
| `public/art/managers/portraits/commerce/male-sad.webp` | 480×289 | 4ch | 0 | 20,646 | `d71ab0ff88027a93e61be8920abeec635b16e84f470c609b9daa2da835257634` |
| `public/art/managers/portraits/commerce/male-angry.webp` | 480×289 | 4ch | 0 | 20,922 | `7cefe1990da5aa1c4024af6b087736ac3bdd28185ffc0eef53e5bbcd46f3827c` |
