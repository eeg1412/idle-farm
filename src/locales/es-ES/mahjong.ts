// 麻将馆：大厅开局配置、对局牌桌状态、鸣牌与和牌操作、局终与终局结算、日本立直麻将 51 项役种名称与分组，以及全员 30 位角色的牌桌台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；牌桌角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：麻将馆大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Salón Mahjong',
  // 用途：麻将馆左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Salir',
  // 用途：麻将馆役种一览入口按钮与弹窗标题（宽 92px，14px 字）｜上限：全角 6／半角 12
  rules: 'Lista Yaku',
  lobby: {
    // 用途：大厅对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Jugadores',
    // 用途：大厅四人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Jugadores',
    // 用途：大厅三人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode3p: '3 Jugadores',
    // 用途：大厅对局长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    lengthLabel: 'Duración',
    // 用途：大厅东风战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthEast: 'Ronda Este',
    // 用途：大厅半庄战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthSouth: 'Hanchan',
    // 用途：大厅四人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips4p: 'Kuitan · Aka Dora · 25.000 pts',
    // 用途：大厅三人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips3p: 'Kuitan · Aka · Kita · 35.000 pts',
    // 用途：大厅同桌对手区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Rivales en mesa',
    // 用途：大厅右侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRight: 'Derecha',
    // 用途：大厅对面席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatAcross: 'Frente',
    // 用途：大厅左侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatLeft: 'Izquierda',
    // 用途：大厅对手卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 8
    changeOpponent: 'Cambiar',
    // 用途：大厅随机换一批对手按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Al azar',
    // 用途：大厅底部主开局按钮（宽 260px，16px 字）｜上限：全角 12／半角 24
    startMatch: 'Empezar partida',
    // 用途：更换对手弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 24
    pickTitle: 'Elegir rival',
    // 用途：选择对手列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'En mesa',
    // 用途：牌桌与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Tú',
    // 用途：大厅入场押金芯片或条目，{amount} 为已格式化金币数（宽 140px，12px 字）｜上限：全角 11／半角 21
    entryFee: 'Fianza {amount}',
    // 用途：大厅欠账警示标签，{amount} 为已格式化欠账金币数（宽 180px，12px 字）｜上限：全角 15／半角 27
    debtNotice: 'Deuda salón {amount}',
    // 用途：大厅开局总费用提示，{amount} 为押金加欠账总额（宽 160px，13px 字）｜上限：全角 12／半角 22
    totalCost: 'A pagar {amount}',
    // 用途：大厅玩家当前金币余额，{amount} 为已格式化金币数（宽 160px，12px 字）｜上限：全角 13／半角 24
    balance: 'Monedas {amount}',
    // 用途：金币不足以支付入场费与欠账时的开局按钮提示（宽 260px，16px 字）｜上限：全角 12／半角 24
    insufficientCoins: 'Monedas insuficientes',
    // 用途：大厅金币结算简短规则摘要（宽 280px，11px 字）｜上限：全角 24／半角 44
    feeHint: '1 pt = 1 moneda, ajuste al final',
  },
  styles: {
    // 用途：雀友牌风标签：立直强攻（宽 72px，12px 字）｜上限：全角 6／半角 11
    riichiAttack: 'Ataque',
    // 用途：雀友牌风标签：副露速和（宽 72px，12px 字）｜上限：全角 6／半角 11
    openSpeed: 'Rápido',
    // 用途：雀友牌风标签：铁壁守备（宽 72px，12px 字）｜上限：全角 6／半角 11
    ironDefense: 'Defensa',
    // 用途：雀友牌风标签：大牌追梦（宽 72px，12px 字）｜上限：全角 6／半角 11
    bigHand: 'Mano alta',
    // 用途：雀友牌风标签：攻守兼备（宽 72px，12px 字）｜上限：全角 6／半角 11
    balanced: 'Equilibrado',
    // 用途：雀友牌风标签：精密算牌（宽 72px，12px 字）｜上限：全角 6／半角 11
    scientific: 'Analítico',
  },
  difficulty: {
    // 用途：雀友实力档位 1 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d1: 'Novato',
    // 用途：雀友实力档位 2 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d2: 'Medio',
    // 用途：雀友实力档位 3 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d3: 'Experto',
    // 用途：雀友实力档位 4 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d4: 'Maestro',
  },
  table: {
    // 用途：牌桌中央东风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundEast: 'Este {n}',
    // 用途：牌桌中央南风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundSouth: 'Sur {n}',
    // 用途：牌桌中央西风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundWest: 'Oeste {n}',
    // 用途：牌桌中央本场数显示，{n} 为连庄本场数（宽 64px，12px 字）｜上限：全角 5／半角 9
    honba: '{n} Honba',
    // 用途：牌桌中央场供立直棒计数，{n} 为棒数（宽 64px，12px 字）｜上限：全角 5／半角 9
    riichiSticks: 'Bote {n}',
    // 用途：牌桌中央牌山剩余张数，{n} 为余牌数（宽 64px，12px 字）｜上限：全角 5／半角 9
    wallLeft: 'Quedan {n}',
    // 用途：宝牌指示区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    dora: 'Dora',
    // 用途：结算页里宝牌展示标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    uraDora: 'Ura Dora',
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
    waitHasYaku: 'Con Yaku',
    // 用途：待牌浮层无役警示标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    waitNoYaku: 'Sin Yaku',
    // 用途：待牌浮层单张余牌数，{n} 为剩余枚数（宽 44px，12px 字）｜上限：全角 3／半角 6
    waitRemain: 'x{n}',
    // 用途：雀魂式听牌浮窗标题与悬浮听牌按钮的待牌总剩余枚数，{n} 为总余张（宽 72px，11px 字）｜上限：全角 6／半角 11
    waitTotal: 'Total {n}',
    // 用途：听牌浮窗单张待牌预计番数标签，{n} 为番数（宽 44px，10px 字）｜上限：全角 4／半角 7
    waitHan: '{n} Han',
    // 用途：已听牌状态下悬浮展开听牌浮窗的紧凑按钮短标（宽 28px，12px 字）｜上限：全角 2／半角 4
    tenpaiBadge: 'Ten.',
    // 用途：点击立直后引导选择宣言牌的提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectRiichiTile: 'Elige la ficha para Riichi',
    // 用途：轮到玩家切牌时的操作提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectDiscard: 'Elige una ficha para descartar',
    // 用途：牌桌底栏自动和牌开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoWin: 'Auto-ganar',
    // 用途：牌桌底栏不鸣牌开关按钮（宽 72px，12px 字）｜上限：全角 6／半角 11
    autoNoCall: 'No cantar',
    // 用途：牌桌底栏自动摸切开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoTsumogiri: 'Tsumogiri',
    // 用途：牌桌顶栏主动放弃当前牌局按钮（宽 68px，12px 字）｜上限：全角 4／半角 8
    abandon: 'Rendirse',
    // 用途：和牌 Cut-In 底部可跳过提示（宽 120px，11px 字）｜上限：全角 10／半角 18
    cutInSkip: 'Toca para omitir',
    // 用途：放弃牌局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 12／半角 23
    quitConfirmTitle: 'Abandonar partida',
    // 用途：放弃牌局二次确认正文（当前非负分），{buyIn} 为入场押金（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBody: 'Si abandonas, pierdes toda la fianza ({buyIn} monedas). ¿Confirmas?',
    // 用途：放弃牌局二次确认正文（当前负分），{buyIn} 为押金、{penalty} 为负分倒扣额（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBodyNegative: 'Pierdes fianza ({buyIn}) y {penalty} monedas por negativo (resto a deuda). ¿Abandonar?',
    // 用途：放弃牌局二次确认主按钮（宽 106px，15px 字）｜上限：全角 6／半角 12
    quitConfirmOk: 'Abandonar',
    // 用途：多种吃／杠组合可选时的浮层标题（宽 180px，14px 字）｜上限：全角 12／半角 22
    chooseMeld: 'Elige combinación',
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
    kyuushu: '9 Terminales',
    // 用途：鸣牌或和牌询问时跳过按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    pass: 'Pasar',
    // 用途：取消立直选牌或组合选择按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    cancel: 'Cancelar',
  },
  result: {
    // 用途：单局结算标题：自摸（宽 240px，20px 字）｜上限：全角 12／半角 22
    tsumoTitle: 'Victoria por Tsumo',
    // 用途：单局结算标题：荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    ronTitle: 'Ron',
    // 用途：单局结算标题：双响荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    doubleRonTitle: 'Doble Ron',
    // 用途：单局结算标题：三家和了（宽 240px，20px 字）｜上限：全角 12／半角 22
    tripleRonTitle: 'Empate: Triple Ron',
    // 用途：单局流局结算标题：荒牌流局（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawExhaustive: 'Empate por muro',
    // 用途：单局中途流局标题：九种九牌（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawKyuushu: 'Empate: 9 Terminales',
    // 用途：单局中途流局标题：四风连打（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuufon: 'Empate: 4 Vientos',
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
    nextRound: 'Siguiente ronda',
    // 用途：末局结算底部前往终局排行按钮（宽 160px，15px 字）｜上限：全角 10／半角 18
    toFinal: 'Resultado final',
    // 用途：终局排行弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 22
    finalTitle: 'Resultado final',
    // 用途：终局顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 8
    rankLabel: '{n}.º puesto',
    // 用途：终局弹窗再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Jugar otra vez',
    // 用途：终局弹窗返回麻将馆大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Volver al salón',
    // 用途：终局弹窗金币结算区块标题（宽 240px，13px 字）｜上限：全角 12／半角 22
    coinTitle: 'Balance de monedas',
    // 用途：终局金币明细左列：入场押金（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinBuyIn: 'Fianza',
    // 用途：终局金币明细左列：终局返还（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPayout: 'Devolución',
    // 用途：终局金币明细左列：负分倒扣（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPenalty: 'Cargo negativo',
    // 用途：终局金币明细左列：记入欠账（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinDebtAdded: 'Sumado a deuda',
    // 用途：终局金币明细左列：本局净盈亏（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinNet: 'Saldo neto',
    // 用途：终局金币明细右列带单位数值，{amount} 为已格式化金额（宽 140px，12px 字）｜上限：全角 11／半角 20
    coinUnit: '{amount} monedas',
  },
  yaku: {
    // 用途：役种名：立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    riichi: 'Riichi',
    // 用途：役种名：一发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ippatsu: 'Ippatsu',
    // 用途：役种名：门前清自摸和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    menzenTsumo: 'Tsumo cerrado',
    // 用途：役种名：断幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tanyao: 'Tanyao (Simples)',
    // 用途：役种名：平和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    pinfu: 'Pinfu',
    // 用途：役种名：一杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    iipeikou: 'Iipeikou',
    // 用途：役种名：场风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiRoundWind: 'Viento de ronda',
    // 用途：役种名：自风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiSeatWind: 'Viento propio',
    // 用途：役种名：役牌白（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHaku: 'Dragón Blanco',
    // 用途：役种名：役牌发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHatsu: 'Dragón Verde',
    // 用途：役种名：役牌中（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiChun: 'Dragón Rojo',
    // 用途：役种名：岭上开花（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    rinshan: 'Rinshan Kaihou',
    // 用途：役种名：抢杠（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chankan: 'Chankan (Robar Kan)',
    // 用途：役种名：海底捞月（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    haitei: 'Haitei (Últ. robo)',
    // 用途：役种名：河底捞鱼（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    houtei: 'Houtei (Últ. desc.)',
    // 用途：役种名：两立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    doubleRiichi: 'Doble Riichi',
    // 用途：役种名：七对子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiitoitsu: 'Siete Parejas',
    // 用途：役种名：对对和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    toitoi: 'Toitoi (Todo tríos)',
    // 用途：役种名：三暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanankou: '3 Tríos ocultos',
    // 用途：役种名：三色同刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoukou: 'Tríos de 3 palos',
    // 用途：役种名：三杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sankantsu: 'Tres Kans',
    // 用途：役种名：混全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chanta: 'Chanta (Extremos)',
    // 用途：役种名：混老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honroutou: 'Honroutou',
    // 用途：役种名：一气通贯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ittsu: 'Escalera 1–9',
    // 用途：役种名：三色同顺（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoujun: 'Sanshoku (3 palos)',
    // 用途：役种名：小三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousangen: 'Tres Dragones Menor',
    // 用途：役种名：混一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honitsu: 'Medio Color',
    // 用途：役种名：纯全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junchan: 'Junchan',
    // 用途：役种名：两杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryanpeikou: 'Ryanpeikou',
    // 用途：役种名：清一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinitsu: 'Color Puro',
    // 用途：役种名：宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    dora: 'Dora',
    // 用途：役种名：赤宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    akaDora: 'Aka Dora',
    // 用途：役种名：里宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    uraDora: 'Ura Dora',
    // 用途：役种名：拔北宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kitaDora: 'Kita Dora',
    // 用途：役种名：天和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tenhou: 'Tenhou (Cielo)',
    // 用途：役种名：地和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiihou: 'Chiihou (Tierra)',
    // 用途：役种名：国士无双（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi: 'Trece Huérfanos',
    // 用途：役种名：四暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankou: '4 Tríos ocultos',
    // 用途：役种名：大三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisangen: 'Tres Dragones Mayor',
    // 用途：役种名：小四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousuushii: '4 Vientos Menor',
    // 用途：役种名：字一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tsuuiisou: 'Solo Honores',
    // 用途：役种名：绿一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryuuiisou: 'Todo Verde',
    // 用途：役种名：清老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinroutou: 'Solo Terminales',
    // 用途：役种名：九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chuuren: 'Nueve Puertas',
    // 用途：役种名：四杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suukantsu: 'Cuatro Kans',
    // 用途：役种名：累计役满（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kazoeYakuman: 'Kazoe Yakuman',
    // 用途：役种名：国士无双十三面（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi13: '13 Huérfanos (13 esp.)',
    // 用途：役种名：四暗刻单骑（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankouTanki: '4 Tríos (Pareja)',
    // 用途：役种名：纯正九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junseiChuuren: '9 Puertas Puro',
    // 用途：役种名：大四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisuushii: '4 Vientos Mayor',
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
    g2y: 'Doble Yakuman',
    // 用途：役种一览限制说明标签：门前清限定（宽 88px，12px 字）｜上限：全角 7／半角 13
    closedOnly: 'Solo cerrada',
    // 用途：役种一览限制说明标签：副露减一番（宽 88px，12px 字）｜上限：全角 7／半角 13
    openDrop: 'Abierta −1 Han',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¿Todo en orden? Ya tengo el turno, ¡al lío!',
        // 用途：露斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ya ordené mi mano, ¡Riichi! No tiréis sin pensar.',
        // 用途：露斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Justo la ficha que me faltaba, ¡me la quedo!',
        // 用途：露斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Vaya, justo mi ficha te completó el Chi.',
        // 用途：露斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¿Pon a mi ficha? Toca reordenar mis descartes.',
        // 用途：露斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Kan con mi ficha! Vigilaré bien el nuevo Dora.',
        // 用途：露斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Un Kan propio! La mesa se pone muy tensa ya.',
        // 用途：露斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita para sumar Dora, ¡qué buena racha!',
        // 用途：露斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? Ordeno mis fichas seguras, sin prisas.',
        // 用途：露斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Ganada paso a paso, ¡hoy me va de maravilla!',
        // 用途：露斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Vaya, me salté un paso. Esta corre de mi cuenta.',
        // 用途：露斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Todo bien atado de principio a fin, primer puesto!',
      },
      male: {
        // 用途：维诺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ya comprobé los asientos y los puntos. Buena partida.',
        // 用途：维诺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'No me sobra ninguna ficha. Declaro Riichi.',
        // 用途：维诺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Esta ficha completa mi combinación, la tomo.',
        // 用途：维诺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hiciste Chi a mi ficha. Tendré más cuidado.',
        // 用途：维诺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Un Pon a mi descarte... Me has movido el plan.',
        // 用途：维诺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan con mi ficha. Debo recalcular la defensa.',
        // 用途：维诺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan propio y otro Dora. Suben las variables.',
        // 用途：维诺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Han con ese Kita. Anoto el valor de tu mano.',
        // 用途：维诺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Has cantado Riichi. Revisaré cada descarte mío.',
        // 用途：维诺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Todo encajó según lo previsto. Me llevo esta ronda.',
        // 用途：维诺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Fue un error de cálculo mío, disculpad.',
        // 用途：维诺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Puntuación revisada sin fallos. Qué gran partida.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'El té está recién hecho, juguemos sin prisas.',
        // 用途：瑟菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ya estoy en Tenpai. Riichi. Descartad con calma.',
        // 用途：瑟菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Con permiso, esa ficha me viene muy bien.',
        // 用途：瑟菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Qué bien te vino mi ficha para hacer ese Chi.',
        // 用途：瑟菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Vaya, ¿esperabas mi ficha con pareja para Pon?',
        // 用途：瑟菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan con mi descarte... Iré con más cuidado.',
        // 用途：瑟菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Has formado tu propio Kan; esta ronda cobra peso.',
        // 用途：瑟菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita tuyo... Hoy la suerte está de tu lado.',
        // 用途：瑟菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Tan pronto Riichi? Elegiré cada ficha con calma.',
        // 用途：瑟菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Muchas gracias, esta mano me ha quedado preciosa.',
        // 用途：瑟菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ay, te he servido la ficha en bandeja. Qué descuido.',
        // 用途：瑟菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gracias por la compañía, ha sido una victoria muy grata.',
      },
      male: {
        // 用途：斐洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Hombre, ya era hora! ¡Vamos a echar una buena partida!',
        // 用途：斐洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Ojo a esta pedazo de mano! ¡Riichi! ¿Te atreves?',
        // 用途：斐洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Je, justo lo que quería! ¡Para mí sin pensarlo!',
        // 用途：斐洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Anda, te regalé una escalera con ese Chi!',
        // 用途：斐洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¡Eh, qué ojo tienes! ¡Al vuelo cantaste Pon!',
        // 用途：斐洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Menudo Kan a mi ficha! ¡Ojo con un Rinshan!',
        // 用途：斐洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Vaya Kan propio! ¡Con otro Dora se anima esto!',
        // 用途：斐洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¡Otro Kita más! ¡Llevas más Dora que nadie hoy!',
        // 用途：斐洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? ¡Vale, a ver quién gana antes esta vez!',
        // 用途：斐洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Toma ya! ¿No dije que esta mano salía sí o sí?',
        // 用途：斐洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tsk, ¡me pillaste el hueco! ¡En la próxima no cedo!',
        // 用途：斐洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Ja, el primer puesto es mío! ¡Repetimos otro día!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡El corderito me da ánimos, hoy voy a darlo todo!',
        // 用途：米绒麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Mira, mira, ya canté Riichi! ¡Tened cuidado!',
        // 用途：米绒麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Anda, llevaba un montón esperando esa ficha!',
        // 用途：米绒麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Uala, te llevaste mi ficha con Chi en nada!',
        // 用途：米绒麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¡¿Eh?! ¡Acababa de tirarla y ya cantaste Pon!',
        // 用途：米绒麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Hala, Kan a mi ficha! ¡Se asustó el corderito!',
        // 用途：米绒麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Hala, un Kan con cuatro! ¡Sale un nuevo Dora!',
        // 用途：米绒麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro Kita ya? ¡Cuántos Dora llevas encima!',
        // 用途：米绒麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¡Uy, cantaste Riichi antes! ¡Guardo mis seguras!',
        // 用途：米绒麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Jeje, gané! ¡Hasta el corderito está saltando!',
        // 用途：米绒麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡Ay no, por qué habré tirado justo esa ficha!',
        // 用途：米绒麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Qué pasada! ¡Primer puesto, y gracias al corderito!',
      },
      male: {
        // 用途：塔珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sin prisas, coloquemos las fichas y a disfrutar.',
        // 用途：塔珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'La mano me va fina, voy con Riichi a probar suerte.',
        // 用途：塔珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bueno, esa ficha me viene al pelo, me la quedo.',
        // 用途：塔珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Vaya, te vino al pelo mi ficha para el Chi.',
        // 用途：塔珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Mira tú, tenías pareja para cantar Pon a esa.',
        // 用途：塔珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Huy, un Kan a una ficha mía. Toca ir con ojo.',
        // 用途：塔珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Mira qué bien, un Kan propio. Se anima la ronda.',
        // 用途：塔珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita más... Hoy traes muy buena mano, ¿eh?',
        // 用途：塔珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Ya vas con Riichi? Pues tiraré algo seguro.',
        // 用途：塔珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Ja, pues sí que salió. Hoy tengo buena mano.',
        // 用途：塔珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Vaya, ¿justo esa te valía? Nada, buen ojo.',
        // 用途：塔珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Jugando despacio y quedé primero. Qué rato tan bueno.',
      },
    },
    field: {
      female: {
        // 用途：莉芙麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Jugar es como cuidar brotes, mejor ir sin prisas.',
        // 用途：莉芙麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Por fin maduró esta mano. Declaro Riichi.',
        // 用途：莉芙麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Mira, esa ficha cubre justo el hueco que faltaba.',
        // 用途：莉芙麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Apenas solté esa ficha y ya hiciste Chi.',
        // 用途：莉芙麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Cantaste Pon a mi ficha... me despisté un poco.',
        // 用途：莉芙麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¿Kan con mi ficha? Qué nervios con el nuevo Dora.',
        // 用途：莉芙麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Un Kan con tus cuatro fichas... qué silencio.',
        // 用途：莉芙麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita para Dora; brotan uno tras otro.',
        // 用途：莉芙麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi?... Miraré con mucho ojo los descartes.',
        // 用途：莉芙麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Ganar tras esperar con calma da tanta paz.',
        // 用途：莉芙麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ay, me despisté y no miré los descartes. Qué pena.',
        // 用途：莉芙麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Como una buena cosecha de otoño, qué suerte hoy.',
      },
      male: {
        // 用途：芮可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hay que aprovechar cada ficha, ¡no se tira nada!',
        // 用途：芮可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'No regalo mil puntos así como así. ¡Riichi!',
        // 用途：芮可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Qué pena dejar esa ficha ahí, la recojo yo.',
        // 用途：芮可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Tsk, ¡justo le haces Chi a mi ficha! Qué pena.',
        // 用途：芮可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Te di una buena ficha para Pon. ¡Ya tendré ojo!',
        // 用途：芮可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡¿Kan con mi ficha?! ¡Que no salga un Dora duro!',
        // 用途：芮可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan propio y otro Dora... Esta ronda saldrá cara.',
        // 用途：芮可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita y más Dora. Te llevas todo lo bueno.',
        // 用途：芮可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? ¡No pienso regalarte ni un punto mío!',
        // 用途：芮可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Cuidar cada detalle merece la pena. ¡Ronda mía!',
        // 用途：芮可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tsk, perder tantos puntos duele de verdad.',
        // 用途：芮可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ni un punto desperdiciado, ¡todo al granero!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '...Ya estoy sentada. Empecemos.',
        // 用途：诺珥麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '...Tenpai. Riichi.',
        // 用途：诺珥麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Me llevo esa ficha.',
        // 用途：诺珥麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '...Te llevaste mi ficha con Chi.',
        // 用途：诺珥麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '...Hiciste Pon a mi ficha. Tendré cuidado.',
        // 用途：诺珥麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '...Kan a mi ficha. Esta ronda se complica.',
        // 用途：诺珥麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '...Hiciste Kan. Vigilaré el nuevo Dora.',
        // 用途：诺珥麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '...Otro Kita. Cada vez tienes más Dora.',
        // 用途：诺珥麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '...Cantaste Riichi. Tiraré fichas seguras.',
        // 用途：诺珥麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '...La robé. Esta ronda es mía.',
        // 用途：诺珥麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '...No vi bien esa jugada.',
        // 用途：诺珥麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '...Primer puesto. Hoy lo pasé bien.',
      },
      male: {
        // 用途：赛穆麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'He revisado el muro y los puntos. Juguemos bien.',
        // 用途：赛穆麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai verificado sin errores. Riichi.',
        // 用途：赛穆麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Esa ficha encaja en mi ruta. Me la quedo.',
        // 用途：赛穆麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Te facilité ese Chi. Fallo de control mío.',
        // 用途：赛穆麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Cantaste Pon a mi descarte. Revisaré la mesa.',
        // 用途：赛穆麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan directo a mi ficha. Toca extremar la guardia.',
        // 用途：赛穆麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan propio y otro Dora. Sube el nivel de riesgo.',
        // 用途：赛穆麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Ese Kita sube el valor. No bajaré la guardia.',
        // 用途：赛穆麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi tuyo. Paso a defensa y busco seguras.',
        // 用途：赛穆麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'La constancia da fruto. He ganado esta ronda.',
        // 用途：赛穆麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hubo un hueco en mi defensa. Asumo el pago.',
        // 用途：赛穆麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sin fallos graves en toda la partida. Buen resultado.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡A ver quién gana más hoy! ¡No voy a aflojar!',
        // 用途：缇澜麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Picó un pez gordo! ¡Riichi, a ver quién se atreve!',
        // 用途：缇澜麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Mía! ¡Nadie recoge la red más rápido que yo!',
        // 用途：缇澜麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Oye, menudo chollo te llevaste con ese Chi!',
        // 用途：缇澜麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¡Me pisas la ficha con Pon! ¡Vaya reflejos!',
        // 用途：缇澜麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Kan a mi ficha! ¡Pues acepto ese desafío!',
        // 用途：缇澜麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Eh, Kan propio y nuevo Dora! ¡Vas a por todas!',
        // 用途：缇澜麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro Kita? ¡Un par de Dora no me asustan nada!',
        // 用途：缇澜麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¡Riichi o no, no pienso retroceder! ¡Vamos allá!',
        // 用途：缇澜麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Qué gustazo! ¡Mejor que sacar una red a rebosar!',
        // 用途：缇澜麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡Maldita sea, te la dejé botando! ¡Ya verás luego!',
        // 用途：缇澜麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Ja, primer puesto! ¿Quieres revancha? ¡Cuando quieras!',
      },
      male: {
        // 用途：泊恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Eh, se abre mesa! Quien pierda no vale llorar, ¿eh?',
        // 用途：泊恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Esta mano navega viento en popa. ¡Riichi!',
        // 用途：泊恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Esa ficha llegó flotando al barco, la pesco yo.',
        // 用途：泊恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¿Apenas echo el cebo y ya picas con ese Chi?',
        // 用途：泊恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¡Oye, qué vista! ¡Me cazaste el Pon al vuelo!',
        // 用途：泊恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Uy, Kan con mi ficha! ¡Ni se te ocurra Rinshan!',
        // 用途：泊恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¿Un Kan propio? ¿Vas a levantar buena marejada?',
        // 用途：泊恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita más; ¡hoy el viento sopla a tu favor!',
        // 用途：泊恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¡Vaya Riichi! ¡Toca esquivar estos arrecifes!',
        // 用途：泊恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Ja, gracias! ¡Qué ronda más fácil me salió!',
        // 用途：泊恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡Uy, mi barco se metió directo en tu red!',
        // 用途：泊恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Victoria redonda! ¡Otro día os invito a pescado!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Venga, manos rápidas! ¡Empecemos con ritmo!',
        // 用途：芮塔麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Medidas exactas, ¡Riichi! ¡Sin dormirse, tira!',
        // 用途：芮塔麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Hecho, justo la pieza que faltaba! ¡Para mí!',
        // 用途：芮塔麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Venga, justo te encajó mi ficha para Chi!',
        // 用途：芮塔麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¡Eh, me cortaste con Pon! ¡Qué agilidad!',
        // 用途：芮塔麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Tsk, ¡Kan a mi ficha! ¡Acelero el ritmo ya!',
        // 用途：芮塔麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Vaya Kan propio! ¡Esa mano promete fuerza!',
        // 用途：芮塔麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¡Otro Kita más! ¡Qué rápido acumulas Dora!',
        // 用途：芮塔麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Ya Riichi? ¡Bien, subo el ritmo sin dudarlo!',
        // 用途：芮塔麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Limpio y rápido! ¡Mano rematada de un tirón!',
        // 用途：芮塔麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tsk, ¡fui muy deprisa y fallé! ¡Mala vista mía!',
        // 用途：芮塔麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Listo, primer puesto sin rodeos! ¡A por otra!',
      },
      male: {
        // 用途：柯斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Esto es como la carpintería, vayamos paso a paso.',
        // 用途：柯斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Cada grupo está bien pulido. Declaro Riichi.',
        // 用途：柯斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Esa ficha encaja a la medida, la cojo yo.',
        // 用途：柯斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Justo te ensambló la escalera con ese Chi.',
        // 用途：柯斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¿Esperabas mi ficha para Pon? Corrí demasiado.',
        // 用途：柯斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Un Kan con mi ficha... toca mantener la calma.',
        // 用途：柯斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Qué Kan tan firme; esa mano está bien trabajada.',
        // 用途：柯斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita con Dora... Esta ronda viene cargada.',
        // 用途：柯斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Cantaste Riichi. Iré despacio buscando seguras.',
        // 用途：柯斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Con una base sólida, la victoria llega sola.',
        // 用途：柯斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Parece que corrí un poco y dejé un resquicio.',
        // 用途：柯斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partida firme y tranquila, me alegra quedar primero.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Acabo de dejar la mesa reluciente. Sentaos, por favor.',
        // 用途：塞菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ya descarté todo lo sobrante. Declaro Riichi.',
        // 用途：塞菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Una ficha impecable, encaja perfecto en mi mano.',
        // 用途：塞菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hasta mis descartes sobrantes te valen para Chi.',
        // 用途：塞菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Me hiciste Pon a esa ficha y rompiste mi ritmo.',
        // 用途：塞菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¿Kan con mi descarte?... Cerraré la defensa ya.',
        // 用途：塞菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan propio y nuevo Dora. La tensión ha subido.',
        // 用途：塞菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita más... Tantos Dora complican la mesa.',
        // 用途：塞菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Cantas Riichi. No tiraré ni una ficha peligrosa.',
        // 用途：塞菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Una mano limpia y ordenada. Qué gusto da verla.',
        // 用途：塞菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Se coló una ficha mala... fallo mío.',
        // 用途：塞菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cuentas limpias de principio a fin. Estoy satisfecha.',
      },
      male: {
        // 用途：诺铎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Fíjate bien, ¡hoy verás cómo se juega con oficio!',
        // 用途：诺铎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'En su punto justo, ¡Riichi! ¡A ver si la paras!',
        // 用途：诺铎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Ficha de buena ley, ¡me la quedo!',
        // 用途：诺铎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hmph, bien que aprovechaste mi ficha para Chi.',
        // 用途：诺铎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Cantas Pon a mi descarte... Tienes buen oficio.',
        // 用途：诺铎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Vaya agallas, Kan a mi ficha! ¡A ver qué tramas!',
        // 用途：诺铎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hmph, Kan propio... ¡Algo gordo traes entre manos!',
        // 用途：诺铎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro Kita? Buena racha, pero no basta con suerte.',
        // 用途：诺铎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? ¡Bien, a ver si tu mano da la talla!',
        // 用途：诺铎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Ja! ¿Has visto qué mano tan bien trabajada?',
        // 用途：诺铎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hmph, me has leído bien. Esta vez te la concedo.',
        // 用途：诺铎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Ja, el buen oficio nunca falla! ¡Primer puesto!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Clic— puntos contados al céntimo. ¡Empezamos!',
        // 用途：薇珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Cuentas claras, Riichi! Quien falle, ¡que pague!',
        // 用途：薇珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Anda, reposición perfecta! ¡Me la quedo!',
        // 用途：薇珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Anda, qué pronto liquidaste mi ficha con Chi!',
        // 用途：薇珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Clic— ¡Pon a mi ficha! ¡Esta cuenta me la apunto!',
        // 用途：薇珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¿Kan a mi ficha? ¡Otro Dora y el riesgo se dobla!',
        // 用途：薇珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Clic— ¡Kan propio y otro Dora! ¡Sube la apuesta!',
        // 用途：薇珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro Kita? ¡Menudo almacén de Dora llevas!',
        // 用途：薇珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? ¡Ni sueñes con que yo pague tu cuenta!',
        // 用途：薇珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Clic— ¡ese ingreso encaja exacto en mi cuenta!',
        // 用途：薇珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡Ay, esta vez salí en pérdidas! ¡Qué rabia!',
        // 用途：薇珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Balance redondo! ¡Primer puesto en el recuento!',
      },
      male: {
        // 用途：米昂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Esto... ya ordené mis fichas. Buena partida.',
        // 用途：米昂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Disculpa, ya tengo Tenpai... declaro Riichi.',
        // 用途：米昂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Esto, justo necesitaba esa ficha, la cojo.',
        // 用途：米昂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Esto... sin querer te serví ese Chi.',
        // 用途：米昂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¿Eh, hiciste Pon?... Se me ha liado el turno.',
        // 用途：米昂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Perdón, te di un Kan abierto... qué nervios.',
        // 用途：米昂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¿Eh, hiciste Kan?... Otro Dora más en la mesa.',
        // 用途：米昂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Esto... otro Kita más, tu mano valdrá mucho.',
        // 用途：米昂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Qué susto, Riichi... contaré las fichas seguras.',
        // 用途：米昂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¿Eh, gané de verdad? Hasta me arden las manos.',
        // 用途：米昂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Perdón, estaba ordenando mi mano y no miré la mesa.',
        // 用途：米昂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¿Quedé primero?... Qué alegría tengo hoy.',
      },
    },
    research: {
      female: {
        // 用途：芙缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Qué fascinante es combinar fichas! ¡Empecemos ya!',
        // 用途：芙缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Calculé la espera óptima, Riichi! ¿Qué saldrá?',
        // 用途：芙缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Mira, esta ficha confirma mi nueva hipótesis!',
        // 用途：芙缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Vaya casualidad, justo te valía para Chi!',
        // 用途：芙缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¿Un Pon tan rápido? ¡¿Qué Yaku estás montando?!',
        // 用途：芙缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Guau, Kan con mi ficha! ¿Qué Dora saldrá ahora?',
        // 用途：芙缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Guau, un Kan propio! ¿Saldrá Rinshan ahora?',
        // 用途：芙缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¡Otro Kita más! ¡Esta regla es súper curiosa!',
        // 用途：芙缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? ¡Tiro seguras mientras adivino tu espera!',
        // 用途：芙缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Genial! ¡Voy a apuntar este patrón en mi cuaderno!',
        // 用途：芙缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡¿Esperabas esa ficha?! ¡Cuéntame cómo la armaste!',
        // 用途：芙缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Experimento logrado! ¡Dibujaré una gran estrella!',
      },
      male: {
        // 用途：伊珞麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mmm, aprovecharé esta mesa para probar mi teoría.',
        // 用途：伊珞麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Según los descartes, el Riichi ahora es óptimo.',
        // 用途：伊珞麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Espera, esta ficha mejora mi estructura. La tomo.',
        // 用途：伊珞麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Mmm, mi descarte cubrió el hueco de tu Chi.',
        // 用途：伊珞麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Curioso, tu pareja esperaba justo ese Pon.',
        // 用途：伊珞麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¿Kan a mi descarte? Recalcularé el peso del Dora.',
        // 用途：伊珞麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan propio por otro Dora. Confías en tu mano.',
        // 用途：伊珞麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita; el valor esperado de tu mano sube.',
        // 用途：伊珞麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi. Deduciré tu espera según tus descartes.',
        // 用途：伊珞麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Je, exacto como predecía mi deducción.',
        // 用途：伊珞麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Curioso, ¿por qué tu espera sale del modelo común?',
        // 用途：伊珞麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Mmm, mis notas y cálculos superan la prueba.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Oye, jugar es como comerciar: de frente! ¡Vamos!',
        // 用途：赛琳麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Pongo mis cartas sobre la mesa, Riichi! ¡Sin truco!',
        // 用途：赛琳麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Buena mercancía en mesa, me la llevo al vuelo!',
        // 用途：赛琳麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Ja, vaya ganga te llevaste con ese Chi!',
        // 用途：赛琳麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¡Pon al instante! ¡Buena mercancía escondes ahí!',
        // 用途：赛琳麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Anda, Kan con mi ficha! ¡Menudo negocio montas!',
        // 用途：赛琳麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Eh, Kan propio! ¡Con otro Dora sube la puja!',
        // 用途：赛琳麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¡Kita tras Kita! ¡Tu mercancía gana valor!',
        // 用途：赛琳麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi de frente? ¡Bien, no te lo pondré fácil!',
        // 用途：赛琳麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Ja, qué gusto! ¡Puntos ganados de forma limpia!',
        // 用途：赛琳麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡Anda, qué mano tan bien escondida llevabas!',
        // 用途：赛琳麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Botín completo! ¡Hoy me lo he pasado en grande!',
      },
      male: {
        // 用途：洛缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hoy guardo la balanza de latón, ¡que hablen los puntos!',
        // 用途：洛缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Esta mano ya pesa lo suyo. Riichi, aquí os espero.',
        // 用途：洛缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Si sueltas tan buen género, lo acepto encantado.',
        // 用途：洛缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Je, mi ficha te allanó el camino para ese Chi.',
        // 用途：洛缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Vaya Pon al vuelo, ya tenías tus cuentas hechas.',
        // 用途：洛缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan con mi ficha... Ahora sí que pesa la balanza.',
        // 用途：洛缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Je, un Kan propio. Apuntas a una mano grande.',
        // 用途：洛缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita fuera... Los Dora ya pesan lo suyo.',
        // 用途：洛缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi primero. Sopesaré bien las fichas seguras.',
        // 用途：洛缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gracias, la verdad es que le había echado el ojo.',
        // 用途：洛缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Je, esta vez me falló la vista. Pago con gusto.',
        // 用途：洛缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primero sin prisas. Otro día os invito a un té.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bah, ¡solo juego porque tenía un hueco! ¡Reparte ya!',
        // 用途：茜梨麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Ya espero, Riichi! ¡No vayas a regalármela!',
        // 用途：茜梨麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¿No la quieres? ¡Pues la cojo a regañadientes!',
        // 用途：茜梨麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Oye, no te serví ese Chi a propósito!',
        // 用途：茜梨麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Bah, ¡me quitas la ficha con Pon! ¡Qué vista!',
        // 用途：茜梨麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡¿Kan con mi ficha?! ¡Seguro que lo haces adrede!',
        // 用途：茜梨麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Bah, ¿y qué si haces Kan? ¡No me asusta otro Dora!',
        // 用途：茜梨麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita más... ¡Qué injusta es tu suerte!',
        // 用途：茜梨麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¡Oye, Riichi antes que yo! ¡No te daré ni una!',
        // 用途：茜梨麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Bah, ¡es normal que gane! ...¡Tampoco estoy feliz!',
        // 用途：茜梨麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡No te la regalé! ¡Solo se me resbaló la ficha!',
        // 用途：茜梨麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡El primer puesto es mío! ¡Cuando quieras revancha!',
      },
      male: {
        // 用途：奥林麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'No olvidé mi promesa de jugar juntos. Adelante.',
        // 用途：奥林麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Por fin llegó la espera que buscaba. Riichi.',
        // 用途：奥林麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Gracias por esa ficha, era justo la que esperaba.',
        // 用途：奥林麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Mi ficha te sirvió justo para cerrar ese Chi.',
        // 用途：奥林麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Llevabas rato esperando esa ficha, buen Pon.',
        // 用途：奥林麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Hiciste Kan con mi descarte. Iré con más cautela.',
        // 用途：奥林麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Un Kan con cuatro propias; esta ronda se mueve.',
        // 用途：奥林麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Cuántos Kita llevas hoy; la suerte te sonríe.',
        // 用途：奥林麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Ya estás en Riichi. Revisaré cada descarte.',
        // 用途：奥林麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Qué bien haber tenido paciencia. Me llevo esta.',
        // 用途：奥林麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Fue un descuido mío, pagaré cada punto debido.',
        // 用途：奥林麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Jugar tranquilos todos juntos vale más que ganar.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Los astros me guían a esta mesa! ¡Barrera, abierta!',
        // 用途：妮娅麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Formación prohibida! ¡En nombre de los astros, Riichi!',
        // 用途：妮娅麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Las estrellas predijeron esta ficha para mí!',
        // 用途：妮娅麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Uuuh, usaste mi ficha con Chi para tu conjuro!',
        // 用途：妮娅麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¡¿Pon a mi ficha?! ¡Mi barrera tiene una brecha!',
        // 用途：妮娅麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡Kan a mi ficha! ¡La magia del Dora se desboca!',
        // 用途：妮娅麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Gah, desatas un Kan propio! ¡Qué gran poder!',
        // 用途：妮娅麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro sello de Kita? ¡Tu aura de Dora deslumbra!',
        // 用途：妮娅麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¡Conjuras Riichi antes! ¡Mi barrera resistirá!',
        // 用途：妮娅麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Fufu, así dicta el destino... ¡Eh, no me alabes!',
        // 用途：妮娅麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡Uaaah, rompiste mi barrera! ¡Olvidé el conjuro!',
        // 用途：妮娅麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Victoria de la maga estelar! ...¡No estoy roja!',
      },
      male: {
        // 用途：赫曼麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ya acomodé al conejito en el bolsillo. Empecemos.',
        // 用途：赫曼麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Qué lindo el pajarito del 1 de bambú... Cof, ¡Riichi!',
        // 用途：赫曼麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Qué dibujo tan fino tiene esa ficha... ¿puedo?',
        // 用途：赫曼麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Mi ficha te valió para Chi, así se anima la mesa.',
        // 用途：赫曼麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¿Pon a mi ficha? No vi venir esa pareja tuya.',
        // 用途：赫曼麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¿Kan con mi ficha? ¡Hasta el conejito tiembla!',
        // 用途：赫曼麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vaya Kan tan limpio, impone verlo en la mesa.',
        // 用途：赫曼麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita más, le da un toque lindo a tu mano.',
        // 用途：赫曼麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? Pondré mis fichas seguras con cuidado.',
        // 用途：赫曼麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡He ganado! Mi conejito del bolsillo también se alegra.',
        // 用途：赫曼麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ay, mis manos grandes tiraron la que no era. Perdón.',
        // 用途：赫曼麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quedé primero... hasta se me empañan los ojos.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Tilín! ¡No soy ninguna niña! ¡Jugaré en serio!',
        // 用途：蜜可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡De puntillas veo toda la mesa! ¡Declaro Riichi!',
        // 用途：蜜可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Eché el ojo a esa ficha escasa, dámela ya!',
        // 用途：蜜可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Vaya, te adelantaste con ese Chi! ¡Buen ojo!',
        // 用途：蜜可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¡¿Pon a la directora?! ¡Mi campanilla te avisa!',
        // 用途：蜜可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡¿Kan con mi ficha?! ¡Esta directora no se rinde!',
        // 用途：蜜可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¡Kan propio y otro Dora! ¡Sube la cotización!',
        // 用途：蜜可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro Kita? ¡Hasta mi campanilla siente envidia!',
        // 用途：蜜可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¡¿Riichi antes que la directora?! ¡No cederé!',
        // 用途：蜜可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Ventas récord! ¡Mejor que vaciar toda la calle!',
        // 用途：蜜可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡Qué rabia! ¡Fue un descuido, no me dejes ganar!',
        // 用途：蜜可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Primer puesto fácil! ¡Haced sonar mi campanilla!',
      },
      male: {
        // 用途：克洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Reloj a cero. Calculemos el rendimiento de esta mesa.',
        // 用途：克洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Me ajusto las gafas... ahora el Riichi da valor óptimo.',
        // 用途：克洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Esta ficha eleva mi eficiencia. La incorporo.',
        // 用途：克洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Chi a mi ficha. Tu ritmo supera mi estimación.',
        // 用途：克洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon a mi ficha. Debo recalcular tu puntuación.',
        // 用途：克洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan a mi ficha. El nuevo Dora dispara el riesgo.',
        // 用途：克洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan propio y otro Dora. Aumenta la volatilidad.',
        // 用途：克洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita. Ya incorporo ese margen al cálculo.',
        // 用途：克洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Ante tu Riichi, la defensa prudente es lo óptimo.',
        // 用途：克洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Mmm, este ingreso entra justo dentro de mi modelo.',
        // 用途：克洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Fallo de baja probabilidad... recalibraré el riesgo.',
        // 用途：克洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primero al cierre. El cálculo preciso nunca falla.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¿Juegas conmigo? Hoy no se va nadie pronto.',
        // 用途：罗莎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. No quitaré ojo a ninguna ficha tuya.',
        // 用途：罗莎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¿No la quieres? Pues ahora es solo mía.',
        // 用途：罗莎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hiciste Chi a mi ficha… cuídala bien.',
        // 用途：罗莎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¿Pon a mi ficha? Seguro que es el destino.',
        // 用途：罗莎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¿Kan con mi ficha y no me devuelves ni una?',
        // 用途：罗莎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Guardar cuatro iguales… qué fiel eres.',
        // 用途：罗莎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro Kita? Me sé todos tus gestos.',
        // 用途：罗莎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? Dime en secreto qué ficha esperas.',
        // 用途：罗莎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Gané! Las fichas vienen a mí, igual que tú.',
        // 用途：罗莎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¿Esperabas la mía? Tómala, solo para ti.',
        // 用途：罗莎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Primera! No te vayas, juguemos otra más.',
      },
      male: {
        // 用途：卢西麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sentaos. Hoy también os ganaré limpiamente.',
        // 用途：卢西麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Jugad sin prisa, el final no cambia.',
        // 用途：卢西麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Me la quedo. Gracias por guardármela.',
        // 用途：卢西麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Buen Chi. Justo pensaba cedértela.',
        // 用途：卢西麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Buen Pon. Ya sé más o menos qué te queda.',
        // 用途：卢西麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¿Kan abierto? Gracias por el nuevo Dora.',
        // 用途：卢西麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Qué Kan tan franco; casi me da pena leerte.',
        // 用途：卢西麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Otro Kita. Tu sonrisa te delata al momento.',
        // 用途：卢西麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? Qué casualidad, sé cuáles evitar.',
        // 用途：卢西麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gané. Perdón, la esperaba desde hace rato.',
        // 用途：卢西麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¿Justo mi ficha? Gran actuación, me rindo.',
        // 用途：卢西麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primero por suerte… si queréis creerlo.',
      },
    },
    house: {
      female: {
        // 用途：琪珂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Llegué! Quien pierda carga mis llaves hoy.',
        // 用途：琪珂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '¡Riichi! ¿Qué ficha espero? ¡No te lo digo!',
        // 用途：琪珂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: '¡Je, je, mía! Tarde para arrepentirse.',
        // 用途：琪珂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¡Oye, mi ficha! Como te siente mal, verás.',
        // 用途：琪珂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '¿Pon? La tiré a propósito… ¡qué va!',
        // 用途：琪珂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¡¿Kan a mi ficha?! ¡Te apunto en mi libreta!',
        // 用途：琪珂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '¿Cuatro ocultas? ¡Escondes mejor que yo!',
        // 用途：琪珂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro Kita? ¿Tienes nortes al por mayor?',
        // 用途：琪珂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '¿Riichi? ¡Pues pasaré ante tus narices!',
        // 用途：琪珂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '¡Gané! ¡Tus puntos se colaron en mi casa!',
        // 用途：琪珂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '¡Ay, caí yo! ¿A que estabas fingiendo?',
        // 用途：琪珂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Primera! ¡Hoy guardo yo vuestras llaves!',
      },
      male: {
        // 用途：诺恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Juego, sí. Pero en la mesa nada de reformas.',
        // 用途：诺恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Mano normal, no como cierto salón.',
        // 用途：诺恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Me la llevo. Por fin alguien pasa algo útil.',
        // 用途：诺恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '¿Chi sin dudarlo ni un segundo? En fin.',
        // 用途：诺恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Qué fácil haces Pon. ¿Soy tu almacén acaso?',
        // 用途：诺恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '¿Kan abierto? Eso es tirar un muro de carga.',
        // 用途：诺恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Cuatro iguales… más orden que en una casa.',
        // 用途：诺恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '¿Otro Kita? Vas a dejar el norte vacío.',
        // 用途：诺恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi, vale. Retiro las fichas de riesgo.',
        // 用途：诺恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gané. Estructura firme y cuentas claras.',
        // 用途：诺恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Di el Ron… haz como si no hubiera pasado.',
        // 用途：诺恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¿Primero? Al fin pasa algo sensato hoy.',
      },
    },
    robot: {
      female: {
        // 用途：穗序麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unidad Espiga en posición. Protocolo Mahjong cargado.',
        // 用途：穗序麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi enviado. Eficiencia de espera en rango óptimo.',
        // 用途：穗序麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Objetivo válido detectado. Ficha añadida a la secuencia.',
        // 用途：穗序麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Descarte reclamado en Chi. Registro actualizado.',
        // 用途：穗序麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Descarte reclamado en Pon. Nivel de amenaza elevado.',
        // 用途：穗序麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Alerta: Kan en descarte. Nuevo Dora recargado.',
        // 用途：穗序麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan propio detectado. Dora actualizado; amenaza alta.',
        // 用途：穗序麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita registrado. Valor esperado de mano incrementado.',
        // 用途：穗序麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi rival recibido. Activando descartes seguros.',
        // 用途：穗序麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Victoria cumplida. Módulo afectivo registra agrado.',
        // 用途：穗序麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ron sufrido archivado. Recalibrando peso defensivo.',
        // 用途：穗序麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partida finalizada. Espiga en 1.er puesto. Datos guardados.',
      },
      male: {
        // 用途：衡尺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unidad Compás en línea. Parámetros de mesa verificados.',
        // 用途：衡尺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai confirmado. Ejecutando Riichi; apuesta de 1000.',
        // 用途：衡尺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Descarte acorde al modelo. Ejecutando combinación.',
        // 用途：衡尺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Evento Chi confirmado. Reevaluando avance en mesa.',
        // 用途：衡尺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Descarte tomado por Pon. Turno alterado; alerta alta.',
        // 用途：衡尺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan abierto detectado. Validando Dora; modo defensa.',
        // 用途：衡尺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan propio detectado. Riesgo Rinshan y Dora anotado.',
        // 用途：衡尺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita confirmado. Recalibrando tope de puntuación.',
        // 用途：衡尺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi confirmado. Bloqueo de descartes de riesgo.',
        // 用途：衡尺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Victoria validada. Resultado del diagnóstico: satisfecho.',
        // 用途：衡尺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Evento de Ron detectado. Ajustando algoritmo seguro.',
        // 用途：衡尺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cómputo final listo. Compás en 1.º. Meta cumplida.',
      },
    },
  },
};
