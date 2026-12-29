// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。生产分类：田地、畜牧（养殖场）、鱼塘、矿洞、料坊、工房各页与其弹窗（选择、批量管理、升级、详情、时空胶囊加速），
// 以及物品详情与生产链弹窗（item-chain）。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  // 设施与工位名称
  facility: {
    // 用途：设施名，代入「升级{place}」「{place}详情」「清空{place}」等标题与按钮（弹窗标题 18px，宽约 220px）｜上限：全角 5／半角 9
    C: 'Terreno',
    // 用途：同上，养殖场｜上限：全角 5／半角 9
    L: 'Criatório',
    // 用途：同上，鱼塘｜上限：全角 5／半角 9
    F: 'Viveiro',
    // 用途：同上，矿洞｜上限：全角 5／半角 9
    M: 'Mina',
  },
  stationName: {
    // 用途：料坊工位名，代入「增设{place}」「升级{place}」「{place}详情」等｜上限：全角 5／半角 9
    I: 'Posto de processamento',
    // 用途：工房工位名，同上｜上限：全角 5／半角 9
    P: 'Posto de fabricação',
  },
  // 空设施／空工位名称：卡片标题（27px，宽约 250px）与批量管理格子名（13px，格宽约 80px）
  emptySlot: {
    // 用途：空田地｜上限：全角 6／半角 11
    C: 'Terreno vazio',
    // 用途：空养殖场｜上限：全角 6／半角 11
    L: 'Criatório vazio',
    // 用途：空鱼塘｜上限：全角 6／半角 11
    F: 'Viveiro vazio',
    // 用途：空矿洞｜上限：全角 6／半角 11
    M: 'Mina vazia',
    // 用途：空料坊位｜上限：全角 6／半角 11
    I: 'Posto de processamento vazio',
    // 用途：空工房位｜上限：全角 6／半角 11
    P: 'Posto de fabricação vazio',
  },
  purchase: {
    // 用途：页脚购买按钮与购买弹窗标题（页脚两列按钮约 135px，15px 字）｜上限：全角 8／半角 15
    C: 'Comprar terreno',
    // 用途：同上，养殖场｜上限：全角 8／半角 15
    L: 'Comprar criatório',
    // 用途：同上，鱼塘｜上限：全角 8／半角 15
    F: 'Comprar viveiro',
    // 用途：同上，矿洞｜上限：全角 8／半角 15
    M: 'Comprar mina',
    // 用途：料坊／工房页脚按钮与弹窗标题，place 为工位名｜上限：全角 8／半角 15
    station: 'Adicionar · {place}',
    // 用途：购买设施弹窗行标签｜上限：全角 8／半角 15
    countAfter: 'Total após a compra',
    // 用途：增设工位弹窗行标签｜上限：全角 8／半角 15
    stationCount: 'Postos existentes',
    // 用途：购买弹窗确认按钮（两列，约 125px，15px 字）｜上限：全角 8／半角 15
    confirm: 'Confirmar compra',
    // 用途：购买按钮禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    full: 'Limite de instalações atingido',
    // 用途：养殖场／鱼塘／矿洞购买按钮禁用原因提示，该类尚无已解锁品种（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    varietyLocked: {
      // 用途：养殖场｜上限：全角 15／半角 27
      L: 'Pesquise uma raça antes',
      // 用途：鱼塘｜上限：全角 15／半角 27
      F: 'Pesquise um peixe antes',
      // 用途：矿洞｜上限：全角 15／半角 27
      M: 'Pesquise um minério antes',
    },
  },
  // 用途：时空胶囊加速对象名，代入「加速{place}」标题｜上限：全角 5／半角 9
  capsuleCategory: {
    // 用途：田地｜上限：全角 5／半角 9
    C: 'Lavoura',
    // 用途：畜牧｜上限：全角 5／半角 9
    L: 'Criação',
    // 用途：鱼塘｜上限：全角 5／半角 9
    F: 'Viveiros',
    // 用途：矿洞｜上限：全角 5／半角 9
    M: 'Minas',
    // 用途：料坊｜上限：全角 5／半角 9
    I: 'Processamento',
    // 用途：工房｜上限：全角 5／半角 9
    P: 'Fabricação',
  },
  time: {
    // 用途：剩余时间／生产耗时，秒（倒计时 13px，宽约 80px；选择格耗时）｜上限：全角 6／半角 11
    seconds: '{s} s',
    // 用途：剩余时间／生产耗时，整分｜上限：全角 6／半角 11
    minutes: '{m} min',
    // 用途：剩余时间／生产耗时，分与秒｜上限：全角 6／半角 11
    minutesSeconds: '{m} min {s} s',
    // 用途：时空胶囊快进时长与快捷按钮，分钟（快捷按钮四列约 60px，15px 字）｜上限：全角 4／半角 7
    capsuleMinutes: '{m} min',
    // 用途：时空胶囊快进时长与快捷按钮，整小时｜上限：全角 4／半角 7
    capsuleHours: '{h} h',
    // 用途：时空胶囊快进时长明细值（15px，宽约 130px）｜上限：全角 8／半角 15
    capsuleHoursMinutes: '{h} h {m} min',
  },
  common: {
    // 用途：等级显示（徽章、行值、格子说明）｜上限：全角 6／半角 11
    level: 'Nív. {level}',
    // 用途：等级区间，from、to 为该范围的最低与最高等级数字；用于批量升级对照行（15px，半宽约 120px）｜上限（含数字）：全角 8／半角 14
    levelRange: 'Nív. {from} a {to}',
    // 用途：件数（工房／料坊产出与库存）｜上限：全角 6／半角 11
    pieces: '{amount} un.',
    // 用途：份数（设施产出与库存）｜上限：全角 6／半角 11
    portions: '{amount} porções',
    // 用途：升级与购买弹窗的金币价格行名，行首附金币图标（15px，宽约 120px）｜上限：全角 8／半角 14
    coinCost: "Custo",
    // 用途：各处「升级」按钮（生产卡片三列约 80px，15px 字）｜上限：全角 5／半角 9
    upgrade: 'Melhorar',
    // 用途：设施／工位行标签「等级」（15px，宽约 130px）｜上限：全角 8／半角 15
    levelLabel: 'Nível',
    // 用途：前往研究页按钮（整宽约 270px）｜上限：全角 17／半角 31
    goResearch: 'Ir à pesquisa',
    // 用途：生产卡片、最小视图与批量管理「订单」标签徽章（15px）｜上限：全角 4／半角 7
    orderTag: 'Pedidos',
    // 用途：生产卡片「订单排产」徽章，紧接「订单」徽章，不带 ×N（15px）｜上限：全角 4／半角 7
    planTag: 'Plano de pedido',
    // 用途：生产卡片（完整、紧凑）与批量管理「智能排产」徽章（teal 色调），紧接「订单」徽章，不与「订单排产」徽章同时出现，不带 ×N（15px）｜上限：全角 4／半角 7
    autoTag: 'Plano auto',
    // 用途：最小视图与批量管理标签行把「订单」与「订单排产」或「智能排产」拼成一行；选择格子把「订单×N」与「订单排产×N」拼成一行，a 为订单标签、b 为订单排产或智能排产标签（格宽约 144px，10px 字，单行超宽缩字号）｜上限：拼接结果全角 14／半角 26
    tagJoin: '{a} · {b}',
    // 用途：清空后浮动提示，place 为设施或工位名（17px，宽约 260px）｜上限：全角 15／半角 27
    cleared: 'Produção removida · {place}',
    // 用途：卡片角落与详情弹窗的清空按钮，place 为设施或工位名（整宽约 270px）｜上限：全角 10／半角 18
    clear: 'Limpar · {place}',
    // 用途：升级弹窗标题，place 为设施或工位名（18px，宽约 220px）｜上限：全角 12／半角 22
    upgradeTitle: 'Melhorar · {place}',
    // 用途：详情弹窗标题，place 为设施或工位名｜上限：全角 12／半角 22
    detailsTitle: 'Detalhes · {place}',
    // 用途：升级弹窗确认按钮（两列约 125px，15px 字）｜上限：全角 8／半角 15
    confirmUpgrade: 'Confirmar melhoria',
    // 用途：升级提交中的按钮文字｜上限：全角 8／半角 15
    upgrading: 'Melhorando…',
    // 用途：升级成功浮动提示（17px，宽约 260px）｜上限：全角 15／半角 27
    upgradedTo: 'Melhorar até o nív. {level}',
  },
  // 用途：手动改动订单排产线（换种／换配方、清空、批量更换与停止）前的确认弹窗
  planChange: {
    // 用途：改动订单排产线居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Alterar plano de pedido',
    // 用途：单条改动订单排产线的确认正文，末行接 planChange.ask（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 5 行
    single: 'Depois da alteração, esta linha deixará de abastecer pedidos e não será mais retirada automaticamente com eles.',
    // 用途：批量改动的确认正文，count 为将被实际改动的订单排产线条数，末行接 planChange.ask（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 7 行
    batch: 'Há {count} linhas com plano de pedido entre as selecionadas. Depois da alteração, elas deixam de abastecer pedidos e não serão mais retiradas automaticamente com eles.',
    // 用途：改动订单排产线、智能排产线及两者合并的确认窗正文最后一行（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 2 行
    ask: 'Quer mesmo fazer essa alteração?',
    // 用途：确认窗取消按钮，关闭确认回到原弹窗或页面（两键并排，每键文字区 106px，16px 字）｜上限：每行全角 6／半角 12，最多 2 行
    keep: 'Pensar melhor',
    // 用途：确认窗确认按钮，提交原操作（两键并排，每键文字区 106px，16px 字）｜上限：每行全角 6／半角 12，最多 2 行
    confirm: 'Alterar',
  },
  // 用途：手动改动智能排产线（换种／换配方、清空、批量更换与停止）前的确认弹窗；与订单排产线确认合并为一个弹窗时标题用 mixedTitle，正文依次显示两段；按钮沿用 planChange.keep／confirm
  autoChange: {
    // 用途：改动智能排产线居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Alterar plano auto',
    // 用途：订单排产线与智能排产线两种确认合并时的居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    mixedTitle: 'Alterar linhas',
    // 用途：单条改动智能排产线的确认正文，末行接 planChange.ask（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
    single: 'Depois da alteração, o plano auto não vai mais ajustar esta linha.',
    // 用途：批量改动的确认正文，count 为将被实际改动的智能排产线条数，末行接 planChange.ask（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 5 行
    batch: 'Há {count} linhas com plano auto entre as selecionadas. Depois da alteração, o plano auto não vai mais ajustá-las.',
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: 'Saldo insuficiente',
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: 'Faltam {amount} moedas',
  },
  // 用途：安排生产动作名，按钮文字（生产卡片两列约 125px／三列约 80px，15px 字），并代入「确认{action}」「已{action}」｜上限：全角 5／半角 9
  assign: {
    // 用途：工位已有配方时｜上限：全角 5／半角 9
    recipeReplace: 'Trocar receita',
    // 用途：工位无配方时｜上限：全角 5／半角 9
    recipeChoose: 'Escolher receita',
    // 用途：田地已种植时｜上限：全角 5／半角 9
    cropReplace: 'Trocar cultura',
    // 用途：空田地｜上限：全角 5／半角 9
    cropSow: 'Semear',
    // 用途：矿洞已开采时｜上限：全角 5／半角 9
    mineReplace: 'Trocar minério',
    // 用途：空矿洞｜上限：全角 5／半角 9
    mineStart: 'Extrair',
    // 用途：养殖场／鱼塘已养殖时｜上限：全角 5／半角 9
    stockReplace: 'Trocar espécie',
    // 用途：空养殖场／鱼塘｜上限：全角 5／半角 9
    stockStart: 'Iniciar criação',
    // 用途：安排成功浮动提示，action 为上列动作名（17px，宽约 260px）｜上限：全角 15／半角 27
    done: 'Concluído · {action}',
    // 用途：工位切换配方成功浮动提示｜上限：全角 15／半角 27
    recipeSwitched: 'Receita trocada',
    // 用途：工位安排配方成功浮动提示｜上限：全角 15／半角 27
    recipeArranged: 'Receita definida',
  },
  choose: {
    // 用途：选择作物弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    C: 'Escolher cultura',
    // 用途：选择牲畜弹窗标题｜上限：全角 12／半角 22
    L: 'Escolher animal',
    // 用途：选择矿种弹窗标题｜上限：全角 12／半角 22
    M: 'Escolher minério',
    // 用途：选择鱼种弹窗标题｜上限：全角 12／半角 22
    F: 'Escolher peixe',
    // 用途：选择配方弹窗标题｜上限：全角 12／半角 22
    recipe: 'Escolher receita',
    // 用途：选择设施品种时无可选项的说明（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    noneVarieties: 'Desbloqueie a espécie na pesquisa para começar.',
    // 用途：选择配方时无可选项的空状态（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    noneRecipes: 'Nenhuma receita pesquisada.',
    // 用途：选择弹窗右上图标按钮的提示，切到详细显示（17px 浮动提示）｜上限：全角 15／半角 27
    showDetails: 'Ver detalhes',
    // 用途：选择弹窗右上图标按钮的提示，切到仅图标｜上限：全角 15／半角 27
    showIcons: 'Ver só ícones',
    // 用途：选择格子「订单×N」标记，count 为生产链包含该物品的已接受订单数（10px，格宽约 80px）｜上限：全角 6／半角 11
    orderCount: 'Pedidos ×{count}',
    // 用途：选择格子「订单排产×N」标记，接在「订单×N」之后同一行，count 为该配方全部产线绑定的不同订单数（格宽约 80px，10px 字）｜上限：全角 8／半角 14
    planCount: 'Plano ped. ×{count}',
    filter: {
      // 用途：选择弹窗筛选组「全部」（4 格页签，每格约 66px，15px 字）｜上限：全角 4／半角 8
      all: 'Tudo',
      // 用途：选择弹窗筛选组「涨价」，筛选产物当前涨价的选项（同上）｜上限：全角 4／半角 8
      rising: 'Em alta',
      // 用途：选择弹窗筛选组「订单」，筛选带「订单×N」标记的选项（同上）｜上限：全角 4／半角 8
      order: 'Pedidos',
      // 用途：选择弹窗筛选组「订单排产」，筛选已有订单排产产线的选项（同上）｜上限：全角 4／半角 8
      plan: 'Plano de pedido',
    },
    // 用途：选择格中已安排数量（12px，格宽约 80px）｜上限：全角 6／半角 12
    assignedCount: 'Linhas programadas · {count}',
  },
  batch: {
    // 用途：批量选择弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    chooseRecipe: 'Escolher receita em grupo',
    // 用途：同上，作物｜上限：全角 12／半角 22
    chooseC: 'Escolher cultura em grupo',
    // 用途：同上，牲畜｜上限：全角 12／半角 22
    chooseL: 'Escolher animal em grupo',
    // 用途：同上，矿种｜上限：全角 12／半角 22
    chooseM: 'Escolher minério em grupo',
    // 用途：同上，鱼种｜上限：全角 12／半角 22
    chooseF: 'Escolher peixe em grupo',
    // 用途：批量选择确认页物品说明（13px，宽约 200px）｜上限：全角 15／半角 27
    applyTo: 'Aplicar em {count}',
    // 用途：批量选择确认按钮，action 为安排动作名（两列约 125px，15px 字）｜上限：全角 8／半角 15
    confirmAction: 'Confirmar · {action}',
    // 用途：批量应用成功浮动提示（17px，宽约 260px）｜上限：全角 15／半角 27
    applied: 'Aplicado em {count}',
    // 用途：批量选择无配方空状态（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    noneRecipes: 'Nenhuma receita pesquisada atende ao filtro.',
    // 用途：批量选择无品种空状态｜上限：每行全角 18／半角 32，最多 2 行
    noneVarieties: 'Nenhuma espécie pesquisada atende ao filtro.',
    // 用途：批量清空居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    clearTitle: 'Limpar grupo',
    // 用途：批量清空确认窗正文，count 为将停止生产并清空的条数（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 5 行
    clearQuestion: 'Das linhas selecionadas, {count} vão parar de produzir e ficar vazias. Quer mesmo limpá-las?',
    // 用途：批量清空确认窗确认按钮（两键并排，每键文字区 106px，16px 字）｜上限：每行全角 6／半角 12，最多 2 行
    confirmClear: 'Confirmar limpeza',
    // 用途：批量清空成功浮动提示｜上限：全角 15／半角 27
    cleared: 'Grupo limpo',
    // 用途：批量清空确认窗灰色确认键与管理弹窗清空按钮的禁用原因，place 为设施或工位名（宽 296px，16px 字）｜上限：每行全角 18／半角 34，最多 2 行
    allEmpty: 'As instalações selecionadas estão vazias · {place}',
    // 用途：批量升级弹窗标题｜上限：全角 12／半角 22
    upgradeTitle: 'Melhorar grupo',
    // 用途：批量升级平均分配开关文字（15px，宽约 200px）｜上限：全角 13／半角 24
    even: 'Distribuir por igual',
    // 用途：批量升级行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    upgradable: 'Pode melhorar',
    // 用途：批量升级可升级数量值｜上限：全角 8／半角 15
    upgradableCount: '{count} / {total}',
    // 用途：工位批量升级说明（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 2 行
    stationNote: 'A melhoria e o aumento de insumos entram em vigor no próximo lote.',
    // 用途：设施批量升级说明（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 2 行
    facilityNote: 'A produção passa a usar o novo nível e o horário de colheita se mantém.',
  },
  // 用途：生产页「智能排产」弹窗（弹窗内容 284px）；类别名沿用 nav.lineTabs，「取消」沿用 common.cancel
  autoPlan: {
    // 用途：弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Plano auto',
    // 用途：价格口径小标题（小标题行宽约 284px，15px 字）｜上限：全角 18／半角 34
    price: 'Preço',
    // 用途：价格口径单选「按原价」（两项并排，每项文字区约 122px，16px 字）｜上限：全角 7／半角 13
    priceBase: 'Preço base',
    // 用途：价格口径单选「按行情」（同上）｜上限：全角 7／半角 13
    priceMarket: 'Cotação',
    // 用途：物品范围开关，打开时排产也可安排本轮未生产过的已研发物品（开关行文字区约 232px＝面板 284px 减开关 52px，15px 字，单行）｜上限：全角 15／半角 28
    includeUnproduced: 'Incluir não produzidos',
    // 用途：范围小标题（小标题行宽约 284px，15px 字）｜上限：全角 18／半角 34
    scope: 'Alcance',
    // 用途：范围类别按钮下方的可调产线条数，count 为该类条数（六键分两行，每键约 88px，13px 字）｜上限：全角 6／半角 12
    kindCount: 'Linhas: {count}',
    // 用途：预览汇总第一行，count 为改动产线条数（宽约 284px，16px 字）｜上限：全角 17／半角 32
    changes: 'Alterações: {count}',
    // 用途：预览汇总第二行，改动含手动产线时显示，count 为其中原为普通产线或链路缺损订单线的条数（宽约 284px，15px 字）｜上限：全角 18／半角 34
    manual: 'Manuais: {count}',
    // 用途：预览「每小时净收益」行标题（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
    value: 'Lucro líquido/h',
    // 用途：同行右侧值，from 为当前值、to 为执行后值，均为已格式化金币数（行值区约 142px，16px 字）｜上限：全角 8／半角 16（含数字）
    valueChange: '{from} → {to}',
    // 用途：变更卡片「手动」徽章，原产线为手动安排的普通产线时显示（15px）｜上限：全角 4／半角 7
    manualTag: 'Manual',
    // 用途：弹窗「执行」按钮，与「取消」并排（两键并排，每键文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirm: 'Executar',
    // 用途：无改动时点按灰色「执行」的红色原因浮字（17px 浮动提示）｜上限：全角 15／半角 27
    noChange: 'Já é o melhor plano',
    // 用途：后台计算期间智能排产面板汇总区的占位灰字（行宽约 284px），同时作「执行」灰显时点按的原因浮字（17px，宽约 260px）｜上限：全角 15／半角 27
    computing: 'Calculando…',
  },
  // 用途：「全部产线」弹窗（弹窗内容 284px），由大地图「产线」按钮或产线页标题栏小房子打开；类别名沿用 nav.lineTabs，「智能排产」按钮沿用 manage.autoPlan，管理员横幅对白见 help.lineOverview
  overview: {
    // 用途：弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Todas as linhas',
    // 用途：类别卡片第二行，该类没有空闲产线时显示，count 为该类产线条数，可能为 0 或 1（两列卡片，去掉右侧箭头后每张文字区约 121px，13px 字，超出时自动缩字号）｜上限（含数字）：全角 9／半角 16
    count: 'Linhas: {count}',
    // 用途：类别卡片第二行，该类有空闲产线时显示，count 为该类产线条数、idle 为其中空闲条数，均可能为 1（两列卡片，去掉右侧箭头后每张文字区约 121px，13px 字，超出时自动缩字号）｜上限（含数字）：全角 9／半角 16
    countIdle: 'Linhas: {count}, vazias: {idle}',
    // 用途：该类产线全部同级时的产线等级，level 为等级数字；用于「全部产线」类别卡片第三行（两列卡片，去掉右侧箭头后每张文字区约 121px，13px 字，超出时自动缩字号）与「产线升级」类别选择按钮第二行（最低等级不提升时显示；两列按钮，每键文字区约 105px，13px 字，超出时自动缩字号）｜上限（含数字）：卡片全角 9／半角 16；选择按钮全角 8／半角 14
    level: 'Linhas nív. {level}',
    // 用途：该类产线的等级区间，from、to 为最低与最高等级数字；用于「全部产线」类别卡片第三行（两列卡片，去掉右侧箭头后每张文字区约 121px，13px 字，超出时自动缩字号）与「产线升级」类别选择按钮第二行（最低等级不提升时显示；两列按钮，每键文字区约 105px，13px 字，超出时自动缩字号）｜上限（含数字）：卡片全角 9／半角 16；选择按钮全角 8／半角 14
    levelRange: 'Linhas nív. {from}–{to}',
    // 用途：弹窗底部「产线升级」按钮，与「智能排产」并排（两键并排，每键文字区约 122px，16px 字）｜上限：全角 7／半角 13
    upgrade: 'Melhorar linhas',
  },
  // 用途：「产线升级」弹窗（弹窗内容 284px）；类别名沿用 nav.lineTabs，花费行沿用 common.coinCost，按钮沿用 common.cancel、common.upgrade 与 common.upgrading
  lineUpgrade: {
    // 用途：弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Melhorar linhas',
    // 用途：弹窗顶部的分配说明（说明行宽 284px，13px 字，单行）｜上限：全角 21／半角 39
    note: 'Primeiro, as de menor nível',
    // 用途：投入比例进度条的标题（标题行宽约 284px，16px 字）｜上限：全角 17／半角 32
    budget: 'Orçamento',
    // 用途：类别选择按钮第二行，该类最低等级会提升时显示，from、to 为最低等级升级前后的数字；不提升时显示 overview.levelRange 或 overview.level（两列按钮，每键文字区约 105px，13px 字，超出时自动缩字号）｜上限（含数字）：全角 8／半角 14
    change: 'Nív. mín. {from} → {to}',
    // 用途：类别选择按钮第二行，该类没有产线时显示（两列按钮，每键文字区约 105px，13px 字，超出时自动缩字号）｜上限：全角 8／半角 14
    none: 'Sem linhas',
    // 用途：未选类别时点按灰色「升级」的原因浮字（17px 浮动提示）｜上限：全角 15／半角 27
    pickKind: 'Escolha primeiro os tipos',
    // 用途：所选比例的金币不足以升任何一级时点按灰色「升级」的原因浮字（17px 浮动提示）｜上限：全角 15／半角 27
    lowBudget: 'Orçamento insuficiente',
  },
  manage: {
    // 用途：生产页「批量管理」按钮（三键一行「批量管理｜缩小｜放大」，每键约 85px，15px 字）｜上限：全角 5／半角 10
    button: 'Gestão em grupo',
    // 用途：「全部产线」弹窗底部「智能排产」按钮，与「产线升级」并排，打开智能排产弹窗（两键并排，每键文字区约 122px，16px 字）｜上限：全角 7／半角 13
    autoPlan: 'Plano auto',
    // 用途：「智能排产」按钮灰显时点按的原因浮字（17px 浮动提示）｜上限：全角 15／半角 27
    noAutoLines: 'Nenhuma linha ajustável',
    // 用途：批量管理弹窗标题，place 为设施或工位名（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Gestão em grupo · {place}',
    // 用途：批量管理弹窗标题（料坊／工房有来源筛选时），source 为来源分类名｜上限：全角 12／半角 22
    titleFiltered: 'Gestão em grupo · {place} · {source}',
    // 用途：批量管理已选数量行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    selected: 'Selecionado',
    // 用途：全选按钮（两列约 125px）｜上限：全角 8／半角 15
    selectAll: 'Selecionar tudo',
    // 用途：全选禁用原因（17px 浮动提示）｜上限：全角 15／半角 27
    allSelected: 'Tudo selecionado',
    // 用途：取消选择按钮（两列约 125px）｜上限：全角 8／半角 15
    deselect: 'Limpar seleção',
    // 用途：未勾选时的禁用原因，place 为设施或工位名（17px 浮动提示）｜上限：全角 15／半角 27
    pickFirst: 'Selecione onde aplicar · {place}',
    // 用途：批量管理清空按钮（三列约 80px）｜上限：全角 5／半角 9
    clear: 'Limpar',
    // 用途：批量管理格子第一行，编号与等级（13px，格宽约 80px）｜上限：全角 6／半角 11
    slot: '#{index} · Nív. {level}',
    // 用途：批量管理格子总价行与卡片总价（13px，格宽约 80px）｜上限：全角 6／半角 11
    total: 'Total · {total}',
    // 用途：批量管理按钮禁用原因（筛选下为空），place 为工位名（17px 浮动提示）｜上限：全角 15／半角 27
    noneInFilter: 'Nenhum resultado no filtro · {place}',
    // 用途：批量管理按钮禁用原因（尚无设施），place 为设施或工位名｜上限：全角 15／半角 27
    noneYet: 'Ainda sem instalações · {place}',
    // 用途：缩小视图按钮（三键一行「批量管理｜缩小｜放大」，每键约 85px，15px 字）｜上限：全角 5／半角 10
    zoomOut: 'Reduzir',
    // 用途：缩小按钮禁用原因（17px 浮动提示）｜上限：全角 15／半角 27
    zoomedOut: 'Zoom mínimo',
    // 用途：升级弹窗步进按钮「最高可升」（四列约 60px，15px 字）｜上限：全角 4／半角 7
    maxUpgrade: 'Nível máximo possível',
    // 用途：放大视图按钮（三键一行「批量管理｜缩小｜放大」，每键约 85px，15px 字）｜上限：全角 5／半角 10
    zoomIn: 'Ampliar',
    // 用途：放大按钮禁用原因｜上限：全角 15／半角 27
    zoomedIn: 'Zoom máximo',
  },
  output: {
    // 用途：进行中批次的产出前缀「本批」（与数量同行，13px）｜上限：全角 3／半角 5
    thisBatch: 'Lote atual',
    // 用途：未开始批次的产出前缀「下批」｜上限：全角 3／半角 5
    nextBatch: 'Próximo lote',
    // 用途：批量管理格子产出行，label 为本批／下批，amount 含单位（13px，格宽约 80px）｜上限：全角 6／半角 11
    line: '{label} {amount}',
    // 用途：缩小视图卡片产出行（13px，卡宽约 130px）｜上限：全角 10／半角 18
    compactLine: '{label} {amount} · Total {total}',
    // 用途：设施升级弹窗对照行，进行中批次的产物（15px，宽约 120px）｜上限：全角 8／半角 14
    thisBatchOf: 'Lote atual · {item}',
    // 用途：设施升级弹窗对照行，每批产物｜上限：全角 8／半角 14
    perBatchOf: 'Por lote · {item}',
    // 用途：设施卡片产出指标行，非田地（15px，宽约 150px）｜上限：全角 10／半角 18
    perBatchOutputOf: 'Produção por lote · {item}',
    // 用途：工位升级弹窗对照行，含产物名（15px，宽约 120px）｜上限：全角 8／半角 14
    stationPerBatchOf: 'Produção por lote · {item}',
    // 用途：设施卡片产出指标行，田地（15px，宽约 150px）｜上限：全角 10／半角 18
    cropPerBatch: 'Colheita por lote',
    // 用途：设施卡片总价指标行｜上限：全角 10／半角 18
    total: 'Total',
    // 用途：行标签／统计「本批产出」（15px，宽约 130px）｜上限：全角 8／半角 15
    thisBatchOutput: 'Produção do lote atual',
    // 用途：行标签／统计「每批产出」｜上限：全角 8／半角 15
    perBatchOutput: 'Produção por lote',
    // 用途：行标签「下批产出」｜上限：全角 8／半角 15
    nextBatchOutput: 'Produção do próximo lote',
    // 用途：行标签「下批耗时」｜上限：全角 8／半角 15
    nextDuration: 'Duração do próximo lote',
    // 用途：行标签「下批安排」（设施详情、设施卡片）｜上限：全角 8／半角 15
    nextAssigned: 'Próxima produção',
    // 用途：田地卡片行标签「下批播种」｜上限：全角 8／半角 15
    nextSown: 'Próximo plantio',
  },
  facilityDetail: {
    // 用途：设施详情行标签「产出品项」（15px，宽约 130px）｜上限：全角 8／半角 15
    product: 'Item produzido',
    // 用途：设施详情行标签「仓库库存」｜上限：全角 8／半角 15
    stock: 'Estoque no armazém',
    // 用途：设施倒计时标签（13px，宽约 80px）｜上限：全角 6／半角 11
    untilHarvest: 'Colheita em',
    // 用途：设施升级弹窗说明，有进行中批次（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 2 行
    upgradeNoteActive: 'A melhoria aumenta a produção do lote atual e mantém o horário da colheita.',
    // 用途：设施升级弹窗说明，无进行中批次｜上限：每行全角 20／半角 37，最多 2 行
    upgradeNoteIdle: 'A melhoria altera imediatamente a produção por lote.',
  },
  station: {
    // 用途：工位卡片／详情状态徽章，生产中（15px；徽章宽按四项最长文字取齐）｜上限：全角 6／半角 11
    producing: 'Em produção',
    // 用途：工位状态徽章，等待安排｜上限：全角 6／半角 11
    waitingAssign: 'Aguardando definição',
    // 用途：工位状态徽章，材料已被留存数量占用｜上限：全角 6／半角 11
    reserved: 'Retido',
    // 用途：工位状态徽章，等待材料｜上限：全角 6／半角 11
    waitingMaterials: 'Aguardando materiais',
    // 用途：工位倒计时标签（13px，宽约 80px）｜上限：全角 6／半角 11
    remaining: 'Restante',
    // 用途：工位倒计时缺料暂停文字｜上限：全角 6／半角 11
    paused: 'Pausa',
    // 用途：工位详情／卡片行标签「当前库存」（15px，宽约 130px）｜上限：全角 8／半角 15
    stock: 'Estoque atual',
    // 用途：工位详情行标签「下批配方」｜上限：全角 8／半角 15
    nextRecipe: 'Receita do próximo lote',
    // 用途：工位详情行标签「直接机会增值」｜上限：全角 8／半角 15
    valueAdded: 'Valor agregado direto',
    // 用途：直接机会增值行值，amount 为缩写数字（15px，宽约 130px）｜上限：全角 8／半角 15
    valueAddedAmount: '{amount} moedas',
    // 用途：增值为负时的说明（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 2 行
    negativeValue: 'O produto vale menos que os insumos vendidos separadamente. Pesquisas e tarefas ainda podem exigir esse item.',
    // 用途：工位材料表上方小标题，进行中批次时（13px）｜上限：全角 20／半角 37
    nextMaterials: 'Insumos do próximo lote',
    // 用途：工位材料表上方小标题｜上限：全角 20／半角 37
    materials: 'Material',
    // 用途：查看材料来源按钮（三列约 80px／整宽）｜上限：全角 5／半角 9
    viewSources: 'Ver origem',
    // 用途：多材料来源选择弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    sourcesTitle: 'Ver origem dos materiais',
    // 用途：单一材料来源按钮，item 为物品名（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    sourceOf: 'Ver origem · {item}',
    // 用途：调整留存数量按钮（整宽约 270px）｜上限：全角 17／半角 31
    adjustReserve: 'Ajustar estoque mínimo',
    // 用途：调整留存数量按钮，多材料时附物品名｜上限：全角 17／半角 31
    adjustReserveOf: 'Ajustar estoque mínimo · {item}',
    // 用途：工位详情行标签「原料分配」，右侧附「？」按钮（15px，宽约 130px）｜上限：全角 8／半角 15
    priority: 'Distribuição',
    priorityHelp: {
      // 用途：「原料分配」行「？」由该工位所属类型（料坊／工房）管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Faltou farinha? Primeiro os postos com 「Prioridade」, depois os de 「Pedido」 e por fim os demais. Se der pra todos, nem mexa!',
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Os postos com 「Prioridade」 recebem antes dos de 「Pedido」. Os demais vêm por último. Pão urgente? Use 「Dar prioridade」 no posto.',
    },
    // 用途：原料分配值「优先」，也用作工位卡标签徽章（15px）｜上限：全角 4／半角 10
    priorityHigh: 'Prioridade',
    // 用途：原料分配值「普通」｜上限：全角 8／半角 15
    priorityNormal: 'Normal',
    // 用途：原料分配值「订单」（未手动优先的订单工位）｜上限：全角 8／半角 15
    priorityOrder: 'Pedido',
    // 用途：切换为普通优先级按钮（两列约 125px）｜上限：全角 8／半角 15
    setNormal: 'Definir como normal',
    // 用途：切换为优先按钮｜上限：全角 8／半角 15
    setHigh: 'Dar prioridade',
    // 用途：切换优先级后的浮动提示（17px，宽约 260px）｜上限：全角 15／半角 27
    setNormalDone: 'Prioridade normal',
    // 用途：同上｜上限：全角 15／半角 27
    setHighDone: 'Prioridade alta',
    // 用途：工位升级弹窗说明，有进行中批次（13px，宽约 270px）｜上限：每行全角 20／半角 37，最多 3 行
    upgradeNoteActive: 'O aumento de produção e de insumos começa no próximo lote. O lote atual mantém a produção e os insumos já deduzidos.',
    // 用途：工位升级弹窗说明，无进行中批次｜上限：每行全角 20／半角 37，最多 2 行
    upgradeNoteIdle: 'A melhoria começa no próximo lote. O consumo de insumos por lote aumenta com o nível.',
  },
  page: {
    // 用途：生产页聚焦未安排品项时的说明，place 为设施名（13px，宽约 200px）｜上限：每行全角 15／半角 27，最多 2 行
    facilityNote: 'Definir produção · {place}',
    // 用途：料坊／工房页聚焦未安排配方时的说明，place 为工位名｜上限：每行全角 15／半角 27，最多 2 行
    stationNote: 'Escolher a receita · {place}',
    // 用途：料坊／工房页筛选后无工位的空状态（15px，宽约 290px）｜上限：每行全角 19／半角 35，最多 2 行
    noStations: 'Nenhum posto corresponde ao filtro.',
    emptyHint: {
      // 用途：田地页无地块的空状态（15px，宽约 290px）｜上限：每行全角 19／半角 35，最多 2 行
      C: 'Compre um terreno para semear.',
      // 用途：畜牧页无养殖场的空状态｜上限：每行全角 19／半角 35，最多 2 行
      L: 'Compre um criatório para começar a criação.',
      // 用途：鱼塘页无鱼塘的空状态｜上限：每行全角 19／半角 35，最多 2 行
      F: 'Compre um viveiro para criar peixes.',
      // 用途：矿洞页无矿洞的空状态｜上限：每行全角 19／半角 35，最多 2 行
      M: 'Compre uma mina para extrair minérios.',
    },
    // 无设施且该类尚无已解锁品种时的空状态，下方带「前往研究」按钮（15px，宽约 290px）。
    researchHint: {
      // 用途：畜牧页空状态｜上限：每行全角 19／半角 35，最多 2 行
      L: 'Pesquise algumas vezes: há chance de desbloquear uma raça.',
      // 用途：鱼塘页空状态｜上限：每行全角 19／半角 35，最多 2 行
      F: 'Pesquise algumas vezes: há chance de desbloquear um peixe.',
      // 用途：矿洞页空状态｜上限：每行全角 19／半角 35，最多 2 行
      M: 'Pesquise algumas vezes: há chance de desbloquear um minério.',
    },
  },
  capsule: {
    // 用途：页脚加速按钮（两列约 135px，15px 字）与加速弹窗确认按钮｜上限：全角 8／半角 15
    accelerate: 'Acelerar',
    // 用途：加速提交中的按钮文字｜上限：全角 8／半角 15
    accelerating: 'Acelerando…',
    // 用途：加速弹窗标题，place 为加速对象名（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Acelerar · {place}',
    // 用途：快捷按钮「最大」（四列约 60px，15px 字）｜上限：全角 4／半角 7
    max: 'Máximo',
    // 用途：加速明细行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    duration: 'Tempo adiantado',
    // 用途：加速明细行标签｜上限：全角 8／半角 15
    cost: 'Cápsulas usadas',
    // 用途：加速明细行标签｜上限：全角 8／半角 15
    batches: 'Lotes previstos',
    // 用途：无法加速时的说明（13px，宽约 270px）｜上限：全角 20／半角 37
    unusable: 'Aceleração indisponível agora.',
    // 用途：快捷按钮超出可选上限的禁用原因（17px 浮动提示）｜上限：全角 15／半角 27
    tooMany: 'Quantidade acima do limite de cápsulas',
    // 用途：快捷按钮超出可选上限且由料坊／工房停工截断时的禁用原因（17px 浮动提示）｜上限：全角 15／半角 27
    stalled: 'Faltam materiais',
    // 用途：触及胶囊单次消耗上限的快捷按钮禁用原因，amount 为数量（17px 浮动提示）｜上限：全角 15／半角 27
    useLimit: 'Máx. {amount} por uso',
    // 用途：胶囊不足的禁用原因｜上限：全角 15／半角 27
    notEnough: 'Cápsulas do tempo insuficientes',
    // 用途：有生产但无法加速的禁用原因｜上限：全角 15／半角 27
    nothingToSpeed: 'Não há produção que possa ser acelerada',
    // 用途：无生产时的禁用原因｜上限：全角 15／半角 27
    idle: 'Não há produção em andamento',
  },
  chain: {
    // 用途：物品详情与生产链弹窗行标签「当前库存」（15px，宽约 130px）｜上限：全角 8／半角 15
    stock: 'Estoque atual',
    // 用途：订单物品详情行标签「本单需要」｜上限：全角 8／半角 15
    orderNeed: 'Pedido exige',
    // 用途：件数行值｜上限：全角 8／半角 15
    pieces: '{amount} un.',
    // 用途：生产链小标题（17px，宽约 270px）｜上限：全角 15／半角 28
    heading: 'Cadeia produtiva',
    // 用途：生产链节点卡状态，订单所需数量（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    need: 'Exige {amount}',
  },
};
