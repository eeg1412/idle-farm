export default {
  constructionHelp: {
    female: {
      // 用途：妮娅的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Choisis une ligne, je trace le cercle magique du chantier !',
      // 用途：妮娅的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Ces lignes sont à toi ! Où dois-je tracer mon cercle ?',
      // 用途：妮娅的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Choisis un manoir, puis entrons tracer mon cercle magique !',
      // 用途：妮娅的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Pose tes décos en stock sans payer une pièce de platine !',
      // 用途：妮娅的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Choisis une boutique ou un site touristique pour attirer les clients !',
      // 用途：妮娅的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Choisis un lieu de loisirs pour inviter tout le monde !',
      // 用途：点击旅店或帐篷缺停车场气泡时妮娅的说明｜上限：全角 30／半角 60
      needsParking: 'Invoque un parking tout près pour loger nos visiteurs !',
    },
    male: {
      // 用途：赫曼的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Choisis une ligne, on ira voir le terrain ensemble.',
      // 用途：赫曼的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Inutile de racheter ces lignes, choisis juste où les poser.',
      // 用途：赫曼的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Choisis une maison, puis on ira la décorer tranquillement.',
      // 用途：赫曼的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Tes décos sont bien rangées. Replace-les quand tu veux.',
      // 用途：赫曼的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Choisis une boutique ou un bâtiment touristique, on trouvera un bel emplacement.',
      // 用途：赫曼的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Choisis un lieu de loisirs pour les voisins et visiteurs.',
      // 用途：点击旅店或帐篷缺停车场气泡时赫曼的说明｜上限：全角 30／半角 60
      needsParking: 'Pour loger nos visiteurs, il nous faut un parking tout près.',
    },
    robot: {
      // 用途：夜班机器人产线横幅提示｜上限：全角 30／半角 60
      lines: 'Sélectionnez une ligne, puis une parcelle.',
      // 用途：夜班机器人待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Aucun rachat requis pour les lignes à placer.',
      // 用途：夜班机器人房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Placez une maison sur une parcelle pour décorer l’intérieur.',
      // 用途：夜班机器人装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Placement des décorations : stock utilisé en priorité.',
      // 用途：夜班机器人商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Sélectionnez une boutique ou un site touristique, puis une parcelle adaptée.',
      // 用途：夜班机器人娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Sélectionnez un bâtiment de loisirs et une parcelle.',
      // 用途：点击旅店或帐篷缺停车场气泡时夜班机器人的说明｜上限：全角 30／半角 60
      needsParking: 'Nuitée des visiteurs impossible sans parking à proximité.',
    },
  },
  // 用途：地图底栏选中虚影时的名称（宽 292px，16px 字）｜上限：全角 18／半角 33
  ghostLabel: 'Silhouette ({place})',
  // 用途：地图底栏删除虚影按钮的辅助名称（只显示图标）｜上限：全角 12／半角 22
  ghostDelete: 'Retirer la silhouette',
  // 用途：覆盖产线虚影确认弹窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  ghostTitle: 'Remplacer la silhouette',
  // 用途：覆盖产线虚影确认弹窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
  ghostQuestion: 'La silhouette actuelle ({place}) sera remplacée. Voulez-vous continuer ?',
  // 用途：覆盖产线虚影确认弹窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  ghostConfirm: 'Remplacer',
  // 用途：港口建造弹窗产线选择标题（沿用原标题限制）｜上限：全角 10／半角 20
  choose: 'Choisir une ligne',
  // 用途：港口产线移动按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  move: 'Déplacer',
  // 用途：港口放置旋转按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  rotate: 'Pivoter',
  // 用途：港口确认放置按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  place: 'Placer',
  // 用途：港口放置选址按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  pick: 'Choisir',
  // 用途：港口选择空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  busy: 'Choisissez une parcelle libre',
  // 用途：港口产线移动完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Ligne déplacée',
  // 用途：港口建造入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  build: 'Construire',
  // 用途：大地图右下「建造」按钮正上方的产线入口按钮，打开「全部产线」弹窗（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  linesEntry: 'Lignes',
  // 用途：大地图右下「产线」按钮正上方的未完成麻将局快捷入口按钮，打开麻将馆（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  mahjongEntry: 'Mahjong',
  // 用途：港口建造弹窗产线页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  lines: 'Lignes',
  // 用途：港口建造弹窗装饰页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  decor: 'Déco',
  // 用途：港口建造弹窗产线待放置标记（宽 88px，15px 字）｜上限：全角 5／半角 10
  pending: 'À placer',
  // 用途：装饰卡片价位行与摆放标题，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  decorStock: 'Stock ×{count}',
  // 用途：建造菜单停车场、旅店、帐篷卡片居中提示与放置浮字（卡片宽约 82px，14px 字，浮字宽 210px，17px 字）｜上限：全角 5／半角 10
  decorLimit: 'Au maximum',
  // 用途：点选装饰卡或确认时余额不足的浮层提示（宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
  shellShort: 'Manque de pièces de platine',
  // 用途：港口装饰移除按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  remove: 'Retirer',
  // 用途：港口放置完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'En place',
  // 用途：港口装饰移除提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  removed: 'Décoration retirée',
  // 用途：港口装饰与产线冲突提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  occupied: 'Pas de déco sur les lignes',
  // 用途：港口无空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noSpace: 'Aucune parcelle libre',
  // 用途：大地图停车场选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  parkingRoad: 'Choisissez une parcelle en bord de route',
  // 用途：大地图停车场仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  parkingFacing: 'L’entrée doit faire face à la route',
  // 用途：大地图旅店选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  tavernRoad: 'Placez l’auberge en bord de route',
  // 用途：大地图旅店仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  tavernFacing: 'L’entrée doit faire face à la route',
  // 用途：大地图停车场或旅店无可用地块的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  noParkingSpace: 'Aucune parcelle libre en bord de route',
  // 用途：大地图无空地时删除虚影的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  clearGhosts: 'Plus de place. Retirez quelques silhouettes.',
  // 用途：港口产线覆盖装饰预告（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  cover: 'Masquera la déco',
  // 用途：港口建造弹窗装饰放置说明（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  decorHint: 'Touchez un terrain libre ou changez la déco. Évitez les lignes.',
  // 用途：港口放置面板收回按钮的无障碍名称（按钮只显示图标）｜上限：全角 4／半角 8
  retrieve: 'Ranger',
  // 用途：港口选择地块时装饰占用提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  decorBusy: 'Choisissez un terrain sans déco',
  // 用途：港口建造弹窗装饰植被筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  vegetationTab: 'Végétation',
  // 用途：港口建造弹窗装饰道路筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  roadsTab: 'Routes',
  // 用途：港口建造弹窗装饰休闲筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  leisureTab: 'Repos',
  // 用途：港口建造弹窗装饰景观筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  sceneryTab: 'Paysage',
  // 用途：港口建造弹窗装饰观光筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  tourismTab: 'Tourisme',
  // 用途：港口建造弹窗装饰田园筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  farmTab: 'Ferme',
  // 用途：港口建造弹窗田园装饰农田卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmField: 'Champ déco',
  // 用途：港口建造弹窗田园装饰鱼塘卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmPond: 'Étang déco',
  // 用途：港口建造弹窗田园装饰牧场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmRanch: 'Pré déco',
  // 用途：田园装饰选种抽屉标题与摆放面板图标辅助名称（标题宽 208px，25px 字）｜上限：全角 8／半角 15
  chooseVariety: 'Choisir le type',
  // 用途：田园装饰选种抽屉空景卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  emptyScenery: 'Vide',
  // 用途：装饰农田选种抽屉播种期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSow: 'Semis',
  // 用途：装饰农田选种抽屉幼苗期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSeedling: 'Pousse',
  // 用途：装饰农田选种抽屉成长期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageGrowing: 'Jeune',
  // 用途：装饰农田选种抽屉成熟期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageMature: 'Mature',
  // 用途：港口建造弹窗装饰卡片底部向日葵名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunflower: 'Tournesol',
  // 用途：港口建造弹窗装饰卡片底部薰衣草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lavender: 'Lavande',
  // 用途：港口建造弹窗装饰卡片底部雏菊名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daisy: 'Pâquerette',
  // 用途：港口建造弹窗装饰卡片底部虞美人名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  poppy: 'Coquelicot',
  // 用途：港口建造弹窗装饰卡片底部鸢尾名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  iris: 'Iris',
  // 用途：港口建造弹窗装饰卡片底部水仙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daffodil: 'Jonquille',
  // 用途：港口建造弹窗装饰卡片底部蓝铃花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bluebell: 'Jacinthe',
  // 用途：港口建造弹窗装饰卡片底部蒲苇名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  pampas: 'Pampa',
  // 用途：港口建造弹窗装饰卡片底部多肉花园名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  succulent: 'Succulente',
  // 用途：港口建造弹窗装饰卡片底部兰花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  orchid: 'Orchidée',
  // 用途：港口建造弹窗装饰卡片底部绣球花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hydrangea: 'Hortensia',
  // 用途：港口建造弹窗装饰卡片底部杜鹃花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  azalea: 'Azalée',
  // 用途：港口建造弹窗装饰卡片底部山茶名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  camellia: 'Camélia',
  // 用途：港口建造弹窗装饰卡片底部丁香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lilac: 'Lilas',
  // 用途：港口建造弹窗装饰卡片底部连翘名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  forsythia: 'Forsythia',
  // 用途：港口建造弹窗装饰卡片底部冬青名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  holly: 'Houx',
  // 用途：港口建造弹窗装饰卡片底部铺地柏名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  juniper: 'Genévrier',
  // 用途：港口建造弹窗装饰卡片底部螺旋黄杨名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  boxSpiral: 'Buis torsadé',
  // 用途：港口建造弹窗装饰卡片底部爱心绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  heartHedge: 'Haie cœur',
  // 用途：港口建造弹窗装饰卡片底部玉兔绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  rabbitHedge: 'Haie lapin',
  // 用途：港口建造弹窗装饰卡片底部灯塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lighthouse: 'Phare',
  // 用途：港口建造弹窗装饰卡片底部水车名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterwheel: 'Roue à eau',
  // 用途：港口建造弹窗装饰卡片底部日晷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sundial: 'Cadran solaire',
  // 用途：港口建造弹窗装饰卡片底部浴鸟池名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birdbath: 'Bain d’oiseaux',
  // 用途：港口建造弹窗装饰卡片底部叠瀑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  cascade: 'Cascade',
  // 用途：港口建造弹窗装饰卡片底部枯山水名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  zenGarden: 'Jardin zen',
  // 用途：港口建造弹窗装饰卡片底部石塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  stonePagoda: 'Pagode',
  // 用途：港口建造弹窗装饰卡片底部船锚名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  anchor: 'Ancre',
  // 用途：港口建造弹窗装饰卡片底部钟楼名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bellTower: 'Clocher',
  // 用途：港口建造弹窗装饰卡片底部帆船名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sailboat: 'Voilier',
  // 用途：港口建造弹窗装饰卡片底部吊床名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hammock: 'Hamac',
  // 用途：港口建造弹窗装饰卡片底部沙滩躺椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunLounger: 'Transat',
  // 用途：港口建造弹窗装饰卡片底部户外桌椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  teaTable: 'Salon de jardin',
  // 用途：港口建造弹窗装饰卡片底部棋桌名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  chessTable: 'Échecs',
  // 用途：港口建造弹窗装饰卡片底部滑梯名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  slide: 'Toboggan',
  // 用途：港口建造弹窗装饰卡片底部跷跷板名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  seesaw: 'Bascule',
  // 用途：港口建造弹窗装饰卡片底部沙坑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sandbox: 'Bac à sable',
  // 用途：港口建造弹窗装饰卡片底部帐篷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tent: 'Tente',
  // 用途：港口建造弹窗装饰卡片底部自行车架名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bikeRack: 'Râtelier vélo',
  // 用途：港口建造弹窗观光装饰停车场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  parking: 'Parking',
  // 用途：港口建造弹窗观光装饰旅店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  tavern: 'Auberge',
  // 用途：港口建造弹窗装饰卡片底部望远镜名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  telescope: 'Télescope',
  // 用途：港口建造弹窗装饰卡片底部圆灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  shrub: 'Buis rond',
  // 用途：港口建造弹窗装饰卡片底部绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hedge: 'Haie',
  // 用途：港口建造弹窗装饰卡片底部蕨丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  fern: 'Fougères',
  // 用途：港口建造弹窗装饰卡片底部浆果灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  berries: 'Baies',
  // 用途：港口建造弹窗装饰卡片底部盆栽塔松名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  clipped: 'Pin en pot',
  // 用途：港口建造弹窗装饰卡片底部地被草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  groundcover: 'Couvre-sol',
  // 用途：港口建造弹窗装饰卡片底部花盆组名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  flowerPots: 'Pots fleuris',
  // 用途：港口建造弹窗装饰卡片底部缤纷花境名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  border: 'Bordure fleurie',
  // 用途：港口建造弹窗装饰卡片底部蔷薇花墙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  trellis: 'Mur de roses',
  // 用途：港口建造弹窗装饰卡片底部郁金香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tulips: 'Tulipes',
  // 用途：港口建造弹窗装饰卡片底部野花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  wildflowers: 'Fleurs des prés',
  // 用途：港口建造弹窗装饰卡片底部睡莲水景名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterLilies: 'Nénuphars',
  // 用途：港口建造弹窗装饰卡片底部白桦名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birch: 'Bouleau',
  // 用途：港口建造弹窗装饰卡片底部棕榈名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  palm: 'Palmier',
  // 用途：港口建造弹窗装饰卡片底部盆景树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bonsai: 'Bonsaï',
  // 用途：港口建造弹窗装饰卡片底部猴面包树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  baobab: 'Baobab',
  // 用途：港口建造弹窗装饰卡片底部冬树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  winter: 'Arbre nu',
  // 用途：港口建造弹窗花坛按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  garden: 'Massif',
  // 用途：港口建造弹窗喷泉按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  fountain: 'Fontaine',
  // 用途：港口建造弹窗长椅按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  bench: 'Banc',
  // 用途：港口建造弹窗路灯按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  lamp: 'Lampadaire',
  // 用途：港口建造弹窗松树按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  pine: 'Pin',
  // 用途：港口建造弹窗小风车按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  windmill: 'Moulin',
  // 用途：港口建造弹窗樱花树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cherry: 'Cerisier',
  // 用途：港口建造弹窗红枫按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  maple: 'Érable rouge',
  // 用途：港口建造弹窗垂柳按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  willow: 'Saule pleureur',
  // 用途：港口建造弹窗橡树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  oak: 'Chêne',
  // 用途：港口建造弹窗柏树丛按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cypress: 'Cyprès',
  // 用途：港口建造弹窗螺旋盆栽按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  topiary: 'Buis en spirale',
  // 用途：港口建造弹窗玫瑰拱门按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  roseArch: 'Arche de roses',
  // 用途：港口建造弹窗凉亭按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  gazebo: 'Kiosque',
  // 用途：港口建造弹窗紫藤花架按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pergola: 'Treille de glycine',
  // 用途：港口建造弹窗秋千按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  swing: 'Balançoire',
  // 用途：港口建造弹窗野餐桌按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  picnic: 'Table de pique-nique',
  // 用途：港口建造弹窗石井按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  well: 'Puits en pierre',
  // 用途：港口建造弹窗睡莲池按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pond: 'Bassin aux nénuphars',
  // 用途：港口建造弹窗红拱桥按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  bridge: 'Pont rouge',
  // 用途：港口建造弹窗假山按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  rockery: 'Rocaille',
  // 用途：港口建造弹窗玉兔雕塑按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  statue: 'Lapin de jade',
  // 用途：港口建造弹窗石板路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  path: 'Allée dallée',
  // 用途：港口建造弹窗十字路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  crossroads: 'Carrefour',
  // 用途：港口建造装饰卡与摆放面板的苹果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC05: 'Pommier',
  // 用途：港口建造装饰卡与摆放面板的桂花树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC08: 'Osmanthe',
  // 用途：港口建造装饰卡与摆放面板的可可树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC09: 'Cacaoyer',
  // 用途：港口建造装饰卡与摆放面板的樱桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC11: 'Cerises',
  // 用途：港口建造装饰卡与摆放面板的栗树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC12: 'Châtaignier',
  // 用途：港口建造装饰卡与摆放面板的砂梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC23: 'Nashi',
  // 用途：港口建造装饰卡与摆放面板的白桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC24: 'Pêcher',
  // 用途：港口建造装饰卡与摆放面板的蜜柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC25: 'Satsuma',
  // 用途：港口建造装饰卡与摆放面板的甜柿树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC26: 'Kaki',
  // 用途：港口建造装饰卡与摆放面板的青梅树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC27: 'Ume',
  // 用途：港口建造装饰卡与摆放面板的金柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC28: 'Kumquat',
  // 用途：港口建造装饰卡与摆放面板的无花果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC29: 'Figuier',
  // 用途：港口建造装饰卡与摆放面板的黄金香柚树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC30: 'Yuzu doré',
  // 用途：港口建造装饰卡与摆放面板的琥珀枇杷树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC31: 'Néflier',
  // 用途：港口建造装饰卡与摆放面板的蜜香花梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC32: 'Cognassier',
  // 用途：港口建造装饰卡与摆放面板的蜜香蕉树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC43: 'Bananier',
  // 用途：港口建造装饰卡与摆放面板的翡翠青柠树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC44: 'Limettier',
  // 用途：港口建造装饰卡与摆放面板的雪瓤椰子树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC45: 'Cocotier',
  // 用途：港口建造装饰卡与摆放面板的金煌芒果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC46: 'Manguier',
  // 用途：港口建造装饰卡与摆放面板的夏威夷果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC49: 'Macadamia',
  // 用途：港口建造装饰卡与摆放面板的金盏花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC53: 'Soucis',
  // 用途：港口建造装饰卡与摆放面板的洋甘菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC62: 'Camomille',
  // 用途：港口建造装饰卡与摆放面板的紫锥菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC64: 'Échinacée',
  // 用途：港口建造装饰卡与摆放面板的薰衣草花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC65: 'Lavandes',
  // 用途：港口建造装饰卡与摆放面板的酿酒梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC67: 'Poire à poiré',
  // 用途：港口建造装饰卡与摆放面板的桑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC68: 'Mûrier',
  // 用途：港口建造装饰卡与摆放面板的芍药花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC77: 'Pivoines',
  // 用途：港口建造装饰卡与摆放面板的红枣树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC83: 'Jujubier',
  // 用途：港口建造装饰卡与摆放面板的金银花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC85: 'Chèvrefeuille',
  // 用途：港口建造装饰卡与摆放面板的桔梗花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC86: 'Platycodon',
  // 用途：港口建造装饰卡与摆放面板的苦杏树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC87: 'Amandier',
  // 用途：港口建造弹窗商业页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  commerceTab: 'Commerce',
  // 用途：港口建造弹窗商业原料集市卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopRawMarket: 'Marché brut',
  // 用途：港口建造弹窗商业材料市场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopMaterialMarket: 'Halle aux matériaux',
  // 用途：港口建造弹窗商业烘焙甜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBakery: 'Boulangerie',
  // 用途：港口建造弹窗商业茶酒饮品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBeverage: 'Thés et vins',
  // 用途：港口建造弹窗商业熟食料理店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopDeli: 'Traiteur',
  // 用途：港口建造弹窗商业海味鲜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopSeafood: 'Poissonnerie',
  // 用途：港口建造弹窗商业草本药妆店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopApothecary: 'Herboristerie',
  // 用途：港口建造弹窗商业织品服饰店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopTextile: 'Tissus & mode',
  // 用途：港口建造弹窗商业日用杂货店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopGeneral: 'Bazar',
  // 用途：港口建造弹窗商业珠宝工艺店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopJewelry: 'Joaillerie',
  // 用途：港口地块被商店占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shopBlocked: 'Déplacez ou rangez la boutique',
  // 用途：港口建造弹窗房屋页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  houseTab: 'Maisons',
  // 用途：港口建造弹窗房屋装饰独栋单间卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  studioCabin: 'Maisonnette',
  // 用途：港口建造弹窗房屋装饰田园别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villa: 'Villa champêtre',
  // 用途：港口建造弹窗房屋装饰法式别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaLuxury: 'Villa française',
  // 用途：港口建造弹窗房屋装饰穹顶庄园卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaPalace: 'Manoir à dôme',
  // 用途：港口地块被房屋占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  houseBlocked: 'Déplacez ou rangez la maison',
  // 用途：收回房屋居中确认窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  houseRetrieveTitle: 'Ranger la maison',
  // 用途：收回房屋居中确认窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
  houseRetrieveBody: 'Les meubles retournent en stock et la maison est rangée. Continuer ?',
  // 用途：收回房屋居中确认窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  houseRetrieveConfirm: 'Ranger',
  // 用途：大地图点击别墅后屋顶左侧「编辑」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEdit: 'Modifier',
  // 用途：大地图点击别墅后屋顶右侧「进入」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEnter: 'Entrer',
  // 用途：港口建造弹窗娱乐页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  entertainmentTab: 'Loisirs',
  // 用途：港口建造弹窗娱乐麻将馆卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  mahjongParlor: 'Salon Mahjong',
  // 用途：港口地块被娱乐建筑占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  entertainmentBlocked: 'Lieu de loisirs non recouvrable',
  // 用途：港口建造弹窗娱乐桌游社卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  boardGameClub: 'Club de jeux',
  // 用途：大地图右下单桌游未完成对局快捷入口按钮（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  boardGameEntry: 'Club jeux',
  // 用途：大地图右下复数娱乐未完成对局合集入口按钮（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  activeGamesEntry: 'Parties',
  // 用途：大地图复数未完成对局选择弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 22
  activeGamesTitle: 'Parties en cours',
  // 用途：复数未完成对局选择弹窗中继续对局按钮（宽 88px，14px 字）｜上限：全角 4／半角 8
  activeGamesResume: 'Reprendre',
}
