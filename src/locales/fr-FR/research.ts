// 法国标准法语，覆盖 fr。
// 研究分类：研究页（研究、配方图谱、经营改良三个页签）、配方详情与经营改良详情弹窗、研究结果弹窗、查找节点弹窗，
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: "Niv. {level}",
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: "Points de recherche avancés",
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: "Points de recherche ordinaires",
    // 用途：配方详情与经营改良详情的前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: "Prérequis",
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: "Non rempli",
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: "Confirmer",
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: "Amélioration…",
  },
  reason: {
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: "Niveau du prérequis insuffisant",
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: "Points de recherche avancés insuffisants",
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: "Points de recherche ordinaires insuffisants",
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: "Aucun article débloqué",
  },
  time: {
    // 用途：配方详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: "{s} s",
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: "{m} min",
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: "{m} min {s} s",
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）；研究页品质网格上方品类页签（四等分约 70px）｜上限：全角 4／半角 7
    all: "Tout",
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: "Matières premières",
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: "Intermédiaires",
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: "Produits finis",
  },
  status: {
    // 用途：配方图谱节点状态（树卡片 10.5px，卡内宽约 92px）；研究结果弹窗新配方行值｜上限：全角 8／半角 15
    done: "Débloqué",
  },
  recipe: {
    // 用途：配方详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: "Débloque",
    // 用途：配方详情行标签「品质」，位于「解锁」行下（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    quality: "Qualité",
    // 用途：配方详情「品质」行的值，该品项当前品质等级（值列约 82px，17px 字，右对齐）｜上限：全角 4／半角 8（含 {level} 展开）
    qualityLevel: "Niv. {level}",
    // 用途：配方详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: "Cycle de base",
    // 用途：配方详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: "Durée de base",
    // 用途：配方详情查看直接前置与后续配方的按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: "Recettes liées",
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: "Voir la source",
  },
  quality: {
    fixedUnlockHelp: {
      // 用途：研究页解锁概率旁「？」由研发管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Tu as vu ? On débloque les variétés et recettes de base dans l’ordre, une par tirage ! Après, il faut de la chance !",
      // 用途：研究页解锁概率旁「？」由研发管理员（男）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Chaque tirage débloque la prochaine variété ou recette de base qui te manque. Après, rien ne garantit une nouveauté.",
    },
    // 用途：研究结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: "Résultat de recherche",
    // 用途：研究结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: "Recherches",
    // 用途：研究次数值｜上限：全角 8／半角 15
    times: "{count} tirages",
    // 用途：研究结果弹窗品质提升栏小标题（17px，宽约 270px）｜上限：全角 15／半角 28
    gainsHeading: "Qualité améliorée",
    // 用途：研究结果弹窗新配方栏小标题，排在品质提升栏之前（17px，宽约 270px）｜上限：全角 15／半角 28
    unlockedHeading: "Nouvelle recette !",
    // 用途：研究结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: "+{gain} niv.",
    // 用途：研究页签「解锁新配方概率」行标签，值为百分数（行标签 15px，宽约 180px）｜上限：全角 12／半角 21
    unlockChance: "Chance nouv. recette",
    // 用途：研究一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: "Rechercher une fois",
    // 用途：全部研究按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: "Tout rechercher ({count})",
    // 用途：已解锁品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: "Qualité des articles",
    // 用途：研究页品质网格格子第二行（约 11px，320 宽两列，格内宽约 138px，单行超宽缩字号）｜上限：全角 12／半角 22
    level: "Qualité niv. {level}",
    // 用途：研究页品质网格筛选无结果（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: "Aucun article correspondant",
  },
  tech: {
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockL: 'Débloquer un animal',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockF: 'Débloquer un poisson',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockM: 'Débloquer un minerai',
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: "Niv. {level} · Max.",
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: "Consultable",
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: "Verrouillé",
    // 用途：经营改良详情弹窗底部等级表表头「等级」列（13px 字，列宽约 60px）｜上限：全角 4／半角 8
    tableLevel: "Niveau",
    // 用途：等级表表头「消耗」列，列内为高级研发点图标与费用（13px 字，列宽约 90px）｜上限：全角 4／半角 8
    tableCost: "Coût",
    // 用途：等级表表头「效果」列，列内为该级累计效果数值（13px 字，列宽约 120px）｜上限：全角 4／半角 8
    tableEffect: "Effet",
    // 用途：等级表效果列的倍率写法，{value} 为已格式化倍率数值（如 1.50）｜上限：全角 4／半角 8（不含参数）
    multiplierShort: "×{value}",
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: "{name} niv. {level}",
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: "{name} débloqué",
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
    // 用途：配方笔记，研究解锁新配方的概率｜上限：全角 18／半角 32
    recipeDiscount: "Chance de nouvelle recette",
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: "Multiplicateur de conversion en points de recherche avancés",
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorSpeed: 'Bonus de vitesse de préparation',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refinerySpeed: 'Bonus de vitesse de fabrication',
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
    marketPromotion: "Part d’articles en hausse",
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: "Multiplicateur maximal du prix de vente",
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: "Renouvellements quotidiens des offres du marchand",
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: "Prix du marchand par rapport à l’entrepôt",
    // 用途：商路拓展详情效果行标签，右侧值为并存订单张数｜上限：全角 18／半角 32
    orderExpansion: "Quota +12/niv. · Limite simultanée",
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: "Remplacements de commandes par jour",
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: "Multiplicateur des récompenses de forte valeur et de défi",
    // 用途：商业溢价｜上限：全角 18／半角 32
    commerceMarkup: "Multiplicateur bonus des prix en boutique",
    // 用途：营销筹划｜上限：全角 18／半角 32
    commerceMarketingDiscount: "Remise en pièces de platine (marketing)",
    // 用途：仓储统筹｜上限：全角 18／半角 32
    commerceStorageDiscount: "Remise en pièces de platine (stockage)",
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
    // 用途：经营改良树工具条「只看可升级」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggleTech: "Possible",
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: "Améliorations disponibles uniquement",
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: "Vert · acquis / or · améliorable / total · {count}",
    // 用途：配方图谱缩到色块时的图例，图谱只含已解锁配方，count 为节点数｜上限：全角 22／半角 41
    markerRecipe: "Recettes débloquées · total · {count}",
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: "Brun · prérequis / vert · débloque",
    // 用途：配方图谱图例｜上限：全角 22／半角 41
    legend: "Prérequis en haut · brun : prérequis / vert : débloque",
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: "Aucune amélioration disponible",
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: "Aucune recherche",
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: "Rien à améliorer",
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: "Aucun élément",
  },
};
