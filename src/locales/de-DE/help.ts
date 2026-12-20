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
      buy: '「{purchase}」 drücken, dann 「Ort wählen」 und 「Platzieren」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'Anlage nötig. 「{purchase}」, 「Ort wählen」, 「Platzieren」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: '{what} ergänzen. 「{purchase}」, 「Ort wählen」, 「Platzieren」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Guthaben zu niedrig. Im Lager Waren 「Verkaufen」, dann erneut 「{purchase}」 wählen.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Für den Ausbau fehlt Gold. Im Lager Waren 「Verkaufen」, dann 「Sammelverwaltung」 öffnen.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Bei {slot} 「{button}」 drücken. 「{name}」 wählen.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} frei. Unter 「{button}」 eine Sorte wählen.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 gesperrt. In der Forschung 「Einmal forschen」 drücken, nach dem Treffer zurückkehren.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Charge für 「{name}」 läuft. Danach automatische Einlagerung.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: '「{name}」 eingeplant. Nach Abschluss automatische Einlagerung.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '{slot} benötigt für 「{name}」 noch 「{item}」. 「Quellen anzeigen」 drücken.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: '{slot} benötigt mehr 「{item}」. 「Quellen anzeigen」 drücken.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} in Bereitschaft. Mit 「Rezept wählen」 die Produktion festlegen.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Ziel: {place} auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: '{place} in 「Sammelverwaltung」 wählen. 「Ausbauen」, 「Ausbau bestätigen」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tipp auf 「{purchase}」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch eins! Nach 「{purchase}」 auf 「Ort wählen」 und 「Platzieren」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Noch {what}! Tipp auf 「{purchase}」, 「Ort wählen」, 「Platzieren」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Gold fehlt. Im Lager was 「Verkaufen」, dann 「{purchase}」!',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für Gold im Lager was 「Verkaufen」, dann zur 「Sammelverwaltung」!',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bei {slot} auf 「{button}」 tippen und 「{name}」 wählen!',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist leider noch gesperrt. Tipp in der Forschung mal auf 「Einmal forschen」, danach planen wir’s ein!',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Die Charge für 「{name}」 läuft. Danach geht’s ins Lager!',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Die fertige Charge geht ins Lager!',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bei {slot} fehlt 「{item}」 für 「{name}」. Tipp auf 「Quellen anzeigen」!',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Bei {slot} fehlt 「{item}」. Schau unter 「Quellen anzeigen」!',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} auf Stufe {target}! In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Nach 「{purchase}」 auf 「Ort wählen」, prüfen und 「Platzieren」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Platz. Erst 「{purchase}」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Ergänzen wir {what}. Erst 「{purchase}」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Gold fehlt. Erst im Lager etwas 「Verkaufen」, dann 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 und wähle 「{name}」.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Übrigens, 「{name}」 ist noch gar nicht frei. Tipp in der Forschung auf 「Einmal forschen」, danach planen wir’s ein.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Die Charge für 「{name}」 läuft. Danach geht’s ins Lager.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Nach Abschluss geht’s ins Lager.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bei {slot} fehlt für 「{name}」 noch 「{item}」. Tippe auf 「Quellen anzeigen」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Bei {slot} fehlt 「{item}」. Schau unter 「Quellen anzeigen」 nach.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} auf Stufe {target}. In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähle {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Noch ein Feld? Nach 「{purchase}」 auf 「Ort wählen」 und 「Platzieren」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Für das neue Feld fehlt noch etwas Gold. Verkauf im Lager ein bisschen was über 「Verkaufen」, dann klappt 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau reicht das Gold noch nicht ganz. Erst im Lager was 「Verkaufen」, dann wieder zur 「Sammelverwaltung」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Wähl bei {slot} über 「{button}」 doch 「{name}」.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Samen für 「{name}」 haben wir leider noch nicht. Tipp in der Forschung mal auf 「Einmal forschen」, vielleicht klappt’s ja!',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst schon ganz fleißig! Nach dem Countdown landet die Ernte von allein im Lager.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist gewählt. Die Ernte geht von allein ins Lager.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für Stufe {target} ein Feld in 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl ein Feld in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Erst 「{purchase}」, dann 「Ort wählen」. Passt’s? 「Platzieren」!',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ohne genug Gold geht’s halt nicht. Erst im Lager was 「Verkaufen」, dann klappt’s auch mit 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Kleingeld. Verkauf erst was im Lager über 「Verkaufen」, dann ab zur 「Sammelverwaltung」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 und sä 「{name}」 aus.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Saatgut für 「{name}」 fehlt uns noch. Tipp in der Forschung mal auf 「Einmal forschen」, dann sehen wir weiter.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Der Anbau von 「{name}」 läuft. Die Ernte geht ins Lager!',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist gewählt. Die Ernte geht von selbst ins Lager!',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Feld auf Stufe {target}! In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Feld in 「Sammelverwaltung」 wählen, 「Ausbauen」, Preis prüfen, 「Ausbau bestätigen」!',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tipp auf 「{purchase}」! Dann 「Ort wählen」 und 「Platzieren」!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Stall! 「{purchase}」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Huch, das Gold reicht ja noch nicht! Schnell im Lager was 「Verkaufen」, dann zurück zu 「{purchase}」!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Huch, für den Ausbau fehlt noch Gold! Verkauf fix was im Lager, dann schnell zur 「Sammelverwaltung」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」! Züchten wir 「{name}」!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Du magst 「{name}」 halten? Tipp in der Forschung mal auf 「Einmal forschen」, vielleicht haben wir Glück!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Die Zucht für 「{name}」 läuft! Danach geht der Ertrag ins Lager!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 gewählt! Ich kümmere mich bis zum ersten Ertrag!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Stall auf Stufe {target}! In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl den Stall in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Erst 「{purchase}」, dann 「Ort wählen」. Passt’s, tipp auf 「Platzieren」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Stall? Nach 「{purchase}」 auf 「Ort wählen」 und 「Platzieren」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt noch ein bisschen Gold, keine Eile. Verkauf im Lager erst was über 「Verkaufen」, dann klappt 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch ein bisschen was, eilt nicht. Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Wie wär’s mit 「{name}」? Wähl bei {slot} einfach 「{button}」.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist leider noch nicht frei. Tipp in der Forschung mal auf 「Einmal forschen」, dann schauen wir weiter.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst ganz gemütlich heran. Nach dem Countdown geht der Ertrag von allein ins Lager.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Ich pass auf die Tiere auf.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für Stufe {target} den Stall in 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Such den Stall in 「Sammelverwaltung」 aus, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '「{purchase}」, 「Ort wählen」, 「Platzieren」! Den Rest mach ich!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Teich! 「{purchase}」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Zu wenig Gold? Dann ab ins Lager, kurz was 「Verkaufen」, und gleich wieder auf 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Gold reicht noch nicht zum Ausbauen? Fix im Lager 「Verkaufen」, dann zurück zur 「Sammelverwaltung」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'In {slot} kommt 「{name}」 rein! Tipp auf 「{button}」 und schnapp dir den Fisch – los geht’s!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist gesperrt! Versuch’s mit 「Einmal forschen」!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst schon prima, ich hab ein Auge drauf! Nach dem Countdown geht’s automatisch ins Lager.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist gewählt! Ich zieh die Fische bis zum Fang groß!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Teich auf Stufe {target}! In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl den Teich in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tipp auf 「{purchase}」, dann 「Ort wählen」. Hier? 「Platzieren」!',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Teich? Nach 「{purchase}」 auf 「Ort wählen」 und 「Platzieren」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Na, dein Beutel ist ja flacher als der Teich! Im Lager erst was 「Verkaufen」, dann klappt 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Na, für den Ausbau fehlt noch ein bisschen Kleingeld. Im Lager erst 「Verkaufen」, dann ab zur 「Sammelverwaltung」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 für {slot}? Wähl die Art über 「{button}」.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt – da beißt leider nichts an. Tipp in der Forschung mal auf 「Einmal forschen」!',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst schon – schneller schwimmt’s auch vom Drängeln nicht! Nach dem Countdown geht’s von selbst ins Lager.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Das Netz hol ich schon ein.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Teich auf Stufe {target}? In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Such den Teich in 「Sammelverwaltung」 aus, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '… Tipp auf 「{purchase}」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '… Noch eins? Erst 「{purchase}」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Das Gold reicht noch nicht … Verkauf im Lager erst etwas, dann klappt 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold … Erst im Lager 「Verkaufen」, dann wieder zur 「Sammelverwaltung」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 … und wähl 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt … Probier in der Forschung mal 「Einmal forschen」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wird schon abgebaut – nach dem Countdown kommt es von selbst ins Lager.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '… 「{name}」 ist gewählt. Das Erz kommt ins Lager.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bergwerk auf Stufe {target}. In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Bergwerk in 「Sammelverwaltung」 wählen … dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Nach 「{purchase}」 auf 「Ort wählen」. Lage prüfen, dann 「Platzieren」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Bergwerk? Erst 「{purchase}」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Das Gold reicht noch nicht, überstürz nichts. Erst im Lager 「Verkaufen」, dann klappt’s mit 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold, keine Hektik. Erst im Lager 「Verkaufen」, dann ab zur 「Sammelverwaltung」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 und wähl 「{name}」 aus.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 können wir noch nicht abbauen. Tipp in der Forschung erst auf 「Einmal forschen」, dann sehen wir weiter.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft ruhig und sauber. Lass es einfach durchlaufen – nach dem Countdown geht’s von selbst ins Lager.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Wir bauen 「{name}」 ab. Das Erz geht von selbst ins Lager.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für Stufe {target} das Bergwerk in 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Bergwerk in 「Sammelverwaltung」 wählen, 「Ausbauen」, Preis prüfen, 「Ausbau bestätigen」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mehr Platz! 「{purchase}」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Tja, das Gold fehlt noch! Flott im Lager was 「Verkaufen」, dann zurück zu 「{purchase}」!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold! Schnell im Lager 「Verkaufen」, dann ab in die 「Sammelverwaltung」!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 passt perfekt auf {slot}! Tipp auf 「{button}」 und wähl’s fix aus!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt! Ab zur Forschung und auf 「Einmal forschen」 – nicht trödeln!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft! Nach dem Countdown geht’s ins Lager.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant! Mit Material geht’s los, danach ins Lager.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bei {slot} fehlt 「{item}」 für 「{name}」! Tipp auf 「Quellen anzeigen」!',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Bei {slot} fehlt 「{item}」! Tipp auf 「Quellen anzeigen」.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} dreht Däumchen! Tipp fix auf 「Rezept wählen」, damit hier mal was läuft!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} auf Stufe {target}! In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} in 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Noch ein Platz? Tipp auf 「{purchase}」, 「Ort wählen」 und 「Platzieren」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt noch ein wenig Gold, keine Eile. Verkauf erst was im Lager über 「Verkaufen」, dann klappt 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch ein bisschen Gold, ganz in Ruhe. Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Für 「{name}」 tipp bei {slot} auf 「{button}」.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Das Rezept für 「{name}」 kennen wir noch nicht. Tipp in der Forschung mal auf 「Einmal forschen」, danach geht’s los.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ist in Arbeit – gute Handarbeit braucht halt kurz. Nach dem Countdown geht’s von allein ins Lager.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Mit Material beginnt die Arbeit.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bei {slot} fehlt 「{item}」 für 「{name}」. Schau bei 「Quellen anzeigen」.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Bei {slot} fehlt 「{item}」. Sieh bei 「Quellen anzeigen」 nach.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was wollen wir auf {slot} machen? Tipp auf 「Rezept wählen」, dann besorgen wir Schritt für Schritt das Material.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für Stufe {target} wähl {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Für mehr Platz tipp auf 「{purchase}」, 「Ort wählen」 und 「Platzieren」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Das Gold reicht leider noch nicht. Verkauf erst was im Lager über 「Verkaufen」, dann zurück zu 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch etwas Gold. Erst im Lager 「Verkaufen」, dann ab in die 「Sammelverwaltung」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Für 「{name}」 wähl bei {slot} über 「{button}」 das Rezept.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Das Rezept für 「{name}」 fehlt uns noch. Tipp in der Forschung erst mal auf 「Einmal forschen」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ist gerade in Arbeit – bloß nicht schmutzig machen! Nach dem Countdown landet’s von selbst im Lager.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht fest. Sobald alles da ist, geht’s los und die fertige Ware wandert von selbst ins Lager.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für {slot} fehlt 「{item}」. Prüf erst 「Quellen anzeigen」.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Die Arbeitsfläche von {slot} ist noch frei – tipp auf 「Rezept wählen」 und leg fest, was hier entsteht.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} auf Stufe {target}. In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mehr Platz fürs Handwerk! 「{purchase}」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt Gold, dann verkauf erst mal was im Lager über 「Verkaufen」! Danach klappt’s auch mit 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold – also erst im Lager 「Verkaufen」, dann geht’s in der 「Sammelverwaltung」 weiter.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 lernen? Triff bei {slot} über 「{button}」 deine Wahl!',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Das Rezept für 「{name}」 haben wir noch nicht. Tipp in der Forschung auf 「Einmal forschen」, dann legen wir los!',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Geduld mit 「{name}」. Nach dem Countdown geht’s ins Lager.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht fest. Ist das Material da, legen wir los!',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für {slot} fehlt 「{item}」! Schau bei 「Quellen anzeigen」 nach.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Na, welches Handwerk willst du heute lernen? {slot} ist frei – tipp auf 「Rezept wählen」!',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} auf Stufe {target}! In 「Sammelverwaltung」 wählen, 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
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
      here: '「Einmal forschen」 drücken. Chance auf neue {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'In der Forschung 「Einmal forschen」 drücken. Chance auf neue {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Forschungspunkte fehlen. Aufgaben erledigen oder liefern.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Tipp auf 「Einmal forschen」! Vielleicht gibt’s neue {what}!',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Mit 「Einmal forschen」 gibt’s vielleicht neue {what}!',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Versuch’s in 「Forschung」! Vielleicht gibt’s neue {what}!',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Hol fehlende Forschungspunkte mit Aufgaben oder Lieferungen.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Mit 「Einmal forschen」 hast du Chancen auf neue {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Tipp auf 「Einmal forschen」. Mit Glück gibt’s neue {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Unter 「Forschung」 kannst du neue {what} entdecken.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Aufgaben und Lieferungen bringen fehlende Forschungspunkte.',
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
      firstChallenge: "「Herausforderung」 bei Vorrat 「Liefern」, vor Annahme 「Jetzt liefern」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Handelszug gesperrt. Rohstoffe und Zwischenprodukte dieser Runde {count}/10.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Route wählen, 「Automatisch laden」, 「Aufbrechen」. Nach Rückkehr 「Belohnungen abholen」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Handel gesperrt. Unter 「Kaufen」 die 「Handelsbedingungen」 prüfen.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Unter 「Kaufen」 auf 「Kauf bestätigen」 oder unter 「Verkaufen」 auf 「Verkauf bestätigen」 drücken.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Marktpreise gesperrt. Nötiger Produktionswert diese Runde: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Unter 「Marktpreise」 im Reiter 「Steigend」 eine Ware verkaufen.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Figur wählen, 「Schenken」, Geschenk wählen, 「Schenken bestätigen」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Gegengabe bereit. Profil öffnen und 「Gabe abholen」 drücken.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Keine Gegengabe verfügbar. Am Tag nach dem Schenken prüfen.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Unter 100 Zeitkapseln. Quellen: Gegengaben, Ballonkisten, Aufgaben.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Bei Produktion unten 「Vorspulen」 drücken. Menge wählen und 「Vorspulen」 drücken.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Ballonkisten erscheinen zufällig auf der Karte. Zum Einsammeln antippen.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Für 「Landbrot im Beutel」 auf 「Einmal forschen」 drücken.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Vorrat ausreichend? 「Jetzt liefern」. Sonst 「Annehmen」, vorbereiten, 「Liefern」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Auftragsvorlauf noch nicht gestartet. Erst eine Warencharge fertigstellen und einlagern.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Keine Aufträge. In {minutes} Min. erneut prüfen.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Aufträge in {minutes} Min. prüfen. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Aufträge in {minutes} Min. prüfen. Erst 「{place}」 öffnen. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Auftrag lieferbereit. Auftrag öffnen und 「Liefern」 drücken.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Es fehlen {left} Stk. 「{item}」. Bestand ergänzen und 「Liefern」 drücken.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: '「{name}」 kann noch nicht freigeschaltet werden.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Forschungspunkte fehlen. Aufgaben erledigen oder liefern.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: '「Verkaufen」 drücken, Menge wählen, 「Verkauf bestätigen」.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: '「Einmal forschen」 drücken. Nach 「Landbrot im Beutel」 folgt 「Zuckerrohr」.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'In 「Forschung」 「Zuckerrohr」 freischalten. Auf dem Feld 「Aussäen」 oder 「Anbau wechseln」.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Artikeldetails öffnen, 「Mindestbestand」 wählen, positive Menge eingeben und 「Speichern」 drücken.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Ziel 3 Warenrezepte. 「Einmal forschen」 drücken. Neue Waren zählen.',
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
      newFarmGate: 'Produktionswert unter Aufgabenziel. Produktion fortsetzen.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Ertrag und Rücksetzung prüfen. Bei Verkauf 「Gut verkaufen」 und 「Verkauf bestätigen」.',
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
      orderPlan: "Prüf nach Annahme den 「Auftragsplan」. Dann 「Planung bestätigen」!",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Nimm eine 「Herausforderung」 an. Ist alles da, tipp auf 「Liefern」!",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Für den Handelszug brauchen wir 10 Rohstoffe oder Zwischenprodukte. Diese Runde haben wir {count}.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Wähl bei 「Handelszug」 die Route, dann 「Automatisch laden」 und 「Aufbrechen」. Danach 「Belohnungen abholen」!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Noch kein Handel. Prüf in 「Kaufen」 die 「Handelsbedingungen」!",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Unter 「Kaufen」 auf 「Kauf bestätigen」 oder unter 「Verkaufen」 auf 「Verkauf bestätigen」 tippen.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Ab {value} Produktionswert pro Runde siehst du 「Marktpreise」 im Lager!",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Öffne im Lager 「Marktpreise」, schau unter 「Steigend」 nach und verkauf einfach was davon aus deinem Bestand!",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Such wen aus, tipp auf 「Schenken」, wähl was und tipp auf 「Schenken bestätigen」!",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Eine Gegengabe! Öffne das Profil und tipp auf 「Gabe abholen」!",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Schau am Tag nach dem Schenken nach der Gegengabe!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Du hast noch unter 100 Zeitkapseln – Gegengaben, Ballonkisten und etliche Aufgaben füllen deinen Vorrat schnell auf!",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Läuft gerade eine Produktion, tipp unten auf 「Vorspulen」, such eine Menge aus und drück noch mal 「Vorspulen」!",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Über die Karte schweben immer mal Ballonkisten vorbei – siehst du eine, einfach antippen und einsammeln!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Lern mit 「Einmal forschen」 erst 「Landbrot im Beutel」. Dann backen wir!',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Erst 「Annehmen」, bei voller Menge 「Liefern」. Schon alles da? 「Jetzt liefern」!',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Machen wir in der Fertigung Ware! Ist sie im Lager, schau nach Aufträgen.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Schau in {minutes} Min. nach neuen Aufträgen!',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Schau in {minutes} Min. wieder rein! {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Schau in {minutes} Min. wieder rein! Erst zu 「{place}」. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Es ist ja schon alles da! Öffne den Auftrag und tipp einfach auf 「Liefern」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Für 「{item}」 fehlen {left} Stück. Danach tipp auf 「Liefern」!',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 ist noch gesperrt.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Wähl die Ware, tipp auf 「Verkaufen」 und 「Verkauf bestätigen」.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Tipp auf 「Einmal forschen」! Nach 「Landbrot im Beutel」 kommt 「Zuckerrohr」!',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Hol 「Zuckerrohr」 in 「Forschung」. Dann am Feld 「Anbau wechseln」 oder 「Aussäen」.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Trag in den Details bei 「Mindestbestand」 mehr als 0 ein, dann 「Speichern」!',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Wir brauchen 3 Warenrezepte. Tipp auf 「Einmal forschen」!',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Wir haben noch keine 3 Warenrezepte.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'In 「Forschung」 auf 「Einmal forschen」 tippen! 20 Artikel genügen.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Für {branch} ist noch keine Sorte frei.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Für die Verarbeitung in {branch} fehlt uns noch ein Rezept.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Für kombinierte Waren fehlt uns leider noch ein Rezept.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ohne {what} klappt 「{purchase}」 leider noch nicht.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Uns fehlt noch Produktionswert. Machen wir weiter!',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Prüf Ertrag und Rücksetzung. Sicher? Dann 「Gut verkaufen」 und 「Verkauf bestätigen」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Vor der Übergabe müssen erst die Einstiegsaufgaben durch sein – mach unter 「Aufgaben」 die Hauptreihe fertig!',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Such dir unter 「Verbesserungen」 eine offene Stufe aus und tipp mit genug Premium-Forschungspunkten auf 「Ausbau bestätigen」!',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Wähl in 「Verbesserungen」 die 「Vertretungsdauer」. Genug Premium-Forschungspunkte? 「Ausbau bestätigen」!',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte für 「Verbesserungen」!',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte! Erhöhe in 「Verbesserungen」 die 「Vertretungsdauer」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Prüf nach Annahme die Linien im 「Auftragsplan」. Dann 「Planung bestätigen」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Nimm eine 「Herausforderung」 an. Bei voller Menge tipp auf 「Liefern」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Der Handelszug braucht 10 Rohstoffe oder Zwischenprodukte aus dieser Runde. Bisher sind es {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Wähl bei 「Handelszug」 die Route, dann 「Automatisch laden」 und 「Aufbrechen」. Nach Rückkehr 「Belohnungen abholen」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Noch kein Handel. Prüfe unter 「Kaufen」 die 「Handelsbedingungen」.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Ein Geschäft mit dem Wanderhändler reicht schon – ob 「Kauf bestätigen」 oder 「Verkauf bestätigen」, beides zählt.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Ab {value} Produktionswert in dieser Runde zeigt das Lager 「Marktpreise」.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Öffne im Lager 「Marktpreise」, schau in die Liste 「Steigend」 und verkauf einmal etwas aus deinem Vorrat.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Wähle eine Person, tipp auf 「Schenken」, wähle die Gabe und tipp auf 「Schenken bestätigen」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Eine Gegengabe wartet. Öffne das Profil und tipp auf 「Gabe abholen」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Die Gegengabe holst du nur am Tag nach dem Schenken ab.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Noch keine 100 Zeitkapseln beisammen – über Gegengaben und Ballonkisten sammelst du schnell genug an.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Während eine Linie läuft, tipp unten auf 「Vorspulen」, stell die Menge ein und drück noch mal 「Vorspulen」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Ab und zu treiben Ballonkisten über die Karte – siehst du eine, tipp sie einfach im Vorbeigehen an.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Tipp für 「Landbrot im Beutel」 auf 「Einmal forschen」. Danach backen wir.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Alles da? 「Jetzt liefern」. Sonst erst 「Annehmen」, bei voller Menge 「Liefern」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Erst eine Charge in der Fertigung. Ist sie im Lager, prüfen wir die Aufträge.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sehen wir in {minutes} Min. nach neuen Aufträgen.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Prüfen wir die Aufträge in {minutes} Min. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'In {minutes} Min. prüfen wir erneut. Zuerst zu 「{place}」. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Ein Auftrag ist komplett vorbereitet – tipp einfach auf 「Liefern」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Bei 「{item}」 fehlen {left} Stück. Ist alles da, tipp auf 「Liefern」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 lässt sich im Moment noch nicht freischalten.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Tipp auf 「Verkaufen」, prüf die Menge, dann 「Verkauf bestätigen」.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Tipp auf 「Einmal forschen」. Auf 「Landbrot im Beutel」 folgt 「Zuckerrohr」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Schalte 「Zuckerrohr」 in 「Forschung」 frei. Dann am Feld 「Aussäen」 oder 「Anbau wechseln」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Trag in den Details bei 「Mindestbestand」 mehr als 0 ein. Dann 「Speichern」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Wir brauchen 3 Warenrezepte. Tipp öfter auf 「Einmal forschen」.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Noch haben wir keine 3 Warenrezepte.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Hol neue Artikel über 「Forschung」. 20 im Katalog genügen.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Bei {branch} ist noch keine Sorte frei.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'In {branch} fehlt noch ein Verarbeitungsrezept.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Für kombinierte Waren haben wir noch kein Rezept.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Solange wir noch keine {what} haben, geht 「{purchase}」 noch nicht.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Der Produktionswert reicht noch nicht. Produzieren wir weiter.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Prüf Erlös und Rücksetzung. Wenn du bereit bist, 「Gut verkaufen」 und 「Verkauf bestätigen」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Solange der Einstieg noch offen ist, geht die Übergabe nicht. Machen wir erst die Hauptreihe unter 「Aufgaben」 fertig.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Such unter 「Verbesserungen」 eine offene Stufe aus – reichen die Premium-Forschungspunkte, tipp auf 「Ausbau bestätigen」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Wähle bei 「Verbesserungen」 die 「Vertretungsdauer」. Genug Premium-Forschungspunkte? 「Ausbau bestätigen」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte. Nutze sie dann für 「Verbesserungen」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte. Erhöhe dann in 「Verbesserungen」 die 「Vertretungsdauer」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Neugierig auf 「Landbrot im Beutel」? Tipp auf 「Einmal forschen」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Tipp auf 「Einmal forschen」! Nach 「Landbrot im Beutel」 kommt 「Zuckerrohr」!',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Was kommt noch? Versuch 「Einmal forschen」, bis du 3 Warenrezepte hast!',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Neue Wirkung testen? Wähl bei 「Verbesserungen」 und tipp auf 「Ausbau bestätigen」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Länger vertreten? Wähl in 「Verbesserungen」 die 「Vertretungsdauer」, dann 「Ausbau bestätigen」!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Oh, 「{name}」 ist noch gesperrt!',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Noch keine 3 Warenrezepte!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Bei {branch} warten neue Sorten!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Wie wohl die Verarbeitungsrezepte für {branch} aussehen?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Uns fehlen noch Kombirezepte!',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne {what} klappt das mit 「{purchase}」 noch nicht!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte für 「Verbesserungen」!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Mit Premium-Forschungspunkten aus 「Gut verkaufen」 steigt per Ausbau die 「Vertretungsdauer」!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Wow, schon freigeschaltet! Schnell zurück zu 「{place}」 und einplanen – ich will sehen, wie’s läuft!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Freigeschaltet! Tipp bei 「{place}」 auf 「{purchase}」 und such einen Ort aus!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Erst das Rezept. Tipp für 「Landbrot im Beutel」 auf 「Einmal forschen」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: '「Zuckerrohr」 folgt auf 「Landbrot im Beutel」. Tipp auf 「Einmal forschen」.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Ziel sind 3 Warenrezepte. Probier mehrmals 「Einmal forschen」.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Prüf Wirkung und Preis in 「Verbesserungen」, dann tipp auf 「Ausbau bestätigen」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Prüf unter 「Verbesserungen」 die Kosten der 「Vertretungsdauer」, dann 「Ausbau bestätigen」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Hm? 「{name}」 lässt sich im Moment noch nicht freischalten.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Drei Warenrezepte haben wir noch nicht beisammen.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Hm, die Sorten für {branch} müssen wir erst erforschen.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Übrigens, für die Verarbeitung in {branch} fehlt noch ein Rezept.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Für kombinierte Waren liegt uns noch kein Rezept vor.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne {what} kommen wir bei 「{purchase}」 noch nicht weiter.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte. Wähl danach unter 「Verbesserungen」 einen Ausbau.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Mit Premium-Forschungspunkten aus 「Gut verkaufen」 kannst du bei 「Verbesserungen」 die 「Vertretungsdauer」 erhöhen.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Aha, das ist ja schon freigeschaltet. Geh einfach zurück zu 「{place}」 und plan es ein.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Die Sorte ist schon da. Geh zurück zu 「{place}」 und tipp auf 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Tipp auf 「Verkaufen」, prüf die Menge, dann 「Verkauf bestätigen」. Lieferungen zählen auch!',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'In den Details bei 「Mindestbestand」 mehr als 0 eintragen, dann 「Speichern」!',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Tipp auf 「Verkaufen」! Genug Gold? Zurück zu 「{place}」 und 「{button}」 antippen.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Klick, ich hab nachgerechnet – dein Gold reicht! Fix zurück zu 「{place}」 und auf 「{button}」 tippen.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Hm, bei 「Verkaufen」 Menge wählen, dann 「Verkauf bestätigen」. Liefern zählt auch.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Trag bitte in den Details bei 「Mindestbestand」 mehr als 0 ein, dann 「Speichern」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Erst etwas 「Verkaufen」. Reicht das Gold, tipp bei 「{place}」 auf 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Ich hab gerade nachgezählt, das Gold reicht jetzt! Geh einfach zurück zu 「{place}」 und tipp auf 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Noch keine 20 Artikel? Tipp in 「Forschung」 auf 「Einmal forschen」.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Produziere bitte weiter, bis der Produktionswert für die Aufgabe reicht.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Prüf bitte Ertrag und Rücksetzung. Dann 「Gut verkaufen」 und 「Verkauf bestätigen」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Solange die Einstiegsaufgaben noch laufen, geht die Übergabe noch nicht. Geh bitte erst die Hauptreihe unter 「Aufgaben」 durch.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: '20 Artikel genügen! Tipp in 「Forschung」 mal auf 「Einmal forschen」!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Noch etwas produzieren! Stimmt der Produktionswert, reden wir über die Übergabe.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Pläne fürs nächste Mal? Prüf Ertrag und Rücksetzung. Dann 「Gut verkaufen」 und 「Verkauf bestätigen」!',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Oho, du willst jetzt schon übergeben? Erst mal die Einstiegsreihe unter 「Aufgaben」 fertigmachen, dann schmieden wir Pläne!',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Alles da? 「Jetzt liefern」! Sonst erst 「Annehmen」, bei voller Menge 「Liefern」!',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Vom Rumstehen am Schalter entsteht ja keine Ware! Mach erst eine Warencharge fertig und komm wieder, sobald sie im Lager liegt.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Warte nicht hier rum! Schau in {minutes} Min. nach Aufträgen.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Noch {minutes} Min.! Mach erst was anderes. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'In {minutes} Min. wieder nachsehen! Erst zu 「{place}」. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Hab nachgezählt! Bei 「{item}」 fehlen {left} Stück. Merk’s dir!',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Ich hab extra für dich nachgezählt, es ist alles da! Worauf wartest du noch – tipp auf 「Liefern」!',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Alles da? Tipp auf 「Jetzt liefern」. Sonst erst 「Annehmen」 und bei voller Menge 「Liefern」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Nur Weizen? Schalte 「Zuckerrohr」 in 「Forschung」 frei. Dann 「Aussäen」 oder 「Anbau wechseln」.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Hol 「Zuckerrohr」 über 「Forschung」. Leer? 「Aussäen」. Bei Weizen 「Anbau wechseln」!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Schalten wir erst mal süße Tierchen frei!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Wir haben noch gar keine Tierchen – der Stall muss kurz warten!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Erst müssen wir halt eine Tierart freischalten.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne Tierart eilt es mit dem Stall ja noch nicht.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Schalt erst mal eine Fischart frei, den Rest übernehm ich!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Noch keine Fischart am Start – der Teich muss kurz warten!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Vom bloßen Warten hüpft leider kein Fisch in den Teich.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Der Teich muss auf die erste Fischart warten.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '… Wir müssen erst noch ein Mineral freischalten.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '… Ohne Mineral können wir noch kein Bergwerk kaufen.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Erst brauchen wir ein Mineral, bevor wir loslegen können.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Im Moment fehlt noch ein Mineral, da lässt sich kein Bergwerk kaufen.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'Für {branch} fehlt uns noch ein Verarbeitungsrezept!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Lernen wir erst mal ein Verarbeitungsrezept für {branch}.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Für kombinierte Waren brauchen wir erst mal ein Rezept.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Für kombinierte Waren fangen wir beim Rezept an!' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Ort: 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Schau erst mal bei 「{place}」 rein! {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Gehen wir zuerst zu 「{place}」. {text}',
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
      female: 'Hier reicht die Stufe schon! Schau rüber zum anderen Platztyp, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Dieser Platztyp passt schon, jetzt fehlt noch der andere. Dort auf 「Ausbauen」, Preis prüfen und 「Ausbau bestätigen」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Beim Verarbeitungsplatz passt’s schon! Ab rüber zum anderen Typ, dort 「Ausbauen」 und 「Ausbau bestätigen」!',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Der Verarbeitungsplatz reicht schon – fehlt noch der andere Typ. Tipp dort auf 「Ausbauen」 und 「Ausbau bestätigen」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Der Fertigungsplatz ist schon weit genug, fehlt noch der andere Typ. Dort 「Ausbauen」, kurz prüfen und 「Ausbau bestätigen」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Der Fertigungsplatz passt schon – jetzt ist der andere Typ dran! Dort auf 「Ausbauen」 und 「Ausbau bestätigen」.',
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
      quality: 'Genug Punkte! Tipp auf 「Einmal forschen」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Öfter versuchen? Dann tipp auf 「Alle forschen」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Prüf in 「Verbesserungen」 die Wirkung von 「{name}」. Dann 「Ausbau bestätigen」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Die Forschungspunkte reichen. Tipp auf 「Einmal forschen」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Für alle auf einmal wähl 「Alle forschen」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Prüf den Preis für 「{name}」 in 「Verbesserungen」, dann 「Ausbau bestätigen」.',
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
      achievements: "Hier siehst du all deine bisherigen Erfolge auf einen Blick – und gleich, was als Nächstes winkt.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Sympathie und Tageswunsch siehst du hier. Wähl für Schenken oder Figur wechseln erst jemanden aus.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Hier findest du Produktionsstatus, Lagerwert und Gesamteinnahmen.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Zeitpunkt und Produktionswert jedes Gutverkaufs habe ich dir hier ordentlich festgehalten.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Hier stehen Material, Quellen und Verwendung. Auch gesperrte Einträge zeigen Forschungsvoraussetzungen.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Prüf vor der Übergabe die erwarteten Premium-Forschungspunkte und die Einstellungen für die nächste Runde.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ton und Spielstand findest du genau hier – stell dir alles ganz gemütlich so ein, wie es dir passt.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Hey, dein persönliches Ehrenbuch! Schau mal, was noch fehlt – such dir gleich das nächste Ziel aus!",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Hier stehen Sympathie und Tageswunsch. Wen wählst du für Schenken oder Figur wechseln?',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Schau dir Produktionsstatus, Lagerwert und Gesamteinnahmen an. Was machen wir als Nächstes?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Alte Zeiten? Hier stehen Zeitpunkt und Produktionswert jedes Gutverkaufs!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Material, Quellen, Verwendung? Schau mal rein! Auch gesperrte Einträge zeigen Forschungsvoraussetzungen.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Erst Premium-Forschungspunkte und Einstellungen für die nächste Runde prüfen. Dann reden wir über den Verkauf!',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Hier regelst du den Ton – und deinen Spielstand kannst du hier auch ganz einfach sichern oder laden!',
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
      female: 'Auf {slot} wächst ja noch gar nichts. Tipp auf 「{button}」, such was aus und schau zu, wie es wächst.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} liegt brach – so ein gutes Stück Land! Tipp auf 「{button}」 und bring Saat in die Erde.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ist frei! Such dir über 「{button}」 ein Tierchen aus!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} steht leer. Wähl bei 「{button}」 eine Tierart.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ist noch frei – den übernehm ich gleich mit! Tipp auf 「{button}」 und wähl eine Fischart!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} wartet auf Fische! Wähl bei 「{button}」 eine Art.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} wartet noch … Tipp einfach auf 「{button}」 und wähl ein Mineral aus.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Für {slot} läuft noch kein Abbau. Tipp auf 「{button}」 und wähl ein Mineral, dann legen wir los.',
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Aktuelle Linie frei. Unter 「{button}」 eine Sorte wählen.',
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'Linie hat zu wenig 「{item}」. 「Quellen anzeigen」 drücken.',
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: 'Aktuelle Linie in Bereitschaft. Mit 「Rezept wählen」 die Produktion festlegen.',
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Auf diesem Feld wächst ja noch gar nichts. Tipp auf 「{button}」, such was aus und schau zu, wie es wächst.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Dieses Feld liegt brach – so ein gutes Stück Land! Tipp auf 「{button}」 und bring Saat in die Erde.',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Der Stall ist leer! Wähl bei 「{button}」 ein Tierchen!',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Der Stall ist frei. Such über 「{button}」 eine Tierart aus.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Der Teich ist frei! Wähl bei 「{button}」 eine Fischart, ich übernehm den Rest!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Die Fische fehlen noch! Such bei 「{button}」 eine Art aus.',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Dieses Bergwerk wartet noch … Tipp einfach auf 「{button}」 und wähl ein Mineral aus.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Für dieses Bergwerk läuft noch kein Abbau. Tipp auf 「{button}」 und wähl ein Mineral, dann legen wir los.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{item}」 fehlt! Tipp auf 「Quellen anzeigen」. Ist alles da, geht’s los!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Dieser Verarbeitungsplatz dreht Däumchen! Tipp fix auf 「Rezept wählen」, damit hier mal was läuft!',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Hier fehlt 「{item}」. Schau bei 「Quellen anzeigen」 nach.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was machen wir? Erst 「Rezept wählen」, dann gemeinsam Material besorgen.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Es fehlt 「{item}」. Prüf zuerst 「Quellen anzeigen」.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Die Arbeitsfläche dieses Fertigungsplatzes ist noch frei – tipp auf 「Rezept wählen」 und leg fest, was hier entsteht.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{item}」 fehlt! Schau bei 「Quellen anzeigen」. Ist alles da, legen wir los!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Na, welches Handwerk willst du heute lernen? Dieser Fertigungsplatz ist frei – tipp auf 「Rezept wählen」!',
      },
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: '「{purchase}」 drücken, dann 「Ort wählen」 und 「Platzieren」.',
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
      pending: 'Auftrag offen. Bei Vorrat 「Jetzt liefern」, sonst 「Annehmen」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'Auftragsliste leer. Neue Aufträge erscheinen hier.',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Als Nächstes steht 「{name}」 an – machen wir das erst fertig, dann geht’s weiter!' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Hm, als Nächstes kommt 「{name}」. Schauen wir uns erst die Details an und legen dann los.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Falls du übergeben möchtest, schau bitte unter 「Gut verkaufen」 nach den Premium-Forschungspunkten und überleg in Ruhe.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Na, Lust auf die nächste Runde? Schau unter 「Gut verkaufen」 nach den Premium-Forschungspunkten – und hol mich dazu, bevor du’s machst!' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Leer! Tipp auf 「Zucht beginnen」 und wähl ein Tierchen!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ein neuer Stall! 「Stall kaufen」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Noch keine Tierart! Versuch’s öfter in 「Forschung」!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Hier ist noch Platz frei – tipp ruhig auf 「Zucht beginnen」 und such ein passendes Tier aus.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Für den Stall auf 「Stall kaufen」, 「Ort wählen」 und 「Platzieren」 tippen.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Im Moment fehlt uns noch eine Tierart. Forsche einfach ein paar Mal – mit Glück wird bald eine frei.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Das Feld wartet ja noch auf Saat. Tipp auf 「Aussäen」, such was aus und schau den Keimen beim Wachsen zu.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Fürs Feld tipp auf 「Feld kaufen」, 「Ort wählen」 und 「Platzieren」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Gutes Land lässt man doch nicht brachliegen! Tipp auf 「Aussäen」 und bring die Saat in die Erde.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Erst 「Feld kaufen」, dann 「Ort wählen」. Passt’s? 「Platzieren」!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '… Das Bergwerk ist noch frei. Tipp einfach auf 「Abbauen」 und wähl ein Mineral aus.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '… Tipp auf 「Bergwerk kaufen」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '… Noch kein Mineral. Versuch’s öfter in 「Forschung」.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Das Bergwerk ist startklar, es fehlt nur noch die Auswahl. Tipp auf 「Abbauen」 und wähl ein Mineral.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Erst 「Bergwerk kaufen」, dann 「Ort wählen」, prüfen und 「Platzieren」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ohne Mineral kein Bergwerk. Versuch es öfter in 「Forschung」.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Diesen Teich übernehme ich! Tipp fix auf 「Zucht beginnen」 und wähl eine Fischart, dann legen wir los!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ein Teich! 「Fischteich kaufen」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Noch keine Fische? Versuch’s öfter in 「Forschung」, dann übernehm ich!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Der Teich ist ja schon da, nur die Fische fehlen noch! Tipp auf 「Zucht beginnen」 und such eine Fischart aus.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Erst 「Fischteich kaufen」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Der Teich muss warten. Versuch’s öfter in 「Forschung」 für eine Fischart.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Uns fehlt 「{name}」! Such bei 「Quellen anzeigen」, dann geht’s los!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Der Platz steht still! Tipp fix auf 「Rezept wählen」 und pack Arbeit drauf – nicht trödeln!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für die Charge fehlt 「{name}」. Schau bei 「Quellen anzeigen」 nach.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Suchen wir erst mal ein Rezept aus. Tipp auf 「Rezept wählen」, dann gehen wir’s Schritt für Schritt an.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Noch fehlt 「{name}」. Prüf erst 「Quellen anzeigen」.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Der Platz ist frei. Erst 「Rezept wählen」, dann Material besorgen.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 fehlt! Such bei 「Quellen anzeigen」, dann legen wir los!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Na, was willst du heute lernen? Tipp auf 「Rezept wählen」, damit fangen wir direkt an!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Der Preis für 「{name}」 fällt. Prüf Menge und Preis bei 「Verkaufen」.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Der Preis für 「{name}」 steigt! Über 「Verkaufen」 wählst du die Menge.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Ähm, der Preis für 「{name}」 ist gesunken. Schau mal bei 「Verkaufen」.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Der Preis für 「{name}」 ist gestiegen. Magst du auf 「Verkaufen」 tippen?',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Punkte genug! Tipp in 「Forschung」 auf 「Einmal forschen」. Was kommt wohl?' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Hm, die Forschungspunkte reichen ja schon. Schau unter 「Forschung」 vorbei und tipp auf 「Einmal forschen」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Noch kein Handel! Was fehlt bei 「Handelsbedingungen」?",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Schau unter 「Handelszug-Bedingungen」! Du brauchst diese Runde 10 Rohstoffe oder Zwischenprodukte.",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Handel geht noch nicht. Prüfen wir die 「Handelsbedingungen」.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Unter 「Handelszug-Bedingungen」 siehst du, wie viele Sorten noch fehlen.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ich hab längst nachgezählt – stimmt aufs Stück genau! Worauf wartest du noch, tipp auf 「Liefern」!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Neuer Auftrag! Alles da? 「Jetzt liefern」! Sonst erst 「Annehmen」.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Gerade ist kein Auftrag da. Steh doch nicht einfach am Schalter rum – sobald einer reinkommt, liegt er hier!',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Für diesen Auftrag ist alles komplett! Tipp auf 「Liefern」, dann ist dein Versprechen sauber eingelöst.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Prüf die Menge. Bei genug Vorrat 「Jetzt liefern」, sonst erst 「Annehmen」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Gerade gibt es noch keine neuen Aufträge. Keine Eile – sobald einer ankommt, findest du ihn direkt hier.',
      },
    },
  },
};
