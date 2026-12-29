// 桌游社与飞行棋：桌游书架大厅、飞行棋开局配置、对局棋盘操作与状态提示、规则说明、终局排行，以及全员 30 位角色的 8 情境飞行棋台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；棋盘角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：桌游社大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Club de jeux',
  // 用途：桌游社顶部左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Quitter',
  // 用途：飞行棋顶部右侧规则说明按钮（宽 72px，14px 字）｜上限：全角 5／半角 9
  rules: 'Règles',
  games: {
    // 用途：桌游社大厅游戏列表区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    sectionTitle: 'Ludothèque',
    // 用途：桌游书架飞行棋卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    ludo: 'Ludo aérien',
    // 用途：桌游书架飞行棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    ludoDesc: 'Course de dés à quatre camps',
    // 用途：桌游书架占位卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    comingSoon: 'Bientôt',
    // 用途：桌游书架占位卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    comingSoonDesc: 'D’autres jeux se préparent',
    // 用途：桌游书架双六卡片与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    sugoroku: 'Sugoroku',
    // 用途：桌游书架双六卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    sugorokuDesc: 'Aventure festive aux dés',
  },
  lobby: {
    // 用途：飞行棋开局配置对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Joueurs',
    // 用途：飞行棋开局配置四人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Joueurs',
    // 用途：飞行棋开局配置二人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode2p: '2 Joueurs',
    // 用途：飞行棋开局配置起飞规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    takeoffLabel: 'Décollage',
    // 用途：飞行棋开局配置 5 或 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff56: 'Sur 5 ou 6',
    // 用途：飞行棋开局配置仅 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff6: 'Sur 6 seul',
    // 用途：飞行棋开局配置 5/6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary56: 'Décollage 5/6 · 6 rejoue · Saut · Vol direct',
    // 用途：飞行棋开局配置仅 6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary6: 'Décollage 6 · 6 rejoue · Saut · Vol direct',
    // 用途：飞行棋开局配置同桌伙伴区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Partenaires',
    // 用途：飞行棋席位颜色标签：红方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRed: 'Rouge',
    // 用途：飞行棋席位颜色标签：黄方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatYellow: 'Jaune',
    // 用途：飞行棋席位颜色标签：蓝方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatBlue: 'Bleu',
    // 用途：飞行棋席位颜色标签：绿方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatGreen: 'Vert',
    // 用途：飞行棋开局配置伙伴卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 7
    changeOpponent: 'Changer',
    // 用途：飞行棋开局配置随机换一批伙伴按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Au hasard',
    // 用途：飞行棋开局配置底部主开始按钮（宽 260px，16px 字）｜上限：全角 16／半角 29
    startMatch: 'Lancer la partie',
    // 用途：更换同桌伙伴弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    pickTitle: 'Choisir un partenaire',
    // 用途：选择伙伴列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'À table',
    // 用途：棋盘席位与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Toi',
  },
  table: {
    // 用途：棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnRoll: 'À toi de lancer le dé',
    // 用途：棋盘操作区提示条：轮到玩家选择要移动的飞机（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnMove: 'Je déplace quel avion ?',
    // 用途：棋盘操作区提示条：对手回合，{name} 为角色名（宽 220px，13px 字）｜上限：全角 16／半角 30
    aiTurn: '{name} joue',
    // 用途：棋盘底部掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
    rollDice: 'Lancer',
    // 用途：棋盘骰子结果提示，{n} 为 1–6 点数（宽 160px，13px 字）｜上限：全角 12／半角 22
    rolled: 'Dé : {n}',
    // 用途：棋盘掷出 6 点获得连掷奖励提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    bonusRoll: 'Un 6 ! Je relance le dé !',
    // 用途：棋盘连续三次掷出 6 点本回合作废提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    tripleSix: 'Aïe, trois 6 de suite, mon tour saute.',
    // 用途：棋盘无合法走步自动换手提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    noMove: 'Je n’ai aucun coup, je passe.',
    // 用途：棋盘控制栏 1 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed1x: '1×',
    // 用途：棋盘控制栏 2 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed2x: '2×',
    // 用途：棋盘底栏玩家自动托管开关按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    autoPlay: 'Auto',
    // 用途：棋盘顶栏主动放弃当前对局按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    abandon: 'Forfait',
    // 用途：棋盘各席位角落已抵达终点架数徽标，{n} 为 0–4（宽 44px，11px 字）｜上限：全角 4／半角 7
    arrivedCount: '{n}/4',
    // 用途：放弃飞行棋对局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 14／半角 25
    quitConfirmTitle: 'Abandonner la partie',
    // 用途：放弃飞行棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    quitConfirmBody: 'Quitter cette partie de Ludo aérien et revenir au club de jeux ?',
    // 用途：放弃对局二次确认弹窗确认按钮（宽 106px，15px 字）｜上限：全角 7／半角 12
    quitConfirmOk: 'Abandonner',
    // 用途：飞行棋开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
    matchStartBanner: 'Début de partie',
    // 用途：飞行棋开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
    firstTurnTag: '{color} commence',
  },
  rulesModal: {
    // 用途：飞行棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    title: 'Règles du Ludo aérien',
    // 用途：规则弹窗段落小标题：起飞与连掷（宽 260px，15px 字）｜上限：全角 17／半角 31
    takeoffTitle: 'Décollage et relance',
    // 用途：规则弹窗正文：起飞与连掷说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    takeoffBody: 'Décollez sur 5/6 ou 6 seul selon la règle. Un 6 offre un lancer bonus ; trois 6 d’affilée annulent le tour.',
    // 用途：规则弹窗段落小标题：同色跳格与航线飞跃（宽 260px，15px 字）｜上限：全角 17／半角 31
    jumpTitle: 'Saut et vol direct',
    // 用途：规则弹窗正文：同色跳格与航线飞跃说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    jumpBody: 'Une case de votre couleur fait avancer de 4 cases. Le départ de ligne fait traverser 12 cases et abat tout avion adverse croisé sur sa piste.',
    // 用途：规则弹窗段落小标题：叠机与撞子（宽 260px，15px 字）｜上限：全角 17／半角 31
    bumpTitle: 'Empilement et renvoi',
    // 用途：规则弹窗正文：叠机与撞子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    bumpBody: 'Vos avions peuvent s’empiler sur une case. Tomber sur des pions adverses dehors les renvoie tous au hangar.',
    // 用途：规则弹窗段落小标题：折返与获胜（宽 260px，15px 字）｜上限：全角 17／半角 31
    finishTitle: 'Rebond et victoire',
    // 用途：规则弹窗正文：折返与获胜说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    finishBody: 'Il faut le chiffre exact pour entrer au centre, sinon on recule du surplus. Le premier à rentrer ses 4 avions gagne.',
  },
  result: {
    // 用途：飞行棋终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
    finalTitle: 'Classement final',
    // 用途：终局结算弹窗冠军徽章标签（宽 88px，12px 字）｜上限：全角 7／半角 13
    championTag: 'Champion',
    // 用途：终局排行顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 7
    rankLabel: 'Rang {n}',
    // 用途：终局排行各席位抵达架数显示，{n} 为 0–4（宽 96px，13px 字）｜上限：全角 7／半角 13
    arrivedUnit: 'Arrivés {n}/4',
    // 用途：终局弹窗底部再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Rejouer',
    // 用途：终局弹窗底部返回桌游社大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Retour au club',
    // 用途：飞行棋冲线庆祝阶段棋盘上方横幅标题（横幅宽 280px，24px 字）｜上限：全角 11／半角 20
    victoryBanner: 'Victoire !',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'C’est bon pour toi ? Dés et avions sont prêts, on y va !',
        // 用途：露斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ouah, un six ! Je rejoue : voyons l’ordre idéal.',
        // 用途：露斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle à l’heure, j’avance dans l’ordre.',
        // 用途：露斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Pile sur mon raccourci ! Ça m’épargne un sacré bout.',
        // 用途：露斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Oups, juste sur ta case ! Retour au hangar pour toi.',
        // 用途：露斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oh non, il filait si bien ! Je dois tout replanifier.',
        // 用途：露斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Celui-ci arrive à l’heure, je gère la suite aussi.',
        // 用途：露斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quatre avions rentrés sans retard, partie réglée net !',
      },
      male: {
        // 用途：维诺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'J’ai aligné le plateau et les pions. Jouons dans l’ordre.',
        // 用途：维诺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un six. Ce lancer bonus sert très bien mon plan.',
        // 用途：维诺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle. Je vérifierai chaque case devant.',
        // 用途：维诺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Pile sur le raccourci : voilà une belle avance acquise.',
        // 用途：维诺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Même case. Navré, la règle renvoie ton avion au hangar.',
        // 用途：维诺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Mon avion retourne au hangar. J’ai négligé ce risque.',
        // 用途：维诺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Cet avion arrive pile à bon port, zéro erreur.',
        // 用途：维诺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Mes quatre avions rentrés dans l’ordre. Très belle partie.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Le thé et les biscuits sont servis. Jouons en devisant.',
        // 用途：瑟菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oh, un six ! La chance me sourit beaucoup aujourd’hui.',
        // 用途：瑟菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion prend son envol. Veillez bien sur ma route.',
        // 用途：瑟菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Juste sur mon raccourci… quel trajet tout en douceur.',
        // 用途：瑟菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pardonnez-moi, je tombe ici. Reprenez du thé au hangar.',
        // 用途：瑟菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oh là là, vous me renvoyez au hangar… quelle étourdie.',
        // 用途：瑟菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Cet avion est bien arrivé, me voilà rassurée.',
        // 用途：瑟菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Merci de votre compagnie, j’ai passé un moment exquis.',
      },
      male: {
        // 用途：斐洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Te voilà enfin ! Voyons qui a la meilleure main au dé !',
        // 用途：斐洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Hé, un six ! Impossible de m’arrêter, je relance !',
        // 用途：斐洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Regarde ça, mon avion rugit au décollage et file en tête !',
        // 用途：斐洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Superbe ! Vol direct en raccourci, classe comme coup, non ?',
        // 用途：斐洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Désolé l’ami, choc frontal ! Patiente un peu au hangar !',
        // 用途：斐洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tss, renvoyé à la case départ ! Je vais te rattraper !',
        // 用途：斐洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Et un de rentré ! La victoire se rapproche à grands pas !',
        // 用途：斐洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, champion ! On remet ça tous ensemble très vite !',
      },
    },
    livestock: {
      female: {
        // 用途：米绒飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mon agneau m’encourage déjà tout près, vite, commençons !',
        // 用途：米绒飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ouah, j’ai fait six ! Regarde, je peux encore lancer !',
        // 用途：米绒飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Décollage ! Mon avion bondit comme un petit agneau !',
        // 用途：米绒飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oh, quel grand saut ! Même mon agneau ouvre de grands yeux !',
        // 用途：米绒飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Héhé, retour au hangar ! N’en veux pas à mon agneau !',
        // 用途：米绒飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ouin, tu as cogné mon avion ! C’est pas gentil ça !',
        // 用途：米绒飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Super, encore un avion arrivé sain et sauf au bout !',
        // 用途：米绒飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ouais, première ! Ce soir, double ration pour mon agneau !',
      },
      male: {
        // 用途：塔珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Doucement, posons nos avions et lançons le dé sans hâte.',
        // 用途：塔珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Tiens, un six sans forcer. Bon, je relance tranquillement.',
        // 用途：塔珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Allez, mon avion décolle paisiblement et suit le cortège.',
        // 用途：塔珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hé, pile sur mon raccourci. Ça ménage bien la monture.',
        // 用途：塔珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Désolé, j’atterris juste là. Souffle un peu au hangar.',
        // 用途：塔珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tiens, retour au bercail ? Pas grave, il repartira bientôt.',
        // 用途：塔珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Et un avion bien rentré à l’étable. Ça fait plaisir.',
        // 用途：塔珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, premier sans se presser. On s’est bien amusés.',
      },
    },
    field: {
      female: {
        // 用途：莉芙飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Comme avec les jeunes pousses, rien ne sert de courir.',
        // 用途：莉芙飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Regarde, un six ! La chance pousse comme une jeune tige.',
        // 用途：莉芙飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon petit avion a décollé, il avance à son rythme.',
        // 用途：莉芙飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Un bond sur le raccourci, quelle belle poussée !',
        // 用途：莉芙飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Navrée, j’arrive sur ta case… je te raccompagne au hangar.',
        // 用途：莉芙飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oh, renvoyé à mi-chemin… c’est un peu dommage.',
        // 用途：莉芙飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Encore un avion rentré paisiblement jusqu’au bout.',
        // 用途：莉芙飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Tous les quatre rentrés à bon port, quelle belle récolte.',
      },
      male: {
        // 用途：芮可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Chaque point du dé compte, pas question d’en gaspiller.',
        // 用途：芮可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Bien vu ! Un six et un tour offert, ça c’est rentable !',
        // 用途：芮可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle, et sans faire un seul détour inutile.',
        // 用途：芮可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Raccourci gagné gratis ! Voilà des pas bien économisés !',
        // 用途：芮可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Fallait pas barrer ma route : retour au hangar pour toi !',
        // 用途：芮可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tss, un demi-tour gâché ! Tu m’as frappé sans pitié.',
        // 用途：芮可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Enfin rentré au grenier, pas un seul pas de perdu.',
        // 用途：芮可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quatre sur quatre au millimètre, la victoire est à moi !',
      },
    },
    mine: {
      female: {
        // 用途：诺珥飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '…Je suis prête. Tu peux lancer le dé.',
        // 用途：诺珥飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '…C’est un six. Je peux rejouer.',
        // 用途：诺珥飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '…Mon avion a décollé.',
        // 用途：诺珥飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '…Un raccourci. Je suis allée loin.',
        // 用途：诺珥飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '…Pardon, mon avion t’a percuté.',
        // 用途：诺珥飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '…Retour au hangar. Je t’éviterai ensuite.',
        // 用途：诺珥飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '…Celui-là est bien arrivé.',
        // 用途：诺珥飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '…Je suis première. C’était très chouette.',
      },
      male: {
        // 用途：赛穆飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'J’ai vérifié les pistes et les règles. Commençons proprement.',
        // 用途：赛穆飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un six. J’enchaîne avec mon lancer supplémentaire.',
        // 用途：赛穆飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion quitte le hangar. Je tiens d’abord la piste.',
        // 用途：赛穆飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Bon choix de ligne. Ce raccourci accélère mon allure.',
        // 用途：赛穆飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Voie occupée. Selon la règle, ton avion rentre au hangar.',
        // 用途：赛穆飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'J’ai mal évalué l’arrière. Ce renvoi est mérité.',
        // 用途：赛穆飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Un avion de plus à destination. Vol sans incident.',
        // 用途：赛穆飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Les quatre arrivés sans heurt. Cette première place me plaît.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hé, voyons qui rentre ses quatre avions d’abord ! Aucun cadeau !',
        // 用途：缇澜飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Joli, un six ! Je suis lancée, place à la relance !',
        // 用途：缇澜飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion fend le vent, je vais tous vous distancer !',
        // 用途：缇澜飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Haha, direct par la ligne aérienne ! Quelle vitesse !',
        // 用途：缇澜飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Touché ! Qui barre ma route retourne faire la queue !',
        // 用途：缇澜飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Eh, oser me couper en vol ! Je reviens te chercher !',
        // 用途：缇澜飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Un de plus sur la ligne ! La victoire est à moi bientôt !',
        // 用途：缇澜飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, première ! Allez, on remet ça si tu oses !',
      },
      male: {
        // 用途：泊恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'C’est parti ! Interdit de bouder si on rentre au hangar !',
        // 用途：泊恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un beau six ! Encore mieux qu’un bon vent dans les voiles !',
        // 用途：泊恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'On lève l’ancre ! Mon petit avion part prendre le large !',
        // 用途：泊恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oh, le raccourci vent dans le dos ! Ça vaut le détour !',
        // 用途：泊恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Oups, même couloir ! Je te renvoie vite fait au hangar.',
        // 用途：泊恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Eh bien, à peine sorti du port et déjà renvoyé au quai !',
        // 用途：泊恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bien accosté ! Encore un avion arrivé à bon port !',
        // 用途：泊恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier au port ! Un jour, je vous offre les fruits de mer !',
      },
    },
    processing: {
      female: {
        // 用途：芮塔飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Allez, du nerf ! Saisis le dé et lançons la partie !',
        // 用途：芮塔飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Parfait, un six ! Je bats le fer tant qu’il est chaud !',
        // 用途：芮塔飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Avion dehors ! Pas question de traîner au hangar !',
        // 用途：芮塔飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Raccourci pile-poil ! Quelle accélération nette !',
        // 用途：芮塔飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pourquoi rester sur ma case ? Retour à la case départ !',
        // 用途：芮塔飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tss, à peine lancée et déjà renvoyée ! Quelle rage !',
        // 用途：芮塔飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Au millimètre ! Mon avion est rentré pile à l’heure !',
        // 用途：芮塔飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quatre avions rentrés net ! On enchaîne sur une autre !',
      },
      male: {
        // 用途：柯斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Comme pour polir le bois, avançons pas à pas sans hâte.',
        // 用途：柯斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Tiens, un six. Je vais pouvoir progresser d’un bon cran.',
        // 用途：柯斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle doucement. Voyons bien le chemin devant.',
        // 用途：柯斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Pile sur mon raccourci, ça s’emboîte comme un bel assemblage.',
        // 用途：柯斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Vraiment navré, mon compte tombe pile sur ton avion.',
        // 用途：柯斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Retour au hangar. Rien de grave, je repars tranquillement.',
        // 用途：柯斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Pas assuré, et un avion de plus rentré bien proprement.',
        // 用途：柯斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quatre vols réguliers et la victoire… j’en suis ravi.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Plateau et dés brillent comme neufs. Installez-vous.',
        // 用途：塞菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un six, net et précis. C’est encore mon tour.',
        // 用途：塞菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle. J’espère que la voie reste bien nette.',
        // 用途：塞菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Un bond par le raccourci : trajectoire limpide et fluide.',
        // 用途：塞菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ce pion encombre ma case. Je le range au hangar.',
        // 用途：塞菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Me faire bousculer jusqu’au hangar… quelle contrariété.',
        // 用途：塞菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Arrivé au but sans une tache. C’est très satisfaisant.',
        // 用途：塞菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Les quatre rentrés impeccablement. Résultat parfait.',
      },
      male: {
        // 用途：诺铎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Regarde bien : tu vas voir la précision de mon lancer !',
        // 用途：诺铎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, un six ! Tout est dans le tour de main !',
        // 用途：诺铎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion entre en piste, essaie donc de me bloquer !',
        // 用途：诺铎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hmph, droit sur le raccourci ! Ça, c’est du métier !',
        // 用途：诺铎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pas de quartier sur la piste : au hangar ton avion !',
        // 用途：诺铎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hmph, un choc qui a du mordant. Je m’en souviendrai.',
        // 用途：诺铎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Juste à point ! Mon avion atterrit droit au but !',
        // 用途：诺铎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, le vrai savoir-faire paie toujours ! Je gagne !',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Clic— tous les pions sont comptés. On lance la partie !',
        // 用途：薇珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Tiens, un six ! Je ne refuse jamais un tour bonus !',
        // 用途：薇珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion sort de réserve, vite prendre les bonnes cases !',
        // 用途：薇珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Clic— raccourci direct ! Quel rendement superbe !',
        // 用途：薇珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tu squattes ma case ? Retour au hangar pour pointage !',
        // 用途：薇珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Aïe, renvoyé à mi-course ! Je note ça dans mon registre !',
        // 用途：薇珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Clic— encore un rentré à l’heure, comptes exacts !',
        // 用途：薇珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Victoire totale ! À l’inventaire, je suis numéro un !',
      },
      male: {
        // 用途：米昂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Euh… j’ai bien rangé mes avions. Bonne partie à tous.',
        // 用途：米昂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oh, j’ai vraiment fait six… alors je relance un coup.',
        // 用途：米昂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Excuse-moi, mon petit avion se prépare aussi à partir.',
        // 用途：米昂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Euh, ce raccourci va si loin… j’ai presque le trac.',
        // 用途：米昂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pardon, j’arrive juste sur ta case… je ne l’ai pas fait exprès.',
        // 用途：米昂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oh… mon avion est renvoyé. Je vais le remettre bien droit.',
        // 用途：米昂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Ouf, cet avion est rentré sain et sauf à sa place.',
        // 用途：米昂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hein, je suis premier ? J’en ai les mains toutes chaudes.',
      },
    },
    research: {
      female: {
        // 用途：芙缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ouah, les probabilités d’un dé, trop bien ! On commence !',
        // 用途：芙缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ouah, un six ! Mon taux de six explose aujourd’hui !',
        // 用途：芙缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle ! Voyons où il va atterrir !',
        // 用途：芙缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Regarde, la ligne aérienne ! Quel bond incroyable !',
        // 用途：芙缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Oups, même case ! Tu retournes au départ comme témoin !',
        // 用途：芙缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tiens, renvoyé dès la sortie ? Je note cette donnée !',
        // 用途：芙缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Échantillon arrivé au but ! Vite dans mon carnet !',
        // 用途：芙缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Génial ! Expérience réussie à cent pour cent, première !',
      },
      male: {
        // 用途：伊珞飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hum, testons mon modèle de probabilités sur cette partie.',
        // 用途：伊珞飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un six, une chance sur six vérifiée. Je relance le dé.',
        // 用途：伊珞飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion sort. Calculons d’abord les marges de sécurité.',
        // 用途：伊珞飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Raccourci atteint : c’est le coup au meilleur rendement.',
        // 用途：伊珞飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'D’après mes calculs, te renvoyer au hangar est optimal.',
        // 用途：伊珞飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Curieux… malgré une si faible probabilité, tu m’as eu.',
        // 用途：伊珞飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Arrivée exacte au but, sans gaspiller un seul point.',
        // 用途：伊珞飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hé, ma théorie des trajets tient donc sur le plateau.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hé, ici on joue franc et vif ! Allez, on démarre !',
        // 用途：赛琳飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, un gros six ! Quand la chance passe, je relance !',
        // 用途：赛琳飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion s’élance franco pour une grande tournée !',
        // 用途：赛琳飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oh, un sacré raccourci ! Cette ligne est une affaire !',
        // 用途：赛琳飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tu bloques ma route marchande ? Retour au hangar !',
        // 用途：赛琳飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Eh bien, joli coup par surprise ! Tu m’as presque bluffée !',
        // 用途：赛琳飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Livraison au but ! Un avion de plus rentré net !',
        // 用途：赛琳飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, carton plein ! Personne n’a volé aussi vite que moi !',
      },
      male: {
        // 用途：洛缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Pas de balance aujourd’hui, laissons trancher le dé.',
        // 用途：洛缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Hé, un six au bon moment. Je rejoue sans me faire prier.',
        // 用途：洛缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Rien ne presse, mon avion s’engage doucement sur la piste.',
        // 用途：洛缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Un bon raccourci vent arrière : entre nous, bonne affaire.',
        // 用途：洛缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Mes excuses, juste sur ta case. Prends un thé au hangar.',
        // 用途：洛缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hé, à peine lancé et déjà renvoyé. Beau coup, j’avoue.',
        // 用途：洛缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Encore un bien en poche, ni trop vite ni trop lent.',
        // 用途：洛缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier tout en douceur. Je vous offrirai le thé bientôt.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Pff, je joue juste parce que j’ai un moment libre ! Allez !',
        // 用途：茜梨飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un six ! Normal, j’ai toujours une chance pareille !',
        // 用途：茜梨飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle ! Ne te traîne pas loin derrière !',
        // 用途：茜梨飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Pff, un raccourci ! C’est pas comme si j’étais fière !',
        // 用途：茜梨飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hé, fallait pas rester au milieu ! Retour au hangar !',
        // 用途：茜梨飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Quoi ?! Tu oses renvoyer mon avion ? Tu l’as fait exprès !',
        // 用途：茜梨飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Un de plus rentré net ! C’est un jeu d’enfant pour moi !',
        // 用途：茜梨飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Première, évidemment ! Revanche quand tu voudras !',
      },
      male: {
        // 用途：奥林飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'J’ai tenu ma promesse de jouer. Lançons le dé sans hâte.',
        // 用途：奥林飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'C’est un six. La chance m’accorde un lancer de plus.',
        // 用途：奥林飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon petit avion a bien décollé. Avançons pas à pas.',
        // 用途：奥林飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Juste sur le raccourci… cette étape est très fluide.',
        // 用途：奥林飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Vraiment navré, la règle renvoie ton avion au hangar.',
        // 用途：奥林飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Mon avion retourne au hangar. Ce n’est rien, il repartira.',
        // 用途：奥林飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Cet avion est arrivé comme convenu, je suis rassuré.',
        // 用途：奥林飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Une partie paisible avec vous vaut plus que la victoire.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Les astres m’amènent ici ! Barrière céleste, déploiement !',
        // 用途：妮娅飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Grâce de l’étoile à six branches ! Art du double lancer !',
        // 用途：妮娅飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Envole-toi, chasseur stellaire ! À l’assaut des cieux !',
        // 用途：妮娅飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Saut astral activé ! Je traverse l’horizon en un éclair !',
        // 用途：妮娅飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Qui barre ma voie astrale retourne aussitôt au hangar !',
        // 用途：妮娅飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oups ! Ma barrière a cédé… j’ai oublié mon sort bouclier !',
        // 用途：妮娅飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chasseur rentré… hé, arrête de dire que j’ai la classe !',
        // 用途：妮娅飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Victoire de la mage stellaire ! …Je rougis pas du tout !',
      },
      male: {
        // 用途：赫曼飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'J’installe mon lapin en peluche au coin, on peut jouer.',
        // 用途：赫曼飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oh, lancé tout doux et c’est un six ! Quelle surprise !',
        // 用途：赫曼飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Ces petits avions ronds sont adorables, je le pose doux.',
        // 用途：赫曼飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ouah, glisser sur la ligne colorée comme un ruban au vent !',
        // 用途：赫曼飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pardon, avec mes grandes mains… je ne t’ai pas fait mal ?',
        // 用途：赫曼飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oh, mon avion est renvoyé… mon lapin a de la peine aussi.',
        // 用途：赫曼飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mon petit avion est bien arrivé, quel soulagement.',
        // 用途：赫曼飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'J’ai gagné… j’en ai presque les larmes aux yeux.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Drinnng— je suis pas une enfant ! La directrice joue aussi !',
        // 用途：蜜可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ouah, un gros six ! Tour bonus : je prends la tête !',
        // 用途：蜜可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Décollage ! Le vol vedette de la directrice file à fond !',
        // 用途：蜜可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'En plein raccourci ! Ça grimpe comme un pic de ventes !',
        // 用途：蜜可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Sur la ligne de la directrice ? Retour au hangar !',
        // 用途：蜜可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Grrr ! Qui t’a permis de me cogner ? Je suis pas petite !',
        // 用途：蜜可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Drinnng ! Encore un vol bouclé, bilan record !',
        // 用途：蜜可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Première sans forcer ! Agitez la clochette de victoire !',
      },
      male: {
        // 用途：克洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Chronomètre à zéro. Calculons nos chances sur ce plateau.',
        // 用途：克洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un six et un lancer bonus. Le rendement penche pour moi.',
        // 用途：克洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Ma mise décolle. Je sécurise d’abord la piste extérieure.',
        // 用途：克洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Rajuste ses lunettes — ce raccourci rapporte gros.',
        // 用途：克洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Interception nette. Te renvoyer sert au mieux mes intérêts.',
        // 用途：克洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Rattrapé par derrière… j’ai sous-estimé ton audace.',
        // 用途：克洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Encore un avion réglé à temps, pile dans les prévisions.',
        // 用途：克洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier. Rajuste ses lunettes — le calcul finit par payer.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Jouons lentement, pour te garder plus près.',
        // 用途：罗莎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un six ! Le dé veut rejouer… toi aussi ?',
        // 用途：罗莎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle… il va te suivre partout.',
        // 用途：罗莎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Raccourci pris pour te rejoindre plus vite.',
        // 用途：罗莎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Attends-moi au hangar, on repartira à deux.',
        // 用途：罗莎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Renvoyée… tu as tant de mal à me lâcher ?',
        // 用途：罗莎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Avion arrivé. Ta place est gardée à côté.',
        // 用途：罗莎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gagné ! Reste encore, une autre partie ?',
      },
      male: {
        // 用途：卢西飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tout tient au hasard. Voyons qui il choisit.',
        // 用途：卢西飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Six. Ne fixez pas ma manche, rien n’y est.',
        // 用途：卢西飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mon avion décolle. Passez, rien ne presse.',
        // 用途：卢西飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ce raccourci, je le guettais déjà avant.',
        // 用途：卢西飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pardon. Votre case était trop tentante.',
        // 用途：卢西飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Beau coup. Je vous le rendrai poliment.',
        // 用途：卢西飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Encore un. Calme ne veut pas dire lent.',
        // 用途：卢西飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Merci. Deux chances ratées… devinez où ?',
      },
    },
    house: {
      female: {
        // 用途：琪珂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'À moi les avions ! Tes roues ? Pas touché !',
        // 用途：琪珂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Six ! Héhé, je relance, regardez bien !',
        // 用途：琪珂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Un tour de clé, décollage ! Rattrapez-moi !',
        // 用途：琪珂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hop, au raccourci ! Restez dans la file !',
        // 用途：琪珂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Bam ! Au hangar, je t’ouvre la porte !',
        // 用途：琪珂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tu m’as cognée ! Je surgis par derrière !',
        // 用途：琪珂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Arrivée ! J’entre et je tourne la clé !',
        // 用途：琪珂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gagné ! Les perdants me disent adorable !',
      },
      male: {
        // 用途：诺恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Va pour un Ludo. Au moins ce plan est sensé.',
        // 用途：诺恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un six. Je n’ai rien fait, la chance vient.',
        // 用途：诺恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Décollage. Pas de tapis sur la piste, ouf.',
        // 用途：诺恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Je prends le raccourci. C’est fait pour ça.',
        // 用途：诺恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pardon, tu gênes. Repasse par le hangar.',
        // 用途：诺恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Renvoyé… bon, je savais que ça durerait pas.',
        // 用途：诺恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bien garé. Droit, aligné, pas de travers.',
        // 用途：诺恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gagné. Pas d’applaudissements, rentrons.',
      },
    },
    robot: {
      female: {
        // 用途：穗序飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unité Sui en place. Protocole Ludo aérien chargé.',
        // 用途：穗序飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Valeur du dé : six. Droit de relance activé.',
        // 用途：穗序飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Décollage validé. Pion engagé sur la piste extérieure.',
        // 用途：穗序飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Accélération couleur activée. Trajet nettement réduit.',
        // 用途：穗序飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Collision détectée. Pion cible renvoyé au hangar.',
        // 用途：穗序飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Alerte : pion allié renvoyé. Poids d’esquive recalibré.',
        // 用途：穗序飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Pion arrivé au but avec précision. Progression à jour.',
        // 用途：穗序飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partie close, Sui première. Module affectif : ravi.',
      },
      male: {
        // 用途：衡尺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unité Heng en ligne. Cases vérifiées, prêt à jouer.',
        // 用途：衡尺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Résultat six détecté. Relance mise en file d’attente.',
        // 用途：衡尺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Décollage autorisé. Un avion déployé sur la case départ.',
        // 用途：衡尺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Voie rapide engagée. Gain de position vérifié.',
        // 用途：衡尺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Interception réussie. Coordonnées adverses au hangar.',
        // 用途：衡尺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Retour au hangar noté. Distance de sécurité corrigée.',
        // 用途：衡尺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Arrivée unitaire validée. Missions restantes réduites.',
        // 用途：衡尺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quatre avions arrivés, Heng premier. Diagnostic : …heureux.',
      },
    },
  },
  sugoroku: {
    lobby: {
      // 用途：双六开局配置赛程长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      courseLabel: 'Parcours',
      // 用途：双六开局配置短途赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseShort: 'Court',
      // 用途：双六开局配置标准赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseStandard: 'Standard',
      // 用途：双六开局配置冲线规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      finishLabel: 'Arrivée',
      // 用途：双六开局配置超出即胜按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishOvershoot: 'Dépassement',
      // 用途：双六开局配置精确冲线按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishExact: 'Score exact',
    },
    table: {
      // 用途：双六棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
      yourTurnRoll: 'À toi de lancer le dé',
      // 用途：双六棋盘操作区提示条：提示掷骰前可使用手牌道具（宽 220px，12px 字）｜上限：全角 18／半角 33
      yourTurnItemHint: 'Joue un objet avant de lancer',
      // 用途：双六棋盘底部双骰激活态掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
      rollDouble: 'Double dé',
      // 用途：双六棋盘单骰结果提示，{n} 为点数（宽 160px，13px 字）｜上限：全角 12／半角 22
      rolled: 'Dé : {n}',
      // 用途：双六棋盘双骰结果提示，{a}、{b} 为两颗骰子点数，{n} 为总点数（宽 220px，13px 字）｜上限：全角 16／半角 30
      rolledDouble: 'Double dé : {a}+{b}={n}',
      // 用途：双六棋盘玩家角色气泡第一人称台词：茶歇停步跳过本回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      skipRestSelf: 'Petite pause thé ce tour-ci, je repars au suivant !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发连掷奖励（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bonusRoll: 'Quelle veine, je relance le dé !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：幸运护盾抵挡负面效果（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      shieldBlocked: 'Heureusement que mon bouclier a tout bloqué !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：同格相遇拍肩借力前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bumpBoostSelf: 'Une tape amicale et je file de l’avant !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：道具手牌已满改为加速前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      fullHandBoost: 'Ma main est pleine, alors j’accélère tout droit !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：使用手牌道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      useItemSelf: 'Allez, j’active : {item} !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：发动火箭飞冲全速前进（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      rocketSelf: 'Fusée allumée, je fonce à fond !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：主动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swapSelf: 'Hé, j’échange ma place avec {target} !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：被事件或对手与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swappedSelf: 'Oups, j’ai changé de case avec {target} !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：向目标丢出香蕉皮，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaThrowSelf: 'Hop, je lance une banane à {target} !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：丢出的香蕉皮被目标护盾挡下，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaBlockedSelf: 'Aïe, {target} pare mon coup au bouclier !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩滑倒退（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slippedSelf: 'Aïe, j’ai glissé et reculé !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发追赶冲刺前进，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      catchupSelf: 'Je remonte de {n} cases d’un coup !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：抽到新道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      gainItemSelf: 'Super, je pioche : {item} !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中顺风加速前冲，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      boostSelf: 'Vent favorable, je fonce de {n} cases !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中打滑格后退，{n} 为后退格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slipSelf: 'Aïe, je glisse et recule de {n} cases !',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中茶歇格休息喝茶（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      restSelf: 'Parfait pour souffler, je bois un thé.',
      // 用途：双六遥控骰子选点数弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickDiceTitle: 'Choisir le chiffre',
      // 用途：双六互换或香蕉道具选目标弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickTargetTitle: 'Choisir une cible',
      // 用途：双六棋盘各席位角落当前进度徽标，{cur} 为当前格数，{goal} 为终点格数（宽 56px，11px 字）｜上限：全角 5／半角 9
      tileProgress: '{cur}/{goal}',
      // 用途：双六棋盘席位状态标签：茶歇停步（宽 44px，11px 字）｜上限：全角 4／半角 7
      restTag: 'Pause',
      // 用途：双六棋盘席位状态标签：持有护盾（宽 44px，11px 字）｜上限：全角 4／半角 7
      shieldTag: 'Égide',
      // 用途：双六棋盘席位状态标签：双骰生效（宽 44px，11px 字）｜上限：全角 4／半角 7
      doubleTag: 'Double',
      // 用途：放弃双六对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Quitter cette partie de Sugoroku et revenir au club de jeux ?',
      // 用途：双六开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
      matchStartBanner: 'Début de partie',
      // 用途：双六开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
      firstTurnTag: '{color} commence',
      // 用途：双六棋盘事件横幅：顺风前冲，{n} 为前进格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBoost: 'Vent favorable ! +{n} cases !',
      // 用途：双六棋盘事件横幅：打滑后退，{n} 为后退格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSlip: 'Glissade ! Recul de {n} cases !',
      // 用途：双六棋盘事件横幅：触发连掷奖励（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBonus: 'Relance bonus ! Rejouez !',
      // 用途：双六棋盘事件横幅：踩中庄园茶歇停步（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRest: 'Pause thé ! Un tour de repos',
      // 用途：双六棋盘事件横幅：获得新道具，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerGainItem: 'Objet obtenu : {item}',
      // 用途：双六棋盘事件横幅：手牌已满改为前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerFullHand: 'Main pleine ! Élan en avant !',
      // 用途：双六棋盘事件横幅：同格拍肩借力前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBumpBoost: 'Coup de pouce ! Élan avant !',
      // 用途：双六棋盘事件横幅：幸运护盾抵挡生效（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerShield: 'Bouclier actif ! Effet paré !',
      // 用途：双六棋盘事件横幅：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerUseItem: '{name} active : {item} !',
      // 用途：双六棋盘事件横幅：火箭飞冲发动（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRocket: 'Fusée lancée ! En avant toute !',
      // 用途：双六棋盘事件横幅：香蕉陷阱命中，{target} 为目标角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBanana: '{target} glisse sur la banane !',
      // 用途：双六棋盘事件横幅：位置互换生效，{name} 与 {target} 为双方角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSwap: '{name} échange avec {target} !',
    },
    items: {
      // 用途：双六道具全名：双倍骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      doubleDice: 'Dé double',
      // 用途：双六道具手牌短名：双倍骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      doubleDiceShort: 'Double',
      // 用途：双六道具说明：双倍骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      doubleDiceDesc: 'Lancez deux dés ce tour et avancez du total.',
      // 用途：双六道具全名：遥控骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      remoteDice: 'Dé téléguidé',
      // 用途：双六道具手牌短名：遥控骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      remoteDiceShort: 'Choix',
      // 用途：双六道具说明：遥控骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      remoteDiceDesc: 'Choisissez librement un score de 1 à 6 pour viser juste.',
      // 用途：双六道具全名：位置互换（宽 120px，14px 字）｜上限：全角 8／半角 15
      swapPlace: 'Échange',
      // 用途：双六道具手牌短名：位置互换（宽 56px，12px 字）｜上限：全角 4／半角 8
      swapPlaceShort: 'Échange',
      // 用途：双六道具说明：位置互换（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      swapPlaceDesc: 'Choisissez un joueur et échangez vos cases sur-le-champ.',
      // 用途：双六道具全名：香蕉陷阱（宽 120px，14px 字）｜上限：全角 8／半角 15
      bananaTrap: 'Piège banane',
      // 用途：双六道具手牌短名：香蕉陷阱（宽 56px，12px 字）｜上限：全角 4／半角 8
      bananaTrapShort: 'Banane',
      // 用途：双六道具说明：香蕉陷阱（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      bananaTrapDesc: 'Lancez une peau de banane pour faire reculer un rival.',
      // 用途：双六道具全名：火箭飞冲（宽 120px，14px 字）｜上限：全角 8／半角 15
      rocketDash: 'Fusée turbo',
      // 用途：双六道具手牌短名：火箭飞冲（宽 56px，12px 字）｜上限：全角 4／半角 8
      rocketDashShort: 'Fusée',
      // 用途：双六道具说明：火箭飞冲（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      rocketDashDesc: 'Foncez d’un grand bond pour creuser vite l’écart.',
      // 用途：双六道具全名：幸运护盾（宽 120px，14px 字）｜上限：全角 8／半角 15
      luckyShield: 'Bouclier chance',
      // 用途：双六道具手牌短名：幸运护盾（宽 56px，12px 字）｜上限：全角 4／半角 8
      luckyShieldShort: 'Bouclier',
      // 用途：双六道具说明：幸运护盾（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      luckyShieldDesc: 'Bloque automatiquement le prochain effet négatif.',
    },
    events: {
      // 用途：双六惊喜事件横幅：全体顺风前冲（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: 'Fête du vent ! Tout le monde avance !',
      // 用途：双六惊喜事件横幅：大风吹全体位置轮换（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: 'Grand vent ! Rotation générale !',
      // 用途：双六惊喜事件横幅：随机两人互换，{name} 与 {target} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: 'Échange surprise : {name} & {target} !',
      // 用途：双六惊喜事件横幅：落后者追赶冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: 'Rattrapage ! {name} fonce de +{n} !',
      // 用途：双六惊喜事件横幅：幸运双骰降临（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: 'Coup de chance ! Double dé offert !',
      // 用途：双六惊喜事件横幅：领先者踩滑退步，{target} 为领先角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: 'Faux pas en tête ! {target} recule !',
      // 用途：双六惊喜事件横幅：领跑事件额外赠礼，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlipGift: 'Cadeau bonus ! Objet : {item} !',
      // 用途：双六惊喜事件横幅：彩虹桥飞跃（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: 'Pont arc-en-ciel ! Grand bond !',
      // 用途：双六惊喜事件横幅：扭蛋派对全员领道具（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: 'Fête gacha ! Un objet pour chacun !',
    },
    callouts: {
      // 用途：双六特写头顶效果播报：使用道具，{name} 为角色名，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      useItem: '{name} active : {item} !',
      // 用途：双六特写头顶效果播报：对目标使用道具，{name} 为使用者，{target} 为目标，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      useItemOnTarget: '{name} vise {target} : {item} !',
      // 用途：双六特写头顶效果播报：道具互换位置，{name} 与 {target} 为双方角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      swapItem: '{name} échange avec {target} !',
      // 用途：双六特写头顶效果播报：顺风前冲，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      boost: '{name} : vent favorable +{n} cases !',
      // 用途：双六特写头顶效果播报：拍肩借力前冲，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      bumpBoost: '{name} : coup de pouce +{n} cases !',
      // 用途：双六特写头顶效果播报：手牌已满改为加速，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      fullHandBoost: '{name} : main pleine, +{n} cases !',
      // 用途：双六特写头顶效果播报：打滑后退，{name} 为角色名，{n} 为后退格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      slip: '{name} glisse : -{n} cases !',
      // 用途：双六特写头顶效果播报：触发连掷奖励，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      bonusRoll: '{name} rejoue ! Relance bonus !',
      // 用途：双六特写头顶效果播报：茶歇停步一回合，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      rest: '{name} : pause thé, repos un tour',
      // 用途：双六特写头顶效果播报：抽到道具，{name} 为角色名，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      gainItem: '{name} pioche : {item} !',
      // 用途：双六特写头顶效果播报：护盾抵挡负面效果，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      shieldBlock: '{name} : bouclier actif, coup paré !',
      // 用途：双六特写头顶效果播报：顺风气球全员前进，{name} 为触发者，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: '{name} : ballon vent ! Tous +{n} !',
      // 用途：双六特写头顶效果播报：大风吹全员换位，{name} 为触发者（宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: '{name} : grand vent ! Rotation générale !',
      // 用途：双六特写头顶效果播报：惊喜对调互换，{name} 为触发者，{target} 为互换对象（宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: '{name} : échange surprise avec {target} !',
      // 用途：双六特写头顶效果播报：借力冲刺追赶，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: '{name} : sprint rattrapage +{n} !',
      // 用途：双六特写头顶效果播报：双倍好运获得双骰，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: '{name} : double chance ! Double dé !',
      // 用途：双六特写头顶效果播报：陷阱令领先者打滑，{name} 为触发者，{target} 为目标角色名，{n} 为后退格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: '{name} : piège ! {target} -{n} cases !',
      // 用途：双六特写头顶效果播报：彩虹桥飞跃，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: '{name} : pont arc-en-ciel +{n} !',
      // 用途：双六特写头顶效果播报：扭蛋派对全员领道具，{name} 为触发者（宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: '{name} : fête gacha ! Objets pour tous !',
    },
    rulesModal: {
      // 用途：双六规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Règles du Sugoroku',
      // 用途：双六规则弹窗段落小标题：竞速与冲线（宽 260px，15px 字）｜上限：全角 17／半角 31
      raceTitle: 'Course et arrivée',
      // 用途：双六规则弹窗正文：竞速与冲线说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      raceBody: 'Lancez le dé tour à tour le long du sentier. Le premier à franchir la ligne gagne ; en score exact, le surplus fait reculer.',
      // 用途：双六规则弹窗段落小标题：奇趣格子（宽 260px，15px 字）｜上限：全角 17／半角 31
      tilesTitle: 'Cases surprises',
      // 用途：双六规则弹窗正文：奇趣格子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      tilesBody: 'Le parcours mêle vents favorables, glissades, relances bonus, pauses thé, objets et événements festifs.',
      // 用途：双六规则弹窗段落小标题：欢快道具（宽 260px，15px 字）｜上限：全角 17／半角 31
      itemsTitle: 'Objets festifs',
      // 用途：双六规则弹窗正文：欢快道具说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      itemsBody: 'Avant de lancer, jouez double dé, choix, échange, banane, fusée ou bouclier. Si la main est pleine, vous foncez en avant.',
      // 用途：双六规则弹窗段落小标题：拍肩借力与连锁（宽 260px，15px 字）｜上限：全角 17／半角 31
      chainTitle: 'Coup de pouce et chaînes',
      // 用途：双六规则弹窗正文：拍肩借力与连锁说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      chainBody: 'Croiser un ami sur sa case vous propulse en avant ; enchaîner des cases spéciales crée de joyeux rebondissements.',
    },
    result: {
      // 用途：双六终局排行各席位进度显示，{cur} 为最终格数，{goal} 为终点格数（宽 96px，13px 字）｜上限：全角 7／半角 13
      progressUnit: 'Case {cur}/{goal}',
      // 用途：双六终局排行已冲线徽标（宽 88px，12px 字）｜上限：全角 7／半角 13
      finishedTag: 'Arrivé',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Plateau et cartes sont bien rangés, lançons le Sugoroku !',
          // 用途：露斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oh, ce vent me gagne plein de cases ! Quelle avance !',
          // 用途：露斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Super main, je rejoue ! Voyons comment placer ce coup.',
          // 用途：露斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oups, j’ai glissé sur une banane ! Il faut revoir le plan.',
          // 用途：露斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Cette case bouscule tout le monde, ça devient très animé !',
          // 用途：露斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'J’ai gardé cette carte exprès pour maintenant, pile à point !',
          // 用途：露斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Petite halte au thé pour souffler, je repars au tour suivant.',
          // 用途：露斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Première à franchir la ligne, parcours géré au cordeau !',
        },
        male: {
          // 用途：维诺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cases et objets sont vérifiés. Commençons dans l’ordre.',
          // 用途：维诺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Un bel élan favorable : je devance nettement mon horaire.',
          // 用途：维诺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bon lancer, avec un tour bonus qui sert bien ma cadence.',
          // 用途：维诺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'J’ai glissé et reculé. J’avais omis ce détail du trajet.',
          // 用途：维诺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Cet imprévu chamboule l’ordre. Je recalcule chaque position.',
          // 用途：维诺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'J’ai réservé cet objet pour ce moment précis. Observe.',
          // 用途：维诺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Une pause thé opportune pour clarifier mes prochains coups.',
          // 用途：维诺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Premier à l’arrivée dans l’ordre. Un rythme très plaisant.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Thé et dés sont prêts. Profitons doucement de ce Sugoroku.',
          // 用途：瑟菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Cette brise m’emporte bien loin, quel trajet paisible.',
          // 用途：瑟菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oh, la chance me sourit encore : je peux rejouer.',
          // 用途：瑟菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oh là là, j’ai glissé de quelques cases… quelle étourdie.',
          // 用途：瑟菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Quel rebondissement inattendu ! Toute la table s’anime.',
          // 用途：瑟菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Excusez-moi, je vais utiliser ce bel objet maintenant.',
          // 用途：瑟菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Une halte pour le thé : passez devant, je vous rejoins vite.',
          // 用途：瑟菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Merci de votre compagnie, arriver première me ravit.',
        },
        male: {
          // 用途：斐洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Enfin tous réunis ! Voyons qui aura le plus de veine !',
          // 用途：斐洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Superbe ! Un grand bond en tête, ça a de l’allure, non ?',
          // 用途：斐洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hé, impossible de m’arrêter aujourd’hui, je relance !',
          // 用途：斐洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tss, qui a jeté cette banane ?! Je vais vite te rattraper !',
          // 用途：斐洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, tout le plateau retourne sens dessus dessous ! Génial !',
          // 用途：斐洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Regarde ça, je sors mon objet fétiche pour changer la donne !',
          // 用途：斐洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bon, je bois un thé ici : prenez un peu d’avance si vous voulez !',
          // 用途：斐洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, champion ! On remet une partie de Sugoroku très vite !',
        },
      },
      livestock: {
        female: {
          // 用途：米绒双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mon agneau m’encourage tout près, vite, en route pour l’aventure !',
          // 用途：米绒双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ouah, j’ai filé si loin ! Plus vite qu’un agneau qui gambade !',
          // 用途：米绒双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Héhé, quelle chance ! Regarde, je peux encore lancer le dé !',
          // 用途：米绒双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ouin, j’ai glissé sur la banane ! C’est pas gentil ça !',
          // 用途：米绒双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ouah, quel vent de fête ! Tout le monde change de place !',
          // 用途：米绒双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Héhé, j’avais gardé un super objet, je le sors maintenant !',
          // 用途：米绒双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pause thé ! Je grignote un biscuit avec mon petit agneau.',
          // 用途：米绒双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ouais, première à la ligne ! Double ration pour mon agneau !',
        },
        male: {
          // 用途：塔珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tout doux, posons nos pions et flânons au fil du Sugoroku.',
          // 用途：塔珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Hé, ce coup de vent m’épargne bien des pas en avant.',
          // 用途：塔珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Tiens, ça roule tout seul. Allez, je relance tranquillement.',
          // 用途：塔珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tiens, une glissade en arrière ? Pas grave, je rattraperai.',
          // 用途：塔珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, tout le monde éparpillé d’un coup : c’est plutôt drôle.',
          // 用途：塔珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Je sors aussi un petit objet pour animer la partie.',
          // 用途：塔珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un bol de thé frais au soleil… cette halte tombe à pic.',
          // 用途：塔珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, premier sans presser le pas. Quelle joyeuse partie.',
        },
      },
      field: {
        female: {
          // 用途：莉芙双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Comme au potager, avançons doucement en profitant du chemin.',
          // 用途：莉芙双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Regarde, le vent me pousse loin… quelle belle poussée !',
          // 用途：莉芙双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Quelle chance aujourd’hui, je peux encore avancer un peu.',
          // 用途：莉芙双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oh, j’ai glissé en arrière… dommage pour ce joli bout.',
          // 用途：莉芙双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Le plateau change d’un coup, les chemins s’animent partout.',
          // 用途：莉芙双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Je sors l’objet que j’avais de côté, ouvrez l’œil !',
          // 用途：莉芙双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Petite pause thé, j’en profite pour admirer les fleurs.',
          // 用途：莉芙双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Première à l’arrivée en douceur, quelle belle récolte.',
        },
        male: {
          // 用途：芮可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Chaque point compte : pas question de gaspiller un pas !',
          // 用途：芮可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Bien vu ! Tout ce chemin gagné gratis, ça c’est rentable !',
          // 用途：芮可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Un lancer offert dans cet élan ? Je ne laisse rien passer.',
          // 用途：芮可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tss, tant de cases perdues sur une glissade… quel gâchis.',
          // 用途：芮可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Quel bazar sur le plateau ! Il faut vite protéger mes acquis.',
          // 用途：芮可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Un bon objet sert au bon moment : je le joue tout de suite.',
          // 用途：芮可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Repos d’un tour, ça économise les forces pour la suite.',
          // 用途：芮可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Rien de gaspillé et premier à l’arrivée : victoire méritée !',
        },
      },
      mine: {
        female: {
          // 用途：诺珥双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '…Je suis prête. Commençons le Sugoroku.',
          // 用途：诺珥双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '…Le vent me porte si loin. Tout en légèreté.',
          // 用途：诺珥双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '…Bonne main. Je peux relancer le dé.',
          // 用途：诺珥双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '…J’ai glissé sur la banane. Je ferai attention.',
          // 用途：诺珥双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '…Le plateau s’anime vite. Tout le monde a bougé.',
          // 用途：诺珥双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '…Cet objet, je l’utilise maintenant.',
          // 用途：诺珥双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '…Petite pause thé ici. C’est bien calme.',
          // 用途：诺珥双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '…Première à l’arrivée. J’ai passé un bon moment.',
        },
        male: {
          // 用途：赛穆双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Parcours et règles d’objets vérifiés. Lançons la partie.',
          // 用途：赛穆双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Belle poussée en avant. Un gain de rythme très solide.',
          // 用途：赛穆双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bon résultat. J’enchaîne avec mon lancer bonus.',
          // 用途：赛穆双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Sol glissant, j’ai reculé. Manque de vigilance de ma part.',
          // 用途：赛穆双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Événement général. Je repère d’abord chaque position.',
          // 用途：赛穆双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Le moment est juste. J’active cet objet pour avancer.',
          // 用途：赛穆双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pause thé d’un tour selon la règle, parfait pour souffler.',
          // 用途：赛穆双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Parcours bouclé sans faille en tête. Très belle partie.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hé, voyons qui franchit la ligne en premier ! Aucun cadeau !',
          // 用途：缇澜双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, portée par le vent à fond ! Voilà une vraie vitesse !',
          // 用途：缇澜双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Joli ! Je suis lancée, je relance pour vous distancer !',
          // 用途：缇澜双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Eh, qui m’a mis une banane sous le pied ?! Je reviens vite !',
          // 用途：缇澜双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, grand chamboulement ! Plus c’est fou, plus je fonce !',
          // 用途：缇澜双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Attrape ça ! Je joue mon atout et je prends la tête !',
          // 用途：缇澜双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bon, un thé rapide ! Profitez-en pour courir plus vite !',
          // 用途：缇澜双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Première ! Allez, on relance un Sugoroku si tu oses !',
        },
        male: {
          // 用途：泊恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'C’est parti ! Interdit de râler si une banane vous guette !',
          // 用途：泊恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oh, le vent en poupe qui me pousse loin ! Quelle aubaine !',
          // 用途：泊恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'J’ai la main chaude, alors j’enchaîne avec un autre lancer !',
          // 用途：泊恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oups, sacré dérapage en arrière ! J’ai failli m’étaler !',
          // 用途：泊恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bigre, tout le monde valse : plus agité que la haute mer !',
          // 用途：泊恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Juste pour rire, je sors un petit objet pour l’ambiance.',
          // 用途：泊恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Je flâne au thé un tour : filez devant, je vous rattrape.',
          // 用途：泊恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, premier à la ligne ! Bientôt, tournée de fruits de mer !',
        },
      },
      processing: {
        female: {
          // 用途：芮塔双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'On ne traîne pas ! Dés et objets sont prêts, en route !',
          // 用途：芮塔双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Parfait ! Une poussée nette qui coupe la route en deux !',
          // 用途：芮塔双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Sur ma lancée, je relance sans perdre une seconde !',
          // 用途：芮塔双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tss, à peine lancée et je glisse ! Je ne vais pas l’oublier !',
          // 用途：芮塔双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Eh bien, une seule case retourne toute la partie ! Top !',
          // 用途：芮塔双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Le bon outil au bon moment : je sors mon objet maintenant !',
          // 用途：芮塔双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un tour pour reprendre souffle, puis je vous double net !',
          // 用途：芮塔双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ligne franchie en tête et sans bavure ! On remet ça !',
        },
        male: {
          // 用途：柯斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Comme au travail du bois, avançons calmement pas à pas.',
          // 用途：柯斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ce vent favorable tombe juste, l’enchaînement est parfait.',
          // 用途：柯斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Tiens, une relance. Je prends le temps de bien viser.',
          // 用途：柯斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'J’ai glissé de quelques cases. Rien de grave, je reviens.',
          // 用途：柯斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Le plateau change complètement de visage, quelle surprise !',
          // 用途：柯斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Je joue cet objet pour consolider doucement ma position.',
          // 用途：柯斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un bon thé chaud à la halte, puis on repart d’un bon pied.',
          // 用途：柯斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Avancer pas à pas jusqu’à la victoire… j’en suis ravi.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Plateau et dés brillent comme neufs. Débutons proprement.',
          // 用途：塞菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Portée par le vent sur plusieurs cases : un trajet limpide.',
          // 用途：塞菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Un lancer de plus, parfait pour creuser nettement l’écart.',
          // 用途：塞菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Une peau de banane sur la voie… quelle saleté irritante.',
          // 用途：塞菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Toutes les places sont bouleversées : un peu trop d’agitation.',
          // 用途：塞菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'J’utilise cet objet afin de dégager proprement ma route.',
          // 用途：塞菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un instant pour m’essuyer les mains et boire un thé au calme.',
          // 用途：塞菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Première à l’arrivée sans accroc. Un résultat satisfaisant.',
        },
        male: {
          // 用途：诺铎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Regarde bien : tu vas voir ma maîtrise au Sugoroku !',
          // 用途：诺铎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, propulsé par le grand vent ! Voilà un vrai coup !',
          // 用途：诺铎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Lancer dosé au poil ! J’enchaîne aussitôt avec le bonus !',
          // 用途：诺铎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hmph, glisser sur une banane… j’ouvrirai mieux l’œil.',
          // 用途：诺铎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ce grand coup de vent secoue tout le monde : pas mal !',
          // 用途：诺铎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'À quoi bon garder un bon objet en poche ? Regarde ça !',
          // 用途：诺铎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Rien ne sert de hâter le feu. Un thé, et je repars fort.',
          // 用途：诺铎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, le vrai métier paie toujours ! Je remporte la coupe !',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Clic— toutes les cases sont pointées. On lance le Sugoroku !',
          // 用途：薇珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Clic— ce vent arrière double mon rendement d’un coup !',
          // 用途：薇珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Tiens, un lancer bonus ? Je prends sans hésiter une seconde !',
          // 用途：薇珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Aïe, qui laisse une banane sur la route ? C’est noté !',
          // 用途：薇珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ha, tous les comptes sont rebattus : ça devient passionnant !',
          // 用途：薇珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'J’ai bien classé mes objets, celui-ci tombe pile à pic !',
          // 用途：薇珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Une pause ne gêne pas : je vérifie l’écart de chacun.',
          // 用途：薇珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Clic— arrivée première ! En tête du bilan de ce soir !',
        },
        male: {
          // 用途：米昂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Euh… j’ai bien aligné mon pion et mes objets. Bon jeu.',
          // 用途：米昂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oh, le vent m’a poussé si loin… j’ai peine à suivre.',
          // 用途：米昂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Euh, j’ai gagné une relance… bon, je relance le dé.',
          // 用途：米昂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oh… j’ai glissé de plusieurs cases. Je dois faire attention.',
          // 用途：米昂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tout le monde a changé de place d’un coup, quelle animation !',
          // 用途：米昂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Excuse-moi, j’aimerais utiliser cet objet ici.',
          // 用途：米昂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Petite pause au thé pour souffler et remettre mes idées à plat.',
          // 用途：米昂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hein, je suis arrivé premier ? J’ai les mains tout en feu.',
        },
      },
      research: {
        female: {
          // 用途：芙缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ouah, des cases et objets aléatoires, trop cool ! On y va !',
          // 用途：芙缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Regarde, quel bond en avant ! Cet effet est magique !',
          // 用途：芙缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ouah, encore une relance ! Ma courbe de chance s’envole !',
          // 用途：芙缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tiens, on glisse si loin sur une banane ? Je note la distance !',
          // 用途：芙缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ouah, chaos festif sur le plateau ! Que va-t-il se passer ?',
          // 用途：芙缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Testons cet objet en conditions réelles, regardez bien !',
          // 用途：芙缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Parfait cette pause thé : je note mes relevés dans le carnet.',
          // 用途：芙缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Génial ! Mon expérience Sugoroku finit première haut la main !',
        },
        male: {
          // 用途：伊珞双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hum, observons la distribution aléatoire sur ce Sugoroku.',
          // 用途：伊珞双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Un gain de cases remarquable : espérance très favorable.',
          // 用途：伊珞双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Score dans la tranche haute. J’exécute mon lancer bonus.',
          // 用途：伊珞双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Curieux… une faible probabilité de glisser, et ça tombe sur moi.',
          // 用途：伊珞双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Attendez, l’ordre est bouleversé. Je recalcule la situation.',
          // 用途：伊珞双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Vu les écarts actuels, jouer cet objet est l’option optimale.',
          // 用途：伊珞双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Ce tour de pause me laisse compter précisément les cases.',
          // 用途：伊珞双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hé, même dans le hasard total, mes calculs tiennent bon.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hé, au Sugoroku on joue franc et vif ! On lance le dé !',
          // 用途：赛琳双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oh, quel bond avec le vent ! Voilà une affaire en or !',
          // 用途：赛琳双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Haha, la chance passe, je relance sans me faire prier !',
          // 用途：赛琳双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oh, qui a posé une banane ici ? J’ai failli tomber !',
          // 用途：赛琳双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, quel remue-ménage ! Plus animé qu’un grand marché !',
          // 用途：赛琳双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'La bonne marchandise sort au bon moment : regardez ça !',
          // 用途：赛琳双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un thé vite bu, et je reprends la tête au tour suivant !',
          // 用途：赛琳双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, première à l’arrivée ! Quelle table formidable !',
        },
        male: {
          // 用途：洛缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Je range ma balance : aujourd’hui le dé du Sugoroku tranche.',
          // 用途：洛缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Un petit vent arrière bien venu… entre nous, bon calcul.',
          // 用途：洛缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hé, puisque la main reste bonne, je relance volontiers.',
          // 用途：洛缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hé, une banane en plein chemin… impossible de tout prévoir.',
          // 用途：洛缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Le vent redistribue tout le monde : disons qu’on rouvre boutique.',
          // 用途：洛缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'J’ai un joli objet dans ma manche : admirez le spectacle.',
          // 用途：洛缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Sans presse, je savoure un thé ici : faites à votre guise.',
          // 用途：洛缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Premier sans courir. Je vous offrirai le thé pour en reparler.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Pff, je joue juste parce que je passais par là ! Allez !',
          // 用途：茜梨双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Pff, un petit coup de vent ! C’est pas que je sois fière !',
          // 用途：茜梨双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Encore un lancer ! Normal, j’ai toujours une veine pareille !',
          // 用途：茜梨双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hé ! Qui m’a jeté cette banane ?! Tu l’as fait exprès !',
          // 用途：茜梨双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'C’est quoi ce bazar soudain ?! Vous ne me sèmerez pas !',
          // 用途：茜梨双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Regarde bien, je sors cet objet : ne viens pas te plaindre !',
          // 用途：茜梨双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pff, j’avais juste envie d’un thé, je suis pas fatiguée !',
          // 用途：茜梨双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Première, évidemment ! Revanche quand tu voudras !',
        },
        male: {
          // 用途：奥林双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Comme promis, je t’accompagne au Sugoroku. Jouons sans hâte.',
          // 用途：奥林双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Le vent me porte sur un bon bout, quelle étape agréable.',
          // 用途：奥林双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'La chance m’offre un lancer de plus. J’avance tranquillement.',
          // 用途：奥林双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Une petite glissade en arrière… pas grave, je reviendrai.',
          // 用途：奥林双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Cet imprévu égaye toute la table, quelle belle surprise.',
          // 用途：奥林双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Je joue cet objet afin de garder une allure bien posée.',
          // 用途：奥林双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'S’arrêter un tour au thé, c’est parfait pour discuter.',
          // 用途：奥林双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Rire ensemble sur ce parcours vaut mieux que la victoire.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Les astres m’appellent au Sugoroku ! Barrière d’aventure, ouvre !',
          // 用途：妮娅双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rafale astrale activée ! Je franchis le pont arc-en-ciel !',
          // 用途：妮娅双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'L’étoile brille encore ! J’invoque l’art du second lancer !',
          // 用途：妮娅双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oups ! Une banane… j’ai oublié mon sort antiglisse !',
          // 用途：妮娅双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vent du chaos astral ! Les rouages du destin s’emballent !',
          // 用途：妮娅双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Carte magique endormie, réponds à mon appel maintenant !',
          // 用途：妮娅双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Une mage aussi recharge son mana… un peu de thé sucré.',
          // 用途：妮娅双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Victoire de la mage stellaire ! …Je rougis pas du tout !',
        },
        male: {
          // 用途：赫曼双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'J’ai installé mon lapin au coin pour regarder, on y va.',
          // 用途：赫曼双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ouah, ce vent coloré m’emporte comme un ruban léger !',
          // 用途：赫曼双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oh, lancé tout doux et j’ai une relance ! Quelle joie !',
          // 用途：赫曼双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oh, mes grands pieds ont glissé… mon lapin s’inquiète aussi.',
          // 用途：赫曼双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tout le monde tourbillonne comme à une grande fête du domaine !',
          // 用途：赫曼双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Je pose délicatement mon objet… j’espère qu’il m’aidera.',
          // 用途：赫曼双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Halte au thé aux fleurs avec mon lapin pour un tour.',
          // 用途：赫曼双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Je suis vraiment premier… j’en ai presque les larmes aux yeux.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Drinnng— je suis pas petite ! La directrice joue au Sugoroku !',
          // 用途：蜜可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'En avant ! Cette poussée grimpe plus haut qu’un pic de ventes !',
          // 用途：蜜可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ouah, encore une relance ! Ma chance crève le plafond !',
          // 用途：蜜可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Grrr ! Qui ose jeter une banane à la directrice ? Pas juste !',
          // 用途：蜜可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ouah, grand brassage général ! Quel marché plein de surprises !',
          // 用途：蜜可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Drinnng ! L’objet vedette de la directrice entre en scène !',
          // 用途：蜜可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un lait sucré à la pause, et je reprends la tête juste après !',
          // 用途：蜜可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Première sans forcer ! Faites tinter ma clochette de victoire !',
        },
        male: {
          // 用途：克洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Chronomètre à zéro. Évaluons la volatilité de ce Sugoroku.',
          // 用途：克洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rajuste ses lunettes — cette prime de vitesse est notable.',
          // 用途：克洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Relance activée. La probabilité de victoire penche pour moi.',
          // 用途：克洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Quelques cases perdues en glissant… j’ai sous-estimé le risque.',
          // 用途：克洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Les positions sont réinitialisées. Il faut réévaluer vite.',
          // 用途：克洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Placer cet objet maintenant reste le choix le plus rentable.',
          // 用途：克洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un tour d’arrêt pour évaluer sereinement l’avance de chacun.',
          // 用途：克洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Premier à la ligne. Rajuste ses lunettes — le calcul paie.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Long trajet… accompagne-moi jusqu’au bout.',
          // 用途：罗莎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Le vent me pousse vers toi. Ne cours pas !',
          // 用途：罗莎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Encore un lancer ! Tu as prié pour moi ?',
          // 用途：罗莎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'J’ai glissé… regarde-moi et ça ira mieux.',
          // 用途：罗莎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tout est mêlé… pas grave, je te retrouve.',
          // 用途：罗莎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'J’ai gardé cet objet juste pour ce jour.',
          // 用途：罗莎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Petite pause… j’en profite pour te regarder.',
          // 用途：罗莎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Arrivée première ! Je t’attends sans bouger.',
        },
        male: {
          // 用途：卢西双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Nul calcul ici ? Je gagnerai au sourire.',
          // 用途：卢西双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vent favorable. Même la météo m’apprécie.',
          // 用途：卢西双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Une relance ? J’accepte avec grand plaisir.',
          // 用途：卢西双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'J’ai glissé. Qui a ri ? Je m’en souviendrai.',
          // 用途：卢西双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tout est brouillé. J’y vois d’autant mieux.',
          // 用途：卢西双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'J’ai gardé cet objet pour l’instant parfait.',
          // 用途：卢西双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un thé. Passez, j’observe votre jeu.',
          // 用途：卢西双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Premier. Tant d’heureux hasards, pardon.',
        },
      },
      house: {
        female: {
          // 用途：琪珂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'J’adore ce jeu ! Bananes prêtes, héhé !',
          // 用途：琪珂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Fonce ! Je file par la porte de derrière !',
          // 用途：琪珂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Je relance ! Même le dé est de mon côté !',
          // 用途：琪珂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Aïe, glissé ! C’est moi la pro de ce coup !',
          // 用途：琪珂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'On échange tout ! Promis, c’est pas moi !',
          // 用途：琪珂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Regarde ! Je le cachais dans mon ruban !',
          // 用途：琪珂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pause thé. Qui a du piment dans sa tasse ?',
          // 用途：琪珂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Première à la maison ! Je garde la clé !',
        },
        male: {
          // 用途：诺恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Du Sugoroku. Une banane ne m’étonnerait pas.',
          // 用途：诺恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vent favorable. Pour une fois, on m’aide.',
          // 用途：诺恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Relance ? Soit, ce dé a l’air normal.',
          // 用途：诺恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Glissade. Qui a conçu ce sol ? Qu’il vienne.',
          // 用途：诺恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tout tourne. Bien, je m’y attendais.',
          // 用途：诺恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Je l’utilise. Ça gêne mes clés en poche.',
          // 用途：诺恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pause. Bonne chaise, pas face au mur.',
          // 用途：诺恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Premier. Plan clair, aucun détour inutile.',
        },
      },
      robot: {
        female: {
          // 用途：穗序双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unité Sui en place. Protocole Sugoroku chargé.',
          // 用途：穗序双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Accélération détectée. Progression nettement augmentée.',
          // 用途：穗序双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bonus de dé validé. Droit de relance activé.',
          // 用途：穗序双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Alerte : malus glissade. Coordonnées reculées.',
          // 用途：穗序双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Événement aléatoire global. Positions resynchronisées.',
          // 用途：穗序双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Commande d’objet émise. Effet cible en cours.',
          // 用途：穗序双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Case pause thé atteinte. Déplacement suspendu un tour.',
          // 用途：穗序双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Course terminée, Sui première. Module affectif : ravi.',
        },
        male: {
          // 用途：衡尺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unité Heng en ligne. Cases Sugoroku vérifiées, prêt.',
          // 用途：衡尺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Voie rapide engagée. Gain de progression vérifié.',
          // 用途：衡尺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bonus de dé détecté. Relance mise en file d’attente.',
          // 用途：衡尺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Glissade enregistrée. Paramètres d’esquive ajustés.',
          // 用途：衡尺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Variation d’événement confirmée. Matrice mise à jour.',
          // 用途：衡尺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Objet en stock activé. Module tactique en marche.',
          // 用途：衡尺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Case pause atteinte. Veille d’un tour en cours.',
          // 用途：衡尺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ligne franchie, Heng premier. Diagnostic : …heureux.',
        },
      },
    },
  },
};
