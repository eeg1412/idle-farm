# 任务卡插画复审 · 2026-12-14

用户退回上版每日和成就插画的风格，并指出“加工矿业原料”缺图。本版重画 42 张成就、11 张每日任务、1 张每日全清奖励，另补矿业加工支线 1 张。逐格看过 6 张原图、55 对独立 PNG 与 WebP、19 张合成证据。**55 张均通过静态审阅，无本轮退回单。** 本版待用户确认。未验证游戏运行与真实循环体验。

## 审阅范围与依据

- 本轮指定同类参考来自 `public/ui-icons/`。对照图首行从左到右为 `task-process.webp`、`task-product.webp`、`sale-retain.webp`、`nav-research.webp`、`nav-warehouse.webp`。另看时间胶囊和红气球原物图核对物件身份。
- `src/view/management-pages.js` 的 `renderGoalCards` 按 `taskArt` 取图。`src/view/canvas-ui.js` 的 `feature` 在卡片左侧绘制。按约 88 px、底色 `#f6e9d0` 看轮廓，再看 96 px 本尺寸与 288 px 最近邻放大图。88 px 是本次静态对照尺寸，未涵盖各设备布局。
- **风格与构图通过。** 木箱和轮辐上有成簇木纹，金扣、缎面有小块高光，棕色细阶梯外缘和物件接触处暗面保住体积。相比退回的小菜单图，货车、礼盒与工坊都能看见前后遮挡和表面细节。开盖全清盒与原花纹盒共用红结、暖金花纹，研究图保留麦穗书和透明瓶，升级图保留蓝瓦木架并露出施工工具。成组书册和齿轮比单件参考更密，缩小时仍可区分主物件。日历细格和蜡印只作识别线索，档位与数量以卡片文字为准。
- **矿业加工通过。** 第 06 图第 2 行第 5 格沿用原加工图的木桶与工具组合，后置矿桶、前置浅盘，蓝晶灰矿、斜锤、矿粉盘在 88 px 下均清楚。`firstMiningProcessing` 明确指向 `objectives/firstMiningProcessing`，WebP 的 Alpha ≥ 16 区域从 (5, 10) 到 (90, 85)，实际图像非空。运行时加载未验证。
- **完整性与透明边缘通过。** 各格有主体，轮辐、篷顶、绳索、花叶和工具端部保留，未见串格、附着底色、外框或白雾。以正常合成确认透明边缘。每日红球左上高光与游戏原物一致，接受这处与提示词方位的差异。
- **规格通过。** 原画 01–05 为 1254×1254、3 行 3 列，06 为 1983×793、2 行 5 列，均为透明 PNG。`assets/source/ui-icons/card-v2-{a,b}.json` 保留重画提示词、参考和顺序。导出按透明度分离各格主体，保留边缘，等比最近邻缩放并居中补透明边。独立 PNG 与 WebP 均为 96×96，带 Alpha。源文件、每张成品、脚本和参考的路径与 SHA-256 见[同名清单](2026-12-14-task-card-revision.json)。

## 逐项复审

图号与格号按原画从左到右、从上到下计数。成品键为 `objectives/<ID>`，仅 `dailySurprise` 用 `task-surprise`。每行的通过涵盖原图、两种导出和卡片尺寸下的静态辨识。

| 图 / 格 | ID | 用途 | 结论 | 观察 |
| --- | --- | --- | --- | --- |
| 01 / 1 | `orders10` | 成就 | 通过 | 一个牛皮纸包，绳结压住红蜡封信，折角有明暗。 |
| 01 / 2 | `orders100` | 成就 | 通过 | 上下两色纸包，前置蜡封信将包裹和订单联系起来。 |
| 01 / 3 | `orders500` | 成就 | 通过 | 铆钉木箱装多件纸包，前袋露出两封信。 |
| 01 / 4 | `orders2000` | 成就 | 通过 | 整车货包带侧信，车辐和双把形成高档位轮廓。 |
| 01 / 5 | `challenge5` | 成就 | 通过 | 单份卷轴系红绸，铜沙漏与卷口左右分开。 |
| 01 / 6 | `challenge20` | 成就 | 通过 | 木架内双卷并立，前侧沙漏有亮边。 |
| 01 / 7 | `challenge50` | 成就 | 通过 | 铜扣红木匣盛多卷，红沙和白纸对比清楚。 |
| 01 / 8 | `dailyOrders` | 每日任务 | 通过 | 邮袋露两封信，带扣与独立小包有前后层次。 |
| 01 / 9 | `bonus` | 每日全清 | 通过 | 金色花纹盒开盖，三色小礼物表现全清奖励。 |
| 02 / 1 | `expedition1` | 成就 | 通过 | 小木车载行囊和路线卷图，车把与轮辐完整。 |
| 02 / 2 | `expedition10` | 成就 | 通过 | 绑扎的行李箱由木车搭载，前挂提灯与车轮可辨。 |
| 02 / 3 | `expedition50` | 成就 | 通过 | 篷车载木箱、木桶与被卷，篷面弧线分明。 |
| 02 / 4 | `expedition200` | 成就 | 通过 | 蓝白双篷车前后错开，顶旗和车轮均保留。 |
| 02 / 5 | `merchant10` | 成就 | 通过 | 花布包、皮夹与麦穗金币表现物钱交换。 |
| 02 / 6 | `merchant100` | 成就 | 通过 | 背架装卷布与罐货，钱袋旁有两堆金币。 |
| 02 / 7 | `merchant500` | 成就 | 通过 | 条纹篷下有秤、货物和钱币，柜台木纹可辨。 |
| 02 / 8 | `dailyMerchant` | 每日任务 | 通过 | 皮夹露币，搭配红罐和蓝包，材质分得开。 |
| 02 / 9 | `dailyExpedition` | 每日任务 | 通过 | 折图有蓝河绿山，指南针叠在右下，后有行李卷。 |
| 03 / 1 | `marketSale10` | 成就 | 通过 | 提篮苹果配金币，编织纹路环绕篮身。 |
| 03 / 2 | `marketSale100` | 成就 | 通过 | 成箱红绿果、钱袋和币堆，箱边木条清楚。 |
| 03 / 3 | `marketSale500` | 成就 | 通过 | 秤盘分承鲜果与金币，红桌布和柜台加重底部。 |
| 03 / 4 | `capsule10k` | 成就 | 通过 | 一支青色金帽胶囊斜靠齿轮，中央有金色沙漏。 |
| 03 / 5 | `capsule100k` | 成就 | 通过 | 三支胶囊压在齿轮上，平放与斜置可分。 |
| 03 / 6 | `capsule1m` | 成就 | 通过 | 开口木机匣内有成排胶囊，前置一支与齿轮呼应。 |
| 03 / 7 | `surprise10` | 成就 | 通过 | 单红球以一根短索吊木匣，箱扣明显。 |
| 03 / 8 | `surprise100` | 成就 | 通过 | 红黄双球错落，各吊一个带扣木匣。 |
| 03 / 9 | `surprise500` | 成就 | 通过 | 红蓝黄三球和三只匣子分两层排列。 |
| 04 / 1 | `affinityAny5` | 成就 | 通过 | 单封信有心形印与一朵粉花，花叶沿右下展开。 |
| 04 / 2 | `affinityAny10` | 成就 | 通过 | 一束信由酒红缎带捆扎，三朵玫瑰衬心形封印。 |
| 04 / 3 | `affinityAll5` | 成就 | 通过 | 提篮有多色封信和粉花，篮柄包拢整组。 |
| 04 / 4 | `affinityAll10` | 成就 | 通过 | 金边箱盛多人来信，花簇与大红结分列前后。 |
| 04 / 5 | `daily7` | 成就 | 通过 | 台历有红顶与金环，右下三叶草，方格局限于纸面。 |
| 04 / 6 | `daily30` | 成就 | 通过 | 木座翻页历下放红笔和散页，立架可辨。 |
| 04 / 7 | `daily100` | 成就 | 通过 | 台历压住绿簿，右侧一把麦穗，书签露出。 |
| 04 / 8 | `daily365` | 成就 | 通过 | 小历立于三色厚本，左下怀表与红果形成重心。 |
| 04 / 9 | `fourSectorProduct` | 成就 | 通过 | 绳系木箱内麦穗、乳瓶、鱼、晶矿分居四处。 |
| 05 / 1 | `lineExpansion10` | 成就 | 通过 | 一个料斗、手摇齿轮、石磨与接料袋形成小型工位。 |
| 05 / 2 | `lineExpansion100` | 成就 | 通过 | 双斗双轮并置，右下落料槽通向袋口。 |
| 05 / 3 | `lineExpansion300` | 成就 | 通过 | 瓦顶水车坊，两条出料槽对准两只木箱。 |
| 05 / 4 | `lineExpansion600` | 成就 | 通过 | 扩大的多层工场，左侧水轮，右侧辊道上三箱并列。 |
| 05 / 5 | `orderPlans10` | 成就 | 通过 | 麦穗清单、红铅笔与齿轮，纸页几行笔画分离。 |
| 05 / 6 | `orderPlans100` | 成就 | 通过 | 双页夹单和双轮、包裹同组，页角书签清晰。 |
| 05 / 7 | `orderPlans500` | 成就 | 通过 | 两层单据架以色签分组，侧卷轴和前景包裹、齿轮并存。 |
| 05 / 8 | `dailyResearch` | 每日任务 | 通过 | 翻开的麦穗配方本配黄、蓝两瓶，书页与药液层次明显。 |
| 05 / 9 | `dailyUpgrade` | 每日任务 | 通过 | 半铺瓦屋架、木梯、木槌和板材呈施工中状态。 |
| 06 / 1 | `returnGifts10` | 成就 | 通过 | 绿花盒斜放金结盒盖，露出封信与小袋。 |
| 06 / 2 | `returnGifts100` | 成就 | 通过 | 藤篮内双色系口礼袋与回信，右沿有白花。 |
| 06 / 3 | `returnGifts365` | 成就 | 通过 | 铆钉大木箱装数件礼物，前沿有红印回信。 |
| 06 / 4 | `dailySell` | 每日任务 | 通过 | 麦穗和红苹果置木条箱，前斜靠两枚金币。 |
| 06 / 5 | `dailyMarket` | 每日任务 | 通过 | 天平两盘装苹果和钱币，底座旁有绿袋。 |
| 06 / 6 | `dailyCapsules` | 每日任务 | 通过 | 两支大小不同的青色胶囊斜置，金端帽与沙漏可辨。 |
| 06 / 7 | `dailyGift` | 每日任务 | 通过 | 闭合黄花盒上压红带与粉花，缎带横竖连续。 |
| 06 / 8 | `dailyReturn` | 每日任务 | 通过 | 蓝花盒打开，旁放金结盖，内有信、袋和衬纸。 |
| 06 / 9 | `dailySurprise` | 每日任务 | 通过 | 左上高光红球经短索吊金扣木匣，扣色与造型区别于成就单球。 |
| 06 / 10 | `firstMiningProcessing` | 矿业支线 | 通过 | 铁箍木桶盛蓝晶灰矿，锤斜搭桶沿，前方浅盘盛带蓝点矿粉。 |

## 复查证据

证据图仅本地保存。用 `node assets/source/ui-icons/export-card-v2.mjs --review` 重建。各组对照图首行以下沿用原画格序，`overview.png` 为 11 列、5 行的浅色底总览。重建后 SHA-256 有差异须按新图复审。映射、位置、底色或显示尺寸改变时重审卡片效果。

| 本地路径 | SHA-256 |
| --- | --- |
| `assets/source/ui-icons/reviews/card-v2/card-v2-01-88.png` | `c1dc0e2ba239218f5b346e848d188a058edf18435e24c9b5b98caf3b4e0e1d57` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-01-96.png` | `eb72d450e9355f97bd132a7c158d22486c898ac2dbc4dbeb37c8e2129d7ba07b` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-01-288.png` | `8c94d562a4e594fd2372e55ab0e9c5c4b53bc7382f9d827254f92cf0d1c4eb10` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-02-88.png` | `b8820f4d70dc2fdda9347387be4c2a9beaa312355662b945c521461953816f98` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-02-96.png` | `350466d771c285545619a8724e2a6f423ffccb17291a4e7af1197d23337f387d` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-02-288.png` | `69c4c2f45bfad1dcdb2f5df7c0d0917d37b555053f688da505206cec454be7c7` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-03-88.png` | `6dd70426568c39079c72fa95a1b1977aa61a532f00782233f0608d15a6f2a3d2` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-03-96.png` | `8100dcdff81d2698ee91d363f72907df58a3e17007eb9cf0ab7116e37422ba0e` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-03-288.png` | `1b0658cb1181838a889d8ebc7e9e9e9fe973acacca4dab5eae0b522aa69c8f65` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-04-88.png` | `b63a5ba9cca952cb230ba37786045e7fc525ca210eff22550ac49fd80e8bd0c0` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-04-96.png` | `d35533902ce4cbd6e403828c7e309f384d40484e12e4ead6ffc2a3e194579da4` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-04-288.png` | `bb06b6db0d316bb6add162532ea64c4bfa5d01fffabbc8d791327b14e21b4dc8` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-05-88.png` | `0fd9d93cf8a405fd6dc929a1b134400b75a98c28c3070f6e89db0d9ae179ebd0` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-05-96.png` | `bab9af469c11dbe6587fbbbc4b94eba25cab4d28b3939c52effd99d6882baabb` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-05-288.png` | `1191679ff10bbd15c38192b479fa7de55138a6ec184e7da8e4f29a1572b808a8` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-06-88.png` | `7f46145cbeb17b0448db98ec8d1e53f4a655a013cc1f54306c58e063c0b6a185` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-06-96.png` | `2e6b1039196eecc602020deaf1ef6ec390949c99a6ba872051932ca1336f30da` |
| `assets/source/ui-icons/reviews/card-v2/card-v2-06-288.png` | `05dc3a105731ff65d1c3414025ec495bef1778c7d24690baa1efa913beaf635c` |
| `assets/source/ui-icons/reviews/card-v2/overview.png` | `5dd6db816eb32944fbdd5e3597872f1f5e93eba778000766187ab0560d3c50bb` |
