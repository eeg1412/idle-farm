export default {
  constructionHelp: {
    female: {
      // 用途：妮娅的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Wähl eine Linie, dann zieh ich den Zauberkreis!',
      // 用途：妮娅的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Die Linien sind dein! Wähl den Ort für den Zauberkreis!',
      // 用途：妮娅的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Wähl ein Anwesen! Steht’s, zieh ich innen den Zauberkreis!',
      // 用途：妮娅的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Deko auf Lager? Die kostet keine Platinmünzen!',
      // 用途：妮娅的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Wähl ’nen Laden oder Tourismusbau – das lockt Gäste und Gold an!',
      // 用途：妮娅的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Wähl ’ne Spielhalle – fertig gebaut, laden wir alle ein!',
      // 用途：点击旅店或帐篷缺停车场气泡时妮娅的说明｜上限：全角 30／半角 60
      needsParking: 'Hex den Nachtgästen im Umkreis ’nen Parkplatz an die Straße!',
    },
    male: {
      // 用途：赫曼的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Such dir eine Linie aus. Wir finden zusammen einen Platz.',
      // 用途：赫曼的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Die Linien gehören dir. Such einfach einen Platz aus.',
      // 用途：赫曼的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Such dir ein Haus aus. Steht es, richten wir’s in Ruhe ein.',
      // 用途：赫曼的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Deine Deko ist sicher. Stell sie jederzeit wieder auf.',
      // 用途：赫曼的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Such dir ’nen Laden oder Tourismusbau aus, wir finden ’nen guten Platz.',
      // 用途：赫曼的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Such dir ein Freizeithaus für Nachbarn und Gäste aus.',
      // 用途：点击旅店或帐篷缺停车场气泡时赫曼的说明｜上限：全角 30／半角 60
      needsParking: 'Bau im Umkreis ’nen Parkplatz für Nachtgäste an die Straße.',
    },
    robot: {
      // 用途：夜班机器人产线横幅提示｜上限：全角 30／半角 60
      lines: 'Linie auswählen. Anschließend Feld angeben.',
      // 用途：夜班机器人待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Unplatzierte Linien erfordern keinen erneuten Kauf.',
      // 用途：夜班机器人房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Haus und Feld wählen. Nach dem Bau betreten und einrichten.',
      // 用途：夜班机器人装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Deko aus dem Lager wird zuerst verwendet.',
      // 用途：夜班机器人商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Laden oder Tourismusbau wählen. Anschließend geeignetes Feld angeben.',
      // 用途：夜班机器人娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Freizeitbau und Feld wählen. Nach dem Bau betretbar.',
      // 用途：点击旅店或帐篷缺停车场气泡时夜班机器人的说明｜上限：全角 30／半角 60
      needsParking: 'Parkplatz für Nachtgäste in der Nähe an der Straße bauen.',
    },
  },
  // 用途：地图底栏选中虚影时的名称（宽 292px，16px 字）｜上限：全角 18／半角 33
  ghostLabel: 'Umriss ({place})',
  // 用途：地图底栏删除虚影按钮的辅助名称（只显示图标）｜上限：全角 12／半角 22
  ghostDelete: 'Umriss löschen',
  // 用途：覆盖产线虚影确认弹窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  ghostTitle: 'Umriss ersetzen',
  // 用途：覆盖产线虚影确认弹窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
  ghostQuestion: 'Der vorhandene Umriss ({place}) wird ersetzt. Möchtest du fortfahren?',
  // 用途：覆盖产线虚影确认弹窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  ghostConfirm: 'Ersetzen',
  // 用途：港口建造弹窗产线选择标题（沿用原标题限制）｜上限：全角 10／半角 20
  choose: 'Linie auswählen',
  // 用途：港口产线移动按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  move: 'Verschieben',
  // 用途：港口放置旋转按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  rotate: 'Drehen',
  // 用途：港口确认放置按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  place: 'Platzieren',
  // 用途：港口放置选址按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  pick: 'Ort wählen',
  // 用途：港口选择空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  busy: 'Wähle ein freies Feld',
  // 用途：港口产线移动完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Linie verschoben',
  // 用途：港口建造入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  build: 'Bauen',
  // 用途：大地图右下「建造」按钮正上方的产线入口按钮，打开「全部产线」弹窗（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  linesEntry: 'Linien',
  // 用途：大地图右下「产线」按钮正上方的未完成麻将局快捷入口按钮，打开麻将馆（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  mahjongEntry: 'Mahjong',
  // 用途：港口建造弹窗产线页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  lines: 'Linien',
  // 用途：港口建造弹窗装饰页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  decor: 'Deko',
  // 用途：港口建造弹窗产线待放置标记（宽 88px，15px 字）｜上限：全角 5／半角 10
  pending: 'Zu setzen',
  // 用途：装饰卡片价位行与摆放标题，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  decorStock: 'Lager ×{count}',
  // 用途：建造菜单停车场、旅店、帐篷卡片居中提示与放置浮字（卡片宽约 82px，14px 字，浮字宽 210px，17px 字）｜上限：全角 5／半角 10
  decorLimit: 'Am Limit',
  // 用途：点选装饰卡或确认时余额不足的浮层提示（宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
  shellShort: 'Zu wenig Platinmünzen',
  // 用途：港口装饰移除按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  remove: 'Entfernen',
  // 用途：港口放置完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Platziert',
  // 用途：港口装饰移除提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  removed: 'Deko entfernt',
  // 用途：港口装饰与产线冲突提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  occupied: 'Keine Deko auf Linien möglich',
  // 用途：港口无空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noSpace: 'Kein freies Feld verfügbar',
  // 用途：大地图停车场选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  parkingRoad: 'Wähle ein Feld an der Straße',
  // 用途：大地图停车场仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  parkingFacing: 'Die Einfahrt muss zur Straße zeigen',
  // 用途：大地图旅店选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  tavernRoad: 'Der Gasthof muss an einer Straße stehen',
  // 用途：大地图旅店仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  tavernFacing: 'Der Gasthofeingang muss zur Straße zeigen',
  // 用途：大地图停车场或旅店无可用地块的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  noParkingSpace: 'Kein freies Feld an der Straße',
  // 用途：大地图无空地时删除虚影的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  clearGhosts: 'Kein Feld frei. Lösche ein paar Umrisse.',
  // 用途：港口产线覆盖装饰预告（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  cover: 'Verdeckt Deko',
  // 用途：港口建造弹窗装饰放置说明（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  decorHint: 'Tippe auf ein freies Feld oder ersetze Deko. Linien freihalten.',
  // 用途：港口放置面板收回按钮的无障碍名称（按钮只显示图标）｜上限：全角 4／半角 8
  retrieve: 'Lagern',
  // 用途：港口选择地块时装饰占用提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  decorBusy: 'Wähle ein freies Feld ohne Deko',
  // 用途：港口建造弹窗装饰植被筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  vegetationTab: 'Pflanzen',
  // 用途：港口建造弹窗装饰道路筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  roadsTab: 'Straßen',
  // 用途：港口建造弹窗装饰休闲筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  leisureTab: 'Ruhe',
  // 用途：港口建造弹窗装饰景观筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  sceneryTab: 'Kulisse',
  // 用途：港口建造弹窗装饰观光筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  tourismTab: 'Tourismus',
  // 用途：港口建造弹窗装饰田园筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  farmTab: 'Bauernhof',
  // 用途：港口建造弹窗田园装饰农田卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmField: 'Dekofeld',
  // 用途：港口建造弹窗田园装饰鱼塘卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmPond: 'Dekoteich',
  // 用途：港口建造弹窗田园装饰牧场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmRanch: 'Dekoweide',
  // 用途：田园装饰选种抽屉标题与摆放面板图标辅助名称（标题宽 208px，25px 字）｜上限：全角 8／半角 15
  chooseVariety: 'Art auswählen',
  // 用途：田园装饰选种抽屉空景卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  emptyScenery: 'Leer',
  // 用途：装饰农田选种抽屉播种期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSow: 'Aussaat',
  // 用途：装饰农田选种抽屉幼苗期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSeedling: 'Spross',
  // 用途：装饰农田选种抽屉成长期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageGrowing: 'Wuchs',
  // 用途：装饰农田选种抽屉成熟期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageMature: 'Reife',
  // 用途：港口建造弹窗装饰卡片底部向日葵名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunflower: 'Sonnenblume',
  // 用途：港口建造弹窗装饰卡片底部薰衣草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lavender: 'Lavendel',
  // 用途：港口建造弹窗装饰卡片底部雏菊名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daisy: 'Gänseblümchen',
  // 用途：港口建造弹窗装饰卡片底部虞美人名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  poppy: 'Mohn',
  // 用途：港口建造弹窗装饰卡片底部鸢尾名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  iris: 'Iris',
  // 用途：港口建造弹窗装饰卡片底部水仙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daffodil: 'Narzisse',
  // 用途：港口建造弹窗装饰卡片底部蓝铃花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bluebell: 'Hasenglöckchen',
  // 用途：港口建造弹窗装饰卡片底部蒲苇名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  pampas: 'Pampasgras',
  // 用途：港口建造弹窗装饰卡片底部多肉花园名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  succulent: 'Sukkulenten',
  // 用途：港口建造弹窗装饰卡片底部兰花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  orchid: 'Orchidee',
  // 用途：港口建造弹窗装饰卡片底部绣球花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hydrangea: 'Hortensie',
  // 用途：港口建造弹窗装饰卡片底部杜鹃花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  azalea: 'Azalee',
  // 用途：港口建造弹窗装饰卡片底部山茶名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  camellia: 'Kamelie',
  // 用途：港口建造弹窗装饰卡片底部丁香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lilac: 'Flieder',
  // 用途：港口建造弹窗装饰卡片底部连翘名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  forsythia: 'Forsythie',
  // 用途：港口建造弹窗装饰卡片底部冬青名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  holly: 'Stechpalme',
  // 用途：港口建造弹窗装饰卡片底部铺地柏名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  juniper: 'Wacholder',
  // 用途：港口建造弹窗装饰卡片底部螺旋黄杨名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  boxSpiral: 'Buchsspirale',
  // 用途：港口建造弹窗装饰卡片底部爱心绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  heartHedge: 'Herzhecke',
  // 用途：港口建造弹窗装饰卡片底部玉兔绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  rabbitHedge: 'Hasenhecke',
  // 用途：港口建造弹窗装饰卡片底部灯塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lighthouse: 'Leuchtturm',
  // 用途：港口建造弹窗装饰卡片底部水车名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterwheel: 'Wasserrad',
  // 用途：港口建造弹窗装饰卡片底部日晷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sundial: 'Sonnenuhr',
  // 用途：港口建造弹窗装饰卡片底部浴鸟池名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birdbath: 'Vogelbad',
  // 用途：港口建造弹窗装饰卡片底部叠瀑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  cascade: 'Kaskade',
  // 用途：港口建造弹窗装饰卡片底部枯山水名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  zenGarden: 'Zengarten',
  // 用途：港口建造弹窗装饰卡片底部石塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  stonePagoda: 'Pagode',
  // 用途：港口建造弹窗装饰卡片底部船锚名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  anchor: 'Anker',
  // 用途：港口建造弹窗装饰卡片底部钟楼名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bellTower: 'Glockenturm',
  // 用途：港口建造弹窗装饰卡片底部帆船名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sailboat: 'Segelboot',
  // 用途：港口建造弹窗装饰卡片底部吊床名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hammock: 'Hängematte',
  // 用途：港口建造弹窗装饰卡片底部沙滩躺椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunLounger: 'Liege',
  // 用途：港口建造弹窗装饰卡片底部户外桌椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  teaTable: 'Sitzgruppe',
  // 用途：港口建造弹窗装饰卡片底部棋桌名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  chessTable: 'Schachtisch',
  // 用途：港口建造弹窗装饰卡片底部滑梯名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  slide: 'Rutsche',
  // 用途：港口建造弹窗装饰卡片底部跷跷板名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  seesaw: 'Wippe',
  // 用途：港口建造弹窗装饰卡片底部沙坑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sandbox: 'Sandkasten',
  // 用途：港口建造弹窗装饰卡片底部帐篷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tent: 'Zelt',
  // 用途：港口建造弹窗装饰卡片底部自行车架名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bikeRack: 'Radständer',
  // 用途：港口建造弹窗观光装饰停车场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  parking: 'Parkplatz',
  // 用途：港口建造弹窗观光装饰旅店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  tavern: 'Gasthof',
  // 用途：港口建造弹窗装饰卡片底部望远镜名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  telescope: 'Teleskop',
  // 用途：港口建造弹窗装饰卡片底部圆灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  shrub: 'Kugelbusch',
  // 用途：港口建造弹窗装饰卡片底部绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hedge: 'Hecke',
  // 用途：港口建造弹窗装饰卡片底部蕨丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  fern: 'Farne',
  // 用途：港口建造弹窗装饰卡片底部浆果灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  berries: 'Beerenbusch',
  // 用途：港口建造弹窗装饰卡片底部盆栽塔松名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  clipped: 'Topfkiefer',
  // 用途：港口建造弹窗装饰卡片底部地被草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  groundcover: 'Bodendecker',
  // 用途：港口建造弹窗装饰卡片底部花盆组名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  flowerPots: 'Blumentöpfe',
  // 用途：港口建造弹窗装饰卡片底部缤纷花境名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  border: 'Blütensaum',
  // 用途：港口建造弹窗装饰卡片底部蔷薇花墙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  trellis: 'Rosenwand',
  // 用途：港口建造弹窗装饰卡片底部郁金香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tulips: 'Tulpen',
  // 用途：港口建造弹窗装饰卡片底部野花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  wildflowers: 'Wildblumen',
  // 用途：港口建造弹窗装饰卡片底部睡莲水景名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterLilies: 'Seerosen',
  // 用途：港口建造弹窗装饰卡片底部白桦名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birch: 'Birke',
  // 用途：港口建造弹窗装饰卡片底部棕榈名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  palm: 'Palme',
  // 用途：港口建造弹窗装饰卡片底部盆景树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bonsai: 'Bonsai',
  // 用途：港口建造弹窗装饰卡片底部猴面包树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  baobab: 'Baobab',
  // 用途：港口建造弹窗装饰卡片底部冬树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  winter: 'Winterbaum',
  // 用途：港口建造弹窗花坛按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  garden: 'Blumenbeet',
  // 用途：港口建造弹窗喷泉按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  fountain: 'Brunnen',
  // 用途：港口建造弹窗长椅按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  bench: 'Bank',
  // 用途：港口建造弹窗路灯按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  lamp: 'Laterne',
  // 用途：港口建造弹窗松树按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  pine: 'Kiefer',
  // 用途：港口建造弹窗小风车按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  windmill: 'Windmühle',
  // 用途：港口建造弹窗樱花树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cherry: 'Kirschbaum',
  // 用途：港口建造弹窗红枫按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  maple: 'Rotahorn',
  // 用途：港口建造弹窗垂柳按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  willow: 'Trauerweide',
  // 用途：港口建造弹窗橡树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  oak: 'Eiche',
  // 用途：港口建造弹窗柏树丛按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cypress: 'Zypressen',
  // 用途：港口建造弹窗螺旋盆栽按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  topiary: 'Spiralbaum',
  // 用途：港口建造弹窗玫瑰拱门按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  roseArch: 'Rosenbogen',
  // 用途：港口建造弹窗凉亭按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  gazebo: 'Pavillon',
  // 用途：港口建造弹窗紫藤花架按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pergola: 'Blauregenlaube',
  // 用途：港口建造弹窗秋千按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  swing: 'Schaukel',
  // 用途：港口建造弹窗野餐桌按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  picnic: 'Picknicktisch',
  // 用途：港口建造弹窗石井按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  well: 'Steinbrunnen',
  // 用途：港口建造弹窗睡莲池按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pond: 'Seerosenteich',
  // 用途：港口建造弹窗红拱桥按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  bridge: 'Rote Bogenbrücke',
  // 用途：港口建造弹窗假山按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  rockery: 'Steingarten',
  // 用途：港口建造弹窗玉兔雕塑按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  statue: 'Jadehase',
  // 用途：港口建造弹窗石板路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  path: 'Steinweg',
  // 用途：港口建造弹窗十字路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  crossroads: 'Kreuzung',
  // 用途：港口建造装饰卡与摆放面板的苹果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC05: 'Apfelbaum',
  // 用途：港口建造装饰卡与摆放面板的桂花树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC08: 'Osmanthus',
  // 用途：港口建造装饰卡与摆放面板的可可树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC09: 'Kakaobaum',
  // 用途：港口建造装饰卡与摆放面板的樱桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC11: 'Süßkirsche',
  // 用途：港口建造装饰卡与摆放面板的栗树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC12: 'Esskastanie',
  // 用途：港口建造装饰卡与摆放面板的砂梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC23: 'Nashibirne',
  // 用途：港口建造装饰卡与摆放面板的白桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC24: 'Pfirsich',
  // 用途：港口建造装饰卡与摆放面板的蜜柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC25: 'Satsuma',
  // 用途：港口建造装饰卡与摆放面板的甜柿树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC26: 'Kakibaum',
  // 用途：港口建造装饰卡与摆放面板的青梅树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC27: 'Ume',
  // 用途：港口建造装饰卡与摆放面板的金柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC28: 'Kumquat',
  // 用途：港口建造装饰卡与摆放面板的无花果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC29: 'Feigenbaum',
  // 用途：港口建造装饰卡与摆放面板的黄金香柚树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC30: 'Goldpomelo',
  // 用途：港口建造装饰卡与摆放面板的琥珀枇杷树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC31: 'Wollmispel',
  // 用途：港口建造装饰卡与摆放面板的蜜香花梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC32: 'Quitte',
  // 用途：港口建造装饰卡与摆放面板的蜜香蕉树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC43: 'Banane',
  // 用途：港口建造装饰卡与摆放面板的翡翠青柠树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC44: 'Limette',
  // 用途：港口建造装饰卡与摆放面板的雪瓤椰子树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC45: 'Kokospalme',
  // 用途：港口建造装饰卡与摆放面板的金煌芒果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC46: 'Mangobaum',
  // 用途：港口建造装饰卡与摆放面板的夏威夷果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC49: 'Macadamia',
  // 用途：港口建造装饰卡与摆放面板的金盏花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC53: 'Ringelblume',
  // 用途：港口建造装饰卡与摆放面板的洋甘菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC62: 'Kamille',
  // 用途：港口建造装饰卡与摆放面板的紫锥菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC64: 'Sonnenhut',
  // 用途：港口建造装饰卡与摆放面板的薰衣草花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC65: 'Lavendelbeet',
  // 用途：港口建造装饰卡与摆放面板的酿酒梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC67: 'Mostbirne',
  // 用途：港口建造装饰卡与摆放面板的桑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC68: 'Maulbeere',
  // 用途：港口建造装饰卡与摆放面板的芍药花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC77: 'Pfingstrose',
  // 用途：港口建造装饰卡与摆放面板的红枣树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC83: 'Jujube',
  // 用途：港口建造装饰卡与摆放面板的金银花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC85: 'Geißblatt',
  // 用途：港口建造装饰卡与摆放面板的桔梗花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC86: 'Ballonblume',
  // 用途：港口建造装饰卡与摆放面板的苦杏树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC87: 'Mandelbaum',
  // 用途：港口建造弹窗商业页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  commerceTab: 'Handel',
  // 用途：港口建造弹窗商业原料集市卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopRawMarket: 'Rohstoffmarkt',
  // 用途：港口建造弹窗商业材料市场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopMaterialMarket: 'Materialmarkt',
  // 用途：港口建造弹窗商业烘焙甜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBakery: 'Bäckerei',
  // 用途：港口建造弹窗商业茶酒饮品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBeverage: 'Getränkeladen',
  // 用途：港口建造弹窗商业熟食料理店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopDeli: 'Feinkost',
  // 用途：港口建造弹窗商业海味鲜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopSeafood: 'Fischladen',
  // 用途：港口建造弹窗商业草本药妆店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopApothecary: 'Kräuterladen',
  // 用途：港口建造弹窗商业织品服饰店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopTextile: 'Textilladen',
  // 用途：港口建造弹窗商业日用杂货店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopGeneral: 'Krämerladen',
  // 用途：港口建造弹窗商业珠宝工艺店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopJewelry: 'Schmuckladen',
  // 用途：港口地块被商店占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shopBlocked: 'Laden erst verschieben oder lagern',
  // 用途：港口建造弹窗房屋页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  houseTab: 'Häuser',
  // 用途：港口建造弹窗房屋装饰独栋单间卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  studioCabin: 'Studiohaus',
  // 用途：港口建造弹窗房屋装饰田园别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villa: 'Landvilla',
  // 用途：港口建造弹窗房屋装饰法式别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaLuxury: 'Château-Villa',
  // 用途：港口建造弹窗房屋装饰穹顶庄园卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaPalace: 'Kuppelpalais',
  // 用途：港口地块被房屋占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  houseBlocked: 'Haus erst verschieben oder lagern',
  // 用途：收回房屋居中确认窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  houseRetrieveTitle: 'Haus einlagern',
  // 用途：收回房屋居中确认窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
  houseRetrieveBody: 'Alle Möbel gehen ins Lager und das Haus wird eingelagert. Fortfahren?',
  // 用途：收回房屋居中确认窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  houseRetrieveConfirm: 'Einlagern',
  // 用途：大地图点击别墅后屋顶左侧「编辑」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEdit: 'Ändern',
  // 用途：大地图点击别墅后屋顶右侧「进入」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEnter: 'Betreten',
  // 用途：港口建造弹窗娱乐页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  entertainmentTab: 'Freizeit',
  // 用途：港口建造弹窗娱乐麻将馆卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  mahjongParlor: 'Mahjong-Salon',
  // 用途：港口地块被娱乐建筑占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  entertainmentBlocked: 'Freizeitbau nicht überbaubar',
  // 用途：港口建造弹窗娱乐桌游社卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  boardGameClub: 'Spieleclub',
  // 用途：大地图右下单桌游未完成对局快捷入口按钮（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  boardGameEntry: 'Spiele',
  // 用途：大地图右下复数娱乐未完成对局合集入口按钮（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  activeGamesEntry: 'Partien',
  // 用途：大地图复数未完成对局选择弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 22
  activeGamesTitle: 'Laufende Partien',
  // 用途：复数未完成对局选择弹窗中继续对局按钮（宽 88px，14px 字）｜上限：全角 4／半角 8
  activeGamesResume: 'Weiter',
}
