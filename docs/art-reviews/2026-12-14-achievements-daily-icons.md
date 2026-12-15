# 成就、每日任务与支线任务图标审阅

2026-12-14 · T6 第二阶段。按[式样书 §10](../tasks/2026-12-14-daily-tasks-achievements.md#10-图标素材)及本轮更正，审阅成就入口 1 枚、新增成就 42 枚、每日任务 11 枚、全清奖励 1 枚、支线任务 9 枚。原有迁移成就不在本次审图范围。逐格坐标、用途、文件路径和版本见[证据清单](2026-12-14-achievements-daily-icons.json)。

**结论**　64 枚图标各有独立构图，现用原图与静态成品通过。T6-01 已修复并复查。未验证游戏运行和真实循环体验，用户认可待确认。

## 成就入口与每日任务 dailySurprise

内置绘图按[提示词](../../assets/source/ui-icons/achievements-daily-prompt.txt)生成[初稿](../../assets/source/ui-icons/raw/objectives-entry-original.png)，T5 用 sharp 清零下排透明噪点，得到[透明原图](../../assets/source/ui-icons/raw/achievements-daily.png)，1254×1254，2×2 等分。已查看原图、原尺寸奶油底合成、[菜单图标表](../../assets/source/ui-icons/menu-entries.png)与[庄园红气球木匣](../../public/art/estate/surprise-balloon-red.webp)。上排两格轮廓完整、彼此分离，无背板、文字、投影或地面。深棕色阶梯轮廓和分块明暗与菜单参考一致。

| 发布键 | 原图上排画面 | PNG 与 WebP 静态成品 |
| --- | --- | --- |
| `menu-achievements` | 左格通过。金杯正面有五角星浮雕，左上高光、对称双耳、短柄与深木方座清楚，红绶带两尾完整。 | [PNG](../../assets/source/ui-icons/menu-achievements.png) 与 [WebP](../../public/ui-icons/menu-achievements.webp) 通过。可见边界 81×88，左上角 (7,4)。27、32 像素下双耳孔仍透底，短柄隔开杯身和木座，外形与圆币可辨。96 像素下星角、绶带与杯沿完整。 |
| `task-surprise` | 右格通过。暖红圆气球右上有一簇高光，底结接垂直麻绳。木匣略俯视，明暗木板与中央铜扣可辨。 | [PNG](../../assets/source/ui-icons/task-surprise.png) 与 [WebP](../../public/ui-icons/task-surprise.webp) 通过。可见边界 52×88，左上角 (22,4)。27、32 像素下红球和木匣仍由短绳相连，铜扣细节缩为亮点。96 像素下扣眼、箱盖和包角分明。 |

[导出脚本](../../assets/source/ui-icons/export-achievements-daily.mjs)取上排两格，以 Alpha ≥ 16 界定前景，外扩 2 原像素，Alpha < 12 清零。最近邻等比缩入 88×88，居中放入 96×96 透明画布。WebP 导出参数为质量 70、Alpha 质量 100、effort 6。已查看四份成品及三档奶油底并列图，并按最近邻放大观察边缘，未见可见底色或邻格残片。上排对照任务板、图鉴和金币，下排对照订单箱与行情箭头。

实机菜单 32 逻辑像素与每日任务卡 `ratio: 0.32` 下的实际显示、加载和裁切均未验证。静态对照图只代表所列尺寸。

## 另外 62 枚图标

按[原图清单和提示词](../../assets/source/ui-icons/objectives.json)逐格审阅七张 1254×1254 透明原图。每张各三行三列，坐标从 1 计。原图中的物件彼此分离，未见文字、背板、网格或可见底色。第六张右下格无可见图案，含极低透明度的散点，清单标为 `null`，未导出。下表记录原图主体，逐一与成品比对后均予保留。

| 图号 · 行 | 左 | 中 | 右 |
| --- | --- | --- | --- |
| [objectives-01](../../assets/source/ui-icons/raw/objectives-01.png) · 1 | `orders10` 红蜡封信 | `orders100` 绿绳扎起多页订单 | `orders500` 货箱装卷轴、信件和包裹 |
| 01 · 2 | `orders2000` 车顶负载包裹的红色邮车 | `challenge5` 牛皮纸包裹正面挂星章 | `challenge20` 带翅膀的银箱嵌蓝星 |
| 01 · 3 | `challenge50` 皇冠宝匣中有红星 | `dailyOrders` 白鸽衔红带卷轴 | `bonus` 紫盒开盖飞出三颗金星 |
| [objectives-02](../../assets/source/ui-icons/raw/objectives-02.png) · 1 | `expedition1` 系带皮靴旁有草芽 | `expedition10` 卷毯与绳索固定在绿背包上 | `expedition50` 驮行囊的长耳驴 |
| 02 · 2 | `expedition200` 海浪上的帆船配卷轴 | `merchant10` 皮囊内盛金币 | `merchant100` 扁担左右各挂一篮蔬果 |
| 02 · 3 | `merchant500` 条纹棚顶商车挂灯与织物 | `dailyMerchant` 天平两端分置苹果和金币 | `dailyExpedition` 路线图叠蓝镜片望远镜 |
| [objectives-03](../../assets/source/ui-icons/raw/objectives-03.png) · 1 | `marketSale10` 红苹果配金币与绿箭头 | `marketSale100` 橙子篮后排列增高的币堆 | `marketSale500` 市场屋顶配金色升势箭头 |
| 03 · 2 | `capsule10k` 竖直青胶囊下方散落方块 | `capsule100k` 蓝袋装双胶囊 | `capsule1m` 齿轮和胶囊环绕沙漏 |
| 03 · 3 | `surprise10` 双色气球悬挂木匣 | `surprise100` 三色气球吊着溢出金币的提篮 | `surprise500` 红金热气球下挂锁扣宝箱 |
| [objectives-04](../../assets/source/ui-icons/raw/objectives-04.png) · 1 | `affinityAny5` 粉色爱心从信封中探出 | `affinityAny10` 金色叶冠环抱切面红心 | `affinityAll5` 三人围着一颗红心 |
| 04 · 2 | `affinityAll10` 花环内双手相连成环 | `daily7` 红头挂历带绿勾 | `daily30` 蓝色台历有金色太阳 |
| 04 · 3 | `daily100` 勾选旗帜立于多页日历上 | `daily365` 四季徽章中心有勾 | `fourSectorProduct` 红结木箱内有麦穗、鸡蛋、鱼和紫晶 |
| [objectives-05](../../assets/source/ui-icons/raw/objectives-05.png) · 1 | `lineExpansion10` 齿轮内生绿芽 | `lineExpansion100` 风车前有两枚大小齿轮 | `lineExpansion300` 水车连接亮炉红顶工房 |
| 05 · 2 | `lineExpansion600` 双烟囱厂房前有传送带和货箱 | `orderPlans10` 蓝图上有分支与铅笔 | `orderPlans100` 摊开的书上有流程图和齿轮 |
| 05 · 3 | `orderPlans500` 彩色路标旁堆卷轴，桌前有齿轮 | `dailyResearch` 烧瓶置于紫书之上 | `dailyUpgrade` 木槌与扳手交叠，前有绿箭头 |
| [objectives-06](../../assets/source/ui-icons/raw/objectives-06.png) · 1 | `returnGifts10` 蓝色礼袋挂心形标签 | `returnGifts100` 花篮内有多色礼盒 | `returnGifts365` 心形皇冠覆于礼盒堆上 |
| 06 · 2 | `dailySell` 木箱倒出金币 | `dailyMarket` 金币前叠绿色折线上升箭头 | `dailyCapsules` 开启的胶囊倒出金沙 |
| 06 · 3 | `dailyGift` 手托红结礼盒 | `dailyReturn` 伞降紫色礼盒 | 空格，未导出 |
| [objectives-07](../../assets/source/ui-icons/raw/objectives-07.png) · 1 | `orderPlan` 彩条清单夹板配齿轮 | `firstChallenge` 红旗插在封蜡包裹上 | `firstExpedition` 指南针叠路线图 |
| 07 · 2 | `merchantTrade` 两手交换梨与金币 | `marketSale` 红果篮挂涨价标签 | `firstGift` 牛皮纸包粉花扎绿结 |
| 07 · 3 | `firstReturnGift` 蓝盒开启露出心形礼物 | `firstCapsule` 叶片衬托带沙漏的青色胶囊 | `firstSurprise` 红气球旁是装满金币的开盖木箱 |

### 导出与缩小显示

[导出脚本](../../assets/source/ui-icons/export-objectives.mjs)以 Alpha ≥ 16 定位主体，按八邻域追踪 Alpha ≥ 12 的连通区域并归格。外扩 2 原像素后最近邻等比缩入 88×88，居中放入 96×96 透明画布。WebP 参数与入口图标相同。62 份 [PNG](../../assets/source/ui-icons/objectives/) 与 62 份 [WebP](../../public/ui-icons/objectives/) 均为 96×96。查阅 PNG 并列图以及各组 WebP 奶油底对照图后，未见切边、串格或不应存在的碎片。

- **32 像素**　第四列从上到下为任务板、订单箱、图鉴。新图深棕阶梯轮廓、暖色高光和色块层次与这三枚图标协调。三人头像的五官和四季徽章的小纹样简化，仍能读出人群、红心及彩色徽章。单球吊匣、双球吊匣、三球吊篮、热气球和开箱的外形可区分。
- **96 像素**　任务板、订单箱、图鉴同列参照。检查帆船旗尖、驴尾、水轮、交叉工具和地图边缘，外形均完整。胶囊的青金配色与[时间胶囊](../../public/wiki/icons/time-capsule.webp)一致。青色方块、金币和烧瓶气泡各有对应主体。
- **288 像素**　只放大新图观察边缘。气球吊绳、书页、车轮与轮廓转角清楚，未见邻格残留和可见光晕。

### 体验边界

静态图能区分主题和等级构图。具体数量门槛需结合界面文字读取。未在游戏中验证各 ID 的实际绑定、缩放与遮挡、状态切换、奖励领取或连续游玩体验。

## 退回单 T6-01

- **初稿不合格退回** · T5 原图 `assets/source/ui-icons/raw/achievements-daily.png`，SHA-256 `7b4d75d5fa60fb7d204ebacb763a3664a8fdf632c906588d54b000bdf52983e9`。§10 要求下排两格全透明。
- 下排 y=627–1253（从 0 计）有 132 个像素 Alpha 为 1/255，左格 100 个，右格 32 个，其余 786126 个为 0。奶油底未见图案，导出只消费上排，该问题仅涉及原图空格。
- **复查通过**。现用原图下排 786258 个像素 Alpha 全为 0。初稿与现用原图上排的 RGBA8 像素哈希一致。复看修订原图、原尺寸合成、两份 PNG、两份 WebP 和三档并列图，成品及三档并列图的文件哈希均未改变。新旧证据见清单。

## 本地证据

证据图仅本地保存。入口和每日气球木匣可用 `node assets/source/ui-icons/export-achievements-daily.mjs --review` 重建，七组扩展图可用 `node assets/source/ui-icons/export-objectives.mjs --review` 重建。哈希变化须按新版本复查。

| 本地路径 | SHA-256 |
| --- | --- |
| `assets/source/ui-icons/reviews/achievements-daily/comparison-27.png` | `3c1dd4cabe6b5af1d6aeb8ab89d0723286d24170c8c3eb1ae2eff14496c77e99` |
| `assets/source/ui-icons/reviews/achievements-daily/comparison-32.png` | `834d5489b278a3b10d5e22c5175afaa248965abf92b0359b26ac42465614071a` |
| `assets/source/ui-icons/reviews/achievements-daily/comparison-96.png` | `ed97a86df8882ba7f0cbb5eee6c7861b26f422513084aaabca963c2690d68d54` |
| `assets/source/ui-icons/reviews/achievements-daily/original.png` | `eebd9ef2e78cf75e947008cf130a9e37403ab21360f158c8cc548dc47ed5e716` |
| `assets/source/ui-icons/reviews/objectives/objectives-01-288.png` | `06212d4da79c2637bad31961151f7e2c9d3fe0ce6e5e5211ef7ed581f6a51edc` |
| `assets/source/ui-icons/reviews/objectives/objectives-01-32.png` | `93c1656b92c29bfbfb5c9b0798d20b8f6c832aadeaa512fdd7ab820741eeb1c8` |
| `assets/source/ui-icons/reviews/objectives/objectives-01-96.png` | `cfc53aab43dee92aed5a33c4240d3bc612e8ef514cc7327b82f0807aa052d2c9` |
| `assets/source/ui-icons/reviews/objectives/objectives-02-288.png` | `c37c281eae2ee4dc7f54b40e805f7362a94772a22f2a19c1bb581705376e8ea8` |
| `assets/source/ui-icons/reviews/objectives/objectives-02-32.png` | `f5f064f13c811e5b730bf95c3cec7916d6520021147cb86044361d57607725aa` |
| `assets/source/ui-icons/reviews/objectives/objectives-02-96.png` | `1f8afaaed40e797ecb56c0bc55213c24bcdb89129a0aaa5bd49fecda01e0a72c` |
| `assets/source/ui-icons/reviews/objectives/objectives-03-288.png` | `be4a761c25cfb02555243d97a2d8d34554bd01e573f91817d72441674924fc65` |
| `assets/source/ui-icons/reviews/objectives/objectives-03-32.png` | `06c10e3383a6f5ec08b8f860ea785a4636cdfdb1cd6280564acf04859166ee85` |
| `assets/source/ui-icons/reviews/objectives/objectives-03-96.png` | `9ab68e31a00bfdc86305c42343e528711a3c3fe2c8c50ba173998442753b9045` |
| `assets/source/ui-icons/reviews/objectives/objectives-04-288.png` | `2a9cdc31d617f476b9ee56ac18ddedf7b35f11861d1c6932b33004097201f7bc` |
| `assets/source/ui-icons/reviews/objectives/objectives-04-32.png` | `a4884d4728e28c766f61527757db7b73b7283caebcbfe591dc752fd29391d271` |
| `assets/source/ui-icons/reviews/objectives/objectives-04-96.png` | `accf7214e4b2cc8d0f93af2a93bea73c185cc658f6d15c87376bd083cac87b65` |
| `assets/source/ui-icons/reviews/objectives/objectives-05-288.png` | `579261dfe32bbacee7938ae277c64d71abc9e44798ae249a545e7912c5b9491a` |
| `assets/source/ui-icons/reviews/objectives/objectives-05-32.png` | `39f821207fb20fd7e97174950175321b06fa2a40c389b63c8d52fd6eba5b2c08` |
| `assets/source/ui-icons/reviews/objectives/objectives-05-96.png` | `c681f425a0f0fd9ce3244ab7fb1188e9ee3003c1820eeec1714706e163b18273` |
| `assets/source/ui-icons/reviews/objectives/objectives-06-288.png` | `cfe1934722d62644c1ab88127f46d56c515a7fba96ee9aab7a5d32620c9c8d17` |
| `assets/source/ui-icons/reviews/objectives/objectives-06-32.png` | `d7b55f4792c492ab71f59d060d98ac72b1538e5cf27543b0123d3e755e2228cb` |
| `assets/source/ui-icons/reviews/objectives/objectives-06-96.png` | `3a01c0b780666a9a7656cbf7232e48824c04bc2c3381138101079952c831182d` |
| `assets/source/ui-icons/reviews/objectives/objectives-07-288.png` | `baecd65aaf27dda82c89836fdcb9b5bd59aa468ef9a5c63bc7343d3040ed3b2a` |
| `assets/source/ui-icons/reviews/objectives/objectives-07-32.png` | `4f835737237eb3349b0432b3db59026442fae60a4dee918bb332743f079f962e` |
| `assets/source/ui-icons/reviews/objectives/objectives-07-96.png` | `5b677b1ae595231f12616738bc9d3d34ba33b0addabdebe4163276e531ff06da` |
