// 标准德语（de-DE），适用于所有德语用户。
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  profileWelcome: {
    // 用途：首次打开庄园资料设定弹窗顶层叠放的欢迎语，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Willkommen bei Idle Manor! Ich bin Lufi von der Aufgabenleitung – schön, dass wir das jetzt zusammen anpacken!',
      'Bevor’s losgeht, trag erst deinen Namen ein und wähl deinen Look im 「Gutsprofil」 vor dir.',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Willkommen bei Idle Manor, ich bin Vino von der Aufgabenleitung. Gemeinsam klären wir, was Vorrang hat.',
      'Bevor wir anfangen, leg bitte erst Namen und Aussehen im 「Gutsprofil」 vor dir fest.',
    ],
  },
  // 新庄园开场的继承询问，只在支持云存档的版本出现，接在 profileWelcome 第一句（代工机为 robotProfileWelcome.greeting）之后。
  // robot 为夜班代工机播报。「同步码」与 cloudSave.code.title 用词一致。
  inherit: {
    // 用途：询问气泡台词下方左键，作为新玩家继续开场（两键并排，每键文字区约 122px，15px 字，单行，超宽等比缩小）｜上限：全角 8／半角 14
    newPlayer: 'Neu hier',
    // 用途：询问气泡台词下方右键，打开同步码输入框（尺寸同左键）｜上限：全角 8／半角 14
    inherit: 'Gut übernehmen',
    ask: {
      // 用途：询问玩家是否已有庄园（女声，头顶气泡，下方有两个按钮，「」内与两个按钮逐字一致）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bist du zum ersten Mal hier? Dann nimm 「Neu hier」! Hast du schon ein Gut, holen wir’s mit 「Gut übernehmen」 her.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bist du zum ersten Mal hier? Dann wähl bitte 「Neu hier」. Hast du schon ein Gut, wähl 「Gut übernehmen」.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Abfrage: Gut bereits vorhanden? Ja: 「Gut übernehmen」. Nein: 「Neu hier」.',
    },
    done: {
      // 用途：继承存档成功、新庄园显示后，确认已经继承（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Schön, dass du wieder da bist! Dein Gut ist heil angekommen, mit allem, was zuletzt in der Cloud war!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Willkommen zurück. Dein Gut ist übernommen. Ich habe den letzten Stand aus der Cloud geprüft, es ist alles da.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Übernahme abgeschlossen. Spielstand aus der Cloud geladen. Willkommen zurück.',
    },
    failed: {
      notFound: {
        // 用途：同步码没有对应的云存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Oje, zu diesem Sync-Code find ich kein Gut. Schau noch mal drüber, vielleicht ist ein Tippfehler drin.',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Zu diesem Sync-Code habe ich kein Gut gefunden. Prüf ihn bitte noch einmal, vielleicht stimmt ein Zeichen nicht.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Kein Gut gefunden. Bitte Sync-Code prüfen.',
      },
      network: {
        // 用途：断网、超时或请求失败，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Ich komm nicht ins Netz und kann dein Gut noch nicht holen. Prüf mal die Verbindung, dann probieren wir’s noch mal!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Die Verbindung steht nicht, darum komme ich nicht an dein Gut. Prüf bitte dein Netz, dann versuchen wir es erneut.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Netzwerkverbindung fehlgeschlagen. Bitte Netzwerk prüfen und erneut versuchen.',
      },
      outdated: {
        // 用途：本机游戏版本低于云端存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Dein Gut stammt aus einer neueren Spielversion, hier läuft noch die alte. Lad kurz die Seite neu, dann holen wir’s!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Dein Gut wurde mit einer neueren Spielversion gespeichert. Lad bitte die Seite neu und versuch es noch einmal.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Spielversion veraltet. Bitte Seite neu laden und erneut versuchen.',
      },
      unavailable: {
        // 用途：云端停用、繁忙或存档无法读取，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Die Cloud rückt dein Gut gerade nicht raus. Nur keine Eile, wir probieren’s nachher noch mal!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Die Cloud kann dein Gut gerade nicht abrufen. Versuchen wir es etwas später noch einmal.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Gut in der Cloud derzeit nicht lesbar. Bitte später erneut versuchen.',
      },
    },
  },
  robotProfileWelcome: {
    greeting: {
      // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nachtroboter Suixu online. Willkommen bei Idle Manor.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nachtroboter Hengchi online. Willkommen bei Idle Manor.',
    },
    // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第二句，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Vor der Einrichtung ist das 「Gutsprofil」 zu erfassen. Bitte zuerst Namen und Aussehen festlegen.',
    ],
  },
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Super, dein Gutsprofil steht! Dann legen wir jetzt richtig los.',
      'Erst säen wir Weizen, mahlen Mehl und backen Brot. Verkauf und Aufträge bringen Gold für neue Felder und den Ausbau.',
      'Siehst du das Brett 「Aufgaben」? Da hab ich alles für uns ausgehängt. Schauen wir mal!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Dein Gutsprofil ist hinterlegt. Kommen wir zur Sache und starten mit dem Gut.',
      'Wir säen Weizen, mahlen in der Verarbeitung Mehl und backen in der Fertigung Brot. Verkauf und Aufträge finanzieren den Ausbau.',
      'Ich hab alles der Reihe nach aufgeschrieben. Schauen wir am Brett 「Aufgaben」 nach.',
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
  // 用途：夜班代工机完成庄园资料录入后的承接开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
  robotPostProfile: [
    'Gutsprofil gespeichert. Ablauf geladen: anbauen, verarbeiten, Waren fertigen, verkaufen oder liefern und Erlöse in den Ausbau investieren.',
    'Brett 「Aufgaben」 gefunden. Bitte die erste Aufgabe dort abrufen.',
  ],
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Schau mal, hier ist deine Aufgabenliste! Mach die Einstiegsaufgaben ganz in Ruhe der Reihe nach – für jede gibt’s was.',
      'Tipp auf der Karte auf 「Felder öffnen」. Wenn du nicht weiterweißt, frag mich über 「？」!',
      'Na los, packen wir doch gleich die erste Aufgabe an!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Hier ist die Liste. Ich hab die Einstiegsaufgaben für dich geordnet. Für jede erledigte Aufgabe bekommst du eine Belohnung.',
      'Mit 「Felder öffnen」 auf der Aufgabenkarte kommst du direkt hin. Bei Fragen tipp auf 「？」.',
      'Gehen wir die Liste durch und fangen mit der ersten Aufgabe an.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Nimm den Auftrag an und prüf den 「Auftragsplan」. Passt er? Dann tipp auf 「Planung bestätigen」!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Öffne nach dem Annehmen den 「Auftragsplan」. Prüf die Linien und wähle dann 「Planung bestätigen」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: 'Lieferst du eine 「Herausforderung」, gibt’s Forschungspunkte und Platinmünzen!',
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: 'Lieferst du eine 「Herausforderung」, bekommst du neben Gold Forschungspunkte und Platinmünzen.',
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Wähl eine Route, lad auf und brich auf! Ist der Zug zurück, tipp auf 「Belohnungen abholen」.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Wähle die Route und lade die Ware. Ist der Handelszug zurück, tipp auf 「Belohnungen abholen」.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Kauf oder verkauf beim Wanderhändler. Beides zählt!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Kauf oder verkauf einmal beim Wanderhändler. Beides zählt.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Schau im Lager nach! Steigt der Preis, lohnt der Verkauf.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Verkauf im Lager unter 「Marktpreise」, 「Steigend」 etwas aus deinem Vorrat.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Erfüll beim Schenken einen Wunsch für mehr Sympathie!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Wähle ein Wunschgeschenk. So steigt die Sympathie schneller.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Schau tags darauf nach der Gegengabe! Ab 300 Sympathiepunkten mehr bei derselben Person am Schenktag winken auch Zeitkapseln!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Schau am nächsten Tag nach der Gegengabe. Steigt die Sympathie der Person am Schenktag um 300 oder mehr, winken Zeitkapseln.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Mit 「Vorspulen」 und Zeitkapseln geht’s für alle Linien einer Art voran!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Wähle eine Art und tipp auf 「Vorspulen」. Zeitkapseln bringen alle Linien dieser Art voran.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tipp auf die Ballonkisten auf der Karte. Darin ist ein Geschenk!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tipp auf eine Ballonkiste auf der Karte. Darin ist ein Geschenk.",
    },
    firstShopBuild: {
      // 用途：支线任务 firstShopBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tipp unter 「Handel」 auf 「Zum Bau」 und setz deinen ersten Laden auf die Karte!",
      // 用途：支线任务 firstShopBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Öffne 「Handel」, tipp bei einem Laden auf 「Zum Bau」 und platziere ihn.",
    },
    firstShopRestock: {
      // 用途：支线任务 firstShopRestock「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Wähl unter 「Handel」 erst 「Laden öffnen」 und dann 「Auffüllen」, dann liegen Waren aus!",
      // 用途：支线任务 firstShopRestock「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Öffne deinen Laden unter 「Handel」 mit 「Laden öffnen」 und nutze 「Auffüllen」.",
    },
    firstShopSale: {
      // 用途：支线任务 firstShopSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Gefüllte Läden verkaufen ganz von allein! Mit Parkplätzen und Gasthöfen geht’s flotter.",
      // 用途：支线任务 firstShopSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Gefüllte Läden verkaufen laufend von selbst. Parkplätze, Gasthöfe und Zelte erhöhen das Tempo.",
    },
    firstShopUpgrade: {
      // 用途：支线任务 firstShopUpgrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Im Laden kannst du mit Platinmünzen 「Lager-Ausbau」 oder 「Marketing」 hochstufen!",
      // 用途：支线任务 firstShopUpgrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Nutze im Laden Platinmünzen, um 「Lager-Ausbau」 oder 「Marketing」 auszubauen.",
    },
    firstHouseBuild: {
      // 用途：支线任务 firstHouseBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Öffne 「Bauen」, wähl 「Häuser」 und stell dein erstes 「Studiohaus」 auf die Karte!",
      // 用途：支线任务 firstHouseBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Öffne unter 「Bauen」 den Reiter 「Häuser」, kauf ein 「Studiohaus」 und platziere es.",
    },
    firstHouseSurface: {
      // 用途：支线任务 firstHouseSurface「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Geh ins Haus, öffne 「Einrichten」 und erneuere 「Böden」, 「Wände」 und 「Türen」!",
      // 用途：支线任务 firstHouseSurface「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Betritt dein Haus, öffne 「Einrichten」 und wende neue 「Böden」, 「Wände」 und 「Türen」 an.",
    },
    firstHouseFurnish: {
      // 用途：支线任务 firstHouseFurnish「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Stell über 「Einrichten」 alle 8 wichtigen Alltagsmöbel ins Haus – dann wird’s richtig gemütlich!",
      // 用途：支线任务 firstHouseFurnish「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Öffne 「Einrichten」 und platziere alle 8 wichtigen Alltagsmöbel im Haus.",
    },
    firstHouseComplete: {
      // 用途：支线任务 firstHouseComplete「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Schließ alle 3 Hausaufgaben ab und hol dir 1.000 Platinmünzen Belohnung!",
      // 用途：支线任务 firstHouseComplete「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Erledige alle 3 Einzugsaufgaben, dann bekommst du 1.000 Platinmünzen als Belohnung.",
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
      male: 'Wähl in der Verarbeitung das Mehlrezept. Aus dem Weizen wird dann Mehl für die Brote in der Fertigung.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mehl haben wir! Lern in 「Forschung」 mit 「Einmal forschen」 das Rezept für Landbrot im Beutel.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fürs Brot brauchen wir das Rezept. Mit 100 Forschungspunkten schaltet 「Einmal forschen」 Landbrot im Beutel frei.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ab zum Backen! Wähl in der Fertigung Landbrot im Beutel. Sobald es im Lager ist, kannst du es verkaufen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle in der Fertigung Landbrot im Beutel. Ist das Brot im Lager, können wir den Auftrag erfüllen.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Schau vor dem Annehmen auf Menge und Lohn. Ware da? Tipp auf 「Liefern」 oder vor dem Annehmen auf 「Jetzt liefern」!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Prüfe erst Menge und Lohn. Ist die Ware da, tipp nach dem Annehmen auf 「Liefern」, vorher auf 「Jetzt liefern」.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Im Lager etwas 「Verkaufen」 oder einen Auftrag liefern – beides zählt und bringt Gold für den Ausbau!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Verkauf etwas im Lager oder liefere einen Auftrag aus. Beides zählt. Mit dem Gold bauen wir aus.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kaufen wir noch ein Feld! Die Verarbeitung braucht bald jede Menge Getreide.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mit einem weiteren Feld können wir mehr anbauen und Material für die Verarbeitung sammeln.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch ein Ausbau hilft! Bringen wir ein Feld auf Stufe 2, dann ernten wir dort jedes Mal mehr.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bau ein Feld auf Stufe 2 aus. Es bringt dir dann bei jeder Ernte mehr ein.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Lust auf Zuckerrohr? Nach dem Rezept für Landbrot im Beutel bekommst du in 「Forschung」 als Nächstes die Samen!',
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
      male: 'Die Werkstätten verarbeiten nur, was über dem 「Mindestbestand」 liegt. So bleibt etwa Weizen übrig.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ein Platz schafft eine Charge. Mit einem zweiten und genug Material können wir zwei Sachen auf einmal verarbeiten!',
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
      female: 'Bring einen Platz in Verarbeitung oder Fertigung auf Stufe 2! Ab der nächsten Charge gibt’s mehr und wir brauchen mehr Material.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bring einen Verarbeitungs- oder Fertigungsplatz auf Stufe 2. Ab der nächsten Charge steigen Ertrag und Verbrauch.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Wozu immer dasselbe machen? Forschen wir weiter, bis wir drei Warenrezepte haben!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Diesmal brauchen wir drei Warenrezepte. Forsche weiter, jedes neue Warenrezept zählt.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bring ein Feld auf Stufe zehn! Mehr Ernte heißt mehr Material für unsere Werkstätten.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bau ein Feld auf Stufe zehn aus. So ernten wir jedes Mal mehr und haben mehr Material für beide Werkstätten.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Jedes neu erforschte Stück kommt in den Katalog. Schaffen wir mit 「Forschung」 zwanzig Einträge?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Im Katalog siehst du alles, was du freigeschaltet hast. Fehlt noch etwas bis zwanzig, geh wieder zu 「Forschung」.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Magst du Tiere halten? Dann kaufen wir zuerst einen Stall!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Kaufen wir einen Stall für die Tiere. So bekommen wir später auch Eier für die Verarbeitung.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tipp im Stall auf 「Zucht beginnen」 und wähl eine Tierart. Mit dem ersten Ertrag im Lager hast du’s geschafft!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle im Stall eine Tierart. Sobald der erste Ertrag im Lager ist, hast du die Aufgabe erledigt.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kauf noch einen Stall! Dann ist Platz für zwei Tierarten.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Pro Stall passt eine Tierart. Mit zwei Ställen züchten wir zwei zugleich.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bring einen Stall auf Stufe fünf! Wie beim Feld gibt’s pro Stufe mehr Ertrag.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Es reicht, einen Stall auf Stufe fünf zu bringen. Wie beim Feld steigt der Ertrag mit jeder Stufe.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Zur Verarbeitung können wir auch Hühnereier bringen und daraus Flüssigei machen!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle in der Verarbeitung ein Tierrezept. Eine Charge reicht, etwa Flüssigei aus Hühnereiern.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Auch im Wasser gibt’s was zu ernten! Kaufen wir einen Fischteich und suchen eine Fischart aus.',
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
      female: 'Ein Teich, eine Fischart. Holen wir einen zweiten Teich, dann können wir zwei Arten zugleich züchten!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Kauf einen zweiten Teich. Dann kannst du für jeden Teich eine eigene Fischart wählen.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bringen wir einen Fischteich auf Stufe fünf! Dann gibt’s dort jedes Mal mehr Fisch.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mit jeder Stufe fängst du mehr Fische pro Charge. Bringen wir einen Teich auf Stufe fünf.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Fisch lässt sich auch verarbeiten! Machen wir in der Verarbeitung Karauschenfarce aus Karauschen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle ein Fischrezept in der Verarbeitung, etwa Karauschenfarce aus Karausche.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kaufen wir ein Bergwerk! Dann holen wir das Erz für die Verarbeitung selbst aus der Erde.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Kaufen wir ein Bergwerk. Wähl ein Mineral, dann können wir abbauen.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tipp im Bergwerk auf 「Abbauen」 und wähl ein Mineral. Warten wir, bis die erste Ladung Erz im Lager ist!',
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
      female: 'Bring ein Bergwerk auf Stufe fünf! Dann holen wir mit jeder Lore mehr Erz hoch.',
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
      female: 'Wähl in der Fertigung ein Rezept mit Zutaten aus mindestens zwei Zweigen. Warte, bis die erste Ware im Lager ist!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wähle in der Fertigung ein Rezept mit Material aus mindestens zwei Zweigen. Eine fertige Ware im Lager genügt.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nach dem Einstieg kannst du dein 「Gut verkaufen」. Schau, was bleibt! Für die Aufgabe zählt auch der Gesamtproduktionswert.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nach dem Einstieg kannst du dein 「Gut verkaufen」. Die Aufgabe zählt Verkäufe und Produktionswert. Prüf Erlös und Neustart.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bau mit Premium-Forschungspunkten eine Verbesserung aus! Sie bleibt dir auch beim Gutverkauf erhalten.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nutze Premium-Forschungspunkte für eine Stufe einer Verbesserung. Die gilt auch auf deinem nächsten Gut.',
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
      female: 'Probier’s öfter in 「Forschung」! Sobald eine Fischart frei ist, kannst du einen Fischteich kaufen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Versuch es in 「Forschung」. Mit einer freien Fischart kannst du einen Teich kaufen.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Versuch’s ein paar Mal in 「Forschung」! Hast du ein Mineral freigeschaltet, kannst du ein Bergwerk kaufen.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Erst mit einem freigeschalteten Mineral kannst du ein Bergwerk kaufen. Versuch es mehrmals in 「Forschung」.',
    },
  },
};
