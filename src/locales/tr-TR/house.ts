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
  // 用途：大地图底部房屋屋顶选色面板标题前缀（面板宽 300–512px，16px 字）｜上限：全角 8／半角 16
  roofColorTitle: 'Çatı rengi',
  // 用途：房屋屋顶选色面板标题中标注当前房型默认原色（16px 字）｜上限：全角 4／半角 8
  roofColorDefaultTag: 'Standart',
  // 用途：成功保存房屋屋顶颜色后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  roofColorSaved: 'Çatı rengi değiştirildi',
  roofColors: {
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    terracotta: 'Kiremit',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    slate: 'Arduvaz',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    verdigris: 'Bakır yeşili',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    crimson: 'Kızıl',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    amber: 'Kehribar',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    forest: 'Çam yeşili',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    cobalt: 'Kobalt mavi',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    sky: 'Gök mavisi',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    plum: 'Lavanta',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    rose: 'Sakura pembe',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    walnut: 'Ceviz',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    charcoal: 'Obsidyen',
  },
  // 用途：房屋室内顶部栏返回庄园按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  exit: 'Çiftliğe',
  // 用途：房屋室内装修面板入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  decorate: 'Dekore et',
  moveIn: {
    // 用途：房屋未达到入住条件时，室内左上房屋名下方的提示胶囊，右侧带「？」（320px 竖屏文字宽 151px，14px 字）｜上限：全角 10／半角 19
    hint: 'Henüz oturulamaz',
    // 用途：点按入住提示「？」后机器人讲解的第一句（开场教学式头顶气泡，逐句点按推进，男女机器人共用）｜上限：每行全角 17／半角 32，最多 4 行
    lead: 'Taşınma denetimi başarısız. Gerekli eşyalar tamamlanınca Sahip buraya yerleşebilir.',
    // 用途：机器人讲解缺少的家具，items 为装修抽屉小标题（house.subs.*）列表，至多 5 项；「」内与装修按钮（house.decorate）一致｜上限：每行全角 17／半角 32，最多 4 行（含列表）
    furniture: 'Eksik mobilyalar: {items}. 「Dekore et」 bölümünü aç ve her türden bir tane yerleştir.',
    // 用途：机器人讲解部分房间缺灯，count 为缺灯房间数，同时在画面中高亮这些房间的地板；不写房间名，玩家可自由决定房间用途｜上限：每行全角 17／半角 32，最多 4 行
    lights: 'Lambası olmayan oda sayısı: {count}, zeminleri parlıyor. Her birine en az bir lamba koy.',
    // 用途：机器人讲解全部房间都缺灯｜上限：每行全角 17／半角 32，最多 4 行
    lightsAll: 'Hiçbir odada lamba yok. Her odaya en az bir lamba koy.',
  },
  furnishing: {
    // 用途：房屋合格且仍有房间未布置时，室内左上房屋名下方的提示胶囊，右侧「？」；done、total 为房间数（320px 竖屏文字宽 151px，14px 字，放不下时缩小）｜上限：全角 10／半角 19
    hint: 'Döşenen {done}/{total}',
    // 用途：点按布置提示「？」后机器人讲解的第一句，说明布置房间的好处（头顶气泡，男女机器人共用）｜上限：每行全角 17／半角 32，最多 4 行
    lead: 'Ev oturulabilir olunca, döşenen her oda günlük hediye kapsülü sınırını yükseltir.',
    // 用途：机器人讲解的第二句，count 为未布置房间数，pieces 为每间所需家具件数，同时高亮这些房间的地板｜上限：每行全角 17／半角 32，最多 4 行
    rooms: 'Döşenecek oda sayısı: {count}, zeminleri parlıyor. Her birine {pieces} farklı mobilya koy; lambalar sayılmaz.',
  },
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
  // 用途：首次解锁并应用地板时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedFloor: 'Zemin uygulandı ve açıldı',
  // 用途：首次解锁并应用墙面时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedWall: 'Duvar uygulandı ve açıldı',
  // 用途：首次解锁并应用内门时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedDoor: 'Kapı uygulandı ve açıldı',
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
  // 用途：购买家具或解锁材质时铂金币不足的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shellShort: 'Platin sikke yetersiz',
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
    // 用途：室内单间房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    studioRoom: 'Stüdyo',
    // 用途：室内卫浴间房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    washroom: 'Banyo WC',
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
    // 用途：装修抽屉胡桃筏板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    walnutRaft: 'Ceviz sal',
    // 用途：装修抽屉枫木篮编材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mapleBasket: 'Akçaağaç',
    // 用途：装修抽屉雪松梯纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarLadder: 'Sedir',
    // 用途：装修抽屉青竹席材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooMat: 'Bambu örgü',
    // 用途：装修抽屉松木井框材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineCabin: 'Çam kafes',
    // 用途：装修抽屉柚木甲板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    teakDeck: 'Tik tahta',
    // 用途：装修抽屉白蜡交织材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ashWeave: 'Dişbudak',
    // 用途：装修抽屉软木拼片材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    corkPatch: 'Mantar',
    // 用途：装修抽屉栗木双轨材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    chestnutRail: 'Çift ray',
    // 用途：装修抽屉桦木阶梯材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    birchSteps: 'Huş parke',
    // 用途：装修抽屉地铁砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    metroBond: 'Metro karo',
    // 用途：装修抽屉青石叠铺材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slateStack: 'Kayrak',
    // 用途：装修抽屉砂岩板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sandFlag: 'Kumtaşı',
    // 用途：装修抽屉熔岩碎拼材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lavaPaver: 'Lav taşı',
    // 用途：装修抽屉白垩十字材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    chalkCross: 'Ak haç',
    // 用途：装修抽屉陶土风车材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    clayPinwheel: 'Fırıldak',
    // 用途：装修抽屉碧玉方胜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeSquare: 'Yeşim taşı',
    // 用途：装修抽屉冰晶砌块材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    iceBrick: 'Buz blok',
    // 用途：装修抽屉玄岩跑道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    basaltTrack: 'Bazalt yol',
    // 用途：装修抽屉珍珠八角材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlOctagon: 'Sekizgen',
    // 用途：装修抽屉柠檬桌格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonGingham: 'Limon kare',
    // 用途：装修抽屉薄荷缎带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintRibbon: 'Mint şerit',
    // 用途：装修抽屉珊瑚花窗材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    coralPlus: 'Mercan',
    // 用途：装修抽屉海浪纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanWave: 'Dalga',
    // 用途：装修抽屉牛仔针脚材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    denimStitch: 'Kot dikişi',
    // 用途：装修抽屉丁香蝴蝶结材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lilacBow: 'Fiyonk',
    // 用途：装修抽屉蜜糖蜂巢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    honeyComb: 'Petek',
    // 用途：装修抽屉西瓜切片材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonSlice: 'Karpuz',
    // 用途：装修抽屉巧克力块材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cocoaBar: 'Çikolata',
    // 用途：装修抽屉莓果格呢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    berryTartan: 'Mor ekose',
    // 用途：装修抽屉水墨迷宫材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    inkMaze: 'Labirent',
    // 用途：装修抽屉金边回纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldKey: 'Altın hat',
    // 用途：装修抽屉玫瑰花心材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    roseBloom: 'Gül özü',
    // 用途：装修抽屉蓝星拼花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    azureStar: 'Gök yıldız',
    // 用途：装修抽屉苔绿步道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mossPath: 'Yosun yolu',
    // 用途：装修抽屉琥珀纸鸢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    amberKite: 'Uçurtma',
    // 用途：装修抽屉紫晶沙漏材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    violetHourglass: 'Kum saati',
    // 用途：装修抽屉余烬箭羽材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    emberArrow: 'Kor ok',
    // 用途：装修抽屉日光放射材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunburst: 'Gün ışığı',
    // 用途：装修抽屉象牙折扇材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryFan: 'Ak yelpaze',
    // 用途：装修抽屉王室徽印材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    royalSeal: 'Hanedan',
    // 用途：装修抽屉泻湖菱花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lagoonDiamond: 'Lagun',
    // 用途：装修抽屉欧泊罗盘材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    opalCompass: 'Pusula',
    // 用途：装修抽屉红宝三叶材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyTrefoil: 'Üç yaprak',
    // 用途：装修抽屉午夜星轨材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    midnightOrbit: 'Yörünge',
    // 用途：装修抽屉铜齿轮材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperGear: 'Bakır çark',
    // 用途：装修抽屉翡翠盘结材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    emeraldKnot: 'Düğüm',
    // 用途：装修抽屉黑玛瑙艺纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    onyxDeco: 'Oniks',
    // 用途：装修抽屉青瓷莲花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    porcelainLotus: 'Nilüfer',
    // 用途：装修抽屉彩棱拼毯材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    prismQuilt: 'Kırkyama',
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
    // 用途：装修抽屉亚麻宽带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    linenBand: 'Keten bant',
    // 用途：装修抽屉燕麦板条材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oatBattens: 'Yulaf',
    // 用途：装修抽屉粉桃护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blushDado: 'Pembe pano',
    // 用途：装修抽屉松木横墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineLodge: 'Çam tahta',
    // 用途：装修抽屉竹节屏风材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooScreen: 'Bambu',
    // 用途：装修抽屉红陶砌墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terracottaBond: 'Kiremit',
    // 用途：装修抽屉海蓝搭板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    seaShiplap: 'Mavi tahta',
    // 用途：装修抽屉云白砌石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cloudBlock: 'Ak taş',
    // 用途：装修抽屉藤编墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    wickerReed: 'Hasır örgü',
    // 用途：装修抽屉雪松细栅材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarSlats: 'Sedir çıta',
    // 用途：装修抽屉薄荷长砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintMetro: 'Mint karo',
    // 用途：装修抽屉靛蓝小格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    indigoCheck: 'Çivit kare',
    // 用途：装修抽屉奶油贝边材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    butterScallop: 'Krem kabuk',
    // 用途：装修抽屉蜜瓜条纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonStripe: 'Kavun',
    // 用途：装修抽屉紫丁香格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lilacLattice: 'Lila kafes',
    // 用途：装修抽屉海潮腰线材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanTide: 'Gelgit',
    // 用途：装修抽屉焦糖格呢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    caramelPlaid: 'Karamel',
    // 用途：装修抽屉橄榄马赛克材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oliveMosaic: 'Zeytin',
    // 用途：装修抽屉珊瑚编带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    coralBraid: 'Örgü bant',
    // 用途：装修抽屉珍珠串材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlBeads: 'İnciler',
    // 用途：装修抽屉雏菊花田材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    daisyField: 'Papatya',
    // 用途：装修抽屉郁金香园材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tulipGarden: 'Lalelik',
    // 用途：装修抽屉蕨叶纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    fernFrond: 'Eğrelti',
    // 用途：装修抽屉盆栽仙人掌材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cactusPot: 'Kaktüs',
    // 用途：装修抽屉双樱桃材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cherryPair: 'İki kiraz',
    // 用途：装修抽屉柠檬树材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonTree: 'Limon dalı',
    // 用途：装修抽屉新芽花边材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sproutRow: 'Filizler',
    // 用途：装修抽屉雪松林材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowPines: 'Karlı çam',
    // 用途：装修抽屉莲池材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lotusPond: 'Lotus gölü',
    // 用途：装修抽屉秋枫材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    autumnMaple: 'Sonbahar',
    // 用途：装修抽屉晴空纸鸢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    skyKites: 'Uçurtmalar',
    // 用途：装修抽屉暮色街景材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    duskSkyline: 'Akşamüstü',
    // 用途：装修抽屉雪山峰材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    alpinePeaks: 'Zirveler',
    // 用途：装修抽屉海军船锚材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    navyAnchor: 'Çapa',
    // 用途：装修抽屉彩虹拱材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rainbowArch: 'Gökkuşağı',
    // 用途：装修抽屉星月夜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    moonStars: 'Ay yıldız',
    // 用途：装修抽屉糖果城堡材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    candyCastle: 'Şeker şato',
    // 用途：装修抽屉像素心材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pixelHearts: 'Kalpler',
    // 用途：装修抽屉琴键墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pianoKeys: 'Tuşlar',
    // 用途：装修抽屉冰雪花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowFlake: 'Kar tanesi',
    // 用途：装修抽屉翠玉回纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeFret: 'Yeşim',
    // 用途：装修抽屉红绒帷幔材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyVelvet: 'Al kadife',
    // 用途：装修抽屉黄铜拱廊材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brassArcade: 'Kemerler',
    // 用途：装修抽屉乌木艺纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ebonyDeco: 'Abanoz',
    // 用途：装修抽屉贝母镶板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    shellInlay: 'Sedef',
    // 用途：装修抽屉红铜管道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperPipes: 'Bakır boru',
    // 用途：装修抽屉蓝宝石纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sapphireGem: 'Safir',
    // 用途：装修抽屉象牙立柱材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryPillar: 'Ak sütun',
    // 用途：装修抽屉庆典旗帜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    galaPennant: 'Flamalar',
    // 用途：装修抽屉太阳神殿材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunTemple: 'Güneş',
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
    // 用途：装修抽屉雪松拼板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarPlankDoor: 'Sedir kapı',
    // 用途：装修抽屉谷仓斜撑门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    barnBraceDoor: 'Ambar',
    // 用途：装修抽屉枫木框门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mapleShakerDoor: 'Akçaağaç',
    // 用途：装修抽屉松木十字门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineCrossDoor: 'Çam çapraz',
    // 用途：装修抽屉藤编门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rattanDoor: 'Rattan',
    // 用途：装修抽屉百叶门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    louverDoor: 'Panjur',
    // 用途：装修抽屉胡桃梯格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    walnutLadderDoor: 'Ceviz',
    // 用途：装修抽屉竹节门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooDoor: 'Boğumlu',
    // 用途：装修抽屉蜜色竖板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    honeyBoardDoor: 'Bal rengi',
    // 用途：装修抽屉柚木箭纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    teakChevronDoor: 'Tik ok',
    // 用途：装修抽屉薄荷窄窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintSlotDoor: 'Mint cam',
    // 用途：装修抽屉樱桃方窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cherryHatchDoor: 'Kiraz cam',
    // 用途：装修抽屉靛蓝格窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    indigoGridDoor: 'Çivit cam',
    // 用途：装修抽屉柠檬舷窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonPortDoor: 'Lomboz',
    // 用途：装修抽屉玫瑰扇窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    roseFanDoor: 'Yelpaze',
    // 用途：装修抽屉天蓝双窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    skyTwinDoor: 'İkiz cam',
    // 用途：装修抽屉芦苇屏门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    reedScreenDoor: 'Kamış',
    // 用途：装修抽屉珍珠气窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlTransomDoor: 'Üst cam',
    // 用途：装修抽屉琥珀长窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    amberPaneDoor: 'Kehribar',
    // 用途：装修抽屉冰晶像素门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    icePixelDoor: 'Buz piksel',
    // 用途：装修抽屉阁楼钢门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    loftSteelDoor: 'Çelik',
    // 用途：装修抽屉保险库门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    safeDialDoor: 'Kasa',
    // 用途：装修抽屉竞速条纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    racingDoor: 'Yarış',
    // 用途：装修抽屉铜铆钉门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperBoltDoor: 'Bakır çivi',
    // 用途：装修抽屉信号灯门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    signalDoor: 'Sinyal',
    // 用途：装修抽屉气闸舱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    airlockDoor: 'Basınçlı',
    // 用途：装修抽屉地铁车门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    metroDoor: 'Metro',
    // 用途：装修抽屉录音棚门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    studioDoor: 'Stüdyo',
    // 用途：装修抽屉电路板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    circuitDoor: 'Devre',
    // 用途：装修抽屉货箱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cargoDoor: 'Kargo',
    // 用途：装修抽屉森林门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    forestDoor: 'Orman',
    // 用途：装修抽屉郁金香门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tulipDoor: 'Lale',
    // 用途：装修抽屉落日门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunsetDoor: 'Gün batımı',
    // 用途：装修抽屉浪花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanDoor: 'Köpük',
    // 用途：装修抽屉雪花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowDoor: 'Kar tanesi',
    // 用途：装修抽屉爱心门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    heartDoor: 'Kalp',
    // 用途：装修抽屉猫爪门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pawDoor: 'Pati',
    // 用途：装修抽屉钢琴门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pianoDoor: 'Piyano',
    // 用途：装修抽屉火箭门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rocketDoor: 'Roket',
    // 用途：装修抽屉城堡门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    castleDoor: 'Kale',
    // 用途：装修抽屉翠玉环门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeRingDoor: 'Halkalı',
    // 用途：装修抽屉红宝徽门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyCrestDoor: 'Yakut arma',
    // 用途：装修抽屉乌木阶纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ebonyStepDoor: 'Basamaklı',
    // 用途：装修抽屉象牙拱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryArchDoor: 'Ak kemer',
    // 用途：装修抽屉孔雀翎门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peacockDoor: 'Tavus tüyü',
    // 用途：装修抽屉莲花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lotusDoor: 'Lotus',
    // 用途：装修抽屉王冠门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    royalCrownDoor: 'Taç',
    // 用途：装修抽屉彩拼花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mosaicDoor: 'Mozaik',
    // 用途：装修抽屉星辰门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    starGateDoor: 'Yıldızlar',
    // 用途：装修抽屉日芒门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunRayDoor: 'Işın',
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
