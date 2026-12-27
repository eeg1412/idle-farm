// 经营分类词条：经营入口页、仓库（出售、批量管理、留存数量、产出图表、市场行情）、图鉴、任务页、 本包供所有英语用户使用，以美国英语为准。
// 设置页（声音、存档导入导出与清除）、出售庄园、统计与出售庄园历史。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 288px，卡片内容宽约 272px，弹窗内容宽约 280px，
// 弹窗标题区约 188px（26px 字）。全角 = 宽 ÷ 字号，半角 = 宽 ÷（字号 × 0.55），均向下取整。
export default {
  units: {
    // 用途：金额数值后缀（仓库单价、统计金额、出售弹窗），{amount} 为已格式化数字｜上限：全角 8／半角 15
    coins: "{amount} Coins",
    // 用途：件数数值后缀（图鉴每批产出、留存库存提示），{count} 为已格式化数字｜上限：全角 8／半角 15
    pieces: "{count} units",
    // 用途：等级数值后缀（仓库品质、图鉴商品等级徽章），{level} 为已格式化数字｜上限：全角 6／半角 11
    level: "Lv. {level}",
    // 用途：次数数值后缀（今日剩余重置、已出售庄园），{count} 为已格式化数字｜上限：全角 8／半角 15
    times: "{count} times",
    // 用途：倍率数值（出售庄园后续生产评估倍率），{value} 为已格式化数字｜上限：全角 8／半角 15
    multiplier: "{value}×",
  },
  duration: {
    // 用途：时长（60 分钟以上，整小时），供图鉴、订单、研究、工位共用（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hours: "{hours} h",
    // 用途：时长（60 分钟以上，含分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    hoursMinutes: "{hours} h {minutes} min",
    // 用途：时长（不足 1 小时，整分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutes: "{minutes} min",
    // 用途：时长（不足 1 小时，含秒）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    minutesSeconds: "{minutes} min {seconds} s",
    // 用途：时长（不足 1 分钟）（行内约 136px，16px 字）｜上限：全角 8／半角 15
    seconds: "{seconds} s",
  },
  hub: {
    // 用途：经营入口「成就」卡片说明（约 200px，14px 字）｜上限：全角 14／半角 25
    achievements: "Earned and pending goals",
    // 用途：经营入口「角色管理」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    managers: "Meet managers, give gifts, and switch characters",
    // 用途：经营入口「统计」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    statistics: "View output, income, and manor progress",
    // 用途：经营入口「出售庄园历史」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    saleHistory: "Review past sales and production values",
    // 用途：经营入口「图鉴」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    catalog: "Look up items, recipes, and sources",
    // 用途：经营入口「出售庄园」卡片说明（卡片文字区约 200px，14px 字）｜上限：全角 14／半角 25
    farmSale: "Preview sale rewards and the new manor",
  },
  filters: {
    type: {
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      raw: "Raw Materials",
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      intermediate: "Intermediates",
      // 用途：仓库与图鉴类型页签（四等分，约 70px，16px 字）；仓库详情与图鉴详情标题副行｜上限：全角 4／半角 7
      product: "Products",
    },
  },
  warehouse: {
    // 用途：仓库页按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    chart: "View Output & Usage",
    // 用途：仓库页按钮（两等分，约 141px，16px 字）；市场行情弹窗标题（约 188px，26px 字）｜上限：全角 5／半角 10
    market: "Market Prices",
    // 用途：仓库页按钮（三等分，约 92px，16px 字）；批量管理弹窗标题｜上限：全角 5／半角 10
    batch: "Batch Manage",
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    shrink: "Zoom Out",
    // 用途：仓库页按钮（三等分，约 92px，16px 字）｜上限：全角 5／半角 10
    enlarge: "Zoom In",
    // 用途：「缩小」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyCompact: "Already zoomed out",
    // 用途：「放大」按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyLarge: "Already zoomed in",
    // 用途：出售、批量管理等按钮禁用时浮出的原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    noStock: "The Warehouse is empty",
    // 用途：仓库无库存时的居中提示（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyStock: "Stock: 0",
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goFields: "Go to Field",
    // 用途：仓库空时的按钮（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
    goWorkshop: "Go to Materials Workshop",
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    inventory: "Stock",
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    quality: "Quality",
    // 用途：仓库卡片行名（缩小视图格宽约 90px 的一半，15px 字）｜上限：全角 3／半角 5
    unitPrice: "Unit Price",
    // 用途：仓库卡片按钮（卡片内两等分，约 132px，16px 字）｜上限：全角 8／半角 15
    details: "Details",
    // 用途：仓库卡片按钮（两等分，约 132px，16px 字）；物品详情底栏下行右侧金色按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
    sell: "Sell",
    orderTags: {
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      product: "Order Product",
      // 用途：仓库卡片与批量管理格子的绿色徽章（约 72px，13px 字）｜上限：全角 5／半角 10
      material: "Order Material",
    },
    sale: {
      // 用途：单品出售弹窗标题，{name} 为物品名（约 188px，26px 字）｜上限：全角 7／半角 13
      title: "Sell {name}",
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      inventory: "Current Stock",
      // 用途：出售弹窗行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
      unitPrice: "Unit Price",
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      count: "Sale Quantity",
      // 用途：出售与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      gain: "Estimated Proceeds",
      // 用途：出售弹窗提示，{count} 为已格式化件数（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      reserveUse: "Uses {count} units of kept stock.",
      // 用途：出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      remaining: "Stock After Sale",
      // 用途：出售与批量出售价格变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      revised: "The price or kept stock changed. Review and confirm again.",
      // 用途：出售与批量出售确认按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      confirm: "Confirm Sale",
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      pickAmount: "Choose a quantity first",
      // 用途：确认出售按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      tooSmall: "Less than one unit at this share",
    },
    batchSale: {
      // 用途：批量管理与批量出售弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      selected: "Selected Items",
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      order: "Order",
      // 用途：批量管理订单筛选按钮（与「涨价」同一行四等分，约 68px，16px 字）｜上限：全角 4／半角 8
      nonOrder: "Other",
      // 用途：批量管理「涨价」勾选按钮，与订单筛选同一行最右，可与订单筛选叠加（四等分，约 68px，含勾选框后文字约 45px，16px 字）｜上限：全角 3／半角 6
      rising: 'Rising',
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      selectAll: "Select All",
      // 用途：「全选」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      allSelected: "Already selected all",
      // 用途：批量管理按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      clearSelection: "Deselect",
      // 用途：「取消选择」「批量出售」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      nothingSelected: "Select items to sell first",
      // 用途：批量管理格子说明，三行，参数为已格式化数字（格宽约 88px，12px 字）｜上限：每行全角 7／半角 13，最多 3 行
      gridDetail: "Stock: {count} units\nUnit price: {price}\nTotal: {total}",
      // 用途：批量管理无可售库存提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: "No sellable stock in this filter.",
      // 用途：批量管理底部按钮与批量出售弹窗标题（按钮约 280px，16px 字；标题约 188px，26px 字）｜上限：全角 7／半角 13
      sell: "Sell Selected",
    },
    reserve: {
      // 用途：留存数量弹窗标题（约 188px，26px 字）；物品详情浅色小卡第二行行名，与数值同行（卡内宽约 264px，行名区约 139px，15px 字）；物品详情底栏下行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）｜上限：全角 5／半角 10
      title: "Keep in Stock",
      // 用途：留存数量弹窗说明，右侧附「？」按钮（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      hint: "Workshops use only the excess; sales and orders use all.",
      help: {
        // 用途：留存数量弹窗「？」由当前页面管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
        female: "Keep 100 Wheat? Both workshops use only the extra. You can still sell or fill orders. To cancel, enter 0 and tap 「Save」.",
        // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
        male: "Sales and orders still work. Keep 100 Wheat and both workshops use only the extra. Enter 0 and tap 「Save」 to cancel.",
      },
      // 用途：留存数量弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      inventory: "Current Stock",
      // 用途：留存数量弹窗数字上方标题（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      amount: "Quantity to Keep",
      // 用途：留存数量未输入时的占位（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      placeholder: "Enter quantity to keep",
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      clear: "Clear",
      // 用途：留存数量键盘按钮（三等分，约 89px，16px 字）｜上限：全角 5／半角 10
      delete: "Delete",
      // 用途：留存数量保存按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
      save: "Save",
      // 用途：「保存」禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      needDigits: "Enter a quantity first",
    },
    detail: {
      // 用途：物品详情统计格左格标题，左侧附物品图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      inventory: "Stock",
      // 用途：物品详情浅色小卡第一行行名，与等级数值同行（卡内宽约 264px，行名区约 139px，15px 字）｜上限：全角 9／半角 16
      quality: "Quality (Lv.)",
      // 用途：物品详情统计格右格标题，左侧附金币图标（两格并排每格约 140px，标题区约 97px，14px 字）｜上限：全角 6／半角 12
      unitPrice: "Unit Price",
      // 用途：物品详情底栏上行左侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      goProduction: "Go to Production",
      // 用途：物品详情底栏上行右侧按钮（两等分，约 137px，文字区约 127px，基准 23px 字，整行缩字不折行）；图鉴详情按钮（两等分，约 137px，16px 字）｜上限：全角 5／半角 10
      chain: "View Production Chain",
    },
    hourly: {
      // 用途：产出图表弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
      title: "Hourly Output & Usage",
      // 用途：产出图表采样进度条说明（弹窗宽约 280px，14px 字）｜上限：全角 20／半角 36
      sampleEvery: "Updates every 3 seconds",
      // 用途：产出图表空状态（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
      empty: "No facilities or slots are assigned.",
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      starved: "Needs Materials",
      // 用途：产出图表物品徽章（约 48px，13px 字）｜上限：全角 3／半角 6
      short: "Short",
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      produced: "Output",
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      consumed: "Usage",
      // 用途：产出图表三栏统计名（三等分，约 84px，13px 字）｜上限：全角 6／半角 11
      net: "Net Change",
    },
    marketDetail: {
      tabs: {
        // 用途：市场行情弹窗列表上方页签（两枚并排，每枚文字区约 130px，15px 字）｜上限：全角 8／半角 15
        rising: "Rising",
        // 用途：同上｜上限：全角 8／半角 15
        falling: "Falling",
      },
      // 用途：市场行情无涨跌时的空状态（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      noChange: "No price changes",
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      today: "Today's Prices · {day}",
      // 用途：市场行情小标题，{day} 为日期（弹窗宽约 280px，18px 字）｜上限：全角 15／半角 28
      tomorrow: "Tomorrow's Forecast · {day}",
      // 用途：市场行情行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
      resetsLeft: "Resets Left Today",
      // 用途：市场行情按钮（弹窗宽约 280px，16px 字）｜上限：全角 17／半角 31
      reset: "Reset Today's Prices",
      // 用途：重置按钮禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
      noResets: "No resets left today",
    },
  },
  catalog: {
    // 用途：图鉴页顶部计数标签（行内约 140px，16px 字）｜上限：全角 8／半角 15
    unlocked: "Unlocked",
    // 用途：图鉴筛选无结果的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: "No items in this category.",
    // 用途：图鉴格子未解锁说明（格宽约 88px，13px 字）｜上限：全角 6／半角 12
    locked: "Locked",
    // 用途：图鉴详情树种标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    treeSpecies: "Tree Species",
    // 用途：图鉴详情养殖对象标签，后接「 · 名称」（文字区约 150px，16px 字）｜上限：全角 4／半角 8
    farmedSubject: "Species Raised",
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    basePrice: "Base Unit Price",
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    baseDuration: "Base Time",
    // 用途：图鉴详情行名（文字区约 150px 的一半，15px 字）｜上限：全角 5／半角 9
    batchOutput: "Output per Batch",
    // 用途：图鉴详情原料卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    obtain: "Source",
    obtainBy: {
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      C: "Field Harvest",
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      L: "Livestock Production",
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      F: "Fishery Production",
      // 用途：图鉴详情原料获取方式值（行值区约 136px，16px 字）｜上限：全角 8／半角 15
      M: "Mine Extraction",
    },
    // 用途：图鉴详情配方卡标题（卡片宽约 272px 的左半，18px 字）｜上限：全角 7／半角 13
    materials: "Recipe Materials",
    // 用途：配方卡标题右侧说明，参数为已格式化数字（约 130px，14px 字）｜上限：全角 9／半角 16
    materialsAside: "{kinds} types · {count} units",
    // 用途：图鉴详情与仓库物品详情的可售商店标签行名（左列约 80px，16px 字）｜上限：全角 5／半角 10
    sellableShops: "Sold At",
  },
  achievements: {
    tabs: {
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Unearned",
      // 用途：成就页分段页签（约 141px，16px 字）｜上限：全角 8／半角 16
      done: "Earned",
    },
    // 用途：成就页达成数与总数（约 190px，16px 字）｜上限：全角 11／半角 21
    summary: "Earned {count} / {total}",
    // 用途：成就页未达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: "All achievements earned.",
    // 用途：成就页已达成页签空状态（约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: "No achievements yet.",
    // 用途：成就卡达成时间（约 180px，15px 字，{time} 为 16 个半角字符）｜上限：全角 18／半角 32
    achievedAt: "Earned {time}",
    // 用途：成就卡禁用按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    achieved: "Earned",
    // 用途：成就卡禁用按钮浮动提示（约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyAchieved: "Achievement already earned",
  },
  tasks: {
    // 用途：任务页今日任务区标题（约 128px，16px 字）｜上限：全角 8／半角 14
    dailyTitle: "Today’s Tasks",
    // 用途：今日任务右侧刷新倒计时（约 135px，15px 字）｜上限：全角 9／半角 16
    dailyRefresh: "Resets in {time}",
    tabs: {
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      open: "Current",
      // 用途：任务页分段页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      done: "Completed",
    },
    // 用途：任务页顶部待领胶囊标题，{count} 为已格式化数字（标题区约 190px，16px 字）｜上限：全角 11／半角 21
    pendingCapsules: "Time Capsules to Claim: {count}",
    // 用途：任务页顶部领取按钮（约 88px，16px 字）｜上限：全角 5／半角 10
    claim: "Claim",
    // 用途：已完成页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyDone: "No completed tasks yet.",
    // 用途：当前页签无任务的空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    emptyOpen: "All tasks completed.",
    // 用途：任务奖励行的产值门槛，{value} 为已格式化数字（任务卡文字区约 175px，15px 字）｜上限：全角 11／半角 21
    gate: "Requires {value} in total output value",
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    completed: "Completed",
    // 用途：任务卡按钮（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goSell: "Go to Sales",
    // 用途：任务卡按钮，{place} 为页面或页签名（任务卡按钮约 88px，16px 字）｜上限：全角 5／半角 10
    goTo: "Go to {place}",
    // 用途：任务卡「前往」按钮中畜牧页签的地点名，代入 goTo 的 {place}｜上限：全角 3／半角 6
    livestockPlace: "Livestock Pen",
    // 用途：已完成任务按钮的禁用原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    alreadyDone: "Task already completed",
  },
  settings: {
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    sound: "Sound",
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    music: "Music",
    // 用途：声音区块行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    soundEffects: "Sound Effects",
    // 用途：声音区块静音开关文字（右栏约 85px 减开关，15px 字）｜上限：全角 2／半角 3
    mute: "Mute",
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    saves: "Save Data",
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导出弹窗标题｜上限：全角 5／半角 9
    export: "Export Save",
    // 用途：存档管理按钮（区块内三等分，约 82px，16px 字）；导入弹窗标题｜上限：全角 5／半角 9
    import: "Import Save",
    // 用途：存档管理整行按钮（区块内约 264px，16px 字）｜上限：全角 16／半角 30
    clear: "Clear Save",
    // 用途：设置页区块标题（标题标签约 220px，20px 字）｜上限：全角 11／半角 20
    display: "Graphics",
    // 用途：画面区块「画质」行名，与当前档位同行（行名区约 136px，16px 字，超宽与当前档位一起缩字号）｜上限：全角 8／半角 15
    quality: "Quality",
    qualityTier: {
      // 用途：画面区块画质四选一按钮（区块内四等分，约 64px，15px 字）；auto 以外三档也代入 qualityCurrent 的 {tier}｜上限：全角 3／半角 6
      auto: "Auto",
      // 用途：同 auto｜上限：全角 3／半角 6
      high: "High",
      // 用途：同 auto｜上限：全角 3／半角 6
      medium: "Medium",
      // 用途：同 auto｜上限：全角 3／半角 6
      low: "Low",
    },
    // 用途：画质为自动时「画质」行右侧的实际档位，{tier} 为 qualityTier 的高／中／低（值区约 120px，16px 字）｜上限：全角 7／半角 13（含 {tier}）
    qualityCurrent: "Current: {tier}",
    // 用途：画质为自动且检测进行中时「画质」行右侧的状态（值区约 120px，16px 字）｜上限：全角 7／半角 13
    detecting: "Detecting",
    // 用途：画面区块省电模式开关行名（开关左侧约 212px，15px 字，单行）｜上限：全角 14／半角 25
    powerSaving: "Power Saving Mode",
    // 用途：设置页画面区块性能监控开关行名（开关左侧约 212px，15px 字）｜上限：全角 14／半角 25
    performanceMonitor: "Performance Monitor",
    performance: {
      // 用途：性能监控面板主循环、三维画面与界面帧率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      fps: "FPS Main/3D/UI",
      // 用途：性能监控面板帧耗时平均值、P95 与峰值标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      frameMs: "ms avg/P95/peak",
      // 用途：性能监控面板超过 {ms} 毫秒的慢帧数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      slow: "Slow >{ms} ms",
      // 用途：性能监控面板三维画面 CPU 与 GPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapTime: "3D CPU/GPU ms",
      // 用途：性能监控面板界面 CPU 耗时标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiTime: "UI CPU ms",
      // 用途：性能监控面板三维画面绘制调用与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      draws: "3D calls/tris",
      // 用途：性能监控面板三维画面点与线段数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      primitives: "3D points/lines",
      // 用途：性能监控面板三维几何体、纹理与着色器程序数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      resources: "3D geo/tex/prog",
      // 用途：性能监控面板界面批次与三角形数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      batches: "UI batches/tris",
      // 用途：性能监控面板界面本帧纹理数与总数标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      textures: "UI tex frame/all",
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      shadows: "Sun/ms/light st.",
      // 用途：性能监控面板三维画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      mapSize: "3D canvas px",
      // 用途：性能监控面板界面画布像素尺寸标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      uiSize: "UI canvas px",
      // 用途：性能监控面板设备像素比与界面倍率标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      ratio: "DPR/UI scale",
      // 用途：性能监控面板JS 堆已用量、总量与上限标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      heap: "JS use/Σ/lim MiB",
      // 用途：性能监控面板逻辑核心数与设备内存标题（左栏宽 108px，12px 字）｜上限：全角 9／半角 16
      hardware: "Threads/RAM GiB",
      // 用途：性能监控面板手动画质模式片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      manual: "Manual",
      // 用途：性能监控面板省电模式已开启片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOn: "Eco on",
      // 用途：性能监控面板省电模式已关闭片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      savingOff: "Eco off",
      // 用途：性能监控面板主循环限帧值 {fps}片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      capped: "Main≤{fps}",
      // 用途：性能监控面板主循环不限帧片段（画质行约 54px，12px 字）｜上限：全角 4／半角 8
      uncapped: "Uncapped",
      // 用途：性能监控面板画质模式、档位、省电与主循环限帧状态（值区约 170px，12px 字）｜上限：全角 14／半角 25
      qualityValue: "{mode}·{tier}  {power}  {limit}",
      // 用途：性能监控面板日影尺寸、更新间隔与光照步数配置（值区宽 116px，12px 字）｜上限：全角 9／半角 17
      shadowValue: "{size} / {ms} ms / {steps}",
    },
    // 用途：画面区块显卡偏好行名（整行约 264px，16px 字）｜上限：全角 16／半角 30
    gpu: "Graphics Card",
    gpuPreference: {
      // 用途：画面区块显卡二选一按钮（区块内二等分，约 131px，15px 字）｜上限：全角 8／半角 14
      highPerformance: "High Performance",
      // 用途：同 highPerformance｜上限：全角 8／半角 14
      lowPower: "Low Power",
    },
    // 用途：画质为自动时画面区块底部整行按钮（区块内约 264px，18px 字）｜上限：全角 14／半角 25
    redetect: "Detect Again",
  },
  saveExport: {
    // 用途：导出失败浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    failed: "Couldn't export the save. Try again.",
    // 用途：导出弹窗下载失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: "Couldn't download the save. Try copying it.",
    // 用途：导出弹窗复制失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: "Couldn't copy the save. Try downloading it.",
    // 用途：导出弹窗下载成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloaded: "Sent to browser for download.",
    // 用途：导出弹窗复制成功提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copied: "Save copied.",
    // 用途：导出弹窗卡片行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    version: "Save Version",
    // 用途：导出弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    hint: "Download or copy the save to back it up or move it.",
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    download: "Download Save",
    // 用途：导出弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    copy: "Copy Save",
  },
  saveReplace: {
    // 用途：导入确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importing: "Importing save…",
    // 用途：清除确认弹窗进行中提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearing: "Clearing save…",
    // 用途：导入失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: "Couldn't import. Your current save is intact.",
    // 用途：清除失败提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: "Couldn't clear. Your current save is intact.",
    // 用途：导入成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    imported: "Save imported",
    // 用途：清除成功浮动提示（toast 约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    cleared: "Save cleared. Your new manor is ready.",
  },
  saveImportConfirm: {
    // 用途：确认导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: "Confirm Save Import",
    // 用途：确认导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    ready: "Save read. Review the summary and confirm.",
    // 用途：确认导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    replaceNote: "This save will replace your current manor.",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    sourceVersion: "Source Save Version",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    coins: "Coins",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    researchPoints: "Advanced Research Points",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    facilities: "Total Facilities (Including Mines)",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    unlocked: "Researched Items",
    // 用途：确认导入摘要卡行名（行名区约 130px，16px 字）｜上限：全角 8／半角 14
    runs: "Manors Sold",
    // 用途：确认导入弹窗灰色注释（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    offlineNote: "Offline harvests since export won't be counted.",
    // 用途：确认导入按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: "Confirm Import",
  },
  saveImport: {
    // 用途：导入弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: "Import Save",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    checking: "Checking version and data…",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readOk: "Save read. Review the confirmation summary.",
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    unreadable: "Couldn't read this save. Check that the file is complete and compatible.",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    capturing: "Selecting and reading save file…",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingClipboard: "Reading clipboard…",
    // 用途：导入弹窗状态提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readingFile: "Reading save file…",
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: "Couldn't read the save. Paste it or drop a file.",
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 4 行
    noFile: "No file received. Paste save text or drop a JSON file here.",
    // 用途：导入弹窗错误提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    noContent: "No save data received. Select a file, paste save text, or drop a JSON file here.",
    // 用途：导入弹窗首行提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: "Select a save file to review its summary.",
    // 用途：导入弹窗行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    currentVersion: "Current Version",
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    matchHint: "Choose a save with a compatible format and environment.",
    // 用途：导入弹窗灰色说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    pasteHint: "You can also paste save text or drop a JSON file here.",
    // 用途：导入弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    summaryHint: "Review the summary and confirm to replace your current save.",
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    chooseFile: "Choose File",
    // 用途：导入弹窗按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    readClipboard: "Read Clipboard",
  },
  saveClear: {
    // 用途：清除确认弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    title: "Confirm Clear Save",
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    intro: "Clearing the save starts a new manor.",
    // 用途：清除确认卡片标题栏（卡片内约 256px，16px 字）｜上限：全角 16／半角 29
    heading: "Full Reset",
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    coins: "Coins, stock, and all facilities",
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    research: "Varieties, recipes, quality, and permanent upgrades",
    // 用途：清除确认清单条目（条目文字区约 210px，15px 字）｜上限：全角 14／半角 25
    progress: "Tasks, manor history, and number of sales",
    // 用途：清除确认弹窗说明（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFirst: "Export your save first to keep your progress.",
    // 用途：清除确认按钮（三等分，约 86px，16px 字）｜上限：全角 5／半角 9
    confirm: "Confirm Clear",
  },
  farmSale: {
    // 用途：出售庄园预览与确认的开局产线标题（约 272px，16px 字）｜上限：全角 17／半角 30
    openingLines: 'Starting lines next run',
    // 用途：出售庄园确认弹窗内的在途提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionActive: "Selling ends the expedition in progress.",
    // 用途：出售庄园确认弹窗内的待领提示（284px，16px）｜上限：每行全角 17／半角 32，最多 2 行
    expeditionReady: "Selling forfeits unclaimed expedition rewards.",
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    productionValue: "Current Manor Output Value",
    // 用途：出售庄园指标卡行名（卡片内约 272px 的左半，16px 字）｜上限：全角 8／半角 15
    multiplier: "Future Output Value Multiplier",
    // 用途：出售庄园居中余额标签（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    reward: "Estimated Advanced Research Points",
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    newRunBase: '{coins} starting Coins',
    // 用途：新一轮清单条目，{coins} 为已格式化数字（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    firstBonus: "One-time first sale bonus: {coins} Coins",
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    keep: "Keep",
    // 用途：「保留」清单条目（条目文字区约 240px，15px 字）｜上限：每行全角 16／半角 29，最多 2 行
    keepItems: "Researched items, quality, Research Points, upgrades, and task progress",
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    clear: "Clear",
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearFacilities: "Fields, pens, fisheries, and mines",
    // 用途：「清空」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    clearStock: "Stock and Coins",
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    reset: "Reset Materials Workshop & Workshop",
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetSlots: 'Empty slots at base level',
    // 用途：「料坊与工房重置」清单条目（条目文字区约 240px，15px 字）｜上限：全角 16／半角 29
    resetRecipes: "Clear recipes, material priorities, and unfinished batches",
    // 用途：出售庄园变动卡标题栏（卡片内约 272px，16px 字）｜上限：全角 17／半角 30
    newRun: "New Manor",
    // 用途：出售按钮新手锁定原因（浮动提示，约 240px，15px 字）｜上限：全角 16／半角 29
    guideLock: "Complete the tutorial tasks to sell",
    // 用途：出售庄园页主按钮（约 248px，16px 字）｜上限：全角 15／半角 28
    sell: "Sell Manor",
    // 用途：确认出售庄园弹窗标题（约 188px，26px 字）｜上限：全角 7／半角 13
    confirmTitle: "Confirm Manor Sale",
    // 用途：确认弹窗零点提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    zeroReward: "This sale earns 0 Advanced Research Points.",
    // 用途：确认弹窗数据变化提示（弹窗宽约 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    revised: "Your save or estimated reward changed. Confirm again.",
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    keepPlaying: "Keep Playing",
    // 用途：确认弹窗按钮（两等分，约 137px，16px 字）｜上限：全角 8／半角 15
    confirm: "Confirm Sale",
  },
  statistics: {
    tabs: {
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      now: "Now",
      // 用途：统计页页签（两等分，约 141px，16px 字）｜上限：全角 8／半角 16
      total: "Lifetime",
    },
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    productionValue: "Total Output Value Before Sale",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    revenue: "Current Manor Revenue",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    warehouseRevenue: "Warehouse Revenue",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    merchantRevenue: "Traveling Merchant Revenue",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    orderRevenue: "Order Revenue",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    shopRevenue: "Shop Revenue",
    // 用途：统计「现在」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    inventoryValue: "Inventory Value",
    // 用途：统计订单卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
    orders: "Orders",
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderQuota: "Order Quota Today {used} / {limit} · Replaced {replaced} / {replaceLimit}",
    // 用途：统计订单卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    orderStates: "Unaccepted {offered} · Stocking {preparing} · Ready {ready}",
    // 用途：统计生产线卡灰字（料坊外），参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineState: "Producing {active} · Unassigned {empty}",
    // 用途：统计料坊、工房卡灰字，参数为已格式化数字（卡片内约 256px，14px 字）｜上限：每行全角 18／半角 33，最多 2 行
    lineStateBlocked: "Producing {active} · Unassigned {empty} · Needs Materials {blocked}",
    lines: {
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      C: "Field",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      L: "Livestock",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      F: "Fishery",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      M: "Mine",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      I: "Materials Workshop",
      // 用途：统计生产线卡行名（卡片内约 136px，16px 字）｜上限：全角 8／半角 15
      P: "Workshop",
    },
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeValue: "Lifetime Output Value",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    producedCount: "Units Produced",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeRevenue: "Lifetime Revenue",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    soldCount: "Lifetime Units Sold",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    ordersCompleted: "Lifetime Orders Completed",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeOrderRevenue: "Lifetime Order Revenue",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    lifetimeShopRevenue: "Lifetime Shop Revenue",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    runs: "Manors Sold",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    researched: "Items Researched",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    qualityDraws: "Quality Increases",
    // 用途：统计「累计」明细行名（行名区约 140px，16px 字）｜上限：全角 8／半角 15
    techLevels: "Permanent Upgrade Levels",
  },
  saleHistory: {
    // 用途：出售庄园历史空状态（页面宽约 288px，16px 字）｜上限：全角 18／半角 32
    empty: "No manor sales yet.",
    // 用途：出售记录卡标题，{run} 为已格式化次数（卡片内约 272px，18px 字）｜上限：全角 15／半角 27
    title: "Manor Sale #{run}",
    // 用途：出售记录卡行名（行名区约 136px，16px 字）｜上限：全角 8／半角 15
    productionValue: "Output Value at Sale",
  },
};
