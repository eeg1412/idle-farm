// 标准德语（de-DE），适用于所有德语用户。管理员帮助正文、页面提示与强调词。
// 「」内为按钮或页面名称，界面按「」自动标红；译文中按钮名称须与对应按钮文字一致，并保留可识别的引号。
// 「管理员气泡」：320 逻辑像素竖屏下管理员横幅气泡，文字宽约 165px，基准 14px 字，3 行内放下，超出整体缩小字号；
// 单行约全角 11／半角 21，故正文上限写作「多行，单段建议全角 33 以内（管理员气泡）」。
// 参数：{slot} 为「第 N 个 设施」短语（见 format.slot）；{name}、{item} 为物品名；{purchase}、{button} 为按钮名；
// {place} 为设施名或页面名；{target} 为目标等级；{what} 为扩建对象（addMore）或研究可解锁的对象类别（见 research.targets）；{minutes}、{left} 为已格式化数字；{branch} 为来源分类名；
// {next} 为下一项任务的完整引导句；{text} 为引导正文。
export default {
  format: {
    // 用途：引导句中的工位序号短语，{index} 为序号，{place} 为设施名，如「第2个料坊位」｜上限：全角 8／半角 14
    slot: '{place} {index}',
  },
  // 用途：引导句中的设施名称，按设施种类 C 田地／L 畜牧／F 鱼塘／M 矿洞／I 料坊／P 工房｜上限：全角 4／半角 8
  places: { C: 'Feld', L: 'Stall', F: 'Fischteich', M: 'Bergwerk', I: 'Verarbeitungsplatz', P: 'Fertigungsplatz' },
  // 用途：引导句中引用的购置按钮名称，须与各生产页购置按钮文字一致｜上限：全角 6／半角 12
  purchases: { C: 'Feld kaufen', L: 'Stall kaufen', F: 'Fischteich kaufen', M: 'Bergwerk kaufen', I: 'Verarbeitungsplatz ergänzen', P: 'Fertigungsplatz ergänzen' },
  // 用途：扩建引导中的扩建对象（田地、料坊、工房）｜上限：全角 6／半角 12
  additions: { C: 'ein Feld', I: 'einen Verarbeitungsplatz', P: 'einen Fertigungsplatz' },
  // 用途：引导句中引用的空位排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  assignments: { C: 'Aussäen', L: 'Zucht beginnen', F: 'Zucht beginnen', M: 'Abbauen', I: 'Rezept wählen', P: 'Rezept wählen' },
  // 用途：引导句中引用的更换排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  replacements: { C: 'Anbau wechseln', L: 'Tierart wechseln', F: 'Tierart wechseln', M: 'Mineral wechseln', I: 'Rezept wechseln', P: 'Rezept wechseln' },
  buttons: {
    // 用途：引导句中引用的「批量管理」按钮名称，须与生产页按钮文字一致｜上限：全角 5／半角 10
    batchManage: 'Sammelverwaltung',
    // 用途：工位缺料提示中引用的「查看来源」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    viewSource: 'Quellen anzeigen',
    // 用途：工位闲置提示中引用的「选择配方」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    chooseRecipe: 'Rezept wählen',
  },
  emphasis: {
    // 用途：买卖未开放提示中额外标红的词，须与行脚商页买入／卖出条件卡标题（merchant.gate.title）一致｜上限：全角 6／半角 12
    merchantConditions: "Handelsbedingungen",
  },
  // 用途：田地／畜牧／鱼塘／矿洞页尚无设施时提示中额外标红的词（未出现在正文中的词不显示）｜上限：每项全角 6／半角 12
  facilityEmphasis: {
    field: ['Feld kaufen', 'Samen säen', 'Saat in die Erde', 'ein Feld dazukaufen'],
    livestock: ['Stall kaufen', 'ein Tierchen aussuchen', 'passendes Tier', 'einen Stall bauen', 'einen Stall dazubauen'],
    fish: ['Fischteich kaufen', 'einen Fisch aussuchen', 'Fischart', 'einen Teich anlegen', 'einen Teich dazu'],
    mine: ['Bergwerk kaufen', 'Mineral wählen', 'Mineral', 'ein Bergwerk kaufen', 'ein Bergwerk einrichten'],
  },
  // 排产、购置、升级引导。robot 为夜班代工机器人（男女共用）；其余按角色与性别。
  // 缺少的条目由代码按固定规则回退（addMore 用本角色 buy，其他用 tasks 同性别），各语言保持与简体中文相同的键集合。
  production: {
    robot: {
      // 用途：机器人·尚无生产位置时的购置引导（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buy: 'Kein Produktionsplatz. 「{purchase}」 wählen, Preis prüfen und 「Kauf bestätigen」 drücken.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'Ein weiterer Platz ist nötig. 「{purchase}」 wählen, Preis prüfen und 「Kauf bestätigen」 drücken.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Ausbauziel: {what}. 「{purchase}」 wählen, Preis prüfen und 「Kauf bestätigen」 drücken.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Guthaben zu niedrig. Im Lager Waren 「Verkaufen」, dann erneut 「{purchase}」 wählen.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Für den Ausbau fehlt Gold. Im Lager Waren 「Verkaufen」, dann 「Sammelverwaltung」 öffnen.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: '{slot} frei. Unter 「{button}」 den Eintrag 「{name}」 wählen.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} frei. Unter 「{button}」 eine Sorte wählen.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 gesperrt. In der Forschung 「Einmal forschen」 drücken, nach dem Treffer zurückkehren.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: '「{name}」 in Produktion. Bei Ablauf geht die Charge ins Lager und zählt für die Aufgabe.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: '「{name}」 eingeplant. Start und Einlagerung erfolgen automatisch, sobald Material da ist.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '{slot} braucht 「{item}」. Mit 「Quellen anzeigen」 beschaffen. 「{name}」 startet dann automatisch.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: '{slot} braucht 「{item}」. Mit 「Quellen anzeigen」 beschaffen. Die Charge startet dann automatisch.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} in Bereitschaft. Mit 「Rezept wählen」 die Produktion festlegen.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Ziel: {place} auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: 'Ausbau für {place} verfügbar. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Zuerst brauchen wir Platz. Tippe auf 「{purchase}」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bau noch einen Platz. Tippe auf 「{purchase}」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Ergänze {what}. Tippe auf 「{purchase}」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Es fehlt noch etwas Gold. Im Lager ein paar Waren 「Verkaufen」 und dann 「{purchase}」 wählen.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold. Im Lager ein paar Waren 「Verkaufen」 und dann 「Sammelverwaltung」 öffnen.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} passt gut. Tippe auf 「{button}」 und wähle 「{name}」.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt. Tippe in der Forschung auf 「Einmal forschen」 und komm zurück, wenn es klappt.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft schon. Sobald die Charge im Lager ist, zählt sie.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Ist alles da, startet die Charge und kommt von allein ins Lager.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} braucht 「{item}」. Tippe auf 「Quellen anzeigen」. Sobald alles da ist, startet 「{name}」.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} braucht 「{item}」. Tippe auf 「Quellen anzeigen」. Sobald alles da ist, startet die Charge.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} soll auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Mehr Ertrag für {place}! Tippe auf 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Es fehlt ein Produktionsplatz. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Ergänze einen Platz. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Ergänze {what}. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Zu wenig Gold. Im Lager Waren 「Verkaufen」, dann 「{purchase}」 wählen.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt Gold. Im Lager Waren 「Verkaufen」 und dann 「Sammelverwaltung」 öffnen.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 kommt auf {slot}. Über 「{button}」 auswählen.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Entsperre erst 「{name}」: In der Forschung 「Einmal forschen」 wählen, nach dem Treffer zurück.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft. Warte den Countdown ab. Die Aufgabe zählt den Eingang im Lager.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Mit Material startet die Charge und geht von selbst ins Lager.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} braucht 「{item}」. Über 「Quellen anzeigen」 beschaffen, dann startet 「{name}」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} braucht 「{item}」. Über 「Quellen anzeigen」 beschaffen, dann startet die Charge.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ziel: {place} auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} ist ausbaubar. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」. Alles auf einmal.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mit einem weiteren Feld können wir mehr anbauen. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Für das Feld fehlt noch etwas Gold. Im Lager Waren 「Verkaufen」 und mit genug Gold wieder 「{purchase}」 wählen.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold. Im Lager Waren 「Verkaufen」 und dann 「Sammelverwaltung」 öffnen.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} liegt brach. Tippe auf 「{button}」 und säe 「{name}」 aus.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für 「{name}」 fehlt das Saatgut. Tippe in der Forschung auf 「Einmal forschen」, vielleicht klappt es!',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst. Warte den Countdown ab. Die Ernte kommt von allein ins Lager.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Sobald alles bereit ist, geht’s los. Die Ernte kommt von allein ins Lager.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen ein Feld auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ausgebaute Felder bringen mehr Ernte. Tippe auf 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Kauf ein Feld dazu. Tippe auf 「{purchase}」, sieh genau auf den Preis und wähle 「Kauf bestätigen」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Das Gold reicht noch nicht. Im Lager erst Waren 「Verkaufen」, dann 「{purchase}」 wählen.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt Gold. Erst im Lager Waren 「Verkaufen」, dann 「Sammelverwaltung」 öffnen.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Schade um {slot}. Tippe auf 「{button}」 und säe 「{name}」.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Saatgut für 「{name}」 fehlt. In der Forschung 「Einmal forschen」, nach dem Treffer säen.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst, lass es in Ruhe. Nach dem Countdown geht die Ernte ins Lager.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Sobald alles da ist, geht’s los. Die Ernte kommt von allein ins Lager.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ein Feld auf Stufe {target} muss her. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Der Ausbau lohnt sich. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bau einen Stall! Tippe auf 「{purchase}」 und 「Kauf bestätigen」, dann kannst du ein Tierchen aussuchen!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Stall für mehr Tierchen! Tippe auf 「{purchase}」 und dann auf 「Kauf bestätigen」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Huch, es fehlt Gold! Im Lager Waren 「Verkaufen」 und dann schnell wieder 「{purchase}」 wählen!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt Gold! Im Lager Waren 「Verkaufen」 und dann schnell zur 「Sammelverwaltung」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} ist ganz leer! Tippe auf 「{button}」 und lass 「{name}」 einziehen!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Du willst 「{name}」 halten? Tippe in der Forschung auf 「Einmal forschen」 und hol es dir!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 lässt es sich schmecken! Nach dem Countdown kommt der Ertrag von allein ins Lager.',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant! Sobald alles da ist, geht’s los. Der Ertrag kommt von allein ins Lager!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ein Stall auf Stufe {target}! In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Zeit für den Stallausbau! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」. Fertig!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bau zuerst einen Stall für die Tiere. Tippe auf 「{purchase}」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mit einem Stall mehr haben die Tiere Platz. Tippe auf 「{purchase}」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Es fehlt etwas Gold. Im Lager Waren 「Verkaufen」, dann in Ruhe 「{purchase}」 wählen.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt etwas Gold. Im Lager Waren 「Verkaufen」, dann in Ruhe 「Sammelverwaltung」 öffnen.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} ist noch leer. Wie wär’s mit 「{name}」? Über 「{button}」 auswählen.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt. In der Forschung 「Einmal forschen」 tippen, nach dem Treffer halten.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst in Ruhe heran. Nach dem Countdown kommt der Ertrag von allein ins Lager.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Sobald alles da ist, geht’s los. Der Ertrag kommt von allein ins Lager.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ein Stall soll auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Mit dem Ausbau gibt’s mehr Ertrag. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Kauf erst den Teich, um die Fische kümmere ich mich! 「{purchase}」 und dann 「Kauf bestätigen」!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Teich? Den schaffe ich auch! Tippe auf 「{purchase}」 und dann auf 「Kauf bestätigen」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Zu wenig Gold? Im Lager Waren 「Verkaufen」 und wieder 「{purchase}」 wählen!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Zu wenig Gold für den Ausbau? Im Lager Waren 「Verkaufen」 und dann 「Sammelverwaltung」 öffnen!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'In {slot} kommt 「{name}」! Tippe auf 「{button}」 und wähle den Fisch!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt. Tippe in der Forschung auf 「Einmal forschen」, dann züchte ich es!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst schon. Ich bleibe dran! Nach dem Countdown geht der Ertrag ins Lager.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant! Sobald alles da ist, geht’s los. Danach kommt der Ertrag ins Lager.',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ein Teich auf Stufe {target}! In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」. Los!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Die Teiche sind ausbaubar! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」. Alles auf einmal!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Die Fische brauchen einen Teich. Tippe auf 「{purchase}」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Ein Teich wird eng, graben wir noch einen. Tippe auf 「{purchase}」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Dein Geldbeutel ist flacher als der Teich. Im Lager Waren 「Verkaufen」, dann 「{purchase}」 wählen.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Der Geldbeutel gibt den Ausbau noch nicht her. Im Lager Waren 「Verkaufen」, dann 「Sammelverwaltung」 öffnen.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} ist so leer, dass es hallt. Setz 「{name}」 ein. Tippe auf 「{button}」.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist gesperrt, da beißt nichts an. In der Forschung 「Einmal forschen」 und Glück versuchen.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst. Hetzen hilft beim Schwimmen auch nicht. Nach dem Countdown kommt der Ertrag ins Lager.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Ist alles da, geht’s los. Zum Einlagern brauchst du keinen Kescher.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Diesmal braucht’s einen Teich auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Die Teiche sind ausbaubar, schön. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」. Ein Gang.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '… Erst ein Bergwerk. 「{purchase}」, 「Kauf bestätigen」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '… Noch ein Bergwerk. 「{purchase}」, 「Kauf bestätigen」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Zu wenig Gold. … Im Lager Waren 「Verkaufen」. Dann 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt Gold. … Im Lager Waren 「Verkaufen」. Dann 「Sammelverwaltung」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot}. Tippe auf 「{button}」. Wähle 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 … gesperrt. Forschung, 「Einmal forschen」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wird abgebaut. Countdown abwarten. Geht von selbst ins Lager.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Sobald alles da ist, geht’s los. Einlagerung automatisch.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bergwerk auf Stufe {target}. 「Sammelverwaltung」, auswählen, 「Ausbauen」, 「Ausbau bestätigen」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Bergwerke sind ausbaubar. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Zum Abbau braucht es ein Bergwerk. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Eröffne ein weiteres Bergwerk. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Zu wenig Goldmünzen. Im Lager Waren 「Verkaufen」, bis es für 「{purchase}」 reicht.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlen Goldmünzen. Im Lager Waren 「Verkaufen」, dann 「Sammelverwaltung」 öffnen.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Abbau in {slot}. Tippe auf 「{button}」 und wähle 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kann noch nicht abgebaut werden. In der Forschung 「Einmal forschen」, nach dem Treffer zurück.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wird abgebaut. Lass es laufen. Nach dem Countdown geht der Ertrag von allein ins Lager.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Mit allen Materialien startet der Abbau. Der Ertrag geht automatisch ins Lager.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ein Bergwerk auf Stufe {target}. In 「Sammelverwaltung」 auswählen, 「Ausbauen」, Preis prüfen und 「Ausbau bestätigen」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ausbau bringt mehr Ertrag. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, Preis prüfen, 「Ausbau bestätigen」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Ein Platz fehlt. 「{purchase}」, 「Kauf bestätigen」, los geht’s.',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Gold fehlt. Im Lager Waren 「Verkaufen」, dann 「{purchase}」.',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt Gold. Im Lager Waren 「Verkaufen」, dann 「Sammelverwaltung」.',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 kommt auf {slot}. Tippe auf 「{button}」 und wähle es.',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist gesperrt. Forschung, 「Einmal forschen」.',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft. Countdown abwarten. Geht von selbst ins Lager.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Sobald alles da ist, geht’s los. Einlagerung automatisch.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} braucht 「{item}」 für 「{name}」. Über 「Quellen anzeigen」 beschaffen, dann geht’s los.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} braucht 「{item}」. Über 「Quellen anzeigen」 beschaffen, dann geht’s los.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} steht still. Tippe auf 「Rezept wählen」 und such eins aus.',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} ist ausbaubar. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」. Fertig.',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Für eine weitere Charge brauchen wir einen Platz. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Für den Platz fehlt noch Gold. Im Lager Waren 「Verkaufen」 und mit genug Gold wieder 「{purchase}」 wählen.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold. Im Lager Waren 「Verkaufen」 und dann 「Sammelverwaltung」 öffnen.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Mach 「{name}」 zuerst auf {slot}. Tippe auf 「{button}」 und wähle das Rezept aus der Liste.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Das Rezept für 「{name}」 fehlt. Tippe in der Forschung auf 「Einmal forschen」 und komm nach dem Treffer zurück.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ist in Arbeit und braucht noch etwas Zeit. Nach dem Countdown geht die Charge von allein ins Lager.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist ausgewählt. Sobald alles da ist, läuft die Charge und geht von allein ins Lager.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} braucht noch 「{item}」. Tippe auf 「Quellen anzeigen」. Sobald alles da ist, startet 「{name}」.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} braucht noch 「{item}」. Tippe auf 「Quellen anzeigen」. Sobald alles da ist, startet die Charge.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was soll auf {slot} entstehen? Tippe auf 「Rezept wählen」 und stell das Material zusammen.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für die Aufgabe braucht es {place} auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} kann mehr je Charge liefern. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Ergänze einen Fertigungsplatz. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Zu wenig Goldmünzen. Im Lager Waren 「Verkaufen」 und dann wieder 「{purchase}」 wählen.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlen Goldmünzen. Im Lager Waren 「Verkaufen」 und dann 「Sammelverwaltung」 öffnen.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Die Arbeitsfläche von {slot} ist sauber. Fertige 「{name}」. Über 「{button}」 auswählen.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für 「{name}」 fehlt das Rezept. In der Forschung 「Einmal forschen」 wählen.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ist in Arbeit. Lass es laufen. Nach dem Countdown kommt die Ware von allein ins Lager.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht fest. Sobald alles da ist, geht’s los. Die Ware kommt von allein ins Lager.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} braucht 「{item}」. Über 「Quellen anzeigen」 beschaffen, dann geht’s los.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} ist frei. Lege fest, was hier entsteht. Tippe auf 「Rezept wählen」.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ziel: {place} auf Stufe {target}. In 「Sammelverwaltung」 auswählen, 「Ausbauen」, Preis prüfen, 「Ausbau bestätigen」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ausbau bringt mehr Ertrag für {place}. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, Preis prüfen, 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Für eine weitere Charge brauchst du einen Fertigungsplatz. Tippe auf 「{purchase}」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt Gold, dann im Lager Waren 「Verkaufen」 und mit genug Gold 「{purchase}」 wählen.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Fehlt Gold für den Ausbau, dann im Lager Waren 「Verkaufen」 und danach 「Sammelverwaltung」 öffnen.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ich zeig dir 「{name}」. Tippe bei {slot} auf 「{button}」 und such das Rezept in der Liste.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Das Rezept für 「{name}」 fehlt. In der Forschung 「Einmal forschen」, nach dem Treffer loslegen.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 braucht noch etwas. Nach dem Countdown geht die fertige Ware von selbst ins Lager.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht fest. Sobald alles da ist, startet die Fertigung. Die Ware kommt automatisch ins Lager.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} braucht 「{item}」. Über 「Quellen anzeigen」 beschaffen, dann geht’s los.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was willst du lernen? {slot} ist frei. Tippe auf 「Rezept wählen」.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」. Stufe für Stufe.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Aus {place} holen wir mehr raus. 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」.',
      },
    },
  },
  // 研究引导分句：按顺序拼接 here／go／away（所在页面）、lack／points（普通研发点不足时），各为完整句。
  // {what} 为 targets 中的解锁对象类别；研究抽取有随机性，分句只说「有机会解锁」，不点名具体项目。
  // 德语：targets 采用不带冠词的复数名词，可直接接在 neue／keine 之后。
  research: {
    // 用途：研究引导分句与无品种购置提示中的解锁对象类别，按 L 牲畜／F 鱼／M 矿／IL 畜牧加工／IF 水产加工／IM 矿业加工／
    // mixed 多来源商品／product 商品｜上限：每项全角 8／半角 15
    targets: {
      L: 'Tierarten', F: 'Fischarten', M: 'Minerale', IL: 'Tierrezepte', IF: 'Fischrezepte', IM: 'Erzrezepte',
      mixed: 'Kombirezepte', product: 'Warenrezepte',
    },
    robot: {
      // 用途：机器人·在研究页时的研究操作分句｜上限：单句建议全角 30 以内（管理员气泡）
      here: 'Unter 「Forschung」 mehrmals 「Einmal forschen」 drücken. Chance auf neue {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'In der Forschung mehrmals 「Einmal forschen」 drücken. Chance auf neue {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Zu wenig Forschungspunkte. Zuerst Aufträge liefern.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Tippe hier ein paar Mal auf 「Einmal forschen」, vielleicht werden neue {what} frei.',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Tippe ein paar Mal auf 「Einmal forschen」, vielleicht werden neue {what} frei.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Forsche in der Forschung ein paar Mal, vielleicht werden neue {what} frei.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Zu wenig Forschungspunkte. Liefere erst Aufträge.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Tippe mehrmals auf 「Einmal forschen」, mit Glück werden neue {what} frei.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: '「Einmal forschen」 mehrmals tippen, mit Glück werden neue {what} frei.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'In der Forschung mehrmals forschen, mit Glück werden neue {what} frei.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Zu wenig Forschungspunkte. Erst Aufträge liefern.',
    },
  },
  // 新手任务引导，按任务 ID。robot、female、male 为通用版本（female／male 由任务管理员等未专设台词的角色使用）；
  // roles.<角色> 为该角色专设台词，缺少的条目回退到同性别通用版本。
  // orderWaiting 三种形态：无后续任务、Next 接下一项引导、Go 先说前往的页面再接引导。
  // recipeNext、collectLocked、processingLocked、mixedLocked、purchaseLocked 之后接研究引导分句；breadLack 之后接普通研发点不足分句。
  // purchaseLocked：养殖场／鱼塘／矿洞所属类别尚无已解锁品种、不能购置时，{what} 为解锁对象类别（见 research.targets），{purchase} 为购置按钮名。
  tasks: {
    robot: {
      // 用途：机器人·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Auf angenommener Auftragskarte 「Auftragsplan」, dann 「Planung bestätigen」 drücken.",
      // 用途：机器人·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Herausforderung」 annehmen. Bei ausreichendem Vorrat 「Liefern」 drücken.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Handelszug gesperrt. Rohstoff- und Zwischenproduktarten hergestellt: {count} von 10.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "「Automatisch laden」 drücken, Route wählen, 「Aufbrechen」. Nach Rückkehr 「Belohnungen abholen」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Handel gesperrt. Unter 「Kaufen」 die 「Handelsbedingungen」 prüfen.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Unter 「Kaufen」 auf 「Kauf bestätigen」 oder unter 「Verkaufen」 auf 「Verkauf bestätigen」 drücken.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Marktpreise gesperrt. Nötiger Produktionswert diese Runde: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Unter 「Marktpreise」 im Reiter 「Steigend」 eine Ware verkaufen.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Figur unter 「Personal」 wählen. 「Schenken」 und 「Schenken bestätigen」 drücken.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Gegengabe verfügbar. Profil unter 「Personal」 öffnen und 「Gabe abholen」 drücken.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Gegengabe am Folgetag. Zuerst etwas schenken.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Unter 100 Zeitkapseln. Quellen: Gegengaben, Ballonkisten, Aufgaben.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Bei Produktion unten 「Vorspulen」 drücken. Menge wählen und 「Vorspulen」 drücken.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Ballonkisten erscheinen zufällig auf der Karte. Zum Einsammeln antippen.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Ziel: Rezept für 「Landbrot im Beutel」 freischalten. Unter 「Forschung」 「Einmal forschen」 drücken.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Einen Auftrag wählen und 「Annehmen」 drücken. Mit vollständigem Bestand 「Liefern」 wählen.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Auftragsvorlauf noch nicht gestartet. Erst eine Warencharge fertigstellen und einlagern.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Voraussichtlich neuer Auftrag in {minutes} Min.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Voraussichtlich neuer Auftrag in {minutes} Min. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Voraussichtlich neuer Auftrag in {minutes} Min. Bitte 「{place}」 öffnen. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Auftrag lieferbereit. Auftrag öffnen und 「Liefern」 drücken.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Es fehlen {left} Stk. 「{item}」. Bestand ergänzen und 「Liefern」 drücken.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: '「{name}」 kann noch nicht freigeschaltet werden.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Zu wenig Forschungspunkte. Zuerst Aufträge liefern.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Im Lager 「Verkaufen」 wählen, Menge festlegen und 「Verkauf bestätigen」 drücken. Bei vollständigem Auftragsbestand alternativ 「Liefern」 wählen.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Ziel: 「Zuckerrohr」 freischalten. Unter 「Forschung」 「Einmal forschen」 drücken.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Derzeit ist Weizen verfügbar. In der Forschung mit 「Einmal forschen」 「Zuckerrohr」 freischalten, dann auf dem Feld über 「Anbau wechseln」 Zuckerrohr wählen.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Artikeldetails öffnen, 「Mindestbestand」 wählen, positive Menge eingeben und 「Speichern」 drücken.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Ziel: Drei Warenrezepte freischalten. Unter 「Forschung」 「Einmal forschen」 drücken. Jedes neue Warenrezept zählt.',
      // 用途：机器人·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Zielzahl der Warenrezepte noch nicht erreicht.',
      // 用途：机器人·图鉴20种任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Katalogziel: 20 freigeschaltete Artikel. In der Forschung 「Einmal forschen」 drücken. Neue Artikel werden automatisch erfasst.',
      // 用途：机器人·分支品种未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'In {branch} ist noch keine Sorte freigeschaltet.',
      // 用途：机器人·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Für die Verarbeitung in {branch} ist noch kein Rezept freigeschaltet.',
      // 用途：机器人·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Warenrezepte mit mehreren Herkunftsbereichen noch gesperrt.',
      // 用途：机器人·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Noch keine {what} freigeschaltet, 「{purchase}」 nicht möglich.',
      // 用途：机器人·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Produktionswert für die Übergabe zu niedrig. Weiter produzieren. Dann unter 「Gut verkaufen」 Erlös und Rücksetzungen prüfen und 「Verkauf bestätigen」 drücken.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Produktionswert für die Übergabe erreicht. Unter 「Gut verkaufen」 Erlös und Rücksetzungen prüfen und 「Verkauf bestätigen」 drücken.',
      // 用途：机器人·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Übergabe gesperrt. Bitte die Einstiegsreihe unter 「Aufgaben」 abschließen.',
      // 用途：机器人·首次经营改良任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Ziel: Eine Verbesserung ausbauen. Unter 「Verbesserungen」 eine offene Stufe wählen und mit genug Premium-Forschungspunkten 「Ausbau bestätigen」 drücken.',
      // 用途：机器人·升级代管时长任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Ziel: 「Vertretungsdauer」 ausbauen. Unter 「Verbesserungen」 auswählen und mit genug Premium-Forschungspunkten 「Ausbau bestätigen」 drücken.',
      // 用途：机器人·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Zu wenig Premium-Forschungspunkte. Über 「Gut verkaufen」 aufstocken, dann unter 「Verbesserungen」 auswählen und 「Ausbau bestätigen」 drücken.',
      // 用途：机器人·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Zu wenig Premium-Forschungspunkte. Über 「Gut verkaufen」 aufstocken, dann unter 「Verbesserungen」 die 「Vertretungsdauer」 wählen und 「Ausbau bestätigen」 drücken.',
      // 用途：机器人·任务卡送到仓库赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earn: 'Zu wenig Goldmünzen. Vorräte 「Verkaufen」, dann zu 「{place}」 zurückkehren und 「{button}」 drücken.',
      // 用途：机器人·仓库页金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earnDone: 'Goldbestand ausreichend. Zu 「{place}」 zurückkehren und 「{button}」 drücken.',
      // 用途：机器人·研究页该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDone: 'Ziel freigeschaltet. Zu 「{place}」 zurückkehren und die Produktion einplanen.',
      // 用途：机器人·研究页该购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDonePurchase: 'Sorte freigeschaltet. Zu 「{place}」 zurückkehren und 「{purchase}」 drücken.',
    },
    female: {
      // 用途：女管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Beim angenommenen Auftrag 「Auftragsplan」 und 「Planung bestätigen」 antippen. Die Linien liefern dafür.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Nimm unter Aufträge eine 「Herausforderung」 an. Ist alles bereit, tippe auf 「Liefern」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Für Handelszüge brauchst du 10 Rohstoff- oder Zwischenproduktarten. Hergestellt: {count}.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Unter 「Handelszug」 auf 「Automatisch laden」 tippen, Route wählen und 「Aufbrechen」. Nach Rückkehr 「Belohnungen abholen」.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Noch kein Handel. Erfülle beide 「Handelsbedingungen」 unter 「Kaufen」.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Wähle unter 「Kaufen」 eine Ware und 「Kauf bestätigen」 oder unter 「Verkaufen」 die Option 「Verkauf bestätigen」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Produziere weiter. Ab {value} Produktionswert in dieser Runde gibt es im Lager 「Marktpreise」.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Öffne im Lager 「Marktpreise」 und verkaufe unter 「Steigend」 eine vorrätige Ware.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Wähle bei 「Personal」 jemanden und tippe auf 「Schenken」. Geschenk wählen und 「Schenken bestätigen」.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Eine Gegengabe ist da! Öffne unter 「Personal」 das Profil und tippe auf 「Gabe abholen」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Wer heute ein Geschenk erhält, bringt morgen eine Gegengabe. Versuche es!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Unter 100 Zeitkapseln. Gegengaben, Ballonkisten und manche Aufgaben helfen dir.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Tippe bei laufender Produktion unten auf der Anlagenseite auf 「Vorspulen」. Menge wählen und erneut 「Vorspulen」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Schwebt eine Ballonkiste über die Karte, tippe sie zum Einsammeln an.",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Erst kommt das Rezept, dann das Brot. Tippe unter 「Forschung」 auf 「Einmal forschen」, dann kennst du 「Landbrot im Beutel」.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Such dir einen Auftrag aus und tippe auf 「Annehmen」. Sobald alles im Lager ist, kannst du 「Liefern」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Plane erst eine Warencharge. Sobald sie im Lager ist, sieh wieder nach Aufträgen.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'In {minutes} Min. kommt der nächste Auftrag. Zeit für etwas anderes.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'In {minutes} Min. kommt der nächste Auftrag. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'In {minutes} Min. kommt der nächste Auftrag. Geh erst zu 「{place}」. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Alles da! Öffne den Auftrag und tippe auf 「Liefern」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Der Auftrag läuft. Es fehlen {left} Stk. {item}. Sobald alles da ist, tippe auf 「Liefern」.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Für 「{name}」 fehlt noch ein bisschen.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Tippe im Lager auf 「Verkaufen」 und dann auf 「Verkauf bestätigen」. Du kannst auch einen angenommenen Auftrag erfüllen.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Schalte zuerst Zuckerrohr frei. Tippe unter 「Forschung」 auf 「Einmal forschen」.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Momentan kannst du Weizen säen. Schalte in der Forschung mit 「Einmal forschen」 「Zuckerrohr」 frei und wähle es auf dem Feld über 「Anbau wechseln」.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Leg etwas für die Verarbeitung zurück. Öffne Artikeldetails und 「Mindestbestand」. Gib eine Menge über null ein und tippe auf 「Speichern」.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Schalte insgesamt drei Warenrezepte frei. Tippe unter 「Forschung」 öfter auf 「Einmal forschen」. Jedes neue Warenrezept zählt.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Schalte ein weiteres Warenrezept frei.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Für den Katalog zählen 20 freigeschaltete Artikel. Tippe in der Forschung auf 「Einmal forschen」. Neue Artikel kommen automatisch hinein.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'In {branch} ist noch keine Sorte frei.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'In {branch} fehlt noch ein Verarbeitungsrezept.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Für Waren aus mehreren Bereichen fehlt noch ein Rezept.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Noch keine {what}, 「{purchase}」 geht noch nicht.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Für die Übergabe fehlt Produktionswert. Produziere weiter. Dann unter 「Gut verkaufen」 Erlös und Rücksetzungen ansehen und 「Verkauf bestätigen」 wählen.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Der Produktionswert reicht! Sieh dir Erlös und Rücksetzungen an, tippe auf 「Gut verkaufen」 und dann auf 「Verkauf bestätigen」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Für die Übergabe muss die Einstiegsreihe fertig sein. Geh die Hauptaufgaben unter 「Aufgaben」 durch.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Bau eine Verbesserung aus. Wähle unter 「Verbesserungen」 eine offene Stufe und tippe mit genug Premium-Forschungspunkten auf 「Ausbau bestätigen」.',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Diesmal ist die 「Vertretungsdauer」 dran. Unter 「Verbesserungen」 wählen und mit genug Premium-Forschungspunkten auf 「Ausbau bestätigen」 tippen.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Premium-Forschungspunkte bekommst du über 「Gut verkaufen」. Wähle dann unter 「Verbesserungen」 einen Eintrag und tippe auf 「Ausbau bestätigen」.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Premium-Forschungspunkte bekommst du über 「Gut verkaufen」. Wähle dann unter 「Verbesserungen」 die 「Vertretungsdauer」 und tippe auf 「Ausbau bestätigen」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Reserviere Linien für den angenommenen Auftrag mit 「Auftragsplan」 und 「Planung bestätigen」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Nimm die nächste 「Herausforderung」 an. Waren bereit? Dann 「Liefern」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Stell 10 Sorten Rohstoffe oder Zwischenprodukte her. Du hast {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Im Bereich 「Handelszug」 auf 「Automatisch laden」, Route wählen und 「Aufbrechen」. Zurück? 「Belohnungen abholen」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Handel gesperrt. Sieh unter 「Kaufen」 nach. Beide 「Handelsbedingungen」 müssen erfüllt sein.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Handle mit dem Wanderhändler. 「Kauf bestätigen」 oder 「Verkauf bestätigen」 zählt.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Erreiche diese Runde {value} Produktionswert für 「Marktpreise」 im Lager. Mach weiter.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Im Lager 「Marktpreise」, dann 「Steigend」 öffnen. Verkaufe etwas aus dem Vorrat.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Unter 「Personal」 jemanden wählen, 「Schenken」, Ware aussuchen und 「Schenken bestätigen」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Gegengabe da! Profil unter 「Personal」 öffnen und 「Gabe abholen」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Heute schenken, morgen die Gegengabe holen.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Keine 100 Kapseln? Sammle mit Gegengaben und Ballonkisten.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Läuft die Linie? Unten 「Vorspulen」 drücken, Menge wählen und wieder 「Vorspulen」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Ballonkiste auf der Karte? Antippen und mitnehmen.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Jetzt das Rezept für 「Landbrot im Beutel」 freischalten. Produziert wird als Nächstes. Unter 「Forschung」 「Einmal forschen」 tippen.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Tippe auf 「Annehmen」 und merk dir die Menge. Sobald der Bestand reicht, tippe auf 「Liefern」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Stell eine Warencharge fertig und lager sie ein. Sieh dann nach Aufträgen.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Der nächste Auftrag kommt in {minutes} Min. Nimm ihn dann an.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Der nächste Auftrag kommt in {minutes} Min. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Der nächste Auftrag kommt in {minutes} Min. Geh erst zu 「{place}」. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Ein Auftrag ist bereit. Tippe auf 「Liefern」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Zum Auftrag fehlen {left} Stk. {item}. Sobald alles da ist, tippe auf 「Liefern」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 lässt sich noch nicht freischalten.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Im Lager mit 「Verkauf bestätigen」 verkaufen oder unter Aufträge 「Liefern」 drücken. Ein Stück genügt.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Ziel ist 「Zuckerrohr」. Unter 「Forschung」 auf 「Einmal forschen」 tippen.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Bisher haben wir Weizen. In der Forschung mit 「Einmal forschen」 「Zuckerrohr」 freischalten, dann auf dem Feld über 「Anbau wechseln」 wählen. Zwei Schritte.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Es zählt die gespeicherte Menge über null. Öffne Artikeldetails und 「Mindestbestand」, gib die Menge ein und tippe auf 「Speichern」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Es zählen drei freigeschaltete Warenrezepte, Produktion allein reicht nicht. Unter 「Forschung」 「Einmal forschen」 tippen. Nur neue Warenrezepte zählen.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Weitere Warenrezepte freischalten.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Der Katalog braucht 20 freigeschaltete Artikel. In der Forschung 「Einmal forschen」 tippen. Jeder neue Artikel zählt.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'In {branch} sind noch keine Sorten frei.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'In {branch} fehlt ein Verarbeitungsrezept.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Es fehlt ein Warenrezept mit mehreren Herkunftsbereichen.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ohne {what} geht 「{purchase}」 noch nicht.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Für die Übergabe fehlt Produktionswert. Weiter produzieren, dann unter 「Gut verkaufen」 Erlös und Rücksetzungen prüfen und 「Verkauf bestätigen」 wählen.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Der Produktionswert reicht. Erlös und Rücksetzungen prüfen, 「Gut verkaufen」 wählen und 「Verkauf bestätigen」 drücken.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Für die Übergabe muss der Einstieg abgeschlossen sein. Erledige die Hauptreihe unter 「Aufgaben」.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Eine Verbesserungsstufe zählt. Wähle unter 「Verbesserungen」 eine offene Stufe und mit genug Premium-Forschungspunkten 「Ausbau bestätigen」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Es zählt die 「Vertretungsdauer」. Wähle sie unter 「Verbesserungen」 und mit genug Premium-Forschungspunkten 「Ausbau bestätigen」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Premium-Forschungspunkte gibt es über 「Gut verkaufen」. Danach unter 「Verbesserungen」 einen Eintrag und 「Ausbau bestätigen」 wählen.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Premium-Forschungspunkte gibt es über 「Gut verkaufen」. Danach unter 「Verbesserungen」 die 「Vertretungsdauer」 und 「Ausbau bestätigen」 wählen.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Neugierig aufs Brotrezept? Tippe auf 「Einmal forschen」, dann kennst du 「Landbrot im Beutel」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Als Nächstes Zuckerrohr! Tippe auf 「Einmal forschen」, schon ist es frei.',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Mit neuen Warenrezepten können wir mehr herstellen! Tippe öfter auf 「Einmal forschen」. Jedes neue Warenrezept zählt, insgesamt drei.',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Was bringt wohl ein Ausbau? Wähle unter 「Verbesserungen」 eine offene Stufe und mit genug Premium-Forschungspunkten 「Ausbau bestätigen」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Kann die Vertretung länger dauern? Probier’s! Wähle unter 「Verbesserungen」 die 「Vertretungsdauer」 und mit genug Premium-Forschungspunkten 「Ausbau bestätigen」.',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '「{name}」 lässt sich noch nicht freischalten. Was fehlt nur?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Schalte noch ein Warenrezept frei!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Die Sorten für {branch} stecken in der Forschung!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Was für Verarbeitungsrezepte {branch} wohl hat?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Was ergibt sich, wenn wir mehrere Herkunftsbereiche kombinieren?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne {what} wird das nichts mit 「{purchase}」!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Woher kommen Premium-Forschungspunkte? Aus 「Gut verkaufen」! Dann geht’s unter 「Verbesserungen」 mit 「Ausbau bestätigen」 weiter.',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Längere Vertretung? Hol über 「Gut verkaufen」 Premium-Forschungspunkte! Dann 「Vertretungsdauer」 und 「Ausbau bestätigen」.',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Schon freigeschaltet! Geh zurück zu 「{place}」, plane die Produktion und schau, was daraus wird!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Die Sorte ist frei! Zurück zu 「{place}」, tippe auf 「{purchase}」, und schon geht’s los!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Erst wird das Rezept freigeschaltet, Brot backen wir später. Tippe auf 「Einmal forschen」, dann ist 「Landbrot im Beutel」 frei.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Es geht um 「Zuckerrohr」. Tippe auf 「Einmal forschen」, dann ist es frei.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Es zählen freigeschaltete Warenrezepte, bis drei. Tippe auf 「Einmal forschen」. Nur neue Warenrezepte zählen.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Hier brauchst du Premium-Forschungspunkte. Wähle unter 「Verbesserungen」 eine offene Stufe und dann 「Ausbau bestätigen」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Die 「Vertretungsdauer」 steht unter 「Verbesserungen」. … Ja, mit genug Premium-Forschungspunkten auf 「Ausbau bestätigen」 tippen.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '「{name}」 lässt sich derzeit nicht freischalten.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Es sind noch keine drei Warenrezepte freigeschaltet.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Die Sorten in {branch} schaltet die Forschung frei.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'In {branch} fehlt noch ein Verarbeitungsrezept.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Für Waren aus mehreren Bereichen gibt es noch kein Rezept.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne {what} ist 「{purchase}」 noch nicht möglich.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Premium-Forschungspunkte gibt es über 「Gut verkaufen」. Danach unter 「Verbesserungen」 auf 「Ausbau bestätigen」 tippen.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Premium-Forschungspunkte gibt es über 「Gut verkaufen」. Dann unter 「Verbesserungen」 「Vertretungsdauer」 und 「Ausbau bestätigen」 wählen.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Schon freigeschaltet. Geh zurück zu 「{place}」 und plane die Produktion.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Die Sorte ist schon freigeschaltet. Geh zurück zu 「{place}」 und tippe auf 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Verkauf hier: Menge wählen und 「Verkauf bestätigen」. Einen erfüllten Auftrag über 「Liefern」 abzugeben zählt auch.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Öffne Artikeldetails und 「Mindestbestand」. Gib eine Menge über null ein und tippe auf 「Speichern」. Wie viel du zurücklegst, entscheidest du.',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Fehlt Gold? Such im Lager Waren zum 「Verkaufen」 aus. Sobald es reicht, geh zu 「{place}」 und tippe auf 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Ich habe nachgerechnet, das Gold reicht. Geh zurück zu 「{place}」 und tippe auf 「{button}」.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Also … im Lager 「Verkaufen」, Menge wählen und 「Verkauf bestätigen」. Ein vollständiger Auftrag über 「Liefern」 zählt … auch.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Für die Verarbeitung würde ich etwas zurücklegen. Öffne Artikeldetails und 「Mindestbestand」, gib eine Menge über null ein … dann 「Speichern」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Also … es fehlt noch Gold. Such Waren zum 「Verkaufen」. Wenn es reicht, geh zurück zu 「{place}」 und tippe auf 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Das Gold … reicht jetzt. Geh zurück zu 「{place}」 und tippe auf 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Bitte schalte 20 Artikel für den Katalog frei. Tippe in der Forschung auf 「Einmal forschen」. Neue Artikel werden automatisch erfasst.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Für die Übergabe fehlt noch Produktionswert. Produziere bitte weiter. Dann unter 「Gut verkaufen」 Erlös und Rücksetzungen prüfen und 「Verkauf bestätigen」 wählen.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Die Übergabe ist möglich. Prüfe bitte Erlös und Rücksetzungen. Wähle dann 「Gut verkaufen」 und 「Verkauf bestätigen」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Für die Übergabe fehlt die Einstiegsreihe. Bitte erledige zuerst die Hauptreihe unter 「Aufgaben」.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Wie viel fehlt im Katalog? Tippe in der Forschung auf 「Einmal forschen」. Jeder neue Artikel zählt, insgesamt 20.',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Schon bereit zur Übergabe? Es fehlt Produktionswert. Produziere noch etwas, prüfe unter 「Gut verkaufen」 den Erlös und wähle 「Verkauf bestätigen」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Was hast du für die nächste Runde vor? Sieh dir Erlös und Rücksetzungen an, dann 「Gut verkaufen」 und 「Verkauf bestätigen」.',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Du willst schon übergeben? Mach zuerst die Einstiegsreihe unter 「Aufgaben」 fertig. Dann reden wir weiter.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Warum schaust du mich an? Lies den Auftrag. Wenn er passt, tippe auf 「Annehmen」 und mit allen Waren auf 「Liefern」.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Am Schalter taucht keine Ware von selbst auf. Stell eine Warencharge her und komm wieder, sobald sie im Lager ist.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Der nächste Auftrag kommt in {minutes} Min. … Tun dir die Beine vom Stehen noch nicht weh? Setz dich kurz.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Der nächste Auftrag kommt in {minutes} Min. Bleib hier nicht stehen. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Der nächste Auftrag kommt in {minutes} Min. Bleib hier nicht stehen, geh zu 「{place}」. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Den Auftrag habe ich aufgenommen. Es fehlen {left} Stk. {item}. Verzähl dich bloß nicht wieder.',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Hab für dich nachgezählt, alles da. Worauf wartest du? Tippe auf 「Liefern」.',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Prüfe die Stückzahl. Passt sie, wähle 「Annehmen」 und sobald alles da ist 「Liefern」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Lust auf etwas anderes als Weizen? Schalte in der Forschung mit 「Einmal forschen」 「Zuckerrohr」 frei und wähle es dann auf dem Feld über 「Anbau wechseln」.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Für den Wechsel brauchst du Saatgut. Schalte in der Forschung mit 「Einmal forschen」 「Zuckerrohr」 frei und wähle es dann auf dem Feld über 「Anbau wechseln」.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Schalte zuerst eine Tierart frei!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Noch keine Tierchen zum Züchten, der Stall muss warten!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Die Tierarten müssen erst erforscht werden.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Noch keine Tierart zum Züchten, mit dem Stall eilt es nicht.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Schalte eine Fischart frei, um die Zucht kümmere ich mich!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Keine Fischart zum Züchten, der Teich muss noch warten!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Vom Warten kommen keine Fische in den Teich.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne Fischart züchtet ein Teich nur Wasser.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '… Schalte zuerst ein Mineral frei.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '… Kein Mineral. Ein Bergwerk, noch nicht.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Erforsche zuerst ein Mineral, dann bau es ab.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Noch kein Mineral, ein Bergwerk ist nicht kaufbar.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'In {branch} fehlt ein Verarbeitungsrezept.' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Lerne zuerst ein Verarbeitungsrezept für {branch}.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Für Waren aus mehreren Herkunftsbereichen brauchst du zuerst das Rezept.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Bei Waren aus mehreren Herkunftsbereichen fängst du mit dem Rezept an.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Ort: 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Geh zuerst zu 「{place}」. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Diese Aufgabe erledigst du unter 「{place}」. {text}',
  },
  mixedProduct: {
    // 用途：复合商品任务引导开头标明任务标题（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    context: 'Aufgabe 「{task}」. {text}',
    // 用途：复合商品尚未排产时提示相应工位和按钮（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    notScheduled: '「{name}」 ist noch nicht eingeplant. Tippe am {slot} auf 「{button}」.',
  },
  // 工位升级任务中本类工位已达标、需升级另一类工位时的提示。
  otherStation: {
    // 用途：机器人·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Stufenziel für diesen Platztyp erreicht. Beim anderen Typ 「Ausbauen」 und 「Ausbau bestätigen」 wählen.',
    tasks: {
      // 用途：露斐（及未专设台词的女管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Hier reicht die Stufe schon. Geh zum anderen Platztyp und tippe auf 「Ausbauen」 und dann 「Ausbau bestätigen」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Dieser Platztyp ist fertig, der andere fehlt. Dort 「Ausbauen」 wählen, Preis prüfen, 「Ausbau bestätigen」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Der Verarbeitungsplatz reicht. Geh zum anderen Typ und tippe auf 「Ausbauen」 und 「Ausbau bestätigen」.',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Der Verarbeitungsplatz reicht. Beim anderen Typ 「Ausbauen」 wählen, Preis prüfen, 「Ausbau bestätigen」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Für den Fertigungsplatz reicht die Stufe. Beim anderen Typ 「Ausbauen」 wählen, Preis prüfen, 「Ausbau bestätigen」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Der Fertigungsplatz ist fertig. Beim anderen Typ 「Ausbauen」 und dann 「Ausbau bestätigen」 wählen.',
    },
  },
  // 研究页「研究」页签与经营改良提示；qualityAll 在可研究多次时追加在 quality 之后，{name} 为经营改良名称。
  researchHelp: {
    robot: {
      // 用途：机器人·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Forschungspunkte reichen. 「Einmal forschen」 drücken.',
      // 用途：机器人·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Für mehrere: 「Alle forschen」.',
      // 用途：机器人·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Unter 「Verbesserungen」 ist 「{name}」 ausbaubar. Wirkung und Preis prüfen und 「Ausbau bestätigen」 drücken.',
    },
    female: {
      // 用途：芙缇·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Die Forschungspunkte reichen! Was kommt wohl diesmal? Tippe auf 「Einmal forschen」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Eilig? 「Alle forschen」.',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Unter 「Verbesserungen」 kann 「{name}」 eine Stufe höher! Schau dir die Wirkung an und tippe auf 「Ausbau bestätigen」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Die Forschungspunkte reichen für einmal. Tippe auf 「Einmal forschen」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Alle Punkte nutzen: 「Alle forschen」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Unter 「Verbesserungen」 ist 「{name}」 ausbaubar. Prüfe Wirkung und Preis, dann wähle 「Ausbau bestätigen」.',
    },
  },
  // 庄园管理员在角色管理、成就、统计、出售庄园历史、图鉴、出售庄园、设置页的页面介绍。
  introductions: {
    robot: {
      // 用途：机器人·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Liste geladen. Erreichte und offene Erfolge einsehbar.",
      // 用途：机器人·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Personalliste geladen. Sympathie und Tageswunsch einsehen, Schenken oder Figur wechseln.',
      // 用途：机器人·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Betriebsdaten erfasst. Produktionsstatus, Lagerwert und Gesamteinnahmen verfügbar.',
      // 用途：机器人·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Übergabeprotokoll geladen. Zeitpunkt und Produktionswert pro Verkauf verfügbar.',
      // 用途：机器人·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Artikelindex geladen. Material, Quellen, Verwendung und Forschungsvoraussetzungen verfügbar.',
      // 用途：机器人·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Übergabe bereit. Erwartete Premium-Forschungspunkte und Einstellungen für die nächste Runde prüfen.',
      // 用途：机器人·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Einstellungen geladen. Ton und Spielstand können verwaltet werden.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Hier siehst du, was du geschafft hast und was als Nächstes ansteht.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Hier findest du Sympathie und Tageswunsch für alle. Zum Schenken oder Figur wechseln bist du hier richtig. Lern sie in Ruhe kennen.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Hier siehst du Produktionsstatus, Lagerwert und Gesamteinnahmen. So siehst du, wo noch etwas fehlt.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Zeitpunkt und Produktionswert jedes Gutverkaufs stehen hier.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Material, Quellen und Verwendung der Artikel stehen hier. Auch bei fehlenden Einträgen siehst du die Forschungsvoraussetzungen.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Schau dir vor der Übergabe die erwarteten Premium-Forschungspunkte und die Einstellungen für die nächste Runde an.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ton und Spielstand findest du hier. Stell alles so ein, wie es dir passt.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Deine Erfolge! Was fehlt noch? Such dir ein Ziel aus.",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Wen willst du zuerst kennenlernen? Hier findest du Sympathie und Tageswunsch. Auch Schenken und Figur wechseln geht hier.',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Produktionsstatus, Lagerwert und Gesamteinnahmen stehen hier. Wo legen wir noch nach?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Alte Zahlen gefällig? Hier stehen Zeitpunkt und Produktionswert jedes Gutverkaufs.',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Schau hier nach Material, Quellen und Verwendung. Öffne fehlende Einträge für die Forschungsvoraussetzungen.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Pläne für die nächste Runde? Sieh dir die erwarteten Premium-Forschungspunkte und die Einstellungen für die nächste Runde an, dann reden wir.',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Hier stellst du den Ton ein und kannst den Spielstand importieren oder exportieren.',
    },
  },
  // 用途：页面介绍中额外标红的关键词，须与对应介绍正文中的写法一致（未出现的词不显示）｜上限：每项全角 6／半角 12
  introductionEmphasis: {
    // 用途：成就页介绍额外标红词（管理员气泡）｜上限：每项全角 6／半角 12
    achievements: [],
    managers: ['Sympathie', 'Tageswunsch', 'Schenken', 'Figur wechseln'],
    settings: ['Ton', 'Spielstand'],
    statistics: ['Produktionsstatus', 'Lagerwert', 'Gesamteinnahmen'],
    saleHistory: ['Zeitpunkt', 'Produktionswert'],
    codex: ['Material', 'Quellen', 'Verwendung', 'Forschungsvoraussetzungen'],
    farmSale: ['Premium-Forschungspunkte', 'Einstellungen für die nächste Runde'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Auf {slot} wächst noch nichts. Tippe auf 「{button}」 und säe etwas aus.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} liegt brach. Tippe auf 「{button}」 und bring Saat in die Erde.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'In {slot} fehlt noch ein Tier! Tippe auf 「{button}」 und such dir ein Tierchen aus!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} ist noch frei. Tippe auf 「{button}」 und such eine passende Tierart aus.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ist noch leer. Hier ziehe ich auch Fische groß! Tippe auf 「{button}」 und wähle eine Fischart.',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} ist bereit, doch die Fische fehlen noch. Tippe auf 「{button}」 und such eine Fischart aus.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} … steht still. Tippe auf 「{button}」 und wähle ein Mineral.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Für {slot} ist kein Abbau geplant. Tippe auf 「{button}」 und wähle ein Mineral, damit es losgeht.',
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: '「{purchase}」 wählen. Preis prüfen und 「Kauf bestätigen」 drücken.',
    // 用途：机器人·尚无养殖场／鱼塘／矿洞且该类无已解锁品种时的提示，{what} 为解锁对象类别（见 research.targets）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchaseLocked: 'Keine verfügbaren {what} erkannt. In der Forschung mehrmals 「Einmal forschen」 drücken. Chance auf Freischaltung.',
    // 用途：机器人·仓库页某物品今日售价下调，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseDown: 'Lagerpreis für 「{name}」 heute gesunken. Über 「Verkaufen」 Menge und Preis prüfen.',
    // 用途：机器人·仓库页某物品今日售价上调｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseUp: 'Lagerpreis für 「{name}」 heute gestiegen. Über 「Verkaufen」 Menge und Preis prüfen.',
    // 用途：机器人·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
    research: 'Forschungspunkte reichen. Unter 「Forschung」 「Einmal forschen」 drücken.',
    // 用途：机器人·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchant: "Der Handel ist noch nicht freigeschaltet. Offene Punkte unter 「Handelsbedingungen」 prüfen.",
    // 用途：机器人·远征页签未开放（行脚商页「远征」页签，指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchantExpedition: "Handelszüge sind noch nicht freigeschaltet. Offene Punkte unter 「Handelszug-Bedingungen」 prüfen.",
    orders: {
      // 用途：机器人·订单中心有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Auftrag lieferbereit. Auftrag öffnen und 「Liefern」 drücken.',
      // 用途：机器人·订单中心有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      pending: 'Neuer Auftrag wartet. Stückzahl und Vergütung prüfen und bei Interesse 「Annehmen」 drücken.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'Auftragsliste leer. Neue Aufträge erscheinen hier.',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Als Nächstes kommt 「{name}」. Schließe das zuerst ab.' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Als Nächstes: 「{name}」. Lies die Anforderungen, dann leg los.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Schau vor der Übergabe unter 「Gut verkaufen」 nach den erwarteten Premium-Forschungspunkten und plane die nächste Runde.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Lust auf die nächste Runde? Unter 「Gut verkaufen」 stehen die erwarteten Premium-Forschungspunkte. Ruf mich, bevor du dich entscheidest.' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Hier ist noch Platz! Tippe auf 「Zucht beginnen」 und such dir ein Tierchen aus!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Lass uns einen Stall dazubauen! Tippe auf 「Stall kaufen」 und 「Kauf bestätigen」. Dann können die Tiere einziehen!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Noch keine Tierchen zum Züchten! Forsche in der Forschung ein paar Mal, vielleicht werden neue Tierarten frei!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Hier ist noch Platz. Tippe auf 「Zucht beginnen」 und wähle ein passendes Tier.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Wir sollten einen Stall bauen. Tippe auf 「Stall kaufen」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Noch keine Tierart zum Züchten. Forsche in der Forschung mehrmals, mit Glück werden neue Tierarten frei.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Das Feld liegt brach. Tippe auf 「Aussäen」, such eine Sorte aus und schau ihr beim Wachsen zu.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Lass uns ein Feld dazukaufen. Tippe auf 「Feld kaufen」, prüfe den Preis und wähle 「Kauf bestätigen」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Lass das Feld nicht brachliegen. Tippe auf 「Aussäen」, wähle eine Sorte und bring die Saat in die Erde.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ohne Feld kannst du keine Samen säen. Tippe auf 「Feld kaufen」, prüfe den Preis und wähle 「Kauf bestätigen」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '… Das Bergwerk steht still. Tippe auf 「Abbauen」 und wähle ein Mineral.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '… Erst ein Bergwerk kaufen. Tippe auf 「Bergwerk kaufen」 und 「Kauf bestätigen」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '… Kein Mineral. Forschung, ein paar Mal forschen. Vielleicht wird eins frei.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Das Bergwerk ist bereit. Tippe auf 「Abbauen」, um aus der Liste ein Mineral zu wählen.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Vor dem Abbau ein Bergwerk einrichten. Tippe auf 「Bergwerk kaufen」, prüfe den Preis und wähle 「Kauf bestätigen」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Noch kein Mineral, ein Bergwerk ist nicht kaufbar. Forsche in der Forschung mehrmals, mit Glück wird ein Mineral frei.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Diesen Teich übernehme ich! Tippe auf 「Zucht beginnen」 und wähle eine Fischart.',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Wir müssen zuerst einen Teich anlegen! Tippe auf 「Fischteich kaufen」 und dann auf 「Kauf bestätigen」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Keine Fischart zum Züchten! Forsche in der Forschung ein paar Mal, vielleicht wird eine frei. Dann übernehme ich!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Der Teich ist da, die Fische fehlen. Tippe auf 「Zucht beginnen」 und such eine Fischart aus.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Zur Zucht brauchen wir einen Teich. Tippe auf 「Fischteich kaufen」 und, wenn der Preis passt, auf 「Kauf bestätigen」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ohne Fischart züchtet ein Teich nur Wasser. Forsche in der Forschung mehrmals, mit Glück wird eine frei.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 fehlt. Über 「Quellen anzeigen」 beschaffen, dann geht’s los.',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Der Platz steht still. Tippe auf 「Rezept wählen」 und such eins aus.',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für diese Charge fehlt noch 「{name}」. Schau unter 「Quellen anzeigen」 nach. Sobald alles da ist, geht’s los.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Such erst ein Rezept aus. Tippe auf 「Rezept wählen」, dann kannst du danach arbeiten.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 fehlt. Über 「Quellen anzeigen」 beschaffen, dann geht’s los.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Der Fertigungsplatz ist frei. Tippe auf 「Rezept wählen」 und stell das Material zusammen.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für das Rezept fehlt 「{name}」. Über 「Quellen anzeigen」 beschaffen, dann geht’s los.',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was möchtest du lernen? Tippe auf 「Rezept wählen」. Mit dem Rezept fangen wir an.',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Der Preis für 「{name}」 ist heute gesunken. Mit 「Verkaufen」 siehst du Menge und Erlös.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 ist heute mehr wert. Tippe auf 「Verkaufen」 und entscheide, wie viel du abgibst.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Also … 「{name}」 bringt heute etwas weniger. Unter 「Verkaufen」 siehst du Menge und Erlös.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Der Preis für 「{name}」 ist heute gestiegen … hab’s gerade geprüft. Wenn du willst, tippe auf 「Verkaufen」.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Die Forschungspunkte reichen! Tippe unter 「Forschung」 auf 「Einmal forschen」, vielleicht gibt es ein neues Rezept!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Die Forschungspunkte reichen. Unter 「Forschung」 auf 「Einmal forschen」 tippen.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Handeln geht noch nicht. Schau unten unter 「Handelsbedingungen」, was fehlt. Dann können wir handeln!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Der Handelszug ist noch nicht bereit. Schau unter 「Handelszug-Bedingungen」, was fehlt, dann geht’s los!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Noch kein Handel, such dir noch nichts aus. Schau unten unter 「Handelsbedingungen」 und komm wieder, sobald es reicht.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Der Handelszug ist noch nicht bereit. Schau unten unter 「Handelszug-Bedingungen」 und komm wieder, sobald es reicht.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ich hab nachgezählt. Alles da. Worauf wartest du? Tippe auf 「Liefern」.',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Hier ist ein neuer Auftrag. Lies die Stückzahl. Wenn du ihn willst, tippe auf 「Annehmen」.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Gerade ist kein Auftrag da. Bleib nicht am Schalter stehen. Sobald einer kommt, steht er hier.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Für diesen Auftrag ist alles da. Tippe auf 「Liefern」, dann ist er erfüllt.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Ein neuer Auftrag wartet. Prüfe Stückzahl und Vergütung und tippe bei Interesse auf 「Annehmen」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Zurzeit warten keine Aufträge. Neue stehen dann hier. Schau später wieder rein.',
      },
    },
  },
};
