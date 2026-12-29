// 麻将馆：大厅开局配置、对局牌桌状态、鸣牌与和牌操作、局终与终局结算、日本立直麻将 51 项役种名称与分组，以及全员 30 位角色的牌桌台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；牌桌角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：麻将馆大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Mahjong-Salon',
  // 用途：麻将馆左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Zum Gut',
  // 用途：麻将馆役种一览入口按钮与弹窗标题（宽 92px，14px 字）｜上限：全角 6／半角 12
  rules: 'Yaku-Liste',
  lobby: {
    // 用途：大厅对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Spielerzahl',
    // 用途：大厅四人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Spieler',
    // 用途：大厅三人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode3p: '3 Spieler',
    // 用途：大厅对局长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    lengthLabel: 'Spiellänge',
    // 用途：大厅东风战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthEast: 'Ost-Runde',
    // 用途：大厅半庄战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthSouth: 'Hanchan',
    // 用途：大厅四人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips4p: 'Kuitan · Aka Dora · 25.000 Pkt.',
    // 用途：大厅三人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips3p: 'Kuitan · Aka · Kita · 35.000 Pkt.',
    // 用途：大厅同桌对手区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Gegner am Tisch',
    // 用途：大厅右侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRight: 'Rechts',
    // 用途：大厅对面席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatAcross: 'Gegenüber',
    // 用途：大厅左侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatLeft: 'Links',
    // 用途：大厅对手卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 8
    changeOpponent: 'Wechseln',
    // 用途：大厅随机换一批对手按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Zufallswahl',
    // 用途：大厅底部主开局按钮（宽 260px，16px 字）｜上限：全角 12／半角 24
    startMatch: 'Partie starten',
    // 用途：更换对手弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 24
    pickTitle: 'Gegner wählen',
    // 用途：选择对手列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'Am Tisch',
    // 用途：牌桌与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Du',
    // 用途：大厅入场押金芯片或条目，{amount} 为已格式化金币数（宽 140px，12px 字）｜上限：全角 11／半角 21
    entryFee: 'Einsatz {amount}',
    // 用途：大厅欠账警示标签，{amount} 为已格式化欠账金币数（宽 180px，12px 字）｜上限：全角 15／半角 27
    debtNotice: 'Salonschulden {amount}',
    // 用途：大厅开局总费用提示，{amount} 为押金加欠账总额（宽 160px，13px 字）｜上限：全角 12／半角 22
    totalCost: 'Zu zahlen {amount}',
    // 用途：大厅玩家当前金币余额，{amount} 为已格式化金币数（宽 160px，12px 字）｜上限：全角 13／半角 24
    balance: 'Münzen {amount}',
    // 用途：金币不足以支付入场费与欠账时的开局按钮提示（宽 260px，16px 字）｜上限：全角 12／半角 24
    insufficientCoins: 'Zu wenig Münzen',
    // 用途：大厅金币结算简短规则摘要（宽 280px，11px 字）｜上限：全角 24／半角 44
    feeHint: '1 Pkt. = 1 Münze, Abrechnung am Spielende',
  },
  styles: {
    // 用途：雀友牌风标签：立直强攻（宽 72px，12px 字）｜上限：全角 6／半角 11
    riichiAttack: 'Angriff',
    // 用途：雀友牌风标签：副露速和（宽 72px，12px 字）｜上限：全角 6／半角 11
    openSpeed: 'Schnell',
    // 用途：雀友牌风标签：铁壁守备（宽 72px，12px 字）｜上限：全角 6／半角 11
    ironDefense: 'Abwehr',
    // 用途：雀友牌风标签：大牌追梦（宽 72px，12px 字）｜上限：全角 6／半角 11
    bigHand: 'Große Hand',
    // 用途：雀友牌风标签：攻守兼备（宽 72px，12px 字）｜上限：全角 6／半角 11
    balanced: 'Ausgewogen',
    // 用途：雀友牌风标签：精密算牌（宽 72px，12px 字）｜上限：全角 6／半角 11
    scientific: 'Analytisch',
  },
  difficulty: {
    // 用途：雀友实力档位 1 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d1: 'Neuling',
    // 用途：雀友实力档位 2 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d2: 'Mittel',
    // 用途：雀友实力档位 3 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d3: 'Profi',
    // 用途：雀友实力档位 4 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d4: 'Meister',
  },
  table: {
    // 用途：牌桌中央东风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundEast: 'Ost {n}',
    // 用途：牌桌中央南风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundSouth: 'Süd {n}',
    // 用途：牌桌中央西风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundWest: 'West {n}',
    // 用途：牌桌中央本场数显示，{n} 为连庄本场数（宽 64px，12px 字）｜上限：全角 5／半角 9
    honba: '{n} Honba',
    // 用途：牌桌中央场供立直棒计数，{n} 为棒数（宽 64px，12px 字）｜上限：全角 5／半角 9
    riichiSticks: 'Pot {n}',
    // 用途：牌桌中央牌山剩余张数，{n} 为余牌数（宽 64px，12px 字）｜上限：全角 5／半角 9
    wallLeft: 'Rest {n}',
    // 用途：宝牌指示区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    dora: 'Dora',
    // 用途：结算页里宝牌展示标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    uraDora: 'Ura-Dora',
    // 用途：三麻拔北宝牌区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    kita: 'Kita',
    // 用途：自风与庄家风向标识：东（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind0: 'O',
    // 用途：自风风向标识：南（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind1: 'S',
    // 用途：自风风向标识：西（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind2: 'W',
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
    waitHasYaku: 'Mit Yaku',
    // 用途：待牌浮层无役警示标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    waitNoYaku: 'Ohne Yaku',
    // 用途：待牌浮层单张余牌数，{n} 为剩余枚数（宽 44px，12px 字）｜上限：全角 3／半角 6
    waitRemain: 'x{n}',
    // 用途：雀魂式听牌浮窗标题与悬浮听牌按钮的待牌总剩余枚数，{n} 为总余张（宽 72px，11px 字）｜上限：全角 6／半角 11
    waitTotal: 'Gesamt {n}',
    // 用途：听牌浮窗单张待牌预计番数标签，{n} 为番数（宽 44px，10px 字）｜上限：全角 4／半角 7
    waitHan: '{n} Han',
    // 用途：已听牌状态下悬浮展开听牌浮窗的紧凑按钮短标（宽 28px，12px 字）｜上限：全角 2／半角 4
    tenpaiBadge: 'Ten.',
    // 用途：点击立直后引导选择宣言牌的提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectRiichiTile: 'Stein für Riichi wählen',
    // 用途：轮到玩家切牌时的操作提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectDiscard: 'Stein zum Abwerfen wählen',
    // 用途：牌桌底栏自动和牌开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoWin: 'Auto-Sieg',
    // 用途：牌桌底栏不鸣牌开关按钮（宽 72px，12px 字）｜上限：全角 6／半角 11
    autoNoCall: 'Kein Ruf',
    // 用途：牌桌底栏自动摸切开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoTsumogiri: 'Tsumogiri',
    // 用途：牌桌顶栏主动放弃当前牌局按钮（宽 68px，12px 字）｜上限：全角 4／半角 8
    abandon: 'Aufgeben',
    // 用途：和牌 Cut-In 底部可跳过提示（宽 120px，11px 字）｜上限：全角 10／半角 18
    cutInSkip: 'Tippen: Weiter',
    // 用途：放弃牌局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 12／半角 23
    quitConfirmTitle: 'Partie aufgeben',
    // 用途：放弃牌局二次确认正文（当前非负分），{buyIn} 为入场押金（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBody: 'Bei Aufgabe verfällt dein gesamter Einsatz ({buyIn} Münzen). Wirklich aufgeben?',
    // 用途：放弃牌局二次确认正文（当前负分），{buyIn} 为押金、{penalty} 为负分倒扣额（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBodyNegative: 'Aufgabe: Einsatz ({buyIn}) weg + {penalty} Münzen Abzug (Rest wird Schuld). Aufgeben?',
    // 用途：放弃牌局二次确认主按钮（宽 106px，15px 字）｜上限：全角 6／半角 12
    quitConfirmOk: 'Aufgeben',
    // 用途：多种吃／杠组合可选时的浮层标题（宽 180px，14px 字）｜上限：全角 12／半角 22
    chooseMeld: 'Kombination wählen',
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
    kyuushu: '9 Endsteine',
    // 用途：鸣牌或和牌询问时跳过按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    pass: 'Passen',
    // 用途：取消立直选牌或组合选择按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    cancel: 'Abbrechen',
  },
  result: {
    // 用途：单局结算标题：自摸（宽 240px，20px 字）｜上限：全角 12／半角 22
    tsumoTitle: 'Tsumo-Sieg',
    // 用途：单局结算标题：荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    ronTitle: 'Ron',
    // 用途：单局结算标题：双响荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    doubleRonTitle: 'Doppel-Ron',
    // 用途：单局结算标题：三家和了（宽 240px，20px 字）｜上限：全角 12／半角 22
    tripleRonTitle: 'Remis: Dreifach-Ron',
    // 用途：单局流局结算标题：荒牌流局（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawExhaustive: 'Unentschieden',
    // 用途：单局中途流局标题：九种九牌（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawKyuushu: 'Remis: 9 Endsteine',
    // 用途：单局中途流局标题：四风连打（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuufon: 'Remis: 4 Winde',
    // 用途：单局中途流局标题：四家立直（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuuchaRiichi: 'Remis: 4× Riichi',
    // 用途：单局中途流局标题：四杠散了（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuukaikan: 'Remis: 4× Kan',
    // 用途：和牌结算番符汇总，{han} 为番数、{fu} 为符数（宽 120px，15px 字）｜上限：全角 8／半角 14
    hanFu: '{han} Han {fu} Fu',
    // 用途：役满档位徽章（宽 96px，16px 字）｜上限：全角 6／半角 11
    yakumanTag: 'Yakuman',
    // 用途：两倍役满档位徽章（宽 108px，16px 字）｜上限：全角 6／半角 12
    doubleYakumanTag: 'Doppel-Yakuman',
    // 用途：三倍役满档位徽章（宽 108px，16px 字）｜上限：全角 6／半角 12
    tripleYakumanTag: '3× Yakuman',
    // 用途：满贯档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    mangan: 'Mangan',
    // 用途：跳满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    haneman: 'Haneman',
    // 用途：倍满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    baiman: 'Baiman',
    // 用途：三倍满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    sanbaiman: 'Sanbaiman',
    // 用途：和牌得分与点差显示，{n} 为已格式化点数（宽 120px，15px 字）｜上限：全角 8／半角 14
    pointsUnit: '{n} Pkt.',
    // 用途：单局结算底部进入下一局按钮（宽 160px，15px 字）｜上限：全角 10／半角 18
    nextRound: 'Nächste Runde',
    // 用途：末局结算底部前往终局排行按钮（宽 160px，15px 字）｜上限：全角 10／半角 18
    toFinal: 'Endergebnis',
    // 用途：终局排行弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 22
    finalTitle: 'Endergebnis',
    // 用途：终局顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 8
    rankLabel: 'Platz {n}',
    // 用途：终局弹窗再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Nochmal spielen',
    // 用途：终局弹窗返回麻将馆大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Zur Lobby',
    // 用途：终局弹窗金币结算区块标题（宽 240px，13px 字）｜上限：全角 12／半角 22
    coinTitle: 'Münzabrechnung',
    // 用途：终局金币明细左列：入场押金（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinBuyIn: 'Einsatz',
    // 用途：终局金币明细左列：终局返还（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPayout: 'Auszahlung',
    // 用途：终局金币明细左列：负分倒扣（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPenalty: 'Minusabzug',
    // 用途：终局金币明细左列：记入欠账（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinDebtAdded: 'Neue Schulden',
    // 用途：终局金币明细左列：本局净盈亏（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinNet: 'Nettobilanz',
    // 用途：终局金币明细右列带单位数值，{amount} 为已格式化金额（宽 140px，12px 字）｜上限：全角 11／半角 20
    coinUnit: '{amount} Münzen',
  },
  yaku: {
    // 用途：役种名：立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    riichi: 'Riichi',
    // 用途：役种名：一发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ippatsu: 'Ippatsu',
    // 用途：役种名：门前清自摸和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    menzenTsumo: 'Menzen Tsumo',
    // 用途：役种名：断幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tanyao: 'Tanyao (Nur Mittel)',
    // 用途：役种名：平和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    pinfu: 'Pinfu',
    // 用途：役种名：一杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    iipeikou: 'Iipeikou',
    // 用途：役种名：场风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiRoundWind: 'Rundenwind',
    // 用途：役种名：自风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiSeatWind: 'Platzwind',
    // 用途：役种名：役牌白（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHaku: 'Weißer Drache',
    // 用途：役种名：役牌发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHatsu: 'Grüner Drache',
    // 用途：役种名：役牌中（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiChun: 'Roter Drache',
    // 用途：役种名：岭上开花（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    rinshan: 'Rinshan Kaihou',
    // 用途：役种名：抢杠（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chankan: 'Chankan (Kan-Raub)',
    // 用途：役种名：海底捞月（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    haitei: 'Haitei (Letzt. Zug)',
    // 用途：役种名：河底捞鱼（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    houtei: 'Houtei (Letzt. Wurf)',
    // 用途：役种名：两立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    doubleRiichi: 'Doppel-Riichi',
    // 用途：役种名：七对子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiitoitsu: 'Sieben Paare',
    // 用途：役种名：对对和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    toitoi: 'Toitoi (Drillinge)',
    // 用途：役种名：三暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanankou: '3 Verdeckte Drillinge',
    // 用途：役种名：三色同刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoukou: '3-Farben-Drillinge',
    // 用途：役种名：三杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sankantsu: 'Drei Kans',
    // 用途：役种名：混全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chanta: 'Chanta (Außenhand)',
    // 用途：役种名：混老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honroutou: 'Honroutou',
    // 用途：役种名：一气通贯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ittsu: 'Reine Straße 1–9',
    // 用途：役种名：三色同顺（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoujun: 'Sanshoku (3 Farben)',
    // 用途：役种名：小三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousangen: 'Kleine Drei Drachen',
    // 用途：役种名：混一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honitsu: 'Halbreine Farbe',
    // 用途：役种名：纯全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junchan: 'Junchan',
    // 用途：役种名：两杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryanpeikou: 'Ryanpeikou',
    // 用途：役种名：清一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinitsu: 'Reine Farbe',
    // 用途：役种名：宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    dora: 'Dora',
    // 用途：役种名：赤宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    akaDora: 'Aka-Dora',
    // 用途：役种名：里宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    uraDora: 'Ura-Dora',
    // 用途：役种名：拔北宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kitaDora: 'Kita-Dora',
    // 用途：役种名：天和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tenhou: 'Tenhou (Himmel)',
    // 用途：役种名：地和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiihou: 'Chiihou (Erde)',
    // 用途：役种名：国士无双（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi: 'Dreizehn Waisen',
    // 用途：役种名：四暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankou: '4 Verdeckte Drillinge',
    // 用途：役种名：大三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisangen: 'Große Drei Drachen',
    // 用途：役种名：小四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousuushii: 'Kleine Vier Winde',
    // 用途：役种名：字一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tsuuiisou: 'Nur Trumpfsteine',
    // 用途：役种名：绿一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryuuiisou: 'Alles Grün',
    // 用途：役种名：清老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinroutou: 'Nur Endsteine',
    // 用途：役种名：九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chuuren: 'Neun Tore',
    // 用途：役种名：四杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suukantsu: 'Vier Kans',
    // 用途：役种名：累计役满（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kazoeYakuman: 'Kazoe-Yakuman',
    // 用途：役种名：国士无双十三面（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi13: '13 Waisen (13-fach)',
    // 用途：役种名：四暗刻单骑（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankouTanki: '4 Drillinge (Paar)',
    // 用途：役种名：纯正九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junseiChuuren: 'Reine Neun Tore',
    // 用途：役种名：大四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisuushii: 'Große Vier Winde',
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
    g2y: 'Doppel-Yakuman',
    // 用途：役种一览限制说明标签：门前清限定（宽 88px，12px 字）｜上限：全角 7／半角 13
    closedOnly: 'Nur verdeckt',
    // 用途：役种一览限制说明标签：副露减一番（宽 88px，12px 字）｜上限：全角 7／半角 13
    openDrop: 'Offen −1 Han',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Alle startklar? Die Reihenfolge steht, los geht’s!',
        // 用途：露斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Meine Hand ist sortiert – Riichi! Überlegt gut.',
        // 用途：露斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Genau der Stein fehlte mir, den nehme ich!',
        // 用途：露斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oh, mein Stein macht gleich dein Chi voll!',
        // 用途：露斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Du nimmst ihn per Pon? Dann plan ich neu.',
        // 用途：露斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Direkt ein Kan! Ich behalt Dora im Blick!',
        // 用途：露斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Du machst selbst ein Kan! Jetzt wird’s eng!',
        // 用途：露斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita! Um das Glück beneid ich dich!',
        // 用途：露斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Ich leg erst sichere Steine bereit.',
        // 用途：露斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Alles schön nach Plan gewonnen, läuft wie geschmiert!',
        // 用途：露斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ups, da hab ich einen Schritt übersehen. Geht auf mich.',
        // 用途：露斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sauber organisiert von Anfang bis Ende – Platz eins!',
      },
      male: {
        // 用途：维诺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sitzordnung und Punkte sind geprüft. Auf eine gute Partie.',
        // 用途：维诺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Kein überflüssiger Stein mehr. Ich sage Riichi.',
        // 用途：维诺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Dieser Stein schließt meine Lücke. Den nehme ich.',
        // 用途：维诺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Du rufst Chi darauf. Ich passe mehr auf.',
        // 用途：维诺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Dein Pon auf meinen Stein stört meinen Plan.',
        // 用途：维诺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Gleich ein Kan? Ich prüfe sofort die Abwehr.',
        // 用途：维诺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ein eigenes Kan plus Dora – die Lage kippt.',
        // 用途：维诺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Wieder ein Kita. Ich korrigiere deinen Wert.',
        // 用途：维诺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Du hast Riichi. Ich prüfe jetzt jeden Abwurf.',
        // 用途：维诺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Genau wie vorausberechnet. Die Runde geht an mich.',
        // 用途：维诺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Da habe ich mich leider verrechnet. Entschuldigt.',
        // 用途：维诺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Endstand ohne Fehler geprüft. Eine sehr schöne Partie.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Der Tee ist frisch aufgebrüht, spielen wir in Ruhe.',
        // 用途：瑟菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ich bin im Tenpai – Riichi. Werft mit Bedacht ab.',
        // 用途：瑟菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Verzeihung, dieser Stein passt hervorragend zu mir.',
        // 用途：瑟菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Der Stein gefiel dir wohl – ein schönes Chi.',
        // 用途：瑟菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ach je, du hattest schon ein Paar für Pon?',
        // 用途：瑟菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Sogar ein offenes Kan? Nun bin ich wachsam.',
        // 用途：瑟菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Sogar ein Kan aus der Hand? Es wird ernst.',
        // 用途：瑟菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Schon wieder ein Kita – das Glück mag dich.',
        // 用途：瑟菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'So früh schon Riichi? Ich wähle nun in Ruhe.',
        // 用途：瑟菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Vielen Dank, mit dieser Hand bin ich wirklich zufrieden.',
        // 用途：瑟菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ach je, da habe ich dir genau geholfen. Wie unachtsam.',
        // 用途：瑟菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Danke für die schöne Runde, ein wirklich angenehmer Sieg.',
      },
      male: {
        // 用途：斐洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Na endlich am Tisch! Jetzt messen wir uns richtig!',
        // 用途：斐洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Schau dir diese Prachthand an! Riichi – traust du dich?',
        // 用途：斐洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hehe, genau nach meinem Geschmack! Den schnapp ich mir!',
        // 用途：斐洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Na toll, ich schenk dir glatt ein Chi!',
        // 用途：斐洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hey, du schnappst ihn sofort per Pon!',
        // 用途：斐洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Oha, ein offenes Kan! Bloß kein Rinshan!',
        // 用途：斐洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Oho, ein eigenes Kan! Mit Dora wird’s wild!',
        // 用途：斐洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita! Du häufst ja Dora ohne Ende!',
        // 用途：斐洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Mal sehen, wer von uns zuerst siegt!',
        // 用途：斐洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Stark! Hab ich nicht gesagt, dass diese Hand sitzt?',
        // 用途：斐洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tss, Lücke erwischt! Nächste Runde schenk ich nichts!',
        // 用途：斐洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, Platz eins gehört mir! Bald wieder eine Runde!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Das Lämmchen feuert mich an, heute gebe ich alles!',
        // 用途：米绒麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Schaut mal, ich hab Riichi! Passt gut auf!',
        // 用途：米绒麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Oh, auf genau diesen Stein warte ich schon ewig!',
        // 用途：米绒麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oh, mein Stein ist ja sofort dein Chi!',
        // 用途：米绒麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Huch? Mein Stein lag kaum da, schon ein Pon!',
        // 用途：米绒麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Whoa, ein Kan! Sogar das Lämmchen erschrickt!',
        // 用途：米绒麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ui, vier Stück zum Kan! Mehr Dora kommt!',
        // 用途：米绒麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Hui, wieder Kita? Wo kommen all die Dora her?',
        // 用途：米绒麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Oh nein, du hast Riichi! Ich spiel sicher!',
        // 用途：米绒麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hihi, gewonnen! Das Lämmchen freut sich auch!',
        // 用途：米绒麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Oh nein, warum hab ich bloß den gefährlichen abgeworfen!',
        // 用途：米绒麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Juhu! Erster Platz, das Lämmchen hat Glück gebracht!',
      },
      male: {
        // 用途：塔珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Immer mit der Ruhe, sortieren wir gemütlich los.',
        // 用途：塔珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Die Hand liegt gut, ich probier mal ein Riichi.',
        // 用途：塔珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Prima, den Stein kann ich gut gebrauchen.',
        // 用途：塔珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Na schau, mein Stein passt zu deinem Chi.',
        // 用途：塔珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Alles klar, dein Paar macht daraus ein Pon.',
        // 用途：塔珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Oho, ein Kan damit? Da passe ich jetzt auf.',
        // 用途：塔珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Schau an, ein eigenes Kan. Jetzt wird’s bunt.',
        // 用途：塔珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Wieder Kita – bei dir läuft es heute rund.',
        // 用途：塔珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Oh, schon Riichi? Ich bleib erst mal sicher.',
        // 用途：塔珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, tatsächlich gezogen! Heute hab ich ein gutes Händchen.',
        // 用途：塔珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Oh, voll reingelaufen? Macht nichts, gut gelesen.',
        // 用途：塔珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gemütlich gespielt und trotzdem Erster. Sehr entspannt.',
      },
    },
    field: {
      female: {
        // 用途：莉芙麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Spielen ist wie Keimlinge pflegen – ganz ohne Eile.',
        // 用途：莉芙麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Meine Hand ist endlich herangereift. Riichi.',
        // 用途：莉芙麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Schau, der Stein schließt genau die Lücke.',
        // 用途：莉芙麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Kaum abgelegt, schon holst du dir das Chi.',
        // 用途：莉芙麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Mein Stein per Pon weg... ich war unachtsam.',
        // 用途：莉芙麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein Kan? Ein neuer Dora-Stein macht nervös.',
        // 用途：莉芙麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ein eigenes Kan... auf einmal wird es still.',
        // 用途：莉芙麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita – die Dora sprießen richtig.',
        // 用途：莉芙麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Du hast Riichi... ich prüf die Abwürfe genau.',
        // 用途：莉芙麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Nach geduldigem Warten fühlt sich der Sieg gut an.',
        // 用途：莉芙麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ach, ich war kurz unaufmerksam. Wie schade.',
        // 用途：莉芙麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Reich wie eine gute Herbsternte – ein toller Tag.',
      },
      male: {
        // 用途：芮可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Jeder Stein zählt – hier wird nichts verschwendet!',
        // 用途：芮可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tausend Punkte werf ich nicht umsonst hin. Riichi!',
        // 用途：芮可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Zu schade zum Wegwerfen, den heb ich mir auf!',
        // 用途：芮可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Tss, ich schenk dir ein Chi! So ein Verlust.',
        // 用途：芮可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Mein guter Stein per Pon weg! Ich halt dicht.',
        // 用途：芮可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Direkt ein Kan?! Bleib mir weg mit viel Dora!',
        // 用途：芮可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Noch ein Kan mit Dora – gleich wird’s teuer!',
        // 用途：芮可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Schon wieder Kita! Warum kriegst nur du Dora?',
        // 用途：芮可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Von meinen Punkten kriegst du nichts!',
        // 用途：芮可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Sparsames Rechnen zahlt sich aus. Die Runde ist mein!',
        // 用途：芮可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tss, so viele Punkte einfach weg – das tut weh.',
        // 用途：芮可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Kein einziger Punkt vergeudet, alles sicher eingefahren!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '...Ich sitze. Wir können anfangen.',
        // 用途：诺珥麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '...Tenpai. Riichi.',
        // 用途：诺珥麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Den Stein nehme ich.',
        // 用途：诺珥麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '...Mein Stein wurde dein Chi.',
        // 用途：诺珥麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '...Du rufst Pon. Ich passe auf.',
        // 用途：诺珥麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '...Direkt ein Kan. Jetzt wird’s gefährlich.',
        // 用途：诺珥麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '...Ein Kan. Ich merke mir den Dora-Stein.',
        // 用途：诺珥麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '...Noch ein Kita. Du sammelst viel Dora.',
        // 用途：诺珥麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '...Du hast Riichi. Ich werfe sicher ab.',
        // 用途：诺珥麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '...Gezogen. Diese Runde ist meine.',
        // 用途：诺珥麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '...Den Zug habe ich übersehen.',
        // 用途：诺珥麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '...Erster Platz. Das hat heute Spaß gemacht.',
      },
      male: {
        // 用途：赛穆麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mauer und Punkte sind geprüft. Spielen wir ordentlich.',
        // 用途：赛穆麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai zweifelsfrei bestätigt. Riichi.',
        // 用途：赛穆麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Dieser Stein passt zu meinem Kurs. Ich nehme ihn.',
        // 用途：赛穆麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Du holst ein Chi daraus. Das war zu leicht.',
        // 用途：赛穆麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Du rufst Pon. Ich prüfe die Abwürfe neu.',
        // 用途：赛穆麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Direkt ein Kan. Jetzt wird die Lage ernst.',
        // 用途：赛穆麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Selbst ein Kan samt Dora. Die Gefahr steigt.',
        // 用途：赛穆麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita zählt. Deine Hand wird gefährlich.',
        // 用途：赛穆麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Du sagst Riichi. Ich gehe sofort in Abwehr.',
        // 用途：赛穆麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Solide Arbeit zahlt sich aus. Die Runde geht an mich.',
        // 用途：赛穆麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Eine Lücke in meiner Abwehr. Ich zahle.',
        // 用途：赛穆麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ohne grobe Fehler durchgezogen. Ich bin zufrieden.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mal sehen, wer heute öfter gewinnt! Ich schenk dir nichts!',
        // 用途：缇澜麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Großer Fang am Haken! Riichi – wer hält dagegen?',
        // 用途：缇澜麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Meiner! Niemand holt das Netz schneller ein!',
        // 用途：缇澜麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'He, mein Stein als Chi weg – dein Glück!',
        // 用途：缇澜麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Du schnappst ihn per Pon weg! Ziemlich fix!',
        // 用途：缇澜麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Direkt ein Kan! Den Kampf nehm ich gern an!',
        // 用途：缇澜麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'He, ein Kan! Du gehst wohl voll aufs Ganze!',
        // 用途：缇澜麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Wieder Kita? Mich schreckt dein Dora nicht!',
        // 用途：缇澜麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Na und, Riichi! Ich weiche nicht zurück!',
        // 用途：缇澜麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Klasse! Besser als ein randvolles Fischernetz!',
        // 用途：缇澜麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Mist, genau in deine Hand! Das hol ich mir zurück!',
        // 用途：缇澜麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, Platz eins! Lust auf eine Revanche?',
      },
      male: {
        // 用途：泊恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Na, Tisch frei! Wer verliert, darf nicht jammern!',
        // 用途：泊恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Diese Hand segelt mit Rückenwind. Riichi!',
        // 用途：泊恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Der Stein trieb direkt vors Boot – fisch ich mir!',
        // 用途：泊恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Kaum werf ich den Köder aus, rufst du Chi?',
        // 用途：泊恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Oha, du angelst ihn per Pon! Scharfes Auge!',
        // 用途：泊恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Auweia, ein Kan! Bitte kein Rinshan jetzt!',
        // 用途：泊恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Oho, eigenes Kan! Du machst wohl hohe Wellen!',
        // 用途：泊恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita gezogen – der Wind weht voll für dich!',
        // 用途：泊恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi! Ich umschiffe lieber deine Klippen!',
        // 用途：泊恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, danke schön! Ging runter wie Butter!',
        // 用途：泊恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hoppla, da bin ich voll in dein Netz gesegelt!',
        // 用途：泊恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Feierabend! Demnächst geb ich Grillfisch aus!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Zack, zack! Fangen wir flott an!',
        // 用途：芮塔麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Maße stimmen exakt – Riichi! Nicht trödeln, spiel!',
        // 用途：芮塔麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Genau das Teil hat gefehlt. Meins!',
        // 用途：芮塔麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Na gut, mein Stein passt genau zum Chi!',
        // 用途：芮塔麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hey, fix per Pon abgefangen! Du bist schnell!',
        // 用途：芮塔麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Tss, direkt ein Kan! Dann leg ich Tempo zu!',
        // 用途：芮塔麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hui, ein Kan! Deine Hand hat ja Gewicht!',
        // 用途：芮塔麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita! Du häufst Dora richtig fix!',
        // 用途：芮塔麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Schon Riichi? Na gut, ich mach jetzt Tempo!',
        // 用途：芮塔麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Kurz und sauber! In einem Zug durchgezogen!',
        // 用途：芮塔麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tss, zu hastig abgeworfen. Mein Fehler!',
        // 用途：芮塔麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Erledigt, sauber Platz eins geholt! Weiter geht’s!',
      },
      male: {
        // 用途：柯斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Das ist wie Holzhandwerk – gehen wir Schritt für Schritt.',
        // 用途：柯斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Jede Gruppe ist fein geschliffen. Ich sage Riichi.',
        // 用途：柯斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Dieser Zapfen passt genau, ich übernehme ihn.',
        // 用途：柯斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Mein Stein schließt dein Chi – passt genau.',
        // 用途：柯斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Dein Paar wartete auf Pon? Ich war zu eilig.',
        // 用途：柯斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein Kan mit meinem Stein... ich bleibe ruhig.',
        // 用途：柯斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Sauberes Kan – deine Hand ist solide gebaut.',
        // 用途：柯斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Ein weiteres Kita. Diese Runde hat Gewicht.',
        // 用途：柯斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Du sagst Riichi. Ich spiele jetzt behutsam.',
        // 用途：柯斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Mit sauberer Vorarbeit kommt der Sieg von allein.',
        // 用途：柯斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Da war ich wohl etwas zu ungeduldig.',
        // 用途：柯斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Eine ruhige, runde Partie. Der erste Platz freut mich.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Der Tisch ist blitzblank gewischt. Nehmt gern Platz.',
        // 用途：塞菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Alle Störsteine sind aussortiert. Ich sage Riichi.',
        // 用途：塞菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Ein makelloser Stein, er passt perfekt.',
        // 用途：塞菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Mein Störstein passt dir also für dein Chi.',
        // 用途：塞菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Dein Pon auf meinen Stein stört meinen Takt.',
        // 用途：塞菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein Kan auf meinen Abwurf... ich mache dicht.',
        // 用途：塞菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Eigenes Kan plus Dora – die Luft wird dick.',
        // 用途：塞菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Wieder ein Kita. So viel Dora ist lästig.',
        // 用途：塞菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Du hast Riichi. Gefährliches bleibt bei mir.',
        // 用途：塞菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Eine tadellos reine Hand. Eine Freude anzusehen.',
        // 用途：塞菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ein Fremdkörper hat sich eingeschlichen... mein Fehler.',
        // 用途：塞菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Durchweg saubere Bilanz. Das Ergebnis gefällt mir.',
      },
      male: {
        // 用途：诺铎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Schau genau hin, heute zeig ich dir echtes Handwerk!',
        // 用途：诺铎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Perfekte Hitze – Riichi! Mal sehen, ob du das hältst!',
        // 用途：诺铎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Ein Stein erster Güte, den nehm ich!',
        // 用途：诺铎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hmpf, mein Stein ging dir glatt ins Chi.',
        // 用途：诺铎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Du wagst ein Pon gegen mich? Nicht übel.',
        // 用途：诺铎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Mutig, ein Kan damit! Zeig, was du kannst!',
        // 用途：诺铎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hmpf, ein Kan! Du baust wohl was Großes!',
        // 用途：诺铎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita? Viel Glück – reicht das auch?',
        // 用途：诺铎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Gut so – zeig mal, ob dein Werk hält!',
        // 用途：诺铎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, siehst du? So baut man eine ordentliche Hand!',
        // 用途：诺铎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hmpf, gut abgepasst. Diesmal erkenn ich’s an.',
        // 用途：诺铎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, echte Kunst hält stand! Platz eins ist mein!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Klick – alle Punkte durchgezählt. Legen wir los!',
        // 用途：薇珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Bilanz steht – Riichi! Wer patzt, zahlt drauf!',
        // 用途：薇珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Oh, perfekter Nachschub fürs Lager. Meiner!',
        // 用途：薇珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oho, kaum ausgebucht, schon dein Chi – flink!',
        // 用途：薇珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Klick – du holst ihn per Pon! Ist verbucht!',
        // 用途：薇珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Direkt ein Kan? Mehr Dora, doppeltes Risiko!',
        // 用途：薇珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Klick – ein Kan! Der Einsatz wächst gewaltig!',
        // 用途：薇珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Oho, noch ein Kita? Dein Dora-Lager platzt!',
        // 用途：薇珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Ich zahl dir bestimmt keine Zeche!',
        // 用途：薇珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Klick – dieser Posten passt aufs Haar in die Kasse!',
        // 用途：薇珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Mist, ein Minus in der Bilanz! Das wurmt mich!',
        // 用途：薇珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Voller Erfolg! Bei der Endzählung bin ich vorn!',
      },
      male: {
        // 用途：米昂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ähm... meine Steine liegen ordentlich. Gutes Spiel.',
        // 用途：米昂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Entschuldigung, ich hab Tenpai... ich sage Riichi.',
        // 用途：米昂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Ähm, den Stein brauche ich gerade, ich nehme ihn.',
        // 用途：米昂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ähm... mein Stein wurde wohl dein Chi.',
        // 用途：米昂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Oh, ein Pon... mein Rhythmus ist ganz weg.',
        // 用途：米昂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Oh je, ein Kan durch mich... ich bin nervös.',
        // 用途：米昂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Nanu, einfach ein Kan... noch ein Dora-Stein.',
        // 用途：米昂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Ähm, noch ein Kita... das gibt viele Punkte.',
        // 用途：米昂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Plötzlich Riichi... ich suche sichere Steine.',
        // 用途：米昂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Nanu, ich habe wirklich gewonnen? Ganz warme Hände.',
        // 用途：米昂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tut mir leid, ich war so aufs Sortieren konzentriert.',
        // 用途：米昂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ich bin Erster geworden... das freut mich riesig.',
      },
    },
    research: {
      female: {
        // 用途：芙缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Wow, wie viele Kombinationen es gibt! Fangen wir an!',
        // 用途：芙缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Beste Wartechance berechnet – Riichi! Was kommt wohl?',
        // 用途：芙缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Schau, damit prüfe ich meine neue Spielidee!',
        // 用途：芙缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oh, dir fehlte genau mein Stein fürs Chi?',
        // 用途：芙缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Huch, gleich ein Pon? Welches Yaku baust du?',
        // 用途：芙缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Whoa, ein Kan! Welcher Dora-Stein kommt wohl?',
        // 用途：芙缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Wow, vier Stück zum Kan! Kommt ein Rinshan?',
        // 用途：芙缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Wow, wieder Kita! Die Dreier-Regel ist toll!',
        // 用途：芙缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Ich decke ab und rate dein Warten!',
        // 用途：芙缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Super! Dieses Muster muss sofort ins Notizbuch!',
        // 用途：芙缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Nanu, darauf hast du gewartet? Verrat mir deinen Trick!',
        // 用途：芙缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Experiment geglückt! Dafür gibt’s einen großen Stern!',
      },
      male: {
        // 用途：伊珞麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hm, ich nutze diese Partie für meine Effizienztheorie.',
        // 用途：伊珞麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Den Abwürfen nach hat Riichi jetzt höchste Chance.',
        // 用途：伊珞麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Moment, dieser Stein verbessert die Struktur. Meiner.',
        // 用途：伊珞麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hm, mein Stein schließt wohl genau dein Chi.',
        // 用途：伊珞麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Seltsam, dein Paar passte exakt zum Pon.',
        // 用途：伊珞麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein Kan damit? Ich rechne Dora neu durch.',
        // 用途：伊珞麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Eigenes Kan... du bist dir wohl sehr sicher.',
        // 用途：伊珞麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Wieder ein Kita. Dein Handwert steigt stark.',
        // 用途：伊珞麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi... ich leite dein Warten gleich her.',
        // 用途：伊珞麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hm, exakt wie meine Herleitung ergeben hat.',
        // 用途：伊珞麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Seltsam... warum weicht dein Warten vom Modell ab?',
        // 用途：伊珞麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hm, meine Notizen halten der Praxis stand.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hey, beim Spiel wie im Handel: offen und ehrlich!',
        // 用途：赛琳麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ich zeig Flagge – Riichi! Hier wird nichts versteckt!',
        // 用途：赛琳麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Gute Ware auf dem Tisch schnapp ich mir sofort!',
        // 用途：赛琳麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ha, mein Stein als Chi – dein Schnäppchen!',
        // 用途：赛琳麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Kaum raus, schon Pon! Du hast gute Ware!',
        // 用途：赛琳麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Oho, ein Kan damit! Was ein großes Geschäft!',
        // 用途：赛琳麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'He, eigenes Kan! Mehr Dora bringt Schwung!',
        // 用途：赛琳麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Ein Kita nach dem andern – echt edle Ware!',
        // 用途：赛琳麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Direkt Riichi? Fair! Ich schenk dir nichts!',
        // 用途：赛琳麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, herrlich! Redlich verdiente Punkte!',
        // 用途：赛琳麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Oha, geschickt verborgen! Hätte ich fast übersehen!',
        // 用途：赛琳麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Voller Gewinn! Heute hatte ich den meisten Spaß!',
      },
      male: {
        // 用途：洛缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Die Messingwaage bleibt heute weg – die Punkte zählen.',
        // 用途：洛缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Die Hand hat genug Gewicht. Riichi – ich warte mal.',
        // 用途：洛缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Wenn du so gute Ware freigibst, greif ich gern zu.',
        // 用途：洛缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Heh, mein Stein serviert dir dein Chi.',
        // 用途：洛缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Oho, gleich ein Pon? Du hast vorausgeplant.',
        // 用途：洛缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein offenes Kan – die Waage kippt gewaltig.',
        // 用途：洛缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Heh, ein Kan – du zielst wohl hoch hinaus.',
        // 用途：洛缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita – stattliche Dora-Rechnung.',
        // 用途：洛缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Du zeigst Mut mit Riichi. Ich wäge sicher ab.',
        // 用途：洛缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Danke, ehrlich gesagt hatte ich die längst im Blick.',
        // 用途：洛缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Heh, da hab ich mich verschätzt. Fair verloren.',
        // 用途：洛缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ohne Hast auf Platz eins. Bald geb ich einen Tee aus.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Pah, ich hab nur zufällig Zeit! Also los, austeilen!',
        // 用途：茜梨麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ich warte – Riichi! Wirf mir bloß keinen Unsinn hin!',
        // 用途：茜梨麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Willst du den nicht? Na gut, dann nehm ich ihn halt!',
        // 用途：茜梨麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'He, das Chi war sicher kein Geschenk von mir!',
        // 用途：茜梨麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pah, du klaust ihn per Pon? Ganz schön flink!',
        // 用途：茜梨麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Was, ein Kan damit?! Das war doch Absicht!',
        // 用途：茜梨麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Pah, ein Kan? Mehr Dora juckt mich nicht!',
        // 用途：茜梨麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Schon wieder Kita... dein Glück ist unfair!',
        // 用途：茜梨麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'He, vor mir Riichi?! Ich geb dir kein Ron!',
        // 用途：茜梨麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Pah, war doch klar! ...Ich freu mich doch gar nicht!',
        // 用途：茜梨麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Das war keine Absicht! Mir ist nur der Stein entglitten!',
        // 用途：茜梨麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Platz eins ist meiner! Revanche gibt’s jederzeit!',
      },
      male: {
        // 用途：奥林麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mein Versprechen für diese Runde hab ich gehalten. Bitte.',
        // 用途：奥林麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Endlich mein gewünschtes Warten. Ich sage Riichi.',
        // 用途：奥林麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Danke für den Stein, genau auf den hab ich gehofft.',
        // 用途：奥林麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Mein Stein verhilft rechts genau zum Chi.',
        // 用途：奥林麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Du hast auf ihn gewartet – ein starkes Pon.',
        // 用途：奥林麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein offenes Kan. Ich spiele ab jetzt bedacht.',
        // 用途：奥林麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ein eigenes Kan – die Runde nimmt Fahrt auf.',
        // 用途：奥林麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Wieder ein Kita – das Glück ist bei dir.',
        // 用途：奥林麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Du hast Riichi. Ich prüfe nun doppelt genau.',
        // 用途：奥林麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gut, dass ich geduldig geblieben bin. Diese Runde ist mein.',
        // 用途：奥林麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Da war ich unachtsam. Ich zahle die Punkte voll.',
        // 用途：奥林麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Eine friedliche Runde mit allen ist schöner als der Sieg.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Die Sterne wiesen mir diesen Platz! Barriere, entfesselt!',
        // 用途：妮娅麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Verbotener Kreis vollendet! Im Namen der Sterne: Riichi!',
        // 用途：妮娅麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Die Sterne sagten mir diesen Stein voraus! Meiner!',
        // 用途：妮娅麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ugh, mein Stein schließt deinen Chi-Kreis!',
        // 用途：妮娅麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Was?! Per Pon geschnappt? Die Barriere leckt!',
        // 用途：妮娅麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein Kan durch mich?! Die Dora-Magie tobt los!',
        // 用途：妮娅麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Ugh, ein Kan aus eigener Kraft! Starke Magie!',
        // 用途：妮娅麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Das Kita-Siegel erwacht! Zu viel Dora-Glanz!',
        // 用途：妮娅麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Ein Riichi-Zauber?! Mein Schild hält stand!',
        // 用途：妮娅麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Huhu, das Werk des Schicksals... He, lob mich nicht!',
        // 用途：妮娅麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Uaaah, die Barriere ist gefallen! Schutzspruch vergessen!',
        // 用途：妮娅麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sieg für die Sternenmagierin! ...Ich werde nicht rot!',
      },
      male: {
        // 用途：赫曼麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mein Häschen sitzt bequem in der Tasche. Los geht’s.',
        // 用途：赫曼麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Der kleine Vogel auf 1 Bambus... Ähm, ich sage Riichi.',
        // 用途：赫曼麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Was für ein zartes Muster... darf ich den nehmen?',
        // 用途：赫曼麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Mein Stein für dein Chi – richtig lebendig.',
        // 用途：赫曼麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ein Pon? Dein Paar habe ich ganz übersehen.',
        // 用途：赫曼麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Oh, ein Kan? Mein Häschen bangt richtig mit.',
        // 用途：赫曼麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Oh, was für ein sauberes Kan – beeindruckend.',
        // 用途：赫曼麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Ein Kita dazu – wie eine hübsche Schleife.',
        // 用途：赫曼麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Ich leg sichere Steine ganz sacht ab.',
        // 用途：赫曼麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Ich hab gewonnen! Das Häschen freut sich bestimmt mit.',
        // 用途：赫曼麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Oh je, meine großen Hände haben danebengegriffen. Sorry.',
        // 用途：赫曼麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ich bin Erster... da werden mir fast die Augen feucht.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Klingeling! Ich bin kein Kind! Die Chefin spielt ernst!',
        // 用途：蜜可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Auf Zehenspitzen seh ich den ganzen Tisch! Riichi!',
        // 用途：蜜可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Diesen raren Stein hab ich sofort erspäht – her damit!',
        // 用途：蜜可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Oho, mein Stein für dein Chi? Gutes Auge!',
        // 用途：蜜可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon gegen die Chefin?! Die Glocke warnt dich!',
        // 用途：蜜可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Was, ein Kan?! Die Chefin gibt niemals auf!',
        // 用途：蜜可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Whoa, ein Kan! Die Kurse schießen hoch!',
        // 用途：蜜可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita?! Meine Glocke wird neidisch!',
        // 用途：蜜可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi vor der Chefin?! Nicht mit mir!',
        // 用途：蜜可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Ausverkauft! Noch besser als ein voller Markttag!',
        // 用途：蜜可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Grrr! Nur ein Versehen – wehe, du schonst mich!',
        // 用途：蜜可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Locker Platz eins! Läutet die Siegesglocke!',
      },
      male: {
        // 用途：克洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Taschenuhr auf null. Berechnen wir den Ertrag am Tisch.',
        // 用途：克洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Rückt die Brille zurecht – jetzt bringt Riichi Bestwert.',
        // 用途：克洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Dieser Stein hebt meine Effizienz deutlich. Eingepflegt.',
        // 用途：克洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Dein Chi kommt schneller als berechnet.',
        // 用途：克洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Du rufst Pon. Ich berechne deinen Wert neu.',
        // 用途：克洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein Kan plus Dora – mein Risikowert steigt.',
        // 用途：克洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Eigenes Kan plus Dora – die Varianz steigt.',
        // 用途：克洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Erneutes Kita. Der Zuschlag ist eingepreist.',
        // 用途：克洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Du sagst Riichi. Abwehr minimiert das Risiko.',
        // 用途：克洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hm, dieser Punktgewinn liegt exakt in meinem Modell.',
        // 用途：克洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Unwahrscheinlicher Treffer... ich justiere das Risiko nach.',
        // 用途：克洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Rang eins im Abschluss. Präzise Rechnung enttäuscht nie.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Du spielst mit mir? Heute geht keiner früh!',
        // 用途：罗莎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi! Ich beobachte jeden deiner Steine.',
        // 用途：罗莎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Den willst du nicht? Dann gehört er mir!',
        // 用途：罗莎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ein Chi auf mich … behandel ihn gut, ja?',
        // 用途：罗莎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon auf mich! Ist das nicht Schicksal?',
        // 用途：罗莎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Mein Stein im Kan – gibst du nichts her?',
        // 用途：罗莎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vier Steine ganz für dich? Wie treu!',
        // 用途：罗莎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Schon wieder Kita? Ich merk mir alles!',
        // 用途：罗莎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Verrätst du mir leise deinen Stein?',
        // 用途：罗莎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Sieg! Gute Steine und du – alle bei mir!',
        // 用途：罗莎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Du wolltest meinen? Nimm ihn – nur für dich.',
        // 用途：罗莎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Platz eins! Bleib noch, noch eine Runde!',
      },
      male: {
        // 用途：卢西麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Nimm Platz. Ich gewinne heut ganz fair.',
        // 用途：卢西麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Nur zu – die Wege ähneln sich eh.',
        // 用途：卢西麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Den nehm ich. Danke fürs Aufbewahren.',
        // 用途：卢西麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Wohl bekomm’s. Genau den wollt ich geben.',
        // 用途：卢西麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Gutes Pon. Dein Restblatt kenn ich schon.',
        // 用途：卢西麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Offenes Kan? Mutig. Danke fürs neue Dora.',
        // 用途：卢西麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'So ein mutiges Kan? Ich les kaum noch mit.',
        // 用途：卢西麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita. Dein Lächeln verrät mehr.',
        // 用途：卢西麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Wie passend – ich kenn die Fallen.',
        // 用途：卢西麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gewonnen. Pardon, ich wart seit drei Zügen.',
        // 用途：卢西麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ausgerechnet der … gut gespielt, Chapeau.',
        // 用途：卢西麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Knapp Platz eins. Wenn ihr’s Zufall nennt.',
      },
    },
    house: {
      female: {
        // 用途：琪珂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bin da! Wer verliert, trägt meine Schlüssel!',
        // 用途：琪珂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi! Rate mal, was fehlt – sag ich nicht!',
        // 用途：琪珂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hehe, der ist mein! Bereuen bringt nichts!',
        // 用途：琪珂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'He, ein Chi?! Hoffentlich kein Bauchweh!',
        // 用途：琪珂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon?! Den warf ich extra ab … na, denkste!',
        // 用途：琪珂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein Kan auf mich?! Das schreib ich mir auf!',
        // 用途：琪珂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vier heimlich gesammelt? Besser als ich!',
        // 用途：琪珂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Schon wieder Kita?! Gibt’s die im Dutzend?',
        // 用途：琪珂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi? Ich schleich mich an dir vorbei!',
        // 用途：琪珂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Sieg! Tür nicht zu – die Punkte sind mein!',
        // 用途：琪珂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hä, reingefallen?! Hast du nur geblufft?',
        // 用途：琪珂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Platz eins! Eure Schlüssel hüt heut ich!',
      },
      male: {
        // 用途：诺恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ich spiel mit. Aber kein Wort über Deko.',
        // 用途：诺恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Solide – anders als manche Deko.',
        // 用途：诺恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Den nehm ich. Endlich was Brauchbares.',
        // 用途：诺恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Chi ohne Zögern? Na gut, bitte sehr.',
        // 用途：诺恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Flottes Pon. Bin ich hier das Lager?',
        // 用途：诺恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ein Kan? Riskant wie ’ne tragende Wand raus.',
        // 用途：诺恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vier gleiche? Ordentlicher als jedes Zimmer.',
        // 用途：诺恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Noch ein Kita? Bald wohnt keiner im Norden.',
        // 用途：诺恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi. Gut, ich pack riskante Steine weg.',
        // 用途：诺恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Gewonnen. Stabil, klar – nichts zu meckern.',
        // 用途：诺恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Reingelaufen … den Stein streichen wir.',
        // 用途：诺恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Erster? Immerhin läuft heute mal was rund.',
      },
    },
    robot: {
      female: {
        // 用途：穗序麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Einheit Suixu platziert. Mahjong-Protokoll geladen.',
        // 用途：穗序麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi-Meldung gesendet. Warteeffizienz im Optimum.',
        // 用途：穗序麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Gültiges Rufziel erkannt. Stein in Handsequenz integriert.',
        // 用途：穗序麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Chi auf Abwurf rechts erkannt. Ruf-Log aktualisiert.',
        // 用途：穗序麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon auf Abwurf erfasst. Drilling-Risiko erhöht.',
        // 用途：穗序麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Warnung: Kan auf Abwurf. Dora-Daten neu geladen.',
        // 用途：穗序麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Fremdes Kan erkannt. Dora aktualisiert, Risiko hoch.',
        // 用途：穗序麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita-Aktion erfasst. Erwarteter Han-Wert erhöht.',
        // 用途：穗序麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fremdes Riichi empfangen. Modus: sichere Abwürfe.',
        // 用途：穗序麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Siegbedingung erfüllt. Affektmodul vermerkt Freude.',
        // 用途：穗序麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ron-Verlust archiviert. Abwehrgewichtung neu kalibriert.',
        // 用途：穗序麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partie beendet. Suixu auf Platz 1. Daten gespeichert.',
      },
      male: {
        // 用途：衡尺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Einheit Hengchi online. Tischparameter verifiziert.',
        // 用途：衡尺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai bestätigt. Riichi ausgeführt; 1000 Pkt. Einsatz.',
        // 用途：衡尺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Abwurf entspricht Modell. Ruf-Umordnung wird ausgeführt.',
        // 用途：衡尺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Chi-Ereignis bestätigt. Tempo rechts neu berechnet.',
        // 用途：衡尺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon auf Abwurf. Zugfolge geändert, Warnstufe erhöht.',
        // 用途：衡尺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Kan auf Abwurf. Dora-Prüfung aktiv, Abwehrmodus ein.',
        // 用途：衡尺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Fremd-Kan registriert. Rinshan- und Dora-Risiko aktiv.',
        // 用途：衡尺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita-Dora bestätigt. Wertmodell wird neu kalibriert.',
        // 用途：衡尺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Fremd-Riichi bestätigt. Hochrisiko-Filter aktiviert.',
        // 用途：衡尺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Siegprüfung bestanden. Diagnosebefund: erfreut.',
        // 用途：衡尺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ron-Ereignis registriert. Sicherheitsformel wird korrigiert.',
        // 用途：衡尺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Endbilanz fertig. Hengchi auf Platz 1. Zielwert erreicht.',
      },
    },
  },
};
