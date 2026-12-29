# 三维家具建模与灯光规范

本文档定义房屋室内三维家具的目录字段、房间尺寸约束、三维建模坐标系与净空、灯具与自发光系统，以及室内盆栽夜光登记。

## 目录定义与房间尺寸约束

### 目录结构（`src/game/house-catalog.ts`）

- **7 个大类**：`furnitureCategories = ['kitchen', 'bedroom', 'living', 'bathroom', 'toilet', 'study', 'hobby']`。
- **25 个小类**：定义在 `furnitureSubcategories`，每个大类最后一项固定为 `<cat>Lighting`（如 `kitchenLighting`、`bedroomLighting`）。现行目录共 339 件家具。
- **4 种分层**：`FurnitureLayer = 'solid' | 'floor' | 'wall' | 'ceiling'`。不存在 `'tabletop'` 层；台面摆件须合入家具本体或按实心单品建格。
- **条目定义与构造**：

```ts
export type FurnitureLightSpec = {
  readonly color: number,
  readonly intensity: number,
  readonly distance: number,
  readonly y: number,
  readonly priority: number,
};

export type FurnitureDef = {
  id: string,
  category: FurnitureCategory,
  sub: string,
  w: number,
  d: number,
  layer: FurnitureLayer,
  price: bigint,
  lamp?: boolean,
  light?: FurnitureLightSpec,
};
```

新增家具一律通过 `item(id, category, sub, w, d, layer, price, lightSpec?)` 构造并加入 `furnitureCatalog`；`furnitureById` 由 `furnitureCatalog` 自动派生，不手写第二份映射表。

- **定价货币**：家具价格单位为装饰贝（`world.decorationShells`，`bigint`），现行区间 `70n`–`400n`。购买时自动受建造管理员被动 `discountConstructionPrice` 折减，目录填原价。

### 摆放规则与最小房间尺寸约束（`src/game/house-interior.ts`）

- 摆放记录为 `PlacedFurniture = { uid, id, x, z, turn, lightColor?, lightBrightness? }`；当 `turn` 为奇数（`1` 或 `3`）时，占地宽高 `w` 与 `d` 互换。
- **单房间归属**：整件家具占地必须完全落入单个 `RoomDef`，不得跨越房间隔墙。
- **分层摆放约束**：
  - `'solid'`：禁止与 `doorClearanceCells(layout)`（入口室内格及全部内门双侧净空格）重叠；同格禁止与另一件 `'solid'` 家具重叠。
  - `'wall'`：必须贴合所在房间的对应边界墙（`turn = 0` 贴北墙、`1` 贴西墙、`2` 贴南墙、`3` 贴东墙），且禁止遮挡内门洞口与南侧入口大门；同格仅在 `turn` 相同时冲突，墙角垂直两面墙可共占同一格。外窗不参与校验，墙挂家具可以落在外窗格上。
  - `'floor'` 与 `'ceiling'`：不受门净空和靠墙限制；同格仅与同层家具互斥。
- **最小房间尺寸校核**：
  - 房屋规格覆盖极小、小、中、大四档，现行最小房间为：`studioCabin`（极小档）卫浴间 `3×3`，浴缸、马桶、洗手台共用这一间；`villa`（小档）浴室 `3×3`、厕所 `3×3`；`villaLuxury`（中档）厕所 `2×6`；`villaPalace`（大档）厕所与客卫 `3×3`。
  - 扣除门洞净空后，通用家具单件占地不超过 `3×2`，厕所类单件占地不超过 `2×2`。设计新尺寸前须按上述四档规格的最小房间基准验证实际可落位空间。

### 修改已上线家具的限制

- **旧存档校验**：读档时 `src/platform/world-save.ts` 用 `canPlaceFurniture()` 逐件复核已摆放的家具，不通过时抛出错误，存档无法读取。因此已上线家具不得直接改 `id`、`w`、`d`、`layer`，不得从目录删除；已有 `def.light` 的家具不得去掉灯光，玩家可能存有自定义灯色与亮度。确需修改时，先由任务写明旧存档的迁移方式。
- **装修课程引用**：`src/game/house-course.ts` 的 `houseCourseSteps` 按固定坐标与朝向引用 `btFreeTub`、`tfCreamRound`、`bnPedestalSink`、`tlWoodSquareCeiling`、`bbOakSingle`、`kcGasStove`、`kdRoundCafe`、`slOakFrameCeiling`，以及饰面 `ceramicTile`、`sageWainscot`、`frostedBathDoor`。修改这些条目的价格时，核对课程赠送的装饰贝（`HOUSE_COURSE_GRANT_SHELLS`）仍足够完成全部步骤。
- **只改外观**：造型可以修改。`owner-use.ts`、`kitchen-spots.ts`、`tv-screen.ts`、`potted-light.ts` 与 `owner-actor.ts` 的 `BED_SLEEP_SPECS` 保存了部分家具的尺寸与坐标，修改对应位置时同步更新。

## 三维建模坐标与分层净空

### 坐标系与室内建筑基准

- **格子尺度**：`cellSize = 2` 积木风格凸点单位/格。一件 `w×d` 的家具局部水平范围为 `X ∈ [-w, +w]`、`Z ∈ [-d, +d]`。
- **局部原点**：位于 `w×d` 包围盒的水平中心、地板顶面 `y = 0`。
- **正面与旋转**：`turn = 0` 时，家具**正面朝 `+Z`**，背面朝 `-Z`（贴北墙）。摆放旋转为 `root.rotation.y = turn * Math.PI / 2`，四个朝向的正面方向对应为：`0 → +Z`、`1 → +X`、`2 → -Z`、`3 → -X`。
- **室内结构净高参考**：
  - 地板顶面：`y = 0`
  - 内隔墙：总厚 `0.28`（向两侧房间各侵入半厚 `0.14`）；全高墙 `4.4`、半高墙 `1.6`、低墙 `0.32`
  - 外墙：内表面在房屋足迹边界 `±W / ±D`，高 `4.6`；外窗洞口 `y = 1.45..3.55`
  - 门洞顶高：内门顶 `3.55`，入口大门顶 `3.6`

### 允许与禁用的 `Kit` 原语（`src/harbor/bricks.ts`）

室内家具与地板、墙面、内门一律不绘制积木风格凸点。

| 类别 | 原语 | 说明 |
| --- | --- | --- |
| **严禁调用** | `k.stud`、`k.studs`、`k.gridStud`、`k.plate`、`k.brick` | 会生成积木风格凸点，违反室内无凸点规范 |
| **允许调用** | `k.box(x, y, z, w, h, d, color)` | 倒角积木风格方块，底面居中于 `(x, y, z)`、几何中心在 `(x, y + h/2, z)` |
| **允许调用** | `k.flat(...)` | 锐边平滑块，用于薄板、框条与装饰面 |
| **允许调用** | `k.cyl(...)` | 圆柱／圆台，底面居中 |
| **允许调用** | `k.tile(...)` | 光面无凸点砖片 |
| **允许调用** | `k.water.box(...)`、`k.water.cyl(...)` | 半透明水体或玻璃件，自动标记 `userData.water = true` 且 `castShadow = false` |

### 比例、配色与防 Z-fighting

- **积木风格 ABS 比例**：保持厚实积木块面与高饱和 ABS 塑料色系（禁止低饱和细杆写实低模）。标准人仔尺度基准：座面高 `0.95–1.10`、台面／桌面高 `1.55–1.72`、承重腿与框架厚 `>= 0.12–0.22`。
- **禁止共面 Z-fighting**：两块不同色积木朝向相同、互相重叠且外露的面，间距须 `>= 0.02`；方块与圆柱、错开的两个圆柱受光不同，同色也按不同色处理。两面深度相等时，显示哪一面随镜头变化，旋转、平移、缩放时就会闪烁。

### 共面核对

新增或改动零件后，逐件算出边界坐标，与相邻、相接、相交的零件比较：

- `box`／`flat`：`x ± w/2`、`y` 与 `y + h`、`z ± d/2`。
- `cyl`：端盖在 `y` 与 `y + h`。横放的圆柱（`cylX`、`cylZ`），端盖在轴向中心 `± 长度/2`。侧面不是曲面，高画质为 12 或 16 个平面，低画质为 6 个平面，低画质有两个侧面在轴心 `± 0.866 × 半径`。
- 旋转的零件：两块旋转角相同时，在它们的局部坐标里比较；只绕一个轴旋转时，沿该轴的两个端面坐标不变，照常比较。

以下接法容易产生共面，逐项检查：

| 接法 | 共面位置 | 处理 |
| --- | --- | --- |
| 横梁、台面、层板接侧板或立柱 | 端面与侧板的内、外表面 | 端面停在侧板厚度之内，距两侧表面各 `>= 0.02` |
| 两块零件的宽、深相同且中心相同 | 左右或前后侧面 | 外层饰条、包边每侧凸出 `0.02`，或内层每侧收进 `0.02` |
| 圆柱压在扶手、靠背、横杆上 | 圆柱端盖与方块端面 | 圆柱两端各凸出 `0.02` |
| 边框横梁接四角角块、立柱接顶梁 | 顶面与外侧面 | 角块比横梁宽时高出 `0.02`；横梁盖住角块时角块降低 `0.02` |
| 同轴圆柱套叠，或圆柱贴着方块侧面 | 圆柱侧面 | 同轴圆柱半径相差 `0.022` 以上，圆柱侧面与方块侧面错开 `0.02` |
| 多个圆柱拼成云朵、花瓣 | 顶面，同色也会闪 | 相互重叠的圆柱顶面逐个相差 `0.02` |
| 方块两端接圆柱组成长圆形 | 顶面或前后面，同色也会闪 | 圆柱或方块其中一种降低或收进 `0.02` |
| 物品放在层架上 | 物品穿过上层板，露出顶面 | 先算净空（上层底面 − 本层顶面），物品总高小于净空 |
| 同一高度重复排列的砖、菱形格 | 相邻砖重叠处的顶面 | 调整尺寸或间距使砖不重叠，或分成相差 `0.02` 的两层 |

- 错开后露出的面按造型决定：饰条、包边、把手露在外侧，梁和板的端面收进支撑件。错开后不得露缝或悬空，并继续满足[四类分层的净空约束](#四类分层的净空约束)。
- 座面、床面、台面等接触高度保持不变，优先移动装饰件和收边件。
- 低画质使用直角方块和平顶圆柱，平面比高画质大。圆角遮住的重叠在低画质会露出来，按零件的完整尺寸核对。
- `part` 零件核对静止位置，再核对 `owner-use.ts` 中动作停留的位置。

扫描脚本检查上述静止几何，覆盖高、低两种画质，输出每对共面的方向和零件参数。新增或修改家具三维模型后必须运行，无须用户提到；有共面时修正后重新运行。修改多件家具共用的函数或常量后，扫描全部家具：

```bash
node .agents/skills/farm-furniture/scripts/check-coplanar.mjs <家具ID> ...   # 省略 ID 时扫描全部家具
node .agents/skills/farm-furniture/scripts/check-coplanar.mjs <家具ID> --near   # 列出间距小于 0.02 的面
```

- 默认模式列出间距不超过 `0.002` 的面，交付时必须为 0 对。
- `--near` 用于核对本次新增和改动的零件，这些零件不得出现在结果中。
- 小人与手持道具用 [idle-farm-manor-owner-3d 的共面核对](../../idle-farm-manor-owner-3d/SKILL.md#5-共面核对)。两个脚本共用 `scripts/coplanar.mjs`。
- 脚本不检查活动零件的动作过程、家具与墙面或地板之间，以及两件家具之间的共面。

### 四类分层的净空约束

| 分层 | 必守净空与尺度规则 | 渲染器自动处理 |
| --- | --- | --- |
| `'wall'` | 背板严格 `z >= -0.86`（避让内隔墙半厚 `0.14`）；所有墙挂家具与壁灯保持 `d = 1` | `scene.ts` 自动将壁灯光位从中心沿正面偏移 `+0.35` |
| `'ceiling'` | 顶座齐平 `y = 4.20` 向下延伸（现行灯体底缘落在 `y ≈ 3.45..3.74`） | `scene.ts` 自动对灯具主体设 `castShadow = false, receiveShadow = true`，避免遮挡自身向下投影 |
| `'floor'` | 紧贴 `y = 0`，总高严格 `<= 0.07`，保证实心家具底座与机器人脚部不穿模 | 无门净空和靠墙限制 |
| `'solid'` | 靠墙摆放件背面同样避让 `-d + 0.14`，防止插入隔墙 | `scene.ts` 自动扫描 `min.y <= 0.55` 的不透明构件生成地面接触阴影，无需手动登记 |

### 构建函数归属与 3D 卡片缩略图

- 函数签名：`type FurnitureBuilder = (k: Kit, lamp: Kit, part: FurniturePart, display: Kit) => void`，类型在 `furniture-part3.ts`。
- `part` 构建可单独移动的零件，见[庄园主使用登记](interactions-and-integration.md#庄园主使用登记srcharborinteriorowner-usets)。
- `display` 只接收展示用的散放物品，例如餐桌上的餐具、食物、花瓶与烛台。卡片图显示这些物品；`furnitureModel(id, { placed: true })` 不生成，用于室内摆放与摆放预览。桌旗、桌布属于家具本体，写入 `k`。
- 餐桌的展示物品不直接写入 `display`，在 `furniture-part1.ts` 的 `tableTops` 登记中间摆设（`middle`）、一份餐具（`setting`）与各座位位置（`places`），构建函数调用 `layAll(display, tableTops.<ID>)`。机器人上菜时用同一份数据摆出中间摆设与庄园主座位的一份餐具。
- 按所属类别写入对应文件，再由 `src/harbor/interior/furniture.ts` 的 `furnitureBuilders` 汇总导出：
  - `src/harbor/interior/furniture-part1.ts`：`kitchen`、`bedroom` 的非照明家具
  - `src/harbor/interior/furniture-part2.ts`：`living`、`bathroom`、`toilet` 的非照明家具
  - `src/harbor/interior/furniture-part3.ts`：`study`、`hobby` 的非照明家具
  - `src/harbor/interior/furniture-lighting.ts`：全部 7 大类的 `*Lighting` 小类灯具
- 猫、狗、仓鼠、绵羊、兔主题的家具使用 `src/harbor/interior/animal-motifs.ts` 的毛色、五官、耳朵、爪印与小物（骨头、胡萝卜、毛线球、瓜子、鱼），同一动物在各家具上外观一致。头宽不小于 `0.5`。
- 桃子、柠檬、西瓜主题的家具使用 `src/harbor/interior/fruit-motifs.ts` 的颜色、图案（`peachOn`、`lemonOn`、`lemonSliceOn`、`melonRoundOn`、`melonWedgeOn`、`blossomOn`、`leafOn`，可画在正面、左右侧面与顶面）与整果（`peachBall`、`lemonBall`、`melonBall`、`melonDrum`）。图案宽不小于 `0.5`，整果半径不小于 `0.16`。
- 缺失构建函数会在 `furnitureModel()` 与 `furnitureCards()` 中直接抛错，不存在回退模型。
- **3D 卡片缩略图**：抽屉中的 `160×140` 卡片由 `furnitureCards()` 使用正交相机从 `(10, 14.5, 25)` 看向 `(0, 0, 0)` 离屏渲染，正面（`+Z`）与右侧（`+X`）面向镜头。造型设计须保证右前上方视角下主体轮廓、层次与细节清晰可辨。

## 灯光与自发光规范

### `def.light` 与 `lamp` Kit 强制配对

- 在目录声明 `def.light` 的家具，必须在构建函数中用第二个参数 `lamp` Kit 绘制发光灯罩、灯珠、火焰或屏幕几何；未绘制会导致房间亮灯且 UI 显示调光滑轨但灯具本体发黑。
- 未声明 `def.light` 的家具禁止向 `lamp` Kit 写入零件；否则在室内会呈现常驻熄灭灯罩。

### 默认色保留、调光覆写与 UI 初始模式

- `furnitureModel(id, options)` 构造时 `options.lampColor` 固定传入目录默认色 `def.light?.color`，同时记录 `lamp` Kit 每个实例的原始多色 `baseColors`。
- 玩家设置自定义灯色时通过 `setLampColor(color)` 覆写实例色与自发光；恢复默认时调用 `setLampColor(undefined)`，还原原始多色灯罩与目录默认自发光。
- 调光 UI 自动按 `def.light.color` 的 HSV 饱和度设定初始模式：`s <= 0.42` 进入「白光色温」模式，否则进入「彩光色相」模式；两者为独立模式切换，不拼在同一滑轨。亮度调节范围 `0–200%`。

### `priority` 分级与现行参数区间

| `priority` | 定位 | `intensity` 区间 | `distance` 区间 | `y` 高度区间 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `3` | 吸顶灯（`layer: 'ceiling'`） | `14.5–27` | `11.5–20` | `3.35–3.6` | 衰减系数 `1.05` 并带 `ceilingBounce`，优先选为房间主灯 |
| `2` | 高落地灯、明亮台灯 | `2.0–3.4` | `8.5–12.5` | `1.75–2.75` | `wy >= 2.1 && intensity >= 2.2` 时具备主灯阴影资格 |
| `1` | 常规壁灯、中等氛围灯 | `1.1–2.2` | `6–9.5` | `1.35–2.3` | 墙灯由 `scene.ts` 沿正面偏移 `+0.35` |
| `0` | 家具内置副灯（炉灶、屏幕、装饰灯等） | `0.75–1.65` | `4.5–7.5` | `0.85–2.0` | 仅作局部补光，避免抢占主灯位 |

### 主灯选取、烘焙、阴影与重算约束

- **确定性排序**：`allocateLamps` 与镜头无关，按 `priority` 降序 → `intensity` 降序 → `uid` 升序为每个房间排序。
- **实时主灯与烘焙**：
  - 每房间选 1 盏实时主灯：优先排名最高的吸顶灯；次选排名最高的高位亮灯（世界灯高 `wy >= 2.1` 且 `intensity >= 2.2`）；再选排名第一的灯。前两类在中、高画质下经 `RoomShadows` 投射单格房间阴影，低画质无灯光阴影。
  - 房间内其余全部灯具由 `RoomLightVolume` 在 CPU 上烘焙至覆盖全屋的三维光照纹理（水平步长 `0.25`、垂直步长 `0.4`、五朝向），灯数不设上限。
  - 摆放预览中的灯与确认摆放后的灯使用相同名次与受光数据（新摆放灯按最大 `uid` 排序）。
- **重算与画质切档禁令**：
  - 灯具的光不随昼夜与天气变化，只在布局、灯色、亮度、开关、预览或画质变化时由对应入口调用 `updateLampLights()`，仅重算发生变化的房间。严禁在每帧、`pan()`、`magnify()` 或其他镜头移动中重算灯光。
  - 画质切档禁止增删光源、重编着色器或重建渲染器。

## 室内盆栽夜光登记（`src/harbor/interior/potted-light.ts`）

对于室内盆栽类家具，若需要夜间亮灯时在叶片底部产生暖色漫反射辉光（如 `ldFiddleFig`、`ldMonsteraPot`、`hcSucculentStand`），须在 `src/harbor/interior/potted-light.ts` 的 `fittings` Map 中按家具 ID 登记局部坐标叶底灯：

- **大叶盆栽**：调用 `underLeaf(x, y, z, drop, radius)`，其中 `(x, y, z)` 为家具局部空间（旋转与平移前）的叶底灯中心，`drop` 控制朝向轴向下倾角（轴向量 `(-x, -drop, -z)` 归一化），`radius` 为作用半径。
- **多肉／莲座盆栽**：调用 `succulent(x, y, z)`，自动将光源置于 `(x, y + 0.32, z)`、半径 `0.32`、垂直向下照射。
- 功率默认值在 `forId()` 中读取（常规 `2.45`，多肉架 `2.25`）；需独立功率时同步核对 `uPotPower` 逻辑。
- 新登记的盆栽材质由 `scene.compilePrograms()` 在进入房屋加载阶段自动预编译，无需另行在渲染循环中触发编译。
