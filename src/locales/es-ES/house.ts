// 房屋室内 3D 装修玩法界面的全部文字：加载与视角工具栏、状态提示、分类页签、房间名称、家具子分类、地板／墙面材质、门样式与 339 件家具名称。
export default {
  // 用途：进入房屋室内时的加载遮罩提示文字（居中宽 260px，16px 字）｜上限：全角 16／半角 29
  loading: 'Entrando en la casa…',
  // 用途：未自定义名称时进入房屋加载界面及直达房屋冷启动开屏的带序号默认标题（保留兼容键），name 为房屋类型名称，id 为房屋持久化编号（居中宽 260px，22px 字）｜上限：全角 12／半角 22
  loadingTitle: '{name} #{id}',
  // 用途：首次摆放房屋后弹出的房屋命名弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  nameConfirmTitle: 'Nombra la casa',
  // 用途：点击房屋气泡改名按钮后弹出的修改名称弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  renameTitle: 'Renombrar la casa',
  // 用途：房屋命名与改名输入框为空时的占位提示（输入框内宽 220px，16px 字）｜上限：全角 13／半角 25
  namePlaceholder: 'Nombre de la casa',
  // 用途：房屋命名或改名提交空名称时的红字校验提示（浮字宽 280px，16px 字）｜上限：全角 17／半角 31
  nameEmpty: 'Escribe el nombre de la casa',
  // 用途：成功保存房屋名称后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  renamed: 'Nombre de la casa guardado',
  // 用途：大地图底部房屋屋顶选色面板标题前缀（面板宽 300–512px，16px 字）｜上限：全角 8／半角 16
  roofColorTitle: 'Color del techo',
  // 用途：房屋屋顶选色面板标题中标注当前房型默认原色（16px 字）｜上限：全角 4／半角 8
  roofColorDefaultTag: 'Original',
  // 用途：成功保存房屋屋顶颜色后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  roofColorSaved: 'Color del techo cambiado',
  roofColors: {
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    terracotta: 'Terracota',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    slate: 'Azul pizarra',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    verdigris: 'Cobre verde',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    crimson: 'Carmesí',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    amber: 'Ámbar',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    forest: 'Verde pino',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    cobalt: 'Azul cobalto',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    sky: 'Azul cielo',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    plum: 'Lavanda',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    rose: 'Rosa cerezo',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    walnut: 'Nogal',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    charcoal: 'Obsidiana',
  },
  // 用途：房屋室内顶部栏返回庄园按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  exit: 'A la finca',
  // 用途：房屋室内装修面板入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  decorate: 'Decorar',
  moveIn: {
    // 用途：房屋未达到入住条件时，室内左上房屋名下方的提示胶囊，右侧带「？」（320px 竖屏文字宽 151px，14px 字）｜上限：全角 10／半角 19
    hint: 'Aún no habitable',
    // 用途：点按入住提示「？」后机器人讲解的第一句（开场教学式头顶气泡，逐句点按推进，男女机器人共用）｜上限：每行全角 17／半角 32，最多 4 行
    lead: 'Revisión de mudanza no superada. Con lo esencial instalado, el titular podrá vivir aquí.',
    // 用途：机器人讲解缺少的家具，items 为装修抽屉小标题（house.subs.*）列表，至多 5 项；「」内与装修按钮（house.decorate）一致｜上限：每行全角 17／半角 32，最多 4 行（含列表）
    furniture: 'Muebles que faltan: {items}. Abre 「Decorar」 y coloca uno de cada tipo.',
    // 用途：机器人讲解部分房间缺灯，count 为缺灯房间数，同时在画面中高亮这些房间的地板；不写房间名，玩家可自由决定房间用途｜上限：每行全角 17／半角 32，最多 4 行
    lights: 'Salas sin lámpara: {count}, con el suelo iluminado. Coloca al menos una en cada una.',
    // 用途：机器人讲解全部房间都缺灯｜上限：每行全角 17／半角 32，最多 4 行
    lightsAll: 'Ninguna sala tiene lámpara. Coloca al menos una en cada sala.',
  },
  furnishing: {
    // 用途：房屋合格且仍有房间未布置时，室内左上房屋名下方的提示胶囊，右侧「？」；done、total 为房间数（320px 竖屏文字宽 151px，14px 字，放不下时缩小）｜上限：全角 10／半角 19
    hint: 'Amuebladas {done}/{total}',
    // 用途：点按布置提示「？」后机器人讲解的第一句，说明布置房间的好处（头顶气泡，男女机器人共用）｜上限：每行全角 17／半角 32，最多 4 行
    lead: 'Con la casa habitable, cada sala amueblada sube el tope diario de cápsulas de regalo.',
    // 用途：机器人讲解的第二句，count 为未布置房间数，pieces 为每间所需家具件数，同时高亮这些房间的地板｜上限：每行全角 17／半角 32，最多 4 行
    rooms: 'Salas por amueblar: {count}, con el suelo iluminado. Pon {pieces} muebles distintos en cada una; las lámparas no cuentan.',
  },
  // 用途：房屋室内视角工具栏左转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateLeft: 'Giro izq.',
  // 用途：房屋室内视角工具栏右转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateRight: 'Giro der.',
  // 用途：房屋室内视角工具栏重置视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  resetView: 'Reiniciar',
  // 用途：房屋室内墙体显示切换按钮（半墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeHalf: 'Media',
  // 用途：房屋室内墙体显示切换按钮（全墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeFull: 'Entera',
  // 用途：房屋室内墙体显示切换按钮（低墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeLow: 'Baja',
  // 用途：房屋室内灯光切换按钮（开灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOn: 'Con luz',
  // 用途：房屋室内灯光切换按钮（关灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOff: 'Sin luz',
  // 用途：灯光家具编辑底栏白光色温模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightWhite: 'Blanca',
  // 用途：灯光家具编辑底栏彩光色相模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightColor: 'Color',
  // 用途：灯光家具编辑底栏亮度拉杆左侧标签（宽 44px，12px 字）｜上限：全角 3／半角 6
  lightBrightness: 'Brillo',
  // 用途：灯光家具编辑底栏恢复默认颜色与亮度按钮（宽 52px，12px 字）｜上限：全角 4／半角 7
  lightReset: 'Defecto',
  // 用途：仅修改灯光颜色或亮度并确认后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  lightUpdated: 'Luz guardada',
  // 用途：地板与墙面材质铺设面板全屋应用按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  applyAll: 'A todo',
  // 用途：地板与墙面材质铺设时的顶部引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapRoomHint: 'Toca una sala y pulsa Confirmar',
  // 用途：门样式更换时的底部操作栏引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapDoorHint: 'Toca una puerta y pulsa Confirmar',
  // 用途：地板、墙面或门草稿无改动时点击确认的顶部提示（宽 260px，14px 字，按任务卡收紧）｜上限：全角 16／半角 29
  noSurfaceChanges: 'Elige antes la zona a cambiar',
  // 用途：材质卡片底部已解锁状态文字（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11
  owned: 'Obtenido',
  // 用途：首次解锁并应用地板时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedFloor: 'Suelo aplicado y desbloqueado',
  // 用途：首次解锁并应用墙面时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedWall: 'Pared aplicada y desbloqueada',
  // 用途：首次解锁并应用内门时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedDoor: 'Puerta aplicada y desbloqueada',
  // 用途：材质应用到房间后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  applied: 'Aplicado',
  // 用途：家具摆放完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Colocado',
  // 用途：家具移动完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Movido',
  // 用途：家具收回库存后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  retrieved: 'Guardado en el stock',
  // 用途：家具当前位置冲突或越界时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  cannotPlace: 'No se puede colocar aquí',
  // 用途：壁挂或靠墙家具未贴墙时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  wallRequired: 'Debe ir pegado a la pared',
  // 用途：房间内无可用空位摆放家具时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noValidSpot: 'No hay espacio en esta sala',
  // 用途：购买家具或解锁材质时铂金币不足的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shellShort: 'Faltan monedas de platino',
  // 用途：家具卡片库存数量行，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  stock: 'Stock ×{count}',
  // 用途：家具卡片占地格数角标，w、d 为长宽格数（角标宽 52px，11px 字）｜上限：全角 4／半角 8
  sizeTag: '{w}×{d}',
  // 用途：地毯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerFloor: 'Alfombra',
  // 用途：壁挂类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerWall: 'Pared',
  // 用途：吸顶灯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerCeiling: 'Techo',
  tabs: {
    // 用途：房屋装修抽屉地板主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    floors: 'Suelos',
    // 用途：房屋装修抽屉墙面主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    walls: 'Paredes',
    // 用途：房屋装修抽屉门主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    doors: 'Puertas',
    // 用途：房屋装修抽屉厨房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    kitchen: 'Cocina',
    // 用途：房屋装修抽屉卧室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bedroom: 'Cuarto',
    // 用途：房屋装修抽屉客厅主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    living: 'Salón',
    // 用途：房屋装修抽屉浴室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bathroom: 'Baño',
    // 用途：房屋装修抽屉厕所主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    toilet: 'Aseo',
    // 用途：房屋装修抽屉书房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    study: 'Estudio',
    // 用途：房屋装修抽屉兴趣房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    hobby: 'Hobby',
  },
  rooms: {
    // 用途：室内客厅房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    living: 'Salón',
    // 用途：室内厨房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    kitchen: 'Cocina',
    // 用途：室内主卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bedroom: 'Dormitorio',
    // 用途：室内客卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBedroom: 'Invitados',
    // 用途：室内浴室房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bathroom: 'Baño',
    // 用途：室内客卫房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBathroom: 'Baño visitas',
    // 用途：室内厕所房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    toilet: 'Aseo',
    // 用途：室内书房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    study: 'Estudio',
    // 用途：室内兴趣房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    hobby: 'Sala hobby',
    // 用途：室内单间房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    studioRoom: 'Sala única',
    // 用途：室内卫浴间房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    washroom: 'Baño y WC',
  },
  subs: {
    // 用途：装修抽屉厨房厨柜灶台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenCounter: 'Encimeras',
    // 用途：装修抽屉厨房餐桌椅二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenDining: 'Comedor',
    // 用途：装修抽屉厨房冰箱电器二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenAppliance: 'Aparatos',
    // 用途：装修抽屉厨房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenLighting: 'Iluminación',
    // 用途：装修抽屉卧室床铺二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomBed: 'Camas',
    // 用途：装修抽屉卧室衣柜斗柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomWardrobe: 'Armarios',
    // 用途：装修抽屉卧室床头梳妆二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomVanity: 'Tocadores',
    // 用途：装修抽屉卧室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomLighting: 'Iluminación',
    // 用途：装修抽屉客厅沙发二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingSofa: 'Sofás',
    // 用途：装修抽屉客厅茶几电视柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingTableTv: 'Mesas y TV',
    // 用途：装修抽屉客厅地毯绿植二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingDecor: 'Decoración',
    // 用途：装修抽屉客厅照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingLighting: 'Iluminación',
    // 用途：装修抽屉浴室浴缸淋浴二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomTub: 'Baño/Ducha',
    // 用途：装修抽屉浴室洗漱台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomVanity: 'Lavabos',
    // 用途：装修抽屉浴室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomLighting: 'Iluminación',
    // 用途：装修抽屉厕所马桶坐便二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletFixture: 'Inodoros',
    // 用途：装修抽屉厕所卫浴收纳二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletStorage: 'Almacenaje',
    // 用途：装修抽屉厕所照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletLighting: 'Iluminación',
    // 用途：装修抽屉书房书桌电脑桌二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyDesk: 'Escritorios',
    // 用途：装修抽屉书房书架展示柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyBookcase: 'Estanterías',
    // 用途：装修抽屉书房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyLighting: 'Iluminación',
    // 用途：装修抽屉兴趣房音乐艺术二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyMusicArt: 'Música/Arte',
    // 用途：装修抽屉兴趣房影音电玩二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyGameMedia: 'Juegos/Cine',
    // 用途：装修抽屉兴趣房运动手作二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyCraftSport: 'Taller/Gym',
    // 用途：装修抽屉兴趣房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyLighting: 'Iluminación',
  },
  floors: {
    // 用途：装修抽屉暖橡木地板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakPlank: 'Roble cálido',
    // 用途：装修抽屉奶白釉面砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ceramicTile: 'Gres crema',
    // 用途：装修抽屉法式鱼骨木材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    herringbone: 'Espiga',
    // 用途：装修抽屉棋盘大理石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    marbleCheck: 'Damero',
    // 用途：装修抽屉暖石水磨石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terrazzo: 'Terrazo',
    // 用途：装修抽屉胡桃筏板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    walnutRaft: 'Nogal',
    // 用途：装修抽屉枫木篮编材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mapleBasket: 'Cesta',
    // 用途：装修抽屉雪松梯纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarLadder: 'Escalera',
    // 用途：装修抽屉青竹席材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooMat: 'Esterilla',
    // 用途：装修抽屉松木井框材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineCabin: 'Pino',
    // 用途：装修抽屉柚木甲板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    teakDeck: 'Teca',
    // 用途：装修抽屉白蜡交织材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ashWeave: 'Fresno',
    // 用途：装修抽屉软木拼片材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    corkPatch: 'Corcho',
    // 用途：装修抽屉栗木双轨材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    chestnutRail: 'Castaño',
    // 用途：装修抽屉桦木阶梯材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    birchSteps: 'Abedul',
    // 用途：装修抽屉地铁砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    metroBond: 'Metro',
    // 用途：装修抽屉青石叠铺材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slateStack: 'Pizarra',
    // 用途：装修抽屉砂岩板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sandFlag: 'Arenisca',
    // 用途：装修抽屉熔岩碎拼材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lavaPaver: 'Lava',
    // 用途：装修抽屉白垩十字材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    chalkCross: 'Cruz clara',
    // 用途：装修抽屉陶土风车材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    clayPinwheel: 'Molinillo',
    // 用途：装修抽屉碧玉方胜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeSquare: 'Jade',
    // 用途：装修抽屉冰晶砌块材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    iceBrick: 'Hielo',
    // 用途：装修抽屉玄岩跑道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    basaltTrack: 'Basalto',
    // 用途：装修抽屉珍珠八角材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlOctagon: 'Octógonos',
    // 用途：装修抽屉柠檬桌格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonGingham: 'Vichy',
    // 用途：装修抽屉薄荷缎带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintRibbon: 'Cinta',
    // 用途：装修抽屉珊瑚花窗材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    coralPlus: 'Celosía',
    // 用途：装修抽屉海浪纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanWave: 'Olas',
    // 用途：装修抽屉牛仔针脚材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    denimStitch: 'Vaquero',
    // 用途：装修抽屉丁香蝴蝶结材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lilacBow: 'Lazo lila',
    // 用途：装修抽屉蜜糖蜂巢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    honeyComb: 'Panal',
    // 用途：装修抽屉西瓜切片材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonSlice: 'Sandía',
    // 用途：装修抽屉巧克力块材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cocoaBar: 'Chocolate',
    // 用途：装修抽屉莓果格呢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    berryTartan: 'Tartán',
    // 用途：装修抽屉水墨迷宫材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    inkMaze: 'Laberinto',
    // 用途：装修抽屉金边回纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldKey: 'Greca oro',
    // 用途：装修抽屉玫瑰花心材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    roseBloom: 'Rosetón',
    // 用途：装修抽屉蓝星拼花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    azureStar: 'Estrella',
    // 用途：装修抽屉苔绿步道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mossPath: 'Musgo',
    // 用途：装修抽屉琥珀纸鸢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    amberKite: 'Cometa',
    // 用途：装修抽屉紫晶沙漏材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    violetHourglass: 'Reloj',
    // 用途：装修抽屉余烬箭羽材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    emberArrow: 'Flechas',
    // 用途：装修抽屉日光放射材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunburst: 'Destello',
    // 用途：装修抽屉象牙折扇材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryFan: 'Abanico',
    // 用途：装修抽屉王室徽印材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    royalSeal: 'Sello real',
    // 用途：装修抽屉泻湖菱花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lagoonDiamond: 'Rombos',
    // 用途：装修抽屉欧泊罗盘材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    opalCompass: 'Brújula',
    // 用途：装修抽屉红宝三叶材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyTrefoil: 'Trébol',
    // 用途：装修抽屉午夜星轨材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    midnightOrbit: 'Órbitas',
    // 用途：装修抽屉铜齿轮材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperGear: 'Engranaje',
    // 用途：装修抽屉翡翠盘结材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    emeraldKnot: 'Nudo verde',
    // 用途：装修抽屉黑玛瑙艺纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    onyxDeco: 'Ónice',
    // 用途：装修抽屉青瓷莲花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    porcelainLotus: 'Loto azul',
    // 用途：装修抽屉彩棱拼毯材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    prismQuilt: 'Prismas',
    // 用途：装修抽屉猫猫肉垫砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    catPawTile: 'Gatos',
    // 用途：装修抽屉狗狗骨头砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    dogBoneTile: 'Perros',
    // 用途：装修抽屉仓鼠瓜子砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hamsterSeedTile: 'Hámsteres',
    // 用途：装修抽屉绵羊草地砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sheepMeadowTile: 'Ovejas',
    // 用途：装修抽屉兔兔萝卜砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rabbitCarrotTile: 'Conejos',
    // 用途：装修抽屉桃子桃花砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peachBlossomTile: 'Melocotón',
    // 用途：装修抽屉柠檬切片砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonSliceTile: 'Limones',
    // 用途：装修抽屉西瓜瓜子砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonSeedTile: 'Sandías',
  },
  walls: {
    // 用途：装修抽屉奶白灰泥墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    creamPlaster: 'Yeso crema',
    // 用途：装修抽屉鼠尾草护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sageWainscot: 'Friso salvia',
    // 用途：装修抽屉暖陶文化砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brickLoft: 'Ladrillo',
    // 用途：装修抽屉海风条纹纸材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blueStripe: 'Rayas azul',
    // 用途：装修抽屉鎏金雕花墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldPanel: 'Panel oro',
    // 用途：装修抽屉亚麻宽带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    linenBand: 'Lino',
    // 用途：装修抽屉燕麦板条材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oatBattens: 'Avena',
    // 用途：装修抽屉粉桃护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blushDado: 'Friso rosa',
    // 用途：装修抽屉松木横墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineLodge: 'Cabaña',
    // 用途：装修抽屉竹节屏风材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooScreen: 'Bambú',
    // 用途：装修抽屉红陶砌墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terracottaBond: 'Terracota',
    // 用途：装修抽屉海蓝搭板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    seaShiplap: 'Marina',
    // 用途：装修抽屉云白砌石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cloudBlock: 'Nubes',
    // 用途：装修抽屉藤编墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    wickerReed: 'Mimbre',
    // 用途：装修抽屉雪松细栅材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarSlats: 'Cedro',
    // 用途：装修抽屉薄荷长砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintMetro: 'Menta',
    // 用途：装修抽屉靛蓝小格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    indigoCheck: 'Añil',
    // 用途：装修抽屉奶油贝边材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    butterScallop: 'Festones',
    // 用途：装修抽屉蜜瓜条纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonStripe: 'Melón',
    // 用途：装修抽屉紫丁香格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lilacLattice: 'Reja lila',
    // 用途：装修抽屉海潮腰线材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanTide: 'Marea',
    // 用途：装修抽屉焦糖格呢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    caramelPlaid: 'Caramelo',
    // 用途：装修抽屉橄榄马赛克材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oliveMosaic: 'Oliva',
    // 用途：装修抽屉珊瑚编带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    coralBraid: 'Trenza',
    // 用途：装修抽屉珍珠串材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlBeads: 'Perlas',
    // 用途：装修抽屉雏菊花田材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    daisyField: 'Margaritas',
    // 用途：装修抽屉郁金香园材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tulipGarden: 'Tulipanes',
    // 用途：装修抽屉蕨叶纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    fernFrond: 'Helechos',
    // 用途：装修抽屉盆栽仙人掌材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cactusPot: 'Cactus',
    // 用途：装修抽屉双樱桃材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cherryPair: 'Cerezas',
    // 用途：装修抽屉柠檬树材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonTree: 'Limonero',
    // 用途：装修抽屉新芽花边材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sproutRow: 'Brotes',
    // 用途：装修抽屉雪松林材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowPines: 'Pinar',
    // 用途：装修抽屉莲池材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lotusPond: 'Estanque',
    // 用途：装修抽屉秋枫材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    autumnMaple: 'Otoño',
    // 用途：装修抽屉晴空纸鸢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    skyKites: 'Cometas',
    // 用途：装修抽屉暮色街景材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    duskSkyline: 'Ocaso',
    // 用途：装修抽屉雪山峰材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    alpinePeaks: 'Cumbres',
    // 用途：装修抽屉海军船锚材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    navyAnchor: 'Anclas',
    // 用途：装修抽屉彩虹拱材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rainbowArch: 'Arcoíris',
    // 用途：装修抽屉星月夜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    moonStars: 'Noche',
    // 用途：装修抽屉糖果城堡材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    candyCastle: 'Golosinas',
    // 用途：装修抽屉像素心材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pixelHearts: 'Corazones',
    // 用途：装修抽屉琴键墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pianoKeys: 'Teclado',
    // 用途：装修抽屉冰雪花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowFlake: 'Copos',
    // 用途：装修抽屉翠玉回纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeFret: 'Greca jade',
    // 用途：装修抽屉红绒帷幔材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyVelvet: 'Terciopelo',
    // 用途：装修抽屉黄铜拱廊材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brassArcade: 'Arcada',
    // 用途：装修抽屉乌木艺纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ebonyDeco: 'Ébano',
    // 用途：装修抽屉贝母镶板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    shellInlay: 'Nácar',
    // 用途：装修抽屉红铜管道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperPipes: 'Tuberías',
    // 用途：装修抽屉蓝宝石纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sapphireGem: 'Zafiro',
    // 用途：装修抽屉象牙立柱材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryPillar: 'Columnas',
    // 用途：装修抽屉庆典旗帜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    galaPennant: 'Banderines',
    // 用途：装修抽屉太阳神殿材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunTemple: 'Templo',
    // 用途：装修抽屉猫猫小鱼墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    catFishWall: 'Gato',
    // 用途：装修抽屉狗狗骨头墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    dogBoneWall: 'Perro',
    // 用途：装修抽屉仓鼠瓜子墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hamsterSeedWall: 'Hámster',
    // 用途：装修抽屉绵羊云朵墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sheepCloudWall: 'Oveja',
    // 用途：装修抽屉兔兔萝卜墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rabbitCarrotWall: 'Conejo',
    // 用途：装修抽屉桃子桃花墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peachBlossomWall: 'Melocotón',
    // 用途：装修抽屉柠檬切片墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonSliceWall: 'Limón',
    // 用途：装修抽屉西瓜条纹墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonStripeWall: 'Sandía',
  },
  doors: {
    // 用途：装修抽屉原木实木门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakDoor: 'Roble',
    // 用途：装修抽屉法式白格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    whiteFrenchDoor: 'Francesa',
    // 用途：装修抽屉磨砂玻璃门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    frostedBathDoor: 'Esmerilada',
    // 用途：装修抽屉拱形复古门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    archWoodDoor: 'Arco retro',
    // 用途：装修抽屉鎏金雕花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    gildedPalaceDoor: 'Dorada',
    // 用途：装修抽屉雪松拼板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarPlankDoor: 'Cedro',
    // 用途：装修抽屉谷仓斜撑门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    barnBraceDoor: 'Granero',
    // 用途：装修抽屉枫木框门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mapleShakerDoor: 'Arce',
    // 用途：装修抽屉松木十字门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineCrossDoor: 'Cruz',
    // 用途：装修抽屉藤编门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rattanDoor: 'Ratán',
    // 用途：装修抽屉百叶门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    louverDoor: 'Persiana',
    // 用途：装修抽屉胡桃梯格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    walnutLadderDoor: 'Nogal',
    // 用途：装修抽屉竹节门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooDoor: 'Bambú',
    // 用途：装修抽屉蜜色竖板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    honeyBoardDoor: 'Miel',
    // 用途：装修抽屉柚木箭纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    teakChevronDoor: 'Teca',
    // 用途：装修抽屉薄荷窄窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintSlotDoor: 'Menta',
    // 用途：装修抽屉樱桃方窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cherryHatchDoor: 'Cereza',
    // 用途：装修抽屉靛蓝格窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    indigoGridDoor: 'Añil',
    // 用途：装修抽屉柠檬舷窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonPortDoor: 'Limón',
    // 用途：装修抽屉玫瑰扇窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    roseFanDoor: 'Abanico',
    // 用途：装修抽屉天蓝双窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    skyTwinDoor: 'Celeste',
    // 用途：装修抽屉芦苇屏门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    reedScreenDoor: 'Cañizo',
    // 用途：装修抽屉珍珠气窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlTransomDoor: 'Perla',
    // 用途：装修抽屉琥珀长窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    amberPaneDoor: 'Ámbar',
    // 用途：装修抽屉冰晶像素门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    icePixelDoor: 'Píxeles',
    // 用途：装修抽屉阁楼钢门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    loftSteelDoor: 'Acero',
    // 用途：装修抽屉保险库门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    safeDialDoor: 'Bóveda',
    // 用途：装修抽屉竞速条纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    racingDoor: 'Carreras',
    // 用途：装修抽屉铜铆钉门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperBoltDoor: 'Remaches',
    // 用途：装修抽屉信号灯门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    signalDoor: 'Semáforo',
    // 用途：装修抽屉气闸舱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    airlockDoor: 'Esclusa',
    // 用途：装修抽屉地铁车门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    metroDoor: 'Metro',
    // 用途：装修抽屉录音棚门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    studioDoor: 'Estudio',
    // 用途：装修抽屉电路板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    circuitDoor: 'Circuito',
    // 用途：装修抽屉货箱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cargoDoor: 'Carga',
    // 用途：装修抽屉森林门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    forestDoor: 'Bosque',
    // 用途：装修抽屉郁金香门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tulipDoor: 'Tulipán',
    // 用途：装修抽屉落日门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunsetDoor: 'Atardecer',
    // 用途：装修抽屉浪花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanDoor: 'Espuma',
    // 用途：装修抽屉雪花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowDoor: 'Nieve',
    // 用途：装修抽屉爱心门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    heartDoor: 'Corazón',
    // 用途：装修抽屉猫爪门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pawDoor: 'Huellas',
    // 用途：装修抽屉钢琴门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pianoDoor: 'Piano',
    // 用途：装修抽屉火箭门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rocketDoor: 'Cohete',
    // 用途：装修抽屉城堡门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    castleDoor: 'Castillo',
    // 用途：装修抽屉翠玉环门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeRingDoor: 'Jade',
    // 用途：装修抽屉红宝徽门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyCrestDoor: 'Rubí',
    // 用途：装修抽屉乌木阶纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ebonyStepDoor: 'Ébano',
    // 用途：装修抽屉象牙拱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryArchDoor: 'Marfil',
    // 用途：装修抽屉孔雀翎门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peacockDoor: 'Pavo real',
    // 用途：装修抽屉莲花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lotusDoor: 'Loto',
    // 用途：装修抽屉王冠门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    royalCrownDoor: 'Corona',
    // 用途：装修抽屉彩拼花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mosaicDoor: 'Mosaico',
    // 用途：装修抽屉星辰门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    starGateDoor: 'Estrellas',
    // 用途：装修抽屉日芒门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunRayDoor: 'Sol',
    // 用途：装修抽屉猫猫门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    catDoor: 'Gatito',
    // 用途：装修抽屉狗狗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    dogDoor: 'Perrito',
    // 用途：装修抽屉仓鼠门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hamsterDoor: 'Hámster',
    // 用途：装修抽屉绵羊门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sheepDoor: 'Ovejita',
    // 用途：装修抽屉兔兔门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rabbitDoor: 'Conejito',
    // 用途：装修抽屉桃子门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peachDoor: 'Melocotón',
    // 用途：装修抽屉柠檬门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonDoor: 'Limoncito',
    // 用途：装修抽屉西瓜冰棒门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonDoor: 'Sandía',
  },
  furniture: {
    // 用途：装修抽屉原木燃气灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcGasStove: 'Fogón roble',
    // 用途：装修抽屉乡村砖砌灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBrickHearth: 'Fogón ladrillo',
    // 用途：装修抽屉不锈钢台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcSteelPrep: 'Mesa acero',
    // 用途：装修抽屉大理石岛台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcMarbleIsland: 'Isla mármol',
    // 用途：装修抽屉暖木烘焙台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBakeryBench: 'Banco horno',
    // 用途：装修抽屉仓鼠灶台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcHamsterStove: 'Fogón hámster',
    // 用途：装修抽屉猫猫料理台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcCatPrep: 'Encimera gato',
    // 用途：装修抽屉狗狗灶台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcDogRange: 'Fogón perro',
    // 用途：装修抽屉绵羊揉面台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcSheepBench: 'Obrador oveja',
    // 用途：装修抽屉兔兔切菜台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcRabbitPrep: 'Tabla conejo',
    // 用途：装修抽屉桃子灶台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcPeachStove: 'Fogón melocotón',
    // 用途：装修抽屉柠檬揉面台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcLemonBench: 'Obrador limón',
    // 用途：装修抽屉西瓜岛台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcMelonIsland: 'Isla sandía',
    // 用途：装修抽屉橡木餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdOakFour: 'Mesa roble',
    // 用途：装修抽屉圆形咖啡桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdRoundCafe: 'Mesa café',
    // 用途：装修抽屉乡村长餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdLongFarm: 'Mesa rural',
    // 用途：装修抽屉法式白餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdFrenchWhite: 'Mesa blanca',
    // 用途：装修抽屉大理石宴桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdBanquetMarble: 'Mesa mármol',
    // 用途：装修抽屉狗狗餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdDogTable: 'Mesa perro',
    // 用途：装修抽屉猫猫餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdCatTable: 'Mesa gato',
    // 用途：装修抽屉仓鼠餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdHamsterTable: 'Mesa hámster',
    // 用途：装修抽屉绵羊餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdSheepTable: 'Mesa oveja',
    // 用途：装修抽屉兔兔餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdRabbitTable: 'Mesa conejo',
    // 用途：装修抽屉桃子餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdPeachTable: 'Mesa melocotón',
    // 用途：装修抽屉柠檬餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdLemonTable: 'Mesa limón',
    // 用途：装修抽屉西瓜长餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdMelonTable: 'Mesa sandía',
    // 用途：装修抽屉薄荷冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaMintFridge: 'Nevera menta',
    // 用途：装修抽屉双门大冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaDoubleFridge: 'Nevera doble',
    // 用途：装修抽屉咖啡角柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaCoffeeBar: 'Barra café',
    // 用途：装修抽屉双层烤箱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaOvenTower: 'Horno doble',
    // 用途：装修抽屉净水直饮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaWaterStation: 'Fuente agua',
    // 用途：装修抽屉猫猫冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaCatFridge: 'Frigo gato',
    // 用途：装修抽屉兔兔烤箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaRabbitOven: 'Horno conejo',
    // 用途：装修抽屉狗狗饮水机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaDogWater: 'Fuente perro',
    // 用途：装修抽屉仓鼠粮仓家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaHamsterPantry: 'Silo hámster',
    // 用途：装修抽屉绵羊奶吧家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaSheepMilk: 'Lechería oveja',
    // 用途：装修抽屉桃子冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaPeachFridge: 'Frigo melocotón',
    // 用途：装修抽屉柠檬榨汁机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaLemonJuicer: 'Exprimelimones',
    // 用途：装修抽屉西瓜冰沙机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaMelonIce: 'Hielo sandía',
    // 用途：装修抽屉暖木厨台壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klWarmBarSconce: 'Aplique roble',
    // 用途：装修抽屉复古铜鹅颈灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klCopperGooseneck: 'Aplique cobre',
    // 用途：装修抽屉餐边弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klDiningFloorArc: 'Lámpara arco',
    // 用途：装修抽屉玻璃罐小台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMasonJarLamp: 'Luz frasco',
    // 用途：装修抽屉大理石柱台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMarblePillarLamp: 'Luz mármol',
    // 用途：装修抽屉防油平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klFlushPanelCeiling: 'Plafón plano',
    // 用途：装修抽屉四头轨道顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klTrackSpotCeiling: 'Focos carril',
    // 用途：装修抽屉绵羊吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klSheepCeiling: 'Luz oveja',
    // 用途：装修抽屉猫猫壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klCatSconce: 'Aplique gato',
    // 用途：装修抽屉狗狗落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klDogFloor: 'Lámpara perro',
    // 用途：装修抽屉仓鼠罐灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klHamsterJar: 'Frasco hámster',
    // 用途：装修抽屉兔兔吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klRabbitCeiling: 'Plafón conejo',
    // 用途：装修抽屉桃子吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klPeachCeiling: 'Luz melocotón',
    // 用途：装修抽屉柠檬壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klLemonSconce: 'Aplique limón',
    // 用途：装修抽屉西瓜落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMelonFloor: 'Lámpara sandía',
    // 用途：装修抽屉橡木单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbOakSingle: 'Cama roble',
    // 用途：装修抽屉温馨双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCozyDouble: 'Cama doble',
    // 用途：装修抽屉法式铁艺床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbFrenchIron: 'Cama forja',
    // 用途：装修抽屉四柱帷幔床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCanopyGrand: 'Cama dosel',
    // 用途：装修抽屉日式榻榻米家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbTatamiLow: 'Tatami',
    // 用途：装修抽屉猫猫双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCatDouble: 'Cama gato',
    // 用途：装修抽屉绵羊单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbSheepSingle: 'Cama oveja',
    // 用途：装修抽屉狗狗单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbDogSingle: 'Cama perro',
    // 用途：装修抽屉仓鼠窝床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbHamsterNest: 'Nido hámster',
    // 用途：装修抽屉兔兔双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbRabbitDouble: 'Cama conejo',
    // 用途：装修抽屉桃子双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbPeachDouble: 'Cama melocotón',
    // 用途：装修抽屉柠檬单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbLemonSingle: 'Cama limón',
    // 用途：装修抽屉西瓜窝床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbMelonNest: 'Nido sandía',
    // 用途：装修抽屉橡木双门柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwOakDouble: 'Armario roble',
    // 用途：装修抽屉白漆百叶柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWhiteLouver: 'Armario lama',
    // 用途：装修抽屉胡桃六斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWalnutChest: 'Cómoda nogal',
    // 用途：装修抽屉玻璃衣帽柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwGlassDisplay: 'Vitrina ropa',
    // 用途：装修抽屉雕花大衣橱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwCarvedArmoire: 'Ropero talla',
    // 用途：装修抽屉狗狗衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwDogWardrobe: 'Ropero perro',
    // 用途：装修抽屉猫猫衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwCatWardrobe: 'Ropero gato',
    // 用途：装修抽屉仓鼠衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwHamsterWardrobe: 'Ropero hámster',
    // 用途：装修抽屉绵羊衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwSheepWardrobe: 'Ropero oveja',
    // 用途：装修抽屉兔兔衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwRabbitWardrobe: 'Ropero conejo',
    // 用途：装修抽屉桃子衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwPeachWardrobe: 'Ropa melocotón',
    // 用途：装修抽屉柠檬衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwLemonWardrobe: 'Ropero limón',
    // 用途：装修抽屉西瓜衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwMelonWardrobe: 'Ropero sandía',
    // 用途：装修抽屉原木床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOakNightstand: 'Mesilla roble',
    // 用途：装修抽屉奶油梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvCreamDresser: 'Tocador crema',
    // 用途：装修抽屉法式化妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOvalVanity: 'Tocador oval',
    // 用途：装修抽屉台灯小边柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvLampSideboard: 'Mesita luz',
    // 用途：装修抽屉实木穿衣镜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvFullMirror: 'Espejo pie',
    // 用途：装修抽屉仓鼠床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvHamsterStand: 'Mesita hámster',
    // 用途：装修抽屉猫猫梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvCatVanity: 'Tocador gato',
    // 用途：装修抽屉狗狗床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvDogStand: 'Mesita perro',
    // 用途：装修抽屉绵羊斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvSheepDresser: 'Cómoda oveja',
    // 用途：装修抽屉兔兔穿衣镜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvRabbitMirror: 'Espejo conejo',
    // 用途：装修抽屉桃子梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvPeachVanity: 'Tocador rosado',
    // 用途：装修抽屉柠檬床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvLemonStand: 'Mesita limón',
    // 用途：装修抽屉西瓜斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvMelonDresser: 'Cómoda sandía',
    // 用途：装修抽屉百褶落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPleatedFloor: 'Pie plisado',
    // 用途：装修抽屉柔光圆月灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blMoonNightLamp: 'Luz lunar',
    // 用途：装修抽屉黄铜床头壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blBrassWallSconce: 'Aplique latón',
    // 用途：装修抽屉宣纸立柱灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPaperLanternTall: 'Farol papel',
    // 用途：装修抽屉水晶床头台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCrystalBedside: 'Luz cristal',
    // 用途：装修抽屉云朵吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCloudFlushCeiling: 'Plafón nube',
    // 用途：装修抽屉星空圆环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blStarryRingCeiling: 'Aro estelar',
    // 用途：装修抽屉兔兔月亮灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blRabbitMoon: 'Luna conejo',
    // 用途：装修抽屉猫猫落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCatFloor: 'Lámpara gato',
    // 用途：装修抽屉狗狗台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blDogBedside: 'Flexo perro',
    // 用途：装修抽屉仓鼠橡果灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blHamsterNut: 'Hámster nuez',
    // 用途：装修抽屉绵羊云顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blSheepCeiling: 'Nube oveja',
    // 用途：装修抽屉桃子小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPeachNight: 'Noche melocotón',
    // 用途：装修抽屉柠檬落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blLemonFloor: 'Lámpara limón',
    // 用途：装修抽屉西瓜吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blMelonCeiling: 'Luz sandía',
    // 用途：装修抽屉米白双人沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCreamLoveseat: 'Sofá crema',
    // 用途：装修抽屉焦糖皮沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCaramelLeather: 'Sofá cuero',
    // 用途：装修抽屉L形转角沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsSageSectional: 'Sofá en L',
    // 用途：装修抽屉法式贵妃椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsVelvetChaise: 'Chaise longue',
    // 用途：装修抽屉暖灰单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsGreyArmchair: 'Butaca gris',
    // 用途：装修抽屉狗狗沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsDogSofa: 'Sofá perro',
    // 用途：装修抽屉兔兔单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsRabbitChair: 'Butaca conejo',
    // 用途：装修抽屉猫猫沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCatSofa: 'Sofá gato',
    // 用途：装修抽屉仓鼠单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsHamsterChair: 'Butaca hámster',
    // 用途：装修抽屉绵羊沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsSheepSofa: 'Sofá oveja',
    // 用途：装修抽屉桃子单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsPeachChair: 'Silla melocotón',
    // 用途：装修抽屉柠檬沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsLemonSofa: 'Sofá limón',
    // 用途：装修抽屉西瓜沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsMelonSofa: 'Sofá sandía',
    // 用途：装修抽屉原木茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltOakCoffee: 'Mesa baja',
    // 用途：装修抽屉大理石茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMarbleOval: 'Mesa oval',
    // 用途：装修抽屉简约电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMinimalTv: 'Mueble TV',
    // 用途：装修抽屉壁炉电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltFireplaceTv: 'TV chimenea',
    // 用途：装修抽屉黑胶影音柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltVinylConsole: 'Consola vinilo',
    // 用途：装修抽屉仓鼠茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltHamsterTable: 'Centro hámster',
    // 用途：装修抽屉猫猫电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltCatTv: 'Mueble TV gato',
    // 用途：装修抽屉狗狗茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltDogTable: 'Centro perro',
    // 用途：装修抽屉绵羊茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltSheepTable: 'Centro oveja',
    // 用途：装修抽屉兔兔唱片柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltRabbitVinyl: 'Vinilo conejo',
    // 用途：装修抽屉桃子茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltPeachTable: 'Té melocotón',
    // 用途：装修抽屉柠檬唱片柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltLemonVinyl: 'Vinilo limón',
    // 用途：装修抽屉西瓜电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMelonTv: 'TV sandía',
    // 用途：装修抽屉几何编织毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldGeoRug: 'Alfombra geo',
    // 用途：装修抽屉波斯花纹毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldPersianRug: 'Alfombra persa',
    // 用途：装修抽屉暖杏绒圆毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldRoundPlushRug: 'Tapete felpa',
    // 用途：装修抽屉琴叶榕盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldFiddleFig: 'Ficus lira',
    // 用途：装修抽屉龟背竹盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldMonsteraPot: 'Monstera',
    // 用途：装修抽屉猫爬架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldCatTree: 'Torre gato',
    // 用途：装修抽屉绵羊地毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldSheepRug: 'Tapete oveja',
    // 用途：装修抽屉狗狗小屋家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldDogHouse: 'Caseta perro',
    // 用途：装修抽屉仓鼠乐园家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldHamsterPark: 'Parque hámster',
    // 用途：装修抽屉兔兔地毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldRabbitRug: 'Tapete conejo',
    // 用途：装修抽屉桃树盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldPeachTree: 'Melocotonero',
    // 用途：装修抽屉柠檬水小摊家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldLemonStand: 'Limonada',
    // 用途：装修抽屉西瓜地毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldMelonRug: 'Tapete sandía',
    // 用途：装修抽屉钓鱼弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llArchMarbleFloor: 'Pie arco',
    // 用途：装修抽屉三脚亚麻立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTripodLinenFloor: 'Pie trípode',
    // 用途：装修抽屉彩玻复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTiffanyStandLamp: 'Pie Tiffany',
    // 用途：装修抽屉极简长条壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llLinearWallLight: 'Barra pared',
    // 用途：装修抽屉宫廷火炬立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTorchereGold: 'Pie antorcha',
    // 用途：装修抽屉水晶吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llCrystalFlushCeiling: 'Plafón cristal',
    // 用途：装修抽屉分子魔豆顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llMolecularCeiling: 'Lámpara bolas',
    // 用途：装修抽屉猫猫毛线灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llCatFloor: 'Ovillo gato',
    // 用途：装修抽屉狗狗弧形灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llDogArc: 'Arco perro',
    // 用途：装修抽屉仓鼠葵花灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llHamsterSun: 'Flor hámster',
    // 用途：装修抽屉绵羊云朵灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llSheepCeiling: 'Algodón oveja',
    // 用途：装修抽屉兔兔月影灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llRabbitWall: 'Conejos luna',
    // 用途：装修抽屉桃枝落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llPeachBranch: 'Rama melocotón',
    // 用途：装修抽屉柠檬吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llLemonCeiling: 'Luz limón',
    // 用途：装修抽屉西瓜壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llMelonWall: 'Aplique sandía',
    // 用途：装修抽屉独立白浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btFreeTub: 'Bañera blanca',
    // 用途：装修抽屉猫脚复古缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btClawfootTub: 'Bañera patas',
    // 用途：装修抽屉玻璃淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btGlassShower: 'Cabina ducha',
    // 用途：装修抽屉桧木泡澡桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btHinokiTub: 'Tina hinoki',
    // 用途：装修抽屉按摩大浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btSpaJacuzzi: 'Jacuzzi',
    // 用途：装修抽屉狗狗浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btDogTub: 'Bañera perro',
    // 用途：装修抽屉绵羊泡泡浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btSheepTub: 'Bañera oveja',
    // 用途：装修抽屉猫猫淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btCatShower: 'Ducha gato',
    // 用途：装修抽屉仓鼠浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btHamsterTub: 'Bañera hámster',
    // 用途：装修抽屉兔兔浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btRabbitTub: 'Bañera conejo',
    // 用途：装修抽屉桃子浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btPeachTub: 'Baño melocotón',
    // 用途：装修抽屉柠檬淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btLemonShower: 'Ducha limón',
    // 用途：装修抽屉西瓜浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btMelonTub: 'Bañera sandía',
    // 用途：装修抽屉立柱洗手盆家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnPedestalSink: 'Lavabo pie',
    // 用途：装修抽屉原木镜柜台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnOakMirrorVanity: 'Mueble espejo',
    // 用途：装修抽屉双人大理石台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnDoubleMarble: 'Lavabo doble',
    // 用途：装修抽屉台下盆洗漱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnCeramicCabinet: 'Lavabo mueble',
    // 用途：装修抽屉黄铜洗漱台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnBrassVintage: 'Lavabo latón',
    // 用途：装修抽屉猫猫洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnCatVanity: 'Lavabo gato',
    // 用途：装修抽屉仓鼠洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnHamsterSink: 'Lavabo hámster',
    // 用途：装修抽屉狗狗洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnDogVanity: 'Lavabo perro',
    // 用途：装修抽屉绵羊洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnSheepSink: 'Lavabo oveja',
    // 用途：装修抽屉兔兔洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnRabbitVanity: 'Lavabo conejo',
    // 用途：装修抽屉桃子洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnPeachVanity: 'Pila melocotón',
    // 用途：装修抽屉柠檬洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnLemonSink: 'Lavabo limón',
    // 用途：装修抽屉西瓜洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnMelonVanity: 'Lavabo sandía',
    // 用途：装修抽屉防雾镜前灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMirrorBarLight: 'Luz espejo',
    // 用途：装修抽屉磨砂球形壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlGlobeWallSconce: 'Aplique globo',
    // 用途：装修抽屉双头黄铜浴灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlTwinBrassSconce: 'Aplique doble',
    // 用途：装修抽屉温泉香薰灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlSpaCandlePillar: 'Columna spa',
    // 用途：装修抽屉柔光防水立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlWaterproofTower: 'Pie estanco',
    // 用途：装修抽屉集成暖风顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlHeaterPanelCeiling: 'Plafón calor',
    // 用途：装修抽屉防雾圆盘顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMistRoundCeiling: 'Plafón baño',
    // 用途：装修抽屉兔兔壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlRabbitSconce: 'Aplique conejo',
    // 用途：装修抽屉猫猫浴室灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlCatSconce: 'Luz baño gato',
    // 用途：装修抽屉狗狗镜前灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlDogMirror: 'Hueso perro',
    // 用途：装修抽屉仓鼠双头灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlHamsterDuo: 'Dúo hámster',
    // 用途：装修抽屉绵羊泡泡灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlSheepBubble: 'Burbuja oveja',
    // 用途：装修抽屉桃子浴室灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlPeachCeiling: 'Foco melocotón',
    // 用途：装修抽屉柠檬镜前灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlLemonMirror: 'Foco limón',
    // 用途：装修抽屉西瓜浴室灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMelonSconce: 'Farol sandía',
    // 用途：装修抽屉经典坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfClassicWhite: 'WC clásico',
    // 用途：装修抽屉智能马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfSmartBidet: 'WC smart',
    // 用途：装修抽屉复古高箱马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfVintageHighTank: 'WC retro',
    // 用途：装修抽屉壁挂坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfWallHung: 'WC mural',
    // 用途：装修抽屉奶油圆马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfCreamRound: 'WC crema',
    // 用途：装修抽屉猫猫马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfCatToilet: 'WC gato',
    // 用途：装修抽屉绵羊马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfSheepToilet: 'WC oveja',
    // 用途：装修抽屉狗狗马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfDogToilet: 'WC perro',
    // 用途：装修抽屉仓鼠马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfHamsterToilet: 'WC hámster',
    // 用途：装修抽屉兔兔马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfRabbitToilet: 'WC conejo',
    // 用途：装修抽屉桃子马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfPeachToilet: 'WC melocotón',
    // 用途：装修抽屉柠檬马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfLemonToilet: 'WC limón',
    // 用途：装修抽屉西瓜马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfMelonToilet: 'WC sandía',
    // 用途：装修抽屉窄缝收纳架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsSlimRack: 'Estante fino',
    // 用途：装修抽屉镜面吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsMirrorWallCab: 'Armario espejo',
    // 用途：装修抽屉脏衣篮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsLaundryHamper: 'Cesto ropa',
    // 用途：装修抽屉电热毛巾架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsTowelWarmer: 'Toallero',
    // 用途：装修抽屉清洁储物柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsCleanCloset: 'Escobero',
    // 用途：装修抽屉狗狗纸巾架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsDogRack: 'Papel perro',
    // 用途：装修抽屉仓鼠收纳柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsHamsterCloset: 'Casa hámster',
    // 用途：装修抽屉猫猫吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsCatCabinet: 'Armario gato',
    // 用途：装修抽屉绵羊洗衣篮家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsSheepHamper: 'Cesto oveja',
    // 用途：装修抽屉兔兔置物架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsRabbitRack: 'Estante conejo',
    // 用途：装修抽屉桃子洗衣篮家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsPeachHamper: 'Cesto melocotón',
    // 用途：装修抽屉柠檬置物架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsLemonRack: 'Estante limón',
    // 用途：装修抽屉西瓜吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsMelonCabinet: 'Armario sandía',
    // 用途：装修抽屉感应小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSensorNightLight: 'Luz sensor',
    // 用途：装修抽屉筒形暖光壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlCylWallLamp: 'Aplique tubo',
    // 用途：装修抽屉原木方框壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodBracketLamp: 'Aplique cubo',
    // 用途：装修抽屉窄缝转角立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSlimCornerLamp: 'Pie rincón',
    // 用途：装修抽屉磨砂灯管壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlFrostedTubeWall: 'Tubo pared',
    // 用途：装修抽屉极简小吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlMiniDomeCeiling: 'Plafón mini',
    // 用途：装修抽屉原木方吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodSquareCeiling: 'Plafón roble',
    // 用途：装修抽屉兔兔小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlRabbitNight: 'Farol conejo',
    // 用途：装修抽屉猫猫小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlCatNight: 'Farol gato',
    // 用途：装修抽屉狗狗提灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlDogLantern: 'Farol perro',
    // 用途：装修抽屉仓鼠管道灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlHamsterTube: 'Tubo hámster',
    // 用途：装修抽屉绵羊顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSheepCeiling: 'Plafón oveja',
    // 用途：装修抽屉桃子壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlPeachNight: 'Farol melocotón',
    // 用途：装修抽屉柠檬提灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlLemonLantern: 'Farol limón',
    // 用途：装修抽屉西瓜顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlMelonCeiling: 'Plafón sandía',
    // 用途：装修抽屉原木书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdOakStudy: 'Mesa estudio',
    // 用途：装修抽屉双屏电竞桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDualGaming: 'Mesa gaming',
    // 用途：装修抽屉红木老板桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdExecutiveWood: 'Mesa caoba',
    // 用途：装修抽屉电动升降桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdStandingDesk: 'Mesa elevable',
    // 用途：装修抽屉建筑绘图台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDraftingTable: 'Mesa dibujo',
    // 用途：装修抽屉狗狗书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDogDesk: 'Buró perro',
    // 用途：装修抽屉兔兔书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdRabbitDesk: 'Buró conejo',
    // 用途：装修抽屉猫猫书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdCatDesk: 'Buró gato',
    // 用途：装修抽屉仓鼠书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdHamsterDesk: 'Buró hámster',
    // 用途：装修抽屉绵羊书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdSheepDesk: 'Buró oveja',
    // 用途：装修抽屉桃子书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdPeachDesk: 'Buró melocotón',
    // 用途：装修抽屉柠檬书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdLemonDesk: 'Buró limón',
    // 用途：装修抽屉西瓜书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdMelonDesk: 'Buró sandía',
    // 用途：装修抽屉五层原木架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbFiveTierOak: 'Librería roble',
    // 用途：装修抽屉拱门法式柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbArchFrench: 'Vitrina arco',
    // 用途：装修抽屉阶梯展示架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbStepDisplay: 'Estante paso',
    // 用途：装修抽屉玻璃收藏柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbGlassCollector: 'Vitrina vidrio',
    // 用途：装修抽屉唱片杂志架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbVinylMagRack: 'Revistero LP',
    // 用途：装修抽屉猫猫书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbCatShelf: 'Balda gato',
    // 用途：装修抽屉仓鼠书架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbHamsterShelf: 'Balda hámster',
    // 用途：装修抽屉狗狗书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbDogBookcase: 'Balda perro',
    // 用途：装修抽屉绵羊书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbSheepBookcase: 'Balda oveja',
    // 用途：装修抽屉兔兔书架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbRabbitShelf: 'Balda conejo',
    // 用途：装修抽屉桃子书架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbPeachShelf: 'Balda melocotón',
    // 用途：装修抽屉柠檬书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbLemonBookcase: 'Balda limón',
    // 用途：装修抽屉西瓜书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbMelonBookcase: 'Balda sandía',
    // 用途：装修抽屉绿罩复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slBankerFloorLamp: 'Pie banquero',
    // 用途：装修抽屉长臂护眼壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slArchitectSwing: 'Flexo pared',
    // 用途：装修抽屉双光阅读立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slReadingColumn: 'Pie lectura',
    // 用途：装修抽屉画廊射灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slPictureGalleryLight: 'Foco cuadro',
    // 用途：装修抽屉环形护眼立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slSmartRingFloor: 'Pie anillo',
    // 用途：装修抽屉护眼平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slFullSpecCeiling: 'Plafón LED',
    // 用途：装修抽屉实木框吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slOakFrameCeiling: 'Plafón marco',
    // 用途：装修抽屉绵羊落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slSheepFloor: 'Lámpara oveja',
    // 用途：装修抽屉猫猫画灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slCatWall: 'Foco gato',
    // 用途：装修抽屉狗狗阅读灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slDogReading: 'Lectura perro',
    // 用途：装修抽屉仓鼠蘑菇灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slHamsterDesk: 'Seta hámster',
    // 用途：装修抽屉兔兔顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slRabbitCeiling: 'Panel conejo',
    // 用途：装修抽屉桃子阅读灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slPeachReading: 'Flexo melocotón',
    // 用途：装修抽屉柠檬顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slLemonCeiling: 'Plafón limón',
    // 用途：装修抽屉西瓜画灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slMelonWall: 'Foco sandía',
    // 用途：装修抽屉立式钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmUprightPiano: 'Piano pared',
    // 用途：装修抽屉三角钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGrandPiano: 'Piano cola',
    // 用途：装修抽屉写生画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmArtEasel: 'Caballete',
    // 用途：装修抽屉电吉他音箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGuitarAmp: 'Ampli guitarra',
    // 用途：装修抽屉陶艺拉坯台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmPotteryWheel: 'Torno barro',
    // 用途：装修抽屉猫猫钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmCatPiano: 'Piano gato',
    // 用途：装修抽屉狗狗吉他家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmDogGuitar: 'Guitarra perro',
    // 用途：装修抽屉仓鼠陶艺台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmHamsterPottery: 'Torno hámster',
    // 用途：装修抽屉绵羊画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmSheepEasel: 'Atril oveja',
    // 用途：装修抽屉兔兔三角琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmRabbitGrand: 'Piano conejo',
    // 用途：装修抽屉桃子钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmPeachPiano: 'Piano melocotón',
    // 用途：装修抽屉柠檬画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmLemonEasel: 'Atril limón',
    // 用途：装修抽屉西瓜陶艺台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmMelonPottery: 'Torno sandía',
    // 用途：装修抽屉复古街机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgRetroArcade: 'Arcade',
    // 用途：装修抽屉绿呢台球桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgPoolTable: 'Billar',
    // 用途：装修抽屉桌游棋牌桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgBoardGameTable: 'Mesa juegos',
    // 用途：装修抽屉投影幕布墙家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgProjectorScreen: 'Pantalla cine',
    // 用途：装修抽屉迷你调酒吧家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgMiniBar: 'Minibar',
    // 用途：装修抽屉狗狗游戏机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgDogArcade: 'Arcade perro',
    // 用途：装修抽屉猫猫投影幕家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgCatScreen: 'Pantalla gato',
    // 用途：装修抽屉仓鼠小吧台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgHamsterBar: 'Bar hámster',
    // 用途：装修抽屉绵羊桌游桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgSheepBoard: 'Juegos oveja',
    // 用途：装修抽屉兔兔游戏机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgRabbitArcade: 'Arcade conejo',
    // 用途：装修抽屉桃子游戏机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgPeachArcade: 'Juego melocotón',
    // 用途：装修抽屉柠檬小吧台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgLemonBar: 'Bar limón',
    // 用途：装修抽屉西瓜台球桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgMelonPool: 'Billar sandía',
    // 用途：装修抽屉居家跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcTreadmill: 'Cinta correr',
    // 用途：装修抽屉动感单车家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSpinBike: 'Bici estática',
    // 用途：装修抽屉哑铃健身架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcDumbbellRack: 'Mancuernas',
    // 用途：装修抽屉缝纫工作台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSewingBench: 'Mesa costura',
    // 用途：装修抽屉多肉花架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSucculentStand: 'Suculentas',
    // 用途：装修抽屉仓鼠跑轮家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcHamsterWheel: 'Rueda hámster',
    // 用途：装修抽屉绵羊织布机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSheepLoom: 'Telar oveja',
    // 用途：装修抽屉猫猫跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcCatTreadmill: 'Cinta gato',
    // 用途：装修抽屉狗狗哑铃架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcDogDumbbell: 'Pesas perro',
    // 用途：装修抽屉兔兔种植架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcRabbitGarden: 'Huerto conejo',
    // 用途：装修抽屉桃子动感单车家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcPeachBike: 'Bici melocotón',
    // 用途：装修抽屉柠檬缝纫台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcLemonSewing: 'Costura limón',
    // 用途：装修抽屉西瓜跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcMelonTreadmill: 'Cinta sandía',
    // 用途：装修抽屉摄影柔光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStudioSoftbox: 'Foco estudio',
    // 用途：装修抽屉霓虹氛围壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlNeonWallBar: 'Barra neón',
    // 用途：装修抽屉炫彩转角灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlRgbCornerPole: 'Pie RGB',
    // 用途：装修抽屉舞台聚光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStageSpotlight: 'Foco escena',
    // 用途：装修抽屉熔岩氛围立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlLavaAmbientLamp: 'Lámpara lava',
    // 用途：装修抽屉幻彩星环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlHaloRgbCeiling: 'Aro RGB',
    // 用途：装修抽屉几何六边顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlGeoGridCeiling: 'Panel hex',
    // 用途：装修抽屉兔兔霓虹灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlRabbitNeon: 'Neón conejo',
    // 用途：装修抽屉猫猫霓虹灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlCatNeon: 'Neón gato',
    // 用途：装修抽屉狗狗聚光灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlDogSpot: 'Foco perro',
    // 用途：装修抽屉仓鼠熔岩灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlHamsterLava: 'Lava hámster',
    // 用途：装修抽屉绵羊光环灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlSheepCeiling: 'Aro oveja',
    // 用途：装修抽屉桃花光环灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlPeachCeiling: 'Aro flor',
    // 用途：装修抽屉柠檬霓虹灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlLemonNeon: 'Neón limón',
    // 用途：装修抽屉西瓜熔岩灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlMelonLava: 'Lava sandía',
  },
};
