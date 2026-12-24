// 标准德语（de-DE），适用于所有德语用户。
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Stufe {level}',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'Premium-Forschungspunkte',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Forschungspunkte',
    // 用途：配方详情与经营改良详情的前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Voraussetzungen',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Offen',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Ausbau bestätigen',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Ausbau läuft …',
  },
  reason: {
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Technikstufe zu niedrig',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'Zu wenig Premium-Forschungspunkte',
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Zu wenig Forschungspunkte',
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Noch nichts freigeschaltet',
  },
  time: {
    // 用途：配方详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: '{s} Sek.',
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: '{m} Min.',
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: '{m} Min. {s} Sek.',
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）；研究页品质网格上方品类页签（四等分约 70px）｜上限：全角 4／半角 7
    all: 'Alles',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Rohstoffe',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Zwischenprodukte',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Waren',
  },
  status: {
    // 用途：配方图谱节点状态（树卡片 10.5px，卡内宽约 92px）；研究结果弹窗新配方行值｜上限：全角 8／半角 15
    done: 'Freigeschaltet',
  },
  recipe: {
    // 用途：配方详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Schaltet frei',
    // 用途：配方详情行标签「品质」，位于「解锁」行下（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    quality: 'Qualität',
    // 用途：配方详情「品质」行的值，该品项当前品质等级（值列约 82px，17px 字，右对齐）｜上限：全角 4／半角 8（含 {level} 展开）
    qualityLevel: 'Stufe {level}',
    // 用途：配方详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Grundzyklus',
    // 用途：配方详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Grunddauer',
    // 用途：配方详情查看直接前置与后续配方的按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Vor- und Folgerezepte',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Quelle anzeigen',
  },
  quality: {
    fixedUnlockHelp: {
      // 用途：研究页解锁概率旁「？」由研发管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Siehst du das Muster? Bei jeder Forschung kommt die nächste Sorte oder das nächste Rezept. Erst danach zählt Glück!',
      // 用途：研究页解锁概率旁「？」由研发管理员（男）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hm, anfangs ist die Reihenfolge fest. Bekanntes überspringen wir. Sind alle Grundlagen da, entscheidet der Zufall.',
    },
    // 用途：研究结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Forschungsergebnis',
    // 用途：研究结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Geforscht',
    // 用途：研究次数值｜上限：全角 8／半角 15
    times: '{count} Ziehungen',
    // 用途：研究结果弹窗品质提升栏小标题（17px，宽约 270px）｜上限：全角 15／半角 28
    gainsHeading: 'Qualitätssteigerung',
    // 用途：研究结果弹窗新配方栏小标题，排在品质提升栏之前（17px，宽约 270px）｜上限：全角 15／半角 28
    unlockedHeading: 'Neues Rezept!',
    // 用途：研究结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} Stufen',
    // 用途：研究页签「解锁新配方概率」行标签，值为百分数（行标签 15px，宽约 180px）｜上限：全角 12／半角 21
    unlockChance: 'Chance: neues Rezept',
    // 用途：研究一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Einmal forschen',
    // 用途：全部研究按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Alle forschen ({count})',
    // 用途：已解锁品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Qualität freier Artikel',
    // 用途：研究页品质网格格子第二行（约 11px，320 宽两列，格内宽约 138px，单行超宽缩字号）｜上限：全角 12／半角 22
    level: 'Qualitätsstufe {level}',
    // 用途：研究页品质网格筛选无结果（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Keine passenden Artikel',
  },
  tech: {
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockL: 'Nutztier freigeben',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockF: 'Fisch freigeben',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockM: 'Mineral freigeben',
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Stufe {level} · Maximum',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Ansehbar',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Gesperrt',
    // 用途：经营改良详情弹窗底部等级表表头「等级」列（13px 字，列宽约 60px）｜上限：全角 4／半角 8
    tableLevel: 'Stufe',
    // 用途：等级表表头「消耗」列，列内为高级研发点图标与费用（13px 字，列宽约 90px）｜上限：全角 4／半角 8
    tableCost: 'Kosten',
    // 用途：等级表表头「效果」列，列内为该级累计效果数值（13px 字，列宽约 120px）｜上限：全角 4／半角 8
    tableEffect: 'Effekt',
    // 用途：等级表效果列的倍率写法，{value} 为已格式化倍率数值（如 1.50）｜上限：全角 4／半角 8（不含参数）
    multiplierShort: '×{value}',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} Stufe {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: '{name} freigeschaltet',
    // 用途：研发树经营改良节点状态，点数不足（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    statusShort: 'Stufe {level} · zu wenig Punkte',
    // 用途：同上，已满级｜上限：全角 8／半角 15
    statusMaxed: 'Stufe {level} · Maximum',
    // 用途：同上，条件未满足｜上限：全角 8／半角 15
    statusLocked: 'Stufe {level} · gesperrt',
    // 用途：同上，可升级｜上限：全角 8／半角 15
    statusReady: 'Stufe {level} · ausbaubar',
  },
  // 用途：经营改良效果名（详情弹窗效果行标签，15px，宽约 270px 堆叠排列）｜上限：全角 18／半角 32
  techEffects: {
    // 用途：配方笔记，研究解锁新配方的概率｜上限：全角 18／半角 32
    recipeDiscount: 'Chance auf neue Rezepte',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Faktor für künftige Premium-Forschungspunkte aus Ertrag',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorSpeed: 'Tempobonus für Verarbeitung',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refinerySpeed: 'Tempobonus für Fertigung',
    // 用途：代管｜上限：全角 18／半角 32
    delegation: 'Höchstdauer für Offline-Erträge',
    // 用途：普通研发点倍率｜上限：全角 18／半角 32
    basicResearchRate: 'Faktor für Forschungspunkte aus Auftragslieferungen',
    // 用途：农业购置｜上限：全角 18／半角 32
    cropBuy: 'Rabatt auf Feldkauf',
    // 用途：农业升级｜上限：全角 18／半角 32
    cropUpgrade: 'Rabatt auf Feldausbau',
    // 用途：农业产量｜上限：全角 18／半角 32
    cropYield: 'Mehr Ertrag je Feldcharge',
    // 用途：农业加工｜上限：全角 18／半角 32
    cropProcessing: 'Schnellere Verarbeitung landwirtschaftlicher Zwischenprodukte',
    // 用途：农业周期｜上限：全角 18／半角 32
    cropCycle: 'Schnellere Feldarbeit',
    // 用途：农业精制｜上限：全角 18／半角 32
    cropRefining: 'Schnellere Fertigung landwirtschaftlicher Waren',
    // 用途：畜牧购置｜上限：全角 18／半角 32
    livestockBuy: 'Rabatt auf Stallkauf',
    // 用途：畜牧升级｜上限：全角 18／半角 32
    livestockUpgrade: 'Rabatt auf Stallausbau',
    // 用途：畜牧产量｜上限：全角 18／半角 32
    livestockYield: 'Mehr Ertrag je Stallcharge',
    // 用途：畜牧加工｜上限：全角 18／半角 32
    livestockProcessing: 'Schnellere Verarbeitung von Tierprodukten',
    // 用途：畜牧周期｜上限：全角 18／半角 32
    livestockCycle: 'Schnellere Stallproduktion',
    // 用途：畜牧精制｜上限：全角 18／半角 32
    livestockRefining: 'Schnellere Fertigung von Waren aus Tierhaltung',
    // 用途：水产购置｜上限：全角 18／半角 32
    fishBuy: 'Rabatt auf Fischteichkauf',
    // 用途：水产升级｜上限：全角 18／半角 32
    fishUpgrade: 'Rabatt auf Teichausbau',
    // 用途：水产产量｜上限：全角 18／半角 32
    fishYield: 'Mehr Ertrag je Teichcharge',
    // 用途：水产加工｜上限：全角 18／半角 32
    fishProcessing: 'Schnellere Verarbeitung von Fischprodukten',
    // 用途：水产周期｜上限：全角 18／半角 32
    fishCycle: 'Schnellere Fischzucht',
    // 用途：水产精制｜上限：全角 18／半角 32
    fishRefining: 'Schnellere Fertigung von Waren aus Fischzucht',
    // 用途：矿业购置｜上限：全角 18／半角 32
    miningBuy: 'Rabatt auf Bergwerkskauf',
    // 用途：矿业升级｜上限：全角 18／半角 32
    miningUpgrade: 'Rabatt auf Bergwerksausbau',
    // 用途：矿业产量｜上限：全角 18／半角 32
    miningYield: 'Mehr Ertrag je Bergwerkscharge',
    // 用途：矿业加工｜上限：全角 18／半角 32
    miningProcessing: 'Schnellere Verarbeitung von Bergbauprodukten',
    // 用途：矿业周期｜上限：全角 18／半角 32
    miningCycle: 'Schnellerer Abbau',
    // 用途：矿业精制｜上限：全角 18／半角 32
    miningRefining: 'Schnellere Fertigung aus Bergbauprodukten',
    // 用途：市场预测｜上限：全角 18／半角 32
    marketForecast: 'Erste Marktpreise von morgen',
    // 用途：市场操纵｜上限：全角 18／半角 32
    marketManipulation: 'Manuelle Preiswechsel je Tag',
    // 用途：市场推广｜上限：全角 18／半角 32
    marketPromotion: "Anteil steigender Waren",
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Höchster Verkaufsfaktor nach Preiswechsel',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Sortimentswechsel beim Wanderhändler je Tag',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Händlerpreis im Verhältnis zum Lagerpreis',
    // 用途：商路拓展详情效果行标签，右侧值为并存订单张数｜上限：全角 18／半角 32
    orderExpansion: 'Kontingent +12/Stufe, Auftragslimit',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Auftragswechsel je Tag',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Vergütungsfaktor für lukrative Aufträge und Herausforderungen',
    // 用途：商业溢价｜上限：全角 18／半角 32
    commerceMarkup: 'Zusätzlicher Ladenpreisfaktor',
    // 用途：营销筹划｜上限：全角 18／半角 32
    commerceMarketingDiscount: 'Platinmünzen-Rabatt für Marketing-Ausbau',
    // 用途：仓储统筹｜上限：全角 18／半角 32
    commerceStorageDiscount: 'Platinmünzen-Rabatt für Lager-Ausbau',
  },
  finder: {
    // 用途：查找节点弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Knoten suchen',
    // 用途：查找结果为空（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Keine passenden Knoten',
  },
  tree: {
    // 用途：研发树工具条查找按钮（15px，按钮宽约 100px）｜上限：全角 6／半角 12
    find: 'Knoten suchen',
    // 用途：经营改良树工具条「只看可升级」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggleTech: 'Ausbau',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Nur ausbaubare Einträge anzeigen',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Grün: fertig · Gold: ausbaubar · {count} gesamt',
    // 用途：配方图谱缩到色块时的图例，图谱只含已解锁配方，count 为节点数｜上限：全角 22／半角 41
    markerRecipe: 'Freigeschaltete Rezepte · {count} gesamt',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Braun: Voraussetzung · Grün: Folge',
    // 用途：配方图谱图例｜上限：全角 22／半角 41
    legend: 'Voraussetzungen oben · Braun: Voraussetzung · Grün: Folge',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'Keine Ausbauten verfügbar',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'Keine Forschungseinträge',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Derzeit kein Ausbau möglich',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Hier ist noch nichts',
  },
};
