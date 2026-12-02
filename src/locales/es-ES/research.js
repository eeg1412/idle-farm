// Español de España para todas las variantes de español (es).
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Nivel {level}',
    // 用途：金币余额表行名（15px，宽约 120px）｜上限：全角 8／半角 14
    coin: 'Monedas',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'Puntos avanzados de investigación',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Puntos básicos de investigación',
    // 用途：前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Requisitos',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Pendiente',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Confirmar',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Mejorando…',
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: 'Faltan monedas',
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: 'Faltan {amount} monedas',
    // 用途：研发按钮禁用原因｜上限：全角 15／半角 27
    researchLocked: 'Falta investigar los requisitos',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Falta mejorar los requisitos',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'Faltan puntos avanzados de investigación',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Faltan puntos básicos de investigación',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Aún no has investigado ninguna variedad',
  },
  time: {
    // 用途：研发详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: '{s} s',
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: '{m} min',
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: '{m} min {s} s',
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Todo',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Materia',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Intermedio',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Producto',
  },
  cropUse: {
    // 用途：查找节点弹窗作物用途筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Todos los usos',
    // 用途：同上，纺织与染料｜上限：全角 4／半角 7
    textile: 'Tejidos y tintes',
    // 用途：同上，药草｜上限：全角 4／半角 7
    herb: 'Plantas medicinales',
    // 用途：同上，酿造｜上限：全角 4／半角 7
    brew: 'Fermentación',
  },
  statusFilter: {
    // 用途：查找节点弹窗研发状态筛选页签（15px，三列约 85px）｜上限：全角 5／半角 10
    all: 'Todos los estados',
    // 用途：同上，已研发｜上限：全角 5／半角 10
    done: 'Investigado',
    // 用途：同上，可研发｜上限：全角 5／半角 10
    ready: 'Disponible',
  },
  status: {
    // 用途：研发节点状态（树卡片 10.5px，卡内宽约 92px；详情徽章 15px）｜上限：全角 8／半角 15
    done: 'Investigado',
    // 用途：同上，可研发｜上限：全角 8／半角 15
    ready: 'Disponible',
    // 用途：同上，金币不足｜上限：全角 8／半角 15
    poor: 'Faltan monedas',
    // 用途：同上，前置未完成｜上限：全角 8／半角 15
    locked: 'Faltan requisitos',
    // 用途：研发前置行值「未研发」（15px，宽约 100px）｜上限：全角 6／半角 12
    notDone: 'Sin investigar',
  },
  recipe: {
    // 用途：研发详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Desbloquea',
    // 用途：研发详情行标签「单价」｜上限：全角 6／半角 12
    unitPrice: 'Precio unitario',
    // 用途：研发详情行标签「每批总价」｜上限：全角 6／半角 12
    batchTotal: 'Valor del lote',
    // 用途：研发详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Ciclo base',
    // 用途：研发详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Tiempo base',
    // 用途：查看科技树按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Ver árbol',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Ver origen',
    // 用途：研发按钮（整宽约 270px）｜上限：全角 17／半角 31
    research: 'Investigar',
  },
  quality: {
    // 用途：品质抽取结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Resultado del sorteo',
    // 用途：抽取结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Sorteo completado',
    // 用途：抽取次数值｜上限：全角 8／半角 15
    times: '{count} tiradas',
    // 用途：抽取结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} niv.',
    // 用途：品质页说明，各订单普通研发点与每抽消耗（13px，宽约 290px）｜上限：每行全角 22／半角 40，最多 4 行
    note: 'Cada pedido da puntos básicos de investigación: normal {normal}, alto valor {high} y desafío {challenge}. Cada tirada gasta {cost} puntos y mejora la calidad de un artículo investigado al azar.',
    // 用途：抽取一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Una tirada',
    // 用途：全部抽取按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Todas ({count})',
    // 用途：已研发品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Calidad de los artículos investigados',
    // 用途：品质列表行状态（13px，宽约 100px）｜上限：全角 7／半角 14
    level: 'Calidad {level}',
  },
  tech: {
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Nivel {level} · Máx.',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Consultar',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Bloqueado',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} · Niv. {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: 'Investigado: {name}',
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
    // 用途：商品配方研发减免｜上限：全角 18／半角 32
    recipeDiscount: 'Descuento al investigar recetas de productos',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Factor de conversión de producción a puntos avanzados de investigación',
    // 用途：工坊提速｜上限：全角 18／半角 32
    workshopSpeed: 'Velocidad de procesado y fabricación',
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
    // 用途：农业研发｜上限：全角 18／半角 32
    cropResearch: 'Descuento al investigar cultivos y recetas agrícolas',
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
    // 用途：畜牧研发｜上限：全角 18／半角 32
    livestockResearch: 'Descuento al investigar ganado y recetas ganaderas',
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
    // 用途：水产研发｜上限：全角 18／半角 32
    fishResearch: 'Descuento al investigar especies y recetas acuícolas',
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
    // 用途：矿业研发｜上限：全角 18／半角 32
    miningResearch: 'Descuento al investigar minerales y recetas mineras',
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
    marketPromotion: 'Probabilidad de subida cuando el precio cambia',
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Factor máximo de los nuevos precios',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Renovaciones diarias del mercader',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Precio del mercader respecto al del almacén',
    // 用途：商路拓展｜上限：全角 18／半角 32
    orderExpansion: 'Límites diario y simultáneo de pedidos de alto valor',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Cambios de pedido por día',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Factor de recompensa de pedidos de alto valor y desafíos',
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
    // 用途：研发树工具条「只看可研发」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggle: 'Disponible',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Solo mejoras disponibles',
    // 用途：研发树图例，仅显示可研发｜上限：全角 22／半角 41
    readyOnlyRecipe: 'Solo investigaciones disponibles',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Verde: completo · oro: mejorable · {count} en total',
    // 用途：研发树缩到色块时的图例（品种配方）｜上限：全角 22／半角 41
    markerRecipe: 'Verde: completo · oro: investigable · {count} en total',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Marrón: requisitos · verde: siguientes',
    // 用途：品种配方树图例｜上限：全角 22／半角 41
    legend: 'Requisitos arriba · marrón: anteriores · verde: siguientes',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'No hay mejoras disponibles',
    // 用途：研发树空状态，只看可研发｜上限：全角 17／半角 31
    emptyReadyRecipe: 'No hay investigaciones disponibles',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'No hay proyectos de investigación',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Sin mejoras',
    // 用途：缩放按钮禁用原因，只看可研发且为空｜上限：全角 15／半角 27
    noneReadyRecipe: 'Sin investigaciones',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Aún vacío',
  },
};
