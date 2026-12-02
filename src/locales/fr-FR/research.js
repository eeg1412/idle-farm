// 法国标准法语，覆盖 fr。
// 研究分类：研究页（品种配方、品质、经营改良三个页签）、研发详情与经营改良详情弹窗、查找节点弹窗，
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: "Niv. {level}",
    // 用途：金币余额表行名（15px，宽约 120px）｜上限：全角 8／半角 14
    coin: "Pièces d’or",
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: "Points de recherche avancés",
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: "Points de recherche ordinaires",
    // 用途：前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: "Prérequis",
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: "Non rempli",
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: "Confirmer",
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: "Amélioration…",
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: "Pièces d’or insuffisantes",
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: "Il manque {amount} pièces d’or",
    // 用途：研发按钮禁用原因｜上限：全角 15／半角 27
    researchLocked: "Recherche préalable inachevée",
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: "Niveau du prérequis insuffisant",
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: "Points de recherche avancés insuffisants",
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: "Points de recherche ordinaires insuffisants",
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: "Aucune variété étudiée",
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
    all: "Tout",
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: "Matières premières",
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: "Intermédiaires",
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: "Produits finis",
  },
  cropUse: {
    // 用途：查找节点弹窗作物用途筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: "Tous usages",
    // 用途：同上，纺织与染料｜上限：全角 4／半角 7
    textile: "Textile et teintures",
    // 用途：同上，药草｜上限：全角 4／半角 7
    herb: "Herbes",
    // 用途：同上，酿造｜上限：全角 4／半角 7
    brew: "Fermentation",
  },
  statusFilter: {
    // 用途：查找节点弹窗研发状态筛选页签（15px，三列约 85px）｜上限：全角 5／半角 10
    all: "Tous statuts",
    // 用途：同上，已研发｜上限：全角 5／半角 10
    done: "Étudié",
    // 用途：同上，可研发｜上限：全角 5／半角 10
    ready: "Disponible",
  },
  status: {
    // 用途：研发节点状态（树卡片 10.5px，卡内宽约 92px；详情徽章 15px）｜上限：全角 8／半角 15
    done: "Étudié",
    // 用途：同上，可研发｜上限：全角 8／半角 15
    ready: "Disponible",
    // 用途：同上，金币不足｜上限：全角 8／半角 15
    poor: "Or insuffisant",
    // 用途：同上，前置未完成｜上限：全角 8／半角 15
    locked: "Prérequis manquant",
    // 用途：研发前置行值「未研发」（15px，宽约 100px）｜上限：全角 6／半角 12
    notDone: "Non étudié",
  },
  recipe: {
    // 用途：研发详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: "Débloque",
    // 用途：研发详情行标签「单价」｜上限：全角 6／半角 12
    unitPrice: "Prix unitaire",
    // 用途：研发详情行标签「每批总价」｜上限：全角 6／半角 12
    batchTotal: "Valeur du lot",
    // 用途：研发详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: "Cycle de base",
    // 用途：研发详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: "Durée de base",
    // 用途：查看科技树按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: "Arbre de recherche",
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: "Voir la source",
    // 用途：研发按钮（整宽约 270px）｜上限：全角 17／半角 31
    research: "Rechercher",
  },
  quality: {
    // 用途：品质抽取结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: "Résultat des tirages",
    // 用途：抽取结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: "Tirage terminé",
    // 用途：抽取次数值｜上限：全角 8／半角 15
    times: "{count} tirages",
    // 用途：抽取结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: "+{gain} niv.",
    // 用途：品质页说明，各订单普通研发点与每抽消耗（13px，宽约 290px）｜上限：每行全角 22／半角 40，最多 4 行
    note: "Les commandes rapportent des points de recherche ordinaires : ordinaire {normal}, forte valeur {high}, défi {challenge}. Un tirage coûte {cost} points et améliore la qualité d’un article étudié au hasard.",
    // 用途：抽取一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: "Tirer une fois",
    // 用途：全部抽取按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: "Tout tirer ({count})",
    // 用途：已研发品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: "Qualité des articles étudiés",
    // 用途：品质列表行状态（13px，宽约 100px）｜上限：全角 7／半角 14
    level: "Qualité niv. {level}",
  },
  tech: {
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: "Niv. {level} · Max.",
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: "Consultable",
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: "Verrouillé",
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: "{name} niv. {level}",
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: "{name} étudié",
    // 用途：研发树经营改良节点状态，点数不足（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    statusShort: "Niv. {level} · Points insuffisants",
    // 用途：同上，已满级｜上限：全角 8／半角 15
    statusMaxed: "Niv. {level} · Max.",
    // 用途：同上，条件未满足｜上限：全角 8／半角 15
    statusLocked: "Niv. {level} · Verrouillé",
    // 用途：同上，可升级｜上限：全角 8／半角 15
    statusReady: "Niv. {level} · Disponible",
  },
  // 用途：经营改良效果名（详情弹窗效果行标签，15px，宽约 270px 堆叠排列）｜上限：全角 18／半角 32
  techEffects: {
    // 用途：商品配方研发减免｜上限：全角 18／半角 32
    recipeDiscount: "Remise sur la recherche des produits finis",
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: "Multiplicateur de conversion en points de recherche avancés",
    // 用途：工坊提速｜上限：全角 18／半角 32
    workshopSpeed: "Vitesse de préparation et de fabrication",
    // 用途：代管｜上限：全角 18／半角 32
    delegation: "Limite de production hors ligne",
    // 用途：普通研发点倍率｜上限：全角 18／半角 32
    basicResearchRate: "Multiplicateur des points de recherche ordinaires de commande",
    // 用途：农业购置｜上限：全角 18／半角 32
    cropBuy: "Remise à l’achat de champs",
    // 用途：农业升级｜上限：全角 18／半角 32
    cropUpgrade: "Remise sur les améliorations de champs",
    // 用途：农业产量｜上限：全角 18／半角 32
    cropYield: "Rendement des champs par lot",
    // 用途：农业研发｜上限：全角 18／半角 32
    cropResearch: "Remise sur la recherche agricole",
    // 用途：农业加工｜上限：全角 18／半角 32
    cropProcessing: "Vitesse de préparation des matières agricoles",
    // 用途：农业周期｜上限：全角 18／半角 32
    cropCycle: "Vitesse de production des champs",
    // 用途：农业精制｜上限：全角 18／半角 32
    cropRefining: "Vitesse de fabrication des produits agricoles",
    // 用途：畜牧购置｜上限：全角 18／半角 32
    livestockBuy: "Remise à l’achat d’enclos",
    // 用途：畜牧升级｜上限：全角 18／半角 32
    livestockUpgrade: "Remise sur les améliorations d’enclos",
    // 用途：畜牧产量｜上限：全角 18／半角 32
    livestockYield: "Rendement des enclos par lot",
    // 用途：畜牧研发｜上限：全角 18／半角 32
    livestockResearch: "Remise sur la recherche en élevage",
    // 用途：畜牧加工｜上限：全角 18／半角 32
    livestockProcessing: "Vitesse de préparation des matières d’élevage",
    // 用途：畜牧周期｜上限：全角 18／半角 32
    livestockCycle: "Vitesse de production des enclos",
    // 用途：畜牧精制｜上限：全角 18／半角 32
    livestockRefining: "Vitesse de fabrication des produits d’élevage",
    // 用途：水产购置｜上限：全角 18／半角 32
    fishBuy: "Remise à l’achat de bassins",
    // 用途：水产升级｜上限：全角 18／半角 32
    fishUpgrade: "Remise sur les améliorations de bassins",
    // 用途：水产产量｜上限：全角 18／半角 32
    fishYield: "Rendement des bassins par lot",
    // 用途：水产研发｜上限：全角 18／半角 32
    fishResearch: "Remise sur la recherche piscicole",
    // 用途：水产加工｜上限：全角 18／半角 32
    fishProcessing: "Vitesse de préparation des matières piscicoles",
    // 用途：水产周期｜上限：全角 18／半角 32
    fishCycle: "Vitesse de production des bassins",
    // 用途：水产精制｜上限：全角 18／半角 32
    fishRefining: "Vitesse de fabrication des produits piscicoles",
    // 用途：矿业购置｜上限：全角 18／半角 32
    miningBuy: "Remise à l’achat de mines",
    // 用途：矿业升级｜上限：全角 18／半角 32
    miningUpgrade: "Remise sur les améliorations de mines",
    // 用途：矿业产量｜上限：全角 18／半角 32
    miningYield: "Rendement des mines par lot",
    // 用途：矿业研发｜上限：全角 18／半角 32
    miningResearch: "Remise sur la recherche minière",
    // 用途：矿业加工｜上限：全角 18／半角 32
    miningProcessing: "Vitesse de préparation des minéraux",
    // 用途：矿业周期｜上限：全角 18／半角 32
    miningCycle: "Vitesse d’extraction",
    // 用途：矿业精制｜上限：全角 18／半角 32
    miningRefining: "Vitesse de fabrication des produits miniers",
    // 用途：市场预测｜上限：全角 18／半角 32
    marketForecast: "Cours d’ouverture demain",
    // 用途：市场操纵｜上限：全角 18／半角 32
    marketManipulation: "Réinitialisations quotidiennes des cours",
    // 用途：市场推广｜上限：全角 18／半角 32
    marketPromotion: "Probabilité d’une hausse des prix",
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: "Multiplicateur maximal du prix de vente",
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: "Renouvellements quotidiens des offres du marchand",
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: "Prix du marchand par rapport à l’entrepôt",
    // 用途：商路拓展｜上限：全角 18／半角 32
    orderExpansion: "Limites quotidiennes et simultanées des commandes à forte valeur",
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: "Remplacements de commandes par jour",
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: "Multiplicateur des récompenses de forte valeur et de défi",
  },
  finder: {
    // 用途：查找节点弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    title: "Trouver un élément",
    // 用途：查找结果为空（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: "Aucun résultat",
  },
  tree: {
    // 用途：研发树工具条查找按钮（15px，按钮宽约 100px）｜上限：全角 6／半角 12
    find: "Trouver un élément",
    // 用途：研发树工具条「只看可研发」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggle: "Disponible",
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: "Améliorations disponibles uniquement",
    // 用途：研发树图例，仅显示可研发｜上限：全角 22／半角 41
    readyOnlyRecipe: "Recherches disponibles uniquement",
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: "Vert · acquis / or · améliorable / total · {count}",
    // 用途：研发树缩到色块时的图例（品种配方）｜上限：全角 22／半角 41
    markerRecipe: "Vert · acquis / or · disponible / total · {count}",
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: "Brun · prérequis / vert · débloque",
    // 用途：品种配方树图例｜上限：全角 22／半角 41
    legend: "Prérequis en haut · brun : prérequis / vert : débloque",
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: "Aucune amélioration disponible",
    // 用途：研发树空状态，只看可研发｜上限：全角 17／半角 31
    emptyReadyRecipe: "Aucune recherche disponible",
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: "Aucune recherche",
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: "Rien à améliorer",
    // 用途：缩放按钮禁用原因，只看可研发且为空｜上限：全角 15／半角 27
    noneReadyRecipe: "Rien à rechercher",
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: "Aucun élément",
  },
};
