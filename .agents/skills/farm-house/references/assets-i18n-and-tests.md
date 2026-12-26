# 加载背景插画、12 语种翻译、测试同步与构建核验

路径均以仓库根目录为准。

## 1. 房屋进入加载背景插画与审图

> [!CAUTION]
> **强制绘图工具铁律**：每栋房屋必须单独交付**竖版**与**横版**两张进入室内加载背景插画，**必须依据该房屋实际三维模型的外观、默认屋顶颜色、屋顶造型、正门款式与庭院元素，使用绘图工具（`image-generator` / Nano Banana）独立绘制整幅场景插画**。
> **明确禁止**：
> - 使用代码程序硬画或生成几何图形；
> - 使用 Canvas / SVG 拼接或滤镜合成；
> - 使用纯色、渐变或占位图充当加载图；
> - 复用或微调其他房型的加载插画模板；
> - 直接截取 3D 渲染画面替代独立绘制的场景插画。

### 1.1 画风与构图规格

1. **视觉统一**：画风对齐现行已实装房屋示例（`villa`、`villaLuxury`、`villaPalace`）的加载插画（`public/art/loading/houses/<kind>-{portrait,landscape}.webp`）与管理员场景 CG 开屏，采用暖色调绘本／动画场景质感、清晰建筑轮廓与自然日光。
2. **外观一致**：横版与竖版必须呈现同一栋建筑，其屋顶造型、默认屋顶色、墙体材质、门窗特征、围栏款式与庭院主景观必须与该房型的大地图 7×7 模型及室内庭院一致。
3. **界面留白**：画面顶部天空区域留出开阔背景，避开加载页房屋名称标题；底部步道或草坪区域留出平稳区域，避开加载进度条与提示文字。

### 1.2 源图、导出与登记规格

依据 [房屋室内进入加载背景](../../../../docs/assets.md#房屋室内进入加载背景) 与 [发布文件名与资源网址](../../../../docs/assets.md#发布文件名与资源网址)：

| 项目 | 竖版（2:3） | 横版（16:9） |
| --- | --- | --- |
| 源图无损 PNG（入库保留） | `assets/source/art/loading/houses/<kind>-portrait.png`（原生 `832×1248`） | `assets/source/art/loading/houses/<kind>-landscape.png`（原生 `1344×756`） |
| 发布图 WebP（运行时加载） | `public/art/loading/houses/<kind>-portrait.webp`（`1024×1536`） | `public/art/loading/houses/<kind>-landscape.webp`（`2048×1152`） |

- **WebP 导出**：使用 Node.js + `sharp`（仓库禁止新增 `.py` 文件），采样核 `lanczos3`、`fit: 'cover'`、WebP 质量 `quality: 82`；源图纵横比严格为 `2:3` 与 `16:9`，等比缩放无裁切损失。`public/` 下文件保持原名交付，不手写 `?v=` 或版本号，由生产构建自动生成带 8 位内容哈希的发布名。
- **清单登记**：在 `src/content/house-loading-scenes.json` 的 `houses` 对象中追加 `<kind>` 键：

```json
"<kind>": {
  "portrait": { "path": "art/loading/houses/<kind>-portrait.webp", "width": 1024, "height": 1536 },
  "landscape": { "path": "art/loading/houses/<kind>-landscape.webp", "width": 2048, "height": 1152 }
}
```

> [!WARNING]
> `src/content/house-loading-scenes.json` 无 TypeScript 键完备性校验。漏填 `<kind>` 会导致进入该房屋室内时加载画面静默退化为纯深绿底色，并绕过构建期资源存在性核验。登记后，`loading-screen.ts` 与 `src/view/canvas-ui.ts` 的 `runtimeAssetPaths()` 会自动推导这两条路径，并在 `npm run build` 期间强制核验文件存在。

### 1.3 独立审图与文档同步

1. 按 [farm-art-review](../../farm-art-review/SKILL.md) 独立审阅源图 PNG 与发布图 WebP，逐项核查：
   - 是否确实为绘图工具独立绘制的整幅场景插画（非程序绘制、非 3D 截图、非复用模板）；
   - 建筑外观、屋顶色、正门与庭院风格是否与该房型 3D 模型一致，横竖两版是否同一栋建筑；
   - 原生与导出分辨率严格等于 `832×1248` → `1024×1536`、`1344×756` → `2048×1152`；
   - 顶部标题区与底部进度条区留白清晰、无主体遮挡；
   - WebP 无明显色带或模糊，计算并记录源图与发布图的 SHA-256。
2. 审图结论写入 `docs/art-reviews/<日期>-<主题>.md`（本地拼接审图证据图不提交仓库，报告中记录本地路径、SHA-256 并注明“证据图仅本地保存”）。
3. 同步更新 [docs/assets.md](../../../../docs/assets.md#房屋室内进入加载背景) 中的房屋加载背景表格与总张数说明。

## 2. 12 语种翻译

遵守 [farm-i18n-text](../../farm-i18n-text/SKILL.md) 与 [多语言规范](../../../../docs/i18n.md)。必须全部覆盖以下 12 种语言目录：

`zh-CN`、`zh-TW`、`en-US`、`ja-JP`、`vi-VN`、`pt-BR`、`hi-IN`、`es-ES`、`tr-TR`、`de-DE`、`fr-FR`、`ko-KR`

### 2.1 必改：`src/locales/<lang>/harbor.ts`

在 `houseTab` 与现行已实装房屋示例（`villa`、`villaLuxury`、`villaPalace`）之后追加 `<kind>` 词条（新房型 ID 不限定 `villa*` 前缀），每条附带用途与字数上限注释：

```ts
// 用途：港口建造弹窗房屋装饰<中文名>卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
<kind>: '<对应语言名称>',
```

### 2.2 条件改：`src/locales/<lang>/house.ts`

仅当 `houseLayouts[<kind>].rooms` 引入了现有 9 个房间 ID（`living`、`kitchen`、`bedroom`、`guestBedroom`、`bathroom`、`guestBathroom`、`toilet`、`study`、`hobby`）之外的新 `RoomDef.id` 时，在全部 12 语种的 `house.ts` 的 `rooms` 对象下追加对应词条：

```ts
// 用途：室内<房间中文名>房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
<roomId>: '<对应语言房间名>',
```

全部复用既有 9 个房间 ID 时，不修改 `house.ts`。

## 3. 测试文件同步

以下 **3 个硬编码测试文件** 必须同步更新，漏改会导致 `npm test` 失败：

| 测试文件 | 必改项 | 漏改后果 |
| --- | --- | --- |
| `tests/decoration-economy.test.js` | 1. 在 `tiers` 追加 `[<basePrice>n, '<kind>']`（覆写基础价时填实际覆写值）；<br>2. 将 `assert.equal(entries.length, <当前数>)` 递增 `+1`（现行 86 常规装饰 + 3 现行已实装房屋 = `89`）；<br>3. 在 `houseTiers` 追加 `['<kind>', <basePrice>n]` 覆盖定价、库存免费摆放、售庄保留与单类地图上限断言；若该房型覆写了基础价、翻倍规则或单类地图上限，须按实际覆写值编写对应断言，不硬套默认档位价、默认翻倍公式或默认 `3` 栋上限 | 全装饰数量、价格表与房屋经济断言失败 |
| `tests/decoration-lighting.test.js` | 将 `'<kind>'` 追加到 `existing` 数组 | 带 `lawnLamp` 的新房屋落入 `fitted` 集合，触发“仅有指定样式带夜间灯光”断言失败 |
| `tests/construction-passive.test.js` | 在房屋折扣用例的 `houseTiers` 数组追加 `['<kind>', <basePrice>n]`；若该房型覆写了基础价或翻倍定价公式，须按实际覆写值与 `decorationUnitPrice()` 规则编写折扣叠加断言，不硬套默认档位价或默认翻倍公式 | 未覆盖新房型的建造管理员折扣与定价叠加校验 |

以下回归测试按 `houseKinds`／`decorationKinds` 自动遍历，无需手动登记，但受新房型影响：

- `tests/harbor-catalog.test.js`：遍历全目录验证 3D 模型可正常生成，并校验房屋不进入游客可游览装饰池；
- `tests/view-pages-regressions.test.js`：校验建造页房屋分类卡片渲染。

## 4. 编译与验证执行条件

1. **编译**：只在用户提到时执行，未提到时不执行也不询问。用户提到时，在数据、室外模型、室内与庭院、加载插画、12 语种与测试文件全部交付并经 PM 核对 diff 后，仅由 PM 执行 `npm run build`。该命令自动执行 `scripts/build-asset-manifest.mjs`，校验 `src/content/house-loading-scenes.json` 与 `runtimeAssetPaths()` 对应的全部加载背景 WebP 文件存在并写入带哈希的发布产物与离线缓存。
2. **验证项**：以下操作只在用户提到对应项目时执行，未提到时不询问，未执行时必须在交付汇报中逐项标注“未验证”：
   - `npm test`（含 `decoration-economy`、`decoration-lighting`、`construction-passive`、`harbor-catalog`、`view-pages-regressions`）；
   - `npm run art:check`；
   - 室外 6 视角离屏渲染脚本执行；
   - `npm run dev` / `npm run preview` 浏览器实景预览（建造页、大地图摆放与旋转、屋顶换色、进入加载画面、室内装修、无内门单间房「门」页签隐藏或禁用状态及机器人寻路）。
