// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。研究分类：研究页（品种配方、品质、经营改良三个页签）、研发详情与经营改良详情弹窗、查找节点弹窗，
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Nív. {level}',
    // 用途：金币余额表行名（15px，宽约 120px）｜上限：全角 8／半角 14
    coin: 'Moedas',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'Pontos de pesquisa avançados',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Pontos de pesquisa básicos',
    // 用途：前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Pré-requisito',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Pendente',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Confirmar melhoria',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Melhorando…',
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: 'Saldo insuficiente',
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: 'Faltam {amount} moedas',
    // 用途：研发按钮禁用原因｜上限：全角 15／半角 27
    researchLocked: 'Pesquisa prévia pendente',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Nível de tecnologia prévia insuficiente',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'Pontos de pesquisa avançados insuficientes',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Pontos de pesquisa básicos insuficientes',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Nenhuma espécie pesquisada',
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
    all: 'Tudo',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Matéria-prima',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Intermediário',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Produto',
  },
  cropUse: {
    // 用途：查找节点弹窗作物用途筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Todos os usos',
    // 用途：同上，纺织与染料｜上限：全角 4／半角 7
    textile: 'Têxteis e corantes',
    // 用途：同上，药草｜上限：全角 4／半角 7
    herb: 'Ervas medicinais',
    // 用途：同上，酿造｜上限：全角 4／半角 7
    brew: 'Fermentação',
  },
  statusFilter: {
    // 用途：查找节点弹窗研发状态筛选页签（15px，三列约 85px）｜上限：全角 5／半角 10
    all: 'Todos os estados',
    // 用途：同上，已研发｜上限：全角 5／半角 10
    done: 'Pesquisado',
    // 用途：同上，可研发｜上限：全角 5／半角 10
    ready: 'Disponível',
  },
  status: {
    // 用途：研发节点状态（树卡片 10.5px，卡内宽约 92px；详情徽章 15px）｜上限：全角 8／半角 15
    done: 'Pesquisado',
    // 用途：同上，可研发｜上限：全角 8／半角 15
    ready: 'Disponível',
    // 用途：同上，金币不足｜上限：全角 8／半角 15
    poor: 'Saldo insuficiente',
    // 用途：同上，前置未完成｜上限：全角 8／半角 15
    locked: 'Pré-requisito pendente',
    // 用途：研发前置行值「未研发」（15px，宽约 100px）｜上限：全角 6／半角 12
    notDone: 'Sem pesquisa',
  },
  recipe: {
    // 用途：研发详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Desbloqueio',
    // 用途：研发详情行标签「单价」｜上限：全角 6／半角 12
    unitPrice: 'Preço unitário',
    // 用途：研发详情行标签「每批总价」｜上限：全角 6／半角 12
    batchTotal: 'Total por lote',
    // 用途：研发详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Ciclo base',
    // 用途：研发详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Duração base',
    // 用途：查看科技树按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Ver árvore de pesquisa',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Ver origem',
    // 用途：研发按钮（整宽约 270px）｜上限：全角 17／半角 31
    research: 'Pesquisar',
  },
  quality: {
    // 用途：品质抽取结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Resultado do sorteio',
    // 用途：抽取结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Concluir sorteio',
    // 用途：抽取次数值｜上限：全角 8／半角 15
    times: '{count} sorteio(s)',
    // 用途：抽取结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} nív.',
    // 用途：品质页说明，各订单普通研发点与每抽消耗（13px，宽约 290px）｜上限：每行全角 22／半角 40，最多 4 行
    note: 'Entregas dão pontos de pesquisa básicos. Comum {normal} / Premium {high} / Desafio {challenge}. Cada sorteio custa {cost} pontos e melhora a qualidade de um item pesquisado aleatório.',
    // 用途：抽取一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Sortear uma vez',
    // 用途：全部抽取按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Sortear tudo ({count})',
    // 用途：已研发品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Qualidade dos itens pesquisados',
    // 用途：品质列表行状态（13px，宽约 100px）｜上限：全角 7／半角 14
    level: 'Qualidade nív. {level}',
  },
  tech: {
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Nív. {level} · Máximo',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Disponível para consulta',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Bloqueado',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} · Nív. {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: 'Pesquisado · {name}',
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
    // 用途：商品配方研发减免｜上限：全角 18／半角 32
    recipeDiscount: 'Desconto na pesquisa de receitas de produtos',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Multiplicador de pontos de pesquisa avançados da produção futura',
    // 用途：工坊提速｜上限：全角 18／半角 32
    workshopSpeed: 'Bônus de velocidade no processamento e na fabricação',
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
    // 用途：农业研发｜上限：全角 18／半角 32
    cropResearch: 'Desconto na pesquisa de culturas e receitas agrícolas',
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
    // 用途：畜牧研发｜上限：全角 18／半角 32
    livestockResearch: 'Desconto na pesquisa de raças e receitas pecuárias',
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
    // 用途：水产研发｜上限：全角 18／半角 32
    fishResearch: 'Desconto na pesquisa de peixes e receitas de pescado',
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
    // 用途：矿业研发｜上限：全角 18／半角 32
    miningResearch: 'Desconto na pesquisa de minérios e receitas de mineração',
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
    marketPromotion: 'Chance de aumento de preço nas oscilações',
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Multiplicador máximo de venda na nova cotação',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Renovações manuais diárias do mercador',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Preço do mercador em relação ao armazém',
    // 用途：商路拓展｜上限：全角 18／半角 32
    orderExpansion: 'Limite diário e simultâneo de pedidos premium',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Trocas de pedido por dia',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Multiplicador de pagamento dos pedidos premium e desafio',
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
    // 用途：研发树工具条「只看可研发」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggle: 'Disponível',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Só melhorias disponíveis',
    // 用途：研发树图例，仅显示可研发｜上限：全角 22／半角 41
    readyOnlyRecipe: 'Só pesquisas disponíveis',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Verde · Concluído | Dourado · Pode melhorar | Total {count}',
    // 用途：研发树缩到色块时的图例（品种配方）｜上限：全角 22／半角 41
    markerRecipe: 'Verde · Concluído | Dourado · Pode pesquisar | Total {count}',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Marrom · Pré-requisito | Verde · Próxima etapa',
    // 用途：品种配方树图例｜上限：全角 22／半角 41
    legend: 'Pré-requisitos acima | Marrom · Pré-requisito | Verde · Próxima etapa',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'Nenhuma melhoria disponível',
    // 用途：研发树空状态，只看可研发｜上限：全角 17／半角 31
    emptyReadyRecipe: 'Nenhuma pesquisa disponível',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'Nenhum projeto de pesquisa',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Sem melhorias disponíveis',
    // 用途：缩放按钮禁用原因，只看可研发且为空｜上限：全角 15／半角 27
    noneReadyRecipe: 'Sem pesquisas disponíveis',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Ainda não há nada aqui',
  },
};
