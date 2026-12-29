// 美式英文（en-US）房屋室内 3D 装修玩法界面词条：加载与视角工具栏、状态提示、分类页签、房间名称、家具子分类、地板／墙面材质、门样式与 339 件家具名称。
export default {
  // 用途：进入房屋室内时的加载遮罩提示文字（居中宽 260px，16px 字）｜上限：全角 16／半角 29
  loading: 'Entering house…',
  // 用途：未自定义名称时进入房屋加载界面及直达房屋冷启动开屏的带序号默认标题（保留兼容键），name 为房屋类型名称，id 为房屋持久化编号（居中宽 260px，22px 字）｜上限：全角 12／半角 22
  loadingTitle: '{name} #{id}',
  // 用途：首次摆放房屋后弹出的房屋命名弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  nameConfirmTitle: 'Name house',
  // 用途：点击房屋气泡改名按钮后弹出的修改名称弹窗标题（弹窗标题宽 256px，20px 字）｜上限：全角 12／半角 23
  renameTitle: 'Rename house',
  // 用途：房屋命名与改名输入框为空时的占位提示（输入框内宽 220px，16px 字）｜上限：全角 13／半角 25
  namePlaceholder: 'Enter house name',
  // 用途：房屋命名或改名提交空名称时的红字校验提示（浮字宽 280px，16px 字）｜上限：全角 17／半角 31
  nameEmpty: 'Please enter a house name',
  // 用途：成功保存房屋名称后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  renamed: 'House name saved',
  // 用途：大地图底部房屋屋顶选色面板标题前缀（面板宽 300–512px，16px 字）｜上限：全角 8／半角 16
  roofColorTitle: 'Roof color',
  // 用途：房屋屋顶选色面板标题中标注当前房型默认原色（16px 字）｜上限：全角 4／半角 8
  roofColorDefaultTag: 'Default',
  // 用途：成功保存房屋屋顶颜色后的顶部轻提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  roofColorSaved: 'Roof color updated',
  roofColors: {
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    terracotta: 'Terracotta',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    slate: 'Slate Blue',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    verdigris: 'Verdigris',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    crimson: 'Crimson',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    amber: 'Amber Gold',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    forest: 'Pine Green',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    cobalt: 'Cobalt Blue',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    sky: 'Sky Blue',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    plum: 'Lavender',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    rose: 'Sakura Pink',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    walnut: 'Walnut',
    // 用途：房屋屋顶选色面板标题与色块辅助名称（16px 字）｜上限：全角 6／半角 12
    charcoal: 'Obsidian',
  },
  // 用途：房屋室内顶部栏返回庄园按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  exit: 'To Manor',
  // 用途：房屋室内装修面板入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  decorate: 'Decorate',
  moveIn: {
    // 用途：房屋未达到入住条件时，室内左上房屋名下方的提示胶囊，右侧带「？」（320px 竖屏文字宽 151px，14px 字）｜上限：全角 10／半角 19
    hint: 'Not livable yet',
    // 用途：点按入住提示「？」后机器人讲解的第一句（开场教学式头顶气泡，逐句点按推进，男女机器人共用）｜上限：每行全角 17／半角 32，最多 4 行
    lead: 'Move-in check failed. Add the missing essentials and the Owner can live here.',
    // 用途：机器人讲解缺少的家具，items 为装修抽屉小标题（house.subs.*）列表，至多 5 项；「」内与装修按钮（house.decorate）一致｜上限：每行全角 17／半角 32，最多 4 行（含列表）
    furniture: 'Missing furniture: {items}. Open 「Decorate」 and place one of each type.',
    // 用途：机器人讲解部分房间缺灯，count 为缺灯房间数，同时在画面中高亮这些房间的地板；不写房间名，玩家可自由决定房间用途｜上限：每行全角 17／半角 32，最多 4 行
    lights: 'Rooms without a lamp: {count}, floors lit up. Place at least one in each.',
    // 用途：机器人讲解全部房间都缺灯｜上限：每行全角 17／半角 32，最多 4 行
    lightsAll: 'No room has a lamp yet. Place at least one in every room.',
  },
  furnishing: {
    // 用途：房屋合格且仍有房间未布置时，室内左上房屋名下方的提示胶囊，右侧「？」；done、total 为房间数（320px 竖屏文字宽 151px，14px 字，放不下时缩小）｜上限：全角 10／半角 19
    hint: 'Furnished {done}/{total}',
    // 用途：点按布置提示「？」后机器人讲解的第一句，说明布置房间的好处（头顶气泡，男女机器人共用）｜上限：每行全角 17／半角 32，最多 4 行
    lead: 'Once the house is livable, each furnished room raises the daily cap on manager gift capsules.',
    // 用途：机器人讲解的第二句，count 为未布置房间数，pieces 为每间所需家具件数，同时高亮这些房间的地板｜上限：每行全角 17／半角 32，最多 4 行
    rooms: 'Rooms still to furnish: {count}, floors lit up. Place {pieces} different pieces in each; lamps do not count.',
  },
  // 用途：房屋室内视角工具栏左转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateLeft: 'Turn left',
  // 用途：房屋室内视角工具栏右转视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  rotateRight: 'Turn right',
  // 用途：房屋室内视角工具栏重置视角按钮辅助名称（宽 72px，14px 字）｜上限：全角 5／半角 9
  resetView: 'Reset',
  // 用途：房屋室内墙体显示切换按钮（半墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeHalf: 'Half',
  // 用途：房屋室内墙体显示切换按钮（全墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeFull: 'Full',
  // 用途：房屋室内墙体显示切换按钮（低墙模式，宽 56px，14px 字）｜上限：全角 4／半角 7
  wallModeLow: 'Low',
  // 用途：房屋室内灯光切换按钮（开灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOn: 'Light on',
  // 用途：房屋室内灯光切换按钮（关灯，宽 56px，14px 字）｜上限：全角 4／半角 7
  lightOff: 'Light off',
  // 用途：灯光家具编辑底栏白光色温模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightWhite: 'White',
  // 用途：灯光家具编辑底栏彩光色相模式切换按钮（宽 46px，12px 字）｜上限：全角 3／半角 6
  lightColor: 'Color',
  // 用途：灯光家具编辑底栏亮度拉杆左侧标签（宽 44px，12px 字）｜上限：全角 3／半角 6
  lightBrightness: 'Brightness',
  // 用途：灯光家具编辑底栏恢复默认颜色与亮度按钮（宽 52px，12px 字）｜上限：全角 4／半角 7
  lightReset: 'Default',
  // 用途：仅修改灯光颜色或亮度并确认后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  lightUpdated: 'Light saved',
  // 用途：地板与墙面材质铺设面板全屋应用按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  applyAll: 'Apply all',
  // 用途：地板与墙面材质铺设时的顶部引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapRoomHint: 'Tap a room to preview & confirm',
  // 用途：门样式更换时的底部操作栏引导提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  tapDoorHint: 'Tap a door to preview & confirm',
  // 用途：地板、墙面或门草稿无改动时点击确认的顶部提示（宽 260px，14px 字，按任务卡收紧）｜上限：全角 16／半角 29
  noSurfaceChanges: 'Pick an area to change first',
  // 用途：材质卡片底部已解锁状态文字（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11
  owned: 'Unlocked',
  // 用途：首次解锁并应用地板时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedFloor: 'Floor applied & unlocked',
  // 用途：首次解锁并应用墙面时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedWall: 'Wall applied & unlocked',
  // 用途：首次解锁并应用内门时的场景原位飘字（飘字框宽 210px，17px 字，最多 2 行）｜上限：每行全角 12／半角 22，最多 2 行
  unlockedDoor: 'Door applied & unlocked',
  // 用途：材质应用到房间后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  applied: 'Applied',
  // 用途：家具摆放完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Placed',
  // 用途：家具移动完成后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Moved',
  // 用途：家具收回库存后的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  retrieved: 'Returned to stock',
  // 用途：家具当前位置冲突或越界时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  cannotPlace: 'Can’t place here',
  // 用途：壁挂或靠墙家具未贴墙时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  wallRequired: 'Must be placed against a wall',
  // 用途：房间内无可用空位摆放家具时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noValidSpot: 'Not enough space in this room',
  // 用途：购买家具或解锁材质时铂金币不足的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shellShort: 'Not enough Platinum Coins',
  // 用途：家具卡片库存数量行，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  stock: 'Stock ×{count}',
  // 用途：家具卡片占地格数角标，w、d 为长宽格数（角标宽 52px，11px 字）｜上限：全角 4／半角 8
  sizeTag: '{w}×{d}',
  // 用途：地毯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerFloor: 'Rug',
  // 用途：壁挂类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerWall: 'Wall',
  // 用途：吸顶灯类家具卡片层级角标（角标宽 44px，11px 字）｜上限：全角 4／半角 7
  layerCeiling: 'Ceiling',
  tabs: {
    // 用途：房屋装修抽屉地板主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    floors: 'Floors',
    // 用途：房屋装修抽屉墙面主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    walls: 'Walls',
    // 用途：房屋装修抽屉门主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    doors: 'Doors',
    // 用途：房屋装修抽屉厨房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    kitchen: 'Kitchen',
    // 用途：房屋装修抽屉卧室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bedroom: 'Bedroom',
    // 用途：房屋装修抽屉客厅主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    living: 'Living',
    // 用途：房屋装修抽屉浴室主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    bathroom: 'Bath',
    // 用途：房屋装修抽屉厕所主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    toilet: 'Toilet',
    // 用途：房屋装修抽屉书房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    study: 'Study',
    // 用途：房屋装修抽屉兴趣房主分类页签（宽 68px，14px 字）｜上限：全角 4／半角 8
    hobby: 'Hobby',
  },
  rooms: {
    // 用途：室内客厅房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    living: 'Living Room',
    // 用途：室内厨房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    kitchen: 'Kitchen',
    // 用途：室内主卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bedroom: 'Master Bed',
    // 用途：室内客卧房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBedroom: 'Guest Room',
    // 用途：室内浴室房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    bathroom: 'Bathroom',
    // 用途：室内客卫房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    guestBathroom: 'Guest Bath',
    // 用途：室内厕所房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    toilet: 'Toilet',
    // 用途：室内书房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    study: 'Study',
    // 用途：室内兴趣房房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    hobby: 'Hobby Room',
    // 用途：室内单间房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    studioRoom: 'Studio',
    // 用途：室内卫浴间房间名称标签与铺设目标提示（宽 84px，14px 字）｜上限：全角 6／半角 10
    washroom: 'Washroom',
  },
  subs: {
    // 用途：装修抽屉厨房厨柜灶台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenCounter: 'Counters',
    // 用途：装修抽屉厨房餐桌椅二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenDining: 'Dining',
    // 用途：装修抽屉厨房冰箱电器二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenAppliance: 'Appliances',
    // 用途：装修抽屉厨房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    kitchenLighting: 'Lighting',
    // 用途：装修抽屉卧室床铺二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomBed: 'Beds',
    // 用途：装修抽屉卧室衣柜斗柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomWardrobe: 'Wardrobes',
    // 用途：装修抽屉卧室床头梳妆二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomVanity: 'Vanities',
    // 用途：装修抽屉卧室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bedroomLighting: 'Lighting',
    // 用途：装修抽屉客厅沙发二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingSofa: 'Sofas',
    // 用途：装修抽屉客厅茶几电视柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingTableTv: 'Tables & TV',
    // 用途：装修抽屉客厅地毯绿植二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingDecor: 'Rugs/Plants',
    // 用途：装修抽屉客厅照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    livingLighting: 'Lighting',
    // 用途：装修抽屉浴室浴缸淋浴二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomTub: 'Tub/Shower',
    // 用途：装修抽屉浴室洗漱台二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomVanity: 'Vanities',
    // 用途：装修抽屉浴室照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    bathroomLighting: 'Lighting',
    // 用途：装修抽屉厕所马桶坐便二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletFixture: 'Toilets',
    // 用途：装修抽屉厕所卫浴收纳二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletStorage: 'Storage',
    // 用途：装修抽屉厕所照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    toiletLighting: 'Lighting',
    // 用途：装修抽屉书房书桌电脑桌二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyDesk: 'Desks',
    // 用途：装修抽屉书房书架展示柜二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyBookcase: 'Bookcases',
    // 用途：装修抽屉书房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    studyLighting: 'Lighting',
    // 用途：装修抽屉兴趣房音乐艺术二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyMusicArt: 'Music & Art',
    // 用途：装修抽屉兴趣房影音电玩二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyGameMedia: 'Games/Media',
    // 用途：装修抽屉兴趣房运动手作二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyCraftSport: 'Sport/Craft',
    // 用途：装修抽屉兴趣房照明二级页签（宽 84px，13px 字）｜上限：全角 6／半角 11
    hobbyLighting: 'Lighting',
  },
  floors: {
    // 用途：装修抽屉暖橡木地板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakPlank: 'Warm oak',
    // 用途：装修抽屉奶白釉面砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ceramicTile: 'Cream tile',
    // 用途：装修抽屉法式鱼骨木材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    herringbone: 'Herringbone',
    // 用途：装修抽屉棋盘大理石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    marbleCheck: 'Check marble',
    // 用途：装修抽屉暖石水磨石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terrazzo: 'Terrazzo',
    // 用途：装修抽屉胡桃筏板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    walnutRaft: 'Walnut',
    // 用途：装修抽屉枫木篮编材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mapleBasket: 'Maple',
    // 用途：装修抽屉雪松梯纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarLadder: 'Cedar',
    // 用途：装修抽屉青竹席材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooMat: 'Bamboo mat',
    // 用途：装修抽屉松木井框材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineCabin: 'Pine frame',
    // 用途：装修抽屉柚木甲板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    teakDeck: 'Teak deck',
    // 用途：装修抽屉白蜡交织材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ashWeave: 'Ash weave',
    // 用途：装修抽屉软木拼片材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    corkPatch: 'Cork tiles',
    // 用途：装修抽屉栗木双轨材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    chestnutRail: 'Twin rails',
    // 用途：装修抽屉桦木阶梯材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    birchSteps: 'Birch step',
    // 用途：装修抽屉地铁砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    metroBond: 'Subway',
    // 用途：装修抽屉青石叠铺材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slateStack: 'Slate',
    // 用途：装修抽屉砂岩板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sandFlag: 'Sandstone',
    // 用途：装修抽屉熔岩碎拼材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lavaPaver: 'Lava rock',
    // 用途：装修抽屉白垩十字材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    chalkCross: 'Chalk grid',
    // 用途：装修抽屉陶土风车材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    clayPinwheel: 'Pinwheel',
    // 用途：装修抽屉碧玉方胜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeSquare: 'Jade tile',
    // 用途：装修抽屉冰晶砌块材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    iceBrick: 'Ice brick',
    // 用途：装修抽屉玄岩跑道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    basaltTrack: 'Basalt',
    // 用途：装修抽屉珍珠八角材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlOctagon: 'Pearl tile',
    // 用途：装修抽屉柠檬桌格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonGingham: 'Gingham',
    // 用途：装修抽屉薄荷缎带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintRibbon: 'Mint band',
    // 用途：装修抽屉珊瑚花窗材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    coralPlus: 'Coral lace',
    // 用途：装修抽屉海浪纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanWave: 'Waves',
    // 用途：装修抽屉牛仔针脚材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    denimStitch: 'Denim',
    // 用途：装修抽屉丁香蝴蝶结材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lilacBow: 'Lilac bow',
    // 用途：装修抽屉蜜糖蜂巢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    honeyComb: 'Honeycomb',
    // 用途：装修抽屉西瓜切片材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonSlice: 'Melon',
    // 用途：装修抽屉巧克力块材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cocoaBar: 'Chocolate',
    // 用途：装修抽屉莓果格呢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    berryTartan: 'Berry grid',
    // 用途：装修抽屉水墨迷宫材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    inkMaze: 'Ink maze',
    // 用途：装修抽屉金边回纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldKey: 'Gold fret',
    // 用途：装修抽屉玫瑰花心材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    roseBloom: 'Rose bloom',
    // 用途：装修抽屉蓝星拼花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    azureStar: 'Blue star',
    // 用途：装修抽屉苔绿步道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mossPath: 'Moss path',
    // 用途：装修抽屉琥珀纸鸢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    amberKite: 'Amber kite',
    // 用途：装修抽屉紫晶沙漏材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    violetHourglass: 'Hourglass',
    // 用途：装修抽屉余烬箭羽材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    emberArrow: 'Fire arrow',
    // 用途：装修抽屉日光放射材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunburst: 'Sunburst',
    // 用途：装修抽屉象牙折扇材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryFan: 'Ivory fan',
    // 用途：装修抽屉王室徽印材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    royalSeal: 'Royal seal',
    // 用途：装修抽屉泻湖菱花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lagoonDiamond: 'Lagoon',
    // 用途：装修抽屉欧泊罗盘材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    opalCompass: 'Compass',
    // 用途：装修抽屉红宝三叶材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyTrefoil: 'Red clover',
    // 用途：装修抽屉午夜星轨材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    midnightOrbit: 'Star trail',
    // 用途：装修抽屉铜齿轮材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperGear: 'Copper cog',
    // 用途：装修抽屉翡翠盘结材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    emeraldKnot: 'Green knot',
    // 用途：装修抽屉黑玛瑙艺纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    onyxDeco: 'Onyx deco',
    // 用途：装修抽屉青瓷莲花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    porcelainLotus: 'Lotus tile',
    // 用途：装修抽屉彩棱拼毯材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    prismQuilt: 'Prism',
    // 用途：装修抽屉猫猫肉垫砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    catPawTile: 'Cat tile',
    // 用途：装修抽屉狗狗骨头砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    dogBoneTile: 'Dog tile',
    // 用途：装修抽屉仓鼠瓜子砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hamsterSeedTile: 'Hammy tile',
    // 用途：装修抽屉绵羊草地砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sheepMeadowTile: 'Sheep tile',
    // 用途：装修抽屉兔兔萝卜砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rabbitCarrotTile: 'Bunny tile',
    // 用途：装修抽屉桃子桃花砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peachBlossomTile: 'Peach tile',
    // 用途：装修抽屉柠檬切片砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonSliceTile: 'Lemon tile',
    // 用途：装修抽屉西瓜瓜子砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonSeedTile: 'Melon tile',
  },
  walls: {
    // 用途：装修抽屉奶白灰泥墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    creamPlaster: 'Cream wall',
    // 用途：装修抽屉鼠尾草护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sageWainscot: 'Sage panel',
    // 用途：装修抽屉暖陶文化砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brickLoft: 'Warm brick',
    // 用途：装修抽屉海风条纹纸材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blueStripe: 'Sea stripe',
    // 用途：装修抽屉鎏金雕花墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    goldPanel: 'Gold panel',
    // 用途：装修抽屉亚麻宽带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    linenBand: 'Linen band',
    // 用途：装修抽屉燕麦板条材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oatBattens: 'Oat slats',
    // 用途：装修抽屉粉桃护墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blushDado: 'Blush',
    // 用途：装修抽屉松木横墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineLodge: 'Pine lodge',
    // 用途：装修抽屉竹节屏风材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooScreen: 'Bamboo',
    // 用途：装修抽屉红陶砌墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    terracottaBond: 'Red clay',
    // 用途：装修抽屉海蓝搭板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    seaShiplap: 'Sea boards',
    // 用途：装修抽屉云白砌石材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cloudBlock: 'Clouds',
    // 用途：装修抽屉藤编墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    wickerReed: 'Wicker',
    // 用途：装修抽屉雪松细栅材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarSlats: 'Cedar',
    // 用途：装修抽屉薄荷长砖材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintMetro: 'Mint tile',
    // 用途：装修抽屉靛蓝小格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    indigoCheck: 'Indigo',
    // 用途：装修抽屉奶油贝边材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    butterScallop: 'Scallops',
    // 用途：装修抽屉蜜瓜条纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonStripe: 'Melon bars',
    // 用途：装修抽屉紫丁香格材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lilacLattice: 'Lilac grid',
    // 用途：装修抽屉海潮腰线材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanTide: 'High tide',
    // 用途：装修抽屉焦糖格呢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    caramelPlaid: 'Caramel',
    // 用途：装修抽屉橄榄马赛克材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oliveMosaic: 'Olive tile',
    // 用途：装修抽屉珊瑚编带材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    coralBraid: 'Coral band',
    // 用途：装修抽屉珍珠串材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlBeads: 'Pearls',
    // 用途：装修抽屉雏菊花田材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    daisyField: 'Daisies',
    // 用途：装修抽屉郁金香园材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tulipGarden: 'Tulips',
    // 用途：装修抽屉蕨叶纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    fernFrond: 'Fern frond',
    // 用途：装修抽屉盆栽仙人掌材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cactusPot: 'Cactus',
    // 用途：装修抽屉双樱桃材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cherryPair: 'Cherries',
    // 用途：装修抽屉柠檬树材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonTree: 'Lemon tree',
    // 用途：装修抽屉新芽花边材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sproutRow: 'Sprouts',
    // 用途：装修抽屉雪松林材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowPines: 'Snow pines',
    // 用途：装修抽屉莲池材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lotusPond: 'Lotus pond',
    // 用途：装修抽屉秋枫材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    autumnMaple: 'Fall maple',
    // 用途：装修抽屉晴空纸鸢材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    skyKites: 'Kites',
    // 用途：装修抽屉暮色街景材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    duskSkyline: 'City dusk',
    // 用途：装修抽屉雪山峰材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    alpinePeaks: 'Snow peaks',
    // 用途：装修抽屉海军船锚材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    navyAnchor: 'Anchor',
    // 用途：装修抽屉彩虹拱材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rainbowArch: 'Rainbow',
    // 用途：装修抽屉星月夜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    moonStars: 'Moonlight',
    // 用途：装修抽屉糖果城堡材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    candyCastle: 'Candy fort',
    // 用途：装修抽屉像素心材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pixelHearts: 'Pixel love',
    // 用途：装修抽屉琴键墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pianoKeys: 'Piano keys',
    // 用途：装修抽屉冰雪花材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowFlake: 'Snowflake',
    // 用途：装修抽屉翠玉回纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeFret: 'Jade fret',
    // 用途：装修抽屉红绒帷幔材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyVelvet: 'Red velvet',
    // 用途：装修抽屉黄铜拱廊材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    brassArcade: 'Arches',
    // 用途：装修抽屉乌木艺纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ebonyDeco: 'Ebony deco',
    // 用途：装修抽屉贝母镶板材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    shellInlay: 'Inlay',
    // 用途：装修抽屉红铜管道材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperPipes: 'Pipes',
    // 用途：装修抽屉蓝宝石纹材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sapphireGem: 'Sapphire',
    // 用途：装修抽屉象牙立柱材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryPillar: 'Column',
    // 用途：装修抽屉庆典旗帜材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    galaPennant: 'Bunting',
    // 用途：装修抽屉太阳神殿材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunTemple: 'Sun temple',
    // 用途：装修抽屉猫猫小鱼墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    catFishWall: 'Cat wall',
    // 用途：装修抽屉狗狗骨头墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    dogBoneWall: 'Dog wall',
    // 用途：装修抽屉仓鼠瓜子墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hamsterSeedWall: 'Hammy wall',
    // 用途：装修抽屉绵羊云朵墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sheepCloudWall: 'Sheep wall',
    // 用途：装修抽屉兔兔萝卜墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rabbitCarrotWall: 'Bunny wall',
    // 用途：装修抽屉桃子桃花墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peachBlossomWall: 'Peach wall',
    // 用途：装修抽屉柠檬切片墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonSliceWall: 'Lemon wall',
    // 用途：装修抽屉西瓜条纹墙材质卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonStripeWall: 'Melon wall',
  },
  doors: {
    // 用途：装修抽屉原木实木门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oakDoor: 'Oak door',
    // 用途：装修抽屉法式白格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    whiteFrenchDoor: 'French door',
    // 用途：装修抽屉磨砂玻璃门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    frostedBathDoor: 'Frosted door',
    // 用途：装修抽屉拱形复古门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    archWoodDoor: 'Arch door',
    // 用途：装修抽屉鎏金雕花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    gildedPalaceDoor: 'Gilded door',
    // 用途：装修抽屉雪松拼板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cedarPlankDoor: 'Cedar door',
    // 用途：装修抽屉谷仓斜撑门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    barnBraceDoor: 'Barn door',
    // 用途：装修抽屉枫木框门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mapleShakerDoor: 'Maple',
    // 用途：装修抽屉松木十字门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pineCrossDoor: 'Pine cross',
    // 用途：装修抽屉藤编门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rattanDoor: 'Rattan',
    // 用途：装修抽屉百叶门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    louverDoor: 'Louvered',
    // 用途：装修抽屉胡桃梯格门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    walnutLadderDoor: 'Walnut',
    // 用途：装修抽屉竹节门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bambooDoor: 'Bamboo',
    // 用途：装修抽屉蜜色竖板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    honeyBoardDoor: 'Honey wood',
    // 用途：装修抽屉柚木箭纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    teakChevronDoor: 'Teak arrow',
    // 用途：装修抽屉薄荷窄窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mintSlotDoor: 'Mint glass',
    // 用途：装修抽屉樱桃方窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cherryHatchDoor: 'Cherry',
    // 用途：装修抽屉靛蓝格窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    indigoGridDoor: 'Indigo',
    // 用途：装修抽屉柠檬舷窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonPortDoor: 'Porthole',
    // 用途：装修抽屉玫瑰扇窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    roseFanDoor: 'Fanlight',
    // 用途：装修抽屉天蓝双窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    skyTwinDoor: 'Twin panes',
    // 用途：装修抽屉芦苇屏门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    reedScreenDoor: 'Reed',
    // 用途：装修抽屉珍珠气窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pearlTransomDoor: 'Transom',
    // 用途：装修抽屉琥珀长窗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    amberPaneDoor: 'Amber pane',
    // 用途：装修抽屉冰晶像素门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    icePixelDoor: 'Ice pixels',
    // 用途：装修抽屉阁楼钢门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    loftSteelDoor: 'Steel loft',
    // 用途：装修抽屉保险库门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    safeDialDoor: 'Vault',
    // 用途：装修抽屉竞速条纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    racingDoor: 'Racing',
    // 用途：装修抽屉铜铆钉门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    copperBoltDoor: 'Rivets',
    // 用途：装修抽屉信号灯门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    signalDoor: 'Signal',
    // 用途：装修抽屉气闸舱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    airlockDoor: 'Airlock',
    // 用途：装修抽屉地铁车门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    metroDoor: 'Subway',
    // 用途：装修抽屉录音棚门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    studioDoor: 'Studio',
    // 用途：装修抽屉电路板门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    circuitDoor: 'Circuit',
    // 用途：装修抽屉货箱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    cargoDoor: 'Cargo',
    // 用途：装修抽屉森林门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    forestDoor: 'Forest',
    // 用途：装修抽屉郁金香门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tulipDoor: 'Tulip',
    // 用途：装修抽屉落日门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunsetDoor: 'Sunset',
    // 用途：装修抽屉浪花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    oceanDoor: 'Sea spray',
    // 用途：装修抽屉雪花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    snowDoor: 'Snowflake',
    // 用途：装修抽屉爱心门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    heartDoor: 'Heart',
    // 用途：装修抽屉猫爪门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pawDoor: 'Cat paw',
    // 用途：装修抽屉钢琴门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    pianoDoor: 'Piano',
    // 用途：装修抽屉火箭门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rocketDoor: 'Rocket',
    // 用途：装修抽屉城堡门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    castleDoor: 'Castle',
    // 用途：装修抽屉翠玉环门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    jadeRingDoor: 'Jade ring',
    // 用途：装修抽屉红宝徽门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rubyCrestDoor: 'Ruby crest',
    // 用途：装修抽屉乌木阶纹门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ebonyStepDoor: 'Ebony step',
    // 用途：装修抽屉象牙拱门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ivoryArchDoor: 'Ivory arch',
    // 用途：装修抽屉孔雀翎门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peacockDoor: 'Peacock',
    // 用途：装修抽屉莲花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lotusDoor: 'Lotus',
    // 用途：装修抽屉王冠门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    royalCrownDoor: 'Crown',
    // 用途：装修抽屉彩拼花门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    mosaicDoor: 'Mosaic',
    // 用途：装修抽屉星辰门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    starGateDoor: 'Star gate',
    // 用途：装修抽屉日芒门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sunRayDoor: 'Sun rays',
    // 用途：装修抽屉猫猫门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    catDoor: 'Kitty',
    // 用途：装修抽屉狗狗门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    dogDoor: 'Puppy',
    // 用途：装修抽屉仓鼠门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hamsterDoor: 'Hamster',
    // 用途：装修抽屉绵羊门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sheepDoor: 'Sheep',
    // 用途：装修抽屉兔兔门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    rabbitDoor: 'Bunny',
    // 用途：装修抽屉桃子门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    peachDoor: 'Peach',
    // 用途：装修抽屉柠檬门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lemonDoor: 'Lemon',
    // 用途：装修抽屉西瓜冰棒门样式卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    melonDoor: 'Melon pop',
  },
  furniture: {
    // 用途：装修抽屉原木燃气灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcGasStove: 'Oak stove',
    // 用途：装修抽屉乡村砖砌灶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBrickHearth: 'Brick hearth',
    // 用途：装修抽屉不锈钢台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcSteelPrep: 'Steel bench',
    // 用途：装修抽屉大理石岛台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcMarbleIsland: 'Marble island',
    // 用途：装修抽屉暖木烘焙台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcBakeryBench: 'Bakery bench',
    // 用途：装修抽屉仓鼠灶台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcHamsterStove: 'Hammy stove',
    // 用途：装修抽屉猫猫料理台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcCatPrep: 'Cat counter',
    // 用途：装修抽屉狗狗灶台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcDogRange: 'Dog stove',
    // 用途：装修抽屉绵羊揉面台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcSheepBench: 'Sheep bakery',
    // 用途：装修抽屉兔兔切菜台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcRabbitPrep: 'Bunny counter',
    // 用途：装修抽屉桃子灶台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcPeachStove: 'Peach stove',
    // 用途：装修抽屉柠檬揉面台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcLemonBench: 'Lemon bakery',
    // 用途：装修抽屉西瓜岛台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kcMelonIsland: 'Melon island',
    // 用途：装修抽屉橡木餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdOakFour: 'Oak table',
    // 用途：装修抽屉圆形咖啡桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdRoundCafe: 'Cafe table',
    // 用途：装修抽屉乡村长餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdLongFarm: 'Farm table',
    // 用途：装修抽屉法式白餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdFrenchWhite: 'White table',
    // 用途：装修抽屉大理石宴桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdBanquetMarble: 'Banquet table',
    // 用途：装修抽屉狗狗餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdDogTable: 'Dog dinette',
    // 用途：装修抽屉猫猫餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdCatTable: 'Cat dinette',
    // 用途：装修抽屉仓鼠餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdHamsterTable: 'Hammy dinette',
    // 用途：装修抽屉绵羊餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdSheepTable: 'Sheep dinette',
    // 用途：装修抽屉兔兔餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdRabbitTable: 'Bunny dinette',
    // 用途：装修抽屉桃子餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdPeachTable: 'Peach dinette',
    // 用途：装修抽屉柠檬餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdLemonTable: 'Lemon dinette',
    // 用途：装修抽屉西瓜长餐桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kdMelonTable: 'Melon dinette',
    // 用途：装修抽屉薄荷冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaMintFridge: 'Mint fridge',
    // 用途：装修抽屉双门大冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaDoubleFridge: 'Double fridge',
    // 用途：装修抽屉咖啡角柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaCoffeeBar: 'Coffee bar',
    // 用途：装修抽屉双层烤箱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaOvenTower: 'Oven tower',
    // 用途：装修抽屉净水直饮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaWaterStation: 'Water bar',
    // 用途：装修抽屉猫猫冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaCatFridge: 'Cat fridge',
    // 用途：装修抽屉兔兔烤箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaRabbitOven: 'Bunny oven',
    // 用途：装修抽屉狗狗饮水机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaDogWater: 'Dog water bar',
    // 用途：装修抽屉仓鼠粮仓家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaHamsterPantry: 'Hammy pantry',
    // 用途：装修抽屉绵羊奶吧家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaSheepMilk: 'Lamb milk bar',
    // 用途：装修抽屉桃子冰箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaPeachFridge: 'Peach fridge',
    // 用途：装修抽屉柠檬榨汁机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaLemonJuicer: 'Lemon juicer',
    // 用途：装修抽屉西瓜冰沙机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    kaMelonIce: 'Melon slushie',
    // 用途：装修抽屉暖木厨台壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klWarmBarSconce: 'Wood sconce',
    // 用途：装修抽屉复古铜鹅颈灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klCopperGooseneck: 'Copper lamp',
    // 用途：装修抽屉餐边弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klDiningFloorArc: 'Arc lamp',
    // 用途：装修抽屉玻璃罐小台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMasonJarLamp: 'Jar lamp',
    // 用途：装修抽屉大理石柱台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMarblePillarLamp: 'Marble lamp',
    // 用途：装修抽屉防油平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klFlushPanelCeiling: 'Panel light',
    // 用途：装修抽屉四头轨道顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klTrackSpotCeiling: 'Track light',
    // 用途：装修抽屉绵羊吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klSheepCeiling: 'Sheep dome',
    // 用途：装修抽屉猫猫壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klCatSconce: 'Cat sconce',
    // 用途：装修抽屉狗狗落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klDogFloor: 'Dog lamp',
    // 用途：装修抽屉仓鼠罐灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klHamsterJar: 'Hammy jar',
    // 用途：装修抽屉兔兔吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klRabbitCeiling: 'Bunny dome',
    // 用途：装修抽屉桃子吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klPeachCeiling: 'Peach dome',
    // 用途：装修抽屉柠檬壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klLemonSconce: 'Lemon sconce',
    // 用途：装修抽屉西瓜落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    klMelonFloor: 'Melon lamp',
    // 用途：装修抽屉橡木单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbOakSingle: 'Single bed',
    // 用途：装修抽屉温馨双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCozyDouble: 'Double bed',
    // 用途：装修抽屉法式铁艺床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbFrenchIron: 'Iron bed',
    // 用途：装修抽屉四柱帷幔床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCanopyGrand: 'Canopy bed',
    // 用途：装修抽屉日式榻榻米家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbTatamiLow: 'Tatami bed',
    // 用途：装修抽屉猫猫双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbCatDouble: 'Cat bed',
    // 用途：装修抽屉绵羊单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbSheepSingle: 'Sheep bed',
    // 用途：装修抽屉狗狗单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbDogSingle: 'Dog bed',
    // 用途：装修抽屉仓鼠窝床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbHamsterNest: 'Hammy nest',
    // 用途：装修抽屉兔兔双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbRabbitDouble: 'Bunny bed',
    // 用途：装修抽屉桃子双人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbPeachDouble: 'Peach bed',
    // 用途：装修抽屉柠檬单人床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbLemonSingle: 'Lemon bed',
    // 用途：装修抽屉西瓜窝床家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bbMelonNest: 'Melon nest',
    // 用途：装修抽屉橡木双门柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwOakDouble: 'Oak closet',
    // 用途：装修抽屉白漆百叶柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWhiteLouver: 'White closet',
    // 用途：装修抽屉胡桃六斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwWalnutChest: 'Walnut chest',
    // 用途：装修抽屉玻璃衣帽柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwGlassDisplay: 'Glass closet',
    // 用途：装修抽屉雕花大衣橱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwCarvedArmoire: 'Armoire',
    // 用途：装修抽屉狗狗衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwDogWardrobe: 'Dog closet',
    // 用途：装修抽屉猫猫衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwCatWardrobe: 'Cat closet',
    // 用途：装修抽屉仓鼠衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwHamsterWardrobe: 'Hammy closet',
    // 用途：装修抽屉绵羊衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwSheepWardrobe: 'Sheep closet',
    // 用途：装修抽屉兔兔衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwRabbitWardrobe: 'Bunny closet',
    // 用途：装修抽屉桃子衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwPeachWardrobe: 'Peach closet',
    // 用途：装修抽屉柠檬衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwLemonWardrobe: 'Lemon closet',
    // 用途：装修抽屉西瓜衣柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bwMelonWardrobe: 'Melon closet',
    // 用途：装修抽屉原木床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOakNightstand: 'Nightstand',
    // 用途：装修抽屉奶油梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvCreamDresser: 'Cream vanity',
    // 用途：装修抽屉法式化妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvOvalVanity: 'Oval vanity',
    // 用途：装修抽屉台灯小边柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvLampSideboard: 'Sideboard',
    // 用途：装修抽屉实木穿衣镜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvFullMirror: 'Full mirror',
    // 用途：装修抽屉仓鼠床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvHamsterStand: 'Hammy bedside',
    // 用途：装修抽屉猫猫梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvCatVanity: 'Cat vanity',
    // 用途：装修抽屉狗狗床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvDogStand: 'Dog bedside',
    // 用途：装修抽屉绵羊斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvSheepDresser: 'Sheep dresser',
    // 用途：装修抽屉兔兔穿衣镜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvRabbitMirror: 'Bunny mirror',
    // 用途：装修抽屉桃子梳妆台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvPeachVanity: 'Peach vanity',
    // 用途：装修抽屉柠檬床头柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvLemonStand: 'Lemon bedside',
    // 用途：装修抽屉西瓜斗柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bvMelonDresser: 'Melon dresser',
    // 用途：装修抽屉百褶落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPleatedFloor: 'Pleated lamp',
    // 用途：装修抽屉柔光圆月灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blMoonNightLamp: 'Moon lamp',
    // 用途：装修抽屉黄铜床头壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blBrassWallSconce: 'Brass sconce',
    // 用途：装修抽屉宣纸立柱灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPaperLanternTall: 'Paper lamp',
    // 用途：装修抽屉水晶床头台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCrystalBedside: 'Crystal lamp',
    // 用途：装修抽屉云朵吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCloudFlushCeiling: 'Cloud light',
    // 用途：装修抽屉星空圆环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blStarryRingCeiling: 'Starry ring',
    // 用途：装修抽屉兔兔月亮灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blRabbitMoon: 'Bunny moon',
    // 用途：装修抽屉猫猫落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blCatFloor: 'Cat lamp',
    // 用途：装修抽屉狗狗台灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blDogBedside: 'Dog desk lamp',
    // 用途：装修抽屉仓鼠橡果灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blHamsterNut: 'Hammy acorn',
    // 用途：装修抽屉绵羊云顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blSheepCeiling: 'Sheep cloud',
    // 用途：装修抽屉桃子小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blPeachNight: 'Peach glow',
    // 用途：装修抽屉柠檬落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blLemonFloor: 'Lemon lamp',
    // 用途：装修抽屉西瓜吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    blMelonCeiling: 'Melon dome',
    // 用途：装修抽屉米白双人沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCreamLoveseat: 'Loveseat',
    // 用途：装修抽屉焦糖皮沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCaramelLeather: 'Leather sofa',
    // 用途：装修抽屉L形转角沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsSageSectional: 'L-shape sofa',
    // 用途：装修抽屉法式贵妃椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsVelvetChaise: 'Velvet chaise',
    // 用途：装修抽屉暖灰单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsGreyArmchair: 'Armchair',
    // 用途：装修抽屉狗狗沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsDogSofa: 'Dog sofa',
    // 用途：装修抽屉兔兔单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsRabbitChair: 'Bunny seat',
    // 用途：装修抽屉猫猫沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsCatSofa: 'Cat sofa',
    // 用途：装修抽屉仓鼠单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsHamsterChair: 'Hammy seat',
    // 用途：装修抽屉绵羊沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsSheepSofa: 'Sheep sofa',
    // 用途：装修抽屉桃子单人椅家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsPeachChair: 'Peach seat',
    // 用途：装修抽屉柠檬沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsLemonSofa: 'Lemon sofa',
    // 用途：装修抽屉西瓜沙发家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    lsMelonSofa: 'Melon sofa',
    // 用途：装修抽屉原木茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltOakCoffee: 'Coffee table',
    // 用途：装修抽屉大理石茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMarbleOval: 'Marble table',
    // 用途：装修抽屉简约电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMinimalTv: 'TV stand',
    // 用途：装修抽屉壁炉电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltFireplaceTv: 'Hearth TV',
    // 用途：装修抽屉黑胶影音柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltVinylConsole: 'Vinyl rack',
    // 用途：装修抽屉仓鼠茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltHamsterTable: 'Hammy table',
    // 用途：装修抽屉猫猫电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltCatTv: 'Cat TV stand',
    // 用途：装修抽屉狗狗茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltDogTable: 'Dog table',
    // 用途：装修抽屉绵羊茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltSheepTable: 'Sheep table',
    // 用途：装修抽屉兔兔唱片柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltRabbitVinyl: 'Bunny vinyl',
    // 用途：装修抽屉桃子茶几家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltPeachTable: 'Peach table',
    // 用途：装修抽屉柠檬唱片柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltLemonVinyl: 'Lemon vinyl',
    // 用途：装修抽屉西瓜电视柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ltMelonTv: 'Melon TV stand',
    // 用途：装修抽屉几何编织毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldGeoRug: 'Geo rug',
    // 用途：装修抽屉波斯花纹毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldPersianRug: 'Persian rug',
    // 用途：装修抽屉暖杏绒圆毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldRoundPlushRug: 'Round rug',
    // 用途：装修抽屉琴叶榕盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldFiddleFig: 'Fiddle fig',
    // 用途：装修抽屉龟背竹盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldMonsteraPot: 'Monstera',
    // 用途：装修抽屉猫爬架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldCatTree: 'Cat tree',
    // 用途：装修抽屉绵羊地毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldSheepRug: 'Sheep rug',
    // 用途：装修抽屉狗狗小屋家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldDogHouse: 'Dog house',
    // 用途：装修抽屉仓鼠乐园家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldHamsterPark: 'Hammy park',
    // 用途：装修抽屉兔兔地毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldRabbitRug: 'Bunny rug',
    // 用途：装修抽屉桃树盆栽家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldPeachTree: 'Peach tree',
    // 用途：装修抽屉柠檬水小摊家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldLemonStand: 'Lemonade cart',
    // 用途：装修抽屉西瓜地毯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    ldMelonRug: 'Melon rug',
    // 用途：装修抽屉钓鱼弧落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llArchMarbleFloor: 'Floor arc',
    // 用途：装修抽屉三脚亚麻立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTripodLinenFloor: 'Tripod lamp',
    // 用途：装修抽屉彩玻复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTiffanyStandLamp: 'Tiffany lamp',
    // 用途：装修抽屉极简长条壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llLinearWallLight: 'Wall bar',
    // 用途：装修抽屉宫廷火炬立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llTorchereGold: 'Gold torch',
    // 用途：装修抽屉水晶吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llCrystalFlushCeiling: 'Crystal dome',
    // 用途：装修抽屉分子魔豆顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llMolecularCeiling: 'Orb ceiling',
    // 用途：装修抽屉猫猫毛线灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llCatFloor: 'Cat yarn lamp',
    // 用途：装修抽屉狗狗弧形灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llDogArc: 'Dog arc lamp',
    // 用途：装修抽屉仓鼠葵花灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llHamsterSun: 'Hammy flower',
    // 用途：装修抽屉绵羊云朵灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llSheepCeiling: 'Sheep puffs',
    // 用途：装修抽屉兔兔月影灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llRabbitWall: 'Moon bunnies',
    // 用途：装修抽屉桃枝落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llPeachBranch: 'Peach branch',
    // 用途：装修抽屉柠檬吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llLemonCeiling: 'Lemon dome',
    // 用途：装修抽屉西瓜壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    llMelonWall: 'Melon sconce',
    // 用途：装修抽屉独立白浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btFreeTub: 'White tub',
    // 用途：装修抽屉猫脚复古缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btClawfootTub: 'Clawfoot tub',
    // 用途：装修抽屉玻璃淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btGlassShower: 'Glass shower',
    // 用途：装修抽屉桧木泡澡桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btHinokiTub: 'Hinoki tub',
    // 用途：装修抽屉按摩大浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btSpaJacuzzi: 'Spa tub',
    // 用途：装修抽屉狗狗浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btDogTub: 'Dog tub',
    // 用途：装修抽屉绵羊泡泡浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btSheepTub: 'Sheep tub',
    // 用途：装修抽屉猫猫淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btCatShower: 'Cat shower',
    // 用途：装修抽屉仓鼠浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btHamsterTub: 'Hammy tub',
    // 用途：装修抽屉兔兔浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btRabbitTub: 'Bunny tub',
    // 用途：装修抽屉桃子浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btPeachTub: 'Peach tub',
    // 用途：装修抽屉柠檬淋浴房家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btLemonShower: 'Lemon shower',
    // 用途：装修抽屉西瓜浴缸家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btMelonTub: 'Melon tub',
    // 用途：装修抽屉立柱洗手盆家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnPedestalSink: 'Pedestal sink',
    // 用途：装修抽屉原木镜柜台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnOakMirrorVanity: 'Oak vanity',
    // 用途：装修抽屉双人大理石台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnDoubleMarble: 'Double vanity',
    // 用途：装修抽屉台下盆洗漱柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnCeramicCabinet: 'Sink cabinet',
    // 用途：装修抽屉黄铜洗漱台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnBrassVintage: 'Brass vanity',
    // 用途：装修抽屉猫猫洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnCatVanity: 'Cat sink',
    // 用途：装修抽屉仓鼠洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnHamsterSink: 'Hammy sink',
    // 用途：装修抽屉狗狗洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnDogVanity: 'Dog sink',
    // 用途：装修抽屉绵羊洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnSheepSink: 'Sheep sink',
    // 用途：装修抽屉兔兔洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnRabbitVanity: 'Bunny sink',
    // 用途：装修抽屉桃子洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnPeachVanity: 'Peach sink',
    // 用途：装修抽屉柠檬洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnLemonSink: 'Lemon sink',
    // 用途：装修抽屉西瓜洗手台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    bnMelonVanity: 'Melon sink',
    // 用途：装修抽屉防雾镜前灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMirrorBarLight: 'Mirror bar',
    // 用途：装修抽屉磨砂球形壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlGlobeWallSconce: 'Globe sconce',
    // 用途：装修抽屉双头黄铜浴灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlTwinBrassSconce: 'Twin sconce',
    // 用途：装修抽屉温泉香薰灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlSpaCandlePillar: 'Spa pillar',
    // 用途：装修抽屉柔光防水立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlWaterproofTower: 'Bath tower',
    // 用途：装修抽屉集成暖风顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlHeaterPanelCeiling: 'Heater light',
    // 用途：装修抽屉防雾圆盘顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMistRoundCeiling: 'Mist ceiling',
    // 用途：装修抽屉兔兔壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlRabbitSconce: 'Bunny sconce',
    // 用途：装修抽屉猫猫浴室灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlCatSconce: 'Cat bath lamp',
    // 用途：装修抽屉狗狗镜前灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlDogMirror: 'Dog bone lamp',
    // 用途：装修抽屉仓鼠双头灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlHamsterDuo: 'Hammy twins',
    // 用途：装修抽屉绵羊泡泡灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlSheepBubble: 'Sheep bubble',
    // 用途：装修抽屉桃子浴室灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlPeachCeiling: 'Peach bath lamp',
    // 用途：装修抽屉柠檬镜前灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlLemonMirror: 'Lemon mirror',
    // 用途：装修抽屉西瓜浴室灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    btlMelonSconce: 'Melon bath lamp',
    // 用途：装修抽屉经典坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfClassicWhite: 'White toilet',
    // 用途：装修抽屉智能马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfSmartBidet: 'Smart bidet',
    // 用途：装修抽屉复古高箱马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfVintageHighTank: 'Retro toilet',
    // 用途：装修抽屉壁挂坐便器家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfWallHung: 'Wall toilet',
    // 用途：装修抽屉奶油圆马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfCreamRound: 'Cream toilet',
    // 用途：装修抽屉猫猫马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfCatToilet: 'Cat toilet',
    // 用途：装修抽屉绵羊马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfSheepToilet: 'Sheep toilet',
    // 用途：装修抽屉狗狗马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfDogToilet: 'Dog toilet',
    // 用途：装修抽屉仓鼠马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfHamsterToilet: 'Hammy toilet',
    // 用途：装修抽屉兔兔马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfRabbitToilet: 'Bunny toilet',
    // 用途：装修抽屉桃子马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfPeachToilet: 'Peach toilet',
    // 用途：装修抽屉柠檬马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfLemonToilet: 'Lemon toilet',
    // 用途：装修抽屉西瓜马桶家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tfMelonToilet: 'Melon toilet',
    // 用途：装修抽屉窄缝收纳架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsSlimRack: 'Slim rack',
    // 用途：装修抽屉镜面吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsMirrorWallCab: 'Mirror unit',
    // 用途：装修抽屉脏衣篮柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsLaundryHamper: 'Hamper',
    // 用途：装修抽屉电热毛巾架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsTowelWarmer: 'Towel rack',
    // 用途：装修抽屉清洁储物柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsCleanCloset: 'Clean closet',
    // 用途：装修抽屉狗狗纸巾架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsDogRack: 'Dog TP holder',
    // 用途：装修抽屉仓鼠收纳柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsHamsterCloset: 'Hammy cabinet',
    // 用途：装修抽屉猫猫吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsCatCabinet: 'Cat cabinet',
    // 用途：装修抽屉绵羊洗衣篮家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsSheepHamper: 'Sheep hamper',
    // 用途：装修抽屉兔兔置物架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsRabbitRack: 'Bunny rack',
    // 用途：装修抽屉桃子洗衣篮家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsPeachHamper: 'Peach hamper',
    // 用途：装修抽屉柠檬置物架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsLemonRack: 'Lemon rack',
    // 用途：装修抽屉西瓜吊柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tsMelonCabinet: 'Melon cabinet',
    // 用途：装修抽屉感应小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSensorNightLight: 'Night light',
    // 用途：装修抽屉筒形暖光壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlCylWallLamp: 'Tube sconce',
    // 用途：装修抽屉原木方框壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodBracketLamp: 'Wood frame',
    // 用途：装修抽屉窄缝转角立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSlimCornerLamp: 'Corner lamp',
    // 用途：装修抽屉磨砂灯管壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlFrostedTubeWall: 'Frosted tube',
    // 用途：装修抽屉极简小吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlMiniDomeCeiling: 'Mini dome',
    // 用途：装修抽屉原木方吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlWoodSquareCeiling: 'Oak ceiling',
    // 用途：装修抽屉兔兔小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlRabbitNight: 'Bunny glow',
    // 用途：装修抽屉猫猫小夜灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlCatNight: 'Cat glow',
    // 用途：装修抽屉狗狗提灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlDogLantern: 'Dog lantern',
    // 用途：装修抽屉仓鼠管道灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlHamsterTube: 'Hammy tube',
    // 用途：装修抽屉绵羊顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlSheepCeiling: 'Sheep ceiling',
    // 用途：装修抽屉桃子壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlPeachNight: 'Peach sconce',
    // 用途：装修抽屉柠檬提灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlLemonLantern: 'Lemon lantern',
    // 用途：装修抽屉西瓜顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    tlMelonCeiling: 'Melon ceiling',
    // 用途：装修抽屉原木书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdOakStudy: 'Oak desk',
    // 用途：装修抽屉双屏电竞桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDualGaming: 'Gaming desk',
    // 用途：装修抽屉红木老板桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdExecutiveWood: 'Boss desk',
    // 用途：装修抽屉电动升降桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdStandingDesk: 'Stand desk',
    // 用途：装修抽屉建筑绘图台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDraftingTable: 'Draft table',
    // 用途：装修抽屉狗狗书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdDogDesk: 'Dog desk',
    // 用途：装修抽屉兔兔书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdRabbitDesk: 'Bunny desk',
    // 用途：装修抽屉猫猫书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdCatDesk: 'Cat desk',
    // 用途：装修抽屉仓鼠书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdHamsterDesk: 'Hammy desk',
    // 用途：装修抽屉绵羊书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdSheepDesk: 'Sheep desk',
    // 用途：装修抽屉桃子书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdPeachDesk: 'Peach desk',
    // 用途：装修抽屉柠檬书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdLemonDesk: 'Lemon desk',
    // 用途：装修抽屉西瓜书桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sdMelonDesk: 'Melon desk',
    // 用途：装修抽屉五层原木架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbFiveTierOak: 'Oak shelf',
    // 用途：装修抽屉拱门法式柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbArchFrench: 'Arch shelf',
    // 用途：装修抽屉阶梯展示架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbStepDisplay: 'Step shelf',
    // 用途：装修抽屉玻璃收藏柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbGlassCollector: 'Display case',
    // 用途：装修抽屉唱片杂志架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbVinylMagRack: 'Record rack',
    // 用途：装修抽屉猫猫书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbCatShelf: 'Cat shelf',
    // 用途：装修抽屉仓鼠书架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbHamsterShelf: 'Hammy shelf',
    // 用途：装修抽屉狗狗书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbDogBookcase: 'Dog shelf',
    // 用途：装修抽屉绵羊书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbSheepBookcase: 'Sheep shelf',
    // 用途：装修抽屉兔兔书架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbRabbitShelf: 'Bunny shelf',
    // 用途：装修抽屉桃子书架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbPeachShelf: 'Peach shelf',
    // 用途：装修抽屉柠檬书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbLemonBookcase: 'Lemon shelf',
    // 用途：装修抽屉西瓜书柜家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    sbMelonBookcase: 'Melon shelf',
    // 用途：装修抽屉绿罩复古立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slBankerFloorLamp: 'Banker lamp',
    // 用途：装修抽屉长臂护眼壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slArchitectSwing: 'Swing lamp',
    // 用途：装修抽屉双光阅读立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slReadingColumn: 'Read lamp',
    // 用途：装修抽屉画廊射灯条家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slPictureGalleryLight: 'Gallery bar',
    // 用途：装修抽屉环形护眼立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slSmartRingFloor: 'Ring floor',
    // 用途：装修抽屉护眼平板顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slFullSpecCeiling: 'Day panel',
    // 用途：装修抽屉实木框吸顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slOakFrameCeiling: 'Frame light',
    // 用途：装修抽屉绵羊落地灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slSheepFloor: 'Sheep lamp',
    // 用途：装修抽屉猫猫画灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slCatWall: 'Cat art light',
    // 用途：装修抽屉狗狗阅读灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slDogReading: 'Dog read lamp',
    // 用途：装修抽屉仓鼠蘑菇灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slHamsterDesk: 'Hammy shroom',
    // 用途：装修抽屉兔兔顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slRabbitCeiling: 'Bunny panel',
    // 用途：装修抽屉桃子阅读灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slPeachReading: 'Peach read lamp',
    // 用途：装修抽屉柠檬顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slLemonCeiling: 'Lemon ceiling',
    // 用途：装修抽屉西瓜画灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    slMelonWall: 'Melon art light',
    // 用途：装修抽屉立式钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmUprightPiano: 'Piano',
    // 用途：装修抽屉三角钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGrandPiano: 'Grand piano',
    // 用途：装修抽屉写生画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmArtEasel: 'Art easel',
    // 用途：装修抽屉电吉他音箱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmGuitarAmp: 'Guitar amp',
    // 用途：装修抽屉陶艺拉坯台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmPotteryWheel: 'Pottery wheel',
    // 用途：装修抽屉猫猫钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmCatPiano: 'Cat piano',
    // 用途：装修抽屉狗狗吉他家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmDogGuitar: 'Dog guitar',
    // 用途：装修抽屉仓鼠陶艺台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmHamsterPottery: 'Hammy pottery',
    // 用途：装修抽屉绵羊画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmSheepEasel: 'Sheep easel',
    // 用途：装修抽屉兔兔三角琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmRabbitGrand: 'Bunny piano',
    // 用途：装修抽屉桃子钢琴家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmPeachPiano: 'Peach piano',
    // 用途：装修抽屉柠檬画架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmLemonEasel: 'Lemon easel',
    // 用途：装修抽屉西瓜陶艺台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hmMelonPottery: 'Melon pottery',
    // 用途：装修抽屉复古街机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgRetroArcade: 'Arcade',
    // 用途：装修抽屉绿呢台球桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgPoolTable: 'Pool table',
    // 用途：装修抽屉桌游棋牌桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgBoardGameTable: 'Game table',
    // 用途：装修抽屉投影幕布墙家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgProjectorScreen: 'Cinema wall',
    // 用途：装修抽屉迷你调酒吧家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgMiniBar: 'Mini bar',
    // 用途：装修抽屉狗狗游戏机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgDogArcade: 'Dog arcade',
    // 用途：装修抽屉猫猫投影幕家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgCatScreen: 'Cat screen',
    // 用途：装修抽屉仓鼠小吧台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgHamsterBar: 'Hammy bar',
    // 用途：装修抽屉绵羊桌游桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgSheepBoard: 'Sheep games',
    // 用途：装修抽屉兔兔游戏机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgRabbitArcade: 'Bunny arcade',
    // 用途：装修抽屉桃子游戏机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgPeachArcade: 'Peach arcade',
    // 用途：装修抽屉柠檬小吧台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgLemonBar: 'Lemon bar',
    // 用途：装修抽屉西瓜台球桌家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hgMelonPool: 'Melon pool',
    // 用途：装修抽屉居家跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcTreadmill: 'Treadmill',
    // 用途：装修抽屉动感单车家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSpinBike: 'Spin bike',
    // 用途：装修抽屉哑铃健身架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcDumbbellRack: 'Weights',
    // 用途：装修抽屉缝纫工作台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSewingBench: 'Sewing desk',
    // 用途：装修抽屉多肉花架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSucculentStand: 'Plant stand',
    // 用途：装修抽屉仓鼠跑轮家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcHamsterWheel: 'Hamster wheel',
    // 用途：装修抽屉绵羊织布机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcSheepLoom: 'Sheep loom',
    // 用途：装修抽屉猫猫跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcCatTreadmill: 'Cat treadmill',
    // 用途：装修抽屉狗狗哑铃架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcDogDumbbell: 'Dog weights',
    // 用途：装修抽屉兔兔种植架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcRabbitGarden: 'Bunny garden',
    // 用途：装修抽屉桃子动感单车家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcPeachBike: 'Peach bike',
    // 用途：装修抽屉柠檬缝纫台家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcLemonSewing: 'Lemon sewing',
    // 用途：装修抽屉西瓜跑步机家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hcMelonTreadmill: 'Melon treadmill',
    // 用途：装修抽屉摄影柔光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStudioSoftbox: 'Softbox',
    // 用途：装修抽屉霓虹氛围壁灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlNeonWallBar: 'Neon bar',
    // 用途：装修抽屉炫彩转角灯柱家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlRgbCornerPole: 'RGB pole',
    // 用途：装修抽屉舞台聚光灯架家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlStageSpotlight: 'Spotlight',
    // 用途：装修抽屉熔岩氛围立灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlLavaAmbientLamp: 'Lava lamp',
    // 用途：装修抽屉幻彩星环顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlHaloRgbCeiling: 'RGB halo',
    // 用途：装修抽屉几何六边顶灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlGeoGridCeiling: 'Hex light',
    // 用途：装修抽屉兔兔霓虹灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlRabbitNeon: 'Bunny neon',
    // 用途：装修抽屉猫猫霓虹灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlCatNeon: 'Cat neon',
    // 用途：装修抽屉狗狗聚光灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlDogSpot: 'Dog spotlight',
    // 用途：装修抽屉仓鼠熔岩灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlHamsterLava: 'Hammy lava',
    // 用途：装修抽屉绵羊光环灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlSheepCeiling: 'Sheep halo',
    // 用途：装修抽屉桃花光环灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlPeachCeiling: 'Blossom halo',
    // 用途：装修抽屉柠檬霓虹灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlLemonNeon: 'Lemon neon',
    // 用途：装修抽屉西瓜熔岩灯家具卡片名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
    hlMelonLava: 'Melon lava',
  },
};
