// 法国标准法语，覆盖 fr。
// 管理员帮助正文：新手任务引导、排产／购置／升级提示、研发引导、页面介绍与各角色页面情境提示，以及其中引用的设施、按钮名称与强调词。
// 「」内为按钮或页面名称，界面按「」自动标红；译文中按钮名称须与对应按钮文字一致，并保留可识别的引号。
// 「管理员气泡」：320 逻辑像素竖屏下管理员横幅气泡，文字宽约 165px，基准 14px 字，3 行内放下，超出整体缩小字号；
// 单行约全角 11／半角 21，故正文上限写作「多行，单段建议全角 33 以内（管理员气泡）」。
// 参数：{slot} 为「第 N 个 设施」短语（见 format.slot）；{name}、{item} 为物品名；{purchase}、{button} 为按钮名；
// {place} 为设施名或页面名；{target} 为目标等级；{what} 为扩建对象（addMore）或研究可解锁的对象类别（见 research.targets）；{minutes}、{left} 为已格式化数字；{branch} 为来源分类名；
// {next} 为下一项任务的完整引导句；{text} 为引导正文。
export default {
  format: {
    // 用途：引导句中的工位序号短语，{index} 为序号，{place} 为设施名，如「第2个料坊位」｜上限：全角 8／半角 14
    slot: "{place} nᵒ {index}",
  },
  // 用途：引导句中的设施名称，按设施种类 C 田地／L 畜牧／F 鱼塘／M 矿洞／I 料坊／P 工房｜上限：全角 4／半角 8
  places: { C: "Champ", L: "Enclos", F: "Bassin", M: "Mine", I: "Poste de préparation", P: "Poste de fabrication" },
  // 用途：引导句中引用的购置按钮名称，须与各生产页购置按钮文字一致｜上限：全角 6／半角 12
  purchases: { C: "Acheter un champ", L: "Acheter un enclos", F: "Acheter un bassin", M: "Acheter une mine", I: "Ajouter · Poste de préparation", P: "Ajouter · Poste de fabrication" },
  // 用途：扩建引导中的扩建对象（田地、料坊、工房）｜上限：全角 6／半角 12
  additions: { C: "un champ", I: "un poste de préparation", P: "un poste de fabrication" },
  // 用途：引导句中引用的空位排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  assignments: { C: "Semer", L: "Lancer l’élevage", F: "Lancer l’élevage", M: "Extraire", I: "Choisir la recette", P: "Choisir la recette" },
  // 用途：引导句中引用的更换排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  replacements: { C: "Changer de culture", L: "Changer de variété", F: "Changer de variété", M: "Changer de minerai", I: "Changer la recette", P: "Changer la recette" },
  buttons: {
    // 用途：引导句中引用的「批量管理」按钮名称，须与生产页按钮文字一致｜上限：全角 5／半角 10
    batchManage: "Gestion en lot",
    // 用途：工位缺料提示中引用的「查看来源」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    viewSource: "Voir la source",
    // 用途：工位闲置提示中引用的「选择配方」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    chooseRecipe: "Choisir la recette",
  },
  emphasis: {
    // 用途：买卖未开放提示中额外标红的词，须与行脚商页买入／卖出条件卡标题（merchant.gate.title）一致｜上限：全角 6／半角 12
    merchantConditions: "Conditions du commerce",
  },
  // 用途：田地／畜牧／鱼塘／矿洞页尚无设施时提示中额外标红的词（未出现在正文中的词不显示）｜上限：每项全角 6／半角 12
  facilityEmphasis: {
    field: ["Acheter un champ", "semer les graines", "mettre les graines en terre", "ajouter un champ"],
    livestock: ["Acheter un enclos", "choisir une petite bête", "le bon animal", "construire un enclos", "ajouter un enclos"],
    fish: ["Acheter un bassin", "choisir un poisson", "espèce de poisson", "construire un bassin", "ajouter un bassin"],
    mine: ["Acheter une mine", "choisir un minerai", "type de minerai", "acheter une mine", "préparer une mine"],
  },
  // 排产、购置、升级引导。robot 为夜班代工机器人（男女共用）；其余按角色与性别。
  // 缺少的条目由代码按固定规则回退（addMore 用本角色 buy，其他用 tasks 同性别），各语言保持与简体中文相同的键集合。
  production: {
    robot: {
      // 用途：机器人·尚无生产位置时的购置引导（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buy: "Appuyer sur 「{purchase}」, 「Choisir」 puis 「Placer」.",
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: "Ajout requis. 「{purchase}」 puis 「Choisir」 et 「Placer」.",
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: "Ajouter {what}. 「{purchase}」 puis 「Choisir」 et 「Placer」.",
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: "Fonds insuffisants. À l’Entrepôt, 「Vendre」 du stock, puis 「{purchase}」 quand le solde suffit.",
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: "Fonds insuffisants. À l’Entrepôt, 「Vendre」 du stock, puis ouvrir 「Gestion en lot」.",
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: "Sur {slot}, toucher 「{button}」 et choisir 「{name}」.",
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: "{slot} sans production. Appuyer sur 「{button}」 et choisir une variété.",
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: "「{name}」 verrouillé. Dans Recherche, appuyer sur 「Rechercher une fois」. Revenir après l’obtention.",
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: "「{name}」 en cours. Stockage automatique en fin de chrono.",
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: "Production prévue pour 「{name}」. Stockage en fin de lot.",
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: "{slot} : manque 「{item}」 pour 「{name}」. Appuyer sur 「Voir la source」.",
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: "{slot} : stock insuffisant pour 「{item}」. 「Voir la source」.",
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: "{slot} en attente. Appuyer sur 「Choisir la recette」 pour lancer la production.",
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: "Objectif : {place}, niv. {target}. Dans 「Gestion en lot」, choisir la cible, puis 「Améliorer」 → 「Confirmer」.",
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: "{place} : sélectionner dans 「Gestion en lot」. 「Améliorer」 puis 「Confirmer」.",
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Touche 「{purchase}」, puis 「Choisir」 et enfin 「Placer」.",
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Encore une ? 「{purchase}」, 「Choisir」, puis 「Placer」 !",
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: "Pour {what}, touche 「{purchase}」, 「Choisir」 puis 「Placer」 !",
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Va 「Vendre」 à l’Entrepôt pour payer 「{purchase}」.",
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Or insuffisant ! Va 「Vendre」 à l’Entrepôt puis reviens à 「Gestion en lot」.",
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Sur {slot}, touche 「{button}」 et choisis 「{name}」 !",
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Pour débloquer 「{name}」, essaie 「Rechercher une fois」 dans 「Recherche」 !",
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "C’est parti pour 「{name}」 ! En stock à la fin du chrono.",
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Tout est prévu pour 「{name}」 ! Le lot ira seul en stock.",
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "{slot} : il manque 「{item}」 pour 「{name}」. Touche 「Voir la source」 !",
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "{slot} : il manque 「{item}」. Essaie 「Voir la source」 !",
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Visons {place} niv. {target} ! Choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Choisis côté {place} dans 「Gestion en lot」. 「Améliorer」 puis 「Confirmer」 !",
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Touche 「{purchase}」, puis 「Choisir」. Vérifie avant 「Placer」.",
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Ajoutons une ligne. 「{purchase}」 puis 「Choisir」 et 「Placer」.",
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: "Pour {what}, fais 「{purchase}」, 「Choisir」 puis 「Placer」.",
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Va d’abord 「Vendre」 à l’Entrepôt pour payer 「{purchase}」.",
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque de l’or. Va 「Vendre」 à l’Entrepôt puis reviens à 「Gestion en lot」.",
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Sur {slot}, touche 「{button}」 puis choisis 「{name}」.",
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Débloque 「{name}」 via 「Rechercher une fois」 dans 「Recherche」 avant de revenir.",
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "Le lot 「{name}」 ira en stock à la fin du chrono.",
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "La production de 「{name}」 est prévue. Stockage automatique en fin de lot.",
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Pour 「{name}」 sur {slot}, il manque 「{item}」. Touche 「Voir la source」.",
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque 「{item}」 sur {slot}. Consulte 「Voir la source」.",
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Vise {place} niv. {target}. Choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Sélectionne côté {place} dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Un champ de plus ? 「{purchase}」 puis 「Choisir」 et 「Placer」.",
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque encore un peu d’or pour ce champ. Va 「Vendre」 un peu à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or pour améliorer. Passe 「Vendre」 quelques articles à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Sur {slot}, touche 「{button}」. Semons 「{name}」.",
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore les graines de 「{name}」. Passe faire 「Rechercher une fois」 en Recherche, elles tomberont peut-être !",
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 pousse tout doucement. À la fin du chrono, la récolte rentre toute seule à l’entrepôt.",
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Bon choix pour 「{name}」. La récolte ira seule en stock.",
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Choisis un champ dans 「Gestion en lot」. Pour le niv. {target}, touche 「Améliorer」 puis 「Confirmer」.",
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Un champ à améliorer ? Choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Touche 「{purchase}」, puis 「Choisir」. Vise bien et 「Placer」 !",
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Pas la peine de forcer si t’as pas l’or ! Va 「Vendre」 un peu à l’Entrepôt, puis reviens toucher 「{purchase}」.",
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Si t’as pas de quoi améliorer, va d’abord 「Vendre」 à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」.",
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Sur {slot}, touche 「{button}」 et sème 「{name}」.",
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas les graines de 「{name}」 sous la main. Va faire 「Rechercher une fois」 en Recherche, tu sèmeras après.",
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en train de pousser, touche pas ! À la fin du chrono, la récolte file direct en stock.",
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Va pour 「{name}」 ! La récolte ira toute seule au stock.",
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Champ niv. {target} ? Choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Choisis un champ dans 「Gestion en lot」. Touche 「Améliorer」, vérifie le prix puis 「Confirmer」.",
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Vite, 「{purchase}」 ! Puis 「Choisir」 et 「Placer」 !",
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Un enclos de plus ! 「{purchase}」, 「Choisir」 et 「Placer」 !",
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Oh mince, il manque encore un peu d’or ! File 「Vendre」 du stock à l’Entrepôt, et reviens vite sur 「{purchase}」 !",
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Oh, il manque un peu d’or pour améliorer ! Va 「Vendre」 un peu à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」 !",
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Sur {slot}, touche 「{button}」 ! On élève 「{name}」 !",
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Tu veux élever 「{name}」 ? File en Recherche appuyer sur 「Rechercher une fois」 pour voir si tu le débloques !",
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "Ça y est pour 「{name}」 ! En stock à la fin du chrono !",
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Va pour 「{name}」 ! Je m’en occupe jusqu’à la récolte !",
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Enclos niv. {target} ! Choisis dans 「Gestion en lot」 puis 「Améliorer」 et 「Confirmer」 !",
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Choisis un enclos dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」 !",
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Touche 「{purchase}」, puis 「Choisir」. Bien là ? 「Placer」.",
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Un de plus ? Fais 「{purchase}」, 「Choisir」 puis 「Placer」.",
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque un petit peu d’or, pas de presse. Va 「Vendre」 du stock à l’Entrepôt, et reviens sur 「{purchase}」.",
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or pour améliorer, rien ne presse. Va 「Vendre」 à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "「{name}」 sur {slot}, ça irait bien. Touche 「{button}」.",
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué. Passe faire 「Rechercher une fois」 en Recherche, on l’élèvera après.",
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 grandit tranquillou. Laisse finir le chrono, les produits entreront tout seuls en stock.",
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Va pour 「{name}」. Je veille sur ce lot, attends la récolte.",
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Pour un enclos niv. {target}, choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Dans 「Gestion en lot」, choisis un enclos puis 「Améliorer」 et 「Confirmer」. Ça suffit.",
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "「{purchase}」, 「Choisir」, 「Placer」 ! À moi la suite !",
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Un autre bassin ! 「{purchase}」 puis 「Choisir」 et 「Placer」 !",
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ? Allez, va 「Vendre」 un lot à l’Entrepôt et reviens vite sur 「{purchase}」 !",
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas assez d’or pour améliorer ? Va 「Vendre」 un lot à l’Entrepôt, puis reviens vite sur 「Gestion en lot」 !",
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Allez, on met 「{name}」 dans {slot} ! Touche vite 「{button}」 et c’est parti !",
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 est encore verrouillé. Va faire 「Rechercher une fois」 en Recherche, dès que tu l’as je gère !",
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "J’élève 「{name}」 ! En stock à la fin du chrono !",
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Va pour 「{name}」 ! Je gère jusqu’au coup de filet !",
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Bassin niv. {target} ! Choisis dans 「Gestion en lot」 puis 「Améliorer」 et 「Confirmer」 !",
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Choisis ton bassin dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」 !",
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Touche 「{purchase}」 puis 「Choisir」. Ça te plaît ? 「Placer」 !",
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Un de plus ? 「{purchase}」 puis 「Choisir」 et enfin 「Placer」.",
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Dis donc, ta bourse est moins profonde que le bassin ! Va 「Vendre」 un peu à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Ta bourse est un peu juste pour améliorer, hein. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "「{name}」 dans {slot}, ça te dit ? Touche 「{button}」 !",
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué, inutile de lancer ta ligne ! Va tenter 「Rechercher une fois」 en Recherche.",
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "Pour 「{name}」, on attend tranquillement la fin du chrono. Et hop, en stock !",
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Va pour 「{name}」 ! Je relèverai les filets à l’heure.",
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Pour un bassin niv. {target}, choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Un bassin à monter ? Choisis dans 「Gestion en lot」 puis 「Améliorer」 et 「Confirmer」.",
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "… Touche 「{purchase}」, 「Choisir」 puis 「Placer」.",
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "… Une autre ? 「{purchase}」 puis 「Choisir」 et 「Placer」.",
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "On n’a pas encore assez d’or… Va 「Vendre」 un peu à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque encore un peu d’or… Va 「Vendre」 à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」.",
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Sur {slot}, touche 「{button}」… Choisis 「{name}」.",
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué… Va essayer 「Rechercher une fois」 en Recherche.",
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "On est en train d’extraire 「{name}」. À la fin du chrono, tout entrera seul en stock.",
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "… Va pour 「{name}」. Après extraction, le lot ira en stock.",
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Mine niv. {target}… Choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Choisis une mine dans 「Gestion en lot」… Puis 「Améliorer」 et 「Confirmer」.",
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "「{purchase}」 puis 「Choisir」. Vérifie le site avant 「Placer」.",
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Encore une mine ? 「{purchase}」 puis 「Choisir」 et 「Placer」.",
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "On n’a pas encore assez d’or, mieux vaut attendre. Va 「Vendre」 du stock à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque encore un peu d’or pour améliorer. Passe 「Vendre」 à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」.",
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Mettons l’extraction sur {slot}. Touche 「{button}」 et sélectionne 「{name}」.",
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On ne peut pas encore extraire 「{name}」. Passe faire 「Rechercher une fois」 en Recherche, puis reviens le lancer.",
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "L’extraction de 「{name}」 tourne bien, laisse faire. À la fin du chrono, tout rentrera en stock.",
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "On extraira 「{name}」. Le minerai ira directement en stock.",
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Pour une mine niv. {target}, choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Choisis la mine dans 「Gestion en lot」. Touche 「Améliorer」, vérifie le coût puis 「Confirmer」.",
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Un poste ! Touche 「{purchase}」 puis 「Choisir」 et 「Placer」 !",
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ! File 「Vendre」 un lot à l’Entrepôt, et reviens vite toucher 「{purchase}」 !",
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Manque d’or pour améliorer ! Va 「Vendre」 un lot à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」 !",
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "「{name}」 ira super bien sur {slot} ! Touche 「{button}」 et choisis-le vite fait !",
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué ! File en Recherche toucher 「Rechercher une fois」, on traîne pas !",
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "On prépare 「{name}」 ! En stock à la fin du chrono.",
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Nickel, 「{name}」 est calé ! Dès que le stock est là, ça démarre et se range tout seul.",
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "{slot} : il manque 「{item}」 pour 「{name}」 ! Vite, 「Voir la source」 !",
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque 「{item}」 sur {slot} ! Touche 「Voir la source」 !",
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "{slot} se tourne les pouces ! Touche vite 「Choisir la recette」 pour le mettre au boulot !",
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Vise {place} niv. {target} ! Choisis dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」 !",
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Choisis côté {place} dans 「Gestion en lot」 puis 「Améliorer」 et 「Confirmer」 !",
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Un poste de plus ? 「{purchase}」 puis 「Choisir」 et 「Placer」.",
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque encore un peu d’or, t’inquiète. Va 「Vendre」 un peu à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or pour améliorer, pas de souci. Va 「Vendre」 à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Sur {slot}, touche 「{button}」. Préparons 「{name}」.",
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore appris la recette de 「{name}」. Passe faire 「Rechercher une fois」 en Recherche, on y reviendra après.",
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "La préparation de 「{name}」 suit son cours. En stock à la fin du chrono.",
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est bien choisi. Dès que les matières arrivent, tout se lance et se range tout seul.",
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Sur {slot}, il manque 「{item}」 pour 「{name}」. Essaie 「Voir la source」.",
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque 「{item}」 sur {slot}. Regarde dans 「Voir la source」.",
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Qu’est-ce qu’on prépare sur {slot} ? Touche 「Choisir la recette」, puis on rassemblera les matières pas à pas.",
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Pour {place} niv. {target}, choisis dans 「Gestion en lot」 puis 「Améliorer」 et 「Confirmer」.",
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Choisis côté {place} dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Ajoutons un poste. 「{purchase}」 puis 「Choisir」 et 「Placer」.",
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque encore un peu d’or. Va 「Vendre」 quelques articles à l’Entrepôt, puis reviens toucher 「{purchase}」.",
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas assez d’or pour améliorer. Passe 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Sur {slot}, touche 「{button}」 pour choisir 「{name}」.",
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore la recette de 「{name}」. Passe faire 「Rechercher une fois」 en Recherche.",
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "La fabrication de 「{name}」 avance. En stock à la fin du chrono.",
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est bien fixé. Dès que les matières arrivent, tout démarre et se range proprement.",
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur {slot}. Vérifie avec 「Voir la source」.",
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Le plan de {slot} est encore libre. Touche 「Choisir la recette」 pour décider quoi fabriquer.",
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Pour {place} niv. {target}, sélectionne dans 「Gestion en lot」 puis 「Améliorer」 et 「Confirmer」.",
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Sélectionne côté {place} dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Un poste ! 「{purchase}」 puis 「Choisir」. Vise bien et 「Placer」 !",
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ? Bah, va 「Vendre」 un peu à l’Entrepôt, puis reviens toucher 「{purchase}」.",
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas assez d’or pour améliorer ? File 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Pour apprendre 「{name}」, touche 「{button}」 sur {slot}.",
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Tu n’as pas encore la recette de 「{name}」. Passe faire 「Rechercher une fois」 en Recherche, on s’y met après.",
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "Patience, 「{name}」 ira en stock à la fin du chrono.",
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est posé — du vrai savoir-faire ! Dès que le stock est là, ça tourne et ça se range tout seul.",
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur {slot}. Touche 「Voir la source」 pour réunir le nécessaire !",
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Quel tour de main tu veux apprendre ? {slot} attend, touche 「Choisir la recette」.",
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Monte {place} au niv. {target} ! Choisis dans 「Gestion en lot」 puis 「Améliorer」 et 「Confirmer」.",
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Côté {place}, choisis dans 「Gestion en lot」 puis 「Améliorer」 et 「Confirmer」 !",
      },
    },
  },
  // 研究引导分句：按顺序拼接 here／go／away（所在页面）、lack／points（普通研发点不足时），各为完整句。
  // {what} 为 targets 中的解锁对象类别；研究抽取有随机性，分句只说「有机会解锁」，不点名具体项目。
  // 法语：targets 采用不带冠词、以辅音开头的复数名词，可直接接在 des／de／sans 之后。
  research: {
    // 用途：研究引导分句与无品种购置提示中的解锁对象类别，按 L 牲畜／F 鱼／M 矿／IL 畜牧加工／IF 水产加工／IM 矿业加工／
    // mixed 多来源商品／product 商品｜上限：每项全角 8／半角 15
    targets: {
      L: "races animales", F: "poissons", M: "minerais", IL: "recettes d’élevage", IF: "recettes de poisson", IM: "recettes minières",
      mixed: "recettes multifilières", product: "recettes de produits",
    },
    robot: {
      // 用途：机器人·在研究页时的研究操作分句｜上限：单句建议全角 30 以内（管理员气泡）
      here: "「Rechercher une fois」 : déblocage possible de {what}.",
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: "Dans Recherche, 「Rechercher une fois」 peut débloquer des {what}.",
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: "Points ordinaires insuffisants. Terminer des tâches ou livrer des commandes.",
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: "Essaie 「Rechercher une fois」, tu pourrais débloquer des {what} !",
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: "Touche 「Rechercher une fois」 pour tenter de débloquer des {what}.",
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: "Essaie dans 「Recherche」, tu pourrais débloquer des {what} !",
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: "Gagne les points ordinaires qui manquent via les tâches ou les commandes !",
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: "Tente 「Rechercher une fois」 pour débloquer des {what}.",
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: "Avec 「Rechercher une fois」, tu peux débloquer des {what}.",
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: "Dans 「Recherche」, tu peux débloquer des {what}.",
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: "Tâches et livraisons rapportent les points ordinaires qui manquent.",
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
      orderPlan: "Commande acceptée : appuyez sur 「Plan commande」 puis 「Confirmer」.",
      // 用途：机器人·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Défi」 complet : 「Livrer」 ou 「Livrer maintenant」 si non accepté.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expédition bloquée. Matières et intermédiaires produits ce cycle : {count} sur 10.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Sélectionner la route, 「Chargement auto」, 「Partir」. Au retour, 「Récupérer les récompenses」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Commerce bloqué. Consultez 「Conditions du commerce」 sous 「Acheter」.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Sous 「Acheter」, appuyez sur 「Confirmer l’achat」, ou sous 「Vendre」 sur 「Confirmer la vente」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Marché bloqué. Valeur de production requise ce cycle : {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Dans 「Cours du marché」, vendez un article de l’onglet 「Hausses」.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Choisir la personne, 「Offrir」, choisir le cadeau puis 「Confirmer」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Cadeau disponible. Ouvrir la fiche et toucher 「Prendre le cadeau」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Aucun cadeau disponible. Vérifier le lendemain du don.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Moins de 100 capsules temporelles. Sources : cadeaux en retour, caisses volantes, tâches.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Pendant la production, appuyez en bas sur 「Accélérer」, choisissez la quantité puis 「Accélérer」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Des caisses en ballon apparaissent au hasard sur la Carte. Touchez-les pour les récupérer.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: "「Rechercher une fois」 débloque 「Pain de campagne en sachet」.",
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: "Stock prêt : 「Livrer maintenant」. Sinon 「Accepter」 puis 「Livrer」 une fois complet.",
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: "Minuteur des commandes à l’arrêt. Produire un lot de produits finis et attendre sa mise en stock.",
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: "Aucune commande. Vérifier dans {minutes} min.",
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: "Vérifier les commandes dans {minutes} min. {next}",
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: "Vérifier dans {minutes} min. Aller à 「{place}」. {next}",
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: "Commande prête à livrer. Ouvrir la commande et appuyer sur 「Livrer」.",
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: "Il manque {left} u. de 「{item}」. Réunir le stock puis appuyer sur 「Livrer」.",
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: "「{name}」 ne peut pas encore être débloqué.",
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: "Points ordinaires insuffisants. Terminer des tâches ou livrer des commandes.",
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: "「Vendre」, sélectionner la quantité puis 「Confirmer」.",
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: "Toucher 「Rechercher une fois」. 「Canne à sucre」 suit 「Pain de campagne en sachet」.",
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: "Débloquer 「Canne à sucre」 dans 「Recherche」. Dans Champs, 「Semer」 ou 「Changer de culture」.",
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: "Ouvrir la fiche d’un article, choisir 「Stock minimum」, saisir une quantité supérieure à zéro, puis 「Enregistrer」.",
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: "Objectif : 3 recettes de produits. 「Rechercher une fois」. Chaque nouvelle recette de produit compte.",
      // 用途：机器人·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: "Nombre de recettes de produits finis insuffisant.",
      // 用途：机器人·图鉴20种任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: "Objectif du Catalogue : vingt articles débloqués. Dans Recherche, appuyer sur 「Rechercher une fois」. Les nouveaux articles sont ajoutés automatiquement.",
      // 用途：机器人·分支品种未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: "{branch} : aucune variété débloquée.",
      // 用途：机器人·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: "{branch} : aucune recette de préparation débloquée.",
      // 用途：机器人·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: "Aucune recette de produit à sources multiples débloquée.",
      // 用途：机器人·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: "Pas encore de {what} disponibles. 「{purchase}」 impossible.",
      // 用途：机器人·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: "Valeur produite cumulée sous l’objectif. Poursuivre la production.",
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: "Vérifier gains et remises à zéro. Pour céder : 「Vendre le manoir」 puis 「Confirmer」.",
      // 用途：机器人·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: "Conditions de cession non remplies. Terminer le parcours d’initiation dans 「Tâches」.",
      // 用途：机器人·首次经营改良任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: "Objectif : améliorer un élément. Dans 「Améliorations」, choisir un élément sous le niveau maximal. Avec assez de points de recherche avancés, appuyer sur 「Confirmer」.",
      // 用途：机器人·升级代管时长任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: "Objectif : améliorer 「Durée hors ligne」. Dans 「Améliorations」, sélectionner l’élément. Avec assez de points de recherche avancés, appuyer sur 「Confirmer」.",
      // 用途：机器人·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: "Points de recherche avancés insuffisants. Les obtenir via 「Vendre le manoir」, puis choisir un élément dans 「Améliorations」 et appuyer sur 「Confirmer」.",
      // 用途：机器人·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: "Points de recherche avancés insuffisants. Les obtenir via 「Vendre le manoir」, puis choisir 「Durée hors ligne」 dans 「Améliorations」 et appuyer sur 「Confirmer」.",
      // 用途：机器人·任务卡送到仓库赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earn: "Pièces d’or insuffisantes. Choisir du stock à 「Vendre」. Une fois le solde suffisant, revenir à 「{place}」 et appuyer sur 「{button}」.",
      // 用途：机器人·仓库页金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earnDone: "Solde suffisant. Revenir à 「{place}」 et appuyer sur 「{button}」.",
      // 用途：机器人·研究页该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDone: "Objectif débloqué. Revenir à 「{place}」 pour programmer la production.",
      // 用途：机器人·研究页该购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDonePurchase: "Variété débloquée. Revenir à 「{place}」 et appuyer sur 「{purchase}」.",
    },
    female: {
      // 用途：女管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Commande acceptée ? Vérifie 「Plan commande」 puis touche 「Confirmer」 !",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Accepte un 「Défi」. Quand tu as tout, touche 「Livrer」 !",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Pour partir, produis 10 matières ou intermédiaires différents. Ce cycle, on en est à {count} !",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Dans 「Expédition」, choisis la route, puis 「Chargement auto」 et 「Partir」 ! Au retour, 「Récupérer les récompenses」 !",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Pas encore ouvert ! Dans 「Acheter」, regarde 「Conditions du commerce」.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Dans 「Acheter」, touche 「Confirmer l’achat」 ou dans 「Vendre」, 「Confirmer la vente」 !",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Dès {value} de production ce cycle, vois 「Cours du marché」 à l’Entrepôt !",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Ouvre 「Cours du marché」 à l’Entrepôt, et vends un article en stock dans l’onglet 「Hausses」 !",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Choisis quelqu’un, touche 「Offrir」, choisis le cadeau puis 「Confirmer」 !",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Un cadeau ! Ouvre sa fiche et touche 「Prendre le cadeau」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Si tu as offert un cadeau, reviens le lendemain !",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Tu as moins de 100 capsules temporelles ! Les cadeaux en retour, les caisses volantes et les tâches en donnent plein.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Pendant qu’une ligne tourne, touche 「Accélérer」 en bas, choisis la quantité puis retouche 「Accélérer」 !",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Des caisses en ballon passent de temps en temps sur la Carte : touche-les dès que tu les vois !",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: "Apprends 「Pain de campagne en sachet」 avec 「Rechercher une fois」 ! Ensuite, au four !",
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: "「Accepter」 puis 「Livrer」 quand tout est prêt. Déjà assez ? 「Livrer maintenant」 !",
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: "Fais un lot en Fabrication. Dès son entrée en stock, reviens voir les commandes !",
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: "Reviens voir les commandes dans {minutes} min !",
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: "Reviens voir les commandes dans {minutes} min. {next}",
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: "Reviens dans {minutes} min. Allons à 「{place}」 ! {next}",
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: "Tout est prêt en stock ! Ouvre cette commande et touche 「Livrer」.",
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: "Il manque {left} unités pour 「{item}」. Une fois au complet, touche 「Livrer」 !",
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: "On ne peut pas encore débloquer 「{name}」.",
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: "Choisis un article, touche 「Vendre」 puis 「Confirmer」 !",
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: "Essaie 「Rechercher une fois」 ! Après 「Pain de campagne en sachet」, place à 「Canne à sucre」 !",
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: "Débloque 「Canne à sucre」 dans 「Recherche」 puis, aux Champs, 「Changer de culture」 ou 「Semer」.",
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: "Dans la fiche, mets plus de 0 en 「Stock minimum」 puis touche 「Enregistrer」 !",
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: "Visons 3 recettes de produits ! Essaie 「Rechercher une fois」.",
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: "On n’a pas encore 3 recettes de produits.",
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: "Dans 「Recherche」, touche 「Rechercher une fois」. Visons 20 articles !",
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: "Côté {branch}, les variétés restent à débloquer.",
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: "On n’a pas encore de recette de préparation côté {branch}.",
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: "On n’a pas encore de recette multifilière sous la main.",
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: "Sans {what}, on ne peut pas encore faire 「{purchase}」 !",
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: "Encore un peu de production pour atteindre le cumul demandé !",
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: "Vérifie gains et remises à zéro. Si ça te va, 「Vendre le manoir」 puis 「Confirmer」 !",
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: "Il faut d’abord boucler les tâches d’initiation avant de céder le manoir ! Finis ça tranquillement dans 「Tâches」.",
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: "Dans 「Améliorations」, choisis une amélioration pas encore au max, et dès que tu as assez de points avancés, 「Confirmer」 !",
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: "Dans 「Améliorations」, choisis 「Durée hors ligne」. Assez de points avancés ? 「Confirmer」 !",
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: "「Vendre le manoir」 rapporte des points avancés ! Utilise-les dans 「Améliorations」.",
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: "「Vendre le manoir」 donne des points avancés ! Dans 「Améliorations」, monte 「Durée hors ligne」.",
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Sur la commande acceptée, vérifie les lignes dans 「Plan commande」 avant 「Confirmer」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Accepte un 「Défi」, réunis le stock puis touche 「Livrer」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "L’expédition exige 10 matières ou intermédiaires différents. Tu en as produit {count} ce cycle.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Dans 「Expédition」, choisis la route, puis 「Chargement auto」 et 「Partir」. Au retour, 「Récupérer les récompenses」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Commerce fermé. Vérifie 「Conditions du commerce」 sous 「Acheter」.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Un seul échange avec le Marchand suffit : 「Confirmer l’achat」 ou 「Confirmer la vente」.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "L’Entrepôt affiche 「Cours du marché」 dès {value} de production ce cycle.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "À l’Entrepôt, ouvre 「Cours du marché」, regarde sous 「Hausses」 et vends un article que tu as en stock.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Sélectionne une personne, touche 「Offrir」, choisis le cadeau puis 「Confirmer」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Un cadeau t’attend. Ouvre sa fiche puis touche 「Prendre le cadeau」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Pense à prendre le cadeau en retour le lendemain du don.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Il te manque encore de quoi arriver à 100 capsules ; les cadeaux en retour et les caisses volantes aident bien.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Quand une ligne tourne, touche 「Accélérer」 en bas, choisis la quantité, puis retouche 「Accélérer」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Des caisses sous ballon passent parfois sur la Carte : touche-les dès que tu en aperçois une.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: "Touche 「Rechercher une fois」 pour débloquer 「Pain de campagne en sachet」 avant la cuisson.",
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: "Stock complet ? 「Livrer maintenant」. Sinon, 「Accepter」 puis 「Livrer」 quand tout est prêt.",
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: "Produis un lot en Fabrication. Une fois en stock, reviens voir les commandes.",
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: "Dans {minutes} min, revenons voir s’il y a du nouveau.",
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: "Revoyons les commandes dans {minutes} min. {next}",
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: "Revérifions dans {minutes} min. Direction 「{place}」. {next}",
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: "Une commande est déjà prête ! Touche 「Livrer」 pour la boucler.",
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: "Il manque {left} unités pour 「{item}」. Complète puis touche 「Livrer」.",
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: "On ne peut pas encore débloquer 「{name}」 pour le moment.",
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: "Touche 「Vendre」, vérifie la quantité puis 「Confirmer」.",
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: "Touche 「Rechercher une fois」. Après 「Pain de campagne en sachet」 vient 「Canne à sucre」.",
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: "Débloque 「Canne à sucre」 dans 「Recherche」 puis reviens aux Champs pour 「Semer」 ou 「Changer de culture」.",
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: "Dans la fiche, mets plus de 0 en 「Stock minimum」 puis touche 「Enregistrer」.",
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: "Il faut 3 recettes de produits. Répète 「Rechercher une fois」.",
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: "Il nous manque des recettes de produits pour arriver à 3.",
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: "Dans 「Recherche」, débloque 20 articles pour le Catalogue.",
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: "Côté {branch}, aucune variété n’est encore disponible.",
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: "Il manque encore une recette de préparation côté {branch}.",
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: "Nous n’avons pas encore de recette multifilière.",
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: "Sans {what}, impossible de faire 「{purchase}」 pour l’instant.",
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: "La valeur produite cumulée reste sous l’objectif. Continuons à produire.",
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: "Vérifie gains et remises à zéro. Pour céder, touche 「Vendre le manoir」 puis 「Confirmer」.",
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: "Tant que l’initiation n’est pas terminée, on ne peut pas céder le manoir. Bouclons d’abord la suite dans 「Tâches」.",
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: "Dans 「Améliorations」, choisis une amélioration pas encore au max, puis fais 「Confirmer」 si tu as assez de points avancés.",
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: "Dans 「Améliorations」, choisis 「Durée hors ligne」 puis 「Confirmer」 si tes points avancés suffisent.",
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: "Gagne des points avancés via 「Vendre le manoir」. Quand tu en as assez, ouvre 「Améliorations」.",
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: "Gagne des points avancés via 「Vendre le manoir」 puis monte 「Durée hors ligne」 dans 「Améliorations」.",
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: "Pour 「Pain de campagne en sachet」, essaie 「Rechercher une fois」 !",
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: "Essaie 「Rechercher une fois」 ! 「Canne à sucre」 suit 「Pain de campagne en sachet」 !",
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: "Quelle découverte ? Répète 「Rechercher une fois」 pour réunir 3 recettes de produits !",
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: "Envie de voir l’effet ? Choisis dans 「Améliorations」 puis touche 「Confirmer」 !",
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: "Dans 「Améliorations」, choisis 「Durée hors ligne」 puis touche 「Confirmer」 !",
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: "Tiens, on ne peut pas encore débloquer 「{name}」 !",
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: "Pas encore 3 recettes de produits !",
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Côté {branch}, de nouvelles variétés nous attendent !",
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: "À quoi ressemble une recette de préparation côté {branch} ?",
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: "On n’a pas encore de recette de produit multifilière !",
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Sans {what}, pas moyen de faire 「{purchase}」 !",
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: "「Vendre le manoir」 donne des points avancés ! De quoi monter une option dans 「Améliorations」 !",
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: "「Vendre le manoir」 rapporte des points avancés ! De quoi monter 「Durée hors ligne」 !",
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: "Oh génial, c’est déjà débloqué ! File à 「{place}」 lancer la production qu’on voie le résultat !",
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: "Débloqué ! Retourne à 「{place}」, touche 「{purchase}」 et choisis où !",
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: "Apprends 「Pain de campagne en sachet」 avec 「Rechercher une fois」.",
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: "「Canne à sucre」 suit 「Pain de campagne en sachet」. Essaie 「Rechercher une fois」.",
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: "Il faut 3 recettes de produits. Répète 「Rechercher une fois」 et recompte.",
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: "Dans 「Améliorations」, vérifie effet et coût avant de toucher 「Confirmer」.",
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: "Dans 「Améliorations」, vérifie le coût de 「Durée hors ligne」 puis touche 「Confirmer」.",
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: "Tiens ? On ne peut pas encore débloquer 「{name}」.",
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: "On n’a pas encore nos 3 recettes de produits finis.",
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Hum, côté {branch}, les variétés passent d’abord par la recherche.",
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: "Voyons, il nous manque encore une recette de préparation côté {branch}.",
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: "Nous n’avons pas encore de recette multifilière pour le moment.",
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Sans {what}, 「{purchase}」 ne marchera pas encore.",
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: "「Vendre le manoir」 rapporte des points avancés. Dépense-les dans 「Améliorations」.",
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: "「Vendre le manoir」 rapporte des points avancés. Monte ensuite 「Durée hors ligne」 dans 「Améliorations」.",
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: "Oh, mais c’est déjà débloqué ! Retourne à 「{place}」 lancer la production.",
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: "La variété est déjà débloquée. Retourne à 「{place}」 toucher 「{purchase}」.",
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: "「Vendre」, vérifie la quantité puis 「Confirmer」 ! Livrer compte aussi.",
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: "Dans la fiche, mets plus de 0 en 「Stock minimum」 puis 「Enregistrer」 !",
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: "Touche 「Vendre」 ! Assez d’or ? Retour à 「{place}」 pour 「{button}」.",
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: "Clic, j’ai vérifié les comptes : tu as assez d’or ! File vite à 「{place}」 toucher 「{button}」.",
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: "Euh… 「Vendre」, puis la quantité et 「Confirmer」. Livrer compte aussi.",
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: "Dans la fiche… Mets plus de 0 en 「Stock minimum」 puis touche 「Enregistrer」.",
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: "Va 「Vendre」 un peu… Assez d’or ? Reviens à 「{place}」 et touche 「{button}」.",
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: "Voilà, je viens de recompter : tu as assez d’or ! Retourne à 「{place}」 appuyer sur 「{button}」.",
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: "Moins de 20 au Catalogue ? Dans 「Recherche」, essayez 「Rechercher une fois」.",
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: "Pour atteindre la valeur cumulée requise, poursuivez la production.",
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: "Vérifiez gains et remises à zéro avant 「Vendre le manoir」 puis 「Confirmer」.",
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: "L’initiation n’est pas encore bouclée, il faudra patienter un peu. Prenez le temps de la finir dans 「Tâches」.",
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: "Visons 20 au Catalogue ! Dans 「Recherche」, tente 「Rechercher une fois」 !",
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: "Encore un peu de valeur à produire ! On reparle de cession après ?",
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: "Et la suite ? Vérifie gains et remises à zéro avant 「Vendre le manoir」 puis 「Confirmer」 !",
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: "Hé, déjà pressé de passer la main ? L’initiation n’est pas finie ! Boucle d’abord ça dans 「Tâches」, et on en reparle.",
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: "Assez ? 「Livrer maintenant」 ! Sinon 「Accepter」 puis 「Livrer」 quand tout est prêt !",
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: "Rester planté au comptoir va pas fabriquer la marchandise ! Va sortir un lot de produits finis et reviens après.",
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: "Attends pas là ! Reviens voir dans {minutes} min.",
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: "Encore {minutes} min ! Fais autre chose. {next}",
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: "Reviens dans {minutes} min ! D’abord, va à 「{place}」. {next}",
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: "J’ai compté ! Il manque {left} unités pour 「{item}」. Compris ?",
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: "J’ai compté pour toi, tout y est ! Allez, qu’est-ce que tu attends pour toucher 「Livrer」 ?",
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: "Stock prêt ? 「Livrer maintenant」. Sinon, 「Accepter」 puis 「Livrer」 une fois le stock réuni.",
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: "Du blé seulement ? Débloque 「Canne à sucre」 dans 「Recherche」 puis 「Semer」 ou 「Changer de culture」.",
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: "Débloque 「Canne à sucre」 dans 「Recherche」. Champ vide ? 「Semer」. Du blé ? 「Changer de culture」.",
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Débloquons vite une petite bête à élever !",
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "On n’a pas encore de petites bêtes, l’enclos attendra un peu !",
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "On n’a pas encore débloqué de variété à élever.",
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Pas encore de race à élever, l’enclos peut bien attendre.",
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Débloque vite un poisson, et après je m’en charge !",
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Pas encore de poissons à élever, on met le bassin en attente !",
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Sans poisson débloqué, on peut toujours attendre au bord de l’eau !",
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Sans poisson, le bassin attendra un peu.",
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "… Il faut d’abord débloquer un minerai.",
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "… On n’a pas encore de minerai, on ne peut pas acheter de mine.",
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Il faut d’abord trouver un minerai avant de creuser.",
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Aucun minerai pour l’instant, impossible d’acheter une mine.",
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: "Il nous manque encore une recette de préparation côté {branch} !" },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: "Il faut d’abord apprendre une recette de préparation côté {branch}." },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: "Pour un produit multifilière, il nous faut d’abord sa recette." },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: "Pour du multifilière, commence par apprendre la recette !" },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: "Action à effectuer dans 「{place}」. {text}",
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: "Passe d’abord à 「{place}」 ! {text}",
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: "Allons d’abord à 「{place}」. {text}",
  },
  mixedProduct: {
    // 用途：复合商品任务引导开头标明任务标题（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    context: "Tâche 「{task}」. {text}",
    // 用途：复合商品尚未排产时提示相应工位和按钮（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    notScheduled: "Production de 「{name}」 pas encore programmée. Au {slot}, appuie sur 「{button}」.",
  },
  // 工位升级任务中本类工位已达标、需升级另一类工位时的提示。
  otherStation: {
    // 用途：机器人·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
    robot: "Niveau atteint pour ce type de poste. Passer à l’autre type, puis 「Améliorer」 et 「Confirmer」.",
    tasks: {
      // 用途：露斐（及未专设台词的女管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "Ces postes sont déjà au bon niveau ! Passe à l’autre type, touche 「Améliorer」 puis 「Confirmer」.",
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "Ce type de poste est déjà bon, il reste l’autre. Va là-bas toucher 「Améliorer」, vérifie le prix puis 「Confirmer」.",
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "C’est bon côté Préparation, file améliorer l’autre type ! Là-bas, 「Améliorer」 puis 「Confirmer」, et c’est plié !",
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "La Préparation est déjà au niveau, il reste l’autre type de poste. Touche 「Améliorer」, regarde le prix puis 「Confirmer」.",
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "Côté Fabrication, c’est bon ; il reste l’autre type de poste. Touche 「Améliorer」, vérifie le prix puis 「Confirmer」.",
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "La Fabrication est au niveau, au tour de l’autre type maintenant ! Va toucher 「Améliorer」 puis 「Confirmer」.",
    },
  },
  // 研究页「研究」页签与经营改良提示；qualityAll 在可研究多次时追加在 quality 之后，{name} 为经营改良名称。
  researchHelp: {
    robot: {
      // 用途：机器人·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: "Points de recherche ordinaires suffisants. Appuyer sur 「Rechercher une fois」.",
      // 用途：机器人·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: "Pour plusieurs : 「Tout rechercher」.",
      // 用途：机器人·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: "「{name}」 est améliorable dans 「Améliorations」. Vérifier l’effet et le coût, puis appuyer sur 「Confirmer」.",
    },
    female: {
      // 用途：芙缇·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: "Assez de points ! Essaie 「Rechercher une fois」 !",
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: "Plusieurs tirages ? Touche 「Tout rechercher」 !",
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: "Dans 「Améliorations」, vérifie l’effet de 「{name}」 puis touche 「Confirmer」 !",
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: "Assez de points ordinaires. Touche 「Rechercher une fois」.",
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: "Pour tout tirer ensemble, touche 「Tout rechercher」.",
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: "Dans 「Améliorations」, vérifie le coût de 「{name}」 puis touche 「Confirmer」.",
    },
  },
  // 庄园管理员在角色管理、成就、统计、出售庄园历史、图鉴、出售庄园、设置页的页面介绍。
  introductions: {
    robot: {
      // 用途：机器人·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Registre chargé. Consultez les succès obtenus et à venir.",
      // 用途：机器人·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: "Registre chargé. Consulter l’affinité et le souhait du jour, offrir un cadeau ou changer de personnage.",
      // 用途：机器人·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: "Synthèse disponible. Consulter l’état de la production, la valeur du stock et les recettes cumulées.",
      // 用途：机器人·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: "Registre des cessions chargé. Consulter la date et la valeur produite à chaque vente.",
      // 用途：机器人·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: "Catalogue chargé. Consulter les matières, la source, les usages et les prérequis.",
      // 用途：机器人·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: "Cession en attente. Vérifier le gain prévu en points de recherche avancés et les conditions de départ.",
      // 用途：机器人·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: "Paramètres chargés. Régler le son ou gérer les sauvegardes.",
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Chaque petit pas de votre parcours est noté ici ; un coup d’œil suffit pour voir votre prochain objectif.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: "Voici l’affinité et le souhait du jour. Choisissez à qui offrir un cadeau ou quand changer de personnage.",
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: "Voici l’état de la production, la valeur du stock et les recettes cumulées.",
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: "J’ai soigneusement noté ici la date et la valeur produite de chaque vente du manoir.",
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: "Vérifiez matières, source et usages. Même une case vide indique les prérequis.",
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: "Avant de décider, vérifiez les points de recherche avancés prévus et les conditions de départ.",
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: "Le son et vos sauvegardes se règlent ici, prenez le temps de tout ajuster à votre goût.",
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Hé, voilà tout ton tableau d’honneur ! Regarde ce qu’il manque et vise ton prochain exploit !",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: "Qui voir ? Ici, tu peux consulter l’affinité et le souhait du jour, offrir un cadeau ou changer de personnage !",
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: "Regarde l’état de la production, la valeur du stock et les recettes cumulées. On en parle ?",
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: "On ressort les comptes ? Voici la date et la valeur produite à chaque vente du manoir !",
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: "Tu veux faire quoi ? Vérifie matières, source et usages ! Même une case vide donne les prérequis.",
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: "Regarde les points de recherche avancés prévus et les conditions de départ. Alors, on vend ?",
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: "Tu règles le son ici, et si tu veux importer ou exporter tes sauvegardes, c’est au même endroit !",
    },
  },
  // 用途：页面介绍中额外标红的关键词，须与对应介绍正文中的写法一致（未出现的词不显示）｜上限：每项全角 6／半角 12
  introductionEmphasis: {
    // 用途：成就页介绍额外标红词（管理员气泡）｜上限：每项全角 6／半角 12
    achievements: [],
    managers: ["affinité", "souhait du jour", "offrir un cadeau", "changer de personnage"],
    settings: ["son", "sauvegardes"],
    statistics: ["état de la production", "valeur du stock", "recettes cumulées"],
    saleHistory: ["date", "valeur produite"],
    codex: ["matières", "source", "usages", "prérequis"],
    farmSale: ["points de recherche avancés", "conditions de départ"],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "Regarde, {slot} n’a encore rien de semé. Touche 「{button}」, choisis une culture et regarde-la pousser doucement.",
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "{slot} reste vide, faut pas laisser une bonne terre en friche ! Touche 「{button}」 et mets des graines en terre.",
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "{slot} est libre ! Touche 「{button}」 et choisis une bête !",
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "{slot} est libre. Touche 「{button}」 et choisis la race.",
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "{slot} est encore libre, et celui-là aussi je m’en occupe ! Touche 「{button}」 et choisis un poisson !",
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "{slot} attend ses poissons ! Touche 「{button}」 et choisis.",
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "{slot} n’a encore rien de prévu… Touche 「{button}」 pour choisir un minerai.",
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "Rien n’est encore lancé dans {slot}. Touche 「{button}」, choisis un minerai et on démarre.",
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: "Ligne actuelle sans production. Appuyer sur 「{button}」 et choisir une variété.",
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: "「{item}」 insuffisant pour cette ligne. Toucher 「Voir la source」.",
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: "Ligne actuelle en attente. Appuyer sur 「Choisir la recette」 pour lancer la production.",
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: "Regarde, ce champ n’a encore rien de semé. Touche 「{button}」, choisis une culture et regarde-la pousser doucement.",
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: "Ce champ reste vide, faut pas laisser une bonne terre en friche ! Touche 「{button}」 et mets des graines en terre.",
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: "Enclos libre ! Touche 「{button}」 et choisis ta bête !",
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: "Cet enclos est libre. Touche 「{button}」 et choisis la race.",
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: "Bassin libre ! Touche 「{button}」, choisis, je m’en occupe !",
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: "Pas encore de nageurs ? Touche 「{button}」 et choisis l’espèce.",
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: "Cette mine n’a encore rien de prévu… Touche 「{button}」 pour choisir un minerai.",
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: "Rien n’est encore lancé dans cette mine. Touche 「{button}」, choisis un minerai et on démarre.",
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 ! Touche 「Voir la source」 et réunis le stock !",
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Ce poste de préparation se tourne les pouces ! Touche vite 「Choisir la recette」 pour le mettre au boulot !",
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」. Regarde dans 「Voir la source」.",
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Touche 「Choisir la recette」, puis préparons les matières.",
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」. Vérifie avec 「Voir la source」.",
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Le plan de ce poste est encore libre. Touche 「Choisir la recette」 pour décider quoi fabriquer.",
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」. Touche 「Voir la source」 et réunis le nécessaire !",
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Quel tour de main tu veux apprendre ? Ce poste de fabrication attend, touche 「Choisir la recette」.",
      },
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: "Toucher 「{purchase}」 puis 「Choisir」 et enfin 「Placer」.",
    // 用途：机器人·尚无养殖场／鱼塘／矿洞且该类无已解锁品种时的提示，{what} 为解锁对象类别（见 research.targets）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchaseLocked: "Aucun élément disponible parmi les {what}. Dans Recherche, appuyer plusieurs fois sur 「Rechercher une fois」. Déblocage possible.",
    // 用途：机器人·仓库页某物品今日售价下调，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseDown: "Le prix de 「{name}」 baisse aujourd’hui à l’Entrepôt. Appuyer sur 「Vendre」 pour voir la quantité et le prix.",
    // 用途：机器人·仓库页某物品今日售价上调｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseUp: "Le prix de 「{name}」 monte aujourd’hui à l’Entrepôt. Appuyer sur 「Vendre」 pour voir la quantité et le prix.",
    // 用途：机器人·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
    research: "Points de recherche ordinaires suffisants. Dans 「Recherche」, appuyer sur 「Rechercher une fois」.",
    // 用途：机器人·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchant: "Le commerce n’est pas encore ouvert. Vérifier les critères manquants dans 「Conditions du commerce」.",
    // 用途：机器人·远征页签未开放（行脚商页「远征」页签，指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchantExpedition: "Les expéditions ne sont pas encore ouvertes. Vérifier les critères manquants dans 「Conditions d’expédition」.",
    orders: {
      // 用途：机器人·订单中心有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: "Commande prête à livrer. Ouvrir la commande et appuyer sur 「Livrer」.",
      // 用途：机器人·订单中心有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      pending: "Commande en attente. Stock complet : 「Livrer maintenant」. Sinon 「Accepter」.",
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: "Aucune commande en cours. Les nouvelles commandes s’afficheront ici.",
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: "La suite, c’est 「{name}」 ! On boucle ça ensemble avant de passer au reste." },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: "Bon, la prochaine tâche est 「{name}」. Regardons bien ce qu’il faut avant de nous lancer." },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: "Si vous songez à céder le manoir, jetez d’abord un œil aux points avancés dans 「Vendre le manoir」, puis décidez à tête reposée." },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: "Hé, envie d’attaquer la partie suivante ? Va voir les points avancés dans 「Vendre le manoir」, et appelle-moi avant de trancher !" },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Enclos libre ! Touche 「Lancer l’élevage」 pour choisir une petite bête !",
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Vite, 「Acheter un enclos」 puis 「Choisir」 et 「Placer」 !",
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a encore aucune petite bête à élever ! File faire quelques recherches, tu pourrais débloquer des races animales !",
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Cet enclos est libre, il y a de la place. Touche 「Lancer l’élevage」 et choisis le bon animal, va.",
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Pour commencer, 「Acheter un enclos」, 「Choisir」 puis 「Placer」.",
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore de race à élever. Passe faire quelques recherches, tu finiras par débloquer des races animales.",
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Ce champ n’est pas encore semé. Touche 「Semer」 pour semer les graines et regarde-les pousser doucement.",
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Touche 「Acheter un champ」 puis 「Choisir」 et 「Placer」.",
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Faut pas laisser une bonne terre vide ! Touche 「Semer」 pour mettre les graines en terre, sinon pas de récolte.",
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "「Acheter un champ」 puis 「Choisir」. Vise bien et 「Placer」 !",
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "… La mine est encore vide. Touche 「Extraire」 pour choisir un minerai.",
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "… Touche 「Acheter une mine」, 「Choisir」 puis 「Placer」.",
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "… On n’a pas encore de minerai. Fais quelques essais en Recherche, ça finira par se débloquer.",
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "La mine est prête, il manque juste le type de minerai. Touche 「Extraire」 et choisis dans la liste.",
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "「Acheter une mine」 puis 「Choisir」. Vérifie avant 「Placer」.",
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Débloque un minerai avant l’achat. Essaie plusieurs fois dans 「Recherche」.",
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Ce bassin, compte sur moi ! Touche vite 「Lancer l’élevage」 pour choisir un poisson, et c’est parti !",
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Allez, 「Acheter un bassin」 puis 「Choisir」 et 「Placer」 !",
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Pas de poisson ! Essaie dans 「Recherche」, je prends le relais !",
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Le bassin est prêt, il manque plus que les poissons ! Touche 「Lancer l’élevage」 et choisis une espèce de poisson.",
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Un bassin ? 「Acheter un bassin」 puis 「Choisir」 et 「Placer」.",
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Le bassin attendra un poisson. Essaie plusieurs fois dans 「Recherche」.",
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」 ! Touche 「Voir la source」, réunis le stock et on démarre !",
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Ce poste se tourne les pouces ! Touche 「Choisir la recette」 et mets-le vite au boulot !",
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」 pour ce lot. Essaie 「Voir la source」.",
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Commençons par choisir une recette. Touche 「Choisir la recette」, puis on avancera tranquillement.",
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」. Vérifie avec 「Voir la source」.",
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Poste libre. Touche 「Choisir la recette」 puis prépare les matières.",
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」. Touche 「Voir la source」 pour réunir le nécessaire !",
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Quel savoir-faire tu veux apprendre ? Touche 「Choisir la recette」 et on commence par celle-là !",
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: "Tiens, 「{name}」 a baissé aujourd’hui. Si tu veux quand même vendre, touche 「Vendre」 et vérifie bien le total.",
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: "Ha, 「{name}」 grimpe aujourd’hui ! Si tu veux écouler du stock, touche 「Vendre」 — c’est toi qui décides combien.",
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: "Euh, le prix de 「{name}」 est un peu bas aujourd’hui. Si tu veux vendre, touche 「Vendre」 pour vérifier le montant.",
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: "Tiens, 「{name}」 a monté aujourd’hui, je viens de vérifier ! Touche 「Vendre」 si tu veux en profiter.",
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: "Assez de points ordinaires ! Dans 「Recherche」, tente 「Rechercher une fois」 !" },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: "Hum, tu as assez de points ordinaires. Passe sur 「Recherche」 et fais 「Rechercher une fois」." },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Pas encore ouvert ! Voyons ce qui manque sous 「Conditions du commerce」 !",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "「Conditions d’expédition」 : produis 10 matières ou intermédiaires différents ce cycle !",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Pas de commerce pour l’instant. Voyons 「Conditions du commerce」.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "On part ? 「Conditions d’expédition」 indique combien d’articles il manque.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "J’ai tout compté pour ta commande, il manque pas une pièce ! Allez, qu’est-ce que tu attends pour faire 「Livrer」 ?",
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: "Nouvelle commande ! Stock prêt ? 「Livrer maintenant」 ! Sinon 「Accepter」.",
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Il n’y a plus de commande pour le moment. Reste pas planté au comptoir, dès qu’il en arrive une elle s’affichera ici !",
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Tout est prêt pour cette commande. Touche 「Livrer」 pour tenir joliment ta promesse.",
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: "Vérifie la quantité. Assez ? 「Livrer maintenant」. Sinon, 「Accepter」.",
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Personne n’a encore passé commande. Ne t’inquiète pas, dès qu’il y en aura une elle apparaîtra ici.",
      },
    },
  },
};
