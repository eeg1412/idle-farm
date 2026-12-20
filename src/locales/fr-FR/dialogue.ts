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
        "Hé, file pas tout de suite ! Ton cadeau passe en tête aujourd’hui.",
        "Ton cadeau est glissé sous les fiches, viens vite le prendre !",
        "C’est ton tour de recevoir aujourd’hui, passe donc par ici !",
        "Dès que tu as fini ton tour, viens récupérer ton cadeau, hein !",
        "Ton cadeau est déjà bien emballé, il ne manque plus que toi !",
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Je viens de trier les fiches, tu veux en glisser une ?",
        "Doucement, doucement ! On dirait que tu as trois trucs à me dire.",
        "Pas de panique, bois un coup et dis-moi ce qui presse le plus.",
        "Deux demandes se gênaient ce matin, j’ai bataillé pour les décaler !",
        "Dis donc, tu n’as pas encore fait la dernière tâche en premier, hier ?",
        "Oh là là, touche pas à cette pile, sinon j’y repasse la matinée !",
        "Quel vent aujourd’hui ! J’ai couru après deux fiches dans la cour !",
        "Hein, tu changes d’avis ? Pas de souci, dis-moi et je réorganise.",
        "Regarde mon écriture… À force d’aller vite, même moi je me relis mal !",
        "T’as fini ? Même si t’as encore du boulot, viens te poser un peu !",
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est pour moi ? Moi qui croyais à une nouvelle demande !",
        "Attends, je pose ma plume une seconde… Voilà, donne-moi ça !",
        "Vraiment, tu penses à moi avant même d’avoir fini tes affaires !",
        "Je le garde pour l’ouvrir ce soir au calme, ne te moque pas, hein !",
        "Merci beaucoup ! Celle-là, je la mets tout en haut de ma liste.",
        "Euh… qu’est-ce que je voulais te dire déjà ? Bah, peu importe, merci !",
        "Ah, enfin quelque chose sur ce bureau qui ne soit pas du boulot !",
        "C’est toi qui l’as choisi ? Très joli ! Mais pas sur les fiches, hein.",
        "Oh là là, tu m’as prise de court, je voulais justement t’offrir un truc !",
        "Je le prends avec plaisir ! Allez, reste pas planté là, assieds-toi.",
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Tiens, mais c’est ce dont j’avais parlé ! Tu me l’as vraiment trouvé !",
        "Attends, dis rien une seconde, laisse-moi bien l’admirer !",
        "Je le notais toujours en bas de ma liste, pour quand j’aurais le temps…",
        "Oh là là, tu viens de chambouler tout mon planning, c’est malin !",
        "Comment t’as deviné ? J’en ai à peine parlé en passant, dis donc !",
        "Allez, fini le tri pour aujourd’hui, je reste là à le regarder !",
        "J’ai presque les mains qui tremblent… Hé, arrête de me fixer comme ça !",
        "Je repoussais ça depuis un bail, et toi tu règles ça en un clin d’œil !",
        "Où le poser ? Là, bien en vue ? Non, plutôt à l’abri dedans, allez.",
        "Avec un coup pareil, ma dette envers toi passe tout en haut de la pile !",
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend bien au chaud ici, passe dès que tu peux !",
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien en main ? Allez, je raye cette ligne de ma liste !",
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends un peu l’air, à force de trier des fiches, j’y voyais tout flou !",
        "Regarde vers l’enclos, même les agneaux font la queue pour boire, c’est mignon.",
        "J’ai compté à vue d’œil : ça bouge bien plus dans la cour qu’hier, dis donc !",
        "Le banc près du bassin a l’air super agréable, j’irai souffler là-bas après.",
        "Le wagonnet passe pile à l’heure, lui, pas comme certains traînards, ha ha !",
        "Hé, marche pas sur cette herbe ! On nous a prévenus ce matin aux champs.",
        "Chut, entre nous, j’ai encore deux fiches planquées dans ma poche, hein.",
        "Un petit bain de soleil, et mes fiches de cet aprèm se trieront toutes seules !",
        "Devine ce que j’ai mis en tête avant de sortir ! Hé hé, je te le dirai pas.",
        "Un petit tour dans la cour, et je vois tout de suite qui chôme ou qui bosse !",
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Pas question que mes fiches prennent l’eau, je les ai mises sous triple papier huilé !",
        "Quand il pleut, la cour est bien plus calme, j’y vois clair pour tout classer.",
        "Aïe, en plein dans la flaque ! Au lieu de rire, donne-moi la main, allez !",
        "Ça tombe vraiment fort, hein ! On va devoir décaler pas mal de tâches dehors.",
        "Cette pluie qui tambourine, on dirait quelqu’un qui me presse pour sa fiche !",
        "Oh là là, t’as pas d’imper ? File sous l’auvent, j’arrive tout de suite !",
        "Même sous la pluie, je réfléchis déjà à ce qui passera en premier demain.",
        "Ça goutte sans arrêt de ma capuche, j’écris la tête de travers, quelle galère !",
        "Le niveau du bassin a bien monté, dis donc, ils vont avoir du boulot là-bas !",
        "Dès que la pluie s’arrête, passe me voir, on triera le retard à deux !",
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Dis donc, {item}, ça me tente drôlement aujourd’hui, c’est en tête de ma liste !",
        "Devine ce que j’ai gribouillé tout en bas de ma liste ? Eh oui, {item} !",
        "Si j’avais {item} aujourd’hui, je trierais mes fiches deux fois plus vite !",
        "Je dis ça en passant, j’aimerais bien {item}, mais n’en fais pas une tâche, hein !",
        "Rien d’officiel, promis : c’est juste que j’aimerais vraiment {item} aujourd’hui.",
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "J’ai préparé ton cadeau, il t’attend dans le troisième tiroir, viens le prendre.",
        "Dis donc, petite affaire privée : ton cadeau est prêt dès aujourd’hui.",
        "Ton cadeau t’attend bien sagement ici, viens donc le récupérer.",
        "J’ai même glissé ton cadeau dans mon programme du jour, passe quand tu veux.",
        "Je n’ai pas oublié ton dernier geste, viens vite chercher ton cadeau !",
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Salut ! Tu passes pour une demande, ou juste pour faire un petit coucou ?",
        "Une petite seconde, je finis cette ligne… Voilà, je t’écoute.",
        "Au fait, quand tu dis « demain », tu penses au matin ou à la journée ?",
        "Oh mince, l’encre a un peu bavé… Je préfère recopier la page, ce sera plus net.",
        "J’ai relu trois fois la ligne d’hier et l’erreur venait de moi… Désolé, hein.",
        "Dis-moi, quand tu parles de « ça », tu peux me montrer laquelle c’est ?",
        "Assieds-toi donc ! Sans mon registre, je ne suis pas si sérieux, tu sais.",
        "Tiens, ma plume arrive au bout de son encre… Tu n’en aurais pas une en rab ?",
        "Je suis venu un quart d’heure en avance, et j’ai encore à peine fini mes comptes.",
        "Pour la ligne dont tu m’as parlé la dernière fois, c’est bon, je l’ai mise à jour.",
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est pour moi ? Attends une seconde que je referme le registre.",
        "Merci beaucoup ! Euh… pas besoin de noter la date, hein ? Ha ha, réflexe !",
        "C’est bien reçu… Enfin, je veux surtout dire : merci vraiment, ça me touche.",
        "C’est emballé au cordeau, dis donc ! J’aime tellement quand c’est soigné.",
        "Celui-là ne rentre pas dans les comptes, je le garde précieusement pour moi.",
        "J’ai rarement l’occasion d’en recevoir… Je n’ai pas l’air trop gauche, au moins ?",
        "Merci vraiment. Même sans l’écrire, je n’oublierai pas cette journée.",
        "J’ai cru que tu venais encore changer une demande… Ouf, quelle bonne surprise !",
        "Je le pose là… Bah non, finalement je le garde en main, c’est plus sûr.",
        "Merci d’avoir fait le détour, vraiment. Je te revaudrai ça, c’est promis.",
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "C’est exactement celui dont j’avais parlé ! Modèle, couleur, tout y est !",
        "Tu as même retenu les petits détails que j’avais lâchés en passant ?",
        "Laisse-moi respirer et revérifier… Non, c’est bien lui, incroyable !",
        "En fait, je l’avais noté au dos du carnet avant de le rayer par gêne.",
        "D’habitude je trouve mes mots, là je bafouille… Merci, vraiment merci !",
        "Tu t’en souviens mieux que moi, dis donc, j’en suis presque tout gêné.",
        "Je comptais l’acheter le mois prochain… Bon, plan annulé avec plaisir !",
        "Tiens… où j’ai bien pu poser ma plume ? Bah, tant pis pour la plume !",
        "Je suis trop content pour faire un beau discours, alors prends dix mercis d’un coup !",
        "Cette page d’aujourd’hui, je vais lui plier le coin pour ne jamais l’oublier.",
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est fin prêt, passe le chercher quand tu as un moment.",
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Voilà, entre tes mains je suis rassuré. Merci d’avoir accepté !",
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je note le temps du jour : beau soleil, brise légère… Franchement, c’est parfait.",
        "J’ai fermé mon registre avant de sortir, il faut bien souffler un peu, non ?",
        "Tu as remarqué ? Ce wagonnet met quasiment la même durée à chaque tour.",
        "Regarde ces sillons bien droits aux champs… Ça fait un bien fou aux yeux.",
        "Un petit mouton m’a suivi tout à l’heure ! Bon, je ne vais pas le noter au registre.",
        "Une petite marche l’après-midi, c’est idéal pour remettre ses idées en ordre.",
        "Tu prends l’air aussi ? Chouette, on fait un bout de chemin ensemble ?",
        "Les caisses devant l’Entrepôt sont si bien alignées que je me suis arrêté les admirer.",
        "Je cherche une pierre bien plate pour m’asseoir… et poser mon carnet, tant qu’à faire.",
        "Oh mince, j’ai cru oublier une fiche… Ouf, non, elle est bien notée.",
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Avec cette pluie, j’ai boutonné mon imper jusqu’en haut, pas question de prendre l’eau.",
        "Le registre est bien calé sous mon imper, contre moi, il ne risque rien.",
        "Par temps humide, l’encre bave trop, alors aujourd’hui je suis passé au crayon.",
        "Il y a pas mal de flaques, marche dans mes pas, c’est plus stable par là.",
        "La pluie a commencé à huit heures pile, je l’ai noté dans la marge du carnet.",
        "Les tâches dehors vont prendre du retard, il faudra que je décale tout au propre.",
        "Avec tout ce bruit de pluie, j’ai mal saisi… Tu veux bien répéter ?",
        "Un parapluie c’est élégant, mais avec un imper j’ai au moins les mains libres.",
        "Les reflets dans les flaques sont tout déformés, et pourtant j’y jette toujours un œil.",
        "Tant pis pour la pluie, je termine mon tour habituel, c’est devenu un rituel.",
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "À vrai dire, j’ai une petite faveur privée : j’aimerais bien {item} aujourd’hui.",
        "Ce que j’ai noté en douce au dos du carnet, c’est {item}… j’en ai bien envie.",
        "On fait une entorse au règlement ? Aujourd’hui je voudrais {item}, hors registre.",
        "Si ça ne t’embête pas, j’aimerais vraiment {item}… sinon pas de souci, hein.",
        "Pour être tout à fait précis, c’est {item} qui me trotte dans la tête aujourd’hui.",
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Un petit instant, je vous en prie : je tiens à vous remettre votre cadeau moi-même.",
        "Votre cadeau est rangé dans l’armoire aux plans, asseyez-vous, je vais le chercher.",
        "C’est enfin à mon tour de vous gâter, passez donc me voir quand vous pourrez.",
        "Votre dernier présent trône encore sur mon bureau, à moi de vous rendre la pareille.",
        "Passez donc prendre un thé dès que vous aurez un moment, et repartez avec votre cadeau.",
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Entrez vite vous mettre à l’ombre, il tape drôlement fort dehors !",
        "Oh là là, mes clés se sont encore emmêlées… Un instant, je démêle tout ça.",
        "La nouvelle recrue travaille avec beaucoup d’entrain, même si elle reste un peu timide.",
        "Tiens, quelqu’un a ouvert l’album à la bonne page ce matin, ça m’évite de chercher.",
        "Vous avez mangé, au moins ? Ne travaillez pas le ventre vide, il reste de la soupe chaude.",
        "Un collègue avait mal au dos ce matin, je l’ai envoyé se reposer : la santé d’abord.",
        "Asseyez-vous donc, faites comme chez vous ! Le thé vient tout juste d’infuser.",
        "La porte de l’est accroche un peu ces jours-ci, il faudra que je fasse venir quelqu’un.",
        "Vous avez drôlement bonne mine aujourd’hui, il vous est arrivé quelque chose d’heureux ?",
        "Dites-moi, vous préférez le soleil ou la pluie ? Moi, j’ai toujours eu un faible pour la pluie.",
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est vraiment pour moi ? Merci beaucoup, permettez-moi de le prendre à deux mains.",
        "Vous êtes bien trop attentionné… mais pour être franche, il me plaît énormément.",
        "D’ordinaire, c’est moi qui prépare des attentions pour tout le monde, ça me fait tout drôle.",
        "Un si joli paquet, si bien fait… j’ai presque des scrupules à l’ouvrir !",
        "Merci de tout cœur, je vais le poser sur mon bureau pour le voir au premier coup d’œil.",
        "Oh, voyez comme je suis émue, j’ai failli en lâcher mon trousseau de clés !",
        "Une si gentille attention… Je ne vais pas manquer d’en parler à toute l’équipe.",
        "Qu’il est beau ! Décidément, vous avez bien meilleur goût que moi.",
        "Merci de penser toujours à moi. Prenez donc un thé glacé avant de repartir au chaud.",
        "Je l’accepte avec joie, mais la prochaine fois, ne vous donnez pas cette peine, venez juste causer.",
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh… mais c’est ce dont j’avais parlé l’autre jour ! Je ne pensais pas qu’on m’avait entendue.",
        "Pardonnez-moi, je suis si touchée que je ne sais même plus quoi vous dire.",
        "J’avais pourtant fait chercher dans plusieurs boutiques… Où donc l’avez-vous trouvé ?",
        "Accordez-moi une petite minute, j’ai envie de m’asseoir tranquillement pour l’admirer.",
        "Comment vais-je jamais vous remercier… Oh, ne vous contentez pas de sourire !",
        "C’est tout à fait comme je l’espérais… non, encore plus joli que dans mon idée !",
        "Je me disais que j’irais le chercher moi-même un jour, quand j’aurais enfin du temps…",
        "Une chose aussi précieuse, je vais la mettre en sécurité dans mon armoire à clé.",
        "Vous avez même retenu ce petit souhait… J’en suis presque toute confuse.",
        "Quelle merveilleuse journée, vraiment… Merci du fond du cœur.",
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Votre cadeau vous attend bien au chaud ici, passez dès que vous avez un moment.",
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Le voilà entre vos mains, tenez-le bien en chemin, surtout.",
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je fais un petit tour voir comment se porte l’équipe, tout le monde a l’air en forme.",
        "Quelques fleurs viennent d’éclore dans la cour, j’en couperai deux brins pour mon bureau.",
        "Mes clés tintent à chacun de mes pas, on m’entend arriver de l’autre bout de la cour.",
        "Le soleil tape dur aux champs, je viens d’y faire porter un peu de thé frais.",
        "L’air est si doux près du bassin, si vous fatiguez un peu, allez donc vous y reposer.",
        "En feuilletant les plans, on dirait encore la cour du jour de votre arrivée, c’est touchant.",
        "Entendre tout le monde rire et bavarder au manoir, ça me met le cœur en paix.",
        "Ne marchez pas si vite, voyons : notre manoir est modeste, mais chaque recoin mérite qu’on flâne.",
        "La porte de l’Entrepôt grince un peu ces temps-ci, je n’oublie pas de la faire huiler.",
        "Par une si belle soirée, et si on mettait la table dans la cour pour dîner tous ensemble ?",
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut… Vous le savez, j’ai toujours adoré ces journées de petite pluie fine.",
        "Cet imper a déjà bien vécu, les manches prennent un peu l’eau, mais ça ne me gêne pas.",
        "Tout le monde s’est mis à l’abri, ça rend la cour drôlement paisible d’un coup.",
        "Écoutez la pluie crépiter sur le toit de l’Entrepôt… Quelle jolie musique, n’est-ce pas ?",
        "Les dalles glissent sous la pluie, tenez-moi le bras… Oh, pardon, c’est à moi de vous tenir !",
        "La pluie arrose les champs à notre place aujourd’hui, l’équipe peut souffler un peu.",
        "Une grande marmite de soupe au gingembre mijote en cuisine, venez en boire si vous êtes mouillé.",
        "Sous la pluie, les teintes du manoir s’assombrissent comme un joli lavis d’encre fraîche.",
        "Les seaux sous l’auvent sont déjà pleins à ras bord, parfait pour arroser demain.",
        "Ne restez pas planté sous la pluie, venez vite sous cet auvent, on y est bien mieux abrité.",
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          "Je rassemble les feuilles mortes en tas pour le compost aux champs, rien ne se perd.",
          "Quand la cour est bien propre, c’est tout de suite plus agréable pour l’équipe qui passe.",
          "Voyez la différence : ici c’est balayé, là pas encore… ça saute aux yeux, non ?",
          "Ce balai tout neuf fait un doux bruissement, il tient vraiment bien en main.",
          "Faites un petit pas de côté, je vous en prie, que la poussière n’aille pas salir vos souliers.",
          "En balayant avec soin chaque jour, on sent tout de suite qu’un lieu est aimé.",
          "Chaque fois que je passe sur cette dalle, je repense à mes tout premiers jours au manoir.",
          "Les collègues veulent toujours me prendre le balai, mais j’aime bien m’en charger moi-même.",
          "Une entrée impeccable, c’est tout de même plus accueillant quand on reçoit du monde.",
          "Laissez-moi juste finir ce coin, et je vous invite dedans pour une bonne tasse de thé.",
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ai presque un peu honte de l’avouer… mais j’aimerais bien {item} aujourd’hui.",
        "Si jamais vous avez un moment, pourriez-vous me dénicher {item} ?",
        "Il me reste justement une petite place libre sur mon bureau, {item} y serait parfait.",
        "Je pense toujours aux autres d’habitude, mais aujourd’hui je voudrais bien {item}.",
        "Un jour de pluie, au chaud avec {item} à portée de main… ce serait tellement agréable.",
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, j’ai mis trois jours à te le choisir, ce cadeau, tu ne vas pas juste jeter un œil !",
        "Laisse un peu la carte de côté et regarde ça : un cadeau choisi exprès pour toi !",
        "Allez, approche ! Ton cadeau est là, devine un peu ce que j’ai déniché !",
        "Je ne vais quand même pas toujours recevoir sans rien offrir, tiens, c’est pour toi !",
        "Ton cadeau est prêt, et pas question que tu l’ouvres sans moi à côté, hein !",
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tiens, enfin te voilà ! Donne-moi ton avis : on le fait passer où, ce nouveau chemin ?",
        "Hé, devine un peu la largeur du versant nord ! Allez, je parie que tu ne trouveras pas.",
        "T’as déjà une idée pour ce terrain vide ? Dis-moi tout, j’ai plein de plans en tête !",
        "J’ai papoté une demi-journée avec le domaine d’à côté hier, j’en ai appris, des trucs !",
        "Oh là là, le vent enroule encore mon plan… Tiens-moi ce coin deux secondes, veux-tu ?",
        "Quoi de beau ces jours-ci ? Ça fait un bail que tu n’es pas passé discuter avec moi !",
        "Viens voir, j’ai eu une idée géniale ! Attends au moins de l’entendre avant de dire non !",
        "J’ai les jambes en compote… j’ai tourné tout l’après-midi sur le versant ouest sans finir.",
        "Dis donc, super tenue aujourd’hui ! Tu l’as dénichée dans quelle boutique ?",
        "Hé, arrête de juste hocher la tête ! Franchement, tu en penses quoi, de mon idée ?",
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est vraiment pour moi ? Alors je l’ouvre tout de suite devant toi !",
        "Toi, tu ne dis jamais rien, mais tu penses drôlement bien à moi, hein ! Ha ha !",
        "Merci ! À tous ceux que je croise aujourd’hui, je vais chanter tes louanges !",
        "Pas mal du tout, dis donc ! Cent fois mieux que ce que j’avais vu en boutique.",
        "Ha ha, moi qui voulais te montrer mon nouveau plan, tu m’as coupé l’herbe sous le pied !",
        "Eh bien, quel goût ! Je savais qu’on était faits pour s’entendre, tous les deux !",
        "Apporté exprès pour moi ? Eh bien, je l’accepte avec fierté, tiens !",
        "Génial ! Il me manquait justement… oui, exactement un objet comme celui-là !",
        "Merci mille fois ! La prochaine fois, pas de discussion, c’est moi qui t’offre un verre.",
        "Attends que je fasse un peu de place, mes cartes recouvrent déjà toute la table, ha ha !",
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh ! Mais comment t’as deviné ? J’en ai juste glissé un mot l’autre fois !",
        "C’est ça, c’est tout à fait ça ! J’en rêvais depuis un bail, t’es vraiment fort !",
        "Attends, attends, laisse-moi regarder de près… Eh oui, pas l’ombre d’un doute !",
        "Ah bah bravo, tout le beau discours que j’avais préparé vient de s’envoler !",
        "Là, je t’en dois une sacrée, hein ! Note-le bien, c’est sur mon ardoise !",
        "Je comptais faire chercher ça le mois prochain, et toi tu me prends une longueur d’avance !",
        "Tu m’écoutais vraiment ce jour-là ? Moi qui croyais parler dans le vent !",
        "Bouge plus, laisse-moi graver ce moment dans ma tête… Voilà, merci vraiment !",
        "Je vais frimer avec devant tout le monde aujourd’hui, n’essaie même pas de m’arrêter !",
        "Bon, d’accord, t’as gagné ! Dis-moi quel terrain tu veux aménager, je m’y colle !",
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt depuis un moment, viens un peu admirer mon goût !",
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Alors, alors ? Avoue que je ne me suis pas trompé sur le choix, hein !",
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Tiens, tu te balades aussi ? Parfait, j’ai justement eu une nouvelle idée en marchant !",
        "De là, regarde comme les champs, l’enclos et le bassin s’alignent bien… C’est mon plan, hein !",
        "Franchement, devant la mine, tu ne trouves pas qu’un petit abri contre le soleil serait top ?",
        "Ha ha, j’ai parlé d’aménagement à un mouton tout à l’heure, il a secoué la queue et m’a snobé !",
        "C’est curieux, j’ai remesuré la cour au pas et j’ai trois pas d’écart avec la dernière fois !",
        "Lève les yeux vers les nuages au-dessus de la mer ! On dirait une grande carte dépliée, tu vois ?",
        "Hé, file pas si vite ! Je venais tout juste de commencer, j’ai encore plein de trucs à te raconter !",
        "Le petit passage derrière l’Entrepôt, je compte bien l’élargir un peu, on y circulera mieux !",
        "Dis donc, t’as l’air drôlement de bonne humeur aujourd’hui, tu marches d’un pas léger !",
        "Viens me donner ton œil d’expert : tu trouves pas que mon croquis penche un poil ?",
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Même sous la pluie, je fais ma ronde : faut bien vérifier de ses yeux que les rigoles évacuent !",
        "Hé, j’ai dû prendre cet imper une taille au-dessus, il claque au vent comme une voile !",
        "Oups, j’ai failli plonger dans la flaque ! Ha ha, pas de panique, le plan est sain et sauf !",
        "Impossible d’arpenter ou de déplier une carte sous cette flotte, j’en trépigne sur place !",
        "Regarde toute l’eau sur ce sentier… Il va falloir rapporter du gravier pour le rehausser.",
        "Ça tombe tellement fort, tu m’entends quand je crie ? Oui ? Bon, parfait alors !",
        "En même temps, un jour de pluie, c’est idéal pour poser un thé et parler plans avec toi.",
        "Le bassin arrive presque à ras bord, il faut vite que je note ça dans mon carnet !",
        "Oh, ma capuche n’arrête pas de me glisser sur les yeux… Tu me la remets, dis ?",
        "Quand cette averse sera passée, la cour sera aussi nette qu’un plan tout juste dessiné !",
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          "Hé, même balayer a ses astuces ! Dans le sens du vent, tu te fatigues deux fois moins !",
          "En balayant, on repère tout : tiens, cette dalle rebique, il faudra la remettre de niveau.",
          "Ha ! Une autre idée vient de me sauter à l’esprit en balayant… Tu veux l’entendre ?",
          "Hé, marche pas là, je viens de balayer ! … Bah, tant pis, c’est fait, ha ha !",
          "D’où elles peuvent bien venir, ces feuilles ? Faut que j’étudie le sens du vent par ici !",
          "Une fois la cour bien nette, on revoit tous les repères au sol, pratique pour mesurer !",
          "Oh, tu prends un balai aussi ? Allez, on parie qui finit son coin le plus proprement !",
          "Sans blague, balayer toute cette grande cour, c’est encore plus crevant que tracer un plan !",
          "Rien qu’à voir où les feuilles s’entassent dans ce coin, je sais par où le vent s’engouffre.",
          "Laisse-moi finir ce morceau vite fait, et je t’emmène voir le grand plan d’hier soir !",
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Franchement, aujourd’hui, je n’ai plus que {item} en tête !",
        "Hé, devine ce qui me ferait plaisir aujourd’hui… Tu donnes ta langue au chat ? {item} !",
        "Marché conclu : tu me déniches {item}, et moi je t’aide à repenser ton terrain, ça te dit ?",
        "Après avoir arpenté toute la journée, tomber sur {item}, ce serait le pied total !",
        "Arrête de sourire en hochant la tête, je suis sérieux : aujourd’hui, je veux {item} !",
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Attends, attends, pars pas encore ! J’ai ton cadeau à te donner !",
        "Vite, viens par ici ! J’ai caché ton cadeau derrière le tas de fourrage !",
        "Mon petit agneau garde ton cadeau, viens vite le chercher !",
        "Cette fois, c’est à moi de t’offrir un cadeau ! Pas question de refuser, hein !",
        "C’est tout emballé ! Mais avec l’agneau dans les bras, viens vite le prendre !",
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Regarde, regarde : mon petit agneau s’est levé tout seul aujourd’hui !",
        "Chut… celui-là vient juste de s’endormir, on parle tout bas, hein !",
        "Debout à quatre heures avant le jour ! Les petits bêlaient déjà de faim !",
        "Hé hé, tu as plein de brins d’herbe sur toi, tu reviens des champs, pas vrai ?",
        "Allez, caresse-le ! Tout doux, hein… oui, comme ça, dans le sens du dos !",
        "On a deux nouveaux petits choux aujourd’hui, tu m’aides à leur trouver un nom ?",
        "Oh non, mon tablier ! Tout propre de ce matin, et l’agneau en a encore mâchouillé un coin !",
        "Allez, avoue : tu préfères les agneaux ou les veaux ? Interdit de répondre les deux !",
        "T’as entendu ce petit bêlement ? C’est sa façon toute joyeuse de te dire bonjour !",
        "Un petit poussin coquin s’est sauvé hier, j’ai couru après dans toute la cour !",
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Waouh, c’est vraiment pour moi ?! Je peux l’ouvrir tout de suite ? Dis oui, s’il te plaît !",
        "Merci beaucoup ! Regarde, petit agneau, on m’a apporté un super cadeau !",
        "Hé hé, je suis tellement contente que je n’arrive même plus à m’arrêter de sourire !",
        "Attends, je pose l’agneau… Oh, il ne veut pas descendre, glisse-le dans mes bras !",
        "Oh là là, qu’il est beau ! Mais où t’as déniché une merveille pareille ?",
        "J’avais un petit coup de mou ce matin, et pouf, me voilà de nouveau en pleine forme !",
        "Merci, merci ! Dès que l’agneau aura bien grossi, c’est toi qui le verras en premier !",
        "Oh là là, je suis toute gênée, moi qui n’ai encore rien préparé pour toi…",
        "Je vais le poser près de mon lit pour le voir tous les jours ! Non, plutôt près de l’enclos !",
        "Je le prends avec grand plaisir ! Quelle super journée, franchement !",
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Aaaah ! C’est vraiment lui ! Je rêve pas, c’est pile ce que je voulais, hein ?!",
        "Waouh, mais où tu l’as trouvé ?! Je l’ai cherché partout pendant des lustres !",
        "J’ai presque envie de pleurer de joie… Non, non, l’agneau est juste là à me regarder !",
        "J’en avais parlé une seule fois et tu t’en es souvenu ? T’es vraiment trop gentil !",
        "Une seconde, laisse-moi sauter deux fois sur place… Voilà, merci mille fois !",
        "Regarde, petit agneau ! Mon souhait s’est réalisé pour de vrai, c’est trop bien !",
        "Je peux te faire un gros câlin ? Trop timide ? Bon, alors je serre l’agneau très fort !",
        "Oh là là, je suis tellement excitée que je ne vais jamais réussir à dormir ce soir !",
        "Moi qui pensais devoir économiser des mois et des mois… merci vraiment !",
        "C’est de loin le cadeau que j’aime le plus de toute l’année, sans aucun doute !",
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend bien sagement chez moi, viens vite le chercher !",
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien pris ? Allez, dis-moi vite, il te plaît, hein, il te plaît ?",
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends l’air un petit coup ! L’agneau voulait venir, mais il s’est vite affalé par terre.",
        "Regarde vite ce gros nuage tout rond dans le ciel ! On dirait un mouton tout dodu, non ?",
        "J’ai donné un joli nom à chaque mouton, tu veux que je te les dise ? Il y en a un paquet !",
        "Les poissons du bassin n’arrêtent pas de remonter me fixer… Tu crois qu’ils ont faim ?",
        "Cette herbe tendre près des champs a l’air si bonne, mes moutons en saliveraient !",
        "L’agneau vient de me lécher la paume, ça chatouillait tellement que j’ai rigolé, ha ha !",
        "Tu sens cette bonne odeur d’herbe douce dans le vent ? Quelle journée magnifique !",
        "Je cherche un trèfle à quatre feuilles dans l’herbe pour le glisser près de l’oreille de l’agneau !",
        "Le wagonnet fait un de ces boucans, mon petit agneau sursaute à chaque fois qu’il passe !",
        "Après mon tour, je repasse voir les moutons à l’enclos, tu viens avec moi, dis ?",
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut, il pleut ! Tous les agneaux se serrent tout doux sous l’abri, ils sont trop choux !",
        "Mon imper est tout jaune vif, les agneaux me fixent comme si j’étais une grosse fleur !",
        "Oups, en plein dans la flaque ! Hé hé, c’est trop rigolo d’éclabousser, encore une !",
        "Les petits ont tellement peur du tonnerre, je fais juste un petit tour et je file les rassurer.",
        "Écoute les gouttes faire plic-ploc sur ma capuche, c’est tout vif, j’adore ce bruit !",
        "Oh, t’es sorti sans imper ?! Approche vite, ma grande capuche peut nous couvrir tous les deux !",
        "La laine mouillée devient toute lourde, alors aujourd’hui pas question de les laisser courir dehors !",
        "Sous la pluie, l’air n’a plus du tout la même odeur d’herbe qu’au soleil, tu as senti ?",
        "Tu crois que dans leur abri, les agneaux aussi meurent d’envie de sauter dans les flaques ?",
        "S’il y a un arc-en-ciel après l’averse, je prends l’agneau dans mes bras pour lui montrer !",
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table, à table ! En rang sans vous bousculer ! … Pff, ils m’écoutent jamais !",
          "Tout doux, avale pas de travers ! Y en a plein dans l’auge, personne ne va te piquer ta part !",
          "Regarde ce petit gourmand, il a du foin plein le museau, ha ha, il est trop drôle !",
          "Le tout petit au fond n’arrive pas à passer, je lui jette une grosse poignée en douce !",
          "Il faut bien étaler le fourrage, sinon les gros raflent tout et les maigres restent sur leur faim !",
          "Tu veux essayer d’en lancer une poignée ? Ouvre bien la main et lance tout doux, comme moi !",
          "Ce petit bruit quand ils croquent leur ration, c’est trop apaisant, je l’écouterais toute la journée !",
          "T’as entendu ce « bêêê » ? C’est pour me dire merci, je parle couramment le mouton, hein !",
          "Mangez bien, mes petits, c’est comme ça qu’on devient tout rond et costaud, pas vrai !",
          "Aïe, arrête de me lécher la main, ça chatouille ! J’ai déjà plus rien dedans, voyons !",
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je veux trop, trop {item} aujourd’hui ! J’y pense depuis ce matin !",
        "Mon agneau veut {item} ! … Hé hé, bon d’accord, en vrai c’est moi !",
        "Si j’avais {item} aujourd’hui, je tournerais sur moi-même de joie, promis !",
        "Écoute, écoute : {item} ! C’est tout ce que j’ai en tête aujourd’hui !",
        "Hé hé, petit secret entre nous : aujourd’hui, j’attends {item} avec impatience !",
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est pendu à la poutre de l’étable, prends-le quand tu passes dans le coin.",
        "Je t’ai mis un petit cadeau de côté, pas de presse, tu passes quand tu veux.",
        "Hé, tu n’as pas encore pris ton cadeau, hein ? Il t’attend bien au chaud ici.",
        "Je me sers encore du tien tous les jours, à mon tour de te faire un cadeau, viens !",
        "Ton cadeau est prêt depuis un bail, appelle-moi en passant devant l’enclos.",
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tiens, te voilà ! Assieds-toi où tu veux, va, la botte de paille est bien moelleuse.",
        "Le vieux bœuf s’est enfilé deux auges d’un coup ce matin, ha ha, quel appétit !",
        "Tu me tiens cette porte deux secondes ? La charnière a encore pris du jeu.",
        "Il cogne dur le soleil aujourd’hui, les bêtes restent à l’ombre… J’en ferais bien autant.",
        "T’as déjà mangé ? J’ai fait rôtir des pommes de terre au feu, tiens, prends-en une chaude.",
        "J’ai tressé cette rêne en prenant mon temps, touche voir comme elle est souple.",
        "Je viens de lui brosser le dos, il en ronronne d’aise… pas compliqué à rendre heureux, hein.",
        "Pas de presse, prends ton temps, on discute tranquillement, j’ai tout mon temps.",
        "Avec la pluie d’hier soir, je me suis levé trois fois vérifier le toit… Heureusement, pas une fuite.",
        "Regarde celui du coin, il se colle toujours tout au bord… sacré petit têtu, va.",
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Ha ha, tu m’apportes un truc de si loin ? Fallait pas te donner ce mal entre nous !",
        "Attends que je m’essuie les mains, je sors du fourrage, ça sent le foin plein les doigts.",
        "Oh, c’est du vrai bon matos, ça ! Merci, merci, c’est vraiment gentil de ta part.",
        "Moi je ne sais pas faire de grands discours, mais crois-moi, ça me fait chaud au cœur.",
        "Regarde ça, même la vache passe le museau pour jeter un œil, ha ha !",
        "Je vais l’accrocher à l’entrée de l’étable, comme ça je le verrai tous les jours, parfait.",
        "Oh là là, je ne suis qu’un simple gardien de bêtes, tu en fais bien trop pour moi.",
        "Allez, j’accepte sans chichi ! La prochaine fois, pommes de terre rôties à volonté pour toi.",
        "C’est du solide, exactement ce que j’aime, ça me plaît drôlement !",
        "Merci beaucoup ! Reste pas debout comme ça, prends un tabouret et souffle un peu avant de filer.",
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Ha ha ha ! Ah ça, c’est du bel ouvrage, ça me va droit au cœur !",
        "Dis donc, comment t’as deviné que je lorgnais là-dessus depuis un moment ?",
        "J’en avais juste glissé deux mots en passant, et toi tu l’as gardé en tête !",
        "Regarde-moi ce sourire jusqu’aux oreilles, j’ai vraiment de la chance aujourd’hui !",
        "Eh bien, moi qui comptais tenter ma chance au marché après les récoltes…",
        "Ce soir, ration double de bon fourrage pour les bêtes, tout le monde fête ça avec moi !",
        "Avoir un ami comme toi, franchement, ça vaut tout l’or du monde !",
        "Il faut que j’aille montrer ça au vieux bœuf, ça va lui faire plaisir à lui aussi, tiens.",
        "Je ne suis pas doué pour les belles phrases, mais là… je suis comblé, vraiment.",
        "Une vieille envie que je gardais dans un coin de ma tête, et tu me l’exauces… Merci.",
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend tranquillement chez moi, passe quand ça te chante.",
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu le tiens bien ? Allez, rentre tranquillement et fais attention où tu marches.",
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je profite de ce bon soleil pour me dégourdir les jambes, ça réchauffe les vieux os.",
        "Faire le tour de la cour tout doucement, c’est comme mener les bêtes en balade, ha ha.",
        "Regarde ce mouton qui s’allonge dans l’herbe le ventre plein… Lui, il a tout compris à la vie.",
        "À l’ombre près du bassin il fait bien frais, je vais souvent y tresser mes rênes.",
        "On n’est pas pressés, va : les bêtes sont sages aujourd’hui et tout tourne rond.",
        "J’ai ramassé une belle pierre bien lisse en chemin, pile ce qu’il faut pour les sabots du vieux bœuf.",
        "L’herbe sauvage le long des champs pousse drôlement bien, deux gerbes et les bêtes auront de quoi manger.",
        "Hé, respire un grand coup : le vent sent le foin séché au soleil, ça met de bonne humeur.",
        "Au début, le ferraillement du wagonnet les effrayait, mais les bêtes s’y sont vite habituées.",
        "Un peu fatigué ? La meule de foin est bien tendre là-bas, viens donc souffler un coup avec moi.",
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Voilà la pluie, les bêtes sont bien au sec sous l’abri, alors je fais un petit tour.",
        "Mon imper serre un peu aux épaules, mais bon, j’ai déjà fait tout l’an dernier avec, ça ira.",
        "Une petite pluie douce comme ça, c’est parfait : la terre boit bien et l’herbe va vite pousser.",
        "J’ai refait les tuiles du toit l’autre jour, il peut pleuvoir tant qu’il veut, rien ne passe.",
        "Tiens, toi aussi tu te promènes sous l’averse ? Ha ha, les grands esprits se rencontrent !",
        "Va doucement dans la boue, ça glisse drôlement, une chute là-dessus ça pardonne pas.",
        "Ce bruit de pluie me donne envie de piquer un somme… je vais me caler dans la paille en rentrant.",
        "Quand il pleut, les bêtes bougent moins et mangent moins, ça me laisse un peu de répit.",
        "Tout à l’heure à l’abri, je te ferai rôtir une bonne pomme de terre pour te réchauffer les mains.",
        "Regarder les ronds de pluie dans les flaques comme ça… ça vide la tête, c’est reposant.",
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "Allez, à table la compagnie ! Mangez tranquille sans vous étouffer, y en a à volonté !",
          "Une bonne poignée un peu plus loin pour la têtue qui reste toujours dans son coin.",
          "Écoute comme ils croquent leur foin de bon appétit… rien que ce bruit, ça me rassure.",
          "J’ai glissé une pincée de gros sel dans la ration aujourd’hui, pas étonnant qu’ils se régalent.",
          "Regarde celui-là, le ventre déjà tout rond, et il pousse encore pour repasser devant ! Quel gourmand !",
          "Tu veux en jeter une poignée toi aussi ? Détends le poignet et lance tout doux, voilà.",
          "À les regarder se régaler comme ça, c’est mon ventre qui commence à gargouiller, ha ha !",
          "Doucement, vous bousculez pas ! Y a de la marge aujourd’hui, chacun aura sa part.",
          "Après un bon repas pareil, un peu de soleil cet après-midi et ils vont vite profiter.",
          "Pour lancer le fourrage, garde le vent dans le dos, histoire de ne pas tout prendre dans les yeux.",
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je me disais justement que {item}, aujourd’hui, ce serait vraiment chouette.",
        "Pas de presse, hein, mais si tu passes par là, rapporte-moi donc {item}.",
        "Rien que de penser à {item}… hé, j’en souris tout seul, tiens.",
        "Les bêtes se régalent bien, et moi je me verrais bien avec {item}, ha ha.",
        "Je te confie une petite envie : j’aimerais bien {item}, ça fait du bien de le dire.",
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Je t’ai préparé un petit cadeau, il est posé dans la cabane près du champ.",
        "Ton cadeau est tout prêt… Tu passeras aussi voir les jeunes pousses ?",
        "Cette fois, c’est à mon tour de t’offrir un cadeau… on l’ouvre ensemble ?",
        "Je garde ton cadeau bien à l’abri ici, tu viens le prendre quand tu veux.",
        "J’ai pris mon temps pour te choisir ce cadeau, viens vite le voir, hein.",
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Oh, te voilà ! Fais attention où tu poses le pied, cette rangée vient de lever.",
        "Regarde cette petite feuille : hier elle était toute roulée, aujourd’hui elle s’est ouverte.",
        "La rosée du matin n’est pas encore sèche, tu vas te mouiller les pieds si tu marches là.",
        "La troisième rangée pousse un peu moins haut… je me demande si la terre n’y est pas trop sèche.",
        "Ces feuilles jaunissent un peu au bout… Mais dis-moi d’abord, je regarderai après.",
        "Quel bon soleil tout doux aujourd’hui, toutes les pousses se sont bien redressées.",
        "Accroupis-toi tout près, tu verras les petites racines neuves juste dessous.",
        "Des petites bêtes ont dû passer cette nuit, le bord des feuilles est tout grignoté.",
        "Je viens de compter : quarante-deux pousses levées, trois autres qui percent encore.",
        "Quand le vent passe dans le blé, ça fait des vagues qui bruissent… Tu l’entends ?",
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est vraiment pour moi ? Attends une seconde, j’ai encore plein de terre sur les mains.",
        "Merci beaucoup… Tu sais, ça faisait si longtemps qu’on ne m’avait rien offert.",
        "Je vais le garder précieusement pour le regarder les mains propres, j’aurais peur de le salir.",
        "Qu’il est joli… C’est presque la même couleur que les petites fleurs qui viennent d’éclore.",
        "Merci vraiment. Les pousses vont bien et je reçois un cadeau, deux jolies nouvelles.",
        "Il me plaît tellement… Tu as dû passer un bon moment à le choisir, toi aussi.",
        "Je vais le poser sur le rebord de ma fenêtre, comme ça je le verrai chaque matin.",
        "Oh… quand je suis si contente, les mots ne viennent plus… Merci vraiment.",
        "Moi qui pensais passer une simple journée tranquille à regarder mes pousses, quelle surprise.",
        "Que tu prennes le temps de passer me voir au milieu de tout ça, ça me réchauffe le cœur.",
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "… C’est bien lui, je l’ai reconnu au premier coup d’œil… Que c’est beau.",
        "Je ne t’en avais pourtant parlé qu’une seule fois, au bord du champ…",
        "Attends un peu, laisse-moi regarder de plus près… Oh, c’est vraiment lui !",
        "J’y pensais depuis si longtemps que je n’osais presque plus y croire, tu sais.",
        "Je… je ne sais pas comment te remercier, j’ai presque les larmes aux yeux.",
        "Alors tu t’en es vraiment souvenu… Tu avais gardé mes paroles en tête.",
        "Je viendrai le regarder chaque jour, avec le même soin que mes jeunes pousses.",
        "Merci beaucoup… De toute la saison, c’est sûrement ma plus belle journée.",
        "Je comptais partir le chercher tranquillement une fois la récolte passée…",
        "De tenir entre mes mains quelque chose que j’aime autant, mon cœur bat tout vite.",
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "J’ai mis ton cadeau bien à l’abri dans la cabane, passe le prendre quand tu peux.",
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu le tiens bien ? Prends le temps de bien l’admirer une fois rentré, hein.",
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "À chaque fois que je passe au bord du champ, mes pieds s’arrêtent tout seuls… j’aime trop regarder les pousses.",
        "Écoute bien : le vent bruisse tout doux dans le blé, mais chante autrement dans les arbres.",
        "J’ai remarqué en passant près de l’enclos que la terre y est un peu plus sombre qu’aux champs.",
        "Une petite coccinelle rouge s’est posée sur ma manche, elle était si jolie que je l’ai laissée.",
        "Les nuages sont tout fins aujourd’hui, le soleil reste tendre et ne brûlera pas les feuilles.",
        "La mousse sur les pierres du bassin est toute douce, je suis restée accroupie un bon moment à la regarder.",
        "… Marche un tout petit peu moins vite, comme ça je peux te suivre tranquillement.",
        "Le dessous de quelques feuilles du grand arbre pâlit un peu, il faudra que j’aille vérifier.",
        "En marchant, je réfléchis déjà à ce que je pourrais semer là-bas la saison prochaine.",
        "Toi aussi, tu aimes flâner doucement dans la cour ? C’est tellement paisible, hein.",
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut… Pas besoin de porter l’arrosoir aujourd’hui, les pousses vont boire tout leur saoul.",
        "Ma capuche est un peu trop grande pour moi, elle glisse sans arrêt devant mes yeux.",
        "Écoute un instant… la pluie sur les feuilles ne fait pas du tout le même bruit que sur la terre.",
        "Si l’averse redouble, les sillons du bas risquent de se noyer, je vais vite jeter un œil.",
        "Après une bonne pluie comme ça, plein de jeunes pousses vont pointer le bout du nez, j’ai hâte.",
        "Oh… mes chaussures sont pleines de boue, mais tant pis, au moins la terre du champ est bien humide.",
        "La pluie a fait sortir tous les vers de terre, regarde bien où tu marches pour ne pas les écraser.",
        "C’est cette petite pluie fine qui nourrit le mieux la terre, les racines peuvent descendre bien profond.",
        "Je suis restée un long moment sous l’auvent à regarder la pluie rendre les feuilles toutes brillantes.",
        "Sous la pluie, le champ dégage un parfum léger, exactement comme la terre qu’on vient de retourner.",
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          "On arrose tout doucement au pied des racines, en évitant de mouiller les jeunes feuilles.",
          "Il faut pencher l’arrosoir sans se presser, pour que la terre boive goutte à goutte.",
          "Ces pousses-là ont sûrement plus soif, la terre à leurs pieds sèche toujours avant les autres.",
          "… Regarde, à peine arrosées, les petites feuilles fatiguées se redressent déjà.",
          "Une fois cette rangée bien arrosée, mon arrosoir arrivera tout juste au fond.",
          "Le mieux, c’est vraiment d’arroser tôt le matin, avant que le soleil ne tape trop fort.",
          "Le petit bruit de l’eau qui s’infiltre dans la terre est si doux… il faut s’accroupir pour l’entendre.",
          "Celle-ci faisait un peu grise mine hier, alors aujourd’hui je lui donne un petit peu plus d’eau.",
          "Tu veux essayer d’arroser ? Tiens le bec bien bas et verse doucement pour ne pas coucher les pousses.",
          "Tu vois, la terre fonce peu à peu… ça veut dire qu’elles ont bu juste ce qu’il fallait.",
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "… Au fait, j’aimerais bien {item} aujourd’hui, tu sais.",
        "En rêvant au bord du champ… c’est vraiment {item} qui me ferait plaisir.",
        "Si j’avais {item}, je le poserais près de ma fenêtre, face aux champs.",
        "Ne te moque pas, hein… mais je pense à {item} depuis déjà plusieurs jours.",
        "Les pousses attendent la pluie, et moi… j’espère bien {item} aujourd’hui.",
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "J’ai préparé ton cadeau ! Rien de tape-à-l’œil, mais du pratique, viens le prendre.",
        "Je t’ai mis un cadeau de côté, viens vite le chercher avant qu’il ne s’abîme.",
        "Ton cadeau est posé près du panier à graines, prends-le quand tu passes dans le coin.",
        "Je ne vais quand même pas toujours prendre sans rien rendre, tiens, c’est pour toi !",
        "Tout est bien ficelé pour toi, passe récupérer ton cadeau dès que tu as un moment.",
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Fais gaffe où tu poses les pieds, va pas écraser les graines que je viens de semer.",
        "Le manche de la houe a encore du jeu… Bah, deux tours de ficelle bien serrés et ça repart !",
        "J’ai renversé une poignée de graines dans le fossé ce matin, j’y ai passé des heures à les ramasser !",
        "Acheter un panier neuf ? Quel gâchis ! Deux brins d’osier sur le vieux et il fait encore trois ans.",
        "Hé, ta manche commence à se découdre… Recouds ça vite fait avant que ça ne s’élargisse.",
        "Ce sac de graines, c’est moi qui les ai gardées de l’an dernier, bien plus robustes qu’au marché !",
        "Allez, assieds-toi donc ! Si t’as un truc à dire, vas-y, sinon on souffle un coup ensemble.",
        "Hé, jette pas ce vieux chiffon ! Lavé, il sert encore très bien à essuyer la houe, faut pas gâcher.",
        "Vu la couleur du ciel, on va prendre une averse… Je file rentrer les sacs de graines à l’abri.",
        "Jette surtout pas cette moitié de pain sec, donne-la-moi, je l’émiette pour les poules !",
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Apporté exprès pour moi ? Mais pourquoi dépenser comme ça… Bon, allez, je le prends.",
        "Oh là là, fallait pas t’embêter à penser à moi… Merci bien, vraiment !",
        "À le soupeser, c’est du solide, ça… En y faisant attention, ça va me durer des années.",
        "T’inquiète pas, je vais m’en servir tous les jours, pas question qu’il prenne la poussière.",
        "Déchire surtout pas le papier d’emballage ! Bien lissé, il sera parfait pour mes graines.",
        "T’as encore fait des folies, hein ? … Bon, pour cette fois je le prends, mais plus jamais ça !",
        "Ça, c’est du vrai bon matos bien utile, alors je ne fais pas de chichis, je le garde !",
        "Merci, merci ! Je ne suis pas bon pour les grands discours, mais crois-moi, j’apprécie.",
        "Dis donc, tu as l’œil : il est encore plus costaud que ce que j’aurais choisi au marché.",
        "Je le range dans le panier à graines, là-dedans c’est sec et aéré, il ne craint rien.",
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Celui-là… je l’ai lorgné vingt fois au marché sans jamais me décider à sortir ma bourse !",
        "Mais comment t’as su que j’en avais envie ? Je l’avais juste grommelé dans ma barbe !",
        "Mmh… Bah dis donc, chapeau ! Merci mille fois, je n’oublierai pas ce geste.",
        "Moi qui comptais serrer les dents et économiser jusqu’à l’an prochain… tu m’as soufflé !",
        "Ça a dû te coûter un bras, non ? … Bah, me dis rien, j’ai déjà mal au porte-monnaie pour toi.",
        "T’as drôlement meilleure mémoire que moi, tiens, moi-même j’avais presque oublié.",
        "Je file chercher un bon gros chiffon pour l’envelopper, hors de question qu’il prenne un coup !",
        "Hé hé… entre nous, recevoir ça aujourd’hui, ça me fait vraiment chaud au cœur.",
        "Bon, au moins je n’ai plus à y penser jour et nuit… Merci infiniment, quoi !",
        "Sois tranquille : un bijou pareil, j’en prends soin et je m’en sers toute ma vie !",
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est bien rangé chez moi, passe le récupérer quand tu as deux minutes.",
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Cale-le bien sur toi, et ouvre l’œil en chemin pour ne surtout pas l’égarer !",
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je fais un petit tour en gardant l’œil par terre, des fois que des graines soient tombées.",
        "Tiens, une belle brique intacte au bord du champ ! Parfaite pour garder mon panier au sec.",
        "Faut surtout pas gâcher le fumier de l’enclos : bien séché, y a pas meilleur engrais au monde.",
        "Y a plein d’algues au bord du bassin… Je vais les ramasser pour le compost, ça fera des économies.",
        "Mmh, ce soleil et cette petite brise, c’est pile ce qu’il faut pour ressuyer la terre vite fait.",
        "Qui a bien pu balancer ce bout de corde ? Il est encore nickel, je le récupère pour la clôture !",
        "Faut pas balayer le gravier tombé du wagonnet au fossé, ça rebouche impec les trous du chemin.",
        "Tant qu’à marcher sans rien faire, je repère où on pourrait encore gratter un petit sillon.",
        "Hé, ton lacet traîne par terre ! Resserre-moi ça avant de t’étaler de tout ton long.",
        "Avec un soleil pareil aujourd’hui, cet aprèm j’étale toutes mes graines de réserve pour les sécher.",
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Un peu de pluie, c’est tout bénéfice ! Le ciel arrose à ma place, ça m’évite de me casser le dos.",
        "Mon imper, je l’ai taillé dans un vieux sac en toile : pas bien joli, mais costaud contre la pluie !",
        "Dès le premier coup de tonnerre, j’ai rentré tous les sacs de graines : pas une goutte dessus.",
        "J’ai aligné des seaux sous l’auvent pour récupérer l’eau de pluie, ça économise le puits demain !",
        "Impossible de travailler dans la boue, alors j’en profite sous l’abri pour resserrer mes vieilles houes.",
        "Bon, cette fois la terre a bien bu en profondeur, les pousses ont de quoi tenir plusieurs jours.",
        "Regarde où tu marches et évite la boue, sinon bonjour la flotte pour laver tes chaussures après !",
        "Ça tombe de plus en plus fort, je file prendre ma pelle pour dégager le fossé du champ.",
        "Eh bien, tu sors sous la flotte sans imper ?! Tiens, mets donc ma toile huilée sur ta tête !",
        "Une fois la pluie passée, la terre sera toute meuble : demain matin, moitié moins d’effort à bêcher !",
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          "L’eau, ça se verse pile au pied des pousses, pas question d’en perdre une seule goutte.",
          "Même si l’eau du puits ne coûte rien, c’est précieux, on l’économise comme le reste.",
          "Mmh, vu la teinte de la terre, cette rangée a son compte. Allez, on passe à la suivante.",
          "L’arrosage, c’est tout un dosage : trop d’eau, les racines pourrissent ; trop peu, tu perds ton temps !",
          "Ce vieil arrosoir avait un petit trou au fond, un bout de cire d’abeille et il repart comme neuf !",
          "Écarte-toi un peu, reste pas collé au bec, ce serait bête de tremper tes chaussures.",
          "Le plus malin, c’est d’arroser le soir quand le soleil tombe, l’eau ne s’évapore pas pour rien.",
          "Regarde comme elles filent bien droit, ces pousses… Ça valait le coup de se lever aux aurores.",
          "Zut, j’ai fait bouger le bras et renversé de l’eau sur le chemin… Quel gâchis, franchement.",
          "Je boucle vite fait ce grand carré, et on s’assoit souffler cinq minutes au bord du champ.",
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Pour te dire vrai, je voudrais bien {item} aujourd’hui… rien de plus, quoi.",
        "Mmh, il me manquerait bien {item}, mais bon, je suis trop radin pour me l’acheter.",
        "Si jamais tu passes dans le coin, tu pourrais me rapporter {item}, dis ?",
        "Je lorgne sur {item} depuis un moment… au fond j’en ai toujours envie.",
        "Mon vieux panier est réparé, maintenant il ne me manque plus que {item}.",
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "… Je t’ai mis un cadeau de côté, viens le prendre.",
        "Tiens, j’ai quelque chose pour toi, passe par ici.",
        "Ton cadeau t’attend sous la lampe, prends-le.",
        "… J’ai préparé un petit cadeau pour toi, accepte-le.",
        "Je t’attends ici… je ne t’ai pas encore remis ton cadeau.",
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "… Oui, te voilà.",
        "Toutes les lampes brillent bien au fond, ne t’en fais pas.",
        "Je viens de faire le tour des galeries, tout est calme.",
        "… Tu es encore passé aujourd’hui, ça fait plaisir.",
        "On entend un doux bruit d’eau dans la roche aujourd’hui.",
        "Ta jugulaire est un peu lâche, pense à bien la serrer.",
        "… Quand on écoute en silence, la pierre murmure un peu.",
        "Si tu es fatigué, assieds-toi un moment, rien ne presse.",
        "… J’ai changé la mèche de la lampe, elle éclaire bien mieux.",
        "Tu as un peu de poussière sur la joue… laisse-moi t’essuyer.",
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "… C’est pour moi ? Merci beaucoup.",
        "… Merci, tu sais, il me plaît beaucoup.",
        "Je le prends avec soin… merci à toi.",
        "… C’est gentil d’avoir pensé à moi, merci.",
        "Je vais le poser près de ma lampe, je le verrai en levant les yeux.",
        "… Quelle jolie couleur, j’aime beaucoup.",
        "Merci… je veux dire, je suis vraiment contente.",
        "… Je vais le garder précieusement, sois tranquille.",
        "Mmh, c’est tout doux en main… il me plaît vraiment.",
        "Merci… la prochaine fois, je t’emmènerai voir les cristaux qui brillent.",
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "… Oh ! C’est vraiment celui-là, alors.",
        "C’est bien lui… celui auquel je pensais tout le temps.",
        "… Tu t’en es vraiment souvenu, merci beaucoup.",
        "J’en avais envie depuis si longtemps… ça me fait tellement plaisir.",
        "… Laisse-moi le garder en main et l’admirer encore un peu.",
        "… Merci, vraiment, merci beaucoup à toi.",
        "Tout à l’heure, je le regarderai de tout près sous ma lampe.",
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
        "… Il fait si clair dehors, le soleil réchauffe doucement.",
        "Le vent est tout tiède sur le visage, c’est plus doux qu’au fond.",
        "… Le wagonnet roule d’un bon train aujourd’hui, c’est rassurant.",
        "Le grondement lointain des vagues ressemble un peu à l’écho des galeries.",
        "Un petit mouton a penché la tête pour me regarder tout à l’heure, il était sage.",
        "… Sortir marcher un peu comme ça, ça allège vraiment l’esprit.",
        "Le soleil brille si fort en sortant de la mine que je plisse un peu les yeux.",
        "Les nuages se reflètent doucement sur l’eau du bassin, ça berce.",
        "Tu te promènes aussi ? … Alors marchons un peu ensemble, tout doucement.",
        "… L’herbe est toute tendre sous les pieds, rien à voir avec la pierre au fond.",
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "… Il s’est mis à pleuvoir, l’air est tout frais.",
        "Les gouttes tombent doucement du bord de ma capuche.",
        "Avec cette pluie, je vais aller vérifier l’eau devant l’entrée.",
        "… Le bruit de la pluie qui tombe, c’est agréable à écouter au calme.",
        "Les dalles sont glissantes sous l’eau, marche tout doucement.",
        "J’ai bien protégé ma lampe sous son capot, l’eau ne rentrera pas.",
        "… Regarder l’eau glisser le long de la pente, ça m’apaise.",
        "Oh, tu es sorti sans imper… mets-toi vite à l’abri.",
        "Même s’il pleut dehors, au fond de la mine tout reste bien sec.",
        "… J’ai posé le pied dans une flaque, l’eau est toute fraîche.",
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "… J’aimerais vraiment {item} aujourd’hui.",
        "Au fait, je voudrais bien {item} ces temps-ci.",
        "… Si je pouvais avoir {item} aujourd’hui, ce serait bien.",
        "Il y a une petite place libre près de ma lampe… {item} irait si bien là.",
        "… Dis, si tu as un moment, tu pourrais m’apporter {item} ?",
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est posé sur la deuxième étagère à outils, prends-le en passant.",
        "Je t’ai préparé un cadeau, pense à passer me voir en remontant de la mine.",
        "Ton cadeau est tout prêt, passe le chercher avant la fin du service.",
        "À chacun son tour, hein : je t’ai préparé un cadeau, viens que je te le remette en main propre.",
        "Ton cadeau t’attend sur la table de la lampisterie, la porte n’est pas fermée, sers-toi.",
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà en bas ? Mets d’abord bien ton casque avant d’entrer, on ne rigole pas avec ça.",
        "La galerie trois prend un peu l’eau, je viens de la fermer, n’y mets pas les pieds.",
        "J’ai refait le plein d’huile de toutes les lampes, on a de quoi y voir clair toute la journée.",
        "La dernière fois, tu as bien remis l’outil à sa place sur le râtelier. C’est du bon boulot.",
        "Le septième raccord de rail avait pris du jeu, je l’ai resserré à la clé, ça ne bouge plus.",
        "Le vent souffle sec à l’entrée, reste pas là à prendre froid, viens donc causer dedans.",
        "Deux wagonnets de bon minerai de plus qu’hier aujourd’hui, la cadence tient bien.",
        "Je viens juste de finir ma ronde, prends un tabouret et souffle un peu avec moi.",
        "Tu dors assez ces temps-ci ? Tu as les yeux un peu cernés, va pas trop tirer sur la corde.",
        "Le verre de cette lanterne a pris une petite fêlure, je vais le remplacer cet après-midi.",
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Merci bien, attends juste que j’accroche cette lampe comme il faut.",
        "Je le prends, merci. C’est du travail propre et solide, j’apprécie.",
        "Merci à toi, je vais le garder à la lampisterie plutôt qu’au fond, histoire de ne pas l’abîmer.",
        "Je ne m’attendais vraiment pas à un cadeau de ta part… Merci beaucoup.",
        "Ça va drôlement me servir au quotidien, merci d’y avoir pensé.",
        "Il ne fallait pas faire de frais pour moi… mais franchement, ça me fait vraiment plaisir.",
        "Merci bien, je le mets en lieu sûr et je le regarderai tranquillement après le service.",
        "Mmh, ça tombe pile dans mes goûts, tu as vraiment l’œil, dis donc.",
        "Je l’accepte avec plaisir. La prochaine fois que tu descends au fond, je t’accompagne.",
        "Merci, hein. À passer mes journées sous terre, ça fait chaud au cœur qu’on pense à moi.",
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Tiens, mais c’est celui dont j’avais parlé ! Tu l’as vraiment gardé en tête, dis donc.",
        "Ça faisait deux mois que je le cherchais partout sans rien trouver… Merci infiniment !",
        "Laisse-moi deux secondes pour réaliser… Bon, là, tu m’as vraiment gâté.",
        "On ne me voit pas souvent sourire comme ça, mais aujourd’hui, je fais une exception.",
        "C’est exactement ce que j’avais en tête, et en plus c’est de la belle ouvrage.",
        "Tu as couru partout exprès pour me le dénicher ? Alors là, un immense merci.",
        "… Moi qui croyais que personne ne retiendrait une phrase dite en passant… Merci.",
        "Dès la fin du service ce soir, c’est la première chose que je vais sortir pour l’admirer.",
        "Je vérifie sous la lanterne… Oui, aucun doute, c’est bien lui !",
        "À vrai dire, avec ça entre les mains, j’ai presque envie de rire tout seul, tiens.",
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend bien au sec à la lampisterie, passe le prendre avant de rentrer.",
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Allez, le voilà entre tes mains, tiens-le bien fermement, hein.",
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je sors prendre un bol d’air, et la lumière du jour m’éblouit encore un peu.",
        "Le wagonnet plein vient de rentrer : je garde l’œil sur l’horaire, il est réglé comme une horloge.",
        "Regarde bien où tu marches au lieu de rêvasser, la cour aussi a ses petits trous.",
        "La brise qui monte de la mer est drôlement plus fraîche que les courants d’air de la mine.",
        "J’ai repéré une planche mal fixée à l’enclos en passant, je file prévenir l’élevage.",
        "Les travaux dehors, ce n’est pas trop mon rayon, mais regarder tout le monde s’affairer, c’est sympa.",
        "La lumière est allumée à l’Entrepôt, ils doivent être en train de faire les comptes.",
        "Même en plein jour, je garde ma lanterne à la main… sans elle, j’ai l’impression qu’il manque un truc.",
        "Tu fais une petite marche aussi ? C’est bien, évite juste de t’approcher de l’entrée de la mine.",
        "La terre au bord des champs est drôlement plus souple sous les bottes que la roche au fond.",
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Avec cette averse, je vais vérifier moi-même le fossé devant la mine, pas question de bâcler.",
        "Cet imper est fourni par la mine, du bon tissu épais : même sous un déluge, rien ne traverse.",
        "Quand les rails sont trempés, ça glisse vite, j’ai demandé de ralentir le wagonnet.",
        "Ne t’approche pas de l’entrée en marchant : avec la pluie, la pierraille se détache facilement.",
        "J’ai mis le capot de pluie sur ma lanterne, même en pleine bourrasque elle ne s’éteint pas.",
        "Au fond, la pluie fait un bruit sourd, mais ici dehors, ça sonne tout clair.",
        "Même si cette flaque n’a pas l’air profonde, contourne-la : on ne sait jamais ce qu’il y a dessous.",
        "Tant que la pluie ne s’arrête pas pour de bon, je reste monter la garde près de l’entrée.",
        "Rabats un peu la visière de ton imper, sinon le vent va te coller de l’eau plein le cou.",
        "Par un temps pareil, la règle c’est de descendre à deux pour la ronde, alors je descends avec.",
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Au fait, j’aimerais bien {item} aujourd’hui, mais rien ne presse, quand tu pourras.",
        "Je te glisse ça en passant : je cherche justement {item} ces temps-ci.",
        "Si je trouvais {item} après le service aujourd’hui, ma journée serait complète.",
        "Ça fait un bon moment que je cherche {item}, et aujourd’hui encore j’y repense.",
        "À côté de la lanterne à la lampisterie, il manque juste {item} pour que ce soit nickel.",
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, viens chercher ton cadeau ! Je te parie qu’il bat le tien à plate couture !",
        "J’ai déjà choisi ton cadeau, ramène-toi vite, et interdiction de dire qu’il te déplaît !",
        "Cette fois c’est moi qui dégaine en premier ! Essaie de faire mieux la prochaine fois !",
        "Hé, halte-là ! Tu files où comme ça sans prendre ton cadeau ?",
        "Ton cadeau est posé près des filets, dépêche-toi avant que les mouettes le piquent !",
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Oh, te voilà ! Six filets relevés ce matin, devine combien de plus qu’hier !",
        "Hé, chiche qu’on parie qui reconnaît ce poisson en premier ?",
        "Pousse-toi, je gère ! Un filet aussi lourd, tu ne le soulèverais jamais !",
        "Ha ha, le vieux de l’est m’a battue hier, mais aujourd’hui j’ai pris ma revanche !",
        "La houle tape fort aujourd’hui, cramponne-toi bien, sinon je rigole si tu tombes à l’eau !",
        "Mate un peu mes mains, couvertes de traces de cordes… De vraies médailles, ha ha !",
        "Tu tombes à pic ! Allez, mets-y du tien, on hisse cette corde d’ancre ensemble !",
        "Les bancs de poissons sont plus dodus les uns que les autres aujourd’hui, tu vas voir ça !",
        "Deux allers-retours à la nage dès l’aube ce matin ! Alors, tu suis le rythme ?",
        "Hein, qui a amarré ce bateau de travers ?! … Ha ha, bon d’accord, c’est sûrement moi !",
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Top ! Je ne fais pas de chichis, je le prends direct !",
        "Ha ha, dis donc, tu sais drôlement bien choisir, c’est tout à fait mon genre !",
        "Merci ! Allez, je t’accorde cette manche, mais je prends ma revanche au prochain tour !",
        "Superbe, ça ! Je file tout de suite le montrer aux filles sur le quai !",
        "Hé, tu me prends par surprise avec un cadeau, je ne sais même plus quoi répondre !",
        "Adopté ! Mais tiens-toi prêt, la prochaine fois je te sors encore mieux !",
        "Chapeau, tu as un œil redoutable pour les cadeaux, je m’incline !",
        "Merci beaucoup ! J’ai les mains toutes trempées, glisse-le-moi dans la poche, allez !",
        "À être aussi sympa, tu vas finir par me faire rougir… Hé hé, je blague !",
        "Franchement, génial ! Il me plaît énormément, celui-là !",
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh, c’est lui, c’est vraiment lui ! Mais où t’as bien pu me le dénicher ?!",
        "Ha ha ha ! Bon, j’avoue ma défaite, tu l’as trouvé avant moi !",
        "Bouge pas, laisse-moi pousser un grand cri face à la mer… Trop bien !",
        "J’ai retourné la terre entière toute la saison pour le trouver, t’es vraiment balaise !",
        "OK, je m’incline : côté cadeaux, tu es plus fort que moi, y a pas photo !",
        "Hé, je ne pleure pas, hein ! C’est juste le vent du large qui pique les yeux !",
        "Tu as vraiment retenu ce que je réclamais à tue-tête l’autre fois ?",
        "Génial ! Ce soir au quai, c’est ma tournée, personne ne touche à l’addition !",
        "Je l’accroche en plein sur la proue pour que tout le port l’admire !",
        "Merci infiniment ! … Hé, pour une fois, tu m’as vraiment cloué le bec !",
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend bien ici, ramène-toi vite le prendre !",
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien ! Et s’il te plaît, dis-le bien fort que tout le monde l’entende, ha ha !",
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même pour se balader, on fait la course ! Au premier qui fait le tour de la cour, top départ !",
        "Regarde-moi cette mer ! Ces grandes vagues blanches qui claquent, ça donne la pêche !",
        "Une mouette culottée voulait piquer mon biscuit, je lui ai lancé un regard noir, elle a filé !",
        "Le plus gros poisson du bassin, je l’ai baptisé « Chef », ça claque, non ?",
        "Ha ha, j’ai fait la course avec un mouton près de l’enclos : même à quatre pattes, je le bats !",
        "Le soleil tape juste comme il faut aujourd’hui, après le boulot je pique une tête en mer !",
        "Hé, tu te traînes ou tu cogites sur un gros projet, dis donc ?",
        "Regarde ce wagonnet qui avance au ralenti… même avec un panier de poissons sur le dos, je le double !",
        "J’ai la voix qui porte le plus loin de tout le manoir, si quelqu’un doute, qu’il vienne tester !",
        "Le vent arrive droit du large aujourd’hui, avec cette bonne odeur salée, j’adore !",
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Un imper, c’est pour les poules mouillées… Bon d’accord, j’en ai mis un moi aussi, ha ha !",
        "Tu appelles ça de la pluie ? Comparé aux grains en pleine mer, c’est rien du tout !",
        "Regarde cette énorme flaque devant nous ! On parie qui saute le plus loin ?",
        "Dès qu’il pleut, les poissons remontent respirer, on attendra l’accalmie pour relever les filets.",
        "Écoute les gouttes qui claquent sur la mer… on dirait qu’elle applaudit pour nous encourager !",
        "T’inquiète, j’ai vérifié les amarres de tous les bateaux au quai, pas un seul n’a bougé !",
        "Ha ha, t’es trempé jusqu’aux os ! On dirait que c’est toi qui reviens de la pêche, dis donc !",
        "Bloquée à terre à cause de cette flotte… ça me démange de reprendre la mer !",
        "Le vent m’a déjà arraché ma capuche deux fois, à la troisième je plonge la rattraper !",
        "Dès que la pluie cesse, concours de ramassage de coquillages ! La plage va être pleine !",
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table, à table ! Allez les petits, nagez vite, au premier qui chope la première bouchée !",
          "Regarde le plus malin qui rafle encore la mise ! Ha ha, même caractère que moi !",
          "Regarde-moi ce lancer au loin… Hé, personne ne balance aussi loin que moi, avoue !",
          "Les traînards derrière, venez pas râler après si vous avez encore faim, hein !",
          "Waouh, l’eau bouillonne de bouches ouvertes, plus d’animation qu’au marché du quai !",
          "Tu veux jeter une poignée ? Allez, on voit qui attire le plus de poissons à ses pieds !",
          "Mangez de bon appétit, devenez bien gros et costauds pour faire ma fierté !",
          "Ha ha, un coup de queue en pleine figure ! Il a du répondant, ce petit diable !",
          "On balance pas tout d’un coup : je garde toujours une poignée pour les timides au fond.",
          "Regarde-les se battre pour la moindre miette, on dirait moi en pleine compétition !",
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          "Regarde, le bouchon coule ! … Oh non, c’était juste le vent, ce coup-là compte pas !",
          "Je n’ai jamais perdu à la pêche, et c’est pas aujourd’hui que ça va commencer !",
          "Chut… pas un bruit, je vois une ombre sous l’eau, c’est sûrement un gros morceau !",
          "Le vent de face couche toute ma ligne… Tant mieux, ça montre le vrai savoir-faire !",
          "Attendre qu’un poisson morde, c’est pire qu’attendre quelqu’un… Allez, mords donc !",
          "Prends une canne et assieds-toi là ! Au premier qui sort un gros, le perdant paie le dîner !",
          "Pff, si je rentre bredouille sur ce coup, je campe ici une heure de plus, parole !",
          "Ha ha, ça mord ! Tiens le seau bien droit, reste pas planté à regarder !",
          "Je viens de mettre un appât tout frais, cette manche-là, elle est dans la poche !",
          "Les vagues m’éclaboussent les pieds, c’est frais et vivifiant ! De quoi réveiller les poissons aussi !",
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Hé, aujourd’hui j’ai jeté mon dévolu sur {item} ! Le premier qui me le trouve a gagné !",
        "On parie ? Chrono en main pour voir en combien de temps tu me déniches {item} !",
        "Aujourd’hui, je veux absolument {item} ! Alors, j’ai crié assez fort pour toi ?",
        "Une fois les filets relevés, tomber sur {item}, ce serait le bonheur absolu !",
        "Franchement, j’ai pensé à {item} toute la journée… j’avoue, je suis battue d’avance !",
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Je couve ton cadeau depuis un moment : si tu tardes encore, je le file aux poissons !",
        "Viens donc prendre ton cadeau, ma rame plie déjà à force de le porter.",
        "Ton cadeau est bien au sec dans la cabine, pas une goutte d’eau de mer dessus, promis.",
        "Arrête de te planquer, ce cadeau est rien que pour toi, et promis, il ne mord pas !",
        "Hé, ton cadeau bronze sur mon pont, passe donc le récupérer avant qu’il prenne un coup de soleil !",
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tiens, te voilà ! Entre nous, les poissons ont l’air encore plus paresseux que moi aujourd’hui.",
        "J’ai parié avec les gars de l’équipage que tu passerais au quai… Hé hé, j’ai gagné !",
        "Oups, gaffe à ma rame ! … Je t’ai pas assommé, au moins ? Tant mieux, ha ha !",
        "Le vent souffle tellement fort aujourd’hui que j’ai failli me faire ramener à terre en ramant, ha ha !",
        "Mate un peu ce grand bateau à quai : trois jours de couture sur la voile, elle a de l’allure, non ?",
        "Viens, je te sors une blague toute fraîche… Euh non, laisse tomber, je te l’ai déjà faite hier.",
        "Oh, ça mord ! … Bah, une touffe d’algues, fausse joie encore une fois.",
        "Tu le maîtrises enfin, le nœud marin de la dernière fois ? Tends les mains, on révise.",
        "Un gars de l’équipage m’a glissé une demi-galette chaude en poche ce matin, quels braves types !",
        "Dis donc, t’as encore pris des couleurs, non ? Ha ha, nous voilà pile de la même teinte !",
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est pour moi ? Eh bien, je me suis vraiment levé du bon pied ce matin !",
        "Merci, merci ! Sans blague, j’ai toujours du mal à gérer quand on est si gentil avec moi.",
        "Attends, je pose ma rame et je le prends à deux mains, histoire d’y mettre tout mon cœur.",
        "Hé, pas mal du tout ! Cent fois mieux que la vieille botte que j’ai pêchée la semaine dernière !",
        "Merci beaucoup… Là je suis sérieux, pas de blague cette fois. Vraiment.",
        "Puisque ça vient de toi, je le mets bien en vue dans la cabine pour le voir à chaque sortie.",
        "Hé les gars, approchez un peu voir le trésor qu’on vient de m’offrir !",
        "Ha ha, en te voyant arriver j’ai cru que tu venais m’emprunter de quoi payer un verre, tu m’as fait peur !",
        "Allez, je l’accepte sans me faire prier. Merci vraiment, ça me touche.",
        "Me voilà encore bon pour te devoir une grande marmite de soupe de poisson, tu passes quand tu veux !",
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Sans blague ?! C’est vraiment lui ?! Mais où t’as été me pêcher un truc pareil ?!",
        "Oh là là, tu m’as scotché sur place, je ne sais même plus quoi te dire, moi.",
        "C’est un comble : d’habitude j’ai la langue bien pendue, et là je reste sans voix…",
        "J’en ai tellement parlé tous les jours que l’équipage en avait les oreilles qui sifflaient !",
        "Vite, fais voir de plus près… Incroyable, c’est vraiment celui dont je rêvais !",
        "Ce soir, soupe de poisson offerte pour tout le quai ! C’est moi qui régale tout le monde !",
        "Tu essaies de me faire verser ma larme ou quoi ? Le vent du port pique déjà bien assez les yeux.",
        "Je vais l’accrocher pile à la proue du bateau, ce sera mon porte-bonheur en mer !",
        "Bon, j’arrête les vannes deux secondes pour te le dire franchement : un immense merci.",
        "Regarde-moi ce sourire idiot que j’ai, j’ai failli en lâcher ma rame dans l’eau !",
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est bien rangé au sec dans la cabine, pense à passer le prendre.",
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu le tiens bien ? Fais attention en repartant, va pas glisser à l’eau avec !",
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je viens me dégourdir les jambes à terre, j’ai laissé ma rame se reposer à bord après sa matinée.",
        "Hé, regarde ce mouton près de la barrière : même regard dans le vide que mon équipier, ha ha !",
        "La mer est plate comme une grande crêpe sortie de la poêle, ça me donnerait presque faim !",
        "Écoute le wagonnet qui repasse en tintant… bien plus ponctuel que mes blagues, ha ha !",
        "Marcher sur la terre ferme, c’est quand même plus stable que sur un pont qui tangue, ha ha !",
        "Tout à l’heure près du bassin, les poissons me fixaient tous comme si je leur devais de l’argent !",
        "J’ai trouvé le début d’une super blague, il me manque juste la chute… Je te la raconte plus tard !",
        "Passe devant pour me guider, sinon je vais encore rêvasser et finir au bord de la mer.",
        "Un bon petit bain de soleil, ça redonne du cœur à l’ouvrage avant de retourner ravauder les filets.",
        "Regarde ces deux mouettes qui se crêpent le chignon au quai… J’interviens ? Non, je perdrais !",
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Les poissons dans l’eau, moi sous la pluie… dans tous les cas, tout le monde est trempé, ha ha !",
        "J’ai emprunté cet imper en urgence à un gars de l’équipage, il empeste le poisson salé, approche pas trop !",
        "Impossible de sortir en mer par ce temps, l’équipage doit être dans la cale à jouer aux cartes.",
        "Aïe, ma capuche a un petit trou, il pleut presque autant dans mon cou que dehors !",
        "Écoute cette averse qui crépite, on dirait quelqu’un qui verse un sac de haricots sur le pont.",
        "Sauter dans les flaques ? J’ai déjà assez pataugé en mer toute ma vie, je préfère contourner !",
        "L’averse a l’air costaude, mais j’ai fait un double nœud à chaque bateau du quai, rien ne bougera.",
        "Le top avec la pluie pour mes mauvaises blagues, c’est que le bruit couvre les silences gênants !",
        "T’as pas pris de parapluie ? Glisse-toi sous mon imper… Oups, c’est un peu juste pour deux, hein !",
        "Quand la pluie s’arrête, on file ramasser des coquillages : je connais tous les meilleurs rochers !",
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          "À table, à table ! En rang tout le monde, et on ne joue pas des nageoires pour doubler !",
          "Regarde ce gros malin qui rafle encore la première bouchée… Faudrait penser au régime, mon pote !",
          "Une petite poignée dans l’eau, et tout le bassin se met à bouillir comme une marmite, ha ha !",
          "À les voir tous bouche bée comme ça, on dirait moi quand la cloche du repas sonne !",
          "Avalez doucement, hein : si vous vous coincez une arête, personne ne va venir vous taper dans le dos !",
          "Entre nous, j’ai goûté ce nouvel appât tout à l’heure… Hé hé, je blague, pas fou non plus !",
          "Les timides qui restent planqués dans le coin, tenez, quelques poignées de plus pour vous.",
          "Mangez bien et grandissez vite, mais ne m’oubliez pas quand vous serez devenus des géants !",
          "Tu veux goûter au plaisir de les nourrir ? Garde la main haute, quand ils ont faim ils mordillent !",
          "Franchement, ceux du bassin sont bien plus cools qu’en mer : un coup de voix et tout le monde radine !",
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          "Regarde, le bouchon plonge… Oh non, fausse alerte, c’est juste la houle qui s’amuse.",
          "La pêche, officiellement on pêche la patience… et officieusement, un bon dîner tout frais !",
          "Avec ce vent de fou, c’est mon vieux chapeau qui va finir par se faire pêcher, ha ha !",
          "La dernière fois j’ai sorti une vieille botte, aujourd’hui j’essaie d’avoir la paire, tu me suis ?",
          "Chut… les poissons ont l’ouïe fine là-dessous, on baisse un peu le ton pour causer.",
          "La ligne est bien lancée, maintenant c’est aux poissons là-dessous de s’impatienter !",
          "Assieds-toi sur ce rocher plus haut, tu seras au sec même si les vagues cognent.",
          "C’est un gars de l’équipage qui m’a refilé cette canne : si je rentre bredouille, c’est sa faute !",
          "Attendre que ça morde, c’est le meilleur moment pour sortir une bonne blague… Ça te tente ?",
          "Si la chance me sourit et que je sors un beau gros poisson, moitié-moitié sur la soupe ce soir !",
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Tiens, une bonne blague : j’ai crié {item} en rêvant cette nuit… Hé, c’est même pas une blague !",
        "Si je recevais {item} aujourd’hui, je rigolerais tellement que le bateau tanguerait tout seul !",
        "Tout l’équipage du quai sait que je veux {item}, il ne manquait plus que toi !",
        "Rien que d’imaginer {item}… ça fait encore plus plaisir que de sortir un énorme poisson !",
        "Allez, sans rire pour une fois : aujourd’hui, j’aimerais vraiment bien {item}.",
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, ton cadeau t’attend sur l’établi, viens vite le prendre !",
        "Allez, file chercher ton cadeau, j’ai le prochain lot à surveiller !",
        "Ton cadeau est prêt depuis un bail ! Deux pas et c’est réglé, passe le prendre.",
        "Tiens, ton cadeau ! J’ai pris les mesures moi-même, ça tombe pile-poil !",
        "Hé, ton cadeau est là ! Ne m’oblige pas à te courir après pour te le donner, hein !",
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ? Attends que je finisse cette mesure… Hop, c’est bon, je t’écoute !",
        "La machine deux faisait encore sa tête de mule, mais à force de la démonter, elle file droit !",
        "Minute, minute ! Ça colle pas du tout, cette cote : il manque bien deux crans !",
        "Allez, dis-moi vite ce qui t’amène, j’ai trois pièces urgentes sur le feu !",
        "Mais qui m’a encore piqué mon pied à coulisse ? Jamais personne pour ranger !",
        "Regarde-moi cette dent toute lisse… Pas le choix, va falloir la changer vite fait.",
        "Ouh là, j’ai failli me pincer les doigts ! Dis donc, c’est passé à un cheveu !",
        "Déjeuner ? Pas encore eu le temps, on verra ça une fois ce lot bouclé !",
        "Tu vois cet écrou ? Pas serré du tout ! Faut pas bâcler ce genre de détail, hein.",
        "Ah, tu tombes à pic ! File-moi un coup de main, tiens cette planche deux secondes !",
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est pour moi ? Super, merci beaucoup !",
        "Hé, j’ai plein d’huile sur les mains ! Pose-le à côté, je le prends dès que je m’essuie.",
        "Tiens, pas mal du tout ça ! Rien qu’à le voir, ça a l’air drôlement pratique !",
        "Merci, merci ! Bon, je l’ouvre tout de suite pour voir, hein !",
        "Dis donc, quelle belle finition ! Franchement, merci beaucoup !",
        "Incroyable ! Mais comment t’as deviné que c’est pile ce qui me manquait ?",
        "Merci ! La prochaine fois que tu passes, je te montre comment régler les engrenages !",
        "Allez, c’est dans la poche ! Reste pas les bras croisés, viens me filer un coup de main !",
        "Ha ha, un cadeau rien que pour moi ? Fallait pas faire tant de manières, voyons !",
        "Hop, je le mets sous clé dans ma caisse à outils, là au moins il risque rien !",
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oui, oui, c’est pile celui-là ! J’avais pris les mesures, au millimètre près !",
        "Mais comment t’as su ?! J’en avais juste glissé un mot en passant, dis donc !",
        "Bouge pas, je m’essuie vite les mains… Voilà, allez, donne-moi ça !",
        "Waouh, génial ! Ça faisait un sacré bout de temps que j’en avais envie !",
        "Bon, j’avoue, j’ai eu tort : je croyais que ça t’était passé au-dessus de la tête !",
        "Allez, cinq minutes de pause sur l’ouvrage, que je profite de ma bonne humeur !",
        "Merci, merci ! Tu m’évites un sacré déplacement sur ce coup-là !",
        "Ha ha, je suis tellement contente que je ne sais plus quoi faire de mes mains !",
        "Chapeau bas, là tu m’épates ! Allez, cette fois je m’incline !",
        "Nickel ! Pas question d’attendre, je m’en sers dès ce soir !",
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est prêt depuis un moment, viens vite le chercher !",
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien en main ? Allez, au boulot, on file à la suite !",
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je me dégourdis vite fait les jambes et j’y retourne, le boulot m’attend !",
        "Elle fait combien de large, cette allée… Un mètre vingt à vue de nez ? Je mesurerai.",
        "Le wagonnet a une roue voilée, tu entends ce clac-clac ? Ça m’agace rien qu’à l’oreille.",
        "Le cadre de l’enclos penche drôlement, ça me chiffonne : va falloir redresser ça vite fait.",
        "Allez, presse un peu le pas ! Même en balade, faut garder un bon rythme, quoi !",
        "Cinq minutes au soleil et je rentre, mes mains me démangent déjà de reprendre mes outils !",
        "On m’a dit qu’un nouveau lot sort de l’Entrepôt, je file jeter un œil à la qualité !",
        "Quel vent de dingue près de la mer ! Mon plan a failli s’envoler tout à l’heure !",
        "Voyons si cette bordure est droite… Mouais, plutôt propre, à deux crans près ça passe !",
        "Reste pas planté à me regarder, allez, suis-moi ! On causera en marchant.",
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! Faut bien fermer les fenêtres de la Préparation, pas question que le bois prenne l’eau !",
        "Elles sont interminables, ces manches d’imper ! J’ai fait deux revers et ça me gêne encore !",
        "Dis donc, quelle mare ici… Faudra élargir la rigole d’un bon pouce, pas le choix.",
        "Mon plan est planqué sous mon imper : s’il prend ne serait-ce qu’une goutte, je râle !",
        "Tout ramollit sous la pluie, ça me met les nerfs ! Je fais deux tours pour souffler un coup.",
        "Hé, mets pas le pied dans cette flaque ! Elle est plus profonde que tes bottes, j’ai mesuré !",
        "Vu comme ça tombe dru, c’est pas près de s’arrêter de sitôt, hein !",
        "Parle plus fort, allez ! Avec ce vacarme de pluie, j’entends pas un mot !",
        "Mes chaussures sont trempées… Bah, je change de paire et j’y retourne, pas de temps à perdre !",
        "Par ce temps humide, les machines rouillent vite : une bonne couche d’huile en plus, c’est noté !",
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Moi je tourne pas autour du pot : aujourd’hui, je veux {item} !",
        "Il me manque juste {item} pour boucler ça vite fait bien fait !",
        "{item} ! J’ai déjà pris toutes mes mesures, il ne manque plus que ça !",
        "On cause en marchant : aujourd’hui, je voudrais {item}, tu retiens bien, hein ?",
        "Avec {item} sous la main, je te promets que j’irais deux fois plus vite !",
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est tout prêt, passe le chercher quand tu auras un petit moment.",
        "Je t’ai mis un cadeau de côté, il t’attend tranquillement au bord de l’établi.",
        "Ton cadeau est fin prêt, tu sais. Rien ne presse, viens quand ça t’arrange.",
        "La prochaine fois que tu passes par ici, pense bien à repartir avec ton cadeau, hein.",
        "J’ai un cadeau que j’aimerais vraiment te remettre, je t’attends ici tranquillement.",
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ? Assieds-toi un instant, je termine juste ce dernier petit coup de maillet.",
        "Tu vois cette petite fente ? Deux coups tout doux et elle se referme nickel.",
        "Pas question de brusquer cette étape, on prend notre temps… Regarde bien comment je fais.",
        "Le bois est un peu humide aujourd’hui, il va falloir le laisser sécher avant d’y toucher.",
        "Si tu veux apprendre, rien ne presse : tiens d’abord le maillet bien souple, sans crisper la main.",
        "Oh, j’ai un peu raté cette pièce… Bah, pas grave du tout, on recommence tranquillement.",
        "J’ai bien affûté la lame ce matin, tu verrais comme elle glisse toute seule maintenant.",
        "Écoute ce bruit un peu sourd quand on tape : ça veut dire que la pièce n’est pas encore en place.",
        "J’ai pris patience et refait ce tenon trois fois, et là enfin, la troisième est la bonne.",
        "Si tu fatigues un peu, viens souffler ici, j’ai justement du thé tout chaud.",
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Merci beaucoup, laisse-moi d’abord poser mon maillet.",
        "Tiens, quelle finesse dans les détails… C’est fait à la main, pas vrai ?",
        "Merci vraiment, tu sais : je vais m’en servir très souvent, c’est sûr.",
        "Tu as toujours un goût très sûr pour choisir, celui-là me plaît beaucoup.",
        "Attends une petite seconde, j’enlève d’abord toute la sciure de mes mains.",
        "Merci beaucoup… J’ai peu l’habitude qu’on m’offre des choses, je ne sais pas trop faire de beaux discours.",
        "Je vais le poser près de l’établi, comme ça je le verrai rien qu’en levant les yeux.",
        "Ah oui, c’est vraiment du bel ouvrage, merci de tout cœur.",
        "Tu as fait le déplacement exprès pour ça ? Repose-toi un peu avant de repartir, allez.",
        "Alors je l’accepte avec joie, et la prochaine fois, je te bricolerai un petit quelque chose moi-même.",
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Mais c’est celui dont j’avais parlé en passant… Tu t’en es vraiment souvenu !",
        "Ça faisait tellement longtemps que j’y pensais… Je ne sais même plus comment te remercier.",
        "Ne file pas tout de suite, laisse-moi prendre le temps de l’admirer de près.",
        "Regarde-moi ce travail solide, ça se voit au premier coup d’œil que c’est de la belle ouvrage.",
        "Moi qui comptais mettre de côté petit à petit pour l’avoir… Quelle belle surprise, vraiment.",
        "Oh là là… Je suis tellement content que les mots ne veulent plus sortir.",
        "Allez, on met l’ouvrage de côté un moment, j’ai juste envie de profiter de cette merveille.",
        "Mais comment as-tu réussi à le dénicher ? Ça a dû te demander un sacré travail.",
        "Je vais en prendre grand soin pendant très longtemps, merci vraiment.",
        "Tu sais, ça me fait encore plus chaud au cœur que de réussir une belle pièce de mes mains.",
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend tranquillement sur l’établi, viens le prendre quand tu peux.",
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu le tiens bien ? Fais attention en chemin à ne pas le cogner, hein.",
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je fais un petit tour sans but : poser l’ouvrage un instant, ça aide à y voir plus clair.",
        "Regarde cette barrière là-bas, les lattes sont si régulières… Celui qui l’a posée avait de la patience.",
        "Les roues du wagonnet sont en bois cerclé de fer, tu vois ? J’aimerais bien les démonter un jour pour voir.",
        "Avec ce vent du large, le bois prend vite l’humidité, c’est bon à garder en tête.",
        "Allons-y tranquillement, rien ne nous presse : la cour ne va pas s’envoler, hein.",
        "Cette branche pousse vraiment bien, elle ferait un super manche de maillet… mais c’est trop tôt pour couper.",
        "Tu marches d’un pas bien plus posé qu’à ton arrivée, ça fait plaisir à voir.",
        "La porte de l’Entrepôt grince un peu, mais elle n’est pas abîmée, il lui manque juste un peu d’huile.",
        "J’aime bien compter mes pas en silence quand je marche, ça m’apaise tout de suite.",
        "Tiens, les moutons ont grignoté un coin de l’enclos… Même eux savent reconnaître le bon bois !",
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut, mais heureusement j’ai bien couvert tout le bois de la Préparation dès hier.",
        "Un imper neuf, c’est toujours un peu raide au début, mais ça finit par s’assouplir, comme un maillet.",
        "Écoute bien : la pluie ne fait pas du tout le même bruit sur le bois que sur la pierre, tu remarques ?",
        "Il fait trop humide pour raboter aujourd’hui, je vais plutôt me consacrer au travail fin.",
        "Marche doucement, hein : avec la mousse sur les dalles, on a vite fait de glisser.",
        "Tu vois comme l’eau file vers l’est ? Ça montre que le terrain penche un petit peu de ce côté.",
        "Par une petite pluie pareille, c’est idéal pour s’asseoir et raconter une histoire tranquillement depuis le début.",
        "Le bas de mon imper a pris un peu d’eau, mais pas de souci, un coup près du feu et ce sera sec.",
        "Tu n’as pas un peu froid ? J’ai allumé mon petit poêle, passe te réchauffer quand tu veux.",
        "Le bois va encore gonfler un peu après la pluie, mieux vaut attendre deux jours avant de coller.",
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Commençons par le début : aujourd’hui, j’aimerais bien {item}, tu vois.",
        "J’aimerais bien avoir {item} sous les yeux pour en admirer la fabrication.",
        "Entre deux coups de maillet, c’est {item} qui me trotte en tête.",
        "Rien ne presse, hein, mais si tu as le temps aujourd’hui, tu pourrais m’apporter {item} ?",
        "Au fond, c’est tout simple : aujourd’hui, j’aimerais bien {item}.",
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est bien emballé et tout propre, tu peux venir le prendre sans crainte.",
        "Je t’ai préparé un cadeau, mais pense bien à t’essuyer les mains avant de le prendre, hein.",
        "Ton cadeau est posé sur l’étagère du haut, sans un grain de poussière, va vite le chercher.",
        "J’ai bien rangé le cadeau que je t’ai préparé, passe donc le récupérer quand tu as un moment.",
        "Je l’ai gardé bien à l’abri sous la cloche, tu n’auras qu’à la soulever en arrivant.",
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Reste plutôt là pour me parler, tu risques de te couvrir de cendres près du fourneau.",
        "Je viens enfin de finir d’astiquer l’établi… Regarde comme ça brille, on se voit presque dedans.",
        "Dis donc, les matières d’aujourd’hui sont étonnamment propres, c’est assez rare pour être noté.",
        "Oh là là, tu as de la poussière sur la manche… Ne va surtout pas la secouer ici, hein !",
        "Voilà encore de la buée sur mes lunettes… Attends que je les essuie bien avant qu’on parle.",
        "Le mélange de ce matin me paraissait trouble, impossible de supporter ça : j’ai tout recommencé.",
        "Bon, tu avais quelque chose à me demander ? Je t’écoute, vas-y.",
        "Tu t’es bien lavé les mains avant d’entrer ? Si elles sont propres, approche donc voir.",
        "Regarde-moi cette couleur toute limpide… Franchement, je suis ravie du résultat.",
        "Impossible de ravoir ce chiffon tout blanc, il va vraiment falloir que j’en prenne un neuf.",
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? L’emballage est impeccable, dis donc… merci beaucoup.",
        "Eh bien, ça me plaît vraiment beaucoup, tu sais. Merci à toi.",
        "Merci ! Je le range tout de suite dans mon armoire, là au moins la poussière n’entre pas.",
        "Attends une petite seconde, laisse-moi d’abord retirer mes gants pleins de poussière.",
        "C’est toi qui l’as choisi exprès ? Tu as bon goût, franchement, ça me correspond bien.",
        "Merci vraiment. Je ne suis pas très douée pour les compliments, mais ça me fait très plaisir.",
        "Quelle jolie couleur, si nette et si pure… Rien qu’à la voir, ça fait du bien.",
        "Approche-le un peu que je regarde… Pas la moindre trace, c’est vraiment impeccable.",
        "Voyons… oui, il est vraiment très joli, il me plaît beaucoup.",
        "Merci bien ! La prochaine fois que tu passes, je te ferai la faveur de regarder la sortie du four.",
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Mais… c’est exactement ce que je désirais depuis si longtemps !",
        "Pas un seul défaut à signaler… Où donc as-tu réussi à en trouver un aussi impeccable ?",
        "Attends, ne me le tends pas tout de suite ! Il faut d’abord que je m’essuie parfaitement les mains.",
        "Je vais le poser dans la case la plus propre de mon armoire, et interdiction absolue d’y toucher.",
        "J’en ai à peine glissé un mot une fois… Tu t’en es vraiment souvenu ?",
        "Regarde comme c’est limpide à la lumière… C’est exactement comme je me l’imaginais !",
        "Tant pis pour les lunettes, je les enlève : on l’admire tellement mieux sans rien devant les yeux.",
        "Hein, j’ai souri ? … Bon, c’est bien possible que je n’aie pas pu m’en empêcher.",
        "Je vais veiller dessus comme sur un trésor, personne d’autre n’a intérêt à y mettre les doigts.",
        "Merci mille fois ! Tant pis pour le fourneau aujourd’hui, j’ai juste envie de l’admirer au calme.",
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est bien essuyé et rangé au propre, passe le chercher quand tu veux.",
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien, hein, et tâche de ne pas le couvrir de poussière en chemin.",
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Après avoir astiqué la Fabrication toute la matinée, ça fait quand même du bien de prendre l’air.",
        "La cour est plutôt bien tenue… bon, à part cette feuille morte dans le coin qui me gêne un peu.",
        "Le wagonnet soulève toujours un nuage de poussière, évitons de marcher juste derrière.",
        "Ce vent marin est plein d’embruns salés, il va encore falloir que je nettoie mes lunettes en rentrant.",
        "Les moutons sont mignons, c’est vrai… dommage qu’ils se collent toujours de la boue dans la laine.",
        "L’eau du bassin est tellement claire… J’aime vraiment tout ce qui est net et limpide comme ça.",
        "Attention, tu as de la boue sous les semelles… Ne va pas marcher juste là où je viens de passer, hein.",
        "Avec un si beau soleil, j’en profite pour m’aérer un peu… et faire sécher mon chiffon en passant.",
        "Je fais juste un petit tour pour souffler, il faut vite que je retourne ranger la Fabrication.",
        "Tu vois cette dalle bien lisse ? Avec un bon coup de chiffon, elle brillerait comme un miroir.",
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut, et toute la poussière dans l’air est enfin lavée… Franchement, c’est très agréable.",
        "Cet imper est tout neuf, et j’ai même pris soin de l’essuyer dedans et dehors hier soir.",
        "Oh non, une éclaboussure de boue sur le bas de mon imper… Je vais devoir frotter ça dès que je rentre.",
        "Avec toute cette humidité, les traces d’eau s’accrochent vite : je devrai repasser un coup sur le fourneau.",
        "Regarde où tu mets les pieds, il y a des flaques devant… Oui, c’est bien à toi que je parle.",
        "Cette eau de pluie a l’air bien claire, j’en recueillerai un peu pour rincer mes ustensiles.",
        "Mes lunettes sont couvertes de gouttes, j’y vois tout trouble pour marcher.",
        "Le bruit de la pluie est si doux et paisible… Finalement, ça ne me déplaît pas du tout.",
        "J’ai quand même ramené un peu de boue sous mes semelles… Il va falloir un paillasson devant l’atelier.",
        "Dès que l’averse s’arrêtera, la cour sera propre comme un sou neuf, j’ai hâte de voir ça.",
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Au fait, j’aimerais bien {item} aujourd’hui, mais tout propre, sans une trace, hein.",
        "La case la plus propre de mon étagère est encore libre, elle attend justement {item}.",
        "Si c’est {item}, ça doit briller merveilleusement bien à la lumière, tu vois.",
        "Je viens de faire reluire le fourneau, et voilà que j’ai {item} en tête maintenant.",
        "Si jamais tu as {item}, garde-le bien à l’abri et ne laisse personne mettre les doigts dessus.",
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt depuis un bail ! C’est moi qui l’ai choisi, alors niveau qualité, c’est garanti !",
        "Viens donc chercher ton cadeau, j’ai vérifié la finition moi-même, rien à redire !",
        "Ton cadeau t’attend juste à côté du filtre, passe donc le récupérer.",
        "Tiens, prends ton cadeau ! Crois-moi, c’est de la vraie belle ouvrage, pas de la camelote.",
        "Moi aussi je t’ai mis un cadeau de côté, allez, viens le chercher !",
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ? Ça tombe bien, ouvre grand les yeux et regarde comment on règle une vraie flamme !",
        "Regarde-moi ce filtrat, il est limpide ou pas ? Allez, dis-moi si ton œil s’est affûté !",
        "Cette cuvée-là est encore meilleure qu’hier, tu vois un peu où est le tour de main ?",
        "Bah, voilà encore un trou dans mon gant… Il va falloir que je reprise ça tout à l’heure.",
        "Hier, un amateur m’a sorti que mon savoir-faire tenait de la chance… Pff, qu’est-ce qu’il y connaît !",
        "Tu veux apprendre le vrai métier ? Ne touche à rien d’abord, regarde-moi faire trois fois de suite !",
        "Un rien d’écart sur la flamme, et tout le goût part de travers, retiens bien ça !",
        "Ça fait quinze jours que je peaufine ce dosage, il manque encore un petit rien pour qu’il soit parfait.",
        "La colle que tu m’as posée la dernière fois, j’ai trouvé la clé hier soir ! Je t’explique ça bientôt.",
        "Approche un peu, allez ! C’est sous cet angle-là qu’on juge vraiment la couleur.",
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Eh bien, à première vue, c’est pas mal du tout !",
        "Merci bien ! Je ne vais pas faire de manières, je le prends avec plaisir !",
        "Ha ha, pas mal, pas mal du tout ! Dis donc, tu commences à avoir l’œil sûr !",
        "Attends une seconde que j’enlève mes gants… Voilà, allez, donne-moi ça !",
        "Du vrai bel ouvrage, dis donc ! J’examinerai la finition de plus près ce soir.",
        "Merci beaucoup, ça tombe pile-poil, j’en avais justement besoin !",
        "Ah, voilà qui a de la tenue ! Bien choisi, c’est du travail solide.",
        "Tu as fait le chemin exprès pour moi ? Bon, ce geste-là, je ne l’oublierai pas.",
        "Tu n’as pas pris ça au hasard, mes vieux yeux voient tout de suite quand c’est bien choisi.",
        "Merci ! La prochaine fois que tu passes, je te dévoile deux ou trois secrets du métier !",
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh là, mais… oui, oui, c’est exactement la perle que je cherchais !",
        "Bien joué, dis donc ! Cette fois, tu as mis la main sur l’authentique !",
        "J’ai eu beau courir partout sans le trouver… Où donc es-tu allé le dénicher ?",
        "Ha ha, parfait, tout simplement parfait ! Merci mille fois !",
        "Fais voir que je juge ça de près… Ah, quelle tenue impeccable, rien à redire !",
        "J’en avais juste glissé un mot et tu l’as retenu ? Chapeau, c’est une belle attention.",
        "Ha ha, tu m’as mis d’une humeur royale ! Allez, je t’apprends une botte secrète en prime !",
        "Tant pis pour le filtre, il attendra : là tout de suite, j’ai juste envie d’admirer cette merveille.",
        "Une pièce d’une telle valeur, crois-moi, je veillerai à la transmettre comme il se doit.",
        "Merci vraiment… Je ne suis pas homme à faire des grands discours, mais ça vient du cœur.",
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est fin prêt, allez, viens donc le chercher !",
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien en main, crois-moi, c’est de l’authentique !",
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Le filtre a besoin de reposer un peu, alors j’en profite pour me dégourdir les jambes moi aussi.",
        "Regarde les nuances de la mer : bien nettes, bien franches, tout comme un bon filtrat !",
        "Rien qu’à jeter un œil au wagonnet de loin, je te dis presque à coup sûr ce que vaut le minerai.",
        "L’eau du bassin est claire, d’accord, mais à mon avis on pourrait encore la rendre plus limpide.",
        "Même en balade, le métier ne s’arrête pas : on repose les yeux, mais on garde le nez en éveil !",
        "Tout ce qui pousse de beau aux champs finit tôt ou tard par passer dans mon alambic, ha ha !",
        "Je te vois scruter partout… Tu essaies de prendre le coup d’œil comme moi ? Bien, continue comme ça !",
        "Quelle lumière idéale aujourd’hui pour juger un filtrat… Dommage que j’aie oublié mon échantillon !",
        "J’enlève mes gants pour aérer un peu mes mains : à force d’être enfermées toute la matinée, mes doigts sont tout blancs.",
        "Certains racontent que je ne décolle jamais de mon filtre… Pff, je sais très bien flâner moi aussi !",
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "L’eau de pluie a l’air claire comme ça, mais c’est bourré d’impuretés : ne va surtout pas en boire !",
        "C’est moi qui ai choisi la toile de cet imper : tissée serré, pas une seule goutte ne traverse !",
        "Dès qu’il pleut, l’humidité grimpe : il faut tenir une flamme encore plus régulière à la Fabrication.",
        "Regarde cette flaque : la boue tombe au fond et l’eau s’éclaircit au-dessus, c’est exactement le même principe.",
        "Avec ce bruit de pluie, personne ne vient déranger, c’est l’idéal pour réfléchir tranquillement au métier.",
        "Vu comme elle tombe régulièrement, sans se presser, cette pluie n’est pas près de s’arrêter.",
        "Des gants mouillés, c’est la croix et la bannière à enlever : quand il pleut, je m’en passe !",
        "Ça glisse par ce temps, marche dans mes pas : là où je pose le pied, c’est du solide !",
        "L’air est drôlement frais sous la pluie, ça sent presque la toile à filtre qu’on vient de rincer.",
        "Dès l’éclaircie, je recueillerai un pot d’eau de pluie pour te montrer tout le dépôt qu’il y a dedans !",
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Pour te parler franchement, je veux {item}, et de l’authentique, hein !",
        "Tu crois que tu peux me dénicher {item} en vrai de vrai ? Allez, je te fais confiance !",
        "Mon filtre repose au calme, et moi, j’ai sans arrêt {item} en tête.",
        "Si tu arrives à me trouver {item} aujourd’hui, je t’apprends un tour de main en prime !",
        "Pff, j’ai bien le droit d’avoir un souhait moi aussi : ce serait {item}, tiens !",
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, ton cadeau t’attend étagère trois, deuxième case… Ne te trompe pas de ligne, hein !",
        "Je te garde ton cadeau bien au chaud, tu sais : je compte même les jours en t’attendant !",
        "Ton cadeau est en stock chez moi, passe vite le prendre et signer le bon… Je plaisante !",
        "T’inquiète, ton cadeau est rangé bien à part, pas question qu’il se perde dans le gros stock !",
        "Allez, file chercher ton cadeau ! Si tu traînes encore, je te facture les frais de garde, hein !",
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tiens, te voilà ! Tu viens chercher des caisses aujourd’hui, ou c’est juste pour moi ?",
        "Clic… quarante-septième caisse, le compte est bon ! Allez, dis-moi ce qui t’amène.",
        "Deux pleins chariots dès ce matin ! J’ai tellement cliqué que j’ai failli faire des étincelles !",
        "Quelqu’un jurait tout à l’heure qu’il manquait trois caisses… Eh bah non, c’est lui qui s’était planté !",
        "Hé, qu’est-ce que tu trimbales là ? Dis-moi que c’est bien passé au registre, hein !",
        "Mon compteur accroche encore un peu… Allez, une goutte d’huile tout à l’heure et ça repart !",
        "Devine combien on a de caisses en stock aujourd’hui ! Si tu tombes juste, c’est moi qui paie le thé !",
        "Ha ha, avec cette tête-là, tu as forcément un service à me demander ! Allez, sans détour !",
        "Hé, ne t’appuie surtout pas sur cette pile ! Je viens de la ranger, si ça tombe, c’est toi qui paies !",
        "Si je suis débordée ? Bah, ça va encore ! Allez, raconte-moi ce que tu veux.",
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Eh bien dis donc, super, merci beaucoup !",
        "Celui-là, pas besoin de le passer au registre, hein ? Parfait, hop, je le garde rien que pour moi !",
        "Hé, mine de rien, tu sais drôlement bien t’y prendre pour faire plaisir, dis donc !",
        "Merci ! Attends, un petit coup de compteur… Un ! Parfait, le compte est rond !",
        "Tiens, mais c’est vraiment chouette ça ! Tu as un sacré bon goût, dis donc !",
        "Un cadeau comme ça sans prévenir ? Voyons… avoue, tu as une faveur à me demander, hein ?",
        "C’est noté et accepté, merci beaucoup ! Hop, direct sous clé dans mon tiroir !",
        "C’est toi qui l’as choisi ? Pas étonnant qu’il soit cent fois plus joli que ce que je m’achète !",
        "Merci, merci ! La prochaine fois que tu passes à l’Entrepôt, je te fais couper la file, promis !",
        "Ah, franchement, ça tape pile dans le mille ! Il me plaît énormément !",
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Minute, minute… mais c’est exactement celui dont je t’avais parlé la dernière fois !",
        "Mais comment tu as pu savoir ?! Je n’en avais pourtant parlé en détail à personne !",
        "Ha ha, bien joué ! Pour une fois, voilà quelque chose que je n’avais pas vu venir !",
        "Oh là là… tu m’as tellement surprise que j’en ai oublié d’appuyer sur mon compteur !",
        "J’ai eu beau le chercher partout, j’ai presque retourné tout l’Entrepôt pour rien !",
        "Merci mille fois ! Avec une pêche pareille, je peux compter un chariot entier en plus aujourd’hui !",
        "Allez, c’est inscrit au registre : je te dois une sacrée faveur, en haut de la première page !",
        "Moi qui ai toujours la répartie facile, là je suis tellement ravie que je reste sans voix !",
        "Avec un coup d’œil pareil, tu devrais carrément venir m’aider à trier les stocks à l’Entrepôt !",
        "Je vais le poser dans la case la plus en vue, pour le voir tous les jours rien qu’en levant la tête !",
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est bien rangé chez moi, passe vite le récupérer !",
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien pris ? Clic… sortie de stock validée !",
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Clic… douzième mouton dans la cour ! Hé hé, tant qu’à flâner, autant compter en passant.",
        "J’emporte mon compteur même en balade : si je ne clique pas un peu, mes doigts s’ennuient.",
        "Devine combien d’allers-retours le wagonnet a faits aujourd’hui ! Moi je sais pile le chiffre, allez !",
        "Tout ce qui pousse aux champs finira chez moi à l’Entrepôt, alors je viens déjà faire connaissance.",
        "J’ai compté tous les pas que tu viens de faire au passage… Tu veux connaître le total ?",
        "Combien il y a de poissons dans ce bassin ? Impossible de compter, ils nagent dans tous les sens !",
        "Un petit bain de soleil, c’est ma vraie pause : t’avise pas de me piquer ma place, hein !",
        "Le bateau au quai là-bas, j’ai vérifié trois fois : il y a exactement cinq personnes à bord.",
        "Mais qui a empilé ces caisses tout de travers devant l’Entrepôt ? Il va falloir tout refaire !",
        "Une ligne de compte vient de me revenir en marchant… Bah, pas grave, j’ai tout dans la tête !",
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut ! Je file vite jeter un œil au toit de l’Entrepôt pour vérifier qu’il ne fuit pas.",
        "Mon compteur est bien planqué au sec dans ma poche : s’il prend l’eau, fini le petit clic !",
        "Clic… cinquième flaque ! Dis donc, on est drôlement gâtés en flaques aujourd’hui dans la cour !",
        "Avec cette pluie, les livraisons tournent au ralenti : j’en profite pour m’offrir un petit tour.",
        "Hé, reste pas planté sur le seuil de l’Entrepôt ! Si l’eau gicle dedans, je viens te chercher !",
        "Il tombe bien trop de gouttes pour toutes les compter… Bon, pour une fois, je déclare forfait !",
        "Rassure-toi, j’ai surélevé toutes les caisses : même si ça inonde au sol, rien ne sera trempé !",
        "J’ai pris cet imper une taille trop grande, il gonfle au vent comme une grosse caisse en carton !",
        "Sous la pluie il y a moins de passage, c’est tout calme : parfait pour vérifier mes comptes sans erreur.",
        "Dès que la pluie cesse, tu viens me filer un coup de main pour les caisses ? Promis, pas de dérobade !",
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Clic… aujourd’hui, ma liste de souhaits n’a qu’une seule ligne : {item} !",
        "J’ai retourné tout l’Entrepôt sans trouver {item}… Dis, tu n’aurais pas ça chez toi ?",
        "J’ai déjà fait tous mes calculs : il ne me manque plus que {item} aujourd’hui !",
        "J’ai drôlement envie d’avoir {item}… Allez, je mets ça sur ton ardoise, d’accord ?",
        "Ne rigole pas, j’ai recompté trois fois de suite et c’est bien {item} que je veux !",
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Euh… j’ai gardé ton cadeau bien au chaud chez moi, tu sais.",
        "Je t’ai préparé un petit cadeau… Passe donc le prendre quand tu auras un moment.",
        "Ton cadeau est à la troisième rangée à l’est… Si tu veux, je peux t’y accompagner.",
        "Dis, j’ai un cadeau pour toi… J’espère vraiment qu’il te plaira.",
        "J’ai déjà tout bien rangé pour ton cadeau, tu peux venir le chercher quand tu veux.",
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Oh, bonjour… Tu viens chercher quelque chose en particulier à l’Entrepôt ?",
        "Euh, quelqu’un avait un peu décalé la cinquième rangée, mais je l’ai déjà remise bien droite.",
        "J’ai fait le tour tout à l’heure, et toutes les caisses sont bien sages à leur place aujourd’hui.",
        "Tu cherches quelque chose ? Dis-moi juste le nom, je sais exactement où tout est rangé.",
        "Bonjour… On va avancer tranquillement ensemble aujourd’hui encore, hein.",
        "Cette caisse vient tout juste d’arriver, je cherche encore le petit coin le plus stable pour elle.",
        "Pardon, je n’étais pas dans la lune, tu sais… Je recomptais les caisses dans ma tête.",
        "Tu n’as pas besoin de chuchoter comme ça, je suis tout près et je t’entends très bien.",
        "Quelqu’un a déplacé les caisses de l’ouest… J’aurais préféré qu’on me prévienne, quand même.",
        "Il fait drôlement bon dans la cour aujourd’hui… Tu trouves aussi, pas vrai ?",
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est vraiment pour moi ? Merci beaucoup, vraiment.",
        "Oh là là… un si joli cadeau d’un coup, je ne sais même plus comment te remercier.",
        "Je vais en prendre grand soin, promis… Merci beaucoup.",
        "Je vais vite le ranger dans mon casier personnel, il y sera bien au propre.",
        "Qu’il est joli… Rien qu’à le regarder, ça me fait tout chaud au cœur.",
        "Merci vraiment… Je reçois rarement des cadeaux, alors ça me fait drôlement plaisir.",
        "Euh, pardon de te demander ça… Est-ce que je peux l’ouvrir doucement tout de suite ?",
        "Ne t’en fais pas, je vais le poser bien droit et bien en sécurité.",
        "Tu l’as vraiment choisi exprès pour moi ? Tu t’es donné tant de mal, merci…",
        "Merci beaucoup… Oh mince, je suis en train de rougir, pas vrai ? Pardon…",
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh, mais… c’est exactement ce dont j’avais si envie !",
        "Tu t’en es vraiment souvenu ? Je n’en avais pourtant parlé qu’une seule fois tout bas…",
        "Merci mille fois, vraiment ! Je suis si content que j’ai les mains toutes chaudes !",
        "Oh, pardon… Je suis tellement ému que mes mains tremblent un petit peu.",
        "J’en avais tellement envie depuis longtemps, mais je n’osais jamais le demander à personne…",
        "Je vais le ranger tout au fond de mon casier, bien à l’abri, comme un petit trésor.",
        "Euh… j’ai presque les larmes aux yeux, mais ce n’est pas de la peine, c’est de la joie !",
        "Comment as-tu réussi à deviner… Je ne trouve même plus mes mots, merci vraiment.",
        "Merci du fond du cœur, c’est sans aucun doute le plus beau cadeau de mon année !",
        "Euh… je peux le serrer un peu contre moi ? Oh, je parle du cadeau, bien sûr !",
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Euh… ton cadeau t’attend chez moi, passe le prendre quand tu auras un moment.",
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu le tiens bien ? Tant mieux, alors… Fais attention sur le chemin du retour.",
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Oh, quelle bonne surprise… Je sortais justement prendre un peu l’air et marcher.",
        "Tu vois les caisses empilées là-bas ? Même de loin, elles sont bien alignées, ça me rassure.",
        "Oh, voilà un petit mouton qui approche doucement… Il est gentil, hein, il ne donne pas de coups de tête ?",
        "La cour est tellement grande comparée à l’Entrepôt… Ça me fait encore tout drôle d’y marcher.",
        "Tu sais, même depuis l’intérieur de l’Entrepôt, j’entends le wagonnet rouler dehors.",
        "La mer est si immense… Dès que je vois quelque chose qu’on ne peut pas compter, ça m’intimide un peu.",
        "Tu te promènes aussi ? Si ça ne te dérange pas que je marche doucement, on fait un bout ensemble ?",
        "Tiens, on dirait que quelqu’un a déplacé cette pierre… Elle n’était pas tout à fait là hier.",
        "Le soleil tape un petit peu aujourd’hui, je vais rester me reposer au frais sous cet arbre.",
        "C’est tellement paisible près du bassin, avec cette petite brise… J’adore les endroits calmes comme ça.",
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut, mais ne t’en fais pas : toutes les caisses sont bien rangées au sec dedans.",
        "Cet imper est un petit peu grand pour moi, les manches n’arrêtent pas de glisser sur mes mains.",
        "La pluie fait pas mal de bruit… Est-ce que tu arrives bien à m’entendre quand je parle doucement ?",
        "Rassure-toi, j’ai rentré les caisses de l’entrée depuis un moment, elles n’ont pas pris une goutte.",
        "Je contourne bien les flaques : des chaussures mouillées qui couinent à chaque pas, ça me gêne un peu.",
        "Il y a peu de monde dehors quand il pleut… Tu vas rire, mais au fond j’aime assez ce calme.",
        "Oh, tu es sorti sans imper ! Tu vas prendre froid… Tu veux que je file t’en chercher un dedans ?",
        "J’ai remarqué tout à l’heure une petite fuite sous l’auvent de l’Entrepôt, je l’ai déjà notée.",
        "Écoute les gouttes qui tapotent sur mon imper, on dirait quelqu’un qui frappe tout doucement à la porte.",
        "Je vais attendre un peu sous cet auvent que l’averse passe… Viens t’abriter avec moi, si tu veux.",
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Euh… pardon de demander ça, mais aujourd’hui j’aimerais bien {item}.",
        "En fait, j’ai envie d’avoir {item} depuis un moment… Tu crois que je peux te le dire ?",
        "Si j’avais {item}, je le rangerais bien précieusement dans ma case tout au fond.",
        "Ne te presse surtout pas, hein… Pour {item}, ce sera quand tu pourras, rien ne presse.",
        "Je le dis juste une fois tout bas : {item}… Tu m’as bien entendu, hein ?",
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Ton cadeau est prêt ! Allez, viens vite et devine un peu ce que j’ai choisi !",
        "Viens vite chercher ton cadeau, j’ai trop envie de voir ta tête quand tu l’ouvriras !",
        "Ton cadeau t’attend sur la troisième étagère ! Fais gaffe à ne pas renverser les fioles à côté, hein !",
        "Tiens, j’ai même souligné ça dans mon carnet : ton cadeau attend toujours que tu passes le prendre !",
        "Ton cadeau est juste là ! Dès que tu l’auras pris, tu me diras s’il te plaît, hein ?",
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Waouh, te voilà ! Viens vite voir, viens vite voir : la fiole a changé de couleur !",
        "Dis, pourquoi les vers sortent tous après la pluie ? J’y réfléchis depuis ce matin !",
        "Attends, attends, je note juste cette ligne… Voilà, c’est bon, dis-moi tout !",
        "Le troisième essai a encore raté, mais tu sais quoi ? C’est un ratage passionnant !",
        "Snif, snif… tu sens drôlement bon le frais, dis donc ! C’est une nouvelle récolte ?",
        "Chut… ne touche pas à cette fiole, hein ! C’est en train de décanter tout sagement dedans.",
        "J’ai même rêvé d’expériences cette nuit : au réveil, j’ai sauté sur mon carnet pour tout noter !",
        "Viens vite me donner ton avis : tu dirais que ce liquide est bleu ou plutôt violet, toi ?",
        "Oh là là, mon carnet est encore plein à craquer ! Il va falloir que j’en prenne un neuf tout à l’heure.",
        "Dis, il s’est passé des trucs étonnants dans la cour ces temps-ci ? Raconte-moi vite !",
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Waouh, c’est pour moi ?! Qu’est-ce qu’il y a dedans, qu’est-ce que c’est ?",
        "Oh là là, c’est fascinant ! Comment on fabrique un truc pareil ? Tu le sais, toi ?",
        "Merci mille fois ! Dis, je peux le dessiner dans mon carnet ? Juste une petite note, promis !",
        "Qu’il est beau ! Mais comment on réussit à obtenir une couleur pareille, dis donc ?",
        "Oh là là, comment t’as eu l’idée de m’offrir justement ça ? Quelle trop belle surprise !",
        "Merci beaucoup ! Je le pose tout de suite à côté de mon carnet pour l’admirer tous les jours !",
        "Attends, laisse-moi sentir de près… Mmmh, ça sent trop bon ! Merci !",
        "Attends deux secondes que je fasse un peu de place, j’ai des fioles partout sur la table !",
        "Oh là là, je suis trop contente ! Dis, tu reviendras me voir bientôt, hein ?",
        "Merci ! Je file vite à la fenêtre pour voir à quoi ça ressemble en plein soleil !",
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh ! C’est lui, c’est vraiment lui ! Mais où t’as bien pu le dénicher ?!",
        "Je l’ai dessiné plein de fois dans mon carnet ! Regarde, regarde, juste là sur cette page !",
        "Attends, je respire un grand coup pour me calmer… Non, impossible, je n’y arrive pas du tout !",
        "Mais comment tu savais que je le voulais ? Ne me dis pas que je parle tout haut en rêvant !",
        "Trop bien, trop bien ! Il faut que je note chaque détail tout de suite, tant que c’est frais !",
        "Je vais le faire trôner en plein milieu de ma paillasse, ce sera mon trésor numéro un !",
        "Ça faisait tellement longtemps que je le cherchais… Jamais je n’aurais cru le voir en vrai !",
        "Merci mille fois ! Tant pis pour toutes les expériences du jour, je ne vais étudier que lui !",
        "Oh là là, j’ai le cœur qui bat à toute allure… Dis, je note cette émotion-là aussi dans mon carnet ?",
        "Avoue, t’as lu mon carnet en cachette, hein ? Même pas ?! Alors là, chapeau, t’es trop fort !",
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est bien caché chez moi, viens vite le chercher !",
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as ouvert pour voir ? Allez, dis-moi vite s’il te plaît !",
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Même en balade, c’est du terrain ! Regarde cette fourmi, elle porte un truc plus gros qu’elle !",
        "Dis, pourquoi il y a toujours des ronds sur le bassin ? C’est les bulles des poissons ou le vent ?",
        "J’ai ramassé plein de feuilles originales en chemin, je vais les sécher dans mon carnet !",
        "Pourquoi les moutons broutent tous dans le même sens, tu trouves pas ça bizarre ? Tu sais pourquoi ?",
        "Dans toutes les pierres du wagonnet, il y a peut-être un truc incroyable que je n’ai jamais vu !",
        "La mer passe du bleu au vert d’un instant à l’autre, c’est dingue ! Vite, il faut que je note ça !",
        "Waouh, une fleur inconnue ! … Oh bah non, je la connaissais déjà, c’était juste l’angle qui changeait !",
        "Regarde vite ton ombre par terre ! Elle est drôlement plus courte que ce matin, t’as vu ?",
        "J’ai tendu l’oreille tout à l’heure : il y a au moins sept bruits différents dans la cour en même temps !",
        "Chut, bouge plus ! Un joli petit insecte que je n’ai jamais vu vient de se poser sur ton épaule !",
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut, il pleut ! Tous les vers sortent de terre, je vais bien les compter un par un !",
        "Regarde les gouttes qui font des ronds dans la flaque les uns dans les autres, c’est trop joli !",
        "Mon carnet est bien à l’abri sous mon imper, mais ça me démange de noter tout ça dès maintenant !",
        "Quel goût ça a, l’eau de pluie ? Mmmh… presque aucun goût, tiens ! À noter tout de suite !",
        "Regarde cette feuille : pourquoi les gouttes roulent toutes rondes comme des perles ? C’est magique !",
        "On étouffe un peu sous cet imper, mais sans lui mon carnet serait trempé, alors pas le choix !",
        "Dès qu’il pleut, tous les escargots sortent tranquillement… Où est-ce qu’ils vont comme ça ?",
        "Je viens de recueillir une petite fiole d’eau de pluie, j’ai trop hâte d’examiner ce qu’il y a dedans !",
        "Combien de secondes entre l’éclair et le tonnerre tout à l’heure ? Je compte super sérieusement !",
        "Tu crois qu’il y aura un arc-en-ciel après l’averse ? J’aimerais trop mesurer sa largeur !",
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "J’ai trop envie d’étudier {item} de près, c’est pile ce que je veux aujourd’hui !",
        "J’ai déjà dessiné {item} dans mon carnet, mais je n’en ai jamais vu en vrai !",
        "Je suis trop curieuse de savoir ce que ça fait d’avoir {item} entre les mains !",
        "Si je pouvais avoir {item} aujourd’hui, ma paillasse serait absolument parfaite !",
        "Oh, attends, j’ai eu un éclair de génie : aujourd’hui, c’est {item} que je veux !",
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hein ? Ah oui, ton cadeau ! Il est juste là, près de mes notes, passe donc le prendre.",
        "Ton cadeau est prêt depuis un moment… Attends voir, je ne me suis pas trompé de jour, au moins ?",
        "J’ai un cadeau pour toi, tu sais : je viens de revérifier, c’est bien celui que je t’avais mis de côté.",
        "Où ai-je bien pu poser ton cadeau… Ah, mais il est juste sous mon nez ! Viens vite le prendre.",
        "Je t’ai préparé un cadeau, pense bien à passer le récupérer quand tu es dans le coin.",
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Voyons… ah, te voilà ! Pardon, j’étais en plein milieu d’une réflexion.",
        "Une simple coïncidence, tu crois ? C’est quand même étrange d’obtenir trois fois le même résultat…",
        "Tiens, attends une seconde… Ce chiffre-là me paraît un peu bizarre, il cloche quelque part.",
        "Regarde sous ma loupe : les nervures de cette feuille se divisent en deux, tu vois ?",
        "Je viens de démolir moi-même ma théorie d’hier… Hé hé, heureusement que j’ai creusé un peu plus !",
        "Hein ? Qu’est-ce que tu viens de dire ? Ah… pardon, j’avais encore la tête ailleurs.",
        "Ça fait trois jours entiers que je me creuse la tête sur cette énigme, et je n’y vois toujours pas clair.",
        "Tu as de quoi appuyer cette idée ? Si on n’est pas sûrs, autant prendre le temps de revérifier ensemble.",
        "J’arrive déjà au bout de ce gros carnet, et j’ai encore plus de la moitié de mes questions en suspens.",
        "Assieds-toi donc… Enfin, je veux dire, il y a une chaise libre là-bas, ne reste pas debout.",
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Tiens, c’est vraiment pour moi ? Eh bien, merci beaucoup, ça me touche.",
        "Ah, j’étais tellement plongé dans mes pages que j’ai failli ne rien voir… Merci beaucoup !",
        "Attends, laisse-moi regarder ça de près… Voyons… oui, c’est vraiment très bien fait.",
        "Merci à toi ! Laisse-moi juste une seconde pour bien poser mon carnet.",
        "Mais comment as-tu pensé à m’offrir ça ? Bah, inutile de chercher la logique partout : merci !",
        "Quelle finesse dans les détails, dis donc… Je sortirai ma loupe tout à l’heure pour l’examiner de près.",
        "Merci beaucoup, et excuse-moi encore : j’étais complètement perdu dans mes pensées.",
        "Eh bien je l’accepte avec joie… À vrai dire, ça me fait vraiment très plaisir.",
        "Ça tombe drôlement bien, je vais m’en servir tous les jours. Merci beaucoup.",
        "Tu as même pensé à moi ? … Enfin, je voulais dire : merci pour cette gentille attention.",
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Tiens, mais… c’est exactement l’objet dont j’avais parlé l’autre jour !",
        "Attends, laisse-moi vérifier encore un coup… Ah oui, aucun doute possible, c’est bien lui !",
        "Ah, hé hé… pardon, je suis tellement ravi que j’en ris tout seul.",
        "Je me disais justement que j’irais le chercher moi-même une fois mes recherches bouclées.",
        "C’est curieux, comment as-tu deviné ? Je n’en avais pourtant glissé qu’un mot dans mes notes.",
        "Quelle surprise… Laisse-moi juste un moment pour souffler et remettre mes idées en ordre.",
        "Ça faisait un bon moment que j’espérais mettre la main dessus, merci vraiment.",
        "Tant pis pour les énigmes du jour, je n’ai plus la tête à réfléchir à autre chose maintenant.",
        "Je suis si content que je ne trouve même plus une belle formule pour te remercier… alors merci, tout simplement !",
        "Merci mille fois, vraiment. Je vais en prendre grand soin et le garder précieusement.",
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est juste à côté de mes notes, passe le prendre quand tu auras un moment.",
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tu l’as bien en main ? Ah, me voilà rassuré.",
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je dis que je viens me promener, mais au fond je passe surtout mon temps à réfléchir en marchant.",
        "Étrange… ce mouton se repose toujours pile au même endroit. Ça ne peut pas être juste un hasard, non ?",
        "Voyons l’intervalle entre chaque vague… Ah, pardon, je recommence à compter tout haut sans m’en rendre compte.",
        "À quoi ressemble ce nuage, tu demandes ? Moi, il m’évoque plutôt une énigme qu’on n’a pas encore résolue.",
        "Les traces du wagonnet sont un peu plus profondes qu’hier, il faudra que j’aille mesurer ça tout à l’heure.",
        "Je me demande combien de degrés séparent l’eau du bassin entre le matin et le soir… Il faudrait que je teste un jour.",
        "Tiens, ça fait combien de temps que je reste planté ici sans bouger ? … Ah oui, quand même !",
        "Les feuilles de cette herbe près des champs ont l’air opposées… Je repasserai vérifier de plus près.",
        "C’est vrai qu’une petite marche aide vraiment à s’éclaircir les idées, j’en ai déjà fait l’expérience plus d’une fois.",
        "Passe à gauche, je prends à droite… Oh, sans raison particulière, c’est juste plus commode comme ça.",
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Tiens, il pleut… J’étais tellement dans mes pensées que je ne m’en étais même pas aperçu.",
        "C’est quelqu’un qui m’a rappelé de mettre mon imper en sortant… Ah, heureusement que je l’ai écouté.",
        "Certaines gouttes sonnent clair et d’autres plus sourd… Pourquoi un tel écart ? C’est curieux, ça.",
        "Difficile d’ouvrir mon carnet sous cet imper, alors je mémorise tout dans ma tête en attendant.",
        "Rien qu’à voir la forme de ces flaques, on se rend compte que le sol de la cour n’est pas tout à fait plat.",
        "Tu penses qu’il va pleuvoir jusqu’au soir vu l’épaisseur des nuages ? Oui, ça se tient tout à fait.",
        "Dès qu’il y a des gouttes sur ma loupe, on n’y voit plus rien… Pas très pratique pour observer sous la pluie.",
        "Hein, j’ai les pieds en plein dans une flaque ? Ah, voilà pourquoi je sentais du frais sous mes semelles !",
        "Entendre la pluie tomber dehors aide drôlement à se concentrer… En tout cas, sur moi ça marche bien.",
        "Dès que l’averse s’arrêtera, j’irai faire un tour aux champs voir ce qui sort de la terre humide.",
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Tout bien réfléchi, c’est décidément {item} qui me fait le plus envie aujourd’hui.",
        "Voyons… j’ai {item} en tête depuis tout à l’heure, je n’arrête pas d’y repenser en marchant.",
        "J’ai noté {item} dans mon carnet, avec trois gros points d’interrogation juste à côté.",
        "Si j’avais {item} sous la main, ça résoudrait peut-être enfin la question qui me trotte en tête.",
        "Ah, c’est un peu bête à avouer, mais c’est {item} que j’aimerais bien aujourd’hui.",
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Hé, tu vas trop loin ! Tu laisses tomber le cadeau qui porte ton nom ou quoi ?",
        "Ça fait des heures que je te garde le paquet au cordon bleu, viens donc le prendre, allez !",
        "Tu as les mains libres, au moins ? Tiens bien ton cadeau, je ne lâche pas tant que c’est pas sûr !",
        "Tu crois que j’ai oublié ta couleur préférée ? Ouvre ton cadeau et tu verras bien, tiens !",
        "Ton cadeau est juste là ! Prends-le vite, que je puisse enfin m’occuper des clients après.",
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "J’ai reconnu tes pas rien qu’au bruit : tu frottes toujours le seuil en entrant, franchement !",
        "Tends les mains ! Je t’ai déjà montré ce nœud cent fois… Bon, d’accord, je te remontre !",
        "L’étiquette bleue se tourne vers l’extérieur pour les porteurs, voyons ! Tiens, je te l’ai remise.",
        "La chaise à côté est libre, assieds-toi donc ! Rien qu’à te voir debout, j’ai mal aux jambes pour toi !",
        "La dernière fois tu as écrit si minuscule ! Heureusement que c’est moi qui déchiffre ton écriture, hein !",
        "Mais comment tu as fait pour tremper tes semelles comme ça ?! Essuie-les près de la porte, va pas tomber !",
        "Pourquoi tu te presses ? Le coin du paquet pique ! Laisse-moi le replier… Voilà, prends-le !",
        "Pff, je n’ai pas lu ta lettre, n’importe quoi ! Le sceau se décollait, j’ai juste appuyé dessus !",
        "J’ai essayé le nœud que tu m’as montré, il tient plutôt bien… mais je ne te ferai ce compliment qu’une fois !",
        "Déjà de retour ? Le thé était brûlant, alors je t’en ai versé une tasse à l’avance pour qu’il tiédisse.",
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Destinataire : Célie ? … Oh, c’est moi ! Je lisais par réflexe, quoi… Merci !",
        "Tu me tends ça d’un coup, j’ai cru que c’était un colis à poster ! Attends que je le prenne bien !",
        "Si je le laisse sur le comptoir, tout le monde va mettre ses doigts dessus ! Allez, donne-moi ça !",
        "Bon, d’accord, je le prends ! Mais file pas si vite, tu ne m’as même pas laissé le temps de te dire merci !",
        "Tu as fait tout ce détour juste pour m’apporter ça ? Allez, entre boire un verre d’eau avant de repartir !",
        "Mouais, tu te débrouilles pas trop mal… Bon, d’accord, il est super, je le ramène chez moi !",
        "Hé, qui a dit que je n’en voulais pas ?! Je viens de laver la table, j’attends juste qu’elle sèche !",
        "C’est toi qui l’as choisi ? Pas étonnant qu’il ait bien plus d’allure que mes colis… Il me plaît bien.",
        "Quoi, pourquoi je le range dans mon tiroir ? Parce que c’est là que je mets mes affaires personnelles, pardi !",
        "Bon, je le garde ! Et pourquoi tu souris dans ton coin comme ça ? … Bon d’accord, je suis contente !",
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh, c’est lui ! … J’ai crié si fort que ça ? Eh bien ça fait des jours que je le cherche, quoi !",
        "J’ai juste marmonné ça une fois derrière le comptoir, et tu as vraiment retenu ça ?!",
        "Donne-le-moi, arrête de le lever si haut ! C’est quand même moi qui le voulais, tu vois bien !",
        "J’avais déjà vidé une place dans mon tiroir… Bon, oui, t’as deviné, je l’attendais depuis un bail !",
        "Je voulais te remercier l’air de rien, et regarde, j’en ai même pris mon étiquette à l’envers !",
        "Arrête de poser des questions bêtes ! Avec le sourire que j’ai là, ça ne se voit pas assez ?!",
        "Mais où tu l’as trouvé ? La route n’était pas trop pénible ? Assieds-toi plus près et raconte-moi tout !",
        "Enfin je peux ranger ma petite note de souhait… Je vais même écrire ton nom au dos, tiens !",
        "Pff, je ne l’échangerais pour rien au monde ! Tu l’as choisi exprès pour moi, ça va de soi !",
        "Bon, oui, c’est vraiment celui que je voulais le plus… Merci beaucoup ! Et celle-là, je veux bien la redire.",
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Je t’ai mis ton paquet de côté, prends-le vite que j’arrête d’y penser tout le temps !",
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tire sur le bout de ficelle pour l’ouvrir, et dis-moi plus tard s’il te plaît, hein !",
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Je prends juste cinq minutes de soleil… Je ne tire pas au flanc, tous les colis sont déjà ficelés !",
        "La corde devant l’enclos était nouée n’importe comment, ça m’a hérissée, alors je l’ai refaite.",
        "La bâche du wagonnet baille encore de partout… Franchement, quels empotés ! Allez, j’y vais !",
        "Avec ce vent marin, ton col est tout retourné ! Bouge pas deux secondes, je te remets ça droit.",
        "Si tu te promènes, promène-toi, pourquoi tu me colles aux basques ? … Bon, d’accord, viens avec moi !",
        "Je ne sais pas qui a planté ces fleurs, mais le vent apporte leur parfum jusque derrière mon comptoir.",
        "Ce gros rocher près du bassin, c’est le meilleur endroit pour s’asseoir… Ne me dis pas que tu ne savais pas !",
        "Pff, je ne t’attendais pas du tout ici, n’importe quoi ! Je passais juste par là par hasard !",
        "Tiens, j’avais un dernier bonbon au fond de ma poche… Allez, c’est ton jour de chance, prends-le !",
        "Les étiquettes sur les caisses de l’Entrepôt sont collées tout de travers, ça me donne des boutons !",
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "J’ai bien bâché toute la marchandise avant de sortir, arrête de t’inquiéter pour rien !",
        "Hein, ma capuche est toute de travers ? … Franchement, tu aurais pu me le dire plus tôt, quoi !",
        "Regarde-toi, encore dehors sans imper ! Allez, approche-toi vite et serre-toi près de moi !",
        "Avec cette pluie, les colis vont prendre du retard et les clients vont râler… faut que je prépare mes excuses.",
        "Il y a des flaques partout ! Mets tes pieds pile où je marche, tu ne vas quand même pas tremper tes souliers !",
        "Entendre la pluie crépiter comme ça sur les colis, ça me serre le cœur à chaque fois.",
        "J’ai fait un double nœud à mon imper, même une tempête ne le défait pas ! Et le tien, il tient bien ?",
        "Le bruit de la pluie est plutôt apaisant… Pff, j’ai pas dit que j’avais envie de traîner ici, hein !",
        "Dès que tu rentres, change vite tes chaussures mouillées ! Hors de question que tu attrapes froid !",
        "Quand l’averse s’arrête, on passe prendre un thé chaud au comptoir ? … Enfin, si ça se trouve sur notre chemin !",
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Pff, c’est faux, je ne pense pas du tout à avoir {item}… Bon, d’accord, un tout petit peu !",
        "Sur ma liste de souhaits, il y a écrit {item}… Hé, t’avise pas de le lire tout haut !",
        "J’ai laissé une case libre dans mon tiroir, rien que pour y glisser {item}, tiens !",
        "Si quelqu’un m’apporte {item}, je ferai un effort pour lui faire de super beaux nœuds, voilà !",
        "Ce que je veux ? Eh bien {item}, quoi… Mais je ne le répéterai pas deux fois !",
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Passe donc me voir avant de partir, le cadeau que je t’avais promis est tout prêt.",
        "J’ai soigneusement scellé ton cadeau, et c’est bien ton nom que j’ai écrit sur l’étiquette.",
        "Ton cadeau est bien rangé sous le comptoir, passe donc que je te le remette en main propre.",
        "Depuis ton dernier cadeau, je n’ai pas oublié de préparer le tien, il t’attend ici.",
        "Ton cadeau est prêt depuis un moment déjà, passe quand ça t’arrange, je t’attends tranquillement.",
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ? Assieds-toi donc, je te garde toujours cette chaise libre juste à côté.",
        "Prends tout ton temps, raconte-moi tranquillement, je laisse mon classeur grand ouvert.",
        "Ce matin, une grand-mère a bavardé une bonne demi-heure… pour commander un simple sachet de sel, c’était adorable.",
        "Le ciel se couvre pour cet après-midi, j’irai revérifier et tendre les bâches tout à l’heure.",
        "Ce bon de commande a pris un peu d’eau et l’encre a bavé, il va falloir que je revérifie tout avec le client.",
        "Tout le chargement d’hier est arrivé pile à l’heure, me voilà vraiment rassuré.",
        "Oui, continue tranquillement, je t’écoute avec toute mon attention.",
        "Un petit garçon est passé demander si son colis était là… comme il n’était pas arrivé, je lui ai tenu compagnie un moment.",
        "Tu as l’air un peu plus silencieux que d’habitude aujourd’hui… Tu n’es pas trop fatigué par tout ce travail ?",
        "Je viens de finir mon dernier bâton de cire à cacheter, il faudra que j’en reprenne cet après-midi.",
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Merci beaucoup, laisse-moi d’abord poser mon classeur doucement.",
        "Moi qui croyais que tu venais passer commande… Quelle belle surprise, merci vraiment.",
        "Eh bien je l’accepte avec grand plaisir, merci infiniment, tu sais.",
        "Merci beaucoup ! Dès que je rentre, je le poserai sur le rebord de ma fenêtre pour le voir tous les jours.",
        "Tu l’as emballé avec tellement de soin… Je l’ouvrirai tout doucement tout à l’heure.",
        "Merci d’avoir fait le détour exprès pour moi… Assieds-toi donc souffler un peu avant de repartir.",
        "Merci vraiment… Je crois bien que je vais rentrer chez moi avec le sourire jusqu’aux oreilles ce soir.",
        "Ça me fait tellement plaisir, merci d’avoir pensé à moi avec tant de gentillesse.",
        "C’est toi qui l’as choisi pour moi, pas vrai ? Ça se voit tout de suite, il me plaît énormément.",
        "Merci du fond du cœur : je n’oublierai jamais cette belle attention de ta part.",
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Mais… comment as-tu réussi à le trouver ? Quelle incroyable surprise, vraiment.",
        "Oh là là, je suis tellement heureux que j’ai complètement oublié ce que je voulais te dire.",
        "Oui, c’est bien lui… Ça faisait tellement longtemps que j’en rêvais en secret.",
        "Pardon, j’ai le cœur si plein de joie que je ne trouve même plus mes mots.",
        "Je n’en avais parlé qu’une seule fois en passant… Je ne pensais vraiment pas que tu t’en souviendrais.",
        "Petit, j’attendais parfois des choses qui ne venaient jamais… mais cette fois, j’ai fini par l’avoir.",
        "Merci vraiment… J’ai mille choses dans le cœur, mais ce simple merci est ce que j’ai de plus sincère.",
        "Laisse-moi juste l’admirer tranquillement un petit instant, il me plaît tellement.",
        "Laisse-moi m’asseoir une seconde pour reprendre mes esprits… Assieds-toi avec moi, ne reste pas debout.",
        "Après une si belle attention, je vais prendre encore plus de soin pour chaque commande aujourd’hui.",
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est soigneusement scellé, passe le prendre dès que tu auras un moment.",
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Le voilà enfin entre tes mains… Me voilà tout à fait rassuré.",
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "Pour une fois, j’ai laissé mon classeur au comptoir pour me promener… Ça fait du bien d’avoir les mains libres.",
        "En balade, rien ne presse jamais : si tu as envie de discuter, prends tout ton temps, je t’écoute.",
        "Chaque fois que je vois passer le wagonnet, ça me rappelle tout de suite quel lot doit partir ensuite.",
        "Regarde ce bateau là-bas au large… À vue d’œil, il rentre sûrement d’une livraison.",
        "Un petit mouton s’est mis à bêler en me voyant passer tout à l’heure, alors j’ai attendu qu’il finisse avant de repartir.",
        "Parmi toutes les allées de la cour, c’est vraiment celle-ci que les chariots empruntent le plus souvent.",
        "Il fait un temps magnifique aujourd’hui : enfin des marchandises qui peuvent voyager sans lourde bâche.",
        "Tu dois avoir un emploi du temps bien chargé en ce moment… Pense quand même à souffler un peu, hein.",
        "De grosses caisses sortent encore de l’Entrepôt… On dirait bien que l’après-midi va être bien rempli.",
        "C’est si paisible près du bassin… L’endroit rêvé pour prendre le temps de mettre ses pensées au clair.",
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Ne t’inquiète pas pour la pluie, j’ai soigneusement retendu les bâches deux fois avant de sortir.",
        "Tiens, le col de ton imper s’est un peu défait… Bouge pas, je te le reboutonne tout de suite.",
        "Les livraisons avancent moins vite sous la pluie, alors j’écris toujours aux clients à l’avance pour les prévenir.",
        "Rien ne nous presse, les dalles sont glissantes sous l’averse… Marchons doucement, je t’accompagne.",
        "Les roues des chariots éclaboussent vite dans les flaques, serrons un peu vers l’intérieur du chemin.",
        "La pluie couvre un peu ta voix… Si jamais je rate un mot, n’hésite surtout pas à répéter, hein.",
        "Elle tombe si finement et régulièrement que je parie qu’on en a facilement jusqu’au soir.",
        "Il y a un peu moins de commandes par ce temps, c’est l’occasion parfaite pour refaire ma réserve de cire.",
        "Tu as les pieds mouillés ? J’ai toujours un chiffon sec derrière le comptoir, passe t’essuyer tout à l’heure.",
        "La cour est tellement calme sous la pluie… J’aime beaucoup prendre le temps de t’écouter ici.",
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Voilà quelque chose que je voulais te dire en entier : j’aimerais beaucoup {item}.",
        "Rien ne presse, tu sais, mais si un jour tu as le temps, pourrais-tu m’apporter {item} ?",
        "À vrai dire, ça fait déjà un bon moment que j’espère avoir {item}.",
        "… {item}. Ne ris pas, je réfléchissais juste tout haut sans m’en rendre compte.",
        "Si jamais je pouvais avoir {item} aujourd’hui, ce serait vraiment une merveilleuse journée.",
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "Voilà ton cadeau ! Gratuit de chez gratuit, parole de marchande, prends-le sans crainte !",
        "Hé, je te garde ton cadeau depuis un moment ! Viens vite le chercher, pas de façons entre nous !",
        "Ton cadeau t’attend tout en haut de l’étal, dans la case « pas à vendre », rien que pour toi !",
        "Allez, viens chercher ton cadeau ! Sur cette affaire-là, c’est moi qui y suis de ma poche, ha ha !",
        "Tiens, je te l’ai rapporté tout exprès du nord, viens vite voir ton cadeau !",
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Te voilà ! Qu’est-ce qui te ferait envie aujourd’hui ? Chez moi c’est franc, jamais de prix gonflés !",
        "Celui-là te tape dans l’œil ? Je te le laisse à prix coûtant, mais motus devant les autres, hein !",
        "Un malin a essayé de me refiler du cuivre pour de l’argent tout à l’heure… Ha, il me prend pour qui ?!",
        "Trois jours de route d’affilée, j’ai les semelles aussi fines que du papier maintenant !",
        "Oh, je connais bien ce regard qui brille ! Tu as repéré une belle pièce, pas vrai ? Dis-moi tout !",
        "Il a tellement plu au nord cette année que pas mal de bonnes marchandises ont flambé !",
        "Tu veux marchander ? J’adore ça ! Allez, propose un prix honnête qu’on voie ça !",
        "Hé, file pas déjà ! Assieds-toi cinq minutes qu’on papote, ça me fera une bonne pause aussi !",
        "Touche-moi un peu ce tissu : de la vraie belle étoffe, je te le garantis, zéro arnaque !",
        "J’ai ouvert l’étal de bon matin et j’ai déjà bouclé trois belles ventes sans accroc !",
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "Oh, c’est vraiment pour moi ? Ha ha, alors sur ce coup-là, pas besoin de te rendre la monnaie !",
        "Merci beaucoup ! J’adore ton côté franc et direct, ça fait vraiment plaisir !",
        "Dis donc, quelle belle pièce ! Hors de question que je mette ça en vente sur mon étal !",
        "Waouh, c’est encore plus beau que tout ce que j’ai sur mon étal ! Merci mille fois !",
        "Alors je le prends sans chichi ! La prochaine fois que tu achètes, je t’arrondis la note bien bas !",
        "Merci ! C’est pile ce qui me manquait, comment t’as fait pour tomber aussi juste ?",
        "Ha ha, un cadeau comme ça gratuit ? Attends, réflexe de marchande, je vérifie que c’est du vrai !",
        "Vendu… enfin, gardé pour moi ! Même pour tout l’or du monde, je ne le cède pas !",
        "Merci, merci ! Rien que pour ce cadeau-là, ça valait carrément le coup de faire toute cette route !",
        "Tu as un œil de lynx pour choisir ! Un de ces jours, viens m’aider à faire mes achats, allez !",
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Waouh ! C’est lui, c’est vraiment lui ! Mais où t’as bien pu aller dénicher ça ?!",
        "J’ai fait trois bourgs d’affilée sans jamais mettre la main dessus, et toi tu me le trouves !",
        "Chapeau bas ! Tu as meilleur flair qu’une marchande qui passe sa vie sur les routes !",
        "Attends que je vérifie de près… Authentique à cent pour cent ! C’est bien l’original !",
        "Cette merveille-là, même si un roi m’en offrait une fortune, jamais je ne la vendrais !",
        "Ha ha ha, quel bonheur ! Allez, je plie boutique en avance aujourd’hui, fini le boulot !",
        "Oh là là, après toutes ces années sur les routes, tu as réussi à me clouer le bec !",
        "J’avais juste lâché ça en passant, moi-même j’avais presque oublié… et toi tu t’en es souvenu !",
        "Quelle classe ! À partir d’aujourd’hui, toi, je te compte parmi mes vrais amis, parole de Céline !",
        "Merci mille fois ! Je vais l’emballer aux petits oignons pour qu’il ne prenne aucun choc en route !",
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau t’attend bien au chaud chez moi, viens vite le récupérer !",
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien ! C’est offert de bon cœur, pas un sou à payer, promis !",
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "C’est un peu plus calme devant l’étal, j’en profite pour faire un tour et prendre la température des prix.",
        "Tout ce qui sort de votre cour se vendrait à prix d’or en ville, crois-moi !",
        "La laine est superbe cette année ! Rien qu’en passant devant, ça m’a sauté aux yeux !",
        "Je me demande quelles raretés apporte ce bateau au quai… Je file jeter un coup d’œil vite fait !",
        "Ce que sort le wagonnet là, monté au nord ça vaut facilement le double, parole !",
        "Hé, arrête de me suivre en douce ! Si quelque chose te fait envie, dis-le tout net !",
        "J’ai fait du chemin dans ma vie, mais pour la variété et la qualité, cette cour est au sommet !",
        "Un petit malin a voulu me casser les prix tout à l’heure… Ha, il peut toujours courir !",
        "Au retour je vais passer par l’est : il paraît qu’ils manquent cruellement de bonnes étoffes là-bas !",
        "Avec un soleil aussi franc, sortir ma marchandise lui donne encore plus d’éclat !",
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Il pleut, mais j’ai bâché l’étal bien serré dès le début : pas une seule pièce de mouillée !",
        "Les affaires tournent au ralenti sous la pluie, tant mieux, ça me laisse enfin reposer mes jambes !",
        "Cet imper, je l’ai troqué au sud : pas une goutte ne traverse, de la vraie qualité !",
        "Les chemins vont être pleins de boue avec cette flotte, je vais décaler mon départ de deux jours.",
        "Tu es sorti sans imper ? J’en ai plein en stock, je te fais un prix d’ami… Ha ha, je plaisante !",
        "Avec une averse pareille, certains prix vont vite grimper… crois-moi, j’ai le nez pour ça !",
        "Fais gaffe aux flaques ! On ne va jamais bien loin quand on a les pieds trempés !",
        "Ceux qui bravent la pluie pour passer à l’étal sont de vrais clients : je leur fais mon prix le plus juste !",
        "Avec toutes ces années sur les routes, j’ai avalé plus de kilomètres sous la pluie qu’au soleil !",
        "Dès l’éclaircie, je déballe mes plus belles nouveautés et je te laisse choisir en premier !",
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          "Approchez, approchez ! Les bonnes affaires n’attendent pas, les retardataires n’auront plus rien !",
          "Ne passez pas sans vous arrêter ! Touchez la matière, vous verrez tout de suite la qualité !",
          "Hé, vous là-bas ! Oui, oui, c’est à vous que je parle, venez donc jeter un œil !",
          "Tous les prix sont affichés bien net ! Le même prix franc et honnête pour tout le monde !",
          "Attirer le client, c’est tout un métier : il faut la voix qui porte et l’œil bien vif !",
          "Tu vois celui-là ? Ça fait trois fois qu’il lorgne mon étal, je te parie qu’il va venir !",
          "Au lieu de rester là les bras croisés, aide-moi à héler ! Je te file dix pour cent sur les ventes, ha ha !",
          "Arrivage tout frais du nord ! Tout juste déballé, il ne reste déjà plus que ces quelques pièces !",
          "J’ai beau avoir le bras en compote, je continue de faire signe : les clients adorent l’ambiance !",
          "Passez donc faire un tour, même juste pour le plaisir des yeux, ça ne coûte rien !",
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je te le dis tout net : aujourd’hui, c’est {item} qu’il me faut !",
        "J’ai fait trois bourgs sans trouver {item}… Dis, tu n’aurais pas ça par ici, toi ?",
        "{item}… j’ai eu le coup de foudre au premier regard !",
        "Allez, sans détour : tu as {item} ? C’est pile ce que je cherche !",
        "Avant de reprendre la route, j’aimerais vraiment emporter {item} dans mes bagages !",
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        "J’ai déjà pesé ton cadeau et le compte y est largement, passe donc le prendre.",
        "J’ai mis un cadeau de côté pour toi : entièrement gratuit et sans même avoir besoin de marchander.",
        "Ton cadeau t’attend bien sagement dans ma caisse, gardé par ma petite balance.",
        "Viens donc vite chercher ton cadeau : deux jours de plus et je risque de ne plus vouloir le lâcher !",
        "Ton cadeau est fin prêt depuis un moment, passe le récupérer quand tu es dans le coin.",
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        "Tiens, te voilà ! Je viens tout juste d’astiquer ma balance en laiton, elle brille bien, non ?",
        "Il fait drôlement bon aujourd’hui… Quant aux affaires, bah, ha ha, disons que ça vivote !",
        "Dis donc, tu as déjà essayé de monter sur ma balance pour voir ton poids ? … Ha ha, je plaisante.",
        "L’autre jour une grosse averse m’a surpris en chemin, on s’est abrités sous un arbre, ma balance et moi.",
        "Cet article t’intrigue ? Prends tout ton temps, soupèse-le bien en main avant de décider.",
        "Assieds-toi donc souffler un moment… J’ai bien du thé à t’offrir, même s’il a un peu tiédi.",
        "Quelqu’un a voulu me tromper avec un faux poids hier… Je lui ai poliment montré le chemin du retour.",
        "Ça fait dix bonnes années que cette balance me suit partout… Entre nous, elle est plus fiable que moi.",
        "Si tu veux savoir quelque chose, demande sans hésiter : tout ce que je sais, je te le dis franchement.",
        "Tiens, encore toi ! Allez, avoue : tu passes pour mes beaux yeux ou pour mes marchandises ?",
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        "C’est pour moi ? Attends que je le mette sur ma balance pour voir… Ha ha, je plaisante, merci beaucoup !",
        "Voyons… voilà une bien belle pièce, rare et soignée. Merci vraiment !",
        "Dis donc, c’est si rare qu’on m’offre quelque chose pour rien que même ma balance en reste bouche bée !",
        "Merci beaucoup ! Je le range tout au fond de ma caisse, hors commerce pour de bon.",
        "Sacré coup d’œil, dis donc ! Avec un goût pareil, tu es taillé pour le métier de marchand.",
        "Alors je l’accepte avec grand plaisir, et la prochaine fois que tu passes, je te garde du thé bien chaud !",
        "Merci vraiment… Et entre nous, pour une fois, je ne fais aucune blague.",
        "Tu cherches exprès à ce que je te doive une faveur, hein ? Allez, marché conclu avec plaisir !",
        "Ah, il tombe bien en main, juste le bon poids qu’il faut… Merci à toi !",
        "Merci beaucoup, je vais le garder précieusement pour qu’il me tienne compagnie sur la route.",
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        "Oh là là… quelle perle rare ! Mais où donc as-tu réussi à dénicher un trésor pareil ?",
        "Ça fait des années que je le cherche du nord au sud sans succès, et toi tu me l’apportes d’un coup !",
        "Moi qui ai d’habitude la langue bien pendue, tu m’as franchement coupé le souffle aujourd’hui !",
        "J’ai failli le poser sur ma balance pour voir son poids… Bah non, j’ai trop peur de l’abîmer, je le garde en main.",
        "Merci infiniment… Laisse-moi respirer un grand coup pour savourer tout doucement ma joie.",
        "Je comptais encore tenter ma chance au sud lors de mon prochain voyage… Quelle surprise, vraiment !",
        "Je n’avais glissé ça qu’en passant au fil de la conversation, et tu l’as vraiment gardé en tête ?",
        "Merveilleux, tout simplement merveilleux ! Ne refuse pas : dès que je plie boutique, c’est moi qui t’offre un verre !",
        "Je vais l’accrocher juste près de ma balance en laiton pour l’avoir sous les yeux chaque jour en route.",
        "Bon, bon, tu as gagné haut la main cette fois : je m’incline sans discuter !",
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: "Ton cadeau est bien rangé dans ma caisse, passe donc le prendre quand tu as un moment.",
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: "Tiens-le bien en main, je te garantis qu’il fait largement son poids !",
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        "J’ai laissé l’étal sous la garde de ma balance pour venir me dégourdir tranquillement les jambes.",
        "Regarde-moi ce beau mouton bien dodu là-bas… Rassure-toi, je ne fais pas dans le bétail, ha ha !",
        "Combien porte ce wagonnet à chaque tour ? Rien qu’à l’œil, je parie que je tombe presque juste.",
        "Avec ce vent marin chargé de sel, il va encore falloir que je frotte ma balance en laiton en rentrant.",
        "Flâner tranquillement dans votre cour, c’est tout de même bien plus reposant qu’une journée sur les sentiers !",
        "Tiens, te voilà ! J’avais justement une petite histoire à te raconter… Ah mince, elle vient de m’échapper !",
        "Toutes les récoltes de ces champs sont si régulières qu’on peut les vendre sans même avoir à trier.",
        "Un nouvel arrivage du côté de l’Entrepôt, pas vrai ? Rien qu’au bruit des pas, je le devine d’ici.",
        "Un bon bain de soleil réchauffe le bonhomme autant que la balance, ça met tout de suite d’humeur douce.",
        "Doucement, doucement, ménage mes vieux os… Ha ha, je plaisante, je suis encore tout jeune !",
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        "Avec cette pluie, j’ai emmitouflé ma balance sous trois épaisseurs de tissu, mieux couverte que moi !",
        "Cet imper a beau être vieux et rapiécé deux fois, il tient toujours aussi bien contre les averses.",
        "Personne sur les chemins sous cette pluie… Eh bien tant mieux, même le commerce a droit à un jour de repos.",
        "Regarde comme cette pluie tombe régulièrement : tout comme sur ma balance, ni trop, ni trop peu.",
        "Ça glisse par ici, allons-y doucement : moi je me relève d’une chute, mais si ma balance casse, j’en pleurerais !",
        "Au fond, la pluie c’est l’idéal pour boire un thé et bavarder : personne ne court, et moi j’ai tout mon temps.",
        "Le ciel gris qui se reflète dans les flaques a un sacré charme… Dommage que ça ne se vende pas en caisse !",
        "Dès qu’il pleut, les cours se mettent à bouger un peu… Je pèse déjà tout ça dans ma tête.",
        "Tu es tout trempé ? Viens vite te mettre à l’abri sous la grande toile de mon étal, il y a de la place !",
        "Une fois l’averse passée, il faudra bien deux jours pour que la boue sèche avant que je reprenne la route.",
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          "Approchez, venez voir tranquillement : rien ne presse, prenez tout votre temps pour choisir.",
          "Rassurez-vous, ma balance est juste au grain près : essayez-la vous-même si vous voulez voir !",
          "Ne soyez pas timides en passant, venir jeter un coup d’œil ne vous coûtera pas un sou !",
          "Bonne route alors… Hé, vraiment pas un petit dernier coup d’œil avant de filer ?",
          "Accueillir les clients, c’est comme astiquer le laiton : ça ne se brusque pas, tout est affaire de patience.",
          "Je viens tout juste d’ouvrir la caisse de raretés : une fois ces quelques pièces parties, il n’y en aura plus !",
          "Tiens, cette tête-là me dit quelque chose… Ha ha, je plaisante, viens donc t’asseoir et discuter un brin !",
          "J’ai beau faire signe à la ronde, ce sont surtout les habitués qui viennent… Et au fond, ça me va très bien.",
          "Prix honnête et bon poids, voilà dix ans que je le répète la tête haute !",
          "Beau soleil et du monde dans la cour… Pas question de reposer mon bras, je continue de faire signe !",
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        "Je bavarde comme ça, mais entre nous c’est sérieux : aujourd’hui, j’aimerais bien {item}.",
        "J’ai justement une petite place libre près de ma balance, pile ce qu’il faut pour {item}.",
        "Tiens, ça fait des années que je cherche {item}, et voilà que ça me reprend aujourd’hui.",
        "Allez, sans marchander cette fois : ce qui me ferait plaisir, c’est {item}.",
        "Devine ce que j’aimerais le plus emporter sur la route ? {item}, parole de marchand !",
      ],
    },
  },
};
