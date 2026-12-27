# 管理员串门

## 需求

用户原要求：

1. 有一定概率一名管理员来串门，由庄园主接待，进入串门事件。
2. 事件期间庄园主不睡觉。
3. 串门角色做除睡觉以外的所有家具互动。
4. 餐桌有 2 个座位可用时，机器人做两人份的餐食。
5. 串门角色和庄园主有聊天互动。
6. 沙发支持双人时一起看电视；一起使用兴趣房家具。整理哪些兴趣房家具支持双人。
7. 串门事件持续 10 分钟。
8. 聊天只有动作，不需要台词。
9. 串门结束后不设冷却。
10. 玩家离开房屋时串门随即结束，再次进入时访客不在。不写入存档，不做任何记录。
11. 访客与庄园主可以在多人沙发上交流、在空餐桌边交流、站着交流。机器人与庄园主的交流同样有这三种。
12. 串门期间庄园主几乎都在和访客互动。

只改房屋室内的画面表现。存档、经济数值、家具价格、占地、灯光参数不变。沿用[兴趣房家具使用](2026-12-27-owner-hobby-use.md)与[客厅沙发、厨房用餐与人物避让](2026-12-27-living-kitchen-use.md)的坐标约定与状态机。

## 双人家具

| 家具 | 座位组合（使用位序号） | 一起使用时的动作 |
| --- | --- | --- |
| 台球桌 `hgPoolTable` | 0＋2 | 轮流击球：甲开球 → 乙库边球 → 甲第二杆 |
| 桌游桌 `hgBoardGameTable` | 0＋1、2＋3（对面座） | 轮流掷骰、走子，各两回合 |
| 投影幕 `hgProjectorScreen` | 1＋2 | 并排席地观看 |
| 吧台 `hgMiniBar` | 0＋1 | 两张凳子对饮，互相举杯示意（两人相距 1.84，杯子不相碰） |
| 奶油双人沙发 `lsCreamLoveseat` | 2＋3（新增，仅双人用） | 一起看电视、听音乐或休息 |
| 焦糖皮沙发 `lsCaramelLeather` | 1＋2 | 同上 |
| 鼠尾草绿转角沙发 `lsSageSectional` | 0＋2 | 同上 |

其余家具为单人使用：

- 立式钢琴、三角钢琴：琴凳宽约 1.6，人宽约 1.4，坐不下两人。
- 画架、吉他音箱、陶轮、缝纫台、跑步机、动感单车、街机：只有一个操作位或一件器具。
- 哑铃架：可取下的哑铃只有一对。
- 多肉花架：只有一只水壶的浇水动作。
- 天鹅绒躺椅：两个使用位互相重叠。灰色扶手椅：单座。

5 张餐桌都有 4 个以上座位。

## 行为

### 数值

| 项目 | 数值 |
| --- | --- |
| 首次判定 | 每次进入房屋，迎宾结束后 10–20 秒 |
| 判定的概率 | 首次 60%，之后每次 30% |
| 再次判定的间隔 | 120–180 秒，未中后与串门结束后相同 |
| 串门时长 | 600 秒，从访客进门问候起算，按真实时间计算 |
| 两次共同活动的间隔 | 2–5 秒；没有可行的活动时 3 秒后重试 |
| 共同活动的权重 | 一起使用双人家具 50%、陪同 25%、交流 25% |
| 停止开始新餐食 | 剩余不足 100 秒 |
| 收尾等待上限 | 60 秒 |

串门状态只属于当前打开的室内场景，场景销毁时一并清除。

### 流程

1. **判定**：房屋合格、不在摆放编辑、没有迎宾与机器人聊天、没有餐食进行、新手引导未锁定房屋时才判定。命中后从 14 名管理员（机器人除外）中随机选一名；性别取该管理员当前设置。首次判定出结果前，以及命中后到访客进屋前，机器人不开始做饭；已经开始的一餐做完后访客才来。现在不接受串门（新手引导锁定房屋）时照常做饭。
2. **接待**：庄园主做完手头的事，走到门内接待位。访客在门外淡入，走进门内。两人相对点头致意。
3. **停留**：共同活动一项接一项，间隔内两人闲逛或看窗外。庄园主不单独使用家具，机器人不找庄园主聊天。共同活动有三类，按权重抽取；抽中的不可行时改做其余各类，上一次做过的那类排在最后：
   - 一起使用双人家具。
   - 陪同：访客使用单人家具（钢琴、画架、跑步机、单人椅等），庄园主站在旁边看着访客，每隔 3–6 秒打一次手势。两个座位没法同时使用的双人家具也归入这一类。
   - 交流：见[交流的地点](#交流的地点)。
4. **用餐**：机器人按原有间隔做饭。访客与庄园主各有一个够得着的座位时做两份：灶台做一次 → 端第一份 → 回灶台取第二份 → 端第二份 → 喊用餐 → 两人入座 → 分两趟收回 → 清洗。两份是同一种菜单，或都是餐桌原有的物品。只有一个座位够得着时做一份，由庄园主吃，访客这段时间单独使用家具，庄园主吃完后过去陪同。
5. **道别**：满 10 分钟后不再开始新活动，正在进行的活动与用餐先做完。访客走到门内，庄园主走到接待位，两人点头道别，访客走出门外淡出。庄园主恢复原来的行为，包括睡觉。

### 交流的地点

访客与庄园主、机器人与庄园主共用以下规则，只有动作，没有台词：

| 地点 | 条件 | 动作 |
| --- | --- | --- |
| 多人沙发 | 上表 3 件双人沙发，两个座位都够得着，没有人使用 | 坐着转向对方，轮流打手势、点头、发笑。不开电视和音响 |
| 空餐桌 | 任一餐桌有两个够得着的座位，没有餐食进行 | 拉开椅子坐下，动作同上 |
| 站着 | 两人之间有可站立的邻格 | 沿用现有的站立聊天动作 |

- 每次在当前可行的地点中等概率选一种，再在该地点内随机选家具与座位。
- 坐着交流每次 12–20 秒。
- 在餐桌边交流期间机器人不开始做饭。
- 机器人坐下时使用拆分出的坐姿网格，规则与管理员相同；穿雨衣、端托盘或有差事时不坐下。
- 机器人与庄园主的交流沿用原有的触发间隔；从接待到访客离开期间不触发。

### 避让

- 机器人对庄园主和访客都让路。
- 访客与庄园主互相挡住时，访客等 `0.9` 秒后绕行，庄园主等 `2.5` 秒后绕行；绕不开时放弃目标。
- 一方正在使用或正走向的家具，另一方不选；共同活动除外。机器人不打理任何一方正在使用的家具。

### 用户未提、为使目标成立而补齐的环节

1. 管理员模型的腿没有膝关节：运行时把腿部构件在膝高处拆成大腿与小腿，只供坐姿网格使用，站姿外观不变。
2. 两人用同一件家具时，先离开的一方只复位自己动过的零件，后离开的一方复位整件家具。
3. 串门期间不会有第二名访客。
4. 进入摆放编辑时三人都隐藏，计时继续，退出后恢复。房屋变为不合格时访客直接离开。
5. 任一方的共同活动被打断时，另一方同时起身。
6. 玩家与机器人对话时机器人原地停留，访客与庄园主照常活动。
7. 两人聊天的手势错开，不同时做同一个动作。
8. 陪同的站位与访客在同一房间，离使用位 2.2–5，不挡访客上下家具的停靠格与路线。沙发正前方（会挡住电视）与门口只在没有其他位置时才站。
9. 陪同途中开饭：访客也有一份时，庄园主已在旁边或正走过去的，等访客做完再一起去，还没动身的先去入座；只有庄园主有份时，庄园主先去吃。

### 不变

迎宾流程、机器人与庄园主交流的触发间隔与站立动作、单人使用家具的动作与时长、单人用餐流程、没有访客时的睡觉概率。

## 冻结接口

坐标、`Cell`、`NavPoint` 等沿用现有定义。未列出的现有导出保持不变。

### `src/harbor/interior/robot-nav.ts`

```ts
export type NavCell = { readonly x: number; readonly z: number }
// One cell or several.
export type NavAvoid = NavCell | readonly NavCell[] | null
```

所有现有的 `avoidCell` 参数与字段改为接受 `NavAvoid | undefined`，单格语义不变；`avoidRoute` 不变。

### `src/harbor/interior/owner-actor.ts`

```ts
export type HouseFigureSource = {
  readonly key: string
  build(): { readonly standing: Moulding[]; readonly seated: Moulding[] }
}

// HouseOwnerOptions 新增
figure?: HouseFigureSource        // 给定时代替 appearance，setAppearance 不起作用

// OwnerPeerContext 新增
readonly id: 'robot' | 'mate'
readonly claimedFurnitureUids: readonly number[]

// OwnerActorState 新增
readonly claimedFurnitureUids: readonly number[]   // 正在使用的，加上正走向的家具
readonly task: OwnerTask

export type OwnerTask = 'none' | 'going' | 'ready' | 'using' | 'leaving' | 'gone'

// 两人共用一件家具的约定。由协调者创建，两个控制器持有同一个对象。
export type SharedUse = {
  readonly uid: number
  readonly slots: readonly [number, number]   // 按 role 取
  readonly duration: number
  readonly pick: number
  readonly companionUid: number | null
  readonly talk: boolean          // 坐着交流。餐桌按 diningUse 的座位，不上菜
  elapsed: number                 // 协调者在两人都就位后推进，封顶 duration
  readonly inPlace: [boolean, boolean]
  broken: boolean
}
export type SharedUsePlan = { readonly approachCell: NavCell }  // 其余字段不透明

// HouseOwnerController 变更与新增
update(dt, timeSec, timePeriod, peers: readonly OwnerPeerContext[], cameraAngle?)
startSocialWait(wx, wz, withPeer?: 'robot' | 'mate')            // 默认 'robot'，等待时面向该同伴
startSocialChat(wx, wz, durationSec, beat?: number)            // beat 错开两人的手势，默认 0
stageWelcomeOutside(fadeIn?: boolean)                          // 默认 false
setSleepAllowed(allowed: boolean): void       // 关闭时不选床，正在睡或走向床时起身
setSoloUseAllowed(allowed: boolean): void     // 关闭时不选家具；已开始的不打断。不影响 goAlone
planAlone(): readonly AloneUsePlan[]          // 现在可单独使用的家具，随机顺序；不空闲时为空
goAlone(plan: AloneUsePlan): boolean          // 走过去使用；task 保持 'none'
goAndWait(point: NavPoint, lookWx: number, lookWz: number): boolean
planShared(uid: number, slot: number, taken: readonly NavCell[], talk?: boolean): SharedUsePlan | null
goToShared(plan: SharedUsePlan, shared: SharedUse, role: 0 | 1): boolean
startShared(): void             // 两人都 'ready' 时由协调者在同一帧调用
cancelTask(): void              // 'none' 时无动作；'using' 时起身
startDeparture(): void          // 从门内走出门外并淡出，结束后 task 为 'gone'
```

`task` 的含义：

| 值 | 状态 |
| --- | --- |
| `going` | `goAndWait` 或 `goToShared` 的路上 |
| `ready` | 到达并等待。`goAndWait` 面向给定位置，`goToShared` 面向家具 |
| `using` | 从 `startShared` 到回到停靠格 |
| `leaving`、`gone` | `startDeparture` 的过程与结束 |

`goAndWait`、`goToShared` 只在 `freeForSocial` 为真时受理，否则返回 `false`。走不到时 `task` 回到 `none`。`task` 不为 `none` 时，用餐请求排队等待，`freeForSocial` 为 `false`。

### `src/harbor/interior/owner-use.ts`

```ts
// UseSpec 新增：单人只用前几个使用位。缺省为全部
readonly soloSlots?: number

export type PairSpec = {
  readonly slots: readonly (readonly [number, number])[]
  readonly minSec: number
  readonly maxSec: number
}
export function pairUse(id: string): PairSpec | null

// UseSetting 新增
readonly pair: { readonly role: 0 | 1; readonly mateSlot: number; readonly talk: boolean } | null

// 坐着交流的座位组合：双人沙发与全部餐桌（对面座在前），时长 12–20 秒
export function pairTalk(id: string): PairSpec | null
// talkOnly：不建道具、音符与水壶，只能用于 talk
export function createOwnerUseStage(propMaterial: T.Material, talkOnly?: boolean): OwnerUseStage
```

`pair` 为 `null` 时所有动作与现在完全一致。两人的 `frame.elapsed`、`frame.duration`、`pick` 相同。

### `src/harbor/interior/shared-play.ts`（新）

```ts
export type FurnitureShare = {
  // 同一 base 与 user 每次返回同一个对象
  lease(user: 0 | 1, base: FurniturePlay | null): FurniturePlay | null
}
export function createFurnitureShare(): FurnitureShare
```

### `src/harbor/figures/seated.ts`（新，不引入其他造型）

```ts
// 骨骼 0–5 的站姿构件 → 带小腿骨骼 6、7 的坐姿构件
export function seatFigure(parts: readonly Moulding[]): Moulding[]
```

### `src/harbor/figures/visitor.ts`（新，按需加载）

```ts
export function visitorFigure(role: VisitRole, gender: ManagerGender): HouseFigureSource
```

### `src/harbor/interior/meal-service.ts`

```ts
// MealServiceOptions 新增。串门中且可以入座时返回访客，否则 null
guest: () => HouseOwnerController | null
```

### `src/harbor/interior/robot-actor.ts`

```ts
update(dt, timeSec, rain, peers: readonly RobotPeerContext[], skipDoorEval?)

// HouseRobotOptions 新增
furniturePlay?: (uid: number) => FurniturePlay | null
onFurnitureShadow?: () => void
// RobotActorState 新增。没有 'leaving'、'gone'
readonly task: OwnerTask
readonly claimedFurnitureUids: readonly number[]
// HouseRobotController 新增，语义与庄园主的同名方法相同，只支持 talk
planShared(uid, slot, taken, talk?): SharedUsePlan | null
goToShared(plan, shared, role): boolean
startShared(): void
cancelTask(): void
```

### `src/harbor/interior/visit.ts`（新）与 `scene.ts`

```ts
export type VisitRole = Exclude<ManagerRoleId, 'robot'>
export type VisitCandidate = { readonly role: VisitRole; readonly gender: ManagerGender }
export type VisitSource = {
  readonly candidates: () => readonly VisitCandidate[]   // 空数组表示现在不接受串门
}
// HouseInteriorScene 新增
setVisitSource(source: VisitSource | null): void
```

## 所有权

| 任务 | 文件 |
| --- | --- |
| A 双人动作与造型 | `owner-use.ts`、`shared-play.ts`、`figures/seated.ts`、`figures/visitor.ts` |
| B 人物控制器 | `owner-actor.ts` |
| C 机器人与用餐 | `robot-nav.ts`、`robot-actor.ts`、`meal-service.ts`、`meal-props.ts` |
| D 串门流程与接线 | `visit.ts`、`shared-run.ts`、`scene.ts`、`house-interior-ui.ts` |
| 项目经理 | 本文、`docs/feedback-checklist.md`、家具 skill |

## 状态

已实装（含需求 12 的停留流程），项目经理读 diff 核对。未验证：编译、测试、渲染与实机运行均未进行（用户未要求）。

渲染时需核对：管理员与机器人的坐姿网格（衣摆与椅背、沙发靠背是否重叠）；奶油双人沙发两人间距 1.40 时手臂是否相碰；两份餐具同桌时是否互相重叠。
