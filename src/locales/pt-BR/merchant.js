// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。行脚商页（src/view/merchant-page.js）的全部界面文字：开摊条件、买入货架、卖出求购、数量选择、
// 成交底栏与手动换货弹窗。页面入口按钮名称取导航词条 pageLabel('行脚商')。
// 上限按 320 逻辑像素竖屏计算：页面内容宽 304px，卡片内宽约 288px，弹窗内容宽 284px，弹窗标题区 192px。
export default {
  // 用途：件数，count 为缩写数字，嵌在行、统计与提示中｜上限：全角 3／半角 6（不含数字）
  pieces: '{count} un.',
  // 用途：金币金额，amount 为缩写数字｜上限：全角 4／半角 8（不含数字）
  coins: '{amount} moedas',
  // 用途：金币不足时的差额提示（货架卡灰字 13px、按钮红色原因浮字 15px，宽约 284px），amount 为缩写数字｜上限：全角 18／半角 34
  coinShortfall: 'Faltam {amount} moedas',
  // 用途：顶部金币余额行标题，左侧附金币图标（行标题区约 125px，16px 字）｜上限：全角 7／半角 14
  balance: 'Saldo',
  // 用途：尚无批次时的空状态标题（卡内文字宽 276px，15px 粗体）｜上限：全角 18／半角 33
  empty: 'Sem estoque no momento.',
  tab: {
    // 用途：买入／卖出页签（两枚并排，每枚文字区约 136px，16px 字）｜上限：全角 8／半角 15
    buy: 'Comprar',
    // 用途：同上｜上限：全角 8／半角 15
    sell: 'Vender',
  },
  restock: {
    // 用途：页内手动换货按钮，count 为剩余次数（按钮文字区约 272px，16px 字）｜上限：全角 17／半角 30
    button: 'Renovar estoque · {count} vez(es)',
    // 用途：手动换货弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Renovar estoque',
    // 用途：手动换货弹窗正文（284px，16px 字）｜上限：每行全角 17／半角 32，最多 2 行
    body: 'A renovação troca a oferta e a lista de compras do mercador.',
    // 用途：弹窗数据行标题（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
    remaining: 'Restam hoje',
    // 用途：弹窗数据行值，count 为次数｜上限：全角 8／半角 16
    times: '{count} vez(es)',
    // 用途：弹窗确认按钮（两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirm: 'Confirmar renovação',
    // 用途：确认换货灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    usedUp: 'Já renovou o estoque hoje',
    // 用途：同上（未开摊）｜上限：全角 18／半角 34
    notOpen: 'O mercador ainda não abriu a banca',
  },
  quantity: {
    // 用途：数量编辑行标题，pieces 为件数文字（卡内行标题区约 144px，16px 字）｜上限：全角 9／半角 16
    selected: 'Selecionado · {pieces}',
    // 用途：数量快捷键「1 件」（四键并排，每键文字区约 56px，14px 字）｜上限：全角 4／半角 7
    one: '1 un.',
    // 用途：比例快捷键灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    percentEmpty: 'Essa proporção dá menos de uma unidade',
    // 用途：改选为可交易上限的按钮，pieces 为件数文字（按钮文字区约 256px，16px 字）｜上限：全角 16／半角 29
    reselect: 'Mudar para {pieces}',
  },
  shelf: {
    // 用途：货架为空时的空状态标题（276px，15px 粗体）｜上限：全角 18／半角 33
    empty: 'A prateleira está vazia.',
    // 用途：货架商品名下的说明行，price 为金币文字、pieces 为件数文字（文字区约 230px，13px 字）｜上限：全角 17／半角 32
    detail: '{price}/un. · Restam {pieces}',
    // 用途：货架卡灰字（卡内宽 288px，13px 字）｜上限：全角 22／半角 40
    soldOut: 'Esgotado',
    // 用途：货架卡灰字（金额不可用时）｜上限：全角 22／半角 40
    noCoins: 'Saldo insuficiente',
  },
  wanted: {
    // 用途：无求购品时的空状态标题（276px，15px 粗体）｜上限：全角 18／半角 33
    empty: 'O mercador não procura nenhum item neste lote.',
    // 用途：求购商品名下的说明行，multiplier 为倍数、price 为金币文字（约 230px，13px 字）｜上限：全角 17／半角 32
    detail: 'Compra a {multiplier}× · {price}/un.',
    // 用途：求购卡三栏统计标题（每栏文字区约 88px，13px 字）｜上限：全角 6／半角 12
    inventory: 'Em estoque',
    // 用途：同上｜上限：全角 6／半角 12
    remaining: 'Ainda aceita',
    // 用途：同上｜上限：全角 6／半角 12
    sellable: 'Pode vender',
    // 用途：求购卡灰字（卡内宽 288px，13px 字）｜上限：全角 22／半角 40
    full: 'O mercador já comprou tudo deste lote.',
    // 用途：求购卡灰字｜上限：全角 22／半角 40
    noStock: 'O armazém está sem esse item.',
    // 用途：求购卡绿色按钮（按钮文字区约 256px，16px 字）｜上限：全角 16／半角 29
    choose: 'Escolher quantidade',
  },
  unavailable: {
    // 用途：成交底栏灰字（底栏宽 284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    none: 'Selecione ao menos 1 unidade.',
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    shelfShort: 'Estoque da banca insuficiente. Restam {pieces}.',
    // 用途：同上，coins 为金币文字｜上限：每行全角 21／半角 39，最多 2 行
    coinsShort: 'Saldo insuficiente. Faltam {coins}.',
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    wantedShort: 'O mercador só aceita mais {pieces}.',
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    stockShort: 'Estoque insuficiente. Há {pieces} no armazém.',
    // 用途：同上｜上限：每行全角 21／半角 39，最多 2 行
    other: 'Não dá para negociar essa quantidade.',
  },
  blocked: {
    // 用途：成交按钮灰显时点按的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    none: 'Escolha uma quantidade primeiro',
    // 用途：同上｜上限：全角 18／半角 34
    shelf: 'A banca não tem tudo isso',
    // 用途：同上（差额不可用时）｜上限：全角 18／半角 34
    coins: 'Faltam moedas',
    // 用途：同上｜上限：全角 18／半角 34
    wanted: 'O mercador não compra tudo isso',
    // 用途：同上｜上限：全角 18／半角 34
    stock: 'Você não tem essa quantidade',
    // 用途：同上｜上限：全角 18／半角 34
    other: 'Tente outra quantidade',
  },
  trade: {
    summary: {
      // 用途：成交底栏数据行标题，pieces 为件数文字（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
      buy: 'Comprar {pieces}',
      // 用途：同上｜上限：全角 8／半角 16
      sell: 'Vender {pieces}',
    },
    // 用途：成交底栏灰字，coins 为金币文字（284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    balance: 'Saldo suficiente · {coins}',
    // 用途：成交底栏灰字（拖动滑杆时）｜上限：每行全角 21／半角 39，最多 2 行
    release: 'Solte para definir a quantidade',
    // 用途：成交底栏灰字｜上限：每行全角 21／半角 39，最多 2 行
    reserving: 'Reservando o estoque selecionado…',
    // 用途：成交底栏灰字｜上限：每行全角 21／半角 39，最多 2 行
    reserveFailed: 'Falha na reserva. Selecione a quantidade de novo.',
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserved: 'Estoque reservado · {pieces}',
    // 用途：报价变化时的底栏灰字，detail 为 newPrice 或 reserveChanged 或空｜上限：每行全角 21／半角 39，最多 2 行
    updated: 'Valor atualizado. {detail}',
    // 用途：嵌入 updated 的单价说明，price 为金币文字｜上限：全角 14／半角 26
    newPrice: 'Novo preço · {price}/un.',
    // 用途：嵌入 updated 的保留量说明｜上限：全角 14／半角 26
    reserveChanged: 'O uso da reserva permanente mudou.',
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserveMax: 'Você pode usar até {pieces} da reserva permanente.',
    // 用途：成交底栏确认按钮（报价已变化时；两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirmNew: 'Confirmar novo valor',
    confirm: {
      // 用途：成交底栏确认按钮｜上限：全角 7／半角 13
      buy: 'Confirmar compra',
      // 用途：同上｜上限：全角 7／半角 13
      sell: 'Confirmar venda',
    },
    // 用途：卖出确认灰显（预留中）时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    preparing: 'Preparando a mercadoria. Um instante…',
  },
  gate: {
    // 用途：开摊条件卡标题（右侧另有旁注，标题区约 170px，19px 字）｜上限：全角 8／半角 16
    title: 'Condições para abrir a banca',
    // 用途：开摊条件卡标题右侧旁注（约 90px，15px 字）｜上限：全角 6／半角 10
    aside: 'Mercador a caminho',
    // 用途：开摊条件一，count 为种类数（卡内宽 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    production: 'Produza {count} tipos de itens na fazenda, no processamento e na fabricação',
    // 用途：开摊条件一进度灰字，count 为已生产种类、target 为目标（280px，13px 字）｜上限：全角 21／半角 39
    productionProgress: 'Tipos produzidos · {count} / {target}',
    // 用途：开摊条件二，amount 为缩写金额；\n 为固定换行（280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    sales: 'Venda no armazém produtos da fazenda, do processamento e da fabricação\nSupere {amount} moedas em vendas',
    // 用途：开摊条件二进度灰字，amount 为缩写金额（280px，13px 字）｜上限：全角 21／半角 39
    salesProgress: 'Recebidas · {amount} moedas',
  },
};
