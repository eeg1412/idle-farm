// 经营分类词条：经营入口页、仓库（出售、批量管理、留存数量、产出图表、市场行情）、图鉴、任务页、
// 设置页（声音、存档导入导出与清除）、出售庄园、统计与出售庄园历史。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 288px，卡片内容宽约 272px，弹窗内容宽约 280px，
// 弹窗标题区约 188px（26px 字）。全角 = 宽 ÷ 字号，半角 = 宽 ÷（字号 × 0.55），均向下取整。
export default {
  units: {
    // 用途：金额数值后缀（仓库单价、统计金额、出售弹窗），{amount} 为已格式化数字｜上限：全角 8／半角 15
    coins: '{amount} altın',
    // 用途：件数数值后缀（图鉴每批产出、留存库存提示），{count} 为已格式化数字｜上限：全角 8／半角 15
    pieces: '{count} adet',
    // 用途：等级数值后缀（仓库品质、图鉴商品等级徽章），{level} 为已格式化数字｜上限：全角 6／半角 11
    level: 'Sv. {level}',
    // 用途：次数数值后缀（今日剩余重置、已出售庄园），{count} 为已格式化数字｜上限：全角 8／半角 15
    times: '{count} kez',
    // 用途：倍率数值（出售庄园后续生产评估倍率），{value} 为已格式化数字｜上限：全角 8／半角 15
    multiplier: '{value} kat',
  },
  duration: {
    // 用途：时长（60 分钟以上，整小时），供图鉴、订单、研究、工位共用（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hours: '{hours} sa',
    // 用途：时长（60 分钟以上，含分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hoursMinutes: '{hours} sa {minutes} dk',
    // 用途：时长（不足 1 小时，整分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutes: '{minutes} dk',
    // 用途：时长（不足 1 小时，含秒）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutesSeconds: '{minutes} dk {seconds} sn',
    // 用途：时长（不足 1 分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    seconds: '{seconds} sn',
  },
  hub: {
    // 用途：经营入口「成就」卡片说明（约 200px，14px 字）｜上限：全角 14／半角 25
    achievements: "Kazanılan ve kalan başarılar",
    // 用途：经营入口「角色管理」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    managers: 'Yöneticileri gör, hediye ver ve karakter değiştir',
    // 用途：经营入口「统计」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    statistics: 'Üretimi, geliri ve ilerlemeyi gör',
    // 用途：经营入口「出售庄园历史」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    saleHistory: 'Önceki satış tarihlerini ve üretim değerini gör',
    // 用途：经营入口「图鉴」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    catalog: 'Ürünleri, tarifleri ve kaynakları incele',
    // 用途：经营入口「出售庄园」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    farmSale: 'Satış getirisini ve yeni çiftliği önizle',
  },
  filters: {
    type: {
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      raw: 'Ham Madde',
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      intermediate: 'Ara Ürün',
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      product: 'Mamul',
    },
  },
  warehouse: {
    // 用途：仓库页按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    chart: 'Üretim ve Tüketim Grafiği',
    // 用途：仓库页按钮（两等分，约 141px，16px 字）；市场行情弹窗标题（约 188px，26px 字）｜上限：全角 5／半角 10
    market: 'Piyasa',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）；批量管理弹窗标题｜上限：全角 5／半角 10
    batch: 'Toplu Yönetim',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    shrink: 'Uzaklaştır',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    enlarge: 'Yakınlaştır',
    // 用途：「缩小」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyCompact: 'Zaten uzak görünümde',
    // 用途：「放大」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyLarge: 'Zaten yakın görünümde',
    // 用途：出售、批量管理等按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    noStock: 'Depo henüz boş',
    // 用途：仓库无库存时的居中提示（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyStock: 'Stok 0',
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goFields: 'Tarlaya Git',
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goWorkshop: 'İşlemehaneye Git',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    inventory: 'Stok',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    quality: 'Kalite',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    unitPrice: 'Birim Fiyatı',
    // 用途：仓库卡片按钮（卡片内两等分，约 132px，16px 字）｜上限：全角 8／半角 15
    details: 'Ayrıntılar',
    // 用途：仓库卡片按钮（两等分，约 132px，16px 字）；物品详情底栏下行右侧金色按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
    sell: 'Sat',
    orderTags: {
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      product: 'Sipariş Mamulü',
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      material: 'Sipariş Malzemesi',
    },
    sale: {
      // 用途：单品出售弹窗标题，{name} 为物品名（约 188px，26px 字）｜上限：全角 7／半角 13
      title: 'Sat · {name}',
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      inventory: 'Mevcut Stok',
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      unitPrice: 'Birim Fiyatı',
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      count: 'Satılacak Miktar',
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      gain: 'Tahmini Gelir',
      // 用途：出售弹窗提示，{count} 为已格式化件数（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      reserveUse: 'Saklanan stoktan {count} adet kullanılacak.',
      // 用途：出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      remaining: 'Satış Sonrası Stok',
      // 用途：出售与批量出售价格变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      revised: 'Fiyat veya saklanan stok değişti. Yeniden onayla.',
      // 用途：出售与批量出售确认按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      confirm: 'Satışı Onayla',
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      pickAmount: 'Önce bir miktar seç',
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      tooSmall: 'Bu oran bir adede yetmiyor',
    },
    batchSale: {
      // 用途：批量管理与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      selected: 'Seçilen Ürünler',
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      order: 'Sipariş',
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      nonOrder: 'Sipariş Dışı',
      // 用途：批量管理「涨价」勾选按钮，与订单筛选同一行最右，可与订单筛选叠加（四等分，约 68px，含勾选框后文字约 45px，16px 字）｜上限：全角 3／半角 6
      rising: 'Yükselen',
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      selectAll: 'Tümünü Seç',
      // 用途：「全选」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      allSelected: 'Tümü seçili',
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      clearSelection: 'Seçimi Kaldır',
      // 用途：「取消选择」「批量出售」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      nothingSelected: 'Satılacak ürün seçilmedi',
      // 用途：批量管理格子说明，三行，参数为已格式化数字（格宽约 88px，12px 字）｜上限：每行全角 7／半角 13，最多 3 行
      gridDetail: 'Stok {count} adet\nBirim fiyatı {price}\nToplam {total}',
      // 用途：批量管理无可售库存提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: 'Bu filtrede satılabilir stok yok.',
      // 用途：批量管理底部按钮与批量出售弹窗标题（按钮约 280px，16px 字；标题约 188px，26px 字）｜上限：全角 7／半角 13
      sell: 'Toplu Sat',
    },
    reserve: {
      // 用途：留存数量弹窗标题（约 188px，26px 字）；物品详情浅色小卡第二行行名，与数值同行（卡内宽约 264px，行名区约 139px，15px 字）；物品详情底栏下行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
      title: 'Saklanan Stok',
      // 用途：留存数量弹窗说明，右侧附「？」按钮（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      hint: 'Tezgâhlar yalnız fazlasını kullanır; satış ve teslim serbest.',
      help: {
        // 用途：留存数量弹窗「？」由当前页面管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Mesela 100 buğday ayır, tezgâhlar fazlasını kullanır. Satış ve teslim serbest. Vazgeçersen 0 yazıp 「Kaydet」 de.',
        // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Yine satıp teslim edebilirsin. 100 buğday ayırırsan tezgâhlar yalnız fazlasını kullanır. İptal için 0 yazıp 「Kaydet」 de.',
      },
      // 用途：留存数量弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      inventory: 'Mevcut Stok',
      // 用途：留存数量弹窗数字上方标题（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      amount: 'Saklanan Stok',
      // 用途：留存数量未输入时的占位（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      placeholder: 'Miktar gir',
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      clear: 'Temizle',
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      delete: 'Sil',
      // 用途：留存数量保存按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      save: 'Kaydet',
      // 用途：「保存」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      needDigits: 'Önce bir miktar gir',
    },
    detail: {
      // 用途：物品详情统计格左格标题，左侧附物品图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      inventory: 'Stok',
      // 用途：物品详情浅色小卡第一行行名，与等级数值同行（卡内宽约 264px，行名区约 139px，15px 字）｜上限：全角 9／半角 16
      quality: 'Kalite (Sv.)',
      // 用途：物品详情统计格右格标题，左侧附金币图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      unitPrice: 'Birim Fiyatı',
      // 用途：物品详情底栏上行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      goProduction: 'Üretime Git',
      // 用途：物品详情底栏上行右侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      chain: 'Üretim Zinciri',
    },
    hourly: {
      // 用途：产出图表弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
      title: 'Saatlik Üretim ve Tüketim',
      // 用途：产出图表采样进度条说明（弹窗宽约 280px，14px 字）｜上限：全角 20／半角 36
      sampleEvery: '3 saniyede bir güncellenir',
      // 用途：产出图表空状态（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: 'Üretim atanan tesis veya tezgâh yok.',
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      starved: 'Malzeme Yok',
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      short: 'Eksik',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      produced: 'Üretim',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      consumed: 'Tüketim',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      net: 'Net Değişim',
    },
    marketDetail: {
      tabs: {
        // 用途：市场行情弹窗列表上方页签（两枚并排，每枚文字区约 130px，15px 字）｜上限：全角 8／半角 15
        rising: "Yükselen",
        // 用途：同上｜上限：全角 8／半角 15
        falling: "Düşen",
      },
      // 用途：市场行情无涨跌时的空状态（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      noChange: 'Fiyat değişikliği yok',
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      today: 'Bugünkü Piyasa · {day}',
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      tomorrow: 'Yarının Tahmini · {day}',
      // 用途：市场行情行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      resetsLeft: 'Bugün Kalan Hak',
      // 用途：市场行情按钮（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      reset: 'Piyasayı Yenile',
      // 用途：重置按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      noResets: 'Bugünkü yenileme hakkı doldu',
    },
  },
  catalog: {
    // 用途：图鉴页顶部计数标签（行内约 140px，16px 字）｜上限：全角 8／半角 15
    unlocked: 'Açık',
    // 用途：图鉴筛选无结果的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: 'Bu kategoride ürün yok.',
    // 用途：图鉴格子未解锁说明（格宽约 88px，13px 字）｜上限：全角 6／半角 12
    locked: 'Kilitli',
    // 用途：图鉴详情树种标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    treeSpecies: 'Ağaç Türü',
    // 用途：图鉴详情养殖对象标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    farmedSubject: 'Yetiştirilen Tür',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    basePrice: 'Temel Birim Fiyatı',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    baseDuration: 'Temel Süre',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    batchOutput: 'Parti Üretimi',
    // 用途：图鉴详情原料卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    obtain: 'Edinme Yolu',
    obtainBy: {
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      C: 'Tarla Hasadı',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      L: 'Ağıl Üretimi',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      F: 'Balık Yetiştirme',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      M: 'Maden Çıkarma',
    },
    // 用途：图鉴详情配方卡标题（卡片宽约 272px 的左半，18px 字）｜上限：全角 7／半角 13
    materials: 'Tarif Malzemeleri',
    // 用途：配方卡标题右侧说明，参数为已格式化数字（约 130px，14px 字）｜上限：全角 9／半角 16
    materialsAside: '{kinds} çeşit · {count} adet',
    // 用途：图鉴详情与仓库物品详情的可售商店标签行名（左列约 80px，16px 字）｜上限：全角 5／半角 10
    sellableShops: 'Dükkanlar',
  },
  achievements: {
    tabs: {
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Bekleyen",
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      done: "Kazanılan",
    },
    // 用途：成就页达成数与总数（约 190px，16px 字）｜上限：全角 11／半角 21
    summary: "Kazanılan {count} / {total}",
    // 用途：成就页未达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: "Tüm başarılar kazanıldı.",
    // 用途：成就页已达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: "Henüz başarı kazanılmadı.",
    // 用途：成就卡达成时间（约 180px，15px 字，{time} 为 16 个半角字符）｜上限：全角 18／半角 32
    achievedAt: "Kazanıldığı an {time}",
    // 用途：成就卡禁用按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    achieved: "Kazanıldı",
    // 用途：成就卡禁用按钮浮动提示（约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyAchieved: "Bu başarı zaten kazanıldı",
  },
  tasks: {
    // 用途：任务页今日任务区标题（约 128px，16px 字）｜上限：全角 8／半角 14
    dailyTitle: "Günün işleri",
    // 用途：今日任务右侧刷新倒计时（约 135px，15px 字）｜上限：全角 9／半角 16
    dailyRefresh: "Yenileme {time}",
    tabs: {
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Güncel",
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      done: 'Tamamlanan',
    },
    // 用途：任务页顶部待领胶囊标题，{count} 为已格式化数字（标题区约 190px，16px 字）｜上限：全角 11／半角 21
    pendingCapsules: 'Alınacak Zaman Kapsülü {count}',
    // 用途：任务页顶部领取按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    claim: 'Al',
    // 用途：已完成页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: 'Tamamlanan görev yok.',
    // 用途：当前页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: 'Tüm görevler tamamlandı.',
    // 用途：任务奖励行的产值门槛，{value} 为已格式化数字（任务卡文字区约 175px，15px 字）｜上限：全角 11／半角 21
    gate: 'Gereken üretim değeri {value}',
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    completed: 'Tamamlandı',
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goSell: 'Satışa Git',
    // 用途：任务卡按钮，{place} 为页面或页签名（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goTo: 'Git · {place}',
    // 用途：任务卡「前往」按钮中畜牧页签的地点名，代入 goTo 的 {place}｜上限：全角 3／半角 6
    livestockPlace: 'Ağıl',
    // 用途：已完成任务按钮的禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyDone: 'Bu görev tamamlandı',
  },
  settings: {
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    sound: 'Ses',
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    music: 'Müzik',
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    soundEffects: 'Ses Efektleri',
    // 用途：声音区块静音开关文字（右栏约 85px 减开关，15px 字）｜上限：全角 2／半角 3
    mute: 'Sesi Kapat',
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    saves: 'Kayıt Yönetimi',
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导出弹窗标题｜上限：全角 5／半角 9
    export: 'Kaydı Dışa Aktar',
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导入弹窗标题｜上限：全角 5／半角 9
    import: 'Kaydı İçe Aktar',
    // 用途：存档管理整行按钮（区块内约 264px，16px 字）｜上限：全角 16／半角 30
    clear: 'Kaydı Sil',
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    display: 'Grafik',
    // 用途：画面区块「画质」行名，与当前档位同行（行名区约 136px，16px 字，超宽与当前档位一起缩字号）｜上限：全角 8／半角 15
    quality: 'Kalite',
    qualityTier: {
      // 用途：画面区块画质四选一按钮（区块内四等分，约 64px，15px 字）；auto 以外三档也代入 qualityCurrent 的 {tier}｜上限：全角 3／半角 6
      auto: 'Otomatik',
      // 用途：同 auto｜上限：全角 3／半角 6
      high: 'Yüksek',
      // 用途：同 auto｜上限：全角 3／半角 6
      medium: 'Orta',
      // 用途：同 auto｜上限：全角 3／半角 6
      low: 'Düşük',
    },
    // 用途：画质为自动时「画质」行右侧的实际档位，{tier} 为 qualityTier 的高／中／低（值区约 120px，16px 字）｜上限：全角 7／半角 13（含 {tier}）
    qualityCurrent: 'Şu an: {tier}',
    // 用途：画质为自动且检测进行中时「画质」行右侧的状态（值区约 120px，16px 字）｜上限：全角 7／半角 13
    detecting: 'Algılanıyor',
    // 用途：画面区块省电模式开关行名（开关左侧约 212px，15px 字，单行）｜上限：全角 14／半角 25
    powerSaving: 'Güç Tasarrufu',
    // 用途：设置页画面区块性能监控开关行名（开关左侧约 212px，15px 字）｜上限：全角 14／半角 25
    performanceMonitor: 'Performans izleyici',
    performance: {
      // 用途：性能监控面板主循环、地图与界面帧率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      fps: 'FPS Ana/Har./UI',
      // 用途：性能监控面板帧耗时平均值、P95 与峰值标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      frameMs: 'ms ort/P95/tepe',
      // 用途：性能监控面板超过 {ms} 毫秒的慢帧数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      slow: 'Yavaş >{ms} ms',
      // 用途：性能监控面板地图 CPU 与 GPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapTime: 'Har. CPU/GPU ms',
      // 用途：性能监控面板界面 CPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiTime: 'UI CPU ms',
      // 用途：性能监控面板地图绘制调用与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      draws: 'Harita çağrı/üçg',
      // 用途：性能监控面板地图点与线段数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      primitives: 'Harita nokta/çiz',
      // 用途：性能监控面板三维几何体、纹理与着色器程序数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      resources: '3D geo/doku/prog',
      // 用途：性能监控面板界面批次与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      batches: 'UI grup/üçgen',
      // 用途：性能监控面板界面本帧纹理数与总数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      textures: 'UI doku kare/Σ',
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      shadows: 'Gölge/ms/ışık ad',
      // 用途：性能监控面板三维画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapSize: '3D tuval px',
      // 用途：性能监控面板界面画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiSize: 'UI tuval px',
      // 用途：性能监控面板设备像素比与界面倍率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      ratio: 'DPR/UI ölçeği',
      // 用途：性能监控面板JS 堆已用量、总量与上限标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      heap: 'JS kul/Σ/sın MiB',
      // 用途：性能监控面板逻辑核心数与设备内存标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      hardware: 'İzlek/RAM GiB',
      // 用途：性能监控面板手动画质模式片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      manual: 'Manuel',
      // 用途：性能监控面板省电模式已开启片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOn: 'Eko +',
      // 用途：性能监控面板省电模式已关闭片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOff: 'Eko −',
      // 用途：性能监控面板主循环限帧值 {fps}片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      capped: 'Maks {fps}',
      // 用途：性能监控面板主循环不限帧片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      uncapped: 'Sınırsız',
      // 用途：性能监控面板画质模式、档位、省电与主循环限帧状态（值区约 170px，12px 字）｜上限：全角 14／半角 25
      qualityValue: '{mode}·{tier}  {power}  {limit}',
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置（值区宽 116px，12px 字）｜上限：全角 9／半角 17
      shadowValue: '{size} / {ms} ms / {steps}',
    },
    // 用途：画面区块显卡偏好行名（整行约 264px，16px 字）｜上限：全角 16／半角 30
    gpu: 'Ekran Kartı',
    gpuPreference: {
      // 用途：画面区块显卡二选一按钮（区块内二等分，约 131px，15px 字）｜上限：全角 8／半角 14
      highPerformance: 'Yüksek Performans',
      // 用途：同 highPerformance｜上限：全角 8／半角 14
      lowPower: 'Düşük Güç',
    },
    // 用途：画质为自动时画面区块底部整行按钮（区块内约 264px，18px 字）｜上限：全角 14／半角 25
    redetect: 'Yeniden Algıla',
  },
  saveExport: {
    // 用途：导出失败浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    failed: 'Kayıt dışa aktarılamadı. Tekrar dene.',
    // 用途：导出弹窗下载失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: 'Kayıt indirilemedi. Kopyalamayı dene.',
    // 用途：导出弹窗复制失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: 'Kayıt kopyalanamadı. İndirmeyi dene.',
    // 用途：导出弹窗下载成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloaded: 'Tarayıcıya indirme isteği gönderildi.',
    // 用途：导出弹窗复制成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copied: 'Kayıt kopyalandı.',
    // 用途：导出弹窗卡片行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    version: 'Kayıt Sürümü',
    // 用途：导出弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    hint: 'Kaydı saklamak veya taşımak için indir ya da kopyala.',
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    download: 'Kaydı İndir',
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    copy: 'Kaydı Kopyala',
  },
  saveReplace: {
    // 用途：导入确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importing: 'Kayıt içe aktarılıyor…',
    // 用途：清除确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearing: 'Kayıt siliniyor…',
    // 用途：导入失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: 'İçe aktarma başarısız. Mevcut kayıt korundu.',
    // 用途：清除失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: 'Kayıt silinemedi. Mevcut kayıt korundu.',
    // 用途：导入成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    imported: 'Kayıt içe aktarıldı',
    // 用途：清除成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    cleared: 'Kayıt silindi. Yeni çiftliğin hazır.',
  },
  saveImportConfirm: {
    // 用途：确认导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'İçe Aktarmayı Onayla',
    // 用途：确认导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    ready: 'Kayıt okundu. Özeti inceleyip onayla.',
    // 用途：确认导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    replaceNote: 'İçe aktarılan kayıt, mevcut kaydın yerini alır.',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    sourceVersion: 'Kaynak Sürümü',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    coins: 'Altın',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    researchPoints: 'İleri Araştırma Puanı',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    facilities: 'Toplam Tesis (Maden Dâhil)',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    unlocked: 'Araştırılmış Ürünler',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    runs: 'Satılan Çiftlikler',
    // 用途：确认导入弹窗灰色注释（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    offlineNote: 'Dışa aktarımdan sonraki çevrimdışı hasat hesaplanmaz.',
    // 用途：确认导入按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: 'İçe Aktar',
  },
  saveImport: {
    // 用途：导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'Kaydı İçe Aktar',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    checking: 'Kayıt sürümü ve veri denetleniyor…',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readOk: 'Kayıt okundu. Onay panelindeki özeti incele.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    unreadable: 'Kayıt okunamadı. Dosya tam ve biçim ile ortam uyumlu olmalı.',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    capturing: 'Kayıt dosyası seçiliyor ve okunuyor…',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingClipboard: 'Pano okunuyor…',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingFile: 'Kayıt dosyası okunuyor…',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: 'Kayıt okunamadı. Metni yapıştır veya dosyayı sürükle.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 4 行
    noFile: 'Dosya alınamadı. Seçim iptal edilmiş ya da izin kısıtlı olabilir. Kayıt metnini yapıştır veya buraya JSON dosyası sürükle.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    noContent: 'Kayıt içeriği yok. Dosyayı yeniden seç, kayıt metnini yapıştır veya buraya JSON dosyası sürükle.',
    // 用途：导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: 'Kayıt dosyasını seç. Okununca bir özet gösterilir.',
    // 用途：导入弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    currentVersion: 'Mevcut Sürüm',
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    matchHint: 'Oyun biçimi ve ortamıyla uyumlu kayıt seç.',
    // 用途：导入弹窗灰色说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    pasteHint: 'Kayıt metnini yapıştırabilir veya buraya JSON dosyası sürükleyebilirsin.',
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    summaryHint: 'Özet gösterilir. Kaydın onaydan sonra değiştirilir.',
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    chooseFile: 'Dosya Seç',
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    readClipboard: 'Panoyu Oku',
  },
  saveClear: {
    // 用途：清除确认弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'Kaydı Silmeyi Onayla',
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: 'Yeni bir çiftlikle baştan başlayacaksın.',
    // 用途：清除确认卡片标题栏（卡片内约 256px，16px 字）｜上限：全角 16／半角 29
    heading: 'Baştan Başla',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    coins: 'Altın, stok ve tüm tesisler',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    research: 'Türler, tarifler, kalite ve kalıcı teknoloji',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    progress: 'Görev ilerlemesi, kayıt ve çiftlik satış sayısı',
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFirst: 'İlerlemeyi saklamak için önce kaydı dışa aktar.',
    // 用途：清除确认按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    confirm: 'Kaydı Sil',
  },
  farmSale: {
    // 用途：出售庄园预览与确认的开局产线标题（约 272px，16px 字）｜上限：全角 17／半角 30
    openingLines: 'Yeni turdaki ilk hatlar',
    // 用途：出售庄园确认弹窗内的在途提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionActive: "Satış, süren seferi sona erdirir.",
    // 用途：出售庄园确认弹窗内的待领提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionReady: "Satışta alınmamış sefer ödülleri kaybolur.",
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Bu Çiftliğin Üretim Değeri',
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    multiplier: 'Sonraki Üretim Çarpanı',
    // 用途：出售庄园居中余额标签（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    reward: 'Tahmini İleri Araştırma Puanı',
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    newRunBase: 'Başlangıçta {coins} altın',
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    firstBonus: 'İlk devir ödülü {coins} altın (bir kez)',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    keep: 'Korunur',
    // 用途：「保留」清单条目（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    keepItems: 'Araştırılmış ürünler, kalite, Araştırma Puanı, iyileştirmeler, görev ilerlemesi',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    clear: 'Silinir',
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearFacilities: 'Tarla, ağıl, balık havuzu ve maden',
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearStock: 'Stok ve altın',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    reset: 'İşlemehane ve Atölye Sıfırlanır',
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetSlots: 'İlk seviyede boş tezgâhlar',
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetRecipes: 'Tarifler, öncelikler ve bitmemiş partiler silinir',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    newRun: 'Yeni Çiftlik',
    // 用途：出售按钮新手锁定原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    guideLock: 'Önce başlangıç görevlerini tamamla',
    // 用途：出售庄园页主按钮（约 248px，16px 字）｜上限：全角 15／半角 28
    sell: 'Çiftliği Sat',
    // 用途：确认出售庄园弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    confirmTitle: 'Çiftlik Satışını Onayla',
    // 用途：确认弹窗零点提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    zeroReward: 'Bu satıştan 0 İleri Araştırma Puanı alırsın.',
    // 用途：确认弹窗数据变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    revised: 'Kayıt veya tahmini puan değişti. Yeniden onayla.',
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    keepPlaying: 'İşletmeye Devam Et',
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: 'Satışı Onayla',
  },
  statistics: {
    tabs: {
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      now: 'Şimdi',
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      total: 'Toplam',
    },
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Satış Öncesi Üretim Değeri',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    revenue: 'Bu Çiftliğin Geliri',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    warehouseRevenue: 'Depo Satış Geliri',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    merchantRevenue: 'Tüccar Satış Geliri',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    orderRevenue: 'Sipariş Geliri',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    shopRevenue: 'Ticaret Geliri',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    inventoryValue: 'Stok Değeri',
    // 用途：统计订单卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
    orders: 'Siparişler',
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderQuota: 'Bugünkü kota {used} / {limit} · Değişen {replaced} / {replaceLimit}',
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderStates: 'Açık {offered} · Stok bekleyen {preparing} · Hazır {ready}',
    // 用途：统计生产线卡灰字（料坊外），参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineState: 'Üretimde {active} · Atama bekleyen {empty}',
    // 用途：统计料坊、工房卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineStateBlocked: 'Üretimde {active} · Atama bekleyen {empty} · Malzeme eksik {blocked}',
    lines: {
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      C: 'Tarla',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      L: 'Hayvancılık',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      F: 'Balıkçılık',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      M: 'Maden',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      I: 'İşlemehane',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      P: 'Atölye',
    },
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeValue: 'Toplam Üretim Değeri',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    producedCount: 'Üretilen Adet',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeRevenue: 'Toplam Gelir',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    soldCount: 'Satılan Adet',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    ordersCompleted: 'Tamamlanan Siparişler',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeOrderRevenue: 'Toplam Sipariş Geliri',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeShopRevenue: 'Toplam Ticaret Geliri',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    runs: 'Çiftlik Satış Sayısı',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    researched: 'Araştırılan Ürünler',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    qualityDraws: 'Kalite Artışı Sayısı',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    techLevels: 'Kalıcı Teknoloji Seviyesi',
  },
  saleHistory: {
    // 用途：出售庄园历史空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: 'Satış kaydı yok.',
    // 用途：出售记录卡标题，{run} 为已格式化次数（卡片内约 272px，18px 字）｜上限：全角 15／半角 27
    title: '{run}. Satış',
    // 用途：出售记录卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Satış Sırasındaki Üretim Değeri',
  },
};
