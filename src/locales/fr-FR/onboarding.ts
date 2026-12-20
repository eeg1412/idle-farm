// 法国标准法语，覆盖 fr。
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      "Bienvenue au manoir ! Moi, c’est Loufé, la responsable des tâches. On va bien s’en occuper ensemble, tu vas voir !",
      "En vrai, c’est tout simple : on cultive, on prépare, on fabrique, on vend ou on livre, et on réinvestit pour tout agrandir !",
      "Je t’ai tout affiché sur le panneau 「Tâches」. Allez, viens, on va y jeter un œil !",
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      "Bienvenue au manoir ! Moi, c’est Vino, le responsable des tâches. Je vais t’aider à tout organiser, ravi de bosser avec toi.",
      "En fait, le rythme est très clair : cultiver, préparer, fabriquer, puis vendre ou livrer pour financer les agrandissements.",
      "J’ai tout rangé dans l’ordre sur le panneau 「Tâches」. Si tu veux bien, on commence par aller voir ça.",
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
      "Un bouton comme 「Voir · Champs」 t’y emmène direct. Et si tu hésites, touche 「？」 pour me demander !",
      "Allez, on démarre par la toute première !",
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      "Bon, voilà la liste. J’ai classé les tâches d’initiation dans l’ordre, et chacune te rapporte une récompense.",
      "Un bouton comme 「Voir · Champs」 t’amène au bon endroit. Si quelque chose te fait douter, appuie sur 「？」.",
      "Alors, on attaque la première ensemble ?",
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Ça dédie des lignes à une commande ! Accepte-la, puis touche 「Plan commande」 sur sa fiche.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ça réserve des lignes pour une commande. Accepte-la, puis touche 「Plan commande」 sur sa fiche.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Les défis réclament un produit neuf et paient super bien — avec des capsules temporelles la première fois !",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Un défi porte sur un produit neuf et paie très bien, avec des capsules temporelles à la première réussite.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "On charge du stock pour le vendre au loin, et la caravane te ramène des pièces d’or et des points de recherche !",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "On envoie du stock se vendre au loin ; au retour, tu récupères des pièces d’or et des points de recherche.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Le Marchand vend des raretés et rachète nos stocks. Dès qu’il ouvre son étal, passe faire un tour !",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Le Marchand vend des raretés et achète aussi nos biens. Dès que le commerce s’ouvre, conclus un échange.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Les cours bougent tous les jours à l’Entrepôt ! Vends ce qui grimpe, tu gagneras bien plus, tu verras.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Les cours changent chaque jour à l’Entrepôt. Repère les articles en hausse : c’est le meilleur moment pour vendre.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Offrir un petit cadeau fait monter l’affinité ! Plus on se connaît, plus l’équipe t’aide au quotidien.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Offrir un cadeau fait grimper l’affinité. Plus le lien est fort, plus chacun peut t’épauler au manoir.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Fais un cadeau à quelqu’un aujourd’hui, il t’en fera un demain ! Si votre affinité grimpe d’au moins 300 aujourd’hui, il y glissera des capsules temporelles !",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Chaque personne à qui tu offres un cadeau t’en fait un le lendemain. Si votre affinité augmente d’au moins 300 le jour du don, elle y ajoute des capsules temporelles.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Les capsules temporelles font avancer tout un type d’installation d’un coup, et la production entre en stock normal !",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Une capsule temporelle accélère toute une catégorie d’installations, et la production est rangée normalement en stock.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "De temps en temps, des caisses en ballon passent sur la Carte. Touche-les vite, il y a des petits cadeaux dedans !",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Des caisses sous ballon dérivent parfois sur la Carte. Pense à les toucher : elles cachent toujours un petit cadeau.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Tout commence au champ, hein ! On récolte d’abord un lot de blé pour avoir de quoi lancer la suite.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Commençons par la base : va récolter un premier lot de blé. On en aura besoin pour presque tout ensuite.",
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Dès qu’on moud le blé en farine, sa valeur grimpe tout de suite ! C’est le tout premier pas en Préparation.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Ensuite, on passe le blé en Préparation pour en faire de la farine. C’est la première étape qui valorise la matière.",
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On peut encore mieux faire avec cette farine ! Une recherche avec tes points ordinaires t’apprend le pain de campagne.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avec la farine, on passe aux produits finis. Fais une recherche avec tes points ordinaires pour débloquer le pain de campagne.",
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "En Fabrication, la farine devient du pain de campagne qu’on vend super bien ! Une fois ce tour fait, tu maîtrises tout.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Va cuire du pain de campagne en Fabrication avec ta farine. Une fois toute la chaîne bouclée, tu auras tous tes repères.",
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "La quantité et la paie d’une commande sont fixées dès son arrivée. Choisis-en une qui te plaît et livre-la !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Au fait, la quantité et la récompense ne bougent plus une fois la commande sortie. Prends-en une rentable et livre-la.",
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Garder le stock ne paie pas les factures, hein ! Vends un peu pour faire rentrer les pièces d’or et lancer les travaux.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "C’est en vendant qu’on transforme le stock en pièces d’or. C’est ce qui va financer nos agrandissements et améliorations.",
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
      female: "Rien qu’avec du blé, on tourne vite en rond ! Refais une recherche pour débloquer la canne à sucre et élargir tes options.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Pour l’instant, on n’a que le blé. Lance encore une recherche pour débloquer la canne à sucre : ça ouvre une nouvelle piste.",
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Super, tu as la canne à sucre ! Libère vite un champ pour la semer : une matière en plus, c’est plein de produits en plus.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Maintenant que la canne à sucre est débloquée, il faut la semer dans un champ. Plus on a de matières, plus on diversifie.",
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Fixe un stock minimum pour ce que tu veux garder, et les Ateliers n’y touchent pas ! Pratique pour ne pas moudre tout ton blé.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Si tu fixes un stock minimum, les Ateliers l’évitent en lançant leurs lots. Par exemple, tu gardes du blé hors de la mouture.",
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un seul poste de préparation ne fait qu’un lot à la fois. Ajoutes-en un second, ça rend tout de suite le rythme plus fluide !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Un poste de préparation ne gère qu’un lot à la fois. À deux, tu peux préparer en parallèle : c’est beaucoup plus souple.",
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Même topo en Fabrication ! Un poste de plus et tu sors deux produits en même temps : tes ventes vont suivre sans souci.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "C’est pareil en Fabrication. Avec deux postes, tu fabriques deux produits à la fois, et tout tourne bien plus vite.",
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Quand tu améliores un poste, les matières utilisées et le rendement montent ensemble ! Pense juste que ça démarre au prochain lot.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Améliorer un poste augmente matières et production en même temps. Retiens juste que l’effet commence au lot suivant.",
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Avec plusieurs recettes sous la main, on ne dépend plus d’un seul produit. Fais quelques recherches pour en réunir trois !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Essayons de réunir trois recettes de produits finis par la recherche. Avec plus de choix, c’est bien plus simple d’organiser.",
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un champ monté au niveau dix, ça change tout ! Tes Ateliers ne risquent plus de manquer de matières de sitôt.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Essaie de monter un champ au niveau dix. Le rendement par lot fait un vrai bond, et ça soulage bien les Ateliers.",
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Le Catalogue garde trace de toutes tes trouvailles. À vingt articles, le manoir aura vraiment de quoi voir venir !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Le Catalogue enregistre tout ce que tu débloques. Une fois à vingt articles, tu auras déjà une belle palette au manoir.",
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On ne fait pas que cultiver ici, on peut aussi élever des petites bêtes ! Construis un premier enclos pour te lancer.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "L’élevage nous ouvre une toute nouvelle source de matières. Commençons par bâtir notre premier enclos.",
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "L’enclos est debout ! Maintenant, attends ton premier produit d’élevage — n’oublie pas que ça compte à l’entrée en stock.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Maintenant que l’enclos est prêt, il faut le faire tourner. La tâche se valide dès que le premier produit entre en stock.",
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un enclos n’accueille qu’une espèce à la fois. Bâtis-en un second, tu auras tout de suite plus de matières d’élevage !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Comme chaque enclos n’accueille qu’une espèce, un deuxième te permet d’augmenter le volume et de varier l’élevage.",
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour les enclos, c’est comme les champs : plus le niveau monte, plus tu récoltes par lot. On vise le niveau cinq ?",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Comme pour les champs, améliorer un enclos augmente ce qu’il produit par lot. Fixons-nous le niveau cinq pour commencer.",
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Vendre brut, ça paie moins bien que préparé ! Envoie vite une matière d’élevage en Préparation pour voir la différence.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les matières d’élevage prennent bien plus de valeur une fois transformées. Prépare un premier intermédiaire en Préparation.",
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "La terre c’est bien, mais l’eau a aussi ses trésors ! Construis un bassin pour faire vivre la Pisciculture.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "La pisciculture est une autre filière très utile. Commençons par construire un premier bassin pour la mettre en route.",
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Le bassin est en place ! Un peu de patience, et ton premier poisson va bientôt entrer tout seul en stock.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Ton bassin est prêt à tourner. Dès que le premier poisson arrive en stock, cette tâche est bouclée.",
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Ajoute donc un deuxième bassin ! Tu auras plus de poissons et tu pourras varier les espèces en même temps.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avec un deuxième bassin, tu produis plus et tu peux élever deux espèces à la fois. C’est bien plus confortable.",
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un bassin amélioré donne plus à chaque lot, lui aussi. Allez, on le monte jusqu’au niveau cinq pour voir !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Améliorer un bassin augmente aussi son rendement par lot. On le monte tranquillement jusqu’au niveau cinq.",
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Passe un poisson en Préparation, tu verras qu’il vaut tout de suite plus cher ! Fais un premier lot pour essayer.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Comme le reste, le poisson vaut plus une fois préparé. Va donc lancer un premier intermédiaire piscicole en Préparation.",
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Hé, il y a plein de trésors sous nos pieds ! Construis une mine, et voilà toute la filière minière lancée.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les mines sont notre quatrième source de matières. Construisons la première pour relier aussi le sous-sol au manoir.",
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "La mine est fin prête ! Plus qu’à attendre que le premier wagonnet de minerai rentre bien sagement en stock.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Maintenant que la mine est ouverte, il suffit d’attendre que le premier lot de minerai entre en stock pour valider.",
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Ouvre encore une mine ! Comme ça, tu fais monter la production et tu extrais plus de variétés en même temps.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "En ouvrant une deuxième mine, tu augmentes à la fois tes quantités et le nombre de minerais extraits.",
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Plus la mine monte de niveau, plus elle sort de minerai par lot ! Allez, on la passe au niveau cinq.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Plus une mine est haute en niveau, plus chaque lot est généreux. Montons-la au niveau cinq pour voir la différence.",
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Le minerai doit d’abord passer en Préparation avant de servir aux produits finis. Allez, fais un premier lot !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Il faut d’abord transformer le minerai pour les recettes suivantes. Va préparer un premier intermédiaire minier en Préparation.",
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Va en Fabrication choisir un produit qui mêle au moins deux filières, et fabrique un lot pour le mettre en stock !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Fabrique et stocke un produit multifilière en Fabrication. Vérifie bien que sa recette utilise au moins deux filières.",
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Une fois assez de valeur produite, vends le manoir contre des points de recherche avancés ! Le prochain départ sera bien plus rapide.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Dès que ta valeur produite atteint le seuil, tu peux vendre le manoir. Les points avancés paient des améliorations qui restent à vie.",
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
      female: "Ah, il faut d’abord une race à élever avant d’acheter un enclos ! Fais quelques recherches, dès que tu en débloques une, c’est parti.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avant de pouvoir acheter un enclos, il faut débloquer une race animale. Fais quelques tours en Recherche pour tenter ta chance.",
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pareil pour les bassins : il faut d’abord un poisson à élever ! Passe en Recherche faire quelques essais, ça finira par tomber.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "On ne peut pas acheter de bassin sans avoir débloqué de poisson. Lance quelques recherches pour en obtenir un d’abord.",
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Il faut d’abord débloquer un minerai pour pouvoir acheter une mine ! Fais quelques recherches, et ensuite on creuse pour de bon !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les minerais aussi passent d’abord par la Recherche ; sans ça, pas de mine. Tente quelques tirages là-bas pour en débloquer un.",
    },
  },
};
