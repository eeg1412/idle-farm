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
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, avant de filer, n’oublie pas ton cadeau !",
        "Ton cadeau est prêt ! On commence par ça ?",
        "À ton tour de recevoir un cadeau ! Passe me voir !",
        "Après ta tournée, passe prendre ton cadeau, hein !",
        "Ton cadeau est prêt, il ne manque plus que toi !",
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Trop de choses à faire ? On les classe ensemble ?",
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
        "Avec plaisir ! Allez, viens t’asseoir un peu.",
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh, pile ce que je voulais ! Tu as réussi à le trouver !",
        "Attends, laisse-moi savourer ça un instant !",
        "Je notais ça en bas de page, pour quand j’aurais le temps…",
        "Tu viens de chambouler mon planning, c’est malin !",
        "Tu as pensé à mon petit souhait ! Merci beaucoup !",
        "Oh, dans ma joie, j’en oublie de te dire merci !",
        "J’en tremble un peu… Hé, me regarde pas comme ça !",
        "Je me demandais quand y aller et tu as déjà trouvé ça !",
        "Je le note ! Même à cent ans, cette page me fera sourire.",
        "Je te dois une fière chandelle ! Hop, en tête de liste !",
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend, passe dès que tu peux !",
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien reçu ? Hop, je raye ça de ma liste !",
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends l’air. À force de trier, je voyais tout flou !",
        "Si les agneaux faisaient la queue, quel plaisir de les compter !",
        "J’adore observer les allées et venues. On voit les heures de pointe !",
        "Un banc au bord du chemin, ce serait bien pour souffler après le boulot !",
        "Dis, ça arrive d’être en retard quand on gère les horaires des autres ?",
        "Regarde où tu vas ! En lisant mes fiches, j’ai déjà foncé dans un arbre.",
        "Chut, j’ai encore deux fiches dans ma poche. Ça reste entre nous !",
        "Marcher un peu, ça m’éclaircit les idées pour organiser le travail.",
        "Devine ce que j’ai mis en tête de liste ! Hé hé, je dirai rien.",
        "Un tour dans la cour et je vois tout de suite qui fait quoi !",
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Trois couches de papier huilé ! Mes fiches resteront au sec.",
        "La pluie calme la cour, ça m’aide à mettre de l’ordre dans mes idées.",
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
        "Une petite envie à moi, cette fois : {item}.",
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
        "Trois relectures hier, et c’était ma faute de plume… Désolé.",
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
        "Tiens… où est ma plume ? Bah, tant pis pour la plume !",
        "Trop heureux pour un discours. Alors, dix fois merci !",
        "Je vais corner cette page pour ne jamais oublier ce jour.",
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Passe dès que tu as un moment.",
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien reçu, me voilà rassuré. Merci !",
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je note la météo. J’aime consigner chaque changement de temps.",
        "J’ai fermé mon registre avant de sortir. Il faut bien souffler, non ?",
        "Combien de temps pour faire le tour du manoir ? J’aimerais chronométrer.",
        "J’aime les sillons bien droits. Plus ils sont réguliers, mieux je me sens.",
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
        "Si l’encre coule sous la pluie, comment déchiffrer ce que je dois recopier ?",
        "La pluie couvre les voix. Je fais toujours répéter l’heure des rendez-vous.",
        "Le parapluie a du style, mais l’imper me laisse les mains libres.",
        "Les flaques déforment les reflets. Je les regarde quand même.",
        "Même sous la pluie, je tiens à finir ma promenade habituelle.",
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Une petite envie personnelle… {item}.",
        "Au dos du carnet, j’ai noté mes envies : {item}.",
        "Laissons le travail de côté. Mon souhait du jour : {item}.",
        "{item}… Si tu en trouves, tu penseras à moi ?",
        "Voilà ce qui me ferait plaisir : {item}.",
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
        "Si quelqu’un se sent mal, repos ! La santé passe avant tout.",
        "Faites comme chez vous ! Le thé vient d’infuser.",
        "La porte de l’est accroche un peu. Je la ferai réparer.",
        "Quelle bonne mine ! Vous avez eu une bonne nouvelle ?",
        "Soleil ou pluie ? Pour ma part, je préfère la pluie.",
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, pour moi ? Merci, j’accepte de tout cœur.",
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
        "Oh… Tout ce que j’espérais. Merci de votre peine.",
        "Pardonnez-moi, je suis trop émue pour trouver les mots.",
        "Mes souhaits comptent pour vous… Ça me fait très plaisir.",
        "Un instant… J’aimerais savourer ce moment au calme.",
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
      received: "Le voilà entre vos mains, tenez-le bien en chemin, surtout.",
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je fais le tour de l’équipe pour voir qui aurait besoin d’aide.",
        "Avec des fleurs au bureau, quel plaisir de feuilleter mon album !",
        "Mes clés tintent à chaque pas. On m’entend venir de loin !",
        "Dehors, on oublie de boire en travaillant. Je le rappelle souvent.",
        "Reposez-vous un peu. Prenez soin de vous comme vous le faites des autres.",
        "Ces plans me rappellent la cour à votre arrivée… Quelle émotion !",
        "J’aime entendre les rires de l’équipe. Ça me rassure.",
        "Prenons notre temps, chaque recoin mérite le détour.",
        "La porte de l’Entrepôt grince un peu. Je penserai à la faire huiler.",
        "Aux beaux jours, si on mangeait tous ensemble dans la cour ?",
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Depuis l’enfance, le son de la pluie m’apaise.",
        "Mon vieil imper prend un peu l’eau aux manches. Rien de grave.",
        "Si quelqu’un prend la pluie, qu’il se change d’abord.",
        "La pluie sur le toit de l’Entrepôt… Quelle jolie musique !",
        "Les dalles glissent. Tenez-moi le bras… Oh, c’est à moi de vous aider !",
        "Sous la pluie, ceux qui travaillent dehors doivent veiller où ils posent le pied.",
        "J’aime préparer de la soupe au gingembre pour qui rentre trempé.",
        "Sous la pluie, les couleurs du manoir s’assombrissent comme un lavis.",
        "L’eau de pluie recueillie sous l’auvent est idéale pour les fleurs.",
        "Ne restez pas sous la pluie. Cherchez un grand auvent pour vous abriter.",
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          "Je rassemble les feuilles pour le compost. Rien ne se perd.",
          "Une cour propre, c’est plus agréable pour toute l’équipe.",
          "Je balaie d’abord les bords du chemin pour laisser le passage libre.",
          "Ce balai neuf bruisse doucement et tient bien en main.",
          "Un pas de côté, je vous prie, pour épargner vos souliers.",
          "Un petit coup de balai chaque jour, ça se voit quand on aime un lieu.",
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
        "Sur cent pas, tu paries que je me trompe de combien ?",
        "Un terrain se libère, tu en fais quoi ? J’ai des idées !",
        "Hier, quelle discussion avec les voisins ! J’en ai appris !",
        "Le plan s’enroule tout seul. Tu me tiens un coin ?",
        "Quoi de neuf ces temps-ci ? Viens donc me raconter !",
        "J’ai une idée géniale ! Écoute avant de dire non, hein !",
        "Un trait sur le plan, des kilomètres dans les jambes !",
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
        "C’est ça ! J’en rêvais depuis un bail, quel talent !",
        "Laisse-moi voir… Oui, pas l’ombre d’un doute !",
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
      received: "Alors, alors ? Avoue que j’ai bien choisi !",
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Tu te balades aussi ? Ça tombe bien, j’ai une idée !",
        "Les champs, en rang ou en cercle ? Moi, je vote pour un rang !",
        "Un abri à l’entrée de la mine, tu en dirais quoi ?",
        "Si je demandais son avis à un agneau, il voudrait plus d’herbe !",
        "Tiens, en mesurant la cour à pied, je trouve trois pas de plus !",
        "T’as déjà vu un nuage en forme de carte ? J’ai failli en dessiner un !",
        "Viens bavarder en marchant, les bonnes idées viennent comme ça !",
        "Près de l’Entrepôt, il faut de quoi laisser passer deux chariots de front !",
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
          "Balaie dans le sens du vent, tu te fatigueras moitié moins !",
          "Si une dalle dépasse, je la repère à coup sûr en balayant !",
          "Ha ! Une idée m’est venue en balayant… Tu veux l’entendre ?",
          "J’ai fini, défense de passer ! Ha, un chemin, c’est fait pour marcher !",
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
        "{item}… Côté cadeaux, je m’en remets à toi !",
        "Même en mesurant le terrain, j’y pense : {item} !",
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
        "Parle-lui tout bas, faut pas lui faire peur !",
        "Quand il bêle comme ça, je sais qu’il réclame à manger !",
        "Devine où le foin s’accroche le plus ? Dans mes cheveux !",
        "Tu veux le caresser ? Tout doux, le long du dos…",
        "Deux agneaux identiques, tu les appellerais comment ?",
        "Mon tablier ! Il adore en mâchouiller les coins !",
        "Agneaux ou veaux ? Interdit de dire les deux !",
        "S’il bêle en te voyant, c’est pour te dire bonjour !",
        "Un jour, j’ai couru en rond après un poussin… En vain !",
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Waouh, pour moi ? Je vais frimer devant mon agneau !",
        "Merci ! Regarde, petit agneau, mon super cadeau !",
        "Hé hé, impossible d’arrêter de sourire !",
        "Un agneau et un cadeau ! Vite, deux bras de plus !",
        "Quelle surprise ! Comment t’as eu cette idée ?",
        "J’avais un coup de mou et hop, me revoilà en forme !",
        "Merci ! Tu verras mon agneau grandir aux premières loges !",
        "J’étais si contente que j’oubliais de te dire merci !",
        "Je vais raconter ça à mon agneau ! Deux fois, même !",
        "Avec grand plaisir ! Quelle super journée !",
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
      received: "Alors, dis-moi, il te plaît, hein ?",
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "J’en ai porté, des agneaux qui font la pause après deux pas !",
        "Un nuage tout rond ? J’ai envie de lui dessiner des cornes !",
        "Chaque mouton a un nom ! Je te les dis ? La liste est longue !",
        "Comment les poissons réclament à manger ? Ils bêlent pas, si ?",
        "Un agneau choisirait le chemin où l’herbe est la plus tendre !",
        "Quand l’agneau me lèche la main, ça chatouille, je ris à chaque fois !",
        "J’adore l’odeur de l’herbe ! Ça donne envie de se rouler dedans !",
        "Un trèfle à quatre feuilles à l’oreille de mon agneau, ce serait trop chou !",
        "Tu crois que le bruit du wagonnet ferait sursauter mon agneau ?",
        "Tu viens voir les agneaux ? Je te montre comment les caresser !",
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! J’aimerais tant écouter la pluie avec mon agneau tout doux !",
        "Tu crois qu’il me reconnaîtrait sous un imper ?",
        "Oups, une flaque ! Hé hé, j’adore faire des éclaboussures !",
        "S’il tonne, je serrerai mon agneau contre moi pour le rassurer !",
        "Plic, ploc sur ma capuche… J’adore ce bruit !",
        "Pas d’imper ? Vite, à l’abri avant de prendre une douche !",
        "La laine mouillée, c’est lourd ! Il faut un coin sec pour les agneaux.",
        "L’herbe sent pas pareil sous la pluie, t’as remarqué ?",
        "Tu crois que les agneaux rêvent aussi de sauter dans les flaques ?",
        "S’il y a un arc-en-ciel, je le montre à mon agneau !",
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table, à table ! Doucement, on se bouscule pas !",
          "Mange doucement, je vais encore en jeter !",
          "Après le repas, petit gourmand, je vérifie si tu as du foin sur le nez !",
          "Si les petits ont du mal à passer, hop, une poignée sur le côté !",
          "Il faut bien répartir, sinon les gros raflent tout !",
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
        "Écoute, écoute ! {item}… Tu en penses quoi ?",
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
        "C’est tout prêt. Appelle-moi en passant, tout simplement.",
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Assieds-toi, la paille est bien tendre.",
        "Quand les bêtes vident l’auge, ça m’ouvre l’appétit.",
        "Tu me tiens la porte ? La charnière a du jeu.",
        "Par grand soleil, les bêtes aiment l’ombre. Moi aussi !",
        "T’as mangé ? Tiens, une patate rôtie au feu.",
        "J’ai pris mon temps pour tresser ça. C’est souple, hein ?",
        "Une brosse dans le dos et ça grogne d’aise, c’est drôle.",
        "Rien ne presse, va. On a le temps de causer.",
        "S’il pleut la nuit, je me lève pour vérifier le toit.",
        "Certains moutons tiennent à leur coin à eux. Têtus, va !",
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Ha ha, un cadeau pour moi ? Fallait pas, entre nous !",
        "Merci ! Je sais mieux distribuer le foin que recevoir un cadeau.",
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
        "Plus heureux qu’un vieux bœuf devant de l’herbe tendre !",
        "J’ai pas les mots, mais là… je suis comblé.",
        "Un vieux souhait qui se réalise… Merci, hein.",
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai ton cadeau ici. Passe aujourd’hui, quand tu peux.",
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien ? Rentre tranquillement, regarde où tu marches.",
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
          "À table, la compagnie ! Mangez tranquille, y en a pour tout le monde !",
          "Une poignée plus loin, pour ceux qui aiment manger à l’écart.",
          "J’aime les entendre mâcher leur foin. Ce bruit me rassure.",
          "C’est là qu’on voit qui manque d’appétit. Faut ouvrir l’œil.",
          "Y a des gourmands qui en redemandent même le ventre rond.",
          "Tu veux essayer ? Détends le poignet et lance doucement.",
          "À les voir manger de si bon cœur, c’est moi qui vais avoir faim !",
          "Pas de bousculade, chacun aura sa part !",
          "Après ce repas, on va les laisser se reposer un peu.",
          "Lance dos au vent, ou c’est tes yeux qui vont tout prendre !",
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Tiens, je pensais justement à ça : {item}.",
        "Si t’es dans le coin, pense à moi, hein… {item}.",
        "{item}… Rien que d’y penser, j’en souris tout seul.",
        "Ce qui me plairait ? Ben, ça : {item}.",
        "Je te confie une petite envie, entre nous : {item}.",
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Je t’ai préparé un cadeau. Passe aujourd’hui, d’accord ?",
        "En venant pour ton cadeau, on parlera de fleurs ?",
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
        "… J’ai reconnu mon souhait au premier coup d’œil.",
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
      received: "Tu l’as bien reçu ? J’espère qu’il te plaît aussi…",
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Près d’un champ, je m’arrête toujours pour guetter les nouvelles pousses.",
        "Le vent bruisse dans les épis et chante dans les feuilles. Tu as remarqué ?",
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
          "J’arrose doucement au pied des plants, sans mouiller les jeunes feuilles.",
          "Incline doucement l’arrosoir. Laisse la terre boire goutte à goutte.",
          "Je touche la terre avant d’arroser. Là où elle sèche vite, je veille.",
          "J’aime voir les feuilles flétries se redresser après l’arrosage.",
          "Combien de plants par arrosoir ? Ça dépend si la terre est sèche.",
          "Tu entends ? On dirait que l’arrosoir parle aux pousses.",
          "Accroupis-toi… Tu entends l’eau pénétrer la terre ?",
          "Des feuilles flétries ? Touche la terre avant de rajouter de l’eau.",
          "Tu veux essayer ? Garde le bec bas pour ne pas coucher les pousses.",
          "J’aime voir la terre foncer doucement à mesure que l’eau pénètre.",
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "… Tu sais ce qui me ferait plaisir ? {item}.",
        "Au bord du champ, je rêve parfois de ça… {item}.",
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
        "Tout est prêt, passe dès que t’as deux minutes.",
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Gaffe aux pousses dans les champs, ce serait du gâchis !",
        "Du jeu dans la houe ? Deux tours de ficelle et ça repart.",
        "Une fois, j’ai passé des heures à repêcher mes graines !",
        "Un panier neuf ? Rapiécé, le vieux tiendra trois ans !",
        "Une manche qui s’effiloche, faut vite la recoudre.",
        "Mes graines de l’an dernier valent bien celles du marché !",
        "Assieds-toi, on peut causer ou juste souffler un coup.",
        "Un vieux chiffon lavé, ça sert encore à essuyer la houe.",
        "Les graines à l’abri, pas de course quand le temps tourne !",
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
        "Merci ! Je parle pas bien, mais j’apprécie.",
        "T’as mieux choisi que moi au marché, dis donc !",
        "J’accepte ! À moi de bien te choisir tes graines un jour.",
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
      received: "Garde-le bien, va pas le perdre en route !",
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
        "Renoue tes lacets dès qu’ils se défont. Cassés, faut les racheter !",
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
        "Pourvu que les fossés se bouchent pas. Quel gâchis si les plants se noient !",
        "Pas d’imper ? Prends une toile huilée. C’est pas drôle de finir trempé.",
        "Après la pluie, je bêche quand la terre ne colle plus. Ça va tout seul !",
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          "L’eau, c’est au pied des plants. Pas une goutte à perdre !",
          "L’eau du puits a beau être gratuite, ça se gaspille pas.",
          "La terre fonce ? Ralentis, vide pas tout au même endroit !",
          "Trop d’eau, les racines pourrissent. Trop peu, tu perds ton temps !",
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
        "Tiens, j’ai quelque chose pour toi, passe par ici.",
        "Ton cadeau est prêt… Pense à le prendre.",
        "… J’ai préparé un petit cadeau pour toi, accepte-le.",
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
        "… Merci, tu sais, il me plaît beaucoup.",
        "Je le prends avec soin… merci à toi.",
        "… C’est gentil d’avoir pensé à moi, merci.",
        "… Je me souviendrai de ton geste.",
        "… Tu as bien choisi. Ça me plaît.",
        "Merci… je veux dire, je suis vraiment contente.",
        "… Je tiens beaucoup à ton cadeau.",
        "Ça me réchauffe le cœur. Merci.",
        "Merci… Je te montrerai les cristaux la prochaine fois.",
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "… Oh ! C’est vraiment celui-là, alors.",
        "C’est bien lui… celui auquel je pensais tout le temps.",
        "… Tu as retenu mon souhait. Merci.",
        "J’en rêvais depuis longtemps… Je suis heureuse.",
        "… Laisse-moi regarder encore un peu. Ça me plaît.",
        "… Merci, vraiment, merci beaucoup à toi.",
        "… Je regarde encore. Oui, c’est bien ça.",
        "… Je l’aime tant, encore plus que je ne l’imaginais.",
        "Je suis si contente que je ne sais plus quoi dire… merci.",
        "… Cette joie d’aujourd’hui, je m’en souviendrai longtemps.",
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "… Ton cadeau est tout prêt ici, viens le chercher.",
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "… Voilà, tiens-le bien en chemin.",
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
        "… Le bruit de la pluie qui tombe, c’est agréable à écouter au calme.",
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
        "… {item}. J’aimerais bien en recevoir.",
        "J’y ai pensé longtemps sous ma lampe… {item}.",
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
        "Une infiltration ? On ferme et on vérifie avant d’entrer.",
        "Vérifie l’huile avant que la lampe faiblisse.",
        "Range les outils à leur place pour la relève.",
        "Un rail a du jeu ? On répare avant de faire rouler.",
        "Quand le vent souffle fort, reste pas à l’entrée.",
        "Pour connaître le poids du minerai, il faut le peser.",
        "Moi aussi, je souffle après ma ronde. Assieds-toi un peu.",
        "Tu dors bien ces temps-ci ? Si tu somnoles, repose-toi.",
        "Un verre de lanterne fêlé, ça se remplace sans attendre.",
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci. Je suspends ma lampe un instant.",
        "J’accepte. Tu as bien choisi, ça me plaît.",
        "Merci. Avant de descendre, ça donne du cœur à l’ouvrage.",
        "Je ne m’attendais pas à un cadeau… Merci.",
        "Ton geste me touche. Merci d’avoir pensé à moi.",
        "Il ne fallait pas faire de frais… Ça me fait plaisir.",
        "Bien reçu, merci. C’est rare, une surprise pareille.",
        "Pile dans mes goûts. Tu as l’œil.",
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
        "À vrai dire, j’en rirais tout seul.",
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Passe aujourd’hui si tu peux.",
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Tiens-le bien, hein.",
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Au grand soleil, laisse tes yeux s’habituer en sortant de la mine.",
        "Wagonnet plein ? Je vérifie l’arrêt complet avant de voir le minerai.",
        "Regarde où tu marches, même dans la cour il peut y avoir des trous.",
        "J’aime le vent du large. Il change des courants d’air de la mine.",
        "Je vérifie les raccords partout, même ceux des clôtures.",
        "Le travail dehors, c’est pas mon fort, mais j’aime voir l’équipe à l’œuvre.",
        "À l’Entrepôt comme à la mine, on laisse les passages libres.",
        "Même en plein jour, je vérifie ma lampe avant de descendre.",
        "Tu te promènes ? Évite juste l’entrée de la mine.",
        "La terre des champs, c’est pas la roche de la mine. Assure tes pas.",
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. Je préfère vérifier moi-même le fossé à l’entrée de la mine.",
        "L’imper de la mine est épais, rien ne passe, même sous un déluge.",
        "Les rails mouillés glissent. Pense à vérifier les raccords aussi.",
        "Évite l’entrée. Sous la pluie, des pierres peuvent se détacher.",
        "J’ai protégé ma lampe de la pluie. Elle tient même dans les rafales.",
        "Au fond, la pluie sonne sourd. Dehors, le son est clair.",
        "Contourne les flaques. Un trou peut se cacher dessous.",
        "Après la pluie, je vérifie si l’eau s’est bien écoulée à l’entrée.",
        "Si tu portes un imper, ajuste le col pour garder la nuque au sec.",
        "Sous la pluie, je préfère les rondes à deux. On veille l’un sur l’autre.",
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Voilà ce qui me ferait plaisir, sans urgence : {item}.",
        "Au fait, voilà ce que je cherche : {item}.",
        "{item}… Voilà qui rendrait ma journée parfaite.",
        "Dès que j’ai un moment, j’y pense. J’en rêve, même : {item}.",
        "J’y pense même en vérifiant les lampes. J’en rêve : {item}.",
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
        "Ton cadeau ! J’ai jamais crié si fort, même face aux mouettes !",
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Hé, devine mon record de filets relevés d’affilée !",
        "Un défi ? Qui reconnaît le poisson rien qu’à sa queue ?",
        "Je relève les filets ! Plus c’est lourd, plus j’aime ça !",
        "Si le vieux pêcheur de l’est me bat, je veux ma revanche !",
        "Tiens bon dans la houle. À l’eau, c’est perdu !",
        "J’ai des mains de pêcheuse. Un bras de fer ?",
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
        "Joli coup ! Je vais chanter tes louanges aux filles du quai !",
        "Un cadeau surprise ? Tu me laisses sans voix !",
        "J’accepte ! Au prochain concours de cadeaux, je me surpasse !",
        "Quel œil pour les cadeaux ! Je m’incline !",
        "Merci ! C’est encore mieux que de relever les filets !",
        "Tu vas me faire rougir… Hé hé, je blague !",
        "Franchement, génial ! Ça me plaît énormément !",
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh, c’est ça ! Où tu as déniché ça ?",
        "Ha ha, je m’incline ! Tu as trouvé avant moi !",
        "Youhou ! Tu crois qu’on m’a entendue de l’autre côté ?",
        "À peine le temps d’en rêver, tu l’offres déjà ! Rapide !",
        "Pour les cadeaux, tu me bats à plate couture !",
        "J’en pleure de joie ! Je peux pas accuser le vent, là !",
        "Tu as retenu mon souhait ! Alors je crie MERCI !",
        "Prochain repas sur le quai, je régale ! Pas de débat !",
        "Tout le quai va savoir que tu as un don pour les cadeaux !",
        "Merci mille fois ! Pour une fois, tu m’as cloué le bec !",
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend bien ici, ramène-toi vite le prendre !",
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Alors, ça te plaît ? Crie-le bien fort, ha ha !",
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même à pied, je veux faire la course ! Un tour du manoir ?",
        "Les vagues qui déferlent l’une après l’autre, ça me donne la pêche !",
        "Un regard noir et la mouette qui visait mon biscuit a filé !",
        "Le plus gros poisson, je l’appellerais Chef ! Ça claque, non ?",
        "Même avec quatre pattes, un agneau me battrait à la course ? Pas sûr !",
        "Dès que la mer sera calme, je m’offrirai une vraie baignade !",
        "Tu réfléchis en flânant ? Moi, plus je vais vite, plus j’ai d’idées !",
        "Une course contre un wagonnet ? Même avec un panier de poissons, je signe !",
        "Ma voix porte le plus loin du manoir. Qui veut vérifier ?",
        "L’odeur salée du large, ça me donne envie de prendre la barre !",
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Pour enfiler et boutonner un imper, je bats aussi les records !",
        "J’ai affronté des tempêtes en mer, c’est pas la pluie qui me fait peur !",
        "Un tour sous la pluie ! Qui aura le moins de boue aux pieds ?",
        "Même sous la pluie, je reconnais les remous d’un poisson !",
        "Les gouttes sur la mer, on dirait des applaudissements !",
        "Sous la pluie, je vérifie les amarres moi-même. Gare aux nœuds !",
        "Marin ou pas, je veux pas battre les poissons au concours de trempette !",
        "Si la pluie me cloue à terre, je lance un concours de nœuds !",
        "Un concours de voix sous la pluie ? Ha, je couvre même l’averse !",
        "Après la pluie, à qui ramassera le plus de coquillages ! Je vise la victoire !",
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
          "Ne verse pas tout, garde une poignée pour les timides !",
          "J’adore leur élan au repas ! On dirait moi en compétition !",
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          "Il faut que le bouchon plonge ! Un frémissement, ça me trompe pas !",
          "À la pêche, je crains personne ! Qui fera la première prise ?",
          "Chut… Un gros poisson approche peut-être de l’hameçon !",
          "Même si le vent dévie ma ligne, je tiens la canne. Regarde !",
          "Attendre un poisson, c’est pire qu’attendre quelqu’un. Allez, mords !",
          "Prends une canne ! Au premier gros poisson, le perdant paie le repas !",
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
        "Je pense tant à ça que j’en oublie la compétition ! {item} !",
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau t’attend ! Je trépigne plus qu’à la pêche !",
        "Viens vite, je vais vendre la mèche à l’équipage !",
        "J’ai pensé à ton cadeau. Pense à passer aujourd’hui !",
        "Pour toi, le cadeau ! T’inquiète, il mord pas.",
        "Viens chercher ton cadeau avant qu’il devienne vieux loup de mer !",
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
        "Un nœud marin ? Si on s’emmêle, tu m’aides à défaire !",
        "On partage la galette en deux. Je prends la grosse moitié !",
        "Le dos de mes mains bronze le plus. Pas d’ombre à la rame !",
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? La belle prise, même sans filet !",
        "Merci ! Sans rire, tant de gentillesse, ça me désarme.",
        "Je pose ma rame pour accepter de tout cœur.",
        "Mieux que la botte pêchée la semaine passée !",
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
      received: "Tu l’as ? Ouf, mon cœur aussi peut jeter l’ancre !",
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Enfin à terre ! À force de muscler les bras, mes jambes protestent.",
        "Un agneau qui rêvasse, c’est tout mon équipage devant mes blagues !",
        "La mer calme me fait penser à une crêpe chaude. J’en croquerais !",
        "Si mes blagues résonnaient autant que le wagonnet, quel succès à bord !",
        "Marcher à terre, c’est plus stable que sur le pont, ha ha !",
        "Les poissons me regardent comme si je leur devais de l’argent !",
        "J’ai le début d’une blague. Dès que j’ai la chute, je te la raconte !",
        "Je rêve et mes pieds filent vers la mer. Mieux qu’une boussole !",
        "J’adore raccommoder les filets au soleil… jusqu’à ce qu’on me réveille !",
        "Séparer deux mouettes qui se disputent ? Bah, elles me battraient !",
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Les poissons dans l’eau et moi sous la pluie… On nage ensemble ?",
        "Cet imper emprunté à bord sent le poisson salé. Garde tes distances !",
        "Si on reste à quai, les copains jouent sûrement aux cartes en cale.",
        "Aïe, ma capuche est trouée. Il pleut aussi dans mon cou !",
        "La pluie sur le pont, on dirait un sac de haricots qu’on renverse !",
        "Les flaques, je les contourne ! J’ai assez pataugé en mer.",
        "Je surveille les amarres. Faudrait pas que le bateau parte en balade !",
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
          "Doucement ! Si tu t’étouffes, je plonge pas pour te taper dans le dos !",
          "J’ai goûté le nouvel appât… Hé hé, je blague, pas fou !",
          "Une poignée de plus pour les timides du fond. Pas d’oubli !",
          "Mangez et grandissez, mais oubliez pas le copain quand vous serez grands !",
          "Tu veux essayer ? Garde la main haute, ils mordillent !",
          "Je crie avant de lancer. Les poissons, je sais pas, mais à bord on m’entend !",
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          "Le bouchon bouge ? Pas si vite, c’est peut-être une blague des vagues.",
          "En théorie, je pêche la patience. En pratique, mon dîner !",
          "Si le vent pêche mon chapeau, je le repêche avec cette canne !",
          "J’ai pêché une botte la dernière fois. Je tente la paire ?",
          "Chut… Les poissons ont l’oreille fine, on cause tout bas.",
          "Une fois la ligne lancée, qui s’impatiente en premier ? Moi, souvent !",
          "Viens pêcher ! Éloigne tes pieds, mon hameçon adore les bottes.",
          "Un copain m’a filé cette canne. Si je rentre bredouille, c’est sa faute !",
          "En attendant que ça morde, rien de tel qu’une blague. Tu veux ?",
          "Si j’en pêche un gros, la moitié de la soupe est pour toi !",
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je crie même en dormant : {item}… Hé, c’est vrai !",
        "{item}… De joie, je ferais des prouesses à la rame !",
        "Mes copains savent presque mon souhait par cœur : {item} !",
        "{item}… Rien que d’y penser, ça vaut une grosse prise !",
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
        "Ton cadeau ! Je choisis avec autant de soin que je mesure !",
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
        "Loin des engrenages ! Ça tourne lentement, ça pince vite !",
        "Je peux oublier de manger, jamais de mesurer !",
        "Un seul écrou mal serré et tout peut coincer !",
        "Pile à temps ! Tiens cette planche deux secondes !",
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est pour moi ? Super, merci beaucoup !",
        "Je m’essuie les mains… Hop, j’accepte ! Merci !",
        "Hé, bien choisi ! Tout à fait mon genre !",
        "Merci, merci ! Je prends sans hésiter !",
        "Le boulot attendra ! Merci pour cette attention !",
        "Tu vises plus juste avec tes cadeaux que moi avec ma règle !",
        "Merci ! La prochaine fois, je te montre les réglages !",
        "J’accepte ! Allez, viens me filer un coup de main !",
        "Ha ha, rien que pour moi ? Fallait pas !",
        "Encore mieux que de réussir une réparation !",
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oui, c’est ça ! Pile ce que je voulais !",
        "À peine j’y pense, tu me l’apportes ! Efficace !",
        "Je m’essuie les mains… Voilà ! Enfin mon souhait réalisé !",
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
      received: "Tu l’as bien en main ? Allez, au boulot, on file à la suite !",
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
        "Même les talus, je vérifie s’ils sont droits. L’habitude de la règle !",
        "Allez, on cause en marchant, ça évite de piétiner !",
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! Ferme les fenêtres en Préparation, le bois doit rester sec !",
        "Deux revers à mon imper et les manches me gênent encore !",
        "De l’eau stagne ? Vérifie la rigole, puis mesure sa largeur !",
        "Le plan sous mon imper ! Une seule goutte et je râle !",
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
        "J’ai noté ça au dos de mon plan. Tiens, {item} !",
        "{item} ! Cette fois, je sais pile ce que je veux !",
        "Vite, un vœu avant de reprendre ! {item} !",
        "{item}… Je serais plus fière qu’après une mesure parfaite !",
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
        "Quand je frappe le bois, au moindre changement de son, je vérifie.",
        "Un jour, il m’a fallu trois essais pour réussir un tenon.",
        "Besoin de souffler ? J’ai du thé chaud.",
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci, je pose mon maillet.",
        "Tu as dû choisir avec soin, non ? Merci.",
        "Merci de penser à moi. Ça me réchauffe le cœur.",
        "Tu as le goût sûr. Ce cadeau me plaît beaucoup.",
        "Un instant, j’enlève la sciure de mes mains.",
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
        "Reste un peu, que je savoure ça avec toi.",
        "Comme un tenon longuement taillé qui s’ajuste à merveille !",
        "Je pensais choisir moi-même à tête reposée… Quelle surprise.",
        "Je suis si heureux que les mots me manquent.",
        "J’ai envie de fredonner au rythme du maillet.",
        "Comment as-tu choisi ? Tu me raconteras à ton aise ?",
        "Je me souviendrai toujours de ton geste. Merci infiniment.",
        "Même une belle pièce de mes mains me rend moins heureux.",
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt, passe aujourd’hui si tu peux.",
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Prends-en soin sur le chemin du retour.",
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Parfois, en marchant, je trouve la solution qui me manquait à l’atelier.",
        "Des lattes bien espacées, ça se reconnaît, la patience d’un artisan.",
        "Comment monte-t-on les roues du wagonnet ? J’aimerais voir ça un jour.",
        "Le vent du large peut humidifier le bois, il faut y penser.",
        "Prenons notre temps, la cour ne va pas s’envoler…",
        "Une branche bien droite ferait-elle un bon manche de maillet ?",
        "J’aime marcher à pas lents et réguliers, comme je travaille.",
        "Une charnière grince ? Essaie deux gouttes d’huile avant de la changer.",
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
        "Sans te presser, tu pourrais garder l’œil ouvert ? {item}.",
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
        "Je garde ton cadeau à part. Passe aujourd’hui.",
        "Ton cadeau est bien rangé. Passe quand tu peux.",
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
        "Pour moi ? Merci. Je m’essuie d’abord les mains.",
        "Eh bien, ça me plaît beaucoup. Merci.",
        "Même en plein rangement, on pense à moi. Merci.",
        "Un instant, je retire mes gants… Voilà, merci.",
        "Tu as choisi toi-même ? Tu as bon goût.",
        "Je ne sais pas complimenter, mais ça me plaît beaucoup.",
        "Aussi agréable que des lunettes fraîchement nettoyées.",
        "Sur ton choix de cadeau, je n’ai rien à redire.",
        "Je suis difficile d’habitude… mais ce cadeau me plaît.",
        "Merci. La prochaine fois, je te montrerai la sortie du four.",
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est exactement ce que je désirais depuis si longtemps !",
        "Pile ce que je voulais. Où as-tu trouvé ça ?",
        "Je m’essuie les mains… Voilà, j’accepte avec plaisir.",
        "Je vais noter cette joie de ma plus belle écriture.",
        "Tu as même pensé à mon petit souhait ? Merci.",
        "C’est ce que j’espérais. Rien à redire cette fois.",
        "J’essuie mes lunettes et je regarde… Oui, c’est ça !",
        "J’ai souri ? … Je n’ai pas pu m’en empêcher.",
        "Je voudrais te dire ma joie… Ça se voit, peut-être ?",
        "Merci infiniment. Je n’avais pas été si ravie depuis longtemps.",
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Pense à passer aujourd’hui.",
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien reçu ? Me voilà rassurée.",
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
        "Une trace de boue sur mon imper… À frotter dès mon retour.",
        "L’humidité laisse des traces. Il faudra essuyer le fourneau.",
        "Évite les flaques, je déteste les éclaboussures de boue.",
        "Même claire, la pluie peut contenir de la poussière. Je ne rince rien avec.",
        "Mes lunettes sont pleines de gouttes, je vois flou.",
        "Ce bruit doux et paisible de la pluie ne me déplaît pas.",
        "Un peu de boue sur mes semelles… Il faudra un paillasson.",
        "J’ai hâte de voir la cour toute propre après la pluie.",
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Au fait, voilà ce qui me plairait : {item}.",
        "J’ai recopié ma liste au propre. Regarde : {item}.",
        "{item}… Là, je ne ferais pas la difficile.",
        "En rêvant de ça, j’ai failli frotter trois fois le fourneau : {item}.",
        "Si tu en vois, pense à moi, d’accord ? {item}.",
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt ! Je l’ai choisi moi-même, tu peux t’y fier.",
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
        "Quinze jours sur ce dosage. Encore un rien et c’est parfait.",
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
        "Du beau choix ! Je complimente rarement, tu sais.",
        "Le trajet exprès pour moi ? J’oublierai pas ce geste.",
        "Pas un choix au hasard, ça. Mon œil ne me trompe pas !",
        "Merci ! La prochaine fois, je te confie mes secrets de métier.",
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh… Oui, exactement ce que je cherchais !",
        "Bravo ! Tu as trouvé ce que j’espérais !",
        "J’y pensais encore et voilà ton cadeau ! Quel œil !",
        "Ha ha, parfait ! Merci mille fois !",
        "Fais voir… Un choix de connaisseur, pile à mon goût !",
        "Mon souhait, tu l’as bien retenu. Jolie attention !",
        "Ha ha, quelle joie ! Tu mérites un secret de métier !",
        "Je vanterai ton coup d’œil devant mes apprentis !",
        "Quel geste ! Les bons amis sont plus rares que les artisans !",
        "Merci… Je parle peu, mais ça vient du cœur.",
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est fin prêt, allez, viens donc le chercher !",
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien en main, crois-moi, c’est de l’authentique !",
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Le temps que le filtrat repose, je me dégourdis les jambes.",
        "La mer change de couleur avec la profondeur. Tu as remarqué ?",
        "Même de loin, je juge presque à coup sûr la qualité du minerai !",
        "Une eau limpide, ça me donne envie de voir ce qu’un filtre retiendrait !",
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
        "Dans une flaque, le sable se dépose et l’eau s’éclaircit. C’est la décantation !",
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
        "Ton cadeau est à part, pas mélangé au gros stock !",
        "Vite, je ne garde ton cadeau que jusqu’à la fin du jour !",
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
        "Pas de caisses pour dossier ! Si ça tombe, qui rempile ?",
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
        "Quelle surprise ! J’en ai oublié mon compteur !",
        "Depuis le temps que j’en rêve ! Enfin !",
        "Merci ! De quoi compter un chariot de plus !",
        "Je le note en tête de page, je t’en dois une belle !",
        "Moi qui ai la répartie facile, j’en reste sans voix !",
        "Avec cet œil, tu pourrais m’aider à trier le stock !",
        "Hop, en première ligne du carnet, pour revivre ce moment !",
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est bien rangé chez moi, passe vite le récupérer !",
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Clic ! Nous voilà quittes !",
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Clic… Tu devines ce que je compte ? Même en balade, je compte mes pas !",
        "Sans mon compteur dans la poche, mes doigts s’ennuient !",
        "Je saurais compter les trajets du wagonnet, à vide et à plein !",
        "Je repère les cultures avant la récolte. En stock, que des têtes connues !",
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
        "Compteur au sec dans ma poche. S’il prend l’eau, adieu les clics !",
        "Clic… Si je comptais les flaques, mon compteur aurait du boulot !",
        "Mon cauchemar sous la pluie ? Les bons de livraison illisibles !",
        "Dégagez l’entrée ! Sinon qui me tiendra le parapluie ?",
        "Compter les caisses, oui. Les gouttes, je déclare forfait !",
        "Surélever les caisses, c’est du travail mais moins de pertes. Rentable !",
        "Mon imper trop grand gonfle comme une caisse en carton !",
        "Le bruit de la pluie me réveille, je fais mes comptes à toute allure !",
        "Après la pluie, tu m’aides à porter des caisses ? Je te revaudrai ça !",
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Clic ! Souhait du jour enregistré. Regarde, {item} !",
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
        "Oh, c’est vraiment pour moi ? Merci beaucoup, vraiment.",
        "Oh… Quel beau cadeau ! Comment te remercier ?",
        "J’en prendrai grand soin… Merci beaucoup.",
        "Je vais noter ce jour dans mon petit carnet. Merci.",
        "Ton cadeau me réchauffe le cœur, tout d’un coup.",
        "Merci… Je sais mal le dire, mais je suis très heureux.",
        "Pardon de demander… Comment as-tu eu cette idée ?",
        "J’accepte… Et je garderai ton geste en mémoire.",
        "Tu as choisi ça pour moi ? Merci pour tant de soin…",
        "Merci… Oh, je rougis, non ? Pardon…",
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh, mais… c’est exactement ce dont j’avais si envie !",
        "Tu as si bien retenu mon souhait… Ça me touche.",
        "Merci ! J’en ai les mains toutes chaudes !",
        "Pardon… Mes mains tremblent un peu d’émotion.",
        "J’en rêvais. Maintenant je suis un peu gêné…",
        "Je noterai la date en première page, pour m’en souvenir.",
        "J’en ai les larmes aux yeux… De joie, hein !",
        "Mon souhait se réalise et je ne sais plus quoi dire…",
        "Merci du fond du cœur. Mon plus beau cadeau de l’année !",
        "Je peux te redire merci ? Une fois, ça me semble peu…",
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Euh… Ton cadeau t’attend, passe quand tu peux.",
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien reçu ? Tant mieux… Bonne route.",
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
        "Les gouttes sur mon imper… On dirait qu’on frappe doucement à la porte.",
        "En attendant la fin de l’averse… On cherche un abri ensemble ?",
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Euh… Pardon de demander, mais j’aimerais ceci : {item}.",
        "{item}… J’en rêve depuis longtemps. J’ose à peine le dire.",
        "J’ai noté mon souhait en secret. Regarde… {item}.",
        "Si tu en vois aujourd’hui, tu penseras à moi ? {item}.",
        "Je le dis tout bas… {item}. Tu as entendu ?",
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Viens vite ! Devine ce que j’ai choisi pour toi !",
        "Viens prendre ton cadeau, j’ai hâte de voir ta tête !",
        "Même en prenant des notes, je pense à ton cadeau ! Viens !",
        "J’ai entouré ça ! Pense à prendre ton cadeau aujourd’hui !",
        "Ton cadeau est là ! Tu me diras s’il te plaît ?",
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
        "Mon cœur accélère quand on m’offre un cadeau ! Je compte ?",
        "Merci ! Je peux en faire un croquis dans mon carnet ?",
        "Quand tu choisis un cadeau, tu regardes quoi en premier ?",
        "Comment as-tu pensé à ça ? Quelle belle surprise !",
        "Merci ! Je note ça tout au début du carnet !",
        "Voyons de près… Oh, où as-tu déniché ça ?",
        "Ma question, c’était quoi ? J’en oublie tout de joie !",
        "Je suis trop contente ! Tu reviens bientôt, dis ?",
        "Merci ! Pour mesurer ma joie, ça irait jusqu’à combien ?",
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh, c’est ça ! Où as-tu trouvé ça ?",
        "J’en ai plein de dessins dans mon carnet ! Regarde !",
        "Je respire pour me calmer… Non, impossible !",
        "Tu as retenu mon souhait ? C’est quoi ton secret ?",
        "Génial ! Vite, je note tout tant que c’est frais !",
        "Une étoile sur cette page et je la retrouve tout de suite !",
        "J’ai tant imaginé ce moment ! Et c’est encore mieux en vrai !",
        "Merci ! Un vœu exaucé, encore plus de questions ! Pourquoi ?",
        "Mon cœur bat si vite… Je note cette émotion aussi ?",
        "Dis, de la découverte au cadeau, ça t’a pris combien de temps ?",
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est bien caché chez moi, viens vite le chercher !",
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as reçu ? Dis-moi vite si ça te plaît !",
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Sur le terrain ! Déjà vu une fourmi porter plus gros qu’elle ?",
        "Les ronds dans l’eau, c’est les bulles des poissons ou le vent ?",
        "J’ai ramassé des feuilles curieuses, je vais les sécher dans mon carnet !",
        "Si les agneaux broutent tous du même côté, l’herbe y est meilleure ?",
        "Dans le minerai, il y a peut-être quelque chose d’inédit ! Je veux voir !",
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
        "J’ai recueilli de la pluie. J’ai hâte de regarder ce qu’il y a dedans !",
        "S’il tonne, je compte les secondes après l’éclair. Tu essaies aussi ?",
        "Un arc-en-ciel après la pluie ? J’aimerais mesurer sa largeur !",
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Tu sais ce que je rêve d’étudier de près ? {item} !",
        "Déjà dans mon carnet en dessin… Et en cadeau ? {item} !",
        "{item}… Tu crois que je serais heureuse à quel point ?",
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
        "Carnet plein et plus de la moitié des questions en suspens…",
        "Assieds-toi… Enfin, une chaise est libre, là-bas.",
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Tiens, pour moi ? Merci, ça me touche.",
        "Plongé dans mes livres, j’ai failli ne rien voir… Merci !",
        "Voyons ça de près… Hum, ton choix me plaît.",
        "Merci ! Juste le temps de poser mon carnet.",
        "Pourquoi ce choix ? Bah, inutile de tout analyser. Merci !",
        "Merci. J’ai toujours envie de tout revoir à la loupe.",
        "Merci et pardon… J’étais perdu dans mes pensées.",
        "J’accepte avec joie… À vrai dire, je suis ravi.",
        "Je note ton geste. Il n’y a pas que les expériences !",
        "Tu as pensé à moi ? … Enfin, merci pour ton attention.",
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Tiens, mais c’est exactement ce que j’espérais !",
        "Je vérifie… Ah oui, aucun doute, c’est bien ça !",
        "Hé hé… Pardon, je ris tout seul de joie.",
        "Je comptais chercher ça après mes recherches…",
        "Curieux… Même après tant d’attente, quelle surprise !",
        "Une seconde… Je remets mes idées en ordre.",
        "J’espérais ça depuis longtemps. Merci, vraiment.",
        "Ma joie a chassé l’énigme de mon esprit !",
        "Pas de belle formule sous le coup de la joie… Merci !",
        "Merci infiniment. Je tiens beaucoup à ton cadeau.",
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Je n’ai pas oublié ton cadeau. Passe aujourd’hui.",
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien en main ? Ah, me voilà rassuré.",
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Hum, même en promenade, je réfléchis presque toujours à quelque chose.",
        "Un mouton au repos toujours au même endroit… Une coïncidence ?",
        "L’intervalle entre les vagues… Ah, pardon, je compte tout haut.",
        "À quelle vitesse filent les nuages ? Il me faudrait un repère.",
        "Quel bruit en plus fait un wagonnet plein ? À l’oreille, difficile à dire.",
        "Combien de degrés d’écart dans le bassin entre matin et soir ? À mesurer.",
        "En réfléchissant, le chemin raccourcit. Marche plus rapide ou distraction ?",
        "Feuilles opposées ou alternes ? Vérifions avant de noter.",
        "Marcher aide à réfléchir. Du moins, je l’ai testé plusieurs fois !",
        "Passe à gauche, je prends à droite… C’est plus commode.",
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Tiens, il pleut… Absorbé, je n’avais rien remarqué.",
        "On m’a rappelé de mettre mon imper. Heureusement !",
        "Une goutte sonne clair, l’autre plus sourd… Pourquoi cet écart ?",
        "Sous mon imper, difficile d’ouvrir mon carnet. Je retiens tout de tête.",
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
        "J’ai noté ceci avec trois points d’interrogation : {item}.",
        "{item}… Peut-être la clé de mon énigme ?",
        "J’hésite à l’avouer, mais voilà ce que j’aimerais : {item}.",
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, oublie pas ton cadeau ! Je l’ai réservé pour toi.",
        "Je te garde ton cadeau. Viens le prendre, enfin !",
        "Les mains libres ? Je lâche rien avant que tu le tiennes !",
        "J’ai pas choisi au hasard ! Viens voir si ça te plaît !",
        "Prends ton cadeau, que je retourne aux clients !",
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Je reconnais tes pas ! Pff, j’ai juste l’oreille fine.",
        "Tu veux apprendre ce nœud ? Donne ta main, tourne doucement.",
        "Étiquette vers l’extérieur, pour les porteurs. Évident, non ?",
        "Assieds-toi ! Te voir debout me fatigue les jambes !",
        "Écris plus gros, qu’on puisse lire ! J’ai du papier, moi.",
        "Semelles humides ? Essuie-les ! Si tu glisses, je te relève pas !",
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
        "Bon, je prends ! File pas avant mon merci !",
        "Exprès pour moi ? Entre boire un verre d’eau !",
        "Pas mal… Bon, d’accord, super ! J’accepte !",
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
        "J’attendais depuis peu… Bon, depuis longtemps !",
        "Je voulais dire merci calmement. De joie, je bafouille !",
        "Si ça me plaît ? Tu vois pas mon sourire ?",
        "Comment t’as choisi ? Assieds-toi, souffle et raconte !",
        "Ton nom au dos de ma liste ? Pour savoir qui remercier !",
        "Pff, je l’échangerais pour rien ! Tu l’as choisi pour moi !",
        "C’est ce que je voulais. Merci… Ça, je le redis volontiers !",
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Viens vite prendre ton cadeau, que j’arrête d’y penser !",
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Dis-moi si ça te plaît ! Enfin, je dis ça…",
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je me balade, et alors ? Je réfléchis encore aux nœuds !",
        "Un nœud de travers ? Je le refais, c’est plus fort que moi !",
        "Une bâche mal fixée ? Je tire dessus. Faut garder la marchandise au sec !",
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
        "Pas d’imper ? À l’abri ! Sinon c’est moi qui devrai trouver une serviette.",
        "Retard dû à la pluie ? On prévient les clients ! Pas question de les faire attendre !",
        "Contourne les flaques ! Si tes chaussures prennent l’eau, je t’aurai mis en garde !",
        "La pluie sur les colis, ça me serre toujours le cœur.",
        "Double nœud sur mon imper ! Si tu en portes un, serre-le bien !",
        "La pluie, c’est apaisant… Pff, j’ai pas dit que je voulais rester !",
        "Chaussures mouillées ? Change-les en rentrant ! Pas question de prendre froid !",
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
        "C’est prêt. Passe aujourd’hui à ton aise, je t’attends.",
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
        "Prendre le temps de choisir… Tu me racontes comment ?",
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
        "Un instant, que je savoure ce bonheur doucement.",
        "Je vais m’asseoir pour m’en remettre… Viens près de moi.",
        "J’écoute les souhaits des autres. Au mien de se réaliser… Merci.",
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Passe aujourd’hui quand tu peux.",
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as enfin reçu… Me voilà rassuré.",
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même en sortant, je pense encore aux commandes. L’habitude…",
        "Marchons sans hâte. Si tu veux parler, prends ton temps.",
        "Ces roues, les gens qui attendent un colis les entendent-ils aussi ?",
        "Quand un bateau approche, je me demande qui l’attend à terre.",
        "Si un agneau bêle, je le laisse finir. Il a peut-être quelque chose à dire.",
        "Pour livrer, je cherche la route la plus praticable avant la plus courte.",
        "Même par beau temps, j’emporte une bâche pour les livraisons.",
        "Même si tu as beaucoup à faire, pense à souffler un peu.",
        "À chaque envoi, j’espère qu’on me dira que c’est bien ce qu’on attendait.",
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
        "Sous la pluie, je vérifie toujours la cire des lettres pour protéger le papier.",
        "Pieds mouillés ? J’ai un chiffon sec au comptoir, passe t’essuyer.",
        "J’aime bavarder avec toi au son de la pluie.",
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ai aussi un souhait à te confier… {item}.",
        "Si tu en vois aujourd’hui, tu penseras à moi ? {item}.",
        "{item}… À vrai dire, j’en rêve depuis longtemps.",
        "… {item}. Ne ris pas, je pensais tout haut.",
        "{item}… Voilà qui ferait de cette journée un beau souvenir.",
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Les astres te désignent ! Viens chercher ton cadeau !",
        "J’ai dessiné une étoile sur ton cadeau. Tu viens voir ?",
        "J’ai ton cadeau. Tends la main et le sceau se brisera !",
        "Je monte la garde près de ton cadeau. Te voilà enfin !",
        "Par mon sceptre étoilé, ce cadeau n’est qu’à toi !",
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Pile à temps ! Mon sceptre étoilé s’éveille aussi !",
        "Un maillet, ça ? T’en connais qui jettent des sorts ?",
        "Où veux-tu voir les étoiles ? J’y ferai un puits de jour.",
        "Ce cercle magique… euh, c’est mon plan des fondations.",
        "Il manque un bon cm à cette poutre. Tu veux ma règle ?",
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
        "Ton cadeau mérite la place d’honneur. Près de la fenêtre ?",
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
        "Tu l’as trouvé ! Je peux le serrer un peu contre moi ?",
        "Je voulais te dire merci dignement, mais je suis aux anges !",
        "Tu as exaucé mon vœu. Tu fais de la magie aussi ?",
        "J’ai raté dix croquis et toi, tu m’apportes l’original !",
        "C’est mon vœu ! Je te nomme mon allié numéro un !",
        "Après tout ce temps, je peux enfin le toucher. Merci.",
        "Tu as deviné mon vœu ! Mon bandeau ne cache donc rien ?",
        "Le trésor de mes rêves est là… Pince-moi, vite !",
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Viens briser le sceau des astres !",
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu as ton cadeau. Foi d’étoile… je rougis pas !",
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "J’ai emballé ton cadeau. Viens l’ouvrir !",
        "Voilà ton cadeau. J’ai refait le nœud trois fois.",
        "Tu as un instant ? Je tiens à t’offrir ce cadeau moi-même.",
        "Viens prendre ton cadeau. J’ai mis du temps à le choisir.",
        "Ton cadeau est près du lapin. Leurs rubans vont de pair !",
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Je pose la poutre pour pas te cogner.",
        "Dis, le nœud de mon lapin est de travers ?",
        "Je ferais bien grimper un rosier rose sur un treillis.",
        "Regarde ce copeau qui s’enroule… on dirait une rose !",
        "Je porte la poutre. Tu veilles sur les oreilles du lapin ?",
        "Tu viendrais te balancer avec moi au jardin, à deux ?",
        "Tu aimes quel rose ? Moi, celui des fleurs de pêcher.",
        "Avec les chutes, j’ai fait un rocking-chair à mon lapin.",
        "Touche cet accoudoir ! Je l’ai poli. Un vrai pétale !",
        "Si je grave deux cœurs sur le banc, ça fait trop ?",
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Merci ! Attends, j’ai de la sciure sur les mains.",
        "Pour moi ? Je croyais que tu voulais un coup de main.",
        "Tu l’as choisi rien que pour moi ? Je sens que je rougis.",
        "J’adore ! Viens voir, toi aussi, mon petit lapin.",
        "Attends, je tiens à le prendre à deux mains.",
        "Merci d’avoir pensé à moi. Ça me donne du cœur à l’ouvrage !",
        "Devant ton cadeau, je savais plus quoi faire de mes mains.",
        "Je vais mettre ton cadeau à l’abri de la sciure.",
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
        "J’en rêvais, mais je pensais pas être si heureux de l’avoir !",
        "C’est pile ça ! Merci, j’en ai les mains moites.",
        "Comment tu as trouvé ça ? Raconte-moi depuis le début.",
        "Je vais noter la date. Tu as réalisé mon rêve.",
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai noué un ruban rose sur ton cadeau. Viens le prendre !",
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as accepté ! J’ai moins le trac en posant une poutre.",
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau ! Gratuit, parole de marchande !",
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
        "Même une vieille routière salue ton coup d’œil ! Merci !",
        "Je prends sans chichi ! Je te revaudrai ça !",
        "Merci ! Pile à mon goût, tu as visé juste !",
        "Je vérifie tout. Ta gentillesse, je la sais authentique !",
        "Vendu… enfin, gardé ! Même pour tout l’or du monde !",
        "Merci ! Ce cadeau valait bien toute cette route !",
        "Quel œil ! On compare nos talents un de ces jours ?",
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh, c’est ça ! Où t’as déniché ça ?",
        "De tous mes voyages, c’est ton cadeau qui me plaît le plus !",
        "Meilleur flair qu’une marchande ambulante, chapeau !",
        "Voyons de près… Authentique ! C’est bien ça !",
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
      received: "Tiens ! Offert de bon cœur, pas un sou à payer !",
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Un tour, deux mots avec les gens et je prends le pouls du marché !",
        "J’adore voir au manoir comment on fabrique les bonnes choses !",
        "La laine, ça s’examine de près. Pas question de juger de loin !",
        "À chaque arrivée au port, je veux voir les raretés en premier !",
        "Le minerai m’a déjà coûté cher. D’abord je regarde, ensuite je négocie !",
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
        "Pas d’imper ? À l’abri ! Rien de pire pour voyager que des habits trempés !",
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
          "Moi, Céline, je crie partout mes prix haut et clair !",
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
        "{item}… Même sur la route j’y pense. Tu en as ?",
        "Ma liste, j’en fais pas mystère ! Tiens, {item} !",
        "{item}… Tu en as ? Je te le dis net, j’en rêve !",
        "Même au bout du monde, je garde mon souhait en tête : {item} !",
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt depuis un moment. Passe aujourd’hui.",
        "Un cadeau gratuit, sans même avoir à marchander.",
        "Prends ton cadeau. Les bons sentiments, ça se pèse pas.",
        "Pense à ton cadeau, je t’ai réservé ma mémoire du jour !",
        "Ton cadeau est prêt, prends-le en passant aujourd’hui.",
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Ma balance en laiton brille après le nettoyage, non ?",
        "Fatigué par la route ? Faudrait demander à ma balance…",
        "Tu veux te peser avec ma petite balance ? Je plaisante.",
        "Une averse, un abri et trois théières avec ma balance…",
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
        "J’accepte avec plaisir. La prochaine fois, thé chaud !",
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
        "Bon, tu as gagné. Je m’incline sans discuter !",
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Je garde ton cadeau. Passe aujourd’hui quand tu peux.",
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens bien ! Mon amitié fait son poids, tu sais !",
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
        "Le ciel dans les flaques, c’est beau… Dommage, ça se vend pas en caisse.",
        "Sous la pluie, je pèse bien le trajet. Les semelles aussi ont un coût.",
        "Un abri ? Il nous faut un toit pour deux personnes et une balance.",
        "Après la pluie, on verra si la route est bonne. Prudence, même dans la hâte.",
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          "Un petit bonjour en passant ! On a bien une minute, même en voyage.",
          "Ma balance est juste au grain près. Essayez vous-même !",
          "Un coup d’œil ne coûte pas un sou ! Approchez !",
          "Bonne route… Hé, un petit signe de la main en retour ?",
          "Accueillir les clients, comme polir le laiton, demande de la patience.",
          "Hé là-bas, tu connais l’histoire de la balance voyageuse ? Viens écouter !",
          "Ce visage me dit quelque chose… Ha, viens t’asseoir et bavarder !",
          "Un signe de la main et nous voilà amis, habitués ou inconnus.",
          "Prix honnête et bon poids, je le dis depuis dix ans !",
          "À force de saluer, je me ferai peut-être de nouveaux amis !",
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Entre deux plaisanteries, une envie sérieuse : {item}.",
        "J’ai lu mon souhait à ma balance. À ton tour : {item}.",
        "{item}… Même sur la route, j’y pense, tu sais.",
        "Pour les vœux, pas de marchandage. Je rêve de ça : {item}.",
        "Devine ce que j’emporterais sur la route… {item} !",
      ],
    },
  },
};
