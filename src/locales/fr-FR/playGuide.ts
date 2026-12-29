// 玩法引导（src/view/play-guide-text.ts）的全部文字：询问按钮、「不再提示」确认窗、课名、
// 各课询问句与引导句、地图段与页面段亮圈旁的小气泡台词。式样见 docs/tasks/2026-12-17-guided-play.md §9、§15.3。
// 讲解者为课的引导岗位的当班角色：游戏时钟 06:00–22:00 为该岗位当前外观的管理员（female／male 两版），
// 22:00–06:00 为夜班代工机器人，机器人只有 robot 一套，男女外观共用。
// talk：询问句、引导句显示在讲解者头顶气泡：320 逻辑像素竖屏下气泡文字区 268px，15px 字，每行全角 17／半角 32，最多 4 行；
// 每句上限全角 24。「」括起的词显示为红色强调。
// tips：小气泡显示在亮圈旁：14px 字，最大宽 240 逻辑像素（含左侧头像），最多 2 行；固定部分上限全角 12，
// 代入名称后不超过 2 行（每行容纳字数取决于头像宽与内边距，由 src/view/onboarding-overlay.ts 实现，待确认）。
// 占位符：{action} 安排按钮文字、{item} 品项名、{buy} 购买按钮文字、{building} 建筑名（沿用导航页名）、
// {place} 胶囊加速类别名（沿用 production.capsuleCategory）、{lesson} 课名（lessonNames）。
export default {
  ask: {
    // 用途：询问气泡台词下方左键，同意教学（两键并排，高 44、间距 8，每键宽 =（气泡宽 − 28）÷ 2；320 竖屏下每键约 130px，文字区约 122px，15px 字 compactLabel，单行，超宽等比缩小）｜上限：全角 8／半角 14（按 122 ÷ 15、122 ÷ 8.25 推算，未验证）
    teach: 'Montre-moi',
    // 用途：询问气泡台词下方右键，拒绝教学并打开「不再提示」确认窗（尺寸同左键）｜上限：全角 8／半角 14（推算依据同左键，未验证）
    skip: 'Non merci',
  },
  decline: {
    // 用途：「不再提示」居中确认窗标题（src/view/center-confirm.ts，卡宽 288px，标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Ne plus proposer',
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，最多 4 行
    body: 'Le guide 「{lesson}」 ne vous sera plus proposé. Voulez-vous vraiment le désactiver ?',
    // 左键「取消」沿用 common.cancel，不在本分类重复收录
    // 用途：「不再提示」确认窗右键，写入不再提示（按钮宽 122px，文字区 106px，16px 字，最多 2 行）｜上限：全角 6／半角 12
    confirm: 'Désactiver',
  },
  // 课名，键为课 ID；代入确认窗正文 {lesson}
  lessonNames: {
    // 用途：课 field 课名｜上限：全角 6／半角 12
    field: 'Agriculture',
    // 用途：课 processing 课名｜上限：全角 6／半角 12
    processing: 'Préparation',
    // 用途：课 research 课名｜上限：全角 6／半角 12
    research: 'Recherche',
    // 用途：课 refining 课名｜上限：全角 6／半角 12
    refining: 'Fabrication',
    // 用途：课 orders 课名｜上限：全角 6／半角 12
    orders: 'Commandes',
    // 用途：课 upgrade 课名｜上限：全角 6／半角 12
    upgrade: 'Améliorer',
    // 用途：课 livestock 课名｜上限：全角 6／半角 12
    livestock: 'Élevage',
    // 用途：课 fish 课名｜上限：全角 6／半角 12
    fish: 'Pisciculture',
    // 用途：课 mine 课名｜上限：全角 6／半角 12
    mine: 'Mines',
    // 用途：课 capsule 课名｜上限：全角 6／半角 12
    capsule: 'Capsules temporelles',
    // 用途：课 expedition 课名｜上限：全角 6／半角 12
    expedition: 'Expédition',
    // 用途：课 merchantTrade 课名｜上限：全角 6／半角 12
    merchantTrade: 'Marchand',
    // 用途：课 market 课名｜上限：全角 6／半角 12
    market: 'Cours du marché',
    // 用途：课 tech 课名｜上限：全角 6／半角 12
    tech: 'Améliorations',
    // 用途：课 sellFarm 课名｜上限：全角 6／半角 12
    sellFarm: 'Vendre le manoir',
    // 用途：课 commerce 课名｜上限：全角 6／半角 12
    commerce: 'Commerce',
    // 用途：课 house 课名｜上限：全角 6／半角 12
    house: 'Maisons',
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Le champ est libre… On sème ensemble ?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Viens aux Champs, on ira doucement.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: 'Un champ libre, quel gâchis ! On sème ?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Viens donc voir les Champs avec moi.' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Champ libre. Charger le guide des semis ?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Champs. Suivre le guide.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: 'Tout est prêt au poste ! Je te guide ?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: 'Vite, suis-moi en Préparation !' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'On a tout. On prépare un lot ensemble ?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'Viens en Préparation, on prendra le temps.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Poste et stock prêts. Guide de préparation ?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Préparation. Suivre le guide.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'On a 100 points ordinaires ! On tente ?',
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: 'Viens dans 「Recherche」 ! On va apprendre quoi ?' },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Un tirage est possible. Je t’explique ?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: 'Dans 「Recherche」, voyons le résultat ensemble.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 points de recherche ordinaires. Charger le guide ?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Recherche. Suivre le guide.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Tout est prêt. On fabrique un produit ?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Viens en Fabrication, les mains propres.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'On a tout ! Tu veux apprendre le métier ?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'Viens en Fabrication, je te montre ça.' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Poste et stock prêts. Guide de fabrication ?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Fabrication. Suivre le guide.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: 'Une commande ! Je te montre comment faire ?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: 'Pff, traîne pas ! Par ici, les Commandes.' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Une commande arrive. On l’accepte ensemble ?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'À ton rythme, suis-moi aux Commandes.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Nouvelle commande. Guide d’acceptation ?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Commandes. Suivre le guide.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: 'Tout y est ! Je te montre comment livrer ?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: 'Allez, viens aux Commandes !' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Le stock est prêt. On livre ensemble ?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Aux Commandes, vérifions avant de livrer.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Commande prête. Guide de livraison ?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Commandes. Suivre le guide.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'On a l’or… On améliore un champ ?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'Aux Champs, choisissons-en un ensemble.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'On améliore un champ pour récolter plus ?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Viens aux Champs. De l’or bien placé, ça !' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Pièces d’or suffisantes. Guide d’amélioration ?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Champs. Suivre le guide.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: 'On peut élever des bêtes ! Tu veux voir ?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: 'Hé hé, viens vite du côté de l’Élevage !' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: 'On peut élever des bêtes. On en choisit une ?',
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'Suis-moi tranquillement vers l’Élevage.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Élevage possible. Charger le guide ?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Élevage. Suivre le guide.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: 'Hé, à nous les poissons ! On se lance ?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: 'Cap sur la Pisciculture !' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: 'On peut élever des poissons ! On essaie ?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'Allez, viens, on en parle au bord de l’eau.' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Pisciculture possible. Charger le guide ?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Pisciculture. Suivre le guide.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '… On peut ouvrir une mine. Je t’accompagne ?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: '… Viens aux Mines, je te guide.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: 'On peut creuser. On choisit un minerai ?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Viens aux Mines, une étape à la fois.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Extraction possible. Charger le guide ?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Mines. Suivre le guide.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: 'Des capsules temporelles ! On accélère ?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Allez, on va d’abord voir côté {place}.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Assez de capsules. On teste l’accélération ?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Commençons côté {place}, dans l’ordre.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 capsules temporelles. Voir le guide ?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: '{place}. Suivre le guide.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: 'On part vendre au Marché des environs ?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: 'Viens à mon étal, on charge et on file !' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: 'Et si ce lot partait te rapporter de l’or ?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Sans se presser, viens charger chez moi.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Marché des environs accessible. Guide ?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Marchand. Suivre le guide.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: 'La caravane est là ! On va toucher l’or ?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: 'Viens vite à mon étal récupérer ton or !' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: 'La caravane est là. On compte les gains ?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Allez, passe chez moi qu’on compte les pièces.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Caravane rentrée. Guide d’encaissement ?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Marchand. Suivre le guide.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: 'Tu as ce que j’achète ! Une première vente ?',
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: 'Viens à l’étal, je te donne mon prix d’achat !' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Tu as ce que je cherche. On fait affaire ?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'À l’étal, vérifions prix et quantités.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Article demandé en stock. Guide de vente ?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Marchand. Suivre le guide.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: 'Le prix grimpe ! On en profite pour vendre ?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'À l’Entrepôt, je te montre les hausses.' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'Euh… Les prix montent. On vend ensemble ?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Viens à l’Entrepôt, si tu veux bien.' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Prix en hausse. Guide du marché ?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Entrepôt. Suivre le guide.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'On a des points avancés ! On les essaie ?',
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: 'Vite, 「Recherche」 puis 「Améliorations」 !' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'On étudie une amélioration permanente ?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: 'Dans 「Recherche」, voyons 「Améliorations」.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Points de recherche avancés. Charger le guide ?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Recherche. Suivre le guide.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: 'Vous voulez voir l’offre pour le manoir ?',
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: 'Suivez-moi dans 「Gestion」 pour voir l’offre.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: 'On regarde combien vaut le manoir ?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: 'Dans 「Gestion」, parlons du prochain départ !' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Prix du manoir en points de recherche avancés ?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Gestion. Suivre le guide.' },
    },
    commerceBuild: {
      // 用途：商业课建店询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: 'Dring-dring ! On peut ouvrir le 「Marché brut」, je t’aide ?',
        // 用途：商业课建店引导句（蜜可）｜上限：全角 24
        lead: 'Viens vite dans 「Commerce」, on lance le 「Marché brut」 !' },
      // 用途：商业课建店询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: 'Le manoir est prêt. Je t’aide à bâtir le 「Marché brut」 ?',
        // 用途：商业课建店引导句（克洛）｜上限：全角 24
        lead: 'Suis-moi dans 「Commerce」, on installe le 「Marché brut」.' },
      // 用途：商业课建店询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Construction de boutique prête. Charger le guide ?',
        // 用途：商业课建店引导句（夜班机器人）｜上限：全角 24
        lead: 'Commerce. Suivre le guide.' },
    },
    commerceRestock: {
      // 用途：商业课补货询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: 'Les rayons sont vides ! On les garnit ensemble ?',
        // 用途：商业课补货引导句（蜜可）｜上限：全角 24
        lead: 'Suis-moi dans 「Commerce」, on fait le plein !' },
      // 用途：商业课补货询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: 'Les rayons sont vides. Veux-tu voir comment les garnir ?',
        // 用途：商业课补货引导句（克洛）｜上限：全角 24
        lead: 'Allons dans 「Commerce」 gérer ton stock.' },
      // 用途：商业课补货询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Boutique construite. Guide de remplissage ?',
        // 用途：商业课补货引导句（夜班机器人）｜上限：全角 24
        lead: 'Commerce. Suivre le guide.' },
    },
    houseBuy: {
      // 用途：房屋课购屋阶段询问句（建造女管理员妮娅）｜上限：全角 24
      female: { ask: 'Pff, envie de bâtir ta première maison ? Je trace mon cercle magique ?',
        // 用途：房屋课购屋阶段引导句（妮娅）｜上限：全角 24
        lead: 'Ouvre 「Construire」, va sur 「Maisons」 et choisis 「Maisonnette」 !' },
      // 用途：房屋课购屋阶段询问句（建造男管理员赫曼）｜上限：全角 24
      male: { ask: 'Il est temps d’avoir ton chez-toi. On choisit ta première maison ?',
        // 用途：房屋课购屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Allons dans 「Construire」, onglet 「Maisons」, voir 「Maisonnette」.' },
      // 用途：房屋课购屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Première maison disponible. Charger le guide ?',
        // 用途：房屋课购屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Construire. Suivre le guide.' },
    },
    houseEnter: {
      // 用途：房屋课进屋阶段询问句（妮娅）｜上限：全角 24
      female: { ask: 'Ta maison est debout ! On entre lancer mon cercle intérieur ?',
        // 用途：房屋课进屋阶段引导句（妮娅）｜上限：全角 24
        lead: 'Touche 「Maisonnette」 sur la carte, puis 「Entrer」 !' },
      // 用途：房屋课进屋阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'La maison est bien posée. On entre la décorer tranquillement ?',
        // 用途：房屋课进屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Touche 「Maisonnette」 sur la carte, puis appuie sur 「Entrer」.' },
      // 用途：房屋课进屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Maison placée. Guide d’accès à l’intérieur ?',
        // 用途：房屋课进屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Toucher Maisonnette, puis Entrer.' },
    },
    houseInterior: {
      // 用途：房屋课室内装修阶段询问句（妮娅）｜上限：全角 24
      female: { ask: 'Nous voilà dedans ! Pas que je m’inquiète, mais tu veux mon aide pour décorer ?',
        // 用途：房屋课室内装修阶段引导句（妮娅）｜上限：全角 24
        lead: 'Touche 「Décorer」, on va métamorphoser cet endroit !' },
      // 用途：房屋课室内装修阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'C’est tout cosy ici. On décore et meuble ensemble ?',
        // 用途：房屋课室内装修阶段引导句（赫曼）｜上限：全角 24
        lead: 'Ouvre 「Décorer」, on avance pas à pas, sans se presser.' },
      // 用途：房屋课室内装修阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Intérieur ouvert. Charger le guide de décoration ?',
        // 用途：房屋课室内装修阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Décorer. Suivre le guide.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building} ici.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre ce champ.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tiens, touche 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Reviens à 「Tout」.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'On sème 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'D’accord ? 「Modifier」.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Touche 「{buy}」 ici.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis touche 「Choisir」.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: 'Juste là, 「Placer」.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Touche 「Améliorer」.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Puis 「Confirmer」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bien ! 「{item}」 pousse. Récolte en stock dans {time}.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: 'Bon choix ! On attend de semer 「{item}」.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: 'Joli champ ! On peut y semer.',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bravo ! Ce champ donnera plus par récolte.',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre ce champ.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Allez, touche 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Reviens à 「Tout」.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'On sème 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Ça va ? 「Modifier」.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Touche 「{buy}」.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis 「Choisir」.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Impeccable, 「Placer」 !',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Touche 「Améliorer」.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Prix bon ? 「Confirmer」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bien semé ! 「{item}」 : récolte en stock dans {time}.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Bon choix ! Reste à semer.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: 'Beau champ ! Pas de friche, sème vite !',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien investi ! Ce champ donnera plus.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}, hop !',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre vite ce poste !',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hop, touche 「{action}」 !',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Cherche dans 「Tout」 !',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Prends 「{item}」 !',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Ça te va ? 「Modifier」.',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Vite, 「{buy}」 !',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis 「Choisir」 !',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: 'Nickel, 「Placer」 !',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Allez, 「Améliorer」 !',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Vite, 「Confirmer」 !',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Top ! 「{item}」 dans {time}. On enchaîne si on a de quoi !',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Bien vu ! Tout démarre dès qu’on a de quoi !',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: 'Poste en place ! Donne-lui du travail !',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bravo ! Dès le prochain lot, on fera plus !',
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}.',
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre ce poste.',
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Puis 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Reviens à 「Tout」.',
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Choisis 「{item}」, voilà.',
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Ça te va ? 「Modifier」.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tiens, touche 「{buy}」.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis touche 「Choisir」.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Bien, 「Placer」.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Touche 「Améliorer」.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Puis 「Confirmer」.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bien ! 「{item}」 dans {time}. On continue si le stock suit.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'C’est choisi. On démarre dès qu’on a tout.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Poste prêt ! Choisissons une recette.',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Voilà, on fera plus dès le prochain lot.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre ce poste.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Touche 「{action}」 ici.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Passe sur 「Tout」.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'On prend 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Changer ? 「Modifier」.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Touche 「{buy}」.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: 'Maintenant, 「Choisir」.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Ça te va ? 「Placer」.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Touche 「Améliorer」.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Puis 「Confirmer」.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bon travail. 「{item}」 dans {time}. La suite dépend du stock.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Très bien. Le poste attend les matières.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Poste prêt ! À toi de choisir la recette.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien. On fera plus dès le prochain lot.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building} ici.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre et regarde bien.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Allez, touche 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Recettes dans 「Tout」.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'On fabrique 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Ça y est ? 「Modifier」 !',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Touche 「{buy}」.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis touche 「Choisir」.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'Juste là, 「Placer」 !',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Touche 「Améliorer」.',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Puis 「Confirmer」 !',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bravo ! 「{item}」 dans {time}. La suite dépend du stock !',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Bon choix ! On démarre dès qu’on a tout.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: 'Beau poste ! Choisis donc une recette.',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien ! Prochain lot plus gros, prévois plus de matières !',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Vite, touche {building} !',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre cet enclos !',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Allez, 「{action}」 !',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Reviens à 「Tout」 !',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Prends 「{item}」 !',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'On change ? 「Modifier」 !',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Vite, 「{buy}」 !',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: 'Et puis 「Choisir」 !',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: 'Juste ici, 「Placer」 !',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Vite, 「Améliorer」 !',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Puis 「Confirmer」 !',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bravo ! On élève 「{item}」. Récolte dans {time} !',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Super choix ! Je chouchoute les petits !',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: 'Bel enclos ! On choisit une bête ?',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bravo ! L’enclos donnera plus par lot !',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building} ici.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre cet enclos.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Touche 「{action}」, voilà.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Reviens à 「Tout」.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'On va élever 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Ça va ? 「Modifier」.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Touche 「{buy}」, va.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis touche 「Choisir」.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'On y va ? 「Placer」.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Touche 「Améliorer」.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Ça va ? 「Confirmer」.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Va pour 「{item}」. On récolte dans {time}.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Bon choix, je prends soin des bêtes.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Enclos prêt ! On choisit une race ?',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ça y est, l’enclos produira plus.',
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Allez, fonce sur {building} !',
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre vite ce bassin !',
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Touche 「{action}」 !',
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Vite, 「Tout」 !',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'On prend 「{item}」 !',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'On change ? 「Modifier」 !',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Allez, 「{buy}」 !',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis 「Choisir」 !',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: 'Super coin, 「Placer」 !',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Allez, 「Améliorer」 !',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Touche 「Confirmer」 !',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bravo ! 「{item}」 à l’eau ! Je pêche dans {time} !',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Bon choix ! Je prends le relais !',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: 'Beau bassin ! Vite, les alevins !',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien joué ! Ce bassin donnera plus !',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}, suis-moi !',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre donc ce bassin.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Allez, touche 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，代入后最多 2 行
        filterAll: 'Reviens à 「Tout」.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Va pour 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'D’accord ? 「Modifier」.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Allez, touche 「{buy}」.',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis touche 「Choisir」.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'C’est bon ? 「Placer」.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Touche 「Améliorer」.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Touche 「Confirmer」 !',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bien ! 「{item}」 à l’eau ! Je relève le filet dans {time}.',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Bon choix, je veille sur les poissons.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: 'Bassin prêt ! À nous les alevins !',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bravo ! On aura plus de poissons par lot !',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '… Touche {building}.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: '… Ouvre ici pour voir.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Touche 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Reviens à 「Tout」.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '… On choisit 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '… Ça te va ? 「Modifier」.',
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Touche 「{buy}」 ici.',
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: 'Touche 「Choisir」.',
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: 'Ici, 「Placer」.',
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: '… Touche 「Améliorer」.',
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Touche 「Confirmer」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bien… La mine tourne. 「{item}」 en stock dans {time}.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Bon choix… Attendons le départ.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: 'La mine est prête. Choisis un minerai.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien… On extraira plus par lot.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Ouvre la mine.',
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Touche 「{action}」 ici.',
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Ouvre 「Tout」.',
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'On prend 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Vérifie. 「Modifier」.',
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Touche 「{buy}」.',
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: 'Puis 「Choisir」.',
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: 'Ça va ? 「Placer」.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Touche 「Améliorer」.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Touche 「Confirmer」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bien. On extrait 「{item}」. En stock dans {time}.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Bon choix. Préparons l’extraction.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Mine prête ! Choisis ton minerai.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien. La mine donnera plus par lot.',
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Allez, touche {building} !',
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Ouvre la commande !',
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: '「Livrer maintenant」 !',
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Allez, touche 「Livrer」 !',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: 'Vite, 「Accepter」 !',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Commande acceptée ! Livre le lot complet !',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: 'Bien livré ! Tu as ta récompense.',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}, voilà.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Ouvre la commande.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: '「Livrer maintenant」.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Touche 「Livrer」.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: 'Touche 「Accepter」.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Tu as pris la commande. Livre le lot entier.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: 'Bravo ! Commande livrée, gain en poche.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building} ici.',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'En bas, 「Accélérer」.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Hop, 「Accélérer」 !',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Bravo ! Toute la catégorie a avancé !',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche d’abord {building}.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Touche 「Accélérer」.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Puis 「Accélérer」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Les capsules ont avancé toute la catégorie.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building} !',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Ouvre 「Expédition」 !',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: '「Marché des environs」 !',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Chargement auto」 !',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: 'Touche 「Partir」 !',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Puis 「Confirmer」 !',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: '「Récupérer les récompenses」 !',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Passe sur 「Vendre」 !',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: 'Fais glisser ici !',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: '「Choisir la quantité」 !',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: 'Prix vérifié ? Touche !',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Caravane en route ! Viens encaisser dans {time}.',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: 'Or reçu ! Ça valait le voyage !',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: 'Vendu ! J’ai le lot, à toi l’or !',
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}, je suis là.',
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Ouvre 「Expédition」.',
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: '「Marché des environs」.',
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Chargement auto」.',
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: 'Tout est bon, 「Partir」.',
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Puis 「Confirmer」.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: '「Récupérer les récompenses」 !',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Passe côté 「Vendre」.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Fais glisser ici.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: '「Choisir la quantité」.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: 'Le prix te va ? Clique.',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'La caravane rentre dans {time}. Viens encaisser !',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: 'L’or est là ! À toi de compter.',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: 'Marché conclu ! J’ai le lot, compte ton or.',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: '「Cours du marché」.',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'C’est bon ? Referme.',
        // 用途：行情弹窗「涨价」页签一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        tabRising: 'Va voir 「Hausses」.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（薇珀），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: 'Touche 「{item}」 !',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Passe sur 「Tout」.',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: 'Juste là, 「Vendre」 !',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Combien tu vends ?',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: 'Clic, 「Confirmer」 !',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Ouvre 「Détails」.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Va à 「Stock minimum」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Bien vendu ! L’or est en caisse.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: 'Voilà ! Fixe la réserve puis 「Enregistrer」.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}…',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: '「Cours du marché」.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Ferme après lecture.',
        // 用途：行情弹窗「涨价」页签一环（米昂）｜上限：固定部分全角 12，最多 2 行
        tabRising: 'Va voir 「Hausses」.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（米昂），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: 'Touche la carte 「{item}」.',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Voilà, passe sur 「Tout」.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'Touche 「Vendre」.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'Choisis combien.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: 'Touche 「Confirmer」.',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: 'Ouvre 「Détails」.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Va à 「Stock minimum」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Voilà, le lot est vendu. L’or est là.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: 'Bien… Mets plus de 0 puis 「Enregistrer」.',
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building} !',
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Passe sur 「Recherche」 !',
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: '「Rechercher une fois」 !',
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Ouvre 「Améliorations」 !',
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Coche 「Possible」 !',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: '「Durée hors ligne」 !',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: 'Essaie 「Confirmer」 !',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Plus de temps hors ligne ! La tâche vaut 15 points avancés !',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: 'Oh, le résultat ! Encore si on a les points ?',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building}.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Ouvre 「Recherche」.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: '「Rechercher une fois」.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: '「Améliorations」.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Coche 「Possible」.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: '「Durée hors ligne」.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: 'Puis 「Confirmer」.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'On gagne du temps hors ligne et 15 points avancés grâce à la tâche.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'C’est noté. On continue si on a les points.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touchez {building}.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: '「Vendre le manoir」.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Voici l’offre. À vous de décider.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building} !',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: '「Vendre le manoir」 !',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Voilà l’offre ! Voyons ce que tu gardes.',
      },
    },
    commerce: {
      female: {
        // 用途：地图段商业楼建筑旁小气泡（蜜可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Touche {building} !',
        // 用途：商业页未建商店「前往建造」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: 'Touche 「Construire」 !',
        // 用途：地图摆放商店「确认放置」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Parfait, 「Placer」 !',
        // 用途：商店放置成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'Super, ta boutique est prête ! Garnis-la et regarde les pièces arriver !',
        // 用途：商业页已建商店「查看商店」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: 'Touche 「Voir boutique」 !',
        // 用途：单店详情「一键补货」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: 'Hop, touche 「Remplir」 !',
        // 用途：商店补货成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Bravo ! Attends les pièces sans souci : la boutique vend automatiquement le plus cher chaque minute !',
        // 用途：单店详情库存或营销升级一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: 'Monte 「Stockage」 ou 「Marketing」 !',
        // 用途：商店升级成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Belle amélioration ! Plus de place ou des ventes encore plus rapides !',
      },
      male: {
        // 用途：地图段商业楼建筑旁小气泡（克洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Ouvre {building}.',
        // 用途：商业页未建商店「前往建造」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: 'Touche 「Construire」.',
        // 用途：地图摆放商店「确认放置」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Valide avec 「Placer」.',
        // 用途：商店放置成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'La boutique est bâtie. Il ne reste plus qu’à l’ouvrir et la garnir.',
        // 用途：商业页已建商店「查看商店」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: 'Touche 「Voir boutique」.',
        // 用途：单店详情「一键补货」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: 'Touche 「Remplir」.',
        // 用途：商店补货成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Bien joué. Patiente simplement : la boutique vend automatiquement le plus cher chaque minute et encaisse.',
        // 用途：单店详情库存或营销升级一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: 'Améliore 「Stockage」 ou 「Marketing」.',
        // 用途：商店升级成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Amélioration effectuée. Ta capacité ou ta vitesse de vente progresse.',
      },
    },
    construction: {
      female: {
        // 用途：大地图「建造」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openBuild: 'Ouvre 「Construire」 !',
        // 用途：建造弹窗「房屋」页签一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tabHouse: 'Va dans 「Maisons」 !',
        // 用途：建造弹窗「独栋单间」卡片一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        pickCabin: 'Choisis 「Maisonnette」 !',
        // 用途：地图摆放房屋「确认放置」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Super coin ! 「Placer」 !',
        // 用途：大地图点击已摆放房屋一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapCabin: 'Touche 「Maisonnette」 !',
        // 用途：屋顶气泡「进入」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        enterCabin: 'Touche 「Entrer」 !',
        // 用途：室内「装修」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openDecorate: 'Ouvre 「Décorer」 !',
        // 用途：室内装修分类页签一环（妮娅），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: 'Passe sur 「{tab}」 !',
        // 用途：室内地板／墙面／门材质选择一环（妮娅），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: 'Choisis 「{item}」 !',
        // 用途：室内点击目标房间预览材质一环（妮娅），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: 'Touche 「{room}」 !',
        // 用途：室内点击内门预览门样式一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'Touche la porte intérieure !',
        // 用途：室内材质与内门「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: 'Impeccable ! 「Confirmer」 !',
        // 用途：室内选择家具卡片一环（妮娅），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: 'Prends 「{item}」 !',
        // 用途：室内家具「旋转」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: 'Touche 「Pivoter」 !',
        // 用途：室内家具「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Nickel ! 「Confirmer」 !',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'Pff, pas un millimètre de travers ! Tes 2 200 pièces de platine déco sont arrivées : touche 「Maisonnette」 et entre !',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Bienvenue chez toi ! Ces 2 200 pièces de platine suffisent pile pour les finitions et les meubles essentiels. Changeons sols, murs et porte d’abord !',
        // 用途：硬装完成短赞，转场布置卫浴间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'Oh, tu as vraiment l’œil pour les matières ! On équipe 「Bain & WC」 en premier !',
        // 用途：卫浴完成短赞，转场布置单间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Bain & WC」 brille de mille feux ! Passons aux meubles de la pièce 「Studio」 !',
        // 用途：结课夸奖第 1 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'Bluffant ! Harmonie des couleurs, coins bien pensés, meubles choisis et lumière douce… quel goût remarquable !',
        // 用途：结课夸奖第 2 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: 'Bravo pour les 1 000 pièces de platine gagnées ! Change lumières et meubles quand tu veux, ou offre-toi de plus grandes villas plus tard !',
      },
      male: {
        // 用途：大地图「建造」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openBuild: 'Touche 「Construire」.',
        // 用途：建造弹窗「房屋」页签一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tabHouse: 'Ouvre 「Maisons」.',
        // 用途：建造弹窗「独栋单间」卡片一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        pickCabin: 'Choisis 「Maisonnette」.',
        // 用途：地图摆放房屋「确认放置」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Joli coin : 「Placer」.',
        // 用途：大地图点击已摆放房屋一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapCabin: 'Touche 「Maisonnette」.',
        // 用途：屋顶气泡「进入」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        enterCabin: 'Touche 「Entrer」.',
        // 用途：室内「装修」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openDecorate: 'Ouvre 「Décorer」.',
        // 用途：室内装修分类页签一环（赫曼），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: 'Ouvre l’onglet 「{tab}」.',
        // 用途：室内地板／墙面／门材质选择一环（赫曼），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: 'Essaie 「{item}」.',
        // 用途：室内点击目标房间预览材质一环（赫曼），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: 'Touche la pièce 「{room}」.',
        // 用途：室内点击内门预览门样式一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'Touche la porte intérieure.',
        // 用途：室内材质与内门「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: 'Ça te plaît ? 「Confirmer」.',
        // 用途：室内选择家具卡片一环（赫曼），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: 'Choisis 「{item}」.',
        // 用途：室内家具「旋转」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: 'Utilise 「Pivoter」.',
        // 用途：室内家具「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Très bien : 「Confirmer」.',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'La maison est posée bien d’aplomb. Tu as reçu 2 200 pièces de platine pour décorer ; entrons voir ça ensemble.',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Bienvenue dans ton nouveau nid. 2 200 pièces de platine couvrent tout juste finitions et meubles essentiels. Commençons par sols, murs et porte.',
        // 用途：硬装完成短赞，转场布置卫浴间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'Ces finitions s’accordent à merveille. Aménageons tranquillement 「Bain & WC」 d’abord.',
        // 用途：卫浴完成短赞，转场布置单间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Bain & WC」 est tout propre et accueillant. Passons maintenant à la pièce 「Studio」.',
        // 用途：结课夸奖第 1 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'Quel foyer chaleureux. Les teintes, les zones, les meubles et cette lumière dorée montrent un goût très sûr.',
        // 用途：结课夸奖第 2 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: 'Félicitations pour tes 1 000 pièces de platine. Tu pourras modifier lumières et meubles à ta guise ou ajouter de plus grandes villas plus tard.',
      },
    },
    // 夜班机器人一套，全部岗位共用；merchant 与 warehouse 的 amount 同键同文
    robot: {
      // 用途：地图段目标建筑旁小气泡（夜班机器人），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
      building: 'Ouvrir {building}.',
      // 用途：生产页点开产线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      open: 'Ouvrir la ligne.',
      // 用途：安排按钮一环（夜班机器人），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      assign: 'Toucher 「{action}」.',
      // 用途：目标品项一环（夜班机器人），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
      choice: 'Choisir 「{item}」.',
      // 用途：改动排产确认窗「改吧」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmPlan: 'Vérifier et 「Modifier」.',
      // 用途：购买产线按钮一环（夜班机器人），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      buy: 'Toucher 「{buy}」.',
      // 用途：「选择位置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pick: 'Toucher 「Choisir」.',
      // 用途：「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      place: 'Toucher 「Placer」.',
      // 用途：产线「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      upgrade: 'Toucher 「Améliorer」.',
      // 用途：产线升级「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmUpgrade: 'Toucher 「Confirmer」.',
      // 用途：目标订单卡（打开订单详情）一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openOrder: 'Ouvrir la commande.',
      // 用途：订单卡「立即交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliverNow: '「Livrer maintenant」.',
      // 用途：订单卡「交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliver: 'Toucher 「Livrer」.',
      // 用途：订单卡「接受」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accept: 'Toucher 「Accepter」.',
      // 用途：生产页页脚「加速」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accelerate: 'Toucher 「Accélérer」.',
      // 用途：加速弹窗「加速」确认一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmAccelerate: 'Toucher 「Accélérer」.',
      // 用途：行脚商「远征」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabExpedition: 'Ouvrir 「Expédition」.',
      // 用途：「近郊集市」路线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      route: '「Marché des environs」.',
      // 用途：「一键装货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      autoLoad: '「Chargement auto」.',
      // 用途：「出发」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      start: 'Toucher 「Partir」.',
      // 用途：出发确认弹窗确认按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      startConfirm: 'Confirmer le départ.',
      // 用途：「领取奖励」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      claim: '「Récupérer les récompenses」.',
      // 用途：行脚商「卖出」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabSell: 'Ouvrir 「Vendre」.',
      // 用途：行脚商卖出与仓库出售的数量进度条一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      amount: 'Glisser pour choisir.',
      // 用途：行脚商求购品「选择数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      chooseAmount: '「Choisir la quantité」.',
      // 用途：「确认卖出」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSell: '「Confirmer la vente」.',
      // 用途：仓库「市场行情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      market: '「Cours du marché」.',
      // 用途：行情弹窗关闭按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      closeMarket: 'Fermer les cours.',
      // 用途：行情弹窗「涨价」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabRising: 'Ouvrir 「Hausses」.',
      // 用途：行情弹窗今日涨价板目标物品卡片一环（夜班机器人），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
      marketItem: 'Toucher 「{item}」.',
      // 用途：仓库「全部」筛选一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterAll: 'Toucher 「Tout」.',
      // 用途：目标物品「出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sell: 'Toucher 「Vendre」.',
      // 用途：「确认出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSale: 'Toucher 「Confirmer」.',
      // 用途：仓库物品「详情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      detail: 'Toucher 「Détails」.',
      // 用途：物品详情「留存数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      reserve: '「Stock minimum」.',
      // 用途：研究页「研究」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabResearch: 'Toucher 「Recherche」.',
      // 用途：研究页「研究一次」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      drawOne: 'Toucher 「Rechercher une fois」.',
      // 用途：研究页「经营改良」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabTech: '「Améliorations」.',
      // 用途：研究树工具栏「可升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterReady: 'Cocher 「Possible」.',
      // 用途：「代管时长」节点一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      node: '「Durée hors ligne」.',
      // 用途：经营改良确认窗「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmTech: 'Toucher 「Confirmer」.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: '「Vendre le manoir」.',
      // 用途：商业页未建商店「前往建造」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceBuild: 'Toucher 「Construire」.',
      // 用途：地图摆放商店「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commercePlace: 'Toucher 「Placer」.',
      // 用途：商业页已建商店「查看商店」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceOpen: 'Toucher 「Voir boutique」.',
      // 用途：单店详情「一键补货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceRestock: 'Toucher 「Remplir」.',
      // 用途：单店详情库存或营销升级一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceUpgrade: 'Toucher 「Améliorer」.',
      // 以下为收尾句（夜班机器人），显示在讲解者头顶气泡；上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: 'Sélection : 「{item}」. Mise en stock automatique dans {time}.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'Planification effectuée. Lot non démarré.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Ligne construite. Suite : planifier.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Amélioration terminée. Lots suivants accrus.',
      // 用途：订单「接受」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccept: 'Commande acceptée. Livrer si complète.',
      // 用途：订单「立即交付」或「交付」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDeliver: 'Livraison faite. Récompense créditée.',
      // 用途：胶囊加速弹窗「加速」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccelerate: 'Accélération terminée. Lignes avancées.',
      // 用途：远征出发确认成功后的收尾句（夜班机器人），{time} 商队剩余时间｜上限：固定部分全角 22，最多 4 行
      doneStart: 'Caravane partie. Retour dans {time}.',
      // 用途：远征「领取奖励」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneClaim: 'Gains crédités.',
      // 用途：行脚商「确认卖出」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSell: 'Transaction terminée.',
      // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSale: 'Vente terminée. Pièces d’or créditées.',
      // 用途：点开「留存数量」后在留存面板上方说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneReserve: 'Saisir plus de 0, puis 「Enregistrer」.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'Durée hors ligne accrue. Tâche : 15 points avancés.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Résultat enregistré.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Offre affichée. Vérifier avant décision.',
      // 用途：商店放置成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceBuild: 'Boutique construite. Suite : ouvrir et remplir.',
      // 用途：商店补货成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceRestock: 'Remplissage terminé. Aucune action requise. Vente auto du plus cher chaque minute ; attendre les gains.',
      // 用途：商店升级成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceUpgrade: 'Amélioration terminée. Capacité ou vitesse accrue.',
      // 用途：大地图「建造」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openBuild: 'Toucher 「Construire」.',
      // 用途：建造弹窗「房屋」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabHouse: 'Toucher 「Maisons」.',
      // 用途：建造弹窗「独栋单间」卡片一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pickCabin: 'Choisir 「Maisonnette」.',
      // 用途：地图摆放房屋「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      placeCabin: 'Toucher 「Placer」.',
      // 用途：大地图点击已摆放房屋一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapCabin: 'Toucher 「Maisonnette」.',
      // 用途：屋顶气泡「进入」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      enterCabin: 'Toucher 「Entrer」.',
      // 用途：室内「装修」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openDecorate: 'Toucher 「Décorer」.',
      // 用途：室内装修分类页签一环（夜班机器人），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
      tabDecor: 'Ouvrir 「{tab}」.',
      // 用途：室内地板／墙面／门材质选择一环（夜班机器人），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
      pickSurface: 'Choisir 「{item}」.',
      // 用途：室内点击目标房间预览材质一环（夜班机器人），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
      tapRoom: 'Toucher 「{room}」.',
      // 用途：室内点击内门预览门样式一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapDoor: 'Toucher la porte intérieure.',
      // 用途：室内材质与内门「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSurface: 'Toucher 「Confirmer」.',
      // 用途：室内选择家具卡片一环（夜班机器人），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
      pickFurniture: 'Choisir 「{item}」.',
      // 用途：室内家具「旋转」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      rotateFurniture: 'Toucher 「Pivoter」.',
      // 用途：室内家具「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmFurniture: 'Toucher 「Confirmer」.',
      // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterEnter: 'Maison placée. 2 200 pièces de platine créditées pour la décoration. Toucher 「Maisonnette」, puis 「Entrer」.',
      // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWelcome: 'Intérieur ouvert. 2 200 pièces de platine couvrent finitions et meubles essentiels. Commencer par sols, murs et porte.',
      // 用途：硬装完成短赞，转场布置卫浴间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWashroom: 'Finitions terminées. Suite : aménager 「Bain & WC」.',
      // 用途：卫浴完成短赞，转场布置单间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterStudio: '「Bain & WC」 terminé. Suite : meubler 「Studio」.',
      // 用途：结课夸奖第 1 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse1: 'Décoration terminée. Palette, zones, mobilier et éclairage chaleureux conformes au niveau optimal.',
      // 用途：结课夸奖第 2 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse2: 'Récompense de 1 000 pièces de platine créditée. Ajuster lumières et meubles ou acquérir de plus grandes villas à tout moment.',
    },
  },
};
