# 动物主题家具

用户要求：「给每种房间类型增加 猫猫、狗狗、仓鼠、绵羊、兔兔 主题的家具。」「不止，每种房间内的所有小类型都要有。」

## 确定行为

1. 全部 25 个小类各新增 5 件，每个动物主题 1 件，共 125 件。家具目录由 139 件增至 264 件。
2. 新家具归入现有小类，不新增大类、小类、存档字段或界面。价格沿用现有区间。
3. 同一动物在所有家具上使用 [animal-motifs.ts](../../src/harbor/interior/animal-motifs.ts) 的同一套毛色、五官、耳朵与小物。
4. 床、沙发、餐桌、灶台与兴趣房家具接入庄园主、管理员串门与机器人的现有使用流程。

## 目录与造型（第一批 35 件）

占地以格计，1 格为 2 个单位。

| 房间 | ID | 名称 | 小类／占地 | 造型要点 |
| --- | --- | --- | --- | --- |
| 厨房 | `kaCatFridge` | 猫猫冰箱 | `kitchenAppliance` 1×1 | 橘猫双门冰箱，上门为猫脸，顶上双耳，鱼形把手，下门肉垫，侧面条纹与翘尾 |
| 厨房 | `kdDogTable` | 狗狗餐桌 | `kitchenDining` 2×2 | 圆角方桌，桌面嵌骨头与爪印，4 把垂耳狗头椅背的椅子 |
| 厨房 | `kcHamsterStove` | 仓鼠灶台 | `kitchenCounter` 2×1 | 柜门为仓鼠鼓腮脸，后挡板双圆耳，瓜子罐，左侧灶眼上炖锅 |
| 厨房 | `klSheepCeiling` | 绵羊吸顶灯 | `kitchenLighting` 2×1 吸顶 | 云朵羊毛灯罩发光，一端探出羊脸 |
| 厨房 | `kaRabbitOven` | 兔兔烤箱 | `kitchenAppliance` 1×1 | 白兔立式双层烤箱，顶上长耳，胡萝卜把手，玻璃窗内有面包 |
| 卧室 | `bbCatDouble` | 猫猫双人床 | `bedroomBed` 2×2 | 床头板为猫头与双耳，被子有肉垫与条纹，床尾垂尾巴 |
| 卧室 | `bwDogWardrobe` | 狗狗衣柜 | `bedroomWardrobe` 2×1 | 双门合成一张狗脸，两侧垂耳，骨头把手，爪形柜脚 |
| 卧室 | `bvHamsterStand` | 仓鼠床头柜 | `bedroomVanity` 1×1 带灯 | 仓鼠头形床头柜，嘴部为抽屉，台面一盏橡果灯与瓜子 |
| 卧室 | `bbSheepSingle` | 绵羊单人床 | `bedroomBed` 1×2 | 羊毛卷床头与床裙，羊脸在床头正中，薄荷被子 |
| 卧室 | `blRabbitMoon` | 兔兔月亮灯 | `bedroomLighting` 1×1 | 白兔抱着发光弯月坐在底座上 |
| 客厅 | `ldCatTree` | 猫爬架 | `livingDecor` 1×1 | 三层平台、剑麻柱、猫窝洞，猫蹲在顶层，垂挂毛线球 |
| 客厅 | `lsDogSofa` | 狗狗沙发 | `livingSofa` 2×1 | 靠背中央狗脸与垂耳，扶手前端为爪子，骨头抱枕 |
| 客厅 | `ltHamsterTable` | 仓鼠茶几 | `livingTableTv` 2×1 | 仓鼠身体托住椭圆桌面，桌下瓜子抽屉，桌面茶具与瓜子碟 |
| 客厅 | `ldSheepRug` | 绵羊地毯 | `livingDecor` 2×2 地面 | 俯视的羊：羊毛卷外缘、羊脸、四蹄，总高不超过 0.07 |
| 客厅 | `lsRabbitChair` | 兔兔单人椅 | `livingSofa` 1×1 | 靠背立双长耳与兔脸，圆扶手，毛球尾巴 |
| 浴室 | `bnCatVanity` | 猫猫洗手台 | `bathroomVanity` 2×1 带灯 | 猫耳镜框带灯边，鱼形龙头，柜门肉垫 |
| 浴室 | `btDogTub` | 狗狗浴缸 | `bathroomTub` 2×1 | 狗身浴缸，一端狗头与垂耳，另一端尾巴，四爪缸脚，水面骨头玩具 |
| 浴室 | `bnHamsterSink` | 仓鼠洗手台 | `bathroomVanity` 1×1 | 仓鼠双爪托住圆盆，头在盆后上方，小镜子 |
| 浴室 | `btSheepTub` | 绵羊泡泡浴缸 | `bathroomTub` 2×2 | 羊毛卷缸沿的方形浴缸，羊头在后缘正中，满池泡沫 |
| 浴室 | `btlRabbitSconce` | 兔兔壁灯 | `bathroomLighting` 1×1 墙面 | 兔头形乳白灯罩，双长耳，底部胡萝卜支架 |
| 厕所 | `tfCatToilet` | 猫猫马桶 | `toiletFixture` 1×1 | 水箱为猫脸与双耳，马桶盖肉垫，侧面翘尾 |
| 厕所 | `tsDogRack` | 狗狗纸巾架 | `toiletStorage` 1×1 | 坐姿小狗，嘴衔横杆挂纸卷，旁边叠放备用纸卷 |
| 厕所 | `tsHamsterCloset` | 仓鼠收纳柜 | `toiletStorage` 1×1 | 树桩形窄柜，圆洞里探出仓鼠头，层格放毛巾与纸卷 |
| 厕所 | `tfSheepToilet` | 绵羊马桶 | `toiletFixture` 1×1 | 羊毛卷包边座圈与水箱，羊脸在水箱正面 |
| 厕所 | `tlRabbitNight` | 兔兔小夜灯 | `toiletLighting` 1×1 墙面 | 兔子趴在发光弯月上 |
| 书房 | `sbCatShelf` | 猫猫书柜 | `studyBookcase` 2×1 | 顶部猫耳与猫脸横梁，三层书与毛线球，一只猫睡在格子里 |
| 书房 | `sdDogDesk` | 狗狗书桌 | `studyDesk` 2×1 带灯 | 抽屉柜为狗脸，垂耳侧板，骨头笔筒，狗头台灯，配椅子 |
| 书房 | `sbHamsterShelf` | 仓鼠书架 | `studyBookcase` 1×1 | 木屋形书架，中层跑轮，仓鼠探头，瓜子书挡 |
| 书房 | `slSheepFloor` | 绵羊落地灯 | `studyLighting` 1×1 | 羊毛卷球形灯罩带羊脸，牧羊杖灯杆，青草底座 |
| 书房 | `sdRabbitDesk` | 兔兔书桌 | `studyDesk` 2×1 | 奶白书桌，后挡板双长耳，胡萝卜铅笔，桌腿兔脚，配毛球尾椅子 |
| 兴趣房 | `hmCatPiano` | 猫猫钢琴 | `hobbyMusicArt` 2×1 | 立式钢琴，顶部猫耳与猫脸，琴凳为肉垫，乐谱有鱼 |
| 兴趣房 | `hgDogArcade` | 狗狗游戏机 | `hobbyGameMedia` 1×1 带灯 | 街机顶牌为狗脸与垂耳，屏幕追骨头画面 |
| 兴趣房 | `hcHamsterWheel` | 仓鼠跑轮 | `hobbyCraftSport` 2×2 | 真人尺寸木跑轮，支架上仓鼠头与瓜子，人在轮内跑步 |
| 兴趣房 | `hcSheepLoom` | 绵羊织布机 | `hobbyCraftSport` 2×1 | 羊头立在织机顶梁，半成品羊毛毯，毛线篮，配凳子 |
| 兴趣房 | `hlRabbitNeon` | 兔兔霓虹灯 | `hobbyLighting` 2×1 墙面 | 深色背板，粉色兔头轮廓灯管与胡萝卜灯管 |

## 目录与造型（第二批 90 件）

「功能参照」为同类现有家具。需要被人物或机器人使用的家具，座位、操作面、活动零件的名称与坐标同功能参照，动物造型只加在不影响使用的位置。

| 房间 | ID | 名称 | 小类／占地 | 功能参照 | 造型要点 |
| --- | --- | --- | --- | --- | --- |
| 厨房 | `kcCatPrep` | 猫猫料理台 | `kitchenCounter` 2×1 | `kcSteelPrep` | 柜门猫脸，后挡板双耳，鱼形砧板，侧面翘尾 |
| 厨房 | `kcDogRange` | 狗狗灶台 | `kitchenCounter` 2×1 | `kcBrickHearth` | 烤箱门为狗脸，两侧垂耳，骨头把手，爪形柜脚 |
| 厨房 | `kcSheepBench` | 绵羊揉面台 | `kitchenCounter` 2×1 | `kcBakeryBench` | 羊毛卷台裙，羊脸在柜门正中，面粉袋与擀面杖 |
| 厨房 | `kcRabbitPrep` | 兔兔切菜台 | `kitchenCounter` 2×1 | `kcSteelPrep` | 后挡板双长耳与兔脸，胡萝卜筐，胡萝卜把手 |
| 厨房 | `kdCatTable` | 猫猫餐桌 | `kitchenDining` 2×2 | `kdOakFour` | 鱼形与肉垫桌面，4 把猫耳椅背，椅背后有尾巴 |
| 厨房 | `kdHamsterTable` | 仓鼠餐桌 | `kitchenDining` 2×2 | `kdRoundCafe` | 瓜子花盘圆桌面，4 把圆耳椅背 |
| 厨房 | `kdSheepTable` | 绵羊餐桌 | `kitchenDining` 2×2 | `kdOakFour` | 羊毛卷桌裙，4 把羊脸椅背 |
| 厨房 | `kdRabbitTable` | 兔兔餐桌 | `kitchenDining` 2×2 | `kdFrenchWhite` | 奶白桌面嵌胡萝卜，4 把长耳椅背 |
| 厨房 | `kaDogWater` | 狗狗饮水机 | `kitchenAppliance` 1×1 | `kaWaterStation` | 坐姿狗身，头顶水桶，舌头为出水口，脚边骨头水碗 |
| 厨房 | `kaHamsterPantry` | 仓鼠粮仓 | `kitchenAppliance` 1×1 | `kaOvenTower` | 仓鼠身体柜，鼓腮为两个透明瓜子罐，下方抽屉 |
| 厨房 | `kaSheepMilk` | 绵羊奶吧 | `kitchenAppliance` 1×1 | `kaCoffeeBar` | 羊形牛奶机，羊毛卷机身，奶瓶与杯子 |
| 厨房 | `klCatSconce` | 猫猫壁灯 | `kitchenLighting` 1×1 墙面 带灯 | `klWarmBarSconce` | 发光猫头，双耳与胡须，尾巴弯成支架 |
| 厨房 | `klDogFloor` | 狗狗落地灯 | `kitchenLighting` 1×1 带灯 | `klDiningFloorArc` | 坐姿小狗叼住灯杆，灯罩垂耳 |
| 厨房 | `klHamsterJar` | 仓鼠罐灯 | `kitchenLighting` 1×1 带灯 | `klMasonJarLamp` | 仓鼠抱着发光瓜子罐 |
| 厨房 | `klRabbitCeiling` | 兔兔吸顶灯 | `kitchenLighting` 2×1 吸顶 带灯 | `klFlushPanelCeiling` | 兔头形发光板，双长耳向两侧平伸 |
| 卧室 | `bbDogSingle` | 狗狗单人床 | `bedroomBed` 1×2 | `bbOakSingle` | 床头狗脸与垂耳，骨头枕，床尾爪子 |
| 卧室 | `bbHamsterNest` | 仓鼠窝床 | `bedroomBed` 2×2 | `bbTatamiLow` | 木屑色矮窝围边，床头仓鼠脸与圆耳，瓜子抱枕 |
| 卧室 | `bbRabbitDouble` | 兔兔双人床 | `bedroomBed` 2×2 | `bbCozyDouble` | 床头双长耳与兔脸，粉色被子，床尾毛球尾巴 |
| 卧室 | `bwCatWardrobe` | 猫猫衣柜 | `bedroomWardrobe` 2×1 | `bwOakDouble` | 顶部双耳，双门合成猫脸，侧面翘尾 |
| 卧室 | `bwHamsterWardrobe` | 仓鼠衣柜 | `bedroomWardrobe` 2×1 | `bwWalnutChest` | 鼓腮双门，圆耳，下方瓜子抽屉 |
| 卧室 | `bwSheepWardrobe` | 绵羊衣柜 | `bedroomWardrobe` 2×1 | `bwCarvedArmoire` | 羊毛卷檐口，羊脸在门上，四蹄柜脚 |
| 卧室 | `bwRabbitWardrobe` | 兔兔衣柜 | `bedroomWardrobe` 2×1 | `bwWhiteLouver` | 奶白双门，长耳，胡萝卜把手 |
| 卧室 | `bvCatVanity` | 猫猫梳妆台 | `bedroomVanity` 2×1 带灯 | `bvOvalVanity` | 猫耳镜框带灯边，抽屉肉垫，毛线球凳 |
| 卧室 | `bvDogStand` | 狗狗床头柜 | `bedroomVanity` 1×1 | `bvOakNightstand` | 狗头形床头柜，嘴部抽屉，垂耳，台面骨头与书 |
| 卧室 | `bvSheepDresser` | 绵羊斗柜 | `bedroomVanity` 2×1 | `bvCreamDresser` | 羊身斗柜，羊毛卷包边，一端探出羊头，四蹄 |
| 卧室 | `bvRabbitMirror` | 兔兔穿衣镜 | `bedroomVanity` 1×1 | `bvFullMirror` | 兔头轮廓落地镜，顶部长耳，底部兔脚 |
| 卧室 | `blCatFloor` | 猫猫落地灯 | `bedroomLighting` 1×1 带灯 | `blPleatedFloor` | 猫耳灯罩，猫蹲在底座，尾巴绕灯杆 |
| 卧室 | `blDogBedside` | 狗狗台灯 | `bedroomLighting` 1×1 带灯 | `blCrystalBedside` | 小狗头顶发光灯罩 |
| 卧室 | `blHamsterNut` | 仓鼠橡果灯 | `bedroomLighting` 1×1 带灯 | `blMoonNightLamp` | 仓鼠抱着发光橡果 |
| 卧室 | `blSheepCeiling` | 绵羊云顶灯 | `bedroomLighting` 2×2 吸顶 带灯 | `blCloudFlushCeiling` | 羊毛卷云朵灯，四蹄与羊脸探出 |
| 客厅 | `lsCatSofa` | 猫猫沙发 | `livingSofa` 2×1 | `lsCreamLoveseat` | 靠背双尖耳，扶手前端猫爪，侧面翘尾，鱼抱枕 |
| 客厅 | `lsHamsterChair` | 仓鼠单人椅 | `livingSofa` 1×1 | `lsRabbitChair` | 圆滚靠背与圆耳，鼓腮扶手 |
| 客厅 | `lsSheepSofa` | 绵羊沙发 | `livingSofa` 3×1 | `lsCaramelLeather` | 羊毛卷靠背与扶手，羊脸在靠背一端上方，四蹄沙发脚 |
| 客厅 | `ltCatTv` | 猫猫电视柜 | `livingTableTv` 2×1 | `ltMinimalTv` | 电视顶部双耳，柜门猫脸，柜侧翘尾 |
| 客厅 | `ltDogTable` | 狗狗茶几 | `livingTableTv` 2×1 | `ltOakCoffee` | 骨头形桌面，狗身桌座，一端狗头 |
| 客厅 | `ltSheepTable` | 绵羊茶几 | `livingTableTv` 2×1 | `ltMarbleOval` | 羊毛卷桌裙，一端羊头，桌面奶杯 |
| 客厅 | `ltRabbitVinyl` | 兔兔唱片柜 | `livingTableTv` 2×1 | `ltVinylConsole` | 柜门兔脸，两只音箱顶部各立长耳 |
| 客厅 | `ldDogHouse` | 狗狗小屋 | `livingDecor` 1×1 | `ldFiddleFig` | 红顶狗屋，小狗探头，门牌骨头，食碗 |
| 客厅 | `ldHamsterPark` | 仓鼠乐园 | `livingDecor` 1×1 | `ldFiddleFig` | 分层透明笼，小跑轮、滑管与仓鼠 |
| 客厅 | `ldRabbitRug` | 兔兔地毯 | `livingDecor` 2×2 地面 | `ldSheepRug` | 俯视兔头与长耳，粉色边，总高不超过 0.07 |
| 客厅 | `llCatFloor` | 猫猫毛线灯 | `livingLighting` 1×1 带灯 | `llTripodLinenFloor` | 猫站立举起发光毛线球 |
| 客厅 | `llDogArc` | 狗狗弧形灯 | `livingLighting` 1×1 带灯 | `llArchMarbleFloor` | 狗尾弧形灯臂，狗头灯罩垂耳 |
| 客厅 | `llHamsterSun` | 仓鼠葵花灯 | `livingLighting` 1×1 带灯 | `llTiffanyStandLamp` | 发光向日葵花盘，仓鼠爬在茎上 |
| 客厅 | `llSheepCeiling` | 绵羊云朵灯 | `livingLighting` 2×2 吸顶 带灯 | `llMolecularCeiling` | 几团发光羊毛卷围成一圈，中间一只羊 |
| 客厅 | `llRabbitWall` | 兔兔月影灯 | `livingLighting` 2×1 墙面 带灯 | `llLinearWallLight` | 两只兔子隔着发光圆月相望 |
| 浴室 | `btCatShower` | 猫猫淋浴房 | `bathroomTub` 2×2 | `btGlassShower` | 玻璃隔间顶部双耳，猫脸花洒，肉垫踏板 |
| 浴室 | `btHamsterTub` | 仓鼠浴缸 | `bathroomTub` 2×1 | `btFreeTub` | 椭圆仓鼠身浴缸，圆耳与鼓腮，瓜子玩具 |
| 浴室 | `btRabbitTub` | 兔兔浴缸 | `bathroomTub` 2×1 | `btClawfootTub` | 兔身浴缸，长耳靠背，毛球尾，兔脚缸脚，胡萝卜浴刷 |
| 浴室 | `bnDogVanity` | 狗狗洗手台 | `bathroomVanity` 2×1 | `bnOakMirrorVanity` | 柜门狗脸与垂耳，骨头镜框，舌头形毛巾 |
| 浴室 | `bnSheepSink` | 绵羊洗手台 | `bathroomVanity` 1×1 | `bnPedestalSink` | 羊毛卷盆沿，羊脸在盆前，四蹄底座 |
| 浴室 | `bnRabbitVanity` | 兔兔洗手台 | `bathroomVanity` 2×1 带灯 | `bnBrassVintage` | 长耳镜框带灯边，胡萝卜龙头，柜门兔脸 |
| 浴室 | `btlCatSconce` | 猫猫浴室灯 | `bathroomLighting` 1×1 墙面 带灯 | `btlGlobeWallSconce` | 发光猫头与双耳，鱼形托座 |
| 浴室 | `btlDogMirror` | 狗狗镜前灯 | `bathroomLighting` 2×1 墙面 带灯 | `btlMirrorBarLight` | 发光骨头灯管，中央狗头垂耳 |
| 浴室 | `btlHamsterDuo` | 仓鼠双头灯 | `bathroomLighting` 1×1 墙面 带灯 | `btlTwinBrassSconce` | 两只仓鼠各抱一颗发光瓜子灯 |
| 浴室 | `btlSheepBubble` | 绵羊泡泡灯 | `bathroomLighting` 1×1 吸顶 带灯 | `btlMistRoundCeiling` | 发光羊毛卷圆盘，羊脸朝前下方 |
| 厕所 | `tfDogToilet` | 狗狗马桶 | `toiletFixture` 1×1 | `tfClassicWhite` | 水箱狗脸与垂耳，盖上骨头，底座狗爪 |
| 厕所 | `tfHamsterToilet` | 仓鼠马桶 | `toiletFixture` 1×1 | `tfCreamRound` | 圆滚桶身，水箱仓鼠脸与圆耳，瓜子冲水钮 |
| 厕所 | `tfRabbitToilet` | 兔兔马桶 | `toiletFixture` 1×1 | `tfClassicWhite` | 水箱兔脸，盖子竖起双长耳，胡萝卜冲水杆 |
| 厕所 | `tsCatCabinet` | 猫猫吊柜 | `toiletStorage` 1×1 墙面 | `tsMirrorWallCab` | 猫头形镜柜，双耳，尾巴挂毛巾 |
| 厕所 | `tsSheepHamper` | 绵羊洗衣篮 | `toiletStorage` 1×1 | `tsLaundryHamper` | 羊毛卷篮身，羊脸，四蹄，露出毛巾 |
| 厕所 | `tsRabbitRack` | 兔兔置物架 | `toiletStorage` 1×1 | `tsSlimRack` | 兔子托举三层窄架，长耳高出架顶，胡萝卜刷 |
| 厕所 | `tlCatNight` | 猫猫小夜灯 | `toiletLighting` 1×1 墙面 带灯 | `tlSensorNightLight` | 猫趴在发光圆窗上，尾巴垂下 |
| 厕所 | `tlDogLantern` | 狗狗提灯 | `toiletLighting` 1×1 带灯 | `tlSlimCornerLamp` | 站立小狗嘴衔发光提灯 |
| 厕所 | `tlHamsterTube` | 仓鼠管道灯 | `toiletLighting` 1×1 墙面 带灯 | `tlCylWallLamp` | 发光竖管，仓鼠从顶端探头 |
| 厕所 | `tlSheepCeiling` | 绵羊顶灯 | `toiletLighting` 1×1 吸顶 带灯 | `tlMiniDomeCeiling` | 小圆羊毛卷吸顶灯与羊脸 |
| 书房 | `sdCatDesk` | 猫猫书桌 | `studyDesk` 2×1 带灯 | `sdOakStudy` | 桌后挡板双耳，抽屉肉垫，猫形台灯，尾巴桌腿，配椅子 |
| 书房 | `sdHamsterDesk` | 仓鼠书桌 | `studyDesk` 2×1 | `sdStandingDesk` | 桌下仓鼠鼓腮柜，瓜子笔筒，圆耳椅背 |
| 书房 | `sdSheepDesk` | 绵羊书桌 | `studyDesk` 2×1 带灯 | `sdDraftingTable` | 羊毛卷桌沿，羊身抽屉柜，羊头台灯，配椅子 |
| 书房 | `sbDogBookcase` | 狗狗书柜 | `studyBookcase` 2×1 | `sbFiveTierOak` | 狗屋形书柜，斜顶与骨头门牌，狗脸与垂耳，三层书 |
| 书房 | `sbSheepBookcase` | 绵羊书柜 | `studyBookcase` 2×1 | `sbStepDisplay` | 羊身书架，羊毛卷顶，侧面羊头，四蹄 |
| 书房 | `sbRabbitShelf` | 兔兔书架 | `studyBookcase` 1×1 | `sbVinylMagRack` | 兔头顶板与长耳，三层书，胡萝卜书挡 |
| 书房 | `slCatWall` | 猫猫画灯 | `studyLighting` 2×1 墙面 带灯 | `slPictureGalleryLight` | 猫画像上方的发光灯条，猫趴在灯条上 |
| 书房 | `slDogReading` | 狗狗阅读灯 | `studyLighting` 1×1 带灯 | `slBankerFloorLamp` | 小狗坐在底座，灯罩为狗头垂耳 |
| 书房 | `slHamsterDesk` | 仓鼠蘑菇灯 | `studyLighting` 1×1 带灯 | `slReadingColumn` | 发光大蘑菇，仓鼠坐在伞下 |
| 书房 | `slRabbitCeiling` | 兔兔顶灯 | `studyLighting` 2×2 吸顶 带灯 | `slOakFrameCeiling` | 圆形发光板，兔脸与外伸长耳，胡萝卜围边 |
| 兴趣房 | `hmDogGuitar` | 狗狗吉他 | `hobbyMusicArt` 1×1 | `hmGuitarAmp` | 音箱为狗脸与垂耳，旁立吉他，骨头踏板 |
| 兴趣房 | `hmHamsterPottery` | 仓鼠陶艺台 | `hobbyMusicArt` 1×1 | `hmPotteryWheel` | 台座仓鼠脸与圆耳，瓜子形陶罐摆件，圆耳凳 |
| 兴趣房 | `hmSheepEasel` | 绵羊画架 | `hobbyMusicArt` 1×1 | `hmArtEasel` | 画架顶部羊头，画布为草地小羊，羊毛卷底座 |
| 兴趣房 | `hmRabbitGrand` | 兔兔三角琴 | `hobbyMusicArt` 3×2 | `hmGrandPiano` | 奶白琴身，琴盖双长耳，侧面兔脸，毛球尾，琴凳 |
| 兴趣房 | `hgCatScreen` | 猫猫投影幕 | `hobbyGameMedia` 2×1 墙面 | `hgProjectorScreen` | 幕布上框双耳与猫脸，下框尾巴 |
| 兴趣房 | `hgHamsterBar` | 仓鼠小吧台 | `hobbyGameMedia` 2×1 带灯 | `hgMiniBar` | 吧台正面仓鼠鼓腮脸，瓜子罐，圆耳吧凳 |
| 兴趣房 | `hgSheepBoard` | 绵羊桌游桌 | `hobbyGameMedia` 2×2 | `hgBoardGameTable` | 羊毛卷桌沿，草地棋盘，4 把羊毛椅 |
| 兴趣房 | `hgRabbitArcade` | 兔兔游戏机 | `hobbyGameMedia` 1×1 带灯 | `hgRetroArcade` | 白粉机身，顶牌兔脸与长耳，屏幕胡萝卜画面 |
| 兴趣房 | `hcCatTreadmill` | 猫猫跑步机 | `hobbyCraftSport` 2×1 | `hcTreadmill` | 仪表台猫脸与双耳，鱼形挂件，机尾翘尾 |
| 兴趣房 | `hcDogDumbbell` | 狗狗哑铃架 | `hobbyCraftSport` 2×1 | `hcDumbbellRack` | 狗身架体，一端狗头，另一端尾巴，骨头装饰 |
| 兴趣房 | `hcRabbitGarden` | 兔兔种植架 | `hobbyCraftSport` 1×1 | `hcSucculentStand` | 三层花架种胡萝卜与多肉，兔子抱住支柱 |
| 兴趣房 | `hlCatNeon` | 猫猫霓虹灯 | `hobbyLighting` 2×1 墙面 带灯 | `hlNeonWallBar` | 深色背板，猫头轮廓灯管与鱼形灯管 |
| 兴趣房 | `hlDogSpot` | 狗狗聚光灯 | `hobbyLighting` 1×1 带灯 | `hlStageSpotlight` | 小狗头顶聚光灯筒，三脚架爪脚 |
| 兴趣房 | `hlHamsterLava` | 仓鼠熔岩灯 | `hobbyLighting` 1×1 带灯 | `hlLavaAmbientLamp` | 仓鼠抱着发光熔岩瓶，圆耳瓶盖 |
| 兴趣房 | `hlSheepCeiling` | 绵羊光环灯 | `hobbyLighting` 2×2 吸顶 带灯 | `hlHaloRgbCeiling` | 发光圆环外包羊毛卷，羊脸在环前缘 |

## 地板、墙面与内门（15 款）

用户追加要求：「地板 墙面 门 也加上吧」。地板、墙面与内门各新增 5 款，每种动物各 1 款，追加在各类目录末尾，每类由 55 款增至 60 款。毛色与五官取自同一个 [animal-motifs.ts](../../src/harbor/interior/animal-motifs.ts)。入口大门由房型决定，不在范围内。

| 类别 | ID | 名称 | 装饰贝 | 造型要点 |
| --- | --- | --- | --- | --- |
| 地板 | `catPawTile` | 猫猫肉垫砖 | 500 | 蓝底，猫脸与肉垫，奶白砖上有小鱼 |
| 地板 | `dogBoneTile` | 狗狗骨头砖 | 500 | 红底，狗脸与斜放骨头，奶白砖上有爪印 |
| 地板 | `hamsterSeedTile` | 仓鼠瓜子砖 | 500 | 棕底，仓鼠脸与向日葵，黄砖上有瓜子 |
| 地板 | `sheepMeadowTile` | 绵羊草地砖 | 500 | 薄荷底，羊脸与白花，绿砖上有草丛 |
| 地板 | `rabbitCarrotTile` | 兔兔萝卜砖 | 500 | 粉底，兔脸与胡萝卜，浅粉砖上有四叶草 |
| 墙面 | `catFishWall` | 猫猫小鱼墙 | 500 | 上部猫脸，墙裙为条纹鱼 |
| 墙面 | `dogBoneWall` | 狗狗骨头墙 | 500 | 上部戴项圈的狗脸，墙裙为骨头 |
| 墙面 | `hamsterSeedWall` | 仓鼠瓜子墙 | 500 | 上部捧瓜子的仓鼠，墙裙为一排瓜子 |
| 墙面 | `sheepCloudWall` | 绵羊云朵墙 | 500 | 上部羊脸与云朵，墙裙为羊毛花边与草地 |
| 墙面 | `rabbitCarrotWall` | 兔兔萝卜墙 | 500 | 上部戴蝴蝶结的兔脸，墙裙为胡萝卜 |
| 内门 | `catDoor` | 猫猫门 | 450 | 戴铃铛的站姿猫，肚皮有小鱼 |
| 内门 | `dogDoor` | 狗狗门 | 450 | 戴项圈的站姿狗，肚皮有爪印 |
| 内门 | `hamsterDoor` | 仓鼠门 | 450 | 抱瓜子的站姿仓鼠 |
| 内门 | `sheepDoor` | 绵羊门 | 450 | 站在草地上的绵羊 |
| 内门 | `rabbitDoor` | 兔兔门 | 450 | 抱胡萝卜、戴蝴蝶结的站姿兔子 |

- 半墙只保留墙裙，墙裙图案单独成景。
- 抽屉卡片、试用、解锁、撤销与应用沿用现有流程。
- 存档为新增目录 ID，旧存档不需要转换。`saveBuild` 与家具同批改为 3，不再增加。
- 图案重叠核对：15 款中，同一层级的不同色零件重叠 0 处，全部零件位于饰面范围内。
- 每格零件数：地板 26–31（原有款式最多 16），墙面 20–33（原有最多 23），内门 25–33（原有最多 36）。
- 未验证：渲染外观、编译、类型检查、测试、实机运行与帧率。译名未经母语者确认。

## 使用流程

| ID | 使用者与动作 | 登记位置 |
| --- | --- | --- |
| `bbCatDouble`、`bbSheepSingle` | 庄园主睡觉 | `owner-actor.ts` 的 `BED_SLEEP_SPECS` |
| `kdDogTable` | 机器人上菜，庄园主与访客用餐、交谈 | `kitchen-spots.ts` 的 `DINING`、`furniture-part1.ts` 的 `tableTops`、`owner-use.ts` 的 `TALKS` |
| `kcHamsterStove` | 机器人炖煮 | `kitchen-spots.ts` 的 `COOKING`、`meal-service.ts` 的 `FIRE`、`LID_ASIDE` |
| `lsDogSofa` | 单人或双人就坐、看电视、交谈 | `owner-use.ts` 的 `SPECS`、`ACTIONS`、`SOFAS`、`PAIRS`、`TALKS` |
| `lsRabbitChair` | 单人就坐 | `owner-use.ts` 的 `SPECS`、`ACTIONS`、`SOFAS` |
| `hmCatPiano` | 坐下弹琴 | `owner-use.ts` |
| `hgDogArcade` | 站立打游戏 | `owner-use.ts` |
| `hcHamsterWheel` | 站在轮内原地跑，轮子随步速转动 | `owner-use.ts` |
| `hcSheepLoom` | 坐下左右投梭、压纬 | `owner-use.ts` |

第二批中，床、沙发、餐桌、厨柜灶台、电视柜 `ltCatTv`、唱片柜 `ltRabbitVinyl` 与兴趣房非灯具家具，全部按功能参照登记到相同的位置，动作与参照相同。`lsHamsterChair` 的登记与 `lsRabbitChair` 相同。

## 冻结接口

- `kdDogTable`：座面高 1.02，椅子零件 `chair0`–`chair3`，顺序 +Z、-Z、+X、-X，座位取 `fourSides`。
- `kcHamsterStove`：炖锅位置与 `kcGasStove` 相同，锅盖零件名 `lid`。
- `lsDogSofa`：座面高、坐垫、靠背前表面与 `lsCreamLoveseat` 相同；狗脸与耳朵位于靠背顶面以上或靠背背后，抱枕只放在 `x = ±1.14` 附近。
- `lsRabbitChair`：座面高 1.02，座面前沿 `z = 0.62`，靠背前表面在座面处为 `z = -0.28`，扶手内侧 `x = ±0.56`，没有脚踏与活动抱枕。庄园主髋部位于 `(0, 0.05)`。
- `hmCatPiano`、`hgDogArcade`：座位、琴键、操作杆、按钮与活动零件的名称和位置，分别与 `hmUprightPiano`、`hgRetroArcade` 相同。

## 补齐的环节

1. 机器人打扫：猫爬架掸毛，绵羊地毯站在格内清扫，猫猫冰箱与仓鼠跑轮站立查看，其余沿用小类默认动作。
2. 使用中断：活动零件由现有 `reset()` 恢复，跑轮与织布机结束时回到静止位置。
3. 带灯的家具同时登记灯光参数与发光零件，调光与主灯规则不变。
4. 存档：属于新增目录 ID，旧存档不需要转换。`saveBuild` 由 2 改为 3，旧版本客户端不会下载或覆盖含新家具的云端存档。

## 状态

已实装 125 件。项目经理核对结果：

1. 共面扫描：264 件家具 0 对。
2. 几何核对：125 件的占地、贴墙净空、吸顶高度、地毯高度、总高与发光件符合规范。
3. 原有 139 件家具的零件与修改前逐件一致。
4. 需要被使用的家具，活动零件的名称与转轴同功能参照。餐椅转轴按各桌座位登记。

未验证：渲染外观、编译、类型检查、测试与实机运行，包括跑轮与织布机的新动作。译名未经母语者确认。
