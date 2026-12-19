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
      buy: "Aucune installation détectée. 「{purchase}」 → vérifier le prix → 「Confirmer l’achat」.",
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: "Installation supplémentaire requise. 「{purchase}」 → vérifier le prix → 「Confirmer l’achat」.",
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: "Extension prévue : {what}. 「{purchase}」 → vérifier le prix → 「Confirmer l’achat」.",
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: "Fonds insuffisants. À l’Entrepôt, 「Vendre」 du stock, puis 「{purchase}」 quand le solde suffit.",
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: "Fonds insuffisants. À l’Entrepôt, 「Vendre」 du stock, puis ouvrir 「Gestion en lot」.",
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: "{slot} sans production. Appuyer sur 「{button}」 et choisir 「{name}」.",
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: "{slot} sans production. Appuyer sur 「{button}」 et choisir une variété.",
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: "「{name}」 verrouillé. Dans Recherche, appuyer sur 「Rechercher une fois」. Revenir après l’obtention.",
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: "「{name}」 en cours. À la fin du compte à rebours, l’entrée en stock comptera pour la tâche.",
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: "「{name}」 programmé. Démarrage dès réception des matières. Mise en stock automatique.",
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: "Il manque 「{item}」 pour {slot}. Appuyer sur 「Voir la source」. 「{name}」 démarrera dès que tout sera prêt.",
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: "Il manque 「{item}」 pour {slot}. Appuyer sur 「Voir la source」. Le lot démarrera dès que tout sera prêt.",
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: "{slot} en attente. Appuyer sur 「Choisir la recette」 pour lancer la production.",
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: "Objectif : {place}, niv. {target}. Dans 「Gestion en lot」, choisir la cible, puis 「Améliorer」 → 「Confirmer」.",
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: "{place} améliorable. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Il te faut une installation. Appuie sur 「{purchase}」. Si le prix te va, fais 「Confirmer l’achat」.",
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "On en ajoute une ? Appuie sur 「{purchase}」. Si le prix te va, fais 「Confirmer l’achat」.",
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: "Ajoutons {what}. Appuie sur 「{purchase}」. Si le prix te va, fais 「Confirmer l’achat」.",
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque un peu d’or. À l’Entrepôt, choisis des articles à 「Vendre」, puis reviens pour 「{purchase}」.",
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or. À l’Entrepôt, choisis des articles à 「Vendre」, puis ouvre 「Gestion en lot」.",
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Choisis 「{name}」 pour {slot} avec 「{button}」.",
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 est verrouillé. Dans Recherche, appuie sur 「Rechercher une fois」 et reviens si tu l’obtiens.",
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en cours. Attends la fin du compte à rebours. À l’entrée en stock, ça compte !",
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est prévu. Dès que les matières sont là, la production et la mise en stock se font toutes seules.",
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 pour {slot}. Appuie sur 「Voir la source」. 「{name}」 démarrera quand tout sera prêt.",
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque 「{item}」 pour {slot}. Appuie sur 「Voir la source」. Le lot démarrera quand tout sera prêt.",
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut {place} au niv. {target}. Coche la cible dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Tu peux améliorer {place} pour produire plus. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Il manque une installation. Appuie sur 「{purchase}」, vérifie le prix, puis 「Confirmer l’achat」.",
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Ajoute une installation. Appuie sur 「{purchase}」, vérifie le prix, puis 「Confirmer l’achat」.",
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: "Ajoute {what}. Appuie sur 「{purchase}」, vérifie le prix, puis 「Confirmer l’achat」.",
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Fonds insuffisants. Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Fonds insuffisants. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」 pour améliorer.",
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Pour {slot}, appuie sur 「{button}」 et sélectionne 「{name}」.",
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Débloque 「{name}」 : dans Recherche, fais 「Rechercher une fois」. Reviens après l’obtention.",
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 en production. Attends la fin du lot. La tâche compte à l’entrée en stock.",
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est programmé. Avec les matières requises, le lot démarre et entre seul en stock.",
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "{slot} manque de 「{item}」. Appuie sur 「Voir la source」. 「{name}」 démarrera dès que tout sera là.",
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "{slot} manque de 「{item}」. Appuie sur 「Voir la source」. Le lot démarrera dès que tout sera là.",
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut {place} au niv. {target}. Sélectionne la cible dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "{place} améliorable. En une fois : 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Un champ de plus, une récolte de plus ! 「{purchase}」, vérifie le prix, puis 「Confirmer l’achat」.",
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque un peu pour le champ. Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque de l’or pour améliorer. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "La terre attend dans {slot}. Appuie sur 「{button}」 et sème 「{name}」.",
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Pas encore de semences pour 「{name}」. Dans Recherche, appuie sur 「Rechercher une fois」, ça viendra peut-être !",
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 pousse. À la fin du compte à rebours, la récolte entre toute seule en stock.",
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est choisi. Le lot démarre dès que les matières sont là. À maturité, la récolte entre en stock.",
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut un champ de niv. {target}. Dans 「Gestion en lot」, choisis-le, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Des champs peuvent produire plus. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Ajoute un champ. 「{purchase}」, vérifie le prix, puis 「Confirmer l’achat」. Garde l’œil sur la dépense.",
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ? Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "À court d’or ? Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Quel dommage de laisser {slot} vide. Appuie sur 「{button}」 et plante 「{name}」.",
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Pas de semences pour 「{name}」. Dans Recherche, fais 「Rechercher une fois」, puis sème-la une fois obtenue.",
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 pousse. Laisse-le tranquille. À la fin du compte à rebours, la récolte entre en stock.",
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est prévu. Ça démarre dès que tout est là, et la récolte entre seule en stock. Pratique.",
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut un champ de niv. {target}. Dans 「Gestion en lot」, choisis un champ, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Des champs à améliorer, des récoltes à gagner. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Il nous faut un enclos ! Après 「{purchase}」 et 「Confirmer l’achat」, tu pourras choisir tes petites bêtes !",
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Construisons un autre enclos pour accueillir plus de petites bêtes ! 「{purchase}」, puis 「Confirmer l’achat」 !",
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Oh, il manque un peu d’or ! Va 「Vendre」 du stock à l’Entrepôt, puis reviens vite pour 「{purchase}」 !",
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or ! Va 「Vendre」 du stock à l’Entrepôt, puis reviens vite pour 「Gestion en lot」 !",
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "{slot} est vide ! Appuie sur 「{button}」 pour y accueillir 「{name}」 !",
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Tu veux élever 「{name}」 ? Dans Recherche, appuie sur 「Rechercher une fois」 pour l’obtenir !",
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 mange de bon cœur ! À la fin du compte à rebours, les produits entrent tout seuls en stock !",
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est au programme ! Dès que tout est là, le lot démarre. Les produits entrent seuls en stock !",
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut un enclos de niv. {target} ! Sélectionne-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」 !",
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "On peut améliorer les enclos ! 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」, et voilà !",
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Il faut un enclos où mettre les bêtes. 「{purchase}」, et si le prix te va, 「Confirmer l’achat」.",
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Ajoutons un enclos pour avoir de la place. 「{purchase}」, et si le prix te va, 「Confirmer l’achat」.",
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque un peu d’or. Rien ne presse. Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or. Rien ne presse. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "{slot} est vide. Et si tu y élevais 「{name}」 ? Appuie sur 「{button}」 pour le choisir.",
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 est verrouillé. Dans Recherche, fais 「Rechercher une fois」, puis élève-le une fois obtenu.",
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en élevage. Pas de hâte. À la fin du compte à rebours, les produits entrent seuls en stock.",
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est prévu. Dès que tout est là, le lot démarre. Les produits entrent tout seuls en stock.",
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut un enclos de niv. {target}. Sélectionne-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "On peut améliorer les enclos pour produire plus. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Achète le bassin, je m’occupe des poissons ! 「{purchase}」, puis 「Confirmer l’achat」 !",
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Un bassin de plus ? Je m’en occupe aussi ! 「{purchase}」, puis 「Confirmer l’achat」 !",
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ? Va 「Vendre」 un lot à l’Entrepôt, puis reviens pour 「{purchase}」 !",
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "À court d’or pour améliorer ? Va 「Vendre」 un lot à l’Entrepôt, puis ouvre 「Gestion en lot」 !",
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Élevons 「{name}」 dans {slot} ! Appuie sur 「{button}」 et choisis-le !",
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 est verrouillé. Dans Recherche, appuie sur 「Rechercher une fois」, et je m’en occupe !",
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 grandit, je veille ! À la fin du compte à rebours, le lot entre tout seul en stock.",
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est prévu ! Le lot démarre dès que tout est là. Les produits entrent seuls en stock.",
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut un bassin de niv. {target} ! Sélectionne-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」 !",
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Les bassins peuvent monter de niveau ! 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」. D’un coup !",
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Sans bassin, où vivront les poissons ? 「{purchase}」, et si le prix te plaît, 「Confirmer l’achat」.",
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Un bassin, c’est un peu juste. 「{purchase}」, et si le prix te plaît, 「Confirmer l’achat」.",
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Ta bourse est moins profonde que le bassin. Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Ta bourse est trop légère pour améliorer. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "On entendrait l’écho dans {slot}. Mets-y 「{name}」 avec 「{button}」.",
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 est verrouillé, impossible de le pêcher. Dans Recherche, tente ta chance avec 「Rechercher une fois」.",
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 grandit. Le presser ne le fera pas nager plus vite. Le lot entre en stock à la fin du compte à rebours.",
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est prévu. Le lot démarre dès que tout est là et entre seul en stock, sans qu’on ait à le repêcher.",
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Cette fois, il faut un bassin de niv. {target}. Choisis-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Bonne nouvelle, on peut améliorer les bassins. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」. C’est plié.",
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "… D’abord, la mine. 「{purchase}」, puis 「Confirmer l’achat」.",
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "… Une autre mine. 「{purchase}」, puis 「Confirmer l’achat」.",
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Pas assez d’or. … Va 「Vendre」 du stock à l’Entrepôt. Puis 「{purchase}」.",
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas assez d’or. … Va 「Vendre」 du stock à l’Entrepôt. Puis 「Gestion en lot」.",
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "{slot}. Appuie sur 「{button}」. Choisis 「{name}」.",
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」… verrouillé. Recherche, 「Rechercher une fois」.",
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "Extraction de 「{name}」. Attends la fin du compte à rebours. Mise en stock automatique.",
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est prévu. Tout est là ? Ça démarre. Mise en stock automatique.",
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut une mine de niv. {target}. Sélectionne-la dans 「Gestion en lot」. 「Améliorer」. 「Confirmer」.",
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Mines améliorables. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Pour extraire, il faut une mine. Appuie sur 「{purchase}」, vérifie le prix, puis 「Confirmer l’achat」.",
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Ouvre une autre mine. Appuie sur 「{purchase}」, vérifie le prix, puis 「Confirmer l’achat」.",
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Pièces d’or insuffisantes. Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pièces d’or insuffisantes. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Pour lancer l’extraction dans {slot}, appuie sur 「{button}」 et choisis 「{name}」.",
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 ne peut pas être extrait. Dans Recherche, fais 「Rechercher une fois」. Reviens après l’obtention.",
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "On extrait 「{name}」. Laisse tourner. À la fin du compte à rebours, l’extrait entre en stock.",
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est sélectionné. Le lot démarre dès que les matières sont là. Tout entre seul en stock.",
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut une mine de niv. {target}. Choisis-la dans 「Gestion en lot」, fais 「Améliorer」, vérifie le prix puis 「Confirmer」.",
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Améliorer permet d’extraire plus. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」. Vérifie le prix et fais 「Confirmer」.",
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Il manque un poste. 「{purchase}」, 「Confirmer l’achat」, et au travail.",
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Pas assez d’or. Va 「Vendre」 un lot à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas assez d’or pour améliorer. Va 「Vendre」 un lot à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Fais 「{name}」 sur {slot}. Appuie sur 「{button}」 pour le choisir.",
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 est verrouillé. Recherche, 「Rechercher une fois」.",
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en cours. Attends la fin du compte à rebours. Le lot entre seul en stock.",
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est prévu. Le lot démarre dès que tout est là et entre seul en stock.",
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 pour 「{name}」 sur {slot}. Appuie sur 「Voir la source」. Ça démarre dès que tout est là.",
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque 「{item}」 pour le lot sur {slot}. Appuie sur 「Voir la source」. Ça démarre dès que tout est là.",
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "{slot} attend. Appuie sur 「Choisir la recette」 et choisis-en une.",
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut {place} au niv. {target}. Sélectionne-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "{place} améliorable. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」. Terminé.",
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Un poste de plus pour un lot de plus. 「{purchase}」, lis le prix, puis 「Confirmer l’achat」.",
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque un peu d’or. Rien ne presse. Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or. Rien ne presse. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Prépare 「{name}」 sur {slot}. Appuie sur 「{button}」 et choisis-le dans la liste.",
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Il faut apprendre la recette de 「{name}」. Dans Recherche, fais 「Rechercher une fois」, puis reviens après l’obtention.",
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en cours, encore un peu de patience. À la fin du compte à rebours, le lot entre seul en stock.",
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est choisi. Dès que les matières sont prêtes, la production et la mise en stock se font toutes seules.",
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "{slot} a besoin de 「{item}」. Appuie sur 「Voir la source」. 「{name}」 démarrera dès que les matières seront prêtes.",
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "{slot} a besoin de 「{item}」. Appuie sur 「Voir la source」. Le lot démarrera dès que les matières seront prêtes.",
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Que préparer sur {slot} ? Appuie sur 「Choisir la recette」, puis rassemble les matières nécessaires.",
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "La tâche demande {place} au niv. {target}. Sélectionne-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "{place} peut produire plus par lot. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Ajoute un poste de fabrication. 「{purchase}」, lis le prix, puis 「Confirmer l’achat」.",
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Pièces d’or insuffisantes. Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pièces d’or insuffisantes. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Le plan de travail est libre sur {slot}. Fabrique 「{name}」 : appuie sur 「{button}」 pour le choisir.",
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Il manque la recette de 「{name}」. Dans Recherche, fais 「Rechercher une fois」.",
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en fabrication. Laisse tourner. À la fin du compte à rebours, le produit entre seul en stock.",
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est choisi. Il démarre dès que les matières sont là. Le produit entre seul en stock.",
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur {slot}. Appuie sur 「Voir la source」. Le lot démarrera une fois les matières réunies.",
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "{slot} est encore libre. Appuie sur 「Choisir la recette」 pour décider quoi fabriquer.",
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut {place} au niv. {target}. Sélectionne-le dans 「Gestion en lot」, fais 「Améliorer」, lis le prix et fais 「Confirmer」.",
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "{place} peut produire plus. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」. Vérifie le prix puis fais 「Confirmer」.",
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Un lot de plus ? Ajoute un poste de fabrication. 「{purchase}」, lis le prix, puis 「Confirmer l’achat」.",
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ? Va 「Vendre」 du stock à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "À court d’or pour améliorer ? Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Je te montre pour 「{name}」. Sur {slot}, appuie sur 「{button}」 et choisis-le dans la liste.",
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Il faut la recette de 「{name}」. Dans Recherche, fais 「Rechercher une fois」, puis fabrique une fois obtenue.",
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 n’est pas encore à point. À la fin du compte à rebours, le produit entre seul en stock.",
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est choisi. Ça démarre dès que tout est là, et le produit entre seul en stock.",
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur {slot}. Appuie sur 「Voir la source」. Le lot démarre dès que tout est là.",
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Tu veux apprendre quoi ? {slot} est libre. Appuie sur 「Choisir la recette」.",
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut {place} au niv. {target}. Dans 「Gestion en lot」, sélectionne-le, puis 「Améliorer」 et 「Confirmer」. Un niveau à la fois.",
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "{place} améliorable. Même savoir-faire, plus de produits. 「Gestion en lot」 → 「Tout sélectionner」 → 「Améliorer」 → 「Confirmer」.",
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
      here: "Dans 「Recherche」, appuyer plusieurs fois sur 「Rechercher une fois」. Chance de débloquer des {what}.",
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: "Dans Recherche, appuyer plusieurs fois sur 「Rechercher une fois」. Chance de débloquer des {what}.",
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: "Points de recherche ordinaires insuffisants. Livrer d’abord des commandes.",
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: "Ici, appuie plusieurs fois sur 「Rechercher une fois」, tu pourrais débloquer des {what}.",
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: "Appuie plusieurs fois sur 「Rechercher une fois」, tu pourrais débloquer des {what}.",
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: "Fais quelques recherches dans Recherche, tu pourrais débloquer des {what}.",
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: "Pas assez de points de recherche ordinaires. Livre d’abord des commandes.",
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: "Appuie plusieurs fois sur 「Rechercher une fois」, avec un peu de chance des {what} se débloquent.",
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: "「Rechercher une fois」 plusieurs fois, avec un peu de chance des {what} se débloquent.",
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: "Recherche → plusieurs recherches, avec un peu de chance des {what} se débloquent.",
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: "Points de recherche ordinaires insuffisants. Livre des commandes.",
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
      firstChallenge: "Acceptez un 「Défi」. Stock prêt, appuyez sur 「Livrer」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expédition bloquée. Matières premières et intermédiaires produits : {count} types sur 10.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "「Chargement auto」, choix de la route, 「Partir」. Au retour, 「Récupérer les récompenses」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Commerce bloqué. Consultez 「Conditions du commerce」 sous 「Acheter」.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Sous 「Acheter」, appuyez sur 「Confirmer l’achat」, ou sous 「Vendre」 sur 「Confirmer la vente」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Marché bloqué. Valeur de production requise ce cycle : {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Dans 「Cours du marché」, vendez un article de l’onglet 「Hausses」.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Dans 「Personnel」, sélectionnez une personne. Appuyez sur 「Offrir」 puis 「Confirmer」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Cadeau disponible. Ouvrez la fiche dans 「Personnel」 et appuyez sur 「Prendre le cadeau」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Le cadeau en retour arrive le lendemain. Offrez-en un d’abord.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Moins de 100 capsules temporelles. Sources : cadeaux en retour, caisses volantes, tâches.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Pendant la production, appuyez en bas sur 「Accélérer」, choisissez la quantité puis 「Accélérer」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Des caisses en ballon apparaissent au hasard sur la Carte. Touchez-les pour les récupérer.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: "Objectif : débloquer 「Pain de campagne en sachet」. Dans 「Recherche」, appuyer sur 「Rechercher une fois」.",
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: "Choisir une commande et appuyer sur 「Accepter」. Une fois le stock réuni, appuyer sur 「Livrer」.",
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: "Minuteur des commandes à l’arrêt. Produire un lot de produits finis et attendre sa mise en stock.",
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: "Prochaine commande prévue dans {minutes} min.",
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: "Prochaine commande prévue dans {minutes} min. {next}",
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: "Prochaine commande prévue dans {minutes} min. Aller à 「{place}」. {next}",
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: "Commande prête à livrer. Ouvrir la commande et appuyer sur 「Livrer」.",
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: "Il manque {left} u. de 「{item}」. Réunir le stock puis appuyer sur 「Livrer」.",
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: "「{name}」 ne peut pas encore être débloqué.",
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: "Points de recherche ordinaires insuffisants. Livrer d’abord des commandes.",
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: "À l’Entrepôt : 「Vendre」, choisir la quantité puis 「Confirmer」. Ou réunir les articles et appuyer sur 「Livrer」 dans Commandes.",
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: "Objectif : débloquer 「Canne à sucre」. Dans 「Recherche」, appuyer sur 「Rechercher une fois」.",
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: "Seul le blé est disponible. Débloquer 「Canne à sucre」 avec 「Rechercher une fois」 dans Recherche. Dans Champs, faire 「Changer de culture」 et choisir la canne à sucre.",
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: "Ouvrir la fiche d’un article, choisir 「Stock minimum」, saisir une quantité supérieure à zéro, puis 「Enregistrer」.",
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: "Objectif : débloquer trois recettes de produits finis. Dans 「Recherche」, appuyer sur 「Rechercher une fois」. Chaque nouvelle recette de produit fini compte.",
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
      newFarmGate: "Valeur totale produite insuffisante pour la cession. Continuer à produire. Ensuite, dans 「Vendre le manoir」, vérifier le gain et les réinitialisations, puis 「Confirmer」.",
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: "Valeur totale produite suffisante. Dans 「Vendre le manoir」, vérifier le gain et les réinitialisations, puis 「Confirmer」.",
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
      orderPlan: "Sur la commande acceptée, touche 「Plan commande」 puis 「Confirmer」. Les lignes s’en occupent.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Accepte un 「Défi」 dans Commandes. Une fois le stock prêt, touche 「Livrer」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Pour partir, produis 10 types de matières premières ou intermédiaires. Tu en as {count}.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Dans 「Expédition」, touche 「Chargement auto」, choisis une route et 「Partir」. Au retour, 「Récupérer les récompenses」.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Commerce fermé. Remplis les deux 「Conditions du commerce」 sous 「Acheter」.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Dans 「Acheter」, choisis un article puis 「Confirmer l’achat」, ou va dans 「Vendre」 et touche 「Confirmer la vente」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Continue à produire. 「Cours du marché」 s’ouvre à l’Entrepôt dès {value} de production sur ce cycle.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "À l’Entrepôt, ouvre 「Cours du marché」 et vends un article en stock sous 「Hausses」.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Dans 「Personnel」, choisis quelqu’un puis 「Offrir」. Choisis ton cadeau puis 「Confirmer」.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Un cadeau t’attend ! Ouvre sa fiche dans 「Personnel」 et touche 「Prendre le cadeau」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Offre un cadeau aujourd’hui. Tu en recevras un en retour demain.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Moins de 100 capsules temporelles. Essaie les cadeaux en retour, les caisses volantes ou certaines tâches.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "En production, touche 「Accélérer」 en bas des installations. Choisis la quantité et touche encore 「Accélérer」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Sur la Carte, touche les caisses qui passent en ballon pour les récupérer.",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: "Pour l’instant, on apprend la recette, on fera le pain ensuite. Dans 「Recherche」, fais 「Rechercher une fois」 pour apprendre 「Pain de campagne en sachet」.",
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: "Choisis une commande et fais 「Accepter」. Dès que tout est en stock, fais 「Livrer」.",
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: "Lance un lot de produits finis. Quand il sera en stock, reviens voir les commandes.",
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: "Prochaine commande dans {minutes} min. Tu peux t’occuper d’autre chose d’ici là.",
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: "Prochaine commande dans {minutes} min. {next}",
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: "Prochaine commande dans {minutes} min. En attendant, va à 「{place}」. {next}",
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: "Tout est en stock. Ouvre la commande et appuie sur 「Livrer」.",
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: "Tu as la commande. Il manque {left} u. de {item}. Reviens 「Livrer」 quand tu les as.",
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: "Il manque encore un peu pour débloquer 「{name}」.",
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: "À l’Entrepôt, fais 「Vendre」 puis 「Confirmer」. Tu peux aussi réunir le stock et livrer une commande acceptée.",
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: "Commence par débloquer la canne à sucre. Dans 「Recherche」, fais 「Rechercher une fois」.",
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: "Tu peux seulement semer du blé. Débloque 「Canne à sucre」 avec 「Rechercher une fois」 dans Recherche, puis reviens dans Champs, fais 「Changer de culture」 et choisis-la.",
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: "Garde des matières pour la suite. Ouvre la fiche d’un article, choisis 「Stock minimum」, saisis une quantité supérieure à zéro et fais 「Enregistrer」.",
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: "Il faut débloquer trois recettes de produits finis au total. Dans 「Recherche」, fais plusieurs fois 「Rechercher une fois」. Chaque nouvelle recette compte.",
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: "Débloque encore une recette de produit fini.",
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: "Il faut vingt articles débloqués au Catalogue. Dans Recherche, fais 「Rechercher une fois」. Chaque nouvel article est ajouté.",
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: "{branch} : aucune variété pour le moment.",
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: "{branch} : aucune recette de préparation pour le moment.",
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: "Il manque une recette de produit à sources multiples.",
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: "Pas encore de {what}, 「{purchase}」 devra attendre.",
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: "Continue à produire pour atteindre le seuil de cession. Ensuite, ouvre 「Vendre le manoir」, regarde le gain et les réinitialisations, puis fais 「Confirmer」.",
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: "La valeur produite suffit. Regarde le gain prévu et les réinitialisations, puis fais 「Vendre le manoir」 et 「Confirmer」.",
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: "Pour céder le manoir, termine le parcours d’initiation dans 「Tâches」.",
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: "Fais une amélioration. Dans 「Améliorations」, choisis un élément sous le niveau maximal, puis fais 「Confirmer」 si tu as assez de points de recherche avancés.",
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: "Cette fois, améliore 「Durée hors ligne」. Choisis-le dans 「Améliorations」, puis fais 「Confirmer」 si tu as assez de points de recherche avancés.",
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: "Pour obtenir des points de recherche avancés, fais 「Vendre le manoir」. Ensuite, choisis un élément dans 「Améliorations」 et fais 「Confirmer」.",
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: "Pour obtenir des points de recherche avancés, fais 「Vendre le manoir」. Ensuite, dans 「Améliorations」, choisis 「Durée hors ligne」 et fais 「Confirmer」.",
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Sur une commande acceptée, choisis 「Plan commande」 puis 「Confirmer」 pour lui réserver des lignes.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Prends un 「Défi」 dès qu’il apparaît. Stock prêt ? Touche 「Livrer」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Il te faut 10 types de matières premières ou intermédiaires. Tu en es à {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Dans 「Expédition」, fais 「Chargement auto」, choisis la route et 「Partir」. Au retour, 「Récupérer les récompenses」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Pas de commerce sans les deux 「Conditions du commerce」 sous 「Acheter」.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Fais affaire avec le Marchand : 「Confirmer l’achat」 ou 「Confirmer la vente」.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Produis pour atteindre {value} sur ce cycle et ouvrir 「Cours du marché」 à l’Entrepôt.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Entrepôt, 「Cours du marché」, puis 「Hausses」. Vends un article en stock.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Dans 「Personnel」, choisis une personne, 「Offrir」, un objet puis 「Confirmer」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Cadeau reçu ! Dans 「Personnel」, ouvre sa fiche puis 「Prendre le cadeau」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Offre aujourd’hui, reçois demain.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Moins de 100 capsules ? Pense aux cadeaux en retour et aux caisses volantes.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "La ligne tourne ? En bas, touche 「Accélérer」. Choisis combien puis 「Accélérer」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Une caisse en ballon sur la Carte ? Touche-la pour la prendre.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: "Débloque seulement la recette de 「Pain de campagne en sachet」. La production viendra ensuite. Dans 「Recherche」, fais 「Rechercher une fois」.",
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: "Choisis une commande et fais 「Accepter」. Note la quantité et, dès que le stock suffit, fais 「Livrer」.",
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: "Attends la mise en stock d’un lot de produits finis avant de revenir aux commandes.",
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: "Encore {minutes} min avant la prochaine commande. Attends son arrivée pour l’accepter.",
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: "Encore {minutes} min avant la prochaine commande. {next}",
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: "Encore {minutes} min avant la prochaine commande. Va d’abord à 「{place}」. {next}",
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: "Une commande est prête. Appuie sur 「Livrer」.",
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: "Il manque {left} u. de {item} pour la commande acceptée. Réunis-les et appuie sur 「Livrer」.",
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: "「{name}」 ne peut pas encore être débloqué.",
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: "Vends une unité. Fais 「Confirmer」 à l’Entrepôt ou 「Livrer」 dans Commandes.",
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: "Il faut débloquer 「Canne à sucre」. Dans 「Recherche」, fais 「Rechercher une fois」.",
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: "Seul le blé est disponible. Débloque 「Canne à sucre」 avec 「Rechercher une fois」 dans Recherche. Reviens dans Champs, fais 「Changer de culture」 et choisis-la. Deux étapes.",
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: "La quantité enregistrée doit dépasser zéro. Ouvre la fiche d’un article, choisis 「Stock minimum」, saisis la quantité et fais 「Enregistrer」.",
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: "Seul le déblocage compte. Il faut trois recettes de produits finis. Dans 「Recherche」, fais 「Rechercher une fois」. Seules les nouvelles recettes comptent.",
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: "Débloque d’autres recettes de produits finis.",
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: "Le Catalogue compte les articles débloqués. Il en faut vingt. Dans Recherche, fais 「Rechercher une fois」. Chaque nouvel article compte.",
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: "{branch} : aucune variété débloquée.",
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: "{branch} : aucune recette de préparation.",
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: "Aucune recette de produit à sources multiples.",
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: "Sans {what}, pas de 「{purchase}」 pour l’instant.",
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: "Continue à produire pour atteindre le seuil de cession. Ouvre 「Vendre le manoir」, vérifie le gain et les réinitialisations, puis fais 「Confirmer」.",
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: "Valeur totale produite suffisante. Vérifie le gain prévu et les réinitialisations, puis fais 「Vendre le manoir」 et 「Confirmer」.",
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: "La cession exige de terminer le parcours d’initiation dans 「Tâches」.",
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: "Il faut gagner un niveau d’amélioration. Dans 「Améliorations」, choisis un élément sous le niveau maximal. Si tu as assez de points de recherche avancés, fais 「Confirmer」.",
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: "Il faut améliorer 「Durée hors ligne」. Sélectionne-le dans 「Améliorations」 et fais 「Confirmer」 si tu as assez de points de recherche avancés.",
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: "Les points de recherche avancés viennent uniquement de 「Vendre le manoir」. Ensuite, choisis un élément dans 「Améliorations」 et fais 「Confirmer」.",
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: "Les points de recherche avancés viennent uniquement de 「Vendre le manoir」. Ensuite, dans 「Améliorations」, choisis 「Durée hors ligne」 et fais 「Confirmer」.",
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: "Envie de voir la recette du pain ? Appuie sur 「Rechercher une fois」 pour apprendre 「Pain de campagne en sachet」 !",
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: "Au tour de la canne à sucre ! Appuie sur 「Rechercher une fois」, et c’est débloqué.",
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: "Plus de recettes, plus de produits ! Fais plusieurs fois 「Rechercher une fois」. Chaque nouvelle recette compte, il en faut trois.",
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: "Qu’est-ce que ça donnerait avec une amélioration ? Dans 「Améliorations」, choisis un élément sous le niveau maximal. Si tes points de recherche avancés suffisent, fais 「Confirmer」 !",
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: "Et si le manoir tournait plus longtemps hors ligne ? Dans 「Améliorations」, choisis 「Durée hors ligne」. Si tes points de recherche avancés suffisent, fais 「Confirmer」.",
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: "On ne peut pas encore débloquer 「{name}」. Qu’est-ce qui manque ?",
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: "Débloquons une autre recette de produit fini !",
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "{branch} : les variétés se cachent dans la recherche !",
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: "{branch} : envie de voir la recette de préparation ?",
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: "Qu’est-ce qu’on pourrait fabriquer en mêlant plusieurs sources ?",
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Sans {what}, pas question de 「{purchase}」 !",
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: "Comment avoir des points de recherche avancés ? Avec 「Vendre le manoir」 ! Ensuite, dans 「Améliorations」, fais 「Confirmer」.",
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: "Tu veux produire plus longtemps hors ligne ? 「Vendre le manoir」 donne des points de recherche avancés. Puis choisis 「Durée hors ligne」 et fais 「Confirmer」.",
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: "C’est débloqué ! Retourne à 「{place}」, programme la production et regarde ce que ça donne !",
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: "La variété est débloquée ! Retourne à 「{place}」, appuie sur 「{purchase}」 et c’est parti !",
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: "Seul le déblocage compte pour cette étape. Appuie sur 「Rechercher une fois」 et 「Pain de campagne en sachet」 sera débloqué.",
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: "Il faut 「Canne à sucre」. Appuie sur 「Rechercher une fois」 pour la débloquer.",
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: "On compte les recettes de produits finis débloquées, jusqu’à trois. Fais 「Rechercher une fois」. Seules les nouvelles comptent.",
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: "Seuls les points de recherche avancés sont acceptés. Dans 「Améliorations」, choisis un élément sous le niveau maximal, puis fais 「Confirmer」.",
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: "Pour prolonger la production hors ligne, choisis 「Durée hors ligne」 dans 「Améliorations」. … Si tes points de recherche avancés suffisent, fais 「Confirmer」.",
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: "「{name}」 ne peut pas encore être débloqué.",
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: "Il faut atteindre trois recettes de produits finis.",
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "{branch} : les variétés se débloquent par la recherche.",
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: "{branch} : il manque encore une recette de préparation.",
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: "Aucune recette de produit à sources multiples pour l’instant.",
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Sans {what}, 「{purchase}」 n’est pas encore possible.",
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: "Seul 「Vendre le manoir」 donne des points de recherche avancés. Ensuite, dans 「Améliorations」, fais 「Confirmer」.",
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: "Seul 「Vendre le manoir」 donne des points de recherche avancés. Ensuite, dans 「Améliorations」, choisis 「Durée hors ligne」 et fais 「Confirmer」.",
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: "C’est débloqué. Retourne à 「{place}」 pour programmer la production.",
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: "La variété est déjà débloquée. Retourne à 「{place}」 et appuie sur 「{purchase}」.",
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: "Choisis la quantité à vendre ici, puis fais 「Confirmer」. Si tu as une commande acceptée, réunis le stock et fais 「Livrer」, ça compte aussi.",
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: "Ouvre la fiche d’un article et choisis 「Stock minimum」. Saisis une quantité supérieure à zéro et fais 「Enregistrer」. À toi de fixer la quantité.",
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: "S’il manque de l’or, choisis du stock à 「Vendre」. Quand le solde suffit, reviens à 「{place}」 et appuie sur 「{button}」.",
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: "J’ai vérifié les comptes. Tu as assez d’or. Retourne à 「{place}」 et appuie sur 「{button}」.",
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: "Euh… À l’Entrepôt, fais 「Vendre」, choisis la quantité, puis fais 「Confirmer」. Réunir le stock d’une commande et faire 「Livrer」… ça marche aussi.",
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: "J’aimerais garder de quoi préparer les prochains lots. Ouvre la fiche d’un article, choisis 「Stock minimum」, saisis une quantité supérieure à zéro… puis fais 「Enregistrer」.",
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: "Euh… Il manque quelques pièces d’or. Choisis des articles à 「Vendre」… Quand le solde suffit, reviens à 「{place}」 et appuie sur 「{button}」.",
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: "Le solde… est suffisant. Retourne à 「{place}」 et appuie sur 「{button}」.",
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: "Il faut vingt articles débloqués au Catalogue. Dans Recherche, fais 「Rechercher une fois」. Chaque nouvel article est ajouté.",
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: "Il manque un peu de valeur produite pour céder le manoir. Continue à produire, puis ouvre 「Vendre le manoir」, vérifie le gain et les réinitialisations, et fais 「Confirmer」.",
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: "La cession est possible. Vérifie le gain prévu et les réinitialisations, puis fais 「Vendre le manoir」 et 「Confirmer」.",
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: "Pour céder le manoir, termine d’abord le parcours d’initiation dans 「Tâches」.",
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: "Il manque combien d’articles au Catalogue ? Dans Recherche, fais 「Rechercher une fois」. Chaque nouvel article compte, il en faut vingt.",
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: "Déjà envie de céder le manoir ? Continue à produire pour atteindre le seuil. Ensuite, ouvre 「Vendre le manoir」, regarde le gain, puis fais 「Confirmer」.",
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: "Tu as un plan pour la prochaine partie ? Regarde le gain prévu et les réinitialisations. Quand tu as décidé, fais 「Vendre le manoir」, puis 「Confirmer」.",
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: "Déjà envie de céder le manoir ? Termine d’abord le parcours d’initiation dans 「Tâches」, et on en reparle.",
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: "Qu’est-ce que tu me regardes ? Regarde les commandes. Fais 「Accepter」 si ça t’intéresse, puis 「Livrer」 quand tout est en stock.",
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: "À attendre au comptoir, rien ne pousse. Fabrique un lot de produits finis et reviens quand il sera en stock.",
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: "Prochaine commande dans {minutes} min. … Tu n’en as pas marre de rester debout ? Assieds-toi donc.",
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: "Prochaine commande dans {minutes} min. Ne reste pas planté là. {next}",
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: "Prochaine commande dans {minutes} min. Ne reste pas planté là, va à 「{place}」. {next}",
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: "J’ai gardé ta commande. Il manque {left} u. de {item}. Ne te trompe pas en comptant, cette fois.",
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: "J’ai compté pour toi. Tout y est. Qu’est-ce que tu attends ? Appuie sur 「Livrer」.",
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: "Vérifie la quantité, puis fais 「Accepter」 si tu veux la commande et 「Livrer」 quand tout est en stock.",
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: "Envie d’essayer autre chose que le blé ? Débloque 「Canne à sucre」 avec 「Rechercher une fois」 dans Recherche. Retourne à Champs, fais 「Changer de culture」 et choisis-la.",
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: "Pour changer, il faut d’autres graines. Débloque 「Canne à sucre」 avec 「Rechercher une fois」 dans Recherche, puis retourne à Champs, fais 「Changer de culture」 et choisis-la.",
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Débloque d’abord une variété à élever !",
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Pas encore de petites bêtes à élever, l’enclos attendra !",
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Il reste à étudier une variété.",
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Pas encore de race à élever, l’enclos peut attendre.",
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Débloque d’abord une espèce de poisson, après je prends le relais !",
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Pas de poissons à élever, le bassin attendra !",
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "À attendre sans poisson, tu ne pêcheras rien.",
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Sans poissons, un bassin, c’est juste de l’eau.",
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "… Débloque d’abord un minerai.",
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "… Pas de minerai. La mine, pas encore.",
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Étudie d’abord un minerai, puis lance l’extraction.",
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Aucun minerai pour l’instant, impossible d’acheter une mine.",
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: "{branch} : il manque une recette de préparation." },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: "{branch} : apprends d’abord la recette de préparation." },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: "Pour fabriquer un produit à sources multiples, il faut sa recette." },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: "Pour les produits à sources multiples, commence par apprendre la recette." },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: "Action à effectuer dans 「{place}」. {text}",
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: "Va d’abord à 「{place}」. {text}",
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: "Ça se fait dans 「{place}」. {text}",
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
      female: "Ces postes sont au bon niveau. Passe à l’autre type, puis 「Améliorer」 et 「Confirmer」.",
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "Ces postes sont au bon niveau. Sur un poste de l’autre type, fais 「Améliorer」, vérifie le prix, puis fais 「Confirmer」.",
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "Niveau atteint en Préparation. Passe à l’autre type et fais 「Améliorer」, puis 「Confirmer」.",
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "Niveau atteint côté Préparation. Sur un poste de l’autre type, fais 「Améliorer」, regarde le prix, puis fais 「Confirmer」.",
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "Niveau atteint côté Fabrication. Passe à l’autre type. 「Améliorer」, vérifie le prix, puis 「Confirmer」.",
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "Niveau atteint en Fabrication. À l’autre type de poste maintenant. Fais 「Améliorer」, puis 「Confirmer」.",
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
      quality: "Tu as assez de points de recherche ordinaires ! Qu’est-ce qui va sortir ? Appuie sur 「Rechercher une fois」 !",
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: "Pressé ? 「Tout rechercher」.",
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: "「{name}」 peut gagner un niveau dans 「Améliorations」 ! Regarde l’effet, puis fais 「Confirmer」 si ça te tente !",
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: "Tu as assez de points de recherche ordinaires pour une recherche. Appuie sur 「Rechercher une fois」.",
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: "Tous tes points : 「Tout rechercher」.",
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: "「{name}」 est améliorable dans 「Améliorations」. Vérifie l’effet et le coût, puis fais 「Confirmer」.",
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
      achievements: "Tout ton parcours est ici. Tu vois déjà ton prochain but ?",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: "Tu peux voir l’affinité et le souhait du jour de chacun, offrir un cadeau ou changer de personnage. Apprends à les connaître à ton rythme.",
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: "Tu vois ici l’état de la production, la valeur du stock et les recettes cumulées. Tu sauras vite où donner un coup de main.",
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: "La date et la valeur produite à chaque vente du manoir sont consignées ici.",
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: "Tu peux consulter les matières, la source et les usages de chaque article. Ouvre aussi les entrées manquantes pour voir les prérequis.",
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: "Avant de vendre, regarde le gain prévu en points de recherche avancés et les conditions de départ. Prends le temps d’y réfléchir.",
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: "Le son et les sauvegardes sont ici. Règle tout à ton goût.",
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Voilà ton palmarès. Il en manque ? Choisis ton prochain défi.",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: "Qui veux-tu rencontrer d’abord ? Regarde l’affinité et le souhait du jour. Tu peux offrir un cadeau ou changer de personnage ici.",
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: "L’état de la production, la valeur du stock et les recettes cumulées sont là. Alors, où faut-il mettre les bouchées doubles ?",
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: "On ressort les livres de comptes ? La date et la valeur produite à chaque vente du manoir sont là. Voyons comment on s’en est sortis.",
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: "Une idée de produit ? Regarde ici les matières, la source et les usages. Ouvre les entrées manquantes pour voir les prérequis.",
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: "Déjà des idées pour la suite ? Consulte le gain en points de recherche avancés et les conditions de départ. Parlons-en avant de décider.",
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: "Règle le son ici. Tu peux aussi importer ou exporter tes sauvegardes.",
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
      female: "{slot} est encore vide. Appuie sur 「{button}」, choisis une culture et regarde-la pousser.",
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "{slot} est vide. Ne laisse pas la terre en friche. Appuie sur 「{button}」 et choisis des graines.",
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "Il n’y a pas d’animal dans {slot} ! Appuie sur 「{button}」 et choisis ta bête préférée !",
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "{slot} est vide. Il y a de la place pour d’autres bêtes. Appuie sur 「{button}」 et choisis une variété.",
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "{slot} est encore vide. Je vais m’en occuper aussi ! Appuie sur 「{button}」 et choisis un poisson.",
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "{slot} est prêt, mais les poissons manquent à l’appel. Appuie sur 「{button}」 et choisis un poisson.",
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "{slot}… sans affectation. Appuie sur 「{button}」 et choisis un minerai.",
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "Aucune extraction prévue pour {slot}. Appuie sur 「{button}」 et choisis un minerai pour démarrer.",
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: "Sélectionner 「{purchase}」. Vérifier le prix et appuyer sur 「Confirmer l’achat」.",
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
      pending: "Nouvelle commande en attente. Vérifier la quantité et la récompense, puis appuyer sur 「Accepter」.",
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: "Aucune commande en cours. Les nouvelles commandes s’afficheront ici.",
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: "La suite, c’est 「{name}」. Termine cette tâche avant de passer aux suivantes." },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: "Tâche suivante : 「{name}」. Vérifie les conditions avant de commencer." },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: "Pour céder le manoir, consulte d’abord le gain prévu en points de recherche avancés dans 「Vendre le manoir」. Prépare la suite avant de décider." },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: "Envie de repartir ? Regarde le gain prévu en points de recherche avancés dans 「Vendre le manoir」. Fais-moi signe avant de décider." },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Cet enclos est libre ! Appuie sur 「Lancer l’élevage」 et va choisir une petite bête !",
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Ajoute un enclos ! 「Acheter un enclos」 → 「Confirmer l’achat」. Ensuite, place aux petites bêtes !",
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Pas encore de petites bêtes à élever ! Fais quelques recherches dans Recherche, tu pourrais débloquer des races animales !",
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Cet enclos est libre. Appuie sur 「Lancer l’élevage」 et choisis le bon animal.",
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Il faut un enclos pour accueillir les bêtes. 「Acheter un enclos」, puis 「Confirmer l’achat」 si le prix te va.",
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Pas encore de race à élever. Fais quelques recherches dans Recherche, tu pourrais débloquer des races animales.",
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Ce champ attend ses graines. Appuie sur 「Semer」, choisis une culture et regarde-la pousser.",
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Commençons par un champ. 「Acheter un champ」, vérifie le prix, puis 「Confirmer l’achat」.",
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Ne laisse pas ce champ vide. Appuie sur 「Semer」 et choisis quoi mettre en terre. Sans graines, pas de récolte.",
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Sans champ, où semer les graines ? 「Acheter un champ」, vérifie le prix, puis 「Confirmer l’achat」.",
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "… Mine vide. Appuie sur 「Extraire」 et choisis un minerai.",
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "… Il faut une mine. 「Acheter une mine」, puis 「Confirmer l’achat」.",
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "… Pas de minerai. Recherche, plusieurs fois. Peut-être un déblocage.",
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "La mine est prête. Il manque le type de minerai. Appuie sur 「Extraire」 et fais ton choix.",
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Il faut une mine pour extraire. 「Acheter une mine」, vérifie le prix, puis 「Confirmer l’achat」.",
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Aucun minerai, la mine ne peut pas encore être achetée. Fais quelques recherches dans Recherche, tu pourrais débloquer des minerais.",
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Ce bassin, je m’en charge ! Appuie sur 「Lancer l’élevage」 et choisis un poisson.",
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Pour les poissons, il faut un bassin ! 「Acheter un bassin」, puis 「Confirmer l’achat」 !",
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Pas de poissons à élever ! Fais quelques recherches dans Recherche, tu pourrais en débloquer. Ensuite, je m’en occupe !",
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Le bassin est prêt. Les poissons manquent à l’appel. Appuie sur 「Lancer l’élevage」 et choisis-en un.",
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Il faut un bassin pour les poissons. 「Acheter un bassin」, puis 「Confirmer l’achat」 si le prix te plaît.",
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Sans poissons, un bassin, c’est juste de l’eau. Fais quelques recherches dans Recherche, tu pourrais en débloquer.",
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」. Appuie sur 「Voir la source」. Le lot démarre quand tout est là.",
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Poste libre. Appuie sur 「Choisir la recette」 et choisis quoi préparer.",
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」. Appuie sur 「Voir la source」. Le lot se lancera tout seul quand les matières seront là.",
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Commençons par une recette. Appuie sur 「Choisir la recette」, puis suis les étapes.",
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」. Appuie sur 「Voir la source」. Le lot démarre quand tout est là.",
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Poste de fabrication libre. Appuie sur 「Choisir la recette」, puis réunis les matières.",
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」 pour la recette. Appuie sur 「Voir la source」. Le lot démarre quand tout est là.",
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Tu veux apprendre à faire quoi ? Appuie sur 「Choisir la recette」 et je te montre.",
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: "「{name}」 a baissé aujourd’hui. Pour écouler le stock, appuie sur 「Vendre」 et regarde la quantité et le montant.",
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: "「{name}」 a monté aujourd’hui. Appuie sur 「Vendre」 si tu veux écouler du stock. La quantité, c’est toi qui vois.",
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: "Euh… Le prix de 「{name}」 a un peu baissé. Pour vendre, appuie sur 「Vendre」 et regarde la quantité et le prix.",
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: "Le prix de 「{name}」 a monté… Je viens de vérifier. Appuie sur 「Vendre」 si tu veux en profiter.",
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: "Tu as assez de points de recherche ordinaires ! Dans 「Recherche」, fais 「Rechercher une fois」, une nouvelle recette peut sortir !" },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: "Assez de points de recherche ordinaires. Dans 「Recherche」, fais 「Rechercher une fois」." },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "On ne peut pas encore commercer. Regarde ce qui manque dans 「Conditions du commerce」. Reviens après, on fera de bonnes affaires !",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "La caravane n’est pas encore prête. Regarde ce qui manque dans 「Conditions d’expédition」, et on part !",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Pas encore de commerce. Plus bas, regarde 「Conditions du commerce」. Remplis-les et reviens me voir.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "La caravane n’est pas prête. Plus bas, regarde 「Conditions d’expédition」. Remplis-les et on partira.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "J’ai tout compté pour ta commande. Il y a le compte. Qu’est-ce que tu attends ? Appuie sur 「Livrer」.",
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: "Voilà une nouvelle commande. Regarde la quantité et fais 「Accepter」 si tu la veux. Arrête de me fixer.",
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Aucune commande pour l’instant. Ne reste pas planté au comptoir. Quand il y en aura, tu la verras ici.",
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Tout est en stock pour cette commande. Appuie sur 「Livrer」 pour tenir ton engagement.",
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: "Quelqu’un attend ta réponse. Regarde la quantité et la récompense, puis fais 「Accepter」 si la commande te convient.",
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Personne n’a passé commande pour l’instant. Quand il y en aura, elle s’affichera ici. Reviens à ce moment-là.",
      },
    },
  },
};
