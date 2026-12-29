// 麻将馆：大厅开局配置、对局牌桌状态、鸣牌与和牌操作、局终与终局结算、日本立直麻将 51 项役种名称与分组，以及全员 30 位角色的牌桌台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；牌桌角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：麻将馆大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Salon Mahjong',
  // 用途：麻将馆左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Quitter',
  // 用途：麻将馆役种一览入口按钮与弹窗标题（宽 92px，14px 字）｜上限：全角 6／半角 12
  rules: 'Liste Yaku',
  lobby: {
    // 用途：大厅对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Joueurs',
    // 用途：大厅四人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Joueurs',
    // 用途：大厅三人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode3p: '3 Joueurs',
    // 用途：大厅对局长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    lengthLabel: 'Durée',
    // 用途：大厅东风战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthEast: 'Vent d’Est',
    // 用途：大厅半庄战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthSouth: 'Hanchan',
    // 用途：大厅四人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips4p: 'Kuitan · Aka Dora · 25 000 pts',
    // 用途：大厅三人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips3p: 'Kuitan · Aka · Kita · 35 000 pts',
    // 用途：大厅同桌对手区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Adversaires',
    // 用途：大厅右侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRight: 'Droite',
    // 用途：大厅对面席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatAcross: 'Face',
    // 用途：大厅左侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatLeft: 'Gauche',
    // 用途：大厅对手卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 8
    changeOpponent: 'Changer',
    // 用途：大厅随机换一批对手按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Au hasard',
    // 用途：大厅底部主开局按钮（宽 260px，16px 字）｜上限：全角 12／半角 24
    startMatch: 'Lancer la partie',
    // 用途：更换对手弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 24
    pickTitle: 'Choisir un joueur',
    // 用途：选择对手列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'À table',
    // 用途：牌桌与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Toi',
    // 用途：大厅入场押金芯片或条目，{amount} 为已格式化金币数（宽 140px，12px 字）｜上限：全角 11／半角 21
    entryFee: 'Caution {amount}',
    // 用途：大厅欠账警示标签，{amount} 为已格式化欠账金币数（宽 180px，12px 字）｜上限：全角 15／半角 27
    debtNotice: 'Dette salon {amount}',
    // 用途：大厅开局总费用提示，{amount} 为押金加欠账总额（宽 160px，13px 字）｜上限：全角 12／半角 22
    totalCost: 'À payer {amount}',
    // 用途：大厅玩家当前金币余额，{amount} 为已格式化金币数（宽 160px，12px 字）｜上限：全角 13／半角 24
    balance: 'Pièces {amount}',
    // 用途：金币不足以支付入场费与欠账时的开局按钮提示（宽 260px，16px 字）｜上限：全角 12／半角 24
    insufficientCoins: 'Pièces insuffisantes',
    // 用途：大厅金币结算简短规则摘要（宽 280px，11px 字）｜上限：全角 24／半角 44
    feeHint: '1 pt = 1 pièce, réglé en fin de partie',
  },
  styles: {
    // 用途：雀友牌风标签：立直强攻（宽 72px，12px 字）｜上限：全角 6／半角 11
    riichiAttack: 'Offensif',
    // 用途：雀友牌风标签：副露速和（宽 72px，12px 字）｜上限：全角 6／半角 11
    openSpeed: 'Rapide',
    // 用途：雀友牌风标签：铁壁守备（宽 72px，12px 字）｜上限：全角 6／半角 11
    ironDefense: 'Défensif',
    // 用途：雀友牌风标签：大牌追梦（宽 72px，12px 字）｜上限：全角 6／半角 11
    bigHand: 'Grosse main',
    // 用途：雀友牌风标签：攻守兼备（宽 72px，12px 字）｜上限：全角 6／半角 11
    balanced: 'Équilibré',
    // 用途：雀友牌风标签：精密算牌（宽 72px，12px 字）｜上限：全角 6／半角 11
    scientific: 'Analytique',
  },
  difficulty: {
    // 用途：雀友实力档位 1 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d1: 'Débutant',
    // 用途：雀友实力档位 2 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d2: 'Moyen',
    // 用途：雀友实力档位 3 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d3: 'Expert',
    // 用途：雀友实力档位 4 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d4: 'Maître',
  },
  table: {
    // 用途：牌桌中央东风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundEast: 'Est {n}',
    // 用途：牌桌中央南风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundSouth: 'Sud {n}',
    // 用途：牌桌中央西风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundWest: 'Ouest {n}',
    // 用途：牌桌中央本场数显示，{n} 为连庄本场数（宽 64px，12px 字）｜上限：全角 5／半角 9
    honba: '{n} Honba',
    // 用途：牌桌中央场供立直棒计数，{n} 为棒数（宽 64px，12px 字）｜上限：全角 5／半角 9
    riichiSticks: 'Pot {n}',
    // 用途：牌桌中央牌山剩余张数，{n} 为余牌数（宽 64px，12px 字）｜上限：全角 5／半角 9
    wallLeft: 'Reste {n}',
    // 用途：宝牌指示区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    dora: 'Dora',
    // 用途：结算页里宝牌展示标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    uraDora: 'Ura-Dora',
    // 用途：三麻拔北宝牌区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    kita: 'Kita',
    // 用途：自风与庄家风向标识：东（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind0: 'E',
    // 用途：自风风向标识：南（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind1: 'S',
    // 用途：自风风向标识：西（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind2: 'O',
    // 用途：自风风向标识：北（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind3: 'N',
    // 用途：听牌提示与手牌上方振听警示徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    furiten: 'Furiten',
    // 用途：立直状态徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    riichiBadge: 'Riichi',
    // 用途：流局展示与听牌提示标签：听牌（宽 48px，13px 字）｜上限：全角 3／半角 6
    tenpai: 'Tenpai',
    // 用途：流局展示标签：未听（宽 48px，13px 字）｜上限：全角 3／半角 6
    noten: 'Noten',
    // 用途：待牌浮层有役状态标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    waitHasYaku: 'Avec Yaku',
    // 用途：待牌浮层无役警示标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    waitNoYaku: 'Sans Yaku',
    // 用途：待牌浮层单张余牌数，{n} 为剩余枚数（宽 44px，12px 字）｜上限：全角 3／半角 6
    waitRemain: 'x{n}',
    // 用途：雀魂式听牌浮窗标题与悬浮听牌按钮的待牌总剩余枚数，{n} 为总余张（宽 72px，11px 字）｜上限：全角 6／半角 11
    waitTotal: 'Total {n}',
    // 用途：听牌浮窗单张待牌预计番数标签，{n} 为番数（宽 44px，10px 字）｜上限：全角 4／半角 7
    waitHan: '{n} Han',
    // 用途：已听牌状态下悬浮展开听牌浮窗的紧凑按钮短标（宽 28px，12px 字）｜上限：全角 2／半角 4
    tenpaiBadge: 'Ten.',
    // 用途：点击立直后引导选择宣言牌的提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectRiichiTile: 'Choisis la tuile de Riichi',
    // 用途：轮到玩家切牌时的操作提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectDiscard: 'Choisis une tuile à défausser',
    // 用途：牌桌底栏自动和牌开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoWin: 'Auto-gain',
    // 用途：牌桌底栏不鸣牌开关按钮（宽 72px，12px 字）｜上限：全角 6／半角 11
    autoNoCall: 'Sans appel',
    // 用途：牌桌底栏自动摸切开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoTsumogiri: 'Tsumogiri',
    // 用途：牌桌顶栏主动放弃当前牌局按钮（宽 68px，12px 字）｜上限：全角 4／半角 8
    abandon: 'Forfait',
    // 用途：和牌 Cut-In 底部可跳过提示（宽 120px，11px 字）｜上限：全角 10／半角 18
    cutInSkip: 'Toucher : passer',
    // 用途：放弃牌局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 12／半角 23
    quitConfirmTitle: 'Déclarer forfait',
    // 用途：放弃牌局二次确认正文（当前非负分），{buyIn} 为入场押金（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBody: 'En abandonnant, ta caution ({buyIn} pièces) est perdue. Confirmer ?',
    // 用途：放弃牌局二次确认正文（当前负分），{buyIn} 为押金、{penalty} 为负分倒扣额（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBodyNegative: 'Caution ({buyIn}) perdue + {penalty} pièces déduites (manque en dette). Confirmer ?',
    // 用途：放弃牌局二次确认主按钮（宽 106px，15px 字）｜上限：全角 6／半角 12
    quitConfirmOk: 'Abandonner',
    // 用途：多种吃／杠组合可选时的浮层标题（宽 180px，14px 字）｜上限：全角 12／半角 22
    chooseMeld: 'Choisir combinaison',
  },
  actions: {
    // 用途：鸣牌操作按钮：吃（宽 64px，16px 字）｜上限：全角 4／半角 7
    chi: 'Chi',
    // 用途：鸣牌操作按钮：碰（宽 64px，16px 字）｜上限：全角 4／半角 7
    pon: 'Pon',
    // 用途：鸣牌与暗杠加杠操作按钮：杠（宽 64px，16px 字）｜上限：全角 4／半角 7
    kan: 'Kan',
    // 用途：三麻拔北操作按钮（宽 68px，15px 字）｜上限：全角 4／半角 8
    kita: 'Kita',
    // 用途：立直宣告操作按钮（宽 68px，15px 字）｜上限：全角 4／半角 8
    riichi: 'Riichi',
    // 用途：自摸和牌操作按钮（宽 68px，15px 字）｜上限：全角 4／半角 8
    tsumo: 'Tsumo',
    // 用途：荣和和牌操作按钮（宽 68px，15px 字）｜上限：全角 4／半角 8
    ron: 'Ron',
    // 用途：九种九牌流局宣告按钮（宽 88px，14px 字）｜上限：全角 6／半角 11
    kyuushu: '9 Terminaux',
    // 用途：鸣牌或和牌询问时跳过按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    pass: 'Passer',
    // 用途：取消立直选牌或组合选择按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    cancel: 'Annuler',
  },
  result: {
    // 用途：单局结算标题：自摸（宽 240px，20px 字）｜上限：全角 12／半角 22
    tsumoTitle: 'Victoire par Tsumo',
    // 用途：单局结算标题：荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    ronTitle: 'Ron',
    // 用途：单局结算标题：双响荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    doubleRonTitle: 'Double Ron',
    // 用途：单局结算标题：三家和了（宽 240px，20px 字）｜上限：全角 12／半角 22
    tripleRonTitle: 'Nul : Triple Ron',
    // 用途：单局流局结算标题：荒牌流局（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawExhaustive: 'Manche nulle',
    // 用途：单局中途流局标题：九种九牌（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawKyuushu: 'Nul : 9 Terminaux',
    // 用途：单局中途流局标题：四风连打（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuufon: 'Nul : 4 Vents',
    // 用途：单局中途流局标题：四家立直（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuuchaRiichi: 'Nul : 4 Riichi',
    // 用途：单局中途流局标题：四杠散了（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuukaikan: 'Nul : 4 Kans',
    // 用途：和牌结算番符汇总，{han} 为番数、{fu} 为符数（宽 120px，15px 字）｜上限：全角 8／半角 14
    hanFu: '{han} Han {fu} Fu',
    // 用途：役满档位徽章（宽 96px，16px 字）｜上限：全角 6／半角 11
    yakumanTag: 'Yakuman',
    // 用途：两倍役满档位徽章（宽 108px，16px 字）｜上限：全角 6／半角 12
    doubleYakumanTag: 'Double Yakuman',
    // 用途：三倍役满档位徽章（宽 108px，16px 字）｜上限：全角 6／半角 12
    tripleYakumanTag: 'Triple Yakuman',
    // 用途：满贯档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    mangan: 'Mangan',
    // 用途：跳满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    haneman: 'Haneman',
    // 用途：倍满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    baiman: 'Baiman',
    // 用途：三倍满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    sanbaiman: 'Sanbaiman',
    // 用途：和牌得分与点差显示，{n} 为已格式化点数（宽 120px，15px 字）｜上限：全角 8／半角 14
    pointsUnit: '{n} pts',
    // 用途：单局结算底部进入下一局按钮（宽 160px，15px 字）｜上限：全角 10／半角 18
    nextRound: 'Manche suivante',
    // 用途：末局结算底部前往终局排行按钮（宽 160px，15px 字）｜上限：全角 10／半角 18
    toFinal: 'Classement final',
    // 用途：终局排行弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 22
    finalTitle: 'Classement final',
    // 用途：终局顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 8
    rankLabel: 'Rang {n}',
    // 用途：终局弹窗再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Rejouer',
    // 用途：终局弹窗返回麻将馆大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Retour au salon',
    // 用途：终局弹窗金币结算区块标题（宽 240px，13px 字）｜上限：全角 12／半角 22
    coinTitle: 'Bilan des pièces',
    // 用途：终局金币明细左列：入场押金（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinBuyIn: 'Caution',
    // 用途：终局金币明细左列：终局返还（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPayout: 'Retour final',
    // 用途：终局金币明细左列：负分倒扣（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPenalty: 'Malus négatif',
    // 用途：终局金币明细左列：记入欠账（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinDebtAdded: 'Ajouté en dette',
    // 用途：终局金币明细左列：本局净盈亏（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinNet: 'Bilan net',
    // 用途：终局金币明细右列带单位数值，{amount} 为已格式化金额（宽 140px，12px 字）｜上限：全角 11／半角 20
    coinUnit: '{amount} pièces',
  },
  yaku: {
    // 用途：役种名：立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    riichi: 'Riichi',
    // 用途：役种名：一发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ippatsu: 'Ippatsu',
    // 用途：役种名：门前清自摸和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    menzenTsumo: 'Tsumo fermé',
    // 用途：役种名：断幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tanyao: 'Tanyao (Simples)',
    // 用途：役种名：平和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    pinfu: 'Pinfu',
    // 用途：役种名：一杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    iipeikou: 'Iipeikou',
    // 用途：役种名：场风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiRoundWind: 'Vent de manche',
    // 用途：役种名：自风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiSeatWind: 'Vent personnel',
    // 用途：役种名：役牌白（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHaku: 'Dragon Blanc',
    // 用途：役种名：役牌发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHatsu: 'Dragon Vert',
    // 用途：役种名：役牌中（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiChun: 'Dragon Rouge',
    // 用途：役种名：岭上开花（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    rinshan: 'Rinshan Kaihou',
    // 用途：役种名：抢杠（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chankan: 'Chankan (Vol Kan)',
    // 用途：役种名：海底捞月（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    haitei: 'Haitei (Dern. pioche)',
    // 用途：役种名：河底捞鱼（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    houtei: 'Houtei (Dern. déf.)',
    // 用途：役种名：两立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    doubleRiichi: 'Double Riichi',
    // 用途：役种名：七对子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiitoitsu: 'Sept Paires',
    // 用途：役种名：对对和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    toitoi: 'Toitoi (Brelans)',
    // 用途：役种名：三暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanankou: '3 Brelans cachés',
    // 用途：役种名：三色同刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoukou: 'Brelans 3 familles',
    // 用途：役种名：三杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sankantsu: 'Trois Kans',
    // 用途：役种名：混全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chanta: 'Chanta (Extrêmes)',
    // 用途：役种名：混老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honroutou: 'Honroutou',
    // 用途：役种名：一气通贯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ittsu: 'Suite pure 1–9',
    // 用途：役种名：三色同顺（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoujun: 'Sanshoku (3 fam.)',
    // 用途：役种名：小三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousangen: 'Petits 3 Dragons',
    // 用途：役种名：混一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honitsu: 'Couleur mixte',
    // 用途：役种名：纯全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junchan: 'Junchan',
    // 用途：役种名：两杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryanpeikou: 'Ryanpeikou',
    // 用途：役种名：清一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinitsu: 'Couleur pure',
    // 用途：役种名：宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    dora: 'Dora',
    // 用途：役种名：赤宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    akaDora: 'Aka-Dora',
    // 用途：役种名：里宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    uraDora: 'Ura-Dora',
    // 用途：役种名：拔北宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kitaDora: 'Kita-Dora',
    // 用途：役种名：天和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tenhou: 'Tenhou (Ciel)',
    // 用途：役种名：地和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiihou: 'Chiihou (Terre)',
    // 用途：役种名：国士无双（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi: 'Treize Orphelins',
    // 用途：役种名：四暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankou: '4 Brelans cachés',
    // 用途：役种名：大三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisangen: 'Grands 3 Dragons',
    // 用途：役种名：小四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousuushii: 'Petits 4 Vents',
    // 用途：役种名：字一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tsuuiisou: 'Tout Honneurs',
    // 用途：役种名：绿一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryuuiisou: 'Tout Vert',
    // 用途：役种名：清老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinroutou: 'Tout Terminaux',
    // 用途：役种名：九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chuuren: 'Neuf Portes',
    // 用途：役种名：四杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suukantsu: 'Quatre Kans',
    // 用途：役种名：累计役满（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kazoeYakuman: 'Kazoe Yakuman',
    // 用途：役种名：国士无双十三面（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi13: '13 Orphelins (13 att.)',
    // 用途：役种名：四暗刻单骑（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankouTanki: '4 Brelans (Paire)',
    // 用途：役种名：纯正九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junseiChuuren: '9 Portes Pur',
    // 用途：役种名：大四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisuushii: 'Grands 4 Vents',
    // 用途：役种名：流局满贯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    nagashiMangan: 'Nagashi Mangan',
  },
  yakuGroups: {
    // 用途：役种一览分组标题：一番（宽 140px，15px 字）｜上限：全角 8／半角 15
    g1: '1 Han',
    // 用途：役种一览分组标题：二番（宽 140px，15px 字）｜上限：全角 8／半角 15
    g2: '2 Han',
    // 用途：役种一览分组标题：三番（宽 140px，15px 字）｜上限：全角 8／半角 15
    g3: '3 Han',
    // 用途：役种一览分组标题：六番（宽 140px，15px 字）｜上限：全角 8／半角 15
    g6: '6 Han',
    // 用途：役种一览分组标题：役满（宽 140px，15px 字）｜上限：全角 8／半角 15
    gy: 'Yakuman',
    // 用途：役种一览分组标题：两倍役满（宽 140px，15px 字）｜上限：全角 8／半角 15
    g2y: 'Double Yakuman',
    // 用途：役种一览限制说明标签：门前清限定（宽 88px，12px 字）｜上限：全角 7／半角 13
    closedOnly: 'Fermée seule',
    // 用途：役种一览限制说明标签：副露减一番（宽 88px，12px 字）｜上限：全角 7／半角 13
    openDrop: 'Ouverte −1 Han',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tout le monde est prêt ? L’ordre est fixé, on y va !',
        // 用途：露斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ma main est bien rangée, Riichi ! Ne te presse pas.',
        // 用途：露斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Pile ce qu’il me fallait, je prends cette tuile !',
        // 用途：露斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Tiens, ma tuile tombe pile pour ton Chi !',
        // 用途：露斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tu la prends en Pon ? Je revois mon ordre.',
        // 用途：露斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan direct ! Je surveille le nouveau Dora.',
        // 用途：露斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Tu fais déjà ton propre Kan ! La table se tend !',
        // 用途：露斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita pour un Dora ? Quelle veine !',
        // 用途：露斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Je trie mes tuiles sûres sans hâte.',
        // 用途：露斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gagné dans l’ordre, tout roule aujourd’hui !',
        // 用途：露斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Oups, j’ai sauté une étape. C’est pour ma pomme.',
        // 用途：露斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Tout géré de A à Z, la première place est à moi !',
      },
      male: {
        // 用途：维诺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'J’ai vérifié les places et les points. Bonne partie.',
        // 用途：维诺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Plus aucune tuile superflue. Je déclare Riichi.',
        // 用途：维诺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Cette tuile complète ma combinaison, je la prends.',
        // 用途：维诺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Tu as fait Chi dessus. Je serai plus attentif.',
        // 用途：维诺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tu fais Pon dessus… mon plan est tout dérangé.',
        // 用途：维诺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan sur ma défausse… je recalcule ma défense.',
        // 用途：维诺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ton Kan ajoute un Dora ; les variables explosent.',
        // 用途：维诺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Un Kita et un Han de plus… je révise tes points.',
        // 用途：维诺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Tu es en Riichi. Je vérifie chaque défausse.',
        // 用途：维诺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Tout s’est déroulé selon mon plan. Je gagne cette manche.',
        // 用途：维诺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'J’ai fait une erreur de calcul, toutes mes excuses.',
        // 用途：维诺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Comptes finaux vérifiés sans faute. Quelle belle partie.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Le thé vient d’infuser, jouons tranquillement.',
        // 用途：瑟菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Je suis en Tenpai, Riichi. Choisissez bien vos défausses.',
        // 用途：瑟菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Pardonnez-moi, cette tuile me convient à merveille.',
        // 用途：瑟菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Cette tuile vous convenait pile pour un Chi.',
        // 用途：瑟菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Oh, vous gardiez une paire pour ce Pon ?',
        // 用途：瑟菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Vous faites Kan dessus… je dois rester prudente.',
        // 用途：瑟菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vous déclarez un Kan ? Quelle main imposante.',
        // 用途：瑟菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ! Toute la chance est avec vous.',
        // 用途：瑟菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Déjà en Riichi ? Je vais choisir avec grand soin.',
        // 用途：瑟菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Merci à vous, cette main me plaît beaucoup.',
        // 用途：瑟菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Oh là là, je vous ai offert la bonne tuile. Quelle étourdie.',
        // 用途：瑟菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Merci pour cette partie, une victoire tout en douceur.',
      },
      male: {
        // 用途：斐洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Enfin à table ! On va se faire un vrai duel !',
        // 用途：斐洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Mate cette grosse main ! Riichi, tu relèves le défi ?',
        // 用途：斐洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Héhé, pile ce que je voulais ! Je la prends !',
        // 用途：斐洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Eh bien, je t’ai offert un Chi sur un plateau !',
        // 用途：斐洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hé, tu la guettais ! Sitôt posée, déjà en Pon !',
        // 用途：斐洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Waouh, un Kan direct ! Pas de Rinshan, hein !',
        // 用途：斐洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Oh, un Kan maison ! Ce nouveau Dora met le feu !',
        // 用途：斐洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ! Tes Dora grimpent en flèche !',
        // 用途：斐洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Allez, voyons qui de nous deux gagne !',
        // 用途：斐洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Joli ! J’avais bien dit qu’elle passerait, non ?',
        // 用途：斐洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tss, tu m’as eu ! À la suivante, je ne lâche rien !',
        // 用途：斐洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, premier ! On se remet ça quand tu veux !',
      },
    },
    livestock: {
      female: {
        // 用途：米绒麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Le petit agneau m’encourage, je vais tout donner !',
        // 用途：米绒麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Regarde, j’ai fait Riichi ! Faites bien attention !',
        // 用途：米绒麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Oh, j’attendais cette tuile depuis si longtemps !',
        // 用途：米绒麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oh, tu as déjà croqué ma tuile avec un Chi !',
        // 用途：米绒麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hein ? À peine posée et déjà prise en Pon !',
        // 用途：米绒麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Waouh, un Kan ! Même l’agneau a fait un bond !',
        // 用途：米绒麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Waouh, quatre tuiles pour un Kan ! Nouveau Dora !',
        // 用途：米绒麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ?! Tu empiles tant de Dora !',
        // 用途：米绒麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Oh non, déjà Riichi ! Je garde mes tuiles sûres !',
        // 用途：米绒麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hihi, j’ai gagné ! Même l’agneau saute de joie !',
        // 用途：米绒麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Oh non, pourquoi j’ai jeté cette tuile dangereuse !',
        // 用途：米绒麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Youpi ! Première place, merci petit agneau !',
      },
      male: {
        // 用途：塔珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Pas de presse, rangeons nos tuiles tranquillement.',
        // 用途：塔珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ma main tourne bien, je tente le Riichi pour voir.',
        // 用途：塔珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Allez, cette tuile m’arrange bien, je la prends.',
        // 用途：塔珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oh, ma tuile t’a fait un Chi. Ça tombe bien.',
        // 用途：塔珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Eh bien, tu avais la paire. Ce Pon te va bien.',
        // 用途：塔珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ho, un Kan sur ma tuile ! Je vais ouvrir l’œil.',
        // 用途：塔珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Eh bien, un beau Kan ! La manche s’anime bien.',
        // 用途：塔珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ! Tu as vraiment la main heureuse.',
        // 用途：塔珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Oh, tu poses le Riichi ? Je joue la prudence.',
        // 用途：塔珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, elle est vraiment tombée ! J’ai de la chance.',
        // 用途：塔珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tiens, je t’ai servi ? Pas grave, bien joué.',
        // 用途：塔珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier sans me presser, quel bon moment ensemble.',
      },
    },
    field: {
      female: {
        // 用途：莉芙麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'C’est comme les jeunes pousses, inutile de se presser.',
        // 用途：莉芙麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ma main a enfin mûri. Je déclare Riichi.',
        // 用途：莉芙麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Tu vois, cette tuile comble juste le vide.',
        // 用途：莉芙麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ma défausse vient juste de compléter ton Chi.',
        // 用途：莉芙麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ma tuile prise en Pon… j’ai baissé ma garde.',
        // 用途：莉芙麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan direct… ce nouveau Dora me tend un peu.',
        // 用途：莉芙麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ton Kan vient de jeter un silence sur la table.',
        // 用途：莉芙麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita… tes Dora poussent comme des semis.',
        // 用途：莉芙麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Tu déclares Riichi… je scrute bien la défausse.',
        // 用途：莉芙麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Une victoire attendue avec patience, c’est si apaisant.',
        // 用途：莉芙麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ah, j’étais distraite et j’ai mal regardé la table.',
        // 用途：莉芙麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Pleine comme une belle récolte d’automne.',
      },
      male: {
        // 用途：芮可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Chaque tuile compte, on ne gaspille rien ici.',
        // 用途：芮可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Je ne jette pas mille points pour rien. Riichi !',
        // 用途：芮可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Quel gâchis de laisser cette tuile, je la récupère.',
        // 用途：芮可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Tss, déjà prise en Chi ! Quel gâchis de tuile.',
        // 用途：芮可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Je t’ai offert un Pon… je ferai gaffe après.',
        // 用途：芮可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan dessus ! Pitié, pas un trop gros Dora !',
        // 用途：芮可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ton Kan sort un Dora… l’addition va être salée.',
        // 用途：芮可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ! Tous les Dora filent chez toi.',
        // 用途：芮可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Mes points sont chers, pas touche !',
        // 用途：芮可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'L’économie paie toujours. Cette manche est pour moi !',
        // 用途：芮可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tss, perdre autant de points, ça fait mal au cœur.',
        // 用途：芮可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Pas un point gâché, tout est rentré au grenier !',
      },
    },
    mine: {
      female: {
        // 用途：诺珥麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '…Je suis assise. On peut commencer.',
        // 用途：诺珥麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '…Tenpai. Riichi.',
        // 用途：诺珥麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Je prends cette tuile.',
        // 用途：诺珥麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '…Tu as pris ma tuile en Chi.',
        // 用途：诺珥麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '…Un Pon sur ma tuile. Je vais être prudente.',
        // 用途：诺珥麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '…Un Kan direct. Cette manche devient risquée.',
        // 用途：诺珥麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '…Tu as fait Kan. Je surveille le nouveau Dora.',
        // 用途：诺珥麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '…Encore un Kita. Tes Dora s’accumulent.',
        // 用途：诺珥麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '…Tu déclares Riichi. Je joue des tuiles sûres.',
        // 用途：诺珥麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '…Je l’ai piochée. Cette manche est à moi.',
        // 用途：诺珥麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '…Je n’ai pas vu celle-là.',
        // 用途：诺珥麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '…Première place. C’était une bonne partie.',
      },
      male: {
        // 用途：赛穆麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mur et points vérifiés. Jouons dans les règles.',
        // 用途：赛穆麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai confirmé sans erreur. Riichi.',
        // 用途：赛穆麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Cette tuile suit ma ligne. Je la prends.',
        // 用途：赛穆麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ce Chi était trop facile pour toi. Ma faute.',
        // 用途：赛穆麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tu fais Pon dessus. Je dois relire la défausse.',
        // 用途：赛穆麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan sur ma tuile. La table se tend d’un coup.',
        // 用途：赛穆麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan et nouveau Dora. Le risque monte sur la table.',
        // 用途：赛穆麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita posé. Cette main gagne en puissance.',
        // 用途：赛穆麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Tu fais Riichi. Je passe en défense prudente.',
        // 用途：赛穆麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'La rigueur paie toujours. Je remporte cette manche.',
        // 用途：赛穆麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Faille dans ma défense. J’assume le paiement.',
        // 用途：赛穆麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Aucune grosse faute du début à la fin. Satisfait.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Voyons qui gagne le plus ! Je ne fais pas de cadeau !',
        // 用途：缇澜麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Gros poisson ferré ! Riichi, qui ose foncer ?',
        // 用途：缇澜麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'À moi ! Personne ne remonte le filet plus vite !',
        // 用途：缇澜麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hé, tu m’as chipé ça en Chi ! Quelle aubaine !',
        // 用途：缇澜麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Un Pon au vol ! Tu as la main vive, dis donc !',
        // 用途：缇澜麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan direct sur ma tuile ! Je relève le défi !',
        // 用途：缇澜麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hé, un Kan maison ! Tu vises le très gros coup !',
        // 用途：缇澜麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ? Tes Dora ne me font pas peur !',
        // 用途：缇澜麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Même pas peur, j’attaque de front !',
        // 用途：缇澜麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Génial ! Encore mieux qu’un filet plein à craquer !',
        // 用途：缇澜麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Zut, tu m’as eue ! Je me rattrape au tour suivant !',
        // 用途：缇澜麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, première ! Tu veux ta revanche ? Quand tu veux !',
      },
      male: {
        // 用途：泊恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Allez, on ouvre ! Interdit de pleurer si tu perds, hein !',
        // 用途：泊恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Cette main file vent en poupe. Riichi !',
        // 用途：泊恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Elle dérive près du bateau, je la repêche !',
        // 用途：泊恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oh, tu as mordu à mon appât avec ce Chi !',
        // 用途：泊恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Un Pon dès qu’elle touche l’eau ! Quel œil vif !',
        // 用途：泊恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Aïe, un Kan dessus ! Épargne-moi un Rinshan !',
        // 用途：泊恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Oh, un Kan en douce ! Tu veux lever une vague ?',
        // 用途：泊恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ! Le vent souffle tout pour toi !',
        // 用途：泊恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi posé ! Je vais contourner les récifs !',
        // 用途：泊恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, merci ! Une manche gagnée sans forcer !',
        // 用途：泊恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Aïe, mon bateau a foncé droit dans ton filet !',
        // 用途：泊恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Victoire ! Un de ces jours, j’offre le poisson grillé !',
      },
    },
    processing: {
      female: {
        // 用途：芮塔麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Allez, on se bouge ! On démarre sur un bon rythme !',
        // 用途：芮塔麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Mesures impeccables, Riichi ! Traîne pas, joue !',
        // 用途：芮塔麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hop, la pièce qu’il me manquait. Je prends !',
        // 用途：芮塔麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Bien vu, ma tuile t’a servi un Chi tout prêt !',
        // 用途：芮塔麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hé, coupée en Pon direct ! Rapide, dis donc !',
        // 用途：芮塔麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Tss, un Kan dessus ! À moi d’accélérer aussi !',
        // 用途：芮塔麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ho, un Kan et un Dora ! Cette main a du poids !',
        // 用途：芮塔麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ! Tu empiles vite tes Dora !',
        // 用途：芮塔麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Déjà Riichi ? OK, j’accélère sans perdre un tour !',
        // 用途：芮塔麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Net et sans bavure ! Bouclé d’un seul trait !',
        // 用途：芮塔麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tss, j’ai joué trop vite. C’est ma faute !',
        // 用途：芮塔麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Et voilà, première place sans détour ! On continue !',
      },
      male: {
        // 用途：柯斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'C’est comme la menuiserie, avançons étape par étape.',
        // 用途：柯斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Chaque ensemble est bien poncé. Je déclare Riichi.',
        // 用途：柯斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Cet assemblage tombe juste, je prends la tuile.',
        // 用途：柯斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ma tuile s’emboîte pile dans ton Chi, joli coup.',
        // 用途：柯斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tu avais la paire pour Pon ? J’ai été trop vite.',
        // 用途：柯斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan sur ma tuile… je dois garder mon calme.',
        // 用途：柯斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Quel Kan solide. Ta main est travaillée avec soin.',
        // 用途：柯斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita en Dora… cette manche va peser.',
        // 用途：柯斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Tu es en Riichi. Je ralentis et assure mes tuiles.',
        // 用途：柯斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Avec une base solide, la victoire vient d’elle-même.',
        // 用途：柯斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'J’ai voulu aller trop vite et j’ai laissé une faille.',
        // 用途：柯斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Une partie posée et réussie, ça me fait plaisir.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Je viens d’essuyer la table à neuf. Prenez place.',
        // 用途：塞菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Toute impureté écartée. Je déclare Riichi.',
        // 用途：塞菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Une tuile irréprochable, parfaite pour ma main.',
        // 用途：塞菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Une tuile que j’écarte te sert justement de Chi.',
        // 用途：塞菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tu prends ma tuile en Pon… mon rythme est rompu.',
        // 用途：塞菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan sur ma défausse… je resserre ma défense.',
        // 用途：塞菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ton Kan ajoute un Dora. La tension monte ici.',
        // 用途：塞菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita… ces Dora empilés sont gênants.',
        // 用途：塞菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Tu déclares Riichi. Je ne lâcherai rien de risqué.',
        // 用途：塞菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Une main nette et sans tache. Quel plaisir à voir.',
        // 用途：塞菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Une mauvaise tuile s’est glissée… j’ai failli.',
        // 用途：塞菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Un score propre du début à la fin. Je suis satisfaite.',
      },
      male: {
        // 用途：诺铎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Regarde bien, aujourd’hui tu vas voir du vrai métier !',
        // 用途：诺铎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'À point nommé, Riichi ! Voyons si tu encaisses !',
        // 用途：诺铎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Voilà une tuile de bonne trempe, je la prends !',
        // 用途：诺铎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hmph, ma tuile t’arrange bien pour ce Chi.',
        // 用途：诺铎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tu oses faire Pon sur ma tuile ? Tu sais y faire.',
        // 用途：诺铎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Du cran pour ce Kan ! Voyons ce que tu prépares !',
        // 用途：诺铎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hmph, un Kan maison ! Tu prépares du solide !',
        // 用途：诺铎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ? La chance ne fait pas tout !',
        // 用途：诺铎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Parfait, voyons ce que vaut ta main !',
        // 用途：诺铎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, tu as vu ça ? Une main bâtie dans les règles !',
        // 用途：诺铎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hmph, bien lu. Pour cette fois, chapeau.',
        // 用途：诺铎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, le vrai savoir-faire ne ment jamais ! Premier !',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Clic — points comptés au poil. On commence !',
        // 用途：薇珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Comptes faits, Riichi ! Qui gaffe va payer cash !',
        // 用途：薇珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Tiens, réassort parfait pour le stock. Je prends !',
        // 用途：薇珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hé, tu m’as vite raflé ce surplus en Chi !',
        // 用途：薇珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Clic — Pon sur ma tuile ! Je note cette ardoise !',
        // 用途：薇珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan dessus ? Nouveau Dora, risque doublé !',
        // 用途：薇珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Clic — ton Kan et ce Dora font grimper la mise !',
        // 用途：薇珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Hé, encore un Kita ? Quel stock de Dora tu as !',
        // 用途：薇珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Hors de question que je paie ta note !',
        // 用途：薇珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Clic — ces points rentrent pile dans mes comptes !',
        // 用途：薇珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Aïe, je finis dans le rouge sur ce coup. Rageant !',
        // 用途：薇珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Bilan au sommet ! Première à l’inventaire final !',
      },
      male: {
        // 用途：米昂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Euh… j’ai bien aligné mes tuiles. Bonne partie.',
        // 用途：米昂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Pardon, je suis en Tenpai… je dis Riichi.',
        // 用途：米昂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Euh, j’avais besoin de cette tuile, je la prends.',
        // 用途：米昂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Euh… je t’ai laissé prendre ma tuile en Chi.',
        // 用途：米昂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hein, un Pon sur ma tuile… je perds mon fil.',
        // 用途：米昂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Pardon, je t’ai donné un Kan… j’ai le trac.',
        // 用途：米昂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hein, tu fais Kan… et voilà un Dora de plus.',
        // 用途：米昂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Euh, encore un Kita… cette main va valoir cher.',
        // 用途：米昂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Déjà un Riichi… vite, je compte les tuiles sûres.',
        // 用途：米昂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hein, j’ai vraiment gagné ? J’en ai les mains chaudes.',
        // 用途：米昂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Désolé, je triais ma main sans regarder la défausse.',
        // 用途：米昂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'J’ai fini premier… je suis vraiment content.',
      },
    },
    research: {
      female: {
        // 用途：芙缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Waouh, que de combinaisons fascinantes ! On joue !',
        // 用途：芙缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'J’ai calculé l’attente idéale, Riichi ! Suspense !',
        // 用途：芙缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Regarde, ça valide ma nouvelle tactique !',
        // 用途：芙缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oh, ma tuile pile pour ton Chi ! Quel hasard !',
        // 用途：芙缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hein, déjà un Pon dessus ! Tu prépares quel Yaku ?',
        // 用途：芙缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Waouh, un Kan ! Quel nouveau Dora va sortir ?',
        // 用途：芙缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Waouh, un Kan ! La pioche Rinshan va marcher ?',
        // 用途：芙缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ! Cette règle à 3 est géniale !',
        // 用途：芙缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Je joue sûr et je devine ton attente !',
        // 用途：芙缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Génial ! Je dois noter ce schéma dans mon carnet !',
        // 用途：芙缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hein, tu attendais celle-là ?! Dis-moi ton secret !',
        // 用途：芙缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Expérience réussie ! Je dessine une grosse étoile !',
      },
      male: {
        // 用途：伊珞麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hmm, profitons de cette table pour tester ma théorie.',
        // 用途：伊珞麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'D’après la défausse, le Riichi est optimal ici.',
        // 用途：伊珞麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Attends, cette tuile optimise ma structure. Je prends.',
        // 用途：伊珞麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hmm, ma tuile comble juste le trou de ton Chi.',
        // 用途：伊珞麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Étrange… ta paire attendait ma tuile en Pon.',
        // 用途：伊珞麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan dessus ? Je recalcule la valeur des Dora.',
        // 用途：伊珞麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Un Kan volontaire… tu crois fort en ta main.',
        // 用途：伊珞麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Un autre Kita : ton score attendu grimpe net.',
        // 用途：伊珞麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi noté. Je vais déduire ton attente.',
        // 用途：伊珞麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hé, conforme en tout point à ma déduction.',
        // 用途：伊珞麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Curieux… pourquoi ton attente échappe-t-elle au modèle ?',
        // 用途：伊珞麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hmm, mes notes et calculs résistent à l’épreuve.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hé, le jeu comme le négoce, franc et direct ! En avant !',
        // 用途：赛琳麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'J’annonce la couleur, Riichi ! Rien à cacher !',
        // 用途：赛琳麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Belle pièce sur table, je la saisis au vol !',
        // 用途：赛琳麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ha, un Chi dessus ! Tu fais une sacrée affaire !',
        // 用途：赛琳麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Sitôt posée, prise en Pon ! Tu caches du lourd !',
        // 用途：赛琳麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Oh, un Kan direct ! Voilà qui sent le gros lot !',
        // 用途：赛琳麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hé, ton propre Kan ! Ce Dora pimente la table !',
        // 用途：赛琳麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Les Kita s’enchaînent ! Quelle belle marchandise !',
        // 用途：赛琳麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi franc jeu ! Je ne te cède rien si vite !',
        // 用途：赛琳麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, parfait ! Des points gagnés à la loyale !',
        // 用途：赛琳麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Eh bien, tu cachais bien ton jeu ! Joli coup !',
        // 用途：赛琳麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Plein succès ! C’est moi qui me suis le plus amusée !',
      },
      male: {
        // 用途：洛缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Je range ma balance aujourd’hui, place aux points.',
        // 用途：洛缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Cette main fait déjà son poids. Riichi, je vous attends.',
        // 用途：洛缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Si tu lâches une si belle pièce, je l’accepte volontiers.',
        // 用途：洛缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hé, ma tuile t’offre un Chi tout en douceur.',
        // 用途：洛缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Oh, un Pon au vol ! Tu avais déjà ton plan.',
        // 用途：洛缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan sur ma tuile… la balance penche plus lourd.',
        // 用途：洛缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hé, tu fais ton Kan. Tu vises une belle main.',
        // 用途：洛缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita posé… le compte des Dora grimpe.',
        // 用途：洛缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Tu déclares Riichi. Je vais bien peser mes tuiles.',
        // 用途：洛缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Merci bien, entre nous je la guettais depuis un moment.',
        // 用途：洛缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hé, j’ai mal jugé cette fois. Je paie sans rechigner.',
        // 用途：洛缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier sans hâte. Je vous offrirai le thé un jour.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Pff, je joue juste parce que j’avais un créneau ! Distribue !',
        // 用途：茜梨麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Je suis prête, Riichi ! Ne me jette pas n’importe quoi !',
        // 用途：茜梨麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Tu n’en veux pas ? Bon, je la prends par dépit !',
        // 用途：茜梨麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hé, je l’ai pas jetée exprès pour ton Chi !',
        // 用途：茜梨麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pff, tu me la piques en Pon ! Quel œil vif…',
        // 用途：茜梨麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Quoi, un Kan sur ma tuile ?! Tu le fais exprès !',
        // 用途：茜梨麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Pff, un Kan et alors ? Même pas peur du Dora !',
        // 用途：茜梨麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita… pourquoi tu as toute la chance !',
        // 用途：茜梨麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Hé, Riichi avant moi ?! Je ne te servirai jamais !',
        // 用途：茜梨麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Pff, logique que je gagne ! …Je ne suis pas ravie !',
        // 用途：茜梨麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'C’était pas fait exprès ! Mon doigt a juste glissé !',
        // 用途：茜梨麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Première, évidemment ! Revanche quand tu voudras !',
      },
      male: {
        // 用途：奥林麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Je n’ai pas oublié ma promesse de jouer. À vous.',
        // 用途：奥林麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'J’ai trouvé l’attente que je souhaitais. Riichi.',
        // 用途：奥林麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Merci pour cette tuile, c’est celle que j’espérais.',
        // 用途：奥林麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ma tuile t’a juste aidé à faire ton Chi.',
        // 用途：奥林麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tu attendais cette tuile ? Un Pon bien posé.',
        // 用途：奥林麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan sur ma défausse… je serai plus prudent.',
        // 用途：奥林麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Tu déclares ton propre Kan… la manche s’agite.',
        // 用途：奥林麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Que de Kita dans ta main… la chance te sourit.',
        // 用途：奥林麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Tu es en Riichi. Je vérifierai chaque tuile.',
        // 用途：奥林麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Heureusement que j’ai patienté. Cette manche est à moi.',
        // 用途：奥林麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'J’ai manqué d’attention, je règle tous les points.',
        // 用途：奥林麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partager une partie sereine vaut mieux que la victoire.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Les astres m’ont guidée ici ! Barrière, déploiement !',
        // 用途：妮娅麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Cercle interdit formé ! Au nom des astres, Riichi !',
        // 用途：妮娅麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Les étoiles m’avaient promis cette tuile ! Je la prends !',
        // 用途：妮娅麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ouh, ma tuile complète ton cercle avec un Chi !',
        // 用途：妮娅麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Quoi, un Pon dessus ?! Ma barrière a une brèche !',
        // 用途：妮娅麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan sur ma tuile ! La magie du Dora s’emballe !',
        // 用途：妮娅麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ouh ! Un Kan par ta seule force… quelle magie !',
        // 用途：妮娅麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Le sceau du Kita encore ?! Quelle aura de Dora !',
        // 用途：妮娅麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Tu incantes Riichi ! Ma barrière tiendra bon !',
        // 用途：妮娅麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Huhu, ainsi parle le destin… Hé, arrête de me flatter !',
        // 用途：妮娅麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ouaaah, ma barrière a cédé ! J’ai oublié le sort !',
        // 用途：妮娅麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Victoire de la mage astrale ! …Je ne rougis pas !',
      },
      male: {
        // 用途：赫曼麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'J’ai bien installé mon lapin en poche. On commence.',
        // 用途：赫曼麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Joli oiseau sur le 1 de bambou… Hum, je dis Riichi.',
        // 用途：赫曼麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Quel motif délicat sur cette tuile… je peux la prendre ?',
        // 用途：赫曼麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ma tuile te donne un Chi, ça anime bien la table.',
        // 用途：赫曼麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Un Pon sur ma tuile ? Je n’avais pas vu ta paire.',
        // 用途：赫曼麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ouh, un Kan direct ? Mon petit lapin en frissonne.',
        // 用途：赫曼麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Oh, quel Kan bien net… ça en impose vraiment.',
        // 用途：赫曼麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita, comme un joli ruban sur ta main.',
        // 用途：赫曼麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Je pose mes tuiles sûres tout doucement.',
        // 用途：赫曼麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'J’ai gagné ! Mon lapin de poche doit être tout joyeux.',
        // 用途：赫曼麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Aïe, mes grandes mains ont dérapé. Toutes mes excuses.',
        // 用途：赫曼麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier… j’en ai presque les larmes aux yeux.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Dring ! Je ne suis pas une enfant ! Je joue sérieux !',
        // 用途：蜜可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Sur la pointe des pieds, je vois tout ! Riichi !',
        // 用途：蜜可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'J’ai repéré cette pièce rare d’un coup d’œil, donne !',
        // 用途：蜜可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oh, chipée en Chi avant moi ! Tu as bon œil !',
        // 用途：蜜可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Oser un Pon sur ma tuile ! Dring, avertissement !',
        // 用途：蜜可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Quoi, un Kan dessus ?! Hors de question de céder !',
        // 用途：蜜可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ouah, un Kan et un Dora ! Les cours flambent !',
        // 用途：蜜可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ? Même ma clochette en est jalouse !',
        // 用途：蜜可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi avant moi ?! Tu ne m’auras pas si vite !',
        // 用途：蜜可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Rupture de stock ! Mieux qu’une rue pleine de clients !',
        // 用途：蜜可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Grrr ! Simple étourderie, interdiction de me ménager !',
        // 用途：蜜可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Première sans effort ! Faites sonner la clochette !',
      },
      male: {
        // 用途：克洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Chronomètre à zéro. Évaluons le rendement de la table.',
        // 用途：克洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Rajuste ses lunettes — le Riichi est optimal ici.',
        // 用途：克洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Cette tuile accroît mon efficacité. Je l’intègre.',
        // 用途：克洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Tu prends ma tuile en Chi… tu avances plus vite.',
        // 用途：克洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Un Pon sur ma tuile. Je réévalue ta main.',
        // 用途：克洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan direct : nouveau Dora, risque en hausse.',
        // 用途：克洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Un Kan en plus : la variance de la table grimpe.',
        // 用途：克洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Nouveau Kita. J’intègre ce bonus à mon calcul.',
        // 用途：克洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi déclaré. Je passe en défense à bas risque.',
        // 用途：克洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hmm, ce gain s’inscrit exactement dans mon modèle.',
        // 用途：克洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Risque faible avéré… je recalibre mon coefficient.',
        // 用途：克洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier au bilan. La précision ne déçoit jamais.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tu joues avec moi ? Personne ne part tôt !',
        // 用途：罗莎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Je surveille chacune de tes tuiles.',
        // 用途：罗莎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Tu n’en veux plus ? Elle est à moi, alors.',
        // 用途：罗莎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Tu prends ma tuile en Chi… prends-en soin.',
        // 用途：罗莎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Un Pon sur ma tuile… un signe du destin ?',
        // 用途：罗莎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Tu prends ma tuile en Kan, sans la rendre ?',
        // 用途：罗莎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Quatre gardées en secret… quelle fidélité.',
        // 用途：罗莎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ? Je note tous tes gestes.',
        // 用途：罗莎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Chuchote-moi la tuile attendue…',
        // 用途：罗莎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gagné ! Elles viennent à moi, comme toi.',
        // 用途：罗莎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'C’était celle-là ? Tiens, rien que pour toi.',
        // 用途：罗莎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Première ! Ne pars pas, encore une partie ?',
      },
      male: {
        // 用途：卢西麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Prenez place. Je gagnerai loyalement.',
        // 用途：卢西麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Faites à votre guise, c’est égal.',
        // 用途：卢西麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Je la prends. Merci de me l’avoir gardée.',
        // 用途：卢西麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Beau Chi. Je comptais bien vous l’offrir.',
        // 用途：卢西麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Joli Pon. Je devine déjà le reste du jeu.',
        // 用途：卢西麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan ? Quelle audace. Merci pour le Dora.',
        // 用途：卢西麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Un Kan si franc… j’hésite presque à compter.',
        // 用途：卢西麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Un autre Kita. Votre sourire en dit long.',
        // 用途：卢西麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Je sais justement quoi éviter.',
        // 用途：卢西麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gagné. Je l’attendais depuis trois tours.',
        // 用途：卢西麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ma tuile… quel jeu d’acteur, je m’incline.',
        // 用途：卢西麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier par chance… si vous voulez y croire.',
      },
    },
    house: {
      female: {
        // 用途：琪珂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Me voilà ! Le perdant porte mes clés !',
        // 用途：琪珂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi ! Devine laquelle ? Je dis rien !',
        // 用途：琪珂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Héhé, à moi ! Trop tard pour regretter !',
        // 用途：琪珂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hé, un Chi sur moi ! Gare à l’indigestion !',
        // 用途：琪珂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Un Pon ? C’était fait exprès… pas du tout !',
        // 用途：琪珂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan sur moi ?! Je note ça sur ma liste !',
        // 用途：琪珂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Quatre cachées en douce ? Tu me bats !',
        // 用途：琪珂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ! Tu les achètes en gros ?',
        // 用途：琪珂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ? Je vais filer sous ton nez !',
        // 用途：琪珂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gagné ! Porte mal close, tes points à moi !',
        // 用途：琪珂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hein, piégée moi ?! Tu faisais semblant !',
        // 用途：琪珂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Première ! Ce soir, je garde vos clés !',
      },
      male: {
        // 用途：诺恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Je joue. Mais pas un mot de déco à table.',
        // 用途：诺恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Main normale, pas comme ce salon.',
        // 用途：诺恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Je prends. Enfin un truc utile qu’on passe.',
        // 用途：诺恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Un Chi sans même hésiter ? Bon, soit.',
        // 用途：诺恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Un Pon si facile… je sers d’entrepôt, là ?',
        // 用途：诺恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan ? C’est casser un mur porteur, ça.',
        // 用途：诺恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Quatre pareilles… plus net qu’un vrai salon.',
        // 用途：诺恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Encore un Kita ? Le Nord va finir désert.',
        // 用途：诺恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi. Bien, je range les tuiles risquées.',
        // 用途：诺恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gagné. Solide, clair, rien à redire.',
        // 用途：诺恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Perdu sur Ron… oublie cette tuile, merci.',
        // 用途：诺恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Premier ? Enfin un truc sensé aujourd’hui.',
      },
    },
    robot: {
      female: {
        // 用途：穗序麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unité Sui en place. Protocole Mahjong chargé.',
        // 用途：穗序麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi transmis. Efficacité d’attente en zone optimale.',
        // 用途：穗序麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Cible d’appel valide détectée. Tuile ajoutée à la main.',
        // 用途：穗序麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Chi détecté sur défausse. Registre mis à jour.',
        // 用途：穗序麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Défausse prise en Pon. Indice de menace relevé.',
        // 用途：穗序麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Alerte : Kan sur défausse. Nouveau Dora chargé.',
        // 用途：穗序麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan adverse détecté. Dora actualisé ; risque accru.',
        // 用途：穗序麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita adverse enregistré. Valeur estimée en hausse.',
        // 用途：穗序麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi adverse reçu. Mode défausse sûre activé.',
        // 用途：穗序麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Victoire validée. Module affectif : satisfaction enregistrée.',
        // 用途：穗序麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Perte sur Ron archivée. Recalibrage du poids défensif.',
        // 用途：穗序麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partie terminée. Sui classée 1re. Données archivées.',
      },
      male: {
        // 用途：衡尺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unité Heng en ligne. Paramètres de table vérifiés.',
        // 用途：衡尺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai confirmé. Exécution Riichi ; mise de 1 000 pts.',
        // 用途：衡尺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Défausse conforme au modèle. Réorganisation exécutée.',
        // 用途：衡尺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Événement Chi confirmé. Avancée adverse réévaluée.',
        // 用途：衡尺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon confirmé. Ordre altéré ; vigilance accrue.',
        // 用途：衡尺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan ouvert détecté. Contrôle Dora ; mode défense.',
        // 用途：衡尺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan adverse relevé. Risque Rinshan et Dora noté.',
        // 用途：衡尺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita confirmé. Plafond de score adverse recalibré.',
        // 用途：衡尺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi adverse confirmé. Filtre anti-risque actif.',
        // 用途：衡尺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Victoire vérifiée. Diagnostic interne : satisfait.',
        // 用途：衡尺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Événement Ron détecté. Correction du modèle de sécurité.',
        // 用途：衡尺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Bilan final achevé. Heng en 1re place. Objectif atteint.',
      },
    },
  },
};
