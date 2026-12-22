// 房屋室内 3D 装修玩法界面的全部文字：加载与视角工具栏、状态提示、分类页签、房间名称、家具子分类、地板／墙面材质、门样式与 139 件家具名称。
export default {
  // 用途：进入房屋室内时的加载遮罩提示文字（居中宽 260px，16px 字）｜上限：全角 16／半角 29
  loading: 'Eve giriliyor…',
  // 用途：未自定义名称时进入房屋加载界面及直达房屋冷启动开屏的带序号默认标题（保留兼容键），name 为房屋类型名称，id 为房屋持久化编号（居中宽 260px，22px 字）｜上限：全角 12／半角 22
  loadingTitle: '{name} #{id}',
  // 用途：首次摆放房屋后弹出的房屋命名弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  nameConfirmTitle: 'Eve ad ver',
  // 用途：点击房屋气泡改名按钮后弹出的修改名称弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  renameTitle: 'Ev adını değiştir',
  // 用途：房屋命名与改名输入框为空时的占位提示（输入框内宽 220px，16px 字）｜上限：全角 13／半角 25
  namePlaceholder: 'Ev adını gir',
  // 用途：房屋命名或改名提交空名称时的红字校验提示（浮字宽 280px，16px 字）｜上限：全角 17／半角 31
  nameEmpty: 'Lütfen bir ev adı gir',
  // 用途：成功保存房屋名称后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  renamed: 'Ev adı kaydedildi',
  // 用途：房屋室内顶部栏返回庄园按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  exit: 'Çiftliğe',
  // 用途：房屋室内装修面板入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  decorate: 'Dekore et',
  // 用途：房屋室内视角工具栏左转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateLeft: 'Sola dön',
  // 用途：房屋室内视角工具栏右转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateRight: 'Sağa dön',
  // 用途：房屋室内视角工具栏重置视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  resetView: 'Sıfırla',
  // 用途：房屋室内墙体显示切换按钮（半墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeHalf: 'Yarım',
  // 用途：房屋室内墙体显示切换按钮（全墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeFull: 'Tam',
  // 用途：房屋室内墙体显示切换按钮（低墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeLow: 'Alçak',
  // 用途：房屋室内灯光切换按钮（开灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOn: 'Işıklı',
  // 用途：房屋室内灯光切换按钮（关灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOff: 'Işıksız',
  // 用途：灯光家具编辑底栏白光色温模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightWhite: 'Beyaz',
  // 用途：灯光家具编辑底栏彩光色相模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightColor: 'Renk',
  // 用途：灯光家具编辑底栏亮度拉杆左侧标签（宽 44px，12px 字）｜上限：全角 3／半角 6
  lightBrightness: 'Parlaklık',
  // 用途：灯光家具编辑底栏恢复默认颜色与亮度按钮（宽 52px，12px 字）｜上限：全角 4／半角 7
  lightReset: 'Sıfırla',
  // 用途：仅修改灯光颜色或亮度并确认后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  lightUpdated: 'Işık kaydedildi',
  // 用途：地板与墙面材质铺设面板全屋应用按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  applyAll: 'Tüm ev',
  // 用途：地板与墙面材质铺设时的顶部引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapRoomHint: 'Odaya dokun, Onayla ile uygula',
  // 用途：门样式更换时的底部操作栏引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapDoorHint: 'Kapıya dokun, Onayla ile uygula',
  // 用途：地板、墙面或门草稿无改动时点击确认的顶部提示（宽 260px，14px 字，按任务卡收紧）｜上限：全角 16／半角 29
  noSurfaceChanges: 'Önce değişecek alanı seç',
  // 用途：材质卡片底部已解锁状态文字（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11
  owned: 'Açıldı',
  // 用途：解锁地板或墙面材质后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  unlocked: 'Malzeme açıldı',
  // 用途：材质应用到房间后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  applied: 'Uygulandı',
  // 用途：家具摆放完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Yerleştirildi',
  // 用途：家具移动完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Taşındı',
  // 用途：家具收回库存后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  retrieved: 'Stoka alındı',
  // 用途：家具当前位置冲突或越界时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  cannotPlace: 'Buraya yerleştirilemez',
  // 用途：壁挂或靠墙家具未贴墙时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  wallRequired: 'Duvara yaslı olmalı',
  // 用途：房间内无可用空位摆放家具时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noValidSpot: 'Bu odada yer yok',
  // 用途：购买家具或解锁材质时装饰贝不足的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shellShort: 'Süs kabuğu yetersiz',
  // 用途：家具卡片库存数量行，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  stock: 'Stok ×{count}',
  // 用途：家具卡片占地格数角标，w、d 为长宽格数（角标宽 52px，11px 字）｜上限：全角 4／半角 8
  sizeTag: '{w}×{d}',
  // 用途：地毯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerFloor: 'Halı',
  // 用途：壁挂类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerWall: 'Duvar',
  // 用途：吸顶灯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerCeiling: 'Tavan',
  tabs: {
    // 用途：房屋装修抽屉地板主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    floors: 'Zemin',
    // 用途：房屋装修抽屉墙面主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    walls: 'Duvar',
    // 用途：房屋装修抽屉门主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    doors: 'Kapılar',
    // 用途：房屋装修抽屉厨房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    kitchen: 'Mutfak',
    // 用途：房屋装修抽屉卧室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bedroom: 'Yatak',
    // 用途：房屋装修抽屉客厅主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    living: 'Salon',
    // 用途：房屋装修抽屉浴室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bathroom: 'Banyo',
    // 用途：房屋装修抽屉厕所主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    toilet: 'Tuvalet',
    // 用途：房屋装修抽屉书房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    study: 'Çalışma',
    // 用途：房屋装修抽屉兴趣房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    hobby: 'Hobi',
  },
  rooms: {
    // 用途：室内客厅房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    living: 'Salon',
    // 用途：室内厨房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    kitchen: 'Mutfak',
    // 用途：室内主卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bedroom: 'Yatak odası',
    // 用途：室内客卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBedroom: 'Misafir',
    // 用途：室内浴室房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bathroom: 'Banyo',
    // 用途：室内客卫房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBathroom: 'Misafir WC',
    // 用途：室内厕所房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    toilet: 'Tuvalet',
    // 用途：室内书房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    study: 'Çalışma',
    // 用途：室内兴趣房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    hobby: 'Hobi odası',
  },
  subs: {
    // 用途：装修抽屉厨房厨柜灶台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenCounter: 'Tezgâhlar',
    // 用途：装修抽屉厨房餐桌椅二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenDining: 'Yemek',
    // 用途：装修抽屉厨房冰箱电器二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenAppliance: 'Cihazlar',
    // 用途：装修抽屉厨房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenLighting: 'Aydınlatma',
    // 用途：装修抽屉卧室床铺二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomBed: 'Yataklar',
    // 用途：装修抽屉卧室衣柜斗柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomWardrobe: 'Dolaplar',
    // 用途：装修抽屉卧室床头梳妆二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomVanity: 'Komodinler',
    // 用途：装修抽屉卧室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomLighting: 'Aydınlatma',
    // 用途：装修抽屉客厅沙发二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingSofa: 'Koltuklar',
    // 用途：装修抽屉客厅茶几电视柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingTableTv: 'Sehpa ve TV',
    // 用途：装修抽屉客厅地毯绿植二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingDecor: 'Halı/Bitki',
    // 用途：装修抽屉客厅照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingLighting: 'Aydınlatma',
    // 用途：装修抽屉浴室浴缸淋浴二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomTub: 'Küvet/Duş',
    // 用途：装修抽屉浴室洗漱台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomVanity: 'Lavabolar',
    // 用途：装修抽屉浴室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomLighting: 'Aydınlatma',
    // 用途：装修抽屉厕所马桶坐便二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletFixture: 'Klozetler',
    // 用途：装修抽屉厕所卫浴收纳二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletStorage: 'Depolama',
    // 用途：装修抽屉厕所照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletLighting: 'Aydınlatma',
    // 用途：装修抽屉书房书桌电脑桌二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyDesk: 'Masalar',
    // 用途：装修抽屉书房书架展示柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyBookcase: 'Kitaplık',
    // 用途：装修抽屉书房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyLighting: 'Aydınlatma',
    // 用途：装修抽屉兴趣房音乐艺术二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyMusicArt: 'Müzik/Sanat',
    // 用途：装修抽屉兴趣房影音电玩二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyGameMedia: 'Oyun/Medya',
    // 用途：装修抽屉兴趣房运动手作二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyCraftSport: 'Spor/El işi',
    // 用途：装修抽屉兴趣房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyLighting: 'Aydınlatma',
  },
  floors: {
    // 用途：装修抽屉暖橡木地板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakPlank: 'Sıcak meşe',
    // 用途：装修抽屉奶白釉面砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ceramicTile: 'Krem karo',
    // 用途：装修抽屉法式鱼骨木材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    herringbone: 'Balıksırtı',
    // 用途：装修抽屉棋盘大理石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    marbleCheck: 'Dama mermer',
    // 用途：装修抽屉暖石水磨石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terrazzo: 'Terrazzo',
  },
  walls: {
    // 用途：装修抽屉奶白灰泥墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    creamPlaster: 'Krem sıva',
    // 用途：装修抽屉鼠尾草护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sageWainscot: 'Adaçayı',
    // 用途：装修抽屉暖陶文化砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brickLoft: 'Tuğla',
    // 用途：装修抽屉海风条纹纸材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blueStripe: 'Mavi çizgi',
    // 用途：装修抽屉鎏金雕花墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldPanel: 'Altın panel',
  },
  doors: {
    // 用途：装修抽屉原木实木门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakDoor: 'Meşe kapı',
    // 用途：装修抽屉法式白格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    whiteFrenchDoor: 'Fransız',
    // 用途：装修抽屉磨砂玻璃门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    frostedBathDoor: 'Buzlu cam',
    // 用途：装修抽屉拱形复古门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    archWoodDoor: 'Kemerli',
    // 用途：装修抽屉鎏金雕花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    gildedPalaceDoor: 'Altın kapı',
  },
  furniture: {
    // 用途：装修抽屉原木燃气灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcGasStove: 'Ahşap ocak',
    // 用途：装修抽屉乡村砖砌灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBrickHearth: 'Tuğla ocak',
    // 用途：装修抽屉不锈钢台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcSteelPrep: 'Çelik tezgâh',
    // 用途：装修抽屉大理石岛台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcMarbleIsland: 'Mermer ada',
    // 用途：装修抽屉暖木烘焙台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBakeryBench: 'Fırın tezgâh',
    // 用途：装修抽屉橡木餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdOakFour: 'Meşe masa',
    // 用途：装修抽屉圆形咖啡桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdRoundCafe: 'Yuvarlak masa',
    // 用途：装修抽屉乡村长餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdLongFarm: 'Uzun masa',
    // 用途：装修抽屉法式白餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdFrenchWhite: 'Beyaz masa',
    // 用途：装修抽屉大理石宴桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdBanquetMarble: 'Mermer masa',
    // 用途：装修抽屉薄荷冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaMintFridge: 'Nane dolap',
    // 用途：装修抽屉双门大冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaDoubleFridge: 'Çift kapı',
    // 用途：装修抽屉咖啡角柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaCoffeeBar: 'Kahve köşesi',
    // 用途：装修抽屉双层烤箱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaOvenTower: 'Çift fırın',
    // 用途：装修抽屉净水直饮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaWaterStation: 'Su sebili',
    // 用途：装修抽屉暖木厨台壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klWarmBarSconce: 'Ahşap aplik',
    // 用途：装修抽屉复古铜鹅颈灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klCopperGooseneck: 'Bakır aplik',
    // 用途：装修抽屉餐边弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klDiningFloorArc: 'Kemer lamba',
    // 用途：装修抽屉玻璃罐小台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMasonJarLamp: 'Kavanoz ışık',
    // 用途：装修抽屉大理石柱台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMarblePillarLamp: 'Mermer lamba',
    // 用途：装修抽屉防油平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klFlushPanelCeiling: 'Düz tavan',
    // 用途：装修抽屉四头轨道顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klTrackSpotCeiling: 'Raylı spot',
    // 用途：装修抽屉橡木单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbOakSingle: 'Tekli yatak',
    // 用途：装修抽屉温馨双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCozyDouble: 'Çiftli yatak',
    // 用途：装修抽屉法式铁艺床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbFrenchIron: 'Ferforje',
    // 用途：装修抽屉四柱帷幔床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCanopyGrand: 'Cibinlikli',
    // 用途：装修抽屉日式榻榻米家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbTatamiLow: 'Tatami',
    // 用途：装修抽屉橡木双门柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwOakDouble: 'Meşe gardırop',
    // 用途：装修抽屉白漆百叶柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWhiteLouver: 'Beyaz dolap',
    // 用途：装修抽屉胡桃六斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWalnutChest: 'Ceviz şifonyer',
    // 用途：装修抽屉玻璃衣帽柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwGlassDisplay: 'Cam gardırop',
    // 用途：装修抽屉雕花大衣橱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwCarvedArmoire: 'Oymalı dolap',
    // 用途：装修抽屉原木床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOakNightstand: 'Meşe komodin',
    // 用途：装修抽屉奶油梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvCreamDresser: 'Makyaj masası',
    // 用途：装修抽屉法式化妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOvalVanity: 'Oval makyaj',
    // 用途：装修抽屉台灯小边柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvLampSideboard: 'Lambalı sehpa',
    // 用途：装修抽屉实木穿衣镜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvFullMirror: 'Boy aynası',
    // 用途：装修抽屉百褶落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPleatedFloor: 'Pileli lambader',
    // 用途：装修抽屉柔光圆月灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blMoonNightLamp: 'Ay lambası',
    // 用途：装修抽屉黄铜床头壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blBrassWallSconce: 'Pirinç aplik',
    // 用途：装修抽屉宣纸立柱灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPaperLanternTall: 'Kâğıt fener',
    // 用途：装修抽屉水晶床头台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCrystalBedside: 'Kristal abajur',
    // 用途：装修抽屉云朵吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCloudFlushCeiling: 'Bulut tavan',
    // 用途：装修抽屉星空圆环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blStarryRingCeiling: 'Yıldız halka',
    // 用途：装修抽屉米白双人沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCreamLoveseat: 'Krem koltuk',
    // 用途：装修抽屉焦糖皮沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCaramelLeather: 'Deri koltuk',
    // 用途：装修抽屉L形转角沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsSageSectional: 'L koltuk',
    // 用途：装修抽屉法式贵妃椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsVelvetChaise: 'Jozefin',
    // 用途：装修抽屉暖灰单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsGreyArmchair: 'Gri berjer',
    // 用途：装修抽屉原木茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltOakCoffee: 'Ahşap sehpa',
    // 用途：装修抽屉大理石茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMarbleOval: 'Mermer sehpa',
    // 用途：装修抽屉简约电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMinimalTv: 'TV ünitesi',
    // 用途：装修抽屉壁炉电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltFireplaceTv: 'Şömineli TV',
    // 用途：装修抽屉黑胶影音柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltVinylConsole: 'Plak konsolu',
    // 用途：装修抽屉几何编织毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldGeoRug: 'Desenli halı',
    // 用途：装修抽屉波斯花纹毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldPersianRug: 'İran halısı',
    // 用途：装修抽屉暖杏绒圆毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldRoundPlushRug: 'Pelüş halı',
    // 用途：装修抽屉琴叶榕盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldFiddleFig: 'Fikus lyrata',
    // 用途：装修抽屉龟背竹盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldMonsteraPot: 'Deve tabanı',
    // 用途：装修抽屉钓鱼弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llArchMarbleFloor: 'Kemer lambader',
    // 用途：装修抽屉三脚亚麻立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTripodLinenFloor: 'Üçayak lamba',
    // 用途：装修抽屉彩玻复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTiffanyStandLamp: 'Tiffany lamba',
    // 用途：装修抽屉极简长条壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llLinearWallLight: 'Çizgi aplik',
    // 用途：装修抽屉宫廷火炬立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTorchereGold: 'Meşale lamba',
    // 用途：装修抽屉水晶吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llCrystalFlushCeiling: 'Kristal tavan',
    // 用途：装修抽屉分子魔豆顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llMolecularCeiling: 'Küre avize',
    // 用途：装修抽屉独立白浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btFreeTub: 'Beyaz küvet',
    // 用途：装修抽屉猫脚复古缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btClawfootTub: 'Ayaklı küvet',
    // 用途：装修抽屉玻璃淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btGlassShower: 'Duşakabin',
    // 用途：装修抽屉桧木泡澡桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btHinokiTub: 'Ahşap küvet',
    // 用途：装修抽屉按摩大浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btSpaJacuzzi: 'Jakuzi',
    // 用途：装修抽屉立柱洗手盆家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnPedestalSink: 'Ayaklı lavabo',
    // 用途：装修抽屉原木镜柜台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnOakMirrorVanity: 'Aynalı dolap',
    // 用途：装修抽屉双人大理石台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnDoubleMarble: 'Çift lavabo',
    // 用途：装修抽屉台下盆洗漱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnCeramicCabinet: 'Lavabo dolap',
    // 用途：装修抽屉黄铜洗漱台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnBrassVintage: 'Pirinç lavabo',
    // 用途：装修抽屉防雾镜前灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMirrorBarLight: 'Ayna ışığı',
    // 用途：装修抽屉磨砂球形壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlGlobeWallSconce: 'Küre aplik',
    // 用途：装修抽屉双头黄铜浴灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlTwinBrassSconce: 'İkili aplik',
    // 用途：装修抽屉温泉香薰灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlSpaCandlePillar: 'Spa sütunu',
    // 用途：装修抽屉柔光防水立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlWaterproofTower: 'Banyo kule',
    // 用途：装修抽屉集成暖风顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlHeaterPanelCeiling: 'Isıtmalı ışık',
    // 用途：装修抽屉防雾圆盘顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMistRoundCeiling: 'Banyo tavan',
    // 用途：装修抽屉经典坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfClassicWhite: 'Klasik klozet',
    // 用途：装修抽屉智能马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfSmartBidet: 'Akıllı klozet',
    // 用途：装修抽屉复古高箱马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfVintageHighTank: 'Retro klozet',
    // 用途：装修抽屉壁挂坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfWallHung: 'Asma klozet',
    // 用途：装修抽屉奶油圆马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfCreamRound: 'Krem klozet',
    // 用途：装修抽屉窄缝收纳架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsSlimRack: 'İnce raf',
    // 用途：装修抽屉镜面吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsMirrorWallCab: 'Aynalı raf',
    // 用途：装修抽屉脏衣篮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsLaundryHamper: 'Çamaşır sepeti',
    // 用途：装修抽屉电热毛巾架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsTowelWarmer: 'Havlupan',
    // 用途：装修抽屉清洁储物柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsCleanCloset: 'Temizlik dolabı',
    // 用途：装修抽屉感应小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSensorNightLight: 'Sensörlü ışık',
    // 用途：装修抽屉筒形暖光壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlCylWallLamp: 'Silindir aplik',
    // 用途：装修抽屉原木方框壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodBracketLamp: 'Kare aplik',
    // 用途：装修抽屉窄缝转角立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSlimCornerLamp: 'Köşe lamba',
    // 用途：装修抽屉磨砂灯管壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlFrostedTubeWall: 'Tüp aplik',
    // 用途：装修抽屉极简小吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlMiniDomeCeiling: 'Mini tavan',
    // 用途：装修抽屉原木方吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodSquareCeiling: 'Ahşap tavan',
    // 用途：装修抽屉原木书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdOakStudy: 'Çalışma masası',
    // 用途：装修抽屉双屏电竞桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDualGaming: 'Oyuncu masası',
    // 用途：装修抽屉红木老板桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdExecutiveWood: 'Makam masası',
    // 用途：装修抽屉电动升降桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdStandingDesk: 'Yükselen masa',
    // 用途：装修抽屉建筑绘图台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDraftingTable: 'Çizim masası',
    // 用途：装修抽屉五层原木架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbFiveTierOak: 'Meşe kitaplık',
    // 用途：装修抽屉拱门法式柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbArchFrench: 'Kemerli dolap',
    // 用途：装修抽屉阶梯展示架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbStepDisplay: 'Basamak raf',
    // 用途：装修抽屉玻璃收藏柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbGlassCollector: 'Cam vitrin',
    // 用途：装修抽屉唱片杂志架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbVinylMagRack: 'Plak rafı',
    // 用途：装修抽屉绿罩复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slBankerFloorLamp: 'Yeşil lambader',
    // 用途：装修抽屉长臂护眼壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slArchitectSwing: 'Kollu aplik',
    // 用途：装修抽屉双光阅读立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slReadingColumn: 'Okuma lambası',
    // 用途：装修抽屉画廊射灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slPictureGalleryLight: 'Tablo ışığı',
    // 用途：装修抽屉环形护眼立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slSmartRingFloor: 'Halka lamba',
    // 用途：装修抽屉护眼平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slFullSpecCeiling: 'LED tavan',
    // 用途：装修抽屉实木框吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slOakFrameCeiling: 'Çerçeve tavan',
    // 用途：装修抽屉立式钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmUprightPiano: 'Duvar piyano',
    // 用途：装修抽屉三角钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGrandPiano: 'Kuyruklu piyano',
    // 用途：装修抽屉写生画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmArtEasel: 'Şövale',
    // 用途：装修抽屉电吉他音箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGuitarAmp: 'Gitar amfisi',
    // 用途：装修抽屉陶艺拉坯台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmPotteryWheel: 'Çömlek çarkı',
    // 用途：装修抽屉复古街机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgRetroArcade: 'Atari makinesi',
    // 用途：装修抽屉绿呢台球桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgPoolTable: 'Bilardo',
    // 用途：装修抽屉桌游棋牌桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgBoardGameTable: 'Oyun masası',
    // 用途：装修抽屉投影幕布墙家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgProjectorScreen: 'Sinema perdesi',
    // 用途：装修抽屉迷你调酒吧家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgMiniBar: 'Minibar',
    // 用途：装修抽屉居家跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcTreadmill: 'Koşu bandı',
    // 用途：装修抽屉动感单车家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSpinBike: 'Spinning',
    // 用途：装修抽屉哑铃健身架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcDumbbellRack: 'Dambıl rafı',
    // 用途：装修抽屉缝纫工作台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSewingBench: 'Dikiş masası',
    // 用途：装修抽屉多肉花架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSucculentStand: 'Sukulent rafı',
    // 用途：装修抽屉摄影柔光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStudioSoftbox: 'Softbox ışık',
    // 用途：装修抽屉霓虹氛围壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlNeonWallBar: 'Neon şerit',
    // 用途：装修抽屉炫彩转角灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlRgbCornerPole: 'RGB köşe',
    // 用途：装修抽屉舞台聚光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStageSpotlight: 'Sahne spotu',
    // 用途：装修抽屉熔岩氛围立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlLavaAmbientLamp: 'Lav lambası',
    // 用途：装修抽屉幻彩星环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlHaloRgbCeiling: 'RGB halka',
    // 用途：装修抽屉几何六边顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlGeoGridCeiling: 'Altıgen LED',
  },
};
