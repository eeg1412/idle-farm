// 行脚商页（src/view/merchant-page.ts）的全部界面文字：远征与买卖条件、买入货架、卖出求购、数量选择、 本包供所有英语用户使用，以美国英语为准。
// 成交底栏与手动换货弹窗。页面入口按钮名称取导航词条 pageLabel('行脚商')。
// 上限按 320 逻辑像素竖屏计算：页面内容宽 304px，卡片内宽约 288px，弹窗内容宽 284px，弹窗标题区 192px。
export default {
  expedition: {
    // 用途：远征顶部剩余发车行标题（206px，16px 字）｜上限：全角 12／半角 23
    departures: "Departures left today",
    // 用途：远征装货区标题（304px，19px 字）｜上限：全角 16／半角 29
    cargo: "Cargo",
    // 用途：装货区一键按钮（约 145px，15px 字）｜上限：全角 9／半角 17
    auto: "Auto-load",
    // 用途：装货区清空按钮（约 145px，15px 字）｜上限：全角 9／半角 17
    clear: "Clear",
    // 用途：远征空货槽按钮（约 294px，18px 字）｜上限：全角 16／半角 29
    add: "+ Choose cargo",
    // 用途：远征货物数量弹窗底栏移除按钮（与确认并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    remove: "Remove cargo",
    // 用途：远征选货弹窗标题（192px，26px 字）｜上限：全角 7／半角 13
    choose: "Choose cargo",
    // 用途：远征选货弹窗每行物品名下的默认装货件数与估值，pieces 含件数单位、amount 含货币名（约 220px，13px 字）｜上限：每行全角 16／半角 30，最多 2 行
    pickDetail: "Up to {pieces} · Worth {amount}",
    // 用途：切换商路后有货物被移出清单时的 Toast（284px，15px 字）｜上限：全角 18／半角 34
    routeRemoved: "Removed goods not allowed here",
    // 用途：无可装货物时的选货／调整弹窗短句（284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    noCargo: "No cargo available",
    // 用途：远征底栏出发按钮（294px，18px 字）和确认弹窗标题（192px，26px 字），取较紧上限｜上限：全角 7／半角 13
    start: "Depart",
    // 用途：出发确认弹窗商路名下短提示（约 234px，13px 字）｜上限：每行全角 18／半角 32，最多 2 行
    confirm: "The caravan leaves immediately.",
    // 用途：远征到达后的底栏按钮（约 294px，18px 字）｜上限：全角 16／半角 29
    claim: "Claim Rewards",
    // 用途：远征货槽／数量/确认的留存变动提示，count 含数量单位（约 284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    reserve: "Uses {count} from reserves",
    // 用途：远征装货区已装货网格下方提示，车上有货时显示（304px，13px 字）｜上限：每行全角 23／半角 42，最多 2 行
    onCart: "Loaded goods left the warehouse; remove or clear to return them",
    // 用途：远征货值条下方满载提示（304px，13px 字）｜上限：每行全角 23／半角 42，最多 2 行
    full: "Cargo value cap reached",
    // 用途：远征货值进度条下方门槛与满载短文，min、cap 为缩写数字（304px，13px 字）｜上限：全角 23／半角 42
    bounds: "Minimum {min} · Full load {cap}",
    // 用途：远征货值进度行／确认货值行标题（约 193px，16px 字）｜上限：全角 12／半角 21
    value: "Cargo value",
    // 用途：远征数量弹窗图标旁估值说明，amount 含货币名（约 232px，13px 字）｜上限：每行全角 17／半角 32，最多 2 行
    unitValue: "Value per unit {amount}",
    // 用途：远征底栏及途中收益标题（约 284px，18px 字）｜上限：全角 15／半角 28
    estimate: "Expected return",
    // 用途：远征待出发底栏收益预估标题（约 284px，13px 字）｜上限：全角 21／半角 39
    footerEstimate: "Estimated payout",
    // 用途：远征返程收益标题（约 284px，18px 字）｜上限：全角 15／半角 28
    rewards: "Rewards",
    // 用途：远征收益卡及底栏金币名称（最窄约 90px，13px 字）｜上限：每行全角 6／半角 12，最多 2 行
    coins: "Coins",
    // 用途：远征收益卡及底栏普通研发点名称（最窄约 90px，13px 字）｜上限：每行全角 6／半角 12，最多 2 行
    research: "Research Points",
    // 用途：远征收益卡及底栏时空胶囊名称（最窄约 90px，13px 字）｜上限：每行全角 6／半角 12，最多 2 行
    capsules: "Time Capsules",
    // 用途：远征途中剩余时间行标题（约 192px，16px 字）｜上限：全角 12／半角 21
    remaining: "Time left",
    // 用途：远征胶囊加速居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    rushTitle: "Fast Forward",
    // 用途：远征胶囊加速确认窗正文，上方消耗牌写明消耗时空胶囊及数量（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 4 行
    rushQuestion: "The caravan will return right away and you’ll claim its rewards. Fast forward?",
    // 用途：商路徽标旁途中状态（约 238px，13px 字）｜上限：每行全角 18／半角 33，最多 2 行
    traveling: "On the road",
    // 用途：商路徽标旁已归来状态（约 238px，13px 字），兼作远征加速确认窗到点后的灰色正文（内容 256px，16px 字）｜上限：每行全角 16／半角 30，最多 2 行
    arrived: "Caravan returned",
    // 用途：选中商路详情卡的等级与门槛，rule 为货品规则、amount 为金币数（卡内约 288px，13px 字）｜上限：每行全角 22／半角 40，最多 2 行
    routeMinimum: "{rule} · Minimum {amount}",
    // 用途：商路卡货款倍率与普通研发点范围（288px，13px 字）｜上限：每行全角 22／半角 40，最多 2 行
    routeRewards: "Coins ×{rate} · Research Points {research}",
    // 用途：商路卡时空胶囊范围（288px，13px 字）｜上限：每行全角 22／半角 40，最多 2 行
    routeCapsules: "Time Capsules {capsules}",
    routes: {
      suburb: {
        // 用途：商路选择格内路线名，三格并排（格内文字区约 87px，13px 字，可换行）｜上限：每行全角 6／半角 12，最多 2 行
        name: "Outskirts Market",
        // 用途：选中商路详情卡的等级条件，嵌在门槛行内（卡内约 288px，13px 字）｜上限：每行全角 22／半角 40，最多 2 行
        rule: "Any tier 1–3 cargo",
      },
      harbor: {
        // 用途：商路选择格内路线名，三格并排（格内文字区约 87px，13px 字，可换行）｜上限：每行全角 6／半角 12，最多 2 行
        name: "Seaside Port",
        // 用途：选中商路详情卡的等级条件，嵌在门槛行内（卡内约 288px，13px 字）｜上限：每行全角 22／半角 40，最多 2 行
        rule: "Any tier 1–3 cargo",
      },
      capital: {
        // 用途：商路选择格内路线名，三格并排（格内文字区约 87px，13px 字，可换行）｜上限：每行全角 6／半角 12，最多 2 行
        name: "Royal Trade Route",
        // 用途：选中商路详情卡的等级条件，嵌在门槛行内（卡内约 288px，13px 字）｜上限：每行全角 22／半角 40，最多 2 行
        rule: "Any tier 1–3 cargo",
      },
    },
    blocked: {
      // 用途：远征出发按钮灰显与确认区短提示（路线失效，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      route: "Route unavailable",
      // 用途：远征出发按钮灰显与确认区短提示（远征尚未开放，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      locked: "Expeditions not open yet",
      // 用途：远征出发按钮灰显与确认区短提示（已有远征，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      busy: "A caravan is already assigned",
      // 用途：远征出发按钮灰显与确认区短提示（每日次数用尽，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      dailyLimit: "No departures left today",
      // 用途：远征出发按钮灰显与确认区短提示（装货项失效，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      cargo: "Choose cargo again",
      // 用途：远征出发按钮灰显与确认区短提示（货品等级不符，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      tier: "Cargo tier is ineligible",
      // 用途：远征出发按钮灰显与确认区短提示（库存件数不足，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      stock: "Insufficient stock",
      // 用途：远征出发按钮灰显与确认区短提示（超出满载范围，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      cap: "Reduce the cargo quantity",
      // 用途：远征出发按钮灰显与确认区短提示（临海商港缺高阶货，284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      highTier: "Include tier 2 or 3 cargo",
      // 用途：远征出发按钮灰显与确认区短提示（未达最低货值），amount 为差额缩写数字（284px，15px 字）｜上限：每行全角 18／半角 34，最多 2 行
      value: "{amount} short of the minimum",
    },
  },
  // 用途：件数，count 为缩写数字，嵌在行、统计与提示中｜上限：全角 3／半角 6（不含数字）
  pieces: "{count} units",
  // 用途：金币金额，amount 为缩写数字｜上限：全角 4／半角 8（不含数字）
  coins: "{amount} Coins",
  // 用途：金币不足时的差额提示（货架卡灰字 13px、按钮红色原因浮字 15px，宽约 284px），amount 为缩写数字｜上限：全角 18／半角 34
  coinShortfall: "Need {amount} more Coins",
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
    // 用途：手动换货居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: "Restock",
    // 用途：手动换货确认窗正文（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 4 行
    body: "The Traveling Merchant will replace all current stock and requests. Restock now?",
    // 用途：手动换货确认窗数据行标题（数据行 256px，扣除内边距与右侧次数后约 160px，15px 字）｜上限：全角 10／半角 19
    remaining: "Restocks Left Today",
    // 用途：手动换货确认窗数据行值，count 为次数（宽约 115px，16px 字）｜上限：全角 7／半角 13
    times: "{count} times",
    // 用途：手动换货确认窗确认按钮（两键并排，每键文字区 106px，16px 字）｜上限：每行全角 6／半角 12，最多 2 行
    confirm: "Confirm Restock",
    // 用途：手动换货确认窗灰色确认键的红色原因浮字（宽 296px，16px 字）｜上限：每行全角 18／半角 34，最多 2 行
    usedUp: "No restocks left today",
    // 用途：同上（买卖未开放）（宽 296px，16px 字）｜上限：每行全角 18／半角 34，最多 2 行
    notOpen: "Trading isn’t open yet",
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
    // 用途：嵌入 updated 的留存数量说明｜上限：全角 14／半角 26
    reserveChanged: "Kept stock limit changed.",
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserveMax: "This sale can use up to {pieces} of kept stock.",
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
    // 用途：远征页签未开放时的条件卡标题（无旁注，卡内宽约 280px，19px 字）｜上限：全角 14／半角 26
    expeditionTitle: "Expedition Requirements",
    // 用途：买入／卖出页签的买卖条件卡标题（远征未开放时右侧另有旁注，标题区约 170px，19px 字）｜上限：全角 8／半角 16
    title: "Trading Requirements",
    // 用途：买卖条件卡标题右侧旁注，仅远征未开放时显示（约 90px，15px 字）｜上限：全角 6／半角 10
    aside: "Merchant Away",
    // 用途：买卖条件一，count 为种类数（卡内宽 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    production: "Produce {count} distinct Raw Materials or Intermediates",
    // 用途：买卖条件一进度灰字，count 为已生产种类、target 为目标（280px，13px 字）｜上限：全角 21／半角 39
    productionProgress: "Produced {count} / {target} items",
    // 用途：买卖条件二，amount 为缩写金额；\n 为固定换行（280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    sales: "Sell Raw Materials or Intermediates in the Warehouse.\nEarn over {amount} Coins.",
    // 用途：买卖条件二进度灰字，amount 为缩写金额（280px，13px 字）｜上限：全角 21／半角 39
    salesProgress: "Earned {amount} Coins",
  },
};
