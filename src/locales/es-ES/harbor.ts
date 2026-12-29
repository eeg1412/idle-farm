export default {
  constructionHelp: {
    female: {
      // 用途：妮娅的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Elige una línea. ¡Yo trazo el círculo mágico de obra!',
      // 用途：妮娅的待放置横幅提示｜上限：全角 30／半角 60
      pending: '¡Ya son tuyas! Elige sitio y trazo el círculo mágico.',
      // 用途：妮娅的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Elige una mansión. ¡Luego entra y trazo el círculo mágico!',
      // 用途：妮娅的装饰横幅提示｜上限：全角 30／半角 60
      decor: '¡Lo calculé! Usa adornos en stock sin gastar platino.',
      // 用途：妮娅的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: '¡Elige una tienda o zona turística y atrae visitas y ventas!',
      // 用途：妮娅的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: '¡Elige un local de ocio e invitaremos a todos a pasar!',
      // 用途：点击旅店或帐篷缺停车场气泡时妮娅的说明｜上限：全角 30／半角 60
      needsParking: '¡Invoca un parking cerca para alojar a los turistas!',
    },
    male: {
      // 用途：赫曼的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Elige una línea y vamos a buscarle sitio.',
      // 用途：赫曼的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'No hace falta volver a pagarlas. Elige dónde van.',
      // 用途：赫曼的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Elige una casa que te guste. Luego la decoramos con calma.',
      // 用途：赫曼的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Tus adornos están a salvo. Ponlos cuando quieras.',
      // 用途：赫曼的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Elige tienda o turismo y busquemos una buena calle.',
      // 用途：赫曼的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Elige un local de ocio para vecinos y visitantes.',
      // 用途：点击旅店或帐篷缺停车场气泡时赫曼的说明｜上限：全角 30／半角 60
      needsParking: 'Con un parking cerca, los turistas podrán pasar la noche.',
    },
    robot: {
      // 用途：夜班机器人产线横幅提示｜上限：全角 30／半角 60
      lines: 'Seleccione una línea y después una parcela.',
      // 用途：夜班机器人待放置横幅提示｜上限：全角 30／半角 60
      pending: 'No es necesario volver a comprar las líneas pendientes.',
      // 用途：夜班机器人房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Seleccione casa y parcela. Al construirla, entre a decorar.',
      // 用途：夜班机器人装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Al colocar adornos se usa primero el stock.',
      // 用途：夜班机器人商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Seleccione una tienda o instalación turística y una parcela.',
      // 用途：夜班机器人娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Seleccione ocio y parcela. Al construirlo, podrá entrar.',
      // 用途：点击旅店或帐篷缺停车场气泡时夜班机器人的说明｜上限：全角 30／半角 60
      needsParking: 'Se requiere un parking cercano para alojar a los turistas.',
    },
  },
  // 用途：地图底栏选中虚影时的名称（宽 292px，16px 字）｜上限：全角 18／半角 33
  ghostLabel: 'Silueta de {place}',
  // 用途：地图底栏删除虚影按钮的辅助名称（只显示图标）｜上限：全角 12／半角 22
  ghostDelete: 'Borrar silueta',
  // 用途：覆盖产线虚影确认弹窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  ghostTitle: 'Reemplazar silueta',
  // 用途：覆盖产线虚影确认弹窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
  ghostQuestion: 'La silueta actual de {place} se reemplazará. ¿Quieres continuar?',
  // 用途：覆盖产线虚影确认弹窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  ghostConfirm: 'Reemplazar',
  // 用途：港口建造弹窗产线选择标题（沿用原标题限制）｜上限：全角 10／半角 20
  choose: 'Elige una línea',
  // 用途：港口产线移动按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  move: 'Mover',
  // 用途：港口放置旋转按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  rotate: 'Girar',
  // 用途：港口确认放置按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  place: 'Colocar',
  // 用途：港口放置选址按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  pick: 'Elegir zona',
  // 用途：港口选择空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  busy: 'Elige una parcela libre',
  // 用途：港口产线移动完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Línea trasladada',
  // 用途：港口建造入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  build: 'Construir',
  // 用途：大地图右下「建造」按钮正上方的产线入口按钮，打开「全部产线」弹窗（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  linesEntry: 'Líneas',
  // 用途：大地图右下「产线」按钮正上方的未完成麻将局快捷入口按钮，打开麻将馆（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  mahjongEntry: 'Mahjong',
  // 用途：港口建造弹窗产线页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  lines: 'Líneas',
  // 用途：港口建造弹窗装饰页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  decor: 'Adornos',
  // 用途：港口建造弹窗产线待放置标记（宽 88px，15px 字）｜上限：全角 5／半角 10
  pending: 'Pendiente',
  // 用途：装饰卡片价位行与摆放标题，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  decorStock: 'Stock ×{count}',
  // 用途：建造菜单停车场、旅店、帐篷卡片居中提示与放置浮字（卡片宽约 82px，14px 字，浮字宽 210px，17px 字）｜上限：全角 5／半角 10
  decorLimit: 'Al máximo',
  // 用途：点选装饰卡或确认时余额不足的浮层提示（宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
  shellShort: 'Faltan monedas de platino',
  // 用途：港口装饰移除按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  remove: 'Quitar',
  // 用途：港口放置完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Colocado',
  // 用途：港口装饰移除提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  removed: 'Adorno retirado',
  // 用途：港口装饰与产线冲突提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  occupied: 'No pongas adornos en las líneas',
  // 用途：港口无空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noSpace: 'No hay parcelas libres',
  // 用途：大地图停车场选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  parkingRoad: 'Elige una parcela junto a la carretera',
  // 用途：大地图停车场仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  parkingFacing: 'La entrada debe dar a la carretera',
  // 用途：大地图旅店选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  tavernRoad: 'La taberna debe estar junto a la carretera',
  // 用途：大地图旅店仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  tavernFacing: 'La entrada debe dar a la carretera',
  // 用途：大地图停车场或旅店无可用地块的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  noParkingSpace: 'No hay parcelas libres junto a la carretera',
  // 用途：大地图无空地时删除虚影的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  clearGhosts: 'No hay parcelas libres. Borra algunas siluetas.',
  // 用途：港口产线覆盖装饰预告（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  cover: 'Tapará el adorno',
  // 用途：港口建造弹窗装饰放置说明（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  decorHint: 'Toca una parcela libre o cambia un adorno. Evita las líneas.',
  // 用途：港口放置面板收回按钮的无障碍名称（按钮只显示图标）｜上限：全角 4／半角 8
  retrieve: 'Guardar',
  // 用途：港口选择地块时装饰占用提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  decorBusy: 'Elige una parcela sin adornos',
  // 用途：港口建造弹窗装饰植被筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  vegetationTab: 'Vegetación',
  // 用途：港口建造弹窗装饰道路筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  roadsTab: 'Caminos',
  // 用途：港口建造弹窗装饰休闲筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  leisureTab: 'Ocio',
  // 用途：港口建造弹窗装饰景观筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  sceneryTab: 'Paisaje',
  // 用途：港口建造弹窗装饰观光筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  tourismTab: 'Turismo',
  // 用途：港口建造弹窗装饰田园筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  farmTab: 'Granja',
  // 用途：港口建造弹窗田园装饰农田卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmField: 'Campo deco',
  // 用途：港口建造弹窗田园装饰鱼塘卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmPond: 'Lago deco',
  // 用途：港口建造弹窗田园装饰牧场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmRanch: 'Prado deco',
  // 用途：田园装饰选种抽屉标题与摆放面板图标辅助名称（标题宽 208px，25px 字）｜上限：全角 8／半角 15
  chooseVariety: 'Elegir variedad',
  // 用途：田园装饰选种抽屉空景卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  emptyScenery: 'Vacío',
  // 用途：装饰农田选种抽屉播种期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSow: 'Siembra',
  // 用途：装饰农田选种抽屉幼苗期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSeedling: 'Brote',
  // 用途：装饰农田选种抽屉成长期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageGrowing: 'Joven',
  // 用途：装饰农田选种抽屉成熟期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageMature: 'Madurez',
  // 用途：港口建造弹窗装饰卡片底部向日葵名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunflower: 'Girasol',
  // 用途：港口建造弹窗装饰卡片底部薰衣草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lavender: 'Lavanda',
  // 用途：港口建造弹窗装饰卡片底部雏菊名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daisy: 'Margarita',
  // 用途：港口建造弹窗装饰卡片底部虞美人名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  poppy: 'Amapola',
  // 用途：港口建造弹窗装饰卡片底部鸢尾名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  iris: 'Iris',
  // 用途：港口建造弹窗装饰卡片底部水仙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daffodil: 'Narciso',
  // 用途：港口建造弹窗装饰卡片底部蓝铃花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bluebell: 'Campanariola',
  // 用途：港口建造弹窗装饰卡片底部蒲苇名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  pampas: 'Pampa',
  // 用途：港口建造弹窗装饰卡片底部多肉花园名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  succulent: 'Suculentas',
  // 用途：港口建造弹窗装饰卡片底部兰花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  orchid: 'Orquídea',
  // 用途：港口建造弹窗装饰卡片底部绣球花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hydrangea: 'Hortensia',
  // 用途：港口建造弹窗装饰卡片底部杜鹃花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  azalea: 'Azalea',
  // 用途：港口建造弹窗装饰卡片底部山茶名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  camellia: 'Camelia',
  // 用途：港口建造弹窗装饰卡片底部丁香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lilac: 'Lila',
  // 用途：港口建造弹窗装饰卡片底部连翘名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  forsythia: 'Forsitia',
  // 用途：港口建造弹窗装饰卡片底部冬青名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  holly: 'Acebo',
  // 用途：港口建造弹窗装饰卡片底部铺地柏名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  juniper: 'Enebro',
  // 用途：港口建造弹窗装饰卡片底部螺旋黄杨名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  boxSpiral: 'Boj espiral',
  // 用途：港口建造弹窗装饰卡片底部爱心绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  heartHedge: 'Seto corazón',
  // 用途：港口建造弹窗装饰卡片底部玉兔绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  rabbitHedge: 'Seto conejo',
  // 用途：港口建造弹窗装饰卡片底部灯塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lighthouse: 'Faro',
  // 用途：港口建造弹窗装饰卡片底部水车名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterwheel: 'Noria',
  // 用途：港口建造弹窗装饰卡片底部日晷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sundial: 'Reloj solar',
  // 用途：港口建造弹窗装饰卡片底部浴鸟池名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birdbath: 'Baño de aves',
  // 用途：港口建造弹窗装饰卡片底部叠瀑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  cascade: 'Cascada',
  // 用途：港口建造弹窗装饰卡片底部枯山水名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  zenGarden: 'Jardín zen',
  // 用途：港口建造弹窗装饰卡片底部石塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  stonePagoda: 'Pagoda',
  // 用途：港口建造弹窗装饰卡片底部船锚名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  anchor: 'Ancla',
  // 用途：港口建造弹窗装饰卡片底部钟楼名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bellTower: 'Campanil',
  // 用途：港口建造弹窗装饰卡片底部帆船名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sailboat: 'Velero',
  // 用途：港口建造弹窗装饰卡片底部吊床名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hammock: 'Hamaca',
  // 用途：港口建造弹窗装饰卡片底部沙滩躺椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunLounger: 'Tumbona',
  // 用途：港口建造弹窗装饰卡片底部户外桌椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  teaTable: 'Mesa y sillas',
  // 用途：港口建造弹窗装饰卡片底部棋桌名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  chessTable: 'Ajedrez',
  // 用途：港口建造弹窗装饰卡片底部滑梯名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  slide: 'Tobogán',
  // 用途：港口建造弹窗装饰卡片底部跷跷板名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  seesaw: 'Balancín',
  // 用途：港口建造弹窗装饰卡片底部沙坑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sandbox: 'Arenero',
  // 用途：港口建造弹窗装饰卡片底部帐篷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tent: 'Tienda',
  // 用途：港口建造弹窗装饰卡片底部自行车架名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bikeRack: 'Aparcabicis',
  // 用途：港口建造弹窗观光装饰停车场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  parking: 'Parking',
  // 用途：港口建造弹窗观光装饰旅店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  tavern: 'Posada',
  // 用途：港口建造弹窗装饰卡片底部望远镜名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  telescope: 'Telescopio',
  // 用途：港口建造弹窗装饰卡片底部圆灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  shrub: 'Mata redonda',
  // 用途：港口建造弹窗装饰卡片底部绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hedge: 'Seto',
  // 用途：港口建造弹窗装饰卡片底部蕨丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  fern: 'Helechos',
  // 用途：港口建造弹窗装饰卡片底部浆果灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  berries: 'Bayas',
  // 用途：港口建造弹窗装饰卡片底部盆栽塔松名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  clipped: 'Pino en maceta',
  // 用途：港口建造弹窗装饰卡片底部地被草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  groundcover: 'Tapiz verde',
  // 用途：港口建造弹窗装饰卡片底部花盆组名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  flowerPots: 'Macetas',
  // 用途：港口建造弹窗装饰卡片底部缤纷花境名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  border: 'Borde floral',
  // 用途：港口建造弹窗装饰卡片底部蔷薇花墙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  trellis: 'Muro de rosas',
  // 用途：港口建造弹窗装饰卡片底部郁金香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tulips: 'Tulipanes',
  // 用途：港口建造弹窗装饰卡片底部野花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  wildflowers: 'Flores silvestres',
  // 用途：港口建造弹窗装饰卡片底部睡莲水景名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterLilies: 'Nenúfares',
  // 用途：港口建造弹窗装饰卡片底部白桦名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birch: 'Abedul',
  // 用途：港口建造弹窗装饰卡片底部棕榈名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  palm: 'Palmera',
  // 用途：港口建造弹窗装饰卡片底部盆景树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bonsai: 'Bonsái',
  // 用途：港口建造弹窗装饰卡片底部猴面包树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  baobab: 'Baobab',
  // 用途：港口建造弹窗装饰卡片底部冬树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  winter: 'Árbol invernal',
  // 用途：港口建造弹窗花坛按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  garden: 'Parterre',
  // 用途：港口建造弹窗喷泉按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  fountain: 'Fuente',
  // 用途：港口建造弹窗长椅按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  bench: 'Banco',
  // 用途：港口建造弹窗路灯按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  lamp: 'Farola',
  // 用途：港口建造弹窗松树按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  pine: 'Pino',
  // 用途：港口建造弹窗小风车按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  windmill: 'Molino',
  // 用途：港口建造弹窗樱花树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cherry: 'Cerezo',
  // 用途：港口建造弹窗红枫按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  maple: 'Arce rojo',
  // 用途：港口建造弹窗垂柳按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  willow: 'Sauce llorón',
  // 用途：港口建造弹窗橡树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  oak: 'Roble',
  // 用途：港口建造弹窗柏树丛按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cypress: 'Cipreses',
  // 用途：港口建造弹窗螺旋盆栽按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  topiary: 'Árbol espiral',
  // 用途：港口建造弹窗玫瑰拱门按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  roseArch: 'Arco de rosas',
  // 用途：港口建造弹窗凉亭按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  gazebo: 'Cenador',
  // 用途：港口建造弹窗紫藤花架按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pergola: 'Pérgola de glicinas',
  // 用途：港口建造弹窗秋千按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  swing: 'Columpio',
  // 用途：港口建造弹窗野餐桌按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  picnic: 'Mesa de pícnic',
  // 用途：港口建造弹窗石井按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  well: 'Pozo de piedra',
  // 用途：港口建造弹窗睡莲池按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pond: 'Estanque de nenúfares',
  // 用途：港口建造弹窗红拱桥按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  bridge: 'Puente rojo',
  // 用途：港口建造弹窗假山按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  rockery: 'Rocalla',
  // 用途：港口建造弹窗玉兔雕塑按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  statue: 'Conejo de jade',
  // 用途：港口建造弹窗石板路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  path: 'Camino de losas',
  // 用途：港口建造弹窗十字路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  crossroads: 'Cruce',
  // 用途：港口建造装饰卡与摆放面板的苹果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC05: 'Manzano',
  // 用途：港口建造装饰卡与摆放面板的桂花树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC08: 'Osmanto',
  // 用途：港口建造装饰卡与摆放面板的可可树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC09: 'Cacaotero',
  // 用途：港口建造装饰卡与摆放面板的樱桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC11: 'Cerezas',
  // 用途：港口建造装饰卡与摆放面板的栗树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC12: 'Castaño',
  // 用途：港口建造装饰卡与摆放面板的砂梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC23: 'Nashi',
  // 用途：港口建造装饰卡与摆放面板的白桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC24: 'Melocotonero',
  // 用途：港口建造装饰卡与摆放面板的蜜柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC25: 'Satsuma',
  // 用途：港口建造装饰卡与摆放面板的甜柿树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC26: 'Caqui',
  // 用途：港口建造装饰卡与摆放面板的青梅树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC27: 'Ume',
  // 用途：港口建造装饰卡与摆放面板的金柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC28: 'Kumquat',
  // 用途：港口建造装饰卡与摆放面板的无花果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC29: 'Higuera',
  // 用途：港口建造装饰卡与摆放面板的黄金香柚树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC30: 'Pomelo',
  // 用途：港口建造装饰卡与摆放面板的琥珀枇杷树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC31: 'Níspero',
  // 用途：港口建造装饰卡与摆放面板的蜜香花梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC32: 'Membrillo',
  // 用途：港口建造装饰卡与摆放面板的蜜香蕉树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC43: 'Platanera',
  // 用途：港口建造装饰卡与摆放面板的翡翠青柠树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC44: 'Lima',
  // 用途：港口建造装饰卡与摆放面板的雪瓤椰子树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC45: 'Cocotero',
  // 用途：港口建造装饰卡与摆放面板的金煌芒果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC46: 'Mango',
  // 用途：港口建造装饰卡与摆放面板的夏威夷果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC49: 'Macadamia',
  // 用途：港口建造装饰卡与摆放面板的金盏花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC53: 'Caléndula',
  // 用途：港口建造装饰卡与摆放面板的洋甘菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC62: 'Manzanilla',
  // 用途：港口建造装饰卡与摆放面板的紫锥菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC64: 'Equinácea',
  // 用途：港口建造装饰卡与摆放面板的薰衣草花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC65: 'Lavandas',
  // 用途：港口建造装饰卡与摆放面板的酿酒梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC67: 'Pera de sidra',
  // 用途：港口建造装饰卡与摆放面板的桑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC68: 'Morera',
  // 用途：港口建造装饰卡与摆放面板的芍药花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC77: 'Peonías',
  // 用途：港口建造装饰卡与摆放面板的红枣树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC83: 'Azufaifo',
  // 用途：港口建造装饰卡与摆放面板的金银花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC85: 'Madreselva',
  // 用途：港口建造装饰卡与摆放面板的桔梗花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC86: 'Platicodón',
  // 用途：港口建造装饰卡与摆放面板的苦杏树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC87: 'Almendro',
  // 用途：港口建造弹窗商业页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  commerceTab: 'Comercio',
  // 用途：港口建造弹窗商业原料集市卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopRawMarket: 'Mercado primario',
  // 用途：港口建造弹窗商业材料市场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopMaterialMarket: 'Mercado de materiales',
  // 用途：港口建造弹窗商业烘焙甜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBakery: 'Pastelería',
  // 用途：港口建造弹窗商业茶酒饮品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBeverage: 'Té y bebidas',
  // 用途：港口建造弹窗商业熟食料理店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopDeli: 'Delicatessen',
  // 用途：港口建造弹窗商业海味鲜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopSeafood: 'Pescadería',
  // 用途：港口建造弹窗商业草本药妆店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopApothecary: 'Herbolario',
  // 用途：港口建造弹窗商业织品服饰店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopTextile: 'Ropa y telas',
  // 用途：港口建造弹窗商业日用杂货店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopGeneral: 'Bazar',
  // 用途：港口建造弹窗商业珠宝工艺店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopJewelry: 'Joyería',
  // 用途：港口地块被商店占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shopBlocked: 'Mueve o guarda la tienda primero',
  // 用途：港口建造弹窗房屋页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  houseTab: 'Casas',
  // 用途：港口建造弹窗房屋装饰独栋单间卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  studioCabin: 'Mini casa',
  // 用途：港口建造弹窗房屋装饰田园别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villa: 'Casa rural',
  // 用途：港口建造弹窗房屋装饰法式别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaLuxury: 'Villa francesa',
  // 用途：港口建造弹窗房屋装饰穹顶庄园卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaPalace: 'Palacete',
  // 用途：港口地块被房屋占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  houseBlocked: 'Mueve o guarda la casa primero',
  // 用途：收回房屋居中确认窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  houseRetrieveTitle: 'Guardar casa',
  // 用途：收回房屋居中确认窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
  houseRetrieveBody: 'Los muebles volverán al stock y la casa se guardará. ¿Continuar?',
  // 用途：收回房屋居中确认窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  houseRetrieveConfirm: 'Sí, guardar',
  // 用途：大地图点击别墅后屋顶左侧「编辑」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEdit: 'Editar',
  // 用途：大地图点击别墅后屋顶右侧「进入」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEnter: 'Entrar',
  // 用途：港口建造弹窗娱乐页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  entertainmentTab: 'Ocio',
  // 用途：港口建造弹窗娱乐麻将馆卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  mahjongParlor: 'Salón Mahjong',
  // 用途：港口地块被娱乐建筑占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  entertainmentBlocked: 'No puedes cubrir locales de ocio',
  // 用途：港口建造弹窗娱乐桌游社卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  boardGameClub: 'Club de juegos',
  // 用途：大地图右下单桌游未完成对局快捷入口按钮（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  boardGameEntry: 'Juegos',
  // 用途：大地图右下复数娱乐未完成对局合集入口按钮（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  activeGamesEntry: 'Partidas',
  // 用途：大地图复数未完成对局选择弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 22
  activeGamesTitle: 'Partidas en curso',
  // 用途：复数未完成对局选择弹窗中继续对局按钮（宽 88px，14px 字）｜上限：全角 4／半角 8
  activeGamesResume: 'Reanudar',
}
