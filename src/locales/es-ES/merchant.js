// Español de España para todas las variantes de español (es).
export default {
  // 用途：件数，count 为缩写数字，嵌在行、统计与提示中｜上限：全角 3／半角 6（不含数字）
  pieces: '{count} u.',
  // 用途：金币金额，amount 为缩写数字｜上限：全角 4／半角 8（不含数字）
  coins: '{amount} monedas',
  // 用途：金币不足时的差额提示（货架卡灰字 13px、按钮红色原因浮字 15px，宽约 284px），amount 为缩写数字｜上限：全角 18／半角 34
  coinShortfall: 'Faltan {amount} monedas',
  // 用途：顶部金币余额行标题，左侧附金币图标（行标题区约 125px，16px 字）｜上限：全角 7／半角 14
  balance: 'Saldo',
  // 用途：尚无批次时的空状态标题（卡内文字宽 276px，15px 粗体）｜上限：全角 18／半角 33
  empty: 'Aún sin existencias.',
  tab: {
    // 用途：买入／卖出页签（两枚并排，每枚文字区约 136px，16px 字）｜上限：全角 8／半角 15
    buy: 'Comprar',
    // 用途：同上｜上限：全角 8／半角 15
    sell: 'Vender',
  },
  restock: {
    // 用途：页内手动换货按钮，count 为剩余次数（按钮文字区约 272px，16px 字）｜上限：全角 17／半角 30
    button: 'Renovar · quedan {count}',
    // 用途：手动换货弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Renovar existencias',
    // 用途：手动换货弹窗正文（284px，16px 字）｜上限：每行全角 17／半角 32，最多 2 行
    body: 'Se sustituirán los artículos en venta y los que busca el mercader.',
    // 用途：弹窗数据行标题（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
    remaining: 'Quedan hoy',
    // 用途：弹窗数据行值，count 为次数｜上限：全角 8／半角 16
    times: '{count} usos',
    // 用途：弹窗确认按钮（两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirm: 'Confirmar renovación',
    // 用途：确认换货灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    usedUp: 'Ya has renovado las existencias hoy',
    // 用途：同上（未开摊）｜上限：全角 18／半角 34
    notOpen: 'El mercader aún no ha abierto',
  },
  quantity: {
    // 用途：数量编辑行标题，pieces 为件数文字（卡内行标题区约 144px，16px 字）｜上限：全角 9／半角 16
    selected: 'Selección: {pieces}',
    // 用途：数量快捷键「1 件」（四键并排，每键文字区约 56px，14px 字）｜上限：全角 4／半角 7
    one: '1 u.',
    // 用途：比例快捷键灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    percentEmpty: 'Esta proporción da menos de una unidad',
    // 用途：改选为可交易上限的按钮，pieces 为件数文字（按钮文字区约 256px，16px 字）｜上限：全角 16／半角 29
    reselect: 'Elegir {pieces}',
  },
  shelf: {
    // 用途：货架为空时的空状态标题（276px，15px 粗体）｜上限：全角 18／半角 33
    empty: 'El mercader no tiene nada a la venta.',
    // 用途：货架商品名下的说明行，price 为金币文字、pieces 为件数文字（文字区约 230px，13px 字）｜上限：全角 17／半角 32
    detail: '{price}/u. · quedan {pieces}',
    // 用途：货架卡灰字（卡内宽 288px，13px 字）｜上限：全角 22／半角 40
    soldOut: 'Agotado',
    // 用途：货架卡灰字（金额不可用时）｜上限：全角 22／半角 40
    noCoins: 'Faltan monedas',
  },
  wanted: {
    // 用途：无求购品时的空状态标题（276px，15px 粗体）｜上限：全角 18／半角 33
    empty: 'El mercader no busca ningún artículo.',
    // 用途：求购商品名下的说明行，multiplier 为倍数、price 为金币文字（约 230px，13px 字）｜上限：全角 17／半角 32
    detail: 'Compra ×{multiplier} · {price}/u.',
    // 用途：求购卡三栏统计标题（每栏文字区约 88px，13px 字）｜上限：全角 6／半角 12
    inventory: 'En stock',
    // 用途：同上｜上限：全角 6／半角 12
    remaining: 'Admite hasta',
    // 用途：同上｜上限：全角 6／半角 12
    sellable: 'Puedes vender',
    // 用途：求购卡灰字（卡内宽 288px，13px 字）｜上限：全角 22／半角 40
    full: 'El mercader ya ha comprado todo lo que necesitaba.',
    // 用途：求购卡灰字｜上限：全角 22／半角 40
    noStock: 'Este artículo está agotado en el almacén.',
    // 用途：求购卡绿色按钮（按钮文字区约 256px，16px 字）｜上限：全角 16／半角 29
    choose: 'Elegir cantidad',
  },
  unavailable: {
    // 用途：成交底栏灰字（底栏宽 284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    none: 'Selecciona al menos 1 unidad.',
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    shelfShort: 'Existencias insuficientes. Quedan {pieces}.',
    // 用途：同上，coins 为金币文字｜上限：每行全角 21／半角 39，最多 2 行
    coinsShort: 'Fondos insuficientes. Faltan {coins}.',
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    wantedShort: 'El mercader admite como máximo {pieces}.',
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    stockShort: 'Existencias insuficientes. En stock: {pieces}.',
    // 用途：同上｜上限：每行全角 21／半角 39，最多 2 行
    other: 'Esta cantidad no está disponible.',
  },
  blocked: {
    // 用途：成交按钮灰显时点按的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    none: 'Elige una cantidad',
    // 用途：同上｜上限：全角 18／半角 34
    shelf: 'El mercader tiene menos unidades',
    // 用途：同上（差额不可用时）｜上限：全角 18／半角 34
    coins: 'Te faltan monedas',
    // 用途：同上｜上限：全角 18／半角 34
    wanted: 'El mercader no puede comprar tantas unidades',
    // 用途：同上｜上限：全角 18／半角 34
    stock: 'Te faltan existencias',
    // 用途：同上｜上限：全角 18／半角 34
    other: 'Prueba con otra cantidad',
  },
  trade: {
    summary: {
      // 用途：成交底栏数据行标题，pieces 为件数文字（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
      buy: 'Comprar {pieces}',
      // 用途：同上｜上限：全角 8／半角 16
      sell: 'Vender {pieces}',
    },
    // 用途：成交底栏灰字，coins 为金币文字（284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    balance: 'Fondos suficientes · saldo {coins}',
    // 用途：成交底栏灰字（拖动滑杆时）｜上限：每行全角 21／半角 39，最多 2 行
    release: 'Suelta para fijar la cantidad',
    // 用途：成交底栏灰字｜上限：每行全角 21／半角 39，最多 2 行
    reserving: 'Reservando las existencias seleccionadas…',
    // 用途：成交底栏灰字｜上限：每行全角 21／半角 39，最多 2 行
    reserveFailed: 'No se ha podido hacer la reserva. Vuelve a elegir la cantidad.',
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserved: 'Reserva: {pieces}',
    // 用途：报价变化时的底栏灰字，detail 为 newPrice 或 reserveChanged 或空｜上限：每行全角 21／半角 39，最多 2 行
    updated: 'La oferta ha cambiado. {detail}',
    // 用途：嵌入 updated 的单价说明，price 为金币文字｜上限：全角 14／半角 26
    newPrice: 'El nuevo precio es de {price}/u.',
    // 用途：嵌入 updated 的保留量说明｜上限：全角 14／半角 26
    reserveChanged: 'Ha cambiado la cantidad disponible de la reserva.',
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserveMax: 'Puedes usar hasta {pieces} de la reserva permanente.',
    // 用途：成交底栏确认按钮（报价已变化时；两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirmNew: 'Confirmar la nueva oferta',
    confirm: {
      // 用途：成交底栏确认按钮｜上限：全角 7／半角 13
      buy: 'Confirmar compra',
      // 用途：同上｜上限：全角 7／半角 13
      sell: 'Confirmar venta',
    },
    // 用途：卖出确认灰显（预留中）时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    preparing: 'Preparando la operación…',
  },
  gate: {
    // 用途：开摊条件卡标题（右侧另有旁注，标题区约 170px，19px 字）｜上限：全角 8／半角 16
    title: 'Apertura',
    // 用途：开摊条件卡标题右侧旁注（约 90px，15px 字）｜上限：全角 6／半角 10
    aside: 'Mercader ausente',
    // 用途：开摊条件一，count 为种类数（卡内宽 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    production: 'Produce {count} artículos distintos en la finca, Procesado y Fabricación',
    // 用途：开摊条件一进度灰字，count 为已生产种类、target 为目标（280px，13px 字）｜上限：全角 21／半角 39
    productionProgress: '{count} / {target} artículos producidos',
    // 用途：开摊条件二，amount 为缩写金额；\n 为固定换行（280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    sales: 'Vende en Almacén artículos de la finca, Procesado y Fabricación\nConsigue más de {amount} monedas en total',
    // 用途：开摊条件二进度灰字，amount 为缩写金额（280px，13px 字）｜上限：全角 21／半角 39
    salesProgress: 'Has ingresado {amount} monedas',
  },
};
