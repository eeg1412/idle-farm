// 标准德语（de-DE），适用于所有德语用户。
// 设置页（声音、存档导入导出与清除）、出售庄园、统计与出售庄园历史。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 288px，卡片内容宽约 272px，弹窗内容宽约 280px，
// 弹窗标题区约 188px（26px 字）。全角 = 宽 ÷ 字号，半角 = 宽 ÷（字号 × 0.55），均向下取整。
export default {
  units: {
    // 用途：金额数值后缀（仓库单价、统计金额、出售弹窗），{amount} 为已格式化数字｜上限：全角 8／半角 15
    coins: '{amount} Goldmünzen',
    // 用途：件数数值后缀（图鉴每批产出、留存库存提示），{count} 为已格式化数字｜上限：全角 8／半角 15
    pieces: '{count} Stk.',
    // 用途：等级数值后缀（仓库品质、图鉴商品等级徽章），{level} 为已格式化数字｜上限：全角 6／半角 11
    level: 'Stufe {level}',
    // 用途：次数数值后缀（今日剩余重置、已出售庄园），{count} 为已格式化数字｜上限：全角 8／半角 15
    times: '{count}×',
    // 用途：倍率数值（出售庄园后续生产评估倍率），{value} 为已格式化数字｜上限：全角 8／半角 15
    multiplier: '×{value}',
  },
  duration: {
    // 用途：时长（60 分钟以上，整小时），供图鉴、订单、研究、工位共用（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hours: '{hours} Std.',
    // 用途：时长（60 分钟以上，含分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hoursMinutes: '{hours} Std. {minutes} Min.',
    // 用途：时长（不足 1 小时，整分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutes: '{minutes} Min.',
    // 用途：时长（不足 1 小时，含秒）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutesSeconds: '{minutes} Min. {seconds} Sek.',
    // 用途：时长（不足 1 分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    seconds: '{seconds} Sek.',
  },
  hub: {
    // 用途：经营入口「成就」卡片说明（约 200px，14px 字）｜上限：全角 14／半角 25
    achievements: "Offene und erreichte Ziele",
    // 用途：经营入口「角色管理」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    managers: 'Personal ansehen, beschenken und wechseln',
    // 用途：经营入口「统计」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    statistics: 'Ertrag, Einkommen und Fortschritt prüfen',
    // 用途：经营入口「出售庄园历史」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    saleHistory: 'Verkaufszeitpunkte und Produktionswerte prüfen',
    // 用途：经营入口「图鉴」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    catalog: 'Artikel, Rezepte und Quellen nachschlagen',
    // 用途：经营入口「出售庄园」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    farmSale: 'Verkaufserlös und nächsten Durchlauf ansehen',
  },
  filters: {
    type: {
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      raw: 'Rohstoffe',
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      intermediate: 'Zwischenprodukte',
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      product: 'Waren',
    },
  },
  warehouse: {
    // 用途：仓库页按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    chart: 'Ertrags- und Verbrauchsdiagramm',
    // 用途：仓库页按钮（两等分，约 141px，16px 字）；市场行情弹窗标题（约 188px，26px 字）｜上限：全角 5／半角 10
    market: 'Marktpreise',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）；批量管理弹窗标题｜上限：全角 5／半角 10
    batch: 'Sammelverwaltung',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    shrink: 'Verkleinern',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    enlarge: 'Vergrößern',
    // 用途：「缩小」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyCompact: 'Kleine Ansicht bereits aktiv',
    // 用途：「放大」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyLarge: 'Große Ansicht bereits aktiv',
    // 用途：出售、批量管理等按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    noStock: 'Das Lager ist noch leer',
    // 用途：仓库无库存时的居中提示（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyStock: 'Bestand 0',
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goFields: 'Zu den Feldern',
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goWorkshop: 'Zur Verarbeitung',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    inventory: 'Bestand',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    quality: 'Qualität',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    unitPrice: 'Stückpreis',
    // 用途：仓库卡片按钮（卡片内两等分，约 132px，16px 字）｜上限：全角 8／半角 15
    details: 'Details',
    // 用途：仓库卡片按钮（两等分，约 132px，16px 字）；物品详情底栏下行右侧金色按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
    sell: 'Verkaufen',
    orderTags: {
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      product: 'Auftragsware',
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      material: 'Auftragsmaterial',
    },
    sale: {
      // 用途：单品出售弹窗标题，{name} 为物品名（约 188px，26px 字）｜上限：全角 7／半角 13
      title: '{name} verkaufen',
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      inventory: 'Lagerbestand',
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      unitPrice: 'Stückpreis',
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      count: 'Verkaufsmenge',
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      gain: 'Voraussichtlicher Erlös',
      // 用途：出售弹窗提示，{count} 为已格式化件数（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      reserveUse: 'Dabei werden {count} Stück aus dem Mindestbestand verkauft.',
      // 用途：出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      remaining: 'Restbestand',
      // 用途：出售与批量出售价格变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      revised: 'Preis oder Mindestbestand geändert. Bitte erneut bestätigen.',
      // 用途：出售与批量出售确认按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      confirm: 'Verkauf bestätigen',
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      pickAmount: 'Wähle erst eine Menge.',
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      tooSmall: 'Der Anteil ergibt kein ganzes Stück',
    },
    batchSale: {
      // 用途：批量管理与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      selected: 'Artikel gewählt',
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      order: 'Für Aufträge',
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      nonOrder: 'Ohne Aufträge',
      // 用途：批量管理「涨价」勾选按钮，与订单筛选同一行最右，可与订单筛选叠加（四等分，约 68px，含勾选框后文字约 45px，16px 字）｜上限：全角 3／半角 6
      rising: 'Steigend',
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      selectAll: 'Alle wählen',
      // 用途：「全选」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      allSelected: 'Alles bereits gewählt',
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      clearSelection: 'Auswahl aufheben',
      // 用途：「取消选择」「批量出售」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      nothingSelected: 'Wähle zuerst Artikel zum Verkauf.',
      // 用途：批量管理格子说明，三行，参数为已格式化数字（格宽约 88px，12px 字）｜上限：每行全角 7／半角 13，最多 3 行
      gridDetail: 'Bestand {count} Stk.\nStückpreis {price}\nGesamtpreis {total}',
      // 用途：批量管理无可售库存提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: 'Keine verkäuflichen Artikel im Filter.',
      // 用途：批量管理底部按钮与批量出售弹窗标题（按钮约 280px，16px 字；标题约 188px，26px 字）｜上限：全角 7／半角 13
      sell: 'Auswahl verkaufen',
    },
    reserve: {
      // 用途：留存数量弹窗标题（约 188px，26px 字）；物品详情浅色小卡第二行行名，与数值同行（卡内宽约 264px，行名区约 139px，15px 字）；物品详情底栏下行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
      title: 'Mindestbestand',
      // 用途：留存数量弹窗说明，右侧附「？」按钮（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      hint: 'Werkstätten nutzen nur den Überschuss; Verkauf und Aufträge frei.',
      help: {
        // 用途：留存数量弹窗「？」由当前页面管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
        female: '100 Weizen als Reserve? Wir verarbeiten nur den Rest. Verkauf und Lieferung bleiben frei. Zum Aufheben 0 und 「Speichern」.',
        // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Du kannst weiter verkaufen und liefern. Bei 100 Weizen Reserve verarbeiten wir nur den Rest. Zum Aufheben 0 und 「Speichern」.',
      },
      // 用途：留存数量弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      inventory: 'Lagerbestand',
      // 用途：留存数量弹窗数字上方标题（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      amount: 'Mindestbestand',
      // 用途：留存数量未输入时的占位（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      placeholder: 'Mindestbestand eingeben',
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      clear: 'Leeren',
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      delete: 'Löschen',
      // 用途：留存数量保存按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      save: 'Speichern',
      // 用途：「保存」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      needDigits: 'Gib zuerst eine Menge ein.',
    },
    detail: {
      // 用途：物品详情统计格左格标题，左侧附物品图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      inventory: 'Bestand',
      // 用途：物品详情浅色小卡第一行行名，与等级数值同行（卡内宽约 264px，行名区约 139px，15px 字）｜上限：全角 9／半角 16
      quality: 'Qualitätsstufe',
      // 用途：物品详情统计格右格标题，左侧附金币图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      unitPrice: 'Stückpreis',
      // 用途：物品详情底栏上行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      goProduction: 'Zur Produktion',
      // 用途：物品详情底栏上行右侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      chain: 'Produktionskette',
    },
    hourly: {
      // 用途：产出图表弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
      title: 'Ertrag und Verbrauch je Stunde',
      // 用途：产出图表采样进度条说明（弹窗宽约 280px，14px 字）｜上限：全角 20／半角 36
      sampleEvery: 'Aktualisiert alle 3 Sekunden',
      // 用途：产出图表空状态（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: 'Noch keine Produktion eingeplant.',
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      starved: 'Material fehlt',
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      short: 'Zu wenig',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      produced: 'Ertrag',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      consumed: 'Verbrauch',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      net: 'Nettoänderung',
    },
    marketDetail: {
      tabs: {
        // 用途：市场行情弹窗列表上方页签（两枚并排，每枚文字区约 130px，15px 字）｜上限：全角 8／半角 15
        rising: "Steigend",
        // 用途：同上｜上限：全角 8／半角 15
        falling: "Fallend",
      },
      // 用途：市场行情无涨跌时的空状态（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      noChange: 'Keine Preisänderungen',
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      today: 'Tagespreise · {day}',
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      tomorrow: 'Prognose für morgen · {day}',
      // 用途：市场行情行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      resetsLeft: 'Verbleibende Preiswechsel heute',
      // 用途：市场行情按钮（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      reset: 'Tagespreise neu auslosen',
      // 用途：重置按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      noResets: 'Heutiges Wechselkontingent verbraucht',
    },
  },
  catalog: {
    // 用途：图鉴页顶部计数标签（行内约 140px，16px 字）｜上限：全角 8／半角 15
    unlocked: 'Freigeschaltet',
    // 用途：图鉴筛选无结果的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: 'Keine Artikel in dieser Kategorie.',
    // 用途：图鉴格子未解锁说明（格宽约 88px，13px 字）｜上限：全角 6／半角 12
    locked: 'Gesperrt',
    // 用途：图鉴详情树种标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    treeSpecies: 'Baumart',
    // 用途：图鉴详情养殖对象标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    farmedSubject: 'Zuchtart',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    basePrice: 'Grundpreis',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    baseDuration: 'Grunddauer',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    batchOutput: 'Ertrag je Charge',
    // 用途：图鉴详情原料卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    obtain: 'Quelle',
    obtainBy: {
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      C: 'Ernte vom Feld',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      L: 'Ertrag aus dem Stall',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      F: 'Zucht im Fischteich',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      M: 'Abbau im Bergwerk',
    },
    // 用途：图鉴详情配方卡标题（卡片宽约 272px 的左半，18px 字）｜上限：全角 7／半角 13
    materials: 'Rezeptmaterial',
    // 用途：配方卡标题右侧说明，参数为已格式化数字（约 130px，14px 字）｜上限：全角 9／半角 16
    materialsAside: '{kinds} Arten · {count} Stk.',
    // 用途：图鉴详情与仓库物品详情的可售商店标签行名（左列约 80px，16px 字）｜上限：全角 5／半角 10
    sellableShops: 'Verkauf in',
  },
  achievements: {
    tabs: {
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Offen",
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      done: "Erreicht",
    },
    // 用途：成就页达成数与总数（约 190px，16px 字）｜上限：全角 11／半角 21
    summary: "Erreicht {count} / {total}",
    // 用途：成就页未达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: "Alle Erfolge erreicht.",
    // 用途：成就页已达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: "Noch keine Erfolge erreicht.",
    // 用途：成就卡达成时间（约 180px，15px 字，{time} 为 16 个半角字符）｜上限：全角 18／半角 32
    achievedAt: "Erreicht am {time}",
    // 用途：成就卡禁用按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    achieved: "Erreicht",
    // 用途：成就卡禁用按钮浮动提示（约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyAchieved: "Erfolg schon erreicht",
  },
  tasks: {
    // 用途：任务页今日任务区标题（约 128px，16px 字）｜上限：全角 8／半角 14
    dailyTitle: "Tagesaufgaben",
    // 用途：今日任务右侧刷新倒计时（约 135px，15px 字）｜上限：全角 9／半角 16
    dailyRefresh: "Neu in {time}",
    tabs: {
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Aktuell",
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      done: 'Erledigt',
    },
    // 用途：任务页顶部待领胶囊标题，{count} 为已格式化数字（标题区约 190px，16px 字）｜上限：全角 11／半角 21
    pendingCapsules: 'Zeitkapseln zum Abholen: {count}',
    // 用途：任务页顶部领取按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    claim: 'Abholen',
    // 用途：已完成页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: 'Noch keine Aufgaben erledigt.',
    // 用途：当前页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: 'Alle Aufgaben erledigt.',
    // 用途：任务奖励行的产值门槛，{value} 为已格式化数字（任务卡文字区约 175px，15px 字）｜上限：全角 11／半角 21
    gate: 'Erfordert Produktionswert {value}',
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    completed: 'Erledigt',
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goSell: 'Zum Verkauf',
    // 用途：任务卡按钮，{place} 为页面或页签名（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goTo: '{place} öffnen',
    // 用途：任务卡「前往」按钮中畜牧页签的地点名，代入 goTo 的 {place}｜上限：全角 3／半角 6
    livestockPlace: 'Stall',
    // 用途：已完成任务按钮的禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyDone: 'Diese Aufgabe ist bereits erledigt',
  },
  settings: {
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    sound: 'Ton',
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    music: 'Musik',
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    soundEffects: 'Toneffekte',
    // 用途：声音区块静音开关文字（右栏约 85px 减开关，15px 字）｜上限：全角 2／半角 3
    mute: 'Stumm',
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    saves: 'Spielstände',
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导出弹窗标题｜上限：全角 5／半角 9
    export: 'Spielstand exportieren',
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导入弹窗标题｜上限：全角 5／半角 9
    import: 'Spielstand importieren',
    // 用途：存档管理整行按钮（区块内约 264px，16px 字）｜上限：全角 16／半角 30
    clear: 'Spielstand zurücksetzen',
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    display: 'Grafik',
    // 用途：画面区块「画质」行名，与当前档位同行（行名区约 136px，16px 字，超宽与当前档位一起缩字号）｜上限：全角 8／半角 15
    quality: 'Qualität',
    qualityTier: {
      // 用途：画面区块画质四选一按钮（区块内四等分，约 64px，15px 字）；auto 以外三档也代入 qualityCurrent 的 {tier}｜上限：全角 3／半角 6
      auto: 'Auto',
      // 用途：同 auto｜上限：全角 3／半角 6
      high: 'Hoch',
      // 用途：同 auto｜上限：全角 3／半角 6
      medium: 'Mittel',
      // 用途：同 auto｜上限：全角 3／半角 6
      low: 'Niedrig',
    },
    // 用途：画质为自动时「画质」行右侧的实际档位，{tier} 为 qualityTier 的高／中／低（值区约 120px，16px 字）｜上限：全角 7／半角 13（含 {tier}）
    qualityCurrent: 'Aktuell: {tier}',
    // 用途：画质为自动且检测进行中时「画质」行右侧的状态（值区约 120px，16px 字）｜上限：全角 7／半角 13
    detecting: 'Wird erkannt',
    // 用途：画面区块省电模式开关行名（开关左侧约 212px，15px 字，单行）｜上限：全角 14／半角 25
    powerSaving: 'Energiesparmodus',
    // 用途：设置页画面区块性能监控开关行名（开关左侧约 212px，15px 字）｜上限：全角 14／半角 25
    performanceMonitor: 'Leistungsanzeige',
    performance: {
      // 用途：性能监控面板主循环、三维画面与界面帧率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      fps: 'FPS Loop/3D/UI',
      // 用途：性能监控面板帧耗时平均值、P95 与峰值标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      frameMs: 'ms Ø/P95/Max',
      // 用途：性能监控面板超过 {ms} 毫秒的慢帧数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      slow: 'Langsam >{ms} ms',
      // 用途：性能监控面板三维画面 CPU 与 GPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapTime: '3D CPU/GPU ms',
      // 用途：性能监控面板界面 CPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiTime: 'UI CPU ms',
      // 用途：性能监控面板三维画面绘制调用与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      draws: '3D Aufrufe/Tris',
      // 用途：性能监控面板三维画面点与线段数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      primitives: '3D Punkte/Lin.',
      // 用途：性能监控面板三维几何体、纹理与着色器程序数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      resources: '3D Geo/Tex/Prog',
      // 用途：性能监控面板界面批次与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      batches: 'UI Batches/Tris',
      // 用途：性能监控面板界面本帧纹理数与总数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      textures: 'UI Tex Bild/Σ',
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      shadows: 'Schatten/ms/Stf.',
      // 用途：性能监控面板三维画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapSize: '3D Fläche px',
      // 用途：性能监控面板界面画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiSize: 'UI Fläche px',
      // 用途：性能监控面板设备像素比与界面倍率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      ratio: 'DPR/UI-Faktor',
      // 用途：性能监控面板JS 堆已用量、总量与上限标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      heap: 'JS Ist/Σ/Max MiB',
      // 用途：性能监控面板逻辑核心数与设备内存标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      hardware: 'Threads/RAM GiB',
      // 用途：性能监控面板手动画质模式片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      manual: 'Manuell',
      // 用途：性能监控面板省电模式已开启片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOn: 'Eco an',
      // 用途：性能监控面板省电模式已关闭片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOff: 'Eco aus',
      // 用途：性能监控面板主循环限帧值 {fps}片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      capped: 'Max {fps}',
      // 用途：性能监控面板主循环不限帧片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      uncapped: 'Kein Cap',
      // 用途：性能监控面板画质模式、档位、省电与主循环限帧状态（值区约 170px，12px 字）｜上限：全角 14／半角 25
      qualityValue: '{mode}·{tier}  {power}  {limit}',
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置（值区宽 116px，12px 字）｜上限：全角 9／半角 17
      shadowValue: '{size} / {ms} ms / {steps}',
    },
    // 用途：画面区块显卡偏好行名（整行约 264px，16px 字）｜上限：全角 16／半角 30
    gpu: 'Grafikkarte',
    gpuPreference: {
      // 用途：画面区块显卡二选一按钮（区块内二等分，约 131px，15px 字）｜上限：全角 8／半角 14
      highPerformance: 'Hohe Leistung',
      // 用途：同 highPerformance｜上限：全角 8／半角 14
      lowPower: 'Stromsparend',
    },
    // 用途：画质为自动时画面区块底部整行按钮（区块内约 264px，18px 字）｜上限：全角 14／半角 25
    redetect: 'Erneut erkennen',
  },
  saveExport: {
    // 用途：导出失败浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    failed: 'Export fehlgeschlagen. Versuche es erneut.',
    // 用途：导出弹窗下载失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: 'Download fehlgeschlagen. Kopiere den Spielstand.',
    // 用途：导出弹窗复制失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: 'Kopieren fehlgeschlagen. Lade den Spielstand herunter.',
    // 用途：导出弹窗下载成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloaded: 'Download an Browser übergeben.',
    // 用途：导出弹窗复制成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copied: 'Spielstand kopiert.',
    // 用途：导出弹窗卡片行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    version: 'Spielstandversion',
    // 用途：导出弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    hint: 'Lade die Spielstanddatei herunter oder kopiere den Text zum Sichern und Übertragen.',
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    download: 'Spielstand herunterladen',
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    copy: 'Spielstand kopieren',
  },
  saveReplace: {
    // 用途：导入确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importing: 'Spielstand wird importiert …',
    // 用途：清除确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearing: 'Spielstand wird zurückgesetzt …',
    // 用途：导入失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: 'Import fehlgeschlagen. Dein Spielstand ist erhalten.',
    // 用途：清除失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: 'Zurücksetzen fehlgeschlagen. Dein Spielstand ist erhalten.',
    // 用途：导入成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    imported: 'Spielstand importiert',
    // 用途：清除成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    cleared: 'Spielstand gelöscht. Neues Gut bereit.',
  },
  saveImportConfirm: {
    // 用途：确认导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'Import bestätigen',
    // 用途：确认导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    ready: 'Spielstand gelesen. Prüfe die Übersicht und bestätige den Import.',
    // 用途：确认导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    replaceNote: 'Der Import ersetzt deinen gesamten Spielstand.',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    sourceVersion: 'Version der Importdatei',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    coins: 'Goldmünzen',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    researchPoints: 'Premium-Forschungspunkte',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    facilities: 'Anlagen gesamt inkl. Bergwerke',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    unlocked: 'Erforschte Artikel',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    runs: 'Verkaufte Güter',
    // 用途：确认导入弹窗灰色注释（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    offlineNote: 'Offline-Erträge nach dem Export werden nicht nachberechnet.',
    // 用途：确认导入按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: 'Importieren',
  },
  saveImport: {
    // 用途：导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'Spielstand importieren',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    checking: 'Version und Daten werden geprüft …',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readOk: 'Spielstand gelesen. Prüfe die Übersicht im Bestätigungsfenster.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    unreadable: 'Spielstand unlesbar. Prüfe Datei, Format und Version.',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    capturing: 'Spielstanddatei wird ausgewählt und gelesen …',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingClipboard: 'Zwischenablage wird gelesen …',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingFile: 'Spielstanddatei wird gelesen …',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: 'Datei unlesbar. Füge den Spielstand ein oder ziehe die Datei hierher.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 4 行
    noFile: 'Keine Datei erhalten. Füge den Spielstand ein oder ziehe die JSON-Datei hierher.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    noContent: 'Keine Daten gelesen. Wähle erneut, füge den Text ein oder ziehe die JSON-Datei hierher.',
    // 用途：导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: 'Wähle eine Spielstanddatei. Danach siehst du die Übersicht.',
    // 用途：导入弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    currentVersion: 'Aktuelle Version',
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    matchHint: 'Wähle einen zur Spielversion passenden Spielstand.',
    // 用途：导入弹窗灰色说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    pasteHint: 'Du kannst den Spielstand auch einfügen oder eine JSON-Datei hierher ziehen.',
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    summaryHint: 'Prüfe die Übersicht. Erst danach bestätigst du das Ersetzen.',
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    chooseFile: 'Datei wählen',
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    readClipboard: 'Zwischenablage lesen',
  },
  saveClear: {
    // 用途：清除确认弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'Zurücksetzen bestätigen',
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: 'Du beginnst mit einem neuen Gut.',
    // 用途：清除确认卡片标题栏（卡片内约 256px，16px 字）｜上限：全角 16／半角 29
    heading: 'Alles neu beginnen',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    coins: 'Goldmünzen, Vorräte und alle Anlagen',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    research: 'Sorten, Rezepte, Qualität und dauerhafte Technik',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    progress: 'Aufgabenfortschritt, Betriebsstatistik und Gutverkäufe',
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFirst: 'Exportiere den Spielstand, um deinen Fortschritt zu behalten.',
    // 用途：清除确认按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    confirm: 'Jetzt zurücksetzen',
  },
  farmSale: {
    // 用途：出售庄园预览与确认的开局产线标题（约 272px，16px 字）｜上限：全角 17／半角 30
    openingLines: 'Startlinien im nächsten Lauf',
    // 用途：出售庄园确认弹窗内的在途提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionActive: "Der Verkauf beendet die laufende Expedition.",
    // 用途：出售庄园确认弹窗内的待领提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionReady: "Beim Verkauf verfallen offene Expeditionsbelohnungen.",
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Produktionswert dieses Durchlaufs',
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    multiplier: 'Faktor für künftige Produktionsbewertung',
    // 用途：出售庄园居中余额标签（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    reward: 'Voraussichtliche Premium-Forschungspunkte',
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    newRunBase: '{coins} Goldmünzen Startkapital',
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    firstBonus: 'Erster Verkauf: einmaliger Bonus von {coins} Goldmünzen',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    keep: 'Bleibt erhalten',
    // 用途：「保留」清单条目（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    keepItems: 'Erforschte Artikel, Qualität, Forschungspunkte, Verbesserungen und Aufgabenfortschritt',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    clear: 'Wird geleert',
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearFacilities: 'Felder, Ställe, Fischteiche und Bergwerke',
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearStock: 'Vorräte und Goldmünzen',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    reset: 'Verarbeitung und Fertigung werden zurückgesetzt',
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetSlots: 'Leere Plätze auf Grundstufe',
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetRecipes: 'Rezepte, Prioritäten und laufende Chargen werden entfernt',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    newRun: 'Neuer Durchlauf',
    // 用途：出售按钮新手锁定原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    guideLock: 'Nach den Einstiegsaufgaben kannst du dein Gut verkaufen',
    // 用途：出售庄园页主按钮（约 248px，16px 字）｜上限：全角 15／半角 28
    sell: 'Gut verkaufen',
    // 用途：确认出售庄园弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    confirmTitle: 'Gutverkauf bestätigen',
    // 用途：确认弹窗零点提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    zeroReward: 'Dieser Verkauf bringt keine Premium-Forschungspunkte.',
    // 用途：确认弹窗数据变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    revised: 'Spielstand oder Punktevorschau geändert. Bestätige erneut.',
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    keepPlaying: 'Weiterspielen',
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: 'Verkauf bestätigen',
  },
  statistics: {
    tabs: {
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      now: 'Aktuell',
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      total: 'Gesamt',
    },
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Produktionswert vor dem Verkauf',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    revenue: 'Einkommen dieses Durchlaufs',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    warehouseRevenue: 'Erlös aus Lagerverkäufen',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    merchantRevenue: 'Erlös vom Wanderhändler',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    orderRevenue: 'Auftragserlös',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    shopRevenue: 'Handelserlös (Lauf)',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    inventoryValue: 'Lagerwert',
    // 用途：统计订单卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
    orders: 'Aufträge',
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderQuota: 'Kontingent heute {used} / {limit} · Wechsel heute {replaced} / {replaceLimit}',
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderStates: 'Offen {offered} · In Vorbereitung {preparing} · Lieferbereit {ready}',
    // 用途：统计生产线卡灰字（料坊外），参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineState: 'Aktiv {active} · Frei {empty}',
    // 用途：统计料坊、工房卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineStateBlocked: 'Aktiv {active} · Frei {empty} · Material fehlt {blocked}',
    lines: {
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      C: 'Felder',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      L: 'Tierhaltung',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      F: 'Fischteiche',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      M: 'Bergwerke',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      I: 'Verarbeitung',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      P: 'Fertigung',
    },
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeValue: 'Produktionswert gesamt',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    producedCount: 'Produzierte Stückzahl',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeRevenue: 'Einkommen gesamt',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    soldCount: 'Verkaufte Stückzahl',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    ordersCompleted: 'Erledigte Aufträge gesamt',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeOrderRevenue: 'Auftragserlös gesamt',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeShopRevenue: 'Handelserlös gesamt',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    runs: 'Anzahl Gutverkäufe',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    researched: 'Erforschte Artikel',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    qualityDraws: 'Qualitätsverbesserungen',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    techLevels: 'Dauerhafte Technikstufen',
  },
  saleHistory: {
    // 用途：出售庄园历史空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: 'Noch keine Gutverkäufe.',
    // 用途：出售记录卡标题，{run} 为已格式化次数（卡片内约 272px，18px 字）｜上限：全角 15／半角 27
    title: 'Verkauf Nr. {run}',
    // 用途：出售记录卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Produktionswert beim Verkauf',
  },
};
