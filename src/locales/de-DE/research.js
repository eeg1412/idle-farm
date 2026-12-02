// 标准德语（de-DE），适用于所有德语用户。
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Stufe {level}',
    // 用途：金币余额表行名（15px，宽约 120px）｜上限：全角 8／半角 14
    coin: 'Goldmünzen',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'Premium-Forschungspunkte',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Forschungspunkte',
    // 用途：前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Voraussetzungen',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Offen',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Ausbau bestätigen',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Ausbau läuft …',
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: 'Zu wenig Goldmünzen',
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: 'Es fehlen {amount} Goldmünzen',
    // 用途：研发按钮禁用原因｜上限：全角 15／半角 27
    researchLocked: 'Vorforschung fehlt',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Technikstufe zu niedrig',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'Zu wenig Premium-Forschungspunkte',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Zu wenig Forschungspunkte',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Noch keine Sorte erforscht',
  },
  time: {
    // 用途：研发详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: '{s} Sek.',
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: '{m} Min.',
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: '{m} Min. {s} Sek.',
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Alles',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Rohstoffe',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Zwischenprodukte',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Waren',
  },
  cropUse: {
    // 用途：查找节点弹窗作物用途筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Alle Verwendungen',
    // 用途：同上，纺织与染料｜上限：全角 4／半角 7
    textile: 'Textilien und Farbstoffe',
    // 用途：同上，药草｜上限：全角 4／半角 7
    herb: 'Heilkräuter',
    // 用途：同上，酿造｜上限：全角 4／半角 7
    brew: 'Brauerei',
  },
  statusFilter: {
    // 用途：查找节点弹窗研发状态筛选页签（15px，三列约 85px）｜上限：全角 5／半角 10
    all: 'Alle Zustände',
    // 用途：同上，已研发｜上限：全角 5／半角 10
    done: 'Erforscht',
    // 用途：同上，可研发｜上限：全角 5／半角 10
    ready: 'Erforschbar',
  },
  status: {
    // 用途：研发节点状态（树卡片 10.5px，卡内宽约 92px；详情徽章 15px）｜上限：全角 8／半角 15
    done: 'Erforscht',
    // 用途：同上，可研发｜上限：全角 8／半角 15
    ready: 'Erforschbar',
    // 用途：同上，金币不足｜上限：全角 8／半角 15
    poor: 'Zu wenig Gold',
    // 用途：同上，前置未完成｜上限：全角 8／半角 15
    locked: 'Vorforschung fehlt',
    // 用途：研发前置行值「未研发」（15px，宽约 100px）｜上限：全角 6／半角 12
    notDone: 'Unerforscht',
  },
  recipe: {
    // 用途：研发详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Schaltet frei',
    // 用途：研发详情行标签「单价」｜上限：全角 6／半角 12
    unitPrice: 'Stückpreis',
    // 用途：研发详情行标签「每批总价」｜上限：全角 6／半角 12
    batchTotal: 'Wert je Charge',
    // 用途：研发详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Grundzyklus',
    // 用途：研发详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Grunddauer',
    // 用途：查看科技树按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Forschungsbaum',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Quelle anzeigen',
    // 用途：研发按钮（整宽约 270px）｜上限：全角 17／半角 31
    research: 'Erforschen',
  },
  quality: {
    // 用途：品质抽取结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Ergebnis der Qualitätsziehung',
    // 用途：抽取结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Ziehung abgeschlossen',
    // 用途：抽取次数值｜上限：全角 8／半角 15
    times: '{count} Ziehungen',
    // 用途：抽取结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} Stufen',
    // 用途：品质页说明，各订单普通研发点与每抽消耗（13px，宽约 290px）｜上限：每行全角 22／半角 40，最多 4 行
    note: 'Auftragslieferungen bringen Forschungspunkte: normal {normal}, lukrativ {high}, Herausforderung {challenge}. Eine Ziehung kostet {cost} Punkte und verbessert die Qualität eines zufällig gewählten erforschten Artikels.',
    // 用途：抽取一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Einmal ziehen',
    // 用途：全部抽取按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Alle ziehen ({count})',
    // 用途：已研发品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Qualität erforschter Artikel',
    // 用途：品质列表行状态（13px，宽约 100px）｜上限：全角 7／半角 14
    level: 'Qualitätsstufe {level}',
  },
  tech: {
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Stufe {level} · Maximum',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Ansehbar',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Gesperrt',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} Stufe {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: '{name} erforscht',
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
    // 用途：商品配方研发减免｜上限：全角 18／半角 32
    recipeDiscount: 'Goldrabatt für Warenrezepte',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Faktor für künftige Premium-Forschungspunkte aus Ertrag',
    // 用途：工坊提速｜上限：全角 18／半角 32
    workshopSpeed: 'Tempobonus für Verarbeitung und Fertigung',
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
    // 用途：农业研发｜上限：全角 18／半角 32
    cropResearch: 'Forschungsrabatt für Pflanzen und Verarbeitungsrezepte',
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
    // 用途：畜牧研发｜上限：全角 18／半角 32
    livestockResearch: 'Forschungsrabatt für Nutztiere und Verarbeitungsrezepte',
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
    // 用途：水产研发｜上限：全角 18／半角 32
    fishResearch: 'Forschungsrabatt für Fische und Verarbeitungsrezepte',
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
    // 用途：矿业研发｜上限：全角 18／半角 32
    miningResearch: 'Forschungsrabatt für Mineralien und Verarbeitungsrezepte',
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
    marketPromotion: 'Chance auf steigende Preise',
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Höchster Verkaufsfaktor nach Preiswechsel',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Sortimentswechsel beim Wanderhändler je Tag',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Händlerpreis im Verhältnis zum Lagerpreis',
    // 用途：商路拓展｜上限：全角 18／半角 32
    orderExpansion: 'Tageslimit für neue und Limit für gleichzeitige lukrative Aufträge',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Auftragswechsel je Tag',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Vergütungsfaktor für lukrative Aufträge und Herausforderungen',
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
    // 用途：研发树工具条「只看可研发」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggle: 'Erforschbar',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Nur ausbaubare Einträge anzeigen',
    // 用途：研发树图例，仅显示可研发｜上限：全角 22／半角 41
    readyOnlyRecipe: 'Nur erforschbare Einträge anzeigen',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Grün: fertig · Gold: ausbaubar · {count} gesamt',
    // 用途：研发树缩到色块时的图例（品种配方）｜上限：全角 22／半角 41
    markerRecipe: 'Grün: fertig · Gold: erforschbar · {count} gesamt',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Braun: Voraussetzung · Grün: Folge',
    // 用途：品种配方树图例｜上限：全角 22／半角 41
    legend: 'Voraussetzungen oben · Braun: Voraussetzung · Grün: Folge',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'Keine Ausbauten verfügbar',
    // 用途：研发树空状态，只看可研发｜上限：全角 17／半角 31
    emptyReadyRecipe: 'Keine Forschung verfügbar',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'Keine Forschungseinträge',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Derzeit kein Ausbau möglich',
    // 用途：缩放按钮禁用原因，只看可研发且为空｜上限：全角 15／半角 27
    noneReadyRecipe: 'Derzeit keine Forschung möglich',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Hier ist noch nichts',
  },
};
