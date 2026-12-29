// 美式英语游戏词条，面向所有英语用户。
// 逻辑层（src/game）条目的显示文字：任务与成就标题、条件（objective、daily，键为 ID）、
// 永久经营改良名称（tech，键为改良 key）、改良效果标签（techEffect）与单位（techUnit，键为
// techOffer().effect 的 effectKey／unit）、来源与任务分支分类名称（source）。
// 由 src/i18n/game-text.ts 读取；逻辑层只保存 ID 与内部值，不读取本文件。
// 上限按 320 逻辑像素竖屏计算：任务卡片文字区约 180px（页宽 304 − 卡片内边距 20 − 配图 88 − 间距 16），
// 标题 22px、条件 15px；大地图任务气泡宽 128px、12px 字，扣除边距与前缀「任务 · 」后约 72px；
// 改良节点卡宽 110px（文字区 102px）、14px 字、2 行。
// 参数：{target} 为已格式化的目标数；{count} 为研究次数。
export default {
  daily: {
    dailyOrders: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Deliver Orders",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Deliver {target} orders",
    },
    dailySell: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Warehouse Sales",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell at the Warehouse {target} times",
    },
    dailyMarket: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Sell on a Rise",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Make {target} sale at the Warehouse while the item’s price is up",
    },
    dailyResearch: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Research Draws",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Make {target} research draws",
    },
    dailyUpgrade: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Upgrade Facilities",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Upgrade facilities or slots {target} times",
    },
    dailyCapsules: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Use Capsules",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Spend {target} Time Capsules",
    },
    dailyGift: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Give Gifts",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Give gifts to characters {target} times",
    },
    dailyReturn: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Claim a Return Gift",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Claim {target} return gift",
    },
    dailyMerchant: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Merchant Trade",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Make {target} trade with the Traveling Merchant",
    },
    dailyExpedition: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Send an Expedition",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Send out {target} expedition",
    },
    dailySurprise: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Balloon Crates",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Tap {target} balloon crates on the Map",
    },
    bonus: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Daily Sweep",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finish all {target} of today’s tasks",
    },
  },
  objective: {
    orderPlan: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Schedule",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Schedule production for {target} accepted order",
    },
    firstChallenge: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Challenge",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete {target} Challenge Order",
    },
    firstExpedition: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Expedition",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete {target} expedition",
    },
    merchantTrade: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Trade",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Make {target} trade with the Traveling Merchant",
    },
    marketSale: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Sell High",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Make {target} sale at the Warehouse while the item’s price is up",
    },
    firstGift: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Give Gift",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Give {target} gift to any character",
    },
    firstReturnGift: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Claim Gift",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Claim {target} return gift",
    },
    firstCapsule: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Capsules",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Fast forward once with Time Capsules",
    },
    firstSurprise: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Sky Crate",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Tap {target} balloon crate on the Map",
    },
    firstShopBuild: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "First Shop",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Build {target} shop on the manor",
    },
    firstShopRestock: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Restock",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Restock any shop {target} time",
    },
    firstShopSale: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Shop Sale",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell {target} goods in total through shops",
    },
    firstShopUpgrade: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Shop Upgrade",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Upgrade Storage or Marketing {target} time in any shop",
    },
    firstHouseBuild: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "First Home",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Build and place {target} house",
    },
    firstHouseSurface: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Fresh Trim",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Unlock and apply floor, wall, and interior door ({target} types)",
    },
    firstHouseFurnish: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Furnish It",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Place all {target} living essentials (bed, stove, table, bath & 2 lights)",
    },
    firstHouseComplete: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Cozy Home",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete all {target} homemaking tasks",
    },
    orders10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Orders",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Deliver {target} orders in total",
    },
    orders100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Orders",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Deliver {target} orders in total",
    },
    orders500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Orders",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Deliver {target} orders in total",
    },
    orders2000: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "2000 Orders",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Deliver {target} orders in total",
    },
    challenge5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "5 Challenge Products",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete Challenge Orders for {target} different products",
    },
    challenge20: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "20 Challenge Products",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete Challenge Orders for {target} different products",
    },
    challenge50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "50 Challenge Products",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete Challenge Orders for {target} different products",
    },
    expedition1: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "First Expedition",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete {target} expedition",
    },
    expedition10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Expeditions",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete {target} expeditions in total",
    },
    expedition50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "50 Expeditions",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete {target} expeditions in total",
    },
    expedition200: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "200 Expeditions",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Complete {target} expeditions in total",
    },
    merchant10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Merchant Trades",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Trade with the Traveling Merchant {target} times",
    },
    merchant100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Merchant Trades",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Trade with the Traveling Merchant {target} times",
    },
    merchant500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Merchant Trades",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Trade with the Traveling Merchant {target} times",
    },
    marketSale10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Rising Price Sales",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell items with rising prices at the Warehouse {target} times",
    },
    marketSale100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Rising Price Sales",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell items with rising prices at the Warehouse {target} times",
    },
    marketSale500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Rising Price Sales",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell items with rising prices at the Warehouse {target} times",
    },
    capsule10k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10K Capsules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Spend {target} Time Capsules in total",
    },
    capsule100k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100K Capsules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Spend {target} Time Capsules in total",
    },
    capsule1m: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "1M Capsules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Spend {target} Time Capsules in total",
    },
    surprise10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Crates",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Tap {target} balloon crates on the Map",
    },
    surprise100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Crates",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Tap {target} balloon crates on the Map",
    },
    surprise500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Crates",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Tap {target} balloon crates on the Map",
    },
    affinityAny5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Affinity Lv. 5",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Reach affinity level {target} with any character",
    },
    affinityAny10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Affinity Lv. 10",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Reach affinity level {target} with any character",
    },
    affinityAll5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "All at Affinity Lv. 5",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Reach affinity level 5 with all {target} characters",
    },
    affinityAll10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "All at Affinity Lv. 10",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Reach affinity level 10 with all {target} characters",
    },
    daily7: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "7 Daily Sweeps",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finish all daily tasks on {target} days",
    },
    daily30: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "30 Daily Sweeps",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finish all daily tasks on {target} days",
    },
    daily100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Daily Sweeps",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finish all daily tasks on {target} days",
    },
    daily365: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "365 Daily Sweeps",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finish all daily tasks on {target} days",
    },
    fourSectorProduct: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Four in One",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Make {target} unit of a product using farming, livestock, fishery and mining inputs together",
    },
    lineExpansion10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Expansion Levels",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Gain {target} levels across the six production line expansions",
    },
    lineExpansion100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Expansion Levels",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Gain {target} levels across the six production line expansions",
    },
    lineExpansion300: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "300 Expansion Levels",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Gain {target} levels across the six production line expansions",
    },
    lineExpansion600: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "600 Expansion Levels",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Gain {target} levels across the six production line expansions",
    },
    orderPlans10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Order Schedules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Schedule production for accepted orders {target} times",
    },
    orderPlans100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Order Schedules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Schedule production for accepted orders {target} times",
    },
    orderPlans500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Order Schedules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Schedule production for accepted orders {target} times",
    },
    returnGifts10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Return Gifts",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Claim {target} return gifts",
    },
    returnGifts100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Return Gifts",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Claim {target} return gifts",
    },
    returnGifts365: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "365 Return Gifts",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Claim {target} return gifts",
    },
    shopsBuilt4: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "4 Shops",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Build {target} shops on the manor",
    },
    shopsBuilt8: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "8 Shops",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Build {target} shops on the manor",
    },
    shopSold100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Shop Sales",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell {target} goods in total through shops",
    },
    shopSold1k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "1K Shop Sales",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell {target} goods in total through shops",
    },
    shopSold10k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10K Shop Sales",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell {target} goods in total through shops",
    },
    shopSold100k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100K Shop Sales",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Sell {target} goods in total through shops",
    },
    shopUpgrade10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Shop Levels",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Upgrade Storage and Marketing {target} times in total across all shops",
    },
    shopUpgrade50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "50 Shop Levels",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Upgrade Storage and Marketing {target} times in total across all shops",
    },
    shopUpgrade200: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "200 Shop Levels",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Upgrade Storage and Marketing {target} times in total across all shops",
    },
    shopTraffic50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "+50% Sales Speed",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Reach +{target}% sales speed bonus from Inns, Parking, and Tents",
    },
    shopTraffic150: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "+150% Sales Speed",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Reach +{target}% sales speed bonus from Inns, Parking, and Tents",
    },
    firstHarvest: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'First Crop',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Stock {target} Wheat',
    },
    firstFlour: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Mill Flour',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mill and stock {target} Flour',
    },
    breadRecipe: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Unlock Bread',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock the recipe for Bagged Country Bread',
    },
    firstBread: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Bake Bread',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Make and stock {target} Bagged Country Bread',
    },
    firstOrder: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'First Order',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Deliver {target} orders',
    },
    firstSale: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'First Sale',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ship {target} goods via Warehouse or orders',
    },
    firstPlot: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'More Land',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Buy {target} extra fields in total',
    },
    firstUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Field Level',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a field to Lv. {target}',
    },
    firstSeed: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Get Sugarcane',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock Sugarcane seeds',
    },
    firstSwitch: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Switch Crop',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Sow a crop other than Wheat',
    },
    reserveStock: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Keep Stock',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Set a positive Keep in Stock for any item',
    },
    addProcessor: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Add a Mill',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Own {target} Materials Slots',
    },
    addRefinery: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Add a Slot',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Own {target} Workshop Slots',
    },
    stationUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Level Slot',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade any Materials or Workshop Slot to Lv. {target}',
    },
    recipeTrio: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Recipe Set',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock {target} product recipes',
    },
    fieldLevel10: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Field Pro',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a field to Lv. {target}',
    },
    codex20: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Catalog',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock {target} Catalog items',
    },
    livestockIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'First Pen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Buy {target} pens in total',
    },
    collectLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Stock Meat',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Produce and stock {target} livestock goods',
    },
    buildLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Second Pen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Buy {target} pens in total',
    },
    livestockUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Level Pen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a pen to Lv. {target}',
    },
    firstLivestockProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Process Meat',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Process and stock {target} livestock materials',
    },
    fishIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'First Pond',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Buy {target} fisheries in total',
    },
    collectFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Stock Fish',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Raise and stock {target} fish',
    },
    buildFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Next Pond',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Buy {target} fisheries in total',
    },
    fishUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Level Pond',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a fishery to Lv. {target}',
    },
    firstFishProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Process Fish',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Process and stock {target} fish materials',
    },
    miningIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'First Mine',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Buy {target} mines in total',
    },
    collectMining: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Stock Ore',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mine and stock {target} minerals',
    },
    buildMine: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Next Mine',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Buy {target} mines in total',
    },
    miningUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Level Mine',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a mine to Lv. {target}',
    },
    firstMiningProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Process Ore',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Process and stock {target} mining materials',
    },
    firstMixedProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Mixed Goods',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Make and stock {target} mixed goods',
    },
    newFarm: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Manor Sale',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Sell the manor {target} times in total',
    },
    firstTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tech Levels',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Reach {target} total permanent upgrade levels',
    },
    delegationTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Offline Limit',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Raise 「Offline Limit」 to Lv. {target}',
    },
    moreFields: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'More Fields',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Currently own {target} extra fields',
    },
    farmIncome: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Farm Income',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Earn {target} Coins in shipping revenue',
    },
    recipeCollection: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Recipe Book',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock {target} product recipes',
    },
    qualityCollection: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Research ×{count}',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Research {target} times in total',
    },
    milleCrepe: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tropical Crepe Cake Gift Box',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Make and stock {target} of this product',
    },
    qualityMaster: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Research ×{count}',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Research {target} times in total',
    },
    threeSectorGift: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Shiso Fish & Beef Jus Mille-Feuille Gift Box',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Make and stock {target} of this product',
    },
    collection100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Catalog I',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock {target} Catalog items',
    },
    collection200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Catalog II',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock {target} Catalog items',
    },
    collection300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Catalog III',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock {target} Catalog items',
    },
    collection400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Catalog IV',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock {target} Catalog items',
    },
    collectionTier: {
      // 用途：任务页任务卡片标题，500 种起的图鉴档位共用，{target} 为档位数｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Catalog {target}',
      // 用途：任务页任务卡片条件说明，500 种起的图鉴档位共用｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock {target} Catalog items',
    },
    quality25: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Research ×{count}',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Research {target} times in total',
    },
    quality50: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Research ×{count}',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Research {target} times in total',
    },
    quality200: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Research ×{count}',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Research {target} times in total',
    },
    quality400: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Research ×{count}',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Research {target} times in total',
    },
    facilityLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Facility I',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a field, pen, fishery, or mine to Lv. {target}',
    },
    facilityLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Facility II',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a field, pen, fishery, or mine to Lv. {target}',
    },
    facilityLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Facility III',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a field, pen, fishery, or mine to Lv. {target}',
    },
    facilityLevel400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Facility IV',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade a field, pen, fishery, or mine to Lv. {target}',
    },
    stationLevel10: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Station I',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade any Materials or Workshop Slot to Lv. {target}',
    },
    stationLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Station II',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade any Materials or Workshop Slot to Lv. {target}',
    },
    stationLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Station III',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade any Materials or Workshop Slot to Lv. {target}',
    },
    stationLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Station IV',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Upgrade any Materials or Workshop Slot to Lv. {target}',
    },
    techLevel25: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tech I',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Reach {target} total permanent upgrade levels',
    },
    techLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tech II',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Reach {target} total permanent upgrade levels',
    },
    techLevel300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tech III',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Reach {target} total permanent upgrade levels',
    },
    techLevel600: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tech IV',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Reach {target} total permanent upgrade levels',
    },
    techLevel900: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tech V',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Reach {target} total permanent upgrade levels',
    },
    techLevel1200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tech Master',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Reach {target} total permanent upgrade levels',
    },
    runs5: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Sales I',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Sell the manor {target} times in total',
    },
    runs20: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Sales II',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Sell the manor {target} times in total',
    },
    runs50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Sales III',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Sell the manor {target} times in total',
    },
    runs100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Sales IV',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Sell the manor {target} times in total',
    },
    livestockTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Beef Manor',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock Yellow Beef Cattle',
    },
    fishTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Sturgeon',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock Sturgeon',
    },
    miningTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Gem Mine',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Unlock Rough Amethyst',
    },
    miningProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Wrapped Sea Bass on a Tin-Lined Copper Tray',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Make and stock {target} of this product',
    },
  },
  tech: {
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    cropLines: 'More Fields',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    livestockLines: 'More Pens',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    fishLines: 'More Fisheries',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    miningLines: 'More Mines',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorLines: 'More Materials Slots',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refineryLines: 'More Workshop Slots',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    recipeDiscount: 'Recipe Notes',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropBuy: 'Land Deals',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropUpgrade: 'Field Refit',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropYield: 'Crop Yield',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropProcessing: 'Crop Prep Speed',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropCycle: 'Crop Cycles',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropRefining: 'Crop Crafting',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    appraisal: 'Appraisal',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorSpeed: 'Materials Workshop Speed',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refinerySpeed: 'Workshop Speed',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    delegation: 'Offline Limit',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockBuy: 'Pen Deals',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockUpgrade: 'Pen Refit',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockYield: 'Herd Yield',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockProcessing: 'Herd Prep Speed',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockCycle: 'Herd Cycles',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockRefining: 'Herd Crafting',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishBuy: 'Fishery Deals',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishUpgrade: 'Fishery Refit',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishYield: 'Fish Yield',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishProcessing: 'Fish Prep Speed',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishCycle: 'Fish Cycles',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishRefining: 'Fish Crafting',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningBuy: 'Mine Deals',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningUpgrade: 'Mine Refit',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningYield: 'Mine Yield',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningProcessing: 'Ore Prep Speed',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningCycle: 'Mining Cycles',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningRefining: 'Mine Crafting',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    basicResearchRate: 'Research Point Rate',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketForecast: 'Market Forecast',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketManipulation: 'Market Control',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketPromotion: 'Market Promotion',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    premiumSales: 'Premium Sales',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantRestock: 'Trade Logistics',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantBargaining: 'Purchase Deals',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderExpansion: 'Trade Expansion',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderNegotiation: 'Order Negotiation',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderPremium: 'Order Premium',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceMarkup: 'Shop Markup',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceMarketingDiscount: 'Marketing Plan',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceStorageDiscount: 'Storage Plan',
  },
  techEffect: {
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    cropLines: 'Permanent extra fields',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    livestockLines: 'Permanent extra pens',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    fishLines: 'Permanent extra fisheries',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    miningLines: 'Permanent extra mines',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorLines: 'Permanent extra Materials Slots',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refineryLines: 'Permanent extra Workshop Slots',
    // 用途：改良详情弹窗效果行标签，研究解锁新配方的概率（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    unlockChance: 'New recipe chance per research',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    yield: 'Yield Bonus',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    appraisalRate: 'Appraisal Multiplier',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    speed: 'Production Speed',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    basicResearchRate: 'Research Point Rate',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketResets: 'Daily Price Resets',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketForecast: 'Tomorrow\'s First Prices',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    risingShare: "Share of Rising Goods",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    maxPriceRate: 'Max Price Multiplier',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantRestocks: 'Manual Restocks per Day',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantPriceRate: 'Merchant Price Multiplier',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderCapacity: 'Daily and Active Order Cap',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderReplacements: 'Daily Order Replacements',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderRewardRate: 'New Order Reward Multiplier',
    // 用途：改良详情弹窗效果行标签（商业溢价）｜上限：每行全角 12／半角 21，最多 2 行
    commerceMarkup: 'Shop Price Markup',
    // 用途：改良详情弹窗效果行标签（无效果定义的改良默认值）｜上限：每行全角 12／半角 21，最多 2 行
    costDiscount: 'Cost Discount',
    // 用途：改良详情弹窗效果行标签（代管时长）｜上限：每行全角 12／半角 21，最多 2 行
    offlineLimit: 'Offline Progress Limit',
  },
  techUnit: {
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    plot: 'ea.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    site: 'ea.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    pond: 'ea.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    mine: 'ea.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    station: 'ea.',
    // 用途：改良详情弹窗效果数值后缀（紧接数值）｜上限：全角 2／半角 4
    percent: '%',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    multiplier: '×',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    times: '×',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    orders: 'orders',
    // 用途：代管时长效果单位（研究页按时长格式显示，本词条为单位名）｜上限：全角 2／半角 4
    minutes: 'min',
  },
  source: {
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    processor: 'Materials Workshop',
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    refinery: 'Workshop',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    crop: 'Farming',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    livestock: 'Livestock',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    fish: 'Fishery',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    mining: 'Mining',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    general: 'General',
    // 用途：仓库、图鉴来源筛选页签「全部」（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    all: 'All',
    // 用途：任务分支分类名称（复合商品）｜上限：全角 3／半角 6
    mixed: 'Mixed',
    // 用途：任务分支分类名称（经营）｜上限：全角 3／半角 6
    management: 'Management',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    market: 'Market',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    merchantTech: 'Traveling Merchant',
    // 用途：任务卡产业支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    merchant: "Trader",
    // 用途：任务卡产业支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    managers: "People",
    // 用途：研究页经营改良及任务卡订单支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    orders: 'Orders',
    // 用途：研究页经营改良商业分组名称（约 56px，15px 字）｜上限：全角 3／半角 6
    commerce: 'Commerce',
    // 用途：任务卡房屋支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    '房屋': 'Housing',
  },
};
