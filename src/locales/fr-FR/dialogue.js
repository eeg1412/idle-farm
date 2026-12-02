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
      returnPrompts: ["Cadeau scellé. Signez la réception.", "Colis détecté. Retrait autorisé."],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Robot Sui en ligne. Relève terminée.",
        "Ronde terminée. Registre chargé.",
        "Service de nuit actif. À vos ordres.",
        "Son reçu. Toutes les opérations sont prêtes.",
        "Registres synchronisés. Nuit prête.",
        "Registre reçu. Choisissez une opération.",
        "Sachets identifiés. Guide en veille.",
        "Bon retour. Registre de relève disponible.",
        "Audition calibrée. J’attends vos ordres.",
        "Terminal réveillé. Sui est de garde.",
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Cadeau reçu. Consigné au registre privé. Merci.",
        "Destinataire confirmé : moi. Casier ouvert.",
        "Émotion enregistrée : joie. Merci.",
        "Objet rangé. Je l’examinerai après la relève.",
        "Cadeau inscrit. Une place lui est réservée.",
        "Cadeau vérifié. Votre nom est inscrit.",
        "Don reçu. Une émotion de plus au registre de Sui.",
        "Casier privé mis à jour. Merci du cadeau.",
        "Analyse tactile terminée. Attention reçue.",
        "Objet rangé. Étiquette : cadeau.",
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Souhait reconnu. Priorité au casier privé.",
        "Vérifié. C’est l’objet attendu. Merci.",
        "Archive des souhaits mise à jour. Fiche dédiée créée.",
        "Concordance totale. Souhait exaucé.",
        "Souhait du jour reçu. Merci d’avoir exécuté.",
        "Recherche terminée. C’est le bon objet.",
        "Souhait archivé. État enregistré : joie.",
        "Objet conforme. État de joie maintenu.",
        "Archive privée mise à jour. Heure de réception conservée.",
        "Voyant en mode fête. Merci.",
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Cadeau emballé. Retrait disponible.",
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Retrait confirmé. Registre mis à jour.",
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ["Cadeau vérifié. En attente de retrait.", "Colis prêt. Confirmez la réception."],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Heng en ligne. Terminal synchronisé.",
        "Ronde terminée. Diagnostic normal.",
        "Relève confirmée. Choisissez l’opération.",
        "Journal précédent lu. Terminal en attente.",
        "Canal actif. Donnez votre ordre.",
        "Diagnostic calibré. Fiche de poste chargée.",
        "Planning mis à jour. Heng est de garde.",
        "Autodiagnostic terminé. Canal ouvert.",
        "Visite détectée. Tableau prêt.",
        "Relève terminée. En attente d’une demande.",
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Objet inscrit en cadeau privé. Merci.",
        "Réception confirmée. Diagnostic… joie.",
        "Emballage vérifié. Don archivé.",
        "Cadeau analysé, transféré dans mon casier privé.",
        "Provenance vérifiée. Merci de l’attention.",
        "Objet rangé dans ma sacoche. Don privé.",
        "Imprévu détecté. Cadeau confirmé. Merci.",
        "Mesure terminée. Cadeau rangé.",
        "Réception achevée. Entrée marquée permanente.",
        "Cadeau accepté. Merci d’avoir pensé à Heng.",
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Souhait trouvé. Conservation prioritaire.",
        "Souhait vérifié. Merci pour la précision.",
        "Concordance totale. Prévision agréablement déjouée.",
        "Objet conforme au souhait. Fiche épinglée.",
        "Objet attendu livré. Recherche arrêtée.",
        "Objet de ma liste. Conforme. Merci.",
        "Concordance totale. Le module affectif vous remercie à nouveau.",
        "Registres concordants. Casier libéré.",
        "Objet rangé. Puis-je garder l’emballage ?",
        "Souhait exaucé. Signal archivé durablement.",
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Cadeau emballé. Retrait en attente.",
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Retrait confirmé. Registre archivé.",
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Attends ! Ton cadeau passe en premier aujourd’hui.",
        "Ton cadeau est sous les fiches. Viens le prendre.",
        "C’est ton tour de recevoir. Viens par ici !",
        "Passe me voir quand tu as fini.",
        "J’ai emballé ton cadeau. Il ne manque que toi.",
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà. J’ai trié les fiches. Tu veux en glisser une ?",
        "Doucement ! Tu as l’air d’avoir trois choses à dire.",
        "Bois un coup. Quelle est l’urgence ?",
        "Deux demandes se chevauchaient. On a fini par s’arranger.",
        "Tu as encore fait la dernière tâche en premier, hier ?",
        "Ne touche pas à cette pile, je viens de la trier !",
        "Le vent m’a fait courir après deux fiches dans la cour.",
        "Tu changes d’avis ? Dis-le et je réorganise.",
        "Quand j’écris vite, je n’arrive même pas à me relire !",
        "Tu as fini ? Assieds-toi quand même un instant.",
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Je croyais que c’était une demande !",
        "Attends, je pose ma plume… Voilà !",
        "Tes affaires attendent encore, et tu penses à moi !",
        "Je l’ouvrirai ce soir, tranquillement. Ne ris pas !",
        "Merci ! Je mets celle-ci tout en haut de la pile.",
        "Qu’est-ce que je disais ? Peu importe. Merci !",
        "Enfin quelque chose sur ce bureau qui sent les vacances !",
        "C’est toi qui l’as choisi ? Pose-le loin des fiches !",
        "Tu m’as devancée, je voulais aussi t’offrir un petit truc !",
        "Je le prends. Et toi, assieds-toi !",
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est ce dont je parlais l’autre jour ? Tu l’as trouvé ?",
        "Attends, laisse-moi le regarder sans parler !",
        "Je le notais en bas de la pile, pour le jour où j’aurais le temps…",
        "Ah, j’oublie tout mon planning, à cause de toi !",
        "Comment tu as su ? Je n’en avais parlé qu’en passant !",
        "Je ne trie plus rien aujourd’hui. Je regarde mon cadeau.",
        "Mes mains tremblent un peu… Ne me regarde pas.",
        "Je repoussais ça depuis des lustres, et toi tu t’en es occupé !",
        "Où le mettre ? Ici ? Non, ici plutôt !",
        "Maintenant, ce que je te dois remonte dans la pile !",
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est ici. Passe quand tu as fini !",
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Alors je barre cette ligne !",
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends l’air. À force de trier, j’y vois trouble.",
        "Regarde, même les moutons font la queue pour boire.",
        "J’ai compté. Ça va et vient plus qu’hier, ici !",
        "Après les fiches, je file au banc près du bassin.",
        "Ce wagonnet est à l’heure. Lui, au moins !",
        "Hé, évite l’herbe ! On vient de me le dire aux champs.",
        "Chut ! J’ai même deux fiches dans la poche.",
        "Un peu de soleil et je rangerai mieux mes fiches.",
        "Devine ma première tâche ! Non, je ne te dis pas.",
        "Un tour de cour et je sais qui a du temps.",
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Mes fiches ? Trois couches de papier huilé !",
        "Sous la pluie, la cour est vide. Je trie mieux !",
        "Oh, la flaque ! Ris pas, donne-moi la main !",
        "Avec toute cette pluie, on décale les travaux dehors.",
        "Ça crépite comme un client qui réclame sa fiche !",
        "Pas d’imper ? File sous l’auvent. Je t’attends !",
        "Même sous la pluie, je pense à la priorité de demain.",
        "Ça goutte de ma capuche. J’écris la tête de biais !",
        "Le bassin monte. Il y aura du travail à la pisciculture !",
        "Après la pluie, viens m’aider à trier les fiches !",
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "En tête de ma liste, en secret : {item} !",
        "Devine tout en bas de ma liste : {item} !",
        "Avec {item}, je trierais mieux cet aprèm !",
        "Hé, {item}… Ne mets pas ça sur ma pile !",
        "{item} ? C’est mon souhait, rien qu’à moi.",
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est au troisième tiroir. Je note ton retrait.",
        "Une affaire personnelle. Ton cadeau est disponible.",
        "Voici le cadeau. Vérifie le destinataire.",
        "Ton cadeau figure au registre du jour. Viens le prendre.",
        "Ton dernier présent reste à solder. Viens chercher le tien.",
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Bonjour. Une demande à déposer ou un simple passage ?",
        "Un instant, je termine cette ligne… Je t’écoute.",
        "Quand tu dis demain, tu parles du matin ?",
        "L’encre a coulé. Je dois recopier cette page.",
        "J’ai relu trois fois. L’erreur venait de ma plume.",
        "Quand tu dis « ça », montre-moi quoi, s’il te plaît.",
        "Assieds-toi. Sans registre, je suis moins austère.",
        "Ma plume est sèche. Tu en as une ?",
        "Quinze minutes d’avance et mes comptes attendent encore.",
        "J’ai mis à jour la ligne que tu as corrigée.",
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Attends que je ferme le registre.",
        "Merci. Je note la date ? Ah, l’habitude…",
        "Reçu. Enfin, je veux dire merci.",
        "Quel emballage soigné. J’aime le travail net.",
        "Ce cadeau ira dans mes affaires personnelles.",
        "Je reçois peu de cadeaux. Tu me diras si je m’y prends mal.",
        "Merci. Je me souviendrai de la date sur cette page.",
        "Je te croyais venu modifier une demande. Ouf.",
        "Pose-le ici… Tout compte fait, je le garde en main.",
        "Merci du déplacement. Je te dois celle-là.",
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est le bon modèle, la bonne couleur, tout y est.",
        "Tu as même retenu les détails ?",
        "Attends que je vérifie… C’est bien vrai.",
        "Je l’avais écrit au dos du carnet, puis barré.",
        "D’ordinaire je finis mes phrases… Merci. Merci.",
        "Tu t’en souviens mieux que moi. J’en suis gêné.",
        "Je pensais l’acheter le mois prochain. Plan annulé.",
        "Où est ma plume ? Laisse tomber, ça attendra.",
        "Les mots me manquent. Imagine que je te remercie dix fois.",
        "Je vais corner cette page.",
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Viens le chercher.",
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Retrait confirmé. Merci de l’avoir accepté.",
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je note le temps. Beau, vent léger. Rien à signaler.",
        "Registre fermé. J’évite de penser aux lignes en marchant.",
        "Le wagonnet met presque le même temps à chaque tour.",
        "Ces sillons sont d’une rectitude admirable.",
        "Un mouton m’a suivi. Je ne l’ai pas inscrit.",
        "L’après-midi se prête à une revue mentale des entrées.",
        "Vous vous promenez ? Bien. Dans le même sens que moi ?",
        "Les caisses sont si bien rangées que j’ai regardé deux fois.",
        "Je cherche une pierre bien plate pour écrire.",
        "Une demande oubliée… Ah, je l’avais bien notée.",
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "J’ai boutonné mon imperméable jusqu’en haut.",
        "Le registre est contre moi, au sec sous l’imperméable.",
        "Sous la pluie, l’encre bave. Je passe au crayon.",
        "Suivez mes pas. Le sol y est ferme malgré les flaques.",
        "Début de la pluie à huit heures. C’est noté.",
        "Je reporterai les travaux dehors, ligne par ligne.",
        "La pluie couvre votre voix. Pouvez-vous répéter ?",
        "Un parapluie ? L’imperméable me laisse les mains libres.",
        "Reflet déformé. Je ne peux m’empêcher de regarder.",
        "Je finirai mon tour avant l’éclaircie. C’est l’habitude.",
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Une affaire personnelle. Je note : {item}.",
        "Au dos du carnet : {item}. C’est mon vœu.",
        "Je note : {item}, besoin du jour, privé.",
        "Je voudrais {item}. Si ça t’arrange.",
        "Pour être précis, mon souhait est : {item}.",
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Un instant. Je tiens à vous remettre votre cadeau moi-même.",
        "Votre cadeau est dans l’armoire des plans. Je vais le chercher.",
        "C’est mon tour de vous offrir quelque chose. Passez me voir.",
        "Votre dernier cadeau est toujours sur mon bureau. À mon tour.",
        "Venez prendre le thé et repartez avec votre cadeau.",
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Entrez donc vous mettre à l’ombre.",
        "Mes clés sont encore emmêlées… Un instant.",
        "La nouvelle recrue est vaillante, quoique peu bavarde.",
        "Quelqu’un a ouvert les plans à la bonne page. Tant mieux !",
        "Avez-vous mangé ? Il reste de la soupe.",
        "Un collègue avait mal au dos. Je lui ai donné congé.",
        "Asseyez-vous. Le thé vient d’infuser.",
        "La porte de l’est coince. Je la ferai réparer.",
        "Vous avez bonne mine. Une bonne nouvelle ?",
        "Soleil ou pluie ? Je préfère la pluie.",
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci. Je voudrais le prendre moi-même.",
        "C’est très aimable à vous. Il me plaît beaucoup.",
        "D’habitude je prépare les présents. J’ai perdu l’habitude d’en recevoir.",
        "Un si bel emballage, je n’ose pas l’ouvrir.",
        "Merci. Sur mon bureau, je le verrai chaque jour.",
        "Oh, j’en ai laissé tomber mes clés.",
        "Je raconterai ça aux collègues.",
        "Quel goût. Vous choisissez mieux que moi.",
        "Merci d’avoir pensé à moi. Prenez donc un thé avant de repartir.",
        "Merci. Votre visite suffira la prochaine fois.",
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Ce dont j’ai parlé l’autre jour ? Je me croyais seule à l’avoir entendu.",
        "Pardonnez-moi, les mots me manquent.",
        "J’ai fait plusieurs boutiques. Où l’avez-vous déniché ?",
        "Attendez, je veux m’asseoir pour l’admirer.",
        "Comment vous remercier ? Ne riez pas de moi.",
        "Tel que je l’imaginais. Encore mieux, même.",
        "Je pensais le chercher quand j’aurais le temps, une autre année.",
        "Il a sa place dans mon armoire fermée à clé.",
        "Vous avez retenu mon souhait. J’en suis presque gênée.",
        "Quelle belle journée. Merci.",
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Votre cadeau est prêt. Passez le prendre.",
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Le voilà. Tenez-le bien en chemin.",
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je passe voir l’équipe. Tout le monde a bonne mine.",
        "Quelques fleurs ! J’en couperai pour mon bureau.",
        "Mes clés tintent à chaque pas. On sait que j’arrive.",
        "Il fait chaud aux champs. J’y fais porter du thé frais.",
        "Il fait frais au bassin. Allez vous y asseoir un peu.",
        "Sur mes plans, la cour est comme à votre arrivée.",
        "Les bruits du manoir sont paisibles aujourd’hui.",
        "Prenez votre temps, cette petite cour vaut le détour.",
        "La porte de l’Entrepôt grince. Je pense à l’huiler.",
        "Par ce beau temps, pourquoi ne pas dîner dans la cour ?",
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. Vous savez comme j’aime ce temps-là.",
        "Mon vieil imper prend l’eau aux manches. Ça ira.",
        "L’équipe est à l’abri. La cour est devenue si calme.",
        "La pluie sur l’Entrepôt, écoutez ! Quelle musique !",
        "Ça glisse. Tenez-moi… Attendez, je vous tiens.",
        "La pluie arrose les champs. L’équipe souffle un peu.",
        "Une soupe au gingembre attend ceux qui ont pris l’eau.",
        "La pluie fonce le manoir, comme de l’encre fraîche.",
        "Les seaux sous l’auvent sont pleins pour demain.",
        "Venez donc sous l’auvent, vous serez à l’abri.",
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          "Je mets les feuilles en tas pour le compost.",
          "L’équipe circule mieux quand la cour est propre.",
          "Ici c’est balayé, là pas encore. Vous voyez ?",
          "Mon balai neuf fait un joli bruissement.",
          "Un pas de côté, que la poussière épargne vos souliers.",
          "Une cour balayée chaque jour, ça se voit.",
          "Cette dalle me rappelle mon arrivée au manoir.",
          "L’équipe offre de m’aider, mais j’aime balayer moi-même.",
          "Un seuil propre, c’est un bel accueil.",
          "Je termine ici et je vous offre un thé.",
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ose à peine le dire… Je voudrais {item}.",
        "Pourriez-vous me trouver {item} ?",
        "Sur mon bureau, j’ai fait place à {item}.",
        "Je pense aux autres. Mon vœu, c’est {item}.",
        "Par cette pluie, j’aimerais bien {item}.",
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "J’ai mis trois jours à le choisir ! Reste un peu.",
        "Laisse la carte. Regarde plutôt ton cadeau.",
        "Viens voir ! Devine ce que j’ai choisi.",
        "Tu m’offres toujours des choses. Cette fois, c’est pour toi.",
        "Ton cadeau est prêt. Ouvre-le devant moi !",
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Pile à l’heure ! Dis-moi par où passe ce chemin.",
        "Devine la largeur du versant nord. Impossible, hein ?",
        "Tu as des plans pour ce terrain ? Raconte, j’ai des idées.",
        "J’ai parlé longtemps au voisin hier. J’y ai appris des choses !",
        "Le vent a enroulé ma carte. Tiens un coin, veux-tu ?",
        "Quoi de neuf ? Ça fait des jours que tu n’es pas venu.",
        "J’ai une idée. Attends de l’entendre avant de dire non !",
        "J’ai les jambes en coton et ce versant ouest reste à mesurer.",
        "Jolie tenue. Tu l’as achetée où ?",
        "Arrête de hocher la tête. Tu en penses quoi ?",
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, pour moi ? Je l’ouvre devant toi !",
        "Tu n’en dis rien, mais tu penses à moi, hein !",
        "Merci ! Je vais en parler à tous ceux que je croise.",
        "Bien choisi. Mieux que dans la boutique de l’autre fois !",
        "Je voulais te montrer une carte. Tu m’as devancé !",
        "Tu as du goût. Je savais qu’on s’entendrait.",
        "Pour moi ? Alors je le prends fièrement !",
        "Parfait. Il me manquait… exactement ça !",
        "Merci ! La prochaine fois, je t’offre à boire.",
        "Attends, mes cartes occupent toute la place.",
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Mais comment tu as su ? Je n’en ai parlé qu’une fois !",
        "C’est ça ! Je le voulais depuis longtemps. Quel talent !",
        "Attends, que je regarde… Oui, oui, c’est ça !",
        "Eh bien, j’en oublie tout mon discours.",
        "Je t’en dois une belle. Souviens-t’en !",
        "J’allais le chercher le mois prochain. Tu m’as doublé !",
        "Tu m’écoutais vraiment ? Je croyais parler dans le vide.",
        "Ne bouge pas, je veux retenir cet instant. Voilà, merci !",
        "Je vais le montrer à tout le monde aujourd’hui. Laisse-moi faire !",
        "Tu as gagné. Alors, quel terrain veux-tu que j’examine ?",
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Viens admirer mon choix !",
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Alors, j’ai bien choisi, hein ?",
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Oh, tu fais le tour aussi ? J’ai une idée !",
        "Champs, enclos, bassin, bien alignés. Mon idée !",
        "Et si on mettait un abri à l’entrée de la mine ?",
        "J’ai causé à un mouton. Pas de réponse.",
        "Écart de trois pas avec mon dernier tour. Curieux.",
        "Ce nuage sur la mer, on dirait une carte, tu vois ?",
        "Moins vite ! J’ai pas fini mon histoire.",
        "Le sentier derrière l’Entrepôt, je vais l’élargir.",
        "T’as l’air de bonne humeur, tu marches d’un bon pas !",
        "Viens voir. Il est de travers, mon plan ?",
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Sous la pluie, je vérifie que les rigoles évacuent.",
        "Mon imper est trop grand, il se gonfle au vent !",
        "Oh, la flaque ! Ouf, j’ai sauvé le plan !",
        "Impossible de mesurer ou d’ouvrir un plan. Je trépigne !",
        "Le sentier prend l’eau. Il faudra le surélever.",
        "Tu m’entends avec cette pluie ? Oui ? Parfait !",
        "Tiens, on pourrait s’asseoir pour parler des plans.",
        "Le bassin est presque à ras bord, je le note.",
        "Ma capuche me tombe sur le nez. Tu la tiens ?",
        "Après la pluie, la cour sera nette comme un plan neuf.",
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          "Balaye dans le sens du vent, moitié moins d’effort !",
          "Tiens, cette dalle se soulève. À réparer !",
          "Ha ! Une autre idée en balayant. Tu veux l’entendre ?",
          "Marche pas là ! Je viens de… Bon, trop tard.",
          "De quel arbre viennent ces feuilles ? À vérifier.",
          "Une fois balayé, on voit les lignes. Bien pour mesurer.",
          "Prends un balai, on fait la course ?",
          "Balayer la cour, c’est plus crevant que tracer un plan.",
          "Dans ce coin, je vois bien d’où vient le vent.",
          "Je finis ce coin et je te montre mon dernier plan.",
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Dis, je n’arrête pas de penser à {item} !",
        "Devine ce que je veux. Tu sèches ? {item} !",
        "Mon plan : {item}, et j’arpente ton terrain !",
        "Après l’arpentage, j’aimerais bien {item} !",
        "Je suis sérieux, hein ! Aujourd’hui : {item}.",
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Attends, attends ! J’ai encore ton cadeau !",
        "Vite ! Je l’ai caché derrière le fourrage !",
        "Mon agneau garde ton cadeau. Viens le chercher !",
        "À mon tour d’offrir ! Chut, prends-le !",
        "C’est prêt ! Il me faut deux mains. Tu le prends ?",
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Mon agneau s’est levé tout seul aujourd’hui !",
        "Chut, celui-ci vient de s’endormir. Parle doucement.",
        "Debout à quatre heures ! Les petits criaient de faim !",
        "Tu as de la paille sur toi ! Tu reviens des champs ?",
        "Caresse-le ! Doucement, du dos vers le bas, voilà.",
        "On a deux nouveaux venus ! Tu m’aides à les nommer ?",
        "Ah, mon tablier ! Tout neuf et déjà grignoté !",
        "Agneaux ou veaux ? Tu dois choisir !",
        "Tu as entendu son cri ? Il te dit bonjour !",
        "Un poussin s’est sauvé hier. J’ai couru partout !",
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ?! Je peux ouvrir tout de suite ? Dis oui !",
        "Merci ! Regarde, petit agneau, j’ai reçu un cadeau !",
        "Hé hé, tu vois comme je suis contente ?",
        "Je pose mon agneau… Il refuse ! Pose-le sur mon bras !",
        "Oh, il est beau ! Tu l’as trouvé où ?",
        "J’avais un coup de mou ce matin. C’est passé !",
        "Merci mille fois ! Tu verras mon agneau grandir en premier !",
        "Oh là là, moi qui n’ai rien préparé pour toi…",
        "Je le mets près de mon lit ! Ou près de l’enclos !",
        "C’est reçu ! Quelle belle journée !",
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Aaaah ! C’est lui, hein ? C’est lui !",
        "Tu l’as trouvé où ? Je l’ai cherché si longtemps !",
        "Je vais pleurer… Oh, mon agneau regarde.",
        "Une fois t’a suffi pour t’en souvenir ? Quelle gentillesse !",
        "Attends, je saute de joie… Voilà, merci !",
        "Regarde, petit agneau ! Mon souhait s’est réalisé !",
        "Je peux te serrer dans mes bras ? Sinon, je prends mon agneau !",
        "Oh là là ! Ce soir, impossible de dormir !",
        "Je pensais devoir économiser des mois pour l’acheter…",
        "C’est le meilleur cadeau de l’année, de loin !",
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai ton cadeau ! Viens vite !",
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Il te plaît ? Il te plaît ?",
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je me promène ! L’agneau m’a suivie puis s’est couché !",
        "Regarde ce nuage ! On dirait un gros mouton, non ?",
        "Tous mes moutons ont un nom ! Tu as le temps ?",
        "Les poissons me regardent ! Tu crois qu’ils ont faim ?",
        "Cette herbe a l’air bonne, mes moutons diraient pareil !",
        "L’agneau m’a léché la main ! Ça chatouille !",
        "Tu sens l’herbe fraîche ? Quel beau temps !",
        "Je cherche un trèfle à quatre feuilles pour mon agneau !",
        "Le wagonnet fait sursauter mon agneau à chaque fois !",
        "Après mon tour je vais à l’enclos, tu viens avec moi ?",
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! Oh, les agneaux serrés dans l’abri !",
        "Mon imper jaune ? Les agneaux disent que c’est une fleur !",
        "Oh, une flaque ! Hi hi, j’en saute une autre !",
        "L’orage fait peur aux petits. Je rentre les voir !",
        "Plic, ploc sur ma capuche. J’adore !",
        "Pas d’imper ? Viens, on partage ma capuche !",
        "La laine mouillée pèse lourd. Aujourd’hui ils restent !",
        "Tu sens ? Ça ne sent pas comme l’herbe fraîche !",
        "Les agneaux aussi aimeraient sauter dans les flaques ?",
        "Un arc-en-ciel après ? Je le montrerai aux agneaux !",
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table ! En rang, pas de bousculade ! … Raté.",
          "Doucement, personne ne va te prendre ta part !",
          "Regarde, il en a partout sur le museau ! Ha ha !",
          "Le petit n’arrive pas à passer. Une poignée pour lui !",
          "J’en mets partout, sinon les gros prennent tout !",
          "Tu veux en lancer ? Ouvre la main, comme ça !",
          "Leur petit bruit en mangeant, j’en veux toute la journée !",
          "Bêêê ! Ça veut dire merci. Je les comprends !",
          "Il faut bien manger pour grandir, hein, hein ?",
          "Hé, ne me lèche pas, j’ai plus rien dans la main !",
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je veux {item} ! J’y pense depuis ce matin !",
        "L’agneau veut {item} ! Enfin… c’est moi.",
        "Avec {item}, je sauterais de joie !",
        "Écoute, écoute ! Je veux {item} !",
        "Psst, en secret : j’attends {item}.",
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est dans la grange. Prends-le en passant.",
        "Je t’ai mis un cadeau de côté. Viens quand tu veux.",
        "Tu as oublié ton cadeau ? Il est ici.",
        "Je me sers encore du tien. À mon tour !",
        "Ton cadeau est prêt. Appelle-moi en arrivant.",
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Ah, te voilà. Assieds-toi sur la paille, c’est moelleux.",
        "Le vieux bœuf a vidé deux auges. Quelle santé !",
        "Tiens cette porte. La charnière a encore du jeu.",
        "Les bêtes sont couchées par cette chaleur. J’en ferais autant.",
        "Déjà mangé ? Je te donne une pomme de terre rôtie.",
        "J’ai tressé cette rêne. Touche, c’est souple.",
        "Je viens de le brosser. Écoute comme il ronronne.",
        "On a le temps. Parle doucement, je t’écoute.",
        "J’ai vérifié trois fois l’étable sous la pluie. Elle est étanche.",
        "Celui-là s’entête à se mettre tout au bord.",
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Tu m’apportes quelque chose ? Fallait pas !",
        "Laisse-moi m’essuyer les mains, elles sentent le foin.",
        "Eh, c’est du bon. Merci, merci.",
        "Je ne sais jamais quoi dire. Je suis content, voilà.",
        "Regarde, même la vache vient voir. Ha ha !",
        "Je l’accroche à l’étable, pour le voir tous les jours.",
        "Pour un simple gardien de bêtes, c’est beaucoup.",
        "Je le prends. La prochaine fois, pommes de terre à volonté !",
        "C’est du solide. J’aime bien.",
        "Merci. Assieds-toi un moment avant de repartir.",
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Ha ha ha ! C’est du beau, ça !",
        "Comment tu as su que j’en voulais ?",
        "J’en ai parlé en passant, et tu m’as pris au sérieux.",
        "J’arrive plus à refermer la bouche !",
        "Je pensais regarder au marché après la moisson.",
        "Une poignée de fourrage en plus pour fêter ça avec les bêtes !",
        "Ton amitié, c’est quelque chose.",
        "Il faut que je montre ça au vieux bœuf !",
        "Je n’ai pas les mots… C’est formidable !",
        "Cette envie que je gardais pour moi, tu l’as comblée. Merci.",
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est là. Prends-le en passant.",
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien. Prends ton temps en route.",
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Un peu de soleil. Ça fait du bien aux vieux os.",
        "Un tour de cour, c’est comme promener les bêtes. Ha.",
        "Le mouton se couche après manger. Lui, il sait vivre.",
        "Je tresse souvent mes rênes au frais près du bassin.",
        "On n’est pas pressés. Le travail avance bien.",
        "Une bonne pierre pour limer les sabots du vieux bœuf.",
        "En fauchant cette herbe, j’en ai pour des jours.",
        "Hé, tu sens ? Le vent sent le foin. Ça fait du bien.",
        "Le wagonnet ferraille, les bêtes s’y sont faites.",
        "Fatigué ? Viens te poser sur la meule de foin.",
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. Les bêtes sont à l’abri, je viens voir.",
        "Mon imper serre un peu. L’an dernier, pareil. Ça va.",
        "Il pleut juste assez. L’herbe va bien pousser.",
        "J’ai réparé le toit l’autre jour. Pas de fuite.",
        "Toi aussi sous la pluie ? Ha, on a du temps à perdre.",
        "Va doucement, le sol glisse. Ça fait mal, une chute.",
        "Ce bruit m’endort. Je ferai un somme en rentrant.",
        "Les bêtes mangent moins sous la pluie. Ça me repose.",
        "Je te ferai une pomme de terre rôtie, ça réchauffe.",
        "Les ronds dans la flaque… Ça apaise.",
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "Allez, mangez. Tout doux, y en a assez.",
          "Une poignée plus loin pour la têtue qui reste là-bas.",
          "Tu entends comme ça croque ? Ils se régalent.",
          "Un peu de sel dans la ration, ils aiment bien.",
          "Le repu revient se pousser devant. Quel gourmand.",
          "Tu en lances une poignée ? Tout doux, comme ça.",
          "À les voir manger, j’ai faim moi aussi. Ha ha.",
          "Doucement, chacun aura sa part.",
          "Après le repas, un peu de soleil cet après-midi.",
          "Pour lancer, prends le vent dans le dos.",
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je me disais… {item}, ce serait bien.",
        "Si tu passes par là, pense à {item}.",
        "{item}… Hé, rien que d’y penser, je ris.",
        "Les bêtes se régalent. Moi, j’attends {item}.",
        "{item}… Ah, ça fait du bien de le dire.",
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est dans la cabane près du champ.",
        "Ton cadeau est prêt. Viens aussi voir les pousses.",
        "À mon tour de t’offrir quelque chose. Ouvrons-le ensemble ?",
        "Je garde ton cadeau ici. Passe quand tu veux.",
        "J’ai mis longtemps à choisir. Viens voir.",
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà. Attention, cette rangée vient de lever.",
        "Cette feuille était roulée hier. Regarde, elle s’est ouverte.",
        "La rosée est encore là. Tu vas te mouiller les pieds.",
        "La troisième rangée reste basse. C’est peut-être la terre.",
        "Ces pousses jaunissent… Dis-moi, je regarderai après.",
        "Le soleil a redressé toutes les pousses aujourd’hui.",
        "Accroupis-toi ici. Tu verras les nouvelles racines.",
        "Les insectes ont dû passer la nuit. Les feuilles sont grignotées.",
        "Quarante-deux pousses ici. Il en manque trois.",
        "Le vent fait onduler le blé par vagues. Tu l’entends ?",
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Attends, j’ai les mains pleines de terre.",
        "Merci. Ça faisait longtemps qu’on ne m’avait rien offert.",
        "Je l’examinerai à la maison. J’ai peur de le salir.",
        "C’est beau. La couleur des fleurs qui viennent d’éclore.",
        "Merci. Les pousses se portent bien. Deux bonnes nouvelles.",
        "Tu as mis longtemps à le choisir, toi aussi ?",
        "Je vais le mettre à la fenêtre, pour le voir chaque jour.",
        "Je ne sais pas quoi dire… Merci.",
        "Je pensais passer la journée à regarder les pousses.",
        "Tu es venu me voir et ça me fait plaisir.",
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est lui… Je l’ai reconnu aussitôt.",
        "Je ne t’en avais parlé qu’une fois, au bord du champ.",
        "Laisse-moi bien le regarder… C’est vraiment lui.",
        "Je le voulais depuis si longtemps que je n’y croyais plus.",
        "Je… Les yeux me piquent un peu.",
        "Tu t’en souviens. Tu t’en souviens vraiment.",
        "Je le regarderai tous les jours, comme mes pousses.",
        "Merci. C’est le plus beau jour de la saison.",
        "Je comptais le chercher après la récolte.",
        "Mon cœur bat un peu vite quand je le tiens.",
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend dans la cabane.",
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien. Regarde-le à loisir chez toi.",
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Au bord du champ, je m’arrête… Encore un œil aux pousses.",
        "Écoute le blé. Les feuilles ne bruissent pas pareil.",
        "La terre est plus sombre près de l’enclos.",
        "Une coccinelle sur ma manche. Je l’ai laissée.",
        "Nuages fins. Le soleil n’abîmera pas les feuilles.",
        "La mousse près du bassin est belle. Je l’ai regardée.",
        "… Marche moins vite. Je pourrai suivre.",
        "Sous les feuilles de cet arbre, c’est un peu blanc.",
        "Que planter là-bas la saison prochaine…",
        "Tu aimes faire le tour, toi aussi ? C’est paisible.",
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut… Les pousses boiront toutes seules.",
        "Ma capuche est trop grande. Je ne vois plus le champ.",
        "Écoute… Ça ne sonne pas pareil sur la terre.",
        "Si ça forcit, les sillons bas se noieront. Je vais voir.",
        "Après la pluie, les pousses vont sortir. J’ai hâte.",
        "… Chaussures mouillées. Le champ aussi. Tant pis.",
        "Les vers sont sortis. Attention où tu marches.",
        "Cette bruine ameublit la terre. Les racines s’enfoncent.",
        "Sous l’auvent, j’ai vu la pluie faire briller les feuilles.",
        "Sous la pluie, le champ sent la terre retournée.",
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          "L’eau au pied, pas sur les feuilles.",
          "Verse doucement. La terre absorbe peu à peu.",
          "Celles-ci boivent vite. Leur terre sèche plus tôt.",
          "… Regarde. Les feuilles se redressent.",
          "Après ce sillon, l’arrosoir sera vide.",
          "Le matin, le soleil est doux. C’est mieux.",
          "L’eau s’infiltre sans bruit. Accroupis-toi pour entendre.",
          "Un peu plus à celle-ci. Elle fanait hier.",
          "Tu essaies ? Bec bas, à côté de la pousse.",
          "La terre fonce. Elle a assez bu.",
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "… Aujourd’hui, j’aimerais bien {item}.",
        "Au bord du champ, je pensais à {item}…",
        "Je mettrais {item} là, face aux pousses.",
        "Ris pas… {item}, j’y pense depuis des jours.",
        "De l’eau pour les pousses. Moi… {item}.",
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Modeste et pratique.",
        "Viens prendre ton cadeau avant qu’il s’abîme.",
        "Ton cadeau est près du panier de semences.",
        "À mon tour de t’offrir quelque chose. Tiens.",
        "Tout est prêt. Viens chercher ton cadeau.",
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà. Attention à ne pas écraser les graines.",
        "Le manche est lâche. Avec une ficelle, ça ira.",
        "Des graines dans le fossé. J’y ai passé la matinée.",
        "Un panier neuf ? Le vieux fera encore trois ans.",
        "Ta manche aurait besoin d’une couture.",
        "Graines de l’an dernier, gardées par mes soins. Mieux qu’au marché.",
        "Parle si tu veux. On peut aussi s’asseoir.",
        "Ne jette pas ce chiffon. Il essuiera la houe.",
        "Il va pleuvoir. Je rentre les sacs de graines.",
        "Garde le pain vapeur qui reste, j’en nourrirai les poules.",
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Quelle dépense… Bon, je le prends.",
        "Hum. Merci.",
        "C’est solide. Ça durera des années.",
        "Je vais m’en servir. Il ne prendra pas la poussière.",
        "Garde le papier. J’envelopperai mes graines dedans.",
        "Tu as fait des folies ? …Juste cette fois.",
        "C’est bien. Je le garde.",
        "Merci. Je n’ai pas la langue bien pendue.",
        "Mieux que celui que j’aurais choisi.",
        "Dans le panier, ça restera au sec.",
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Je l’ai vu plusieurs fois sans oser l’acheter.",
        "Comment tu as su ? Je l’ai juste marmonné.",
        "Hum… Bien. Merci.",
        "Je pensais économiser jusqu’à l’année prochaine.",
        "Combien ça coûte ? …Oublie.",
        "Tu as meilleure mémoire que moi.",
        "Je vais l’emmailloter dans un chiffon pour le protéger.",
        "Eh… Je suis vraiment heureux.",
        "Je n’ai plus à m’en soucier. Merci.",
        "Je m’en servirai toute ma vie.",
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai ton cadeau. Viens le chercher.",
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens. Ne l’égare pas.",
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je fais un tour. Des graines sont peut-être tombées.",
        "Cette brique calera mon panier à graines.",
        "Le fumier sec fait du bon engrais. On garde.",
        "Les algues du bassin iront au compost.",
        "Mmh. Beau temps. La terre sèche vite.",
        "Qui a jeté cette corde ? Elle sert encore. Je prends.",
        "Le gravier du wagonnet, parfait pour le chemin.",
        "Je vois où on pourrait ajouter un sillon.",
        "Ton lacet est défait. Noue-le, tu vas tomber.",
        "Beau soleil. Je ferai sécher les graines tout à l’heure.",
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Bonne pluie. Ça m’épargne de porter l’eau.",
        "Vieil imper taillé dans un sac. Ça tient.",
        "Les sacs de graines sont rentrés. Au sec.",
        "Les seaux sous l’auvent. De l’eau pour demain.",
        "Pas de champ sous la pluie. Je répare la houe.",
        "Ça a bien trempé. Les pousses ont de quoi boire.",
        "Évite la boue. Ça coûte de l’eau à laver.",
        "Ça tombe fort. Je vais vider le fossé.",
        "Pas d’imper ? Tiens, abrite-toi sous ce tissu.",
        "Terre meuble après la pluie. Moins d’effort.",
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          "L’eau au pied. Pas une goutte de perdue.",
          "Eau du puits. Gratuite, mais on l’économise.",
          "Mmh. Rangée arrosée. La suivante.",
          "Trop d’eau, ça pourrit. Trop peu, ça sert à rien.",
          "L’arrosoir fuyait. Un peu de cire, il sert encore.",
          "Pas là. Tu vas mouiller tes chaussures.",
          "Le soir. L’eau s’évapore moins.",
          "Celles-ci poussent bien. Ça valait le coup.",
          "De l’eau sur le chemin ? … Quel gâchis.",
          "Je finis ici. Puis une pause.",
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je voudrais {item}. Rien de plus.",
        "Hum. Je voudrais {item}. Trop cher pour moi.",
        "Si tu passes par là, rapporte-moi {item}.",
        "J’ai regardé {item} souvent. J’en rêve encore.",
        "Panier réparé. Mon prochain vœu : {item}.",
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "… Cadeau. Pour toi.",
        "Viens. Quelque chose.",
        "Cadeau, sous la lampe.",
        "… Prends.",
        "Je t’attends. Cadeau.",
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "… Oui.",
        "La lampe. Elle brûle.",
        "Déjà vérifié. Dedans.",
        "… Te voilà.",
        "De l’eau. On l’entend.",
        "La jugulaire. Serre bien.",
        "… La pierre craque.",
        "Assieds-toi.",
        "… Mèche changée.",
        "Toi. De la poussière sur la joue.",
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "… Pour moi ?",
        "… Oui. Merci.",
        "Je le prends.",
        "… Bien.",
        "Près de la lampe.",
        "… Très beau.",
        "Merci. … Vraiment.",
        "… Je le garde.",
        "Oui. Il me plaît.",
        "… Je te montrerai les cristaux.",
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "… !",
        "Celui-là. … C’est lui.",
        "… Tu te souviens.",
        "Je le voulais. Depuis longtemps.",
        "… Laisse-moi regarder.",
        "… Merci. Merci.",
        "Encore un peu. Sous la lampe.",
        "… Il me plaît. Beaucoup.",
        "Je… ne trouve pas les mots.",
        "… Je me souviendrai d’aujourd’hui.",
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "… Cadeau. Viens.",
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "… Oui. Tiens-le bien.",
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "… Dehors. Ça brille.",
        "Le vent. Plus chaud qu’au fond.",
        "… Le wagonnet roule.",
        "La mer. Comme dans la mine.",
        "Mouton. … Il me regarde.",
        "… Sortir. Marcher.",
        "Soleil. Yeux plissés.",
        "Le bassin. … Un reflet.",
        "Toi aussi. Tu marches.",
        "… Herbe. Douce.",
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "… La pluie.",
        "L’imper. Ça goutte.",
        "Entrée de la mine. Voir l’eau.",
        "… La pluie. Beau bruit.",
        "Ça glisse. Doucement.",
        "Lampe. À couvert.",
        "… L’eau. Vers le bas.",
        "Toi. Sans imper.",
        "Pluie. La mine, sèche.",
        "… Un pied dans l’eau.",
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "… {item}. Envie.",
        "Moi… Je veux {item}.",
        "{item}… Aujourd’hui. Envie.",
        "Sous la lampe… Mettre {item}.",
        "… Ça. {item}. Pour moi, d’accord ?",
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est sur la deuxième étagère. Prends-le en descendant.",
        "J’ai un cadeau pour toi. Passe me voir en remontant.",
        "Ton cadeau est prêt. Viens avant la fin du service.",
        "À mon tour. Je veux te le remettre moi-même.",
        "Ton cadeau est à la lampisterie. La porte est ouverte.",
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà en bas. Mets d’abord ton casque.",
        "La galerie trois prend l’eau. Je l’ai fermée. N’y va pas.",
        "Le plein d’huile est fait pour la journée.",
        "Tu as bien rangé l’outil la dernière fois. Très bien.",
        "J’ai resserré le septième tronçon de rail.",
        "Il vente à l’entrée. Viens parler dedans.",
        "Deux wagonnets de plus qu’hier. Bien.",
        "J’ai fini la ronde. Assieds-toi un instant.",
        "Tu dors bien ? Tu as les yeux cernés.",
        "Le verre de la lampe est fendu. Je le changerai après midi.",
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci. Je raccroche la lampe d’abord.",
        "Reçu. Le travail est soigné.",
        "Merci. Je le laisse en lieu sûr, à la lampisterie.",
        "Je ne m’y attendais pas… Merci.",
        "Ça va me servir. Merci.",
        "Il ne fallait pas tant dépenser. Il me plaît beaucoup.",
        "Merci. Je regarderai de près après le service.",
        "Bon choix. Tu as l’œil.",
        "Je le prends. La prochaine fois, je t’accompagne en bas.",
        "Merci. On pense rarement à moi.",
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est celui dont je parlais… Tu as retenu.",
        "Deux mois sans le trouver. Merci à toi.",
        "Un instant, je reprends mes esprits… Voilà.",
        "Je suis rarement aussi heureux qu’aujourd’hui.",
        "Comme je l’imaginais. Et bien fait.",
        "Tu l’as cherché exprès ? Tous mes remerciements.",
        "… Je croyais que personne ne s’en souviendrait.",
        "Ce soir, je commencerai par le ressortir pour le voir.",
        "Je le regarde sous la lampe… C’est bien lui.",
        "À vrai dire, j’ai envie de sourire.",
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est à la lampisterie. Prends-le avant de partir.",
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Le voilà. Tiens-le fermement.",
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends l’air. Il faut se faire à la lumière.",
        "Le wagonnet revient. Tous ses trajets sont à l’heure.",
        "Regarde où tu marches. La cour aussi a des trous.",
        "L’air de la mer est plus pur que celui de la mine.",
        "Une latte de l’enclos bouge. Je vais les prévenir.",
        "Je connais mal les métiers d’ici. J’aime les observer.",
        "Il y a de la lumière à l’Entrepôt. On fait les comptes.",
        "Même de jour, je garde ma lanterne. Ça me rassure.",
        "Tu te promènes ? D’accord. Évite l’entrée de la mine.",
        "La terre des champs est bien plus meuble qu’au fond.",
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. Je vais vérifier le fossé près de la mine.",
        "Mon imper de mineur est épais. L’eau ne passe pas.",
        "On ralentit le wagonnet quand les rails sont mouillés.",
        "Évite l’entrée. Les pierres se descellent sous la pluie.",
        "Ma lanterne est couverte. La pluie ne l’éteindra pas.",
        "Au fond, la pluie sonne sourd. Dehors, le son est net.",
        "Même peu d’eau peut cacher un trou. Passe à côté.",
        "Je reste près de la mine jusqu’à la fin de la pluie.",
        "Baisse ta visière. L’eau n’entrera pas dans ton col.",
        "Par ce temps, on descend à deux. Je viens.",
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je voudrais {item}. Rien ne presse.",
        "Je voulais te dire que je cherche {item}.",
        "{item} après le travail, ce serait parfait.",
        "Ça fait longtemps que je cherche {item}.",
        "Près de la lampe, j’ai fait place à {item}.",
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, c’est pour toi ! Encore mieux que ton dernier cadeau !",
        "J’ai choisi ton cadeau. Viens le prendre. Gare à toi s’il te déplaît !",
        "J’offre la première ! Tu essaieras de me battre la prochaine fois !",
        "Halte ! Tu n’as pas pris ton cadeau !",
        "Vite, ton cadeau est près des filets ! Les mouettes l’ont repéré !",
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Six filets aujourd’hui ! Combien de plus qu’hier, à ton avis ?",
        "On parie sur qui reconnaît ce poisson en premier ?",
        "Laisse, je le fais ! Ce filet est trop lourd pour toi.",
        "Le vieux de l’est m’a battue hier. J’ai pris ma revanche !",
        "Ça tangue ! Si tu tombes, je vais rire !",
        "Mes mains sont pleines de marques. Des médailles, ha ha !",
        "Pile à l’heure ! Aide-moi à tirer cette corde !",
        "Attends de voir ces poissons ! Ils sont gras aujourd’hui.",
        "Deux allers-retours à la nage ce matin. Tu ferais mieux ?",
        "Qui a mal amarré le bateau ? Ah, moi. Ha ha !",
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Avec plaisir ! Je le prends !",
        "Ha ha, tu sais choisir, dis donc !",
        "Merci ! Je te laisse gagner cette manche.",
        "Superbe ! Je vais le montrer aux filles.",
        "Tu me prends de court. Je ne sais plus quoi dire !",
        "Reçu ! La prochaine fois, je t’offre mieux.",
        "Tu as du goût, je l’admets.",
        "Merci ! J’ai les mains mouillées. Glisse-le dans ma poche.",
        "Je vais finir par rougir… Je plaisante !",
        "Bien, très bien ! Il me plaît !",
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est lui ! Où l’as-tu déniché ?",
        "Ha ha ! Tu l’as trouvé avant moi, j’ai perdu !",
        "Attends, il faut que je crie… Génial !",
        "Je l’ai cherché toute une saison ! Bravo !",
        "Victoire à toi ! Pour les cadeaux, tu me bats.",
        "Je ne pleure pas ! C’est le vent du large !",
        "Tu as retenu ce que je réclame à grands cris ?",
        "C’est ma tournée, et personne ne me la prendra !",
        "Je l’accroche à la proue pour que tout le quai le voie !",
        "Merci ! …Cette fois, tu m’as vraiment coupé le sifflet.",
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est ici, viens vite !",
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien ! S’il te plaît, dis-le haut et fort !",
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Un tour de cour, ça se joue à la course ! Prêt…",
        "Regarde-moi ces vagues ! Elles sont belles, hein ?",
        "Une mouette voulait mon biscuit. Je l’ai fait fuir !",
        "Le gros du bassin ? Je l’ai baptisé « Chef » !",
        "J’ai battu un mouton à la course ! Ha ha !",
        "Le soleil est pile comme il faut. Après, je me baigne !",
        "Tu traînes ou tu réfléchis ?",
        "Même avec un poisson sur le dos, je bats le wagonnet !",
        "J’ai la plus grosse voix ici. Tu veux vérifier ?",
        "Ça vient du large. Tu sens ce bon vent salé ?",
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "L’imper, c’est pour les froussards ! Bon, j’en ai un.",
        "Ça, de la pluie ? En mer, c’est autre chose !",
        "Une flaque ! Qui saute le plus loin ?",
        "Les poissons remontent. On relève les filets après !",
        "Écoute la mer ! On dirait qu’elle m’applaudit !",
        "J’ai vérifié les amarres. Pas un bateau n’a filé !",
        "T’es trempé ! On dirait que c’est toi qui étais en mer !",
        "Coincée à terre par la pluie ! Ça me démange !",
        "Deux fois, mon chapeau ! La prochaine, je plonge !",
        "Après la pluie, concours de coquillages ! Y en aura plein !",
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table ! Qui nage le plus vite ?",
          "Encore lui qui rafle tout ! Ha ha, tout moi !",
          "Lance loin ! Regarde, j’ai lancé plus loin que toi !",
          "Les traînards, venez pas vous plaindre si vous avez faim !",
          "Que de bouches ! Plus de remue-ménage qu’au quai !",
          "Tu lances ? On verra qui attire le plus de poissons !",
          "Mangez donc ! Il faut que mes poissons en imposent !",
          "Ha, en pleine figure ! Il a du tempérament, celui-là !",
          "Garde une poignée pour ceux qui sont dans le coin.",
          "Ils se battent pour manger ! Comme moi en compétition !",
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          "Ça a bougé ! … Ah, le vent. Ça compte pas !",
          "Je n’ai jamais perdu à la pêche. Pas aujourd’hui !",
          "Chut ! Un gros va passer, je le sens.",
          "Le vent couche le fil. Enfin un vrai défi !",
          "C’est pire que d’attendre quelqu’un. Allez, mords !",
          "Prends une canne ! Qui perd paie le dîner !",
          "Si ça mord pas, je reste encore une heure !",
          "Ça mord ! Surveille le seau ! Allez, vite !",
          "Appât tout neuf. Cette fois je gagne !",
          "Une vague aux pieds, ça réveille ! Même les poissons ?",
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je veux {item} ! Qui sera le plus rapide ?",
        "On parie ? Chrono pour dénicher {item} !",
        "{item} ! J’en veux ! Assez fort pour toi ?",
        "Filets relevés, {item}, et c’est la fête !",
        "Je pense à {item} depuis ce matin. Battue !",
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau t’attend. Je vais finir par l’offrir aux poissons.",
        "Viens prendre ton cadeau, ma rame plie sous le poids !",
        "Il est dans la cabine. Bien au sec, promis.",
        "Ne te cache pas. Ton cadeau ne mord pas !",
        "Hé, ton cadeau prend le soleil chez moi.",
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Ah, te voilà. Les poissons sont plus paresseux que moi.",
        "J’ai parié avec l’équipage que tu viendrais. J’ai gagné.",
        "Attention à la rame ! Ça va ? Je t’ai raté, tant mieux.",
        "Le vent a failli me pousser jusqu’à terre. Ha ha !",
        "Regarde cette voile. Trois jours de réparation. Elle est belle !",
        "Je te raconte une blague ? Ah, c’était celle d’hier.",
        "Ça mord ! …Ah. Des algues.",
        "Tu sais faire ce nœud ? Tends-moi les mains, on recommence.",
        "L’équipage m’a gardé une demi-galette ce matin. Sympa !",
        "J’ai bronzé, hein ? Toi aussi. On a la même couleur !",
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Je me suis levé du bon pied ce matin !",
        "Merci, merci. J’ai du mal quand on est gentil avec moi.",
        "Je pose la rame et je le prends à deux mains. C’est plus sincère.",
        "Pas mal. Mieux que la vieille botte que j’ai pêchée !",
        "Merci. Sans blague, cette fois. Vraiment.",
        "Je le mets dans la cabine pour le voir tous les jours.",
        "Hé, l’équipage ! Regardez ce que j’ai reçu !",
        "Ha ha, je croyais que tu venais m’emprunter de l’argent.",
        "Bon, je le garde. Merci beaucoup.",
        "Je te dois une soupe de poisson. C’est écrit !",
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est pas vrai ! C’est lui ? D’où ça sort ?",
        "Oh là là. Pour une fois, je ne sais rien dire.",
        "D’habitude, les mots me viennent plus vite que ça…",
        "J’en ai tant parlé que l’équipage en avait assez.",
        "Vite, montre-moi… C’est bien lui !",
        "Soupe de poisson offerte ce soir ! Pour tout le quai !",
        "Tu veux me faire pleurer ? Il y a déjà assez de vent ici.",
        "J’en fais mon porte-bonheur, sur la proue.",
        "Bon, une fois sans rire : merci.",
        "Je souris tant que j’en lâche ma rame !",
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est dans la cabine. Pense à le prendre.",
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien ! Ne le fais pas tomber à l’eau.",
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je me dégourdis les jambes. Je laisse ma rame souffler.",
        "Ce mouton a l’air aussi réveillé que mon équipier.",
        "Mer plate comme une galette. J’en croquerais bien.",
        "Le wagonnet tinte. Plus ponctuel que mes blagues !",
        "On a le pied plus sûr ici que sur un pont. Ha ha.",
        "Les poissons me regardent comme si je leur devais du fric.",
        "J’ai une nouvelle blague. Il me manque la chute.",
        "Passe devant, que je me perde pas encore en mer.",
        "Un peu de soleil. Ça me donnera du cœur à ravauder.",
        "Ces mouettes se chamaillent. J’interviens ? Je perdrais.",
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Les poissons dans l’eau, moi sous la pluie. Tous trempés.",
        "L’imper d’un équipier. Il sent le poisson salé.",
        "Pas de sortie. L’équipage joue aux cartes en bas.",
        "Capuche percée. Il bruine jusque dans mon cou.",
        "On dirait qu’on sème des haricots sur le pont.",
        "Des flaques ? J’ai assez marché dans l’eau. On contourne.",
        "J’ai doublé les nœuds aux amarres. Tout va bien.",
        "Mes blagues sous la pluie ? On n’entend même pas les rires.",
        "Sans parapluie ? Viens sous mon imper… Ça va être juste.",
        "Après la pluie, je sais où les coquillages abondent.",
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table, à table. En file et sans doubler.",
          "Le gros rafle encore tout. Au régime, mon pote.",
          "Une poignée et l’eau se met à bouillir. Ha ha.",
          "Ils ouvrent le bec comme moi à la cloche du dîner.",
          "Doucement. Une arête de travers et qui va t’aider ?",
          "J’ai goûté l’appât… Je rigole. J’ai pas goûté.",
          "Les timides restent au coin. Une poignée de plus là-bas.",
          "Mangez, grandissez, et ne m’oubliez pas plus tard.",
          "Tu les nourris ? Main bien haute, ils mordillent.",
          "Plus sages qu’en mer. Je les appelle et ils arrivent.",
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          "Ça plongeotte… Ah, c’est la houle.",
          "On pêche surtout la patience. Et parfois le dîner.",
          "Avec ce vent, c’est mon chapeau qui va mordre.",
          "Une botte la dernière fois. Aujourd’hui, je veux la paire.",
          "Chut, les poissons écoutent. Parle tout bas.",
          "Le fil est lancé. Aux poissons de s’impatienter.",
          "Assieds-toi sur ce rocher, loin des vagues.",
          "Canne d’un équipier. Si je fais chou blanc, c’est sa faute.",
          "En attendant que ça morde, tu veux une blague ?",
          "Si j’en prends un gros, je te donne la moitié de la soupe.",
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je crie {item} en dormant. Sans blague.",
        "Avec {item}, on tanguerait tant je rirais.",
        "L’équipage sait pour {item}. Et toi ?",
        "{item}… Mieux qu’une grosse prise !",
        "Sans rire, cette fois : je voudrais {item}.",
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est sur l’établi ! Prends-le !",
        "Viens, ton cadeau ! J’ai un lot à surveiller.",
        "Ton cadeau attend à deux pas. Viens le prendre.",
        "Ton cadeau : j’ai vérifié les dimensions, ça passe.",
        "Hé, ton cadeau ! Ne m’oblige pas à courir.",
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ? Je finis cette mesure… Vas-y.",
        "La machine deux coince encore. Je démonte, je remonte.",
        "Attends. Cette cote est fausse de deux divisions.",
        "Fais vite, j’ai trois pièces en cours.",
        "Qui a pris mon pied à coulisse ? Il manque !",
        "Cette dent est usée. À changer.",
        "J’ai failli me pincer. De justesse !",
        "Le déjeuner ? Après le travail.",
        "Regarde, cet écrou est mal serré.",
        "Pile à temps ! Tiens cette planche.",
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Très bien, merci !",
        "J’ai de l’huile sur les mains. Pose-le là.",
        "Pas mal. Ça va servir.",
        "Merci ! Je l’ouvre de suite, hein.",
        "C’est beau. Très bien. Merci.",
        "Comment tu as su qu’il me manquait ça ?",
        "Merci ! Je t’apprendrai à régler les engrenages.",
        "Reçu ! Ne reste pas planté là, aide-moi !",
        "Ah, un cadeau en plus. Quelle délicatesse !",
        "Dans la caisse à outils, il sera en sûreté.",
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est lui ! J’ai mesuré, c’est la bonne taille !",
        "Tu l’as retenu ? Je n’en ai parlé qu’une fois !",
        "Attends, je m’essuie les mains. Donne !",
        "Génial, je le voulais depuis longtemps !",
        "Je te croyais inattentif. Je me trompais.",
        "Pause de cinq minutes pour tout le monde !",
        "Merci, merci ! Tu m’épargnes le déplacement !",
        "Je ne sais plus quoi faire de mes mains, ha ha !",
        "Bon, tu m’épates, j’avoue.",
        "Je m’en sers dès ce soir !",
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt ! Viens le prendre !",
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Bien, au suivant !",
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Deux pas et je rentre. J’ai encore du boulot.",
        "La largeur ? Un mètre vingt, à vue de nez. À mesurer.",
        "Une roue de travers. Écoute le clac-clac du wagonnet.",
        "Le cadre de l’enclos est de travers. À redresser.",
        "Accélère ! Même une balade, ça se fait efficacement.",
        "Un peu de soleil. Puis je retrouve mes outils.",
        "Je vais voir la qualité du lot qui sort de l’Entrepôt.",
        "Quel vent au bord de l’eau ! Mon plan a failli s’envoler.",
        "La bordure est droite ? … À un cheveu près.",
        "Suis-moi au lieu de me regarder. On parle en marchant.",
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Ferme les fenêtres côté Préparation ! Bois au sec !",
        "J’ai retroussé mes manches. Trop longues, elles gênent.",
        "Toute cette eau ? Il faut élargir la rigole.",
        "Plan sous l’imper. Qu’il ose prendre l’eau !",
        "Tout traîne sous la pluie ! Je fais un tour, ça me calme.",
        "Évite la flaque, elle dépasse ton pied. J’ai mesuré.",
        "Ça tombe sec. Pas près de s’arrêter.",
        "Parle plus fort ! La pluie couvre tout !",
        "Pieds mouillés. Je change de chaussures et je m’y remets.",
        "Les machines, une couche d’huile en plus. C’est noté.",
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je vais droit au but : je veux {item} !",
        "Pour finir mon travail, il me faut {item} !",
        "J’ai mesuré. Il manque juste {item} !",
        "En marchant ! Je veux {item}. Tu as noté ?",
        "Avec {item}, je travaillerais plus vite !",
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Passe quand tu as le temps.",
        "Ton cadeau t’attend sur l’établi.",
        "Ton cadeau est prêt. Rien ne presse.",
        "Prends ton cadeau quand tu passeras.",
        "J’ai un cadeau pour toi. Je t’attends.",
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Assieds-toi, je termine ce coup de maillet.",
        "Deux petits coups et cette fente se ferme.",
        "On prend son temps à cette étape. Regarde bien.",
        "Le bois est un peu humide. Il doit sécher.",
        "Pour apprendre, tiens d’abord le maillet, la main souple.",
        "Pièce ratée. Ça arrive, je recommence.",
        "J’ai affûté la lame ce matin. Ça glisse mieux.",
        "Écoute ce son mat. La pièce n’y est pas encore.",
        "Ce tenon m’a pris trois essais. Le troisième est bon.",
        "Si tu es las, assieds-toi. J’ai du thé.",
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci. Je pose mon maillet.",
        "Le détail est fin. Du travail manuel, hein ?",
        "Merci. Je vais m’en servir souvent.",
        "Tu sais choisir avec soin. J’aime bien.",
        "Attends, j’enlève la sciure de mes mains.",
        "Merci. Je reçois peu de cadeaux, j’ai du mal à parler.",
        "Près de l’établi, je le verrai en levant les yeux.",
        "Hum. Du solide. Merci.",
        "Tu as fait le déplacement ? Repose-toi un instant.",
        "Je le prends. Je te fabriquerai quelque chose à mon tour.",
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est celui dont je parlais… Tu as retenu.",
        "Je l’ai voulu longtemps. …Merci.",
        "Un instant, laisse-moi bien le regarder.",
        "Quel beau travail. Je l’ai vu tout de suite.",
        "Je pensais devoir économiser seul.",
        "… Les mots me manquent un peu.",
        "Je laisse le travail de côté aujourd’hui.",
        "Où as-tu trouvé ça ? Quel travail ça a dû te demander.",
        "Je le garderai longtemps.",
        "Ça me réjouit plus qu’une belle pièce bien finie.",
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est sur l’établi. Viens le prendre.",
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien. Évite les chocs.",
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je laisse l’ouvrage un instant. Je vois plus clair après.",
        "Ces lattes sont bien espacées. Quelqu’un de patient.",
        "Roue de bois cerclée de fer. J’aimerais voir l’intérieur.",
        "Vent du large. Le bois va prendre l’humidité. À noter.",
        "Ne cours pas. La cour ne va pas s’en aller.",
        "Cette branche ferait un bon manche. Trop tôt pour la couper.",
        "Tu as le pas plus sûr qu’à ton arrivée.",
        "Cette charnière grince. Elle a juste besoin d’huile.",
        "Je compte mes pas en marchant. Ça m’apaise.",
        "L’enclos est rongé. Les moutons ont bon goût en bois.",
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Pluie. J’ai couvert le bois de la Préparation hier.",
        "L’imper raide s’assouplira, comme un maillet neuf.",
        "Écoute. La pluie sonne autrement sur bois et pierre.",
        "Par cette humidité, pas de rabot. Juste le travail fin.",
        "Tout doux. La mousse sur les dalles est glissante.",
        "L’eau va vers l’est. Le terrain est plus bas par là.",
        "Par cette pluie, on peut s’asseoir et reprendre au début.",
        "Le bas de l’imper est mouillé. Le feu le séchera.",
        "Tu as froid ? Viens un peu près de mon poêle.",
        "Le bois va gonfler. Après la pluie, attends pour coller.",
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Reprenons… Aujourd’hui, je voudrais {item}.",
        "Je veux voir de près comment on fait {item}.",
        "Un coup, une pause… Je pense à {item}.",
        "Rien ne presse. Si tu as le temps, {item}.",
        "Je voudrais {item}. Voilà, c’est tout.",
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est emballé. Bien propre, tu peux le prendre.",
        "J’ai un cadeau pour toi. Essuie-toi les mains en arrivant.",
        "Étagère du haut. Ton cadeau est à l’abri de la poussière.",
        "Ton cadeau est prêt. Passe le prendre.",
        "Il est sous la cloche. Soulève-la quand tu viens.",
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Reste là, loin du fourneau.",
        "Je viens de frotter. Regarde comme ça brille.",
        "Des matières propres aujourd’hui. C’est rare.",
        "Tu as de la poussière à la manche. Secoue-la dehors.",
        "Encore de la buée sur mes lunettes. Attends.",
        "Le mélange de ce matin était trouble. Je l’ai jeté.",
        "Oui. Quelque chose à dire ?",
        "Tu as lavé tes mains ? Alors viens voir.",
        "Tu vois comme c’est limpide ? J’en suis satisfaite.",
        "Il me faut un nouveau chiffon. Celui-ci ne blanchit plus.",
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Bien emballé. Merci.",
        "Hum. Il me plaît.",
        "Merci. Je le range dans l’armoire, à l’abri de la poussière.",
        "Un instant, j’enlève mes gants.",
        "C’est toi qui l’as choisi ? Bien vu.",
        "Merci. Je ne sais pas quoi dire de plus.",
        "Belle couleur. Très pure.",
        "Approche-le… Oui. Aucun défaut.",
        "…Oui, il me plaît beaucoup.",
        "Merci. Je te montrerai la sortie du four à ta prochaine visite.",
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est celui que je voulais depuis toujours…",
        "Pas le moindre défaut. Où l’as-tu trouvé ?",
        "Il faut d’abord que je m’essuie les mains.",
        "Je le mets dans le compartiment le plus propre.",
        "Tu te souviens que j’en ai parlé ?",
        "Il est limpide à la lumière. Comme je l’imaginais.",
        "Mes lunettes… Je vais regarder sans.",
        "J’ai souri ? C’est possible.",
        "Personne d’autre n’y touchera.",
        "Merci. Aujourd’hui, le fourneau reste éteint.",
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est rangé. Viens le prendre.",
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien. Garde-le sans poussière.",
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends l’air. J’ai astiqué la Fabrication ce matin.",
        "La cour… Assez propre. Sauf cette feuille.",
        "Le wagonnet fait de la poussière. Évite son sillage.",
        "Vent salé. Il faudra essuyer les lunettes.",
        "Les moutons… Mignons. Un peu sales.",
        "L’eau du bassin est claire. J’aime ce qui est clair.",
        "Boue sur tes chaussures. Ne passe pas par mon chemin.",
        "Un peu de soleil. Pour moi et mon chiffon.",
        "Mmh. Un tour et je rentre.",
        "Dalle bien plate. Un coup de chiffon et c’est un miroir.",
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. Plus de poussière dans l’air. Parfait.",
        "Imper neuf. Je l’ai essuyé hier soir.",
        "De la boue sur l’imper… Je l’essuierai en rentrant.",
        "Humidité. Un coup de chiffon de plus sur le fourneau.",
        "Évite les flaques. … Oui, toi.",
        "Eau de pluie assez propre. J’en prendrai pour laver.",
        "Lunettes pleines de gouttes. J’y vois flou.",
        "Mmh. Le bruit de la pluie est doux. Ça me va.",
        "Semelles pleines de boue. Un paillasson à l’atelier.",
        "Après la pluie, la cour sera propre. J’attends.",
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je veux {item}. Sans poussière.",
        "La case la plus propre attend {item}.",
        "{item}… À la lumière, quelle beauté.",
        "Fourneau propre, puis je veux {item}.",
        "Si tu as {item}, n’y laisse pas de traces.",
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt. Je l’ai choisi moi-même.",
        "Viens chercher ton cadeau. J’en ai vérifié la qualité.",
        "Ton cadeau est près du filtre. Passe le prendre.",
        "Tiens, ton cadeau. Du bon.",
        "J’en ai préparé un pour toi. Viens.",
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà. Regarde comment je règle la flamme.",
        "Ce liquide filtré te paraît clair ? Dis-moi.",
        "Cette cruche est meilleure qu’hier. Tu le vois ?",
        "Encore un trou dans mon gant. À repriser.",
        "Hier, un profane m’a dit que j’avais eu de la chance. Hum.",
        "Tu veux apprendre ? Regarde-moi faire trois fois d’abord.",
        "Un rien change la chaleur, et tout le goût change.",
        "J’y travaille depuis quinze jours. Ce n’est pas encore au point.",
        "Ta dernière question ? J’ai trouvé la réponse.",
        "Approche. Tu verras mieux la couleur.",
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Pas mal.",
        "Merci. Je le prends.",
        "Tu as l’œil de plus en plus sûr. Ha ha !",
        "J’enlève mes gants… Donne.",
        "C’est bien. J’examinerai la finition chez moi.",
        "Merci. Ça va me servir.",
        "Bien choisi. Du travail solide.",
        "Tu es venu exprès ? Je m’en souviendrai.",
        "Je vois bien que tu as mis du soin à le choisir.",
        "Merci. Je t’apprendrai du nouveau la prochaine fois.",
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est… Oui, c’est bien ça !",
        "Cette fois, tu as trouvé l’original !",
        "J’ai cherché partout. D’où vient-il ?",
        "Ha ha ! Très bien, merci !",
        "Fais voir… Hum. Une vraie belle pièce.",
        "Tu as retenu mes mots ? Belle attention.",
        "Je suis de bonne humeur. Je te montre un tour de plus.",
        "Le filtre attendra. Je veux voir ça d’abord.",
        "Je transmettrai cet objet.",
        "Merci. Je ne suis pas doué pour les discours.",
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt. Prends-le.",
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien. C’est du bon.",
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Mon filtre se repose. Moi aussi, je fais un tour.",
        "Les nuances de la mer, nettes comme un bon filtrat.",
        "Un coup d’œil au wagonnet et je connais le minerai.",
        "Claire, l’eau du bassin ? Elle peut mieux faire.",
        "Même en balade, on s’exerce. Repose l’œil, pas le nez.",
        "Les récoltes finiront toutes dans mon alambic.",
        "Tu regardes partout. Tu veux apprendre à voir comme moi ?",
        "Lumière idéale pour juger un liquide. Pas d’échantillon.",
        "J’aère mes doigts. Ils ont blanchi sous les gants.",
        "On me croit rivé à mon filtre. Hum, je marche aussi.",
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "L’eau de pluie paraît claire. Impuretés. N’en bois pas.",
        "J’ai choisi la toile de mon imper. Rien ne passe.",
        "Plus d’humidité, donc une flamme plus régulière.",
        "La boue se dépose, l’eau s’éclaircit. Même principe.",
        "Le bruit de la pluie. Enfin la paix pour réfléchir.",
        "Cette pluie est lente. Elle va durer.",
        "Gants mouillés, gants coincés. Donc je les laisse.",
        "Ça glisse. Suis mes pas, je choisis où je pose le pied.",
        "Ça sent la toile à filtre fraîchement lavée.",
        "Après la pluie, apporte un pot d’eau. Tu verras le dépôt.",
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je veux {item}. De l’authentique.",
        "Tu trouveras {item} ? Je te fais confiance.",
        "Le filtre se tait. Moi, je pense à {item}.",
        "Tu trouves {item}, je te montre un tour.",
        "Hum. Moi aussi, j’ai un souhait : {item}.",
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, ton cadeau ! Étagère trois, deuxième case.",
        "Ton cadeau t’attend. Je compte les jours.",
        "Viens prendre ton cadeau et signer… Je plaisante.",
        "Ton cadeau est à part, loin du stock.",
        "Viens chercher ton cadeau ! Sinon, je facture le stockage.",
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tu viens pour les caisses, ou pour moi ?",
        "Clic. Quarante-septième caisse. Je t’écoute.",
        "Deux chariots ce matin. J’ai compté toute la matinée.",
        "Trois caisses prétendument perdues. Une erreur de compte.",
        "Qu’est-ce que tu tiens ? C’est enregistré ?",
        "Le compteur est coincé. Une goutte d’huile et ça repart.",
        "Devine combien on a de caisses. Un thé si tu trouves.",
        "Cette tête-là… Tu as quelque chose à me demander ?",
        "Ne t’appuie pas sur la pile. Je viens de la ranger !",
        "Très occupée ? Ça va. Dis-moi.",
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Super, merci.",
        "Pas dans les comptes, hein ? Je le garde pour moi.",
        "Hé, tu sais faire plaisir !",
        "Merci ! Je compte… Un. Rien ne manque.",
        "Joli. Tu as du goût.",
        "Un cadeau sans prévenir ? Qu’est-ce que tu me demandes ?",
        "Reçu, merci. Direct dans mon tiroir.",
        "Tu as choisi mieux que moi, dis donc.",
        "Merci ! La prochaine fois, tu passes devant tout le monde.",
        "Ah, ça me plaît.",
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Attends, celui dont je t’ai parlé ?",
        "Comment tu as su ? Je n’en ai parlé à personne en détail !",
        "Ha ! Pour une fois, je n’avais rien calculé.",
        "J’en ai oublié mon compteur…",
        "J’ai fouillé tout l’entrepôt pour le trouver !",
        "Merci, merci ! Je peux compter un chariot de plus aujourd’hui.",
        "Je le note dans mes comptes. Une grosse dette de gratitude.",
        "D’habitude je réponds du tac au tac. Là, plus rien.",
        "Avec ton œil, tu devrais m’aider à choisir mes stocks.",
        "À la place la plus en vue. Je le regarderai tous les jours.",
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai ton cadeau ici. Viens le prendre.",
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Sortie de stock confirmée !",
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Clic ! Douzième mouton dans la cour. Comme ça, en passant.",
        "Même en balade, j’ai mon compteur. Ça occupe les mains.",
        "Combien de trajets aujourd’hui ? Je sais. Devine !",
        "La récolte ira chez moi. Je tiens à faire connaissance.",
        "J’ai compté tes pas. Tu veux le total ?",
        "Combien de poissons ? Zut, ils bougent trop !",
        "Le soleil, c’est ma pause. Me pique pas la place !",
        "J’ai recompté trois fois. Cinq personnes sur le bateau.",
        "Qui a empilé ça devant l’Entrepôt ? C’est de travers !",
        "Une ligne de compte me revient. Hop, je la note de tête.",
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. Je vais voir si le toit de l’Entrepôt fuit.",
        "Mon compteur est au sec. Mouillé, il ne ferait plus clic.",
        "Clic ! Cinquième flaque. On est servis aujourd’hui.",
        "Peu de livraisons sous la pluie. J’en profite pour sortir.",
        "Éclabousse pas dans l’Entrepôt ou je te retrouve.",
        "Trop de gouttes pour les compter. Je déclare forfait !",
        "Caisses surélevées. Même si l’eau rentre, ça ira.",
        "Mon imper trop grand gonfle comme une caisse.",
        "Moins de clients. C’est là que mes comptes sont nets.",
        "Après la pluie, tu m’aides avec les caisses ? Promis ?",
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Clic ! Un seul vœu sur ma liste : {item}.",
        "J’ai fouillé le stock. Tu as {item} ?",
        "J’ai compté. Il manque juste {item} !",
        "Je veux {item}. Je mets ça sur ton compte ?",
        "Ris pas. J’ai recompté : je veux {item}.",
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Alors… Ton cadeau est i-ici.",
        "Je t’ai préparé un cadeau… Si tu as le temps.",
        "Troisième rangée à l’est. Je… Je t’y emmène.",
        "J’ai un cadeau… Pour toi.",
        "Ton ca-cadeau est prêt. Viens le prendre.",
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Ah… Bonjour. Tu-tu cherches quelque chose ?",
        "Alors… La cinquième rangée a bougé. Je l’ai remise.",
        "Hum… Toutes les caisses sont à leur place.",
        "Tu cherches quoi ? Je sais où c’est.",
        "Bon… Bonjour.",
        "Cette caisse vient d’arriver… Je cherche sa place.",
        "Je-je comptais. Je n’étais pas dans la lune.",
        "Tu peux parler normalement. Je-je t’entends.",
        "Les caisses de l’ouest ont bougé… sans qu’on me prévienne.",
        "Il… Il fait beau aujourd’hui, hein ?",
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "P-pour moi ? …Merci.",
        "Ah… Je-je ne sais pas quoi dire.",
        "Hum… Merci à toi.",
        "Je… Je vais le mettre dans mon compartiment.",
        "C’est… très joli.",
        "Merci… J-je n’ai pas l’habitude.",
        "Je-je peux l’ouvrir maintenant ?",
        "Oui. Je… Je le poserai bien droit.",
        "Tu… l’as choisi exprès pour moi ?",
        "Mer-merci… J’ai rougi ?",
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est… C’est celui que je voulais ?",
        "Tu… Tu t’en souviens ? Je ne l’ai dit qu’une fois…",
        "Je… Merci, merci beaucoup !",
        "Ah… Mes mains tremblent.",
        "Je le voulais tant, mais je n’osais pas le dire…",
        "Je le mets tout au fond. Personne ne le trouvera.",
        "Je… Je vais pleurer. Ce n’est pas de la tristesse.",
        "Comment tu as su… J-je ne trouve plus mes mots.",
        "Merci. C’est mon… Mon meilleur cadeau de l’année.",
        "Je peux le serrer ? …Je parle du cadeau.",
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton ca-cadeau est ici…",
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu… Tu l’as bien ? Tant mieux.",
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Ah… Bonjour. Je… je prends l’air.",
        "Les caisses là-bas… Même d’ici, elles sont bien rangées.",
        "Le… le mouton approche. Ça ne mord pas, hein ?",
        "La cour est grande… Plus que l’Entrepôt. Ça change.",
        "Ce bruit… On entend le wagonnet de l’Entrepôt aussi.",
        "La mer… Si vaste. Ce qui ne se compte pas m’inquiète.",
        "Toi aussi tu te promènes ? Alors… on marche ensemble ?",
        "Cette pierre… Quelqu’un l’a déplacée tout à l’heure.",
        "Ça… ça tape. Je vais rester à l’ombre de l’arbre.",
        "Près du bassin, c’est calme… J’aime bien le calme.",
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il… il pleut. Les caisses sont dedans. Tout va bien.",
        "L’imper… Un peu grand. Les manches glissent.",
        "La pluie… Quel bruit. Tu arrives à m’entendre ?",
        "J’ai… j’ai rentré les caisses du seuil. Elles sont sèches.",
        "Les flaques… J’évite. Les souliers mouillés font du bruit.",
        "Peu de monde sous la pluie… J’aime assez, en fait.",
        "Pas d’imper… Tu-tu veux que je t’en apporte un ?",
        "Une fuite au toit de l’Entrepôt… Je l’ai notée.",
        "La pluie sur l’imper… Comme si on frappait tout bas.",
        "Je… je vais rester sous l’auvent jusqu’à l’éclaircie.",
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Euh… Je-je voudrais {item}.",
        "Je… Je voudrais {item}. Depuis longtemps.",
        "{item}… Dans la case du fond, si j’en ai.",
        "Ne-ne te presse pas… {item}, si tu en as.",
        "Tout bas : {item}. Tu… tu as entendu ?",
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt ! Devine ce que c’est !",
        "Viens vite ! Je veux voir ta tête quand tu l’ouvriras.",
        "Troisième étagère ! Ne touche pas aux fioles à côté.",
        "Ton cadeau est noté dans mon carnet. À récupérer.",
        "Ton cadeau est ici ! Tu me diras s’il te plaît !",
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Regarde, le liquide a changé de couleur !",
        "Pourquoi les vers sortent-ils après la pluie ? J’y pense depuis ce matin.",
        "Attends, je prends une note… Voilà, vas-y.",
        "Le troisième groupe a encore échoué. C’est fascinant !",
        "D’où vient cette odeur ? Une nouvelle culture ?",
        "Chut, ne touche pas à cette fiole. Ça décante.",
        "J’ai rêvé d’une expérience. Au réveil, j’ai tout noté !",
        "Tu dirais que c’est bleu ou violet ?",
        "Mon carnet est plein. Il m’en faut un autre !",
        "Vu quelque chose d’étrange récemment ? Raconte !",
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? C’est quoi, c’est quoi ?",
        "Waouh ! Tu sais comment c’est fait ?",
        "Merci ! Je peux le noter ? Juste une ligne !",
        "C’est beau ! Comment a-t-on obtenu cette couleur ?",
        "Qu’est-ce qui t’a donné l’idée de m’offrir ça ?",
        "Merci ! Je le mets à côté de mon carnet.",
        "Je peux le sentir ? Hum… Ça sent bon, merci !",
        "Il faut faire de la place. J’ai des fioles partout !",
        "Je suis si contente ! Tu reviendras, dis ?",
        "Merci ! Je vais voir ce que ça donne au soleil.",
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Ah ! C’est lui ! Où l’as-tu trouvé ?",
        "Je l’ai dessiné dans mon carnet ! Regarde cette page !",
        "Attends, je me calme… Impossible !",
        "Comment tu sais que je le voulais ? Je l’ai dit ?",
        "Génial ! Il faut que je le note tout de suite !",
        "Je vais le mettre en plein milieu de mon établi !",
        "Ça fait si longtemps que je le cherche ! Si longtemps !",
        "Merci ! Je laisse toutes mes expériences de côté aujourd’hui !",
        "Mon cœur bat vite… Est-ce que je note ça aussi ?",
        "Tu as lu mon carnet en cachette ? Non ? Alors bravo !",
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est ici ! Viens vite !",
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? Alors, il te plaît ?",
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même en balade, j’observe ! Quel fardeau, cette fourmi !",
        "Ces ronds dans le bassin, c’est le vent ou les poissons ?",
        "J’ai pris des feuilles ! Je les mets dans mon carnet.",
        "Les moutons broutent tous dans le même sens. Pourquoi ?",
        "Et si ces pierres du wagonnet cachaient une découverte ?",
        "La mer passe du bleu au vert ! Il faut que je note ça !",
        "Fleur inconnue ! Ah si… C’est juste l’angle qui change.",
        "Ton ombre est bien plus courte que ce matin !",
        "Sept bruits dans la cour, au moins ! Je les ai comptés.",
        "Ne bouge pas ! Insecte inconnu sur ton épaule !",
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! Les vers sortent. Je vais les compter !",
        "Les ronds des gouttes s’emboîtent. Que c’est joli !",
        "Carnet sous l’imper ! Mais je veux noter ça maintenant !",
        "Quel goût, l’eau de pluie ? Mmh, aucun. Je note !",
        "Pourquoi les gouttes sur les feuilles sont rondes ?",
        "Il fait chaud sous l’imper ! Mon carnet reste sec, au moins.",
        "Les escargots sortent ! Où vont-ils sous la pluie ?",
        "J’ai pris un flacon de pluie. J’examinerai le contenu !",
        "Entre l’éclair et le tonnerre, combien de secondes ?",
        "Un arc-en-ciel après ? Je voudrais mesurer sa largeur !",
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je veux étudier {item} ! Dès aujourd’hui !",
        "J’ai dessiné {item}, jamais vu en vrai !",
        "{item}… Ça fait quoi, au toucher ?",
        "Hypothèse : {item}, et paillasse parfaite !",
        "Attends, j’y pense : je veux {item} !",
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Oh, ton cadeau. Prends-le à côté de mes notes.",
        "Ton cadeau est prêt… Je me suis trompé de jour ?",
        "J’ai vérifié. C’est bien ton cadeau.",
        "Ton cadeau… Où est-il ? Ah, le voici. Prends-le.",
        "J’ai préparé ton cadeau. Viens le chercher.",
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Oh, te voilà. Désolé, j’étais en pleine réflexion.",
        "Une coïncidence ? Pourquoi trois fois de suite, alors ?",
        "Un instant, ce chiffre est faux.",
        "Sous la loupe, les nervures se divisent. Regarde.",
        "J’ai réfuté ma conclusion d’hier. Heureusement.",
        "Qu’as-tu dit ? …J’avais encore la tête ailleurs.",
        "Trois jours que j’y pense. Je ne comprends toujours pas.",
        "Tu as des preuves ? Aucune ? Il faut revérifier.",
        "J’ai rempli mon carnet et il reste la moitié des questions.",
        "Assieds-toi. Il y a une chaise là-bas.",
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? …Merci.",
        "Je n’avais presque rien remarqué. Merci à toi.",
        "Fais voir… Hum, c’est bien.",
        "Merci. Il faut que je pose mes notes.",
        "Pourquoi ce cadeau ? Laisse, je ne demande plus. Merci.",
        "Les détails sont fins. Je vais prendre ma loupe.",
        "Merci. Je réfléchissais, excuse-moi.",
        "Reçu. Je crois que je suis content.",
        "Ça va me servir. Merci.",
        "Tu te souviens de moi ? Je veux dire, merci d’y avoir pensé.",
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est… celui dont je parlais ?",
        "Attends, je vérifie. Oui, c’est bien lui.",
        "Hé, hé hé… Désolé, j’ai ri.",
        "Je pensais le chercher après mes travaux.",
        "Comment as-tu su ? Je l’avais seulement noté.",
        "Il me faut un instant pour mettre de l’ordre dans mes idées.",
        "J’ai si longtemps attendu ça. Merci.",
        "Je laisse les questions du jour de côté.",
        "Comment te remercier ? Les mots m’échappent.",
        "Merci. Je vais le garder longtemps.",
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est près de mes notes. Viens le prendre.",
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ? …Parfait.",
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Mmh… Je marche et je réfléchis. Je réfléchis surtout.",
        "Le mouton s’arrête au même endroit. Coïncidence ? À voir.",
        "Le temps entre les vagues… Pardon, je compte encore.",
        "Le nuage ? On dirait une question sans réponse.",
        "Les traces du wagonnet ont creusé. Je vais mesurer.",
        "Degrés d’écart au bassin, matin et soir ? À vérifier.",
        "Ça fait longtemps que je suis là ? … Ah oui, quand même.",
        "Feuilles opposées, je dirais. Je regarde encore.",
        "Marcher aide à réfléchir. Ça, au moins, je l’ai vérifié.",
        "Toi à gauche, moi à droite… Ça n’a pas d’importance.",
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "De la pluie… Ah oui. Je ne l’avais pas remarquée.",
        "On m’a rappelé de prendre mon imper. Heureusement.",
        "Chaque goutte sonne autrement. Cause à vérifier.",
        "Carnet à l’abri. Pour l’instant, je note de tête.",
        "La forme des flaques montre que la cour n’est pas plane.",
        "Pluie jusqu’au soir ? Sur quelle base ? Ah, les nuages.",
        "La pluie brouille ma loupe. Difficile d’y voir clair.",
        "Je suis dans une flaque ? Ah, voilà pourquoi j’ai froid.",
        "La pluie aide à se concentrer. Chez moi, en tout cas.",
        "Après la pluie, je veux voir ce qui sort de terre.",
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je veux {item}. Conclusion vérifiée.",
        "Hum… Je pense surtout à {item}, là.",
        "J’ai noté {item}, avec trois points d’interro.",
        "Avec {item}, je vérifierais. Enfin, je crois.",
        "Heu… J’avoue, je songe à {item} aujourd’hui.",
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, tu vas trop loin ! Ton nom est sur ce cadeau.",
        "Le paquet au cordon bleu attend depuis des heures. Viens le prendre !",
        "Tu as les mains libres ? Je lâche ton cadeau quand tu l’as bien pris.",
        "J’ai retenu ta couleur préférée. Ouvre ton cadeau et tu verras.",
        "Ton cadeau est ici. Je m’occupe des clients après.",
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Je te reconnais à tes pas. Tu frottes toujours le seuil deux fois.",
        "Tends les mains. Tu as oublié le nœud ? Je te remontre.",
        "Étiquette bleue à l’extérieur, c’est plus facile à repérer. J’ai tourné la tienne.",
        "Assieds-toi. Rien qu’à te voir debout, j’ai mal aux jambes.",
        "Tu as écrit si petit ! Heureusement, je reconnais ta main.",
        "Tes semelles sont trempées. Essuie-les pour éviter de tomber.",
        "Attends, le coin du paquet pique. Je le replie… Tiens.",
        "Je n’ai pas lu la lettre. J’ai juste pressé le sceau qui se décollait.",
        "J’ai testé ton nœud. Il tient bien. Je ne le dirai qu’une fois.",
        "Déjà de retour ? J’ai versé le thé pour qu’il refroidisse.",
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Destinataire : Célie ? Ah, moi. Je lisais machinalement. Merci.",
        "J’ai cru que c’était un envoi. Attends que je le prenne bien.",
        "Tout le monde y toucherait sur le comptoir. Donne-le-moi.",
        "Bien, je l’ai. Pars moins vite, je n’ai pas dit merci !",
        "Tu as fait tout ce détour pour moi ? Viens boire un verre d’eau.",
        "Tu as pas mal de goût. Bon, beaucoup. Je l’emporte chez moi.",
        "Qui te dit que ça me déplaît ? La table est encore humide !",
        "C’est toi qui l’as choisi ? Il a plus d’allure que mes colis.",
        "Pourquoi le tiroir ? J’y garde mes affaires personnelles.",
        "Je l’ai bien pris. Pourquoi tu ris ? Bon, je suis contente aussi.",
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est lui ! …Si fort que ça ? Ça fait des jours que je le cherche !",
        "J’ai juste marmonné ça derrière le comptoir. Tu as retenu ?",
        "Donne-le-moi, ne le tiens pas si haut ! Il est pour moi !",
        "Le tiroir était prêt. Tu as deviné, je l’attendais depuis longtemps.",
        "Je voulais rester calme. Regarde, j’ai retourné mon étiquette.",
        "Ça me plaît ? Regarde-moi. Je ne souris pas assez fort ?",
        "Où l’as-tu trouvé ? Tu as fait bonne route ? Viens tout me raconter.",
        "Je range mon souhait. J’écrirai ton nom au dos de la fiche.",
        "Je ne l’échangerais pour rien. Tu l’as choisi pour moi.",
        "Oui, celui que je voulais le plus. Merci. Je peux le redire.",
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ce paquet est pour toi. Emporte-le, je pourrai arrêter d’y penser.",
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tire sur le bout de ficelle. Dis-moi plus tard s’il te plaît.",
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Un peu de soleil… J’ai déjà ficelé tous les colis.",
        "Quel nœud affreux à l’enclos. J’ai dû le refaire.",
        "La bâche du wagonnet baille… Bon, je vais la remettre.",
        "Ton col est retourné par le vent. Bouge pas, j’arrange ça.",
        "Pourquoi tu me suis ? … Bon, d’accord, viens.",
        "Ça sent les fleurs jusqu’au comptoir. De quel jardin ?",
        "Le meilleur siège est au bassin. Tu le sais quand même ?",
        "Moi, t’attendre ? J’étais juste de passage.",
        "Un bonbon dans ma poche. Un seul… Bon, prends-le.",
        "Étiquettes de travers sur les caisses. Ça me gêne.",
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "J’ai bâché la marchandise. Inutile de t’en faire.",
        "Ma capuche de travers ? Tu pouvais le dire plus tôt.",
        "Encore sans imper ? Allez, serre-toi contre moi.",
        "La pluie retarde les colis. Que dire aux clients ?",
        "Toutes ces flaques… Mets tes pieds où je mets les miens.",
        "La pluie sur les colis… Ça me serre le cœur.",
        "Double nœud à ma capuche, ça tiendra. Et la tienne ?",
        "La pluie, joli son… J’ai pas dit que je voulais rester.",
        "Change tes chaussures. Je veux pas que tu prennes froid.",
        "Un thé au comptoir après ? Comme ça, en passant.",
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je pense pas à {item}… Bon, un peu.",
        "Sur ma liste : {item}. Chut, pas tout haut !",
        "Dans mon tiroir, j’ai fait place à {item}.",
        "Avec {item}, je soignerais mes nœuds.",
        "Ce que je veux ? {item}. Je répéterai pas.",
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Viens me voir avant de partir. Je t’ai promis un cadeau.",
        "Ton cadeau est scellé et porte ton nom.",
        "Ton cadeau est sous le comptoir. Je veux te le remettre.",
        "Tu m’as offert un cadeau. J’ai pensé au tien depuis.",
        "Ton cadeau est prêt. Tu peux venir quand tu veux.",
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà. Assieds-toi, j’ai gardé ta chaise.",
        "Prends ton temps. Je laisse le registre ouvert.",
        "Une dame a parlé une demi-heure pour commander un sachet de sel.",
        "Il va pleuvoir. Je vais resserrer les sangles de la bâche.",
        "Ce bon a pris l’eau. Je vais le vérifier avec le client.",
        "L’envoi d’hier est arrivé à temps. Je suis rassuré.",
        "Oui, continue, je t’écoute.",
        "Un enfant attendait son paquet. Je lui ai tenu compagnie.",
        "Tu parles peu aujourd’hui. Une longue journée ?",
        "La cire à cacheter est finie. J’en rachèterai cet après-midi.",
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Merci. Je pose mon registre.",
        "Je croyais que tu venais commander. Merci à toi.",
        "Bien. Je le prends.",
        "Merci. À la maison, je le poserai près de la fenêtre.",
        "Tu l’as emballé avec soin. Je ferai attention en l’ouvrant.",
        "Merci d’être venu. Assieds-toi avant de repartir.",
        "Merci. Je risque de sourire toute la soirée.",
        "C’est beau. Merci.",
        "C’est toi qui l’as choisi ? Il me plaît beaucoup.",
        "Merci. Je me souviendrai de qui il vient.",
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est… Comment as-tu…",
        "J’allais dire quelque chose, mais quoi ?",
        "C’est lui. Je l’ai attendu longtemps.",
        "Excuse-moi… Je ne trouve plus mes mots.",
        "J’en ai parlé une fois. Tu as retenu.",
        "Enfant, j’attendais des choses qui ne venaient pas. Cette fois, oui.",
        "Merci. Je… Merci.",
        "Laisse-moi le regarder, juste un instant.",
        "Il faut que je m’assoie. Toi aussi, assieds-toi.",
        "Je prendrai plus de temps sur les commandes aujourd’hui.",
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est scellé. J’attends que tu le prennes.",
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Il est dans tes mains… Tant mieux.",
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Mes commandes sont au comptoir. Les mains libres !",
        "On n’est pas pressés. Prends le temps de me raconter.",
        "Le wagonnet me rappelle quel lot doit partir.",
        "Un bateau au large. Il rentre sans doute de livraison.",
        "Un mouton bêlait. Je l’ai laissé finir avant de partir.",
        "C’est le chemin que les chariots prennent le plus.",
        "Beau temps. Les marchandises se passent de bâche.",
        "Tu as beaucoup à faire ? Garde un peu de temps pour toi.",
        "Des caisses sortent de l’Entrepôt. Après-midi chargé.",
        "Au calme près du bassin, on peut finir une pensée.",
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. J’ai tiré deux fois sur la bâche avant de sortir.",
        "Ton imper baille au col. Laisse-moi le boutonner.",
        "Je préviendrai les clients des retards dus à la pluie.",
        "Rien ne presse. Allons doucement, je t’accompagne.",
        "Les roues éclaboussent. Mets-toi un peu en retrait.",
        "La pluie couvre ta voix. Répète, s’il te plaît.",
        "La pluie est régulière. Sûrement jusqu’au soir.",
        "Peu de commandes. Je vais refaire les cachets de cire.",
        "Chaussures mouillées ? Chiffon sec derrière le comptoir.",
        "La cour est calme sous la pluie. J’aime bien t’écouter ici.",
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je tenais à le dire : je voudrais {item}.",
        "À l’occasion, j’aimerais bien {item}.",
        "Ça fait un moment que j’attends {item}.",
        "… {item}. Pardon, je pensais tout haut.",
        "Avec {item}, ce serait une belle journée.",
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau ! C’est gratuit, prends-le !",
        "Je te garde un cadeau. Pas de façons.",
        "Ton cadeau est en haut de l’étal. Cette case est privée.",
        "Viens, ton cadeau ! Cette fois, j’en suis de ma poche !",
        "De retour du nord avec ton cadeau. Viens vite !",
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Qu’est-ce qui t’intéresse ? Chez moi, les prix sont francs.",
        "Celui-ci au prix coûtant. Motus !",
        "On a voulu me faire passer du cuivre pour de l’argent. Tu parles !",
        "Trois jours de route, et mes semelles sont déjà usées.",
        "Je connais ce regard. Qu’est-ce qui te plaît ?",
        "Beaucoup de pluie au nord. Les prix ont monté.",
        "Marchander ? Très bien, propose un prix !",
        "Assieds-toi. Je fais justement une halte.",
        "Touche ce tissu. C’est du bon, je te le garantis.",
        "J’ai ouvert tôt. Déjà trois ventes !",
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Je dois rendre la monnaie ?",
        "Merci ! Tu es du genre franc, ça me plaît.",
        "Du beau ! Ça, je le garde loin de l’étal.",
        "Hé, mieux que ce que j’ai à vendre !",
        "Je le prends ! La prochaine fois, j’arrondis ton prix.",
        "Merci ! Il me manquait ça. Comment tu savais ?",
        "Ha ha, un cadeau ? Il faut que je vérifie s’il est vrai !",
        "Celui-là, je le garde pour moi.",
        "Merci, cette étape valait le détour.",
        "Tu as l’œil. Viens m’aider à me fournir un jour !",
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est lui ! Dans quelle boutique l’as-tu déniché ?",
        "J’ai fait trois bourgs sans mettre la main dessus !",
        "Tu as plus de nez qu’une marchande qui passe sa vie sur les routes !",
        "Attends, fais voir… Authentique ! C’est bien lui !",
        "Je le garde à n’importe quel prix !",
        "Ha ha ha ! Je ferme boutique pour la journée !",
        "Je… Tu m’as vraiment cloué le bec.",
        "Tu as retenu ça ? Je l’avais presque oublié moi-même !",
        "Bon, tu es des miens maintenant.",
        "Merci ! Je vais l’emballer pour le protéger en route.",
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est ici. Prends-le !",
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien ! C’est cadeau !",
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "L’étal est bien entouré. Je fais le tour des prix.",
        "Ces produits se vendraient à bon prix en ville.",
        "La laine est belle cette année. Ça saute aux yeux.",
        "Ce bateau du large, je vais voir ce qu’il transporte.",
        "Le chargement du wagonnet vaut le double au nord. Juré.",
        "Traîne pas derrière moi. Tu veux acheter quoi ?",
        "J’ai vu du pays. Des cours pareilles, j’en connais peu.",
        "On a voulu me faire baisser le prix. Ha, peine perdue !",
        "Retour par l’est. Il paraît qu’il manque du bon tissu.",
        "Un peu de soleil, et ma marchandise aura plus d’éclat.",
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut. J’ai bâché l’étal. Rien ne manque.",
        "Peu d’affaires sous la pluie. Je repose mes jambes.",
        "Imper troqué au sud. Pas une goutte ne passe. Du bon !",
        "Routes trempées. Je décale mon départ de deux jours.",
        "Pas d’imper ? J’en ai un à bon prix… Je plaisante.",
        "La pluie fera monter certains prix. J’ai l’œil.",
        "Évite les flaques. On va moins loin les pieds trempés.",
        "Sous la pluie, seuls les vrais clients viennent. Prix juste.",
        "J’ai fait plus de route sous la pluie qu’au soleil.",
        "À l’éclaircie, je sors les nouveautés. Tu choisis d’abord.",
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          "Venez voir ! Les bons produits partent vite !",
          "Ne faites pas que regarder ! Touchez, vous verrez !",
          "Hé, là-bas ! Oui, vous ! Venez donc voir !",
          "Prix affichés ! Le même prix juste pour tout le monde !",
          "Pour attirer le client, voix claire et œil vif !",
          "Qui jette trois regards par ici finit par s’approcher !",
          "Tu m’aides à héler ? Je te file dix pour cent ! Ha ha !",
          "Arrivage du nord ! C’est tout ce que j’en ai rapporté !",
          "Bras fatigué ou pas, il faut faire vivre l’étal !",
          "Approchez, même sans acheter ! Venez jeter un œil !",
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je vais faire court : je veux {item} !",
        "Trois bourgs, rien. Tu as {item} ?",
        "{item} ? J’ai eu le coup de foudre !",
        "Sans détour : tu as {item} ? J’en veux.",
        "Au retour, je veux emporter {item}.",
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est pesé. Le compte est bon. Viens.",
        "Un cadeau pour toi. Gratuit et sans marchandage.",
        "Il est dans la caisse, sous ma balance.",
        "Prends-le vite, avant que je décide de le garder.",
        "Il est prêt. Prends-le quand tu passes.",
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà. Ma balance brille, je viens de la nettoyer.",
        "Beau temps. Les affaires… Moyennes. Ha !",
        "Tu t’es déjà pesé sur mon étal ? Je plaisante.",
        "Il a plu en chemin. Ma balance et moi sous un arbre.",
        "Cet article ? Prends le temps de bien regarder.",
        "Assieds-toi. J’ai du thé, un peu froid.",
        "Quelqu’un m’a proposé un faux poids hier. Je l’ai congédié.",
        "Dix ans avec cette balance. Elle est plus fiable que moi.",
        "Une question ? Je te dirai ce que je sais.",
        "Tu reviens ! Pour moi ou pour mes marchandises ?",
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Pour moi ? Je vais le peser… Je plaisante, merci.",
        "Du beau. Merci.",
        "On m’offre rarement quelque chose. Même la balance en reste muette.",
        "Merci. Au fond de ma caisse, hors commerce.",
        "Bien choisi. Tu as l’œil d’un marchand.",
        "Je le prends. Je garderai ton thé au chaud la prochaine fois.",
        "Merci à toi. Je ne plaisante pas, cette fois.",
        "Voilà que je te dois une faveur. Marché conclu.",
        "Pas mal. Le poids est parfait.",
        "Merci. Je l’emporte sur la route.",
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Ah… Où as-tu déniché ça ?",
        "Je le cherche depuis des années. Tu l’as trouvé d’un coup.",
        "D’habitude je parle bien. Aujourd’hui, rien ne vient.",
        "Il faut que je le pèse… Non, je vais le garder en main.",
        "Merci. Il me faut un instant.",
        "Je pensais chercher encore au sud, au prochain voyage.",
        "Tu as retenu ce que j’ai dit en passant ?",
        "Très bien. Aujourd’hui, je t’offre à boire.",
        "Je le suspends près de la balance pour le voir chaque jour.",
        "Tu as gagné. Je n’ai plus rien à dire.",
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est dans la caisse. Viens le prendre.",
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien. Il fait son poids.",
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "La balance garde l’étal, je vais me dégourdir les jambes.",
        "Bel embonpoint, ce mouton… Je n’achète pas de bêtes !",
        "Combien porte le wagonnet ? À l’œil, je tombe assez juste.",
        "Vent salé. Il faudra essuyer ma balance de laiton.",
        "Un tour ici repose mieux qu’une journée sur la route.",
        "Tiens, tu es là. Je voulais te dire… J’ai oublié.",
        "Les récoltes sont régulières. Ça se vend sans trier.",
        "Des pas à l’Entrepôt. Un nouvel arrivage, je parie.",
        "Au soleil, ma balance et moi, on se radoucit.",
        "Moins vite, à mon âge… Je plaisante, je suis jeune !",
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Sous la pluie, ma balance est mieux emmitouflée que moi.",
        "Vieil imper rapiécé, encore bien solide.",
        "Personne sur la route. Même le commerce peut souffler.",
        "Pluie régulière. Comme à ma balance, juste ce qu’il faut.",
        "Va doucement. Si ma balance tombe, j’en serai malade.",
        "La pluie invite à bavarder. J’ai tout mon temps.",
        "Le ciel se reflète dans l’eau. Dommage, ça se vend pas.",
        "Les prix vont bouger. Je les pèse déjà dans ma tête.",
        "Trempé ? Viens sous la toile de mon étal.",
        "Après la pluie, j’attends que la boue sèche pour repartir.",
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          "Venez voir. Rien ne presse, prenez le temps de choisir.",
          "Ma balance est juste. Essayez, vous verrez.",
          "Approchez donc, regarder ne coûte rien.",
          "Bonne route… Ou vous voulez bien revenir voir ?",
          "Héler, comme astiquer la balance, ça se fait sans hâte.",
          "Du neuf ! Après ces quelques pièces, plus rien. Ha !",
          "On se connaît ? Je plaisante. Venez vous asseoir.",
          "Je fais signe et seuls les habitués viennent. Ça me va.",
          "Prix juste et bon poids, je dis ça depuis dix ans.",
          "Beau temps, foule dans la cour. Je continue à faire signe.",
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je bavarde… Enfin, je voudrais {item}.",
        "J’ai fait place à {item} près de ma balance.",
        "Tiens, {item}… Des années que je cherche.",
        "Sans marchander, je voudrais {item}.",
        "Devine ce que j’emporterais : {item}. Juré.",
      ],
    },
  },
};
