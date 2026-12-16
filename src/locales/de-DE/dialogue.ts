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
      returnPrompts: ['Gegengabe versiegelt. Bitte Empfang bestätigen.', 'Paket zur Abholung erfasst. Abholung freigegeben.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Arbeitsroboter Suixu online. Übergabe abgeschlossen.',
        'Rundgang beendet. Arbeitsprotokoll geladen.',
        'Nachtbetrieb aktiv. Warte auf deinen nächsten Befehl.',
        'Tonempfang normal. Verfügbare Aktionen bereit.',
        'Protokolle abgeglichen. Die Nachtplanung kann beginnen.',
        'Einsatzdaten empfangen. Bitte wähle eine Aufgabe.',
        'Saatbeutelnummer bestätigt. Anleitungsmodul wartet.',
        'Willkommen zurück. Das Nachtprotokoll ist abrufbar.',
        'Hörsensor kalibriert. Bitte Anweisung erteilen.',
        'Nachtschichtterminal aktiv. Suixu übernimmt die Wache.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Geschenk empfangen. Privatprotokoll aktualisiert. Danke.',
        'Empfängerin bestätigt. Privatfach geöffnet.',
        'Das Gefühlsmodul meldet Freude. Danke für das Geschenk.',
        'Artikel in Verwahrung. Ich sehe ihn mir nach Schichtwechsel an.',
        'Geschenk erfasst. Ich habe Platz dafür geschaffen.',
        'Geschenk geprüft. Dein Name wurde erfasst.',
        'Geschenk angenommen. Eintrag in Suixus Gefühlsprotokoll ergänzt.',
        'Privatfachstatus aktualisiert. Vielen Dank.',
        'Oberfläche gescannt. Deine Aufmerksamkeit ist angekommen.',
        'Gespeichert und als Geschenk markiert.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wunscheintrag passt. Vorrangig im Privatfach gelagert.',
        'Abgleich abgeschlossen. Genau darauf habe ich gewartet. Danke.',
        'Wunscharchiv aktualisiert. Dieses Geschenk erhält einen eigenen Eintrag.',
        'Vollständige Übereinstimmung. Wunsch erfüllt.',
        'Heutiger Wunsch erfüllt. Vielen Dank für die Ausführung.',
        'Wunschsuche abgeschlossen. Du hast den richtigen Artikel gefunden.',
        'Eintrag gespeichert. Wunschstatus auf Freude gesetzt.',
        'Der Artikel stimmt mit den Daten überein. Freude hält an.',
        'Privatarchiv aktualisiert. Der Empfangszeitpunkt wird gespeichert.',
        'Anzeige auf Feiermodus umgeschaltet. Danke.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Gegengabemodul hat das Paket versiegelt. Bitte abholen.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Empfang bestätigt. Gegengabe protokolliert.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Gegengabe geprüft. Warte auf Abholung.', 'Paket bereit. Bitte Empfang bestätigen.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hengchi online. Einsatzterminal synchronisiert.',
        'Nachtrundgang abgeschlossen. Diagnose unauffällig.',
        'Schicht übernommen. Bitte wähle eine Aktion.',
        'Protokoll der Vorschicht gelesen. Terminal wartet.',
        'Überwachungskanal verbunden. Bitte Anweisung erteilen.',
        'Diagnosebrett kalibriert. Einsatzdaten geladen.',
        'Nachtplan aktualisiert. Hengchi hält Wache.',
        'Selbstprüfung abgeschlossen. Der Interaktionskanal bleibt offen.',
        'Besuchssignal empfangen. Bedienfeld bereit.',
        'Nachtübergabe abgeschlossen. Warte auf Besuchsanfrage.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Artikel gebucht. Als Privatgeschenk erfasst. Danke.',
        'Empfang bestätigt. Diagnose lautet … Freude.',
        'Verpackung geprüft. Geschenk im Privatarchiv eingetragen.',
        'Geschenk gescannt. Ins Privatfach der Werkzeugtasche gelegt.',
        'Herkunft bestätigt. Danke für deine Mühe.',
        'In meiner Werkzeugtasche verstaut. Als Privatgeschenk erfasst.',
        'Unerwartete Eingabe erkannt. Bestätigt als Geschenk. Danke.',
        'Messung abgeschlossen. Geschenk verstaut.',
        'Geschenk empfangen. Eintrag dauerhaft gespeichert.',
        'Empfang bestätigt. Danke, dass du es für Hengchi aufgehoben hast.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wunschliste passt. Zur besonderen Aufbewahrung markiert.',
        'Wunschartikel geprüft. Danke für die genaue Erkennung.',
        'Volle Übereinstimmung. Meine Prognose zeigt eine erfreuliche Abweichung.',
        'Artikel passt zum Wunscharchiv. Eintrag angeheftet.',
        'Wunschartikel eingetroffen. Suche beendet.',
        'Der Artikel steht auf meiner Wunschliste. Bestätigt. Danke.',
        'Volltreffer erkannt. Das Gefühlsmodul möchte erneut danken.',
        'Archivabgleich erfolgreich. Privatfach dafür geleert.',
        'Wunschartikel verstaut. Darf ich die Verpackung behalten?',
        'Signal für Wunscherfüllung erkannt. Dauerhaft gespeichert.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Gegengabe verpackt. Abholung bereit.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Abholung bestätigt. Gegengabe archiviert.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Warte noch. Deine Gegengabe steht heute ganz oben auf meiner Liste.',
        'Deine Gegengabe liegt unter den Auftragszetteln. Hol sie ab.',
        'Heute bist du mal mit Empfangen dran. Komm her!',
        'Wenn du hier fertig bist, komm bei mir vorbei.',
        'Deine Gegengabe ist eingepackt. Es fehlt nur deine Unterschrift.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du. Die heutigen Zettel sind sortiert. Einen kann ich noch einschieben.',
        'Langsam! Du siehst aus, als hättest du gleich drei Dinge zu sagen.',
        'Trink erst einen Schluck Wasser. Was ist am dringendsten?',
        'Heute früh überschnitten sich zwei Aufträge. Es hat ewig gedauert, sie auseinanderzuziehen.',
        'Hast du gestern wieder die spätere Aufgabe zuerst erledigt? Nur geraten.',
        'Lass den Stapel liegen. Sonst sortiere ich bis mittags.',
        'Heute ist es windig. Zwei Zettel musste ich über den halben Hof jagen.',
        'Du willst umplanen? Sag Bescheid, ich sortiere neu.',
        'Sieh dir meine Schrift an. Wenn ich schnell schreibe, kann ich sie selbst kaum lesen.',
        'Schon fertig? Setz dich ruhig kurz, auch wenn noch was ansteht.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Ich dachte, da gibt jemand einen Auftrag ab.',
        'Moment, ich lege den Stift weg … So, her damit.',
        'Mit deiner eigenen Liste bist du noch nicht fertig, und trotzdem denkst du an mich.',
        'Ich packe es heute Abend in Ruhe aus. Lach mich bitte nicht aus.',
        'Danke! Das kommt ganz oben auf meine Liste.',
        'Äh … was wollte ich sagen? Ach, danke.',
        'Endlich liegt mal etwas auf meinem Tisch, das keine Arbeit ist.',
        'Hast du das ausgesucht? Schön! Hierhin damit, neben die Zettel.',
        'Da bist du mir zuvorgekommen. Ich wollte dir auch mal was schenken.',
        'Ich nehme es gern. Bleib doch nicht stehen, setz dich.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ist das … was ich neulich erwähnt habe? Du hast wirklich danach gesucht?',
        'Warte, sag noch nichts. Lass mich erst schauen.',
        'Es stand immer ganz unten auf meiner Liste, für später mal …',
        'Ah! Mein ganzer Plan ist durcheinander. Du bist schuld!',
        'Woher wusstest du das? Ich hab es nur einmal nebenbei erwähnt!',
        'So, heute plane ich nichts mehr. Ich schaue nur noch das hier an.',
        'Meine Hände zittern … schau bitte weg.',
        'Das hatte ich ewig auf der Liste, und du erledigst es einfach.',
        'Dafür brauche ich einen guten Platz … hier? Nein, hier.',
        'Jetzt rückt meine Schuld bei dir auf der Liste ganz nach oben.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bei mir. Komm vorbei, wenn du fertig bist.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du sie? Dann streiche ich den Punkt.',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Frische Luft! Vom Sortieren flimmert mir schon alles.',
        'Schau, die Schafe stehen sogar beim Trinken Schlange!',
        'Hab gezählt: Heute ist mehr los im Hof als gestern.',
        'Die Bank am Teich! Wenn alles sortiert ist, setz ich mich hin.',
        'Die Lore ist pünktlicher als so mancher hier.',
        'He, nicht aufs Gras! Das Feldteam hat’s gerade gesagt.',
        'Psst: Zwei Zettel stecken noch in meiner Tasche.',
        'Kurz Sonne tanken, dann geht das Sortieren leichter.',
        'Na, was steht ganz oben auf meiner Liste? Sag ich nicht!',
        'Eine Runde, dann weiß ich, wer frei ist und wer zu tun hat.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Die Zettel bleiben trocken! Dreifach in Wachspapier.',
        'Bei Regen ist der Hof leer. Da sortiert es sich gut!',
        'Huch, eine Pfütze! Nicht lachen, zieh mich raus!',
        'So ein Guss! Die Arbeit draußen muss erst mal warten.',
        'Hör mal, das prasselt, als würde wer auf Aufträge drängen!',
        'Wo ist dein Regenmantel? Ab unters Dach, ich warte hier.',
        'Auch bei Regen plane ich, was morgen zuerst dran ist!',
        'Meine Kapuze tropft. Ich schreibe schon ganz schief!',
        'Der Teich ist gestiegen. Da drüben ist heute viel zu tun!',
        'Komm nach dem Regen. Wir teilen uns die übrigen Zettel.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Psst! Heute ganz oben: {item}!',
        'Rat mal, was ganz unten steht: {item}!',
        '{item}! Dann flutscht die Liste nachher!',
        'Ach, {item} … Nur so, kein Auftrag!',
        'Privat, kein Auftrag: Ich will {item}.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe liegt in Schublade drei. Hol sie ab, dann trage ich es ein.',
        'Eine private Sache: Deine Gegengabe ist heute abholbereit.',
        'Hier liegt die Gegengabe. Bitte prüfe den Empfänger.',
        'Ich habe die Gegengabe für heute eingetragen. Bitte komm sie holen.',
        'Dein Geschenk steht noch offen in meiner Rechnung. Bitte hol die Gegengabe.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hallo. Gibst du einen Auftrag ab oder kommst du nur vorbei?',
        'Einen Moment, ich beende die Zeile … Gut, sprich.',
        'Mit „morgen“ meinst du den Morgen oder den ganzen Tag?',
        'Die Tinte ist verlaufen. Ich muss die Seite abschreiben.',
        'Dreimal geprüft, und gestern war es bloß ein Schreibfehler. Meiner.',
        'Wenn du „das da“ sagst, zeig bitte darauf.',
        'Setz dich. Ohne Buchhaltung bin ich weniger streng.',
        'Die Tinte geht aus. Hast du einen Stift dabei?',
        'Ich war eine Viertelstunde früher da und bin immer noch nicht fertig.',
        'Deine letzte Änderung habe ich schon eingetragen.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ist das … für mich? Warte, ich klappe erst das Buch zu.',
        'Danke. Soll ich das Datum eintragen? … Nein. Gewohnheit.',
        'Empfangen. … Ich meine, vielen Dank.',
        'Sehr ordentlich verpackt. So gefällt mir das.',
        'Das bleibt bei mir und kommt nicht ins Geschäftsbuch.',
        'Hm. Ich bekomme selten Geschenke und weiß nicht recht, wie ich es annehmen soll.',
        'Danke. An das Datum auf dieser Seite werde ich mich erinnern.',
        'Ich dachte, du willst einen Auftrag ändern. Wie schön.',
        'Leg es hierhin … oder gib es mir lieber direkt.',
        'Vielen Dank für den Umweg. Das rechne ich dir an.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau das habe ich gemeint. Form und Farbe stimmen.',
        'Du hast dir sogar die Einzelheiten gemerkt?',
        'Moment, ich muss das prüfen … Es ist echt.',
        'Das hatte ich hinten im Buch eingetragen und wieder gestrichen.',
        'Sonst verliere ich nie mitten im Satz den Faden … Danke. Danke.',
        'Du erinnerst dich genauer als ich. Das ist mir etwas peinlich.',
        'Ich wollte es nächsten Monat kaufen. Der Plan ist hinfällig.',
        'Wo ist mein Stift? Ach, der kann warten.',
        'Mir fehlen die richtigen Worte. Stell dir vor, ich hätte dir vielfach gedankt.',
        'In diese Seite mache ich ein Eselsohr.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Bitte hol sie ab.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Übergabe abgeschlossen. … Danke fürs Annehmen.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich erfasse das Wetter. Sonnig, leichter Wind, unauffällig.',
        'Das Buch ist zu. Beim Gehen denk ich kaum an die Einträge.',
        'Die Lore braucht hin und zurück fast immer gleich lang.',
        'Sieh die Furchen. Kerzengerade. Das gefällt mir.',
        'Ein Schaf kam ein Stück mit. Ich habe es nicht erfasst.',
        'Ein guter Zeitpunkt, um die heutigen Einträge durchzugehen.',
        'Du gehst auch spazieren? Gut. Gehen wir in dieselbe Richtung?',
        'Die Kisten am Lager stehen so ordentlich. Ich sah zweimal hin.',
        'Ich suche einen flachen Stein als Schreibunterlage.',
        'Ein vergessener Auftrag! … Zum Glück nur ein Gedanke.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ich habe den Regenmantel bis oben zugeknöpft.',
        'Das Buch liegt innen an der Brust. Es bleibt trocken.',
        'Bei Regen verläuft die Schrift. Heute nur Bleistift.',
        'Hier steht Wasser. Bitte tritt in meine festen Spuren.',
        'Der Regen begann um acht Uhr. Ich habe es vermerkt.',
        'Vieles draußen muss warten. Ich ändere die Termine einzeln.',
        'Der Regen ist laut. Wiederholst du das bitte?',
        'Ein Schirm? Im Regenmantel habe ich beide Hände frei.',
        'Die Pfütze verzerrt mein Bild. Ich schaue trotzdem hin.',
        'Eine Hofrunde noch vor Regenende. Aus Gewohnheit.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Eine Privatsache. Ich wünsche mir {item}.',
        'Hinten im Buch: {item}. Mein Wunsch.',
        'Eintrag: {item}, Privatbedarf heute.',
        'Wenn’s passt, hätte ich gern {item}.',
        'Ich meine ganz genau {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Einen Moment bitte. Deine Gegengabe möchte ich dir persönlich geben.',
        'Die Gegengabe liegt beim Kartenbuch. Warte, ich hole sie.',
        'Heute bin ich mit dem Schenken dran. Komm bitte vorbei.',
        'Dein letztes Geschenk steht immer auf meinem Tisch. Jetzt bin ich dran.',
        'Komm auf einen Besuch vorbei und nimm die Gegengabe mit.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Komm herein. In der Sonne ist es heiß, stell dich erst in den Schatten.',
        'Die Schlüssel hängen wieder zusammen … Warte, ich entwirre sie.',
        'Die neue Hilfskraft packt gut an und spricht wenig.',
        'Wer hat heute früh das Kartenbuch hier aufgeschlagen? Das spart mir Zeit.',
        'Hast du schon gegessen? In der Küche ist noch Suppe.',
        'Jemand hatte heute Rückenschmerzen. Ich habe ihn zum Ausruhen heimgeschickt.',
        'Setz dich ruhig. Der Tee ist frisch.',
        'Das Osttor klemmt etwas. Ich lasse es reparieren.',
        'Du siehst heute richtig gut aus. Ist etwas Schönes passiert?',
        'Magst du Sonne oder Regen lieber? Ich mag Regen.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? … Danke, gib es mir bitte in die Hand.',
        'Du bist zu freundlich. Es gefällt mir sehr.',
        'Normalerweise richte ich etwas für andere her. Jetzt weiß ich selbst nicht, wie ich reagieren soll.',
        'So sorgfältig eingepackt. Ich mag es kaum öffnen.',
        'Danke, es kommt auf meinen Tisch. Dort sehe ich es jedes Mal.',
        'Ach, sieh nur. Jetzt sind mir sogar die Schlüssel heruntergefallen.',
        'Von diesem Geschenk muss ich der Belegschaft erzählen.',
        'Schön. Beim Aussuchen hast du ein besseres Auge als ich.',
        'Danke, dass du an mich gedacht hast. Trink noch Tee, draußen ist es heiß.',
        'Ich nehme es gern. Beim nächsten Besuch genügt es, wenn du selbst kommst.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ist das … wovon ich an jenem Tag sprach? Ich dachte, niemand hätte es gehört.',
        'Mir fehlen gerade die Worte. Verzeih.',
        'Ich habe in mehreren Läden gesucht. Wo hast du es gefunden?',
        'Warte bitte. Ich möchte mich setzen und es in Ruhe ansehen.',
        'Wie soll ich dir nur danken? Lach mich nicht aus.',
        'Genau wie erhofft. Sogar schöner.',
        'Ich wollte suchen, wenn ich irgendwann die Zeit dafür finde.',
        'Das kommt in den abgeschlossenen Schrank.',
        'Sogar an meinen Wunsch hast du gedacht. Jetzt werde ich verlegen.',
        'Heute ist wirklich ein schöner Tag. Danke.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Komm sie holen.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt gehört es dir. Trag es vorsichtig.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich sehe nach den Leuten. Heute sind alle noch munter.',
        'Die ersten Blüten sind da. Ich schneide welche für den Tisch.',
        'Die Schlüssel klimpern. So hören alle, dass ich komme.',
        'Auf dem Feld ist es heiß. Ich lasse kühlen Tee bringen.',
        'Am Teich weht es kühl. Setz dich hin, wenn du müde bist.',
        'Im Album sieht der Hof aus wie an deinem ersten Tag.',
        'Heute klingt alles so friedlich auf dem Gut. Das beruhigt.',
        'Geh ein wenig langsamer. Im Hof gibt es viel zu sehen.',
        'Das Lagertor braucht Öl. Ich denk dran.',
        'Bei dem Wetter könnten wir draußen zu Abend essen.',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet. Du weißt ja, ich liebe solches Wetter.',
        'Alter Mantel. Die Ärmel werden feucht. Das macht nichts.',
        'Alle sind unters Dach gegangen. Jetzt ist der Hof ganz still.',
        'Hör mal, der Regen aufs Lagerdach. Schöner als Musik.',
        'Es ist glatt. Halt mich … ach, ich halte dich.',
        'Heute gießt der Regen. Das Feldteam kann sich ausruhen.',
        'In der Küche gibt’s Ingwersud für alle, die nass wurden.',
        'Im Regen wirkt das Gut wie frisch mit Tusche gezeichnet.',
        'Die Eimer unterm Dach sind voll. Das reicht für morgen.',
        'Komm aus dem Regen. Hier drüben stehst du trocken.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Das Laub kommt auf den Haufen, später zum Kompost am Feld.',
          'Durch einen sauberen Hof gehen alle lieber.',
          'Siehst du? Hier ist schon gekehrt. Dort fege ich noch.',
          'Der Besen ist frisch gebunden. Er raschelt so schön.',
          'Ein Stück zur Seite, bitte, sonst stauben deine Schuhe ein.',
          'Einmal am Tag fegen. So merkt man, dass jemand den Hof pflegt.',
          'Bei dieser Platte denke ich an mein erstes Jahr auf dem Gut.',
          'Die anderen wollen übernehmen. Ich fege einfach gern selbst.',
          'Ein sauberer Eingang empfängt Gäste gleich viel schöner.',
          'Noch dieses Stück, dann lade ich dich zum Tee ein.',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Etwas verlegen … Ich hätte gern {item}.',
        'Hättest du Zeit, {item} zu suchen?',
        'Auf dem Tisch ist Platz für {item}.',
        'Heut mal was für mich: {item}.',
        'Regen und dazu {item}. Wie schön.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, für deine Gegengabe habe ich drei Tage gebraucht. Nimm dir Zeit beim Ansehen!',
        'Die Karte kann warten. Hier, deine Gegengabe.',
        'Komm her. Rate mal, was ich für dich ausgesucht habe!',
        'Ständig beschenkst du mich. Jetzt nimm auch meine Gegengabe.',
        'Deine Gegengabe ist fertig. Beim Auspacken will ich dabei sein.',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Du kommst gerade recht! Sieh dir mit mir den Weg hier an.',
        'Rate mal, wie breit der Nordhang ist. Ich habe ihn heute vermessen.',
        'Was hast du mit dem Gelände vor? Erzähl, vielleicht fällt mir was ein.',
        'Gestern habe ich ewig mit den Leuten vom Nachbargut geredet und einiges gelernt.',
        'Der Wind rollt die Karte wieder auf. Halt mal eine Ecke fest.',
        'Was treibst du so? Tagelang warst du nicht hier.',
        'Ich habe eine Idee. Hör mich an, bevor du den Kopf schüttelst.',
        'Mir tun die Beine weh, und der Westhang ist noch nicht mal fertig vermessen.',
        'Feine Klamotten! Wo hast du die her?',
        'Nick nicht bloß. Was hältst du davon?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Das packe ich gleich vor deinen Augen aus.',
        'Du sagst wenig, aber du denkst an mich.',
        'Danke! Heute erzähle ich es jedem.',
        'Gut gewählt. Besser als der Laden vom letzten Mal.',
        'Ich wollte dir gerade die Karte zeigen, aber du warst schneller.',
        'Ja, guter Geschmack. Ich sag doch, wir verstehen uns.',
        'Für mich? Na dann nehme ich es mit Freuden.',
        'Das ist gut. Genau so etwas hat mir gefehlt.',
        'Danke! Das nächste Getränk geht auf mich.',
        'Warte, ich suche Platz. Alles liegt voller Karten.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Woher wusstest du das? Ich habe es dir nur einmal erzählt!',
        'Das ist es! Das wollte ich schon lange haben. Du bist großartig!',
        'Warte, lass mich sehen … Ja, das ist es!',
        'Alle meine vorbereiteten Worte sind wie weggeblasen.',
        'Jetzt schulde ich dir einen großen Gefallen. Merk dir das.',
        'Nächsten Monat wollte ich selbst suchen. Du warst schneller.',
        'Du hast mir zugehört? Ich dachte, es ginge zum anderen Ohr wieder raus.',
        'Rühr dich nicht. Den Augenblick will ich mir merken … Danke!',
        'Heute prahle ich damit bei jedem. Halt mich bloß nicht auf.',
        'Du hast gewonnen. Sag schon, welches Gelände soll ich dir ansehen?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist ausgesucht. Komm und beurteile meinen Geschmack!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Und? Habe ich gut gewählt?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Na, auch unterwegs? Gut, mir ist gerade was eingefallen!',
        'Feld, Schafstall, Teich. Passt doch gut, oder? Mein Entwurf!',
        'Wie wär’s mit einem Sonnendach auf dem Platz am Stollen?',
        'Ich hab mit dem Schaf geredet. Es hat mich ignoriert!',
        'Der Hof war eben drei Schritte länger als zuletzt. Seltsam.',
        'Siehst du die Wolken übers Meer? Wie eine Landkarte!',
        'He, geh nicht so schnell! Ich bin noch gar nicht fertig.',
        'Den Weg hinterm Lager will ich etwas breiter machen.',
        'Du hast gute Laune, was? Bei dem flotten Schritt!',
        'Schau mal mit drauf. Ist der Plan schief geraten?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ich muss sehen, ob die Gräben auch bei Regen frei sind.',
        'Der Mantel ist zu groß. Der bläht sich beim Gehen auf.',
        'Au, eine Pfütze! … Alles gut. Der Plan ist trocken.',
        'Messen im Regen geht nicht. Der Plan weicht auf. Ätzend!',
        'Da steht Wasser auf dem Weg. Den legen wir etwas höher.',
        'Hörst du mich bei dem Regen? Ja? Gut!',
        'Bei dem Wetter können wir mal in Ruhe die Pläne besprechen.',
        'Der Teich steht fast bis zum Rand. Muss ich notieren.',
        'Die Kapuze rutscht dauernd. Hältst du sie kurz?',
        'Nach dem Regen sieht der Hof aus wie frisch gezeichnet.',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Auch Fegen will gelernt sein. Mit dem Wind geht’s leichter.',
          'Siehst du die Platte? Sie steht hoch. Die richte ich später.',
          'Ha, beim Fegen kam mir noch ’ne Idee. Willst du sie hören?',
          'Nicht drauf! Frisch gefegt! … Na ja, jetzt ist’s egal.',
          'Von welchem Baum ist das Blatt? Das geh ich nachsehen.',
          'Sauber sieht man die Linien besser. Gut zum Messen.',
          'Hol dir auch ’nen Besen. Wer ist zuerst fertig?',
          'Den Hof fegen ist anstrengender, als einen Plan zu zeichnen.',
          'An der Ecke merkt man’s: Der Wind drückt hier rein.',
          'Sobald ich hier fertig bin, zeig ich dir meinen neuen Plan.',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sag ich dir: Heute will ich {item}!',
        'Rate, was ich will! Na? {item}!',
        'Du suchst {item}, ich vermesse dein Land!',
        'Nach dem Vermessen? Am liebsten {item}!',
        'Nick nicht nur! Ich mein’s ernst: {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Warte, warte! Ich habe dir meine Gegengabe noch gar nicht gegeben!',
        'Komm schnell! Deine Gegengabe ist hinter dem Heu versteckt.',
        'Das Lamm passt auf deine Gegengabe auf. Hol sie dir!',
        'Jetzt schenke ich dir was! Sag nichts, nimm es einfach.',
        'Die Gegengabe ist fertig! Mit einer Hand schaffe ich es nicht. Hilf mir!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du! Schau, das Lamm ist heute ganz allein aufgestanden!',
        'Psst! Das hier ist gerade eingeschlafen. Leise!',
        'Ich bin um vier aufgestanden. Die Kleinen haben vor Hunger geblökt!',
        'Du hast Halmreste an der Jacke. Kommst du vom Feld?',
        'Streichle es! Ganz sanft, ja, vom Rücken nach unten.',
        'Heute sind zwei dazugekommen. Hilfst du bei den Namen?',
        'Meine Schürze! Gerade gewechselt, und schon fehlt wieder eine Ecke.',
        'Magst du Lämmchen oder Kälbchen lieber? Beides gilt nicht!',
        'Es hat dich gerade angeblökt. Das war sein Hallo!',
        'Gestern ist ein Küken ausgebüxt. Die Jagd hat mich ganz schön geschafft!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich?! Darf ich es jetzt aufmachen? Jetzt gleich?',
        'Danke! Sieh mal, Lämmchen, ich habe ein Geschenk bekommen!',
        'Hihi, ich freue mich so! Sieht man, oder?',
        'Ich setz das Lamm kurz ab … es will nicht runter. Leg es mir einfach in den Arm!',
        'Oh, wie schön! Wo hast du es gekauft?',
        'Ich war heute etwas schlapp. Jetzt bin ich wieder munter!',
        'Vielen Dank! Wenn das Lämmchen groß ist, zeige ich es dir zuerst.',
        'Oh je, ich habe gar nichts für dich vorbereitet …',
        'Das kommt ans Bett! Nein, neben den Schafstall!',
        'Ich hab es! Was für ein schöner Tag!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah! Das ist es! Das ist es doch, oder?',
        'Wie hast du das gefunden? Ich habe so lange danach gesucht!',
        'Ich muss gleich weinen … dabei schaut das Lamm zu.',
        'Ich hab es einmal erwähnt und du hast es dir gemerkt? Du bist so lieb!',
        'Warte, ich muss einmal hüpfen … So, danke!',
        'Schau, Lämmchen! Mein Wunsch ist wahr geworden!',
        'Darf ich dich drücken? Sonst drücke ich das Lamm!',
        'Oh je, heute Nacht kann ich bestimmt kein Auge zumachen!',
        'Ich dachte, ich müsste ewig dafür sparen …',
        'Mein schönstes Geschenk dieses Jahr. Ganz bestimmt!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist hier! Komm schnell!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du sie? Gefällt sie dir? Ja?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Spaziergang! Das Lämmchen wollte mit. Gleich lag’s wieder.',
        'Schau, schau! Die Wolke sieht aus wie ein dickes Schaf!',
        'Alle Schafe haben Namen! Soll ich sie aufzählen? Dauert!',
        'Die Fische gucken zu mir rüber. Haben die Hunger?',
        'Das Gras sieht lecker aus. Die Schafe denken das sicher auch!',
        'Das Lämmchen hat meine Hand geleckt. Kitzelt das!',
        'Riechst du’s? Frisches Gras! Herrliches Wetter!',
        'Ich such ein Kleeblatt mit vier Blättern fürs Lämmchen!',
        'Die Lore ist so laut! Die Lämmchen zucken jedes Mal!',
        'Nachher geh ich zu den Schafen. Kommst du mit? Bitte!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet! Die Lämmchen kuscheln im Stall. So süß!',
        'Mein gelber Mantel sieht aus wie ’ne Blume, sagt das Lamm!',
        'Huch, ’ne Pfütze! Hihi, gleich noch mal!',
        'Die Lämmchen fürchten Donner. Ich geh bald zu ihnen!',
        'Tipp, tapp auf meiner Kapuze. Das klingt so schön!',
        'Kein Regenmantel? Komm, die halbe Kapuze gehört dir!',
        'Nasse Wolle wird so schwer! Heute bleiben die Schafe drin.',
        'Riechst du’s? Regen riecht ganz anders als frisches Gras!',
        'Wollen die Lämmchen wohl auch in die Pfützen springen?',
        'Ein Regenbogen nachher? Den zeig ich den Lämmchen!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Futter! Schön anstellen! … Ach, keiner hört auf mich.',
          'Langsam, langsam! Dir nimmt doch keiner was weg!',
          'Schau, das Futter klebt ihm im ganzen Gesicht! Haha!',
          'Das Kleine kommt nicht durch. Ich streu ihm heimlich mehr.',
          'Gleichmäßig streuen! Sonst wird dick dicker und dünn dünner!',
          'Streust du auch eine Handvoll? Hand auf, genau so!',
          'Wie sie knuspern! Das könnte ich den ganzen Tag hören!',
          'Määäh! Das heißt Danke. Ich versteh das!',
          'Schön satt essen, dann werdet ihr groß und stark! Stimmt’s?',
          'He, nicht ablecken! Da ist kein Futter mehr auf der Hand!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Seit heute früh will ich nur {item}!',
        'Das Lamm will {item}! Na gut, ich!',
        '{item}! Da dreh ich mich vor Freude!',
        'Hör zu, hör zu! Heut will ich {item}!',
        'Hihi, psst! Ich warte auf {item}.',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe hängt im Stall. Nimm sie mit, wenn du vorbeikommst.',
        'Ich habe eine Gegengabe für dich. Eilt nicht, komm wann du willst.',
        'Du hast deine Gegengabe noch nicht abgeholt, oder? Sie ist bei mir.',
        'Dein letztes Geschenk benutze ich noch. Jetzt bin ich dran. Hol es ab.',
        'Ich habe die Gegengabe hergerichtet. Ruf einfach, wenn du kommst.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du. Setz dich aufs Heu, das ist weich.',
        'Der alte Gelbe hat heute zwei Tröge leer gemacht. Der hat Appetit!',
        'Hältst du die Tür? Das Scharnier ist wieder locker.',
        'Bei der Hitze liegen die Tiere nur herum. Das würde ich auch gern.',
        'Schon gegessen? Ich habe Ofenkartoffeln. Nimm eine.',
        'Diesen Zügel habe ich selber geflochten. Weich, oder? Fühl mal.',
        'Gerade gestriegelt. Jetzt brummt er ganz zufrieden.',
        'Nur die Ruhe. Sag, was los ist. Ich höre zu.',
        'Gestern Nacht hat es geregnet. Dreimal war ich im Stall nachsehen. Alles trocken.',
        'Sieh die da. Sie drängt immer ganz an den Rand. Dickköpfiges Tier.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ha, hast du mir was mitgebracht? Das wäre doch nicht nötig gewesen.',
        'Ich wische mir erst die Hände ab. Sie riechen ganz nach Futter.',
        'Das ist was Gutes. Danke, danke.',
        'Bei Geschenken weiß ich nie, was ich sagen soll. Ich freue mich jedenfalls.',
        'Schau, selbst die Kuh kommt gucken. Haha.',
        'Das hänge ich in den Stall. Dann sehe ich es jeden Tag.',
        'Ach, ich füttere doch bloß die Tiere. Das ist zu viel Ehre.',
        'Nehm ich gern. Beim nächsten Mal gibt es Kartoffeln satt.',
        'Das ist was Handfestes. Mag ich.',
        'Danke. Setz dich noch ein bisschen.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Haha! Das ist gut, das ist richtig gut!',
        'Ach, woher wusstest du, dass ich das wollte?',
        'Das habe ich nebenbei gemurmelt, und du nimmst es ernst.',
        'Schau, ich kriege den Mund gar nicht mehr zu.',
        'Ich wollte erst nach der Herbsternte auf dem Markt schauen.',
        'Heute gebe ich den Tieren eine Handvoll extra. Dann freuen wir uns zusammen.',
        'Es ist gut, dich zum Freund zu haben.',
        'Das muss ich dem alten Gelben zeigen. Der freut sich sicher auch.',
        'Mit Worten hab ich es nicht so. Jedenfalls … großartig!',
        'Meinen heimlichen Wunsch hast du erfüllt. Danke dir.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bei mir. Hol sie, wenn du vorbeikommst.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festhalten. Lass dir Zeit auf dem Weg.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ein wenig Sonne. Das tut den Knochen gut.',
        'Eine Runde im Hof dauert so lang wie mit dem Vieh. Ha.',
        'Die Schafe legen sich satt hin. Die wissen, wie man lebt.',
        'Am kühlen Teich flechte ich gern meine Zügel.',
        'Nur langsam. Die Arbeit läuft heute von allein.',
        'Ein guter Stein. Damit feile ich dem alten Gelben die Hufe.',
        'Das Gras am Feldrand reicht gemäht für viele Tage.',
        'Riech mal. Heu liegt in der Luft. Schön.',
        'Wenn die Lore scheppert, rührt sich das Vieh kaum noch.',
        'Müde? Komm, auf dem Heuhaufen sitzt es sich weich.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na, es regnet. Das Vieh ist drin. Ich sehe mich kurz um.',
        'Der Mantel spannt. Tat er letztes Jahr auch. Geht noch.',
        'Ein bisschen Regen tut der Erde gut. Dann wächst das Gras.',
        'Hab das Stalldach geflickt. Diesmal bleibt es dicht.',
        'Du stehst auch im Regen? Ha, wir haben wohl beide frei.',
        'Langsam, hier ist’s glatt. Ein Sturz tut weh.',
        'Der Regen macht mich schläfrig. Zeit für ein Nickerchen.',
        'Bei Regen frisst das Vieh weniger. Hab ich weniger Mühe.',
        'Ich back dir im Stall ’ne Kartoffel. Wärmt die Hände.',
        'Schau, die Ringe in der Pfütze. Da wird man ganz ruhig.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Kommt, fresst. Immer mit der Ruhe, es reicht für alle.',
          'Die Handvoll fliegt weiter. Für den Sturkopf am Rand.',
          'Hör mal, wie’s knackt. Das schmeckt ihnen.',
          'Ein bisschen Salz ist im Futter. Das mögen sie.',
          'Das satte da drängelt schon wieder. So ein Vielfraß.',
          'Du willst streuen? Nur ruhig, einfach aus der Hand werfen.',
          'Wie die fressen! Da werd ich selber hungrig. Haha.',
          'Nur nicht drängeln. Jede kriegt ihren Teil.',
          'Nach dem Fressen dürfen sie nachmittags in die Sonne.',
          'Beim Streuen halte ich mich auf die Windseite.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ach, ich hätte heut gern {item}.',
        'Falls du Zeit hast … Ich hätte gern {item}.',
        '{item} … Schon beim Gedanken grins ich.',
        'Das Vieh ist satt. Ich hoff auf {item}.',
        'Ach, {item}. Schön, das mal zu sagen.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ich habe eine Gegengabe für dich. Sie steht im Schuppen am Feld.',
        'Die Gegengabe ist bereit. Sieh dir bei der Gelegenheit die Keimlinge an.',
        'Jetzt schenke ich dir etwas. Packen wir es aus, wenn du hier bist?',
        'Deine Gegengabe ist bei mir. Komm, wann du willst.',
        'Ich habe lange ausgesucht. Komm, sieh selbst.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Du bist da. Tritt vorsichtig, hier keimt gerade alles.',
        'Sieh das Blatt hier. Gestern war es eingerollt, heute ist es offen.',
        'Der Morgentau ist noch feucht. Du bekommst nasse Schuhe.',
        'Die dritte Reihe ist etwas niedriger. Vielleicht liegt es am Boden.',
        'Die hier werden gelb … Erzähl du erst, ich sehe später nach.',
        'Die Sonne tut gut. Die Keimlinge richten sich schon auf.',
        'Hock dich her. Hier siehst du die neuen Wurzeln.',
        'Heute Nacht waren wohl Insekten da. Am Blattrand fehlen ein paar Stückchen.',
        'Zweiundvierzig sind gekeimt. Drei fehlen noch.',
        'Im Wind geht der Weizen in Wellen. Hörst du es rascheln?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Warte, ich habe Erde an den Händen.',
        'Danke. Ich habe lange kein Geschenk mehr bekommen.',
        'Zu Hause sehe ich es mir an. Hier könnte es schmutzig werden.',
        'Sehr schön. Dieselbe Farbe wie die frische Blüte.',
        'Danke. Die Keimlinge wachsen gut. Schon zwei schöne Dinge heute.',
        'Hast du beim Aussuchen auch so lange geschaut?',
        'Ich nehme es gern. Auf der Fensterbank kann ich es jeden Tag sehen.',
        'Ach … was soll ich sagen? Danke.',
        'Ich dachte, heute würde ich den ganzen Tag nur Keimlinge ansehen.',
        'Du hast an mich gedacht und bist vorbeigekommen. Das freut mich.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist es. Ich erkenne es sofort.',
        'Ich habe es dir nur einmal am Feldrand erzählt.',
        'Warte, ich will es mir genau ansehen … Es ist wirklich das.',
        'Ich wollte es so lange, dass ich es kaum noch zu hoffen wagte.',
        'Mir fehlen die Worte. Meine Augen brennen ein wenig.',
        'Du hast es dir gemerkt. Wirklich gemerkt.',
        'Ich sehe es mir jeden Tag an, wie die Keimlinge.',
        'Danke. Mein schönster Tag in dieser Saison.',
        'Ich wollte erst nach der Ernte danach suchen.',
        'Mein Herz klopft ein bisschen, während ich es halte.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist im Schuppen. Denk daran, sie abzuholen.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festhalten. Sieh sie dir zu Hause in Ruhe an.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Am Feld bleibe ich stehen. … Noch ein Blick auf die Keime.',
        'Hörst du? Der Weizen wispert. Die Blätter rauschen.',
        'Die Erde am Schafstall ist dunkler als die hier.',
        'Ein Marienkäfer saß auf meinem Ärmel. Ich ließ ihn sitzen.',
        'Dünne Wolken. Die Sonne ist mild. Gut für die Blätter.',
        'Das Moos am Teich wächst gut. Ich hab’s mir angesehen.',
        '… Wenn du langsamer gehst, komme ich mit.',
        'Die Blätter am Hofbaum sind unten neuerdings etwas weiß.',
        'Was ich wohl nächste Saison dort pflanze?',
        'Spazierst du auch gern im Hof? Es ist so still hier.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen. … Heute trinken die Keime ganz von allein.',
        'Die Kapuze ist zu groß. So seh ich das Feld kaum.',
        'Hör mal. Auf Blättern klingt Regen anders als auf Erde.',
        'Bei Starkregen läuft die Senke voll. Ich sehe nach.',
        'Nach dem Regen keimt vieles. Darauf freu ich mich.',
        '… Die Schuhe sind nass. Macht nichts. Das Feld auch.',
        'Regenwürmer. Geh vorsichtig. Tritt auf keinen.',
        'Feiner Regen ist gut. Die Erde wird weich für die Wurzeln.',
        'Unterm Dach sah ich zu, wie der Regen die Blätter wusch.',
        'Das nasse Feld riecht wie frisch umgegrabene Erde.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'An die Wurzeln gießen. Die Blätter trocken lassen.',
          'Langsam gießen. Die Erde saugt es nach und nach auf.',
          'Die hier trinken schnell. Ihre Erde trocknet zuerst.',
          '… Schau. Die Blätter richten sich auf.',
          'Noch diese Reihe, dann ist die Kanne leer.',
          'Morgens gießen. Da brennt die Sonne noch nicht.',
          'Wenn du in die Hocke gehst, hörst du das Wasser versickern.',
          'Die hier bekommt mehr. Sie war gestern etwas schlapp.',
          'Magst du? Tülle tief halten. Neben die Keime gießen.',
          'Die Erde wird dunkler. Dann hat sie genug getrunken.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… Heut hätt ich gern {item}.',
        'Am Feld gegrübelt … Immer noch {item}.',
        '{item} … Mit Blick auf die Keime.',
        'Lach nicht. Seit Tagen denk ich an {item}.',
        'Keime brauchen Wasser. Und ich? {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist bereit. Günstig und praktisch.',
        'Hol die Gegengabe ab, bevor sie verdirbt.',
        'Sie liegt beim Saatkorb. Nimm sie mit, wenn du vorbeikommst.',
        'Ich hab auch was für dich. Nimm.',
        'Ist bereit. Hol es ab.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du. Pass auf die Saat auf.',
        'Der Hackenstiel ist locker. Mit etwas Schnur taugt er noch.',
        'Heute früh fiel eine Handvoll Saat in den Graben. Ich habe lange gesammelt.',
        'Ein neuer Korb? Die alte Kiepe hält geflickt noch drei Jahre.',
        'Der Ärmel von deinem Hemd müsste genäht werden.',
        'Diese Saat habe ich letztes Jahr selbst aufgehoben. Besser als gekaufte.',
        'Wenn was ist, sag es. Sonst setz dich.',
        'Wirf den Lappen nicht weg. Für die Hacke reicht er.',
        'Es regnet gleich. Ich muss die Saatbeutel reinbringen.',
        'Gib mir die übrigen Dampfbrötchen. Die Hühner fressen sie.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Wozu das Geld ausgeben? … Na gut, ich nehme es.',
        'Danke.',
        'Das ist solide. Hält viele Jahre.',
        'Ich werde es benutzen. Zum Verstauben ist es zu schade.',
        'Heb das Papier auf. Ich packe Saat hinein.',
        'Du hast Geld verschwendet, was? … Nur dieses eine Mal.',
        'Gut. Ich behalte es.',
        'Danke. Schön reden kann ich nicht.',
        'Besser, als ich es selbst ausgesucht hätte.',
        'Leg es in den Saatkorb. Da bleibt es trocken.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das habe ich schon oft angeschaut und nie gekauft.',
        'Woher weißt du das? Ich habe nur einmal gemurmelt.',
        'Hm. … Hm. Gut. Danke.',
        'Ich wollte bis nächstes Jahr sparen.',
        'Was kostet so was? … Ach, egal.',
        'Du hast das bessere Gedächtnis.',
        'Ich wickle es in Stoff, damit es keine Macke kriegt.',
        'He … Ich freue mich wirklich.',
        'Jetzt muss ich nicht mehr dran denken. Danke.',
        'Das benutze ich mein Leben lang.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bei mir. Hol sie ab.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festhalten. Nicht verlieren.',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Eine Runde. Vielleicht finde ich verlorene Körner.',
        'Der Ziegel am Feld passt prima unter den Saatkorb.',
        'Schafmist bloß nicht wegwerfen. Trocken düngt er gut.',
        'Das Kraut aus dem Teich taugt für den Kompost.',
        'Hm. Gutes Wetter. Da trocknet die Erde schnell.',
        'Wer wirft das Seil weg? Das taugt noch. Nehm ich mit.',
        'Der Schotter von der Lore taugt für den Weg.',
        'Hab grad Zeit. Mal sehen, wo noch eine Reihe hinpasst.',
        'Dein Schnürsenkel ist offen. Binde ihn. Sonst fällst du.',
        'Gute Sonne. Nachher breite ich die Saat zum Trocknen aus.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Gut, Regen. Spart Wasserschleppen.',
        'Der Mantel war mal ein Sack. Hält dicht.',
        'Die Saat ist drin. Da wird nichts nass.',
        'Die Eimer sammeln Regen. Morgen gieß ich damit.',
        'Bei Regen bleib ich vom Feld. Zeit, die Hacke zu flicken.',
        'Hm. Schön durchgeweicht. Das reicht den Keimen eine Weile.',
        'Meide den Matsch. Schuhe waschen kostet Wasser.',
        'Starker Regen. Ich muss den Graben ablaufen lassen.',
        'Kein Mantel? Halt dir das Tuch über den Kopf.',
        'Nach dem Regen ist der Boden weich. Leicht zu wenden.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Direkt an die Wurzel. Jeder Tropfen zählt.',
          'Brunnenwasser kostet nichts. Trotzdem sparsam gießen.',
          'Hm. Die Furche hat genug. Nächste.',
          'Zu viel Wasser macht die Wurzeln faul. Zu wenig bringt nichts.',
          'Das Loch in der Kanne ist mit Wachs dicht. Taugt noch.',
          'Nicht da stehen. Gibt nasse Schuhe.',
          'Abends verdunstet weniger Wasser.',
          'Die wachsen gut. Die Mühe hat sich gelohnt.',
          'Wasser auf dem Weg? … Schade drum.',
          'Noch das Stück gießen. Dann kurz verschnaufen.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich will {item}. … Weiter nichts.',
        'Ich hätte gern {item}. Zu teuer für mich.',
        'Falls du vorbeikommst: {item}, bitte.',
        'Oft angeschaut. Will immer noch {item}.',
        'Saatkorb geflickt. Nächster Wunsch: {item}.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '… Gegengabe. Für dich.',
        'Komm. Hab was.',
        'Gegengabe. Bei der Lampe.',
        '… Nimm.',
        'Ich warte. Gegengabe.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '… Hm.',
        'Lampe brennt.',
        'Drinnen geprüft.',
        '… Du bist da.',
        'Heute plätschert es.',
        'Kinnriemen. Fest.',
        '… Die Steine knacken.',
        'Setz dich.',
        '… Neuer Docht.',
        'Du. Staub im Gesicht.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '… Für mich?',
        '… Ja. Danke.',
        'Nehme ich.',
        '… Gut.',
        'Neben die Lampe.',
        '… Sehr schön.',
        'Danke. … Wirklich.',
        '… Heb ich auf.',
        'Ja. Gefällt mir.',
        '… Nächstes Mal zeige ich dir Kristalle.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…!',
        'Das hier. … Genau das.',
        '… Du erinnerst dich.',
        'Wollte ich lange.',
        '… Lass mich schauen.',
        '… Danke. Danke.',
        'Unter der Lampe noch mal.',
        '… Gefällt mir. Sehr.',
        'Ich … kann nichts sagen.',
        '… Den Tag merk ich mir.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '… Gegengabe. Abholen.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '… Ja. Festhalten.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '… Draußen. Hell.',
        'Wind. Wärmer als unten.',
        '… Lore. Rollt.',
        'Das Meer. Klingt wie der Stollen.',
        'Schaf. … Schaut mich an.',
        '… Draußen. Eine Runde.',
        'Sonne. Augen zu.',
        'Teich. … Spiegelbild.',
        'Du gehst auch.',
        '… Gras. Weich.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '… Regen.',
        'Mantel. Tropft.',
        'Am Stollen nach Wasser sehen.',
        '… Regen klingt gut.',
        'Weg glatt. Langsam.',
        'Lampe. Abgedeckt.',
        '… Wasser. Fließt bergab.',
        'Du. Kein Regenmantel.',
        'Regen. Im Stollen trocken.',
        '… Ins Wasser getreten.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… {item}. Will ich.',
        'Ich … will {item}.',
        '{item} … Heute. Will ich.',
        'Unter die Lampe. {item}.',
        '… Das da. {item}. Für mich?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe liegt im zweiten Werkzeugfach. Nimm sie mit, wenn du herunterkommst.',
        'Ich habe eine Gegengabe für dich. Komm zu mir, wenn du wieder draußen bist.',
        'Die Gegengabe ist bereit. Hol sie vor Feierabend.',
        'Ich habe auch etwas für dich. Komm, ich gebe es dir persönlich.',
        'Die Gegengabe liegt in der Lampenstube. Die Tür ist offen.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Schon unten? Setz erst den Helm auf.',
        'In Stollen drei sickerte Wasser. Ich habe ihn abgedichtet. Geh dort nicht hin.',
        'Das Lampenöl ist frisch aufgefüllt. Reicht den ganzen Tag.',
        'Du hast das Werkzeug richtig zurückgelegt. Gut.',
        'Das siebte Schienenstück war locker. Ich habe es festgeschraubt.',
        'Am Eingang zieht es. Komm rein zum Reden.',
        'Heute zwei Loren mehr als gestern. Gut.',
        'Die Kontrolle ist vorbei. Ich mache Pause. Setz dich dazu.',
        'Schläfst du gut? Du hast dunkle Augenringe.',
        'Das Laternenglas hat einen Riss. Das tausche ich heute Nachmittag.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Danke. Ich hänge erst die Lampe auf.',
        'Habe es. Saubere Arbeit.',
        'Danke. Ich lasse es in der Lampenstube, da bekommt es keine Macken.',
        'Damit habe ich nicht gerechnet. … Danke.',
        'Das kann ich gebrauchen. Vielen Dank.',
        'Du hättest das Geld nicht ausgeben müssen. Es gefällt mir sehr.',
        'Danke. Nach Feierabend sehe ich es mir an.',
        'Gut gewählt. Du hast ein Auge dafür.',
        'Ich nehme es an. Beim nächsten Gang begleite ich dich ein Stück.',
        'Danke. Es kommt selten vor, dass jemand an mich denkt.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist … das, was ich erwähnt hatte. Du hast es dir gemerkt.',
        'Zwei Monate habe ich gesucht. Danke.',
        'Einen Augenblick. Ich brauche etwas Zeit … Gut.',
        'So freue ich mich selten. Heute ist eine Ausnahme.',
        'Genau wie gedacht. Gute Verarbeitung.',
        'Du hast extra danach gesucht? Dann muss ich dir umso mehr danken.',
        '… Ich dachte, das hätte keiner im Kopf behalten.',
        'Nach Feierabend schaue ich es mir als Erstes an.',
        'Unter der Lampe sehe ich es mir genauer an … Genau das.',
        'Ehrlich gesagt, muss ich fast lachen vor Freude.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist in der Lampenstube. Hol sie vor Feierabend.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt ist es deins. Halte es fest.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Frische Luft. An das Licht muss ich mich erst gewöhnen.',
        'Die Lore ist zurück. Heute war jede Fahrt pünktlich.',
        'Achte auf den Weg. Auch im Hof gibt es Löcher.',
        'Die Seeluft tut gut. Sie ist frischer als im Stollen.',
        'Am Schafzaun ist eine Latte lose. Ich sage dort Bescheid.',
        'Draußen kenne ich mich kaum aus. Ich schaue gern zu.',
        'Im Lager brennt noch Licht. Jemand zählt die Ware.',
        'Auch tagsüber trag ich die Lampe. So fühl ich mich sicher.',
        'Du gehst auch spazieren? Halt dich vom Stolleneingang fern.',
        'Die Erde auf dem Feld ist viel weicher als im Stollen.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet. Ich prüfe den Graben am Stolleneingang.',
        'Der Mantel aus der Mine ist dick und hält dicht.',
        'Nasse Schienen. Die Lore muss langsamer fahren.',
        'Meide den Stollen. Bei Regen lösen sich leicht Steine.',
        'Die Lampe ist abgedeckt. Der Regen löscht sie nicht.',
        'Im Stollen klingt der Regen dumpf, draußen viel heller.',
        'Meide auch flache Pfützen. Darunter kann ein Loch sein.',
        'Bis der Regen aufhört, bleibe ich nahe am Stolleneingang.',
        'Zieh die Kapuze tief, damit der Kragen trocken bleibt.',
        'Bei Regen geht keiner allein unter Tage. Ich gehe mit.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich hätte gern {item}. Es eilt nicht.',
        'Ich wollte sagen: Ich suche {item}.',
        'Nach Feierabend wünsch ich mir {item}.',
        'Ich suche {item} schon seit Langem.',
        'Neben der Grubenlampe ist Platz für {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He! Hier ist deine Gegengabe. Noch besser als dein letztes Geschenk!',
        'Abholen! Ich habe deine Gegengabe ausgesucht, und die gefällt dir bestimmt!',
        'Diesmal schenke ich zuerst. Mal sehen, ob du mich nächstes Mal schlägst!',
        'Halt! Du hast die Gegengabe noch nicht abgeholt!',
        'Ich habe sie bei den Netzkäfigen gelassen. Schnell, bevor eine Möwe kommt!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Heute habe ich sechs Netze eingeholt! Wie viele mehr als gestern, was meinst du?',
        'Wetten, ich erkenne diesen Fisch schneller?',
        'Lass mich. Das Netz kriegst du nicht hoch.',
        'Gestern hat mich der Alte im Osten geschlagen. Heute habe ich gewonnen!',
        'Ordentliche Wellen heute. Steh fest, sonst lache ich, wenn du reinfällst.',
        'Meine Hände sind voller Striemen. Haha, darauf bin ich stolz!',
        'Du kommst gerade richtig. Zieh mal an dem Seil!',
        'Heute sind die Fische besonders dick. Warte nur ab!',
        'Heute früh bin ich zweimal hin und zurück geschwommen. Schaffst du das?',
        'Wer hat das Boot so schief festgemacht? … Ach, ich. Haha.',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Geradeheraus, das mag ich! Nehme ich!',
        'Haha, du hast Geschmack!',
        'Danke! Diese Runde hast du gewonnen.',
        'Das ist gut! Damit muss ich ein bisschen angeben.',
        'So plötzlich schenkt mir sonst keiner was. Jetzt fehlen mir die Worte.',
        'Hab es! Nächstes Mal gebe ich dir etwas noch Besseres.',
        'Gut, ich gebe zu, du hast ein Auge dafür.',
        'Danke! Meine Hände sind nass. Steck es mir bitte in die Tasche.',
        'Da werde ich ja ganz verlegen … Reingefallen, haha!',
        'Gut, gut. Gefällt mir!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist es! Wie hast du es gefunden?',
        'Hahaha! Ich habe verloren. Du hast es zuerst gefunden!',
        'Warte, ich muss kurz schreien: Großartig!',
        'Eine ganze Saison habe ich gesucht. Du hast es drauf!',
        'Du gewinnst. Schenken kannst du besser als ich!',
        'Ich weine nicht, das ist der Seewind!',
        'Du erinnerst dich? An damals, als ich so danach gerufen habe?',
        'Gut! Heute lade ich alle ein, und keiner legt was dazu.',
        'Ich hänge es an den Bug. Der ganze Kai soll es sehen!',
        'Danke! Jetzt fehlen mir wirklich die Worte.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bei mir. Komm schnell!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt sie fest! Wenn sie dir gefällt, sag es laut!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Auch spazieren geht um die Wette! Wer ist zuerst rum? Los!',
        'Schau aufs Meer! Sind das heute tolle Wellen, oder was?',
        '’Ne Möwe wollte meinen Fladen! Ein Blick hat gereicht!',
        'Der große Fisch im Teich? Den nenn ich Boss!',
        'Selbst die Schafe sind langsamer als ich! Hab’s getestet!',
        'Beste Sonne! Nachher dreh ich ’ne Runde im Meer!',
        'So langsam? Faulenzt du oder denkst du nach?',
        'Mit ’nem Fisch auf dem Rücken wär ich schneller als die Lore!',
        'Die lauteste Stimme im Hof! Wer hält dagegen?',
        'Der Wind kommt vom Meer! Riecht herrlich salzig!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mäntel sind was für Angsthasen! … Ja, ich trag auch einen.',
        'Das bisschen Regen? Auf See, da regnet’s erst richtig!',
        '’Ne Pfütze! Wer springt weiter?',
        'Bei Regen kommen die Fische hoch. Die Netze hol ich später!',
        'Hörst du, wie’s aufs Meer prasselt? Mein Applaus!',
        'Alle Boote fest! Grad geprüft. Keins ist abgetrieben!',
        'Du bist ja nass wie nach drei Tagen auf See!',
        'Bei Regen nicht raus aufs Meer! Ich platze vor Tatendrang!',
        'Zweimal flog die Kapuze weg! Noch eins, dann spring ich!',
        'Nach dem Regen sammeln wir Muscheln um die Wette!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Futter! Wer schwimmt am schnellsten?',
          'Der schnappt sich’s schon wieder! Ganz wie ich, haha!',
          'Weiter raus damit! Meinen Wurf schlägt keiner!',
          'Ihr Trödler! Gebt mir keine Schuld, wenn ihr hungrig bleibt!',
          'Überall offene Mäuler! Hier ist mehr los als am Kai!',
          'Willst du streuen? Wessen Seite lockt mehr Fische an?',
          'Fresst euch rund! Dann kann ich mit euch angeben!',
          'Ha, mitten ins Gesicht! Der Fisch hat Feuer!',
          'Nicht alles auf einmal! Eine Handvoll bleibt für die Ecke!',
          'Wie die sich prügeln! Genau wie ich beim Wettkampf!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Die Pose zuckt! … Bloß der Wind. Zählt nicht!',
          'Noch nie beim Angeln verloren. Damit fange ich nicht an!',
          'Psst! Ganz leise. Gleich kommt ein dicker Fisch.',
          'Gegenwind, die Schnur hängt schief. Jetzt zählt Können!',
          'Auf Fische warten ist noch schlimmer. Beiß endlich!',
          'Angelwette? Wer zuerst was fängt, kriegt Essen spendiert!',
          'Ist der Haken leer, sitz ich eben noch ’ne Stunde hier!',
          'Er hat angebissen! Pass auf den Eimer auf! Na los!',
          'Frischer Köder! Jetzt gewinn ich bestimmt.',
          'Die Wellen kühlen meine Füße. Na, sind die Fische wach?',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Heut will ich {item}! Wer ist am schnellsten?',
        'Wetten, du findest {item} nicht so fix?',
        '{item}! Will ich! Laut genug?',
        'Netz einholen, dann {item}! Herrlich!',
        'Denk den ganzen Tag an {item}. Verloren!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe wartet. Wenn du nicht kommst, bekommen sie die Fische.',
        'Hol die Gegengabe, mein Ruder kann sie kaum noch tragen.',
        'Sie liegt in der Kajüte. Ganz trocken, keine Sorge.',
        'Komm raus, die Gegengabe ist für dich. Sie beißt nicht.',
        'He, deine Gegengabe sonnt sich gerade bei mir.',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du. Heute sind die Fische noch fauler als ich.',
        'Ich habe mit meinem Bootskameraden gewettet, dass du kommst. Gewonnen.',
        'Vorsicht, das Ruder! Habe ich dich erwischt? Gut.',
        'Der Wind hätte mich fast an Land zurückgeweht. Haha.',
        'Siehst du das Boot? Drei Tage hat er das Segel geflickt. Schön, oder?',
        'Ich erzähle dir einen Witz … Ach, den kennst du seit gestern.',
        'Ein Fisch am Haken! … Oh, bloß Wasserpflanzen.',
        'Kannst du den Knoten schon? Gib mir deine Hand. Noch einmal.',
        'Mein Kamerad hat mir heute früh einen halben Fladen aufgehoben. Anständig.',
        'Ganz schön braun geworden, oder? Du auch. Gleiche Farbe.',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Heute bin ich wohl mit dem richtigen Fuß aufgestanden.',
        'Danke! Ich kann kaum damit umgehen, wenn jemand so nett ist.',
        'Ich lege das Ruder ab und nehme es mit beiden Händen. So sieht es ehrlich aus.',
        'Besser als der alte Stiefel, den ich letztes Mal geangelt habe.',
        'Danke. Diesmal mache ich keinen Scherz. … Wirklich nicht.',
        'Dein Geschenk bekommt einen Platz in der Kajüte, wo ich es immer sehe.',
        'He, Leute! Seht mal, was ich bekommen habe!',
        'Haha, ich dachte, du willst dir Geld leihen.',
        'Ich nehme es gern. Vielen Dank.',
        'Jetzt schulde ich dir eine Fischsuppe. Schreib es an.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ist das wirklich das? Wo hast du es her?',
        'Ach, jetzt weiß ich wirklich nicht, was ich sagen soll.',
        'Sonst bin ich doch so schlagfertig …',
        'Ich habe so oft davon geredet, dass die Kameraden es nicht mehr hören konnten.',
        'Schnell, lass mich schauen … Es ist echt!',
        'Heute gibt es Fischsuppe auf mich! Für alle am Kai!',
        'Da bringst du mich noch zum Weinen. Dabei weht am Meer schon genug Wind.',
        'Das hänge ich an den Bug, als Glücksbringer.',
        'Jetzt mal im Ernst: Danke dir.',
        'Ich lache so, dass mir das Ruder fast runterfällt. Schau!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe liegt in der Kajüte. Denk dran!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festhalten, damit sie nicht ins Wasser fällt.',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich vertrete mir die Beine. Das Ruder macht Bootspause.',
        'Schau, das Schaf glotzt wie mein Bootskamerad.',
        'Das Meer ist flach wie ein Fladen. Zum Reinbeißen.',
        'Die Lore klingelt. Pünktlicher als meine Pointen!',
        'Hier geht’s sich viel sicherer als an Bord, haha.',
        'Die Fische gucken, als schuldete ich ihnen Geld.',
        'Mir fiel ein neuer Witz ein. Die Pointe fehlt noch.',
        'Geh vor. Sonst verirre ich mich noch ins Meer.',
        'Ein wenig Sonne gibt Kraft zum Netzeflicken.',
        'Die Möwen streiten. Schlichten? Nö, denen unterliege ich.',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Fische im Wasser, ich im Regen. Alle nass.',
        'Der Mantel ist geliehen. Riecht nach Salzfisch. Abstand!',
        'Bei Regen hockt die ganze Crew unter Deck und spielt Karten.',
        'Die Kapuze ist undicht. In meinem Kragen nieselt es.',
        'Hör mal. Als würde wer Bohnen aufs Deck streuen.',
        'Pfütze? Ich hatte genug Wasser fürs Leben. Geh’n wir drumrum.',
        'Starker Regen. Die Boote sind doppelt vertäut. Keine Sorge.',
        'Gut, dass man bei dem Regen kein Lachen erwarten muss.',
        'Kein Schirm? Komm unter meinen Mantel … Ist wohl zu klein.',
        'Nach dem Regen zeig ich dir den besten Muschelstrand.',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Essen ist fertig! Anstellen! Nicht vordrängeln!',
          'Der Dicke war wieder zuerst dran. Diät, Kumpel!',
          'Eine Handvoll und der Teich kocht. Haha!',
          'So guck ich auch, wenn’s zur Mahlzeit klingelt.',
          'Langsam! An einer Gräte sollt ihr euch nicht verschlucken.',
          'Ich hab das Futter probiert … War ein Scherz.',
          'Die in der Ecke sind schüchtern. Da streu ich mehr hin.',
          'Esst und werdet groß. Dann vergesst mich nicht, ja?',
          'Willst du füttern? Hand hoch, sonst schnappen sie danach.',
          'Im Teich hören sie besser als im Meer. Ein Ruf reicht.',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Die Pose taucht immer wieder ab … Ach, bloß die Wellen.',
          'Beim Angeln fängt man Geduld. Und vielleicht Abendessen.',
          'Der Wind angelt mir gleich die Mütze vom Kopf.',
          'Letztes Mal kam ein Stiefel. Heute hoffe ich aufs Gegenstück.',
          'Psst, die Fische hören mit. Flüster lieber.',
          'Die Schnur ist draußen. Jetzt sind die Fische mit Warten dran.',
          'Setz dich auf den Stein. Da kommen die Wellen nicht hin.',
          'Die Rute ist vom Bootskameraden. Läuft’s mies, ist sie schuld.',
          'Beim Angeln ist Zeit für Witze. Magst du einen hören?',
          'Fang ich einen großen, kriegst du die halbe Fischsuppe.',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich ruf {item} im Schlaf. Kein Witz.',
        '{item}! Ich lach, bis das Boot wackelt.',
        'Mein Bootskamerad weiß es schon: {item}.',
        '{item} … Besser als ein dicker Fang.',
        'Mal im Ernst: Ich hätte gern {item}.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Gegengabe! Auf der Werkbank. Nimm sie mit!',
        'Komm, hol deine Gegengabe. Ich muss noch eine Charge betreuen.',
        'Deine Gegengabe ist bereit. Nur zwei Schritte, los.',
        'Ich habe deine Gegengabe ausgemessen. Passt genau.',
        'He, deine Gegengabe! Ich renne dir damit nicht hinterher.',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du? Lass mich den hier fertig messen … Gut, sag an.',
        'Maschine zwei hängt wieder. Auseinandergebaut, zusammengebaut, wieder auseinander.',
        'Moment, das Maß stimmt nicht. Zwei Striche daneben.',
        'Kurz bitte, ich habe noch drei Arbeiten liegen.',
        'Wer hatte meine Schieblehre? Sie wurde nicht zurückgelegt!',
        'Sieh den Zahn da. Ganz abgeschliffen. Der muss raus.',
        'Fast die Hand eingeklemmt. Das war knapp.',
        'Mittagessen? Noch nicht. Erst muss ich fertig werden.',
        'Diese Mutter sitzt locker, sieh mal.',
        'Gerade richtig. Halt mal das Brett.',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Gut, danke!',
        'Ich habe Öl an den Händen. Stell es hin, ich nehme es später.',
        'Nicht schlecht, ziemlich praktisch.',
        'Danke! Ich packe es gleich aus.',
        'Schön. Wirklich gut. Danke.',
        'Woher wusstest du, dass mir das fehlt?',
        'Danke! Nächstes Mal zeige ich dir, wie man Zahnräder einstellt.',
        'Nehme ich. Steh nicht herum, fass mit an.',
        'Auch noch ein Geschenk? Das ist nett von dir.',
        'Ich lege es in die Werkzeugkiste. Da ist es sicher.',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau das! Ich habe nachgemessen. Genau diese Größe!',
        'Wie wusstest du das? Ich habe es nur einmal erwähnt!',
        'Moment, Hände abwischen … Gut, her damit!',
        'Großartig, so eins wollte ich lange!',
        'Mein Fehler. Ich dachte, du hörst mir gar nicht zu.',
        'So, fünf Minuten Arbeitspause!',
        'Vielen, vielen Dank! Jetzt spare ich mir einen Weg.',
        'Ich weiß gar nicht mehr, wohin mit den Händen. Haha!',
        'Gut, du kannst was. Gebe ich zu.',
        'Das benutze ich heute Abend noch!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist fertig. Komm sie holen!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du sie? Gut, weiter!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Kurz die Beine vertreten. Dann zurück, ich hab noch Arbeit.',
        'Wie breit? Geschätzt eins zwanzig. Mess ich nach.',
        'Hörst du das Rumpeln? Ein Rad an der Lore läuft schief.',
        'Die Stalltür hängt schief. Jemand soll sie richten.',
        'Geh schneller! Auch beim Spazieren zählt Tempo.',
        'Kurz Sonne tanken. Mir juckt’s schon in den Fingern.',
        'Ware aus dem Lager? Ich prüf schnell die Qualität.',
        'Der Wind am Meer hat mir fast den Bauplan geklaut!',
        'Der Feldrain gerade? Na ja, fast auf den Strich.',
        'Nicht starren. Komm mit! Reden können wir unterwegs.',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen! Fenster der Verarbeitung zu! Das Holz bleibt trocken!',
        'Ärmel zu lang. Schon zweimal umgekrempelt. Stört!',
        'Pfütze so tief? Der Graben muss etwas breiter werden.',
        'Plan unterm Mantel. Wehe, da wird eine Ecke nass!',
        'Bei Regen geht alles langsamer. Macht mich ganz nervös.',
        'Meide die Pfütze! Tiefer als dein Spann. Hab nachgemessen.',
        'So ein Guss. Das hört so bald nicht auf.',
        'Der Regen ist laut. Sprich lauter!',
        'Schuhe nass. Wechseln und weiterarbeiten.',
        'Bei Regen brauchen die Maschinen mehr Öl. Ist notiert.',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Kurz und knapp: Ich will {item}!',
        'Ich brauch noch {item}, dann passt alles!',
        'Nachgemessen! Ich brauche bloß {item}!',
        'Im Gehen: Ich will {item}. Gemerkt?',
        '{item}! Dann bin ich doppelt so schnell!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe ist fertig. Hol sie ab, wenn du Zeit hast.',
        'Deine Gegengabe liegt auf der Werkbank.',
        'Sie liegt bereit. Lass dir Zeit.',
        'Wenn du kommst, nimm die Gegengabe gleich mit.',
        'Ich habe eine Gegengabe für dich. Ich warte auf dich.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du. Setz dich, ich mache noch diesen Schlag.',
        'Sieh dir den Spalt an. Noch zwei Schläge, dann ist er zu.',
        'Hier darf man sich nicht beeilen. Schau in Ruhe zu.',
        'Das Holz ist heute feucht. Es muss erst trocknen.',
        'Wenn du es lernen willst, fangen wir beim Halten des Hammers an. Lockere Hand.',
        'Das Stück ist misslungen. Macht nichts, noch mal.',
        'Heute früh habe ich die Klinge geschärft. Jetzt geht es viel leichter.',
        'Hörst du den dumpfen Ton? Es sitzt noch nicht richtig.',
        'Den Zapfen habe ich dreimal gemacht, bis er mir gefallen hat.',
        'Wenn du müde bist, mach Pause. Ich habe Tee.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Danke. Ich lege erst den Hammer weg.',
        'Fein gearbeitet. Das ist Handarbeit, oder?',
        'Danke dir. Ich werde es oft benutzen.',
        'Du hast mit Bedacht gewählt. Gefällt mir.',
        'Warte, ich klopfe die Späne von den Händen.',
        'Danke. Geschenke bekomme ich selten. Da fehlen mir die Worte.',
        'Ich stelle es neben die Werkbank. So sehe ich es beim Aufschauen.',
        'Gutes Stück. Danke.',
        'Du bist extra gekommen? Vielen Dank. Setz dich eine Weile.',
        'Ich nehme es an. Nächstes Mal mache ich dir auch etwas.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist … was ich erwähnt hatte. Du hast es dir gemerkt.',
        'So etwas wollte ich schon lange. … Danke.',
        'Einen Moment, lass mich es genauer ansehen.',
        'Das ist gut gearbeitet. Sehe ich sofort.',
        'Ich dachte, ich müsste lange dafür sparen.',
        'Mir fehlen ein bisschen die Worte.',
        'Die Arbeit kann heute kurz warten.',
        'Wie hast du das gefunden? Das hat bestimmt Mühe gemacht.',
        'Das werde ich immer behalten.',
        'Das freut mich mehr als ein gut gelungenes Werkstück.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe liegt auf der Werkbank. Hol sie ab.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut halten, damit sie keine Macke bekommt.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich geh ein Stück. Mit leeren Händen denkt es sich leichter.',
        'Die Latten sitzen gleichmäßig. Da hatte jemand Geduld.',
        'Holzräder mit Eisenreifen. Die würde ich gern mal zerlegen.',
        'Seewind. Da zieht Feuchte ins Holz. Muss ich dran denken.',
        'Geh ruhig. Der Hof läuft uns nicht weg.',
        'Guter Ast für einen Hammerstiel. Aber er bleibt noch dran.',
        'Du gehst sicherer als damals, als du herkamst.',
        'Das Lagertor quietscht. Da fehlt nur etwas Öl.',
        'Beim Gehen zähl ich meine Schritte. Das beruhigt.',
        'Die Schafe haben den Zaun benagt. Die kennen gutes Holz.',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet. Das Holz ist schon seit gestern abgedeckt.',
        'Der Mantel ist steif. Das gibt sich, wie beim neuen Hammer.',
        'Hör mal. Regen auf Holz klingt anders als auf Stein.',
        'Zu feucht zum Hobeln. Ich mach heute nur Feinarbeiten.',
        'Langsam. Moos auf den Platten ist glatt.',
        'Das Wasser läuft nach Osten. Da liegt der Hof tiefer.',
        'Bei solchem Regen kann man sich Zeit zum Erzählen nehmen.',
        'Der Saum ist nass. Macht nichts, ich trockne ihn am Ofen.',
        'Ist dir kalt? Komm zu mir, ich hab einen Ofen.',
        'Nach dem Regen quillt das Holz. Ich leime erst später.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Von vorn: Heut wünsch ich mir {item}.',
        '{item} … Wie das wohl gemacht wurde?',
        'Klopfen, warten … Ich denk an {item}.',
        'Es eilt nicht. Wenn du Zeit hast: {item}.',
        'Ich hätte gern {item}. So einfach.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist eingepackt. Ganz sauber, nimm sie ruhig.',
        'Ich habe eine Gegengabe für dich. Wisch vorher die Hände ab.',
        'Die Gegengabe liegt oben im Regal. Staubfrei.',
        'Deine Gegengabe ist bereit. Komm sie holen.',
        'Deine Gegengabe liegt unter der Haube. Heb sie selbst an.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bleib dort stehen. Nicht zu nah an den Ofen.',
        'Gerade gewischt. Sieh nur, wie es glänzt.',
        'Das Material ist heute sauber. Selten genug.',
        'Du hast Staub am Ärmel. … Klopf ihn hier bitte nicht ab.',
        'Die Schutzbrille ist wieder beschlagen. Warte kurz.',
        'Die Charge heute früh war trüb. Ich habe sie weggeschüttet.',
        'Hm. Was gibt es?',
        'Hände gewaschen? Gut, komm her und sieh nach.',
        'Schön klar, die Farbe. Damit bin ich zufrieden.',
        'Ich brauche einen neuen Lappen. Dieser wird nicht mehr weiß.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? … Schön sauber eingepackt. Danke.',
        'Ja. Das gefällt mir.',
        'Danke. Ich räume es in den Schrank, da ist es staubfrei.',
        'Moment, ich ziehe die Handschuhe aus.',
        'Hast du das ausgesucht? Gar nicht schlecht.',
        'Danke dir. Mehr weiß ich gerade nicht zu sagen.',
        'Schöne Farbe. Sehr rein.',
        'Halt es näher. … Ja, einwandfrei.',
        'Ja … das mag ich sehr.',
        'Danke. Nächstes Mal zeige ich dir, wie ich die Ware aus dem Ofen hole.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist … was ich mir die ganze Zeit gewünscht habe.',
        'Kein einziger Makel. Wie hast du das gefunden?',
        'Ich … muss mir erst die Hände abwischen.',
        'Das bekommt mein sauberstes Fach.',
        'Du hast dir das gemerkt?',
        'Gegen das Licht sieht man hindurch. Genau wie gedacht.',
        'Meine Schutzbrille … Ach, egal. Ich schaue gleich.',
        'Habe ich gelächelt? … Vielleicht.',
        'Das darf niemand anfassen.',
        'Danke dir. Heute bleibt der Ofen aus.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe liegt bereit. Komm sie holen.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festhalten. Kein Staub dranlassen.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mal Luft holen. Den ganzen Vormittag putze ich schon.',
        'Der Hof … sauber genug. Bis auf das Blatt dort.',
        'Die Lore staubt. Geh nicht hinterher.',
        'Salz in der Seeluft. Nachher die Schutzbrille putzen.',
        'Schafe … ganz niedlich. Aber etwas dreckig.',
        'Das Teichwasser ist klar. Das gefällt mir.',
        'Schlamm am Schuh. … Nicht auf meine Spur treten.',
        'Ein wenig Sonne. Auch für die Putzlappen.',
        'Hm. Eine Runde, dann zurück.',
        'Die Platte ist eben. Poliert wär sie ein Spiegel.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen. Der Staub ist aus der Luft. Gut.',
        'Der Mantel ist neu. Hab ihn gestern Abend abgewischt.',
        'Schlammspritzer am Mantel … Nachher abwischen.',
        'Feuchte Luft. Ich wische den Ofen noch mal ab.',
        'Nicht in die Pfütze. … Ja, du.',
        'Regenwasser ist sauber genug fürs Waschen.',
        'Tropfen auf der Brille. Ich seh kaum was.',
        'Hm. Der Regen klingt friedlich. Stört mich nicht.',
        'Schlamm an den Sohlen. Vor die Fertigung muss eine Matte.',
        'Nach dem Regen ist der Hof sauber. Ich warte drauf.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich will {item}. Schön sauber.',
        'Das sauberste Fach ist frei für {item}.',
        '{item} … Im Licht sicher schön.',
        'Ofen blank. Jetzt wünsch ich mir {item}.',
        '{item}, bitte unberührt.',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe ist bereit. Hab ich ausgesucht. Wird dir gefallen.',
        'Hol deine Gegengabe. Ich habe die Qualität persönlich geprüft.',
        'Deine Gegengabe liegt neben dem Filterkrug.',
        'Hier, deine Gegengabe. Gutes Stück.',
        'Ich habe auch etwas für dich vorbereitet. Komm.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Gerade richtig. Schau, wie ich das Feuer einstelle.',
        'Wie klar findest du das Filtrat? Sag schon.',
        'Dieser Krug ist besser als gestern. Siehst du den Unterschied?',
        'Wieder ein Loch im Handschuh. Das muss geflickt werden.',
        'Gestern meinte ein Laie, das sei alles Glück. Pah.',
        'Willst du es lernen? Hände weg und schau mir dreimal zu.',
        'Ein bisschen zu viel Hitze, und der Geschmack ist ganz anders.',
        'Seit zwei Wochen feile ich an diesem Krug. Ganz richtig ist er noch nicht.',
        'Über deine letzte Frage habe ich nachgedacht. Jetzt weiß ich es.',
        'Komm näher. Von hier sieht man die Farbe richtig.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Hm, gutes Stück.',
        'Danke. Nehme ich an.',
        'Dein Auge wird besser. Haha.',
        'Warte, ich ziehe die Handschuhe aus. … Ja, gib her.',
        'Gut. Zu Hause sehe ich mir die Verarbeitung genauer an.',
        'Danke. Das kann ich gebrauchen.',
        'Gut gewählt. Solide verarbeitet.',
        'Extra hergebracht? Das merke ich mir.',
        'Ich sehe, dass du dir beim Aussuchen Mühe gegeben hast.',
        'Danke. Nächstes Mal bringe ich dir etwas Neues bei.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist … ja, genau das!',
        'Gut! Diesmal hast du das echte Stück gefunden!',
        'Ich habe überall gesucht. Woher hast du es?',
        'Haha, gut, gut! Vielen Dank!',
        'Lass mich sehen … Ja, echte Qualität.',
        'Du erinnerst dich? Gut aufgepasst.',
        'Heute bin ich gut drauf. Ich zeige dir einen Trick mehr.',
        'Der Filterkrug kann warten. Erst sehe ich mir das an.',
        'Das werde ich weitergeben.',
        'Danke. … Ich bin kein Redner. Das ist alles.',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist bereit. Hol sie ab.',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Festhalten. Gutes Stück.',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Eine Runde. Der Filter braucht Ruhe. Ich auch.',
        'Farblich klar geschichtet, das Meer. Wie gutes Filtrat.',
        'Die Steine auf der Lore? Die Qualität seh ich von Weitem.',
        'Der Teich ist klar? Hm … Da geht noch was.',
        'Spazieren ist Übung. Die Augen ruhen, die Nase arbeitet.',
        'Was am Feld wächst, landet irgendwann in meinem Filter.',
        'Na, so neugierig? Lernst du von mir das Beobachten? Gut.',
        'Gutes Licht für Flüssigkeiten. Schade, keine Probe dabei.',
        'Handschuhe aus. Die Finger sind schon ganz weiß.',
        'Ich kann nur am Filter stehen? Hmpf. Ich kann auch gehen.',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Klar, aber Schmutz ist drin. Trink das Regenwasser nicht.',
        'Den Mantel hab ich ausgesucht. Dicht, kein Tropfen kommt durch.',
        'Bei so viel Feuchte muss das Feuer gleichmäßig brennen.',
        'Schlamm sinkt ab, oben bleibt’s klar. Gleiches Prinzip.',
        'Bei dem Regenlärm stört keiner. Da kann ich nachdenken.',
        'Es regnet sacht. So bald hört das nicht auf.',
        'Nasse Handschuhe gehen schlecht ab. Heute trag ich keine.',
        'Rutschig. Geh hinter mir. Meine Schritte sind sicher.',
        'Die Luft riecht wie frisch gewaschenes Filtertuch.',
        'Fang Regenwasser auf. Ich zeig dir, was da alles drin ist.',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich hätte gern {item}. Nur echt.',
        'Echte Ware, {item}. Ich trau dir das zu.',
        'Der Filter ruht. Ich denk an {item}.',
        'Für {item} zeig ich dir noch einen Trick.',
        'Hm. Ich hab auch einen Wunsch: {item}.',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, deine Gegengabe! Regal drei, zweites Fach. Greif nicht daneben.',
        'Deine Gegengabe liegt bereit. Ich zähle die Tage, bis du kommst.',
        'Deine Gegengabe ist hier. Abholen und unterschreiben! War nur Spaß.',
        'Deine Gegengabe habe ich getrennt von den Waren abgelegt.',
        'Hol deine Gegengabe ab, sonst berechne ich Lagergebühr.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'He, da bist du. Suchst du Ware oder mich?',
        'Klick, Kiste siebenundvierzig. Gut, sag an.',
        'Heute kamen zwei Wagen. Den ganzen Vormittag habe ich gezählt.',
        'Jemand meinte, drei Kisten fehlen. Dabei hat er sich selbst verzählt.',
        'Was hast du da in der Hand? Schon erfasst?',
        'Der Zähler klemmt wieder. Er braucht Öl.',
        'Rate, wie viele Kisten heute im Lager sind. Wenn du richtig liegst, gibt es Tee.',
        'Ha, bei dem Gesicht willst du bestimmt einen Gefallen.',
        'Lehn dich nicht an den Stapel. Frisch gestapelt. Wenn er fällt, bist du dran.',
        'Viel los? Geht. Was gibt es?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Na klar, danke.',
        'Kommt das ins Buch? Wohl nicht. Gut, ich behalte es selbst.',
        'He, du weißt, wie man Leuten eine Freude macht.',
        'Danke! Lass mich zählen: eins. Gut, vollständig.',
        'Gut gewählt. Du hast Geschmack.',
        'Plötzlich ein Geschenk? Ob du wohl einen Gefallen brauchst?',
        'Hab es, danke. Es kommt in meine Schublade.',
        'Hast du es ausgesucht? Besser, als ich es gekonnt hätte.',
        'Danke. Nächstes Mal darfst du beim Suchen vordrängeln.',
        'Gut, das mag ich.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Moment, ist das … das, was ich erwähnt habe?',
        'Woher weißt du das? Ich habe es niemandem genau erklärt!',
        'Ha, du hast es drauf. Das hatte ich wirklich nicht auf der Rechnung.',
        'Ich habe vergessen, meinen Zähler zu drücken …',
        'So lange gesucht, das ganze Lager durchsucht!',
        'Danke, danke! Heute schaffe ich beim Zählen noch einen Wagen mehr!',
        'Diesen Gefallen schreibe ich ins große Buch.',
        'Sonst rede ich schnell. Jetzt fehlt mir jedes Wort.',
        'Mit deinem Auge solltest du bei meiner Warenauswahl helfen.',
        'Das kommt ins auffälligste Fach. Ich will es jeden Tag sehen.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bei mir. Komm sie abholen.',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Festhalten, Warenausgang abgeschlossen!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Klick! Schaf Nummer zwölf im Hof. Nebenbei gezählt.',
        'Auch beim Spazieren hab ich den Zähler dabei. Gewohnheit.',
        'Wie oft fuhr die Lore? Ich weiß es. Rate mal!',
        'Alles vom Feld kommt zu mir ins Lager. Ich lern’s schon kennen.',
        'Deine Schritte hab ich mitgezählt. Willst du’s wissen?',
        'Fische zählen? Unmöglich. Die wuseln kreuz und quer!',
        'Sonnenbaden ist Pause. Mein Platz hier, such dir einen.',
        'Dreimal gezählt. Auf dem Boot am Meer sind fünf Leute.',
        'Wer hat die Kisten am Lager gestapelt? Schief. Noch mal!',
        'Mitten im Gehen fiel mir ein Posten ein. Jetzt sitzt er.',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen! Ich schau nach, ob das Lagerdach dicht ist.',
        'Zähler im Mantel. Wenn er nass wird, klickt er nicht mehr.',
        'Klick, Pfütze Nummer fünf! Ganz schön viele heute.',
        'Bei Regen kommt kaum Ware. Mal Zeit für eine Runde.',
        'Weg vom Lagertor. Wenn’s reinspritzt, bist du dran!',
        'So viele Tropfen! Die zähl ich nicht mehr. Ich geb auf.',
        'Die Kisten stehen erhöht. Auch bei Wasser bleiben sie trocken.',
        'Der Mantel bläht sich im Wind auf wie eine dicke Kiste.',
        'Kaum Kundschaft bei Regen. Gut zum Abgleichen der Bücher.',
        'Hilfst du nach dem Regen Kisten tragen? Abgemacht!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Klick! Heute nur ein Wunsch: {item}.',
        'Im Lager gesucht: {item}. Hast du was?',
        'Nachgezählt! Ich brauch nur noch {item}.',
        '{item} hätt ich gern. Auf deine Rechnung?',
        'Lach nicht! Dreimal gezählt. Ich will {item}.',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ähm … d-die Gegengabe ist bei mir.',
        'Ich habe eine Gegengabe für dich … wenn du Zeit hast.',
        'Dritte Reihe auf der Ostseite. Ich … ich zeige dir den Weg.',
        'Äh, da wäre eine Gegengabe … für dich.',
        'D-die Gegengabe ist fertig. Hol sie bitte ab.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah … hallo. S-suchst du etwas?',
        'Hm … jemand war an Reihe fünf. Ich habe alles zurückgestellt.',
        'Heute … stehen alle Kisten am richtigen Platz.',
        'Was suchst du? … Ich weiß, wo es steht.',
        'G-guten Morgen.',
        'Die Kiste ist neu … ich weiß noch nicht, wohin damit.',
        'Ich … ich habe nicht geträumt. Ich habe gezählt.',
        'Du musst nicht so leise sein. Ich … ich höre dich.',
        'Die Kisten auf der Westseite wurden verschoben … keiner hat etwas gesagt.',
        'Heute … ist schönes Wetter. Oder?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'F-für mich? … Danke.',
        'Ah … ich weiß gar nicht, was ich sagen soll.',
        'Hm … vielen Dank.',
        'Ich stelle es … in mein eigenes Fach.',
        'Das ist … sehr schön.',
        'Danke … ich bekomme selten Geschenke.',
        'Darf ich … darf ich es jetzt aufmachen?',
        'Ja. Ich … ich stelle es sicher hin.',
        'Hast du … das extra für mich ausgesucht?',
        'D-danke. Bin ich rot geworden?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I-ist das … was ich mir gewünscht habe?',
        'Du erinnerst dich? Ich habe es nur einmal gesagt …',
        'Ich … ich … danke, vielen Dank!',
        'Ah … meine Hände zittern.',
        'Das wollte ich immer schon. Ich habe mich nicht getraut, es zu sagen.',
        'Das kommt ins hinterste Fach. Da findet es keiner.',
        'Ich muss wohl gleich weinen. V-vor Freude.',
        'Woher weißt du es? Ich … mir fehlen die Worte.',
        'Danke … das ist mein b-bestes … ja, mein bestes Geschenk dieses Jahr.',
        'Darf ich … mal drücken? … Ich meine das Geschenk.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'D-die Gegengabe ist hier …',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Du hast sie … sicher? Gut.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ah … hallo. I-ich wollte etwas Luft schnappen.',
        'Die Kisten dort … stehen auch von hier aus gerade.',
        'Das Schaf … es kommt her. D-das beißt doch nicht?',
        'Der Hof ist größer als das Lager … Ungewohnt.',
        'Die Lore … die höre ich sogar drinnen im Lager.',
        'Das Meer … so weit. Unzählbares macht mich nervös.',
        'Du gehst auch spazieren? W-wollen wir zusammen gehen?',
        'Der Stein hier … jemand hat ihn gerade verschoben.',
        'Die Sonne … ganz schön heiß. I-ich bleib lieber im Schatten.',
        'Am Teich ist es still … ich mag stille Orte.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'R-Regen … Die Kisten sind alle drin. Alles gut.',
        'Der Mantel … etwas groß. Die Ärmel rutschen immer runter.',
        'Der Regen … ganz schön laut. Hörst du mich?',
        'I-ich hab die Kisten vom Tor reingeholt. Noch trocken.',
        'Um Pfützen geh ich herum … Nasse Schuhe quietschen.',
        'Wenig Leute bei Regen … I-ich mag das eigentlich.',
        'Kein Regenmantel? S-soll ich dir einen holen?',
        'Das Lagerdach … da tropft’s an einer Stelle. Ist notiert.',
        'Der Regen auf dem Mantel … klingt wie leises Klopfen.',
        'Bis es aufhört … bleib ich noch etwas unterm Dach.',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'A-also … ich hätte gern {item}.',
        'I-ich will schon lang {item}. Geht das?',
        '{item} … Dafür wär hinten noch Platz.',
        'K-keine Eile. Wenn du {item} findest …',
        'Ganz leise: {item}. G-gehört?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist fertig! Rate mal, was drin ist!',
        'Komm schnell, deine Gegengabe holen! Dein Gesicht beim Auspacken will ich sehen.',
        'Die Gegengabe steht im dritten Regal. Lass die Flaschen daneben stehen.',
        'In meinen Notizen steht: Gegengabe abholbereit.',
        'Hier ist die Gegengabe! Sag mir, ob sie dir gefällt!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du! Schau, die Flasche hat die Farbe gewechselt!',
        'Warum kommen Regenwürmer nach Regen raus? Das beschäftigt mich seit heute früh.',
        'Moment, ich muss das notieren … Gut, erzähl.',
        'Die dritte Versuchsreihe ist wieder gescheitert. Aber wie interessant!',
        'Wonach riechst du? Ist das eine neue Pflanze?',
        'Psst, lass die Flasche in Ruhe. Der Bodensatz setzt sich gerade ab.',
        'Letzte Nacht träumte ich vom Experiment. Nach dem Aufwachen habe ich alles notiert.',
        'Ist diese Farbe blau oder violett, was meinst du?',
        'Das Heft ist wieder voll. Ich brauche ein neues.',
        'Hast du in letzter Zeit etwas Seltsames gesehen? Erzähl!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Was ist es? Was ist es?',
        'Oh, wie wurde das gemacht? Weißt du es?',
        'Danke! Darf ich es notieren? Nur eine Zeile!',
        'Schön! Wie haben sie diese Farbe gemischt?',
        'Wie bist du darauf gekommen, mir das zu schenken?',
        'Danke! Ich stelle es neben mein Heft.',
        'Ich rieche erst daran … Mhm, riecht gut. Danke!',
        'Moment, ich brauche Platz. Der Tisch steht voller Flaschen.',
        'Ach, ich freue mich so! Kommst du wieder?',
        'Danke! Am Fenster sehe ich, wie es im Sonnenlicht aussieht.',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah, das ist es! Wo hast du es gefunden?',
        'Das habe ich gezeichnet! Sieh auf diese Seite!',
        'Warte, ich muss mich beruhigen … Geht nicht!',
        'Woher wusstest du, dass ich es wollte? Habe ich das gesagt?',
        'Großartig, ich muss es sofort aufschreiben!',
        'Das kommt mitten auf den Labortisch.',
        'Ich habe ewig danach gesucht, weißt du? Ewig!',
        'Vielen Dank! Heute mache ich kein Experiment mehr!',
        'Mein Herz klopft so schnell … Darf ich das notieren?',
        'Hast du in mein Heft geschaut? Nein? Du bist ja genial!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist hier. Komm schnell!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du sie? Los, sag schon, gefällt sie dir?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Beobachte beim Gehen! Die Ameise trägt mehr als ihr Gewicht!',
        'Die Ringe im Teich! Sind das die Fische oder der Wind?',
        'Ein paar Blätter fürs Notizbuch! Die leg ich hinein!',
        'Warum grasen alle Schafe in dieselbe Richtung? Weißt du’s?',
        'In den Steinen auf der Lore steckt vielleicht was Neues!',
        'Das Meer war eben blau, jetzt grün! Das schreib ich auf!',
        'Die Blume ist neu! … Ach, bloß von der anderen Seite!',
        'Dein Schatten ist viel kürzer als heute früh!',
        'Der Hof klingt auf sieben Arten! Mindestens! Hab gezählt!',
        'Still! Ein unbekanntes Insekt sitzt auf deiner Schulter!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen! Überall Regenwürmer! Die zähl ich!',
        'Ringe in Ringen, wenn’s in die Pfütze tropft. Wie schön!',
        'Das Heft ist unterm Mantel. Ich will jetzt schon schreiben!',
        'Wie schmeckt Regen? … Nach gar nichts. Aufschreiben!',
        'Schau! Warum sind die Tropfen auf den Blättern rund?',
        'Stickig im Mantel! Aber das Heft soll trocken bleiben.',
        'Jetzt kriechen die Schnecken raus. Wo wollen die hin?',
        'Eine Flasche Regenwasser! Mal sehen, was da drin ist!',
        'Wie viele Sekunden zwischen Blitz und Donner? Ich zähl mit!',
        'Gibt’s einen Regenbogen? Ich will messen, wie breit er ist!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich will {item} untersuchen! Heute noch!',
        '{item}. Schon gezeichnet, nie gesehen!',
        '{item}. Wie fühlt sich das wohl an?',
        '{item}! Das fehlt auf dem Labortisch!',
        'Warte, jetzt weiß ich’s: Ich will {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hm? Ach, die Gegengabe. Sie liegt beim Notizbuch.',
        'Die Gegengabe ist bereit … Habe ich mir den richtigen Tag gemerkt?',
        'Ich habe eine Gegengabe für dich. Nachgeprüft, sie ist deine.',
        'Die Gegengabe … Wo war sie? Hier. Hol sie ab.',
        'Deine Gegengabe steht bereit. Komm sie holen.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hm … ach, du bist es. Verzeih, ich war mitten in einem Gedanken.',
        'Zufall, sagst du? Warum ist es dann beim dritten Mal genauso?',
        'Hm, Moment, diese Zahl stimmt nicht.',
        'Unter der Lupe siehst du, dass sich die Blattadern verzweigen. Hier.',
        'Meine Schlussfolgerung von gestern habe ich verworfen. Zum Glück.',
        'Hm? Was sagtest du gerade? … Hm, ich war wieder abgelenkt.',
        'Ich denke seit drei Tagen über die Frage nach und komme nicht weiter.',
        'Hast du einen Beleg? … Keinen? Dann prüf es noch mal.',
        'Die letzte Seite ist voll. Die Hälfte der Fragen bleibt offen.',
        'Setz dich. … Ich meine, dort steht ein Stuhl.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hm? Für mich? … Danke.',
        'Das hätte ich fast übersehen. Danke dir.',
        'Das hier … Lass mich schauen. Ja, gut.',
        'Danke. Ich muss erst das Notizbuch weglegen.',
        'Wie kamst du auf dieses Geschenk? … Ach, egal. Danke.',
        'Feine Arbeit. Ich sehe es mir unter der Lupe an.',
        'Vielen Dank. Ich war gerade in Gedanken versunken.',
        'Ich habe es. … Hm, ich freue mich.',
        'Das kann ich gebrauchen. Danke.',
        'Du hast an mich gedacht? … Ich meine, danke dafür.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das … ist das, was ich erwähnt hatte?',
        'Warte, ich muss prüfen … Ja, das ist es.',
        'He, hehe … Verzeih, ich musste lachen.',
        'Eigentlich wollte ich nach der Forschung danach suchen.',
        'Woher weißt du es? Es stand nur in meinem Heft.',
        'Ich … brauche einen Moment, um mich zu sammeln.',
        'Darauf habe ich lange gewartet. Vielen Dank.',
        'Die heutige Frage kann warten.',
        'Ich weiß nicht, wie ich dir danken soll. … Wirklich nicht.',
        'Hm … danke. Ich werde es immer behalten.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe liegt neben dem Notizbuch. Hol sie ab.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Fest in der Hand? … Hm, gut.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hm … ich gehe spazieren. Vor allem denke ich nach.',
        'Das Schaf hält am selben Fleck. Zufall? Ich prüf das noch.',
        'Die Zeit zwischen den Wellen … Oh, verzeih, ich zähle wieder.',
        'Wie die Wolke aussieht? … Wie eine ungelöste Frage.',
        'Die Spur der Lore ist tiefer als gestern. Ich messe nach.',
        'Teichtemperatur morgens und abends? Noch nicht gemessen.',
        'Wie lang stand ich hier? … Hm, wirklich so lange?',
        'Die Blätter sitzen einander gegenüber. Ich prüfe das noch.',
        'Gehen hilft beim Denken. Eine meiner wenigen Gewissheiten.',
        'Du links, ich rechts. … Ach, das hat nichts zu bedeuten.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen … Hm, tatsächlich. Ist mir gar nicht aufgefallen.',
        'Man musste mich erst an den Mantel erinnern. Zum Glück.',
        'Tropfen klingen beim Aufprall verschieden laut. Warum wohl?',
        'Das Heft bleibt im Mantel. Ich merk’s mir einstweilen.',
        'Die Pfützenform verrät es. Der Hof ist nicht ganz eben.',
        'Regen bis abends? Was spricht dafür? … Die Wolken? Ja.',
        'Die Lupe beschlägt bei Regen. Schlecht zum Beobachten.',
        'Hm? In einer Pfütze? … Daher die kalten Schuhe.',
        'Regen hilft beim Konzentrieren. Mir zumindest.',
        'Nach dem Regen schau ich, was aus dem Boden kommt.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich will {item}. … Ergebnis geprüft.',
        'Hm … ich denk an {item}. Vor allem daran.',
        'Notizbuch: {item}. Drei Fragezeichen.',
        '{item}? Dann wär das prüfbar. Vermutlich.',
        'Ich geb’s zu: Ich denk heut an {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, du bist zu weit gelaufen! Dein Name steht auf dem Paket.',
        'Das Paket mit der blauen Schnur wartet schon ewig auf dich. Hol es ab!',
        'Hast du die Hände frei? Deine Gegengabe. Ich lasse erst los, wenn du sie fest hast.',
        'Ich weiß noch, welche Farbe dir gefällt. Beim Auspacken siehst du es.',
        'Die Gegengabe ist hier. Ich gehe erst wieder zu den Kunden, wenn du sie hast.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ich erkenne deinen Schritt. Du streifst jedes Mal zweimal die Schwelle.',
        'Gib mir deine Hand. Den Knoten kennst du, oder? Gut, noch einmal.',
        'Das blaue Etikett muss nach außen, dann sieht man es beim Tragen sofort. Deins habe ich schon gedreht.',
        'Der Stuhl ist frei, setz dich. Vom Zusehen tun mir schon die Beine weh.',
        'Du hast letztes Mal winzig geschrieben. Gut, dass ich deine Schrift kenne.',
        'Deine Sohlen sind ganz nass! Wisch sie an dem Lappen ab, sonst fällst du hier hin.',
        'Warte, die Ecke kratzt. Ich falte sie nach innen … Jetzt geht es. Hier.',
        'Ich habe nicht in den Brief geschaut. Der Umschlag war fast offen, ich habe ihn nur zugedrückt.',
        'Ich habe deinen Knoten ausprobiert. Der hält ziemlich gut. … Das sage ich nur einmal.',
        'Wieder da? Den Tee habe ich schon eingeschenkt, damit er etwas abkühlt.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Empfängerin Kiri? … Ach, ich. Das habe ich ganz automatisch vorgelesen. Danke.',
        'So plötzlich dachte ich fast, es wäre Ware zum Verschicken. Warte, ich nehme es ordentlich.',
        'Auf dem Tresen würde es jeder anfassen. Dafür ist es mir zu schade. Gib her.',
        'Ja, ich habe es. Lauf langsamer, ich habe noch nicht Danke gesagt.',
        'Du hast dafür diesen Umweg gemacht? Komm rein und trink erst ein Glas Wasser.',
        'Dein Geschmack geht in Ordnung. … Sehr gut sogar. Ich nehme es mit nach Hause.',
        'Wer sagt, mir gefällt es nicht? Ich habe gerade den Tisch gewischt. Der muss trocknen.',
        'Hast du es ausgesucht? Daher sieht es anders aus als die Ware im Regal. Ich mag es.',
        'Wieso in die Schublade? Dort liegt mein persönliches Zeug.',
        'Ich habe das Geschenk sicher. Was grinst du? … Gut, ich freue mich auch ein bisschen.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist es! … War ich so laut? Ich habe schon tagelang gesucht.',
        'Ich habe es einmal über den Tresen gesagt. Sogar das Murmeln hast du dir gemerkt?',
        'Gib her, halt es nicht so hoch! Die, die es haben will, steht vor dir.',
        'Das Fach in meiner Schublade ist dafür frei. Gut, erwischt, ich wollte es schon lange.',
        'Ich wollte dir ganz gelassen danken. Schau, ich halte sogar das Etikett verkehrt herum.',
        'Frag nicht, ob es mir gefällt. Sieh doch, wie ich grinse!',
        'Wie hast du es gefunden? War der Weg gut? Setz dich näher, ich will alles hören.',
        'Den Wunschzettel kann ich weglegen. Auf die Rückseite schreibe ich deinen Namen.',
        'Gegen nichts würde ich es eintauschen. Du hast es für mich ausgesucht, das sagt alles.',
        'Ja, das habe ich mir am meisten gewünscht. Danke dir. … Das sage ich gern noch einmal.',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist für dich zurückgelegt. Nimm sie mit, dann muss ich nicht dauernd dran denken.',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Das Schnurende liegt außen. Ein Zug, dann ist es offen. Sag mir später, ob es dir gefällt.',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ein bisschen Sonne. … Die Pakete sind alle verschnürt!',
        'Der Knoten am Stall war grässlich. Hab ihn neu gebunden.',
        'Die Plane auf der Lore sitzt nicht richtig. … Ich mach das.',
        'Seewind. Dein Kragen steht hoch. Still, ich richte ihn.',
        'Warum läufst du mir nach? … Na gut, gehen wir zusammen.',
        'Irgendwo blüht’s. Der Duft reicht bis zum Schalter.',
        'Der beste Sitzstein ist am Teich. Das weißt du doch.',
        'Auf dich gewartet? Quatsch. Ich bin zufällig hier.',
        'Ich hab ein Bonbon. Nur eins. … Na los, nimm schon.',
        'Die Etiketten kleben schief. An den neuen Kisten! Furchtbar.',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Die Ware ist abgedeckt. Mach dir keinen Kopf.',
        'Meine Kapuze sitzt schief? … Sag das doch gleich!',
        'Wieder kein Mantel? Na komm, rück näher zu mir.',
        'Bei Regen dauert’s. Ich überleg, was ich den Kunden sage.',
        'So viele Pfützen! Tritt in meine Spuren. Bleib dicht dran.',
        'Regen auf den Paketen … Da zieht sich mir alles zusammen.',
        'Doppelknoten am Mantel. Der hält im Wind. Deiner auch?',
        'Der Regen klingt schön. … Wir müssen nicht länger bleiben.',
        'Wechsel die Schuhe. Nicht, dass du dich noch erkältest.',
        'Nach dem Regen Tee am Schalter? … Wenn wir eh dort sind.',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '{item}? Denk ich nie dran! … Na ja.',
        'Wunschzettel: {item}. Nicht vorlesen!',
        'Für {item} ist die Schublade frei.',
        'Für {item} bind ich die Knoten schöner.',
        'Was ich will? {item}. Sag ich nur einmal.',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Komm vor dem Gehen kurz vorbei. Ich habe dir eine Gegengabe versprochen.',
        'Die Gegengabe ist versiegelt. Dein Name steht darauf.',
        'Die Gegengabe ist unter dem Tresen. Ich gebe sie dir persönlich.',
        'Seit deinem letzten Geschenk denke ich an diese Gegengabe.',
        'Die Gegengabe ist bereit. Komm, wann es dir passt. Ich warte.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Setz dich. Ich habe dir den Stuhl freigehalten.',
        'Erzähl in Ruhe. Die Auftragsmappe bleibt offen.',
        'Heute früh hat eine alte Dame eine halbe Stunde erzählt. Am Ende wollte sie nur einen Beutel Salz.',
        'Heute Nachmittag regnet es. Ich prüfe die Plane noch einmal.',
        'Auf dem Zettel ist die Schrift verlaufen. Ich frage beim Kunden noch mal nach.',
        'Die Lieferung von gestern kam pünktlich an. Jetzt bin ich beruhigt.',
        'Ja, erzähl. Ich höre dir zu.',
        'Ein Kind fragte nach seinem Paket. Es war noch nicht da, also habe ich mit ihm gewartet.',
        'Du sagst so wenig heute. Bist du müde?',
        'Das Siegelwachs ist aus. Heute Nachmittag hole ich neues.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? … Danke. Ich lege erst die Mappe weg.',
        'Ich dachte, du wolltest etwas bestellen. Vielen Dank.',
        'Ja, ich habe es angenommen.',
        'Danke. Zu Hause kommt es aufs Fensterbrett.',
        'Du hast es sorgfältig eingepackt. So sorgfältig packe ich es auch aus.',
        'Danke für den Weg. Setz dich noch einen Moment.',
        'Vielen Dank. … Nach der Arbeit werde ich wohl die ganze Zeit lächeln.',
        'Das ist schön. Danke.',
        'Du hast es ausgesucht? … Es gefällt mir sehr.',
        'Danke. Ich werde mich erinnern, von wem es kommt.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das … Wie hast du …',
        'W-was wollte ich gerade sagen?',
        'Das ist es. … Darauf habe ich lange gewartet.',
        'Verzeih, ich kann gerade … nichts sagen.',
        'Ich habe es einmal erwähnt. Du hast es dir gemerkt.',
        'Als Kind bekam ich nicht, worauf ich gehofft hatte. Diesmal … schon.',
        'Danke dir. Ich … danke.',
        'Ich möchte es einen Moment ansehen. Nur kurz.',
        'Ich muss mich setzen. … Setz dich auch.',
        'Bei den Aufträgen lasse ich mir heute ein bisschen Zeit.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist versiegelt. Ich warte auf dich.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt hast du sie. … Gut.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Die Auftragsmappe liegt am Schalter. Mal die Hände frei.',
        'Wir haben Zeit. Erzähl ganz in Ruhe.',
        'Die Lore erinnert mich daran, was ich verschicken muss.',
        'Ein Boot auf dem Meer. Kommt wohl von der Lieferung zurück.',
        'Ein Schaf blökte mich an. Ich hab’s ausreden lassen.',
        'Auf diesem Hofweg fahren die meisten Lieferwagen.',
        'Sonnig. Heute kommt die Ware ohne Regenplane aus.',
        'Hast du viel zu tun? Denk trotzdem an deine Pausen.',
        'Schon wieder Kisten aus dem Lager. Der Nachmittag wird voll.',
        'Am Teich ist es still. Da denkt man einen Satz zu Ende.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet. Ich hab die Planen vorhin zweimal nachgezogen.',
        'Dein Kragen sitzt locker. Ich knöpfe ihn dir zu.',
        'Bei Regen dauern Lieferungen länger. Ich gebe Bescheid.',
        'Kein Grund zur Eile. Geh langsam, ich begleite dich.',
        'Wenn ein Wagen durch die Pfütze fährt, spritzt’s. Komm her.',
        'Es prasselt laut. Könntest du das bitte wiederholen?',
        'So gleichmäßig, wie es regnet, hält das bis abends an.',
        'Wenig Aufträge. Zeit, das Siegelwachs aufzufüllen.',
        'Nasse Schuhe? Hinter dem Schalter ist ein trockenes Tuch.',
        'Still ist der Hof im Regen. Ich hör dir hier gern zu.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich will’s einmal aussprechen: {item}.',
        'Keine Eile. Wenn du Zeit hast: {item}.',
        'Ich wünsche mir schon länger {item}.',
        '… {item}. Verzeih, ich denk nur laut.',
        '{item}. Das wär ein schöner Tag.',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Gegengabe! Die kostet nichts. Nimm sie ruhig!',
        'He, ich habe deine Gegengabe aufgehoben. Keine falsche Bescheidenheit!',
        'Deine Gegengabe liegt oben im Regal. Das Fach steht nicht zum Verkauf.',
        'Komm, deine Gegengabe! Diesmal lege ich drauf, haha.',
        'Ich habe deine Gegengabe aus dem Norden mitgebracht. Nimm sie!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du! Was willst du heute sehen? Meine Preise sind ehrlich.',
        'Das hier? Zum Einkaufspreis für dich. Sag es keinem weiter.',
        'Jemand wollte mir Kupfer als Silber andrehen. Hält der mich für blind?',
        'Nach drei Tagen zu Fuß sind meine Sohlen ganz dünn.',
        'Bei dem Blick hast du was ins Auge gefasst. Sag schon!',
        'Im Norden hat es viel geregnet. Einiges ist teurer geworden.',
        'Feilschen? Klar, nenn mir deinen Preis.',
        'Setz dich zu mir. Ich ruhe gerade die Füße aus.',
        'Fühl den Stoff. Der ist wirklich gut.',
        'Heute früh aufgemacht und schon drei Verkäufe!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Haha, muss ich Wechselgeld geben?',
        'Danke! Du kommst gleich zur Sache. Das mag ich.',
        'Feine Ware! Die kommt mir nicht ins Regal.',
        'He, besser als das Zeug in meinem Regal.',
        'Nehme ich! Nächstes Mal runde ich bei dir ab.',
        'Danke! Genau das fehlt mir. Woher wusstest du es?',
        'Haha, einfach so ein Geschenk? Erst prüfe ich, ob es echt ist.',
        'Gut, das behalte ich. Unverkäuflich.',
        'Danke, der Weg hat sich gelohnt.',
        'Du hast ein Auge dafür. Hilf mir mal beim Einkauf.',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh! Das ist es! Wo hast du es aufgetrieben?',
        'Ich war in drei Orten und habe es nirgends gefunden!',
        'Gut gemacht, du findest bessere Ware als ich!',
        'Warte, lass mich sehen … Echt! Wirklich echt!',
        'Das verkaufe ich für kein Geld der Welt!',
        'Haha, Stand zu! Heute verkaufe ich nichts mehr!',
        'Jetzt hast du mich wirklich sprachlos gemacht.',
        'Du hast dir den Satz gemerkt? Ich selbst hatte ihn fast vergessen!',
        'Gut, dich zähle ich jetzt zu meinen Freunden.',
        'Danke! Das verwahre ich gut, damit es unterwegs heil bleibt.',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bei mir. Komm sie holen!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festhalten! Kostet nichts, keine Sorge!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Viel los am Stand. Ich dreh ’ne Runde und prüfe die Preise.',
        'Was hier wächst, bringt in der Stadt einen guten Preis.',
        'Gute Wolle dieses Jahr. Das seh ich auf den ersten Blick.',
        'Ein Schiff! Ich muss zuerst sehen, was es an Bord hat.',
        'Das aus der Lore bringt im Norden das Doppelte. Ehrlich.',
        'Nicht nur nachlaufen. Sag, was du kaufen willst.',
        'Viel herumgekommen. Dieser Hof gehört zu den besten.',
        'Wollte mich einer runterhandeln! Ha, keine Chance.',
        'Zurück geht’s über Osten. Da fehlt es an gutem Material.',
        'Bei der Sonne lüfte ich die Ware. Dann glänzt sie mehr.',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen. Plane überm Regal. Alles da, alles trocken.',
        'Bei Regen läuft wenig. Mal ausruhen.',
        'Den Mantel hab ich im Süden eingetauscht. Hält dicht!',
        'Miese Wege bei Regen. Ich fahr zwei Tage später ab.',
        'Kein Mantel? Ich hab einen. Günstig für dich … Scherz!',
        'Mit dem Regen steigt mancher Preis. Das hab ich im Blick.',
        'Raus aus der Pfütze! Mit nassen Schuhen kommst du nicht weit.',
        'Wer bei Regen kauft, meint’s ernst. Dem mach ich einen Preis.',
        'Bin beim Handeln mehr bei Regen gelaufen als bei Sonne.',
        'Wenn’s aufklart, darfst du dir die neue Ware zuerst ansehen.',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Kommt her! Gute Ware ist schnell weg!',
          'Nicht bloß schauen! Fass an, dann merkst du die Qualität!',
          'He, da drüben! Ja, du! Komm und schau!',
          'Preise stehen dran. Ehrlich, für alle gleich!',
          'Rufen will gelernt sein. Klare Stimme, scharfer Blick.',
          'Der hat schon dreimal hergesehen. Der kommt bestimmt.',
          'Rufst du mit? Zehn Prozent für dich, haha!',
          'Frisch aus dem Norden! Mehr gibt’s davon nicht!',
          'Der Arm wird müde. Macht nichts, ich wink weiter!',
          'Na, kommt schauen! Ob ihr kauft oder nicht!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Klartext: Heut will ich {item}!',
        'Drei Orte. Nirgends {item}. Bei dir?',
        '{item}! Gesehen und gleich gewollt!',
        'Hast du {item}? Kein Gerede. Will ich.',
        'Vor der Heimfahrt will ich noch {item}.',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist gewogen. Schön schwer, hol sie ab.',
        'Eine Gegengabe für dich. Kein Preis, kein Feilschen.',
        'Die Gegengabe ist in der Warenkiste. Meine Waage liegt oben drauf.',
        'Hol die Gegengabe, bevor ich mich zu sehr daran gewöhne.',
        'Deine Gegengabe ist bereit. Nimm sie mit, wenn du vorbeikommst.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, da bist du. Frisch geputzt, die Waage. Glänzt sie?',
        'Schönes Wetter. Das Geschäft läuft … na ja. Ha.',
        'Hast du dich schon mal gewogen? … War nur ein Scherz.',
        'Unterwegs kam Regen auf. Die Waage und ich sind unter einen Baum geflüchtet.',
        'Willst du das hier? Schau erst genau hin. Eilt nicht.',
        'Setz dich. Ich habe Tee, leider kalt.',
        'Gestern wollte mir einer ein falsches Gewicht eintauschen. Ich habe ihn weggeschickt.',
        'Zehn Jahre habe ich die Waage. Sie ist genauer als ich.',
        'Was möchtest du wissen? Ich sage dir alles, was ich weiß.',
        'Wieder da? Hast du mich vermisst oder meine Ware?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Das muss ich wiegen … Scherz. Danke.',
        'Gute Ware. Danke.',
        'So selten bekomme ich etwas, dass selbst die Waage staunt.',
        'Danke. Das bleibt ganz unten in meiner Kiste. Unverkäuflich.',
        'Gut gewählt. Du hast ein Händlerauge.',
        'Habe es. Nächstes Mal mache ich dir den Tee warm.',
        'Danke dir. … Diesmal ganz im Ernst.',
        'Jetzt schulde ich dir einen Gefallen. Gut, den schulde ich dir gern.',
        'Nicht schlecht, genau das richtige Gewicht.',
        'Danke. Das nehme ich auch mit auf Reisen.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ha … wo hast du das gefunden?',
        'Jahrelang gesucht, und du findest es auf Anhieb.',
        'Sonst rede ich immer viel. Heute fehlen mir die Worte.',
        'Ich müsste es wiegen … Ach, ich mag es nicht auf die Waage legen.',
        'Danke. … Ich brauche einen Augenblick.',
        'Eigentlich wollte ich es auf der nächsten Reise im Süden suchen.',
        'Du erinnerst dich, was ich nebenbei gesagt habe?',
        'Gut, gut. Heute gebe ich einen aus.',
        'Das hänge ich neben die Waage und sehe es jeden Tag.',
        'Du hast gewonnen. Jetzt fällt mir nichts mehr ein.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist in der Warenkiste. Hol sie ab.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt sie gut fest. Die hat Gewicht.',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Die Waage hütet den Stand. Ich vertrete mir die Beine.',
        'Das Schaf ist gut im Futter. … Lebendware nehm ich nicht.',
        'Wie viel trägt die Lore wohl? Ich schätze recht genau.',
        'Salz in der Seeluft. Zeit, die Messingwaage zu polieren.',
        'Eine Runde im Hof ist bequemer als ein Tag auf Reisen.',
        'Ah, du. Ich wollte dir was erzählen … Hab’s vergessen.',
        'Das wächst schön gleichmäßig. Kann direkt in den Verkauf.',
        'Das Lager kriegt Ware, was? Hör ich an den Schritten.',
        'Sonne wärmt mich und die Waage. Da redet man sanfter.',
        'Langsam, in meinem Alter … Scherz. So alt bin ich nicht.',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen. Die Messingwaage ist dicker eingepackt als ich.',
        'Der Mantel ist alt. Zweimal geflickt und immer noch fest.',
        'Bei Regen reist keiner. Das Geschäft kann mal ruhen.',
        'Der Regen fällt so gleichmäßig, als hätte ich ihn gewogen.',
        'Langsam. Wenn die Waage stürzt, tut mir das weh.',
        'Regen lädt zum Plaudern ein. Da hat es keiner eilig.',
        'Der Himmel in der Pfütze. Hübsch! … Unverkäuflich.',
        'Die Preise ändern sich bei Regen. Ich wäge schon ab.',
        'Durchnässt? Komm an den Stand, da ist eine Plane.',
        'Nach dem Regen muss der Weg zwei Tage trocknen. Dann zieh ich.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Kommt schauen. Erst in Ruhe ansehen, dann reden wir.',
          'Meine Waage stimmt. Kannst gern selbst wiegen.',
          'Nur her, keine Scheu. Gucken kostet nichts.',
          'Geh gemütlich weiter … Ach, schau doch erst mal rein.',
          'Kunden rufen ist wie Waage putzen. Man braucht Geduld.',
          'Neue Ware, kleine Auswahl. Weg ist weg. Ha!',
          'Du da, dich kenn ich doch … Scherz. Komm, setz dich.',
          'Ich wink und wink, und es kommen lauter Bekannte. Auch gut.',
          'Fairer Preis, volles Gewicht. Sag ich seit zehn Jahren.',
          'Schönes Wetter, viel los. Da wink ich einfach weiter.',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nur so … im Ernst: Ich will {item}.',
        'Neben der Waage wär Platz für {item}.',
        'Jahrelang {item} gesucht. Heut wieder.',
        'Ich feilsch nicht. Ich hätte gern {item}.',
        'Was nehm ich am liebsten mit? {item}.',
      ],
    },
  },
};
