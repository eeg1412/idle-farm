// 法国标准法语，覆盖 fr。
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  profileWelcome: {
    // 用途：首次打开庄园资料设定弹窗顶层叠放的欢迎语，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      "Bienvenue dans Manoir au repos ! Moi, c’est Loufé, je m’occupe des tâches. On va prendre soin du manoir ensemble !",
      "Avant de commencer, remplis tes noms et choisis ton allure dans le 「Profil du manoir」 juste devant toi.",
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      "Bienvenue dans Manoir au repos ! Je suis Vino, responsable des tâches. Ensemble, on décidera des priorités.",
      "Avant de débuter, renseigne tes noms et ton apparence dans le 「Profil du manoir」 devant toi.",
    ],
  },
  // 新庄园开场的继承询问，只在支持云存档的版本出现，接在 profileWelcome 第一句（代工机为 robotProfileWelcome.greeting）之后。
  // robot 为夜班代工机播报。「同步码」与 cloudSave.code.title 用词一致。
  inherit: {
    // 用途：询问气泡台词下方左键，作为新玩家继续开场（两键并排，每键文字区约 122px，15px 字，单行，超宽等比缩小）｜上限：全角 8／半角 14
    newPlayer: "Première fois",
    // 用途：询问气泡台词下方右键，打开同步码输入框（尺寸同左键）｜上限：全角 8／半角 14
    inherit: "Reprendre",
    ask: {
      // 用途：询问玩家是否已有庄园（女声，头顶气泡，下方有两个按钮，「」内与两个按钮逐字一致）｜上限：每行全角 17／半角 32，最多 4 行
      female: "C’est ta première fois ici ? Choisis 「Première fois」 ! Si tu as déjà un manoir ailleurs, choisis 「Reprendre」.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Si c’est ta première fois ici, choisis 「Première fois」. Si tu as déjà un manoir, choisis 「Reprendre」.",
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: "Requête : manoir existant ? Oui : 「Reprendre」. Non : 「Première fois」.",
    },
    done: {
      // 用途：继承存档成功、新庄园显示后，确认已经继承（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Contente de te revoir ! Ton manoir est bien arrivé, avec tout ce que tu avais gardé dans le cloud.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Content de te revoir. Ta sauvegarde est reprise. J’ai vérifié ta dernière progression dans le cloud, tout est là.",
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: "Reprise terminée. Sauvegarde cloud chargée. Bon retour.",
    },
    failed: {
      notFound: {
        // 用途：同步码没有对应的云存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: "Oups, je ne trouve aucun manoir avec ce code de synchro. Regarde encore, il y a peut-être une petite erreur.",
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: "Je n’ai trouvé aucun manoir pour ce code de synchro. Tu peux le vérifier ? Un caractère est peut-être erroné.",
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: "Manoir introuvable. Veuillez vérifier le code de synchro.",
      },
      network: {
        // 用途：断网、超时或请求失败，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: "Je n’arrive pas à me connecter, impossible de récupérer ton manoir. Vérifie ta connexion et on réessaie !",
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: "La connexion a échoué, je ne peux pas encore récupérer ton manoir. Vérifie ton réseau, puis on réessaiera.",
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: "Échec de la connexion réseau. Veuillez vérifier le réseau et réessayer.",
      },
      outdated: {
        // 用途：本机游戏版本低于云端存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: "Ton manoir vient d’une version plus récente, et ici c’est encore l’ancienne. Recharge la page et on le fait venir !",
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: "Ton manoir a été sauvegardé dans une version plus récente du jeu. Recharge la page, s’il te plaît, puis réessaie.",
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: "Version du jeu obsolète. Veuillez recharger la page et réessayer.",
      },
      unavailable: {
        // 用途：云端停用、繁忙或存档无法读取，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: "Le cloud n’arrive pas à sortir ton manoir pour l’instant. Pas de panique, on réessaie dans un petit moment !",
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: "Le cloud ne peut pas récupérer ton manoir pour le moment. On réessaiera un peu plus tard.",
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: "Lecture du manoir dans le cloud momentanément impossible. Veuillez réessayer plus tard.",
      },
    },
  },
  robotProfileWelcome: {
    greeting: {
      // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Robot de nuit Sui en ligne. Bienvenue dans Manoir au repos.",
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Robot de nuit Heng en ligne. Bienvenue dans Manoir au repos.",
    },
    // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第二句，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      "Enregistrement du 「Profil du manoir」 requis avant initialisation. Veuillez définir les noms et l’apparence.",
    ],
  },
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      "Super, ton Profil du manoir est prêt ! Allez, on se met au travail pour de bon.",
      "On sème le blé, on le moud, puis on cuit le pain. Vendre le pain ou livrer une commande nous aidera à agrandir les champs !",
      "J’ai tout mis au panneau. Tu vois l’enseigne 「Tâches」 ? On va regarder ensemble !",
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      "Ton Profil du manoir est enregistré. Passons aux choses sérieuses et lançons la gestion du manoir.",
      "Du blé, on fait la farine en Préparation, puis le pain en Fabrication. Les ventes et livraisons paient nos travaux.",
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
  // 用途：夜班代工机完成庄园资料录入后的承接开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
  robotPostProfile: [
    "Profil du manoir enregistré. Procédure chargée : cultiver, préparer, fabriquer, vendre ou livrer, puis investir les recettes.",
    "Panneau 「Tâches」 localisé. Consultez la première instruction.",
  ],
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
      "Commençons ensemble par la première tâche de la liste.",
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tu as accepté ? Vérifie 「Plan commande」, puis 「Confirmer」 !",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Accepte, vérifie 「Plan commande」, puis touche 「Confirmer」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "En livrant un 「Défi」, tu gagnes des points de recherche ordinaires et des pièces de platine !",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "En plus de l’or, livrer un 「Défi」 te donne des points de recherche ordinaires et des pièces de platine.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Choisis ta route et charge ! Au retour, touche 「Récupérer les récompenses」.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Choisis la route et charge. Au retour, touche 「Récupérer les récompenses」.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Un achat ou une vente chez le Marchand, et c’est fait !",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Il suffit d’acheter ou de vendre chez le Marchand.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "À l’Entrepôt, vends en 「Hausses」 dans 「Cours du marché」 !",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dans 「Cours du marché」, vends un article des 「Hausses」.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Offre un cadeau souhaité, l’affinité monte plus vite !",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Un cadeau souhaité fait monter l’affinité plus vite.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Reviens le lendemain pour ton cadeau ! Si la personne gagne 300 points d’affinité le jour du don, elle peut ajouter des capsules.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Reviens le lendemain. Le cadeau peut inclure des capsules si la personne gagne 300 points d’affinité le jour du don.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Avec des capsules, 「Accélérer」 avance toute une catégorie !",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Avec tes capsules, 「Accélérer」 avance toute la catégorie.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Sur la Carte, touche les caisses sous ballon pour un cadeau !",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ouvre les caisses sous ballon sur la Carte pour un cadeau.",
    },
    firstShopBuild: {
      // 用途：支线任务 firstShopBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Ouvre 「Commerce」, touche 「Construire」 sur une boutique, puis place-la sur la carte !",
      // 用途：支线任务 firstShopBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dans 「Commerce」, touche 「Construire」 sur une boutique et choisis son emplacement.",
    },
    firstShopRestock: {
      // 用途：支线任务 firstShopRestock「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Touche 「Voir boutique」 dans 「Commerce」, puis 「Remplir」 pour garnir les rayons !",
      // 用途：支线任务 firstShopRestock「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ouvre une boutique avec 「Voir boutique」 dans 「Commerce」, puis touche 「Remplir」.",
    },
    firstShopSale: {
      // 用途：支线任务 firstShopSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Une fois garnie, la boutique vend toute seule ! Parkings et auberges accélèrent tout.",
      // 用途：支线任务 firstShopSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Les articles en rayon se vendent automatiquement. Parkings, auberges et tentes accélèrent le rythme.",
    },
    firstShopUpgrade: {
      // 用途：支线任务 firstShopUpgrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Dans ta boutique, utilise des pièces de platine pour monter 「Stockage」 ou 「Marketing」 !",
      // 用途：支线任务 firstShopUpgrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dans une boutique, dépense des pièces de platine pour améliorer 「Stockage」 ou 「Marketing」.",
    },
    firstHouseBuild: {
      // 用途：支线任务 firstHouseBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Ouvre 「Construire」, va dans 「Maisons」 et pose une 「Maisonnette」 sur la carte !",
      // 用途：支线任务 firstHouseBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dans 「Construire」, ouvre 「Maisons」 pour acheter et placer une 「Maisonnette」 sur la carte.",
    },
    firstHouseSurface: {
      // 用途：支线任务 firstHouseSurface「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Entre chez toi, ouvre 「Décorer」 et change 「Sols」, 「Murs」 et 「Portes」 !",
      // 用途：支线任务 firstHouseSurface「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Entre dans la maison, ouvre 「Décorer」 puis applique de nouveaux 「Sols」, 「Murs」 et 「Portes」.",
    },
    firstHouseFurnish: {
      // 用途：支线任务 firstHouseFurnish「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Via 「Décorer」, place les 8 meubles essentiels dedans pour un vrai nid douillet !",
      // 用途：支线任务 firstHouseFurnish「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ouvre 「Décorer」 et dispose les 8 meubles essentiels à l’intérieur de la maison.",
    },
    firstHouseComplete: {
      // 用途：支线任务 firstHouseComplete「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Termine les 3 tâches d’aménagement pour décrocher 1 000 pièces de platine !",
      // 用途：支线任务 firstHouseComplete「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Termine les 3 tâches d’aménagement pour recevoir 1 000 pièces de platine en récompense.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Semons du blé ! Une fois mûr, il ira tout seul à l’Entrepôt. On en fera de la farine.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Commençons par le blé. Cette tâche sera terminée quand la récolte sera entrée en stock.",
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour le pain, il nous faut de la farine ! Allons moudre le blé en Préparation.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "En Préparation, choisis la recette de la farine. On va moudre le blé pour faire du pain.",
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On a la farine ! Pour apprendre à faire le pain de campagne, ouvre 「Recherche」 et touche 「Rechercher une fois」.",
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
      female: "Vérifie la quantité et le gain. Tu as tout ? Touche 「Livrer」 si tu as accepté la commande, sinon 「Livrer maintenant」 !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Vérifie quantité et gain. Stock complet ? Touche 「Livrer」 si tu as accepté, sinon 「Livrer maintenant」.",
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Va 「Vendre」 du stock à l’Entrepôt ! Livrer compte aussi. Avec l’or, on peut acheter des champs et les améliorer !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Tu peux vendre à l’Entrepôt ou livrer une commande. Les deux comptent et l’or nous permettra d’agrandir le manoir.",
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Il nous faudra du grain en Préparation. Et si on achetait un autre champ ?",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Achetons un autre champ. On récoltera davantage et on aura de quoi alimenter les postes de préparation.",
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On peut aussi améliorer un champ ! Passe le tien au niveau 2, il donnera plus à chaque récolte.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Choisis un champ et monte-le au niveau 2. Dès lors, chaque récolte de ce champ sera plus abondante.",
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Envie de semer de la canne à sucre ? Après le pain de campagne, fais un tirage dans 「Recherche」 pour avoir ses graines !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Débloquons une autre culture. Après le pain de campagne, touche 「Rechercher une fois」 pour obtenir la canne à sucre.",
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Et si on changeait du blé ? 「Semer」 sur un champ libre ou 「Changer de culture」 pour remplacer le blé !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Pour semer autre chose que du blé, touche 「Semer」 sur un champ libre ou 「Changer de culture」 sur un champ de blé.",
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Pour garder du blé sans tout moudre, règle 「Stock minimum」 dans sa fiche, puis touche 「Enregistrer」 !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Règle 「Stock minimum」. Les Ateliers n’utiliseront que le surplus. On peut ainsi garder du blé au lieu de tout moudre.",
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Un poste de préparation ne fait qu’un lot à la fois. Avec deux et assez de matières, on peut en faire deux à la fois !",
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
      female: "Monte un poste de préparation ou de fabrication au niveau 2. Le prochain lot sera plus gros, prévois plus de matières !",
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
      female: "Tu veux élever des petites bêtes ? Achetons un premier enclos !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Achetons un enclos pour l’élevage. On aura des œufs pour la Préparation.",
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Touche 「Lancer l’élevage」 et choisis une race. La tâche est finie quand le premier lot entre en stock !",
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
      female: "Les produits d’élevage vont aussi en Préparation ! On peut y faire des œufs entiers liquides avec nos œufs.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "En Préparation, choisis une recette d’élevage. Avec des œufs, on peut faire des œufs entiers liquides.",
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On peut aussi élever des poissons ! Achetons un bassin et choisissons une espèce.",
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
      female: "En Préparation, on peut transformer le poisson ! Avec du carassin, on fera de la chair de carassin hachée.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "En Préparation, choisis une recette de poisson. On peut transformer le carassin en chair de carassin hachée.",
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Achetons une mine. On pourra extraire le minerai dont on a besoin en Préparation !",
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
      male: "Monte une mine au niveau cinq. À chaque niveau, tu extrais plus de minerai par lot.",
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On peut transformer le minerai en Préparation ! Choisis une recette minière et faisons un premier lot.",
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
      female: "Après l’initiation, tu peux 「Vendre le manoir」 ! Vérifie tes acquis. La tâche exige aussi une valeur produite cumulée.",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "L’initiation finie, tu peux 「Vendre le manoir」. La tâche compte ventes et valeur produite cumulée. Vérifie ce qui reste.",
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "Monte une amélioration d’un niveau avec tes points de recherche avancés. Tu la garderas même après la vente du manoir !",
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: "Utilise tes points de recherche avancés pour gagner un niveau d’amélioration. Tu le garderas pour le prochain manoir.",
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: "On veille sur le manoir quand tu pars. Gagne un niveau de durée hors ligne pour nous laisser plus de temps !",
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
