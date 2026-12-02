// 行脚商页（src/view/merchant-page.js）的全部界面文字：开摊条件、买入货架、卖出求购、数量选择、 本包供所有英语用户使用，以美国英语为准。
// 成交底栏与手动换货弹窗。页面入口按钮名称取导航词条 pageLabel('行脚商')。
// 上限按 320 逻辑像素竖屏计算：页面内容宽 304px，卡片内宽约 288px，弹窗内容宽 284px，弹窗标题区 192px。
export default {
  // 用途：件数，count 为缩写数字，嵌在行、统计与提示中｜上限：全角 3／半角 6（不含数字）
  pieces: "{count} units",
  // 用途：金币金额，amount 为缩写数字｜上限：全角 4／半角 8（不含数字）
  coins: "{amount} Coins",
  // 用途：金币不足时的差额提示（货架卡灰字 13px、按钮红色原因浮字 15px，宽约 284px），amount 为缩写数字｜上限：全角 18／半角 34
  coinShortfall: "Need {amount} more Coins",
  // 用途：顶部金币余额行标题，左侧附金币图标（行标题区约 125px，16px 字）｜上限：全角 7／半角 14
  balance: "Coin Balance",
  // 用途：尚无批次时的空状态标题（卡内文字宽 276px，15px 粗体）｜上限：全角 18／半角 33
  empty: "No stock yet.",
  tab: {
    // 用途：买入／卖出页签（两枚并排，每枚文字区约 136px，16px 字）｜上限：全角 8／半角 15
    buy: "Buy",
    // 用途：同上｜上限：全角 8／半角 15
    sell: "Sell",
  },
  restock: {
    // 用途：页内手动换货按钮，count 为剩余次数（按钮文字区约 272px，16px 字）｜上限：全角 17／半角 30
    button: "Restock · {count} left",
    // 用途：手动换货弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: "Restock",
    // 用途：手动换货弹窗正文（284px，16px 字）｜上限：每行全角 17／半角 32，最多 2 行
    body: "Restocking replaces all stock and requests.",
    // 用途：弹窗数据行标题（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
    remaining: "Left Today",
    // 用途：弹窗数据行值，count 为次数｜上限：全角 8／半角 16
    times: "{count} times",
    // 用途：弹窗确认按钮（两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirm: "Confirm Restock",
    // 用途：确认换货灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    usedUp: "No restocks left today",
    // 用途：同上（未开摊）｜上限：全角 18／半角 34
    notOpen: "Traveling Merchant isn't open yet",
  },
  quantity: {
    // 用途：数量编辑行标题，pieces 为件数文字（卡内行标题区约 144px，16px 字）｜上限：全角 9／半角 16
    selected: "{pieces} selected",
    // 用途：数量快捷键「1 件」（四键并排，每键文字区约 56px，14px 字）｜上限：全角 4／半角 7
    one: "1 unit",
    // 用途：比例快捷键灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    percentEmpty: "Less than one unit at this share",
    // 用途：改选为可交易上限的按钮，pieces 为件数文字（按钮文字区约 256px，16px 字）｜上限：全角 16／半角 29
    reselect: "Select {pieces}",
  },
  shelf: {
    // 用途：货架为空时的空状态标题（276px，15px 粗体）｜上限：全角 18／半角 33
    empty: "Nothing for sale.",
    // 用途：货架商品名下的说明行，price 为金币文字、pieces 为件数文字（文字区约 230px，13px 字）｜上限：全角 17／半角 32
    detail: "{price}/unit · {pieces} left",
    // 用途：货架卡灰字（卡内宽 288px，13px 字）｜上限：全角 22／半角 40
    soldOut: "Sold Out",
    // 用途：货架卡灰字（金额不可用时）｜上限：全角 22／半角 40
    noCoins: "Need Coins",
  },
  wanted: {
    // 用途：无求购品时的空状态标题（276px，15px 粗体）｜上限：全角 18／半角 33
    empty: "No requests this batch.",
    // 用途：求购商品名下的说明行，multiplier 为倍数、price 为金币文字（约 230px，13px 字）｜上限：全角 17／半角 32
    detail: "Buys at {multiplier}× · {price}/unit",
    // 用途：求购卡三栏统计标题（每栏文字区约 88px，13px 字）｜上限：全角 6／半角 12
    inventory: "In Stock",
    // 用途：同上｜上限：全角 6／半角 12
    remaining: "Still Wanted",
    // 用途：同上｜上限：全角 6／半角 12
    sellable: "Can Sell",
    // 用途：求购卡灰字（卡内宽 288px，13px 字）｜上限：全角 22／半角 40
    full: "All requests filled.",
    // 用途：求购卡灰字｜上限：全角 22／半角 40
    noStock: "None in stock.",
    // 用途：求购卡绿色按钮（按钮文字区约 256px，16px 字）｜上限：全角 16／半角 29
    choose: "Choose Quantity",
  },
  unavailable: {
    // 用途：成交底栏灰字（底栏宽 284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    none: "Select at least 1 unit.",
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    shelfShort: "Only {pieces} left on the shelf.",
    // 用途：同上，coins 为金币文字｜上限：每行全角 21／半角 39，最多 2 行
    coinsShort: "Need {coins} more Coins.",
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    wantedShort: "Only {pieces} still wanted.",
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    stockShort: "Only {pieces} in the Warehouse.",
    // 用途：同上｜上限：每行全角 21／半角 39，最多 2 行
    other: "This quantity can't be traded.",
  },
  blocked: {
    // 用途：成交按钮灰显时点按的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    none: "Choose a quantity first",
    // 用途：同上｜上限：全角 18／半角 34
    shelf: "Not enough on the shelf",
    // 用途：同上（差额不可用时）｜上限：全角 18／半角 34
    coins: "Not enough Coins",
    // 用途：同上｜上限：全角 18／半角 34
    wanted: "Merchant can't buy that many",
    // 用途：同上｜上限：全角 18／半角 34
    stock: "Not enough stock",
    // 用途：同上｜上限：全角 18／半角 34
    other: "Try another quantity",
  },
  trade: {
    summary: {
      // 用途：成交底栏数据行标题，pieces 为件数文字（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
      buy: "Buy {pieces}",
      // 用途：同上｜上限：全角 8／半角 16
      sell: "Sell {pieces}",
    },
    // 用途：成交底栏灰字，coins 为金币文字（284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    balance: "Enough Coins · Balance {coins}",
    // 用途：成交底栏灰字（拖动滑杆时）｜上限：每行全角 21／半角 39，最多 2 行
    release: "Release to confirm quantity",
    // 用途：成交底栏灰字｜上限：每行全角 21／半角 39，最多 2 行
    reserving: "Reserving selected stock…",
    // 用途：成交底栏灰字｜上限：每行全角 21／半角 39，最多 2 行
    reserveFailed: "Couldn't reserve stock. Choose the quantity again.",
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserved: "Reserved {pieces}",
    // 用途：报价变化时的底栏灰字，detail 为 newPrice 或 reserveChanged 或空｜上限：每行全角 21／半角 39，最多 2 行
    updated: "Quote updated. {detail}",
    // 用途：嵌入 updated 的单价说明，price 为金币文字｜上限：全角 14／半角 26
    newPrice: "New price: {price}/unit.",
    // 用途：嵌入 updated 的保留量说明｜上限：全角 14／半角 26
    reserveChanged: "The reserve limit changed.",
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserveMax: "This sale can use up to {pieces} from the standing reserve.",
    // 用途：成交底栏确认按钮（报价已变化时；两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirmNew: "Accept New Quote",
    confirm: {
      // 用途：成交底栏确认按钮｜上限：全角 7／半角 13
      buy: "Confirm Buy",
      // 用途：同上｜上限：全角 7／半角 13
      sell: "Confirm Sell",
    },
    // 用途：卖出确认灰显（预留中）时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    preparing: "Preparing your trade…",
  },
  gate: {
    // 用途：开摊条件卡标题（右侧另有旁注，标题区约 170px，19px 字）｜上限：全角 8／半角 16
    title: "Opening Requirements",
    // 用途：开摊条件卡标题右侧旁注（约 90px，15px 字）｜上限：全角 6／半角 10
    aside: "Merchant Away",
    // 用途：开摊条件一，count 为种类数（卡内宽 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    production: "Produce {count} distinct items in the Manor, Materials Workshop, or Workshop",
    // 用途：开摊条件一进度灰字，count 为已生产种类、target 为目标（280px，13px 字）｜上限：全角 21／半角 39
    productionProgress: "Produced {count} / {target} items",
    // 用途：开摊条件二，amount 为缩写金额；\n 为固定换行（280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    sales: "Sell output from the Manor and both workshops in the Warehouse.\nEarn over {amount} Coins.",
    // 用途：开摊条件二进度灰字，amount 为缩写金额（280px，13px 字）｜上限：全角 21／半角 39
    salesProgress: "Earned {amount} Coins",
  },
};
