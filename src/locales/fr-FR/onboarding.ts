// 法国标准法语，覆盖 fr。
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      "Bienvenue au manoir ! Moi, c’est Loufé, la responsable des tâches. On va bien s’en occuper ensemble, tu vas voir !",
      "On sème le blé, on le moud et on cuit le pain ! Ventes et commandes paient les nouveaux champs et les améliorations.",
      "J’ai tout mis au panneau. Tu vois l’enseigne 「Tâches」 ? On va regarder ensemble !",
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      "Bienvenue au manoir ! Je suis Vino, responsable des tâches. Ensemble, on décidera des priorités.",
      "Blé aux champs, farine en Préparation, pain en Fabrication. Les ventes et les commandes financeront nos améliorations et extensions.",
      "J’ai classé les tâches dans l’ordre. Allons d’abord au panneau qui porte l’enseigne 「Tâches」.",
    ],
  },
  robotIntro: {
    greeting: {
      // 用途：代工机开场白第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Robot Sui en ligne. Démarrage du programme de nuit.",
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Robot Heng en ligne. Démarrage du programme de nuit.",
    },
    // 用途：代工机开场白第二句起，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      "Procédure chargée. Cultiver, préparer, fabriquer, vendre ou livrer. Investir les recettes dans les installations.",
      "Panneau 「Tâches」 localisé. Consultez la première instruction.",
    ],
  },
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      "Tiens, voilà ta liste de tâches ! Prends celles d’initiation dans l’ordre, sans te presser : chacune a sa récompense.",
      "Pour les champs, touche 「Voir · Champs」 sur la fiche. Une hésitation ? Touche 「？」 et demande-moi !",
      "Allez, on démarre par la toute première !",
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      "Voici la liste des tâches. J’ai mis les premières dans l’ordre. Chacune te vaudra une récompense une fois terminée.",
      "Pour aller aux champs, touche 「Voir · Champs」 sur la fiche. Si tu hésites, demande-moi avec 「？」.",
      "Alors, on attaque la première ensemble ?",
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Après acceptation, vois les lignes dans 「Plan commande」 !",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Accepte, vérifie 「Plan commande」, puis touche 「Confirmer」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Premier 「Défi」 livré par produit ? Capsules temporelles !",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Le premier 「Défi」 livré par produit rapporte des capsules.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Choisis la route, charge ! Au retour, 「Récupérer les récompenses」 !",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Choisis la route, charge, puis au retour 「Récupérer les récompenses」.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Un achat ou une vente chez le Marchand, et c’est fait !",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Il suffit d’acheter ou de vendre chez le Marchand.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Entrepôt, 「Cours du marché」 : vends du stock en 「Hausses」 !",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dans 「Cours du marché」, vends un article des 「Hausses」.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Offre un cadeau souhaité, l’affinité monte plus vite !",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Pour l’affinité, regarde les souhaits avant d’offrir.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Prends le cadeau le lendemain ! Si une même personne gagne 300 d’affinité le jour du don, des capsules sont possibles.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Récupère le cadeau le lendemain. Si une même personne gagne 300 d’affinité le jour du don, tu peux recevoir des capsules.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Avec des capsules, 「Accélérer」 avance toute une catégorie !",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Choisis une catégorie active. 「Accélérer」 utilise tes capsules.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Sur la Carte, touche les caisses sous ballon pour un cadeau !",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Touche les caisses sous ballon qui passent sur la Carte.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Semons du blé ! Une fois mûr, il ira tout seul à l’Entrepôt. On en fera de la farine.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Commençons par le blé. Cette tâche sera terminée quand la récolte sera entrée en stock.",
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Le blé est récolté ! Allons le moudre en Préparation, on aura besoin de farine pour le pain !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Préparons la farine. Dans Préparation, choisis sa recette pour moudre le blé.",
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "La farine est prête ! Pour apprendre le pain de campagne, ouvre 「Recherche」 et touche 「Rechercher une fois」.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avant de cuire le pain de campagne, débloque-le avec 100 points de recherche ordinaires et 「Rechercher une fois」.",
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Au four ! Choisis le pain de campagne en Fabrication. On pourra l’expédier dès son entrée en stock.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Choisis le pain de campagne en Fabrication. Une fois le lot cuit et en stock, on pourra livrer une commande.",
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Vérifie quantité et gain ! Stock prêt ? 「Livrer」 après acceptation ou 「Livrer maintenant」 sans accepter.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Vérifie quantité et gain. Stock complet ? Touche 「Livrer」 si tu as accepté, sinon 「Livrer maintenant」.",
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Va 「Vendre」 du stock à l’Entrepôt ! Livrer compte aussi. Avec l’or, on peut acheter des champs et les améliorer !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Vendre un article à l’Entrepôt ou livrer une commande compte comme expédition de marchandises. L’or financera l’extension.",
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un champ en plus, c’est une récolte en plus ! Comme on va consommer de plus en plus, autant agrandir tout de suite.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avec un champ de plus, les matières suivent mieux. Les besoins vont vite grimper, alors mieux vaut prendre de l’avance.",
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un champ amélioré donne bien plus à chaque récolte ! Ça vaut vraiment le coup, pas besoin d’acheter sans arrêt.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Améliorer un champ augmente ce qu’il donne à chaque lot. En alternant avec de nouveaux champs, c’est très efficace.",
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Envie de canne à sucre ? Ouvre 「Recherche」. Après le pain de campagne, c’est la canne à sucre !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Débloquons une autre culture. Après le pain de campagne, touche 「Rechercher une fois」 pour obtenir la canne à sucre.",
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Et si on changeait du blé ? 「Semer」 sur un champ libre ou 「Changer de culture」 pour remplacer le blé !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Choisis autre chose que du blé, par exemple la canne à sucre. Touche 「Semer」 sur un champ libre ou 「Changer de culture」.",
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour garder du blé sans tout moudre, règle 「Stock minimum」 dans sa fiche, puis touche 「Enregistrer」 !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Règle 「Stock minimum」. Les Ateliers n’utiliseront que le surplus. On peut ainsi garder du blé au lieu de tout moudre.",
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un seul poste de préparation ne fait qu’un lot à la fois. Ajoutes-en un second, ça rend tout de suite le rythme plus fluide !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Un poste de préparation traite un lot à la fois. Avec deux postes et assez de matières, on prépare deux lots en parallèle.",
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Ajoutons aussi un poste de fabrication ! On fera deux produits en même temps, sans attendre !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Ajoutons un poste de fabrication. Si les matières suffisent, les deux postes pourront produire en même temps.",
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Monte un poste de préparation ou de fabrication au niveau 2. Prochain lot plus gros, prévois plus de matières !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Passe un poste de préparation ou de fabrication au niveau 2. Dès le prochain lot, production et consommation augmenteront.",
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Avec plusieurs recettes sous la main, on ne dépend plus d’un seul produit. Fais quelques recherches pour en réunir trois !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Il nous faut trois recettes de produits. Poursuis les recherches, chaque nouveau produit débloqué compte.",
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Monte un champ au niveau 10 ! Plus de récolte à chaque fois, c’est plus de matières pour les Ateliers.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Essaie de monter un champ au niveau dix. Le rendement par lot fait un vrai bond, et ça soulage bien les Ateliers.",
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Envie d’étoffer le Catalogue ? Va dans 「Recherche」, chaque nouveauté débloquée y entre. Visons vingt articles !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Le Catalogue recense les articles débloqués. Moins de vingt ? Continuons les tirages dans 「Recherche」.",
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On ne fait pas que cultiver ici, on peut aussi élever des petites bêtes ! Construis un premier enclos pour te lancer.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "L’élevage nous ouvre une toute nouvelle source de matières. Commençons par bâtir notre premier enclos.",
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Dans l’enclos, touche 「Lancer l’élevage」. Quand le premier lot entre en stock, c’est fait !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Choisis une espèce dans l’enclos. La tâche sera terminée dès la mise en stock du premier lot d’élevage.",
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Achetons un deuxième enclos ! Chaque espèce aura son petit coin.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Un enclos accueille une seule espèce à la fois. Avec un deuxième, on pourra en élever deux en parallèle.",
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour les enclos, c’est comme les champs : plus le niveau monte, plus tu récoltes par lot. On vise le niveau cinq ?",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Comme pour les champs, améliorer un enclos augmente ce qu’il produit par lot. Fixons-nous le niveau cinq pour commencer.",
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Des matières d’élevage en stock ? Allons en Préparation ! Des œufs aux œufs entiers liquides, par exemple.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "En Préparation, choisis une recette d’élevage. Avec des œufs, on peut faire des œufs entiers liquides.",
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "La terre c’est bien, mais l’eau a aussi ses trésors ! Construis un bassin pour faire vivre la Pisciculture.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Achetons d’abord un bassin. Une fois l’espèce choisie, l’élevage pourra commencer.",
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Touche 「Lancer l’élevage」 sur le bassin et choisis un poisson ! Il ira tout seul en stock une fois élevé.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Choisis une espèce dans le bassin. La tâche sera terminée quand le premier lot de poissons entrera en stock.",
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Ajoutons un bassin ! Deux bassins, deux lots à la fois, même avec des espèces différentes !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avec un second bassin, on pourra élever deux lots en même temps et choisir une espèce pour chacun.",
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un bassin amélioré donne plus à chaque lot, lui aussi. Allez, on le monte jusqu’au niveau cinq pour voir !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Améliorer un bassin augmente aussi son rendement par lot. On le monte tranquillement jusqu’au niveau cinq.",
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Allons en Préparation pour un lot de poisson transformé ! Du carassin pour faire de la chair de carassin hachée, par exemple.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "En Préparation, choisis une recette de poisson. On peut transformer le carassin en chair de carassin hachée.",
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Hé, il y a plein de trésors sous nos pieds ! Construis une mine, et voilà toute la filière minière lancée.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Achetons une mine. Après le choix du minerai, on pourra lancer l’extraction.",
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Touche 「Extraire」 dans la mine et choisis un minerai ! Il suffit que le premier wagonnet livre son chargement en stock.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Choisis le minerai avant de lancer l’extraction. La tâche sera terminée dès la mise en stock du premier lot.",
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Ajoutons une mine ! On pourra extraire deux lots en même temps.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Achetons une seconde mine. Chacune peut extraire son propre minerai en parallèle.",
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Plus la mine monte de niveau, plus elle sort de minerai par lot ! Allez, on la passe au niveau cinq.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Plus une mine est haute en niveau, plus chaque lot est généreux. Montons-la au niveau cinq pour voir la différence.",
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Le minerai est en stock ! Allons en Préparation choisir une recette minière pour notre premier lot !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Choisis une recette minière en Préparation. Un lot de produit intermédiaire suffit.",
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Va en Fabrication choisir un produit qui mêle au moins deux filières, et fabrique un lot pour le mettre en stock !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Fabrique et stocke un produit multifilière en Fabrication. Vérifie bien que sa recette utilise au moins deux filières.",
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Vérifie la valeur produite sur la fiche ! Après les tâches principales, vois ce que tu gardes avant de 「Vendre le manoir」.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Vérifie valeur et ventes cumulées. Après les tâches principales, vois gains et remises à zéro avant de 「Vendre le manoir」.",
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Les améliorations permanentes valent de l’or : elles restent même après la vente du manoir ! Choisis-en une pour essayer.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les améliorations achetées en points avancés survivent d’une partie à l’autre. Autant en débloquer une première dès maintenant.",
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Le manoir continue de tourner même quand tu n’es pas là ! Améliore la durée hors ligne, on pourra veiller dessus plus longtemps.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "En ton absence, tout continue dans la limite de 「Durée hors ligne」. Améliore-la pour qu’on puisse gérer plus longtemps.",
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Il nous faut une espèce ! Essaie plusieurs fois dans 「Recherche」. Une fois débloquée, à nous l’enclos !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avant l’achat de l’enclos, débloque une espèce animale. Plusieurs essais dans 「Recherche」 peuvent aider.",
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour acheter un bassin, il nous faut un poisson ! Va dans 「Recherche」 et fais quelques essais.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Commençons par 「Recherche」. Dès qu’une espèce de poisson sera débloquée, on pourra acheter un bassin.",
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Fais quelques essais dans 「Recherche」 ! Dès qu’on débloque un minerai, on peut acheter une mine.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avant d’acheter une mine, il faut débloquer un minerai. Fais quelques essais dans 「Recherche」.",
    },
  },
};
