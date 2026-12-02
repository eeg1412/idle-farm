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
    },
  },
};
