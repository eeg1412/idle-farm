// 法国标准法语（fr-FR，覆盖 fr）房屋室内 3D 装修玩法界面词条：加载与视角工具栏、状态提示、分类页签、房间名称、家具子分类、地板／墙面材质、门样式与 139 件家具名称。
export default {
  // 用途：进入房屋室内时的加载遮罩提示文字（居中宽 260px，16px 字）｜上限：全角 16／半角 29
  loading: 'Entrée dans la maison…',
  // 用途：未自定义名称时进入房屋加载界面及直达房屋冷启动开屏的带序号默认标题（保留兼容键），name 为房屋类型名称，id 为房屋持久化编号（居中宽 260px，22px 字）｜上限：全角 12／半角 22
  loadingTitle: '{name} #{id}',
  // 用途：首次摆放房屋后弹出的房屋命名弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  nameConfirmTitle: 'Nommer la maison',
  // 用途：点击房屋气泡改名按钮后弹出的修改名称弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  renameTitle: 'Renommer la maison',
  // 用途：房屋命名与改名输入框为空时的占位提示（输入框内宽 220px，16px 字）｜上限：全角 13／半角 25
  namePlaceholder: 'Nom de la maison',
  // 用途：房屋命名或改名提交空名称时的红字校验提示（浮字宽 280px，16px 字）｜上限：全角 17／半角 31
  nameEmpty: 'Entrez un nom de maison',
  // 用途：成功保存房屋名称后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  renamed: 'Nom de la maison enregistré',
  // 用途：大地图底部房屋屋顶选色面板标题前缀（面板宽 300–512px，16px 字）｜上限：全角 8／半角 16
  roofColorTitle: 'Couleur du toit',
  // 用途：房屋屋顶选色面板标题中标注当前房型默认原色（16px 字）｜上限：全角 4／半角 8
  roofColorDefaultTag: 'Défaut',
  // 用途：成功保存房屋屋顶颜色后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  roofColorSaved: 'Couleur du toit modifiée',
  roofColors: {
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    terracotta: 'Terre cuite',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    slate: 'Ardoise',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    verdigris: 'Vert-de-gris',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    crimson: 'Cramoisi',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    amber: 'Ambre doré',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    forest: 'Vert sapin',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    cobalt: 'Bleu cobalt',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    sky: 'Bleu ciel',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    plum: 'Lavande',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    rose: 'Rose sakura',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    walnut: 'Noyer',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    charcoal: 'Obsidienne',
  },
  // 用途：房屋室内顶部栏返回庄园按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  exit: 'Au manoir',
  // 用途：房屋室内装修面板入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  decorate: 'Décorer',
  moveIn: {
    // 用途：房屋未达到入住条件时，室内左上房屋名下方的提示胶囊，右侧带「？」（320px 竖屏文字宽 151px，14px 字）｜上限：全角 10／半角 19
    hint: 'Pas encore habitable',
    // 用途：点按入住提示「？」后机器人讲解的第一句（开场教学式头顶气泡，逐句点按推进，男女机器人共用）｜上限：每行全角 17／半角 32，最多 4 行
    lead: 'Contrôle d’emménagement échoué. Une fois l’essentiel installé, le propriétaire pourra vivre ici.',
    // 用途：机器人讲解缺少的家具，items 为装修抽屉小标题（house.subs.*）列表，至多 5 项；「」内与装修按钮（house.decorate）一致｜上限：每行全角 17／半角 32，最多 4 行（含列表）
    furniture: 'Meubles manquants : {items}. Ouvrez 「Décorer」 et placez-en un de chaque type.',
    // 用途：机器人讲解部分房间缺灯，count 为缺灯房间数，同时在画面中高亮这些房间的地板；不写房间名，玩家可自由决定房间用途｜上限：每行全角 17／半角 32，最多 4 行
    lights: 'Pièces sans lampe : {count}, au sol éclairé. Placez-en au moins une par pièce.',
    // 用途：机器人讲解全部房间都缺灯｜上限：每行全角 17／半角 32，最多 4 行
    lightsAll: 'Aucune pièce n’a de lampe. Placez-en au moins une par pièce.',
  },
  furnishing: {
    // 用途：房屋合格且仍有房间未布置时，室内左上房屋名下方的提示胶囊，右侧「？」；done、total 为房间数（320px 竖屏文字宽 151px，14px 字，放不下时缩小）｜上限：全角 10／半角 19
    hint: 'Aménagées {done}/{total}',
    // 用途：点按布置提示「？」后机器人讲解的第一句，说明布置房间的好处（头顶气泡，男女机器人共用）｜上限：每行全角 17／半角 32，最多 4 行
    lead: 'Une fois la maison habitable, chaque pièce aménagée relève le plafond quotidien de capsules offertes.',
    // 用途：机器人讲解的第二句，count 为未布置房间数，pieces 为每间所需家具件数，同时高亮这些房间的地板｜上限：每行全角 17／半角 32，最多 4 行
    rooms: 'Pièces à aménager : {count}, au sol éclairé. Placez {pieces} meubles différents par pièce, hors lampes.',
  },
  // 用途：房屋室内视角工具栏左转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateLeft: 'À gauche',
  // 用途：房屋室内视角工具栏右转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateRight: 'À droite',
  // 用途：房屋室内视角工具栏重置视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  resetView: 'Centrer',
  // 用途：房屋室内墙体显示切换按钮（半墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeHalf: 'Mi-mur',
  // 用途：房屋室内墙体显示切换按钮（全墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeFull: 'Plein',
  // 用途：房屋室内墙体显示切换按钮（低墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeLow: 'Bas',
  // 用途：房屋室内灯光切换按钮（开灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOn: 'Allumer',
  // 用途：房屋室内灯光切换按钮（关灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOff: 'Éteindre',
  // 用途：灯光家具编辑底栏白光色温模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightWhite: 'Blanc',
  // 用途：灯光家具编辑底栏彩光色相模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightColor: 'Couleur',
  // 用途：灯光家具编辑底栏亮度拉杆左侧标签（宽 44px，12px 字）｜上限：全角 3／半角 6
  lightBrightness: 'Luminosité',
  // 用途：灯光家具编辑底栏恢复默认颜色与亮度按钮（宽 52px，12px 字）｜上限：全角 4／半角 7
  lightReset: 'Défaut',
  // 用途：仅修改灯光颜色或亮度并确认后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  lightUpdated: 'Lumière enregistrée',
  // 用途：地板与墙面材质铺设面板全屋应用按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  applyAll: 'Tout poser',
  // 用途：地板与墙面材质铺设时的顶部引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapRoomHint: 'Touchez une pièce, puis confirmez',
  // 用途：门样式更换时的底部操作栏引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapDoorHint: 'Touchez une porte, puis confirmez',
  // 用途：地板、墙面或门草稿无改动时点击确认的顶部提示（宽 260px，14px 字，按任务卡收紧）｜上限：全角 16／半角 29
  noSurfaceChanges: 'Choisissez une zone à changer',
  // 用途：材质卡片底部已解锁状态文字（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11
  owned: 'Débloqué',
  // 用途：首次解锁并应用地板时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedFloor: 'Sol appliqué et débloqué',
  // 用途：首次解锁并应用墙面时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedWall: 'Mur appliqué et débloqué',
  // 用途：首次解锁并应用内门时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedDoor: 'Porte appliquée et débloquée',
  // 用途：材质应用到房间后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  applied: 'Appliqué',
  // 用途：家具摆放完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Placé',
  // 用途：家具移动完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Déplacé',
  // 用途：家具收回库存后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  retrieved: 'Rangé en stock',
  // 用途：家具当前位置冲突或越界时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  cannotPlace: 'Placement impossible ici',
  // 用途：壁挂或靠墙家具未贴墙时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  wallRequired: 'À placer contre un mur',
  // 用途：房间内无可用空位摆放家具时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noValidSpot: 'Pas assez de place ici',
  // 用途：购买家具或解锁材质时铂金币不足的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shellShort: 'Manque de pièces de platine',
  // 用途：家具卡片库存数量行，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  stock: 'Stock ×{count}',
  // 用途：家具卡片占地格数角标，w、d 为长宽格数（角标宽 52px，11px 字）｜上限：全角 4／半角 8
  sizeTag: '{w}×{d}',
  // 用途：地毯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerFloor: 'Tapis',
  // 用途：壁挂类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerWall: 'Mural',
  // 用途：吸顶灯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerCeiling: 'Plafond',
  tabs: {
    // 用途：房屋装修抽屉地板主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    floors: 'Sols',
    // 用途：房屋装修抽屉墙面主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    walls: 'Murs',
    // 用途：房屋装修抽屉门主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    doors: 'Portes',
    // 用途：房屋装修抽屉厨房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    kitchen: 'Cuisine',
    // 用途：房屋装修抽屉卧室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bedroom: 'Chambre',
    // 用途：房屋装修抽屉客厅主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    living: 'Salon',
    // 用途：房屋装修抽屉浴室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bathroom: 'Bain',
    // 用途：房屋装修抽屉厕所主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    toilet: 'WC',
    // 用途：房屋装修抽屉书房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    study: 'Bureau',
    // 用途：房屋装修抽屉兴趣房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    hobby: 'Loisirs',
  },
  rooms: {
    // 用途：室内客厅房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    living: 'Salon',
    // 用途：室内厨房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    kitchen: 'Cuisine',
    // 用途：室内主卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bedroom: 'Chambre',
    // 用途：室内客卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBedroom: 'Ch. d’amis',
    // 用途：室内浴室房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bathroom: 'Salle d’eau',
    // 用途：室内客卫房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBathroom: 'Bain d’amis',
    // 用途：室内厕所房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    toilet: 'WC',
    // 用途：室内书房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    study: 'Bureau',
    // 用途：室内兴趣房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    hobby: 'Loisirs',
    // 用途：室内单间房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    studioRoom: 'Studio',
    // 用途：室内卫浴间房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    washroom: 'Bain & WC',
  },
  subs: {
    // 用途：装修抽屉厨房厨柜灶台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenCounter: 'Comptoirs',
    // 用途：装修抽屉厨房餐桌椅二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenDining: 'Tables',
    // 用途：装修抽屉厨房冰箱电器二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenAppliance: 'Appareils',
    // 用途：装修抽屉厨房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenLighting: 'Éclairage',
    // 用途：装修抽屉卧室床铺二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomBed: 'Lits',
    // 用途：装修抽屉卧室衣柜斗柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomWardrobe: 'Armoires',
    // 用途：装修抽屉卧室床头梳妆二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomVanity: 'Coiffeuses',
    // 用途：装修抽屉卧室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomLighting: 'Éclairage',
    // 用途：装修抽屉客厅沙发二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingSofa: 'Canapés',
    // 用途：装修抽屉客厅茶几电视柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingTableTv: 'Tables & TV',
    // 用途：装修抽屉客厅地毯绿植二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingDecor: 'Tapis/Déco',
    // 用途：装修抽屉客厅照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingLighting: 'Éclairage',
    // 用途：装修抽屉浴室浴缸淋浴二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomTub: 'Bain/Douche',
    // 用途：装修抽屉浴室洗漱台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomVanity: 'Lavabos',
    // 用途：装修抽屉浴室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomLighting: 'Éclairage',
    // 用途：装修抽屉厕所马桶坐便二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletFixture: 'Toilettes',
    // 用途：装修抽屉厕所卫浴收纳二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletStorage: 'Rangement',
    // 用途：装修抽屉厕所照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletLighting: 'Éclairage',
    // 用途：装修抽屉书房书桌电脑桌二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyDesk: 'Bureaux',
    // 用途：装修抽屉书房书架展示柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyBookcase: 'Étagères',
    // 用途：装修抽屉书房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyLighting: 'Éclairage',
    // 用途：装修抽屉兴趣房音乐艺术二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyMusicArt: 'Musique/Art',
    // 用途：装修抽屉兴趣房影音电玩二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyGameMedia: 'Jeux/Média',
    // 用途：装修抽屉兴趣房运动手作二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyCraftSport: 'Sport & DIY',
    // 用途：装修抽屉兴趣房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyLighting: 'Éclairage',
  },
  floors: {
    // 用途：装修抽屉暖橡木地板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakPlank: 'Chêne doux',
    // 用途：装修抽屉奶白釉面砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ceramicTile: 'Grès crème',
    // 用途：装修抽屉法式鱼骨木材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    herringbone: 'Chevron',
    // 用途：装修抽屉棋盘大理石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    marbleCheck: 'Marbre damier',
    // 用途：装修抽屉暖石水磨石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terrazzo: 'Terrazzo',
    // 用途：装修抽屉胡桃筏板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    walnutRaft: 'Noyer',
    // 用途：装修抽屉枫木篮编材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mapleBasket: 'Érable',
    // 用途：装修抽屉雪松梯纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarLadder: 'Cèdre',
    // 用途：装修抽屉青竹席材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooMat: 'Natte',
    // 用途：装修抽屉松木井框材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineCabin: 'Pin',
    // 用途：装修抽屉柚木甲板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    teakDeck: 'Teck',
    // 用途：装修抽屉白蜡交织材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ashWeave: 'Frêne',
    // 用途：装修抽屉软木拼片材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    corkPatch: 'Liège',
    // 用途：装修抽屉栗木双轨材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    chestnutRail: 'Deux rails',
    // 用途：装修抽屉桦木阶梯材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    birchSteps: 'Bouleau',
    // 用途：装修抽屉地铁砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    metroBond: 'Métro',
    // 用途：装修抽屉青石叠铺材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slateStack: 'Ardoise',
    // 用途：装修抽屉砂岩板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sandFlag: 'Grès',
    // 用途：装修抽屉熔岩碎拼材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lavaPaver: 'Lave',
    // 用途：装修抽屉白垩十字材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    chalkCross: 'Craie',
    // 用途：装修抽屉陶土风车材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    clayPinwheel: 'Moulinet',
    // 用途：装修抽屉碧玉方胜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeSquare: 'Jade',
    // 用途：装修抽屉冰晶砌块材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    iceBrick: 'Bloc glacé',
    // 用途：装修抽屉玄岩跑道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    basaltTrack: 'Basalte',
    // 用途：装修抽屉珍珠八角材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlOctagon: 'Octogone',
    // 用途：装修抽屉柠檬桌格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonGingham: 'Vichy',
    // 用途：装修抽屉薄荷缎带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintRibbon: 'Menthe',
    // 用途：装修抽屉珊瑚花窗材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    coralPlus: 'Corail',
    // 用途：装修抽屉海浪纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanWave: 'Vagues',
    // 用途：装修抽屉牛仔针脚材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    denimStitch: 'Denim',
    // 用途：装修抽屉丁香蝴蝶结材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lilacBow: 'Nœud lilas',
    // 用途：装修抽屉蜜糖蜂巢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    honeyComb: 'Alvéoles',
    // 用途：装修抽屉西瓜切片材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonSlice: 'Pastèque',
    // 用途：装修抽屉巧克力块材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cocoaBar: 'Chocolat',
    // 用途：装修抽屉莓果格呢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    berryTartan: 'Tartan',
    // 用途：装修抽屉水墨迷宫材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    inkMaze: 'Labyrinthe',
    // 用途：装修抽屉金边回纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldKey: 'Frise or',
    // 用途：装修抽屉玫瑰花心材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    roseBloom: 'Rose',
    // 用途：装修抽屉蓝星拼花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    azureStar: 'Astre bleu',
    // 用途：装修抽屉苔绿步道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mossPath: 'Mousse',
    // 用途：装修抽屉琥珀纸鸢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    amberKite: 'Ambre',
    // 用途：装修抽屉紫晶沙漏材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    violetHourglass: 'Sablier',
    // 用途：装修抽屉余烬箭羽材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    emberArrow: 'Flèche',
    // 用途：装修抽屉日光放射材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunburst: 'Soleil',
    // 用途：装修抽屉象牙折扇材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryFan: 'Éventail',
    // 用途：装修抽屉王室徽印材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    royalSeal: 'Sceau',
    // 用途：装修抽屉泻湖菱花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lagoonDiamond: 'Lagon',
    // 用途：装修抽屉欧泊罗盘材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    opalCompass: 'Boussole',
    // 用途：装修抽屉红宝三叶材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyTrefoil: 'Trèfle',
    // 用途：装修抽屉午夜星轨材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    midnightOrbit: 'Orbite',
    // 用途：装修抽屉铜齿轮材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperGear: 'Engrenage',
    // 用途：装修抽屉翡翠盘结材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    emeraldKnot: 'Nœud vert',
    // 用途：装修抽屉黑玛瑙艺纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    onyxDeco: 'Onyx',
    // 用途：装修抽屉青瓷莲花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    porcelainLotus: 'Lotus',
    // 用途：装修抽屉彩棱拼毯材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    prismQuilt: 'Prisme',
  },
  walls: {
    // 用途：装修抽屉奶白灰泥墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    creamPlaster: 'Crépi crème',
    // 用途：装修抽屉鼠尾草护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sageWainscot: 'Lambris sauge',
    // 用途：装修抽屉暖陶文化砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brickLoft: 'Brique loft',
    // 用途：装修抽屉海风条纹纸材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blueStripe: 'Rayures mer',
    // 用途：装修抽屉鎏金雕花墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldPanel: 'Mur doré',
    // 用途：装修抽屉亚麻宽带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    linenBand: 'Lin rayé',
    // 用途：装修抽屉燕麦板条材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oatBattens: 'Avoine',
    // 用途：装修抽屉粉桃护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blushDado: 'Bois rose',
    // 用途：装修抽屉松木横墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineLodge: 'Chalet',
    // 用途：装修抽屉竹节屏风材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooScreen: 'Bambou',
    // 用途：装修抽屉红陶砌墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terracottaBond: 'Argile',
    // 用途：装修抽屉海蓝搭板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    seaShiplap: 'Bois bleu',
    // 用途：装修抽屉云白砌石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cloudBlock: 'Nuage',
    // 用途：装修抽屉藤编墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    wickerReed: 'Osier',
    // 用途：装修抽屉雪松细栅材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarSlats: 'Lattes',
    // 用途：装修抽屉薄荷长砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintMetro: 'Menthe',
    // 用途：装修抽屉靛蓝小格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    indigoCheck: 'Indigo',
    // 用途：装修抽屉奶油贝边材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    butterScallop: 'Festons',
    // 用途：装修抽屉蜜瓜条纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonStripe: 'Melon',
    // 用途：装修抽屉紫丁香格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lilacLattice: 'Lilas',
    // 用途：装修抽屉海潮腰线材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanTide: 'Marée',
    // 用途：装修抽屉焦糖格呢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    caramelPlaid: 'Caramel',
    // 用途：装修抽屉橄榄马赛克材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oliveMosaic: 'Olive',
    // 用途：装修抽屉珊瑚编带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    coralBraid: 'Tresse',
    // 用途：装修抽屉珍珠串材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlBeads: 'Perles',
    // 用途：装修抽屉雏菊花田材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    daisyField: 'Pâquerette',
    // 用途：装修抽屉郁金香园材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tulipGarden: 'Tulipes',
    // 用途：装修抽屉蕨叶纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    fernFrond: 'Fougère',
    // 用途：装修抽屉盆栽仙人掌材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cactusPot: 'Cactus',
    // 用途：装修抽屉双樱桃材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cherryPair: 'Cerises',
    // 用途：装修抽屉柠檬树材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonTree: 'Citronnier',
    // 用途：装修抽屉新芽花边材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sproutRow: 'Pousses',
    // 用途：装修抽屉雪松林材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowPines: 'Pins',
    // 用途：装修抽屉莲池材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lotusPond: 'Étang',
    // 用途：装修抽屉秋枫材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    autumnMaple: 'Érable',
    // 用途：装修抽屉晴空纸鸢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    skyKites: 'Envol',
    // 用途：装修抽屉暮色街景材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    duskSkyline: 'Ville',
    // 用途：装修抽屉雪山峰材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    alpinePeaks: 'Sommets',
    // 用途：装修抽屉海军船锚材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    navyAnchor: 'Ancre',
    // 用途：装修抽屉彩虹拱材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rainbowArch: 'Arc coloré',
    // 用途：装修抽屉星月夜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    moonStars: 'Nuit',
    // 用途：装修抽屉糖果城堡材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    candyCastle: 'Bonbons',
    // 用途：装修抽屉像素心材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pixelHearts: 'Cœurs',
    // 用途：装修抽屉琴键墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pianoKeys: 'Clavier',
    // 用途：装修抽屉冰雪花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowFlake: 'Flocon',
    // 用途：装修抽屉翠玉回纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeFret: 'Jade',
    // 用途：装修抽屉红绒帷幔材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyVelvet: 'Velours',
    // 用途：装修抽屉黄铜拱廊材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brassArcade: 'Arcades',
    // 用途：装修抽屉乌木艺纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ebonyDeco: 'Ébène',
    // 用途：装修抽屉贝母镶板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    shellInlay: 'Nacre',
    // 用途：装修抽屉红铜管道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperPipes: 'Tuyaux',
    // 用途：装修抽屉蓝宝石纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sapphireGem: 'Saphir',
    // 用途：装修抽屉象牙立柱材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryPillar: 'Colonnes',
    // 用途：装修抽屉庆典旗帜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    galaPennant: 'Fanions',
    // 用途：装修抽屉太阳神殿材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunTemple: 'Temple',
  },
  doors: {
    // 用途：装修抽屉原木实木门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakDoor: 'Porte chêne',
    // 用途：装修抽屉法式白格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    whiteFrenchDoor: 'Porte vitrée',
    // 用途：装修抽屉磨砂玻璃门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    frostedBathDoor: 'Verre dépoli',
    // 用途：装修抽屉拱形复古门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    archWoodDoor: 'Porte arche',
    // 用途：装修抽屉鎏金雕花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    gildedPalaceDoor: 'Porte dorée',
    // 用途：装修抽屉雪松拼板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarPlankDoor: 'Cèdre',
    // 用途：装修抽屉谷仓斜撑门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    barnBraceDoor: 'Grange',
    // 用途：装修抽屉枫木框门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mapleShakerDoor: 'Érable',
    // 用途：装修抽屉松木十字门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineCrossDoor: 'Croix',
    // 用途：装修抽屉藤编门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rattanDoor: 'Rotin',
    // 用途：装修抽屉百叶门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    louverDoor: 'Persienne',
    // 用途：装修抽屉胡桃梯格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    walnutLadderDoor: 'Noyer',
    // 用途：装修抽屉竹节门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooDoor: 'Bambou',
    // 用途：装修抽屉蜜色竖板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    honeyBoardDoor: 'Bois miel',
    // 用途：装修抽屉柚木箭纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    teakChevronDoor: 'Teck',
    // 用途：装修抽屉薄荷窄窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintSlotDoor: 'Menthe',
    // 用途：装修抽屉樱桃方窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cherryHatchDoor: 'Cerise',
    // 用途：装修抽屉靛蓝格窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    indigoGridDoor: 'Indigo',
    // 用途：装修抽屉柠檬舷窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonPortDoor: 'Hublot',
    // 用途：装修抽屉玫瑰扇窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    roseFanDoor: 'Éventail',
    // 用途：装修抽屉天蓝双窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    skyTwinDoor: 'Duo vitré',
    // 用途：装修抽屉芦苇屏门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    reedScreenDoor: 'Roseau',
    // 用途：装修抽屉珍珠气窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlTransomDoor: 'Imposte',
    // 用途：装修抽屉琥珀长窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    amberPaneDoor: 'Ambre',
    // 用途：装修抽屉冰晶像素门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    icePixelDoor: 'Pixels',
    // 用途：装修抽屉阁楼钢门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    loftSteelDoor: 'Acier',
    // 用途：装修抽屉保险库门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    safeDialDoor: 'Coffre',
    // 用途：装修抽屉竞速条纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    racingDoor: 'Course',
    // 用途：装修抽屉铜铆钉门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperBoltDoor: 'Rivets',
    // 用途：装修抽屉信号灯门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    signalDoor: 'Signal',
    // 用途：装修抽屉气闸舱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    airlockDoor: 'Sas',
    // 用途：装修抽屉地铁车门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    metroDoor: 'Métro',
    // 用途：装修抽屉录音棚门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    studioDoor: 'Studio',
    // 用途：装修抽屉电路板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    circuitDoor: 'Circuit',
    // 用途：装修抽屉货箱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cargoDoor: 'Fret',
    // 用途：装修抽屉森林门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    forestDoor: 'Forêt',
    // 用途：装修抽屉郁金香门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tulipDoor: 'Tulipe',
    // 用途：装修抽屉落日门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunsetDoor: 'Crépuscule',
    // 用途：装修抽屉浪花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanDoor: 'Écume',
    // 用途：装修抽屉雪花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowDoor: 'Flocon',
    // 用途：装修抽屉爱心门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    heartDoor: 'Cœur',
    // 用途：装修抽屉猫爪门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pawDoor: 'Patte',
    // 用途：装修抽屉钢琴门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pianoDoor: 'Piano',
    // 用途：装修抽屉火箭门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rocketDoor: 'Fusée',
    // 用途：装修抽屉城堡门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    castleDoor: 'Château',
    // 用途：装修抽屉翠玉环门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeRingDoor: 'Anneau',
    // 用途：装修抽屉红宝徽门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyCrestDoor: 'Blason',
    // 用途：装修抽屉乌木阶纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ebonyStepDoor: 'Ébène',
    // 用途：装修抽屉象牙拱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryArchDoor: 'Ivoire',
    // 用途：装修抽屉孔雀翎门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peacockDoor: 'Paon',
    // 用途：装修抽屉莲花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lotusDoor: 'Lotus',
    // 用途：装修抽屉王冠门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    royalCrownDoor: 'Couronne',
    // 用途：装修抽屉彩拼花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mosaicDoor: 'Mosaïque',
    // 用途：装修抽屉星辰门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    starGateDoor: 'Étoiles',
    // 用途：装修抽屉日芒门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunRayDoor: 'Rayons',
  },
  furniture: {
    // 用途：装修抽屉原木燃气灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcGasStove: 'Cuisinière',
    // 用途：装修抽屉乡村砖砌灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBrickHearth: 'Foyer brique',
    // 用途：装修抽屉不锈钢台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcSteelPrep: 'Plan inox',
    // 用途：装修抽屉大理石岛台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcMarbleIsland: 'Îlot marbre',
    // 用途：装修抽屉暖木烘焙台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBakeryBench: 'Table fournil',
    // 用途：装修抽屉橡木餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdOakFour: 'Table chêne',
    // 用途：装修抽屉圆形咖啡桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdRoundCafe: 'Table café',
    // 用途：装修抽屉乡村长餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdLongFarm: 'Table ferme',
    // 用途：装修抽屉法式白餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdFrenchWhite: 'Table blanche',
    // 用途：装修抽屉大理石宴桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdBanquetMarble: 'Table banquet',
    // 用途：装修抽屉薄荷冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaMintFridge: 'Frigo menthe',
    // 用途：装修抽屉双门大冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaDoubleFridge: 'Grand frigo',
    // 用途：装修抽屉咖啡角柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaCoffeeBar: 'Coin café',
    // 用途：装修抽屉双层烤箱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaOvenTower: 'Double four',
    // 用途：装修抽屉净水直饮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaWaterStation: 'Fontaine eau',
    // 用途：装修抽屉暖木厨台壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klWarmBarSconce: 'Applique bois',
    // 用途：装修抽屉复古铜鹅颈灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klCopperGooseneck: 'Lampe cuivre',
    // 用途：装修抽屉餐边弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klDiningFloorArc: 'Lampe arc',
    // 用途：装修抽屉玻璃罐小台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMasonJarLamp: 'Lampe bocal',
    // 用途：装修抽屉大理石柱台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMarblePillarLamp: 'Lampe marbre',
    // 用途：装修抽屉防油平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klFlushPanelCeiling: 'Plafonnier',
    // 用途：装修抽屉四头轨道顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klTrackSpotCeiling: 'Rail 4 spots',
    // 用途：装修抽屉橡木单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbOakSingle: 'Lit simple',
    // 用途：装修抽屉温馨双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCozyDouble: 'Lit double',
    // 用途：装修抽屉法式铁艺床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbFrenchIron: 'Lit en fer',
    // 用途：装修抽屉四柱帷幔床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCanopyGrand: 'Lit baldaquin',
    // 用途：装修抽屉日式榻榻米家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbTatamiLow: 'Lit tatami',
    // 用途：装修抽屉橡木双门柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwOakDouble: 'Armoire bois',
    // 用途：装修抽屉白漆百叶柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWhiteLouver: 'Placard blanc',
    // 用途：装修抽屉胡桃六斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWalnutChest: 'Commode noyer',
    // 用途：装修抽屉玻璃衣帽柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwGlassDisplay: 'Armoire vitrée',
    // 用途：装修抽屉雕花大衣橱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwCarvedArmoire: 'Armoire ornée',
    // 用途：装修抽屉原木床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOakNightstand: 'Chevet bois',
    // 用途：装修抽屉奶油梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvCreamDresser: 'Coiffeuse',
    // 用途：装修抽屉法式化妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOvalVanity: 'Coiffeuse chic',
    // 用途：装修抽屉台灯小边柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvLampSideboard: 'Buffet lampe',
    // 用途：装修抽屉实木穿衣镜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvFullMirror: 'Miroir pied',
    // 用途：装修抽屉百褶落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPleatedFloor: 'Lampadaire',
    // 用途：装修抽屉柔光圆月灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blMoonNightLamp: 'Lampe lune',
    // 用途：装修抽屉黄铜床头壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blBrassWallSconce: 'Applique laiton',
    // 用途：装修抽屉宣纸立柱灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPaperLanternTall: 'Lampe papier',
    // 用途：装修抽屉水晶床头台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCrystalBedside: 'Lampe cristal',
    // 用途：装修抽屉云朵吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCloudFlushCeiling: 'Plafond nuage',
    // 用途：装修抽屉星空圆环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blStarryRingCeiling: 'Anneau étoilé',
    // 用途：装修抽屉米白双人沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCreamLoveseat: 'Canapé crème',
    // 用途：装修抽屉焦糖皮沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCaramelLeather: 'Canapé cuir',
    // 用途：装修抽屉L形转角沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsSageSectional: 'Canapé angle',
    // 用途：装修抽屉法式贵妃椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsVelvetChaise: 'Méridienne',
    // 用途：装修抽屉暖灰单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsGreyArmchair: 'Fauteuil',
    // 用途：装修抽屉原木茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltOakCoffee: 'Table basse',
    // 用途：装修抽屉大理石茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMarbleOval: 'Table marbre',
    // 用途：装修抽屉简约电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMinimalTv: 'Meuble TV',
    // 用途：装修抽屉壁炉电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltFireplaceTv: 'TV cheminée',
    // 用途：装修抽屉黑胶影音柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltVinylConsole: 'Meuble vinyle',
    // 用途：装修抽屉几何编织毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldGeoRug: 'Tapis géo',
    // 用途：装修抽屉波斯花纹毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldPersianRug: 'Tapis persan',
    // 用途：装修抽屉暖杏绒圆毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldRoundPlushRug: 'Tapis rond',
    // 用途：装修抽屉琴叶榕盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldFiddleFig: 'Ficus lyrata',
    // 用途：装修抽屉龟背竹盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldMonsteraPot: 'Monstera',
    // 用途：装修抽屉钓鱼弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llArchMarbleFloor: 'Arc marbre',
    // 用途：装修抽屉三脚亚麻立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTripodLinenFloor: 'Lampe trépied',
    // 用途：装修抽屉彩玻复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTiffanyStandLamp: 'Lampe Tiffany',
    // 用途：装修抽屉极简长条壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llLinearWallLight: 'Barre murale',
    // 用途：装修抽屉宫廷火炬立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTorchereGold: 'Torchère or',
    // 用途：装修抽屉水晶吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llCrystalFlushCeiling: 'Lustre cristal',
    // 用途：装修抽屉分子魔豆顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llMolecularCeiling: 'Lustre bulles',
    // 用途：装修抽屉独立白浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btFreeTub: 'Baignoire',
    // 用途：装修抽屉猫脚复古缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btClawfootTub: 'Bain rétro',
    // 用途：装修抽屉玻璃淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btGlassShower: 'Douche vitrée',
    // 用途：装修抽屉桧木泡澡桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btHinokiTub: 'Bain hinoki',
    // 用途：装修抽屉按摩大浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btSpaJacuzzi: 'Jacuzzi',
    // 用途：装修抽屉立柱洗手盆家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnPedestalSink: 'Vasque pied',
    // 用途：装修抽屉原木镜柜台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnOakMirrorVanity: 'Meuble chêne',
    // 用途：装修抽屉双人大理石台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnDoubleMarble: 'Double vasque',
    // 用途：装修抽屉台下盆洗漱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnCeramicCabinet: 'Meuble vasque',
    // 用途：装修抽屉黄铜洗漱台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnBrassVintage: 'Vasque laiton',
    // 用途：装修抽屉防雾镜前灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMirrorBarLight: 'Barre miroir',
    // 用途：装修抽屉磨砂球形壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlGlobeWallSconce: 'Globe mural',
    // 用途：装修抽屉双头黄铜浴灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlTwinBrassSconce: 'Double laiton',
    // 用途：装修抽屉温泉香薰灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlSpaCandlePillar: 'Colonne spa',
    // 用途：装修抽屉柔光防水立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlWaterproofTower: 'Colonne bain',
    // 用途：装修抽屉集成暖风顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlHeaterPanelCeiling: 'Plafond chaud',
    // 用途：装修抽屉防雾圆盘顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMistRoundCeiling: 'Plafond rond',
    // 用途：装修抽屉经典坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfClassicWhite: 'WC classique',
    // 用途：装修抽屉智能马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfSmartBidet: 'WC japonais',
    // 用途：装修抽屉复古高箱马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfVintageHighTank: 'WC rétro',
    // 用途：装修抽屉壁挂坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfWallHung: 'WC suspendu',
    // 用途：装修抽屉奶油圆马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfCreamRound: 'WC crème',
    // 用途：装修抽屉窄缝收纳架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsSlimRack: 'Étagère fine',
    // 用途：装修抽屉镜面吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsMirrorWallCab: 'Armoire miroir',
    // 用途：装修抽屉脏衣篮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsLaundryHamper: 'Panier linge',
    // 用途：装修抽屉电热毛巾架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsTowelWarmer: 'Sèche-serviette',
    // 用途：装修抽屉清洁储物柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsCleanCloset: 'Placard balai',
    // 用途：装修抽屉感应小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSensorNightLight: 'Veilleuse',
    // 用途：装修抽屉筒形暖光壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlCylWallLamp: 'Tube mural',
    // 用途：装修抽屉原木方框壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodBracketLamp: 'Cadre bois',
    // 用途：装修抽屉窄缝转角立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSlimCornerLamp: 'Lampe angle',
    // 用途：装修抽屉磨砂灯管壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlFrostedTubeWall: 'Tube dépoli',
    // 用途：装修抽屉极简小吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlMiniDomeCeiling: 'Mini dôme',
    // 用途：装修抽屉原木方吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodSquareCeiling: 'Carré bois',
    // 用途：装修抽屉原木书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdOakStudy: 'Bureau bois',
    // 用途：装修抽屉双屏电竞桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDualGaming: 'Bureau gaming',
    // 用途：装修抽屉红木老板桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdExecutiveWood: 'Grand bureau',
    // 用途：装修抽屉电动升降桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdStandingDesk: 'Bureau debout',
    // 用途：装修抽屉建筑绘图台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDraftingTable: 'Table dessin',
    // 用途：装修抽屉五层原木架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbFiveTierOak: 'Étagère bois',
    // 用途：装修抽屉拱门法式柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbArchFrench: 'Vitrine arche',
    // 用途：装修抽屉阶梯展示架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbStepDisplay: 'Meuble gradin',
    // 用途：装修抽屉玻璃收藏柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbGlassCollector: 'Vitrine verre',
    // 用途：装修抽屉唱片杂志架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbVinylMagRack: 'Bac vinyles',
    // 用途：装修抽屉绿罩复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slBankerFloorLamp: 'Lampe verte',
    // 用途：装修抽屉长臂护眼壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slArchitectSwing: 'Bras mural',
    // 用途：装修抽屉双光阅读立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slReadingColumn: 'Liseuse',
    // 用途：装修抽屉画廊射灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slPictureGalleryLight: 'Rampe tableau',
    // 用途：装修抽屉环形护眼立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slSmartRingFloor: 'Anneau LED',
    // 用途：装修抽屉护眼平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slFullSpecCeiling: 'Panneau LED',
    // 用途：装修抽屉实木框吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slOakFrameCeiling: 'Cadre plafond',
    // 用途：装修抽屉立式钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmUprightPiano: 'Piano droit',
    // 用途：装修抽屉三角钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGrandPiano: 'Piano à queue',
    // 用途：装修抽屉写生画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmArtEasel: 'Chevalet',
    // 用途：装修抽屉电吉他音箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGuitarAmp: 'Ampli guitare',
    // 用途：装修抽屉陶艺拉坯台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmPotteryWheel: 'Tour potier',
    // 用途：装修抽屉复古街机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgRetroArcade: 'Borne arcade',
    // 用途：装修抽屉绿呢台球桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgPoolTable: 'Billard',
    // 用途：装修抽屉桌游棋牌桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgBoardGameTable: 'Table jeux',
    // 用途：装修抽屉投影幕布墙家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgProjectorScreen: 'Écran ciné',
    // 用途：装修抽屉迷你调酒吧家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgMiniBar: 'Mini-bar',
    // 用途：装修抽屉居家跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcTreadmill: 'Tapis course',
    // 用途：装修抽屉动感单车家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSpinBike: 'Vélo indoor',
    // 用途：装修抽屉哑铃健身架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcDumbbellRack: 'Haltères',
    // 用途：装修抽屉缝纫工作台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSewingBench: 'Table couture',
    // 用途：装修抽屉多肉花架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSucculentStand: 'Porte-plantes',
    // 用途：装修抽屉摄影柔光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStudioSoftbox: 'Softbox',
    // 用途：装修抽屉霓虹氛围壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlNeonWallBar: 'Néon mural',
    // 用途：装修抽屉炫彩转角灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlRgbCornerPole: 'Colonne RGB',
    // 用途：装修抽屉舞台聚光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStageSpotlight: 'Projecteur',
    // 用途：装修抽屉熔岩氛围立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlLavaAmbientLamp: 'Lampe lave',
    // 用途：装修抽屉幻彩星环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlHaloRgbCeiling: 'Halo RGB',
    // 用途：装修抽屉几何六边顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlGeoGridCeiling: 'Plafond hexa',
  },
};
