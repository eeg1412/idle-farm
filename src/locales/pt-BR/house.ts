// 房屋室内 3D 装修玩法界面的全部文字：加载与视角工具栏、状态提示、分类页签、房间名称、家具子分类、地板／墙面材质、门样式与 139 件家具名称。
export default {
  // 用途：进入房屋室内时的加载遮罩提示文字（居中宽 260px，16px 字）｜上限：全角 16／半角 29
  loading: 'Entrando na casa…',
  // 用途：未自定义名称时进入房屋加载界面及直达房屋冷启动开屏的带序号默认标题（保留兼容键），name 为房屋类型名称，id 为房屋持久化编号（居中宽 260px，22px 字）｜上限：全角 12／半角 22
  loadingTitle: '{name} #{id}',
  // 用途：首次摆放房屋后弹出的房屋命名弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  nameConfirmTitle: 'Nomear casa',
  // 用途：点击房屋气泡改名按钮后弹出的修改名称弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  renameTitle: 'Renomear casa',
  // 用途：房屋命名与改名输入框为空时的占位提示（输入框内宽 220px，16px 字）｜上限：全角 13／半角 25
  namePlaceholder: 'Digite o nome da casa',
  // 用途：房屋命名或改名提交空名称时的红字校验提示（浮字宽 280px，16px 字）｜上限：全角 17／半角 31
  nameEmpty: 'Digite um nome para a casa',
  // 用途：成功保存房屋名称后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  renamed: 'Nome da casa salvo',
  // 用途：房屋室内顶部栏返回庄园按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  exit: 'À fazenda',
  // 用途：房屋室内装修面板入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  decorate: 'Decorar',
  // 用途：房屋室内视角工具栏左转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateLeft: 'Giro esq.',
  // 用途：房屋室内视角工具栏右转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateRight: 'Giro dir.',
  // 用途：房屋室内视角工具栏重置视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  resetView: 'Redefinir',
  // 用途：房屋室内墙体显示切换按钮（半墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeHalf: 'Meia',
  // 用途：房屋室内墙体显示切换按钮（全墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeFull: 'Inteira',
  // 用途：房屋室内墙体显示切换按钮（低墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeLow: 'Baixa',
  // 用途：房屋室内灯光切换按钮（开灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOn: 'Com luz',
  // 用途：房屋室内灯光切换按钮（关灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOff: 'Sem luz',
  // 用途：灯光家具编辑底栏白光色温模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightWhite: 'Branca',
  // 用途：灯光家具编辑底栏彩光色相模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightColor: 'Cor',
  // 用途：灯光家具编辑底栏亮度拉杆左侧标签（宽 44px，12px 字）｜上限：全角 3／半角 6
  lightBrightness: 'Brilho',
  // 用途：灯光家具编辑底栏恢复默认颜色与亮度按钮（宽 52px，12px 字）｜上限：全角 4／半角 7
  lightReset: 'Padrão',
  // 用途：仅修改灯光颜色或亮度并确认后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  lightUpdated: 'Luz salva',
  // 用途：地板与墙面材质铺设面板全屋应用按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  applyAll: 'Casa toda',
  // 用途：地板与墙面材质铺设时的顶部引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapRoomHint: 'Toque num cômodo e confirme',
  // 用途：门样式更换时的底部操作栏引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapDoorHint: 'Toque numa porta e confirme',
  // 用途：地板、墙面或门草稿无改动时点击确认的顶部提示（宽 260px，14px 字，按任务卡收紧）｜上限：全角 16／半角 29
  noSurfaceChanges: 'Escolha antes o que trocar',
  // 用途：材质卡片底部已解锁状态文字（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11
  owned: 'Liberado',
  // 用途：解锁地板或墙面材质后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  unlocked: 'Material liberado',
  // 用途：材质应用到房间后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  applied: 'Aplicado',
  // 用途：家具摆放完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Colocado',
  // 用途：家具移动完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Movido',
  // 用途：家具收回库存后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  retrieved: 'Guardado no estoque',
  // 用途：家具当前位置冲突或越界时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  cannotPlace: 'Não dá para colocar aqui',
  // 用途：壁挂或靠墙家具未贴墙时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  wallRequired: 'Precisa ficar na parede',
  // 用途：房间内无可用空位摆放家具时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noValidSpot: 'Sem espaço neste cômodo',
  // 用途：购买家具或解锁材质时装饰贝不足的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shellShort: 'Faltam conchas decorativas',
  // 用途：家具卡片库存数量行，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  stock: 'Est. ×{count}',
  // 用途：家具卡片占地格数角标，w、d 为长宽格数（角标宽 52px，11px 字）｜上限：全角 4／半角 8
  sizeTag: '{w}×{d}',
  // 用途：地毯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerFloor: 'Tapete',
  // 用途：壁挂类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerWall: 'Parede',
  // 用途：吸顶灯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerCeiling: 'Teto',
  tabs: {
    // 用途：房屋装修抽屉地板主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    floors: 'Pisos',
    // 用途：房屋装修抽屉墙面主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    walls: 'Paredes',
    // 用途：房屋装修抽屉门主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    doors: 'Portas',
    // 用途：房屋装修抽屉厨房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    kitchen: 'Cozinha',
    // 用途：房屋装修抽屉卧室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bedroom: 'Quarto',
    // 用途：房屋装修抽屉客厅主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    living: 'Sala',
    // 用途：房屋装修抽屉浴室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bathroom: 'Banheiro',
    // 用途：房屋装修抽屉厕所主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    toilet: 'Lavabo',
    // 用途：房屋装修抽屉书房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    study: 'Estudo',
    // 用途：房屋装修抽屉兴趣房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    hobby: 'Hobby',
  },
  rooms: {
    // 用途：室内客厅房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    living: 'Sala',
    // 用途：室内厨房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    kitchen: 'Cozinha',
    // 用途：室内主卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bedroom: 'Suíte',
    // 用途：室内客卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBedroom: 'Hóspedes',
    // 用途：室内浴室房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bathroom: 'Banheiro',
    // 用途：室内客卫房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBathroom: 'Banho social',
    // 用途：室内厕所房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    toilet: 'Lavabo',
    // 用途：室内书房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    study: 'Escritório',
    // 用途：室内兴趣房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    hobby: 'Sala hobby',
  },
  subs: {
    // 用途：装修抽屉厨房厨柜灶台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenCounter: 'Bancadas',
    // 用途：装修抽屉厨房餐桌椅二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenDining: 'Jantar',
    // 用途：装修抽屉厨房冰箱电器二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenAppliance: 'Eletros',
    // 用途：装修抽屉厨房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenLighting: 'Iluminação',
    // 用途：装修抽屉卧室床铺二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomBed: 'Camas',
    // 用途：装修抽屉卧室衣柜斗柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomWardrobe: 'Armários',
    // 用途：装修抽屉卧室床头梳妆二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomVanity: 'Penteadeira',
    // 用途：装修抽屉卧室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomLighting: 'Iluminação',
    // 用途：装修抽屉客厅沙发二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingSofa: 'Sofás',
    // 用途：装修抽屉客厅茶几电视柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingTableTv: 'Mesas e TV',
    // 用途：装修抽屉客厅地毯绿植二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingDecor: 'Decoração',
    // 用途：装修抽屉客厅照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingLighting: 'Iluminação',
    // 用途：装修抽屉浴室浴缸淋浴二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomTub: 'Banheiras',
    // 用途：装修抽屉浴室洗漱台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomVanity: 'Gabinetes',
    // 用途：装修抽屉浴室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomLighting: 'Iluminação',
    // 用途：装修抽屉厕所马桶坐便二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletFixture: 'Sanitários',
    // 用途：装修抽屉厕所卫浴收纳二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletStorage: 'Armários',
    // 用途：装修抽屉厕所照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletLighting: 'Iluminação',
    // 用途：装修抽屉书房书桌电脑桌二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyDesk: 'Mesas',
    // 用途：装修抽屉书房书架展示柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyBookcase: 'Estantes',
    // 用途：装修抽屉书房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyLighting: 'Iluminação',
    // 用途：装修抽屉兴趣房音乐艺术二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyMusicArt: 'Música/Arte',
    // 用途：装修抽屉兴趣房影音电玩二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyGameMedia: 'Jogos/Mídia',
    // 用途：装修抽屉兴趣房运动手作二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyCraftSport: 'Esporte/DIY',
    // 用途：装修抽屉兴趣房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyLighting: 'Iluminação',
  },
  floors: {
    // 用途：装修抽屉暖橡木地板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakPlank: 'Carvalho',
    // 用途：装修抽屉奶白釉面砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ceramicTile: 'Piso creme',
    // 用途：装修抽屉法式鱼骨木材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    herringbone: 'Chevron',
    // 用途：装修抽屉棋盘大理石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    marbleCheck: 'Piso xadrez',
    // 用途：装修抽屉暖石水磨石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terrazzo: 'Granilite',
  },
  walls: {
    // 用途：装修抽屉奶白灰泥墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    creamPlaster: 'Estuque',
    // 用途：装修抽屉鼠尾草护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sageWainscot: 'Boiserie',
    // 用途：装修抽屉暖陶文化砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brickLoft: 'Tijolinho',
    // 用途：装修抽屉海风条纹纸材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blueStripe: 'Listra azul',
    // 用途：装修抽屉鎏金雕花墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldPanel: 'Painel ouro',
  },
  doors: {
    // 用途：装修抽屉原木实木门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakDoor: 'Carvalho',
    // 用途：装修抽屉法式白格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    whiteFrenchDoor: 'Francesa',
    // 用途：装修抽屉磨砂玻璃门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    frostedBathDoor: 'Vidro fosco',
    // 用途：装修抽屉拱形复古门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    archWoodDoor: 'Arco retrô',
    // 用途：装修抽屉鎏金雕花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    gildedPalaceDoor: 'Dourada',
  },
  furniture: {
    // 用途：装修抽屉原木燃气灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcGasStove: 'Fogão madeira',
    // 用途：装修抽屉乡村砖砌灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBrickHearth: 'Fogão tijolo',
    // 用途：装修抽屉不锈钢台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcSteelPrep: 'Bancada inox',
    // 用途：装修抽屉大理石岛台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcMarbleIsland: 'Ilha mármore',
    // 用途：装修抽屉暖木烘焙台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBakeryBench: 'Balcão pão',
    // 用途：装修抽屉橡木餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdOakFour: 'Mesa carvalho',
    // 用途：装修抽屉圆形咖啡桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdRoundCafe: 'Mesa café',
    // 用途：装修抽屉乡村长餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdLongFarm: 'Mesa rural',
    // 用途：装修抽屉法式白餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdFrenchWhite: 'Mesa branca',
    // 用途：装修抽屉大理石宴桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdBanquetMarble: 'Mesa mármore',
    // 用途：装修抽屉薄荷冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaMintFridge: 'Geladeira menta',
    // 用途：装修抽屉双门大冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaDoubleFridge: 'Geladeira dupla',
    // 用途：装修抽屉咖啡角柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaCoffeeBar: 'Cantinho café',
    // 用途：装修抽屉双层烤箱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaOvenTower: 'Forno duplo',
    // 用途：装修抽屉净水直饮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaWaterStation: 'Bebedouro',
    // 用途：装修抽屉暖木厨台壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klWarmBarSconce: 'Luz madeira',
    // 用途：装修抽屉复古铜鹅颈灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klCopperGooseneck: 'Arandela cobre',
    // 用途：装修抽屉餐边弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klDiningFloorArc: 'Luminária arco',
    // 用途：装修抽屉玻璃罐小台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMasonJarLamp: 'Abajur pote',
    // 用途：装修抽屉大理石柱台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMarblePillarLamp: 'Abajur mármore',
    // 用途：装修抽屉防油平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klFlushPanelCeiling: 'Plafon plano',
    // 用途：装修抽屉四头轨道顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klTrackSpotCeiling: 'Trilho spots',
    // 用途：装修抽屉橡木单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbOakSingle: 'Cama solteiro',
    // 用途：装修抽屉温馨双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCozyDouble: 'Cama casal',
    // 用途：装修抽屉法式铁艺床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbFrenchIron: 'Cama ferro',
    // 用途：装修抽屉四柱帷幔床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCanopyGrand: 'Cama dossel',
    // 用途：装修抽屉日式榻榻米家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbTatamiLow: 'Tatame',
    // 用途：装修抽屉橡木双门柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwOakDouble: 'Guarda-roupa',
    // 用途：装修抽屉白漆百叶柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWhiteLouver: 'Armário branco',
    // 用途：装修抽屉胡桃六斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWalnutChest: 'Cômoda nogueira',
    // 用途：装修抽屉玻璃衣帽柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwGlassDisplay: 'Closet vidro',
    // 用途：装修抽屉雕花大衣橱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwCarvedArmoire: 'Armário talha',
    // 用途：装修抽屉原木床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOakNightstand: 'Criado-mudo',
    // 用途：装修抽屉奶油梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvCreamDresser: 'Penteadeira',
    // 用途：装修抽屉法式化妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOvalVanity: 'Toucador oval',
    // 用途：装修抽屉台灯小边柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvLampSideboard: 'Mesinha luz',
    // 用途：装修抽屉实木穿衣镜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvFullMirror: 'Espelho chão',
    // 用途：装修抽屉百褶落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPleatedFloor: 'Abajur chão',
    // 用途：装修抽屉柔光圆月灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blMoonNightLamp: 'Luz lua',
    // 用途：装修抽屉黄铜床头壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blBrassWallSconce: 'Arandela latão',
    // 用途：装修抽屉宣纸立柱灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPaperLanternTall: 'Lanterna papel',
    // 用途：装修抽屉水晶床头台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCrystalBedside: 'Abajur cristal',
    // 用途：装修抽屉云朵吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCloudFlushCeiling: 'Plafon nuvem',
    // 用途：装修抽屉星空圆环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blStarryRingCeiling: 'Aro estelar',
    // 用途：装修抽屉米白双人沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCreamLoveseat: 'Sofá creme',
    // 用途：装修抽屉焦糖皮沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCaramelLeather: 'Sofá couro',
    // 用途：装修抽屉L形转角沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsSageSectional: 'Sofá em L',
    // 用途：装修抽屉法式贵妃椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsVelvetChaise: 'Recamier',
    // 用途：装修抽屉暖灰单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsGreyArmchair: 'Poltrona cinza',
    // 用途：装修抽屉原木茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltOakCoffee: 'Mesa centro',
    // 用途：装修抽屉大理石茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMarbleOval: 'Mesa oval',
    // 用途：装修抽屉简约电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMinimalTv: 'Rack TV',
    // 用途：装修抽屉壁炉电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltFireplaceTv: 'Rack lareira',
    // 用途：装修抽屉黑胶影音柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltVinylConsole: 'Rack vinil',
    // 用途：装修抽屉几何编织毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldGeoRug: 'Tapete geo',
    // 用途：装修抽屉波斯花纹毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldPersianRug: 'Tapete persa',
    // 用途：装修抽屉暖杏绒圆毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldRoundPlushRug: 'Tapete felpa',
    // 用途：装修抽屉琴叶榕盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldFiddleFig: 'Ficus lira',
    // 用途：装修抽屉龟背竹盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldMonsteraPot: 'Costela-adão',
    // 用途：装修抽屉钓鱼弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llArchMarbleFloor: 'Arco mármore',
    // 用途：装修抽屉三脚亚麻立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTripodLinenFloor: 'Tripé linho',
    // 用途：装修抽屉彩玻复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTiffanyStandLamp: 'Abajur Tiffany',
    // 用途：装修抽屉极简长条壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llLinearWallLight: 'Barra parede',
    // 用途：装修抽屉宫廷火炬立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTorchereGold: 'Tocha ouro',
    // 用途：装修抽屉水晶吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llCrystalFlushCeiling: 'Plafon cristal',
    // 用途：装修抽屉分子魔豆顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llMolecularCeiling: 'Lustre bolhas',
    // 用途：装修抽屉独立白浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btFreeTub: 'Banheira',
    // 用途：装修抽屉猫脚复古缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btClawfootTub: 'Banheira retrô',
    // 用途：装修抽屉玻璃淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btGlassShower: 'Box chuveiro',
    // 用途：装修抽屉桧木泡澡桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btHinokiTub: 'Ofurô hinoki',
    // 用途：装修抽屉按摩大浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btSpaJacuzzi: 'Jacuzzi',
    // 用途：装修抽屉立柱洗手盆家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnPedestalSink: 'Pia coluna',
    // 用途：装修抽屉原木镜柜台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnOakMirrorVanity: 'Espelheira',
    // 用途：装修抽屉双人大理石台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnDoubleMarble: 'Pia dupla',
    // 用途：装修抽屉台下盆洗漱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnCeramicCabinet: 'Gabinete pia',
    // 用途：装修抽屉黄铜洗漱台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnBrassVintage: 'Pia latão',
    // 用途：装修抽屉防雾镜前灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMirrorBarLight: 'Luz espelho',
    // 用途：装修抽屉磨砂球形壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlGlobeWallSconce: 'Arandela globo',
    // 用途：装修抽屉双头黄铜浴灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlTwinBrassSconce: 'Arandela dupla',
    // 用途：装修抽屉温泉香薰灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlSpaCandlePillar: 'Coluna spa',
    // 用途：装修抽屉柔光防水立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlWaterproofTower: 'Torre banho',
    // 用途：装修抽屉集成暖风顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlHeaterPanelCeiling: 'Plafon calor',
    // 用途：装修抽屉防雾圆盘顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMistRoundCeiling: 'Plafon banho',
    // 用途：装修抽屉经典坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfClassicWhite: 'Vaso clássico',
    // 用途：装修抽屉智能马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfSmartBidet: 'Vaso smart',
    // 用途：装修抽屉复古高箱马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfVintageHighTank: 'Vaso retrô',
    // 用途：装修抽屉壁挂坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfWallHung: 'Vaso suspenso',
    // 用途：装修抽屉奶油圆马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfCreamRound: 'Vaso creme',
    // 用途：装修抽屉窄缝收纳架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsSlimRack: 'Rack fino',
    // 用途：装修抽屉镜面吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsMirrorWallCab: 'Armário espelho',
    // 用途：装修抽屉脏衣篮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsLaundryHamper: 'Cesto roupa',
    // 用途：装修抽屉电热毛巾架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsTowelWarmer: 'Toalheiro',
    // 用途：装修抽屉清洁储物柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsCleanCloset: 'Multiúso',
    // 用途：装修抽屉感应小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSensorNightLight: 'Luz sensor',
    // 用途：装修抽屉筒形暖光壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlCylWallLamp: 'Arandela tubo',
    // 用途：装修抽屉原木方框壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodBracketLamp: 'Arandela cubo',
    // 用途：装修抽屉窄缝转角立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSlimCornerLamp: 'Luz canto',
    // 用途：装修抽屉磨砂灯管壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlFrostedTubeWall: 'Tubo parede',
    // 用途：装修抽屉极简小吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlMiniDomeCeiling: 'Plafon mini',
    // 用途：装修抽屉原木方吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodSquareCeiling: 'Plafon madeira',
    // 用途：装修抽屉原木书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdOakStudy: 'Escrivaninha',
    // 用途：装修抽屉双屏电竞桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDualGaming: 'Mesa gamer',
    // 用途：装修抽屉红木老板桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdExecutiveWood: 'Mesa mogno',
    // 用途：装修抽屉电动升降桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdStandingDesk: 'Mesa elétrica',
    // 用途：装修抽屉建筑绘图台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDraftingTable: 'Prancheta',
    // 用途：装修抽屉五层原木架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbFiveTierOak: 'Estante alta',
    // 用途：装修抽屉拱门法式柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbArchFrench: 'Cristaleira',
    // 用途：装修抽屉阶梯展示架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbStepDisplay: 'Estante degrau',
    // 用途：装修抽屉玻璃收藏柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbGlassCollector: 'Vitrine vidro',
    // 用途：装修抽屉唱片杂志架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbVinylMagRack: 'Revisteiro LP',
    // 用途：装修抽屉绿罩复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slBankerFloorLamp: 'Abajur verde',
    // 用途：装修抽屉长臂护眼壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slArchitectSwing: 'Braço parede',
    // 用途：装修抽屉双光阅读立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slReadingColumn: 'Coluna leitura',
    // 用途：装修抽屉画廊射灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slPictureGalleryLight: 'Spot quadro',
    // 用途：装修抽屉环形护眼立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slSmartRingFloor: 'Ring light',
    // 用途：装修抽屉护眼平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slFullSpecCeiling: 'Plafon LED',
    // 用途：装修抽屉实木框吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slOakFrameCeiling: 'Plafon moldura',
    // 用途：装修抽屉立式钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmUprightPiano: 'Piano vertical',
    // 用途：装修抽屉三角钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGrandPiano: 'Piano cauda',
    // 用途：装修抽屉写生画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmArtEasel: 'Cavalete',
    // 用途：装修抽屉电吉他音箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGuitarAmp: 'Amp guitarra',
    // 用途：装修抽屉陶艺拉坯台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmPotteryWheel: 'Torno cerâmica',
    // 用途：装修抽屉复古街机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgRetroArcade: 'Fliperama',
    // 用途：装修抽屉绿呢台球桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgPoolTable: 'Sinuca',
    // 用途：装修抽屉桌游棋牌桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgBoardGameTable: 'Mesa jogos',
    // 用途：装修抽屉投影幕布墙家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgProjectorScreen: 'Telão cinema',
    // 用途：装修抽屉迷你调酒吧家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgMiniBar: 'Minibar',
    // 用途：装修抽屉居家跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcTreadmill: 'Esteira',
    // 用途：装修抽屉动感单车家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSpinBike: 'Bike spinning',
    // 用途：装修抽屉哑铃健身架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcDumbbellRack: 'Halteres',
    // 用途：装修抽屉缝纫工作台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSewingBench: 'Mesa costura',
    // 用途：装修抽屉多肉花架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSucculentStand: 'Suculentas',
    // 用途：装修抽屉摄影柔光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStudioSoftbox: 'Softbox',
    // 用途：装修抽屉霓虹氛围壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlNeonWallBar: 'Barra neon',
    // 用途：装修抽屉炫彩转角灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlRgbCornerPole: 'Torre RGB',
    // 用途：装修抽屉舞台聚光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStageSpotlight: 'Refletor',
    // 用途：装修抽屉熔岩氛围立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlLavaAmbientLamp: 'Abajur lava',
    // 用途：装修抽屉幻彩星环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlHaloRgbCeiling: 'Aro RGB',
    // 用途：装修抽屉几何六边顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlGeoGridCeiling: 'Painel hex',
  },
};
