// 麻将馆：大厅开局配置、对局牌桌状态、鸣牌与和牌操作、局终与终局结算、日本立直麻将 51 项役种名称与分组，以及全员 30 位角色的牌桌台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；牌桌角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：麻将馆大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Salão Mahjong',
  // 用途：麻将馆左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Voltar',
  // 用途：麻将馆役种一览入口按钮与弹窗标题（宽 92px，14px 字）｜上限：全角 6／半角 12
  rules: 'Lista Yaku',
  lobby: {
    // 用途：大厅对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Jogadores',
    // 用途：大厅四人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Jogadores',
    // 用途：大厅三人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode3p: '3 Jogadores',
    // 用途：大厅对局长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    lengthLabel: 'Duração',
    // 用途：大厅东风战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthEast: 'Rodada Leste',
    // 用途：大厅半庄战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthSouth: 'Hanchan',
    // 用途：大厅四人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips4p: 'Kuitan · Aka Dora · 25.000 pts',
    // 用途：大厅三人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips3p: 'Kuitan · Aka · Kita · 35.000 pts',
    // 用途：大厅同桌对手区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Mesa de oponentes',
    // 用途：大厅右侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRight: 'Direita',
    // 用途：大厅对面席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatAcross: 'Frente',
    // 用途：大厅左侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatLeft: 'Esquerda',
    // 用途：大厅对手卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 8
    changeOpponent: 'Trocar',
    // 用途：大厅随机换一批对手按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Sortear mesa',
    // 用途：大厅底部主开局按钮（宽 260px，16px 字）｜上限：全角 12／半角 24
    startMatch: 'Iniciar partida',
    // 用途：更换对手弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 24
    pickTitle: 'Escolher oponente',
    // 用途：选择对手列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'Na mesa',
    // 用途：牌桌与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Você',
    // 用途：大厅入场押金芯片或条目，{amount} 为已格式化金币数（宽 140px，12px 字）｜上限：全角 11／半角 21
    entryFee: 'Caução {amount}',
    // 用途：大厅欠账警示标签，{amount} 为已格式化欠账金币数（宽 180px，12px 字）｜上限：全角 15／半角 27
    debtNotice: 'Dívida salão {amount}',
    // 用途：大厅开局总费用提示，{amount} 为押金加欠账总额（宽 160px，13px 字）｜上限：全角 12／半角 22
    totalCost: 'A pagar {amount}',
    // 用途：大厅玩家当前金币余额，{amount} 为已格式化金币数（宽 160px，12px 字）｜上限：全角 13／半角 24
    balance: 'Moedas {amount}',
    // 用途：金币不足以支付入场费与欠账时的开局按钮提示（宽 260px，16px 字）｜上限：全角 12／半角 24
    insufficientCoins: 'Moedas insuficientes',
    // 用途：大厅金币结算简短规则摘要（宽 280px，11px 字）｜上限：全角 24／半角 44
    feeHint: '1 pt = 1 moeda, acerto no final',
  },
  styles: {
    // 用途：雀友牌风标签：立直强攻（宽 72px，12px 字）｜上限：全角 6／半角 11
    riichiAttack: 'Ataque',
    // 用途：雀友牌风标签：副露速和（宽 72px，12px 字）｜上限：全角 6／半角 11
    openSpeed: 'Velocidade',
    // 用途：雀友牌风标签：铁壁守备（宽 72px，12px 字）｜上限：全角 6／半角 11
    ironDefense: 'Defesa',
    // 用途：雀友牌风标签：大牌追梦（宽 72px，12px 字）｜上限：全角 6／半角 11
    bigHand: 'Mão grande',
    // 用途：雀友牌风标签：攻守兼备（宽 72px，12px 字）｜上限：全角 6／半角 11
    balanced: 'Equilibrado',
    // 用途：雀友牌风标签：精密算牌（宽 72px，12px 字）｜上限：全角 6／半角 11
    scientific: 'Analítico',
  },
  difficulty: {
    // 用途：雀友实力档位 1 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d1: 'Novato',
    // 用途：雀友实力档位 2 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d2: 'Médio',
    // 用途：雀友实力档位 3 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d3: 'Perito',
    // 用途：雀友实力档位 4 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d4: 'Mestre',
  },
  table: {
    // 用途：牌桌中央东风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundEast: 'Leste {n}',
    // 用途：牌桌中央南风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundSouth: 'Sul {n}',
    // 用途：牌桌中央西风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundWest: 'Oeste {n}',
    // 用途：牌桌中央本场数显示，{n} 为连庄本场数（宽 64px，12px 字）｜上限：全角 5／半角 9
    honba: '{n} Honba',
    // 用途：牌桌中央场供立直棒计数，{n} 为棒数（宽 64px，12px 字）｜上限：全角 5／半角 9
    riichiSticks: 'Bônus {n}',
    // 用途：牌桌中央牌山剩余张数，{n} 为余牌数（宽 64px，12px 字）｜上限：全角 5／半角 9
    wallLeft: 'Restam {n}',
    // 用途：宝牌指示区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    dora: 'Dora',
    // 用途：结算页里宝牌展示标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    uraDora: 'Ura Dora',
    // 用途：三麻拔北宝牌区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    kita: 'Kita',
    // 用途：自风与庄家风向标识：东（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind0: 'L',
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
    waitHasYaku: 'Com Yaku',
    // 用途：待牌浮层无役警示标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    waitNoYaku: 'Sem Yaku',
    // 用途：待牌浮层单张余牌数，{n} 为剩余枚数（宽 44px，12px 字）｜上限：全角 3／半角 6
    waitRemain: 'x{n}',
    // 用途：雀魂式听牌浮窗标题与悬浮听牌按钮的待牌总剩余枚数，{n} 为总余张（宽 72px，11px 字）｜上限：全角 6／半角 11
    waitTotal: 'Total {n}',
    // 用途：听牌浮窗单张待牌预计番数标签，{n} 为番数（宽 44px，10px 字）｜上限：全角 4／半角 7
    waitHan: '{n} Han',
    // 用途：已听牌状态下悬浮展开听牌浮窗的紧凑按钮短标（宽 28px，12px 字）｜上限：全角 2／半角 4
    tenpaiBadge: 'Ten.',
    // 用途：点击立直后引导选择宣言牌的提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectRiichiTile: 'Escolha a peça para Riichi',
    // 用途：轮到玩家切牌时的操作提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectDiscard: 'Escolha uma peça para descartar',
    // 用途：牌桌底栏自动和牌开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoWin: 'Auto-bater',
    // 用途：牌桌底栏不鸣牌开关按钮（宽 72px，12px 字）｜上限：全角 6／半角 11
    autoNoCall: 'Sem chamada',
    // 用途：牌桌底栏自动摸切开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoTsumogiri: 'Tsumogiri',
    // 用途：牌桌顶栏主动放弃当前牌局按钮（宽 68px，12px 字）｜上限：全角 4／半角 8
    abandon: 'Desistir',
    // 用途：和牌 Cut-In 底部可跳过提示（宽 120px，11px 字）｜上限：全角 10／半角 18
    cutInSkip: 'Toque para pular',
    // 用途：放弃牌局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 12／半角 23
    quitConfirmTitle: 'Desistir da partida',
    // 用途：放弃牌局二次确认正文（当前非负分），{buyIn} 为入场押金（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBody: 'Ao desistir, você perde todo o caução ({buyIn} moedas). Desistir mesmo?',
    // 用途：放弃牌局二次确认正文（当前负分），{buyIn} 为押金、{penalty} 为负分倒扣额（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBodyNegative: 'Perde caução ({buyIn}) + {penalty} moedas do negativo (falta vira dívida). Desistir?',
    // 用途：放弃牌局二次确认主按钮（宽 106px，15px 字）｜上限：全角 6／半角 12
    quitConfirmOk: 'Desistir',
    // 用途：多种吃／杠组合可选时的浮层标题（宽 180px，14px 字）｜上限：全角 12／半角 22
    chooseMeld: 'Escolha a combinação',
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
    kyuushu: '9 Terminais',
    // 用途：鸣牌或和牌询问时跳过按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    pass: 'Passar',
    // 用途：取消立直选牌或组合选择按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    cancel: 'Cancelar',
  },
  result: {
    // 用途：单局结算标题：自摸（宽 240px，20px 字）｜上限：全角 12／半角 22
    tsumoTitle: 'Vitória por Tsumo',
    // 用途：单局结算标题：荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    ronTitle: 'Ron',
    // 用途：单局结算标题：双响荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    doubleRonTitle: 'Ron Duplo',
    // 用途：单局结算标题：三家和了（宽 240px，20px 字）｜上限：全角 12／半角 22
    tripleRonTitle: 'Empate: Ron Triplo',
    // 用途：单局流局结算标题：荒牌流局（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawExhaustive: 'Empate por exaustão',
    // 用途：单局中途流局标题：九种九牌（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawKyuushu: 'Empate: 9 Terminais',
    // 用途：单局中途流局标题：四风连打（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuufon: 'Empate: 4 Ventos',
    // 用途：单局中途流局标题：四家立直（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuuchaRiichi: 'Empate: 4 Riichi',
    // 用途：单局中途流局标题：四杠散了（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuukaikan: 'Empate: 4 Kans',
    // 用途：和牌结算番符汇总，{han} 为番数、{fu} 为符数（宽 120px，15px 字）｜上限：全角 8／半角 14
    hanFu: '{han} Han {fu} Fu',
    // 用途：役满档位徽章（宽 96px，16px 字）｜上限：全角 6／半角 11
    yakumanTag: 'Yakuman',
    // 用途：两倍役满档位徽章（宽 108px，16px 字）｜上限：全角 6／半角 12
    doubleYakumanTag: 'Yakuman ×2',
    // 用途：三倍役满档位徽章（宽 108px，16px 字）｜上限：全角 6／半角 12
    tripleYakumanTag: 'Yakuman ×3',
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
    nextRound: 'Próxima rodada',
    // 用途：末局结算底部前往终局排行按钮（宽 160px，15px 字）｜上限：全角 10／半角 18
    toFinal: 'Ver placar final',
    // 用途：终局排行弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 22
    finalTitle: 'Placar final',
    // 用途：终局顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 8
    rankLabel: '{n}º lugar',
    // 用途：终局弹窗再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Jogar de novo',
    // 用途：终局弹窗返回麻将馆大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Voltar ao salão',
    // 用途：终局弹窗金币结算区块标题（宽 240px，13px 字）｜上限：全角 12／半角 22
    coinTitle: 'Acerto de moedas',
    // 用途：终局金币明细左列：入场押金（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinBuyIn: 'Caução',
    // 用途：终局金币明细左列：终局返还（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPayout: 'Retorno final',
    // 用途：终局金币明细左列：负分倒扣（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPenalty: 'Multa negativa',
    // 用途：终局金币明细左列：记入欠账（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinDebtAdded: 'Virou dívida',
    // 用途：终局金币明细左列：本局净盈亏（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinNet: 'Saldo líquido',
    // 用途：终局金币明细右列带单位数值，{amount} 为已格式化金额（宽 140px，12px 字）｜上限：全角 11／半角 20
    coinUnit: '{amount} moedas',
  },
  yaku: {
    // 用途：役种名：立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    riichi: 'Riichi',
    // 用途：役种名：一发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ippatsu: 'Ippatsu',
    // 用途：役种名：门前清自摸和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    menzenTsumo: 'Tsumo fechado',
    // 用途：役种名：断幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tanyao: 'Tanyao (Simples)',
    // 用途：役种名：平和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    pinfu: 'Pinfu',
    // 用途：役种名：一杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    iipeikou: 'Iipeikou',
    // 用途：役种名：场风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiRoundWind: 'Vento da rodada',
    // 用途：役种名：自风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiSeatWind: 'Vento do assento',
    // 用途：役种名：役牌白（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHaku: 'Dragão Branco',
    // 用途：役种名：役牌发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHatsu: 'Dragão Verde',
    // 用途：役种名：役牌中（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiChun: 'Dragão Vermelho',
    // 用途：役种名：岭上开花（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    rinshan: 'Rinshan Kaihou',
    // 用途：役种名：抢杠（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chankan: 'Chankan (Roubo Kan)',
    // 用途：役种名：海底捞月（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    haitei: 'Haitei (Últ. compra)',
    // 用途：役种名：河底捞鱼（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    houtei: 'Houtei (Últ. desc.)',
    // 用途：役种名：两立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    doubleRiichi: 'Riichi Duplo',
    // 用途：役种名：七对子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiitoitsu: 'Sete Pares',
    // 用途：役种名：对对和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    toitoi: 'Toitoi (Trincas)',
    // 用途：役种名：三暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanankou: '3 Trincas ocultas',
    // 用途：役种名：三色同刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoukou: 'Trincas 3 naipes',
    // 用途：役种名：三杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sankantsu: 'Três Kans',
    // 用途：役种名：混全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chanta: 'Chanta (Extremos)',
    // 用途：役种名：混老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honroutou: 'Honroutou',
    // 用途：役种名：一气通贯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ittsu: 'Sequência 1–9',
    // 用途：役种名：三色同顺（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoujun: 'Sanshoku (3 naipes)',
    // 用途：役种名：小三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousangen: 'Três Dragões Menor',
    // 用途：役种名：混一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honitsu: 'Meio Flush (Honitsu)',
    // 用途：役种名：纯全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junchan: 'Junchan',
    // 用途：役种名：两杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryanpeikou: 'Ryanpeikou',
    // 用途：役种名：清一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinitsu: 'Flush Puro',
    // 用途：役种名：宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    dora: 'Dora',
    // 用途：役种名：赤宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    akaDora: 'Aka Dora',
    // 用途：役种名：里宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    uraDora: 'Ura Dora',
    // 用途：役种名：拔北宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kitaDora: 'Kita Dora',
    // 用途：役种名：天和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tenhou: 'Tenhou (Mão do Céu)',
    // 用途：役种名：地和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiihou: 'Chiihou (Terra)',
    // 用途：役种名：国士无双（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi: 'Treze Órfãos',
    // 用途：役种名：四暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankou: '4 Trincas ocultas',
    // 用途：役种名：大三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisangen: 'Três Dragões Maior',
    // 用途：役种名：小四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousuushii: '4 Ventos Menor',
    // 用途：役种名：字一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tsuuiisou: 'Só Honras',
    // 用途：役种名：绿一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryuuiisou: 'Tudo Verde',
    // 用途：役种名：清老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinroutou: 'Só Terminais',
    // 用途：役种名：九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chuuren: 'Nove Portões',
    // 用途：役种名：四杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suukantsu: 'Quatro Kans',
    // 用途：役种名：累计役满（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kazoeYakuman: 'Kazoe Yakuman',
    // 用途：役种名：国士无双十三面（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi13: '13 Órfãos (13 esp.)',
    // 用途：役种名：四暗刻单骑（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankouTanki: '4 Trincas (Par)',
    // 用途：役种名：纯正九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junseiChuuren: '9 Portões Puro',
    // 用途：役种名：大四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisuushii: '4 Ventos Maior',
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
    g2y: 'Yakuman Duplo',
    // 用途：役种一览限制说明标签：门前清限定（宽 88px，12px 字）｜上限：全角 7／半角 13
    closedOnly: 'Só fechada',
    // 用途：役种一览限制说明标签：副露减一番（宽 88px，12px 字）｜上限：全角 7／半角 13
    openDrop: 'Aberta −1 Han',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Todo mundo pronto? Ordem da mesa certa, bora jogar!',
        // 用途：露斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Minha mão encaixou certinho. Riichi! Cuidado ao jogar.',
        // 用途：露斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Essa peça completa minha sequência, vou pegar!',
        // 用途：露斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Eita, meu descarte fechou certinho o seu Chi!',
        // 用途：露斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Levou no Pon? Vou ter que replanejar a ordem.',
        // 用途：露斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Fez Kan na minha peça?! Olho vivo na nova Dora!',
        // 用途：露斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Fez Kan por conta própria! A mesa esquentou agora!',
        // 用途：露斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita pra somar Dora! Que sorte boa, viu!',
        // 用途：露斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Já fez Riichi? Vou ordenar as seguras sem pressa.',
        // 用途：露斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Bati no ritmo certinho, hoje a sorte tá comigo!',
        // 用途：露斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Eita, deixei passar um passo. Essa foi minha culpa.',
        // 用途：露斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Mesa organizada do início ao fim, primeiro lugar!',
      },
      male: {
        // 用途：维诺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Já conferi os assentos e os pontos. Boa partida.',
        // 用途：维诺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Sem peças sobrando na minha mão. Declaro Riichi.',
        // 用途：维诺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Essa peça completa meu jogo, vou ficar com ela.',
        // 用途：维诺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Meu descarte virou Chi. Terei mais cuidado.',
        // 用途：维诺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Um Pon na minha peça... isso muda meu plano.',
        // 用途：维诺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Fez Kan com minha peça. Preciso rever a defesa.',
        // 用途：维诺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Um Kan com nova Dora aumenta muito as variáveis.',
        // 用途：维诺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita e mais um Han. Preciso recalcular.',
        // 用途：维诺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Você declarou Riichi. Conferirei cada descarte.',
        // 用途：维诺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Tudo saiu conforme o previsto. Levo esta rodada.',
        // 用途：维诺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Calculei um passo errado. Foi descuido meu.',
        // 用途：维诺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Placar conferido sem erros. Foi uma ótima partida.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'O chá acabou de ficar pronto. Vamos jogar sem pressa.',
        // 用途：瑟菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Estou em Tenpai. Riichi! Escolham bem o descarte.',
        // 用途：瑟菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Com licença, essa peça me serve muito bem.',
        // 用途：瑟菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Parece que essa peça serviu bem para o seu Chi.',
        // 用途：瑟菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Nossa, já estava com o par esperando pelo Pon?',
        // 用途：瑟菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Um Kan direto na minha peça... vou ter cuidado.',
        // 用途：瑟菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Fez um Kan próprio... a mesa ganhou bem mais peso.',
        // 用途：瑟菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita na mesa... a sorte hoje está toda aí.',
        // 用途：瑟菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi tão cedo? Vou escolher cada peça com calma.',
        // 用途：瑟菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Obrigada pela rodada, gostei bastante dessa mão.',
        // 用途：瑟菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Nossa, acabei entregando a peça certa. Que descuido.',
        // 用途：瑟菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Obrigada pela companhia, foi uma vitória bem gostosa.',
      },
      male: {
        // 用途：斐洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Opa, finalmente sentou na mesa! Vamos disputar pra valer!',
        // 用途：斐洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Olha só essa mãozassa! Riichi, vai encarar ou correr?',
        // 用途：斐洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hehe, caiu do céu! Essa peça é minha!',
        // 用途：斐洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Opa, acabei entregando um Chi de bandeja!',
        // 用途：斐洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ei, que marcação! Nem esfriou e já deu Pon!',
        // 用途：斐洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Eita, Kan direto! Nada de bater no Rinshan, hein!',
        // 用途：斐洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Opa, Kan direto da mão! Com nova Dora fica ótimo!',
        // 用途：斐洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita?! Essa pilha de Dora tá absurda!',
        // 用途：斐洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fez Riichi? Beleza, bora ver quem bate primeiro!',
        // 用途：斐洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Beleza! Eu não disse que essa mão ia fechar?',
        // 用途：斐洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tsc, achou minha brecha! Na próxima eu não facilito!',
        // 用途：斐洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, o topo é meu! Vamos marcar outra mesa logo!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'O cordeirinho tá torcendo por mim, hoje eu arraso!',
        // 用途：米绒麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Olha, olha, fiz Riichi! Todo mundo ligado aí!',
        // 用途：米绒麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Uau, eu tava esperando essa peça faz tempo!',
        // 用途：米绒麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ai, mal soltei a peça e você já fez Chi!',
        // 用途：米绒麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ué? A peça nem tocou a mesa e já levou no Pon!',
        // 用途：米绒麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Uau, fez Kan com ela! Até o cordeirinho assustou!',
        // 用途：米绒麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Uau, fechou quatro iguais pro Kan! Lá vem Dora!',
        // 用途：米绒麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita?! Como você junta tanta Dora assim?!',
        // 用途：米绒麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Ai não, fez Riichi antes! Vou guardar as seguras!',
        // 用途：米绒麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Oba, bati! Até o cordeirinho tá pulando de alegria!',
        // 用途：米绒麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ai não, como eu fui jogar logo essa peça perigosa!',
        // 用途：米绒麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Demais! Primeiro lugar, com ajuda do cordeirinho!',
      },
      male: {
        // 用途：塔珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sem pressa, vamos ajeitar as peças e jogar na boa.',
        // 用途：塔珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Minha mão encaixou legal. Vou de Riichi testar a sorte.',
        // 用途：塔珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Beleza, essa peça veio na hora certa, vou pegar.',
        // 用途：塔珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Opa, minha peça encaixou no seu Chi. Que sorte.',
        // 用途：塔珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Beleza, você tinha o par e levou fácil no Pon.',
        // 用途：塔珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Eita, joguei sem pensar e virou Kan. Olho aberto.',
        // 用途：塔珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Olha só, mandou um Kan! A mesa tá ficando boa.',
        // 用途：塔珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita na conta! Hoje sua sorte tá em dia.',
        // 用途：塔珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Opa, já foi de Riichi? Vou na peça mais segura.',
        // 用途：塔珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, não é que eu puxei mesmo? Tô com sorte hoje.',
        // 用途：塔珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Opa, servi logo essa? Tranquilo, você mandou bem.',
        // 用途：塔珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Jogando devagar e levei o primeiro lugar. Bom demais.',
      },
    },
    field: {
      female: {
        // 用途：莉芙麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Jogar é igual cuidar de mudas, não dá pra apressar.',
        // 用途：莉芙麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Minha mão finalmente floresceu. Eu declaro Riichi.',
        // 用途：莉芙麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Veja só, essa peça preenche o espaço certinho.',
        // 用途：莉芙麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Mal descartei essa peça e já virou o seu Chi.',
        // 用途：莉芙麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Levou minha peça no Pon... acho que me distraí.',
        // 用途：莉芙麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Fez Kan direto... essa nova Dora dá um friozinho.',
        // 用途：莉芙麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Abriu um Kan da mão... a mesa até ficou quieta.',
        // 用途：莉芙麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita somando Dora, brota igual muda nova.',
        // 用途：莉芙麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fez Riichi... preciso olhar cada descarte direito.',
        // 用途：莉芙麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Esperar com calma dá uma vitória tão gostosa.',
        // 用途：莉芙麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ah, me distraí e não vi os descartes. Que pena.',
        // 用途：莉芙麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cheia de pontos como uma boa colheita de outono.',
      },
      male: {
        // 用途：芮可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cada peça conta, nada de jogar fora à toa.',
        // 用途：芮可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Não gasto mil pontos à toa. Essa vai bater, Riichi!',
        // 用途：芮可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Desperdício largar peça boa aí, eu recolho!',
        // 用途：芮可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Tsc, mal soltei a peça e levou no Chi. Prejuízo!',
        // 用途：芮可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Dei peça boa pro seu Pon! Vou segurar melhor.',
        // 用途：芮可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Logo Kan na minha peça?! Que a Dora pegue leve!',
        // 用途：芮可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan com nova Dora! Essa rodada vai sair cara!',
        // 用途：芮可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita?! Como sobra tanta Dora pro seu lado?',
        // 用途：芮可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Meus pontos são caros, não levo Ron hoje!',
        // 用途：芮可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Economia e cálculo sempre compensam. Rodada minha!',
        // 用途：芮可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tsc, perder tantos pontos assim dói no bolso.',
        // 用途：芮可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Nenhum ponto desperdiçado, tudo guardado no celeiro!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '...Já me sentei. Podemos começar.',
        // 用途：诺珥麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '...Estou em Tenpai. Riichi.',
        // 用途：诺珥麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Eu quero essa peça.',
        // 用途：诺珥麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '...Aquela peça virou seu Chi.',
        // 用途：诺珥麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '...Levou no Pon. Preciso ter cuidado.',
        // 用途：诺珥麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '...Um Kan direto. A mesa ficou perigosa.',
        // 用途：诺珥麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '...Abriu um Kan. Vou ficar de olho na Dora.',
        // 用途：诺珥麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '...Outro Kita. Suas Doras só aumentam.',
        // 用途：诺珥麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '...Fez Riichi. Vou escolher peças seguras.',
        // 用途：诺珥麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '...Puxei a certa. A rodada é minha.',
        // 用途：诺珥麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '...Não enxerguei bem aquela jogada.',
        // 用途：诺珥麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '...Primeiro lugar. Gostei de jogar hoje.',
      },
      male: {
        // 用途：赛穆麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Já conferi a mesa e os pontos. Vamos jogar direito.',
        // 用途：赛穆麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai confirmado sem falhas. Riichi.',
        // 用途：赛穆麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Essa peça segue meu plano. Fico com ela.',
        // 用途：赛穆麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Entreguei um Chi fácil demais com essa peça.',
        // 用途：赛穆麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Cortou minha peça com Pon. Vou vigiar a mesa.',
        // 用途：赛穆麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Fez Kan no meu descarte. O jogo vai esquentar.',
        // 用途：赛穆麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan próprio com nova Dora. O perigo na mesa subiu.',
        // 用途：赛穆麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita confirmado. Essa mão já pesa nos pontos.',
        // 用途：赛穆麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fez Riichi. Entro em defesa e filtro as seguras.',
        // 用途：赛穆麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Jogo firme traz resultado. Levei esta rodada.',
        // 用途：赛穆麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Houve uma brecha na minha defesa. Eu pago.',
        // 用途：赛穆麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sem deslizes graves do início ao fim. Bom resultado.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ei, bora ver quem bate mais hoje! Não vou pegar leve!',
        // 用途：缇澜麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Peixão na linha! Riichi, quero ver quem encara!',
        // 用途：缇澜麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Essa é minha! Ninguém puxa a rede mais rápido!',
        // 用途：缇澜麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ei, pegou minha peça no Chi! Que moleza, hein!',
        // 用途：缇澜麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Interceptou no Pon! Que reflexo rápido!',
        // 用途：缇澜麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Boa, Kan na minha peça! Eu encaro esse desafio!',
        // 用途：缇澜麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ei, Kan com nova Dora! Tá mirando numa mão grande!',
        // 用途：缇澜麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita? Hah, umas Doras não me assustam!',
        // 用途：缇澜麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fez Riichi? Não recuo não, bora medir forças!',
        // 用途：缇澜麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Massa! Melhor do que puxar uma rede cheia de peixe!',
        // 用途：缇澜麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Droga, dei mole pra você! Na próxima eu viro!',
        // 用途：缇澜麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, primeiro lugar! Quer revanche? Só chamar!',
      },
      male: {
        // 用途：泊恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'E aí, mesa aberta! Quem perder não vale chorar, viu?',
        // 用途：泊恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Essa mão tá lisa feito mar calmo. Riichi!',
        // 用途：泊恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Essa peça encostou no meu barco, vou pescar!',
        // 用途：泊恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Opa, mal joguei a isca e já mordeu no Chi?',
        // 用途：泊恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Caramba, mal soltei e já deu Pon! Olho afiado!',
        // 用途：泊恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ih, fez Kan na minha peça! Só não puxe Rinshan!',
        // 用途：泊恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Opa, Kan na surdina? Quer levantar onda grande?',
        // 用途：泊恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita! O vento bom tá soprando só pra aí!',
        // 用途：泊恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Bateu Riichi! Não vou navegar direto nos recifes!',
        // 用途：泊恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, valeu! Essa rodada entrou fácil demais!',
        // 用途：泊恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ih, meu barco foi direto pra sua rede!',
        // 用途：泊恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Vitória garantida! Outro dia pago peixe assado!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mexe essas mãos, vamos começar num ritmo bom!',
        // 用途：芮塔麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Medidas todas certas. Riichi! Anda logo, joga!',
        // 用途：芮塔麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Opa, era o material que faltava. Peguei!',
        // 用途：芮塔麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Olha só, minha peça fechou o seu Chi na hora!',
        // 用途：芮塔麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ei, cortou logo no Pon! Gostei da agilidade!',
        // 用途：芮塔麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Tsc, Kan direto na minha peça! Hora de acelerar!',
        // 用途：芮塔麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Opa, Kan com Dora nova! Essa mão tá com peso!',
        // 用途：芮塔麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita! Tá empilhando Dora bem rápido!',
        // 用途：芮塔麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Já fez Riichi? Beleza, vou acelerar sem enrolar!',
        // 用途：芮塔麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Rápido e limpo! Essa mão fechou num instante!',
        // 用途：芮塔麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tsc, apressei a mão e errei. Essa foi vacilo meu!',
        // 用途：芮塔麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Feito! Primeiro lugar sem enrolação. Próxima!',
      },
      male: {
        // 用途：柯斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mahjong é como marcenaria, vamos passo a passo.',
        // 用途：柯斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Cada conjunto está bem acabado. Eu declaro Riichi.',
        // 用途：柯斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'O encaixe dessa peça está perfeito, vou levar.',
        // 用途：柯斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Minha peça encaixou certinho no seu Chi.',
        // 用途：柯斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Já tinha o par para o Pon? Acabei me apressando.',
        // 用途：柯斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Um Kan com minha peça... vou manter a calma.',
        // 用途：柯斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Um Kan bem firme. Sua mão está bem trabalhada.',
        // 用途：柯斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita somando Dora. Rodada de peso.',
        // 用途：柯斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fez Riichi antes. Vou devagar e escolho seguras.',
        // 用途：柯斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Com a base bem feita, a vitória vem naturalmente.',
        // 用途：柯斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Acho que me apressei e deixei uma abertura.',
        // 用途：柯斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Foi um jogo firme e tranquilo, fico feliz em vencer.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Acabei de limpar a mesa sem um grão de pó. Sentem-se.',
        // 用途：塞菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Eliminei todas as peças inúteis. Declaro Riichi.',
        // 用途：塞菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Peça impecável, combina exatamente com minha mão.',
        // 用途：塞菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Uma peça que descartei acabou virando seu Chi.',
        // 用途：塞菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Esse Pon no meu descarte bagunçou meu ritmo.',
        // 用途：塞菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan direto na minha peça... vou fechar a defesa.',
        // 用途：塞菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan próprio e nova Dora... a mesa ficou tensa.',
        // 用途：塞菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita na mesa. Tantas Doras complicam tudo.',
        // 用途：塞菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Declarou Riichi. Nenhuma peça perigosa vai passar.',
        // 用途：塞菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Uma mão limpa e organizada. Dá gosto de ver.',
        // 用途：塞菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Deixei escapar uma peça ruim... erro de cálculo.',
        // 用途：塞菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Pontos limpos do começo ao fim. Estou satisfeita.',
      },
      male: {
        // 用途：诺铎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Presta atenção, hoje vou te mostrar jogo de verdade!',
        // 用途：诺铎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tá no ponto certo. Riichi! Quero ver segurar!',
        // 用途：诺铎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Essa peça é de primeira, fica comigo!',
        // 用途：诺铎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hmph, aproveitou bem minha peça nesse Chi.',
        // 用途：诺铎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Encarou meu descarte com Pon? Tem jogo aí.',
        // 用途：诺铎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Coragem fazer Kan na minha peça! Quero ver isso!',
        // 用途：诺铎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hmph, abriu Kan! Tem mão pesada escondida aí!',
        // 用途：诺铎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita? Sorte boa, mas não dependa só dela.',
        // 用途：诺铎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Ótimo, quero ver se essa mão segura fogo!',
        // 用途：诺铎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, viu só? Isso sim é mão bem feita!',
        // 用途：诺铎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hmph, você leu certinho. Dessa vez eu tiro o chapéu.',
        // 用途：诺铎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, técnica boa nunca falha! Primeiro lugar é meu!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Clique— fichas conferidas na ponta do lápis. Bora!',
        // 用途：薇珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Conta fechada! Riichi, quem errar vai pagar caro!',
        // 用途：薇珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Opa, reposição perfeita pro estoque. Peguei!',
        // 用途：薇珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Opa, mal dei baixa na peça e já foi pro seu Chi!',
        // 用途：薇珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Clique— levou no Pon na saída! Anotei essa conta!',
        // 用途：薇珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan na minha peça?! Com nova Dora, o risco dobra!',
        // 用途：薇珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Clique— abriu Kan! O valor da rodada disparou!',
        // 用途：薇珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Opa, outro Kita? Esse estoque de Dora tá cheio!',
        // 用途：薇珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fez Riichi? Não vou bancar essa conta nem a pau!',
        // 用途：薇珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Clique— lucro entrando certinho na minha conta!',
        // 用途：薇珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ai, essa conta fechou no vermelho. Que raiva!',
        // 用途：薇珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Balanço fechado no azul! Primeiro lugar garantido!',
      },
      male: {
        // 用途：米昂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hum... já arrumei minhas peças. Boa partida.',
        // 用途：米昂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Desculpa, fechei meu Tenpai... eu faço Riichi.',
        // 用途：米昂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hum, eu precisava dessa peça, vou pegar.',
        // 用途：米昂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hum... acabei soltando a peça pro seu Chi.',
        // 用途：米昂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ué, levou no Pon... perdi um pouco meu ritmo.',
        // 用途：米昂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Desculpa, deixei fazer Kan... fiquei tenso agora.',
        // 用途：米昂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ué, abriu um Kan... lá vem mais uma Dora.',
        // 用途：米昂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Hum, outro Kita... essa mão vai valer bastante.',
        // 用途：米昂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi de repente... vou conferir as seguras logo.',
        // 用途：米昂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Nossa, eu bati mesmo? Até minha mão esquentou.',
        // 用途：米昂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Desculpa, fiquei arrumando a mão e não vi a mesa.',
        // 用途：米昂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Eu fiquei em primeiro... tô muito feliz hoje.',
      },
    },
    research: {
      female: {
        // 用途：芙缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Uau, quantas combinações incríveis! Vamos logo começar!',
        // 用途：芙缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Calculei a melhor espera! Riichi! O que será que vem?',
        // 用途：芙缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Olha, essa peça testa minha nova teoria certinho!',
        // 用途：芙缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Nossa, era justo a peça do seu Chi? Que sorte!',
        // 用途：芙缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ué, já levou no Pon! Que Yaku você tá montando?',
        // 用途：芙缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Uau, fez Kan direto! Qual será a nova Dora?!',
        // 用途：芙缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Uau, juntou quatro pro Kan! Será que vem Rinshan?!',
        // 用途：芙缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita virando Dora! Essa regra é demais!',
        // 用途：芙缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Jogo seguro enquanto adivinho sua espera!',
        // 用途：芙缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Demais! Preciso anotar esse padrão no meu caderno!',
        // 用途：芙缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ué, você esperava essa?! Me conta como montou!',
        // 用途：芙缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Experimento aprovado! Vou desenhar uma estrelona!',
      },
      male: {
        // 用途：伊珞麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hum, vou usar esta partida para testar a eficiência.',
        // 用途：伊珞麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Pelos descartes, Riichi agora tem a maior chance.',
        // 用途：伊珞麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Espere, essa peça melhora meu fluxo. Eu pego.',
        // 用途：伊珞麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hum, minha peça preencheu justo a lacuna do Chi.',
        // 用途：伊珞麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Curioso... seu par aguardava justo esse Pon.',
        // 用途：伊珞麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan no meu descarte? Preciso recalcular as Doras.',
        // 用途：伊珞麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan para somar Dora... você confia nesse avanço.',
        // 用途：伊珞麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita. O valor esperado subiu bastante.',
        // 用途：伊珞麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Declarou Riichi. Vou ler sua espera nos descartes.',
        // 用途：伊珞麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Heh, exatamente como minha hipótese indicava.',
        // 用途：伊珞麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Curioso... sua espera foge do modelo padrão.',
        // 用途：伊珞麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hum, minhas anotações passaram no teste de campo.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ei, jogar é igual negociar: jogo limpo! Bora começar!',
        // 用途：赛琳麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Mostro minha jogada na cara! Riichi, sem segredo!',
        // 用途：赛琳麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Peça boa na mesa eu arremato na hora!',
        // 用途：赛琳麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Haha, levou no Chi! Saiu no lucro com essa!',
        // 用途：赛琳麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Mal soltei e deu Pon! Tá guardando peça boa, né?',
        // 用途：赛琳麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Opa, Kan direto na minha peça! Jogada de peso!',
        // 用途：赛琳麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ei, mandou um Kan! Com nova Dora o jogo anima!',
        // 用途：赛琳麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Um Kita atrás do outro! Essa mão tá valendo ouro!',
        // 用途：赛琳麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Mandou Riichi? Jogo limpo, mas não vou facilitar!',
        // 用途：赛琳麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, que beleza! Lucro honesto e direto pro bolso!',
        // 用途：赛琳麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Opa, você escondeu bem essa mão! Quase não saquei!',
        // 用途：赛琳麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Bolso cheio! Ninguém se divertiu mais do que eu!',
      },
      male: {
        // 用途：洛缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Opa, hoje deixei a balança guardada. Vale o placar!',
        // 用途：洛缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Minha mão já tem peso de sobra. Riichi, tô esperando.',
        // 用途：洛缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Se você soltou mercadoria boa, eu aceito de bom grado.',
        // 用途：洛缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Heh, minha peça acabou facilitando o seu Chi.',
        // 用途：洛缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Opa, cortou no Pon... já tinha tudo calculado.',
        // 用途：洛缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan direto na minha peça... a balança pesou agora.',
        // 用途：洛缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Heh, abriu Kan próprio... tá mirando mão grande.',
        // 用途：洛缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita fora. A conta das Doras tá subindo.',
        // 用途：洛缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Mostrou coragem no Riichi. Vou pesar cada segura.',
        // 用途：洛缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Obrigado, pra ser sincero já tava de olho nessa mão.',
        // 用途：洛缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Heh, dessa vez errei a mira. Pago com respeito.',
        // 用途：洛缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro lugar sem pressa. Depois pago um chá pra mesa.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Humpf, só topei jogar porque tô livre! Anda logo!',
        // 用途：茜梨麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tô pronta, Riichi! Não vá jogar bobeira pra mim!',
        // 用途：茜梨麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Não quer essa peça? Quebra-galho, eu pego então!',
        // 用途：茜梨麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ei, joguei por acaso, não foi pra te dar Chi!',
        // 用途：茜梨麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Humpf, levou pro Pon! Até que tem olho bom!',
        // 用途：茜梨麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Quê, fez Kan na minha peça?! Isso é implicância!',
        // 用途：茜梨麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Humpf, grande coisa esse Kan! Não temo a Dora!',
        // 用途：茜梨麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita?! Por que a sorte só ajuda você, hein?!',
        // 用途：茜梨麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Ei, fez Riichi antes de mim?! Não vou te dar Ron!',
        // 用途：茜梨麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Humpf, óbvio que eu ia ganhar! ...Não tô me achando!',
        // 用途：茜梨麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Não foi de propósito! Minha mão só escorregou!',
        // 用途：茜梨麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro lugar é meu! Se quiser revanche, tô aqui!',
      },
      male: {
        // 用途：奥林麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Guardei o convite que prometi. Podemos começar.',
        // 用途：奥林麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Cheguei na espera que eu queria. Declaro Riichi.',
        // 用途：奥林麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Obrigado por essa peça, era bem a que eu buscava.',
        // 用途：奥林麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Meu descarte acabou ajudando a fechar esse Chi.',
        // 用途：奥林麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Estava esperando essa peça? Foi um Pon bem firme.',
        // 用途：奥林麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Fez Kan com minha peça. Jogarei com mais cautela.',
        // 用途：奥林麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Fez um Kan próprio. A rodada vai ficar agitada.',
        // 用途：奥林麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Quantos Kitas... hoje a sorte está do seu lado.',
        // 用途：奥林麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Já declarou Riichi. Vou revisar bem cada descarte.',
        // 用途：奥林麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Ainda bem que esperei com paciência. Levo esta.',
        // 用途：奥林麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Foi falta de atenção minha. Pago os pontos certinho.',
        // 用途：奥林麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Jogar em paz com todos vale mais do que a vitória.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'As estrelas me guiaram à mesa! Barreira, ativar!',
        // 用途：妮娅麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Formação proibida pronta! Em nome dos astros, Riichi!',
        // 用途：妮娅麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Os astros previram essa peça pra mim! Eu tomo!',
        // 用途：妮娅麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Uuuh, usou minha peça no Chi pra fechar o selo!',
        // 用途：妮娅麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Quê?! Levou minha peça no Pon? A barreira vazou!',
        // 用途：妮娅麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ativou um Kan com ela?! A magia da Dora disparou!',
        // 用途：妮娅麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Uhh! Rompeu o selo com um Kan! Que poder absurdo!',
        // 用途：妮娅麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita desperto?! Essa aura de Dora ofusca!',
        // 用途：妮娅麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Conjurou Riichi?! Minha barreira não vai ceder!',
        // 用途：妮娅麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Fufu, eis o destino... Ei, para de me elogiar!',
        // 用途：妮娅麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Uaaah, minha barreira caiu! Esqueci o feitiço!',
        // 用途：妮娅麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'O topo é da maga estelar! ...E eu não tô corada!',
      },
      male: {
        // 用途：赫曼麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Já acomodei o coelhinho no bolso. Podemos começar.',
        // 用途：赫曼麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Que fofo o passarinho do 1 de bambu... Cof, Riichi!',
        // 用途：赫曼麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Que desenho delicado nessa peça... posso pegar?',
        // 用途：赫曼麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Minha peça fechou o seu Chi... a mesa animou.',
        // 用途：赫曼麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Levou minha peça no Pon! Nem notei que tinha par.',
        // 用途：赫曼麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Hum, fez Kan direto? Até o coelhinho ficou tenso.',
        // 用途：赫曼麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Nossa, que Kan bonito... ficou até imponente.',
        // 用途：赫曼麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita... parece até um laço de fita na mão.',
        // 用途：赫曼麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fez Riichi? Vou jogar minhas seguras bem de leve.',
        // 用途：赫曼麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Eu bati mesmo! O coelhinho no bolso tá comemorando.',
        // 用途：赫曼麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ai, minhas mãos grandes escorregaram. Mil desculpas.',
        // 用途：赫曼麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Fiquei em primeiro... tô quase emocionado aqui.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Trim-trim! Não sou criança! A diretora vai jogar sério!',
        // 用途：蜜可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Na ponta dos pés eu vejo a mesa toda! Riichi!',
        // 用途：蜜可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Essa peça rara eu vi de longe, manda pra cá!',
        // 用途：蜜可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ei, levou minha peça no Chi! Admito, boa visão!',
        // 用途：蜜可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Deu Pon na peça da diretora?! O sininho vai tocar!',
        // 用途：蜜可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan na minha peça?! A diretora não vai recuar!',
        // 用途：蜜可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Uau, abriu Kan com Dora nova! A cotação disparou!',
        // 用途：蜜可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita?! Até meu sininho tá com inveja!',
        // 用途：蜜可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi antes da diretora?! Não vai ganhar fácil!',
        // 用途：蜜可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Sucesso total! Melhor do que fechar a rua em vendas!',
        // 用途：蜜可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Que raiva! Foi descuido, não pegue leve comigo!',
        // 用途：蜜可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro lugar fácil! Toca o sininho pra comemorar!',
      },
      male: {
        // 用途：克洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Relógio zerado. Vamos calcular o retorno desta mesa.',
        // 用途：克洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ajeito os óculos... agora o Riichi dá lucro máximo.',
        // 用途：克洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Essa peça eleva minha eficiência. Vou incorporá-la.',
        // 用途：克洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Virou Chi. Seu avanço superou meu cálculo.',
        // 用途：克洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Levou no Pon. Vou recalcular o valor da sua mão.',
        // 用途：克洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Fez Kan direto. Essa nova Dora eleva bem o risco.',
        // 用途：克洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan próprio com nova Dora. A volatilidade subiu.',
        // 用途：克洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita. Já incluí esse bônus na projeção.',
        // 用途：克洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Com esse Riichi, defesa de baixo risco é o ideal.',
        // 用途：克洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hum, esse ganho entrou exatamente no meu modelo.',
        // 用途：克洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Um descarte de baixo risco falhou... preciso recalibrar.',
        // 用途：克洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro no fechamento. Precisão nunca decepciona.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Veio jogar comigo? Ninguém sai hoje, tá?',
        // 用途：罗莎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi! Vou vigiar cada peça sua agora.',
        // 用途：罗莎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Não quer mais essa? Agora é toda minha.',
        // 用途：罗莎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Levou minha peça no Chi… cuida bem dela.',
        // 用途：罗莎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Deu Pon na minha peça… é destino, né?',
        // 用途：罗莎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Levou no Kan e não me devolve nem uma?',
        // 用途：罗莎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Guardou as quatro na mão… que apego!',
        // 用途：罗莎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Mais um Kita? Eu gravo cada gesto seu.',
        // 用途：罗莎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Me conta baixinho o que espera.',
        // 用途：罗莎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Bati! Peças boas vêm pra mim, igual você.',
        // 用途：罗莎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Era minha peça? Toma, mas só pra você.',
        // 用途：罗莎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Em primeiro! Não vai ainda, joga mais uma.',
      },
      male: {
        // 用途：卢西麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sentem-se. Hoje também vencerei com justiça.',
        // 用途：卢西麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Fiquem à vontade; o rumo é o mesmo.',
        // 用途：卢西麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Aceito esta. Obrigado por guardá-la.',
        // 用途：卢西麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Belo Chi. Quase deixei essa de propósito.',
        // 用途：卢西麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Bom Pon. Já imagino o que resta na sua mão.',
        // 用途：卢西麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan aberto? Ousado. Grato pela nova Dora.',
        // 用途：卢西麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan tão franco… até sem graça te ler assim.',
        // 用途：卢西麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita. Seu sorriso entrega mais.',
        // 用途：卢西麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Que sorte, já sei o que evitar.',
        // 用途：卢西麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Bati. Perdão, esperei essa por três turnos.',
        // 用途：卢西麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Logo a minha… bela atuação, me convenceu.',
        // 用途：卢西麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro por sorte… se preferirem crer.',
      },
    },
    house: {
      female: {
        // 用途：琪珂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cheguei! Quem perder leva minhas chaves!',
        // 用途：琪珂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi! Adivinha qual espero? Não conto!',
        // 用途：琪珂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hehe, essa é minha! Tarde pra se arrepender!',
        // 用途：琪珂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ei, deu Chi na minha! Depois não reclama!',
        // 用途：琪珂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Deu Pon? Joguei de propósito… brincadeira!',
        // 用途：琪珂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan aberto em mim?! Anotei no caderninho!',
        // 用途：琪珂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Escondeu quatro peças?! Melhor que eu nisso!',
        // 用途：琪珂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita?! Comprou Vento Norte no atacado?',
        // 用途：琪珂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Vou fugir bem na sua frente!',
        // 用途：琪珂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Bati! Deixou a porta aberta pros pontos!',
        // 用途：琪珂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ah, caí no truque?! Você fingiu, né?',
        // 用途：琪珂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro lugar! Hoje eu guardo suas chaves!',
      },
      male: {
        // 用途：诺恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Posso jogar. Só não falem de reforma aqui.',
        // 用途：诺恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Mão normal, diferente de umas salas.',
        // 用途：诺恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Quero essa. Raro me passarem algo útil.',
        // 用途：诺恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Deu Chi sem nem pensar? Tudo bem, então.',
        // 用途：诺恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon fácil assim? Virei seu armazém agora?',
        // 用途：诺恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan aberto? Isso é derrubar parede mestra.',
        // 用途：诺恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Quatro iguais… mais em ordem que muita casa.',
        // 用途：诺恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Outro Kita? Vai esvaziar o norte inteiro.',
        // 用途：诺恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi. Certo, vou guardar as perigosas.',
        // 用途：诺恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Bati. Estrutura firme, nada a criticar.',
        // 用途：诺恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Dei Ron… finjam que não joguei aquela.',
        // 用途：诺恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Em primeiro? Enfim, algo sensato hoje.',
      },
    },
    robot: {
      female: {
        // 用途：穗序麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unidade Sui em posição. Protocolo Mahjong carregado.',
        // 用途：穗序麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi enviado. Eficiência de espera em faixa ótima.',
        // 用途：穗序麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Alvo válido detectado. Peça integrada à sequência.',
        // 用途：穗序麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Descarte tomado em Chi. Log de sequência atualizado.',
        // 用途：穗序麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Descarte tomado em Pon. Índice de ameaça elevado.',
        // 用途：穗序麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Alerta: Kan aberto no descarte. Nova Dora carregada.',
        // 用途：穗序麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan próprio detectado. Dora atualizada; ameaça alta.',
        // 用途：穗序麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita registrado. Valor de Han estimado em alta.',
        // 用途：穗序麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi adversário recebido. Priorizando seguras.',
        // 用途：穗序麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Vitória validada. Módulo afetivo registra satisfação.',
        // 用途：穗序麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ron sofrido arquivado. Recalibrando peso defensivo.',
        // 用途：穗序麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partida encerrada. Sui em 1º lugar. Dados salvos.',
      },
      male: {
        // 用途：衡尺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unidade Heng online. Parâmetros da mesa verificados.',
        // 用途：衡尺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai confirmado. Executando Riichi; aposta de 1000.',
        // 用途：衡尺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Descarte compatível com o modelo. Chamada executada.',
        // 用途：衡尺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Chi confirmado no descarte. Avanço rival recalculado.',
        // 用途：衡尺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Descarte tomado em Pon. Ordem alterada; alerta alto.',
        // 用途：衡尺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan no descarte. Validando Dora; modo defensivo ativo.',
        // 用途：衡尺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan próprio detectado. Risco de Rinshan e Dora salvo.',
        // 用途：衡尺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita confirmado. Teto de pontos rival recalibrado.',
        // 用途：衡尺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi rival confirmado. Bloqueio de risco ativo.',
        // 用途：衡尺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Vitória confirmada. Diagnóstico interno: satisfeito.',
        // 用途：衡尺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Evento de Ron detectado. Ajustando índice de risco.',
        // 用途：衡尺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Contagem final concluída. Heng em 1º. Meta atingida.',
      },
    },
  },
};
