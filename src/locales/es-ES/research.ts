// Español de España para todas las variantes de español (es).
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Nivel {level}',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'Puntos avanzados de investigación',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Puntos básicos de investigación',
    // 用途：配方详情与经营改良详情的前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Requisitos',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Pendiente',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Confirmar',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Mejorando…',
  },
  reason: {
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Falta mejorar los requisitos',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'Faltan puntos avanzados de investigación',
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Faltan puntos básicos de investigación',
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Nada desbloqueado aún',
  },
  time: {
    // 用途：配方详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: '{s} s',
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: '{m} min',
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: '{m} min {s} s',
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）；研究页品质网格上方品类页签（四等分约 70px）｜上限：全角 4／半角 7
    all: 'Todo',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Materia',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Intermedio',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Producto',
  },
  status: {
    // 用途：配方图谱节点状态（树卡片 10.5px，卡内宽约 92px）；研究结果弹窗新配方行值｜上限：全角 8／半角 15
    done: 'Desbloqueado',
  },
  recipe: {
    // 用途：配方详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Desbloquea',
    // 用途：配方详情行标签「品质」，位于「解锁」行下（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    quality: 'Calidad',
    // 用途：配方详情「品质」行的值，该品项当前品质等级（值列约 82px，17px 字，右对齐）｜上限：全角 4／半角 8（含 {level} 展开）
    qualityLevel: 'Nv. {level}',
    // 用途：配方详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Ciclo base',
    // 用途：配方详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Tiempo base',
    // 用途：配方详情查看直接前置与后续配方的按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Ver recetas relacionadas',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Ver origen',
  },
  quality: {
    fixedUnlockHelp: {
      // 用途：研究页解锁概率旁「？」由研发管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¿Te has fijado? ¡Las variedades y recetas iniciales salen en orden, una por investigación! Luego ya es cuestión de suerte.',
      // 用途：研究页解锁概率旁「？」由研发管理员（男）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Las variedades y recetas iniciales salen por orden, de una en una, sin repetir. Después no siempre sale algo nuevo.',
    },
    // 用途：研究结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Resultado',
    // 用途：研究结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Investigaciones',
    // 用途：研究次数值｜上限：全角 8／半角 15
    times: '{count} tiradas',
    // 用途：研究结果弹窗品质提升栏小标题（17px，宽约 270px）｜上限：全角 15／半角 28
    gainsHeading: 'Mejora de calidad',
    // 用途：研究结果弹窗新配方栏小标题，排在品质提升栏之前（17px，宽约 270px）｜上限：全角 15／半角 28
    unlockedHeading: '¡Receta nueva!',
    // 用途：研究结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} niv.',
    // 用途：研究页签「解锁新配方概率」行标签，值为百分数（行标签 15px，宽约 180px）｜上限：全角 12／半角 21
    unlockChance: 'Prob. de receta nueva',
    // 用途：研究一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Investigar una vez',
    // 用途：全部研究按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Investigar todo ({count})',
    // 用途：已解锁品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Calidad de artículos',
    // 用途：研究页品质网格格子第二行（约 11px，320 宽两列，格内宽约 138px，单行超宽缩字号）｜上限：全角 12／半角 22
    level: 'Calidad {level}',
    // 用途：研究页品质网格筛选无结果（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Sin artículos que coincidan',
  },
  tech: {
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockL: 'Desbloquea un animal',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockF: 'Desbloquea un pez',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockM: 'Desbloquear mineral',
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Nivel {level} · Máx.',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Consultar',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Bloqueado',
    // 用途：经营改良详情弹窗底部等级表表头「等级」列（13px 字，列宽约 60px）｜上限：全角 4／半角 8
    tableLevel: 'Nivel',
    // 用途：等级表表头「消耗」列，列内为高级研发点图标与费用（13px 字，列宽约 90px）｜上限：全角 4／半角 8
    tableCost: 'Coste',
    // 用途：等级表表头「效果」列，列内为该级累计效果数值（13px 字，列宽约 120px）｜上限：全角 4／半角 8
    tableEffect: 'Efecto',
    // 用途：等级表效果列的倍率写法，{value} 为已格式化倍率数值（如 1.50）｜上限：全角 4／半角 8（不含参数）
    multiplierShort: '×{value}',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} · Niv. {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: 'Desbloqueado: {name}',
    // 用途：研发树经营改良节点状态，点数不足（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    statusShort: 'Niv. {level} · Sin puntos',
    // 用途：同上，已满级｜上限：全角 8／半角 15
    statusMaxed: 'Niv. {level} · Máx.',
    // 用途：同上，条件未满足｜上限：全角 8／半角 15
    statusLocked: 'Niv. {level} · Faltan requisitos',
    // 用途：同上，可升级｜上限：全角 8／半角 15
    statusReady: 'Niv. {level} · Mejorable',
  },
  // 用途：经营改良效果名（详情弹窗效果行标签，15px，宽约 270px 堆叠排列）｜上限：全角 18／半角 32
  techEffects: {
    // 用途：配方笔记，研究解锁新配方的概率｜上限：全角 18／半角 32
    recipeDiscount: 'Probabilidad de receta nueva',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Factor de conversión de producción a puntos avanzados de investigación',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorSpeed: 'Bono de rapidez de procesado',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refinerySpeed: 'Bono de rapidez de fabricación',
    // 用途：代管｜上限：全角 18／半角 32
    delegation: 'Límite de progreso sin conexión',
    // 用途：普通研发点倍率｜上限：全角 18／半角 32
    basicResearchRate: 'Factor de puntos básicos de investigación por pedido',
    // 用途：农业购置｜上限：全角 18／半角 32
    cropBuy: 'Descuento al comprar campos',
    // 用途：农业升级｜上限：全角 18／半角 32
    cropUpgrade: 'Descuento al mejorar campos',
    // 用途：农业产量｜上限：全角 18／半角 32
    cropYield: 'Producción por lote en campos',
    // 用途：农业加工｜上限：全角 18／半角 32
    cropProcessing: 'Velocidad de procesado agrícola',
    // 用途：农业周期｜上限：全角 18／半角 32
    cropCycle: 'Velocidad de cultivo',
    // 用途：农业精制｜上限：全角 18／半角 32
    cropRefining: 'Velocidad de fabricación agrícola',
    // 用途：畜牧购置｜上限：全角 18／半角 32
    livestockBuy: 'Descuento al comprar granjas',
    // 用途：畜牧升级｜上限：全角 18／半角 32
    livestockUpgrade: 'Descuento al mejorar granjas',
    // 用途：畜牧产量｜上限：全角 18／半角 32
    livestockYield: 'Producción por lote en granjas',
    // 用途：畜牧加工｜上限：全角 18／半角 32
    livestockProcessing: 'Velocidad de procesado ganadero',
    // 用途：畜牧周期｜上限：全角 18／半角 32
    livestockCycle: 'Velocidad de cría de ganado',
    // 用途：畜牧精制｜上限：全角 18／半角 32
    livestockRefining: 'Velocidad de fabricación ganadera',
    // 用途：水产购置｜上限：全角 18／半角 32
    fishBuy: 'Descuento al comprar estanques',
    // 用途：水产升级｜上限：全角 18／半角 32
    fishUpgrade: 'Descuento al mejorar estanques',
    // 用途：水产产量｜上限：全角 18／半角 32
    fishYield: 'Producción por lote en estanques',
    // 用途：水产加工｜上限：全角 18／半角 32
    fishProcessing: 'Velocidad de procesado acuícola',
    // 用途：水产周期｜上限：全角 18／半角 32
    fishCycle: 'Velocidad de cría de peces',
    // 用途：水产精制｜上限：全角 18／半角 32
    fishRefining: 'Velocidad de fabricación acuícola',
    // 用途：矿业购置｜上限：全角 18／半角 32
    miningBuy: 'Descuento al comprar minas',
    // 用途：矿业升级｜上限：全角 18／半角 32
    miningUpgrade: 'Descuento al mejorar minas',
    // 用途：矿业产量｜上限：全角 18／半角 32
    miningYield: 'Producción por lote en minas',
    // 用途：矿业加工｜上限：全角 18／半角 32
    miningProcessing: 'Velocidad de procesado minero',
    // 用途：矿业周期｜上限：全角 18／半角 32
    miningCycle: 'Velocidad de extracción',
    // 用途：矿业精制｜上限：全角 18／半角 32
    miningRefining: 'Velocidad de fabricación minera',
    // 用途：市场预测｜上限：全角 18／半角 32
    marketForecast: 'Primeros precios de mañana',
    // 用途：市场操纵｜上限：全角 18／半角 32
    marketManipulation: 'Cambios de precios por día',
    // 用途：市场推广｜上限：全角 18／半角 32
    marketPromotion: "Cuota de artículos al alza",
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Factor máximo de los nuevos precios',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Renovaciones diarias del mercader',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Precio del mercader respecto al del almacén',
    // 用途：商路拓展详情效果行标签，右侧值为并存订单张数｜上限：全角 18／半角 32
    orderExpansion: 'Cupo +12/nivel · Límite simultáneo',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Cambios de pedido por día',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Factor de recompensa de pedidos de alto valor y desafíos',
    // 用途：商业溢价｜上限：全角 18／半角 32
    commerceMarkup: 'Multiplicador extra del precio en tiendas',
    // 用途：营销筹划｜上限：全角 18／半角 32
    commerceMarketingDiscount: 'Descuento en conchas al mejorar marketing',
    // 用途：仓储统筹｜上限：全角 18／半角 32
    commerceStorageDiscount: 'Descuento en conchas al mejorar stock',
  },
  finder: {
    // 用途：查找节点弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Buscar',
    // 用途：查找结果为空（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Sin resultados',
  },
  tree: {
    // 用途：研发树工具条查找按钮（15px，按钮宽约 100px）｜上限：全角 6／半角 12
    find: 'Buscar',
    // 用途：经营改良树工具条「只看可升级」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggleTech: 'Mejora',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Solo mejoras disponibles',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Verde: completo · oro: mejorable · {count} en total',
    // 用途：配方图谱缩到色块时的图例，图谱只含已解锁配方，count 为节点数｜上限：全角 22／半角 41
    markerRecipe: 'Recetas desbloqueadas · {count} en total',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Marrón: requisitos · verde: siguientes',
    // 用途：配方图谱图例｜上限：全角 22／半角 41
    legend: 'Requisitos arriba · marrón: anteriores · verde: siguientes',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'No hay mejoras disponibles',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'No hay proyectos de investigación',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Sin mejoras',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Aún vacío',
  },
};
