# 2026-12-11 大地图轻度在线惊喜（庄园拾遗）式样书

状态：已实装。游戏构建、测试及运行未验证。素材审阅见[庄园拾遗气球木匣审图](../art-reviews/2026-12-11-estate-surprises.md)。

本文为面向 AI 代理实现的正式功能式样书。所有数值、随机流键名、结算边界、资源路径与交互规则均为强制要求；未列明允许变更的既有行为一律保持不变。

---

## 1. 需求背景与已确认目标

当前大地图已有天气、昼夜、巡走、心愿气泡等演出，但玩家在线回到大地图巡视时缺少轻度的即时正向交互反馈。

本次需求目标：
1. 在**完全不影响离线结算确定性**的前提下，为在线浏览大地图的玩家提供随机出现的轻度正向小惊喜。
2. 惊喜点**与场景机制无关**（不绑定晴雨、昼夜、建筑或管理员日程），采用**多外观通用小物件**（方案 C：小包裹、漂流瓶、迷你木匣，功能完全一致，仅视觉随机轮换）。
3. 点击即领，从**时空胶囊、普通研发点、装饰贝、随机产线 1–2 分钟进度**中随机发放 1 项。
4. 保持轻度无焦虑：同屏至多 1 个、刷出后不设倒计时消失、每日上限 6 次、领取后冷却 10–15 分钟（按现实时间计算）。

---

## 2. 冻结参数与通用规则

| 参数项 | 冻结值 | 说明 |
| --- | --- | --- |
| 同屏上限 | `1` 个 | 场上已有未领取物件时不再生成 |
| 每日领取上限 | `6` 次/自然日 | 按 `localCalendarDay(world.wallAnchorMs)` 重置，账号级计数 |
| 领取后冷却 | `600,000–900,000` ms（10–15 分钟） | 均匀抽取整数秒 `600..900` × 1,000 ms |
| 冷却计时方式 | 按现实时间计算 | 领取时写入冷却到期的墙钟时刻；前台、切换子页面、浏览器切后台、关闭页面与离线期间均计入 |
| 留存规则 | 无倒计时消失 | 切换至其他页面再回大地图仍保留场上未领物件；换日或 `sellFarm` 时清除 |
| 新手开场屏蔽 | `world.introPending === true` 时禁用 | 开场完成前不生成、不显示 |

### 2.1 持久化与账号级状态

- 保持 `schemaVersion = 3`、`formatVersion = 2` 不变。
- 在 `world` 上新增可选账号级字段 `estateSurprise`：
  ```js
  {
    day: 'YYYY-MM-DD', // 最近一次同步或领取的本地自然日
    claimed: 0,        // 当日已领取次数（整数 0..6）
    readyAtMs: 0,      // 可再次生成的墙钟时刻（毫秒，非负安全整数；0 表示无冷却）
    sequence: 0,       // 账号累计领取序号（非负整数，用于独立随机流）
  }
  ```
- **旧档迁移**：读档时若缺失 `estateSurprise` 字段，补全为 `{ day: localCalendarDay(world.wallAnchorMs), claimed: 0, readyAtMs: 0, sequence: 0 }`；`estateSurprise` 含 `cooldownMs`（整数 `0..900_000`）而无 `readyAtMs` 时，换算 `readyAtMs = world.wallAnchorMs + cooldownMs` 并删除 `cooldownMs`；`cooldownMs` 不是 `0..900_000` 内的整数时，存档校验失败，按无效存档处理。不改写其他字段。
- **周回保留（防卖庄刷取）**：`sellFarm` 完整保留 `world.estateSurprise`（含 `day`、`claimed`、`readyAtMs`、`sequence`），仅清除大地图视图中尚未领取的场上物件。
- **跨日重置**：当大地图前台同步或领取校验发现 `estateSurprise.day !== localCalendarDay(world.wallAnchorMs)` 时，重置 `day` 为当前本地自然日、`claimed = 0`、`readyAtMs = 0`（`sequence` 保持递增不重置），并清除旧日场上未领取物件。
- **离线与冷却**：`advanceWorld` 与离线结算流程**不得读写** `estateSurprise`；离线期间不生成物件、不触发任何奖励。冷却按现实时间到期，离线经过的时间计入冷却；到期判断只比较 `readyAtMs` 与当前墙钟时刻：游戏逻辑取 `world.wallAnchorMs`，画布生成判断取 `max(world.wallAnchorMs, Date.now())`。`wallAnchorMs` 只增不减，系统时间回拨后冷却在现实时间追上原墙钟锚点后继续计算。
- **系统时间回拨**：`readyAtMs` 大于「当前墙钟时刻 + `900_000` ms」时，将 `readyAtMs` 设为该上限。主循环每次前台同步拾遗状态且未换日时执行此检查。

---

## 3. 奖励池与结算规格

### 3.1 确定性随机流

- 每次成功领取使用独立随机流 `accountRandom(world.accountSeed, 'estate-surprise', BigInt(sequence))`，领取成功后 `sequence += 1`。
- 禁止使用 `Math.random()` 决定奖励类型、数值或目标产线；不得消费或扰动市场、研究、品质、行脚商、回礼等现有随机流。
- 领取后的下一次冷却时长由同一 `rng` 抽取：`cooldown = (600 + Number(rng.uniformBelow(301n))) * 1000`（600–900 整数秒），写入 `readyAtMs = world.wallAnchorMs + cooldown`。

### 3.2 奖励类型抽取与空产线兜底

1. 领取前先执行 `settleProduction(world)`，确保当刻已到点的批次先按正常生产完工入库。
2. 按固定顺序扫描当前全部**正在运行**（`Boolean(slot.recipe && slot.batch)`）的产线槽位，构造 `runningSlots`：
   - 设施：`facilities.C`、`facilities.L`、`facilities.F`、`facilities.M`（各组内按索引 `0..n-1`）。
   - 工位：`stations.I`、`stations.P`（各组内按索引 `0..n-1`）。
3. 抽取奖励类型：
   - 有运行中产线时，`uniformBelow(4n)` 的结果 0、1、2、3 依次对应时空胶囊、普通研发点、装饰贝、随机产线进度，各占 1/4。
   - 无运行中产线时，`uniformBelow(3n)` 的结果 0、1、2 依次对应时空胶囊、普通研发点、装饰贝，各占 1/3。

### 3.3 四类奖励详细规则

#### A. 少量时空胶囊（`kind: 'capsules'`）
- 候选档位：`[30n, 40n, 50n, 60n]`（4 档等权，由 `rng.uniformBelow(4n)` 抽取）。
- 发放方式：调用 `grantCapsules(world, amount)` 入账，计入账号时空胶囊持有数。

#### B. 普通研发点数（`kind: 'research'`）
- 候选档位：`[40n, 50n, 60n, 70n, 80n]`（5 档等权，由 `rng.uniformBelow(5n)` 抽取）。
- 发放方式：直接累加至 `world.researchPoints`（`world.researchPoints = (world.researchPoints ?? 0n) + amount`）。
- **口径**：固定平数，不乘订单普通研发点科技倍率，不乘订单管理员被动倍率。

#### C. 装饰贝（`kind: 'shells'`）

- 从 `[50n, 100n, 150n]` 等概率抽取一个数量，直接累加至 `world.decorationShells`，与本次领取次数、序号和冷却一起提交。普通研发点倍率及订单时长不影响金额。
- 抽中装饰贝时平均获得 100 贝，等于一段石板路的价格。每天领取 6 次，若每次都有产线运行，日均获得 150 贝，等于一件花坛的价格。若每次都无产线运行，日均获得 200 贝，等于一棵树的价格。以上为期望值。

#### D. 随机产线 1–2 分钟进度（`kind: 'progress'`）
- 候选时长：`[60_000, 90_000, 120_000]` 毫秒（60 / 90 / 120 秒，3 档等权，由 `rng.uniformBelow(3n)` 抽取）。
- 目标产线：由 `rng.uniformBelow(BigInt(runningSlots.length))` 从 `runningSlots` 等权抽取 1 条，记录 `{ slotKind, index, itemId: slot.batch.id }`。
- **单条产线快进结算**（在 `src/game/capsules.js` 新增并导出 `advanceSingleProductionSlot(world, target, durationMs)`）：
  - **世界时钟不动**：仅推进目标这一条设施或工位，`world.clockMs` 保持不变；其他产线、行情、订单计时、换日与管理员日程不受影响。
  - **不吃胶囊增效被动**：推进时长固定为抽得的 `60_000 / 90_000 / 120_000` ms，不受任务管理员的时空胶囊时长加成影响。
  - **设施槽位（`C / L / F / M`）**：
    - 复用 `facilityCompletions(world, facility, durationMs)` 计算 `[clockMs, clockMs + durationMs]` 内的完工次数。
    - 若产生完工：复用 `startFacility`、`deposit`、`productionContributionBatch` 结算产出并按真实时间重启末批（自动兼容农田/渔场岗位被动与 `planting`/`mining` 动画状态）。
    - 最后对该设施执行 `shiftSlots([facility], durationMs)`，将其当前批次的 `start`/`end` 及 `planting.start`/`mining.startedAt` 整体前移 `durationMs`。
  - **工位槽位（`I / P`）**：
    - 在虚拟时间线 `[clockMs, clockMs + durationMs]` 上仅对 `[station]` 运行事件循环，使用 `productionRestarter(world, [station], enqueue, {})` 处理同工位续批。
    - 每次完工通过 `deposit` 入库、调用 `recordOrderAcquisition` 与 `recordOrderProduction`（沿用 `capsules.js` 既有口径）。
    - 若某次完工后原料不足无法续批，该工位在完工处自然停工，剩余推进秒数自然耗尽、不结转。
    - 循环结束后若 `station.batch` 仍在运行，对该工位执行 `shiftSlots([station], durationMs)`。
  - **统计与产值**：推进期间实际完工的产物正常计入仓库库存、`stats.produced`、`productionValue`、`T`、活动权益与任务统计，并在同一保存事务中提交。

---

## 4. UI、操作流程与美术绘图规格

### 4.1 操作流程与状态流转

```mermaid
flowchart LR
    A[现实时间到达 readyAtMs] -->|claimed < 6| B{是否在大地图且 !introPending}
    B -->|在子页| C[冷却已到期，待切回大地图]
    C -->|切回大地图| D[在当前视口安全空域生成 1 只气球木匣]
    B -->|在大地图| D
    D --> E[高空横向巡航往返 + 上下浮沉微晃]
    E -->|玩家单击| F[禁用命中 + 原子结算 claimEstateSurprise + 保存]
    F --> G[240ms 轻弹淡出 + 原位上方极简漂浮提示]
    G -->|claimed < 6| H[进入 10-15 分钟新冷却]
    G -->|claimed == 6| I[今日上限，待次日自然日重置]
    E -->|换日或售庄| J[清除场上旧气球]
```

- **零打断原则**：单击直接领取，不弹确认对话框、不暂停地图、不打断管理员对话或角色巡走。
- **图层叠放顺序（由底到顶）**：
  1. 大地图地景、建筑、门牌、巡游管理员、地面光影
  2. 气球高空投射影（极淡椭圆，不拦截点击）
  3. **气球木匣精灵**（命中优先级高于全部建筑、门牌与巡游管理员）
  4. 极简漂浮提示（不拦截点击）
  5. 天气云影 / 雨丝（不拦截点击）
  6. 顶部固定金币栏、右上角菜单与各类弹窗（始终高于气球与提示）

### 4.2 高空航线生成与点击交互

- **生成条件**：位于大地图页面、`!world.introPending`、当前场上无未领取气球、`claimed < 6` 且 `readyAtMs <=` 当前墙钟时刻。
- **航线选点（无需避让地面建筑）**：
  - **纵坐标 `y`**：取当前大地图视口垂直可见区域的安全空域带（顶部扣去金币栏与右上角菜单高度并留出气球自身高度余量，底部留出 `12%` 视口余量），均匀抽取一个地图纵坐标 `y`；随后气球固定在该地图世界坐标高度巡航（上下滚动地图时随地图世界坐标停留在对应空域）。
  - **横坐标 `x` 与巡航**：在 `x ∈ [0.14, 0.86]` 抽取起点并随机决定初始向左或向右；以约 `0.018` 地图宽度/秒在 `x ∈ [0.10, 0.90]` 内平滑往返巡航，**永不飞离地图消失**。
  - **风中微晃**：垂直方向叠加正弦浮沉（周期 `2.8` 秒、振幅 `4` 逻辑像素）与钟摆旋转（锚点位于气球顶部中心，振幅 `±3.5°`、周期 `3.6` 秒）。
- **命中与防连点**：
  - 命中框覆盖气球与木匣整体，不小于 `48 × 56` 逻辑像素（确保 320px 竖屏移动中单手易点）。
  - 点击后立即标记已领取并禁用命中，防止双击重复提交。
- **漂浮提示 UI 布局**：
  - 气球播放 `240` ms 轻弹淡出动画后移除，同时在点击位置上方弹出漂浮提示（上浮 `24` 逻辑像素、停留 `1,600` ms 后 `300` ms 淡出，靠近画布左右边缘时按安全内边距水平夹紧，防止 320px 竖屏裁切）：
    - 时空胶囊：`时空胶囊 +{count}`
    - 普通研发点：`普通研发点 +{count}`
    - 装饰贝：`装饰贝 +{count}`
    - 产线进度：`[16×16 现有物品图标] {itemName} 生产加速 {seconds}秒`（写明「生产加速」，让玩家看出这是产线快进奖励）（图标复用 `public/wiki/icons/<itemId>.webp`，与名称同行不折行）

### 4.3 美术素材与绘图规格（需调用绘图技能）

- **绘图需求结论**：**需要调用内置绘图技能（`image-generator`）绘制 3 色气球木匣原图，使用 Node.js（`sharp`）裁切导出为发布 WebP，并经 `farm-art-review` 独立审图验收后方可进入发布构建**。漂浮提示中的物品图标直接复用 `public/wiki/icons/<ID>.webp`，不新增图标。
- **源图与发布图清单**：

| 皮肤 ID | 画面主体描述 | 源图与提示词路径 | 发布图路径 |
| --- | --- | --- | --- |
| `balloon-red` | 暖红气球下方系细麻绳悬挂带铜扣木匣 | 统一透明 2×2 原图：`assets/source/estate/raw/surprise-balloons.png`（前 3 格依次为红/蓝/黄，第 4 格留白）<br>提示词：`assets/source/estate/surprise-balloons-prompts.md` | `public/art/estate/surprise-balloon-red.webp` |
| `balloon-blue` | 晴蓝气球下方系细麻绳悬挂带铜扣木匣 | 同上 | `public/art/estate/surprise-balloon-blue.webp` |
| `balloon-gold` | 暖黄气球下方系细麻绳悬挂带铜扣木匣 | 同上 | `public/art/estate/surprise-balloon-gold.webp` |

- **绘图与导出硬规格**：
  1. **画风一致性**：像素风精灵，与《放置庄园》大地图建筑和木牌统一——清晰像素阶梯轮廓、离散明暗层次、暖润明快配色，禁止写实柔光渐变或纯平滑矢量风。
  2. **构图与比例**：竖长构图，上部为圆润饱满的像素气球（含简练高光点与底部扎口结），中部为细绳自然垂下，下部悬挂一只带铜扣的方形小木匣。三张图的**气球尺寸、细绳长度、木匣造型与透视角度必须完全一致**，仅气球主色调分别为暖红、晴蓝、暖黄。
  3. **透明底与无烘焙影**：严格纯透明背景，**禁止**在图内绘制任何地面阴影、光晕或外框（高空地影由程序独立绘制）。
  4. **导出规格**：单张裁切导出为 `96 × 144`（2:3 竖长透明画布，主体高度占画布 `80%` 左右、四周保留透明安全边），WebP 有损质量 `70`、Alpha 质量 `100`；大地图显示尺寸宽约 `28–34` 逻辑像素、高约 `44–52` 逻辑像素（随地图缩放等比缩放）。
  5. **审图与无回退**：全部 3 张纳入 `estateMapAssetPaths()` 校验，通过 `farm-art-review`（含在昼/夜大地图上叠放 `32×48` 实寸辨识度复核）；加载失败或资源缺失时留空不显示，**禁止**程序色块或物品图标回退。

---

## 5. 模块改动清单与冻结接口

| 模块路径 | 新增 / 修改内容 |
| --- | --- |
| `src/game/estate-surprise.js`（新增） | 导出常量 `estateSurpriseDailyCap = 6`、`estateSurpriseCooldownMinMs = 600_000`、`estateSurpriseCooldownMaxMs = 900_000`；导出 `newEstateSurprise(day)`、`normalizeEstateSurprise(world)`、`syncEstateSurpriseDay(world)`、`clampEstateSurpriseReady(world)`（系统时间回拨时把 `readyAtMs` 夹回「当前墙钟时刻 + `900_000` ms」）、`canSpawnEstateSurprise(world)`、`claimEstateSurprise(world)`（返回 `{ ok, kind, amount?, itemId?, durationMs?, produced? }`，不含文案）。 |
| `src/game/capsules.js` | 导出 `advanceSingleProductionSlot(world, target, durationMs)`，复用既有设施闭合结算与工位虚拟时间线结算，保持 `world.clockMs` 不变。 |
| `src/game/world.js` | `newWorld` 初始化 `estateSurprise`；`sellFarm` 保留 `estateSurprise`；`advanceWorld` 不接触 `estateSurprise`。 |
| 存档读档与校验模块 | 读档兼容缺失 `estateSurprise` 的旧档并规范化字段（`day` 字符串、`claimed` 整数 `0..6`、`readyAtMs` 非负安全整数、`sequence` 非负整数；含 `cooldownMs` 无 `readyAtMs` 的旧档按 §2.1 换算）；`schemaVersion = 3` 不变。 |
| `src/view/estate-surprise.js`（新增） | 管理高空巡航航线、3 色气球木匣纹理加载、缓飘/浮沉/摆动动画与高空地影、命中测试、点击领取事务与漂浮提示渲染；导出 `estateSurpriseAssetPaths()` 与 `mountEstateSurprise(...)`。 |
| `src/view/estate-map.js` | 将 `estateSurpriseAssetPaths()` 纳入 `estateMapAssetPaths()`；挂载 `mountEstateSurprise`，接入冷却到期判断（比较 `readyAtMs` 与当前墙钟时刻）与 `sellFarm` 场上清除回调。 |
| `src/locales/<语言>/estate.ts` | 同步全部已支持语言的 `estate.surprise` 漂浮提示词条 `capsules`、`research`、`shells`、`progress`，附用途与全角/半角上限注释。 |

---

## 6. 补齐的衔接与临界环节

1. **切页、后台与离线计时**：冷却按现实时间流逝，访问田地/仓库/订单等子页面、浏览器切后台、关闭页面与离线期间均计入；位于大地图且 `readyAtMs` 已到期时立即在当前视口附近刷出 1 个，在子页面到期时于切回大地图时刷出。
2. **刷新页面防绕过冷却**：`readyAtMs` 为绝对墙钟时刻，随领取事务写入存档；刷新页面或重开后按同一时刻判断，冷却不重置。每日 6 次上限不变。
3. **产线刚好完工的临界态**：点击领取瞬间先执行 `settleProduction(world)` 再扫描 `runningSlots`，彻底避免抽中“刚停工/缺料”的空槽位。
4. **顶部栏与底部边界**：在 320 逻辑宽竖屏下，漂浮提示靠近左右边缘时按画布内边距自动水平夹紧，避免文字裁切出屏。
5. **开发测试模式兼容**：大地图开发测试面板可按需提供「立即刷新拾遗」调试按钮（仅开发构建可见，不进入正式 `npm run build`），正式版无手动刷新入口。

---

## 7. 必须保留的相邻行为（红线清单）

1. **离线确定性零改动**：`advanceWorld` 与离线结算结果与改版前逐字节一致。
2. **世界时钟零扰动**：随机产线进度推进不得修改 `world.clockMs`、不得触发行情换日、订单检查点或管理员班次跳变。
3. **现有随机流零污染**：市场、研究抽取、品质抽取、行脚商、回礼的 `accountRandom` 序列完全不受拾遗影响。
4. **无回退占位图**：3 张拾遗像素素材加载失败或未就绪时留空不显示，禁止程序色块或图标回退。
5. **存档与周回边界**：`schemaVersion = 3`、`formatVersion = 2` 不变；`sellFarm` 不重置当日已领次数与冷却；`introPending === true` 期间完全屏蔽。

---

## 8. 验收清单（供后续实装核对）

- **离线回归**：关闭页面离线任意时长后重开，离线生产、行情、订单与回礼结算与改版前完全一致，且 `estateSurprise` 未被离线结算改写；离线时长按现实时间计入冷却，重开后 `readyAtMs` 已到期时回到大地图可生成。
- **每日上限与换日**：单日领取满 6 次后不再刷新；跨本地自然日后自动重置为 `0/6` 且冷却归零，回到大地图可再次生成。
- **卖庄防刷**：当日领取 3 次后执行 `sellFarm`，新周目已领次数仍为 3 次、冷却保持，场上旧物件已清除。
- **空产线**：全部产线空闲或全部缺料时连续领取，仅发放时空胶囊、普通研发点或装饰贝，不出现空进度提示或异常。
- **单线快进准确性**：抽中产线进度后，仅目标设施/工位前进 60/90/120 秒，`world.clockMs` 及其他所有产线剩余时间不变；跨批完工时产物正确入库并计入任务统计，工位缺料时在完工处自然停下。
- **视觉与触控**：3 色气球木匣像素外观通过 `farm-art-review` 验收；气球位于建筑、门牌与管理员之上、弹窗与顶部 HUD 之下，在 `x ∈ [0.10, 0.90]` 内平滑往返不飞离地图；在 320 逻辑宽竖屏与横屏下生成高度避开顶部金币栏与菜单，移动中点击命中稳定，漂浮提示不超出画布边界，双击不重复领取。

## 9. 实装差异与衔接

- 第 1 节的物件举例与第 4 节的冻结交互和素材清单有冲突，实装采用第 4 节的红、蓝、金三色气球木匣。
- 第 3.3 节 B 的规则名称为普通研发点，示例字段 `researchPoints` 在仓库中是高级研发点。实装写入研究抽取消耗的 `basicResearchPoints`。
- 前台先按现有动作入口推进到点击时刻，再结算拾遗。场上物件由画布会话持有，冷却到期时刻 `readyAtMs` 随领取事务保存。页面返回时重新挂载，跨日同步随下次保存落盘，售庄在提交后清场。领取提交前核对出现日期和累计序号，保存失败时允许重试同一木匣。
- 320 逻辑像素下按源码推算，14px 飘字的单行文字区宽 296px，带图标时宽 276px。横竖屏显示、触控、离线、存档往返和经营结算均未运行验证。
