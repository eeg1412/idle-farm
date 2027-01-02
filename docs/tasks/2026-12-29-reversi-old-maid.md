# 桌游社新增黑白棋与抽鬼牌

用户要求（2026-12-29）：

1. 桌游社增加黑白棋和抽鬼牌。
2. 大厅的游戏切换在竖屏改成 select（下拉选择）。
3. 需要的图像制作成清单和提示词，由绘制 AI 绘制。禁止硬套原有的图片资源。

图像见[绘制清单与提示词](2026-12-29-reversi-old-maid-art.md)。

## 状态

- 式样：用户已于 2026-12-29 确认。
- 图像：29 张全部通过审图并导出。
- 代码：T1–T9 已写完，两款游戏可从大厅开局到结算；黑白棋已改为全部 34 名角色各自配备 4 档棋力与 3 种棋风；全部 12 种语言的 `boardgame.ts` 与 `entertainment.ts` 已补齐。
- 渲染审查（2026-12-29 暂停）：
  - 黑白棋的 320×693、390×844 与抽鬼牌的 320×693、390×844、480×1040（统计页除外）已看图，合格。飞行棋与双六六视口回归已看图，只有 320 宽的放弃确认正文行首「？」不合格，已修改，未重拍。
  - 最终代码未审查：两款游戏的 667×375、844×390、1280×720，黑白棋的 480×1040，抽鬼牌 480×1040 的统计页；抽鬼牌横幅出现时清除气泡（`startVictory`，`ENDING_HOLD_MS` 改为 1800）。
  - `scripts/ui-scenes/boardgame-old-maid.mjs` 在 667×375 点选对方的牌后未出现「抽这张」，原因待确认（脚本 `findCard` 落点下移 20 像素后出现），先查明再拍。标签不能重复使用。
- 剩余顺序：补拍上述画面 → 写 `docs/art-reviews/` 报告 → T8 → 更新反馈清单。
- 用户于 2026-12-29 指示进入无人值守，由项目经理渲染审查并修改问题。编译、测试与电脑对战模拟未获指示，数值为初始值。

## 共同规则

- 对手为庄园现有岗位的当前已选角色，沿用 `aggressive`／`cautious`／`balanced` 三种倾向。
- 不花金币，不计入生产总值、任务与成就。
- 每次操作后自动存档，重新进入桌游社时续局。放弃、出售庄园按中途离席处理。
- 桌游社同时只有一局未完成的对局，与现有规则相同。

## 黑白棋（`reversi`）

### 规则

1. 固定二人，8×8 棋盘，中央四格交叉放置两黑两白，黑棋先下。
2. 落子必须在横、竖、斜任一方向夹住至少一枚对方棋子，被夹住的棋子全部翻面。
3. 一方无处可下时自动跳过，由另一方继续；双方都无处可下时终局。
4. 按棋盘上的实际棋子数分胜负，相同为平局。

### 开局选项

| 选项 | 内容 |
| --- | --- |
| 先手 | 我先手（执黑）／对手先手（对手执黑） |

人数固定为二人，大厅不显示人数选项，对手位为 1 个。对手棋力由所选同桌伙伴决定，大厅伙伴卡与「选择同桌伙伴」弹窗显示该角色的黑白棋棋风（强攻／稳守／均衡）与 4 档棋力（入门／进阶／高手／棋圣）。

### 操作

- 可落子的格子显示提示点。
- 鼠标：悬停时预览会翻面的棋子，点击落子。
- 触屏：第一次点格子显示预览，再点同一格落子，点其他可落子的格子改为预览该格。手机上一格小于 44 逻辑像素，此方式防止误触。

### 电脑对手

- 34 名角色按性格分 4 档棋力（`REVERSI_CHARACTER_DIFFICULTIES`）：
  - `1` 入门：向后看 1 步，45% 选次优（可选 ≥3 格时其中 20% 选第三优），不残局算杀。
  - `2` 进阶：向后推算 2 步，18% 选次优，不残局算杀。
  - `3` 高手：向后推算 3 步，剩余 6 格以内推算到终局。
  - `4` 棋圣：向后推算 4 步，剩余 10 格以内推算到终局。
- 玩家开启托管时独立采用固定 3 档均衡棋力。
- 大量翻子指一手翻 7 枚以上；领先与落后指盘面满 24 枚后相差 12 枚以上。
- 倾向改变取舍：`aggressive` 偏重多翻子，`cautious` 偏重占角与稳定的棋子，`balanced` 兼顾可落子数量。
- 推算按固定搜索量分帧执行，不按时间截断，同一局面得到同一结果。

以上搜索量与概率为初始值，由电脑对战模拟确定最终值。

## 抽鬼牌（`oldMaid`）

### 规则

1. 四人或二人。牌组为 13 种农场图案加 1 张鬼牌：四人局每种 4 张，共 53 张；二人局每种 2 张，共 27 张。
2. 随机选定起始座位并依次发牌，各家自动打出手中成对的牌。
3. 轮到的人从下一位仍有手牌的人手中抽 1 张，与手牌成对时打出。
4. 手牌打完即脱手，按脱手先后排名。同一次抽牌中双方都打完时，被抽的一方先脱手。
5. 只剩鬼牌时终局，持有鬼牌的人为末位。

### 心理战

- **抬牌**：被抽之前，持牌人可以把一张牌抬高，引诱对方抽或让对方起疑。每次被抽最多抬 1 张。
- **神色**：玩家选中对手的一张牌时，对手的表情会变化。性格外露的角色容易说漏，沉稳的角色会装作无事，也会故意误导。同一回合对同一张牌的反应固定，反复点选不会改变。
- **鬼牌易手的反应**：任何人之间传递鬼牌时，抽到的一方会懊恼，送出的一方会松一口气，表情与台词同时出现，电脑之间传递时也一样。玩家可以据此推测鬼牌在谁手里。角色有时会忍住不露声色，也会在抽到普通牌时假装抽到鬼牌。

### 开局选项

| 选项 | 内容 |
| --- | --- |
| 人数 | 四人局／二人局 |
| 神色线索 | 开／关。关闭时，选牌时的神色变化与电脑之间传递鬼牌的反应均不出现 |

### 操作

- 玩家抽牌：点一张牌选中并观察神色，再点「抽这张」确认。确认前可以改选。
- 玩家被抽：可洗手牌、点一张牌抬高，再点「请对方抽」。没有时间限制。
- 玩家先脱手后，其余人自动以加速节奏打完，并显示「直接看结果」按钮。

### 电脑对手

- 电脑只使用自己的手牌、公开打出的牌、对方抬起的牌，以及自己送出过鬼牌这一事实。
- 电脑每次收到牌后重新打乱自己的手牌，玩家不能靠位置记住鬼牌。
- 对玩家抬起的牌，抽取权重为 `aggressive` 3、`balanced` 1、`cautious` 1/3，其余牌均为 1。
- 持有鬼牌时抬起鬼牌的概率为 `aggressive` 70%、`balanced` 40%、`cautious` 20%。
- 选中鬼牌时露出真实反应的概率为 `aggressive` 70%、`balanced` 50%、`cautious` 25%。
- 电脑之间传递鬼牌时，抽到与送出的双方各自按上述概率决定是否露出反应。鬼牌在玩家与电脑之间传递时，电脑必定有反应。
- 抽到普通牌时假装抽到鬼牌的概率为 `aggressive` 10%、`balanced` 10%、`cautious` 15%。
- 电脑对手的抽牌决定不参考其他电脑的反应。

以上数值为初始值，由电脑对战模拟确定最终值。

## 界面

- **大厅游戏选择**：竖屏为一个下拉选择框，显示当前游戏的图标与名称，点开后列出 4 款游戏，每行高度不小于 44 逻辑像素，当前项有选中标记。选择后收起并切换选项。点空白处、按返回键、滚动大厅或旋转屏幕时收起，不改变选择。横屏为一行 4 个标签。
- **战绩统计**：顶部增加两款游戏。宽屏为一行标签，窄屏使用同一个下拉选择框。
- **共用组件**：界面画布目前没有下拉选择框，在 `src/view/entertainment-ui.ts` 新增一个，大厅与统计窗口共用。展开的列表位于滚动区上层，不被裁切。
- **平局**：黑白棋平局时结算页标题显示平局，双方并列第一。

## 战绩

| 游戏 | 总览 | 过程数据 | 对手往来 |
| --- | --- | --- | --- |
| 黑白棋 | 胜、负、平局，先手与后手、四档棋力（入门／进阶／高手／棋圣）的分类战绩，连胜，最大净胜子数 | 单手最多翻子、累计翻子、占角数、跳过次数 | 我翻对方的棋子数、对方翻我的棋子数 |
| 抽鬼牌 | 四人局与二人局名次，连胜，末位次数 | 抽到鬼牌、送出鬼牌、配对数、抬牌次数与被抽中次数 | 鬼牌被我送给对方、被对方送给我的次数 |

平局计入完成对局，不计胜负，连胜数保持不变。

## 台词

每款游戏为 34 名角色各写 8 类台词，两款共 544 句，12 种语言合计 6,528 条。

| 游戏 | 情境 |
| --- | --- |
| 黑白棋 | 开局、占角、大量翻子、被大量翻子、无处可下、领先、落后、获胜 |
| 抽鬼牌 | 开局、配对、抽到鬼牌（假装时共用）、鬼牌被抽走、请人抽牌、脱手、最后两人对决、末位 |

「抽到鬼牌」与「鬼牌被抽走」的台词用于所有座位之间的传递，不点名对方是玩家。

## 用户未提、为使目标成立而补齐的环节

| 序号 | 环节 | 处理 |
| ---: | --- | --- |
| 1 | 抽鬼牌玩家先脱手后只能旁观 | 其余人加速打完，可直接看结果 |
| 2 | 黑白棋可能平局，现有对局没有平局 | 结算与战绩单列平局 |
| 3 | 重新进入页面改变抽牌结果 | 牌序与随机状态随对局存档，重进后结果不变 |
| 4 | 发牌后有人手牌全部成对 | 开局即脱手，多人同时脱手时按座次排名 |
| 5 | 切换游戏时已选对手 | 按各游戏的人数取前几位，切回四人局时恢复原选择 |

## 存档

- `world.boardGame.activeMatch.gameId` 新增 `reversi` 与 `oldMaid`，战绩新增两项可选记录。旧存档不需要转换。
- 上一版不能读取新对局。`ba996533`（`saveBuild` 为 3）已推送到远端，按已发布处理，`saveBuild` 由 3 改为 4。

## 冻结接口

类型定义在 `src/game/boardgame/types.ts`。玩家固定为 0 号座位。`seq`、`rngState`、`eventSeq`、`tally`、`lastEvent`、`rankings` 的含义与双六相同。

```ts
type BoardGameId = 'ludo' | 'sugoroku' | 'reversi' | 'oldMaid';

// 黑白棋
type ReversiFirstMove = 'playerFirst' | 'opponentFirst';
type ReversiDifficulty = 1 | 2 | 3 | 4;
type ReversiCell = 0 | 1 | 2;            // 空、黑、白
type ReversiSpeechEvent = 'greet' | 'corner' | 'bigFlip' | 'flipped' | 'pass' | 'leading' | 'behind' | 'matchWin';
type ReversiMatchConfig = { gameId: 'reversi'; playerCount: 2; firstMove; opponents: LudoCharacterProfile[]; seed?: number };
type ReversiSeatState = { seat; disc: 1 | 2; isHuman; profile?; discCount: number };
type ReversiEvent = { seq; kind: 'match_start' | 'place' | 'pass' | 'match_end'; seat; cell?: number;
  flipped?: number[];                    // 按距落子格由近到远排列，供依次翻面
  speechSeat?; speechEvent?: ReversiSpeechEvent; expression?: LudoExpression };
type ReversiMatchSnapshot = { gameId: 'reversi'; playerCount: 2; firstMove; difficulty: ReversiDifficulty; phase: 'awaiting_move' | 'match_end';
  turnSeat; turnNumber; board: ReversiCell[]; /* 64 格，行优先 */ seats; legalMoves: { cell: number; flipped: number[] }[];
  lastEvent; winnerSeat: number | null; /* 平局为 null */ isDraw: boolean; rankings; rngState; eventSeq; tally? };
// ReversiMatch：getSnapshot()、fromSnapshot()、place(cell)、pass()
// createReversiSearch(snapshot).step(nodeBudget): number | null   // 未算完返回 null，结果与每次预算无关

// 抽鬼牌
type OldMaidCardKind = 'wheat' | 'tomato' | 'carrot' | 'grape' | 'sunflower' | 'watermelon' | 'cow' | 'hen' | 'pig'
  | 'fish' | 'honey' | 'windmill' | 'tractor' | 'ghost';   // 与图像文件名 card-<kind> 一致
type OldMaidCard = { id: number; kind: OldMaidCardKind };
type OldMaidSpeechEvent = 'greet' | 'pair' | 'drawGhost' | 'ghostTaken' | 'offer' | 'out' | 'finalDuel' | 'last';
type OldMaidMatchConfig = { gameId: 'oldMaid'; playerCount: 2 | 4; tells: boolean; opponents: LudoCharacterProfile[]; seed?: number };
type OldMaidSeatState = { seat; color; colorIndex; isHuman; profile?; hand: OldMaidCard[]; raisedCardId: number | null;
  pairs: number; finishRank: number | null };
type OldMaidReaction = { seat: number; expression: LudoExpression; speechEvent?: OldMaidSpeechEvent };
type OldMaidEvent = { seq; kind: 'match_start' | 'offer' | 'draw' | 'match_end'; seat; /* 抽牌方；offer 为持牌方 */
  targetSeat?; card?: OldMaidCard; fromIndex?: number; pairedWith?: OldMaidCard; finishedSeats?: number[];
  initialPairs?: OldMaidCard[][][];      // match_start：各座位开局打出的对子
  reactions: OldMaidReaction[] };
type OldMaidMatchSnapshot = { gameId: 'oldMaid'; playerCount; tells; phase: 'awaiting_offer' | 'awaiting_draw' | 'match_end';
  turnSeat; targetSeat; turnNumber; seats; discarded: OldMaidCard[]; lastEvent; winnerSeat; rankings; rngState; eventSeq; tally? };
// OldMaidMatch：getSnapshot()、fromSnapshot()、shuffleHand()、raise(cardId | null)、confirmOffer()、draw(cardId)、
//   tellFor(cardId): LudoExpression   // 只读，同一回合同一张牌结果固定，不推进随机状态
// pickOldMaidDraw(snapshot): number   // 只读取公开信息与自己的手牌
```

- 被抽方为玩家时进入 `awaiting_offer`，`confirmOffer()` 后进入 `awaiting_draw`；被抽方为电脑时直接进入 `awaiting_draw`。
- 界面只能在 0 号座位参与该次抽牌时显示 `card` 的图案。
- 黑白棋 `phase` 为 `awaiting_move` 且 `legalMoves` 为空时，由界面调用 `pass()`。`match_end` 事件就是最后一手，`seat` 为落子方，胜负以 `winnerSeat` 与 `isDraw` 为准。
- 抽鬼牌的 `shuffleHand()` 与 `raise()` 不产生事件，只使 `eventSeq` 加 1。电脑抬起的牌与「请人抽牌」的台词在上一个事件产生时确定。`match_end` 事件带有与 `draw` 相同的字段，`finishedSeats` 不含末位。`reactions` 只含电脑座位，每个座位至多一条，按重要程度取舍。
- 发牌后仍有手牌的座位少于 2 个时重新发牌，避免对局在第一回合前结束。
- 冻结后增补的字段：`ReversiSeatState.saidLeading`、`saidBehind`（领先与落后的台词每局各说一次）；`OldMaidEvent.wasRaised`（被抽中的是抬起的牌）；近期战绩的 `draw`（平局）。
- 规则与存档模块不得引用电脑对手模块，避免启动代码变大。

三维场景的公共生命周期与 `SugorokuBoard3DScene` 相同：`constructor(host, uiCanvas)`、`setVisible`、`resize(LudoBoard3DViewport)`、`startOpeningAnimation(speed)`、`stopOpeningAnimation`、`isOpeningAnimating`、`startVictoryCelebration(winnerSeat, colorIndex, speed)`、`stopVictoryCelebration`、`isAnimating`、`getSeatAnchors(): LudoBoard3DAnchors`、`update(now, paused): boolean`、`render`、`releaseBackgroundResources`、`dispose`。坐标均为画布的 CSS 像素。

```ts
// src/harbor/reversi-board-3d.ts
class ReversiBoard3DScene {
  setState(snapshot: ReversiMatchSnapshot | null, canPlay: boolean): void;   // canPlay 时显示可落子提示点
  setPreview(cell: number | null): void;             // 预览落子与会翻面的棋子
  pickCell(x, y): number | null;                     // 棋盘上任一格，不判断是否合法
  playMove(before: ReversiMatchSnapshot, event: ReversiEvent, speed: 1 | 2, onSfx): void;
}
// src/harbor/old-maid-table-3d.ts
class OldMaidTable3DScene {
  setState(snapshot: OldMaidMatchSnapshot | null, mode: 'idle' | 'offer' | 'draw'): void; // offer：玩家整理手牌；draw：玩家抽牌
  setSelectedCard(cardId: number | null): void;      // 玩家抽牌前选中的牌
  pickCard(x, y): number | null;                     // offer 时为玩家手牌，draw 时为被抽方手牌
  getSelectedCardAnchor(): { x; y } | null;          // 供「抽这张」按钮定位
  playDeal(start: OldMaidMatchSnapshot, event: OldMaidEvent, speed, onSfx): void;  // 发牌并打出开局对子
  playDraw(before: OldMaidMatchSnapshot, after: OldMaidMatchSnapshot, event: OldMaidEvent, speed, onSfx): void;
  playShuffle(after: OldMaidMatchSnapshot, speed, onSfx): void;
}
```

音效名：`reversiPlace`、`reversiFlip`、`reversiPass`、`reversiCorner`、`oldMaidDeal`、`oldMaidDraw`、`oldMaidPair`、`oldMaidGhost`、`oldMaidShuffle`、`oldMaidRaise`、`oldMaidOut`，在 `src/platform/farm-audio.ts` 由程序合成。

## 任务拆分

| 任务 | 成果物 | 依赖 |
| --- | --- | --- |
| T1 | 拆分 `src/view/boardgame-club-ui.ts`：大厅、飞行棋、双六各自成文件，行为不变 | 无 |
| T2 | 下拉选择框，接入大厅与统计窗口 | T1 |
| T3 | 黑白棋规则、电脑对手、存档校验、战绩数据 | 无 |
| T4 | 抽鬼牌规则、电脑对手、存档校验、战绩数据 | T3 的共用类型 |
| T5 | 黑白棋三维棋盘与对局界面 | T1、T3、图像 |
| T6 | 抽鬼牌三维牌桌与对局界面 | T1、T4、图像 |
| T7 | 简体中文词条与台词 | T3、T4 |
| T8 | 其余 11 种语言 | T7 定稿 |
| T9 | 图像导出、登记与审图 | 图像 |
| T10 | 正式式样、开发规范、性能规约、角色检查项与素材说明同步 | 全部 |

编译与测试未获授权，执行前由用户提出。
