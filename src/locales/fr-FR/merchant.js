// 法国标准法语，覆盖 fr。
// 行脚商页（src/view/merchant-page.js）的全部界面文字：开摊条件、买入货架、卖出求购、数量选择、
// 成交底栏与手动换货弹窗。页面入口按钮名称取导航词条 pageLabel('行脚商')。
// 上限按 320 逻辑像素竖屏计算：页面内容宽 304px，卡片内宽约 288px，弹窗内容宽 284px，弹窗标题区 192px。
export default {
  // 用途：件数，count 为缩写数字，嵌在行、统计与提示中｜上限：全角 3／半角 6（不含数字）
  pieces: "{count} u.",
  // 用途：金币金额，amount 为缩写数字｜上限：全角 4／半角 8（不含数字）
  coins: "{amount} pièces d’or",
  // 用途：金币不足时的差额提示（货架卡灰字 13px、按钮红色原因浮字 15px，宽约 284px），amount 为缩写数字｜上限：全角 18／半角 34
  coinShortfall: "Il manque {amount} pièces d’or",
  // 用途：顶部金币余额行标题，左侧附金币图标（行标题区约 125px，16px 字）｜上限：全角 7／半角 14
  balance: "Solde en or",
  // 用途：尚无批次时的空状态标题（卡内文字宽 276px，15px 粗体）｜上限：全角 18／半角 33
  empty: "Étals vides.",
  tab: {
    // 用途：买入／卖出页签（两枚并排，每枚文字区约 136px，16px 字）｜上限：全角 8／半角 15
    buy: "Acheter",
    // 用途：同上｜上限：全角 8／半角 15
    sell: "Vendre",
  },
  restock: {
    // 用途：页内手动换货按钮，count 为剩余次数（按钮文字区约 272px，16px 字）｜上限：全角 17／半角 30
    button: "Renouveler · {count} restants",
    // 用途：手动换货弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: "Renouveler les offres",
    // 用途：手动换货弹窗正文（284px，16px 字）｜上限：每行全角 17／半角 32，最多 2 行
    body: "Toutes les offres et demandes seront remplacées.",
    // 用途：弹窗数据行标题（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
    remaining: "Reste aujourd’hui",
    // 用途：弹窗数据行值，count 为次数｜上限：全角 8／半角 16
    times: "{count} fois",
    // 用途：弹窗确认按钮（两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirm: "Renouveler",
    // 用途：确认换货灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    usedUp: "Quota de renouvellements atteint",
    // 用途：同上（未开摊）｜上限：全角 18／半角 34
    notOpen: "Le marchand est absent",
  },
  quantity: {
    // 用途：数量编辑行标题，pieces 为件数文字（卡内行标题区约 144px，16px 字）｜上限：全角 9／半角 16
    selected: "{pieces} sélectionnées",
    // 用途：数量快捷键「1 件」（四键并排，每键文字区约 56px，14px 字）｜上限：全角 4／半角 7
    one: "1 u.",
    // 用途：比例快捷键灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    percentEmpty: "Cette proportion fait moins d’une unité",
    // 用途：改选为可交易上限的按钮，pieces 为件数文字（按钮文字区约 256px，16px 字）｜上限：全角 16／半角 29
    reselect: "Choisir {pieces}",
  },
  shelf: {
    // 用途：货架为空时的空状态标题（276px，15px 粗体）｜上限：全角 18／半角 33
    empty: "Aucune offre de vente.",
    // 用途：货架商品名下的说明行，price 为金币文字、pieces 为件数文字（文字区约 230px，13px 字）｜上限：全角 17／半角 32
    detail: "{price}/u. · reste {pieces}",
    // 用途：货架卡灰字（卡内宽 288px，13px 字）｜上限：全角 22／半角 40
    soldOut: "Épuisé",
    // 用途：货架卡灰字（金额不可用时）｜上限：全角 22／半角 40
    noCoins: "Or insuffisant",
  },
  wanted: {
    // 用途：无求购品时的空状态标题（276px，15px 粗体）｜上限：全角 18／半角 33
    empty: "Aucune demande.",
    // 用途：求购商品名下的说明行，multiplier 为倍数、price 为金币文字（约 230px，13px 字）｜上限：全角 17／半角 32
    detail: "Achat à ×{multiplier} · {price}/u.",
    // 用途：求购卡三栏统计标题（每栏文字区约 88px，13px 字）｜上限：全角 6／半角 12
    inventory: "En stock",
    // 用途：同上｜上限：全角 6／半角 12
    remaining: "Encore demandé",
    // 用途：同上｜上限：全角 6／半角 12
    sellable: "Vendable",
    // 用途：求购卡灰字（卡内宽 288px，13px 字）｜上限：全角 22／半角 40
    full: "Toutes les demandes sont satisfaites.",
    // 用途：求购卡灰字｜上限：全角 22／半角 40
    noStock: "Article absent du stock.",
    // 用途：求购卡绿色按钮（按钮文字区约 256px，16px 字）｜上限：全角 16／半角 29
    choose: "Choisir la quantité",
  },
  unavailable: {
    // 用途：成交底栏灰字（底栏宽 284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    none: "Sélectionnez au moins une unité.",
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    shelfShort: "Il reste seulement {pieces} à l’étal.",
    // 用途：同上，coins 为金币文字｜上限：每行全角 21／半角 39，最多 2 行
    coinsShort: "Il manque {coins} pièces d’or.",
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    wantedShort: "La demande restante est de {pieces}.",
    // 用途：同上，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    stockShort: "Il reste seulement {pieces} en stock.",
    // 用途：同上｜上限：每行全角 21／半角 39，最多 2 行
    other: "Quantité indisponible.",
  },
  blocked: {
    // 用途：成交按钮灰显时点按的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    none: "Choisissez une quantité",
    // 用途：同上｜上限：全角 18／半角 34
    shelf: "Stock marchand insuffisant",
    // 用途：同上（差额不可用时）｜上限：全角 18／半角 34
    coins: "Pièces d’or insuffisantes",
    // 用途：同上｜上限：全角 18／半角 34
    wanted: "Le marchand en demande moins",
    // 用途：同上｜上限：全角 18／半角 34
    stock: "Stock insuffisant",
    // 用途：同上｜上限：全角 18／半角 34
    other: "Choisissez une autre quantité",
  },
  trade: {
    summary: {
      // 用途：成交底栏数据行标题，pieces 为件数文字（行标题区约 142px，16px 字）｜上限：全角 8／半角 16
      buy: "Acheter {pieces}",
      // 用途：同上｜上限：全角 8／半角 16
      sell: "Vendre {pieces}",
    },
    // 用途：成交底栏灰字，coins 为金币文字（284px，13px 字）｜上限：每行全角 21／半角 39，最多 2 行
    balance: "Or suffisant · solde {coins}",
    // 用途：成交底栏灰字（拖动滑杆时）｜上限：每行全角 21／半角 39，最多 2 行
    release: "Relâchez pour confirmer la quantité",
    // 用途：成交底栏灰字｜上限：每行全角 21／半角 39，最多 2 行
    reserving: "Réservation du stock…",
    // 用途：成交底栏灰字｜上限：每行全角 21／半角 39，最多 2 行
    reserveFailed: "Réservation impossible. Choisissez à nouveau la quantité.",
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserved: "{pieces} réservées",
    // 用途：报价变化时的底栏灰字，detail 为 newPrice 或 reserveChanged 或空｜上限：每行全角 21／半角 39，最多 2 行
    updated: "Offre modifiée. {detail}",
    // 用途：嵌入 updated 的单价说明，price 为金币文字｜上限：全角 14／半角 26
    newPrice: "Nouveau prix : {price}/u.",
    // 用途：嵌入 updated 的保留量说明｜上限：全角 14／半角 26
    reserveChanged: "La réserve permanente a changé.",
    // 用途：成交底栏灰字，pieces 为件数文字｜上限：每行全角 21／半角 39，最多 2 行
    reserveMax: "Cette vente peut utiliser jusqu’à {pieces} de la réserve permanente.",
    // 用途：成交底栏确认按钮（报价已变化时；两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirmNew: "Accepter le prix",
    confirm: {
      // 用途：成交底栏确认按钮｜上限：全角 7／半角 13
      buy: "Confirmer l’achat",
      // 用途：同上｜上限：全角 7／半角 13
      sell: "Confirmer la vente",
    },
    // 用途：卖出确认灰显（预留中）时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    preparing: "Préparation de la transaction…",
  },
  gate: {
    // 用途：开摊条件卡标题（右侧另有旁注，标题区约 170px，19px 字）｜上限：全角 8／半角 16
    title: "Conditions d’ouverture",
    // 用途：开摊条件卡标题右侧旁注（约 90px，15px 字）｜上限：全角 6／半角 10
    aside: "Marchand absent",
    // 用途：开摊条件一，count 为种类数（卡内宽 280px，16px 字）｜上限：每行全角 17／半角 31，最多 2 行
    production: "Produire {count} articles distincts au Manoir, en Préparation ou en Fabrication",
    // 用途：开摊条件一进度灰字，count 为已生产种类、target 为目标（280px，13px 字）｜上限：全角 21／半角 39
    productionProgress: "Articles produits : {count} / {target}",
    // 用途：开摊条件二，amount 为缩写金额；\n 为固定换行（280px，16px 字）｜上限：每行全角 17／半角 31，最多 3 行
    sales: "Vendre dans l’Entrepôt des articles du Manoir et des Ateliers.\nDépasser {amount} pièces d’or de recettes.",
    // 用途：开摊条件二进度灰字，amount 为缩写金额（280px，13px 字）｜上限：全角 21／半角 39
    salesProgress: "Recettes : {amount} pièces d’or",
  },
};
