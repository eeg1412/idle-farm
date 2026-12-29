# 房屋室内外代班机器人与自动开关门式样书

日期：2026-12-22  
状态：已实现并完成生产构建（未执行自动化测试与实机浏览器预览）

## 1. 目标与适用范围

- 在房屋三维场景（`src/harbor/interior/`）中常驻 1 名代班机器人（形象实时跟随 `world.managers.roles.robot.gender`，在 `female` 穗序与 `male` 衡尺间同步）。
- 机器人可在室内全部可达房间及室外围栏庭院内自主巡航，执行室内外家务与家具互动，遇雨在室外自动穿戴共通黄色雨衣／雨帽，经过室内门与南墙入户双开门时触发门扇平滑自动开关。
- 机器人属于纯表现层，不写入 `world` 存档，不修改任何经济产出、订单、好感或大地图 `staff.ts` 班表。
- 保持房屋懒加载隔离边界：室内机器人只直接导入 `src/harbor/figures/robot-female.ts`、`robot-male.ts`、`parts.ts` 及 `citizens.ts` 的 `bake`/`hipHeight`/`stepLeg`，严禁导入 `src/harbor/figures/index.ts` 或其余 24 位城镇管理员模块。

## 2. 冻结接口与模块分工

### 2.1 `src/harbor/figures/robot-female.ts` 与 `robot-male.ts`
- 两版角色的圆形黄铜青绿耳麦传感器从 `head.features` 移至 `head`（归入 `underRainwear` 区间）。常规晴天与室内渲染外观不变；室外穿戴共通雨帽时耳麦随头发收起，不穿出雨帽侧壁（`0.673`）。
- 机械颈部、男版右人耳与左脸颊青绿状态点保留在 `head.features`。

### 2.2 `src/harbor/interior/materials.ts`
- `createInteriorBrickMaterial(width, depth, ambientScale = 0.24, lampUniforms?, vertexColors = false)` 增加可选参数 `vertexColors`（默认 `false`），传入 `brickPlastic(vertexColors)` 并写入 `customProgramCacheKey`，使带顶点色蒙皮网格（机器人与雨衣）自动按 `vInteriorWorldPos.xz` 享受室内外无缝受光切换与房间灯池裁切。
- 室内 5 款内门与 3 款别墅南墙双开入户门保留门框、门槛、门楣在静态合批网格中；仅可动门扇（含门扇内嵌玻璃片）拆出为绕铰链轴旋转的独立 `THREE.Group`，分别挂载在 `innerWalls.full` 与 `wallGroups.south.full` 下，严格遵守「仅全墙模式显示门」及外墙透视隐藏规则。
- `HouseShell` 新增方法：
  - `setDoorOpen(doorKey: string, angleRad: number): void`
    - `doorKey === 'entrance'`：左右两扇入户门均向室内（`-Z`）对称内开 `Math.abs(angleRad)` 弧度。
    - 室内门 `doorKey`（`x:<x>,<z>` 或 `z:<x>,<z>`）：单扇门绕 `-u` 侧门框铰链旋转 `angleRad` 弧度（`axis === 'x'` 时正角向 `-Z` 开、负角向 `+Z` 开；`axis === 'z'` 时正角向 `+X` 开、负角向 `-X` 开）。
  - `getDoorOpen(doorKey: string): number`：返回当前记录的角度值（弧度）。

### 2.3 `src/harbor/interior/robot-interactions.ts`
- 导出类型：
  - `RobotActionId = 'sweep' | 'wipe' | 'dust' | 'water' | 'trim' | 'tidy' | 'tinker' | 'inspect'`
  - `ActionHeight = 'low' | 'mid' | 'high'`
  - `ApproachMode = 'front' | 'frontOrSides' | 'anySide' | 'onCell'`
  - `ToolId = 'none' | 'broom' | 'cloth' | 'duster' | 'wateringCan' | 'shears'`
  - `ParticleKind = 'none' | 'dust' | 'water' | 'leaf'`
  - `InteractionSpec = { action: RobotActionId; height: ActionHeight; approach: ApproachMode; tool: ToolId; particle: ParticleKind; minSec: number; maxSec: number }`
- 导出函数：
  - `resolveFurnitureInteraction(def: FurnitureDef): InteractionSpec | null`
    - 第一层按 25 个 `sub` 提供默认映射；第二层按 `id` 覆写特例（如 `ldFiddleFig`/`ldMonsteraPot`/`hcSucculentStand` 覆写为 `water`，`ldGeoRug`/`ldPersianRug`/`ldRoundPlushRug` 覆写为 `sweep` + `onCell`，`wall`/`ceiling` 除 `hgProjectorScreen` 可在其前方格 `inspect` 外不作为贴近互动目标）。
  - `CHORE_SPECS`: `sweepIndoor`、`sweepOutdoor`、`waterOutdoor`、`trimOutdoor`、`inspectWindow`、`inspectGarden` 的标准 `InteractionSpec`。

### 2.4 `src/harbor/interior/robot-nav.ts`
- 统一双域寻路，室内以 `(x, z)` 格子为节点（仅 `layer === 'solid'` 家具阻挡），跨房仅经 `layout.doors` 连通，入口经 `layout.entrance` 连接室外庭院图。
- 室外庭院节点图与 `materials.ts` 严格同源：仅覆盖 `villa` / `villaLuxury` / `villaPalace` 围栏内的南门台阶、南门主步道、绕屋石板散步道环线及花坛／灌木／喷泉旁园艺作业点，严禁穿入花坛、喷泉、灌木或围栏外。
- 导出类型与核心 API：
  - `NavPoint = { wx: number; wz: number; y: number; zone: 'indoor' | 'outdoor'; cell?: { x: number; z: number }; doorKey?: string; pushSign?: number }`
  - `RobotTarget`: 描述目标点位、目标朝向 `faceYaw`、`InteractionSpec`、`furnitureUid?: number`、`isOutdoor: boolean`。
  - `InteriorNavigator` 类／工厂：
    - `rebuild(interior: HouseInterior, blockedExtra?: ReadonlyArray<{ x: number; z: number }>): void`
    - `isCellWalkable(x: number, z: number): boolean`
    - `computeReachable(start: NavPoint): ReachableSet`（全屋 BFS，判定可达室内格与是否可达室外）
    - `pickNextTarget(current: NavPoint, rain: number, lastTargetKey: string, rng: () => number): { target: RobotTarget; path: NavPoint[] } | null`
    - `findPath(start: NavPoint, goal: NavPoint): NavPoint[] | null`
    - `findNearestSafeCell(wx: number, wz: number): NavPoint`（4 层防卡死：先同连通片 BFS 寻最近空格，若当前格被覆盖且无可达空格则回退至受 `doorClearanceCells` 永久保护的南大门内侧净空格）
    - `entranceGroundY(wz: number): number`（`z <= D + 0.8` 为 `0`，`z >= D + 2.0` 为 `-0.34`，其间沿 3 级石阶平滑过渡）
    - `evaluateDoorTriggers(wx: number, wz: number, moveDx: number, moveDz: number): Map<string, number>`（返回每扇门的目标开合角度：机器人距门洞中心 `<= 2.2` 时按前进方向输出 `±88°`／大门内开 `+88°`，离开 `> 2.3` 且延迟 `0.35s` 后回 `0`）。

### 2.5 `src/harbor/interior/robot-motion.ts`
- Registry 驱动的 6 骨骼姿态引擎：`MOTION_REGISTRY: Record<RobotActionId, MotionFn>` + `TOOL_BUILDERS: Record<Exclude<ToolId, 'none'>, () => Kit>`。
- 8 种原型均为站姿上身＋双臂复合运动，不触发坐姿腿部穿裙问题；5 件积木风格手持道具（`broom`、`cloth`、`duster`、`wateringCan`、`shears`）挂载于右手骨骼并按需懒构建缓存，均设为 `raycast = noPick`；3 种轻量体素微粒（`dust`、`water`、`leaf`）使用固定小池（每套 `<= 6` 枚小方块 `Mesh`）零 GC 复用。

### 2.6 `src/harbor/interior/robot-actor.ts`
- `createHouseRobot(opts)`:
  - 缩放固定 `0.90`，使用 `createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lampUniforms, true)`。
  - `castShadow = false`、`receiveShadow = true`，脚底附带跟随移动的软接触阴影贴片（复用 `createContactShadowTexture` 风格的轻量圆形径向渐隐贴图，零每帧阴影贴图重绘开销），全部子网格 `raycast = noPick`。
  - 室外且满足 `needsRainwear(rain, wearing)` 时自动切换共通黄色雨衣／雨帽；进入室内立即脱下雨衣。
  - 暴露：`root: T.Group`、`setGender(gender: 'female' | 'male'): void`、`syncInterior(interior: HouseInterior, editPreview?: InteriorEditPreview | null): void`、`update(dt: number, timeSec: number, rain: number): { doorTargets: Map<string, number>; movingOrActing: boolean }`、`dispose(): void`。

### 2.7 `src/harbor/interior/scene.ts` 与 `src/view/house-interior-ui.ts`
- `HouseInteriorScene`：
  - 构造与 `sync` 接收可选 `robotGender?: 'female' | 'male'`（默认 `'female'`）；
  - `prepare` 阶段完成机器人装配并加入场景；
  - `sync` 与 `setEditPreview` 同步最新家具与编辑预览给机器人（落位覆盖脚下时实时避让，删除/移动互动中家具时平滑收招）；机器人与庄园主相遇时的让路规则见[人物避让](2026-12-27-living-kitchen-use.md#人物避让)；
  - `frame` 中推进机器人状态机并按阻尼驱动 `shell.setDoorOpen(...)`；仅当可见门扇角度变化超过 `0.08 rad` 且距上次阴影刷新超过 `100ms` 时置 `shadowDirty = true`；
  - `dispose` 完整释放机器人骨骼、材质、道具与接触阴影。
- `house-interior-ui.ts`：
  - 读取 `world?.managers?.roles?.robot?.gender === 'male' ? 'male' : 'female'` 传入 `HouseInteriorScene` 构造与 `sync`。

## 4. 点击对话、头顶心愿气泡与 15 类防冲突环境台词

- **3D 命中、转向与投影**：
  - `robot-actor.ts` 提供 `hitTestRay`（包围盒半宽 `0.95`、高 `3.1`）、`getHeadWorldPosition`（头顶 `posY + 3.02`）、`getTapSnapshot` 与 `setTalking(active, cameraPos)`（对话期间暂停巡航并平滑转向面向镜头，收起手持道具）。
  - `scene.ts` 将 `pick` 扩展为 5 参签名 `pick(sx, sy, ignoreFurniture = false, pickDoors = false, includeRobot = false)`，仅在常规浏览态传 `includeRobot = true`；编辑、涂装与长按移动家具严格保持 `includeRobot = false`。新增 `getRobotChatContext`、`getRobotHeadScreenPosition` 与 `setRobotTalking`。
- **头顶心愿气泡与大地图一致的对话／送礼链路**：
  - `house-interior-ui.ts` 在 `surface` 之上、`hudLayer` 之下挂载大地图共用的[角色头顶心愿气泡](../development.md#角色头顶心愿气泡)。气泡为奶油底 `0xfff6df`、棕描边 `0x5a3a22`，最多横排 3 项物品，最小触控热区 `44×44`。仅在非编辑、非涂装、非弹窗、非对话、头顶未进入顶部 HUD 安全区且存在今日未满好感上限心愿时显示。
  - `canvas-ui.ts` 对 `robot` 放开 `managerWishes` 的 `nightShift` 限制（室内全天 24 小时展示心愿），并将 `startMapChat` / `startMapThanks` 与 `drawOnboarding` / `onboardingUnderModal` 的入口扩展至 `activeHouse`，使点击心愿气泡或点击机器人复用完全一致的立绘浮层、内嵌物品图标、`「送礼」` 按钮及送礼后原地切感谢表情。
- **15 类防冲突日常对话池与心愿台词（全 12 国语言同步）**：
  - 在全部 12 种语言的 `src/locales/<lang>/dialogue.ts` 的 `robot.female` 与 `robot.male` 下追加 `mapWish`（男女各 5 条，含 `{item}`）与 `houseChat`（15 池 × 2 条 = 男女各 30 条）：`noLampDay`、`darkRoom`、`litRoom`、`rainIndoor`、`rainOutdoor`、`morningClear`、`dayClear`、`eveningClear`、`nightIndoor`、`nightFirefly`、`housework`、`emptyHouse`、`noBed`、`noToilet`、`noKitchen`；原有保护区词条零改动。
  - `estate-manager-chat.ts` 的 `houseRobotChatLine(ctx)` 严格只从当前所有条件完全成立的池中加权抽取，并按说话人记录上一次池与上一次句以轮换话题，杜绝与当前时间、天气、灯光或室内外位置冲突的台词。
- **入住提示与讲解**：
  - 房屋未满足 `evaluateHouseQualification` 时，`house-interior-ui.ts` 在房屋名胶囊下方显示 `house.moveIn.hint` 与共用「？」（`src/view/help-mark.ts`）。房屋新手课程锁定、摆放家具与铺设材质期间不显示。
  - 点按后经 `onExplainMoveIn` 进入 `startMapChat`，机器人逐句说明：入住检测未通过、缺少的家具分类、没有灯的房间数。没有缺项的句子不出现；全部房间没有灯时使用 `lightsAll`。不说房间名，因为户型表中的房间名与玩家实际用途无关。讲到部分房间缺灯这一句时，用 `setTalkRooms` 高亮这些房间的地板，这一句点过或讲解结束后熄灭。
- **布置提示与讲解**：
  - 房屋合格且仍有未布置的房间时（`houseRoomProgress`，每间至少 2 件不同家具，灯具不计），左上显示 `house.furnishing.hint`「已布置 3／6 间」，右侧为共用「？」。未合格时只显示「尚不能入住」。全部布置后消失。隐藏条件与入住提示相同。
  - 点按后经 `onExplainFurnishing` 由机器人讲解两句：布置房间提高回礼胶囊上限；未布置的房间数与每间所需件数。讲第二句时高亮这些房间的地板。
  - 合格条件为床铺、马桶坐便、浴缸淋浴、厨柜灶台、餐桌椅五类家具各至少一件，且每个房间至少一盏灯具。家具不限所在房间，灯具开关与亮度不影响判定。

## 5. 行为边界与未验证项

- 严格保留：现有 139 件家具模型、编辑／涂装点选命中、灯光池与 3 盏阴影槽确定性分配、全墙/半墙/矮墙显隐规则、存档格式、大地图班表与人类管理员台词保护区。
- 未验证项：本次未获单元测试与实机浏览器预览授权，交付后仅执行 `npm run build` 校验生产打包与懒加载分包，实机观感、门开合手感、室外雨衣切换、机器人点击对话、头顶心愿气泡跟随与送礼链路留待实机确认。
