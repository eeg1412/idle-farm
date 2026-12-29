// 法国标准法语，覆盖 fr。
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
      title: "Livrer des commandes",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Livrer {target} commandes",
    },
    dailySell: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Ventes à l’Entrepôt",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre {target} fois à l’Entrepôt",
    },
    dailyMarket: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Vendre à la hausse",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre des articles en hausse {target} fois à l’Entrepôt",
    },
    dailyResearch: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Tirages de recherche",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Faire {target} tirages de recherche",
    },
    dailyUpgrade: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Améliorations",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Améliorer des installations ou des postes {target} fois",
    },
    dailyCapsules: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Utiliser des capsules",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Utiliser {target} capsules temporelles",
    },
    dailyGift: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Cadeaux",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Offrir des cadeaux aux personnages {target} fois",
    },
    dailyReturn: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Cadeau en retour",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Récupérer {target} cadeau en retour",
    },
    dailyMerchant: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Commerce",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Faire {target} transaction avec le Marchand",
    },
    dailyExpedition: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Lancer une expédition",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Envoyer {target} expédition",
    },
    dailySurprise: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Caisses volantes",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Ouvrir {target} caisses suspendues à des ballons sur la Carte",
    },
    bonus: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Journée complète",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finir les {target} tâches du jour",
    },
  },
  objective: {
    orderPlan: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Planifier",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Planifier la production de {target} commande acceptée",
    },
    firstChallenge: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Défi",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Réussir {target} commande de défi",
    },
    firstExpedition: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Expédition",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Terminer {target} expédition",
    },
    merchantTrade: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Commerce",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Faire {target} transaction avec le Marchand",
    },
    marketSale: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "À la hausse",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre des articles en hausse {target} fois à l’Entrepôt",
    },
    firstGift: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Offrir",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Offrir {target} cadeau à un personnage",
    },
    firstReturnGift: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "En retour",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Récupérer {target} cadeau en retour",
    },
    firstCapsule: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Capsules",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Accélérer une fois avec des capsules temporelles",
    },
    firstSurprise: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Ballon",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Ouvrir {target} caisse suspendue à un ballon sur la Carte",
    },
    firstShopBuild: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Boutique",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Construire {target} boutique sur le manoir",
    },
    firstShopRestock: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Remplir",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Remplir une boutique {target} fois",
    },
    firstShopSale: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "En boutique",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre {target} articles au total en boutique",
    },
    firstShopUpgrade: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Niv. boutique",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Améliorer {target} fois Stockage ou Marketing dans une boutique",
    },
    firstHouseBuild: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Maison",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Construire et placer {target} maison",
    },
    firstHouseSurface: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Finitions",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Débloquer et appliquer sol, mur et porte intérieure ({target} types)",
    },
    firstHouseFurnish: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Meubler",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Placer les {target} meubles essentiels dans la maison",
    },
    firstHouseComplete: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Chez soi",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Terminer toutes les {target} tâches d’aménagement",
    },
    orders10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 commandes",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Livrer {target} commandes au total",
    },
    orders100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 commandes",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Livrer {target} commandes au total",
    },
    orders500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 commandes",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Livrer {target} commandes au total",
    },
    orders2000: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "2000 commandes",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Livrer {target} commandes au total",
    },
    challenge5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Défis sur 5 produits",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Réussir des défis pour {target} produits différents",
    },
    challenge20: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Défis sur 20 produits",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Réussir des défis pour {target} produits différents",
    },
    challenge50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Défis sur 50 produits",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Réussir des défis pour {target} produits différents",
    },
    expedition1: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Première expédition",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Terminer {target} expédition",
    },
    expedition10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 expéditions",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Terminer {target} expéditions au total",
    },
    expedition50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "50 expéditions",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Terminer {target} expéditions au total",
    },
    expedition200: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "200 expéditions",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Terminer {target} expéditions au total",
    },
    merchant10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 échanges",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Effectuer {target} transactions avec le Marchand",
    },
    merchant100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 échanges",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Effectuer {target} transactions avec le Marchand",
    },
    merchant500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 échanges",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Effectuer {target} transactions avec le Marchand",
    },
    marketSale10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 ventes en hausse",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre des articles en hausse {target} fois à l’Entrepôt",
    },
    marketSale100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 ventes en hausse",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre des articles en hausse {target} fois à l’Entrepôt",
    },
    marketSale500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 ventes en hausse",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre des articles en hausse {target} fois à l’Entrepôt",
    },
    capsule10k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10K capsules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Utiliser {target} capsules temporelles au total",
    },
    capsule100k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100K capsules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Utiliser {target} capsules temporelles au total",
    },
    capsule1m: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "1M capsules",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Utiliser {target} capsules temporelles au total",
    },
    surprise10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 caisses",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Ouvrir {target} caisses suspendues à des ballons sur la Carte",
    },
    surprise100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 caisses",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Ouvrir {target} caisses suspendues à des ballons sur la Carte",
    },
    surprise500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 caisses",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Ouvrir {target} caisses suspendues à des ballons sur la Carte",
    },
    affinityAny5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Affinité niv. 5",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Atteindre le niveau d’affinité {target} avec un personnage",
    },
    affinityAny10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Affinité niv. 10",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Atteindre le niveau d’affinité {target} avec un personnage",
    },
    affinityAll5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Tous au niveau 5",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Atteindre le niveau d’affinité 5 avec les {target} personnages",
    },
    affinityAll10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Tous au niveau 10",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Atteindre le niveau d’affinité 10 avec les {target} personnages",
    },
    daily7: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "7 journées complètes",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finir toutes les tâches du jour {target} fois",
    },
    daily30: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "30 journées complètes",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finir toutes les tâches du jour {target} fois",
    },
    daily100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 journées complètes",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finir toutes les tâches du jour {target} fois",
    },
    daily365: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "365 journées complètes",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Finir toutes les tâches du jour {target} fois",
    },
    fourSectorProduct: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Quatre secteurs réunis",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Fabriquer {target} produit combinant agriculture, élevage, pisciculture et mines",
    },
    lineExpansion10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 niveaux d’extension",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Cumuler {target} niveaux sur les six extensions de lignes de production",
    },
    lineExpansion100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 niveaux d’extension",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Cumuler {target} niveaux sur les six extensions de lignes de production",
    },
    lineExpansion300: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "300 niveaux d’extension",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Cumuler {target} niveaux sur les six extensions de lignes de production",
    },
    lineExpansion600: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "600 niveaux d’extension",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Cumuler {target} niveaux sur les six extensions de lignes de production",
    },
    orderPlans10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 planifications",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Planifier la production de commandes acceptées {target} fois",
    },
    orderPlans100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 planifications",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Planifier la production de commandes acceptées {target} fois",
    },
    orderPlans500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 planifications",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Planifier la production de commandes acceptées {target} fois",
    },
    returnGifts10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 cadeaux en retour",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Récupérer {target} cadeaux en retour",
    },
    returnGifts100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 cadeaux en retour",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Récupérer {target} cadeaux en retour",
    },
    returnGifts365: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "365 cadeaux en retour",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Récupérer {target} cadeaux en retour",
    },
    shopsBuilt4: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "4 boutiques",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Construire {target} boutiques sur le manoir",
    },
    shopsBuilt8: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "8 boutiques",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Construire {target} boutiques sur le manoir",
    },
    shopSold100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 ventes en boutique",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre {target} articles au total en boutique",
    },
    shopSold1k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "1K ventes en boutique",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre {target} articles au total en boutique",
    },
    shopSold10k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10K ventes en boutique",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre {target} articles au total en boutique",
    },
    shopSold100k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100K ventes en boutique",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Vendre {target} articles au total en boutique",
    },
    shopUpgrade10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 niveaux boutique",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Améliorer Stockage et Marketing {target} fois au total dans les boutiques",
    },
    shopUpgrade50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "50 niveaux boutique",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Améliorer Stockage et Marketing {target} fois au total dans les boutiques",
    },
    shopUpgrade200: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "200 niveaux boutique",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Améliorer Stockage et Marketing {target} fois au total dans les boutiques",
    },
    shopTraffic50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "+50 % vitesse de vente",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Atteindre +{target} % de vitesse de vente via auberges, parkings et tentes",
    },
    shopTraffic150: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "+150 % vitesse de vente",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Atteindre +{target} % de vitesse de vente via auberges, parkings et tentes",
    },
    firstHarvest: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Première récolte",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Mettre au moins {target} unités de blé en stock",
    },
    firstFlour: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Moudre la farine",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Préparer et stocker au moins {target} unités de farine",
    },
    breadRecipe: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Pain de campagne",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer la recette du pain de campagne en sachet",
    },
    firstBread: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Cuire du pain de campagne",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Fabriquer et stocker au moins {target} pains de campagne en sachet",
    },
    firstOrder: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Première commande",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Livrer au moins {target} commandes",
    },
    firstSale: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Première vente",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Vendre au moins {target} unités dans l’Entrepôt ou par commande",
    },
    firstPlot: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Agrandir les Champs",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Acheter au moins {target} champs supplémentaires",
    },
    firstUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Améliorer un champ",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un champ au niv. {target}",
    },
    firstSeed: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Canne à sucre",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer la canne à sucre",
    },
    firstSwitch: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Changer de culture",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Semer une culture autre que le blé dans un champ",
    },
    reserveStock: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Stock minimum",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Fixer un stock minimum supérieur à zéro pour un article",
    },
    addProcessor: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Nouveau poste de préparation",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Posséder au moins {target} postes de préparation",
    },
    addRefinery: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Nouveau poste de fabrication",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Posséder au moins {target} postes de fabrication",
    },
    stationUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Améliorer un poste",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un poste de préparation ou de fabrication au niv. {target}",
    },
    recipeTrio: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Enrichir les recettes",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer au moins {target} recettes de produits finis",
    },
    fieldLevel10: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Un champ au niveau dix",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un champ au niv. {target}",
    },
    codex20: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: "Enrichir le Catalogue",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer au moins {target} articles du Catalogue",
    },
    livestockIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Premier enclos",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Acheter au moins {target} enclos",
    },
    collectLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Première récolte d’élevage",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Produire et stocker au moins {target} matières d’élevage",
    },
    buildLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Deuxième enclos",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Acheter au moins {target} enclos",
    },
    livestockUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Améliorer un enclos",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un enclos au niv. {target}",
    },
    firstLivestockProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Préparation d’élevage",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Préparer et stocker au moins {target} intermédiaires d’élevage",
    },
    fishIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Premier bassin",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Acheter au moins {target} bassins",
    },
    collectFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Première récolte piscicole",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Élever et stocker au moins {target} poissons",
    },
    buildFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Deuxième bassin",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Acheter au moins {target} bassins",
    },
    fishUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Améliorer un bassin",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un bassin au niv. {target}",
    },
    firstFishProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Préparation piscicole",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Préparer et stocker au moins {target} intermédiaires piscicoles",
    },
    miningIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Première mine",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Acheter au moins {target} mines",
    },
    collectMining: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Première extraction",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Extraire et stocker au moins {target} matières minières",
    },
    buildMine: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Deuxième mine",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Acheter au moins {target} mines",
    },
    miningUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Améliorer une mine",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter une mine au niv. {target}",
    },
    firstMiningProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Préparation minière",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Préparer et stocker au moins {target} intermédiaires miniers",
    },
    firstMixedProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Fabrication multifilière",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Fabriquer et stocker au moins {target} produits finis multifilières",
    },
    newFarm: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Vente du manoir",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Vendre le manoir au moins {target} fois",
    },
    firstTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Améliorations permanentes",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Cumuler {target} niveaux d’améliorations permanentes",
    },
    delegationTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Durée hors ligne",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter 「Durée hors ligne」 au niv. {target}",
    },
    moreFields: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Agrandir le domaine",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Posséder au moins {target} champs supplémentaires",
    },
    farmIncome: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Recettes du manoir",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Cumuler {target} pièces d’or de recettes de vente",
    },
    recipeCollection: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Collection de recettes",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer au moins {target} recettes de produits finis",
    },
    qualityCollection: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: "Recherches ×{count}",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Faire {target} recherches au total",
    },
    milleCrepe: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Coffret de gâteau de crêpes aux fruits tropicaux",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Fabriquer et stocker au moins {target} unités de ce produit",
    },
    qualityMaster: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: "Recherches ×{count}",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Faire {target} recherches au total",
    },
    threeSectorGift: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Coffret de mille-feuille aux deux poissons, shiso et jus de bœuf",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Fabriquer et stocker au moins {target} unités de ce produit",
    },
    collection100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Cent articles",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer au moins {target} articles du Catalogue",
    },
    collection200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Deux cents articles",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer au moins {target} articles du Catalogue",
    },
    collection300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Trois cents articles",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer au moins {target} articles du Catalogue",
    },
    collection400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Quatre cents articles",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer au moins {target} articles du Catalogue",
    },
    collectionTier: {
      // 用途：任务页任务卡片标题，500 种起的图鉴档位共用，{target} 为档位数｜上限：每行全角 8／半角 14，最多 2 行
      title: "{target} articles",
      // 用途：任务页任务卡片条件说明，500 种起的图鉴档位共用｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer au moins {target} articles du Catalogue",
    },
    quality25: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: "Recherches ×{count}",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Faire {target} recherches au total",
    },
    quality50: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: "Recherches ×{count}",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Faire {target} recherches au total",
    },
    quality200: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: "Recherches ×{count}",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Faire {target} recherches au total",
    },
    quality400: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: "Recherches ×{count}",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Faire {target} recherches au total",
    },
    facilityLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Installation au niveau cinquante",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un champ, un enclos, un bassin ou une mine au niv. {target}",
    },
    facilityLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Installation au niveau cent",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un champ, un enclos, un bassin ou une mine au niv. {target}",
    },
    facilityLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Installation au niveau deux cents",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un champ, un enclos, un bassin ou une mine au niv. {target}",
    },
    facilityLevel400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Installation au niveau quatre cents",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un champ, un enclos, un bassin ou une mine au niv. {target}",
    },
    stationLevel10: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Poste au niveau dix",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un poste de préparation ou de fabrication au niv. {target}",
    },
    stationLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Poste au niveau cinquante",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un poste de préparation ou de fabrication au niv. {target}",
    },
    stationLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Poste au niveau cent",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un poste de préparation ou de fabrication au niv. {target}",
    },
    stationLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Poste au niveau deux cents",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Monter un poste de préparation ou de fabrication au niv. {target}",
    },
    techLevel25: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Vingt-cinq niveaux cumulés",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Cumuler {target} niveaux d’améliorations permanentes",
    },
    techLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Cent niveaux cumulés",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Cumuler {target} niveaux d’améliorations permanentes",
    },
    techLevel300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Trois cents niveaux cumulés",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Cumuler {target} niveaux d’améliorations permanentes",
    },
    techLevel600: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Six cents niveaux cumulés",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Cumuler {target} niveaux d’améliorations permanentes",
    },
    techLevel900: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Neuf cents niveaux cumulés",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Cumuler {target} niveaux d’améliorations permanentes",
    },
    techLevel1200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Toutes les améliorations",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Cumuler {target} niveaux d’améliorations permanentes",
    },
    runs5: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Cinq ventes du manoir",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Vendre le manoir au moins {target} fois",
    },
    runs20: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Vingt ventes du manoir",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Vendre le manoir au moins {target} fois",
    },
    runs50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Cinquante ventes du manoir",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Vendre le manoir au moins {target} fois",
    },
    runs100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Cent ventes du manoir",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Vendre le manoir au moins {target} fois",
    },
    livestockTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Domaine bovin",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer le bovin jaune de boucherie",
    },
    fishTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Bassin d’esturgeons",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer l’esturgeon",
    },
    miningTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Mine de pierres précieuses",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Débloquer le gisement d’améthyste brute",
    },
    miningProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: "Filets de bar emballés sur plateau en cuivre étamé",
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: "Fabriquer et stocker au moins {target} unités de ce produit",
    },
  },
  tech: {
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    cropLines: 'Plus de champs',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    livestockLines: 'Plus d’enclos',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    fishLines: 'Plus de bassins',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    miningLines: 'Plus de mines',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorLines: 'Plus de préparation',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refineryLines: 'Plus de fabrication',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    recipeDiscount: "Carnet de recettes",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropBuy: "Négociation foncière",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropUpgrade: "Aménagement des champs",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropYield: "Cultures de rendement",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropProcessing: "Préparation agricole accélérée",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropCycle: "Cycles agricoles améliorés",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropRefining: "Fabrication agricole spécialisée",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    appraisal: "Évaluation du manoir",
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorSpeed: 'Préparation accélérée',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refinerySpeed: 'Fabrication accélérée',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    delegation: "Durée hors ligne",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockBuy: "Négociation des enclos",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockUpgrade: "Aménagement des enclos",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockYield: "Sélection des troupeaux",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockProcessing: "Préparation d’élevage accélérée",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockCycle: "Cycles d’élevage améliorés",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockRefining: "Fabrication d’élevage spécialisée",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishBuy: "Négociation des bassins",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishUpgrade: "Aménagement des bassins",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishYield: "Sélection des poissons",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishProcessing: "Préparation piscicole accélérée",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishCycle: "Cycles piscicoles améliorés",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishRefining: "Fabrication piscicole spécialisée",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningBuy: "Négociation des mines",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningUpgrade: "Aménagement des mines",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningYield: "Rendement minier",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningProcessing: "Préparation minière accélérée",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningCycle: "Cycles miniers améliorés",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningRefining: "Fabrication minière spécialisée",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    basicResearchRate: "Multiplicateur de points de recherche ordinaires",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketForecast: "Prévision du marché",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketManipulation: "Manipulation du marché",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketPromotion: "Promotion du marché",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    premiumSales: "Ventes majorées",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantRestock: "Gestion des routes commerciales",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantBargaining: "Négociation des achats",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderExpansion: "Expansion commerciale",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderNegotiation: "Négociation client",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderPremium: "Prime de commande",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceMarkup: "Prime commerciale",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceMarketingDiscount: "Plan marketing",
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceStorageDiscount: "Logistique de stock",
  },
  techEffect: {
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    cropLines: 'Champs en plus à vie',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    livestockLines: 'Enclos en plus à vie',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    fishLines: 'Bassins en plus à vie',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    miningLines: 'Mines en plus à vie',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorLines: 'Postes de préparation en plus à vie',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refineryLines: 'Postes de fabrication en plus à vie',
    // 用途：改良详情弹窗效果行标签，研究解锁新配方的概率（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    unlockChance: "Chance de nouvelle recette",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    yield: "Rendement accru",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    appraisalRate: "Multiplicateur d’évaluation",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    speed: "Production accélérée",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    basicResearchRate: "Multiplicateur de points de recherche ordinaires",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketResets: "Réinitialisations par jour",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketForecast: "Cours d’ouverture demain",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    risingShare: "Part d’articles en hausse",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    maxPriceRate: "Multiplicateur maximal de prix",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantRestocks: "Renouvellements par jour",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantPriceRate: "Multiplicateur du prix marchand",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderCapacity: "Limites quotidiennes et simultanées",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderReplacements: "Remplacements par jour",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderRewardRate: "Multiplicateur de récompense",
    // 用途：改良详情弹窗效果行标签（商业溢价）｜上限：每行全角 12／半角 21，最多 2 行
    commerceMarkup: "Bonus prix en boutique",
    // 用途：改良详情弹窗效果行标签（无效果定义的改良默认值）｜上限：每行全角 12／半角 21，最多 2 行
    costDiscount: "Réduction des coûts",
    // 用途：改良详情弹窗效果行标签（代管时长）｜上限：每行全角 12／半角 21，最多 2 行
    offlineLimit: "Limite hors ligne",
  },
  techUnit: {
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    plot: 'u.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    site: 'u.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    pond: 'u.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    mine: 'u.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    station: 'u.',
    // 用途：改良详情弹窗效果数值后缀（紧接数值）｜上限：全角 2／半角 4
    percent: "%",
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    multiplier: "×",
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    times: "fois",
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    orders: "commandes",
    // 用途：代管时长效果单位（研究页按时长格式显示，本词条为单位名）｜上限：全角 2／半角 4
    minutes: "min",
  },
  source: {
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    processor: 'Préparation',
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    refinery: 'Fabrication',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    crop: "Agriculture",
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    livestock: "Élevage",
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    fish: "Pisciculture",
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    mining: "Mines",
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    general: "Général",
    // 用途：仓库、图鉴来源筛选页签「全部」（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    all: "Tout",
    // 用途：任务分支分类名称（复合商品）｜上限：全角 3／半角 6
    mixed: "Multifilière",
    // 用途：任务分支分类名称（经营）｜上限：全角 3／半角 6
    management: "Gestion",
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    market: "Marché",
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    merchantTech: "Marchand",
    // 用途：任务卡产业支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    merchant: "Marchand",
    // 用途：任务卡产业支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    managers: "Équipe",
    // 用途：研究页经营改良及任务卡订单支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    orders: "Commandes",
    // 用途：研究页经营改良商业分组名称（约 56px，15px 字）｜上限：全角 3／半角 6
    commerce: "Commerce",
    // 用途：任务卡房屋支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    '房屋': "Maisons",
  },
};
