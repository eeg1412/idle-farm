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
        buyMore: 'Mehr Platz? Tipp auf 「{purchase}」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Noch {what}! Tipp auf 「{purchase}」, 「Ort wählen」, 「Platzieren」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Gold fehlt. Im Lager was 「Verkaufen」, dann 「{purchase}」!',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für Gold im Lager was 「Verkaufen」, dann zur 「Sammelverwaltung」!',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 und wähl 「{name}」!',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Versuch’s mit 「Einmal forschen」. Plan 「{name}」 ein, sobald es klappt!',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Die Charge für 「{name}」 läuft. Danach geht’s ins Lager!',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Die fertige Charge geht ins Lager!',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bei {slot} fehlt 「{item}」 für 「{name}」. Tipp auf 「Quellen anzeigen」!',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Bei {slot} fehlt 「{item}」. Schau unter 「Quellen anzeigen」!',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring {place} auf Stufe {target}! In 「Sammelverwaltung」 auf 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Nach 「{purchase}」 auf 「Ort wählen」, prüfen und 「Platzieren」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Platz? Tipp auf 「{purchase}」, 「Ort wählen」 und 「Platzieren」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Ergänzen wir {what}. Erst 「{purchase}」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Gold fehlt. Erst im Lager etwas 「Verkaufen」, dann 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 und wähle 「{name}」.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für 「{name}」 versuch 「Einmal forschen」. Plane es erst bei Erfolg ein.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Die Charge für 「{name}」 läuft. Danach geht’s ins Lager.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Nach Abschluss geht’s ins Lager.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bei {slot} fehlt für 「{name}」 noch 「{item}」. Tippe auf 「Quellen anzeigen」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Bei {slot} fehlt 「{item}」. Schau unter 「Quellen anzeigen」 nach.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für Stufe {target} wähle {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähle {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Noch ein Feld? Nach 「{purchase}」 auf 「Ort wählen」 und 「Platzieren」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt Gold? Im Lager kannst du etwas 「Verkaufen」. Dann klappt 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau erst im Lager etwas 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Wähl bei {slot} über 「{button}」 doch 「{name}」.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Uns fehlen Samen für 「{name}」. Versuch’s mit 「Einmal forschen」.',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst. Die Ernte geht von allein ins Lager.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist gewählt. Die Ernte geht von allein ins Lager.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring das Feld auf Stufe {target}. Tipp in 「Sammelverwaltung」 auf 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl ein Feld in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Erst 「{purchase}」, dann 「Ort wählen」. Passt’s? 「Platzieren」!',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Gold knapp? Erst im Lager was 「Verkaufen」, dann 「{purchase}」!',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Geld für den Ausbau? Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」!',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 und sä 「{name}」 aus.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für Saatgut von 「{name}」 tipp auf 「Einmal forschen」. Mit Glück können wir dann säen.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Der Anbau von 「{name}」 läuft. Die Ernte geht ins Lager!',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist gewählt. Die Ernte geht von selbst ins Lager!',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring das Feld auf Stufe {target}! In 「Sammelverwaltung」 auf 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl das Feld in 「Sammelverwaltung」. Nach 「Ausbauen」 prüf den Preis, dann 「Ausbau bestätigen」!',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tipp auf 「{purchase}」! Dann 「Ort wählen」 und 「Platzieren」!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Stall! 「{purchase}」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Gold fehlt! Fix im Lager was 「Verkaufen」, dann 「{purchase}」!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Verkauf etwas im Lager! Dann geht’s zur 「Sammelverwaltung」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」! Züchten wir 「{name}」!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Lust auf 「{name}」? Versuchen wir’s mit 「Einmal forschen」!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Die Zucht für 「{name}」 läuft! Danach geht der Ertrag ins Lager!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht fest! Ich passe auf die Kleinen auf!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring den Stall auf Stufe {target}! Tipp in 「Sammelverwaltung」 auf 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl den Stall in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Erst 「{purchase}」, dann 「Ort wählen」. Passt’s, tipp auf 「Platzieren」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Stall? Nach 「{purchase}」 auf 「Ort wählen」 und 「Platzieren」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Es fehlt Gold. Erst im Lager etwas 「Verkaufen」, dann 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Uns fehlt Gold. Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Wie wär’s mit 「{name}」? Wähl bei {slot} einfach 「{button}」.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Du möchtest 「{name}」? Versuch’s in Ruhe mit 「Einmal forschen」.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Die Zucht von 「{name}」 läuft. Der Ertrag geht ins Lager.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Ich pass auf die Tiere auf.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für Stufe {target} wähl den Stall in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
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
        funds: 'Gold knapp? Fix im Lager 「Verkaufen」, dann 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Hol dir Gold! Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Wähl in {slot} über 「{button}」 gleich 「{name}」!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist gesperrt! Versuch’s mit 「Einmal forschen」!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ich pflege 「{name}」! Der Fang geht ins Lager.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist gewählt! Ich zieh die Fische bis zum Fang groß!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring den Teich auf Stufe {target}! Unter 「Sammelverwaltung」 tipp auf 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl den Teich in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tipp auf 「{purchase}」, dann 「Ort wählen」. Hier? 「Platzieren」!',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Teich? Nach 「{purchase}」 auf 「Ort wählen」 und 「Platzieren」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Flaute? Erst im Lager was 「Verkaufen」, dann 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Gold knapp? Im Lager was 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 für {slot}? Wähl die Art über 「{button}」.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für 「{name}」 reicht die Angel nicht. Versuch 「Einmal forschen」!',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Lass 「{name}」 Zeit. Der Fang geht von allein ins Lager.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Das Netz hol ich schon ein.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für Stufe {target} wähl den Teich in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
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
        funds: 'Gold fehlt … Verkauf etwas im Lager. Dann klappt 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Gold fehlt … Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 … und wähl 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist gesperrt … Versuch’s mit 「Einmal forschen」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ich baue 「{name}」 ab. Das Erz geht von selbst ins Lager.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '… 「{name}」 ist gewählt. Das Erz kommt ins Lager.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring das Bergwerk auf Stufe {target}. Tipp in 「Sammelverwaltung」 auf 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl das Bergwerk in 「Sammelverwaltung」 … dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Nach 「{purchase}」 auf 「Ort wählen」. Lage prüfen, dann 「Platzieren」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Bergwerk? Erst 「{purchase}」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Dir fehlt Gold. Erst im Lager 「Verkaufen」, dann 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt Gold. Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 und wähl 「{name}」 aus.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für 「{name}」 versuch 「Einmal forschen」. Bei Erfolg plane den Abbau.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Wir bauen 「{name}」 ab. Das Erz kommt von selbst ins Lager.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Wir bauen 「{name}」 ab. Das Erz geht von selbst ins Lager.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für Stufe {target} wähle das Bergwerk in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähle das Bergwerk in 「Sammelverwaltung」. Nach 「Ausbauen」 prüfe den Preis, dann 「Ausbau bestätigen」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mehr Platz! 「{purchase}」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Gold fehlt! Im Lager 「Verkaufen」, dann 「{purchase}」!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Erst Gold holen! Im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tipp bei {slot} auf 「{button}」 und wähl fix 「{name}」!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist gesperrt! Versuch’s mit 「Einmal forschen」!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft! Nach dem Countdown geht’s ins Lager.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant! Mit Material geht’s los, danach ins Lager.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bei {slot} fehlt 「{item}」 für 「{name}」! Tipp auf 「Quellen anzeigen」!',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Bei {slot} fehlt 「{item}」! Tipp auf 「Quellen anzeigen」.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} ist frei! Schnell auf 「Rezept wählen」!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring {place} auf Stufe {target}! Tipp in 「Sammelverwaltung」 auf 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl {place} in 「Sammelverwaltung」! Dann 「Ausbauen」 und 「Ausbau bestätigen」!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Noch ein Platz? Tipp auf 「{purchase}」, 「Ort wählen」 und 「Platzieren」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt Gold? Im Lager kannst du etwas 「Verkaufen」. Dann wähl 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Gold fehlt noch. Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Für 「{name}」 tipp bei {slot} auf 「{button}」.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Uns fehlt das Rezept für 「{name}」. Versuch 「Einmal forschen」.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 braucht Zeit. Die fertige Charge geht ins Lager.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist geplant. Mit Material beginnt die Arbeit.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bei {slot} fehlt 「{item}」 für 「{name}」. Schau bei 「Quellen anzeigen」.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Bei {slot} fehlt 「{item}」. Sieh bei 「Quellen anzeigen」 nach.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bei {slot} erst 「Rezept wählen」, dann besorgen wir das Material.',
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
        funds: 'Fehlt Gold? Erst im Lager etwas 「Verkaufen」, dann 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für Gold erst im Lager 「Verkaufen」, dann zurück zur 「Sammelverwaltung」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Für 「{name}」 wähl bei {slot} über 「{button}」 das Rezept.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für 「{name}」 fehlt das Rezept. Tipp auf 「Einmal forschen」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ich mache 「{name}」. Die fertige Ware geht ins Lager.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Für 「{name}」 geht’s los, sobald alles da ist. Die Ware kommt ins Lager.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für {slot} fehlt 「{item}」. Prüf erst 「Quellen anzeigen」.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} ist frei. Tipp zuerst auf 「Rezept wählen」.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring {place} auf Stufe {target}. Tipp in 「Sammelverwaltung」 auf 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wähl {place} in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mehr Platz fürs Handwerk! 「{purchase}」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Erst im Lager was 「Verkaufen」! Dann reicht’s für 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Gold fehlt! Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」!',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 lernen? Triff bei {slot} über 「{button}」 deine Wahl!',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für 「{name}」 fehlt das Rezept. Mit Glück klappt 「Einmal forschen」!',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Geduld mit 「{name}」. Nach dem Countdown geht’s ins Lager.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht fest. Ist das Material da, legen wir los!',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für {slot} fehlt 「{item}」! Schau bei 「Quellen anzeigen」 nach.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was willst du bei {slot} lernen? Tipp auf 「Rezept wählen」!',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bring {place} auf Stufe {target}! Unter 「Sammelverwaltung」 tipp auf 「Ausbauen」 und 「Ausbau bestätigen」.',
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
      lack: 'Uns fehlen Forschungspunkte. Mach Aufgaben oder liefere!',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Mit 「Einmal forschen」 hast du Chancen auf neue {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Tipp auf 「Einmal forschen」. Mit Glück gibt’s neue {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Unter 「Forschung」 kannst du neue {what} entdecken.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Forschungspunkte fehlen. Erledige Aufgaben oder liefere.',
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
      orderPlan: "Prüf nach dem Annehmen den 「Auftragsplan」. Passt’s? Dann 「Planung bestätigen」!",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Ware für die 「Herausforderung」 da? Vor dem Annehmen 「Jetzt liefern」, danach 「Liefern」!",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Der Handelszug braucht 10 Sorten Rohstoffe oder Zwischenprodukte. Diese Runde hast du {count} hergestellt.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Wähl bei 「Handelszug」 die Route, dann 「Automatisch laden」 und 「Aufbrechen」. Ist der Zug zurück, tipp auf 「Belohnungen abholen」!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Schau unter 「Kaufen」, was bei 「Handelsbedingungen」 fehlt!",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Wähl bei 「Kaufen」 eine Ware und tipp auf 「Kauf bestätigen」 oder bei 「Verkaufen」 auf 「Verkauf bestätigen」!",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Ab {value} Produktionswert in dieser Runde siehst du 「Marktpreise」 im Lager!",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Tipp im Lager auf 「Marktpreise」 und verkauf Vorräte unter 「Steigend」!",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Such jemanden aus. Tipp auf 「Schenken」, wähl ein Geschenk, dann 「Schenken bestätigen」!",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Die Gegengabe ist da! Tipp im Profil auf 「Gabe abholen」!",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Schau am Tag nach deinem Geschenk nach der Gegengabe!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Noch keine 100 Zeitkapseln? Sammle sie über Gegengaben, Ballonkisten und Aufgaben!",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Läuft die Linie? Tipp unten auf 「Vorspulen」, wähl die Menge, dann nochmal 「Vorspulen」!",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Siehst du eine Ballonkiste auf der Karte? Tipp sie an!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Mit 「Einmal forschen」 lernst du 「Landbrot im Beutel」!',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Alles da? 「Jetzt liefern」! Sonst erst 「Annehmen」 und bei voller Menge 「Liefern」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Mach in der Fertigung Ware. Ist sie im Lager, schau nach Aufträgen!',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Schau in {minutes} Min. nach neuen Aufträgen!',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Schau in {minutes} Min. nach Aufträgen! {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'In {minutes} Min. schauen wir nach Aufträgen. Erst zu 「{place}」! {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Alles da! Öffne den Auftrag und tipp auf 「Liefern」!',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Uns fehlen {left} Stück 「{item}」. Sind alle da, tipp auf 「Liefern」!',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 ist noch gesperrt.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Tipp auf 「Verkaufen」, wähl die Menge, dann 「Verkauf bestätigen」!',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Tipp auf 「Einmal forschen」! Nach 「Landbrot im Beutel」 kommt 「Zuckerrohr」!',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Hol 「Zuckerrohr」 in 「Forschung」. Dann am Feld 「Anbau wechseln」 oder 「Aussäen」.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Gib bei 「Mindestbestand」 mehr als 0 ein, dann 「Speichern」!',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Wir brauchen 3 Warenrezepte. Tipp auf 「Einmal forschen」!',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Wir haben noch keine 3 Warenrezepte.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Für 20 Artikel tipp in 「Forschung」 auf 「Einmal forschen」!',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Für {branch} ist nichts frei.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Uns fehlt ein Rezept für {branch}.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Uns fehlt ein Kombirezept.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Für 「{purchase}」 fehlen {what}.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Für die Aufgabe fehlt Produktionswert. Machen wir weiter!',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Prüf Erlös und Neustart. Sicher? Dann 「Gut verkaufen」 und 「Verkauf bestätigen」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Beende vor dem Verkauf die Hauptreihe unter 「Aufgaben」!',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Wähl bei 「Verbesserungen」 eine offene Stufe. Genug Premium-Forschungspunkte? Dann 「Ausbau bestätigen」!',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Wähl in 「Verbesserungen」 die 「Vertretungsdauer」. Genug Premium-Forschungspunkte? 「Ausbau bestätigen」!',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte für 「Verbesserungen」!',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte! Erhöhe in 「Verbesserungen」 die 「Vertretungsdauer」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Öffne nach dem Annehmen den 「Auftragsplan」. Prüfe die Linien, dann 「Planung bestätigen」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Ist die Ware für die 「Herausforderung」 da? Schon angenommen? Tipp auf 「Liefern」, sonst auf 「Jetzt liefern」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Für den Handelszug musst du diese Runde 10 Sorten Rohstoffe oder Zwischenprodukte herstellen. Bisher sind es {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Wähle unter 「Handelszug」 die Route, dann 「Automatisch laden」 und 「Aufbrechen」. Nach der Rückkehr tipp auf 「Belohnungen abholen」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Prüfe unter 「Kaufen」, welche 「Handelsbedingungen」 fehlen.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "「Kauf bestätigen」 oder 「Verkauf bestätigen」 genügt.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Ab {value} Produktionswert in dieser Runde zeigt das Lager 「Marktpreise」.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Schau im Lager bei 「Marktpreise」 unter 「Steigend」 nach. Verkauf dort einen Vorratsartikel.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Wähle eine Person, tipp auf 「Schenken」, such ein Geschenk aus und wähle 「Schenken bestätigen」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Die Gegengabe wartet. Tipp im Profil auf 「Gabe abholen」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Schau am Tag nach dem Schenken, ob eine Gegengabe da ist.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Dir fehlen noch Zeitkapseln bis 100. Sammle Gegengaben und öffne Ballonkisten.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Läuft die Linie, tipp unten auf 「Vorspulen」, prüfe die Menge und tipp wieder auf 「Vorspulen」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Tipp auf eine der Ballonkisten, die über die Karte treiben.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Tipp für 「Landbrot im Beutel」 auf 「Einmal forschen」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Alles da? 「Jetzt liefern」. Sonst erst 「Annehmen」, bei voller Menge 「Liefern」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Fertige eine Ware. Ist sie im Lager, prüfe die Aufträge.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sehen wir in {minutes} Min. nach neuen Aufträgen.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Schau in {minutes} Min. nach Aufträgen. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Prüfe die Aufträge in {minutes} Min. Zuerst zu 「{place}」. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Die Ware ist da. Tipp im Auftrag auf 「Liefern」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Bei 「{item}」 fehlen {left} Stück. Ist alles da, tipp auf 「Liefern」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 ist noch gesperrt.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Wähle 「Verkaufen」, prüfe die Menge, dann 「Verkauf bestätigen」.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Tipp auf 「Einmal forschen」. Auf 「Landbrot im Beutel」 folgt 「Zuckerrohr」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Schalte 「Zuckerrohr」 in 「Forschung」 frei. Dann am Feld 「Aussäen」 oder 「Anbau wechseln」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Gib unter 「Mindestbestand」 mehr als 0 ein. Dann 「Speichern」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Für 3 Warenrezepte tipp auf 「Einmal forschen」.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Wir haben keine 3 Warenrezepte.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Hol neue Artikel über 「Forschung」. 20 im Katalog genügen.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Bei {branch} ist nichts frei.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Für {branch} fehlt das Rezept.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Wir kennen kein Kombirezept.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: '「{purchase}」 erfordert {what}.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Der Produktionswert reicht für die Aufgabe noch nicht.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Prüf Erlös und Rücksetzung. Wenn du bereit bist, 「Gut verkaufen」 und 「Verkauf bestätigen」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Schließe zuerst die Hauptreihe unter 「Aufgaben」 ab.',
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
          breadRecipe: 'Lust auf 「Landbrot im Beutel」? Tipp auf 「Einmal forschen」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Tipp auf 「Einmal forschen」! Nach 「Landbrot im Beutel」 kommt 「Zuckerrohr」!',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Schon 3 Warenrezepte? Versuch’s mit 「Einmal forschen」!',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Was ändert sich? Wähl bei 「Verbesserungen」 eine Stufe, dann 「Ausbau bestätigen」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Länger vertreten? Wähl in 「Verbesserungen」 die 「Vertretungsdauer」, dann 「Ausbau bestätigen」!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Oh, 「{name}」 ist noch gesperrt!',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Wir brauchen 3 Warenrezepte!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Für {branch} ist nichts frei!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Uns fehlt das Rezept für {branch}!',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Uns fehlen noch Kombirezepte!',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne {what} geht 「{purchase}」 nicht!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte für 「Verbesserungen」!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Mit Premium-Forschungspunkten aus 「Gut verkaufen」 kannst du die 「Vertretungsdauer」 erhöhen!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Schon frei! Plan es bei 「{place}」 ein. Wie läuft’s?',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Frei! Tipp in 「{place}」 auf 「{purchase}」 und such einen Ort!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Für 「Landbrot im Beutel」 tipp auf 「Einmal forschen」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: '「Zuckerrohr」 folgt auf 「Landbrot im Beutel」. Tipp auf 「Einmal forschen」.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Für 3 Warenrezepte versuch 「Einmal forschen」.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Prüf Wirkung und Preis in 「Verbesserungen」, dann tipp auf 「Ausbau bestätigen」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Prüf unter 「Verbesserungen」 die Kosten der 「Vertretungsdauer」, dann 「Ausbau bestätigen」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Hm, 「{name}」 ist noch gesperrt.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Noch sind’s keine 3 Warenrezepte.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Für {branch} fehlt eine Sorte.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Für {branch} fehlt uns ein Rezept.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Ein Kombirezept fehlt noch.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Für 「{purchase}」 brauchen wir {what}.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Gut verkaufen」 bringt Premium-Forschungspunkte. Wähl danach unter 「Verbesserungen」 einen Ausbau.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Mit Premium-Forschungspunkten aus 「Gut verkaufen」 kannst du bei 「Verbesserungen」 die 「Vertretungsdauer」 erhöhen.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Aha, das ist schon frei. Plane es bei 「{place}」 ein.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Die Sorte ist frei. Tipp in 「{place}」 auf 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Tipp auf 「Verkaufen」, prüf die Menge, dann 「Verkauf bestätigen」. Lieferungen zählen auch!',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Gib bei 「Mindestbestand」 mehr als 0 ein. Dann 「Speichern」!',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Erst 「Verkaufen」! Gold reicht? Bei 「{place}」 auf 「{button}」!',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Klick, Gold reicht! Tipp bei 「{place}」 auf 「{button}」!',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Hm, bei 「Verkaufen」 Menge wählen, dann 「Verkauf bestätigen」. Liefern zählt auch.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Gib bei 「Mindestbestand」 mehr als 0 ein, dann 「Speichern」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Erst etwas 「Verkaufen」. Reicht das Gold, tipp bei 「{place}」 auf 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Ich hab gezählt. Das Gold reicht! Tipp bei 「{place}」 auf 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Noch keine 20 Artikel? Tipp in 「Forschung」 auf 「Einmal forschen」.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Der Produktionswert reicht für die Aufgabe noch nicht.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Prüf bitte Ertrag und Rücksetzung. Dann 「Gut verkaufen」 und 「Verkauf bestätigen」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Bitte beende vor dem Verkauf die Hauptreihe unter 「Aufgaben」.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: '20 Artikel genügen! Tipp in 「Forschung」 mal auf 「Einmal forschen」!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Für die Aufgabe fehlt Produktionswert. Legen wir nach!',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Pläne fürs nächste Mal? Prüf Ertrag und Rücksetzung. Dann 「Gut verkaufen」 und 「Verkauf bestätigen」!',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Schon verkaufen? Mach erst die Hauptreihe unter 「Aufgaben」 fertig!',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Alles da? 「Jetzt liefern」! Sonst erst 「Annehmen」, bei voller Menge 「Liefern」!',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Mach erst in der Fertigung Ware! Ist sie im Lager, komm wieder!',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Warte nicht hier rum! Schau in {minutes} Min. nach Aufträgen.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Schau in {minutes} Min. nach Aufträgen! Bis dahin … {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Schau in {minutes} Min. nach Aufträgen! Erst zu 「{place}」! {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Ich hab gezählt! Es fehlen {left} Stück 「{item}」. Merk’s dir!',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Ich hab gezählt! Alles da! Los, tipp auf 「Liefern」!',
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
          collectLocked: 'Wir haben noch keine Tierart!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne Tierchen gibt’s keinen Stall!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Uns fehlt noch eine Tierart.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Für den Stall fehlt die Tierart.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Uns fehlt eine Fischart!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne Fischart kein Teich!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Uns fehlt der erste Fisch.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Der Teich wartet auf die Fischart.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '… Uns fehlt ein Mineral.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne Mineral kein Bergwerk …',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Wir brauchen ein Mineral.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Fürs Bergwerk fehlt ein Mineral.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'Uns fehlt ein Rezept für {branch}!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Für {branch} fehlt uns ein Rezept.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Uns fehlt ein Kombirezept.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Wir brauchen ein Kombirezept!' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Ort: 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Geh zu 「{place}」! {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Öffne 「{place}」. {text}',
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
      female: 'Hier reicht die Stufe! Beim anderen Typ tipp auf 「Ausbauen」 und 「Ausbau bestätigen」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Dieser Typ ist fertig. Beim anderen tipp auf 「Ausbauen」, prüfe den Preis, dann 「Ausbau bestätigen」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Hier stimmt die Stufe! Am Fertigungsplatz tipp auf 「Ausbauen」 und 「Ausbau bestätigen」!',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Hier reicht die Stufe. Tipp am Fertigungsplatz auf 「Ausbauen」, prüf den Preis, dann 「Ausbau bestätigen」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Hier reicht die Stufe. Am Verarbeitungsplatz tipp auf 「Ausbauen」, prüf den Preis, dann 「Ausbau bestätigen」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Hier stimmt die Stufe. Tipp am Verarbeitungsplatz auf 「Ausbauen」 und 「Ausbau bestätigen」.',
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
      quality: 'Die Punkte reichen! Tipp auf 「Einmal forschen」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Oder wähl 「Alle forschen」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Prüf in 「Verbesserungen」 die Wirkung von 「{name}」. Dann 「Ausbau bestätigen」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Die Forschungspunkte reichen. Tipp auf 「Einmal forschen」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Für mehrere Versuche wähle 「Alle forschen」.',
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
      // 用途：机器人·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Handelsübersicht geladen. Mit 「Auffüllen」 bestücken oder 「Lager」 und 「Marketing」 je Laden ausbauen.',
      // 用途：机器人·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Freizeitübersicht geladen. Einnahmen prüfen oder 「Betreten」 für Freizeitbauten drücken.',
      // 用途：机器人·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Hausübersicht geladen. Tägliches Kapsellimit prüfen oder 「Betreten」 für Innenräume drücken.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Hier siehst du deine Erfolge. Such dir dein nächstes Ziel aus.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Hier siehst du Sympathie und Tageswunsch. Wähl erst die Person für Schenken oder Figur wechseln.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Hier findest du Produktionsstatus, Lagerwert und Gesamteinnahmen.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Hier siehst du Zeitpunkt und Produktionswert jedes Verkaufs.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Prüf Material, Quellen und Verwendung. Auch für gesperrte Artikel siehst du die Forschungsvoraussetzungen.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Prüf vorab die erwarteten Premium-Forschungspunkte und die Einstellungen für die nächste Runde.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Hier kannst du den Ton einstellen und den Spielstand verwalten.',
      // 用途：蜜可·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Mit 「Auffüllen」 füllst du die Regale fix, und bei jedem Laden kannst du 「Lager」 und 「Marketing」 ausbauen!',
      // 用途：罗莎·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Ich notiere alle Einnahmen der Spielhallen für dich. Tipp auf 「Betreten」, dann spielst du mit mir.',
      // 用途：琪珂·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Deine Häuser und dein tägliches Kapsellimit sind hier! Tipp auf 「Betreten」, ich schließ dir auf!',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Dein Ehrenbuch! Welchen Erfolg peilen wir als Nächstes an?",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Schau auf Sympathie und Tageswunsch. Was hast du vor? Schenken oder Figur wechseln?',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Prüf Produktionsstatus, Lagerwert und Gesamteinnahmen. Was jetzt?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Hier stehen Zeitpunkt und Produktionswert jedes Verkaufs!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Material, Quellen, Verwendung? Auch Forschungsvoraussetzungen siehst du hier, sogar für gesperrte Artikel!',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Schau dir erst die Premium-Forschungspunkte und die Einstellungen für die nächste Runde an. Verkaufen wir?',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ton ändern oder Spielstand laden und sichern? Hier geht beides!',
      // 用途：克洛·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Die Zahlen stehen. Mit 「Auffüllen」 bestückst du die Regale und baust 「Lager」 sowie 「Marketing」 gezielt aus.',
      // 用途：卢西·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Alle Einnahmen stehen hier, auf die Münze genau. Lust auf eine Partie? Einfach auf 「Betreten」 tippen.',
      // 用途：诺恩·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Häuser und tägliches Kapsellimit stehen hier. Wenn du reinwillst, tipp einfach auf 「Betreten」.',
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
    commerce: ['Auffüllen', 'Lager', 'Marketing'],
    entertainment: ['Einnahmen'],
    house: ['Kapsellimit'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ist frei. Wähl bei 「{button}」 deine Saat.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} liegt brach! Wähl bei 「{button}」 die Saat.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ist frei! Such dir über 「{button}」 ein Tierchen aus!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} steht leer. Wähl bei 「{button}」 eine Tierart.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ist frei! Wähl bei 「{button}」 die Fischart, ich übernehme!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} wartet auf Fische! Wähl bei 「{button}」 eine Art.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ist frei … Wähl bei 「{button}」 ein Mineral.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'In {slot} läuft noch nichts. Wähl bei 「{button}」 ein Mineral.',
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
        female: 'Hier wächst noch nichts. Wähl bei 「{button}」 deine Saat.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Lass das Feld nicht brachliegen! Wähl Saat bei 「{button}」.',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Der Stall ist leer! Wähl bei 「{button}」 ein Tierchen!',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Der Stall ist frei. Such über 「{button}」 eine Tierart aus.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Wähl am freien Teich bei 「{button}」 eine Fischart. Ich übernehme!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Die Fische fehlen noch! Such bei 「{button}」 eine Art aus.',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Das Bergwerk ist frei … Wähl bei 「{button}」 ein Mineral.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Hier läuft noch nichts. Wähle bei 「{button}」 ein Mineral.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{item}」 fehlt! Such unter 「Quellen anzeigen」 nach Material!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Der Platz ist frei! Schnell, tipp auf 「Rezept wählen」!',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Hier fehlt 「{item}」. Schau bei 「Quellen anzeigen」 nach.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Erst 「Rezept wählen」, dann holen wir das Material.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Es fehlt 「{item}」. Prüf zuerst 「Quellen anzeigen」.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Die Fläche ist frei. Tipp auf 「Rezept wählen」.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{item}」 fehlt. Such unter 「Quellen anzeigen」 danach!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Platz frei! Welche Kunst lernst du? Tipp auf 「Rezept wählen」!',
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
    commerce: {
      // 用途：机器人·商业页尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noShop: 'Kein offener Laden erkannt. 「Zum Bau」 drücken und einen Laden auf der Karte bauen.',
      // 用途：机器人·商业页有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      restock: 'Leerer Laden bei verfügbarem Lagerbestand erkannt. 「Alle Läden auffüllen」 drücken.',
    },
    entertainment: {
      // 用途：机器人·娱乐页尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noBuilding: 'Kein Freizeitbau erkannt. 「Zum Bau」 drücken, Bau wählen und platzieren.',
      // 用途：机器人·娱乐页娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Freizeitbauten geöffnet, Einnahmen stündlich. 「Betreten」 startet ein Spiel.',
    },
    house: {
      // 用途：机器人·房屋页尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noHouse: 'Kein Haus erkannt. 「Zum Bau」 drücken, Haus wählen und platzieren.',
      // 用途：机器人·房屋页有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
      unqualified: 'Unfertiges Haus erkannt. 「Betreten」 drücken und fehlende Dinge ergänzen.',
      // 用途：机器人·房屋页房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
      unfurnished: 'Uneingerichtete Räume erkannt. 2 versch. Möbel je Raum genügen, ohne Lampen.',
      // 用途：机器人·房屋页全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Alle Räume eingerichtet. Derzeit keine offenen Aufgaben.',
    },
  },
  // 「全部产线」弹窗管理员横幅的情境提示（help）。none：六类合计没有产线；idle：有空闲产线且「智能排产」可用；
  // plan 用于「智能排产」弹窗、upgrade 用于「产线升级」弹窗。
  // 「」内文字与 harbor.build、production.manage.autoPlan、production.autoPlan.confirm、production.common.upgrade 逐字一致。
  lineOverview: {
    robot: {
      // 用途：夜班代工机器人·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Keine Linie erkannt. Auf der Karte mit 「Bauen」 platzieren.',
      // 用途：夜班代工机器人·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Freie Linien: {count}. Mit 「Autoplan」 Produktion zuweisen.',
      // 用途：夜班代工机器人·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Bereich wählen. Änderungen prüfen, dann 「Ausführen」 drücken.',
      // 用途：夜班代工机器人·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Goldeinsatz per Regler festlegen, dann 「Ausbauen」 drücken.',
    },
    female: {
      // 用途：瑟菈·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Noch haben wir keine Linie. Wähl bitte 「Bauen」 auf der Karte.',
      // 用途：瑟菈·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Ich sehe {count} unserer Linien ruhen. Tipp bitte auf 「Autoplan」.',
      // 用途：瑟菈·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Wähl bitte den Bereich, prüf die Änderungen, dann 「Ausführen」.',
      // 用途：瑟菈·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Leg am Regler in Ruhe das Gold fest, dann tipp auf 「Ausbauen」.',
    },
    male: {
      // 用途：斐洛·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Hey, noch keine Linie da! Tipp auf der Karte mal auf 「Bauen」!',
      // 用途：斐洛·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Hey, für {count} unserer Linien fehlt Arbeit! Tipp auf 「Autoplan」!',
      // 用途：斐洛·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Na los, Bereich wählen! Gefallen dir die Änderungen? 「Ausführen」!',
      // 用途：斐洛·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Wie viel Gold nehmen wir? Zieh am Regler und tipp auf 「Ausbauen」!',
    },
  },
  // 「存档管理」弹窗的庄园管理员横幅。「」内文字与 cloudSave.action、cloudSave.code.title、management.settings.export 逐字一致。
  saveManager: {
    robot: {
      // 用途：夜班代工机器人·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Cloud ist aus. 「Aktivieren」 drücken, mit vorhandenem Code 「Code nutzen」.',
      // 用途：夜班代工机器人·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Cloud auf diesem Gerät aus. 「Aktivieren」 verbindet den alten Spielstand.',
      // 用途：夜班代工机器人·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Cloud aktiv. 「Sync-Code」 für andere Geräte notieren.',
      // 用途：夜班代工机器人·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Cloud-Fehler. 「{button}」 drücken. Fortschritt auf diesem Gerät ist intakt.',
      // 用途：夜班代工机器人·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Vor Gerätewechsel oder Browser-Löschung: 「Spielstand exportieren」.',
    },
    female: {
      // 用途：瑟菈·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Tipp auf 「Aktivieren」, dann geht’s auch auf anderen Geräten weiter. Mit Code: 「Code nutzen」.',
      // 用途：瑟菈·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Die Cloud ist auf diesem Gerät aus. 「Aktivieren」 holt deinen Spielstand zurück.',
      // 用途：瑟菈·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Dein Gut wird von selbst in der Cloud gesichert. Notier dir bitte den 「Sync-Code」.',
      // 用途：瑟菈·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Die Cloud hat ein Problem. Tipp bitte auf 「{button}」, hier ist alles noch da.',
      // 用途：瑟菈·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Vor einem Gerätewechsel tipp bitte auf 「Spielstand exportieren」. Sicher ist sicher.',
    },
    male: {
      // 用途：斐洛·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Hey, 「Aktivieren」 und auf jedem Gerät weiterspielen! Schon einen Code? 「Code nutzen」!',
      // 用途：斐洛·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Die Cloud ist hier aus! 「Aktivieren」, und dein Spielstand ist sofort zurück!',
      // 用途：斐洛·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Die Cloud sichert alles von selbst! Schreib dir den 「Sync-Code」 auf, den brauchst du!',
      // 用途：斐洛·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Hoppla, die Cloud hakt! Versuch’s mit 「{button}」, hier ist alles noch da!',
      // 用途：斐洛·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Neues Gerät oder Browser leeren? Vorher 「Spielstand exportieren」!',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Als Nächstes kommt 「{name}」. Packen wir’s an!' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Als Nächstes kommt 「{name}」. Prüfen wir die Vorgaben.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Schau unter 「Gut verkaufen」 nach den erwarteten Premium-Forschungspunkten. Entscheide in Ruhe.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Neue Runde? Schau bei 「Gut verkaufen」 nach den Premium-Forschungspunkten. Was meinst du?' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Stall frei! Wähl über 「Zucht beginnen」 ein Tierchen!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Tipp auf 「Stall kaufen」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Uns fehlt eine Tierart! Versuch’s in 「Forschung」!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Stall frei? Such über 「Zucht beginnen」 ein passendes Tier.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Wähl 「Stall kaufen」, dann 「Ort wählen」 und 「Platzieren」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Uns fehlt eine Tierart. Versuch’s in der Forschung.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Das Feld ist frei. Tipp auf 「Aussäen」 und wähl die Saat.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Tipp auf 「Feld kaufen」, 「Ort wählen」 und 「Platzieren」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Gutes Land! Tipp auf 「Aussäen」 und wähl die Saat.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Erst 「Feld kaufen」, dann 「Ort wählen」. Passt’s? 「Platzieren」!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '… Wähl im Bergwerk über 「Abbauen」 ein Mineral.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Tipp auf 「Bergwerk kaufen」, 「Ort wählen」 und 「Platzieren」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '… Uns fehlt ein Mineral. Versuch’s in 「Forschung」.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Wähle im Bergwerk unter 「Abbauen」 ein Mineral.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Wähle 「Bergwerk kaufen」, 「Ort wählen」 und 「Platzieren」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ohne Mineral kein Bergwerk. Versuch es öfter in 「Forschung」.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Wähl bei 「Zucht beginnen」 eine Fischart! Ich übernehme!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Tipp auf 「Fischteich kaufen」, 「Ort wählen」 und 「Platzieren」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Keine Fischart? Versuch’s in 「Forschung」. Ich übernehme dann!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Dem Teich fehlt Leben! Wähl bei 「Zucht beginnen」 eine Fischart.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Erst 「Fischteich kaufen」, 「Ort wählen」 und 「Platzieren」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Für den Teich fehlt Fisch. Versuch’s in 「Forschung」.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Uns fehlt 「{name}」! Such bei 「Quellen anzeigen」, dann geht’s los!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Der Platz ist frei! Tipp fix auf 「Rezept wählen」!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Hier fehlt 「{name}」. Schau bei 「Quellen anzeigen」 nach.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Tipp auf 「Rezept wählen」. Dann gehen wir Schritt für Schritt vor.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Noch fehlt 「{name}」. Prüf erst 「Quellen anzeigen」.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Erst 「Rezept wählen」, dann holst du das Material.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 fehlt! Such bei 「Quellen anzeigen」, dann legen wir los!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was willst du lernen? Tipp dafür auf 「Rezept wählen」!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: '「{name}」 ist billiger. Prüf bei 「Verkaufen」 Preis und Menge.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 ist teurer! Wähl bei 「Verkaufen」 die Menge.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Ähm … 「{name}」 ist billiger. Prüf bei 「Verkaufen」 Preis und Menge.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Ich hab nachgesehen. 「{name}」 ist teurer! Magst du 「Verkaufen」?',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Genug Punkte! Tipp in 「Forschung」 auf 「Einmal forschen」!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Die Punkte reichen. Tipp in 「Forschung」 auf 「Einmal forschen」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Noch kein Handel! Was fehlt bei 「Handelsbedingungen」?",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Sieh unter 「Handelszug-Bedingungen」 nach! Diese Runde brauchen wir 10 Sorten Rohstoffe oder Zwischenprodukte.",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Handel geht noch nicht. Prüfen wir die 「Handelsbedingungen」.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Bei 「Handelszug-Bedingungen」 siehst du, wie viele Sorten fehlen.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ich hab’s gezählt! Alles da! Na los, tipp auf 「Liefern」!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Neuer Auftrag! Ware da? 「Jetzt liefern」! Sonst 「Annehmen」.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Keine Aufträge! Steh nicht rum, ich leg neue hier aus.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Die Ware ist da. Mit 「Liefern」 halten wir Wort.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Ware da? Tipp auf 「Jetzt liefern」, sonst auf 「Annehmen」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Noch keine Aufträge. Schau in Ruhe später wieder vorbei.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可·尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noShop: 'Auf der Straße steht noch kein Laden! Tipp auf 「Zum Bau」 für den ersten, dann klingel ich gleich die Gäste herbei!',
        // 用途：蜜可·有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
        restock: 'Klingeling – ein Laden ist leergekauft! Schnell auf 「Alle Läden auffüllen」 tippen!',
      },
      male: {
        // 用途：克洛·尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noShop: 'Noch kein Laden im Viertel. Über 「Zum Bau」 errichtest du den ersten, damit die Laufkundschaft Umsatz bringt.',
        // 用途：克洛·有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
        restock: 'Ein Laden ist ausverkauft. Tipp auf 「Alle Läden auffüllen」, damit keine Kundschaft leer ausgeht.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎·尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noBuilding: 'Hier steht noch keine Spielhalle. Tipp auf 「Zum Bau」 für eine – ich halte die Gäste gern für dich da.',
        // 用途：罗莎·娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Die Gäste wollen gar nicht mehr gehen. Tipp doch auch auf 「Betreten」 und spiel eine Runde mit mir.',
      },
      male: {
        // 用途：卢西·尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noBuilding: 'Ohne Haus kann ich keine Karten mischen. Tipp auf 「Zum Bau」 und lass uns die erste Spielhalle eröffnen.',
        // 用途：卢西·娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Alle Plätze sind voll. Tipp auf 「Betreten」 für eine Partie – ich schau auch nicht in deine Karten.',
      },
    },
    house: {
      female: {
        // 用途：琪珂·尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noHouse: 'Nanu, noch kein Haus? Tipp auf 「Zum Bau」 und such dir eins aus – den Schlüssel geb ich dir!',
        // 用途：琪珂·有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unqualified: 'Ein Haus ist noch unfertig! Tipp auf 「Betreten」 und ergänz rasch, was noch fehlt.',
        // 用途：琪珂·房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unfurnished: 'Noch sind Räume kahl! Zwei verschiedene Möbel je Raum reichen schon – Lampen zählen nicht!',
        // 用途：琪珂·全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Jeder Raum ist eingerichtet! Hehe, ich versteck mich im Schrank und warte, bis du heimkommst.',
      },
      male: {
        // 用途：诺恩·尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noHouse: 'Noch kein Haus auf deinem Namen – meine Schlüssel langweilen sich. Tipp auf 「Zum Bau」.',
        // 用途：诺恩·有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unqualified: 'Ein Haus ist noch unfertig. Tipp auf 「Betreten」 und ergänz, was fehlt – ich warte an der Tür.',
        // 用途：诺恩·房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unfurnished: 'Manche Räume sind noch leer. Zwei verschiedene Möbel je Raum genügen, ohne Lampen – ganz nach Geschmack.',
        // 用途：诺恩·全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Jeder Raum ist eingerichtet – da hab ich sogar nichts zu meckern. Mach’s dir gemütlich.',
      },
    },
  },
};
