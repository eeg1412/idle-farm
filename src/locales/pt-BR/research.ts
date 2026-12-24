// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。研究分类：研究页（研究、配方图谱、经营改良三个页签）、配方详情与经营改良详情弹窗、研究结果弹窗、查找节点弹窗，
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Nív. {level}',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'Pontos de pesquisa avançados',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Pontos de pesquisa básicos',
    // 用途：配方详情与经营改良详情的前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Pré-requisitos',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Pendente',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Confirmar melhoria',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Melhorando…',
  },
  reason: {
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Nível de tecnologia prévia insuficiente',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'Pontos de pesquisa avançados insuficientes',
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Pontos de pesquisa básicos insuficientes',
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Nenhum item desbloqueado',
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
    all: 'Tudo',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Matéria-prima',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Intermediário',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Produto',
  },
  status: {
    // 用途：配方图谱节点状态（树卡片 10.5px，卡内宽约 92px）；研究结果弹窗新配方行值｜上限：全角 8／半角 15
    done: 'Desbloqueado',
  },
  recipe: {
    // 用途：配方详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Desbloqueio',
    // 用途：配方详情行标签「品质」，位于「解锁」行下（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    quality: 'Qualidade',
    // 用途：配方详情「品质」行的值，该品项当前品质等级（值列约 82px，17px 字，右对齐）｜上限：全角 4／半角 8（含 {level} 展开）
    qualityLevel: 'Nív. {level}',
    // 用途：配方详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Ciclo base',
    // 用途：配方详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Duração base',
    // 用途：配方详情查看直接前置与后续配方的按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Ver receitas anteriores e seguintes',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Ver origem',
  },
  quality: {
    fixedUnlockHelp: {
      // 用途：研究页解锁概率旁「？」由研发管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Viu a sequência? Cada pesquisa libera a próxima variedade ou receita inicial! Depois, só com sorte sai novidade!',
      // 用途：研究页解锁概率旁「？」由研发管理员（男）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Há uma ordem fixa. A pesquisa pula o que você tem e libera o próximo item inicial. Depois, nem sempre sai algo novo.',
    },
    // 用途：研究结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Resultado da pesquisa',
    // 用途：研究结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Pesquisas',
    // 用途：研究次数值｜上限：全角 8／半角 15
    times: '{count} sorteio(s)',
    // 用途：研究结果弹窗品质提升栏小标题（17px，宽约 270px）｜上限：全角 15／半角 28
    gainsHeading: 'Qualidade melhorada',
    // 用途：研究结果弹窗新配方栏小标题，排在品质提升栏之前（17px，宽约 270px）｜上限：全角 15／半角 28
    unlockedHeading: 'Nova receita obtida!',
    // 用途：研究结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} nív.',
    // 用途：研究页签「解锁新配方概率」行标签，值为百分数（行标签 15px，宽约 180px）｜上限：全角 12／半角 21
    unlockChance: 'Chance de nova receita',
    // 用途：研究一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Pesquisar 1 vez',
    // 用途：全部研究按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Pesquisar tudo ({count})',
    // 用途：已解锁品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Qualidade dos itens desbloqueados',
    // 用途：研究页品质网格格子第二行（约 11px，320 宽两列，格内宽约 138px，单行超宽缩字号）｜上限：全角 12／半角 22
    level: 'Qualidade nív. {level}',
    // 用途：研究页品质网格筛选无结果（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Nenhum item para o filtro',
  },
  tech: {
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockL: 'Libere um animal',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockF: 'Libere um peixe',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockM: 'Libere um mineral',
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Nív. {level} · Máximo',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Disponível para consulta',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Bloqueado',
    // 用途：经营改良详情弹窗底部等级表表头「等级」列（13px 字，列宽约 60px）｜上限：全角 4／半角 8
    tableLevel: 'Nível',
    // 用途：等级表表头「消耗」列，列内为高级研发点图标与费用（13px 字，列宽约 90px）｜上限：全角 4／半角 8
    tableCost: 'Custo',
    // 用途：等级表表头「效果」列，列内为该级累计效果数值（13px 字，列宽约 120px）｜上限：全角 4／半角 8
    tableEffect: 'Efeito',
    // 用途：等级表效果列的倍率写法，{value} 为已格式化倍率数值（如 1.50）｜上限：全角 4／半角 8（不含参数）
    multiplierShort: '×{value}',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} · Nív. {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: 'Desbloqueado · {name}',
    // 用途：研发树经营改良节点状态，点数不足（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    statusShort: 'Nív. {level} · Faltam pontos',
    // 用途：同上，已满级｜上限：全角 8／半角 15
    statusMaxed: 'Nív. {level} · Máximo',
    // 用途：同上，条件未满足｜上限：全角 8／半角 15
    statusLocked: 'Nív. {level} · Requisitos pendentes',
    // 用途：同上，可升级｜上限：全角 8／半角 15
    statusReady: 'Nív. {level} · Pode melhorar',
  },
  // 用途：经营改良效果名（详情弹窗效果行标签，15px，宽约 270px 堆叠排列）｜上限：全角 18／半角 32
  techEffects: {
    // 用途：配方笔记，研究解锁新配方的概率｜上限：全角 18／半角 32
    recipeDiscount: 'Chance de nova receita na pesquisa',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Multiplicador de pontos de pesquisa avançados da produção futura',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorSpeed: 'Bônus de rapidez no processamento',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refinerySpeed: 'Bônus de rapidez na fabricação',
    // 用途：代管｜上限：全角 18／半角 32
    delegation: 'Limite de produção offline',
    // 用途：普通研发点倍率｜上限：全角 18／半角 32
    basicResearchRate: 'Multiplicador de pontos de pesquisa básicos por entrega',
    // 用途：农业购置｜上限：全角 18／半角 32
    cropBuy: 'Desconto na compra de terrenos',
    // 用途：农业升级｜上限：全角 18／半角 32
    cropUpgrade: 'Desconto na melhoria de terrenos',
    // 用途：农业产量｜上限：全角 18／半角 32
    cropYield: 'Bônus de produção por lote na lavoura',
    // 用途：农业加工｜上限：全角 18／半角 32
    cropProcessing: 'Bônus de velocidade no processamento de intermediários agrícolas',
    // 用途：农业周期｜上限：全角 18／半角 32
    cropCycle: 'Bônus de velocidade da lavoura',
    // 用途：农业精制｜上限：全角 18／半角 32
    cropRefining: 'Bônus de velocidade na fabricação de produtos agrícolas',
    // 用途：畜牧购置｜上限：全角 18／半角 32
    livestockBuy: 'Desconto na compra de criatórios',
    // 用途：畜牧升级｜上限：全角 18／半角 32
    livestockUpgrade: 'Desconto na melhoria de criatórios',
    // 用途：畜牧产量｜上限：全角 18／半角 32
    livestockYield: 'Bônus de produção por lote no criatório',
    // 用途：畜牧加工｜上限：全角 18／半角 32
    livestockProcessing: 'Bônus de velocidade no processamento de intermediários pecuários',
    // 用途：畜牧周期｜上限：全角 18／半角 32
    livestockCycle: 'Bônus de velocidade do criatório',
    // 用途：畜牧精制｜上限：全角 18／半角 32
    livestockRefining: 'Bônus de velocidade na fabricação de produtos pecuários',
    // 用途：水产购置｜上限：全角 18／半角 32
    fishBuy: 'Desconto na compra de viveiros',
    // 用途：水产升级｜上限：全角 18／半角 32
    fishUpgrade: 'Desconto na melhoria de viveiros',
    // 用途：水产产量｜上限：全角 18／半角 32
    fishYield: 'Bônus de produção por lote no viveiro',
    // 用途：水产加工｜上限：全角 18／半角 32
    fishProcessing: 'Bônus de velocidade no processamento de intermediários de pescado',
    // 用途：水产周期｜上限：全角 18／半角 32
    fishCycle: 'Bônus de velocidade na criação de peixes',
    // 用途：水产精制｜上限：全角 18／半角 32
    fishRefining: 'Bônus de velocidade na fabricação de produtos de pescado',
    // 用途：矿业购置｜上限：全角 18／半角 32
    miningBuy: 'Desconto na compra de minas',
    // 用途：矿业升级｜上限：全角 18／半角 32
    miningUpgrade: 'Desconto na melhoria de minas',
    // 用途：矿业产量｜上限：全角 18／半角 32
    miningYield: 'Bônus de produção por lote na mina',
    // 用途：矿业加工｜上限：全角 18／半角 32
    miningProcessing: 'Bônus de velocidade no processamento de intermediários minerais',
    // 用途：矿业周期｜上限：全角 18／半角 32
    miningCycle: 'Bônus de velocidade de extração na mina',
    // 用途：矿业精制｜上限：全角 18／半角 32
    miningRefining: 'Bônus de velocidade na fabricação de produtos minerais',
    // 用途：市场预测｜上限：全角 18／半角 32
    marketForecast: 'Primeira cotação de amanhã',
    // 用途：市场操纵｜上限：全角 18／半角 32
    marketManipulation: 'Redefinições diárias de cotação',
    // 用途：市场推广｜上限：全角 18／半角 32
    marketPromotion: "Parcela de itens em alta",
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Multiplicador máximo de venda na nova cotação',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Renovações manuais diárias do mercador',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Preço do mercador em relação ao armazém',
    // 用途：商路拓展详情效果行标签，右侧值为并存订单张数｜上限：全角 18／半角 32
    orderExpansion: 'Cota +12/nível · Limite simultâneo',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Trocas de pedido por dia',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Multiplicador de pagamento dos pedidos premium e desafio',
    // 用途：商业溢价｜上限：全角 18／半角 32
    commerceMarkup: 'Multiplicador extra de preço nas lojas',
    // 用途：营销筹划｜上限：全角 18／半角 32
    commerceMarketingDiscount: 'Desconto em platina no marketing da loja',
    // 用途：仓储统筹｜上限：全角 18／半角 32
    commerceStorageDiscount: 'Desconto em platina no estoque da loja',
  },
  finder: {
    // 用途：查找节点弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Buscar opções',
    // 用途：查找结果为空（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Nenhum resultado para o filtro',
  },
  tree: {
    // 用途：研发树工具条查找按钮（15px，按钮宽约 100px）｜上限：全角 6／半角 12
    find: 'Buscar opções',
    // 用途：经营改良树工具条「只看可升级」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggleTech: 'Evoluível',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Só melhorias disponíveis',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Verde · Concluído | Dourado · Pode melhorar | Total {count}',
    // 用途：配方图谱缩到色块时的图例，图谱只含已解锁配方，count 为节点数｜上限：全角 22／半角 41
    markerRecipe: 'Receitas liberadas · Total {count}',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Marrom · Pré-requisito | Verde · Próxima etapa',
    // 用途：配方图谱图例｜上限：全角 22／半角 41
    legend: 'Pré-requisitos acima | Marrom · Pré-requisito | Verde · Próxima etapa',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'Nenhuma melhoria disponível',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'Nenhum projeto de pesquisa',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Sem melhorias disponíveis',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Ainda não há nada aqui',
  },
};
