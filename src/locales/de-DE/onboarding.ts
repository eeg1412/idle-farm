// 标准德语（de-DE），适用于所有德语用户。
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Willkommen auf dem Gut! Ich bin Lufi von der Aufgabenleitung – schön, dass wir das jetzt zusammen anpacken!',
      'Erst Weizen säen, Mehl mahlen, Brot backen! Verkauf und Aufträge bringen Gold für neue Felder und den Ausbau.',
      'Am Brett 「Aufgaben」 steht, was anliegt. Komm, schauen wir zusammen nach!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Willkommen auf dem Gut, ich bin Vino von der Aufgabenleitung. Gemeinsam klären wir, was Vorrang hat.',
      'Wir säen Weizen, mahlen Mehl und backen Brot. Verkauf und Aufträge bringen Gold für neue Anlagen und den Ausbau.',
      'Die Reihenfolge steht schon fest. Schau bitte zuerst am Brett 「Aufgaben」 nach.',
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
      'Schau mal, hier ist deine Aufgabenliste! Mach die Einstiegsaufgaben ganz in Ruhe der Reihe nach – für jede gibt’s was.',
      'Tipp auf der Karte auf 「Felder öffnen」. Wenn du nicht weiterweißt, frag mich über 「？」!',
      'Na los, packen wir doch gleich die erste Aufgabe an!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Hier siehst du die Aufgaben. Die Einstiegsaufgaben sind geordnet und für jede bekommst du eine Belohnung.',
      'Mit 「Felder öffnen」 auf der Aufgabenkarte kommst du direkt hin. Bei Fragen tipp auf 「？」.',
      'Fangen wir doch direkt mit der ersten Aufgabe an, ja?',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Nach dem Annehmen zeigt 「Auftragsplan」 die Verteilung!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Prüf nach Annahme den 「Auftragsplan」, dann tipp auf 「Planung bestätigen」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Die erste 「Herausforderung」 je Ware bringt Zeitkapseln!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Für jede Ware gibt’s bei der ersten Lieferung einer 「Herausforderung」 zusätzlich Zeitkapseln.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Wähl die Route, lad auf und fahr los! Danach 「Belohnungen abholen」!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Wähl die Route und belade den Wagen. Nach der Rückkehr tipp auf 「Belohnungen abholen」.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Kauf oder verkauf beim Wanderhändler. Beides zählt!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ein Handel genügt. Kauf und Verkauf zählen beide.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Die Marktpreise ändern sich ja jeden Tag – verkauf einfach was mit steigendem Preis, dann bleibt mehr hängen!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Öffne 「Marktpreise」 im Lager. Verkauf unter 「Steigend」 etwas aus dem Vorrat.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Schenk jemandem etwas! Ein erfüllter Wunsch bringt mehr Sympathie.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Geschenke fördern die Sympathie. Sieh vor der Wahl nach dem Tageswunsch.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hol die Gegengabe am Folgetag! Steigt die Sympathie der Person am Schenktag um 300 oder mehr, sind vielleicht Zeitkapseln drin!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hol die Gegengabe am Folgetag ab. Stieg die Sympathie der Person am Schenktag um mindestens 300, können Zeitkapseln dabei sein.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tipp auf 「Vorspulen」! Zeitkapseln bringen alle Linien desselben Typs voran.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Wähle einen laufenden Linientyp. 「Vorspulen」 beschleunigt alle Linien dieses Typs mit Zeitkapseln.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Über die Karte schweben ab und zu Ballonkisten – tipp sie ruhig an, da stecken nette Kleinigkeiten drin!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ab und an treiben Ballonkisten über die Karte. Tipp sie einfach im Vorbeigehen an – drin wartet ein kleines Geschenk.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Säen wir Weizen! Die Ernte geht von selbst ins Lager. Daraus mahlen wir Mehl.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Säen wir zuerst Weizen. Liegt die Ernte im Lager, ist die Aufgabe erledigt.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Der Weizen ist da. Mahlen wir in der Verarbeitung Mehl fürs Brot!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähl in der Verarbeitung das Mehlrezept, um Weizen zu Mehl zu mahlen.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mehl haben wir! Lern in 「Forschung」 mit 「Einmal forschen」 das Rezept für Landbrot im Beutel.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Erst das Rezept. Mit 100 Forschungspunkten schaltet 「Einmal forschen」 Landbrot im Beutel frei.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ab zum Backen! Wähl in der Fertigung Landbrot im Beutel. Sobald es im Lager ist, kannst du es verkaufen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle Landbrot im Beutel in der Fertigung. Ist die Charge im Lager, kannst du den Auftrag beliefern.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Prüf Menge und Lohn! Ist alles da, tipp auf 「Liefern」 oder vor dem Annehmen auf 「Jetzt liefern」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Prüf Menge und Lohn. Ist alles da, wähl nach Annahme 「Liefern」, vor Annahme 「Jetzt liefern」.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Im Lager etwas 「Verkaufen」 oder einen Auftrag liefern – beides zählt und bringt Gold für den Ausbau!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Verkauf eines Artikels oder eine Lieferung zählt. Mit dem Gold kannst du ausbauen.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Feld mehr bringt doch gleich viel mehr Ernte! Später brauchen wir dauernd Material – hol dir ruhig jetzt eins dazu.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mit einem weiteren Feld wächst dein Rohstoffertrag. Der Bedarf steigt bald spürbar – da sorgen wir besser früh vor.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Baust du ein Feld aus, wirft jede Charge deutlich mehr ab! Lohnt sich neben neuen Feldern richtig.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein Feldausbau erhöht die Ernte je Charge. Zusammen mit neuen Feldern ist das eine starke Kombination.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Lust auf Zuckerrohr? In 「Forschung」 folgt es auf Landbrot im Beutel!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nach Landbrot im Beutel schaltest du mit 「Einmal forschen」 Zuckerrohr frei.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mal was anderes als Weizen! Auf freiem Feld 「Aussäen」, bei Weizen 「Anbau wechseln」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle etwa Zuckerrohr statt Weizen. Auf freiem Feld 「Aussäen」, sonst 「Anbau wechseln」.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Soll Weizen übrig bleiben? Stell in den Weizendetails den 「Mindestbestand」 ein und tipp auf 「Speichern」!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mit 「Mindestbestand」 verarbeiten wir nur den Überschuss. So bleibt etwa Weizen übrig.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Verarbeitungsplatz schafft ja nur eine Charge auf einmal. Mit einem zweiten läuft’s gleich doppelt so flüssig!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein Platz verarbeitet eine Charge. Mit zwei Plätzen und genug Material laufen zwei gleichzeitig.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein zweiter Fertigungsplatz, und wir machen zwei Waren gleichzeitig!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ergänze einen Fertigungsplatz. Mit genug Material laufen dann zwei Chargen zugleich.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Platz in Verarbeitung oder Fertigung auf Stufe 2 genügt! Plane gleich mehr Material für die nächste Charge ein.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bring einen Verarbeitungs- oder Fertigungsplatz auf Stufe 2. Ab der nächsten Charge steigen Ertrag und Verbrauch.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit mehr Rezepten musst du nicht immer dasselbe fertigen. Forsche ruhig ab und zu, bis wir drei zusammenhaben!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Diesmal brauchen wir drei Warenrezepte. Forsche weiter, jedes neue Warenrezept zählt.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bring ein Feld auf Stufe zehn! Mehr Ernte heißt mehr Material für unsere Werkstätten.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bring doch mal ein Feld auf Stufe zehn. Der Ertrag macht einen großen Sprung und entlastet deine Werkstätten spürbar.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Jedes neu erforschte Stück kommt in den Katalog. Schaffen wir mit 「Forschung」 zwanzig Einträge?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Katalog erfasst Freischaltungen. Fehlen noch welche bis zwanzig, geh erneut zu 「Forschung」.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Neben den Feldern können wir ja auch Tiere halten! Bau erst mal einen Stall, dann legen wir mit der Tierhaltung los.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Die Tierhaltung eröffnet uns ganz neue Rohstoffe. Lass uns erst mal den ersten Stall bauen, damit es losgehen kann.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tipp im Stall auf 「Zucht beginnen」. Sobald der erste Ertrag im Lager ist, hast du’s geschafft!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle im Stall eine Tierart. Der erste Ertrag im Lager schließt die Aufgabe ab.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kauf noch einen Stall! Dann ist Platz für zwei Tierarten.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Pro Stall passt eine Tierart. Mit zwei Ställen züchten wir zwei zugleich.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Beim Stall läuft’s wie beim Feld: höhere Stufe, mehr Ertrag je Charge. Probier doch erst mal Stufe fünf aus!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Genau wie bei Feldern bringt jede Stallstufe mehr Ertrag. Peilen wir doch erst mal ganz entspannt Stufe fünf an.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auf zur Verarbeitung! Aus Hühnerei wird etwa Flüssigei.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähl ein Tierrezept in der Verarbeitung, etwa Flüssigei aus Hühnerei.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nicht nur an Land, auch im Wasser wartet fette Beute! Bau einen Fischteich, dann kommt Leben in die Fischzucht.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Kaufen wir einen Fischteich. Wähl eine Fischart, dann geht’s los.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tipp am Teich auf 「Zucht beginnen」 und wähl eine Fischart! Der Fang kommt von selbst ins Lager.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle im Teich eine Fischart. Mit dem ersten Fang im Lager ist die Aufgabe erledigt.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Noch ein Teich! Dann züchten wir parallel, auch verschiedene Fischarten.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Kauf einen zweiten Teich. Für beide Chargen lässt sich die Fischart getrennt wählen.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch beim Fischteich lohnt sich jeder Ausbau! Komm, wir bringen ihn erst mal auf Stufe fünf.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Höhere Teichstufen bringen natürlich auch mehr Ertrag je Charge. Bringen wir ihn erst mal solide auf Stufe fünf.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Machen wir in der Verarbeitung Karauschenfarce aus Karausche!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle ein Fischrezept in der Verarbeitung, etwa Karauschenfarce aus Karausche.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hey, unter der Erde schlummern echte Schätze! Bau ein Bergwerk, dann hast du auch mineralische Rohstoffe sicher.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Kaufen wir ein Bergwerk. Wähl ein Mineral, dann können wir abbauen.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tipp im Bergwerk auf 「Abbauen」 und wähl ein Mineral. Die erste Lore muss nur noch ins Lager!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle ein Mineral für den Abbau. Mit der ersten Charge im Lager ist die Aufgabe erledigt.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kaufen wir noch ein Bergwerk! Dann laufen zwei Chargen zugleich.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mit einem zweiten Bergwerk kannst du zwei Minerale gleichzeitig abbauen.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Baust du das Bergwerk aus, holst du jede Charge mehr Erz raus! Fang doch erst mal mit Stufe fünf an.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Je höher die Bergwerksstufe, desto mehr Erz kommt pro Charge raus. Probieren wir erst mal Stufe fünf aus.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Erz im Lager? Such in der Verarbeitung ein Erzrezept aus und probier eine Charge!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle in der Verarbeitung ein Erzrezept. Eine Charge des Zwischenprodukts genügt.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Such dir in der Fertigung eine Ware mit Material aus mindestens zwei Zweigen und lagere eine Portion ein!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fertige eine kombinierte Ware und lagere sie ein – achte nur darauf, dass die Zutaten aus mindestens zwei Zweigen kommen.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Prüf den Produktionswert! Nach dem Einstieg kannst du das 「Gut verkaufen」. Schau vorher, was dir bleibt.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Produktionswert und Verkäufe zählen. Nach dem Einstieg kannst du das 「Gut verkaufen」. Prüf Ertrag und Verluste.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dauerhafte Verbesserungen lohnen sich total – die bleiben sogar nach dem Gutverkauf! Such dir doch mal eine aus.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Verbesserungen für Premium-Forschungspunkte bleiben über alle Durchläufe erhalten. Probier doch mal die erste Stufe aus.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch wenn du mal weg bist, läuft das Gut weiter! Bau die Vertretungsdauer aus, dann passen wir noch länger für dich auf.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wenn du offline bist, läuft dein Gut bis zur Vertretungsdauer weiter. Mit einem Ausbau übernehmen wir entsprechend länger.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Probier’s öfter in 「Forschung」! Sobald eine Tierart frei ist, kannst du einen Stall kaufen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Für den Stall brauchen wir eine Tierart. Versuch es mehrmals in 「Forschung」.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Erst eine Fischart, dann der Teich! Probier’s ein paar Mal in 「Forschung」!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Versuch es in 「Forschung」. Mit einer freien Fischart kannst du einen Teich kaufen.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Versuch’s ein paar Mal in 「Forschung」! Hast du ein Mineral freigeschaltet, kannst du ein Bergwerk kaufen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein Bergwerk braucht ein freigeschaltetes Mineral. Versuche es mehrmals in 「Forschung」.',
    },
  },
};
