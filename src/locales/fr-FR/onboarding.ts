// 法国标准法语，覆盖 fr。
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      "Bienvenue au Manoir ! Moi, c’est Loufé, la responsable des tâches. Ravie de t’accueillir !",
      "Ici, on cultive, on prépare, on fabrique. Les ventes et les commandes paient nos agrandissements et améliorations.",
      "J’ai affiché la marche à suivre au panneau 「Tâches」. Va voir !",
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      "Bienvenue. Je suis Vino, le responsable des tâches du manoir.",
      "Voici le déroulement : cultiver, préparer, fabriquer, vendre ou livrer, puis agrandir et améliorer.",
      "Les tâches sont affichées au panneau 「Tâches」. Consultez-les pour commencer.",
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
      "Voici ta liste ! Fais les tâches d’initiation dans l’ordre, chacune a sa récompense.",
      "Un bouton comme 「Voir · Champs」 t’y emmène. Pour un conseil, appuie sur 「？」.",
      "On commence par la première !",
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      "Voici la liste. Effectuez les tâches d’initiation dans l’ordre. Chacune donne une récompense.",
      "Un bouton comme 「Voir · Champs」 mène à l’installation. Pour une explication, appuyez sur 「？」.",
      "Commencez par la première tâche.",
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Une ligne dédiée ne sert que cette commande. Une fois acceptée, touche 「Plan commande」 sur sa fiche.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Réserve tes lignes à une commande. Accepte-la et touche 「Plan commande」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Les défis demandent des produits inédits. Ils paient bien et offrent des capsules temporelles à la première réussite.",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Un nouveau produit pour un défi bien payé. La première fois, tu gagnes aussi des capsules temporelles.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Une expédition emporte tes stocks au loin et rapporte des pièces d’or et des points de recherche.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Charge les stocks pour les vendre au loin. Tu rapporteras des pièces d’or et des points de recherche.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Le Marchand vend des raretés et achète tes biens. Fais un échange dès l’ouverture.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Le Marchand achète et vend. Remplis les conditions et conclus un marché.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Les prix changent tous les jours à l’Entrepôt. Vendre à la hausse rapporte plus.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Chaque jour des prix montent. Vends ces articles pour gagner plus.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Les cadeaux renforcent l’affinité. Plus elle monte, plus chacun peut t’aider.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Offre des cadeaux. Plus d’affinité, c’est plus d’aide.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Un cadeau en retour arrive demain. Gagne 300 points d’affinité le jour du don pour avoir aussi des capsules temporelles.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Le lendemain, on te rend la pareille. Gagne 300 d’affinité le jour du don pour des capsules temporelles en plus.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Les capsules temporelles accélèrent un type d’installation entier. La production va en stock comme d’habitude.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Accélère toutes les installations d’un type avec des capsules. Les produits vont toujours en stock.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Sur la Carte, des ballons portent parfois des caisses pleines de petites surprises.",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Des caisses passent parfois en ballon sur la Carte. Il y a des cadeaux dedans.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Tout démarre au champ. Récolte du blé, il nous en faudra pour la suite.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Première tâche : récoltez un lot de blé. Il servira aux opérations suivantes.",
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Moulu en farine, le blé prend de la valeur. C’est le premier travail en Préparation.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Moulez le blé en farine en Préparation. Cette transformation valorise la matière première.",
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On peut faire mieux avec cette farine. Une recherche avec tes points de recherche ordinaires t’apprend la recette du pain de campagne, puis on allume le four.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Après la farine, les produits. Une recherche avec vos points de recherche ordinaires débloque la recette du pain de campagne. La fabrication viendra ensuite.",
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "En Fabrication, la farine devient un pain qu’on peut vendre à bon prix. Tu auras suivi toute la chaîne !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Fabriquez du pain de campagne avec la farine, en Fabrication. Vous aurez parcouru toute la chaîne.",
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Chaque commande a une quantité et une récompense fixées à sa création. Choisis-en une et livre la quantité demandée !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "La quantité et la récompense sont fixées à la création. Acceptez puis livrez la quantité demandée.",
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "C’est en vendant qu’on gagne des pièces d’or pour agrandir et améliorer.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les ventes rapportent les pièces d’or nécessaires à l’expansion et aux améliorations.",
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un champ de plus, c’est une récolte de plus. On aura vite besoin de davantage de matières !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Un champ supplémentaire augmente l’approvisionnement. Les besoins continueront de croître.",
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un champ amélioré donne plus à chaque récolte. Ça vaut aussi le coup d’investir dans les champs qu’on a déjà !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "L’amélioration d’un champ augmente sa production par lot, en complément des nouveaux champs.",
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Avec le blé seul, on est vite à court d’idées. Une recherche de plus pour la canne à sucre, et voilà une nouvelle matière première !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Seul le blé est cultivé. Une recherche de plus débloque la canne à sucre comme nouvelle matière première.",
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Tu as la canne à sucre ? Mets-en dans un champ. Une culture de plus, c’est plus de produits possibles !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "La canne à sucre est débloquée. Semez-la pour diversifier les matières et les produits.",
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Fixe un stock minimum pour mettre des articles de côté. Par exemple, garde du blé pour éviter qu’il finisse tout en farine !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les Ateliers respectent le stock minimum au lancement automatique des lots. Avec du blé gardé, il en reste après la mouture.",
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un poste de préparation traite un lot à la fois. Ajoute-en un pour préparer deux choses en même temps !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Un poste de préparation traite un lot simultanément. Un deuxième poste permet de travailler en parallèle.",
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pareil en Fabrication. Avec un poste de plus, tu peux produire deux articles à la fois.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Avec deux postes de fabrication, vous pouvez produire deux articles en parallèle.",
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Améliore un poste pour augmenter les matières et les produits par lot. Ça démarre au prochain lot !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "L’amélioration augmente consommation et production dès le prochain lot.",
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Avec plus de recettes, tu ne dépends plus d’un seul produit. Fais quelques recherches et réunis-en trois !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Obtenez par la recherche trois recettes de produits finis pour diversifier la production.",
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Au niveau dix, ton champ donnera de bien plus belles récoltes pour les Ateliers.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Montez un champ au niveau dix pour augmenter l’approvisionnement des Ateliers.",
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Le Catalogue retient tes découvertes. Vingt articles, et ton manoir aura l’embarras du choix !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Débloquez vingt articles pour enrichir le Catalogue et diversifier la production.",
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Tu peux aussi élever des animaux. Construis un enclos pour te lancer !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "L’élevage fournit de nouvelles matières. Construisez un enclos.",
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Tu as l’enclos ! Attends que la première production entre en stock.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "La tâche se termine à l’entrée en stock du premier produit d’élevage.",
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un seul animal par enclos. Bâtis-en un autre pour diversifier ton élevage.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Un enclos accueille une espèce. Un deuxième augmente et diversifie la production.",
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Comme les champs, les enclos donnent plus à chaque niveau. Essaie de monter jusqu’au cinquième !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Le rendement par lot augmente avec le niveau de l’enclos. Objectif : niveau cinq.",
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Les matières d’élevage prennent de la valeur en Préparation. Prépare un premier lot !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Préparez un intermédiaire d’élevage en Préparation pour valoriser la matière.",
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On récolte aussi dans l’eau ! Construis un bassin pour lancer la Pisciculture.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "La pisciculture fournit de nouvelles matières. Construisez un bassin.",
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Le bassin est prêt. Attends que ton premier poisson arrive en stock !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "La tâche se termine à l’entrée en stock du premier poisson.",
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Ajoute un bassin pour produire plus de poissons et de variétés !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Un deuxième bassin augmente et diversifie la production.",
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un bassin amélioré donne plus par lot. Essaie d’atteindre le niveau cinq !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Le rendement par lot augmente avec le niveau du bassin. Objectif : niveau cinq.",
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "En Préparation, le poisson prend de la valeur. Fais un premier lot !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Préparez un intermédiaire piscicole en Préparation pour valoriser la matière.",
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Il y a des trésors sous terre ! Construis une mine pour obtenir des matières minières.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les mines sont la quatrième source de matières. Construisez la première.",
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "La mine est prête. Attends que le premier chargement entre en stock !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "La tâche se termine à l’entrée en stock du premier minerai.",
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Ouvre une autre mine pour produire plus de minerais et de variétés !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Une deuxième mine augmente et diversifie la production.",
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Une mine améliorée donne plus par lot. Monte-la au niveau cinq !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Le rendement par lot augmente avec le niveau de la mine. Objectif : niveau cinq.",
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Les minerais passent par la Préparation avant la Fabrication. Prépare un premier lot !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Préparez un intermédiaire minier en Préparation pour l’utiliser dans les recettes suivantes.",
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Fabrique et stocke un produit fini multifilière en Fabrication. Sa recette utilise des matériaux d’au moins deux filières.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Fabriquez et stockez un produit fini multifilière en Fabrication. Sa recette utilise des matériaux d’au moins deux filières.",
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Une fois la valeur produite suffisante, vends ton manoir contre des points de recherche avancés. Ça t’aidera à repartir !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Vendez le manoir une fois le seuil atteint. Les points de recherche avancés financent les améliorations permanentes.",
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Les points de recherche avancés achètent des améliorations qui survivent à la vente du manoir. Essaie d’en prendre une !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Améliorez un niveau permanent avec des points de recherche avancés. L’amélioration sera conservée après la vente.",
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Ton manoir tourne aussi en ton absence. Améliore la durée hors ligne pour qu’il travaille plus longtemps !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "La production hors ligne est limitée par 「Durée hors ligne」. Montez son niveau pour prolonger cette durée.",
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour acheter un enclos, il faut une race à élever. Fais quelques recherches, tu pourrais en débloquer une. Ensuite, place à l’élevage !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les races animales se débloquent par la recherche, sans elles pas d’enclos. Lancez quelques recherches pour tenter votre chance.",
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour acheter un bassin, il faut des poissons à élever. Fais quelques recherches, tu pourrais en débloquer. Ensuite, place à l’élevage !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les poissons se débloquent par la recherche, sans eux pas de bassin. Lancez quelques recherches pour tenter votre chance.",
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour acheter une mine, il faut un minerai à extraire. Fais quelques recherches, tu pourrais en débloquer un. Ensuite, place à l’extraction !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Les minerais se débloquent par la recherche, sans eux pas de mine. Lancez quelques recherches pour tenter votre chance.",
    },
  },
};
