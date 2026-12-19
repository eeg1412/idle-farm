// 标准德语（de-DE），适用于所有德语用户。
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Willkommen auf dem Gut! Ich bin Lufi von der Aufgabenleitung. Schön, dass du da bist.',
      'Hier baust du Pflanzen an, verarbeitest die Ernte und stellst Waren her. Mit Verkäufen und Aufträgen verdienst du Gold für den Ausbau.',
      'Alles, was ansteht, hängt am Brett mit dem Holzschild 「Aufgaben」. Schau zuerst dort nach!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Willkommen. Ich bin Vino und für die Aufgaben auf dem Gut zuständig.',
      'Der Ablauf lautet: anbauen, verarbeiten, Waren fertigen, verkaufen oder Aufträge liefern und vom Erlös ausbauen.',
      'Die Aufgaben hängen am Brett mit dem Schild 「Aufgaben」. Prüfe sie zuerst dort.',
    ],
  },
  robotIntro: {
    greeting: {
      // 用途：代工机开场白第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Arbeitsroboter Suixu online. Nachtführung wird gestartet.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Arbeitsroboter Hengchi online. Nachtführung wird gestartet.',
    },
    // 用途：代工机开场白第二句起，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Ablauf geladen. Anbauen, verarbeiten, Waren fertigen, verkaufen oder liefern. Erlös in den Ausbau investieren.',
      'Brett 「Aufgaben」 gefunden. Bitte die erste Aufgabe dort abrufen.',
    ],
  },
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Hier stehen deine Aufgaben. Die Einstiegsaufgaben kommen der Reihe nach, mit einer Belohnung für jede.',
      'Schaltflächen wie 「Felder öffnen」 bringen dich direkt hin. Bei Fragen tipp einfach auf 「？」.',
      'Fangen wir mit der ersten Aufgabe an!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Dies ist die Aufgabenliste. Schließe die Einstiegsaufgaben der Reihe nach ab. Für jede gibt es eine Belohnung.',
      'Schaltflächen wie 「Felder öffnen」 führen zum Einsatzort. Bei Fragen tippe auf 「？」.',
      'Beginne mit der ersten Aufgabe.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Der Auftragsplan reserviert Linien für einen Auftrag. Nimm ihn an und tippe auf 「Auftragsplan」.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Linien nur für diesen Auftrag? Nimm ihn an und tippe auf 「Auftragsplan」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Herausforderungen verlangen neue Produkte. Sie zahlen gut und bringen beim ersten Erfolg Zeitkapseln.",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Neue Ware, hoher Lohn. Beim ersten Erfolg einer Herausforderung gibt’s auch Zeitkapseln.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Handelszüge bringen Lagerware in die Ferne und kehren mit Goldmünzen und Forschungspunkten zurück.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Lade Waren für den Fernhandel. Zurück kommen Goldmünzen und Forschungspunkte.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Der Wanderhändler bietet Raritäten und kauft dir Waren ab. Handle mit ihm, sobald er öffnet.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Der Wanderhändler kauft und verkauft. Erfülle die Bedingungen und handle einmal.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Die Lagerpreise ändern sich täglich. Waren mit gestiegenem Preis bringen mehr ein.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Jeden Tag steigen einige Preise. Verkaufe diese Waren für mehr Gewinn.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Geschenke erhöhen die Sympathie. Je höher sie ist, desto mehr hilft dir die Figur.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Schenke etwas für mehr Sympathie. Mehr Sympathie bringt mehr Hilfe.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Am Tag nach dem Geschenk kommt eine Gegengabe. Bei 300 Sympathiepunkten am Schenktag gibt es auch Zeitkapseln.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Morgen kommt die Gegengabe. Erhöhe die Sympathie heute um 300, dann gibt’s auch Zeitkapseln.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Zeitkapseln spulen alle Anlagen eines Typs vor. Die Waren kommen wie immer ins Lager.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Kapseln beschleunigen einen ganzen Anlagentyp. Die Waren landen normal im Lager.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Auf der Karte schweben manchmal Ballonkisten mit kleinen Geschenken vorbei.",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ab und zu fliegen Ballonkisten über die Karte. Da ist was Kleines drin.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Alles beginnt auf dem Feld. Ernte eine Charge Weizen, damit wir etwas zum Verarbeiten haben.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Erste Aufgabe: Ernte eine Charge Weizen als Ausgangsstoff für die weitere Verarbeitung.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Aus Weizen wird Mehl, und schon ist er mehr wert. Das ist der erste Schritt in der Verarbeitung.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Verarbeite Weizen zu Mehl. Die Verarbeitung erhöht den Rohstoffwert. Dies ist der erste Verarbeitungsschritt.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit dem Mehl geht es weiter. Einmal mit Forschungspunkten forschen, dann kennst du das Landbrotrezept und es kann ans Backen gehen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Aus Mehl werden Waren. Einmal mit Forschungspunkten forschen schaltet das Landbrotrezept frei. Die Fertigung folgt danach.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Back in der Fertigung aus Mehl ein Landbrot. Das kannst du gut verkaufen. Danach kennst du den ganzen Ablauf.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fertige aus Mehl ein Landbrot. Damit durchläufst du die ganze Kette vom Rohstoff zur Ware.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Menge und Vergütung stehen schon fest. Such dir einen Auftrag aus, nimm ihn an und liefere die volle Menge.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Menge und Vergütung gelten ab Auftragserstellung. Nimm den Auftrag an und liefere die geforderte Menge.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Erst beim Verkauf wird aus den Waren Gold. Damit finanzierst du Ausbau und Verbesserungen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Verkäufe bringen Goldmünzen. Das ist das Kapital für Ausbau und Verbesserungen.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein weiteres Feld bringt mehr Ernte. Später brauchst du immer mehr Rohstoffe. Am besten sorgst du jetzt schon vor.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein weiteres Feld steigert den Rohstoffertrag. Der Materialbedarf wird weiter wachsen.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auf einem ausgebauten Feld erntest du mehr je Charge. Das lohnt sich genauso wie ein weiteres Feld.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein Feldausbau erhöht den Ertrag je Charge. Das ergänzt den Kauf weiterer Felder.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit Weizen allein kommst du nicht weit. Forsche noch einmal und schalte Zuckerrohr frei, dann hast du einen weiteren Rohstoff.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bisher ist nur Weizen verfügbar. Noch einmal forschen schaltet Zuckerrohr als weiteren Rohstoff frei.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Jetzt ist Zuckerrohr verfügbar. Pflanz es auf einem Feld an. Aus mehr Rohstoffen werden mehr Waren.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Zuckerrohr ist freigeschaltet und muss noch angebaut werden. Die zusätzliche Kultur erweitert das Warenangebot.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Leg einen Mindestbestand fest, dann bleiben die Artikel beim automatischen Start in Verarbeitung und Fertigung im Lager. So wird zum Beispiel aus deinem Weizen nicht alles zu Mehl.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Mindestbestand bleibt beim automatischen Chargenstart in Verarbeitung und Fertigung im Lager. Mit einem Mindestbestand für Weizen wird nur ein Teil gemahlen.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'An jedem Verarbeitungsplatz läuft nur eine Charge. Mit einem weiteren können zwei Chargen gleichzeitig laufen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein Verarbeitungsplatz bearbeitet je eine Charge. Zwei Plätze ermöglichen parallele Verarbeitung.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch in der Fertigung kannst du mit einem weiteren Platz zwei Waren gleichzeitig herstellen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Zwei Fertigungsplätze ermöglichen die gleichzeitige Herstellung zweier Waren.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit dem Ausbau steigen Einsatz und Ertrag. Das merkst du ab der nächsten Charge.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Ausbau erhöht Materialeinsatz und Ertrag ab der nächsten Charge.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit mehreren Rezepten bist du flexibler. Forsche ein paar Mal und sammle nach und nach drei Warenrezepte.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Erforsche insgesamt drei Warenrezepte. Mehr Auswahl vereinfacht die Produktionsplanung.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auf Stufe zehn erntest du je Feldcharge viel mehr. Dann haben Verarbeitung und Fertigung Material im Überfluss.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Baue ein Feld auf Stufe zehn aus. Der höhere Chargenertrag verbessert die Materialversorgung.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Im Katalog stehen deine freigeschalteten Artikel. Sammle zwanzig, dann hast du viel mehr Möglichkeiten.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Katalog zählt freigeschaltete Artikel. Ziel sind zwanzig verschiedene Artikel.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auf dem Gut kannst du auch Tiere halten. Bau dazu erst mal einen Stall.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tierhaltung liefert weitere Rohstoffe. Baue den ersten Stall.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Der Stall steht. Warte, bis sein erstes Erzeugnis im Lager ankommt. Erst dann zählt es.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der erste Stallertrag muss im Lager ankommen.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'In jedem Stall lebt nur eine Tierart. Bau einen zweiten Stall für weitere tierische Rohstoffe.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein Stall beherbergt je eine Tierart. Ein zweiter Stall erweitert Menge und Auswahl.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Beim Stall ist es wie beim Feld: Je höher die Stufe, desto mehr Ertrag. Probier erst mal Stufe fünf.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Höhere Stallstufen erhöhen den Chargenertrag. Ziel ist Stufe fünf.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Verarbeitet sind Tierprodukte mehr wert. Stell in der Verarbeitung ein Zwischenprodukt her.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Verarbeite ein tierisches Rohprodukt zu einem Zwischenprodukt.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch aus dem Wasser lässt sich etwas ernten. Bau einen Fischteich und fang mit der Fischzucht an.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fischzucht liefert weitere Rohstoffe. Baue den ersten Fischteich.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Der Teich ist fertig. Warte, bis der erste Fisch im Lager ankommt.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der erste Fisch aus dem Teich muss im Lager ankommen.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit einem weiteren Fischteich kannst du mehr Fische und mehr Arten züchten.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein zweiter Fischteich erweitert Ertrag und Artenauswahl.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch der Fischteich bringt auf höheren Stufen mehr ein. Versuch es erst mal mit Stufe fünf.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Höhere Teichstufen erhöhen den Chargenertrag. Ziel ist Stufe fünf.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Aus Fisch kannst du in der Verarbeitung etwas Wertvolleres machen. Probier es mit einer Portion.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Verarbeite einen Fischrohstoff zu einem Zwischenprodukt.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Unter der Erde warten Schätze. Bau ein Bergwerk, damit du an mineralische Rohstoffe kommst.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Bergbau ist der vierte Rohstoffzweig. Baue das erste Bergwerk.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Das Bergwerk steht. Warte, bis die erste Ladung aus der Grube im Lager angekommen ist.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der erste Ertrag aus dem Bergwerk muss im Lager ankommen.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bau ein zweites Bergwerk, dann kannst du mehr und verschiedene Mineralien fördern.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein zweites Bergwerk erhöht Ausbeute und Artenauswahl.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein ausgebautes Bergwerk bringt mehr je Charge. Bau es erst mal auf Stufe fünf aus.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Höhere Bergwerksstufen erhöhen die Ausbeute. Ziel ist Stufe fünf.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bevor Erze in Waren landen, müssen sie verarbeitet werden. Stell eine Portion her.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Verarbeite einen Bergbaurohstoff zu einem Zwischenprodukt.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Stell in der Fertigung eine kombinierte Ware her und lagere sie ein. Das Rezept nutzt Material aus mindestens zwei Bereichen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Stelle eine kombinierte Ware in der Fertigung her und lagere sie ein. Das Rezept nutzt Material aus mindestens zwei Bereichen.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit genug Produktionswert kannst du das Gut verkaufen. Dafür gibt es Premium-Forschungspunkte und einen schnelleren Neustart!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ab dem geforderten Produktionswert kannst du das Gut verkaufen. Premium-Forschungspunkte aus dem Verkauf finanzieren dauerhafte Verbesserungen.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit Premium-Forschungspunkten kaufst du Verbesserungen, die auch nach dem Gutverkauf bleiben. Probier eine aus!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Dauerhafte Verbesserungen bleiben über Durchläufe hinweg. Kaufe eine Stufe mit Premium-Forschungspunkten.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch in deiner Abwesenheit läuft das Gut weiter. Baue die Vertretung aus, damit sie länger für dich übernimmt.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Offlineproduktion wird bis zur Dauer der Vertretung angerechnet. Ein Ausbau verlängert diese Dauer.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Stall braucht erst eine Tierart. Forsche ein paar Mal, vielleicht wird eine frei. Dann geht die Zucht los!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tierarten werden erforscht, vorher ist kein Stall kaufbar. Forsche mehrmals, mit Glück wird eine frei.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Fischteich braucht erst eine Fischart. Forsche ein paar Mal, vielleicht wird eine frei. Dann geht die Zucht los!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fischarten werden erforscht, vorher ist kein Fischteich kaufbar. Forsche mehrmals, mit Glück wird eine frei.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Bergwerk braucht erst ein Mineral. Forsche ein paar Mal, vielleicht wird eins frei. Dann geht der Abbau los!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Minerale werden erforscht, vorher ist kein Bergwerk kaufbar. Forsche mehrmals, mit Glück wird eins frei.',
    },
  },
};
