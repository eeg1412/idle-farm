# 水果主题家具与内饰

用户要求：「增加水果主题的全类型家具 和 内饰　桃子 柠檬 西瓜」。

## 确定行为

1. 全部 25 个小类各新增 3 件，桃子、柠檬、西瓜各 1 件，共 75 件。家具目录由 264 件增至 339 件。
2. 地板、墙面、内门各新增 3 款，每种水果各 1 款，共 9 款，每类由 60 款增至 63 款。入口大门由房型决定，不变。
3. 新家具归入现有小类，不新增大类、小类、存档字段或界面。价格沿用现有区间。
4. 同一水果使用 [fruit-motifs.ts](../../src/harbor/interior/fruit-motifs.ts) 的同一套果皮、果肉、果核、叶片与图案。
5. 需要被庄园主、管理员或机器人使用的家具，接入现有使用流程。

## 目录与造型（75 件）

占地以格计，1 格为 2 个单位。「功能参照」为同类现有家具。座位、操作面、活动零件的名称与坐标同功能参照，水果造型只加在不影响使用的位置。

| 房间 | ID | 名称 | 小类／占地 | 功能参照 | 造型要点 |
| --- | --- | --- | --- | --- | --- |
| 厨房 | `kcPeachStove` | 桃子灶台 | `kitchenCounter` 2×1 | `kcGasStove` | 桃粉柜身，柜门为整颗桃子，后挡板两片绿叶，右侧台面桃子果酱罐，左侧灶眼上炖锅 |
| 厨房 | `kcLemonBench` | 柠檬揉面台 | `kitchenCounter` 2×1 | `kcBakeryBench` | 明黄柜身，柜门柠檬切片，台面柠檬挞、榨汁碗与擀面杖 |
| 厨房 | `kcMelonIsland` | 西瓜岛台 | `kitchenCounter` 2×2 | `kcMarbleIsland` | 岛台为条纹瓜皮，台面一圈瓜皮边与浅色台面，凳面为西瓜切面，一端摆切开的西瓜 |
| 厨房 | `kdPeachTable` | 桃子餐桌 | `kitchenDining` 2×2 | `kdRabbitTable` | 奶白方桌嵌桃花，桌沿桃粉，4 把桃形椅背带绿叶的椅子 |
| 厨房 | `kdLemonTable` | 柠檬餐桌 | `kitchenDining` 2×2 | `kdHamsterTable` | 圆桌面为柠檬切片，绿色枝干桌腿，4 把柠檬片椅背 |
| 厨房 | `kdMelonTable` | 西瓜长餐桌 | `kitchenDining` 3×2 | `kdLongFarm` | 长桌面为剖开的西瓜，桌沿瓜皮条纹，长凳为西瓜切块，两端扶手椅椅背为瓜瓣 |
| 厨房 | `kaPeachFridge` | 桃子冰箱 | `kitchenAppliance` 1×1 | `kaCatFridge` | 双门冰箱，上门整颗桃子，顶上叶片与果梗，把手为枝条，下门桃花 |
| 厨房 | `kaLemonJuicer` | 柠檬榨汁机 | `kitchenAppliance` 1×1 | `kaCoffeeBar` | 立柜上放榨汁机，顶上柠檬斗，出汁口接玻璃杯，柜身柠檬切片，旁边一篮柠檬 |
| 厨房 | `kaMelonIce` | 西瓜冰沙机 | `kitchenAppliance` 1×1 | `kaWaterStation` | 瓜皮条纹机身，透明桶内红色冰沙，出口下方杯子，顶上西瓜角 |
| 厨房 | `klPeachCeiling` | 桃子吸顶灯 | `kitchenLighting` 2×1 吸顶 带灯 | `klRabbitCeiling` | 桃形发光灯罩，两侧大叶片平伸 |
| 厨房 | `klLemonSconce` | 柠檬壁灯 | `kitchenLighting` 1×1 墙面 带灯 | `klCatSconce` | 发光柠檬切片，枝条托座与绿叶 |
| 厨房 | `klMelonFloor` | 西瓜落地灯 | `kitchenLighting` 1×1 带灯 | `klDogFloor` | 整颗西瓜底座，藤蔓灯杆，半瓜形发光灯罩 |
| 卧室 | `bbPeachDouble` | 桃子双人床 | `bedroomBed` 2×2 | `bbRabbitDouble` | 床头板为大桃子与绿叶，桃粉被子绣桃花 |
| 卧室 | `bbLemonSingle` | 柠檬单人床 | `bedroomBed` 1×2 | `bbDogSingle` | 床头板为柠檬切片，明黄被子，柠檬抱枕 |
| 卧室 | `bbMelonNest` | 西瓜窝床 | `bedroomBed` 2×2 | `bbHamsterNest` | 剖开的西瓜：条纹瓜皮围边、浅色瓜白、红色被子带瓜子，西瓜角床头 |
| 卧室 | `bwPeachWardrobe` | 桃子衣柜 | `bedroomWardrobe` 2×1 | `bwRabbitWardrobe` | 双门合成一颗桃子，中缝为果沟，顶上叶片，叶形把手 |
| 卧室 | `bwLemonWardrobe` | 柠檬衣柜 | `bedroomWardrobe` 2×1 | `bwHamsterWardrobe` | 明黄柜身，双门各一片柠檬切片，顶上绿叶檐口，下方抽屉 |
| 卧室 | `bwMelonWardrobe` | 西瓜衣柜 | `bedroomWardrobe` 2×1 | `bwCatWardrobe` | 瓜皮条纹柜身，双门为红瓤与瓜子，瓜白门框 |
| 卧室 | `bvPeachVanity` | 桃子梳妆台 | `bedroomVanity` 2×1 带灯 | `bvCatVanity` | 桃形镜框带灯边与叶片，抽屉桃花，桃子凳 |
| 卧室 | `bvLemonStand` | 柠檬床头柜 | `bedroomVanity` 1×1 带灯 | `bvHamsterStand` | 柠檬形床头柜，抽屉在中部，台面柠檬小灯 |
| 卧室 | `bvMelonDresser` | 西瓜斗柜 | `bedroomVanity` 2×1 | `bvSheepDresser` | 瓜皮条纹柜身，抽屉面红瓤带瓜子，台面西瓜摆件 |
| 卧室 | `blPeachNight` | 桃子小夜灯 | `bedroomLighting` 1×1 带灯 | `blHamsterNut` | 圆矮桌上一颗发光桃子，绿叶托 |
| 卧室 | `blLemonFloor` | 柠檬落地灯 | `bedroomLighting` 1×1 带灯 | `blCatFloor` | 树枝灯杆，顶端发光柠檬灯罩，底座柠檬切片与叶片 |
| 卧室 | `blMelonCeiling` | 西瓜吸顶灯 | `bedroomLighting` 2×2 吸顶 带灯 | `blSheepCeiling` | 朝下的发光西瓜切面，瓜皮外圈，瓜子，四周叶片 |
| 客厅 | `lsPeachChair` | 桃子单人椅 | `livingSofa` 1×1 | `lsRabbitChair` | 桃形靠背与绿叶，圆滚扶手 |
| 客厅 | `lsLemonSofa` | 柠檬沙发 | `livingSofa` 2×1 | `lsCreamLoveseat` | 明黄双人沙发，扶手前端柠檬切片，靠背顶绿叶，柠檬抱枕 |
| 客厅 | `lsMelonSofa` | 西瓜沙发 | `livingSofa` 3×1 | `lsCaramelLeather` | 剖开的西瓜：瓜皮靠背外壳、瓜白边、红坐垫，靠背瓜子 |
| 客厅 | `ltPeachTable` | 桃子茶几 | `livingTableTv` 2×1 | `ltMarbleOval` | 椭圆桌面为剖开的桃子带果核，枝条桌腿，桌面茶具 |
| 客厅 | `ltLemonVinyl` | 柠檬唱片柜 | `livingTableTv` 2×1 | `ltVinylConsole` | 柜门柠檬切片，两只音箱明黄并带绿叶，唱盘底座为柠檬色 |
| 客厅 | `ltMelonTv` | 西瓜电视柜 | `livingTableTv` 2×1 | `ltMinimalTv` | 瓜皮条纹柜身，柜门西瓜切面，电视上框绿藤与西瓜角 |
| 客厅 | `ldPeachTree` | 桃树盆栽 | `livingDecor` 1×1 | `ldFiddleFig` | 花盆里的小桃树，桃花与桃子 |
| 客厅 | `ldLemonStand` | 柠檬水小摊 | `livingDecor` 1×1 | `ldDogHouse` | 条纹遮阳棚小摊，柠檬水桶、杯子与柠檬切片招牌 |
| 客厅 | `ldMelonRug` | 西瓜地毯 | `livingDecor` 2×2 地面 | `ldSheepRug` | 圆形西瓜切面，瓜皮条纹外圈，总高不超过 0.07 |
| 客厅 | `llPeachBranch` | 桃枝落地灯 | `livingLighting` 1×1 带灯 | `llHamsterSun` | 桃枝灯杆挂两颗发光桃子，桃花与叶片 |
| 客厅 | `llLemonCeiling` | 柠檬吸顶灯 | `livingLighting` 2×2 吸顶 带灯 | `llSheepCeiling` | 一圈朝下的发光柠檬切片，中央绿叶 |
| 客厅 | `llMelonWall` | 西瓜壁灯 | `livingLighting` 2×1 墙面 带灯 | `llRabbitWall` | 半圆形发光大西瓜片，瓜皮在下缘，两侧藤叶 |
| 浴室 | `btPeachTub` | 桃子浴缸 | `bathroomTub` 2×1 | `btFreeTub` | 桃形椭圆浴缸，外壁果沟，一端叶片与果梗，水面桃花 |
| 浴室 | `btLemonShower` | 柠檬淋浴房 | `bathroomTub` 2×2 | `btGlassShower` | 玻璃隔间明黄边框，柠檬切片花洒与底盘，顶框绿叶 |
| 浴室 | `btMelonTub` | 西瓜浴缸 | `bathroomTub` 2×2 | `btSpaJacuzzi` | 半个西瓜的圆浴缸：条纹瓜皮外壁、瓜白缸沿、红色内壁带瓜子，水面橡皮鸭 |
| 浴室 | `bnPeachVanity` | 桃子洗手台 | `bathroomVanity` 2×1 带灯 | `bnRabbitVanity` | 桃形镜框带灯边与叶片，柜门桃子，台盆桃粉 |
| 浴室 | `bnLemonSink` | 柠檬洗手台 | `bathroomVanity` 1×1 | `bnPedestalSink` | 半颗柠檬为台盆，枝干立柱，柠檬切片小镜 |
| 浴室 | `bnMelonVanity` | 西瓜洗手台 | `bathroomVanity` 2×1 | `bnDogVanity` | 瓜皮条纹柜身，柜门红瓤瓜子，西瓜切面镜框，瓜子图案毛巾 |
| 浴室 | `btlPeachCeiling` | 桃子浴室灯 | `bathroomLighting` 1×1 吸顶 带灯 | `btlSheepBubble` | 朝下的发光圆桃，果沟与两片叶 |
| 浴室 | `btlLemonMirror` | 柠檬镜前灯 | `bathroomLighting` 2×1 墙面 带灯 | `btlDogMirror` | 横杆上三片发光柠檬切片，枝叶点缀 |
| 浴室 | `btlMelonSconce` | 西瓜浴室灯 | `bathroomLighting` 1×1 墙面 带灯 | `btlCatSconce` | 发光西瓜角，瓜皮朝下，藤蔓托座 |
| 厕所 | `tfPeachToilet` | 桃子马桶 | `toiletFixture` 1×1 | `tfClassicWhite` | 水箱为桃子与叶片，桶盖桃花，桃粉座圈 |
| 厕所 | `tfLemonToilet` | 柠檬马桶 | `toiletFixture` 1×1 | `tfClassicWhite` | 水箱柠檬切片，桶盖明黄，叶形冲水杆 |
| 厕所 | `tfMelonToilet` | 西瓜马桶 | `toiletFixture` 1×1 | `tfCreamRound` | 条纹瓜皮桶身，桶盖西瓜切面，水箱瓜藤 |
| 厕所 | `tsPeachHamper` | 桃子洗衣篮 | `toiletStorage` 1×1 | `tsLaundryHamper` | 圆滚桃子篮身带果沟，叶片提手，露出毛巾 |
| 厕所 | `tsLemonRack` | 柠檬置物架 | `toiletStorage` 1×1 | `tsSlimRack` | 三层窄架，柠檬切片顶牌，层板明黄，毛巾、纸卷与柠檬香薰 |
| 厕所 | `tsMelonCabinet` | 西瓜吊柜 | `toiletStorage` 1×1 墙面 | `tsMirrorWallCab` | 瓜皮外框镜柜，下缘西瓜角，毛巾杆 |
| 厕所 | `tlPeachNight` | 桃子壁灯 | `toiletLighting` 1×1 墙面 带灯 | `tlCatNight` | 发光桃子挂在枝条上，两片叶 |
| 厕所 | `tlLemonLantern` | 柠檬提灯 | `toiletLighting` 1×1 带灯 | `tlDogLantern` | 细灯杆挂发光柠檬提灯，底座柠檬切片 |
| 厕所 | `tlMelonCeiling` | 西瓜顶灯 | `toiletLighting` 1×1 吸顶 带灯 | `tlSheepCeiling` | 小圆形发光西瓜切面，瓜皮外圈 |
| 书房 | `sdPeachDesk` | 桃子书桌 | `studyDesk` 2×1 带灯 | `sdCatDesk` | 桃粉桌面，抽屉桃花，桃子台灯，桃形椅背 |
| 书房 | `sdLemonDesk` | 柠檬书桌 | `studyDesk` 2×1 带灯 | `sdDogDesk` | 明黄桌沿，柠檬切片抽屉柜，柠檬片台灯，配椅子 |
| 书房 | `sdMelonDesk` | 西瓜书桌 | `studyDesk` 2×1 | `sdRabbitDesk` | 桌面半圆西瓜切面垫板，瓜皮条纹侧板，西瓜角书立，配椅子 |
| 书房 | `sbPeachShelf` | 桃子书架 | `studyBookcase` 1×1 | `sbHamsterShelf` | 桃形顶板与叶片，三层书，桃子书挡 |
| 书房 | `sbLemonBookcase` | 柠檬书柜 | `studyBookcase` 2×1 | `sbCatShelf` | 明黄柜身，柠檬切片顶饰与绿叶檐口，三层书与柠檬摆件 |
| 书房 | `sbMelonBookcase` | 西瓜书柜 | `studyBookcase` 2×1 | `sbDogBookcase` | 西瓜角形阶梯顶，红瓤背板带瓜子，瓜皮底座，三层书 |
| 书房 | `slPeachReading` | 桃子阅读灯 | `studyLighting` 1×1 带灯 | `slDogReading` | 枝条弯成灯臂，半颗桃子为发光灯罩，底座桃子 |
| 书房 | `slLemonCeiling` | 柠檬顶灯 | `studyLighting` 2×2 吸顶 带灯 | `slRabbitCeiling` | 一片朝下的发光大柠檬切片，绿叶围边 |
| 书房 | `slMelonWall` | 西瓜画灯 | `studyLighting` 2×1 墙面 带灯 | `slCatWall` | 西瓜静物画，上方瓜皮条纹灯罩与发光灯条 |
| 兴趣房 | `hmPeachPiano` | 桃子钢琴 | `hobbyMusicArt` 2×1 | `hmUprightPiano` | 桃粉立式钢琴，面板大桃子与叶片，琴凳桃花 |
| 兴趣房 | `hmLemonEasel` | 柠檬画架 | `hobbyMusicArt` 1×1 | `hmArtEasel` | 画布为柠檬静物，画架顶柠檬切片，绿叶 |
| 兴趣房 | `hmMelonPottery` | 西瓜陶艺台 | `hobbyMusicArt` 1×1 | `hmPotteryWheel` | 台座半个西瓜，凳面西瓜切面，旁边西瓜纹陶罐 |
| 兴趣房 | `hgPeachArcade` | 桃子游戏机 | `hobbyGameMedia` 1×1 带灯 | `hgRetroArcade` | 桃粉机身，顶牌桃子与叶片，屏幕接桃子画面 |
| 兴趣房 | `hgLemonBar` | 柠檬小吧台 | `hobbyGameMedia` 2×1 带灯 | `hgMiniBar` | 吧台正面柠檬切片，柠檬水桶，柠檬片吧凳 |
| 兴趣房 | `hgMelonPool` | 西瓜台球桌 | `hobbyGameMedia` 3×2 | `hgPoolTable` | 红瓤台面，瓜白库边，瓜皮条纹桌身与桌腿 |
| 兴趣房 | `hcPeachBike` | 桃子动感单车 | `hobbyCraftSport` 1×1 | `hcSpinBike` | 桃粉车身，飞轮外壳为桃子，车头叶片 |
| 兴趣房 | `hcLemonSewing` | 柠檬缝纫台 | `hobbyCraftSport` 2×1 带灯 | `hcSewingBench` | 明黄台面与缝纫机，抽屉柠檬切片，柠檬图案布料，柠檬针插 |
| 兴趣房 | `hcMelonTreadmill` | 西瓜跑步机 | `hobbyCraftSport` 2×1 | `hcTreadmill` | 瓜皮条纹侧轨，红色跑带边，仪表台西瓜角 |
| 兴趣房 | `hlPeachCeiling` | 桃花光环灯 | `hobbyLighting` 2×2 吸顶 带灯 | `hlSheepCeiling` | 五片发光桃花瓣，中央桃子 |
| 兴趣房 | `hlLemonNeon` | 柠檬霓虹灯 | `hobbyLighting` 2×1 墙面 带灯 | `hlCatNeon` | 深色背板，柠檬切片轮廓灯管与叶片灯管 |
| 兴趣房 | `hlMelonLava` | 西瓜熔岩灯 | `hobbyLighting` 1×1 带灯 | `hlHamsterLava` | 半瓜底座，瓶内红色发光熔岩与瓜子，瓜皮瓶盖 |

## 地板、墙面与内门（9 款）

追加在各类目录末尾。抽屉卡片、试用、解锁、撤销与应用沿用现有流程。

| 类别 | ID | 名称 | 装饰贝 | 造型要点 |
| --- | --- | --- | --- | --- |
| 地板 | `peachBlossomTile` | 桃子桃花砖 | 500 | 珊瑚底，桃子与桃花，奶白砖上有小桃子 |
| 地板 | `lemonSliceTile` | 柠檬切片砖 | 500 | 青柠底，柠檬切片与整颗柠檬，奶白砖上有叶片 |
| 地板 | `melonSeedTile` | 西瓜瓜子砖 | 500 | 深绿底，西瓜角与西瓜切面，绿砖上有瓜皮条纹 |
| 墙面 | `peachBlossomWall` | 桃子桃花墙 | 500 | 上部桃子，墙裙为桃花与枝条 |
| 墙面 | `lemonSliceWall` | 柠檬切片墙 | 500 | 上部柠檬切片，墙裙为整颗柠檬 |
| 墙面 | `melonStripeWall` | 西瓜条纹墙 | 500 | 上部瓜皮条纹，墙裙为瓜白与红瓤瓜子 |
| 内门 | `peachDoor` | 桃子门 | 450 | 一颗大桃子，下方桃花 |
| 内门 | `lemonDoor` | 柠檬门 | 450 | 大片柠檬切片，下方整颗柠檬 |
| 内门 | `melonDoor` | 西瓜冰棒门 | 450 | 西瓜冰棒 |

- 半墙只保留墙裙，墙裙图案单独成景。
- 图案核对：9 款中，同一层级的不同色零件重叠 0 处，全部零件位于饰面范围内。
- 每格零件数：地板 26–32，墙面 25–30，内门 20–25。

## 使用流程

使用位、动作、座椅位移、双人使用与交谈在 `owner-use.ts` 的 `SAME_USE` 登记，全部沿用功能参照。

| ID | 其余登记位置 |
| --- | --- |
| `bbPeachDouble`、`bbLemonSingle`、`bbMelonNest` | `owner-actor.ts` 的 `BED_SLEEP_SPECS` |
| `kdPeachTable`、`kdLemonTable`、`kdMelonTable` | `kitchen-spots.ts` 的 `DINING`、`furniture-part1.ts` 的 `tableTops` |
| `kcPeachStove` | `kitchen-spots.ts` 的 `COOKING`（炖煮）、`meal-service.ts` 的 `FIRE`、`LID_ASIDE` |
| `kcLemonBench` | `COOKING`（揉面）、`TAKEN_TOOL` |
| `kcMelonIsland` | `COOKING`（切菜，机器人站在背面）、`CHOPPING` |
| `ltMelonTv` | `tv-screen.ts` 的 `TV_SCREENS` |
| `ldPeachTree` | `potted-light.ts` 的叶底夜光 |
| 冰箱、唱片柜、电视柜、地毯、桃树、岛台、台球桌、单车、跑步机 | `robot-interactions.ts` 的 `ID_INTERACTION_OVERRIDES` |

## 冻结接口

- `kdPeachTable`：座面高 1.06，桌面高 1.64，托盘下方的嵌花不高于 1.66。椅子零件与转轴同 `kdRabbitTable`。
- `kdLemonTable`：座面高 1.04，桌面高 1.60，托盘下方的嵌片不高于 1.62。椅子零件与转轴同 `kdHamsterTable`。
- `kdMelonTable`：长凳座面高 1.00，桌面高与 `kdLongFarm` 相同，四个托盘位置（x = ±0.96，z = ±0.58，宽 0.84，深 0.56）没有高出桌面的零件。
- 有手持道具的家具（画架的画笔与调色盘、吧台的两只杯子、台球桌的球杆），活动零件的外形、颜色与功能参照完全相同，因为人物手中的道具使用同一外形。
- 其余活动零件的名称、转轴、尺寸与静止位置同功能参照，颜色可以更换。

## 状态

已实装 75 件家具与 9 款饰面。项目经理核对结果：

1. 共面扫描：339 件家具 0 对。
2. 几何核对：75 件的占地、贴墙净空、吸顶高度、地毯高度、总高与发光件符合规范。
3. 原有 264 件家具的零件与修改前逐件一致。
4. 需要被使用的家具，活动零件的名称、转轴与选项同功能参照。
5. 零件数为 31–207，超过 75 的有 25 件，最多的是 `kdMelonTable`（207，含椅子与餐具）。

未验证：渲染外观、编译、类型检查、测试、实机运行与帧率。译名未经母语者确认。
