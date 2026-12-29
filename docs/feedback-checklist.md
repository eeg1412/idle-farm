# 用户反馈与交付清单

## 2026-12-29 加载完成后的短暂卡顿

- [ ] 用户反馈：游戏加载完之后会有短暂的卡顿，3070 也会出现。用户同意五项修改：揭开前收尾、提前决定天气、着色器提前完成首次使用、预建按耗时推迟、开发版记录慢帧。见[任务卡](tasks/2026-12-29-post-load-hitch.md)。
- 待验收：3070 加载完成后的流畅度；开发版日志中 `map-settled` 与 `slow-frame` 的内容；雨天进场；新庄园开场晴天。未运行编译、测试、类型检查或预览。

## 2026-12-28 娱乐业管理员设计稿

- [x] 六张表情差分因反应夸张、缺少性格差异重开。已按两张微笑原稿重绘并复核。女稿保持凝视，男稿以单侧笑意与侧目区分情绪。仅交付设计稿，待用户审阅。

- [x] 娱乐业覆盖多种游戏。女稿改抱活动手册，男稿空手邀客，发饰、胸针与腰坠改用四芒星。已复核两人的朝向和性格表现。

- [x] [娱乐业管理员全身设计稿](Pixel-Characters-Complete-Pack/立绘/16_娱乐业管理/)因初稿身体偏正面重开。女管理员（病娇）和男管理员（腹黑）已重绘并[并排复核](art-reviews/entertainment-managers.md)，身体与双脚朝画面右侧，回头看向玩家。

## 2026-12-28 云存档

- [ ] 用户要求：增加云存档，存档不冲突，服务端使用 Cloudflare 免费额度。
- [ ] 用户要求：云保存时所有画面左下角显示转圈和文字；保存失败时也只由左下角的圆环演出。
- [ ] 用户要求：保存失败后菜单「设置」格右上角显示感叹号，菜单按钮同时显示；失败详情放在设置页「存档管理」。
- [ ] 用户要求：云存档界面符合操作直觉。
- [ ] 用户要求：接口支持跨域。游戏有 2 个域名，一个直接使用 Cloudflare Pages，另一个经 CDN 反代该站点，回源 IP 不固定。
- [ ] 用户要求：用 CDN 发送的固定请求头识别真实请求，请求头名称和值都在环境变量中配置。
- [ ] 用户要求：用环境变量控制是否支持云存档。
- [ ] 用户反馈：同步码丢失后无法找回不可接受，同步码要能再次查看。改为在本机关闭后仍保留同步码，可查看，再次开启时接回原云存档。
- [ ] 用户要求：存档相关的时间全部显示到秒，包括「选择存档」「历史存档」、最后同步、自动重试和备份恢复页。
- [ ] 用户要求：「已在其他设备继续经营」等通用状态页重新排版。改为启动等待图背景加居中卡片，所有状态页同时生效。
- [ ] 用户要求：「存档管理」弹窗顶部显示庄园管理员横幅。
- [ ] 用户要求：「存档管理」弹窗的庄园管理员要给出提示，按云存档状态说明下一步操作。
- [ ] 用户要求：选择存档时显示更多信息，并推荐其中一份。
- [ ] 用户反馈：选择存档的对比形式从卡片擅自改成了表格。改回两张卡片，新增信息和推荐放在卡片内。
- [ ] 用户要求：「被替换」的历史存档每个同步码最多 10 份，超出时删除最旧的。
- [ ] 用户反馈：只是网络慢，开屏也提示「部分资源未能载入」。改为长时间没有任何资源到达才提示，资源随后到达时自动继续。
- [ ] 用户要求：换存档时保留本机当前音量，开场继承时使用云端存档的音量。
- [ ] 用户反馈：只开一个窗口时偶尔误弹「已在其他设备继续经营」。云端内容没有变化、或启动时接管尚未得到答复时不再弹出。
- [ ] 用户要求：存档格式变化的版本第一次上传时，更新前的云端存档必定存入历史。
- [ ] 用户要求：开场选择继承后，新旧存档切换要有过渡效果。
- [ ] 用户要求：继承后管理员要给出提示，说明继承成功。
- [ ] 用户反馈：继承询问的标红词与下方按钮对不上。标红词改为两个按钮的名称。
- [ ] 用户反馈：输入框的「×」按钮要点 2 次才生效。
- [ ] 用户反馈：开场欢迎语的气泡下方有多余空白。
- [ ] 用户要求：输入同步码时自动生成短横线、自动转成大写。
- [ ] 用户要求：清除存档后，管理员也要询问是否继承存档。
- [ ] 用户反馈：「存档管理」布局难看，需重新排版。
- [ ] 用户要求：同步按钮要有冷却时间；上传太快时，点击后也要让玩家看到结果。
- [ ] 用户反馈：抽屉和窗口可以遮住左下角的云保存提示；成功或失败后不要立即消失，停留一段时间再消失。
- [ ] 用户要求：新庄园开场的任务管理员对话增加环节，询问是否继承存档，下方给「新玩家」和「继承」两个选项。

式样与补齐的环节见[云存档](tasks/2026-12-28-cloud-save.md)。
状态：已实装，项目经理读 diff 核对。未验证：编译、类型检查、测试、渲染与 Cloudflare 部署。

## 2026-12-28 全部产线与产线升级

- [ ] 用户要求：批量升级产线太麻烦，按愿意投入的金币（默认全部）一次升完六类产线；产线的产物随时会改，不按当前产物优化。
- [ ] 用户要求：管全部产线与管当前一类的功能分开放置，减少产线页头部按钮，「缩小」「放大」保持两个按钮。
- [ ] 用户要求：从大地图建筑进入产线页时，标题栏左侧改为小房子矢量图标，点击切到全部产线。
- [ ] 用户要求：玩家选择的是投入比例，不得因金币变化而无法升级。点击时按当时的金币与所选比例重新计算。
- [ ] 用户要求：「全部产线」每类显示等级区间，不只显示最低等级。
- [ ] 用户要求：「全部产线」顶部加入管理员横幅，由庄园管理员当班，卡片压矮；横幅对白只在没有产线或有空闲产线时引导，不催升级。
- [ ] 用户反馈：「100 条什么？什么空闲了？什么 xx 级？」卡片与「产线升级」选择按钮的数字、状态写出对象：「100 条产线，3 条空闲」「产线等级 51～52 级」「最低等级 1 → 14 级」。
- [ ] 用户反馈：点「智能排产」「产线升级」后，父级「全部产线」的抽屉先消失，子面板才上来。改为子弹窗在父弹窗之上滑入，到位后再移除父弹窗画面。
- [ ] 用户反馈：横幅对白没有刷新。子弹窗原先借用「全部产线」的对白会话，改为各弹窗有自己的会话与对白，打开时从头说。
- 沿用大地图现有「产线」按钮，按钮外观不变，点击改为打开「全部产线」弹窗。
- 式样、补齐的环节与冻结接口：[全部产线与产线升级](tasks/2026-12-28-line-overview-upgrade.md)。
- 接入点：规则 `src/game/world.ts` 的 `lineUpgradeOffer`、`upgradeLines`；界面 `src/view/production-pages.ts` 的 `renderLineOverview`、`lineUpgrade`；横幅 `src/view/manager-page.ts` 的 `renderLineOverviewManager`；入口与小房子 `src/view/canvas-ui.ts` 的 `openLineOverview`、`lineHomeShown`；存档设置 `settings.lineUpgradeKinds`；12 种语言词条。
- 用户要求把比例选择的做法写入规范，已写入 [AGENTS.md](../AGENTS.md) 与[比例选择](development.md#比例选择)。现有其他进度条功能未按该规约检查。
- 项目经理已读 diff 核对。编译、类型检查、测试与界面渲染看图均未执行，未验证。

## 2026-12-28 麻将馆与桌游社战绩统计

- [ ] 用户要求：麻将馆和桌游社各增加一个统计按钮，点击后弹出统计信息窗口；按钮位置、窗口设计与统计项目由代理决定，要求美观和谐。
- [ ] 用户补充：「麻将 应该有 所有 役种 的统计吧？统计信息要全面不要怕麻烦」「看看 所有 麻将馆和桌游社 缺少哪些统计，补上 不要怕麻烦」。窗口改为分页，役种页逐项列出全部役种，两座建筑的统计项目按式样「统计项目」扩充。
- [ ] 用户补充：需要绘制图标时保留清单与提示词，由其他 AI 绘制。统计按钮、道具与头像使用已有图标；双六 8 种惊喜事件的图标已由其他 AI 按[双六惊喜事件图标](tasks/2026-12-28-sugoroku-event-icons.md)绘制并接入道具页，画面未验证。
- [ ] 用户反馈：「同桌的统计 看的莫名其妙的 是统计什么？」「不要刻意 使用 ·」。分页改名「对手」，条目用完整的句子写明场数与名次，往来次数写清谁对谁；窗口内不用「·」：往来次数写成完整的句子，其余改为分列。
- 式样、口径与冻结接口：[战绩统计](tasks/2026-12-28-entertainment-stats.md)。
- 接入点：两座大厅的 `buildLobbyHeader`、共用窗口 `src/view/entertainment-stats.ts`、数据 `src/game/entertainment-stats.ts`、存档字段 `world.entertainmentStats` 与对局快照字段 `tally`、12 种语言的 `entertainment.ts`。
- 补齐的环节：放弃与售庄的记法、更新前已开始的对局、没有记录时的显示、窄屏按钮排布、账号数据跨周目保留。
- 限制：更新前的历史对局没有数据，从更新后开始累计。

## 2026-12-28 手机息屏返回后左上角出现哭脸

- [ ] 用户反馈：手机息屏后返回，左上角出现哭脸，几秒后自己恢复，PC 不出现。
- 根因：用户导出的日志 `2026-12-28T04-18-52` 证实页面没有崩溃，进程持续运行。返回后 0.14 秒两张画布同时丢失 WebGL 上下文，1.0 秒后恢复，地图首帧占用主线程 2.2 秒，3.5 秒后画面恢复。哭脸是 Chromium 在丢失上下文的画布左上角绘制的图标，不是浏览器崩溃页。此前记录的「崩溃页」与「和叉眼图标不是同一问题」不成立。两张画布同时丢失的原因推断为系统回收了显卡进程，未证实。
- 改动：画布丢失时用用户提供的空庄园图遮住全部画布，画面恢复后用 200 毫秒淡入。同一张图用作启动时尚未确定角色的等待图。
- [ ] 用户补充：遮挡图上加进度条，「哪怕是假的」。已加入按时间推进的进度条。
- 式样与限制：[画布遮挡图与启动等待图](tasks/2026-12-28-canvas-cover.md)。恢复所需时间不变。没有先冻结就丢失时，哭脸在页面收到事件前可能闪一帧。编译、类型检查、测试、渲染与真机表现均未验证。
- [ ] 用户要求给开发版增加可导出的持久化日志。已接入 `src/platform/crash-log.ts`，用法见[开发测试模式](development.md#开发测试模式)。日志只增加记录，不修改恢复流程。
- 限制：房屋室内与娱乐建筑的三维绘制没有单独打点。隐藏期间中断的记录无法区分被系统结束与仍在后台。
- 项目经理已读 diff 核对，并修正正常离开被记为后台中断的问题。编译、类型检查、测试与真机运行均未验证。

## 2026-12-28 装修教学异常解除与摆放被拒

- [ ] 用户反馈：装修教学期间可以选中非指定家具「云朵吸顶灯」并显示绿色预览，确认时提示「条件有变化，请重新确认」；改选指定的「原木方吸顶灯」后摆放成功。要求调查是否属实，属实则修复。
- 根因一：装修抽屉亮圈显示后，`drawHouseCourseSpotlight` 清空 `controls`，逐帧探测从空列表查找页签与卡片，必然找不到。2.5 秒内画面没有重建时，教学被解除。
- 根因二：解除状态只作用于界面，`src/main.ts` 的 `applyAction` 仍按存档中的教学步骤拒绝其他家具。
- 改动：`src/view/canvas-ui.ts` 用 `houseCourseControls` 保留被遮罩盖住的控件供探测使用；目标需要滚动露出时同样计入 2.5 秒；`applyAction` 读取界面的 `houseCourseReleased`，解除后放开教学限制。
- 不变：教学步骤与顺序、教学未解除时只允许当前步骤、2.5 秒解除机制。解除只在本次会话有效，不写入存档。
- 项目经理已读 diff 核对。编译、类型检查、测试、界面渲染看图与实机运行均未验证。

## 2026-12-27 三维小人共面闪烁与家具补修

- [ ] 用户反馈：「3D小人建模是否也存在这个问题？」；对项目经理提出的四项修复方案回复「改」。
- 根因与室内家具相同：不同颜色的积木有同朝向的外露面落在同一平面，或单侧间距只有 0.0005–0.002。坐姿另有两处来自 `figures/seated.ts`：小腿各层宽度差被压缩，两层大腿裁到同一高度。
- 小人：管理员 26 位、庄园主的 `outfit.ts`、`hair.ts`、`headwear.ts`、`shoes.ts` 与 `seated.ts` 已错开。游客无此问题。裙装配牛津鞋、乐福鞋、帆布鞋时，袜子改为套在鞋帮外侧。
- 道具：巡检工具 2 件、餐食 2 件已错开。
- 家具：扫描补上圆柱侧面与错开的同色圆柱盖后，又查出 16 件、103 对，已修复。
- 扫描结果：管理员 61 个组合、庄园主 850 个组合、游客 300 个、道具 43 组、家具 139 件均为 0。零件数量与颜色不变。
- 规则与脚本：[小人共面核对](../.agents/skills/idle-farm-manor-owner-3d/SKILL.md#5-共面核对)、[家具共面核对](../.agents/skills/farm-furniture/references/modeling-and-lighting.md#共面核对)。
- 未检查：动作过程中不同骨骼之间短暂出现的共面、道具与手之间、小人与家具之间。编译、测试、界面渲染看图与实机运行均未验证。

## 2026-12-27 室内家具共面闪烁

- [ ] 用户反馈：壁炉电视柜（台面与书架侧板交界）与窄缝收纳架（顶板圆片）在镜头旋转、缩放时抖动，要求找到根因并修复，并排查其他家具。
- 根因：两块积木有同朝向的面落在同一平面且互相重叠，深度相等。壁炉电视柜为橡木台面端面与侧板内表面同在 `x=±1.82`；窄缝收纳架为陶罐木盖穿入顶板，盖顶与顶板顶面同在 `y=2.36`。
- 改动：`furniture-part1.ts`、`furniture-part2.ts`、`furniture-part3.ts`、`furniture-lighting.ts` 共 77 件家具的次要零件错开、收进或对接，零件数量与颜色不变。
- 几何扫描覆盖 139 件家具的高、低画质积木：同朝向且间距不超过 0.002 的外露重叠面由 580 对降为 0 对。该次扫描未计入圆柱侧面，剩余部分见上一条。活动零件只扫描静止位置。编译、测试、界面渲染看图与实机运行均未验证。

## 2026-12-27 绿标题居中弹窗共用外壳

- [ ] 用户反馈：「庄园信息/资料 弹窗 和 进行中的对局 弹窗极为相似 那么他们有共用 UI 吗」；对项目经理提出的共用外壳方案回复「可以」。
- 接入点：新建 `src/view/center-dialog-frame.ts`，绘制遮罩、卡片底板、标题栏和关闭按钮。`center-confirm.ts`、`center-input.ts`、`canvas-ui.ts` 的 `activeGamesModal` 与 `manor-profile-modal.ts` 的 `draw()` 改用该外壳，各自的旧绘制代码已删除。
- 外观变化：庄园信息与庄园资料改用全局配色、48 高标题栏和米色关闭按钮，横屏高度小于 460 时标题栏高 36。竖屏庄园资料编辑保留全屏布局。「进行中的对局」关闭按钮的点击区域由 32×32 改为 48×48。
- [ ] 用户反馈：「关闭按钮采用 抽屉的款式」。新建 `src/view/raised-button.ts` 绘制立体按钮底板，`canvas-ui.ts` 的 `buttonAt` 与 `center-dialog-frame.ts` 的关闭按钮共用。按钮边长在 48 高标题栏为 40，在 36 高标题栏为 28。
- 同步：[绿标题弹窗外壳](ui.md#绿标题弹窗外壳)。PM 已逐行核对实际 diff。编译、测试、界面渲染看图与实机运行均未验证。

## 2026-12-27 电视插图

- [x] 六套节目各两张。重开并替换玩具拼装风格旧稿。人物仅参考游戏建模比例和像素细节，按节目独立设计，不复制参考人物。[素材审阅](art-reviews/2026-12-27-tv.md)。本次仅交付插画，未修改电视播放路径，机内显示未验证。
- [ ] 用户反馈：「电视的画面图片补上了 请给电视补上画面」。`tv-screen.ts` 改为加载插图并删除代码绘制的画面，节目清单移至 `tv-programs.ts`，路径接入 `runtimeAssetPaths()`。未编译、未测试、未渲染。

## 2026-12-27 麻将馆待机重画优化

- [ ] 用户询问：「待机动画限到每秒 60 次 麻将馆也有这个问题吗？」；对项目经理的方案回复「修」。
- [ ] 用户对「低档和省电模式的玩家会看到宝牌不再闪动」的反馈：「这不行啊  这是必要的 信息」。宝牌闪光在所有档位与省电模式下照常播放。
- [ ] `src/harbor/idle-pulse.ts`：桌游社的待机限速类改名为 `IdlePulse`，麻将馆与桌游社共用。
- [ ] `src/harbor/mahjong-table-3d.ts`、`src/view/mahjong-parlor-ui.ts`：高档的弃牌光晕、回合指示条与界面回合光圈每秒最多更新 60 次；弹窗期间冻结三维牌桌的呼吸光效，关闭后从同一相位继续。
- [ ] `src/view/mahjong-parlor-ui.ts`、`src/view/mahjong-overlays.ts`：牌桌、听牌浮窗与两个结算弹窗的宝牌闪光，高档每秒最多更新 60 次，中档每秒 30 次，低档与省电模式随 30 帧上限更新。
- [ ] [性能规约](performance.md#1-渲染与重绘)第 1 节第 10 条与[游戏设计](game-design.md)「画面」行同步更新。
- 未验证：未编译、未测试、未渲染、未实机测帧。

## 2026-12-27 桌游社性能优化

- [ ] 用户要求评估桌游社的性能，并确认画质调整是否对桌游社生效；对项目经理的方案回复「可以」。
- [ ] `src/harbor/ludo-board-3d.ts`：静态棋盘与飞机零件按材质合并网格，弹窗期间冻结呼吸光效，关闭后从同一相位继续。
- [ ] `src/view/boardgame-club-ui.ts`：大厅与牌桌按钮贴图按种类、尺寸、圆角、状态缓存，界面重建后释放未使用的贴图，弹窗期间冻结界面光圈的呼吸。
- [ ] 用户反馈：「监控面板 本来就不应该在桌游社出现啊」。桌游社不显示性能监控面板、不上报绘制统计，面板标题保持「地图」。
- [ ] [性能规约](performance.md#1-渲染与重绘)第 1 节第 10 条补充桌游社画质档位约束。
- [ ] 用户反馈：「桌游社追加了双六 评估下 性能 和 画质调整」；对项目经理列出的五项问题回复「都修」。
- [ ] `src/harbor/sugoroku-board-3d.ts`、`src/view/boardgame-club-ui.ts`：双六按本局赛道创建棋盘，赛道只建一次。
- [ ] `src/harbor/sugoroku-board-3d.ts`、`src/harbor/ludo-board-3d.ts`：呼吸更新率为 0 时，夺冠画面静止后停止重画。
- [ ] `src/harbor/sugoroku-board-3d.ts`：首帧绘制后预编译双六的全部特效着色器，渲染器重建或上下文恢复后重新编译。
- [ ] `src/view/boardgame-club-ui.ts`、`src/harbor/asset-texture.ts`：飞行棋棋盘延后到第一次进入飞行棋牌桌时创建，桌面木纹图在进入桌游社时预先下载。
- [ ] `src/harbor/idle-pulse.ts`、`src/harbor/ludo-board-3d.ts`、`src/harbor/sugoroku-board-3d.ts`、`src/view/boardgame-club-ui.ts`：高档的待机动画与界面光圈每秒最多更新 60 次。
- 未验证：未编译、未测试、未渲染、未实机测帧。

## 2026-12-26 麻将馆定价调整为 1,500 铂金币

- [ ] 用户反馈：「麻将馆定价改为 1500铂金比」。T1 `Entertainment Catalog Owner` 独立新上下文负责 `src/game/entertainment-catalog.ts`、`docs/game-design.md`、`tests/decoration-economy.test.js`、`tests/mahjong.test.js`，已交还。
- 接入点：`src/game/entertainment-catalog.ts` L11 将 `entertainmentBuildPrice` 由 `5_000n` 改为 `1_500n`；`entertainmentDefinitions.mahjongParlor.buildCost`、`src/game/decoration-economy.ts`（`decorationPrices` / `decorationUnitPrice` / `decorationQuote`）与建造菜单「娱乐」页卡片报价均动态派生自该值；建造管理员专长折扣照常生效。同步更新 `docs/game-design.md` §7.4（L1019）、`tests/decoration-economy.test.js`（L25、L350–406）及 `tests/mahjong.test.js`（L89–91 `worldWithParlor`）。上限 1 座、防覆盖保护、屋顶气泡、已购不退差价、售庄保留与麻将金币入场押金/欠账机制均保持不变。
- PM 已逐行核对实际 diff。编译、单元测试、界面渲染看图与实机运行均未验证。

## 2026-12-26 庄园信息面板头像放大并上移

- [ ] 用户反馈：「庄园信息面板的人物头像 我觉得还能 放大一些，往上挪移些。」T1 `Canvas UI Owner` 独立新上下文负责 `src/view/canvas-ui.ts`，已交还。
- 接入点：`src/view/canvas-ui.ts` 中 `drawManorInfoBlock` → `drawMedallion`（L9715-L9729）。在 `avatarTex` 绘制时将缩放倍率由 `1.00` 调整为 `1.16`（`avatarZoom = 1.16`），纵向偏移由 `+ holeR * 0.04` 调整为 `- holeR * 0.06`（`avatarOffsetY = -holeR * 0.06`）；按当前 `avatarCrop`（`310×310`）换算，`avatarCrop` 底边仍位于圆孔遮罩下缘之外（`+1.123 R`），未改动共用的 `src/content/manor-owner.json` 与麻将馆头像。横竖屏及 HUD 切换过渡共用同一 `drawMedallion`。
- PM 已核对实际 diff。编译、测试、界面渲染看图与实机效果均未验证。

## 2026-12-26 渲染、编译与测试改为按指示执行

- [x] 用户要求：界面渲染检测不再每次自动执行，只在用户明确指示时使用。已修改 `AGENTS.md`、[开发规范](development.md#界面渲染与视觉审查)、[验证](verification.md)、[Codex 说明](codex.md)，以及 farm-ui-review、farm-canvas、farm-task-dispatch 技能与任务卡，取代 2026-12-25 的自动渲染要求。
- [x] 用户要求：渲染、编译与测试都只在用户提到时执行，不主动询问。已改写 `AGENTS.md` 的「渲染、编译与测试铁律」、[无人值守实装](development.md#无人值守实装)及各技能中的自动最终编译条款。

## 2026-12-25 界面渲染审查技能与 Gemini 生图规则

- [ ] 用户要求增加技能：设计制作 UI 后，用 mjs 渲染界面，再用视觉能力审查。已新增 [farm-ui-review](../.agents/skills/farm-ui-review/SKILL.md)、`scripts/render-ui.mjs` 与示例场景 `scripts/ui-scenes/settings.mjs`，并接入 `AGENTS.md`、[开发规范](development.md#界面渲染与视觉审查)、画布技能和任务卡。脚本未运行，待首次试拍。
- [x] 用户要求强化规则：Gemini 无论是否为子代理，都用 nano banana 的原生透明通道生成图片，禁止抠图。已写入 `AGENTS.md`、[Gemini 生图](development.md#gemini-生图)、任务派工、素材审查和内容新增技能。
- [ ] `scripts/export-mahjong-overhaul-art.mjs` 对徽记、放弃图标等素材做泛洪去白底，与上条规则不符。素材是否重新生成待用户决定。

## 2026-12-24 玩家全身立绘

- [ ] 在 `docs/Pixel-Characters-Complete-Pack/立绘/00_玩家立绘/` 交付男、女各 10 个不同角色，每人不高兴、高兴、生气、微笑四张透明全身图。按编号逐人核对脸与身体同向、姿势一致和表情差异。
- [ ] 既有立绘只取画风，偏日系动漫，服装与道具按庄园生活原创。仅交付素材，未接入游戏。

按实际源码接入、构建和交付结果维护；未运行的验收不得记为通过。用户重新报告的问题应重新打开。

## 2026-12-24 玩家全身立绘

- [进行中] [00_玩家立绘](Pixel-Characters-Complete-Pack/立绘/00_玩家立绘/) 交付男女各十人，每人不高兴、搞笑、生气、微笑四张。按用户更正撤销职业抽签，先抽指定性格，再随机发色与身材。参考现有立绘的画风，角色另行设计。范围为素材与抽签程序，未接入游戏。

## 2026-12-24 管理员全身立绘集中存放

- 订单、商业各 8 张原画和机器人双人原稿迁入[立绘目录](Pixel-Characters-Complete-Pack/立绘/)，沿用加工管理已登记的新版四表情。同步原画清单、导出和审图脚本的输入路径。保留半身图、背景、生成记录和发布图。未运行导出、预览、测试或编译。

## 2026-12-24 关闭建筑管理抽屉与退出房屋室内后触发新手课程

- [ ] 用户反馈唯独关闭建筑管理的房子抽屉后不会触发新手课程，并要求排查其他遗漏后按最小高价值版（建筑抽屉 + 退出房屋 3D 室内）修复。T1 `Lesson Visit Fixer` 独立新上下文负责 `src/view/canvas-ui.ts` 与 `docs/ui/pages/estate.md`，已交还。
- 在 `src/view/canvas-ui.ts` 新增 `lessonVisitKey()`：挂载 `activeHouse` 返回 `'house'`，`current === homePage` 且弹窗栈命中 `buildMenu`（未带 `guidedVisit`）返回 `'map-drawer:build'`，其余返回 `current`；`setDialog()` 在大地图课程引导期间（`taskGuide?.lessonId || lesson`）写入 `info.guidedVisit = true` 防止 `house` 购买课中途打开建造抽屉异常中断后连弹两课；`syncLessonVisit` 改按 `sceneVisit?.key !== visitKey` 判定新访问并先同步 `visitKey` 再拦截 `isHouseCourseLockedNow() || houseCoursePraisePending`；`lessonWatching`、`openLessonSite`、`onShopCreated` 与 `app.ticker` 同步适配。未改动其他弹窗、`worldCheckpoint` 与离线开屏逻辑。已同步更新 `docs/ui/pages/estate.md`。
- PM 已逐行核对全部 diff，最终执行 `npm run build` 通过（退出码 0，不包含类型检查与实机运行）。待验收：关闭建筑管理大厅／右下「建造」／空地块打开的建造抽屉后 0.3 秒触发待学课程；完成房屋室内课程或日常进出房屋 3D 室内退出回大地图后触发待学课程；`house` 购买课中途不误连弹。未运行测试、类型检查或浏览器预览。

## 2026-12-23 商业抽屉顶部背景

- [x] 商业大厅日间及五种时段与天气背景均已重绘并保留独立原画。导出脚本改为逐图缩放编码，移除通道乘色。已核对[六图构图和光照](art-reviews/2026-12-23-commerce-header.md)。
- `renderManager` 按商业岗位取背景，`managerBanner` 经 `sceneVariantAt` 和 `sceneVariantPath` 切图。商业室内不叠加动态雨丝。游戏内显示未验证。

## 2026-12-23 集成显卡首次加载

- [ ] 用户反馈集成显卡设备首次加载只有 LOGO 与进度条，没有背景图，长时间卡住才进入，并指出首次没有存档。用户同意五项修改，集成显卡从低画质起步。见[任务卡](tasks/2026-12-23-first-load.md)。
- 已接入：读档后立即选背景图（`main.ts` 的 `prepareOpening`）；背景图显示后才构建地图；进度条计入地图进度；首帧只编译所需着色器，其余在首帧后逐个编译（`program-warmup.ts`）；集成显卡初始低档并可逐档试升（`graphics-detect.ts`）。
- PM 已核对差异，执行 `npm run build` 退出码 0。待验收：集成显卡设备首次加载的背景图、进度条与总耗时，低档起步后的升档，3070 进入游戏后的流畅度。未运行测试、类型检查或预览。

## 2026-12-23 建造菜单房屋提升为装饰左侧同级页签

- [ ] 用户要求将建造菜单中的「房屋」分类挪到与「装饰」同级且位于「装饰」左侧，成为一个独立顶层 tab 分类。B1 `build-menu-core` 负责 `src/game/production-lines.ts`、`src/harbor/visitor-walk.ts`、`src/view/production-pages.ts`、`tests/view-pages-regressions.test.js`，B2–B4 分别负责 12 种语言包的 `src/locales/*/harbor.ts`，均为独立新上下文，已交还。
- 顶层分页与卡片复用：`drawPlotChoices` 顶层 segmented 页签调整为 `['pending', 'lines', 'houseTab', 'decor']`（无待放置时为 `['lines', 'houseTab', 'decor']`）；`houseTab` 直接共用抽取的 `drawDecorationCards(kinds)` 展示 3 款房屋卡片与底部提示（无二级筛选行）；`decor` 保留 6 个子页签（`vegetationTab`、`roadsTab`、`leisureTab`、`sceneryTab`、`tourismTab`、`farmTab`），并对残留 `decorGroup` 做了 `groups.includes(...)` 回退兜底；从房屋放置预览返回时（`returnKind` 为房屋）自动落回 `houseTab`。
- 数据、游客与多语言：`decorationGroups` 移除 `houseTab`、`decorationKinds` 保留 `...houseKinds`；`visitor-walk.ts` 改用 `isHouseKind(p.kind)` 排除房屋游览；12 种语言包的 `harbor.ts` 均补齐 `constructionHelp.{female,male,robot}.houseTab` 横幅提示并更新 `houseTab` 注释，UTF-8 无 BOM。已同步更新 `docs/ui/pages/estate.md`。
- PM 已逐行核对全部 diff，最终执行 `npm run build` 通过（退出码 0，12 个语言包均正常产出，不包含类型检查与实机运行）。
- 待验收：320px 竖屏与横屏下 3／4 个顶层页签排版、点击「房屋」与「装饰」切换及横幅文案、房屋摆放返回自动落回「房屋」页签、游客不游览房屋。未运行测试、类型检查或浏览器预览。

## 2026-12-23 别墅三按钮悬停指针与家具摆放音效

- [ ] 用户要求大地图别墅的三个操作按钮在鼠标移上去时显示点击指针，别墅家具摆放时的音效使用大地图摆放建筑的音效。T1 `villa-pointer` 负责 `src/harbor/interface.ts`，T2 `furniture-sound` 负责 `src/main.ts`，均为独立新上下文，已交还。
- 别墅屋顶三按钮（`houseActions`：`edit` / `rename` / `enter`）：在 `src/harbor/interface.ts` 的大地图 `surface` 补充鼠标 `pointerover` / `pointermove` / `pointerout` 悬停追踪与 `syncCursor`，命中 `houseActions.hit(x, y)` 时切换为 `'pointer'`；按钮上点击未超过 6px 拖拽阈值时不闪成 `'grabbing'`，超过阈值或双指时切为 `'grabbing'`；点击动作、按 `Esc`、缩放或平移导致气泡关闭/移位时同步 `opts.renderer?.events` 光标，离开 `surface` 或挂起时清空悬停且不覆写上层控件光标。
- 别墅家具摆放音效：在 `src/main.ts` 的 `feedback()` 将 `placeHouseFurniture` 并入 `placeBrick` / `placeDecoration` 的 `{ sound: 'success' }` 分支，确认新摆放或移动家具提交成功后播放同一木质轻敲音效（`audio.play('success')` → `knock()`）；校验失败、冲突或未改动取消编辑保持静默。
- PM 已逐行核对两处 diff 与实际调用路径，最终执行 `npm run build` 通过（退出码 0，不包含类型检查与实机运行）。
- 待验收：鼠标移入/移出大地图别墅三按钮、点击编辑/重命名/进入、拖拽与滚轮缩放时的指针切换，以及室内新摆/移动/取消/失败时的音效。未运行测试、类型检查或浏览器预览。

## 2026-12-23 背景音乐改用音频文件的容量调查

- [x] 仅估算背景音乐，排除环境音与操作音效。PM 核对 `src/main.ts` → `src/content/page-bgm.ts` → `src/platform/farm-audio.ts`。总式样第 9 节写大地图与另 18 页各自独立配乐，现行页面映射和 `docs/audio/page-bgm.md` 为 13 首，经营子页及设置共用经营曲。每首循环 60 秒，合计 780 秒。
- 每曲保存一个循环、只发布一种编码时，平均总码率 64／96／128 kbps 对应音频数据 6.24／9.36／12.48 MB，未计封装或移除乐谱的差额。cache_scope 在独立上下文只读调查缓存规则。按现行构建规则，普通 `public/audio/` 哈希资源按需请求，Service Worker 跳过 Range 请求。未转码、构建或实测，未修改播放逻辑。

## 2026-12-23 室内灯光改为主灯实时、其余烘焙

- [ ] 用户指出灯具的光不随环境变化，进入室内或修改布局后应固定下来，并接受小灯光斑变柔、反光点减弱的代价，要求先优化一版，不在用户电脑上运行。A 负责 `room-lamps.ts`、`light-volume.ts`、`room-shadows.ts`、`materials.ts`、`robot-actor.ts`、`robot-motion.ts`，B 负责 `scene.ts`、`lamp-allocation.ts`、`src/platform/graphics.ts`，均为新上下文，已交还。
- 每个房间一盏主灯实时计算，其余灯在灯有变化时烘焙进三维光照数据，灯数不设上限。高、中画质每个房间一格灯光阴影，太阳移动不再重画灯光阴影。玻璃、灯罩、家具水面、机器人粒子和摆放预览读取同一份数据，全屋 14 盏点光池与 3 个阴影槽已删除。本条取代下一条中的灯位上限、阴影槽与点光池做法。
- PM 核对 `updateLampLights` → `allocateLamps` → `RoomLighting.setRoom`／`commit` → `frame` 的实际路径，以及 three 0.180.0 的着色器替换顺序、阴影视口和投影上传条件。`scene.ts` 在「RTX 3070高画质卡顿」会话的未提交改动上修改，其逐帧、预编译与阴影分离的改动保留。
- 最终执行 `npm run build`，构建通过，不包含着色器编译与类型检查。
- 待验收：D3D11 与手机上的着色器编译、三档画质、单个房间摆满灯、拖动灯具时的流畅度、预览与确认后受光、墙角与房间交界处的光、阴影边缘、反复进出别墅。未运行测试、类型检查或预览。

## 2026-12-23 室内灯位、换装修重编与首次摆放预编译

- [ ] 用户确认修改四项：换地板、墙面或门时庭院重建并重编着色器，全屋的灯争抢同一批灯位，摆放预览亮而确认后不亮，盆栽材质首次显示时才编译。A `room_shader` 负责 `materials.ts`、`room-lamps.ts`，B `room_scene` 负责 `scene.ts`、`potted-light.ts`、`lamp-allocation.ts` 与 `tests/interior-lamps.test.js`，均为新上下文。PM 负责规约、性能文档与接入核对。
- 灯位规则改为每个房间各自取灯，高、中、低画质每个房间最多 14、12、9 盏点光，另有全屋 3、2、0 个阴影槽。房间内超出上限的灯仍只有灯罩发亮。
- 两项源码已交还，PM 核对 `prepare` → `refreshEnvironment` → `compileFurniture`、`rebuildShell` 和 `updateLampLights` → `allocateLamps` → `RoomLampTable`。庭院与外壳材质由场景持有，换装修只重建外壳。PM 补入半透明摆放预览的材质，与家具主体、盆栽材质一起在加载阶段编译。最终执行 `npm run build`，构建通过，不包含着色器编译与类型检查。
- 玻璃、灯罩、水面和半透明预览仍由全屋 14 盏点光照明。阴影槽全屋最多 3 个，槽位易主时相关房间的阴影会变化。
- 待验收：换装修耗时、首次摆放绿植、单个房间摆满灯、预览与确认后亮度、三档画质、D3D11 与手机实机、反复进出别墅。未运行测试或预览。

## 2026-12-23 室内确认放下家具后偶发画面与 BGM 同停数秒

- [ ] 用户将触发阶段定位到确认放下后，限定仅做源码调查。具体阻塞位置、时长和复现条件待确认。F1 sound（音频调度）、F2 cards（列表预览）、F3 commit_path（动作与存档）各用独立上下文，只读交付源码定位，均已结束。PM 汇总实际路径。
- `src/view/house-interior-ui.ts` 的 `confirmEditingFurniture` 经 `src/view/canvas-ui.ts` 的 `runAction` 提交。成功时 `src/main.ts` 先推进经营、结算生产、重算订单产能并保存，再由 `paint` 同步室内。跨过生产完工时 `advanceWorld` 也会计算产能。确认成功后清除预览、恢复机器人和操作栏，不主动重开家具列表或切曲。
- `src/platform/world-save.ts` 的 `writeWorldSave` 距上次完整检查累计第 12 次写入会再次完整检查，自动保存、即时结算和其他动作共用计数。已有正常当前档时，同一主线程回调会解码旧档、编码新档并重新编码备份，三次处理全部房屋的逐件落位校验。异步等待数据库期间的输入锁定与主线程阻塞须分别计时。
- `src/harbor/interior/scene.ts` 按 UID 增量同步，新增家具构建正式模型，移动同款复用原模型。清除预览置阴影更新标记。正式家具和预览的材质不同，首次显示未缓存的着色器程序可能在绘制时等待编译或链接。未发现每次放下都重建房屋或增删灯光池。
- `src/platform/farm-audio.ts` 的 `scheduleMusic` 每 25 毫秒续排未来 120 毫秒内起音的音符。主线程长时间阻塞且音频时钟继续走时，已排音符结束后会出现静音，恢复时顺延后续音符。待取得同次卡顿的提交、校验、首帧绘制和音频续排时间线，区分首次放置与重复移动并确认具体阻塞点。未运行游戏、测试或编译，未改运行逻辑。

## 2026-12-23 地图树木与别墅绿化隐光

- [x] 重开进入室内卡死。用户的 Windows D3D11 日志记录 `scene.ts:2072` 绘制触发 X4576，重试关闭优化时报 X3512，随后出现 5393 毫秒长帧、WebGL 上下文丢失和恢复后重复错误。此前 SwiftShader 截图没有覆盖 D3D11。T12A 原庭院实现者 yard 已交回 `garden-light.ts`，将动态读取的片元输入数组改为三对具名输入。T12B lamp_trace 只读核对其余材质，未发现新增采样器数组的动态索引。PM 核对 `buildHouseShell` → `buildSurroundings` → `GardenKit.buildGarden` → `HouseInteriorScene`，补充预览后端识别和错误拦截。三种别墅在 RTX 3070 的 ANGLE D3D11 静态日夜绘制均未再出现上述错误或上下文丢失。见[14 张单图证据](art-reviews/2026-12-23-decoration-lights-garden-d3d11.json)。
- [ ] 用户存档 `house=9` 的完整进入、退出和反复进入流程未验证。此问题与确认放下家具时的偶发卡顿分别追踪。

- [x] 用户确认白桦叶下隐光并要求覆盖别墅。地图 10 款有叶树与 24 款作物树均接入原局部照明通道，撤去樱花树、红枫、盆景树原灯具，橡树改用叶下隐光，冬树无光。三款别墅的固定庭院共用四款树灯，接入其他庭院绿化和室内三件独立绿植家具。地图与别墅分别沿用原昼夜入口。室内总开关控制盆栽，庭院独立随夜色变化。详见[当前方案](tasks/2026-12-23-decoration-lighting.md)及[逐件审图](art-reviews/2026-12-23-decoration-lights.md#树木和别墅绿化)。重开密叶遮光、果串过亮、矮灌木与盆栽受光过弱、多肉花架背面不亮，调位及复查后关闭静态项。
- [ ] 仅获准静态浏览器早晚审图。真实操作中的总开关、昼夜动画、设备性能与密集种树帧率未验证，未执行编译与自动化测试。

## 2026-12-23 设置页性能监控

- [ ] 用户追加要求将入口从开发工具移到「设置 → 画面」，定名「性能监控」。正式版和开发版均可用，记住开关状态并支持全部现有语言。开启时在右上角菜单下方显示半透明面板，关闭时移除面板并停止额外采样。
- [接入与指标口径](tasks/2026-12-23-performance-monitor.md)。已核对 `renderGraphics` → `card.toggle` → `setPerformanceMonitorEnabled` → `ui.refresh()` → `syncPerformanceHud`。同源浏览器以 `idle-farm:performance-monitor` 保存状态，地图工厂提供当前渲染器。主循环、`Harbor.frame`、`app.render()` 分别计数。12 个语言包的 `management.settings` 提供开关与面板词条，切换语言时重新创建面板。
- 用户明确不编译、不测试，未预览。两种构建、开关恢复、横竖屏与多语言排版、指标实测、前后台及上下文切换均未验证。

## 2026-12-23 气球木匣球面阴影闪烁

- [ ] 用户反馈飞行时气球表面阴影闪烁，截图中金色球瓣出现阶梯状暗边。`estate-surprise.ts → HarborFlight.paint → airParcel.tick` 更新位置与摆动，`SunShadow.peekDue` 允许相邻帧共用动态日影，球瓣可能采到旧位置的自身投影。
- S2 `parcel_lantern` 接续同一模型，仅调整 `src/harbor/airparcel.ts` 的八片球瓣。三种配色从飞行到收取均保留投影、法线明暗和高光，球瓣不再接收自身及其他物体的贴图阴影。箱体、灯具、顶盖和全局阴影刷新策略保持原样。
- 仅审阅源码，未编译、测试或预览。待实机核对日照下飞行、摆动和收取时球面无闪烁，气球在下方物体上的投影仍可见。

## 2026-12-23 气球木匣夜灯

- [ ] 重开。用户反馈加灯后进入庄园、尚未看到木匣时出现 `useProgram: program not valid`、ANGLE D3D11 `Error compiling dynamic pixel executable` 和上下文丢失。冷却已到且满足领取条件时，`surprise.update → flight.paint` 可在首帧绘制前创建模型。没有生成过木匣时不会创建灯具。原日志未给出失效程序，具体触发原因待确认。
- L1d `parcel_lantern` 已交回 `airparcel.ts`。移除箱体四路光照着色器和独立光晕着色器，恢复共用积木材质，光晕由四个精灵共享一张衰减贴图。PM 在 `scene.ts → flight.ts` 接入现有局部光，灯位与半径跟随收取缩放；无飞行或收取姿态时将模型移出预编译遍历范围。先前构建和截图对应修改前版本。本次仅审阅源码，未编译、测试或预览。原设备首帧、夜间受光及收取效果未验证。
- [x] 用户要求解决木匣夜间看不清的问题，看过首版后指出灯与木箱没有融为一体。重开后 L1b `parcel_lantern` 接续并交回同一模型，拆除灯托和独立灯帽，改用包角内的转角灯窗，重新对齐受光位置，PM 已复拍。见[夜景退回与复查](art-reviews/2026-12-23-airparcel-night.md)。
- 接入差异与衔接：拾遗旧式样写的是二维精灵。大地图 `interface.ts` 向 `mountEstateSurprise` 传入 `scene.flight`，实际使用三维木匣。`surprise.update` 先更新可见模型与收取进度，随后 `Harbor.frame` 在绘制前传入 `lawnPower(n)`。领取等待期间位置冻结，灯光仍随天色变化。领取失败保留原木匣，成功后随收取动画隐藏。二维图片、命中和奖励事务保持原样。
- [x] 用户要求渲染一张夜间效果图。P1 `night_photo` 用新上下文交回 `scripts/capture-airparcel-night.mjs`，PM 接手改为直接读取三维画布。已审阅 21:00 红气球近景 `assets/plot/reviews/airparcel-night-harbor.png`，用户认可待确认。
- [ ] `npm run build` 正式构建通过。待实机核对三种配色的日夜过渡、默认缩放与旋转时的可见性、摆动和领取收起效果。
- 分工均为新上下文。L1 `parcel_lantern` 负责 `airparcel.ts` 的灯具与箱体受光，L2 `flight_light` 负责 `scene.ts → flight.ts` 的昼夜接入。两项已交回，PM 已复核源码接入并更新说明与清单。

## 2026-12-23 夜间游客直入住

- 重开。用户指出 17:30 已只派住宿车。原改动 `28bf2df3` 错将夜色 0.64 作为派车切换条件，并把 06:00 开始派车延后至天亮。按[庄园首页](ui/pages/estate.md)恢复下列六项，基准为该提交的父版本。
- [x] 1–3. `scene.ts` 传入的庄园时刻经 `ParkingVisits.tick` 和 `parkingWindow` 选择派车方式。06:00 准时恢复正常派车。23:00 前符合条件的大巴仍可来访，普通车在周边没有住处或住处已满时也能来访。
- [x] 4–5. `dispatch` 仅在 23:00 起至次日日出前 60 分钟的延长时段调用 `directStay`，按单床安排单人车、出发前整车预订并直达住处。06:00 起始终按正常时段处理。正常派车期间保留原人数，普通车抵达后或游览中入夜才经 `seekRoom` 找住处。
- [x] 6. `seededArrivals` 恢复 06:00 至 23:00 前的游览、大巴及傍晚入住候选，原时段未抽中住宿时才抽取延长时段的住宿候选。`restoreNext` 按出发时刻分流，`restoreParty` 恢复普通车到场后才找房，午夜后出发的住宿车计入前一晚。重开沿用当日太阳时刻估算往日行程。
- [ ] 运行效果未验证。待验收 06:00 天未亮、17:30 已入夜、23:00 前后发车与跨时段抵达、单床、满房、大巴、日出前停派及重开。未运行测试、预览或编译。
- 重开。用户指出重开推算在确认预约前就按抽取结果排除后续住宿车，要求 23:00 后先预约成功再派车，预约失败不占资源并继续尝试，并委托按合理方式处理其余冲突。逐项如下。
- [x] 7. 重开推算以实际预约成功占用车位。`seededArrivals` 提供同晚两个时段及前五晚的候选，`restoreNext` 按出发先后预约，`restoreParty` 确认入住后才记录占用。同一晚的傍晚候选失败后，继续尝试延长时段的候选。前几晚的候选按同一原则处理，已退房的旧住宿先试订再判断是否排除重叠的后来候选。
- [x] 8. `ParkingVisits.tick` 从 06:00 起至天亮不调用 `seekRoom`。正常派车的游客不安排新的入住，避免入住后随即退房。该时段的处理由用户委托 PM 决定。
- 重开。用户指出 18:00 游客下车都直奔旅店，不去逛街。原 `tick → seekRoom` 在入夜后一到场就订房并作废原行程。用户已批准下列六项。
- [x] 9. 入夜至 23:00 前，普通车先走完原定行程，有一名乘客逛完准备回车时才找房。
- [x] 10. 天黑不打断正在进行的行程。
- [x] 11. 约一半普通车住宿，其余逛完离开，由 `staysOvernight` 按车辆种子决定。
- [x] 12. 订不到房时按原行程回车离开。
- [x] 13. 23:00 后仍先整车订房再派车，下车直接入住，不按第 11 项抽取。
- [x] 14. 重开推算沿用第 9 至 12 项，未逛完的傍晚候选恢复为游览中。
- 第 9 至 14 项用新上下文 T1 `tour_first`，负责 `parking-seed.ts`、`parking-visits.ts`、`visitor-walk.ts` 及四个停车场测试。未运行测试、编译或预览。
- [x] 15. 用户批准 23:00 前每座停车场最多 1 辆住宿车，另一个车位留给游览车。由 `ParkingVisits.tick` 在调用 `seekRoom` 前判断。用新上下文 C1 `lodging_cap`，负责 `parking-visits.ts` 及三个停车场测试，已交回，PM 已核对 diff。未运行测试、编译或预览。
- 剩余限制。住宿车占用车位 1 至 3 晚，23:00 后的直接入住车辆仍可占用第二个车位，两个车位都被住宿车占用的停车场在退房前不接待游览车。23:00 前出发的车逛完才找房，床位先被 23:00 后的预约订满时直接离开。
- 第 7、8 项用新上下文 S1 `parking_restore`，负责 `parking-seed.ts`、`parking-visits.ts` 及三个停车场测试，已交回，PM 已按行为边界核对 diff。
- [ ] 第 7、8 项运行效果未验证，未运行测试、预览或编译。剩余限制：已退房的旧住宿只还原所占车位，不还原当晚所占床位。往日连锁占用只回溯五晚。候选增多后，重开恢复所需帧数未测量。
- 本次各用新上下文。R1 `restore_schedule` 负责 `parking-seed.ts` 及其测试。R2 `restore_visits` 负责 `parking-visits.ts`。R3 `restore_cases` 负责乘客、来访及重开测试。PM 负责接入核对、式样与清单。
- 分工均为新上下文。N1 `night_seed` 负责发车时段、推算与 `parking-seed.test.js`。N2 `night_live` 负责 `parking-visits.ts` 和 `passage-book.ts` 的直达预约与释放。N3 `night_cases` 负责停车场乘客、来访与重开场景的回归用例。PM 负责接入核对、式样与清单。

## 2026-12-23 稀疏树冠白桦样板

- [x] 用户明确白桦叶片下的光源必须不可见，重开并撤去承托盘发光与光晕。PM 在 `trees.ts` 取三簇低叶的叶片下方位置，`town-decorations.ts` 同步底板偏移，`plant-lamps.ts` 只提交三个朝内下方的短程光源，`line-light.ts` 移除专用发光材质。T7 `cases` 续接并交回 `tests/decoration-lighting.test.js` 的原件材质、隐藏灯位与卡片隔离断言。见[叶下隐藏光源复拍](art-reviews/2026-12-23-decoration-lights.md#白桦隐藏光源)。冬树继续无灯。未运行测试、编译或动态性能测量。下列可见灯口样板已退回。

- [x] 用户退回景石，指出额外灯座不符合气球木匣将灯融入原结构的原则。按最新要求把白桦光源放在叶片下面，枯木（冬树）保持无光。已撤去石块、根部灯具和白桦树干模拟上照。PM 接入 `trees.ts` → `town-decorations.ts` → `plant-lamps.ts`，用三簇低枝的原承托盘下缘透光，`line-light.ts` 控制昼夜，复用短程定向灯和合批光晕。T6 `cases` 续接并交回几何与无灯回归源码，PM 补充光晕检查。见[叶下版与冬树单图](art-reviews/2026-12-23-decoration-lights.md#白桦叶下灯与冬树)。仅复核静态图，未运行测试、编译或性能采样。以下两版均为历史样板。

- [x] 用户追问少叶树的光源从何而来，指定试做带灯景石。只修改白桦装饰，在 `plant-lamps.ts` 登记三块斜面景石、灯芯与光晕，`decorations.ts` 将石壳和树体分开用材，`line-light.ts` 调整外侧树皮受光。T5 `cases` 续接并交回 `tests/decoration-lighting.test.js` 三灯位置、昼夜与卡片隔离用例。PM 复查[白桦景石版](art-reviews/2026-12-23-decoration-lights.md#白桦景石灯)四向夜图和正面早图。静态机位下三处光源均可辨，180° 后灯靠近低叶。树干受光是材质模拟。未验证手持、动态转动和性能，未运行测试或编译。
- [x] 用户要求展示少叶树的打光。PM 选取原无灯的三干白桦，接入 `decorations.ts` 和 `line-light.ts`，与橡树共用着色器，分树形设置参数。白桦朝内侧受光，保留黑色斑纹和树梢暗部，未增加投向地面的光源。T4 `cases` 续接并交还 `tests/decoration-lighting.test.js`，PM 对齐分树形参数。见[白桦夜图](art-reviews/2026-12-23-decoration-lights.md#白桦单件夜景)。仅静态预览，未编译、运行测试或测量性能。此轮只给白桦增加照明，其他树未扩展。

## 2026-12-23 橡树单款夜间样板

- [x] 按用户要求先做一种树并交付一张渲染图。T2 `flora` 续接 `plant-lamps.ts` 移除橡树提灯，T3 `cases` 续接 `tests/decoration-lighting.test.js` 的橡树材质和昼夜隔离用例，均已交还。PM 在 `decorations.ts` 和 `line-light.ts` 接入地图与手持橡树材质，保留原建造卡。见[橡树单件夜景](art-reviews/2026-12-23-decoration-lights.md#橡树单件夜景)。仅浏览器静态预览，未运行自动化测试或编译。另 34 款未动，方案待用户评价。

## 2026-12-23 树木通用夜间照明方案

- [ ] 用户不喜欢树上挂灯笼，要求通用方案覆盖此前无灯的树。重开[装饰夜灯](tasks/2026-12-23-decoration-lighting.md)的树木部分。T1 `review_natural` 续接原 31 款无灯树审阅，已交回只读分组。PM 对照 `production-lines.ts`、`crop-decorations.ts` 和[原单图](art-reviews/2026-12-23-decoration-lights.md)确认 11 款普通树和 24 款成熟作物树，共 35 款。现有樱花树、橡树、红枫、盆景树 4 款有灯，另 31 款无灯。
- 提案采用隐藏在树根或盆土内缘的景观灯效果。仅在本树的树干、分叉和下层枝叶表现暖色受光，树梢保留夜色。多干按各干分布，冬树保留细枝暗部，花果保留本色。白天保持原树形，不增加灯块，夜间不向草地和邻物投光。拟在装饰模型构建时标记受光范围，复用昼夜系数，不逐树创建实时灯或阴影贴图。保留生产用作物、背景林和非树装饰。此轮仅提案，未修改游戏，未验证新效果与性能。

## 2026-12-23 双头路灯夜间三角暗斑

- [x] 用户截图确认原双头路灯两侧有成串三角暗斑，重开上次审图疑点。L1 `lamp_trace`、L2 `lamp_ground` 各自独立只读追溯遮挡采样及地面深度，PM 在单件拍摄脚本加入画质选择，复核同机位[逐档静态图和修复结果](art-reviews/2026-12-23-decoration-lights.md#双头路灯三角暗斑)。
- L3 `lamp_trace` 续接遮挡定位，负责 `local-light-pass.ts` 的逐灯排除半径。L4 `cases` 续接 `tests/decoration-lighting.test.js` 的灯位、相邻光源与遮罩缓存用例。两项交还后 PM 补入横杆下缘范围断言，整合 `decorations.ts` → `scene.ts` 的摆放及手持收灯路径。仅双头路灯按每侧灯心排除 1.51 格加采样间距，原 8 格光程和各档采样上限不变。
- 三档各四向、早晚共 24 张最终静态单图未见成排三角暗斑。高、中档侧视仍有灯杆投影，低档维持无局部遮挡。排除球内不区分其他物体。近距离交叠、动态移动及实机性能未验证，未运行测试或编译。

## 2026-12-23 大地图装饰夜灯实装

- [x] 用户确认[表二](tasks/2026-12-23-decoration-lighting.md)全部 55 款装灯并要求性能优化。三组模型文件、局部光通道和用例源码已交回，PM 已整合。原有 10 款与表一 55 款维持各自照明行为。共享灯具模板、静态合批与局部光通道，出光方向参与静态遮罩更新。中低档远景仅保留新增灯芯发光与手持照明。
- [x] 用户反馈白天灯块、旋转后单面亮、道路花芯有方向、桥中央不亮。范围覆盖所有新增灯具。全组重开审阅后，路面保留原铺装，四花芯、六桥帽、花坛四角原件同步泛光。26 款只发光，另 3 款上方灯芯与下方独立照明分开登记。所有朝天灯不提交局部照明，光晕合批且不写深度。剩余 26 款按实际出光口定向照明。
- [x] 用户授权浏览器静态早晚预览并要求单件审阅。已改为逐件、逐向、逐时独立取景，早晚分别保存。见[单图与退回复查记录](art-reviews/2026-12-23-decoration-lights.md)。原有路灯夜间三角暗斑修复见上。青梅树枝条在此机位看似悬空，待复查，保留原模型。
- [ ] 未授权编译、测试和性能测量。连续昼夜过渡、密集摆放开销、手持与落放交互、远景画质切换未验证。
- F2 `flora` 与 S2 `structures` 沿用调查成果分别负责植被 24 款、道路和休闲 18 款。D3 `sights`、D4 `beam`、D5 `cases` 分别以独立上下文负责景观 13 款、局部光照向和回归用例源码。PM 负责 `decorationModel` → `Harbor.gatherOrnaments` / 手持预览 → `collectLamps` 接入、共享材质与缓存、花坛原有用例和文档。
- 同一成果接续 F3–F7、S3–S7、D3b–D3g 与 D5b，由原所有者修订灯具和用例。PM 接入 `ornamentGlass` 与静态光晕，负责单件拍摄、道路审图和整合复核。R1–R6 分别以独立上下文由 `review_beds`、`review_plants`、`review_leisure`、`review_sights`、`review_natural`、`review_existing` 只读审阅花床、树木盆栽、休闲、景观、原样树木与其余原样装饰。退回后由对应审阅人复看。

## 2026-12-23 大地图无灯装饰分组与灯位提案

- [x] 用户确认先交[两张方案表](tasks/2026-12-23-decoration-lighting.md)，确认后再改模型。接续下方调查，110 款无灯装饰中，55 款列出保留原样的理由，55 款列出灯型与安装位置。F1 `flora`、S1 `structures` 分别以独立上下文只读交回植被与道路、休闲、景观结构依据，所有权结束。PM 对照模型、目录和场景收光路径整合两表。方案已确认，实装进度见上项。

## 2026-12-23 大地图装饰夜间灯光调查

- [x] 用户要求整理没有灯光的装饰。按「建造 → 装饰」全部解锁后的款式统计，`production-pages.ts` 读取 `production-lines.ts` 的七类目录，含 `crop-decorations.ts` 的 31 款及 `house-catalog.ts` 的 3 款房屋，共 120 款。[建造说明](ui/pages/estate.md#生产区与建造)所列 117 款未计入房屋。无自发光且无自身照明的共 110 款，涵盖植被全部 76 款、道路全部 5 款、休闲除路灯外 14 款、景观全部 15 款。灯塔顶部在 `park-sights.ts` 中使用普通金色积木。
- `decorations.ts` → `scene.ts` 的路灯、帐篷使用局部光照。停车场与三款田园装饰经 `line-light.ts` 和 `batches.ts` 照亮自身模型。旅店与三款房屋有夜间发光部件，未注册照向周围的光源。仅调查源码，未改游戏行为，未实机验证。

## 2026-12-23 室内装修三类各增 50 款

- [x] 用户澄清第二组为墙面。C `catalog` 在 `house-catalog.ts` 和简中 `house.ts` 为地板、墙面、内门各追加 50 款，保留各类原 5 款与房型入口门。款式和价格见[装修扩充](tasks/2026-12-23-interior-finishes.md)。原 `applyHouseSurface` 与 `world-save.ts` 按三类目录识别解锁和所选 ID。
- [x] F `floors`、W `walls`、D `doors` 分别负责三类 `*-patterns.ts`。PM 在 `surface-patterns.ts` 统一对接，S `swatch` 负责 `furniture.ts` 卡片，G `geometry` 负责 `materials.ts` 房屋壳、门扇和裁切。三类新增各 50 款，装修抽屉继续由 `buildCards` 展示。PM 接收文件后分开彩虹墙同层色块。选用新地板时，地台上沿按行分段为平边条，为拼花留出深度，原外包围尺寸及高度保留。带窗新门使用彩色嵌板表现玻璃。
- [x] L1 `east` 负责繁中、日、韩，L2 `west` 负责英、德、法，L3 `latin` 负责西、葡，L4 `south` 负责印地、土、越。各自仅追加对应语言的 `house.ts`。各项均为独立新上下文，文件已交回 PM。
- [x] 用户报告 Vite 加载 `door-patterns.ts:120` 时遇到文件末尾，分批写入的对象缺少闭合符。已补齐对象闭合符，后续款式插在闭合符前，三类图案文件均已交付。PM 最终执行 `npm run build`，Vite 转换 614 个模块，离线构建结束，退出码 0。保留 JSON 导入属性不一致、分包体积和 Node 本地存储警告。开发服务器热更新未验证。
- [ ] 用户限定源码审阅和最终编译。实机图案、试用与取消、扣费和重进恢复未验证。

## 2026-12-23 开发工具重置全员心愿

- [x] 用户更正范围后重开并改为全员。开发工具「重置心愿（全员）」一次重置 13 位管理员和机器人。经 `canvas-ui.ts` 调用 `resetAllWishes`，由 `main.ts` 的开发动作事务提交后刷新。清零全员的 `dailyGain` 与 `affinityRemainder`，保留心愿物品、累计好感、回礼和已用共享额度。气泡由 `managerWishes(role)` 按原条件显示。次日胶囊由 `synchronizeManagerCalendar` 按各自新进度判定。
- 同一交付继续由 D1 `wish_action` 负责开发动作、注册、正式构建排除与用例，D2 `wish_control` 负责开发面板、一次性确认及画布回调。PM 负责调用路径审阅、文档与最终开发构建。
- 两项已交回 PM。全员版 `npm run build-dev` 退出码 0。已更新全员重置和次日独立判定的用例，未执行测试、浏览器预览或正式构建。

## 2026-12-23 同类界面复用

- [x] 用户要求功能相近的 UI 先复用，尚未共用时先提取组件并接回原入口。U 由 `ui_reuse_rule` 在新上下文中编写[开发规范](development.md#同类界面复用)，PM 已核对正文并同步到 `AGENTS.md`、界面文档索引、画布开发技能和派工任务卡。交付审阅核对实际调用位置。本次仅更新规范。

## 2026-12-23 室内返回庄园和机器人心愿

- [x] E `exit_button` 修改 `house-interior-ui.ts`。返回按钮直径与点击范围从 48 放大到 96，原图标从 32 放大到 64，采用黄色底和金色边框、阴影。保留底部安全区、编辑期间隐藏和原退出入口。宽度不足时错开装修按钮。文件已交回 PM。
- [x] F `resume_frame` 负责 `src/harbor/interface.ts` 和 `scene.ts`。挂载、进入室内和恢复时清除首帧就绪状态，地图绘制调用成功返回且上下文可用后才标记就绪。区分待同步渲染器、待恢复上下文和正常释放离屏目标。文件已交回 PM。
- [x] L `resume_ui` 负责 `canvas-ui.ts` 与 `loading-screen.ts`。地图实例在会话中保留，进入室内时释放离屏目标与阴影贴图。室内收到隐藏或冻结事件、或地图渲染器需恢复时，退出到已加载的庄园先在界面画布提交完整开屏，下一可见帧再恢复地图。按钮、键盘退出及路由返回共用该路径。进度等待地图首帧，已有离线开屏继续使用。普通室内往返及仅切回室内不新增开屏。
- [x] W `robot_wish` 接手 E 交回的 `house-interior-ui.ts` 和 F 交回的 `interface.ts` 中的心愿入口。此前仅数据与物品贴图共用，室内固定 18 像素图标、独立缩放上下限和热区与大地图不一致。按用户确认，两处共用 `estate-manager-wish.ts` 的布局、缩放、图标、最小热区和首项读取。`interior/scene.ts` 提供原镜头倍率和头顶投影。保留室内全天心愿、对话与装修隐藏、户外闲逛满 2 秒的条件。文件已交回 PM。
- 各任务均使用独立新上下文，全部文件已交回 PM。PM 完成调用路径和源码差异审阅，执行 `npm run build` 退出码 0。构建提示 Node 的 localStorage 未配置、JSON 导入属性不一致及部分分块超过 500 kB。
- [ ] 按用户授权未运行测试或预览。低性能设备最小化后返回的浏览器合成时机、等待时长、上下文恢复和横竖屏点击表现未实机验证。加载画面提供等待反馈，不保证缩短地图恢复耗时。

## 2026-12-23 别墅命名、首次进入与屋顶气泡

- [x] N 购入别墅后保留默认名，第一次点击确认即可提交。`interface.ts` 的 `onHouseCreated` 进入 `canvas-ui.ts` 的 `openHouseNameDialog`。`center-input.ts` 在操作按钮按下时阻止浏览器提前转焦，避免失焦重绘销毁按下节点。点击成立后才转移焦点并走原校验与提交。已有同名直接关闭，需要写入时调用 `renameHouse`。模拟焦点及视口事件、真实画布事件分发覆盖首次确认、拖出取消按压和失败保留输入。
- [ ] S 首次进游戏时浏览器假死，实际设备上的阻塞来源和改善幅度未验证。`graphics-detect.ts` 读取设备信息并采样正常地图帧，未发现等待跑分结束才显示地图的流程。`main.ts` 异步入口经 `harbor:module` 等待 `harborFactory`，`Harbor.startup` 按原顺序分批构造城镇、海岸、人员和各建筑。每个工作单元结束时检查 8 毫秒软预算，到期让出主线程，隐藏时暂停。完整场景就绪才返回挂载函数，失败进入原重试流程。室内直达、镜头、画质、存档和经营时钟沿用原路径。单个工作单元可超出预算。
- [x] R 重开并修正别墅操作气泡吸附边缘。原 `house-actions.ts` 限制横坐标并在窄屏居中，`tavern-warnings.ts` 直接采用屋顶横坐标。两者已共用 `roof-bubble.ts` 的框尾、图标、位置、缩放和局部命中。保留点开时的顶部避让、投影失效撤下、三列操作和缺停车场单列提示。规则见[建筑屋顶气泡](development.md#建筑屋顶气泡)及 `AGENTS.md`。
- 三张任务卡各用独立新上下文，连续补充同一交付时沿用原负责人。N 由 `name_input` 负责 `center-input.ts` 和 `tests/center-input-focus.test.mjs`。S 由 `startup` 负责海港的 `interface.ts`、`scene.ts`、`startup.ts`、`town.ts`、`coast.ts` 和 `tests/harbor-startup.test.mjs`。R 由 `roof` 负责屋顶气泡三文件和 `tests/tavern-warnings.test.js`。均已交回 PM，PM 负责调用路径、文档和针对性测试。
- 仅执行授权的针对性 Node 测试。命名、画布事件、气泡、启动调度与重试、道路和停车预览共 38 项通过。启动测试单独运行一次，接入 WebGL 前场景构造合计 81.86 毫秒，分 9 段，最长 17.98 毫秒。该值不含模块导入、调度等待、浏览器渲染或着色器编译。未作浏览器预览、真机软键盘和画面验收或构建。

## 2026-12-23 车辆随机车漆与过境大巴

- [ ] 现有 24 款普通车和 4 款大巴均可换色。过境和停车场来访时同款有不同车漆，镜头移出再移回、停车、住宿、返程均保持同趟车色，模型复用时按新行程取色。
- [ ] 过境车型改为随机选择，四款大巴均有机会沿既有路线经过庄园并驶离。过境大巴不占车位或接送游客。保留停车场接待大巴的 10 种目标门槛及原有车辆与行人通行预约。
- 任务卡均为新上下文。P1 `paint` 负责 `src/harbor/traffic-cars.ts` 的单车换色，P2 `road` 负责 `src/harbor/traffic.ts` 过境抽样，P3 `parking` 负责 `src/harbor/parking-visits.ts` 来访车复用，P4 `coverage` 负责 `tests/traffic-cars.test.js` 的回归用例。PM 负责文档、实际路径复核及最终编译。测试与画面未验证。

源码接入记录（以上两项均待验收）

- `trafficCar` 返回的 `setSkin` 按原主漆定位本车车身和轮毂实例，12 种公共色与各自原色去重。`ParkingVisits.show` 在创建或复用来访车时传入 `Visit.seed`。
- `Harbor` 分别调度过境与来访车辆。`traffic().tick` 按会话、周期和班次选车型，大巴概率取 1/12。P2 交回后由 P1b（`paint` 续接）合并车型与车色使用的种子混合逻辑，两个源码文件均已交回。
- P3、P4 已交回。回归用例覆盖同款换色和复原、车辆间颜色隔离、过境车型、离屏重入及停车场来访配色。PM 执行 `npm run build` 退出码为 0。未运行测试或预览，实际车流和配色待验收。

## 2026-12-22 Android Chrome 后台返回时短暂白屏和叉眼图标

- [ ] 玩家在 Cloudflare 独立站 PWA 与 Sites 网页版均遇到长时间后台返回时短暂白屏和叉眼图标，随后游戏恢复。目标为降低后台资源占用并保留短切体验。验收要求为两个入口返回时均无叉眼画面，无新增定时刷新、加载页或确认操作。触发原因与实际改善幅度未验证。
- [x] B1（lifecycle，沿用本次场景资源调查）在 `src/harbor/interface.ts`、`scene.ts` 复用地图离屏目标与阴影释放逻辑，保留镜头、摆放、模型、材质与画质设置。室内由 `src/view/house-interior-ui.ts` 转交 `src/harbor/interior/scene.ts` 清除阴影并置重绘标记。地图与室内均沿用原场景下一帧的绘制路径。装饰和家具预览在 `decoration-cards.ts`、`interior/furniture.ts` 保留已挂载的卡片和异步读回占用的目标，释放闲置缓存。
- [x] B2（idle_textures，新上下文）在 `src/gl-ui/render/Renderer.ts` 追加 `releaseIdleTextures()`，按最近完成的绘制时间保留本帧图片。闲置图片只卸载可自动回收的 GPU 副本，保留源图以供原渲染路径重新上传。
- [x] B3（page_resume，新上下文）在 `src/view/canvas-ui.ts` 接入两级处理。隐藏时停绘、释放闲置资源，保留当前场景。隐藏期间收到 `freeze` 后再清理当前场景的临时目标，解冻但仍隐藏时保持暂停。页面可见后恢复界面。`src/main.ts` 在原队列按顺序保存、结算和重试，仅当前可见轮次结算结束后解除冻结引起的三维绘制暂停。短切未触发冻结时不额外等待。无定时清理或主动刷新。
- [ ] 仅审阅源码差异。未运行测试、预览或编译。待真机确认短切、连续切换、长时间锁屏、室内与摆放中恢复、离线结算后收获与画面。系统直接终止进程时可能没有 `freeze` 回调，此时沿用原读档启动流程。

## 2026-12-21 建造管理员岗位专长「巧匠省工」

- [x] 为建造管理员 `construction`（妮娅／赫曼）接入岗位专长「巧匠省工」（有效好感 0–10 级，每级降低全部 6 类产线新购金币价 1% 与装饰按件购买价格 1%，满级双 −10%，跨周回保留、零新增存档字段）。
- [x] C1（core_logic，新上下文）交付 `src/game/managers.ts`、`src/game/world.ts`、`src/game/decoration-economy.ts`、`src/view/manager-page.ts`。`facilityOffer`（新购分支）将四类设施购置折扣科技与建造专长加算（上限 60%，`ceilDiv` 保底 1 金）；`stationOffer` 对料坊／工房新购适用建造专长（上限 10%，保底 1 金），设施与工位升级不变；`decorationUnitPrice` 从 `manager-affinity.ts` 读取等级避免循环依赖，保留 `decorationPrices` 原价表并在 `decorationQuote` 折算无库存且非原格同款的新购单价（保底 1 贝）；`passiveRows.construction` 接入资料弹窗两行展示。
- [x] C2（locales_i18n，新上下文）交付全部 12 份 `src/locales/*/managers.ts` 的 `passive.roles.construction` 词条（`zh-CN` 为「巧匠省工」「新购产线费用」「装饰购买费用」配 `-{value}%`，其余 11 语言均符合单行字符上限并对齐各自百分比格式）。
- [x] C3（tests_owner，新上下文）交付回归测试源码 `tests/construction-passive.test.js`，覆盖 `managerPassiveSummary` 封顶、四类设施加算折扣与升级隔离、两类工位新购折扣与升级隔离、`placeBrick`/`placeDecoration` 扣款与过期报价拦截、装饰 7 档与 150 贝 0–10 级逐级取整及免费复用、售庄保留与性别切换不变性。
- [x] C4（docs_owner，新上下文）同步更新 `docs/economy-guidelines.md`（E-09、E-10、E-34）、`docs/game-design.md`（§3.1）、`docs/tasks/2026-12-11-manager-role-passives.md`（§3.14 及红线 #2）与 `docs/tasks/2026-12-19-decoration-shells.md`。
- [x] PM 逐行复核全部 diff 并执行最终编译 `npm run build`，退出码 0（572 modules，12 语言块与离线产物均构建成功）。未运行单元测试、未执行类型检查与实机界面预览，自动化测试与 320px 窄屏 12 语言实机排版均为未验证。

## 2026-12-20 观光分类建筑排除与游客回归

- [x] 用户明确「观光」类建筑始终不属于游客可游览装饰。原逻辑只排除停车场和刚退房的住处，旅店、帐篷仍可能被拍照并计入大巴资格。已写入 AGENTS.md 和庄园页面规则。X7（crossing 续接 visitor-walk.ts）按 decorationGroups.tourismTab 统一判断初选、补选和改道。L7（lifecycle 续接 parking-visits.ts）在实时与种子推算的大巴门槛、下车及退房选点使用同一判断，保留完整的住宿与停车索引。
- [x] 用户重新授权测试。分类修正前，27 个文件 260 项中 258 项通过。两项失败涉及帐篷双人退房游览预算、空场闲逛中途返车。X7 在空场改道时合并同一直线上的重复折返，L7 从首位实际出门时刻计算退房游览时间，遇到预约冲突时尝试其他路线。
- [x] R7（regression 续接游客与大巴回归）交回 visitor-walk、visitor-deadline、tent-walk、parking-passengers、parking-seeded-visits、parking-visits、traffic-cars 测试源码。覆盖遍历观光分类、禁止拍照、两圈选点、替换目标和实时与推算的 9／10 种门槛。
- [x] X7、L7、R7 已交回。PM 运行 27 个相关文件，262 项全部通过，无跳过。包括此前失败的车型覆盖、两项车辆容量、帐篷双人退房和空场中途返车。针对退房路线超时判断的最终版本又复跑其中 18 项，全部通过。未预览、未编译。模拟已获准大巴周围失去所有景点的部分用例耗时数秒，测试时长包含预约与断言，实际帧耗未测。

## 2026-12-20 游览优先、独立上车与分先后入住

- [x] 用户指出周围有可观赏建筑时游客仍会闲逛。重开并修正目标分配。X6（crossing 续接 visitor-walk.ts）将有限行程的固定站数改为按可用时间选择未看过的地点。L6（lifecycle 续接 parking-visits.ts）从全范围选点，按站检查通行，最终复核完整预约。同伴选过的地点可错时游览。遇阻先换目标，必要时短暂散步后再试一次。空场长闲逛期间新增可达目标时，布局变更触发尝试，成功才替换原预约，保留经过的路线。
- [x] bookParty 按全员实际回车时间的最大值预约离场，取消固定返车次序。整车时长作为上限，先完成的乘客先上车，全员完成后可提前离开。普通车由 bookRooms 整车订同一住处，reviewStay 按各人的到达时刻进入，保留同晚数、大巴禁宿和已有同伴上车时不再申请住宿的条件。
- [x] X6、L6、R6（regression 续接 parking-passengers、parking-seeded-visits 和 visitor-deadline 测试源码）已交回。恢复测试后，先到先上车、同车分批入住、人齐发车和新增目标改道用例通过。拥堵时预约成功率和多目标规划开销未实测。

## 2026-12-20 游客慢走、大巴门槛与停车场移动重影

- [x] 用户再次报告游客慢动作，重开并修改源码。原先闲逛和过街前等候把部分时间分摊到移动段。visitor-model.ts 按行进距离驱动步态，位置和迈步都会变慢。W5（promenade，新上下文）负责闲逛，X5（crossing，新上下文）已交回 visitor-walk.ts 与 visitor-walk 测试源码。spaceCrossingWaits 与 useLanding 拆分等候，移动时按每秒 2 格行走，保留预约过街时刻。未验证改动后的实际步态及极短步道上的累计等待。
- [x] 用户明确满 10 种即可接待大巴。L4（lifecycle 续接 parking-visits.ts）在地块索引更新时按场统计半径 48 内的目标类型。实时派车和 D4（timetable 续接 parking-seed.ts 及同名测试）的种子候选共用资格，少于 10 种时沿用普通班次。目标减少时清理未出发大巴及其预约，在途车辆继续行程。
- [x] 重开并修正停车场移动预览。拖离原址后旧模型重新加入静态场景，车辆独立绘制。V4（preview 续接 scene.ts 和 parking-preview 测试）由 selectedLot 确认原址，在 gatherOrnaments 索引完成后剔除原址静态模型。L4 通过 Stop.hidden 保留接待和预约，取消后恢复车辆，确认后由 fade.car 保持旧车隐藏。PM 已核对选中、连续换地、确认时同步布局与取消路径。
- [x] R4（regression 续接 parking-passengers、parking-seeded-visits、parking-strip 和 parking-visits 测试源码）补充 9／10 种门槛、资格变化、存量大巴及全图容量用例。D4、L4、V4、R4 均已交回文件。
- [ ] 步速修复前获准运行一次相关回归，27 个文件共 254 项，251 项通过、3 项失败。9／10 种门槛、在途保留、尚未发车的预约释放与移动预览的场景节点用例通过。traffic-cars 的全车型用例在空场要求出现大巴。parking-visits 的两项容量用例在模拟车辆复用退房车辆的进出路线时，未获得有限的离场时刻。随后用户要求暂停测试，未复测、未预览、未编译。实际灯光和阴影未验证。
- [x] W5 已交回 visitor-tour.ts 及 visitor-deadline、parking-strip 测试源码。闲逛按可走距离决定折返次数和终点，移动段耗时为距离除以步速。短步道上的长行程会产生更多折返点，预约开销未实测。
- [x] R5（regression 续接容量和大巴门槛用例）已交回 parking-visits、traffic-cars 测试源码。模拟车分别按自己的停车场、车位和方向预约进出，车型场景配齐 10 种游览目标。保留有限离场时间与全车型断言。三项均已复测通过。

## 2026-12-20 按种子推算打开地图时的游客

- [x] 17 按用户选择接入种子推算。Harbor.frame 在索引地块后调用 tickTraffic，以账号种子、周目和售庄时刻限定来访。初次有停车场时以庄园秒数对齐交通时钟，过境车流、游客和巡访共用。ParkingVisits.seedEstate 同周目只初始化一次，首次为空也消耗初始化机会。切换账号或周目清理原游客和预约。游客不写入存档，不做多窗口写入协调或离线逐程结算。
- [x] D3（timetable 续接派车，parking-seed 及同名测试）、L3（lifecycle 续接 parking-visits）、V3（preview 续接 scene、traffic 与 parking-preview 测试）、R3（regression 续接停车回归，parking-seeded-visits 测试）已交回。PM 核对 beginHistory → seededArrivals → restoreNext → reserveArrival → restoreParty，逐帧复用实际车位、乘客路线、床位和通行预约。抽取普通游览候选时两位相差 200 秒，单个车位每 400 秒一班，小时班次可替换为大巴。每场一个车位参与过夜候选，每晚抽中概率为二分之一，再排除重叠、过期及预约失败的候选。这些参数仅用于首次打开时的推算。
- [ ] 步速修复前，种子推算、相邻时刻刷新、同车住宿退房和大巴夜间游览用例通过。实际分布、帧耗及不同窗口的一致程度未验证。历史日照按当日估算，没有建筑摆放时刻或实际行程记录，刷新可能改变人物、路线和旅店分配。

## 2026-12-20 观光建筑上限、派车容量与产线覆盖归库

- [x] 15、18 源码已调整。D2（timetable 续接 parking-schedule 与测试）、L2（lifecycle 续接 parking-visits）、R2（regression 续接 parking-visits 测试）已交回。ParkingVisits.tick 按每场两位、全图来访含大巴最多 24 辆、退房最多 16 辆、活动合计去重最多 32 辆调度。先退房后派车，静置住宿只保留车位。parkingStyle 限制同时最多 4 辆大巴。
- [x] I2（identity 续接 harbor、decoration-economy 和 decoration-identity 测试）、U2（buildcards，新上下文，负责 production-pages、canvas-ui、interface 及 view-pages-regressions 测试）、T2（limit_text，新上下文，负责 12 份 harbor 语言包）已交回。drawPlotChoices、地图 atPlot 和 placeDecoration 共用 decorationAtLimit，按摆放量分别限制停车场 24、旅店 12、帐篷 12。buildCards 给满额预览加灰度，中央显示「已达上限」。已有超额建筑可移动、回收，低于上限可再次摆放。
- [x] I3（identity 续接 I2，含 harbor-building 测试）与 S3（line_stock，新上下文，负责 production-lines、world-save、decoration-economy 与 farm-decor 测试）已交回。按用户更正同步 E-34。placeBrick、appendLines、resetProductionLines 在实体落位后通过 returnCoveredDecorations 将同格任意款式归库。手动购买按最终落位处理，预览与虚影保留装饰。readRecord 先恢复并校验原持有量，再处理旧档实体下的装饰。不保存游客。
- [ ] 本轮仅按源码核对接入路径并补充用例。用户明确不运行测试。运行效果、触控与键盘、画面、性能和编译均未验证。上阶段测试结果仅对应当时的版本。

## 2026-12-20 整车来访与刷新恢复

本次实施 01–16、18–30 共 29 项。用户明确游客存档部分只讨论，暂停 17、31–40，测试通过不构成接入存档的授权。下列条目重开前次交付中独立晚数、选中即淡出和镜头优先等行为。

- [x] 01–06、09、26。ParkingVisits.bookParty 和 visitorWalk 按车定时，大巴约一小时，行人分散选点，在目标不足时散步，预留返车时间，逐一下车，回车内等候。23 点后只完成既有行程。
- [x] 07–13。ParkingVisits.bookRooms 整车统一晚数、同日错峰退房和后续游览，优先近处整车可入住的房间，天亮前校验入门时间，堵塞时优先退房。帐篷整车独占，旅店四人，大巴不住宿。
- [x] 14–16、18。ParkingVisits.dispatch 使用 parking-schedule 去除镜头派车偏好，各场独立间隔，动态并发上限，按在场数量调整大巴概率。
- [x] 19–24。Harbor.gatherOrnaments 选中、移动预览和取消保留来访及住宿。确认停车场失效才整车淡出，住处失效全车中断返程。同址替换区分实例，建筑编号随装饰保存。
- [x] 25–30。ParkingVisits.tick 与 PassageBook 保留路上进度，优先处理退房、返车与离场，异常预约重排或清理，全部上车才发车。已覆盖持续阻塞后解除、过早发车、缺失乘客和非法日期等场景。持续没有安全路线时仍等待。
- 17、31–40 仅讨论。没有接入游客记录、跨窗口同步和离线恢复，S、W2 已停止。
- 第一阶段各任务为新上下文，原成果物的后续修订由原负责人续接。W（tour）负责 visitor-walk、visitor-tour 和 visitor-deadline 测试。L（lifecycle）负责 parking-visits，D（timetable）负责 parking-schedule 及测试。I（identity）负责装饰实例身份、存取和相关断言。V（preview）负责 scene 和选择、预览测试。R（regression）负责 parking-visits、parking-passengers、harbor-spacing 测试。B（windows）负责 passage-book 与限时预约测试。PM 负责接入复核、文档和相关测试。D、I、V、R、B 已交回。用户要求修完全部问题再统一测试，不编译、不预览。
- 追加缺陷。41–43 刷新后的常驻车流时间、长路线的记录大小和多窗口并发写入需随恢复处理。44 首轮大巴预约可能退化为整车只散步，已按分区选点、逐人补选。45 反复散步的预约检查成本高，现用等待窗口排除不相关的预约时段。空场全地块采样暴露单排街区行人通道冲突，重开 W、L 的散步路线选择。退房等待过久时按邻近范围降低新派车频率，保留远场来访。

- 用户授权统一回归后，原 24 个文件 214 项通过。另取无景点停车场的所有合规位置、朝向和车位，每个组合最多抽取 5 个出发时刻和种子。发现 58 个单排街区组合连续未约到五人完整行程。L（lifecycle 续接 parking-visits）增加先跨街再安排本地步行的次序，F1（strip，新上下文）修改 visitor-tour 的单排散步范围，补充 parking-strip 回归。两者均已交回。
- 最终 25 个文件 216 项通过，失败、跳过均为 0。全图 2,352 个组合中首次预约成功 2,349 个，另外 3 个在更换出发时刻和种子后成功。单排街区 112 个组合均覆盖。第五人完成下车最迟为停稳后 14.58 秒内，乘客在停稳后 3,519～3,600 秒完成回车，未见车先走、下车重叠或失败后遗留预约。覆盖既定样本，未验证所有拥堵组合及实际画面。未编译、未预览。

## 2026-12-20 任务开始前的设计缺陷检查

- [x] D1（design_rule，新上下文，已交付）已在 `AGENTS.md` 写入检查要求，在[开发规范](development.md#任务开始前的设计缺陷检查)列出表格模板。除非用户要求进入无人值守模式，项目经理在任务开始前先判断是否存在设计缺陷，发现缺陷时向用户列出「序号、内容、推荐方案」三列表格。

## 2026-12-20 观光范围图层和帐篷住宿

- [x] L1（layers，新上下文）负责 `game/parking.ts`、`harbor/placement.ts`、`plot-marks.ts` 与 `tests/harbor-catalog.test.js`。范围原来最后混合，覆盖网格与抬起的建筑。现在 `Harbor.place → DecorationPlacement` 和 `updateMarks → PlotMarks` 共用范围判定，按范围色块、可放置网格、漂浮建筑的顺序绘制。使用实际三款预览模型和 Three.js 绘制队列核对了排序，未预览显卡画面。
- [x] T1（party 续接 P5）负责 `parking-visits.ts` 的整车预订。T2（tent_paths，新上下文）负责 `visitor-walk.ts` 的帐篷入口与 `tests/tent-walk.test.js`。T3（boarding_cases 续接 P6）负责 `game/production-lines.ts` 的观光分组、`tests/harbor-building.test.js` 与 `tests/parking-passengers.test.js`。帐篷可在内侧地块四向放置。单人车与双人车均整车独占，直到最后一人开始退房。大巴游客不住宿。退房等待或门前淡入时若替换帐篷，游客改从公共步道返车。已上步道者保留原行程。T1、T3 已交回 PM。
- T4（harbor_resume，新上下文）接入 `scene.ts`、`coast.ts` 的范围预览、门外让路和缺停车场气泡。T5（zhcn、zhtw、en、de、ja、ko、hi、tr、vi、pt，各用新上下文分别负责对应语言的 `harbor.ts`）将限定旅店的选址说明调整为两种住宿地点通用的提示。法语、西班牙语沿用已有通用提示。L1、T2、T4、T5 已交回 PM。
- 18 个相关文件的 165 项测试通过，含图层、四向放置、住宿与中断、过街和停车预约。未进行画面预览，实际气泡排版和 GPU 画面未验证。
- 讨论项。用户明确第三点只探讨。未接入游客存档或刷新恢复，`ParkingVisits.dispatch` 保留原镜头优先和全图轮换。

## 2026-12-20 普通车同车同店

- [x] 用户补充同车乘客凑不齐入住同一家旅店时，整车不留宿。原 `seekRoom` 逐人选店，可能只接待一人或分住两店。现由 `ParkingVisits.tick → seekRoom → bookRooms` 按车确认同店空床、全体乘客的到店路线和原车位，再一起登记床位。失败时还原游览和返程预约，可继续查找其他旅店。已有同伴回车时不能落单投宿。
- 天亮时若有人未赶上入住，`reviewCheckIn` 中断同车全员住宿。成功入住后沿用原有独立晚数和分批退房规则。大巴仍不订房。
- P5（party）续接 P2 的 `parking-visits.ts`。P6（boarding_cases）续接 P4 的 `tests/parking-passengers.test.js`。两项均已交回 PM。12 个相关测试文件共 109 项通过，含单店剩一床、两店各剩一床、换店同住、第二人路线受阻回滚、有人先回车和天亮中断。另对多车争用两家旅店的夜间行程采样，14 辆单人车、9 辆双人车完成预约，未出现拆住或超过每店 4 人。未预览实机画面。

- 同车同店改动最终 `npm run build` 成功。

## 2026-12-20 停车场多人来访与四款大巴

- [x] 用户反馈每车只有一人下车。原 `ParkingVisits` 每车只保存一条步行路线和一个人物。现按来访种子分别确定车型与人数，普通车每趟随机 1 或 2 人。每辆车占一个车位，同伴各自游览和返车。
- [x] 停车场新增城市巴士、旅游大巴、复古圆灯观光大巴、敞篷双层观光巴士。用户问及初版校车的用途后，按庄园游客的出行场景将第 26 号车换为带行李架的复古观光大巴。原 24 款过境车流不变。四款大巴停稳后均依次下车 5 人，最后一人回到原车并淡出后才能发车。
- [x] 用户补充大巴游客不住宿。重开夜间行程，`seekRoom` 在查找旅店和占用床位前排除大巴乘客，覆盖夜间抵达和游览途中入夜。仍可游览旅店外景。普通车同伴分别退房，车辆等齐后离场。
- 补齐通行和离场。首版多人预约在唯一通道被同伴占用时会把下车间隔拉长到数分钟。现优先安排短间隔下车，冲突时重选路线，沿同一街区错开折返点，仍受阻才留在车内等候。`Harbor.frame → ParkingVisits.tick` 与巡访共享 `PassageBook`。车辆与各位乘客分别预约，改道时重算整车返程，选中淡出、收回和派车失败时清理相应预约。
- P1（coach）交付 `traffic-cars.ts`、`traffic-coaches.ts` 和车型用例。P2（party）交付 `parking-visits.ts`、`visitor-walk.ts`。P3（visit_cases）更新来访、选中与照明用例，并修正巡访时段过短和模拟背景失败时误拒单附件目标两处测试设置。P4（boarding_cases）交付 `parking-passengers.test.js`。四项均为独立上下文，同项修订续接原负责人，文件已交回 PM。
- PM 已核对场景接入。停车、车辆和通行预约相关 12 个测试文件共 105 项通过。另按可用地块、朝向和双车位采样 2,352 个无景点大巴来访，均在第一位乘客回车前完成五人下车。最终 `npm run build` 成功。实机画面与满载性能未验证。

## 2026-12-20 产线游览与管理员巡访错时

- [x] 重开产线游览。用户要求游客浏览产线时不与管理员巡逻重叠。两者原先共用 `PassageBook` 校验轨迹间距，但没有登记同一产线的完整到访时段。现按类别、产线序号、坐标和朝向识别实体，使用同一交通时钟登记各站的到达与离开时间。限游客与管理员之间错时，其他产线、装饰和途经道路沿用原通行规则。
- `Harbor.frame` 中的来访与六岗巡访共用同一预约表。先约巡访时，`ParkingVisits → planWalk` 在普通行程、退房和改道选站时跳过冲突产线。先约游客时，`planInspection → availableInspection` 将巡访动作、静观和离站转身作为整段检查，冲突时在原班次内延后出发并重算往返。
- 补齐预约交接。游览改道或转去旅店时按实际接路时刻截断旧预约，完整新路线安全后才替换。进店后释放游览预约，离场和巡访结束沿原入口撤销。仅首尾相接的两段仍须满足人车间距。
- B line_book 独立负责 `passage-book.ts`，A patrol 独立负责 `inspection-trip.ts`、`routine.ts`。W2 walk、V2 visits、T2 cases 续接上一项的步行、来访调度和回归用例，T2 增加巡访与通行簿用例。项目经理整合并维护说明。
- [ ] 源码已交回并复核，最终 `npm run build` 成功。已补充 `passage-book.test.js`、`inspection-spacing.test.js`、`parking-visits.test.js` 和 `visitor-walk.test.js`。未运行测试或预览，同一产线两侧错时、先后预约、退房改道和预约释放未实机验证。

## 2026-12-20 游客浏览产线与住客游览范围

- [x] 游客可浏览装饰和产线。原 `Harbor.gatherOrnaments` 只把外露装饰交给 `ParkingVisits.index`。现复用全图占地计算中的已落位产线，排除提起的产线、虚影和预览。六类产线均按地块参与游览，空闲和换批不改变目标。布局版本、改道和快门除同格种类、朝向外还比对产线序号。
- [x] 入住游客的范围扩展到原停车场与所住旅店两个半径 48 的圆的并集。原 `returnFromTavern` 直接回车。按[庄园首页](ui/pages/estate.md)接入正常退房出门游览，再回原车。首次选点与改道补选均对同一份地块列表取两圈并集，重叠地块只参与一次。未入住仍用停车场范围，留宿期间不新增外出。
- 补齐退房预约与中途改道。`ParkingVisits.checkout` 先预约出门、游览和返车全程，无法安排或住宿中断时尝试直接返车。退房后沿用独立返程名额，`reviewStay → reviewWalk → replan` 在目标失效时保留开关门、已走路段和过街预约。
- L layout 交回 `scene.ts`，V visits 交回 `parking-visits.ts`，W walk 交回 `visitor-walk.ts`，T cases 交回 `tests/visitor-walk.test.js` 和 `tests/parking-visits.test.js`，均为独立上下文。项目经理已按实际调用路径复核源码。
- [ ] 最终 `npm run build` 成功。未运行回归用例或预览。六类产线与装饰混选、两圈边界和重叠、退房时改道、实机拍照及车位释放未验证。

## 2026-12-20 经营楼钟塔对时

- [x] 经营楼钟面已按[镇区与入口](ui/pages/estate.md#镇区与入口)接入设备本地时间。原 `operations` 两针从固定角度按动画秒数旋转。现由建模时的 `tick(0,0)` 和 `Harbor.frame → b.tick` 在两针转动前读取同一时刻，分针计入秒和毫秒，时针计入分钟，`houses.animate()` 提交两针变换。钟塔重新入镜或返回前台时直接取当前时间，开发模式的日夜加速不影响钟面。
- C clock 使用独立上下文交付 `src/harbor/buildings.ts`。沿用原指针、转轴、钟塔承托和底板坐标。未运行测试、预览或编译，首次显示、跨小时和恢复画面时的实机读数未验证。

## 2026-12-20 建造初次选址与镜头

- [ ] 选择建筑偶发停顿。原 `Harbor.place` 进入、取消空地预览时使静态背景和布局失效，触发建筑合批、游客与巡查索引更新。现在按提起的实体产线、装饰原址和被覆盖对象判定，空地出入只重新调度实时阴影。镜头投影、天气或世界数据变化仍按原条件刷新。地块标记改用坐标索引和复用实例缓冲，保留每格六块标线的几何、色值、材质和阴影。装饰菜单退出的 200 毫秒内可能仍有未画完的卡片，`decoration-cards.ts` 将同步像素读取改为单缓冲异步读取，保留相机、光照、图像尺寸和翻行，过期回调不能写入重开的卡片。待实测首次建模、灯光阴影、着色器、缩放重绘和卡片回读耗时，尚不能判定各项对停顿的贡献。
- [x] 重开自动选地。原打分只对装饰地增加 8² 的距离平方，远处有空地时仍可能选中近处装饰。`drawPlotChoices → placeOnMap → pendingPlacement → map.launch → begin → initialPlot` 已按[初次选址规则](ui/pages/estate.md#生产区与建造)优先选最近的合规空地，无合规空地时保留允许的覆盖。明确点地、教学、同类虚影与临街限制保留。手动换地与提交仍按现有规则核价和确认。
- [x] 成功初选后 `scene.place → focusPlacement → Harbor.frame` 从当前镜头平移并拉近，取景使用顶部栏、放置面板、浮动峰值和地图边界。过渡采用 400 毫秒，默认按可用短边容纳三格，已能看全的近景保留倍率。按下地图、手动控制镜头、提交或取消中止过渡。同地旋转与选种不重启，移建保留原镜头规则。切换方向中断过渡时先到达原目标，重挂保留预览。
- 分工均使用独立上下文。B placement 交付选址和入口，C camera 交付取景和动画后将 `scene.ts` 交给 E preview_perf 接入地块标记和缓存调整，D panel 交付面板坐标，P stalls 交付首帧源码调查，F cards 交付装饰卡回读。各项已交回。已新增 `tests/initial-plot.test.js` 和 `tests/placement-camera.test.js`。未执行测试、游戏预览或帧耗时采样，横竖屏实机效果未验证。
- 本次最终编译未执行。沙箱初始化失败，自动审批因缺少用户对 `npm run build` 的明确授权而拒绝执行。本次未生成构建产物。

## 2026-12-20 观光装饰建筑构思

- [x] 用户征集结合游客玩法和经营数据的新建筑想法。本次交付为对话中的候选方案。V（独立上下文 visits）交回游客行程摘要，项目经理对照 `visitor-walk.ts`、`parking-visits.ts`、观光分类、装饰贝价格和品项目录整理方案。现有观光仍为停车场和旅店，候选建筑、游客动作和长住客日间外出均未实装。

## 2026-12-20 植被、道路与观光旅店

- [x] 重开旅店地板。用户反馈开门后能看到灰地。原先旅店直接露出灰色基座。G1（inn_floor，独立上下文）在 `tavern.ts → shell` 的 7×7 底板上补齐 5×5 格错缝木板和 3×1 格橡木门槛，板缝下铺深木色底板。面高保持 0.033 格，内开门底高 0.04 格。地图、摆放预览和建造卡共用 `decorationModel('tavern')`，铺装随整栋旅店旋转，门扇与游客通行逻辑未变。
- [ ] G2（floor_case，独立上下文）在 `tests/harbor-catalog.test.js` 补充 28 格铺装覆盖、色调、网格对齐和门底净空断言。PM 已复核源码，最终 `npm run build` 成功。未运行用例，开门后的实际画面未验证。

- [x] 重开旅店夜景。用户看到萤火虫穿到旅店内部。`life.ts` 按世界格生成光点并漂移，原先未检查建筑占地。街区建筑的 `buildings.ts → shell` 以侧板、背板和顶板围住门厅，`tavern.ts` 双门打开可直接看进室内。F1（flies，独立上下文）已在 `scene.ts → firefly-mask.ts → life.ts` 接入外露旅店的 7×7 整板遮罩和独立的摆放坐标。每次漂移后按墙距和光点半径让光点与光晕一同淡出。位置集合改变才更新遮罩，移除、遮挡、改位和取消随布局与预览同步。雨滴和 `line-card-stage.ts` 的产线卡片沿用无遮罩粒子。旅店模型、门和游客行为未变。
- [ ] F2（flies_cases，独立上下文）已交付 `tests/firefly-mask.test.js`，覆盖相邻旅店、地图边缘、停车场、清空和预览改位与取消。PM 已复核源码接入，最终 `npm run build` 成功。未运行回归用例，夜间开关门、缩放和移动摆放的实机画面未验证。
- [x] 用户反馈缺停车场讲解中建造管理员明显偏小，重开。原组件按含工具和披风的可见宽度定比例。妮娅、赫曼的宽度分别为 483、423，任务管理员两种外观为 334、315，四者的登记高度同为 289。`explainTavernParking → startMapChat → drawOnboarding → mountOnboardingOverlay` 与其他升起讲解共用按高度排版的组件。基准采用原开场女任务管理员的显示高度，同一空间下各角色按相同比例限宽、限高，保留各自中心和面部锚点。
- [x] 用户退回旅店红床浅底牌面，要求补牌灯、深色底与月亮。重开后使用 image_gen 重绘蓝床和金色弯月，原稿及退回记录见[复审报告](art-reviews/inn-sign.md)。`tavern.ts` 将深蓝牌底与两侧灯罩、灯芯装在门楣上方。`line-light.ts` 按实际牌宽高与灯位计算两束暖光，地图和摆放预览通过 `lightLines` 同步昼夜，建造卡保持白天，停车场和产线保留原照明参数。

- [x] 「酒馆」更名为「旅店」。12 套语言包的观光装饰名、选址与朝向提示、缺停车场对白和 11 份术语表使用旅店称呼。保留内部 ID `tavern`，已购数量和已摆建筑沿用原存档。
- [x] 用户反馈首版覆盖圈描边多余、部分覆盖难以判断，重开后改为逐地块填色。`placement.ts` 按 `withinTourismRange` 判定底板中心距离，48 个地图单位以内含边界的底板整块着色。保留板间缝隙、临街可用地块标记和当前选中标记，删除范围圆弧和描边。首次摆放和换地时更新实例。
- [x] 用户反馈首版酒馆未对齐凸点，重开。首版屋脊凸点采用整数坐标，但墙体外轮廓、梁与屋顶分别指定了小数宽深。已在 `AGENTS.md` 与[建筑凸点对齐](development.md#建筑凸点对齐)规定从占格推导建筑结构，核对承托、砖缝、连接凸点和四向落位。
- [x] 用户反馈旅店与街区建筑风格不同，重开后在 `tavern.ts` 参照 `buildings.ts` 的街区门店墙角砖、窗台、木门、短檐和坡瓦重建。保留单层、7×7 满板、凸点对齐及双扇内开门。四角柱位于 (±3, ±3)，屋面在整板上铺双坡蓝瓦，七颗屋脊凸点位于 x=0、z=−3 至 3。实际画风匹配待实机审阅。
- [x] 用户指出旅店牌匾图标必须用绘图技能绘制，重开后移除几何拼床。内置 image_gen 绘制透明木床，`inn-sign.ts` 挂在 `tavern.ts` 店面牌框正面，随模型旋转。地图远景经 `IconPages` 合批、近景和摆放预览使用原图，`decoration-cards.ts` 等贴图就绪后生成建造卡。已将绘制要求写入 `AGENTS.md` 和[素材规范](assets.md#界面图标)。[源图、成品与停车标志变焦尺寸审阅](art-reviews/inn-sign.md)已记录，未验证游戏运行。
- [x] 用户反馈缺停车场气泡大小固定，重开后将 `scene.zoom` 直接从 `interface.ts` 传入 `tavern-warnings.ts`。倍率为 0.58 至 5.5，图标、框、尾尖、屋顶间距和顶部遮挡判定同步缩放，点按和长按排除共用反算到局部坐标的热区。未改变其他气泡。
- [x] 门扇方向按用户最后要求改为向内开。两扇整高门在临街墙外缘 (±1.5, 3.5) 铰接，朝店内转 90°。`visitor-walk.ts` 从 `tavern-layout.ts` 读取绿带候门点 4.5 和室内站位 0.5，进出时均等门打开后直行。`parking-visits.ts` 经 `scene.ts` 将开度传给门扇。角色发梢与门扇、窄步道侧墙的实际间距未做画面验收。
- [x] 用户将每栋旅店容量由 8 人改为 4 人，已在 `parking-visits.ts` 计入在途预约。每次成功预约从该游客种子抽一次 1～3 晚。`scene.ts` 传入庄园昼夜采样，以最近一次天亮的日序确定退房日，跨午夜不增加晚数，切换昼夜预览时保留余晚。旅店移除或遮挡仍提前返程。
- [x] 已接入分类和购买。建造菜单 `production-pages.ts` 读取 `production-lines.ts` 的植被、道路、休闲、景观、观光、田园。植被合并树木、灌木和花草。道路与 `decorations.ts` 步道连接共用五款名单，含红拱桥。停车场移出休闲，与旅店同归观光。旅店定价未指定，按停车场同价 1,000 装饰贝接入 `decoration-economy.ts`。
- [x] 已接入临街限制。`parking.ts` 供 `interface.ts` 选地、`scene.ts` 可用地块、`canvas-ui.ts` 旋转、`harbor.ts` 确认和 `world-save.ts` 读档共用。
- [x] 已调查并拆分来车名额。原派车条件按全部活动行程计 8 组，延长在场时间会挤占全图名额。现进店后保留实车、释放普通来访名额与步道预约，退房另计最多 8 组。`parking-drive.ts` 和 `passage-book.ts` 保留驻车避让。空位仍受 06:00 至 23:00 前的派车时段、单场 6 秒间隔、全图每秒一次尝试和通行冲突约束。
- [x] 已接入缺停车场提示。`scene.ts` 按未被遮挡的全图装饰判定，投影屋顶位置，`tavern-warnings.ts → interface.ts → canvas-ui.ts` 在界面画布显示标志并响应点击。复用建造管理员当班声线与夜班机器人，12 套语言包已接入。见[标志审图](art-reviews/needs-parking.md)和[建造规则](ui/pages/estate.md#生产区与建造)。
- [x] 共用讲解立绘、蓝床月牙图标及双灯接入后，主代理执行 `npm run build`，退出码 0，资源清单 2,341 项。构建保留 Node localStorage 未指定文件和压缩后部分分块超过 500 kB 的提示。
- [ ] 已补讲解立绘高度、牌匾昼夜、分类、交易、存档、结构对齐、门扇内开、整格覆盖、连住晚数、满员与派车、三处牌面贴图及气泡缩放命中用例。未运行测试或游戏预览，极矮窗口的角色遮挡、建筑风格、夜间牌灯、开门避让、密集车流等待、昼夜切换、旋转缩放下的范围着色和气泡点按未做实机验收。

## 2026-12-20 三维海鸥投影与晨昏进退场

- [x] 用户反馈海鸥本身平稳，影子位置来回跳。首轮 `town.ts → scene.ts → sun-shadow.ts` 将可能入画的海鸥投影改为逐帧刷新，用户反馈没有改善，重开排查。第二轮接入后用户确认「不抽搐了」，保留此版本。
- [x] 第二轮已接入两处投影修正。海鸥振翅时两翼同向升降，阴影横移量随太阳高度降低而增大。`town.ts → gull-shadow.ts` 共用身体矩阵，投影翼角以滑翔角 0.13 弧度为基准，拍动增量乘归一化太阳方向的垂直分量平方。可见模型仍用原翼角，投影沿用原淡变遮罩。普通时钟使用最近采样的太阳方向，60 秒昼夜预览在两次天空采样间由 `day-cycle.ts → scene.ts` 求当帧光向。投影顶点按已提交光向与采样光向的水平斜率差修正，使海面落点随采样光向移动。
- [ ] 两处修正未单独做画面对照。加速昼夜的光向切换和远景薄翼的阴影贴图采样未验证。方向修正以海面为准，船和码头高于海面，仍可能有偏差。
- [x] 已接入用户要求的入夜淡出、清晨淡入。`town.ts` 沿用夜色 0.64 的分界，完整过渡取 1 秒。复用 `crops/fade.ts` 的单件材质和投影覆盖处理，保留海鸥单批绘制、航迹、振翅及雨量 0.77 隐藏条件。首次采样、海域重新显示和雨后恢复按当时天色落位。
- [x] 首轮与第二轮正式编译 `npm run build` 均成功，已更新本地 `dist/`。Node 提示未指定本地存储文件，Vite 提示印地语和主程序分块超过 500 kB。
- [ ] `tests/harbor-lighting.test.mjs` 已补低档连续刷新、退出恢复、无日照和光向缓存切换时海面交点的用例，未运行。三档画质下的振翅与投影同步、车辆进出、屏外海鸥投影、海岸及海面 z=54 交界、首次夜间进入、中途反向、雨势变化与移回海面未预览。可能有鸟影入画时共用动态贴图刷新频率提高，实机帧耗未测。

## 2026-12-20 其他语言角色台词

- [x] 按[本地化任务卡](tasks/2026-12-20-dialogue-localization.md)接续简中修订。沿用 `src/i18n/index.ts` 已登记的 11 种其他语言，每种修订 9 个文件，保留机器人、非台词界面词条和语言匹配规则。
- [x] 11 种语言的三阶段任务均已交回。正式编译 `npm run build` 成功，产物含全部语言分块。Node 提示未配置本地存储文件，Vite 提示印地语和主程序分块超过 500 kB。
- [x] `dialogue.ts` 覆盖 13 岗 26 人的日常与地图对白。按 `manager-page.ts` 的赠礼和回礼事件分别写普通致谢、心愿致谢、提醒领取和领到后的回应，避免不同角色套用同一句开头。按 `canvas-ui.ts` 的 `startMapChat` 处理单个 `{item}` 中并列的一到三项心愿。建造岗保留星图与小兔的细节，去除对礼物包装和摆放地点的假设。
- [x] `playGuide.ts` 的 `doneAssignWait` 在田地选种后等待播种，`doneAssign` 根据 `canvas-ui.ts` 的 `guideClosingLine` 区分种养对象与入库产出。工位升级从下批起提高产量。按 `task-guide.ts` 的 `open` 分支，打开留存与售庄入口后仍须玩家决定。行脚商确认步骤按 `merchant-page.ts` 的当前报价提示，实际成交后才说卖出。
- [x] `onboarding.ts` 和四个页面讲解沿用 `onboarding-text.ts` 的取词键。按 `game/managers.ts` 区分送礼次日的回礼与同一角色当日增加 300 点好感后额外获得时空胶囊的机会。入门主线结束可售庄，任务另看累计产值。仓库保留小麦的例子仅说明加工用量，清零后仍须保存。
- [x] `help.ts` 按 `manager-help-text.ts` 分开表达研究前置、点数不足和多次研究，候单提示衔接下一任务。挑战订单在货齐时按接单状态说明「交付」与「立即交付」。`harbor.ts` 按 `manager-page.ts` 的建造页签分别说明选产线、安置已有产线和摆放库存装饰。
- [ ] 未运行测试、脚本核验或画面预览。按词条注释，部分语言的 `onboarding.tasks.firstReturnGift`、`firstChallenge`、`firstExpedition`、`orderPlan`、`firstCapsule` 超出支线气泡建议的全角 33／半角 60。横幅 `help.production.*.upgrade*`、`help.tasks` 的挑战、远征和改良等多按钮提示、`otherStation` 与 `introductions` 存在同类情况。玩法教学中含完整长按钮名的提示及部分 `doneTech`、`doneUpgrade` 可能超出固定部分建议值。多项心愿、长品名、页名、工位名和 `{next}` 代入后的换行及缩字未验证。

## 2026-12-20 简体中文角色台词复查（重开）

- [x] 用户要求按更新后的角色台词技能核对现状，先修正简体中文。按 [角色登记](../src/locales/zh-CN/managers.ts) 和 [性格设定](npc-personalities.md) 修订 9 个简中语言包文件，覆盖 13 岗 26 人，包括建造岗妮娅和赫曼。机器人、非角色词条和其他语言保持原样。正式编译 `npm run build` 完成，Node 提示未配置本地存储文件，Vite 提示部分分块超过 500 kB。
- [x] 玩法引导。芮可播种前三步连续用「呗」，莉芙反复把「呀」用在操作指令末尾。按 `task-guide.ts` 的先后次序修订 `playGuide.talk` 与人类 `tips`。商队出发与返回、订单接受与交付、工位开工与等料分别点明对象。`canvas-ui.ts` 的 `guideClosingLine` 使用种养对象名，田地收尾改说收成入库。留存设置和出售庄园入口只讲当前操作。行脚商交易确认亮圈对应两种报价按钮，改为提醒核价后点击，成交反馈留到卖出后。
- [x] 新手开场、任务和页面问号。沿 `onboarding-text.ts` 的人类分支修订露斐与维诺的讲解，分开说明次日回礼和送礼当日同一人好感增加 300 点后的胶囊机会。订单标准完成时间、留存、工位争料和入门解锁沿用原取词键。小麦示例只说明加工用量，单独说明留存不影响卖货和交单。
- [x] 横幅帮助。按 `manager-help.ts` 和 `manager-help-text.ts` 连读研究前置、缺点数、连续抽取和等待下一单的提示，挑战订单按已接与未接区分交付按钮。`manager-page.ts` 的产线详情使用 `help.lineDetail`，建造页按页签读取 `harbor.constructionHelp`，均只修人类分支。
- [x] 日常和礼物。`manager-dialogue.ts` 区分普通致谢、心愿致谢、催领和已领取。按 `estate-manager-chat.ts` 和 `canvas-ui.ts` 的 `startMapChat` 区分工作、下雨、闲逛和许愿。一至三件心愿物品合用一个 `{item}`，不要求一次送齐，不指定礼物的容器与存放地点。
- [x] 其他 11 种语言已在后续本地化中修订。日常对白对照 `dialogue.<人类岗位>.<性别>` 的同名池与同下标，重点为 `received`、`mapWish` 和建造岗礼物。引导中含义补充的键如下，星号代表男女两种声线。
  - `playGuide.tips.field.*.{doneAssign,doneAssignWait}`、`processing.*.doneUpgrade`、`refining.female.doneUpgrade`、`merchant.*.{confirmSell,doneSell}`、`warehouse.*.doneReserve`（均在 `playGuide.tips` 下）。
  - `onboarding.tasks.orderPlan.female`、`firstUpgrade.*`、`firstGift.male`、`firstReturnGift.*`、`newFarm.female`（均在 `onboarding.tasks` 下），以及 `management.warehouse.reserve.help.*`、`production.station.priorityHelp.male`。
  - `help.tasks.*.firstChallenge`、`help.tasks.male.returnWait`、`help.tasks.female.firstSale`、`help.otherStation.{processing,refining}.*`。
- [ ] 未运行测试或画面预览。320 逻辑像素竖屏按词条注释核对，横幅每行全角 11 字、头顶气泡每行 17 字。`help.tasks.female.firstExpedition` 保留商路和按钮名，超过横幅 33 字基准。`help.destination` 代入长页名、`help.tasks` 等待订单后拼接下一任务、`help.production` 同时出现工位和多个品名、`dialogue.*.*.mapWish` 并列长品名时可能超过推荐长度。运行时换行和缩字未验证。

## 2026-12-20 建造管理员

- [ ] 用户反馈启动报错 `Cannot access 'managerIds' before initialization`。新增建造岗后，`objectives.ts` 在初始化全员好感目标时从仍在加载的 `managers.ts` 读取名单。已将名单和默认形象移入无依赖的 `manager-roster.ts`，由 `objectives.ts` 直接读取，`managers.ts` 保留原导出。已在 `tests/manager-economy.test.js` 补充先加载管理员模块时的两个全员目标断言。启动与回归测试未验证。
- [x] 用户明确建造页不增加分项问号讲解。保持原页签和放置操作，帮助提示只走标准角色横幅气泡。建造入口和空地入口共用 `drawPlotChoices`，资料、送礼、回礼和切换沿用 `renderManager`。横竖屏操作及跨日交接未实机验证。
- [x] `construction` 已登记档案、角色管理、台词、胸像和加载图。缺岗旧档补妮娅，旧岗好感、回礼与既有成就回执保留。建造专长的数值和作用未指定，本次未增设。读写存档和运行表现未验证。

- [x] 用户确认建造管理员人设，妮娅为中二病建筑天才，赫曼为喜欢可爱物件的乙女系猛男。
- [x] 两张微笑全身立绘已放入 `docs/Pixel-Characters-Complete-Pack/立绘/13_建造管理/`。用户反馈妮娅首稿与料坊相似，又指出参照小鸟游六花特点时只改眼罩和手势未达到重画要求。已从头绘制深蓝短发、黄披风、持槌跨步的四稿并替换女图，赫曼保留首稿。用户已认可两张基础图。见[立绘记录](art-reviews/2026-12-20-construction.md)。
- [x] 已按认可的两张微笑原画补齐六张全身表情，导出八张胸像 WebP。男女各绘制竖版与横版加载图，保留 PNG 和 WebP。见[表情与加载图审阅](art-reviews/2026-12-20-construction.md#四表情与加载图)与[设计室横幅背景](art-reviews/2026-12-20-construction-background.md)。
- [x] 用户要求预览和测试文件不混入项目交付。此次对照图和退稿已移出项目，建造管理员的本地审图图片目录已加入 Git 忽略规则。

## 2026-12-20 中央奖励提示

- [ ] 用户要求奖励音效更清脆。原方块音起音后用 28 毫秒从目标音高的 90% 滑至目标。`src/platform/farm-audio.ts` 的 `rewardCue` 改用定音敲击和短泛音，保留各段主音峰值。待试听连续弹出的分离度、末格两次铃音的明暗和最高音是否刺耳。
- [ ] 用户实测奖励音效几乎听不到，重开音量项。`src/platform/farm-audio.ts` 的弹出、主闪、轻闪、关闭主音峰值从 0.16、0.105、0.05、0.12 提至 0.40、0.315、0.15、0.27。起音后先缓降，分别在 55、100、55、45 毫秒时保留峰值的 55%，再按原时长收尾。普通木敲主音峰值仍为 0.34。待在相同音效音量下核对单件、连续五件、背景音乐开启及快速关闭时的听感。
- [ ] 用户反馈奖励弹窗音效与特效不匹配。原订单与远征共用普通木敲声，任务提示没有对应的演出音。`src/view/reward-notice.ts` 按方块入场、末格两次星光峰值及手动关闭触发音效，`src/view/canvas-ui.ts` 转交给 `src/platform/farm-audio.ts`。`src/main.ts` 在同次操作出现中央奖励时省去通用敲击，管理员回礼保留原声。单件、多件、合并、提前关闭、后台恢复和接续教学的听感未验证。见[奖励提示](ui/feedback.md#奖励提示)。
- [ ] 用户要求奖励优先，弹窗完全关闭后通过回调接续底部角色教学和帮助。`src/view/reward-notice.ts` 在最后一组淡出并移除后调用 `onEmpty`。`src/view/canvas-ui.ts` 按当前页面接续引导收尾、任务和页面讲解，保留自动教学检查点。`src/main.ts` 的 `rewardSettlementPending` 覆盖完工已满足奖励条件、即时保存还在等待或执行的时段。待在游戏内核对首次出售、首批完工、连续多组、淡出期间新到奖励、研究结果窗和离页中断。见[奖励提示](ui/feedback.md#奖励提示)和[PG32、PG33](tasks/2026-12-17-guided-play.md#14-验收用例)。
- [ ] 用户反馈奖励方块上的星光不明显。`src/view/reward-notice.ts` 将 10×12 像素浅金色十字改成白芯金边四角星，常规布局峰值宽约 25 像素。每格弹至最大时星光最亮，随后收小再轻闪，整段星光持续 720 毫秒。待核对浅色图标、紧凑布局和多行奖励中的辨识度，以及合并、提前关闭时的衔接。
- [ ] 用户反馈入场淡入不明显，要求物品从左到右、由小到大依次弹出。原整组淡入为 160 毫秒，图块仅上下位移。`src/view/reward-notice.ts` 改为整组 280 毫秒淡入，图块按行从左到右以各自中心缩放，数量原位显现。待核对多项先后、换行、合并新物品和入场途中关闭。
- [ ] 用户要求手动关闭奖励提示时淡出。`src/view/reward-notice.ts` 以 200 毫秒淡出当前组，期间拦截重复点击，新到奖励排入后续组。待核对入场途中关闭、连续点击、淡出途中到账及前后台切换。
- [ ] 用户反馈「点击任意位置关闭」与说明、奖励数量的字色过于接近。`src/view/reward-notice.ts` 的底部提示由米白色改为亮薄荷绿（`#68FFBD`），保留字号、位置与点击行为。实际画面对比未验证。
- [ ] 用户要求取消自动关闭。`reward-notice.ts` 在底部显示「点击任意位置关闭」（12 个语言包的 `boot.toast.dismissRewards`），多页说明每 2.3 秒切换，整组保留。全画布命中层按同一指针的按下与点击关闭当前组。`canvas-ui.ts` 处理画布键盘输入与遮挡恢复。待核对点击不穿透、长时间停留、连续两组、横竖屏切换、后台返回及遮挡解除后的关闭行为。
- [ ] 用户反馈闪光位置偏移。原星芒交替出现在方块两侧并沿边缘上下移动。改为由各自方块右上角金边定位，随边框一起缩放。待在单个、多个、换行和图标延迟加载时核对星芒亮点与圆角位置。
- [ ] 用户重开标题排版。原「已交付 · 订单奖励」混合操作状态和来源，任务名与类别也挤在同一行。类别改用独立大号金色标题，下方用小号浅色说明列出商品和件数、任务或成就全名、远征商路。待核对同类多单、混合来源、说明翻页和长译名。
- [ ] 按用户补充，范围仅限原有带奖励明细的 Toast。`src/main.ts` 仍由 `progressToast` 和订单、远征的 `feedback` 发出，`src/view/reward-sources.ts` 取任务、每日任务、全清和成就的卡片名称、订单交付和远征商路。管理员回礼弹窗、气球木匣飘字、其他浮字、普通文字 Toast 和原先静默的结算保留。待在游戏内核对首单同时完成「完成1件订单」「第一次出货」、每日全清与成就同时达成、远征加速返程场景。
- [ ] `src/view/canvas-ui.ts` 的 `toast` 将奖励明细交给 `src/view/reward-notice.ts`。屏幕中央黑色横带向两侧渐隐，方形图标下显示数量，图标弹起并闪光。相邻到账间隔不超过 1 秒时合并来源和同类数量。横竖屏、连续触发、后台恢复、换页及实际演出未验证。见[奖励提示](ui/feedback.md#奖励提示)。

## 2026-12-20 昼夜高光与局部光影（重开）

- [ ] 用户询问大幅光影调整后中、低画质是否需要调整并指示开始优化。已接入中、低档关闭离屏静态缓存与局部光捕获 MSAA、局部光遮挡步数分级（20／10／0）、`scale < 6` 远景小灯裁剪（保留手持摆放预览）、雨天日影滤波核分级（全开／仅静态背景／全 4 点双线性）、日影重烘焙与动态刷新最小间隔（0／33／100ms，运动启停当帧立即刷新）、逆光投影外扩上限（2.5／1.3／0.8），以及全档位共用的夜间 `drawBuffers` 单附件写入、局部光胶囊包络空间检测（含 `LineGhosts` 深度遮罩）、远景海面 4 点双线性日影和屏外投影产线非阴影帧跳过动画。详见[光影开销减负与中低画质分级](harbor-delivery.md#光影开销减负与中低画质分级)。待在游戏内核对高、中、低三档切换无卡顿与着色器重编、雨天三档阴影边缘、缩放跨过 `scale = 6` 时小灯与手持摆放预览过渡、车辆经过无灯路段时静态灯影复用与经过产线虚影旁路灯时的受光一致性、低角度太阳屏外高楼与产线投影边界，以及实机帧耗与显存变化。最终编译 `npm run build` 已完成；未运行自动化测试、游戏预览或实机帧耗采样，运行表现未验证。
- [ ] 用户授权按[排查结果](tasks/2026-12-20-harbor-lighting-audit.md)统一海港光影。已接入共用积木材质、日影采样和高光、局部光照与摆放渐隐。待核对同一建筑固定与活动件的阴影接缝、人物背光、牌面、提灯及闪光的遮挡、作物换期与矿车出入。详见[海港光影统一](harbor-delivery.md#海港光影统一)。
- [ ] 太阳方位和日程已共用高度计算，天气判定与装饰卡水面已接入。待核对冬夏、跨日、时钟模式切换、晴雨过渡、装饰卡缓存重建与鱼塘卡近景波光。极区保留可玩时长限制。
- [ ] 视野边缘筛选已按太阳方向扩大，交通日影刷新由实际速度驱动。待核对屏外高楼和树冠、转动镜头、摆放、车辆停止和离场的投影，以及首次清晨模型准备、夜间局部照明和远景海面帧耗。未运行验证。
- [ ] 用户截图中下午 16 时城镇树冠接近黑色，同屏庄园树仍明亮。城镇和林带的合批树木改用与装饰树主体共用的积木材质构造，接收场景环境光。待在相同镜头、时刻和天气下对照两边的粉色花冠、绿叶与背光面，复核正午亮部、夜景、缩放过渡与林带重绘耗时。见[城镇树冠受光](harbor-delivery.md#城镇树冠受光)。
- [ ] 用户反馈开启 60 秒一天后首个清晨必定短暂卡住。已移除日出时整张背景缓存的销毁、重建、帧缓冲状态查询及首次成批切换接影材质程序，首次绘制后提前提交灯光开关两条输出路径的程序。在有停车场且闭店的条件下，分帧准备首班访客的固定索引。正常时钟与加速时钟共用渲染路径，真实日出与 06:00 派车可能分开。待对照夜间冷启动、白天切入加速、连续两天、无停车场与有停车场、普通模式跨日出的帧耗和夜间显存。见[首次清晨停顿](harbor-delivery.md#首次清晨停顿)。
- [ ] 用户要求依据真实阴雨天气判断阴影。旧路径满雨仍有方向投影，晴雨共用锐度。现以雨势近似云量，`scene.ts` 在满雨时保留同一时刻晴天直射强度的 24%，增加日间散射补光。`backdrop-shaders.ts` 和实时模型均随雨势放宽边缘，海面日影同步减弱，局部灯光保留。待核对同一街区晴转雨、雨转晴的建筑、行人、车辆、船只及夜灯，特别是脚边与墙根、远景闪动和遮挡交界。历史条目中雨天隐藏建筑日影的判据不再用于本次大地图验收。
- [ ] 用户要求清晨、黄昏和雨天有对应滤镜。`day-cycle.ts → scene.ts → atmosphere.ts` 共用日出、日落与天气过渡，地图合成后一次调色。待核对晴天正午和深夜跳过、清晨冷雾至杏粉、黄昏琥珀至暮紫、雨中蓝灰、雨夜灯色和晨昏遇雨时亮度，确认界面色彩不变。详见[阴雨投影和地图调色](harbor-delivery.md#阴雨投影和地图调色)。
- [ ] 用户反馈冬季部分时段影子过长。`daylight.ts → scene.ts` 在低角度抬高渲染太阳，保留方位和时区时钟。平地投影位移上限约为高度的 1.98 倍。冬季清晨、正午、日落及坡面未验证。
- [ ] 用户第二张截图中，畜牧建筑侧面的投影看不清，人物仍有投影。旧路径中固定物体的直射和阴影强度均随日照衰减。现由 `sun-shadow.ts` 统一管理光向与投影，白天仅直射亮度随时段衰减。待对照同一视角的谷仓、棕榈、行人和羊，确认同时淡出。
- [ ] 用户第一张截图圈出研究楼旁人行道阴影深浅接缝，另反馈车辆与行人跨地块时影子时有时无。旧合成会跳过已有固定遮挡的像素，即使固定影已经很浅。现由 `sun-response.ts → backdrop.ts → backdrop-shaders.ts` 在同一接收面按合并遮挡取色一次。待核对车人进出建筑影、斑马线、路缘和草地的边界，重叠处不出现额外暗斑或亮缝。海鸥投影与船只跨越海面 z=54 的表现未验证。
- [ ] 用户要求从效率和结构解决问题。已移除原动态影单独压暗与额外比较静态深度的分支。双颜色附件共用一次场景绘制和一份深度，日夜复用同一目标。待核对三档显存峰值、移动帧耗、昼夜切换、缓存重建、材质克隆、设备兼容性与单场景直绘路径。见[统一日照投影](harbor-delivery.md#统一日照投影)。
- [ ] 正午过曝再次重开。用户反馈限制水平面入射光后仍然过亮。冬季低角度直射可低于原水平上限，迎光墙面仍会叠加天空补光。`scene.ts` 改用已提交日照强度和雨量计算补偿，晴天最强时直射降低 25%、半球光降低 20%。`sun-response.ts` 提前压缩强光下的亮部。待核对冬夏正午同镜头的浅色墙面、屋顶、路面、凸点，以及雨天与晨昏过渡。
- [ ] 用户先反馈烈日反光不明显，随后反馈人工高光「太抽象」，允许撤下。已移除局部暖白亮斑与动态玻璃斜带，恢复原有店窗细节，沿用材质自身的镜面反射、环境贴图与正午亮部压缩。待核对研究楼圆顶、车身和玻璃在默认角度和转动时的自然反光，确认浅色面保留细节。
- [ ] 用户反馈材质发灰、变平、高光减少。已取消轮廓光和环境反射随日照归零、环境贴图整体转动及夜间额外半球补光，恢复原昼夜曲线。地面与海底凸点保留定向亮边，太阳过顶时平滑过渡。地图和产线卡片的白天、夜晚及交接画面未验证。
- [ ] 用户询问光影改动是否拖慢游戏。修订版按投影位移刷新日照缓存，夜间跳过已有太阳贴图的重绘。固定灯在深度仅来自静态背景且没有活动灯或动态日影时可复用遮挡。活动物体写深度时仍需全尺寸颜色、深度和逐灯采样。相同时间、天气、镜头、画质档的帧耗时、显存、自动降档和两条路径切换时的透明效果未验证。
- [ ] 用户反馈游戏时间没有改变光源位置、高光面和阴影朝向。原有 `estateDayAt` 返回太阳方向，`Backdrop.aim` 却使用固定向量。待核对清晨、正午、傍晚同一建筑、地面凸点、海面与三维产线的高光和投影，以及转动镜头、切换天气和时间跳转时的同步。
- [ ] 用户要求夜间阴影更多由各个光源产生。原有街灯在地面叠加固定光斑，夜间仍有平行光投影。待核对夜晚主光退场、相邻灯交叠、行人与车辆通过、装饰移动和清晨熄灯。
- 源码接入点见[日照方向与夜间局部投影](harbor-delivery.md#2026-12-20-日照方向与夜间局部投影)。`scene.ts` 传入太阳方向和强度，`backdrop.ts` 同步两层投影，`line-card-stage.ts` 同步产线卡片。路灯、码头灯、牌匾、双头灯和帐篷灯按灯芯位置在 `local-light-pass.ts` 分别采样遮挡。屏幕外物体和完全遮住的物体不参与这层投影。未运行测试或实机预览。

- 初版曾完成正式构建。画质修订后按用户要求未运行游戏、测试或构建，旧构建不覆盖修订。新增 `tests/harbor-lighting.test.mjs` 记录水平照度与局部灯缓存用例。设备无法创建局部光照目标时保留灯芯和原场景，缺少这层局部光影。

## 2026-12-20 城镇建筑屋顶暗斑（重开 H46A）

- [ ] 用户截图标出任务中心烟囱左下方、屋脊右坡的一块锯齿状暗影，随后反馈多栋建筑有类似现象。按日光方向和翻盖位置推断，合盖时活动盖板的投影落在该处。`scene.ts` 按 `addresses.ts` 为 12 座城镇建筑接入 `roofSignal`。`roof-signal.ts` 让完全闭合的盖板只接收阴影，开启和运动时恢复原投影。两种状态共用同一铰链和几何，按开合进度互斥显示。
- 待核对各类屋顶初次进入、提醒收回、中途反向和镜头移回时的暗斑、盖板接缝与烟囱投影。未运行测试、编译或预览。

## 2026-12-20 镇北两侧道路凹口与白栅栏

- [ ] 用户两张截图标出蓝顶建筑左后方和条纹篷摊位右后方伸入草带的断头路。`production-roads.ts` 取消两侧 `z=-52` 的六格支路，路缘、斑马线与凸点遮罩随铺装范围更新。`coast.ts` 在 `x=±49.5` 沿原首尾柱各接通九跨白栏，原路面恢复为草地。
- 待验收两处草带无残留路砖，白栏连续，主路靠草带一侧路缘完整，丁字路口只在有路的三侧保留斑马线。镜头移出再返回后复核。未运行测试、编译或预览。

## 2026-12-20 角色台词与触发场景（重开，源码已修订）

- [x] 12 种语言同步修订心愿、收礼和回礼。用户报告茜梨把乌鸡肉放进抽屉。大地图 `startMapChat` 将一至三项心愿合在同一个 `{item}` 内，每项单独送礼。通用台词不指定存放位置、包装、用途或送齐件数。回礼讲解分开说明次日领取与送礼当天同一人好感增加至少 300 点后可能获得时空胶囊。
- [x] 按触发条件修订 12 岗 24 人的问候、地图闲聊、雨天与工作对白。同步新手引导、玩法引导、管理员帮助和订单、仓库、工位、研究页面讲解。保留各岗位声线。
- [x] 本次用户明确允许修正机器人的场景和操作错误。各语言保留机械口吻，修正衡尺把礼物放进工具包、夜班提示使用旧购置按钮、研发点只够一次时要求多次研究等问题。该授权限本次修正。

补齐的衔接包括横幅与亮圈共用换种地块和品项目标、根据订单状态提示直接交付或备货、缺研发点时先说明如何获取、去掉重复指路。多语言分句按语言包换行方式处理句间空格。保留原有天气和班次判断、心愿抽取、赠礼与回礼规则、生产和任务结算。

- [x] 最终编译 `npm run build` 完成，产物包含 12 种语言包。构建输出 Node 本地存储与 Vite 分块大小警告。
- [ ] 用户限定源码审读与最终编译。以下场景的运行表现未验证，未做自动化检查、测试或预览。部分完整按钮名、回礼说明及多品名组合超过推荐长度，保留原有气泡自动缩字，窄屏排版未验证。

| 入口 | 复核条件与衔接 |
| --- | --- |
| 地图心愿 → 送礼 → 致谢 | [心愿与角色对话](ui/pages/estate.md)与 `src/game/managers.ts` 的 `drawWants`。分别代入单项乌鸡肉、多项原料和包装商品。心愿可重复送，选物弹窗可能改送其他物品。收到心愿礼时对方可能刚刚说出过心愿。 |
| 日常问候、单人和全员送礼、回礼 | `src/view/manager-page.ts` 按事件取池。横幅问候未按天气、早晚筛选，角色管理可在夜班给人类送礼。回礼只在送礼次日可领，实物在领取时抽取。核对未开摊、尚无产线及没有订单时的说法。 |
| 地图工作与闲聊 | `src/harbor/interface.ts` 在点按时取动作和雨量。`src/view/estate-manager-chat.ts` 先取对应工作池，缺池再依次考虑雨天和日常。投喂和钓鱼可在雨中进行。雨天分支不能据此推定雷电、玩家穿戴或行情变化。 |
| 任务提示与亮圈 | `src/view/manager-help.ts`、`manager-help-text.ts` 和 `task-guide.ts`。核对麦田和空地并存、已解锁顺序与目录顺序不同、研究点数不足、候单转下一任务、未接单已有足够库存。购置经「选择位置」到「确认放置」，缺料时「查看来源」用于查找来源。 |

## 2026-12-20 未提交译文的玩法含义和语法

- [ ] 用户优先处理译审第一、三类。核对送礼当天单个角色增加至少 300 好感与次日回礼、增田与增产、部分出售、任务返还升级点数、原料分配优先级和离线代管对象。核对韩语代入物品名后的助词、西语性数配合、繁中按钮后的语气词、英语工位名称和法语问候口吻。保留气泡自动缩字，未要求按推荐字数统一缩写。
- 译文沿用 `onboarding.tasks` 任务讲解、`playGuide` 的选择与收尾提示、`production.station.priorityHelp` 工位说明和 `dialogue` 问候原键。按 [回礼触发条件](expansion/10-time-capsule.md) 区分送礼日增量与好感总量，按 [玩法引导](tasks/2026-12-17-guided-play.md) 核对可选出售件数和任务返点。韩语按六类产线动态名称改写句式。已读回人类角色译文，实际游戏内显示未验证。

## 2026-12-20 矿洞加深与门沿矿灯

用户在矿洞产线截图基础上明确前移两格是为了增加深度。重开 H44、H47 的洞口及洞顶布局，见[矿洞三维设定](development.md#矿洞)。

- [ ] M20A 加深两格。后墙保留在 z = −3，门框从 z = 0 前移至 2，接长两侧岩壁与洞顶。矿种牌和前沿岩台随洞口前移，保留原轨道、矿车入洞终点和装卸位。起吊机位置按 M20E 更新。
- [ ] M20B 拆除右前方独立灯杆，矿灯固定在门梁正中。去掉门梁与矿种牌上的黄黑装饰条，保留牌灯和进度灯。
- 三项均使用新上下文。M20A 由 `mine_body` 负责 `line-mine.ts`，M20B 由 `mine_light` 负责 `mine-layout.ts`、`line-light.ts` 与 `line-sign.ts`。M20C 由 `mine_specs` 在 `tests/harbor-lines.test.js` 更新牌位，补充卷扬轮、灯心与矿车入洞终点用例。
- 三项文件所有权已交回。源码接入路径为 `production.ts` 的地图与卡片模型、`scene.ts` 的放置预览共用 `lines.ts → lineModel → mine / lineLamp`。门梁和灯座共用 `mineGateZ`，洞顶前沿在 z = 1，矿车两端仍在 z = −1.46 和 1.66。门灯沿用工作灯的昼夜、光晕与阴影。
- 自动审批拒绝执行 `npm run build`，未编译、未运行测试或预览。待验收地图、放置预览和产线三维卡片中的洞深、门灯昼夜照明、矿车与货物遮挡及旋转后的相对位置。
- [ ] M20D 用户追加要求补齐矿洞顶部凸点。`mine_body` 接续 `line-mine.ts` 并已交回。主盖改用 5×4 的 `plate`，补齐中央 9 颗。前沿用 `gridStud` 在起吊机两脚之间和右侧各补 1 颗。左侧岩台和设备底座保持原位。已复核源码，未编译或运行测试，地图和产线卡片中的间距与遮挡未实机验证。
- [ ] M20E 用户要求起吊机后移两格。`mine_body` 接续 `line-mine.ts`，支脚从 z = 1 移到 −1，卷扬轮从 z = 1.7 移到 −0.3。主盖逐格绘制凸点，原支脚位置补回两颗，新支脚位置留平。矿种牌、门灯、洞深及矿车行程保持不变。M20F 由 `mine_specs` 接续 `tests/harbor-lines.test.js` 的空线、生产和预览位置用例。两项均已交回并复核源码，未编译、测试或实机预览。

## 2026-12-20 产线详情三维闪烁与横幅对白

- [ ] D20D 用户反馈：从产线管理页打开详情时三维模型闪一下；返回管理页时，抽屉还没关完三维模型就消失了。根因：`src/harbor/line-cards.ts` 让同一产线的全部视图共用一行离屏渲染，渲染尺寸取视图最大边并按 32 设备像素分档。尺寸档变化时，`detach` 先清空所有视图，要等新尺寸读回后才恢复显示。打开详情后，被遮住的管理页卡片释放，尺寸由普通卡（36% 宽）降到详情（23% 宽）；从紧凑卡（52px）打开则尺寸上升。返回时管理页卡片在同一次重建中重新挂载，尺寸上升，清空了滑出抽屉中的详情模型。关闭按钮回到地图，管理页卡片不重新挂载，所以没有这个问题。`canvas-ui.ts` 中离场抽屉保留预览的逻辑对返回和关闭两条路径同样生效。修复：尺寸档变化时保留旧尺寸最后一帧的行（`held`／`reserved`），在新尺寸首帧读回就绪的同一步切换并释放旧行。模型、批次或地块变化时仍按原规则清空。待验收：普通卡、紧凑卡打开详情不闪；返回时模型保留到抽屉滑出结束；返回后管理页卡片正常显示。
- [ ] D20E 用户要求产线详情横幅只说与本条产线相关的提示或日常对话。修改 D20B「管理页与详情共用对白」：`canvas-ui.ts` 的 `managerBannerOwner` 由详情持有对话；弹窗绘制路径对管理页入口和地图入口统一调用 `renderManager(…, lineDetailIndex)`，详情说话期间暂停管理页队列的计时。`production-pages.ts` 的详情对话框传 `lineDetailIndex`。`manager-page.ts` 中 `renderManager` 带序号时只取本线空线、待选配方、缺料提示，没有提示时说日常问候；有回礼可领时保留回礼提示。任务教程、整页批量升级提示和其他产线的提示不进详情。规格见[设施详情](ui/pages/fields.md#设施详情)。待验收：管理页与地图入口、白天与夜班、送礼感谢台词立即演出、资料弹窗表情，以及返回后管理页对白续播。
- [ ] D20D 重开：用户反馈返回时三维模型仍在抽屉关完前消失。根因：按钮点击由 `src/gl-ui/events/EventSystem.ts` 在 window pointerup 捕获阶段触发，此时 `pressedPointer` 尚未清除。`closeDialog` → `redraw` 进入按住中的延迟分支，只执行 `syncLinePreviews`。旧详情观察器判定 `state !== modal`，释放了预览，后续重建时离场抽屉内已没有模型。关闭按钮回到地图时，`redraw` 因 `bareEstatePage() && navigation.returning` 提前返回，不走这一分支。修复：`observeLinePreviews` 在观察器所属页面或弹窗已不是当前目标时不挂载也不释放，交由下一次重建按离场抽屉规则处理；其他不显示原因仍释放。待验收：返回时模型保留到抽屉滑出结束。
- [ ] D20F 用户要求：从管理页普通卡、紧凑卡打开的已安排产线详情，底部按钮与地图入口统一为清空、更换、升级。`production-pages.ts` 的 `detailActions` 删去 `compactMode`／`actions` 参数，所有入口按钮相同，空线仍为选品加升级，地图入口的移动产线不变。同步 [设施详情](ui/pages/fields.md#设施详情) 与 workshop.md 工位详情。`tests/view-pages-regressions.test.js` 中「offer the card's assignment action only when empty」标题与新行为不符，未修改。待验收：普通卡详情新增按钮行后的布局。
- [ ] D20G 用户要求：详情横幅的本线提示不用「第N个…」指代，改为当前产线的说法。覆盖六类产线、全部本线提示类型、白天角色与夜班机器人、12 种语言。新增 `help.lineDetail.*`（12 种语言×19 条整句，按各语言语法写当前指代），`manager-help-text.ts` 的 `contextHelpCopy` 在 `details.lineDetail` 时读取；`manager-page.ts` 带 `lineIndex` 时不传序号。管理页仍用 `help.format.slot`。待验收：各语言气泡长度与语法。另发现管理页既有问题待确认是否处理：ko-KR 在 `{slot}` 后直接接助词（无收音名词应接「가」）；hi-IN `format.slot` 的「का」与阴性设施名不一致。
- 两项由独立上下文分别实现，`canvas-ui.ts` 在 D20D 结束所有权后转交给 D20E。项目经理已按 diff 核对，`npm run build` 通过（该命令不含类型检查）；未运行测试，未实机预览。

## 2026-12-20 单条产线详情

- [ ] 用户要求单条产线详情顶部显示与管理页相同的角色横幅。覆盖六类产线、空闲与已安排状态、地图和管理页入口。待验收白天与夜班角色、对白、资料、送礼、回礼、切换外观及二级弹窗返回。
- [ ] 用户要求空产线详情增加和管理页文案一致的产物选择按钮。待验收普通和紧凑卡进详情后选品、取消、成功后更新同一条产线，以及料坊和工房的来源筛选。地图和最小视图的空线保留一步选品。
- 三项分别使用新上下文。D20A 由 `line_detail` 在 `production-pages.ts` 的 `facilityDetails` 和 `stationDetails` 传入 `lineDetailKind`，`detailActions` 复用 `assignmentLabel`、`chooseFacility` 和 `chooseRecipe`。见[设施详情](ui/pages/fields.md#设施详情)和[工位详情](ui/pages/workshop.md#工位详情)。
- D20B 由 `detail_banner` 在 `canvas-ui.ts` 的弹窗绘制路径接入 `renderManager` 和 `managerBanner`。管理页与详情共用对白，地图入口由本次详情持有对白。打开子弹窗后按详情气泡原有可见性继续推进，地图详情跨班次时更新角色。
- D20C 由 `detail_cases` 在 `tests/view-pages-regressions.test.js` 补六类详情入口标记、空线按钮与选择器用例，更新 `task-guide.ts` 和 `tests/play-guide-chains.test.js` 的注释。空线引导仍直达选择。已审阅源码，未运行测试、编译或预览。

## 2026-12-20 马路去凸点与正方形路砖

- [ ] 用户要求去掉马路上的凸点。重开原路面凸点项，范围扩大到镇中心、生产区、连接道和林间道路全宽。验收时检查直路、路口、标线间隙和路缘，转动镜头后路面无凸点及其投影，路外草地与隧道上方草坡保留凸点。
- [ ] 用户反馈马路积木形状不一，要求改成正方形。原生产区用 3×2、2×3 和单格砖补齐边界。验收时检查四格与五格宽车道、错位路口及分块重新加载后的铺装，方砖等大，无重叠或缺口，路缘和斑马线位置不变。
- [全路面方砖](harbor-delivery.md#2026-12-20-全路面方砖)已接入。`scene.ts → town() → townCenter / coast` 共用 `roadTile` 绘制 1×1 格路砖，`roadStudMask` 与 `paving` 处理全路面及砖缝。已更新道路用例，未运行测试或实机预览。

## 2026-12-20 停车场照明

- [x] [停车场招牌与车位照明](tasks/2026-12-19-parking.md#招牌与车位分灯)。根据用户反馈，左右灯臂前伸量从 2.725 格缩至 1.2 格。P 牌沿用建筑双小灯，每个车位各有独立灯杆和光源。已复核四向位置、日夜远近景、停放车辆和摆放预览。[审阅记录](art-reviews/2026-12-20-parking-lights.md)。

## 2026-12-20 庄园信息卡预览

- [x] 已交付[静态预览图](art-reviews/2026-12-20-manor-card.md)。图中大地图左上角用小卡片替代金币和时空胶囊栏，保留右上菜单。卡片展示玩家庄园的 3D 头像、庄园名字、庄园等级、经验进度条和金池持有数。图中名称与数值仅作示例，「金池」的含义待确认。未接入游戏，运行效果未验证。

## 2026-12-20 装饰页提示与实施复盘

- [ ] 用户要求去掉「部分订单奖励装饰贝」。12 个语言包的 `harbor.decorHint` 已恢复原摆放说明，`drawPlotChoices` 仍在卡片下方显示该说明。实际画面未验证。
- [ ] 核对缺贝提示的两条路径。点卡片时 `drawPlotChoices` 使用红色浮字。摆放中若重新核价后余额不足，`src/harbor/interface.ts` 的 `confirm` 仍使用顶部提示。此次未修改该分支。

## 2026-12-20 Cloudflare 正式发布

- 上次提交 `b5b8761d` 已完成正式构建并发布到 `idle-farm` 的 `main` 生产分支，部署 `be39f45a`。本次由主代理沿用同一流程，本地提交装饰贝、作物装饰、停车场和引导等改动，重新构建并发布，以 Pages 生产部署记录中的提交号核对版本。游戏内验收另列。

## 2026-12-20 产线摆放标题

- [ ] 新购产线与装饰共用 `drawBuildPrice`。在名称旁显示金币图标和绿色金额，标题各项用间距分开，去掉圆点。待放置和移动不显示价格，保留移动和覆盖装饰提示。实际画面未验证。

## 2026-12-20 建造界面移除全部「免费」标记

- [ ] 重开。用户要求移除全部「免费」标记，摆放时也隐藏库存。装饰库存数量只在建造列表显示。摆放时使用库存或复用已有装饰只居中显示名称，新购显示名称和实价。待放置产线卡片显示图标和名称编号，待放置标题省略费用与对应分隔符。保留移动与覆盖提示。核对 `decorationPrice`、`drawPlotChoices`、`drawPlacementPanel` 与 12 个语言包，实际画面未验证。

## 2026-12-20 仓库物品详情排版、行情卡打开详情、已过进度条保持亮圈

用户原话：「仓库->物品详情 界面排版优化一下，你可以参考 产线详情的样子优化。」「给市场行情的卡片 增加点击后去 物品详情的动作。这样新手教学里就不需要再要求返回了，直接点击对应的卡片，在详情页卖出。」「你可以保留拉杆是亮的，但是箭头只指向确认按钮，如果用户由把拉杆拉回去了，那么箭头回到拉杆，并且按钮不高亮」。另报：行情弹窗关闭（返回）一环看不出高亮，用户要求本次先不修；新链不再经过该环。
- [ ] 仓库物品详情按产线详情的结构重排：头部左图右文（名称、行情、副文字、订单徽章），数据集中在卡片内，操作按钮固定在底部。
- [ ] 市场行情（今日与明日）卡片可点击，打开该物品的仓库物品详情，返回回到行情弹窗。
- [ ] 行情出售链改为「市场行情」→（「涨价」页签）→ 目标物品行情卡 → 详情「出售」→ 进度条 →「确认出售」，不再经过关闭行情与「全部」筛选。
- [ ] 亮圈移到进度条之后的环时，已过的进度条保留无箭头的亮圈；箭头与小气泡只在当前环。数量回到 0 时确认按钮失去亮圈，箭头回到进度条。
- 接入点：`management-pages.ts` 的 `warehouseDetail`（feature 头部、lineDetail 统计格、subtle 小卡、两行 footer 按钮）、`marketGrid`（onSelect 打开详情，今日卡挂 `market.item.<id>`）、`showMarket`（`market.tab.rising`）；`task-guide.ts` 的 `marketSaleChain`；`onboarding-overlay.ts` 的 `mountOnboardingOverlay`（`secondary` 无箭头亮圈）与 `placeGuideTip`（避让）；`canvas-ui.ts` 的 `taskGuideSpotlight` 与 `drawOnboarding` 传参。12 种语言新增 `tabRising`、`marketItem` 台词，详情标签注释按新排版重算上限。`tests/play-guide-chains.test.js` 行情链断言已更新。文档：`warehouse.md`、`tasks.md`、`guided-play.md`（§5.10、§6.3、§9.4、§12、§15.4）、`guided-play-i18n.md`。PM 已读 diff，正式构建 `npm run build` 完成。
- 未验证：未运行测试或预览。多孔压暗挖空的实际渲染、小气泡避让、行情卡点按与亮圈定位、底栏缩字、外语按钮超推荐字数（en-US、de-DE、fr-FR、pt-BR、vi-VN 等，按钮整行缩字）待运行验收。物品详情不显示「用途」（旧文档写有、代码从未实装），本次文档按实装删去。

## 2026-12-20 亮圈指引进度条一环松手前不跳环

用户原话：「新手课程涉及到拉杆的部分，教程让用户拉杆，但是稍微动一下就锁定进入下一段话了。这样的操作很迷茫，你优化下流程」。
根因：仓库出售弹窗的进度条拖动中每一步都改数量，数量离开 0 时「确认出售」即挂上引导标记，`findTaskGuideTarget` 按「离最终按钮最近」立刻把亮圈与小气泡移到下一环，手指尚未松开；移走后进度条处于压暗区，玩家无法再调。行脚商卖出拉杆拖动中只改预览、松手才提交，跳环同样在松手后发生，但同样无法再调。
- [ ] 进度条一环：按住拖动期间亮圈与小气泡保持在进度条上；松手后数量大于 0 才移到下一环。
- [ ] 亮圈移到进度条之后的环时，链中已过的进度条在原位置仍接受拖动与点按，可改数量；按下期间亮圈回到进度条，松手后按上条重新取环，不算回退、不结束指引。
- 涉及链：§5.8 卖给行脚商、§5.9 仓库出售、§5.10 行情出售（含 `firstSale`、`marketSale`、`merchantTrade` 任务与对应课）。
- 接入点：`src/view/canvas-ui.ts` 的 `findTaskGuideTarget`（`guide.sliding` 在 `sliderDrag` 期间保持进度条一环）、`taskGuideSpotlight`（`taskGuideSpot.passed`：亮环之后、`progress` 以内的已过进度条及其不滚动的命中矩形 `taskGuideTargetRect`）、`guideSliderPress`（亮圈内或已过进度条上的按下转交 `press`）。同步 [任务页](ui/pages/tasks.md#深层按钮亮圈指引) 第 4 条与结束条件、[玩法引导式样](tasks/2026-12-17-guided-play.md#63-页面段与小气泡) §6.3、§6.4 与 §12。PM 已读 diff，正式构建 `npm run build` 完成。
- 未验证：未运行测试或游戏预览；拖动中重建后亮圈保持、松手后跳到确认按钮、回调已过进度条三项待运行验收。

## 2026-12-20 桂花树分类纠正

- 正式构建 `npm run build` 完成。未运行测试或预览，桂花树的建造卡、预览与地图展示待运行验收。
- [ ] 重开作物装饰中的桂花分类。C08 曾按收获物归到花坛。已在 `crop-decorations.ts` 改为 `tree`，随桂花配方解锁，仅在「树木」列出，单价 200 装饰贝。建造卡、预览与地图沿用 `decorationModel` → `orchard.ts` 的 `singleTree` 成熟姿态 4，展示单株带花树冠。12 种语言已同步。按未发布版本处理，未新增旧档迁移。
- [x] [开发规范](development.md#作物装饰)、[项目规则](../AGENTS.md)与[新作物流程](../.agents/skills/farm-content/references/new-crop.md)已明确按成熟植株形态与原模型分类。回归用例独立指定桂花树与金盏花的页签和价格，按生产田成熟模型对照单株与整坛部件。

## 2026-12-20 新增树类与花类配方的装饰交付规则

- [x] 已将新增树类、花类作物配方须同批交付成熟单树或花坛、对应配方解锁后立即开放购买的要求写入 [AGENTS.md](../AGENTS.md)、[开发规范](development.md#作物装饰)与[游戏式样](game-design.md#51-通用规则)。本次仅更新规则，现有装饰范围与运行逻辑不变。

## 2026-12-20 气球木匣奖励装饰贝

- `claimEstateSurprise` 与 12 种语言的 `estate.surprise.shells` 已接入现有领取和飘字流程。正式编译 `npm run build` 完成。`tests/estate-surprise.test.js` 已补充，未运行测试或游戏预览。

- [ ] 在[庄园拾遗](tasks/2026-12-11-estate-surprises.md#33-四类奖励详细规则)中增加装饰贝。核对有运行产线时四选一、无运行产线时三选一，抽中后等概率发 50、100 或 150 贝。领取成功时飘字与实际到账一致，建造中同步余额与卡片价格状态。保留每天 6 次、冷却、任务、跨日和售庄规则。

## 2026-12-19 作物解锁花坛与果树装饰

- 正式构建 `npm run build` 完成，生成 `dist/`。已补充研究抽取与建造卡、逐款价格、替换与收回、存档与售庄、成熟模型部件对照用例。未运行测试或预览，以下项目待运行验收。
- [ ] [花坛与果树](tasks/2026-12-19-decoration-shells.md#作物装饰)。花类作物解锁时开放对应花坛，果树类作物解锁时开放对应成熟单树。核对研究前后、已解锁旧档、开发解锁与售庄后的建造菜单，确认卡片、预览和地图复用对应成熟模型。
- [ ] 按现有同类价格逐款核对花坛 150 装饰贝、果树 200 装饰贝，解锁不赠送。核对未解锁时拒绝购买和导入，确认扣费、收回再摆与存读档按款独立。
- 源码接入路径为 `drawQuality` 写入 `world.unlocked`，`drawPlotChoices` 和 `begin` 按 `cropDecorations` 筛选，确认摆放与存档通过 `decorationChoice` 复核，未摆放的持有量另由 `decorationOwnershipRecord` 复核。三处展示均调用 `decorationModel`，复用 `cropBuilder` 的成熟姿态 4，树木取单株，花坛使用完整方阵。
- [ ] 12 种语言的名称已接入建造卡与摆放面板。320px 竖屏三列卡片按 84.67px 宽、14px 字推算推荐全角 6／半角 10。以下 `harbor.cropC` 词条超过推荐字数，沿用单行缩放，实际显示未验证。de-DE 12、53、65、77、86，en-US 65、85、86，es-ES 24、67，fr-FR 12、67、85，hi-IN 65、67、87（含组合符），ja-JP 65，pt-BR 12、24、67、85、86，tr-TR 23、26、44、45、62、67、86，vi-VN 53、65、85。C30 与 C87 沿用各语言包已有物品对应的树名。

## 2026-12-19 选中停车场

- [x] [选中停车场时的人车淡出](tasks/2026-12-19-parking.md#选中停车场时的人车淡出)。已复现原流程当帧释放人车。选中时关联人车与灯光在 0.45 秒内渐隐，保留原预约至淡出结束。已核对上下车、快速取消与确认移动。Chrome 夜间固定镜头确认单车、双车和进场车辆渐隐，停车板升起与原入口花坛恢复时序正常。

## 2026-12-19 装饰贝

- [ ] 重开装饰贝不足提示时机与位置。建造按钮或空地进入装饰列表，点选需购买且余额不足的卡片时立即用红色浮字提示「装饰贝不足」。默认居中，点击位置遮挡文字时移至鼠标或触点上方。保留分类与滚动位置，不进入地图预览。余额恰好够、有库存或复用原件时可继续。见 `drawPlotChoices`、`drawFeedback` 与 `tests/view-pages-regressions.test.js`，运行未验证。

- [ ] 重开订单奖励归属。用户明确要求出单时随机固定一种奖励。首单、定时、轮换、替换和研究解锁走独立随机序列，20% 装饰贝、80% 普通研发点。玩家不能切换。核对离线、接单、读档和交付不重抽，订单卡、详情、立即交付及锁单反馈一致，金币、首通胶囊与任务奖励独立。
- [ ] [85 款装饰定价与库存](tasks/2026-12-19-decoration-shells.md)。核对确认时按件收费，取消、收回再摆、移动与选种不扣贝，替换归库，遮挡保留占用。旧档按摆放迁移，售庄保留。旧版本已消失且无记录的装饰无法补回。
- [ ] 核对建造各页签、选种、放置和确认期间金币旁显示[装饰贝图标](art-reviews/2026-12-19-decoration-shell.md)与余额，退出恢复胶囊。核对卡片库存、价格和余额不足红字。
- [ ] 开发面板与设置标题连点 11 下共用发放事务，每次追加 1,000,000 装饰贝。正式版无发放入口。
- 已接入 `src/game/orders.ts` 的出单与交付、`src/main.ts` 的事务与到账反馈、`src/game/harbor.ts` 的摆放、`src/platform/world-save.ts` 的迁移、订单页和建造画布。正式编译 `npm run build` 已完成。功能测试与运行画面未验证。

## 2026-12-19 Cloudflare 正式发布

- 本次交付由主代理按同一版本连续执行。将当前改动本地提交，执行 `npm run build`，构建成功后用 `npm run publish:cloudflare` 将该次 `dist/` 上传到 `idle-farm` 的生产分支。以本地提交号、构建结果和 Pages 生产部署记录为交付凭据。功能验收状态单独保留。

## 2026-12-19 行脚商回礼提醒

- [ ] 重开 [GR-1](tasks/2026-11-28-gift-return-dots.md)。行脚商回礼曾同时触发经营楼和行脚商拱篷的感叹号。地图、菜单与刷新状态共用的 `src/view/merchant-page.ts` 中的 `merchantEntryIndicator` 已改为只判断远征奖励。`src/view/canvas-ui.ts` 继续汇总全员回礼，在经营楼、菜单「经营」和「角色管理」提示。
- 待验收。仅有行脚商回礼时，经营楼亮起，行脚商拱篷保持关闭。另有远征奖励可领时两处都亮，先领任一项后只保留另一项的提醒。装车引导保持独立。未运行测试、预览或构建。

## 2026-12-19 游客中途改道与停车场路缘

- [ ] [装饰回收后的游客行程](tasks/2026-12-19-parking.md#装饰回收与原路缘)。已复现并修正回收目标后继续看空地的问题。转站、返车、取消相机与闪光及避碰预约本地测试通过。实机画面未验证。
- [x] [停车场前的路缘](tasks/2026-12-19-parking.md#装饰回收与原路缘)。已取消七格路缘缺口，放置、旋转、移走和收回时的道路几何对照、车辆过缘、斑马线及侧门通道本地测试通过。Chrome 夜间进场实景确认入口前路缘完整。
- [x] [进场车灯](tasks/2026-12-19-parking.md#进场车灯)。已复现原光斑随车身沉入停车板的问题。来访车按受光表面分片，四朝向双车位进出场测试通过。Chrome 海港实景对照确认光斑先于车轮照上停车板，停稳熄灯。

## 2026-12-19 新增 20 款积木汽车

- [x] [全部新车渲染图](art-reviews/harbor-cars.md)已导出。20 款日常私家车各有前侧、侧面和后侧单图，附三张编号一致的总览，已核对本地压缩包。

- [ ] 重开[车型扩充](tasks/2026-12-19-fleet.md)。用户明确要求新增的 20 款都是普通人日常开的车。首版混入工程车、特种车、赛车等，车型选择不符合用途。已保留原版 4 款，将新增 20 款全部替换为日用两厢车、轿车、城市 SUV、旅行车与家用 MPV。道路与停车场均已接入，车身截面和 68 项相关测试已核对，实际画面下的风格与辨识度未验证。

## 2026-12-19 工作灯暗环

- [x] 用户明确指水面围绕亮区的大暗带。重开后定位到 [H38 工作灯遮挡](harbor-delivery.md#h38-工作灯遮挡)。同视角关闭光晕仍见暗带，单独排除灯下 12 段饰圈对本灯的投影后暗带消失。已撤回灯泡细边补光，保留饰圈原貌。
- `src/harbor/line-light.ts` 的 `lampHead` 在加入饰圈前登记局部遮挡。用本地无头 Chrome 的 `Harbor.frame` 对照夜间水池、转角、缩放、摆放预览、无多重采样缓存及直接渲染，水面大暗环消失。水池白天近景和中景截图与修正前逐像素一致。另比对六类空产线和停车场，未改其他灯型。对照图仅本地保存于 `assets/plot/reviews/h39-lamp/pond-before-after.png`，左为修正前。未验证其他设备。

## 2026-12-19 游客连续站立上限

- [ ] 重开游客停留。看景单次从最长接近 10 秒缩短到 2.9 秒以内，过街前的长等候分散到安全步道。按同位置合并转身、拍照和等候，174,084 趟抽样行程最长连续站立 3 秒。相关 64 项本地测试通过。实机画面与密集游客场景性能未验证。详见[连续站立上限](tasks/2026-12-19-parking.md#连续站立上限)。

## 2026-12-19 游客从车侧上下车

- [ ] 重开上下车位置。用户反馈游客从车尾出入违和。核对两辆车同时停放时分别从车辆外侧门旁淡入，游览后回到原车同一侧淡出。检查四个朝向、街角花槽和栏杆、步道衔接及人车净距。详见[车侧上下车](tasks/2026-12-19-parking.md#车侧上下车)。
- 已接入左右外侧门位置和转身。61 项本地测试通过，14,112 趟抽样的起终点均位于同一车侧，最小车身净距为 1.375 格。实机遮挡效果未验证。

## 2026-12-19 游客相机夜间闪光

- [ ] 重开相机光源与快门时序。用户要求闪光持续 0.3 秒，缩短举机到拍摄的时间。先前相机只有发光光斑，周围物体不受光。核对点光源、缓存地面与建筑、动态物体、白天、离镜和熄灭。详见[快门与局部光照](tasks/2026-12-19-parking.md#快门与局部光照)。
- 已接入相机点光源，举稳 0.05 秒后拍摄。61 项本地测试通过，含实际点光源节点、快门时序及渲染替身的缓存投影检查。实机亮度和性能待验收。
- [ ] 重开闪光可见性。用户反馈夜间几乎看不到闪光。原光斑直径 1.68 格，背向观察者时着色器将亮度降至零，快门后 0.25 秒熄灭。核对侧后方可见性、亮度和持续时间，保留相机位置与建筑遮挡。
- 已放大光斑、增加短亮芒和侧后方散射光，时长延至 0.65 秒。三种造型各八个朝向的射线抽样均有未被自身遮挡的光斑区域。实际亮度未验证。
- [ ] 夜间游客拍照时相机闪光。核对相机位置、一次快门仅闪一次、白天与装饰移除后不闪、离镜恢复不补闪。详见[游客相机闪光](tasks/2026-12-19-parking.md#游客相机闪光)。
- 已接入相机骨骼、夜色和快门时序。60 项本地测试通过，包含闪光节点显隐和衰减。实机亮度和视角遮挡待验收。

## 2026-12-19 游客下车折返与装饰停留

- [ ] 重开装饰观赏。用户反馈游客一直站着，要求绕建筑走动或拍照。原 5,472 组地块与装饰朝向抽样均只在同一点拍照。核对走动、停看、换角度拍照、临街绕行、站间衔接和整段避让。详见[绕行与闪光可见性](tasks/2026-12-19-parking.md#绕行与闪光可见性)。
- 新版 60 项本地测试通过。同组 5,472 趟行程中，每处有 2～3 个拍照角度，最长连续停留 11 秒。未实机预览。
- [ ] 重开游客路线。下车先钻进地块缝隙再原路退出，回车也有同类绕行。已复现停车场固定巡访点与实际步道连接方向相反的情况。核对两个车位、四个朝向、街边直行、往返过街与无装饰闲逛，保留到达游览点后的正常转身。
- [ ] 重开装饰停留时长。用户要求分钟级随机观赏。每次游览按站独立抽取 60～180 秒，步行与等车另计。核对不同行程与同程多站差异、避让重排时长一致、拍照时序与车辆离场。详见[分钟级观赏](tasks/2026-12-19-parking.md#分钟级观赏)。
- 随机时长版 59 项测试通过。另抽样 1,000 趟两站行程，覆盖 60～180 秒全部整数值，延后出发后每站时长保持一致。未实机预览。
- 已移除停车场固定巡访点绕行，按车位接入步道。调整至分钟级之前，58 项本地测试通过。同组 9,408 趟拍照和 4,704 趟闲逛复测未见非目标处折返。实机转身、看景和举机效果未验证。

## 2026-12-19 停车场旋转按钮

- [ ] 重开停车场转向反馈。单面临路时，禁用按钮未接收点击，点到下方产线会误报占地。已接入按钮和图标灰显、点击与 R 键专用提示、摆放面板点击拦截。待实机核对新建和移动时点击不换地、不转向，切换到多面临路地块可旋转，切回后重新灰显。[操作与验收](tasks/2026-12-19-parking.md#停车场旋转按钮)

## 2026-12-19 全图人车避让与停车场入口

- [ ] 用户要求车辆之间、行人之间、车辆与行人之间均不得碰撞。重开上一轮未联动巡访员的缺口。常驻车流按完整时刻表检查，停车车流、游客与六岗巡访通过同一个 `PassageBook` 预约通行。普通岗位按活动范围与通道分隔。核对交叉、追尾、倒出、停放、上下车、停留、过街、撤销和跨日。
- [ ] 用户要求去掉停车场前方的灰色区块。去除地块外铺板，保留双车位、灯、入口通行与原道路。核对进出地坪的车轮和行人脚底高度，以及移走停车场后路边街具恢复。
- 已授权的 46 项本地测试均通过。1,176 个临路地块朝向、2,352 个车位组合已逐一检查，组合场景未发现碰撞。未编译或实机预览，模型附件净距与画面仍待验收。详见[停车场与游客](tasks/2026-12-19-parking.md#验收记录)。

## 2026-12-19 停车场与游客

- [ ] 单格双车位停车场带灯具和夜间光源。核对卡片、摆放预览、停车标线、车轮与止轮器、夜间地面和车辆受光。
- [ ] 停车场只允许放在临路地块，入口必须朝向道路，没有合格位置时提示。核对建造、换格、旋转、移动、收回、遮挡与读档，以及路边栅栏和花槽的移除与恢复。
- [ ] 当地 06:00 至 23:00 安排外来车辆。核对隧道出发、进出车位、上下车渐变、开车返回、双车位周转和跨时段收尾。
- [ ] 模块化游客换发型和服饰。核对附近无装饰时闲逛，有装饰时拍照，多处随机选择并在其间移动，往返只经实际斑马线过街。
- 任务边界、接入与待验收项见[停车场与游客](tasks/2026-12-19-parking.md)。后续已授权并执行相关自动化测试，未编译或预览。

## 2026-12-19 大地图路口斑马线

- [ ] 用户要求审查角色路线，过马路必须走斑马线。原视察寻路连接道路中心，门前也直接走入车道。现由 `inspection-town.ts`、`inspection-paths.ts` 和 `inspection-trip.ts` 将六岗出门、连访和回程接到地图的 `crosswalks()`，按整段通行时长等车。待验收全区可达性、等车、绕行、回程和离屏恢复。
- [ ] 用户要求去掉斑马线下的凸点，马路边缘不得与凸点重叠。原遮罩保留车道内部凸点，后续按[马路去凸点与正方形路砖](#2026-12-20-马路去凸点与正方形路砖)跟踪全路面要求。
- 路线审查与衔接见[过街记录](tasks/2026-12-16-line-inspections.md#视察过街与路面凸点)。后续已在[人车避让验收](tasks/2026-12-19-parking.md#验收记录)中运行斑马线与视察往返测试，未编译或实机预览。
- [ ] 用户要求给马路交叉口增加斑马线。源码已接入，待验收。未运行测试、编译或预览。需核对镇中心与生产区的十字、丁字路口各通路有白色标线，直路和转角无标线，镜头移出再移回后无重叠或缺失。
- [大地图](ui/pages/estate.md)的 `townCenter` 随路面绘制标线，临海一排只画三面。`roadPlan` 合并生产区相邻区块共享的路口，按实铺宽度布置标线，随所属道路分块加载和重建。保留原路缘、岸线和车流。
- 补齐接缝处理。两翼窄区两侧分别按实际街道中心定位，通往镇中心的错位接头取靠路口的直段，滨海横街为护栏留出间距。H-ZEBRA 由新建上下文 `road_markings` 交回 `src/harbor/production-roads.ts` 与 `src/harbor/town.ts`，H-ZEBRA-CASES 由新建上下文 `marking_cases` 交回 `tests/harbor-crosswalks.test.js`。

## 2026-12-19 大地图「产线」按钮图标

- [x] 用户要求简化产线图标。积木、工业流水线和多品类管理板三稿退回。[第四稿](art-reviews/2026-12-19-harbor-lines.md)只画一株双叶嫩芽和一块田，沿用「建造」的立体画风。已替换 `harbor-lines.webp`，保留原农业页入口。34 像素金底静态审阅通过，游戏内显示与点击未验证，用户认可待确认。

## 2026-12-18 生产区路灯

- [x] 用户要求生产区的路灯全部移到边缘，灯朝向马路。用户指出原位置有第 3 格与第 2 格的差别。[生产区路灯](tasks/2026-12-18-production-streetlights.md)按各区块边界同时定位灯座的行和列，普通、窄区块共 116 盏。灯头与夜间光斑朝向车道。已补全区块铺装对照用例，未执行测试或预览。

## 2026-12-18 可选品种的农田、鱼塘、牧场装饰

- [x] 用户要求装饰田的风车转起来。`farmDecoration` 将四片折纸叶装入独立的 `field-pinwheel` 组。地图和摆放预览中的空田及已选作物按同一时间顺时针每 4 秒一圈，轴心、支杆和作物固定。建造和选种卡片保留静态。已补用例，未运行测试或预览。

- [x] 用户指出建筑缺灯、牧场动物偏左下，并追问装饰鱼塘。三座装饰已接入庭院灯和局部照明。牧场按草地分组站位，鱼塘游线围绕池心，生产布局不变。已审阅[昼夜同框及两张近景](art-reviews/2026-12-18-farm-light.md)，鱼塘灯臂复修后灯柱与灯泡错开。

- [x] 用户要求渲染建造、选择装饰、摆放、选择品种至最终成果的完整流程。已截取中文竖屏游戏画布，[四张流程图](art-reviews/2026-12-18-farm-flow.md)共 17 屏，展示建造入口、三类空景、切换农田生长期、品种卡片、确认前预览与落地画面。
- [x] 用户指出装饰农田缺一块，重开农田地表与株数。已在 `fieldGarden` 给空田、旱田、果园、水田补齐前排右角。密植 15 株，隔格 9 株，果园保持 4 棵。生产田保留原牌座。建造、选种四期、摆放和已存装饰共用新造型，见[补角渲染图审阅](art-reviews/2026-12-18-farm-decor.md)。
- [x] 用户要求生成几种建筑渲染图。已按选种卡片的镜头、材质和光照离屏导出 19 张透明图及两张[三类装饰对照与农田四期图](art-reviews/2026-12-18-farm-decor.md)。静态合成图审阅通过，未改运行代码与存档。
- [x] 建造 → 装饰 → 田园，三种新装饰初放均为空景。点地图已放的装饰 → 带出原配置 → [手绘按钮](art-reviews/2026-12-18-harbor-variety.md)打开选种抽屉。入口为 `drawPlacementPanel`、`openVarietyMenu`。
- [x] `drawVarietyChoices` 按类别列已解锁品种，`decorationCards` 按静态完整景观取景。农田切播种、幼苗、成长、成熟四期重绘，选中后固定该期。`farmDecoration` 按产线数量展示鱼和牲畜，标准大小的鱼游动、牲畜做日常动作。三个独立景观无牌、无进度灯珠。
- [x] 补齐衔接。空田首开选种默认成熟，保留空景卡可清空。切页签或返回不写档，点卡 → 原地预览 → 确认保存或取消还原。`placeDecoration` 与 `decorationRecords` 共用选种校验，重开、移动、转向、遮挡恢复和读档保留选择，原有覆盖确认与经营不变。
- [x] [田园装饰](tasks/2026-12-18-farm-decor.md)已执行 `npm run build`，正式构建和离线资源生成完成。Vite 提示部分压缩后分块超过 500 kB。
- [ ] 已查看中文竖屏 390×844 下的抽屉和摆放画面。回归用例、类型检查未运行，连续动画、转屏、触控和存档往返未实机验证。

## 2026-12-18 批量选择产线改用二维图标

- [x] 六类产线页「批量管理」弹窗的选择格子由 `production-pages.ts` 的 `manageProduction` 只传二维 `icon`（当前产物图标，空设施／空工位显示空设施图），不再传 `linePreview`；`canvas-ui.ts` 的 `selectionGrid` 只绘制二维图标，不挂载三维产线展示。普通卡、详情与升级弹窗的三维展示不变。修改 2026-12-15「产线列表与详情共用地图模型」中批量管理使用 `lineArt` 的设定。
- [x] `docs/ui/pages/fields.md`、`docs/ui/pages/workshop.md` 写明批量管理格子显示二维图标；`tests/view-pages-regressions.test.js` 田地批量升级用例新增断言：格子有 `icon` 且无 `linePreview`（该用例只覆盖空地格）。
- [ ] 用户未授权验证：未运行测试、编译或预览，未实机查看弹窗画面。

## 2026-12-18 线上 JS 返回 index.html

DEPLOY-404 · 用户报告线上 `https://idle-farm.wikimoe.com/assets/index-DvmxVS5x.js` 返回 index.html（Failed to load module script，MIME text/html）。本地 dist 完整含该文件；原因是线上部署缺该文件时 Cloudflare Pages 无 404.html 而按单页应用以 200 回退 index.html，且 `_headers` 对 `/assets/*` 设一年 immutable，冒充的 HTML 可能被长期缓存。缺文件推定为上传时 dist 正被重建（未验证）。用户要求「加 404」：`add_404` 新建 `public/404.html`（无文字，noindex，跳回 `/`），`scripts/asset-manifest.mjs` 将其列为固定文件名与平台文件（保持原名、不进预缓存），`docs/cloudflare.md`、`docs/assets.md` 同步。主代理运行 `npm run build` 通过，`dist/404.html` 为原名，`dist/sw.js` 不含该文件。待用户重新发布；线上是否返回 404、404 响应是否仍套用 `/assets/*` 长缓存头待确认。

## 2026-12-17 玩法引导 · 实装

PLAY-GUIDE · 用户要求按[玩法引导式样书](tasks/2026-12-17-guided-play.md)开始实装。台词先只做简体中文，另交一份任务清单与提示词，供翻译 AI 补齐其他语言。

- 完成条件：§3 的 14 课按 §4 触发、§6 演出；任务「前往」按 §7 共用 §5 模板，每个亮圈带讲解者头像与台词；`world.playGuides` 存档且不提升 `schemaVersion`；delegationTech 奖励加 15 高级研发点；删除任务楼当前任务气泡；§13 长期文档同步；[翻译任务](tasks/2026-12-17-guided-play-i18n.md)可直接交给翻译 AI。
- 分工与冻结接口见式样书 §15。七张任务卡各用独立新上下文，另以 `guide_cleanup` 清理任务楼气泡残留（12 套 `estate.guideTask`、`src/harbor/task-guide.ts` 的 `fixedAbove`）。
- 旧档边界（用户确认）：课的完成判定另认对应任务回执；亮圈点按后仍圈同一环、地图段取不到建筑范围、「选择位置」后 3 秒未进入摆放时立即结束，不锁操作；因这三种情况结束的课在本次启动期间不再触发（用户采纳）。页面段不设中途退出，有花费的课由对应任务奖励返还，现行奖励已覆盖，不改数值。
- 实装中按实际界面修订式样：胶囊加速取消「100」环（弹窗默认 100）；卖给行脚商改为「卖出」页签 →「选择数量」→ 进度条 →「确认卖出」；订单链最浅处加订单卡（缩小视图下按钮只在详情里）；六条超过 12 全角的小气泡台词改短。
- 全部源码、zh-CN 词条、长期文档与[翻译任务](tasks/2026-12-17-guided-play-i18n.md)已交付，主代理已按 diff 核对接入路径。
- 用户授权后由主代理运行：`npm run typecheck` 通过（修正 task-guide.ts 一处类型）；`npm run build` 通过；`npm run balance:check` 通过；`npm test` 421 项中 419 项通过，`tests/gl-ui-events.test.js` 与「production details show facility yield technology…」两项失败，在改动前的提交 384cfcbd 上同样失败，与本项无关。新增与修改的 4 个测试文件 56 项全部通过。实际画面与交互未验证。
- 翻译 AI 交付 11 种语言后，主代理以脚本核对键、占位符、「」界面词与编码，4 个只读审校代理按语言审意思、语气、页面名与长度。用户确认后按审校改法修改 10 种语言（zh-TW 仅同步页名），并把源文「研发楼」「经营楼」6 句改为导航页名「研究」「经营」，删除术语表中对应新增条目。修改后脚本复核无结构问题，typecheck、build 与玩法引导用例通过。用户随后要求修正两个旧误译：ko `research.tree.readyToggleTech` 由「업그레이드」改为「업그레이드 가능」（与同组图例一致，超出全角 4 上限，单行缩字号显示），de `harbor.pick` 由「Feld wählen」改为「Ort wählen」，两语言 playGuide 中引用该开关与按钮的「」同步修改，引用升级按钮的「업그레이드」保留。游戏内换行与显示未验证。
- 重开（用户实测）：农业课从地图进田地页后先圈产线卡名称行，空田地的详情弹窗只有「升级」，指引断掉。原因是式样 §5.1「从地图进入时从最浅一环开始」。已改为一律从画面上最深的一环开始（门槛环不变），canvas-ui.ts 删除该模式；typecheck、build 通过，游戏内未复测。
- 重开（用户实测）：链断后该课已在 accepted，每次回大地图 1 秒跳过询问重来，形成死循环。原规则只把三种异常记入「本次启动不再触发」，「链中没有任何一环在画面上」未记。按用户确认的表改为：课的页面段、地图段不是因点按最终一环结束时一律记入，打断类结束（页面切换、离线开屏、更新窗、读档、导入、重建世界）与询问阶段退出除外。同时按用户要求「不再提示」确认按钮改为红色（`tone: danger`）。式样 §6.1、§6.4、§12 与 estate.md 已同步；typecheck、build 通过，游戏内未复测。
- 断链走查（两个只读代理按模板逐环读码）发现 12 处，用户确认全部按建议修：出售庄园课入口改挂经营页导航卡 `farmSale.entry`，newFarm「前往」不出亮圈；「确认放置」保存期间与行脚商预留期间亮圈保持压暗；选品窗「全部」筛选、仓库出售与留存的「全部」筛选、改动排产确认「改吧」加入链；空瓦片挂 `.assign`；料坊、工房课开始时来源设为全部，任务按来源取可见工位；升级优先已安排产线、金币不足不出链；只前进不后退；订单「接受」为可停点，之后结束不计失败；仓库列表缓存键含首行标记。新增 `filterAll`、`confirmPlan` 台词 25 句，12 种语言齐全。复查：脚本结构检查通过，typecheck、build 通过，`npm test` 423 项中 421 通过，失败 2 项同前（改动前已存在）。游戏内未复测。
- 重开（用户实测料坊同样断在「打开详情」）：当时六类空产线详情均无安排按钮。空产线的安排链不含「打开详情」一环，只有已安排产线保留（瓦片视图需点开详情才有更换按钮）。当时新增六类空产线链用例，玩法引导用例 43 项通过，typecheck、build 通过，游戏内未复测。后续[单条产线详情](#2026-12-20-单条产线详情)增加安排按钮，原引导路径保留。
- 用户发现普通研发点 100 未触发研究教学：原 14 课漏了研究抽取。按用户要求补第 3 课「研究」（普通研发点可负担「研究一次」且从未抽取；完成为抽取 ≥ 1 或 breadRecipe 回执），链为「研究」页签（门槛）→「研究一次」；breadRecipe、firstSeed、recipeTrio、codex20 及落到研究页的任务在可抽取时共用该链。12 种语言台词齐全，式样 §3、§5.14、§5.15、§9、§15 与 estate.md、tasks.md、game-design.md 已同步。复查：结构检查通过，typecheck、build 通过，`npm test` 432 项中 430 通过，失败 2 项同前。游戏内未复测。
- 用户反馈：教学购买产线时默认放到有装饰的地块。改为引导中的购买预选离城镇中心 (0,-10) 最近、无产线／虚影／装饰的空地块（`production-lines.ts` 新增 `nearestEmptyPlot`）；没有空地块时畜牧、渔业、矿业课的购买分支不触发，含购买环的任务链不出亮圈。非引导的购买行为不变。typecheck、build 通过，`npm test` 435 项中 433 通过（失败 2 项同前），游戏内未复测。
- 重开（用户实测）：① 走完最后一步没有下文，很唐突，要求肯定玩家、需要等待时交代清楚，任务「前往」也要；② 触发延迟感强，任务也慢。调查：课进场固定等 1 秒；停留期间只在存档提交时复查，完工等变化要等 5 秒自动保存；任务奖励只在保存时结算，完工后最多晚 5 秒到账。用户确认全部按推荐：收尾为讲解者升起说一句、点按退下；收尾句按动作共用、每个角色按个性各写一句；进场等待 0.3 秒；课按画面数据检查、不等存档；完工发现未发奖的已达成任务时立即保存；授权实装后运行 typecheck、build、npm test 并实测判定耗时；有同类虚影时不优先放回虚影处，没有空地块时任务保持只讲话不出亮圈。式样已改 §4.2、§5.1、§5.4、§6.4、§6.5（新）、§7、§9.1、§9.5（新）、§10.3（新）、§11–§15。完成条件：PG28–PG34 的行为接入源码，收尾 15 键 zh-CN 齐全，翻译任务补齐收尾键。
- 用户转述反馈：畜牧课选择蛋鸡时，小气泡台词说「鸡蛋」。原因：选择环 `{item}` 取物品名 `itemName`，产线页与选择网格显示饲养对象名。改为与产线页 `assignedName` 相同的 `itemSubject(id) ?? itemName(id)`，收尾句 `doneAssign`／`doneAssignWait` 的 `{item}` 同一取法；仓库「出售」环仍用物品名。
- 收尾与时机一轮交付：`close_text`（zh-CN 85 条收尾句，翻译任务第 10 节）、`close_chains`（链 `done` 字段）、`close_flow`（canvas-ui.ts 收尾演出、成功判定、0.3 秒、按画面数据检查）、`instant_settle`（main.ts 即时保存、`hasUnsettledTaskRewards`／`hasUnsettledDailyTasks`）、`close_docs`（performance.md、game-design.md、tasks.md、estate.md）。主代理按 diff 复核时发现「研究一次」收尾在结果弹窗打开前就开始（runAction 的 finally 重绘先于弹窗打开），已退回改为先见到弹窗、关闭后再说，1 秒内未见弹窗时兜底开始。式样 §5.4 改为「接受」后链结束时才说 `doneAccept`；§4.2 与 estate.md 补 `estateSurprise` 不算数据变化。工作区另有并行会话的批量管理二维图标改动（fields.md、workshop.md、production-pages.ts、view-pages-regressions.test.js 与 canvas-ui.ts 选择卡一处），本轮未触碰。
- 验证（用户授权）：`npm run typecheck` 通过；`npm run build` 通过；`npm test` 446 项中 444 通过，失败 2 项同前（改动前已存在）；玩法引导与即时到账 3 个用例文件 59 项全部通过。判定耗时（桌面 Node）：新档 `hasUnsettledTaskRewards` 约 0.13 毫秒／次，全解锁满级档约 0.24 毫秒／次，每日任务判定约 0；手机未实测。语言包结构检查：zh-CN 无问题，其他 11 种语言各缺 85 条收尾句，按回退显示 zh-CN，待翻译 AI 按翻译任务第 10 节补齐。游戏内画面与交互未验证。
- 重开（用户实测）：① 农业课播种后没有收尾，用户指出这只是其中一课，要求全部核对。根因：成功判定在操作返回、弹窗关闭之前执行，品种格仍在原位被判为「仍圈同一环」；升级弹窗按设计不关闭，升级收尾永远不出；「改吧」先关窗后启动操作、卖给行脚商成功也返回未成功、「确认放置」不经通用操作通道。用户确认按推荐：判定改为「点按后启动的第一个操作结束时修订号是否变化」，1.5 秒内无操作启动时按修订号兜底，不再用「仍圈同一环」判成败；弹窗开着时收尾照常立即出现。式样 §6.5 已改，`close_flow` 按 15 种收尾环逐一审计执行路径。② 收尾句多处不合人设、中文别扭，用户确认按重写稿替换，式样 §9.5 已改，`close_text` 替换 70 条（机器人不变）。③ 「收尾句跑到 header」待用户在修复后实测时提供课名与横竖屏，暂不改。
- 交付：`close_flow` 复核指出 PM 给的前提有误——被拒绝的操作同样先保存生产进度（main.ts dispatch 710–731 行），修订号也会变；卖给行脚商成功时返回成功。主代理核实属实，判定改为读点按后第一个操作（`runAction` 序号）自身的成败，1.5 秒内无操作启动判失败，`stalled` 不再参与；式样 §6.5 已同步。15 种收尾环审计：13 个提交类环（含地图「确认放置」、「改吧」关窗后启动、升级弹窗保持打开）都经操作通道，新规则下可判定；2 个打开类点按即成功。遗留：放置点有虚影时的覆盖确认会结束演出（引导预选空地块，正常不出现）；research-page 的 `confirm.tech` 标记在按钮禁用时也挂着（违反 §15.4，不影响收尾，未改）。`close_text` 替换 69 条收尾句（赛穆升级句新旧相同），脚本核对 85 条均 ≤22 全角。验证：typecheck 通过；build 通过；`npm test` 457 项中 454 通过，失败 3 项：原有 2 项同前，另 1 项 `tests/harbor-catalog.test.js`「farm animals have full production counts…」（L01 期望 4 只实际 3 只）来自并行会话正在改的 `line-ranch.ts` 与该测试，非本项。游戏内未复测。
- 用户要求补齐缺失的多语言收尾句（不再交外部翻译 AI）。四个新上下文代理按语言分组：`close_i18n_cjk`（zh-TW、ja-JP、ko-KR）、`close_i18n_euro`（en-US、de-DE、fr-FR）、`close_i18n_south`（es-ES、pt-BR、tr-TR）、`close_i18n_asia`（vi-VN、hi-IN），按[翻译任务](tasks/2026-12-17-guided-play-i18n.md)第 3、5–7、10 节与人物性格逐条翻译，只在各自 `playGuide.ts` 追加 85 条，未登记新术语。主代理复核：12 种语言各 85 条 `done*` 键齐全，结构检查无缺键、占位符与界面词问题，文件无 BOM；按收尾句上限（全角 22／半角 44）计算，ko-KR 11 条、hi-IN 21 条略超（最多 24.5，hi-IN 含元音符号计宽偏大），气泡可容 4 行×17 全角，未压缩。typecheck 通过；`npm test` 457 项中 454 通过，失败 3 项同前（2 项原有，1 项并行会话牧场测试）。各语言实际换行与语气未在游戏内验证；三组代理提出各语言 `playGuide.ts` 文件头未同步 zh-CN 新增的收尾句与 `{time}` 说明注释，未改。

## 2026-12-17 重开 · 虚影提示与操作

R3 · `overwrite_red` 在独立上下文中将 `src/view/center-confirm.ts` 的「确认覆盖」按钮正常底色改为 `#D13938`，保留浅色文字、禁用状态和更新按钮配色。测试、编译与实际画面未验证。

自动选地无位时，删除虚影能腾出地块则提示先删除一些虚影，实体占满时提示不变。长按虚影不选中，松手不触发点按。选中虚影后点其他地块仅取消选择。删除虚影不播放音效。普通摆放和预览沿用原规则。分工与待验场景见[任务卡](tasks/2026-12-17-line-ghosts.md#虚影提示与操作重开)。测试、编译、实际交互与音效未验证。

## 2026-12-17 重开 · 购买与待放置产线预览

用户要求匹配同类虚影后停在现有摆放预览。管理页购买、右下建造购买或选待放置产线时，预选最近同类虚影的位置与朝向。可换地，点击旋转按钮或按 `R` 转向，确认时才提交。取消保留虚影，同类原地转向无需覆盖询问。分工与待验场景见[任务卡](tasks/2026-12-17-line-ghosts.md#购买与待放置预览重开)。测试、编译和实际交互未验证。

## 2026-12-17 产线购买按钮和建造卡片

用户查看管理页购买和建造卡片截图后反馈「不需要这样的界面变化」。本项重开后已移除两处「购买并归位」显示，沿用[产线虚影与选地](ui/pages/estate.md#产线虚影与选地)的落位规则。主代理已核对源码接入，运行未验证。

- 管理页购买按钮保持「选择位置」。右下「建造」与点空地共用的 `drawPlotChoices` 保留未解锁品类提示和同行等高。有同类虚影时不增加绿字或预留高度。
- 补齐有无同类虚影的两种状态。点击后仍由 `placeOnMap` 传递选地信息，管理页和右下建造优先预选同类虚影，点空地后按玩家选地操作。
- 两项均用独立新上下文。R1 `restore_purchase_ui` 负责 `src/view/production-pages.ts`、12 套 `src/locales/*/harbor.ts` 和 `tests/view-pages-regressions.test.js`。R2 `restore_ui_notes` 负责 `docs/ui/pages/estate.md` 与本清单。主代理负责接入核对。测试、编译和实际画面与交互未验证。

## 2026-12-17 按玩法开放时机引导操作 · 式样书

GUIDE · 用户指出首次进楼打招呼与预期不符。玩家具备体验条件时，由当班角色在大地图带到入口，进入后逐步带操作。已在对应功能页时从当前步骤开始。覆盖面包新配方挑战、两小时远征、市场行情及其他玩法。

- 触发范围重开。先按当前页面筛选引导，再看玩法条件。仓库行情仅在大地图和仓库触发。玩家在畜牧管理页时不触发仓库引导，自己退回大地图后按当时的行情与可售库存判断。
- 行脚商按当前页签区分两类引导。远征引导只在大地图和「远征」触发，买卖引导只在大地图、「买入」和「卖出」触发。离开对应范围就收起该引导，回到允许的页面再按当时条件判断。
- 可读性重开。用户指出开头的 B01、B02 无法看出各自含义。由原作者 `first_loaf` 接续调整正文，先写明同一张面包挑战单的接单与交货，再给索引编号。触发范围与优先顺序直接用中文动作表述，保留原有行为。

- 用户要求交付一份具有确定行为定义的[玩法引导式样书](tasks/2026-12-17-guided-play.md)。依据为现有[任务演出](ui/pages/tasks.md#前往演出)、[订单中心](ui/pages/orders.md)、[远征](ui/pages/merchant.md#远征)和[仓库](ui/pages/warehouse.md)。原两份提案合为同一份式样，正式定义以该文为准。
- 完成条件包括地图、目标页和其他页面的衔接，玩家已自行操作、切换角色、夜班、多个机会同时到来、取消和条件失效时的处理。只用符合当前状态的短句，沿用玩家自己的确认与已有任务反馈。
- 分工沿用各自独立上下文中的连续成果物。S1 `first_loaf` 负责第 3 章，S2 `later_play` 负责第 4 章。作者结束原稿所有权后由主代理接收，整合通用定义、阶段优先级、旧档初始化、验收场景和差异说明。
- 范围为书面定义。未接入游戏、语言包或存档。验收表为预期结果，未运行测试、预览或编译。

## 2026-12-17 研究页 100% 讲解

R20-H · 用户要求在研究页 100% 数值右侧放置订单页同款圆形小问号，由当班角色简短说明入门配方必得及补齐后的概率变化。恢复常规概率时移除问号。

- 新档和旧档共用 `renderQuality`。下一抽为 100% 时调用 `pageHelp('fixedUnlock', 'research')`，点按后通过 `startPageExplanation` 演出，结束后回到原页。夜班沿用机器人代班。常规概率行不注册问号，无候选时隐藏整行。
- 补齐窄屏换行及热区。数值和问号一起换行，常规字号下圆形直径 18，热区 30×30。按 `onboarding-overlay.ts` 的 320 逻辑像素宽、无左右安全区推算，气泡文字宽为 320−16×2−10×2＝268，字号 15，按每行全角 17／半角 32、最多 4 行编写。
- 三项均用独立新上下文。`percent_help` 负责画布行布局、研究页和讲解映射，`research_lines` 负责 12 份研究语言包，`percent_cases` 负责[研究页说明](ui/pages/research.md#研究)和 `tests/view-pages-regressions.test.js` 的研究用例。主代理已核对接入路径和差异。测试、编译、画面与交互未验证。

## 2026-12-17 四产业研究固定解锁

R20 · 用户确认将研究固定解锁扩至 [20 项](game-design.md#51-通用规则)，旧存档按已解锁品项跳过，后续研究逐次补齐。

- 新档保留原前四抽，第 5 至 7 抽依次开放鸡蛋、鲫鱼、岩盐，第 11、15、20 抽分别补齐鸡蛋乳羹封口杯、鲫鲤双鱼蒸饼盒、玻璃瓶食盐所需的整条配方链。设施仍按品种、金币及容量判定。
- 补齐的环节包括研究页显示下一抽的实际概率、连抽中途补齐后立即恢复随机、只对本次新增品项登记涨价、只对新解锁的商品生成挑战。旧档读入和售庄均不补发，抽取序号与任务回执沿用原记录。
- 分工采用独立新上下文。`guarantee` 负责 `src/game/quality.ts`，接续同一目标处理 `src/view/research-page.ts` 与研究页说明。`guarantee_cases` 负责研究市场及时间价格回归用例。`guarantee_spec` 负责主式样、经营式样、经济准则与仓库规则。主代理负责调用路径与差异核对。
- 源码已接入。研究页和抽取共用 `fixedUnlockTarget`，报价保留常规概率供跨段连抽使用。`drawQuality` 处理新增品项，`src/main.ts` 的 `commit` 结算任务并保存。差异为原四项之后的 16 抽改为固定解锁，研究页在下一抽必得时显示 100%。存档结构和单抽费用不变。已补新档、旧档和跨段连抽回归用例。测试、编译和实际交互未验证。

## 2026-12-17 建造卡片显示购买前置条件

BUILD-LOCK · 用户反馈「建造 → 产线」金币够仍无法购买，要求排查其他入口，在卡片上直接说明原因，同行卡片等高。

- `src/game/world.ts` 的 `facilityOffer` 要求养殖场、鱼塘、矿洞各自至少解锁一种对应原料。田地、料坊位与工房位没有此项要求。管理页已有空列表引导和购买按钮禁用原因，经营改良中同三类扩建使用高级研发点，详情与升级按钮已有前置提示。
- 右下角建造和点击地图空地共用 `drawPlotChoices`。锁定时图标中央显示尚未解锁的类别，点击仍提示原因。缺钱且尚未解锁时先说明解锁条件。解锁后按金币与容量决定能否购买。已拥有产线的移动、待放置与装饰不受影响。
- 分工为两个独立新上下文。`build_hint` 负责 `src/view/production-pages.ts`、`src/view/canvas-ui.ts` 与简中生产词条，`build_cases` 负责 `tests/view-pages-regressions.test.js` 和[地图建造说明](ui/pages/estate.md#生产区与建造)。主代理负责入口排查与差异核对。
- 初版在价格下使用 36 逻辑像素双行区。沿用 12 套语言包的购买原因，简中调整措辞。已有两入口、解锁、缺钱和同类虚影的回归用例。

重开 · 用户查看实机渲染图后指出提示过长，只需说明未解锁的类别。沿用原任务分工，`build_hint` 将简中卡片与购买禁用浮字改为「未解锁牲畜」「未解锁鱼种」「未解锁矿物」，`build_cases` 同步界面说明与验收条目。管理页空列表的研究引导、购买条件不变。其他语言沿用原译文。短句版在 320×540 逻辑像素下已截图。

BUILD-LOCK-3 · 用户反馈短句下方仍占空间，确认改为灰度图标中央单行深灰字、白色描边，取消价格下方提示区。沿用同一目标的 `build_hint` 接续绘制和词条用途，`build_cases` 更新地图建造说明。购买与待放置仍需确认选地。

- `src/view/canvas-ui.ts` 的 `buildCards` 仅在卡片有 `purchaseHint` 时使用灰度图标和单行描边字。移除提示区后，有锁定卡的网格每行减少 36 逻辑像素。320 逻辑像素宽、左右无安全区时，文字区扣除内边距和 3 像素描边后宽约 82 逻辑像素。点击和键盘仍使用同一网格行高。
- `src/gl-ui/sources.ts` 的 `CanvasSource.grayscaleCopy` 保留透明度。原图纹理与灰度副本分别使用，副本按原纹理复用并在原纹理销毁时释放。仅缺金币、容量已满、解锁后的普通卡片和其他界面仍使用原有图标。主代理已核对改动，灰度版实机渲染、测试和构建未验证。

## 2026-12-17 加速时提示「报价已更新」

CAP-Q1 · 用户要求定位加速提示的原因、判断重确认的必要性并按方案修正六类产线加速。原逻辑把预计批数作为确认条件。预览至点击期间自然生产会改变快进区间内的完工批数，即使消耗与时长相同也会拒绝并显示「报价已更新」。用户当次命中的具体条件未验证。

- `src/view/production-pages.ts` 保留预计批数展示，只提交类别、所选数量与预览时长。`src/game/capsules.ts` 按确认时的生产状态重算可用量与时长。所选数量仍可用且时长相同时，批数增减或为零均按实际进度结算。成功后关闭弹窗并显示实际快进时长。
- 补齐临界情况：所选数量超限或时长变化时不扣费，刷新弹窗。数量仍可用则保留，超限则降至新上限并等待重新确认，上限为零时禁用加速。`src/main.ts` 对 `useCapsules` 拒绝仅返回正常结算反馈，保存错误另行处理。远征和订单加速保持原规则。
- 独立上下文分工：`capsule_review` 只读定位，`capsule_fix` 负责上述源码与回归用例，`capsule_specs` 同步[时空胶囊式样](expansion/10-time-capsule.md#104-使用界面)与[岗位专长式样](tasks/2026-12-11-manager-role-passives.md)。主代理核对调用链及改动。
- 源码与式样已修改并完成交接。`tests/view-pages-regressions.test.js` 新增预览到提交期间剩余时间由 60,001 降至 60,000 毫秒、预计 0 批实际完成 1 批的弹窗用例。`tests/capsules.test.js` 新增时长不符时不扣费、不推进的用例。测试、构建与实际交互未验证。

## 2026-12-17 重开 · 产线虚影删除图标

用户要求删除图标与同排取消按钮采用同一套像素图标风格，以独立红色垃圾桶 WebP 取代程序绘图。仅重开图标交付，保留删除动作与其他操作。见[后续任务卡](tasks/2026-12-17-line-ghosts.md#删除图标重开)。

- [x] 已交付透明原图、提示词、独立导出入口与 96×96 WebP。[独立静态审图](art-reviews/2026-12-17-harbor-delete.md)通过，覆盖原图、发布图与 34 像素底栏尺寸对照。
- [x] `src/view/canvas-ui.ts` 已在同组图标中登记 `harbor-delete`，移除程序绘制的垃圾桶。保留按钮尺寸、危险操作配色和 `map.removeGhost`。
- [ ] 实际底栏显示、点击和取消未验证。

## 2026-12-17 售庄产线虚影与居中确认

已接入，运行未验证。用户批准的范围、入口分流、交接和待验场景见[产线虚影任务卡](tasks/2026-12-17-line-ghosts.md)。

- [x] `production-lines.ts` 在售庄时记录六类已放置产线的位置与朝向。基础和永久扩建产线从近到远复用同类位置，未用虚影跨周目保留。`world-save.ts` 接入虚影读写和旧档缺省。
- [x] 科技扩建和开发发放优先自动使用同类虚影。用户特别明确，点空地建造、从该地放置待放置产线和手动移动均按选地操作。`drawPlotChoices` 传递所选地块，地图 `begin` 保留指定位置。
- [x] `line-ghosts.ts` 使用原色空闲模型以 0.35 不透明度静止显示。点虚影可取消或通过 `removeLineGhost` 直接删除，下层装饰随遮挡变化恢复显示。
- [x] 手动落在同类虚影上直接消耗，异类产线或装饰在最终确认时再询问。取消保留预览，`placeBrick` 和 `placeDecoration` 复核目标，提交失败保留原数据。
- [x] `canvas-ui.ts` 和 `center-confirm.ts` 接入覆盖询问与 PWA 更新提示共用的独立居中确认窗，隔离下层输入，保留原更新业务和对白、时钟。
- [ ] 已写入 `tests/harbor-building.test.js` 与 `tests/line-ghosts.test.js` 用例。用户未授权验证，旧档、跨周目、选地与自动落位、装饰冲突、转屏与返回、重复提交、更新流程和多语言排版均未验证。

## 2026-12-16 建造菜单新增四类装饰

用户要求花草、灌木、景观、休闲各新增 10 款，每类一名子代理。四类使用独立上下文，分工和款式见[海港交付记录](harbor-delivery.md#h58-新增四类装饰)。

- [x] H58A 花草由 decor_flowers 负责。向日葵采用前倾花盘，蓝铃花沿弯枝下垂，鸢尾收至 3×1 底座。
- [x] H58B 灌木由 decor_shrubs 负责。螺旋黄杨采用平面回旋绿篱，与原盆栽修剪树区分。
- [x] H58C 景观由 decor_landscape 负责。叠瀑的三段落水沿台阶前缘布置，保留下一级水砖的凸点。
- [x] H58D 休闲由 decor_leisure 负责。吊床、滑梯等独立建模，使用原地块的旋转中心。
- [x] H58E decor_names 独占 12 份 `harbor.ts`，卡片与摆放栏共用名称，沿用 14px 单行缩字。部分外语名称超过推荐的 9 个半角字符。
- [x] H58 第二轮按用户反馈重新核对同类大小与室外用途。原负责人接续各自文件，按人物、旧装饰和实物用途重定比例。阅读角换为自行车架，茶座换为带伞的户外桌椅。读档时原阅读角的坐标和朝向由自行车架沿用。
- [x] H58D 按用户反馈再次调整。自行车采用双色轮圈和双三角车架，后轮置于低槽架。望远镜采用三条独立落地的支腿，顶部转轴支承镜筒。帐篷灯从普通积木中拆出，经 `tentLight → lawnLamp` 接入夜间自发光和地面光斑。实机轮廓与夜间亮度未验证。
- [x] 项目经理接入 `decorationGroups → drawPlotChoices → buildCards`。缩略图、摆放中的模型与地图静态批次均调用 `decorationModel`。`placeDecoration` 和 `decorationRecords` 共用扩展后的 81 个 ID，默认公园布局不变。
- [ ] 菜单小图辨识度、窄屏文字、实际旋转贴地和重新读档未验证。分类数量与模型非空用例已更新，未执行。

## 2026-12-16 料坊和工房管理页最大卡片

- [x] H57 用户反馈顶部整行三维模型浪费空间。原卡按旧舞台 400×144 留位，`line-cards.ts` 的 `mount` 只按矩形短边绘制方形画面。`workshop_cards` 以独立上下文接手管理页最大卡，已交接并释放两份源码。`src/view/production-pages.ts` 的 `renderWorkshop → stationCard` 在左侧用内容宽度的 36% 显示方形模型，右侧显示工位信息，进度、材料和操作区使用整宽。`src/view/canvas-ui.ts` 去掉旧横幅和遮罩，按可用宽度排布库存和产出，保留模型和右栏的详情点击入口。见[工位卡展示](ui/pages/workshop.md#传送带动画)。
- [ ] 不同宽度下的实际占高、长品名换行、模型动效和点击区域未验证。

## 2026-12-16 六类产线详情面板

用户要求先查找各类产线详情的问题并优化。地图、完整卡、紧凑卡和瓷砖进入详情时复用两组绘制函数。空线直达选择的入口保持原行为。

- [x] H56A `detail_canvas` 在 `src/view/canvas-ui.ts` 接入 `lineDetail` 统计条和材料表，库存数字定位飘字，图标按行高居中，标出不足。原料分配行独立处理帮助、切换档位的命中。
- [x] H56B `detail_pages` 在 `src/view/production-pages.ts` 将两组详情接到共用预览、本批、下批和底栏。设施补进度条，工位保留暂停状态。批次存档数量转为 BigInt 后与预估比较。调整留存随材料表滚动。见[设施详情](ui/pages/fields.md#设施详情)和[工位详情](ui/pages/workshop.md#工位详情)。
- 两项均为新目标，独立上下文接手，源码已交接并释放所有权。补齐窄屏换行、长数字、同名产物去重、不同品项等量时保留下批数量和材料表头对齐。地图入口沿用原规则，不显示管理员讲解问号。
- [x] H56C 复用 `detail_pages` 继续修改同一详情模块，已交接。料坊和工房的 `detailNextBatch` 移除「直接机会增值」、负值说明及对应计算，下批耗时后接材料表。列表总价与成交价规则不变。
- [x] H56D 复用 `detail_pages` 接手已释放的详情和行布局代码。仅畜牧详情的 `detailPreview` 在「产出品项」行传产物 ID 及前置图标选项。`marketLabel` 按实际品名位置绘制物品图标，行情标记换行时仍对齐品名。
- [x] H56E 复用 `detail_pages` 调整同一 `detailPreview` 并完成交接。畜牧「产出品项」行紧接养殖对象名称、位于徽章之前。空位及其他五类顺序不变。
- [ ] 横竖屏实机观感、触控、键盘、进度和飘字未验证。

## 2026-12-16 城镇牌匾图标与上下留白

- [x] H55A 料坊用齿轮、麦穗和散粉，工房用齿轮与封签果酱罐，订单中心用带绿勾的明细单。三枚 WebP 已接入城镇牌匾与菜单，见[静态审图](art-reviews/2026-12-16-production-orders.md)。
- [x] H55B 订单中心去掉牌框红色捆带，改用顶部金属纸夹。
- [x] H55C 用户截图显示工房罐底贴下框，多数图标未垂直居中。已按十二张贴图的可见行范围和各牌面内沿重新定位，保留上下间隙。见[牌面接入记录](harbor-delivery.md#h55-城镇牌面图标和垂直居中)。
- [ ] 实机镜头下的牌框间隙、灯光与缩放辨识度未验证。

## 2026-12-16 仓库和订单中心的树、城镇门厅地板

- [x] H53 两张截图分别圈出仓库和订单中心右侧的枯树。仅将这两株换为绿叶橡树，保留树脚的网格位置。
- [x] H54 用户反馈开门后露出相同的灰色地板。十二座城镇建筑的门内地板、门槛和入口踏板按各自用途铺设。见 [H53 与 H54](harbor-delivery.md#h53-与-h54-城镇绿化和门厅地板)。
- [ ] 树冠与屋檐间距、开门时的室内明暗、门扇与地板间隙及角色和羊群进出未实机验证。

## 2026-12-16 感叹号暗带与广场斜树

- [x] [H52A](harbor-delivery.md#h52-感叹号暗带与广场斜树) 图 1 重开 H46E。研发楼翻盖上出现横向暗带。移除两块之间额外的光晕压暗，保留两块的间距与自然衰减。
- [x] H52B 图 2 移除工房与矿业管理楼之间广场中央的斜盆景及其一体盆座，保留两侧树木和铺装。
- [ ] 实机查看日夜、升降及浮动时的光晕过渡，核对广场远近景。按授权仅做源码审阅和最终构建。

## 2026-12-16 产线管理员步行视察

用户指定只视察本岗位产线，允许管理建筑出发和产线之间连访。到达后才做专属动作，可用小道具。提前规划、避开车辆，赶不上下一次行动时仍按原速度步行，允许晚归。分工和接入见[视察任务卡](tasks/2026-12-16-line-inspections.md)。

- [x] 六岗位按已落地的本类产线抽取一站或两站，站定后执行专属动作。见 [H51](harbor-delivery.md#h51-产线管理员步行视察)。
- [x] 以真实车流秒数规划去程、转场、等待和返程。保持原步速，按实际归程时间跳过冲突外出，跨日延续原行程。
- [x] 源码核对远处角色独立裁剪、雨具、拾取、目标移走后的动作处理和下一次外出衔接。
- [x] H51B 六个岗位每次可出发时优先以 2/3 概率视察，保留正常日首次放羊。刷新后按新会话回看当日近期出发班次，覆盖原普通外出窗口结束后的远站动作。
- [ ] 用户未刷到视察动作，重开到站动作可见性。实际可辨识度未验证。
- [x] H51F 用户反馈路旁视察显得突兀。六岗位站点移入草带和板间通道，进出、连访、回程和开发演示共用新站位。已核对路径和车道坐标，见 [H51F](harbor-delivery.md#h51f-视察走进生产区)。
- [x] H51D 用户反馈角色大部分时间在路上。每站独立停留 2～4 分钟，动作与观察交替，刷新回看延长至 28 分钟。
- [x] H51E 正式视察和开发演示共用手提灯。灯芯自发光、光晕、人物与附近环境照明跟随提灯动作。见 [H51E](harbor-delivery.md#h51e-矿业管理员手提灯)。
- [ ] 矿灯实机亮度、轮廓遮挡、收灯衔接和渲染开销未验证。
- [x] H51C 开发面板选择岗位、定位对应产线、直接演示到站动作和重播，退出后恢复。缺少该类产线时在空地临时演示。见 [H51C](harbor-delivery.md#h51c-开发工具视察动作)。
- [ ] 实机避车、狭窄板缝穿插、动作流畅度及性能未验证。

## 2026-12-16 大地图角色与全身立绘

用户反馈现有模型严重偏离角色特征，重开 12 岗位的 24 套男女形象。按[角色分派卡](tasks/2026-12-16-town-figures.md)逐人对照全身立绘重做，省略羽毛笔等道具。

- [x] 对照每人立绘重建，按 [H50](harbor-delivery.md#h50-大地图角色造型) 接入实际大地图，保留切换、班表、步态与雨具。
- [x] 用户指出造型和表情应分开。已移除角色模块中的表情参数，保留原五官印刷，省略手持道具。
- [ ] 角色辨识度、各角度遮挡、动作衔接未实机验证。

## 2026-12-16 烟囱独立烟块

用户指出烟块串在一起，要求每个小方块独立上飘、长大并逐渐淡去。重开大地图烟囱表现，当前三维模型见 [H48](harbor-delivery.md#h48-烟囱独立烟块)。

- [x] 核对实际出烟入口。料坊单烟囱、工房双烟囱共用 `buildings.ts` 的 `smoke`，班次由 `staff.ts` 和 `routine.ts` 控制。
- [x] 每个烟块独立上升、长大并淡出。工房双烟囱错开半个出烟周期。
- [x] 用户反馈首版烟块过小、过疏，重开 H48B。最大边长调到 1.24 格，接近 1.34～1.40 格的烟囱口宽度。按源码，每根稳定出烟时同时有 3～4 块，间距随烟块长大而增加。
- [x] 用户反馈烟看起来垂直上升，重开 H48C。三根烟囱的烟块顺着雨滴的水平风向飘动，风力缓慢变化。保留 H48B 的大小、数量和出烟节奏。
- [x] H48D 在料坊和工房的视口下缘判断中计入烟块随风飘动的范围。
- [x] 用户反馈烟太高，重开 H48E。缩短相邻烟块的竖向间隔，风只影响水平位移。按源码，烟块飘出 2.7 秒后的上升高度从平均 10.48 格降至 6.28 格。烟块大小和出烟节奏保持不变。
- [x] 用户反馈仍高，重开 H48F。烟块相对出口的上升高度在 H48E 基础上逐时刻减半，淡尽前最高约 4.5 格。料坊和工房恢复共用建筑裁切范围。
- [ ] 实机的风向、间距、画面边缘、淡出观感和班次衔接未验证。本次仅做源码审阅和最终构建。

## 2026-12-16 矿洞牌移至洞顶

按用户红圈重开 H44 的矿洞牌位和 H43 的左侧岩块，见 [H47](harbor-delivery.md#h47-矿洞牌移至洞顶)。

- [x] 矿种牌移到洞顶前沿、起吊机左侧两格，牌面和图标竖直，保留对称双灯。
- [x] 按原模型补回轨道左侧岩块的前一格和顶部凸点。大地图、放置预览与三维卡片共用矿洞模型。
- [ ] 实机遮挡、卡片构图与昼夜显示未验证。本次仅做源码审阅和最终构建。

## 2026-12-16 屋顶翻盖与红色感叹号

用户选定红色感叹号，替换 H45H 的金黄色圆灯。沿用十二处安装位、四项经营提醒和开发面板。

- [ ] [H46A](harbor-delivery.md#h46-屋顶翻盖与红色感叹号) 十二座建筑各拆出一块 2×2 屋顶，合上后接回原屋面。田地和任务中心的红盖板内侧增加浅色衬面。合盖时的[屋面暗斑](#2026-12-20-城镇建筑屋顶暗斑重开-h46a)已重开。
- [x] H46B 盖板向后翻开，红色感叹号升起。解除时先收灯再合盖，支持途中反向。真实提醒和开发面板共用开合动作。
- [x] H46C 红色光晕和屋面反光跟随灯体，收回后消失。
- [x] [H46D](harbor-delivery.md#h46d-悬浮感叹号的高度与比例) 重开 H46B。方点抬高 0.65 格，上块加长至 2.2 格，间隔缩至 0.88 格，移除连接杆。
- [x] H46E 重开 H46C。用户反馈上下块亮度不一致。沿用原方点材质，两块共用同一光晕亮度，修正光晕深度并关闭灯体收影。
- [x] [H46F](harbor-delivery.md#h46f-感叹号缓慢浮动) 感叹号完全升起后上下各浮动 0.16 格，长块、方点与光晕同步，盖板保持静止。按用户后续反馈将往返周期从 2.4 秒放慢到 3.2 秒。
- [ ] 实机开合、浮动幅度、各方向的遮挡、亮度一致性和感叹号辨识度未验证。

## 2026-12-16 城镇道路和屋顶提醒灯

- [x] [H45A](harbor-delivery.md#h45-城镇道路和屋顶提醒灯) 城镇车道与生产区共用石色算法和路缘宽色，砖缝与顶高一致。保留原网格、路口、广场和岸线范围。
- [x] H45B 研发、经营、订单中心和行脚商的建筑红点已撤下。四处按原条件升起单颗 2×2 红色灯珠，解除后降下并隐藏。
- [x] H45C 大地图开发面板可选单栋或全部实时升降，退出恢复真实提醒。
- [x] [H45D/E](harbor-delivery.md#h45d-十二座屋顶灯珠与红光) 用户指出灯珠只安装在当前有提醒的四栋。重开后已为十二座城镇建筑逐栋安装，开发工具按同一份建筑名单支持单栋与全部升降。
- [x] H45F 用户指出黑底难看且灯珠缺少光效。已撤下底板和装饰圈，按灯珠抬升位置绘制红色光晕及邻近屋面映红。
- [x] H45G 用户反馈红灯过亮，重开 H45F。调暗十二栋屋顶灯珠的红罩颜色、自发光和昼夜光晕，保留升降时的屋面反光。
- [x] H45H 用户认为红色像警告，选定蜂蜜金黄。十二栋建筑的灯珠、光晕和屋面反光统一改为暖金色，保留调低后的强度参数。
- [ ] 按用户授权仅做源码审阅与最终构建。实机画面及操作未验证。

## 2026-12-16 六类产线的积木牌

用户要求用 1×2 牌子替换畜牧、田地、鱼塘、矿洞的盒子，按各建筑造型区分。料坊和工房在机器前部顶面中央加牌。畜牧牌使用配方选择图，其余五类使用产物图。此项接替 H43 中的矿石箱要求。

- [x] [H44A](harbor-delivery.md#h44-六类产线的积木牌) 贴图固定在牌面，随产线旋转。大地图、三维卡片和放置预览共用图源，未配置时留空，配置后停工仍显示。
- [x] H44B/C 四个箱位改为横向两格、纵深一格的牌子。两类机器分别在飞轮、压机上方安装牌座，保留轨道、矿车、起吊机与传送带。
- [x] H44D 区分固定牌面与移动货物，更新六类模型的源码断言。
- [x] [H44E/F](harbor-delivery.md#h44e-产线牌灯) 用户指出单灯偏在右上角，重开六类牌灯。左右上角各装一盏小灯，已按源码核对两侧灯具和牌面暖光的对称性。
- [x] [H44G/H](harbor-delivery.md#h44g-机器顶牌直立) 用户指出料坊和工房的机器顶牌仍朝上倾斜。两类顶牌已竖直朝前，图标、边框与双灯同步摆正，其余四类保留原仰角。
- [ ] 按用户授权只做源码审阅和最终构建。未运行测试或预览，实际遮挡、昼夜可读性和远近景切换未验证。

## 2026-12-16 矿洞产线封顶与小型起吊机

用户再次重开 H43。第一张图红框标出门梁与灰色洞顶之间的缺口，第二张图指定矿业管理楼的起吊机为参照。用户取消火花方案，改用起吊机转动表示生产状态。此前 H43B 的火花记录仅保留变更经过。

- [x] [H43D](harbor-delivery.md#h43d-洞顶起吊机) 在 z＝−1 一排补齐洞顶并接到木梁，梁下保留通车口。撤下后方高岩板，前排两个整格脚座承托小型橙色轮架。
- [x] 删除 `mine-fire.ts` 及火花调用。`line-mine.ts` 的正面卷扬轮随采矿批次转动，空矿和未启动时静止，停工保持角度。保留矿车行程和左前矿石箱。
- [ ] 大地图与产线卡片的实际遮挡、卷扬轮辨识度和启停画面未验证。本次仅授权源码审阅和最终构建。

## 2026-12-16 矿洞产线收集箱与敲击火花

用户在截图中圈出轨道左前方的岩块，要求腾出一格放矿洞专用产物箱。原洞内面光与轨道反光让矿车像驶入火堆，用户要求改为敲击矿脉产生的火花。重开 H9 的洞内效果，接入记录见 [H43](harbor-delivery.md#h43-矿洞产线收集箱与敲击火花)。

- [x] `line-mine.ts` 缩短左侧岩台，在左前四格内放入带钢边、铆钉和警纹的矿石箱。已配置的矿洞固定展示产物图标，空矿留空箱。保留返程车斗的独立载货图标。
- [x] `mine-fire.ts` 撤掉整片橙光、轨道反光和上飘余烬。
- [x] 用户反馈左壁的闪点看起来像矿洞故障，要求火花从洞里飞出来。重开 H43B，取消固定闪点。开采时段不足 400 毫秒时压缩单次火花的飞行时间。
- [x] 用户补充截图，明确火花从黄黑横梁后面的黑色区域起飞，允许被挡住。再次重开 H43B。起点移到黑色后壁前方，六颗火星分三对错开飞出，避开右侧工作灯，保留门梁的深度遮挡。
- [ ] 箱口遮挡未实机验证。火花方案已由本轮起吊机方案取代。

## 2026-12-16 城镇建筑右侧牌匾

用户指定任务中心右侧落地牌为形式参考，十二座管理建筑各用符合自身风格的牌子，允许撤掉右侧挡位的物品。

用户再次反馈装饰物被牌面挡住、紧贴牌匾。重开 H42。首次处理只避开与底座重叠的建筑部件，漏掉了 `town.ts` 单独布置的花坛和盆栽，以及从斜上方看被牌面遮住的摆件。

- [x] `plaques.ts` 保留任务中心原牌。其余十一座撤下原牌，在入口右前方用整格底座承托独立牌。[各栋牌匾的造型与位置](harbor-delivery.md#h42-城镇建筑右侧牌匾)按建筑分别设置。
- [x] `buildings.ts` 腾出田地、鱼塘、矿洞和仓库右侧牌位，保留门扇行程、原功能图、建筑点击入口和屋顶引导锚点。`plaque-fixtures.ts` 与牌框共用局部坐标，沿用原单灯或双灯及昼夜变化。
- [x] 重开后调整十一块牌的整组位置、七座建筑的摆件和 `town.ts` 中十二组主花饰与四组盆栽。调整的花饰与牌脚在地面网格上至少隔一格。保留本次移位前的摆件和花饰数量，玩家放置的装饰和存档不变。
- [ ] 仅授权源码审阅和最终构建。不同视角的遮挡、花坛与路缘的接缝、灯光效果与动态净空未实机验证。

## 2026-12-16 地图边缘丘陵与隧道

用户反馈九处山洞直接立在平坦森林里显得突兀，要求积木山丘与网格对齐。首版沿三侧铺设峰群后，用户再次反馈山体突兀、边缘范围变大并增加渲染压力，明确改为「只在九处洞口周围做低缓山坡，洞间保留原森林」。重新打开 H41，撤下首版全图高度表、连续峰群和扩大的林带裁剪范围。

- [x] `coast.ts` 将[洞口缓坡](harbor-delivery.md#h41-林带丘陵与隧道衔接)按单洞接入街区的可见范围判断。靠近才创建坡面，移出视野即隐藏，沿用街区实例回收时机。保留现有地基、道路、路桩、洞门、车行净空、海岸与镜头边界。
- [x] 山体按 2×2 格划分台阶，顶面与街区底板共用世界凸点网格。`forest.ts` 在半整数格心查询坡面，远近景共用树脚坐标。
- [x] 用户反馈取消按海拔疏林后，丘陵上的树仍显得稀疏。再次重开 H41B。上次遗漏了 `hillsideSize`，它会根据距台阶边缘的距离缩小整棵树，再按相邻台阶高差跳过部分树木。已移除这两步，坡上与平地共用原采样位置和尺寸，仅保留道路及洞口避让。
- [ ] 坡上树冠的实际疏密及低枝与台阶的交叠情况未实机验证。
- [ ] 本次仅授权源码审阅和最终构建。九处洞口与森林的实际过渡、缩放时的树木裁剪和车辆进出效果未实机验证，渲染开销未实测。

H41A 由 ridges 交付 `forest-hills.ts` 与 `forest-tunnels.ts`，H41B 由 slope_trees 交付 `forest.ts`。两项均使用独立上下文，重开时由原负责人续改同一成果物，已释放所有权。主代理负责 `coast.ts` 接入、源码审阅与记录。

## 2026-12-15 清理二维遗留代码与规范

用户要求：全面改用 three.js、源码转 TS、删除废弃的 JS、按「不再绘制二维产线动画」调整 skill 与规范。资源文件禁止删除，只删不用的代码。用户已授权测试、构建与预览。本节记录第一阶段（删废弃代码、改规范）；去 PixiJS 与转 TS 另列。

- [x] 生产页不再显示 `public/art/scene-<ID>.webp`：设施升级弹窗配图改为该格产线的三维实时画面，来源摘要卡片改用物品小图标。图片文件保留。
- [x] 删除入口不可达的 `src/view/farm.js`、`src/game/state.js`、`src/game/tasks.js`、`src/platform/save.js`、`src/view/mining-animation.js`、`src/view/tiny-livestock-animation.js`。
- [x] 删除二维地图与二维产线动画的运行时死代码 29 个文件约 9,700 行；三维地图仍在用的部分迁入 `src/harbor`（`routine.ts`、`task-guide.ts`、`day-cycle.ts`、`weather.ts`、`conveyor-schedule.ts`、`livestock-layout.ts`、`mining-timing.ts`、`crop-surface.ts`），函数体未改；下线 `#/estate-layout` 编辑器；删除白下载的云图与传给海港但未读取的选项；`@pixi/3d` 已移出依赖。`npm run build` 通过；`engines` 改为 Node ≥22.18（原生加载 `.ts`）。
- [x] 空设施场景图（`scene-empty-*` 与天气变体）绘制链已无入口，代码删除，图片保留。
- [x] 删除编辑器与二维地图专用的孤儿语言词条（`estate.sites`、`estate.status`、`estate.editor`、`boot.document.editorTitle`），12 种语言 estate 与 boot 键集合一致；文件头注释改为现行使用位置。
- [x] 删除只服务二维动画素材与二维地图的 21 个 `.mjs` 脚本、3 个 `.py` 脚本和 4 个测试；`export-mining-art.mjs` 只保留图标导出；`art:check` 只保留物品图标、选择图、作物采收分类、极小牲畜三维站位与鱼分类检查，`node scripts/check-facility-art.mjs` 通过；`package.json` 删除 `art:fish`、`art:livestock` 与 `@pixi/3d`。
- [x] 构建清单（`runtimeAssetPaths`）不再要求二维动画素材与 `scene-<ID>`；仍校验图标、管理员背景与立绘、气球、开场与任务插图。
- [x] 牲畜与鱼选择图改为独立源图导出 `scripts/export-choice-icons.mjs`（源图 `assets/source/art/choices/<kind>-<ID>.png`，登记 `registration.json`），沿用原牲畜与鱼各自的缩放和 WebP 参数，不再依赖二维动画帧；现有 65 张未改动，`art:check` 通过。新登记分支的哈希校验待首张真实新源图导出后验证（未验证）。
- [x] 规范与 skill 改为三维现行设定（AGENTS.md、development.md「三维产线」、assets.md、ui/pages/estate.md 按三维海港重写、qa.md、performance.md、architecture.md 等；farm-crops、farm-livestock、farm-fish 三个 skill 删除并入 farm-content 的「三维产线登记」）：新增作物、牲畜、鱼、矿物必交三维登记数据；停交二维动画素材；鱼栖息地与体型、作物采收方式改为独立维护的三维登记数据；删除三维未实现的二维效果条款；缺三维登记数据报错，不回退。
- [x] 三维登记数据迁出二维导出链：新建 `src/content/harbor-crops.json`（87 项采收方式）与 `harbor-fish.json`（33 项栖息地与体型），海港与 `art:check` 改读新文件；作物、鱼登记，鱼鳞色、牲畜毛色、矿石颜色缺失时抛错（空矿洞未选配方时的灰色矿堆是空设施外观，保留）；新增 `tests/harbor-catalog.test.js` 对 C/L/F/M/I/P 全目录逐 ID 生成模型，8 项通过，`art:check` 通过。旧 `fish-visuals.json` 已无引用，文件保留。
- [x] 改动前基线：`npm test` 305 项中 55 项失败。只读分析归为 15 组：44 项为玩法与界面按文档改版后测试未同步，11 项为测试基础设施问题（Windows 盘符大小写导致测试与 Vite 各持一份 three、Service Worker 测试桩过时）；未发现产品缺陷。按现行设计只改测试修复，现已按现行设计只改测试修复；`harbor-lines` 改用真实路径作 Vite 根目录，消除盘符大小写造成的 three 双实例。全量 `npm test` 289 项全部通过，`npm run build` 通过。
- [x] 文档冲突：`docs/game-design.md` 品质系列成就名称按语言包同步为「研究 N 次」。
- [x] 经营改良统计按现行代码 `techDefinitions` 同步（用户决定文档按代码现状更新）：AGENTS.md 改为 45 项、满级 2,987 级、229,658,281 高级研发点，分十组，写明六项扩建各 100 级（费用 `500+25×(k−1)²`）、料坊提速与工房提速各 50 级、四行业各 7 项；开发模式改为「45 项经营改良升至各自上限（共 2,987 级）」并按扩建等级差额追加空闲产线；`docs/architecture.md` 同步为 45 项。原 38 项为扣除 6 项扩建与工房提速后的子集（2,337 级、174,770,841 点）。代码与数值未改。`docs/ui/qa.md` 紧凑筛选检查范围去掉「经营改良」分组筛选（代码 `research-page.ts` 对其 `compact: !efficiency`）；`docs/verification.md` 的「33 项、1474 级旧回执」为矿业验收覆盖记录，保留。

### 第二阶段 · 源码转 TypeScript（宽松）

- [x] 项目根新增宽松 `tsconfig.json`（不开 strict，`erasableSyntaxOnly` 保证 Node 原生加载，`types` 含 `vite/client`）、开发依赖 `typescript@5.9` 与 `npm run typecheck`。
- [x] `src` 下 313 个文件由 `.js` 改为 `.ts`（含 12 语言 252 个语言包），全仓库 import 路径同步（src、tests、scripts、vite.config、index.html、语言包动态入口）；只加类型标注与可选参数标记，海港 10 个类的参数属性改为显式字段，运行行为不变。`typecheck` 0 错误，`npm test` 306 项通过，`content:check`、`art:check`、`build`、`build-dev` 通过，dist 文件名与数量和改动前一致、语言分块哈希不变。保持 `.js`：`main.js`、`site-service-worker.js`（构建时按源码文本拼入 `sw.js`）与 8 个 PixiJS 界面文件，去 PixiJS 后再转。浏览器实机未验证。
- [x] 长期文档与 skill 中的 `.js` 路径同步为 `.ts`（16 个文件 124 处；历史记录与 `harbor-delivery.md` 反馈表原文不改）。

### 第三阶段 · 去 PixiJS（界面迁移到 three.js）

- [ ] 方案：`src/gl-ui/` 实现 PixiJS 8.23 子集兼容层（移植 Pixi MIT 源码的文字度量、矢量细分、事件分发），three.js 渲染；首发保留界面与海港两块画布；界面代码只改 import。验证为场景树 JSON 一致、命中网格一致、像素差在阈值内。
- [x] P1 核心节点树、数学、纹理与资源加载：`src/gl-ui/core`、`assets.ts`、`sources.ts`，17 项与 pixi.js 8.23 逐值差分测试通过。
- [x] P2 矢量图形、P3 文字、P5 事件：分别移植 Pixi 8.23 的细分、文字度量与事件分发；gl-ui 差分测试共 54 项通过。
- [x] P0 别名：13 个界面文件改从 `#ui-backend` 导入，vite 按 `UI_BACKEND=pixi|three` 切换（默认 pixi），Node 与类型检查经 package.json `imports` 与 tsconfig `paths` 指向 pixi；默认构建产物逐文件一致，测试 343 项通过。
- [x] P4 渲染器与应用外壳：`src/gl-ui/render/*`（Ticker、批处理、着色器、模板遮罩、Renderer）与 `app.ts`；context 丢失恢复与 ImageSource 纹理 GC；浏览器 12 个场景与 pixi 像素一致（文字最大通道差 1/255），测试 62 项通过。待定：文字纹理池不收缩、无 Text/Graphics 逐节点 GC。
- [x] P8 海港桥接复核：line-cards、decoration-cards、interface、production-floats、task-guide 五个文件在 gl-ui 下行为一致，无需改动；产线卡跨行局部上传性能差异另行修补（C1）。
- [x] P10 剩余 JS 转 TS：main、canvas-ui、research-tree、loading-screen、onboarding-overlay、estate-manager-wish、estate-surprise、scene-weather、language-picker 改为 `.ts`，仅加类型注解；`site-service-worker.js` 因拼接进 sw.js 保持 `.js`。构建产物逐字节一致，tsc 0 错误，测试 351 项通过。
- [x] gl-ui 核心、矢量、文字、事件 4 个测试改为与 pixi.js 8.23.0 黄金数据（`tests/fixtures/gl-ui/`，约 7.5 MB）比较，54 项不依赖 pixi 通过；7 个变异体下与原差分测试失败集合一致。
- [x] C1 产线卡跨行局部上传：`BufferImageSource` 记录纹素范围，绘制时按 pixi `getTexelRangeRects` 拆成至多 3 个矩形上传，8 行图集更新 3 行时上传量为整张 3/8，与 pixi 相同，画面逐像素一致。差异：上传推迟到该纹理下次绘制，两次绘制间的多次更新合并为并集上传（现有调用方每次发布从 0 开始的整段，画面不受影响）。
- [x] P7 浏览器 A/B 对比：4 视口 × DPR 1/2 × zh-CN/en-US/ja-JP/hi-IN × 8 步骤（首页、订单滑入动效、存档 Dialog、田地产线卡、订单、研究、设置、装饰选择）共 256 步，pixi 对 three（GPU）全部通过：场景树与 4px 命中网格完全一致，超容差像素最大 0.0006%（限值 0.3%），模糊后最大 0.0013%（限值 0.05%），差异为边缘抗锯齿像素。pixi 对 pixi 自检场景树与命中网格全部一致；SwiftShader 已跑部分逐像素一致，完整矩阵未跑完（约 3 小时）。真机 GPU 与移动端未验证。
- [x] P9 切换到 gl-ui 并删除 pixi.js：13 个界面文件直接从 `src/gl-ui/index.ts` 导入，P0 的 `#ui-backend` 别名、`UI_BACKEND`、package.json `imports`、tsconfig `paths` 与 A/B 工具 `scripts/ui-compare/` 均已删除；`tests/gl-ui-render.test.js` 改为黄金数据；两份 Color 合并为 `src/gl-ui/color/Color.ts`；新增 `src/gl-ui/THIRD_PARTY_LICENSES.md` 并在构建时输出到 dist。JS 分块 37→16，JS 总量减少 444,629 字节（7.6%），预缓存条目 35→18。tsc 0 错误，测试 353 项通过，build、build-dev、content:check、art:check 成功，横竖屏冒烟与开发发放正常。AGENTS.md、README、架构、性能、界面文档与 farm-canvas skill 已按 gl-ui 改写，技术栈改为 TypeScript。
- [x] 第三阶段完成，未验证：移动端与其他 GPU 驱动；SwiftShader 下 pixi 对 pixi 完整自检未跑完。文字纹理池不收缩、Text/Graphics 无逐节点 GC 按用户决定暂不处理。
- [x] three.js 许可原文随构建输出为 `dist/three-LICENSE.txt`；开发测试发放提示改从语言包 `boot.toast.developmentGranted` 读取（12 种语言）。

## 2026-12-15 重开 · 宽屏读取页与角色区

- [x] `loading-layout.js` 的 `overlayRegions` 分开设置 LOGO 和进度位置，宽屏 LOGO 在左，进度条和进度文字以整屏中线定位。读取与离线恢复共用该布局，保留竖屏构图、读取状态和原背景。
- [x] `managerBanner` 把立绘、气泡、领取和角色操作放在左侧 520 逻辑像素内，背景和天气沿用横幅全宽。`manager-page.js` 在资料、目录卡单独限制内部布局。引导对白在左侧内容区居中，保留 420 的气泡上限和全屏引导目标。
- [ ] 未实机确认宽屏构图、长文案、领取交互、极短屏报错信息和转屏效果。

U4 由 full_viewport 接续读取页。U5 由 manager_width 在 P5 释放 `canvas-ui.js` 后负责角色区和 `onboarding-overlay.js`。用户要求不测试。

## 2026-12-15 重开 · 产线卡片排版、缩小图标和三维预览

- [x] 原先 `scrollList` 只为自动列应用等高，宽屏扩列的完整卡仍按各自内容画边框。现在 `renderProduction` 和 `renderWorkshop` 都传入 `equalHeight: true`，`rowSurfaces` 逐行取最大高度，`card.footer` 将主操作贴齐底部。料坊、工房的查看来源与预留调整排在主操作上方。
- [x] 用户再次反馈等高后空产线内容仍未对齐。`feature` 原来按各卡自身正文高度居中图像，现将完整卡的横排模型、点击范围和文字贴齐顶部，分隔线延伸到同行操作区上方。料坊、工房的 `stationCard` 先显示共有的标题、等级、状态和进度，再显示不同的徽章、库存与材料数据。进度区和统计区均可点击进入详情。
- [x] `compactProductionCard` 与 `productionTile` 取 `slot.batch?.id ?? slot.recipe` 显示二维产物，空槽用静态设施图标。最小档图文从顶部开始，进度条沿行底排列。完整卡、具体产线详情和批量选择保留三维预览。
- [x] 用户反馈动画帧数低。旧版最多三张一组，各组轮转且等待上一次异步回传完成。现 `line-cards.ts` 同帧可提交多组，每组最多八张，最多两笔在途，总计最多六笔。丢弃旧结果，复用静态画面和阴影，保留实际批次、天气和光照。
- [x] 用户反馈取景左右倾斜。`line-card-stage.ts` 中预览镜头沿每条产线自身正面取景，保留俯视角，地块转向和地图水平视角不再令预览倾斜。
- [ ] 用户要求不测试，未实机测量帧率、回传延迟和显存占用，未实机确认混排行、窄屏、缩放和不同方向的正面效果。

P4 由 line_pages 接续 `production-pages.js` 的布局与图标选择，P5 由 line_ui 接续 `canvas-ui.js` 的同行等高和两端对齐，P6 由 line_renderer 接续 `line-cards.ts` 与 `line-card-stage.ts` 的调度和取景。U5 释放界面文件后，P7 由 line_ui 接续内容对齐，P8 由 line_pages 接续工坊进度。上述文件均已释放。用户要求不测试，长标题或等级换行后的进度位置未验证。

## 2026-12-15 重开 · 畜牧体型与同栏数量

- [x] `line-ranch.ts` 原来大部分品种每栏只有一只，体型接近。现由 `penSites` 读取 `livestock-layout.js`，普通 30 种按大、中、小分别 1、2、3 只，按比例和站位深度缩放。两种兔子都使用小型三只配置，个体动作错开。
- [x] 极小档优先走 `tiny-livestock.json` 的独立登记，L13 取六条飞行路线，L29 取六个站位，三片桑叶各两只小蚕。保留异步活动，数量只影响展示。L6 由 rabbits 接续普通畜牧与蜜蜂，L7 由 silkworms 接续蚕盘，均已释放文件。
- [ ] 二维站位按三维栏内空间换算。未实机验证各角度近远景、群体遮挡和动作观感。

## 2026-12-15 产线列表与详情共用地图模型

- [x] 六类产线的完整卡与具体产线详情由 `production-pages.js` 传种类和槽位，`canvas-ui.js` 通过 `lineArt` 注册可见展示区。紧凑卡与瓷砖按后续反馈改用二维产物图标，批量管理按 2026-12-18 反馈改用二维产物图标。地图和瓷砖点空槽仍进配方选择，列表可打开空槽详情。保留操作和进度，原料、物品、选择图等继续按原用途显示。
- [x] `interface.ts` 的 `update` 先走 `Harbor.frame`，再由 `line-cards.ts` 与 `line-card-stage.ts` 读取 `Production.cardModel`、同帧时钟、灯光、环境、天气粒子和水面参数。地图上与列表中的同一产线共用模型状态，镜头外有卡片引用的模型按相同时钟推进。卡片独立取景、绘制局部阴影，按组异步回传。原卡片逐帧动画退出页面调用链。
- [x] 重排时按层、槽位和尺寸复用，滚出、被弹窗完全遮挡和关闭时注销。产线展示可见时抽屉允许场景更新，地图交互仍受阻。
- [ ] 用户要求不测试。尚未实机验证夜间灯光、降雨、批次交替、离镜、菜单和旋转重排、实际帧率及显存占用。大批卡片分组更新时画面帧可能有先后。

P1 由 line_renderer 负责地图预览渲染，P2 由 line_pages 负责 `production-pages.js`，P3 由 line_ui 在 U2 释放 `canvas-ui.js` 后接手界面挂载。均已交付并释放文件。取景仅包含本线和自身投影，未包含邻近地物投影。未放置的产线使用默认朝向。

本轮畜牧、水产、宽屏、抽屉和三维产线合并后，项目经理执行 `npm.cmd run build:production` 成功。构建提示部分分块超过 500 kB。未执行测试或预览。

## 2026-12-15 全屏地图与底部抽屉

- [x] `main.js` → `platform/layout.js` → `view.resize` 和 `map.placeCanvas` 使用完整视口和安全区。`loading-layout.js` 按已有脸框调整宽屏取景和进度位置。
- [x] 地图 → `canvas-ui.js` 的 `createDrawer` 从底部上移至金币栏下方 → 菜单切页或 `closePageDrawer` 回原地图。顶栏保留名称和关闭，二级弹窗沿用 `closeDialog`。本次取上滑 240 毫秒、与菜单按钮下沿间隔 8 像素，短屏时过高的吸顶栏和固定操作区随正文滚动。
- [x] `homeHud` 保留金币与时间胶囊显示、右上菜单交互。地图使用 `body.eventMode` 和 `blocked` 拦截指针及键盘，抽屉外空白不关闭抽屉，菜单在最上层。
- [ ] 未实机验证横竖屏切换、键盘、多点触控、菜单切页、输入保留、短屏按键可达性和引导遮挡。极宽屏单图满铺时人物可能裁边。

U1、U1b 由 full_viewport 交付视口与启动布局，U2 由 bottom_drawer 交付地图、抽屉、导航和输入并释放文件。U3 由 viewport_review 只读定位短屏固定操作区的问题，已交 U2 处理。用户要求不测试。

## 2026-12-15 重开 · 地图水产与畜牧造型

- [x] F32 中华鳖像乌龟。`line-water.ts` 选用 `pond-species.ts` 的扁平软背、浅色宽缘、长颈和管状吻，四足交替划水。
- [x] F18 泥鳅缺少辨识度。同一入口按品种切入九段细身和圆尾，加入口须、体侧纹与斑点，各段沿弯曲轨迹摆动。
- [x] L07 肉兔、L27 安哥拉兔像猪。`line-ranch.ts` 进入 `line-rabbits.ts`，两种兔子使用小鼻、双瓣嘴、长耳、收起的后腿和团尾，安哥拉兔额外带有蓬松体毛、颊毛和耳尖毛。
- [x] L29 家蚕过大、观感不适，行动一模一样。同一牧场入口进入 `line-silkworms.ts`，三片桑叶上的小蚕分别停歇张望、走走停停、低头吃叶，不同地块再错开起始时间。
- [ ] `production.ts` 的生产品种经 `lines.ts` 进入鱼塘或牧场，独立活动部件由生产线时钟驱动。用户要求不测试，实际视角下的辨识度、遮挡及动作观感尚未实机确认。

F4 由 pond_species、L4 由 rabbits、L5 由 silkworms 分别交付并释放文件。仅更改地图生产模型，保留生产规则、图标和二维卡片。

## 2026-12-15 重开 · 行驶中的车影抖动

- [x] 用户反馈车子的阴影抖动严重。原先车身按绘制帧前进，动态阴影贴图按 55～112 毫秒的间隔重绘。V2 由 brick_cars 只读复核车辆可见性与离屏残影，主代理接手 `scene.ts` 和 `backdrop.ts`。现在 `Harbor.frame` 将 `cars.tick` 的在场状态单独传给 `Backdrop.draw`，车辆在视口及其缓冲区内时每帧合成新阴影，最后一辆车离开后多刷新一次。保留方向光、昼夜雨天强度、车灯和静态背景缓存。
- [ ] 用户要求不测试。直路与转弯中的车影稳定性、隧道和离屏后残影、拖动与缩放中的边缘细节、车辆在场时的实际绘制开销均未实机验证。

## 2026-12-15 林间道路与车流

- [x] 地图边界增加九处通路。东西各四处、北面一处，四格宽林间道路与街区共用 `production-roads.ts` 铺装和路缘。`coast.ts` 接入静态路面和覆草隧道，`forest.ts` 保留随机采样顺序，只清理通道附近的树木。建造地块、镜头边界和存档保持不变。
- [x] 四种积木车沿道路间歇通行，行程起止都在隧道内。镇中心用广场南街，避开管理员步行路线。`interface.ts` → `Harbor.frame` → `traffic.tick` → `trafficCar.update` 更新位置、车轮和灯光，动态绘制层接收车辆和灯束。昼夜共用地图的夜色强度。
- [ ] 按用户要求未运行测试或预览。未实机确认林间树冠与洞口遮挡、弯道路缘、交会时序、车灯投影、页面返回、旋转与缩放后的画面。

R1 由 woodland_roads 交付道路、森林和海岸接入，V1 由 brick_cars 交付车辆及灯具，均已释放所有权。主代理接手路线、洞口、调度、主场景接入和资料。路径细节见[林间道路与车流](harbor-delivery.md#h40-林间道路与车流)。

## 2026-12-15 重开 · 水田水位

- [x] 用户指出水田水面高于地面，指定沿用田地默认水槽的围边。原水砖顶面 0.890，草地顶面 0.393。现由 `line-field.ts` 的 `paddyGround` 为 C13、C14、C22 替换整块草地，沿 L 形水域围一圈木挡板，前侧与沟共用挡板。以底板为零，泥底 0.04、水面 0.17、凸点顶 0.363、草地 0.393、木挡顶 0.45。原水泵的独立接水槽、桥面和收集箱保持原位。
- [x] `crops/parts.ts` 统一水位和泥底，`attachCrop` 按水位定位稻株、莲藕。`grain.ts` 与 `garden.ts` 补齐水下根茎，`transition.ts` 仅拉伸水上新生部分。生产卡六套天气版本的木边和暗部进入泥底层，水面到挡板内侧为止。保留原凸点、波光和生产规则。静态图见[作物地表审阅](art-reviews/crop-surfaces.md)。
- [ ] 用户要求不测试。未实机验证旋转、水下根茎遮挡、远近景、光照、采收和换种后的衔接。

G4 由 field3d 交付三维凹槽与围边，已释放所有权。P4 由 plot_card 提供生产卡边界和根位分析，只读。主代理整合水位、植株、卡片图层导出、静态审图和规范。

## 2026-12-15 重开 · 凸点对齐与水感

- [x] 已将对齐要求写入[积木凸点规范](development.md#积木凸点与水面)。用户指出上版凸点错位，撤回旧版水砖视觉结论。灌溉沟从 0.9 改为 1 格点距，水井改为中心单点，睡莲池只缩放植物，栈桥、喷泉落点、果园、水田及生产鱼塘按底板网格布置。广场按世界网格布置。`Kit.gridStud` 对传入的偏格坐标报错。
- [x] 二维水田的六套水面改用种植面投影生成，证据见[静态审阅](art-reviews/crop-surfaces.md)。`fish-animation.js` 在鱼与波纹之间加入按水域裁切的水砖。鱼塘与水田共用 `water-glints.js`，动态反光独立于凸点和砖缝。
- [x] 上版三维生产鱼塘仍用不透明平板。现由 `line-water.ts` 为河塘、海塘及空塘构建半透明深浅水砖。用户提醒复用港口海面，已撤下独立三维波光算法。`life.tick` 驱动 `water.ts`，海面和水砖共用波浪、反光、昼夜、降雨及远近景参数。`batches.ts` 和 `town.ts` 将水面放入动态绘制层，保留静态岸边。
- [ ] 用户指定不测试。未实机验证四向旋转、落位预览和缩略图，静止镜头与海面离屏时的波光，鱼体、藕节、植株和岸边遮挡，或切页、切天气后的表现。

G3 由 field3d 交付农田底板与灌溉沟，W2 由 water_decor 交付五种装饰，P3 由 plot_card 交付两类生产卡及反光，F3 由 fish_water 交付生产鱼塘。各项所有权已释放。主代理接手公共材质、网格、广场、合批、卡片水砖导出、审阅、规范与整合。

修正版最终生产构建 `npm.cmd run build:production` 完成，提示部分压缩后代码块超过 500 kB。未运行测试或浏览器预览。

## 2026-12-15 作物地表与种植环境

- [x] 用户反馈果树与耕地不搭，采纳首版方案。以运行目录 `src/content/game-data.json` 的 87 种作物为准。果园及林木共 30 种用草地（C05、C08–09、C11–12、C23–32、C43–46、C49、C67–73、C82–83、C87），糯稻、粳稻和莲藕用浅水田（C13、C14、C22）。其余 54 种保留耕地，包括以后可考虑另做园艺地的 9 种。林木暂与果园共用草地。
- [x] 两端按 `src/content/crop-surface.js` 选择地表。地图从 `production.ts` 取当前批次，空闲时取已选作物，`lines.ts` 和 `line-field.ts` 创建种植床。生产卡经 `canvas-ui.js` 的 `facilitySceneSource` 和 `loadFacilityScene` 按批次、天气加载图层，`plot-animation.js` 在根部画裸土或水线。水田与 C69–73 林木的卡片停用喷头及水滴。未改经营、存档或采收时间。
- [ ] 首版水砖视觉验收已重开，修正记录见上。首版半透明材质覆盖喷泉、池塘、桥、水井及吊桶、睡莲池、镇中心喷泉和睡莲池、岸边浪花、农田泵槽与灌溉沟。水田的水面与泥底分层，C22 地图藕节沉入水砖，卡片按成熟贴图水线裁切。
- [ ] 运行验收仍开放。待确认旧批次结束 → 换种 → 同种续批及切页重进时的地表、根位和喷水，天气切换、昼夜灯影、C22 采收过渡，以及五种装饰缩略图 → 摆放旋转 → 落地和移走时的透明混合。静态证据见[作物地表审阅](art-reviews/crop-surfaces.md)。

本次 G1 由 crop_groups 交付分类，G2 由 field3d 交付三维种植床与根位，W1 由 water_decor 交付五种装饰模型，P2 由 plot_card 交付生产卡图层。各项所有权已释放。主代理接手整合、原画与导出、公共材质、灯影、镇中心和莲藕水下层。

首版已完成 `npm.cmd run build:production`，草地、泥底和水砖的全部 18 个 WebP 已列入发布资源清单。首版构建提示 JSON 导入属性不一致和部分代码块偏大。未运行测试或浏览器预览。

## 右上菜单四列连续排布

用户指出「出售庄园」与底部三项之间出现空缺。M1（menu，独立上下文）负责 `src/view/canvas-ui.js` 的 `drawNavigationMenu` 及导航、语言入口说明。所有页面共用四列等宽网格，按原顺序逐行排列，行数和滚动范围按实际入口总数计算。22 项中，第五行依次为图鉴、任务、出售庄园、语言，第六行从左侧排列存档管理、设置。右侧余量不生成空白按钮，末行入口不加宽。图标、文案、红点、跳转与弹窗操作保持原样。未运行实机验证。

## 2026-12-14 任务页剩余九张支线卡片

用户截图显示「订单排产」「完成挑战订单」「完成一次远征」仍是粗描边图标。第 168 版只重绘了每日任务、全清、新增成就和缺失的矿业加工配图，任务页同一区域的九张新增支线仍取自初版 `objectives-07`。重新打开这九项的风格验收。

| 负责人 | 输入与交付范围 |
| --- | --- |
| R6 branch_art | 以现用任务卡的实物构图、细轮廓和分层材质重绘 3×3 原稿。按[清单 C](../assets/source/ui-icons/card-v2-c.json)排列订单排产、完成挑战订单、完成一次远征、与行脚商交易、逢涨出货、给角色送礼、收下回礼、使用时空胶囊、气球木匣。 |
| R7 branch_export | 导出九组 PNG 和 WebP。使用 `renderGoalCards` 的 `objectives/<id>` 配图路径，当前与已完成页签共用。保留任务、引导、存档与奖励行为。 |
| R8 branch_review | [静态复审](art-reviews/2026-12-14-branch-card-revision.md)对照截图前三项和同批其余六项，保留实际尺寸证据与原画来源。运行效果未验证。 |

## 2026-12-14 每日任务及成就卡配图返工

重新打开 [上一版图标审阅](art-reviews/2026-12-14-achievements-daily-icons.md)中的卡片风格结论。用户指出新增每日任务与成就配图风格不一致，并报告「加工矿业原料」卡片空白。原版把 32 像素菜单图当作卡片参考，遗漏了 `firstMiningProcessing` 的映射。原料加工、仓库、研究等任务卡实际通过 `renderGoalCards` → `feature` 在淡奶油色底板上显示较大的配图。

| 交付 | 边界与证据 |
| --- | --- |
| R1 cardart_a、R2 cardart_b | 内置绘图重新绘制 42 张新增成就、11 张每日任务和全清卡，补画矿业加工。图集 01–03 与 04–06 分别按 [清单 A](../assets/source/ui-icons/card-v2-a.json)、[清单 B](../assets/source/ui-icons/card-v2-b.json) 逐格对应。 |
| R3 export | `export-card-v2.mjs` 导出 55 对 PNG、WebP。保留成就入口奖杯、原 42 项成就及此前新增的 9 项支线。 |
| R4 cardmap | `taskArt.firstMiningProcessing` 指向 `objectives/firstMiningProcessing`，通过 `objectiveIconKeys` 登记。列表再次进入或任务完成后沿用同一张图。进度、回执、引导与奖励不变。 |
| R5 cardreview | [同尺寸静态审阅](art-reviews/2026-12-14-task-card-revision.md)按原有任务卡配图对照。运行效果未验证。 |

## 2026-12-14 每日任务与成就

[需求原文、奖励表与行为边界](tasks/2026-12-14-daily-tasks-achievements.md) · [任务](ui/pages/tasks.md) · [成就](ui/pages/achievements.md) · [存档](expansion/01-operations.md#15-任务金额与存档)

| 用户要求 | 完成条件 | 接入位置 |
| --- | --- | --- |
| 原 42 项迁至经营 → 成就，补充 42 项，同系列只看下一档 | 角色管理之后设入口，菜单直达。未达成按系列筛选，交接保留产值门槛。已达成列全档与有效时间，旧回执不补发、不补时间。成就无红点、前往或讲解 | `objectives.js`、`management-pages.js`、`canvas-ui.js`、`navigation.js` |
| 入门后每天随机三项，按当地自然日强制更换 | 从 11 项中按开放条件抽三个不同类别。只计抽取后成功操作。旧日先结达标奖励，再清未达标进度。回拨不重抽，离线不补抽，售庄保留 | `daily-task-pool.js`、`daily-tasks.js`、`world.js`、`main.js` |
| 任务页「当前」与每日奖励 | 主线、支线、今日任务依次显示。三项加全清卡和倒计时，完成留在原位。每项 150 普通研发点、200 个胶囊，全清另发 300 点、600 个，自动到账。任务、每日、成就分组提示 | `management-pages.js`、`main.js`、12 种语言包 |
| 补齐新手任务与引导 | 首次出货后追加订单、行商、角色三组共 9 项，45 项主线与支线有讲解。未解锁时讲条件，前往按目的地指导。玩家界面统一称「气球木匣」 | `objectives.js`、`manager-help.js`、`manager-help-text.js`、12 种语言包 |
| 保留旧档、累计统计与售庄进度 | 129 个一次性回执 ID，保留原 78 项条件与奖励。缺失三项账户字段按默认值迁移。旧档待领胶囊上限 377,600 | `world-save.js`、`objectives.js`、各成功经营动作 |
| 追加要求逐项独立绘制 | [64 枚图标](ui.md#任务与成就配图)覆盖入口 1、新成就 42、每日 11、全清 1、支线 9。入口用 `menu-achievements`，每日气球木匣用 `task-surprise`，其余 62 枚用 `objectives/<id>.webp`，全清 ID 为 `bonus`。原 42 项成就配图保留 | `public/ui-icons/`、`management-pages.js`、`canvas-ui.js` |

以 GitHub `main` 的 `47e17f9` 为基线，按[任务卡](tasks/2026-12-14-daily-tasks-achievements.md#11-任务卡)分配独立上下文。T1 logic 负责经营事件与结算，T2 save 负责存档，T3 ui 负责导航、画布和提交，T4 languages 负责 12 种语言，T5 icons 负责全部图标，T6 review 负责[独立审图](art-reviews/2026-12-14-achievements-daily-icons.md)，T7 docs 负责规则文档。图标范围更正后，原美术与审图负责人接续相同交付。T8 contracts 负责迁移六份测试中的旧接口与断言。

主线 17 项、支线 28 项、成就 84 项已接入。批量送礼模拟和换日投影使用独立的进度记录。批量回礼在所有回执均有效时一次提交。订单反馈在任务结算前记录本单收益，保存成功后才显示，避免重计同次到账的任务、每日和成就奖励。仓库的逢涨出货支线不触发常规出售按钮亮圈。

本次仅执行 Sites 最终构建与发布。未运行独立测试、预览或实机验证，长语言及 320 逻辑像素排版未验证。

## 2026-12-14 经营改良按功能独立绘制

**IC-14、IC-15 重新打开。** 用户指出独立构图可以配小图标，要求实际落实。保留 45 幅独立场景。PM 选用降价币、上箭头、双箭头、加号、刷新五种辅助标，分别表达费用下降、增益、提速、扩建、重置或替换。配方笔记、代管时长、市场预测保留单幅画面。延续同一版交付，由 exporter 独占 `scripts/export-tech-scenes.mjs`、`assets/source/ui-icons/raw/tech-scenes.json`、`public/ui-icons/tech/*.webp`，scene_review 独占 `docs/art-reviews/2026-12-14-tech-scenes.{md,json}` 与本地审图证据。PM 复核效果、圆底重心和遮挡。科技行为与界面布局保持不变。

IC-14、IC-15 已交回。42 项辅助标长边均为 28 像素，水产养殖周期、畜牧扩建分别上移 6、7 像素。两档圆底[静态复审](art-reviews/2026-12-14-tech-scenes.md)通过。正式构建成功，资源清单 2,180 项，Vite 提示部分分块超过 500 kB。未运行测试或实机预览。

用户指出同一个主图搭配符号无法直观展现科技功能，重新打开全部 45 项。每项新绘一个完整画面，以对象、动作或成果表现用途。统一像素风格、尺寸与圆底居中构图。保留 10 组顺序、科技键、研究树两档圆底、玩法、数值及存档。

本轮新建独立上下文。IC-10 由 illustrator 独占 `assets/source/ui-icons/raw/tech-scenes-*` 原稿与生成记录。IC-11 由 exporter 独占 `tech-scenes.json`、`scripts/export-tech-scenes.mjs` 和 `public/ui-icons/tech/<科技键>.webp`。IC-12、IC-13 由 scene_review 归档旧版导出和报告，独立审阅新原稿、成品及两档静态圆底并交付 `docs/art-reviews/2026-12-14-tech-scenes.{md,json}`。PM 对照科技效果、实际页面构图与映射整合。

IC-10 至 IC-13 已交回。六幅原稿裁出 45 个独立场景，畜牧、水产、矿业议价改用第六幅中的三种交易构图。96×96 成品以可见包围框中心为圆心，按 Alpha ≥ 128 计半径 44.65–45.37 像素。保留研究页 techArt 与画布 techIconPaths 路径。[静态复审](art-reviews/2026-12-14-tech-scenes.md)覆盖原尺寸、两档圆底及小尺寸。正式构建成功，资源清单 2,180 项，Vite 提示部分分块超过 500 kB。未运行测试或实机预览。

## 2026-12-14 经营改良圆底图标重绘（旧版，整版退回）

用户指出左上主体配右下角标在圆形背景中重心偏斜，要求全部重新绘制并统一大小。重新打开全部 45 项。PM 按研究树实际圆底制定本批尺寸，96×96 透明图中可见总高 84 像素，效果符号长边 36 像素，符号嵌入主体底部正中。保持同组共用主体、同效果共用符号。页面已有圆底、布局、科技效果和存档保持不变。

延续同一批美术交付。IC-7 由 art 独占 `assets/source/ui-icons/raw/tech-round*`、`scripts/export-tech-round.mjs`、`public/ui-icons/tech/*.webp`，重画全部主体和符号。IC-8 由 review 归档上版导出脚本与审图记录。IC-9 由 review 接收新原稿与成品，独占 `docs/art-reviews/2026-12-14-tech-round.{md,json}`。PM 对照 `src/view/research-tree.js` 的 42 像素图与直径 42 圆底、54 像素图与直径 58 圆底复核。

IC-7 至 IC-9 已交回。五张新原稿提供十个主体与十四个符号。45 张成品按 Alpha ≥ 128 计，主体高 70、组合高 84、符号长边 36 像素，最大可见半径 44.30 像素。[两档圆底静态复审](art-reviews/2026-12-14-tech-round.md)通过。旧脚本仅写入本地归档目录。正式构建成功，资源清单 2,180 项，Vite 提示部分分块超过 500 kB。未运行测试或实机预览。

## 2026-12-14 全部经营改良图标统一（旧版，已被上项替代）

用户指出第一批 18 张缺少统一性，重新打开图标任务，范围明确为全部 45 项。每组只用一个固定主体，同类效果共用原画和位置固定的右下角标。原有科技效果、次序、状态、存档、非科技入口及任务图标保持原状。

沿用同一批图标的交付链。IC-3a 由 review 将初版 18 张归入本地审图目录，调整初版导出和审图记录。IC-4 由 art 独占 `assets/source/ui-icons/raw/tech-unified*`、`scripts/export-tech-unified.mjs` 和 `public/ui-icons/tech/<科技键>.webp`。IC-5 由 research 独占 `src/view/research-page.js`、`canvas-ui.js` 及科技图标映射，统一研究树、查找、详情、前置和运行资源路径。IC-6 由 review 在原稿与成品交接后独立审阅，交付 `docs/art-reviews/2026-12-14-tech-unified.{md,json}`。PM 对照分组与效果复核图像和运行入口。

IC-3a、IC-4 至 IC-6 已交回。10 个主体与 14 个角标按 `tech-unified.json` 合成 45 张 96×96 图。角标在 (59,59) 起的 36×36 区域居中。研究页 `techArt` 与画布 `techIconPaths` 共用映射。[静态审图](art-reviews/2026-12-14-tech-unified.md)通过，市场和工房主体占比较小。正式构建成功，资源清单 2,180 项，Vite 提示部分分块超过 500 kB。未运行测试或实机预览。

## 2026-12-14 农业、畜牧、水产科技图标（初版，已被上项替代）

用户要求按科技效果重绘农业、鱼塘、畜牧的临时图标。原有 16 项共用行业图，鱼塘购置与升级借用设施图。PM 选定这 18 项，三张独立扩建图保持原样。行业以麦田、母鸡、蓝鱼区分，购置议价、升级改造、增产、加工、生产周期、制作专精分别用降价金币、工具、多份收获、齿轮、时钟、带星包装区分。

延续上一批经营改良图标交付。IC-1 由 art 独占 `assets/source/ui-icons/raw/tech-industries*`、`scripts/export-tech-industries.mjs` 和 18 张 `public/ui-icons/tech-{crop,livestock,fish}-{buy,upgrade,yield,processing,cycle,refining}.webp`。IC-2 由 research 独占 `src/view/research-page.js`、`src/view/canvas-ui.js`，接入节点、详情及资源表。IC-3 在素材交齐后由 review 独立审图，交付 `docs/art-reviews/2026-12-14-tech-industries.{md,json}`。PM 对照科技效果与实际接入点整合。保留科技数值、解锁、存档和任务图标。

IC-1 至 IC-3 已交回。节点和查找索引、详情、科技前置行共用 `techIcon`，18 张独立图已在 `uiIconKeys` 注册。[静态审图](art-reviews/2026-12-14-tech-industries.md)通过，26 像素下钟针、工具与降价箭头细节较弱。正式构建成功，资源清单 2,153 项，Vite 提示部分分块超过 500 kB。未运行测试或实机预览。

## 2026-12-14 料坊与工房科技拆分

用户要求在上一版合并分组基础上继续拆成料坊和工房两组，原提速等级归料坊，工房提速独立研发，两个科技键按工种对齐。用户明确只重绘两张提速图标，保留原有两张扩建图标。WS-1 复用上一版分组资料负责人 `rulesdocs`，单独编写[料坊与工房科技拆分式样](tasks/2026-12-14-processor-refinery-tech.md)。PM 对照现有费用、生产速率与存档入口整合。此次交付范围为新式样书，运行代码与素材保持原状，未运行验证或编译。

**WS-2 实装**。用户指定按上述式样修改。复用 WS-1 及永久产线分组的直接上下游负责人。各自独占下列成果，任务结束后交回 PM。

| 负责人 | 入口与交付边界 |
| --- | --- |
| tech | `src/game/advancement.js` 拆分报价、效果及开批速率，保留行业和夜班加成。`scripts/simulate-balance.mjs` 更新六项样例。 |
| save | `src/platform/world-save.js` 在主备档与导入读取时迁移旧键，保持稀疏存储和批次快照。 |
| research、locale | 前者负责 `src/view/research-page.js`、`canvas-ui.js` 的分组、图标与等级显示，后者负责 `src/i18n/game-text.js` 与 12 种语言的 game、research 词条。 |
| art → review | 前者交付 tech-speeds 原稿、登记、导出脚本和两张提速 WebP，后者独立记录审图证据。保持两张扩建原图。 |
| cases、rulesdocs | 前者负责 tests 下回归用例，后者同步 README 和 docs 中的现行规则、UI 及式样统计。 |

差异说明：原式样 §1 把采用分类曲线的科技数多计 1 项。45 项扣除 6 项扩建、8 项短表和配方笔记后为 30 项，其中提速类 14 项。总费用与上限按新式样执行，替代 AGENTS.md 中的早期 38 项统计。

WS-2 已交付，所有权已交回。PM 核读改动和接口。主备档与导入共用读取转换，生产及估算按工序取速率，全满任务和开发发放沿用定义汇总。[静态审图](art-reviews/2026-12-14-tech-speeds.md)通过。最终 `npm run build` 成功，Vite 提示部分压缩后分块超过 500 kB。新增 `tests/processor-refinery-tech.test.js` 并更新原用例。未执行测试、模拟或游戏预览，旧档实机恢复、失败回滚和多语言窄屏显示未验证。

## 2026-12-14 永久产线科技

用户指出料坊与工房科技误归通用。PL-分类沿用同一功能的负责人，`tech` 已释放科技定义，由 `research` 接手 `advancement.js` 和 `research-page.js`，`locale` 负责分组名映射和语言包，`rulesdocs` 同步现行式样，`cases` 更新分组断言。研究树和查找筛选在矿业与市场之间列「料坊与工房」，依次展示料坊工房提速、料坊扩建、工房扩建。通用组不再显示这三项。行业加工提速与制作专精仍归对应行业。科技键、等级、费用、前置和效果保持原值。

用户要求先写[永久产线科技式样书](tasks/2026-12-14-permanent-production-lines.md)，费用由设计方确定。用户确认田地、养殖场、鱼塘、矿洞、料坊位、工房位各设一项经营改良，每项 100 级。每升一级立即增加一条实际产线，独立于金币购买名额和价格。售庄保留数量，按 1 级空闲状态重建。畜牧、水产、矿业各以解锁本类首个品种为研发条件。

| 任务 | 规定交付 | 范围与证据 |
| --- | --- | --- |
| PL-1 · `line_rules` · 独立新上下文 | 上述式样书，单一文件所有者 | 逐级费用与累计值、获得产线与金币购买顺序、售庄、读档、任务、界面和验收用例。输入取自用户确认、经营式样 §1.1、§1.3–1.5 和经济准则 E-09、E-11、E-17。 |
| PM · 需求跟踪与整合 | 本清单 | 对照经营改良、设施与工位报价、售庄、存档长度校验、任务计数的现行规则，区分现行行为和变更目标。 |

第 09 项由 PL-1 同一负责人修订。用户确认六类产线各自按本周目加入顺序从上往下排列。开局已有的线在上，周目中研发和金币购买的线按取得先后追加在下。验收覆盖先买、再研发、再买、读档和售庄后再买。工位争料规则保持不变。

第 12 项由 PL-1 同一负责人澄清。用户询问新增工位的争料顺序是否也要调整。按 `src/game/world.js` 的 `orderedStations`，手动优先、订单、普通依次取料，同档按料坊和工房共用的本周目加入序号升序。验收区分同档先加入与跨档高优先级先取料。

用户已确认六项扩建科技的[图标设计](tasks/2026-12-14-permanent-production-lines.md#37-图标绘制规格)，并要求按整份式样书编写代码。实装各项使用独立新上下文，研究按钮提示复用同一负责人。PM 汇总源码及素材交接。

| 负责人 | 交付文件 | 接入与验收依据 |
| --- | --- | --- |
| tech | `src/game/advancement.js` | 六项独立费用、品种前置、报价复核、扣点和追加。任务由 `objectives.js` 读取总等级与工位数，沿用 `main.js` 保存前结算回执。 |
| lines | `src/game/production-lines.js`、`world.js`、`development-tools.js` | 共用产线创建、金币购买和售庄重建逻辑。开发发放按各类等级差追加。 |
| save | `src/platform/world-save.js` | 存取与导入按各类扩建等级校验数量上下界，沿用旧档缺键为零。 |
| research、sale | `src/view/` 下的 `research-page.js`、`canvas-ui.js` 与 `management-pages.js`、`production-pages.js` | 研究树、查找、详情共用六张图标，按报价展示前置与效果。购买显示动态容量与价格，售庄两步显示六类开局数。 |
| locale | `src/locales/*/{game,management,research}.js` | 12 种现有语言同步科技、单位、前置条件及开局信息。 |
| art、review | `assets/source/ui-icons/raw/tech-lines.*`、`scripts/export-tech-lines.mjs`、`public/ui-icons/tech-*-lines.webp`、[审图记录](art-reviews/2026-12-14-tech-lines.md) | 原图、成品和 42、54 像素静态合成已审阅。实际画布未验证。 |
| rulesdocs、cases | 经营式样、经济准则、开发文档及 `tests/` | 按扩建式样同步 44 项科技、2,937 级、224,323,341 高级研发点及相关回归用例。仓库 AGENTS.md 中 38 项的统计对应扩建前版本。 |

PM 已完成源码整合，测时脚本 `scripts/lib/time-cost-scenarios.mjs` 同步传入升级报价。[扩建回归用例](../tests/permanent-production-lines.test.js)覆盖报价、混购顺序、争料、跨轮、数量上下界与读档。最终正式构建 `npm run build` 成功，生成 `dist/`，Vite 提示部分压缩后分块超过 500 kB。未运行测试或预览。升级保存、跨周目重建、旧档导入、窄屏大字号与末行操作等运行行为未验证。

## 2026-12-12 排产绑定

用户反馈：「当前订单中心的排产会自动调整产线，但是如果减少产线的话，除了商品，其他产线是需要用户手动来调整是否需要减少。这样的体验最终不大好。」用户要求排产时给产线打绑定订单的标签，卡片显示「排产 ×N」，一条产线可绑定多张订单；减少排产时自动撤下只绑定本订单的产线，共用产线全部订单清零后才撤。规则与任务卡见[排产绑定](tasks/2026-12-12-order-plan-binding.md)。完成条件：排产写入绑定与共用；拉杆下限按可撤产线计算，减线与拉杆为 0 时上游按比例修剪；删除多余线；确认校验改为可撤产线与未绑定产线；交付或放弃时解绑、按订单链转绑最小 ID 订单或清空归零产线；手动换配方、清空、批量更换与停止作用于排产线时弹「改动排产产线」确认并解绑；三种视图显示「排产 ×N」；存档 `plans` 读写与失效 ID 清理。接入点：OPB-1 `src/game/order-plan.js`、`src/game/world.js`、`src/main.js`（`orderActions`）；OPB-2 `src/platform/world-save.js`；OPB-3 `src/view/production-pages.js`、`src/locales/*/production.js`；OPB-4 `docs/game-design.md`、`docs/ui/pages/orders.md`、`docs/ui/pages/fields.md`、`docs/ui/pages/workshop.md` 与四份旧任务卡修订指引。待确认：订单结束转绑最小 ID 订单与「优先」排产线不解绑按式样书待确认 1、2 写入正文；批次作废与退料、放弃确认弹窗是否补提示见式样书待确认 3、4。状态：未验证（未运行编译、测试或游戏）。

## 2026-12-11 远征与岗位专长审查修正

用户审查[岗位专长](tasks/2026-12-11-manager-role-passives.md)与[远征商队](tasks/2026-12-11-merchant-expedition.md)实装后提出以下要求：

- 有待领取的远征奖励时，从入口进入行脚商直接打开「远征」页签，保留该行为。
- 远征在途时允许用时空胶囊加速：剩余时间每开始 1 分钟 100 个，不受任务管理员专长影响，扣胶囊与发放锁定奖励在同一事务提交，世界时钟与当日发车次数不变。
- 补齐货值进度条的门槛刻度与「门槛 X · 满载 Y」标示、装货区标题「（最多 3 种）」及底栏文案「预计返还」／「预计带回」。
- 同步 `AGENTS.md` 时空胶囊条目、两份式样书的实装状态与「实装差异与衔接」、[时空胶囊式样](expansion/10-time-capsule.md#105d-远征加速)、行脚商页面说明与游戏设计远征段落。

状态：源码与文档已修改，构建、运行与交互未验证。

追加：用户要求远征选择界面按方案一改版——商路改为三格并排选择块，下方只显示选中路线详情；选货点选后默认装 `min(可装上限, max(1, 库存 − 常驻保留量))` 件；选货列表每行显示「最多可装 N 件 · 估值 X」并按该估值降序；切换商路保留新路线允许等级的货并把件数夹到可装上限，有货被移除时短提示；货值不足提示改为「还差 X 达到门槛」，底栏与确认弹窗共用。同步[远征商队式样](tasks/2026-12-11-merchant-expedition.md)第 6.2 节与第 10 节及行脚商页面说明。追加项状态：源码与文档已修改，构建、运行与交互未验证。

追加：用户反馈岗位专长「现状看着太累了」。资料弹窗「岗位专长」改为与「回礼比例」相同的左右对齐行：首行「岗位专长｜专长名」，满级为「专长名（已满）」；每项效果一行，值为「当前 → 下一级」，满级只写当前值，0 级写 0 级数值，不再显示「1 级解锁」句；行脚商 4 项，订单、研发、庄园各 2 项，逐项分行。远征「时空胶囊加速」按钮与订单页胶囊加速一致，显示时空胶囊图标与所需数量，随剩余时间实时变化，不足时灰显，点按打开确认弹窗。同步[岗位专长式样](tasks/2026-12-11-manager-role-passives.md)第 6.2 与第 10 节、[远征商队式样](tasks/2026-12-11-merchant-expedition.md)第 5.5 与 6.2 节及 `docs/ui.md`。追加项状态：源码与文档已修改，构建、运行与交互未验证。

追加：用户要求行脚商页签顺序改为「远征 ｜ 买入 ｜ 卖出」；未指定页签时默认仍打开「买入」，有待领奖励时从入口进入直接打开「远征」不变。同步[远征商队式样](tasks/2026-12-11-merchant-expedition.md)第 1、6.1、6.2、8、9、10 节与行脚商页面说明。追加项状态：源码与文档已修改，构建、运行与交互未验证。

追加：用户要求行脚商未指定页签时默认打开「远征」，不再默认「买入」；页签顺序仍为「远征 ｜ 买入 ｜ 卖出」，「行脚商已换货」提示只在买入或卖出页打开时触发。同步[远征商队式样](tasks/2026-12-11-merchant-expedition.md)第 1、6.2、9、10 节与行脚商页面说明。追加项状态：源码与文档已修改，构建、运行与交互未验证。

## 2026-12-11 岗位专长与远征商队

用户要求实装[岗位专长](tasks/2026-12-11-manager-role-passives.md)和[远征商队](tasks/2026-12-11-merchant-expedition.md)。各成果使用独立代理上下文，文件按以下边界交接。

| 任务 | 所有者 | 成果与实际入口 |
| --- | --- | --- |
| MP-A | `affinity` | 好感与运营逻辑。`managers`、`advancement`、`market`、`merchant`、`orders`、`quality` 从各自经营入口计算有效好感。 |
| MP-P | `production` | `world` 和 `capsules` 接入开批、完工、集中快进、换日和周回。 |
| MP-UI | `passive_ui` | 资料、送礼与生产加速视图及词条。 |
| EX-G | `expedition` | `expedition` 提供报价、装货、出发与领取；`main` 提交事务；`world-save` 校验主档及导出结构。 |
| EX-UI | `merchant_ui` | 行脚商第三页签、货物选择、三态界面、地图和菜单提示。 |
| EX-ART | `expedition_art` | 透明原图、可复现导出脚本及三枚路线徽标。主代理完成[独立静态审图](art-reviews/2026-12-11-expedition-routes.md)。 |
| 集成 | 主代理 | 售庄确认、订单交付报价、说明与源代码核对。 |

衔接与式样差异：

- 世界时钟是经营累计时长。开批事件映射到当地墙钟，决定 22:00–06:00 夜班速率。快进覆盖的续批沿虚拟开批时间计算，世界时钟保持原值。
- 旧槽位无独立 ID，以各类别的稳定数组索引作为被动随机流标识。设施快进首批与续批的快照产量不同且聚合命中时，按该随机流分配首批是否命中。两处补齐均沿用现有存档结构。
- 行脚商有效好感为 0 时沿用原求购随机调用，以保持相同种子下的结果。生效后使用 30 票抽样。
- 远征普通研发点使用现有字段 `basicResearchPoints`。出发和领取使用正常动作事务，换日保留进行中商队，售庄保留日额度并清空商队。存档主档和封套版本保持 3 和 2。
- 订单标准完成时间仍按目标商品满载工房计算。常驻畜牧和矿业速率应用于稳态产出及供料排产，工房标准时间不取上游供料量。
- 研究抽取与订单立即交付沿现有直接操作，在报价过期时刷新并等待下次点击；送礼、胶囊、远征和售庄沿确认弹窗重核。
- 货架后台换货与远征装货分开，远征确认继续按自身库存与奖励报价重核。一键装货无候选时保留玩家手选。界面文案与路线名覆盖 12 套语言，320 逻辑像素下的上限以画布布局源码推算。

状态：源码已实装，远征徽标已通过静态审图。测试、构建、存档往返、浏览器交互和多语言排版未验证。

EX-UI-F1：用户要求移除远征确认的「报价已更新」提示。确认弹窗刷新货值、奖励与留存影响，出发动作按实际条件重核。报价重核失败时保留最新预览和确认操作。已移除确认弹窗提示、对应的 12 套词条及出发重核失败时的通用报价提示。构建与交互未验证。

## 2026-12-11 庄园拾遗

用户要求按[庄园拾遗式样](tasks/2026-12-11-estate-surprises.md)完成大地图在线惊喜。

- 账号状态、奖励与单线快进已接入 `src/game/estate-surprise.js`、`src/game/capsules.js` 和存档读写。领取经 `src/main.js` 提交奖励、任务统计与拾遗状态。
- 前台计时跨子页面，待领木匣随地图停放及重挂。界面以日期、领取序号和周回状态衔接换日、并发领取与售庄。地图交互与 12 套提示词条已接入。
- 三色素材已完成独立静态审图，包含昼夜地图上的 32×48 实寸对照。原图、发布版本与证据见[素材审阅](art-reviews/2026-12-11-estate-surprises.md)。

状态：源码已实装。游戏构建、运行和交互未验证。

## 2026-12-11 各页面卡片缩小放大档位持久化

用户反馈各页面卡片的缩小／放大档位未写入数据库，每次重启游戏都需要重新调整。改为通过存档设置持久化保存各页面的卡片缩放／紧凑档位。
- CZ-1（状态与存档设置）：`world.settings.cardZoom` 持久化保存 `{ C, L, F, M, I, P, warehouse, orders }`，其中田地 `C`、畜牧 `L`、鱼塘 `F`、矿洞 `M`、料坊 `I`、工房 `P` 各自独立保存 `0`（普通）／`1`（紧凑）／`2`（最小图块），仓库 `warehouse` 与订单中心 `orders` 各自独立保存 `0`（普通）／`1`（缩小）；经 `updateSettings` 静默提交存档事务写入 IndexedDB（随存档导出／导入），出售庄园后保留；旧档缺少该字段时各项默认按 `0`（普通）处理，不提升 `schemaVersion`。
- CZ-2（视图接入）：六类生产页、仓库与订单中心的缩小／放大控件改为从 `world.settings.cardZoom` 读取并经 `updateSettings` 写入对应档位。
- CZ-3（文档同步）：同步 `docs/ui/pages/fields.md`、`docs/ui/pages/workshop.md`、`docs/ui/pages/orders.md`、`docs/ui/pages/warehouse.md` 与本清单。

状态：CZ-1／CZ-2／CZ-3 已实装，PM 已读 diff，最终 `npm run build` 成功；未运行测试与游戏预览，持久化读写、旧档兼容及各页面交互未验证。

## 2026-12-11 排产减线可选腾空上游与批量管理订单标签

用户要求两项改动：1. 订单排产减线时，二级和一级上游产线是否腾空由玩家决定，默认不腾空，勾选复选框后腾空；2. 批量管理产线时，列表显示产线是否为订单。规格与任务卡见[排产减线可选腾空上游与批量管理订单标签](tasks/2026-12-11-order-plan-clear-upstream.md)。
- OPCU-1（`src/game/order-plan.js`）：`planOrderLines` 新增 `clearUpstream`（默认 `false`），`T < E` 且 `clearUpstream === true` 时先撤订单商品产线并扣减计入用量，再按拓扑序（消费者先于原料）跳过任一已接受订单的商品，逐条撤下多余非「优先」上游产线并级联扣减；`applyOrderLines` 校验撤下项属于本订单生产链，商品线不在其他已接受订单生产链上、上游线不为任一已接受订单商品，手动「优先」工位仍拒绝。
- OPCU-2（`src/view/order-page.js`、`src/view/production-pages.js`、12 语言 `orders.js`）：排产预览弹窗在拉杆值小于当前产线数时于拉杆下方显示默认未勾选的「同时腾空上游产线」复选按钮（词条 `orders.plan.clearUpstream`），切换即重算方案、预计完成时间与变更页签，拉杆值不小于当前产线数时隐藏；六类设施与工坊的批量管理列表为订单商品或其上游原料产线显示「订单」标签（复用 `production.common.orderTag` 与 `selectionGrid` 的 `orderTags` 样式）。
- OPCU-3（文档）：新建任务式样并同步 `docs/game-design.md`、`docs/ui/pages/orders.md`、`docs/ui/pages/fields.md`、`docs/ui/pages/workshop.md` 与本清单。

状态：已实装，PM 已读 diff，最终 `npm run build` 成功；未运行测试与游戏预览，界面显示与交互未验证。

追加（OPCU-3b）：用户补充两项需求：1. 产线订单标签显示涉及的订单数「订单×N」（N 为生产链包含该物品的已接受订单数，覆盖田地、畜牧、鱼塘、矿洞、料坊、工房的普通卡、紧凑卡、最小视图与批量管理列表）；2. 排产腾空上游复选框显示本订单生产链之外直接消耗上游原料的其他产线数（「同时腾空上游产线（N 条在用）」），勾选后每张共用上游撤下卡片左上角同步显示「{设施位置} · N 条在用」（含其他订单与普通产线）。规格与文档已同步至[排产减线可选腾空上游与批量管理订单标签](tasks/2026-12-11-order-plan-clear-upstream.md)、`docs/game-design.md`、`docs/ui/pages/orders.md`、`docs/ui/pages/fields.md`、`docs/ui/pages/workshop.md` 与本清单。追加项状态：OPCU-1b/2b/3b 已实装，PM 已读 diff，最终 `npm run build` 成功；未运行测试与游戏预览，界面显示与交互未验证。

修订（OPCU-3c）：按用户澄清调整排产减线腾空上游交互——移除单一全局复选按钮「同时腾空上游产线」与 `orders.plan.clearUpstream` 词条，`planOrderLines` 移除 `clearUpstream` 参数与顶层 `upstreamUsers`，改为在 `T < E` 时返回商品层必撤 `changes`（无复选框）与按拓扑序级联计算的多余非「优先」上游撤线 `optionalChanges`；「中间产物」「原料」页签每张可选上游产线卡片右上角各自带一个默认未勾选的复选框（点击卡片切换勾选），页签上方提供「全选」与「取消选择」按钮（复用 `production.manage.selectAll`／`deselect`／`allSelected`，未选时禁用原因 `orders.plan.noneSelected`「还没选要腾空的产线」），共用上游卡片左上角继续显示「{设施位置} · N 条在用」；确认时提交商品层撤线与已勾选的上游撤线，拖动拉杆或确认失败重算时清空勾选状态。已同步[排产减线可选腾空上游与批量管理订单标签](tasks/2026-12-11-order-plan-clear-upstream.md)、`docs/game-design.md`、`docs/ui/pages/orders.md` 与本清单。修订项状态：OPCU-1c/2c/3c 已实装，PM 已读 diff，最终 `npm run build` 成功；未运行测试与游戏预览，逐卡复选框与全选/取消选择交互未验证。

修订（OPCU-3d）：按用户澄清调整订单数显示位置——田地、畜牧、鱼塘、矿洞、料坊、工房的普通卡、紧凑卡、最小视图与批量管理列表统一显示「订单」标签（不加 `×N` 订单数）；更换配方／品种选择弹窗（`replacementChoices`）按当前已接受订单显示「订单商品×N」与「订单原料×N」（N 分别为以该物品为商品、或以上游原料包含该物品的已接受订单数），保留订单商品在前、订单原料次之的排序；`orderItemTags(world)` 返回 `{ products, materials, productCounts, materialCounts }`。已同步[排产减线可选腾空上游与批量管理订单标签](tasks/2026-12-11-order-plan-clear-upstream.md)、`docs/game-design.md`、`docs/ui/pages/orders.md`、`docs/ui/pages/fields.md`、`docs/ui/pages/workshop.md` 与本清单。修订项状态：OPCU-1d/2d/3d 已实装，PM 已读 diff，最终 `npm run build` 成功；未运行测试与游戏预览，选择弹窗订单数与卡片显示未验证。

修订（OPCU-3e）：按用户要求精简选择弹窗小卡片文字——更换配方／品种选择弹窗（`replacementChoices`）不再分写「订单商品×N／订单原料×N」，统一显示「订单×N」（N 为生产链包含该物品的已接受订单数），排序规则不变（订单商品在前、订单原料次之）；产线卡片与批量管理保持「订单」标签不变；`orderItemTags(world)` 返回 `{ products, materials, counts }`。已同步[排产减线可选腾空上游与批量管理订单标签](tasks/2026-12-11-order-plan-clear-upstream.md)、`docs/game-design.md`、`docs/ui/pages/orders.md`、`docs/ui/pages/fields.md`、`docs/ui/pages/workshop.md` 与本清单。修订项状态：OPCU-1e/2e-picker/3e 已实装，PM 已读 diff，最终 `npm run build` 成功；未运行测试与游戏预览，选择小卡片显示未验证。

## 2026-12-10 汉方与中药配方扩展

用户要求按[配方式样](tasks/2026-12-10-kampo-tcm-recipes.md)制作新配方并使用绘图技能。目标为新增 24 种原料、28 种中间产物与 34 款有明确包装的商品，交付 86 个像素物品图标、19 种作物／牲畜／水产的设施资源与 12 语言显示名称。按照生产投入和研发前置接入现有设施与研究抽取。用户已授权内容生成和全部资源齐备后的最终检查与构建。

| 所有者 | 任务卡入口与完成证据 | 独占成果物 |
| --- | --- | --- |
| catalog | 式样录入后生成运行目录；比对既有 839 项和 837 个研发记录；修复开局验收的普通研发点账本和研究入口 | 扩展式样 01、02、04、05、06、07、08、09，目录规则、运行目录、任务金额上限、简中生成包、经济验收脚本 |
| crops | 种植选择进入首次生长、采收、续批；交付四期、保留植株成年底图、根位和设施场景 | C74–C87 作物源图、成品、作物登记 |
| livestock | 养殖选择进入同 ID 进食动画，收获使用正式产物图；交付马鹿成年态和乌头驴三期 | L31–L32 牲畜源图、成品、畜牧登记 |
| fish | 养殖选择进入对应河海设施和三期活体循环；交付相应背景登记、活体选择及同 ID 场景 | F31–F33 水产源图、成品、水产登记 |
| items | 按同 ID 从库存、配方图鉴、收获和矿车取图；提交透明网格原图、96×96 成品和裁切登记 | 86 项 `assets/source/items/`、`public/wiki/icons/` 新增素材 |
| i18n | 现有 11 语言包读取同 ID 的品名和养殖对象；交付名称、注释与术语出处 | 11 语言新增物品及对象名称、术语表 |
| review | 对照已认可图片审查各项源图与成品，记录通过、返工和缺证据项 | 汉方与中药素材审图报告和证据清单 |

所有工作使用本任务新建的同目标上下文。按现有整百任务规则出现 `collection900`，沿用图鉴通用词条、奖励及回执；已退役 `itemCollection` 保持退役。八款未投铝的药品使用纸质密封包装，四瓶使用玻璃，一罐使用铁。新设施素材沿用真实批次与加载门禁。

交付已完成。两次目录生成的四份产物逐字节一致，原有 839 项与 837 个研发记录逐项一致，新品项最近周期差为 11,000 毫秒，12 语言包的品名与对象名键均对齐。内容检查、独立式样复算、平衡检查、美术技术检查和正式构建通过。86 图标、14 作物、2 畜牧、3 水产和 5 矿洞详情的源图与成品通过[静态审图](art-reviews/2026-12-10-kampo-tcm-4sector.md)。真实画布的动画循环、采收过渡、交互与多语言显示未验证。

## 2026-12-08 全员送礼后卡片无台词与表情（重开 2026-11-23（三十七））

用户反馈角色管理列表单人送礼有台词和表情变化，全员送礼没有。根因：确认按钮先 `panel.close()` 再 `queueManagerReplies`；关闭弹窗时 `returnToRecordedParent` 已截取页面状态并 `history.back()`，后退恢复用该快照覆盖页面，删除随后写入的 `managerReplyRoles`，卡片回到日常台词与 smile。单人送礼的 `closeManagerGift` 在截取前排队，故正常。任务卡 GIFT-REPLY-1（单一所有者，仅 `src/view/manager-page.js` `giftAll` 确认分支）：改为先排队各角色收礼台词（心愿 happy／否则 smile）再关闭弹窗；失败分支、台词与表情规则、单人送礼、canvas-ui.js 不变。状态：已实装，PM 已读 diff；未运行测试或游戏，卡片台词与表情画面未验证。

追加（GIFT-REPLY-2）：用户要求节约性能，只有当前屏幕显示的角色出现台词和表情。`canvas-ui.js` 目录卡片绘制时按滚动观察者把各角色卡片是否与列表可视区相交记入闭包 `managerCardOnScreen`（不进视图状态与历史快照，只在 `locals[current]` 页面登记）；`queueManagerReplies` 只为可见角色排队，屏幕外角色不建气泡、不挂起播放，滚到时显示日常台词与 smile。docs/ui.md、全员送礼任务卡同步。状态：已实装，PM 已读 diff 并核对页面滚动区状态与观察者即时调用；PM 最终构建成功；未运行测试或游戏，画面未验证。

追加（GIFT-REPLY-3）：用户改为屏幕外角色也建立气泡（卡片平时显示资料信息，不是日常台词位置），经确认选择「直接整句显示」。`queueManagerReplies` 恢复为全部收礼角色排队；屏幕外角色以 `enqueue(line, { complete: true })` 排队（`manager-speech.js` 新增选项，回复成为当前句时直接显示整句），表情同步切换，不逐字、无打字音，滚入屏幕后累计停留 3 秒结束（PM 决定，与逐字播完后的停留相同）。docs/ui.md、全员送礼任务卡同步。状态：已实装，PM 已读 diff；PM 最终构建成功；未运行测试或游戏，画面未验证。

追加（GIFT-REPLY-4）：用户要求不论屏幕内外，气泡消失时间一致。全员送礼的回复共用按真实时间的截止时刻（确认时 `performance.now()` 起，最长一句逐字时长＋3 秒）：`manager-speech.js` 新增 `managerSpeechTypingMs`、`managerSpeechReadMs` 导出与 `enqueue` 的 `startsAt`/`endsAt` 定时回复，到期不论可见都结束；屏幕内卡片逐字进度随时钟推进，滚出期间不出声，重新可见首帧跳到应到位置且无音效；屏幕外仍整句。不带 `endsAt` 的单人送礼与横幅保持可见计时。docs/ui.md、全员送礼任务卡同步。状态：已实装，PM 已读 diff 并核对每帧 `now` 同为 `performance.now()`；PM 最终构建成功；未运行测试或游戏，画面未验证。

## 2026-12-07 订单当前产能加单位

用户反馈订单中心「当前产能 +232 件」看不出单位，到仓库图表才确认是每小时。用户决定只加单位「件/小时」，正负号与颜色保留，仓库图表不改。同批反馈的出售庄园原因提示，用户决定本次不做。任务卡：OR-1，子代理 order-rate，可编辑 `src/view/order-page.js`（仅 `hourlyChange`）、12 种语言的 `orders.js`、`docs/ui/pages/orders.md`；未授权验证。新增 12 种语言 `orders.perHour`（如「{count} 件/小时」「{count} units/h」），`hourlyChange` 改用该键，红色原因值不加单位，`orders.pieces` 不变。状态：已实装，PM 已读 diff；未运行编译、测试或预览，hi-IN 长数值可能超出注释上限并按排版规则缩字号，画面未验证。

## 2026-12-07 留存数量与原料分配的说明

用户反馈「加工保留量」与工位「用料优先级」说明严重不足，玩家不知道用途。用户采纳的方案：改名为「留存数量」「原料分配」，各配一句用途说明；在留存数量弹窗和工位详情加「？」，由当前页面的管理员举例讲解（工坊按工位所属的料坊或工房管理员）。规则与任务卡见[说明任务卡](tasks/2026-12-07-reserve-priority-help.md)。订单页「？」改为通用 `ui.pageHelp(topic, role)`，留存数量弹窗与工位「原料分配」行接入，讲解期间粘贴不改动弹窗输入。追加：用户认定有「？」后不需要灰字说明，删除 `priorityHint`（含 12 种语言词条）；「原料分配」行移到产物名称下方、「当前库存」正上方，空工位时位于「等级」下方，产量飘字锚点仍在当前库存行。12 种语言改名并新增讲解词条，出售、行脚商、任务、帮助、引导与保存浮字同步改名，三份文档同步。状态：已实装，PM 已读 diff；未运行编译、测试或预览。待确认：部分外语译名为缩写（en「Allocation」、de「Zuteilung」等），de／pt 标题、vi 标签与 de／hi 说明略超注释上限，11 种译文未经母语审阅；横幅下沉、讲解遮罩与「？」位置未实机验证。

## 2026-12-07 隐藏商品等级与来源类别

用户认定商品等级与来源类别（单类／双类／三类／四类）是内部开发属性，不向玩家展示。删除图鉴详情徽章、图鉴来源类别筛选、工房工位卡来源类别标签与料坊工位卡来源标签，清理对应文案。图鉴与仓库详情副行统一为：原料「原料 · 来源」、中间产物「中间产物」、商品「商品」。「商品」页签保留按等级排序。规则与任务卡见[隐藏属性任务卡](tasks/2026-12-07-hide-internal-attributes.md)。副行由 `itemSubtitle` 统一生成，原料取类型页签文字「原料」。原料细分名 `typeLabel` 与 12 个语言包的 `management.kindLabel`、`management.filters.complexity` 已删除；`filters.type` 注释补写副行用途。图鉴页文档同步删除已无对应按钮的「查看研发」行。状态：已实装，PM 已读 diff（含一次退回：原料副行原显示细分名「作物」等）；未运行编译、测试或预览，画面未验证。

## 2026-12-07 删除查找节点的用途筛选

用户要求删除「研究 → 查找节点」的用途筛选。用途分类（纺织与染料 30 项、药草 21 项、酿造 24 项，共 75／839 项）只在该弹窗使用。规则与任务卡见[用途筛选任务卡](tasks/2026-12-07-remove-finder-crop-use.md)。删除 `research-page.js` 的 `cropUseRanges`、`cropUses`、`cropUseLabel` 与查找节点的用途页签和过滤，删除 12 个语言包的 `research.cropUse`，研究界面文档改为「可按类型和来源筛选」。同步删除 farm-content 技能中已失效的「追加 `cropUseRanges`」「追加 `livestockArt`」步骤，视图所有者一栏改为按任务卡设置。状态：已实装，PM 已读 diff；未运行编译、测试或预览，弹窗画面未验证。

## 2026-12-07 未解锁剪影、PT50 头图与研究页畜牧图标

用户要求：图鉴详情 PT50 头图改用物品图标（原场景图为缺陷）；研究页畜牧配方使用动物名与 `livestock-<ID>` 活体选择图；图鉴和生产链中的未解锁物品图标显示为剪影，名称与点击不变。规则与任务卡见[剪影任务卡](tasks/2026-12-07-locked-silhouettes.md)。PT50 头图改为物品图标，删除 `public/art/scene-composite-gift.webp`、资源清单条目与预载登记，源图保留。研究页 `researchIcon` 对 L 类返回 `livestock-<ID>`，删除旧映射表，品质列表不变。剪影在原纹理加载后用 canvas `source-in` 生成一次，按图标 URL 缓存，随图标 LRU 释放；`tile`、`feature`、`item`、`detailRows` 与树卡片新增 `silhouette` 开关。状态：已实装，PM 已读两项任务 diff；按用户要求未运行编译、测试或预览，画面与运行时（含 `CanvasSource` 绘制 Assets 纹理）未验证。追加：用户同意删除文档中已无对应代码的「查看研发」描述，PM 将图鉴页与 game-design 图鉴段改为按现行代码描述。

## 2026-12-07 雨夜不显示萤火虫

用户要求晚上下雨时不出现萤火虫。萤火虫亮度乘以 (1 − 雨势)，随 8 秒晴雨过渡淡出淡入。规则与任务卡见[雨夜萤火虫任务卡](tasks/2026-12-07-rain-fireflies.md)。状态：已实装，PM 已读 diff，最终 `npm run build` 成功；雨夜画面与过渡未实测。

## 2026-12-07 经营改良详情等级表

用户要求经营改良全部科技详情弹窗底部增加列表，逐级显示等级、高级研发点消耗（图标）与累计加成效果。已买等级变淡、下一级高亮，加表头，效果列只写数值（倍率 `×1.50`）。规则与任务卡见[等级表任务卡](tasks/2026-12-07-tech-level-table.md)。等级表排在滚动内容末尾，「确认升级」按钮保持固定在底栏。追加：用户要求「消耗」列视觉居中、文字左对齐，改为整块居中、块内左对齐（图标竖线对齐、数字紧随，表头同起点），PM 已读 diff，`npm run build` 成功；画面未实测。追加：用户反馈弹窗滚动卡顿，选定 A + C——等级表各行按滚动视口显示／隐藏；内容拖动（越过点击阈值、非滚动条、非滑块、无待处理重绘）结束时只标脏不整页重建，点击、滚动条拖动与滑块保持原重建。原「松手重建」自 `6648572` 初始导入即存在、无提交说明。PM 已读 diff 与等价论证，`npm run build` 成功；卡顿改善与画面一致性未实测。状态：已实装，PM 已读三项任务 diff，最终 `npm run build` 成功；测试未运行（未授权），画面排版、窄屏回退、12 语言列宽与 75 行重绘性能未实测。

## 2026-12-07 四类研发手册并入配方笔记

用户选定方案 B：删除农业、畜牧、水产、矿业研发手册，配方笔记扩为 75 级、每级解锁概率 +0.2%，满级仍为 25%；费用为原 15 级曲线逐级重复 5 次，合计 200,000。旧存档按回执字段迁移，等级合并、多付点数折回。规则与任务卡见[手册合并任务卡](tasks/2026-12-07-merge-research-manuals.md)。状态：已实装，PM 已读四项任务 diff，最终 `npm run build` 成功；测试未运行（未授权），旧存档迁移与研究页显示未实测。追加：用户确认从 `src/view/canvas-ui.js` 预载列表删除 `mining-research`，图片文件与矿业图标登记保留，PM 已读 diff。

## 2026-12-07 研究抽取解锁配方与挑战订单改版

用户认为金币研发条件过于简单，要求改为在研究（原品质）抽取中按概率解锁可研发配方，取消研发金币；品种配方改为配方图谱预览；挑战订单只指向已研发未生产商品，报酬再 +5 倍率，去掉替换；解锁商品后生成不占名额、不过期的新配方挑战。追加：新配方金色光芒揭示并持续旋转、旧存档补发 500 普通研发点、删除研究页订单点数说明、配方图谱只显示已解锁配方。规则与任务卡见[研究抽取解锁任务卡](tasks/2026-12-07-research-draw-unlock.md)。状态：已实装，最终编译成功；测试、节奏检查与实机未验证。

## 2026-12-02 开发地图测试面板

用户要求在开发模式的大地图菜单图标左侧增加测试图标，打开原生 HTML 弹窗。面板提供五项管理员动作的手动入口，并集中已有的开发存档发放和地图时钟工具。触发动作后定位建筑，展示走到工作点、动作和回程。编译和画面验收状态见[开发地图测试面板任务卡](tasks/2026-12-02-estate-development-panel.md)。

## 2026-12-02 大地图管理员日常动作

用户要求经营扫地、田地浇水、畜牧投喂、鱼塘投喂与钓鱼。每项每天可以出现零次、一次或多次。用户要求角色走到工作点，做完后走回日程衔接点，持续可见时的位置和姿势保持连续。任务边界、接入路径和验收状态见[管理员日常动作任务卡](tasks/2026-12-02-estate-manager-actions.md)。

`estate-manager-roaming.js` 从原巡走时段安排路线和动作。四岗位男女角色使用各自 GLB，雨衣使用同一动作取样。实际游戏内的衔接、动作辨识度和雨衣切换未验证。见[地图式样](ui/pages/estate.md#角色巡走与卷帘门)与[素材记录](art-reviews/2026-12-02-estate-manager-actions.md)。

用户实看后退回初版。浇水和两处投喂动作缺少实际取用过程，原时长过短，工作朝向经常给玩家看背影。浇水只在工具房附近，畜牧把饲料撒到空地，画面看不到投喂对象。五项动作重新打开。返工包括固定机位可读性、田间多站路线、羊群位置与投喂目标、自然动作时长及两种时钟下的完整播出。见[返工边界](tasks/2026-12-02-estate-manager-actions.md#返工)。

已重制五项动作并导出八份角色模型。用户确认原种植带保留，允许角色和作物重叠。浇水路线已沿原田垄设置三个站位，撤回扩路涉及的田地场景改动。放羊后的正式投喂与开发手动演出的羊只均沿用原羊只路线。已看新版男女静态源画格，实际固定画布中的景物遮挡、朝向、整段动作和开发换日待复验。见[素材复查](art-reviews/2026-12-02-estate-manager-actions.md#用户退回后复查)。

用户实看第二版后报告：角色原地打转，任务、田地、鱼塘等门莫名开关或开着不关，动作之间必须回屋才接下一项。PM 复查另发现动作每天至多三次、几乎看不到，工具凭空出现。用户确认工具去程和回程都拿在手上，只有仓库和畜牧的卷帘门班内开启。修正为每次出屋约一半概率带活、同次出屋连做多项、全程持工具、开发演示改为插入正式日程、去掉三处门的整段开启及极短路段。见[第二次返工](tasks/2026-12-02-estate-manager-actions.md#第二次返工)。状态：PM 已读 diff；画面未验证。

## 2026-12-02 料坊窄窗与地图动件

用户要求移除料坊最左侧和立柱重叠的窄窗，并让仓库挂钩下班后停下。已删除该窗的源模型调用，原窗框、玻璃、窗台和格线随窗移除，已重导 `processing.glb`。该楼其他窗户、立柱、门和水轮保留。

仓库挂钩在 `estate-map.js` 读取仓库管理员班次。到下班时刻固定动画取样，夜间保持可见，跨午夜沿用最近一次下班的姿势。上班后恢复原循环。实际地图显示、切班和离屏返回未复测。见[庄园首页](ui/pages/estate.md)。

用户报告仓库挂钩、羊和稻草人动画卡顿。现行发布 GLB 的姿势逐帧切换，无过渡插值。仓库挂钩 24 姿势／6.7 秒（每 279 毫秒），羊的户外待机 12 姿势／2.8 秒（每 233 毫秒），稻草人 20 姿势／3.5 秒（每 175 毫秒）。羊出入棚的位移连续，步态为 8 个离散姿势。源码可解释姿势的阶梯变化。实际设备掉帧和 GPU 开销未测，动件平滑处理未列入本轮改动。

## 2026-12-02 研发楼闭门时门窗相叠

用户指出研发楼关门时门框压住相邻窗户内缘，确认将该楼门宽由 1.20 收为 1.06 模型单位。`industry.mjs` 的研发楼门宽已更新，门扇、铰链、门框和墙洞共用此尺寸，已单独重导地图使用的 `public/art/estate-live/research.glb`。调查比较了八栋平开木门建筑，研发、料坊和工房的原闭门模型存在固定门框与相邻窗部件的投影相交。在 390 逻辑像素地图宽度下，新门扇的闭合投影和两侧窗分离，左窗台与固定门框的投影边缘仍相交约 0.28 逻辑像素。实际闭门画面、开合全程及男女管理员过门均未验证。

用户看过 1.06 版闭门截图后要求继续收窄。当前设计将研发楼门洞和门扇收至 1.04，外露两侧门框各由 0.09 收至 0.055，闭门门套总宽为 1.15。门框内沿与门洞对齐。按现有机位估算，两侧窗台和闭门门框的投影分离。较宽的男管理员沿门洞中心通行时，完全开启的铰链侧仍留约 0.03 模型单位的静态余量。实际闭门画面及男女管理员通行未验证。

用户确认研发楼的收窄方案，并要求同步修正同款门。追加范围为任务、订单中心、田地、鱼塘、料坊和工房的单扇木门。门框按各建筑自己的立面收薄，门扇和洞口按对应管理员的实际姿势及通行路线定尺寸。

| 建筑 | 门扇及洞口宽度（模型单位） | 关门时外露门框宽度变化 |
| --- | --- | --- |
| 料坊 | 1.16 → 1.06 | 1.34 → 1.17 |
| 工房 | 1.20 → 1.12 | 1.38 → 1.23 |
| 订单中心 | 1.20 → 1.12 | 1.38 → 1.23 |
| 任务办公室 | 1.12 | 门楣 1.33 → 1.235 |
| 田地工具房 | 1.12 | 1.30 → 1.23 |
| 鱼塘工作房 | 1.10 | 1.28 → 1.21 |

任务和田地保留现有净宽，鱼塘保留门槛外开始转身所用的净宽。订单内衬每侧突出 0.004，内衬间净宽为 1.112。各处保留原门心、门高、窗户、台阶、管理员走位及开合时序。六栋地图模型已重导，订单中心的地面投影三角形随新模型更新。闭门外观和男女管理员进出均未在游戏内验证。

## 2026-12-02 后台离线结算开屏

用户确认要替换前台恢复时的「正在整理收获」，保留开屏进度条、原触发条件和结算后的「离开期间收获」。见[开屏规则](ui.md#随机管理员cg开屏2026-11-20)。`resume_main` 在 `src/main.js` 接入前台恢复分支，`resume_canvas` 在 `src/view/canvas-ui.js` 和 `src/view/loading-screen.js` 接入同画布开屏。开屏在结算保存成功后允许淡出，汇总沿原路径交付。短暂切换、长时间返回、失败重试及淡出和汇总的浏览器时序未验证。

## 2026-12-02 大地图存档菜单与图标

| 用户要求 | 接入与验收 |
| --- | --- |
| 大地图菜单增加与「语言」并列的存档入口，点击弹出存档操作 | `src/view/canvas-ui.js` 的 `openSaveDialog` 打开弹窗，与设置页共用 `src/view/management-pages.js` 的 `renderSaveActions`，提供导出、导入、清除。菜单范围和返回层级见[导航](ui/navigation.md)与[存档管理](ui/pages/settings.md#存档管理)。画布点按、逐层返回及两处存档实操未验证。 |
| 重新绘制存档图标 | 大地图菜单格和设置页「存档管理」分区标题共用新绘软盘 `public/ui-icons/menu-save.webp`。27／32／96 像素静态对照审阅通过，游戏内实际显示未验证。[素材审图记录](art-reviews/2026-12-02-save-menu-icon.md) |
| 将大地图菜单的「设置」移至最右 | 大地图菜单末行从左到右为「语言」「存档管理」「设置」。设置入口仍打开设置页。游戏内显示未验证。[导航规格](ui/navigation.md) |
| 各页菜单与大地图对齐（用户发现其他页面缺存档） | 初版把「大地图菜单」理解为仅大地图，在共用的 `drawNavigationMenu` 中按 `current === homePage` 分支，并写入导航规格。现删除分支，所有页面末行统一为「语言」「存档管理」「设置」，存档弹窗在当前页面打开、关闭回到原页面；导航、设置与 game-design 已同步。最终构建成功；各页实际点按、返回与导入导出未验证。 |

## 2026-12-02：扩充八套语言包

八套译文和术语表已交付。用户确认的代码和匹配范围已登记，接入浏览器自动判定、两处语言入口及离线按需加载。最终构建待授权，离线切换及 320 逻辑像素排版待实机验证。[任务记录](tasks/2026-12-02-eight-locales.md)

## 2026-12-02：繁体中文、英文、日语与语言图标

登记使用用户确认的 `zh-TW`、`en-US`、`ja-JP` 及匹配范围。两处语言选择入口共用新绘的地球和对话气泡。图标完成 27／32 逻辑像素静态审阅，语言切换、离线加载与窄屏排版待实机验证。[任务记录](tasks/2026-12-02-i18n.md#追加语言包与语言图标)

## 2026-12-01：飞鸟半透明

鸟改为完全不透明并随地面昼夜色调变暗；晨昏按天色抽签决定每趟是否起飞，夜晚与雨天不起飞，已起飞的一趟飞完。状态：PM 已读 diff，最终构建成功；未运行测试与实机。见[飞鸟不透明与晨昏减飞](tasks/2026-12-01-estate-birds-daylight.md)。

## 2026-12-01：排产确认频繁提示「情况有变」

确认排产时运行中产线按预览时刻的进度排序；重算方案的产线数与改动条数不变、且（设施类型、原配方、新配方）改动集合与预览相同时直接执行重算方案，只有实质变化才提示「情况有变，请重新排产」。状态：PM 已读 diff，最终构建成功；未运行测试与实机。见[排产确认](tasks/2026-12-01-order-plan-confirm.md)。

## 2026-12-01：大地图开屏进度条倒退

建筑就绪后登记管理员、矿车或羊群等依赖任务，导致开屏显示期间任务总数增加。按用户确认的规则，开屏数字显示当前真实任务数，进度条保留本次开屏达到的最大比例，真实比例超过最大值后继续增长。开屏就绪前最多填充 99%。

`opening_progress` 使用独立上下文，负责 `src/view/loading-screen.js` 的显示逻辑。主代理负责文档、源码核对、正式构建及发布。浏览器开屏未实机验证。

## 2026-12-01：仓库与畜牧的室内走动

第 152 版以网格透明度表现进出屋和换装。用户发现被头发和衣服遮住的部位在过渡时露出，确认本次将仓库及畜牧的进出屋改为连续的室内外路线，沿用建筑遮挡。班内回屋继续在室内走动，下次出门接续同一室内路线，羊群出栏及回栏时避让共用通道。雨衣换装沿用第 152 版。

`estate_motion_143` 接续上版进出屋任务，独占 `src/view/estate-manager-roaming.js`。主代理负责文档、源码核对、正式构建及发布。浏览器内遮挡和动画未实机验证。

## 2026-12-01：大地图进出屋、雨衣与飞鸟

| 任务 | 完成条件 | 所有者与接入 |
| --- | --- | --- |
| 畜牧和仓库工作人员进出屋 | 完全进入屋内后开始淡出，在屋内完全淡入后再出门。按相同的路径距离计算往返透明度。 | `estate_motion_143` 接续地图角色动作，独占 `src/view/estate-manager-roaming.js`。 |
| 普通服装与雨衣 | 两套服装交叉淡入淡出，换装中天气反转时从当前进度衔接。角色进出屋的透明度与换装权重独立计算。 | `estate_motion_143` 负责角色过渡，主代理提供 `src/view/estate-manager-raincoat.js` 的当前姿势网格接口。 |
| 雨天飞鸟 | 下雨前已起飞的鸟群完成当前飞行。雨中暂停新鸟群起飞，雨停后恢复白天的飞鸟演出。 | `estate_map_extension` 接续地图氛围显示，独占 `src/view/estate-map.js` 和 `src/view/estate-atmosphere.js`。 |

主代理负责源码整合、最终构建与发布。浏览器动画未实机验证。

## 2026-12-01：大地图前进步态

用户反馈角色沿路线前进时，腿部看起来像在倒走。六个步行姿势原顺序在抬脚阶段把脚向后摆。修正共享步态的帧序，使抬脚向角色面朝方向摆动。保留走动路线、原姿势素材、循环距离和站立、挥手等其他动作。干燥与雨衣角色使用同一姿势编号。

EST-WALK-DIRECTION 从 `8f544ca` 接续地图动作任务，由 `estate_motion_143` 独占 `src/view/estate-manager-roaming.js` 的步行帧映射。主代理负责最终构建和发布，浏览器动画未实机验证。

## 2026-12-01：大地图上下延展

用户要求扩大上下地景，为顶部任务建筑留出金币栏间距，并指定两端使用树林。新增顶部 224 像素树林、底部 176 像素树林，沿用中段运行背景。画面与命中框按同一地景偏移，启动显示范围和编辑器全图包含新增地景，旧草稿继续使用原坐标。

MAP-PAD 由新建独立上下文 `estate_map_extension` 负责 `src/view/estate-map.js`、`src/view/estate-weather.js` 和 `src/view/estate-editor.js`，主代理负责原画、静态审阅、最终构建和发布。见[延展审图](art-reviews/2026-12-01-estate-background-extension.md)。浏览器画面未实机验证。

第 148 版发布后，用户截图指出顶部树林入口的土路断开。ESTATE-ROAD 由新建独立上下文 `estate_road_join` 负责原稿与顶部 WebP，`estate_map_extension` 接续负责 `src/view/estate-map.js` 图层接入。顶部画布向中段覆盖 32 像素，透明区露出原地图，路口按发布成品放大审阅。地图尺寸、建筑坐标和底部素材沿用原值。

用户补图指出底部树林接缝。由同两位文件所有者接续处理。底部素材向中段增加 48 像素透明叠接区，用于修正路缘和树冠轮廓，地图范围及原中段材质沿用原值。最终发布版同时包含顶部道路和底部树林修订。

## 2026-12-01：大地图太阳高度和方位

用户要求用地区和当前时间估算太阳位置。原轨迹只依据当地时区调整白昼长度，正午高度固定为 66°。新版使用浏览器时区的代表坐标和当前时刻计算太阳方向，建筑光照与地面投影共用方向。保留晴雨、色调及夜灯的时间规则。

SOLAR 由新建独立上下文 `estate_solar_position` 独占 `src/view/estate-day-cycle.js`。主代理负责文档、最终构建和发布。游戏预览与运行测试未授权。

## 2026-12-01：大地图拖动松手与返回首页

用户报告拖动大地图时每次松手都会顿一下，返回首页也有卡顿。普通地图拖动结束只刷新画面并延续惯性。拖动中已排队的结构更新仍在释放后执行。游戏内返回首页命中浏览器历史记录时，由路由回退完成首页绘制。无匹配历史记录时，游戏直接恢复并绘制首页。沿用既有 3D 资源生命周期。实机帧时间待测量。

### 后续：返回仍卡顿，户外角色长时间站立

| 要求 | 完成条件 | 负责人和文件 |
| --- | --- | --- |
| 大地图角色走动 | 普通巡走包含多次短距离走动与停步，穿插回屋，各岗位独立排程。保持商人、羊群和矿车的专属演出。 | EST-SCHEDULE，`src/view/estate-manager-roaming.js` |
| 畜牧和仓库卷帘门 | 上班开门，班内保持开启。角色穿过常开的门时淡入或淡出。下班后等角色和同门通行的羊群通过再落门。 | EST-SCHEDULE，`src/view/estate-manager-roaming.js` |
| 返回地图 | 同一会话和兼容布局复用地图实例及地面光影，子页面停止地图动画并回收建筑渲染缓冲。返场恢复滚动位置、当前光照和建筑动作。 | EST-RESUME，`src/view/canvas-ui.js`、`src/view/estate-map.js`，调用现有 `estate-live-scene.js` 的 `releaseOutput` |

两个任务从 `861376a` 并行实施，分别指派给新建的 `estate_schedule` 与 `estate_resume`，各自所有权限于表中源码。验收以正常路由和地图时钟调用链为准。本轮无运行测试、预览、剖析或远端发布授权。

已接入普通巡走与按班次开关门，人物、雨衣和接触影在门槛同步过渡。地图停放只改变显示树和渲染目标的生命周期。返场沿用原路由的滚动位置和相同的视口裁切规则，以当时的天气和时钟更新画面。任务提示、红点和键盘焦点直接刷新。灯光或投影体变化仍会更新地面光影，布局或会话变化仍会更新地图结构。最终 `npm run build` 成功。实机帧时间、内存变化与门槛过渡画面未验证。

### 第 142 版反馈：户外停步与行脚商招揽

| 任务 | 行为边界 | 所有者 |
| --- | --- | --- |
| EST-WALK | 户外角色每次静止至多一秒，按岗位变化行走方向、距离与停步。行脚商开摊时穿插挥手与走动。沿用门槛、羊群与矿车通行以及营地演出。 | 新建独立上下文 `estate_motion_143`，独占 `src/view/estate-manager-roaming.js` |
| EST-WAVE | 同一男女行脚商模型增加三帧手臂招揽动作。雨衣版本用对应姿势，保持人物外观及原动作。 | 新建独立上下文 `estate_wave_143`，独占模型源、生成器、两个行脚商 GLB 和雨衣姿势实现 |

基线 `5624457`。两项通过 `Poses` 场景的 `Wave 1` 至 `Wave 3` 及雨衣姿势编号 8 至 10 对接。最终构建、源码发布和部署由主代理执行，游戏内测试与预览未授权。

普通巡走的单次停步上限为 0.82 秒。每段行走按路段剩余距离选择方向和步行距离，矿车与羊群仍按实际穿行时间避让。行脚商营业时沿摊位路线走动，穿插面朝道路的挥手。男女 GLB 的原八个姿势仍使用原几何和图集。最终 `npm run build` 成功，最新资源已进入发布清单。实际画面、动作辨识度和流畅度未实机验证。

### 第 143 版反馈：按目的地巡走，行脚商驻点招揽

| 触发条件 | 完成条件 | 负责人 |
| --- | --- | --- |
| 地图角色在班内巡走 | 选定一个地点并沿既有路线走到，停 1–2 秒，再决定下一站或回屋。保留过门、矿车与羊群通行时序。 | EST-DESTINATIONS，`estate_motion_143` 接手 `src/view/estate-manager-roaming.js` |
| 行脚商营业 | 以在摊前驻点挥手为主，偶尔短走。外出按目的地停留，挥手沿用男女和雨衣姿势。保持原搭帐篷和收摊流程。 | EST-DESTINATIONS，同上 |

基线 `149a729`。复用同一巡走任务的负责人继续调整节奏。主代理负责文档、最终构建和发布。游戏内测试与预览未授权。

普通角色逐段走完选定路线，到站静止 1–2 秒。达到各次随机的户外时间门槛后，可在一次停留结束时把家选作下一站。常速下行脚商约每分钟出去短走一次，其余时间留在摊位，挥手单次 1.2–1.6 秒。均从正式地图巡走入口调用。最终 `npm run build` 成功，地图动画观感未实机验证。

### 第 144 版反馈：提高行脚商挥手频率

行脚商驻摊时两次挥手之间的间隔从 4–7 秒缩短为 0.45–0.90 秒。开摊和回摊后在约 0.35–0.70 秒开始首轮挥手，按可用时段排入完整手势。行脚商短走和收摊日程沿用第 144 版规则。

EST-WAVE-RATE 从 `1b70488` 接续同一行脚商动画任务，由 `estate_motion_143` 独占 `src/view/estate-manager-roaming.js` 的驻摊时序。模型压缩仅调查。主代理完成最终构建及发布，实际动画未实机验证。

### 第 145 版后续：缩小全部地图模型的下载

用户要求一次处理并发布。以 `fa50e60` 的 49 个地图 GLB 为基线，原始合计 27,253,348 字节。保持角色和动件的各姿势、播放时序、材质与地图画面。

| 任务 | 适用范围与交付条件 | 所有者 |
| --- | --- | --- |
| EST-GLB | 处理全部建筑、角色和动件 GLB。用可复现的导出或重打包流程缩小几何数据，保留地图运行依赖的节点、枢轴、属性、三角面顺序和动画。记录每个成品的解码等价证据与文件大小。 | 新建独立上下文 `estate_glb_full`，独占生成器及 49 个 GLB |
| EST-CACHE | 版本切换时继续使用内容哈希匹配的资源，避免对同样的内容再次发起下载。维持离线首页和本版本资源的索引。 | 新建独立上下文 `estate_download_cache`，独占 Service Worker 与离线打包接入 |

两个任务并行。主代理整合资源、记录适用边界并完成最终构建和发布。游戏预览与运行测试未授权。

49 个 GLB 全部缩小，合计 14,130,496 字节，降低 48.15%。四个地图资源导出入口使用同一打包逻辑。新版 meshopt 编码、跨姿势稀疏复用和相同缓冲去重均保留最终数据。对照基线，430 个网格的 634,082 个三角面逐面保留了顺序及角点属性，节点、材质和动画时间相同，111 个内嵌 PNG 载荷相同。共享缓存只复用发布路径一致的资源，重新打包的 GLB 首次使用仍需下载。实际浏览器画面和网络传输未实测。

## 2026-12-01：运行中畜牧棚舍的窗景与室内光线

用户报告第 139 版夜里仍显示晴天的斜照光束和光斑。分别重绘活动棚舍与蚕架的夜间室内底图，晴夜和雨夜采用暖色人工照明，室内维持明亮，窗格继续呈现各自夜景。动物、饲料和产物沿用室内光色。[窗景审图](art-reviews/2026-12-01-livestock-window-light.md) · [夜间室内光照复查](art-reviews/2026-12-01-livestock-night-interior.md)

## 2026-12-01：男机器人顶部台词区轮廓

用户认可女版比例，指出顶部台词区的男版脸部显小。第 138 版抬高诊断板后，用户偏好第 137 版持板姿势，并要求放大顶部台词区中的男版脸部。本轮恢复第 137 版的四种表情素材，单独调整男版在顶部台词区的缩放与裁切。验证以男女脸部地标与同宽手机台词区静态对照为依据。[顶部台词区取景复查](art-reviews/2026-12-01-male-robot-banner-framing.md) · [第 138 版持板动作审图](art-reviews/2026-12-01-robot-male-banner.md)

## 2026-11-30：产线画面留空、引导立绘比例与空矿洞原画

用户报告田地、畜牧、鱼塘、矿洞产线在夜晚首先显示晴天白天画面。四类产线仅在当前时段的完整环境图层和动画素材就绪后显示。等待加载、资源失败和时段切换时画面留空，批次计时按原生产时钟继续。过期的异步结果不进入画面。

新手引导中的机器人采用同一职责和对应性别的原管理员显示高度，保留自己的中心和面部锚点。新手开场按任务管理员的显示高度绘制。390 像素画宽时，女版由 306.5 缩为 209.2 像素，男版由 320.6 缩为 221.8 像素。两版继续使用 920×578 贴图。

已购置未安排的矿洞产线显示独立矿洞场景，按晴天四时段和雨天昼夜切换。缩小视图与批量管理使用矿洞图标。[空矿洞审图](art-reviews/2026-11-30-empty-mine-scene.md)

## 2026-11-30：页面天气差分重绘与机器人立绘清晰度

用户重新要求按原场景用绘图工具制作差分，并指出空田地默认图漏接、机器人立绘发糊。本轮在原场景上逐张重绘清晨、夕阳、夜晚、雨天白天及雨天夜晚，晴天白天沿用原画。角色区覆盖所有非地图页面，生产环境覆盖田地、畜牧、河塘与海塘、矿洞，空设施覆盖地块、棚舍、鱼塘和矿洞。图层切换保持已运行的动画、视口裁切和生产计时；天气转变只更新可见节点。两张机器人透明原画独立重绘，男女各四种表情，横幅按逻辑锚点显示高分辨率纹理。

[经营、田地、畜牧、鱼塘横幅](art-reviews/2026-11-30-weather-banners-estate.md) · [行脚商、矿洞、订单中心、料坊横幅](art-reviews/2026-11-30-weather-banners-town.md) · [工房、研究、任务、仓库横幅](art-reviews/2026-11-30-weather-banners-west.md) · [田地与矿洞环境](art-reviews/2026-11-30-weather-land.md) · [畜牧与鱼塘环境](art-reviews/2026-11-30-weather-livestock-fish.md) · [机器人立绘](art-reviews/2026-11-30-robot-resolution.md)

## 2026-11-30：夜班代工机器人

22:00 至次日 06:00 的顶栏提示由代工机器人值班。首次开启时在夜班的新手开场全段由机器人讲解。机器人男女外观为穗序和衡尺，同一机器人角色有独立好感、心愿和回礼。角色管理可给任意角色送礼。

## 2026-11-30：大地图加载页计入 3D 模型

直接进入大地图时，首屏建筑、矿洞与畜牧动件、首屏管理员模型计入加载进度；失败与图片一样显示「部分资源未能载入，请重试」并可重试；取消 8 秒上限，等待首屏模型全部加载。状态：PM 已读 diff，最终构建成功；未运行测试与实机。见[大地图加载页计入 3D 模型](tasks/2026-11-30-estate-opening-models.md)。

## 2026-11-30：大地图滚动卡顿

建筑日照改按量化后的实际光照值比较，只在光照真正变化时重绘；预加载范围内的建筑每帧至多提前准备一座输出，首次滚入不再承担目标分配与首次渲染。第二轮：画面外建筑的动件变化不再请求画布重绘；新建筑就绪时地面天光遮蔽与日影只重画受影响矩形。状态：PM 已读 diff，最终构建成功；帧时间未实测（用户选择不实测）。见[大地图滚动卡顿优化](tasks/2026-11-30-estate-scroll-perf.md)。

## 2026-11-30：工坊烟雾渐变与昼夜切换

两座工坊在各自上班前渐起烟雾，下班归家后延时渐散。加强晨曦柔光和建筑脚边阴影，网址参数切换快进昼夜与现实昼夜。见[工坊烟雾渐变与昼夜对照](tasks/2026-11-30-estate-smoke-fade.md)。

## 2026-11-30：晨曦影子与角色独立班次

建筑在日出前随天光显出柔和遮挡阴影，太阳长影随日照渐显。角色独立抽取本地上下班时间，工坊在对应管理员下班归家后停烟。本次先用 60 秒大地图昼夜做测试。见[庄园作息、晨昏阴影与工坊烟雾](tasks/2026-11-30-estate-shifts-twilight.md)。

## 2026-11-30：夜间烟雾与雨天建筑投影

料坊和工坊的烟雾按本地日出、日落启停，雨天隐藏建筑的太阳投影。验收见[庄园夜间烟雾与雨天建筑投影](tasks/2026-11-30-estate-weather-visibility.md)。

## 2026-11-30：庄园现实时间与会话角色作息

主地图在加载首帧前按浏览器所在时区及日期准备季节性昼夜。每次打开游戏重新生成一套白天作息，离页返回沿用本次会话，夜晚角色归家。见[庄园现实昼夜与会话角色作息](tasks/2026-11-30-estate-local-time.md)。

## 2026-11-30：庄园道路路灯

在庄园道路两侧布置立体路灯，随既有昼夜变化点亮道路。灯位和验收见[庄园道路路灯](tasks/2026-11-30-estate-street-lamps.md)。

## 2026-11-30：第 126 版庄园滚动与人物闪烁

滚动触发屏内 3D 场景重绘，界面重建时人物被重新挂载。修正范围及验收见[庄园第 126 版滚动](tasks/2026-11-30-estate-126-scroll.md)。

## 2026-11-29：行脚商进入睡袋与起床

行脚商从回营到躺下、从醒来到走开有独立三维动作。开摊和闭摊沿同一作息，白天睡袋留在营地。见[睡袋出入动画](tasks/2026-11-29-merchant-bed-animation.md)。

## 2026-11-29：闭摊作息、紧凑引导和暮间错峰

闭摊行脚商与开摊行脚商共用昼夜作息。任务气泡的宽、高和字号缩小，建筑保持原位；能避开顶部栏时，气泡在楼上方。黄昏按设施和游戏日分别安排回屋与照明，矿车继续与矿工错峰。闭摊和开摊使用完整的车棚、车架与车轮投影，日出后投影随日照渐显。羊在夜间回畜牧棚。先让管理员在门内站定再开门，人进屋后留到门完全关闭。

## 2026-11-29：庄园大地图 60 秒昼夜

大地图日照、投影、晨昏色调、夜灯与管理员作息统一使用画面时钟。验收范围包括矿车避让、门扇完整通过、夜间摊车睡袋及南北地图可读性。见[昼夜循环](tasks/2026-11-29-estate-day-cycle.md)。

## 2026-11-29：封闭建筑、统一比例与矿洞通行

本轮处理封闭建筑、实体木门和卷帘门、开关时机、管理员和行脚商尺度、行脚商睡袋、料坊门棚、矿车避让和畜牧牧草。见[开口与通行](tasks/2026-11-29-estate-enclosure.md)。

## 2026-11-29：庄园首页全量接入 3D

庄园首页的 13 个建筑状态、24 个管理员模型和建筑动件使用 Ink GLB，交给 PixiJS 实时渲染。任务范围、失败行为与运行验收见[全量场景任务](tasks/2026-11-29-estate-live-all.md)。

## 2026-11-29：在正式庄园实时渲染料坊 GLB

用户确认将 Ink Studio 导出 GLB、PixiJS 直接读取并渲染的方案接入游戏并发布。本轮把已单独验证的料坊接入原地图、门扇和水轮时序，保留原点击、管理员进出及烟囱。用户要求加载失败时显示失败状态。见[实时料坊](tasks/2026-11-29-estate-live-mill.md)。

## 2026-11-29：庄园管理员步行、建筑进出和开关门

用户以露斐为样式参考，要求庄园管理员偶尔从建筑出来走动并返回。男女外观按现有立绘区分，走动、停留、回程、开门均空手。先对齐门槛、通道、道路、建筑遮挡和轨道车再挂接。见[庄园管理员巡游](tasks/2026-11-29-estate-manager-roaming.md)。

## 2026-11-29：鱼塘养鱼棚与庄园建筑比例返修

用户认为 112 版鱼塘木屋像茅厕，要求重做鱼塘建筑。上一版改高入口后，其他建筑的墙身、屋顶和开窗比例也需重新核对。模型改动与地图落脚、点击、名牌、阴影和动件挂点一起审阅。见[建筑比例返修](tasks/2026-11-29-estate-architecture.md)。

## 2026-11-29：恢复鱼塘造型、上移名牌并校准建筑入口

用户采用 110 版鱼塘格局并要求放大岸上的房屋、上移名牌。建筑入口按未来人物通行所需尺寸校准，本轮只调整建筑模型。料坊、工房和研发采用普通木门，庄园地图移除拖动测试灯笼。追加反馈要求处理公告栏前与建筑脱离的地面条，池中展示改绘为游戏中的经济鱼类，采用目录 F02 鲤鱼。见[入口尺寸与还原范围](tasks/2026-11-29-estate-building-clearance.md)。此前三级鱼渠和马蹄形潮汐堤为未发布样稿。

## 2026-11-29：接入樱树和矿山，移除建筑草边，重做鱼塘

用户确认接入樱树和仅替换矿洞山石的体素版本，要求移除建筑自身绘制的外围草地，并重新设计鱼塘的淡水设施和海水区。地图本身供给建筑周边植被与道路。详见[本轮场景修改](tasks/2026-11-29-estate-grounds-harbor.md)。

## 2026-11-29：樱树样板采纳与矿洞岩棚重做

用户采纳田地樱树的错层花冠，已接入本地场景及两朝向贴图，法线图沿用 PNG。矿洞第一稿因岩体整体轮廓和层次不足被退回，本轮改做前后、高低错开的实体岩棚，作为独立审阅样板。

## 2026-11-29：矿洞轨轴、入洞遮挡与水轮透视返修

用户退回直线裁切的矿车入洞效果，并指出轨道方向和水轮透视仍有错误。矿洞开口与钢轨按统一轨轴建模，矿车与水轮使用对应建筑的相机和深度遮挡出图。见[返修任务](tasks/2026-11-29-estate-mechanics.md)。

## 2026-11-29：庄园日光、水轮、矿车循环与树冠

用户重新报告建筑偏黑、阴影不可见、水轮偏位、动作采样不足及树冠颗粒不自然，并指定矿车的进洞、停留、载矿出洞、卸货和空车返回顺序。按[修订任务](tasks/2026-11-29-estate-daylight-motion.md)复核。

## 2026-11-29：建筑像素材质与可见动件重绘

用户退回了全图低分辨率颗粒和仅增投影的动件交付。建筑材质改为直接在三维表面绘制像素簇，原分辨率输出颜色、法线、深度。首页 13 组独立动件从分帧三维几何导出可见图集，沿用原设施动作的挂点与时序。见[重绘与接入](tasks/2026-11-29-estate-redraw.md)。

## 2026-11-29：庄园移动点光与建筑像素颗粒

用户要求建筑能回应移动光源、检查漏做的动件，并加强像素颗粒。庄园接入基础颜色、法线、视深度与三维遮挡面。新增灯笼拖动入口，原动件流程继续提供位置和动画帧，十个实体动件提供同步遮挡面。两种朝向重新按 134×80 原生像素网格出图。见[实现与边界](tasks/2026-11-29-estate-light.md)。

## 2026-11-29：庄园建筑三维出图

以 GitHub main 的建筑设定为基准，使用统一正交机位重绘庄园首页。十二处入口含行脚商开、收摊共十三张底图，各保留左右候选。正式素材及动件挂点已接入。见[任务卡](tasks/2026-11-29-estate-ink.md)与[静态审图](art-reviews/2026-11-29-estate-ink.md)。

## 2026-11-28：极小牲畜六只与蚕架铺叶

用户反馈原家蚕过大，要求极小牲畜各显示六只，并在蚕架托盘铺满桑叶。已统一接入六只布局，家蚕缩至原来约一半，上下两层各三只，托盘满铺桑叶。320 与 130 像素静态独审通过，游戏内运行未验证。见[任务卡](tasks/2026-11-28-tiny-livestock.md#六只与蚕架铺叶)与[审图报告](art-reviews/2026-11-28-tiny-livestock.md#六只与铺叶版复查)。

## 2026-11-28：蜜蜂与家蚕改用极小牲畜动画

中华蜜蜂使用蜂箱和飞蜂，家蚕在蚕架上吃桑叶。两种产物均从真实批次完工起出现在设施旁。专用活动画面与同 ID 详情已接入，[静态审图](art-reviews/2026-11-28-tiny-livestock.md)记录 130 像素合成效果。[任务卡](tasks/2026-11-28-tiny-livestock.md)记录完工条件和未验证事项。

## 2026-11-28：第二次品项扩展

按草案新增 65 项原料、70 项中间产物和 130 项商品，物品图标与设施画面沿用现有真实像素画风。范围、分工、包装名称和素材接口见[实装任务卡](tasks/2026-11-28-content-expansion.md)。现行目录共 839 项。原 574 个品项和 572 个研发节点记录一致。新增图标、场景、四期树木、畜牧进食与三期水产动画均已接入并通过[独立静态审图](art-reviews/2026-11-28-content-expansion.md)。资源检查和最终构建通过。树木按当前农田路径展示，实际游戏循环和存档行为未验证。
## 2026-11-28：紫宝石原矿与紫宝石坯

M10 已更名为「紫宝石原矿」，IM10 已更名为「紫宝石坯」。目录、研发表与矿业任务说明已同步。重绘后的 M10 岩石上只含紫色宝石晶体，仓库物品图标与矿车货载共用新版 WebP。矿洞详情、升级和矿种来源摘要中的静态场景从新版图标重新导出。IM10 保留原图标。[任务卡](tasks/2026-11-28-purple-gem-ore.md)记录接入范围。[审图报告](art-reviews/2026-11-28-purple-gem-ore.md)记录原稿、图标及静态场景证据。最终 `npm run build` 成功，主包 988.81 kB，Vite 提示超过 500 kB。实际游戏运行未验证。

## 2026-11-25：矿洞内部挖矿火花

用户要求在洞口内增加仿挖矿火花的光效。按[任务卡](tasks/2026-11-25-mining-sparks.md)已在`mining-animation.js`接入洞内6颗像素火花、短促白黄核心及局部微光，`mining-visuals.json`新增独立内部mask和3处起点，真实批次运行时显示。图层在洞口原画上、矿车／货载下，静止矿车时火花也参与update标脏；以稳定开采会话计时，连续短批不反复归零，取消／到期停止。PM已实开洞口背景与前景原图并读实际diff，木梁、矿车、货载、短批静态到站帧及经营／音频行为保持。全部模块资料交齐后PM最终npm run build成功（退出码0），主包934.76kB超过Vite的500kB提示阈值；未测试、预览、截图／分镜导出、额外检查或推送。运行画面、缩小可辨性与方向切换未验证。

## 2026-11-25：生产页面单层环境音

**R4用户取消畜牧音效，清退完成**：用户要求「去掉畜牧的音效」。已停止R3方向并删除畜牧状态入口、合成代码、物种参数与组合缓存；畜牧页仅保留既有BGM及原主动操作声音。加工／精制、矿洞、洒水、音量设置与经营行为保持。PM已读实际两个模块，最终npm run build成功（退出码0），主包932.54kB超过Vite的500kB提示阈值；未测试、试听、预览、额外检查或推送。以下畜牧实现记录均为已取消历史，不作为现行行为或通过依据。

R3历史：用户指出畜牧根本没有改善，允许嘈杂叠加，曾改为16秒／24事件／最多3句重叠的程序混合循环。PM已读实际diff，最终npm run build成功（退出码0），主包937.58kB超过Vite的500kB提示阈值；未试听／测试／预览／额外检查。随后用户取消该音效，本方向结束。

**用户退回后的R2源码与编译已完成，听感未验收**：畜牧声像放屁，要求重做；加工和精制统一采用原精制声；矿洞要求多人错落挖矿的听感；洒水过吵且有断层。初版内部编译记录不构成听感通过。畜牧已在现有程序音效内重新制作；I／P复用同一精制缓冲；矿洞五组固定错落敲击预混为单个10秒缓冲；田地峰值上限0.007、减高频和强脉动，用完整周期滤波暖机并去掉循环首尾归零。PM曾擅自改为下载／转码动物录音，用户明确反对MP3后已叫停并删除16个新增音频、专用JSON、两行资源登记及临时转换工具，退回对应文档设定。状态门控、单声源、数量不叠声、BGM与经营行为保留。PM已读完整最终控制器和接入diff，最终npm run build成功（退出码0），主包935.45kB超过Vite的500kB提示阈值；未运行测试／试听／预览／额外检查或推送，修订后的真实听感与循环接缝仍未验证。

初版交付历史：用户要求加工／精制机器运行时播放单层机器声，不能随机器数量叠声；畜牧增加动物声，矿洞增加挖矿叮声，田地增加洒水声。`production-soundscape.js`实现全局单voice／固定缓存／串行切场景，动物按实际在产ID轮换、结束后间隔4800ms；统一使用原音效音量。`production-ambience-state.js`只读真实在产batch，`main.js`消费既有paint投影并在导航立即同步，开屏／busy／后台／静音与旧投影清空；恢复和存档重置先清旧状态。PM已读完整两模块及接入diff，没有新增生产推进、重绘或逐帧扫描，BGM／雨声／对白／主动操作音保持。接口与边界见[任务卡](tasks/2026-11-25-production-ambience.md)及[环境音设定](audio/production-ambience.md)。初版PM最终npm run build成功（退出码0），主包933.94kB超过Vite的500kB提示阈值。未测试、试听、预览或额外检查，未推送；真实听感未验证。

## 2026-11-25：加工女管理员换道具并完整重绘

用户重新授权完整重绘加工女管理员并换道具，后明确「就扳手那只手」去掉扳手、改握拳，另一手保留工图。已用内置绘图生成完整新人物及四表情，正式四PNG／四WebP原位替换，保留芮塔身份、细密像素画风及头身方向；共同裁幅503×289、脸位233，processing.female宽度与可见边界已同步。人物bio、旧齿轮盒回礼句、旧摇柄日常句及设定表道具短语已改为新内容，其余对白／人物／机制保留。PM与独审均实开源与正式四WebP，静态版本和固定Git来源见[审图记录](art-reviews/2026-11-25-processing-tools-redraw.md)及[任务卡](tasks/2026-11-25-processing-tools-redraw.md)。现有BGM保留，无旧图备份；PM最终 npm run build 成功（退出码0），主包927.97kB超过Vite的500kB提示阈值。用户后续要求清理废案，已删除扳手稿／独立生成记录及7张旧证据共9文件，清除历史审图对象和旧源导出逻辑，保留最终四表情与真实来源；此次清理不改正式图、不重复编译。未测试／预览／额外检查或推送，真实运行与用户认可未验证。

## 2026-11-25：各页面独立 BGM，大地图原曲保留

用户要求各页面按其内容制作不同 BGM，大地图保持现在的音乐。`page-bgm.js` 已交付其余18页各16小节／三声部、40–60秒原创循环，`farm-audio.js`按各曲速度有界调度，`main.js`导航通过`trackForPage`选曲；PM已读完整乐谱与实际diff，地图原16音／560ms步距／音色包络参数保留。切曲停止旧调度并40ms淡出，同页重绘／弹窗及非零音量调节不重启；默认静音、手势解锁、后台静音及音效／雨声边界保持。用户随后反馈声音轻，明确要求整体提高BGM音量；音乐总线已统一乘1.6（约+4.08dB，包含地图），音效／雨声／对白总线与音量设置值不变。逐页曲目见[页面配乐](audio/page-bgm.md)，范围与接入见[任务卡](tasks/2026-11-25-page-bgm.md)。当前源码已接入，PM最终执行 npm run build 成功（退出码0）；主包927.96kB超过Vite的500kB提示阈值。用户已反馈初版音量，追加调音的实际听感未验证；PM未运行测试、试听、预览或额外检查，未推送。

## 2026-11-25：订单平衡、胶囊加速订单、缺货占位卡去重

用户确认订单平衡方案 1、2、3、5，4 只采纳小单快单（不扩大到中间产物）；追加「需要时间才能生成的订单允许用时空胶囊加速」；反馈「可下单的商品不够了」占位卡重复显示，只保留一张。规则见[订单平衡](tasks/2026-11-25-order-balance.md)。接入：`src/game/orders.js`（衰减／加成、挑战三选一／替换／冷却／开拓奖金／胶囊、普通小单、`orderRushCost`／`rushOrder`）、`src/game/world.js`、`src/platform/world-save.js`、`src/main.js`（`rushOrder` 注册为普通动作）、`src/view/order-page.js`（挑战详情两行、放弃文案、加速按钮、`noCandidate` 只显示一张）。PM 已读 diff，`npm run build` 通过。`tests/order-center.test.js` 已同步断言，未运行。用户追加：加速按钮放进占位卡内；时空胶囊持有数显示在「今日高额订单」上方。`canvas-ui.js` 的 `empty()` 新增可选 `action`（框内按钮，带按钮时内容不随等高行下移），订单页改用该选项并在页头加胶囊行，`npm run build` 通过。用户追加：「固定报酬」旁按行情标记显示报酬倍率（订单生成时写入 rewardRate），其下新增「标准完成时间」（生成时写入 standardMs）；旧档订单缺字段不显示。PM 已读 diff，`npm run build` 通过。用户追加：挑战订单不再等高额名额用完，每个检查点依次尝试高额、挑战（本周目候选≥3 种）、普通（仅检查点开始时高额已用完）；首单只出高额。PM 已读 orders.js diff，`npm run build` 通过，测试断言已同步未运行。未在游戏内验证：按钮与倒计时在卡内的排版、紧凑视图多列等高时的留白、各数值收益对比。

## 2026-11-24：工位生产中的材料标题

工位卡与工位详情在有进行中批次时，材料表标题显示「下批材料」，无批次时仍为「材料」，见[任务卡](tasks/2026-11-24-station-next-batch-copy.md)。状态：源码已改，`npm run build` 通过；未在游戏内验证。

## 2026-11-24：订单分为高额／普通／挑战

现有订单更名为高额订单，新增普通订单与挑战订单，规则见[订单种类](tasks/2026-11-24-order-types.md)；挑战订单的「生产过」与高额候选同口径（产能大于零）。状态：源码已实装（`src/game/orders.js`，订单页、记录页、科技描述），`npm run build` 通过；`tests/order-center.test.js` 已同步断言，未运行；未在游戏内验证。

## 2026-11-22：L08改为小尾寒羊／羊肉并重绘

**当前R9已重画接入（2026-11-23，用户认可未验证）**：用户附原图再次明确“颜色还是不对”“参考原来的色温！重画”，R8整体重新打开。冻结同款原图`style-reference-mature-0.png`实际输入内置imagegen，按暖奶油／浅金亮面、暖赭棕阴影与棕轮廓新绘；撤回PM自定色卡，仅参考色温／像素风，不恢复鼓包／碎点／旧体型。R9新成年→双参考三期12帧→真实新成年0／3加原图三参考生成96抬头图，养殖与科技仍共用livestock-L08。PM已实开原图、新成熟0／3及新96同中性灰底对照、130px十二帧组合、实际prompt与来源登记；色温回原暖色家族，不宣称RGB完全相等或用户已认可。数值、逻辑、其他牲畜及共用资源保持。未测试、检查、预览、编译或推送。

以下为R8交付历史，其内部静态结论已被用户本次色温退项取代：

[任务卡](tasks/2026-11-22-small-tailed-han.md)。小尾寒羊／羊肉改名与单ID研发映射已接入；L08 ID、经济值与拓扑保持。R3鼓包毛、R4碎点／太白、R5色差均退回，旧内部判断不抵消用户反馈。PM已坦承灰身配白脸腿是额外分色，官方品种为白毛，已撤回分区双色及全灰方向；R6/R7仅停止候选。最终R8从零新成年基础→新三期12帧→以真实新成年0／3生成96抬头图，实际提示词明确PIXEL ART；柔和米白全身同调、干净毛层，无鼓包／碎点／白袜分区。PM已实开源、正式场景、130px十二帧组合及新选择与成年帧同底并排，并读实际prompt／引用／登记diff；养殖与科技共用livestock-L08。其他牲畜、通用羊棚、羊肉canonical图与共享饲料保持；同ID静态场景仅资料，无运行回退。[审图记录](art-reviews/2026-11-22-small-tailed-han.md)仅为内部静态范围，游戏循环与用户认可未验证。未运行测试、检查、游戏预览或编译，未推送。

## 2026-11-22：PWA图标透明主体与代码橙色背景

[任务卡](tasks/2026-11-22-pwa-transparent-orange.md)。最终R3已接入：屋顶砖红、底部叶片绿色、麦穗金黄，内置新绘透明原稿；代码按`export-config.json`纯色合成，默认橙色#F28C28，导出六规格PNG和ICO并更新head／manifest v3引用，保留应用身份、主题／启动底色与单画布。PM已实开源、192图、32／48和安全圆裁图并读合成与引用diff，[静态审图通过](art-reviews/2026-11-22-pwa-icon-v3.md)。绿屋顶R1及误扩范围改金叶R2仅历史保留；最终按用户砖红屋顶／绿色叶片要求定稿。未运行测试、浏览器／安装验证或编译，未推送；已安装图标刷新与用户最终认可未验证。

## 2026-11-22：时空胶囊仓库图标先行

[任务卡](tasks/2026-11-22-time-capsule-icon.md)。TC-ART已交96×96透明PNG／WebP、内置新绘原稿和完整提示词／来源。PM独立实开参考、原稿、最终WebP及96px米色底证据，铜帽／青蓝核心／沙漏符号清晰，源及成品静态通过，见[审图记录](art-reviews/2026-11-22-time-capsule.md)。正式类别／编号、数量／获取／用途与仓库运行登记待定义，本次仅素材，不添加未要求的经济或时间效果。未运行测试、游戏预览或编译，未推送。

## 2026-11-22：大地图云散入场与随机天气

[任务卡](tasks/2026-11-22-estate-weather.md)。用户要求仅加载画面进入首页时全屏云散；晴天地面云影缓慢漂移；雨天整体变暗和雨粒子，不能影响按钮点击。追加天气每隔随机 10–30 分钟切换、切换过渡和性能要求，素材需要绘图时使用绘图技能。

最终接入由 EW-CODE／EW-SHADOW／EW-AUDIO／EW-ANIMAL 交回，PM 与独立源码审阅者已读实际执行链：

| 要求 | 实际接入 |
| --- | --- |
| 云散效果取消 | 用户明确效果不好并要求去掉；CODE删除入口模块、全部stage／帧／生命周期及为入口新增的加载要求，旧预览仅历史 |
| 云影随机3–10片、覆盖建筑和名称、持续补云 | `estate-weather` session保存独立影子流，普通十形＋动物四形共用10槽池、同一阴影tint／alpha；逐片右出左接，按真实轮廓紧贴左边缘生成，数量变化在边缘完成，重绘／旋转不重抽；地图影子holder位于建筑与名称上方，HUD／菜单／Dialog下方 |
| 晴天80%／雨天20%，随机10–30分钟前台时间重抽、改变时8秒过渡 | 初始及后续到期均按80／20独立抽取，同天气保持原状；跨页计时、后台暂停；地图前景暗层和72雨丝不参与命中，HUD／菜单／Dialog位于其上；滚动只移动雨丝holder，不绕过30fps |
| 雨声及过响修正 | 复用effectsBus、原音效音量和手势解锁，默认0保留；gain从0.16降到0.006、180–1800Hz滤波，增强约2.4秒达到95%；切页／静音／后台停止并断开音源 |
| 晴天动物轮廓也为云影、右漂头朝右 | 四形兔／猫／鲸／龟加入同一3–10阴影流，不再独立白色前景和单独等待；统一左→右且四帧头均右，图集v2与离线缓存同步 |

用户失败反馈已逐次重开：规则横带、巨大白云、补空白底、PM误解为整片云层平移均撤回；逐朵版仍被用户否定，云散功能最终取消，不再修画或换方案。白云大小反馈不扩大到地影。用户最新明确云影覆盖建筑及建筑名称，替代此前PM安排的建筑下层。雨声过响导致受惊的反馈已修参数，舒适度仍未试听确认。动物旧三帧头左已由内置绘图修为右向，龟原右向保留；原稿与旧证据保留溯源。

用户再次明确动物云也必须是影子，并报告离场后补云等待过久，两项重新打开：取消独立白色动物层和等待时间，普通十形／动物四形统一云影流；逐片右出左接，不等全部离场，不让纹理透明padding造成长空档，最终实现和静态阴影用法待复核。

用户要求云影不重叠并分散随机，CODE接续完整运动周期的高度区域隔离：按完整Sprite影子矩形及间隔划出互斥区域，随机位置／尺寸／形状／速度仍保留，初始少量云影分散选区，补云沿边缘进入不在图内跳位。最终布局与视觉样本待复核。

内置绘图源稿、十形状与四动物图集及完整提示词均已交付；PM已实开最终图，独立小尺寸审阅报告收尾中，见[审图记录](art-reviews/2026-11-22-estate-weather.md)。云散分镜与合成动图只保留被取消版本的历史证据。最终编译待全部审阅资料与连续补云改动交齐后由PM执行；未运行测试、浏览器预览或试听，真实触控、天气／切换、设备性能及用户认可未验证；未推送。

## 2026-11-22：大地图加工烟囱冒烟

[任务卡](tasks/2026-11-22-processing-chimney.md)。processing_smoke 已交付 `estate-map.js`：复用现有精制烟团，原加工水轮与精制烟、地图布局／命中／天气层级保持。烟根为源[330,32]，最长边88源像素，两个固定Sprite按4.4秒周期错开2.2秒上飘；只扩烟雾视觉裁剪，不扩点击区。PM已读diff并实开原图、四相位及390px静态证据，源码独审核对加载／更新／销毁路径，见[静态记录](art-reviews/2026-11-22-processing-chimney.md)。真实动画／滚动／后台未运行验证，最终与天气资料齐备后统一由PM编译。

## 2026-11-22：订单管理员废案文件已清理

用户明确要求「清除废案文件」。单一所有者 order_art 已按列名删除旧订单男性稿、旧开屏和被否定室内 CG 及其旧证据，共 26 文件、32,406,211 字节（约 30.9 MiB）及 3 个空目录。现用男女原稿、完整提示词、两张 v3 开屏、最终证据、锚点及全部 src/public/dist 保留。导出与审图再生成入口已移除废案依赖；历史路径/哈希/原因保留并标 deleted:true、available:false，明细见[来源清单](../assets/source/art/managers/orders/redesign-v2/source-manifest.json)及[任务卡](tasks/2026-11-22-order-art-redesign-v2.md)。本次未运行测试、检查、预览、转换、再生成或编译，未推送；清理不构成用户认可当前画面。

## 2026-11-22：订单男女开屏重新构思与奥林从零重做 v2

用户再次否定旧参考路径：女性开屏不参考旧开屏，按茜梨现有描述重新构思；男性形象、动作和开屏不参考旧设计，从零重做。奥林姓名及重承诺、耐心倾听的性格保留，外貌、服装和动作允许全部改。茜梨原有立绘、身份和傲娇性格保留，只换 CG。本轮要求取代下方历史反馈中的旧参考要求；此前来源说明及旧内部通过不证明本轮满足要求，本项重新开放。

用户在本轮源图静态审阅与字段接入后，明确再次否定男女两张开屏：「不行，男女订单中心管理员的开屏画面重新绘制，重新想一个场景」。两 CG 的本轮静态通过随即撤回作为交付依据，CG 反馈重新开放；室内柜台场景不交付、不编译。新男性四张全身原图、四张胸像、人物描述及胸像缓存版本 5 保留。

执行[本轮任务卡](tasks/2026-11-22-order-art-redesign-v2.md)：最终两张 CG 已另绘为茜梨室外突风压帽抓蓝签、奥林乡路篷车旁系稳防雨罩。新男性四全身、四胸像，v3 两 CG 源图、公开 WebP 及消费最终元数据的八张四尺寸静态均经[独立静态审图](art-reviews/2026-11-22-order-art-redesign-v2.md)通过；PM 亲开两张 390×844 成品静态核对。运行 manifest 已换 v3 source 和各自 faceBounds，订单两 CG 缓存各升 redesign-v3，男性胸像锚点与版本 5 已接入。旧 v2 柜台图只保留退回来源历史，当前运行引用不再消费。

用户补充「男性订单管理员别忘了改描述」后，已同步 `manager-dialogue.js` 的 orders.male.bio，实际资料由 `manager-page.js` 的 `managerInfo` 读取 character.bio；仅将另外三句旧压机道具对白换为订单夹及防雨罩，保留其余对白、顺序和机制。人物设定文档同步新外貌。全部资源、引用、资料与独审冻结后，PM 执行最终 `npm run build`，退出码 0；Vite 提示主包 878.60 kB 超过 500 kB 提示阈值。游戏运行未验证，当前用户认可未取得；未运行测试、冒烟、预览、检查脚本、试编译或运行时验证，本轮未推送。

## 2026-11-22　订单管理员画风、朝向、茜梨人设与订单报酬显示

用户重报男女订单管理员与既有管理员的日式动漫画风不一致，指定奥林统一朝画面右侧、茜梨为傲娇；另指出订单报酬的金币单位及显示格式与项目不一致。重新开放八张人物立绘／胸像、两张开屏、茜梨资料与对白、订单金额展示的验收。人物对照既有同用途角色的眼睛、脸型、线稿和上色，金额按项目数字显示规范核对。

追加要求为奥林从零设计、删除男女退稿与旧立绘副本，以及订单列表沿用田地的「缩小」「放大」、用彩色文字标签区分状态、点开订单详情即可查看生产链树。订单卡的金额已改用 `compact` 加「金币」。通用数值查看／复制弹窗、按钮与点击热区，以及式样和验收表中要求提供该弹窗的旧文字已删除。

奥林的脸以仓库男管理员微笑立绘为准，朝画面右前方，双眼可见并看向玩家。首版裁幅纳入腰部和压机，导致横幅里人脸太小。再次取景后，390 像素宽横幅中奥林与仓库男的头高分别为 72.1 和 70.9 像素，但操作压机的双手仍落在胸像裁切下缘，脸右侧缺少肩臂与动作。用户要求重新绘制全身构图，胸像的头部尺度与右侧构图共同复审。记录见[订单管理员重绘审阅](art-reviews/2026-11-22-order-manager-redraw.md)。

用户选定奥林开屏原稿 `assets/source/art/loading/solo/orders/seal-clerk/scene.png` 的画风，指出茜梨开屏 `assets/source/art/loading/solo/orders/female.png` 不够精细。女性开屏重新开放，以所选男稿的面部、头发、衣料和环境细节为画风参照，根据茜梨的人物设定另行构思场景。

普通和紧凑订单卡都在商品名称正下方画状态标签，整张卡片可点击，右侧箭头已移除。订单详情从实际配方递归取生产链，复用科研的查找、筛选、定位、缩放和节点选择。独立静态审阅已核对从列表进入、点节点再返回原树的调用路径。

## 2026-11-22：列表角色回复导致顶部气泡消失

用户截图重报角色管理页列表送礼感谢使顶部气泡消失。[任务卡](tasks/2026-11-22-manager-bubble-coexist.md)。根因为普通顶部在卡片回复期间被 suppressed 隐藏，旧催领并存分支未覆盖普通顶部。MC-1 已修改 `canvas-ui.js`：移除卡片联动隐藏，顶部气泡、文字和操作正常保留；普通卡片接管播放前清除顶部计时锚点以保留原进度，结束后沿原恢复路径接续。失效角色清理、顶部催领／卡片独立路径、同岗位独立会话、原字号高度、Dialog和滚动／后台门禁保留。UI规则同步。作者已结束所有权，PM已阅读实际diff及queue.pause／offer／update源码。未运行测试、预览、检查或编译，实际画布效果未验证；未推送。

## 2026-11-22　订单中心需求

[订单中心需求与验收条件](tasks/2026-11-22-order-center.md)追踪九项需求。已接入正式代码，静态审阅与最终 `npm run build` 已完成，构建命令退出码为 0。用户确认订单溢价逐件四舍五入后乘件数；同刻先换当地日、全部完工入账，再尝试订单，多种商品同时首次完工时按稳定工位顺序取首件。

需求文档由一人撰写、另一人独立审阅，两次退回后终审通过。首轮补齐旧档可证实的本周目候选、长期目标与新任务并列可见、首出货条件文案，以及加工保留量不妨碍手动交单的验收。第二轮删除现行存档没有依据的「跳过引导」迁移分支。实装采用需求文档中的科技费用、前置及任务奖励方案。

经营从 `world.js` 的完工、定时、跨日与售庄进入 `orders.js`，交付经 `main.js` 共用草稿事务结清库存、收入、任务与回执，`world-save.js` 编解码及迁移。旧档当轮售罄的商品可恢复候选资格，生产首单仍等新完工事件。实际经营收入和普通仓库渠道收入分别记录，订单款不改变原送礼额度与行脚商进货预算。三项订单科技、两项行脚商科技分类、任务及开发模式已接入现行定义。地图木牌、订单页、品种和配方选择均已连接当前订单状态。

矿洞上方建筑、摆动信封、四枚图标、订单管理员奥林和茜梨的八张表情、岗位背景及两张开屏均已接入。[独立美术审阅](art-reviews/2026-11-22-order-center.md)记录两次退回：奥林全身稿改回左前站姿；开屏改为右手执笔、左手扶椅。两项修订均通过静态复审。`tests/order-center.test.js` 已补充回归用例。按本次授权，未执行测试或游戏预览，真实旧档迁移、画布交互与动画播放尚未运行验证。Vite 输出主包 873.40 kB 的体积提示。

| 入口 | 后续实装的验收条件 |
| --- | --- |
| 首件商品生产入库、每 30 分钟尝试 | 同时核对当日已生成数和未结束数。首单占用日额度，结束订单不返还额度。 |
| 商品候选与报价 | 本周目最高产出大于零的商品即使库存为零仍可入选（2026-11-23 起取代「曾入库」）。件数和报酬在生成或成功替换时固定。 |
| 接受、交付、放弃、替换 | 接受只锁单，手动交齐才扣货发钱。替换只对未接受单开放，成功才扣替换次数。 |
| 跨日、离线与出售庄园 | 跨日保留锁定单。出售清空全部订单、周目候选和原计时，保留当日两项已用额度。离线按事件时状态补算。 |
| 出货与任务 | 成功交付同事务记出货、经营收入和订单完成数，可同时完成订单任务与首出货任务，保留原首出货回执。 |
| 科技与分类 | 三项订单科技纳入上限、总费用、统计和开发模式。订单溢价升级只影响此后生成或替换的订单。 |
| 画布与提示 | 有可交付单时，地图订单中心门牌右上角与导航菜单订单中心格子右上角亮圆点（与回礼提醒同一圆点），订单中心页标题旁不显示。配方和品种选择只标记锁定单的商品及各级原料，随订单变化刷新。 |
| 大地图与管理员 | 矿洞上方的建筑、动件、图标及两位管理员分别审图并核对实际画布接入，保留管理员对白、资料与收礼行为。 |
| 保存与旧档 | 恢复订单快照、额度、计时与候选。旧档在更新后首次商品生产入库时启动，旧任务回执保留，新任务单独待完成。 |

## 2026-11-22：管理员气泡空间充足却提前缩字

用户截图显示顶部气泡留白明显而字很小。[任务卡](tasks/2026-11-22-manager-bubble-font.md)。根因为 fitManagerSpeech 硬性限制最多3行，即使正文高度足够排更多行也先缩字。BF-1 已改为顶部按实际正文高度排字，保留14／16基础字号、气泡几何、按钮预留与对白交互。用户追加要求注意角色管理页气泡高度：BF-2 已将列表回复高度改为从 replyTop 到原 feature 底边，利用头像高于资料时的空白，以14字号先换行并按实际高度缩字，保留卡高、下方按钮、资料恢复和交互。两处气泡均取消三行上限，UI规则同步。作者已结束所有权，PM 已读实际完整diff。未运行测试、预览、语法／运行时检查或编译，实际画布效果未验证；未推送。

## 2026-11-22：按鲜明人设重写全部对白及帮助，精简文档范围

[任务卡](tasks/2026-11-22-npc-dialogue-rewrite.md)。NPC-L1 已在 `src/view/manager-dialogue.js` 重写22人814个日常、普通礼物、心愿礼物和回礼台词槽；NPC-H1 已在 `src/view/manager-help-text.js` 重写全部生产、新手、研究、行情、闭摊、空位、缺料、升级及五个经营子页介绍，保留按钮名、动态插值和操作事实。既有 `manager-page`／`manager-help` 调用继续使用这两份文案，未改触发、表情、队列或经营逻辑。PM 已逐人阅读全部对白、阅读全文及实际调用路径，局部收尾包括初见熟悉预设、机器式致谢、生硬比喻、升级金币主语和交接查看动作；人工语言审阅提出的三处帮助问题已修正。

NPC-D1 已完成：人设保留22人总表及逐人性格／语言／真实动怒边界，删除属性禁用名单、过程记录、重复科普和防御性禁区；开发规范新增“文档范围与长期设定”，AGENTS.md 同步，明确局部案例不得推导全局或未来限制，PM 已阅读全文核对。全部所有者已结束写入并交回 PM。未运行测试、预览、语法／运行时检查或编译，游戏体验未验证；未推送。

## 2026-11-24（五十六）：首座鱼塘同时完成两条支线任务

[任务卡](tasks/2026-11-24-second-facility-task.md)。根因为规格中 `fishIntro`／`buildFish`（及畜牧、矿业对应两项）条件同为累计购买≥1。按用户采纳方案，`buildLivestock`／`buildFish`／`buildMine` 改名「建造第二座…」、目标改为累计购买 2 座，并排到对应「入库」之后；ID、金币与胶囊奖励不变，已领回执保留。TASK-DEF 改 `objectives.js` 与矿业测试断言；HELP-COPY 为已有设施时的购买引导新增 `buyMore` 八条声线文案。`game-design.md` 支线表与扩展式样 01 同步。PM 已读 diff 并完成最终编译；测试未运行，游戏内未验证；未推送。

## 2026-11-24（五十五）：弹窗内「前往研究」「查看来源」跳转失效

[任务卡](tasks/2026-11-24-dialog-nav.md)。根因为按钮先 `close()` 再 `go()`：关闭弹窗触发 `history.back()` 进入返回状态，随后的跳转被忽略，玩家只回到原页。DIALOG-NAV 已删除 `production-pages.js` 中 4 处跳转前的关闭：批量更换、选择品种（含牲畜／鱼／矿）、选择配方三个弹窗的「前往研究」，以及缺料「查看来源 · 物品」。跳转参数不变，从目标页返回时回到来源弹窗。出售庄园后的跳转由会话重置回庄园，不改。PM 已读 diff 并完成最终编译；游戏内未验证；未推送。

## 2026-11-24（五十四）：生产链弹窗、查看生产线改名、配方查找开弹窗、任务跳转定位

[任务卡](tasks/2026-11-24-chain-finder-tasks.md)。CHAIN-UI／FINDER／TASK-NAV 交付，PM 已逐文件读 diff 并核对任务 ID。

- 图鉴与仓库详情「查看用途」改「查看生产链」：`item-chain.js` `showProductionChain` 弹窗，沿用生产树展示完整上游与递归下游，点节点逐层打开；图鉴内「用于以下配方」列表移除。订单用 `showItemDetail` 不变。
- 图鉴与仓库详情「查看来源」（前往庄园／工坊生产线）改名「查看生产线」（追加反馈七再改为「去生产线」）；缺料时前往图鉴、研发详情前往图鉴的「查看来源」不去生产线，名称保留。
- 品种配方树「查找节点」选中后打开该配方研发弹窗（经由页面重绘打开，避开返回导航期间不能开弹窗的限制）；经营改良树仍定位节点。
- 任务跳转：`ui.go` 新增一次性 `slot`／`source`；无物品的庄园／工坊任务清除旧聚焦；研究类任务带标签（品种配方／品质／经营改良），补 C02／L10／F10 与代管科技节点定位；加工类任务设来源筛选；升级类任务定位到当前最高等级的一处，设施总等级与工位任务按最高者所在页（对 game-design §8.3 固定目的地的扩展）。不改 `objectives.js`。
- 剩余：代管科技跳转后刷新页面只回到经营改良标签，不重开弹窗；仓库／图鉴旧筛选未复位。

未运行测试、预览或实机验证；PM 最终构建成功。未推送。

## 2026-11-24（五十三）：批量升级判定、灰按钮红字原因、订单空状态、设施空列表

[任务卡](tasks/2026-11-24-ui-fixes.md)。五名文件所有者子代理交付，PM 已逐文件读 diff 核对。

- 批量升级（非平均分配）：`world.js` `productionUpgradeBatchQuote` 在余额不足以升级全部所选时，按单项整档费用从低到高（同价按选择顺序）纳入付得起的项，其余跳过；至少一项纳入即可升级，提交按同一报价复核扣费。`batchUpgradeOffer` 增返 `count`，弹窗「升级数量」显示纳入数／所选数。平均分配不变。
- 灰按钮原因：`canvas-ui.js` `buttonAt` 新选项 `reason`，状态禁用的按钮点击后在触点上方以红字（`palette.red`）浮出原因；保存处理中的临时灰态不提示。`float(message, { tone })`，成功浮字不变。生产、工坊、仓库、行脚商、任务、管理员送礼、研发、品质、科技、订单及更新弹窗的灰按钮已补短句原因。庄园编辑器为独立开发工具（自有 Pixi 应用与按钮），未接入。
- 订单空状态：`orders.js` 新增纯函数 `orderIdleStatus`；列表为空时统一空面板 + 原因：今日已满→距次日倒计时；未产出商品→最早商品批次倒计时与进度条（无排产时提示）；无可接商品→提示；其余→距下次订单倒计时。
- 养殖场／鱼塘／矿洞（及田地）空列表改用统一 `ui.empty` 并带对应图标。

- 追加反馈：灰按钮原因「胶囊不足」改为「时空胶囊不足」。`ui.empty` 新增 `valueAtClock`／`progressAtClock`，卡内画实时倒计时行与进度条（等高网格行内可拉伸）。订单页 `orderIdleStatus` 改为 `orderPlaceholders(world, dayEndMs)`：今日剩余名额各一张占位卡，第 i 张按下次尝试 + i × 30 分钟分别判定原因与倒计时；名额用完时一张「今日订单已满」卡含距次日倒计时。
- 追加反馈三：今日名额用完不再画占位卡，改为订单列表之后灰色居中小字「今天的订单都来过了」，无倒计时。
- 追加反馈七：按 PM 清单改掉本次会话其余生硬文案（订单「可下单的商品不够了」、行脚商「行脚商收不了这么多」「换个数量再试试」「正在给这笔买卖备货，稍等一下」、仓库「比例太小，凑不出一件」、生产「先勾选要处理的田地」等改用实际地点名、时空胶囊「现在什么都没在生产」、批量升级「能升级 1 / 4 处」、品质「还没研发出任何品种」），图鉴与仓库详情「查看生产线」改「去生产线」；工坊有来源筛选且筛空时「批量管理」原因为「这个筛选下没有加工位」。
- 追加反馈六：「首单后约 N 分钟到」看不懂，改为「还没开始接单」「第一件商品做好后，再等约 N 分钟」。
- 追加反馈四／五：用户指出该提示不应吸附底部（固定页脚还带白底）。改为订单列表之后的普通灰色居中小字，随内容滚动；为页脚临时加的 `surface` 选项已撤回，页脚代码恢复原样。
- 追加反馈二：用户指出新增文案机械。本轮全部灰按钮原因与订单占位卡文案按[任务卡](tasks/2026-11-24-ui-fixes.md)对照表改为对玩家说话的口语短句（如「金币还不够」「先勾选要处理的位置」「下一张订单在路上 · 还要 X」），条件分支不变；浮字原因均不超过 12 字以免折行。

未运行测试、预览或实机验证；PM 最终构建成功。未推送。

## 2026-11-23（五十二）：管理员与行脚商台词、帮助重写；离线收益关闭退出页面；帮助按钮名标红

- 用户反馈台词与帮助 AI 味重。按[任务卡](tasks/2026-11-23-npc-voice.md)：VOICE-LINES 重写 23 人 `bio`、回礼、闲聊、收礼台词（茜梨原文已合设定未改；条数不变，文本核对各组无重复）；VOICE-HELP 重写 `manager-help-text.js` 全部帮助，升级类补「确认升级」（批量升级实际有该步，`tests/manager-guidance.test.js` 原已要求）。塔珀的牛新起名「老黄」。
- 离线收益：Chrome/Edge 预渲染时弹窗写入的历史被浏览器当作替换，点「知道了」后退离开游戏（推断，未实测）。`showOffline` 在 `document.prerendering` 时等 `prerenderingchange` 再弹。
- 帮助红字：升级、品质、经营改良、介绍的强调词为手写清单，「确认升级」只红「升级」。`manager-help.js` 改为「」内词一律标红，手写清单只补无引号关键词。

PM 最终构建成功；测试未运行，未实看。

## 2026-11-23（五十一）：取消时空胶囊持有上限；生产线数量上限调查

- 用户决定取消胶囊持有上限。`capsules.js` 删除 `capsuleHoldLimit`，`grantCapsules` 全部入账（结果仍带 `remaining: 0n`）；删除报价 `holdLimit`、存档 `capsules ≤ 144,000` 校验、`main.js` 持有上限弹窗及三处触发；开发测试模式改为把持有数设为 144,000；旧档 `pendingTaskCapsules` 领取一次全部入账。单次使用上限 2 小时不变。AGENTS、development.md、式样 10（§10.1、§10.6、§10.7、§10.8 历史标注、§10.9）、任务卡、ui.md 同步；四个胶囊测试文件改为无上限断言（未运行）。
- 调查（只读，未改）：设施每类数量硬上限 40（田地、养殖场、鱼塘、矿洞，`facilityLimit`，存档同限），加工位 48、精制位 32（`stationTypes.limit`）；设施与工位等级均无上限。购买价按 5ⁿ（设施）、25ⁿ（工位）增长，实际可达数量远低于硬上限。

PM 最终构建成功；未实看。

## 2026-11-23（五十）：点击处浮动小字避开手指与光标

用户反馈手机上点击处提示常被手指遮住，鼠标时位置也不对。采用方案 A：`canvas-ui.js` 以捕获阶段记录最近一次按下的输入类型；浮动小字起点在触点上方，触屏上移 70 逻辑像素、显示约 900 毫秒，鼠标上移 36 逻辑像素、约 650 毫秒，仍限制在游戏区内。`docs/ui/feedback.md` 同步。PM 最终构建成功；未实机验证。

## 2026-11-23（四十九）：任务升级引导也改为批量升级

用户截图指出任务引导仍是「第1个鱼塘…每回选「+1」」。上一条刻意保留的任务专用 `upgrade` 同样改写：14 句按角色语气重写，不提第几个与「+1」逐级，引导「批量管理」选中后「升级」，保留任务目标等级（任务完成条件）。`upgradeStep` 不再计算位置入口。PM 最终构建成功；未实看。

## 2026-11-23（四十八）：空列表样式统一、升级帮助改为批量升级

- EMPTY-UI 子代理新增 `ui.empty(message, { icon, hint, height = 112 })`：整宽圆角浅底面板、居中灰字，页面级列表带半透明菜单图标，弹窗内不带图标；固定高度防抖。替换 16 处（经营产出／支出与市场行情弹窗、图鉴、任务、出售庄园历史、送礼选择、行脚商货架／求购／未进货、订单、批量安排与配方选择弹窗、工坊筛选、研究查找节点），文案不变。仓库页及其批量出售筛选保留原样；研究树内与旧 farm.js 的自绘提示、非列表原因句未改。待确认：从仓库打开的产出／支出、市场行情弹窗按「非仓库页」改了。PM 已读组件代码。
- 管理员升级帮助：`manager-help.js` 有任一位置可升级时每页只出一条，不再逐个位置；14 句 `upgradeReady` 按各角色原语气重写，不提第几个与升几级，引导「批量管理」→「全选」→「升级」。任务专用的 `upgrade` 见第四十九条。

PM 最终构建成功；未实看。

## 2026-11-23（四十七）：送礼模式改名、批量升级平均分配与按钮间距

- 全员送礼模式改名「送满今日好感」「送出全部礼物额度」，让玩家知道上限指好感。
- 批量升级新增「平均分配」开关（`settings.batchUpgradeEven`，存档校验、newWorld 默认、`updateSettings` 接受；切换用 `quietAction`）。`world.js` `evenUpgradeSteps`：总级数 = 档位 × 所选数量，每级给当前最低等级项（同级按选择顺序），+0 项跳过；`batchUpgradeOffer`／`upgradeProductionBatch` 增加 `even` 参数（动作校验布尔），报价另返回升级后各项等级供显示。适用于四类设施与两类工位的批量升级（同一弹窗）。
- 「等级」对比行自带分隔线，按钮组紧贴；`canvas-ui.js` 新增通用 `ui.space(px)`，批量升级在对比行后留 9px。
- 空列表样式统一见第四十八条。
fields.md、workshop.md 同步。测试未写未运行；PM 最终构建成功；未实看。

## 2026-11-23（四十六）：平均分配开关切换时按钮闪烁

根因：`ui.action` 执行前先置处理中并整页重绘，弹窗按钮以处理中状态画一帧再恢复。`canvas-ui.js` 抽出 `runAction`，新增 `quietAction`：同样以处理中阻止重复操作，但不做执行前重绘；只用于即时提交的设置切换。全员送礼的平均分配开关与模式切换改用 `quietAction`，其他动作不变。PM 最终构建成功；未实看。

用户反馈仍闪烁：提交后 main.js `paint()` 在 `waiting` 仍为真时重绘，`buttonAt` 以处理中把全部按钮画成禁用。新增 `quietWaiting`：安静动作期间按钮外观不因 `waiting` 变灰（输入仍由 `waiting` 拦截），动作结束复位。其余受 `waiting` 影响的只有命中注册，不改外观。PM 最终构建成功；未实看。

## 2026-11-23（四十五）：送到上限也可平均分配，开关上移

用户要求送到今日上限也提供平均分配，开关移到两个模式按钮上方。`managers.js` 新增 `evenGiftAllToCap`：额度不足以送满全部未满角色时，按各人送满所需价值做带上限的水位均分（先心愿后其余物品，到上限即止）；额度充足时与原送满结果相同。`manager-page.js` 开关移至模式切换前，两种模式及全员已满（无切换）时都显示。任务卡、docs/ui.md 同步。测试未写未运行；PM 最终构建成功；未实看。

## 2026-11-23（四十四）：调整弹窗分隔线、平均分配开关

- 全员送礼调整弹窗在今日好感进度条与物品之间加分隔线；`canvas-ui.js` 新增通用 `ui.divider()` 与 `ui.toggle(label, on, onChange)`（整行可点的开关）。
- 新增「平均分配」开关（`settings.giftAllEven` 布尔，默认关，存档校验与 newWorld 默认、`updateSettings` 接受）。PM 选择：只在送出全部额度模式显示并生效（送到上限时各人件数由缺口决定，平均与上限冲突）；开启后 `planGiftAll(world, mode, { even })` 对剩余额度按已收价值水位填平（`evenGiftAll`），关闭时仍按回礼比例集中。任务卡、docs/ui.md 同步。测试未写未运行；PM 最终构建成功；未实看。

## 2026-11-23（四十三）：添加礼物额度用尽变灰、全员收礼

- 调整弹窗「添加礼物」改为按库存列出，共享额度用尽的行变灰不可点（`indexRows` 新增通用 `disabled`：半透明、无箭头、忽略点击、行高不变），不再因额度变化增删行造成高度抖动；可用件数按库存显示。
- 角色管理底部「全员送礼」左侧新增「全员收礼」（plain，receive 图标），有可领回礼时可用。`managers.js` 新增 `claimAllManagerGifts(world, claims)` 同一事务逐个 `claimManagerGift`，任一回执过期整笔失败；`main.js` 注册动作，胶囊溢出沿用持有上限弹窗，失败提示「回礼已变化，请重新领取」；结果合并为一个「收到回礼」弹窗，不触发卡片台词（同单人列表收礼）。docs/ui.md、任务卡同步。测试未写未运行；PM 最终构建成功；未实看。

## 2026-11-23（四十二）：全员送礼进度条互相联动

用户反馈上一条修复后拉回一种商品，其他商品进度条仍一起往回。根因：调整弹窗进度条 100% 取「库存与共享额度」较小值，送出全部额度时额度是瓶颈，拉回一项释放额度使其他项上限变大、百分比变小（件数未变）。`manager-page.js` 新增 `giftAllStock`：每条进度条 100% 只按该物品扣除其他角色同物品计划后的库存，共享额度只在上拉时封顶件数（被封顶时进度条显示实际占比）。任务卡同步。PM 最终构建成功；未实看。

## 2026-11-23（四十一）：全员送礼调整一项时其他项被改小

根因：全员送满后按送出全部额度生成方案，件数多为当前全部可送库存；弹窗打开期间工位持续消耗原料，拖动进度条触发重绘时按最新库存报价，任一项超出即整份方案作废重生成，玩家调整丢失且其他项一起变小。`manager-page.js` 新增 `fitGiftAllPlan`：报价失效或确认失败时保留玩家方案，按方案顺序只把超出当前库存／额度的项压到上限；仍无法报价才重新生成并提示。任务卡规则「整笔不提交并刷新方案」保持，刷新方式改为先保留调整。PM 最终构建成功；未实看。

## 2026-11-23（四十）：全员送礼立绘平滑缩放

全员送礼列表把 461×289 立绘缩到约 40px，全局 nearest 采样产生锯齿。`canvas-ui.js` 新增 `smoothTexture`：同一图像资源另建 linear＋自动 mipmap 的 ImageSource（共享像素、单独 GPU 纹理，按 URL 缓存，随原图 LRU 淘汰销毁）；`drawImage` 增加 `{ smooth }` 选项，`ui.item` 透传。只有全员送礼列表头像启用，其他立绘与像素图仍为 nearest。PM 最终构建成功；未实看。

## 2026-11-23（三十九）：全员送满后直接送出全部额度

用户要求全员今日已满时打开全员送礼不再显示「送到今日上限／送出全部额度」切换，只按送出全部额度。`manager-page.js` 新增 `giftAllCapOpen`（有人今日未满且有好感资金）；不成立时方案按 all 生成、隐藏切换，存档偏好不变。任务卡、docs/ui.md 同步。PM 最终构建成功；未实看。

## 2026-11-23（三十八）：全员送满后按钮仍可用

用户要求全员今日好感已满但仍有送礼额度时「全员送礼」不变灰。`manager-page.js` `giftAllReady` 去掉「有人未送满」条件，只看额度与可送未保护物品；弹窗内按偏好显示方案，送到上限时全员「本次不送」，切到「送出全部额度」即可继续送。任务卡、docs/ui.md 同步。PM 最终构建成功；未实看。

## 2026-11-23（三十七）：角色管理全员送礼

用户要求角色管理底部吸附「全员送礼」，默认心愿优先、再分其他物品，可调整；决定：默认只送到每人今日上限，可选送出全部额度并记住偏好（`settings.giftAllMode`）；保护锁定订单商品及上游材料与保留量；送后各卡片同时反应且不浪费性能。按[任务卡](tasks/2026-11-23-gift-all.md)分派 GIFT-LOGIC（managers.js 四个导出、main.js 动作与设置、存档、newWorld 默认、tests/gift-all.test.js 只写未运行）与 GIFT-UI（manager-page.js 按钮与两级弹窗、canvas-ui.js 多卡片同时回复、ui.action 返回 giftAll、rewardFlow 红字、item crop）。PM 读 diff 后修正两处：目录页按钮可用判断由每次重建都生成完整方案改为廉价前置条件（目录页随生产完工频繁重建）；确认失败不再在弹窗内重复全局提示。docs/ui.md 同步。PM 最终构建成功；未运行测试或游戏。

## 2026-11-23（三十六）：放弃订单确认文案

`order-page.js` 确认弹窗正文改为「确定放弃「商品名」×件数 的订单吗？」，补一行灰色小字说明后果「订单作废，不发报酬，今日订单名额不返还。」（与式样「当日生成名额维持已用」一致），按钮改为「再想想」「确认放弃」。`docs/ui/pages/orders.md` 同步。PM 最终构建成功；未实看。

## 2026-11-23（三十五）：订单件数按产能封顶

用户反馈订单所需件数惊人（旧式 `ceil(V/2U)` 随本周目累计产值无限增长）。用户决定：记录本周目各商品每小时产出最高值（只升不降），候选改为最高值大于零的商品，件数取「旧式」与「最高值 × 随机 8–24 整小时」两者较小，至少 1 件。PM 经济核对：每件报酬倍率不变（5–10 倍）；按真实目录 1 级单工位，P01 一单 930–2,788 件、P169 一单 2–6 件；纯新规则会让周目开头首单变大（约前 10 小时件数大于旧式），故取小。

实现：`orders.js` 新增 `orders.capacity`（百分之一件／小时，十进制存档，缺字段按空表迁移）、`raiseOrderCapacity`、合格候选过滤与 `order-hours` 抽时长；取得物品不再登记候选。`world.js` `recordOrderCapacity` 在排产、工位升级（单个与批量）后调用；`main.js` 在每次成功操作提交前、读档离线结算前与导入前调用。旧档已登记但无产出的候选保留以通过现存单校验，不再入选。AGENTS、经济准则 E-33、订单式样、game-design、胶囊式样同步。`tests/order-center.test.js` 更新两处候选前提并新增封顶用例（未运行）。PM 最终构建成功；未运行测试或游戏。

## 2026-11-23（三十四）：删除小尾寒羊废案

用户要求删除 L08 小尾寒羊不用的废案。`assets/livestock/raw/l08-small-tailed-han-v1/` 删除 R2–R8 原稿、选择图与输入、旧提示词、拒稿注册与清单共 33 个文件（已暂存的同步移出索引），保留 R9 的 adult／feeding／choice／choice-inputs、prompts-r9、final-source-manifest 与用户原图色温参考；本地忽略的 `assets/livestock/reviews/l08-small-tailed-han-v1/` 只留 R9 证据图。运行素材、注册表与导出产物未动。任务卡、审图报告、final-source-manifest 历史段与 `scripts/render-small-tailed-han-review.mjs` 中指向旧文件的路径按用户选择保留为历史文字，文件已不存在。

## 2026-11-23（三十三）：菜单「设置」独占一行

菜单 19 项按 3 列（窄屏 2 列）排时「设置」单独落在末行。`canvas-ui.js` 导航菜单改为其余 18 项排网格，「设置」在网格下方独占整行（格宽为整行，图标与名称居中）；顺序、键盘焦点顺序与提醒圆点规则不变。`docs/ui/navigation.md` 同步。PM 最终构建成功；未实看。

## 2026-11-23（三十二）：管理员／行脚商送礼表情预载

原因：送礼提交后页面重建，立绘换成送礼反应表情；该图未缓存时新 Sprite 为空，等下载完才出现。`canvas-ui.js` 新增 `preloadGiftPortraits`：任何管理员（含行脚商）立绘显示时（资料卡 drawImage、页面横幅、卡片回复），先载普通表情 smile，再载心愿送礼表情 happy，并标为本次在用，避免被 LRU 淘汰；两张已缓存时直接返回。sad／angry 不预载。PM 最终构建成功；未运行游戏实看。

## 2026-11-23（三十一）：云影离场后及时补云

原逻辑同一高度区域只在前一片完全离场后，下一片才从左边缘入场；漂移约每秒 1% 地图宽，新片约一分钟后才明显可见。`estate-weather.js` 改为每区域两格（池 10→20 Sprite）：前一片前缘到达右边缘时，下一片即从左边缘入场；若下一片更快，则推迟到前一片离场时两者仍相距 4% 地图宽，保持不重叠。数量减少的区域不再接入新片，已在场的照常离场。数量范围、区域、形状、大小、速度、雨天淡出不变。`docs/ui/pages/estate.md` 同步。PM 最终构建成功；未运行游戏实看。

## 2026-11-23（三十）：大地图矿车贴合铁轨

原因：铁轨约以 1/3 斜率向右下，矿车原画车轮水平，旧路径斜率 14/51 且基点偏高，右端车轮浮在远侧轨上方。`estate-map.js` 矿车基点 y 263→276、纵向振幅 14→16.5、旋转 10°，近侧车轮在往返两端与中点均落在近侧铁轨上。按原画像素量轨、本地合成三位置对照图确认（证据图仅本地保存）；未在游戏中实看。`docs/ui/pages/estate.md` 同步。PM 最终构建成功。

## 2026-11-23（二十九）：角色管理列表进度条改为今日好感

角色管理列表卡片中「今日好感」下方的进度条原为好感等级进度，改为今日已得／每日上限。资料与送礼弹窗的等级进度条不变。`docs/ui.md` 同步。PM 最终构建成功；画面未实看。

## 2026-11-23（二十八）：大地图不随生产完工重建

用户采纳方案：大地图页（无弹窗、待开弹窗、导航菜单时）只在 `homeViewKey` 变化时重建，键为处理中状态、金币、胶囊、研发可用、可领回礼页面、可交付订单、任务引导名称、行脚商解锁，与 build 首页分支及 `mountEstateMap` 入参逐项对应；生产完工只改库存与统计，不再触发重建。金币与胶囊只随玩家操作变化，仍走重建以保持绘制代码不变。其他页面不变。性能规约 §1.3 补记例外。PM 最终构建成功；未运行测试或实测。

## 2026-11-22（二十七）：大地图门牌悬停高亮提前消失

推断根因：地图随经营变化重建，鼠标静止时新门牌收不到 pointerover，高亮丢失。`estate-map.js` 以模块级 hoveredSite 跨重建保留悬停建筑，重建时恢复高亮；globalpointermove 移出点击区即取消。构建成功；未实测，根因未经运行确认。

## 2026-11-22（二十六）：第一次出货不再发高级研发点

用户决定「第一次出货」只发金币：`taskResearchPointRewards` 删除 `firstSale`，任务高级点合计 40,152 → 40,151；已领取的旧档不回收。AGENTS、经济准则 E-21、经营式样、平衡验收、胶囊式样、game-design、verification 同步。

## 2026-11-22（二十五）：任务奖励改图标、加速按钮淡色、按钮字号与任务气泡缝隙

任务卡奖励改为图标+数值（金币、高级研发点、时空胶囊），去掉「+」连接与「已到账」，门槛提示接在图标后；科技全满已领取卡不显示奖励行。任务奖励 Toast 改为「任务奖励」+图标项（ rewardFlow／ui.rewards，main.js 结构化 toast）。加速按钮可用时与「换种」同为淡色。按钮字号估算半角字符按 0.6 字宽，「10 分钟」与其他快捷按钮同字号。任务引导气泡三角根部不再露出边框缝隙。构建成功；view 测试失败项与基线相同，view-pages-regressions 中科技全满卡的旧格式断言已过时（该用例改动前即失败），未改。画面未实看。

## 2026-11-22（二十四）：时空胶囊实装完成

[任务卡](tasks/2026-11-22-time-capsule.md)六卡交付：`src/game/capsules.js` 记账与类别快进（设施按批数直算、工位事件推进、停工截断、计算量保护 50,000，实测 48 加工位 2 小时约 0.08 秒）；好感无上限与回礼胶囊（回礼不叠加）；任务胶囊与待领；存档字段（批次起点允许负数）；底栏加速按钮与步进弹窗、地图胶囊余额、任务页待领、回礼领取反馈、开发测试模式发放。PM 修正：起点不压 0、开发测试测试期望；已领任务的胶囊奖励按用户要求照常显示。构建经 `node` 直接调用通过（`node_modules/.bin` 缺失致 `npm run build` 找不到 vite）；全量测试 201/254，53 项为改动前既有失败。画面、手机性能未验证。TC-UI 中途为对比基线执行过一次 stash/pop，已确认完整恢复。

## 2026-11-22（二十三）：设置页去掉操作说明

用户要求去掉设置里的操作说明：`management-pages.js` 删除「操作说明」分区、`showInstructions` 与说明文本；settings、feedback、game-design 文档同步。`settings-guide` 图标保留未用。

## 2026-11-22（二十二）：管理员回礼不再叠加

用户决定：回礼不能叠加，未领取的回礼到下次结算作废。`managers.js` 换日改为：相邻下一天时待领回礼金额与待领胶囊被上一日结果替换，旧待领（含领取余额）作废；相隔超过一天时清零。好感规则与胶囊式样同步。测试断言由存档卡更新。

## 2026-11-22（二十一）：时空胶囊玩法式样

用户确认建筑类别快进、100 个 = 1 分钟、单次 2 小时、独立记账显示于地图金币右侧、出售庄园保留、产出按真实生产结算、开发测试模式发放、数量选择为步进与快捷时间按钮的唯一例外。PM 拟定持有上限 144,000、回礼区间（0–1 级最小 0，10 级 1,800–2,700／岗／天）、任务奖励合计 186,100。文档：[扩展式样 10](expansion/10-time-capsule.md)、[任务卡](tasks/2026-11-22-time-capsule.md)，同步 AGENTS、开发测试模式、ui.md、地图与生产页文档。追加：放不下的胶囊不作废、弹窗提示先使用再领取并保留待领；更新前已领任务不补发；授权测试与原型实测；图标采用用户提供的 time-capsule-96.png。用户澄清：当天达到每日好感上限即有机会获得，删除 20% 超额门槛；用户追加：好感等级取消上限，回礼比例封顶 10 级 150%，10 级后所需好感按 `R(L)=43,500+7,500×(L−9)`、每点礼值 300M；满级特殊判定随之删除。用户确认 10 级后胶囊区间与回礼比例均按 10 级标准。未改代码。

## 2026-11-22（二十）：Safari PWA 反复要求更新与静态资源哈希

根因：线上 `/sw.js` 被 Cloudflare 边缘缓存约 7 天、源站下发一年缓存头，不同节点或时刻给出不同 sw.js，更新检查在新旧间来回。[任务卡](tasks/2026-11-22-hashed-static-assets.md)：public 资源发布为内容哈希文件名并经 `assetUrl` 取址、构建核对 `runtimeAssetPaths`、删除 `?game=1` 与手写版本号、首页写入构建名并注册 `sw.js?v=`、同构建 worker 静默接管、资源加载失败立即检查更新、新增 `public/_headers`、文档与离线测试用例。清单为构建生成物不提交。部署依赖：Cloudflare 规则不得覆盖 _headers、不得缓存 HTML 与 sw.js。最终 `npm run build` 成功；测试、浏览器与线上未验证。

## 2026-11-22（十九）：经营统计增加订单内容

「现在」新增订单收入与订单卡（今日订单／替换额度、未接受·待备货·可交付）；「累计」新增累计订单收入。新增可选统计字段 `stats.orderRevenue`（售庄清零）、`stats.lifetimeOrderRevenue`，交付同事务累加，旧档缺失按 0，不升 schema。统计规格表按现实现重写。最终 `npm run build` 成功。未实测、未运行测试。

## 2026-11-22（十八）：品种配方选择缩略模式预留空行

用户截图：缩略模式按全局分别预留行情行与订单标记行，单格只有其中一种时仍留空。`canvas-ui.js` `choiceGrid` 缩略模式改为行情与订单标记合并为等高信息行依次排列，格高按排取本排信息行最多的一格（用户追加截图确认：无信息的排不受其他排影响）。普通模式不变。文档同步，最终 `npm run build` 成功。未实测。

## 2026-11-22（十七）：订单中心审计后续修正

[任务卡](tasks/2026-11-22-order-audit-fixes.md)。用户逐项决定后：UI-1 加放弃确认（列表与详情一致）、替换成功浮字「已替换」（交付浮字由 `main.js` 改为「已交付 +X 金币」，避免双浮字）、物品详情在来源订单结束后按非订单形式显示、菜单订单圆点并入格子右上角回礼圆点、订单岗位情境帮助（男女各三条）、任务图标 `menu-orders` 与「件」措辞、奥林问候改写；行脚商预留库存显示按用户判断不改。DOC-1 以现游戏为准修正订单中心位置（田地与鱼塘之间）、奥林与茜梨外貌、科技 42 项／1,762 级／6,723,660 点、圆点规则、首页坐标说明、生产链键盘说明；PM 补 architecture.md、game-design.md。PM 已读 diff，最终 `npm run build` 成功。RV-1 运行画面验收完成，[报告](art-reviews/2026-11-22-order-center-runtime.md)无不通过项（证据图仅本地保存）；观察项：320 宽门牌圆点贴字、详情内放弃确认期间底层显示列表；未采集：奥林收礼、320/414 宽详情类画面、回礼与订单合并圆点。

## 2026-11-22（十六）：物品详情改为全局组件并以生产链呈现

原物品详情是 `order-page.js` 内部函数，以「生产材料」「用于生产」列表展示。新建 `src/view/item-chain.js` 导出 `showItemDetail(ui, id, { needs })`：保留库存与本单需要，两列表改为生产链树（上游完整链 + 直接下游一层，当前物品居中高亮，点节点逐层打开）。订单详情改用该组件。图鉴等其他页面未接入，需用户另行指定。文档同步，最终 `npm run build` 成功。未实测。

## 2026-11-22（十五）：订单中心页标题旁不显示圆点

用户要求有可交付订单时订单中心页面右上角不显示圆点。`canvas-ui.js` 删除页面标题旁的可交付指示；地图门牌与菜单入口圆点保留。文档同步，最终 `npm run build` 成功。未实测。

## 2026-11-22（十四）：生产链被底部按钮栏遮挡

根因：订单详情的生产链高度固定取可用高度 66%，未扣除吸底按钮栏，树下部被按钮栏遮住。`canvas-ui.js` 的滚动区为生产链树改为延后挂载：先记录位置并占最小 170，测得底栏后以剩余可见高度挂载，内容高度取树底与底栏起点的较大值；科研页树与卡片内布局不变。文档同步，最终 `npm run build` 成功。未实测。

## 2026-11-22（十三）：生产链显示原料需要数量

用户要求生产链显示需要多少原料。`order-page.js` 新增 `orderRequirements`：从订单件数起按基础批量逐级取整批数乘每批用量，共用材料累加；树卡片标签由来源改为「需 N」，节点详情增加「本单需要」，生产材料值标「每批」。未计入设施／工位等级倍率与现有库存抵扣。文档同步，最终 `npm run build` 成功。未实测。

## 2026-11-22（十二）：生产链绿棕双线

用户截图：面粉、糖浆到产物同时出现绿、棕两种平行线。根因：生产链底层按每节点「后续」方向画半透明绿线（汇线在原料下方），打开时订单商品又处于选中状态，叠加选中高亮的棕色输入线（汇线在产物上方）与关系色边框。改为每个产物按其材料画一次棕色汇入线和一个箭头，生产链取消选中高亮与关系边框；科研页树不变。文档同步，最终 `npm run build` 成功。未实测。

## 2026-11-22（十一）：订单中心圆点统一、生产链去工具栏与图例

用户追加：订单中心门牌的可交付圆点改用其他建筑同一位置与样式（门牌右上角，与回礼／研发提醒共用），去掉专用左侧圆点；订单详情生产链去掉「－」「＋」与「原料在上…」图例，画框上移占满树区域，拖动、滚轮与双指缩放保留。科研页工具栏与图例不变。PM 直接修改 `estate-map.js`、`research-tree.js` 与 orders／estate 页文档，最终 `npm run build` 成功。未实测。

## 2026-11-22（十）：订单标题居左、生产链去查找、鼠标无法拖动

[任务卡](tasks/2026-11-22-order-header-tree-drag.md)。OD-1：订单列表两档卡片与详情顶部改为左图标、右名称与状态（`ui.item` 新增 iconSize／badges／titleSize，旧调用不变）；订单详情生产链不再传 onFind，树在无查找时只画「－」「＋」并平分宽度，科研页保留查找。拖动根因：生产链默认视图在 fit≥0.66 时缩放到整链放进画框，`offsetWithin` 每帧居中，拖动被覆盖；改为默认以常规缩放定位到订单商品，缩小到整链可见时仍按设计居中。首页布局另按三份编辑器导出 JSON 更新并删除导出文件。PM 已读 diff，最终 `npm run build` 成功。未实测。

## 2026-11-22（九）：中、大型作物树阵歪斜与边缘留空

[任务卡](tasks/2026-11-22-crop-grid-alignment.md)。根因：列边界取自手标 furrows 最左点（约 45°），与田地真实横向（约 17°）不一致；排距取不等距手标田垄；边缘为避免裁切不放树。CG-1：从 ground.webp 实测田垄与田地侧边，`crop-layout.json` 新增 `fieldGeometry`（取代 `columnProjection`），列族沿田地侧边透视、排落田垄脊线且排距平滑，铺满至左右与近端边缘（允许画框裁切、远端树冠完整、根脚留 3px 在土面内）；45 种中、大型作物重新生成根位（大型 35→43，中型 51→59，中型列内缩 0.2u、实际列距 0.532u），原画、small 与 C01 不变；`check-facility-art.mjs` 同步（未运行）。CG-2 独立审图：大型通过；中型退回 CG-2-01（左下裸土）已返修，r2 复查关闭。报告 [2026-11-22-crop-grid-v5](art-reviews/2026-11-22-crop-grid-v5.md)，证据图仅本地。PM 最终 `npm run build` 成功。未运行 art:check、未实测、待用户确认。

追加 CG-3／r4：用户指出苹果前排缺株、前排根部太靠前，选择「统一往后收」。近端根位距土面下沿不少于 0.25 倍排距且不少于 8px，贴边点沿列移回；右侧贴草线的少数点再沿田垄向田内平移不超过 0.35 列距（`fieldGeometry.nearEdge`／`sideEdge`）。r3 加大右侧内缩导致右下裸土（CG-2-02），r4 恢复原内缩并逐点处理后关闭。最终大型 44、中型 59 株；苹果前排 3 株；中型右下草丛 1 点因超出平移上限不种。规则已写入开发文档与 farm-crops 技能。PM 最终 `npm run build` 成功，未运行 art:check、未实测。

## 2026-11-22（八）：角色管理改名、研发点余额卡去弹窗、产线扩展按钮吸底

[任务卡](tasks/2026-11-22-ui-rename-popup-footer.md)。UR-1 页面名改为「角色管理」（22 处，路由 slug managers 不变）；UR-2 普通／高级研发点余额卡 `inspectable: false`，发点倒计时本无弹窗；UR-3 六处产线扩展按钮改用页面固定底栏 `ui.footer`。PM 已核对 diff，最终 `npm run build` 成功。未实测。

## 2026-11-22（七）：直接打开页面链接后浏览器返回离开网站

[任务卡](tasks/2026-11-22-direct-link-back.md)。推断根因：加载时无用户激活即 pushState 补父级，浏览器历史干预跳过补出的大地图记录。已改为加载时只保留当前记录，首次用户激活（鼠标 pointerdown、触摸 pointerup、非 Esc keydown，window 捕获阶段先于 UI）时补入父级链；路由变化或会话重置则取消。`docs/ui/navigation.md` 同步。PM 已核对 diff，最终 `npm run build` 成功。未经浏览器实测；首次互动前按返回或刷新后无父级记录属浏览器限制。

## 2026-11-22（七）：NPC 说话不自然，先整理性格属性

追加 NPC-P2 已完成：用户指出正式文档不得使用“建议”等含糊措辞，要求写入开发规约；随后指出平均分配削弱人物个性，要求鲜明性格。[性格设定](npc-personalities.md)已重写总表和22人正文：21人以完整核心类型100%塑造，米绒为元气娘80%／护短姐系20%；总表直接写出各自核心性格，原设定的动怒条件和人物边界保留，正文使用确定性陈述。`docs/development.md` 新增“技术文档用语”，`AGENTS.md` 同步入口，禁止含糊措辞替代要求，同时明确真实未知与未验证状态的记录方式。PM 已阅读全文并按原设定人工核对。范围仅文档，未改游戏，未运行测试／预览／编译，未推送。

用户重报“当前 NPC 不说人话”；2026-11-19 的旧对白完成／独审记录不作为本次问题消失的依据。[任务卡](tasks/2026-11-22-npc-personality.md)。用户明确本轮只输出性格设定文档：[管理员与行脚商性格设定](npc-personalities.md)已完成，覆盖 11 岗位男女共 22 人，逐人记录属性占比、原设定依据、性格描述、语言习惯与边界，属性不在 UI 展示。PM 已人工逐人核对原设定；本轮不包含台词改写或其他游戏改动。未运行测试、预览或编译，未推送。

## 2026-11-22（六）：清理未加载图片、审图证据不入库

[任务卡](tasks/2026-11-22-cleanup-and-review-evidence.md)。CL-1 已删除 public 下 210 个不加载图片（约 5.8 MB），`export-ui-icons.py` 同步；CL-2 删除 canvas-ui 中失效的 plot-C02～C50 图标键；CL-3 删除 `workshop-effects.json`、6 个旧工坊导出／合成脚本与读取已删 feed.webp 的旧审图脚本。EV-1：`.gitignore` 按证据目录忽略图片，1,220 张（约 484 MB）已 `git rm --cached`，本地保留；审图技能、素材技能、AGENTS.md 与文档同步。待用户决定：`assets/mining/png/*-review.png`、`assets/livestock/alignment/*.png`、`assets/livestock/` 根目录总览图。PM 已核对，最终 `npm run build` 成功。未运行测试或 art:check，未提交。

## 2026-11-22（五）：精制清空叉号补白色描边

[任务卡](tasks/2026-11-22-refining-clear-outline.md)。根因：工位卡叉号描边只对 `kind === 'I'` 生效，按旧文档只给加工。已改为加工与精制都用白色描边，`docs/ui/pages/workshop.md:13` 同步。PM 已核对 diff。未实测。

## 2026-11-22（四）：加工／精制传送带按实际数量进出料

[任务卡](tasks/2026-11-22-workshop-conveyor-quantities.md)。根因：进料为与批次无关的随机流，出料每批只送 1 件。已改为按 `batch.inputs`／`batch.amount` 均匀进出料，进料最小间距 56px（互不重叠），出料最小间距 27px（压半件），超过即按最小间距连续输送；精灵池进料 5、出料 9。PM 已核对 diff。未实测。

追加 WS-2：用户反馈平均进料不直观，改为开批后按最高密度（875ms／件）自左缘连续送入、尽早送完，送完后空带至下一批；整批送不完时按最高密度送满整批。采用每批从左缘进入的做法（不预排下一批，避免停工时中途消失，且可原样重建）。批次短于 3.14 秒不显示进料；目录最短加工 I01 满速为 5.6 秒，当前不会出现。PM 已核对，最终 `npm run build` 成功。未实测。

## 2026-11-22（三）：打开菜单时飞鸟暂停

[任务卡](tasks/2026-11-22-menu-bird-pause.md)。根因为 canvas-ui 的 `atmosphereActive` 含 `!navigationMenu`。已删除该条件，`docs/assets.md` 同步；PM 核对 diff，最终 `npm run build` 成功。未实测，未推送。

追加：用户确认行脚商旗子与挂灯在菜单展开时不能暂停。代码本就按 `mapActive`（不含菜单）驱动，只修正 `docs/assets.md` 第 195 行的错误描述。PM 已核对 diff。

## 2026-11-22（二）：农业科技、短批次动画、鱼塘更名与文档修正

[任务卡](tasks/2026-11-22-agri-tech-animation-pond.md)。未授权测试、模拟、预览或推送。

| 用户原要求 | 任务 | 状态 |
| --- | --- | --- |
| 01-operations.md:18 矿洞周期仍为 v11 值，修正为 755–3,210 秒 | AG-1 | 已改 |
| 科技满级模拟结论过期：不运行模拟，标记失效 | AG-1 / SIM-1 | 已改，07 §7.6 已与测时工具说明合并 |
| 农业补齐研发手册、加工提速、周期改良、精制专精，与其他行业统一 | AG-1 | 已接入，未实测 |
| 农业／畜牧／水产短批次动画三档（完整／首末／末帧），取消保底；矿业不足最低时长只显示送达帧；肉用牲畜末帧显示动物本身（用户确认） | AN-1 / AN-2 | 已接入，未实测 |
| 鱼池统一改名鱼塘 | PD-1 | 已改；代码、测试、现行文档与技能已无「鱼池」，历史记录保留 |
| 满级模拟改造为「测量满级需要多久」的工具，并同步文档 | SIM-1 | 已改，工具未运行（用户未授权） |

全部子代理已交付并结束所有权；PM 逐项核对实际 diff 与任务卡边界一致，同步 AGENTS.md 与技能文件。PM 最终 `npm run build` 成功。未运行测试、模拟、预览或游戏实测，未推送。已知过期：矿业关键帧审图证据（短批次场景现为静态送达帧）、v1.14 参考截图中的「鱼池」字样。

## 2026-11-22：任务完成冻结、任务页签与飞鸟时序

[任务卡](tasks/2026-11-22-task-freeze-tabs-birds.md)。未授权测试、预览或推送。

| 用户原要求 | 根因／证据 | 任务 | 状态 |
| --- | --- | --- | --- |
| 卖出庄园后已完成任务重开，再完成不给奖励；完成后应标记已完成，数值怎么变都不能重启 | `objectives.js` `progress()` 只用当前数值判 `done`，仅品质任务与科技全满按领取记录冻结；周回重置设施、工位与田数后，已领任务回到未完成，而领取 ID 仍在，故不再发奖 | TF-1 | 已接入，未实测 |
| 已完成的进度不超过目标，冻结并标注完成 | 同上，`current` 直接显示原始计数 | TF-1 / TF-2 | 已接入，未实测 |
| 任务页加「未完成」「已完成」页签，符合浏览器返回的通用逻辑 | 现行任务页无页签；研究、行脚商页签已在 URL 中并以替换记录切换 | TF-2 | 已接入，未实测 |
| 开屏结束后必定有鸟飞过，之后按定时器触发；页面切换不要有鸟 | `estate-atmosphere.js` 每次挂载新实例时计时从 0 开始，`firstBirdMs=0`，离图销毁后重进即立刻飞第一趟 | TF-3 | 已接入，未实测 |

三名子代理交付后已结束所有权。PM 逐行核对了实际 diff，与任务卡边界一致：`progress()` 按领取记录永久冻结，并按目标封顶显示进度；任务页两个页签写入 `#/tasks?tab=active|done`，切换时替换当前浏览器记录；飞鸟时钟改为模块级会话共享，新实例不重播已开始的趟。PM 最终 `npm run build` 成功。未运行测试、预览或游戏实测，未推送。

追加 TF-2b：用户要求入门完成后，未完成的产业支线也列入「未完成」页签。复用 task_tabs_ui，改动只限 `renderTasks` 的入门后列表（支线在前，长期在后）与任务页文档。PM 已核对 diff，重新编译 `npm run build` 成功，未实测。

## 2026-11-19：撤除新增草树与阳光，交付main差分ZIP

用户撤回新增草树和阳光，要求main差分文件ZIP。执行[任务卡](tasks/2026-11-19-remove-foliage-sunlight-diff.md)：移除运行节点、请求及public资源，保留原稿历史和原生随机鸟；main已fetch确认为45b53ce。冻结后最终构建并更新原Sites，再对精确提交全tracked tree打包新增/修改文件及删除清单。未授权游戏预览/测试，不推GitHub。

撤除已完成并冻结，单一实现者释放所有权；PM亲读4文件实际diff和10项文件删除，草树/阳光不再挂载/请求/发布。原生鸟/随机路线与原建筑/底图不变，源图历史保留；资料已更新当前状态，进入最终生产构建、原Sites发布和main差分ZIP交付。

PM最终生产构建退出码0，后续未改运行输入；以此版本更新原Sites并交付相对main的完整文件差分ZIP及删除清单。

## 2026-11-19：独立草树与地图布景

用户要求原生绘制不同种类的独立草/树图片、适当放到地图并由视觉子代理审美。执行[任务卡](tasks/2026-11-19-map-foliage.md)：3草+3树透明独立素材，少量固定布景，保持认可底图和原建筑、道路/入口/门牌清晰，专门独审源/成品/手机静态叠图；与下方光鸟返修合并最终构建和原Sites发布。未授权游戏运行或测试。

6件原生图及8株摆放实现已冻结，原画/摆放者均结束所有权。PM亲开正常底色图集、390上下地图并读实际加载/视口/销毁路径；独审实际开全图与320/390滚动图，疏密/根脚/色彩/道路/文字无退回项，见[植物独审](art-reviews/2026-11-19-map-foliage.md)。最终构建/原Sites发布待资料全部冻结后统一执行，未运行游戏/浏览器预览或测试。

植物独审及光鸟返修报告均已最终冻结并结束所有权，PM读最终报告；进入统一最终生产构建和原公开Sites发布。

PM统一最终生产构建退出码0，之后仅补交付记录；草树和光鸟返修合并进入原公开Sites同源保存/发布，未推GitHub。

## 2026-11-19：飞鸟层位/随机位置与阳光不可见

用户要求鸟在建筑上方、飞过位置随机，并报告没看到阳光。重新打开气氛项，执行[返修任务卡](tasks/2026-11-19-atmosphere-random-and-sunlight.md)。v69实际已在建筑上/门牌下，但路径为三固定高度；阳光在当前视口左上斜向右下，alpha仅0.034–0.052。本轮将每趟固定抽取随机路线并增强光束可辨性，保留原生纹理、地图建筑/布局/缓存/生命周期；完成静态复查后最终构建并发布原Sites。

返修两模块已冻结，每趟一次5样本固定路线、阳光0.165–0.215与视口覆盖已接入。PM亲读diff并实际开阳光对照，[独审](art-reviews/2026-11-19-atmosphere-random-sunlight.md)新三手机滚动/三路线两方向及源码范围通过，两个所有者结束所有权。与新增草树整图一起等待最终构建/发布，不称真实飞行或浏览器运行通过。

## 2026-11-19：采用认可底图/群像并增加阳光飞鸟

用户已明确认可两张审核稿与原建筑静态叠图，要求采用并在大地图加入阳光光效、快速飞鸟。执行[本轮任务卡](tasks/2026-11-19-approved-art-and-estate-atmosphere.md)：原认可图直接接入，建筑/布局保持；新增有限池的柔光/振翅飞鸟叠层，复用地图可见ticker与缓存。独立完成源/成品/静态手机/分镜和只读源码复查后PM统一最终生产构建，发布原Sites。未获游戏运行/测试/预览授权，不把静态审图记为实际动画体验。

实现与资料已冻结，四名所有者结束所有权；[独审](art-reviews/2026-11-19-approved-art-atmosphere.md)静态图像与源码范围通过，15开屏状态/22脸、原生四翼姿及24–33px主体、8地图分镜和柔光对照无未闭环缺陷。PM亲开关键图并亲读实际接线；原建筑/门牌/动件及site几何保留。进入最终生产构建与原Sites发布，未运行游戏/浏览器预览或测试。

PM最终生产构建退出码0；构建后仅补交付记录，运行输入冻结，进入原公开Sites源码同步、保存和发布。

## 2026-11-19：底图清爽重绘与动态透明群像审核稿

用户否定现群像构图、照搬动作和人物太小，明确允许重叠及屏幕边界裁切，只需脸可辨；大地图建筑全部保持，只改花哨底图。已先拉取最新main `45b53ce`并强制同步两个checkout源码一致，随后按[审核稿任务卡](tasks/2026-11-19-art-review-drafts.md)完成两张原生审核稿：816×1926简洁底图、1024×1536透明近景群像。首稿漏一位行脚商男性已用内置绘图补齐，最终22脸确认齐全；独立静态复查源稿未见需退项，PM亲开最终两图及原建筑静态叠图。提示/实际引用/原始输出记录均保存。用户随后认可两图与建筑叠图，接入和发布由上方后续事项承接；审核稿阶段本身未改运行素材、未构建或发布。

## 2026-11-19：开屏黑块/锯齿与仓库降价播报

用户提供v67开屏截图，报告群像中间黑色成片、锯齿明显，要求视觉子代理核查和尝试Pixi平滑显示；上一轮静态素材通过对本项重新打开。执行[本轮任务卡](tasks/2026-11-19-opening-black-filter-and-market-down.md)：确认旧原画不透明无归属黑块后，按用户要求整幅新绘22人，补全一处右缘手部，取消PM擅加的强制人物间隙条件。开屏三层局部linear，其他图片nearest，加载时序不变；仓库男女正负行情均入原帮助队列，零变动不播。独立源/成品与10张手机静态图复查通过，PM亲开最终关键图；未运行测试或游戏预览。全部资料冻结后PM最终生产构建退出码0，进入原Sites源码同步与发布。大地图仅讨论，源码/资源未修改。

## 2026-11-19：新档男女搭配与22形象开屏

用户确认当前新档11岗全女性，与原11人开屏6女5男不一致，要求新档改为原开屏搭配，并让新版开屏同时展示全部22个男女形象。执行[任务卡](tasks/2026-11-19-manager-start-and-all-appearances.md)：显式按岗位初始化6女5男，旧档/周回保留历史选择；新档映射及旧档兼容分流已实现，PM已读取四条实际调用路径。22形象新群像经两单道具退回后第三版[独立静态审阅](art-reviews/2026-11-19-loading-all22.md)通过，逐个对照22原立绘、四手机尺寸三状态、安全区及横屏入口共18图，PM亲开最终WebP与关键手机图。底部进度和完整外轮廓保留。横屏细五官不作通过，未运行测试或游戏/浏览器预览。全部成果冻结后PM最终生产构建退出码0，进入原Sites源码同步、打包与发布。

## 2026-11-19：开屏进度条移回底部

用户否定v65把进度区放在标题下的布局，要求重新排版。执行[底部进度区任务卡](tasks/2026-11-19-loading-bottom-progress.md)：LOGO在上、群像居中、进度及加载/失败操作区在下，保留完整群像与放大效果，由原独立视觉代理按四尺寸复审。底部版已接入纯布局，图片/URL/状态机不变；[独立静态复查](art-reviews/2026-11-19-loading-bottom-progress.md)的12竖屏状态、2安全区及1横屏图通过，PM亲开最终关键图。最终生产构建退出码0，进入原Sites源码同步与发布。

## 2026-11-19：开屏群像放大与画内裁切返修

用户否定v64群像大小与画内裁切；PM打开实际WebP/静态合成确认前排原图下缘硬截断（390合成约y641，画面内悬空平切）。独立视觉代理再次开图确认；旧报告的轮廓/构图通过已撤回。此前素材审阅漏判本项，旧通过记录不得代替本轮确认。执行[返修任务卡](tasks/2026-11-19-loading-composition-fix.md)：修复原稿外轮廓、增大群像，并由独立视觉代理按四种手机尺寸审阅美学与瑕疵。已补绘前排完整鞋脚，按可见宽度放至113%视口宽，只在视口边界裁切。独立首轮发现浅色文案低对比，已退回在实际实现补深绿底板；第二轮12张静态合成复查通过，[独立视觉报告](art-reviews/2026-11-19-loading-composition-v2.md)已冻结，PM亲自开最终图核对；最终生产构建退出码0，进入原Sites源码同步与发布。仅静态审阅，未运行游戏/浏览器预览。

## 2026-11-19：七项 UI 与分层开屏

执行[本次任务卡](tasks/2026-11-19-ui-loading.md)。

| 用户需求 | 实际接入点 | 交付状态 |
| --- | --- | --- |
| 「商品配方」统一用语 | `objectives.js`、`manager-help.js` | 文案已修正，任务条件不变 |
| 品质/经营改良可操作指导 | `managerResearchHelp`，复用 `qualityDrawOffer` / `techOffer` | 已接当前页签，枚举可升级项目 |
| 三个研究页签不堆返回层 | `gameHistory.write` 与画布来源父级 | 已接replace路径，详情/弹窗保留父级 |
| 批量升级可连点 | `batchUpgrade` 的闭包pending与原action | 成功留窗，保存互斥，重新读取报价 |
| 点击管理员换句与300ms防抖 | `advanceManagerSpeech`、`select`、全部候选与nextGreeting | 已接横幅、列表与资料来源 |
| 资料切角色后不暂停对白 | `managerInCard`、`managerSpeechMount.visible` | 原横幅/来源卡继续显示，不新增资料内气泡 |
| 分层开屏与加载时序 | `loading-screen.js`、`loading-tasks.js`、统一loader与图集准备 | 三层新绘、静态素材审阅通过；加载路径静态复核闭环 |

已做人工源文件阅读与静态素材审阅。未运行测试、预览、语法/运行时检查，未将静态合成称为游戏体验。独立源码审阅的三项问题（pending图集重试、超时晚到写缓存、开屏后弹窗动画卸载）均由原所有者修复并只读复核闭环，见[源码审阅](reviews/2026-11-19-ui-loading-source-review.md)。PM另核对最终短句及实际接线；全部成果已接齐，最终生产构建退出码0；原 Sites 发布继续执行，未向 GitHub 推送。

## 2026-11-19：管理员首页介绍与重复横幅返修

用户重新报告经营首页多加了页面介绍，本项重新打开；此前五子页验收不能证明首页符合要求。本次基于 GitHub 最新 main `14f5041`，执行[四项修正任务卡](tasks/2026-11-19-manager-ui-corrections.md)。

| 需求 | 实际接入点 | 状态 |
| --- | --- | --- |
| 经营首页使用日常台词，五个经营子页保留介绍 | `src/view/manager-page.js` 的介绍映射与 `renderManager` | 已实装，PM 已按实际调用路径读码核对；未做运行验收 |
| 图鉴、出售庄园移除管理员下的小横幅 | `src/view/management-pages.js` 的 `renderCatalog`、`renderFarmSale` | 已实装，PM 已按实际调用路径读码核对；未做运行验收 |
| 统一「切换角色」 | 两个视图文件的介绍、入口说明与操作标签 | 已实装，PM 已按实际调用路径读码核对；未做运行验收 |
| 资料切换按钮普通淡色 | `managerInfo` 的按钮 tone 使用现有 `plain` | 已实装，PM 已按实际调用路径读码核对；未做运行验收 |

本轮未获测试与预览授权，未运行这些验收。四项界面实现与规格已接齐，PM 最终生产构建退出码 0；原 Sites v63 已成功发布。不向 GitHub 推送。

## 2026-11-19：管理员指导与空田开局

按[本次任务卡](tasks/2026-11-19-manager-guidance.md)完成资料、经营子页、帮助与感谢优先级、送礼额度文案和管理列表间距调整，新庄园不再自动种麦。分别由 manager_guidance_ui、manager_priority、empty_prestige_fields 实装，manager_guidance_qa 独立完成 320／390 宽实际 Pixi 画布体验；目录双入口感谢归属首轮退回后复验通过。PM 另行打开重点截图核对。

内容与素材检查通过。全量 213 项通过 210 项，余下三项畜牧选择图用例与修改前基线相同。新增 22 项通过；三个旧开局相关用例改为先验证空田、再手动播种，保留原有回礼、权益和品质断言。

## 2026-11-19：管理员与经营记录扩展

[本次规格](tasks/2026-11-19-manager-expansion.md)由 manager_expansion_spec 编写，manager_expansion_review 独立审阅通过，再交由新的 manager_expansion_impl 实现。manager_expansion_dialogue 编写 22 套姓名和 660 句对白，经独立审阅通过。三枚入口图标新绘并通过原图与小尺寸审阅。

manager_expansion_qa 使用实际 Pixi 画布、发布贴图与点击命中复验 320／390 像素布局，逐格查看 22 套横幅，并验证资料与列表送礼、心愿专属高兴表情、切换形象、顶部白叉提示、统计与历史、浏览器逐层返回。PM 另行打开重点角色、全部横幅及新页截图复核。托管预览不可用，发布前体验使用 CanvasRenderer，未冒称手机浏览器验证。

内容与素材检查通过。全量测试 191 项通过 188 项，剩余三个畜牧选择图用例在修改前基线也失败；本次新增七项均通过。

## 管理员关系与礼物

以 GitHub `main` 的 `759f8ea` 和角色原包为基础。[玩法与界面规格](tasks/2026-11-18-manager-relationships.md)由规格代理制定，独立审阅退回重复确认和剩余回礼两处并复审通过。关系区覆盖 11 页，男女角色分别使用对应立绘、人物资料和台词。送礼共用本轮仓库销售额度，数量可按比例调整或输入。

[素材清单](../assets/source/art/managers/README.md)的 11 张新场景、4 枚新图标和 88 张原立绘裁切胸像通过静态复查。独立体验使用实际 Pixi 渲染、贴图和指针命中，复验 320 × 568、390 × 844 的 11 页和送收礼流程。修复确认区裁切、对话标点换行和交易反馈遮挡。托管预览服务不可用，发布前的画布体验在本地渲染器完成。

管理员专项和新横幅回归通过。全量套件的 3 个畜牧选择图用例与开局产量平衡检查在基线同样失败。

## 2026-11-19：管理员交互、好感与返回

管理员胸像曾为保留完整左右轮廓而缩小；本次反馈已改为保持原视觉尺度及脸部锚点，允许屏幕左缘裁切。气泡尖角和边框同路径，提示关键词用红色。逐字对白与 FC 方波音共用可见时间，完成后停留至少三秒。回礼可领取时点亮建筑牌、菜单入口和仓库的行脚商按钮。全局 Toast 增加关闭叉。话术与好感礼值见[管理员规格](tasks/2026-11-18-manager-relationships.md)。

连续关闭弹窗会把子记录覆盖成重复父级。修订后，返回优先复用记录中的父弹窗、详情或页面，并处理菜单与直达页面的标准上一级。规则见[全局导航](ui/navigation.md#返回上级与来源)。

## 扩建红点、配方占用与改良文案

以 GitHub `main` `e7fb50d` 对应的 Sites v56 源码树为基线。production_ui_counts 负责六类生产页扩建提示和选择卡产线数。tech_copy_review 负责经营改良数值标签。PM 核对现有报价和状态来源、最终构建与发布。

## 2026-11-18：全局页面菜单

以 Sites v54 `103ac9e` 为基线。游戏各页右上角显示菜单按钮，展开为纯文字的游戏页面入口，含设置。game_menu_ui 负责画布与回归改动，game_menu_art 负责原图、导出与出处，PM 核对成品、构建与发布。

15 个页面入口、外部收起及短屏滚动回归通过。[新图标](art-reviews/2026-11-18-nav-menu.md)在实际尺寸下通过静态审阅。画布输入套件 35 项通过，畜牧选择图用例在基线与本版均失败。

Sites v55 `344fc6d` 后改为上图标、下文字的入口网格，并将「首页」改为「大地图」。沿用原两位所有者分别交付画布网格和 15 张菜单新原画，PM 核对小尺寸成图、验证并发布。

## 2026-11-18：庄园地图首页

十处场景入口取代底部标签。地图背景、建筑与门牌分层，十处分别驱动局部动效。22 张发布图通过[静态审图](art-reviews/2026-11-18-estate-map.md)。十个入口、滚动归位和旧直链的回归通过。完整测试保留基线三个畜牧选择用例失败。托管预览服务不可用，真实画布观感待验。见[任务卡](tasks/2026-11-18-estate-map.md)。

### 地图布局复调

画面从五排两列改为沿地形分组。新地景按溪弯、矿壁支路、装卸场和下段石坪定位。建筑与门牌独立校准。320 像素窄屏检查十处热点在地图范围内且互不重叠，现有直达与返回回归保留。

### 路面净空与入口清理

逐栋调整地图建筑的落脚点，重查主路、矿洞支路和南端通路。稻草人与黄铜望远镜使用独立动件，经营厅换为木梁石墙建筑，锦鲤到端点直接切换朝向。任务公告栏移到上段并显示当前引导，经营页和田地页移除重复入口。功能横幅保留原图，页名集中在顶栏。首页金币余额只读。见[独立静态审阅](art-reviews/2026-11-18-estate-feedback.md)。

### 海岸布局与手机白闪

田地回到首屏中央，海边鱼池用干岸分隔淡水池与外海网箱。地图下半部按海岸地形重新定位。独立审阅逐屏对比用户的 414 × 825 截图与三种竖屏宽度合成，发现 320 像素宽滚到底后田地门牌被顶部余额遮住一角，打回后复查通过。见[海岸布局审阅](art-reviews/2026-11-18-estate-coast.md)。

已消除首页重建时等待异步回调挂载缓存纹理的空帧路径，并将视口重置与绘制合在同一帧。已补回归用例，未运行自动测试、移动设备复验或发布。

### 首屏空地

放大田地并向左上挪，畜牧场南移。独立复查对照用户圈出的两块空地，同时核对道路、入口和首屏金币栏。按用户要求，滚动过程允许地景经过固定金币栏。地图定向回归通过。见[首屏独立复审](art-reviews/2026-11-18-estate-spacing.md)。

### 建筑尺度统一

十处入口以原田地可见宽度约占地图宽度 49% 为基准，重排至加长的海岸路并重画南北段地景。审阅发现底边压缩造成花丛及海浪变形，修正导出后复查通过。见[建筑尺度独立审阅](art-reviews/2026-11-18-estate-large.md)。

### 紧凑分组与局部海湾

经营／任务、畜牧／田地、鱼池／矿洞、加工／精制、研发／仓库按组错开落位。任务公告栏缩到地图宽度的 20%，保留可读引导。重绘地景把海面收在鱼池旁，窄屏首屏与全图复审通过。见[分组独立审阅](art-reviews/2026-11-18-estate-groups.md)。

### v50 门牌与纵向间距返修

用户提供两张实际画布截图，指出首组和下段位置过低、畜牧与田地需向左上挪，经营及研发门牌偏离主体，各牌尺寸不一。此前的道路与点击区验收漏查了这些画面问题。修订按原截图逐项对照，由新审阅者打开实图复查。

统一门牌大小，经营与研发按主门居中。首组上抬，畜牧与田地左上移，工坊和末组明显上抬。缩短首尾留白与海湾下方地景。320、390、414 像素宽的[独立审图](art-reviews/2026-11-18-estate-alignment.md)及三项地图回归通过。

### 摆放编辑器

独立画布 `#/estate-layout` 使用当前庄园场景和十座建筑。可拖动与缩放，按当前草稿导出 JSON，供接收布局后修改首页。2026-12-15 随二维地图一并下线，见「2026-12-15 清理二维遗留代码与规范」。

## 2026-11-18：矿业三类与四类商品

补充 PM15–PM23，含六种三类和三种四类商品。全部使用现有中间产物。来源从投入向上追溯，图鉴、工坊分类和复合商品任务读取同一口径。九件图标随目录接入。

运行目录生成后共 574 项、476 条配方、572 项研发。已有四项批量和七项周期随新配方重算，新增商品最短间隔为 11 秒。原配方的材料与数量保留。实际变动见[矿业复合商品](expansion/09-mining.md)和[经济变化记录](expansion/07-balance-validation.md)。

Sites v41 的九款新品因图标以料理呈盘重新打开。PM15–PM23 更名并重绘为密封零售商品，材料、生产数值和研发条件沿用 v41。[九件成品静态审图通过](art-reviews/2026-11-18-mining-packaged-products.md)。商品包装要求写入 AGENTS、物品图标规范、商品工作流及审图标准。

## 2026-11-18：界面优化

出售庄园的预计高级研发点只展示，列表末项去掉多余分隔线。新游戏默认静音。品种配方和经营改良统一使用可研发筛选，图鉴五个复杂度筛选同排。行脚商入口常开，未解锁时显示两个条件的当前进度。仓库产出与支出的净变化按正负着色。

Sites v38 的行脚商未开摊页因布局过简重新改版。使用[独立闭摊场景](art-reviews/2026-11-18-merchant-waiting.md)和带图标的进度卡，区分两项条件各自是否达标。仓库销售额恰好 1M 时仍未完成。素材已做静态审阅，画布运行待验证。

开摊条件以「庄园」「工坊加工」「仓库」指明玩家要做的事。品种条件在 320 宽度用一行，出售条件在「加工品」后换行。进度数字与进度条分行显示。

## 2026-11-18：行脚商

[行脚商式样](ui/pages/merchant.md)已独立复审通过。买入、卖出分别以金币结算。每批只收指定物品，收购倍率在 1.25、1.5、2 倍中独立抽取。实际卖给商人的收入进入进补货账，预算受本轮生产总值上限约束。

卖出选量按件临时预留，后台自动入库不改变选量。完整换货后清空页面和旧预留，回到新货架并提示一次；同批自动补货继续保留选量。

## 2026-11-18：庄园购买按钮与出售清单

出售预览与确认共用清单。清空项目只显示设施名称，工坊只显示重置后的配置。庄园四类设施的购买按钮移到列表末尾，使用与工坊一致的黄色按钮样式，空列表也可购买。

## 2026-11-17：畜牧进食错帧

Sites 第 28 版上线后，LIVESTOCK-IDLE-PHASE 以独立上下文修正同栏动物共用一帧的问题。同栏动物按固定站位错开起始帧和切帧时刻，成长阶段、既有图集、生产与收获按原流程处理。发布后将此次变更连同当前版本的其余变更打包为相对 GitHub `main` 的新增和修改文件。

## 2026-11-17：放置庄园更名

以 Sites 第 27 版源码为基线。游戏标题改为「放置庄园」，底部菜单、任务跳转和周回入口使用「庄园」「出售庄园」。原畜牧场设施改称「养殖场」，畜牧分类名沿用。商品 PL20 的名称同步更新。

- MANOR-RUNTIME 负责游戏文案、路由接入和受影响的测试断言。原链接、存档标识及商品 ID 沿用。
- MANOR-CONTENT 负责现行文档、目录输入与生成文件。历史记录沿用原名称。
- 含「全部」的矿业筛选组同排，与其他控件左右对齐。庄园首页的四个设施页签沿用普通样式。MIN-WAREHOUSE-UI 同时负责空仓顶部横幅，库存区的空仓图标和提示保留。

各任务使用独立上下文。测试、预览和发布未执行。

## 2026-11-17：矿业上线反馈

以 Sites 第 26 版的 GitHub 源码 `19211f4` 为基线。

| 反馈 | 完成条件 | 文件所有者 |
| --- | --- | --- |
| 矿业筛选按钮掉到第二行 | 同组按钮在竖屏同一横排。缩窄按钮并按可用宽度缩字，保留完整按钮命中区 | MIN-UI · `src/view/canvas-ui.js`、筛选调用与对应界面规格 |
| 矿业三层产线聚在少数工时段 | 原料、加工品、商品各自分布在早、中、晚工时段。生成目录沿用新品周期间隔、配方供料和计价规则 | MIN-TIME · 目录式样、生成算法与运行目录 |
| 矿车看起来从洞身后经过 | 测量洞口范围，车和货在洞口前按行驶位置连续淡入淡出。生产、出洞、卸货与停站时间沿用原来规则 | MIN-ANIM · 矿车动画布局、渲染与同源关键帧合成 |
| 第一种矿的研发占用小麦与面粉 | 岩盐研发改用用量较低、早期可取得的材料，保证后续矿种研发可达 | MIN-TIME · 研发表与生成目录 |

三个任务各使用独立上下文。目录与任务金币上限已重新生成。详情见[无科技单批周期](expansion/09-mining.md#基础周期)及[矿洞卡片](ui/pages/fields.md)。测试、画布验收及远端发布未执行。

## 2026-11-17：矿业完整接入（本地交付，运行验收待授权）

任务与文件所有权见[矿业任务卡](tasks/2026-11-17-mining.md)。40新品、矿洞第四页签、分层矿车时序、7项50级改良及全局品质机制已接入。新品与全部品项无科技基础周期差严格大于10秒，生成时通过原门槛，只豁免固定525旧品互比。三个旧产业各用5种低频二级料、每种直接新增一次且2份。经营、存档、离线、品质、研发、任务、图鉴、仓库、行情及四产业文档已覆盖；目录565项/467配方/563研发，科技33项1474级，任务73项。

原画、40图标、9UI、10场景及背景/矿车分别交付。独立子代理真实打开全部源/成品与24张320/130px关键帧联系表，邻图残片返工并复查关闭，静态范围通过；长批读取当前batch.end，提速后仍对齐完工前2秒，短批独立5300ms展示。详见[美术审阅](art-reviews/2026-11-17-mining.md)、[经营源码审阅](reviews/2026-11-17-mining-game-review.md)和[经济差异](reviews/2026-11-17-mining-economy.md)。全部所有者交付后，PM执行`npm run art:check`（98设施及矿业全资源覆盖）与`npm run build`，均成功，生产输出dist/已更新。未运行额外测试/模拟/浏览器验收，不将静态或编译通过冒充真实运行通过；无提交、推送或发布。

## 2026-11-17：工坊正视流水线

现行规格见[工坊传送带动画](ui/pages/workshop.md#传送带动画)。

| 反馈 | 接入点与验收条件 |
| --- | --- |
| 加工和精制改为平视正面 | `production-pages.js` 和 `canvas-ui.js` 将普通卡片的横向场景放在生产信息上方，铺满内容区。紧凑视图沿用原卡片布局 |
| 木板带在左右边缘裁切，两侧都向右走 | `workshop-visuals.json`、`workshop-layout.js` 和 `workshop-animation.js` 分层组装独立原画。两带与居中的木质机器相接，带面保持同一高度，运行时两边带面一起向右滚动 |
| 左侧画外进料，真实完工才出料 | 配方材料复用仓库图标，可重叠进入。成品使用本批产物图标，沿右侧带面全程不透明地滚出画外 |
| 开工时机身轻微抖动、齿轮转动并排烟 | 停工后停止带面、机身和齿轮运动，停止进料、排烟，已发出的成品可继续滚出 |
| 动画按可见区挂载，缺素材时区域留空 | 检查滚出、切页、弹窗和后台的卸载，以及素材完成时仅挂载可见卡片。缺素材、加载中或加载失败时保留原区域 |

136 项回归与发布构建通过。新增回归覆盖动画区域位置、画框裁切、成组送料和真实完工出料。浏览器预览服务不可用，实机观感待核对。

## 2026-11-17：新品生产周期

五类新增物品共用[基础周期间隔规则](expansion/07-balance-validation.md#新增品项周期差)。目录生成后比较新品与全部物品，两件相差 10 秒以内（含 10 秒）时报错。当前 525 个品项仅豁免彼此之间的冲突。

## 2026-11-17：批量管理与价格展示

| 反馈 | 接入与验收 |
| --- | --- |
| 牧场、工坊、仓库产线与物品多时难找 | 三页提供批量管理、缩小与放大。批量弹窗按当前页签和筛选显示格子、选中数量、全选和取消选择 |
| 批量更换、取消或升级产线 | 同一设施类型一次操作，升级可选 1／5／10 级并合计费用。更换和取消维持对应单行处理规则 |
| 批量出售 | 对每种选中库存取同一百分比，逐项向下取整，汇总件数、成交价与保留量影响，确认时重新核价 |
| 价格与行情标记 | 品种配方显示单价和基础每批总价。行情图标与倍率跟随品名，宽度不足时换行 |
| 普通研发点余额 | 品质与经营改良采用同样的余额卡样式，各显示对应币种 |
| 紧凑卡片底边不齐，农产品选择卡上下留白过多 | 每行卡片按最高内容对齐。选品卡以单行品名为最小高度，遇到换行只增高所在行。图标、品名及行情、耗时整体垂直居中 |
| 紧凑卡片的操作按钮高度不齐 | 牧场、工坊和仓库将操作按钮对齐到每张卡片的底部 |
| 工坊停工难识别，牧场放大模式缺总价 | 缩小工坊用红字标出现有停工状态。放大牧场按展示批量和品质单价显示总价 |
| 出售牧场的「保留」说明换行后超出背景 | 说明行的背景按实际文字高度展开 |

121 项自动回归及发布构建通过。新用例覆盖批量原子升级和退款、按市场报价逐项计算出售、勾选命中、长名称换行及基础批价。

## 2026-11-17：市场经营改良

[规格](reviews/2026-11-17-market-upgrades.md)经独立复审通过。品质页只显示普通研发点。经营改良「市场」组收录预测、操纵、市场推广和溢价销售，首级分别为 60、50、30、40 高级研发点，满级共 28,060 点。科技详情删除重复说明，代管时长只显示当前值和下一级值。[五枚专用图标](art-reviews/2026-11-17-market-tech-icons.md)的原稿、WebP 和缩放预览已复核。

独立校验覆盖新行情的三轮抽样、当日倍率和成交报价冻结、重置及次日行情、存档倍率边界。525 个品项、437 条配方、523 个研发节点和 18 项任务金币上限复算通过。每日回访一次的分阶段经营模拟于第 522 日点满 26 项改良。

## 2026-11-17：科技、品质与市场

[现行实现规格](reviews/2026-11-17-research-and-market.md)经独立复审通过。首审提出的旧任务状态、随机序号和跨日行情边界已明确。

| 用户要求 | 验收重点 |
| --- | --- |
| 普通研发点与品质抽取 | 在线和限时离线结算、倍率上限、一次 100 点、低品质加权、六项累计抽取任务 |
| 经营改良 | 代管 6 至 72 小时、四条高阶前置降至 20 级、逐项等级和总预算 |
| 市场波动 | 本轮 100,000 产值后启用。选品、方向、幅度三轮独立抽取，重点检查每日重置、次日倍率预测、仓库成交重算和界面标记 |

普通研发点、上涨和下跌的[原稿与导出记录](art-reviews/2026-11-17-market-and-basic-research-icons.md)已静态复核。

107 项回归和目录独立复算通过。每日一次的分阶段经营模拟在第 179 日购入四项高阶科技首级，第 537 日以 468 万高级点点满 24 项改良。市场策略按每日每品项一件模拟 180 日，预测和三次重置合用时成交收入为基准价的 111.11%。

## 2026-11-16：高级研发点图标

第 11 版以 `0b3cfcc` 为基线，为当时的品质和经营改良费用及余额添加 `research-point` 专用像素图标。源图、发布图和静态复核见[高级研发点图标记录](art-reviews/2026-11-16-research-point-icon.md)。第 11 版构建和部署成功，待画布验收。

## 2026-11-16：可操作提示、任务说明与界面对齐

| 反馈 | 源码接入与负责项 |
| --- | --- |
| 底部「研究」和研究顶部页签提示有可操作项 | `research_ready_tabs` 在 `research-page.js` 按真实报价筛选品种配方、品质和经营改良，每类找到首项后停止；`canvas_ready_indicators` 在 `canvas-ui.js` 让顶部和底部共用结果，依赖未变时复用 |
| 牧场、工坊各槽位在可升级时显示红点 | `slot_upgrade_indicators` 在 `production-pages.js` 使用一级升级报价，复用卡片已有报价，新增查询延后至卡片可见 |
| 放大红点，将按钮红点固定在按钮右上角 | 第 8 版发布后重新打开红点外观项。`indicator_placement` 已将 `canvas-ui.js` 的红点直径统一为 12 逻辑像素。`buttonAt` 和底栏按各自的右上边界定位；研究缓存和槽位可见区计算沿用原路径。第 9 版构建和部署成功，待画布验收 |
| 移除「批量出货」和「设定工位优先」任务并说明任务完成方式 | `task_clarity` 负责 `objectives.js`、存档兼容和 `management-pages.js`。两项从入门主线移除，已到账记录保留，各任务卡直接说明达成条件 |
| 空仓「库存 0」移到图标下方并居中 | `task_clarity` 调整仓库空态顺序，`canvas_ready_indicators` 接入水平居中文本 |
| 双烟囱分居齿轮组上下并对齐 | `workshop_chimney_alignment` 在 `workshop-effects.json` 中将烟囱装在机身中心线，纵向偏移为 −68、+68 |

五项实现分别使用干净上下文和互斥文件所有权。未运行测试、编译或画布预览。

## 2026-11-16：工坊按钮、双烟囱与空仓图标

以 `4a79481` 为基线。增设加工位和精制位改用黄色，空工位的「选择配方」改用绿色。仓库本轮无获取记录时显示透明空仓像素图标和两个入口。加工机与精制机各用两个对称烟囱和两枚反向自转齿轮，双烟源增强半透明烟雾。动画使用按需纹理和现有展示时钟。见[绘制与素材复核](art-reviews/2026-11-16-workshop-warehouse-assets.md)。待画布验收。

## 2026-11-16：精制升级卡死、工坊按钮样式与性能第一批

[任务卡](tasks/2026-11-16-perf-impl-and-workshop-fix.md)。卡死根因：空工位升级对话框对 null 产出调用 `compact` 抛错，且 `redraw()` 无 finally，使画布永久停止重绘；已修复对话框并加固 redraw。工坊按钮：升级统一在右侧且唯一为黄色，其他（选择/更换配方、查看来源、优先、增设、查看研发条件）为第二按钮样式。性能：仅在结构变化时重建页面、投影复制、离线追赶 RP 一次开方、研究页 Set、反馈气泡/进度条不再逐帧重建。PM 最终 `npm run build` 退出码 0；未运行测试或画布验收，待用户实机确认。

## 2026-11-16：性能评估

用户要求在不破坏玩法、不出错的前提下评估性能并给出提升方案。静态审阅结论见 [性能报告](reviews/2026-11-16-performance-review.md)：主要开销是每秒整页重建（深拷贝世界加销毁重建显示树和动画），其次是离线追赶、研究页 O(n²)、反馈气泡逐帧重建。仅文档；未剖析、未改代码，待用户决定是否实施。

## 2026-11-16：经济再平衡 LT-2026-11-v3 实施

用户要求按最新代码（8a0d570）结合 [再平衡方案](reviews/2026-11-16-economy-rebalance-plan.md) 修正项目。[任务卡](tasks/2026-11-16-economy-v3-implementation.md)：式样、生成器与数据、逻辑与存档、界面四个所有者并行；PM 已按方案 §7 改 AGENTS.md 科技/研发条。工位增长按默认每级每批 +1 件。已交付：式样、生成器与 v3 运行数据、逻辑与存档迁移（v2→v3 金币/产值/T ×10）、工位升级界面、69 项任务与任务 RP。PM 最终 `npm run build` 退出码 0。未运行测试、预览或实际游玩验收；`tests/*` 未随新数值更新。

## 2026-11-16：仓库每小时产出与支出图表

仓库顶部增加产出／支出入口。`forecastHourlyProduction` 按当前设施和工位安排估算每小时产出与配方耗料，待料工位计入预估。每项显示产出、支出与带符号的净变化数值。弹窗顶部用「每 3 秒更新一次」和圆形进度取代两段说明。画布在弹窗激活时立即采样，随后每 3 秒更新并重置进度，退出弹窗停用采样。待画布验收。

11 月 17 日修正数字格式。产出、支出和净变化按整件显示，从 1,000 起使用整数缩写，例如 `1K` 和 `1M`。取整后为零时显示 `0`。图表继续按原预估值排序，采样和结算口径沿用原规则。

## 2026-11-16：科研单价、仓库库存和游戏列表连续滚动

| 反馈 | 源码接入 | 状态 |
| --- | --- | --- |
| 品种配方科研显示解锁品项单价 | `researchDetails` 在解锁行下方读取 `unitPrice`，显示金币单价 | 已接入，画布未验收 |
| 仓库显示本周目获得过的物品，清零后保留卡片，避免高度跳动 | `renderWarehouse` 根据当前周目的库存记录列出物品，保留零库存行并禁用出售。`sellFarm` 重置库存记录 | 修正已接入，待出货与跨周目验收 |
| 去掉仓库详情的复制完整数量 | `warehouseDetail` 保留完整整数显示，移除复制按钮 | 已接入，画布未验收 |
| 游戏列表连续滚动，按视口绘制和加载 | `scrollList` 接入牧场、工坊、仓库、图鉴及其用途列表、任务和离线结算；视口外列表行停止绘制，静态图片首次进入视口才请求；设施与工坊动画沿用可见区装卸逻辑 | 已接入，未运行滚动、定位、图片请求或动画验收 |

## 2026-11-16：机器烟囱层与半透明漂浮烟雾（历史）

用户要求木质工坊机器增加独立烟囱层，烟囱上再有半透明、会飘动的烟雾层。[任务卡](tasks/2026-11-16-workshop-chimney-smoke.md)两个互斥输出均已交付：一次内置image_gen新绘透明2×2原稿，发布96²烟囱／三烟团、effects JSON与来源／prompt／producer齐备；layout／renderer已接入既有按需loader。烟囱40²、顶口锚精确归一至中心，随机器抖动；6烟团池按600ms发射／3200ms寿命，24→60扩散、alpha≤0.35，上升／横漂／轻摆和淡散，离口后不随机器摇；运行联动、暂停隐藏。维持现有边缘随机进料、成品不淡出、无背景与无回退。

PM已实开真实原稿及4最终WebP，并读效果登记→源表→all-loaded纹理加载→layout／frame→Sprite分层及销毁的实际链。独立审图逐件实开4组PNG／WebP，源图／成品条件通过，无退回；[报告](art-reviews/2026-11-16-workshop-chimney-smoke.md)。源码和素材所有权已交还PM。用户「保持不运行」有效，未运行测试、预览、合成、语法／运行检查、资源门或编译；130px组合和真实漂浮／半透明／遮挡、用户认可仍未验收。

## 2026-11-16：工坊木质机器与木板履带重绘（旧俯视版）

前置代码修改已交付并完成源码整合后，用户要求把机器与履带重新绘制为木头风格。[素材任务卡](tasks/2026-11-16-workshop-wood-art.md)已完成：内置image_gen三次真正重画加工机、精制机与木板带面，保留原稿／真实输入／提示词／登记、PNG／WebP与producer。已激活 `src/content/workshop-visuals.json` version6，实际只消费三个wood-v6发布路径，旧金属／橡胶及背景退出活跃加载；不是滤色旧图或程序替代绘图。PM已直接打开三原稿和三最终WebP，读实际active→loader／layout→renderer及来源／producer链，纵向正俯视、无突出接口／护栏、400高上下裁切、无背景、左外随机Y成组进料／不淡出出料和无回退规则保留。

[独立审图报告](art-reviews/2026-11-16-workshop-wood.md)逐件打开三组PNG／WebP，源图／成品木质风格、完整轮廓和等比来源条件通过，无具体退回项。全部所有权已交还PM。用户「保持不运行」继续有效，没有测试、预览、静态拼图、语法／运行检查、资源门或编译；实际130px组合、平铺接缝／滚动／遮挡与用户认可仍未验收，不写成运行通过。

## 2026-11-15：动画禁止回退、左侧随机位置进料、机身满幅（旧俯视版）

用户明确否定上一轮固定左中点：左侧随机位置出现材料，允许重叠、同时多个；随后指出内部闪现，入口必须位于最左侧画面之外，随机的是进入高度和数量，不能在带面内随机X直接出现。右侧成品直接滚出右边缘，不淡出；图标继续放大。中央机身等比放大，上下允许裁切以填满动画块，背景不再加载或绘制。牧场和工坊动画均不得使用回退图标，未来不得擅自恢复，已写入AGENTS长期规约。

[本轮任务卡](tasks/2026-11-15-workshop-random-area-no-fallback.md)两个输出均已交付并放权：新上下文代理删除canvas／产线声明的回退路径；原工坊动画所有者修订为X=-44画面左外、Y44..276随机、每组1–3件滚入，单材料可多件并允许重叠，固定12个Sprite，修正内部闪现。图标88／96，成品alpha恒1滚到中心X368后完全出画；机器高400、上下超出40并mask裁切，背景已从loader／渲染／活跃及候选配置移除。PM已读实际卡片声明、加载／挂卸载、layout／frame／renderer与producer消费链。旧单点进料和背景层规则已被本次要求取代。用户「保持不运行」持续有效，未执行测试、预览、合成、检查或编译，实际观感未验收。

## 2026-11-15：L06 成熟第 2 帧阻断构建

用户本次 `npm run build` 日志显示，资源门禁在 `assets/livestock/animals/L06/mature-2.png` 报“畜牧脚线下疑似烘焙地面投影”（`scripts/check-facility-art.mjs:126/516`）。重新打开原畜牧低嘴／脚线登记项，旧静态审阅不能关闭此构建失败。按[任务卡](tasks/2026-11-15-l06-build-shadow.md)确认是真实前蹄而非烘焙投影：成熟源脚点偏高，四帧统一校正到源y819并保留源窗与尺度，重导L06图集／回退和运行脚印／饲料位置，V7选择原输入归档保留。本轮检测器和阈值未改。PM已阅读真实生产与运行消费链，并打开新分镜、发布图集及回退，[局部静态复查通过](art-reviews/2026-11-15-l06-build-shadow.md)；构建通过状态仍待验证。本轮未获得运行验证授权，没有运行门禁、测试或构建。

## 2026-11-15：左右满高度传送带与随机单点进料（历史，单点已被纠正）

上轮交付曾取代逐材料多条带：左右仅两片320满高带面，单点[0,160]材料流按recipeId+周期的打乱顺序逐个进入，每轮覆盖全部材料；右侧中央在首材入机后出料。材料／产品图标64／72并分别单侧遮挡；已安排工坊artAspect改1以铺满方形动画块。用户再次明确左侧随机位置不是一条线，本段单点规则与尺寸仅作历史，以本清单最新项为准。PM已读上轮layout→frame→Sprite池和状态时钟接入，未运行验证。

方向问题重新打开后，只读代理依据本地Pixi逆纹理矩阵证实正tilePosition向右，不直接翻负号；真实纹理间距及相位周期同步从8改32，速度0.04，提高右行可辨性。不能据源码断言旧反向观感根因或新实际观感已通过。运行会话时间首次从0开始、跨重绘／续批保留、暂停冻结并隐藏材料。参数、持久导出和未执行静态compositor均已同步，源文件放权；[任务卡](tasks/2026-11-15-workshop-full-height-stream.md)。用户「保持不运行」持续有效，未执行测试／预览／拼图／检查／编译／推送。

## 2026-11-15：进料线从中间向外扩展

用户再次指出两条进料线应使用中间的一对，后续明确进料无间隙、加粗带面和放大图标、出料更粗及延伸到边缘。按[任务卡](tasks/2026-11-15-workshop-centered-inputs.md)已完成：进料偏好宽48，按机身高度／材料数适配，中心距等于实际宽度、无缝整体居中；出料宽56、产品图标56。带面延伸到0／320，图标中心另留半图标空间，机身两边外露长度相等。PM已读实际布局、渲染、active／candidate及持久导出参数；用户「保持不运行」仍有效，未生成拼图或执行验证，实际画布表现未验收。

用户紧接要求暂停时进料口不要显示材料：workshopMotionFrame已将输入图标visible统一以running为前提，初次待料与运行后停工均隐藏，仅影响展示。PM已读frame输出→renderer逐Sprite消费visible的实际路径；不改库存、配方或冻结带面逻辑。两项源码均交付并放权，未运行验收，不以源码阅读替代画布行为确认。

后续宽带调整同样保留暂停隐藏；按图标尺寸加深机身内cover，带面深入cover消除抖动露缝。每条tread纵向填满实际带宽，不重复成多排。未执行的静态compositor仅编辑源码同步逐区域高度及相位，没有运行或生成新图。

## 2026-11-15：饲料重新设计、工坊动画、清空产线与任务奖励

本轮 [任务卡](tasks/2026-11-15-feed-workshop-clear-task-rewards.md)。当前饲料虽曾内部静态通过，用户明确反馈仍不明显，此项重新打开。

| 用户项 | 执行要求 | 状态与限制 |
| --- | --- | --- |
| 1 删除存档类型／开发存档文案 | 已去掉导出／导入摘要类型行，导入提示只写相同版本；保留实际版本与底层兼容校验 | 源码与设置说明已交付，PM已读实际三处修改；未运行 |
| 2 综合饲料重新设计 | V8新画深蓝灰低沿托盘、米白谷粒／褐颗粒／绿色草料，独立feed-v8纹理；原图、producer、共享helper、登记与回退已交付 | PM已打开实际130px成年四帧全十种图；QA全20阶段静态条件通过，最终报告待收；真实画布和用户认可未取得 |
| 3 加工／精制动画 | 最终v5两类真重画长条机身已imagegen去除凸口；active metadata采用无口／无边版，机身居中，左各材料水平直连、右成品带等长。背景→surface及canonical图标→机器分层，表层TilingSprite滚、机器独立抖、待料冻结 | 源码与素材交齐，PM已实开原稿并读取真实消费链；删除汇流／固定口／护栏所有运行分支，仅请求bg/machine/tread。[重做卡](tasks/2026-11-15-workshop-topdown-art.md)。原稿／PNG-WebP造型范围条件通过；最终同源130/320双相位拼图先被自动审批拒绝，用户随后明确「保持不运行」，未生成、用途及运行均未验收 |
| 4 牧场／工坊右上角清空图标 | clearFacility/clearStation接原保存；按最新反馈改约17px无底框纯图形叉、30px透明命中，去掉44px空白顶栏，仅标题／等级局部避让，原动画大小保留 | 修订已交付，PM读card→headingClearance／feature透传→hitAt→动作路径；canvas已明确归还workshop_motion接新纹理。保留设施／等级、清种植会话、工坊退款及普通优先级；未运行 |
| 5 任务金币奖励 | 24任务canonical BigInt金额表、settleTaskRewards；commit/导入替换原子入账，taskRewards跨周回，旧缺省补发且显式损坏拒绝 | 已交付，PM已读保存／离线／导入／清档／初始及售货显示路径；任务卡金额／已到账及首交接2000预览同步；未运行。详见[奖励表](tasks/rewards-2026-11-15.md) |
| 6 奶山羊左侧杂像素 | L04第1/2/3帧左侧上一格耳尖残像已隔离，四帧自身耳尖右裁已恢复；固定原最近邻采样、scale、脚嘴锚及站位，同步PNG/WebP/登记／回退，V7旧输入真实归档 | 修复已交付，PM实际打开原稿、前后四帧、发布WebP及130px场景／回退；[报告](art-reviews/2026-11-15-goat-pixel-cleanup.md)。静态通过本缺陷，真实运行／缓存替换未验证 |

未获得测试、预览、资源检查、语法／运行时检查或编译授权，本轮不运行；未授权推送或部署。

## 2026-11-15：长期经营与特色周目数值评估

用户要求以专业游戏数值策划视角评估当前数值是否合理，目标为非常长期游玩和有特色的周目，交付 Markdown 报告。任务卡为 [数值评估](tasks/2026-11-15-balance-audit.md)。

**越界内容已撤回：** 用户指出报告擅自增加玩法。NUM-06的合同、印记、可选经营专精、批量、蓝图、分批研发、园内领取和品质继承等决定撤回，旧v1不再作为实现依据。NUM-07已在原报告内修正为现有玩法的数值评估LT-2026-11-v2，PM已阅读全文；没有据此修改游戏代码、运行数据或正式式样。

| 要求 | 交付与证据 | 状态与限制 |
| --- | --- | --- |
| 评估真实现行数值 | 全量静态展开525物品、437配方、523研发，读取24科技与24任务真实提交链；PM阅读关键原始数据及全文 | 已覆盖现行经济入口；旧日期锁、旧任务无奖及孤立样例结论均已纠正 |
| 明确哪里不合理、为什么、改成什么 | 保留全目录价格、24科技价格、设施费用、整数金币品质、24任务金额与离线时长的具体公式；撤回依赖新增玩法的预算 | NUM-07文档修订完成；任务完成条件、研发材料与前置、批产量及周目操作规则保持现行语义；未实施或运行验收 |
| 对齐长期经营和周目特色 | 只在既有生产、研发、科技和出售牧场循环内调整数值；删除新增系统及其接入和迁移要求 | NUM-07文档修订完成；明确数值不能凭空增加周目内容，不以新增玩法或未实测时长承诺长期寿命 |
| 生成 MD 报告 | [长期经营与特色周目数值评估（历史版本）](https://github.com/eeg1412/idle-farm/blob/e3e8be8738658794f5b29875d705ba1f76369640/docs/reviews/2026-11-15-long-term-balance-report.md) | 报告已实际落盘并由 PM 阅读复审；按用户追加要求已删除三份分析底稿并清理引用，仅保留最终报告；未运行测试、预览或编译，未推送 |

## 2026-11-15：子代理上下文保持整洁

用户明确要求毫不相干的任务不得重复分给同一子代理。[任务卡](tasks/2026-11-15-subagent-context.md)使用新建、无历史继承的delegation_rules，仅修改持久规约和任务卡；游戏中的计时等已在执行的直接依赖任务继续按原文件所有者收尾。此后无关任务必须新建干净上下文，不能以文件相同、工具相同或代理空闲为复用理由；槽位不足应排队／结束旧任务并明确交接。

已写入AGENTS、任务分派技能／卡和development无人值守段；PM已读取实际条款，包含fork_turns:none、任务相关性与复用理由、agent↔objective↔artifact、槽位排队与先结束旧所有权再转交。后续独立的选择／饲料素材、Cloudflare、隐私导入提示与滚轮修复均使用新干净上下文。普通文档变更未运行验证。

## 2026-11-15：图鉴数量单行、牲畜进食与保留植株采收

本轮依据用户 PT19 截图及新增说明重新登记，[任务卡](tasks/2026-11-15-feeding-and-repeat-harvest.md)。此前普通 idle 与每轮重新播种是旧实现，不作为本轮通过依据。

| 用户项 | 实际接入／计划 | 状态与限制 |
| --- | --- | --- |
| 1 图鉴配方材料右侧「共xx件」不换行 | 目标heading启用asideNoWrap，Pixi真实字宽预留右栏、wrap:false；常规窄屏同排，极窄整栏右齐下移而不拆数量 | PM已读实际heading与PT19调用；未运行画布验收 |
| 2 所有牲畜 idle 改吃饲料 | 内置image_gen新6源V5、20期80真实进食帧与全部透明选择/回退已正式导出，黄牛白雾r2重画、黑猪/羊邻格片段用明确源格隔离，L01按真实前趾重新登记。feeding逐期真实口部来源，runtime每只grain/hay/greens独立程序饲料及轻影；3/2/1透视和原产品/时序不变 | [精确版本静态审阅](art-reviews/2026-11-15-livestock-feeding.md)已闭环全源/PNG/发布WebP/32选择/130四帧，mouthBounds仅真实低嘴局部、不含脚区；PM另直接看新源、发布黑猪、注册分镜及10种四帧小尺寸。真实循环/淡变/影子及用户认可未验收，资源门未运行 |
| 3 作物区分整株与保留植株采收 | 已逐68ID审原阶段并写crop-harvest，22整株／46留株；16成年原图复用、30内置imagegen补成年bare并完成静态复审。C05扩冠/C36藤叶重排/C56残花球/C61高枝截短退回后各v2定向编辑复审关单，旧稿保留。plot逐株bare常驻底层+整株mature显隐、loader和planting第6参已写；正式producer已激活全部harvestMode/repeatBare。world/save同种/升级/续批保留，新换种记录{id,start,duration}；旧档双null历史未知直接成年循环 | [静态审阅](art-reviews/2026-11-15-repeat-harvest-crops.md)30补画approvedArtwork+16复用通过，314独立单株正式转换完成；[原稿/提示词索引](../assets/plot/repeat-harvest/sources.md)。PM已读正式metadata、真实采样/逐株/world/save/loader，并实际看v2 C05、C08/C12/C61根点与小尺寸；无幼苗放大。中文notes已修复读回。复用枝叶有差别，不能称纯果花差分图层；真实循环/外圈/读档离线未验收 |
| 4 移除收获音效，其他页面也不播放 | main.saveForeground删除productionSummary和自动音效调用，farm-audio删除harvest/finish音型；原visible仅!document.hidden造成跨游戏页播放 | PM已读实际保存入口与音型表；主动操作音、音乐和原生产保存保持；未运行听觉验收 |
| 5 删除文字大小设置，固定100% | view.scale固定1、删除控件；main设置动作不再接受textScale；world-save.amounts编码/解码归一字段1 | PM已读三个实际入口，旧同版200%档仍可读且不再生效；未运行读档／布局验收 |
| 6 所有方向箭头用图标，返回只显示图标 | 公共Graphics绘制chevron/arrow，返回/分页iconOnly；详情/索引/说明尾标及数值变化结构化{from,to}，研究图例也用图形 | PM已读实际绘制和返回header、相关调用；内部语义label保留，图标按钮命中至少48。未运行触控／键盘／画布验收 |
| 7 导出后导入文件无反应 | 用户明确窗口能弹出、选后无反应。readImportFile(File.text／非DOM FileReader)统一读取，空/权限/不支持/读取失败分明提示；严格版本/环境、BOM兼容。UI首行显示状态，isActive阻真正迟到，成功回牧场提示。另修visibilitychange→resumeOffline→showOffline可盖过导入/确认的条件路径：flow:'save-import'查询含当前/待显/父链，汇总在导入结束后由既有5秒保存重试呈现，实际结算不变 | PM已读整链，取消null静默及离线汇总覆盖是确定存在的条件问题；header/decimal编解码/WeakMap原对象传递未发现自导出必失败。不能把选择器打开时机当本次根因；用户设备具体触发未复现，未运行文件/浏览器实测 |
| 8 出售牧场不保留工位 | world.sellFarm成功后直接stations={I:[emptyStation(0)],P:[emptyStation(1)]}；共享farmDetails预览/确认和说明均删工位保留，显示旧总数重置各1及原安排清空。stationCount继续作受影响快照防旧确认 | PM已读实际sellFarm和预览；I/P购位按当前count-1重新报价，后续order从2。明确用户新增规则，其他保留项和既有档读取不扩改；真实周回未运行验收 |
| 追加 倒计时/进度条卡秒，1后从4开始 | main.paint只读投影当前world到当下，nextDisplayAt取常规1000ms与最近真实batch.end较早时点，普通保存不挡显示；timing={anchor,epoch}。canvas数字/bar/动画同连续clock，稳定设施/工位ref取新display batch，字变才改Text、旧条到end不注销；按压延后整页重画仍即时刷新旧节点绑定 | PM已读真实paint/ticker、countdown/currentBatch/batchProgress/render调用及生产页ref；保留ceil和真实周期/提交顺序，前后台先受限结算不越离线上限，换档/周回重置epoch缓存。未运行计时实验，5秒实际观感尚未验收 |
| 追加9 选择牲畜例图不能低头，且与当前动画统一 | V4复用被用户否定后撤销，10项均用当前V5各ID成年/成熟0/3帧实际输入内置imagegen新绘普通站立图。V7登记参考帧/原稿hash/裁切，正式export-choices被主producer/choices-only消费，不回退V4；选择cache v4，80进食帧不变 | [最终静态报告](art-reviews/2026-11-15-livestock-choice-feed.md)已实际看10新源、正式96PNG/WebP、32发布图及深底，身份/抬头/完整轮廓静态通过。PM另实际看全部当前帧→V7对照和32成品，读真实登记/producer；[绘图提示词](../assets/livestock/choice-prompts-v7.md)。旧V4通过仅历史，真实选择网格和用户认可未验收 |
| 追加10 共用复合饲料图片层 | 内置imagegen新透明复合颗粒料源、128×64 feed.png/WebP，feedTexture登记bounds/anchor；loader共享textures.feed，每只Sprite+轻影。CF-R01先后退回过小和头下遮挡，v6-r3共享helper以基础场景宽32再乘depth，向嘴前.2宽/.55高偏移，嘴/脚源不动；10fallback与20期4帧同公式 | QA已实际看完整130px及10fallback PNG/WebP，v6-r3静态通过并关CF-R01，前两版留档；PM已直接看feed WebP及最终10种四帧130图，并读共享helper/导出路径。[原稿提示词](../assets/livestock/choice-feed-prompts-v6.md)。真实Pixi画布/动态接触仍未验收 |
| 追加11 publish:cloudflare | package.json新增`npx wrangler pages deploy ./dist --project-name idle-farm`；README/docs/cloudflare.md接入认证/构建前置/分支参数，gitignore忽略.wrangler，无依赖或lock改动 | PM已读参考pangya-web实际同名命令、其“不重建”说明与当前入口，发布现有dist不自动构建。未登录/创建远端/上传/部署/执行命令；远端项目名和生产分支尚未探测 |
| 追加 隐私窗口选文件被误报取消 | 用户补充Chrome隐私窗口受限。AbortError/无handle仍保留null契约，UI不再断定取消，提示“可能取消或受隐私/权限限制”，明确拖入JSON/粘贴文本 | PM已读实际新提示与平台错误路径；不新增DOM输入、超时猜取消或隐私指纹检测。成功校验/确认链不改，不能泛称所有Chrome隐私模式必失败；设备行为未运行复现 |
| 追加 passive wheel preventDefault报错 | root的Pixi wheel回调只滚动/标记nativeEvent，画布唯一passive:false原生监听仅取消同一个已处理事件，root销毁解绑；研究树原桥接保留 | 新干净owner读本地Pixi capture/passive及FederatedEvent源码定位，PM已读实际改动。滚轮坐标/scale/deltaMode/命中保持；未运行浏览器验收 |
| 追加 永久科技50级与最终每级+2 | 共享techLevelLimit50贯通advancement/保存校验/开发发放，旧档原等级数保留；三类增产2n×level，50级额外100件。折扣每级1%满50%；速度/评估/离线满效果不变，分别用整数bp和ms；费用每10级一档，高阶前置满50。研究当前效果统一降低X%/提速X%，出售倍率显示1.02等真实小数 | PM已读真实核心/offer/BigInt奖励/check/保存/dev入口与两页UI；扩展式样、主式样/验收例/平衡说明/AGENTS已同步。[任务卡](tasks/2026-11-15-tech-50.md)。用户先+1后明确改+2，以最后要求为准。未执行经济/存档/开发入口测试或构建，实际经营未验收 |
| 追加 导入失败红色提示 | management导入/确认用显式state.failed与现有text({color:0xa03221})；读文件/隐私限制/校验/损坏/实际替换失败红色，重读/核对/成功恢复正常；共用replaceSave只对importSave标红 | PM已直接读取状态转换与真实颜色API，不是传无效tone；清档提示/版本/交易/首行可见性保持。未运行画布颜色/交互验收 |

本轮未获用户测试、预览、运行／语法检查、试编译或推送授权。静态审图、实际源读取、素材生成与转换和真实运行体验分别记录。

## 2026-11-15：大型作物缺排、空田开局、鱼池与返回层级

本轮要求和所有权见[任务卡](tasks/2026-11-15-fish-rows-parent-navigation.md)。旧图集和弹窗记录不关闭本轮用户反馈；只记录真实接入，运行表现尚未验收。

当日追加：用户截图明确否定 9排×2列方案，要求贴合实际田垄并铺满；随后明确要求每棵树／苗独立图片、运行逐棵摆放。旧的两列 PNG 静态结论撤销为历史交付，不能作为本项完成证据。鱼池也追加海／河背景和四层水面，不再以旧单一鱼塘结案。

| 用户项 | 实际交付／接入 | 状态与限制 |
| --- | --- | --- |
| 1 树木贴田垄、铺满、逐棵独立精灵 | C-INDIVIDUAL实际交齐67种×4期268张单株WebP及对应trim PNG，crop-visuals覆盖68ID。`mountIndividualPlants`逐root创建独立Container／Sprite，根位固定，阶段改各株texture/pivot/scale；前后容器分在喷头／水花两侧。中大型完整透视列族与真实9垄求交，取消固定两列和medium前排筛空。loader仅C01加载旧fieldAtlas，C02+四张单株v4全部齐才挂载。Python旧入口已标准库转发唯一Node转换逻辑 | PM已直接读取实际加载与逐株创建代码，打开真实ground、C08／C05／C07背景摆位、C08根位／130图及两张发布单株。见[限定静态记录](art-reviews/2026-11-15-individual-crop-layout.md)。旧窄带方案不作通过证据，合成图只作交接不被runtime加载；真实画布与其余品种小尺寸未验收 |
| 2 新游戏不默认播种小麦 | `newWorld` 显式向 startingFacilities 传 null，免费田地 recipe/batch 均为空；清档重开复用 newWorld；sellFarm 显式传 C01 | 源码交付；新档与清档需要先播种，初始金币解锁保留，既有档和周回未扩大修改；未运行验证 |
| 3 鱼池专用技能、三期 idle 与体型数量 | 新 `farm-fish` 技能、按ID交付reference及AGENTS入口已交付。内置image_gen实际生成10张v1三期原稿，导出120张独立帧、10套1280×960 PNG／WebP、10张透明活鱼选择图、10个静态回退和共享鱼塘；layout/atlas登记人工鳃后躯干源锚点、阶段共享画布／尺度并注册到160,210。`fish-animation/layout` 实现3／2／1只、三期4帧、淡出后鱼苗淡入；卡片fishAnimation→公共loader→可见挂载已接，独立fishBatches保留短批相位。生产转换入口art:fish、资源门及常规设施导出的持久PNG优先／双哈希同步已交付 | [全量静态审阅](art-reviews/2026-11-15-fish-animation.md)已实际看全部源稿、分镜、发布图集、选择图、回退与32／130px总览，静态范围通过，无退回项；PM另看真实源码链、F01原稿／PNG、F09发布图集、选择与回退总览等。9秒保底是本轮选择，非用户固定确认。真实循环／淡变／选择器／可见生命周期仍未验收，资源门未运行；不将静态结论写成运行或用户全批认可 |
| 3追加 海／河不同背景、鱼池四层与动态水波 | `layout.species[].habitat`唯一分类源生成每F的river/sea，新增两张内置image_gen全幅背景及320PNG／WebP；`fish-habitats.json`登记真实水域polygon/color/alpha。加载器按habitat选背景，运行背景→鱼→水色半透明层→程序水波，后三层裁在水域；5组短弧30fps扩散／漂移／alpha变化，独立moveTo起笔且不跟随鱼收获淡出。`--habitats-only`实际重导两背景、10回退和metadata，120帧／选择未重画 | [追加静态复查](art-reviews/2026-11-15-fish-animation.md)已看两原稿、PNG／WebP、全部最新回退与总览，静态范围通过，无侵岸或裁断鱼体的实证缺陷；PM也读四层代码并看320／130总览。分类依据见[养殖展示说明](expansion/02-livestock-fish.md#鱼池背景分类)，广盐／洄游类不写成绝对生态。真实动态水波和运行仍未验收 |
| 4 弹窗无重复关闭 | 生产／研究／仓库纯底部关闭与返回入口已删除；操作说明末步改完成；完整整数详情去掉尾部返回，公共弹窗内容层兜底过滤纯关闭入口，标题栏 X 为通用关闭入口 | PM 已读实际公共控件与页面调用；确认／取消等业务动作保留，未运行交互验收 |
| 5 返回到进入时标记的上级 | `captureContext/restoreContext` 显式保存来源 local、modal、parent、epoch；App back先弹窗父级／本页物品父层再pageParent，不调用浏览器back；图鉴快照恢复筛选、用途与scroll。外部定向研发首个详情带parentPage，正常节点详情留本页。浏览器entry另存context，主页面有来源时显示返回；main周回提交成功递增worldEpoch并resetSession | PM 已读父上下文、关闭、图鉴列表／trail、loader与重置真实源码；无来源直链图鉴／出售→经营，设置／任务→牧场。多入口和真实返回交互未运行验收 |
| 权限 | 本轮只进行普通源码／文档读写、原画生成转换和静态素材审阅 | 不运行测试、检查、预览、语法／运行验证、编译，不提交／推送／发布 |

鱼类持久原稿和实际提示词在 `assets/fish/raw/`、`assets/fish/prompts.md`，没有用静态缩放或滤镜伪造阶段／idle。仓库 canonical F 图保持原文件，选鱼网格使用同ID透明活鱼。固定塘来自原 `scene-empty-pond.png`，鱼与背景分层；运行和静态回退共用 `fish-layout.js` 只数、位置与深度。WebP 继续由原有离线构建规则排除启动预缓存，未运行该构建。

河海追加后，旧单一pond文件仅保留历史，活跃背景原稿为 `raw/river-pond-v2.png`／`sea-pond-v1.png`，新提示词在 `assets/fish/habitat-prompts.md`。鱼、作物技能和AGENTS均已按真实metadata／运行路径同步。资源门改查C02+独立单株及河海四层登记，未运行任何门禁或编译。

## 2026-11-15：设置齿轮出现延伸到左侧的异常线条

用户提供真实页面截图：齿轮按钮内的浅色线条延伸到画布最左侧。本轮重新打开前节反馈 3，旧的“源码接入”不能关闭该运行问题。任务卡为[设置齿轮圆弧连线修正](tasks/2026-11-15-settings-gear-line.md)。

| 要求 | 源证据与接入点 | 状态与限制 |
| --- | --- | --- |
| 设置图标不能向左侧绘制额外连线 | `canvas-ui.js` 的 `drawPixelIcon` 齿轮分支原先在圆环描边后直接 `arc().stroke()`；现显式计算 `highlightRadius/highlightStart`，先 `moveTo` 到圆弧起点再 `arc().stroke()`。PM 已读本地 PixiJS 路径延续实现及最终修复源码 | 源码已接入；截图为修复前真实证据，修复后的实际画布尚未复验，不以源码阅读宣布运行验收通过 |
| 保持按钮和图标既有布局 | 仅修高光圆弧路径起点，不改齿轮轮廓、颜色、按钮可见 36px 或 48px 命中区域；沿用 `drawImage(settings-gear)` 到 `topBar` 的实际调用链 | 当前任务不运行测试、预览或编译，不提交或推送 |

## 2026-11-15：体型、页面和存档管理反馈 0–18

本轮重新打开对应视觉与交互反馈；任务卡为[动画体型与界面反馈](tasks/2026-11-15-layout-scale-feedback.md)。下表记录真实源码接入，不把旧构建、代理报告或素材数量作为本轮画布验收。全部运行行为仍待用户授权验收。

| 编号／要求 | 实际接入 | 状态与限制 |
| --- | --- | --- |
| 0 畜牧大小、数量和透视 | `livestock-layout.js` 显式登记全部 10 种；小型鸡／麻鸭／兔三只，中型鹅／番鸭两只，大型牛／羊／猪一只；`mountLivestockAnimation` 按每个站位创建动物、产物与各自阴影，后到前绘制、随深度缩放 | 源码已接入；展示数量不改变经营收成；真实体型和遮挡未验收 |
| 1 作物大小、间隔与前景遮挡 | `crop-layout.json` 全 68 ID 分类；共用 Node／Python 合成参数，中型上限 112×74、大型 180×116并扩大株距；实际生成前后两层 PNG／WebP；loader v2 与 `plot-animation.js` 消费整株前层，绘于喷头和水花之后 | 小麦原图密度大小保留，运行仅绘完整前景；[静态审阅](art-reviews/2026-11-15-crop-size-layers.md) 只覆盖已打开样本，整批与真实画布未验收；静态回退未调整 |
| 2 距收获与时间不换行 | 通用 `row` 为「距收获」使用无换行双文本，测量保留分钟位宽并固定行高 | 真实秒数跳变、窄屏和放大文字未验收 |
| 3 设置按钮等高、重画图标 | `topBar` 齿轮与金币可见块同为 36px；齿轮改为八齿、分环与中心孔的 Graphics 图形，保留扩大命中 | 源码接入；实际辨识度与命中未验收 |
| 4 去掉减弱动态 | 设置控件、动作允许键、公共渲染与两个动画分支均删除；新档不带字段，旧档标准化剔除，取消强制校验 | 旧档读取和保存兼容尚未运行验证 |
| 5 装饰图紧贴导航 | `scrollArea` 内容起点由 8 改为 0，所有页面首个 hero 从顶栏下沿开始 | 各页实际拼接未验收 |
| 6 弹窗标题与底部固定 | 所有 variant 使用统一固定标题栏；通用层捕获末尾顶层操作按钮移入固定 footer，滚动 mask、键盘定位、选择网格与滚动条只使用剩余内容区 | 所有弹窗都通过同一执行路径；小屏及 200% 字号真实可达性未验收 |
| 7 关闭使用厚重图形 X | `drawPixelIcon` 新增实心交叉路径；通用 `buttonAt` 将关闭控件绘为图形，弹窗标题同用该图标 | 没有以文本 X 代替；实际图形未运行验收 |
| 8 配方选择精简 | 删「新配方立即生效」说明和底部关闭；`replacementChoices` 使用居右 `iconButton` 切换网格／列表图形 | 设置偏好和即时安排事务保留；触控与键盘未验收 |
| 9 牧场一级页签吸附 | `renderProduction` 田地／畜牧／鱼池页签开启通用 sticky | 真实滚动吸附未验收 |
| 10 所有 tab 无分割线 | 通用分段／框选页签不再绘各项之间的竖线；底栏分隔已移除 | 未运行各页视觉验收 |
| 11 仓库取消多选 | 删除 `local.multi/selected`、勾选、退出多选、出售所选 UI 和多选专用销售分支；保留单品百分比出售与报价复核 | 实际出货交互未验收；游戏原有纯动作 `sellBatch` 保持旧接口，不再从仓库调用 |
| 12 研究标签四字内 | 显示及页内导航统一「品种配方」；`navigation.js` 保留 URL 的 `recipes` 稳定值 | 前进后退与旧链接未运行验收 |
| 13 出售牧场确认统一样式 | `farmDetails` 在页面和确认弹窗复用同一组产值、倍率、奖励卡片与保留／清空／新轮分区；通用标题及 footer 一致 | 实际弹窗样式和出售事务未验收 |
| 14 图鉴一级 tab 吸附 | `showFilters` 首层品类 tabs 开启 sticky，来源与复杂度仍在内容中 | 实际滚动未验收 |
| 15 设置标题居中 | 二级页头按左右对称标题空间计算，保留返回与齿轮区域 | 真实字号和开发标题点击未验收 |
| 16 三类设施升级立即生效 | `upgradeFacility` 成功扣费与更新 level 后，立即按活动 `batch.id` 和新等级改 `batch.amount`；start/end 不变，不提前 deposit；升级说明与经营规格同步 | BigInt 和原事务路径保留；当前批产出、余额不足失败和离线续批未运行验证；不扩展到速度科技 |
| 17 屠宰产物居中与影子 | 肉品按各只动物站位中心，单只大型 x=160；可见主体底中心对齐成熟脚印变换；影子收在可见产品底部，跨收获不切回幼年脚点 | 源码接入；真实画布接地、淡出与跨收获位置未验收 |
| 18 存档导出、导入、清除；仅同版本 | 设置新增三入口。`save-transfer.js` 严格匹配游戏 1.14、schema 2、交换格式 1及开发／正式环境；导出先保存，下载或复制；导入先摘要确认，再由 `replaceWorldSave` 原子替换，清除同时删除旧备份；`worldEpoch/resetSession` 作废旧命令与旧弹窗 | 源码已接入；文件／剪贴板权限和导入回读未验收。原生 picker 不支持时用画布粘贴／拖入或剪贴板；导入不补导出后的离线收获，候选原进度保留。body 不增加表单或隐藏输入 |
| 本轮权限与交付 | 六名互斥所有者已交齐源码、图集和接口，PM 已阅读主要消费链并同步规格；未进行独立测试、冒烟、预览、语法／运行检查或试编译 | PM 请求最终 `npm run build` 被自动审批拒绝，命令未启动。拒绝理由为缺少用户对本次编译的明确授权；待授权后再由 PM 执行，不绕过。本轮未提交、推送或发布 |

## 2026-11-15：项目更名与 GitHub 同步

| 要求 | 实际接入 | 状态与限制 |
| --- | --- | --- |
| 中文名称为「放置农场」，英文名称为「idle farm」 | 游戏 HTML 标题、画布标题、Wiki 模板与页面、README 和设计文档已更新；npm 包标识为 `idle-farm` | 源码已接入；未运行浏览器或交互验收 |
| 更名后保留已有经营记录 | 两个存档入口保留原有 IndexedDB 标识 `tianjian-workshop`；新离线缓存使用 `idle-farm-` 前缀，激活时兼容清理旧前缀 | 源码已接入；未运行存档与离线回归测试 |
| 项目推送到指定 GitHub 仓库 | `origin` 指向 `https://github.com/eeg1412/idle-farm.git`，分支为 `main`，已设置跟踪 `origin/main` | 已推送；首个源码提交 `6648572` 已由 GitHub 接收 |
| 最终编译 | 主管执行 `npm run build`，完成资源检查、Wiki 生成、Vite 构建和离线脚本生成 | 已通过；资源检查覆盖 88 个设施场景与 68 张四阶段作物图集；未运行独立测试或预览 |

## 2026-11-15：接管规约与开发测试模式

| 要求 | 实际接入 | 状态与限制 |
| --- | --- | --- |
| 仅在用户明确指示时推送 GitHub | `AGENTS.md`、开发规范和 Codex 命令规则明确约束当前推送授权，历史许可不延续，适用于工具、脚本和命令变体 | 已写入；本次仅本地修改，不提交或推送 |
| 开发设置页连续点击「设置」11 下 | 沿用 `/#/settings` 与 PixiJS 单画布标题命中；前 10 次不发放，第 11 次走现有动作与保存事务；其他点击、控件操作或离页会重置计数 | 源码已接入；鼠标、触摸与中断用例待授权后执行 |
| 解锁所有科技并给 1T 金币 | 解锁全部品种与配方、24 项永久科技升至 5 级，追加 `1_000_000_000_000n`；不改变无限品质、不伪造生产、出货或收入统计 | 纯游戏动作已接入；新增测试源码尚未运行 |
| Build 中绝对无效 | Vite 命令类型、模式与预览标识在编译时决定开关，所有 build 均关闭；奖励模块只在开发分支动态加载；构建拦截器拒绝残留开发入口或模块 | `npm run build` 最终编译通过，内置拦截器确认正式产物无开发入口、奖励模块或开发存档标识；未运行独立测试或预览，未单独执行其他模式构建 |
| 开发奖励不污染正式存档 | 开发数据库为 `idle-farm-development`，正式版仍用旧档兼容的 `tianjian-workshop` | 源码已接入；存档隔离用例待授权后执行 |

## 2026-11-15：畜牧动画首批样例

| 要求 | 实际接入 | 状态与限制 |
| --- | --- | --- |
| 先做蛋鸡与黑猪，供用户确认方向 | 首批畜牧主界面接入 `L01`、`L06`，设施详情保持静态 | 用户此前确认展示方案并要求扩展其余牲畜；后续「太拟真」反馈重新打开全部牲畜画风，不能把展示方案确认解释为新画风已获认可 |
| 使用绘图技能生成固定棚舍和 idle 素材 | 内置 image_gen 生成固定棚舍、蛋鸡成体 4 帧、黑猪三期各 4 帧及对应产品；原图、提示词、裁切记录、固定脚位和 WebP 均已保存 | 素材已交付；原画分镜仅展示素材，不代表浏览器验收 |
| 蛋鸡不消失，只淡入淡出鸡蛋 | 最后 3 秒鸡蛋淡入，鸡持续 idle，展示收获边界鸡蛋淡出 | 源码已接入；动画与实际收成分离，不制造经营事件 |
| 黑猪三期均分，每期独立 idle，最后淡出表示屠宰 | 幼年／成长／成熟按展示周期三等分；用户已确认最后 3 秒开始牲畜淡出、猪肉淡入，展示收获时猪肉淡出 | 源码已接入；无血腥表现；实际经营数据保持原周期生产 |
| 动画保底时间 | 用户已确认畜牧保底 9 秒；短真实批次保持展示相位连续，实际收获照常 | 源码已接入；与田地保底 5 秒分别维护 |
| 单画布与可见性生命周期 | 复用原图块命中；按需加载、弹窗／滚出／切页／后台销毁实例、失败回退、减弱动效固定 idle 帧 | 相应测试源码已补充，未运行测试或浏览器预览 |
| 最终交付 | 主管执行 `npm run build`，完成资源检查、Wiki 生成、Vite 构建及离线脚本生成；原画在 `assets/livestock/`，发布素材在 `public/art/livestock/` | 最终编译通过，资源检查覆盖蛋鸡 4 帧、黑猪三期 12 帧、独立 idle、脚位、2 张产品和共用棚舍；未运行独立测试或浏览器预览；本次不提交、不推送 GitHub |

## 2026-11-15：全牲畜动画、透明选择图及新增内容技能

| 要求 | 实际接入 | 状态与限制 |
| --- | --- | --- |
| 其余牲畜全部沿用确认方案 | `layout.json` 显式登记全部 10 种；导出 `livestock-visuals.json` 驱动运行注册；附属产物类成体 4 帧，肉用类三期各 4 帧，共 80 帧 | 已生成素材并接入实际主界面路径；9 秒保底、3 秒收尾、300 毫秒淡入淡出保持原方案；未运行浏览器验收 |
| 牲畜选择画面看不清（重新打开） | 选择器从 `scene-<ID>` 改为 `livestock-<ID>`，全部 10 张独立透明活体图按 contain 显示，主体充满 96×96 图标；仓库依旧使用产出图 | 旧批画风被否定后，V4 全量选择图已重新生成接入，32px 静态辨识度已由 PM 审阅；实际选择网格的详细／仅图标模式仍待授权验收，不能以旧记录或构建通过关闭此反馈 |
| 新原画主体完整、背景透明 | 返工附属产物类的透明原画，肉兔保留完整耳尖；显式登记隔离区域与脚位，导出器拒绝截断主体，保留所有原稿与提示词 | 已交付 `raw/`、`normalized/`、逐帧／图集 PNG、图标 PNG、WebP 和 `atlas.json`；分镜仅为素材查看 |
| 新增牲畜技能不漏图片 | 新增 `farm-livestock` 及按 ID 清单，分别列出动画原画／图集、透明牲畜图、库存产出图、场景产品图、同 ID 静态场景与共用棚舍；记录生成器计数、显式分类和完整接入 | 已写入可发现技能与 AI 规约；资源检查按目录所有 L 项覆盖，不再只检查两个样例 |
| 田地也整理技能 | 新增 `farm-crops` 及按 ID 清单，列出物品图、静态场景、四期单株／合成图集、固定根位与共用场景；保留 C01 实际目录例外 | 已写入技能与 AI 规约；检查覆盖全部作物图标／场景／四期原图／合成图／共享资源；未运行技能测试或验证器 |
| 最终构建与推送限制 | 主管已执行 `npm run build`，完成全目录资源检查、Wiki、Vite 及离线脚本生成 | 已通过：10 种牲畜共 80 张 idle 帧、透明选择图／产出图／产品图／回退与来源登记，以及 68 种作物完整四期资源；未运行独立测试、技能验证器或浏览器预览，本次未提交、未推送 GitHub |

## 2026-11-15：牲畜像素画风重新打开与全部重绘

| 要求 | 实际接入 | 状态与限制 |
| --- | --- | --- |
| 上批牲畜太拟真，不符合像素风，全部重画 | 用户否定上一批动物画风；已查看当时的 `assets/livestock/selection-icons.png`，细碎羽毛／毛发与连续体积明暗不能作为像素精灵风格依据 | 保留失败记录；后续 V4 黑猪样稿方向已获认可，全量素材已生成替换并完成静态素材层审阅，实际动画仍未验证；不写成用户已认可全批或实际运行通过 |
| 使用细节适中的像素精灵新原画 | `farm-livestock` 与素材文档已写明像素色块、阶梯轮廓、离散明暗，同时保留五官、羽毛分组／毛团和身体结构；排除写实毛发、柔光、拟真体积和缺少特征的粗块简化；必须由素材负责人独占调用内置 `image_gen` 生成新原画 | V4 黑猪样稿已获用户认可，后续按该风格完成全部牲畜；不能把旧拟真图降采样、减色或加像素化滤镜称作重画，也不能只靠像素标签通过过粗稿 |
| 首张像素稿又太简略、矫枉过正 | 用户曾否定 `assets/livestock/raw/pixel-v3-accessories.png`；PM 对该稿的内部方向通过结论已撤销，保留该拒稿来源 | 失败记录保留；后续 V4 黑猪样稿获认可已解除只做样稿的阶段门，不把两次拒稿或一次样稿认可记成全量完成 |
| 先生成黑猪，认可风格再继续其余素材 | 黑猪源稿为 `assets/livestock/raw/pixel-v4-black-pig-style.png`，提示词在 `assets/livestock/pixel-prompts.md`；PM 已展示实际文件，用户明确回复「就这个风格」，并授权全部 10 种牲畜重绘 | 样稿风格已确认，后续全量工作已按该授权交付；该次用户认可只针对样稿方向，不扩大为全批成品或运行体验已获认可 |
| 全用途动物统一画风 | 已用 6 张活跃 V4 原稿实际生成并接入 10 种牲畜、20 个阶段的 80 张 idle 帧、10 张透明选择图、10 张独立动画产品图及 10 个同 ID 静态回退；`pig` 活跃来源为 `assets/livestock/raw/pixel-v4-pig-r2.png`，旧稿保留 | 全量导出与运行资源路径已交付，PM 已审阅最终全部 20 个阶段分镜及 32px 选择图；共享棚舍、9 秒保底、3 秒收尾、300 毫秒帧时序／淡变、显式分类与产出规则保持，库存已有十项产出图保留。实际运行仍未验收 |
| 脚下椭圆阴影由程序独立绘制 | 用户新增明确要求：动物原画不得烘焙脚下阴影。每 ID 的阶段 `grounding` 数组已实际生成并被运行时消费；PM 已读运行时源码，确认 `livestock-shadow` Graphics 在棚舍后、动物前，以 `(x,y+3)` 绘制 ellipse，填色 `0x2b2118`／填充 Alpha `0.24`，图层 Alpha 随 `animalAlpha`，仅阶段变更重画 | 源码、实际数据与新素材已交付，静态源图／分镜已审阅；程序阴影与动物合成的实际视觉及淡出效果仍未运行验证。资源门已在 PM 最终构建通过，不把技术门禁通过当作运行表现已满足 |
| 动画连贯，不抖动 | 同阶段四帧采用共享 `sourceCanvas`、`stageScale`、`scenePlacement` 和固定解剖脚点；`atlas.json` 每帧记录 `fixedGround`、源图绝对像素脚点 `sourceAnchor` 与 `anchorMethod`，实际导出已消费共享画布／尺度／锚点，未逐帧 bbox 重居中或按加权脚底像素中心漂移。PM 已读运行时源码，未见按帧修改动物／场景位置、缩放或 pivot | PM 已看全部 20 个阶段的固定地线分镜，静态素材层已审；实际 300ms 循环的连贯性、运行时无抖及程序阴影视觉仍未验证，不能写绝对无抖。测试源码已补但未运行，浏览器验收仍未授权 |
| 保留新旧来源与真实技术参数 | 6 张活跃 V4 原稿及其真实导出登记已交付，`pig` 已切换 imagegen 新修订 `raw/pixel-v4-pig-r2.png`；旧稿、提示词和修订来源保留，来源记录见 `assets/livestock/pixel-prompts.md`、`layout.json` 与 `atlas.json` | 实际来源与共享画布／尺度／锚点已接入；逻辑尺寸、像素块大小和色数试验值不作为用户固定要求，技术登记不代表全批获用户认可 |
| 画风与可辨识性需要实际图像证据 | 黑猪 V4 样稿方向已由用户确认；PM 已审阅最终全部 20 阶段分镜、32px 透明选择图及实际导出／消费路径，完成静态素材层的画风、辨识度和帧间对齐审阅 | 静态素材层已有实际审图证据，不能扩大为真实选择网格两种显示模式或运行动画已通过；关键词、数量、哈希或滤镜仍不构成画风证据，全批用户认可与实际运行验收未发生 |
| 本次验证与最终交付边界 | 本轮完成正常文档／图片读取、图片生成转换和静态素材审阅；全部资源和模块交齐后 PM 已执行本轮最终 `npm run build`，退出码 0，资源门禁、Wiki、Vite 及离线产物均完成 | 最终构建通过：10 种牲畜 80 帧及阶段 grounding／共享尺度／脚点／来源纳入技术检查；未运行独立测试、浏览器预览或技能验证器，实际 300ms 循环及程序阴影仍未验证。不提交、不推送 GitHub |
| 额外 80 帧最低 Alpha 行扫描 | 素材交付后曾提出额外读取全部 80 帧最低 Alpha 行的报告请求；自动审批将其判为新增验证而拒绝 | 未执行，未生成该报告，不计入静态审图、脚线检查或动画验收证据；未影响已授权的原画修订和正常素材交付 |

## 2026-11-15：素材验收技能与 R01 猪原稿返工

| 要求 | 实际接入 | 状态与限制 |
| --- | --- | --- |
| 生成后按精确版本验收，不合格返工 | `farm-art-review` 技能已交付；牲畜和作物技能均已加入验收入口，交接精确版本源图、对应 PNG／WebP 及用途证据。证据不足待复查；实证不合格退回素材所有者用 `imagegen` 重画／修订，再审新版本 | 验收技能及生成技能入口已交付，不等于素材通过；技术门禁不能代替视觉判定，具体结论由 `docs/art-reviews/` 本轮报告记录 |
| R01 猪原稿真实白雾底缺陷 | 素材所有者已用内置 `image_gen` 新修订为 `assets/livestock/raw/pixel-v4-pig-r2.png`，将 `layout.sources.sheets.pig` 切为活跃 r2；旧原稿与修订来源保留。QA 已实际复查新版本透明底，R01 复查通过 | R01 透明底缺陷已关闭；关闭依据是 imagegen 新修订 r2 与 QA 实际复查，不是脚本转换或其他项通过。该结论只覆盖该版本透明底缺陷，不等于全批运行体验通过 |
| 全量导出及实际运行体验 | 6 张活跃原稿已实际导出并接入 10 种牲畜、20 阶段／80 帧、10 选择图、10 产品图和 10 静态回退；PM 已审最终全部阶段分镜及 32px 选择图，已读实际导出与运行时消费代码，QA 已关闭 R01；PM 最终构建通过 | 全量素材生成、接入、静态素材层审阅与最终编译已完成；实际 300ms 循环、程序阴影视觉和真实选择网格体验仍未验收，浏览器预览与运行动画验收未获授权；不能写成用户已认可全批或绝对无抖 |

## 2026-11-15：畜牧产物复用与接地四项反馈重新打开

本节记录最新用户要求，任务卡为 [畜牧产物图标复用与接地修正](tasks/2026-11-15-livestock-product-grounding.md)。前述独立动画产品、阴影 `y+3`／Alpha `0.24` 是旧交付记录；旧编译和静态审阅不关闭以下新问题。72px、动物影 Alpha 0.45 与产品影 Alpha 0.36 是本轮实现选择，不能写成用户已确认的固定数值。

| 要求 | 实际接入 | 状态与限制 |
| --- | --- | --- |
| 动画产物直接复用原仓库物品图 | 10 种产物的 `product.icon/bounds` 已实际生成，全部直接对应同一 canonical 96px 仓库图，动画与仓库使用 `./wiki/icons/<ID>.webp?game=1`；PM 已读运行、导出与资源门源码，确认旧独立 128px 产品及 `productCell` 不再参与活跃产物生成／消费，总览也复用 canonical 图 | 源码与数据已交付并接入，PM 本轮最终构建已通过；旧产品部分及独立成品仅保留溯源。此反馈保持真实画布未验收，不能以技术交付关闭视觉一致性问题 |
| 动物阴影更深，符合真实站立脚印 | 20 个阶段的首帧真实支撑脚区域与固定 `grounding` 已生成接入，本次实际几何范围为 x 129–138、y 266.5–271、radiusX 28.5–77.5、radiusY 5–13；这些是当前产物数据，非用户固定参数。动物注册点及 `fixedGround: [138,270]` 未改。PM 已读运行实现：动物影填充 Alpha `0.45`，无旧 `y+3` 偏移，同阶段 idle 固定并乘 `animalAlpha` | 源码、脚印登记和运行数据已交付并接入，PM 本轮最终构建已通过；未移动动物帧迁就影子，未逐帧测量或重居中。真实深浅与贴脚效果仍未在画布验收 |
| 肉品位于成熟牲畜脚点，跨收获不跳位 | PM 已读运行实现：按实际 `bounds` 将可见主体最长边缩放到本轮采用的约 72px、可见底中心接地；肉品固定消费已交付的成熟阶段 `grounding`，挂载时固定产品几何，跨收获不切回幼年脚点，附属产物仍在动物附近 | 源码与实际落脚点数据已交付接入，PM 本轮最终构建已通过；真实跨边界画布表现未验收，不能以源代码、静态元数据或旧分镜声明已经不跳位 |
| 所有产物拥有独立程序椭圆阴影 | PM 已读运行实现：全部畜牧产物有独立程序地面影，半径消费已交付物品内容宽度，几何恒定，填充 Alpha 使用本轮 `0.36` 并乘 `productAlpha`；不烘焙进原物品图，和动物影分别管理 | 源码与内容 bounds 数据已交付接入，PM 本轮最终构建已通过；产品阴影显隐和跨收获边界的真实画布效果尚未验收 |
| L02 仓库牛奶改为奶桶的例外授权 | 用户追加明确要求仓库牛奶改成奶桶。素材负责人已实写既存 `assets/livestock/products/L02.png` 转换的透明 96px 持久源 `assets/source/items/overrides/L02.png` 和 canonical `public/wiki/icons/L02.webp`；`assets/source/items/overrides.json` 为 `{"L02":"overrides/L02.png"}`，公共 `scripts/export-item-icons.py` 在历史图集裁切后调用 `apply_icon_overrides`，避免下次导出恢复旧壶。PM 已读覆盖导出及运行消费实际源码 | 持久源、映射、公共导出链与畜牧数据已交付接入，PM 本轮最终构建已通过；实际仓库／动画画布仍未验收。旧 `assets/source/items/L01-IL05.png` 保留历史，其余库存 ID 与源图集不改，不因本例外重画其他产物 |
| 用物品内容 bounds 统一产物定位接口 | 10 种 `product: {icon: ID, bounds: {x,y,width,height}}` 与 20 阶段真实脚印 `grounding` 已实际生成并接入；`productVisual`／`atlas.productAsset` 保留 canonical 路径、哈希、96px 规格和内容区域，运行时消费最小 `product` 接口。PM 已读导出、资源门与运行消费实际源码 | 核心接口、规范、生成字段及运行消费均已交付接入，PM 本轮最终构建已通过；不把字段／数值齐全当作新视觉效果通过 |
| 脚区和材质采用显式阶段登记 | 素材负责人已完成窄修生产导出：每个 stage 顶层显式 `supportBandHeight` 正整数与 `supportMaterial`（`golden-feet`／`opaque-feet`），`footprint` 复制材质枚举并以 `supportSelection` 保存具体说明；导出只消费登记，不按固定 ID 名单或默认 band 推断。`productCell` 完全可选，仅存在时生成未消费的 `historicalProductCell`，不是新增动物必交项 | 通用交付规范和实际登记／导出已同步，窄修后生产几何保持前批数值；PM 本轮最终构建已通过。字段齐全和静态脚印数据不证明真实画布贴脚效果已通过 |
| 本轮交付与验证边界 | 保留 9 秒保底、三期均分、最后 3 秒转换、300ms smoothstep、4 帧 idle 及经济事件；规范、素材数据、L02 持久覆盖与运行时已交付接入，PM 已读实际执行链，PM 已完成最终编译 | PM 最终 `npm run build` 退出码 0，既定资源门禁、Wiki、Vite 和离线产物完成；未运行独立检查／测试／预览／语法验证／试编译及 Git 操作，当前没有新增真实画布／循环视觉验收结果 |
# 2026-11-16：产出耗时与收入配比重设计

用户要求保留作物、畜牧、水产低／中／高的周期和收益定位，但缩小差距；无科技时上游略快于下游并保留余量；价格同时考虑材料、时间成本与加工层级。此次交付为完整 Markdown 方案。执行卡：[产出耗时与收入方案](tasks/2026-11-16-production-income-redesign.md)。

| 要求 | 方案接入点 | 状态与限制 |
| --- | --- | --- |
| 缩小三行业周期差距，避免超过 12 小时 | 原料周期系数、配方瓶颈备料公式、单批与整链指标分开 | 方案已交付；静态最长单批 15,246 秒，专用树安全缓冲参考首件 34,338 秒，均列明适用条件 |
| 无科技时上游有余量 | 按配方真实投入数量核算供需，区分独占上游、共享需求及离散批次缓冲 | 方案已交付；瓶颈供给比需求至少高 10%，较快支线余量更大；不将平均供给有余当作空仓立即连续生产 |
| 深加工售价覆盖材料与时间 | 递归材料价值、工时系数、加工类别加成及净增值口径 | 方案已交付；研发、品质、任务与旧档影响一并列入 |
| 用户追加：下游总售价须超过上游全部产出含余量 | §3.3 最终售价 `max(P0,P1)`，§4.8 共同周期整批比较，§11 收入验收条件 | 已纳入；同级无科技、品质 1、专用满速稳态条件下，下游自身总售价至少高 10%；166 个配方由此提高候选价格，不只比较消耗材料价值 |
| 按既有风格交付完整修改方案 | [完整方案](reviews/2026-11-16-production-income-redesign.md) | 文档已交付；未改现行运行数据、未发布或提交 PR；长期经营效果待后续授权验证 |
| 按已确认方案实施，修改前拉取最新代码 | [v6 实施任务卡](tasks/2026-11-16-production-income-v6-implementation.md) | 已对齐远端 `main` 的 `b017c5d`，生成并接入 v6 运行目录、同步式样与三项任务奖励。全目录静态复算通过，运行验收待进行 |
| 调查玩家首小时为何被小麦、面粉卡住 | 运行目录、`advancement.js` 研发与品质报价、`world.js` 工位材料结算，见实施任务卡调查节 | 确认共用材料瓶颈：117 项直接扣面粉，512 项沿研发或耗材链追溯经过面粉。F03 起鱼类品种研发与全部鱼类品质升级消耗面粉，一级面包线满产消耗一级磨粉产能约 90%。时间为静态估算，未实测玩家存档。本轮仅调查此项 |

# 2026-11-16：工时定价与单品增产

本节为当时的方案记录。现行生产和品质规则见[经营式样](expansion/01-operations.md)，单品增产以 2026-11-17 的用户澄清为准。

| 用户要求 | 验收与状态 |
| --- | --- |
| 去除代际和行业售价加成，按工时与配方耗用件数生成售价和批量 | [修改方案](reviews/2026-11-16-time-cost-balance.md)二审通过。独立复算确认 525 项候选单价、批量、供料与同窗收益约束，实施中 |
| 品质和单品增产消耗高级研发点，品质首级 1 点，只删引导品质任务 | 审查已核对首次出货到账、品质与增产费用、各倍率相乘、六项长期品质任务、任务额度及存档隔离，实施中 |
| 方案审查通过后实施，平衡与发布检查通过后更新 Sites | [执行卡](tasks/2026-11-16-time-cost-balance.md)。实施后运行完整门禁 |

# 2026-11-17：移除单品增产

| 用户要求 | 实际接入与验收范围 |
| --- | --- |
| 移除单品增产科技树，保留设施增产 | 移除研究入口、报价、交易与档案字段。设施按目录基础批量乘设施等级倍率和增产科技倍率开批，工坊按工位倍率计算产出和投入。设施增产科技的升级条件沿用现行[经营式样](expansion/01-operations.md#13-效率与高级科技) |
| 核对品质与在制生产 | 品质报价和六项长期品质任务继续使用现有规则。活动批次沿用开工时的件数、扣料和周期，设施升等级时按原批次快照重算件数。档案仍使用现行格式 |
| 通查文档并修正过时信息 | 现行式样、操作说明和验收条目按当前规则维护，涉及旧方案的历史记录标明版本。后续运行验证按[验收步骤](verification.md)执行 |

# 2026-11-16：清理旧档兼容

用户反馈新档无需提示，也无需旧版兼容。移除初始化时的新档提示和旧版专属代码，现行 v7 存档使用当前格式校验、恢复及原子替换。[执行卡](tasks/2026-11-16-remove-legacy-save.md)

# 2026-11-16：全局金币倍率

用户确认理论批价由 ×10 调到 ×50，相关金币金额共用倍率，基价低于 10 金时报错，品质涨价取消固定加 1。现行配置为 `src/content/economy-scale.json` 的 `coinScale: 5`。最低基价门槛只约束新生成价格，品质每级至少涨 1 金。详见[执行卡](tasks/2026-11-16-global-coin-scale.md)。

# 2026-11-15：LT-v2 报告重新核实与实施

用户在暂停与数值策划讨论后，重新要求分析[长期数值报告（历史版本）](https://github.com/eeg1412/idle-farm/blob/e3e8be8738658794f5b29875d705ba1f76369640/docs/reviews/2026-11-15-long-term-balance-report.md)并修正属实问题。执行卡见 [LT-v2 实施](tasks/2026-11-15-balance-implementation.md)。本节记录当时替代旧 v1 的实施范围。现行规则见[扩展式样](expansion/README.md)。

| 要求 | 实际路径／证据 | 当前状态与限制 |
| --- | --- | --- |
| 分开事实、参数选择与经营效果 | 当前报告为LT-2026-11-v2；main→world/advancement/objectives→game-data为真实路径；旧短轮公式、品质步长、设施费和奖励映射有源证据 | 静态核实与源码修正交付，报告第11节记录；具体新参数是设计选择，不当作唯一正确值或长期节奏实测 |
| 全目录基价与研究原值 | 固定1.14基准→统一精确分数生成→实际game-data；523研发直接复制原coins/costs/requires | 已完成一次正式生成：471改价54不变、525/437/523与报告样例一致；仅生成说明，未执行独立比较或连续生成检查；无新增玩法 |
| 科技、品质、离线与设施联动 | advancement和world；24科技2,151,000RP、整金币品质、8/24/36h和平滑设施费已接入 | 源码/规格交付并静态审阅；原高级50前置、作用范围、当批升级立即增产及原容量保留，运行表现待验收 |
| 跨轮RP及旧档一次迁移 | prestige-ledger→world真实完工→原sellFarm→world-save→main等待保存后发布；version1.14另设balanceVersion | 已接入并静态审阅；只原出售领取，含0产值重开；旧RP一次×25、旧待领奖励冻结/清零标记；中断与失败恢复尚未运行验证 |
| 24任务与原页面同步 | objectives仅奖励映射、原Pixi报价、原commit自动发奖 | 源码/文档已交付；24条件不改、已领不补差、不增加入口；补正intro需原sold>0前提；画布交互未验收 |
| 验证与交付边界 | 用户尚未明确授权运行验证 | 未运行测试、模拟、冒烟、预览、语法／运行时检查或编译；无推送／部署授权 |


# 2026-11-16：性能第二批与性能规约

用户：“按照推荐方案 修改，涵盖 1. 优化项（按收益排序） 和 2. 待剖析或需用户决定（含推荐方案），方案暂不改的 不要改。”追加：“修改完之后 增加性能规约的md文档，防止后面的人犯类似的错误。”执行卡：[性能第二批](tasks/2026-11-16-perf-batch2.md)。

| 要求 | 实际路径／证据 | 当前状态与限制 |
| --- | --- | --- |
| §1 剩余项 R2、L4、L2b、R5、R6、R7 | canvas-ui.js、main.js、world.js `productionRestarter`、objectives.js `activeGuideTask`、fish-animation.js、`crop-visuals.runtime.json` 及生成脚本 | 已实施并经 PM 读码核对；R7 有亚像素时刻差；未运行测试、剖析或画布验收 |
| §2 推荐直接实施的 S1–S4；S5–S7 不改 | canvas-ui.js（S1、S2）、build-offline.mjs（S3）、world-save.js（S4） | 已实施；最终 `npm run build` 退出码 0；S5 需剖析授权，S6、S7 按推荐未改 |
| 性能规约文档 | `docs/performance.md`；入口 `AGENTS.md`、`docs/development.md` 界面实装节 | 已完成 |

# 2026-11-16：经济与研发平衡第二轮评估

用户要求在不改玩法的前提下评估经济、研发资源与其他数值的平衡和循环，目标为入门期有事做、之后以挂机为主、回访有事做、长周期；成果是一份含“哪里改、为什么改、确切方案”的 md 文档。执行卡：[第二轮评估](tasks/2026-11-16-economy-balance-pass2.md)。

| 要求 | 实际路径／证据 | 当前状态与限制 |
| --- | --- | --- |
| 平衡评估与确切修改方案文档 | `docs/reviews/2026-11-16-economy-balance-pass2.md`（ECO-07） | 已交付：12 个问题、F1–F9、品质 RP 专项（4.10）、合并参数表（4.11）；PM 已读码核对 B1–B3；时间类数字为手算估算，未模拟；未改代码，待用户决定实施范围 |
| 已知线索：`bulkSale` 无界面入口；`newFarm`/`firstTech`/`delegationTech` 9.6e10 在第二轮开局到账 | objectives.js:137、46-48；`src/view` 无 `sellBatch` 调用 | `bulkSale` 成立且导致引导卡死、长期任务不显示（推荐删除）；经营三项建议下调为 2e10/1e10/1e10；另发现阈值任务套利与 0 产值出售刷奖励，见文档 B2、B3 |
| 三行业（种田/畜牧/水产）平衡与价格曲线；用户允许颠覆性经济修改 | 同一文档续作（ECO-07）；PM 抽样：作物 U 5–3,125、牧渔 200–31,250，牧渔成本 10 倍；作物单价倒挂 C12–C14、C16–C17、C19–C20 | 已交付：§2.5、B13–B15、§4.12 两档方案（推荐 B 档 v4 整体体系）、§4.13 规约条文清单；PM 手算核对原料式端点；锚点与占比为手算首版，须授权模拟校准；未改代码，待用户选档 |
| 用户选定 B 档（内测期不考虑老玩家）；本轮只交付文档，实施另由他人接手；文档须精简到可照做；支持水产长周期、高单价、适合离线 | `docs/reviews/2026-11-16-economy-balance-pass2.md` 已重写为 v4 实施说明（参数表、逐项改动、L/F 全表、任务表、规约条文、实施顺序、验收指标） | 已交付；未改代码、式样或数据；首版参数未模拟；畜牧周期 ×4 为 PM 所加，待用户确认；鱼类加工配方供料偏紧，已写入实施注意 |
| 按实施说明实施 LT-2026-11-v4（用户：“现在你根据 docs/reviews/2026-11-16-economy-balance-pass2.md 修正项目。”） | [任务卡](tasks/2026-11-16-economy-v4-implementation.md)：ECO-08–15 | 已实施：式样、生成器与 game-data、world/advancement/objectives、三处界面、Wiki、测试文件；最终编译退出码 0。未运行测试、模拟或画布验收；第 8 节校准待授权 |
| 删除配方 Wiki；制作新作物/畜牧/鱼类/中间产物/商品五套工作流（用户：“wiki现在没用了，可以完全删除了……你需要制作一套 新作物 新畜牧 新鱼类 新中间产物 新商品 各自的 workflow。”） | [任务卡](tasks/2026-11-16-wiki-removal-and-content-workflows.md)：CAT-01–03 | 已完成：Wiki 页面、模板、构建脚本与入口删除，`public/wiki/icons/` 保留为游戏图标；`.agents/skills/farm-content/` 五套工作流；生成器与图标/场景导出器支持追加品项，现有 game-data 逐字节不变；最终编译退出码 0。工作流未经实际新增品项演练 |
| 玩家反馈：鱼加工 20 秒而鱼 5 分钟，供料需 15 倍；加工增值太少（“收益增加才百分之10不到”），不如研发高级原料。用户要求按 v5 修正说明修正项目 | [v5 修正说明](reviews/2026-11-16-processing-cycle-pass3.md)及[任务卡与授权原话](tasks/2026-11-16-processing-cycle-pass3.md) | 已按供料比生成 437 条配方的周期，201 条变化、11 条封顶；IL/IF/PL/PF 工时系数上调，IF01 由 20 秒到 300 秒，静态增值由 21.7% 到 60.0%。四项超限任务奖励下调。PL01 材料份额超出 40% 的差异已记录。运行测试、模拟和画布验收待授权 |

## 2026-11-20 PWA更新与图标

用户要求游戏自定义UI的新版本提示、确认保存后更新，并要求真绘新安装图标。范围限PWA协调、窄更新Dialog、原生icon及版本化引用；不扩到此前只读的开屏卡死诊断。图标源/小尺寸/遮罩分别审，记录短小、图板仅临时目录，原Sites发布。见本轮任务卡，待最终联审与构建。

PWA更新与图标已完成源审/静态审图并冻结：确认真实保存成功才激活刷新，同候选稍后去重，跨标签仍可同意后更新；原生图标6规格及maskable接缝复查通过。大证据未入项目，进入PM最终生产构建。
# 2026-11-20：矿洞按钮、飞鸟与精制美术

**精制人物与男CG纠正：v82相关通过结论被用户否决。** 男性仅要求改头部抬天视线，却擅自转成纯正面躯干；男女共用托盘缺角色工作设计。PM任务书及复核、原独审均漏掉身体方向边界。按[纠正卡](tasks/2026-11-20-refining-pose-correction.md)已恢复原斜侧身体，采用男调过滤阀、女检视样瓶的不同动作，完整重绘8张全身源、页面四表情与男CG；PM与新独审先看基础姿势，再看完整源→canonical→页面及实际遮挡。新静态用途通过，旧通过已撤销且漏审写入规约。研究楼、飞鸟及背景不重开。未运行游戏验证，最终编译及原Sites发布由PM接续。

执行范围及所有权见 [任务卡](tasks/2026-11-20-map-refining.md)。矿洞升级/扩槽位移除圆点，条件允许黄色，否则禁用；开屏后首群鸟在纹理就绪时起飞，位于建筑名字上方；研究楼重绘大烧杯及原生气泡帧；精制农矿兼用背景、男女四表情及男管理员描述和男性开屏CG同步重绘，保留身份服装性格。用户明确的男女完整全身原图已保存至指定立绘目录并裁切页面素材，角色设定文档同步。[独立静态审图](art-reviews/2026-11-20-map-refining.md)通过，RF-01头像尺度修订已闭环；未运行游戏验证。全部资源冻结后由PM最终生产编译并发布原Sites。

# 2026-11-25：畜牧复合叫声

畜牧页有真实进行中批次时偶尔随机播放牛叫（共振峰合成），与品种和数量无关。见[生产环境音任务卡](tasks/2026-11-25-production-ambience.md) R5。未试听，未验证。

# 2026-11-25：矿洞火花连敲

矿洞火花改为同一位置随机连敲3–10下、停顿后随机换位置，见[矿洞火花任务卡](tasks/2026-11-25-mining-sparks.md) R2。未验证画面。

# 2026-11-25：订单交付按钮与挑战科技树

订单「交付」按钮改为绿色。挑战订单目标未研发时，详情生产链区增加「生产链／科技树」页签，科技树显示目标及全部研发前置，点节点打开研发详情。未验证画面。

# 2026-11-25：挑战订单目标按研发距离筛选

挑战订单目标与替换池只取研发缺口0～2（已研发、可立即研发、差一个前置）的未生产商品；没有时取研发缺口最小的一批。每差一步研发倍率+1（×8／×9／×10，另加订单溢价），开拓奖金为缺口内全部配方研发成本之和（已研发目标仍为其成本一半）。数值收益未核算。用户授权后运行`node --test tests/order-center.test.js`：9项全部通过。修正内容：测试名单引号语法错误；P01每批需2件I01（原给1件导致不开批）；首出货任务不发研发点（期望0）；标准完成时间辅助公式多乘1000；挑战断言改为按研发缺口校验目标、倍率与开拓奖金，件数1–3；挑战场景补研发P02／P03以符合实际。全量`npm test`为264项中209通过、55失败，失败项为画布UI、管理员等与订单无关的既有问题，本次未处理。见[订单平衡](tasks/2026-11-25-order-balance.md)第3节。

# 2026-11-25：真实每小时产出

需求：仓库「每小时产出与支出」与订单产能最高值改为按当前库存与上游供应计算的真实产出，产能仍只升不降，旧档已记录的产能保留、不重算；产能另在时间推进中处理过批次完工后记录。统计中受原料限制的商品行标「缺料」，供应不足的原料行标「不足」。订单中心全部订单在当前库存下方显示该商品每小时净变化，没有生产时显示「未研发」「未安排生产」「缺料」。根因：统计和产能按排产满负荷估算，待料工位也计入，导致商品产出偏高、原料净变化出现不真实的负数，分段囤货生产的商品产能可能被算偏。实现分工：RHO-1 游戏逻辑（`actualHourlyProduction`、产能记录与测试），RHO-2 界面（统计弹窗标签、订单卡「当前产能」），RHO-3 文档。见[任务卡](tasks/2026-11-25-real-hourly-output.md)。追加：订单行标题为「当前产能」，原因文字为红色；工位有进行中的批次时其原料视为有货。PM 已读 diff；最终构建成功；`tests/order-center.test.js` 与新增 `tests/hourly-production.test.js` 17/17 通过；全量 272 项中 217 通过、55 失败，失败数与改动前相同（画布界面、管理员等既有问题）。未实看画面，未计时。

# 2026-11-25：已接受订单预计完成时间

需求：未接受的订单继续显示「标准完成时间」；已接受的订单不显示标准完成时间，改为在「当前产能」下一行显示「预计完成时间」，订单卡与订单详情相同，紧凑视图不显示。库存（扣行脚商预留）已够显示绿色「订单完成」；未研发、未安排生产或无运行中产线显示红色「无法计算」；其余显示剩余时长并每秒倒数。计算只计正在运行的产线，进行中批次按结束时刻到账锁定件数，之后按当前周期和每批产量到账，不检查后续原料；同商品多单各自按当前库存计算。实现分工：ETA-1 计算（`src/game/world.js` 的 `orderCompletion` 与测试），ETA-2 界面与文档（`src/view/order-page.js`、[订单中心](ui/pages/orders.md)）。见[任务卡](tasks/2026-11-25-order-eta.md)。状态：PM 已读 diff，最终构建成功。`tests/order-eta.test.js` 按用户授权运行：订单相关三个测试文件 25/25 通过；全量 280 项中 225 通过、55 失败，失败数与改动前相同；画面未实看。

# 2026-11-25：BGM 切换交叉淡化

需求：用户原话「BGM切换 希望有 交叉的效果，而不是突然空了 然后换」。根因：`setTrack` 先调 `stopMusic()`，在 40ms 内掐断旧曲全部音符并清除排程，再从头起新曲，切换处出现空白。改法：`src/platform/farm-audio.js` 中每个排程拥有独立 GainNode（音符 → 排程增益 → `musicBus`）；切换时旧排程继续排音并在 1.5 秒内线性淡出到 0，之后停止排音并回收音符与节点，新排程同时由 0 线性淡入到 1；连续切换时淡入中的曲目从当前增益开始淡出，已淡出中的各自淡完回收。关闭音乐、后台与音频未运行仍为 40ms 快速停止，并同时停止全部淡出中的排程。首次播放不淡入；`musicBus` 音量与 1.6 倍增益、音效、对白、雨声和生产环境音不变。见[页面 BGM](audio/page-bgm.md)「数据接口与音量」。状态：PM 已读 diff，最终构建成功；未试听。

# 2026-11-25：新手开场与任务讲解

需求摘要：新建庄园首次进入时播放新手开场（大地图压暗、任务管理员从底部中间升起讲 3 句，引导点击任务公告栏，任务页再讲 3 句）；任务页主线与支线任务卡加「？」由管理员讲固定说明（36 项，男女两版）；核对全部新手任务指示链并修正断链。用户追加：首单件数上限 10 件；新手主线未完成不可出售庄园；管理员改从底部中间升起（初版为右下角）。见[任务卡](tasks/2026-11-25-onboarding.md)与[指示链核对](tasks/2026-11-25-onboarding-audit.md)。

| 要求 | 根因／改法 | 状态与限制 |
| --- | --- | --- |
| 新档开场 | `world.introPending`（`newWorld` 设 `true`，旧档缺字段为 `false`，出售庄园保留）；`completeIntro` 在任务页 3 句讲完、管理员退下时提交。开场期间天气锁定晴天，进入任务页解锁，之后 10–30 分钟重新抽取。`src/view/onboarding-overlay.js` 负责压暗、升起、逐字、公告栏亮圈与箭头 | 已实施；中途关闭或刷新从大地图重新开始 |
| 任务讲解「？」 | `renderTasks` 在「未完成」页签主线与支线卡「前往…」左侧加按钮；顶部横幅立绘下沉、气泡与按钮 0.2 秒淡出，讲完后升回淡入并继续原句；文案 `src/view/onboarding-text.js` | 已实施 |
| 指示链断链（核对报告第 1–8 项） | 任务页主线完成后讲首个未完成支线；未解锁支线点名研发品项并「前往研究」定位，研究页显示；矿业列材料与金币；升级类缺钱指向出货；扩充配方点名下一项；已有设施说「再添一个」；高级研发点来源；乡村面包缺料点名；首单还差件数与下一单分钟数 | 已实施；只改指导，不改规则 |
| 首单可能需数小时备货 | 根因：件数取 `ceil(V/2U)`，首个面包前停留越久 V 越大。改法：「完成1件订单」奖励发放前生成或替换的高额订单件数以 10 件封顶，报酬按封顶件数 | 已实施（`src/game/orders.js`）；普通、挑战订单不变 |
| 主线未完成时出售庄园会重置进度 | `farmSaleOffer.guideLocked`；按钮与确认按钮变灰并显示「完成新手任务后可出售」，`sellFarm` 同条件拒绝；`legacyGuideCompleted` 存档不受影响 | 已实施 |
| 「前往」演出 | 入门主线与支线任务卡的「前往…」「前往出货」「前往研究」每次点击都带来源任务 ID（不写入网址；后退、刷新、直接打开网址不演出；长期任务不带）。目标页横幅管理员直接隐藏、压暗，该页岗位管理员（按当前性别）从底部中间升起，逐字讲来源任务在本页的动态指导，退下后横幅管理员升回并继续原句；交互同「？」讲解。指导覆盖全部落点分支：仓库按金币够否讲出售或回原页，研究页点名品项或讲回原页安排生产，出售庄园页在主线未完成时讲先完成主线（横幅日常指导同样如此）；指导为空不演出 | 已实施 |
| 气泡换行错位 | 开引号后紧跟闭合标点时分组错误；`manager-speech.js` `groupForLineBreak` 修正 | 已实施 |
| 文档 | `AGENTS.md` 订单条目、`docs/game-design.md`、`docs/ui/pages/tasks.md`（并修正「首次出货另发高级研发点」为只发金币另发 300 时空胶囊）、`estate.md`、`sell-farm.md`、`docs/tasks/2026-11-22-order-center.md` | 已同步 |
| 用户确认「旧矛盾一起修改」：文档与代码不符的旧说法按代码统一 | 根因：订单种类与首出货奖励改版后，部分长期文档未同步。改法：`docs/economy-guidelines.md` E-19 首出货改为 `710m` 金与 300 个时空胶囊、不发高级研发点；`AGENTS.md` 订单条删去「普通订单 1.2 倍」，统一为 1–4 小时产能小单、每件 2 倍报酬、并存≤6、与高额共用替换次数；`docs/game-design.md` §7.1 高额件数补「与最高每小时产出 × 8–24 小时取较小者」，普通订单段改为 1–4 小时产能、每件 2 倍且不受订单溢价；`docs/expansion/01-operations.md` 订单溢价行「普通订单固定 1.2 倍」改为「每件固定 2 倍」 | 已同步；`docs/tasks` 历史任务卡与 `docs/reviews` 历史方案保留原文 |

状态：PM 已读 diff。未验证：未运行测试；预计约 30 个既有测试用例因新档直接出售庄园被拒而失败，1 个订单件数用例可能因首单上限失败；画面仅用户实看部分。

# 2026-11-26：标准完成时间实时化、挑战单一张、开拓奖金十倍

需求：未接受订单的「标准完成时间」改为假设全部精制工位都改做该商品满速运转（各按当前等级与科技，不计原料）实时计算全部件数所需时长（用户更正：初版只算已安排该商品的工位，未研发挑战单显示「未安排生产」，与「全工位全开」本意不符），标签旁「？」由订单管理员升起说明（列表卡与详情都有）；挑战订单每个检查点只出一张（旧档多张保留到换日过期）；开拓奖金 ×10（已研发目标的半价也 ×10）；挑战列表卡与详情「固定报酬」只显示本体报酬，另起「开拓奖金」「时空胶囊」两行。实现分工：OS-CORE（`src/game/orders.js`、`src/game/world.js`、订单测试断言）、OS-HELP（`src/view/canvas-ui.js`、`src/view/onboarding-text.js`）、OS-UI（`src/view/order-page.js`）。见[任务卡](tasks/2026-11-26-order-standard-time.md)。状态：PM 已读 diff，最终构建成功。未验证：未运行测试与实机；开拓奖金十倍的收益对比未复算。

# 2026-11-28：订单与产线界面优化

需求：未接受且库存（扣行脚商预留）已够件数的订单，「接受」按钮换为「立即交付」，一次完成接受与交付；生产已接受订单商品及其全部上游原料的产线卡显示「订单」标签；点击触发的浮动小字默认显示在画布中央，点击点落在中央文字区域时改在点击处上方；产线完工入库时在倒计时行上方飘出「产物图标 +数量」，产线详情的库存数字旁同样显示。见[任务卡](tasks/2026-11-28-ui-polish.md)。改法：UP-1 `src/game/orders.js` 新增 `canDeliverOffered`、`deliverOfferedOrder`，`src/main.js` 登记动作 `deliverOfferedOrder` 与「已交付 +N 金币」反馈，`src/view/order-page.js` 订单卡与详情替换按钮为绿色「立即交付」，结算与先接受再交付相同（含挑战开拓奖金、首次胶囊与高额衰减计数）；UP-2 `src/view/production-pages.js` 按 `orderItemTags` 在六类产线卡显示金色「订单」徽章，`src/view/canvas-ui.js` 改浮动小字落点（中央默认，中央文字区域内按下时换到按下处上方，飘字层不参与命中）并新增产出飘字（900 毫秒上移 28 像素淡出，只在页面可见、经营状态正常时检测，同槽位存续期间同品项累加，数量以真实入库增量封顶），详情中飘字锚定设施「仓库库存」与工位「当前库存」（工位补单位「件」）；UP-3 同步 [订单中心](ui/pages/orders.md)、[田地](ui/pages/fields.md#订单标签与产出飘字)、[工坊](ui/pages/workshop.md#订单标签与产出飘字)、[反馈规则](ui/feedback.md)与 `docs/game-design.md`。状态：PM 已读 diff，最终构建成功；未实看。未验证：未运行测试；立即交付结算、订单标签追溯范围、浮动小字换位区域与产出飘字合并数量均未在画面或测试中核对。

# 2026-11-28：订单排产

需求：已接受订单的按钮行改为「交付｜排产｜放弃」，订单卡与订单详情相同，「排产」为金色，三个按钮同一行、同一字号（取最小适配字号）。点「排产」按当前状态计算方案并弹出预览（变更产线「原配方 → 新配方」、运行中批次作废或退料、执行后预计完成时间），确认后执行。用户确认的方案规则：缺口 = 件数 −（库存 − 行脚商预留），沿配方向上游拆解，每环扣除可用库存（扣预留与加工保留量）和已有订单产线产量；按当前等级每小时产量配比平衡上下游，上限为平衡所需，不追加多余产线；选线顺序为空产线 → 等料闲置的非订单产线 → 运行中的非订单产线（进度最少优先），同档等级高优先；带「订单」标签的产线不动；执行后订单链加工位、精制位设为优先；交付或放弃后不自动恢复。无方案时按钮变灰，点击显示原因。见[任务卡](tasks/2026-11-28-order-line-plan.md)。改法：OLP-1 新增 `src/game/order-plan.js`（`planOrderLines`、`applyOrderLines`，纯逻辑），`src/main.js` 登记动作 `applyOrderLines` 与「已排产」反馈；OLP-2 `src/view/order-page.js` 增加排产按钮、灰色原因（库存已够交付／缺少{设施}／没有可用的{设施}／缺少「X」的配方／产线已排好／订单已结束，其余为「暂时无法排产」）与预览弹窗（确认时方案已变则飘字「情况有变，请重新排产」并刷新），`src/view/canvas-ui.js` 的 `buttons` 增加 `uniformLabel` 选项；OLP-3 同步 [订单中心](ui/pages/orders.md) 与 `docs/game-design.md` 订单中心段。状态：PM 已读 diff，最终构建成功；未实看。未验证：未运行测试，方案数量、选线顺序、预览与执行一致性均未在画面或测试中核对。已知局限：上下游配比按各产线满负荷近似速率计算，不计缺料与离线代管；已有产线可能同时供应多张订单，仍按全额计入本单；批数与产线数逐级向上取整，配比结果可能多或少 1 条产线；新排的产线在执行后未开出批次时，预览的预计完成时间显示「无法计算」。

追加（用户反馈后改预览弹窗，`src/view/order-page.js`）：弹窗打开时计算一次方案并定格，不随经营状态更新；「预计完成时间」为打开时刻的静态文字（订单完成／剩余时长／无法计算），不倒数；确认失败飘字「情况有变，请重新排产」并按当时状态重算一次，订单已结束时显示「订单已结束」只留「取消」。变更按新配方分「原料」（田地、养殖场、鱼塘、矿洞）「中间产物」（加工位）「商品」（精制位）页签，只显示有内容的页签，仅一个时不显示页签栏；原料页签内按农业、畜牧、水产、矿业分组小标题，空组不显示。每条变更为卡片：原配方图标 → 新配方图标（原为空只显示新配方图标），下方小字为新配方名与设施位置（如「田地3」），常规宽度两列、窄于 280 一列。删除运行中批次的作废与退料提示，执行效果不变（设施批次作废、工位退料）。同步 [订单中心](ui/pages/orders.md) 排产段。未实看。

追加（排产预览「产线」拉杆）：预计完成时间下方增加「产线」行（右侧数字）与仓库出售同款进度条拉杆，调整订单商品新增产线数；范围下限为 0（已有订单商品产线时）或 1，上限为订单商品类别可用产线数减去上游每个无产线缺口环节各 1 条，默认推荐平衡值，上限不大于下限时不显示。拖到新值时按当前状态与该数量重算一次方案与预计完成时间，其余时间定格；排不出时显示原因只留「取消」，拉杆可拖回。给定数量时先排订单商品产线，再给每个无产线上游缺口环节各 1 条，剩余候选按配比补足，候选不够时给到用尽。变更为空时「确认排产」灰色并提示「无需改动」。确认时按同一数量重算并逐项比较设施、序号、原配方、新配方（不比较批次是否运行中）。预计完成时间在执行后运行批次能算出时沿用，否则按排产后订单商品真实每小时净产出估算（剩余缺口 ÷ 每小时产出），产出为 0 才显示「无法计算」。同步 [订单中心](ui/pages/orders.md) 与 `docs/game-design.md`。未实看，未运行测试。已知局限补充：估算按稳态速率，不计上游首批完工前的等待，可能偏早；上游每环同时受「一轮批次产量达到该环净需求即停」约束，订单商品产线拉多时上游产线可能不再随之增加。

# 2026-11-28：普通研发点改由订单发放

需求：普通研发点不再随有效时间按小时发放（在线、离线、时空胶囊快进均不产生），改为每交付一张订单发放：普通 50、高额 100、挑战 200，手动交付与「立即交付」相同；「普通研发点倍率」科技改为百分比加成 `(100+4L)%`（0 级 100%、50 级 300%），实发普通 50+2L、高额 100+4L、挑战 200+8L，级数、费用曲线与满级预算 200,000 高级点不变。品质抽取规则、每抽 100 点与品质单价公式不变。见[任务卡](tasks/2026-11-28-order-research-points.md)。

| 要求 | 改法 | 状态 |
| --- | --- | --- |
| 订单交付发点 | BR-1：`src/game/orders.js` 新增 `orderResearchBase`、`orderResearchPoints`，`deliverOrder` 成功时同一事务加到 `world.basicResearchPoints`，`deliverOfferedOrder` 经 `deliverOrder` 覆盖；`src/game/advancement.js` 删除 `basicResearchHourlyRate`、新增 `basicResearchRatePercent`；`src/game/quality.js` 删除 `accrueBasicResearch`，`src/game/world.js` 去掉推进调用；交付飘字改为「已交付 +X 金币 +Y 研发点」（`src/main.js`） | 已实施 |
| 存档 | 删除 `basicResearchElapsedMs`、`basicResearchWeightedMs`：旧档读入时忽略、保存时省略；`basicResearchPoints` 余额照常读入，出售庄园保留；`schemaVersion` 不变（`src/platform/world-save.js`） | 已实施 |
| 研究页 | BR-2：品质页删除「距下次发放」倒计时，说明改为「交付订单获得普通研发点：普通 X／高额 Y／挑战 Z。每抽消耗 100 点，随机提升一个已研发品项的品质。」（X/Y/Z 为加成后实发值）；科技详情显示「交付订单获得普通研发点的倍率 100% → 104%」（`src/view/research-page.js`、`src/view/canvas-ui.js`） | 已实施 |
| 文档 | BR-3：`AGENTS.md` 科技条目、[经营式样](expansion/01-operations.md) §1.2／§1.3／§1.4／§1.5、[时空胶囊式样](expansion/10-time-capsule.md) §10.3 与准则对照表、`docs/game-design.md`、[研究页](ui/pages/research.md)、[订单中心](ui/pages/orders.md)、[界面验收](ui/qa.md)；追加 `docs/economy-guidelines.md` E-22、`docs/architecture.md`、`docs/performance.md`、[出售庄园](ui/pages/sell-farm.md)、`docs/verification.md`、[平衡验证](expansion/07-balance-validation.md)（品质任务外推口径待确认：缺订单交付频率模型与各档订单占比） | 已同步；`docs/tasks` 历史任务卡与 `docs/reviews` 历史方案保留原文 |

状态：待 PM 读 diff 与最终构建。未验证：未运行测试，画面未实看。

# 2026-11-28：订单收益图标与开拓奖励

需求：订单列表（大卡、小卡）与详情显示普通研发点收益，全部收益改为「图标＋数量」一行；挑战订单金币「开拓奖金」取消，改为普通研发点「开拓奖励」。见[任务卡](tasks/2026-11-28-order-rewards-display.md)。

| 要求 | 改法 | 状态 |
| --- | --- | --- |
| 开拓奖励 | BR-4：`src/game/orders.js` 新挑战单 `bonus` 为 0，金币报酬 = 件数 × `floor((U×(80+L+10×缺口)+5)/10)`；新增字段 `pioneer`，出单时目标仍有未研发配方为 200、否则 100；新增 `orderResearchReward(world, order)`，`deliverOrder` 按 `(交付点数 + pioneer) × (100+4L研)/100` 发放（挑战未加成合计 400／300） | 已实施 |
| 旧挑战单与存档 | 旧挑战单保留出单时的金币报酬（含旧开拓奖金），`pioneer` 按 0，不补开拓点；`pioneer` 只在挑战单上以十进制字符串保存，读档缺省 0（`src/platform/world-save.js`）；`schemaVersion` 不变 | 已实施 |
| 收益图标行 | BR-5：`src/view/order-page.js` 大卡与详情的「固定报酬」「开拓奖金」「时空胶囊」三行合为一行图标收益（同任务卡奖励行）：金币（全部金币报酬，倍率涨跌标记跟在金币数量后）、普通研发点（加成后合计）、时空胶囊（大于 0 才显示）；小卡改为「N 件」＋同样的图标收益；`src/view/canvas-ui.js` 的 `rewards` 为倍率标记扩展 | 已实施 |
| 文档 | BR-6：`AGENTS.md` 订单条、[订单种类](tasks/2026-11-24-order-types.md) 卡首说明、[订单平衡](tasks/2026-11-25-order-balance.md) 第 2 节／存档／接口／UI 要求、`docs/game-design.md` §7.1 挑战订单、[订单中心](ui/pages/orders.md) | 已同步；其他历史任务卡与审阅记录保留原文 |

追加（用户确认，BR-7、BR-8，`src/view/order-page.js`、`src/view/canvas-ui.js`）：大卡与详情的收益行加标题「报酬」，图标收益放得下时与标题同一行（标题居左、收益居右），放不下时换到下一行；小卡第一行「需 N 件」，第二行「报酬:」（半角冒号，与金币图标间小间距）后接图标收益，小卡种类与状态标签缩为 11 号字；金币后的报酬倍率标记外加黑色括号「(」「)」，标记本身仍为绿／红，仅用于订单收益。同步 [订单中心](ui/pages/orders.md)。

追加（用户确认，BR-9、BR-10）：挑战订单目标研发缺口上限由 2 改为 3（`maxChallengeGap = 3`，没有缺口 ≤3 的商品时取最小缺口）；开拓奖励改为按出单时研发缺口分档 `pioneer = 100 + 100 × 缺口`（0→100、1→200、2→300、3→400 普通研发点，最小缺口超过 3 时按同一公式），交付时与交付点数 200 相加后同乘普通研发点倍率；已出的挑战单保留出单时写入的值。改法：`src/game/orders.js` 的 `maxChallengeGap` 与 `makeChallenge`。同步 `AGENTS.md` 订单条、[订单种类](tasks/2026-11-24-order-types.md)、[订单平衡](tasks/2026-11-25-order-balance.md)、`docs/game-design.md`、`docs/economy-guidelines.md` E-33、[订单中心](ui/pages/orders.md)。

状态：待 PM 读 diff 与最终构建。未验证：未运行测试，画面未实看；开拓奖励改为普通研发点及分档后的收益对比未复算。

# 2026-11-28：料坊与工房术语统一

需求：建筑「加工」改名「料坊」、「精制」改名「工房」，「工坊」不再作为玩家可见的词，凡指其中一座的文字写明具体建筑。术语表：建筑和页面为料坊／工房，工位为料坊位／工房位，管理员为料坊管理员／工房管理员，动作为加工／制作。同时涉及两座的定名：科技「工坊提速」→「料坊工房提速」（效果「料坊加工与工房制作速度加成」）；出售庄园「工坊重置」→「料坊与工房重置」（「重置为料坊位、工房位各 1 个」）；任务「工坊配方集」→「工房配方集」；行脚商条件改为「庄园、料坊、工房共出产…」与「庄园、料坊与工房的产物」。物品名（如「精制煤粉」）、普通动词「加工」「制作」与内部 ID（路由 slug、`I`/`P`、存档字段、科技 key、任务 ID）不改。长期正文直接改为新术语；历史文档正文不动，文件开头加一行术语更名备注。老玩家不做提示。见[任务卡](tasks/2026-11-28-workshop-terms.md)。

| 要求 | 改法 | 状态 |
| --- | --- | --- |
| 界面与规则文案 | RN-1：`src/` 下页面名、标签、工位、科技、任务、按钮改为新术语；代码内中文页面名由「加工」「精制」改为「料坊」「工房」，路由分组键「工坊」与 URL 保留 | 待 PM 读 diff |
| 台词与指导 | RN-2：`src/view/manager-dialogue.js`、`src/view/manager-help.js`、`src/view/manager-help-text.js`、`src/view/onboarding-text.js` 的管理员职称、台词、指导与新手讲解改为新术语 | 待 PM 读 diff |
| 长期文档 | RN-3：`AGENTS.md`、`README.md` 与 `docs/` 长期正文改为新术语 | 待 PM 读 diff |
| 历史备注 | RN-4：`docs/tasks/`（本任务卡除外）、`docs/reviews/`、`docs/art-reviews/`、`docs/ui-references/`、`docs/Pixel-Characters-Complete-Pack/` 中涉及建筑义旧术语的 .md 文件标题下加术语更名备注，正文不改；本清单旧条目不改 | 待 PM 读 diff |

状态：待 PM 读 diff 与最终构建；未运行测试，画面未实看。

# 2026-11-28：回礼红点只在经营与角色管理

需求：管理员（含行脚商）有可领回礼时，红点不再标在该角色所属的大地图建筑、菜单页面格或行脚商入口上；有任一可领回礼时，只在大地图「经营」建筑、菜单「经营」格与「角色管理」格标红点，经营页「角色管理」入口卡与角色管理页角色卡「资料」按钮的回礼红点照旧。研究可研发、订单可交付等其他红点不变。见[任务卡](tasks/2026-11-28-gift-return-dots.md)。

| 要求 | 改法 | 状态 |
| --- | --- | --- |
| 红点位置 | GR-1：`src/view/canvas-ui.js` 地图 `returnGiftSites` 只含 `operations`，菜单回礼红点只标「经营」「角色管理」两格（`src/view/merchant-page.js` 的 `renderMerchantEntry` 仍带回礼 `indicator`，但 `src/` 内无调用方，未改） | 已实施 |
| 文档 | GR-2：[全局导航](ui/navigation.md) 菜单提醒圆点、[庄园首页](ui/pages/estate.md)「经营与任务」行、[订单中心](ui/pages/orders.md) 提醒圆点段 | 已同步；历史任务卡与审阅记录保留原文 |

状态：待 PM 读 diff 与最终构建；未运行测试，画面未实看。

# 2026-11-28：复选按钮与可研发筛选

需求：新增复选按钮（按钮内左侧方框，选中时框内打勾，右侧文字）；研究页「品种配方」与「经营改良」节点图工具栏的筛选改用复选按钮，文字固定「可研发」，打勾只显示可研发（可升级）项目，取消打勾显示全部状态，取消「可研发 ↔ 全部状态」换文字。见[任务卡](tasks/2026-11-28-checkbox-button.md)。

| 要求 | 改法 | 状态 |
| --- | --- | --- |
| 复选按钮 | CB-1：`src/view/canvas-ui.js` 的 `buttonAt` 新增可选 `checked`：文字左侧画方框（边长同按钮图标尺寸，工具栏中 18px，圆角 3，透明底，1.5px 墨色描边，禁用时灰），选中时框内画绿色线条对勾（线宽约 3.5，随方框缩放），方框与文字整体居中，选中态不改按钮底色 | 已实施 |
| 可研发筛选 | CB-1：`src/view/research-tree.js` 两棵节点图工具栏筛选按钮改用复选按钮，文字固定「可研发」 | 已实施 |
| 文档 | CB-2：[全局导航](ui/navigation.md) 复选按钮样式、[研究页](ui/pages/research.md) 筛选描述、[任务卡](tasks/2026-11-28-checkbox-button.md) 状态 | 已同步 |

状态：待 PM 读 diff 与最终构建；未运行测试，画面未实看。

# 2026-11-28：选择配方时订单配方优先

需求：更换配方时优先显示订单的配方；改用其他配方会终止本批的文案去掉，所有产线（含作物等）类似的文案都去掉。选择或更换配方／品种的选择网格（单个产线与批量选择，田地、畜牧、鱼塘、矿洞、料坊、工房）中，带「订单商品」标记的选项排最前，其次「订单原料」，其余在后，各组内保持原顺序。见[任务卡](tasks/2026-11-28-order-recipes-first.md)。

| 要求 | 改法 | 状态 |
| --- | --- | --- |
| 订单配方优先 | OR-1：`src/view/production-pages.js` 的 `replacementChoices` 在调用 `dialog.choiceGrid` 前按 `orderItemTags` 稳定排序 items（订单商品→订单原料→其余）；来源筛选、标记显示、已安排条数、选中判定与 onSelect 不变，未改 `canvas-ui.js` | 已实施 |
| 去掉中止批次提示 | OR-1：`src/view/production-pages.js` 删除工位 `chooseRecipe` 的「改用其他配方会中止本批，已扣材料退回仓库。」、田地／畜牧／鱼塘／矿洞品种选择的「更换品种后立即开始新一批，当前未完成的批次没有收成。」，以及 `batchImpact` 函数（「将中止 N 个未完成批次，已扣材料退回仓库。」／「…这些批次没有收成。」）与其在批量更换、批量清空中的两处调用；确认与切换逻辑不变。`fields.md`、`workshop.md` 中的「没有收成／投入退回仓库」为行为规格而非提示文案，保留 | 已实施 |
| 文档 | OR-1：[田地](ui/pages/fields.md) 与 [料坊与工房](ui/pages/workshop.md) 选择网格描述补排序规则、[任务卡](tasks/2026-11-28-order-recipes-first.md) 状态 | 已同步 |

状态：待 PM 读 diff 与最终构建；未运行测试，画面未实看。

# 2026-11-28：选择网格倍率角标

需求：选择产物或配方的小卡片（选择网格）中，倍率不再单独占用一行，改显示在图标右上角；不要箭头图标，文字白色描边。后续反馈：「还是改成显示到左上角吧 行情倍率在小卡片上」，角标改到卡片左上角。见[任务卡](tasks/2026-11-28-choice-rate-badge.md)。

| 要求 | 改法 | 状态 |
| --- | --- | --- |
| 倍率角标 | CR-1：`src/view/canvas-ui.js` 的 `choiceGrid` 新增局部 `rateBadge`：以 `marketRateText` 绘制「×倍率」文字（12 号、字重 900、涨 `palette.green`／跌 `palette.red`、白色描边宽 3），文字位于卡片左上角（距卡片左边 5px、上边 4px），在卡片内容之后绘制，窄卡片与图标相碰时叠在图标上方；不画方向图标。普通形态名称改用 `textNode`（保留居中、换行与涨绿跌红品名色），仅图标形态去掉 `marketMark` 独立行 | 已实施 |
| 高度不再为倍率预留 | CR-1：普通形态高度只按名称换行高度计算；仅图标形态 `infoLines` 只计订单标记 | 已实施 |
| 文档 | CR-1：[田地](ui/pages/fields.md) 选择网格与行情段、[料坊与工房](ui/pages/workshop.md) 行情段、[任务卡](tasks/2026-11-28-choice-rate-badge.md) 状态 | 已同步 |

状态：待 PM 读 diff 与最终构建；未运行测试，画面未实看。

# 2026-11-28：订单奖励 Toast

需求：订单的奖励和任务的奖励提示保持一致，采用 Toast 形式，奖励以图标显示。交付与立即交付成功时显示「已交付 · 订单奖励 [金币]X [普通研发点]Y [时空胶囊]Z」，同次任务奖励并入同一条 Toast。见[任务卡](tasks/2026-11-28-order-reward-toast.md)。

| 要求 | 改法 | 状态 |
| --- | --- | --- |
| 订单奖励 Toast | RT-1：`src/main.js` 的 `feedback` 对 `deliverOrder`／`deliverOfferedOrder` 返回 `toast`（text「已交付」、奖励组 label「订单奖励」，items 依次 coin、research-point-basic、time-capsule，取交付前后差值，值为 0 不放），删除交付飘字，音效 `sell` 保留；`dispatch` 在动作前记录 `capsulesBefore` 并传入 `feedback` | 已实施 |
| 多组奖励合并 | RT-1：Toast 消息结构由 `reward` 改为 `rewards` 数组；`joinToast` 合并所有结构化部分的奖励组；`progressToast` 输出单组「任务奖励」；新增 `rewardItems` 供任务与订单共用 | 已实施 |
| Toast 渲染 | RT-1：`src/view/canvas-ui.js` Toast 奖励分支依次画「text · 组1label items · 组2label items」；任务奖励单独出现时显示不变；文本 Toast、位置、关闭按钮与时长不变 | 已实施 |
| 文档 | RT-1：[反馈](ui/feedback.md) 提示分配、[订单中心](ui/pages/orders.md) 交付反馈、[任务卡](tasks/2026-11-28-order-reward-toast.md) 状态 | 已同步 |

状态：待 PM 读 diff 与最终构建；未运行测试，画面未实看。

# 2026-11-30：行脚商帐篷与角色雨衣

| 要求 | 对应改动 |
| --- | --- |
| 帐篷收在推车后，搭建于右侧空地 | 行脚商取包、搬运、搭建、进帐关帘、清晨出帐拆收。见[任务卡](tasks/2026-11-30-merchant-tent-raincoats.md) |
| 下雨时角色换雨衣 | 12 个岗位的男女角色使用连帽雨衣，随天气、室内外和动作更新 |

# 2026-11-30：启动时删除格式不匹配的存档

启动存档问题页提供「删除存档」，二次确认后才清除本地记录和备份并进入新庄园。见[任务卡](tasks/2026-11-30-delete-incompatible-save.md)。

# 2026-12-02：大地图点按角色对话

需求：大地图上所有角色可点按，按开场教学方式（压暗、立绘从底部升起、头顶气泡逐字）说一句台词。台词贴合人物性格：晴天闲逛闲聊 10 句、雨天闲逛 10 句，正在执行动作（经营扫地、田地浇水、畜牧投喂、鱼塘投喂与钓鱼、行脚商挥手）各 10 句，每次随机。首轮只写简体中文，动作台词范围如上。实现分工：`map_chat_text`（`src/locales/zh-CN/dialogue.js`，24 人 600 句）、`map_chat_runtime`（`estate-manager-chat.js` 新建、`estate-manager-roaming.js` 只读查询、`estate-live-scene.js`、`estate-map.js`、`canvas-ui.js`）。见[地图式样](ui/pages/estate.md#角色巡走与卷帘门)。首轮实现已读 diff，构建成功。命中框与人物像素对齐、角色优先于建筑点按、演出效果与气泡排版未实测。

晴天、雨天及六种动作台词的翻译已补齐。de-DE、en-US、es-ES、fr-FR、hi-IN、ja-JP、ko-KR、pt-BR、tr-TR、vi-VN、zh-TW 的 `dialogue.js` 各有 60 池、600 句，专名登记在对应术语表。地图点按沿用 `estate-manager-chat.js` 的取池路径。本轮读回保留的 60 池及新增的 24 池心愿台词，各语言共 84 池、720 句。既有晴雨和动作台词按半角 0.5 全角计均在上限内，按排版字宽 0.55 全角估算，de-DE、es-ES、pt-BR、tr-TR 分别有 11、11、2、1 句略超。待确认译名无。本轮未运行测试、预览、编译、语法或运行时检查，游戏内气泡排版未验证。

# 2026-12-02：大地图心愿气泡与送礼

需求：角色在建筑外闲逛、有今日心愿且当日好感未满时，头顶显示内含心愿物品图标的「想要」气泡；点按角色或气泡出现心愿对话（图标 + 物品名，台词每人 5 种），下方「送礼」按钮打开与现有送礼相同的弹窗；送完后角色开心道谢。实现分工：`map_wish_text`（`dialogue.js` 的 `mapWish`，24 人 120 句）、`map_wish_runtime`（新建 `estate-manager-wish.js`，`estate-manager-roaming.js` 只读查询、`estate-map.js`、`estate-manager-chat.js`、`manager-page.js` 新增 `openManagerGift`、`canvas-ui.js`）。见[地图式样](ui/pages/estate.md#角色巡走与卷帘门)。首轮实现已读交付，最终构建成功。气泡尺寸位置与轮换、物品卡片布局、数量弹窗叠开、横屏矮屏遮挡未验证。

心愿翻译已补齐。de-DE、en-US、es-ES、fr-FR、hi-IN、ja-JP、ko-KR、pt-BR、tr-TR、vi-VN、zh-TW 各新增 24 池、120 句 `<role>.{female,male}.mapWish`，并补齐 `estate.mapWish.itemSeparator`。日语和繁体中文使用 `、`，其余九种语言使用半角逗号加空格。`estate-manager-chat.js` 读取心愿池，`canvas-ui.js` 用当前语言的分隔符连接图标和物品名。读回确认每句 `{item}` 恰好一次，按物品名占全角 12 估算无新增超限，无新登记术语或待确认译名。本轮未运行测试、预览、编译、语法或运行时检查，含实际物品名的气泡排版未验证。

# 2026-12-02 大地图萤火虫与 Sites 开发构建

| 要求 | 交付范围 |
| --- | --- |
| 夜晚场景显示数个萤火虫 | 大地图按现有昼夜光照显示粒子，入夜淡入，天亮淡出。地图移动后按当前视口更新，离开地图后停用，返回时按当前时间恢复。光效仅影响画面。 |
| `npm run build-dev` 带开发者功能 | 开发构建复用现有测试入口、发放动作及独立开发存档，并完成资源清单和离线打包。普通构建继续排除开发功能。 |
| 今后 GPT 发布 Sites 使用开发构建 | 发布指令同步至 `AGENTS.md` 和 [Sites 发布流程](sites.md)。本次以 GitHub `main` 的 `19012b7` 为基线覆盖站点。 |

# 2026-12-03 收礼立绘修订

| 用户确认项 | 游戏接入 |
| --- | --- |
| 21B 赛琳、07B 莉芙、11B 缇澜、20B 伊珞的心愿礼物表情收敛，体现各自性格 | 替换四张 `happy` 全身设定图和对应半身 WebP。收礼、角色卡和大地图对话经既有岗位、性别、表情索引取图。 |
| 02 维诺所有立绘去掉额头红印 | 替换男性任务管理员 `smile`、`happy`、`angry`、`sad` 四张全身设定图和对应半身 WebP。保留四套情绪、外形和道具。 |

用户已采纳编号修订合图。见[立绘审图记录](art-reviews/2026-12-03-manager-portrait-revisions.md)。Sites 发布使用 `npm run build-dev`。游戏内实际显示未做浏览器验收。

# 2026-12-03 复合商品任务引导

需求：工房已有产线时，气泡仍把「目标复合配方未安排」写成「第 1 个工房位未排产」。气泡须先注明「制作复合商品」任务，再说明目标配方状态和操作。

引导优先使用已开工的合格复合配方，其次使用已排产的合格复合配方，再指向已解锁但未排产的配方。需要新排产时，工位序号用于定位按钮，目标商品用于说明排产状态。任务以任意合格复合商品真实完工入库计数。任务页、工房及研究中的对应引导和任务讲解同步更新 12 种语言。未做游戏内对话和排版实测。

# 2026-12-03 角色点按范围与画面一致

需求：角色在画面上看得见多少，可点按范围就是多少。角色在建筑内、建筑背后或被门框遮住的部分都不可点按。用户选定严格按可见像素判定，不外扩，不设最小 44×44。

根因：大地图角色命中框是按脚点与头点投影出的长方形，外扩 6 像素、最小 44×44，不考虑遮挡；角色判定又优先于建筑。看不见的角色因此仍能点出对话，并抢走建筑点按。首轮只把屋内角色整体设为不可点，建筑背后与半身被遮挡的情况仍未解决，本项重开。

修订：长方形只用于粗筛。在长方形内时，只对点击位置所在的 1 个像素，按显示和隐藏角色各渲染一次所在场景并比较，像素不同才算命中。点按时同步读回；桌面悬停时异步读回，结果下一帧生效。正式渲染流程不变。后画的建筑场景和路灯按该像素是否完全不透明计为遮挡；门牌、任务引导按其自身点按区域计为遮挡，点按进入对应入口。飞鸟、萤火、天气小动物与加载状态文字不计遮挡。见[地图式样](ui/pages/estate.md#角色巡走与卷帘门)。PM 已读 diff。未运行测试、编译或游戏内点按实测；像素对位、抗锯齿读回、异步读回与点按／悬停区分均未验证。

# 2026-12-07 产线卡详情入口与「优先」标签

需求：玩家只有点插画才能打开工位详情，点名称和库存数字没有反应，「原料分配」因此难以找到。用户选定：庄园设施卡与料坊、工房工位卡的文字区也能打开详情；工位设为优先时，卡上显示「优先」标签。见[任务卡](tasks/2026-12-07-card-detail-entry.md)。已实装：`feature` 新增默认关闭的 `copyClick`，只在四种产线卡开启，文字区点击与插画共用同一控件；文字区按钮命中优先。工位进度条画在文字区外，不可点；缩小视图没有标签行，不显示「优先」。PM 已读 diff。未运行测试、编译或游戏内点按实测；点击与拖动防误触、标签换行与各语言宽度均未验证。

# 2026-12-07 产线总价按行情、工位材料「可用」与行脚商开摊条件文案

需求：田地卡总价不含行情，与仓库售价不一致；工位材料表「持有」实为扣除留存后的可用量；行脚商开摊条件写「庄园、料坊、工房」的产物都计入，实际只计原料与中间产物。用户选定：总价按今日行情；工位材料表头改「可用」；只改开摊条件文案，沿用「原料」「中间产物」品类名。见[任务卡](tasks/2026-12-07-price-available-merchant-gate.md)。已实装：设施卡、缩小视图与批量管理的产出总价改用 `marketUnitPrice`，经营逻辑不变；工位材料表头用新词条 `hud.material.available`；12 种语言改 `merchant.gate.production`／`sales`，品类名取图鉴页签译法。PM 已读 diff。未运行测试、编译或画面实测；各语言表头宽度与开摊条件行数（de-DE、fr-FR、hi-IN 可能超 3 行）、新译文母语审校均未验证。

# 2026-12-07 升级任务零设施进度与加速上限原因

需求：未建养殖场时「养殖场升级」显示 1/5；加速弹窗超出上限的快捷按钮只说「用不了这么多时空胶囊」，没说是原料不够。用户选定：设施为空时进度显示 0/目标；禁用原因按停工、单次上限、胶囊数区分，不列原料名。见[任务卡](tasks/2026-12-07-upgrade-progress-capsule-reason.md)。已实装：`objectives.js` 的 `maxLevel` 初值改为 0，非空列表与完成判定不变；加速快捷按钮禁用原因由 `capsuleLimitReason` 按停工截断、单次上限、持有数量、计算量保护依次判定，新增 `production.capsule.stalled`／`useLimit`（12 种语言）。PM 已读 diff。未运行测试、编译或画面实测；四种原因的实际触发、浮动提示宽度与外语译文均未验证。

# 2026-12-07 排产确认照预览方案执行

需求：排产预览打开期间产线持续入库，确认时重算方案与预览不同，经常浮出「情况有变，请重新排产」。用户选定方案 A：确认时执行预览方案本身，只在已无法执行（订单不再锁定、库存已够、产线配方已变、产线被其他订单占用）时拒绝。见[任务卡](tasks/2026-12-07-order-plan-execute-preview.md)。已实装：`applyOrderLines(world, orderId, changes)` 逐条核对后执行预览改动，不再重算比较；失败时缺口已满浮出「库存已够交付」，其余浮出「情况有变，请重新排产」。同步更新 `game-design.md` 订单排产「执行」条、`ui/pages/orders.md` 与订单排产任务卡接口说明。PM 已读 diff。未运行测试、编译或实机排产；失败后弹窗刷新与浮字未验证。

# 2026-12-07 前期固定解锁延长至焦糖饼干

需求：前期可做的订单配方太少。研究抽取在甘蔗之后的可解锁池不含商品，发放大量普通研发点也几乎抽不到商品配方。用户选定：固定解锁顺序延长为乡村面包 → 甘蔗 → 糖浆 → 焦糖饼干；「研发甘蔗」任务另发 200 普通研发点。见[任务卡](tasks/2026-12-07-early-recipe-chain.md)。已实装：`quality.js` 固定解锁改为 `P01`→`C02`→`I02`→`P02`，取第一个未解锁项；`objectives.js` 的 `taskBasicResearchPointRewards` 增加 `firstSeed: 200n`，已领取的存档不补发。同步 `AGENTS.md`、数值准则 E-16／E-22、`game-design.md`、经营式样 01 与研究抽取任务卡。PM 已读 diff，并用目录数据核对 `I02` 前置为 `C02`、`P02` 前置为 `I01`、`I02`。未运行测试、编译或实机抽取。

# 2026-12-07 工位开批顺序：手动优先、订单、普通

需求：订单排产把工位设为「优先」后，订单结束也不恢复。用户选定：排产不再设优先；开批顺序为手动优先 → 订单工位 → 普通，订单档按当前已接受订单实时判定；旧存档优先标记保留；详情「原料分配」在订单档显示「订单」；「优先」标签改为橙红色。见[任务卡](tasks/2026-12-07-order-station-priority.md)。已实装：`orderedStations` 三档排序（手动优先、`orderItemTags` 订单工位、其他，档内按购买序号），订单档不入存档；`executeChanges` 不再设优先；详情行新增 `production.station.priorityOrder`；「优先」标签色调 `priority`（底 `0xd9531e`、白字）；12 种语言 `priorityHelp` 补述顺序，8 种语言因上限删去「原料够用时不用管」一句。PM 已读 diff。未运行测试、编译或实机；讲解行数、标签可读性与小语种语气未验证。

# 2026-12-07 订单按奖励时长发放普通研发点

需求：新配方改由研究抽取解锁后普通研发点需求大增，订单按种类发放的固定基础点不足。用户选定：高额订单小时数改为 3–6、9–12、21–24 三档均匀抽取；订单生成或替换时写入固定的奖励时长 `rewardMs`，三种订单按 `floor(1000 × s × (8 + h) / 2,764,800)` 发放普通研发点（24 小时 1,000 点），追加决定加保底：基础点取种类保底（普通 50、高额 100、挑战 300）与时长函数中的较大者，以免前期短单奖励时长只有几分钟，并保证新手第二抽；新配方挑战取较大者后再乘 0.25 以抑制连锁解锁，最后乘普通研发点倍率并向下取整；订单不按时长发胶囊，保留每种商品首次完成挑战 2,000 个时空胶囊并按账户记录判定；品质每级改为加基价 1%，旧档品质等级不换算。见[任务卡](tasks/2026-12-07-order-time-reward.md)。状态：实装中。文档已同步 `AGENTS.md`、`game-design.md`、经营式样 01、时空胶囊式样 10、经济准则与订单中心界面；代码未完成，未运行测试、编译或实机。

# 2026-12-08 长期任务发放普通研发点

需求：长期任务只送金币，形同虚设。用户选定：全部 38 项长期任务增加固定普通研发点，跨度 300–1,000，合计 24,200；时空胶囊不变；不乘普通研发点倍率；与任务金币同一次任务结算入账，已领取的存档不补发。见[任务卡](tasks/2026-12-08-long-term-basic-research.md)。文档已同步 `AGENTS.md`、`game-design.md`（§5.3 与长期任务表，原「研发点」列更名「高级研发点」并新增「普通研发点」列）、数值准则 E-22 与经营式样 01。状态：实装中，未运行测试、编译或实机。

# 2026-12-08 排产可减线

需求：订单「排产」在产线排满后按钮变灰，无法把某商品的 5 条线调回 3 条再分给别的订单。用户确认最终方案：「产线」拉杆改为订单商品的总产线数，默认值为当前产线数（用户：「默认是新增几条很不直观……改成当前的产线的位置」「为什么不是0」），右侧数字在拉杆偏离当前值时显示「当前 → 目标」；下限为已有条数（商品在其他已接受订单链上）或该商品手动「优先」工位条数（没有产线时为 0）；没有产线且拉杆为 0 时方案为空，拉杆等于当前条数时只为上游按配比补线。减线只撤订单商品产线（先等料、再运行中进度少，同档等级低者先、序号大者先），上游产线不动；撤下即清空为空闲。排产候选分三档：空闲产线 → 其他订单链上的多余线（上游原料供给扣掉该线后仍不低于消耗，只判定一次）→ 其他不带「订单」标签的产线；手动「优先」工位不撤、不取、不算多余。确认时重判多余线，先撤后加；删除「产线已排好」原因；满线时减线不因候选不足被挡；不新增存档字段。见[任务卡](tasks/2026-12-08-order-plan-reduce.md)。文档已同步 `game-design.md` 订单排产、`ui/pages/orders.md` 与订单排产任务卡接口说明。状态：实装中，未运行测试、编译或实机。

# 2026-12-08：每小时产出两位小数

需求：仓库「每小时产出与支出」三列各自截断为整数 K，会出现「产出 3K、支出 1K、净 +1K」的视觉矛盾。用户决定：不足 1,000 显示整数（向零截为整件）；从 1,000 起使用 K、M 等大写后缀，最多保留两位小数，向零截断，去掉末尾零及空小数点（如 `3.5K`、`3.99K`、`1K`、`999.99K`、`1.23M`）；正数净变化前加 `+`、负数前加 `−`、取整后为零显示 `0`；订单卡与订单详情「当前产能」同一函数一起变更。改法：`src/view/management-pages.js` 的 `hourlyRateLabel` 将 `compact(..., 0, 1000n)` 改为 `compact(..., 2, 1000n)`；`src/view/numbers.js` 与 `src/view/order-page.js` 不改；排序与采样仍用原估算值，其他页面默认格式与单位「件/小时」不变。文档同步 [数字显示](ui/numbers.md#仓库每小时产出与支出)、[仓库](ui/pages/warehouse.md)、[画面验收](ui/qa.md)与 `game-design.md` 数字显示段。状态：已实装，未运行测试、编译或实机；窄屏三列宽度未验证。

# 2026-12-08 排产不看上游库存

需求：封口杯订单排 7 条产线后中间产物 IL01、IL02 产量为 0（排产按上游库存扣减需求，库存够的环节不排产线）；同样的座位，操作顺序不同结论不同（封口杯 7→1 后御膳盒提示没有可用料坊，7→0 后可以排产，反过来操作又可以）。用户：「就不应该考虑库存」，采纳方案 A：「先按你的推荐方案做一版」。见[任务卡](tasks/2026-12-08-order-plan-no-stock.md)。完成条件：上游各环不扣库存，从订单商品拆解整条生产链；上游目标产能为带「订单」标签产线与手动「优先」工位的计入用量之和，多张订单共用上游时合计配平，换线扣除原用量；拉杆上限为能完全配平的最大条数，订单商品没有产线且 1 条也不能完全配平时不排产；候选不够时按设施或工位类别显示「{设施}不足（差 N）」（按钮禁用原因；预览中拉杆下方、变更列表之前每个类别一行）。接入点：`src/game/order-plan.js` 的 `planOrderLines`（ok 结果增加可选 `short`，`blocked noSlot` 带 `short`、不带 `rootRange`）；`src/view/order-page.js` 与 12 种语言 `orders.plan.short`。文档已同步 `game-design.md` 订单排产段、`ui/pages/orders.md` 排产段，订单排产与排产可减线任务卡追加修订指引。剩余限制：未验证（用户未授权测试与编译），未运行测试、编译或实机排产；IL01、IL02 场景与操作顺序场景未实测；缺口文字的实际宽度与外语译文未验证。

# 2026-12-08 排产缺口文案与估算

需求：排产按钮浮字「工房位不足（差\n1）；工房位不足（差 2）」用分号把多条拼成一句并在短语中间断行，用户：「文案和排版要自然」「不要滥用分号」；封口杯 7 条时御膳盒提示「工房位不足（差 1）、料坊位不足（差 2）」，降到 3 条后变成「料坊位不足（差 58）」，原因是未排出的产线按 1 级产能估算，真实工位等级高，缺口被夸大，用户要求重做成符合直觉。处理：排产分配依次为成品线、链完整（没有产线的上游物品各 1 条）、配平三步；前两步缺口按条数精确计数，配平缺口按该类别等级较低中位数产能估算；订单商品没有产线时以 1 条能否链完整决定是否可排产；缺口每个类别一行，按钮浮字同样分行、不用分隔符；拉杆在上限时先显示「再加 1 条产线时」再列缺口。接入点：`planOrderLines` ok 结果增加 `shortNext`，`blocked noSlot` 的 `short` 只含链完整所缺；词条删除 `orders.plan.shortSeparator`、新增 `orders.plan.shortNext`。见[任务卡](tasks/2026-12-08-order-plan-no-stock.md)。文档已同步 `game-design.md` 订单排产段与 `ui/pages/orders.md` 排产段。状态：未验证（用户未授权测试与编译）；两个反馈场景的实际缺口数、多行浮字宽度与外语译文未验证。

# 2026-12-08 经营改良费用分类曲线

需求：后期高级研发点需求太少（出售一次庄园约得 35,000 点）。用户要求：费用分三段，前段与现行相近、中段明显加速、后段再上数量级，满级理论可达但很慢；按各科技实际作用拆分曲线；增产与经营评估满级由 2 倍改为 5 倍并拉长升级曲线；提速类效果维持现状；任务高级点只在前期发放，后期任务以普通研发点为核心；数值由 PM 定。见[任务卡](tasks/2026-12-08-tech-cost-curves.md)。完成条件：费用按增产、经营评估、提速、间接增益、金币折扣、代管六类计算，各类第 1–20 级费用不变，第 21 级起按类别规则；四项设施增产与经营评估上限 200 级、满级 5 倍；38 项合计 2,337 级、174,770,841 高级研发点；任务高级点只留 `collection200` 500 与 `runs5` 200，六项长期任务普通研发点改为 2,000–20,000，38 项长期任务合计 61,100；「科技全满」门槛 2,337 级、14,000,000 金币；旧档等级与已付点数保留，不退不补。文档已同步 `AGENTS.md`、数值准则 E-17／E-18／E-21／E-22、经营式样 01（§1.1、§1.2、§1.3、§1.5）、`game-design.md`（经营改良总述与长期任务表）、`ui/pages/research.md` 与 `ui/pages/tasks.md`。状态：PM 已读 diff，最终编译通过；未验证：测试未运行（待用户授权），画面未实看。未运行测试、编译或实机；收入模型为 PM 粗略估算，满级测时工具未在新曲线下运行。

追加需求：用户：「任务的普通研发点 你倒是改的很激进」「我不想要这个任务（itemCollection 完整图鉴），因为项目会不断更新新的图鉴」。处理：删除长期任务 `itemCollection`，任务共 73 项、长期 37 项；`runs20`／`runs50`／`runs100`／`collection300`／`collection400` 普通研发点定为 1,000／1,500／2,000／1,500／2,000，37 项长期任务各 300–2,000、合计 27,100，取代上文的 2,000–20,000 与 61,100；该任务的 20,000 个时空胶囊随任务删除，任务胶囊合计 166,100；旧档中该任务的回执在读档与导入时剔除，已到账奖励不追回、不补发。见同一[任务卡](tasks/2026-12-08-tech-cost-curves.md#第二轮删除完整图鉴任务与下调任务普通研发点)。文档已同步 `AGENTS.md`、数值准则 E-22／E-25、经营式样 01（§1.2、§1.5）、时空胶囊式样 10（§10.6、§10.7、§10.8）、`game-design.md` 与 `ui/pages/tasks.md`。未验证：文档所有者未运行测试、编译或实机。

追加需求：用户：「未来我希望是随着图鉴增加而动态增加图鉴任务」「图鉴任务随图鉴增加而动态增加 现在就做」；普通研发点：「我支持 B. 温和上调：六项统一约为原值的 2 倍，封顶 2,000」。处理：图鉴系列任务改为每 100 种一档，档位 n 取 100 至 `floor(目录品项数 / 100) × 100`，任务 ID `collection<n>`；100–400 四档数值不变，500 档起金币为研发金币上限取两位有效数字向下取整、普通研发点每档 2,000、不发高级研发点、时空胶囊 `min(20,000, 8,000 + 2,000 × (n − 400) / 100)`。现行目录 839 项时档位到 800，新增 `collection500`／`600`／`700`／`800`，任务共 77 项、长期 41 项，长期任务普通研发点合计 35,100，任务胶囊合计 218,100，取代上一段的 73 项、37 项、27,100 与 166,100；这些现值随目录档位增加。500 档起共用带档位数字的通用词条（12 种语言），图标同现有图鉴档位；`pendingTaskCapsules` 读档上界为任务胶囊合计加已退役任务额度 20,000。见同一[任务卡](tasks/2026-12-08-tech-cost-curves.md#第三轮图鉴任务随目录动态增加)。文档已同步 `AGENTS.md`、数值准则 E-22／E-25、经营式样 01（§1.2、§1.5）、时空胶囊式样 10（§10.6、§10.7、§10.8）、`game-design.md` 与 `ui/pages/tasks.md`。未验证：文档所有者未运行测试、编译或实机；时空胶囊式样中的小时数与天数为文档所有者手算。

追加需求：用户：「图鉴任务时空胶囊最大给10000，不给金币」，范围选择「只改 500 档起」。处理：图鉴系列 500 档起各档不发金币、时空胶囊每档 10,000，普通研发点每档 2,000 不变；100–400 四档与 `codex20` 不变。500 档起不再生成金币上限，`task-coin-caps.json` 只含 `collection100`–`collection400`；动态档位仍保留在任务金币奖励表中、值为 0，旧档回执照常读入；任务卡不显示 0 金币行。现行目录 839 项时任务胶囊合计 206,100、`pendingTaskCapsules` 读档上界 226,100，取代上一段的 218,100 与 238,100。见同一[任务卡](tasks/2026-12-08-tech-cost-curves.md#第四轮图鉴-500-档起不发金币胶囊统一-10000)。文档已同步 `game-design.md`（长期任务表与图鉴系列规则）、经营式样 01（任务金币上限表）与时空胶囊式样 10（§10.6、§10.7、§10.8）。未验证：文档所有者未运行测试、编译或实机；时空胶囊式样中的小时数与天数为文档所有者手算。

追加需求：用户：「图鉴 500 档起不发金币、胶囊 10,000 是不是反而 500 的收益变少了？」，PM 给出 A 保持／B 递增封顶 20,000／C 递增不封顶，用户选择「B」。处理：图鉴系列 500 档起的时空胶囊改为 `min(20,000, 10,000 + 1,000 × (n − 500) / 100)`，即 500 档 10,000、之后每档 +1,000、1,500 档起每档 20,000；金币 0、普通研发点每档 2,000、无高级研发点、无产值门槛均不变；100–400 四档与其他任务不变。现行目录 839 项时 `collection500`–`collection800` 胶囊为 10,000／11,000／12,000／13,000，任务胶囊合计 212,100、`pendingTaskCapsules` 读档上界 232,100，取代上一段的每档 10,000、206,100 与 226,100。见同一[任务卡](tasks/2026-12-08-tech-cost-curves.md#第五轮图鉴-500-档起胶囊按档位递增)。文档已同步 `game-design.md`（图鉴系列规则）与时空胶囊式样 10（§10.6、§10.7、§10.8）。未验证：文档所有者未运行测试、编译或实机；时空胶囊式样中的小时数与天数为文档所有者手算。

# 2026-12-12 全品行情与远征出货口

需求：用户：「我主要是为了让玩家去做 行情 和 订单的物品」「不限制远征一次的物品种类。这样用户就可以通过每天优先的远征来出售和行情无关的物品」「行情改成 按照现有的算法 随机数量涨价，剩下的商品都是随机跌价」「管理员那边就不报跌价的提示了，只报告涨价的」「新解锁物品要鼓励制作」「市场行情的UI增加 tab 分 涨和跌」。用户逐条确认的决定见[任务卡](tasks/2026-12-12-market-all-items-expedition-outlet.md#用户确认2026-12-12)。完成条件：任务卡规则 1–6 全部接入实际执行路径，相关文档同步。状态：已实装，逻辑、视图与语言包、文档三方交付，PM 已读 diff，存档读取补丁（`src/platform/world-save.js`）由 PM 审阅后应用；PM 最终 `npm run build` 成功。未验证：测试、实机、长语言宽度、新译文母语审校。三项待定已于 2026-12-13 由用户确认，见[选择网格筛选与排产标记格式](tasks/2026-12-13-choice-filters-plan-tag.md#3-上轮待定事项用户选推荐)。

# 2026-12-13 选择网格筛选与排产标记格式

需求：用户：「优化选择配方产品的界面。增加筛选 全部 涨价 订单 排产」「产线卡片 排产xN这里的xN部分和 产线的 订单显示格式一样，订单是否显示xN就是否显示xN的产线」；对 PM 推荐回复「按推荐」，同时确认上一轮三项待定：行情弹窗改普通网格、远征选货弹窗保持列表、新品涨价进入仓库管理员涨价提示。见[任务卡](tasks/2026-12-13-choice-filters-plan-tag.md)。状态：已实装，视图与语言包、文档两方交付，PM 已读 diff；PM 最终 `npm run build` 成功。未验证：测试、实机、筛选页签与「订单×N · 排产×N」在长语言与窄格下的字号、两行吸顶筛选叠放、行情普通网格在 320px 竖屏下的排版。

# 2026-12-16 日和曲谱替换与 BGM 响度统一

需求：用户：「新的BGM出来了」（交付目录 `Hiyori-Game-Compatible-12-Scores`），对 PM 推荐回复「按推荐」，并要求「现在的音乐整体音量偏低，估计还要抬高30%音量」。交付方已把 12 首曲谱改写为本引擎乐谱接口；大地图与 11 个页面换为新曲，其余 7 页保留原曲，大地图原 16 音／560ms 硬编码旋律由此取代。状态：已实装。`src/content/page-bgm.ts` 采用交付数据，删去页面名从不取值的别名；`farm-audio.ts` 只合并交付补丁中「大地图走统一调度器」的改动，保留音效与打字音。新增 `pageTrackGains` 把 19 首对齐替换前大地图原曲的响度，音乐总线由 1.6 提高 30% 至 2.08；用户随后要求「音量还要提高 200%」，再乘 3 至 6.24；又要求「再提高 200%」，再乘 3 至 18.72，最响曲目在音乐音量 100% 时峰值约 1.56，音乐总线后加软限幅（0.7 以下原样通过）防止削波；之后要求「降低 30% 音量」，乘 0.7 至 13.104，最响曲目在音乐音量 100% 时峰值约 1.09。规则见[页面配乐](audio/page-bgm.md#数据接口与音量)。类型检查与 `npm test` 通过。未验证：实机听感、循环接缝、切页过渡；新曲同时发声至多约 48 个，手机端性能与爆音未验证。

# 2026-12-16 大地图缩放卡顿（PERF-ZOOM）

需求：用户要求评估项目性能，PM 静态审阅后列出八项；用户指定「第4点需要优先优化」，即缩放与旋转手势期间每帧重做静态层：建筑、装饰、产线整批重新合批，重算地块，静态阴影与静态画面重绘。PM 列出可证等价的候选 A（可见集合与细节档位不变时跳过重新合批）、B（街区块按离屏时长释放，代替「离屏 18 次烘焙」）；用户选择「先剖析再改」。状态：剖析完成，修复进行中。临时计时模块 `src/harbor/zoom-profile.ts` 仅在 `npm run dev` 下由 `src/main.ts` 动态导入，以运行时包装方式计时，不修改 H51 正在改动的 `scene.ts`、`backdrop.ts`、`interface.ts`；剖析结束后删除模块与导入。用户授权范围：开发版临时计时与 `npm run dev`，由用户在浏览器缩放并回传控制台数据；之后用户要求「你自己起一个浏览器进行测试」，PM 用 playwright-core 驱动本机 Chrome（复制用户开发存档 604 块地，桌面 1142×993、DPR 1，CPU 1 倍与 4 倍降速）自动执行相同手势。实测：缩放主因为 `Production.retire` 只留 40 个备用模型，放大时销毁、缩小时用 `lineModel` 逐个重建（每次缩小新建约 404 个）；4 倍降速下放大手势平均 45ms／最长 171ms，缩小手势平均 73ms／最长 249ms。第一版改法「静止 1 秒后裁到 40」已实装于 `production.ts`，但放大后停留超过 1 秒再缩小时仍重建 404 个，未解决；放大后约 400 个备用模型占 JS 堆约 12MB（48.8MB 对 36.9MB），不占显存。用户随后确认「按这个方案改，改完自己复测」：`production.ts` 改为备用模型保留到 `max(40, 曾同时上图的最多数量)`，`index` 时按地块数收紧，删去 1 秒延迟裁剪；PM 已读 diff。复测（同手势，峰值 473）：新建模型 1212 → 13（仅首次缩小）；平均帧 1 倍 13.5 → 13.2ms、4 倍 57.3 → 56.3ms；4 倍缩小手势 68–81 → 62–65ms，放大手势 42–43 → 47–54ms（两次旧规则测量间波动约 8%，放大变慢是否为噪声或堆增大所致待确认）。结论：模型重建只解释部分尖峰，不是每帧主因。其余热点（4 倍降速）：静态 renderPass CPU 平均 10–14ms、GPU 静态 pass 10–14ms、rigs 合批 finish 7–10ms／add 5–7ms。

第二轮（用户：「按矩阵缓存方案改，改完自己复测」）：
1. 矩阵缓存（`Buffers.update` 静态路径，按源网格逐位校验后复用乘积）已实装并实测，命中率约 89%。在 4 倍降速下交替测两轮：开启时静态矩阵更新 10.0／9.5ms、平均帧 37.2／35.1ms；关闭时 7.3／6.9ms、30.0／28.4ms。逐位比较与拷贝比直接相乘更慢，已完整撤回，`update` 与 HEAD 相同。
2. CPU 剖析发现缩放期间约 20% 的非空闲时间耗在着色器编译等待（`onFirstUse → getProgramInfoLog`）；统计 WebGL 调用，每次缩放手势删除约 12 个程序、再链接 10–12 个，每个循环重复。根因：`Buffers.finish` 在合批变空时释放其私有材质（工作灯克隆、渐隐材质）及 `customDepthMaterial`，three 随之删除程序，该类产线回到画面时重建材质并重新编译。修正：`batches.ts` 中空合批改为 `count=0`、`visible=false` 后按原键保留复用，新增 `Buffers.release()` 完整释放；`line-card-stage.ts` 的 `CardRig.dispose()` 在原有 begin/finish 后调用三处 `release()`，卡片销毁仍释放全部资源。等价论证：`visible=false` 的网格在主渲染与阴影渲染中均被跳过，与从场景移除同样不发出绘制。内存：保留的合批数等于出现过的合批键数，实测全程恒为 122 个（放大时 109 个空闲、缩小时 31 个），四个循环不增长。PM 已读 diff。
3. 同一脚本（4 倍降速，预热一轮后测 4 个缩放循环）前后对比，改前为 HEAD 的 `batches.ts`：着色器链接 88 → 0 次；平均帧 38.9 → 28.4–31.9ms；最长帧 173.5 → 101.9–125.4ms；静态 renderPass CPU 12.1 → 7.0–8.0ms（最长 58.1 → 16.6–26.7ms）；GPU 静态 pass 14.2 → 10.6–11.4ms（最长 57.8 → 27–29ms）。
状态：备用模型保留到峰值、空合批保留两项已实装并复测，本轮告一段落；临时计时模块与 `main.ts` 导入已删除，`npm run build` 通过（该命令不含类型检查）。未验证：产线卡片销毁路径的运行时表现（仅读代码）、手机实机、类型检查。剩余热点：rigs 合批约 15ms（4 倍降速），静态 renderPass CPU 约 7–8ms。

# 2026-12-16 研究室补交曲

需求：用户：「补了一首 研究室的曲子」（`12-研究室-配方上的涂鸦.js`，128 BPM，60 秒循环，已为本引擎乐谱接口）。状态：已实装，研究页曲目由原「窗边的问号」换为「配方上的涂鸦」，`pageTrackGains.research` 重新测量为 0.322，与其余 18 首同一响度。数据校验通过（波形、电平、排序、循环范围、时值）；同时发声至多约 38 个。规则见[页面配乐](audio/page-bgm.md)。未验证：实机听感、循环接缝、手机端性能。

# 2026-12-16 六个页面共用经营曲

需求：用户：「角色管理、统计、出售庄园历史、图鉴、出售庄园、设置 统一使用 经营的曲子」。状态：已实装，`pageTrackIds` 把这 6 个页面映射到 `management`（「账本上的午后」），在这些页面与经营页之间切换时音乐连续演奏、不重播；原 6 首项目自写乐谱与 `compose` 展开辅助函数随之不再使用，已从 `page-bgm.ts` 删除（历史数据见 git）。规则见[页面配乐](audio/page-bgm.md)。未验证：实机听感。

# 2026-12-16 经营二级页面沿用经营曲

需求：用户：「经营里有 角色管理 成就 统计 出售庄园历史 图鉴 出售庄园 这些二级页面 统一沿用一级的 经营BGM」。根因：`pageTrackIds` 漏了「成就」，进入成就页时 `trackForPage` 落到默认的大地图曲。状态：已补「成就 → management」，经营及其 6 个二级页面（与上一条要求的设置页）共用「账本上的午后」，互相切换时连续演奏。未验证：实机听感。

# 2026-12-16 大地图固定视角（CAM-FIXED）

需求：用户：「我想把R的地图旋转功能 去掉。固定视角」。大地图镜头固定为默认朝向（`Harbor.angle` 初值 0.165 弧度），只保留平移与缩放；摆放产线或装饰时 `R` 旋转所摆对象保持不变。旋转入口仅 `src/harbor/interface.ts` 键盘表中的 `r`，捏合手势不含旋转。状态：已实装，PM 已读 diff。键盘表改为仅在摆放或移动时含 `r:rotate` 与 `escape:cancel`；`docs/ui/pages/estate.md` 快捷键表、`docs/ui/qa.md` 四处验收项与 `docs/harbor-delivery.md` 缓存说明去掉镜头旋转，交付记录中的历史验收行保留。`scene.ts` 的角度缓动保留，仅开发面板视察预览进出时生效。`interface.ts`、`estate.md`、`qa.md` 同时有 H51 的未提交改动，本项只做精确替换，未做 git 操作。自动化测试中按 `R` 两次，镜头未旋转；`npm run build` 通过。未验证：真人实机按键。

# 2026-12-16 画质档位、省电模式与首次自动检测（GFX）

需求：用户：「增加画质设定 分 高中低 以适应不同档次的设备」「增加省电模式的设定」「玩家第一次打开游戏时有一套专业快速的测试流程定位应该开启哪一档次画质」，并询问 4K／8K 是否按原生分辨率渲染。PM 现状：大地图总像素上限约 245 万（`scene.ts` 的 `sqrt(2450000/(w×h))`），4K／8K 均不按原生渲染；界面画布只限像素比 ≤2，无总像素上限，8K（200% 缩放）达 7680×4320；144Hz 屏上地图限速写法只得约 48 帧。用户对 PM 所列 16 项决定：「全部按推荐来，可以起浏览器实测」，另改三处：省电模式不切换低功耗显卡，显卡偏好改为玩家在设置中选择（高性能／低功耗，默认高性能即现状）；「8 不做」（不做无操作自动降帧）；「16 不做」（不做实机取数面板，阈值由 PM 自行实测校准）。
确定行为：
1. 档位 自动／高／中／低，默认自动。高＝现状画面（地图 245 万像素、抗锯齿、阴影 2048 PCF、无帧率上限）；中＝160 万像素、抗锯齿、阴影 1024 PCF；低＝100 万像素、静态缓存无 MSAA、阴影 1024 PCF、30 帧（见下方实测第 2 条的调整）。档位只降渲染精度，不减行人、车辆、天气、灯光等画面内容。
2. 切换即时生效，不刷新页面；只有显卡偏好变化时原地重建地图渲染器。
3. 界面画布总像素上限约 830 万（4K），所有档位适用。
4. 省电模式为独立开关，叠加任意档位，帧率上限 30，分辨率按档位。
5. 地图限速改为累计式，144Hz 屏稳定约 60 帧。
6. 自动检测：按设备信息立即定初始档，进入地图且着色器编译完成后用真实画面采样约 5 秒（有显卡计时用显卡计时），不达标降档再测，最多降两档；静默完成，设置页显示「自动（当前：x）」；自动模式下持续约 30 秒明显卡顿时本次运行再降一档，不自动升档；手动档位不自动调整。
7. 设定与检测结果存本机浏览器，不写入存档；显卡、屏幕或版本变化及玩家点「重新检测」时重测。
8. 设置页新增「画面」区块：画质、省电模式、显卡、重新检测，12 种语言同步。产线管理页三维卡片跟随档位。
状态：已实装，PM 已读 diff。GFX-A：`src/platform/graphics.ts`（新建）、`scene.ts`、`backdrop.ts`、`interface.ts`、`decoration-cards.ts`、`line-cards.ts`、`line-card-stage.ts`、`main.ts`；GFX-B：`src/platform/graphics-detect.ts`（新建）；GFX-C：`management-pages.ts` 的 `renderSettings`、12 种语言 `management.ts`、`docs/ui/pages/settings.md`。PM 更新 `docs/performance.md` 第 1 节第 10 条与 `docs/game-design.md` 画面行。
浏览器实测（playwright 驱动本机 Chrome、RTX 3070、144Hz 显示器、用户开发存档副本 604 块地）：
1. 144Hz 屏地图帧率 48 → 60。
2. 用户提醒「切画质 有时候会长时间卡死」。首版在抗锯齿或阴影过滤变化时重建渲染器，实测中→低首次 2600ms（4 倍 CPU 降速 3615ms），其余涉及低档的切换 260–590ms，每次重链 51 个程序。PM 改为：地图默认帧缓冲抗锯齿固定开启，低档只关静态缓存 MSAA，三档均用 PCF。改后所有档位切换最长 7–14ms（4 倍降速 21–35ms），重链 0–1 次。仅显卡偏好切换仍重建，卡 285–292ms（4 倍降速 494–584ms）。与用户批准的「低档关抗锯齿、阴影改省过滤」相比，低档的车辆、行人等动态物体保留抗锯齿，阴影保留 PCF。
3. 自动检测结果：CPU 1、4、6 倍降速 → 高（约 3 秒内定档）；10 倍 → 高→中→低，约 19 秒，落定后 30 帧、CPU p90 15ms；SwiftShader 软件渲染 → 按显卡字符串直接定低（低档仍约 4 帧/秒）；手机视口 390×844@3 启发式初始中，显卡计时余量足试升为高。阈值保持 GFX-B 初值。
4. 运行时监视：已存高档记录、20 倍降速，约 40 秒后降中、再约 32 秒降低，记录仍为高（只影响本次运行）。
5. 省电模式＋高档：地图 29.6 帧。界面画布 2560×1440@2 视口：3840×2160（原为 5120×2880），地图 2087×1174。
6. 设置页 390×844 下 zh-CN、fr-FR、de-DE 截图，「画面」区块无溢出。
`npm run build` 通过（该命令不含类型检查）。未验证：类型检查、手机实机与真实弱显卡、iOS Safari（无显卡计时、锁 30 帧识别）、显卡偏好在双显卡笔记本上的实际效果、其余 9 种语言截图。

# 2026-12-19 排产确认强制执行，删除「情况有变」提示

需求：用户：「说了多少次了！禁止出现这种恶心人的提示！强行覆盖有问题吗？？」（针对订单排产与智能排产「预览到确认之间产线变了就整笔不执行，提示『情况有变，请重新排产』」）。同类历史反馈：本清单 2026-12-01「排产确认频繁提示「情况有变」」与 2026-12-07 排产确认照预览执行两条。
确定行为：
1. 「确认排产」「执行」直接执行预览给出的改动，不因预览后世界变化整笔拒绝，不浮现任何「情况有变」类提示。
2. 逐条执行，只静默跳过物理上无法执行或会破坏其他订单的单条改动（产线不存在、重复、新配方未研发或类别不符；撤线时配方已不是原配方；安排时为手动「优先」工位、绑定了其他订单或为订单排产线），其余一律覆盖为预览的新配方。
3. 订单排产：订单仍锁定即执行，删除「缺口不大于零时拒绝」；订单已交付或放弃时静默关闭弹窗。重新配平改动同样强制执行。
4. 智能排产：「已调整 N 条产线」的 N 为实际执行条数，为 0 时不浮字。
5. 删除词条 `production.autoPlan.changed`、`orders.plan.changed`（12 种语言）；「已排产」等成功反馈不变。
规则全文见[智能排产派工文档第 3 轮](tasks/2026-12-19-smart-production-plan-dispatch.md)。同步 `docs/game-design.md` 订单排产「执行」与自动重新配平条目、智能排产「执行」条目，`docs/ui/pages/orders.md`、`fields.md`，[智能排产式样](tasks/2026-12-19-smart-production-plan.md)与[排产确认照预览执行](tasks/2026-12-07-order-plan-execute-preview.md)。
状态：已派工，未验证。

# 2026-12-19 已交付订单的产线挡住新订单排产（本链过量产线）

需求：用户：「我上一批做了 乡村面包的订单」「这一批准备做 焦糖饼干的订单。」「但是上一批已经提交的乡村面包仍然占用产线无法排产，找到根因，解决。我不知道是因为面粉霸占还是面包霸占。」
根因：乡村面包订单交付时，面粉、小麦产线按订单结束的转绑规则改绑到已锁定的焦糖饼干订单；这些产线以及没有绑定的手动、智能排产面粉与小麦线，对饼干订单而言产能过量。订单排产只把它们计为现有供给，从不作为候选，饼干链需要新开的中间产物线与作物田取不到产线，排产返回 noSlot。
修复：订单排产选线新增第五来源「本链过量产线」：所选条数不能完全配平时，从本订单链上游物品的过量产线（只绑定本订单或无绑定、非手动「优先」、撤下后该物品仍够供给，订单商品本身的产线除外）中逐轮释放 1 条再重算；释放的产线不再供给原物品，排在全部四档候选之后，只在缺位时改排为本链另一物品，不撤成空闲；轮数有上限。规则见 `src/game/order-plan.ts` 文件头「Excess lines of this chain」与 `docs/game-design.md` 订单排产选线顺序；`docs/ui/pages/orders.md` 预览卡补充改排卡显示原配方 → 新配方。
状态：已实装，未验证。逐轮释放 1 条的做法已由下方第 5 轮「本链可释放产线」替换；面包订单仍锁定、库存已够时其绑定线的取用由第 5 轮「可借用线」处理。

# 2026-12-19 智能排产与订单排产第 5 轮排产逻辑修正

需求：用户：「可以 你写脚本 然后自动给出方案 最后优化代码。反正都写脚本了，你把所有分支可能都想想。排产要智能且符合直觉」。用户授权在仓库外编写并运行场景脚本，脚本不进仓库。
确定行为（裁定全文见[智能排产派工文档第 5 轮](tasks/2026-12-19-smart-production-plan-dispatch.md)）：
1. 智能排产改为从现状出发的增量算法：已有配方的产线全部计入供需并保留原配方；每步只取空闲产线与产出富余的产线；第 1 步补缺先把已在产出缺口物品的产线留给该物品，取有配方的产线时其成本须低于补回价值，否则只用空闲产线；第 2 步订单链按空闲产线的机会成本计分，第 3 步收益填充；第 2、3 步改动已有配方的产线时，收益须不小于其原贡献的 10%，原贡献为 0 的不受限；轮次至多 8 轮；执行后每小时净收益低于执行前时截短第 2、3 步的安排，第 1 步不截。
2. 订单排产的自动重新配平只在订单改动非空时运行，只修复本次订单排产造成的智能排产线缺料，只执行智能排产第 1 步；锁定订单链上的产线与本次改动的产线固定，带「订单」标签的智能排产线按订单链产线处理；订单链产线按有效用量计入。
3. 订单排产需求改用有效用量；修剪、复查与撤线按保留目标（另计给智能排产线的满速用量），不撤给智能排产线供料的产线；先补后修；取线时同档取能结束缺口的最低等级产线；库存已够订单的单绑定产线可被其他订单借用；本链可释放产线一次全部释放，依次按释放计算、合并计算、不退还的合并计算重算，只在缺口更少时采用；拉杆默认 max(当前条数, 1)；拉杆 ≥ 1（含小于当前条数）时补齐上游并报缺口。
同步：`docs/game-design.md` 订单排产与智能排产条目，[智能排产式样](tasks/2026-12-19-smart-production-plan.md) §6、§8、§11、§14，`docs/ui/pages/orders.md`，`docs/performance.md` 第 2 节第 5 条，[排产可减线](tasks/2026-12-08-order-plan-reduce.md)、[排产绑定](tasks/2026-12-12-order-plan-binding.md)、[排产候选加入链路不完整的订单线](tasks/2026-12-19-order-plan-incomplete-chain.md)文件头修订注记。
场景脚本结果（脚本在仓库外临时目录，仅本地执行，不作为仓库内证据）：最小复现 14 项全部通过；确定性分支 28 个场景无检出；随机 1000 个世界只剩智能排产第 1 步补缺在稳态模型与即时收益口径之间的差异 9 例、链上智能排产线由订单排产按数量模型供料 227 例（裁定不改）与检查口径差 25 例；模糊步进余项中撤线乒乓已清零，1 例打断运行线裁定接受，其余检查条件已修正。耗时：800 条产线全部为候选时智能排产约 0.75–1.0 秒、订单排产完整预览约 20–25 毫秒，均在后台线程。
状态：已实装。未验证：仓库内测试与编译未运行；第 5f 轮之后的收尾复跑结果待确认；T < E 且确有缺口的实例；浏览器 Worker 内耗时。

# 2026-12-19 排产预览重新计算时显示「计算中…」卡片

需求：用户：「不是的 你计算中的卡片还是要显示的呀」「但是不要让布局发生高度抖动」。
确定行为：
1. 智能排产与订单排产预览在首次计算与每次重新计算期间，都用同一张居中的「计算中…」卡片替换结果区域，不显示上一次结果，不另行重复「计算中…」文字。
2. 订单排产「预计完成时间」行在计算中保留标签、值留空，行高不变；「产线」行与拉杆保持原位。
3. 触发重算的控件（价格口径、范围、拉杆）及其上方内容在进入计算中与结果返回时屏幕位置不变：卡片填满最后控件到底部按钮栏之间的可见空间（至少 112 逻辑像素），已滚动时计入滚动偏移；结果较短时末尾补空白，滚动位置不被夹紧。
4. 计算中「执行」「确认排产」为灰色，点击浮现「计算中…」。
同步：`docs/ui/pages/fields.md`、`orders.md`、`workshop.md` 的智能排产与订单排产预览段落，`docs/game-design.md` 订单排产「预览计算」与智能排产「入口与设置」，[智能排产式样](tasks/2026-12-19-smart-production-plan.md) §3、§8.3。
状态：已实装（`src/view/production-pages.ts`、`src/view/order-page.ts`），PM 已读 diff。未验证：画面与滚动表现未预览；极矮横屏视口下底部按钮栏不固定时的高度假设。

# 2026-12-20 畜牧空闲位不排产

需求：用户：「畜牧作为一级产线为空时居然出现智能排产不排产」。
用户纠正：「所有产线的普通智能排产只能排本周目已经生产过的产物。防止订单生成那里出问题。」「我前面遇到的情况是连本周目产过的畜牧都没有排上」「哪怕最后空了一个一级产线，他不能闭环整个生产链，那也可以填充一个当前选择价值最高的一级产线呀。除非用户本周目一个畜牧都没产过。」
根因：「本周目物品」原定义为本周目有产能记录的商品及其订单链物品，第 2、3 步只以这些物品为根配方。本周目产过的畜牧等原料，只要不在这类商品的订单链上，就不会成为根配方，空闲原料位不被填。
修复（[智能排产派工文档](tasks/2026-12-19-smart-production-plan-dispatch.md)裁定 40，撤销并替换裁定 39「加入全部已研发原料」）：本周目物品改为本周目真实完工过、且已研发的物品（六类产线的真实完工都计入，含离线与时空胶囊快进；购买、远征、奖励所得不计入；售庄清空）。智能排产与重新配平新开的每条产线都只用本周目物品的配方；第 2、3 步对范围内每个本周目物品单独做根，不再读订单产能记录。原料不要求闭环：空闲原料位填本周目产过、所选价格口径下价值最高的原料，本类一种都没产过时保持空闲。重新配平中缺料物品本周目从没产过时不新开该物品的产线，缺口保留。代码见 `src/game/auto-plan.ts` 文件头、`runItems` 与 `computePlan`。同步 `docs/game-design.md` 智能排产「本周目物品」「配方包」「安排步骤」与订单排产「自动重新配平」，[智能排产式样](tasks/2026-12-19-smart-production-plan.md) §5、§6.2、§6.3、§8.2、§12、§13 及「用户已确认」第 6、12 条。
状态：已实装。未验证：界面实际排产结果未预览，仓库内测试未运行；项目经理已在裁定 40 版本上执行 `npm run build` 并通过。

# 2026-12-20 中间产物不闭环也可智能排产

需求：用户：「二级产物也不一定要闭环，可以判断一级产物有没有多余，如果有多余的，那么二级即使没有闭环到三级商品，也可以智能排产」。
确定行为（[智能排产派工文档](tasks/2026-12-19-smart-production-plan-dispatch.md)裁定 41、42）：
1. 一级原料有结余时，空闲料坊位可排本周目产过的二级中间产物消耗该结余，不要求有三级商品线消费；中间产物有结余时空闲工房位同理。
2. 消耗的上游结余按上游价格计入扣费，收益为正才安排；不取会使原物品结余为负的产线，原有消费线不断料。
3. 上游结余不足一条满速产线的用量、又没有可为上游新开产线的候选时，不安排该中间产物或商品（裁定 42）；是否改为允许：待用户确认。
现行配方包算法已满足第 1、2 条，排产逻辑未另改。同步 `docs/game-design.md` 智能排产「配方包」的不要求闭环子条目、[智能排产式样](tasks/2026-12-19-smart-production-plan.md) §5.5 与 §13。
状态：已实装。未验证：界面实际排产结果未预览，仓库内测试与编译未运行。待确认：裁定 42。

# 2026-12-20 几百条产线时智能排产操作不跟手

需求：用户：「我试了下 几百条产线时，智能排产的操作依然不跟手。会卡一下再切换界面。之前提到过做成子线程计算，和UI操作分开计算防止界面卡顿似乎没有奏效？」
根因（读码与脚本计时，未在浏览器实测）：排产计算已在子线程，800 条产线时主线程的世界复制约 1 毫秒、可调条数约 0.4 毫秒、结算约 2 毫秒，均不是卡顿来源。卡顿来自界面：价格与范围按钮先等待设置写入存档（整份世界复制、结算、写存档）完成才切换显示；智能排产与订单排产改动列表、产线页设施与工位列表每次重绘都重建全部卡片。
确定行为（[智能排产派工文档](tasks/2026-12-19-smart-production-plan-dispatch.md)裁定 43–45）：
1. 智能排产面板的价格、物品与范围切换在点击的同一次重绘中显示新选择与「计算中…」卡片，存档设置在该帧之后于后台写入；点「执行」前先完成未写入的选择。排产结果、预览→确认强制执行的语义、画面与存档内容不变。
2. 智能排产与订单排产改动列表、产线页设施与工位列表（完整卡、紧凑卡）改用 `scrollList` 虚拟模式，只建立视口附近的行；动作进行中的重绘，未建行沿用非等待状态已缓存的行形状。
3. 后台写入因另一动作进行中未能开始时不撤回选择，动作结束后重试；没有其他动作进行时写入仍被拒绝，才回到存档设置。
同步：`docs/performance.md` 第 5 节第 4 条（虚拟模式使用处、内容键与等待状态规则），[智能排产式样](tasks/2026-12-19-smart-production-plan.md) §3 第 10 条，`docs/ui/pages/fields.md` 智能排产段落。
状态：已实装，项目经理读 diff 后执行 `npm run build` 通过。未验证：浏览器实测未进行，几百条产线时的实际操作手感与帧耗时未测量；动作进行的窗口内 Tab 序号与静默动作期间的引导标记可能落在未建行的占位上，动作结束重绘即恢复（派工文档 D3 第 6b 轮）。

# 2026-12-20 智能排产物品范围由玩家选择

需求：用户：「我想了下，是根据本周目已经生成过的物品进行智能排产，还是用以研发的物品进行智能排产，应该由用户来决定。那么对应的应该给用户一个选项来控制。默认是本周目已经生成过的物品。」追加：「你用一个tab的形式给用户选择是 本轮还是全部 太浪费空间了」「放到范围下面去，这个switch」（初版为「价格」之后的「物品」小标题加两项分段单选；裁定 49 改为一行开关，裁定 50 移到「范围」之下）。
确定行为（[智能排产派工文档](tasks/2026-12-19-smart-production-plan-dispatch.md)裁定 46–50）：
1. 智能排产面板「范围」两行类别按钮之下新增一行开关「含未产过的物品」，默认关闭（「本轮产过」），打开为「全部已研发」，切换方式同「价格」。「本轮产过」只安排本周目真实完工过的已研发物品（裁定 40 的口径），「全部已研发」可安排全部已研发物品。排产其余规则不变，订单排产不受影响；订单排产的自动重新配平按存档的物品设置新开产线。
2. 存档：`settings.autoPlan` 增加 `items`（`'produced'`／`'researched'`）；旧档缺 `items` 读作 `'produced'`，`items` 为其他值时整个设置无效、按默认读取；`schemaVersion` 不变。
3. 「全部已研发」时每轮同时计算「本轮产过」预览，取安排后每小时净收益较高者，相等取「本轮产过」；两种物品集合相同时只算「本轮产过」。在执行所取改动后的副本上继续，直到无改动或收益不再严格上升，至多 8 轮，各轮改动合成一份预览。重新配平不做比较与多轮。
同步：[智能排产式样](tasks/2026-12-19-smart-production-plan.md)「用户原话」「用户已确认」第 6、12、14 条与 §3、§5、§6.2、§6.3、§8.2、§10、§11、§12、§14，`docs/game-design.md` 订单排产自动重新配平、智能排产「入口与设置」「排产物品」「配方包」「安排步骤」与数据契约 `settings.autoPlan`，`docs/ui/pages/fields.md`、`workshop.md` 智能排产段落。12 种语言词条 `production.autoPlan.includeUnproduced`。
场景脚本结果（仓库外临时目录，仅本地执行，不作为仓库内证据）：「本轮产过」与缺省调用对改前基线逐字节一致；最小复现 29 项通过；再执行稳定性抽查 4000 次与 6000 次，执行后再排 0 改动，「全部已研发」低于「本轮产过」0 例；合成执行与逐轮执行 12 例一致。800 条产线「全部已研发」约 1.1–1.4 秒（子线程）。
状态：已实装。裁定 46–48 版本项目经理执行 `npm run build` 通过；裁定 49、50 开关改动后项目经理执行 `npm run build` 通过。未验证：浏览器实测未进行；仓库内测试未运行。

# 2026-12-20 行脚商摊前站位被料坊遮挡

需求：用户问行脚商为何一直在门口冒需求气泡、不会动；了解到是在挥手后反馈：「挥手的位置不对，都遮住了」（截图：大地图默认视角，行脚商摊前只见需求气泡，人物被南侧料坊烟囱和屋身挡住）。追加：「让角色在红框处挥手，然后气泡不要一闪一闪的」（红框为摊位东侧、招牌右边、花坛南边的草地，换算约为摊位局部 (13.5, 7.5)）。再追加：「挥手时不要气泡！」返修：「挥手应该是我红框位置 随机选位置 而不是固定位置」。
根因（读码与几何推算，未在浏览器实测）：行脚商驻点与短走路线在摊位局部 `z=9.6`（`src/harbor/routine.ts` 的 `lane`）。固定镜头（方位角 0.165、仰角 0.747）下，视线每靠近镜头 1 格升高约 0.93 格；南侧料坊（世界 z −20）后墙高 6、右烟囱（局部 x=3、z=−2）顶高约 11.1。人物脚部视线在料坊后墙处只有约 5.5 高，头部视线越过右烟囱附近，整个人物被屋身与烟囱挡住。需求气泡按头顶投影绘制，所以只看到气泡。此外三维人物 `citizens.ts` 没有挥手动作，挥手时与待机相同；需求气泡在挥手时隐藏、挥手间隙显示，约每 2 秒闪一次。
确定行为：
1. 行脚商营业时在红框内的空地按段随机选点挥手，每段中间直线走到下一个点（取代原往返短走）。开摊和收摊沿绕过招牌与花坛的路线往返屋内，门按过门时刻开关。固定镜头下全身与挥手手臂不被料坊或树木遮挡。
2. 三维男女行脚商（含雨衣）增加抬臂招手动作。
3. 行脚商在驻点挥手的整段时间（含两次挥手之间的间隙）不显示需求气泡，不再随单次手势闪现；换点行走期间按原规则显示。点按角色仍取挥手台词，其他管理员工作时隐藏气泡的规则不变。
4. 挥手节奏、每段一次的移动频率、搭收帐篷时段不变。
实装（EST-MERCHANT-SPOT，项目经理读 diff 核对）：`src/harbor/routine.ts` 驻点 (13.5, 7.5)，开摊路线 屋内 → 门口 (0, 6.55) → (0, 7.5) → 驻点，门在走出门洞 0.15 秒后关闭、收摊为时间倒放；短走向东至 (16.5, 7.5) 往返；驻点站立整段输出 `wave` 动作（间隙进度 0）。`src/harbor/citizens.ts` 新增右臂抬起左右摆两次的挥手姿势，首尾与待机一致；`src/harbor/staff.ts` 传入动作与进度。同步 `docs/ui/pages/estate.md` 行脚商段落。
返修（读 diff 核对）：`routine.ts` 新增 `merchantSpots`／`merchantWalk`。挥手区域为局部 x 10.5–17、z 6.3–7.5；第 k 段由 `randomForDay(motionSeed, 'merchant/spot', k)` 抽点（最多 8 次，取首个距上一点 ≥1.6 格者，否则取最远候选，仍不足取区域对角），段中间直线走到点 k+1。开摊路线为屋内 → (0, 6.55) → (0, 7.5) → (10.5, 7.5) → 点 0，收摊自点 blockCount 倒走；预览倍率下 `eveningStart` 取 `min(shift.end, 一天长度 − 收摊时长 − 0.15 秒)`，最晚 59.85 秒回屋关门。原固定驻点与往返短走取消；`motionSeed` 改为最先抽取，同种子下当天段数取值与改前不同。
状态：已实装，首版与返修后项目经理各执行一次 `npm run build` 均通过。未验证：浏览器实测未进行，挥手区域是否与用户红框吻合（换算误差约 ±1 格）、遮挡结论、斜走转身与挥手观感未看画面；沿招牌前方行走时人物背面与招牌支脚间隙约 0.05 格为几何推算。

# 2026-12-23 抽屉横幅角色误下沉

需求：用户：「我发现一个BUG 开着抽屉弹出角色提示演出时。不管底下的角色是不是当前抽屉的角色，抽屉的角色都会执行往下钻的演出，需要修复」
根因（读码）：`src/view/canvas-ui.ts` 的 `moveTaskBanner`、`hideBannerAtOnce` 与横幅绘制只核对页面（`bannerPage`），不核对横幅角色与讲解者是否为同一角色。
确定行为：
1. 横幅角色与底部讲解者的岗位和性别外观都相同时，横幅下沉（或进入页面时直接隐藏）并在讲解后升回；夜班两者均为机器人，视为同一角色。
2. 不是同一角色时，横幅立绘、气泡与按钮原样留在压暗层下，讲解者立即升起，结束后不播放升回。
3. 补齐的环节：上一段讲解的升回未完成时换人讲解，横幅先复位；讲解中跨 22:00／06:00 换班，重绘时按新横幅角色判断。
4. 不变：讲解期间横幅对白暂停逐字演出并在结束后从原句继续，奖励提示优先，压暗与输入拦截。
同步：`docs/ui/pages/tasks.md`「横幅与讲解者」、`docs/ui/pages/estate.md` 玩法引导、[玩法引导式样](tasks/2026-12-17-guided-play.md) §6.1、§6.5 与边界表。
状态：已实装，项目经理读 diff 后执行 `npm run build` 通过。未验证：浏览器实测未进行；仓库内测试未运行。

# 2026-12-25 麻将馆跟随画质档位

需求：用户问麻将馆是否受画质设置影响；了解到只有 30 帧上限生效后，认可推荐方案并指示「开始做吧」。
根因（读码）：`src/harbor/mahjong-table-3d.ts` 未读取画质档位，缓冲固定为设备像素比（上限 2），呼吸光效使三维牌桌每帧重绘。
确定行为：
1. 渲染像素上限高／中／低为 8,294,400／3,686,400／2,073,600；贴图各向异性上限 8／8／4；抗锯齿始终开启，不绘制实时阴影，落牌动画保留。
2. 呼吸光效高档每帧、中档每秒 30 次更新，低档与省电模式固定亮度。三维光效与界面头像回合光圈同一规则。
3. 补齐的环节：回合与立直棒变化时请求重绘；跳过渲染前核对缓冲尺寸；切档立即生效，不影响牌局、不重播落牌动画；麻将馆不参与自动画质检测。
4. 不变：宝牌流光与其他界面动画、大地图、房屋室内、存档与数值。
同步：`docs/performance.md` 第 1 节第 10 条、`docs/game-design.md` 画面行、[界面审阅](art-reviews/2026-12-25-mahjong-quality.md)。
状态：已实装，项目经理读 diff、七个视口渲染看图后执行 `npm run build` 通过。未验证：真机帧率与耗电、手机切后台返回；仓库内测试未运行。

# 2026-12-26 转动庄园主三维小人时 BGM 变慢

需求：用户反馈庄园信息与资料编辑界面转动三维小人时 BGM 变慢，要求查明根因；对项目经理的三项推荐方案回复「可以」。
根因（读码）：小人每画一帧都用同步 `readRenderTargetPixels` 读回，主线程等待共用渲染器中大地图已提交的 GPU 命令；拖动时每个指针移动事件都读回一次。BGM 只提前排 0.12 秒，排音计时器迟到超过该时长时整首曲子后移。
确定行为：
1. 小人改为异步读回，画面内容不变。
2. 拖动只记录角度，每帧至多提交一次，在途至多两次，松手后补画最终角度。
3. BGM 提前 1 秒排音，曲速、音量与 40 毫秒淡出不变。
4. 补齐的环节：换装、改尺寸、关闭弹窗、渲染器替换与上下文丢失时丢弃过期画面；改尺寸后先显示缩放的旧画面，新帧到达后替换。
5. 不变：弹窗后方大地图继续运行，小人静止时的呼吸动画更新间隔保持 40 毫秒。
同步：`docs/performance.md` 第 1 节第 12 条、`docs/audio/page-bgm.md`。
状态：已实装，项目经理读 diff 核对。未验证：编译、实机听感、拖动流畅度与卡顿时长。

## 重开：旋转变卡（2026-12-26）

需求：用户实测异步读回版本后反馈「旋转变卡了」。
根因（读码）：异步读回用 `setTimeout` 轮询 GPU 完成信号，拖动时计时器迟到；在途读回上限为两次，新画面的产出率低于界面帧率。
确定行为（取代上文第 1、2、4 条）：
1. 小人由界面画布的渲染器经 gl-ui 的 `SceneSource` 直接绘制，不读回像素，也不等待大地图的 GPU 命令。
2. 拖动角度在下一次界面渲染中显示，每个界面帧至多绘制一次。
3. 补齐的环节：输出按 sRGB 编码并预乘透明度，颜色与原画面一致；改尺寸、换装在同一帧重画；context 恢复后自动重画；小人使用独立材质，不受大地图着色器改写影响。
4. 不变：BGM 提前 1 秒排音，静止时呼吸动画间隔 40 毫秒，弹窗后方大地图继续运行。
同步：`docs/performance.md` 第 1 节第 12 条、`docs/architecture.md`、farm-canvas 技能。
状态：已实装，项目经理读 diff 核对。未验证：编译、实机拖动流畅度、听感、颜色与上下方向、context 恢复。

# 2026-12-27 管理员串门

需求（用户原话要点）：有一定概率一名管理员来串门，由玩家小人接待；期间玩家小人不睡觉；访客做除睡觉以外的所有家具互动；餐桌有 2 个座位时机器人做两人份；访客与玩家小人聊天、一起看电视、一起玩兴趣房家具，并整理哪些家具支持双人；持续 10 分钟。
补充反馈：
1. 聊天只要动作，不需要台词。
2. 串门后不需要冷却。
3. 玩家离开房屋串门就结束，回来时访客不在，不写入存档，不记录。
4. 访客与玩家小人可以在多人沙发、空餐桌交流，也可以站着交流；机器人与玩家小人的交流动作同样如此。
5. 重开：进入串门后，玩家小人应该几乎都在和客人互动。根因（读码）：两次共同活动之间隔 10–25 秒，其间玩家小人会单独使用家具，机器人也会找其聊天。改为共同活动一项接一项（间隔 2–5 秒），串门期间玩家小人不单独使用家具、机器人不找其聊天；访客使用单人家具时玩家小人在旁陪同。
6. 多次刷新都等不到串门：首次判定由 20–40 秒改为 10–20 秒，首次概率由 30% 改为 60%；首次判定出结果前与命中后机器人不开始做饭，访客先进屋。
确定行为与双人家具清单：[管理员串门](tasks/2026-12-27-manager-visit.md)。
同步：家具 skill 的「双人使用与交流」。
状态：已实装，项目经理读 diff 核对。未验证：编译、测试、渲染与实机运行。

# 2026-12-27 室内测试工具

需求：室内增加专门的测试工具，可测试当前建筑内所有可交互的家具、串门与客人离开、和串门客人一起时所有可交互的家具。
确定行为：[室内测试工具](tasks/2026-12-27-house-test-tool.md)。只在开发测试模式中存在，正式构建排除。
同步：`docs/development.md`「开发测试模式」。
状态：已实装，项目经理读 diff 核对。未验证：编译、测试、渲染与实机运行。

# 2026-12-27 室内入住提示与机器人讲解

需求：室内未达到合格条件时，在合适位置显示注意提示，提示后带问号按钮；点击后机器人像新手教学那样升起，向玩家解说还需要什么样的家具。
确定行为：
1. 触发与位置：`evaluateHouseQualification` 判定不合格时，左上房屋名胶囊正下方显示「尚不能入住」与「？」。补齐后提示消失，再次缺少时重新出现。
2. 讲解：点按提示后由机器人升起，逐句说明缺少的家具分类与没有灯的房间，只列当前缺项。家具分类名与装修抽屉的小标题逐字一致。
3. 补齐的环节：房屋新手课程锁定期间、摆放家具与铺设材质期间不显示提示；讲解期间室内机器人停步转向镜头；离开房屋或切换语言时讲解结束。
4. 问号图形由 `src/view/help-mark.ts` 统一绘制，原有页面问号与室内提示共用。
5. 不变：合格条件、机器人日常对话与心愿气泡、迎宾、串门、存档。
同步：[室内机器人式样](tasks/2026-12-22-house-interior-robot.md) §4。
状态：已实装，项目经理读 diff 核对。未验证：编译、测试、渲染与实机运行。

# 2026-12-29 帧率稳定性优化

需求：全量审查性能相关的不合理设计和优化空间，让帧率更稳定；用户在 23 项清单中指定实装第 1–19 项。
确定行为：[帧率稳定性优化](tasks/2026-12-29-frame-stability.md)。玩法、数值、随机序列、存档格式与画质档位不变。第 20–23 项未实装。
同步：[性能规约](performance.md)第 1、2、4、5 节。
状态：已实装，项目经理读 diff 核对。未验证：编译、测试、渲染与实机运行，耗时改善未实测。

# 2026-12-29 新手教学亮圈没有完整框住建筑

用户反馈：新手教学指定建筑时，亮圈经常没有完整框住建筑。
原因：亮圈按固定尺寸估算，没有计入烟囱、招牌和侧边构件；镜头拉近到建筑大于画面时只平移、不缩小。
确定行为：
1. 亮圈按建筑模型的实际轮廓计算，包含烟囱、招牌、门前摆设、活动部件的整个行程和升起的屋顶感叹号，四周外扩 10 逻辑像素。
2. 建筑或亮圈超出画面时移动镜头，放不下时缩小镜头倍率，并为上方箭头和下方小气泡留出位置。
3. 适用于玩法引导的地图段、新手开场的任务楼、小屋教学的地图亮圈。
4. 不变：键盘焦点框、行脚商引导气泡位置、点按范围跟随亮圈的规则、台词与流程。
同步：[庄园页](ui/pages/estate.md#玩法引导)、[玩法引导式样](tasks/2026-12-17-guided-play.md) §6.2。
状态：已实装，读 diff 核对。未验证：编译、类型检查、测试、渲染与实机运行。
