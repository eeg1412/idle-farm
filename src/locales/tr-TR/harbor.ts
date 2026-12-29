export default {
  constructionHelp: {
    female: {
      // 用途：妮娅的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Sen bir hat seç, ben de inşa büyüsünün çemberini çizeyim!',
      // 用途：妮娅的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Hatlar senin! Yeri seç, büyü çemberini açayım!',
      // 用途：妮娅的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Sen bir konak seç, bitince içeri girip büyü çemberini aç!',
      // 用途：妮娅的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Hesapladım! Stoktaki süslere tek platin sikke harcamazsın!',
      // 用途：妮娅的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Dükkan veya turizm tesisi seç, turistler ve satışlar gelsin!',
      // 用途：妮娅的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Bir eğlence salonu seç, bitince herkesi içeri çağıralım!',
      // 用途：点击旅店或帐篷缺停车场气泡时妮娅的说明｜上限：全角 30／半角 60
      needsParking: 'Yakınlarda yol kenarına otopark çağır ki turistler kalsın!',
    },
    male: {
      // 用途：赫曼的产线横幅提示｜上限：全角 30／半角 60
      lines: 'Bir hat seç, birlikte yer bakalım.',
      // 用途：赫曼的待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Bu hatları bir daha almana gerek yok. Yer seçmen yeter.',
      // 用途：赫曼的房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'İçine sinen bir ev seç, bitince girip yavaş yavaş döşeyelim.',
      // 用途：赫曼的装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Kaldırdığın süsleri sakladım. İstediğin an geri koyabilirsin.',
      // 用途：赫曼的商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Dükkan veya turizm tesisi seç, güzel bir cadde bulalım.',
      // 用途：赫曼的娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Bir eğlence salonu seç, komşular da turistler de eğlensin.',
      // 用途：点击旅店或帐篷缺停车场气泡时赫曼的说明｜上限：全角 30／半角 60
      needsParking: 'Yakınlarda yol kenarına otopark kuralım, turistler kalsın.',
    },
    robot: {
      // 用途：夜班机器人产线横幅提示｜上限：全角 30／半角 60
      lines: 'Önce hattı, ardından alanı seçin.',
      // 用途：夜班机器人待放置横幅提示｜上限：全角 30／半角 60
      pending: 'Bekleyen hatların tekrar satın alınması gerekmez.',
      // 用途：夜班机器人房屋横幅提示｜上限：全角 30／半角 60
      houseTab: 'Evi ve alanı seçin. İnşa sonrası içeri girip dekore edin.',
      // 用途：夜班机器人装饰横幅提示｜上限：全角 30／半角 60
      decor: 'Süs yerleştirirken öncelikle stok kullanılır.',
      // 用途：夜班机器人商业横幅提示｜上限：全角 30／半角 60
      commerceTab: 'Dükkan veya turizm tesisi seçin, ardından uygun alanı belirleyin.',
      // 用途：夜班机器人娱乐横幅提示｜上限：全角 30／半角 60
      entertainmentTab: 'Eğlence yapısı ve alan seçin. Bitince giriş açılır.',
      // 用途：点击旅店或帐篷缺停车场气泡时夜班机器人的说明｜上限：全角 30／半角 60
      needsParking: 'Yakınlarda yol kenarında otopark yoksa turist kalamaz.',
    },
  },
  // 用途：地图底栏选中虚影时的名称（宽 292px，16px 字）｜上限：全角 18／半角 33
  ghostLabel: '{place} silueti',
  // 用途：地图底栏删除虚影按钮的辅助名称（只显示图标）｜上限：全角 12／半角 22
  ghostDelete: 'Silueti sil',
  // 用途：覆盖产线虚影确认弹窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  ghostTitle: 'Siluetin üzerine yaz',
  // 用途：覆盖产线虚影确认弹窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
  ghostQuestion: 'Mevcut {place} siluetinin üzerine yazılacak. Devam edilsin mi?',
  // 用途：覆盖产线虚影确认弹窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  ghostConfirm: 'Üzerine yaz',
  // 用途：港口建造弹窗产线选择标题（沿用原标题限制）｜上限：全角 10／半角 20
  choose: 'Hat seç',
  // 用途：港口产线移动按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  move: 'Hattı taşı',
  // 用途：港口放置旋转按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  rotate: 'Döndür',
  // 用途：港口确认放置按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  place: 'Yerleştir',
  // 用途：港口放置选址按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  pick: 'Yer seç',
  // 用途：港口选择空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  busy: 'Boş bir alan seç',
  // 用途：港口产线移动完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  moved: 'Hat taşındı',
  // 用途：港口建造入口按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  build: 'İnşa et',
  // 用途：大地图右下「建造」按钮正上方的产线入口按钮，打开「全部产线」弹窗（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  linesEntry: 'Hatlar',
  // 用途：大地图右下「产线」按钮正上方的未完成麻将局快捷入口按钮，打开麻将馆（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  mahjongEntry: 'Mahjong',
  // 用途：大地图右下「产线」按钮正上方的未完成桌游局快捷入口按钮，打开桌游社（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  boardGameEntry: 'Masa Oyunu',
  // 用途：大地图右下复数未完成娱乐对局合集快捷入口按钮（宽 132px，左侧 37px 图标位，17px 字）｜上限：全角 5／半角 9
  activeGamesEntry: 'Oyunlar',
  // 用途：复数未完成娱乐对局选择弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 22
  activeGamesTitle: 'Devam Eden Oyunlar',
  // 用途：复数未完成娱乐对局选择弹窗行右侧继续按钮（宽 88px，14px 字）｜上限：全角 4／半角 8
  activeGamesResume: 'Devam et',
  // 用途：港口建造弹窗产线页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  lines: 'Hatlar',
  // 用途：港口建造弹窗装饰页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  decor: 'Süsler',
  // 用途：港口建造弹窗产线待放置标记（宽 88px，15px 字）｜上限：全角 5／半角 10
  pending: 'Bekliyor',
  // 用途：装饰卡片价位行与摆放标题，count 为已格式化的可用件数（卡片文字宽 84.67px，13px 字）｜上限：全角 6／半角 11（含数字）
  decorStock: 'Stok ×{count}',
  // 用途：建造菜单停车场、旅店、帐篷卡片居中提示与放置浮字（卡片宽约 82px，14px 字，浮字宽 210px，17px 字）｜上限：全角 5／半角 10
  decorLimit: 'Limit dolu',
  // 用途：点选装饰卡或确认时余额不足的浮层提示（宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
  shellShort: 'Platin sikke yetersiz',
  // 用途：港口装饰移除按钮（宽 88px，15px 字）｜上限：全角 5／半角 10
  remove: 'Kaldır',
  // 用途：港口放置完成提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  placed: 'Yerleştirildi',
  // 用途：港口装饰移除提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  removed: 'Süs kaldırıldı',
  // 用途：港口装饰与产线冲突提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  occupied: 'Hattın üstüne süs konamaz',
  // 用途：港口无空地提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  noSpace: 'Boş arazi yok',
  // 用途：大地图停车场选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  parkingRoad: 'Yol kenarında bir arazi seç',
  // 用途：大地图停车场仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  parkingFacing: 'Otopark girişi yola bakmalı',
  // 用途：大地图旅店选地不临路的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  tavernRoad: 'Han yol kenarında olmalı',
  // 用途：大地图旅店仅有一个临路朝向时的旋转提示（按钮浮字宽 210px，17px 字；R 键顶部提示宽 226px，15px 字）｜上限：每行全角 12／半角 22，最多 2 行
  tavernFacing: 'Han girişi yola bakmalı',
  // 用途：大地图停车场或旅店无可用地块的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  noParkingSpace: 'Yol kenarında boş arazi yok',
  // 用途：大地图无空地时删除虚影的顶部提示（文字宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
  clearGhosts: 'Boş arazi yok. Önce birkaç siluet sil.',
  // 用途：港口产线覆盖装饰预告（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  cover: 'Süsün üstünü örtecek',
  // 用途：港口建造弹窗装饰放置说明（宽 260px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
  decorHint: 'Boş alana dokun veya süsü değiştir. Hatlara süs koyma.',
  // 用途：港口放置面板收回按钮的无障碍名称（按钮只显示图标）｜上限：全角 4／半角 8
  retrieve: 'Topla',
  // 用途：港口选择地块时装饰占用提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  decorBusy: 'Süssüz boş bir alan seç',
  // 用途：港口建造弹窗装饰植被筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  vegetationTab: 'Bitkiler',
  // 用途：港口建造弹窗装饰道路筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  roadsTab: 'Yollar',
  // 用途：港口建造弹窗装饰休闲筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  leisureTab: 'Dinlenme',
  // 用途：港口建造弹窗装饰景观筛选页签（宽约 51px，14px 字）｜上限：全角 3／半角 6
  sceneryTab: 'Peyzaj',
  // 用途：港口建造弹窗装饰观光筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  tourismTab: 'Turizm',
  // 用途：港口建造弹窗装饰田园筛选页签（文字宽 88px，15px 字）｜上限：全角 5／半角 10
  farmTab: 'Çiftlik',
  // 用途：港口建造弹窗田园装饰农田卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmField: 'Tarla',
  // 用途：港口建造弹窗田园装饰鱼塘卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmPond: 'Süs göleti',
  // 用途：港口建造弹窗田园装饰牧场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  farmRanch: 'Otlak',
  // 用途：田园装饰选种抽屉标题与摆放面板图标辅助名称（标题宽 208px，25px 字）｜上限：全角 8／半角 15
  chooseVariety: 'Tür seç',
  // 用途：田园装饰选种抽屉空景卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  emptyScenery: 'Boş',
  // 用途：装饰农田选种抽屉播种期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSow: 'Ekim',
  // 用途：装饰农田选种抽屉幼苗期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageSeedling: 'Fide',
  // 用途：装饰农田选种抽屉成长期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageGrowing: 'Büyüme',
  // 用途：装饰农田选种抽屉成熟期页签（文字宽 63.5px，15px 字）｜上限：全角 4／半角 7
  stageMature: 'Olgun',
  // 用途：港口建造弹窗装饰卡片底部向日葵名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunflower: 'Ayçiçeği',
  // 用途：港口建造弹窗装饰卡片底部薰衣草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lavender: 'Lavanta',
  // 用途：港口建造弹窗装饰卡片底部雏菊名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daisy: 'Papatya',
  // 用途：港口建造弹窗装饰卡片底部虞美人名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  poppy: 'Gelincik',
  // 用途：港口建造弹窗装饰卡片底部鸢尾名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  iris: 'Süsen',
  // 用途：港口建造弹窗装饰卡片底部水仙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  daffodil: 'Nergis',
  // 用途：港口建造弹窗装饰卡片底部蓝铃花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bluebell: 'Mavi çan',
  // 用途：港口建造弹窗装饰卡片底部蒲苇名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  pampas: 'Pampas',
  // 用途：港口建造弹窗装饰卡片底部多肉花园名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  succulent: 'Sukulent',
  // 用途：港口建造弹窗装饰卡片底部兰花名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  orchid: 'Orkide',
  // 用途：港口建造弹窗装饰卡片底部绣球花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hydrangea: 'Ortanca',
  // 用途：港口建造弹窗装饰卡片底部杜鹃花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  azalea: 'Açelya',
  // 用途：港口建造弹窗装饰卡片底部山茶名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  camellia: 'Kamelya',
  // 用途：港口建造弹窗装饰卡片底部丁香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lilac: 'Leylak',
  // 用途：港口建造弹窗装饰卡片底部连翘名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  forsythia: 'Altınçanak',
  // 用途：港口建造弹窗装饰卡片底部冬青名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  holly: 'Çobanpüskülü',
  // 用途：港口建造弹窗装饰卡片底部铺地柏名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  juniper: 'Ardıç',
  // 用途：港口建造弹窗装饰卡片底部螺旋黄杨名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  boxSpiral: 'Burgu şimşir',
  // 用途：港口建造弹窗装饰卡片底部爱心绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  heartHedge: 'Kalp çit',
  // 用途：港口建造弹窗装饰卡片底部玉兔绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  rabbitHedge: 'Tavşan çit',
  // 用途：港口建造弹窗装饰卡片底部灯塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  lighthouse: 'Deniz feneri',
  // 用途：港口建造弹窗装饰卡片底部水车名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterwheel: 'Su çarkı',
  // 用途：港口建造弹窗装饰卡片底部日晷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sundial: 'Güneş saati',
  // 用途：港口建造弹窗装饰卡片底部浴鸟池名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birdbath: 'Kuş havuzu',
  // 用途：港口建造弹窗装饰卡片底部叠瀑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  cascade: 'Şelale',
  // 用途：港口建造弹窗装饰卡片底部枯山水名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  zenGarden: 'Zen bahçesi',
  // 用途：港口建造弹窗装饰卡片底部石塔名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  stonePagoda: 'Taş pagoda',
  // 用途：港口建造弹窗装饰卡片底部船锚名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  anchor: 'Çapa',
  // 用途：港口建造弹窗装饰卡片底部钟楼名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bellTower: 'Çan kulesi',
  // 用途：港口建造弹窗装饰卡片底部帆船名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sailboat: 'Yelkenli',
  // 用途：港口建造弹窗装饰卡片底部吊床名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hammock: 'Hamak',
  // 用途：港口建造弹窗装饰卡片底部沙滩躺椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sunLounger: 'Şezlong',
  // 用途：港口建造弹窗装饰卡片底部户外桌椅名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  teaTable: 'Bahçe takımı',
  // 用途：港口建造弹窗装饰卡片底部棋桌名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  chessTable: 'Satranç',
  // 用途：港口建造弹窗装饰卡片底部滑梯名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  slide: 'Kaydırak',
  // 用途：港口建造弹窗装饰卡片底部跷跷板名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  seesaw: 'Tahterevalli',
  // 用途：港口建造弹窗装饰卡片底部沙坑名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  sandbox: 'Kum havuzu',
  // 用途：港口建造弹窗装饰卡片底部帐篷名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tent: 'Çadır',
  // 用途：港口建造弹窗装饰卡片底部自行车架名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bikeRack: 'Bisiklet parkı',
  // 用途：港口建造弹窗观光装饰停车场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  parking: 'Otopark',
  // 用途：港口建造弹窗观光装饰旅店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  tavern: 'Han',
  // 用途：港口建造弹窗装饰卡片底部望远镜名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  telescope: 'Teleskop',
  // 用途：港口建造弹窗装饰卡片底部圆灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  shrub: 'Top çalı',
  // 用途：港口建造弹窗装饰卡片底部绿篱名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  hedge: 'Çit',
  // 用途：港口建造弹窗装饰卡片底部蕨丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  fern: 'Eğrelti',
  // 用途：港口建造弹窗装饰卡片底部浆果灌木名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  berries: 'Yemiş çalısı',
  // 用途：港口建造弹窗装饰卡片底部盆栽塔松名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  clipped: 'Saksıda çam',
  // 用途：港口建造弹窗装饰卡片底部地被草名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  groundcover: 'Yer örtüsü',
  // 用途：港口建造弹窗装饰卡片底部花盆组名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  flowerPots: 'Saksılar',
  // 用途：港口建造弹窗装饰卡片底部缤纷花境名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  border: 'Çiçek şeridi',
  // 用途：港口建造弹窗装饰卡片底部蔷薇花墙名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  trellis: 'Gül duvarı',
  // 用途：港口建造弹窗装饰卡片底部郁金香名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  tulips: 'Laleler',
  // 用途：港口建造弹窗装饰卡片底部野花丛名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  wildflowers: 'Kır çiçekleri',
  // 用途：港口建造弹窗装饰卡片底部睡莲水景名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  waterLilies: 'Nilüferler',
  // 用途：港口建造弹窗装饰卡片底部白桦名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  birch: 'Huş',
  // 用途：港口建造弹窗装饰卡片底部棕榈名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  palm: 'Palmiye',
  // 用途：港口建造弹窗装饰卡片底部盆景树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  bonsai: 'Bonsai',
  // 用途：港口建造弹窗装饰卡片底部猴面包树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  baobab: 'Baobab',
  // 用途：港口建造弹窗装饰卡片底部冬树名称（宽 76px，14px 字）｜上限：全角 5／半角 9
  winter: 'Kış ağacı',
  // 用途：港口建造弹窗花坛按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  garden: 'Çiçeklik',
  // 用途：港口建造弹窗喷泉按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  fountain: 'Fıskiye',
  // 用途：港口建造弹窗长椅按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  bench: 'Bank',
  // 用途：港口建造弹窗路灯按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  lamp: 'Sokak lambası',
  // 用途：港口建造弹窗松树按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  pine: 'Çam',
  // 用途：港口建造弹窗小风车按钮（宽约 90px，14px 字）｜上限：全角 6／半角 11
  windmill: 'Yel değirmeni',
  // 用途：港口建造弹窗樱花树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cherry: 'Kiraz ağacı',
  // 用途：港口建造弹窗红枫按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  maple: 'Kızıl akçaağaç',
  // 用途：港口建造弹窗垂柳按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  willow: 'Salkım söğüt',
  // 用途：港口建造弹窗橡树按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  oak: 'Meşe',
  // 用途：港口建造弹窗柏树丛按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  cypress: 'Servi korusu',
  // 用途：港口建造弹窗螺旋盆栽按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  topiary: 'Spiral ağaç',
  // 用途：港口建造弹窗玫瑰拱门按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  roseArch: 'Gül kemeri',
  // 用途：港口建造弹窗凉亭按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  gazebo: 'Kamelya',
  // 用途：港口建造弹窗紫藤花架按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pergola: 'Mor salkımlı çardak',
  // 用途：港口建造弹窗秋千按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  swing: 'Salıncak',
  // 用途：港口建造弹窗野餐桌按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  picnic: 'Piknik masası',
  // 用途：港口建造弹窗石井按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  well: 'Taş kuyu',
  // 用途：港口建造弹窗睡莲池按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  pond: 'Nilüfer göleti',
  // 用途：港口建造弹窗红拱桥按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  bridge: 'Kırmızı köprü',
  // 用途：港口建造弹窗假山按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  rockery: 'Kaya bahçesi',
  // 用途：港口建造弹窗玉兔雕塑按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  statue: 'Yeşim tavşan',
  // 用途：港口建造弹窗石板路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  path: 'Taş yol',
  // 用途：港口建造弹窗十字路按钮（文字宽 108px，基准 23px 字）｜上限：全角 4／半角 8
  crossroads: 'Dört yol ağzı',
  // 用途：港口建造装饰卡与摆放面板的苹果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC05: 'Elma ağacı',
  // 用途：港口建造装饰卡与摆放面板的桂花树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC08: 'Osmanthus',
  // 用途：港口建造装饰卡与摆放面板的可可树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC09: 'Kakao',
  // 用途：港口建造装饰卡与摆放面板的樱桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC11: 'Al kiraz',
  // 用途：港口建造装饰卡与摆放面板的栗树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC12: 'Kestane',
  // 用途：港口建造装饰卡与摆放面板的砂梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC23: 'Asya armudu',
  // 用途：港口建造装饰卡与摆放面板的白桃树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC24: 'Şeftali',
  // 用途：港口建造装饰卡与摆放面板的蜜柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC25: 'Mandalina',
  // 用途：港口建造装饰卡与摆放面板的甜柿树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC26: 'Trabzon hurması',
  // 用途：港口建造装饰卡与摆放面板的青梅树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC27: 'Yeşil ume',
  // 用途：港口建造装饰卡与摆放面板的金柑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC28: 'Kamkat',
  // 用途：港口建造装饰卡与摆放面板的无花果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC29: 'İncir',
  // 用途：港口建造装饰卡与摆放面板的黄金香柚树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC30: 'Altın yuzu',
  // 用途：港口建造装饰卡与摆放面板的琥珀枇杷树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC31: 'Yenidünya',
  // 用途：港口建造装饰卡与摆放面板的蜜香花梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC32: 'Çin ayvası',
  // 用途：港口建造装饰卡与摆放面板的蜜香蕉树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC43: 'Bal muzu',
  // 用途：港口建造装饰卡与摆放面板的翡翠青柠树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC44: 'Misket limonu',
  // 用途：港口建造装饰卡与摆放面板的雪瓤椰子树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC45: 'Hindistan cevizi',
  // 用途：港口建造装饰卡与摆放面板的金煌芒果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC46: 'Mango',
  // 用途：港口建造装饰卡与摆放面板的夏威夷果树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC49: 'Makademya',
  // 用途：港口建造装饰卡与摆放面板的金盏花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC53: 'Aynısefa',
  // 用途：港口建造装饰卡与摆放面板的洋甘菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC62: 'Mayıs papatyası',
  // 用途：港口建造装饰卡与摆放面板的紫锥菊花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC64: 'Ekinezya',
  // 用途：港口建造装饰卡与摆放面板的薰衣草花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC65: 'Lavantalık',
  // 用途：港口建造装饰卡与摆放面板的酿酒梨树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC67: 'Şaraplık armut',
  // 用途：港口建造装饰卡与摆放面板的桑树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC68: 'Dut ağacı',
  // 用途：港口建造装饰卡与摆放面板的芍药花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC77: 'Şakayık',
  // 用途：港口建造装饰卡与摆放面板的红枣树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC83: 'Hünnap',
  // 用途：港口建造装饰卡与摆放面板的金银花花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC85: 'Hanımeli',
  // 用途：港口建造装饰卡与摆放面板的桔梗花坛名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC86: 'Balon çiçeği',
  // 用途：港口建造装饰卡与摆放面板的苦杏树名称（卡片文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  cropC87: 'Acı badem',
  // 用途：港口建造弹窗商业页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  commerceTab: 'Ticaret',
  // 用途：港口建造弹窗商业原料集市卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopRawMarket: 'Ham Madde Pazarı',
  // 用途：港口建造弹窗商业材料市场卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopMaterialMarket: 'Malzeme Pazarı',
  // 用途：港口建造弹窗商业烘焙甜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBakery: 'Pastane',
  // 用途：港口建造弹窗商业茶酒饮品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopBeverage: 'İçecek Evi',
  // 用途：港口建造弹窗商业熟食料理店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopDeli: 'Şarküteri',
  // 用途：港口建造弹窗商业海味鲜品店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopSeafood: 'Balık Evi',
  // 用途：港口建造弹窗商业草本药妆店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopApothecary: 'Aktar',
  // 用途：港口建造弹窗商业织品服饰店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopTextile: 'Tekstil Evi',
  // 用途：港口建造弹窗商业日用杂货店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopGeneral: 'Bakkal',
  // 用途：港口建造弹窗商业珠宝工艺店卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  shopJewelry: 'Kuyumcu',
  // 用途：港口地块被商店占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  shopBlocked: 'Önce dükkanı taşı veya topla',
  // 用途：港口建造弹窗房屋页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  houseTab: 'Evler',
  // 用途：港口建造弹窗房屋装饰独栋单间卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  studioCabin: 'Stüdyo ev',
  // 用途：港口建造弹窗房屋装饰田园别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villa: 'Kır villası',
  // 用途：港口建造弹窗房屋装饰法式别墅卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaLuxury: 'Fransız villası',
  // 用途：港口建造弹窗房屋装饰穹顶庄园卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  villaPalace: 'Kubbeli köşk',
  // 用途：港口地块被房屋占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  houseBlocked: 'Önce evi taşı veya topla',
  // 用途：收回房屋居中确认窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
  houseRetrieveTitle: 'Evi topla',
  // 用途：收回房屋居中确认窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
  houseRetrieveBody: 'Tüm mobilyalar stoka döner ve ev toplanır. Devam edilsin mi?',
  // 用途：收回房屋居中确认窗主按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
  houseRetrieveConfirm: 'Evi topla',
  // 用途：大地图点击别墅后屋顶左侧「编辑」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEdit: 'Düzenle',
  // 用途：大地图点击别墅后屋顶右侧「进入」气泡标签（气泡文字宽 52px，12px 字）｜上限：全角 4／半角 8
  houseActionEnter: 'Gir',
  // 用途：港口建造弹窗娱乐页签（宽 88px，15px 字）｜上限：全角 5／半角 10
  entertainmentTab: 'Eğlence',
  // 用途：港口建造弹窗娱乐麻将馆卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  mahjongParlor: 'Mahjong Evi',
  // 用途：港口建造弹窗娱乐桌游社卡片名称（文字宽 84.67px，14px 字）｜上限：全角 6／半角 10
  boardGameClub: 'Oyun Kulübü',
  // 用途：港口地块被娱乐建筑占用时的顶部提示（宽 260px，14px 字）｜上限：全角 18／半角 33
  entertainmentBlocked: 'Mevcut eğlence yapısı kaplanamaz',
}
