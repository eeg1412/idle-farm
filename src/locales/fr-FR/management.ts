// 法国标准法语，覆盖 fr。
// 经营分类词条：经营入口页、仓库（出售、批量管理、留存数量、产出图表、市场行情）、图鉴、任务页、
// 设置页（声音、存档导入导出与清除）、出售庄园、统计与出售庄园历史。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 288px，卡片内容宽约 272px，弹窗内容宽约 280px，
// 弹窗标题区约 188px（26px 字）。全角 = 宽 ÷ 字号，半角 = 宽 ÷（字号 × 0.55），均向下取整。
export default {
  units: {
    // 用途：金额数值后缀（仓库单价、统计金额、出售弹窗），{amount} 为已格式化数字｜上限：全角 8／半角 15
    coins: "{amount} pièces d’or",
    // 用途：件数数值后缀（图鉴每批产出、留存库存提示），{count} 为已格式化数字｜上限：全角 8／半角 15
    pieces: "{count} u.",
    // 用途：等级数值后缀（仓库品质、图鉴商品等级徽章），{level} 为已格式化数字｜上限：全角 6／半角 11
    level: "Niv. {level}",
    // 用途：次数数值后缀（今日剩余重置、已出售庄园），{count} 为已格式化数字｜上限：全角 8／半角 15
    times: "{count} fois",
    // 用途：倍率数值（出售庄园后续生产评估倍率），{value} 为已格式化数字｜上限：全角 8／半角 15
    multiplier: "×{value}",
  },
  duration: {
    // 用途：时长（60 分钟以上，整小时），供图鉴、订单、研究、工位共用（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hours: "{hours} h",
    // 用途：时长（60 分钟以上，含分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hoursMinutes: "{hours} h {minutes} min",
    // 用途：时长（不足 1 小时，整分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutes: "{minutes} min",
    // 用途：时长（不足 1 小时，含秒）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutesSeconds: "{minutes} min {seconds} s",
    // 用途：时长（不足 1 分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    seconds: "{seconds} s",
  },
  hub: {
    // 用途：经营入口「成就」卡片说明（约 200px，14px 字）｜上限：全角 14／半角 25
    achievements: "Succès obtenus et à venir",
    // 用途：经营入口「角色管理」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    managers: "Voir le personnel, offrir et changer de personnage",
    // 用途：经营入口「统计」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    statistics: "Consulter la production, les recettes et la progression",
    // 用途：经营入口「出售庄园历史」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    saleHistory: "Consulter la date et la valeur des ventes du manoir",
    // 用途：经营入口「图鉴」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    catalog: "Consulter les articles, leurs recettes et leurs sources",
    // 用途：经营入口「出售庄园」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    farmSale: "Voir le gain et la configuration du prochain manoir",
  },
  filters: {
    type: {
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      raw: "Matières premières",
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      intermediate: "Intermédiaires",
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      product: "Produits finis",
    },
  },
  warehouse: {
    // 用途：仓库页按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    chart: "Graphiques de production et de consommation",
    // 用途：仓库页按钮（两等分，约 141px，16px 字）；市场行情弹窗标题（约 188px，26px 字）｜上限：全角 5／半角 10
    market: "Cours du marché",
    // 用途：仓库页按钮（三等分，约 92px，16px 字）；批量管理弹窗标题｜上限：全角 5／半角 10
    batch: "Gestion en lot",
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    shrink: "Réduire",
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    enlarge: "Agrandir",
    // 用途：「缩小」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyCompact: "Zoom minimal atteint",
    // 用途：「放大」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyLarge: "Zoom maximal atteint",
    // 用途：出售、批量管理等按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    noStock: "Entrepôt vide",
    // 用途：仓库无库存时的居中提示（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyStock: "Stock : 0",
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goFields: "Voir les Champs",
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goWorkshop: "Voir la Préparation",
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    inventory: "Stock",
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    quality: "Qualité",
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    unitPrice: "Prix unitaire",
    // 用途：仓库卡片按钮（卡片内两等分，约 132px，16px 字）｜上限：全角 8／半角 15
    details: "Détails",
    // 用途：仓库卡片按钮（两等分，约 132px，16px 字）；物品详情底栏下行右侧金色按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
    sell: "Vendre",
    orderTags: {
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      product: "Produit de commande",
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      material: "Matière de commande",
    },
    sale: {
      // 用途：单品出售弹窗标题，{name} 为物品名（约 188px，26px 字）｜上限：全角 7／半角 13
      title: "Vendre · {name}",
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      inventory: "Stock actuel",
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      unitPrice: "Prix unitaire",
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      count: "Quantité à vendre",
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      gain: "Recette estimée",
      // 用途：出售弹窗提示，{count} 为已格式化件数（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      reserveUse: "Cette vente utilisera {count} unités du stock minimum.",
      // 用途：出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      remaining: "Stock après vente",
      // 用途：出售与批量出售价格变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      revised: "Prix ou stock minimum modifié. Vérifiez et confirmez.",
      // 用途：出售与批量出售确认按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      confirm: "Confirmer",
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      pickAmount: "Choisissez une quantité",
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      tooSmall: "Cette proportion fait moins d’une unité",
    },
    batchSale: {
      // 用途：批量管理与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      selected: "Articles sélectionnés",
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      order: "Commandes",
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      nonOrder: "Hors commandes",
      // 用途：批量管理「涨价」勾选按钮，与订单筛选同一行最右，可与订单筛选叠加（四等分，约 68px，含勾选框后文字约 45px，16px 字）｜上限：全角 3／半角 6
      rising: 'Hausses',
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      selectAll: "Tout sélectionner",
      // 用途：「全选」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      allSelected: "Tout est déjà sélectionné",
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      clearSelection: "Désélectionner",
      // 用途：「取消选择」「批量出售」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      nothingSelected: "Sélectionnez les articles à vendre",
      // 用途：批量管理格子说明，三行，参数为已格式化数字（格宽约 88px，12px 字）｜上限：每行全角 7／半角 13，最多 3 行
      gridDetail: "Stock {count} u.\nPrix unitaire {price}\nTotal {total}",
      // 用途：批量管理无可售库存提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: "Aucun stock à vendre avec ce filtre.",
      // 用途：批量管理底部按钮与批量出售弹窗标题（按钮约 280px，16px 字；标题约 188px，26px 字）｜上限：全角 7／半角 13
      sell: "Vendre en lot",
    },
    reserve: {
      // 用途：留存数量弹窗标题（约 188px，26px 字）；物品详情浅色小卡第二行行名，与数值同行（卡内宽约 264px，行名区约 139px，15px 字）；物品详情底栏下行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
      title: "Stock minimum",
      // 用途：留存数量弹窗说明，右侧附「？」按钮（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      hint: "Seul le surplus part en atelier ; vente et livraison libres.",
      help: {
        // 用途：留存数量弹窗「？」由当前页面管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
        female: "Tu gardes 100 unités de blé ? Les Ateliers n’ont que le surplus. Vends et livre librement ! Pour annuler, 0 puis 「Enregistrer」.",
        // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
        male: "Vente et livraison restent libres. Garde 100 unités de blé, seul le surplus va aux Ateliers. Annule avec 0 puis 「Enregistrer」.",
      },
      // 用途：留存数量弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      inventory: "Stock actuel",
      // 用途：留存数量弹窗数字上方标题（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      amount: "Stock minimum",
      // 用途：留存数量未输入时的占位（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      placeholder: "Saisissez le stock minimum",
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      clear: "Vider",
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      delete: "Supprimer",
      // 用途：留存数量保存按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      save: "Enregistrer",
      // 用途：「保存」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      needDigits: "Saisissez une quantité",
    },
    detail: {
      // 用途：物品详情统计格左格标题，左侧附物品图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      inventory: "Stock",
      // 用途：物品详情浅色小卡第一行行名，与等级数值同行（卡内宽约 264px，行名区约 139px，15px 字）｜上限：全角 9／半角 16
      quality: "Niveau de qualité",
      // 用途：物品详情统计格右格标题，左侧附金币图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      unitPrice: "Prix unitaire",
      // 用途：物品详情底栏上行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      goProduction: "Voir la production",
      // 用途：物品详情底栏上行右侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      chain: "Voir la chaîne de production",
    },
    hourly: {
      // 用途：产出图表弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
      title: "Production et consommation horaires",
      // 用途：产出图表采样进度条说明（弹窗宽约 280px，14px 字）｜上限：全角 20／半角 36
      sampleEvery: "Actualisé toutes les 3 s",
      // 用途：产出图表空状态（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: "Aucune ligne de production affectée.",
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      starved: "Manque de matières",
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      short: "Insuffisant",
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      produced: "Production",
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      consumed: "Consommation",
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      net: "Variation nette",
    },
    marketDetail: {
      tabs: {
        // 用途：市场行情弹窗列表上方页签（两枚并排，每枚文字区约 130px，15px 字）｜上限：全角 8／半角 15
        rising: "Hausses",
        // 用途：同上｜上限：全角 8／半角 15
        falling: "Baisses",
      },
      // 用途：市场行情无涨跌时的空状态（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      noChange: "Cours stables",
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      today: "Cours du jour · {day}",
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      tomorrow: "Prévisions · {day}",
      // 用途：市场行情行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      resetsLeft: "Réinitialisations restantes",
      // 用途：市场行情按钮（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      reset: "Réinitialiser les cours",
      // 用途：重置按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      noResets: "Quota de réinitialisations atteint",
    },
  },
  catalog: {
    // 用途：图鉴页顶部计数标签（行内约 140px，16px 字）｜上限：全角 8／半角 15
    unlocked: "Débloqué",
    // 用途：图鉴筛选无结果的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: "Aucun article dans cette catégorie.",
    // 用途：图鉴格子未解锁说明（格宽约 88px，13px 字）｜上限：全角 6／半角 12
    locked: "Verrouillé",
    // 用途：图鉴详情树种标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    treeSpecies: "Essence",
    // 用途：图鉴详情养殖对象标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    farmedSubject: "Espèce élevée",
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    basePrice: "Prix unitaire de base",
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    baseDuration: "Durée de base",
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    batchOutput: "Production par lot",
    // 用途：图鉴详情原料卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    obtain: "Source",
    obtainBy: {
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      C: "Récolte aux Champs",
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      L: "Production en enclos",
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      F: "Élevage en bassin",
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      M: "Extraction minière",
    },
    // 用途：图鉴详情配方卡标题（卡片宽约 272px 的左半，18px 字）｜上限：全角 7／半角 13
    materials: "Matériaux de la recette",
    // 用途：配方卡标题右侧说明，参数为已格式化数字（约 130px，14px 字）｜上限：全角 9／半角 16
    materialsAside: "{kinds} types · {count} u.",
    // 用途：图鉴详情与仓库物品详情的可售商店标签行名（左列约 80px，16px 字）｜上限：全角 5／半角 10
    sellableShops: "Boutiques",
  },
  achievements: {
    tabs: {
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      open: "À obtenir",
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      done: "Obtenus",
    },
    // 用途：成就页达成数与总数（约 190px，16px 字）｜上限：全角 11／半角 21
    summary: "Obtenus {count} / {total}",
    // 用途：成就页未达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: "Tous les succès sont obtenus.",
    // 用途：成就页已达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: "Aucun succès obtenu.",
    // 用途：成就卡达成时间（约 180px，15px 字，{time} 为 16 个半角字符）｜上限：全角 18／半角 32
    achievedAt: "Obtenu le {time}",
    // 用途：成就卡禁用按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    achieved: "Obtenu",
    // 用途：成就卡禁用按钮浮动提示（约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyAchieved: "Succès déjà obtenu",
  },
  tasks: {
    // 用途：任务页今日任务区标题（约 128px，16px 字）｜上限：全角 8／半角 14
    dailyTitle: "Tâches du jour",
    // 用途：今日任务右侧刷新倒计时（约 135px，15px 字）｜上限：全角 9／半角 16
    dailyRefresh: "Dans {time}",
    tabs: {
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Actuelles",
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      done: "Terminées",
    },
    // 用途：任务页顶部待领胶囊标题，{count} 为已格式化数字（标题区约 190px，16px 字）｜上限：全角 11／半角 21
    pendingCapsules: "Capsules temporelles à recevoir : {count}",
    // 用途：任务页顶部领取按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    claim: "Récupérer",
    // 用途：已完成页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: "Aucune tâche terminée.",
    // 用途：当前页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: "Toutes les tâches sont terminées.",
    // 用途：任务奖励行的产值门槛，{value} 为已格式化数字（任务卡文字区约 175px，15px 字）｜上限：全角 11／半角 21
    gate: "Valeur produite requise : {value}",
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    completed: "Terminé",
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goSell: "Aller vendre",
    // 用途：任务卡按钮，{place} 为页面或页签名（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goTo: "Voir · {place}",
    // 用途：任务卡「前往」按钮中畜牧页签的地点名，代入 goTo 的 {place}｜上限：全角 3／半角 6
    livestockPlace: "Enclos",
    // 用途：已完成任务按钮的禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyDone: "Cette tâche est déjà terminée",
  },
  settings: {
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    sound: "Son",
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    music: "Musique",
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    soundEffects: "Effets sonores",
    // 用途：声音区块静音开关文字（右栏约 85px 减开关，15px 字）｜上限：全角 2／半角 3
    mute: "Couper le son",
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    saves: "Sauvegardes",
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导出弹窗标题｜上限：全角 5／半角 9
    export: "Exporter",
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导入弹窗标题｜上限：全角 5／半角 9
    import: "Importer",
    // 用途：存档管理整行按钮（区块内约 264px，16px 字）｜上限：全角 16／半角 30
    clear: "Effacer la sauvegarde",
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    display: "Graphismes",
    // 用途：画面区块「画质」行名，与当前档位同行（行名区约 136px，16px 字，超宽与当前档位一起缩字号）｜上限：全角 8／半角 15
    quality: "Qualité",
    qualityTier: {
      // 用途：画面区块画质四选一按钮（区块内四等分，约 64px，15px 字）；auto 以外三档也代入 qualityCurrent 的 {tier}｜上限：全角 3／半角 6
      auto: "Auto",
      // 用途：同 auto｜上限：全角 3／半角 6
      high: "Haute",
      // 用途：同 auto｜上限：全角 3／半角 6
      medium: "Moyenne",
      // 用途：同 auto｜上限：全角 3／半角 6
      low: "Basse",
    },
    // 用途：画质为自动时「画质」行右侧的实际档位，{tier} 为 qualityTier 的高／中／低（值区约 120px，16px 字）｜上限：全角 7／半角 13（含 {tier}）
    qualityCurrent: "Actuelle : {tier}",
    // 用途：画质为自动且检测进行中时「画质」行右侧的状态（值区约 120px，16px 字）｜上限：全角 7／半角 13
    detecting: "Détection",
    // 用途：画面区块省电模式开关行名（开关左侧约 212px，15px 字，单行）｜上限：全角 14／半角 25
    powerSaving: "Économie d'énergie",
    // 用途：设置页画面区块性能监控开关行名（开关左侧约 212px，15px 字）｜上限：全角 14／半角 25
    performanceMonitor: "Moniteur de performances",
    performance: {
      // 用途：性能监控面板主循环、地图与界面帧率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      fps: "FPS Jeu/Carte/UI",
      // 用途：性能监控面板帧耗时平均值、P95 与峰值标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      frameMs: "ms moy/P95/max",
      // 用途：性能监控面板超过 {ms} 毫秒的慢帧数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      slow: "Lentes >{ms} ms",
      // 用途：性能监控面板地图 CPU 与 GPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapTime: "Carte CPU/GPU ms",
      // 用途：性能监控面板界面 CPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiTime: "UI CPU ms",
      // 用途：性能监控面板地图绘制调用与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      draws: "Carte appels/tri",
      // 用途：性能监控面板地图点与线段数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      primitives: "Carte pts/lignes",
      // 用途：性能监控面板三维几何体、纹理与着色器程序数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      resources: "3D géo/tex/prog",
      // 用途：性能监控面板界面批次与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      batches: "UI lots/tri",
      // 用途：性能监控面板界面本帧纹理数与总数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      textures: "UI tex image/Σ",
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      shadows: "Ombre/ms/pas lum",
      // 用途：性能监控面板三维画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapSize: "Canevas 3D px",
      // 用途：性能监控面板界面画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiSize: "Canevas UI px",
      // 用途：性能监控面板设备像素比与界面倍率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      ratio: "DPR/échelle UI",
      // 用途：性能监控面板JS 堆已用量、总量与上限标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      heap: "JS occ/Σ/lim MiB",
      // 用途：性能监控面板逻辑核心数与设备内存标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      hardware: "Threads/RAM GiB",
      // 用途：性能监控面板手动画质模式片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      manual: "Manuel",
      // 用途：性能监控面板省电模式已开启片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOn: "Éco oui",
      // 用途：性能监控面板省电模式已关闭片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOff: "Éco non",
      // 用途：性能监控面板主循环限帧值 {fps}片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      capped: "Max {fps}",
      // 用途：性能监控面板主循环不限帧片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      uncapped: "Illimité",
      // 用途：性能监控面板画质模式、档位、省电与主循环限帧状态（值区约 170px，12px 字）｜上限：全角 14／半角 25
      qualityValue: "{mode}·{tier}  {power}  {limit}",
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置（值区宽 116px，12px 字）｜上限：全角 9／半角 17
      shadowValue: "{size} / {ms} ms / {steps}",
    },
    // 用途：画面区块显卡偏好行名（整行约 264px，16px 字）｜上限：全角 16／半角 30
    gpu: "Carte graphique",
    gpuPreference: {
      // 用途：画面区块显卡二选一按钮（区块内二等分，约 131px，15px 字）｜上限：全角 8／半角 14
      highPerformance: "Haute performance",
      // 用途：同 highPerformance｜上限：全角 8／半角 14
      lowPower: "Basse consommation",
    },
    // 用途：画质为自动时画面区块底部整行按钮（区块内约 264px，18px 字）｜上限：全角 14／半角 25
    redetect: "Détecter à nouveau",
  },
  saveExport: {
    // 用途：导出失败浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    failed: "Export impossible. Réessayez.",
    // 用途：导出弹窗下载失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: "Téléchargement impossible. Copiez la sauvegarde.",
    // 用途：导出弹窗复制失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: "Copie impossible. Téléchargez la sauvegarde.",
    // 用途：导出弹窗下载成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloaded: "Téléchargement transmis au navigateur.",
    // 用途：导出弹窗复制成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copied: "Sauvegarde copiée.",
    // 用途：导出弹窗卡片行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    version: "Version de la sauvegarde",
    // 用途：导出弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    hint: "Téléchargez ou copiez la sauvegarde pour la conserver ou la transférer.",
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    download: "Télécharger",
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    copy: "Copier",
  },
  saveReplace: {
    // 用途：导入确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importing: "Import en cours…",
    // 用途：清除确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearing: "Effacement en cours…",
    // 用途：导入失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: "Import impossible. La sauvegarde actuelle est conservée.",
    // 用途：清除失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: "Effacement impossible. La sauvegarde actuelle est conservée.",
    // 用途：导入成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    imported: "Sauvegarde importée",
    // 用途：清除成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    cleared: "Sauvegarde effacée. Votre nouveau manoir est prêt.",
  },
  saveImportConfirm: {
    // 用途：确认导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: "Confirmer l’import",
    // 用途：确认导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    ready: "Sauvegarde lue. Vérifiez le résumé avant de confirmer.",
    // 用途：确认导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    replaceNote: "Cette sauvegarde remplacera toute votre progression actuelle.",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    sourceVersion: "Version source",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    coins: "Pièces d’or",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    researchPoints: "Points de recherche avancés",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    facilities: "Total des installations (mines comprises)",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    unlocked: "Articles étudiés",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    runs: "Manoirs vendus",
    // 用途：确认导入弹窗灰色注释（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    offlineNote: "Les récoltes hors ligne après l’export ne seront pas comptées.",
    // 用途：确认导入按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: "Confirmer",
  },
  saveImport: {
    // 用途：导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: "Importer",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    checking: "Vérification de la sauvegarde…",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readOk: "Sauvegarde lue. Vérifiez le résumé dans la fenêtre de confirmation.",
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    unreadable: "Sauvegarde illisible. Choisissez un fichier complet au format compatible.",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    capturing: "Sélection et lecture du fichier…",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingClipboard: "Lecture du presse-papiers…",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingFile: "Lecture du fichier…",
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: "Lecture impossible. Collez le texte ou déposez le fichier.",
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 4 行
    noFile: "Fichier indisponible. Collez la sauvegarde ici ou déposez un fichier JSON.",
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    noContent: "Contenu vide. Choisissez un autre fichier, collez le texte ici ou déposez un fichier JSON.",
    // 用途：导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: "Choisissez un fichier pour afficher son résumé.",
    // 用途：导入弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    currentVersion: "Version actuelle",
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    matchHint: "Choisissez une sauvegarde compatible avec cette version du jeu.",
    // 用途：导入弹窗灰色说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    pasteHint: "Vous pouvez aussi coller le texte ou déposer un fichier JSON ici.",
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    summaryHint: "Vérifiez le résumé puis confirmez le remplacement.",
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    chooseFile: "Choisir le fichier",
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    readClipboard: "Lire le presse-papiers",
  },
  saveClear: {
    // 用途：清除确认弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: "Effacer la sauvegarde ?",
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: "Le jeu reprendra avec un nouveau manoir.",
    // 用途：清除确认卡片标题栏（卡片内约 256px，16px 字）｜上限：全角 16／半角 29
    heading: "Repartir de zéro",
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    coins: "Pièces d’or, stock et installations",
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    research: "Variétés, recettes, qualité et améliorations permanentes",
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    progress: "Tâches, historique et nombre de ventes du manoir",
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFirst: "Pour garder la progression, exportez d’abord la sauvegarde.",
    // 用途：清除确认按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    confirm: "Confirmer",
  },
  farmSale: {
    // 用途：出售庄园预览与确认的开局产线标题（约 272px，16px 字）｜上限：全角 17／半角 30
    openingLines: 'Lignes au prochain départ',
    // 用途：出售庄园确认弹窗内的在途提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionActive: "La vente met fin à l’expédition en cours.",
    // 用途：出售庄园确认弹窗内的待领提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionReady: "La vente annule les récompenses d’expédition à retirer.",
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    productionValue: "Valeur produite depuis la dernière vente",
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    multiplier: "Multiplicateur d’évaluation future",
    // 用途：出售庄园居中余额标签（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    reward: "Points de recherche avancés estimés",
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    newRunBase: '{coins} pièces d’or de départ',
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    firstBonus: "Prime unique de {coins} pièces d’or à la première vente",
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    keep: "Conservés",
    // 用途：「保留」清单条目（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    keepItems: "Articles étudiés, qualité, points de recherche ordinaires, améliorations et tâches",
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    clear: "Effacés",
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearFacilities: "Champs, enclos, bassins, mines",
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearStock: "Stock, pièces d’or",
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    reset: "Réinitialisation des Ateliers",
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetSlots: 'Postes vides au niveau de base',
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetRecipes: "Recettes affectées, priorités et lots en cours effacés",
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    newRun: "Nouveau manoir",
    // 用途：出售按钮新手锁定原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    guideLock: "Terminez les tâches d’initiation pour vendre",
    // 用途：出售庄园页主按钮（约 248px，16px 字）｜上限：全角 15／半角 28
    sell: "Vendre le manoir",
    // 用途：确认出售庄园弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    confirmTitle: "Confirmer la vente du manoir",
    // 用途：确认弹窗零点提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    zeroReward: "Cette vente donnera 0 point de recherche avancé.",
    // 用途：确认弹窗数据变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    revised: "La sauvegarde ou l’estimation a changé. Confirmez à nouveau.",
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    keepPlaying: "Continuer à jouer",
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: "Confirmer",
  },
  statistics: {
    tabs: {
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      now: "Actuelles",
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      total: "Cumulées",
    },
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    productionValue: "Valeur produite avant la vente",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    revenue: "Recettes depuis la dernière vente du manoir",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    warehouseRevenue: "Recettes de l’Entrepôt",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    merchantRevenue: "Recettes chez le marchand",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    orderRevenue: "Recettes des commandes",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    shopRevenue: "Recettes commerciales",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    inventoryValue: "Valeur du stock",
    // 用途：统计订单卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
    orders: "Commandes",
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderQuota: "Quota du jour {used} / {limit} · remplacements {replaced} / {replaceLimit}",
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderStates: "En attente {offered} · à approvisionner {preparing} · prêtes à livrer {ready}",
    // 用途：统计生产线卡灰字（料坊外），参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineState: "En production {active} · non affectées {empty}",
    // 用途：统计料坊、工房卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineStateBlocked: "En production {active} · non affectées {empty} · sans matières {blocked}",
    lines: {
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      C: "Champs",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      L: "Élevage",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      F: "Pisciculture",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      M: "Mines",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      I: "Préparation",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      P: "Fabrication",
    },
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeValue: "Valeur produite cumulée",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    producedCount: "Unités produites",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeRevenue: "Recettes cumulées",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    soldCount: "Unités vendues",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    ordersCompleted: "Commandes livrées",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeOrderRevenue: "Recettes cumulées des commandes",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeShopRevenue: "Recettes commerciales cumulées",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    runs: "Manoirs vendus",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    researched: "Articles étudiés",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    qualityDraws: "Tirages de qualité",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    techLevels: "Niveaux d’améliorations permanentes",
  },
  saleHistory: {
    // 用途：出售庄园历史空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: "Aucune vente du manoir.",
    // 用途：出售记录卡标题，{run} 为已格式化次数（卡片内约 272px，18px 字）｜上限：全角 15／半角 27
    title: "Vente nᵒ {run}",
    // 用途：出售记录卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    productionValue: "Valeur produite à la vente",
  },
};
