export default {
  constructionHelp: {
    female: {
      // 用途：妮娅的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Pick a line and I’ll cast my building spell!',
      // 用途：妮娅的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'These lines are yours! Pick a spot and I’ll cast my spell!',
      // 用途：妮娅的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Pick a manor! Once built, head in and I’ll cast my spell!',
      // 用途：妮娅的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'I did the math! Stored decor costs no Platinum Coins!',
      // 用途：妮娅的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Pick a shop or attraction to draw crowds and great sales!',
      // 用途：妮娅的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Pick a lounge to build so everyone can drop in and unwind!',
      // 用途：点击旅店或帐篷缺停车场气泡时妮娅的说明｜上限：全角 30／半角 60
      needsParking: 'Summon roadside Parking nearby so guests can stay!',
    },
    male: {
      // 用途：赫曼的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Pick a line. Let’s find a spot for it together.',
      // 用途：赫曼的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'No need to buy these lines again. Just pick a spot.',
      // 用途：赫曼的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Pick a house you like. Once built, let’s decorate inside.',
      // 用途：赫曼的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Your decor’s tucked away. Put it back out anytime.',
      // 用途：赫曼的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Pick a shop or attraction and we’ll set it on a fine block.',
      // 用途：赫曼的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Pick a fun venue so neighbors and guests can relax inside.',
      // 用途：点击旅店或帐篷缺停车场气泡时赫曼的说明｜上限：全角 30／半角 60
      needsParking: 'Folks can stay if we add roadside Parking nearby.',
    },
    robot: {
      // 用途：夜班机器人产线横幅提示｜上限：全角 30／半角 60
      lines: 'Select a line, then specify a plot.',
      // 用途：夜班机器人待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Lines awaiting placement require no further purchase.',
      // 用途：夜班机器人房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Select a house and plot. Enter to decorate once built.',
      // 用途：夜班机器人装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Decor placement uses existing stock first.',
      // 用途：夜班机器人商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Select a shop or attraction, then specify a valid plot.',
      // 用途：夜班机器人娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Select an entertainment venue and plot. Enter once built.',
      // 用途：点击旅店或帐篷缺停车场气泡时夜班机器人的说明｜上限：全角 30／半角 60
      needsParking: 'Overnight guests require nearby roadside Parking.',
    },
  },
  // 用途：地图底栏选中虚影时的名称（宽 292px，16px 字）｜上限：全角 18／半角 33
  ghostLabel: '{place} outline',
  // 用途：地图底栏删除虚影按钮的辅助名称（只显示图标）｜上限：全角 12／半角 22
  ghostDelete: 'Delete outline',
  // 用途：覆盖产线虚影确认弹窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  ghostTitle: 'Replace outline',
  // 用途：覆盖产线虚影确认弹窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
  ghostQuestion: 'The existing {place} outline will be replaced. Continue?',
  // 用途：覆盖产线虚影确认弹窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  ghostConfirm: 'Replace',
  // Title, up to 20 letters
  choose: 'Choose a line',
  // Placement actions, up to 12 letters
  move: 'Move line', rotate: 'Rotate', place: 'Place', pick: 'Pick a spot',
  // Placement messages, up to 32 letters
  busy: 'Choose a vacant plot', moved: 'Line moved',
  // 用途：港口建造入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  build: 'Build',
  // 用途：大地图右下「建造」按钮正上方的产线入口按钮，打开「全部产线」弹窗（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  linesEntry: 'Lines',
  // 用途：大地图右下「产线」按钮正上方的未完成麻将局快捷入口按钮，打开麻将馆（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  mahjongEntry: 'Mahjong',
  // 用途：大地图右下「产线」按钮正上方的未完成桌游局快捷入口按钮，打开桌游社（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  boardGameEntry: 'Games',
  // 用途：大地图右下「产线」按钮正上方的复数娱乐对局进行中快捷入口按钮，打开对局选择弹窗（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  activeGamesEntry: 'Matches',
  // 用途：复数娱乐对局进行中时弹出的对局选择弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 22
  activeGamesTitle: 'Active Matches',
  // 用途：对局选择弹窗中进入指定对局的按钮（宽 80px，14px 字）｜上限：全角 4／半角 8
  activeGamesResume: 'Resume',
  // 用途：港口建造弹窗产线页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  lines: 'Lines',
  // 用途：港口建造弹窗装饰页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  decor: 'Decor',
  // 用途：港口建造弹窗产线待放置标记（宽 88px，15px 字）｜上限：全角 5／半角 10
  pending: 'To place',
  // 用途：装饰卡片价位行与摆放标题，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  decorStock: 'Stock ×{count}',
  // 用途：建造菜单停车场、旅店、帐篷卡片居中提示与放置浮字（卡片宽约 82px，14px 字，浮字宽 210px，17px 字）｜上限：全角 5／半角 10
  decorLimit: 'Maxed out',
  // 用途：点选装饰卡或确认时余额不足的浮层提示（宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
  shellShort: 'Not enough Platinum Coins',
  // 用途：港口装饰移除按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  remove: 'Remove',
  // 用途：港口放置完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Placed',
  // 用途：港口装饰移除提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  removed: 'Decor removed',
  // 用途：港口装饰与产线冲突提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  occupied: 'Can’t place decor on a line',
  // 用途：港口无空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noSpace: 'No plots available',
  // 用途：大地图停车场选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  parkingRoad: 'Choose a plot next to a road',
  // 用途：大地图停车场仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  parkingFacing: 'The parking entrance must face the road',
  // 用途：大地图旅店选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  tavernRoad: 'Place the Inn next to a road',
  // 用途：大地图旅店仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  tavernFacing: 'The Inn entrance must face the road',
  // 用途：大地图停车场或旅店无可用地块的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  noParkingSpace: 'No roadside plots available',
  // 用途：大地图无空地时删除虚影的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  clearGhosts: 'No free plots. Delete some outlines first.',
  // 用途：港口产线覆盖装饰预告（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  cover: 'Will cover decor',
  // 用途：港口建造弹窗装饰放置说明（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  decorHint: 'Tap an empty plot or tap decor to replace it. Avoid lines.',
  // 用途：港口放置面板收回按钮的无障碍名称（按钮只显示图标）｜上限：全角 4／半角 8
  retrieve: 'Put away',
  // 用途：港口选择地块时装饰占用提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  decorBusy: 'Choose a plot without decor',
  // 用途：港口建造弹窗装饰植被筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  vegetationTab: 'Plants',
  // 用途：港口建造弹窗装饰道路筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  roadsTab: 'Roads',
  // 用途：港口建造弹窗装饰休闲筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  leisureTab: 'Leisure',
  // 用途：港口建造弹窗装饰景观筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  sceneryTab: 'Scenery',
  // 用途：港口建造弹窗装饰观光筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  tourismTab: 'Tourism',
  // 用途：港口建造弹窗装饰田园筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  farmTab: 'Farm',
  // 用途：港口建造弹窗田园装饰农田卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmField: 'Deco field',
  // 用途：港口建造弹窗田园装饰鱼塘卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmPond: 'Deco pond',
  // 用途：港口建造弹窗田园装饰牧场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmRanch: 'Deco ranch',
  // 用途：田园装饰选种抽屉标题与摆放面板图标辅助名称（标题宽 208px，25px 字）｜上限：全角 8／半角 15
  chooseVariety: 'Pick a variety',
  // 用途：田园装饰选种抽屉空景卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  emptyScenery: 'Empty',
  // 用途：装饰农田选种抽屉播种期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSow: 'Sown',
  // 用途：装饰农田选种抽屉幼苗期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSeedling: 'Sprout',
  // 用途：装饰农田选种抽屉成长期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageGrowing: 'Growing',
  // 用途：装饰农田选种抽屉成熟期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageMature: 'Mature',
  // 用途：港口建造弹窗装饰卡片底部向日葵名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunflower: 'Sunflower',
  // 用途：港口建造弹窗装饰卡片底部薰衣草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lavender: 'Lavender',
  // 用途：港口建造弹窗装饰卡片底部雏菊名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daisy: 'Daisy',
  // 用途：港口建造弹窗装饰卡片底部虞美人名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  poppy: 'Poppy',
  // 用途：港口建造弹窗装饰卡片底部鸢尾名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  iris: 'Iris',
  // 用途：港口建造弹窗装饰卡片底部水仙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daffodil: 'Daffodil',
  // 用途：港口建造弹窗装饰卡片底部蓝铃花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bluebell: 'Bluebell',
  // 用途：港口建造弹窗装饰卡片底部蒲苇名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  pampas: 'Pampas',
  // 用途：港口建造弹窗装饰卡片底部多肉花园名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  succulent: 'Succulents',
  // 用途：港口建造弹窗装饰卡片底部兰花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  orchid: 'Orchid',
  // 用途：港口建造弹窗装饰卡片底部绣球花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hydrangea: 'Hydrangea',
  // 用途：港口建造弹窗装饰卡片底部杜鹃花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  azalea: 'Azalea',
  // 用途：港口建造弹窗装饰卡片底部山茶名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  camellia: 'Camellia',
  // 用途：港口建造弹窗装饰卡片底部丁香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lilac: 'Lilac',
  // 用途：港口建造弹窗装饰卡片底部连翘名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  forsythia: 'Forsythia',
  // 用途：港口建造弹窗装饰卡片底部冬青名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  holly: 'Holly',
  // 用途：港口建造弹窗装饰卡片底部铺地柏名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  juniper: 'Juniper',
  // 用途：港口建造弹窗装饰卡片底部螺旋黄杨名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  boxSpiral: 'Boxwood spiral',
  // 用途：港口建造弹窗装饰卡片底部爱心绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  heartHedge: 'Heart hedge',
  // 用途：港口建造弹窗装饰卡片底部玉兔绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  rabbitHedge: 'Bunny hedge',
  // 用途：港口建造弹窗装饰卡片底部灯塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lighthouse: 'Lighthouse',
  // 用途：港口建造弹窗装饰卡片底部水车名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterwheel: 'Waterwheel',
  // 用途：港口建造弹窗装饰卡片底部日晷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sundial: 'Sundial',
  // 用途：港口建造弹窗装饰卡片底部浴鸟池名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birdbath: 'Birdbath',
  // 用途：港口建造弹窗装饰卡片底部叠瀑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  cascade: 'Cascade',
  // 用途：港口建造弹窗装饰卡片底部枯山水名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  zenGarden: 'Zen garden',
  // 用途：港口建造弹窗装饰卡片底部石塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  stonePagoda: 'Pagoda',
  // 用途：港口建造弹窗装饰卡片底部船锚名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  anchor: 'Anchor',
  // 用途：港口建造弹窗装饰卡片底部钟楼名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bellTower: 'Belfry',
  // 用途：港口建造弹窗装饰卡片底部帆船名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sailboat: 'Sailboat',
  // 用途：港口建造弹窗装饰卡片底部吊床名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hammock: 'Hammock',
  // 用途：港口建造弹窗装饰卡片底部沙滩躺椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunLounger: 'Lounger',
  // 用途：港口建造弹窗装饰卡片底部户外桌椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  teaTable: 'Patio set',
  // 用途：港口建造弹窗装饰卡片底部棋桌名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  chessTable: 'Chess table',
  // 用途：港口建造弹窗装饰卡片底部滑梯名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  slide: 'Slide',
  // 用途：港口建造弹窗装饰卡片底部跷跷板名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  seesaw: 'Seesaw',
  // 用途：港口建造弹窗装饰卡片底部沙坑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sandbox: 'Sandbox',
  // 用途：港口建造弹窗装饰卡片底部帐篷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tent: 'Tent',
  // 用途：港口建造弹窗装饰卡片底部自行车架名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bikeRack: 'Bike rack',
  // 用途：港口建造弹窗观光装饰停车场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  parking: 'Parking',
  // 用途：港口建造弹窗观光装饰旅店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  tavern: 'Inn',
  // 用途：港口建造弹窗装饰卡片底部望远镜名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  telescope: 'Telescope',
  // 用途：港口建造弹窗装饰卡片底部圆灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  shrub: 'Round bush',
  // 用途：港口建造弹窗装饰卡片底部绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hedge: 'Hedge',
  // 用途：港口建造弹窗装饰卡片底部蕨丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  fern: 'Ferns',
  // 用途：港口建造弹窗装饰卡片底部浆果灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  berries: 'Berry bush',
  // 用途：港口建造弹窗装饰卡片底部盆栽塔松名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  clipped: 'Potted pine',
  // 用途：港口建造弹窗装饰卡片底部地被草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  groundcover: 'Groundcover',
  // 用途：港口建造弹窗装饰卡片底部花盆组名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  flowerPots: 'Flowerpots',
  // 用途：港口建造弹窗装饰卡片底部缤纷花境名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  border: 'Flower border',
  // 用途：港口建造弹窗装饰卡片底部蔷薇花墙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  trellis: 'Rose wall',
  // 用途：港口建造弹窗装饰卡片底部郁金香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tulips: 'Tulips',
  // 用途：港口建造弹窗装饰卡片底部野花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  wildflowers: 'Wildflowers',
  // 用途：港口建造弹窗装饰卡片底部睡莲水景名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterLilies: 'Water lilies',
  // 用途：港口建造弹窗装饰卡片底部白桦名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birch: 'Birch',
  // 用途：港口建造弹窗装饰卡片底部棕榈名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  palm: 'Palm',
  // 用途：港口建造弹窗装饰卡片底部盆景树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bonsai: 'Bonsai',
  // 用途：港口建造弹窗装饰卡片底部猴面包树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  baobab: 'Baobab',
  // 用途：港口建造弹窗装饰卡片底部冬树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  winter: 'Winter tree',
  // 用途：港口建造弹窗花坛按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  garden: 'Flower bed',
  // 用途：港口建造弹窗喷泉按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  fountain: 'Fountain',
  // 用途：港口建造弹窗长椅按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  bench: 'Bench',
  // 用途：港口建造弹窗路灯按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  lamp: 'Streetlamp',
  // 用途：港口建造弹窗松树按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  pine: 'Pine',
  // 用途：港口建造弹窗小风车按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  windmill: 'Windmill',
  // 用途：港口建造弹窗樱花树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cherry: 'Cherry tree',
  // 用途：港口建造弹窗红枫按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  maple: 'Red maple',
  // 用途：港口建造弹窗垂柳按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  willow: 'Weeping willow',
  // 用途：港口建造弹窗橡树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  oak: 'Oak',
  // 用途：港口建造弹窗柏树丛按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cypress: 'Cypress grove',
  // 用途：港口建造弹窗螺旋盆栽按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  topiary: 'Spiral topiary',
  // 用途：港口建造弹窗玫瑰拱门按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  roseArch: 'Rose arch',
  // 用途：港口建造弹窗凉亭按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  gazebo: 'Gazebo',
  // 用途：港口建造弹窗紫藤花架按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pergola: 'Wisteria arbor',
  // 用途：港口建造弹窗秋千按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  swing: 'Swing',
  // 用途：港口建造弹窗野餐桌按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  picnic: 'Picnic table',
  // 用途：港口建造弹窗石井按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  well: 'Stone well',
  // 用途：港口建造弹窗睡莲池按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pond: 'Lily pond',
  // 用途：港口建造弹窗红拱桥按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  bridge: 'Red arch bridge',
  // 用途：港口建造弹窗假山按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  rockery: 'Rock garden',
  // 用途：港口建造弹窗玉兔雕塑按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  statue: 'Jade rabbit',
  // 用途：港口建造弹窗石板路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  path: 'Stone path',
  // 用途：港口建造弹窗十字路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  crossroads: 'Crossroads',
  // 用途：港口建造装饰卡与摆放面板的苹果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC05: 'Apple tree',
  // 用途：港口建造装饰卡与摆放面板的桂花树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC08: 'Osmanthus',
  // 用途：港口建造装饰卡与摆放面板的可可树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC09: 'Cacao tree',
  // 用途：港口建造装饰卡与摆放面板的樱桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC11: 'Red cherry',
  // 用途：港口建造装饰卡与摆放面板的栗树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC12: 'Chestnut',
  // 用途：港口建造装饰卡与摆放面板的砂梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC23: 'Asian pear',
  // 用途：港口建造装饰卡与摆放面板的白桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC24: 'Peach tree',
  // 用途：港口建造装饰卡与摆放面板的蜜柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC25: 'Satsuma',
  // 用途：港口建造装饰卡与摆放面板的甜柿树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC26: 'Persimmon',
  // 用途：港口建造装饰卡与摆放面板的青梅树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC27: 'Ume tree',
  // 用途：港口建造装饰卡与摆放面板的金柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC28: 'Kumquat',
  // 用途：港口建造装饰卡与摆放面板的无花果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC29: 'Fig tree',
  // 用途：港口建造装饰卡与摆放面板的黄金香柚树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC30: 'Yuzu tree',
  // 用途：港口建造装饰卡与摆放面板的琥珀枇杷树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC31: 'Loquat',
  // 用途：港口建造装饰卡与摆放面板的蜜香花梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC32: 'Quince',
  // 用途：港口建造装饰卡与摆放面板的蜜香蕉树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC43: 'Banana',
  // 用途：港口建造装饰卡与摆放面板的翡翠青柠树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC44: 'Lime tree',
  // 用途：港口建造装饰卡与摆放面板的雪瓤椰子树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC45: 'Coconut',
  // 用途：港口建造装饰卡与摆放面板的金煌芒果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC46: 'Mango tree',
  // 用途：港口建造装饰卡与摆放面板的夏威夷果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC49: 'Macadamia',
  // 用途：港口建造装饰卡与摆放面板的金盏花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC53: 'Calendula',
  // 用途：港口建造装饰卡与摆放面板的洋甘菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC62: 'Chamomile',
  // 用途：港口建造装饰卡与摆放面板的紫锥菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC64: 'Echinacea',
  // 用途：港口建造装饰卡与摆放面板的薰衣草花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC65: 'Lavender bed',
  // 用途：港口建造装饰卡与摆放面板的酿酒梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC67: 'Perry pear',
  // 用途：港口建造装饰卡与摆放面板的桑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC68: 'Mulberry',
  // 用途：港口建造装饰卡与摆放面板的芍药花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC77: 'Peony bed',
  // 用途：港口建造装饰卡与摆放面板的红枣树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC83: 'Jujube',
  // 用途：港口建造装饰卡与摆放面板的金银花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC85: 'Honeysuckle',
  // 用途：港口建造装饰卡与摆放面板的桔梗花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC86: 'Balloon flower',
  // 用途：港口建造装饰卡与摆放面板的苦杏树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC87: 'Almond',
  // 用途：港口建造弹窗商业页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  commerceTab: 'Commerce',
  // 用途：港口建造弹窗商业原料集市卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopRawMarket: 'Raw Market',
  // 用途：港口建造弹窗商业材料市场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopMaterialMarket: 'Materials Mart',
  // 用途：港口建造弹窗商业烘焙甜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBakery: 'Bakery',
  // 用途：港口建造弹窗商业茶酒饮品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBeverage: 'Drink Shop',
  // 用途：港口建造弹窗商业熟食料理店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopDeli: 'Deli',
  // 用途：港口建造弹窗商业海味鲜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopSeafood: 'Seafood Shop',
  // 用途：港口建造弹窗商业草本药妆店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopApothecary: 'Apothecary',
  // 用途：港口建造弹窗商业织品服饰店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopTextile: 'Textile Shop',
  // 用途：港口建造弹窗商业日用杂货店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopGeneral: 'General Store',
  // 用途：港口建造弹窗商业珠宝工艺店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopJewelry: 'Jewelry Shop',
  // 用途：港口地块被商店占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shopBlocked: 'Move or put away the shop first',
  // 用途：港口建造弹窗房屋页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  houseTab: 'Houses',
  // 用途：港口建造弹窗房屋装饰独栋单间卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  studioCabin: 'Tiny cabin',
  // 用途：港口建造弹窗房屋装饰田园别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villa: 'Country villa',
  // 用途：港口建造弹窗房屋装饰法式别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaLuxury: 'French villa',
  // 用途：港口建造弹窗房屋装饰穹顶庄园卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaPalace: 'Domed manor',
  // 用途：港口地块被房屋占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  houseBlocked: 'Move or put away the house first',
  // 用途：收回房屋居中确认窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  houseRetrieveTitle: 'Put away house',
  // 用途：收回房屋居中确认窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
  houseRetrieveBody: 'All indoor furniture returns to stock and the house is put away. Continue?',
  // 用途：收回房屋居中确认窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  houseRetrieveConfirm: 'Put away',
  // 用途：大地图点击别墅后屋顶左侧「编辑」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEdit: 'Edit',
  // 用途：大地图点击别墅后屋顶右侧「进入」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEnter: 'Enter',
  // 用途：港口建造弹窗娱乐页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  entertainmentTab: 'Fun',
  // 用途：港口建造弹窗娱乐麻将馆卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  mahjongParlor: 'Mahjong',
  // 用途：港口建造弹窗娱乐桌游社卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  boardGameClub: 'Board Games',
  // 用途：港口地块被娱乐建筑占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  entertainmentBlocked: 'Can’t place over a venue',
}
