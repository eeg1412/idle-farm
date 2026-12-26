// 标准德语（de-DE），适用于所有德语用户。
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
      title: "Aufträge liefern",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Aufträge liefern",
    },
    dailySell: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Lagerverkauf",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal im Lager verkaufen",
    },
    dailyMarket: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Im Hoch verkaufen",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal im Lager Waren mit gestiegenem Preis verkaufen",
    },
    dailyResearch: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Forschung",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Forschungsziehungen machen",
    },
    dailyUpgrade: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Ausbau",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Anlagen oder Arbeitsplätze {target} Mal ausbauen",
    },
    dailyCapsules: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Zeitkapseln nutzen",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Zeitkapseln verbrauchen",
    },
    dailyGift: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Schenken",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Figuren {target} Mal beschenken",
    },
    dailyReturn: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Gegengabe abholen",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Gegengabe abholen",
    },
    dailyMerchant: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Handel",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal mit dem Wanderhändler handeln",
    },
    dailyExpedition: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Handelszug losschicken",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Handelszug losschicken",
    },
    dailySurprise: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Ballonkisten",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Auf der Karte {target} Ballonkisten antippen und öffnen",
    },
    bonus: {
      // 用途：每日任务卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Voller Tag",
      // 用途：每日任务卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Alle {target} Aufgaben des Tages abschließen",
    },
  },
  objective: {
    orderPlan: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Planung",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Produktion für {target} angenommenen Auftrag planen",
    },
    firstChallenge: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Herausforderung",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Herausforderung abschließen",
    },
    firstExpedition: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Handelszug",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Handelszug abschließen",
    },
    merchantTrade: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Handel",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal mit dem Wanderhändler handeln",
    },
    marketSale: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Hochpreis",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal im Lager Waren mit gestiegenem Preis verkaufen",
    },
    firstGift: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Schenken",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Einer beliebigen Figur {target} Geschenk machen",
    },
    firstReturnGift: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Gegengabe",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Gegengabe abholen",
    },
    firstCapsule: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Kapseln",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Einmal mit Zeitkapseln vorspulen",
    },
    firstSurprise: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Ballon",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Auf der Karte {target} Ballonkiste antippen und öffnen",
    },
    firstShopBuild: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Ladenbau",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Laden auf dem Gut bauen",
    },
    firstShopRestock: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Auffüllen",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Einen beliebigen Laden {target} Mal auffüllen",
    },
    firstShopSale: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Ladenverkauf",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Waren über Läden verkaufen",
    },
    firstShopUpgrade: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Ladenausbau",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "In einem Laden bei Lager-Ausbau oder Marketing Stufe {target} erreichen",
    },
    firstHouseBuild: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Erstes Haus",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Haus bauen und platzieren",
    },
    firstHouseSurface: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Innenausbau",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Boden, Wand und Innentür freischalten und anwenden ({target} Arten)",
    },
    firstHouseFurnish: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Möblieren",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} wichtige Alltagsmöbel im Haus platzieren",
    },
    firstHouseComplete: {
      // 用途：支线任务卡标题及大地图任务气泡（气泡约 72px，12px 字）｜上限：全角 6／半角 10
      title: "Neues Heim",
      // 用途：支线卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Alle {target} Einzugsaufgaben abschließen",
    },
    orders10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Aufträge",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Aufträge liefern",
    },
    orders100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Aufträge",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Aufträge liefern",
    },
    orders500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Aufträge",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Aufträge liefern",
    },
    orders2000: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "2000 Aufträge",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Aufträge liefern",
    },
    challenge5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "5 Produktaufgaben",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Herausforderungen für {target} verschiedene Produkte abschließen",
    },
    challenge20: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "20 Produktaufgaben",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Herausforderungen für {target} verschiedene Produkte abschließen",
    },
    challenge50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "50 Produktaufgaben",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Herausforderungen für {target} verschiedene Produkte abschließen",
    },
    expedition1: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Erster Handelszug",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Handelszug abschließen",
    },
    expedition10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Handelszüge",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Handelszüge abschließen",
    },
    expedition50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "50 Handelszüge",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Handelszüge abschließen",
    },
    expedition200: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "200 Handelszüge",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Handelszüge abschließen",
    },
    merchant10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Handelsgeschäfte",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal mit dem Wanderhändler handeln",
    },
    merchant100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Handelsgeschäfte",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal mit dem Wanderhändler handeln",
    },
    merchant500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Handelsgeschäfte",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal mit dem Wanderhändler handeln",
    },
    marketSale10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Verkäufe im Hoch",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal im Lager Waren mit gestiegenem Preis verkaufen",
    },
    marketSale100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Verkäufe im Hoch",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal im Lager Waren mit gestiegenem Preis verkaufen",
    },
    marketSale500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Verkäufe im Hoch",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal im Lager Waren mit gestiegenem Preis verkaufen",
    },
    capsule10k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10K Zeitkapseln",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Zeitkapseln verbrauchen",
    },
    capsule100k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100K Zeitkapseln",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Zeitkapseln verbrauchen",
    },
    capsule1m: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "1M Zeitkapseln",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Zeitkapseln verbrauchen",
    },
    surprise10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Kisten",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Auf der Karte {target} Ballonkisten antippen und öffnen",
    },
    surprise100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Kisten",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Auf der Karte {target} Ballonkisten antippen und öffnen",
    },
    surprise500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Kisten",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Auf der Karte {target} Ballonkisten antippen und öffnen",
    },
    affinityAny5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Sympathiestufe 5",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Mit einer beliebigen Figur Sympathiestufe {target} erreichen",
    },
    affinityAny10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Sympathiestufe 10",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Mit einer beliebigen Figur Sympathiestufe {target} erreichen",
    },
    affinityAll5: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Alle auf Stufe 5",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Mit allen {target} Figuren Sympathiestufe 5 erreichen",
    },
    affinityAll10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Alle auf Stufe 10",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Mit allen {target} Figuren Sympathiestufe 10 erreichen",
    },
    daily7: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "7 volle Tage",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "An {target} Tagen alle Tagesaufgaben abschließen",
    },
    daily30: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "30 volle Tage",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "An {target} Tagen alle Tagesaufgaben abschließen",
    },
    daily100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 volle Tage",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "An {target} Tagen alle Tagesaufgaben abschließen",
    },
    daily365: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "365 volle Tage",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "An {target} Tagen alle Tagesaufgaben abschließen",
    },
    fourSectorProduct: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "Vier Branchen vereint",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Produkt aus Landwirtschaft, Tierhaltung, Fischzucht und Bergbau zugleich herstellen",
    },
    lineExpansion10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Ausbaustufen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Mit den sechs Produktionslinien-Erweiterungen insgesamt {target} Stufen erreichen",
    },
    lineExpansion100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Ausbaustufen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Mit den sechs Produktionslinien-Erweiterungen insgesamt {target} Stufen erreichen",
    },
    lineExpansion300: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "300 Ausbaustufen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Mit den sechs Produktionslinien-Erweiterungen insgesamt {target} Stufen erreichen",
    },
    lineExpansion600: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "600 Ausbaustufen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Mit den sechs Produktionslinien-Erweiterungen insgesamt {target} Stufen erreichen",
    },
    orderPlans10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Planungen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal die Produktion für angenommene Aufträge planen",
    },
    orderPlans100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Planungen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal die Produktion für angenommene Aufträge planen",
    },
    orderPlans500: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "500 Planungen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Mal die Produktion für angenommene Aufträge planen",
    },
    returnGifts10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Gegengaben",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Gegengaben abholen",
    },
    returnGifts100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Gegengaben",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Gegengaben abholen",
    },
    returnGifts365: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "365 Gegengaben",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Gegengaben abholen",
    },
    shopsBuilt4: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "4 Läden",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Läden auf dem Gut bauen",
    },
    shopsBuilt8: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "8 Läden",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "{target} Läden auf dem Gut bauen",
    },
    shopSold100: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100 Ladenverkäufe",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Waren über Läden verkaufen",
    },
    shopSold1k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "1K Ladenverkäufe",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Waren über Läden verkaufen",
    },
    shopSold10k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10K Ladenverkäufe",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Waren über Läden verkaufen",
    },
    shopSold100k: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "100K Ladenverkäufe",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Insgesamt {target} Waren über Läden verkaufen",
    },
    shopUpgrade10: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "10 Ladenstufen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Über alle Läden insgesamt {target} Stufen bei Lager-Ausbau und Marketing erreichen",
    },
    shopUpgrade50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "50 Ladenstufen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Über alle Läden insgesamt {target} Stufen bei Lager-Ausbau und Marketing erreichen",
    },
    shopUpgrade200: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "200 Ladenstufen",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Über alle Läden insgesamt {target} Stufen bei Lager-Ausbau und Marketing erreichen",
    },
    shopTraffic50: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "+50% Verkaufstempo",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Durch Gasthöfe, Parkplätze und Zelte +{target}% Verkaufstempo erreichen",
    },
    shopTraffic150: {
      // 用途：成就卡标题（约 180px，22px 字）｜上限：每行全角 8／半角 14，最多 2 行
      title: "+150% Verkaufstempo",
      // 用途：成就卡条件（约 180px，15px 字）｜上限：多行，每行全角 12／半角 21
      condition: "Durch Gasthöfe, Parkplätze und Zelte +{target}% Verkaufstempo erreichen",
    },
    firstHarvest: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Erste Ernte',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Portionen Weizen einlagern',
    },
    firstFlour: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Mehl mahlen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Portionen Mehl mahlen und einlagern',
    },
    breadRecipe: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Landbrot',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Das Warenrezept für Landbrot freischalten',
    },
    firstBread: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Landbrot backen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Portionen Landbrot backen und einlagern',
    },
    firstOrder: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Erster Auftrag',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Aufträge liefern',
    },
    firstSale: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Erster Verkauf',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Stück im Lager verkaufen oder per Auftrag liefern',
    },
    firstPlot: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Mehr Felder',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} weitere Felder kaufen',
    },
    firstUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Feldausbau',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ein Feld auf Stufe {target} ausbauen',
    },
    firstSeed: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Zuckerrohr',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Zuckerrohrsaat freischalten',
    },
    firstSwitch: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Neue Kultur anbauen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eine andere Pflanze als Weizen auf einem Feld anbauen',
    },
    reserveStock: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Mindestbestand',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Einen Mindestbestand über 0 für einen Artikel festlegen',
    },
    addProcessor: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Mehr Verarbeitungsplätze',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Verarbeitungsplätze besitzen',
    },
    addRefinery: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Mehr Fertigungsplätze',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Fertigungsplätze besitzen',
    },
    stationUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Arbeitsplatz ausbauen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Einen Verarbeitungs- oder Fertigungsplatz auf Stufe {target} ausbauen',
    },
    recipeTrio: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Rezeptsammlung',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Warenrezepte freischalten',
    },
    fieldLevel10: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Feld auf Stufe 10',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ein Feld auf Stufe {target} ausbauen',
    },
    codex20: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Katalog erweitern',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Katalogartikel freischalten',
    },
    livestockIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Erster Stall',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Ställe kaufen',
    },
    collectLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Erster Stallertrag',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} tierische Erzeugnisse produzieren und einlagern',
    },
    buildLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Zweiter Stall',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Ställe kaufen',
    },
    livestockUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Stallausbau',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Einen Stall auf Stufe {target} ausbauen',
    },
    firstLivestockProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tierprodukte verarbeiten',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} tierische Zwischenprodukte herstellen und einlagern',
    },
    fishIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Erster Fischteich',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Fischteiche kaufen',
    },
    collectFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Erster Fisch',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Fische züchten und einlagern',
    },
    buildFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Zweiter Fischteich',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Fischteiche kaufen',
    },
    fishUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Teichausbau',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Einen Fischteich auf Stufe {target} ausbauen',
    },
    firstFishProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Fisch verarbeiten',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Zwischenprodukte aus Fisch herstellen und einlagern',
    },
    miningIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Erstes Bergwerk',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Bergwerke kaufen',
    },
    collectMining: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Erster Bergbauertrag',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Portionen Bergbaurohstoffe abbauen und einlagern',
    },
    buildMine: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Zweites Bergwerk',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Bergwerke kaufen',
    },
    miningUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Bergwerksausbau',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ein Bergwerk auf Stufe {target} ausbauen',
    },
    firstMiningProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Bergbaurohstoffe verarbeiten',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Zwischenprodukte aus dem Bergbau herstellen und einlagern',
    },
    firstMixedProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Kombinierte Ware',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} kombinierte Waren herstellen und einlagern',
    },
    newFarm: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Gutübergabe',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Gutverkäufe abschließen',
    },
    firstTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Dauerhafte Technik',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target} dauerhafte Technikstufen erreichen',
    },
    delegationTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Vertretungsdauer',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Die dauerhafte Technik 「Vertretungsdauer」 auf Stufe {target} ausbauen',
    },
    moreFields: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Weitere Felder',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Derzeit mindestens {target} zusätzliche Felder besitzen',
    },
    farmIncome: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Betriebseinkommen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mit Verkäufen insgesamt {target} Goldmünzen einnehmen',
    },
    recipeCollection: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Fertigungsrezepte',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Warenrezepte freischalten',
    },
    qualityCollection: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count}× forschen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target}-mal forschen',
    },
    milleCrepe: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Südsee-Früchtecrêpetorte',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Stück dieser Ware herstellen und einlagern',
    },
    qualityMaster: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count}× forschen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target}-mal forschen',
    },
    threeSectorGift: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Geschenkbox mit Shiso-Zweifischlasagne in Rinderjus',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Stück dieser Ware herstellen und einlagern',
    },
    collection100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '100 Katalogartikel',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Katalogartikel freischalten',
    },
    collection200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '200 Katalogartikel',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Katalogartikel freischalten',
    },
    collection300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '300 Katalogartikel',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Katalogartikel freischalten',
    },
    collection400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '400 Katalogartikel',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Katalogartikel freischalten',
    },
    collectionTier: {
      // 用途：任务页任务卡片标题，500 种起的图鉴档位共用，{target} 为档位数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{target} Katalogartikel',
      // 用途：任务页任务卡片条件说明，500 种起的图鉴档位共用｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Katalogartikel freischalten',
    },
    quality25: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count}× forschen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target}-mal forschen',
    },
    quality50: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count}× forschen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target}-mal forschen',
    },
    quality200: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count}× forschen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target}-mal forschen',
    },
    quality400: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count}× forschen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target}-mal forschen',
    },
    facilityLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Anlage auf Stufe 50',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ein Feld, einen Stall, einen Fischteich oder ein Bergwerk auf Stufe {target} ausbauen',
    },
    facilityLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Anlage auf Stufe 100',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ein Feld, einen Stall, einen Fischteich oder ein Bergwerk auf Stufe {target} ausbauen',
    },
    facilityLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Anlage auf Stufe 200',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ein Feld, einen Stall, einen Fischteich oder ein Bergwerk auf Stufe {target} ausbauen',
    },
    facilityLevel400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Anlage auf Stufe 400',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ein Feld, einen Stall, einen Fischteich oder ein Bergwerk auf Stufe {target} ausbauen',
    },
    stationLevel10: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Platz auf Stufe 10',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Einen Verarbeitungs- oder Fertigungsplatz auf Stufe {target} ausbauen',
    },
    stationLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Platz auf Stufe 50',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Einen Verarbeitungs- oder Fertigungsplatz auf Stufe {target} ausbauen',
    },
    stationLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Platz auf Stufe 100',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Einen Verarbeitungs- oder Fertigungsplatz auf Stufe {target} ausbauen',
    },
    stationLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Platz auf Stufe 200',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Einen Verarbeitungs- oder Fertigungsplatz auf Stufe {target} ausbauen',
    },
    techLevel25: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '25 Technikstufen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target} dauerhafte Technikstufen erreichen',
    },
    techLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '100 Technikstufen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target} dauerhafte Technikstufen erreichen',
    },
    techLevel300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '300 Technikstufen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target} dauerhafte Technikstufen erreichen',
    },
    techLevel600: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '600 Technikstufen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target} dauerhafte Technikstufen erreichen',
    },
    techLevel900: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '900 Technikstufen',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target} dauerhafte Technikstufen erreichen',
    },
    techLevel1200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Technikmaximum',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt {target} dauerhafte Technikstufen erreichen',
    },
    runs5: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Fünf Gutübergaben',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Gutverkäufe abschließen',
    },
    runs20: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Zwanzig Gutübergaben',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Gutverkäufe abschließen',
    },
    runs50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Fünfzig Gutübergaben',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Gutverkäufe abschließen',
    },
    runs100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Hundert Gutübergaben',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Insgesamt mindestens {target} Gutverkäufe abschließen',
    },
    livestockTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Rindergut',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Fleischrinder freischalten',
    },
    fishTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Störteich',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Störe freischalten',
    },
    miningTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Edelsteinbergwerk',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Rohamethyst freischalten',
    },
    miningProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Verpackte Wolfsbarschfilets auf verzinnter Kupferplatte',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mindestens {target} Stück dieser Ware herstellen und einlagern',
    },
  },
  tech: {
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    cropLines: 'Mehr Felder',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    livestockLines: 'Mehr Ställe',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    fishLines: 'Mehr Fischteiche',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    miningLines: 'Mehr Bergwerke',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorLines: 'Mehr Verarbeitungsplätze',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refineryLines: 'Mehr Fertigungsplätze',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    recipeDiscount: 'Rezeptnotizen',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropBuy: 'Grundstücksverhandlung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropUpgrade: 'Feldumbau',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropYield: 'Ertragreicher Anbau',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropProcessing: 'Schnellere Agrarverarbeitung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropCycle: 'Kürzere Anbauzyklen',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropRefining: 'Spezialisierung auf Agrarwaren',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    appraisal: 'Betriebsbewertung',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorSpeed: 'Schnellere Verarbeitung',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refinerySpeed: 'Schnellere Fertigung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    delegation: 'Vertretungsdauer',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockBuy: 'Stallverhandlung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockUpgrade: 'Stallumbau',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockYield: 'Herdenzucht',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockProcessing: 'Schnellere Tierverarbeitung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockCycle: 'Kürzere Tierzuchtzyklen',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockRefining: 'Spezialisierung auf Tierwaren',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishBuy: 'Teichverhandlung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishUpgrade: 'Teichumbau',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishYield: 'Fischzucht',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishProcessing: 'Schnellere Fischverarbeitung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishCycle: 'Kürzere Fischzuchtzyklen',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishRefining: 'Spezialisierung auf Fischwaren',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningBuy: 'Bergwerksverhandlung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningUpgrade: 'Bergwerksumbau',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningYield: 'Höhere Fördermenge',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningProcessing: 'Schnellere Mineralverarbeitung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningCycle: 'Kürzere Abbauzyklen',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningRefining: 'Spezialisierung auf Bergbauwaren',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    basicResearchRate: 'Forschungspunktefaktor',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketForecast: 'Marktprognose',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketManipulation: 'Marktsteuerung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketPromotion: 'Absatzförderung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    premiumSales: 'Premiumverkauf',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantRestock: 'Handelsplanung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantBargaining: 'Einkaufsverhandlung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderExpansion: 'Handelsausbau',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderNegotiation: 'Kundenverhandlung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderPremium: 'Auftragsprämie',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceMarkup: 'Ladenprämie',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceMarketingDiscount: 'Werbeplanung',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    commerceStorageDiscount: 'Lagerplanung',
  },
  techEffect: {
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    cropLines: 'Dauerhaft mehr Felder',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    livestockLines: 'Dauerhaft mehr Ställe',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    fishLines: 'Dauerhaft mehr Fischteiche',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    miningLines: 'Dauerhaft mehr Bergwerke',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorLines: 'Dauerhaft mehr Verarbeitungsplätze',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refineryLines: 'Dauerhaft mehr Fertigungsplätze',
    // 用途：改良详情弹窗效果行标签，研究解锁新配方的概率（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    unlockChance: 'Chance auf neues Rezept',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    yield: 'Mehr Ertrag',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    appraisalRate: 'Bewertungsfaktor',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    speed: 'Höheres Produktionstempo',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    basicResearchRate: 'Forschungspunktefaktor',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketResets: 'Tägliche Preiswechsel',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketForecast: 'Erste Marktpreise von morgen',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    risingShare: "Anteil steigender Waren",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    maxPriceRate: 'Höchster Preisfaktor',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantRestocks: 'Manuelle Sortimentswechsel pro Tag',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantPriceRate: 'Händlerpreisfaktor',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderCapacity: 'Tages- und Bestandslimit',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderReplacements: 'Auftragswechsel pro Tag',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderRewardRate: 'Vergütungsfaktor neuer Aufträge',
    // 用途：改良详情弹窗效果行标签（商业溢价）｜上限：每行全角 12／半角 21，最多 2 行
    commerceMarkup: 'Extra-Ladenpreisbonus',
    // 用途：改良详情弹窗效果行标签（无效果定义的改良默认值）｜上限：每行全角 12／半角 21，最多 2 行
    costDiscount: 'Kostenrabatt',
    // 用途：改良详情弹窗效果行标签（代管时长）｜上限：每行全角 12／半角 21，最多 2 行
    offlineLimit: 'Offline-Zeitlimit',
  },
  techUnit: {
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    plot: 'Stk.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    site: 'Stk.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    pond: 'Stk.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    mine: 'Stk.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    station: 'Stk.',
    // 用途：改良详情弹窗效果数值后缀（紧接数值）｜上限：全角 2／半角 4
    percent: '%',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    multiplier: '×',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    times: 'Mal',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    orders: 'Aufträge',
    // 用途：代管时长效果单位（研究页按时长格式显示，本词条为单位名）｜上限：全角 2／半角 4
    minutes: 'Min.',
  },
  source: {
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    processor: 'Verarbeitung',
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    refinery: 'Fertigung',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    crop: 'Landwirtschaft',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    livestock: 'Tierhaltung',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    fish: 'Fischzucht',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    mining: 'Bergbau',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    general: 'Allgemein',
    // 用途：仓库、图鉴来源筛选页签「全部」（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    all: 'Alles',
    // 用途：任务分支分类名称（复合商品）｜上限：全角 3／半角 6
    mixed: 'Kombiniert',
    // 用途：任务分支分类名称（经营）｜上限：全角 3／半角 6
    management: 'Verwaltung',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    market: 'Markt',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    merchantTech: 'Wanderhändler',
    // 用途：任务卡产业支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    merchant: "Händler",
    // 用途：任务卡产业支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    managers: "Figuren",
    // 用途：研究页经营改良及任务卡订单支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    orders: 'Aufträge',
    // 用途：研究页经营改良商业分组名称（约 56px，15px 字）｜上限：全角 3／半角 6
    commerce: 'Handel',
    // 用途：任务卡房屋支线分组名（约 56px，15px 字）｜上限：全角 3／半角 6
    '房屋': 'Häuser',
  },
};
