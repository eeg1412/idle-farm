# 管线：源场景 → 像素材质 → GLB → PixiJS 3D

本页只记录从代码确认的事实，行号对应写作时版本。

## 1. Ink Studio 入口

- `createEstateGlb(upstream)` 用 `require(resolve(upstream)).load()` 取得工具包，再从同一路径取 `cli/glb-file.js` 的 `document`、`pack`、`readGlb` 和 `cli/png.js` 的 `encode`（`scripts/estate-live-glb.mjs:55-60`）。
- `load()` 返回 `{ makeBuilder, makeSculpt, KIT, SCENES, … }`（`node_modules/@shapeshift-labs/ink-studio/README.md:167`）；`estateModel` 只用其中的 `makeBuilder` 与 `SpriteSurface`（`scripts/estate-ink-kit.mjs:81-84`）。
- `document()` 提供 `gltf`、`add(key, value)`、`accessor(array, type, { target, bounds })`、`texture(bytes, name)`、`finish()`（`node_modules/@shapeshift-labs/ink-studio/cli/glb-file.js:10-50`）。
- 安装包内含 `dist/ink-studio.node.cjs` 预构建产物；`assets/source/art/estate-ink/README.md:7-14` 写的是“源码检出路径”。用安装包路径 `node_modules/@shapeshift-labs/ink-studio` 运行全部导出脚本：未验证。

## 2. 源场景写法

- 场景文件导出 `models`（id → `{ draw, anchors }`），需要拆件的建筑另导出 `liveParts`（id → `{ structure, doors, passage, clearAt, reachAt, defaultOpen }`）。示例 `assets/source/art/estate-ink/scenes/rural.mjs:596-668`。
- `draw(m, part = 'all')`：`part` 为 `'frame'` 时只画结构，不画门扇；门扇单独作为 `liveParts[id].doors` 项（`rural.mjs:156`、`rural.mjs:612-616`）。
- 文件头部声明本场景局部色常量（`rural.mjs:6-20`），图元第 7 参数传命名材质字符串或 `0xRRGGBB`。
- 图元签名（`scripts/estate-ink-kit.mjs`）：
  - `box(x, y, z, w, h, d, material, sideOpening?)`：`y` 是底面高度，盒体从 `y` 向上长 `h`（`:184-202`）。
  - `beam(a, b, width, material)`：两点间方梁（`:203-211`）。
  - `face(origin, right, up, w, h, source)`：`source` 为颜色或 `(x, y) => color | null` 像素函数，返回 `null` 即透明（`:116-138`）。
  - `triangle(a, b, c, material)`（`:143-146`）；`rock(x, y, z, rx, ry, rz, material)` 八／十边分层多面体（`:257-326`）；`branch(nodes, material)` 六边树枝（`:338-369`）；`canopy(x, y, z, rx, ry, rz, material, { bloom, direction })` 十二边树冠（`:370-409`）。
  - 建筑组件：`gable`／`gableCross` 双坡屋顶含山墙与深色檐梁（`:231-256`），`window(x, y, z, w, h)`（`:422-429`），`door(x, y, z, w, h, material, { phase, hinge, handle, part })`（`:430-448`），`paving(x, z, w, d, material)` 圆角铺面（`:415-421`），`ground()` 只设置阴影接收高度 -0.018、不画草地（`:410-414`）。
  - `turn(angle, pivot, draw)`：绕 Y 轴旋转内部所有图元（`:88-104`），例如侧墙窗 `rural.mjs:112-113`。
  - 门轴：`estateDoorPivot({ x, y, z, width, hinge })`（`:42-44`）。

## 3. 像素材质

- 平面像素密度 `chartDensity = 26` 像素／单位（`scripts/estate-ink-kit.mjs:35-36`）；`paving` 同为 26（`:416`）。
- 命名材质表 `materials`（`:4-10`）。字符串必须在表内，否则抛错（`:24-28`）。
- 材质分类决定纹理：`timber` → `board`，`masonry` → `stone`，`stucco` → `plaster`，`window` → `glass`（`:52-66`）；`rock` 按 `naturalPaint` 选 `water`／`boulder`／`slate`／`leaf`／`bloom`（`:68-79`）。不在这些集合里的十六进制色画成纯色块。
- 盒面任一边短于 0.095 时画纯色（`:161`）。
- `pixelMaterial(name, base, w, h, options)` 产出 `{ ink, normal }`（`scripts/estate-pixel-materials.mjs:620-660`）：先在色调图上画图案（瓦片、木板、砌石、灰泥、树冠、树皮、玻璃、路面、水面），再用 `ramps[name]` 把底色展开成离散色阶（`:355-374`），`relief[name]` 生成法线扰动（`:376-391`）。树叶图案读取 `assets/source/art/estate-ink/materials/foliage-uv-tones.txt`（`:4`）。

## 4. GLB 导出（`scripts/estate-live-glb.mjs`）

1. `const { doc, addSurface, finish } = createEstateGlb(upstream)`。
2. `addSurface(name, model, { origin, atlasSize, albedo = true, unlit = false, shadowGeometry, onPositions })`（`:85-129`）：
   - 调 `estateModel(kit, model, { albedo, atlasSize, shadowGeometry })`，取 `spriteSurfaces` 图集（`:87`）。
   - 去除退化三角形，按“位置 + UV + 面法线”合并顶点，输出 `POSITION`／`NORMAL`／`TEXCOORD_0` 与索引；顶点数 ≤ 65,536 用 `Uint16`，否则 `Uint32`（`:94-125`）。
   - `origin` 从顶点中减去，用于动件以枢轴为原点（`:108`）。
   - 材质：内嵌 PNG 图集，`alphaMode: 'MASK'`、`alphaCutoff: 0.5`、`doubleSided: true`、`metallicFactor: 0`、`roughnessFactor: 1`；`unlit: true` 时加 `KHR_materials_unlit`（`:64-83`）。相同像素的图集共用一个材质（`:65-66`）。
3. 节点：`doc.add('nodes', { name, mesh, translation })`，并 `doc.gltf.scenes[0].nodes.push(node)`（`scripts/export-estate-live-buildings.mjs:37-41`）。
4. `finish()`（`:131-138`）：采样器改为最近邻（`magFilter`/`minFilter` = 9728），再做 meshopt 几何压缩：
   - 对带 `target`（顶点 34962／索引 34963）且只被一个 accessor 使用的 bufferView 用 `MeshoptEncoder.encodeGltfBuffer` 编码，压缩后比原始小 144 字节以上才替换（`:13-53`）。
   - 写入 `EXT_meshopt_compression` 到 `extensionsUsed` 与 `extensionsRequired`，并追加 `fallback: true` 占位 buffer（`:47-51`）。图片和动画数据不压缩。
   - 依赖 `meshoptimizer/encoder`（`:4`）。
5. 例外：`scripts/export-estate-live-mill.mjs` 自建 `addInkSurface`，不建索引、不做 meshopt 压缩，加入 `Water wheel` 旋转动画（`:19-60`、`:88-96`、`:103`）。

### 动画

- 现有人物与动件不用 glTF 动画，而是每帧一个命名网格节点 `Pose 0…N`，运行时切换 `visible`（`scripts/export-estate-live-managers.mjs:28-34`、`scripts/export-estate-live-motion.mjs:57-74`、`src/view/estate-manager-roaming.js:209-212`、`:314-315`）。
- 唯一的 glTF 动画是水车：`doc.add('animations', { name: 'Water wheel', samplers: [{ interpolation: 'LINEAR', input, output }], channels: [{ sampler: 0, target: { node, path: 'rotation' } }] })`（`export-estate-live-mill.mjs:84-96`），运行时用 `model.player.getState('Water wheel').gotoAndStop()` 驱动（`src/view/estate-live-scene.js:154-158`、`:292`）。
- 格子化模型的 `idle`、`work` 动作状态用上述两种现有做法之一实现：`Pose N` 式逐帧网格节点切换，或 glTF 动画。节点名或动画名以 `idle`、`work` 开头。运行时的播放方式由地图运行时实现任务决定（待确认）。

### 体积与面数

- 现有成品字节数（2026-11-29）：建筑 147,020（`orders.glb`）至 683,688（`field.glb`）；动件 57,392（`research-bubbles.glb`）至 1,854,972（`livestock.glb`）；人物 538,208（`estate-male.glb`）、670,292（`estate-female.glb`）。
- 格子化新模型面数上限按素材清单 1.1。现有 GLB 三角面数：未统计。文件体积上限：待确认（素材清单未规定）。

## 5. PixiJS 3D 运行时对接（`@pixi/3d` 0.1.0）

- 加载：`Assets.load({ src, parser: 'glb' })`，必须得到 `Scene3DSource`，再 `new Model3D({ source, scene, autoUpdate: false })`（`src/view/estate-live-scene.js:54-63`）。指定的 `scene` 名必须存在（`:56`）。
- `@pixi/3d` 加载器在载入时解码 `EXT_meshopt_compression`（`node_modules/@pixi/3d/dist/assets/loaders/gltf/loadGltf.mjs:12`、`:60`）。
- 建筑注册：`src/content/estate-live-buildings.json` 的 `file`、`camera`、`offsetY`、`artBounds`、`doors`、`passage`、`defaultOpen`、`shadow`，由 `scripts/export-estate-live-buildings.mjs:60-70` 生成；未注册的 id 抛错（`estate-live-scene.js:87-88`）。
- 门：运行时按 `doors[].label` 查找同名节点（`estate-live-scene.js:72-83`）；旋转门用 `angle`＋`axis`（默认 `y`），平移件用 `travel`＋`hideAt`（`:120-131`）。节点名必须与注册的 `label` 一致。
- 相机：正交，按注册的 `yaw`／`pitch`／`dist`／`fov`／`target` 放置（`:162-172`），原生画幅 536×320（`:9-10`）。
- 光照：每个建筑一盏 `DirectionalLight` 加天空／地面环境色（`:107-108`、`:133-144`、`:173-176`）；夜间灯由 `mountEstateNightFixtures(root, id)` 按 `src/view/estate-night-fixtures.js` 中的 `fixtures[id]` 坐标添加点光源与窗格（`estate-night-fixtures.js:118-139`），不读取 GLB 节点。`fixtures[id]` 不存在时解构失败（`:123`），所以每个经 `mountEstateLiveScene` 挂载的 id 都必须有 `fixtures` 条目。
- 人物：以 `'Poses'` 场景载入，取 `Pose 0` 局部包围盒高度，整体缩放到 `managerHeight = 1.76`（`src/view/estate-manager-roaming.js:8`、`:201-216`）。
- 格子化 `public/art/estate-grid/*.glb` 的运行时挂载代码当前不存在。注册表格式、`light` 节点读取与夜灯点亮、地面投影方式、`idle`／`work` 播放方式：待确认，由地图运行时实现任务决定。
