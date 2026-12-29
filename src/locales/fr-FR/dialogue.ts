// 法国标准法语，覆盖 fr。
// 台词池为字符串数组，随机选择与「下一句」轮换都按数组下标进行：各语言必须保持每个池的长度与顺序与简体中文一致。
// 气泡上限按 320 逻辑像素竖屏下管理员横幅气泡计算：气泡文字宽约 165px，基准 14px 字；超出 3 行时整体缩小字号。
// 角色名、称号与简介见 managers.js；帮助与引导正文见 help.js。
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: "Guide prêt. {text}",
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      "Tâches chargées. Accomplissez-les dans l’ordre pour recevoir les récompenses.",
      "Appuyez sur 「Voir · Champs」 pour rejoindre le lieu. 「？」 affiche l’instruction.",
      "Ordre initial prêt. Effectuez la première tâche.",
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ["Cadeau prêt. Procédez au retrait.", "Cadeau en attente détecté. Retrait activé."],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Robot Sui en ligne. Poste occupé.",
        "Données du poste chargées. Sui en attente.",
        "Service de nuit actif. À vos ordres.",
        "Canal interactif normal. Indiquez une opération.",
        "Service de nuit actif. Tâches disponibles.",
        "Registre reçu. Choisissez une opération.",
        "Poste confirmé. Guide en veille.",
        "Sui répond. Indiquez le besoin d’assistance.",
        "Canal prêt. Transmettez une instruction.",
        "Terminal réveillé. Sui est de garde.",
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Cadeau reçu. Consigné au registre privé. Merci.",
        "Destinataire confirmé. Sui a reçu le cadeau.",
        "Émotion enregistrée : joie. Merci.",
        "Objet reçu. Merci de votre attention.",
        "Cadeau enregistré. Réponse émotionnelle : joie.",
        "Cadeau vérifié. Merci.",
        "Don reçu. Une émotion de plus au registre de Sui.",
        "Réception par Sui terminée. Merci pour le cadeau.",
        "Cadeau identifié. Attention reçue.",
        "Réception terminée. Cadeau personnel identifié.",
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Souhait reconnu. Objet attendu reçu.",
        "Vérifié. C’est l’objet attendu. Merci.",
        "Comparaison terminée. Conforme au souhait du jour. Merci.",
        "Concordance établie. Un souhait exaucé.",
        "Souhait du jour reçu. Merci d’avoir exécuté.",
        "Recherche terminée. Objet de la liste reçu.",
        "Correspondance trouvée. Module affectif : joie.",
        "Cadeau conforme au souhait. État de joie maintenu.",
        "Objet souhaité reçu. Sui en état de joie.",
        "Souhait reconnu. Joie détectée. Merci.",
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Cadeau prêt. Procédez au retrait.",
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Retrait confirmé. Registre mis à jour.",
      // 用途：穗序在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Souhait du jour consigné au registre privé : {item}.",
        "Journal d’entretien mis à jour. Objet souhaité aujourd’hui : {item}.",
        "Sui réserve une ligne sur sa liste de souhaits : {item}.",
        "Le module affectif note une douce attente pour ceci : {item}.",
        "Souhait personnel actif. Objet attendu : {item}.",
      ],
      // 用途：合格房屋进入室内时，穗序迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        "Bienvenue, propriétaire.",
        "Maison prête. Bon retour.",
        "Intérieur optimal. Entrez.",
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          "Repas prêt. Passez à table.",
          "Plats servis. Mangez chaud.",
          "Repas servi, propriétaire.",
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          "Goûter prêt. Prenez place.",
          "Boisson prête. Reposez-vous.",
          "Thé infusé, propriétaire.",
        ],
      },
      // 用途：穗序在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          "Aucune lampe détectée ici. Le jour suffit, pensez à en poser avant le soir.",
          "Zéro luminaire relevé. La lumière du jour reste suffisante jusqu’au soir.",
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          "Luminosité faible. Mode basse lumière activé, pensez à allumer une lampe.",
          "Aucune lampe allumée ce soir. Optique nocturne enclenchée pour cette pièce.",
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          "Lampe allumée. Lumière chaude stable ; le module affectif note le calme.",
          "Éclairage intérieur doux et régulier. Le confort de la pièce est optimal.",
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          "Pluie détectée derrière la vitre. L’air intérieur reste sec et agréable.",
          "Bruit de pluie entendu dedans. Étanchéité et confort intérieur confirmés.",
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          "Imperméable vérifié étanche. Ronde de la cour sous la pluie en cours.",
          "Protection pluie intacte. Sui inspecte le jardin malgré l’averse.",
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          "Contrôle matinal terminé. Une lumière douce baigne déjà la maison.",
          "Matin clair confirmé. Sui est prête pour l’entretien quotidien.",
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          "Ciel dégagé et air sain relevés. Conditions idéales pour l’entretien.",
          "Journée claire et lumineuse. Le module affectif enregistre un état serein.",
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          "Coucher du soleil en cours. Préparation de la ronde et des lumières.",
          "Soirée claire confirmée. Sui passe doucement en mode veille du soir.",
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          "Nuit calme à l’intérieur. Mode silencieux activé pour préserver le repos.",
          "Veille nocturne stable dedans. Tous les relevés de la maison sont calmes.",
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          "Lucioles repérées dans la cour. Bruit de pas réduit pour ne pas les gêner.",
          "Lueur des lucioles consignée dehors. Le module affectif note une douce joie.",
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          "Entretien ménager en cours. Poussière et désordre traités selon le plan.",
          "Soin de la maison vérifié. Chaque recoin propre améliore le bien-être.",
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          "Zéro meuble détecté. La pièce résonne, mais le passage du balai est 100 % libre.",
          "Sol entièrement nu. Malgré l’écho, l’efficacité du ménage est maximale.",
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          "Sui ne dort pas, mais sans lit, les invités humains n’ont où se reposer.",
          "Nombre de lits : zéro. La veille me suffit, pas aux visiteurs fatigués.",
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          "Aucunes toilettes détectées. Sui s’en passe, mais vos invités seront gênés.",
          "Sanitaires absents. Le journal relève un manque critique pour le confort.",
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          "Sui se recharge bien, mais sans fourneau ni table, impossible de cuisiner.",
          "Cuisine et repas : zéro. Les humains ne peuvent pas vivre de batterie.",
        ],
      },
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ["Cadeau vérifié. En attente de retrait.", "Cadeau prêt. Confirmez le retrait."],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Heng en ligne. Terminal synchronisé.",
        "Service de nuit actif. Diagnostic normal.",
        "Poste confirmé. Spécifiez l’opération.",
        "Données du poste lues. Terminal en attente.",
        "Canal actif. Donnez votre ordre.",
        "Autodiagnostic normal. Fiche de poste chargée.",
        "Mode nuit actif. Heng de garde.",
        "Autodiagnostic terminé. Canal ouvert.",
        "Visite détectée. Tableau prêt.",
        "Terminal de nuit en ligne. En attente de demande.",
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Objet reçu. Cadeau personnel confirmé. Merci.",
        "Réception confirmée. Diagnostic… joie.",
        "Cadeau reçu. Réaction personnelle : plaisir.",
        "Objet identifié. Heng confirme la réception. Merci.",
        "Provenance vérifiée. Merci de l’attention.",
        "Cadeau personnel enregistré. Merci de votre attention.",
        "Imprévu détecté. Cadeau confirmé. Merci.",
        "Vérification terminée. Cadeau reçu.",
        "Réception terminée. Merci de votre don.",
        "Cadeau accepté. Merci d’avoir pensé à Heng.",
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Souhait de la liste reconnu. Merci de votre don.",
        "Souhait vérifié. Merci pour la précision.",
        "Concordance totale. Prévision agréablement déjouée.",
        "Objet conforme au souhait. Heng confirme la réception.",
        "Objet attendu livré. Vérification terminée.",
        "Objet de ma liste. Conforme. Merci.",
        "Concordance totale. Le module affectif vous remercie à nouveau.",
        "Souhait reconnu. Réaction de plaisir détectée.",
        "Objet souhaité reçu. Conformité confirmée. Merci.",
        "Souhait exaucé. Heng vous remercie.",
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Cadeau prêt. Interface de retrait en attente.",
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Retrait confirmé. Registre archivé.",
      // 用途：衡尺在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Paramètre de souhait calibré. Objet ciblé aujourd’hui : {item}.",
        "Compartiment de sacoche réservé pour cet objet : {item}.",
        "Le diagnostic de Heng inscrit un objet souhaité : {item}.",
        "Souhait du jour verrouillé. Objet attendu : {item}.",
        "Archive personnelle en attente de l’article suivant : {item}.",
      ],
      // 用途：合格房屋进入室内时，衡尺迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        "Bon retour, propriétaire.",
        "Contrôle normal. Entrez.",
        "Ordre vérifié. Entrez.",
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          "Repas en place. À table.",
          "Temp. optimale. À table.",
          "Service fini, propriétaire.",
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          "Thé préparé. À déguster.",
          "Temp. idéale. À boire.",
          "Goûter prêt, propriétaire.",
        ],
      },
      // 用途：衡尺在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          "Scan lumineux : zéro lampe. Le jour suffit, posez-en une avant la nuit.",
          "Aucun luminaire détecté. Luminosité diurne correcte, mais prévoyez le soir.",
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          "Lux sous le seuil. Capteurs basse lumière actifs ; allumez une lampe.",
          "Obscurité intérieure confirmée. Le diagnostic conseille d’allumer la pièce.",
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          "Puissance lumineuse stable. Lux optimaux et teinte intérieure chaleureuse.",
          "Éclairage du soir validé. Diagnostic : agréable écart de confort.",
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          "Pluie mesurée sur la vitre. L’humidité intérieure reste dans les normes.",
          "Averse extérieure relevée. Toit et vitres affichent zéro vibration anormale.",
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          "Étanchéité de l’imperméable à 100 %. Ronde extérieure sous la pluie active.",
          "Vibrations normales sous l’averse. Heng poursuit l’inspection de la cour.",
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          "Autodiagnostic matinal validé. Ciel clair et luminosité en hausse.",
          "Calibrage de l’aube achevé. Tous les paramètres du foyer sont nominaux.",
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          "Temps diurne dégagé. Aération et lumière respectent les spécifications.",
          "Zéro nuage relevé. Visibilité optimale pour le diagnostic de midi.",
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          "Angle crépusculaire atteint. Liste de ronde et d’éclairage prête.",
          "Soirée dégagée relevée. Heng calibre ses capteurs pour la garde de nuit.",
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          "Mode nuit dedans. Moteurs passés en régime silencieux pour la garde.",
          "Aucune perturbation intérieure. La surveillance silencieuse reste nominale.",
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          "Bioluminescence dehors : lucioles. Bruit moteur abaissé par précaution.",
          "Trajectoires de lucioles relevées. Vibrations réduites pour leur calme.",
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          "Routine ménagère active. Taux de poussière ramené vers zéro.",
          "Cycle d’entretien vérifié. La propreté reste strictement conforme.",
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          "Meubles : zéro. Écho prononcé, mais voies de balayage 100 % dégagées.",
          "Pièce nue mesurée. Forte réverbération, zéro obstacle au nettoyage.",
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          "Zéro lit détecté. Heng ne dort jamais, mais les humains ont besoin de repos.",
          "Module de sommeil absent. Les visiteurs humains n’ont aucun lieu de repos.",
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          "Aucunes toilettes au relevé. Heng s’en passe, mais la note d’habitat chute.",
          "Sanitaires absents. Le diagnostic signale un fort embarras pour les invités.",
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          "Ni fourneau ni table. Heng se branche ; les humains doivent manger.",
          "Modules repas : zéro. Impossible de recharger un invité sur secteur.",
        ],
      },
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, avant de filer, n’oublie pas ton cadeau !",
        "Ton cadeau est prêt ! On commence par ça ?",
        "À ton tour de recevoir un cadeau ! Passe me voir !",
        "Une fois libre, pense à passer prendre ton cadeau.",
        "Ton cadeau est prêt, il ne manque plus que toi !",
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! On fait le tri dans tes priorités ?",
        "Doucement ! Tu as trois choses à me dire à la fois ?",
        "Souffle un peu, bois un coup. Qu’est-ce qui presse ?",
        "Deux demandes à la fois ? Je demande laquelle peut attendre.",
        "Ça t’arrive aussi de vouloir commencer par la fin ?",
        "Pas touche à la pile, j’en aurais pour des heures à trier !",
        "Un jour, j’ai couru après deux fiches emportées par le vent !",
        "Du changement ? Raconte, on va mettre ça en ordre !",
        "J’écris si vite que même moi, j’ai du mal à me relire !",
        "Fini ou pas, viens donc te poser un peu !",
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est pour moi ? Moi qui croyais à une nouvelle demande !",
        "Je pose ma plume… Voilà, j’accepte avec joie !",
        "Tu m’as fait une place dans ton planning ! Merci !",
        "Je l’accepte ! Ça me fera un joli souvenir à noter.",
        "Merci ! Je mets ça tout en haut de ma liste.",
        "Je voulais te dire quoi, déjà ? Ah oui, merci !",
        "Une surprise ! Ça me change des fiches à trier !",
        "Tu as choisi ça toi-même ? Merci mille fois !",
        "Tu me devances ! Je voulais justement te faire un cadeau !",
        "Ton cadeau me fait plaisir ! Viens t’asseoir un peu.",
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh, pile ce que je voulais ! Tu as réussi à le trouver !",
        "Chut… Laisse-moi admirer ton cadeau un instant.",
        "Je notais ça en bas de page, pour quand j’aurais le temps…",
        "Quelle surprise ! J’en oublie le programme du jour !",
        "Tu as pensé à mon petit souhait ! Merci beaucoup !",
        "Oh, dans ma joie, j’en oublie de te dire merci !",
        "J’en tremble un peu… Hé, me regarde pas comme ça !",
        "Je pensais aller le chercher, et tu l’as déjà trouvé !",
        "Je le note ! Même à cent ans, cette page me fera sourire.",
        "Je te dois une fière chandelle ! Hop, en tête de liste !",
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend, passe dès que tu peux !",
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu as reçu ton cadeau ! Hop, je raye ça de ma liste.",
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends l’air. À force de trier, je voyais tout flou !",
        "Si les agneaux faisaient la queue, quel plaisir de les compter !",
        "J’observe les passants. Je repère vite les heures de pointe !",
        "J’aimerais un banc ici pour qu’on souffle après le travail.",
        "Tu crois qu’on peut être en retard quand on gère les horaires ?",
        "Regarde devant toi ! À lire mes fiches, j’ai heurté un arbre.",
        "Chut, j’ai encore deux fiches dans ma poche. Ça reste entre nous !",
        "Marcher un peu, ça m’éclaircit les idées pour organiser le travail.",
        "Devine ce que j’ai mis en tête de liste ! Hé hé, je dirai rien.",
        "Un tour dans la cour et je vois tout de suite qui fait quoi !",
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Trois couches de papier huilé ! Mes fiches resteront au sec.",
        "La pluie calme la cour. J’en profite pour trier mes fiches.",
        "Il faut du temps pour éviter les flaques ! Gardons un peu de marge.",
        "Laissons aux gens le temps d’arriver. Sous la pluie, on glisse vite !",
        "La pluie qui tambourine, on dirait qu’on me réclame une fiche !",
        "Pas d’imper ? Mets-toi à l’abri, rien ne presse !",
        "Même sous la pluie, je pense déjà aux priorités de demain.",
        "Ma capuche goutte ! Pour écrire, je dois pencher la tête.",
        "Si les coursiers passent sous la pluie, je prévois des serviettes !",
        "Attendons la fin de l’averse. Une fiche trempée, c’est illisible !",
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Même débordée, je fais mon vœu ! Aujourd’hui : {item}.",
        "Devine ce que j’ai noté tout en bas de ma liste… {item} !",
        "{item}… Rien que d’y penser, j’ai du cœur à l’ouvrage !",
        "{item}… C’est un souhait, pas une tâche, hein !",
        "À mon tour de faire un vœu ! J’ai noté ceci : {item}.",
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Passe quand tu as un moment.",
        "Une petite affaire personnelle… Ton cadeau est prêt.",
        "Ton cadeau t’attend ici. Viens donc le chercher.",
        "Ton cadeau figure au programme du jour. Passe me voir.",
        "Merci pour ton cadeau. Accepte le mien, à ton tour.",
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Bonjour ! Tu as une demande ou tu passes me saluer ?",
        "Un instant, je finis cette ligne… Voilà, je t’écoute.",
        "Quand on me dit « demain », je demande toujours à quelle heure.",
        "L’encre a bavé… Je vais recopier la page au propre.",
        "J’ai relu trois fois hier. C’est moi qui avais mal écrit.",
        "Quand tu dis « ça », tu peux me montrer de quoi tu parles ?",
        "Assieds-toi ! Sans mon registre, je suis moins sérieux.",
        "Ma plume manque d’encre… Tu en aurais une de rechange ?",
        "Plus j’approche de la fin, plus je relis avec soin.",
        "Je relis chaque correction pour éviter les contradictions.",
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, pour moi ? Le temps de refermer mon registre…",
        "Merci ! Je note la date ? Ah, pardon, un réflexe !",
        "Bien reçu… Enfin, je voulais dire merci, ça me touche.",
        "Merci. Je tiens à noter ton geste, avec la date.",
        "Je note ça dans mon carnet à moi, pas dans les comptes.",
        "J’ai l’air un peu raide ? En fait, je suis ravi.",
        "Merci. Même sans le noter, je me souviendrai de ce jour.",
        "Je m’attendais à une correction… Quelle belle surprise !",
        "J’ai bien reçu ton cadeau. Merci de l’avoir choisi pour moi.",
        "Merci d’avoir fait le détour. Je te revaudrai ça, promis.",
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "J’ai vérifié de tête. Oui, c’est bien ce que je voulais !",
        "Tu te souviens de mon souhait avec une telle précision ?",
        "Je reprends mon souffle et je vérifie… Oui, c’est bien ça !",
        "J’avais noté ce souhait au dos du carnet, puis je l’ai rayé…",
        "Je perds rarement mes mots… Merci, vraiment.",
        "Tu as si bien retenu mon souhait que j’en suis tout gêné.",
        "Je l’avais sur ma liste d’achats. Je peux le rayer !",
        "Où est ma plume ? J’en oublie tout, tellement je suis ravi !",
        "Trop heureux pour un discours. Alors, dix fois merci !",
        "Je vais corner cette page pour ne jamais oublier ce jour.",
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Passe dès que tu as un moment.",
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Ton cadeau est entre tes mains. Me voilà rassuré.",
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je note la météo. J’aime consigner chaque changement de temps.",
        "J’ai fermé mon registre avant de sortir. Il faut bien souffler, non ?",
        "Un tour du manoir, ça prend combien de temps ? Je vais minuter.",
        "Les sillons bien droits, côte à côte, ça m’apaise.",
        "Faut-il aussi compter mes pas ? Hum… Je vais faire une exception.",
        "Je profite de la balade pour revoir le programme du jour.",
        "Tu prends l’air aussi ? On fait un bout de chemin ensemble ?",
        "C’est plus fort que moi, je compte toujours les caisses bien alignées.",
        "Je cherche une pierre plate pour m’asseoir… et poser mon carnet.",
        "Oh, j’ai oublié une fiche… Ah non, je l’ai bien notée.",
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "J’ai boutonné mon imper jusqu’en haut pour rester au sec.",
        "Mon registre est bien à l’abri sous mon imper.",
        "L’encre bave par temps humide. Je suis passé au crayon.",
        "La pluie rend le chemin glissant. Mieux vaut éviter les flaques.",
        "À quelle heure la pluie a-t-elle commencé ? Je voudrais le noter.",
        "Si la pluie brouille l’encre, comment vais-je me relire ?",
        "Sous la pluie, j’aime qu’on me répète l’heure convenue.",
        "Le parapluie a du style, mais l’imper me laisse les mains libres.",
        "Les flaques déforment les reflets. Je les regarde quand même.",
        "Même sous la pluie, je tiens à finir ma promenade habituelle.",
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ai une petite faveur à te demander… Voici mon vœu : {item}.",
        "Tu arrives à lire au dos du carnet ? J’ai noté ceci : {item}.",
        "Laissons le travail de côté. Mon souhait du jour : {item}.",
        "{item}… Si tu en trouves, tu penseras à moi ?",
        "J’ai été assez clair ? Voici ce qui me ferait plaisir : {item}.",
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Un instant, je tiens à vous remettre votre cadeau moi-même.",
        "Votre cadeau est prêt. Acceptez-le, je vous en prie.",
        "À mon tour de vous gâter. Passez quand vous pourrez.",
        "Votre geste m’a touchée. À mon tour de vous faire plaisir.",
        "Passez prendre un thé et repartez avec votre cadeau.",
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Entrez donc. Après la marche, prenez le temps de souffler.",
        "Oh, mes clés se sont emmêlées… Un petit instant.",
        "La recrue est encore timide, mais quel entrain au travail !",
        "Un ruban dans mon album et je retrouve ma page en un clin d’œil.",
        "Vous avez mangé ? Il reste de la soupe chaude, vous savez.",
        "Si quelqu’un va mal, je l’invite à se reposer avant tout.",
        "Faites comme chez vous ! Le thé vient d’infuser.",
        "La porte de l’est accroche un peu. Je la ferai réparer.",
        "Quelle bonne mine ! Vous avez eu une bonne nouvelle ?",
        "Soleil ou pluie ? Pour ma part, je préfère la pluie.",
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Merci, je le prends des deux mains.",
        "Quelle délicate attention… Cela me plaît énormément.",
        "Moi qui gâte tout le monde, ça me fait tout drôle.",
        "Vous avez pris le temps de choisir, ça me touche déjà.",
        "Merci de tout cœur, je n’oublierai pas votre geste.",
        "Quelle émotion ! J’ai failli lâcher mes clés.",
        "Quelle gentillesse… J’en parlerai à toute l’équipe.",
        "Vous avez du goût ! Votre cadeau me plaît beaucoup.",
        "Merci de penser à moi. Un thé avant de partir ?",
        "Avec joie. La prochaine fois, une visite me suffira !",
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est ce que j’espérais. Merci d’y avoir pensé.",
        "Pardonnez-moi, j’en ai oublié de vous remercier !",
        "Mes souhaits comptent pour vous… Ça me fait très plaisir.",
        "Je vais m’asseoir pour admirer votre cadeau au calme.",
        "Comment vous remercier ? Et voilà que je rougis…",
        "C’est encore mieux que ce que j’espérais !",
        "Je pensais choisir moi-même une fois libre…",
        "Je l’écrirai dans mon journal pour revivre cette joie.",
        "Vous avez retenu mon souhait… J’en suis toute confuse.",
        "Quelle merveilleuse journée, vraiment… Merci du fond du cœur.",
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Votre cadeau vous attend. Passez quand vous pourrez.",
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Mon cadeau est à vous. Tenez-le bien en chemin.",
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je fais le tour de l’équipe pour voir qui aurait besoin d’aide.",
        "Avec des fleurs au bureau, quel plaisir de feuilleter mon album !",
        "Mes clés tintent à chaque pas. On m’entend venir de loin !",
        "Dehors, on oublie de boire en travaillant. Je le rappelle souvent.",
        "Un peu de repos ? Prenez aussi soin de vous.",
        "Tiens, mon album montre la cour telle qu’à votre arrivée.",
        "J’aime entendre les rires de l’équipe. Ça me rassure.",
        "Prenons notre temps, chaque recoin mérite le détour.",
        "La porte de l’Entrepôt grince. Je vais huiler les gonds.",
        "Aux beaux jours, si on mangeait tous ensemble dans la cour ?",
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Depuis l’enfance, le son de la pluie m’apaise.",
        "Mon vieil imper prend un peu l’eau aux manches. Rien de grave.",
        "Si quelqu’un prend la pluie, qu’il se change d’abord.",
        "La pluie sur le toit de l’Entrepôt… Quelle jolie musique !",
        "Prenez mon bras… Mais c’est à moi de vous soutenir !",
        "J’espère que l’équipe fait attention, ça glisse dehors.",
        "J’aime préparer de la soupe au gingembre pour qui rentre trempé.",
        "Sous la pluie, les couleurs du manoir s’assombrissent comme un lavis.",
        "L’eau de pluie recueillie sous l’auvent est idéale pour les fleurs.",
        "Ne restez pas sous la pluie. Abritez-vous sous un auvent.",
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          "Je rassemble les feuilles pour le compost. Rien ne se perd.",
          "Une cour propre, c’est plus agréable pour toute l’équipe.",
          "Je balaie d’abord les bords du chemin pour laisser le passage libre.",
          "Ce balai neuf bruisse doucement et tient bien en main.",
          "Un pas de côté, je vous prie, pour épargner vos souliers.",
          "Je balaie chaque jour. Les visiteurs voient qu’on y tient.",
          "Ce balai me rappelle toujours mes débuts au manoir.",
          "On veut me prendre le balai, mais j’aime le faire moi-même.",
          "Une allée bien propre, c’est plus agréable pour nos invités.",
          "Je termine ce coin et je vous invite à prendre un thé.",
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ose à peine l’avouer… Mon souhait du jour : {item}.",
        "{item}… Si vous en trouvez, penserez-vous à moi ?",
        "J’ai noté une petite envie dans mon album : {item}.",
        "Je pense toujours aux autres. Pour moi, j’aimerais ceci : {item}.",
        "Vous savez ce qui me ferait bien plaisir ? {item}.",
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, n’oublie pas de passer prendre ton cadeau aujourd’hui !",
        "Attends, regarde un peu ce que je t’ai préparé !",
        "Approche ! Devine ce que je t’ai déniché comme cadeau !",
        "Tu me gâtes, à mon tour ! Tiens, c’est pour toi.",
        "Ton cadeau est prêt. Viens vite me dire s’il te plaît !",
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Hé, si on traçait un chemin, tu le ferais mener où ?",
        "Sur cent pas, je me trompe de combien, à ton avis ?",
        "Un terrain se libère, tu en fais quoi ? J’ai des idées !",
        "Hier, quelle discussion avec les voisins ! J’en ai appris !",
        "Le plan s’enroule tout seul. Tu me tiens un coin ?",
        "Quoi de neuf ces temps-ci ? Viens donc me raconter !",
        "J’ai une idée géniale ! Écoute avant de dire non, hein !",
        "Ce petit trait sur le plan m’a coûté des kilomètres !",
        "Pile à temps ! Une nouvelle tenue, ça me donnerait du chic ?",
        "Un chemin en lacets pour profiter de la vue, ça te dit ?",
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, pour moi ? Alors je vais pas me faire prier !",
        "Tu penses à moi et tu me fais la surprise en prime !",
        "Merci ! Je vais dire à tout le monde comme tu me gâtes !",
        "Super choix ! Franchement, je dois saluer ton coup d’œil !",
        "Moi qui voulais te montrer mon plan, tu m’as devancé !",
        "Quel goût ! Je savais qu’on s’entendrait bien !",
        "Exprès pour moi ? Eh bien, j’accepte avec fierté !",
        "Joli cadeau ! Tu as le chic pour les choisir !",
        "Merci mille fois ! Le prochain verre, c’est pour moi !",
        "Ha, j’en oublie même mes plans ! Merci !",
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh ! Tu as retenu mon souhait ! Ça, c’est de l’amitié !",
        "J’en rêvais depuis un bail ! T’as fait vite !",
        "Laisse-moi voir… Hé, c’est bien ce que je voulais !",
        "Ah bravo, j’en oublie le beau discours que j’avais préparé !",
        "Là, je t’en dois une belle ! Mets ça sur mon ardoise !",
        "Je voulais choisir moi-même et tu m’as devancé !",
        "Tu as trouvé ! Je vais pouvoir m’en vanter partout !",
        "Bouge pas, je veux graver ce moment… Voilà, merci !",
        "Je vais dire à tout le monde à quel point tu me connais !",
        "Côté cadeaux, tu gagnes ! Pour mesurer, c’est moi l’as !",
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt, viens admirer mon bon goût !",
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Alors, ce cadeau que tu viens de recevoir ? J’ai bon goût ?",
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Tu te balades aussi ? Ça tombe bien, j’ai une idée !",
        "Les champs, en rang ou en cercle ? Moi, je vote pour un rang !",
        "Un abri à l’entrée de la mine, tu en dirais quoi ?",
        "Si je demandais son avis à un agneau, il voudrait plus d’herbe !",
        "Tiens, en mesurant la cour à pied, je trouve trois pas de plus !",
        "Un nuage en forme de carte, t’as vu ? J’ai failli le dessiner !",
        "Viens bavarder en marchant, les bonnes idées viennent comme ça !",
        "À l’Entrepôt, il faut que deux chariots puissent se croiser !",
        "Des bancs en chemin, ça donnerait envie de se promener, non ?",
        "Dis, pour dessiner tout le manoir, tu te placerais où ?",
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Même sous la pluie je vérifie si les rigoles font leur boulot !",
        "Mon imper est trop grand, il claque au vent comme une voile !",
        "J’ai failli plonger dans une flaque ! Ouf, le plan est intact !",
        "Sous cette pluie, comment mesurer ou déplier un plan ? Je trépigne !",
        "La pluie révèle les creux ! Hop, un peu de gravier et c’est réglé !",
        "Qui fait le plus de bruit, la pluie ou moi ? Réponds franchement !",
        "Un temps parfait pour parler des plans du manoir autour d’un thé !",
        "Une carte pour circuler les pieds au sec, ça servirait, non ?",
        "Ma capuche glisse sur mes yeux… Tu me la remets ?",
        "Après l’averse, la cour sera nette comme un plan tout neuf !",
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          "Je balaie dans le sens du vent, c’est moitié moins d’effort !",
          "Si une dalle dépasse, je la repère à coup sûr en balayant !",
          "Ha ! Une idée m’est venue en balayant… Tu veux l’entendre ?",
          "J’ai tout balayé, défense de… Bah, faut bien passer !",
          "Les feuilles révèlent le sens du vent. Pratique pour mes plans !",
          "Sur un sol bien balayé, mes lignes de mesure se voient mieux !",
          "Tu veux aider ? On se lance un défi de vitesse et de propreté ?",
          "Balayer cette cour, c’est plus crevant que tracer un plan !",
          "Si les feuilles s’entassent dans un coin, c’est à l’abri du vent !",
          "Je termine ici et je te montre mon grand plan d’hier !",
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Franchement, je rêve de ça : {item} !",
        "Devine ce qui me ferait plaisir… {item} !",
        "Dis, si je mettais ça sur ma liste de souhaits ? {item} !",
        "{item}… J’y pensais si fort que j’ai failli perdre le compte !",
        "Allez, je fais un vœu ! {item}… Ça me plairait bien !",
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Attends, pars pas ! J’ai un cadeau pour toi !",
        "Vite, viens ! J’ai trop hâte de te donner ton cadeau !",
        "L’agneau et moi, on t’attend pour ton cadeau !",
        "À moi de te faire un cadeau ! Pas de refus, hein !",
        "Je garde l’agneau et toi, tu prends ton cadeau !",
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Regarde comme mon agneau est sage dans mes bras !",
        "Parle tout bas à mon agneau, tu vas lui faire peur !",
        "Quand mon agneau bêle comme ça, je sais qu’il a faim !",
        "Devine où le foin s’accroche le plus ? Dans mes cheveux !",
        "Tu veux caresser mon agneau ? Tout doux, le long du dos…",
        "Deux agneaux identiques, tu les appellerais comment ?",
        "Mon agneau adore mâchouiller les coins de mon tablier !",
        "Agneaux ou veaux ? Interdit de dire les deux !",
        "Si mon agneau bêle en te voyant, il te dit bonjour !",
        "Un jour, j’ai couru en rond après un poussin… En vain !",
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Waouh, pour moi ? Je vais frimer devant mon agneau !",
        "Merci ! Regarde, petit agneau, mon super cadeau !",
        "Hé hé, ton cadeau me donne un de ces sourires !",
        "Entre l’agneau et ton cadeau, il me manque deux bras !",
        "Quelle surprise ! Comment t’as eu cette idée ?",
        "J’avais un coup de mou et hop, me revoilà en forme !",
        "Dès que mon agneau grossit, je te le montre en premier !",
        "J’étais si contente que j’ai failli oublier de te dire merci !",
        "Je vais raconter ça à mon agneau ! Deux fois, même !",
        "J’accepte avec joie ! Quelle super journée !",
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Aaaah ! Je rêve pas ? C’est pile ce que je voulais !",
        "Waouh, comment tu as choisi ? Dis, je veux apprendre !",
        "Je vais pleurer de joie… Oh non, l’agneau me regarde !",
        "Tu as pensé à mon petit souhait ? C’est adorable !",
        "Je saute deux fois de joie… Voilà, merci mille fois !",
        "Regarde, petit agneau, mon vœu s’est réalisé !",
        "Un câlin ? Sinon je serre mon agneau très fort !",
        "Oh là là, je vais rire jusque dans mes rêves !",
        "Je pensais devoir attendre longtemps… Merci, merci !",
        "C’est mon cadeau préféré de toute l’année !",
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend, viens vite !",
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Ça y est, tu l’as ! Il te plaît, mon cadeau ? Raconte !",
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "J’en ai porté, des agneaux qui font la pause après deux pas !",
        "Un nuage tout rond ? J’ai envie de lui dessiner des cornes !",
        "Chaque mouton a un nom ! Je te les dis ? La liste est longue !",
        "Comment les poissons réclament à manger ? Ils bêlent pas, si ?",
        "Un agneau choisirait le chemin où l’herbe est la plus tendre !",
        "Quand l’agneau me lèche la main, ça chatouille, je ris à chaque fois !",
        "J’adore l’odeur de l’herbe ! Ça donne envie de se rouler dedans !",
        "Un trèfle à quatre feuilles à l’oreille de l’agneau… Trop chou !",
        "Tu crois que le bruit du wagonnet ferait sursauter mon agneau ?",
        "Tu viens voir les agneaux ? Je te montre comment les caresser !",
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "J’aimerais tant écouter la pluie, mon agneau dans les bras !",
        "Tu crois que mon agneau me reconnaîtrait sous mon imper ?",
        "Oups, une flaque ! Hé hé, j’adore faire des éclaboussures !",
        "S’il tonne, je serrerai mon agneau contre moi pour le rassurer !",
        "Plic, ploc sur ma capuche… J’adore ce bruit !",
        "Pas d’imper ? Vite, à l’abri avant de prendre une douche !",
        "La laine mouillée pèse lourd ! Je vais abriter les agneaux.",
        "L’herbe sent pas pareil sous la pluie, t’as remarqué ?",
        "Tu crois que les agneaux rêvent aussi de sauter dans les flaques ?",
        "S’il y a un arc-en-ciel, je le montre à mon agneau !",
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table, à table ! Doucement, on se bouscule pas !",
          "Mangez doucement, mes petits ! Je vais en remettre !",
          "Petit gourmand, viens me montrer si t’as du foin sur le nez !",
          "Le petit n’arrive pas à passer ! J’en sème aussi sur le côté !",
          "J’en mets partout, sinon les gros raflent tout !",
          "Tu veux essayer ? Ouvre la main et lance tout doux, comme moi !",
          "Ce petit bruit quand ils croquent, je l’écouterais toute la journée !",
          "Un bêlement après le repas, ça veut dire merci ! Je parle mouton !",
          "Mangez bien, mes petits, pour devenir grands et costauds !",
          "Quand ils lèchent les miettes dans ma main… Aïe, ça chatouille !",
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Aujourd’hui, mon rêve, c’est ça : {item} !",
        "J’ai confié mon souhait à mon agneau ! {item} !",
        "{item}… Je ferais trois tours sur moi-même de joie !",
        "À moi de faire un vœu ! Voilà ce que je veux : {item} !",
        "Hé hé, je te confie un secret… Je rêve de ça : {item} !",
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Passe prendre ton cadeau aujourd’hui, si t’es dans le coin.",
        "J’ai ton cadeau. Oublie pas de passer aujourd’hui, hein.",
        "Ton cadeau t’attend toujours ici, tu sais.",
        "Ton geste m’a touché. À moi de te gâter, viens voir.",
        "Ton cadeau est prêt. Fais-moi signe en passant.",
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Assieds-toi, la paille est bien tendre.",
        "Quand les bêtes vident l’auge, ça m’ouvre l’appétit.",
        "Tu me tiens la porte ? La charnière a du jeu.",
        "Par grand soleil, les bêtes aiment l’ombre. Moi aussi !",
        "T’as mangé ? Tiens, une patate rôtie au feu.",
        "J’ai tressé ces rênes à temps perdu. Touche, c’est souple.",
        "Une brosse dans le dos et ça grogne d’aise, c’est drôle.",
        "Rien ne presse, va. On a le temps de causer.",
        "S’il pleut la nuit, je me lève pour vérifier le toit.",
        "Certains moutons tiennent à leur coin à eux. Têtus, va !",
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Ha ha, un cadeau pour moi ? Fallait pas, entre nous !",
        "Merci ! Je suis plus doué pour le foin que pour les cadeaux.",
        "Oh, un beau cadeau, ça ! Merci bien, c’est gentil.",
        "Je parle pas bien, mais ça me va droit au cœur.",
        "Si je chantonne, le vieux bœuf va se demander pourquoi !",
        "Ça réchauffe le cœur qu’on pense à moi. Merci !",
        "Tu me gâtes trop pour un simple gardien de troupeau.",
        "J’accepte ! La prochaine fois, patates rôties à volonté !",
        "Ça, c’est tout à fait à mon goût !",
        "Merci ! Prends un tabouret et souffle avant de filer.",
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Ha ha ! Ça me fait drôlement plaisir !",
        "Ben dis donc, t’as trouvé pile ce que je voulais !",
        "T’as vraiment pensé à mon petit souhait !",
        "Regarde-moi ce sourire ! J’en ai de la chance !",
        "Je songeais à passer au marché… Un trajet d’économisé !",
        "Je vais chantonner en allant nourrir les bêtes !",
        "Une amitié pareille, ça vaut tout l’or du monde !",
        "Je suis plus heureux qu’un vieux bœuf dans l’herbe tendre !",
        "J’ai pas les mots, mais là… je suis comblé.",
        "Un vieux souhait qui se réalise… Merci, hein.",
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai ton cadeau ici. Passe aujourd’hui, quand tu peux.",
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu tiens bien ton cadeau ? Regarde où tu mets les pieds.",
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "J’aime bien flâner au soleil. Toi aussi ?",
        "Un tour de cour au pas des bêtes, ça me va, ha ha !",
        "Un mouton repu dans l’herbe, ça sait profiter de la vie !",
        "À tresser des rênes sous un arbre, je vois pas passer les heures.",
        "On marche doucement, va. On en profite pour causer.",
        "Je ramasse des galets pour caler mes cordes quand je tresse.",
        "Je coupe l’herbe tendre. Les tiges dures, les bêtes en veulent pas.",
        "L’odeur du foin sec, ça me donne envie de dormir contre la meule.",
        "Au premier bruit du wagonnet, les oreilles se dressent. Ça passe.",
        "Besoin de souffler ? Trouvons un coin pour nous poser.",
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut, faut penser à laisser un coin sec aux bêtes.",
        "Mon imper serre aux épaules. Bah, il a déjà tenu un an.",
        "La pluie, ça a du bon. La terre boit et l’herbe pousse.",
        "J’ai remis les tuiles en place, la pluie peut toujours tomber.",
        "Toi aussi, tu sors sous la pluie ? Les grands esprits se rencontrent !",
        "Va doucement dans la boue, ça glisse drôlement.",
        "Ce bruit me donne envie d’un somme dans la paille…",
        "Je veille à garder la litière sèche. Faut dormir à son aise, hein.",
        "À l’abri, je te ferai rôtir une patate pour te réchauffer les mains.",
        "Les ronds de pluie dans les flaques, ça me calme, tu sais.",
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table, les agneaux ! Du calme, y en a pour tout le monde !",
          "J’en jette plus loin pour ceux qui aiment manger à l’écart.",
          "J’aime les entendre mâcher leur foin. Ce bruit me rassure.",
          "C’est là qu’on voit qui manque d’appétit. Faut ouvrir l’œil.",
          "Y a des gourmands qui en redemandent même le ventre rond.",
          "Tu veux essayer ? Détends le poignet et lance doucement.",
          "À les voir manger de si bon cœur, c’est moi qui vais avoir faim !",
          "Pas de bousculade, chacun aura sa part !",
          "Après ce repas, on va les laisser se reposer un peu.",
          "Je lance dos au vent pour éviter le foin dans les yeux !",
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Tiens, je pensais justement à ça : {item}.",
        "{item}… Si t’en vois en route, tu penseras à moi ?",
        "{item}… Rien que d’y penser, j’en souris tout seul.",
        "En tressant mes rênes, je ne pensais qu’à ça… {item}.",
        "Je te confie une petite envie, entre nous : {item}.",
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Je t’ai préparé un cadeau. Passe aujourd’hui, d’accord ?",
        "On parlera de fleurs quand tu viendras pour ton cadeau ?",
        "À mon tour de te gâter… Viens voir si ça te plaît.",
        "J’ai ton cadeau avec moi. Passe aujourd’hui si tu peux.",
        "J’ai pris le temps de choisir ton cadeau… Tu viens voir ?",
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Sur le talus, attention aux pousses sous tes pieds…",
        "J’aime voir les feuilles se déplier d’un jour à l’autre.",
        "La rosée du matin mouille vite les chaussures…",
        "Un rang pousse moins vite ? Je vérifie si la terre est sèche.",
        "Si une feuille jaunit au bout, je cherche pourquoi.",
        "J’aime voir les pousses se redresser au soleil.",
        "Tu as vu une graine germer ? Une racine blanche sort d’abord.",
        "Des encoches sur les feuilles ? Je cherche les insectes.",
        "Je compte deux fois pour ne rater aucune petite pousse.",
        "Tu aimes le bruissement des vagues de blé sous le vent ?",
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Attends, j’ai de la terre sur les mains…",
        "Merci… J’aime tant les surprises comme celle-ci.",
        "Je vais d’abord me laver les mains, pour ne rien salir.",
        "C’est comme découvrir une fleur qui vient d’éclore…",
        "Merci… Ça fait du bien qu’on pense à moi.",
        "Tu as si bien choisi… Tu y as beaucoup réfléchi ?",
        "J’accepte. Je vais savourer cette joie longtemps…",
        "Quand je suis si heureuse, les mots me manquent… Merci.",
        "Moi qui pensais vivre une journée ordinaire… Quelle surprise !",
        "Ta visite au milieu de tout ça me réchauffe le cœur.",
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "J’ai vu tout de suite que c’était ce que j’espérais…",
        "Même ce tout petit souhait, tu l’as exaucé…",
        "Laisse-moi regarder… C’est bien ce que je voulais !",
        "Rien que d’y penser, j’en souriais en secret…",
        "Comment te remercier ? J’en ai les larmes aux yeux…",
        "Ça réchauffe le cœur, un souhait qui se réalise.",
        "Quelle joie… Comme une graine qui germe enfin !",
        "Merci… C’est mon plus beau jour de la saison.",
        "Je pensais chercher ça moi-même après le travail…",
        "Un cadeau qui me plaît tant… Mon cœur bat plus vite.",
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. N’oublie pas de passer aujourd’hui.",
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Mon cadeau est à toi… J’espère qu’il te plaît aussi.",
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Au bord des champs, je m’arrête pour guetter les pousses.",
        "Le vent bruisse dans le blé et chante dans les feuilles… Tu entends ?",
        "En marchant, j’observe les nuances de la terre, du clair au foncé.",
        "Une coccinelle s’est posée sur ma manche. Je l’ai laissée là…",
        "Un nuage léger pose comme un voile sur les jeunes feuilles au soleil.",
        "De tout près, la mousse ressemble à une forêt miniature…",
        "Allons doucement, il y a peut-être des fleurs au bord du chemin.",
        "Je regarde sous les feuilles. Les œufs des insectes s’y cachent bien.",
        "Je me demandais… Si tu avais un peu de terre, tu sèmerais quoi ?",
        "Toi aussi, tu aimes flâner dans la cour ? C’est si paisible…",
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut… Si l’eau pénètre bien, les pousses auront de quoi boire.",
        "Ma capuche est trop grande, elle me tombe sur les yeux.",
        "Écoute… La pluie sonne autrement sur les feuilles et sur la terre.",
        "Quand il pleut, je crains que l’eau des creux ne noie les racines.",
        "Après une bonne pluie, j’ai hâte de voir les pousses sortir de terre.",
        "Mes chaussures sont pleines de boue… Au moins, la terre est humide.",
        "Les vers sortent parfois sous la pluie. Attention où tu marches…",
        "Une pluie fine s’infiltre doucement jusqu’aux petites racines.",
        "J’aime le vert lumineux des feuilles lavées par la pluie.",
        "Sous la pluie, les champs sentent la terre fraîchement retournée.",
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          "J’arrose au pied des plants sans mouiller les jeunes feuilles.",
          "J’incline l’arrosoir et la terre boit goutte à goutte.",
          "Je touche la terre avant d’arroser. Là où elle sèche vite, je veille.",
          "J’aime voir les feuilles flétries se redresser après l’arrosage.",
          "Combien de plants par arrosoir ? Ça dépend si la terre est sèche.",
          "Tu entends ? On dirait que l’arrosoir parle aux pousses.",
          "Je dois m’accroupir pour entendre l’eau pénétrer la terre.",
          "Si les feuilles pendent, je tâte la terre avant d’arroser.",
          "Tu veux essayer ? Garde le bec bas pour ne pas coucher les pousses.",
          "J’aime voir la terre foncer doucement à mesure que l’eau pénètre.",
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "… Tu sais ce qui me ferait plaisir ? {item}.",
        "J’y ai réfléchi au champ… Je rêve toujours de ça : {item}.",
        "{item}… Ce serait comme voir éclore une fleur tant attendue.",
        "Ne ris pas… Ça me trotte dans la tête depuis des jours : {item}.",
        "Les pousses espèrent la pluie et moi… {item}.",
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Viens le prendre aujourd’hui, hein.",
        "J’ai un cadeau pour toi. Va pas l’oublier aujourd’hui !",
        "Prends ton cadeau en passant, ça t’évitera un trajet.",
        "Je vais pas toujours recevoir sans donner. Tiens, pour toi !",
        "Ton cadeau est prêt, passe dès que t’as deux minutes.",
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Gaffe aux pousses dans les champs, ce serait du gâchis !",
        "Le manche de ma houe bouge. Je le serre avec ma ficelle.",
        "J’ai dû repêcher mes graines une à une dans le fossé !",
        "Un panier neuf ? Rapiécé, le vieux tiendra trois ans !",
        "Une manche qui s’effiloche, faut vite la recoudre.",
        "Mes graines de l’an dernier valent bien celles du marché !",
        "Assieds-toi, on peut causer ou juste souffler un coup.",
        "Un vieux chiffon lavé, ça sert encore à essuyer la houe.",
        "Je garde mes graines dedans. Pas de course s’il pleut !",
        "Je perds pas une miette de pain. Quel boulot, le blé !",
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Exprès pour moi ? Pas trop cher, j’espère ? J’accepte !",
        "Fallait pas te donner ce mal… Merci bien !",
        "Je tiens à mes affaires, encore plus à ton cadeau !",
        "T’as choisi ça pour moi, je vais pas le gâcher !",
        "Je gaspille pas une graine, encore moins ton cadeau !",
        "Tant de peine pour moi… Je râle, mais ça me fait plaisir !",
        "Un bon cadeau, ça ! Je le prends sans chichi.",
        "Merci ! J’ai pas les mots, mais ça me touche.",
        "T’as mieux choisi que moi au marché, dis donc !",
        "J’accepte ! Un jour, je t’aiderai à choisir tes graines.",
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "J’ai lorgné ça au marché sans jamais ouvrir ma bourse !",
        "Pile ce que je voulais ! Ça valait le coup d’attendre !",
        "Ben dis donc, chapeau ! Merci, j’oublierai pas.",
        "Je faisais encore mes comptes, et voilà ton cadeau !",
        "Ça t’a pas coûté trop cher ? Je m’en voudrais.",
        "Je pensais à mes sous et toi, tu pensais à mon souhait !",
        "J’hésitais depuis des jours à me l’offrir. Merci bien !",
        "Hé hé, ça me fait chaud au cœur, tu sais.",
        "J’ai plus à y penser jour et nuit… Un grand merci !",
        "Un cadeau qui me plaît tant, je vais rien en gâcher !",
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai ton cadeau. Passe quand t’as deux minutes.",
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Maintenant que t’as ton cadeau, le perds pas en route !",
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je regarde par terre en marchant. Si une graine traînait là ?",
        "Une brique cale le panier. Cassée, elle sert au chemin !",
        "Le fumier de mouton bien composté, y a pas meilleur engrais !",
        "Composte les herbes du bassin, tu économiseras sur l’engrais !",
        "Du soleil et un peu de vent, ça sèche les graines sans effort.",
        "Même une chute de corde, ça sert à attacher la clôture !",
        "Le gravier, c’est pour les trous du chemin, pas pour le fossé !",
        "Je cherche où caser un sillon de plus, même dans un recoin.",
        "Je renoue mes lacets de suite. S’ils cassent, faut en racheter !",
        "Par beau temps, j’étale mes graines sur une vieille natte au soleil.",
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Un peu de pluie, c’est tout bénéfice ! Mon dos dit merci.",
        "Mon imper, c’est un vieux sac en toile. Pas joli, mais costaud !",
        "J’aime mieux savoir mes graines à l’abri de l’humidité.",
        "Des seaux sous l’auvent, c’est autant d’eau en moins à puiser !",
        "Pluie et pas de travail aux champs ? Je répare mes vieilles houes.",
        "Si la pluie pénètre bien, on s’épargne la corvée d’eau !",
        "Évite la boue, tu useras moins d’eau pour laver tes chaussures.",
        "Si les fossés se bouchent, les plants vont se noyer. Quel gâchis !",
        "Pas d’imper ? Prends une toile huilée pour rester au sec.",
        "Après la pluie, je bêche dès que la terre ne colle plus.",
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          "L’eau, c’est au pied des plants. Pas une goutte à perdre !",
          "L’eau du puits a beau être gratuite, ça se gaspille pas.",
          "Dès que la terre fonce, j’arrête. Faut pas tout verser là !",
          "Je dose bien. Trop d’eau, ça pourrit. Trop peu, je perds mon temps !",
          "Un peu de cire d’abeille dans le trou, et l’arrosoir repart !",
          "Éloigne tes chaussures du bec, ce serait bête de les tremper.",
          "J’arrose aussi le rang du bord, ça m’évite un aller-retour !",
          "De belles pousses, ça vaut bien les heures passées à arroser !",
          "Zut, de l’eau sur le chemin… Quel gâchis !",
          "Une fois l’arrosoir vide, on se pose pour souffler un peu.",
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Entre nous, voilà ce que je voudrais : {item}.",
        "{item}… Ça me tente, mais j’ose pas ouvrir ma bourse.",
        "Si t’en vois en passant, pense à moi : {item}.",
        "J’ai beau réfléchir, j’en ai toujours envie : {item}.",
        "{item}… Si t’en as de trop, tu m’en laisses un peu ?",
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "… Je t’ai mis un cadeau de côté, viens le prendre.",
        "J’ai un cadeau à te remettre…",
        "Ton cadeau est prêt… Pense à le prendre.",
        "… J’ai préparé un cadeau pour toi. Accepte-le.",
        "Je t’attends ici… je ne t’ai pas encore remis ton cadeau.",
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "… Oui, te voilà.",
        "… Avant d’entrer, je vérifie toujours ma lampe.",
        "Une ronde dans les galeries, ça me rassure.",
        "… Ça me fait plaisir de te voir.",
        "Parfois, on entend l’eau murmurer dans la roche.",
        "Avant d’entrer, serre bien la sangle du casque.",
        "… Quand on écoute en silence, la pierre murmure un peu.",
        "Besoin de repos ? Assieds-toi un moment.",
        "… Avec une mèche neuve, la lampe éclaire mieux.",
        "Un peu de poussière ? Prends mon mouchoir.",
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "… C’est pour moi ? Merci beaucoup.",
        "Merci. Ton cadeau me plaît beaucoup.",
        "J’accepte ton cadeau… Merci.",
        "… C’est gentil d’avoir pensé à moi, merci.",
        "… Je me souviendrai de ton geste.",
        "… Tu as bien choisi. Ça me plaît.",
        "Merci… je veux dire, je suis vraiment contente.",
        "Je prendrai soin de ton cadeau.",
        "Ça me réchauffe le cœur. Merci.",
        "Merci… Je te montrerai les cristaux qui brillent sous terre.",
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "… Tu as vraiment trouvé ce que je voulais.",
        "C’est bien ça… J’y pensais tout le temps.",
        "… Tu as retenu mon souhait. Merci.",
        "J’en rêvais depuis longtemps… Je suis heureuse.",
        "… Laisse-moi regarder encore un peu. Ça me plaît.",
        "Merci… Ce cadeau me plaît vraiment.",
        "… Je regarde encore. Oui, c’est bien ça.",
        "Ton cadeau me plaît encore plus que prévu.",
        "Je suis si contente que je ne sais plus quoi dire… merci.",
        "Je me souviendrai longtemps de cette joie.",
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "… Ton cadeau est tout prêt ici, viens le chercher.",
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "… Tu as pris mon cadeau. J’avais peur qu’il te déplaise.",
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "… J’aime la chaleur du soleil.",
        "J’aime sentir le vent sur mon visage, dehors.",
        "… Quand le wagonnet roule sans à-coups, je suis tranquille.",
        "Les vagues au loin me rappellent l’écho des galeries.",
        "J’aime quand les agneaux penchent la tête pour nous regarder.",
        "… Marcher un peu, ça allège l’esprit.",
        "En passant de l’ombre à la lumière, je plisse les yeux.",
        "J’aime le reflet des nuages qui danse sur l’eau.",
        "Tu te promènes aussi ? … Marchons un peu ensemble.",
        "… L’herbe est plus douce que la roche sous les pieds.",
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "… Il pleut. On l’entend si bien.",
        "Les gouttes tombent doucement du bord de ma capuche.",
        "Pourvu que l’eau ne stagne pas à l’entrée de la mine.",
        "J’aime la pluie… Je veux juste l’écouter un peu.",
        "Les dalles sont glissantes sous l’eau, marche tout doucement.",
        "J’ai bien protégé ma lampe sous son capot, l’eau ne rentrera pas.",
        "… Regarder l’eau glisser le long de la pente, ça m’apaise.",
        "… Si tu n’as pas d’imper, mets-toi à l’abri.",
        "… Avant d’entrer dans la mine, sèche tes semelles.",
        "… J’ai posé le pied dans une flaque, l’eau est toute fraîche.",
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "… Ça me ferait plaisir, tu sais : {item}.",
        "Je pense souvent à ça… {item}.",
        "… {item}. Ça me ferait plaisir.",
        "Sous ma lampe, j’ai bien réfléchi. J’aimerais ça… {item}.",
        "… Si tu en vois, tu penseras à moi ? {item}.",
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Pense à passer aujourd’hui.",
        "J’ai un cadeau pour toi. Passe quand tu peux.",
        "J’ai tout préparé. Viens chercher ton cadeau aujourd’hui.",
        "À mon tour. Je voudrais te remettre ton cadeau moi-même.",
        "Pense à ton cadeau, tu ne l’as pas encore pris.",
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Avant d’entrer dans la galerie, fixe bien ton casque.",
        "Si l’eau s’infiltre, je ferme et je vérifie. N’entre pas.",
        "Je vérifie l’huile avant que la lampe faiblisse.",
        "Range les outils à leur place pour la relève.",
        "Un rail a du jeu ? On le fixe avant de repartir.",
        "Quand le vent souffle fort, reste pas à l’entrée.",
        "Après la pesée, je sais ce que le wagonnet a rapporté.",
        "Moi aussi, je souffle après ma ronde. Assieds-toi un peu.",
        "Tu dors bien ces temps-ci ? Si tu somnoles, repose-toi.",
        "Un verre de lanterne fêlé, ça se remplace sans attendre.",
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci. Je suspends ma lampe un instant.",
        "J’accepte. Tu as bien choisi, ça me plaît.",
        "Merci. Ça me donne du ressort, une joie pareille.",
        "Je ne m’attendais pas à un cadeau… Merci.",
        "Ton geste me touche. Merci d’avoir pensé à moi.",
        "Il ne fallait pas faire de frais… Ça me fait plaisir.",
        "Merci pour ton cadeau. C’est rare, une telle surprise.",
        "Ce cadeau me plaît. Tu as l’œil.",
        "J’accepte. À ta prochaine descente, je t’accompagne.",
        "Même sous terre, ça réchauffe de savoir qu’on pense à soi.",
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est ce que je voulais. Merci d’avoir pris cette peine.",
        "C’est ce que j’espérais. Ça me fait du bien.",
        "Le temps de réaliser… Tu m’as vraiment gâté.",
        "Je souris rarement comme ça. Aujourd’hui, je fais exception.",
        "C’est exactement ce que j’espérais. Quel bonheur.",
        "Tu as pris le temps de choisir pour moi ? Merci, vraiment.",
        "… Tu as retenu mon souhait. Merci, vraiment.",
        "À ma prochaine ronde, j’en sourirai encore.",
        "Je vérifie par habitude… Oui, c’est bien ça !",
        "Ton cadeau me fait encore sourire, à vrai dire.",
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Passe aujourd’hui si tu peux.",
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Je t’ai remis ton cadeau. Tiens-le bien.",
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Au grand soleil, laisse tes yeux s’habituer en sortant de la mine.",
        "Wagonnet plein ? Je vérifie l’arrêt complet avant de voir le minerai.",
        "Regarde où tu marches, même dans la cour il peut y avoir des trous.",
        "J’aime le vent du large. Il change des courants d’air de la mine.",
        "Je vérifie les raccords partout, même ceux des clôtures.",
        "Je connais mal les champs. J’aime voir l’équipe au travail.",
        "À l’Entrepôt comme à la mine, on laisse les passages libres.",
        "Même en plein jour, je vérifie ma lampe avant de descendre.",
        "Tu te promènes ? Évite juste l’entrée de la mine.",
        "La terre des champs, c’est pas la roche de la mine. Assure tes pas.",
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. Je vais vérifier moi-même le fossé à l’entrée.",
        "L’imper de la mine est épais, rien ne passe, même sous un déluge.",
        "Les rails mouillés glissent. Je vérifie chaque raccord.",
        "Évite l’entrée. Sous la pluie, des pierres peuvent se détacher.",
        "J’ai protégé ma lampe de la pluie. Elle tient même dans les rafales.",
        "Au fond, la pluie sonne sourd. Dehors, le son est clair.",
        "Contourne les flaques. Un trou peut se cacher dessous.",
        "Après la pluie, je vérifie si l’eau s’est bien écoulée à l’entrée.",
        "Si tu portes un imper, ajuste le col pour garder la nuque au sec.",
        "Sous la pluie, je préfère les rondes à deux. On s’entraide.",
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Voilà ce qui me ferait plaisir, sans urgence : {item}.",
        "Au fait, voilà ce que je cherche : {item}.",
        "{item}… Voilà qui rendrait ma journée parfaite.",
        "Dès que j’ai un moment, j’y pense. J’en rêve, même : {item}.",
        "J’y pense même en vérifiant les lampes… {item}.",
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Viens prendre ton cadeau ! Je parie qu’il bat le tien !",
        "J’ai choisi ton cadeau ! Pas le droit de râler, hein !",
        "À moi de t’offrir un cadeau ! Je gagne cette fois ?",
        "Hé, tu files où sans ton cadeau ?",
        "Viens prendre ton cadeau ! Je crie plus que les mouettes !",
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Hé, devine mon record de filets relevés d’affilée !",
        "Un défi ? Qui reconnaît le poisson rien qu’à sa queue ?",
        "Je relève les filets ! Plus c’est lourd, plus j’aime ça !",
        "Si le vieux pêcheur de l’est me bat, je veux ma revanche !",
        "Tiens bon dans la houle ! Si tu tombes à l’eau, tu perds !",
        "Les filets, ça muscle les bras. On fait un bras de fer ?",
        "Qui m’aide à lever l’ancre ? Tu oses essayer ?",
        "Bassin ou cage en mer, je sais faire grossir les poissons !",
        "Deux allers-retours à la nage ? Un seul, ça me suffit pas !",
        "Un bateau mal amarré, je le repère tout de suite !",
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Super ! Je prends sans chichi !",
        "Ha ha, tu sais choisir, c’est pile mon genre !",
        "Merci ! Tu gagnes cette manche. La prochaine est à moi !",
        "Joli coup ! Je vais dire du bien de toi aux filles du quai !",
        "Un cadeau surprise ? Tu me laisses sans voix !",
        "J’accepte ! Au prochain concours de cadeaux, je me surpasse !",
        "Quel œil pour les cadeaux ! Je m’incline !",
        "Merci ! C’est encore mieux que de relever les filets !",
        "Tu vas me faire rougir… Hé hé, je blague !",
        "Franchement, génial ! Ça me plaît énormément !",
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh, pile ce que je voulais ! T’as trouvé ça où ?",
        "Ha ha, je m’incline ! Tu as trouvé avant moi !",
        "Youhou ! Tu crois qu’on m’a entendue de l’autre côté ?",
        "J’en rêvais à peine et tu me l’offres déjà ! Quel rythme !",
        "Pour les cadeaux, tu me bats à plate couture !",
        "J’en pleure de joie ! Je peux pas accuser le vent, là !",
        "Tu as retenu mon souhait ! Alors je crie MERCI !",
        "Prochain repas sur le quai, je régale ! Pas de débat !",
        "Tout le quai va savoir que tu as un don pour les cadeaux !",
        "Merci mille fois ! Pour une fois, tu m’as cloué le bec !",
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai ton cadeau ! Viens vite le chercher !",
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu as ton cadeau ! Si ça te plaît, dis-le bien fort !",
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même à pied, je veux faire la course ! Un tour du manoir ?",
        "Les vagues qui déferlent l’une après l’autre, ça me donne la pêche !",
        "Un regard noir et la mouette qui visait mon biscuit a filé !",
        "Le plus gros poisson, je l’appellerais Chef ! Ça claque, non ?",
        "Même avec quatre pattes, un agneau me battrait à la course ? Pas sûr !",
        "Dès que la mer sera calme, je m’offrirai une vraie baignade !",
        "Tu réfléchis en flânant ? Moi, plus je vais vite, plus j’ai d’idées !",
        "Moi contre un wagonnet ? Même chargée de poissons, je signe !",
        "Ma voix porte le plus loin du manoir. Qui veut vérifier ?",
        "L’odeur salée du large, ça me donne envie de prendre la barre !",
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Pour enfiler et boutonner un imper, je bats aussi les records !",
        "J’ai bravé des tempêtes en mer, cette pluie me fait pas peur !",
        "Un tour sous la pluie ! Qui aura le moins de boue aux pieds ?",
        "Même sous la pluie, je reconnais les remous d’un poisson !",
        "Les gouttes sur la mer, on dirait des applaudissements !",
        "Sous la pluie, je vérifie les amarres moi-même. Gare aux nœuds !",
        "En mer ou pas, je veux pas finir plus trempée que les poissons !",
        "Si la pluie me cloue à terre, je lance un concours de nœuds !",
        "Un concours de voix sous la pluie ? Ha, je couvre même l’averse !",
        "Après la pluie, qui ramasse le plus de coquillages ? Je te bats !",
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table ! Vite, mes petits, qui aura la première bouchée ?",
          "La première bouchée vaut la médaille d’or, ha ha !",
          "Regarde mon lancer ! Qui peut faire mieux ?",
          "Pas de panique derrière, je garde votre part !",
          "À l’heure du repas, ça remue plus qu’au marché du port !",
          "Tu veux lancer une poignée ? À qui attirera le plus de poissons !",
          "Mangez bien, grandissez vite, faites ma fierté !",
          "Même en m’éclaboussant d’un coup de queue, t’auras pas de rab !",
          "Je garde une poignée de nourriture pour les timides.",
          "J’adore leur élan au repas ! On dirait moi en compétition !",
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          "Je lève la canne quand le bouchon plonge, pas quand il frémit !",
          "À la pêche, je crains personne ! Qui fera la première prise ?",
          "Chut… Un gros poisson approche peut-être de l’hameçon !",
          "Même si le vent dévie ma ligne, je tiens la canne. Regarde !",
          "Attendre un poisson, c’est pire qu’attendre quelqu’un. Allez, mords !",
          "Prends ta canne ! Au premier gros poisson, l’autre paie le repas !",
          "Si je rate cette prise, je me rattrape au prochain coup !",
          "Si j’en sors un gros, aide-moi à tenir le seau, hein !",
          "J’ai même choisi mon appât avec soin. À moi la victoire !",
          "Les poissons ont plus de patience que moi ? On verra qui gagne !",
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ai ça en tête : {item} ! Qui trouvera en premier ?",
        "On chronomètre ? Voilà ce que je cherche : {item} !",
        "Même pour faire un vœu, je fonce ! Écoute : {item} !",
        "{item}… Ça me plairait encore plus qu’un filet plein !",
        "{item}… J’y pense tant que j’en oublie la compétition !",
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau t’attend ! Je trépigne plus qu’à la pêche !",
        "Viens pour ton cadeau ! J’ai failli tout dire aux copains !",
        "J’ai pensé à ton cadeau. Pense à passer aujourd’hui !",
        "Pour toi, le cadeau ! T’inquiète, il mord pas.",
        "Vite, ton cadeau va finir en vieux loup de mer à t’attendre !",
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Qui paresse le mieux, les poissons ou moi ? Tu paries ?",
        "J’aurais parié sur ta visite. Hé, j’aurais gagné !",
        "Si ma rame parlait, elle réclamerait une pause !",
        "Un jour, j’ai ramé contre le vent sans quitter le bord !",
        "Les copains reprisent les voiles, jamais mes chaussettes !",
        "Une blague inédite… Tiens, ça me dit quelque chose…",
        "Un jour, grosse touche ! J’ai remonté… des algues.",
        "Un nœud marin ? Si tu le serres trop, on le défait à deux !",
        "On partage la galette en deux. Je prends la grosse moitié !",
        "Le dos de mes mains bronze le plus. Pas d’ombre à la rame !",
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? La belle prise, même sans filet !",
        "Merci ! Sans rire, tant de gentillesse, ça me désarme.",
        "Je pose ma rame pour prendre ton cadeau à deux mains.",
        "Ton cadeau bat la vieille botte pêchée l’autre jour !",
        "Merci… Là, je suis sérieux. Sans blague.",
        "J’accepte ! J’y repenserai en mer, ça allègera ma rame.",
        "Je vais me vanter de ce beau cadeau auprès des copains !",
        "Un cadeau ? J’ai cru que tu venais emprunter ma rame !",
        "Je prends sans me faire prier. Merci, ça me touche.",
        "Je te dois une marmite de soupe de poisson. Passe un jour !",
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Sans blague, c’est bien ça ? Où t’as pêché ça ?",
        "Tu m’as scotché sur place. Je sais plus quoi dire.",
        "Moi qui ai la langue bien pendue, je reste sans voix…",
        "J’ai cassé les oreilles de tout l’équipage avec ça !",
        "Fais voir… Incroyable, c’est tout ce dont je rêvais !",
        "Prochaine soupe de poisson, je régale tout le quai !",
        "Tu veux me faire pleurer ? Je peux plus accuser le vent !",
        "En mer, avec cette chance, je vais pêcher un gros !",
        "Trêve de plaisanteries. Du fond du cœur, merci.",
        "Je suis si content que je ramerais en rond !",
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Pense à passer aujourd’hui !",
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Mon cadeau est arrivé à bon port ! Mon cœur jette l’ancre !",
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Enfin à terre ! À force de muscler les bras, mes jambes protestent.",
        "Un agneau qui rêvasse, c’est tout mon équipage devant mes blagues !",
        "La mer calme me fait penser à une crêpe chaude. J’en croquerais !",
        "Si mes blagues faisaient autant de bruit que le wagonnet…",
        "Marcher à terre, c’est plus stable que sur le pont, ha ha !",
        "Les poissons me regardent comme si je leur devais de l’argent !",
        "J’ai le début d’une blague. Dès que j’ai la chute, je te la raconte !",
        "Je rêve et mes pieds filent vers la mer. Mieux qu’une boussole !",
        "J’aime réparer mes filets au soleil… jusqu’au réveil !",
        "Séparer deux mouettes qui se disputent ? Bah, elles me battraient !",
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Les poissons dans l’eau et moi sous la pluie… On nage ensemble ?",
        "Cet imper emprunté à bord sent le poisson salé. Garde tes distances !",
        "À quai, les copains doivent jouer aux cartes dans la cabine.",
        "Aïe, ma capuche est trouée. Il pleut aussi dans mon cou !",
        "La pluie sur le pont, on dirait un sac de haricots qu’on renverse !",
        "Les flaques, je les contourne ! J’ai assez pataugé en mer.",
        "Je vérifie les amarres, le bateau irait bien se balader !",
        "Si ma blague fait un flop, je dirai que la pluie couvre les rires !",
        "Sans parapluie ? Compte pas sur mon imper pour deux, ha ha !",
        "Après l’averse, aux coquillages ! Je connais les meilleurs rochers.",
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table ! En file indienne, on double pas à coups de nageoires !",
          "Laissez passer les autres ! Pas besoin de billet ici !",
          "Un bon lancer et ça bouillonne comme dans une marmite !",
          "Ces bouches ouvertes… On dirait les copains à la cloche du repas !",
          "Doucement ! Si tu t’étouffes, je peux pas te taper dans le dos !",
          "J’ai goûté le nouvel appât… Hé hé, je blague, pas fou !",
          "J’en lance aussi aux timides du fond. J’oublie personne !",
          "Mangez bien ! Une fois grands, oubliez pas qui vous a nourris !",
          "Tu veux essayer ? Garde la main haute, ils mordillent !",
          "Quand je crie, à bord on m’entend ! Les poissons, je sais pas…",
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          "Le bouchon bouge ? Méfiance, les vagues me font des blagues.",
          "En théorie, je pêche la patience. En pratique, mon dîner !",
          "Si le vent pêche mon chapeau, je le repêche avec cette canne !",
          "J’ai pêché une botte la dernière fois. Je tente la paire ?",
          "Chut… Les poissons ont l’oreille fine, on cause tout bas.",
          "Une fois la ligne lancée, qui s’impatiente en premier ? Moi, souvent !",
          "Viens pêcher ! Éloigne tes pieds, mon hameçon adore les bottes.",
          "Un copain m’a filé la canne. Si ça mord pas, j’accuse la canne !",
          "En attendant que ça morde, rien de tel qu’une blague. Tu veux ?",
          "Si j’en pêche un gros, la moitié de la soupe est pour toi !",
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je crie même en dormant : {item}… Hé, c’est vrai !",
        "{item}… De joie, je ferais des prouesses à la rame !",
        "Les copains savent mon souhait par cœur ! Je rêve de ça : {item}.",
        "{item}… J’attends ça encore plus qu’une grosse prise !",
        "Sans blague pour une fois, voici mon souhait : {item}.",
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, j’ai un cadeau pour toi. Viens vite !",
        "Ton cadeau est prêt ! Passe avant que je sois débordée !",
        "Ton cadeau est prêt depuis un bail ! Prends-le au passage !",
        "Ton cadeau est prêt ! Je l’ai choisi au millimètre !",
        "Ton cadeau t’attend ! Me fais pas courir après toi !",
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ? Je finis de mesurer… Hop, je t’écoute !",
        "Ça bloque ? Coupe le moteur ! Cherche avant de démonter.",
        "Deux crans d’écart sur la cote ? On recommence !",
        "Une urgence ? Dis-moi tout, je t’écoute !",
        "Mon pied à coulisse, je le prête si on le range après !",
        "Un pignon usé, ça se change ! Attendre, c’est perdre du temps.",
        "Éloigne tes mains des engrenages, ça pince vite !",
        "Je peux oublier de manger, jamais de mesurer !",
        "Un seul écrou mal serré et tout peut coincer !",
        "Pile à temps ! Tiens cette planche deux secondes !",
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est pour moi ? Super, merci beaucoup !",
        "Ouf, j’ai les mains propres ! Pas d’huile sur ton cadeau !",
        "Hé, bien choisi ! Tout à fait mon genre !",
        "Merci, merci ! Je prends sans hésiter !",
        "Le boulot attendra ! Merci pour cette attention !",
        "Tu vises plus juste avec tes cadeaux que moi avec ma règle !",
        "Merci ! La prochaine fois, je t’apprends à régler les pignons.",
        "J’accepte ! Allez, viens me filer un coup de main !",
        "Ha ha, rien que pour moi ? Fallait pas !",
        "Ton cadeau me plaît encore plus qu’une réparation réussie !",
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oui, c’est ça ! Pile ce que je voulais !",
        "À peine j’y pense, tu me l’apportes ! Efficace !",
        "À peine les mains sèches et mon vœu se réalise ! Merci !",
        "Waouh ! Ça fait un bail que j’en ai envie !",
        "Tu as pris mon souhait au sérieux ! Ça, c’est chouette !",
        "Laisse-moi savourer ça ! Ha ha, merci mille fois !",
        "Merci ! Tu m’épargnes un sacré trajet !",
        "De joie, je sais plus quoi faire de mes mains !",
        "Chapeau ! Là, je m’incline !",
        "Une vraie surprise ? Je raconterai celle-là !",
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt depuis un moment, viens vite le chercher !",
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Et hop, tu as ton cadeau ! Je retourne au boulot !",
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même en sortant me dégourdir les jambes, je cherche du boulot !",
        "Donne-moi une allée, je mesure sa largeur au pas ! On essaie ?",
        "Une roue de wagonnet qui dévie, je la reconnais au bruit !",
        "Un cadre de porte de travers ? Ça me démange de le redresser !",
        "On compare nos foulées ? Même en balade, soyons efficaces !",
        "Loin de mes outils, les mains me démangent. C’est grave ?",
        "Du neuf à l’Entrepôt ? Je file voir la qualité en premier !",
        "Un jour, le vent a failli emporter mes plans. Depuis, je les pince !",
        "Même les talus, je vérifie s’ils sont droits. L’habitude !",
        "Allez, on cause en marchant, ça évite de piétiner !",
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! Ferme les fenêtres en Préparation, le bois doit rester sec !",
        "Deux revers à mon imper et les manches me gênent encore !",
        "De l’eau stagne ? Vérifie la rigole, puis mesure sa largeur !",
        "J’ai caché le plan sous mon imper. Pas une goutte dessus !",
        "La pluie, ça retarde tout. Je scrute le ciel avant de sortir !",
        "Évite les flaques ! On sait jamais jusqu’où ça monte !",
        "La fin de la pluie, si on pouvait la mesurer à la règle !",
        "La pluie couvre pas ma voix ! Tu m’entends bien ?",
        "Chaussures trempées ? Je change de paire et j’y retourne !",
        "Avec l’humidité, les machines rouillent vite. Un peu plus d’huile !",
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je vais droit au but ! Mon envie du jour : {item} !",
        "J’ai noté mon souhait au dos du plan. Tiens : {item} !",
        "{item} ! Cette fois, je sais pile ce que je veux !",
        "Vite, un vœu avant de reprendre ! {item} !",
        "{item}… Ça, j’y pense souvent !",
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Passe aujourd’hui quand tu veux.",
        "Je t’ai réservé un cadeau. Viens voir s’il te plaît.",
        "Ton cadeau est prêt, passe à ton aise.",
        "Si tu as le temps aujourd’hui, pense à prendre ton cadeau.",
        "J’aimerais te remettre un cadeau. Je t’attends ici.",
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Assieds-toi, juste un dernier coup de maillet…",
        "Observe le joint. S’il reste un jour, ajuste doucement.",
        "Un tenon, ça se taille peu à peu, en essayant souvent.",
        "Du bois humide ? Laisse-le sécher avant de travailler.",
        "Pour apprendre, tiens le maillet sans crisper la main.",
        "Une erreur ? Cherchons où, puis on reprend ensemble.",
        "Un rabot bien affûté glisse presque sans effort.",
        "Si le bois sonne autrement sous le maillet, je vérifie.",
        "Un jour, il m’a fallu trois essais pour réussir un tenon.",
        "Besoin de souffler ? J’ai du thé chaud.",
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Je pose mon maillet et je viens m’asseoir.",
        "Tu as dû choisir avec soin, non ? Merci.",
        "Merci de penser à moi. Ça me réchauffe le cœur.",
        "Tu as le goût sûr. Ce cadeau me plaît beaucoup.",
        "Merci ! J’ai encore de la sciure sur les mains.",
        "Merci… Je suis plus habile de mes mains qu’avec les mots.",
        "Plus je repense à ton geste, plus il me fait plaisir.",
        "Ah, quelle belle attention. Merci de tout cœur.",
        "Tu as fait le trajet exprès ? Souffle un peu ici.",
        "J’accepte. Un jour, on bricolera quelque chose ensemble.",
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Tu as vraiment trouvé ce que j’espérais !",
        "J’y pensais depuis si longtemps… Comment te remercier ?",
        "Reste un peu, je veux prendre le temps d’admirer ton cadeau.",
        "Ça me fait l’effet d’un tenon qui s’ajuste enfin.",
        "Je comptais choisir moi-même à tête reposée… Merci !",
        "Je suis si heureux que les mots me manquent.",
        "J’ai envie de fredonner au rythme du maillet.",
        "Comment as-tu choisi ? Tu me raconteras à ton aise ?",
        "Je me souviendrai toujours de ton geste. Merci infiniment.",
        "Même un bel ouvrage me rend moins heureux que ton cadeau.",
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt, passe aujourd’hui si tu peux.",
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Voilà, tu as ton cadeau. Rentre tranquillement.",
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "En marchant, je trouve parfois la solution qui me manquait.",
        "Des lattes bien espacées, on sent la patience de l’artisan.",
        "J’aimerais voir comment on monte les roues du wagonnet.",
        "Le vent du large peut humidifier le bois, il faut y penser.",
        "Prenons notre temps, la cour ne va pas s’envoler…",
        "Une branche bien droite ferait-elle un bon manche de maillet ?",
        "J’aime marcher à pas lents et réguliers, comme je travaille.",
        "Une charnière grince ? Deux gouttes d’huile suffisent parfois.",
        "Je compte mes pas en silence, ça m’apaise.",
        "Tu crois que les moutons préfèrent ronger le bois au fil droit ?",
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Avec cette pluie, il faut bien couvrir le bois en Préparation.",
        "Un imper neuf, comme un maillet neuf, s’apprivoise avec le temps.",
        "Tu entends la différence entre la pluie sur le bois et sur la pierre ?",
        "Touche le bois avant de raboter. Par ce temps, il peut être humide.",
        "Tout doucement… La mousse sur les dalles mouillées glisse encore plus.",
        "Suis l’eau des yeux, tu verras où le sol descend.",
        "J’aime les jours de pluie pour raconter une histoire depuis le début.",
        "Le bas de mon imper est humide. Près du feu, ça séchera.",
        "Tu n’as pas froid ? Viens te réchauffer près du poêle.",
        "Le bois humide gonfle. Attends qu’il soit bien sec avant de coller.",
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Mon souhait du jour, tu dis ? {item}.",
        "{item}… Je songeais au plaisir que ça me ferait.",
        "Entre deux coups de maillet, j’y pense : {item}.",
        "{item}… Tu pourrais garder l’œil ouvert pour moi ?",
        "Au fond, c’est simple. J’aimerais ceci : {item}.",
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Je m’essuie les mains et je te le donne.",
        "J’ai ton cadeau. Pense à t’essuyer les mains avant.",
        "Je t’ai gardé un cadeau. Passe le prendre aujourd’hui.",
        "Ton cadeau est prêt. Quand auras-tu un moment ?",
        "Même en plein rangement, j’ai pensé à ton cadeau. Viens.",
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Parlons ici, loin des cendres du fourneau.",
        "L’établi est enfin propre. On s’y voit presque.",
        "Je préfère les matières pures, sans la moindre impureté.",
        "De la poussière sur tes manches ? Secoue-les dehors.",
        "De la buée… J’essuie mes lunettes et je suis à toi.",
        "Filtrat trouble ? Je vérifie la toile, pas de compromis.",
        "Une question ? Je t’écoute.",
        "Tu as les mains propres ? Alors approche.",
        "J’aime voir le filtrat à la lumière, surtout bien limpide.",
        "Ce chiffon ne redeviendra pas blanc. Il m’en faut un neuf.",
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci. Je viens de m’essuyer les mains.",
        "Eh bien, ça me plaît beaucoup. Merci.",
        "Je range et toi, tu penses à moi. Merci.",
        "À peine mes gants enlevés, voilà ton cadeau. Merci.",
        "Tu as choisi toi-même ? Tu as bon goût.",
        "Je n’ai pas les mots, mais ton cadeau me plaît.",
        "J’ai l’esprit aussi clair que mes lunettes après nettoyage.",
        "Sur ton choix de cadeau, je n’ai rien à redire.",
        "Je suis difficile d’habitude… mais ce cadeau me plaît.",
        "Merci. La prochaine fois, regarde de près la sortie du four.",
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est exactement ce que je désirais depuis si longtemps !",
        "Pile ce que je voulais. Où as-tu trouvé ça ?",
        "Mes mains à peine sèches et voilà le cadeau tant attendu.",
        "Je vais noter cette joie de ma plus belle écriture.",
        "Tu as même pensé à mon petit souhait ? Merci.",
        "C’est ce que j’espérais. Rien à redire cette fois.",
        "J’essuie mes lunettes et je regarde… Oui, c’est ça !",
        "J’ai souri ? … Je n’ai pas pu m’en empêcher.",
        "Je voudrais te dire ma joie… Ça se voit, peut-être ?",
        "Je n’avais pas été si ravie depuis longtemps. Merci.",
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Pense à passer aujourd’hui.",
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "J’ai mis du temps à choisir… Tu as enfin ton cadeau.",
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même l’atelier le plus propre ne remplace pas un bol d’air.",
        "Quand je balaie la cour, une seule feuille dans un coin me gêne.",
        "Si le wagonnet soulève de la poussière, évitons de le suivre.",
        "Après le vent marin, j’essuie mes lunettes à cause du sel.",
        "Les agneaux sont mignons… mais la boue colle à leur laine.",
        "J’aime les bassins dont on voit le fond. Quelle limpidité…",
        "Semelles boueuses ? Essuie-les avant d’entrer.",
        "Par beau temps, j’aime aligner les chiffons propres pour les sécher.",
        "Un petit tour pour souffler et je retourne ranger l’atelier.",
        "Si seulement on pouvait polir les dalles comme des miroirs…",
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "La pluie chasse la poussière de l’air. C’est agréable.",
        "Mon imper est neuf. Hier, je l’ai essuyé dedans et dehors.",
        "De la boue sur mon imper… Je le laverai dès mon retour.",
        "L’humidité laisse des traces. Il faudra essuyer le fourneau.",
        "Évite les flaques, je déteste les éclaboussures de boue.",
        "Même claire, la pluie peut être sale. Je ne rince rien avec.",
        "Mes lunettes sont pleines de gouttes, je vois flou.",
        "Ce bruit doux et paisible de la pluie ne me déplaît pas.",
        "Un peu de boue sur mes semelles… Il faudra un paillasson.",
        "J’ai hâte de voir la cour toute propre après la pluie.",
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Au fait, voilà ce qui me plairait : {item}.",
        "J’ai recopié ma liste au propre. Regarde : {item}.",
        "Après mûre réflexion, j’ai choisi ceci : {item}.",
        "Même en astiquant le fourneau, j’y pense : {item}.",
        "Si tu en vois, pense à moi, d’accord ? {item}.",
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt ! Je l’ai choisi moi-même, tu verras.",
        "Viens ! Je choisis mes cadeaux comme mes matières, avec soin.",
        "J’ai pensé à ton cadeau. Passe le chercher aujourd’hui.",
        "Tiens, ton cadeau ! De la qualité, pas de la camelote !",
        "Moi aussi j’ai ton cadeau, viens le prendre !",
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tu veux voir comment je règle la flamme ? Ouvre l’œil !",
        "Pour juger la clarté du filtrat, tu regardes vers quoi ?",
        "Même matière, deux feux, deux résultats. Tout un art !",
        "Encore un trou au gant… Il faudra le repriser.",
        "De la chance, mon métier ? Pff, qu’est-ce qu’il en sait !",
        "Tu veux apprendre ? Regarde-moi faire trois fois d’abord !",
        "Un rien de flamme en trop et le goût change. Retiens ça !",
        "Je dose depuis quinze jours. J’y suis presque !",
        "Après des jours de réflexion, j’ai trouvé ! Tu veux savoir ?",
        "Pour juger la couleur, il faut le bon angle. Je te montre !",
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Eh bien, pas mal du tout !",
        "Merci ! J’accepte sans faire de manières !",
        "Ha ha, tu as l’œil, dis donc !",
        "Je retire mes gants… Voilà, j’accepte. Merci !",
        "Choisir un cadeau, c’est un art. Tu le maîtrises !",
        "Merci ! Tu as mis du cœur à le choisir !",
        "Tu as bien choisi ! Je fais rarement des compliments.",
        "Le trajet exprès pour moi ? J’oublierai pas ce geste.",
        "Pas un choix au hasard, ça. Mon œil ne me trompe pas !",
        "Merci ! La prochaine fois, je te confie mes secrets de métier.",
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh… Oui, exactement ce que je cherchais !",
        "Bravo ! Tu as trouvé ce que j’espérais !",
        "J’y pensais encore et voilà ton cadeau ! Quel œil !",
        "Ha ha, voilà le cadeau que j’attendais ! Merci !",
        "Fais voir… Un choix de connaisseur, pile à mon goût !",
        "Mon souhait, tu l’as bien retenu. Jolie attention !",
        "Ha ha, quelle joie ! Tu mérites un secret de métier !",
        "Je vanterai ton coup d’œil devant mes apprentis !",
        "Quel geste ! Les bons amis sont plus rares que les artisans !",
        "Je vais droit au but. C’est ce que je voulais, merci !",
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est fin prêt, allez, viens donc le chercher !",
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Alors, ce cadeau que tu as reçu, c’est du bon, hein ?",
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Le temps que le filtrat repose, je me dégourdis les jambes.",
        "La mer change de couleur avec la profondeur. Tu as remarqué ?",
        "Même de loin, je juge presque à coup sûr la qualité du minerai !",
        "Cette eau limpide… J’aimerais voir ce qu’en retient un filtre !",
        "Exerce ton nez ! Ferme les yeux. Combien d’odeurs reconnais-tu ?",
        "Même la meilleure récolte demande le bon procédé à l’atelier.",
        "Tu veux apprendre à juger la qualité ? Observe tout, partout !",
        "Pour juger la couleur du filtrat, place-toi en pleine lumière !",
        "Sous les gants, les doigts blanchissent. Aère-les souvent !",
        "On me dit collé au filtre… Pff, moi aussi je sais flâner !",
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Même claire, la pluie contient des impuretés. N’en bois pas !",
        "La toile de mon imper, je l’ai choisie serrée. Rien ne passe !",
        "Par temps humide, veille encore plus à la stabilité de ta flamme.",
        "Le sable se dépose, l’eau s’éclaircit. C’est la décantation !",
        "La pluie m’aide à réfléchir au métier dans le calme.",
        "Écoute la pluie. Elle sonne autrement sur le couvercle et sur le fond.",
        "Les gants humides collent. Sèche tes mains avant de les enfiler !",
        "Sous la pluie comme en apprentissage, assure chaque pas !",
        "L’air sous la pluie sent presque la toile à filtre fraîchement rincée.",
        "Recueille de la pluie. Après, je te montrerai les impuretés !",
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je te le dis franchement, voilà ce que je veux : {item} !",
        "{item}… J’en rêve. Et je me fie à ton œil !",
        "En attendant que le filtrat s’éclaircisse, j’y pense : {item}.",
        "{item}… Ça, ça me ferait drôlement plaisir !",
        "Pff, j’ai droit à un souhait aussi : {item} !",
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, j’ai ton cadeau ! Retiens bien ma tête !",
        "Je connais mes dates ! Ton cadeau, c’est aujourd’hui !",
        "Cadeau en stock ! Viens signer le bon… Je plaisante !",
        "Ton cadeau ? Je l’ai laissé hors de l’inventaire !",
        "Je t’ai gardé ton cadeau. Pense à passer aujourd’hui !",
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tiens, tu viens pour les caisses ou juste pour moi ?",
        "Clic ! Tu entends ? Mon compteur te salue avant moi !",
        "Deux chariots à la fois, et il me faut quatre mains !",
        "Un gars criait au vol de trois caisses. Erreur de calcul !",
        "Des chiffres qui collent pas ? Qui a reçu la marchandise ?",
        "Mon compteur coince… Une goutte d’huile et ça repart !",
        "Combien de clics par jour ? Devine, je paie le thé !",
        "Besoin d’aide ? Allez, droit au but !",
        "T’appuie pas sur les caisses ! Qui va tout rempiler ?",
        "Tu as le temps de bavarder un peu ?",
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Eh bien dis donc, super, merci beaucoup !",
        "Pour moi ? Alors ça reste hors des comptes du stock !",
        "Dis donc, tu sais t’y prendre pour faire plaisir !",
        "Merci ! Clic… Un bonheur de plus aujourd’hui !",
        "Pas mal du tout, tu as du goût !",
        "Un cadeau surprise ? Tu as une faveur à demander, avoue !",
        "Bien reçu ! Ton geste, je m’en souviendrai. Merci !",
        "Ton choix ? Ha, j’aurais pas fait mieux !",
        "Merci ! Pour trouver un article sans détour, demande-moi !",
        "En plein dans le mille ! J’adore !",
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Minute ! Mais c’est sur ma liste de souhaits !",
        "Tu as retenu mon souhait ? Ta mémoire vaut presque la mienne !",
        "Bien joué ! Pour une fois, j’ai rien vu venir !",
        "J’ai même oublié de cliquer sur mon compteur !",
        "Depuis le temps que j’en rêve ! Enfin !",
        "Merci ! Je pourrais compter un chariot de plus !",
        "Je le note en tête de page, je t’en dois une belle !",
        "Moi qui ai la répartie facile, j’en reste sans voix !",
        "Avec cet œil, tu pourrais m’aider à trier le stock !",
        "Je le note en tête du carnet, pour y repenser à chaque fois !",
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Je t’ai gardé ton cadeau, passe vite le prendre !",
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Clic ! Tu as pris ton cadeau. Le compte est bon !",
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Clic… Tu devines ? Même en balade, je compte mes pas !",
        "Sans mon compteur dans la poche, mes doigts s’ennuient !",
        "Je saurais compter les trajets du wagonnet, à vide et à plein !",
        "Je repère les cultures. En stock, que des têtes connues !",
        "Cent pas, ça te prend combien de temps ? Je compte si tu veux !",
        "Comment compter les poissons sans compter deux fois le même ?",
        "Au soleil, pas de comptes ! Mais les chiffres me viennent tout seuls !",
        "Compter un équipage, c’est plus dur que des caisses. Ça bouge !",
        "Une caisse de travers à l’entrée de l’Entrepôt ? Je la repère illico !",
        "Un compte me revient en marchant. Ma tête court plus que mes jambes !",
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! Je vais vérifier le toit de l’Entrepôt.",
        "Je garde mon compteur au sec. S’il prend l’eau, adieu les clics !",
        "Clic… Si je comptais les flaques, mon compteur aurait du boulot !",
        "Mon cauchemar sous la pluie ? Les bons de livraison illisibles !",
        "Laissons l’entrée libre ! Sinon qui me tiendra le parapluie ?",
        "Compter les caisses, oui. Les gouttes, je déclare forfait !",
        "Surélever les caisses, c’est du travail, mais ça évite des pertes !",
        "Mon imper trop grand gonfle comme une caisse en carton !",
        "Le bruit de la pluie me réveille, je fais mes comptes à toute allure !",
        "Après la pluie, tu m’aides à porter des caisses ? Je te revaudrai ça !",
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Clic ! Je viens de noter mon souhait : {item} !",
        "{item}… Tu as ça chez toi ? J’y pense souvent.",
        "J’ai fait mes calculs ! Mon envie du jour : {item} !",
        "{item}… Sur ma liste, pas sur ton ardoise, hein !",
        "Trois fois que je refais les comptes. Verdict ? {item} !",
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Euh… J’ai gardé un cadeau pour toi, tu sais.",
        "Ton cadeau est prêt… Passe quand tu peux.",
        "J’ai mis ton cadeau à part… Tu passes aujourd’hui ?",
        "J’ai un cadeau pour toi… J’espère qu’il te plaira.",
        "Tout est prêt. Tu peux prendre ton cadeau aujourd’hui.",
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Bonjour… Tu cherches quelque chose à l’Entrepôt ?",
        "Une caisse de travers et je dois la redresser…",
        "Après le compte, chaque caisse à sa place… Ça me rassure.",
        "Donne-moi le nom de l’article, je saurai où le trouver.",
        "Bonjour… On avance tranquillement ensemble ?",
        "Je cherche la place la plus stable pour chaque caisse.",
        "Pardon, je recomptais les caisses de tête…",
        "Je parle un peu bas… Tu m’entends bien ?",
        "Préviens-moi avant de déplacer une caisse, que je le note.",
        "Tu aimes quel temps ? Moi, le soleil avec un peu de vent.",
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh… C’est vraiment pour moi ? Merci beaucoup.",
        "Oh… Quel beau cadeau ! Comment te remercier ?",
        "J’en prendrai grand soin… Merci beaucoup.",
        "Je vais noter ce jour dans mon petit carnet. Merci.",
        "Ton cadeau me réchauffe le cœur, tout d’un coup.",
        "Merci… Je sais mal le dire, mais je suis très heureux.",
        "Pardon de demander… Comment as-tu eu cette idée ?",
        "J’accepte… Et je garderai ton geste en mémoire.",
        "Tu as choisi ça pour moi ? Merci pour tant de soin…",
        "Merci… Dis, je rougis un peu, non ?",
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh, mais… c’est exactement ce dont j’avais si envie !",
        "Tu as si bien retenu mon souhait… Ça me touche.",
        "Merci ! J’en ai les mains toutes chaudes !",
        "Pardon… Mes mains tremblent un peu d’émotion.",
        "J’en rêvais. Maintenant je suis un peu gêné…",
        "Je note la date en première page, pour penser à toi.",
        "J’en ai les larmes aux yeux… De joie, hein !",
        "Mon souhait se réalise et je ne sais plus quoi dire…",
        "Merci du fond du cœur. Mon plus beau cadeau de l’année !",
        "Je peux te redire merci ? Une fois, ça me semble peu…",
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Euh… Ton cadeau t’attend, passe quand tu peux.",
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu as pris mon cadeau… J’avais peur de parler trop bas.",
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Oh… Quelle chance de te croiser dehors.",
        "Une belle pile de caisses, j’aime me retourner pour la revoir de loin.",
        "Si un agneau approche, je peux le caresser ? Il ne cogne pas, hein ?",
        "La cour est vaste à côté de l’Entrepôt. Ça me fait tout drôle.",
        "Un wagonnet ne sonne pas du tout comme un chariot de caisses.",
        "La mer est si vaste… Ce que je ne peux pas compter m’intimide.",
        "Si mon pas lent ne te gêne pas… On marche un peu ensemble ?",
        "Je me rappelle même la place des cailloux en chemin… C’est gênant.",
        "Quand le soleil tape, j’aime rester un peu sous un arbre.",
        "De l’eau, du calme et un peu de vent… Je resterais là des heures.",
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut… J’aime mieux savoir les caisses empilées à l’intérieur.",
        "Les manches de mon imper me tombent toujours sur les mains.",
        "Avec la pluie et ma petite voix… Tu m’entends bien ?",
        "Sous la pluie, je préfère éloigner les caisses de la porte.",
        "J’évite les flaques… Les chaussures qui couinent, ça me gêne.",
        "Quand la pluie vide les chemins, j’aime bien me promener.",
        "Pas d’imper ? Ne reste pas sous la pluie… Je t’en cherche un ?",
        "J’ai noté une petite fuite sous l’auvent de l’Entrepôt.",
        "Sur mon imper, on dirait que la pluie frappe à la porte.",
        "En attendant la fin de l’averse… On cherche un abri ensemble ?",
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Euh… Voilà ce qui me ferait plaisir aujourd’hui : {item}.",
        "{item}… J’en rêve depuis longtemps. J’ose à peine le dire.",
        "J’ai noté mon souhait. Regarde… {item}.",
        "Si tu en vois aujourd’hui, tu penseras à moi ? {item}.",
        "Je te dis mon souhait tout bas… {item}.",
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt ! Devine ce que j’ai choisi !",
        "Viens prendre ton cadeau, j’ai hâte de voir ta tête !",
        "Même en écrivant, j’y pense ! Tu n’as pas pris ton cadeau !",
        "J’ai entouré la date ! Tu peux prendre ton cadeau aujourd’hui !",
        "Ton cadeau est prêt ! Tu me diras si j’ai bien choisi ?",
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Waouh ! Viens voir, la fiole a changé de couleur !",
        "Pourquoi les vers sortent après la pluie ? Ça m’intrigue !",
        "Une petite note et… voilà ! Dis-moi tout !",
        "Un essai raté, ça m’intéresse ! Qu’est-ce qui a changé ?",
        "À l’odeur seule, tu reconnaîtrais combien de récoltes ?",
        "Chut, ne touche pas la fiole ! Ça décante.",
        "J’ai rêvé d’expériences ! Au réveil, j’ai tout noté !",
        "Ce liquide, tu le vois bleu ou plutôt violet ?",
        "Oh, mon carnet est encore plein ! Il m’en faut un neuf !",
        "Du nouveau dans la cour ? Raconte vite !",
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Waouh, pour moi ? Qu’est-ce qui t’a donné cette idée ?",
        "Mon cœur s’emballe ! Je peux compter les battements ?",
        "Merci ! Je peux en faire un croquis dans mon carnet ?",
        "Quand tu choisis un cadeau, tu regardes quoi en premier ?",
        "Comment as-tu pensé à ça ? Quelle belle surprise !",
        "Merci ! Je note ça tout au début du carnet !",
        "Voyons de près… Oh, où as-tu déniché ça ?",
        "Ma question, c’était quoi ? J’en oublie tout de joie !",
        "Je suis trop contente ! Tu reviens bientôt, dis ?",
        "Merci ! Ma règle serait assez longue pour mesurer ma joie ?",
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh, c’est ça ! Où as-tu trouvé ça ?",
        "J’en ai plein de dessins dans mon carnet ! Regarde !",
        "Je respire pour me calmer… Non, impossible !",
        "Tu as retenu mon souhait ? Quelle mémoire !",
        "Génial ! Vite, je note tout tant que c’est frais !",
        "Une étoile sur cette page et je la retrouve tout de suite !",
        "J’ai tant imaginé ce moment ! Et c’est encore mieux en vrai !",
        "Merci ! Un vœu exaucé, encore plus de questions ! Pourquoi ?",
        "Mon cœur bat si vite… Je note cette émotion aussi ?",
        "Tu as mis combien de temps entre la trouvaille et le cadeau ?",
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt, viens vite le chercher !",
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Alors, le cadeau que tu as reçu, tu l’avais deviné ?",
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Sur le terrain ! Déjà vu une fourmi porter plus gros qu’elle ?",
        "Les ronds dans l’eau, c’est les bulles des poissons ou le vent ?",
        "Drôles de feuilles ! Je vais les faire sécher dans mon carnet !",
        "Si les agneaux broutent tous du même côté, l’herbe y est meilleure ?",
        "Et si le minerai cachait un truc inédit ? Je veux voir !",
        "La mer est bleue ou verte… Si on change d’angle, la couleur change ?",
        "La même fleur vue sous un autre angle, je l’ai à peine reconnue !",
        "Tu as déjà mesuré ton ombre ? À quelle heure est-elle la plus courte ?",
        "Ferme les yeux ! Combien de sons différents tu distingues ?",
        "Si un insecte se pose sur ton épaule, tu me laisses l’observer ?",
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! Combien de vers vont venir prendre l’air ?",
        "Tu as vu les gouttes dans les flaques ? Ces cercles, c’est si joli !",
        "Mon carnet reste sous mon imper, mais j’ai trop envie de noter ça !",
        "D’où vient cette odeur de terre sous la pluie ? Vite, je note !",
        "Pourquoi les gouttes restent rondes en roulant sur les feuilles ?",
        "J’étouffe sous cet imper, mais il garde mon carnet au sec !",
        "Les escargots sortent sous la pluie. Où vont-ils avec leur coquille ?",
        "J’ai recueilli de la pluie. Qu’est-ce que je vais y trouver ?",
        "S’il tonne, je compte les secondes après l’éclair. Tu essaies aussi ?",
        "Un arc-en-ciel après la pluie ? J’aimerais mesurer sa largeur !",
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Dis, je suis curieuse ! Tu as ça ? {item} !",
        "{item}… J’en ai fait des dessins, j’aimerais tant en recevoir !",
        "{item}… Qu’est-ce que j’ai hâte !",
        "Devine ce que j’ai noté sur ma liste ! Hé hé, {item} !",
        "Oh, je sais ce que je veux ! {item} !",
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ah, une note… Tu n’as pas encore pris ton cadeau.",
        "Ton cadeau est prêt… Oui, la date est bonne, c’est aujourd’hui.",
        "J’ai vérifié, c’est bien ton cadeau que j’ai réservé.",
        "Où ai-je noté ça… Ah ! Ton cadeau, c’est aujourd’hui.",
        "J’ai un cadeau pour toi. Pense à passer le prendre.",
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Voyons… Ah, te voilà ! Pardon, je réfléchissais.",
        "Trois résultats identiques. Hasard ? Il faut recommencer.",
        "Attends voir… Quelque chose cloche avec ce chiffre.",
        "Sous ma loupe, tu vois les nervures se diviser en deux ?",
        "J’ai réfuté ma théorie d’hier ! Heureusement que j’ai creusé.",
        "Hum ? Pardon, quand je réfléchis, je décroche.",
        "Trois jours sur cette énigme et je n’y vois pas plus clair.",
        "En lisant, je me demande toujours quelles preuves on a.",
        "Mon carnet est plein. J’ai encore tant de questions !",
        "Assieds-toi… Enfin, une chaise est libre, là-bas.",
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Tiens, pour moi ? Merci, ça me touche.",
        "Plongé dans mes livres, j’ai failli ne rien voir… Merci !",
        "Voyons ça de près… Hum, ton choix me plaît.",
        "Merci ! Tiens, j’ai encore mon carnet à la main.",
        "Pourquoi ce choix ? Ah, me voilà encore à tout creuser.",
        "Merci. J’ai toujours envie de tout revoir à la loupe.",
        "Merci et pardon… J’étais perdu dans mes pensées.",
        "J’accepte ton cadeau… À vrai dire, je suis ravi.",
        "Je note ton geste. Il n’y a pas que les expériences !",
        "Tu as pensé à moi ? … Enfin, merci pour ton attention.",
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Tiens, mais c’est exactement ce que j’espérais !",
        "Je vérifie… Ah oui, aucun doute, c’est bien ça !",
        "Hé hé… Pardon, je ris tout seul de joie.",
        "Je comptais m’en occuper moi-même après cette étude…",
        "Curieux… Même après tant d’attente, quelle surprise !",
        "Quelle surprise… Je dois remettre mes idées en ordre.",
        "J’espérais ça depuis longtemps. Merci, vraiment.",
        "Ma joie a chassé l’énigme de mon esprit !",
        "La joie me fait perdre mes mots… Merci !",
        "Merci infiniment. Je tiens beaucoup à ton cadeau.",
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Je n’ai pas oublié ton cadeau. Passe aujourd’hui.",
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Je t’ai remis ton cadeau… Je raye la note du carnet.",
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Hum, même en promenade, je réfléchis presque toujours à quelque chose.",
        "Un mouton au repos toujours au même endroit… Une coïncidence ?",
        "L’intervalle entre les vagues… Ah, pardon, je compte tout haut.",
        "À quelle vitesse filent les nuages ? Il me faudrait un repère.",
        "Un wagonnet plein fait-il plus de bruit ? Difficile à dire.",
        "Entre matin et soir, combien de degrés d’écart dans le bassin ?",
        "Absorbé, je trouve le chemin plus court. Je marche plus vite ?",
        "Feuilles opposées ou alternes ? Vérifions avant de noter.",
        "Marcher aide à réfléchir. Du moins, je l’ai testé plusieurs fois !",
        "Passe à gauche, je prends à droite… C’est plus commode.",
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Tiens, il pleut… Absorbé, je n’avais rien remarqué.",
        "On m’a rappelé de mettre mon imper. Heureusement !",
        "Une goutte sonne clair, l’autre plus sourd… Pourquoi cet écart ?",
        "Mon imper gêne la prise de notes. Je retiens tout de tête.",
        "La forme des flaques permet-elle de déduire le relief du sol ?",
        "L’épaisseur des nuages prédit-elle la durée de la pluie ? À tester…",
        "Des gouttes sur ma loupe et je ne vois plus rien. Peu pratique !",
        "À force d’observer les flaques, j’ai fini un jour par marcher dedans.",
        "Le bruit de la pluie aide à se concentrer. Chez moi, en tout cas.",
        "Après la pluie, j’irai voir ce qui sort de la terre humide.",
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Tout bien réfléchi, voici mon souhait : {item}.",
        "Hum… Même en balade, j’y pense : {item}.",
        "Mon souhait ? Je l’ai noté dans mon carnet : {item}.",
        "Une question me tracasse… Voilà ce que je cherche : {item}.",
        "Tiens, j’ai une envie ces jours-ci… {item}.",
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, oublie pas ton cadeau ! Je l’ai réservé pour toi.",
        "Je te garde ton cadeau. Viens le prendre, enfin !",
        "Je lâche ton cadeau quand tu le tiens bien, compris ?",
        "J’ai bien choisi ton cadeau ! Viens voir si ça te plaît !",
        "Prends ton cadeau, que je retourne aux clients !",
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Je reconnais tes pas ! Pff, j’ai juste l’oreille fine.",
        "Tu veux apprendre ce nœud ? Donne ta main, tourne doucement.",
        "Étiquette vers l’extérieur, pour les porteurs. Évident, non ?",
        "Assieds-toi ! Te voir debout me fatigue les jambes !",
        "Écris plus gros, qu’on puisse lire ! J’ai du papier, moi.",
        "Essuie tes semelles ! Si tu glisses, je te relève pas !",
        "Le coin pique ? Replie-le… Laisse, tu vas te couper !",
        "Je recolle les rabats ! J’ai pas le temps de lire le courrier !",
        "Si mon nœud se défait, reviens ! Pff, il tiendra.",
        "Thé trop chaud ? Attends, je le laisse refroidir pour toi.",
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Destinataire… Célie ? J’ai pas l’habitude. Merci !",
        "Un cadeau ? Je croyais que tu avais un envoi ! Merci.",
        "Pas question de le mettre au registre ! C’est pour moi !",
        "Bon, j’accepte ! File pas, je t’ai pas encore dit merci !",
        "Exprès pour moi ? Entre boire un verre d’eau !",
        "T’as pas trop mauvais goût… Bon, j’adore ton cadeau !",
        "Je vérifiais juste la cire sur mes mains. J’aime ton cadeau !",
        "Ton choix à toi ? Alors… merci. Sincèrement.",
        "Oui, je note la date. J’ai le droit d’être contente, non ?",
        "Bien reçu ! Non, je souris pas… Bon, un peu alors.",
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh, c’est ça ! J’ai crié ? Ben, je suis contente, quoi !",
        "Tu as retenu ma liste ? Pff, belle mémoire !",
        "C’est ça ! J’ai pas tendu la main trop vite… À peine !",
        "Ça fait pas si longtemps que j’attends… Bon, si !",
        "Moi qui voulais dire merci dignement, je bredouille !",
        "Si ça me plaît ? Tu vois pas mon sourire ?",
        "Comment t’as choisi ? Assieds-toi, souffle et raconte !",
        "Ton nom au dos de ma liste ? Pour savoir qui remercier !",
        "Pff, je l’échangerais pour rien ! Tu l’as choisi pour moi !",
        "C’est ce que je voulais. Merci… Ça, je le redis volontiers !",
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Viens vite prendre ton cadeau, que j’arrête d’y penser !",
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Je t’ai donné ton cadeau ! Il te plaît, oui ou non ?",
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je me balade, et alors ? Je réfléchis encore aux nœuds !",
        "Un nœud de travers ? Je le refais, c’est plus fort que moi !",
        "Si la bâche bouge, je la tends. Faut garder les colis au sec !",
        "Boutonne ton col contre le vent marin. Je le remettrai pas, moi !",
        "Tu veux marcher avec moi ? Dis-le… Bon, je ralentis !",
        "Si le vent parfume le comptoir, je dirai qu’on m’a offert des fleurs !",
        "Si on trouve un banc, on se pose. J’ai pas dit que je fatigue !",
        "Pff, je t’attendais pas ! Je passais par hasard !",
        "Un bonbon en poche, et alors ? Je peux croiser quelqu’un qui a faim !",
        "Une étiquette de travers me gêne de l’autre côté de la rue !",
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Sous la pluie, je vérifie les bâches en premier. Évidemment !",
        "Ma capuche de travers ? T’aurais pu me le dire plus tôt !",
        "Pas d’imper ? À l’abri ! Sinon, qui te trouvera une serviette ?",
        "La pluie nous retarde ? Préviens les clients ! Ils attendent !",
        "Évite les flaques ! Sinon gare aux pieds trempés, je te préviens !",
        "La pluie sur les colis, ça me serre toujours le cœur.",
        "Double nœud sur mon imper ! Si tu en portes un, serre-le bien !",
        "La pluie, c’est apaisant… Pff, j’ai pas dit que je voulais rester !",
        "Change tes chaussures mouillées ! Va pas prendre froid !",
        "Après la pluie, un thé au comptoir ? Enfin, si c’est sur le chemin !",
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "{item}… J’y pense pas du tout ! Bon, un peu…",
        "Sur ma liste : {item}. Hé, lis pas tout haut !",
        "{item}… J’y pense pas tous les jours, juste parfois !",
        "{item}… Si on m’offrait ça, je… oui, je serais contente !",
        "Mon souhait ? {item}, quoi… Je le répéterai pas !",
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Avant de partir, passe me voir. Ton cadeau est prêt.",
        "Un mot dans mon classeur me rappelle de te donner ton cadeau.",
        "J’aimerais te remettre ton cadeau en personne.",
        "Je n’ai pas oublié de préparer ton cadeau. Il t’attend.",
        "Ton cadeau est prêt. Passe à ton aise, je t’attends.",
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ? Assieds-toi, je te garde cette chaise libre.",
        "Prends ton temps, je laisse mon classeur ouvert.",
        "Une dame a bavardé une demi-heure pour du sel. Adorable.",
        "Je vérifie toujours la bâche deux fois, par précaution.",
        "Encre illisible ? Je préfère revoir ça avec le client.",
        "Une livraison à l’heure, c’est toujours un soulagement.",
        "Quelque chose à me confier ? Rien ne presse, j’écoute.",
        "Un enfant attendait son colis. Je lui ai tenu compagnie.",
        "Besoin de repos ? Je peux m’asseoir avec toi.",
        "Je garde de la cire en réserve pour éviter l’attente.",
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci. Je pose juste mon classeur.",
        "Je m’attendais à une commande… Belle surprise, merci.",
        "J’accepte avec grand plaisir. Merci infiniment.",
        "Je me souviendrai de ton geste comme d’une promesse. Merci.",
        "Tu as choisi avec soin. Tu me racontes comment ?",
        "Merci pour le détour… Assieds-toi un peu avant de partir.",
        "Merci… J’en sourirai encore en chemin.",
        "Quel plaisir. Merci d’avoir pensé à moi.",
        "C’est toi qui as choisi ? Ça se voit, ça me plaît tant.",
        "Merci du fond du cœur. Je n’oublierai pas ton geste.",
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Mais… Comment as-tu trouvé ça ? Quelle surprise.",
        "De joie, j’en oublie ce que je voulais te dire.",
        "Oui, c’est ça… Mon rêve secret depuis si longtemps.",
        "Pardon, j’ai le cœur si plein que les mots me manquent.",
        "Même mon petit souhait comptait autant pour toi…",
        "Enfant, j’attendais parfois en vain… Cette fois, c’est là.",
        "J’ai tant à dire… Merci, c’est le mot le plus sincère.",
        "Je peux l’admirer encore un peu ? Il me plaît tant.",
        "Je vais m’asseoir pour m’en remettre… Viens près de moi.",
        "J’écoute les souhaits des autres. Le mien se réalise… Merci.",
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Passe aujourd’hui quand tu peux.",
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Je t’ai remis ton cadeau. Je n’oublie pas mes promesses.",
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même en sortant, je pense encore aux commandes. L’habitude…",
        "Marchons sans hâte. Si tu veux parler, prends ton temps.",
        "Ces roues, les gens qui attendent un colis les entendent-ils aussi ?",
        "Quand un bateau approche, je me demande qui l’attend à terre.",
        "Quand l’agneau bêle, je l’écoute. Il a peut-être un mot à dire.",
        "Pour livrer, je préfère un bon chemin à un raccourci.",
        "Même par beau temps, j’emporte une bâche pour les livraisons.",
        "Même si tu as beaucoup à faire, pense à souffler un peu.",
        "J’espère toujours que le colis répondra aux attentes du client.",
        "Au calme, on trouve peu à peu les mots qu’on cherchait.",
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Pas d’inquiétude, j’ai vérifié les bâches deux fois avant de sortir.",
        "Si tu portes un imper, ferme bien le col pour éviter les infiltrations.",
        "Si la pluie retarde une livraison, j’envoie un mot au client.",
        "Les dalles glissent. Marchons doucement, je t’accompagne.",
        "Les roues éclaboussent dans les flaques. Rapprochons-nous du bord.",
        "Si la pluie couvre ta voix, tu veux bien répéter ?",
        "Combien de temps va-t-il pleuvoir ? Je peux t’écouter tant que tu veux.",
        "Sous la pluie, je vérifie la cire des lettres. Le papier est fragile.",
        "Pieds mouillés ? J’ai un chiffon sec au comptoir, passe t’essuyer.",
        "J’aime bavarder avec toi au son de la pluie.",
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ai aussi un souhait à te confier… {item}.",
        "Si tu en vois aujourd’hui, tu penseras à moi ? {item}.",
        "{item}… À vrai dire, j’en rêve depuis longtemps.",
        "Moi aussi, j’ai envie de quelque chose… {item}.",
        "{item}… J’espère en voir aujourd’hui.",
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Les astres te désignent ! Viens chercher ton cadeau !",
        "Une étoile sur ma carte me rappelle ton cadeau. Tu viens ?",
        "J’ai ton cadeau. Tends la main et le sceau se brisera !",
        "Je monte la garde près de ton cadeau. Te voilà enfin !",
        "Par mon sceptre étoilé, ce cadeau n’est qu’à toi !",
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Pile à temps ! Mon sceptre étoilé s’éveille aussi !",
        "Un maillet, ça ? T’en connais qui jettent des sorts ?",
        "Où veux-tu voir les étoiles ? J’y ouvrirai un vasistas.",
        "Ce cercle magique… euh, c’est mon plan des fondations.",
        "Il manque un demi-pouce à cette poutre. Tu veux ma règle ?",
        "Tu m’as trouvée classe ? … Redis-le pour voir.",
        "Je le devine… il faut prolonger le toit d’un bon pied.",
        "Écoute le bois. Il me dit que ce clou bouge.",
        "Si je libère mon œil… Hé, touche pas à mon bandeau !",
        "Tu sais quoi bâtir ? Moi, j’ai déjà la formule.",
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Au nom des astres, j’accepte ton cadeau !",
        "Un cadeau pour moi ? J’en ai oublié ma formule !",
        "J’adore ton cadeau. Approche un peu… merci.",
        "Je déclare ton cadeau trésor du jour !",
        "Même les astres n’avaient pas vu venir ce cadeau. Merci !",
        "Je pose mon sceptre. Ton cadeau mérite mes deux mains.",
        "Tu me voyais peiner sur mes plans ? Tu tombes bien !",
        "Et si j’appelais ton cadeau Étoile du matin ?",
        "J’ai tant souri que ça ? C’est vrai, j’adore ton cadeau.",
        "Merci ! Je marque ce jour d’une étoile dans mon agenda.",
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est ça ! Mon sort de vœu a marché… Merci !",
        "Je l’ai dit à une étoile filante. Comment tu as su ?",
        "Tu l’as trouvé ! Je peux sourire en cachette un instant ?",
        "Je voulais te dire merci dignement, mais je suis aux anges !",
        "Tu as exaucé mon vœu. Tu fais de la magie aussi ?",
        "J’ai raté dix croquis et toi, tu m’apportes l’original !",
        "C’est mon vœu ! Tu as la première place parmi mes alliés !",
        "Après tant d’attente, je l’ai enfin sous les yeux. Merci.",
        "Tu as deviné mon vœu ! Mon bandeau ne cache donc rien ?",
        "Le trésor de mes rêves est là… Pince-moi, vite !",
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Viens briser le sceau des astres !",
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu as reçu ton cadeau ! Foi d’étoile… je rougis pas !",
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "J’ai préparé ton cadeau. Tu viens voir ?",
        "Ton cadeau attend… J’ai refait le nœud du lapin trois fois !",
        "Tu as un instant ? Je tiens à t’offrir ce cadeau moi-même.",
        "Viens prendre ton cadeau. J’ai mis du temps à le choisir.",
        "On t’attend pour ton cadeau ! Mon lapin dresse les oreilles !",
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Je pose la poutre pour pas te cogner.",
        "Dis, le nœud de mon lapin est de travers ?",
        "Je ferais bien grimper un rosier rose sur un treillis.",
        "Regarde ce copeau qui s’enroule… on dirait une rose !",
        "Je porte la poutre. Tu veilles sur les oreilles du lapin ?",
        "Une balançoire à deux au jardin… Tu viendrais avec moi ?",
        "Tu aimes quel rose ? Moi, celui des fleurs de pêcher.",
        "Avec les chutes, j’ai fait un rocking-chair à mon lapin.",
        "Touche cet accoudoir ! Je l’ai poli. Un vrai pétale !",
        "Si je grave deux cœurs sur le banc, ça fait trop ?",
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Merci ! À peine la sciure enlevée, voilà ton cadeau !",
        "Pour moi ? Je croyais que tu voulais un coup de main.",
        "Tu l’as choisi rien que pour moi ? Je sens que je rougis.",
        "J’adore ! Viens voir, toi aussi, mon petit lapin.",
        "J’ai pris ton cadeau à deux mains. Merci !",
        "Merci d’avoir pensé à moi. Ça me donne du cœur à l’ouvrage !",
        "Devant ton cadeau, je savais plus quoi faire de mes mains.",
        "J’ai vite regardé si j’avais de la sciure sur les mains.",
        "Je souriais comme un idiot… Merci pour ton cadeau !",
        "Tu as l’œil ! Ton cadeau, je l’ai aimé au premier regard.",
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est ça ! J’ai rêvé cette nuit que tu me l’offrais.",
        "Tu te souviens de mon souhait… Ça me fait si plaisir.",
        "Enfin ! Écoute, mon cœur cogne plus fort que mon marteau.",
        "Mon vœu se réalise ! Je peux te prendre dans mes bras ?",
        "Tu as entendu le vœu que j’ai murmuré à mon lapin ?",
        "C’est ce que je voulais le plus ! Il faut que je m’assoie.",
        "J’en rêvais… Je ne pensais pas en pleurer de joie !",
        "C’est pile ça ! Merci, j’en ai les mains moites.",
        "Comment tu as trouvé ça ? Raconte-moi depuis le début.",
        "Je vais noter la date. Tu as réalisé mon rêve.",
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai mieux choisi ton cadeau qu’un ruban rose. Viens voir !",
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "J’ai eu plus le trac pour ce cadeau que pour lever une poutre !",
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "J’ai ton cadeau ! Pas un sou à payer, parole de marchande !",
        "Hé, je te garde ton cadeau ! Viens le prendre, sans façon !",
        "Pas de prix sur ce cadeau, c’est rien que pour toi !",
        "Viens prendre ton cadeau ! Entre amis, pas de manières !",
        "Rapporté du nord exprès pour toi ! Viens voir ton cadeau !",
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "De quelle région tu veux des nouvelles ? J’ai bourlingué !",
        "Je parle franc ! Pose toutes tes questions !",
        "Du cuivre pour de l’argent ! Il me croyait aveugle ?",
        "Trois jours de route et mes semelles sont en papier !",
        "Une histoire de marchandise de choix ou de contrefaçon ?",
        "Au nord, je trouve le bon thé les yeux fermés !",
        "Le prix le plus fou qu’on t’ait demandé ? Raconte !",
        "File pas ! Cinq minutes pour causer et reposer mes pieds !",
        "Une étoffe, je regarde et je touche. On me trompe pas !",
        "J’aime conclure une vente, mais encore plus me faire un ami !",
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Ha ha, pas de monnaie à rendre cette fois !",
        "Merci ! J’aime ta franchise, ça fait plaisir !",
        "Pas question de mettre ton cadeau en vente !",
        "Même une vieille routière comme moi salue ton flair !",
        "Je prends sans chichi ! Je te revaudrai ça !",
        "Merci ! Pile à mon goût, tu as visé juste !",
        "Je vérifie tout. Ta gentillesse, je la sais authentique !",
        "Je garde ton cadeau ! Je le vendrais pas à prix d’or !",
        "Merci ! Ce cadeau valait bien toute cette route !",
        "Quel œil ! On compare nos talents un de ces jours ?",
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Pile ce que je voulais ! T’as déniché ça où ?",
        "De tous mes voyages, c’est ton cadeau qui me plaît le plus !",
        "Meilleur flair qu’une marchande ambulante, chapeau !",
        "Je l’ai reconnu de suite, c’est le trésor que j’attendais !",
        "Même pour la fortune d’un roi, je ne vendrais pas ça !",
        "Ha ha ! Même ma meilleure affaire me fait moins plaisir !",
        "Après tant de voyages, tu me laisses sans voix !",
        "Ma liste, tu la connais mieux qu’un registre ! Chapeau !",
        "C’est ça, l’amitié ! Parole de Céline !",
        "Merci ! J’en rirai de joie tout le long de la route !",
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend, viens vite !",
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Ha ! Tu as ton cadeau, et ça te coûte pas un sou !",
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Un tour, deux mots avec les gens et je prends le pouls du marché !",
        "J’adore voir au manoir comment on fabrique les bonnes choses !",
        "La laine, ça s’examine de près. Pas question de juger de loin !",
        "À chaque arrivée au port, je veux voir les raretés en premier !",
        "Le minerai m’a coûté cher. D’abord, j’examine, puis je négocie !",
        "Tu cherches des renseignements ? Dis-moi tout !",
        "Après tant d’années sur les routes, j’aime encore flâner au manoir !",
        "On veut casser mes prix ? Ha, même pas en rêve !",
        "Si je passe à l’est, je verrai quelles étoffes ont la cote !",
        "De la lumière pour examiner la marchandise ! La qualité se voit !",
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Quand il pleut en route, premier réflexe, je fixe bien la toile !",
        "On se raconte nos aventures de voyage sous la pluie ? J’en ai plein !",
        "Cet imper troqué au sud, c’est du sérieux ! Pas une goutte ne passe !",
        "Plutôt un détour que de m’embourber dans un raccourci !",
        "Pas d’imper ? À l’abri ! On voyage mal les habits trempés !",
        "Attention, quand la marchandise est mouillée, on juge mal sa qualité !",
        "Gare aux flaques ! On va pas loin les pieds trempés !",
        "Tu t’arrêtes pour m’écouter sous la pluie ? Ça, c’est de l’amitié !",
        "J’ai fait plus de kilomètres sous la pluie qu’au soleil !",
        "Après la pluie, je te raconterai comment ma toile m’a servi de toit !",
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          "Approchez ! Des histoires du nord au sud, j’en ai à revendre !",
          "Un petit bonjour en passant ! Elle porte, ma voix, hein ?",
          "Hé, vous là-bas ! Oui, vous, venez donc voir !",
          "Moi, Céline, j’annonce mes prix haut et fort !",
          "Héler les clients, tout un art ! Voix forte et œil vif !",
          "À mon geste, on reconnaît Céline de l’autre bout de la rue !",
          "Tu m’aides à appeler les gens ? À qui aura la plus belle voix !",
          "Du nord au sud, des curiosités à raconter ! Venez discuter !",
          "Même le bras en compote, je fais signe. Si je ratais un ami !",
          "Passez pas sans vous arrêter ! Venez donc bavarder !",
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Franc jeu, voici mon envie du jour : {item} !",
        "{item}… J’en avais envie sur la route déjà !",
        "Ma liste, j’en fais pas mystère ! Tiens, {item} !",
        "{item}… Tu en as ? Je te le dis net, j’en rêve !",
        "Même au bout du monde, je garde mon souhait en tête : {item} !",
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt depuis un moment. Passe aujourd’hui.",
        "Viens prendre ton cadeau, pas besoin de marchander !",
        "Prends ton cadeau. Les bons sentiments, ça se pèse pas.",
        "Mon seul pense-bête du jour ? Te rappeler ton cadeau !",
        "Ton cadeau est prêt, prends-le en passant aujourd’hui.",
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Ma balance en laiton brille après le nettoyage, non ?",
        "Si la route me fatigue ? Demandons plutôt à ma balance !",
        "Tu veux te peser avec ma petite balance ? Je plaisante.",
        "Une averse m’a coûté trois théières à l’abri avec ma balance !",
        "Pour choisir, prends ton temps. Regarde avant de décider.",
        "Assieds-toi. Mon thé a tiédi, mais le cœur y est.",
        "On m’a proposé un faux poids hier. J’ai montré la sortie.",
        "Dix ans avec ma balance… Plus fiable que moi, entre nous.",
        "Pose tes questions. Je te dirai franchement ce que je sais.",
        "Dis-moi, qui te manquait ? Moi ou ma balance ?",
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Je pèse ça… Ha, je plaisante, merci !",
        "Voyons… Un cadeau de choix. Merci, vraiment.",
        "Un cadeau gratuit ! Même ma balance reste bouche bée.",
        "Merci. Ta gentillesse, je la vendrais à aucun prix.",
        "Quel œil ! Tu ferais des merveilles dans le commerce.",
        "J’accepte. Au prochain passage, je te prépare du thé !",
        "Merci vraiment… Entre nous, je plaisante pas cette fois.",
        "Tu veux que je te doive une faveur ? Marché conclu !",
        "Ton geste pèse trop lourd pour ma petite balance. Merci !",
        "Merci. Ton geste me tiendra compagnie sur les longs trajets.",
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh… Tout ce que j’espérais ! Où as-tu trouvé ça ?",
        "J’y pensais encore et tu exauces mon souhait. Merci !",
        "Moi qui parle tant, tu m’as coupé le souffle !",
        "Si je pesais ma joie, ma balance céderait !",
        "Merci infiniment… Laisse-moi savourer ça doucement.",
        "Moi qui pensais courir les rues… Ça épargne mes semelles !",
        "Tu as retenu mon souhait. Quelle joie, dis donc !",
        "Formidable ! Notre prochain verre, c’est moi qui l’offre.",
        "Ma balance de dix ans va entendre tes louanges !",
        "Pour dénicher les choses, tu me bats à plate couture !",
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Je garde ton cadeau. Passe aujourd’hui quand tu peux.",
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu as reçu mon cadeau. Mon amitié fait son poids, non ?",
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je me dégourdis les jambes et ma balance profite de la balade.",
        "Un agneau prendrait-il ma balance pour un grattoir à cornes ?",
        "Le poids d’un wagonnet ? À vue d’œil, je tomberais presque juste.",
        "Après le vent marin, je nettoie le sel sur ma balance.",
        "Flâner dans ta cour, c’est plus reposant qu’une journée de route !",
        "J’avais une histoire à te raconter… Ah, elle vient de m’échapper !",
        "Des récoltes bien calibrées, c’est joli et facile à peser.",
        "Les pas changent quand on décharge. On écoutera ensemble ?",
        "Au soleil, même le laiton de ma balance devient doux au toucher.",
        "Épargne mes vieux os, ralentis… Ha, je plaisante, je suis jeune !",
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Trois couches pour ma balance sous la pluie. Mieux couverte que moi !",
        "Deux rustines et mon vieil imper tient toujours tête aux averses.",
        "Sous la pluie, je fais des pauses pour l’écouter avec ma balance.",
        "Quel poids fait cette averse ? Ma balance en serait bien incapable.",
        "Ça glisse. Moi, je me relève, mais ma balance, si elle casse…",
        "Un temps à bavarder autour d’un thé. Tu as un moment ?",
        "Le ciel dans les flaques, c’est beau… Dommage, ça se vend pas !",
        "Sous la pluie, je pèse bien le trajet. Les semelles aussi ont un coût.",
        "Un abri ? Il nous faut un toit pour deux personnes et une balance.",
        "Après la pluie, je vérifie la route, même si le temps presse.",
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          "Un petit bonjour en passant ! On a bien une minute, même en voyage.",
          "Ma balance est juste au grain près. Essayez vous-même !",
          "Un coup d’œil ne coûte pas un sou ! Approchez !",
          "Bonne route… Hé, un petit signe de la main en retour ?",
          "Accueillir les clients, comme polir le laiton, demande de la patience.",
          "Hé, tu connais l’histoire de la balance voyageuse ? Viens écouter !",
          "Ce visage me dit quelque chose… Ha, viens t’asseoir et bavarder !",
          "Un signe de la main et nous voilà amis, habitués ou inconnus.",
          "Prix honnête et bon poids, je le dis depuis dix ans !",
          "À force de saluer, je me ferai peut-être de nouveaux amis !",
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Même en bavardant, je sais ce que je veux : {item}.",
        "J’ai confié mon souhait à ma balance… {item}.",
        "{item}… Même sur la route, j’y pense, tu sais.",
        "Pour les vœux, pas de marchandage. Je rêve de ça : {item}.",
        "Devine un peu ce que j’attends… {item} !",
      ],
    },
  },
  commerce: {
    female: {
      // 用途：蜜可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Dring-dring ! Ton cadeau de retour est emballé, viens vite le chercher !",
        "J’ai mis longtemps à le choisir ! Lâche le registre et ouvre-le d’abord !",
        "Ton cadeau attend près du comptoir. Je le garde à l’œil depuis ce matin !",
        "Hé, j’ai un cadeau pour toi ! Attrape-le bien !",
        "Le ruban est noué ! Si tu tardes, ma clochette va venir te chercher !",
      ],
      // 用途：蜜可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Dring-dring ! Te voilà enfin ! Les rues débordent de clients aujourd’hui !",
        "Hé, je ne suis pas une enfant ! Je suis directrice commerciale, adulte et fière !",
        "J’ai sillonné trois rues avec ma clochette ! Nos beaux produits méritent un beau prix !",
        "Regarde ma clochette en laiton : un tintement et tous les visiteurs se retournent !",
        "Qui a posé l’enseigne si haut ? Sur la pointe des pieds, j’affiche quand même mes prix droit !",
        "J’ai calculé la prime du jour : mets nos raretés en rayon, tout va partir !",
        "Ne me tapote pas la tête ! Je suis petite pour courir plus vite, pas trop jeune !",
        "Tu as une mine superbe ! Remplissons toutes nos boutiques à ras bord !",
        "Un visiteur vient de complimenter nos vitrines, j’ai fait deux tours de place de joie !",
        "Quel gâchis de laisser ça à l’Entrepôt ! Confie-le-moi, j’en tire un prix d’or !",
      ],
      // 用途：蜜可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Ouah, choisi exprès pour moi ? J’adore, merci beaucoup !",
        "Qu’il est raffiné ! Pas question de le mettre en rayon, je le garde pour moi !",
        "Héhé, merci ! Je vais agiter ma clochette avec encore plus d’entrain aujourd’hui !",
        "Quel œil sûr ! Même moi, directrice commerciale, je n’y trouve rien à redire !",
        "Merci de penser à moi ! Je vais faire deux tournées en plus pour booster nos ventes !",
        "Oups, un cadeau si soudain ? Ma clochette a failli perdre le rythme !",
        "Ce cadeau me plaît trop ! Je le pose en plein milieu de mon bureau !",
        "Merci ! Avec une attention pareille, impossible de me fâcher sur la pointe des pieds !",
        "Oh, c’est superbe ! J’ai cru un instant que tu me tendais une grille de tarifs !",
        "Je garde cette attention au chaud dans mon cœur. Merci de veiller sur moi !",
      ],
      // 用途：蜜可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Incroyable, c’est exactement le trésor dont je rêvais aujourd’hui ! Chapeau !",
        "Tu as deviné mon vœu ! J’ai envie de sauter trois fois sur place !",
        "J’en parlais encore pendant ma tournée ! Merci de me l’avoir trouvé !",
        "Mon cadeau rêvé ! Je décrète que c’est la plus belle journée de la directrice !",
        "Tu te souviens même de mon petit souhait… j’en ai presque les larmes aux yeux !",
        "Génial ! Je ne veux plus le lâcher. Merci de me gâter autant !",
        "Écoute, ma clochette tinte toute seule de bonheur ! Je l’attendais depuis si longtemps !",
        "Je comptais aller le dénicher après le service, et tu me l’apportes directement !",
        "Merci ! Ça me rend encore plus heureuse que de vider toute la rue d’un coup !",
        "Personne ne me connaît mieux que toi ! Je vais chérir ce trésor !",
      ],
      // 用途：蜜可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau de retour est prêt ! Viens vite l’ouvrir !",
      // 用途：蜜可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Et voilà, bien remis ! Mon choix va te plaire à coup sûr !",
      // 用途：大地图点击蜜可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je reviens de la rue commerçante : les visiteurs restent scotchés aux vitrines !",
        "Dring-dring ! Je teste à quel carrefour ma clochette porte le plus loin !",
        "Un passant m’a demandé où étaient mes parents… Je lui ai montré mon badge sur la pointe des pieds !",
        "Ajoute des parkings et des auberges : avec plus de passage, les rayons se vident à vue d’œil !",
        "J’adore courir dans les rues au soleil, toutes les enseignes brillent de mille feux !",
        "L’odeur devant la Boulangerie m’a donné faim avant même les clients !",
        "Regarde cette foule ! Nos articles les plus chers vont s’arracher en un clin d’œil !",
        "J’ai beau faire de petits pas, personne ne parcourt le manoir plus vite que moi !",
        "En passant près du massif, j’imaginais des fanions colorés sur nos nouvelles boutiques !",
        "Les bonnes affaires se gagnent sur le terrain ! Viens observer le flux des visiteurs avec moi !",
      ],
      // 用途：大地图点击蜜可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Une petite pluie ne m’arrête pas ! Imperméable sur le dos, ma clochette tinte pareil !",
        "Sous la pluie, les visiteurs s’abritent en boutique : moment idéal pour vendre nos perles !",
        "Ne ris pas de mon manteau long ! C’est un modèle anti-éclaboussures, pas trop grand !",
        "J’ai vérifié tous les auvents : rayons et coffrets restent parfaitement au sec !",
        "Il fait frais sous la pluie, deux tours de quartier sans même transpirer !",
        "Attention aux flaques ! Avant de tremper tes chaussures, abrite-toi avec moi sous l’auvent !",
        "Les gouttes qui claquent sur la toile… on dirait des pièces d’or qui tombent en caisse !",
        "J’ai essuyé ma clochette au chiffon huilé, hors de question qu’elle rouille !",
        "Tu vois ? Quand il pleut, les clients flânent plus longtemps et achètent davantage !",
        "Dès l’éclaircie, on ira compter combien de pièces nos boutiques ont rapporté !",
      ],
      // 用途：大地图点按有心愿的蜜可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Aujourd’hui, j’ai vraiment envie de ça : {item} !",
        "Dring-dring, j’attends avec impatience cet article : {item} !",
        "Si tu peux m’apporter ça : {item}, je serais aux anges !",
        "Toute ma tournée, j’ai pensé à une seule chose : {item} !",
        "Vœu numéro un de la directrice aujourd’hui : {item} !",
      ],
    },
    male: {
      // 用途：克洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau de retour est vérifié et posé à droite du bureau. Passe le prendre.",
        "J’ai préparé un cadeau de retour pour toi. Passe le récupérer quand tu veux.",
        "J’ai choisi ce cadeau selon tes goûts. Il t’attend dès que tu as un moment.",
        "Ton cadeau est scellé sur le comptoir. Pense à venir le chercher.",
        "Même la courtoisie gagne à être ponctuelle. Ton cadeau est déjà prêt.",
      ],
      // 用途：克洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tu tombes bien, je viens de relever la courbe d’arrêt des visiteurs.",
        "Les articles haut de gamme se sont arrachés… Hm, exactement selon mon modèle.",
        "Ma montre indique encore un instant avant le bilan. Vérifions d’abord les stocks.",
        "Cours du marché plus prime commerciale : la marge par unité devient très flatteuse.",
        "J’ai dressé le tableau de rotation des huit boutiques. Consulte-le quand tu veux.",
        "Affluence et capacité doivent s’équilibrer : chaque minute vide est un manque à gagner.",
        "On me trouve pointilleux, mais une tarification juste ne trahit jamais le manoir.",
        "Je viens d’essuyer mes verres et de contrôler chaque étiquette en rayon.",
        "Exposer nos articles prisés en boutique rapporte bien plus qu’une vente directe.",
        "Veux-tu ajuster la stratégie de remplissage ? Je peux prioriser les hausses du jour.",
      ],
      // 用途：克洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Merci pour ce cadeau. Une telle attention ne se chiffre pas, j’y tiens beaucoup.",
        "Ton choix correspond tout à fait à mes goûts. Merci pour cette délicatesse.",
        "Hm, je vais ranger ce présent avec grand soin. Merci à toi.",
        "Je ne m’attendais pas à ce présent, mais cela me fait sincèrement plaisir.",
        "Merci. D’ordinaire je tiens les comptes d’autrui, aujourd’hui c’est moi ton obligé.",
        "Je l’accepte volontiers. Malgré toute ta charge, tu penses à moi ; c’est rare.",
        "Quelle belle qualité. On sent un choix réfléchi. Merci beaucoup.",
        "Merci. Je vais le déposer dans le tiroir juste à côté de ma montre à gousset.",
        "Juste ce qu’il fallait. Je ne refuse pas, merci encore.",
        "Je retiens ce geste. Ma prochaine grille tarifaire sera encore plus affinée.",
      ],
      // 用途：克洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est exactement ce que je cherchais aujourd’hui. Ton flair dépasse mes courbes.",
        "Je l’avais à peine évoqué, et tu l’as retenu… Merci beaucoup.",
        "Hm, je dois avouer ma surprise. J’accepte ce souhait avec gratitude.",
        "Tu vises toujours juste dans mes préférences. Merci pour cette attention.",
        "À peine ma montre refermée, tu me l’apportes. Une journée faste.",
        "Ce cadeau compte beaucoup ; il va me falloir réfléchir pour te rendre la pareille.",
        "Merci. Recevoir exactement ce qu’on espérait me fait même sourire malgré moi.",
        "Tu m’épargnes bien des recherches. Il me plaît énormément, merci.",
        "J’ai calculé mille probabilités, mais ton présent reste ma plus belle certitude.",
        "C’est bien ce que j’attendais. Je lui réserve une ligne à part dans mon carnet.",
      ],
      // 用途：克洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau de retour est prêt. Passe le prendre quand cela t’arrange.",
      // 用途：克洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Remise effectuée. J’espère que ce cadeau de retour te sera utile.",
      // 用途：大地图点击克洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je mesure la densité de passage. Parkings et auberges dopent nettement l’affluence.",
        "Chronomètre en main, un visiteur met douze secondes en moyenne du carrefour à la vitrine.",
        "Ce lot cher s’est vendu sitôt posé. Mon modèle de prime est confirmé.",
        "Beau soleil. Je vérifie les réserves arrière et j’estime les cycles de remplissage.",
        "Une tente seule pèse peu, mais réunies, elles font grimper l’affluence globale.",
        "J’aime parcourir la rue commerçante l’après-midi : le terrain vaut mieux qu’un bilan.",
        "Chaque nouvelle boutique consolidée renforce la trésorerie de tout le manoir.",
        "En montant le marketing, l’effet multiplicateur du flux devient impressionnant.",
        "Hm, la circulation ici est fluide. Les visiteurs s’attardent plus longtemps qu’hier.",
        "Mon relevé est terminé. Souhaites-tu entendre mes pistes d’optimisation ?",
      ],
      // 用途：大地图点击克洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "La pluie embue vite les verres, mais je tiens à contrôler chaque boutique moi-même.",
        "L’averse ralentit les pas ; les clients restent donc plus longtemps dans nos boutiques.",
        "J’ai glissé ma montre dans la poche intérieure : l’humidité fausserait sa précision.",
        "Sans parapluie, mets-toi sous l’auvent. Les chiffres attendront bien un moment.",
        "Pluie régulière, mais nos auvents et réserves tiennent parfaitement face à l’humidité.",
        "Je profite du calme pluvieux pour recouper mes relevés d’affluence sur plusieurs rues.",
        "Le bruit doux de la pluie aide à préparer les paliers de prix de la semaine prochaine.",
        "J’ai comparé jours secs et pluvieux : sans rupture de stock, les recettes restent stables.",
        "Le pavé glisse un peu. Fais attention où tu marches pendant ta tournée.",
        "À la fin de l’averse viendra un pic de clients. Garnissons nos rayons avant.",
      ],
      // 用途：大地图点按有心愿的克洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Mon souhait du jour est tout simple : {item}.",
        "Si ton stock le permet, j’aimerais recevoir ceci : {item}.",
        "Sur ma liste personnelle aujourd’hui figure ceci : {item}.",
        "Si je vois ceci aujourd’hui : {item}, j’en serai ravi.",
        "À vrai dire, j’attends surtout cet article : {item}.",
      ],
    },
  },
  entertainment: {
    female: {
      // 用途：罗莎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau de retour est prêt, avec rien que ton nom dessus.",
        "Je l’ai gardé contre moi tout le jour. Viens vite le prendre.",
        "J’ai ton cadeau ici. Je ne l’ai montré à personne, promis.",
        "Je n’ai pensé qu’à toi en choisissant ce cadeau. Viens voir.",
        "Je t’attends toujours pour ton cadeau. Tu ne m’oublies pas ?",
      ],
      // 用途：罗莎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà enfin. Je comptais les pas à la porte en t’attendant.",
        "C’est moi que tu viens voir en premier ? Je note ça ici.",
        "Je t’ai gardé la meilleure place. Prise, ai-je dit à tous.",
        "Dans ce carnet d’activités, ton nom est sur chaque page.",
        "Joue encore une partie avec moi. Juste une, la toute dernière.",
        "Les invités ne veulent plus partir. Reste toi aussi, dis ?",
        "Tu étais ailleurs tout à l’heure ? Peu importe, tu es là.",
        "Je sais quelle chaise tu aimes, et combien de fois tu as ri.",
        "Lampes allumées, thé bien chaud… il ne manque plus que toi.",
        "Que faire dehors ? Tout ce qu’il te faut est ici, reste.",
      ],
      // 用途：罗莎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Je le range dans mon tiroir secret à clé.",
        "Merci. En choisissant ce cadeau, tu pensais à moi, hein ?",
        "Je l’adore. Ce soir, je le regarderai en louant ton nom.",
        "Tout ce que tu m’offres, personne d’autre n’y a touché.",
        "J’entoure ce jour dans mon carnet avec une immense étoile.",
        "À force d’être adorable, je ne pourrai plus te laisser partir.",
        "Merci. Je garde même le papier, avec le nœud que tu as fait.",
        "Dès que tu m’offres un cadeau, je rougis… ne te moque pas.",
        "Je le prends. Désormais, montre-moi tes cadeaux en premier ?",
        "Tu as encore pensé à moi… je vais garder ça contre mon cœur.",
      ],
      // 用途：罗莎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Comment l’as-tu su ? Tu ne me quittes vraiment pas des yeux.",
        "J’ai murmuré ton nom en faisant ce vœu… ça a marché !",
        "J’y ai à peine pensé et tu me l’apportes. Quel lien entre nous.",
        "Je suis si heureuse… laisse-moi tourner avec dans les bras !",
        "J’en rêvais tout le jour, et tu me le remets en main propre.",
        "Il n’y a que toi qui me comprends ici. Les autres, jamais.",
        "Je le pose au comptoir pour le voir et penser à toi sans fin.",
        "Tu gardes mon vœu dans ton cœur ? Alors j’y reste aussi.",
        "Merci ! Tout le programme du jour fête désormais ta venue.",
        "Mon cœur bat si fort… reste encore un peu l’admirer avec moi.",
      ],
      // 用途：罗莎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai noué le ruban sur ton cadeau. Viens le prendre toi-même ?",
      // 用途：罗莎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as pris ! Chaque fois que tu le verras, pense à moi.",
      // 用途：大地图点击罗莎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends l’air… et j’en profite pour suivre tes pas aujourd’hui.",
        "Ces invités ont oublié de manger. Je leur ai resservi du thé, ils ne partent plus.",
        "Regarde, les visiteurs vont vers ma salle de jeux. Une fois entrés, ils restent.",
        "J’ai planifié le mois prochain et gardé ta place pour chaque journée.",
        "Le vent pousse mon ruban vers toi. Tu vois, même lui veut te suivre.",
        "Un invité a dit rentrer demain, alors je lui ai déjà glissé une invitation.",
        "J’ai attendu longtemps au bord de l’allée pour faire semblant de te croiser.",
        "Marche un peu moins vite, je veux rester à tes côtés quelques pas de plus.",
        "J’ai appris une nouvelle façon de battre les cartes, rien que pour toi.",
        "Il reste une case vide dans mon carnet. Viens jouer ce soir que je la remplisse.",
      ],
      // 用途：大地图点击罗莎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "J’aime la pluie : les invités restent dedans avec moi sans penser à partir.",
        "Pas de parapluie ? Approche-toi, je partage mon imperméable avec toi.",
        "J’ai enveloppé mon carnet de toile cirée : ton nom dedans ne doit pas s’effacer.",
        "Quelle averse… viens t’abriter dans ma salle, et même après la pluie, reste.",
        "J’ai dessiné une étoile dans la buée de la vitre, avec toi juste à côté.",
        "Tes chaussures sont trempées ? J’ai déjà préparé une serviette sèche pour toi.",
        "J’adore écouter la pluie. Encore plus quand tu l’écoutes juste près de moi.",
        "J’ai accueilli trois invités sous l’averse ; ils veulent jouer jusqu’à la nuit.",
        "Le sol glisse, tiens-toi à ma manche. Je ne te lâcherai pas.",
        "Je reste avec toi jusqu’à l’éclaircie. Finalement, j’espère qu’il pleuvra longtemps.",
      ],
      // 用途：大地图点按有心愿的罗莎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ai tellement envie de ça : {item}. Surtout venant de tes mains.",
        "Tu veux bien m’offrir ceci : {item} ? Je n’en veux que de toi.",
        "J’ai rempli une page de mon carnet avec ceci : {item}. Tu as vu ?",
        "Si tu m’apportes ceci : {item}, la place à mes côtés est rien qu’à toi.",
        "Quand je ferme les yeux, je ne vois que ça : {item}, et toi.",
      ],
    },
    male: {
      // 用途：卢西有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Votre cadeau est prêt. Quant au contenu, devinez donc.",
        "J’ai mis votre cadeau de côté. Passez quand cela vous sied.",
        "Votre cadeau attend ici. Encore un peu et je facture la garde.",
        "J’avais deviné votre venue à cette heure. Voici votre cadeau.",
        "Votre cadeau n’attend plus que votre main. Je vous en prie.",
      ],
      // 用途：卢西问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Bienvenue. Vous avez pris l’allée de gauche, j’ai visé juste ?",
        "Prenez place. Le thé est à votre goût, ne demandez pas comment.",
        "Je ne triche jamais. Je retiens juste les tics de chacun.",
        "Un invité a juré : une dernière partie. Pour la septième fois.",
        "Ce léger pli du front trahit une belle main. Je vous préviens.",
        "Je suis d’une franchise absolue. Voyez : rien dans ma manche.",
        "On dit mon sourire suspect… quelle injustice, il est naturel.",
        "J’ai battu ce jeu trois fois, loyalement. Voulez-vous couper ?",
        "Avec les invités, je gagne une fois sur deux. Question de tact.",
        "Mes gants sont blancs. Mon cœur, lui… de quelle couleur ?",
      ],
      // 用途：卢西收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Merci. Mes trois phrases de courtoisie ne servent plus à rien.",
        "Un cadeau pour m’acheter ? …Je me laisse corrompre volontiers.",
        "Merci. Je note cette dette et j’en réglerai les intérêts.",
        "Je n’avais pas prévu ce coup. Vous gagnez, je l’accepte.",
        "Merci. J’ôterai mes gants pour l’ouvrir avec tous les égards.",
        "Il me plaît. N’en dites rien aux invités, ils m’en offriraient.",
        "Merci. Pour une fois sans détour : cela me ravit vraiment.",
        "Quel goût sûr… pour les cadeaux comme pour me choisir.",
        "Merci. À la prochaine partie, je vous cède un coup. Un seul.",
        "Parfaitement à mon goût. Vous m’observez bien, vous aussi.",
      ],
      // 用途：卢西收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Je cachais si bien mon jeu, et vous l’avez percé. Merci.",
        "C’est exactement cela. Vous aviez déjà vu ma carte cachée.",
        "Un seul regard hier, et vous l’avez retenu ? Chapeau bas.",
        "Merci. Ce sourire-ci est sincère, observez-le à loisir.",
        "J’avais monté tout un plan pour l’obtenir ; trois coups gagnés.",
        "Je dois vous rendre la pareille… sincèrement, cette fois.",
        "Je ne montre jamais mes désirs. Comment avez-vous deviné ?",
        "Face à une telle carte, je m’incline… avec un vrai plaisir.",
        "J’y pensais tant… ce soir, je vais en oublier mes cartes.",
        "Merci. Vous êtes la première personne à me laisser sans mot.",
      ],
      // 用途：卢西回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Votre cadeau est prêt. Venez donc retourner la carte vous-même.",
      // 用途：卢西资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Il est à vous. J’ai hâte de voir votre visage en l’ouvrant.",
      // 用途：大地图点击卢西时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je me promène en guettant quel invité jurera encore : une dernière partie.",
        "Ces deux-là disputent qui commence. D’ici peu, ils viendront me demander.",
        "Trois mots sur la météo avec un passant, et le voilà décidé à entrer.",
        "Plus de parkings, plus d’invités. À qui le mérite ? À vous, bien entendu.",
        "C’est la troisième fois que vous prenez cette allée. Simple bonne mémoire.",
        "Un invité a loué l’élégance avec laquelle je lui ai cédé la victoire. Mince.",
        "J’ai une pièce en poche. Pile ou face ? Si vous devinez, le thé est pour moi.",
        "Cette brise est idéale pour un cerf-volant… ou pour inviter les gens dedans.",
        "On m’a demandé mon secret pour lire le jeu. J’en ai dit la moitié.",
        "Chacun au manoir a sa petite faille. La vôtre, je la garde secrète.",
      ],
      // 用途：大地图点击卢西时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Sous la pluie, les invités n’ont aucune raison de partir. Je sers juste le thé.",
        "Vous avez pris la pluie. Séchez-vous d’abord, je vous battrai ensuite.",
        "J’avais prévu cette averse. Voyez : j’ai même pris un manteau de rechange.",
        "Mes gants sont au sec dans ma poche. Tachés de boue, qui croirait mon innocence ?",
        "La pluie couvre les soupirs. Les perdants lui disent tous merci.",
        "Passez à ma gauche, je vous prie. La dalle de droite bouge sous la flaque.",
        "On a parié sur une éclaircie rapide ; j’ai misé sur l’averse. J’ai gagné.",
        "Par temps de pluie, je cède un peu plus souvent : l’essentiel est de les garder.",
        "Ce manteau cache ma queue-de-pie ; j’ai sans doute l’air plus sage ainsi.",
        "Une fois l’éclaircie venue, ils diront : restons encore un peu. Vous verrez.",
      ],
      // 用途：大地图点按有心愿的卢西时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ai presque honte de l’avouer, mais je souhaite ceci : {item}.",
        "Apportez-moi ceci : {item}, et je vous livre un secret pour gagner.",
        "Je n’aime guère dire mes vœux. Mais bon, ce serait : {item}.",
        "Faisons un pari : je parie que vous m’offrirez ceci : {item}.",
        "Ma carte cachée du jour est ceci : {item} ; rien que pour vous.",
      ],
    },
  },
  house: {
    female: {
      // 用途：琪珂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Héhé, j’ai caché ton cadeau ! Viens, je te dis où il est.",
        "J’ai ton cadeau ! Tu choisis la main gauche ou la droite ?",
        "Cadeau sous clé ! Appelle mon nom et je te donne la clé.",
        "Je n’ai pas ouvert ton cadeau ! Promis, j’ai juste secoué.",
        "Viens vite ou je glisse une grenouille en papier dedans !",
      ],
      // 用途：琪珂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Une de ces clés est fausse, devine laquelle !",
        "Héhé, j’étais derrière la porte et tu ne m’as pas vue !",
        "Pour une maison, regarde la lumière et l’air. Conseil offert !",
        "Ta clé perdue ? Pas moi ! Fouille donc ta poche gauche.",
        "Mes choix de maisons sont sûrs ! Mes farces, un peu moins.",
        "Tape le mur : son mat égale mur solide. Là, je blague pas.",
        "Jolie ma canine ? Plus mon sourire est doux, plus méfie-toi !",
        "Quelle maison te fait envie ? Promis, je chahute à peine.",
        "Ce miaulement, c’était moi ! Et tu as vraiment cherché !",
        "Chaque clé a son nom. Celle-ci s’appelle Petite Têtue !",
      ],
      // 用途：琪珂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Il n’y a pas un diable à ressort dedans, hein ?",
        "Ouah, un vrai cadeau ! Moi qui attendais un piège !",
        "Merci ! En échange, une seule farce aujourd’hui, promis.",
        "J’adore ! Hé, arrête de me fixer, je ne rougis pas !",
        "Avec ça, j’ai presque honte de vouloir cacher tes chaussures.",
        "Héhé, sous clé dans mon armoire, et la clé autour du cou !",
        "Merci ! Je t’en dois une… demande ce que tu veux. Cinq minutes.",
        "Tout ce que tu m’offres, je n’en fais jamais un piège.",
        "Je prends ! Ton air tout sérieux à l’instant, trop mignon.",
        "Héhé, tu apprends les attaques surprises ? J’adore ça !",
      ],
      // 用途：琪珂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Hein, comment tu savais ? Tu as lu mon carnet en cachette !",
        "C’est ça ! J’en rêvais ! Aujourd’hui, zéro farce pour toi !",
        "Oups, c’est moi qui sursaute cette fois… de pure joie !",
        "Je voulais bluffer et dire n’importe quoi. Mais c’est bien ça !",
        "Tu as deviné juste ! Tiens, je te prête ma clé porte-bonheur.",
        "Merci ! Pour de vrai, pas la moindre blague là-dedans.",
        "Je dors avec ce soir ! Inutile de frapper, je n’ouvre pas.",
        "Tu gagnes, la petite diablesse se rend ! Juste aujourd’hui.",
        "Si j’avais une queue, elle remuerait dans tous les sens !",
        "Génial ! Je file te rendre tout ce que j’avais caché !",
      ],
      // 用途：琪珂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau de retour est prêt. Promis, aucun piège dedans !",
      // 用途：琪珂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Bien remis ! Ouvre doucement, je regarde de loin… héhé.",
      // 用途：大地图点击琪珂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je repère le prochain terrain. Teste ce sol : plat, ferme et plein soleil.",
        "Chut, j’ai caché un bonbon derrière ce pilier. Voyons qui le trouve.",
        "Tu vois cette fenêtre ? Le soir, le soleil tombe droit sur le fauteuil. Mon choix.",
        "Je viens de sonner chez quelqu’un et filer… blague, j’y ai juste pensé !",
        "Reste un instant sur le seuil : si tu n’as plus envie de partir, la maison est bonne.",
        "Tu marches sans bruit pour me faire peur ? Hé, c’est ma spécialité !",
        "Je reconnais chaque clé rien qu’au tintement. Tu ne me crois pas ? Teste-moi !",
        "Tu as une feuille sur la tête. …Tu as vraiment tâté ? Héhé !",
        "Cet avant-toit avance pile comme il faut : la pluie épargne les fleurs du seuil.",
        "J’ai suivi un chat sur une demi-rue : les chats choisissent mieux les coins que nous.",
      ],
      // 用途：大地图点击琪珂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "La pluie, c’est idéal pour visiter ! La moindre fuite se voit tout de suite.",
        "Attention à cette flaque ! …Oups, en fait elle a deux gouttes d’eau.",
        "J’ai une grenouille dans ma poche ! Je blague, c’est mes clés.",
        "Tu entends ce tic-tac ? Les gouttières coulent net, cette maison me plaît.",
        "J’avais fait une grimace sur ta vitre, la pluie l’a effacée. Dommage !",
        "Vite sous l’avant-toit ! Promis, je ne t’éclabousse pas.",
        "La pluie fait rouiller les clés, je les ai toutes mises bien au chaud.",
        "Une lampe chaude quand il pleut rend la pièce douce tout de suite. Essaie !",
        "Deux de tes empreintes partent de travers. Ça glisse, ralentis un peu.",
        "Dès l’éclaircie, on court voir devant quelle porte tombe l’arc-en-ciel !",
      ],
      // 用途：大地图点按有心愿的琪珂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je veux ça : {item} ! Sinon, je te suis partout toute la journée !",
        "Devine ce que je veux ? Bon allez, c’est : {item} !",
        "Tu aurais ça : {item} ? Je t’échange ça contre un petit secret !",
        "Si tu m’offres ceci : {item}, aucune farce pour toi aujourd’hui !",
        "Cette fois je ne blague pas, je veux vraiment : {item}.",
      ],
    },
    male: {
      // 用途：诺恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Rassure-toi, l’emballage est sobre.",
        "Ton cadeau est là. J’ai sauté la paperasse, passe le prendre.",
        "Ton cadeau attend depuis un moment. Il va prendre la poussière.",
        "Mon cadeau est tout à fait normal. C’est rare dans ce manoir.",
        "Passe prendre ton cadeau. Il est bien en vue sur la table.",
      ],
      // 用途：诺恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà. Et non, toujours pas de baignoire au salon.",
        "Un lit face à l’entrée. J’ai préféré boire un verre d’eau.",
        "Toutes les clés sont classées par numéro. Ici, tout est sensé.",
        "Six lampadaires dans une pièce… il compte y faire un potager ?",
        "Cravate de travers ? Ce dernier salon m’a donné le vertige.",
        "Quelle maison veux-tu voir ? Je t’y mène droit, sans détour.",
        "Une chaise face au mur « pour le calme ». Bon, s’il est ravi.",
        "Demande-moi pour les maisons. Pour l’absurde aussi, je gère.",
        "Je ne critique pas par plaisir. On m’y pousse chaque jour.",
        "Clé remise. Pas de question sur un mouton dedans, miracle.",
      ],
      // 用途：诺恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Sans ruban géant… non, je veux dire : merci.",
        "Merci. Utile, rien à redire… ça devient rare par ici.",
        "Je prends. Enfin une chose sensée dans cette journée.",
        "Tu as choisi avec soin, ça se voit. Merci beaucoup.",
        "Merci. Je le pose en vue, pour souffler quand ça m’agace.",
        "Inutile de te donner tant de mal… mais ça me plaît bien.",
        "Merci. Je parle peu, mais j’en ferai très bon usage.",
        "Moi qui craignais un autre plan de déco impossible… merci.",
        "Merci. Ton goût est fiable, ça me fait un souci en moins.",
        "Je note ce geste. Au moindre souci, viens me voir direct.",
      ],
      // 用途：诺恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est ça… attends, c’était écrit sur mon front ?",
        "Tu as retenu ça. J’avoue, je n’ai rien à redire cette fois.",
        "Merci, je le cherchais partout. Zéro plainte aujourd’hui.",
        "Je l’ai glissé en passant et tu l’as pris au mot… franchement.",
        "Exactement ce que je voulais. Trop simple, ça me déroute.",
        "Merci. Même une baignoire au salon, je tiendrai le coup.",
        "Ça me fait plaisir. J’ai toujours cet air-là, crois-moi.",
        "Je le voulais depuis longtemps. Merci, vraiment.",
        "Bien plus fiable que ces propriétaires… il me plaît beaucoup.",
        "Je comptais l’acheter. Un trajet en moins et une bonne journée.",
      ],
      // 用途：诺恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau de retour est prêt. Passe quand tu veux, j’attends.",
      // 用途：诺恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "C’est à toi. Si ça ne te convient pas, reviens me le dire.",
      // 用途：大地图点击诺恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je vérifie les numéros. Une maison l’a posé à l’envers… « de l’art », paraît-il.",
        "Leurs pots de fleurs en rang bloquent leur propre porte. Je dois prévenir ?",
        "S’il manque une clé, je ne dors pas. Ouf, le compte est bon aujourd’hui.",
        "Regarde cette maison : droite, allée nette. Pour une fois, je n’ai rien à dire.",
        "Un visiteur m’a demandé si je vendais un toit seul. Je l’ai orienté vers les tentes.",
        "Je prends l’air. Un regard de plus sur ce papier peint fleuri et il me faut des lunettes.",
        "Ce chat est resté dix minutes à mes pieds. Plus calme que bien des visiteurs.",
        "Une maison doit être agréable, pas un palais. Sauf si tu as déjà un palais.",
        "On m’a demandé si ma main en poche faisait chic. Non, il y fait juste chaud.",
        "Quelle maison visites-tu ? Si c’est sur ma route, je t’ouvre la porte.",
      ],
      // 用途：大地图点击诺恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. Quelqu’un a posé un tapis dehors ; je n’ai aucune envie d’aller voir.",
        "Gouttières vérifiées, tout s’écoule bien. Enfin une bonne nouvelle aujourd’hui.",
        "Tes fenêtres sont fermées ? Sinon j’ai les clés, je peux y faire un saut.",
        "Je n’ai pas choisi cet imperméable. Aucun commentaire sur sa coupe, merci.",
        "Le sol glisse, regarde où tu marches. Pas envie de noter une chute au registre.",
        "Quelqu’un a sorti son canapé pour le laver sous la pluie. J’ai essayé de prévenir.",
        "La pluie froisse la cravate, elle est en poche. Fais comme si de rien n’était.",
        "Par temps de pluie, on reste dedans. Étrangement, nous voilà tous deux dehors.",
        "J’ai huilé toutes les serrures, rien ne coincera sous la pluie. Sois tranquille.",
        "Après l’averse, j’irai convaincre ce voisin de rentrer son tapis.",
      ],
      // 用途：大地图点按有心愿的诺恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Aujourd’hui, j’aimerais ceci : {item}. Un souhait tout simple, non ?",
        "Si tu as du rab pour cet article : {item}, j’accepte volontiers.",
        "Sans détour : il me manque ceci aujourd’hui : {item}.",
        "Pas de bibelot bizarre, merci ; ceci ira très bien : {item}.",
        "Tout bien réfléchi, je reste sur ceci : {item}.",
      ],
    },
  },
};
