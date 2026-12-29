# 娱乐业与房屋管理栋实装

[经营规则](../game-design.md) · [时空胶囊](../expansion/10-time-capsule.md) · [反馈清单](../feedback-checklist.md)

2026-12-29 用户确认。用户原话与本文推导分别标注，未标注的条目为用户同意的推荐方案。

## 1. 城镇

- `addresses` 增加 `['entertainment',-12,-76]`、`['house',12,-76]`。娱乐业管理栋在商业管理栋旁，房屋管理栋在建造管理栋旁。
- 拆除中间两座公园（x −22..−2 与 2..22，z −104..−68）。前半（z −86..−66）为建筑、前庭与通道，做法与商业、建造管理栋一致。后半（z −104..−86.5，各约 22×18 格）各重做一座小花园，西侧保留溪流与睡莲主题，东侧保留日晷与花坛主题，与两侧现有后院协调。
- 四个管理员小人按现有岗位规则在楼前出现、巡访、夜间由机器人代班。

## 2. 岗位

| 岗位 ID | 页面名 | 默认性别 | 女 | 男 | 岗位专长（每级，10 级封顶） |
| --- | --- | --- | --- | --- | --- |
| `entertainment` | 娱乐 | 女 | 罗莎（病娇） | 卢西（腹黑） | 娱乐建筑营业收入 +5% |
| `house` | 房屋 | 男 | 琪珂（小恶魔） | 诺恩（吐槽役） | 管理员回礼胶囊每日总上限 +2% |

- 两岗插在 `managerIds` 的 `commerce` 与 `robot` 之间，参加送礼、心愿、回礼、麻将与桌游对手池。
- 「全员好感」成就人数随 `managerIds` 变为 17。已达成记录保留。

## 3. 娱乐建筑营业

- 每栋已摆放的娱乐建筑每天基础收入 72 铂金币，即每小时 3 个。新增娱乐建筑自动适用。
- 世界时钟每满 1 小时结算一次，按结算时的建筑与加成计算（用户：允许临时摆放停车场，不做处理）。
- 加成相加：管理员好感每级 +5%，停车场每座 +5%，旅店每座 +5%，帐篷每座 +1%。观光部分直接取 `commerceTrafficBonus(world).bonusBp`。
- 每次入账取整数，零头以万分之一铂金币为单位存档，累加到下次结算，不四舍五入。
- 离线收入受代管时长限制。使用时空胶囊不推进营业。出售庄园保留营业时钟与零头。没有娱乐建筑时时钟照常走，不入账。
- 收入不计入生产总值、金币收入或送礼额度。

模块 `src/game/entertainment-business.ts`：

```ts
export const entertainmentDailyBase = 72n
export type EntertainmentBusinessState = { clockRemainderMs: number, shellFractionBp: number, lifetimeShells: bigint }
export function newEntertainmentBusiness(): EntertainmentBusinessState
export function entertainmentIncome(world): {
  placed: readonly EntertainmentKind[]
  managerBp: number, trafficBp: number, parking: number, tavern: number, tent: number
  bonusBp: number            // managerBp + trafficBp
  hourlyBpEach: bigint       // 单栋每小时，万分之一铂金币
  hourlyBpTotal: bigint
  dailyBpEach: bigint, dailyBpTotal: bigint
  nextSettleMs: number       // 距下次结算的毫秒数
}
export function settleEntertainmentElapsed(world, elapsedMs: number): { shells: bigint }
```

存档字段 `world.entertainmentBusiness`。旧档缺少时用 `newEntertainmentBusiness()`。

## 4. 回礼胶囊每日总上限

2026-12-29 用户确定采用「房间布置完成度」。

全部管理员（含行脚商与机器人）当天回礼胶囊合计不超过总上限。每日任务、成就、远征与庄园拾遗的胶囊不受影响。已持有与已待领的胶囊不扣。

### 4.1 房屋额度

| 来源 | 满额 | 房间数 | 合格时最低 |
| --- | ---: | ---: | ---: |
| 保底 | 1,200 | — | — |
| `studioCabin` | 300／套 | 2 | 240 |
| `villa` | 900／套 | 5 | 540 |
| `villaLuxury` | 1,100／套 | 7 | 660 |
| `villaPalace` | 1,300／套 | 9 | 780 |

`studioCabin` 合格所需的五件家具分在两个房间，至少有一间达到 2 件，因此最低为 240。

- 只计已摆放且 `evaluateHouseQualification` 合格的房屋，不合格为 0。满额按首套原售价分档，不随第二套起的翻倍价变化。
- 房间内有至少 2 件不同款式（家具 ID 不同）的家具，即为已布置。子类以 `Lighting` 结尾的灯具不计。床头柜、书桌、壁炉等自带灯光但不属于灯具子类的家具计入，地毯与盆栽计入。同款多件算 1 件。房间按 `roomAtCell(layout, x, z)` 判定，与合格判定一致。
- 单套额度 `⌊满额 × (60 × 房间数 + 40 × 已布置房间数) / (100 × 房间数)⌋`。
- 家具价格、超过 2 件的数量、地板、墙面与门均不影响额度。

### 4.2 总上限与分配

- 总上限 `⌊(保底 + 房屋额度合计) × (100 + 2L) / 100⌋`，`L` 为房屋管理员有效好感等级（0–10）。12 套全部满额时为 12,000，房屋管理员 10 级时为 14,400。
- 换日结算时按当时的房屋与好感计算一次。各岗先按现有区间抽取，合计超过总上限时按比例向下取整，余数按岗位顺序各补 1 给仍低于原抽取值的岗位，合计恰好等于上限。
- 当天装修或送礼提高的上限，在下次换日生效。

### 4.3 模块接口

`src/game/house-capsules.ts`：

```ts
export const managerCapsuleBase = 1_200n
export const houseCapsuleQuotas: Readonly<Record<HouseKind, bigint>>   // 满额
export const furnishedRoomPieces = 2
export type HouseRoomProgress = { roomId: string, pieces: number, furnished: boolean }  // pieces 为不同款式数
export type HouseCapsuleEntry = {
  instanceId: number, kind: HouseKind, qualification: HouseQualification
  rooms: readonly HouseRoomProgress[], furnishedRooms: number
  quota: bigint, fullQuota: bigint
}
export function houseRoomProgress(layout: HouseLayoutDef, interior: HouseInterior | undefined): HouseRoomProgress[]
export function managerCapsuleLimit(world): {
  base: bigint, houses: readonly HouseCapsuleEntry[], houseTotal: bigint
  managerPercent: number, total: bigint
}
export function shareCapsules(draws: readonly bigint[], limit: bigint): bigint[]
```

### 4.4 界面

界面只写「已布置 4／5 间」，不显示分数，也不列房间名。房屋未合格时，房屋页与室内均不显示已布置房间数。

## 5. 管理页

两页沿用商业页的共用组件、角色横幅与夜班规则，从右上角菜单、城镇建筑与管理员气泡进入。

**娱乐页**：总览只显示每小时收入（一位小数），行内「？」讲解加成。每种娱乐建筑一张卡，手机宽度每行两张：
- 已摆放：该栋每小时收入，按钮「进入」（打开对应大厅，存在未完对局时沿用现有续局流程）与「查看」。
- 未摆放：有库存显示「去摆放」，不收费。无库存显示「前往建造」与价格，铂金币不足时禁用并说明。

**房屋页**：总览显示每日回礼胶囊上限（按当前状态，标为「明日上限」），组成由行内「？」讲解。逐套列出已摆放房屋，每行两张，单数时最后一张占整行：名称、房型、是否合格（未合格时不列缺少的条件）、已布置房间数（仅合格房屋）、提供的额度／满额，按钮「进入」与「查看」。随后按四种房型列出已建数量／3 与「前往建造」或「去摆放」。

「查看」关闭页面，镜头从当前位置平移到该建筑（缩放与朝向不变），到达后弹出现有的建筑操作气泡。平移途中玩家操作地图时，镜头停在当前位置，不弹气泡。「进入」复用 `openHouse` 与 `entertainmentPages` 现有入口。

## 6. 文案与图片

- 管理员台词只写简体中文，其余语言由用户另行安排（用户原话）。缺词条时现有 `t()` 回退到简体中文。
- 按钮、标题等界面短文案写入全部 12 种语言。
- 缺少的图片只记录与编写提示词，不生图。两页横幅背景已到位并接入。娱乐业沿用 `entertainment-hub`。四种房屋图标已由用户生成并接入房屋页卡片。
