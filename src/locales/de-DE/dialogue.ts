// 标准德语（de-DE），适用于所有德语用户。
// 台词池为字符串数组，随机选择与「下一句」轮换都按数组下标进行：各语言必须保持每个池的长度与顺序与简体中文一致。
// 气泡上限按 320 逻辑像素竖屏下管理员横幅气泡计算：气泡文字宽约 165px，基准 14px 字；超出 3 行时整体缩小字号。
// 角色名、称号与简介见 managers.js；帮助与引导正文见 help.js。
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Anleitung geladen. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Aufgabenliste geladen. Schließe die Einstiegsaufgaben der Reihe nach ab, um die Belohnungen zu erhalten.',
      'Über 「Felder öffnen」 gelangst du zum Einsatzort. 「？」 öffnet die Aufgabenhilfe.',
      'Startanweisungen bereit. Bitte führe die erste Aufgabe aus.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Gegengabe bereit. Bitte abholen.', 'Gegengabe erkannt. Abholung freigegeben.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Arbeitsroboter Suixu online. Posten besetzt.',
        'Postendaten geladen. Suixu in Bereitschaft.',
        'Nachtbetrieb aktiv. Warte auf deinen nächsten Befehl.',
        'Interaktion aktiv. Aktion angeben.',
        'Nachtdienst aktiv. Aufgabenplanung verfügbar.',
        'Einsatzdaten empfangen. Bitte wähle eine Aufgabe.',
        'Posten bestätigt. Anleitungsmodul bereit.',
        'Suixu antwortet. Hilfsanfrage eingeben.',
        'Eingabe bereit. Befehl erteilen.',
        'Nachtschichtterminal aktiv. Suixu übernimmt die Wache.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Geschenk empfangen. Privatprotokoll aktualisiert. Danke.',
        'Empfängerin bestätigt. Suixu hat das Geschenk erhalten.',
        'Das Gefühlsmodul meldet Freude. Danke für das Geschenk.',
        'Artikel erhalten. Danke für die Aufmerksamkeit.',
        'Geschenk erfasst. Emotionale Reaktion: Freude.',
        'Geschenk bestätigt. Vielen Dank.',
        'Geschenk angenommen. Eintrag in Suixus Gefühlsprotokoll ergänzt.',
        'Suixu bestätigt Empfang. Danke für das Geschenk.',
        'Geschenk erkannt. Empfang bestätigt.',
        'Empfang erfolgt. Persönliches Geschenk erkannt.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wunscheintrag stimmt überein. Wunschartikel erhalten.',
        'Abgleich abgeschlossen. Genau darauf habe ich gewartet. Danke.',
        'Abgleich erfolgt. Tageswunsch erfüllt. Danke.',
        'Abgleich positiv. Ein Wunsch erfüllt.',
        'Heutiger Wunsch erfüllt. Vielen Dank für die Ausführung.',
        'Suche beendet. Artikel der Wunschliste erhalten.',
        'Treffer. Emotionsmodul meldet Freude.',
        'Geschenk entspricht Wunsch. Freude hält an.',
        'Wunschartikel erhalten. Suixu freut sich.',
        'Wunschtreffer. Freude erkannt. Danke.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Gegengabe bereit. Bitte abholen.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Empfang bestätigt. Gegengabe protokolliert.',
      // 用途：穗序在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tageswunsch im Privatprotokoll vermerkt: {item}.',
        'Pflegebericht aktualisiert. Gewünschter Artikel heute: {item}.',
        'Suixu reserviert einen Eintrag auf der Wunschliste: {item}.',
        'Das Gefühlsmodul meldet leise Vorfreude auf: {item}.',
        'Persönlicher Wunsch aktiv. Erwarteter Artikel: {item}.',
      ],
      // 用途：穗序在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Keine Lampe erkannt. Tageslicht reicht noch, vor dem Abend eine anbringen.',
          'Pflegebericht meldet null Lampen. Bis zur Dämmerung genügt das Tageslicht.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Raumhelligkeit niedrig. Schwachlichtmodus aktiv, bitte Licht einschalten.',
          'Keine aktive Beleuchtung am Abend. Nachtoptik für den Raum eingeschaltet.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Raumlicht aktiv. Warmes Leuchten bestätigt, Gefühlsmodul meldet Ruhe.',
          'Beleuchtung brennt stabil. Das Raumklima wirkt am Abend sehr angenehm.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Regen am Fenster erkannt. Die Raumluft bleibt trocken und angenehm.',
          'Draußen regnet es. Pflegebericht bestätigt trockene Innenräume.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Regenmantel dicht geprüft. Suixu setzt den Hofrundgang im Regen fort.',
          'Wasserschutz intakt. Kontrollgang im nassen Garten verläuft planmäßig.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Morgenprüfung abgeschlossen. Sanftes Frühlicht erfüllt das Haus.',
          'Klarer Morgen bestätigt. Suixu ist bereit für die heutige Hauspflege.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Klarer Himmel und frische Luft erkannt. Gute Bedingungen für den Tag.',
          'Helles Tageslicht im Haus. Das Gefühlsmodul vermerkt heitere Ruhe.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Sonnenuntergang erreicht. Abendrundgang und Lichtprüfung stehen bereit.',
          'Klarer Abendhimmel erkannt. Suixu wechselt sanft in den Abenddienst.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Ruhige Nacht im Haus. Leisemodus aktiv, damit die Stille bewahrt bleibt.',
          'Nachtwache drinnen stabil. Alle Raumwerte liegen im ruhigen Bereich.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Glühwürmchen im Hof erkannt. Schrittgeräusch gesenkt, um sie nicht zu stören.',
          'Sanftes Leuchten im Garten. Das Gefühlsmodul verzeichnet stille Freude.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Routinemäßige Hauspflege aktiv. Staub und Unordnung werden entfernt.',
          'Reinigungsdurchgang geprüft. Jede saubere Ecke hebt das Wohlbefinden.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Null Möbel erkannt. Es hallt deutlich, doch jeder Wischweg ist 100 % frei.',
          'Leerer Raum gescannt. Trotz Echo erreicht die Reinigungsquote ein Maximum.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Suixu schläft nicht, doch ohne Bett fehlt menschlichen Gästen ein Ruheplatz.',
          'Bettanzahl: null. Mir reicht Standby, doch müde Besucher brauchen ein Bett.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Keine Toilette erkannt. Suixu braucht keine, für Gäste wird es aber peinlich.',
          'Sanitäranlage fehlt. Der Pflegebericht meldet einen dringenden Wohnmangel.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Suixu lädt am Anschluss, doch ohne Herd und Tisch bleiben Menschen hungrig.',
          'Küche und Esstisch: null. Besucher können sich nicht mit Strom sättigen.',
        ],
      },
      // 用途：合格房屋进入室内时，穗序迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Willkommen zu Hause.',
        'Haus bereit. Willkommen.',
        'Alles optimal. Tritt ein.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Essen fertig. Bitte essen.',
          'Essen serviert. Noch warm.',
          'Kochen fertig. Komm essen.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Tee fertig. Bitte genießen.',
          'Getränk serviert. Ruh aus.',
          'Tee gezogen. Bitte trink.',
        ],
      },
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Gegengabe geprüft. Warte auf Abholung.', 'Gegengabe bereit. Abholung bestätigen.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hengchi online. Einsatzterminal synchronisiert.',
        'Nachtdienst aktiv. Diagnose normal.',
        'Posten bestätigt. Aktion angeben.',
        'Postendaten gelesen. Terminal bereit.',
        'Überwachungskanal verbunden. Bitte Anweisung erteilen.',
        'Selbsttest normal. Postendaten geladen.',
        'Nachtmodus aktiviert. Hengchi im Dienst.',
        'Selbstprüfung abgeschlossen. Der Interaktionskanal bleibt offen.',
        'Besuchssignal empfangen. Bedienfeld bereit.',
        'Nachtterminal online. Warte auf Aktionsanfrage.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Artikel erhalten. Privatgeschenk bestätigt. Danke.',
        'Empfang bestätigt. Diagnose lautet … Freude.',
        'Geschenk erhalten. Persönliche Reaktion: Freude.',
        'Artikel erkannt. Hengchi bestätigt Empfang. Danke.',
        'Herkunft bestätigt. Danke für deine Mühe.',
        'Privatgeschenk erfasst. Danke für die Aufmerksamkeit.',
        'Unerwartete Eingabe erkannt. Bestätigt als Geschenk. Danke.',
        'Abgleich beendet. Geschenk erhalten.',
        'Geschenk empfangen. Danke für die Gabe.',
        'Empfang bestätigt. Danke, dass du es für Hengchi aufgehoben hast.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wunscheintrag gefunden. Danke für das Geschenk.',
        'Wunschartikel geprüft. Danke für die genaue Erkennung.',
        'Volle Übereinstimmung. Meine Prognose zeigt eine erfreuliche Abweichung.',
        'Wunsch stimmt überein. Hengchi bestätigt Empfang.',
        'Wunschartikel eingetroffen. Abgleich beendet.',
        'Der Artikel steht auf meiner Wunschliste. Bestätigt. Danke.',
        'Volltreffer erkannt. Das Gefühlsmodul möchte erneut danken.',
        'Wunschtreffer. Freudige Reaktion erkannt.',
        'Wunschartikel erhalten. Erwartung erfüllt. Danke.',
        'Ein Wunsch erfüllt. Hengchi dankt.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Gegengabe bereit. Abholschnittstelle aktiv.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Abholung bestätigt. Gegengabe archiviert.',
      // 用途：衡尺在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Wunscheintrag kalibriert. Zielartikel heute: {item}.',
        'Gürteltaschenfach reserviert für: {item}.',
        'Hengchis Diagnoseprotokoll führt einen Wunsch: {item}.',
        'Tageswunsch gesetzt. Erwarteter Artikel: {item}.',
        'Privatarchiv wartet auf folgenden Artikel: {item}.',
      ],
      // 用途：衡尺在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Lampenscan: null. Tageslicht-Lux genügen noch, vor Nacht eine montieren.',
          'Keine Leuchte verbaut. Tageslicht reicht jetzt, Nachtbetrieb gefährdet.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Luxwert unter Grenzwert. Schwachlichtsensor aktiv, bitte Licht anschalten.',
          'Dunkelheit im Raum gemessen. Diagnose empfiehlt umgehend Beleuchtung.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Leuchtenleistung stabil. Luxwert optimal, Lichtfarbe angenehm warm.',
          'Abendlicht bestätigt. Diagnose verzeichnet eine erfreuliche Abweichung.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Regen an den Scheiben gemessen. Raumfeuchte bleibt im Sollbereich.',
          'Niederschlag draußen erfasst. Dach und Fenster zeigen null Vibration.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Regenmantel zu 100 % dicht. Hofkontrolle bei Regen läuft planmäßig.',
          'Getriebe im Regen ruhig. Hengchi schließt den Außenrundgang ab.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Morgenselbsttest bestanden. Klarer Himmel und steigende Luxwerte.',
          'Frühkalibrierung beendet. Alle Hauswerte liegen im Normbereich.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Klares Tagwetter gemessen. Luftzug und Licht erfüllen alle Vorgaben.',
          'Keine Wolken erkannt. Optimale Sicht für die Mittagsdiagnose im Haus.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Sonnenuntergang erreicht. Abendkontrolle und Lichtliste sind bereit.',
          'Klarer Abend erfasst. Hengchi kalibriert die Sensoren für die Nachtschicht.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Nachtbetrieb drinnen. Antrieb auf Flüstermodus für ungestörte Ruhe.',
          'Keine Störung im Haus gemessen. Leise Nachtüberwachung läuft stabil.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Biolumineszenz im Hof: Glühwürmchen. Motorgeräusch wird abgesenkt.',
          'Glühwürmchen-Flugbahnen erfasst. Vibration gedämpft, um sie nicht zu stören.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Hauspflege aktiv. Staubmesswert nähert sich planmäßig null.',
          'Wartungsdurchgang bestätigt. Sauberkeitswerte liegen voll im Soll.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Möbelzahl: null. Starkes Echo, doch alle Reinigungswege sind 100 % frei.',
          'Rohbauzustand erfasst. Hoher Hall, aber null Hindernisse beim Fegen.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Null Betten erkannt. Hengchi schläft nie, doch Menschen brauchen Schlaf.',
          'Ruhemöbel fehlt. Diagnose merkt an: Menschliche Gäste können nicht ruhen.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Keine Toilette verzeichnet. Mich stört es nicht, die Wohnwertung sinkt aber.',
          'Sanitärmodul fehlt. Komfortdiagnose meldet akute Verlegenheit für Gäste.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Kein Herd, kein Esstisch. Hengchi nutzt Strom; Menschen brauchen Mahlzeiten.',
          'Küchenmodule: null. Gäste lassen sich leider nicht per Kabel aufladen.',
        ],
      },
      // 用途：合格房屋进入室内时，衡尺迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Willkommen zurück.',
        'Prüfung normal. Tritt ein.',
        'Haus sauber. Bitte herein.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Speise bereit. Zum Tisch.',
          'Temp. optimal. Iss jetzt.',
          'Serviert. Bitte zu Tisch.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Tee fertig. Bitte nehmen.',
          'Temp. ideal. Bitte trinken.',
          'Gebäck bereit. Zu Tisch.',
        ],
      },
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, nicht so eilig! Denk an deine Gegengabe!',
        'Deine Gegengabe ist bereit. Holst du sie gleich ab?',
        'Heute bist du dran! Hol dir deine Gegengabe bei mir ab.',
        'Wenn du fertig bist, denk an deine Gegengabe, ja?',
        'Deine Gegengabe ist fertig. Jetzt fehlst nur noch du!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, zu viel auf einmal? Klären wir, was zuerst dran ist.',
        'Immer langsam! Du hast bestimmt gleich drei Anliegen.',
        'Trink erst mal einen Schluck. Was eilt am meisten?',
        'Überschneiden sich Aufträge, frag ich, was warten kann.',
        'Kennst du das? Das Letzte würd ich gern zuerst machen.',
        'Vorsicht, der Stapel! Den sortier ich sonst ewig neu.',
        'Der Wind schnappte sich zwei Zettel. Was bin ich gerannt!',
        'Neue Pläne? Erzähl mal, wir bringen da Ordnung rein.',
        'Schreib ich in Eile, les ich’s selbst kaum noch!',
        'Noch viel zu tun? Setz dich trotzdem kurz und ruh dich aus.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Ich dachte schon, das wär ein neuer Auftrag!',
        'Ich leg mal den Stift weg … So, danke fürs Geschenk!',
        'Für mich hast du also auch noch Zeit. Danke dir!',
        'Das nehm ich gern! Wieder was fürs Tagebuch.',
        'Danke! Das kommt heute ganz oben auf die Liste.',
        'Äh … was wollt ich sagen? Ach ja, danke dir!',
        'Eine Überraschung! Sonst krieg ich immer nur Zettel.',
        'Das hast du selbst ausgesucht? Ganz lieben Dank!',
        'Du kommst mir zuvor! Ich wollt dir auch was schenken.',
        'Dein Geschenk nehm ich gern an! Setz dich doch zu mir.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau das hab ich mir gewünscht! Du hast es gefunden!',
        'Warte, lass mich das erst mal in Ruhe bestaunen!',
        'Das stand ganz unten auf meiner Liste, für später …',
        'Vor lauter Freude hab ich den ganzen Tagesplan vergessen!',
        'Sogar an meinen kleinen Wunsch denkst du. Danke!',
        'Vor lauter Freude vergess ich fast, Danke zu sagen!',
        'Meine Hände zittern … Ach, schau nicht so hin!',
        'Ich wollt’s noch suchen, da hast du’s schon besorgt!',
        'Das notier ich mir. Da freu ich mich im Alter noch!',
        'Jetzt steht ganz oben, dass ich mich bei dir revanchiere!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Komm, wenn du Zeit hast!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Deine Gegengabe kann ich jetzt von der Liste streichen!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich brauch Luft. Mir flimmern schon die Zettel vor Augen!',
        'Würden Lämmchen Schlange stehen, wär das Zählen leicht!',
        'Ich schau dem Treiben zu. So merk ich, wann am meisten los ist.',
        'Eine Bank am Weg wär schön. Da könnte sich jeder ausruhen.',
        'Ob Leute, die Termine planen, auch mal zu spät kommen?',
        'Lies nicht im Gehen! So bin ich mal gegen einen Baum gelaufen.',
        'Psst, ich hab noch zwei Zettel zum Sortieren in der Tasche.',
        'Ein Spaziergang macht den Kopf frei. So plant sich’s leichter.',
        'Was hab ich wohl als Erstes eingeplant? Verrat ich nicht!',
        'Eine Runde über den Hof und ich weiß, wer gerade viel zu tun hat.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Die Zettel stecken in drei Lagen Ölpapier. So bleiben sie trocken!',
        'Bei Regen wird’s so ruhig. Da sortier ich gern meine Listen.',
        'Pfützen kosten uns Umwege. Planen wir lieber etwas mehr Zeit ein!',
        'Bei Regen geb ich allen mehr Zeit. Wer hetzt, rutscht leicht aus.',
        'Der Regen trommelt, als wollte er meine Listen einfordern!',
        'Kein Schirm dabei? Stell dich ruhig erst mal unter.',
        'Ich überleg schon, was morgen als Erstes dran ist.',
        'Meine Kapuze tropft. Ich muss beim Schreiben den Kopf schief halten!',
        'Für alle, die mir Zettel bringen, leg ich Handtücher bereit.',
        'Warte ruhig, bis es aufhört. Nasse Zettel liest man schlecht!',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Auch bei aller Arbeit wünsch ich mir heute {item}.',
        'Was ganz unten auf meinem Zettel steht? {item}!',
        '{item} – da plane ich gleich mit mehr Schwung!',
        'Ich wünsch mir {item}. Das ist kein Auftrag, ja?',
        'Jetzt bin ich dran! Mein Wunschzettel für heute? {item}!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist bereit. Komm gern vorbei.',
        'Eine kleine Privatsache noch. Holst du deine Gegengabe?',
        'Deine Gegengabe kannst du heute jederzeit bei mir abholen.',
        'Die Gegengabe steht in meinem Plan. Hast du kurz Zeit?',
        'Danke für dein Geschenk. Nimm bitte meine Gegengabe an.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hallo! Bringst du mir einen Auftrag oder kommst du nur so?',
        'Nur noch diese Zeile … So, jetzt hör ich dir zu.',
        'Bei „morgen“ frag ich nach der genauen Uhrzeit.',
        'Die Tinte ist verlaufen. Ich schreib die Seite neu.',
        'Nach drei Kontrollen fiel mir mein Schreibfehler auf.',
        'Bei „das da“ zeig bitte kurz drauf, ja?',
        'Bitte, setz dich. Ich bin nur beim Abrechnen so streng.',
        'Die Tinte geht aus. Hast du einen Stift übrig?',
        'Zum Ende der Liste hin prüfe ich besonders gründlich.',
        'Änderungen prüfe ich doppelt, damit alles zusammenpasst.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Moment, ich klapp eben das Buch zu.',
        'Danke! Soll ich das Datum … Ach, reine Gewohnheit.',
        'Ich hab’s … Ich meine, ganz herzlichen Dank!',
        'Danke! Das notiere ich mir zusammen mit dem Datum.',
        'Das kommt in mein eigenes Heft, nicht ins Kassenbuch.',
        'Wirke ich zu förmlich? Ich freu mich wirklich sehr.',
        'Danke! Den Tag merke ich mir auch ohne Eintrag.',
        'Ach, eine Überraschung! Ich dachte, ein Auftrag ändert sich.',
        'Ich hab’s bekommen. Danke fürs Aussuchen!',
        'Danke, dass du extra kommst. Das merk ich mir!',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ich hab’s im Kopf noch mal geprüft. Genau das wollte ich!',
        'Du … hast dir meinen Wunsch so genau gemerkt?',
        'Ich muss kurz durchatmen … Ja, das ist mein Wunsch!',
        'Ich hab den Wunsch im Heft aus Scheu durchgestrichen.',
        'Mir fehlen selten die Worte … Danke, vielen Dank!',
        'Du weißt so genau, was ich mag. Das macht mich verlegen.',
        'Das stand schon auf der Einkaufsliste. Jetzt streich ich’s!',
        'Wo ist mein Stift? Vor lauter Freude weiß ich’s nicht mehr.',
        'Ich bin sprachlos. Im Stillen danke ich dir immer wieder.',
        'Zur Erinnerung knick ich heute mal die Seitenecke um.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Komm, wenn es dir passt.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt, wo du die Gegengabe hast, bin ich beruhigt.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich notiere das Wetter, am liebsten jeden Wechsel am Tag.',
        'Das Buch bleibt zu. Beim Spazieren will ich den Kopf frei kriegen.',
        'Wie lange braucht man ums Gut? Ich würd gern mal die Zeit stoppen.',
        'Je gerader die Furchen, desto lieber sehe ich mir ein Feld an.',
        'Beim Spazieren die Schritte notieren? Hm … das lass ich mal.',
        'Beim Spazieren gehe ich in Ruhe meinen Tagesplan durch.',
        'Auch an der frischen Luft? Gehen wir ein Stück zusammen?',
        'Ordentlich gestapelte Kisten muss ich einfach zählen.',
        'Ich suche einen flachen Stein zum Sitzen und zum Schreiben.',
        'Hab ich einen Auftrag vergessen? Ach, er steht schon im Buch.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen knöpf ich den Mantel bis ganz oben zu.',
        'Mein Buch trage ich unter dem Mantel. So bleibt es trocken.',
        'Bei Regen verläuft die Tinte. Ich nehme lieber den Bleistift.',
        'Bei Regen ist es glatt. Geh lieber um die Pfützen herum.',
        'Wann hat der Regen angefangen? Ich würde das gern notieren.',
        'Verläuft die Tinte im Regen, kann ich kaum noch abschreiben.',
        'Im Regen versteh ich oft die Uhrzeit schlecht und frag nach.',
        'Ein Schirm hat Stil, aber im Regenmantel hab ich beide Hände frei.',
        'Das Spiegelbild in der Pfütze wackelt. Ich schau trotzdem gern hin.',
        'Auch bei Regen dreh ich meine Runde. Das ist schon Gewohnheit.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Darf ich dich um etwas bitten? Ich wünsche mir {item}.',
        'Hinten in meinem Heft hab ich {item} notiert.',
        'Die Arbeit kann warten. Heute wünsche ich mir {item}.',
        '{item} – könntest du danach Ausschau halten?',
        'Ist das gut lesbar? Ich hab mir {item} notiert.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Bleib bitte kurz. Ich hab eine Gegengabe für dich.',
        'Deine Gegengabe ist bereit. Nimm sie bitte an.',
        'Heute bin ich mit Schenken dran. Komm doch vorbei.',
        'Ich denk noch an dein Geschenk. Jetzt bin ich dran.',
        'Komm doch auf einen Tee und hol deine Gegengabe ab.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Komm bitte herein. Ruh dich ein wenig aus.',
        'Ach, die Schlüssel sind wieder verheddert. Einen Moment.',
        'Unsere Neuen sind fleißig, aber noch ein wenig schüchtern.',
        'Ein Band im Album hilft mir beim Blättern.',
        'Hast du gegessen? In der Küche ist noch warme Suppe.',
        'Wer sich nicht wohlfühlt, dem rate ich zu einer Pause.',
        'Setz dich doch. Der Tee ist gerade frisch aufgebrüht.',
        'Die Tür im Osten klemmt. Ich lass sie bald richten.',
        'Du siehst so froh aus. Ist etwas Schönes passiert?',
        'Magst du Sonne oder Regen lieber? Ich mag Regentage.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Danke, ich nehme es mit beiden Händen an.',
        'Du bist zu gütig. Es gefällt mir wirklich sehr.',
        'Sonst beschenke ich alle. Jetzt bin ich ganz verlegen.',
        'Wie lieb, dass du dir beim Aussuchen solche Mühe gibst.',
        'Danke, ich werde deine Aufmerksamkeit nie vergessen.',
        'Vor Freude fallen mir fast die Schlüssel aus der Hand.',
        'Wie aufmerksam! Davon erzähl ich den anderen.',
        'Das gefällt mir sehr. Du hast ein gutes Auge!',
        'Danke, dass du an mich denkst. Bleib noch zum Tee.',
        'Danke! Nächstes Mal genügt mir dein Besuch.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ach … genau das hab ich mir gewünscht. Danke dir.',
        'Vor lauter Freude hätte ich fast vergessen, dir zu danken.',
        'Wie schön, dass du dir für meinen Wunsch Mühe gibst.',
        'Ich setz mich kurz und schau mir dein Geschenk in Ruhe an.',
        'Wie kann ich dir danken? Ach, jetzt werd ich rot.',
        'Genau wie erhofft … nein, noch viel schöner!',
        'Ich wollte nach der Arbeit selbst etwas aussuchen …',
        'Das kommt ins Tagebuch. So freu ich mich später noch.',
        'Du denkst an meinen Wunsch. Das macht mich verlegen.',
        'Was für ein schöner Tag … Danke von ganzem Herzen.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Hol sie gern bei mir ab.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt meine Gegengabe auf dem Heimweg bitte gut fest.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich schau nach, ob alle gut zurechtkommen oder Hilfe brauchen.',
        'Blumen auf dem Schreibtisch würden beim Blättern so schön duften.',
        'Meine Schlüssel klingeln beim Gehen. Alle hören mich von Weitem.',
        'Ich erinnere alle ans Trinken. Das vergisst man bei der Arbeit.',
        'Ruh dich aus, wenn du müde bist. Sorge auch gut für dich selbst.',
        'Im Album sieht der Hof noch aus wie bei deiner Ankunft.',
        'Wenn ich alle lachen und plaudern höre, bin ich beruhigt.',
        'Gehen wir langsam. Auf dem Gut gibt es so viel zu sehen.',
        'Die Lagertür klemmt. Ich muss daran denken, sie zu ölen.',
        'Wollen wir bei schönem Wetter mal alle zusammen im Hof essen?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Schon als Kind mochte ich Regen. Das Geräusch beruhigt mich.',
        'Am Ärmel ist mein alter Regenmantel etwas undicht. Das geht schon.',
        'Wer nass wird, soll sich bitte erst etwas Trockenes anziehen.',
        'Hörst du den Regen auf dem Lagerdach? Schöner als Musik!',
        'Die Steine sind glatt. Stütz mich … ach, ich stütze dich!',
        'Wer draußen arbeitet, muss bei Regen gut aufpassen.',
        'Bei Regen koche ich gern Ingwersuppe für alle, die nass werden.',
        'Im Regen sieht das Gut aus wie ein frisches Tuschebild im Album.',
        'Regenwasser vom Dach wär doch wunderbar für die Blumen.',
        'Bleib nicht so lange im Regen. Stell dich bitte unter.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Das Laub kehr ich zusammen. Das gibt guten Kompost fürs Feld.',
          'Ein sauberer Hof freut alle, die hier ein und aus gehen.',
          'Ich kehre vom Rand her, damit alle gut vorbeikommen.',
          'Der neue Besen raschelt so schön und liegt gut in der Hand.',
          'Gehst du kurz zur Seite? Deine Schuhe sollen sauber bleiben.',
          'Wenn ich täglich fege, sieht man, wie gut wir den Hof pflegen.',
          'Beim Fegen denke ich oft an meine ersten Tage auf dem Gut.',
          'Alle wollen mir den Besen abnehmen. Dabei fege ich selbst so gern.',
          'Auf sauberen Wegen fühlen sich auch unsere Gäste wohl.',
          'Ich fege hier noch fertig. Dann lade ich dich zum Tee ein.',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Fast ist es mir peinlich … Ich wünsche mir {item}.',
        '{item} – würdest du danach Ausschau halten?',
        'Im Album hab ich mir einen Wunsch notiert … {item}.',
        'Heute denk ich mal an mich. Ich wünsche mir {item}.',
        '{item} – schon eine Sache davon würde mich glücklich machen.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, vergiss heute bloß deine Gegengabe nicht!',
        'Bleib doch kurz! Schau, deine Gegengabe ist bereit!',
        'Na, rate mal, was ich als Gegengabe ausgesucht hab!',
        'Ich kann doch nicht nur nehmen! Komm, das ist für dich.',
        'Die Gegengabe ist fertig! Ob sie dir wohl gefällt?',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Wohin soll ein neuer Weg auf dem Gut führen?',
        'Na, wie genau mess ich wohl mit hundert Schritten?',
        'Was würdest du mit freiem Platz machen? Ich hab da Ideen!',
        'Gestern gab’s beim Nachbarn jede Menge gute Neuigkeiten!',
        'Die Karte rollt sich ein. Hältst du die Ecke fest?',
        'Was hast du gerade Großes vor? Erzähl doch mal!',
        'Ich hab eine tolle Idee! Hör sie dir erst mal an!',
        'Ein Strich auf der Karte! Ich hab mir die Füße wundgelaufen!',
        'Du kommst richtig! Stünde mir ein flotteres Outfit?',
        'Wie wär’s mit Kurven im Weg? Dann sieht man mehr!',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hey, echt für mich? Da sag ich doch gleich ja!',
        'Ha, du denkst an mich und überraschst mich auch noch!',
        'Danke! Allen erzähl ich, wie aufmerksam du bist!',
        'Klasse ausgesucht! Du hast wirklich ein gutes Auge!',
        'Ich wollt dir die Karte zeigen, da kommst du mit Geschenken!',
        'Guter Geschmack! Wir zwei verstehen uns eben!',
        'Extra für mich? Na, dann nehm ich’s mit Vergnügen!',
        'Was für ein Geschenk! Du hast echt ein Händchen dafür!',
        'Danke dir! Nächstes Mal geht die Runde auf mich!',
        'Ha, da vergess ich glatt die Pläne! Danke dir!',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, du denkst an meinen Wunsch! So geht Freundschaft!',
        'Ich wünsch mir das schon ewig. Und du bist so schnell!',
        'Moment, ich schau mal genauer hin … Ja, genau das!',
        'Jetzt hab ich meine schöne Dankesrede vergessen!',
        'Jetzt schuld ich dir was! Schreib’s ruhig an!',
        'Ich wollte selbst was aussuchen. Du warst schneller!',
        'Du hast es echt gefunden? Damit kann ich ja angeben!',
        'Halt, den Augenblick merk ich mir … So, danke dir!',
        'Ich erzähl allen, wie gut du mich kennst! Halt mich nicht auf!',
        'Du kannst besser Geschenke aussuchen. Aber messen kann ich!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Schau dir meine Gegengabe an! Gut ausgesucht, was?',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Na, wie gefällt dir meine Gegengabe? Hab ich’s drauf?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Auch unterwegs? Mir ist beim Gehen was eingefallen!',
        'Felder im Kreis oder in einer Reihe? Ich wär für die Reihe!',
        'Wie wär’s mit einem Sonnendach am Stolleneingang?',
        'Ein Lamm würd mir beim Planen bestimmt zu mehr Wiesen raten!',
        'Seltsam, der Hof ist diesmal drei Schritte länger. Wie kommt’s?',
        'Eine Wolke wie eine Landkarte! Ich hätt sie fast abgezeichnet.',
        'Komm, plaudern wir! Beim Gehen kommen die besten Ideen!',
        'Am Lager würd ich Platz für zwei Wagen nebeneinander lassen.',
        'Ob mit ein paar Bänken mehr Leute spazieren gehen würden?',
        'Sag mal, von wo aus zeichne ich am besten das ganze Gut?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Auch bei Regen schau ich selbst nach, ob die Gräben frei sind!',
        'Mein Regenmantel ist zu groß. Der bläht sich auf wie ein Segel!',
        'Fast wär ich in die Pfütze getreten! Die Pläne sind trocken!',
        'Wie soll ich so messen? Kaum roll ich die Karte aus, ist sie nass!',
        'Im Regen seh ich, wo sich Wasser staut. Da kommt Kies hin!',
        'Wer ist lauter, der Regen oder ich? Sei ehrlich!',
        'Bei Regen könnten wir doch bei Tee die Pläne fürs Gut besprechen!',
        'Wie wär’s mit einer Karte für trockene Füße bei Regen?',
        'Ach, die Kapuze rutscht dauernd. Hilfst du mir kurz?',
        'Nach dem Regen sieht der Hof bestimmt aus wie frisch gemalt!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Mit dem Wind fegen, sag ich dir! Das spart die halbe Kraft!',
          'Beim Fegen merk ich sofort, wenn eine Steinplatte hochsteht.',
          'Ha, beim Fegen kam mir eine Idee. Willst du sie hören?',
          'Kaum hab ich gefegt, soll keiner drüber. Ha, wozu ist der Weg da?',
          'Beim Laubfegen seh ich, woher der Wind weht. Gut für meine Pläne!',
          'Auf gefegtem Boden sieht man die Messlinien besser.',
          'Du willst helfen? Wer fegt schneller und gründlicher?',
          'So einen Hof zu fegen ist anstrengender, als ihn zu zeichnen!',
          'Sammelt sich Laub immer in einer Ecke, ist’s da wohl windstill!',
          'Ich feg das noch fertig, dann zeig ich dir den Plan von gestern!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ehrlich, über {item} würd ich mich riesig freuen!',
        'Na, was wünsch ich mir wohl? {item}!',
        '{item} – was meinst du, wär das was für meine Wunschliste?',
        'Bei dem Gedanken an {item} hätt ich mich fast verzählt!',
        'Hör gut zu! Mein Wunschzettel für heute – {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Halt, warte! Du kriegst doch noch deine Gegengabe!',
        'Komm schnell! Ich will dir endlich die Gegengabe überreichen!',
        'Mein Lämmchen und ich warten! Hol deine Gegengabe ab!',
        'Jetzt bist du dran! Meine Gegengabe nimmst du aber an!',
        'Ich nehm das Lämmchen, du die Gegengabe. Hihi!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du! Schau, wie lieb mein Lamm im Arm liegt!',
        'Sprich leise mit dem Lämmchen, erschreck es nicht.',
        'Ich hör am Määäh, wann mein Lamm Hunger hat!',
        'Hihi, wo klebt wohl das meiste Heu? In meinen Haaren!',
        'Streichle dem Lämmchen ganz sanft über den Rücken!',
        'Wie würdest du zwei gleiche Lämmchen nennen?',
        'Lämmchen knabbern so gern an meiner Schürze!',
        'Lamm oder Kalb? Und sag bloß nicht „beide“!',
        'Wenn das Lämmchen dich anblökt, sagt es Hallo!',
        'Ein Küken ist mir mal entwischt. Ich kam kaum hinterher!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Echt für mich? Damit prahl ich beim Lämmchen!',
        'Danke! Schau, Lämmchen, ein Geschenk extra für mich!',
        'Hihi, sieht man mir an, wie ich mich freu?',
        'Mit Lamm und Geschenk hätt ich gern vier Hände!',
        'Was für eine Überraschung! Wie kamst du denn darauf?',
        'Dein Geschenk hat mich wieder putzmunter gemacht!',
        'Danke! Wenn mein Lamm zulegt, zeig ich’s dir zuerst!',
        'Vor lauter Freude vergess ich fast, Danke zu sagen!',
        'Davon erzähl ich meinem Lämmchen gleich zweimal!',
        'Das nehm ich gern! Was für ein toller Tag!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, seh ich richtig? Genau das hab ich mir gewünscht!',
        'Wie hast du das bloß ausgesucht? Das will ich auch lernen!',
        'Ich muss gleich weinen … Nein, das Lamm schaut zu!',
        'Du hast an meinen Wunsch gedacht? Wie lieb von dir!',
        'Lass mich kurz vor Freude hüpfen … Danke, danke!',
        'Schau, Lämmchen! Mein Wunsch ist wahr geworden!',
        'Darf ich dich drücken? Sonst drück ich das Lamm!',
        'Oh, jetzt lach ich bestimmt noch im Traum!',
        'Schon jetzt geht mein Wunsch in Erfüllung? Danke!',
        'Das ist mein allerliebstes Geschenk dieses Jahr!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist da! Komm ganz schnell!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Und, und? Gefällt dir meine Gegengabe? Sag schon!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'So manches Lamm hab ich nach zwei Schritten schon getragen!',
        'Runden weißen Wolken würd ich gern Hörnchen malen. Hihi!',
        'Willst du alle Namen meiner Lämmchen hören? Das kann dauern!',
        'Wie betteln Fische wohl um Futter? Die blöken doch nicht!',
        'Ein Lamm würd bestimmt den Weg mit dem zartesten Gras nehmen!',
        'Wenn ein Lamm die Hand leckt, kitzelt das so herrlich!',
        'Ich liebe den Duft von Gras! Da will ich mich gleich drin wälzen!',
        'Ein Glücksklee am Lämmchenohr, wär das nicht süß?',
        'Ob das Klappern der Loren die Lämmchen erschreckt?',
        'Kommst du zu den Lämmchen? Ich zeig dir, wie man sie bürstet!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet! Ich würd so gern mit meinem Lamm dem Regen lauschen!',
        'Erkennt mich mein Lämmchen wohl im Regenmantel?',
        'Huch, eine Pfütze! Das spritzt so lustig, gleich noch mal!',
        'Bei Donner halt ich das Lämmchen fest, dann hat es keine Angst.',
        'Hör mal, wie die Tropfen auf der Kapuze trommeln!',
        'Kein Regenmantel? Stell dich schnell unter, sonst wirst du nass!',
        'Nasse Wolle ist so schwer! Lämmchen brauchen einen trockenen Platz.',
        'Gras duftet im Regen ganz anders als in der Sonne. Merkst du’s?',
        'Ob die Lämmchen im Stall auch gern in Pfützen springen würden?',
        'Kommt danach ein Regenbogen? Den zeig ich gleich meinem Lamm!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Essen ist da! Schön langsam, nicht drängeln!',
          'Immer mit der Ruhe, ich streu gleich noch mehr!',
          'Na, zeig nachher mal dein Gesicht! Wieder voller Heu?',
          'Das Kleine kommt nicht durch! Ich streu ihm was an den Rand.',
          'Ich streu schön gleichmäßig, sonst kriegen die Dünnen nichts!',
          'Willst du auch mal? Hand auf und ganz sanft streuen!',
          'Dieses leise Knuspern könnt ich den ganzen Tag hören!',
          'Blökt ein sattes Lamm, sagt es Danke! Ich kann nämlich Schaf!',
          'Schön satt essen, dann werdet ihr groß und stark!',
          'Oh, wenn sie die letzten Krümel von der Hand lecken, kitzelt’s!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '{item} – eine Sache davon wünsch ich mir heute ganz doll!',
        'Mein Lämmchen weiß es schon. Ich wünsch mir {item}!',
        'Für {item} würd ich mich dreimal im Kreis drehen vor Freude!',
        'Jetzt bin ich dran! Ich wünsch mir was davon – {item}!',
        'Psst, mein kleiner Wunsch für heute? {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Wenn du vorbeikommst, hol dir deine Gegengabe ab.',
        'Denk heut dran, deine Gegengabe abzuholen.',
        'Deine Gegengabe wartet noch bei mir. Hol sie dir in Ruhe.',
        'Danke für dein Geschenk. Nun hol mal deine Gegengabe.',
        'Die Gegengabe ist fertig. Ruf einfach kurz.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, komm rein. Im Heu sitzt sich’s weich.',
        'Fressen die Tiere den Trog leer, krieg ich selbst Appetit.',
        'Halt mal das Tor, ja? Das Scharnier ist wieder lose.',
        'Bei Hitze mögen die Tiere Schatten. Ich auch, haha.',
        'Schon gegessen? Magst du eine heiße Ofenkartoffel?',
        'Den Zügel hab ich selbst geflochten. Schön weich, was?',
        'Hörst du, wie die Tiere beim Bürsten wohlig grunzen?',
        'Nur keine Eile. Erzähl in Ruhe, ich hör dir zu.',
        'Bei Regen seh ich auch nachts nach, ob das Dach hält.',
        'Manches Schaf bleibt stur in seiner Ecke sitzen.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Extra für mich? Wär doch nicht nötig gewesen!',
        'Danke! Füttern liegt mir mehr als Geschenke annehmen.',
        'Na, das ist mal was Feines. Danke dir!',
        'Große Worte liegen mir nicht. Ich freu mich aber sehr.',
        'Wenn ich so summe, staunt sogar die alte Kuh!',
        'Schön, wenn wer an einen denkt. Danke dir.',
        'Du gibst so viel für mich aus? Da werd ich ja ganz rot.',
        'Das nehm ich! Nächstes Mal gibt’s Ofenkartoffeln satt.',
        'Das ist was Handfestes, ganz nach meinem Geschmack.',
        'Danke! Nimm dir einen Hocker und ruh dich kurz aus.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Haha, genau mein Ding! Besser geht’s nicht.',
        'Du hast mir wirklich besorgt, was ich wollte!',
        'Du hast dir meinen kleinen Wunsch echt gemerkt!',
        'Ich grinse übers ganze Gesicht. So ein Glück!',
        'Ich wollte gerade zum Markt. Jetzt spar ich mir den Weg.',
        'Beim Füttern summ ich gleich ein Lied vor mich hin!',
        'Auf dich ist Verlass. Das nenn ich Freundschaft!',
        'Da freu ich mich mehr als die Kuh über frisches Gras!',
        'Ich bin kein Redner, aber mir ist richtig wohl ums Herz.',
        'Ich wünsch mir das schon ewig. Und jetzt hab ich’s! Danke.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Komm heut in Ruhe deine Gegengabe holen.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du die Gegengabe fest im Griff? Pass auf den Weg auf.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich spazier gern gemütlich in der Sonne. Du auch?',
        'Ich schlender übern Hof, so langsam wie mit dem Vieh, haha.',
        'Satt im Gras liegen, die Schafe haben’s besser als ich!',
        'Im Schatten Zügel flechten, da ist der halbe Tag schnell rum.',
        'Immer langsam. So haben wir Zeit zum Plaudern.',
        'Runde Steinchen halten mir das Seil beim Flechten fest.',
        'Ich schneid zartes Gras. Harte Halme mögen die Tiere nicht.',
        'Heuduft macht mir gleich Lust auf ein Nickerchen.',
        'Beim ersten Rattern der Lore spitzen die Tiere die Ohren.',
        'Müde vom Gehen? Ruh dich doch mal ein bisschen aus.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ich sorg dafür, dass die Tiere auch im Regen trocken stehen.',
        'Der Mantel spannt. Letztes Jahr kam ich auch damit zurecht.',
        'Regen hat sein Gutes. Wenn der Boden trinkt, sprießt das Gras.',
        'Die Ziegel hab ich neulich geflickt. Jetzt hält das Dach.',
        'Auch im Regen unterwegs? Haha, wir zwei denken wohl gleich.',
        'Geh langsam durch den Schlamm. So ein Sturz tut weh.',
        'Der Regen macht mich müde. Ich leg mich gleich ins Heu.',
        'Bei Regen sorg ich für trockene Streu. Bequem soll’s sein.',
        'Im Stall back ich dir eine Kartoffel zum Händewärmen.',
        'Ich schau gern zu, wie die Tropfen in den Pfützen Kreise ziehen.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Futter gibt’s! Langsam, es reicht für alle.',
          'Die Handvoll werf ich weiter, für die am Rand.',
          'Das Knirschen beim Kauen hör ich gern. Das beruhigt.',
          'Beim Füttern seh ich, ob eins weniger frisst. Da pass ich auf.',
          'Mancher Vielfraß will mit rundem Bauch noch einen Bissen.',
          'Willst du auch mal streuen? Ganz locker aus dem Handgelenk.',
          'Wenn ich sie so fressen seh, krieg ich selber Hunger, haha!',
          'Nur nicht drängeln. Es kriegt doch jeder was!',
          'Nach dem Fressen dürfen sie schön gemütlich ruhen.',
          'Ich streu mit dem Wind, sonst krieg ich das Heu in die Augen.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '{item} … Ich dacht grad, wie schön was davon wär.',
        'Halt doch unterwegs mal Ausschau nach {item}.',
        '{item} … Da freu ich mich schon beim Gedanken dran.',
        'Beim Flechten hab ich glatt von {item} geträumt.',
        'Soll ich dir was sagen? Ich hätt gern {item}.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist bereit. Hol sie heute noch ab.',
        'Hol deine Gegengabe ab. Reden wir dann über Blumen?',
        'Jetzt schenk ich dir etwas. Ob es dir wohl gefällt?',
        'Deine Gegengabe wartet hier. Komm heute gern vorbei.',
        'Die Gegengabe hab ich lange ausgesucht. Schau mal.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pass am Feldrand auf die zarten Triebe auf.',
        'Das Blatt war gestern noch eingerollt. Jetzt ist es offen.',
        'Im Morgentau werden die Schuhe auf dem Feld leicht nass.',
        'Wächst eine Reihe langsam, fühl ich, ob die Erde trocken ist.',
        'Bei gelben Blattspitzen schau ich genauer hin.',
        'Ich seh gern, wie sich Keimlinge zur Sonne strecken.',
        'Hast du mal die erste weiße Wurzel am Samen gesehen?',
        'Fehlen Stückchen am Blattrand, such ich nach Käfern.',
        'Ich zähl zweimal, damit ich keinen Keimling überseh.',
        'Magst du das Rascheln, wenn Wind durchs Korn streicht?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Moment, ich hab noch Erde an den Händen.',
        'Danke … Ich liebe solche Überraschungen.',
        'Erst wasch ich die Hände, dann schau ich’s in Ruhe an.',
        'Das ist so schön, wie plötzlich eine Blüte zu entdecken.',
        'Danke. Wie schön, dass du an mich denkst.',
        'Das gefällt mir sehr. Hast du lange überlegt?',
        'Danke, daran werd ich mich noch lange freuen.',
        'Ach … vor Freude fehlen mir die Worte. Danke dir.',
        'Ich dachte, es wird ein stiller Tag. Was für eine Freude!',
        'Du nimmst dir Zeit für mich. Das tut so gut.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist es … Ich hab’s gleich erkannt. Wie schön.',
        'Sogar diesen kleinen Wunsch erfüllst du mir …',
        'Lass mich näher schauen … Ja, das ist es wirklich!',
        'Beim Gedanken daran musste ich oft heimlich lächeln.',
        'Wie kann ich dir danken? Mir kommen fast die Tränen.',
        'So warm fühlt sich also ein erfüllter Wunsch an.',
        'Ich freu mich wie über einen Samen, der endlich keimt.',
        'Danke! Das ist mein schönster Tag in dieser Saison.',
        'Ich wollte selbst danach suchen, sobald ich Zeit hab …',
        'So ein schönes Geschenk. Mein Herz klopft ganz schnell.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Komm heute noch vorbei.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ich hoffe, meine Gegengabe gefällt dir auch.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Am Feldrand bleib ich gern stehen und suche nach neuen Trieben.',
        'Wind raschelt in Ähren ganz anders als in Blättern. Hörst du’s?',
        'Ich mag die vielen Farben der Erde, mal dunkler, mal heller.',
        'Ein Marienkäfer saß auf meinem Ärmel. Ich ließ ihn einfach sitzen.',
        'Bei dünnen Wolken liegt das Licht wie Seide auf den Blättern.',
        'Von Nahem sieht Moos wie ein Wald aus. Ich schau so gern hin.',
        'Gehen wir langsam. Vielleicht blüht ja etwas am Wegrand.',
        'Ich schau gern unter die Blätter. Dort finde ich oft Insekteneier.',
        'Was würdest du am liebsten auf ein freies Stück Erde pflanzen?',
        'Magst du diese ruhigen Spaziergänge über den Hof auch so gern?',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Wenn der Regen tief einsickert, trinken sich die Keimlinge satt.',
        'Die Kapuze rutscht mir ins Gesicht. Ich seh kaum noch das Feld.',
        'Hör mal, wie anders die Tropfen auf Blättern und Erde klingen.',
        'In Senken staut sich leicht Wasser. Da sorg ich mich um die Wurzeln.',
        'Nach kräftigem Regen freu ich mich immer auf die ersten Triebe.',
        'Ach, nasse Schuhe … Aber die Erde hat auch schön Wasser bekommen.',
        'Bei Regen kommen manchmal Würmer raus. Tritt ganz vorsichtig auf.',
        'Feiner Regen sickert langsam bis zu den Wurzeln.',
        'Ich liebe das leuchtende Grün frisch gewaschener Blätter.',
        'Wenn’s regnet, duftet das Feld wie frisch gelockerte Erde.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Ich gieße sachte an den Wurzeln, damit die Blätter trocken bleiben.',
          'Ich neige die Kanne ein wenig. So saugt die Erde das Wasser auf.',
          'Ich fühl erst die Erde. Trockene Stellen brauchen mehr Pflege.',
          'Ich seh gern, wie sich welke Blätter nach dem Gießen aufrichten.',
          'Wie weit die Kanne reicht? Das hängt von der Feuchte der Erde ab.',
          'Die Kanne gluckert, als würde sie mit den Pflänzchen reden.',
          'Um das Wasser versickern zu hören, muss ich mich tief bücken.',
          'Welke Blätter? Ich gieße erst, wenn die Erde trocken ist.',
          'Willst du auch mal? Halt die Tülle tief, das schont die Keimlinge.',
          'Beim Gießen seh ich gern zu, wie die Erde langsam dunkler wird.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '{item} … etwas davon wär heute schön.',
        'Am Feldrand hab ich überlegt … Ich hätt gern {item}.',
        '{item} – das wär wie die erste Blüte nach langem Warten.',
        'Lach nicht, ich denk schon seit Tagen an {item}.',
        'Die Pflänzchen warten auf Regen. Und ich warte auf {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist fertig. Hol sie heut noch ab.',
        'Ich hab dir was zurückgelegt. Denk heut dran, ja?',
        'Hol die Gegengabe gleich, das spart dir einen Weg.',
        'Immer nur nehmen geht nicht! Hier, meine Gegengabe.',
        'Die Gegengabe ist fertig. Komm, wenn’s passt.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tritt bloß nicht auf die jungen Triebe. Wär schade drum!',
        'Der Stiel ist lose. Ich wickel zweimal Schnur drum.',
        'Mir fiel mal Saat in den Graben. Ich hab ewig gesammelt!',
        'Ein neuer Korb? Geflickt hält der alte noch drei Jahre!',
        'Geht eine Naht am Ärmel auf, näh ich sie gleich zu.',
        'Mein Saatgut vom Vorjahr ist kräftiger als gekauftes!',
        'Setz dich. Was liegt an? Plaudern geht auch.',
        'Alte Lappen wasch ich. Damit putz ich die Hacke.',
        'Ich lager Saat im Haus. Das spart die Rennerei bei Regen.',
        'Kein Krümel geht verloren! Getreide macht viel Arbeit.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Extra für mich? Das war hoffentlich nicht teuer. Danke!',
        'Ach, du denkst an mich. Vielen Dank!',
        'Ich schätz alles, aber dein Geschenk ganz besonders.',
        'Was du aussuchst, verschwende ich doch nicht.',
        'Ich vergeude kein Korn, erst recht nicht dein Geschenk!',
        'So viel Mühe für mich … Ach, ich freu mich ja!',
        'Das ist mal ein gutes Geschenk! Das nehm ich gern.',
        'Danke! Ich red nicht viel, aber ich weiß das zu schätzen.',
        'Du wählst besser, als ich’s auf dem Markt könnte!',
        'Danke! Wenn du Saat suchst, helf ich dir beim Wählen.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Auf dem Markt war’s mir jedes Mal zu teuer!',
        'Genau das wollt ich! Hat sich das Warten gelohnt!',
        'Hm … echt gut! Danke, das vergess ich dir nicht.',
        'Ich rechne noch im Kopf, da bringst du’s mir schon!',
        'Hat’s viel gekostet? Gib bloß nicht zu viel aus.',
        'Ich denk ans Sparen und du an meinen Wunsch!',
        'Ich hab tagelang überlegt und mir’s verkniffen. Danke!',
        'Hehe, ganz ehrlich, ich freu mich heute richtig!',
        'Endlich muss ich nicht mehr dran denken. Danke!',
        'So ein Geschenk lass ich bestimmt nicht verkommen!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bei mir. Hol sie dir ab!',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Verlier meine Gegengabe bloß nicht auf dem Heimweg!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich schau beim Gehen runter. Da könnte ja ein Korn liegen.',
        'Ganze Ziegel leg ich untern Korb, mit Bruch flick ich den Weg.',
        'Schafmist werf ich nicht weg. Das gibt prima Dünger.',
        'Wasserpflanzen aus dem Teich kompostieren spart Dünger!',
        'Mit Sonne und etwas Wind trocknet Saat fast von selbst.',
        'Wirf kurze Stricke nicht weg! Die taugen noch fürs Zaunbinden.',
        'Mit Kies flickt man Wege. Wer fegt denn den in den Graben?',
        'Wo passt wohl noch eine Furche hin? Das überleg ich die ganze Zeit.',
        'Ich bind lose Schnürsenkel gleich zu! Neue kosten Geld.',
        'An sonnigen Tagen trockne ich Saat auf alten Matten.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Gut, dass es regnet! Das spart mir das Wasserschleppen.',
        'Mein Regenmantel war mal ein Sack. Hässlich, aber dicht!',
        'Saat darf nicht feucht werden. Die Säcke gehören nach drinnen.',
        'Eimer unterm Dachrand sparen mir morgen Brunnenwasser fürs Gemüse.',
        'Bei Regen kann ich nicht aufs Feld? Dann flick ich die Hacken.',
        'Regnet’s genug, spar ich mir das Wasserschleppen.',
        'Meide die Pfützen. Schuhe putzen kostet Wasser!',
        'Hoffentlich sind die Gräben frei. Wär schade um die Keimlinge!',
        'Ohne Mantel? Nimm ein Stück Wachstuch, ehe du durchnässt bist.',
        'Klebt die feuchte Erde nicht mehr, hackt sich’s leicht.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Ich gieß genau an die Wurzeln. Kein Tropfen geht verloren.',
          'Brunnenwasser kostet nichts. Sparen muss man’s trotzdem.',
          'Wird die Erde dunkel, hör ich auf. Der Rest braucht auch Wasser!',
          'Zu viel Wasser lässt Wurzeln faulen, zu wenig bringt nichts.',
          'Die alte Kanne hab ich mit Bienenwachs geflickt. Die hält!',
          'Geh etwas zur Seite, sonst werden dir Schuhe und Socken nass!',
          'Ich gieß die Randreihe gleich mit. Das spart mir einen Weg!',
          'Die Triebe sind kräftig! Da hat sich die Gießerei gelohnt.',
          'Ach, da hab ich ein paar Tropfen verschüttet! Schade drum.',
          'Ist die Kanne leer, können wir uns hinsetzen und verschnaufen.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ehrlich, heut hätt ich gern {item}.',
        '{item} – ich denk dauernd dran, aber das Geld reut mich.',
        'Hältst du unterwegs mal Ausschau nach {item}?',
        '{item} – ich hab’s mir gründlich überlegt.',
        '{item} – hast du davon was übrig für mich?',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '… Hol deine Gegengabe ruhig ab.',
        'Hm … ich hab eine Gegengabe für dich.',
        'Deine Gegengabe ist fertig. Denk heute dran.',
        '… Nimm meine Gegengabe bitte an.',
        'Ich warte hier mit deiner Gegengabe.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '… Hm, da bist du ja.',
        '… Ich prüfe die Lampe, bevor ich in den Stollen gehe.',
        'Nach dem Rundgang im Stollen bin ich beruhigt.',
        '… Schön, dich zu sehen.',
        'Manchmal hör ich leise Wasser im Fels.',
        'Mach den Helmriemen gut fest.',
        '… Manchmal hör ich sogar die Steine ganz leise klingen.',
        'Setz dich, wenn du müde bist. Es eilt nicht.',
        '… Mit neuem Docht leuchtet die Lampe heller.',
        'Gegen den Staub kannst du mein Tuch nehmen.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '… Für mich? Danke dir.',
        '… Danke, das mag ich gern.',
        'Ich nehm’s gern. Danke.',
        '… Schön, dass du an mich denkst.',
        '… Das werde ich nicht vergessen.',
        '… Deine Wahl gefällt mir.',
        'Danke … Ich freu mich wirklich.',
        '… Ich pass gut drauf auf.',
        'Mir wird ganz warm. Danke.',
        'Danke. Nächstes Mal zeig ich dir die Leuchtkristalle.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… Du hast es wirklich gefunden.',
        'Genau daran hab ich gedacht …',
        '… Du hast dir meinen Wunsch gemerkt. Danke.',
        'Schon so lange wollte ich das … Wie schön.',
        '… Lass mich das noch etwas ansehen.',
        'Danke … Ich mag dein Geschenk sehr.',
        'Ich schau noch mal … Ja, genau das wollte ich.',
        '… Das gefällt mir noch besser als gedacht.',
        'Mir fehlen vor Freude die Worte … Danke.',
        '… An diese Freude denk ich noch lange.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '… Die Gegengabe ist bereit. Hol sie dir.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '… Ich hatte Sorge, meine Gegengabe gefällt dir nicht.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '… Ich mag die Wärme der Sonne.',
        'Vor dem Stollen spür ich gern den Wind im Gesicht.',
        '… Läuft die Lore gleichmäßig, bin ich beruhigt.',
        'Die Wellen in der Ferne klingen fast wie das Echo im Stollen.',
        'Ich mag’s, wenn Lämmchen den Kopf schief legen.',
        '… Ein ruhiger Spaziergang tut mir gut.',
        'Wenn ich ins Helle komme, blinzle ich erst mal.',
        'Ich mag’s, wie die Wolken im Wasser hin und her schwanken.',
        'Gehst du auch spazieren? … Gehen wir ein Stück zusammen.',
        '… Gras ist weicher als Stein. Das tut den Füßen gut.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '… Ich hör den Regen ganz deutlich.',
        'Von meiner Kapuze tropft es immerzu.',
        'Hoffentlich staut sich kein Wasser am Eingang.',
        '… Der Regen klingt schön. Ich hör noch ein wenig zu.',
        'Die Steine sind glatt. Geh bitte langsam.',
        'Die Lampe hat eine Haube. So bleibt sie trocken.',
        '… Es beruhigt mich, wie der Regen den Hang hinabläuft.',
        '… Ohne Mantel stell dich lieber unter.',
        'Trockne deine Sohlen ab, bevor du in den Stollen gehst.',
        '… Ich bin in eine Pfütze getreten. Das ist kühl.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… {item}. Etwas davon wär schön.',
        'In letzter Zeit wünsche ich mir {item}.',
        '… Über {item} würde ich mich heute freuen.',
        '… Beim Lampenlicht hab ich an {item} gedacht.',
        '… Hältst du mal Ausschau nach {item}?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist fertig. Denk heute daran.',
        'Ich hab eine Gegengabe für dich. Komm gern vorbei.',
        'Deine Gegengabe ist bereit. Hol sie heute ab.',
        'Jetzt bin ich dran. Ich geb dir die Gegengabe gern selbst.',
        'Denk bitte dran, deine Gegengabe wartet noch.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Setz den Helm fest auf, bevor du in den Stollen gehst.',
        'Bei Wassereinbruch sperre ich den Stollen. Bleib draußen.',
        'Ich prüfe das Öl, bevor die Lampe schwächer wird.',
        'Leg Werkzeug zurück, dann findet es jeder.',
        'Lockere Schienenstöße reparieren wir vor der Fahrt.',
        'Bei Zugluft bleib nicht lange am Eingang stehen.',
        'Was eine Lore bringt, wissen wir erst nach dem Wiegen.',
        'Auch ich ruh mich nach der Runde aus. Setz dich.',
        'Schläfst du gut? Wenn du müde bist, ruh dich aus.',
        'Hat das Lampenglas einen Riss, muss es raus.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Danke. Ich häng erst die Lampe sicher auf.',
        'Gut ausgesucht. Ich nehm’s gern, danke.',
        'Danke! Jetzt geh ich gleich mit mehr Schwung.',
        'Damit hab ich nicht gerechnet … Danke dir.',
        'Danke, ich weiß deine Geste zu schätzen.',
        'Gib nicht so viel aus. Aber mir gefällt’s wirklich.',
        'Danke für die Überraschung. Ich nehm’s gern.',
        'Das passt zu mir. Du hast ein gutes Auge.',
        'Danke! Beim nächsten Abstieg begleite ich dich.',
        'Unter Tage tut’s gut, wenn jemand an mich denkt. Danke.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau mein Wunsch. Danke für deine Mühe.',
        'Genau darauf hab ich gehofft. Jetzt bin ich zufrieden.',
        'Lass mich Luft holen … Das freut mich wirklich.',
        'Ich lächle selten so. Heute kann ich nicht anders.',
        'Genau wie erhofft. Das tut gut.',
        'Extra für mich gewählt? Dafür danke ich dir besonders.',
        '… Du hast an meinen Wunsch gedacht. Danke dir.',
        'Auf der nächsten Runde muss ich bestimmt noch lächeln.',
        'Wie immer prüf ich zweimal … Ja, das ist es!',
        'Ganz ehrlich, jetzt muss ich einfach grinsen.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist bereit. Hol sie heute ab.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut, jetzt hast du die Gegengabe. Halt sie sicher fest.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Gib deinen Augen draußen Zeit, sich ans Licht zu gewöhnen.',
        'Erst prüf ich, ob die volle Lore sicher steht. Dann das Erz.',
        'Achte auf den Weg. Auch im Hof kann es Löcher geben.',
        'Ich mag die Seeluft. Ganz anders als der Zug im Stollen.',
        'Ich prüfe überall Verbindungen. Selbst am Holzzaun.',
        'Feldarbeit kenn ich kaum. Umso lieber schau ich mal zu.',
        'Im Lager müssen die Gänge frei bleiben, genau wie unter Tage.',
        'So hell es draußen auch ist, vor dem Einfahren prüf ich die Lampe.',
        'Spazieren ist gut. Bleib nur vom Stollen weg.',
        'Der Feldrain ist kein fester Stein. Achte auf sicheren Tritt.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen prüfe ich selbst, ob der Abfluss am Eingang frei ist.',
        'Der dicke Mantel vom Bergwerk hält selbst Starkregen ab.',
        'Nasse Schienen sind glatt. Ich prüfe auch die Verbindungen.',
        'Meide den Eingang. Bei Regen können sich Steine lösen.',
        'Die Haube schützt meine Lampe vor Regen und Wind.',
        'Im Stollen klingt der Regen dumpf, draußen hell und klar.',
        'Geh um Pfützen herum. Darunter könnte ein Loch sein.',
        'Nach dem Regen prüfe ich noch mal, ob alles abläuft.',
        'Schließ den Kragen gut, sonst läuft dir Wasser in den Nacken.',
        'Bei Regen gehen wir zu zweit auf Streife. So helfen wir einander.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Heute hätte ich gern {item}. Es eilt aber nicht.',
        'Übrigens suche ich zurzeit nach {item}.',
        '{item} – mit etwas davon wäre mein Tag perfekt.',
        'Sobald ich Zeit hab, denk ich an {item}. Ich freu mich drauf.',
        'Selbst beim Lampenprüfen denk ich an {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, hol deine Gegengabe! Die schlägt dein Geschenk!',
        'Die Gegengabe ist fertig! Wehe, sie gefällt dir nicht!',
        'Jetzt schenk ich! Ob ich dich diesmal schlage?',
        'Halt, du hast noch eine Gegengabe zu holen!',
        'Hol die Gegengabe! Selbst gegen Möwen ruf ich nicht so laut!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, wie viele Netze schaff ich wohl am Stück?',
        'Wer erkennt den Fisch zuerst am Schwanz? Traust du dich?',
        'Das Netz hol ich ein! Je schwerer, desto besser!',
        'Verlier ich gegen den alten Fischer, gibt’s Revanche!',
        'Steh bei Seegang fest! Wer reinfällt, verliert!',
        'Netzeziehen gibt Kraft. Lust auf Armdrücken?',
        'Wer packt am Ankerseil mit an? Traust du dich?',
        'Teich oder Netzgehege, ich zieh überall Fische groß!',
        'Schwimmen wir um die Wette? Zwei Runden müssen’s sein!',
        'Ich seh sofort, wenn ein Boot schief vertäut ist!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Extra für mich? Stark, das nehm ich glatt!',
        'Ha, gut gewählt! Genau mein Fall!',
        'Danke! Die Runde geht an dich. Revanche folgt!',
        'Stark! Ich lob dich bei den Mädels am Kai!',
        'Ein Geschenk? Du machst mich glatt sprachlos!',
        'Nehm ich! Beim nächsten Geschenk geb ich alles!',
        'Du hast ein gutes Auge! Da zieh ich den Hut!',
        'Danke! Das macht mehr Spaß als Netze einholen!',
        'So lieb, da werd ich ja rot … Reingefallen!',
        'Stark, das Geschenk gefällt mir richtig gut!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist es! Wo hast du das bloß her?',
        'Ha, du gewinnst! Du hast’s vor mir gefunden!',
        'Juhuuu! Hat man das am anderen Ufer gehört?',
        'Eben noch gewünscht, schon da! Hey, bist du schnell!',
        'Ich geb’s zu, beim Schenken bist du besser!',
        'Freudentränen! Diesmal ist’s nicht der Seewind!',
        'Du hast dir meinen Wunsch gemerkt! Laut und klar DANKE!',
        'Stark! Beim nächsten Essen am Kai zahl ich!',
        'Der ganze Kai soll hören, wie gut du aussuchst!',
        'Danke dir! … Jetzt sag ich echt nichts mehr!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist hier! Hol sie schnell ab!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gefällt dir meine Gegengabe? Dann lass es alle hören!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Selbst zu Fuß tret ich an! Wer ist zuerst ums Gut rum?',
        'Wellen, die ans Ufer rollen, geben mir richtig Schwung!',
        'Eine Möwe wollte meinen Fladen. Ein Blick und weg war sie!',
        'Den größten Fisch würd ich Boss nennen. Klingt gut, was?',
        'Vier Beine hin oder her, ich lauf jedem Lamm davon!',
        'Bei ruhiger See schwimm ich mal wieder richtig weit raus!',
        'Denkst du beim Schlendern nach? Mir kommen Ideen im Laufschritt!',
        'Gegen eine Lore tret ich selbst mit einem Korb Fisch an!',
        'Ich bin die Lauteste auf dem Gut! Wer tritt gegen mich an?',
        'Sobald ich die salzige Seeluft rieche, will ich ans Steuer!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ich zieh den Regenmantel schneller an als du! Knöpfe inklusive!',
        'Ich hab Stürme auf See erlebt. Der Regen schreckt mich nicht!',
        'Wer hat nach einer Regenrunde weniger Schlamm an den Schuhen?',
        'Ich erkenn sogar im Regen, wo ein Fisch geplatscht hat!',
        'Hör mal! Der Regen auf dem Meer klingt wie Applaus für uns!',
        'Bei Regen prüf ich die Leinen selbst. Jeder Knoten muss halten!',
        'Seefest bin ich! Aber so nass wie ein Fisch will ich nicht sein!',
        'Hält mich Regen an Land, knüpfen wir eben um die Wette Knoten!',
        'Wer ruft lauter? Ha, ich übertön sogar den Regen!',
        'Nach dem Regen sammeln wir Muscheln um die Wette. Ich geb alles!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Futter! Los, wer schnappt sich den ersten Bissen?',
          'Wer zuerst zuschnappt, gewinnt!',
          'Achtung, ich werf weit! Na, wer schlägt mich?',
          'Für die Langsamen hab ich was aufgehoben. Keine Sorge!',
          'Beim Fressen ist hier mehr los als morgens am Kai!',
          'Streu doch mit! Bei wem sammeln sich mehr Fische?',
          'Haut rein! Auf richtig dicke Fische bin ich stolz!',
          'Ins Gesicht spritzen bringt euch auch keinen Nachschlag!',
          'Ich heb eine Handvoll Futter für die scheuen Fische auf!',
          'Mit genau dem Schwung geh ich auch in jeden Wettkampf!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Ich zieh erst, wenn die Pose abtaucht. Wackeln zählt nicht!',
          'Beim Angeln fürcht ich niemanden! Wer fängt den ersten?',
          'Psst, vielleicht kommt gerade ein dicker Brocken zum Haken!',
          'Selbst wenn der Wind die Leine verzieht, halt ich die Rute fest!',
          'Auf Fische wart ich noch ungeduldiger als auf Leute. Beiß an!',
          'Wer fängt den ersten dicken Fisch? Wer verliert, zahlt das Essen!',
          'Geht der Wurf daneben, hol ich’s beim nächsten raus!',
          'Beißt ein Großer an, halt mir den Eimer fest. Nicht nur gucken!',
          'Der Köder ist handverlesen. Jetzt muss ich doch gewinnen!',
          'Der Fisch hat mehr Geduld als ich? Ha, das werden wir sehen!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '{item} – wer zuerst was davon findet, gewinnt!',
        '{item} – wer findet zuerst was? Das wird ein Rennen!',
        'Auch beim Wünschen bin ich vorn! Ich will {item}!',
        '{item} – das wär besser als ein volles Netz!',
        'Ich denk nur an {item}. Da vergess ich jeden Wettkampf!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hol heut deine Gegengabe! Ich zappel schon wie ein Fisch!',
        'Hol die Gegengabe, eh ich’s der Crew verrate!',
        'Ich denk an deine Gegengabe. Du doch auch, oder?',
        'Deine Gegengabe ist da! Nur zu, die beißt nicht!',
        'Hol die Gegengabe, eh sie ein alter Seebär wird!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Wer faulenzt besser, der Fisch oder ich? Wetten?',
        'Ich hätte drauf gewettet, dass du kommst. Na siehst du!',
        'Wenn mein Ruder reden könnte, würd’s eine Pause fordern!',
        'Ich ruderte ewig gegen den Wind. Und wo war ich? Am Ufer!',
        'Segel flickt die Crew prima. Meine Socken leider nicht.',
        'Ein neuer Witz … Komisch, der kommt mir bekannt vor.',
        'Da zog was an der Leine! Und was war’s? Ein Büschel Seegras!',
        'Lust auf Seemannsknoten? Beim Entwirren hilfst du mit!',
        'Wir machen halbe-halbe. Ich nehm die größere Hälfte!',
        'Am braunsten sind meine Handrücken. Tja, vom Rudern!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Heute klappt der Fang sogar ohne Netz!',
        'Danke! Wenn du so lieb zu mir bist, werd ich ganz weich.',
        'Ich leg das Ruder weg und nehm’s feierlich an!',
        'Das schlägt den alten Stiefel von letzter Woche um Längen!',
        'Danke dir. Diesmal ganz ohne Witz … wirklich.',
        'Danke! Mit der Erinnerung rudert sich’s leichter.',
        'Mit dem Geschenk geb ich vor der Crew an!',
        'Ha, ich dachte, du willst mein Ruder leihen!',
        'Dann nehm ich’s gern. Ganz ehrlich, danke dir.',
        'Ich schuld dir eine Fischsuppe. Komm einfach vorbei!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist es ja! Wo hast du das aufgetrieben?',
        'Jetzt steh ich da und weiß nicht, was ich sagen soll.',
        'Sonst red ich doch wie ein Buch. Aber jetzt …',
        'Der Crew klingeln schon die Ohren von meinem Wunsch!',
        'Lass mich mal sehen … Genau darauf hab ich gehofft!',
        'Nächstes Mal geht die Fischsuppe am Kai auf mich!',
        'Willst du mich rühren? Auf den Wind kann ich’s nicht schieben.',
        'Mit dem Glück an Bord fang ich bestimmt was Großes!',
        'Jetzt mal ohne Sprüche. Danke von ganzem Herzen.',
        'So froh wie ich bin, ruder ich glatt im Kreis!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Denk heute dran!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Meine Gegengabe ist bei dir. Mein Herz kann vor Anker gehen!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Endlich Landgang! Vom vielen Rudern meutern schon meine Beine.',
        'So wie Lämmchen guckt meine Crew, wenn ich Witze erzähle!',
        'Bei Flaute sieht das Meer wie ein Pfannkuchen aus. Zum Anbeißen!',
        'Kämen meine Witze so gut an wie die Lore, wär die Crew glücklich!',
        'Hier läuft sich’s doch sicherer als auf schwankenden Planken!',
        'Fische schauen mich an, als schuldete ich ihnen Geld!',
        'Ich hab einen neuen Witz! Die Pointe fehlt noch. Den heb ich auf.',
        'In Gedanken lauf ich immer zum Meer. Genauer als ein Kompass!',
        'Ich flick gern Netze in der Sonne. Dann muss mich wer wecken.',
        'Streiten zwei Möwen, soll ich schlichten? Nee, die sind stärker!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Fische im Wasser, ich im Regen. Schwimmen wir jetzt zusammen?',
        'Der geliehene Mantel riecht nach Salzfisch. Halt lieber Abstand!',
        'Wenn wir bei Regen im Hafen bleiben, spielt die Crew wohl Karten.',
        'Die Kapuze ist undicht. Jetzt regnet’s mir im Nacken!',
        'Regen auf Planken klingt wie eine Handvoll kullernder Bohnen.',
        'Pfützen? Nein danke, auf See tret ich oft genug ins Wasser!',
        'Bei Regen prüf ich die Leinen. Das Boot soll nicht allein los!',
        'Keiner lacht? Na, bei dem Regen hör ich’s bloß nicht!',
        'Kein Schirm? Unter meinen Mantel passen leider keine zwei!',
        'Nach dem Regen Muscheln suchen? Ich kenn die besten Felsspalten!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Essen ist da! Anstellen, auch die Dicken drängeln nicht vor!',
          'Wer schon was hat, macht Platz! Ihr braucht doch keine Tickets!',
          'Streu ich richtig, brodelt das Wasser wie im Kochtopf!',
          'Die offenen Mäuler erinnern mich an die Crew beim Essensgong!',
          'Langsam! Zum Rückenklopfen spring ich nicht ins Wasser!',
          'Ich hab das neue Futter probiert … Ha, war nur Spaß!',
          'Für die Scheuen werf ich noch was an den Rand. Alle kriegen was.',
          'Wachst schön! Und vergesst nicht, wer euch gefüttert hat!',
          'Willst du füttern? Hand hoch, sonst knabbern sie noch dran!',
          'Ich ruf vorm Füttern. Ob die Fische zuhören? Die Crew bestimmt!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Die Pose wackelt? Das können auch die Wellen sein.',
          'Angeln übt die Geduld und liefert nebenbei das Abendessen.',
          'Angelt der Wind meinen Hut, angel ich ihn mir zurück!',
          'Neulich hab ich einen Stiefel geangelt. Heut den zweiten?',
          'Psst, Fische hören alles. Reden wir lieber leise.',
          'Ist die Leine draußen, verliert zuerst einer die Geduld. Meist ich!',
          'Angel mit! Aber mein Haken liebt Stiefel, also Füße weg!',
          'Die Rute hat mir die Crew aufgedrängt. Bei Pech ist die schuld!',
          'Ich erzähl beim Angeln gern Witze. Magst du einen hören?',
          'Beißt ein Dicker an, kriegst du die halbe Fischsuppe!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Im Traum ruf ich nach {item}. Kein Witz, ehrlich!',
        '{item} – da würd ich vor Freude mit dem Ruder jonglieren!',
        'Die Crew kennt meinen Wunschzettel auswendig! {item}!',
        'Auf {item} warte ich ungeduldiger als auf den dicken Fang!',
        'Mal ganz ohne Witz, ich hätt heute gern {item}.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, deine Gegengabe! Komm sie fix holen!',
        'Die Gegengabe ist fertig! Hol sie, bevor’s losgeht!',
        'Die Gegengabe ist längst fertig! Nimm sie gleich mit!',
        'Deine Gegengabe hab ich so genau ausgesucht, wie ich messe!',
        'He, hol die Gegengabe! Soll ich dir nachlaufen?',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du! Ich mess das noch ab … So, was gibt’s?',
        'Klemmt was? Halt die Maschine an und such den Fehler!',
        'Zwei Striche daneben? Dann fang ich von vorn an!',
        'Eilig? Dann raus damit, ich hör zu!',
        'Leih dir ruhig den Messschieber. Leg ihn nur zurück!',
        'Abgenutzte Zahnräder tausch ich sofort aus. Das spart Zeit!',
        'Finger weg vom Zahnrad! Das schnappt schneller als gedacht.',
        'Beim Arbeiten vergess ich das Essen, nie das Messen!',
        'Eine lose Mutter reicht, und schon hängt alles!',
        'Gut, dass du kommst! Halt mal das Brett fest!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'He, für mich? Klasse, danke!',
        'Gut, dass ich das Öl abgewischt hab! Danke fürs Geschenk!',
        'Gut gewählt! Genau mein Ding!',
        'Danke dir! Das nehm ich glatt!',
        'Die Arbeit kann warten. Erst mal danke dir!',
        'Du triffst meinen Geschmack genauer als mein Maßstab!',
        'Danke! Nächstes Mal zeig ich dir, wie man Zahnräder justiert!',
        'Das nehm ich! Jetzt hast du die Hände frei. Pack mit an!',
        'Ha, extra ein Geschenk? Mach doch keine Umstände!',
        'Das freut mich mehr als jede gelungene Reparatur!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ja, genau das! Passt auf den Millimeter!',
        'Eben noch gewünscht, schon da! Das ging fix!',
        'Kaum hab ich die Hände sauber, ist mein Wunsch erfüllt!',
        'Stark! Das wollte ich schon ewig!',
        'Du nimmst meinen Wunsch echt ernst! Klasse!',
        'Lass mich kurz jubeln! Haha, vielen Dank!',
        'Danke! Jetzt spar ich mir den Weg!',
        'Haha, wohin mit meinen Händen vor lauter Freude?',
        'Sogar das hast du gefunden? Ich bin beeindruckt!',
        'Fragt mich wer nach Überraschungen, erzähl ich von heute!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist längst fertig. Hol sie dir!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'So, die Gegengabe ist bei dir! Ich mach weiter!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Selbst wenn ich mir die Beine vertrete, such ich mir Arbeit!',
        'Ich mess dir die Wegbreite in Schritten aus! Wollen wir wetten?',
        'Läuft ein Lorenrad schief, hör ich’s am Klackern!',
        'Bei schiefen Türrahmen juckt’s mich gleich in den Fingern!',
        'Wer geht schneller? Auch ein Spaziergang kann flott sein!',
        'Ohne Werkzeug kribbeln mir die Finger. Ist das normal?',
        'Kommt neues Material ins Lager, prüf ich’s als Erste!',
        'Der Wind nahm fast die Pläne mit! Jetzt nutze ich Klammern.',
        'Ist der Feldrain gerade? Seit ich messe, prüf ich alles!',
        'Komm, reden wir im Gehen. Was stehen wir hier rum?',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ich mach die Fenster zu! Das Holz muss trocken bleiben!',
        'Zweimal aufgekrempelt und die Ärmel stören immer noch!',
        'Pfützen? Ich prüf erst, ob der Graben frei ist, dann seine Breite!',
        'Die Pläne stecken im Mantel. Wehe, auch nur eine Ecke wird nass!',
        'Regen kann Zeit kosten. Vor dem Losgehen schau ich zweimal hoch!',
        'Nicht in die Pfütze! Wer weiß, wie tief die ist!',
        'Wann hört’s auf? Schön, wenn ich das ausmessen könnte!',
        'Den Regen übertön ich locker! Hörst du mich?',
        'Meine Schuhe sind nass! Ich zieh trockene an und mach weiter!',
        'Bei Regen droht Rost. Ich öl die Maschinen ein zweites Mal!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich sag’s geradeheraus! Davon hätt ich gern was – {item}!',
        'Hinten auf dem Plan steht mein Wunsch – {item}!',
        '{item} – ich weiß längst, was ich will!',
        'Schnell noch ein Wunsch vor der Arbeit! {item}!',
        '{item} – daran denk ich die ganze Zeit!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist bereit. Komm heute gern vorbei.',
        'Ich hab eine Gegengabe für dich. Ob sie dir gefällt?',
        'Die Gegengabe ist fertig. Hol sie ganz in Ruhe ab.',
        'Denk heute dran, deine Gegengabe mitzunehmen.',
        'Ich möchte dir die Gegengabe selbst überreichen. Kommst du?',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Setz dich ruhig. Nur noch ein Hammerschlag.',
        'Ist ein Spalt in der Fuge, arbeite ich behutsam nach.',
        'Am Zapfen schnitz ich langsam und prüfe, ob er passt.',
        'Feuchtes Holz lassen wir erst einmal trocknen.',
        'Halt den Hammer sicher, die Hand ganz locker.',
        'Keine Sorge. Wir suchen den Fehler und üben noch mal.',
        'Ein scharfes Hobeleisen spart dir viel Kraft.',
        'Klingt das Holz anders, halte ich inne und prüfe es.',
        'Mal war ich erst mit dem dritten Zapfen zufrieden.',
        'Ruh dich doch aus. Ich hab gerade Tee gemacht.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Ich leg den Hammer weg und setz mich zu dir.',
        'Da hast du dir sicher viel Mühe gegeben. Danke.',
        'Danke, dass du an mich denkst. Das tut gut.',
        'Wie immer triffst du genau meinen Geschmack.',
        'Danke! Da hab ich noch Späne an der Hand und du kommst schon.',
        'Danke … Meine Hände sind geschickter als meine Zunge.',
        'Je länger ich dran denke, desto mehr freu ich mich.',
        'Das ist wirklich was Gutes. Herzlichen Dank.',
        'Extra hergekommen? Setz dich doch erst mal.',
        'Das nehm ich gern. Basteln wir nächstes Mal zusammen?',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Du hast mir wirklich meinen Herzenswunsch erfüllt!',
        'So lang hab ich mir das gewünscht … Wie dank ich dir?',
        'Bleib noch. Ich möchte das in Ruhe ansehen.',
        'So froh war ich zuletzt, als der Zapfen endlich saß.',
        'Ich wollte selbst danach suchen. Danke, dass du’s mir bringst!',
        'Ach … vor Freude fehlen mir die Worte.',
        'Jetzt möcht ich beim Hämmern eine Melodie summen.',
        'Wie hast du’s ausgesucht? Erzähl mir bei Gelegenheit davon.',
        'Deine Geste werde ich nie vergessen. Vielen Dank!',
        'So froh macht mich nicht mal ein gelungenes Werkstück.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Hol sie heute gern ab.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nun hast du die Gegengabe. Lass dir Zeit auf dem Heimweg.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Beim Gehen fällt mir oft ein, wie die Arbeit leichter geht.',
        'Gleichmäßige Zaunabstände verraten geduldige Hände.',
        'Wie setzt man Lorenräder ein? Das möchte ich mal sehen.',
        'Am Meer wird Holz leicht feucht. Darauf achte ich immer.',
        'Gehen wir ruhig langsam. Der Hof läuft uns nicht weg.',
        'Ob ein gerader Ast einen guten Hammerstiel abgäbe?',
        'Ich geh gern Schritt für Schritt. Wie bei der Arbeit.',
        'Quietscht ein Scharnier, probier erst mal zwei Tropfen Öl.',
        'Beim Gehen zähl ich still die Schritte. Das beruhigt mich.',
        'Ob Schafe zum Knabbern Zaunlatten mit gerader Maserung wählen?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Hoffentlich ist das Holz in der Verarbeitung gut abgedeckt.',
        'So ein Mantel wird mit der Zeit bequem. Wie ein neuer Hammer.',
        'Hör mal, auf Holz klingt Regen ganz anders als auf Stein.',
        'Bei Regen fühl ich vorm Hobeln, ob das Holz noch trocken ist.',
        'Geh langsam. Nasses Moos auf Stein ist besonders glatt.',
        'Wo das Regenwasser hinfließt, siehst du, wie der Boden abfällt.',
        'Bei Regen erzähl ich gern in aller Ruhe eine Geschichte.',
        'Der Saum ist etwas nass. Am Ofen trocknet er wieder.',
        'Frierst du? An meinem kleinen Ofen kannst du dich aufwärmen.',
        'Feuchtes Holz quillt auf. Leim erst, wenn es ganz trocken ist.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Was ich mir wünsche? Etwas von dieser Liste … {item}.',
        '{item} … Wie schön wär das als Geschenk.',
        'Zwischen den Hammerschlägen denk ich an {item}.',
        'Hältst du bei Gelegenheit Ausschau nach {item}?',
        'Ich wünsche mir heute ganz einfach {item}.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe ist bereit. Ich wisch mir noch die Hände ab.',
        'Wisch dir vor dem Abholen der Gegengabe die Hände ab.',
        'Deine Gegengabe wartet noch. Hol sie heute ab.',
        'Ich hab die Gegengabe bereit. Wann hast du Zeit?',
        'Bei all dem Putzen hab ich die Gegengabe nicht vergessen.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bleib ruhig dort. Am Ofen wird man leicht staubig.',
        'Endlich glänzt die Arbeitsfläche wie ein Spiegel.',
        'Ich wähle am liebsten Material ohne jede Beimischung.',
        'Klopf Staub auf den Ärmeln bitte draußen ab.',
        'Die Brille beschlägt wieder. Warte, ich wisch sie ab.',
        'Ist das Filtrat trüb, prüfe ich erst das Filtertuch.',
        'Hm, was führt dich zu mir? Erzähl mal.',
        'Hände gewaschen? Dann komm ruhig näher.',
        'Filtrat halte ich gern gegen das Licht. Je klarer, desto besser.',
        'Das Tuch wird nicht mehr weiß. Zeit für ein neues.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Danke. Gut, dass ich die Hände schon sauber hab.',
        'Hm, das gefällt mir sehr. Vielen Dank.',
        'Ich bin nur am Putzen und du denkst an mich. Danke.',
        'Kaum zieh ich die Handschuhe aus, bringst du mir was. Danke.',
        'Hast du das selbst ausgesucht? Du hast ein gutes Auge.',
        'Ich bin nicht gut im Reden, aber ich freu mich sehr.',
        'Das tut gut wie der Blick durch eine saubere Brille.',
        'An deinem Geschmack finde ich wirklich keinen Makel.',
        'Hm … ich bin wählerisch, aber das mag ich sehr.',
        'Danke. Nächstes Mal zeig ich dir, was aus dem Ofen kommt.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das … genau das hab ich mir immer gewünscht!',
        'Ganz nach meinem Geschmack. Wo hast du’s gefunden?',
        'Saubere Hände und mein Wunsch erfüllt. Besser geht’s kaum.',
        'Diese Freude halt ich in meiner schönsten Schrift fest.',
        'Du hast sogar an meinen Wunsch gedacht? Danke dir.',
        'Genau wie erhofft. Da hab ich nichts auszusetzen.',
        'Ich hab die Brille geputzt und … ja, das ist es wirklich!',
        'Hab ich gelächelt? … Nun, ich konnte wohl nicht anders.',
        'Sieht man mir an, wie sehr ich mich freue?',
        'Danke. So zufrieden war ich schon lange nicht mehr.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Hol sie heute ab.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Endlich hast du meine Gegengabe. Ich hab lange gesucht.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Auch aus einer sauberen Werkstatt muss ich mal an die Luft.',
        'Im Hof stört mich selbst ein Blatt in der Ecke.',
        'Wirbelt die Lore Staub auf, geh bitte nicht hinterher.',
        'Seeluft ist salzig. Danach putze ich meine Schutzbrille.',
        'Süß sind Lämmer schon. Nur klebt so leicht Schlamm im Fell.',
        'Ich mag Teichwasser, das bis zum Grund klar ist.',
        'Schlamm an den Sohlen? Streif ihn bitte vor der Tür ab.',
        'Bei Sonne hänge ich saubere Tücher gern in einer Reihe auf.',
        'Nur eine kleine Runde, dann räume ich die Fertigung auf.',
        'Wie schön, wenn man die Steine spiegelblank polieren könnte.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen wäscht den Staub aus der Luft. Wie angenehm.',
        'Den neuen Mantel hab ich gestern innen und außen abgewischt.',
        'Spritzer am Saum … Die müssen gleich wieder weg.',
        'Bei Regen gibt’s Wasserflecken. Ich putz den Ofen noch mal.',
        'Bitte nicht in Pfützen treten. Ich mag keine Schlammspritzer.',
        'Regenwasser für Geräte? Da könnte Staub drin sein.',
        'So viele Tropfen auf der Brille. Ich seh den Weg kaum noch.',
        'Hm, der Regen klingt so ruhig. Das gefällt mir.',
        'Wieder Matsch an den Schuhen. Ich leg am Eingang eine Matte aus.',
        'Wie sauber der Hof nach dem Regen sein wird. Ich freu mich drauf.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Übrigens hätte ich heute gern {item}.',
        'Ich hab die Liste ins Reine geschrieben. Schau … {item}.',
        '{item} – das steht nach langem Überlegen auf meiner Liste.',
        'Selbst beim Putzen des Ofens denk ich an {item}.',
        'Hältst du bitte Ausschau nach {item}?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe hab ich selbst gewählt. Die passt!',
        'Die Gegengabe hab ich so sorgsam gewählt wie mein Material!',
        'Ich hab deine Gegengabe nicht vergessen. Hol sie heute ab.',
        'Hier, deine Gegengabe! Einwandfreie Ware!',
        'Ich hab dir auch was ausgesucht. Hol’s dir ab!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Willst du sehen, wie ich das Feuer regle? Pass auf!',
        'Wohin hältst du das Filtrat, um die Klarheit zu prüfen?',
        'Ein Stoff, zwei Ergebnisse! Ich ändere nur die Hitze.',
        'Mein Handschuh hat wieder ein Loch. Das flick ich noch.',
        'Gestern nannte einer mein Können Glück. Pah!',
        'Erst dreimal zuschauen, dann legst du selbst Hand an!',
        'Ein Hauch zu heiß, schon schmeckt’s ganz anders!',
        'Zwei Wochen tüftle ich schon am Mischverhältnis!',
        'Tagelang gegrübelt, jetzt hab ich’s! Willst du’s hören?',
        'Zum Prüfen zählt der Blickwinkel. Ich zeig dir, wie!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Hm, sieht gut aus!',
        'Danke, da greif ich gleich zu!',
        'Haha, du hast wirklich ein gutes Auge!',
        'Kaum sind die Handschuhe aus, krieg ich ein Geschenk. Danke!',
        'Schenken ist auch ein Handwerk. Deins beherrschst du!',
        'Danke! Da hast du dir richtig Mühe gegeben!',
        'Saubere Wahl! Ich lobe selten, weißt du.',
        'Extra für mich? Das merk ich mir!',
        'Da hast du dir Mühe gegeben. Das seh ich doch!',
        'Danke! Nächstes Mal verrat ich ein paar Kniffe!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Donnerwetter … Genau das wollte ich!',
        'Gut gemacht! Du hast meinen Wunsch erfüllt!',
        'Ich überleg noch und schon bringst du’s. Ein gutes Auge!',
        'Ha, endlich hab ich, was ich wollte! Danke!',
        'Lass sehen … Gut gewählt, genau mein Fall!',
        'Meinen Wunsch kennst du genau. Hut ab!',
        'Heute zeig ich dir vor Freude einen Extrakniff!',
        'Meinen Lehrlingen erzähl ich von deinem guten Auge!',
        'Gutes Handwerk ist selten. So viel Verständnis erst recht!',
        'Ich sag’s dir geradeheraus. Genau das wollte ich. Danke!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist fertig. Hol sie dir!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Na, was sagst du zu meiner Gegengabe? Erste Wahl, was?',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Die Filterkanne braucht Ruhe und ich auch mal einen Spaziergang.',
        'Das Meer schult den Blick! Siehst du an der Farbe die Tiefe?',
        'Gutes Erz erkenn ich schon von Weitem!',
        'Bei klarem Teichwasser frag ich mich, was im Filter bleibt.',
        'Üb unterwegs! Augen zu, wie viele Düfte riechst du?',
        'Auch die beste Ernte braucht in der Fertigung die richtige Technik.',
        'Willst du Güte erkennen? Schau überall zweimal hin!',
        'Die Farbe vom Filtrat prüfst du bei gutem Licht!',
        'Ich lüfte die Handschuhe oft, sonst werden meine Finger weiß.',
        'Immer an der Filterkanne? Pah, ich kann auch spazieren gehen!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trink das Regenwasser nicht! Klar heißt noch lange nicht rein.',
        'Den Mantelstoff hab ich selbst gewählt. Der lässt nichts durch!',
        'Bei feuchter Luft muss das Feuer besonders gleichmäßig brennen.',
        'Setzt sich der Sand in der Pfütze ab, wird’s oben klar. Wie im Glas!',
        'Beim Regen denk ich besonders gern über mein Handwerk nach.',
        'Auf dem Deckel klingt Regen anders als am Boden der Kanne.',
        'Nasse Handschuhe gehen schwer ab. Trockne dir vorher die Hände!',
        'Erst sicher stehen, dann der nächste Schritt. Wie beim Lernen!',
        'Regenluft riecht so frisch wie ein gespültes Filtertuch.',
        'Fang Regen auf. Nachher zeig ich dir, was da alles drin ist!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich sag’s frei heraus. Heute hätt ich gern {item}!',
        '{item} – da vertrau ich deinem guten Auge!',
        'Bis das Filtrat klar ist, träum ich von {item}.',
        '{item} – darauf freu ich mich schon lange!',
        'Pah, auch ich hab Wünsche. Heute wär’s {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, deine Gegengabe gibt’s bei mir. Merk dir mein Gesicht!',
        'Das Datum stimmt! Heute gibt’s deine Gegengabe.',
        'Gegengabe abholen und hier unterschreiben … War ein Witz!',
        'Deine Gegengabe zählt nicht zum Lagerbestand, keine Sorge!',
        'Ich hab deine Gegengabe noch. Vergiss sie heute nicht!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, suchst du Ware oder suchst du mich?',
        'Klick! Mein Zähler hat dich zuerst begrüßt!',
        'Zwei Fuhren auf einmal? Da hätt ich gern vier Hände!',
        'Drei Kisten weg? Ha, da hatte sich jemand verschrieben!',
        'Stimmt der Bestand nicht, frag ich gleich, wer dran war.',
        'Der Zähler klemmt wieder. Der braucht Öl!',
        'Wie oft zähl ich täglich? Errat’s, dann gibt’s Tee!',
        'Brauchst du Hilfe? Dann raus damit!',
        'Kisten sind keine Lehnen! Wer stapelt sie nachher neu?',
        'Viel zu tun? Sonst plaudern wir kurz!',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Na sowas, danke dir!',
        'Für mich persönlich? Das kommt nicht ins Lagerbuch!',
        'Ha, du weißt ja, wie man Freude macht!',
        'Danke! Klick – noch ein Grund zur Freude!',
        'Oho, gute Wahl! Du hast ein Auge dafür!',
        'Einfach so? Mal rechnen … Brauchst du einen Gefallen?',
        'Danke, das merk ich mir ganz genau!',
        'Selbst ausgesucht? Besser als ich’s gekonnt hätte!',
        'Danke! Frag mich nach Ware, das spart dir Umwege!',
        'Volltreffer! Das gefällt mir richtig gut!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Halt, das steht doch auf meinem Wunschzettel!',
        'Du weißt meinen Wunsch noch? Dein Gedächtnis holt auf!',
        'Ha, damit hab ich nun wirklich nicht gerechnet!',
        'Vor Freude hab ich glatt vergessen, den Zähler zu drücken!',
        'Ich wünsch mir das schon so lange. Endlich ist es da!',
        'Danke! Jetzt zähl ich glatt noch eine Fuhre durch!',
        'Den Gefallen verbuch ich gleich auf Seite eins!',
        'Sonst rede ich flott. Jetzt fehlen mir die Worte!',
        'Mit dem Blick könntest du fürs Lager mit aussuchen!',
        'Das kommt in die erste Zeile, gleich beim Aufschlagen!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe wartet hier. Komm sie holen!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Klick – mit der Gegengabe geht die Rechnung auf!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Klick! Was ich zähl? Sogar meine eigenen Schritte!',
        'Ohne meinen Zähler hätten die Hände unterwegs nichts zu tun.',
        'Bei den Loren könnt ich sogar leere und volle Fahrten zählen!',
        'Ich schau mir die Pflanzen vorher an. So kenn ich sie im Lager!',
        'Wie lang brauchst du für hundert Schritte? Ich zähl mit!',
        'Wie zählt man Fische, ohne einen zweimal zu erwischen?',
        'Beim Sonnenbaden rechne ich ungern, doch Zahlen kommen von selbst!',
        'Leute an Bord sind schwerer zu zählen als Kisten. Die laufen rum!',
        'Eine schiefe Kiste vorm Lager? Die seh ich auf den ersten Blick!',
        'Beim Gehen fallen mir Zahlen ein. Mein Kopf läuft schneller als ich!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet! Ich prüf gleich, ob das Lagerdach dicht ist.',
        'Mein Zähler steckt im Mantel. Nass klickt der nicht mehr!',
        'Klick! Zähl ich noch Pfützen, hat mein Zähler nie Pause!',
        'Meine größte Sorge bei Regen? Verwischte Lieferscheine!',
        'Haltet beim Tragen die Tür frei! Wer hält sonst meinen Schirm?',
        'Kisten zählen kann ich. Bei Regentropfen geb ich auf!',
        'Ich stell die Kisten lieber höher, als Schäden abzurechnen!',
        'Der Mantel ist zu groß. Im Wind seh ich aus wie eine dicke Kiste!',
        'Mit Regen im Ohr bin ich beim Abrechnen besonders fix!',
        'Hilfst du nach dem Regen Kisten tragen? Ich merk mir den Gefallen!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Klick – mein Wunschzettel ist fertig! Schau, {item}!',
        '{item} – hast du was davon? Ich denk dauernd dran.',
        'Längst ausgerechnet! Heute wünsch ich mir {item}!',
        '{item} – auf meiner Liste, nicht auf deiner Rechnung!',
        'Ich hab dreimal nachgerechnet. Heute wünsch ich mir {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ähm … deine Gegengabe wartet bei mir.',
        'Ich hab eine kleine Gegengabe. Komm gern vorbei.',
        'Ich hab deine Gegengabe aufgehoben. Kommst du sie holen?',
        'Hm, ob dir meine Gegengabe wohl gefällt?',
        'Deine Gegengabe ist fertig. Hol sie heute gern ab.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, hallo … Suchst du etwas im Lager?',
        'Eine schiefe Kiste muss ich einfach geraderücken.',
        'Wenn nach dem Zählen jede Kiste richtig steht, bin ich froh.',
        'Sag mir nur den Namen. Ich weiß, wo alles steht.',
        'Hallo … Gehen wir’s heute wieder in Ruhe an?',
        'Für jede neue Kiste suche ich den sichersten Platz.',
        'Entschuldige, ich hab in Gedanken Kisten gezählt.',
        'Ich spreche etwas leise … Verstehst du mich?',
        'Sag vor dem Umräumen Bescheid. Ich notiere den Platz.',
        'Welches Wetter magst du? Ich mag Sonne mit etwas Wind.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, für mich? Ganz lieben Dank.',
        'So ein schönes Geschenk … Wie dank ich dir nur?',
        'Hm, ich pass gut darauf auf. Danke dir.',
        'Das schreib ich in mein kleines Heft. Danke!',
        'Bei deinem Geschenk wird mir ganz warm ums Herz.',
        'Danke … Ich kann’s schwer sagen, aber ich freu mich.',
        'Ähm, darf ich fragen, wie du gerade darauf kamst?',
        'Ich nehm’s gern. Und deine Geste vergesse ich nicht.',
        'Extra für mich ausgesucht? Das war lieb von dir.',
        'Danke … Oh, werd ich gerade rot?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh, genau das wollte ich schon immer!',
        'Du weißt noch so genau, was ich mir wünsche … Schön.',
        'Danke! Meine Hände sind ganz warm vor Freude!',
        'Entschuldige … Meine Hände zittern vor Aufregung.',
        'So lange hab ich’s gewollt. Jetzt bin ich verlegen …',
        'Das Datum schreib ich zur Erinnerung auf Seite eins.',
        'Mir kommen fast die Tränen … vor Freude natürlich!',
        'Mein Wunsch ist wahr geworden. Jetzt fehlen mir die Worte.',
        'Danke! Das ist das schönste Geschenk dieses Jahr.',
        'Ähm … Darf ich noch mal Danke sagen? Einmal ist zu wenig.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ähm … deine Gegengabe ist bereit. Komm gern vorbei.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Du hast meine Gegengabe … Ich dachte, ich wär zu leise.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oh, so ein Zufall, dich draußen zu treffen.',
        'Bei sauberen Stapeln dreh ich mich selbst von Weitem noch mal um.',
        'Darf ich ein Lamm streicheln, wenn es kommt? Es stößt doch nicht?',
        'Der Hof ist so viel größer als das Lager. Das ist ungewohnt.',
        'Loren klingen beim Rollen ganz anders als unsere Kistenwagen.',
        'Das weite Meer macht mir Angst. Ich kann die Wellen nicht zählen.',
        'Du gehst spazieren? Darf ich mit, wenn ich nicht zu langsam bin?',
        'Ich weiß sogar, wo kleine Steine liegen. Fast peinlich …',
        'Bei Sonne steh ich gern eine Weile im Schatten eines Baumes.',
        'Bei Stille und einer leichten Brise bleib ich gern lange am Wasser.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen bin ich froh, wenn die Kisten drinnen stehen.',
        'Der Mantel ist etwas groß. Die Ärmel rutschen immer tiefer.',
        'Verstehst du mich trotz des Regens? Ich spreche so leise.',
        'Bei Regen würde ich die Kisten an der Tür gern nach innen rücken.',
        'Ich meide Pfützen. Nasse Schuhe quietschen so peinlich.',
        'Wenn bei Regen wenig los ist, geh ich gern spazieren.',
        'Kein Regenmantel dabei? … Soll ich dir einen holen?',
        'Am Lagerdach tropft es leise. Ich hab’s schon aufgeschrieben.',
        'Der Regen am Mantel klingt wie ein leises Klopfen an der Tür.',
        'Suchen wir zusammen ein Vordach, bis der Regen aufhört?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ähm … Ich hätte heute gern {item}.',
        'Ich freu mich schon auf {item} …',
        'Ich hab meinen Wunschzettel hier. Schau … {item}.',
        'Hältst du heute bei Gelegenheit Ausschau nach {item}?',
        'Ich les meinen Wunschzettel ganz leise vor … {item}.',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe ist fertig! Rate mal, was ich gewählt hab!',
        'Hol deine Gegengabe! Ich will dein Gesicht sehen!',
        'Ich schreib und denk nur dran, dass deine Gegengabe wartet!',
        'Heute ist im Heft eingekreist! Hol deine Gegengabe ab!',
        'Hier ist deine Gegengabe! Sag mir, ob sie dir gefällt!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Wow, schau! Die Flasche hat die Farbe gewechselt!',
        'Warum kriechen Würmer wohl nach dem Regen raus?',
        'So, die letzte Notiz ist fertig! Was gibt’s?',
        'Versuch missglückt? Spannend! Was war anders?',
        'Wie viele Pflanzen erkennst du blind am Duft?',
        'Psst, nicht ans Glas! Da setzt sich was ab!',
        'Ich hab im Traum geforscht! Morgens hab ich alles notiert!',
        'Schau mal, ist das im Glas blau oder violett?',
        'Schon wieder ein Heft voll! Ich brauch ein neues!',
        'Gibt’s was Seltsames vom Hof? Erzähl mal!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wow, für mich? Wie komm ich zu der Ehre?',
        'Mein Herz klopft schneller! Darf ich die Schläge zählen?',
        'Danke! Darf ich’s ganz klein ins Heft zeichnen?',
        'Eine Frage! Worauf achtest du beim Aussuchen zuerst?',
        'Wie kamst du gerade darauf? Was für eine Überraschung!',
        'Danke! Das schreib ich ganz vorn ins Heft!',
        'Lass mal sehen … Wow, wo hast du das gefunden?',
        'Was wollte ich fragen? Vor Freude hab ich’s vergessen!',
        'Ich freu mich so! Kommst du wieder vorbei?',
        'Danke! Ob die Skala für so viel Freude reichen würde?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, das ist es! Wo hast du das gefunden?',
        'Ich hab’s so oft gezeichnet! Schau, auf dieser Seite!',
        'Erst mal tief atmen … Nein, ich kann nicht ruhig bleiben!',
        'Du weißt noch, was ich mir wünsche? Wie merkst du dir das?',
        'Toll! Den Moment schreib ich gleich auf!',
        'Die Seite kriegt einen Stern. Dann find ich sie sofort!',
        'Ich hab’s mir oft ausgemalt. Jetzt ist’s noch schöner!',
        'Danke! Mein Wunsch ist erfüllt. Warum hab ich mehr Fragen?',
        'Mein Herz rast! Soll ich das auch notieren?',
        'Sag mal, wie lang hat’s vom Finden bis hierher gedauert?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist fertig! Komm sie schnell holen!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Na, hast du richtig geraten, was meine Gegengabe ist?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hast du je Ameisen gesehen, die mehr als ihr Gewicht tragen?',
        'Kommen die Ringe von Luftblasen der Fische oder vom Wind?',
        'Ich hab tolle Blätter gesammelt! Die presse ich im Heft!',
        'Grasen alle Lämmer in eine Richtung, schmeckt’s dort besser?',
        'Was steckt im Erz? Vielleicht etwas ganz Unbekanntes!',
        'Mal blau, mal grün. Ändert das Meer die Farbe je nach Blickwinkel?',
        'Dieselbe Blume von der Seite! Ich hab sie fast nicht erkannt!',
        'Hast du deinen Schatten mal gemessen? Wann ist er am kürzesten?',
        'Augen zu! Wie viele Geräusche kannst du unterscheiden?',
        'Wenn ein Käfer auf dir landet, hältst du für mich kurz still?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen! Wie viele Würmer kommen wohl an die Luft?',
        'Siehst du die Ringe in der Pfütze? Einer im andern. So schön!',
        'Das Heft ist sicher im Mantel. Ich würd so gern was notieren!',
        'Warum riecht Erde bei Regen so besonders? Das schreib ich auf!',
        'Wieso bleiben Tropfen auf Blättern so rund? Unglaublich!',
        'Der Mantel ist stickig, aber mein Heft bleibt trocken!',
        'Wo wollen die Schnecken im Regen mit ihrem Haus wohl hin?',
        'Ich hab Regen aufgefangen! Mal sehen, was alles drin ist!',
        'Ich zähl die Sekunden zwischen Blitz und Donner. Machst du mit?',
        'Kommt danach ein Regenbogen? Ich will messen, wie breit er ist!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '{item} – ich bin neugierig! Hast du was davon?',
        '{item} hab ich schon gezeichnet. Hast du was davon?',
        'Auf {item} freu ich mich schon so!',
        'Was steht auf meinem Wunschzettel? Hihi, {item}!',
        'Warte, ich hab’s! Heute wünsch ich mir {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hm? Ah, laut Heft wartet deine Gegengabe noch.',
        'Das Datum stimmt. Hol deine Gegengabe ruhig heute ab.',
        'Ich hab’s gerade geprüft. Die Gegengabe ist für dich.',
        'Wo hab ich den Tag notiert? Ah, hol heute die Gegengabe!',
        'Ich hab eine Gegengabe. Hol sie, wenn du vorbeikommst.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hm … oh, du bist da? Ich war mitten im Grübeln.',
        'Dreimal dasselbe? Ich probier’s noch ein paar Mal.',
        'Warte, an den Zahlen stimmt etwas nicht.',
        'Unter der Lupe siehst du, wie sich die Blattadern teilen.',
        'Meine These von gestern hab ich gerade selbst widerlegt.',
        'Hm? Oh, beim Grübeln schweife ich leicht ab.',
        'Drei Tage grüble ich schon und komme nicht weiter.',
        'Beim Lesen frag ich immer, wo der Beleg dafür ist.',
        'Das Heft ist voll, die meisten Fragen noch offen.',
        'Setz dich … Da drüben ist noch ein Stuhl frei.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hm? Für mich? Oh, vielen Dank.',
        'Beim Lesen hätt ich’s fast übersehen. Danke!',
        'Lass mich genauer schauen … Ja, wirklich gut.',
        'Danke. Ach, ich hab ja das Heft noch in der Hand.',
        'Wie kamst du darauf? Ach, jetzt bohre ich schon wieder nach.',
        'Danke. Ich seh mir alles gern unter der Lupe an.',
        'Danke … Ich war in Gedanken. Verzeih bitte.',
        'Ich nehm’s gern … Und freu mich wirklich sehr.',
        'Das notier ich mir neben all den Versuchen.',
        'Du denkst an mich? … Ich meine, danke für die Mühe.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nanu, genau daran hab ich gedacht!',
        'Lass mich genau hinsehen … Ja, das ist es!',
        'Verzeih … Da musste ich vor Freude lachen.',
        'Ich wollte selbst suchen, sobald die Forschung ruht.',
        'Seltsam. Ich hab so lange gehofft und bin doch überrascht.',
        'Welche Überraschung … Ich muss meine Gedanken ordnen.',
        'Das wünsch ich mir seit Tagen. Vielen Dank!',
        'Vor Freude hab ich mein Problem ganz vergessen.',
        'Mir fällt keine schöne Dankesrede ein … Danke dir!',
        'Vielen Dank. Ich werde gut darauf aufpassen.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ich hab die Gegengabe nicht vergessen. Komm heute vorbei.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hm, die Gegengabe kann ich jetzt im Heft abhaken.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hm, selbst beim Gehen grüble ich meistens noch.',
        'Ruht ein Schaf immer am selben Ort, ist das noch Zufall?',
        'Der Abstand zwischen den Wellen … Ach, ich zähle schon wieder.',
        'Wie schnell ziehen Wolken? Zum Messen fehlt mir ein Bezugspunkt.',
        'Wie viel lauter ist eine volle Lore? Mein Gehör genügt da nicht.',
        'Wie viel kühlt der Teich über Nacht ab? Ich muss das mal messen.',
        'Beim Denken wirkt der Weg kürzer. Geh ich schneller oder träume ich?',
        'Wachsen Blätter paarweise? Ich prüf’s, bevor ich es aufschreibe.',
        'Gehen hilft mir beim Denken. Ich hab’s mehrfach ausprobiert.',
        'Du links, ich rechts … Kein tieferer Sinn, nur Gewohnheit.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Oh, es regnet? Das hab ich vor lauter Grübeln nicht bemerkt.',
        'Zum Glück hat mich jemand an den Mantel erinnert.',
        'Manche Tropfen klingen hell, andere dumpf. Woran liegt das wohl?',
        'Das Heft steckt im Mantel. Ich merk mir die Punkte erst mal so.',
        'Verrät die Form der Pfütze, wo das Gelände ansteigt?',
        'Verrät die Wolkendicke die Regendauer? Das möchte ich prüfen.',
        'Tropfen auf der Lupe machen es schwer, Details zu erkennen.',
        'Einmal starrte ich so lange in eine Pfütze, bis ich hineintrat.',
        'Bei Regen denke ich ruhiger nach. So ist es jedenfalls bei mir.',
        'Nach dem Regen seh ich mal nach, was aus der feuchten Erde kommt.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nach allem Überlegen wünsch ich mir heute {item}.',
        'Hm … selbst unterwegs denk ich noch an {item}.',
        'Ich hab mir {item} als Wunsch notiert.',
        '{item} – ich suche etwas davon, um eine Frage zu klären.',
        'In letzter Zeit denke ich oft an {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, denk an die Gegengabe! Ich hab sie für dich aufgehoben!',
        'Deine Gegengabe wartet. Nun hol sie schon ab!',
        'Hände frei? Halt die Gegengabe fest, sonst lass ich nicht los!',
        'Mit der Gegengabe hab ich mir Mühe gegeben! Na, komm schon!',
        'Erst nimmst du die Gegengabe, dann sind die Kunden dran.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Dich erkennt man am Schritt! Pah, ich hör halt gut.',
        'Knoten lernen? Gib mir die Hand und mach’s mir nach.',
        'Etikett nach außen! Muss ich dir das auch noch zeigen?',
        'Setz dich! Mir tun vom Zusehen schon die Beine weh!',
        'Wer soll das lesen? Schreib groß, Papier hab ich genug.',
        'Wisch die Sohlen an der Tür ab! Ich fang dich nicht auf!',
        'Spitze Ecke? Ich falt sie um, eh du dich schneidest!',
        'Ich drück nur das Siegel an! Wer liest schon heimlich mit?',
        'Wird mein Knoten locker, komm zu mir! Wird er aber nicht.',
        'Der Tee ist heiß. Warte, ich lass ihn für dich abkühlen.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für … Kiri? Ich bin Geschenke gar nicht gewohnt. Danke!',
        'Ich dachte, du willst was verschicken! Danke dir.',
        'Das kommt nicht ins Geschäftsbuch! Das ist für mich!',
        'Na gut, ich nehm’s. Halt, ich wollte noch Danke sagen!',
        'Extra für mich? Komm rein, trink wenigstens was!',
        'Dein Geschmack geht so … Na gut, mir gefällt’s!',
        'Ich hatte bloß Angst vor Wachs an den Händen! Ich mag’s ja!',
        'Selbst ausgesucht? Dann … ganz ehrlich, danke.',
        'Ja, ich notier das Datum! Darf ich mich nicht freuen?',
        'Ich hab’s! Wer grinst denn hier? … Na gut, ein bisschen.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist es! … War ich laut? Ich freu mich halt!',
        'Du kennst meinen Wunschzettel? Hm, gutes Gedächtnis!',
        'Das wollte ich! Ich hab nur ein bisschen flink zugegriffen.',
        'Lange gewartet? Kaum … Na gut, schon ewig!',
        'Ganz ruhig Danke sagen? Ich krieg kaum ein Wort raus!',
        'Ob’s mir gefällt? Siehst du nicht, wie ich grinse?',
        'Wie hast du’s gewählt? Setz dich und erzähl in Ruhe!',
        'Dein Name kommt hinten auf den Zettel. Ich will dir danken!',
        'Ich tausch es nie! Du hast es doch extra ausgesucht!',
        'Genau das wollte ich! Danke … Das sag ich gern zweimal!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hol die Gegengabe, sonst denk ich ständig dran!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Na, gefällt dir meine Gegengabe? Sag doch endlich was!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Na und? Selbst beim Spazieren denk ich noch an Knoten!',
        'Schiefe Knoten muss ich neu binden. Die Hände tun’s von allein!',
        'Lose Plane? Die zieh ich glatt. Soll die Ware etwa nass werden?',
        'Knöpf den Kragen zu, am Meer klappt er um! Ich richt ihn nicht!',
        'Willst du mit, sag’s doch … Na gut, ich geh langsamer!',
        'Weht Blumenduft zum Schalter, nehm ich’s als Blumenstrauß!',
        'Wenn wir was zum Sitzen finden, ruh dich aus. Ich bin nicht müde!',
        'Pah, ich warte doch nicht auf dich! Ich spazier nur zufällig hier!',
        'Ein Bonbon dabeihaben ist doch gut! Falls wer Hunger hat …',
        'Schiefe Etiketten stören mich noch auf der anderen Straßenseite!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen prüf ich als Erstes die Planen. Ist doch klar!',
        'Die Kapuze sitzt schief? Sag das doch gleich!',
        'Ohne Mantel? Stell dich unter! Sonst such ich dir wieder Handtücher.',
        'Bei Verspätung sag ich gleich Bescheid. Keiner wartet umsonst!',
        'Geh um Pfützen rum! Bei nassen Schuhen sag nicht, ich wär schuld!',
        'Wenn Regen aufs Paket prasselt, wird mir ganz eng ums Herz.',
        'Ich hab den Mantel doppelt geknotet. Bind deinen auch gut zu!',
        'Klingt schön, der Regen … Als ob ich länger bleiben wollte!',
        'Nasse Schuhe? Gleich wechseln, wehe, du erkältest dich!',
        'Nach dem Regen Tee am Schalter? … Liegt halt auf dem Weg!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pah, ich denk doch nicht an {item} … Na gut, ein wenig!',
        'Ich hab {item} notiert … He, nicht vorlesen!',
        '{item} – ich denk nur ab und zu dran. Nicht jeden Tag!',
        'Über {item} würd ich mich … na gut, ich würd mich freuen!',
        'Was ich will? {item}. Ich sag’s nur einmal!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Komm vor dem Gehen vorbei. Deine Gegengabe ist bereit.',
        'Ein Zettel in der Mappe erinnert mich an deine Gegengabe.',
        'Meine Gegengabe möchte ich dir selbst überreichen.',
        'Seit deinem Geschenk denk ich an die Gegengabe.',
        'Komm heute, wenn’s dir passt. Die Gegengabe wartet.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Schön, dass du da bist. Dein Stuhl ist noch frei.',
        'Erzähl in Ruhe. Die Mappe lass ich noch offen.',
        'Eine Oma plauderte ewig mit mir und wollte nur eine Tüte Salz.',
        'Die Plane prüf ich zweimal. Das Wetter kann umschlagen.',
        'Bei verwischter Schrift frag ich lieber noch mal nach.',
        'Erst wenn alles pünktlich ankommt, bin ich beruhigt.',
        'Willst du mir etwas anvertrauen? Ich höre zu.',
        'Mit einem Kind hab ich mal lange auf ein Paket gewartet.',
        'Müde von der Arbeit? Ich setz mich gern zu dir.',
        'Ich halte Siegelwachs bereit, damit niemand warten muss.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Danke. Ich leg kurz die Mappe weg.',
        'Ich dachte, du bestellst etwas. Wie schön, danke!',
        'Dann nehme ich’s gern an. Ganz herzlichen Dank.',
        'Danke, ich merk mir das wie ein Versprechen.',
        'Magst du mir erzählen, wie du das ausgesucht hast?',
        'Danke, dass du extra kommst. Ruh dich noch kurz aus.',
        'Danke … Daran denk ich unterwegs sicher mit einem Lächeln.',
        'Das gefällt mir sehr. Danke, dass du an mich denkst.',
        'Selbst ausgesucht, stimmt’s? Es gefällt mir sehr.',
        'Danke dir. Ich werd nie vergessen, von wem das ist.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wie … hast du das denn gefunden? Damit hab ich nie gerechnet.',
        'Vor Freude weiß ich gar nicht mehr, was ich sagen wollte.',
        'Genau das … Darauf hab ich so lange gewartet.',
        'Entschuldige, mir ist ganz warm und die Worte fehlen.',
        'Du hast meinen kleinen Wunsch so ernst genommen.',
        'Als Kind hab ich vergeblich gewartet. Diesmal ist es da.',
        'Danke … So viel wollte ich sagen, und nun bleibt nur das.',
        'Lass mich noch in Ruhe schauen. Es gefällt mir so sehr.',
        'Ich muss mich kurz setzen … Setz dich doch zu mir.',
        'Sonst höre ich Wünsche. Heute erfüllt sich meiner … Danke.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Hol sie heute in Ruhe ab.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nun hast du die Gegengabe. Ich halte mein Wort.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich denk auch draußen an die Aufträge. Das bin ich so gewohnt.',
        'Wir haben Zeit beim Gehen. Erzähl mir in Ruhe, was dich bewegt.',
        'Wenn Räder rollen, denke ich an die Wartenden. Hören sie’s auch?',
        'Kommt ein Schiff in Sicht, frag ich mich, wer am Ufer wartet.',
        'Blökt mich ein Lamm an, hör ich zu. Vielleicht hat es was zu sagen.',
        'Bei Lieferwegen prüfe ich erst, wie gut sie sind, dann die Länge.',
        'Auch bei Sonne nehme ich zur Sicherheit die Regenplane mit.',
        'Hast du viel zu tun? Nimm dir trotzdem Zeit zum Ausruhen.',
        'Ich hoffe immer auf die Worte „Genau das wollte ich haben!“',
        'An einem stillen Ort findet man leichter die richtigen Worte.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Keine Sorge, ich hab die Regenplane vor dem Gehen zweimal geprüft.',
        'Wenn du einen Regenmantel trägst, knöpf den Kragen gut zu.',
        'Verzögert Regen die Lieferung, gebe ich den Kunden Bescheid.',
        'Die Steine sind glatt. Geh ruhig langsam, ich bleib bei dir.',
        'Räder spritzen Schlamm auf. Gehen wir weiter innen.',
        'Überhör ich im Regen etwas, sagst du’s mir bitte noch mal?',
        'Wie lange es wohl regnet? Ich hab Zeit, dir zuzuhören.',
        'Bei Regen prüfe ich das Siegel zweimal, damit kein Wasser eindringt.',
        'Schuhe nass? Hinter dem Schalter liegt ein trockenes Tuch für dich.',
        'Beim Klang des Regens plaudere ich gern in Ruhe mit dir.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich hab auch einen Wunschzettel … {item}.',
        'Hältst du heute bei Gelegenheit Ausschau nach {item}?',
        'Auf {item} hoffe ich insgeheim schon seit Tagen.',
        'Auch ich wünsche mir etwas … {item}.',
        '{item} – vielleicht seh ich heute ja etwas davon.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Sterne wählen dich! Hol dir meine Gegengabe.',
        'Ein Stern auf meiner Karte erinnert mich an deine Gegengabe!',
        'Die Gegengabe ist bereit! Deine Hand löst das Siegel!',
        'Endlich bist du da! Ich bewache deine Gegengabe!',
        'Bei meinem Sternenstab! Diese Gegengabe ist nur für dich.',
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Wie gerufen! Mein Sternenstab ist auch wach!',
        'Ein Holzhammer? Seit wann kann der zaubern?',
        'Wo siehst du gern Sterne? Da bau ich ein Dachfenster.',
        'Der Zauberkreis … äh, das ist mein Fundamentplan.',
        'Dem Balken fehlt ein halber Zoll. Miss ruhig nach.',
        'Du fandest mich cool? … Sag das noch mal.',
        'Ich seh’s voraus … Das Dach muss einen Fuß weiter raus.',
        'Hörst du das Holz? Es sagt, der Nagel ist locker.',
        'Wenn mein Auge erwacht … He, lass die Augenklappe!',
        'Was willst du bauen? Den Spruch hab ich schon.',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Im Namen der Sterne nehme ich dein Geschenk an!',
        'Für mich? Jetzt hab ich den Spruch vergessen!',
        'Ich mag es sehr. Komm mal näher … Danke.',
        'Ich erkläre dein Geschenk zum größten Schatz des Tages!',
        'Das sahen nicht mal die Sterne voraus. Danke!',
        'Ich leg den Stab weg. Das nehm ich mit beiden Händen.',
        'Woher wusstest du, dass ich beim Zeichnen eine Pause brauch?',
        'Wie soll ich es nennen? Wie wär’s mit Morgenstern?',
        'Hab ich so gegrinst? Ich mag’s wirklich.',
        'Danke! Der Tag kriegt einen Stern im Kalender.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau das! Mein Wunschzauber wirkt … Danke!',
        'Nur die Sternschnuppe wusste es! Woher weißt du’s?',
        'Du hast es gefunden! Darf ich kurz heimlich grinsen?',
        'Ich wollte feierlich danken, aber ich freu mich so!',
        'Du erfüllst mir meinen Wunsch! Zauberst du auch?',
        'Zehn Skizzen gingen schief. Du bringst das Original!',
        'Genau das wollte ich! Unser Bündnis steht über allen!',
        'Endlich seh ich, worauf ich so lange gewartet hab. Danke!',
        'Du hast es erraten! Verrät mich die Augenklappe?',
        'Der Schatz meiner Träume … Kneif mich schnell!',
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Brich das Sternensiegel!',
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Du hast die Gegengabe! Bei den Sternen … ich bin nicht rot!',
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ich hab eine Gegengabe für dich. Magst du sie sehen?',
        'Ich wart auf dich und bind dem Hasen dreimal die Schleife!',
        'Hast du kurz Zeit? Ich geb dir die Gegengabe gern selbst.',
        'Komm deine Gegengabe holen. Ich hab lange überlegt.',
        'Hol die Gegengabe! Mein Häschen spitzt schon die Ohren!',
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hallo! Ich leg den Balken ab, sonst stoß ich dich.',
        'Sitzt die Schleife von meinem Häschen schief?',
        'Ich will ein Spalier für rosa Kletterrosen bauen.',
        'Schau, der Holzspan rollt sich wie eine Rose!',
        'Den Balken trag ich. Hütest du die Hasenohren?',
        'Eine Gartenschaukel für zwei … Schaukeln wir zusammen?',
        'Welches Rosa magst du? Ich mag das der Pfirsichblüte.',
        'Ich hab dem Häschen aus Resten einen Schaukelstuhl gebaut.',
        'Fühl mal, die Armlehne ist glatt wie ein Blütenblatt.',
        'Zwei Herzen auf der Bank … Ist das zu süß?',
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Kaum hab ich die Späne weg, schenkst du mir was! Danke!',
        'Für mich? Ich dachte, ich soll mit anpacken.',
        'Extra für mich ausgesucht? Mir glühen die Wangen.',
        'Ich liebe es! Schau mal her, kleines Häschen.',
        'Ich hab extra beide Hände frei gemacht. Danke fürs Geschenk!',
        'Danke, dass du an mich denkst! Jetzt hab ich Kraft.',
        'Für mich? Ich weiß gar nicht, wohin mit den Händen.',
        'Oje, ich musste gleich nachsehen, ob ich noch Späne dran hab.',
        'Jetzt hab ich nur gegrinst. Danke fürs Geschenk!',
        'Du hast Geschmack! Mir gefiel es auf Anhieb.',
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Letzte Nacht hab ich geträumt, du schenkst mir genau das!',
        'Du weißt noch, was ich wollte … Das freut mich so.',
        'Endlich! Mein Herz klopft lauter als mein Hammer!',
        'Mein Wunsch wird wahr! Darf ich dich umarmen?',
        'Ich hab’s dem Hasen zugeflüstert. Hast du’s gehört?',
        'Mein größter Wunsch! Ich muss mich kurz setzen.',
        'Ich hab so lange gehofft. Jetzt wein ich fast vor Freude!',
        'Genau das! Danke, mir schwitzen schon die Hände.',
        'Wie hast du’s gefunden? Erzähl von Anfang an.',
        'Das schreib ich auf. Du hast mir einen Traum erfüllt.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ich hab die Gegengabe sorgfältiger gewählt als rosa Bänder!',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bei der Gegengabe war ich nervöser als beim Balkenheben!',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe kostet keinen Heller. Greif zu!',
        'He, hol deine Gegengabe! Nur keine falsche Scheu!',
        'Deine Gegengabe hat kein Preisschild. Nur für dich!',
        'Nimm die Gegengabe! Unter Freunden doch keine falsche Scheu!',
        'Ich hab dir aus dem Norden eine Gegengabe mitgebracht!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, woher willst du Geschichten hören? Ich komm weit rum!',
        'Im Handel red ich Klartext. Frag ruhig drauflos!',
        'Da wollte mir einer Kupfer als Silber verkaufen! Ha!',
        'Ich bin drei Tage gelaufen. Die Sohlen sind fast durch!',
        'Lust auf Geschichten? Von guter Ware oder Fälschungen?',
        'Im Norden find ich den besten Tee mit geschlossenen Augen!',
        'Was war der frechste Preis, den du je gehört hast?',
        'Bleib zum Plaudern! Ich ruh auch mal die Füße aus.',
        'Bei Stoff fühl ich das Gewebe. Muster täuschen mich nicht!',
        'Ein guter Handel freut mich, ein gutes Gespräch noch mehr!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Da muss ich wohl kein Wechselgeld geben!',
        'Danke! Ich mag deine offene Art!',
        'So ein Geschenk von dir verkauf ich doch nicht!',
        'Selbst ich als Händlerin staune über dein gutes Auge! Danke!',
        'Das nehm ich gern! Den Gefallen merk ich mir.',
        'Danke! Du hast genau meinen Geschmack getroffen!',
        'Ich prüf jede Ware. Deine Geste ist auf den ersten Blick echt!',
        'Das nehm ich an und verkauf’s für keinen Preis!',
        'Danke! Dafür hat sich der weite Weg gelohnt!',
        'Du hast ein gutes Auge! Wer von uns wählt wohl besser?',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, das ist es! Wo hast du das aufgetrieben?',
        'So weit gereist, und dein Geschenk gefällt mir am besten!',
        'Du findest ja mehr als ich auf all meinen Reisen!',
        'Ich seh’s sofort! Genau der Schatz, den ich wollte!',
        'Für keinen Preis verkauf ich das, auch keinem König!',
        'Haha, kein großer Handel macht mich so froh!',
        'Nach all den Jahren unterwegs staun ich noch über dich!',
        'Meinen Wunsch kennst du besser als dein Kassenbuch!',
        'Mein Wort drauf! Mich, Selin, hast du jetzt zur Freundin!',
        'Danke! Daran denk ich noch auf langen Wegen und lache!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ich hab deine Gegengabe hier. Komm sie holen!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ha, für die Gegengabe zahlst du mir keinen Heller!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich plaudere unterwegs und hör mich nach den Preisen um!',
        'Ich liebe das Gut. Hier seh ich, wie gute Ware entsteht!',
        'Wolle prüf ich genau. Aus der Ferne urteile ich nicht!',
        'Legt ein Schiff an, will ich als Erste die seltene Ware sehen!',
        'Bei Erz hab ich Lehrgeld gezahlt. Erst prüfen, dann verhandeln!',
        'Über welche Ware willst du was hören? Raus damit!',
        'So weit ich auch reise, aufs Gut komm ich immer gern zurück!',
        'Wer meine Preise drücken will, beißt auf Granit!',
        'Im Osten schau ich mal, welche Stoffe gerade gefragt sind!',
        'Bei gutem Licht zeigt sich die Qualität der Ware!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen zieh ich unterwegs zuerst die Plane richtig fest!',
        'Plaudern wir im Regen! Von meinen Reisen hab ich viel zu erzählen!',
        'Den Mantel hab ich im Süden eingetauscht. Absolut dicht!',
        'Bei Regen geh ich lieber Umwege, als im Schlamm zu versinken!',
        'Kein Mantel? Stell dich unter! Nass reist sich’s schlecht!',
        'Bei Regen prüf die Ware doppelt. Nässe täuscht das Auge!',
        'Um Pfützen rum! Mit nassen Schuhen kommst du nicht weit!',
        'Du hörst mir sogar im Regen zu? Das nenn ich Freundschaft!',
        'Ich bin wohl mehr im Regen gereist als bei Sonne!',
        'Nach dem Regen erzähl ich dir, wie mir eine Plane als Dach diente!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Ich hab Geschichten aus aller Welt! Welche willst du hören?',
          'Du kommst vorbei? Grüß ruhig! Meine Stimme trägt, was?',
          'He, du da! Ja, genau du! Komm doch mal rüber!',
          'Ich bin Selin und sag’s überall! Preise gehören klar genannt!',
          'Ausrufer brauchen eine kräftige Stimme und scharfe Augen!',
          'Mein Winken erkennt man eine halbe Straße weit! Typisch Selin!',
          'Ruf doch mit! Mal sehen, wer lauter ist!',
          'Neugierig auf Geschichten aus Nord und Süd? Komm her!',
          'Der Arm wird lahm. Ich wink weiter, sonst verpass ich alte Freunde!',
          'Nicht vorbeigehen, kommt doch zum Plaudern!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ganz offen, heute wünsch ich mir {item}!',
        'Selbst unterwegs denk ich an {item}. Hast du was davon?',
        'Ich verrat dir gern meinen Wunschzettel! Hier, {item}!',
        '{item} – ich bin auf der Suche! Hast du was davon?',
        'So weit ich reise, mein Wunsch bleibt {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe ist fertig. Komm heute vorbei.',
        'Deine Gegengabe gibt’s kostenlos und ohne Feilschen.',
        'Hol die Gegengabe. Dafür brauch ich keine Waage.',
        'Heut merk ich mir nur eins! Denk an deine Gegengabe.',
        'Die Gegengabe ist bereit. Nimm sie heute im Vorbeigehen mit.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na? Glänzt meine frisch geputzte Messingwaage?',
        'Ob mich die Reise müde macht? Fragen wir die Waage.',
        'Hast du dich schon mal selbst gewogen? … Nur Spaß.',
        'Mal saß ich mit der Waage drei Kannen Tee lang im Trockenen.',
        'Schau in Ruhe hin, dann entscheide dich.',
        'Setz dich doch. Tee hab ich, nur etwas kühl.',
        'Gestern hab ich einen mit falschen Gewichten hinausgebeten.',
        'Seit zehn Jahren ist die Waage genauer als ich.',
        'Frag nur. Was ich weiß, sag ich dir ehrlich.',
        'Na, wen hast du vermisst? Mich oder meine Waage?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Erst mal wiegen … Ein Scherz. Danke!',
        'Das ist wirklich was Besonderes. Danke dir.',
        'Ein Geschenk? Da staunt sogar meine Waage!',
        'Danke. Das verkauf ich für kein Geld der Welt.',
        'So gut gewählt! Der Handel liegt dir im Blut.',
        'Das nehm ich gern. Nächstes Mal halt ich den Tee warm.',
        'Danke … Ganz ehrlich und diesmal ohne Scherz.',
        'Dir was schulden? Bei so einem Geschenk gern!',
        'Deine Geste wiegt mehr, als meine Waage schafft. Danke.',
        'Danke. Die Erinnerung begleitet mich auf Reisen.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ach … genau mein Wunsch. Wo hast du’s gefunden?',
        'Ich überleg noch und du erfüllst mir schon den Wunsch!',
        'Sonst rede ich gern, aber jetzt staune ich nur!',
        'So viel Freude hielte meine kleine Waage nicht aus!',
        'Danke … Lass mich vor Freude erst mal tief durchatmen.',
        'Ich wollte in der Stadt schauen. Das spart mir den Weg!',
        'Du erinnerst dich an meinen Wunsch. Wie schön.',
        'Wunderbar! Nächstes Mal geht das Getränk auf mich!',
        'Meine treue Waage wird heute viel Lob über dich hören!',
        'Wer findet die besten Sachen? Diesmal hast du gewonnen!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe wartet hier. Komm heute gern vorbei.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Na, hat die Gegengabe genug Gewicht für ein Dankeschön?',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Beim Spazieren lockere ich die Beine. Die Waage darf auch mit.',
        'Ob ein Lamm seine Hörner an meiner Waage wetzen würde?',
        'Was wiegt eine volle Lore? Ich kann’s recht gut schätzen.',
        'Seewind ist salzig. Danach putze ich meine Waage immer.',
        'Eine Runde um den Hof ist schöner als ein Tag auf Bergpfaden.',
        'Ah, da bist du! Ich wollt dir was erzählen … Schon vergessen!',
        'Bei gleich großen Früchten schätze ich das Gewicht leichter.',
        'Beim Abladen klingen Schritte anders. Hören wir nächstes Mal hin?',
        'Ich mag Sonne. Sogar die Messingwaage liegt dann warm in der Hand.',
        'Langsam, meine alten Knochen … Haha, so alt bin ich nicht!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ich hab die Waage in drei Tücher gepackt. Sie trägt mehr als ich!',
        'Zweimal geflickt, und der Regenmantel hält immer noch dicht.',
        'Bei Regen raste ich gern. Die Waage und ich lauschen den Tropfen.',
        'Was dieser Regen wohl wiegt? Meine Waage wäre überfordert.',
        'Geh langsam. Ich steh nach einem Sturz auf, die Waage leider nicht!',
        'Regen lädt zum Tee ein. Hast du Zeit zum Plaudern?',
        'Der Himmel in der Pfütze gefällt mir. Leider unverkäuflich.',
        'Bei Regen wäge ich den Weg gut ab. Schuhsohlen kosten auch Geld.',
        'Ein Dach für uns zwei und eine Waage reicht zum Unterstellen.',
        'Nach dem Regen prüf ich den Weg. Auch in Eile zählt jeder Schritt.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Grüß doch kurz! Dafür bleibt auch auf Reisen Zeit.',
          'Die Waage stimmt. Prüf sie gern selbst nach!',
          'Nur näher, ein Blick kostet doch nichts!',
          'Hast du meinen Gruß gehört? Na, winkst du auch zurück?',
          'Grüßen und Messing polieren brauchen beide Geduld.',
          'Kennst du die Geschichte der reisenden Waage? Komm, hör zu!',
          'Du kommst mir bekannt vor … Nur Spaß. Setz dich zum Plaudern!',
          'Ich wink einmal, und schon sind wir alte Bekannte.',
          'Faire Preise und ehrliches Gewicht. Dazu steh ich seit zehn Jahren!',
          'Wink ich öfter, gewinn ich vielleicht noch neue Freunde!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Unter uns, ich hätte gern etwas von der Liste … {item}.',
        'Der Waage hab ich’s schon erzählt. Ich hätte gern {item}.',
        'Selbst auf Reisen denke ich noch an {item}.',
        'Ich sag’s frei heraus. Auf meiner Liste hab ich {item}.',
        'Na, was wünsch ich mir wohl? {item}!',
      ],
    },
  },
  commerce: {
    female: {
      // 用途：蜜可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Klingeling! Deine Gegengabe ist fertig verpackt – hol sie dir schnell ab!',
        'Ich hab extra lang gesucht! Leg das Buch weg und mach dein Paket auf!',
        'Deine Gegengabe liegt am Tresen. Ich pass schon die ganze Zeit auf!',
        'He, ich hab ’ne Gegengabe für dich! Halt sie gut fest!',
        'Die Schleife sitzt schon! Wenn du nicht kommst, klingelt meine Glocke dich her!',
      ],
      // 用途：蜜可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Klingeling – endlich bist du da! Heute brummt die Einkaufsstraße!',
        'He, ich bin kein Kind! Ich bin die erwachsene Handelsleiterin, klar?',
        'Gerade drei Gassen abgelaufen und geklingelt! Gute Ware verdient gute Preise!',
        'Siehst du meine Messingglocke? Einmal geläutet, schon schauen alle Gäste her!',
        'Wer hängt das Schild so hoch? Auf Zehenspitzen kleb ich die Preise trotzdem gerade!',
        'Der heutige Aufschlag steht! Leg gefragte Ware aus, die geht weg wie nix!',
        'Finger weg vom Kopf! Ich bin klein, damit ich flinker bin – nicht zu jung!',
        'Du wirkst topfit heute! Lass uns alle Läden bis obenhin füllen!',
        'Ein Gast lobte eben unsere Läden – vor Freude bin ich zweimal um den Platz gerannt!',
        'Schade um gute Ware im Lager! Gib sie mir, ich verkauf sie zum Spitzenpreis!',
      ],
      // 用途：蜜可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, extra für mich ausgesucht? Das gefällt mir riesig, danke dir!',
        'Wie schick das ist! Das kommt nie ins Regal – das behalt ich für mich!',
        'Hehe, vielen Dank! Jetzt schwing ich meine Glocke mit doppeltem Schwung!',
        'Was für ein Gespür! Selbst ich als Handelsleiterin finde keinen Makel!',
        'Danke, dass du an mich denkst! Dafür dreh ich nachher zwei Extrarunden!',
        'Huch, so plötzlich ein Geschenk? Da kam meine Glocke fast aus dem Takt!',
        'Das liebe ich! Es bekommt den Ehrenplatz mitten auf meinem Schreibtisch!',
        'Danke dir! Wenn du so lieb bist, kann ich gar nicht schimpfen!',
        'Wow, wie hübsch! Ich dachte erst, du reichst mir ’ne neue Preisliste!',
        'Das vergess ich nicht! Danke, dass du immer so nett zu mir bist!',
      ],
      // 用途：蜜可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wahnsinn, genau mein heutiger Traumschatz! Du bist einfach spitze!',
        'Du hast meinen Wunsch erraten! Am liebsten würd ich dreimal hochhüpfen!',
        'Genau daran dachte ich die ganze Runde lang! Danke fürs Finden!',
        'Endlich halt ich’s in den Händen! Heute ist mein schönster Tag als Leiterin!',
        'Dass du dir sogar meinen kleinen Wunsch merkst – da werd ich fast rührselig!',
        'Super! Das mag ich gar nicht mehr loslassen – tausend Dank!',
        'Hör mal, vor Freude bimmelt sogar meine Glocke! Darauf hab ich gewartet!',
        'Ich wollte nach Feierabend selbst danach suchen, und du bringst es direkt!',
        'Danke! Das freut mich mehr, als wenn die ganze Straße ausverkauft ist!',
        'Keiner kennt mich so gut wie du! Diesen Schatz hüt ich ganz besonders!',
      ],
      // 用途：蜜可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt bereit – komm schnell und pack sie aus!',
      // 用途：蜜可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Übergeben! Meine Auswahl trifft sicher genau deinen Geschmack!',
      // 用途：大地图点击蜜可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich war grad in der Ladenstraße – die Gäste kleben an jedem Schaufenster!',
        'Klingeling! Ich teste, an welcher Ecke meine Glocke am weitesten trägt!',
        'Eben fragte ein Gast nach meinen Eltern – da hab ich ihm auf Zehenspitzen mein Abzeichen gezeigt!',
        'Mehr Parkplätze und Gasthöfe bringen so viel Kundschaft, dass die Regale kaum reichen!',
        'Bei Sonne durch die Gassen sausen ist herrlich – jedes Ladenschild glänzt!',
        'Vor der Bäckerei duftete es so gut, ich wurde noch vor den Gästen hungrig!',
        'Schau dir den Trubel an! Teure Ware ist da im Nu vergriffen!',
        'Kleine Schritte, aber auf meiner Runde übers Gut bin ich trotzdem die Schnellste!',
        'Am Blumenbeet überlegte ich, wie bunte Wimpel am neuen Laden aussehen würden!',
        'Gutes Geschäft erläuft man sich! Komm mit an die Ecke, wir prüfen die Besucherströme!',
      ],
      // 用途：大地图点击蜜可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ein bisschen Regen stoppt mich nicht! Regenmantel an, und die Glocke klingt weiter!',
        'Bei Regen flüchten Gäste in die Läden – perfekt, um gute Ware anzupreisen!',
        'Lach nicht über den langen Saum! Der ist extra gegen Spritzer, nicht zu groß!',
        'Markisen und Regale sind geprüft – alle Schachteln bleiben knochentrocken!',
        'Bei Regen ist es schön kühl. Nach zwei Runden bin ich nicht mal ins Schwitzen gekommen!',
        'Achtung, Pfützen! Bevor deine Schuhe nass werden, stell dich mit mir unters Dach!',
        'Wie die Tropfen auf die Markise prasseln – fast wie Goldmünzen in der Kasse!',
        'Ich reib die Messingglocke mit Öltuch ab – bloß kein Rost im Regen!',
        'Siehst du? Bei Regen stöbern die Gäste länger und kaufen sogar mehr!',
        'Nach dem Regen zählen wir zusammen, wie viel Gold die Läden heute gemacht haben!',
      ],
      // 用途：大地图点按有心愿的蜜可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Heute hätte ich furchtbar gern {item}!',
        'Klingeling – ich warte schon ganz gespannt auf {item}!',
        'Falls du {item} übrig hast, machst du mich superglücklich!',
        'Beim Rundgang dachte ich die ganze Zeit an {item}!',
        'Wunsch Nummer eins der Handelsleiterin heute: {item}!',
      ],
    },
    male: {
      // 用途：克洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist verbucht und liegt rechts auf dem Pult bereit.',
        'Ich habe eine Gegengabe für dich vorbereitet. Hol sie dir bei Gelegenheit ab.',
        'Diese Gegengabe passt zu deinen Vorlieben. Sie liegt jederzeit für dich bereit.',
        'Die Gegengabe ist versiegelt am Tresen. Vergiss nicht, sie mitzunehmen.',
        'Auch bei Gegengaben schätze ich Pünktlichkeit. Deine liegt schon bereit.',
      ],
      // 用途：克洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Du kommst genau richtig. Ich habe eben die Verweildauer der Gäste notiert.',
        'Teure Ware sofort vergriffen … Hm, genau innerhalb meines Preismodells.',
        'Laut Taschenuhr bleibt noch kurz Zeit bis zur Abrechnung. Prüfen wir den Bestand.',
        'Marktpreis plus Ladenprämie – die Marge je Artikel ist beachtlich.',
        'Die Umschlagsraten aller acht Läden stehen in der Tabelle. Schau sie dir gern an.',
        'Kundschaft und Regalplatz müssen passen. Jede leere Minute kostet Umsatz.',
        'Manche nennen mich kleinlich, doch saubere Kalkulation zahlt sich immer aus.',
        'Ich habe eben die Brillengläser geputzt und jedes Preisschild geprüft.',
        'Gefragte Waren im Laden bringen deutlich mehr Gewinn als der direkte Lagerverkauf.',
        'Möchtest du die Auffüll-Strategie anpassen? Ich ordne gern nach steigenden Preisen.',
      ],
      // 用途：克洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Danke für das Geschenk. Solche Gesten passen in keine Bilanz – ich schätze das sehr.',
        'Deine Wahl trifft genau meinen Geschmack. Vielen Dank für die Mühe.',
        'Hm, ich bewahre dieses Geschenk sorgfältig auf. Hab vielen Dank.',
        'Damit hatte ich nicht gerechnet, aber es freut mich wirklich sehr.',
        'Danke. Sonst rechne ich für alle anderen – heute stehe ich in deiner Schuld.',
        'Ich nehme es gern an. Trotz all der Arbeit denkst du an mich – das ist selten.',
        'Ausgezeichnete Qualität. Man sieht, dass du gezielt gewählt hast. Danke.',
        'Vielen Dank. Ich lege es in die Schublade neben meiner Taschenuhr.',
        'Genau im rechten Maß. Da lehne ich nicht ab – vielen Dank.',
        'Diese Geste merke ich mir. Die nächste Preisliste arbeite ich noch genauer aus.',
      ],
      // 用途：克洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau das habe ich heute gesucht. Dein Blick ist präziser als jede Kurve.',
        'Ich habe es nur beiläufig erwähnt, und du hast es dir gemerkt … Danke.',
        'Hm, ich bin ehrlich überrascht. Diesen Wunsch nehme ich dankbar an.',
        'Du triffst meine Vorlieben mit erstaunlicher Sicherheit. Vielen Dank.',
        'Kaum klappe ich die Taschenuhr zu, bringst du es vorbei. Ein glücklicher Tag.',
        'Dieses Geschenk wiegt schwer. Wie ich das aufwiege, muss ich kurz durchrechnen.',
        'Danke. Bei genau dem, was man sich wünscht, lächle selbst ich unwillkürlich.',
        'Das spart mir langes Suchen. Es gefällt mir ausgesprochen gut – danke.',
        'Ich habe unzählige Wahrscheinlichkeiten berechnet, doch dein Geschenk beruhigt mich am meisten.',
        'Genau darauf habe ich gehofft. Dafür trage ich heute eine eigene Zeile im Buch ein.',
      ],
      // 用途：克洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt bereit. Komm vorbei, wann es dir passt.',
      // 用途：克洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Übergabe abgeschlossen. Ich hoffe, diese Gegengabe nützt dir.',
      // 用途：大地图点击克洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich messe gerade die Besucherdichte. Parkplätze und Gasthöfe zeigen klare Wirkung.',
        'Ich habe es gestoppt: Von der Ecke bis zum Schaufenster brauchen Gäste im Schnitt zwölf Sekunden.',
        'Die teuren Waren waren sofort ausverkauft. Mein Preismodell stimmt auf den Punkt.',
        'Gutes Wetter. Ich prüfe die Lagerstapel hinter den Läden und schätze den Nachschubtakt.',
        'Ein einzelnes Zelt bringt nur wenig Bonus, doch in der Summe steigt der Zulauf spürbar.',
        'Nachmittags gehe ich stets durch die Geschäftsstraße. Eigener Augenschein schlägt jeden Bericht.',
        'Jeder neu eröffnete Laden stabilisiert den Geldfluss des gesamten Guts.',
        'Baust du das Marketing aus, wirkt der Multiplikator des Besucherbonus erst recht stark.',
        'Hm, der Laufweg hier funktioniert gut. Die Gäste verweilen länger als gestern.',
        'Meine Stichprobe ist fertig. Möchtest du meine Empfehlungen zur Optimierung hören?',
      ],
      // 用途：大地图点击克洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen beschlagen die Gläser leicht, aber den Ladenbetrieb prüfe ich trotzdem selbst.',
        'Der Regen bremst die Schritte, sodass Gäste sogar länger in den Läden bleiben.',
        'Die Taschenuhr steckt in der Innentasche. Feuchtigkeit darf das Werk nicht stören.',
        'Ohne Schirm stellst du dich besser kurz unter. Die Zahlen warten auch noch.',
        'Stetiger Regen, doch Markisen und Lagerräume halten die Nässe zuverlässig ab.',
        'Bei weniger Betrieb im Regen habe ich die Besucherzahlen mehrerer Gassen gegengeprüft.',
        'Das ruhige Prasseln eignet sich gut, um die Preisstufen für nächste Woche zu planen.',
        'Ich habe Regen- und Sonnentage verglichen: Solange die Regale voll sind, bleibt der Umsatz stabil.',
        'Der Boden ist rutschig. Achte beim Rundgang durch die Läden auf deinen Schritt.',
        'Klart es wieder auf, kommt der nächste Ansturm. Füllen wir die Regale rechtzeitig.',
      ],
      // 用途：大地图点按有心愿的克洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mein heutiger Wunsch auf der Liste: {item}.',
        'Falls du etwas übrig hast, hätte ich gern {item}.',
        'In meinem privaten Verzeichnis steht heute {item}.',
        'Wenn ich heute {item} sehe, bin ich vollauf zufrieden.',
        'Ganz offen gesagt: Ich hoffe heute auf {item}.',
      ],
    },
  },
  entertainment: {
    female: {
      // 用途：罗莎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe liegt bereit – nur mit deinem Namen darauf.',
        'Ich halte sie den ganzen Tag im Arm. Komm sie dir abholen!',
        'Deine Gegengabe ist bei mir. Niemand sonst durfte sie sehen.',
        'Beim Aussuchen dachte ich nur an dich. Nimm sie bitte an.',
        'Ich warte die ganze Zeit auf dich. Du vergisst mich nicht?',
      ],
      // 用途：罗莎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Endlich! Ich hab die Schritte an der Tür gezählt – für dich.',
        'Du kommst heute zuerst zu mir, ja? Ich trag’s im Kalender ein.',
        'Der beste Platz gehört dir. Jedem anderen sag ich: besetzt.',
        'In meinem Kalender steht dein Name auf wirklich jeder Seite.',
        'Spiel noch eine Runde mit mir. Nur eine – wirklich die letzte.',
        'Die Gäste wollen kaum gehen. Freut mich so – bleib du auch!',
        'Du warst eben woanders? Schon gut – Hauptsache, du bist zurück.',
        'Ich weiß, wo du gern sitzt und wie oft du gestern lachtest.',
        'Das Licht brennt, der Tee ist warm – jetzt fehlst nur noch du.',
        'Was gibt’s draußen schon? Hier ist alles da – bleib bei mir.',
      ],
      // 用途：罗莎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Das kommt in die Schublade, die nur ich kenne.',
        'Danke dir. Beim Aussuchen hast du an mich gedacht, stimmt’s?',
        'Ich lieb’s! Heut Abend schau ich’s an und lob dich hundertmal.',
        'Kein Geschenk von dir durfte je jemand anderes anfassen.',
        'Ich kreis heute im Kalender ein – mit dem größten Stern dazu.',
        'So lieb zu mir … da lass ich dich erst recht nicht gehen.',
        'Danke! Auch das Papier heb ich auf – mit deiner Schleife dran.',
        'Schenkst du mir was, glühen meine Wangen. Lach nicht über mich!',
        'Ich nehm’s gern! Zeigst du mir künftig jedes Geschenk zuerst?',
        'Du denkst wieder an mich, wie schön. Das halt ich immer fest.',
      ],
      // 用途：罗莎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Woher wusstest du das? Du beobachtest mich also doch immer!',
        'Beim Wünschen rief ich heimlich deinen Namen. Es hat geklappt!',
        'Ich dachte nur leise daran, schon bringst du’s. Wir passen so!',
        'Ich freu mich so … darf ich damit kurz zwei Runden tanzen?',
        'Darauf hoffte ich den ganzen Tag – direkt aus deiner Hand!',
        'Hier verstehst nur du mich. Niemandem sonst verrat ich was.',
        'Das stell ich auf den Tresen – jeder Blick erinnert an dich.',
        'Du merkst dir meinen Wunsch? Dann zieh ich in dein Herz ein!',
        'Danke! Heute änder ich das ganze Programm: Wir feiern dich!',
        'Mein Herz klopft so schnell. Bleib kurz, schau es mit mir an.',
      ],
      // 用途：罗莎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ich hab eine Schleife drum gebunden – holst du sie persönlich?',
      // 用途：罗莎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt gehört sie dir! Wenn du sie siehst, denk an mich, ja?',
      // 用途：大地图点击罗莎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich schnappe etwas Luft – und schau nebenbei, wo du heute überall warst.',
        'Die Gäste dort vergaßen sogar das Essen. Mit frischem Tee bleiben sie erst recht.',
        'Schau, die Gäste gehen zu meiner Spielhalle. Einmal drin, will kaum wer wieder raus.',
        'Der Kalender ist bis nächsten Monat voll – und jeder Tag hat Platz für dich.',
        'Der Wind weht mein Band zu dir hin. Siehst du? Sogar das will dir folgen.',
        'Ein Gast wollte morgen abreisen – da gab ich ihm gleich eine Einladung fürs nächste Mal.',
        'Ich stand ewig am Wegesrand, nur damit es wie ein Zufall wirkt, dich zu treffen.',
        'Geh ein bisschen langsamer – ich möchte noch ein paar Schritte neben dir gehen.',
        'Ich hab ein neues Kartenmischen geübt und will es als Allererstes dir zeigen.',
        'Im Kalender ist noch ein Feld frei. Spielst du heut Abend mit mir, füll ich’s aus.',
      ],
      // 用途：大地图点击罗莎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen ist wunderbar – dann bleiben alle Gäste drinnen bei mir, keiner hat es eilig.',
        'Kein Schirm dabei? Komm ruhig näher, mein Regenmantel reicht für uns beide.',
        'Der Kalender steckt in drei Lagen Öltuch – dein Name drin darf nicht verwischen.',
        'Bei dem Regen komm lieber in meine Spielhalle. Auch wenn’s aufhört, musst du nicht gehen.',
        'Eben malte ich einen Stern ins beschlagene Fenster – und gleich daneben dich.',
        'Sind deine Schuhe nass? Bei mir liegt längst ein trockenes Handtuch für dich bereit.',
        'Ich hör dem Regen gern zu. Und mit dir an meiner Seite noch tausendmal lieber.',
        'Im Regen hab ich eben drei Gäste reingeholt – die wollen jetzt bis abends spielen.',
        'Es ist glatt – halt dich an meinem Ärmel fest. Ich lass ganz bestimmt nicht los.',
        'Bis der Regen aufhört, bleib ich bei dir. Eigentlich darf es gern noch weiterregnen.',
      ],
      // 用途：大地图点按有心愿的罗莎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich hätte furchtbar gern {item} – am liebsten direkt von dir.',
        'Bringst du mir {item}? Ich möchte es nur von dir annehmen.',
        'Eine ganze Kalenderseite steht voll mit {item} – hast du’s gesehen?',
        'Bringst du {item} mit, bleibt der Platz neben mir allein für dich frei.',
        'Schließ ich die Augen, seh ich nur {item} – und natürlich dich.',
      ],
    },
    male: {
      // 用途：卢西有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist verpackt. Was drin ist? Rate gern einmal.',
        'Ich habe eine Gegengabe zurückgelegt. Hol sie bei Gelegenheit.',
        'Sie liegt hier. Noch länger warten, und ich verlang Gebühr.',
        'Ich wusste, dass du jetzt vorbeischaust. Nimm sie bitte mit.',
        'Die Gegengabe ist längst bereit – du musst nur zugreifen.',
      ],
      // 用途：卢西问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Willkommen. Du nahmst heute den linken Weg – hab ich recht?',
        'Nimm Platz. Dein Tee hat genau die rechte Wärme – frag nicht.',
        'Ich mogel nie. Ich merk mir nur kleine Gesten beim Ziehen.',
        'Der Gast dort sagte „noch eine Runde“ – zum siebten Mal.',
        'Runzelst du die Stirn, hältst du meist Trumpf. Nur als Tipp.',
        'Ich bin ganz ehrlich. Schau ruhig – im Ärmel steckt nichts.',
        'Manche finden mein Lächeln listig. Zu Unrecht – das liegt mir.',
        'Dreimal sauber gemischt. Möchtest du trotzdem noch abheben?',
        'Mit Gästen halte ich Sieg und Niederlage fein in der Waage.',
        'Meine Handschuhe sind weiß. Mein Herz … welche Farbe wohl?',
      ],
      // 用途：卢西收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Vielen Dank. Drei höfliche Floskeln bereit – keine nötig.',
        'Ein Geschenk – soll das Bestechung sein? Ich falle gern rein.',
        'Danke sehr. Diesen Gefallen notier ich mir samt Zinsen.',
        'Diesen Zug sah ich nicht kommen. Dein Punkt – ich nehm’s an.',
        'Wie aufmerksam. Ich zieh erst die Handschuhe aus vorm Öffnen.',
        'Sehr schön. Sag’s keinem Gast – sonst bestechen mich alle.',
        'Danke. Ausnahmsweise ganz ohne Umweg: Ich freue mich sehr.',
        'Du hast ein gutes Auge – bei Geschenken wie bei mir als Leiter.',
        'Vielen Dank. Nächstes Spiel lass ich dir einen Zug – nur einen.',
        'Genau nach meinem Sinn. Du beobachtest mich recht genau.',
      ],
      // 用途：卢西收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'So gut verborgen, und du hast es doch durchschaut. Danke.',
        'Genau das. Offenbar kanntest du längst meine verdeckte Karte.',
        'Ich sah gestern nur kurz hin – und du merktest es? Respekt.',
        'Danke sehr. Diesmal ist mein Lächeln echt, schau ruhig hin.',
        'Ich plante schon drei Züge dafür – du sparst mir alle drei.',
        'Das zahl ich dir gebührend heim. Keine Sorge, ganz aufrichtig.',
        'Sonst zeige ich keinen Wunsch im Gesicht. Wie kamst du drauf?',
        'Bei dieser Karte gebe ich mich geschlagen – und zwar gern.',
        'Daran dachte ich lang. Heut Abend spiel ich wohl zerstreut.',
        'Danke. Du bist die erste Person, die mich sprachlos macht.',
      ],
      // 用途：卢西回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe wartet – deck deine Karte selbst auf.',
      // 用途：卢西资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt ist sie dein. Auf dein Gesicht beim Öffnen freu ich mich.',
      // 用途：大地图点击卢西时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich gehe spazieren – und prüfe, wer heute wieder „letzte Runde“ schwört.',
        'Die zwei streiten, wer anfängt. Gleich kommen beide rüber und fragen mich.',
        'Drei Sätze übers Wetter am Wegesrand, schon zog es den Gast hinein.',
        'Mehr Parkplätze, mehr Stammgäste. Wem das wohl zu verdanken ist? Dir natürlich.',
        'Das dritte Mal, dass du diesen Weg zu mir nimmst. Ich zähle nicht – ich merk’s mir nur.',
        'Eben lobte ein Gast, wie elegant ich ihn gewinnen ließ. Ach, ertappt.',
        'Ich habe eine Münze in der Tasche. Kopf oder Zahl? Triffst du, lad ich auf Tee ein.',
        'Guter Wind heute – ideal zum Drachensteigen und um Gäste ins Haus zu bitten.',
        'Jemand wollte mein Kartenlesen lernen. Die Hälfte verriet ich, den Rest behielt ich.',
        'Jeder auf dem Gut hat kleine Eigenheiten. Deine behalte ich streng für mich.',
      ],
      // 用途：大地图点击卢西时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen fehlt den Gästen jeder Grund zum Heimgehen. Ich reiche nur warmen Tee.',
        'Du bist nass geworden. Trockne dich erst ab – gewinnen kann ich danach noch.',
        'Diesen Schauer sah ich kommen. Siehst du? Sogar einen Ersatzmantel hab ich dabei.',
        'Die Handschuhe stecken in der Innentasche. Mit Schlamm dran glaubt mir niemand Unschuld.',
        'Der Regen übertönt jedes Seufzen. Verlierer am Tisch sind dem Wetter recht dankbar.',
        'Pfützen voraus – geh bitte links von mir. Die Steinplatte rechts wackelt.',
        'Jemand wettete, der Regen hört gleich auf. Ich hielt dagegen – und habe gewonnen.',
        'Bei Regen lasse ich im Spiel öfter mal Gnade walten. Gäste zu halten geht vor.',
        'Der Mantel verdeckt meinen Frack. Heute wirke ich wohl richtig harmlos.',
        'Sobald es aufklart, sagen die Gäste „nur noch kurz“. Wetten wir darauf?',
      ],
      // 用途：大地图点按有心愿的卢西时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Fast peinlich zuzugeben: Heute wünsche ich mir {item}.',
        'Bringst du mir {item}, verrate ich dir einen Trick fürs nächste Spiel.',
        'Ich nenne Wünsche ungern laut. Nun gut – es wäre {item}.',
        'Eine kleine Wette? Ich setze darauf, dass du mir {item} bringst.',
        'Meine verdeckte Karte heute ist {item} – nur für deine Augen.',
      ],
    },
  },
  house: {
    female: {
      // 用途：琪珂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hehe, deine Gegengabe ist versteckt! Komm her, ich verrat’s!',
        'Deine Gegengabe hab ich! Wählst du links oder rechts?',
        'Die Kiste ist zu! Den Schlüssel? Ruf erst mal meinen Namen!',
        'Ich hab echt nicht reingelinst! Na gut, nur kurz geschüttelt.',
        'Hol sie bald ab – sonst steck ich Papierfrösche mit rein!',
      ],
      // 用途：琪珂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du! Ein Schlüssel am Bund ist falsch – rate welcher!',
        'Hehe, ich stand grad hinter der Tür, und du merktest nichts!',
        'Beim Haus erst Licht prüfen, dann Zugluft. Tipp geht aufs Haus!',
        'Dein vermisster Schlüssel? Ich war’s nicht – schau links nach!',
        'Bei Häusern irr ich nie! Bei Streichen … höchstens selten.',
        'Klopf mal an die Wand! Klingt sie dumpf, hält sie – ehrlich!',
        'Hübscher Eckzahn, oder? Lache ich süß, nimm dich in Acht!',
        'Was für ein Haus soll’s sein? Ich versprech: kaum Unfug heute!',
        'Das Miauen eben war ich! Und du hast echt danach gesucht!',
        'Jeder Schlüssel hat einen Namen – der hier heißt Querkopf!',
      ],
      // 用途：琪珂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Springt da gleich ein Scherz-Kasper raus?',
        'Oh, ein echtes Geschenk! Ich dachte schon, du erschreckst mich!',
        'Danke! Zur Belohnung spiel ich dir heute nur einen Streich!',
        'Voll toll! He, starr nicht so – ich werd gar nicht rot!',
        'So nett … da versteck ich deine Schuhe wohl lieber nicht!',
        'Hehe, das schließ ich ein – den Schlüssel trag ich am Hals!',
        'Danke! Ich schuld dir was – befiehl mir was … aber nur kurz!',
        'Keins deiner Geschenke hab ich je für ’ne Falle verbaut, echt!',
        'Her damit! Wie ernst du eben geguckt hast – voll niedlich!',
        'Hoho, auch einen Überraschungsangriff gelernt? Gefällt mir!',
      ],
      // 用途：琪珂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Huch, woher weißt du das?! Hast du in mein Heft gespickt?!',
        'Genau das! Will ich schon ewig – heute bleibst du verschont!',
        'Hui, diesmal hast du mich erwischt! Aber auf die schöne Art!',
        'Eigentlich wollt ich „egal“ sagen – dabei wollt ich genau das!',
        'Echt erraten?! Hier, meinen Glücksschlüssel leih ich dir heute!',
        'Danke dir! Ganz im Ernst – hier steckt null Streich drin.',
        'Damit geh ich schlafen! Heute mach ich niemandem mehr auf!',
        'Du gewinnst – der kleine Frechdachs gibt auf! Aber nur heute!',
        'Hätt ich einen Schwanz, würd er jetzt wie verrückt wedeln!',
        'Super! Ich geb dir gleich all deine versteckten Sachen zurück!',
      ],
      // 用途：琪珂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe wartet! Keine Sorge, null Fallen in der Box!',
      // 用途：琪珂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt ist sie dein! Pack aus – ich schau von weitem zu!',
      // 用途：大地图点击琪珂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich such den nächsten Bauplatz! Tritt mal hier drauf: eben, fest und voll in der Sonne!',
        'Pst, hinter der Säule da hab ich ein Bonbon versteckt – mal sehen, wer’s findet!',
        'Sieh das Fenster da: Abends fällt das Licht genau auf den Sessel. Hab ich ausgesucht!',
        'Hab grad an einer Tür geklingelt und bin gerannt … ätsch, hab nur dran gedacht!',
        'Steh kurz vor der Tür, dann merkst du’s: Wo du bleiben willst, stimmt das Haus!',
        'Schleichst so leise an – willst mich wohl erschrecken? He, das ist mein Trick!',
        'Jeden Schlüssel erkenn ich am Klang! Glaubst du nicht? Na los, teste mich!',
        'Du hast ein Blatt auf dem Kopf! … Hast echt hingefasst?! Hehe!',
        'Das Dach dort steht genau weit genug über – da kriegen die Blumen vorm Haus keinen Regen ab.',
        'Bin einer Katze die halbe Gasse nach – die sucht sich gemütlichere Plätze aus als jeder Mensch!',
      ],
      // 用途：大地图点击琪珂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen ist ideal zur Hausbesichtigung! Wo’s durchtropft, seh ich auf einen Blick!',
        'Nicht in die Pfütze treten! … Ups, die war ja gar nicht tief, hehe.',
        'In meiner Manteltasche sitzt ein Frosch! Ätsch, nur mein Schlüsselbund!',
        'Hörst du das Plätschern? Das Wasser läuft sauber ab – das Haus kriegt mein Okay!',
        'Hab grad eine Grimasse ans Fenster gemalt – leider hat der Regen sie weggespült!',
        'Komm schnell mit unters Vordach! Ich schüttel auch kein Wasser auf dich, versprochen!',
        'Im Regen rosten die Schlüssel sonst – hab sie alle tief eingesteckt!',
        'Bei Regen eine warme Lampe an, schon ist’s kuschelig! Probier das daheim aus!',
        'Zwei deiner Fußspuren sind schief! Es ist glatt, geh ein bisschen langsamer!',
        'Sobald der Regen aufhört, schauen wir, vor welcher Tür man den Regenbogen sieht!',
      ],
      // 用途：大地图点按有心愿的琪珂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich will {item}! Gibst du’s nicht her, lauf ich dir den ganzen Tag nach!',
        'Rate mal, was ich will! Ach egal – es ist {item}!',
        'Hast du {item}? Ich tausch’s gegen ein kleines Geheimnis!',
        'Wer mir heute {item} schenkt, kriegt garantiert keinen Streich ab!',
        'Diesmal flunker ich nicht – ich hätte echt gern {item}!',
      ],
    },
    male: {
      // 用途：诺恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist fertig. Keine Sorge, ordentlich verpackt.',
        'Deine Gegengabe liegt bereit. Papierkram hab ich dir erspart.',
        'Sie wartet schon eine Weile. Bald setzt sie noch Staub an.',
        'Meine Gegengabe ist ganz normal. Auf diesem Gut eine Rarität.',
        'Hol deine Gegengabe, wenn du Zeit hast. Liegt gut sichtbar da.',
      ],
      // 用途：诺恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Du bist da. Vorweg: Keine Badewanne mehr fürs Wohnzimmer.',
        'Jemand stellte das Bett zur Tür. Ich trank erst mal Wasser.',
        'Alle Schlüssel nach Nummer sortiert. Wenigstens hier Ordnung.',
        'Sechs Stehlampen in einem Raum – baut der drin Gemüse an?',
        'Krawatte schief? Die letzte Einrichtung ließ mich schwanken.',
        'Welches Haus willst du sehen? Ich geh direkt vor, ohne Umweg.',
        'Stuhl direkt zur Wand, für Ruhe. Na gut, wem’s gefällt.',
        'Bei Häusern frag mich. Bei Verrücktem auch – ich bin’s gewohnt.',
        'Ich mecker nicht gern – manche Dinge zwingen mich regelrecht.',
        'Grad Schlüssel übergeben. Mal keiner, der Schafe drin will.',
      ],
      // 用途：诺恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Ohne Schleife … äh, ich meine: vielen Dank.',
        'Danke. Praktisch und tadellos – das erlebe ich hier selten.',
        'Ich nehm es an. Endlich heute mal etwas völlig Sinnvolles.',
        'Das hast du überlegt gewählt, man sieht’s. Vielen Dank.',
        'Danke. Stell ich in Sichtweite – gut zum Durchatmen.',
        'Wäre nicht nötig gewesen. … Aber ja, es gefällt mir sehr.',
        'Erhalten. Große Worte liegen mir nicht, doch ich nutz es gut.',
        'Ich dachte schon, du testest mich mit Dekoplänen. Danke.',
        'Danke. Dein Geschmack ist bodenständig – das spart mir Nerven.',
        'Das merk ich mir. Bei kniffligen Sachen komm direkt zu mir.',
      ],
      // 用途：诺恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau das. … Moment, stand mir das etwa auf der Stirn?',
        'Du hast’s dir gemerkt? Zugegeben – da gibt’s nichts zu meckern.',
        'Danke, das suchte ich lang. Heute beklage ich mich mal nicht.',
        'Ich sagte es nur beiläufig, und du bringst es? Wirklich …',
        'Genau, was ich wollte. So reibungslos – fast ungewohnt.',
        'Danke. Heute verkrafte ich sogar eine Wanne im Wohnzimmer.',
        'Ich freu mich. Mein Gesicht sieht immer so aus, glaub mir.',
        'Das wollte ich schon ewig. Ernsthaft – vielen Dank.',
        'Viel verlässlicher als manche Hausbesitzer. Gefällt mir sehr.',
        'Wollt es selbst holen. Weg gespart – und Tag gerettet.',
      ],
      // 用途：诺恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist fertig. Komm sie holen, ich warte hier.',
      // 用途：诺恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Übergeben. Falls etwas nicht passt, sag mir einfach Bescheid.',
      // 用途：大地图点击诺恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich prüfe Hausnummern. Einer hängte seine kopfüber auf – nennt er Kunst.',
        'Dort stehen Blumentöpfe in Reih und Glied genau vor der Tür. Soll ich was sagen?',
        'Fehlt ein Schlüssel, schlafe ich nicht. Gut, heute sind alle da.',
        'Das Haus da: gute Lage, sauberer Weg. Ausnahmsweise bin ich sprachlos.',
        'Eben fragte ein Gast, ob man nur das Dach kaufen kann. Ich verwies auf Zelte.',
        'Kurze Runde draußen. Noch ein Blick auf diese Blumentapete, und ich brauch eine Sonnenbrille.',
        'Die Katze saß zehn Minuten an meinem Schuh – ruhiger als die meisten Gäste.',
        'Hauptsache, man wohnt gut – muss kein Palast sein. Außer, du hast wirklich einen.',
        'Jemand fragte, ob die Hand in der Tasche cool sein soll. Nein, da ist es warm.',
        'Welches Haus willst du ansehen? Wenn’s auf dem Weg liegt, schließ ich dir auf.',
      ],
      // 用途：大地图点击诺恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen. Jemand legte draußen einen Teppich aus – da will ich gar nicht hinsehen.',
        'Dachrinnen geprüft, Wasser läuft ab. Endlich mal eine gute Nachricht heute.',
        'Sind deine Fenster zu? Falls nicht – Schlüssel hab ich, ich lauf kurz rüber.',
        'Diesen Regenmantel hab ich nicht ausgesucht. Bitte keinen Kommentar zur Optik.',
        'Es ist glatt, achte auf den Weg. Ein Sturz im Protokoll muss nicht sein.',
        'Jemand schleppte zum Waschen sein Sofa in den Regen. Ich hab abgeraten, echt.',
        'Nasse Krawatten knittern – steckt in der Tasche. Tu einfach so, als sähest du’s nicht.',
        'Regenwetter gehört ins Haus. Merkwürdig nur, dass wir beide draußen stehen.',
        'Alle Schlösser sind geölt – da klemmt auch bei Regen nichts, keine Sorge.',
        'Sobald es aufhört, überrede ich das Haus da drüben, den Teppich reinzuholen.',
      ],
      // 用途：大地图点按有心愿的诺恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Heute hätte ich gern {item}. Ziemlich normaler Wunsch, oder?',
        'Falls du etwas {item} übrig hast, nehme ich es gern an.',
        'Ganz sachlich: Mir fehlt heute {item}.',
        'Bitte keine seltsame Deko – {item} wäre genau richtig.',
        'Lang überlegt, bleibt dabei: Ich wünsche mir {item}.',
      ],
    },
  },
};
