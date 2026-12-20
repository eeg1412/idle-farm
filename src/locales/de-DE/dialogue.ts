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
        'Mal wehten zwei Zettel weg. Was bin ich gerannt!',
        'Neue Pläne? Erzähl mal, wir bringen da Ordnung rein.',
        'Schreib ich in Eile, les ich’s selbst kaum noch!',
        'Schon fertig? Ach, setz dich ruhig so oder so kurz.',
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
        'Sehr gern! Und jetzt setz dich doch einen Moment.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau mein Wunsch! Du hast ihn mir echt erfüllt!',
        'Warte, lass mich das erst mal in Ruhe bestaunen!',
        'Das stand ganz unten auf meiner Liste, für später …',
        'Ach, mein ganzer Plan ist dahin! Du bist zu lieb!',
        'Sogar an meinen kleinen Wunsch denkst du. Danke!',
        'Vor lauter Freude vergess ich fast, Danke zu sagen!',
        'Meine Hände zittern … Ach, schau nicht so hin!',
        'Ich wollt’s noch suchen, da hast du’s schon besorgt!',
        'Das notier ich mir. Da freu ich mich im Alter noch!',
        'Jetzt steht ganz oben, dass ich dir was Gutes tu!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Komm, wenn du Zeit hast!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Alles da? Dann streich ich den Punkt von der Liste!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich brauch Luft. Mir flimmern schon die Zettel vor Augen!',
        'Würden Lämmchen Schlange stehen, wär das Zählen leicht!',
        'Ich seh dem Treiben gern zu. Wann haben alle am meisten zu tun?',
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
        'Ich hab die Zettel dreifach in Wachspapier gewickelt. Wehe, es tropft!',
        'Bei Regen wird’s so ruhig. Da sortier ich gern meine Listen.',
        'Pfützen kosten uns Umwege. Planen wir lieber etwas mehr Zeit ein!',
        'Bei Regen geb ich allen mehr Zeit. Wer hetzt, rutscht leicht aus.',
        'Der Regen trommelt, als wollte er meine Listen einfordern!',
        'Kein Schirm dabei? Stell dich ruhig erst mal unter.',
        'Ich überleg schon, was morgen als Erstes dran ist.',
        'Meine Kapuze tropft. Ich muss beim Schreiben den Kopf schief halten!',
        'Für alle, die mir bei Regen Zettel bringen, leg ich Handtücher bereit.',
        'Warte ruhig, bis es aufhört. Nasse Zettel liest man schlecht!',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Auch bei aller Arbeit wünsch ich mir heute {item}.',
        'Was ganz unten auf meinem Zettel steht? {item}!',
        '{item} – da würd ich gleich mit mehr Schwung planen!',
        'Ich wünsch mir {item}. Das ist kein Auftrag, ja?',
        '{item} – diesmal ist das mein eigener Wunsch!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist bereit. Komm gern vorbei.',
        'Eine kleine Privatsache noch. Holst du deine Gegengabe?',
        'Die Gegengabe wartet auf dich. Siehst du kurz nach?',
        'Die Gegengabe steht in meinem Plan. Hast du kurz Zeit?',
        'Danke für dein Geschenk. Nimm bitte meine Gegengabe an.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hallo! Hast du einen Auftrag oder bist du auf Besuch?',
        'Nur noch diese Zeile … So, jetzt hör ich dir zu.',
        'Bei „morgen“ frag ich nach der genauen Uhrzeit.',
        'Die Tinte ist verlaufen. Ich schreib die Seite neu.',
        'Dreimal geprüft, und ich selbst hab mich verschrieben!',
        'Bei „das da“ zeig bitte kurz drauf, ja?',
        'Setz dich. Ohne mein Buch bin ich gar nicht so streng.',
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
        'Im Kopf abgeglichen – ja, genau das wollte ich!',
        'Du … hast dir meinen Wunsch so genau gemerkt?',
        'Kurz durchatmen, noch mal schauen … Genau das ist es!',
        'Hinten im Heft stand’s mal. Ich war zu verlegen dafür.',
        'Mir fehlen selten die Worte … Danke, vielen Dank!',
        'Du weißt so genau, was ich mag. Das macht mich verlegen.',
        'Das stand schon auf der Einkaufsliste. Jetzt streich ich’s!',
        'Wo hab ich meinen Stift … Ach, der kann warten!',
        'Mir fehlen die Worte. Denk dir hundertmal „Danke“!',
        'Zur Erinnerung knick ich heute mal die Seitenecke um.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Komm, wenn es dir passt.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt bin ich beruhigt. Danke, dass du’s annimmst!',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich notiere das Wetter, am liebsten jeden Wechsel am Tag.',
        'Das Buch bleibt zu. Beim Spazieren will ich den Kopf frei kriegen.',
        'Wie lange braucht man ums Gut? Ich würd gern mal die Zeit stoppen.',
        'Je gerader die Furchen, desto lieber sehe ich mir ein Feld an.',
        'Beim Spazieren die Schritte notieren? Hm … das lass ich mal.',
        'Beim Gehen geh ich in Ruhe meinen Tagesplan durch.',
        'Auch an der frischen Luft? Gehen wir ein Stück zusammen?',
        'Ordentlich gestapelte Kisten muss ich einfach zählen.',
        'Ich suche einen flachen Stein zum Sitzen und vielleicht zum Schreiben.',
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
        'Darf ich privat etwas sagen? Ich wünsche mir {item}.',
        'Hinten in meinem Heft hab ich {item} notiert.',
        'Die Arbeit kann warten. Heute wünsche ich mir {item}.',
        '{item} – hast du zufällig was davon da?',
        'Was ich mir wünsche? Hm, {item}.',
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
        'Neue im Team sind oft fleißig und etwas scheu.',
        'Ein Band im Album hilft mir beim Blättern.',
        'Hast du gegessen? In der Küche ist noch warme Suppe.',
        'Wer sich unwohl fühlt, soll sich erst einmal ausruhen.',
        'Setz dich doch. Der Tee ist gerade frisch aufgebrüht.',
        'Die Tür im Osten klemmt. Ich lass sie bald richten.',
        'Du siehst so froh aus. Ist etwas Schönes passiert?',
        'Magst du Sonne oder Regen lieber? Ich mag Regentage.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Ich nehm dein Geschenk von Herzen gern an.',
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
        'Verzeih, vor Freude fehlen mir die Worte.',
        'Wie schön, dass du dir für meinen Wunsch Mühe gibst.',
        'Lass mich kurz sitzen und es in Ruhe betrachten.',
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
      received: 'Jetzt hast du’s. Pass unterwegs gut darauf auf.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich schau nach, ob alle gut zurechtkommen oder Hilfe brauchen.',
        'Blumen auf dem Schreibtisch würden beim Blättern so schön duften.',
        'Meine Schlüssel klingeln beim Gehen. Alle hören mich von Weitem.',
        'Draußen vergisst man beim Arbeiten leicht zu trinken. Ich erinnere alle.',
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
        '{item} – könntest du mir davon etwas mitbringen?',
        'Im Album hab ich mir einen Wunsch notiert … {item}.',
        'Heute denk ich mal an mich. Ich wünsche mir {item}.',
        '{item} – damit würdest du mir eine Freude machen.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, vergiss heute bloß deine Gegengabe nicht!',
        'Bleib doch kurz! Schau, deine Gegengabe ist bereit!',
        'Na, rate mal, was ich als Gegengabe ausgesucht hab!',
        'Immer nur nehmen? Komm, nimm meine Gegengabe an!',
        'Die Gegengabe ist fertig! Ob sie dir wohl gefällt?',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Wohin soll ein neuer Weg auf dem Gut führen?',
        'Na, wie genau mess ich wohl mit hundert Schritten?',
        'Was tätest du mit freiem Platz? Ich hab da Ideen!',
        'Gestern gab’s beim Nachbarn jede Menge gute Neuigkeiten!',
        'Die Karte rollt sich ein. Hältst du die Ecke fest?',
        'Was hast du gerade Großes vor? Erzähl doch mal!',
        'Geniale Idee! Hör sie dir an, bevor du den Kopf schüttelst!',
        'Auf der Karte ein Strich, zu Fuß ein halber Marathon!',
        'Du kommst richtig! Stünde mir ein flotteres Outfit?',
        'Wie wär’s mit Kurven im Weg? Dann sieht man mehr!',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hey, echt für mich? Da sag ich doch gleich ja!',
        'Ha, du denkst an mich und überraschst mich auch noch!',
        'Danke! Allen erzähl ich, wie aufmerksam du bist!',
        'Stark gewählt! Dein gutes Auge muss ich echt loben!',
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
        'Genau das! So lang gewünscht, so fix besorgt!',
        'Moment, ich schau mal genauer hin … Ja, genau das!',
        'Jetzt hab ich meine schöne Dankesrede vergessen!',
        'Ich hab echt was gutzumachen! Schreib’s mir an!',
        'Ich wollte selbst was aussuchen. Du warst schneller!',
        'Echt besorgt? Damit kann ich ja richtig angeben!',
        'Halt, den Augenblick merk ich mir … So, danke dir!',
        'Ich erzähl allen, wie gut du mich kennst! Halt mich nicht auf!',
        'Beim Schenken gewinnst du. Beim Vermessen bin ich dran!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Schau dir meine Gegengabe an! Gut ausgesucht, was?',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Na, wie gefällt dir meine Wahl? Hab ich’s drauf?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Auch unterwegs? Mir ist beim Gehen was eingefallen!',
        'Felder im Kreis oder in einer Reihe? Ich wär für die Reihe!',
        'Wie wär’s mit einem Sonnendach am Stolleneingang?',
        'Ein Lamm würd mir beim Planen bestimmt zu mehr Wiesen raten!',
        'Seltsam, der Hof ist diesmal drei Schritte länger. Wie kommt’s?',
        'Schon mal eine Wolke wie eine Landkarte gesehen? Ich hätt sie fast abgezeichnet!',
        'Komm, plaudern wir! Beim Gehen kommen die besten Ideen!',
        'Am Lager würd ich Platz für zwei Wagen nebeneinander lassen.',
        'Ob mit ein paar Bänken mehr Leute spazieren gehen würden?',
        'Sag mal, von wo aus zeichne ich am besten das ganze Gut?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Auch bei Regen schau ich selbst nach, ob die Gräben frei sind!',
        'Mein Regenmantel ist zu groß. Der bläht sich auf wie ein Segel!',
        'Fast in die Pfütze! Ha, meine Pläne hab ich gut geschützt!',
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
          'Kaum gefegt, soll keiner drüber! Ha, wozu ist der Weg denn da?',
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
        '{item} – beim Aussuchen vertrau ich dir!',
        'Selbst beim Vermessen denk ich an {item}!',
        'Was ich mir wünschen würde? Ganz klar, {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Halt, warte! Du kriegst doch noch deine Gegengabe!',
        'Komm schnell! Ich will dir endlich deine Gegengabe geben!',
        'Mein Lämmchen und ich warten! Hol deine Gegengabe ab!',
        'Jetzt bin ich dran! Nimm’s bitte an, ja?',
        'Ich nehm das Lämmchen, du die Gegengabe. Hihi!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du! Schau, wie brav es in meinem Arm liegt!',
        'Sprich leise mit dem Lämmchen, erschreck es nicht.',
        'Hör ich ein hungriges Mäh, weiß ich, es soll Futter her!',
        'Hihi, wo klebt wohl das meiste Heu? In meinen Haaren!',
        'Streichle es doch! Ganz sanft den Rücken runter.',
        'Wie würdest du zwei gleiche Lämmchen nennen?',
        'Lämmchen knabbern so gern an meiner Schürze!',
        'Lamm oder Kalb? Und sag bloß nicht „beide“!',
        'Wenn das Lämmchen dich anblökt, sagt es Hallo!',
        'Ein Küken ist mir mal entwischt. War das flink!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Echt für mich? Damit prahl ich beim Lämmchen!',
        'Danke! Schau, Lämmchen, ein Geschenk extra für mich!',
        'Hihi, sieht man mir an, wie ich mich freu?',
        'Mit Lamm und Geschenk hätt ich gern vier Hände!',
        'Was für eine Überraschung! Wie kamst du denn darauf?',
        'Eben noch schlapp und jetzt wieder putzmunter!',
        'Danke! Wächst das Lamm, zeig ich’s dir zuerst!',
        'Vor lauter Freude vergess ich fast, Danke zu sagen!',
        'Davon erzähl ich meinem Lämmchen gleich zweimal!',
        'Das nehm ich gern! Was für ein toller Tag!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Waaah, wirklich? Genau das hab ich mir gewünscht!',
        'Wow, wie hast du das ausgesucht? Zeig’s mir auch!',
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
      received: 'Hast du’s? Gefällt’s dir? Sag schon!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'So manches Lamm hab ich nach zwei Schritten schon getragen!',
        'Runden weißen Wolken würd ich gern Hörnchen malen. Hihi!',
        'Willst du alle Namen meiner Lämmchen hören? Das kann dauern!',
        'Wie betteln Fische wohl um Futter? Die blöken doch nicht!',
        'Ein Lamm nähme bestimmt den Weg mit dem zartesten Gras!',
        'Wenn ein Lamm die Hand leckt, kitzelt das so herrlich!',
        'Ich liebe den Duft von Gras! Da will ich mich gleich drin wälzen!',
        'Ein Glücksklee am Lämmchenohr, wär das nicht süß?',
        'Ob das Klappern der Loren die Lämmchen erschreckt?',
        'Kommst du zu den Lämmchen? Ich zeig dir, wie man sie bürstet!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Regen! Jetzt mit einem flauschigen Lamm dem Regen lauschen!',
        'Erkennt mich mein Lämmchen wohl im Regenmantel?',
        'Huch, eine Pfütze! Das spritzt so lustig, gleich noch mal!',
        'Bei Donner halt ich das Lämmchen fest, dann hat es keine Angst.',
        'Hör mal, wie die Tropfen auf der Kapuze trommeln!',
        'Kein Regenmantel? Stell dich schnell unter, sonst wirst du nass!',
        'Nasse Wolle ist so schwer! Lämmchen brauchen einen trockenen Platz.',
        'Regen riecht ganz anders als Gras in der Sonne. Riechst du’s?',
        'Ob die Lämmchen im Stall auch gern in Pfützen springen würden?',
        'Kommt danach ein Regenbogen? Den zeig ich gleich meinem Lamm!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Essen ist da! Schön langsam, nicht drängeln!',
          'Immer mit der Ruhe, ich streu gleich noch mehr!',
          'Na, zeig nachher mal dein Gesicht! Wieder voller Heu?',
          'Für die Kleinsten streu ich auch am Rand was hin.',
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
        'Ich wünsch mir heute sooo sehr {item}!',
        'Mein Lämmchen weiß es schon. Ich wünsch mir {item}!',
        'Für {item} würd ich drei Freudentänze machen!',
        'Hört her, ich wünsch mir {item}!',
        'Psst, mein kleiner Wunsch für heute? {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Komm heute auf dem Weg mal deine Gegengabe holen.',
        'Denk heut dran, deine Gegengabe abzuholen.',
        'Die Gegengabe hast du noch nicht? Ist bei mir.',
        'Danke für dein Geschenk. Nun hol mal deine Gegengabe.',
        'Die Gegengabe ist fertig. Ruf einfach kurz.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, komm rein. Im Heu sitzt sich’s weich.',
        'Fressen sie den Trog leer, krieg ich selbst Appetit.',
        'Halt mal das Tor, ja? Das Scharnier ist wieder lose.',
        'Bei Hitze mögen die Tiere Schatten. Ich auch, haha.',
        'Schon gegessen? Magst du eine heiße Ofenkartoffel?',
        'Den Zügel hab ich selbst geflochten. Schön weich, was?',
        'Wie sie beim Bürsten wohlig grunzen, hörst du’s?',
        'Nur keine Eile. Erzähl in Ruhe, ich hör dir zu.',
        'Bei Regen seh ich auch nachts nach, ob das Dach hält.',
        'Manches Schaf bleibt stur in seiner Ecke sitzen.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Extra für mich? Wär doch nicht nötig gewesen!',
        'Danke! Füttern liegt mir mehr als Geschenke annehmen.',
        'Na, das ist mal was Feines. Danke dir!',
        'Große Worte liegen mir nicht. Freu mich aber sehr.',
        'Wenn ich so summe, staunt sogar die alte Kuh!',
        'Schön, wenn wer an einen denkt. Danke dir.',
        'Für einen wie mich so viel ausgeben? Ach, Mensch.',
        'Gut, nehm ich! Nächstes Mal gibt’s Ofenkartoffeln.',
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
        'Haha, zum Füttern geh ich jetzt mit einem Lied!',
        'Auf dich ist Verlass. Das nenn ich Freundschaft!',
        'Da freu ich mich mehr als die Kuh über frisches Gras!',
        'Bin kein Redner, aber mir ist richtig wohl ums Herz.',
        'So lang gewünscht, und du machst’s wahr. Danke!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Komm heut in Ruhe deine Gegengabe holen.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du alles? Geh langsam und pass auf den Weg auf.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich spazier gern gemütlich in der Sonne. Du auch?',
        'Gemütlich über den Hof, so langsam wie mit dem Vieh, haha.',
        'Satt im Gras liegen, die Schafe wissen, wie man’s gut hat.',
        'Im Schatten Zügel flechten, da ist der halbe Tag schnell rum.',
        'Immer langsam. So haben wir Zeit zum Plaudern.',
        'Runde Steinchen halten mir das Seil beim Flechten fest.',
        'Ich schneid zartes Gras. Harte Halme mögen die Tiere nicht.',
        'Heuduft macht mir gleich Lust auf ein Nickerchen.',
        'Bei der ersten Lore spitzen sie die Ohren. Das legt sich.',
        'Müde vom Gehen? Ruh dich doch mal ein bisschen aus.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen denk ich dran, dass die Tiere trocken stehen.',
        'Der Regenmantel spannt an den Schultern. Ging letztes Jahr auch.',
        'Regen hat sein Gutes. Wenn der Boden trinkt, sprießt das Gras.',
        'Die Ziegel hab ich neulich geflickt. Jetzt hält das Dach.',
        'Auch im Regen unterwegs? Haha, wir zwei denken wohl gleich.',
        'Geh langsam durch den Schlamm. So ein Sturz tut weh.',
        'Vom Prasseln werd ich müde. Gleich ins Heu und dösen!',
        'Bei Regen sorg ich für trockene Streu. Bequem soll’s sein.',
        'Im Stall back ich dir eine Kartoffel zum Händewärmen.',
        'Die Ringe im Wasser der Pfützen anzusehen beruhigt mich.',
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
          'Streu mit dem Wind, sonst fliegt dir das Futter in die Augen.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich dachte gerade, ich hätte heute gern {item}.',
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
        'Gestern noch eingerollt, heute offen. Ich liebe Blätter.',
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
        'Wie schön, fast wie eine Blüte, die plötzlich aufgeht.',
        'Danke. Wie schön, dass du an mich denkst.',
        'So gut ausgesucht! Hast du lange überlegt?',
        'Danke, daran werd ich mich noch lange freuen.',
        'Ach … vor Freude fehlen mir die Worte. Danke dir.',
        'Ich dachte, es wird ein stiller Tag. Und jetzt das!',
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
        'Wie wenn ein Samenkorn endlich keimt. Wie schön!',
        'Danke! Das ist mein schönster Tag in dieser Saison.',
        'Ich wollte selbst danach suchen, sobald ich Zeit hab …',
        'So ein schönes Geschenk. Mein Herz klopft ganz schnell.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Komm heute noch vorbei.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du’s? Ich hoffe, es gefällt dir auch.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Am Feldrand bleib ich gern stehen und suche nach neuen Keimen.',
        'Wind raschelt in Ähren ganz anders als in Blättern. Hörst du’s?',
        'Ich mag die vielen Farben der Erde, mal dunkler, mal heller.',
        'Ein Marienkäfer saß auf meinem Ärmel. Ich ließ ihn einfach sitzen.',
        'Bei dünnen Wolken liegt das Licht wie Seide auf den Blättern.',
        'Moos sieht von Nahem wie ein kleiner Wald aus. Ich schau so gern hin.',
        'Gehen wir langsam. Vielleicht blüht ja etwas am Wegrand.',
        'Ich schau gern unter die Blätter. Dort verstecken sich oft Eier.',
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
          'Gieß langsam an die Wurzeln, nicht auf die zarten Blätter.',
          'Kipp die Kanne sachte. So kann die Erde das Wasser gut aufnehmen.',
          'Ich fühl erst die Erde. Trockene Stellen brauchen mehr Pflege.',
          'Ich seh gern, wie sich welke Blätter nach dem Gießen aufrichten.',
          'Wie weit die Kanne reicht? Das hängt von der Feuchte der Erde ab.',
          'Die Kanne gluckert, als würde sie mit den Pflänzchen reden.',
          'Wie das Wasser versickert, hörst du nur ganz nah am Boden.',
          'Hängen die Blätter, fühl erst die Erde. Gieß nur nach, wenn sie trocken ist.',
          'Willst du auch mal? Halt die Tülle tief, das schont die Keimlinge.',
          'Beim Gießen seh ich gern zu, wie die Erde langsam dunkler wird.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ach … heute wünsch ich mir {item}.',
        'Am Feldrand hab ich überlegt … Ich hätt gern {item}.',
        '{item} – das wär wie die erste Blüte nach langem Warten.',
        'Lach nicht, ich denk schon seit Tagen an {item}.',
        'Die Keime warten auf Regen. Und ich … auf {item}.',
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
        'Tritt bloß auf keinen Keim. Wär schade drum!',
        'Der Hackenstiel wackelt. Zweimal Schnur drum, gut ist.',
        'Mal fiel mir Saat in den Graben. Hab ewig gesammelt!',
        'Neuer Korb? Den alten flick ich, der hält noch Jahre!',
        'Lose Ärmel näh ich gleich, bevor sie weiter reißen.',
        'Mein Saatgut vom Vorjahr ist kräftiger als gekauftes!',
        'Setz dich. Was liegt an? Plaudern geht auch.',
        'Alte Lappen wasch ich. Die putzen noch die Hacke.',
        'Saat gehört ins Haus. Spart die Rennerei bei Regen.',
        'Kein Krümel geht verloren! Getreide macht viel Arbeit.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Extra für mich? War hoffentlich nicht teuer! Danke.',
        'Ach, du denkst an mich. Vielen Dank!',
        'Ich schätz alles, aber dein Geschenk ganz besonders.',
        'Was du aussuchst, verschwende ich doch nicht.',
        'Ich spar jedes Korn, erst recht dein Geschenk!',
        'So viel Mühe für mich … Ach, ich freu mich ja!',
        'Das kann ich gut brauchen. Nehm ich gern!',
        'Danke! Bin kein großer Redner, aber ich weiß es zu schätzen.',
        'Besser gewählt, als ich’s am Markt gekonnt hätte!',
        'Danke! Wenn du Saat suchst, helf ich dir beim Wählen.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Am Markt hab ich’s oft gesehen, war mir aber zu teuer!',
        'Genau das wollt ich! Hat sich das Warten gelohnt!',
        'Hm … echt gut! Danke, das vergess ich dir nicht.',
        'Ich rechne noch im Kopf, da bringst du’s mir schon!',
        'Hat’s viel gekostet? Gib bloß nicht zu viel aus.',
        'Ich denk ans Sparen und du an meinen Wunsch!',
        'Tagelang war ich dafür zu geizig. Danke dir!',
        'Hehe, ganz ehrlich, ich freu mich heute richtig!',
        'Endlich muss ich nicht mehr dran denken. Danke!',
        'So ein Geschenk lass ich bestimmt nicht verkommen!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bei mir. Hol sie dir ab!',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pass gut drauf auf. Verlier’s bloß nicht unterwegs!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ich schau beim Gehen nach unten. Könnt ja ein Korn da liegen.',
        'Ganze Ziegel unter den Korb, Bruch auf den Weg. Alles nützlich!',
        'Schafmist bloß nicht wegwerfen. Das gibt prima Dünger.',
        'Wasserpflanzen aus dem Teich kompostieren spart Dünger!',
        'Mit Sonne und etwas Wind trocknet Saat fast von selbst.',
        'Wirf kurze Stricke nicht weg! Die taugen noch fürs Zaunbinden.',
        'Mit Kies flickt man Wege. Wer fegt denn den in den Graben?',
        'Wo passt wohl noch eine Furche hin? Das überleg ich die ganze Zeit.',
        'Bind lose Schnürsenkel gleich zu! Neue kosten Geld.',
        'An sonnigen Tagen trockne ich Saat auf alten Matten.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Gut, dass es regnet! Spart mir die Schlepperei mit dem Wasser.',
        'Mein Regenmantel war mal ein Sack. Hässlich, aber dicht!',
        'Saat darf nicht feucht werden. Die Säcke gehören nach drinnen.',
        'Eimer unterm Dachrand sparen mir morgen Brunnenwasser fürs Gemüse.',
        'Kein Feldtag bei Regen? Dann flick ich halt alte Hacken.',
        'Wenn’s durchdringt, spar ich mir das Wasserschleppen.',
        'Meide die Pfützen. Schuhe putzen kostet Wasser!',
        'Hoffentlich sind die Gräben frei. Wär schade um die Keimlinge!',
        'Ohne Mantel? Nimm ein Stück Wachstuch, ehe du durchnässt bist.',
        'Nach dem Regen hackt sich’s leicht, sobald die Erde nicht mehr klebt.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Genau an die Wurzeln gießen! Kein Tropfen geht verloren.',
          'Brunnenwasser kostet nichts. Sparen muss man’s trotzdem.',
          'Wird die Erde dunkel, hör auf. Lass was für den Rest übrig!',
          'Zu viel Wasser lässt Wurzeln faulen, zu wenig bringt nichts.',
          'Das Loch in der Kanne hab ich mit Bienenwachs geflickt. Hält!',
          'Geh etwas zurück. Nasse Schuhe und Socken lohnen sich nicht!',
          'Die Randreihe gieß ich gleich mit. Spart mir einen Weg!',
          'Wachsen die Keime kräftig, lohnt sich die ganze Gießerei.',
          'Ach, ein paar Tropfen auf dem Weg verschüttet! Schade drum.',
          'Ist die Kanne leer, können wir uns hinsetzen und verschnaufen.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ehrlich, heut hätt ich gern {item}.',
        '{item} – schon lang im Kopf, aber das Geld reut mich.',
        'Hältst du unterwegs mal Ausschau nach {item}?',
        'Ich hab’s mir überlegt. Ich hätt gern {item}.',
        '{item} – hast du davon was übrig für mich?',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '… Hol deine Gegengabe ruhig ab.',
        'Hm, komm mal. Ich hab was für dich.',
        'Denk dran, deine Gegengabe ist fertig.',
        '… Nimm meine Gegengabe bitte an.',
        'Ich warte hier mit deiner Gegengabe.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '… Hm, da bist du ja.',
        '… Vor dem Einfahren prüf ich das Licht.',
        'Nach dem Rundgang im Stollen bin ich beruhigt.',
        '… Schön, dich zu sehen.',
        'Manchmal hör ich leise Wasser im Fels.',
        'Mach den Helmriemen gut fest.',
        '… Hör genau hin. Auch Steine klingen leise.',
        'Setz dich, wenn du müde bist. Es eilt nicht.',
        '… Mit neuem Docht leuchtet die Lampe heller.',
        'Bei Staub … nimm gern mein Tuch.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '… Für mich? Danke dir.',
        '… Danke, das mag ich gern.',
        'Ich nehm’s vorsichtig an. Danke.',
        '… Schön, dass du an mich denkst.',
        '… Das vergess ich dir nicht.',
        '… Deine Wahl gefällt mir.',
        'Danke … Ich freu mich wirklich.',
        '… Ich pass gut drauf auf.',
        'Mir wird ganz warm. Danke.',
        'Danke … Mal zeig ich dir leuchtende Kristalle.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… Oh, das ist es ja wirklich.',
        'Genau daran hab ich gedacht …',
        '… Du hast dir meinen Wunsch gemerkt. Danke.',
        'Schon so lange wollte ich das … Wie schön.',
        '… Lass mich das noch etwas ansehen.',
        '… Danke dir. Wirklich, vielen Dank.',
        '… Noch ein Blick. Ja, das ist es.',
        '… Das gefällt mir noch besser als gedacht.',
        'Mir fehlen vor Freude die Worte … Danke.',
        '… An diese Freude denk ich noch lange.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '… Die Gegengabe ist bereit. Hol sie dir.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '… Hm, halt’s gut fest.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '… Ich mag die Wärme der Sonne.',
        'Vor dem Stollen spür ich gern den Wind im Gesicht.',
        '… Wenn die Lore ruhig rollt, beruhigt mich das.',
        'Die Wellen in der Ferne klingen fast wie das Echo im Stollen.',
        'Wie süß Lämmchen den Kopf schief legen.',
        '… Ein ruhiger Spaziergang tut mir gut.',
        'Wenn ich ins Helle komme, blinzle ich erst mal.',
        'Ich mag die schaukelnden Wolkenspiegel im Wasser.',
        'Auch spazieren? … Gehen wir ein Stück zusammen.',
        '… Gras ist weicher als Stein. Das tut den Füßen gut.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '… Ich hör den Regen ganz deutlich.',
        'Von meiner Kapuze tropft es immerzu.',
        'Hoffentlich staut sich kein Wasser am Eingang.',
        '… Wenn man still ist, klingt der Regen schön.',
        'Die Steine sind glatt. Geh bitte langsam.',
        'Die Lampe hat eine Haube. So bleibt sie trocken.',
        '… Es beruhigt mich, wie der Regen den Hang hinabläuft.',
        '… Ohne Mantel stell dich lieber unter.',
        '… Bei Regen trockne ich vor dem Einfahren die Sohlen ab.',
        '… Ich bin in eine Pfütze getreten. Das ist kühl.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… Heute hätte ich gern {item}.',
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
        'Alles bereit. Hol deine Gegengabe heute ab.',
        'Jetzt bin ich dran. Komm deine Gegengabe holen.',
        'Denk bitte dran, deine Gegengabe wartet noch.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Willkommen. Vor dem Einfahren den Helm festmachen.',
        'Dringt Wasser ein, sperren wir erst mal den Stollen.',
        'Prüf das Öl, bevor die Lampe schwächer wird.',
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
        'Danke! Da geht’s sich gleich leichter.',
        'Damit hab ich nicht gerechnet … Danke dir.',
        'Danke, ich weiß deine Geste zu schätzen.',
        'Gib nicht so viel aus. Aber mir gefällt’s wirklich.',
        'Danke für die Überraschung. Ich nehm’s gern.',
        'Das passt zu mir. Du hast ein gutes Auge.',
        'Danke! Beim nächsten Abstieg begleite ich dich.',
        'Unter Tage tut’s gut zu wissen, dass wer an mich denkt.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau mein Wunsch. Danke für deine Mühe.',
        'Genau darauf hab ich gehofft. Jetzt bin ich zufrieden.',
        'Lass mich Luft holen … Das freut mich wirklich.',
        'Sonst lächle ich selten so. Heute schon.',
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
      received: 'Gut, jetzt hast du’s. Halt es sicher fest.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bei Sonne warte ich draußen, bis sich die Augen gewöhnt haben.',
        'Erst prüf ich, ob die volle Lore sicher steht. Dann das Erz.',
        'Achte auf den Weg. Auch im Hof kann es Löcher geben.',
        'Ich mag die Seeluft. Ganz anders als der Zug im Stollen.',
        'Ich prüfe überall Verbindungen. Selbst am Holzzaun.',
        'Feldarbeit kenn ich kaum. Umso lieber schau ich mal zu.',
        'Im Lager gilt wie unter Tage, dass die Gänge frei bleiben.',
        'So hell es draußen auch ist, vor dem Einfahren prüf ich die Lampe.',
        'Spazieren ist gut. Bleib nur vom Stollen weg.',
        'Auf dem Feldrain tritt man anders als auf Stein. Geh sicher.',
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
        'Bei Regen geh ich zu zweit auf Runde. So hilft man einander.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Heute hätte ich gern {item}. Es eilt aber nicht.',
        'Übrigens suche ich zurzeit nach {item}.',
        '{item} – das würde meinen Tag perfekt machen.',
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
        'Hol deine Gegengabe! Gegen Möwen ruf ich leiser!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, wie viele Netze schaff ich wohl am Stück?',
        'Wer erkennt den Fisch zuerst am Schwanz? Traust du dich?',
        'Das Netz hol ich ein! Je schwerer, desto besser!',
        'Verlier ich gegen den alten Fischer, gibt’s Revanche!',
        'Bei Wellen fest stehen! Wer reinfällt, verliert!',
        'Netzeziehen gibt Kraft. Lust auf Armdrücken?',
        'Wer packt am Ankerseil mit an? Traust du dich?',
        'Teich oder Netzgehege, ich zieh überall Fische groß!',
        'Zweimal hin und zurück schwimmen? Einmal ist zu wenig!',
        'Ich seh sofort, wenn ein Boot schief vertäut ist!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Extra für mich? Stark, das nehm ich glatt!',
        'Ha, gut gewählt! Genau mein Fall!',
        'Danke! Die Runde geht an dich. Revanche folgt!',
        'Stark! Ich lob dich bei den Mädels am Kai!',
        'So überraschend! Jetzt bin ich glatt sprachlos!',
        'Nehm ich! Beim nächsten Geschenk geb ich alles!',
        'Was für ein Auge! Da zieh ich den Hut!',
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
      received: 'Halt’s fest! Wenn’s dir gefällt, sag’s laut!',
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
        'Auch im Mantelanziehen gewinn ich. Rein, zuknöpfen, fertig!',
        'Ich hab Stürme auf See erlebt. Der Regen schreckt mich nicht!',
        'Wer hat nach einer Regenrunde weniger Schlamm an den Schuhen?',
        'Ich erkenn sogar im Regen, wo ein Fisch geplatscht hat!',
        'Hör mal, der Regen aufs Meer klingt wie Applaus für uns!',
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
          'Nicht alles auf einmal! Heb eine Handvoll für die Scheuen auf.',
          'Mit genau dem Schwung geh ich auch in jeden Wettkampf!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Die Pose muss untertauchen. Wackeln täuscht mich nicht!',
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
        'Ich such heute {item}! Wer’s zuerst findet, gewinnt!',
        'Wer findet zuerst {item}? Ich bin gespannt!',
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
        'Ich hab die Gegengabe nicht vergessen. Du hoffentlich auch nicht!',
        'Deine Gegengabe ist da! Nur zu, die beißt nicht!',
        'Hol die Gegengabe, eh sie ein alter Seebär wird!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Wer faulenzt besser, der Fisch oder ich? Wetten?',
        'Ich würd wetten, dass du kommst. Sieh an, gewonnen!',
        'Könnte mein Ruder reden, riefe es nach Pause!',
        'Mal ruderte ich ewig gegen den Wind. Immer noch am Ufer!',
        'Segel flickt die Crew prima. Meine Socken leider nicht.',
        'Ein neuer Witz … Komisch, der kommt mir bekannt vor.',
        'Mal zog’s heftig an der Leine. Ein Büschel Seegras!',
        'Lust auf Seemannsknoten? Beim Entwirren hilfst du mit!',
        'Wir teilen den Fladen halb und halb. Ich nehm die größere Hälfte!',
        'Am braunsten sind meine Handrücken. Tja, vom Rudern!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Heute klappt der Fang sogar ohne Netz!',
        'Danke! Mit so viel Güte komm ich kaum klar.',
        'Ich leg das Ruder weg und nehm’s feierlich an!',
        'Besser als der Stiefel vom letzten Fang!',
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
        'Lass mich mal schauen … Genau das hab ich erhofft!',
        'Nächstes Mal geht die Fischsuppe am Kai auf mich!',
        'Willst du mich rühren? Auf den Wind kann ich’s nicht schieben.',
        'Mit dem Glück an Bord fang ich bestimmt was Großes!',
        'Jetzt mal ohne Sprüche. Danke von ganzem Herzen.',
        'So froh wie ich bin, ruder ich glatt im Kreis!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Denk heute dran!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du’s? Dann ist mein Herz im sicheren Hafen!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Endlich Landgang! Vom vielen Rudern meutern schon meine Beine.',
        'So wie Lämmchen guckt meine Crew, wenn ich Witze erzähle!',
        'Bei Flaute sieht das Meer wie ein Pfannkuchen aus. Zum Anbeißen!',
        'Wenn meine Witze so einschlügen wie eine Lore, wär die Crew froh!',
        'Hier läuft sich’s doch sicherer als auf schwankenden Planken!',
        'Fische schauen mich an, als schuldete ich ihnen Geld!',
        'Ich hab einen neuen Witz! Fehlt nur die Pointe. Also später.',
        'In Gedanken lauf ich immer zum Meer. Genauer als ein Kompass!',
        'Ich flick gern Netze in der Sonne. Dann muss mich wer wecken.',
        'Streiten zwei Möwen, soll ich schlichten? Nee, die sind stärker!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Fische im Wasser, ich im Regen. Schwimmen wir jetzt zusammen?',
        'Der geliehene Mantel riecht nach Salzfisch. Lieber Abstand halten!',
        'Wenn wir bei Regen im Hafen bleiben, spielt die Crew wohl Karten.',
        'Die Kapuze ist undicht. Jetzt regnet’s mir im Nacken!',
        'Regen auf Planken klingt wie eine Handvoll kullernder Bohnen.',
        'Pfützen? Nein danke, auf See tret ich oft genug ins Wasser!',
        'Bei Regen prüf ich die Leinen. Das Boot soll nicht allein los!',
        'Regen ist ideal für flache Witze. Da hör ich kein Lachen, klar!',
        'Kein Schirm? Unter meinen Mantel passen leider keine zwei!',
        'Nach dem Regen Muscheln suchen? Ich kenn die besten Felsspalten!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Essen ist da! Anstellen, auch die Dicken drängeln nicht vor!',
          'Wer schon was hat, macht Platz. Karten braucht hier keiner!',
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
          'Die Pose wackelt? Kann auch ein Streich der Wellen sein.',
          'Angeln übt die Geduld und liefert nebenbei das Abendessen.',
          'Angelt der Wind meinen Hut, angel ich ihn mir zurück!',
          'Letztes Mal ein Stiefel. Machen wir heute das Paar voll?',
          'Psst, Fische hören alles. Reden wir lieber leise.',
          'Ist die Leine draußen, verliert zuerst einer die Geduld. Meist ich!',
          'Angel mit! Aber mein Haken liebt Stiefel, also Füße weg!',
          'Die Rute hat mir die Crew aufgedrängt. Bei Pech ist die schuld!',
          'Während wir auf einen Biss warten, Lust auf einen Witz?',
          'Beißt ein Dicker an, kriegst du die halbe Fischsuppe!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Im Traum ruf ich nach {item}. Kein Witz, ehrlich!',
        '{item} – da würd ich vor Freude Kunststücke rudern!',
        'Meine Crew kennt den Wunsch auswendig. Na, {item}!',
        '{item} … schöner als der Gedanke an den großen Fang!',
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
        'Deine Gegengabe! So genau gewählt wie ausgemessen!',
        'He, hol die Gegengabe! Soll ich dir nachlaufen?',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Da bist du? Noch einmal messen … So, was gibt’s?',
        'Klemmt’s, Maschine aus! Erst prüfen, dann zerlegen.',
        'Zwei Striche daneben? Dann noch mal von vorn!',
        'Eilig? Dann raus damit, ich hör zu!',
        'Leih dir ruhig den Messschieber. Leg ihn nur zurück!',
        'Glatte Zahnräder? Raus damit! Warten kostet Zeit.',
        'Finger weg vom Zahnrad! Das schnappt schneller als gedacht.',
        'Beim Arbeiten vergess ich das Essen, nie das Messen!',
        'Eine lose Mutter reicht, und schon hängt alles!',
        'Gut, dass du kommst! Halt mal das Brett fest!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'He, für mich? Klasse, danke!',
        'Ich wisch mir die Hände ab … So, danke dir!',
        'Gut gewählt! Genau mein Ding!',
        'Danke dir! Das nehm ich glatt!',
        'Die Arbeit kann warten. Erst mal danke dir!',
        'Du triffst meinen Geschmack genauer als mein Maßstab!',
        'Danke! Nächstes Mal zeig ich dir die Zahnräder!',
        'Nehm ich! Und jetzt pack doch gleich mit an!',
        'Ha, extra ein Geschenk? Mach doch keine Umstände!',
        'Besser als eine gelungene Reparatur!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ja, genau das! Passt auf den Millimeter!',
        'Eben noch gewünscht, schon da! Das ging fix!',
        'Kurz Hände abwischen … Endlich ist es so weit!',
        'Stark! Das wollte ich schon ewig!',
        'Du nimmst meinen Wunsch echt ernst! Klasse!',
        'Lass mich kurz jubeln! Haha, vielen Dank!',
        'Danke! Jetzt spar ich mir den Weg!',
        'Haha, wohin mit meinen Händen vor lauter Freude?',
        'Na gut, du hast’s drauf! Ich bin beeindruckt!',
        'Was eine Überraschung ist? Davon erzähl ich noch!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist längst fertig. Hol sie dir!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du’s? Gut, weiter geht’s!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Selbst beim Beinevertreten such ich mir Arbeit!',
        'Ich mess dir die Wegbreite in Schritten aus! Wollen wir wetten?',
        'Läuft ein Lorenrad schief, hör ich’s am Klackern!',
        'Bei schiefen Türrahmen juckt’s mich gleich in den Fingern!',
        'Wer geht schneller? Auch ein Spaziergang kann flott sein!',
        'Ohne Werkzeug kribbeln mir die Finger. Ist das normal?',
        'Kommt neues Material ins Lager, prüf ich’s als Erste!',
        'Fast hätt mir die Seeluft die Pläne weggeweht! Seitdem nehm ich Klammern.',
        'Ist der Feldrain gerade? Seit ich messe, prüf ich alles!',
        'Komm, reden wir im Gehen. Was stehen wir hier rum?',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Fenster zu in der Verarbeitung! Das Holz muss trocken bleiben!',
        'Zweimal aufgekrempelt und die Ärmel stören immer noch!',
        'Steht Wasser im Graben? Erst auf Stau prüfen, dann Breite messen!',
        'Die Pläne stecken im Mantel. Wehe, auch nur eine Ecke wird nass!',
        'Regen kann Zeit kosten. Vor dem Losgehen schau ich zweimal hoch!',
        'Nicht in die Pfütze! Wer weiß, wie tief die ist!',
        'Wann hört’s auf? Schön, wenn ich das ausmessen könnte!',
        'Den Regen übertön ich locker! Hörst du mich?',
        'Schuhe klatschnass! Gleich trockene an und weiter geht’s!',
        'Regen fördert Rost. Noch eine Lage Öl auf die Maschinen!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich sag’s geradeheraus! Ich wünsch mir {item}!',
        'Hinten auf dem Plan steht mein Wunsch – {item}!',
        '{item}! Jetzt weiß ich genau, was ich will!',
        'Schnell noch ein Wunsch vor der Arbeit! {item}!',
        '{item} – besser als jede Punktlandung beim Messen!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe ist bereit. Komm heute gern vorbei.',
        'Ich hab eine Gegengabe für dich. Ob sie dir gefällt?',
        'Die Gegengabe ist fertig. Hol sie ganz in Ruhe ab.',
        'Denk heute dran, deine Gegengabe mitzunehmen.',
        'Ich möchte dir die Gegengabe geben. Ich warte hier.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Setz dich ruhig. Nur noch ein Hammerschlag.',
        'Siehst du einen Spalt in der Fuge, arbeite behutsam nach.',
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
        'Für mich? Danke. Ich leg den Hammer kurz weg.',
        'Da hast du dir sicher viel Mühe gegeben. Danke.',
        'Danke, dass du an mich denkst. Das tut gut.',
        'Du triffst immer das rechte Maß. Gefällt mir sehr.',
        'Warte kurz, ich streif erst die Späne ab.',
        'Danke … Meine Hände sind geschickter als meine Zunge.',
        'Je länger ich dran denke, desto mehr freu ich mich.',
        'Das ist wirklich was Gutes. Herzlichen Dank.',
        'Extra hergekommen? Setz dich doch erst mal.',
        'Nehm ich gern. Basteln wir nächstes Mal zusammen?',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Du hast mir wirklich meinen Herzenswunsch erfüllt!',
        'So lang hab ich mir das gewünscht … Wie dank ich dir?',
        'Bleib noch. Ich möchte das in Ruhe ansehen.',
        'Wie ein Zapfen, der nach langer Arbeit perfekt sitzt!',
        'Ich wollte in Ruhe selbst etwas aussuchen. Und nun das!',
        'Ach … vor Freude fehlen mir die Worte.',
        'Jetzt möcht ich beim Hämmern eine Melodie summen.',
        'Wie hast du’s ausgesucht? Erzähl mir bei Gelegenheit davon.',
        'Deine Geste werde ich nie vergessen. Vielen Dank!',
        'So froh macht mich nicht mal ein gelungenes Werkstück.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Hol sie heute gern ab.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt’s gut fest. Stoß unterwegs nirgends an.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Beim Gehen löst sich manches Problem von der Werkbank.',
        'Gleichmäßige Zaunabstände verraten geduldige Hände.',
        'Wie setzt man Lorenräder ein? Das möchte ich mal sehen.',
        'Denk dran, Holz nimmt am Meer leicht Feuchtigkeit auf.',
        'Gehen wir ruhig langsam. Der Hof läuft uns nicht weg.',
        'Ob ein gerader Ast einen guten Hammerstiel abgäbe?',
        'Ich geh gern Schritt für Schritt. Wie bei der Arbeit.',
        'Quietscht ein Scharnier, probier erst mal zwei Tropfen Öl.',
        'Beim Gehen zähl ich still die Schritte. Das beruhigt mich.',
        'Ob Schafe zum Knabbern Zaunlatten mit gerader Maserung wählen?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Es regnet. Decken wir das Holz in der Verarbeitung gut ab.',
        'So ein Mantel wird mit der Zeit bequem. Wie ein neuer Hammer.',
        'Hör mal, auf Holz klingt Regen ganz anders als auf Stein.',
        'Fühl bei Regen vor dem Hobeln, ob das Holz noch trocken ist.',
        'Geh langsam. Nasses Moos auf Stein ist besonders glatt.',
        'Wo das Regenwasser hinfließt, siehst du, wie der Boden abfällt.',
        'Bei Regen lässt sich in Ruhe eine Geschichte von Anfang an erzählen.',
        'Der Saum ist etwas nass. Am Ofen trocknet er wieder.',
        'Frierst du? An meinem kleinen Ofen kannst du dich aufwärmen.',
        'Feuchtes Holz quillt auf. Leim erst, wenn es ganz trocken ist.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Was ich mir heute wünsche? Ich hätte gern {item}.',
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
        'Deine Gegengabe liegt extra. Hol sie heute ab.',
        'Deine Gegengabe ist bereit. Komm ruhig vorbei.',
        'Bei all dem Putzen hab ich die Gegengabe nicht vergessen.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bleib ruhig dort. Am Ofen wird man leicht staubig.',
        'Endlich glänzt die Arbeitsfläche wie ein Spiegel.',
        'Ich wähle am liebsten Material ohne jede Beimischung.',
        'Klopf Staub auf den Ärmeln bitte draußen ab.',
        'Die Brille beschlägt wieder. Erst putzen, dann reden.',
        'Ist das Filtrat trüb, prüfe ich erst das Filtertuch.',
        'Hm, was führt dich zu mir? Erzähl mal.',
        'Hände gewaschen? Dann komm ruhig näher.',
        'Filtrat halte ich gern gegen das Licht. Je klarer, desto besser.',
        'Das Tuch wird nicht mehr weiß. Zeit für ein neues.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für mich? Danke. Ich wisch mir kurz die Hände ab.',
        'Hm, das gefällt mir sehr. Vielen Dank.',
        'Danke. Sogar beim Putzen denkt jemand an mich.',
        'Kurz die Handschuhe aus … So, danke dir.',
        'Selbst ausgesucht? Gutes Auge. Das gefällt mir.',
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
        'Erst die Hände abwischen … So, jetzt nehm ich’s gern.',
        'Diese Freude halt ich in meiner schönsten Schrift fest.',
        'Du hast sogar an meinen Wunsch gedacht? Danke dir.',
        'Genau wie erhofft. Da hab ich nichts auszusetzen.',
        'Kurz die Brille putzen … Ja, das ist es wirklich!',
        'Hab ich gelächelt? … Nun, ich konnte wohl nicht anders.',
        'Sieht man mir an, wie sehr ich mich freue?',
        'Danke. So zufrieden war ich schon lange nicht mehr.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Hol sie heute ab.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du alles? Hm, dann bin ich beruhigt.',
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
        'Doch Schlamm an der Sohle. Vor die Fertigung gehört eine Matte.',
        'Wie sauber der Hof nach dem Regen sein wird. Ich freu mich drauf.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Übrigens hätte ich heute gern {item}.',
        'Mein Wunschzettel, sauber abgeschrieben – {item}.',
        '{item} – da hätte selbst ich nichts auszusetzen.',
        'Ich dachte an {item} und putzte fast dreimal dieselbe Stelle.',
        'Hältst du bitte Ausschau nach {item}?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe hab ich selbst gewählt. Die passt!',
        'Hol die Gegengabe! So sorgsam gewählt wie mein Material!',
        'Hab an deine Gegengabe gedacht. Hol sie heute ab.',
        'Hier, deine Gegengabe! Einwandfreie Ware!',
        'Ich hab dir auch was ausgesucht. Hol’s dir ab!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Willst du sehen, wie ich das Feuer regle? Pass auf!',
        'Wohin hältst du das Filtrat, um die Klarheit zu prüfen?',
        'Gleiches Material, andere Hitze, andere Güte!',
        'Wieder ein Loch im Handschuh. Muss ich flicken.',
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
        'Handschuhe aus … Gut, ich nehm’s an. Danke!',
        'Schenken ist auch ein Handwerk. Deins beherrschst du!',
        'Danke! Da hast du dir richtig Mühe gegeben!',
        'Saubere Wahl! Ich lobe selten, weißt du.',
        'Extra für mich? Das merk ich mir!',
        'Mit Bedacht gewählt, das sehen meine alten Augen!',
        'Danke! Nächstes Mal verrat ich ein paar Kniffe!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Donnerwetter … Genau das wollte ich!',
        'Gut gemacht! Du hast meinen Wunsch erfüllt!',
        'Ich überleg noch, schon hast du’s. Das nenn ich ein Auge!',
        'Haha, das ist gut! Wirklich gut, danke dir!',
        'Lass sehen … Gut gewählt, genau mein Fall!',
        'Meinen Wunsch kennst du genau. Hut ab!',
        'Heute zeig ich dir vor Freude einen Extrakniff!',
        'Haha, den Lehrlingen lob ich erst mal dein gutes Auge!',
        'Gutes Handwerk ist selten. So viel Verständnis erst recht!',
        'Danke dir … Ohne Umschweife, so mein ich’s!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Die Gegengabe ist fertig. Hol sie dir!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt’s fest! Das ist erstklassige Ware!',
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
        'Handschuhe öfter ausziehen! Sonst werden die Finger ganz weiß.',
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
        'Bis das Filtrat klar ist, denk ich an {item}.',
        '{item} – damit würdest du mir eine Freude machen!',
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
        'Deine Gegengabe liegt extra, fern von der Lagerware.',
        'Hol die Gegengabe! Länger als heute halt ich sie nicht frei!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Na, suchst du Ware oder suchst du mich?',
        'Klick! Mein Zähler hat dich zuerst begrüßt!',
        'Zwei Fuhren auf einmal? Da hätt ich gern vier Hände!',
        'Mal fehlten drei Kisten. Ha, bloß falsch notiert!',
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
        'Privat für mich? Dann bleibt’s aus dem Lagerbuch!',
        'Ha, du weißt ja, wie man Freude macht!',
        'Danke! Klick – noch ein Grund zur Freude!',
        'Oho, gute Wahl! Du hast ein Auge dafür!',
        'Einfach so? Moment, brauchst du etwa einen Gefallen?',
        'Danke, das merk ich mir ganz genau!',
        'Selbst ausgesucht? Besser als ich’s gekonnt hätte!',
        'Danke! Frag mich nach Ware, das spart dir Umwege!',
        'Volltreffer! Das gefällt mir richtig gut!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Halt, das steht doch auf meinem Wunschzettel!',
        'Du kennst den Wunsch? Fast so ein Gedächtnis wie ich!',
        'Ha, damit hab ich nun wirklich nicht gerechnet!',
        'Vor Überraschung hab ich glatt den Klick vergessen!',
        'So lange gewünscht – endlich hat’s geklappt!',
        'Danke! Jetzt zähl ich glatt noch eine Fuhre durch!',
        'Den Gefallen verbuch ich gleich auf Seite eins!',
        'Sonst rede ich flott. Jetzt fehlen mir die Worte!',
        'Mit dem Blick könntest du fürs Lager mit aussuchen!',
        'Das kommt in die erste Zeile, gleich beim Aufschlagen!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe wartet hier. Komm sie holen!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du’s? Klick – jetzt sind wir quitt!',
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
        'Regen! Gleich mal schauen, ob das Lagerdach dicht ist.',
        'Mein Zähler steckt im Mantel. Nass klickt der nicht mehr!',
        'Klick! Zähl ich noch Pfützen, hat mein Zähler nie Pause!',
        'Meine größte Sorge bei Regen? Verwischte Lieferscheine!',
        'Haltet beim Tragen die Tür frei! Wer hält sonst meinen Schirm?',
        'Kisten zählen kann ich. Bei Regentropfen geb ich auf!',
        'Kisten höher stellen kostet Kraft, spart aber Schäden. Lohnt sich!',
        'Der Mantel ist zu groß. Im Wind seh ich aus wie eine dicke Kiste!',
        'Mit Regen im Ohr bin ich beim Abrechnen besonders fix!',
        'Hilfst du nach dem Regen Kisten tragen? Ich merk mir den Gefallen!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Klick – Wunsch notiert! Schau mal, {item}!',
        '{item} – hast du was davon? Ich denk dauernd dran.',
        'Längst ausgerechnet! Heute wünsch ich mir {item}!',
        '{item} kommt auf meine Liste, nicht auf deine Rechnung!',
        'Dreimal nachgerechnet. Ich will immer noch {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ähm … deine Gegengabe wartet bei mir.',
        'Ich hab eine kleine Gegengabe. Komm gern vorbei.',
        'Ich hab deine Gegengabe extra gelegt. Kommst du heute?',
        'Hm, ob dir meine Gegengabe wohl gefällt?',
        'Deine Gegengabe ist fertig. Hol sie heute gern ab.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, hallo … Suchst du etwas im Lager?',
        'Eine schiefe Kiste muss ich einfach geraderücken.',
        'Hm … nach der Zählung alles am Platz. Das beruhigt mich.',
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
        'Dein Geschenk macht mir ganz warm ums Herz.',
        'Danke … Ich kann’s schwer sagen, aber ich freu mich.',
        'Ähm, darf ich fragen, wie du gerade darauf kamst?',
        'Ich nehm’s gern. Und deine Geste vergesse ich nicht.',
        'Extra für mich ausgesucht? Das war lieb von dir.',
        'Danke … Oh, werd ich gerade rot? Wie peinlich.',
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
      return: 'Ähm … deine Gegengabe liegt bei mir. Komm gern vorbei.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Alles sicher? Dann bin ich beruhigt. Geh schön langsam.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oh, so ein Zufall, dich draußen zu treffen.',
        'Bei sauberen Stapeln dreh ich mich selbst von Weitem noch mal um.',
        'Darf ich ein Lamm streicheln, wenn es kommt? Es stößt doch nicht?',
        'Der Hof ist so viel größer als das Lager. Das ist ungewohnt.',
        'Loren klingen beim Rollen ganz anders als unsere Kistenwagen.',
        'Beim endlosen Meer wird mir etwas bange. Das kann ich nicht zählen.',
        'Auch unterwegs? Gehen wir zusammen, wenn ich dir nicht zu langsam bin?',
        'Ich weiß sogar, wo kleine Steine liegen. Fast peinlich …',
        'Bei Sonne steh ich gern eine Weile im Schatten eines Baumes.',
        'Bei Stille und einer leichten Brise bleib ich gern lange am Wasser.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen bin ich froh, wenn die Kisten drinnen stehen.',
        'Der Mantel ist etwas groß. Die Ärmel rutschen immer tiefer.',
        'Verstehst du mich trotz des Regens? Ich spreche so leise.',
        'Bei Regen würde ich Kisten an der Tür am liebsten weiterrücken.',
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
        'Ich wünsch mir schon lange {item} … Fast peinlich.',
        'Meinen Wunsch hab ich heimlich notiert. Schau, {item}.',
        'Hältst du heute bei Gelegenheit Ausschau nach {item}?',
        'Ich sag’s ganz leise … {item}. Hast du’s gehört?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe ist fertig! Rate mal, was ich gewählt hab!',
        'Hol deine Gegengabe! Ich will dein Gesicht sehen!',
        'Selbst beim Schreiben denk ich an deine Gegengabe!',
        'Ich hab’s eingekreist! Heute die Gegengabe abholen!',
        'Hier ist deine Gegengabe! Sag mir, ob sie dir gefällt!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Wow, schau! Die Flasche hat die Farbe gewechselt!',
        'Warum kommen Würmer nach Regen raus? Ich bin neugierig!',
        'Noch kurz notieren … So, was gibt’s?',
        'Versuch missglückt? Spannend! Was war anders?',
        'Wie viele Ernten erkennt man blind am Duft?',
        'Psst, nicht ans Glas! Da setzt sich was ab!',
        'Im Traum experimentiert, nach dem Aufwachen gleich notiert!',
        'Schau mal, ist das im Glas blau oder violett?',
        'Schon wieder ein Heft voll! Ich brauch ein neues!',
        'Gibt’s was Seltsames vom Hof? Erzähl mal!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wow, für mich? Wie komm ich zu der Ehre?',
        'Mein Herz klopft schneller! Darf ich mal mitzählen?',
        'Danke! Darf ich’s ganz klein ins Heft zeichnen?',
        'Eine Frage! Worauf achtest du beim Aussuchen zuerst?',
        'Wie kamst du gerade darauf? Was für eine Überraschung!',
        'Danke! Das schreib ich ganz vorn ins Heft!',
        'Lass mal sehen … Wow, wo hast du das gefunden?',
        'Was wollt ich fragen? Vor Freude glatt vergessen!',
        'Ich freu mich so! Kommst du wieder vorbei?',
        'Danke! Ob die Skala für so viel Freude reichen würde?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, das ist es! Wo hast du das gefunden?',
        'So oft gezeichnet! Schau, genau auf dieser Seite!',
        'Erst mal tief atmen … Nein, ich kann nicht ruhig bleiben!',
        'Sogar mein Wunsch! Wie merkst du dir das alles?',
        'Toll! Den Moment schreib ich gleich auf!',
        'Die Seite kriegt einen Stern. Dann find ich sie sofort!',
        'So oft vorgestellt, und jetzt ist’s noch viel schöner!',
        'Danke! Wunsch erfüllt, wieso hab ich noch mehr Fragen?',
        'Mein Herz rast! Soll ich das auch notieren?',
        'Sag mal, wie lang hat’s vom Finden bis hierher gedauert?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ich hab deine Gegengabe versteckt. Komm sie holen!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du’s? Na, wie gefällt’s dir?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Draußen forsch ich auch! Schon mal Ameisen Riesenlasten tragen sehen?',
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
        'Im Regen kriechen Schnecken raus. Wohin bloß mit dem Haus?',
        'Ich hab Regen aufgefangen! Mal sehen, was alles drin ist!',
        'Bei Gewitter zähl ich die Sekunden zwischen Blitz und Donner. Du auch?',
        'Kommt danach ein Regenbogen? Ich will messen, wie breit er ist!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ich will {item} erforschen. Am liebsten heute!',
        '{item} hab ich schon gezeichnet. Jetzt hätt ich’s gern!',
        'Wie sehr würd ich mich wohl über {item} freuen?',
        'Was steht auf meinem Wunschzettel? Hihi, {item}!',
        'Warte, ich hab’s! Heute wünsch ich mir {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hm? Ah, laut Heft wartet deine Gegengabe noch.',
        'Die Gegengabe ist fertig … Ja, heute stimmt.',
        'Die Gegengabe ist für dich. Hab’s gerade geprüft.',
        'Wo stand die Gegengabe … Ah, heute kannst du sie holen!',
        'Ich hab eine Gegengabe für dich. Denk unterwegs dran.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hm … oh, du bist da? Ich war mitten im Grübeln.',
        'Dreimal dasselbe. Zufall? Ich probier’s noch mal.',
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
        'Danke. Ich leg mein Heft erst sicher ab.',
        'Wie kamst du darauf? Ach, ich bohre nicht nach. Danke!',
        'Danke. Ich seh mir alles gern unter der Lupe an.',
        'Danke … Ich war in Gedanken. Verzeih bitte.',
        'Ich nehm’s gern … Und freu mich wirklich sehr.',
        'Das notier ich mir neben all den Versuchen.',
        'Du denkst an mich? … Ich meine, danke für die Mühe.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nanu, genau daran hab ich gedacht!',
        'Moment, noch mal genau hinsehen … Ja, das ist es!',
        'Hehe … Verzeih, ich muss vor Freude lachen.',
        'Ich wollte selbst suchen, sobald die Forschung ruht.',
        'Seltsam, so lange erhofft und doch überrascht.',
        'Welche Überraschung … Ich muss meine Gedanken ordnen.',
        'Das wünsch ich mir seit Tagen. Vielen Dank!',
        'Vor Freude hab ich mein Problem ganz vergessen.',
        'Mir fällt keine schöne Dankesrede ein … Danke dir!',
        'Vielen Dank. Ich werde gut darauf aufpassen.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ich hab die Gegengabe nicht vergessen. Komm heute vorbei.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Alles sicher? Gut, dann bin ich beruhigt.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hm, selbst beim Gehen grüble ich meistens noch.',
        'Ruht ein Schaf immer am selben Ort, ist das noch Zufall?',
        'Der Abstand zwischen den Wellen … Ach, ich zähle schon wieder.',
        'Wie schnell ziehen Wolken? Zum Messen fehlt mir ein Bezugspunkt.',
        'Wie viel lauter ist eine volle Lore? Mein Gehör genügt da nicht.',
        'Wie viel kühlt der Teich über Nacht ab? Ich muss das mal messen.',
        'Beim Denken wirkt der Weg kürzer. Geh ich schneller oder träume ich?',
        'Wachsen Blätter paarweise oder versetzt? Erst prüfen, dann notieren.',
        'Gehen regt das Denken an. Bei mir zumindest, mehrmals erprobt.',
        'Du links, ich rechts … Kein tieferer Sinn, nur Gewohnheit.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Oh, es regnet … Vor lauter Grübeln gar nicht bemerkt.',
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
        'In meinem Heft hab ich hinter {item} drei Fragezeichen gesetzt.',
        '{item} – vielleicht klärt sich damit meine Frage.',
        'Etwas verlegen macht’s mich … Ich hätte gern {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He, denk an die Gegengabe! Extra für dich aufgehoben!',
        'Deine Gegengabe wartet. Nun hol sie schon ab!',
        'Hände frei? Ich lass erst los, wenn du sie festhältst!',
        'Sorgfältig gewählt! Ob’s dir gefällt? Sieh selbst!',
        'Erst nimmst du die Gegengabe, dann sind die Kunden dran.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Dich erkennt man am Schritt! Pah, ich hör halt gut.',
        'Knoten lernen? Hand her, langsam einmal rum.',
        'Etikett nach außen! Muss ich dir das auch noch zeigen?',
        'Setz dich! Mir tun vom Zusehen schon die Beine weh!',
        'Wer soll das lesen? Schreib groß, Papier hab ich genug.',
        'Nasse Sohlen? Tuch an der Tür! Ich fang dich nicht auf!',
        'Spitze Ecke? Ich falt sie um, eh du dich schneidest!',
        'Ich drück nur das Siegel an! Wer liest schon heimlich mit?',
        'Wird mein Knoten locker, komm zu mir! Wird er aber nicht.',
        'Da bist du? Heißer Tee muss abkühlen. Ich mach das schon.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Für … Kiri? Ans Annehmen muss ich mich gewöhnen. Danke!',
        'Ich dachte, du willst was verschicken! Danke dir.',
        'Das kommt nicht ins Geschäftsbuch! Das ist für mich!',
        'Na gut, ich nehm’s. Halt, ich wollte noch Danke sagen!',
        'Extra für mich? Komm rein, trink wenigstens was!',
        'Gerade noch passabel … Na gut, echt schön! Nehm ich!',
        'Ich prüf nur die Hände auf Siegelwachs! Ich mag’s doch!',
        'Selbst ausgesucht? Dann … ganz ehrlich, danke.',
        'Ja, ich notier das Datum! Darf ich mich nicht freuen?',
        'Hab’s! Ich grins doch nicht … Na gut, ein bisschen.',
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
        'Dein Name kommt hinten drauf. Damit ich weiß, wem ich danke!',
        'Tauschen? Niemals! Hast du doch extra ausgesucht!',
        'Genau das wollte ich! Danke … Das sag ich gern zweimal!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hol die Gegengabe, sonst denk ich ständig dran!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hast du’s? Sag mir, ob’s dir gefällt. Nur so!',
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
        'Bei Regen zu spät? Gleich Bescheid sagen! Warten lässt man keinen!',
        'Geh um Pfützen rum! Bei nassen Schuhen sag nicht, ich wär schuld!',
        'Wenn Regen aufs Paket prasselt, wird mir ganz eng ums Herz.',
        'Mein Mantel hat einen Doppelknoten. Falls du einen trägst, bind ihn fest!',
        'Klingt schön, der Regen … Als ob ich länger bleiben wollte!',
        'Nasse Schuhe? Gleich wechseln, wehe, du erkältest dich!',
        'Nach dem Regen Tee am Schalter? … Liegt halt auf dem Weg!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pah, ich denk doch nicht an {item} … Na gut, ein wenig!',
        'Auf meinem Zettel steht {item} … He, nicht vorlesen!',
        '{item} – ich denk nur ab und zu dran. Nicht jeden Tag!',
        'Über {item} würd ich … na gut, mich freuen!',
        'Was ich will? {item}. Ich sag’s nur einmal!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Komm vor dem Gehen vorbei. Deine Gegengabe ist bereit.',
        'Ein Zettel in der Mappe erinnert mich an deine Gegengabe.',
        'Deine Gegengabe geb ich dir gern persönlich.',
        'Seit deinem Geschenk denk ich an die Gegengabe.',
        'Komm heute, wenn’s dir passt. Die Gegengabe wartet.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Schön, dass du da bist. Dein Stuhl ist noch frei.',
        'Erzähl in Ruhe. Die Mappe lass ich noch offen.',
        'Eine Oma plauderte eine halbe Stunde für ein Tütchen Salz.',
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
        'Wie … wie hast du gerade das gefunden? So unerwartet!',
        'Vor Freude weiß ich gar nicht mehr, was ich sagen wollte.',
        'Genau das … Darauf hab ich so lange gewartet.',
        'Entschuldige, mir ist ganz warm und die Worte fehlen.',
        'Du hast meinen kleinen Wunsch so ernst genommen.',
        'Als Kind wartete ich vergebens. Diesmal … endlich!',
        'Danke … Von tausend Worten bleibt das ehrlichste.',
        'Lass mich noch in Ruhe schauen. Es gefällt mir so sehr.',
        'Ich muss mich kurz setzen … Setz dich doch zu mir.',
        'Sonst höre ich Wünsche. Heute erfüllt sich meiner … Danke.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Hol sie heute in Ruhe ab.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Jetzt hast du’s von mir. Das beruhigt mich sehr.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Selbst draußen denk ich an die Aufträge in der Mappe. Aus Gewohnheit.',
        'Wir haben Zeit beim Gehen. Erzähl mir in Ruhe, was dich bewegt.',
        'Wenn Räder rollen, denke ich an die Wartenden. Hören sie’s auch?',
        'Kommt ein Schiff in Sicht, frag ich mich, wer am Ufer wartet.',
        'Blökt mich ein Lamm an, höre ich es an. Vielleicht hat’s was zu sagen.',
        'Bei Lieferwegen zählt für mich zuerst der Zustand, dann die Länge.',
        'Auch bei Sonne nehme ich zur Sicherheit die Regenplane mit.',
        'Hast du viel zu tun? Nimm dir trotzdem Zeit zum Ausruhen.',
        'Bei jeder Kiste hoffe ich auf ein „Genau das hab ich mir gewünscht“.',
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
        'Ich hab auch einen Wunsch … Ich hätte gern {item}.',
        'Hältst du heute bei Gelegenheit Ausschau nach {item}?',
        'Auf {item} hoffe ich insgeheim schon seit Tagen.',
        '… {item}. Verzeih, ich hab nur laut gedacht.',
        '{item} – das würde den Tag für mich schön machen.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Sterne wählen dich! Hol dir meine Gegengabe.',
        'Ich hab dir einen Stern aufs Paket gemalt. Schau mal!',
        'Streck die Hand aus! Dann bricht das Siegel am Paket.',
        'Endlich! Ich halte Wache bei deinem Geschenk.',
        'Bei meinem Sternenstab! Das ist nur für dich.',
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Wie gerufen! Mein Sternenstab ist auch wach!',
        'Ein Holzhammer? Seit wann kann der zaubern?',
        'Wo siehst du gern Sterne? Da bau ich ein Dachfenster.',
        'Der Zauberkreis… äh, das ist mein Fundamentplan.',
        'Dem Balken fehlt ein halber Zoll. Miss ruhig nach.',
        'Du fandest mich cool? … Sag das noch mal.',
        'Ich seh’s voraus… Das Dach muss einen Fuß weiter raus.',
        'Hörst du das Holz? Es sagt, der Nagel ist locker.',
        'Wenn mein Auge erwacht… He, lass die Augenklappe!',
        'Was willst du bauen? Den Spruch hab ich schon.',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Im Namen der Sterne nehme ich dein Geschenk an!',
        'Für mich? Jetzt hab ich den Spruch vergessen!',
        'Ich mag es sehr. Komm mal näher… Danke.',
        'Dein Geschenk braucht den besten Platz. Am Fenster?',
        'Das sahen nicht mal die Sterne voraus. Danke!',
        'Ich leg den Stab weg. Das nehm ich mit beiden Händen.',
        'Woher wusstest du, dass ich ’ne Zeichenpause brauch?',
        'Wie soll ich es nennen? Wie wär’s mit Morgenstern?',
        'Hab ich so gegrinst? Ich mag’s wirklich.',
        'Danke! Der Tag kriegt einen Stern im Kalender.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau das! Mein Wunschzauber wirkt… Danke!',
        'Nur die Sternschnuppe wusste es! Woher weißt du’s?',
        'Du hast es gefunden! Darf ich’s drücken und grinsen?',
        'Ich wollte feierlich danken, aber ich freu mich so!',
        'Du erfüllst mir meinen Wunsch! Zauberst du auch?',
        'Zehn Skizzen gingen schief. Du bringst das Original!',
        'Genau das! Unser Bund hat ab jetzt höchsten Rang!',
        'Endlich halte ich es in den Händen. Danke dir.',
        'Du hast es erraten! Verrät mich die Augenklappe?',
        'Der Schatz meiner Träume… Kneif mich schnell!',
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe ist bereit. Brich das Sternensiegel!',
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Du hast es! Bei den Sternen, ich bin nicht rot!',
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ich hab dir was eingepackt. Pack’s aus!',
        'Hier, für dich. Ich hab die Schleife dreimal gebunden.',
        'Hast du kurz Zeit? Ich geb’s dir gern persönlich.',
        'Hol dir dein Geschenk. Ich hab so lang gesucht.',
        'Dein Paket liegt beim Hasen. Die Bänder passen!',
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hallo! Ich leg den Balken ab, sonst stoß ich dich.',
        'Sitzt die Schleife von meinem Häschen schief?',
        'Ich will ein Spalier für rosa Kletterrosen bauen.',
        'Schau, der Holzspan rollt sich wie eine Rose!',
        'Den Balken trag ich. Hütest du die Hasenohren?',
        'Eine Schaukel für zwei im Garten… Sitzt du bei mir?',
        'Welches Rosa magst du? Ich mag das der Pfirsichblüte.',
        'Ich baute dem Hasen aus Resten einen Schaukelstuhl.',
        'Fühl mal, die Lehne ist glatt wie ein Blütenblatt.',
        'Zwei Herzen in die Bank schnitzen… Ist das zu süß?',
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Danke! Ich klopf mir erst die Späne von den Händen.',
        'Für mich? Ich dachte, ich soll mit anpacken.',
        'Extra für mich ausgesucht? Mir glühen die Wangen.',
        'Ich liebe es! Schau mal her, kleines Häschen.',
        'Warte kurz, ich will beide Hände dafür frei haben.',
        'Danke, dass du an mich denkst! Jetzt hab ich Kraft.',
        'Für mich? Ich weiß gar nicht, wohin mit den Händen.',
        'Ich leg’s weiter weg, damit keine Späne drankommen.',
        'Jetzt hab ich nur gegrinst. Danke fürs Geschenk!',
        'Du hast Geschmack! Mir gefiel es auf Anhieb.',
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Genau das! Letzte Nacht hab ich davon geträumt.',
        'Du weißt noch, was ich wollte… Das freut mich so.',
        'Endlich! Mein Herz klopft lauter als mein Hammer!',
        'Mein Wunsch wird wahr! Darf ich dich umarmen?',
        'Ich hab’s dem Hasen zugeflüstert. Hast du’s gehört?',
        'Mein größter Wunsch! Ich muss mich kurz setzen.',
        'Ich hätte nie gedacht, dass ich mich so freuen würde!',
        'Genau das! Danke, mir schwitzen schon die Hände.',
        'Wie hast du’s gefunden? Erzähl von Anfang an.',
        'Das schreib ich auf. Du hast mir einen Traum erfüllt.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Dein Paket hat ein rosa Band. Hol’s dir ab!',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Du nimmst es! Beim Balkenheben bin ich ruhiger.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Deine Gegengabe! Kostet keinen Heller, greif zu!',
        'He, hol deine Gegengabe! Nur keine falsche Scheu!',
        'Deine Gegengabe hat kein Preisschild. Nur für dich!',
        'Ran an die Gegengabe! Unter Freunden, haha!',
        'Deine Gegengabe aus dem Norden! Schau sie dir an!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, woher willst du Geschichten hören? Ich komm weit rum!',
        'Im Handel red ich Klartext. Frag ruhig drauflos!',
        'Kupfer als Silber anbieten? Ha, bin ich blind?',
        'Drei Tage unterwegs, da werden die Sohlen dünn!',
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
        'Das ist zu gut fürs Verkaufsregal!',
        'Die Wahl lob selbst ich als alte Händlerin. Danke!',
        'Nehm ich gern! Den Gefallen merk ich mir!',
        'Danke! Meinen Geschmack ganz genau getroffen!',
        'Ich prüf jede Ware. Deine Geste ist auf den ersten Blick echt!',
        'Das nehm ich an und verkauf’s für keinen Preis!',
        'Danke! Dafür hat sich der weite Weg gelohnt!',
        'Was für ein Blick! Messen wir uns mal im Aussuchen!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, das ist es! Wo hast du das aufgetrieben?',
        'So weit gereist, und dein Geschenk gefällt mir am besten!',
        'Du findest ja mehr als ich auf all meinen Reisen!',
        'Lass sehen … Echte Ware, zweifellos!',
        'Für keinen Preis verkauf ich das, auch keinem König!',
        'Haha, kein großer Handel macht mich so froh!',
        'Nach all den Jahren unterwegs staun ich noch über dich!',
        'Du kennst meinen Wunsch besser als jedes Buch!',
        'Ab jetzt sind wir Freunde! Mein Wort als Selin!',
        'Danke! Daran denk ich noch auf langen Wegen und lache!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ich hab deine Gegengabe hier. Komm sie holen!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt’s fest! Kostet dich wirklich nichts!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Eine Runde plaudern und nebenbei die Marktlage erkunden!',
        'Ich liebe das Gut. Hier seh ich, wie gute Ware entsteht!',
        'Wolle prüf ich genau. Aus der Ferne urteile ich nicht!',
        'Legt ein Schiff an, will ich als Erste die seltene Ware sehen!',
        'Bei Erz hab ich Lehrgeld gezahlt. Erst prüfen, dann verhandeln!',
        'Über welche Ware willst du was hören? Raus damit!',
        'So weit ich auch reise, aufs Gut komm ich immer gern zurück!',
        'Wer meine Preise drücken will, beißt auf Granit!',
        'Komm ich mal wieder nach Osten, schau ich, welche Stoffe gefragt sind!',
        'Bei gutem Licht zeigt sich die Qualität der Ware!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bei Regen zieh ich unterwegs zuerst die Plane richtig fest!',
        'Plaudern wir im Regen! Von meinen Reisen hab ich viel zu erzählen!',
        'Den Mantel hab ich im Süden eingetauscht. Absolut dicht!',
        'Bei Regen lieber Umwege, als im Schlamm stecken zu bleiben!',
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
          'Kommt her! Geschichten von unterwegs gibt’s hier genug!',
          'Wer vorbeikommt, grüßt doch mal! Meine Stimme trägt, was?',
          'He, du da! Ja, genau du! Komm doch mal rüber!',
          'Ich bin Selin und sag’s überall! Preise gehören klar genannt!',
          'Ausrufer brauchen eine kräftige Stimme und scharfe Augen!',
          'An dem Winken erkennt man mich, Selin, eine halbe Straße weit!',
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
        'Mein Wunsch ist kein Geheimnis! Na, {item}!',
        'Hast du {item}? Genau darauf hoffe ich!',
        'So weit ich reise, mein Wunsch bleibt {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Die Gegengabe ist fertig. Komm heute vorbei.',
        'Deine Gegengabe gibt’s kostenlos und ohne Feilschen.',
        'Hol die Gegengabe. Dafür brauch ich keine Waage.',
        'Heute denk ich extra für dich dran. Hol deine Gegengabe.',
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
        'Falsche Gewichte? Gestern bat ich so jemanden höflich hinaus.',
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
        'Nehm ich gern. Nächstes Mal halt ich den Tee warm.',
        'Danke … Ganz ehrlich und diesmal ohne Scherz.',
        'Nun schuld ich dir was? Die Schuld trag ich gern.',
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
        'Na gut, du gewinnst. Ich geb mich gern geschlagen!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deine Gegengabe wartet hier. Komm heute gern vorbei.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Halt’s fest! Meine Dankbarkeit hat Gewicht!',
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
        'Drei Lagen Stoff um die Waage. Sie trägt mehr als ich!',
        'Zweimal geflickt, und der Regenmantel hält immer noch dicht.',
        'Bei Regen raste ich gern öfter. Die Waage hört den Tropfen mit mir zu.',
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
          'Mach’s gut … Na, winkst du auch zurück?',
          'Grüßen und Messing polieren brauchen beide Geduld.',
          'Kennst du die Geschichte der reisenden Waage? Komm, hör zu!',
          'Du kommst mir bekannt vor … Nur Spaß. Setz dich zum Plaudern!',
          'Einmal gewinkt und schon kennen wir uns, ob neu oder vertraut.',
          'Faire Preise und ehrliches Gewicht. Dazu steh ich seit zehn Jahren!',
          'Wink ich öfter, gewinn ich vielleicht noch neue Freunde!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ganz nebenbei und doch im Ernst, ich hätte gern {item}.',
        'Die Waage kennt meinen Wunsch. Hör mal, {item}.',
        'Selbst auf Reisen denke ich noch an {item}.',
        'Nur beim Handel feilsche ich. Ich wünsch mir {item}.',
        'Was ich mitnehmen möchte? Ehrlich, {item}!',
      ],
    },
  },
};
