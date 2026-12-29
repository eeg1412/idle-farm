// 标准德语（de-DE），适用于所有德语用户。
// 以及物品详情与生产链弹窗（item-chain）。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  // 设施与工位名称
  facility: {
    // 用途：设施名，代入「升级{place}」「{place}详情」「清空{place}」等标题与按钮（弹窗标题 18px，宽约 220px）｜上限：全角 5／半角 9
    C: 'Feld',
    // 用途：同上，养殖场｜上限：全角 5／半角 9
    L: 'Stall',
    // 用途：同上，鱼塘｜上限：全角 5／半角 9
    F: 'Fischteich',
    // 用途：同上，矿洞｜上限：全角 5／半角 9
    M: 'Bergwerk',
  },
  stationName: {
    // 用途：料坊工位名，代入「增设{place}」「升级{place}」「{place}详情」等｜上限：全角 5／半角 9
    I: 'Verarbeitungsplatz',
    // 用途：工房工位名，同上｜上限：全角 5／半角 9
    P: 'Fertigungsplatz',
  },
  // 空设施／空工位名称：卡片标题（27px，宽约 250px）与批量管理格子名（13px，格宽约 80px）
  emptySlot: {
    // 用途：空田地｜上限：全角 6／半角 11
    C: 'Freies Feld',
    // 用途：空养殖场｜上限：全角 6／半角 11
    L: 'Leerer Stall',
    // 用途：空鱼塘｜上限：全角 6／半角 11
    F: 'Leerer Fischteich',
    // 用途：空矿洞｜上限：全角 6／半角 11
    M: 'Leeres Bergwerk',
    // 用途：空料坊位｜上限：全角 6／半角 11
    I: 'Freier Verarbeitungsplatz',
    // 用途：空工房位｜上限：全角 6／半角 11
    P: 'Freier Fertigungsplatz',
  },
  purchase: {
    // 用途：页脚购买按钮与购买弹窗标题（页脚两列按钮约 135px，15px 字）｜上限：全角 8／半角 15
    C: 'Feld kaufen',
    // 用途：同上，养殖场｜上限：全角 8／半角 15
    L: 'Stall kaufen',
    // 用途：同上，鱼塘｜上限：全角 8／半角 15
    F: 'Fischteich kaufen',
    // 用途：同上，矿洞｜上限：全角 8／半角 15
    M: 'Bergwerk kaufen',
    // 用途：料坊／工房页脚按钮与弹窗标题，place 为工位名｜上限：全角 8／半角 15
    station: '{place} ergänzen',
    // 用途：购买设施弹窗行标签｜上限：全角 8／半角 15
    countAfter: 'Anzahl nach Kauf',
    // 用途：增设工位弹窗行标签｜上限：全角 8／半角 15
    stationCount: 'Vorhandene Plätze',
    // 用途：购买弹窗确认按钮（两列，约 125px，15px 字）｜上限：全角 8／半角 15
    confirm: 'Kauf bestätigen',
    // 用途：购买按钮禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    full: 'Ausbaugrenze erreicht',
    // 用途：养殖场／鱼塘／矿洞购买按钮禁用原因提示，该类尚无已解锁品种（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    varietyLocked: {
      // 用途：养殖场｜上限：全角 15／半角 27
      L: 'Erst Tierart erforschen',
      // 用途：鱼塘｜上限：全角 15／半角 27
      F: 'Erst Fischart erforschen',
      // 用途：矿洞｜上限：全角 15／半角 27
      M: 'Erst Mineral erforschen',
    },
  },
  // 用途：时空胶囊加速对象名，代入「加速{place}」标题｜上限：全角 5／半角 9
  capsuleCategory: {
    // 用途：田地｜上限：全角 5／半角 9
    C: 'Felder',
    // 用途：畜牧｜上限：全角 5／半角 9
    L: 'Tierhaltung',
    // 用途：鱼塘｜上限：全角 5／半角 9
    F: 'Fischteiche',
    // 用途：矿洞｜上限：全角 5／半角 9
    M: 'Bergwerke',
    // 用途：料坊｜上限：全角 5／半角 9
    I: 'Verarbeitung',
    // 用途：工房｜上限：全角 5／半角 9
    P: 'Fertigung',
  },
  time: {
    // 用途：剩余时间／生产耗时，秒（倒计时 13px，宽约 80px；选择格耗时）｜上限：全角 6／半角 11
    seconds: '{s} Sek.',
    // 用途：剩余时间／生产耗时，整分｜上限：全角 6／半角 11
    minutes: '{m} Min.',
    // 用途：剩余时间／生产耗时，分与秒｜上限：全角 6／半角 11
    minutesSeconds: '{m} Min. {s} Sek.',
    // 用途：时空胶囊快进时长与快捷按钮，分钟（快捷按钮四列约 60px，15px 字）｜上限：全角 4／半角 7
    capsuleMinutes: '{m} Min.',
    // 用途：时空胶囊快进时长与快捷按钮，整小时｜上限：全角 4／半角 7
    capsuleHours: '{h} Std.',
    // 用途：时空胶囊快进时长明细值（15px，宽约 130px）｜上限：全角 8／半角 15
    capsuleHoursMinutes: '{h} Std. {m} Min.',
  },
  common: {
    // 用途：等级显示（徽章、行值、格子说明）｜上限：全角 6／半角 11
    level: 'Stufe {level}',
    // 用途：等级区间，from、to 为该范围的最低与最高等级数字；用于批量升级对照行（15px，半宽约 120px）｜上限（含数字）：全角 8／半角 14
    levelRange: 'Stufen {from}–{to}',
    // 用途：件数（工房／料坊产出与库存）｜上限：全角 6／半角 11
    pieces: '{amount} Stk.',
    // 用途：份数（设施产出与库存）｜上限：全角 6／半角 11
    portions: '{amount} Portionen',
    // 用途：升级与购买弹窗的金币价格行名，行首附金币图标（15px，宽约 120px）｜上限：全角 8／半角 14
    coinCost: "Kosten",
    // 用途：各处「升级」按钮（生产卡片三列约 80px，15px 字）｜上限：全角 5／半角 9
    upgrade: 'Ausbauen',
    // 用途：设施／工位行标签「等级」（15px，宽约 130px）｜上限：全角 8／半角 15
    levelLabel: 'Stufe',
    // 用途：前往研究页按钮（整宽约 270px）｜上限：全角 17／半角 31
    goResearch: 'Zur Forschung',
    // 用途：生产卡片、最小视图与批量管理「订单」标签徽章（15px）｜上限：全角 4／半角 7
    orderTag: 'Auftrag',
    // 用途：生产卡片「订单排产」徽章，紧接「订单」徽章，不带 ×N（15px）｜上限：全角 4／半角 7
    planTag: 'Auftragsplan',
    // 用途：生产卡片（完整、紧凑）与批量管理「智能排产」徽章（teal 色调），紧接「订单」徽章，不与「订单排产」徽章同时出现，不带 ×N（15px）｜上限：全角 4／半角 7
    autoTag: 'Autoplan',
    // 用途：最小视图与批量管理标签行把「订单」与「订单排产」或「智能排产」拼成一行；选择格子把「订单×N」与「订单排产×N」拼成一行，a 为订单标签、b 为订单排产或智能排产标签（格宽约 144px，10px 字，单行超宽缩字号）｜上限：拼接结果全角 14／半角 26
    tagJoin: '{a} · {b}',
    // 用途：清空后浮动提示，place 为设施或工位名（17px，宽约 260px）｜上限：全角 15／半角 27
    cleared: 'Geleert: {place}',
    // 用途：卡片角落与详情弹窗的清空按钮，place 为设施或工位名（整宽约 270px）｜上限：全角 10／半角 18
    clear: 'Leeren: {place}',
    // 用途：升级弹窗标题，place 为设施或工位名（18px，宽约 220px）｜上限：全角 12／半角 22
    upgradeTitle: 'Ausbauen: {place}',
    // 用途：详情弹窗标题，place 为设施或工位名｜上限：全角 12／半角 22
    detailsTitle: '{place} · Details',
    // 用途：升级弹窗确认按钮（两列约 125px，15px 字）｜上限：全角 8／半角 15
    confirmUpgrade: 'Ausbau bestätigen',
    // 用途：升级提交中的按钮文字｜上限：全角 8／半角 15
    upgrading: 'Ausbau läuft …',
    // 用途：升级成功浮动提示（17px，宽约 260px）｜上限：全角 15／半角 27
    upgradedTo: 'Stufe {level} erreicht',
  },
  // 用途：手动改动订单排产线（换种／换配方、清空、批量更换与停止）前的确认弹窗
  planChange: {
    // 用途：改动订单排产线居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Auftragsplan ändern',
    // 用途：单条改动订单排产线的确认正文，末行接 planChange.ask（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 5 行
    single: 'Nach der Änderung beliefert diese Linie keine Aufträge mehr und wird nicht mehr automatisch mit ihnen entfernt.',
    // 用途：批量改动的确认正文，count 为将被实际改动的订单排产线条数，末行接 planChange.ask（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 7 行
    batch: 'Unter den gewählten Linien sind {count} Auftragsplan-Linien. Nach der Änderung beliefern sie keine Aufträge mehr und werden nicht mehr automatisch mit ihnen entfernt.',
    // 用途：改动订单排产线、智能排产线及两者合并的确认窗正文最后一行（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 2 行
    ask: 'Möchtest du das wirklich ändern?',
    // 用途：确认窗取消按钮，关闭确认回到原弹窗或页面（两键并排，每键文字区 106px，16px 字）｜上限：每行全角 6／半角 12，最多 2 行
    keep: 'Überlegen',
    // 用途：确认窗确认按钮，提交原操作（两键并排，每键文字区 106px，16px 字）｜上限：每行全角 6／半角 12，最多 2 行
    confirm: 'Ändern',
  },
  // 用途：手动改动智能排产线（换种／换配方、清空、批量更换与停止）前的确认弹窗；与订单排产线确认合并为一个弹窗时标题用 mixedTitle，正文依次显示两段；按钮沿用 planChange.keep／confirm
  autoChange: {
    // 用途：改动智能排产线居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Autoplan ändern',
    // 用途：订单排产线与智能排产线两种确认合并时的居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    mixedTitle: 'Linien ändern',
    // 用途：单条改动智能排产线的确认正文，末行接 planChange.ask（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
    single: 'Nach der Änderung passt der Autoplan diese Linie nicht mehr an.',
    // 用途：批量改动的确认正文，count 为将被实际改动的智能排产线条数，末行接 planChange.ask（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 5 行
    batch: 'Unter den gewählten Linien sind {count} Autoplan-Linien. Nach der Änderung passt der Autoplan sie nicht mehr an.',
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: 'Zu wenig Goldmünzen',
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: 'Es fehlen {amount} Goldmünzen',
  },
  // 用途：安排生产动作名，按钮文字（生产卡片两列约 125px／三列约 80px，15px 字），并代入「确认{action}」「已{action}」｜上限：全角 5／半角 9
  assign: {
    // 用途：工位已有配方时｜上限：全角 5／半角 9
    recipeReplace: 'Rezept wechseln',
    // 用途：工位无配方时｜上限：全角 5／半角 9
    recipeChoose: 'Rezept wählen',
    // 用途：田地已种植时｜上限：全角 5／半角 9
    cropReplace: 'Anbau wechseln',
    // 用途：空田地｜上限：全角 5／半角 9
    cropSow: 'Aussäen',
    // 用途：矿洞已开采时｜上限：全角 5／半角 9
    mineReplace: 'Mineral wechseln',
    // 用途：空矿洞｜上限：全角 5／半角 9
    mineStart: 'Abbauen',
    // 用途：养殖场／鱼塘已养殖时｜上限：全角 5／半角 9
    stockReplace: 'Tierart wechseln',
    // 用途：空养殖场／鱼塘｜上限：全角 5／半角 9
    stockStart: 'Zucht beginnen',
    // 用途：安排成功浮动提示，action 为上列动作名（17px，宽约 260px）｜上限：全角 15／半角 27
    done: 'Aktion abgeschlossen: {action}',
    // 用途：工位切换配方成功浮动提示｜上限：全角 15／半角 27
    recipeSwitched: 'Rezept gewechselt',
    // 用途：工位安排配方成功浮动提示｜上限：全角 15／半角 27
    recipeArranged: 'Rezept zugewiesen',
  },
  choose: {
    // 用途：选择作物弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    C: 'Pflanze wählen',
    // 用途：选择牲畜弹窗标题｜上限：全角 12／半角 22
    L: 'Nutztier wählen',
    // 用途：选择矿种弹窗标题｜上限：全角 12／半角 22
    M: 'Mineral wählen',
    // 用途：选择鱼种弹窗标题｜上限：全角 12／半角 22
    F: 'Fischart wählen',
    // 用途：选择配方弹窗标题｜上限：全角 12／半角 22
    recipe: 'Rezept wählen',
    // 用途：选择设施品种时无可选项的说明（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    noneVarieties: 'Schalte die Sorte zuerst durch Forschung frei.',
    // 用途：选择配方时无可选项的空状态（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    noneRecipes: 'Noch keine Rezepte erforscht.',
    // 用途：选择弹窗右上图标按钮的提示，切到详细显示（17px 浮动提示）｜上限：全角 15／半角 27
    showDetails: 'Detailansicht',
    // 用途：选择弹窗右上图标按钮的提示，切到仅图标｜上限：全角 15／半角 27
    showIcons: 'Nur Symbole',
    // 用途：选择格子「订单×N」标记，count 为生产链包含该物品的已接受订单数（10px，格宽约 80px）｜上限：全角 6／半角 11
    orderCount: 'Auftrag ×{count}',
    // 用途：选择格子「订单排产×N」标记，接在「订单×N」之后同一行，count 为该配方全部产线绑定的不同订单数（格宽约 80px，10px 字）｜上限：全角 8／半角 14
    planCount: 'Auftragsplan ×{count}',
    filter: {
      // 用途：选择弹窗筛选组「全部」（4 格页签，每格约 66px，15px 字）｜上限：全角 4／半角 8
      all: 'Alles',
      // 用途：选择弹窗筛选组「涨价」，筛选产物当前涨价的选项（同上）｜上限：全角 4／半角 8
      rising: 'Steigend',
      // 用途：选择弹窗筛选组「订单」，筛选带「订单×N」标记的选项（同上）｜上限：全角 4／半角 8
      order: 'Auftrag',
      // 用途：选择弹窗筛选组「订单排产」，筛选已有订单排产产线的选项（同上）｜上限：全角 4／半角 8
      plan: 'Auftragsplan',
    },
    // 用途：选择格中已安排数量（12px，格宽约 80px）｜上限：全角 6／半角 12
    assignedCount: '{count} Linien zugewiesen',
  },
  batch: {
    // 用途：批量选择弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    chooseRecipe: 'Rezept für Auswahl',
    // 用途：同上，作物｜上限：全角 12／半角 22
    chooseC: 'Pflanze für Auswahl',
    // 用途：同上，牲畜｜上限：全角 12／半角 22
    chooseL: 'Nutztier für Auswahl',
    // 用途：同上，矿种｜上限：全角 12／半角 22
    chooseM: 'Mineral für Auswahl',
    // 用途：同上，鱼种｜上限：全角 12／半角 22
    chooseF: 'Fischart für Auswahl',
    // 用途：批量选择确认页物品说明（13px，宽约 200px）｜上限：全角 15／半角 27
    applyTo: 'Auf {count} Plätze anwenden',
    // 用途：批量选择确认按钮，action 为安排动作名（两列约 125px，15px 字）｜上限：全角 8／半角 15
    confirmAction: 'Bestätigen: {action}',
    // 用途：批量应用成功浮动提示（17px，宽约 260px）｜上限：全角 15／半角 27
    applied: 'Auf {count} Plätze angewendet',
    // 用途：批量选择无配方空状态（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    noneRecipes: 'Keine passenden Rezepte erforscht.',
    // 用途：批量选择无品种空状态｜上限：每行全角 18／半角 32，最多 2 行
    noneVarieties: 'Keine passenden Sorten erforscht.',
    // 用途：批量清空居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    clearTitle: 'Auswahl leeren',
    // 用途：批量清空确认窗正文，count 为将停止生产并清空的条数（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 5 行
    clearQuestion: 'Von den gewählten Linien werden {count} gestoppt und geleert. Möchtest du sie wirklich leeren?',
    // 用途：批量清空确认窗确认按钮（两键并排，每键文字区 106px，16px 字）｜上限：每行全角 6／半角 12，最多 2 行
    confirmClear: 'Leeren bestätigen',
    // 用途：批量清空成功浮动提示｜上限：全角 15／半角 27
    cleared: 'Auswahl geleert',
    // 用途：批量清空确认窗灰色确认键与管理弹窗清空按钮的禁用原因，place 为设施或工位名（宽 296px，16px 字）｜上限：每行全角 18／半角 34，最多 2 行
    allEmpty: 'Alle ausgewählten Plätze sind leer: {place}',
    // 用途：批量升级弹窗标题｜上限：全角 12／半角 22
    upgradeTitle: 'Auswahl ausbauen',
    // 用途：批量升级平均分配开关文字（15px，宽约 200px）｜上限：全角 13／半角 24
    even: 'Gleichmäßig verteilen',
    // 用途：批量升级行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    upgradable: 'Ausbaubar',
    // 用途：批量升级可升级数量值｜上限：全角 8／半角 15
    upgradableCount: '{count} / {total} Plätze',
    // 用途：工位批量升级说明（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 2 行
    stationNote: 'Der Ausbau gilt ab der nächsten Charge. Der Materialbedarf je Charge steigt entsprechend.',
    // 用途：设施批量升级说明（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 2 行
    facilityNote: 'Der Ertrag steigt auf die neue Stufe. Die laufende Charge wird zur selben Zeit fertig.',
  },
  // 用途：生产页「智能排产」弹窗（弹窗内容 284px）；类别名沿用 nav.lineTabs，「取消」沿用 common.cancel
  autoPlan: {
    // 用途：弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Autoplan',
    // 用途：价格口径小标题（小标题行宽约 284px，15px 字）｜上限：全角 18／半角 34
    price: 'Preis',
    // 用途：价格口径单选「按原价」（两项并排，每项文字区约 122px，16px 字）｜上限：全角 7／半角 13
    priceBase: 'Grundpreis',
    // 用途：价格口径单选「按行情」（同上）｜上限：全角 7／半角 13
    priceMarket: 'Marktpreis',
    // 用途：物品范围开关，打开时排产也可安排本轮未生产过的已研发物品（开关行文字区约 232px＝面板 284px 减开关 52px，15px 字，单行）｜上限：全角 15／半角 28
    includeUnproduced: 'Auch nicht Produziertes',
    // 用途：范围小标题（小标题行宽约 284px，15px 字）｜上限：全角 18／半角 34
    scope: 'Bereich',
    // 用途：范围类别按钮下方的可调产线条数，count 为该类条数（六键分两行，每键约 88px，13px 字）｜上限：全角 6／半角 12
    kindCount: '{count} Linien',
    // 用途：预览汇总第一行，count 为改动产线条数（宽约 284px，16px 字）｜上限：全角 17／半角 32
    changes: '{count} Änderungen',
    // 用途：预览汇总第二行，改动含手动产线时显示，count 为其中原为普通产线或链路缺损订单线的条数（宽约 284px，15px 字）｜上限：全角 18／半角 34
    manual: 'Davon manuell: {count}',
    // 用途：预览「每小时净收益」行标题（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
    value: 'Reingewinn/Std.',
    // 用途：同行右侧值，from 为当前值、to 为执行后值，均为已格式化金币数（行值区约 142px，16px 字）｜上限：全角 8／半角 16（含数字）
    valueChange: '{from} → {to}',
    // 用途：变更卡片「手动」徽章，原产线为手动安排的普通产线时显示（15px）｜上限：全角 4／半角 7
    manualTag: 'Manuell',
    // 用途：弹窗「执行」按钮，与「取消」并排（两键并排，每键文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirm: 'Ausführen',
    // 用途：无改动时点按灰色「执行」的红色原因浮字（17px 浮动提示）｜上限：全角 15／半角 27
    noChange: 'Bereits optimal geplant',
    // 用途：后台计算期间智能排产面板汇总区的占位灰字（行宽约 284px），同时作「执行」灰显时点按的原因浮字（17px，宽约 260px）｜上限：全角 15／半角 27
    computing: 'Wird berechnet …',
  },
  // 用途：「全部产线」弹窗（弹窗内容 284px），由大地图「产线」按钮或产线页标题栏小房子打开；类别名沿用 nav.lineTabs，「智能排产」按钮沿用 manage.autoPlan，管理员横幅对白见 help.lineOverview
  overview: {
    // 用途：弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Alle Linien',
    // 用途：类别卡片第二行，该类没有空闲产线时显示，count 为该类产线条数，可能为 0 或 1（两列卡片，去掉右侧箭头后每张文字区约 121px，13px 字，超出时自动缩字号）｜上限（含数字）：全角 9／半角 16
    count: 'Linien: {count}',
    // 用途：类别卡片第二行，该类有空闲产线时显示，count 为该类产线条数、idle 为其中空闲条数，均可能为 1（两列卡片，去掉右侧箭头后每张文字区约 121px，13px 字，超出时自动缩字号）｜上限（含数字）：全角 9／半角 16
    countIdle: 'Linien: {count}, {idle} frei',
    // 用途：该类产线全部同级时的产线等级，level 为等级数字；用于「全部产线」类别卡片第三行（两列卡片，去掉右侧箭头后每张文字区约 121px，13px 字，超出时自动缩字号）与「产线升级」类别选择按钮第二行（最低等级不提升时显示；两列按钮，每键文字区约 105px，13px 字，超出时自动缩字号）｜上限（含数字）：卡片全角 9／半角 16；选择按钮全角 8／半角 14
    level: 'Linienstufe {level}',
    // 用途：该类产线的等级区间，from、to 为最低与最高等级数字；用于「全部产线」类别卡片第三行（两列卡片，去掉右侧箭头后每张文字区约 121px，13px 字，超出时自动缩字号）与「产线升级」类别选择按钮第二行（最低等级不提升时显示；两列按钮，每键文字区约 105px，13px 字，超出时自动缩字号）｜上限（含数字）：卡片全角 9／半角 16；选择按钮全角 8／半角 14
    levelRange: 'Linienstufe {from}–{to}',
    // 用途：弹窗底部「产线升级」按钮，与「智能排产」并排（两键并排，每键文字区约 122px，16px 字）｜上限：全角 7／半角 13
    upgrade: 'Linienausbau',
  },
  // 用途：「产线升级」弹窗（弹窗内容 284px）；类别名沿用 nav.lineTabs，花费行沿用 common.coinCost，按钮沿用 common.cancel、common.upgrade 与 common.upgrading
  lineUpgrade: {
    // 用途：弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Linienausbau',
    // 用途：弹窗顶部的分配说明（说明行宽 284px，13px 字，单行）｜上限：全角 21／半角 39
    note: 'Niedrigste Stufe zuerst',
    // 用途：投入比例进度条的标题（标题行宽约 284px，16px 字）｜上限：全角 17／半角 32
    budget: 'Goldeinsatz',
    // 用途：类别选择按钮第二行，该类最低等级会提升时显示，from、to 为最低等级升级前后的数字；不提升时显示 overview.levelRange 或 overview.level（两列按钮，每键文字区约 105px，13px 字，超出时自动缩字号）｜上限（含数字）：全角 8／半角 14
    change: 'Min. Stufe {from} → {to}',
    // 用途：类别选择按钮第二行，该类没有产线时显示（两列按钮，每键文字区约 105px，13px 字，超出时自动缩字号）｜上限：全角 8／半角 14
    none: 'Keine Linien',
    // 用途：未选类别时点按灰色「升级」的原因浮字（17px 浮动提示）｜上限：全角 15／半角 27
    pickKind: 'Wähle zuerst Linienarten',
    // 用途：所选比例的金币不足以升任何一级时点按灰色「升级」的原因浮字（17px 浮动提示）｜上限：全角 15／半角 27
    lowBudget: 'Einsatz reicht nicht aus',
  },
  manage: {
    // 用途：生产页「批量管理」按钮（三键一行「批量管理｜缩小｜放大」，每键约 85px，15px 字）｜上限：全角 5／半角 10
    button: 'Sammelverwaltung',
    // 用途：「全部产线」弹窗底部「智能排产」按钮，与「产线升级」并排，打开智能排产弹窗（两键并排，每键文字区约 122px，16px 字）｜上限：全角 7／半角 13
    autoPlan: 'Autoplan',
    // 用途：「智能排产」按钮灰显时点按的原因浮字（17px 浮动提示）｜上限：全角 15／半角 27
    noAutoLines: 'Keine anpassbaren Linien',
    // 用途：批量管理弹窗标题，place 为设施或工位名（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Auswahl · {place}',
    // 用途：批量管理弹窗标题（料坊／工房有来源筛选时），source 为来源分类名｜上限：全角 12／半角 22
    titleFiltered: 'Auswahl · {place} · {source}',
    // 用途：批量管理已选数量行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    selected: 'Ausgewählt',
    // 用途：全选按钮（两列约 125px）｜上限：全角 8／半角 15
    selectAll: 'Alle wählen',
    // 用途：全选禁用原因（17px 浮动提示）｜上限：全角 15／半角 27
    allSelected: 'Alles bereits gewählt',
    // 用途：取消选择按钮（两列约 125px）｜上限：全角 8／半角 15
    deselect: 'Auswahl aufheben',
    // 用途：未勾选时的禁用原因，place 为设施或工位名（17px 浮动提示）｜上限：全角 15／半角 27
    pickFirst: 'Wähle zuerst aus: {place}',
    // 用途：批量管理清空按钮（三列约 80px）｜上限：全角 5／半角 9
    clear: 'Leeren',
    // 用途：批量管理格子第一行，编号与等级（13px，格宽约 80px）｜上限：全角 6／半角 11
    slot: '#{index} · Stufe {level}',
    // 用途：批量管理格子总价行与卡片总价（13px，格宽约 80px）｜上限：全角 6／半角 11
    total: 'Gesamtpreis {total}',
    // 用途：批量管理按钮禁用原因（筛选下为空），place 为工位名（17px 浮动提示）｜上限：全角 15／半角 27
    noneInFilter: 'Keine Treffer für {place}',
    // 用途：批量管理按钮禁用原因（尚无设施），place 为设施或工位名｜上限：全角 15／半角 27
    noneYet: 'Noch keine Plätze: {place}',
    // 用途：缩小视图按钮（三键一行「批量管理｜缩小｜放大」，每键约 85px，15px 字）｜上限：全角 5／半角 10
    zoomOut: 'Verkleinern',
    // 用途：缩小按钮禁用原因（17px 浮动提示）｜上限：全角 15／半角 27
    zoomedOut: 'Kleinste Ansicht bereits aktiv',
    // 用途：升级弹窗步进按钮「最高可升」（四列约 60px，15px 字）｜上限：全角 4／半角 7
    maxUpgrade: 'Maximaler Ausbau',
    // 用途：放大视图按钮（三键一行「批量管理｜缩小｜放大」，每键约 85px，15px 字）｜上限：全角 5／半角 10
    zoomIn: 'Vergrößern',
    // 用途：放大按钮禁用原因｜上限：全角 15／半角 27
    zoomedIn: 'Größte Ansicht bereits aktiv',
  },
  output: {
    // 用途：进行中批次的产出前缀「本批」（与数量同行，13px）｜上限：全角 3／半角 5
    thisBatch: 'Aktuelle Charge',
    // 用途：未开始批次的产出前缀「下批」｜上限：全角 3／半角 5
    nextBatch: 'Nächste Charge',
    // 用途：批量管理格子产出行，label 为本批／下批，amount 含单位（13px，格宽约 80px）｜上限：全角 6／半角 11
    line: '{label} {amount}',
    // 用途：缩小视图卡片产出行（13px，卡宽约 130px）｜上限：全角 10／半角 18
    compactLine: '{label} {amount} · Gesamtpreis {total}',
    // 用途：设施升级弹窗对照行，进行中批次的产物（15px，宽约 120px）｜上限：全角 8／半角 14
    thisBatchOf: 'Aktuelle Charge: {item}',
    // 用途：设施升级弹窗对照行，每批产物｜上限：全角 8／半角 14
    perBatchOf: 'Je Charge: {item}',
    // 用途：设施卡片产出指标行，非田地（15px，宽约 150px）｜上限：全角 10／半角 18
    perBatchOutputOf: 'Ertrag je Charge: {item}',
    // 用途：工位升级弹窗对照行，含产物名（15px，宽约 120px）｜上限：全角 8／半角 14
    stationPerBatchOf: 'Ertrag je Charge: {item}',
    // 用途：设施卡片产出指标行，田地（15px，宽约 150px）｜上限：全角 10／半角 18
    cropPerBatch: 'Ernte je Charge',
    // 用途：设施卡片总价指标行｜上限：全角 10／半角 18
    total: 'Gesamtpreis',
    // 用途：行标签／统计「本批产出」（15px，宽约 130px）｜上限：全角 8／半角 15
    thisBatchOutput: 'Ertrag dieser Charge',
    // 用途：行标签／统计「每批产出」｜上限：全角 8／半角 15
    perBatchOutput: 'Ertrag je Charge',
    // 用途：行标签「下批产出」｜上限：全角 8／半角 15
    nextBatchOutput: 'Nächster Ertrag',
    // 用途：行标签「下批耗时」｜上限：全角 8／半角 15
    nextDuration: 'Nächste Dauer',
    // 用途：行标签「下批安排」（设施详情、设施卡片）｜上限：全角 8／半角 15
    nextAssigned: 'Nächste Zuweisung',
    // 用途：田地卡片行标签「下批播种」｜上限：全角 8／半角 15
    nextSown: 'Nächste Aussaat',
  },
  facilityDetail: {
    // 用途：设施详情行标签「产出品项」（15px，宽约 130px）｜上限：全角 8／半角 15
    product: 'Erzeugnis',
    // 用途：设施详情行标签「仓库库存」｜上限：全角 8／半角 15
    stock: 'Lagerbestand',
    // 用途：设施倒计时标签（13px，宽约 80px）｜上限：全角 6／半角 11
    untilHarvest: 'Bis zur Ernte',
    // 用途：设施升级弹窗说明，有进行中批次（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 2 行
    upgradeNoteActive: 'Der Ertrag dieser Charge steigt sofort. Die Erntezeit bleibt gleich.',
    // 用途：设施升级弹窗说明，无进行中批次｜上限：每行全角 20／半角 37，最多 2 行
    upgradeNoteIdle: 'Der Ertrag je Charge steigt sofort.',
  },
  station: {
    // 用途：工位卡片／详情状态徽章，生产中（15px；徽章宽按四项最长文字取齐）｜上限：全角 6／半角 11
    producing: 'Läuft',
    // 用途：工位状态徽章，等待安排｜上限：全角 6／半角 11
    waitingAssign: 'Ohne Zuweisung',
    // 用途：工位状态徽章，材料已被留存数量占用｜上限：全角 6／半角 11
    reserved: 'Behalten',
    // 用途：工位状态徽章，等待材料｜上限：全角 6／半角 11
    waitingMaterials: 'Wartet auf Material',
    // 用途：工位倒计时标签（13px，宽约 80px）｜上限：全角 6／半角 11
    remaining: 'Verbleibend',
    // 用途：工位倒计时缺料暂停文字｜上限：全角 6／半角 11
    paused: 'Pausiert',
    // 用途：工位详情／卡片行标签「当前库存」（15px，宽约 130px）｜上限：全角 8／半角 15
    stock: 'Lagerbestand',
    // 用途：工位详情行标签「下批配方」｜上限：全角 8／半角 15
    nextRecipe: 'Nächstes Rezept',
    // 用途：工位详情行标签「直接机会增值」｜上限：全角 8／半角 15
    valueAdded: 'Direkter Mehrwert',
    // 用途：直接机会增值行值，amount 为缩写数字（15px，宽约 130px）｜上限：全角 8／半角 15
    valueAddedAmount: '{amount} Goldmünzen',
    // 用途：增值为负时的说明（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 2 行
    negativeValue: 'Der Warenpreis liegt unter dem Direktverkaufswert des Materials. Für Forschung und Aufgaben kann die Ware weiterhin nötig sein.',
    // 用途：工位材料表上方小标题，进行中批次时（13px）｜上限：全角 20／半角 37
    nextMaterials: 'Nächstes Material',
    // 用途：工位材料表上方小标题｜上限：全角 20／半角 37
    materials: 'Material',
    // 用途：查看材料来源按钮（三列约 80px／整宽）｜上限：全角 5／半角 9
    viewSources: 'Quellen anzeigen',
    // 用途：多材料来源选择弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    sourcesTitle: 'Materialquellen',
    // 用途：单一材料来源按钮，item 为物品名（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    sourceOf: 'Quellen · {item}',
    // 用途：调整留存数量按钮（整宽约 270px）｜上限：全角 17／半角 31
    adjustReserve: 'Mindestbestand ändern',
    // 用途：调整留存数量按钮，多材料时附物品名｜上限：全角 17／半角 31
    adjustReserveOf: 'Mindestbestand ändern · {item}',
    // 用途：工位详情行标签「原料分配」，右侧附「？」按钮（15px，宽约 130px）｜上限：全角 8／半角 15
    priority: 'Zuteilung',
    priorityHelp: {
      // 用途：「原料分配」行「？」由该工位所属类型（料坊／工房）管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Fehlt Mehl? Erst kommt 「Bevorzugt」, dann 「Auftrag」, dann der Rest. Ist genug da, brauchst du nichts zu ändern.',
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Erst bekommt 「Bevorzugt」 Material, dann 「Auftrag」, dann der Rest. Eilt das Brot, tipp am Brotbackplatz auf 「Bevorzugen」.',
    },
    // 用途：原料分配值「优先」，也用作工位卡标签徽章（15px）｜上限：全角 4／半角 10
    priorityHigh: 'Bevorzugt',
    // 用途：原料分配值「普通」｜上限：全角 8／半角 15
    priorityNormal: 'Normal',
    // 用途：原料分配值「订单」（未手动优先的订单工位）｜上限：全角 8／半角 15
    priorityOrder: 'Auftrag',
    // 用途：切换为普通优先级按钮（两列约 125px）｜上限：全角 8／半角 15
    setNormal: 'Normal setzen',
    // 用途：切换为优先按钮｜上限：全角 8／半角 15
    setHigh: 'Bevorzugen',
    // 用途：切换优先级后的浮动提示（17px，宽约 260px）｜上限：全角 15／半角 27
    setNormalDone: 'Normal gesetzt',
    // 用途：同上｜上限：全角 15／半角 27
    setHighDone: 'Bevorzugt gesetzt',
    // 用途：工位升级弹窗说明，有进行中批次（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 3 行
    upgradeNoteActive: 'Der Ausbau gilt ab der nächsten Charge und erhöht den Materialbedarf je Charge. Ertrag und Materialverbrauch der aktuellen Charge bleiben gleich.',
    // 用途：工位升级弹窗说明，无进行中批次｜上限：每行全角 20／半角 37，最多 2 行
    upgradeNoteIdle: 'Der Ausbau gilt ab der nächsten Charge. Der Materialbedarf je Charge steigt entsprechend.',
  },
  page: {
    // 用途：生产页聚焦未安排品项时的说明，place 为设施名（13px，宽约 200px）｜上限：每行全角 15／半角 27，最多 2 行
    facilityNote: 'Produktion einplanen: {place}',
    // 用途：料坊／工房页聚焦未安排配方时的说明，place 为工位名｜上限：每行全角 15／半角 27，最多 2 行
    stationNote: 'Rezept wählen: {place}',
    // 用途：料坊／工房页筛选后无工位的空状态（15px，宽约 290px）｜上限：每行全角 19／半角 35，最多 2 行
    noStations: 'Keine passenden Plätze.',
    emptyHint: {
      // 用途：田地页无地块的空状态（15px，宽约 290px）｜上限：每行全角 19／半角 35，最多 2 行
      C: 'Kaufe ein Feld, um zu säen.',
      // 用途：畜牧页无养殖场的空状态｜上限：每行全角 19／半角 35，最多 2 行
      L: 'Kaufe einen Stall, um die Zucht zu beginnen.',
      // 用途：鱼塘页无鱼塘的空状态｜上限：每行全角 19／半角 35，最多 2 行
      F: 'Kaufe einen Fischteich, um die Zucht zu beginnen.',
      // 用途：矿洞页无矿洞的空状态｜上限：每行全角 19／半角 35，最多 2 行
      M: 'Kaufe ein Bergwerk, um mit dem Abbau zu beginnen.',
    },
    // 无设施且该类尚无已解锁品种时的空状态，下方带「前往研究」按钮（15px，宽约 290px）。
    researchHint: {
      // 用途：畜牧页空状态｜上限：每行全角 19／半角 35，最多 2 行
      L: 'Forsche ein paar Mal, mit Glück wird eine Tierart frei.',
      // 用途：鱼塘页空状态｜上限：每行全角 19／半角 35，最多 2 行
      F: 'Forsche ein paar Mal, mit Glück wird eine Fischart frei.',
      // 用途：矿洞页空状态｜上限：每行全角 19／半角 35，最多 2 行
      M: 'Forsche ein paar Mal, mit Glück wird ein Mineral frei.',
    },
  },
  capsule: {
    // 用途：页脚加速按钮（两列约 135px，15px 字）与加速弹窗确认按钮｜上限：全角 8／半角 15
    accelerate: 'Vorspulen',
    // 用途：加速提交中的按钮文字｜上限：全角 8／半角 15
    accelerating: 'Wird vorgespult …',
    // 用途：加速弹窗标题，place 为加速对象名（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Vorspulen: {place}',
    // 用途：快捷按钮「最大」（四列约 60px，15px 字）｜上限：全角 4／半角 7
    max: 'Maximum',
    // 用途：加速明细行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    duration: 'Vorspuldauer',
    // 用途：加速明细行标签｜上限：全角 8／半角 15
    cost: 'Kapselbedarf',
    // 用途：加速明细行标签｜上限：全角 8／半角 15
    batches: 'Voraussichtlich fertige Chargen',
    // 用途：无法加速时的说明（13px，宽约 270px）｜上限：全角 20／半角 37
    unusable: 'Vorspulen derzeit unmöglich.',
    // 用途：快捷按钮超出可选上限的禁用原因（17px 浮动提示）｜上限：全角 15／半角 27
    tooMany: 'So viele Zeitkapseln lassen sich hier nicht einsetzen',
    // 用途：快捷按钮超出可选上限且由料坊／工房停工截断时的禁用原因（17px 浮动提示）｜上限：全角 15／半角 27
    stalled: 'Zu wenig Material',
    // 用途：触及胶囊单次消耗上限的快捷按钮禁用原因，amount 为数量（17px 浮动提示）｜上限：全角 15／半角 27
    useLimit: 'Max. {amount} pro Einsatz',
    // 用途：胶囊不足的禁用原因｜上限：全角 15／半角 27
    notEnough: 'Zu wenig Zeitkapseln',
    // 用途：有生产但无法加速的禁用原因｜上限：全角 15／半角 27
    nothingToSpeed: 'Keine beschleunigbare Produktion',
    // 用途：无生产时的禁用原因｜上限：全角 15／半角 27
    idle: 'Derzeit wird nichts produziert',
  },
  chain: {
    // 用途：物品详情与生产链弹窗行标签「当前库存」（15px，宽约 130px）｜上限：全角 8／半角 15
    stock: 'Lagerbestand',
    // 用途：订单物品详情行标签「本单需要」｜上限：全角 8／半角 15
    orderNeed: 'Auftragsbedarf',
    // 用途：件数行值｜上限：全角 8／半角 15
    pieces: '{amount} Stk.',
    // 用途：生产链小标题（17px，宽约 270px）｜上限：全角 15／半角 28
    heading: 'Produktionskette',
    // 用途：生产链节点卡状态，订单所需数量（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    need: 'Bedarf: {amount}',
  },
};
