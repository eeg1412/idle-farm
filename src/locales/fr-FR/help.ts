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
        buy: "Il nous faut d’abord un endroit pour produire ! Touche 「{purchase}」, et si le prix te va, 「Confirmer l’achat」.",
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Allez, on en bâtit une autre ! Touche 「{purchase}」, puis 「Confirmer l’achat」 si le prix te convient.",
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: "On ajoute {what} ! Touche 「{purchase}」, et si le prix est bon, 「Confirmer l’achat」.",
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque un peu d’or, t’inquiète ! Va 「Vendre」 quelques articles à l’Entrepôt, puis reviens pour 「{purchase}」.",
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas encore assez d’or pour améliorer, pas de panique ! Va 「Vendre」 un peu à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Tiens, {slot} est parfait pour ça ! Touche 「{button}」 et choisis 「{name}」.",
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué. Passe en Recherche faire 「Rechercher une fois」, et reviens dès que tu l’as !",
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 tourne déjà ! Dès la fin du chrono, ça entre en stock et ça compte pour ta tâche.",
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est bien calé : dès que les matières arrivent, tout démarre et se range tout seul, t’inquiète !",
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur {slot}. Touche 「Voir la source」 pour compléter : 「{name}」 démarre dès que tout est là !",
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque 「{item}」 sur {slot}. Touche 「Voir la source」 pour compléter, et ce lot démarrera tout seul !",
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut monter {place} au niv. {target} ! Coche ta cible dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Oh, tu peux améliorer côté {place} ! Ouvre 「Gestion en lot」, fais 「Tout sélectionner」, 「Améliorer」 puis 「Confirmer」.",
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Bon, il nous faut d’abord un emplacement. Touche 「{purchase}」, vérifie bien le prix, puis 「Confirmer l’achat」.",
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Ajoutons-en une autre. Touche 「{purchase}」, et si le tarif te convient, fais 「Confirmer l’achat」.",
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: "On va ajouter {what}. Touche 「{purchase}」, vérifie le tarif, puis 「Confirmer l’achat」.",
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque un peu d’or pour cet achat. Passe d’abord 「Vendre」 du stock à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Le budget ne suffit pas encore pour améliorer. Va 「Vendre」 un peu à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Mettre 「{name}」 sur {slot}, ce sera bien net. Touche 「{button}」 pour le sélectionner.",
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Au fait, 「{name}」 n’est pas encore débloqué. Va faire 「Rechercher une fois」 en Recherche, puis reviens le lancer.",
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est déjà en cours. Comme la tâche compte à l’entrée en stock, laisse juste finir le chrono.",
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est bien programmé. Dès que les matières arrivent, tout se lance et se range sans rien faire.",
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur {slot}. Touche 「Voir la source」 pour y remédier, et 「{name}」 partira aussitôt.",
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque 「{item}」 sur {slot}. Touche 「Voir la source」 pour compléter, et ce lot démarrera de lui-même.",
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il nous faut monter {place} au niv. {target}. Sélectionne ta cible dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Côté {place}, tu peux améliorer ! Ouvre 「Gestion en lot」, 「Tout sélectionner」, puis 「Améliorer」 et 「Confirmer」 d’un coup.",
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Avec un champ de plus, on verra pousser encore plus de belles pousses. Touche 「{purchase}」, regarde le prix, puis 「Confirmer l’achat」.",
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque encore un peu d’or pour ce champ. Va 「Vendre」 un peu à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or pour améliorer. Passe 「Vendre」 quelques articles à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Regarde, la terre attend dans {slot}. Touche 「{button}」 pour y semer 「{name}」.",
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore les graines de 「{name}」. Passe faire 「Rechercher une fois」 en Recherche, elles tomberont peut-être !",
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 pousse tout doucement. À la fin du chrono, la récolte rentre toute seule à l’entrepôt.",
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est bien choisi. Dès que tout est prêt, ça pousse et ça se récolte tout seul.",
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il nous faut un champ de niv. {target}. Choisis-le dans 「Gestion en lot」, puis touche 「Améliorer」 et 「Confirmer」.",
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Des champs peuvent monter de niveau pour mieux donner ! Dans 「Gestion en lot」, fais 「Tout sélectionner」, 「Améliorer」 puis 「Confirmer」.",
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Allez, ajoute un champ ! Touche 「{purchase}」, regarde bien le prix avant 「Confirmer l’achat」 — on jette pas l’or par la fenêtre.",
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Pas la peine de forcer si t’as pas l’or ! Va 「Vendre」 un peu à l’Entrepôt, puis reviens toucher 「{purchase}」.",
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Si t’as pas de quoi améliorer, va d’abord 「Vendre」 à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」.",
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Laisser {slot} vide, franchement, quel gâchis ! Touche 「{button}」 et sème vite 「{name}」.",
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas les graines de 「{name}」 sous la main. Va faire 「Rechercher une fois」 en Recherche, tu sèmeras après.",
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en train de pousser, touche pas ! À la fin du chrono, la récolte file direct en stock.",
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est calé. Ça démarre et ça rentre tout seul en stock — bien pratique, hein !",
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut un champ au niv. {target}. Choisis-en un dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」, et c’est bon.",
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Tes champs peuvent monter de niveau, ça va mieux rendre ! 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 et 「Confirmer」.",
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Ajoutons vite un enclos ! Touche 「{purchase}」 puis 「Confirmer l’achat」, et on pourra choisir nos petites bêtes !",
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Bâtissons un autre enclos pour accueillir plein de petites bêtes ! Touche 「{purchase}」 puis 「Confirmer l’achat」 !",
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Oh mince, il manque encore un peu d’or ! File 「Vendre」 du stock à l’Entrepôt, et reviens vite sur 「{purchase}」 !",
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Oh, il manque un peu d’or pour améliorer ! Va 「Vendre」 un peu à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」 !",
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Oh, {slot} est tout vide ! Touche 「{button}」 pour y installer 「{name}」 !",
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Tu veux élever 「{name}」 ? File en Recherche appuyer sur 「Rechercher une fois」 pour voir si tu le débloques !",
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "Hé hé, 「{name}」 mange de bon cœur ! Dès la fin du chrono, tout rentre tout seul en stock !",
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est tout prévu ! Dès que tout est prêt, ça démarre et ça entre en stock tout seul !",
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut un enclos de niv. {target} ! Coche-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」 !",
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Ouais, on peut améliorer les enclos ! 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 et 「Confirmer」, et tout monte d’un coup !",
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Bah, faut d’abord bâtir un enclos pour loger les bêtes. Touche 「{purchase}」, et si le prix te va, 「Confirmer l’achat」.",
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Bâtissons un autre enclos, elles seront bien plus à l’aise. Touche 「{purchase}」, puis 「Confirmer l’achat」.",
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque un petit peu d’or, pas de presse. Va 「Vendre」 du stock à l’Entrepôt, et reviens sur 「{purchase}」.",
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or pour améliorer, rien ne presse. Va 「Vendre」 à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Tant que {slot} est vide, on pourrait y mettre 「{name}」. Touche 「{button}」 pour le choisir, va.",
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué. Passe faire 「Rechercher une fois」 en Recherche, on l’élèvera après.",
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 grandit tranquillou. Laisse finir le chrono, les produits entreront tout seuls en stock.",
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est calé. Ça démarre et ça rentre en stock tout seul, c’est reposant hein !",
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il nous faut un enclos au niv. {target}. Sélectionne-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Quand tu as un moment, on peut améliorer les enclos : 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 et 「Confirmer」.",
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Hé, achète le bassin et compte sur moi pour les poissons ! Touche 「{purchase}」 puis 「Confirmer l’achat」 !",
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Un bassin de plus ? Je vais le faire tourner à fond aussi ! Touche 「{purchase}」 puis 「Confirmer l’achat」 !",
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ? Allez, va 「Vendre」 un lot à l’Entrepôt et reviens vite sur 「{purchase}」 !",
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas assez d’or pour améliorer ? Va 「Vendre」 un lot à l’Entrepôt, puis reviens vite sur 「Gestion en lot」 !",
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Allez, on met 「{name}」 dans {slot} ! Touche vite 「{button}」 et c’est parti !",
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 est encore verrouillé. Va faire 「Rechercher une fois」 en Recherche, dès que tu l’as je gère !",
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 pousse à vue d’œil, je garde un œil dessus ! À la fin du chrono, il entre direct en stock.",
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est prêt à partir ! Dès que tout est là, ça fonce et ça entre tout seul en stock.",
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "En route pour un bassin de niv. {target} ! Coche-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」 !",
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Ha, on peut booster les bassins ! 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 et 「Confirmer」 — on fonce !",
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Sans bassin, les poissons risquent d’être à sec, hein ! Touche 「{purchase}」, et si le prix te plaît, 「Confirmer l’achat」.",
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Ils commencent à être à l’étroit dans un seul bassin. Touche 「{purchase}」, puis 「Confirmer l’achat」.",
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Dis donc, ta bourse est moins profonde que le bassin ! Va 「Vendre」 un peu à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Ta bourse est un peu juste pour améliorer, hein. Va 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "On entendrait presque l’écho dans {slot} ! Mets-y 「{name}」 avec 「{button}」.",
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué, inutile de lancer ta ligne ! Va tenter 「Rechercher une fois」 en Recherche.",
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 pousse tranquillement — le presser le fera pas nager plus vite ! Il rentrera en stock à la fin du chrono.",
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est calé. Ça démarre et ça entre en stock tout seul, même pas besoin de sortir l’épuisette !",
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Cette fois, il nous faut un bassin de niv. {target}. Sélectionne-le dans 「Gestion en lot」, 「Améliorer」 puis 「Confirmer」.",
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Bonne nouvelle, les bassins peuvent monter ! 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 et 「Confirmer」, réglé !",
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "… Oui, il faut d’abord acheter une mine. Touche 「{purchase}」, puis 「Confirmer l’achat」.",
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "… On va ouvrir une autre mine. Touche 「{purchase}」, puis 「Confirmer l’achat」.",
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "On n’a pas encore assez d’or… Va 「Vendre」 un peu à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque encore un peu d’or… Va 「Vendre」 à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」.",
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "{slot} est encore libre. Touche 「{button}」 et choisis 「{name}」.",
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué… Va essayer 「Rechercher une fois」 en Recherche.",
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "On est en train d’extraire 「{name}」. À la fin du chrono, tout entrera seul en stock.",
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est bien prévu. Ça démarre dès que possible, et le stock se range tout seul.",
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il nous faut une mine de niv. {target}… Coche-la dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "On peut améliorer les mines maintenant… Ouvre 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 et 「Confirmer」.",
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Sans mine, impossible de descendre sous terre. Touche 「{purchase}」, vérifie le montant, puis 「Confirmer l’achat」.",
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: "Ouvrons une autre mine, sans précipitation. Touche 「{purchase}」, vérifie le prix, puis 「Confirmer l’achat」.",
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
        ready: "「{name}」 est calé. Dès que tout est prêt, ça se lance et se range tout seul, t’inquiète.",
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut une mine de niv. {target}. Sélectionne-la dans 「Gestion en lot」, fais 「Améliorer」, vérifie le prix puis 「Confirmer」.",
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Les mines peuvent monter de niveau ! 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」, vérifie le prix puis 「Confirmer」.",
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "On manque de postes ! Touche vite 「{purchase}」 puis 「Confirmer l’achat」, et on s’y met !",
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ! File 「Vendre」 un lot à l’Entrepôt, et reviens vite toucher 「{purchase}」 !",
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Manque d’or pour améliorer ! Va 「Vendre」 un lot à l’Entrepôt, puis reviens ouvrir 「Gestion en lot」 !",
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "「{name}」 ira super bien sur {slot} ! Touche 「{button}」 et choisis-le vite fait !",
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "「{name}」 n’est pas encore débloqué ! File en Recherche toucher 「Rechercher une fois」, on traîne pas !",
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 tourne déjà à plein régime ! À la fin du chrono, il file direct en stock.",
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Nickel, 「{name}」 est calé ! Dès que le stock est là, ça démarre et se range tout seul.",
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur {slot}, 「{name}」 est bloqué ! Touche 「Voir la source」 pour compléter, et ça repart direct !",
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque 「{item}」 sur {slot}, ce lot est coincé ! Touche 「Voir la source」 pour compléter, et on repart aussitôt !",
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "{slot} se tourne les pouces ! Touche vite 「Choisir la recette」 pour le mettre au boulot !",
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut monter {place} au niv. {target} ! Coche-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」 !",
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Côté {place}, on peut améliorer ! 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 et 「Confirmer」 — vite fait bien fait !",
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Pour lancer un lot de plus, il nous faut un autre poste. Touche 「{purchase}」, regarde le prix, puis 「Confirmer l’achat」.",
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque encore un peu d’or, t’inquiète. Va 「Vendre」 un peu à l’Entrepôt, puis reviens sur 「{purchase}」.",
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Il manque un peu d’or pour améliorer, pas de souci. Va 「Vendre」 à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Commençons par préparer 「{name}」 sur {slot}. Touche 「{button}」 et choisis-le tranquillement dans la liste.",
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore appris la recette de 「{name}」. Passe faire 「Rechercher une fois」 en Recherche, on y reviendra après.",
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en préparation, ça demande un petit moment. À la fin du chrono, il entre tout seul en stock.",
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est bien choisi. Dès que les matières arrivent, tout se lance et se range tout seul.",
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque encore 「{item}」 sur {slot}. Touche 「Voir la source」 pour voir où en trouver, et 「{name}」 démarre dès que tout est là.",
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: "Il manque encore 「{item}」 sur {slot}. Touche 「Voir la source」 pour compléter, et ce lot démarrera tout seul.",
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Qu’est-ce qu’on prépare sur {slot} ? Touche 「Choisir la recette」, puis on rassemblera les matières pas à pas.",
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "La tâche demande de passer {place} au niv. {target}. Sélectionne-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "On peut améliorer côté {place} pour produire plus par lot ! 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 puis 「Confirmer」.",
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Ajoutons un poste de fabrication. Touche 「{purchase}」, vérifie bien le prix, puis fais 「Confirmer l’achat」.",
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "Il manque encore un peu d’or. Va 「Vendre」 quelques articles à l’Entrepôt, puis reviens toucher 「{purchase}」.",
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas assez d’or pour améliorer. Passe 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Je viens de nettoyer le plan de {slot}, parfait pour 「{name}」 ! Touche 「{button}」 pour le choisir.",
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore la recette de 「{name}」. Passe faire 「Rechercher une fois」 en Recherche.",
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 est en cours — évite de le salir en y touchant ! À la fin du chrono, il entre seul en stock.",
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est bien fixé. Dès que les matières arrivent, tout démarre et se range proprement.",
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque encore 「{item}」 sur {slot}. Touche 「Voir la source」 pour compléter, et ça démarre dès que tout est là.",
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Le plan de {slot} est encore libre. Touche 「Choisir la recette」 pour décider quoi fabriquer.",
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut passer {place} au niv. {target}. Coche-le dans 「Gestion en lot」, fais 「Améliorer」, vérifie le prix puis 「Confirmer」.",
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Côté {place}, tu peux améliorer. 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」, regarde le prix puis 「Confirmer」.",
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: "Pour sortir un lot de plus, ajoute un poste de fabrication ! Touche 「{purchase}」, regarde le prix, puis 「Confirmer l’achat」.",
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: "À court d’or ? Bah, va 「Vendre」 un peu à l’Entrepôt, puis reviens toucher 「{purchase}」.",
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: "Pas assez d’or pour améliorer ? File 「Vendre」 du stock à l’Entrepôt, puis ouvre 「Gestion en lot」.",
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "「{name}」, je vais t’apprendre le métier ! Sur {slot}, touche 「{button}」 et trouve-le dans la liste.",
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Tu n’as pas encore la recette de 「{name}」. Passe faire 「Rechercher une fois」 en Recherche, on s’y met après.",
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: "「{name}」 n’est pas encore à point, patience ! À la fin du chrono, il entre tout seul en stock.",
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "「{name}」 est posé — du vrai savoir-faire ! Dès que le stock est là, ça tourne et ça se range tout seul.",
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur {slot}. Touche 「Voir la source」 pour le trouver, et dès qu’il arrive on attaque !",
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Quel tour de main tu veux apprendre ? {slot} attend, touche 「Choisir la recette」.",
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: "Il faut passer {place} au niv. {target}. Sélectionne-le dans 「Gestion en lot」, puis 「Améliorer」 et 「Confirmer」.",
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: "Hah, on peut améliorer côté {place} pour sortir encore plus de belles pièces ! 「Gestion en lot」, 「Tout sélectionner」, 「Améliorer」 et 「Confirmer」.",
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
      here: "Touche plusieurs fois 「Rechercher une fois」 ici, tu pourrais débloquer des {what} !",
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: "Fais plusieurs fois 「Rechercher une fois」, tu pourrais débloquer des {what}.",
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: "Passe faire quelques essais en Recherche, tu pourrais débloquer des {what}.",
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: "Tu manques encore de points ordinaires, va d’abord livrer des commandes !",
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: "Fais plusieurs fois 「Rechercher une fois」, avec un peu de chance des {what} vont tomber.",
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: "Enchaîne quelques 「Rechercher une fois」, tu pourrais débloquer des {what}.",
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: "Passe en Recherche faire quelques tirages, ça peut débloquer des {what}.",
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: "Il manque des points ordinaires : va livrer quelques commandes d’abord.",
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
      orderPlan: "Sur ta commande acceptée, touche 「Plan commande」 puis 「Confirmer」 : les lignes s’en occupent toutes seules !",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Dès qu’un 「Défi」 apparaît aux Commandes, accepte-le, et touche 「Livrer」 une fois le stock prêt !",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "L’expédition n’est pas encore ouverte : il faut 10 types de matières ou d’intermédiaires, tu en es déjà à {count} !",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Dans 「Expédition」, touche 「Chargement auto」, choisis une route et 「Partir」 — puis 「Récupérer les récompenses」 au retour !",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Le Marchand n’a pas encore ouvert son étal ! Regarde 「Conditions du commerce」 sous 「Acheter」, il faut remplir les deux.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Choisis un article sous 「Acheter」 puis 「Confirmer l’achat」, ou passe sur 「Vendre」 et 「Confirmer la vente」 !",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "「Cours du marché」 s’ouvrira à l’Entrepôt dès que tu atteindras {value} de production sur ce cycle — continue !",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Ouvre 「Cours du marché」 à l’Entrepôt, et vends un article en stock dans l’onglet 「Hausses」 !",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Va dans 「Personnel」, choisis quelqu’un, touche 「Offrir」, prends un cadeau et fais 「Confirmer」 !",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Quelqu’un t’a préparé un cadeau en retour ! Ouvre sa fiche dans 「Personnel」 et touche 「Prendre le cadeau」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Offre un cadeau aujourd’hui, et on te rendra la pareille dès demain ! Allez, fais le premier pas.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Tu as moins de 100 capsules temporelles ! Les cadeaux en retour, les caisses volantes et les tâches en donnent plein.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Pendant qu’une ligne tourne, touche 「Accélérer」 en bas, choisis la quantité puis retouche 「Accélérer」 !",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Des caisses en ballon passent de temps en temps sur la Carte : touche-les dès que tu les vois !",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: "On apprend juste la recette ici, on cuira après ! Dans 「Recherche」, fais 「Rechercher une fois」 pour 「Pain de campagne en sachet」.",
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: "Choisis une commande et touche 「Accepter」, puis reviens faire 「Livrer」 dès que tu as tout en stock !",
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: "Lance d’abord un lot de produits finis ! Reviens voir les commandes dès qu’il sera entré en stock.",
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: "La prochaine commande arrive dans {minutes} min. Tu peux t’occuper d’autre chose en attendant !",
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: "La prochaine commande arrive dans {minutes} min. {next}",
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: "La prochaine commande arrive dans {minutes} min — passe donc à 「{place}」 d’ici là ! {next}",
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: "Tout est prêt en stock ! Ouvre cette commande et touche 「Livrer」.",
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: "La commande est bien prise ! Il te manque encore {left} u. de {item} avant de pouvoir faire 「Livrer」.",
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: "Il te manque encore un petit quelque chose pour débloquer 「{name}」.",
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: "Passe à l’Entrepôt faire 「Vendre」 puis 「Confirmer」 — ou livre une commande complète avec 「Livrer」 !",
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: "On commence par débloquer la canne à sucre ! Dans 「Recherche」, touche simplement 「Rechercher une fois」.",
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: "On n’a que du blé pour l’instant. Débloque 「Canne à sucre」 avec 「Rechercher une fois」 en Recherche, puis fais 「Changer de culture」 aux Champs.",
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: "Ouvre la fiche d’un article, touche 「Stock minimum」, entre plus de 0 et fais 「Enregistrer」 pour garder des matières !",
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: "Il faut réunir 3 recettes de produits finis au total. Dans 「Recherche」, enchaîne 「Rechercher une fois」 !",
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: "Il nous faut encore une nouvelle recette de produit fini.",
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: "On vise 20 articles au Catalogue ! Fais 「Rechercher une fois」 en Recherche, chaque trouvaille s’y ajoute toute seule.",
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: "On n’a encore rien de débloqué côté {branch}.",
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: "On n’a pas encore de recette de préparation côté {branch}.",
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: "On n’a pas encore de recette multifilière sous la main.",
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: "Sans {what}, on ne peut pas encore faire 「{purchase}」 !",
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: "Il manque un peu de valeur produite, continue ! Ensuite, ouvre 「Vendre le manoir」, vérifie tout, puis 「Confirmer」.",
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: "Super, tu as atteint le seuil ! Vérifie les gains et réinitialisations, puis touche 「Vendre le manoir」 et 「Confirmer」.",
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: "Il faut d’abord boucler les tâches d’initiation avant de céder le manoir ! Finis ça tranquillement dans 「Tâches」.",
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: "Dans 「Améliorations」, choisis une amélioration pas encore au max, et dès que tu as assez de points avancés, 「Confirmer」 !",
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: "Cette fois, on améliore 「Durée hors ligne」 ! Sélectionne-le dans 「Améliorations」, puis 「Confirmer」.",
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: "Les points avancés viennent de 「Vendre le manoir」 ! Une fois gagnés, choisis un élément dans 「Améliorations」 et fais 「Confirmer」.",
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: "Pour avoir des points avancés, passe par 「Vendre le manoir」 ! Ensuite, dans 「Améliorations」, prends 「Durée hors ligne」 et 「Confirmer」.",
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Sur une commande acceptée, touche 「Plan commande」 puis 「Confirmer」 : tes lignes travailleront exprès pour elle.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Accepte un 「Défi」 dès qu’il se présente, puis touche 「Livrer」 une fois le stock réuni.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Pour ouvrir l’expédition, il faut produire 10 types de matières ou d’intermédiaires ; on en a déjà {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Dans 「Expédition」, fais 「Chargement auto」, choisis une route et 「Partir」, puis 「Récupérer les récompenses」 au retour.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Le commerce est encore fermé. Regarde 「Conditions du commerce」 sous 「Acheter」 : il faut remplir les deux.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Un seul échange avec le Marchand suffit : 「Confirmer l’achat」 ou 「Confirmer la vente」.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Il faut atteindre {value} de production sur ce cycle pour ouvrir 「Cours du marché」 à l’Entrepôt. Continuons !",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "À l’Entrepôt, ouvre 「Cours du marché」, regarde sous 「Hausses」 et vends un article que tu as en stock.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Dans 「Personnel」, choisis quelqu’un, touche 「Offrir」, sélectionne un objet puis fais 「Confirmer」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Un cadeau en retour est arrivé ! Passe dans 「Personnel」, ouvre la fiche et touche 「Prendre le cadeau」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Offre d’abord un cadeau aujourd’hui, et demain tu auras un cadeau en retour.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Il te manque encore de quoi arriver à 100 capsules ; les cadeaux en retour et les caisses volantes aident bien.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Quand une ligne tourne, touche 「Accélérer」 en bas, choisis la quantité, puis retouche 「Accélérer」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Des caisses sous ballon passent parfois sur la Carte : touche-les dès que tu en aperçois une.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: "On débloque juste la recette de 「Pain de campagne en sachet」, on fabriquera après. Dans 「Recherche」, fais 「Rechercher une fois」.",
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: "Touche 「Accepter」 sur une commande qui te convient, vérifie bien la quantité, puis fais 「Livrer」 dès que le stock suit.",
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: "Bon, il faut d’abord qu’un lot de produits finis entre en stock avant de regarder les commandes.",
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: "La prochaine commande arrive dans {minutes} min. On pourra l’accepter dès qu’elle sera là.",
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: "La prochaine commande arrive dans {minutes} min. {next}",
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: "La prochaine commande arrive dans {minutes} min. En attendant, passons à 「{place}」. {next}",
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: "Une commande est déjà prête ! Touche 「Livrer」 pour la boucler.",
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: "Il manque encore {left} u. de {item} pour la commande acceptée. Réunis-les puis touche 「Livrer」.",
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: "On ne peut pas encore débloquer 「{name}」 pour le moment.",
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: "Fais 「Confirmer」 sur une vente à l’Entrepôt, ou 「Livrer」 aux Commandes — une seule unité suffit.",
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: "Cette étape consiste à débloquer 「Canne à sucre」. Va faire 「Rechercher une fois」 dans 「Recherche」.",
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: "On n’a que le blé pour le moment. Débloque 「Canne à sucre」 avec 「Rechercher une fois」 en Recherche, puis reviens faire 「Changer de culture」 aux Champs.",
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: "Pense à enregistrer plus de 0. Ouvre la fiche d’un article, touche 「Stock minimum」, saisis la quantité puis 「Enregistrer」.",
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: "Il faut cumuler 3 recettes de produits finis. Fais 「Rechercher une fois」 dans 「Recherche」 : seules les nouvelles recettes comptent.",
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: "Il faut encore débloquer une recette de produit fini.",
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: "Le Catalogue suit tes articles débloqués, il en faut 20. Fais 「Rechercher une fois」 en Recherche, chaque nouveauté compte.",
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: "Aucune variété n’est encore débloquée côté {branch}.",
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: "Il manque encore une recette de préparation côté {branch}.",
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: "Nous n’avons pas encore de recette multifilière.",
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: "Sans {what}, impossible de faire 「{purchase}」 pour l’instant.",
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: "Il manque un peu de valeur produite, continuons. Ensuite, ouvre 「Vendre le manoir」, vérifie tout, puis 「Confirmer」.",
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: "Le seuil de valeur produite est atteint ! Vérifie les gains et réinitialisations, puis fais 「Vendre le manoir」 et 「Confirmer」.",
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: "Tant que l’initiation n’est pas terminée, on ne peut pas céder le manoir. Bouclons d’abord la suite dans 「Tâches」.",
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: "Dans 「Améliorations」, choisis une amélioration pas encore au max, puis fais 「Confirmer」 si tu as assez de points avancés.",
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: "C’est 「Durée hors ligne」 qu’on doit monter cette fois. Sélectionne-le dans 「Améliorations」, puis fais 「Confirmer」.",
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: "Les points avancés s’obtiennent via 「Vendre le manoir」. Ensuite, passe dans 「Améliorations」 et fais 「Confirmer」.",
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: "Les points avancés viennent de 「Vendre le manoir」. Une fois obtenus, choisis 「Durée hors ligne」 dans 「Améliorations」 et fais 「Confirmer」.",
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: "Tu es pas trop curieux de voir la recette du pain ? Touche vite 「Rechercher une fois」 pour apprendre 「Pain de campagne en sachet」 !",
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: "La suivante, c’est la canne à sucre ! Touche vite 「Rechercher une fois」, et c’est dans la poche !",
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: "Plus on a de recettes, plus on s’amuse ! Enchaîne 「Rechercher une fois」 pour réunir 3 recettes de produits finis !",
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: "Dis, tu imagines ce qu’une amélioration va changer ? Choisis-en une dans 「Améliorations」, puis 「Confirmer」 si tu as les points !",
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: "On peut faire tourner le manoir encore plus longtemps hors ligne ! Va dans 「Améliorations」, choisis 「Durée hors ligne」 et 「Confirmer」 !",
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: "Tiens, pourquoi on peut pas encore débloquer 「{name}」 ?",
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: "Allez, on débloque une recette de produit fini de plus !",
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: "Oh, les variétés côté {branch} se cachent juste là, en recherche !",
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: "À quoi ressemble une recette de préparation côté {branch} ?",
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: "Qu’est-ce que ça donne quand on mélange plusieurs filières ?",
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: "Sans {what}, pas moyen de faire 「{purchase}」 !",
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: "Les points avancés tombent avec 「Vendre le manoir」 ! Reviens dans 「Améliorations」 faire 「Confirmer」 dès que tu en as !",
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: "Tu veux rallonger la durée hors ligne ? Gagne des points avancés via 「Vendre le manoir」, puis prends 「Durée hors ligne」 et 「Confirmer」 !",
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: "Oh génial, c’est déjà débloqué ! File à 「{place}」 lancer la production qu’on voie le résultat !",
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: "La variété est débloquée ! File vite à 「{place}」 toucher 「{purchase}」, et c’est parti !",
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: "Hum, il suffit de débloquer la recette ici, le pain attendra. Touche 「Rechercher une fois」 pour 「Pain de campagne en sachet」.",
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: "Cette fois, on vise 「Canne à sucre」. Un clic sur 「Rechercher une fois」 et c’est débloqué.",
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: "On compte les recettes de produits finis débloquées, jusqu’à 3. Fais 「Rechercher une fois」, seules les nouvelles comptent.",
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: "Attention, ça demande des points avancés. Dans 「Améliorations」, choisis un élément pas au max, puis 「Confirmer」.",
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: "Pour produire plus longtemps hors ligne, c’est 「Durée hors ligne」 dans 「Améliorations」. Si tu as les points avancés, fais 「Confirmer」.",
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
          firstTechPoints: "Les points avancés ne s’obtiennent qu’avec 「Vendre le manoir」. Reviens ensuite dans 「Améliorations」 faire 「Confirmer」.",
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: "Il faut passer par 「Vendre le manoir」 pour des points avancés. Ensuite, dans 「Améliorations」, choisis 「Durée hors ligne」 et 「Confirmer」.",
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: "Oh, mais c’est déjà débloqué ! Retourne à 「{place}」 lancer la production.",
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: "La variété est déjà débloquée. Retourne à 「{place}」 toucher 「{purchase}」.",
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: "Pour vendre chez moi, choisis ta quantité et fais 「Confirmer」 ! Et si tu as une commande prête, 「Livrer」 compte aussi.",
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: "Ouvre la fiche d’un article, touche 「Stock minimum」, entre plus de 0 et fais 「Enregistrer」 — c’est toi qui décides combien garder.",
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: "À court d’or ? On transforme le stock en pièces ! Touche 「Vendre」, puis retourne à 「{place}」 faire 「{button}」.",
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: "Clic, j’ai vérifié les comptes : tu as assez d’or ! File vite à 「{place}」 toucher 「{button}」.",
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: "Euh, à l’Entrepôt, touche 「Vendre」, choisis combien puis fais 「Confirmer」. Et faire 「Livrer」 sur une commande prête marche aussi !",
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: "Ouvre la fiche d’un article, touche 「Stock minimum」, mets plus de 0 et fais 「Enregistrer」 — comme ça on garde de quoi préparer.",
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: "Euh, il manque encore un peu d’or… Choisis quelques articles à 「Vendre」, puis retourne à 「{place}」 toucher 「{button}」.",
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: "Voilà, je viens de recompter : tu as assez d’or ! Retourne à 「{place}」 appuyer sur 「{button}」.",
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: "Il faut réunir 20 articles au Catalogue. Faites 「Rechercher une fois」 en Recherche, chaque nouveauté s’y inscrit d’elle-même.",
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: "Il manque encore un peu de valeur produite, poursuivez tranquillement. Ensuite, ouvrez 「Vendre le manoir」, vérifiez tout, puis 「Confirmer」.",
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: "Vous pouvez désormais céder le manoir. Regardez bien les gains et ce qui repart à zéro, puis faites 「Vendre le manoir」 et 「Confirmer」.",
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: "L’initiation n’est pas encore bouclée, il faudra patienter un peu. Prenez le temps de la finir dans 「Tâches」.",
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: "Tiens, il nous en manque combien au Catalogue ? File faire 「Rechercher une fois」 en Recherche, tout ce que tu trouves compte jusqu’à 20 !",
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: "Hé, il manque encore un peu de valeur produite ! Produis encore un brin, puis passe sur 「Vendre le manoir」 voir le gain et 「Confirmer」.",
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: "Alors, quel est ton plan pour le prochain tour ? Regarde les gains et les remises à zéro, puis fais 「Vendre le manoir」 et 「Confirmer」 !",
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: "Hé, déjà pressé de passer la main ? L’initiation n’est pas finie ! Boucle d’abord ça dans 「Tâches」, et on en reparle.",
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: "Hé, qu’est-ce que tu me fixes ? Regarde les commandes ! Touche 「Accepter」 si tu la veux, puis 「Livrer」 quand tout est prêt.",
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: "Rester planté au comptoir va pas fabriquer la marchandise ! Va sortir un lot de produits finis et reviens après.",
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: "La suivante arrive dans {minutes} min. … T’en as pas marre de rester debout ? Va donc t’asseoir un peu.",
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: "La prochaine commande arrive dans {minutes} min, reste pas planté là ! {next}",
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: "La suivante arrive dans {minutes} min, file donc à 「{place}」 au lieu de poireauter ! {next}",
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: "Pff, t’inquiète, j’ai mis ta commande de côté ! Il te manque encore {left} u. de {item}, te trompe pas en comptant hein.",
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: "J’ai compté pour toi, tout y est ! Allez, qu’est-ce que tu attends pour toucher 「Livrer」 ?",
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: "Prends le temps de vérifier la quantité : si elle te convient, touche 「Accepter」, puis 「Livrer」 une fois le stock prêt.",
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: "On n’a encore que le blé ici. Débloque 「Canne à sucre」 avec 「Rechercher une fois」 en Recherche, puis reviens faire 「Changer de culture」 aux Champs.",
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: "Comment tu veux changer sans autres graines ? Débloque 「Canne à sucre」 via 「Rechercher une fois」 en Recherche, puis fais 「Changer de culture」 aux Champs.",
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
          purchaseLocked: "Sans poissons, un bassin ça sert juste à regarder l’eau !",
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
      quality: "Oh, tu as assez de points ordinaires ! Touche vite 「Rechercher une fois」, qu’est-ce qui va sortir ?",
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: "Trop pressé ? Fais 「Tout rechercher」 !",
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: "Oh, 「{name}」 peut encore monter dans 「Améliorations」 ! Regarde son effet et touche 「Confirmer」 si ça te dit !",
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: "Hum, tu as assez de points ordinaires pour un tirage. Touche 「Rechercher une fois」.",
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: "Pour tout utiliser d’un coup, fais 「Tout rechercher」.",
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: "Tiens, 「{name}」 est prêt dans 「Améliorations」. Vérifie bien l’effet et le coût, puis fais 「Confirmer」.",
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
      managers: "Retrouvez ici l’affinité et le souhait du jour de chacun. Vous pouvez aussi offrir un cadeau ou changer de personnage, prenez le temps de faire connaissance.",
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: "L’état de la production, la valeur du stock et les recettes cumulées sont réunis ici : vous verrez tout de suite où prêter main-forte.",
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: "J’ai soigneusement noté ici la date et la valeur produite de chaque vente du manoir.",
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: "Vous pouvez vérifier ici les matières, la source et les usages de chaque article, et même ouvrir ceux qui manquent pour voir leurs prérequis.",
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: "Avant de céder le manoir, jetez un œil aux points de recherche avancés prévus et aux conditions de départ, puis décidez à tête reposée.",
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: "Le son et vos sauvegardes se règlent ici, prenez le temps de tout ajuster à votre goût.",
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Hé, voilà tout ton tableau d’honneur ! Regarde ce qu’il manque et vise ton prochain exploit !",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: "Allez, viens voir qui tu veux rencontrer ! L’affinité et le souhait du jour sont là, et tu peux offrir un cadeau ou changer de personnage en un clin d’œil.",
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: "Tiens, l’état de la production, la valeur du stock et les recettes cumulées sont tous sous tes yeux ! Alors, où est-ce qu’on met les bouchées doubles ?",
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: "Envie de feuilleter nos vieux comptes ? Tu as ici la date et la valeur produite de chaque vente du manoir — regarde comme on a bien bossé !",
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: "Tu cherches quoi fabriquer ? Tu as les matières, la source et les usages sous la main, et même les prérequis sur les cases encore vides !",
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: "Déjà des plans pour la suite ? Regarde les points de recherche avancés prévus et les conditions de départ, et on en discute avant de signer !",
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
      female: "Il n’y a encore aucune petite bête dans {slot} ! Touche vite 「{button}」 pour choisir celle qui te plaît !",
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "{slot} est vide, on a de la place pour d’autres bêtes. Touche 「{button}」 pour choisir une variété.",
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: "{slot} est encore libre, et celui-là aussi je m’en occupe ! Touche 「{button}」 et choisis un poisson !",
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: "Hé, tout est prêt dans {slot}, il manque plus que les poissons ! Touche 「{button}」 pour en choisir un.",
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
      missing: "Il manque 「{item}」 pour la ligne actuelle. Appuyer sur 「Voir la source」. Le lot démarrera dès que tout sera prêt.",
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
        female: "Il n’y a encore aucune petite bête dans cet enclos ! Touche vite 「{button}」 pour choisir celle qui te plaît !",
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: "Cet enclos est vide, on a de la place pour d’autres bêtes. Touche 「{button}」 pour choisir une variété.",
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: "Ce bassin est encore libre, et celui-là aussi, je m’en occupe ! Touche 「{button}」 et choisis un poisson !",
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: "Hé, tout est prêt dans ce bassin, il manque plus que les poissons ! Touche 「{button}」 pour en choisir un.",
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
        missing: "Il manque 「{item}」 sur ce poste de préparation, ce lot est coincé ! Touche 「Voir la source」 pour compléter, et on repart aussitôt !",
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Ce poste de préparation se tourne les pouces ! Touche vite 「Choisir la recette」 pour le mettre au boulot !",
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque encore 「{item}」 sur ce poste de préparation. Touche 「Voir la source」 pour compléter, et ce lot démarrera tout seul.",
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Qu’est-ce qu’on prépare sur ce poste ? Touche 「Choisir la recette」, puis on rassemblera les matières pas à pas.",
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque encore 「{item}」 sur ce poste de fabrication. Touche 「Voir la source」 pour compléter, et ça démarre dès que tout est là.",
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Le plan de ce poste est encore libre. Touche 「Choisir la recette」 pour décider quoi fabriquer.",
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{item}」 sur ce poste de fabrication. Touche 「Voir la source」 pour le trouver, et dès qu’il arrive on attaque !",
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Quel tour de main tu veux apprendre ? Ce poste de fabrication attend, touche 「Choisir la recette」.",
      },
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
        empty: "On peut encore accueillir plein de monde dans cet enclos ! Touche 「Lancer l’élevage」 pour choisir une petite bête !",
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Commençons par ajouter un enclos ! Touche 「Acheter un enclos」 puis 「Confirmer l’achat」, et place aux petites bêtes !",
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a encore aucune petite bête à élever ! File faire quelques recherches, tu pourrais débloquer des races animales !",
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Cet enclos est libre, il y a de la place. Touche 「Lancer l’élevage」 et choisis le bon animal, va.",
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Il faut d’abord construire un enclos pour les bêtes. Touche 「Acheter un enclos」, puis 「Confirmer l’achat」 si le prix te va.",
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore de race à élever. Passe faire quelques recherches, tu finiras par débloquer des races animales.",
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Ce champ n’est pas encore semé. Touche 「Semer」 pour semer les graines et regarde-les pousser doucement.",
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Commençons par ajouter un champ. Touche 「Acheter un champ」, regarde le prix, puis fais 「Confirmer l’achat」.",
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Faut pas laisser une bonne terre vide ! Touche 「Semer」 pour mettre les graines en terre, sinon pas de récolte.",
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Sans champ, où tu veux semer les graines ? Touche 「Acheter un champ」, regarde bien le prix puis 「Confirmer l’achat」.",
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "… La mine est encore vide. Touche 「Extraire」 pour choisir un minerai.",
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "… Il faut d’abord acheter une mine. Touche 「Acheter une mine」, puis 「Confirmer l’achat」.",
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "… On n’a pas encore de minerai. Fais quelques essais en Recherche, ça finira par se débloquer.",
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "La mine est prête, il manque juste le type de minerai. Touche 「Extraire」 et choisis dans la liste.",
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Avant de descendre, il faut préparer une mine. Touche 「Acheter une mine」, vérifie le montant puis 「Confirmer l’achat」.",
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Sans minerai débloqué, on ne peut pas encore acheter de mine. Fais quelques tours en Recherche pour en trouver un.",
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Ce bassin, compte sur moi ! Touche vite 「Lancer l’élevage」 pour choisir un poisson, et c’est parti !",
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Pour élever des poissons, il faut ajouter un bassin ! Touche 「Acheter un bassin」 puis 「Confirmer l’achat」, on fonce !",
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "On n’a pas encore d’espèce de poisson ! Passe en Recherche tenter ta chance, et dès que ça tombe je gère !",
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: "Le bassin est prêt, il manque plus que les poissons ! Touche 「Lancer l’élevage」 et choisis une espèce de poisson.",
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Sans eau, pas de poissons — faut d’abord construire un bassin ! Touche 「Acheter un bassin」, puis 「Confirmer l’achat」.",
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: "Sans poissons, un bassin ça sert juste à élever de l’eau ! Fais quelques recherches pour en débloquer un.",
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」 ! Touche vite 「Voir la source」 pour compléter, et on repart aussitôt !",
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Ce poste se tourne les pouces ! Touche 「Choisir la recette」 et mets-le vite au boulot !",
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque encore 「{name}」 pour ce lot. Touche 「Voir la source」 pour voir où en trouver, ça démarrera tout seul après.",
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Commençons par choisir une recette. Touche 「Choisir la recette」, puis on avancera tranquillement.",
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque encore 「{name}」. Touche 「Voir la source」 pour compléter, et le lot partira aussitôt.",
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: "Ce poste de fabrication est libre. Touche 「Choisir la recette」 pour fixer le produit, puis prépare bien tes matières.",
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: "Il manque 「{name}」 dans la recette ! Touche 「Voir la source」 pour réunir ça, et dès qu’on a tout on attaque !",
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
      female: { ready: "Oh, tu as assez de points ordinaires ! File sur 「Recherche」 faire 「Rechercher une fois」, une nouvelle recette va peut-être tomber !" },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: "Hum, tu as assez de points ordinaires. Passe sur 「Recherche」 et fais 「Rechercher une fois」." },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Hé, le commerce n’est pas encore ouvert ! Regarde ce qui manque sous 「Conditions du commerce」, et on fera vite affaire !",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "La caravane n’est pas encore au complet ! Vérifie 「Conditions d’expédition」 plus bas, et on part dès que c’est bon !",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "L’étal n’est pas encore ouvert, mais rien ne presse : regarde 「Conditions du commerce」 plus bas, et reviens quand c’est prêt.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "La caravane n’est pas encore prête, pas d’impatience. Jette un œil aux 「Conditions d’expédition」 plus bas, et on partira tranquilles.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "J’ai tout compté pour ta commande, il manque pas une pièce ! Allez, qu’est-ce que tu attends pour faire 「Livrer」 ?",
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: "Tiens, une nouvelle commande ! Vérifie la quantité, fais 「Accepter」 si tu la veux, et arrête un peu de me fixer !",
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Il n’y a plus de commande pour le moment. Reste pas planté au comptoir, dès qu’il en arrive une elle s’affichera ici !",
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: "Tout est prêt pour cette commande. Touche 「Livrer」 pour tenir joliment ta promesse.",
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: "Un client attend ta réponse. Prends le temps de voir la quantité et la récompense, puis fais 「Accepter」 si ça te convient.",
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: "Personne n’a encore passé commande. Ne t’inquiète pas, dès qu’il y en aura une elle apparaîtra ici.",
      },
    },
  },
};
