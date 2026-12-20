// 标准德语（de-DE），适用于所有德语用户。
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Willkommen auf dem Gut! Ich bin Lufi von der Aufgabenleitung – schön, dass wir das jetzt zusammen anpacken!',
      'Das hast du schnell raus: anbauen, verarbeiten, Waren fertigen, verkaufen oder liefern – und vom Gold bauen wir aus.',
      'Alles Wichtige hab ich dir ans Brett mit dem Schild 「Aufgaben」 gehängt. Komm, schauen wir doch mal rüber!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Willkommen auf dem Gut, ich bin Vino von der Aufgabenleitung. Bei allem, was ansteht, helfe ich dir gern weiter.',
      'Eigentlich ist das Prinzip ganz einfach: erst anbauen und verarbeiten, dann Waren verkaufen oder liefern und ausbauen.',
      'Die Aufgaben hab ich dir schon ordentlich ans Brett 「Aufgaben」 gehängt. Wirf doch am besten zuerst einen Blick drauf.',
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
      'Mit Knöpfen wie 「Felder öffnen」 landest du direkt dort. Und wenn mal was unklar ist, tipp einfach auf 「？」!',
      'Na los, packen wir doch gleich die erste Aufgabe an!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'So, das ist unsere Aufgabenliste. Ich hab die Einstiegsaufgaben schön der Reihe nach sortiert – jede bringt dir eine Belohnung.',
      'Über Knöpfe wie 「Felder öffnen」 kommst du direkt hin. Falls du mal unsicher bist, tipp einfach auf 「？」 und frag mich.',
      'Fangen wir doch direkt mit der ersten Aufgabe an, ja?',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Damit arbeiten Linien gezielt für deinen Auftrag – einfach annehmen und auf 「Auftragsplan」 tippen!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "So produzieren deine Linien gezielt für diesen Auftrag: einfach annehmen und 「Auftragsplan」 wählen.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Herausforderungen verlangen ganz neue Waren – die zahlen super und bringen beim ersten Mal Zeitkapseln!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hier sind neue Waren gefragt. Das lohnt sich richtig – beim ersten Mal gibt’s sogar Zeitkapseln dazu.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Bei Handelszügen schickst du Lagerware in die Ferne – zurück kommen Goldmünzen und Forschungspunkte!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Du lädst Lagerware auf und schickst sie fort – bei der Rückkehr warten Goldmünzen und Forschungspunkte.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Der Wanderhändler hat echte Schätze und kauft dir auch was ab. Schau doch mal vorbei, sobald er öffnet!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Beim Wanderhändler kannst du Raritäten kaufen und eigene Ware loswerden – probier’s aus, sobald er öffnet.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Die Marktpreise ändern sich ja jeden Tag – verkauf einfach was mit steigendem Preis, dann bleibt mehr hängen!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Die Lagerpreise schwanken täglich. Achte auf steigende Waren – die zu verkaufen lohnt sich am meisten.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Kleine Geschenke heben doch immer die Sympathie! Je besser ihr euch versteht, desto mehr helfen dir alle.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Mit Geschenken steigt die Sympathie. Und je enger der Kontakt, desto stärker unterstützen dich alle im Alltag.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Wer heute beschenkt wird, bringt morgen eine Gegengabe. Gewinnst du bei der Person heute mindestens 300 Sympathiepunkte, gibt’s Zeitkapseln dazu!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Wer heute ein Geschenk bekommt, bringt morgen eine Gegengabe. Steigt die Sympathie der Person heute um mindestens 300 Punkte, sind Zeitkapseln dabei.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Mit Zeitkapseln spulst du gleich eine ganze Anlagenart vor – spart Zeit, und die Ernte landet ganz normal im Lager!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Zeitkapseln beschleunigen alle Anlagen eines Typs auf einmal. Die Erträge landen ganz regulär im Lager.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Über die Karte schweben ab und zu Ballonkisten – tipp sie ruhig an, da stecken nette Kleinigkeiten drin!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ab und an treiben Ballonkisten über die Karte. Tipp sie einfach im Vorbeigehen an – drin wartet ein kleines Geschenk.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Aller Anfang ist auf dem Feld! Holen wir erst mal eine Ladung Weizen rein, damit später genug Material da ist.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fangen wir ganz von vorn an: Ernte zuerst eine Charge Weizen – den brauchen wir später für vieles noch.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mahlst du den Weizen zu Mehl, ist er gleich viel mehr wert! Das ist dein erster echter Schritt in der Verarbeitung.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Als Nächstes mahlen wir Weizen zu Mehl. Durch Verarbeitung steigt der Wert – das ist der erste Schritt.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Aus Mehl lässt sich noch mehr machen! Einmal forschen, dann kennst du das Landbrotrezept und kannst losbacken.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mit Mehl können wir schon Waren herstellen. Forsche einmal für das Landbrotrezept, dann geht’s ans Backen.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ab in die Fertigung und aus Mehl ein Landbrot backen! Hast du die Kette einmal durch, läuft’s wie von selbst.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Back in der Fertigung aus dem Mehl ein Landbrot. Vom Feld bis zur Ware – einmal durchlaufen, und alles sitzt.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Menge und Lohn stehen bei jedem Auftrag fest. Such dir einfach einen passenden aus, liefere komplett und kassier ab!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Übrigens: Menge und Vergütung stehen ab Erstellung fest. Such dir einen guten Auftrag aus und liefere pünktlich ab.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vom Horten allein wird die Kasse ja nicht voll! Verkauf ruhig was – mit Gold laufen Ausbau und Verbesserungen rund.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Erst durch Verkäufe kommen Goldmünzen rein – und genau das Kapital brauchen wir für Ausbau und Verbesserungen.',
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
      female: 'Nur mit Weizen kommen wir ja nicht weit! Forsche noch einmal für Zuckerrohr, dann hast du gleich mehr Auswahl.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bisher haben wir nur Weizen im Angebot. Forsche noch einmal für Zuckerrohr, dann kommt ein neuer Rohstoff dazu.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Zuckerrohr ist da – also schnell ein Feld damit einsäen! Mehr Rohstoffe heißen schließlich auch mehr Waren.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Zuckerrohr ist freigeschaltet, jetzt muss es nur noch aufs Feld. Mit jedem Rohstoff wächst dein Warenangebot.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit einem Mindestbestand lassen Werkstätten deine Reserve in Ruhe – so wird nicht gleich dein ganzer Weizen vermahlen!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Legst du einen Mindestbestand fest, greifen Werkstätten ihn beim Start nicht an. So bleibt immer etwas Weizen übrig.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Verarbeitungsplatz schafft ja nur eine Charge auf einmal. Mit einem zweiten läuft’s gleich doppelt so flüssig!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ein Platz bearbeitet immer nur eine Charge. Mit zwei Plätzen kannst du parallel verarbeiten – das entspannt die Planung.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'In der Fertigung ist’s genauso: Mit einem zweiten Platz laufen zwei Waren parallel und der Nachschub klemmt nicht mehr!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bei der Fertigung gilt dasselbe: Zwei Plätze fertigen zwei Waren gleichzeitig – das bringt ordentlich Tempo rein.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Baust du einen Platz aus, steigen Einsatz und Ertrag zusammen. Denk nur dran: Das gilt erst ab der nächsten Charge!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nach dem Ausbau steigen Materialeinsatz und Ertrag zugleich – allerdings erst ab der nächsten Charge, also behalt’s im Blick.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mit mehr Rezepten musst du nicht immer dasselbe fertigen. Forsche ruhig ab und zu, bis wir drei zusammenhaben!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sammeln wir über die Forschung erst mal drei Warenrezepte. Mehr Auswahl gibt uns bei der Planung deutlich mehr Spielraum.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auf Stufe zehn wirft ein Feld schon richtig ordentlich was ab! Dann atmen Verarbeitung und Fertigung erst mal auf.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bring doch mal ein Feld auf Stufe zehn. Der Ertrag macht einen großen Sprung und entlastet deine Werkstätten spürbar.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Im Katalog landet alles, was du freischaltest. Hast du erst mal zwanzig beisammen, stehen dir so viele Wege offen!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Katalog merkt sich jeden freigeschalteten Artikel. Ab zwanzig Einträgen wird dein Sortiment richtig vielseitig.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Neben den Feldern können wir ja auch Tiere halten! Bau erst mal einen Stall, dann legen wir mit der Tierhaltung los.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Die Tierhaltung eröffnet uns ganz neue Rohstoffe. Lass uns erst mal den ersten Stall bauen, damit es losgehen kann.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Der Stall steht ja schon – jetzt hol dir das erste Erzeugnis rein! Denk dran, es zählt erst, wenn’s im Lager liegt.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Jetzt muss der Stall nur noch anlaufen. Sobald das erste Erzeugnis im Lager ankommt, ist die Aufgabe erledigt.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'In einen Stall passt ja immer nur eine Tierart. Bau einfach noch einen dazu, dann gibt’s gleich mehr tierische Rohstoffe!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Pro Stall lässt sich nur eine Tierart halten. Mit einem zweiten Stall wachsen Menge und Auswahl gleichzeitig.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Beim Stall läuft’s wie beim Feld: höhere Stufe, mehr Ertrag je Charge. Probier doch erst mal Stufe fünf aus!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Genau wie bei Feldern bringt jede Stallstufe mehr Ertrag. Peilen wir doch erst mal ganz entspannt Stufe fünf an.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Roh sind Tierprodukte halb so spannend – verarbeitet bringen sie viel mehr! Stell doch mal eins in der Verarbeitung her.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tierische Rohstoffe bringen verarbeitet deutlich mehr ein. Stell am besten gleich mal ein Zwischenprodukt her.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nicht nur an Land, auch im Wasser wartet fette Beute! Bau einen Fischteich, dann kommt Leben in die Fischzucht.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Auch die Fischzucht ist eine wichtige Rohstoffquelle. Lass uns den ersten Teich anlegen und diesen Zweig starten.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Der Teich ist startklar! Hab ein bisschen Geduld und hol dir den ersten Fisch frisch ins Lager.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Fischteich steht bereit – jetzt heißt es kurz warten, bis der erste Fisch im Lager landet, dann ist’s geschafft.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Gönn dir doch noch einen zweiten Fischteich – dann hast du gleich mehr Ertrag und mehr Fischarten am Start!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mit einem zweiten Fischteich bist du viel flexibler – sowohl beim Ertrag als auch bei den Fischarten.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch beim Fischteich lohnt sich jeder Ausbau! Komm, wir bringen ihn erst mal auf Stufe fünf.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Höhere Teichstufen bringen natürlich auch mehr Ertrag je Charge. Bringen wir ihn erst mal solide auf Stufe fünf.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'In der Verarbeitung wird aus Fisch gleich was viel Wertvolleres! Probier’s doch mal mit einer Portion.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Auch Fischrohstoffe gewinnen durch Verarbeitung an Wert. Stell in der Verarbeitung erst mal eine Portion her.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hey, unter der Erde schlummern echte Schätze! Bau ein Bergwerk, dann hast du auch mineralische Rohstoffe sicher.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Der Bergbau ist unser vierter Rohstoffzweig. Lass uns das erste Bergwerk bauen, dann decken wir auch das ab.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Das Bergwerk steht schon! Jetzt warte einfach, bis die erste Lore Erze sicher im Lager landet.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Das Bergwerk kann loslegen. Sobald der erste Abbau sauber im Lager angekommen ist, haken wir die Aufgabe ab.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Grab dir ruhig noch ein zweites Bergwerk! Dann wachsen Ausbeute und Mineralauswahl gleich mit.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mit einem zweiten Bergwerk lassen sich Ausbeute und Mineralauswahl spürbar ausbauen.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Baust du das Bergwerk aus, holst du jede Charge mehr Erz raus! Fang doch erst mal mit Stufe fünf an.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Je höher die Bergwerksstufe, desto mehr Erz kommt pro Charge raus. Probieren wir erst mal Stufe fünf aus.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Erze müssen erst durch die Verarbeitung, bevor später Waren draus werden. Mach doch gleich mal eine Portion!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Auch Erze müssen erst verarbeitet werden, bevor sie weiterverwendet werden können. Stell in der Verarbeitung eins her.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Such dir in der Fertigung eine Ware mit Material aus mindestens zwei Zweigen und lagere eine Portion ein!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fertige eine kombinierte Ware und lagere sie ein – achte nur darauf, dass die Zutaten aus mindestens zwei Zweigen kommen.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Reicht der Produktionswert, kannst du das Gut gegen Premium-Forschungspunkte übergeben – der nächste Start geht viel fixer!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sobald der Produktionswert reicht, kannst du das Gut verkaufen. Die Premium-Forschungspunkte sichern dauerhafte Verbesserungen.',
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
      female: 'Huch, für einen Stall brauchst du erst eine Tierart! Forsche ein paar Mal – mit Glück wird eine frei, dann geht’s los!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Einen Stall kannst du erst kaufen, wenn eine Tierart erforscht ist. Forsche einfach ein paar Mal – mit Glück klappt’s.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Für einen Fischteich brauchst du erst eine Fischart! Forsche ein paar Mal – wird eine frei, kann die Zucht losgehen!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vor dem ersten Fischteich brauchst du erst eine Fischart aus der Forschung. Probier’s dort ruhig ein paar Mal aus.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Bergwerk gibt’s erst, wenn du ein Mineral kennst! Forsche ein paar Mal – sobald eins frei ist, legen wir los!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Minerale müssen erst erforscht werden, bevor ein Bergwerk kaufbar ist. Forsche dort einfach ein paar Mal nach.',
    },
  },
};
