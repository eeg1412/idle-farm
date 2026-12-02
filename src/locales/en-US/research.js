// 研究分类：研究页（品种配方、品质、经营改良三个页签）、研发详情与经营改良详情弹窗、查找节点弹窗， 本包供所有英语用户使用，以美国英语为准。
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: "Lv. {level}",
    // 用途：金币余额表行名（15px，宽约 120px）｜上限：全角 8／半角 14
    coin: "Coins",
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: "Advanced Research Points",
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: "Research Points",
    // 用途：前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: "Prerequisites",
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: "Unmet",
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: "Confirm Upgrade",
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: "Upgrading…",
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: "Not enough Coins",
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: "Need {amount} more Coins",
    // 用途：研发按钮禁用原因｜上限：全角 15／半角 27
    researchLocked: "Prerequisite research incomplete",
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: "Prerequisite upgrade level too low",
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: "Not enough Advanced Research Points",
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: "Not enough Research Points",
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: "No varieties researched yet",
  },
  time: {
    // 用途：研发详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: "{s} s",
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: "{m} min",
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: "{m} min {s} s",
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: "All",
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: "Raw",
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: "Inputs",
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: "Goods",
  },
  cropUse: {
    // 用途：查找节点弹窗作物用途筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: "Any Use",
    // 用途：同上，纺织与染料｜上限：全角 4／半角 7
    textile: "Textile",
    // 用途：同上，药草｜上限：全角 4／半角 7
    herb: "Herbs",
    // 用途：同上，酿造｜上限：全角 4／半角 7
    brew: "Brew",
  },
  statusFilter: {
    // 用途：查找节点弹窗研发状态筛选页签（15px，三列约 85px）｜上限：全角 5／半角 10
    all: "Any Status",
    // 用途：同上，已研发｜上限：全角 5／半角 10
    done: "Researched",
    // 用途：同上，可研发｜上限：全角 5／半角 10
    ready: "Available",
  },
  status: {
    // 用途：研发节点状态（树卡片 10.5px，卡内宽约 92px；详情徽章 15px）｜上限：全角 8／半角 15
    done: "Researched",
    // 用途：同上，可研发｜上限：全角 8／半角 15
    ready: "Ready",
    // 用途：同上，金币不足｜上限：全角 8／半角 15
    poor: "Need Coins",
    // 用途：同上，前置未完成｜上限：全角 8／半角 15
    locked: "Prerequisite",
    // 用途：研发前置行值「未研发」（15px，宽约 100px）｜上限：全角 6／半角 12
    notDone: "Unresearched",
  },
  recipe: {
    // 用途：研发详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: "Unlocks",
    // 用途：研发详情行标签「单价」｜上限：全角 6／半角 12
    unitPrice: "Unit Price",
    // 用途：研发详情行标签「每批总价」｜上限：全角 6／半角 12
    batchTotal: "Batch Total",
    // 用途：研发详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: "Base Cycle",
    // 用途：研发详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: "Base Time",
    // 用途：查看科技树按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: "View Tech Tree",
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: "View Source",
    // 用途：研发按钮（整宽约 270px）｜上限：全角 17／半角 31
    research: "Research",
  },
  quality: {
    // 用途：品质抽取结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: "Quality Draw Results",
    // 用途：抽取结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: "Draw Complete",
    // 用途：抽取次数值｜上限：全角 8／半角 15
    times: "{count} draws",
    // 用途：抽取结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: "+{gain} Lv.",
    // 用途：品质页说明，各订单普通研发点与每抽消耗（13px，宽约 290px）｜上限：每行全角 22／半角 40，最多 4 行
    note: "Deliver orders for Research Points: Normal {normal}, High-Value {high}, Challenge {challenge}. Each draw costs {cost} points and raises the quality of one random researched item.",
    // 用途：抽取一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: "Draw Once",
    // 用途：全部抽取按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: "Draw All ({count})",
    // 用途：已研发品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: "Researched Item Quality",
    // 用途：品质列表行状态（13px，宽约 100px）｜上限：全角 7／半角 14
    level: "Quality Lv. {level}",
  },
  tech: {
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: "Lv. {level} · Max",
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: "Viewable",
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: "Locked",
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: "{name} Lv. {level}",
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: "{name} researched",
    // 用途：研发树经营改良节点状态，点数不足（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    statusShort: "Lv. {level} · Need Points",
    // 用途：同上，已满级｜上限：全角 8／半角 15
    statusMaxed: "Lv. {level} · Max",
    // 用途：同上，条件未满足｜上限：全角 8／半角 15
    statusLocked: "Lv. {level} · Locked",
    // 用途：同上，可升级｜上限：全角 8／半角 15
    statusReady: "Lv. {level} · Ready",
  },
  // 用途：经营改良效果名（详情弹窗效果行标签，15px，宽约 270px 堆叠排列）｜上限：全角 18／半角 32
  techEffects: {
    // 用途：商品配方研发减免｜上限：全角 18／半角 32
    recipeDiscount: "Product recipe research discount",
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: "Advanced point appraisal rate",
    // 用途：工坊提速｜上限：全角 18／半角 32
    workshopSpeed: "Workshop speed bonus",
    // 用途：代管｜上限：全角 18／半角 32
    delegation: "Offline progress limit",
    // 用途：普通研发点倍率｜上限：全角 18／半角 32
    basicResearchRate: "Order Research Point multiplier",
    // 用途：农业购置｜上限：全角 18／半角 32
    cropBuy: "Land purchase discount",
    // 用途：农业升级｜上限：全角 18／半角 32
    cropUpgrade: "Field upgrade discount",
    // 用途：农业产量｜上限：全角 18／半角 32
    cropYield: "Field yield bonus",
    // 用途：农业研发｜上限：全角 18／半角 32
    cropResearch: "Crop & recipe research discount",
    // 用途：农业加工｜上限：全角 18／半角 32
    cropProcessing: "Crop intermediate processing speed bonus",
    // 用途：农业周期｜上限：全角 18／半角 32
    cropCycle: "Field production speed bonus",
    // 用途：农业精制｜上限：全角 18／半角 32
    cropRefining: "Crop product crafting speed bonus",
    // 用途：畜牧购置｜上限：全角 18／半角 32
    livestockBuy: "Pen purchase discount",
    // 用途：畜牧升级｜上限：全角 18／半角 32
    livestockUpgrade: "Pen upgrade discount",
    // 用途：畜牧产量｜上限：全角 18／半角 32
    livestockYield: "Livestock yield bonus",
    // 用途：畜牧研发｜上限：全角 18／半角 32
    livestockResearch: "Breed & recipe research discount",
    // 用途：畜牧加工｜上限：全角 18／半角 32
    livestockProcessing: "Livestock intermediate processing speed bonus",
    // 用途：畜牧周期｜上限：全角 18／半角 32
    livestockCycle: "Livestock production speed bonus",
    // 用途：畜牧精制｜上限：全角 18／半角 32
    livestockRefining: "Livestock product crafting speed bonus",
    // 用途：水产购置｜上限：全角 18／半角 32
    fishBuy: "Fishery purchase discount",
    // 用途：水产升级｜上限：全角 18／半角 32
    fishUpgrade: "Fishery upgrade discount",
    // 用途：水产产量｜上限：全角 18／半角 32
    fishYield: "Fishery yield bonus",
    // 用途：水产研发｜上限：全角 18／半角 32
    fishResearch: "Fish & recipe research discount",
    // 用途：水产加工｜上限：全角 18／半角 32
    fishProcessing: "Fishery intermediate processing speed bonus",
    // 用途：水产周期｜上限：全角 18／半角 32
    fishCycle: "Fishery production speed bonus",
    // 用途：水产精制｜上限：全角 18／半角 32
    fishRefining: "Fishery product crafting speed bonus",
    // 用途：矿业购置｜上限：全角 18／半角 32
    miningBuy: "Mine purchase discount",
    // 用途：矿业升级｜上限：全角 18／半角 32
    miningUpgrade: "Mine upgrade discount",
    // 用途：矿业产量｜上限：全角 18／半角 32
    miningYield: "Mine yield bonus",
    // 用途：矿业研发｜上限：全角 18／半角 32
    miningResearch: "Ore & recipe research discount",
    // 用途：矿业加工｜上限：全角 18／半角 32
    miningProcessing: "Mining intermediate processing speed bonus",
    // 用途：矿业周期｜上限：全角 18／半角 32
    miningCycle: "Mining speed bonus",
    // 用途：矿业精制｜上限：全角 18／半角 32
    miningRefining: "Mining product crafting speed bonus",
    // 用途：市场预测｜上限：全角 18／半角 32
    marketForecast: "Tomorrow's opening prices",
    // 用途：市场操纵｜上限：全角 18／半角 32
    marketManipulation: "Daily price resets",
    // 用途：市场推广｜上限：全角 18／半角 32
    marketPromotion: "Chance of price increases",
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: "Max market price multiplier",
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: "Daily merchant restocks",
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: "Merchant price rate",
    // 用途：商路拓展｜上限：全角 18／半角 32
    orderExpansion: "Daily/active High-Value caps",
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: "Daily order replacements",
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: "High/Challenge reward multiplier",
  },
  finder: {
    // 用途：查找节点弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    title: "Find Node",
    // 用途：查找结果为空（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: "No matching nodes",
  },
  tree: {
    // 用途：研发树工具条查找按钮（15px，按钮宽约 100px）｜上限：全角 6／半角 12
    find: "Find Node",
    // 用途：研发树工具条「只看可研发」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggle: "Ready",
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: "Show available upgrades only",
    // 用途：研发树图例，仅显示可研发｜上限：全角 22／半角 41
    readyOnlyRecipe: "Show available research only",
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: "Green: done · Gold: can upgrade · {count} total",
    // 用途：研发树缩到色块时的图例（品种配方）｜上限：全角 22／半角 41
    markerRecipe: "Green: done · Gold: can research · {count} total",
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: "Brown: prerequisites · Green: unlocks",
    // 用途：品种配方树图例｜上限：全角 22／半角 41
    legend: "Prerequisites above · Brown: prerequisites · Green: unlocks",
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: "No upgrades available",
    // 用途：研发树空状态，只看可研发｜上限：全角 17／半角 31
    emptyReadyRecipe: "No research available",
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: "No research yet",
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: "Nothing to upgrade now",
    // 用途：缩放按钮禁用原因，只看可研发且为空｜上限：全角 15／半角 27
    noneReadyRecipe: "Nothing to research now",
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: "Nothing here yet",
  },
};
