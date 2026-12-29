// 法国标准法语，覆盖 fr。
// 商业管理分类词条：商业页概览、8 种商店名称与状态、5 档仓态标签、补货策略、库存与营销升级、手动上下架及操作浮字。
// 上限按 320 逻辑像素竖屏推算：页面内容宽约 288px，卡片内容宽约 268px，两等分按钮约 130px，三等分分段器约 86px，浮字宽约 210px（17px 字）。
export default {
  shops: {
    // 用途：原料集市名称，用于商业页卡片、详情标题与图鉴可售标签（卡片宽约 126px，15px 字）｜上限：全角 6／半角 11
    shopRawMarket: "Marché brut",
    // 用途：材料市场名称（同上）｜上限：全角 6／半角 11
    shopMaterialMarket: "Halle aux matériaux",
    // 用途：烘焙商店名称，用于商业页卡片、详情标题与图鉴可售标签（卡片宽约 126px，15px 字）｜上限：全角 6／半角 11
    shopBakery: "Boulangerie",
    // 用途：饮品商店名称（同上）｜上限：全角 6／半角 11
    shopBeverage: "Thés et vins",
    // 用途：熟食商店名称（同上）｜上限：全角 6／半角 11
    shopDeli: "Traiteur",
    // 用途：海鲜商店名称（同上）｜上限：全角 6／半角 11
    shopSeafood: "Poissonnerie",
    // 用途：药妆商店名称（同上）｜上限：全角 6／半角 11
    shopApothecary: "Herboristerie",
    // 用途：织品商店名称（同上）｜上限：全角 6／半角 11
    shopTextile: "Tissus & mode",
    // 用途：杂货商店名称（同上）｜上限：全角 6／半角 11
    shopGeneral: "Bazar",
    // 用途：珠宝商店名称（同上）｜上限：全角 6／半角 11
    shopJewelry: "Joaillerie",
  },
  overview: {
    // 用途：商业页顶部概览卡标题（卡片宽约 268px，18px 字）｜上限：全角 14／半角 27
    title: "Aperçu des bonus commerciaux",
    // 用途：概览卡售价加成行名（左列约 130px，15px 字）｜上限：全角 8／半角 15
    markupLabel: "Bonus de prix",
    // 用途：概览卡售价加成合计值，{total} 为倍率数字（右列约 130px，15px 字）｜上限：全角 8／半角 15
    markupTotal: "+{total}×",
    // 用途：概览卡销售速度加成行名，右侧附「？」按钮（左列约 110px，15px 字）｜上限：全角 7／半角 13
    speedLabel: "Vitesse de vente",
    // 用途：概览卡销售速度加成合计值，{percent} 为百分数（右列约 130px，15px 字）｜上限：全角 8／半角 15
    speedTotal: "+{percent} %",
  },
  status: {
    // 用途：商店卡片状态徽章（未建造）（13px 字）｜上限：全角 4／半角 8
    unbuilt: "À bâtir",
    // 用途：商店卡片状态徽章（营业中）（13px 字）｜上限：全角 4／半角 8
    open: "Ouverte",
    // 用途：商店卡片库存数值行名（卡片内约 70px，14px 字）｜上限：全角 4／半角 8
    stockLabel: "Stock",
    // 用途：商店卡片销量数值行名（卡片内约 70px，14px 字）｜上限：全角 4／半角 8
    rateLabel: "Ventes",
    // 用途：商店卡片与商店详情页库存剩余售完时间行标签（卡片内约 70px，14px 字）｜上限：全角 4／半角 8
    remainingLabel: "Temps restant",
    // 用途：每分钟销量数值格式，{rate} 为格式化件数｜上限：全角 8／半角 14
    perMinute: "{rate} u./min",
    // 用途：未建造商店卡片说明灰字（卡片内约 248px，13px 字）｜上限：全角 18／半角 34
    unbuiltHint: "Construisez-la pour exposer et vendre automatiquement",
  },
  tiers: {
    // 用途：5 档仓库状态徽章：0% 空仓（13px 字）｜上限：全角 4／半角 8
    0: "Vide",
    // 用途：5 档仓库状态徽章：1%–25% 少量（13px 字）｜上限：全角 4／半角 8
    1: "Faible",
    // 用途：5 档仓库状态徽章：26%–60% 半满（13px 字）｜上限：全角 4／半角 8
    2: "Moitié",
    // 用途：5 档仓库状态徽章：61%–99% 较满（13px 字）｜上限：全角 4／半角 8
    3: "Bien garni",
    // 用途：5 档仓库状态徽章：100% 满仓（13px 字）｜上限：全角 4／半角 8
    4: "Plein",
  },
  strategy: {
    // 用途：单店详情抽屉内一键补货分组卡标题（卡片宽约 268px，16px 字）｜上限：全角 12／半角 22
    groupTitle: "Remplir",
    // 用途：单店详情补货策略区块标签（宽约 268px，14px 字）｜上限：全角 12／半角 22
    label: "Stratégie de remplissage",
    // 用途：补货策略分段选项：最高单价优先（三等分，每格约 86px，14px 字）｜上限：全角 5／半角 10
    highestPrice: "Prix max",
    // 用途：补货策略分段选项：今日涨价优先（同上）｜上限：全角 5／半角 10
    risingFirst: "En hausse",
    // 用途：补货策略分段选项：库存最多优先（同上）｜上限：全角 5／半角 10
    mostStock: "Stock max",
  },
  list: {
    // 用途：商业页商店总览分组标题（宽约 288px，18px 字）｜上限：全角 15／半角 28
    heading: "Toutes les boutiques",
    // 用途：总览标题右侧已建计数，{built}、{total} 为数字（约 90px，14px 字）｜上限：全角 6／半角 11
    count: "Bâties {built} / {total}",
  },
  detail: {
    // 用途：单店管理区区块标题（宽约 288px，18px 字）｜上限：全角 15／半角 28
    heading: "Boutique active",
    // 用途：单店概览库存占比，{current}、{capacity} 为格式化数量｜上限：全角 12／半角 22
    stockProgress: "Stock {current} / {capacity}",
  },
  upgrade: {
    // 用途：库存升级卡标题（并排卡片内宽约 126px，16px 字）｜上限：全角 7／半角 14
    storageTitle: "Stockage",
    // 用途：营销升级卡标题（同上）｜上限：全角 7／半角 14
    marketingTitle: "Marketing",
    // 用途：升级等级徽章，{level} 为显示等级（内部等级 + 1，从 1 开始）｜上限：全角 8／半角 14
    level: "Niv. {level}",
    // 用途：满级徽章｜上限：全角 4／半角 8
    maxed: "Max.",
    // 用途：库存容量行标签（并排卡片左列约 56px，13px 字）｜上限：全角 4／半角 8
    capacity: "Capacité",
    // 用途：基础每分钟销量行标签（并排卡片左列约 56px，13px 字）｜上限：全角 4／半角 8
    baseRate: "Base",
    // 用途：含客流加成后实际销量行标签（并排卡片左列约 56px，13px 字）｜上限：全角 4／半角 8
    actualRate: "Réel",
    // 用途：升级铂金币费用行标签（并排卡片左列约 56px，13px 字）｜上限：全角 4／半角 8
    cost: "Coût",
    // 用途：数值对比格式，{from}、{to} 为已格式化值｜上限：全角 10／半角 18
    change: "{from} → {to}",
    // 用途：商业科技折扣徽章，{percent} 为折扣百分数（12px 字）｜上限：全角 5／半角 9
    discount: "-{percent} %",
    // 用途：升级按钮（并排卡片按钮宽约 116px，15px 字）｜上限：全角 6／半角 12
    button: "Améliorer",
  },
  stock: {
    // 用途：当前店内库存列表标题，{count}、{cap} 为已格式化件数（宽约 288px，17px 字）｜上限：全角 16／半角 30
    heading: "En rayon ({count} / {cap})",
    // 用途：店内暂无商品的空状态（宽约 288px，15px 字）｜上限：全角 18／半角 34
    empty: "Rayons vides. Touchez Remplir ou ajoutez des articles ci-dessous.",
    // 用途：在售商品副行信息，{count} 为件数、{price} 为单价（宽约 210px，13px 字）｜上限：全角 16／半角 29
    itemDetail: "{count} u. · {price} pièces d’or",
    // 用途：取出半数按钮（两等分约 126px，14px 字）｜上限：全角 6／半角 12
    withdrawHalf: "Retirer moitié",
    // 用途：取出全部按钮（两等分约 126px，14px 字）｜上限：全角 6／半角 12
    withdrawAll: "Tout retirer",
  },
  restockList: {
    // 用途：可上架商品列表标题（宽约 288px，17px 字）｜上限：全角 16／半角 30
    heading: "Articles éligibles",
    // 用途：总仓无可上架商品的空状态（宽约 288px，15px 字）｜上限：全角 18／半角 34
    empty: "Aucun article vendable ici dans l’Entrepôt.",
    // 用途：可上架商品副行信息，{count} 为总仓数量、{price} 为实时商店单价（宽约 210px，13px 字）｜上限：全角 16／半角 29
    itemDetail: "Entrepôt {count} u. · {price} pièces d’or",
    // 用途：上架本次可上架量的一半按钮，{count} 为上架件数（两等分约 126px，14px 字）｜上限：全角 8／半角 15
    depositHalf: "Poser moitié ({count})",
    // 用途：总仓库存 <= 商店空位时把该商品全部上架按钮，{count} 为上架件数（两等分约 126px，14px 字）｜上限：全角 8／半角 15
    depositAll: "Tout poser ({count})",
    // 用途：总仓库存 > 商店空位时用该商品填满剩余货架空位按钮，{count} 为上架件数（两等分约 126px，14px 字）｜上限：全角 8／半角 15
    fillShelf: "Remplir rayon ({count})",
    // 用途：商店空位为 0 时的禁用按钮文字（两等分约 126px，14px 字）｜上限：全角 8／半角 15
    shopFull: "Rayon plein",
  },
  actions: {
    // 用途：概览卡全部商店一键补货按钮（整宽约 268px，16px 字）｜上限：全角 14／半角 26
    restockAll: "Remplir les boutiques",
    // 用途：单店详情一键补货按钮（两等分约 130px，15px 字）｜上限：全角 7／半角 14
    restock: "Remplir",
    // 用途：单店详情移动商店按钮（两等分约 130px，15px 字）｜上限：全角 7／半角 14
    moveShop: "Déplacer",
    // 用途：未建造商店卡片前往建造按钮（卡片内约 116px，14px 字）｜上限：全角 6／半角 12
    goBuild: "Construire",
    // 用途：已建造商店卡片查看商店按钮（卡片内约 116px，14px 字）｜上限：全角 6／半角 12
    viewShop: "Voir boutique",
    // 用途：商业、娱乐、房屋页建筑卡片按钮：库存中有该建筑，免费摆放到大地图（卡片内约 116px，14px 字）｜上限：全角 6／半角 12
    goPlace: 'Placer',
    // 用途：商业、娱乐、房屋页建筑卡片禁用按钮：该建筑已达数量上限（卡片内约 116px，14px 字）｜上限：全角 6／半角 12
    fullyBuilt: 'Tout bâti',
    // 用途：娱乐页与房屋页已摆放建筑卡片按钮：进入大厅或室内（与「查看」同排，320 宽并排卡片内按钮约 59px，放不下时缩小）｜上限：全角 4／半角 9
    enter: 'Entrer',
    // 用途：娱乐页与房屋页已摆放建筑卡片按钮：回到大地图并把镜头移到该建筑（与「进入」同排，320 宽并排卡片内按钮约 59px）｜上限：全角 3／半角 7
    viewOnMap: 'Voir',
  },
  reason: {
    // 用途：全部补货按钮禁用原因：尚无已建商店（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    noPlacedShops: "Construisez d’abord une boutique sur la carte",
    // 用途：一键补货按钮禁用原因：无空位或无安全可补商品（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    nothingToRestock: "Aucun article sûr à réapprovisionner",
    // 用途：手动存入按钮禁用原因：商店已满（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    shopFull: "Rayons de la boutique pleins",
    // 用途：升级按钮禁用原因：已满级（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    atMax: "Niveau maximal atteint",
    // 用途：升级按钮禁用原因：铂金币不足，{amount} 为差额（浮字宽 210px，15px 字）｜上限：全角 14／半角 26
    shellShort: "Il manque {amount} pièces de platine",
  },
  toast: {
    // 用途：库存升级成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    storageUpgraded: "Stockage amélioré",
    // 用途：营销升级成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    marketingUpgraded: "Marketing amélioré",
    // 用途：单店一键补货成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    restocked: "Rayons remplis",
    // 用途：全部商店一键补货成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    restockedAll: "Boutiques remplies",
    // 用途：手动存入商店成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    deposited: "Mis en rayon",
    // 用途：从商店取出商品成功中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    withdrawn: "Renvoyé à l’Entrepôt",
  },
  help: {
    markup: {
      // 用途：商业加成速览「额外售价加成」行「？」由商业管理员（女）在头顶气泡讲解，{base}、{tech}、{manager}、{total} 为倍率数字（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: "En boutique, on vend plus cher qu’au marché ! Base +{base}×, amélioration +{tech}× et mon +{manager}× : +{total}× au total !",
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les boutiques ajoutent une prime au cours du marché. Base +{base}×, amélioration +{tech}× et mon +{manager}× font +{total}×.",
    },
    speed: {
      // 用途：商业加成速览「销售速度加成」行「？」由商业管理员（女）在头顶气泡讲解，{parking}、{tavern}、{tent} 为建筑数，{percent} 为百分数（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Partout, parkings et auberges donnent +5 % et tentes +1 % de vitesse ! {parking} parkings, {tavern} auberges et {tent} tentes : +{percent} % !",
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Partout, parkings et auberges donnent +5 % de vitesse, tentes +1 %. {parking} parkings, {tavern} auberges et {tent} tentes font +{percent} %.",
    },
  },
  shopHint: {
    emptyRestockable: {
      // 用途：商店详情顶部管理员横幅气泡，空仓且总仓有可安全补货商品（女），{shop} 为商店名｜上限：每行全角 11／半角 21，最多 3 行
      female: "{shop} est vide ! L’Entrepôt a du stock, clique sur 「Remplir」 !",
      // 用途：同上（男）｜上限：每行全角 11／半角 21，最多 3 行
      male: "{shop} est vide. Du stock est prêt, clique sur 「Remplir」.",
      // 用途：同上（夜班机器人）｜上限：每行全角 11／半角 21，最多 3 行
      robot: "{shop} : stock nul. Articles détectés. Appuyez sur 「Remplir」.",
    },
    emptyNoGoods: {
      // 用途：商店详情顶部管理员横幅气泡，空仓且总仓暂无本店可售商品（女），{shop} 为商店名｜上限：每行全角 11／半角 21，最多 3 行
      female: "{shop} est vide et l’Entrepôt n’a rien à y vendre pour l’instant !",
      // 用途：同上（男）｜上限：每行全角 11／半角 21，最多 3 行
      male: "{shop} est vide et l’Entrepôt n’a aucun article pour cette boutique.",
      // 用途：同上（夜班机器人）｜上限：每行全角 11／半角 21，最多 3 行
      robot: "{shop} : stock nul. Aucun article éligible dans l’Entrepôt.",
    },
    full: {
      // 用途：商店详情顶部管理员横幅气泡，已满仓稳步售卖（女），{shop} 为商店名、{rate} 为每分钟销量｜上限：每行全角 11／半角 21，最多 3 行
      female: "{shop} déborde ! Ça se vend super bien à {rate}/min !",
      // 用途：同上（男）｜上限：每行全角 11／半角 21，最多 3 行
      male: "{shop} est au complet et vend régulièrement {rate} u./min.",
      // 用途：同上（夜班机器人）｜上限：每行全角 11／半角 21，最多 3 行
      robot: "{shop} : capacité maximale. Rythme de vente : {rate}/min.",
    },
    selling: {
      // 用途：商店详情顶部管理员横幅气泡，在售中提示优先卖高价货（女），{shop} 为商店名、{stock} 为在售件数、{rate} 为每分钟销量｜上限：每行全角 11／半角 21，最多 3 行
      female: "{shop} vend {stock} u. à {rate}/min, les plus chers partent d’abord !",
      // 用途：同上（男）｜上限：每行全角 11／半角 21，最多 3 行
      male: "{shop} propose {stock} u. à {rate}/min, prix les plus élevés d’abord.",
      // 用途：同上（夜班机器人）｜上限：每行全角 11／半角 21，最多 3 行
      robot: "{shop} : {stock} en vente, {rate}/min. Priorité : prix le plus élevé.",
    },
  },
};
