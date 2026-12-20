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
        buy: 'Erst brauchen wir mal Platz! Tipp auf 「{purchase}」 und, wenn’s passt, auf 「Kauf bestätigen」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bauen wir doch noch eins dazu! Tipp auf 「{purchase}」 und dann auf 「Kauf bestätigen」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Holen wir uns noch {what} dazu! Tipp auf 「{purchase}」 und dann auf 「Kauf bestätigen」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Es fehlt noch ein bisschen Gold, keine Sorge. Im Lager was 「Verkaufen」, dann klappt 「{purchase}」!',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch etwas Gold. Im Lager kurz was 「Verkaufen」, dann ab in die 「Sammelverwaltung」!',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Auf {slot} passt das prima! Tipp auf 「{button}」 und such dir 「{name}」 aus.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist leider noch gesperrt. Tipp in der Forschung mal auf 「Einmal forschen」, danach planen wir’s ein!',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft ja schon! Sobald der Countdown rum ist und alles im Lager liegt, zählt’s.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist schon eingeplant – ist das Material da, startet’s und landet von selbst im Lager.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für {slot} fehlt noch 「{item}」. Schau bei 「Quellen anzeigen」 nach, dann legt 「{name}」 gleich los!',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Für {slot} fehlt noch 「{item}」. Schau bei 「Quellen anzeigen」 nach, dann läuft die Charge los!',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen {place} auf Stufe {target}! In der 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Für {place} klappt ein Ausbau! Kurz 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Hm, erst brauchen wir einen Produktionsplatz. Tipp auf 「{purchase}」, prüf den Preis und geh auf 「Kauf bestätigen」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Ergänzen wir noch einen Platz: auf 「{purchase}」 tippen, Preis prüfen und 「Kauf bestätigen」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Ergänzen wir noch {what}: auf 「{purchase}」 tippen, Preis prüfen und 「Kauf bestätigen」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Für den Kauf reicht das Gold noch nicht ganz. Am besten im Lager erst was 「Verkaufen」, dann 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold. Verkauf erst etwas im Lager, dann geht’s über die 「Sammelverwaltung」 weiter.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 passt auf {slot} am ordentlichsten. Tipp auf 「{button}」 und wähl es aus.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Übrigens, 「{name}」 ist noch gar nicht frei. Tipp in der Forschung auf 「Einmal forschen」, danach planen wir’s ein.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft bereits. Gezählt wird beim Eingang im Lager – warte einfach den Countdown ab.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist sauber eingeplant. Sobald alles da ist, startet’s und landet automatisch im Lager.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Auf {slot} fehlt noch 「{item}」. Über 「Quellen anzeigen」 findest du Nachschub, dann startet 「{name}」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Auf {slot} fehlt noch 「{item}」. Über 「Quellen anzeigen」 findest du Nachschub, dann läuft die Charge an.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen {place} auf Stufe {target}. Wähl es in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Für {place} steht ein Ausbau an! Mit 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」 geht’s in einem Rutsch.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mit noch einem Feld können wir so viel mehr pflanzen! Tipp auf 「{purchase}」, schau nach dem Preis und 「Kauf bestätigen」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Für das neue Feld fehlt noch etwas Gold. Verkauf im Lager ein bisschen was über 「Verkaufen」, dann klappt 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau reicht das Gold noch nicht ganz. Erst im Lager was 「Verkaufen」, dann wieder zur 「Sammelverwaltung」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Schau mal, {slot} wartet noch auf Saat. Tipp auf 「{button}」 und säe 「{name}」 ein.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Samen für 「{name}」 haben wir leider noch nicht. Tipp in der Forschung mal auf 「Einmal forschen」, vielleicht klappt’s ja!',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst schon ganz fleißig! Nach dem Countdown landet die Ernte von allein im Lager.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist schon vorgemerkt. Sobald alles passt, geht’s los und die Ernte kommt von selbst ins Lager.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen ein Feld auf Stufe {target}. Wähl es in 「Sammelverwaltung」, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Wir können Felder ausbauen – dann wird die Ernte noch reicher! Einfach 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Hol dir ruhig noch ein Feld dazu! Tipp auf 「{purchase}」, schau dir den Preis gut an und dann 「Kauf bestätigen」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ohne genug Gold geht’s halt nicht. Erst im Lager was 「Verkaufen」, dann klappt’s auch mit 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Kleingeld. Verkauf erst was im Lager über 「Verkaufen」, dann ab zur 「Sammelverwaltung」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Mensch, schade um {slot}! Tipp auf 「{button}」 und bring fix 「{name}」 in die Erde.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Saatgut für 「{name}」 fehlt uns noch. Tipp in der Forschung mal auf 「Einmal forschen」, dann sehen wir weiter.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst doch prima, lass es bloß in Ruhe! Nach dem Countdown geht’s von selbst ins Lager.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht schon auf dem Plan – startet von selbst und landet direkt im Lager, herrlich praktisch.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ein Feld auf Stufe {target} muss her! In 「Sammelverwaltung」 eins aussuchen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Die Felder lassen sich ausbauen – lohnt sich richtig! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bau uns doch einen Stall! Tipp auf 「{purchase}」 und 「Kauf bestätigen」, dann suchen wir süße Tierchen aus!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Stall, dann passen noch mehr Tierchen rein! Tipp auf 「{purchase}」 und 「Kauf bestätigen」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Huch, das Gold reicht ja noch nicht! Schnell im Lager was 「Verkaufen」, dann zurück zu 「{purchase}」!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Huch, für den Ausbau fehlt noch Gold! Verkauf fix was im Lager, dann schnell zur 「Sammelverwaltung」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Oh, {slot} ist ja noch ganz leer! Tipp auf 「{button}」 und lass 「{name}」 einziehen!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Du magst 「{name}」 halten? Tipp in der Forschung mal auf 「Einmal forschen」, vielleicht haben wir Glück!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Hihi, 「{name}」 futtert schon fleißig! Nach dem Countdown landet der Ertrag von allein im Lager!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant! Sobald alles da ist, geht’s los und alles wandert von selbst ins Lager!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen einen Stall auf Stufe {target}! In 「Sammelverwaltung」 wählen, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Juhu, die Ställe lassen sich ausbauen! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」 – alles auf einmal!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Erst braucht’s halt einen Stall, damit die Tiere ein Dach haben. Tipp auf 「{purchase}」 und 「Kauf bestätigen」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Stall, dann haben die Kleinen schön Platz. Tipp auf 「{purchase}」 und, wenn’s passt, 「Kauf bestätigen」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt noch ein bisschen Gold, keine Eile. Verkauf im Lager erst was über 「Verkaufen」, dann klappt 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch ein bisschen was, eilt nicht. Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} steht eh leer – wie wär’s mit 「{name}」? Einfach über 「{button}」 aussuchen.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist leider noch nicht frei. Tipp in der Forschung mal auf 「Einmal forschen」, dann schauen wir weiter.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst ganz gemütlich heran. Nach dem Countdown geht der Ertrag von allein ins Lager.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant – startet von selbst und landet direkt im Lager, ganz entspannt.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ein Stall soll auf Stufe {target}. Einfach in 「Sammelverwaltung」 wählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Die Ställe kannst du jetzt ausbauen – kurz 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Hey, kauf erst mal den Teich, um die Fische kümmere ich mich! Tipp auf 「{purchase}」 und 「Kauf bestätigen」!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Noch ein Teich? Immer her damit, den schaff ich locker! Tipp auf 「{purchase}」 und 「Kauf bestätigen」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Zu wenig Gold? Dann ab ins Lager, kurz was 「Verkaufen」, und gleich wieder auf 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Gold reicht noch nicht zum Ausbauen? Fix im Lager 「Verkaufen」, dann zurück zur 「Sammelverwaltung」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'In {slot} kommt 「{name}」 rein! Tipp auf 「{button}」 und schnapp dir den Fisch – los geht’s!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt! Tipp in der Forschung auf 「Einmal forschen」 – sobald er frei ist, übernehm ich!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst schon prima, ich hab ein Auge drauf! Nach dem Countdown geht’s automatisch ins Lager.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant! Ist alles da, legen wir los und der Fang landet direkt im Lager!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Auf zu einem Teich auf Stufe {target}! In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ha, die Teiche lassen sich ausbauen! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」 – Vollgas!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Ohne Teich haben die Fische ja kein Dach über den Flossen! Tipp auf 「{purchase}」 und 「Kauf bestätigen」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'In einem Teich wird’s langsam eng – graben wir noch einen! Tipp auf 「{purchase}」 und 「Kauf bestätigen」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Na, dein Beutel ist ja flacher als der Teich! Im Lager erst was 「Verkaufen」, dann klappt 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Na, für den Ausbau fehlt noch ein bisschen Kleingeld. Im Lager erst 「Verkaufen」, dann ab zur 「Sammelverwaltung」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'In {slot} hallt’s ja schon vor Leere! Setz 「{name}」 rein – einfach auf 「{button}」 tippen.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt – da beißt leider nichts an. Tipp in der Forschung mal auf 「Einmal forschen」!',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wächst schon – schneller schwimmt’s auch vom Drängeln nicht! Nach dem Countdown geht’s von selbst ins Lager.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Sobald alles da ist, läuft’s – und fürs Lager brauchst du nicht mal ’nen Kescher.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Diesmal soll ein Teich auf Stufe {target}. In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Die Teiche lassen sich ausbauen, super! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」 – ein Abwasch.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '… Hm, erst brauchen wir ein Bergwerk. Tipp auf 「{purchase}」 und dann auf 「Kauf bestätigen」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '… Öffnen wir doch noch ein Bergwerk. Tipp auf 「{purchase}」 und dann auf 「Kauf bestätigen」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Das Gold reicht noch nicht … Verkauf im Lager erst etwas, dann klappt 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold … Erst im Lager 「Verkaufen」, dann wieder zur 「Sammelverwaltung」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} ist noch leer. Tipp auf 「{button}」 und wähl 「{name}」 aus.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt … Probier in der Forschung mal 「Einmal forschen」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 wird schon abgebaut – nach dem Countdown kommt es von selbst ins Lager.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist eingeplant. Sobald alles da ist, geht’s los und landet ganz von allein im Lager.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen ein Bergwerk auf Stufe {target} … In 「Sammelverwaltung」 wählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Die Bergwerke lassen sich ausbauen … Kurz 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Ohne Bergwerk kommen wir nicht unter Tage. Tipp auf 「{purchase}」, prüf den Preis und geh auf 「Kauf bestätigen」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Legen wir noch ein Bergwerk an – auf 「{purchase}」 tippen, Preis sauber prüfen und 「Kauf bestätigen」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Das Gold reicht noch nicht, überstürz nichts. Erst im Lager 「Verkaufen」, dann klappt’s mit 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold, keine Hektik. Erst im Lager 「Verkaufen」, dann ab zur 「Sammelverwaltung」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Legen wir den Abbau in {slot} los. Tipp auf 「{button}」 und wähl 「{name}」 aus.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 können wir noch nicht abbauen. Tipp in der Forschung erst auf 「Einmal forschen」, dann sehen wir weiter.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft ruhig und sauber. Lass es einfach durchlaufen – nach dem Countdown geht’s von selbst ins Lager.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht fest. Sobald alles beisammen ist, läuft der Abbau an und landet sauber im Lager.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen ein Bergwerk auf Stufe {target}. In 「Sammelverwaltung」 auswählen, 「Ausbauen」, Preis prüfen und 「Ausbau bestätigen」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Die Bergwerke lassen sich ausbauen, das bringt ordentlich mehr Erz! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Uns fehlt ein Platz! Fix auf 「{purchase}」 und 「Kauf bestätigen」, dann legen wir ordentlich los!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Tja, das Gold fehlt noch! Flott im Lager was 「Verkaufen」, dann zurück zu 「{purchase}」!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold! Schnell im Lager 「Verkaufen」, dann ab in die 「Sammelverwaltung」!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 passt perfekt auf {slot}! Tipp auf 「{button}」 und wähl’s fix aus!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ist noch gesperrt! Ab zur Forschung und auf 「Einmal forschen」 – nicht trödeln!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 läuft schon auf Hochtouren! Nach dem Countdown landet’s von selbst im Lager.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Zack, 「{name}」 ist eingeplant! Ist das Material da, startet’s und landet direkt im Lager.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Auf {slot} fehlt 「{item}」, drum hängt 「{name}」! Über 「Quellen anzeigen」 nachlegen, dann geht’s direkt los!',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Auf {slot} fehlt 「{item}」, drum stockt’s! Über 「Quellen anzeigen」 nachlegen, dann läuft’s sofort weiter!',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} dreht Däumchen! Tipp fix auf 「Rezept wählen」, damit hier mal was läuft!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen {place} auf Stufe {target}! In 「Sammelverwaltung」 auswählen, 「Ausbauen」 und 「Ausbau bestätigen」 – hopp!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Für {place} klappt ein Ausbau! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」 – ruckzuck fertig!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Für noch eine Charge gleichzeitig brauchen wir erst einen Platz. Tipp auf 「{purchase}」 und, wenn’s passt, 「Kauf bestätigen」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt noch ein wenig Gold, keine Eile. Verkauf erst was im Lager über 「Verkaufen」, dann klappt 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch ein bisschen Gold, ganz in Ruhe. Erst im Lager 「Verkaufen」, dann zur 「Sammelverwaltung」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Fangen wir mit 「{name}」 auf {slot} an. Tipp auf 「{button}」 und such dir das Rezept aus der Liste aus.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Das Rezept für 「{name}」 kennen wir noch nicht. Tipp in der Forschung mal auf 「Einmal forschen」, danach geht’s los.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ist in Arbeit – gute Handarbeit braucht halt kurz. Nach dem Countdown geht’s von allein ins Lager.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ist sauber ausgewählt. Sobald das Material da ist, läuft’s an und landet von selbst im Lager.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für {slot} fehlt noch 「{item}」. Schau bei 「Quellen anzeigen」 nach, dann startet 「{name}」 von selbst.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Für {slot} fehlt noch 「{item}」. Schau bei 「Quellen anzeigen」 nach, dann läuft die Charge an.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was wollen wir auf {slot} machen? Tipp auf 「Rezept wählen」, dann besorgen wir Schritt für Schritt das Material.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Für die Aufgabe brauchen wir {place} auf Stufe {target}. In 「Sammelverwaltung」 wählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Für {place} lohnt sich jetzt ein Ausbau! Mit 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」 und 「Ausbau bestätigen」 klappt’s.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Holen wir noch einen Fertigungsplatz dazu. Tipp auf 「{purchase}」, schau auf den Preis und dann 「Kauf bestätigen」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Das Gold reicht leider noch nicht. Verkauf erst was im Lager über 「Verkaufen」, dann zurück zu 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch etwas Gold. Erst im Lager 「Verkaufen」, dann ab in die 「Sammelverwaltung」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} ist blitzblank gewischt – ideal für 「{name}」! Tipp auf 「{button}」 und wähl es aus.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Das Rezept für 「{name}」 fehlt uns noch. Tipp in der Forschung erst mal auf 「Einmal forschen」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ist gerade in Arbeit – bloß nicht schmutzig machen! Nach dem Countdown landet’s von selbst im Lager.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht fest. Sobald alles da ist, geht’s los und die fertige Ware wandert von selbst ins Lager.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Auf {slot} fehlt noch 「{item}」. Schau bei 「Quellen anzeigen」 nach, dann starten wir sauber durch.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Die Arbeitsfläche von {slot} ist noch frei – tipp auf 「Rezept wählen」 und leg fest, was hier entsteht.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen {place} auf Stufe {target}. In 「Sammelverwaltung」 wählen, 「Ausbauen」, Preis prüfen und 「Ausbau bestätigen」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Für {place} klappt jetzt ein Ausbau! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, kurz prüfen und 「Ausbau bestätigen」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Willst du mehr gleichzeitig fertigen, muss noch ein Platz her! Tipp auf 「{purchase}」, prüf den Preis und 「Kauf bestätigen」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Fehlt Gold, dann verkauf erst mal was im Lager über 「Verkaufen」! Danach klappt’s auch mit 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Für den Ausbau fehlt noch Gold – also erst im Lager 「Verkaufen」, dann geht’s in der 「Sammelverwaltung」 weiter.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」? Das Handwerk zeig ich dir! Tipp bei {slot} auf 「{button}」 und schnapp’s dir aus der Liste.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Das Rezept für 「{name}」 haben wir noch nicht. Tipp in der Forschung auf 「Einmal forschen」, dann legen wir los!',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 braucht noch kurz, bleib entspannt. Nach dem Countdown geht die fertige Ware von selbst ins Lager.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 steht – genau nach echtem Rezept! Sobald alles da ist, geht’s los und landet von selbst im Lager.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Auf {slot} fehlt noch 「{item}」! Hol’s dir über 「Quellen anzeigen」, dann starten wir sofort durch.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Na, welches Handwerk willst du heute lernen? {slot} ist frei – tipp auf 「Rezept wählen」!',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Wir brauchen {place} auf Stufe {target}! In 「Sammelverwaltung」 auswählen, dann 「Ausbauen」 und 「Ausbau bestätigen」.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Haha, für {place} klappt ein Ausbau – mehr gute Ware! 「Sammelverwaltung」, 「Alle wählen」, 「Ausbauen」, 「Ausbau bestätigen」.',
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
      here: 'Tipp hier ruhig ein paar Mal auf 「Einmal forschen」 – vielleicht werden neue {what} frei!',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Tipp ein paar Mal auf 「Einmal forschen」 – vielleicht werden neue {what} frei!',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Forsche in der Forschung ein paar Mal – mit Glück werden neue {what} frei!',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Dir fehlen noch Forschungspunkte – liefere erst mal ein paar Aufträge!',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Tipp hier ein paar Mal auf 「Einmal forschen」 – mit Glück werden neue {what} frei.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Tipp ein paar Mal auf 「Einmal forschen」, dann werden mit Glück neue {what} frei.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Probier’s ein paar Mal in der Forschung – mit Glück werden neue {what} frei.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Noch zu wenig Forschungspunkte – liefere erst mal Aufträge ab.',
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
      orderPlan: "Tipp beim angenommenen Auftrag auf 「Auftragsplan」 und 「Planung bestätigen」, dann laufen deine Linien gezielt dafür!",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Taucht bei den Aufträgen eine 「Herausforderung」 auf, nimm sie an – und sobald alles da ist, ab auf 「Liefern」!",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Handelszüge sind noch zu – dafür brauchst du 10 Rohstoff- oder Zwischenproduktarten, {count} hast du schon!",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Tipp bei 「Handelszug」 auf 「Automatisch laden」, wähl eine Route, drück 「Aufbrechen」 – und vergiss 「Belohnungen abholen」 nicht!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Der Handel ist noch geschlossen – schau unter 「Kaufen」 bei 「Handelsbedingungen」, beide Punkte müssen passen.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Such unter 「Kaufen」 was aus und drück 「Kauf bestätigen」, oder geh unter 「Verkaufen」 auf 「Verkauf bestätigen」!",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Erst ab {value} Produktionswert in dieser Runde gibt’s im Lager 「Marktpreise」 – produzier ruhig erst mal weiter!",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Öffne im Lager 「Marktpreise」, schau unter 「Steigend」 nach und verkauf einfach was davon aus deinem Bestand!",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Such dir unter 「Personal」 jemanden aus, tipp auf 「Schenken」, wähl ein Geschenk und drück 「Schenken bestätigen」!",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Jemand hat eine Gegengabe dabei! Öffne unter 「Personal」 das Profil und tipp auf 「Gabe abholen」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Schenkst du heute jemandem was, wartet morgen eine Gegengabe auf dich – probier’s doch mal aus!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Du hast noch unter 100 Zeitkapseln – Gegengaben, Ballonkisten und etliche Aufgaben füllen deinen Vorrat schnell auf!",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Läuft gerade eine Produktion, tipp unten auf 「Vorspulen」, such eine Menge aus und drück noch mal 「Vorspulen」!",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Über die Karte schweben immer mal Ballonkisten vorbei – siehst du eine, einfach antippen und einsammeln!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Jetzt holen wir erst das Rezept, gebacken wird gleich! Tipp unter 「Forschung」 auf 「Einmal forschen」 für 「Landbrot im Beutel」.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Such dir einen Auftrag aus und tipp auf 「Annehmen」 – sobald alles im Lager liegt, geht’s ans 「Liefern」!',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Stell erst mal eine Warencharge her – sobald sie im Lager ankommt, schauen wir wieder nach Aufträgen.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Bis zum nächsten Auftrag dauert’s noch {minutes} Min. – vertreib dir ruhig so lange die Zeit!',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Bis zum nächsten Auftrag dauert’s noch {minutes} Min. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Bis zum nächsten Auftrag sind’s noch {minutes} Min. – schau erst mal bei 「{place}」 vorbei! {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Es ist ja schon alles da! Öffne den Auftrag und tipp einfach auf 「Liefern」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Dein Auftrag läuft schon – es fehlen noch {left} Stk. {item}, dann ab auf 「Liefern」!',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Für 「{name}」 fehlt leider noch ein kleines Stück.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Im Lager einfach auf 「Verkaufen」 und 「Verkauf bestätigen」 tippen – oder einen Auftrag über 「Liefern」 abschließen!',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Holen wir uns erst mal Zuckerrohr! Tipp unter 「Forschung」 einfach auf 「Einmal forschen」.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Bisher haben wir ja nur Weizen. Hol dir in der Forschung mit 「Einmal forschen」 「Zuckerrohr」, dann auf dem Feld auf 「Anbau wechseln」!',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Öffne Artikeldetails, tipp auf 「Mindestbestand」, trag was über null ein und drück 「Speichern」 – so bleibt eine Reserve!',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Wir wollen drei Warenrezepte sammeln! Tipp unter 「Forschung」 ruhig öfter auf 「Einmal forschen」 – jedes neue zählt.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Ein Warenrezept fehlt uns noch!',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Für den Katalog fehlen noch Einträge bis 20. Tipp in der Forschung auf 「Einmal forschen」 – alles Neue landet automatisch drin.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Für {branch} haben wir noch keine Sorte freigeschaltet.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Für die Verarbeitung in {branch} fehlt uns noch ein Rezept.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Für kombinierte Waren fehlt uns leider noch ein Rezept.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ohne {what} klappt 「{purchase}」 leider noch nicht.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Beim Produktionswert fehlt noch was – mach ruhig weiter! Sobald’s reicht, schau bei 「Gut verkaufen」 rein und drück 「Verkauf bestätigen」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Der Produktionswert reicht schon! Prüf Erlös und Rücksetzungen in Ruhe, dann 「Gut verkaufen」 und 「Verkauf bestätigen」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Vor der Übergabe müssen erst die Einstiegsaufgaben durch sein – mach unter 「Aufgaben」 die Hauptreihe fertig!',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Such dir unter 「Verbesserungen」 eine offene Stufe aus und tipp mit genug Premium-Forschungspunkten auf 「Ausbau bestätigen」!',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Diesmal ist 「Vertretungsdauer」 dran! Wähl sie unter 「Verbesserungen」 und tipp mit genug Punkten auf 「Ausbau bestätigen」.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Premium-Forschungspunkte kriegst du über 「Gut verkaufen」! Danach suchst du dir unter 「Verbesserungen」 was aus und drückst 「Ausbau bestätigen」.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Premium-Forschungspunkte gibt’s über 「Gut verkaufen」! Danach unter 「Verbesserungen」 die 「Vertretungsdauer」 wählen und 「Ausbau bestätigen」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Tipp beim angenommenen Auftrag auf 「Auftragsplan」 und 「Planung bestätigen」 – dann arbeiten die Linien gezielt dafür.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Nimm die nächste 「Herausforderung」 an – sobald die Ware komplett ist, einfach auf 「Liefern」 tippen.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Für Handelszüge brauchen wir 10 Rohstoff- oder Zwischenproduktarten – bei {count} stehen wir schon.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Tipp unter 「Handelszug」 auf 「Automatisch laden」, wähl deine Route und 「Aufbrechen」 – zurück gibt’s 「Belohnungen abholen」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Der Handel ist noch nicht offen. Schau unter 「Kaufen」 bei 「Handelsbedingungen」 – beide Punkte müssen erfüllt sein.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Ein Geschäft mit dem Wanderhändler reicht schon – ob 「Kauf bestätigen」 oder 「Verkauf bestätigen」, beides zählt.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Erst ab {value} Produktionswert diese Runde öffnen die 「Marktpreise」 im Lager – produzieren wir erst mal weiter.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Öffne im Lager 「Marktpreise」, schau in die Liste 「Steigend」 und verkauf einmal etwas aus deinem Vorrat.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Such unter 「Personal」 jemanden aus, tipp auf 「Schenken」, wähl eine Kleinigkeit und drück 「Schenken bestätigen」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Es ist eine Gegengabe angekommen! Öffne unter 「Personal」 das Profil und tipp auf 「Gabe abholen」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Mach heute jemandem eine kleine Freude – morgen liegt dann schon die Gegengabe bereit.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Noch keine 100 Zeitkapseln beisammen – über Gegengaben und Ballonkisten sammelst du schnell genug an.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Während eine Linie läuft, tipp unten auf 「Vorspulen」, stell die Menge ein und drück noch mal 「Vorspulen」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Ab und zu treiben Ballonkisten über die Karte – siehst du eine, tipp sie einfach im Vorbeigehen an.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'In diesem Schritt schalten wir nur das Rezept für 「Landbrot im Beutel」 frei. Tipp unter 「Forschung」 einfach auf 「Einmal forschen」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Tipp auf 「Annehmen」 und behalt die Stückzahl im Blick – sobald genug da ist, geh auf 「Liefern」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Hm, lass erst mal eine Warencharge fertig werden und ins Lager gehen, dann schauen wir nach Aufträgen.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Der nächste Auftrag kommt in etwa {minutes} Min. – danach können wir ihn direkt annehmen.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Bis zum nächsten Auftrag dauert’s noch {minutes} Min. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Der nächste Auftrag braucht noch {minutes} Min. – schauen wir erst mal bei 「{place}」 vorbei. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Ein Auftrag ist komplett vorbereitet – tipp einfach auf 「Liefern」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Für den Auftrag fehlen noch {left} Stk. {item}. Sobald alles beisammen ist, tipp auf 「Liefern」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 lässt sich im Moment noch nicht freischalten.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Im Lager über 「Verkauf bestätigen」 verkaufen oder einen Auftrag über 「Liefern」 abschließen – ein Stück genügt schon.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Als Nächstes schalten wir 「Zuckerrohr」 frei – tipp unter 「Forschung」 einfach auf 「Einmal forschen」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Bisher haben wir nur Weizen. Hol dir in der Forschung mit 「Einmal forschen」 「Zuckerrohr」, dann auf dem Feld 「Anbau wechseln」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Der gespeicherte Wert muss über null liegen: Artikeldetails öffnen, 「Mindestbestand」 eingeben und 「Speichern」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Wir sammeln drei Warenrezepte. Tipp unter 「Forschung」 auf 「Einmal forschen」 – es zählen nur neue Warenrezepte.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Ein Warenrezept fehlt uns noch.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Für den Katalog brauchen wir 20 freigeschaltete Artikel. Tipp in der Forschung auf 「Einmal forschen」 – jeder neue Eintrag zählt.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'In {branch} haben wir noch keine Sorte frei.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'In {branch} fehlt noch ein Verarbeitungsrezept.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Für kombinierte Waren haben wir noch kein Rezept.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Solange wir noch keine {what} haben, geht 「{purchase}」 noch nicht.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Für die Übergabe fehlt noch Produktionswert. Produzier ruhig weiter, dann unter 「Gut verkaufen」 alles prüfen und 「Verkauf bestätigen」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Der Produktionswert reicht! Prüf Erlös und Rücksetzungen, dann auf 「Gut verkaufen」 und 「Verkauf bestätigen」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Solange der Einstieg noch offen ist, geht die Übergabe nicht. Machen wir erst die Hauptreihe unter 「Aufgaben」 fertig.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Such unter 「Verbesserungen」 eine offene Stufe aus – reichen die Premium-Forschungspunkte, tipp auf 「Ausbau bestätigen」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Diesmal geht’s um die 「Vertretungsdauer」. Wähl sie unter 「Verbesserungen」 und tipp bei genug Punkten auf 「Ausbau bestätigen」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Premium-Forschungspunkte bekommst du über 「Gut verkaufen」. Danach unter 「Verbesserungen」 was aussuchen und 「Ausbau bestätigen」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Premium-Forschungspunkte gibt’s über 「Gut verkaufen」. Dann unter 「Verbesserungen」 「Vertretungsdauer」 wählen und 「Ausbau bestätigen」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Bist du auch so neugierig aufs Brotrezept? Tipp auf 「Einmal forschen」, dann kennst du 「Landbrot im Beutel」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Als Nächstes wartet schon Zuckerrohr! Tipp einfach auf 「Einmal forschen」, gleich ist es frei!',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Mit mehr Warenrezepten wird’s erst richtig spannend! Tipp öfter auf 「Einmal forschen」 – bis wir drei zusammenhaben!',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Oh, was sich da wohl tut? Such unter 「Verbesserungen」 eine offene Stufe aus und tipp bei genug Punkten auf 「Ausbau bestätigen」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Ob die Vertretung noch länger klappt? Wähl unter 「Verbesserungen」 「Vertretungsdauer」 und tipp auf 「Ausbau bestätigen」!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Huch, warum geht 「{name}」 denn noch nicht frei?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Holen wir uns doch noch ein Warenrezept!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Oh, die Sorten für {branch} stecken in der Forschung!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Wie wohl die Verarbeitungsrezepte für {branch} aussehen?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Was wohl rauskommt, wenn man verschiedene Bereiche kombiniert?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ohne {what} klappt das mit 「{purchase}」 noch nicht!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Premium-Forschungspunkte gibt’s über 「Gut verkaufen」! Sobald du welche hast, ab zu 「Verbesserungen」 und 「Ausbau bestätigen」!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Längere Vertretung? Hol dir erst Premium-Forschungspunkte über 「Gut verkaufen」, dann 「Vertretungsdauer」 und 「Ausbau bestätigen」!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Wow, schon freigeschaltet! Schnell zurück zu 「{place}」 und einplanen – ich will sehen, wie’s läuft!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Juhu, die Sorte ist frei! Ab zurück zu 「{place}」, tipp auf 「{purchase}」, und los geht’s!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Hm, hier geht’s erst mal nur ums Rezept, gebacken wird später. Tipp auf 「Einmal forschen」, dann hast du 「Landbrot im Beutel」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Diesmal steht 「Zuckerrohr」 auf dem Plan – einmal auf 「Einmal forschen」 tippen, schon ist es frei.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Hier zählen freigeschaltete Warenrezepte, insgesamt drei. Tipp auf 「Einmal forschen」 – nur neue Warenrezepte werden gewertet.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Achte darauf, hier brauchst du Premium-Forschungspunkte. Wähl unter 「Verbesserungen」 eine offene Stufe und drück 「Ausbau bestätigen」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Für längere Vertretung gehst du unter 「Verbesserungen」 auf 「Vertretungsdauer」 – reichen die Punkte, tipp auf 「Ausbau bestätigen」.',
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
          firstTechPoints: 'Premium-Forschungspunkte gibt’s eben nur über 「Gut verkaufen」. Hast du welche, geht’s unter 「Verbesserungen」 mit 「Ausbau bestätigen」 weiter.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Premium-Forschungspunkte kommen aus 「Gut verkaufen」. Danach unter 「Verbesserungen」 「Vertretungsdauer」 wählen und 「Ausbau bestätigen」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Aha, das ist ja schon freigeschaltet. Geh einfach zurück zu 「{place}」 und plan es ein.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Die Sorte ist schon da. Geh zurück zu 「{place}」 und tipp auf 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Verkauf einfach hier bei mir – Menge wählen und 「Verkauf bestätigen」! Oder du schließt einen Auftrag über 「Liefern」 ab.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Öffne Artikeldetails, tipp auf 「Mindestbestand」, gib was über null ein und drück 「Speichern」 – deine Reserve, deine Entscheidung!',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Knapp bei Kasse? Dann mach Ware zu Gold! Such dir was zum 「Verkaufen」 aus, und sobald’s reicht, ab zu 「{place}」 und 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Klick, ich hab nachgerechnet – dein Gold reicht! Fix zurück zu 「{place}」 und auf 「{button}」 tippen.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Ähm, im Lager einfach auf 「Verkaufen」, Menge wählen und 「Verkauf bestätigen」 – oder einen fertigen Auftrag über 「Liefern」 abgeben.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Öffne Artikeldetails, tipp auf 「Mindestbestand」, gib eine Zahl über null ein und drück 「Speichern」 – so bleibt genug zum Verarbeiten.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Hm, es fehlt wohl noch etwas Gold. Verkauf ruhig ein paar Waren über 「Verkaufen」, dann zurück zu 「{place}」 und 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Ich hab gerade nachgezählt, das Gold reicht jetzt! Geh einfach zurück zu 「{place}」 und tipp auf 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Unser Katalog soll auf 20 Einträge wachsen. Tipp in der Forschung ruhig auf 「Einmal forschen」, alles Neue tragen wir automatisch ein.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Für die Übergabe fehlt noch etwas Produktionswert – mach bitte in Ruhe weiter. Danach unter 「Gut verkaufen」 prüfen und 「Verkauf bestätigen」.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Jetzt wäre die Übergabe möglich. Schau dir Erlös und Rücksetzungen bitte in Ruhe an, dann 「Gut verkaufen」 und 「Verkauf bestätigen」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Solange die Einstiegsaufgaben noch laufen, geht die Übergabe noch nicht. Geh bitte erst die Hauptreihe unter 「Aufgaben」 durch.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Na schau mal, wie viele fehlen noch bis 20 im Katalog? Tipp in der Forschung auf 「Einmal forschen」 – jeder neue Eintrag zählt!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Hey, beim Produktionswert fehlt noch ein Stück! Produzier noch etwas weiter, dann bei 「Gut verkaufen」 vorbeischauen und 「Verkauf bestätigen」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Na, schon Pläne für die nächste Runde? Schau dir Erlös und Rücksetzungen an – wenn’s passt, 「Gut verkaufen」 und 「Verkauf bestätigen」!',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Oho, du willst jetzt schon übergeben? Erst mal die Einstiegsreihe unter 「Aufgaben」 fertigmachen, dann schmieden wir Pläne!',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Hey, was starrst du mich an? Schau dir den Auftrag an! Passt er, tipp auf 「Annehmen」 – und wenn alles da ist, auf 「Liefern」.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Vom Rumstehen am Schalter entsteht ja keine Ware! Mach erst eine Warencharge fertig und komm wieder, sobald sie im Lager liegt.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Der nächste Auftrag kommt erst in {minutes} Min. … Tun dir vom Stehen nicht langsam die Beine weh? Setz dich doch kurz.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Der nächste Auftrag braucht noch {minutes} Min. – steh hier doch nicht rum! {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Bis zum nächsten Auftrag sind’s noch {minutes} Min. – schau so lange bei 「{place}」 rein! {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Hmpf, deinen Auftrag hab ich längst notiert! Es fehlen noch {left} Stk. {item} – verzähl dich bloß nicht wieder!',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Ich hab extra für dich nachgezählt, es ist alles da! Worauf wartest du noch – tipp auf 「Liefern」!',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Schau dir die Stückzahl ganz in Ruhe an. Wenn sie passt, tipp auf 「Annehmen」 – und sobald alles bereit ist, auf 「Liefern」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Bisher haben wir ja nur Weizen. Hol dir in der Forschung mit 「Einmal forschen」 「Zuckerrohr」, dann auf dem Feld über 「Anbau wechseln」!',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Ohne anderes Saatgut lässt sich halt nichts wechseln! Hol dir in der Forschung mit 「Einmal forschen」 「Zuckerrohr」, dann 「Anbau wechseln」.',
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
          purchaseLocked: 'Ohne Fischart würden wir im Teich ja bloß Wasser züchten.',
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
      quality: 'Juhu, die Forschungspunkte reichen! Tipp schnell auf 「Einmal forschen」 – was wir wohl diesmal ziehen?',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Kannst du’s kaum erwarten? Dann 「Alle forschen」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Unter 「Verbesserungen」 geht 「{name}」 wieder eine Stufe höher! Schau dir die Wirkung an und tipp auf 「Ausbau bestätigen」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Hm, die Forschungspunkte reichen ja für eine Runde – tipp mal auf 「Einmal forschen」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Willst du gleich alle einsetzen, nimm 「Alle forschen」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Aha, 「{name}」 unter 「Verbesserungen」 ist jetzt bereit. Prüf Wirkung und Preis, dann auf 「Ausbau bestätigen」.',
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
      managers: 'Hier findest du Sympathie und Tageswunsch aller Mitarbeiter – auch Schenken und Figur wechseln klappt hier ganz in Ruhe.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Produktionsstatus, Lagerwert und Gesamteinnahmen stehen alle hier – so merkst du sofort, wo es noch klemmt.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Zeitpunkt und Produktionswert jedes Gutverkaufs habe ich dir hier ordentlich festgehalten.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Hier schlägst du Material, Quellen und Verwendung nach – selbst bei gesperrten Artikeln stehen die Forschungsvoraussetzungen dabei.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Schau dir vor der Übergabe bitte in Ruhe die Premium-Forschungspunkte und die Einstellungen für die nächste Runde an.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ton und Spielstand findest du genau hier – stell dir alles ganz gemütlich so ein, wie es dir passt.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Hey, dein persönliches Ehrenbuch! Schau mal, was noch fehlt – such dir gleich das nächste Ziel aus!",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Na, wen willst du zuerst kennenlernen? Sympathie, Tageswunsch, Schenken und Figur wechseln – alles auf einen Blick!',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Produktionsstatus, Lagerwert und Gesamteinnahmen – alles schwarz auf weiß! Wo legen wir als Nächstes nach?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Lust auf ein bisschen Nostalgie? Hier stehen Zeitpunkt und Produktionswert jedes Gutverkaufs!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Willst du was planen, schau erst hier rein: Material, Quellen, Verwendung – und bei gesperrten Einträgen die Forschungsvoraussetzungen!',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Schon Pläne für die nächste Runde? Schau dir erst die Premium-Forschungspunkte und Einstellungen für die nächste Runde an, dann reden wir!',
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
      female: 'In {slot} wohnt ja noch niemand! Tipp schnell auf 「{button}」 und such dir ein süßes Tierchen aus!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'In {slot} ist noch Platz – tipp einfach auf 「{button}」 und such dir ein passendes Tier aus.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ist noch frei – den übernehm ich gleich mit! Tipp auf 「{button}」 und wähl eine Fischart!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Na, {slot} steht bereit, nur die Fische lassen noch auf sich warten! Tipp auf 「{button}」 für eine Fischart.',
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
      missing: 'Aktuelle Linie braucht 「{item}」. Mit 「Quellen anzeigen」 beschaffen. Die Charge startet dann automatisch.',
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
        female: 'In diesem Stall wohnt ja noch niemand! Tipp schnell auf 「{button}」 und such dir ein süßes Tierchen aus!',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'In diesem Stall ist noch Platz – tipp einfach auf 「{button}」 und such dir ein passendes Tier aus.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Dieser Fischteich ist noch frei – den übernehm ich gleich mit! Tipp auf 「{button}」 und wähl eine Fischart!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Na, dieser Fischteich steht bereit, nur die Fische lassen noch auf sich warten! Tipp auf 「{button}」 für eine Fischart.',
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
        missing: 'Auf diesem Verarbeitungsplatz fehlt 「{item}」, drum stockt’s! Über 「Quellen anzeigen」 nachlegen, dann läuft’s sofort weiter!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Dieser Verarbeitungsplatz dreht Däumchen! Tipp fix auf 「Rezept wählen」, damit hier mal was läuft!',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für diesen Verarbeitungsplatz fehlt noch 「{item}」. Schau bei 「Quellen anzeigen」 nach, dann läuft die Charge an.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Was wollen wir auf diesem Verarbeitungsplatz machen? Tipp auf 「Rezept wählen」, dann besorgen wir Schritt für Schritt das Material.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Auf diesem Fertigungsplatz fehlt noch 「{item}」. Schau bei 「Quellen anzeigen」 nach, dann starten wir sauber durch.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Die Arbeitsfläche dieses Fertigungsplatzes ist noch frei – tipp auf 「Rezept wählen」 und leg fest, was hier entsteht.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Auf diesem Fertigungsplatz fehlt noch 「{item}」! Hol’s dir über 「Quellen anzeigen」, dann starten wir sofort durch.',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Na, welches Handwerk willst du heute lernen? Dieser Fertigungsplatz ist frei – tipp auf 「Rezept wählen」!',
      },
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
        empty: 'Hier ist noch so viel Platz! Tipp schnell auf 「Zucht beginnen」, dann können wir ein Tierchen aussuchen!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Lass uns einen Stall dazubauen! Tipp auf 「Stall kaufen」 und 「Kauf bestätigen」, dann ziehen bald Tierchen ein!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Wir haben noch gar keine Tierchen zum Züchten! Forsche in der Forschung ein paar Mal – mit Glück wird eins frei!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Hier ist noch Platz frei – tipp ruhig auf 「Zucht beginnen」 und such ein passendes Tier aus.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Lass uns erst einen Stall bauen, damit die Tiere ein Zuhause haben. Tipp auf 「Stall kaufen」 und 「Kauf bestätigen」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Im Moment fehlt uns noch eine Tierart. Forsche einfach ein paar Mal – mit Glück wird bald eine frei.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Das Feld wartet ja noch auf Saat. Tipp auf 「Aussäen」, such was aus und schau den Keimen beim Wachsen zu.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Lass uns ein Feld dazukaufen! Tipp auf 「Feld kaufen」, schau nach dem Preis und dann auf 「Kauf bestätigen」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Gutes Land lässt man doch nicht brachliegen! Tipp auf 「Aussäen」 und bring die Saat in die Erde.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ohne Feld kannst du ja schlecht Samen säen! Tipp auf 「Feld kaufen」, prüf den Preis und drück 「Kauf bestätigen」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '… Das Bergwerk ist noch frei. Tipp einfach auf 「Abbauen」 und wähl ein Mineral aus.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '… Lass uns erst ein Bergwerk kaufen. Tipp auf 「Bergwerk kaufen」 und dann auf 「Kauf bestätigen」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '… Wir kennen noch kein Mineral. Forsche in der Forschung ein paar Mal, vielleicht klappt’s ja.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Das Bergwerk ist startklar, es fehlt nur noch die Auswahl. Tipp auf 「Abbauen」 und wähl ein Mineral.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bevor wir einfahren, müssen wir ein Bergwerk einrichten. Tipp auf 「Bergwerk kaufen」, prüf den Preis und 「Kauf bestätigen」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Noch ist kein Mineral erforscht, da können wir kein Bergwerk kaufen. Probier’s erst ein paar Mal in der Forschung.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Diesen Teich übernehme ich! Tipp fix auf 「Zucht beginnen」 und wähl eine Fischart, dann legen wir los!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Zum Fischezüchten müssen wir erst einen Teich anlegen! Tipp auf 「Fischteich kaufen」 und 「Kauf bestätigen」 – los!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Noch keine Fischart frei! Forsche in der Forschung ein paar Mal – sobald wir eine haben, übernehm ich!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Der Teich ist ja schon da, nur die Fische fehlen noch! Tipp auf 「Zucht beginnen」 und such eine Fischart aus.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ohne Teich wird das nichts mit der Zucht – legen wir einen Teich an! Tipp auf 「Fischteich kaufen」 und 「Kauf bestätigen」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ohne Fischart züchten wir im Teich ja bloß Wasser. Forsche erst ein paar Mal – mit Glück wird bald eine frei.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Uns fehlt 「{name}」! Fix auf 「Quellen anzeigen」 und Nachschub holen, dann geht’s sofort weiter!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Der Platz steht still! Tipp fix auf 「Rezept wählen」 und pack Arbeit drauf – nicht trödeln!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für diese Charge fehlt noch 「{name}」. Schau bei 「Quellen anzeigen」 nach, dann läuft’s ganz von selbst an.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Suchen wir erst mal ein Rezept aus. Tipp auf 「Rezept wählen」, dann gehen wir’s Schritt für Schritt an.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Hier fehlt noch 「{name}」. Schau bei 「Quellen anzeigen」 nach, sobald alles da ist, geht’s los.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Der Fertigungsplatz ist noch leer. Tipp auf 「Rezept wählen」, dann richten wir alles sauber her.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Für das Rezept fehlt noch 「{name}」! Hol’s über 「Quellen anzeigen」 rein, dann legen wir direkt los!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Na, was willst du heute lernen? Tipp auf 「Rezept wählen」, damit fangen wir direkt an!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Na schau, 「{name}」 ist heute günstiger. Willst du’s trotzdem abgeben, prüf Menge und Preis über 「Verkaufen」.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Ha, 「{name}」 bringt heute richtig gut Gold! Tipp auf 「Verkaufen」 – wie viel du abgibst, liegt bei dir.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Ähm, 「{name}」 steht heute leider etwas niedriger. Falls du verkaufen magst, schau bei 「Verkaufen」 kurz nach.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 ist heute gestiegen – ich hab’s gerade nachgeprüft! Wenn du magst, tipp einfach auf 「Verkaufen」.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Wow, genug Forschungspunkte! Schnell zu 「Forschung」 und auf 「Einmal forschen」 – vielleicht gibt’s ein neues Rezept!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Hm, die Forschungspunkte reichen ja schon. Schau unter 「Forschung」 vorbei und tipp auf 「Einmal forschen」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Hey, handeln geht noch nicht! Schau unten bei 「Handelsbedingungen」, was fehlt – dann machen wir saubere Geschäfte!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Der Handelszug ist noch nicht startklar! Schau unter 「Handelszug-Bedingungen」, was fehlt – dann ziehen wir los!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Der Handel ist noch nicht offen – keine Hektik, schau dich ruhig um. Unten stehen die 「Handelsbedingungen」!",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Unser Handelszug muss noch kurz warten, eilt ja nicht. Schau unten bei 「Handelszug-Bedingungen」 nach, was fehlt.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ich hab längst nachgezählt – stimmt aufs Stück genau! Worauf wartest du noch, tipp auf 「Liefern」!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Da liegt ein neuer Auftrag. Prüf die Stückzahl und tipp auf 「Annehmen」 – und starr mich nicht dauernd an!',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Gerade ist kein Auftrag da. Steh doch nicht einfach am Schalter rum – sobald einer reinkommt, liegt er hier!',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Für diesen Auftrag ist alles komplett! Tipp auf 「Liefern」, dann ist dein Versprechen sauber eingelöst.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Hier wartet ein neuer Auftrag auf Antwort. Schau dir Menge und Lohn in Ruhe an und tipp gern auf 「Annehmen」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Gerade gibt es noch keine neuen Aufträge. Keine Eile – sobald einer ankommt, findest du ihn direkt hier.',
      },
    },
  },
};
