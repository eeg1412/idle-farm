// 商业管理分类词条：商业页概览、8 种商店名称与状态、5 档仓态标签、补货策略、库存与营销升级、手动上下架及操作浮字。
// 上限按 320 逻辑像素竖屏推算：页面内容宽约 288px，卡片内容宽约 268px，两等分按钮约 130px，三等分分段器约 86px，浮字宽约 210px（17px 字）。
export default {
  shops: {
    // 用途：原料集市名称，用于商业页卡片、详情标题与图鉴可售标签（卡片宽约 126px，15px 字）｜上限：全角 6／半角 11
    shopRawMarket: 'Feira de insumos',
    // 用途：材料市场名称（同上）｜上限：全角 6／半角 11
    shopMaterialMarket: 'Mercado de materiais',
    // 用途：烘焙商店名称，用于商业页卡片、详情标题与图鉴可售标签（卡片宽约 126px，15px 字）｜上限：全角 6／半角 11
    shopBakery: 'Confeitaria',
    // 用途：饮品商店名称（同上）｜上限：全角 6／半角 11
    shopBeverage: 'Adega e chás',
    // 用途：熟食商店名称（同上）｜上限：全角 6／半角 11
    shopDeli: 'Rotisseria',
    // 用途：海鲜商店名称（同上）｜上限：全角 6／半角 11
    shopSeafood: 'Peixaria',
    // 用途：药妆商店名称（同上）｜上限：全角 6／半角 11
    shopApothecary: 'Ervanária',
    // 用途：织品商店名称（同上）｜上限：全角 6／半角 11
    shopTextile: 'Moda e tecidos',
    // 用途：杂货商店名称（同上）｜上限：全角 6／半角 11
    shopGeneral: 'Variedades',
    // 用途：珠宝商店名称（同上）｜上限：全角 6／半角 11
    shopJewelry: 'Joalheria',
  },
  overview: {
    // 用途：商业页顶部概览卡标题（卡片宽约 268px，18px 字）｜上限：全角 14／半角 27
    title: 'Bônus comerciais',
    // 用途：概览卡售价加成行名（左列约 130px，15px 字）｜上限：全角 8／半角 15
    markupLabel: 'Preço extra',
    // 用途：概览卡售价加成合计值，{total} 为倍率数字（右列约 130px，15px 字）｜上限：全角 8／半角 15
    markupTotal: '+{total}×',
    // 用途：概览卡销售速度加成行名，右侧附「？」按钮（左列约 110px，15px 字）｜上限：全角 7／半角 13
    speedLabel: 'Ritmo de vendas',
    // 用途：概览卡销售速度加成合计值，{percent} 为百分数（右列约 130px，15px 字）｜上限：全角 8／半角 15
    speedTotal: '+{percent}%',
  },
  status: {
    // 用途：商店卡片状态徽章（未建造）（13px 字）｜上限：全角 4／半角 8
    unbuilt: 'Sem obra',
    // 用途：商店卡片状态徽章（营业中）（13px 字）｜上限：全角 4／半角 8
    open: 'Aberta',
    // 用途：商店卡片库存数值行名（卡片内约 70px，14px 字）｜上限：全角 4／半角 8
    stockLabel: 'Estoque',
    // 用途：商店卡片销量数值行名（卡片内约 70px，14px 字）｜上限：全角 4／半角 8
    rateLabel: 'Vendas',
    // 用途：商店卡片与商店详情页库存剩余售完时间行标签（卡片内约 70px，14px 字）｜上限：全角 4／半角 8
    remainingLabel: 'Tempo restante',
    // 用途：每分钟销量数值格式，{rate} 为格式化件数｜上限：全角 8／半角 14
    perMinute: '{rate} un./min',
    // 用途：未建造商店卡片说明灰字（卡片内约 248px，13px 字）｜上限：全角 18／半角 34
    unbuiltHint: 'Construa para abastecer e vender no automático',
  },
  tiers: {
    // 用途：5 档仓库状态徽章：0% 空仓（13px 字）｜上限：全角 4／半角 8
    0: 'Vazia',
    // 用途：5 档仓库状态徽章：1%–25% 少量（13px 字）｜上限：全角 4／半角 8
    1: 'Baixo',
    // 用途：5 档仓库状态徽章：26%–60% 半满（13px 字）｜上限：全角 4／半角 8
    2: 'Médio',
    // 用途：5 档仓库状态徽章：61%–99% 较满（13px 字）｜上限：全角 4／半角 8
    3: 'Alto',
    // 用途：5 档仓库状态徽章：100% 满仓（13px 字）｜上限：全角 4／半角 8
    4: 'Cheia',
  },
  strategy: {
    // 用途：单店详情抽屉内一键补货分组卡标题（卡片宽约 268px，16px 字）｜上限：全角 12／半角 22
    groupTitle: 'Repor tudo',
    // 用途：单店详情补货策略区块标签（宽约 268px，14px 字）｜上限：全角 12／半角 22
    label: 'Critério de reposição',
    // 用途：补货策略分段选项：最高单价优先（三等分，每格约 86px，14px 字）｜上限：全角 5／半角 10
    highestPrice: 'Maior preço',
    // 用途：补货策略分段选项：今日涨价优先（同上）｜上限：全角 5／半角 10
    risingFirst: 'Em alta',
    // 用途：补货策略分段选项：库存最多优先（同上）｜上限：全角 5／半角 10
    mostStock: 'Mais estoque',
  },
  list: {
    // 用途：商业页商店总览分组标题（宽约 288px，18px 字）｜上限：全角 15／半角 28
    heading: 'Todas as lojas',
    // 用途：总览标题右侧已建计数，{built}、{total} 为数字（约 90px，14px 字）｜上限：全角 6／半角 11
    count: '{built} / {total}',
  },
  detail: {
    // 用途：单店管理区区块标题（宽约 288px，18px 字）｜上限：全角 15／半角 28
    heading: 'Loja atual',
    // 用途：单店概览库存占比，{current}、{capacity} 为格式化数量｜上限：全角 12／半角 22
    stockProgress: 'Estoque {current} / {capacity}',
  },
  upgrade: {
    // 用途：库存升级卡标题（并排卡片内宽约 126px，16px 字）｜上限：全角 7／半角 14
    storageTitle: 'Ampliar estoque',
    // 用途：营销升级卡标题（同上）｜上限：全角 7／半角 14
    marketingTitle: 'Marketing',
    // 用途：升级等级徽章，{level} 为显示等级（内部等级 + 1，从 1 开始）｜上限：全角 8／半角 14
    level: 'Nv.{level}',
    // 用途：满级徽章｜上限：全角 4／半角 8
    maxed: 'Máx.',
    // 用途：库存容量行标签（并排卡片左列约 56px，13px 字）｜上限：全角 4／半角 8
    capacity: 'Limite',
    // 用途：基础每分钟销量行标签（并排卡片左列约 56px，13px 字）｜上限：全角 4／半角 8
    baseRate: 'Base',
    // 用途：含客流加成后实际销量行标签（并排卡片左列约 56px，13px 字）｜上限：全角 4／半角 8
    actualRate: 'Real',
    // 用途：升级铂金币费用行标签（并排卡片左列约 56px，13px 字）｜上限：全角 4／半角 8
    cost: 'Custo',
    // 用途：数值对比格式，{from}、{to} 为已格式化值｜上限：全角 10／半角 18
    change: '{from} → {to}',
    // 用途：商业科技折扣徽章，{percent} 为折扣百分数（12px 字）｜上限：全角 5／半角 9
    discount: '-{percent}%',
    // 用途：升级按钮（并排卡片按钮宽约 116px，15px 字）｜上限：全角 6／半角 12
    button: 'Melhorar',
  },
  stock: {
    // 用途：当前店内库存列表标题，{count}、{cap} 为已格式化件数（宽约 288px，17px 字）｜上限：全角 16／半角 30
    heading: 'À venda ({count} / {cap})',
    // 用途：店内暂无商品的空状态（宽约 288px，15px 字）｜上限：全角 18／半角 34
    empty: 'Sem itens na loja. Use Repor tudo ou adicione abaixo.',
    // 用途：在售商品副行信息，{count} 为件数、{price} 为单价（宽约 210px，13px 字）｜上限：全角 16／半角 29
    itemDetail: '{count} un. · {price} moedas/un.',
    // 用途：取出半数按钮（两等分约 126px，14px 字）｜上限：全角 6／半角 12
    withdrawHalf: 'Tirar metade',
    // 用途：取出全部按钮（两等分约 126px，14px 字）｜上限：全角 6／半角 12
    withdrawAll: 'Tirar tudo',
  },
  restockList: {
    // 用途：可上架商品列表标题（宽约 288px，17px 字）｜上限：全角 16／半角 30
    heading: 'Disponíveis para venda',
    // 用途：总仓无可上架商品的空状态（宽约 288px，15px 字）｜上限：全角 18／半角 34
    empty: 'Sem itens desta loja no armazém.',
    // 用途：可上架商品副行信息，{count} 为总仓数量、{price} 为实时商店单价（宽约 210px，13px 字）｜上限：全角 16／半角 29
    itemDetail: 'Armazém {count} un. · {price} moedas',
    // 用途：上架本次可上架量的一半按钮，{count} 为上架件数（两等分约 126px，14px 字）｜上限：全角 8／半角 15
    depositHalf: 'Pôr metade ({count})',
    // 用途：总仓库存 <= 商店空位时把该商品全部上架按钮，{count} 为上架件数（两等分约 126px，14px 字）｜上限：全角 8／半角 15
    depositAll: 'Pôr tudo ({count})',
    // 用途：总仓库存 > 商店空位时用该商品填满剩余货架空位按钮，{count} 为上架件数（两等分约 126px，14px 字）｜上限：全角 8／半角 15
    fillShelf: 'Encher prateleira ({count})',
    // 用途：商店空位为 0 时的禁用按钮文字（两等分约 126px，14px 字）｜上限：全角 8／半角 15
    shopFull: 'Prateleira cheia',
  },
  actions: {
    // 用途：概览卡全部商店一键补货按钮（整宽约 268px，16px 字）｜上限：全角 14／半角 26
    restockAll: 'Repor todas as lojas',
    // 用途：单店详情一键补货按钮（两等分约 130px，15px 字）｜上限：全角 7／半角 14
    restock: 'Repor tudo',
    // 用途：单店详情移动商店按钮（两等分约 130px，15px 字）｜上限：全角 7／半角 14
    moveShop: 'Mover loja',
    // 用途：未建造商店卡片前往建造按钮（卡片内约 116px，14px 字）｜上限：全角 6／半角 12
    goBuild: 'Ir construir',
    // 用途：已建造商店卡片查看商店按钮（卡片内约 116px，14px 字）｜上限：全角 6／半角 12
    viewShop: 'Ver loja',
    // 用途：商业、娱乐、房屋页建筑卡片按钮：库存中有该建筑，免费摆放到大地图（卡片内约 116px，14px 字）｜上限：全角 6／半角 12
    goPlace: 'Posicionar',
    // 用途：商业、娱乐、房屋页建筑卡片禁用按钮：该建筑已达数量上限（卡片内约 116px，14px 字）｜上限：全角 6／半角 12
    fullyBuilt: 'Tudo pronto',
    // 用途：娱乐页与房屋页已摆放建筑卡片按钮：进入大厅或室内（与「查看」同排，320 宽并排卡片内按钮约 59px，放不下时缩小）｜上限：全角 4／半角 9
    enter: 'Entrar',
    // 用途：娱乐页与房屋页已摆放建筑卡片按钮：回到大地图并把镜头移到该建筑（与「进入」同排，320 宽并排卡片内按钮约 59px）｜上限：全角 3／半角 7
    viewOnMap: 'Ver',
  },
  reason: {
    // 用途：全部补货按钮禁用原因：尚无已建商店（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    noPlacedShops: 'Construa antes uma loja no mapa',
    // 用途：一键补货按钮禁用原因：无空位或无安全可补商品（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    nothingToRestock: 'Nenhum item seguro para repor',
    // 用途：手动存入按钮禁用原因：商店已满（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    shopFull: 'O estoque da loja está cheio',
    // 用途：升级按钮禁用原因：已满级（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    atMax: 'Nível máximo atingido',
    // 用途：升级按钮禁用原因：铂金币不足，{amount} 为差额（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    shellShort: 'Faltam {amount} de platina',
  },
  toast: {
    // 用途：库存升级成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    storageUpgraded: 'Estoque melhorado',
    // 用途：营销升级成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    marketingUpgraded: 'Marketing melhorado',
    // 用途：单店一键补货成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    restocked: 'Loja reabastecida',
    // 用途：全部商店一键补货成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    restockedAll: 'Todas as lojas repostas',
    // 用途：手动存入商店成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    deposited: 'Colocado à venda',
    // 用途：从商店取出商品成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    withdrawn: 'Devolvido ao armazém',
  },
  help: {
    markup: {
      // 用途：商业加成速览「额外售价加成」行「？」由商业管理员（女）在头顶气泡讲解，{base}、{tech}、{manager}、{total} 为倍率数字（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'As lojas vendem acima do mercado! Base +{base}×, melhoria +{tech}× e meu +{manager}× dão +{total}× a mais!',
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'As lojas somam ágio sobre o mercado. Base +{base}×, melhoria +{tech}× e meu +{manager}× totalizam +{total}×.',
    },
    speed: {
      // 用途：商业加成速览「销售速度加成」行「？」由商业管理员（女）在头顶气泡讲解，{parking}、{tavern}、{tent} 为建筑数，{percent} 为百分数（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'No mapa todo, estacionamento e pousada dão +5% e barraca +1%! {parking} estacionamentos, {tavern} pousadas e {tent} barracas dão +{percent}%!',
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'No mapa todo, estacionamento e pousada dão +5% e barraca +1%. {parking} estacionamentos, {tavern} pousadas e {tent} barracas somam +{percent}%.',
    },
  },
  shopHint: {
    emptyRestockable: {
      // 用途：商店详情顶部管理员横幅气泡，空仓且总仓有可安全补货商品（女），{shop} 为商店名｜上限：每行全角 11／半角 21，最多 3 行
      female: '{shop} tá sem estoque! Tem itens no armazém, clique em 「Repor tudo」!',
      // 用途：同上（男）｜上限：每行全角 11／半角 21，最多 3 行
      male: '{shop} está sem estoque. Há itens prontos; use 「Repor tudo」.',
      // 用途：同上（夜班机器人）｜上限：每行全角 11／半角 21，最多 3 行
      robot: '{shop}: estoque 0. Itens detectados. Pressione 「Repor tudo」.',
    },
    emptyNoGoods: {
      // 用途：商店详情顶部管理员横幅气泡，空仓且总仓暂无本店可售商品（女），{shop} 为商店名｜上限：每行全角 11／半角 21，最多 3 行
      female: '{shop} tá sem estoque e ainda não há itens pra essa loja!',
      // 用途：同上（男）｜上限：每行全角 11／半角 21，最多 3 行
      male: '{shop} está sem estoque e o armazém ainda não tem itens desta loja.',
      // 用途：同上（夜班机器人）｜上限：每行全角 11／半角 21，最多 3 行
      robot: '{shop}: estoque 0. Sem itens elegíveis no armazém.',
    },
    full: {
      // 用途：商店详情顶部管理员横幅气泡，已满仓稳步售卖（女），{shop} 为商店名、{rate} 为每分钟销量｜上限：每行全角 11／半角 21，最多 3 行
      female: '{shop} tá no limite! Vendendo firme a {rate}/min!',
      // 用途：同上（男）｜上限：每行全角 11／半角 21，最多 3 行
      male: '{shop} está no limite e vendendo firme a {rate}/min.',
      // 用途：同上（夜班机器人）｜上限：每行全角 11／半角 21，最多 3 行
      robot: '{shop}: capacidade máxima. Ritmo de venda: {rate}/min.',
    },
    selling: {
      // 用途：商店详情顶部管理员横幅气泡，在售中提示优先卖高价货（女），{shop} 为商店名、{stock} 为在售件数、{rate} 为每分钟销量｜上限：每行全角 11／半角 21，最多 3 行
      female: '{shop} tem {stock} un. a {rate}/min—os mais caros saem primeiro!',
      // 用途：同上（男）｜上限：每行全角 11／半角 21，最多 3 行
      male: '{shop} tem {stock} un. a {rate}/min, priorizando os mais caros.',
      // 用途：同上（夜班机器人）｜上限：每行全角 11／半角 21，最多 3 行
      robot: '{shop}: {stock} à venda, {rate}/min. Prioridade: maior preço.',
    },
  },
};
