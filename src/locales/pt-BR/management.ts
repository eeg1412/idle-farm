// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。经营分类词条：经营入口页、仓库（出售、批量管理、留存数量、产出图表、市场行情）、图鉴、任务页、
// 设置页（声音、存档导入导出与清除）、出售庄园、统计与出售庄园历史。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 288px，卡片内容宽约 272px，弹窗内容宽约 280px，
// 弹窗标题区约 188px（26px 字）。全角 = 宽 ÷ 字号，半角 = 宽 ÷（字号 × 0.55），均向下取整。
export default {
  units: {
    // 用途：金额数值后缀（仓库单价、统计金额、出售弹窗），{amount} 为已格式化数字｜上限：全角 8／半角 15
    coins: '{amount} moedas',
    // 用途：件数数值后缀（图鉴每批产出、留存库存提示），{count} 为已格式化数字｜上限：全角 8／半角 15
    pieces: '{count} un.',
    // 用途：等级数值后缀（仓库品质、图鉴商品等级徽章），{level} 为已格式化数字｜上限：全角 6／半角 11
    level: 'Nív. {level}',
    // 用途：次数数值后缀（今日剩余重置、已出售庄园），{count} 为已格式化数字｜上限：全角 8／半角 15
    times: '{count} vez(es)',
    // 用途：倍率数值（出售庄园后续生产评估倍率），{value} 为已格式化数字｜上限：全角 8／半角 15
    multiplier: '{value}×',
  },
  duration: {
    // 用途：时长（60 分钟以上，整小时），供图鉴、订单、研究、工位共用（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hours: '{hours} h',
    // 用途：时长（60 分钟以上，含分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hoursMinutes: '{hours} h {minutes} min',
    // 用途：时长（不足 1 小时，整分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutes: '{minutes} min',
    // 用途：时长（不足 1 小时，含秒）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutesSeconds: '{minutes} min {seconds} s',
    // 用途：时长（不足 1 分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    seconds: '{seconds} s',
  },
  hub: {
    // 用途：经营入口「成就」卡片说明（约 200px，14px 字）｜上限：全角 14／半角 25
    achievements: "Conquistas obtidas e metas",
    // 用途：经营入口「角色管理」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    managers: 'Veja os personagens, dê presentes e troque de personagem',
    // 用途：经营入口「统计」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    statistics: 'Veja a produção, as receitas e o progresso',
    // 用途：经营入口「出售庄园历史」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    saleHistory: 'Veja a data e o valor produzido em cada venda',
    // 用途：经营入口「图鉴」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    catalog: 'Consulte itens, receitas e origens',
    // 用途：经营入口「出售庄园」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    farmSale: 'Veja os ganhos da venda e o início da próxima rodada',
  },
  filters: {
    type: {
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      raw: 'Matéria-prima',
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      intermediate: 'Intermediário',
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      product: 'Produto',
    },
  },
  warehouse: {
    // 用途：仓库页按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    chart: 'Ver gráfico de produção e consumo',
    // 用途：仓库页按钮（两等分，约 141px，16px 字）；市场行情弹窗标题（约 188px，26px 字）｜上限：全角 5／半角 10
    market: 'Cotação',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）；批量管理弹窗标题｜上限：全角 5／半角 10
    batch: 'Gestão em grupo',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    shrink: 'Reduzir',
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    enlarge: 'Ampliar',
    // 用途：「缩小」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyCompact: 'Zoom mínimo',
    // 用途：「放大」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyLarge: 'Zoom máximo',
    // 用途：出售、批量管理等按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    noStock: 'O armazém está vazio',
    // 用途：仓库无库存时的居中提示（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyStock: 'Estoque 0',
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goFields: 'Ir à lavoura',
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goWorkshop: 'Ir ao processamento',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    inventory: 'Estoque',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    quality: 'Qualidade',
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    unitPrice: 'Preço unitário',
    // 用途：仓库卡片按钮（卡片内两等分，约 132px，16px 字）｜上限：全角 8／半角 15
    details: 'Detalhes',
    // 用途：仓库卡片按钮（两等分，约 132px，16px 字）；物品详情底栏下行右侧金色按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
    sell: 'Vender',
    orderTags: {
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      product: 'Produto do pedido',
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      material: 'Matéria-prima do pedido',
    },
    sale: {
      // 用途：单品出售弹窗标题，{name} 为物品名（约 188px，26px 字）｜上限：全角 7／半角 13
      title: 'Vender · {name}',
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      inventory: 'Estoque atual',
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      unitPrice: 'Preço unitário',
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      count: 'Quantidade à venda',
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      gain: 'Receita prevista',
      // 用途：出售弹窗提示，{count} 为已格式化件数（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      reserveUse: 'A venda usará {count} un. do estoque mínimo.',
      // 用途：出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      remaining: 'Estoque após venda',
      // 用途：出售与批量出售价格变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      revised: 'O preço ou o estoque mínimo mudou. Confira e confirme de novo.',
      // 用途：出售与批量出售确认按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      confirm: 'Confirmar venda',
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      pickAmount: 'Escolha uma quantidade primeiro',
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      tooSmall: 'A proporção dá menos de uma unidade',
    },
    batchSale: {
      // 用途：批量管理与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      selected: 'Itens selecionados',
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      order: 'Pedidos',
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      nonOrder: 'Fora dos pedidos',
      // 用途：批量管理「涨价」勾选按钮，与订单筛选同一行最右，可与订单筛选叠加（四等分，约 68px，含勾选框后文字约 45px，16px 字）｜上限：全角 3／半角 6
      rising: 'Em alta',
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      selectAll: 'Selecionar tudo',
      // 用途：「全选」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      allSelected: 'Tudo selecionado',
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      clearSelection: 'Limpar seleção',
      // 用途：「取消选择」「批量出售」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      nothingSelected: 'Escolha o que quer vender',
      // 用途：批量管理格子说明，三行，参数为已格式化数字（格宽约 88px，12px 字）｜上限：每行全角 7／半角 13，最多 3 行
      gridDetail: 'Estoque · {count} un.\nPreço unitário · {price}\nTotal · {total}',
      // 用途：批量管理无可售库存提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: 'Nenhum estoque à venda neste filtro.',
      // 用途：批量管理底部按钮与批量出售弹窗标题（按钮约 280px，16px 字；标题约 188px，26px 字）｜上限：全角 7／半角 13
      sell: 'Venda em grupo',
    },
    reserve: {
      // 用途：留存数量弹窗标题（约 188px，26px 字）；物品详情浅色小卡第二行行名，与数值同行（卡内宽约 264px，行名区约 139px，15px 字）；物品详情底栏下行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
      title: 'Estoque mínimo',
      // 用途：留存数量弹窗说明，右侧附「？」按钮（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      hint: 'Oficinas só usam o excedente; venda e pedidos sem limite.',
      help: {
        // 用途：留存数量弹窗「？」由当前页面管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Que tal guardar 100 de trigo? Só a sobra vai pras oficinas. Vendas e entregas seguem livres. Pra cancelar, ponha 0 e use 「Salvar」.',
        // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'A reserva não afeta vendas nem entregas. Se guardar 100 de trigo, só a sobra vai às oficinas. Para cancelar, use 0 e 「Salvar」.',
      },
      // 用途：留存数量弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      inventory: 'Estoque atual',
      // 用途：留存数量弹窗数字上方标题（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      amount: 'Estoque mínimo',
      // 用途：留存数量未输入时的占位（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      placeholder: 'Digite o estoque mínimo',
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      clear: 'Limpar',
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      delete: 'Excluir',
      // 用途：留存数量保存按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      save: 'Salvar',
      // 用途：「保存」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      needDigits: 'Digite uma quantidade primeiro',
    },
    detail: {
      // 用途：物品详情统计格左格标题，左侧附物品图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      inventory: 'Estoque',
      // 用途：物品详情浅色小卡第一行行名，与等级数值同行（卡内宽约 264px，行名区约 139px，15px 字）｜上限：全角 9／半角 16
      quality: 'Qualidade (nív.)',
      // 用途：物品详情统计格右格标题，左侧附金币图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      unitPrice: 'Preço unitário',
      // 用途：物品详情底栏上行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      goProduction: 'Ir à produção',
      // 用途：物品详情底栏上行右侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      chain: 'Ver cadeia produtiva',
    },
    hourly: {
      // 用途：产出图表弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
      title: 'Produção e consumo por hora',
      // 用途：产出图表采样进度条说明（弹窗宽约 280px，14px 字）｜上限：全角 20／半角 36
      sampleEvery: 'Atualização a cada 3 s',
      // 用途：产出图表空状态（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: 'Nenhuma instalação ou posto com produção definida.',
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      starved: 'Sem material',
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      short: 'Insuficiente',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      produced: 'Produção',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      consumed: 'Consumo',
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      net: 'Variação líquida',
    },
    marketDetail: {
      tabs: {
        // 用途：市场行情弹窗列表上方页签（两枚并排，每枚文字区约 130px，15px 字）｜上限：全角 8／半角 15
        rising: "Em alta",
        // 用途：同上｜上限：全角 8／半角 15
        falling: "Em baixa",
      },
      // 用途：市场行情无涨跌时的空状态（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      noChange: 'Sem variação de preços',
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      today: 'Cotação de hoje · {day}',
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      tomorrow: 'Previsão para amanhã · {day}',
      // 用途：市场行情行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      resetsLeft: 'Redefinições restantes hoje',
      // 用途：市场行情按钮（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      reset: 'Redefinir cotação de hoje',
      // 用途：重置按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      noResets: 'Você usou todas as redefinições de hoje',
    },
  },
  catalog: {
    // 用途：图鉴页顶部计数标签（行内约 140px，16px 字）｜上限：全角 8／半角 15
    unlocked: 'Desbloqueado',
    // 用途：图鉴筛选无结果的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: 'Nenhum item nesta categoria.',
    // 用途：图鉴格子未解锁说明（格宽约 88px，13px 字）｜上限：全角 6／半角 12
    locked: 'Bloqueado',
    // 用途：图鉴详情树种标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    treeSpecies: 'Espécie de árvore',
    // 用途：图鉴详情养殖对象标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    farmedSubject: 'Espécie criada',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    basePrice: 'Preço unitário base',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    baseDuration: 'Duração base',
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    batchOutput: 'Produção por lote',
    // 用途：图鉴详情原料卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    obtain: 'Como obter',
    obtainBy: {
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      C: 'Colheita na lavoura',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      L: 'Produção no criatório',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      F: 'Criação em viveiro',
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      M: 'Extração na mina',
    },
    // 用途：图鉴详情配方卡标题（卡片宽约 272px 的左半，18px 字）｜上限：全角 7／半角 13
    materials: 'Materiais da receita',
    // 用途：配方卡标题右侧说明，参数为已格式化数字（约 130px，14px 字）｜上限：全角 9／半角 16
    materialsAside: '{kinds} tipos · {count} un.',
    // 用途：图鉴详情与仓库物品详情的可售商店标签行名（左列约 80px，16px 字）｜上限：全角 5／半角 10
    sellableShops: 'Lojas',
  },
  achievements: {
    tabs: {
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Pendentes",
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      done: "Obtidas",
    },
    // 用途：成就页达成数与总数（约 190px，16px 字）｜上限：全角 11／半角 21
    summary: "Obtidas {count} / {total}",
    // 用途：成就页未达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: "Todas as conquistas obtidas.",
    // 用途：成就页已达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: "Nenhuma conquista ainda.",
    // 用途：成就卡达成时间（约 180px，15px 字，{time} 为 16 个半角字符）｜上限：全角 18／半角 32
    achievedAt: "Obtida em {time}",
    // 用途：成就卡禁用按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    achieved: "Obtida",
    // 用途：成就卡禁用按钮浮动提示（约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyAchieved: "Conquista já obtida",
  },
  tasks: {
    // 用途：任务页今日任务区标题（约 128px，16px 字）｜上限：全角 8／半角 14
    dailyTitle: "Tarefas de hoje",
    // 用途：今日任务右侧刷新倒计时（约 135px，15px 字）｜上限：全角 9／半角 16
    dailyRefresh: "Renova em {time}",
    tabs: {
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Atuais",
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      done: 'Concluídas',
    },
    // 用途：任务页顶部待领胶囊标题，{count} 为已格式化数字（标题区约 190px，16px 字）｜上限：全角 11／半角 21
    pendingCapsules: 'Cápsulas por resgatar · {count}',
    // 用途：任务页顶部领取按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    claim: 'Resgatar',
    // 用途：已完成页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: 'Nenhuma tarefa concluída.',
    // 用途：当前页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: 'Todas as tarefas concluídas.',
    // 用途：任务奖励行的产值门槛，{value} 为已格式化数字（任务卡文字区约 175px，15px 字）｜上限：全角 11／半角 21
    gate: 'Exige {value} em produção total',
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    completed: 'Concluída',
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goSell: 'Ir vender',
    // 用途：任务卡按钮，{place} 为页面或页签名（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goTo: 'Abrir {place}',
    // 用途：任务卡「前往」按钮中畜牧页签的地点名，代入 goTo 的 {place}｜上限：全角 3／半角 6
    livestockPlace: 'Criatório',
    // 用途：已完成任务按钮的禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyDone: 'Esta tarefa já foi concluída',
  },
  settings: {
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    sound: 'Áudio',
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    music: 'Música',
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    soundEffects: 'Efeitos',
    // 用途：声音区块静音开关文字（右栏约 85px 减开关，15px 字）｜上限：全角 2／半角 3
    mute: 'Sem som',
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    saves: 'Gerenciar save',
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导出弹窗标题｜上限：全角 5／半角 9
    export: 'Exportar save',
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导入弹窗标题｜上限：全角 5／半角 9
    import: 'Importar save',
    // 用途：存档管理整行按钮（区块内约 264px，16px 字）｜上限：全角 16／半角 30
    clear: 'Zerar save',
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    display: 'Gráficos',
    // 用途：画面区块「画质」行名，与当前档位同行（行名区约 136px，16px 字，超宽与当前档位一起缩字号）｜上限：全角 8／半角 15
    quality: 'Qualidade',
    qualityTier: {
      // 用途：画面区块画质四选一按钮（区块内四等分，约 64px，15px 字）；auto 以外三档也代入 qualityCurrent 的 {tier}｜上限：全角 3／半角 6
      auto: 'Auto',
      // 用途：同 auto｜上限：全角 3／半角 6
      high: 'Alta',
      // 用途：同 auto｜上限：全角 3／半角 6
      medium: 'Média',
      // 用途：同 auto｜上限：全角 3／半角 6
      low: 'Baixa',
    },
    // 用途：画质为自动时「画质」行右侧的实际档位，{tier} 为 qualityTier 的高／中／低（值区约 120px，16px 字）｜上限：全角 7／半角 13（含 {tier}）
    qualityCurrent: 'Atual: {tier}',
    // 用途：画质为自动且检测进行中时「画质」行右侧的状态（值区约 120px，16px 字）｜上限：全角 7／半角 13
    detecting: 'Detectando',
    // 用途：画面区块省电模式开关行名（开关左侧约 212px，15px 字，单行）｜上限：全角 14／半角 25
    powerSaving: 'Economia de energia',
    // 用途：设置页画面区块性能监控开关行名（开关左侧约 212px，15px 字）｜上限：全角 14／半角 25
    performanceMonitor: 'Monitor de desempenho',
    performance: {
      // 用途：性能监控面板主循环、地图与界面帧率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      fps: 'FPS Jogo/Mapa/UI',
      // 用途：性能监控面板帧耗时平均值、P95 与峰值标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      frameMs: 'ms méd/P95/máx',
      // 用途：性能监控面板超过 {ms} 毫秒的慢帧数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      slow: 'Lentos >{ms} ms',
      // 用途：性能监控面板地图 CPU 与 GPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapTime: 'Mapa CPU/GPU ms',
      // 用途：性能监控面板界面 CPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiTime: 'UI CPU ms',
      // 用途：性能监控面板地图绘制调用与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      draws: 'Mapa cham./tri',
      // 用途：性能监控面板地图点与线段数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      primitives: 'Mapa pts/linhas',
      // 用途：性能监控面板三维几何体、纹理与着色器程序数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      resources: '3D geo/tex/prog',
      // 用途：性能监控面板界面批次与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      batches: 'UI lotes/tri',
      // 用途：性能监控面板界面本帧纹理数与总数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      textures: 'UI tex quadro/Σ',
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      shadows: 'Sombra/ms/p. luz',
      // 用途：性能监控面板三维画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapSize: 'Tela 3D px',
      // 用途：性能监控面板界面画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiSize: 'Tela UI px',
      // 用途：性能监控面板设备像素比与界面倍率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      ratio: 'DPR/escala UI',
      // 用途：性能监控面板JS 堆已用量、总量与上限标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      heap: 'JS uso/Σ/máx MiB',
      // 用途：性能监控面板逻辑核心数与设备内存标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      hardware: 'Threads/RAM GiB',
      // 用途：性能监控面板手动画质模式片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      manual: 'Manual',
      // 用途：性能监控面板省电模式已开启片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOn: 'Eco sim',
      // 用途：性能监控面板省电模式已关闭片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOff: 'Eco não',
      // 用途：性能监控面板主循环限帧值 {fps}片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      capped: 'Máx {fps}',
      // 用途：性能监控面板主循环不限帧片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      uncapped: 'Sem teto',
      // 用途：性能监控面板画质模式、档位、省电与主循环限帧状态（值区约 170px，12px 字）｜上限：全角 14／半角 25
      qualityValue: '{mode}·{tier}  {power}  {limit}',
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置（值区宽 116px，12px 字）｜上限：全角 9／半角 17
      shadowValue: '{size} / {ms} ms / {steps}',
    },
    // 用途：画面区块显卡偏好行名（整行约 264px，16px 字）｜上限：全角 16／半角 30
    gpu: 'Placa de vídeo',
    gpuPreference: {
      // 用途：画面区块显卡二选一按钮（区块内二等分，约 131px，15px 字）｜上限：全角 8／半角 14
      highPerformance: 'Alto desempenho',
      // 用途：同 highPerformance｜上限：全角 8／半角 14
      lowPower: 'Baixo consumo',
    },
    // 用途：画质为自动时画面区块底部整行按钮（区块内约 264px，18px 字）｜上限：全角 14／半角 25
    redetect: 'Detectar novamente',
  },
  saveExport: {
    // 用途：导出失败浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    failed: 'Não foi possível exportar. Tente de novo.',
    // 用途：导出弹窗下载失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: 'Falha no download. Tente copiar o save.',
    // 用途：导出弹窗复制失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: 'Falha ao copiar. Tente baixar o save.',
    // 用途：导出弹窗下载成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloaded: 'Download enviado ao navegador.',
    // 用途：导出弹窗复制成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copied: 'Save copiado.',
    // 用途：导出弹窗卡片行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    version: 'Versão do save',
    // 用途：导出弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    hint: 'Baixe ou copie o save para guardar ou transferir o progresso.',
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    download: 'Baixar save',
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    copy: 'Copiar save',
  },
  saveReplace: {
    // 用途：导入确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importing: 'Importando o save…',
    // 用途：清除确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearing: 'Zerando o save…',
    // 用途：导入失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: 'Falha na importação. O progresso atual foi preservado.',
    // 用途：清除失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: 'Falha ao zerar. O progresso atual foi preservado.',
    // 用途：导入成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    imported: 'Save importado',
    // 用途：清除成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    cleared: 'Progresso zerado. A nova fazenda está pronta.',
  },
  saveImportConfirm: {
    // 用途：确认导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'Confirmar importação',
    // 用途：确认导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    ready: 'Save lido. Confira o resumo e confirme a importação.',
    // 用途：确认导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    replaceNote: 'A importação substitui todo o progresso atual.',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    sourceVersion: 'Versão do save original',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    coins: 'Moedas',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    researchPoints: 'Pontos de pesquisa avançados',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    facilities: 'Total de instalações (incluindo minas)',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    unlocked: 'Itens pesquisados',
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    runs: 'Fazendas vendidas',
    // 用途：确认导入弹窗灰色注释（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    offlineNote: 'A produção offline após a exportação fica de fora.',
    // 用途：确认导入按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: 'Confirmar importação',
  },
  saveImport: {
    // 用途：导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'Importar save',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    checking: 'Conferindo versão e dados…',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readOk: 'Save lido. Confira o resumo no painel de confirmação.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    unreadable: 'Não foi possível ler o save. Confira se o arquivo está completo e se o formato e o ambiente são compatíveis.',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    capturing: 'Selecionando e lendo o arquivo…',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingClipboard: 'Lendo a área de transferência…',
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingFile: 'Lendo o arquivo…',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: 'Não foi possível ler o save. Cole o texto ou arraste o arquivo.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 4 行
    noFile: 'Nenhum arquivo disponível. A seleção pode ter sido cancelada ou bloqueada pelo modo privado ou por permissões. Cole o texto neste painel ou arraste um JSON.',
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    noContent: 'Nenhum save foi lido. Selecione o arquivo de novo, cole o texto neste painel ou arraste um JSON.',
    // 用途：导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: 'Selecione o save para ver o resumo de confirmação.',
    // 用途：导入弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    currentVersion: 'Versão atual',
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    matchHint: 'Escolha um save compatível com o formato e o ambiente do jogo.',
    // 用途：导入弹窗灰色说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    pasteHint: 'Você também pode colar o texto do save ou arrastar um arquivo JSON.',
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    summaryHint: 'Confira o resumo. O progresso só será substituído após confirmar.',
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    chooseFile: 'Escolher arquivo',
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    readClipboard: 'Ler área de transferência',
  },
  saveClear: {
    // 用途：清除确认弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: 'Confirmar reinício',
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: 'Após zerar, você começará com uma nova fazenda.',
    // 用途：清除确认卡片标题栏（卡片内约 256px，16px 字）｜上限：全角 16／半角 29
    heading: 'Tudo recomeça',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    coins: 'Moedas, estoque e todas as instalações',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    research: 'Espécies, receitas, qualidade e tecnologias permanentes',
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    progress: 'Progresso das tarefas, histórico e total de fazendas vendidas',
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFirst: 'Exporte o save para guardar seu progresso.',
    // 用途：清除确认按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    confirm: 'Confirmar reinício',
  },
  farmSale: {
    // 用途：出售庄园预览与确认的开局产线标题（约 272px，16px 字）｜上限：全角 17／半角 30
    openingLines: 'Linhas iniciais do novo ciclo',
    // 用途：出售庄园确认弹窗内的在途提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionActive: "A venda encerra a expedição em curso.",
    // 用途：出售庄园确认弹窗内的待领提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionReady: "A venda elimina prêmios de expedição não resgatados.",
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Valor produzido nesta rodada',
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    multiplier: 'Multiplicador de avaliação da próxima produção',
    // 用途：出售庄园居中余额标签（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    reward: 'Pontos de pesquisa avançados previstos',
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    newRunBase: '{coins} moedas iniciais',
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    firstBonus: 'Primeira transferência · bônus único de {coins} moedas',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    keep: 'Mantém',
    // 用途：「保留」清单条目（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    keepItems: 'Itens pesquisados, qualidade, pontos de pesquisa básicos, melhorias e tarefas',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    clear: 'Zera',
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearFacilities: 'Terrenos, criatórios, viveiros e minas',
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearStock: 'Estoque e moedas',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    reset: 'Oficinas reiniciadas',
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetSlots: 'Postos vazios no nível base',
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetRecipes: 'Receitas definidas, prioridades e lotes em andamento são removidos',
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    newRun: 'Nova rodada',
    // 用途：出售按钮新手锁定原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    guideLock: 'Conclua as tarefas iniciais para vender',
    // 用途：出售庄园页主按钮（约 248px，16px 字）｜上限：全角 15／半角 28
    sell: 'Vender a fazenda',
    // 用途：确认出售庄园弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    confirmTitle: 'Confirmar venda da fazenda',
    // 用途：确认弹窗零点提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    zeroReward: 'Esta venda rende 0 pontos de pesquisa avançados.',
    // 用途：确认弹窗数据变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    revised: 'O progresso ou os pontos previstos mudaram. Confirme de novo.',
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    keepPlaying: 'Continuar jogando',
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: 'Confirmar venda',
  },
  statistics: {
    tabs: {
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      now: 'Atual',
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      total: 'Acumulado',
    },
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Valor produzido antes da venda',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    revenue: 'Receita da rodada',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    warehouseRevenue: 'Receita do armazém',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    merchantRevenue: 'Receita do mercador',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    orderRevenue: 'Receita de pedidos',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    shopRevenue: 'Receita comercial',
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    inventoryValue: 'Valor estimado do estoque',
    // 用途：统计订单卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
    orders: 'Pedidos',
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderQuota: 'Cota de hoje {used} / {limit} · Trocas {replaced} / {replaceLimit}',
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderStates: 'Em aberto {offered} · Em produção {preparing} · Prontos {ready}',
    // 用途：统计生产线卡灰字（料坊外），参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineState: 'Em produção {active} · Sem produção {empty}',
    // 用途：统计料坊、工房卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineStateBlocked: 'Em produção {active} · Sem produção {empty} · Sem materiais {blocked}',
    lines: {
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      C: 'Lavoura',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      L: 'Criação',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      F: 'Viveiros',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      M: 'Minas',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      I: 'Processamento',
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      P: 'Fabricação',
    },
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeValue: 'Valor total produzido',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    producedCount: 'Unidades produzidas',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeRevenue: 'Receita total',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    soldCount: 'Unidades vendidas',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    ordersCompleted: 'Pedidos concluídos',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeOrderRevenue: 'Receita total de pedidos',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeShopRevenue: 'Receita comercial total',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    runs: 'Fazendas vendidas',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    researched: 'Itens pesquisados',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    qualityDraws: 'Melhorias de qualidade',
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    techLevels: 'Níveis de tecnologia permanente',
  },
  saleHistory: {
    // 用途：出售庄园历史空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: 'Nenhuma fazenda vendida.',
    // 用途：出售记录卡标题，{run} 为已格式化次数（卡片内约 272px，18px 字）｜上限：全角 15／半角 27
    title: 'Venda nº {run}',
    // 用途：出售记录卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    productionValue: 'Valor produzido até a venda',
  },
};
