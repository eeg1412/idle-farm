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
        'He, lauf nicht gleich weg! Deine Gegengabe steht heute ganz oben.',
        'Deine Gegengabe liegt doch unter den Zetteln – komm sie schnell holen!',
        'Heute bist du mal mit Empfangen dran, also komm rüber zur Gegengabe!',
        'Wenn du damit fertig bist, hol dir doch noch deine Gegengabe bei mir ab.',
        'Die Gegengabe ist längst eingepackt – fehlt nur noch, dass du sie abholst!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, da bist du ja! Die Liste steht, aber eins schieb ich dir noch dazwischen.',
        'Immer langsam! Du siehst schon wieder aus, als hättest du drei Sachen auf einmal.',
        'Keine Hektik, trink erst mal ’nen Schluck Wasser. Was brennt denn am meisten?',
        'Heute früh lagen zwei Aufträge quer – hat mich ewig gekostet, die zu sortieren.',
        'Sag mal ehrlich: Hast du gestern wieder heimlich zuerst die spätere Aufgabe gemacht?',
        'Ach, fass bloß den Stapel nicht an! Sonst sortier ich bis Mittag alles neu.',
        'Mann, was für ein Wind heute! Zwei Zetteln bin ich über den halben Hof nachgejagt.',
        'Hm, doch umentschieden? Klar, sag mir einfach Bescheid, dann plan ich um.',
        'Guck dir mal meine Schrift an – wenn’s schnell geht, les ich die selbst kaum noch.',
        'Schon durch für heute? Auch wenn nicht, setz dich kurz, die Minute muss drin sein.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ach, das ist für mich? Ich dachte schon, da kommt der nächste Auftrag rein!',
        'Warte kurz, ich leg erst den Stift weg … so, jetzt her damit!',
        'Mensch, du bist ja lieb – noch nicht mal mit deiner Liste durch und denkst schon an mich!',
        'Das pack ich heute Abend in Ruhe aus – wehe, du lachst mich aus!',
        'Danke dir! So was Schönes schreib ich mir heute ganz oben auf die Liste.',
        'Äh … was wollte ich eben noch sagen? Ach egal, vielen lieben Dank!',
        'Na endlich liegt mal was auf dem Tisch, das nicht nach Arbeit schreit!',
        'Das hast du selbst ausgesucht? Richtig hübsch! Bloß nicht auf die Zettel legen.',
        'Oh, da bist du mir ja zuvorgekommen – ich wollte dir doch auch mal was schenken.',
        'Das nehm ich riesig gern! Und jetzt steh nicht so rum, setz dich doch kurz.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nanu, ist das nicht das, was ich neulich erwähnte? Du hast’s echt besorgt!',
        'Warte, warte, sag noch nichts – lass mich das erst mal in Ruhe bestaunen!',
        'Das stand schon ewig ganz unten auf meinem Zettel, für irgendwann mal …',
        'Ach herrje, jetzt ist mein ganzer Plan futsch – du bist einfach zu aufmerksam!',
        'Woher wusstest du das bloß? Ich hab’s doch nur ein einziges Mal nebenbei gesagt!',
        'Schluss für heute, ich plan gar nichts mehr – ich schau mir jetzt nur noch das an!',
        'Meine Hände zittern ja richtig … ach, guck mich doch nicht so an!',
        'Das hab ich ewig vor mir hergeschoben, und du zauberst es einfach her!',
        'Das braucht ’nen Ehrenplatz … hier vielleicht? Ach nein, lieber gut geschützt.',
        'Na toll, jetzt steht meine Schuld bei dir auf der Liste aber ganz oben!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt gut verwahrt bei mir – komm vorbei, sobald du Zeit hast!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Alles gut verstaut? Prima, dann streich ich den Punkt mal von meiner Liste!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Kurz mal frische Luft schnappen – vom vielen Zettelsortieren flimmert’s mir schon!',
        'Guck mal zum Stall rüber, selbst die Lämmchen stehen beim Trinken brav Schlange.',
        'Ich hab eben mal gezählt: Heute ist auf dem Hof echt deutlich mehr los als gestern.',
        'Die Bank am Teich sieht herrlich aus – sobald die Liste steht, setz ich mich da hin.',
        'Die Lore fährt ja eine Runde nach der anderen – pünktlicher als manch einer hier, haha!',
        'He, tritt bloß nicht auf das Gras da! Das Feldteam hat heute früh extra gewarnt.',
        'Psst, kleines Geheimnis: In meiner Tasche stecken noch zwei Zettel zum Wegsortieren.',
        'Kurz die Sonne genießen, dann flutschen die Aufgaben heute Nachmittag bestimmt besser.',
        'Rat mal, was ich vorm Rausgehen auf Platz eins gesetzt hab? Hihi, verrat ich nicht!',
        'Einmal quer über den Hof geschlendert, und schon weiß ich genau, wer gerade alle Hände voll hat.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bloß kein Tropfen auf die Zettel in der Tasche! Hab sie extra dreifach in Wachspapier.',
        'Bei Regen ist es auf dem Hof schön ruhig – da krieg ich meine Listen viel besser klar.',
        'Huch, voll in die Pfütze getreten! Lach nicht so, zieh mich lieber mal raus!',
        'Das gießt ja wie aus Eimern – die Arbeit draußen müssen wir heute wohl verschieben.',
        'Wie der Regen so prasselt, klingt’s fast, als würde mich jemand bei den Zetteln hetzen.',
        'Ach Mensch, wo ist denn dein Regenmantel? Schnell unters Dach, ich komm gleich rüber!',
        'Auch bei Regen sitz ich nicht untätig rum – ich überleg schon, was morgen früh drankommt.',
        'Meine Kapuze tropft dauernd runter – ich schreib schon ganz schief, so umständlich!',
        'Schau mal, der Teich steht schon ordentlich höher – bei der Fischzucht wird’s heute rundgehen.',
        'Komm nach dem Regen bei mir vorbei, dann sortieren wir die liegengebliebenen Zettel zusammen!',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Übrigens, heute hätt ich total gern {item} – steht heimlich ganz oben!',
        'Rat mal, was ganz unten auf meinem Zettel steht? Genau, {item}!',
        'Bekäm ich heute {item}, würden meine Listen nachher wie von selbst flutschen!',
        'Ach, ich erwähn nur mal so {item} – bloß nicht als offiziellen Auftrag notieren!',
        'Das zählt heute nicht als Auftrag, ich wünsch mir einfach privat {item}.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe liegt schon bereit, im dritten Fach – komm sie dir doch abholen.',
        'Übrigens, eine kleine Privatsache: Deine Gegengabe kannst du dir heute holen.',
        'Deine Gegengabe wartet hier die ganze Zeit auf dich – schau doch kurz vorbei.',
        'Ich hab’s mir heute extra eingetragen, dir die Gegengabe zu geben. Kommst du kurz?',
        'Ich hab dein letztes Geschenk noch gut im Kopf – hol dir doch bitte deine Gegengabe ab.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hallo! Bringst du mir einen Auftrag vorbei, oder schaust du einfach mal so rein?',
        'Einen kleinen Moment bitte, die Zeile mach ich eben fertig … so, jetzt hör ich zu.',
        'Übrigens, als du vorhin „morgen“ sagtest – meintest du früh oder den ganzen Tag?',
        'Ach je, hier ist die Tinte etwas verlaufen. Ich schreib die Seite lieber sauber ab.',
        'Dreimal hab ich’s nachgeprüft, und am Ende war’s mein eigener Schreibfehler … peinlich.',
        'Sag mal, wenn du „das da“ meinst, könntest du kurz draufzeigen? Dann weiß ich’s genau.',
        'Setz dich doch ruhig – ohne mein Buch bin ich eigentlich gar nicht so streng.',
        'Nanu, die Tinte geht schon zur Neige. Hast du zufällig noch ’nen Stift dabei?',
        'Ich war heute extra eine Viertelstunde früher da und hänge trotzdem noch hinterher.',
        'Die Änderung, um die du mich neulich gebeten hast, hab ich schon sauber nachgetragen.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, das ist wirklich für mich? Warte kurz, ich klapp erst eben das Buch zu.',
        'Vielen Dank! Äh … das Datum muss ich wohl nicht notieren, was? Haha, reine Gewohnheit.',
        'Danke, ich hab’s – ach, was sag ich denn, ich freu mich wirklich sehr darüber!',
        'Wie ordentlich das eingepackt ist! So was Akkurates macht mir immer besonders Freude.',
        'Das hier kommt natürlich nicht ins Geschäftsbuch – das heb ich ganz privat für mich auf.',
        'Ich bekomme sonst eher selten Geschenke … sah das beim Annehmen hoffentlich nicht zu steif aus?',
        'Wirklich lieben Dank – auch ohne Eintrag werde ich diesen Tag bestimmt nicht vergessen.',
        'Erst dachte ich, du willst einen Auftrag ändern … puh, da ist mir so eine Überraschung lieber!',
        'Ich leg’s mal hier an den Rand – ach nein, ich halt’s lieber selbst gut fest.',
        'Danke, dass du dir extra den Weg gemacht hast! Das rechne ich dir wirklich hoch an.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau die Sorte, von der ich mal sprach! Form und Farbe stimmen bis ins Detail!',
        'Du hast dir tatsächlich sogar die kleinen Einzelheiten gemerkt, die ich erwähnt hab?',
        'Lass mich kurz durchatmen und noch mal hinsehen – tatsächlich, es ist genau das!',
        'Ganz hinten im Buch hab ich’s mir heimlich notiert und dann doch verlegen gestrichen.',
        'Sonst bringe ich meine Sätze doch immer ordentlich zu Ende … wirklich, tausend Dank!',
        'Du merkst dir das besser als ich selbst – das macht mich ja fast ein wenig verlegen.',
        'Eigentlich wollte ich es erst nächsten Monat kaufen. Na, der Plan hat sich wohl erledigt!',
        'Nanu … wo hab ich eben bloß meinen Stift hingelegt? Ach egal, der kann jetzt warten!',
        'Vor lauter Freude fehlen mir glatt die Worte – stell dir einfach vor, ich sag hundertmal Danke!',
        'In diese Seite mache ich heute ganz bewusst ein kleines Eselsohr zur Erinnerung.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt schon fix und fertig bereit – komm gern vorbei, wenn’s passt.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut, jetzt ist sie sicher in deinen Händen – danke, dass du sie annimmst!',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich notier mir gerade das Wetter – sonnig, leichte Brise, wirklich rundum angenehm.',
        'Vor dem Spaziergang hab ich das Buch zugeklappt. Ab und zu muss der Kopf ja mal frei sein.',
        'Ist dir schon mal aufgefallen? Die Lore braucht hin und zurück fast auf die Sekunde gleich lang.',
        'Schau dir mal die Furchen auf dem Feld an – kerzengerade, das ist echt eine Wohltat fürs Auge.',
        'Eben trottete mir ein Lämmchen ein ganzes Stück hinterher. Na gut, das trag ich mal nicht ein.',
        'Nachmittags kurz rauszukommen tut richtig gut – dabei ordnen sich meine Gedanken wie von allein.',
        'Du schnappst auch gerade frische Luft? Wie schön, wollen wir ein Stück zusammen gehen?',
        'Die Kisten vorm Lager stehen so schnurgerade, da musste ich im Vorbeigehen zweimal hinsehen.',
        'Ich suche mir einen schön flachen Stein zum Sitzen – wenn man drauf schreiben kann, umso besser.',
        'Mir schoss eben durch den Kopf, ich hätte einen Auftrag vergessen … puh, ist doch alles notiert.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen soll ja nichts nass werden, darum knöpf ich den Mantel brav bis ganz oben zu.',
        'Mein Buch steckt gut geschützt unterm Mantel an der Brust – da kommt kein Tropfen dran.',
        'Bei der feuchten Luft verläuft mir immer die Tinte, also schreib ich heute lieber mit Bleistift.',
        'Hier stehen ziemlich viele Pfützen – tritt ruhig in meine Spuren, da rutscht man nicht weg.',
        'Der Regen fing heute Punkt acht Uhr an – das hab ich mir gleich am Seitenrand vermerkt.',
        'Vieles draußen verschiebt sich heute wohl; später geh ich die Termine in Ruhe einzeln durch.',
        'Der Regen prasselt ganz schön laut – entschuldige, kannst du das noch einmal wiederholen?',
        'Ein Schirm hat ja Stil, aber im Regenmantel hab ich eben beide Hände frei zum Arbeiten.',
        'Das Spiegelbild in den Pfützen ist total verzerrt, und trotzdem schau ich jedes Mal kurz hin.',
        'Bevor der Regen aufhört, dreh ich noch meine übliche Hofrunde – ist halt schon Gewohnheit.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Übrigens, ganz privat hätte ich heute wirklich gern {item}.',
        'Die kleine Notiz hinten im Buch ist {item} … ich hätt’s echt gern.',
        'Darf ich mal privat was eintragen? Heute wünsche ich mir {item}.',
        'Wenn’s dir passt, wünsch ich mir {item} – wenn nicht, ist’s auch gut.',
        'Genau genommen denke ich heute den ganzen Tag an {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Bleib doch kurz stehen – ich möchte dir deine Gegengabe gern persönlich geben.',
        'Deine Gegengabe liegt gut verwahrt im Kartenschrank. Setz dich, ich hol sie kurz.',
        'Heute bin endlich mal ich mit dem Schenken dran – schau doch auf ein Wort vorbei!',
        'Dein letztes Geschenk steht immer auf meinem Tisch. Nun möchte ich mich revanchieren.',
        'Komm nach der Arbeit gern auf eine Tasse Tee vorbei und nimm deine Gegengabe mit.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Komm doch erst mal rein – draußen brennt die Sonne, stell dich kurz in den Schatten.',
        'Ach je, der Schlüsselbund hat sich schon wieder verhakt … warte kurz, ich löse das eben.',
        'Die neue Hilfskraft packt ja richtig fleißig an, nur ein wenig schüchtern ist sie noch.',
        'Wer mir heute früh wohl das Kartenbuch aufgeschlagen hat? Das spart mir echt das Suchen.',
        'Hast du denn schon gegessen? Arbeit nicht mit leerem Magen, in der Küche steht warme Suppe.',
        'Einer unserer Leute hatte heut Rücken – ich hab ihn heimgeschickt, Gesundheit geht vor.',
        'Setz dich doch ganz zwanglos hin, der Tee ist gerade frisch aufgebrüht.',
        'Das Osttor klemmt in letzter Zeit ein wenig – da lasse ich demnächst mal jemanden schauen.',
        'Du siehst heute ja richtig munter aus! Ist dir etwas Schönes passiert?',
        'Sag mal, magst du Sonne oder Regen lieber? Ich habe ja eine Schwäche für Regentage.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ach, das ist für mich? Wie lieb von dir – lass es mich bitte mit beiden Händen nehmen.',
        'Du bist wirklich viel zu aufmerksam, aber ehrlich gesagt freut es mich riesig!',
        'Sonst sorge ja immer ich für die anderen – da weiß ich beim Beschenktwerden kaum wohin!',
        'So liebevoll und sauber eingepackt – ich bring’s fast nicht übers Herz, es zu öffnen.',
        'Vielen lieben Dank! Das stelle ich gleich auf meinen Tisch, dann sehe ich es ständig.',
        'Ach herrje, sieh nur – vor lauter Freude hätt ich beinah den Schlüsselbund fallen lassen.',
        'Über so ein herzliches Geschenk muss ich den anderen nachher unbedingt vorschwärmen.',
        'Wie geschmackvoll! Beim Aussuchen hast du wirklich ein viel besseres Auge als ich.',
        'Danke, dass du immer an mich denkst. Trink doch erst noch ’nen kühlen Tee, draußen ist’s heiß.',
        'Ich nehme es von Herzen gern. Aber beim nächsten Mal genügt es völlig, wenn du selbst kommst.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ach … ist das nicht das, wovon ich neulich sprach? Ich dachte gar nicht, dass es wer hört.',
        'Verzeih bitte, ich bin vor Freude gerade so gerührt, dass mir glatt die Worte fehlen.',
        'Danach hab ich schon in etlichen Läden fragen lassen – wo hast du es denn aufgetrieben?',
        'Warte bitte einen Moment, ich muss mich erst setzen und es ganz in Ruhe betrachten.',
        'Wie soll ich dir das bloß danken … ach, lach mich doch nicht einfach nur an!',
        'Genau so, wie ich es mir erhofft hatte – nein, in echt sogar noch viel schöner!',
        'Ich dachte ja, danach suche ich irgendwann einmal in aller Ruhe, wenn Zeit ist …',
        'So etwas Kostbares hebe ich lieber sicher in meinem abgeschlossenen Schrank auf.',
        'Dass du dir selbst so einen kleinen Wunsch von mir merkst, macht mich ganz verlegen.',
        'Was für ein wundervoller Tag heute – ich danke dir wirklich von ganzem Herzen.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt längst bereit – schau einfach vorbei, wenn du Zeit hast.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'So, nun liegt es in deinen Händen – trag es auf dem Heimweg bitte vorsichtig.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich dreh gerade eine Runde und schau nach den Leuten – heute sind alle richtig munter.',
        'Im Hof blühen schon einige Blumen; nachher schneide ich mir zwei Zweige für den Tisch.',
        'Mein Schlüsselbund klimpert bei jedem Schritt – so wissen alle schon von Weitem Bescheid.',
        'Auf dem Feld brennt die Sonne ganz schön; ich hab den Leuten eben kühlen Tee bringen lassen.',
        'Am Teich weht eine herrlich kühle Brise. Wenn du müde bist, ruh dich dort ruhig etwas aus.',
        'Im Album sieht der Hof noch ganz genau so aus wie damals, als du frisch angekommen bist.',
        'Wenn man überall auf dem Gut die Leute plaudern und lachen hört, wird mir ganz warm ums Herz.',
        'Immer mit der Ruhe – unser Gut ist zwar überschaubar, aber jeder Winkel lohnt einen Blick.',
        'Das Lagertor geht etwas schwer auf, da muss bald mal Öl dran – ich hab’s schon im Kopf.',
        'Bei dem schönen Wetter könnten wir heute doch einfach alle zusammen draußen im Hof essen!',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet – du weißt ja, solch sanftes Regenwetter mochte ich schon als Kind am liebsten.',
        'Den Regenmantel trag ich schon seit Jahren; an den Ärmeln wird’s leicht feucht, macht aber nichts.',
        'Die Leute haben sich alle untergestellt – gleich ist es hier im Hof wunderbar ruhig geworden.',
        'Hör mal, wie der Regen auf dem Lagerdach rauscht – schöner als jede Musik, findest du nicht?',
        'Die Steine sind ganz glatt, halt dich an mir … ach je, eigentlich sollte wohl ich dich halten!',
        'Heute spart sich das Feldteam das Gießen – da können alle endlich mal einen halben Tag durchschnaufen.',
        'In der Küche köchelt ein großer Topf heißer Ingwersud; wer nass wurde, holt sich bitte eine Schale!',
        'Im Regen wirken die Farben auf dem Gut viel tiefer – fast wie frisch mit Tusche gemalt.',
        'Die Eimer unterm Dach sind bis oben hin voll Regenwasser – perfekt zum Gießen für morgen.',
        'Bleib doch nicht mitten im Regen stehen! Komm schnell zu mir rüber, hier ist das Dach breiter.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Ich feg das Laub schön zusammen – nachher kommt’s aufs Feld zum Kompost, nichts geht verloren.',
          'Wenn der Hof ordentlich gekehrt ist, gehen die Leute gleich viel lieber ein und aus.',
          'Schau mal: Hier ist schon gefegt und da drüben noch nicht – sieht man sofort, oder?',
          'Der Besen ist ganz frisch gebunden; wie schön er raschelt, und er liegt prima in der Hand.',
          'Geh bitte kurz einen Schritt zur Seite, sonst staub ich dir noch die Schuhe ein.',
          'Jeden Tag einmal gründlich fegen – erst dann merkt man, dass ein Hof liebevoll gepflegt wird.',
          'Immer wenn ich über diese Steinplatte fege, muss ich an meine Anfangszeit hier denken.',
          'Die anderen wollen mir ständig den Besen abnehmen, aber ich mache das einfach gern selbst.',
          'Ein blitzsauberer Eingang macht gleich einen guten Eindruck, falls wir mal Besuch bekommen.',
          'Gleich hab ich das Stück hier fertig, dann lad ich dich drinnen auf eine heiße Tasse Tee ein.',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Fast etwas verlegen sag ich’s … aber heute hätt ich so gern {item}.',
        'Falls du gerade Zeit hast, könntest du mir vielleicht {item} besorgen?',
        'Auf meinem Tisch ist noch ein Plätzchen frei – da würde {item} perfekt passen.',
        'Sonst kümmere ich mich ja um alle, aber heute wünsch ich mir mal {item}.',
        'Regenwetter und dazu drinnen {item} – ach, wie gemütlich wäre das!',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, für deine Gegengabe hab ich drei ganze Tage gesucht – also guck sie dir richtig an!',
        'Lass die Karte mal liegen und schau hier – extra für dich ausgesucht, deine Gegengabe!',
        'Komm her, deine Gegengabe wartet schon! Rate mal, was mein guter Blick gefunden hat!',
        'Immer nur Geschenke annehmen? Da verlier ich ja mein Gesicht – nimm meine Gegengabe!',
        'Alles fein eingepackt! Beim Auspacken will ich aber unbedingt direkt danebenstehen!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, endlich lässt du dich blicken! Komm, wir überlegen mal, wie der neue Weg am besten läuft.',
        'Hey, rate mal, wie breit der Nordhang ist! Hab’s heut gemessen – errätst du nie!',
        'Was hast du mit der freien Fläche vor? Erzähl mal, dann werf ich gleich ein paar Ideen rein!',
        'Gestern hab ich ewig mit den Leuten vom Nachbargut gequatscht – jede Menge Neuigkeiten!',
        'Mist, der Wind rollt mir schon wieder den Plan ein – drück mal eben die Ecke fest!',
        'Wo steckst du denn bloß die ganze Zeit? Tagelang warst du nicht zum Plaudern hier!',
        'Komm, komm, mir ist ’ne geniale Idee gekommen – hör erst zu, bevor du den Kopf schüttelst!',
        'Mir qualmen schon die Socken, und der Westhang ist immer noch nicht komplett vermessen.',
        'Oha, schick siehst du heute aus! Verrätst du mir, wo du das herhast?',
        'He, nick doch nicht bloß so höflich – sag mal ehrlich, was hältst du von meinem Plan?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ach, echt für mich? Na dann reiß ich’s aber sofort vor deinen Augen auf!',
        'Typisch du – redest nicht groß drüber, denkst aber trotzdem an mich, ha!',
        'Danke dir! Heute erzähl ich jedem, der mir über den Weg läuft, von deinem Geschenk!',
        'Richtig stark ausgesucht! Meilenweit besser als das, was ich neulich im Laden sah.',
        'Haha, ich wollte dich grad über meine neue Karte beugen, da kommst du mir zuvor!',
        'Jawoll, was für ein Geschmack! Ich sag ja immer, wir zwei sind auf einer Wellenlänge!',
        'Extra für mich mitgebracht? Na, da greif ich doch mit voller Freude zu!',
        'Das ist ja klasse! Mir fehlte doch genau – ja, genau so ein Schmuckstück fehlte mir!',
        'Tausend Dank! Beim nächsten Mal geht die Runde aber garantiert auf mich, abgemacht!',
        'Warte kurz, ich schieb mal was beiseite – mein ganzer Tisch liegt voller Pläne, haha.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wahnsinn! Woher hast du das geahnt? Ich hab’s doch nur ein einziges Mal erwähnt!',
        'Genau das ist es! Danach sehn ich mich schon ewig – du bist ja unglaublich fix!',
        'Moment, Moment, lass mich mal ganz genau gucken … na klar, ein Volltreffer!',
        'Mensch, jetzt sind all meine schicken Dankesreden wie weggeblasen!',
        'Damit steh ich aber richtig tief in deiner Schuld – merk dir das ruhig vor!',
        'Eigentlich wollte ich’s nächsten Monat selbst auftreiben, da warst du glatt schneller!',
        'Du hast mir damals echt zugehört? Ich dachte schon, das geht zum anderen Ohr raus!',
        'He, nicht bewegen, den Moment merk ich mir … so, wirklich, riesigen Dank!',
        'Heute prahle ich damit vor jedem Einzelnen hier – wehe, du hältst mich auf!',
        'Okay, okay, diese Runde geht an dich! Sag schon, welches Stück Land plan ich dir als Nächstes?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe hab ich längst ausgesucht – komm vorbei und prüf meinen Geschmack!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Und, was sagst du? Mein Geschmack hat dich doch nicht enttäuscht, oder?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Na, auch auf ’nem Rundgang? Perfekt, mir ist gerade wieder ’ne tolle Idee gekommen!',
        'Schau von hier rüber: Feld, Stall und Teich – wie harmonisch! Na klar, ist ja mein Entwurf!',
        'Mal ehrlich: Auf dem freien Platz vorm Stollen, wie wär’s da mit ’nem hübschen Sonnendach?',
        'Haha, ich hab eben mit ’nem Lämmchen über Pläne gefachsimpelt – es wedelte bloß ab!',
        'Komisch, ich hab den Hof eben noch mal abgeschritten, aber diesmal waren’s drei Schritte mehr!',
        'Guck mal hoch zu den Wolken übers Meer! Sieht aus wie ’ne riesige ausgebreitete Landkarte!',
        'He, renn doch nicht so weg! Ich hab grad erst angefangen, dir was zu erzählen!',
        'Den schmalen Weg hinterm Lager würd ich am liebsten noch etwas breiter machen – viel luftiger!',
        'Du scheinst heute ja bester Laune zu sein, so schwungvoll, wie du hier langmarschierst!',
        'Komm, schau mal kurz mit drauf – wirkt meine Skizze hier irgendwie ein kleines bisschen schief?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Auch bei Regen dreh ich meine Runde – ob die Gräben gut ablaufen, muss ich selbst sehen!',
        'Hey, mein Regenmantel ist wohl ’ne Nummer zu groß – der bläht sich beim Gehen wie ein Segel!',
        'Huch, beinah voll in die Pfütze! … Haha, alles gut, meine Pläne sind knochentrocken!',
        'Bei Regen kann man nichts vermessen, das Papier weicht sofort durch – das macht mich wahnsinnig!',
        'Siehst du die Pfützen auf dem Weg? Da schütten wir demnächst mal ordentlich Schotter drauf.',
        'Mann, prasselt das laut! Hörst du mich überhaupt noch? Ja? Na wunderbar!',
        'Wobei – so ein Regentag ist perfekt, um bei ’ner Kanne Tee gemütlich neue Pläne zu schmieden!',
        'Der Teich steht ja schon fast bis zum Rand – das muss ich mir gleich mal notieren!',
        'Ach, dauernd rutscht mir diese Kapuze ins Gesicht – hilfst du mir mal kurz?',
        'Wenn der Regen durch ist, glänzt der ganze Hof wie eine frisch gezeichnete Karte!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Hey, selbst Fegen will gelernt sein! Mit dem Wind fegst du glatt mit halber Kraft!',
          'Beim Fegen fällt alles auf – siehst du die schiefe Platte? Die richte ich später gleich aus!',
          'Ha, beim Fegen schoss mir schon wieder ’ne Idee durch den Kopf – willst du sie hören?',
          'He, nicht drauftreten, ist frisch gefegt! … Ach egal, jetzt ist’s auch schon passiert, haha!',
          'Von welchem Baum wehen eigentlich all diese Blätter her? Ich muss echt mal die Windrichtung prüfen!',
          'Wenn der Boden erst mal sauber ist, sieht man die Markierungen viel besser – super zum Messen!',
          'Na, schnappst du dir auch ’nen Besen? Komm, wir fegen um die Wette – wer ist sauberer?',
          'Mal ehrlich, diesen riesigen Hof gründlich zu fegen schlaucht mehr als eine komplette Karte!',
          'Sieh dir mal den Laubhaufen in der Ecke an – da merkt man genau, wie der Wind hier reindrückt!',
          'Warte, nur noch das Stück hier, dann zeig ich dir meine brandneue Skizze von gestern Abend!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mal ganz ehrlich: Heute geht mir nur {item} durch den Kopf!',
        'Hey, rate mal, was ich heut will! Errätst du nie – {item}!',
        'Wie wär’s: Du bringst mir {item}, und ich plan dir dein Gelände?',
        'Nach all der Rennerei wäre {item} jetzt einfach der Hammer!',
        'Grins nicht bloß – ich mein’s ernst, heute will ich {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Warte, warte, lauf noch nicht weg! Ich hab dir deine Gegengabe noch gar nicht gegeben!',
        'Komm schnell her, ich hab deine Gegengabe heimlich hinterm Heu versteckt!',
        'Mein Lämmchen passt ganz brav auf deine Gegengabe auf – hol sie dir schnell ab!',
        'Diesmal bin ich dran mit Schenken! Nicht ablehnen, nimm sie einfach, ja?',
        'Die Gegengabe ist fertig gepackt – ich hab das Lamm im Arm, komm sie dir schnell greifen!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du ja! Schau mal, schau mal – das Lämmchen ist heute ganz allein aufgestanden!',
        'Psst, ganz leise … der kleine Schatz hier ist gerade erst eingeschlafen!',
        'Ich bin schon um vier aus dem Bett gehüpft – die Kleinen haben vor Hunger geblökt!',
        'Hihi, an deiner Jacke kleben ja Halme – du kommst doch gerade vom Feld, stimmts?',
        'Streichle es doch mal! Ganz sanft, genau so – schön über den Rücken streicheln!',
        'Heute sind zwei neue Süße eingezogen! Hilfst du mir Namen ausdenken, bitte?',
        'Ach nein, meine Schürze! Gerade heute früh angezogen, schon knabbert das Lamm dran!',
        'Mal ganz ehrlich: Magst du Lämmchen oder Kälbchen lieber? „Beides“ zählt nicht!',
        'Hast du gehört, wie es dich gerade angeblökt hat? Das war ein fröhliches Hallo!',
        'Gestern ist ein freches Küken ausgebüxt – ich hab’s über den halben Hof gejagt, puh!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Boah, echt für mich?! Darf ich’s sofort aufmachen? Bitte, bitte?',
        'Danke dir! Schau mal, Lämmchen, ich hab extra ein Geschenk bekommen!',
        'Hihi, ich freu mich ja so riesig – mein Grinsen kann ich gar nicht mehr verstecken!',
        'Warte, ich setz das Lamm kurz ab … ach, es will nicht runter, steck’s mir einfach in den Arm!',
        'Oh, ist das hübsch! Wo hast du denn so was Tolles aufgetrieben?',
        'Eigentlich war ich heute etwas müde, aber jetzt bin ich wieder hellwach!',
        'Tausend Dank! Wenn das Lämmchen etwas pummeliger ist, zeig ich’s dir als Erstes!',
        'Ach je, wie lieb von dir – und ich hab noch gar nichts für dich vorbereitet …',
        'Das stell ich ans Bett, dann seh ich’s jeden Tag! Nein, noch besser direkt neben den Stall!',
        'Juhu, ich nehm’s riesig gern! Heute ist einfach ein rundum toller Tag!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaaah! Das ist es ja wirklich! Ich träume doch nicht, genau das wollte ich doch!',
        'Wow, wie hast du das bloß gefunden? Ich such schon ewig danach und hab’s nie gesehen!',
        'Ich bin so gerührt, ich muss gleich heulen … nein, nicht vor dem Lämmchen!',
        'Ich hab’s doch nur einmal nebenbei erwähnt und du hast’s dir gemerkt? Du bist ja so lieb!',
        'Warte kurz, ich muss einmal vor Freude hüpfen … so, wirklich tausend, tausend Dank!',
        'Schau mal, Lämmchen! Mein Wunsch ist wirklich in Erfüllung gegangen, juhu!',
        'Darf ich dich kurz drücken? Zu peinlich? Na gut, dann knuddel ich eben das Lamm ganz fest!',
        'Oh Mann, oh Mann, vor lauter Aufregung krieg ich heute Nacht kein Auge zu!',
        'Ich dachte, dafür müsst ich noch ewig sparen … danke, danke, danke!',
        'Das ist ohne Frage mein allerliebstes Geschenk in diesem ganzen Jahr!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe wartet hier schon auf dich – komm schnell rüber!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Und, hast du sie? Gefällt sie dir auch? Sag schon, gefällt sie dir?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich dreh gerade ’ne kleine Runde! Das Lamm wollte mit, lag aber nach zwei Schritten schon wieder.',
        'Schau mal, schau mal – die runde Wolke da oben sieht aus wie ein pummeliges Lämmchen!',
        'Alle meine Schafe haben hübsche Namen! Soll ich sie aufzählen? Das dauert aber ein Weilchen!',
        'Die Fischlein im Teich gucken die ganze Zeit zu mir rüber – haben die wohl Hunger?',
        'Das junge Gras am Feldrand sieht ja saftig aus – wenn die Schafe das sehen, läuft ihnen das Wasser im Mund zusammen!',
        'Eben hat das Lämmchen mir die Hand geleckt – das hat so gekitzelt, ich musste loskichern!',
        'Riechst du das auch? Überall duftet’s nach süßem frischem Gras – herrliches Wetter heute!',
        'Ich such im Gras nach ’nem vierblättrigen Kleeblatt – wenn ich eins find, steck ich’s dem Lamm ans Ohr!',
        'Die Lore scheppert immer so laut – jedes Mal zucken meine Lämmchen ganz erschrocken zusammen.',
        'Nach dem Spaziergang schau ich wieder in den Stall. Kommst du mit? Bitte!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet, es regnet! Meine Lämmchen kuscheln alle flauschig im Stall – so niedlich!',
        'Mein Mantel ist knallgelb – das Lamm starrt mich immer an, als wär ich ’ne Riesenblume!',
        'Huch, mitten in die Pfütze! Hihi, wie das spritzt – komm, gleich noch mal!',
        'Bei Donner haben die Lämmchen immer Angst, also geh ich gleich schnell wieder zu ihnen.',
        'Hör mal, wie’s auf meine Kapuze trommelt – tipp, tapp, tipp, tapp, klingt richtig schön!',
        'Nanu, du bist ohne Regenmantel draußen? Komm schnell her, die halbe Kapuze gehört dir!',
        'Wenn Wolle nass wird, wird sie total schwer – darum bleiben die Schafe heute brav drin!',
        'An Regentagen riecht die Luft ganz anders als nach frischem Gras, merkst du’s auch?',
        'Ob die Lämmchen im Stall wohl auch Lust haben, draußen durch die Pfützen zu hüpfen?',
        'Ob nach dem Regen wohl ein Regenbogen kommt? Dann schnapp ich mir sofort das Lamm zum Gucken!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Futterzeit, Futterzeit! Schön der Reihe nach, nicht drängeln! … Ach, auf mich hört ja keiner.',
          'Immer langsam fressen, im Trog ist doch mehr als genug für alle da!',
          'Schau dir bloß das kleine Schleckermaul an – voller Heukrümel bis über die Nase, haha!',
          'Das Kleine in der Ecke kommt kaum durch – ich streu ihm heimlich noch ’ne Extraportion hin!',
          'Das Futter muss schön gleichmäßig verteilt werden, sonst werden die Dicken noch dicker!',
          'Willst du auch mal ’ne Handvoll streuen? Hand flach aufmachen und ganz locker werfen, genau so!',
          'Wie gemütlich die alle knuspern – dem Geräusch könnt ich echt den ganzen Tag zuhören!',
          'Hast du das „Mäh“ gehört? Das heißt Dankeschön – ich versteh nämlich Schafsprache!',
          'Immer brav auffressen, dann werdet ihr schön rund und kräftig – hab ich recht?',
          'Hihi, hör auf, meine Hand abzulecken, das kitzelt! Da ist doch gar kein Futter mehr drauf!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Heute wünsch ich mir riesig {item} – denk schon seit früh dran!',
        'Das Lamm will {item}! … Hihi, na gut, eigentlich will ich’s!',
        'Krieg ich heute {item}, dreh ich mich dreimal im Kreis vor Freude!',
        'Hör mal, hör mal: {item}! Heute schwirrt mir nur das im Kopf rum!',
        'Hihi, psst, kleines Geheimnis – ich hoffe heute sehr auf {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe hängt am Stallbalken – nimm sie einfach mit, wenn du mal vorbeikommst.',
        'Ich hab da ’ne Gegengabe für dich beiseitegelegt. Keine Eile, komm einfach, wann’s passt.',
        'He, deine Gegengabe hast du noch gar nicht geholt, oder? Die wartet gut verwahrt bei mir.',
        'Dein letztes Geschenk nutz ich immer noch fleißig – jetzt bin ich mal dran, hol’s dir ab!',
        'Die Gegengabe ist längst bereit; ruf beim nächsten Mal am Stall einfach kurz rein.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, da bist du ja? Mach’s dir ruhig bequem – der Heuhaufen da drüben ist schön weich.',
        'Der alte Gelbe hat heut früh gleich zwei Tröge geleert – haha, der hat ’nen gesunden Appetit!',
        'Hältst du mir eben kurz die Tür fest? Das Scharnier hat sich schon wieder gelockert.',
        'Bei der Hitze liegen die Tiere nur im Schatten rum – ehrlich gesagt würd ich mich glatt dazulegen.',
        'Schon gegessen? In der Glut liegen noch heiße Ofenkartoffeln – nimm dir ruhig eine!',
        'Den Zügel hier hab ich in ’ner ruhigen Minute geflochten. Schön weich, oder? Fühl mal!',
        'Eben hab ich ihm den Rücken gestriegelt – da brummt der Bursche gleich ganz selig.',
        'Immer mit der Ruhe, erzähl einfach, was anliegt – ich hab alle Zeit und hör dir zu.',
        'Letzte Nacht hat’s geregnet, da bin ich dreimal in den Stall gucken – zum Glück alles dicht.',
        'Guck mal das da in der Ecke, drängt sich immer ganz an den Rand. Ganz schön eigensinnig!',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Haha, extra den weiten Weg für ein Geschenk? Mensch, unter uns muss das doch gar nicht sein.',
        'Warte kurz, ich wisch mir erst die Hände ab – vom Füttern riechen die ganz nach Heu.',
        'Oha, das ist ja was richtig Handfestes! Danke dir, das ist echt lieb von dir!',
        'Ach, ich alter Haudegen krieg da nie große Reden raus, aber ich freu mich wirklich sehr.',
        'Schau mal, selbst die alte Kuh streckt neugierig den Kopf her, haha!',
        'Das häng ich gleich vorn an die Stalltür, dann seh ich’s jeden Tag beim Reingehen. Schön!',
        'Ach, ich füttere doch bloß das Vieh – da hast du’s wirklich zu gut mit mir gemeint.',
        'Na gut, dann greif ich halt dankbar zu! Nächstes Mal gibt’s dafür Ofenkartoffeln satt!',
        'Schön bodenständig und ordentlich gemacht – genau mein Geschmack, gefällt mir!',
        'Vielen Dank! Und bleib nicht bloß stehen, schnapp dir ’nen Hocker und verschnauf ’nen Moment.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Mensch, das ist ja klasse – genau nach meinem Geschmack!',
        'Donnerwetter, wie hast du bloß erraten, dass mir genau das im Kopf rumspukte?',
        'Das hab ich doch nur neulich vor mich hingemurmelt, und du hast’s dir echt gemerkt!',
        'Guck mal, ich krieg das Grinsen gar nicht mehr aus dem Gesicht – mein Glückstag heute!',
        'Potzblitz, danach wollt ich eigentlich erst nach der Herbsternte auf dem Markt suchen.',
        'Heute Abend kriegt das Vieh im Stall ’ne Extrahandvoll Futter – da freuen wir uns alle!',
        'Mit dir als Freund hat man’s echt gut getroffen – einfach klasse von dir!',
        'Das muss ich gleich mal dem alten Gelben zeigen, der freut sich bestimmt mit!',
        'Ach, mit großen Worten hab ich’s ja nicht so, aber drinnen … bin ich rundum glücklich!',
        'So ’nen heimlichen Wunsch hast du mir einfach erfüllt – wirklich herzlichen Dank!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt gut bei mir – hol sie einfach, wann immer du vorbeikommst.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Alles sicher verstaut? Dann geh schön gemächlich und pass auf den Weg auf!',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich genieße grad ein bisschen die warme Sonne – tut den alten Knochen richtig gut.',
        'So gemütlich über den Hof zu schlendern dauert fast so lang wie mit dem Vieh, ha!',
        'Schau die Schafe da drüben an: satt gefressen und ab ins Gras – die wissen, wie man lebt!',
        'Im Schatten am Teich weht’s schön kühl; da sitz ich oft und flechte in Ruhe Zügel.',
        'Nur keine Eile, heute sind alle Tiere im Stall friedlich – da läuft die Arbeit von allein.',
        'Hab eben ’nen schön glatten Stein aufgelesen, der taugt prima für die Hufe vom alten Gelben.',
        'Das Gras am Feldrand steht ja mächtig hoch – zwei Bündel davon reichen dem Vieh tagelang.',
        'Atme mal tief ein: Der Wind trägt richtig schönen Heuduft rüber. Das tut gut!',
        'Am Anfang scheuten die Tiere noch vorm Scheppern der Lore – heute juckt’s sie kaum noch.',
        'Beine müde? Der Heuhaufen da drüben ist wunderbar weich, lass uns kurz verschnaufen.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet – das Vieh steht brav im Stall, da dreh ich eben kurz ’ne Runde über den Hof.',
        'Der Mantel spannt ein bisschen an den Schultern, aber letztes Jahr ging’s ja auch noch.',
        'So ein ruhiger Landregen ist genau richtig – trinkt die Erde sich satt, wächst das Gras.',
        'Vorgestern hab ich das Stalldach neu abgedichtet; diesmal tropft garantiert nichts durch.',
        'Na, du spazierst auch im Regen rum? Haha, zwei Dumme, ein Gedanke, was?',
        'Geh lieber schön langsam, der Matsch ist ganz schön rutschig – hinfallen tut weh.',
        'Bei dem gleichmäßigen Prasseln werd ich richtig schläfrig – gleich mach ich ’n Nickerchen im Heu.',
        'Bei Regen bewegen sich die Tiere kaum und fressen weniger – da kann ich’s auch ruhiger angehen.',
        'Wenn wir gleich in den Stall gehen, back ich dir ’ne heiße Kartoffel für die kalten Hände.',
        'Den Regentropfen zuzusehen, wie sie Ringe in die Pfützen malen, macht irgendwie ganz ruhig.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Kommt, kommt, es ist angerichtet! Schön langsam fressen, heut ist für alle genug da!',
          'Die große Handvoll werf ich extra weit raus – für den kleinen Dickkopf ganz am Rand.',
          'Hör mal, wie’s gemütlich knuspert – denen schmeckt’s, das hört man einfach gern.',
          'Hab heute ’ne Prise grobes Salz ins Futter gemischt – kein Wunder, dass sie so reinhauen!',
          'Guck den da an, kugelrund gefressen und drängelt trotzdem noch vor – so ein kleiner Vielfraß!',
          'Magst du auch mal ’ne Handvoll streuen? Ganz entspannt aus dem Handgelenk schwingen, passt schon.',
          'Wenn man denen so beim Schlemmen zusieht, knurrt einem ja glatt der eigene Magen, haha!',
          'Immer schön eins nach dem anderen, nicht drängeln – heut kriegt jeder seine volle Portion!',
          'Nach dem guten Essen dürfen sie nachmittags in die Sonne – da legen sie ordentlich zu.',
          'Beim Streuen achte ich immer auf den Wind – stell dich mit ihm, sonst fliegt’s ins Auge.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich grüble grad so vor mich hin – {item} wär heute echt was Feines.',
        'Nur keine Eile, wenn du mal vorbeikommst, bring gern {item} mit.',
        'Bei {item} … ha, da muss ich schon beim bloßen Gedanken schmunzeln.',
        'Das Vieh ist satt, und ich hoffe heut ganz gemütlich auf {item}, haha.',
        'Verrat ich dir mal: Ich hätt gern {item} – tut gut, das auszusprechen.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ich hab eine Gegengabe für dich vorbereitet – sie steht im kleinen Schuppen am Feld.',
        'Deine Gegengabe liegt schon bereit. Wenn du sie holst, schauen wir gleich nach den Keimen, ja?',
        'Diesmal schenk ich dir etwas – wollen wir’s zusammen auspacken, wenn du vorbeikommst?',
        'Deine Gegengabe ist gut bei mir aufgehoben; komm einfach vorbei, wann immer du Zeit hast.',
        'Ich hab ziemlich lange danach gesucht, bis sie mir gefiel – schau sie dir mal an, ja?',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, du bist da? Pass ein bisschen auf deine Füße auf, hier spitzen gerade junge Triebe raus.',
        'Schau dir mal das kleine Blatt an – gestern war’s noch eingerollt, heute ist es ganz offen.',
        'Der Morgentau liegt noch auf dem Boden; wenn du ins Beet trittst, werden die Schuhe nass.',
        'Die dritte Reihe wirkt etwas niedriger als die anderen … ob der Boden da wohl zu trocken ist?',
        'Die Spitzen hier werden ein wenig gelb … aber erzähl erst mal, ich schau später in Ruhe nach.',
        'Wie schön warm die Sonne heute scheint – alle Keimlinge strecken sich schon richtig munter.',
        'Hock dich mal kurz zu mir runter, von hier sieht man schon die ganz feinen neuen Wurzeln.',
        'Heute Nacht waren wohl kleine Käfer da; am Blattrand fehlen ein paar winzige Stückchen.',
        'Ich hab eben nachgezählt: Zweiundvierzig sind schon da, und drei sammeln wohl noch Kraft.',
        'Wenn der Wind drüberstreicht, raschelt der Weizen in sanften Wellen … hörst du das auch?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, das ist für mich? Warte bitte kurz, ich hab noch ganz viel Erde an den Händen.',
        'Vielen Dank … wenn ich recht überlege, hab ich schon ewig kein Geschenk mehr bekommen.',
        'Ich nehm’s vorsichtig mit und wasch mir erst zu Hause die Hände, damit nichts schmutzig wird.',
        'Ach, wie hübsch – das hat ja fast genau die Farbe wie die frischen Blüten auf dem Feld.',
        'Danke dir! Die Keimlinge stehen so saftig, und dann dein Geschenk – gleich zwei schöne Dinge.',
        'Das passt ja so wunderbar zu mir … hast du im Laden auch ganz lange danach geschaut?',
        'Ich heb’s gut auf und stell’s ans Fensterbrett, dann seh ich’s jeden Morgen beim Aufstehen.',
        'Ach … wenn ich mich so freue, fehlen mir gleich die Worte. Wirklich lieben Dank!',
        'Ich dachte, heut schau ich bloß still nach den Keimen – mit so einer Überraschung hab ich nicht gerechnet.',
        'Dass du dir zwischendurch Zeit nimmst, nach mir zu sehen, macht mir richtig warm ums Herz.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… Genau das ist es! Ich hab’s auf den ersten Blick erkannt – wie schön.',
        'Dabei hab ich’s doch nur ein einziges Mal nebenbei am Feldrand erwähnt …',
        'Warte kurz, lass mich mal ganz nah hinschauen … oh ja, das ist es wirklich!',
        'Ich hab mir das schon so lange gewünscht, dass ich kaum noch dran zu denken wagte.',
        'Ich weiß gar nicht, wie ich dir danken soll … meine Augen werden schon ganz feucht.',
        'Du hast’s dir also die ganze Zeit gemerkt – meine Worte wirklich im Herzen behalten.',
        'Jetzt schau ich’s mir jeden Tag ganz liebevoll an, genau wie die frischen Keimlinge.',
        'Danke dir – dieser Tag ist ganz sicher mein schönster in der ganzen Saison.',
        'Eigentlich wollte ich erst nach der Ernte in aller Ruhe danach suchen …',
        'Wenn ich etwas so Schönes in den Händen halte, klopft mein Herz gleich ein bisschen schneller.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe steht sicher im kleinen Schuppen – denk dran, sie mal abzuholen, ja?',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Alles gut in der Hand? Schau es dir zu Hause noch mal in aller Ruhe an, ja?',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Immer wenn ich am Feldrand vorbeikomme, bleib ich von selbst stehen … muss doch nach den Keimen sehen.',
        'Hör mal genau hin: Im Weizen wispert der Wind, und in den Blättern rauscht er – so schön.',
        'Als ich am Schafstall vorbeiging, fiel mir auf, dass die Erde dort noch etwas dunkler ist als unsere.',
        'Eben landete ein Marienkäfer auf meinem Ärmel – er war so niedlich, ich hab ihn einfach sitzen lassen.',
        'Die Wolken sind heute ganz dünn, da scheint die Sonne schön mild und verbrennt keine zarten Blätter.',
        'Das Moos am steinernen Teichufer ist richtig samtig gewachsen; ich hab vorhin lang danebengehockt.',
        '… Geh ruhig ein kleines bisschen langsamer, dann kann ich ganz entspannt neben dir herlaufen.',
        'Am großen Hofbaum sind einige Blätter unten etwas weißlich geworden – da schau ich später mal nach.',
        'Beim Spazieren überlege ich schon, was wir nächste Saison wohl auf das freie Feld säen könnten.',
        'Spazierst du auch so gern ganz langsam über den Hof? Wenn alles so still ist, tut das richtig gut.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet … heute müssen wir gar nicht gießen, die Keimlinge trinken sich ganz von allein satt.',
        'Die Kapuze ist mir leider ein bisschen zu groß; sie rutscht mir ständig vor die Augen, wenn ich aufs Feld seh.',
        'Hör mal ganz still hin – auf Blättern klingen die Regentropfen völlig anders als auf der Erde.',
        'Wenn es noch kräftiger regnet, staut sich unten in den Senken wohl Wasser – ich schau gleich mal nach.',
        'Nach einem richtigen Landregen schießen überall frische Keime aus dem Boden – darauf freu ich mich schon.',
        'Ach je … meine Schuhe sind ganz matschig geworden, aber macht nichts, dem Feld tut die Feuchte gut.',
        'Der Regen lockt die Regenwürmer ans Licht – schau lieber, wo du hintrittst, damit keiner zu Schaden kommt.',
        'So ein feiner, sachter Regen nährt den Boden am besten; die Erde wird weich und die Wurzeln greifen tiefer.',
        'Eben stand ich ganz still unterm Dach und hab zugesehen, wie der Regen die Blätter blitzgrün wäscht.',
        'Bei Regen duftet das ganze Feld so herrlich klar – fast wie ganz frisch umgegrabene Erde.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Beim Gießen immer schön nah an die Wurzeln halten, damit die zarten Blätter nicht zu nass werden.',
          'Die Kanne ganz sacht neigen – so kann die Erde das Wasser Stück für Stück in Ruhe aufnehmen.',
          'Die Pflänzchen hier sind wohl besonders durstig; bei ihnen trocknet der Boden immer zuerst aus.',
          '… Schau mal, kaum hab ich gegossen, da richten sich die schlaffen Blätter schon wieder munter auf.',
          'Wenn ich diese Reihe fertig gegossen hab, ist meine Gießkanne auch genau leer.',
          'Am allerbesten gießt man ganz früh am Morgen, wenn die Sonne noch mild ist und nichts verbrennt.',
          'Das leise Einsickern im Boden hört man nur, wenn man sich ganz tief hinhockt und lauscht.',
          'Dieses Pflänzchen hing gestern etwas durch, deshalb gebe ich ihm heute ein Schlückchen extra.',
          'Magst du auch mal gießen? Halt die Tülle schön tief und gieß ganz sacht, damit kein Keim umknickt.',
          'Siehst du, wie die Erde schön dunkel und feucht wird? Dann haben sie genau genug getrunken.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… Sag mal, heute hätte ich irgendwie sehr gern {item}.',
        'Am Feldrand hab ich lang gegrübelt … am liebsten hätt ich {item}.',
        'Bekäm ich {item}, stell ich’s ans Fenster mit Blick aufs Feld.',
        'Lach mich bitte nicht aus – an {item} denk ich schon seit Tagen.',
        'Die Keime hoffen heut auf Regen, und ich … ich hoff auf {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe hab ich bereit – nichts Teures, aber ordentlich praktisch, hol sie dir ab!',
        'Ich hab da ’ne Gegengabe für dich zurückgelegt. Hol sie bald, nicht dass sie noch verdirbt!',
        'Deine Gegengabe steht gleich neben dem Saatkorb – nimm sie einfach mit, wenn du vorbeikommst.',
        'Immer bloß was annehmen geht ja nicht – hier hast du was zurück, greif schon zu!',
        'Die Gegengabe ist längst hergerichtet; schau einfach mal vorbei und pack sie dir ein.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, da bist du ja? Pass bloß auf, wo du hintrittst – da liegt noch frische Saat im Boden!',
        'Der Hackenstiel wackelt schon wieder, aber zweimal fest mit Schnur umwickelt taugt er noch prima.',
        'Heut früh ist mir ’ne Handvoll Saat in den Graben gerutscht – da hab ich ewig jedes Korn aufgelesen!',
        'Wozu ’nen neuen Korb kaufen? Rausgeschmissenes Geld! Geflickt hält der alte locker noch drei Jahre.',
        'He, dein Ärmel reißt ja an der Naht auf – näh das lieber gleich zu, bevor’s noch weiter aufgeht!',
        'Die Saat hier hab ich letztes Jahr selbst gewonnen – zehnmal kräftiger als das gekaufte Zeug!',
        'Na, setz dich ruhig. Wenn was ansteht, raus damit – und zum kurzen Verschnaufen reicht’s auch.',
        'He, wirf doch den alten Lappen nicht weg! Kurz ausgewaschen taugt der prima für die Hacke.',
        'Der Himmel sieht schwer nach Regen aus – ich muss rasch die Saatbeutel ins Trockene bringen.',
        'Das übrige halbe Brötchen bloß nicht wegwerfen! Zerbröselt freuen sich die Hühner riesig drüber.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Extra für mich mitgebracht? Wozu gibst du denn Geld aus … na gut, ich nehm’s ja schon.',
        'Ach Mensch, dass du an mich gedacht hast – wirklich schönen Dank auch!',
        'Fühlt sich ordentlich und stabil an – wenn man’s gut pflegt, hält das etliche Jahre.',
        'Keine Sorge, das nutz ich jeden Tag; in irgendeiner Ecke verstauben lass ich so was nicht.',
        'Reiß das Packpapier bloß nicht kaputt! Glattgestrichen taugt das super für meine Saatbeutel.',
        'Hast du schon wieder Münzen verprasst? … Na schön, diesmal nehm ich’s, aber nur dieses eine Mal!',
        'Was Handfestes und richtig Brauchbares – da sag ich nicht nein, besten Dank!',
        'Danke, danke! Große Reden schwingen kann ich nicht, aber ich weiß das echt zu schätzen.',
        'Du hast wirklich ’nen guten Blick – viel haltbarer, als was ich mir selbst auf dem Markt hol.',
        'Ich leg’s gleich in den Saatkorb, da ist’s schön trocken und luftig – perfekt aufgehoben.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das Ding … auf dem Markt bin ich schon zigmal drumrumgeschlichen, war mir immer zu teuer!',
        'Nanu, woher wusstest du denn, dass ich das will? Ich hab doch nur einmal vor mich hingebrummt!',
        'Hm … ja Mensch, wirklich stark! Tausend Dank, das vergess ich dir nicht!',
        'Eigentlich wollt ich die Zähne zusammenbeißen und bis nächstes Jahr drauf sparen – und jetzt das!',
        'Das hat bestimmt ’ne Stange gekostet, was? … Ach, sag’s lieber nicht, sonst tut’s mir ums Geld leid.',
        'Dein Gedächtnis ist echt besser als meins – ich hatt’s selbst schon beinah wieder vergessen.',
        'Da wickel ich gleich ’nen dicken alten Lappen drum, damit da bloß keine Macke drankommt!',
        'Hehe … ganz ehrlich, über das Ding hier freu ich mich heute wirklich wie ein Schneekönig!',
        'Endlich muss ich mir nicht dauernd den Kopf drüber zerbrechen – wirklich herzlichen Dank!',
        'Verlass dich drauf: So was Gutes halt ich mein Leben lang in Ehren!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe heb ich dir gut auf – schau einfach vorbei, sobald du Zeit hast.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut eingesteckt? Dann pass unterwegs auf, dass du sie ja nicht verlierst!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich vertret mir kurz die Beine und schau nebenbei, ob irgendwo auf dem Weg Saat liegenblieb.',
        'Guck mal der heile Ziegel am Feldrand – der passt prima unter den Saatkorb gegen die Nässe!',
        'Schafmist bloß nie wegwerfen! Gut durchgetrocknet gibt das den allerbesten Dünger fürs Feld.',
        'Am Teichrand wuchert so viel Kraut – rausgefischt für den Kompost spart das ordentlich Dünger!',
        'Hm, genau die richtige Mischung aus Sonne und Wind heute – da trocknet der Boden fix ab.',
        'Wer wirft denn so ’n gutes Stück Seil einfach weg? Ist noch bombenfest, taugt super für den Zaun!',
        'Den Schotter von der Lore fegt bloß nicht in den Graben – zusammengekehrt füllt er prima Schlaglöcher.',
        'Wo ich grad Luft hab, dreh ich ’ne Runde und schau, wo vielleicht noch ’ne Extrareihe hinpasst.',
        'He, dein Schnürsenkel schleift übern Boden! Bind den fix zu, bevor du dir noch die Nase aufschlägst.',
        'Bei der kräftigen Sonne breite ich heute Nachmittag gleich mal die Vorratssaat zum Trocknen aus.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ein bisschen Regen kommt mir ganz recht! Wenn’s von oben gießt, spar ich mir das Wasserschleppen.',
        'Mein Regenmantel war mal ’n alter Sack – sieht vielleicht grob aus, hält aber bombenfest dicht!',
        'Noch vorm ersten Donner hab ich alle Saatbeutel reingeholt – kein einziger Tropfen kam dran.',
        'Unterm Dach hab ich längst ’ne ganze Reihe Eimer aufgestellt – morgen gieß ich gratis mit Regenwasser!',
        'Bei dem Matsch kann man eh nicht aufs Feld, da flick ich im Schuppen lieber mal die alten Hacken.',
        'Hm, jetzt ist der Boden endlich richtig durchfeuchtet – damit kommen die Keime tagelang hin.',
        'Tritt bloß nicht in die tiefsten Matschpfützen – Schuhe schrubben verbraucht nur unnötig Wasser!',
        'Das schüttet ja immer heftiger! Ich schnapp mir besser den Spaten und mach den Graben frei.',
        'Nanu, ohne Mantel im Regen unterwegs? Komm, halt dir wenigstens mein Wachstuch über den Kopf!',
        'Wenn der Regen durch ist, ist der Boden butterweich – morgen früh spart mir das die halbe Arbeit!',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Immer schön direkt an die Wurzeln gießen – nicht ein einziger Tropfen wird hier verschwendet!',
          'Klar kostet das eigene Brunnenwasser nichts, aber der Brunnen ist kostbar – also trotzdem sparsam!',
          'Hm, der dunklen Erde nach hat diese Reihe genug getrunken – also weiter zur nächsten Furche.',
          'Beim Gießen zählt das rechte Maß: Zu viel lässt die Wurzeln faulen, zu wenig war für die Katz.',
          'Die alte Kanne hatte neulich ’n winziges Loch – mit Bienenwachs abgedichtet, läuft wieder wie neu!',
          'Tritt mal ’nen Schritt zur Seite, sonst spritz ich dir noch die Schuhe nass – wär doch schade drum.',
          'Erst abends zu gießen ist am schlausten, da brennt die Sonne nicht gleich alles wieder weg.',
          'Schau, wie kräftig die Halme schießen – da hat sich das frühe Aufstehen wirklich gelohnt!',
          'Mist, ’n paar Tropfen sind daneben auf den Weg gegangen … echt schade um das gute Wasser.',
          'Gleich hab ich das Stück hier fertig gegossen, dann gönn ich mir am Feldrand kurz ’ne Pause.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ganz ehrlich, heute hätt ich echt gern {item} – mehr will ich gar nicht.',
        'Hm, {item} bräucht ich schon, aber mir tut’s immer ums Geld leid.',
        'Falls du sowieso vorbeikommst, könntest du mir {item} mitbringen?',
        'Auf {item} hab ich schon oft geschielt – ich hätt’s halt echt gern.',
        'Der Saatkorb ist geflickt, jetzt fehlt mir zu meinem Glück nur {item}.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '… Ich hab dir eine Gegengabe zurückgelegt, hol sie dir ruhig ab.',
        'Hm, ich hab da etwas für dich – kommst du kurz rüber?',
        'Deine Gegengabe liegt gleich unter der Lampe, nimm sie dir gern.',
        '… Ich hab dir etwas bereitgelegt, das ist für dich.',
        'Ich warte hier auf dich … deine Gegengabe hab ich noch.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '… Hm, da bist du ja.',
        'Die Lampen im Stollen brennen alle ruhig, keine Sorge.',
        'Ich hab den Gang eben abgelaufen – alles ist schön sicher.',
        '… Schön, dass du heute auch wieder da bist.',
        'Im Fels hört man heut leises Wasser plätschern, ganz sanft.',
        'Dein Kinnriemen ist ein bisschen locker – zieh ihn lieber fest.',
        '… Wenn man ganz still lauscht, klingen selbst die Steine leise.',
        'Wenn du müde bist, setz dich ruhig kurz, es eilt ja nicht.',
        '… Ich hab der Lampe ’nen neuen Docht verpasst, jetzt leuchtet sie viel heller.',
        'Du hast da etwas Staub an der Wange … warte, ich wisch’s kurz ab.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '… Oh, das ist wirklich für mich? Vielen Dank.',
        '… Hm, danke dir, es gefällt mir wirklich sehr.',
        'Ich nehm es ganz vorsichtig – danke schön.',
        '… Wie lieb, dass du an mich gedacht hast.',
        'Ich stell es neben meine Lampe, dann seh ich’s jedes Mal gleich.',
        '… Was für eine schöne Farbe, die mag ich total gern.',
        'Danke dir … ich meine, ich freu mich wirklich sehr.',
        '… Ich heb es ganz gut auf, versprochen.',
        'Hm, es fühlt sich richtig warm an … gefällt mir sehr.',
        'Danke … nächstes Mal zeig ich dir die leuchtenden Kristalle im Stollen.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… Oh! Das ist es ja wirklich.',
        'Genau das … daran hab ich die ganze Zeit gedacht.',
        '… Du hast dir das also wirklich gemerkt – danke.',
        'Das wünsch ich mir schon so lange … wie schön.',
        '… Lass es mich noch einen Moment in den Händen betrachten, ja?',
        '… Danke dir, wirklich ganz lieben Dank.',
        'Nachher schau ich es mir unter der Grubenlampe noch mal ganz genau an.',
        '… Ich mag es so sehr – sogar noch mehr, als ich dachte.',
        'Ich freu mich so, dass ich gar nichts rauskriege … danke dir.',
        '… Diesen schönen Moment merk ich mir ganz, ganz lange.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '… Deine Gegengabe liegt schon bereit, komm ruhig vorbei.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '… Hm, halt sie unterwegs gut fest, ja?',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '… Draußen ist es ganz schön hell, und die Sonne wärmt so angenehm.',
        'Der Wind ist richtig mild – viel angenehmer im Gesicht als unten im Stollen.',
        '… Die Lore rollt wieder ruhig ihre Runden, das sieht gut aus.',
        'Das ferne Rauschen der Wellen klingt fast ein bisschen wie das Echo im Berg.',
        'Eben legte ein Lämmchen den Kopf schief und sah mich an … ganz brav.',
        '… Ab und zu mal in Ruhe rauszukommen tut dem Kopf richtig gut.',
        'Die Sonne ist ganz schön grell, da muss ich frisch aus dem Stollen erst blinzeln.',
        'Auf dem Teich spiegeln sich die Wolken und schaukeln ganz sacht.',
        'Du spazierst auch gerade? … Dann gehen wir doch ein Stück zusammen.',
        '… Das Gras unter den Füßen ist so weich – ganz anders als der Fels unten.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '… Es regnet ja, die Luft ist ganz kühl geworden.',
        'Von meiner Kapuze tropft es in einem fort ganz leise runter.',
        'Wenn’s regnet, schau ich lieber am Stolleneingang nach dem Wasser.',
        '… Wenn man still lauscht, klingt der Regen eigentlich ganz schön.',
        'Die Steinplatten sind nass und glatt – geh lieber etwas langsamer.',
        'Die Lampe hab ich längst abgedeckt, da kommt kein Wasser rein.',
        '… Dem Regen zuzusehen, wie er den Hang hinunterläuft, beruhigt mich irgendwie.',
        'Oh, du hast ja gar keinen Regenmantel … stell dich lieber schnell unter.',
        'Draußen regnet es, aber drinnen im Stollen ist es zum Glück schön trocken.',
        '… Ups, ich bin in eine Pfütze getreten – ganz schön kalt.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… Heute hätte ich irgendwie wirklich gern {item}.',
        'Sag mal … in letzter Zeit wünsch ich mir ein bisschen {item}.',
        '… Wenn heute {item} da wäre, das wäre wirklich schön.',
        'Neben meiner Lampe ist noch Platz – da passt {item} gut hin.',
        '… Ähm, falls du Zeit hast, könntest du mir {item} mitbringen?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe liegt im zweiten Werkzeugfach – nimm sie beim Runtergehen einfach mit.',
        'Ich hab ’ne Gegengabe für dich bereitgelegt. Melde dich bei mir, wenn du wieder oben bist.',
        'Die Gegengabe ist längst fertig; hol sie dir heute vor Feierabend kurz ab, ja?',
        'Ein Geben und Nehmen – ich hab auch was für dich, komm rum, ich geb’s dir direkt.',
        'Deine Gegengabe steht auf dem Tisch in der Lampenstube. Ist nicht abgeschlossen, greif ruhig zu.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Schon unten? Setz dir vorm Betreten des Stollens erst ordentlich den Helm auf, ja?',
        'In Stollen drei hat’s etwas gesickert – hab ich abgedichtet, geh da erst mal nicht rein.',
        'Lampenöl hab ich überall frisch nachgefüllt; brennt schön hell und reicht den ganzen Tag.',
        'Du hast dein Werkzeug neulich sauber zurückgelegt – so gefällt mir das.',
        'Am siebten Schienenstoß war was locker, hab ich eben festgezogen. Alles wieder bombenfest.',
        'Am Eingang pfeift’s ordentlich kalt – komm lieber rein, sonst holst du dir noch was weg.',
        'Heute haben wir zwei gute Loren mehr geschafft als gestern. Läuft rund!',
        'Meine Runde ist durch, ich verschnauf mal kurz – schnapp dir ’nen Hocker und setz dich dazu.',
        'Schläfst du eigentlich genug? Du hast ganz schön dunkle Ringe – übertreib’s bloß nicht.',
        'Die eine Laterne hat ’nen feinen Riss im Glas; heut Nachmittag tausche ich die Scheibe aus.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich mitgebracht? Danke dir – warte kurz, ich häng erst die Lampe sicher auf.',
        'Nehm ich gern! Richtig sauber und stabil verarbeitet, gefällt mir.',
        'Danke dir! Das lass ich sicher in der Lampenstube, unten im Stollen kriegt’s nur Macken.',
        'Damit hab ich wirklich nicht gerechnet … danke schön.',
        'Das kann ich im Alltag prima gebrauchen – wirklich aufmerksam von dir!',
        'Hättest doch nicht so viel ausgeben müssen … aber ehrlich gesagt freut’s mich sehr.',
        'Vielen Dank! Ich leg’s sicher weg und schau’s mir heute Abend nach Feierabend in Ruhe an.',
        'Passt genau zu mir – du hast wirklich ein gutes Gespür für so was.',
        'Nehm ich dankbar an. Wenn du nächstes Mal tief rein willst, komm ich ’n Stück mit.',
        'Danke dir! Hier unten rackert man so vor sich hin – da tut’s gut, wenn jemand an einen denkt.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nanu, ist das nicht das Stück, das ich mal erwähnt hab? Du hast dir das echt gemerkt!',
        'Danach hab ich zwei Monate lang vergeblich gesucht – wirklich tausend Dank!',
        'Gib mir kurz ’nen Moment zum Durchatmen … Mensch, da freu ich mich riesig drüber!',
        'Normalerweise zeig ich’s ja nicht so offen, aber heute mache ich gern mal ’ne Ausnahme.',
        'Genau so, wie ich’s mir vorgestellt hab – und richtig sauber verarbeitet noch dazu!',
        'Du hast dich extra für mich auf die Suche gemacht? Da schulde ich dir erst recht Dank.',
        '… Ich dachte, so was nebenbei Gesagtes behält doch keiner im Kopf. Echt danke!',
        'Heute nach Feierabend ist das als Allererstes dran – das schau ich mir ganz genau an.',
        'Lass mich mal kurz unterm Laternenlicht prüfen … jawohl, hundertprozentig das Richtige!',
        'Ganz ehrlich, bei so ’nem Geschenk könnt ich glatt laut loslachen vor Freude!',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt in der Lampenstube – hol sie dir vor Feierabend ruhig ab.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'So, jetzt ist es gut in deinen Händen – halt es ordentlich fest, ja?',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mal kurz raus an die frische Luft – an das helle Sonnenlicht müssen sich die Augen erst gewöhnen.',
        'Die volle Lore ist eben reingekommen; ich hab auf die Uhr geschaut, jede Fahrt heute auf die Minute!',
        'Guck beim Gehen immer auch vor die Füße, nicht nur in die Wolken – selbst im Hof gibt’s mal Löcher.',
        'Die Brise vom Meer tut richtig gut – viel sauberer und frischer als der Durchzug unten im Stollen.',
        'Am Schafzaun war eben eine Latte locker; ich geh gleich mal beim Stall Bescheid sagen.',
        'Von der Arbeit hier draußen versteh ich nicht viel, aber den anderen zuzusehen ist ganz spannend.',
        'Im Lager brennt noch Licht – da zählt bestimmt gerade jemand in Ruhe die Bestände durch.',
        'Selbst am helllichten Tag schlepp ich meine Laterne mit; ohne fühl ich mich irgendwie unruhig.',
        'Du drehst auch ’ne Runde? Schön, aber bleib beim Spazieren lieber vom Stolleneingang weg, ja?',
        'Die Erde hier am Feldrand ist ganz schön weich – kein Vergleich zum harten Fels unten im Gang.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Wenn’s regnet, prüf ich persönlich den Abfluss am Stolleneingang – da darf man nicht nachlässig sein.',
        'Der Regenmantel ist aus dem Bergwerk, schön dickes Zeug – da kommt selbst bei Starkregen nichts durch.',
        'Auf nassen Schienen rutscht man schnell; ich hab der Lore eben gesagt, sie soll schön langsam rollen.',
        'Bleib beim Spazieren bloß weg vom Eingang – bei Regen lösen sich oben gern mal lockere Steine.',
        'Über der Laterne ist längst ’ne Regenkappe; selbst bei Wind und Guss geht die nicht aus.',
        'Unten im Stollen klingt der Regen ganz dumpf, aber hier draußen prasselt er richtig klar und hell.',
        'Um die Pfütze da vorn geh lieber drumrum – man weiß nie, ob darunter ein tiefes Loch lauert.',
        'Bis der Regen ganz durch ist, bleib ich in der Nähe vom Eingang und behalt alles im Blick.',
        'Zieh dir die Kapuze lieber etwas tiefer ins Gesicht, sonst weht’s dir noch in den Kragen.',
        'Bei so ’nem Regenwetter gilt bei uns die Regel: Keiner steigt allein hinab – also geh ich mit.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Übrigens, heute hätt ich gern {item} – aber keine Eile, wenn’s mal passt.',
        'Nur mal so erwähnt: Ich halte gerade nach {item} Ausschau.',
        'Wenn nach Feierabend {item} wartet, wäre der Tag echt rund.',
        'Nach {item} such ich schon ’ne Weile – geht mir heut nicht aus dem Kopf.',
        'Neben der Laterne ist noch Platz – da würde {item} prima stehen.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, hol dir deine Gegengabe! Die toppt dein letztes Geschenk garantiert!',
        'Ich hab deine Gegengabe längst ausgesucht – komm her, und wehe, sie gefällt dir nicht!',
        'Diesmal leg ich mit dem Schenken vor! Mal sehen, ob du mich nächstes Mal schlägst!',
        'Hey, halt bloß an – meine Gegengabe hast du doch noch gar nicht abgeholt!',
        'Die Gegengabe liegt gleich bei den Netzkäfigen – schnell, sonst schnappt sie ’ne Möwe!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, da bist du ja! Sechs Netze hab ich heut früh eingeholt – rate mal, wie viel mehr als gestern!',
        'Hey, traust du dich zu wetten, wer von uns schneller erkennt, was für ein Fisch das ist?',
        'Mach mal Platz, überlass das mir – so ’n schweres Netz kriegst du doch gar nicht hoch!',
        'Haha, gestern hat der Alte im Osten noch gewonnen, aber heute hab ich ihn haushoch geschlagen!',
        'Ganz schöne Wellen heute! Steh bloß fest, sonst lach ich mich schlapp, wenn du reinplumpst!',
        'Schau dir meine Hände an, voller Striemen vom Netzziehen – haha, meine Ehrenzeichen!',
        'Perfektes Timing! Pack mal eben mit an, wir holen zusammen das Ankerseil hoch!',
        'Heute sind die Fische ja einer dicker als der andere – da wirst du gleich Augen machen!',
        'Heut früh bin ich zweimal raus und zurück geschwommen – na, schaffst du das auch?',
        'Nanu, wer hat denn das Boot so krumm vertäut? … Haha, oh, das war wohl ich selbst!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Extra für mich? Stark! Da fackel ich gar nicht lange und greif direkt zu!',
        'Haha, gar nicht übel! Du hast ja echt Geschmack – trifft genau meinen Nerv!',
        'Danke dir! Die Schenkrunde geht an dich, aber nächstes Mal hol ich mir den Sieg zurück!',
        'Oha, richtig klasse! Damit muss ich nachher am Kai erst mal vor den anderen angeben!',
        'Hey, einfach so aus heiterem Himmel ein Geschenk – da machst du mich ja glatt sprachlos!',
        'Juhu, her damit! Warte nur ab, nächstes Mal revanchier ich mich mit was noch Besserem!',
        'Na gut, geb ich zu: Du hast echt ein Spitzenauge fürs Aussuchen – Respekt!',
        'Danke dir! Meine Hände sind klitschnass – steck’s mir doch bitte eben in die Tasche!',
        'Bei so viel Aufmerksamkeit werd ich ja ganz verlegen … haha, reingefallen!',
        'Richtig stark, genau mein Ding – das Geschenk gefällt mir von Herzen!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wahnsinn, genau das ist es! Wo um alles in der Welt hast du das aufgetrieben?!',
        'Hahaha! Okay, da geb ich mich geschlagen – du warst echt schneller als ich!',
        'Warte kurz, halt mich nicht auf, ich muss mal kurz aufs Meer rausbrüllen: Genial!',
        'Danach hab ich ’ne ganze Saison lang überall gesucht – du hast’s echt drauf!',
        'Na gut, ich geb’s zu: Beim Geschenke-Aussuchen machst du mir echt was vor!',
        'He, ich heule doch nicht vor Rührung – das ist bloß der scharfe Seewind!',
        'Du hast dir das echt gemerkt? Als ich neulich so laut davon geschwärmt hab?',
        'Stark! Heute Abend geht die Runde am Kai komplett auf mich – keiner legt was dazu!',
        'Das häng ich ganz nach vorn an den Bug, damit’s der gesamte Kai bewundern kann!',
        'Wirklich tausend Dank! … Haha, diesmal fällt mir glatt nichts mehr ein!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe wartet schon bei mir – komm schnell rüber und schnapp sie dir!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festgehalten! Und wenn sie dir gefällt, dann lob sie gefälligst ordentlich laut, haha!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Selbst beim Spazieren wird gewettet! Wer schafft die Hofrunde zuerst? Auf die Plätze, los!',
        'Schau aufs Meer raus! Wie die weißen Wellen heute schäumen – da geht einem gleich das Herz auf!',
        'Eben wollte ’ne freche Möwe meinen Fladen klauen – ein scharfer Blick, und weg war sie, haha!',
        'Dem größten Brummer im Teich hab ich ’nen stolzen Namen gegeben – der heißt jetzt „Boss“!',
        'Haha, eben bin ich mit ’nem Lämmchen um die Wette gerannt – selbst auf vier Beinen war’s langsamer!',
        'Die Sonne knallt heute herrlich! Nach der Arbeit spring ich garantiert noch für ’ne Runde ins Meer!',
        'He, wieso schleichst du denn so rum? Machst du blau oder brütest du über was Großem?',
        'Guck mal, wie lahm die Lore dahertuckert – selbst mit ’nem Korb Fisch auf der Schulter überhol ich die!',
        'Die lauteste Stimme auf dem ganzen Gut hab ja wohl ich – wer’s nicht glaubt, soll antreten!',
        'Der Wind bläst heute direkt vom offenen Meer rüber – schön salzig und frisch, genau mein Ding!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regenmäntel sind doch nur was für Angsthasen – na gut, na gut, ich hab auch brav einen an, haha!',
        'Das bisschen Nieselregen? Gegen ’nen echten Sturm auf hoher See ist das doch ein Witz!',
        'Siehst du die Riesenpfütze da vorn? Komm, wir wetten, wer mit einem Satz weiter springt!',
        'Bei Regen kommen die Fische nach oben zum Schnappen – die Netze hol ich erst ein, wenn’s nachlässt!',
        'Hör mal, wie der Regen aufs Meer prasselt – klingt ja fast, als würden die Wellen uns applaudieren!',
        'Keine Sorge, am Kai hab ich jedes einzelne Boot geprüft und festgemacht – keins treibt ab!',
        'Haha, du siehst ja aus wie ’n begossener Pudel – nasser als ich nach ’ner ganzen Ausfahrt!',
        'Bei dem Wetter nicht rausfahren zu können macht mich wahnsinnig – mir kribbelt’s in den Fingern!',
        'Schon zweimal hat der Wind mir die Kapuze weggeweht – noch einmal, und ich spring ihr hinterher!',
        'Sobald der Regen aufhört, sammeln wir um die Wette Muscheln – nach ’nem Guss liegt der Strand voll!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Futterzeit, Futterzeit! Gebt Gas, ihr Kleinen – mal sehen, wer den ersten Bissen erwischt!',
          'Schau dir den Flinken da an, schon wieder Erster! Haha, genau mein Ehrgeiz!',
          'Pass auf, ich werf extra weit raus – ha, meinen Wurf schlägt hier niemand!',
          'He, ihr Trödler da hinten! Wenn ihr nicht flotter schwimmt, bleibt ihr hungrig – selbst schuld!',
          'Mensch, überall schnappende Mäuler – hier geht’s ja wilder zu als morgens am Fischmarkt!',
          'Lust, auch ’ne Handvoll zu werfen? Komm, wir wetten, wer mehr Fische an seine Seite lockt!',
          'Haut ordentlich rein, ihr Kleinen – je dicker ihr werdet, desto mehr kann ich mit euch angeben!',
          'Haha, der hat mir voll Wasser ins Gesicht geplatscht – der Bursche hat ja ordentlich Pfeffer!',
          'Nicht alles auf einmal reinwerfen – eine Handvoll heb ich immer für die Scheuen in der Ecke auf.',
          'Wie wild die sich ums Futter balgen – genau wie ich, wenn’s um ’ne Wette geht!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Schau, die Pose geht unter! … Ach Mist, bloß der Wind – der Versuch zählt nicht!',
          'Beim Angeln hab ich noch nie gegen irgendwen verloren, und heute bleib ich auch ganz vorn!',
          'Psst, mucksmäuschenstill! Da unten bewegt sich ’n riesiger Schatten – gleich beißt ein Brummer an!',
          'Gegenwind voll ins Gesicht, die Schnur hängt ganz schief – jetzt zeigt sich erst echtes Können!',
          'Rumsitzen und auf Fische warten macht mich noch hibbeliger als auf Leute warten – beiß endlich an!',
          'Schnapp dir doch auch ’ne Angel! Wer den ersten dicken Fisch rauszieht, kriegt das Abendessen spendiert!',
          'Pah, wenn der Haken jetzt leer bleibt, bleib ich hier aus Trotz noch ’ne volle Stunde sitzen!',
          'Ha, er hat angebissen! Halt schnell den Eimer fest – steh nicht bloß rum und glotz!',
          'Gerade den frischesten Köder aufgezogen – diese Runde räum ich garantiert haushoch ab!',
          'Die Wellen schwappen kühl über die Füße, herrlich! Na los, Fische, langsam aufwachen!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hey, heute hab ich’s auf {item} abgesehen – wer’s zuerst bringt, gewinnt!',
        'Wetten wir? Mal sehen, wie fix du mir {item} besorgen kannst!',
        'Heute will ich unbedingt {item}! Na, war das laut genug?',
        'Nach dem Netzeeinholen noch {item} – das wär einfach genial!',
        'Ehrlich, ich denk heut nur an {item} – da geb ich mich geschlagen!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe halt ich hier schon warm – kommst du nicht bald, kriegen sie die Fische!',
        'Hol dir schnell deine Gegengabe, mein Ruder biegt sich schon fast durch vom Halten!',
        'Deine Gegengabe liegt sicher in der Kajüte – kein Tropfen Meerwasser dran, versprochen.',
        'Versteck dich doch nicht, die Gegengabe ist extra für dich – keine Angst, sie beißt nicht!',
        'He, deine Gegengabe sonnt sich grad bei mir an Deck – komm sie dir doch abholen!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, da bist du ja! Mal ehrlich, heute sind die Fische da unten noch fauler als ich.',
        'Ich hab mit meinem Bootskameraden gewettet, dass du heut am Kai auftauchst – gewonnen, haha!',
        'Huch, Vorsicht vorm Ruder! … Hab dich nicht erwischt, oder? Na, dann ist ja gut, haha.',
        'Der Seewind bläst heut wie verrückt – hätt mich beim Rudern fast zurück an Land gepustet!',
        'Siehst du das große Boot da? Drei Tage haben die Jungs das Segel geflickt – sieht klasse aus, oder?',
        'Warte, mir ist ’n neuer Witz eingefallen … ach nee, den hab ich dir gestern schon erzählt.',
        'Juhu, es hat angebissen! … Haha, na toll, bloß ’n Büschel Seegras – umsonst gefreut.',
        'Klappt der Seemannsknoten von neulich schon? Gib mal deine Hand, wir üben ihn noch mal.',
        'Heut früh hat mir mein Kamerad heimlich ’nen halben warmen Fladen zugesteckt – feine Truppe!',
        'Hast du wieder ordentlich Farbe abgekriegt? Haha, jetzt haben wir beide genau denselben Ton!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oha, das ist für mich? Da bin ich heut früh wohl mit dem richtigen Fuß aufgestanden!',
        'Tausend Dank! Ganz ehrlich, wenn jemand so nett zu mir ist, weiß ich immer gar nicht wohin.',
        'Warte, ich leg das Ruder weg und nehm’s mit beiden Händen – so sieht’s gleich viel ehrlicher aus!',
        'Stark! Um Längen besser als der alte Lederstiefel, den ich letzte Woche aus dem Meer gefischt hab!',
        'Danke dir – und diesmal mach ich wirklich keinen Witz … ganz im Ernst nicht.',
        'Weil’s von dir kommt, kriegt’s ’nen Ehrenplatz in der Kajüte, dann seh ich’s bei jeder Ausfahrt.',
        'Hey, Jungs, kommt mal alle rüber und guckt, was ich heute Feines abgestaubt hab!',
        'Haha, als du ankamst, dacht ich erst, du willst dir Geld pumpen – da bin ich ja erleichtert!',
        'Na gut, dann sag ich nicht nein – wirklich ganz lieben Dank dafür!',
        'Damit schuld ich dir wieder ’nen großen Topf Fischsuppe – schreib’s an, komm jederzeit vorbei!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nee, oder? Ist das echt das Ding?! Wo hast du das denn bitte aufgetrieben?!',
        'Oha, jetzt hast du mich aber komplett kalt erwischt – mir fällt echt kein Spruch mehr ein!',
        'Seltsam, sonst bin ich ja nie um ’ne Antwort verlegen, und jetzt stottere ich vor Freude …',
        'Davon hab ich so oft geschwärmt, dass meinen Kameraden schon die Ohren geklingelt haben!',
        'Zeig mal ganz nah her … Wahnsinn, das ist tatsächlich genau das, wovon ich geträumt hab!',
        'Heute Abend geht die Fischsuppe komplett auf mich – jeder am ganzen Kai ist eingeladen!',
        'Willst du mich etwa zum Heulen bringen? Am Meer weht doch schon genug Wind in die Augen!',
        'Das häng ich mitten an den Bug – ab jetzt mein ganz persönlicher Glücksbringer auf See!',
        'Schluss mit dem Geflachse, jetzt mal ganz im Ernst: Ich danke dir wirklich von Herzen.',
        'Schau bloß, wie ich grinse – vor lauter Freude hätt ich beinah mein Ruder ins Wasser fallen lassen!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt gut verwahrt in der Kajüte – denk dran, sie dir mal abzuholen!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sicher eingepackt? Pass unterwegs auf, dass es dir nicht aus Versehen ins Meer plumpst!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mal an Land die Beine vertreten – das Ruder hab ich im Boot gelassen, das braucht auch mal Pause.',
        'He, guck mal das Lämmchen am Zaun an – genau derselbe verträumte Blick wie mein Bootskamerad!',
        'Das Meer ist heut spiegelglatt wie ’n frischer Pfannkuchen – da möcht ich am liebsten reinbeißen!',
        'Hör mal, die Lore scheppert schon wieder vorbei – pünktlicher als jeder meiner flachen Witze, ha!',
        'Auf festem Boden rumzuschlendern ist schon deutlich entspannter als an Bord im Wellengang, haha!',
        'Eben am Teich starrten mich alle Fische an, als hätt ich bei ihnen noch Schulden offen!',
        'Mir kam gerade ’n richtig guter neuer Witz, nur die Pointe fehlt noch – erzähl ich dir später!',
        'Geh du lieber vor, ich trotte hinterher – sonst lande ich aus Gewohnheit doch wieder am Meer.',
        'Kurz die warme Sonne genießen, dann flutscht nachher das Netzeflicken gleich viel besser.',
        'Schau, die beiden Möwen am Kai zoffen sich ordentlich – schlichten? Nee, da zieh ich den Kürzeren!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na, es regnet: die Fische im Wasser, ich im Guss – am Ende sind wir halt alle nass, ha!',
        'Den Mantel hab ich mir vom Kameraden geliehen – riecht nach Salzfisch, halt lieber Abstand!',
        'Bei dem Regen können wir nicht raus; die ganze Crew hockt sicher in der Kajüte und zockt Karten.',
        'Oha, die Kapuze hat ’n kleines Loch – bei mir im Kragen nieselt’s schon ganz gemütlich!',
        'Hör mal, wie der Regen prasselt – klingt genau, als würde jemand ’ne Handvoll Bohnen aufs Deck werfen.',
        'Durch Pfützen waten? Ich hatte im Leben schon genug Wasser – lass uns lieber außen rum gehen!',
        'Ganz schöner Guss, aber am Kai hab ich jedes Boot doppelt vertäut – da reißt garantiert nichts los.',
        'Regenwetter ist ideal für flache Witze: Wenn keiner lacht, übertönt’s einfach das Geprassel!',
        'Ohne Schirm unterwegs? Komm ruhig unter meinen Mantel – ach je, der reicht wohl kaum für zwei!',
        'Nach dem Regen gehen wir Muscheln sammeln – wo die meisten zwischen den Felsen liegen, weiß ich genau!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Essen fassen, essen fassen! Schön der Reihe nach anstellen, und keiner drängelt sich vor!',
          'Schau dir den Kugelrunden an, schon wieder Erster – Kumpel, wird’s nicht langsam Zeit für Diät?',
          'Kaum wirft man ’ne Handvoll rein, brodelt der ganze Teich wie ’n Kochtopf, haha!',
          'Wie sie alle mit offenen Mäulern warten – genau so seh ich aus, wenn’s mittags zum Essen läutet!',
          'Immer langsam schlucken, Leute – wenn euch ’ne Gräte quersteckt, klopft euch keiner den Rücken!',
          'Übrigens, das neue Futter hab ich eben selbst gekostet … haha, nur Spaß, mach ich doch nicht echt!',
          'Die paar schüchternen Kleinen in der Ecke kriegen von mir extra ein paar Würfe zugesteckt.',
          'Schön aufessen und groß werden – und wenn ihr mal richtige Brummer seid, vergesst mich nicht, ja?',
          'Willst du auch mal füttern? Halt die Hand nicht zu tief übers Wasser, sonst schnappen sie zu!',
          'Ehrlich, die Fische im Teich sind viel braver als im Meer – einmal gerufen, und alle sind da!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Guck mal, die Pose wippt dauernd unter … ach schade, waren bloß wieder die Wellen.',
          'Beim Angeln übt man sich angeblich in Geduld – und ganz nebenbei gibt’s ’n leckeres Abendessen!',
          'Der Seewind pfeift heute ordentlich; gleich angelt der mir noch meine alte Mütze vom Kopf, haha!',
          'Letztes Mal hab ich mühsam ’nen alten Stiefel rausgezogen – heute schaffen wir vielleicht das Paar?',
          'Psst, die Fische da unten haben Ohren wie Luchse – lass uns beim Quatschen etwas leiser sein!',
          'Die Schnur liegt sauber im Wasser – jetzt sind die Herrschaften da unten mit Warten dran.',
          'Setz dich auf den höheren Felsen da, der ist trocken – da erwischt dich keine Welle am Schuh.',
          'Die Rute hat mir mein Kamerad aufgeschwatzt; wenn heut nichts beißt, ist eindeutig sie schuld!',
          'Beim Warten auf den Biss ist die beste Zeit für Witze – na, Lust auf einen?',
          'Wenn mir heut das Glück hold ist und ’n dicker Fisch beißt, kriegst du die halbe Fischsuppe!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Kleiner Witz: Ich ruf im Schlaf schon nach {item} … stimmt echt!',
        'Krieg ich heut {item}, lach ich, bis das ganze Boot wackelt!',
        'Die ganze Crew weiß längst, dass ich {item} will – nur du noch nicht!',
        'Schon der Gedanke an {item} ist schöner als der dickste Fang!',
        'Mal ohne Witze, ganz im Ernst: Heute hätt ich echt gern {item}.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, deine Gegengabe liegt auf der Werkbank – komm sie dir schnell holen!',
        'Los, hol dir mal deine Gegengabe ab, ich muss gleich die nächste Charge im Blick behalten!',
        'Deine Gegengabe steht längst bereit – sind doch nur zwei Schritte, greif sie dir eben!',
        'Hier, deine Gegengabe! Hab die Maße selbst geprüft, die passt garantiert wie angegossen!',
        'He, deine Gegengabe wartet hier – zwing mich bloß nicht, dir damit hinterherzurennen!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, da bist du ja! Lass mich eben das Stück fertig messen … so, passt – was gibt’s?',
        'Maschine zwei hat wieder gestreikt – zerlegt, zusammengebaut, noch mal ran, jetzt schnurrt sie!',
        'Halt, halt, das Maß stimmt ja hinten und vorn nicht – glatt zwei Striche daneben!',
        'Na los, raus damit – bei mir warten noch drei dringende Sachen auf der Werkbank!',
        'Wer hat sich denn schon wieder meine Schieblehre geschnappt und nicht zurückgelegt?!',
        'Schau dir mal den Zahn hier an – komplett runtergeschliffen, der muss nachher raus.',
        'Uff, eben hätt ich mir beinah die Finger eingeklemmt – das war vielleicht knapp!',
        'Mittagessen? Keine Zeit gehabt – erst mach ich die Charge hier fertig, dann sehen wir weiter!',
        'Siehst du das? Die Mutter sitzt ja völlig locker – bei so was darf man echt nicht schlampen!',
        'Ach, wie gerufen! Pack mal schnell mit an und halt mir eben das Brett hier fest!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oha, echt für mich? Stark, vielen Dank dir!',
        'Oh, meine Hände sind voller Öl – leg’s mal kurz daneben, ich wisch eben ab und nehm’s!',
        'Hey, gar nicht mal übel – sieht auf den ersten Blick richtig praktisch aus!',
        'Danke, danke! Ich reiß es gleich mal auf und guck rein!',
        'Mhm, richtig ordentlich verarbeitet – echt lieben Dank dafür!',
        'Wahnsinn, woher wusstest du bloß, dass mir genau so was noch gefehlt hat?',
        'Danke dir! Wenn du nächstes Mal vorbeischaust, zeig ich dir nebenbei, wie man Zahnräder justiert!',
        'Na gut, das nehm ich gern! Und jetzt steh nicht so rum, fass mal eben mit an!',
        'Ha, bringst mir extra noch was mit – mach doch bei mir nicht so ’ne Umstände!',
        'Das schließ ich direkt in meine Werkzeugkiste ein – da ist’s am allersichersten!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ja, ja, genau das! Hab’s doch ausgemessen – stimmt auf den Millimeter!',
        'He, woher hast du das denn gewusst? Ich hab’s doch nur ein einziges Mal nebenbei erwähnt!',
        'Warte, nicht bewegen, ich wisch mir erst das Öl ab … so, sauber – her damit!',
        'Boah, der Hammer! Genau danach sehn ich mich schon eine halbe Ewigkeit!',
        'Na gut, da hab ich dir wohl unrecht getan – ich dachte echt, du hörst mir gar nicht zu!',
        'Abgemacht, die Arbeit ruht jetzt mal fünf Minuten – ich will mich erst richtig drüber freuen!',
        'Tausend Dank! Damit spar ich mir glatt ’nen eigenen Weg!',
        'Haha, ich weiß vor lauter Freude gar nicht mehr, wohin mit meinen Händen!',
        'Na schön, das hast du echt drauf – diesmal zieh ich den Hut vor dir!',
        'Genial – das kommt bei mir heute Abend direkt zum Einsatz!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt längst bereit – komm sie dir schnell abholen!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du sie sicher? Prima, dann geht’s direkt weiter mit der nächsten Sache!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Kurz mal die Beine vertreten und gleich wieder ran – drinnen wartet noch genug Arbeit!',
        'Wie breit der Weg wohl ist … ich schätz mal eins zwanzig, das mess ich später nach.',
        'Ein Rad an der Lore läuft unrund – hörst du dieses Rumpeln denn nicht?',
        'Schau dir mal den schiefen Türrahmen am Stall an – das macht mich kirre, den muss wer richten!',
        'He, leg mal ’nen Zahn zu! Selbst beim Spazieren darf man doch ein bisschen Tempo machen!',
        'Kurz die Sonne genießen, dann geh ich wieder rein – mir kribbelt’s schon nach Werkzeug!',
        'Ich hab gehört, im Lager kam frisches Material raus – da guck ich schnell die Qualität an!',
        'Mensch, weht das heute steif am Meer! Eben hätt mir der Wind fast den Bauplan geklaut!',
        'Ob der Feldrain wohl gerade ist … na ja, recht ordentlich, weicht höchstens zwei Striche ab!',
        'Steh doch nicht bloß da und guck mich an – komm mit, quatschen können wir im Gehen!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mist, Regen! In der Verarbeitung müssen die Fenster dicht sein – das Holz darf doch nicht feucht werden!',
        'Die Ärmel vom Regenmantel sind ja ewig lang – schon zweimal hochgekrempelt, und sie stören immer noch!',
        'Oha, so tief steht das Wasser schon? Dann muss der Graben wohl doch ’n Stück breiter werden.',
        'Den Bauplan hab ich fest unterm Mantel verstaut – wehe, da wird auch nur eine Ecke nass!',
        'Bei Regen zieht sich alles wie Kaugummi, da werd ich ganz hibbelig – kurz raus zum Dampfablassen!',
        'He, bloß nicht in die Pfütze da! Die ist tiefer als dein Spann – hab ich eben nachgemessen!',
        'Schau mal, wie das schüttet – so schnell hört der Guss wohl nicht wieder auf.',
        'Der Regen prasselt ja ohrenbetäubend – sprich mal ’n bisschen lauter, ich hör kein Wort!',
        'Meine Schuhe sind klitschnass – nachher fix trockene anziehen und weitermachen, keine Zeit verlieren!',
        'Bei dem Wetter setzen die Maschinen ruckzuck Rost an – kriegen ’ne extra Schicht Öl, ist gemerkt!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich sag’s mal frei heraus: Heute will ich unbedingt {item}!',
        'Mir fehlt bloß noch {item}, dann flutscht die Arbeit wieder!',
        '{item}! Hab ich längst ausgemessen – genau das fehlt mir grad!',
        'Noch schnell im Gehen: Heute hätt ich gern {item}, merk dir das!',
        'Mit {item} wär ich bei der Arbeit garantiert doppelt so fix!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist fertig – komm einfach vorbei, sobald du in Ruhe Zeit hast.',
        'Ich hab eine kleine Gegengabe für dich zurückgelegt, sie liegt gleich neben der Werkbank.',
        'Die Gegengabe liegt schon bereit – nur keine Eile, hol sie dir ganz entspannt ab.',
        'Wenn du nächstes Mal vorbeischaust, denk gern dran, deine Gegengabe mitzunehmen.',
        'Ich hab hier schon eine Weile eine Gegengabe für dich – ich warte einfach in Ruhe auf dich.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ach, da bist du ja. Setz dich ruhig kurz, ich setz nur eben noch den letzten Schlag.',
        'Schau mal hier, dieser kleine Spalt – zweimal sachte draufklopfen, dann sitzt alles dicht.',
        'Bei diesem Schritt darf man nicht hetzen, weißt du – wir lassen uns Zeit, schau ganz in Ruhe zu.',
        'Das Holz hat heute etwas Feuchtigkeit gezogen – das muss wohl erst noch ein wenig antrocknen.',
        'Wenn du’s lernen möchtest, nur keine Hektik: Wir fangen beim Griff am Hammer an, ganz locker.',
        'Ach je, das Stück hier ist mir danebengegangen – macht aber nichts, wir fangen einfach noch mal an.',
        'Heute früh hab ich mir das Hobeleisen frisch abgezogen – jetzt geht’s gleich viel sanfter von der Hand.',
        'Hör mal genau auf den Klang beim Klopfen – noch etwas dumpf, da sitzt es noch nicht ganz.',
        'An diesem Zapfen hab ich mich dreimal in Ruhe versucht; erst beim dritten Mal war ich zufrieden.',
        'Wenn du vom vielen Tun müde bist, ruh dich doch kurz aus – ich hab gerade frischen Tee aufgegossen.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Das ist für mich? Wie lieb von dir – lass mich erst mal kurz den Hammer aus der Hand legen.',
        'Hm, das ist ja wunderbar fein gearbeitet – das ist doch bestimmt echte Handarbeit, oder?',
        'Wirklich vielen Dank dir – das werd ich im Alltag sicher oft zur Hand nehmen.',
        'Du hast beim Aussuchen immer so ein gutes Gespür – mir gefällt das wirklich sehr.',
        'Warte einen kleinen Moment, ja? Ich klopf mir erst eben die Holzspäne von den Händen.',
        'Lieben Dank … ich krieg sonst selten Geschenke und bin leider nicht gut im großen Reden.',
        'Ich stell’s gleich neben meine Werkbank – dann seh ich’s jedes Mal, wenn ich kurz aufblicke.',
        'Hm, das ist wirklich ein schönes Stück – herzlichen Dank dir.',
        'Bist du extra dafür hergekommen? Das war sicher ein Weg – setz dich doch erst mal hin.',
        'Dann nehm ich’s sehr gern an – beim nächsten Mal schnitz ich dir auch mal eine Kleinigkeit.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das ist ja das, was ich neulich nur nebenbei erwähnt hab – du hast dir das wirklich gemerkt?',
        'Danach hab ich mich schon so lange gesehnt … ich weiß gar nicht recht, wie ich dir danken soll.',
        'Geh noch nicht gleich, ja? Lass mich das erst mal ganz in Ruhe aus der Nähe betrachten.',
        'Schau dir mal diese saubere Verarbeitung an – man sieht sofort, dass das kein gewöhnliches Stück ist.',
        'Ich dachte ja, dafür müsste ich mir nach und nach etwas zusammensparen – womit hab ich das verdient?',
        'Ach je … vor lauter Freude weiß ich gerade gar nicht mehr, was ich sagen soll.',
        'Die Arbeit kann heute ruhig mal ein Weilchen warten – ich möchte es erst ein bisschen bewundern.',
        'Wie hast du das bloß aufgetrieben? Das hat dich bestimmt einiges an Mühe gekostet.',
        'Das werde ich immer in Ehren halten – wirklich von Herzen vielen Dank dir.',
        'Diese Freude ist fast noch größer, als wenn mir ein Werkstück richtig gut gelingt.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt schon auf der Werkbank – schau einfach vorbei, wenn’s dir passt.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt sie gut fest, ja? Pass unterwegs auf, dass sie keine Macke abkriegt.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich dreh mal eine kleine Runde – wenn die Hände kurz ruhen, wird der Kopf gleich viel klarer.',
        'Schau dir mal die Zaunlatten da drüben an, alle gleichmäßig – da war jemand mit Geduld am Werk.',
        'Die Räder der Lore sind Holz mit Eisenreifen – die würd ich zu gern mal in Ruhe zerlegen.',
        'Wenn der Seewind rüberweht, zieht das Holz schnell Feuchte – daran muss ich immer denken.',
        'Lass uns ruhig langsam gehen, wir haben’s ja nicht eilig – der Hof läuft uns schließlich nicht weg.',
        'Der Ast an dem Baum wächst wie gemacht für einen Hammerstiel – aber noch lassen wir ihn dran.',
        'Dein Schritt ist inzwischen viel sicherer geworden – ganz anders als damals, als du ankamst.',
        'Die Angeln am Lagertor quietschen zwar, aber kaputt ist da nichts – fehlt nur ein Tropfen Öl.',
        'Beim Spazieren zähl ich im Stillen gern meine Schritte – davon wird man wunderbar ruhig.',
        'Am Stallzaun fehlt schon wieder eine kleine Ecke – selbst die Schafe erkennen eben gutes Holz.',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet wohl – gut, dass ich das Holz in der Verarbeitung schon gestern ordentlich abgedeckt hab.',
        'So ein neuer Regenmantel ist anfangs etwas steif, aber er trägt sich ein – genau wie ein neuer Hammer.',
        'Hör mal hin: Wie der Regen auf Holz klopft, klingt ganz anders als auf Stein, nicht wahr?',
        'Bei dem feuchten Wetter lass ich das Hobeln lieber sein und kümmer mich um ein paar Feinarbeiten.',
        'Geh lieber langsam, ja? Auf den Steinplatten sitzt Moos, da rutscht man schnell mal aus.',
        'Sieh mal, das Wasser läuft alles nach Osten ab – der Hof liegt da drüben wohl ein Stück tiefer.',
        'Bei solchem sanften Regen sitzt es sich am schönsten, um mal ganz in Ruhe von vorn zu erzählen.',
        'Der Saum ist ein bisschen nass geworden – macht aber nichts, am Ofen trocknet das gleich wieder.',
        'Frierst du ein wenig? Bei mir brennt ein kleiner Ofen, komm jederzeit gern zum Aufwärmen vorbei.',
        'Nach dem Regen arbeitet das Holz noch ein bisschen – mit dem Leimen warten wir besser zwei Tage.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Fangen wir ganz in Ruhe an: Heute hätt ich wohl gern {item}.',
        'Wie {item} gearbeitet ist, würd ich mir zu gern mal genau ansehen.',
        'Zwischen zwei Hammerschlägen gehen meine Gedanken immer zu {item}.',
        'Nur keine Eile – falls du heute Zeit hast, hättest du vielleicht {item}?',
        'Eigentlich wünsch ich mir heute einfach nur {item}, ganz schlicht.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist fertig verpackt – blitzsauber, du kannst sie ruhig abholen.',
        'Ich hab eine Gegengabe für dich bereitgelegt – wisch dir vorm Abholen bitte eben die Hände ab, ja?',
        'Deine Gegengabe liegt ganz oben im Regal, völlig staubfrei – hol sie dir doch ab.',
        'Ich hab dir deine Gegengabe sauber zurechtgelegt – denk gern dran, sie dir bei Gelegenheit zu holen.',
        'Deine Gegengabe steht gut geschützt unter der Haube; wenn du da bist, heb sie einfach selbst hoch.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bleib am besten gleich dort stehen – komm nicht zu nah an den Ofen, sonst setzt sich Staub ab.',
        'Eben hab ich endlich die Platte blank gewischt – schau mal, darin kann man sich glatt spiegeln.',
        'Das Material ist heute erstaunlich rein – so etwas sieht man wirklich selten.',
        'Ach, an deinem Ärmel hängt ja Staub … klopf das bitte bloß nicht hier drinnen ab!',
        'Meine Schutzbrille ist schon wieder beschlagen – warte eben, bis ich sie klar gewischt hab.',
        'Der Sud von heute früh wirkte leicht trüb; das hab ich nicht ausgehalten und alles neu angesetzt.',
        'Hm, suchst du mich wegen etwas Bestimmtem? Dann erzähl doch mal.',
        'Hast du dir vorm Reinkommen die Hände gewaschen? Wenn sie sauber sind, komm ruhig näher.',
        'Sieh dir nur an, wie herrlich klar diese Farbe ist – damit bin ich wirklich zufrieden.',
        'Dieser Lappen wird gar nicht mehr richtig weiß – da wird wohl mal wieder ein neuer fällig.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Das ist für mich? Wie angenehm sauber eingepackt – vielen Dank dir!',
        'Mhm, das gefällt mir wirklich sehr – herzlichen Dank dafür.',
        'Danke dir! Ich räume es gleich in meinen Schrank, da kommt kein Stäubchen dran.',
        'Einen kleinen Moment bitte – ich zieh erst die staubigen Handschuhe aus, bevor ich es annehme.',
        'Hast du das extra für mich ausgesucht? Gar nicht mal übel, das trifft genau meinen Geschmack.',
        'Vielen Dank dir – große Worte liegen mir nicht so, aber ich freue mich wirklich sehr.',
        'Was für eine schöne Farbe – sie wirkt so wunderbar klar und rein.',
        'Halt es mal etwas näher … tatsächlich, nicht der kleinste Makel – wirklich gelungen!',
        'Hm … das ist wirklich ausgesprochen hübsch, ich mag es sehr.',
        'Lieben Dank! Wenn du nächstes Mal vorbeischaust, darfst du ausnahmsweise beim Ausbrennen zusehen.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das … das ist ja tatsächlich genau das, was ich mir die ganze Zeit gewünscht hab!',
        'Nicht ein einziger Makel dran – wo hast du denn so ein makelloses Stück aufgetrieben?',
        'Halt, reich es mir noch nicht sofort – erst muss ich mir die Hände blitzblank wischen!',
        'Das bekommt mein allersauberstes Schrankfach – und niemand sonst darf es anfassen!',
        'Ich hab das doch nur einmal ganz beiläufig erwähnt – das hast du dir wirklich gemerkt?',
        'Gegen das Licht gehalten ist es wunderbar klar – genau so, wie ich es mir vorgestellt hab!',
        'Ach, weg mit der Schutzbrille – so direkt sieht man es doch gleich viel besser!',
        'Nanu, hab ich eben gelächelt? … Na schön, da konnte ich wohl einfach nicht anders.',
        'Auf dieses Schmuckstück passe ich gut auf – da darf mir kein anderer einfach drauftatschen!',
        'Tausend Dank dir! Heute bleibt der Ofen einfach aus – ich will mir das erst mal in Ruhe ansehen.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt sauber abgewischt bereit – hol sie dir gern jederzeit ab.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt sie gut fest, ja? Pass unterwegs auf, dass kein Staub oder Schmutz drankommt.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Den ganzen Vormittag hab ich die Fertigung geputzt – jetzt mal frische Luft zu schnappen tut echt gut.',
        'Der Hof ist ja recht ordentlich … nur das einzelne Blatt dort in der Ecke stört mich etwas.',
        'Die Lore wirbelt ständig Staub auf – lass uns bloß nicht direkt hinter ihr herlaufen!',
        'In der Seeluft hängt immer feines Salz – nachher muss ich meine Schutzbrille wieder gründlich polieren.',
        'Die Schafe sind ja eigentlich ganz niedlich, nur klebt ihnen ständig etwas Matsch im Fell.',
        'Das Wasser im Teich ist herrlich klar – genau solche makellosen Dinge mag ich einfach.',
        'Ach je, an deiner Sohle hängt ja Schlamm – tritt bloß nicht genau dorthin, wo ich eben ging!',
        'Bei dem schönen Sonnenschein geh ich ein wenig raus – und die Putzlappen trocknen gleich mit.',
        'Ich drehe nur eben eine kleine Runde zum Durchatmen, dann muss ich wieder in der Fertigung aufräumen.',
        'Schau mal, wie schön glatt diese Steinplatte ist – ordentlich poliert gäbe die glatt einen Spiegel ab.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Wie angenehm – der Regen wäscht endlich den ganzen Staub aus der Luft!',
        'Mein Regenmantel ist ganz neu; gestern Abend hab ich ihn extra noch innen und außen abgewischt.',
        'Ach nein, jetzt sind doch Schlammspritzer am Saum gelandet … die wisch ich drinnen sofort weg.',
        'Bei der feuchten Luft bilden sich leicht Wasserflecken – den Ofen wisch ich nachher lieber noch mal ab.',
        'Tritt da vorn bloß nicht mitten in die Pfütze … ja, genau dich meine ich!',
        'Das Regenwasser wirkt schön klar – davon fang ich mir glatt etwas zum Ausspülen der Gefäße auf.',
        'Meine Schutzbrille hängt voller Regentropfen – so beschlagen erkenn ich kaum noch den Weg.',
        'Hm, wie ruhig der Regen klingt – das stört mich tatsächlich überhaupt nicht.',
        'Jetzt klebt doch wieder etwas Schlamm an den Sohlen – vor die Fertigung muss eindeutig eine Matte.',
        'Wenn der Regen durch ist, glänzt der ganze Hof wie frisch gewaschen – darauf freue ich mich schon.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Übrigens, heute hätt ich gern {item} – aber bitte blitzsauber!',
        'Mein sauberstes Regalfach ist noch frei – genau für {item}.',
        'Bei {item} sähe man im Licht bestimmt, wie herrlich rein es ist.',
        'Der Ofen blitzt wieder, und jetzt gehen meine Gedanken zu {item}.',
        'Falls du {item} findest, pass gut drauf auf – bitte ganz unberührt!',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe liegt längst bereit – hab ich persönlich ausgesucht, die Qualität stimmt!',
        'Komm dir deine Gegengabe holen! Auf die Verarbeitung hab ich selbst ein scharfes Auge geworfen.',
        'Deine Gegengabe steht gleich neben dem Filterkrug – komm rüber und nimm sie mit!',
        'Hier, deine Gegengabe – greif zu, das ist garantiert ein echtes Qualitätsstück!',
        'Ich hab dir natürlich auch eine Gegengabe zurechtgelegt – also komm schon her!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du ja! Wie gerufen – schau genau hin, wie ich jetzt das Feuer regle!',
        'Guck dir mal das Filtrat an – schön klar, oder? Na, zeig mal, ob dein Auge dazugelernt hat!',
        'Dieser Krug ist noch besser gelungen als gestern – siehst du schon, woran das liegt?',
        'Ach, schon wieder ein Loch im Handschuh durchgescheuert – den muss ich später mal flicken.',
        'Gestern meinte doch glatt ein Laie, mein Handwerk sei bloß Glück – pah, hat ja keine Ahnung!',
        'Willst du echtes Handwerk lernen? Dann Finger weg und schau mir erst mal dreimal genau zu!',
        'Stimmt die Hitze auch nur um eine Winzigkeit nicht, kippt gleich der ganze Geschmack!',
        'Zwei volle Wochen feile ich schon an diesem Ansatz – ein kleiner Kniff fehlt noch zur Perfektion.',
        'Über deine Frage von neulich hab ich gestern gegrübelt – jetzt hab ich’s raus, ich erklär’s dir gleich!',
        'Tritt ruhig ’nen Schritt näher! Nur aus dem Winkel siehst du die wahre Farbe.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Hm, das sieht ja auf den ersten Blick gar nicht übel aus!',
        'Besten Dank! Da zier ich mich nicht lang und nehm’s direkt an!',
        'Haha, allerhand – dein Auge für gute Sachen wird echt immer besser!',
        'Warte eben, ich zieh erst die Handschuhe aus … na also, gib schon her!',
        'Richtig ordentliche Ware – die Verarbeitung schau ich mir später noch mal genau an!',
        'Vielen Dank dir! Genau so ein Stück kann ich richtig gut gebrauchen.',
        'Mhm, das lässt sich sehen – sauber ausgesucht und wirklich solide gearbeitet!',
        'Extra für mich hergebracht? Alle Achtung, das merk ich mir!',
        'Das hast du nicht einfach blind gegriffen – meine alten Augen erkennen echte Mühe sofort!',
        'Danke dir! Wenn du nächstes Mal kommst, verrat ich dir ein paar meiner besten Kniffe!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oha, das ist … ja, ganz genau das Schmuckstück hab ich gesucht!',
        'Stark gemacht – diesmal hast du wirklich die echte Ware aufgetrieben!',
        'Ich hab’s an zig Stellen gesucht und nirgends gefunden – wo hast du das bloß her?',
        'Haha, herrlich, einfach herrlich! Wirklich tausend Dank dir!',
        'Lass mal sehen … jawoll, makellose Qualität, da gibt’s nichts dran auszusetzen!',
        'Ich hab’s doch nur mal nebenbei erwähnt, und du hast’s dir gemerkt? Respekt, wirklich aufmerksam!',
        'Haha, heute bin ich bester Laune – da zeig ich dir glatt noch einen Meisterkniff obendrauf!',
        'Der Filterkrug kann jetzt ruhig warten – erst mal will ich mir das hier in aller Ruhe anschauen!',
        'So ein echtes Prachtstück muss man später unbedingt in gute Hände weitergeben!',
        'Vielen Dank dir … große Reden schwingen liegt mir nicht, aber das kommt von Herzen!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt längst bereit – komm rüber und hol sie dir ab!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt sie gut fest, das ist garantiert ein echtes Qualitätsstück!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich dreh mal ’ne kleine Runde – der Filter braucht Ruhe, und ich eben auch mal.',
        'Guck dir mal die Farbschichten im Meer an – klar getrennt wie bei einem erstklassigen Filtrat!',
        'Das Gestein auf der Lore schätz ich schon von Weitem fast auf den Punkt genau ein!',
        'Das Teichwasser ist zwar ganz klar, aber nach meinem Geschmack geht da noch einiges mehr.',
        'Selbst ein Spaziergang ist gute Übung – die Augen ruhen, aber die Nase bleibt immer wach!',
        'Was draußen auf den Feldern wächst, landet früher oder später ja doch in meinem Filter.',
        'Na, guckst du dich so genau um? Schaust du dir bei mir das Beobachten ab? Bravo, weiter so!',
        'Bei dem Sonnenlicht ließe sich die Farbe perfekt prüfen – schade, dass ich keine Probe dabei hab!',
        'Erst mal die Handschuhe runter zum Lüften – den ganzen Morgen darin, da sind die Finger schon ganz weiß.',
        'Manche lästern, ich hockte bloß am Filter – pah, ich weiß sehr wohl, wie man mal abschaltet!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regenwasser sieht zwar klar aus, steckt aber voller Schwebstoffe – bloß nicht einfach trinken!',
        'Den Stoff für den Mantel hab ich selbst ausgesucht – dicht gewebt, da dringt kein Tropfen durch!',
        'Bei dem feuchten Wetter muss das Feuer in der Fertigung umso gleichmäßiger brennen.',
        'Schau dir die Pfütze an: Der Schlamm sinkt ab, oben bleibt’s klar – immer dasselbe Prinzip!',
        'Bei dem Regenprasseln stört einen keiner – die beste Zeit, um in Ruhe übers Handwerk zu grübeln.',
        'So stetig, wie das runterkommt, hört der Regen wohl so bald nicht wieder auf.',
        'Nasse Handschuhe kleben wie Pech an den Fingern – bei Regen lass ich sie gleich weg!',
        'Die Steine sind glatt heute – tritt einfach in meine Spuren, da hast du sicheren Halt!',
        'Die Regenluft riecht herrlich frisch – genau wie ein gerade ausgewaschenes Filtertuch.',
        'Wenn’s aufhört, fang ich mal ’nen Krug Regenwasser auf – dann zeig ich dir, was da alles drin schwimmt!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ganz ehrlich gesagt: Ich hätt gern {item} – aber echte Ware!',
        'Ob du echtes {item} auftreibst? Na, ich vertrau dir mal!',
        'Der Filter ruht gerade, und mir geht nur {item} durch den Kopf.',
        'Bringst du mir heute {item}, zeig ich dir glatt ’nen Kniff extra!',
        'Pah, auch ich hab mal ’nen Wunsch – heute wär’s {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, deine Gegengabe liegt in Regal drei, zweites Fach – greif bloß nicht daneben!',
        'Ich hab dir deine Gegengabe aufgehoben – ich zähl hier schon die Tage, bis du endlich auftauchst!',
        'Deine Gegengabe wartet bei mir – abholen und kurz quittieren … ach, nur Spaß!',
        'Keine Sorge, deine Gegengabe liegt schön getrennt und ist nicht zwischen den Waren verschwunden!',
        'Hol dir endlich deine Gegengabe ab – wenn du noch länger trödelst, berechne ich Lagergebühr!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, sieh mal an! Suchst du heute Ware, oder kommst du extra wegen mir vorbei?',
        'Klick – Kiste siebenundvierzig, erledigt! So, dann schieß mal los, was gibt’s?',
        'Heute früh rollten gleich zwei volle Wagen rein – mir glüht vom Zählen schon der Daumen!',
        'Eben behauptete doch wer, drei Kisten fehlten – nachgezählt, und zack, er hatte sich selbst verzählt!',
        'He, was schleppst du denn da in der Hand? Hast du das im Lagerbuch überhaupt schon eingetragen?',
        'Mein Zähler hakt schon wieder ein bisschen – dem muss ich später dringend mal ’nen Tropfen Öl gönnen.',
        'Rate mal, wie viele Kisten heute im Lager stehen! Wenn du richtig tippst, geht der Tee auf mich!',
        'Ha, bei dem Blick willst du doch garantiert einen Gefallen – komm schon, red nicht drum herum!',
        'Lehn dich bloß nicht an den Stapel da! Gerade erst aufgetürmt – fällt der um, bist du dran!',
        'Ob viel los ist? Ach, geht schon – also raus damit, weswegen bist du hier?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Echt für mich? Na, du bist mir ja einer – besten Dank!',
        'Das muss doch wohl nicht ins Lagerbuch, oder? Perfekt, dann streich ich’s privat ein!',
        'Hey, hätte ich gar nicht gedacht – du weißt ja richtig gut, wie man Freude macht!',
        'Danke dir! Lass mich mal kurz klicken – eins! Jawoll, stimmt auf den Punkt!',
        'Oha, ein echt feines Stück – du hast ja ordentlich Geschmack!',
        'Einfach so aus dem Nichts ein Geschenk? Mal überlegen … willst du etwa was von mir?',
        'Angekommen, lieben Dank dir! Das schließ ich direkt in meine eigene Schublade ein!',
        'Hast du das selbst ausgesucht? Kein Wunder, dass es viel schicker ist als mein eigenes Zeug!',
        'Danke, danke! Wenn du nächstes Mal was im Lager suchst, darfst du ausnahmsweise vordrängeln!',
        'Stark, genau nach meinem Geschmack – das gefällt mir richtig gut!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Halt, halt – das ist doch tatsächlich genau das, wovon ich neulich sprach!',
        'He, wie hast du das denn rausgekriegt? Ich hab’s doch keinem so genau erzählt!',
        'Ha, alle Achtung! Das hatte ich bei dir wirklich nicht auf der Rechnung!',
        'Ach je … vor lauter Überraschung hab ich glatt vergessen, meinen Zähler zu drücken!',
        'Danach hab ich eine halbe Ewigkeit gesucht – beinah hätt ich das ganze Lager auf den Kopf gestellt!',
        'Tausend Dank dir! Bei der Laune zähl ich heute locker noch ’nen ganzen Wagen extra!',
        'Abgemacht, diesen Gefallen trag ich dir ins große Buch ein – und zwar ganz oben auf Seite eins!',
        'Sonst bin ich ja nie auf den Mund gefallen, aber jetzt verschlägt’s mir vor Freude echt die Sprache!',
        'Mit deinem scharfen Auge solltest du echt mal bei mir im Lager die Ware aussuchen helfen!',
        'Das kriegt das allerbeste Fach vorn im Blick – dann seh ich es jeden einzelnen Tag!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt gut verwahrt bei mir – komm sie dir schnell abholen!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festgehalten? Klick – Warenausgang sauber abgeschlossen!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Klick – Schaf Nummer zwölf im Hof! Hihi, wenn man eh vorbeiläuft, zählt man halt mit.',
        'Selbst beim Spazieren steckt der Zähler in der Tasche – ohne ab und zu zu klicken fehlt mir was.',
        'Rate mal, wie viele Fahrten die Lore heute schon hinter sich hat! Ich weiß es genau – na, tipp mal!',
        'Alles, was da auf dem Feld wächst, landet nach der Ernte eh bei mir – da stell ich mich schon mal vor.',
        'Ich hab eben nebenbei mitgezählt, wie viele Schritte du gemacht hast – willst du’s hören?',
        'Wie viele Fische wohl im Teich schwimmen? Da geb ich auf, die flitzen einfach zu wild durcheinander!',
        'Kurz Sonne tanken zählt auch als ordentliche Pause – klau mir bloß nicht mein schönes Plätzchen!',
        'Auf dem Boot drüben am Meer hab ich dreimal nachgezählt – es sind genau fünf Leute an Bord.',
        'Wer hat denn die Kisten vorm Lager so krumm und schief gestapelt? Die werden nachher neu geschichtet!',
        'Mitten beim Schlendern fiel mir glatt noch ein Posten ein – halb so wild, ich hab alles im Kopf!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet! Da schau ich lieber fix nach, ob das Lagerdach auch wirklich überall dicht hält.',
        'Mein Zähler steckt gut geschützt in der Manteltasche – wird der nass, klickt er bald nicht mehr.',
        'Klick – Pfütze Nummer fünf! Warum stehen heute eigentlich überall auf dem Hof so viele Pfützen?',
        'Bei Regen kommt kaum neue Ware rein – da nutz ich die ruhige Minute doch glatt für ’ne Runde!',
        'He, steh nicht dauernd im Lagertor rum – wenn’s reinspritzt, stell ich dir das in Rechnung!',
        'Mann, fallen die Tropfen heute dicht – die krieg selbst ich nicht mehr gezählt, ich geb auf!',
        'Keine Sorge, alle Kisten stehen erhöht – selbst wenn sich Wasser sammelt, bleibt alles knochentrocken!',
        'Der Regenmantel ist wohl ’ne Nummer zu groß – im Wind bläht er sich auf wie eine dicke Kiste!',
        'Bei Regen läuft einem kaum wer über den Weg – herrlich ruhig, da gehen die Bücher am schnellsten!',
        'Sobald der Regen aufhört, hilfst du mir mal Kisten schleppen, ja? Abgemacht – kein Drücken!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Klick – heute steht bloß ein Punkt auf meiner Liste: {item}!',
        'Das ganze Lager hab ich nach {item} abgesucht – hast du was?',
        'Hab schon durchgezählt: Heute fehlt mir nur noch {item}!',
        'Auf {item} hätt ich echt Lust – schreib ich das mal auf dein Konto?',
        'Lach nicht! Ich hab dreimal nachgerechnet – ich will {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ähm … deine Gegengabe hab ich die ganze Zeit gut für dich aufgehoben.',
        'Ich hab eine kleine Gegengabe für dich vorbereitet – komm sie dir gern holen, wenn du Zeit hast.',
        'Deine Gegengabe steht in der dritten Reihe auf der Ostseite … soll ich sie dir eben zeigen?',
        'Also, ich hätte da noch eine Gegengabe für dich … hoffentlich gefällt sie dir auch.',
        'Die Gegengabe ist schon ordentlich verpackt – du kannst jederzeit vorbeikommen und sie holen.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, hallo … suchst du gerade etwas Bestimmtes hier im Lager?',
        'Ähm, vorhin hat jemand die Kisten in Reihe fünf verschoben, aber ich hab schon alles wieder geradegerückt.',
        'Ich hab eben einmal nachgesehen – heute stehen alle Kisten ganz ordentlich an ihrem Platz.',
        'Was suchst du denn? Sag mir ruhig einfach den Namen, ich hab genau im Kopf, wo es steht.',
        'Guten Morgen … dann packen wir den Tag heute auch wieder in Ruhe an, ja?',
        'Die Kiste kam gerade erst rein … ich überleg noch, in welcher Ecke sie am besten aufgehoben ist.',
        'Tut mir leid, ich hab gar nicht geträumt – ich hab nur im Stillen die Kisten durchgezählt.',
        'Du musst gar nicht so leise sprechen, wirklich … ich bin ja ganz nah und hör dich gut.',
        'Auf der Westseite hat irgendwer ein paar Kisten umgestellt … wäre schön gewesen, kurz Bescheid zu sagen.',
        'Draußen im Hof ist heute wirklich schönes Wetter – findest du nicht auch?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, das ist wirklich für mich? Ach, vielen, vielen Dank dir!',
        'Ach … so etwas Schönes auf einmal, ich weiß gar nicht recht, wie ich dir danken soll.',
        'Ich werde ganz gut darauf aufpassen – wirklich lieben Dank dir.',
        'Gleich leg ich es in mein eigenes Fach – da bleibt es ganz sicher sauber und unversehrt.',
        'Das ist ja wunderschön … allein beim Anschauen wird mir ganz warm ums Herz.',
        'Vielen Dank … ich bekomme sonst eher selten Geschenke, das freut mich wirklich sehr.',
        'Ähm, darf ich kurz fragen … wär’s in Ordnung, wenn ich es jetzt ganz vorsichtig aufmache?',
        'Keine Sorge, ich suche ihm einen richtig sicheren Platz, versprochen.',
        'Hast du das extra für mich ausgesucht? Das war sicher viel Mühe – danke dir.',
        'Danke dir … ach je, werd ich gerade etwa rot? Entschuldige bitte.',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh … ist das nicht genau das, was ich mir die ganze Zeit gewünscht hab?!',
        'Du hast dir das tatsächlich gemerkt? Ich hab’s doch nur ein einziges Mal ganz leise erwähnt …',
        'Tausend Dank dir – ich freu mich so sehr, dass mir ganz warm in den Händen wird!',
        'Ach je, entschuldige … wenn ich mich so freue, zittern mir immer ein wenig die Hände.',
        'Das wollte ich schon so lange haben, hab mich aber nie recht getraut, es auszusprechen …',
        'Das lege ich ganz nach hinten in mein geheimstes Fach, damit es dort gut behütet ist.',
        'Ähm … mir wird grad ganz kribbelig in der Nase – nicht aus Traurigkeit, sondern vor Freude!',
        'Wie hast du nur geahnt, was ich mir wünsche? Mir fehlen gerade wirklich die Worte …',
        'Vielen lieben Dank – das ist ganz bestimmt mein allerschönstes Geschenk in diesem Jahr!',
        'Ähm … darf ich es kurz drücken? Ach, ich meine natürlich das Geschenk!',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ähm … deine Gegengabe liegt hier bei mir, hol sie dir gern ab, wenn’s passt.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du sie sicher verstaut? Dann bin ich beruhigt – geh schön vorsichtig, ja?',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oh, was für ein Zufall … ich wollte auch gerade kurz frische Luft schnappen und mich vertreten.',
        'Schau mal, die gestapelten Kisten da drüben – selbst von hier aus stehen sie schnurgerade.',
        'Oh je, da kommt ganz gemütlich ein Schaf auf mich zu … das ist doch lieb und stößt nicht, oder?',
        'Der Hof draußen ist wirklich riesig, viel größer als das Lager … noch etwas ungewohnt für mich.',
        'Das Rumpeln der Lore höre ich sogar drinnen im Lager immer ganz deutlich.',
        'Das Meer ist so endlos weit … bei Dingen, die man nicht zählen kann, werd ich immer etwas nervös.',
        'Gehst du auch gerade spazieren? Wenn ich dir nicht zu langsam bin, wollen wir ein Stück zusammen gehen?',
        'Nanu, der Stein hier am Weg liegt etwas anders als gestern … hat den wohl jemand verschoben?',
        'Die Sonne brennt draußen ganz schön – ich bleib lieber noch ein Weilchen hier im kühlen Schatten.',
        'Am Teich ist es so herrlich ruhig, und die Brise tut richtig gut – solche Plätze mag ich sehr.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet wohl, aber alle Kisten stehen sicher drinnen – da passiert zum Glück gar nichts.',
        'Mein Regenmantel ist wohl etwas zu weit geraten – die Ärmel rutschen mir ständig über die Hände.',
        'Der Regen rauscht ganz schön laut … kannst du mich überhaupt gut verstehen, wenn ich so leise rede?',
        'Keine Sorge, die Kisten vorm Tor hab ich längst reingeholt – die haben keinen Tropfen abbekommen.',
        'Um Pfützen mach ich lieber einen Bogen … wenn nasse Schuhe quietschen, ist mir das immer etwas peinlich.',
        'Bei Regen ist kaum jemand draußen und alles so friedlich … du glaubst es vielleicht nicht, aber ich mag das.',
        'Oh, du hast gar keinen Regenmantel an! Werd bloß nicht nass – soll ich dir schnell einen von drinnen holen?',
        'Am Dachrand vom Lager tropft es an einer Stelle leise durch – das hab ich mir schon notiert.',
        'Wie die Tropfen sacht auf meinen Mantel klopfen, klingt es fast, als würde jemand leise anklopfen.',
        'Bis der Regen nachlässt, bleib ich noch kurz hier unterm Dach – stell dich doch ruhig dazu.',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ähm, tut mir leid … aber heute hätt ich irgendwie gern {item}.',
        'Eigentlich wünsche ich mir schon länger {item} … darf ich’s dir verraten?',
        'Hätte ich {item}, würd ich’s ganz sicher ins hinterste Fach legen.',
        'Bitte überhaupt keine Eile – wenn du mal {item} findest, reicht das völlig.',
        'Ich sag’s nur ganz leise: {item} … hast du mich gehört?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist fertig! Komm schnell rüber und rate mal, was ich dir ausgesucht hab!',
        'Hol dir doch schnell deine Gegengabe – ich will unbedingt dein Gesicht beim Auspacken sehen!',
        'Deine Gegengabe steht im dritten Regal – stoß bloß nicht die Glasflaschen daneben um, ja?',
        'Schau mal, ich hab’s mir extra dick im Heft markiert: Deine Gegengabe wartet noch auf dich!',
        'Hier wartet deine Gegengabe schon – sag mir unbedingt Bescheid, ob sie dir gefällt!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, da bist du ja! Guck schnell, guck schnell – die Flasche hier hat plötzlich die Farbe gewechselt!',
        'Sag mal, warum kriechen nach dem Regen eigentlich alle Regenwürmer raus? Darüber grüble ich schon den ganzen Morgen!',
        'Warte, warte, lass mich das eben noch aufschreiben … so, fertig – los, erzähl, was gibt’s?',
        'Die dritte Versuchsreihe ist schon wieder schiefgegangen – aber rate mal, wie wahnsinnig spannend!',
        'Schnupper … du riechst ja total frisch! Ist das etwa eine brandneue Pflanze vom Feld?',
        'Psst – fass bloß das Glas da nicht an, da drin setzt sich gerade alles so schön ab!',
        'Heute Nacht hab ich sogar im Traum weitergetüftelt – und kaum war ich wach, musste alles sofort ins Heft!',
        'Schau mal schnell mit drauf: Findest du, die Farbe hier ist eher blau oder doch violett?',
        'Ach herrje, mein Notizbuch ist schon wieder bis zur letzten Seite voll – ich brauch nachher dringend ein neues!',
        'Ist in letzter Zeit irgendwas Seltsames auf dem Hof passiert? Los, erzähl mir alles!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Boah, echt für mich?! Was ist denn da drin, was ist da drin?',
        'Wie faszinierend! Wie stellt man denn so etwas überhaupt her – weißt du das zufällig?',
        'Tausend Dank dir! Darf ich’s mir kurz ins Heft zeichnen – nur mit einer winzigen Notiz dazu?',
        'Oh, ist das hübsch! Wie kriegt man bloß so einen genialen Farbton gemischt?',
        'Ach Mensch, wie bist du denn ausgerechnet darauf gekommen? Was für eine tolle Überraschung!',
        'Vielen lieben Dank! Das stell ich direkt neben mein Notizbuch, damit ich’s immer im Blick hab!',
        'Lass mich mal ganz nah dran schnuppern … mhm, riecht das gut! Danke dir!',
        'Warte kurz, ich räum eben ein Plätzchen frei – mein ganzer Tisch steht voller Fläschchen und Gläser!',
        'Ach, ich freu mich ja so riesig! Schaust du bald mal wieder bei mir vorbei?',
        'Danke dir! Ich lauf gleich ans Fenster und guck mal, wie es im Sonnenlicht schimmert!',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wahnsinn! Das ist es, das ist es wirklich! Wo hast du das bloß aufgetrieben?!',
        'Das hab ich schon zigmal ins Heft gezeichnet – schau mal, schau mal, genau auf dieser Seite!',
        'Warte, lass mich erst mal tief durchatmen … nee, vergiss es, ich kann einfach nicht stillhalten!',
        'Woher wusstest du bloß, dass ich das wollte? Hab ich das etwa im Schlaf ausgeplaudert?!',
        'Genial, einfach genial – ich muss sofort jedes einzelne Detail aufschreiben, solange alles frisch ist!',
        'Das bekommt den Ehrenplatz mitten auf meinem Labortisch – mein absoluter Schatz Nummer eins!',
        'Danach hab ich ewig und drei Tage gesucht – ich hätte nie gedacht, es mal in echt zu sehen!',
        'Tausend Dank dir! Heute lass ich alle anderen Versuche liegen und erforsche nur noch das hier!',
        'Oh Mann, mein Herz klopft wie verrückt … darf ich dieses Gefühl auch gleich ins Heft schreiben?',
        'Gib’s zu, du hast doch heimlich in mein Heft gespickt! Nicht?! Dann bist du ja echt unglaublich!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe hab ich hier versteckt – komm schnell rüber und hol sie dir!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du schon reingeschaut? Los, verrat mir endlich, ob sie dir gefällt!',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Spazierengehen ist doch pure Feldforschung! Schau mal die Ameise da – sie schleppt was Größeres als sich selbst!',
        'Sag mal, warum ziehen sich auf dem Teich immer diese Ringe? Sind das die Fische oder der Wind?',
        'Eben hab ich unterwegs ein paar spannende Blätter gesammelt – die press ich nachher direkt ins Heft!',
        'Warum fressen eigentlich alle Schafe immer in genau dieselbe Richtung? Hast du ’ne Ahnung?',
        'In den Steinen auf der Lore steckt bestimmt irgendwas Seltenes, das ich noch nie gesehen hab!',
        'Eben schimmerte das Meer noch blau, und jetzt plötzlich grün – wie faszinierend, das schreib ich auf!',
        'Boah, diese Blume hab ich noch nie gesehen … ach, hoppla, doch – bloß aus ’nem anderen Winkel!',
        'Guck mal runter auf deinen Schatten – der ist schon ein riesiges Stück kürzer als heute früh!',
        'Ich hab eben mal ganz genau hingehört: Hier im Hof klingen mindestens sieben Geräusche gleichzeitig!',
        'Psst, bloß nicht bewegen! Auf deiner Schulter sitzt gerade ein winziger Käfer, den ich gar nicht kenne!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet, es regnet! Überall kommen Regenwürmer raus – ich zähl mal genau, wie viele es sind!',
        'Schau mal, wie die Tropfen in der Pfütze Ringe in Ringen ziehen – sieht das nicht traumhaft aus?!',
        'Mein Heft steckt sicher unterm Regenmantel, aber mir kribbelt’s so in den Fingern – ich will mitschreiben!',
        'Wonach schmeckt eigentlich Regenwasser? Hm … irgendwie nach gar nichts! Gleich notieren!',
        'Guck mal das Blatt da an – warum perlen die Tropfen darauf bloß so kugelrund ab? Wie spannend!',
        'Unterm Regenmantel wird’s ganz schön stickig, aber ohne würde mein Heft nass – da muss ich wohl durch!',
        'Kaum regnet’s, kriechen überall Schnecken hervor – wohin die wohl mit ihren Häuschen unterwegs sind?',
        'Ich hab eben ein kleines Fläschchen Regenwasser aufgefangen – drinnen untersuche ich gleich, was drin ist!',
        'Wie viele Sekunden lagen eben zwischen Blitz und Donner? Ich zähl im Kopf fleißig mit!',
        'Meinst du, nach dem Regen kommt ein Regenbogen raus? Ich würd zu gern mal messen, wie breit der ist!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich will {item} unbedingt mal genau erforschen – am liebsten heute!',
        'Im Heft hab ich {item} längst gezeichnet, aber noch nie in echt gesehen!',
        'Wie sich {item} wohl in der Hand anfühlt? Ich bin ja so neugierig!',
        'Mit {item} wäre mein Labortisch heute einfach perfekt!',
        'Oh, warte mal, mir kam grad ein Geistesblitz: Heute will ich {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hm? Ach ja, deine Gegengabe – die liegt gleich neben meinem Notizbuch, komm sie dir ruhig abholen.',
        'Deine Gegengabe steht längst bereit … warte mal, ich hab mich im Tag doch hoffentlich nicht geirrt?',
        'Ich hab eine Gegengabe für dich hier – eben noch mal nachgesehen, die gehört eindeutig dir.',
        'Wo hab ich die Gegengabe bloß hingelegt … ach, direkt hier neben mir! Komm ruhig her.',
        'Ich hab dir eine kleine Gegengabe zurechtgelegt – denk gern dran, wenn du mal vorbeikommst.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hm … ach, du bist es! Entschuldige, ich steckte gerade mitten in einem Gedankengang.',
        'Du meinst, das sei Zufall? Seltsam nur – warum kommt dann beim dritten Mal genau dasselbe heraus?',
        'Heh, warte mal kurz – an dieser Zahlenreihe scheint mir irgendetwas nicht ganz zu stimmen.',
        'Schau mal durch die Lupe: Die Adern in diesem Blatt verzweigen sich tatsächlich – siehst du’s?',
        'Meinen Schluss von gestern hab ich eben selbst widerlegt – heh, zum Glück hab ich noch mal weitergedacht.',
        'Hm? Was sagtest du eben noch? Heh … tut mir leid, ich war schon wieder in Gedanken.',
        'Über dieses seltsame Rätsel brüte ich schon drei Tage, und noch immer fehlt mir der rote Faden.',
        'Gibt’s dafür auch einen Beleg? Wenn wir’s nicht sicher wissen, prüfen wir lieber noch mal nach.',
        'Das ganze dicke Notizbuch ist bis zur letzten Seite voll, und trotzdem bleibt die Hälfte der Fragen offen.',
        'Setz dich doch … ach, ich meine, da drüben steht ein freier Stuhl, bleib nicht einfach stehen.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hm? Das ist wirklich für mich? Ach, vielen Dank dir!',
        'Heh, über meinen Notizen hätt ich’s beinah gar nicht bemerkt – wirklich lieben Dank!',
        'Lass mich das mal aus der Nähe betrachten … hm, das ist tatsächlich ausgesprochen gelungen.',
        'Danke dir! Gib mir einen kurzen Moment, ich leg erst das Notizbuch sicher zur Seite.',
        'Wie bist du bloß auf genau dieses Geschenk gekommen? Ach, genug gebohrt – vielen Dank!',
        'Wie fein das gearbeitet ist – das seh ich mir später unbedingt noch mal unter der Lupe an.',
        'Herzlichen Dank dir – ich war vorhin völlig in Gedanken, verzeih bitte meine Unaufmerksamkeit.',
        'Dann nehm ich es gern an … heh, ganz ehrlich, ich freu mich wirklich sehr darüber.',
        'So etwas kann ich im Alltag richtig gut gebrauchen – wirklich vielen Dank!',
        'Du hast tatsächlich an mich gedacht? … Ich meine natürlich, danke für die liebe Aufmerksamkeit.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nanu, ist das nicht tatsächlich genau das Stück, das ich neulich erwähnt hab?!',
        'Moment, lass mich noch mal ganz genau hinsehen … heh, kein Zweifel, das ist es wirklich!',
        'Heh, hehe … verzeih bitte, vor lauter Freude musste ich einfach loslachen.',
        'Eigentlich hatte ich vor, mich nach dieser Versuchsreihe selbst auf die Suche danach zu machen.',
        'Seltsam, woher wusstest du das bloß? Ich hab’s mir doch nur still im Notizbuch vermerkt!',
        'Was für eine Überraschung … lass mich kurz durchatmen und meine Gedanken wieder ordnen.',
        'Darauf hab ich schon so viele Tage gehofft – wirklich tausend Dank dir!',
        'Die ganzen Rätsel von heute dürfen ruhig erst mal warten – ich hab grad eh keinen Kopf für anderes.',
        'Ach je, vor lauter Freude fällt mir gar kein ordentlicher Dank ein … wirklich, vielen Dank!',
        'Hm, ich danke dir von Herzen – das werde ich ganz bestimmt gut aufbewahren.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt gleich neben meinem Notizbuch – schau ruhig vorbei, wenn du Zeit hast.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du sie gut verstaut? Heh, dann bin ich beruhigt.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tja, eigentlich wollte ich bloß spazieren gehen, aber der Kopf grübelt unterwegs doch weiter.',
        'Seltsam, das Schaf dort legt sich immer genau an denselben Fleck – das kann doch kaum Zufall sein?',
        'Hör mal auf die Abstände zwischen den Wellen … heh, entschuldige, ich zähle schon wieder mit.',
        'Woran mich die Wolke dort erinnert? Für mich sieht sie glatt aus wie ein ungelöstes Rätsel.',
        'Die Spuren der Lore wirken heute tiefer als gestern – das muss ich später mal genau nachmessen.',
        'Um wie viel Grad sich der Teich wohl zwischen früh und abends unterscheidet? Das hab ich noch nie gemessen.',
        'Nanu, wie lange steh ich denn hier schon herum? … Ach, tatsächlich schon so lange?',
        'Die Blätter an der Pflanze am Feldrand stehen wohl paarweise gegenüber – da schau ich nachher genauer hin.',
        'Stimmt schon, ein kurzer Spaziergang bringt die Gedanken wirklich in Schwung – das hab ich oft gemerkt.',
        'Geh du ruhig links und ich rechts … heh, hat keinen tieferen Grund, es passt nur gerade so.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Nanu, es regnet ja … vor lauter Grübeln hab ich das eben gar nicht mitbekommen.',
        'An den Regenmantel musste mich vorhin erst jemand erinnern – heh, zum Glück hab ich drauf gehört.',
        'Manche Tropfen klingen hell, andere ganz dumpf – warum eigentlich? Recht faszinierend.',
        'Das Heft steckt unterm Mantel, da lässt sich schlecht schreiben – ich merk’s mir wohl erst mal im Kopf.',
        'An der Form der Pfützen sieht man’s sofort: Ganz eben ist unser Hofboden wohl doch nicht.',
        'Du meinst, es regnet bis abends – wegen der dichten Wolken? Hm, das klingt durchaus einleuchtend.',
        'Bei Regen beschlägt mir dauernd die Lupe – für genaue Beobachtungen ist das echt etwas unpraktisch.',
        'Hm, ich steh mitten in einer Pfütze? Heh, kein Wunder, dass meine Sohlen eben so kühl wurden!',
        'Wenn’s draußen so gleichmäßig rauscht, kann man viel ruhiger nachdenken – mir geht’s jedenfalls so.',
        'Sobald der Regen nachlässt, schau ich am Feld vorbei – mal sehen, was aus der feuchten Erde kriecht.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Wie ich’s auch drehe, heute wünsch ich mir wohl am meisten {item}.',
        'Hm … ich denke die ganze Zeit an {item}, schon den ganzen Weg.',
        'Im Heft steht {item} – und dahinter gleich drei dicke Fragezeichen.',
        'Mit {item} ließe sich mein aktuelles Rätsel vielleicht endlich lösen.',
        'Heh, fast etwas peinlich, aber heute geht mir nur {item} durch den Kopf.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, du läufst ja glatt dran vorbei! Willst du das Paket mit deinem Namen etwa nicht?',
        'Das Paket mit der blauen Schnur heb ich schon ewig für dich auf – komm es endlich holen!',
        'Hast du die Hände frei? Hier, deine Gegengabe – erst wenn du sie sicher hältst, lass ich los!',
        'Welche Farbe du neulich erwähnt hast, weiß ich natürlich noch – pack aus, dann siehst du’s!',
        'Deine Gegengabe wartet schon hier – erst wenn du sie hast, kümmer ich mich wieder um die Kunden!',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Dich erkenn ich doch schon am Schritt – du bleibst jedes Mal an der Schwelle hängen!',
        'Hand her! Den Knoten hab ich dir doch schon beigebracht … na schön, einmal zeig ich ihn dir noch!',
        'Das blaue Etikett gehört nach außen, damit’s beim Tragen gleich auffällt – hier, hab’s dir schon gedreht!',
        'Der Stuhl da ist doch frei – setz dich endlich, vom bloßen Zugucken tun mir schon die Beine weh!',
        'Letztes Mal hast du ja winzig gekritzelt – bloß gut, dass ich deine Schrift im Schlaf erkenne!',
        'Wie hast du bloß so nasse Sohlen gekriegt?! Wisch sie am Lappen ab, sonst rutschst du noch aus!',
        'Immer langsam, die Ecke kratzt doch! Ich falte sie dir eben nach innen … so, jetzt kannst du’s nehmen!',
        'Pah, ich hab überhaupt nicht gespickt! Der Umschlag ging halb auf, da hab ich ihn bloß zugedrückt!',
        'Deinen Knoten hab ich mal ausprobiert, hält tatsächlich ganz gut … aber das lob ich nur dies eine Mal!',
        'Wieder da? Der frische Tee war noch brühend heiß, da hab ich dir halt schon mal ’ne Tasse abgekühlt.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Empfängerin Kiri? … Ach, das bin ja ich! Hab’s ganz automatisch abgelesen – danke dir!',
        'Du reichst mir das einfach so rüber – ich dachte fast, es geht in den Versand! Warte, lass es mich ordentlich nehmen!',
        'Auf dem Tresen tatscht das doch gleich jeder an – dafür ist’s mir viel zu schade, gib schon her!',
        'Ja, ja, ich nehm’s ja schon! He, renn nicht so los – ich hab mich noch gar nicht bedankt!',
        'Machst du etwa extra den Umweg, bloß um mir das zu bringen? Komm rein und trink erst mal was!',
        'Hm, dein Geschmack geht wohl so gerade durch … na gut, ist echt hübsch, ich nehm’s mit heim!',
        'He, wer behauptet denn, ich möcht es nicht?! Der Tisch war frisch gewischt, der muss doch erst trocknen!',
        'Hast du das selbst ausgesucht? Kein Wunder, dass es viel netter wirkt als die Lagerware – mag ich!',
        'Na und, wenn ich’s in die Schublade lege?! Da kommen eben nur meine ganz privaten Sachen rein!',
        'So, gut verstaut! Was grinst du denn so albern … na schön, ich freu mich ja auch ein bisschen!',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh, das ist es! … Hab ich etwa so laut gerufen? Na und, ich such das schon seit Tagen!',
        'Ich hab’s doch nur ein einziges Mal über den Tresen gemurmelt – selbst das hast du dir gemerkt?!',
        'Gib schon her, warum hältst du’s denn so hoch?! Die, die’s will, steht doch direkt vor dir!',
        'Das Fach in meiner Schublade war längst reserviert … ja, ja, erwischt, ich wünsch es mir schon ewig!',
        'Eigentlich wollt ich ganz gelassen Danke sagen – und jetzt halt ich vor lauter Freude glatt das Etikett falsch rum!',
        'Frag doch nicht noch so blöd! Siehst du nicht, wie ich grinse – offensichtlicher geht’s wohl kaum!',
        'Wo hast du das bloß her? War der Weg beschwerlich? Los, setz dich näher und erzähl mir alles!',
        'Den Wunschzettel kann ich endlich abhaken – und auf die Rückseite schreib ich mir deinen Namen!',
        'Pah, das tausch ich gegen nichts auf der Welt! Du hast’s doch extra für mich besorgt, na klar!',
        'Ja, genau das hab ich mir am allermeisten gewünscht! Danke dir … und das sag ich gern noch mal!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt schon für dich bereit – hol sie schnell ab, sonst denk ich dauernd dran!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Das Schnurende liegt außen, einmal ziehen und es geht auf – sag mir später, ob’s dir gefällt!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich schnapp doch nur kurz Sonne … von wegen faulenzen, alle Pakete sind längst verschnürt!',
        'Der Knoten am Stalltor war ja gruselig schief – konnte ich nicht mit ansehen, hab ihn eben neu gebunden.',
        'Die Plane auf der Lore hängt schon wieder halb daneben … echt, man muss alles selbst machen, ich geh ja schon!',
        'Bei dem Seewind steht dir glatt der Kragen ab! Halt mal still, ich klapp ihn dir eben ordentlich um!',
        'Wenn du spazieren willst, dann spazier doch – warum trottest du dauernd hinter mir her? … Na gut, gehen wir halt zusammen!',
        'Keine Ahnung, wessen Blumen da blühen – der Wind weht den Duft jedenfalls bis vor an meinen Schalter!',
        'Auf dem großen Stein am Teich sitzt man am allerbesten – erzähl mir bloß nicht, du kennst den noch nicht!',
        'Pah, ich hab überhaupt nicht auf dich gewartet – ich bin bloß ganz zufällig hier vorbeigekommen!',
        'Ich hab zufällig noch ein Bonbon in der Tasche, das allerletzte … na los, hast Glück gehabt, nimm schon!',
        'Wie krumm und schief die Etiketten auf den neuen Kisten kleben – da krieg ich ja die Krise!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Die Ware ist längst bombensicher abgedeckt, bevor ich raus bin – mach dir mal nicht umsonst ’nen Kopf!',
        'Ach, meine Kapuze hängt schief?! … Echt jetzt, warum sagst du mir das denn nicht gleich?!',
        'Sieh dich an, schon wieder ohne Regenmantel unterwegs! Na los, rück dichter zu mir her!',
        'Bei Regen zieht sich jede Lieferung hin, und gleich drängeln die Kunden – ich leg mir schon mal gute Worte zurecht.',
        'Überall Pfützen heute – tritt einfach genau in meine Spuren und mach dir bloß nicht die Schuhe nass!',
        'Wenn ich hör, wie der Regen auf die Pakete trommelt, zieht sich mir gleich alles zusammen!',
        'Mein Mantel sitzt mit Doppelknoten, da reißt kein Sturm dran! Hast du deinen überhaupt richtig zu?',
        'Der Regen klingt ja eigentlich ganz gemütlich … pah, heißt noch lange nicht, dass ich länger bleiben will!',
        'Drinnen ziehst du als Allererstes trockene Schuhe an, verstanden?! Wehe, du holst dir ’nen Schnupfen!',
        'Nach dem Regen ’nen heißen Tee am Schalter? … Na, wir gehen ja eh in dieselbe Richtung!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pah, als ob ich an {item} denken würde … na gut, ein kleines bisschen!',
        'Auf meinem Zettel steht {item} … he, bloß nicht laut vorlesen!',
        'Das Fach in meiner Schublade ist noch frei – extra für {item}!',
        'Wer mir {item} bringt, kriegt seine Pakete extra hübsch verschnürt!',
        'Was ich will? Na, {item} … und das sag ich nur ein einziges Mal!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Schau vor dem Gehen noch kurz bei mir vorbei, ja? Die versprochene Gegengabe liegt schon bereit.',
        'Deine Gegengabe hab ich sorgfältig versiegelt – vorn im Feld steht schon dein Name drauf.',
        'Deine Gegengabe liegt sicher unterm Tresen – komm gern rüber, ich möchte sie dir persönlich geben.',
        'Seit deinem letzten Geschenk hab ich fest an diese Gegengabe für dich gedacht.',
        'Deine Gegengabe wartet schon auf dich – komm einfach, wann immer es dir passt, ich hab Zeit.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Schön, dass du da bist. Setz dich doch – den Stuhl hier neben mir hab ich dir freigehalten.',
        'Nur keine Eile, erzähl ganz in Ruhe – die Auftragsmappe lass ich so lange einfach offen.',
        'Heute früh plauderte eine ältere Dame eine halbe Stunde mit mir und wollte am Ende nur einen Beutel Salz – wie reizend.',
        'Sieht ganz so aus, als gäbe es heute Nachmittag Regen – ich zieh nachher lieber noch mal die Planen straff.',
        'Auf diesem Zettel ist die Tinte leider verlaufen – da frag ich beim Kunden wohl lieber noch einmal in Ruhe nach.',
        'Die Sendung von gestern ist überall pünktlich angekommen – da fällt mir wirklich ein Stein vom Herzen.',
        'Mhm, sprich ruhig weiter – ich höre dir ganz aufmerksam zu.',
        'Vorhin fragte ein Kind nach seinem Paket; es war noch unterwegs, also hab ich einfach ein Stück mit ihm gewartet.',
        'Du bist heute etwas stiller als sonst – war die Arbeit wohl ziemlich anstrengend?',
        'Das Siegelwachs für die Briefe ist gerade ausgegangen – heute Nachmittag muss ich unbedingt neues besorgen.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Das ist wirklich für mich? Wie lieb von dir – ich leg eben noch die Auftragsmappe beiseite.',
        'Ich dachte ja, du wolltest etwas bestellen – was für eine schöne Überraschung, vielen Dank!',
        'Dann nehme ich es sehr gern an – wirklich herzlichen Dank dir.',
        'Vielen Dank dir! Zuhause stell ich es gleich aufs Fensterbrett, dann sehe ich es jeden Tag.',
        'Wie sorgfältig du das eingepackt hast – genauso behutsam werde ich es später auch öffnen.',
        'Danke, dass du dir extra den Weg gemacht hast – setz dich doch erst noch kurz zum Verschnaufen.',
        'Lieben Dank dir … heute Abend auf dem Heimweg werd ich wohl die ganze Zeit vor mich hinlächeln.',
        'Das trifft genau meinen Geschmack – wie schön, dass du so an mich gedacht hast.',
        'Das hast du bestimmt selbst für mich ausgesucht, oder? Man sieht es sofort – es gefällt mir sehr.',
        'Vielen Dank dir – ich werde bestimmt nie vergessen, von wem dieses Geschenk kommt.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Das … wie hast du bloß ausgerechnet das gefunden? Damit hätte ich wirklich nie gerechnet.',
        'Ach je, vor lauter Freude hab ich glatt vergessen, was ich eben noch sagen wollte.',
        'Ja, genau das ist es … danach hab ich mich im Stillen schon so lange gesehnt.',
        'Verzeih bitte – mir ist gerade so warm ums Herz, dass mir glatt die Worte fehlen.',
        'Ich hab’s doch nur ein einziges Mal nebenbei erwähnt – wie schön, dass du es dir gemerkt hast.',
        'Als Kind bekam ich oft nicht, worauf ich gehofft hatte – diesmal hat das Warten sich wohl gelohnt.',
        'Vielen Dank dir … mir geht so viel durch den Kopf, und doch bleibt vor allem dieses eine Danke.',
        'Lass es mich noch einen Moment ganz in Ruhe betrachten, ja? Es macht mich wirklich glücklich.',
        'Ich muss mich wohl kurz hinsetzen und durchatmen … setz dich doch bitte auch zu mir.',
        'Nach so einem lieben Geschenk geh ich heute selbst die Aufträge noch ein Stück bedächtiger an.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist sorgfältig versiegelt – komm einfach vorbei, wann es dir passt.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Schön, jetzt liegt sie sicher in deinen Händen – da bin ich ganz beruhigt.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ausnahmsweise hab ich die Auftragsmappe mal am Schalter gelassen – mit freien Händen läuft sich’s leicht.',
        'Beim Spazieren sollte man ohnehin nicht hetzen – wenn du etwas erzählen möchtest, hab ich alle Zeit.',
        'Jedes Mal, wenn die Lore gemächlich vorbeirollt, fällt mir von selbst ein, was noch raus muss.',
        'Schau mal draußen auf dem Meer, das Boot dort – das kehrt bestimmt gerade von einer Lieferung zurück.',
        'Eben blökte mich ein kleines Schaf freundlich an – da bin ich stehen geblieben, bis es ausgeredet hatte.',
        'Von all den Wegen hier im Hof nutzen die Lieferwagen wohl genau diesen hier am häufigsten.',
        'Was für ein herrlich klarer Himmel – heute kommen die Sendungen endlich mal ohne schwere Planen aus.',
        'Du hast sicher alle Hände voll zu tun, oder? Vergiss bei all der Arbeit bitte nicht deine Pausen.',
        'Am Lager werden schon wieder große Kisten rausgetragen – heute Nachmittag haben wir wohl gut zu tun.',
        'Am Teich ist es so friedlich still – genau der richtige Ort, um Gedanken ganz zu Ende zu fassen.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet wohl, aber keine Sorge – vorm Rausgehen hab ich alle Planen zweimal sorgfältig geprüft.',
        'Ach, dein Kragen sitzt ein wenig locker – halt kurz still, ich knöpf ihn dir eben zu.',
        'Bei Regen dauern Lieferungen etwas länger – deshalb geb ich den Kunden immer schon vorab Bescheid.',
        'Nur keine Eile, die Steine sind glatt heute – wir gehen ganz langsam, ich begleite dich.',
        'Wenn die Wagen durch die Pfützen fahren, spritzt es leicht – lass uns lieber etwas weiter innen gehen.',
        'Der Regen rauscht ziemlich laut – falls ich etwas überhöre, sag es mir bitte einfach noch einmal.',
        'So fein und gleichmäßig, wie es regnet, hält das wohl mindestens bis zum Abend an.',
        'Bei Regen kommen weniger Leute vorbei – eine gute Gelegenheit, am Schalter wieder Siegelwachs aufzufüllen.',
        'Sind deine Schuhe nass geworden? Hinter dem Schalter liegt ein trockenes Tuch, nimm es dir später gern.',
        'Im Regen ist der Hof so wunderbar still – ich mag es sehr, dir dabei ganz in Ruhe zuzuhören.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Eines wollt ich dir schon lang mal ganz aussprechen: Ich wünsch mir {item}.',
        'Nur keine Eile – wenn du irgendwann Zeit hast, könntest du mir {item} mitbringen?',
        'Ehrlich gesagt hoffe ich im Stillen schon seit einigen Tagen auf {item}.',
        '… {item}. Verzeih bitte, ich hab wohl einfach laut vor mich hingedacht.',
        'Wenn mir heute {item} begegnen würde, wäre das wirklich ein schöner Tag.',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hier kommt deine Gegengabe! Kostet nicht eine Münze – ganz ehrlich, greif ruhig zu!',
        'Hey, deine Gegengabe hab ich extra für dich aufgehoben – komm rüber und zier dich nicht!',
        'Deine Gegengabe steht ganz oben im Regal – an dem Fach steht „unverkäuflich“, nur für dich!',
        'Komm, komm, hol dir deine Gegengabe! Bei dem Geschäft zahl ich ausnahmsweise mal drauf, haha!',
        'Schau mal, die Gegengabe hab ich dir extra aus dem Norden mitgebracht – nimm sie und guck rein!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du ja! Was möchtest du dir heute anschauen? Bei mir gibt’s Klartext und null Fantasiepreise!',
        'Hast du das hier im Auge? Kriegst du glatt zum Einkaufspreis – aber pssst, sag’s keinem weiter!',
        'Eben wollte mir doch einer Kupfer als Silber andrehen – ha, hält der mich etwa für blind?!',
        'Drei ganze Tage war ich auf Achse – meine Schuhsohlen sind schon fast bis auf die Socken durch!',
        'Oha, bei dem Funkeln in deinen Augen hast du bestimmt was Schönes entdeckt – raus damit!',
        'Im Norden hat es dies Jahr wie aus Eimern geschüttet – etliche gefragte Waren sind gleich teurer geworden.',
        'Lust zu feilschen? Na wunderbar! Dann nenn mir mal ’nen ehrlichen Preis, ich hör zu!',
        'He, lauf nicht gleich weiter! Setz dich kurz her zum Plaudern, ich ruh mir grad eh die Füße aus!',
        'Fühl mal den Stoff hier an – echte Spitzenqualität, da schwatze ich dir garantiert keinen Mist auf!',
        'Heute hab ich früh aufgemacht und schon drei glatte Geschäfte unter Dach und Fach gebracht!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oha, echt für mich? Haha, dann muss ich bei dem Geschäft wohl kein Wechselgeld rausgeben, was?',
        'Tausend Dank! Genau diese herrlich unkomplizierte Art mag ich an dir so!',
        'Mensch, ist das ein Prachtstück! Das bring ich im Leben nicht übers Herz, ins Regal zu stellen!',
        'Wow, das sieht ja noch schicker aus als meine eigene Auslage – wirklich lieben Dank dir!',
        'Na, da greif ich doch mit Freude zu! Beim nächsten Einkauf runde ich dir ordentlich ab, versprochen!',
        'Danke dir! Genau das hat mir noch gefehlt – wie hast du das bloß so punktgenau erraten?',
        'Haha, einfach so aus heiterem Himmel ein Geschenk? Das prüf ich erst mal auf Echtheit!',
        'Abgemacht, das bewahre ich wie ’nen Schatz auf – für kein Geld der Welt steht das zum Verkauf!',
        'Danke, danke! Allein für dieses Geschenk hat sich die ganze weite Reise schon gelohnt!',
        'Du hast ja ein sagenhaftes Auge für gute Ware – komm doch mal mit mir auf Einkaufstour!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wahnsinn! Das ist es, das ist es wirklich! Wo hast du das bloß aufgetrieben?!',
        'Drei ganze Orte hab ich danach abgeklappert ohne Erfolg – und du zauberst es einfach her!',
        'Alle Achtung – du hast beim Aufstöbern ja glatt noch ’nen besseren Riecher als ich!',
        'Warte, lass mich mal genau prüfen … hundertprozentig echt! Da gibt’s keinen Zweifel!',
        'Dieses Schmuckstück verkaufe ich für kein Gold der Welt – nicht mal einem König!',
        'Hahaha, einfach herrlich – heute mach ich den Stand glatt früher zu, Schluss mit Verkaufen!',
        'Ach du meine Güte, so viel bin ich schon rumgekommen, aber da hast du mir echt die Sprache verschlagen!',
        'Ich hab’s doch bloß mal nebenbei gemurmelt und selbst fast vergessen – und du hast’s dir gemerkt!',
        'Großartig! Ab heute zähl ich, Selin, dich felsenfest zu meinen allerbesten Freunden!',
        'Tausend Dank dir! Das wickle ich dick und sicher ein, damit unterwegs bloß keine Macke drankommt!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt hier für dich bereit – komm schnell rüber und hol sie ab!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gut festhalten! Kostet wirklich gar nichts, da kannst du ganz unbesorgt sein!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Am Stand ist gerade kurz Ruhe – da dreh ich mal ’ne Runde und horche nach den Preisen!',
        'Was auf eurem Gut hier alles entsteht, bringt in der Stadt garantiert erstklassige Preise!',
        'Die Wolle glänzt dies Jahr ja prächtig – das seh ich schon im Vorbeigehen auf den ersten Blick!',
        'Mal sehen, was das Schiff da drüben am Kai für Schätze geladen hat – ich flitz gleich mal gucken!',
        'Was da auf der Lore rollt, bringt im Norden glatt das Doppelte – ganz ehrlich, ohne Übertreibung!',
        'He, schleich nicht bloß hinter mir her – wenn du was kaufen willst, sag’s doch einfach frei heraus!',
        'Ich bin schon durch zig Gegenden gezogen, aber was Auswahl angeht, spielt euer Gut ganz vorn mit!',
        'Eben wollte mich doch so ein Schlaumeier kräftig runterhandeln – ha, nicht mit mir!',
        'Auf dem Rückweg nehm ich die Route über Osten – da soll’s gerade mächtig an gutem Material fehlen!',
        'Bei dem tollen Sonnenschein lüfte ich meine Ware schön durch – da strahlt alles gleich noch besser!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet wohl, aber meine Wachsplane sitzt bombenfest – keine einzige Ware wird nass!',
        'Bei Regen läuft der Verkauf etwas gemächlicher – perfekter Anlass, endlich mal kurz durchzuschnaufen!',
        'Den Regenmantel hab ich mir im Süden eingetauscht – echte Spitzenware, da kommt kein Tropfen durch!',
        'Auf den matschigen Wegen kommt man bei Regen kaum voran – dann zieh ich halt zwei Tage später los!',
        'Ohne Regenmantel unterwegs? Ich hab noch welche da, kriegst ’nen guten Preis … haha, nur Spaß!',
        'Kaum fällt so viel Regen, klettern bei manchen Waren sofort die Preise – das hab ich genau im Blick!',
        'He, trampel bloß nicht durch die Pfützen – mit nassen Schuhen kommt man auf Reisen nicht weit!',
        'Wer selbst im strömenden Regen vorbeischaut, meint’s ernst – da mach ich garantiert den fairsten Preis!',
        'In all den Handelsjahren bin ich bestimmt mehr Meilen im Regen marschiert als bei Sonnenschein!',
        'Sobald’s aufklart, hol ich meine brandneuen Schätze raus – und du darfst als Allererstes wählen!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Kommt ran, schaut vorbei! Gute Ware wartet nicht – wer zu spät kommt, geht leer aus!',
          'Nicht bloß vorbeischlendern und gucken! Fasst ruhig an, dann merkt ihr sofort, wie echt die Qualität ist!',
          'Hey – du da drüben! Ja, genau dich mein ich – komm mal rüber und schau dich um!',
          'Alle Preise stehen klipp und klar dran – fair für jeden, null Trickserei!',
          'Selbst das Ausrufen ist ’ne Kunst – kräftige Stimme und ein messerscharfer Blick gehören dazu!',
          'Siehst du den da? Schon dreimal hat er rübergeschielt – wetten, gleich steht er bei mir am Stand!',
          'Stehst ja eh nur rum – rufst du mal kurz mit aus? Bei jedem Verkauf kriegst du zehn Prozent, haha!',
          'Frisch ausgepackt! Den ganzen weiten Weg aus dem Norden hergeschleppt – nur noch diese paar Stücke da!',
          'Mir lahmt schon der Arm vom Winken, aber egal – wo Leben in der Bude ist, bleiben die Leute stehen!',
          'Nur hereinspaziert, nicht verpassen – ob ihr was kauft oder nicht, ein Blick lohnt sich immer!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mal ganz ehrlich und geradeaus: Heute will ich unbedingt {item}!',
        'In drei Orten hab ich {item} vergeblich gesucht – hast du’s vielleicht?',
        '{item} – kaum gesehen, schon hab ich mich darin verguckt!',
        'Kein langes Drumherum: Hast du {item}? Genau das such ich!',
        'Bevor ich weiterziehe, würd ich zu gern noch {item} einpacken!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe hab ich längst abgewogen – ordentliches Gewicht, komm sie dir ruhig abholen.',
        'Ich hab da noch eine Gegengabe für dich – kostet nichts, und feilschen musst du auch nicht.',
        'Deine Gegengabe liegt sicher in der Warenkiste, und meine kleine Waage hält oben drauf Wache.',
        'Hol dir deine Gegengabe lieber bald ab – liegt sie noch zwei Tage hier, mag ich sie gar nicht mehr hergeben.',
        'Deine Gegengabe steht schon bereit – nimm sie einfach mit, wenn dich dein Weg mal hier vorbeiführt.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, sieh mal an! Ich hab gerade meine Messingwaage poliert – na, glänzt sie nicht prächtig?',
        'Das Wetter heute ist wirklich herrlich; was die Geschäfte angeht … haha, na ja, es läuft so dahin.',
        'Übrigens, hast du eigentlich schon mal selbst auf der Waage gestanden? … Ach, nur ein kleiner Scherz.',
        'Neulich überraschte mich unterwegs ein Wolkenbruch – da saßen meine Waage und ich einträchtig unterm Baum.',
        'Gefällt dir das Stück hier? Nur keine Hektik, nimm’s in die Hand und prüf es ganz in Ruhe.',
        'Setz dich doch kurz zum Verschnaufen – Tee hätt ich auch da, leider ist er schon ein wenig abgekühlt.',
        'Gestern wollte mir doch einer ein manipuliertes Gewicht unterjubeln – den hab ich höflich wieder verabschiedet.',
        'Zehn volle Jahre begleitet mich diese Waage schon – mal ehrlich, die irrt sich seltener als ich.',
        'Wenn du irgendwas wissen möchtest, frag einfach drauf los – was ich weiß, verrat ich dir ehrlich.',
        'Na, sehen wir uns schon wieder! Mal ganz ehrlich: Hast du mich vermisst oder doch meine Ware?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Das ist für mich? Dann leg ich’s wohl erst mal auf die Waage … haha, nur Spaß – vielen Dank dir!',
        'Hm, das ist wirklich mal ein außergewöhnlich feines Stück – besten Dank!',
        'Oha, mir schenkt so selten jemand was umsonst, dass sogar meine kleine Waage ganz verblüfft guckt!',
        'Vielen Dank dir – das wandert ganz nach unten in meine Kiste und bleibt garantiert unverkäuflich.',
        'Was für ein erstklassiger Griff – mit dem Blick wärst du ja glatt fürs Handelsgeschäft geboren!',
        'Dann nehm ich’s sehr gern an – wenn du nächstes Mal vorbeischlenderst, halt ich dir extra warmen Tee bereit!',
        'Wirklich vielen Dank dir … und mal ganz ohne Scherz, das mein ich wirklich von Herzen.',
        'Du willst wohl mit Absicht, dass ich in deiner Schuld stehe? Na gut, diese Schuld trag ich gern!',
        'Mhm, liegt richtig schön satt in der Hand – genau das passende Gewicht! Danke dir!',
        'Lieben Dank dir – ich halte es in Ehren und nehm’s künftig auf meinen weiten Reisen als Begleiter mit.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oha … so ein seltenes Schmuckstück! Wo hast du das denn bitte aufgetrieben?',
        'Jahrelang bin ich kreuz und quer gereist und hab’s nie gesehen – und du findest es einfach so!',
        'Sonst bin ich ja nie um ein flottes Wort verlegen, aber heute hast du mich echt sprachlos gemacht!',
        'Erst wollt ich’s glatt mal wiegen … ach nein, dafür ist es mir doch viel zu schade für die Waagschale!',
        'Wirklich tausend Dank … gib mir einen kleinen Moment zum Durchatmen, so sehr freu ich mich.',
        'Eigentlich wollte ich auf meiner nächsten Fahrt in den Süden mein Glück versuchen – was für eine Überraschung!',
        'Ich hab das doch bloß mal nebenbei im Plaudern erwähnt – du hast dir das wirklich gemerkt?',
        'Wunderbar, einfach wunderbar! Nach Feierabend geb ich dir heute auf jeden Fall einen aus – kein Widerspruch!',
        'Das häng ich gleich neben meine Messingwaage – dann hab ich es unterwegs jeden Tag im Blick!',
        'Na schön, na schön, diese Runde geht haushoch an dich – ich gebe mich restlos geschlagen!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe liegt gut verwahrt in der Warenkiste – komm sie dir in Ruhe abholen.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt sie gut fest – die bringt garantiert ihr volles Gewicht auf die Waage!',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Den Stand überlass ich kurz meiner Waage – ich vertrete mir mal ganz gemächlich die Beine.',
        'Schau mal, wie prächtig das Schaf da im Futter steht … keine Sorge, mit Lebendware handle ich nicht.',
        'Wie viel Gewicht die Lore wohl pro Fahrt trägt? Ein kurzer Blick genügt, und ich lieg fast genau richtig.',
        'Der Seewind trägt ganz schön viel Salz mit sich – nachher darf ich meine Messingwaage wieder blank putzen.',
        'So gemächlich durch euren Hof zu schlendern ist doch tausendmal angenehmer als ein ganzer Tag auf der Landstraße!',
        'Ach, da steckst du ja! Ich wollte dir eben noch was Nettes erzählen … hoppla, jetzt ist’s mir glatt entfallen!',
        'Die Ernte auf euren Feldern wächst so schön gleichmäßig – draußen am Markt greifen die Kunden blind zu.',
        'Am Lager wird wohl gerade frische Ware abgeladen? Ich hör’s schon von hier am Schritt der Träger.',
        'Ein wenig warme Sonne tut mir und meiner Waage gut – da wird selbst der Tonfall gleich viel sanfter.',
        'Immer mit der Ruhe, meine alten Knochen … haha, nur ein Scherz, so alt bin ich ja nun auch wieder nicht!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet wohl – meine Messingwaage steckt in drei Lagen Stoff, wärmer eingepackt als ich selbst!',
        'Mein Regenmantel hat schon zwei Flicken und ein paar Jahre drauf, hält den Regen aber immer noch tadellos ab.',
        'Bei Regen verirrt sich eh kaum jemand auf die Straße – da gönnt man dem Geschäft eben mal ’nen ruhigen Tag.',
        'Schau mal, wie gleichmäßig die Tropfen fallen – fast so exakt, als hätte ich sie selbst abgewogen.',
        'Pass auf, es ist glatt – wenn ich stürze, steh ich wieder auf, aber um meine Waage täte es mir echt leid!',
        'Eigentlich ist Regenwetter ja ideal zum Teetrinken und Plaudern – niemand hat’s eilig, ich schon gar nicht.',
        'Wie sich der graue Himmel in den Pfützen spiegelt, hat echt was … schade nur, dass sich das nicht verpacken lässt.',
        'Kaum fängt es an zu regnen, geraten die Marktpreise in Bewegung – ich wäge im Kopf schon mal alles ab.',
        'Ach je, bist du nass geworden? Komm schnell unter meine breite Markise am Stand, da ist’s trocken!',
        'Nach dem Regen müssen die schlammigen Wege eh erst zwei Tage trocknen, bevor ich wieder weiterziehe.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Kommt ruhig mal rüber und schaut euch um – nur keine Hektik, erst in Ruhe prüfen, dann entscheiden.',
          'Keine Sorge, werter Gast, meine Waage stimmt aufs Gramm – wenn du willst, wieg gern selbst nach!',
          'Nur keine Scheu, ihr Vorbeilaufenden – mal kurz näher hinschauen kostet schließlich gar nichts!',
          'Gute Weiterreise … ach, willst du wirklich nicht noch einen allerletzten Blick riskieren?',
          'Kunden anzulocken ist genau wie Messing putzen – ohne Geduld wird das nichts.',
          'Gerade frisch ausgepackt, nur eine handverlesene Auswahl – was weg ist, ist wirklich weg!',
          'Du da drüben kommst mir aber verdächtig bekannt vor … haha, nur Spaß, komm rüber auf ein Wort!',
          'Da wink ich eine halbe Ewigkeit, und am Ende kommen lauter alte Bekannte – na, auch gemütlich!',
          'Faire Preise und volles Gewicht – zu dem Wort stehe ich nun schon seit geschlagenen zehn Jahren!',
          'Schönes Wetter und reichlich Betrieb heute – da darf meine Winkehand wohl noch nicht Feierabend machen!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nur mal so dahergesagt, aber ganz im Ernst: Ich hätte gern {item}.',
        'Direkt neben meiner Messingwaage wäre genau noch Platz für {item}.',
        'Übrigens, nach {item} such ich seit Jahren – heute fiel’s mir wieder ein.',
        'Heute feilsche ich gar nicht erst – ich wünsch mir einfach {item}.',
        'Rate mal, was ich am liebsten mit auf die Reise nähme? Echt wahr: {item}!',
      ],
    },
  },
};
