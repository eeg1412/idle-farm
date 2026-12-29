// 麻将馆：大厅开局配置、对局牌桌状态、鸣牌与和牌操作、局终与终局结算、日本立直麻将 51 项役种名称与分组，以及全员 30 位角色的牌桌台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；牌桌角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：麻将馆大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Mahjong Evi',
  // 用途：麻将馆左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Çiftliğe dön',
  // 用途：麻将馆役种一览入口按钮与弹窗标题（宽 92px，14px 字）｜上限：全角 6／半角 12
  rules: 'Yaku Listesi',
  lobby: {
    // 用途：大厅对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Oyuncu Sayısı',
    // 用途：大厅四人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Oyuncu',
    // 用途：大厅三人麻将模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode3p: '3 Oyuncu',
    // 用途：大厅对局长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    lengthLabel: 'Oyun Süresi',
    // 用途：大厅东风战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthEast: 'Doğu Turu',
    // 用途：大厅半庄战按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    lengthSouth: 'Hanchan',
    // 用途：大厅四人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips4p: 'Kuitan · Aka Dora · 25.000 puan',
    // 用途：大厅三人麻将规则摘要条（宽 280px，12px 字）｜上限：全角 23／半角 42
    ruleChips3p: 'Kuitan · Aka · Kita · 35.000 puan',
    // 用途：大厅同桌对手区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Masa Rakipleri',
    // 用途：大厅右侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRight: 'Sağ',
    // 用途：大厅对面席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatAcross: 'Karşı',
    // 用途：大厅左侧席位标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatLeft: 'Sol',
    // 用途：大厅对手卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 8
    changeOpponent: 'Değiştir',
    // 用途：大厅随机换一批对手按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Rastgele seç',
    // 用途：大厅底部主开局按钮（宽 260px，16px 字）｜上限：全角 12／半角 24
    startMatch: 'Oyuna Başla',
    // 用途：更换对手弹窗标题（宽 240px，18px 字）｜上限：全角 12／半角 24
    pickTitle: 'Rakip Seç',
    // 用途：选择对手列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'Masada',
    // 用途：牌桌与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Sen',
    // 用途：大厅入场押金芯片或条目，{amount} 为已格式化金币数（宽 140px，12px 字）｜上限：全角 11／半角 21
    entryFee: 'Depozito {amount}',
    // 用途：大厅欠账警示标签，{amount} 为已格式化欠账金币数（宽 180px，12px 字）｜上限：全角 15／半角 27
    debtNotice: 'Salon borcu {amount}',
    // 用途：大厅开局总费用提示，{amount} 为押金加欠账总额（宽 160px，13px 字）｜上限：全角 12／半角 22
    totalCost: 'Ödenecek {amount}',
    // 用途：大厅玩家当前金币余额，{amount} 为已格式化金币数（宽 160px，12px 字）｜上限：全角 13／半角 24
    balance: 'Altın {amount}',
    // 用途：金币不足以支付入场费与欠账时的开局按钮提示（宽 260px，16px 字）｜上限：全角 12／半角 24
    insufficientCoins: 'Yetersiz Altın',
    // 用途：大厅金币结算简短规则摘要（宽 280px，11px 字）｜上限：全角 24／半角 44
    feeHint: '1 puan = 1 altın, maç sonunda hesaplanır',
  },
  styles: {
    // 用途：雀友牌风标签：立直强攻（宽 72px，12px 字）｜上限：全角 6／半角 11
    riichiAttack: 'Saldırgan',
    // 用途：雀友牌风标签：副露速和（宽 72px，12px 字）｜上限：全角 6／半角 11
    openSpeed: 'Hızlı Açış',
    // 用途：雀友牌风标签：铁壁守备（宽 72px，12px 字）｜上限：全角 6／半角 11
    ironDefense: 'Savunma',
    // 用途：雀友牌风标签：大牌追梦（宽 72px，12px 字）｜上限：全角 6／半角 11
    bigHand: 'Büyük El',
    // 用途：雀友牌风标签：攻守兼备（宽 72px，12px 字）｜上限：全角 6／半角 11
    balanced: 'Dengeli',
    // 用途：雀友牌风标签：精密算牌（宽 72px，12px 字）｜上限：全角 6／半角 11
    scientific: 'Analitik',
  },
  difficulty: {
    // 用途：雀友实力档位 1 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d1: 'Acemi',
    // 用途：雀友实力档位 2 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d2: 'Orta',
    // 用途：雀友实力档位 3 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d3: 'Uzman',
    // 用途：雀友实力档位 4 徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    d4: 'Usta',
  },
  table: {
    // 用途：牌桌中央东风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundEast: 'Doğu {n}',
    // 用途：牌桌中央南风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundSouth: 'Güney {n}',
    // 用途：牌桌中央西风场局数显示，{n} 为局数（宽 72px，14px 字）｜上限：全角 5／半角 9
    roundWest: 'Batı {n}',
    // 用途：牌桌中央本场数显示，{n} 为连庄本场数（宽 64px，12px 字）｜上限：全角 5／半角 9
    honba: '{n} Honba',
    // 用途：牌桌中央场供立直棒计数，{n} 为棒数（宽 64px，12px 字）｜上限：全角 5／半角 9
    riichiSticks: 'Bahis {n}',
    // 用途：牌桌中央牌山剩余张数，{n} 为余牌数（宽 64px，12px 字）｜上限：全角 5／半角 9
    wallLeft: 'Kalan {n}',
    // 用途：宝牌指示区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    dora: 'Dora',
    // 用途：结算页里宝牌展示标签（宽 56px，12px 字）｜上限：全角 4／半角 8
    uraDora: 'Ura Dora',
    // 用途：三麻拔北宝牌区标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    kita: 'Kita',
    // 用途：自风与庄家风向标识：东（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind0: 'D',
    // 用途：自风风向标识：南（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind1: 'G',
    // 用途：自风风向标识：西（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind2: 'B',
    // 用途：自风风向标识：北（宽 24px，13px 字）｜上限：全角 1／半角 2
    wind3: 'K',
    // 用途：听牌提示与手牌上方振听警示徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    furiten: 'Furiten',
    // 用途：立直状态徽章（宽 48px，12px 字）｜上限：全角 4／半角 7
    riichiBadge: 'Riichi',
    // 用途：流局展示与听牌提示标签：听牌（宽 48px，13px 字）｜上限：全角 3／半角 6
    tenpai: 'Tenpai',
    // 用途：流局展示标签：未听（宽 48px，13px 字）｜上限：全角 3／半角 6
    noten: 'Noten',
    // 用途：待牌浮层有役状态标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    waitHasYaku: 'Yaku var',
    // 用途：待牌浮层无役警示标签（宽 48px，12px 字）｜上限：全角 4／半角 7
    waitNoYaku: 'Yaku yok',
    // 用途：待牌浮层单张余牌数，{n} 为剩余枚数（宽 44px，12px 字）｜上限：全角 3／半角 6
    waitRemain: 'x{n}',
    // 用途：雀魂式听牌浮窗标题与悬浮听牌按钮的待牌总剩余枚数，{n} 为总余张（宽 72px，11px 字）｜上限：全角 6／半角 11
    waitTotal: 'Toplam {n}',
    // 用途：听牌浮窗单张待牌预计番数标签，{n} 为番数（宽 44px，10px 字）｜上限：全角 4／半角 7
    waitHan: '{n} Han',
    // 用途：已听牌状态下悬浮展开听牌浮窗的紧凑按钮短标（宽 28px，12px 字）｜上限：全角 2／半角 4
    tenpaiBadge: 'Ten.',
    // 用途：点击立直后引导选择宣言牌的提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectRiichiTile: 'Riichi için atılacak taşı seç',
    // 用途：轮到玩家切牌时的操作提示条（宽 240px，13px 字）｜上限：全角 18／半角 33
    selectDiscard: 'Atmak için bir taş seç',
    // 用途：牌桌底栏自动和牌开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoWin: 'Oto Kazanç',
    // 用途：牌桌底栏不鸣牌开关按钮（宽 72px，12px 字）｜上限：全角 6／半角 11
    autoNoCall: 'Çağrısız',
    // 用途：牌桌底栏自动摸切开关按钮（宽 78px，12px 字）｜上限：全角 6／半角 11
    autoTsumogiri: 'Tsumogiri',
    // 用途：牌桌顶栏主动放弃当前牌局按钮（宽 68px，12px 字）｜上限：全角 4／半角 8
    abandon: 'Çekil',
    // 用途：和牌 Cut-In 底部可跳过提示（宽 120px，11px 字）｜上限：全角 10／半角 18
    cutInSkip: 'Geçmek için dokun',
    // 用途：放弃牌局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 12／半角 23
    quitConfirmTitle: 'Maçtan Çekil',
    // 用途：放弃牌局二次确认正文（当前非负分），{buyIn} 为入场押金（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBody: 'Çekilirsen tüm depoziton ({buyIn} altın) yanar. Çekilmek istediğine emin misin?',
    // 用途：放弃牌局二次确认正文（当前负分），{buyIn} 为押金、{penalty} 为负分倒扣额（宽 256px，15px 字）｜上限：每行全角 16／半角 29，最多 3 行
    quitConfirmBodyNegative: 'Depozito ({buyIn}) yanar, eksi puan için {penalty} altın düşülür (eksiği borç). Çekil?',
    // 用途：放弃牌局二次确认主按钮（宽 106px，15px 字）｜上限：全角 6／半角 12
    quitConfirmOk: 'Çekil',
    // 用途：多种吃／杠组合可选时的浮层标题（宽 180px，14px 字）｜上限：全角 12／半角 22
    chooseMeld: 'Kombinasyon Seç',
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
    kyuushu: '9 Uç Taş',
    // 用途：鸣牌或和牌询问时跳过按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    pass: 'Pas',
    // 用途：取消立直选牌或组合选择按钮（宽 64px，15px 字）｜上限：全角 4／半角 7
    cancel: 'İptal',
  },
  result: {
    // 用途：单局结算标题：自摸（宽 240px，20px 字）｜上限：全角 12／半角 22
    tsumoTitle: 'Tsumo Galibiyeti',
    // 用途：单局结算标题：荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    ronTitle: 'Ron',
    // 用途：单局结算标题：双响荣和（宽 240px，20px 字）｜上限：全角 12／半角 22
    doubleRonTitle: 'Çifte Ron',
    // 用途：单局结算标题：三家和了（宽 240px，20px 字）｜上限：全角 12／半角 22
    tripleRonTitle: 'Üçlü Ron Berabere',
    // 用途：单局流局结算标题：荒牌流局（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawExhaustive: 'Taş Bitti Berabere',
    // 用途：单局中途流局标题：九种九牌（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawKyuushu: '9 Uç Taş Berabere',
    // 用途：单局中途流局标题：四风连打（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuufon: '4 Rüzgâr Berabere',
    // 用途：单局中途流局标题：四家立直（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuuchaRiichi: '4 Riichi Berabere',
    // 用途：单局中途流局标题：四杠散了（宽 240px，20px 字）｜上限：全角 12／半角 22
    drawSuukaikan: '4 Kan Berabere',
    // 用途：和牌结算番符汇总，{han} 为番数、{fu} 为符数（宽 120px，15px 字）｜上限：全角 8／半角 14
    hanFu: '{han} Han {fu} Fu',
    // 用途：役满档位徽章（宽 96px，16px 字）｜上限：全角 6／半角 11
    yakumanTag: 'Yakuman',
    // 用途：两倍役满档位徽章（宽 108px，16px 字）｜上限：全角 6／半角 12
    doubleYakumanTag: 'Çifte Yakuman',
    // 用途：三倍役满档位徽章（宽 108px，16px 字）｜上限：全角 6／半角 12
    tripleYakumanTag: 'Üçlü Yakuman',
    // 用途：满贯档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    mangan: 'Mangan',
    // 用途：跳满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    haneman: 'Haneman',
    // 用途：倍满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    baiman: 'Baiman',
    // 用途：三倍满档位标签（宽 80px，16px 字）｜上限：全角 5／半角 9
    sanbaiman: 'Sanbaiman',
    // 用途：和牌得分与点差显示，{n} 为已格式化点数（宽 120px，15px 字）｜上限：全角 8／半角 14
    pointsUnit: '{n} puan',
    // 用途：单局结算底部进入下一局按钮（宽 160px，15px 字）｜上限：全角 10／半角 18
    nextRound: 'Sonraki El',
    // 用途：末局结算底部前往终局排行按钮（宽 160px，15px 字）｜上限：全角 10／半角 18
    toFinal: 'Final Sonucu',
    // 用途：终局排行弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 22
    finalTitle: 'Final Sonucu',
    // 用途：终局顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 8
    rankLabel: '{n}. Sıra',
    // 用途：终局弹窗再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Tekrar Oyna',
    // 用途：终局弹窗返回麻将馆大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Lobiye Dön',
    // 用途：终局弹窗金币结算区块标题（宽 240px，13px 字）｜上限：全角 12／半角 22
    coinTitle: 'Altın Hesabı',
    // 用途：终局金币明细左列：入场押金（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinBuyIn: 'Depozito',
    // 用途：终局金币明细左列：终局返还（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPayout: 'Maç Sonu İade',
    // 用途：终局金币明细左列：负分倒扣（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinPenalty: 'Eksi Kesinti',
    // 用途：终局金币明细左列：记入欠账（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinDebtAdded: 'Borca Yazılan',
    // 用途：终局金币明细左列：本局净盈亏（宽 110px，12px 字）｜上限：全角 8／半角 15
    coinNet: 'Net Kâr/Zarar',
    // 用途：终局金币明细右列带单位数值，{amount} 为已格式化金额（宽 140px，12px 字）｜上限：全角 11／半角 20
    coinUnit: '{amount} altın',
  },
  yaku: {
    // 用途：役种名：立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    riichi: 'Riichi',
    // 用途：役种名：一发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ippatsu: 'Ippatsu',
    // 用途：役种名：门前清自摸和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    menzenTsumo: 'Kapalı Tsumo',
    // 用途：役种名：断幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tanyao: 'Tanyao (Basitler)',
    // 用途：役种名：平和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    pinfu: 'Pinfu',
    // 用途：役种名：一杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    iipeikou: 'Iipeikou',
    // 用途：役种名：场风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiRoundWind: 'Tur Rüzgârı',
    // 用途：役种名：自风牌（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiSeatWind: 'Koltuk Rüzgârı',
    // 用途：役种名：役牌白（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHaku: 'Beyaz Ejderha',
    // 用途：役种名：役牌发（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiHatsu: 'Yeşil Ejderha',
    // 用途：役种名：役牌中（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    yakuhaiChun: 'Kırmızı Ejderha',
    // 用途：役种名：岭上开花（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    rinshan: 'Rinshan Kaihou',
    // 用途：役种名：抢杠（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chankan: 'Chankan (Kan Çalma)',
    // 用途：役种名：海底捞月（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    haitei: 'Haitei (Son Çekiş)',
    // 用途：役种名：河底捞鱼（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    houtei: 'Houtei (Son Atış)',
    // 用途：役种名：两立直（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    doubleRiichi: 'Çifte Riichi',
    // 用途：役种名：七对子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiitoitsu: 'Yedi Çift',
    // 用途：役种名：对对和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    toitoi: 'Toitoi (Hep Üçlü)',
    // 用途：役种名：三暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanankou: '3 Kapalı Üçlü',
    // 用途：役种名：三色同刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoukou: '3 Renk Üçlü',
    // 用途：役种名：三杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sankantsu: 'Üç Kan',
    // 用途：役种名：混全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chanta: 'Chanta (Dış Grup)',
    // 用途：役种名：混老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honroutou: 'Honroutou',
    // 用途：役种名：一气通贯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ittsu: '1–9 Düz Seri',
    // 用途：役种名：三色同顺（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    sanshokuDoujun: 'Sanshoku (3 Renk)',
    // 用途：役种名：小三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousangen: 'Küçük Üç Ejderha',
    // 用途：役种名：混一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    honitsu: 'Yarım Renk',
    // 用途：役种名：纯全带幺九（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junchan: 'Junchan',
    // 用途：役种名：两杯口（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryanpeikou: 'Ryanpeikou',
    // 用途：役种名：清一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinitsu: 'Saf Tek Renk',
    // 用途：役种名：宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    dora: 'Dora',
    // 用途：役种名：赤宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    akaDora: 'Aka Dora',
    // 用途：役种名：里宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    uraDora: 'Ura Dora',
    // 用途：役种名：拔北宝牌（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kitaDora: 'Kita Dora',
    // 用途：役种名：天和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tenhou: 'Tenhou (Gök Eli)',
    // 用途：役种名：地和（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chiihou: 'Chiihou (Yer Eli)',
    // 用途：役种名：国士无双（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi: 'On Üç Yetim',
    // 用途：役种名：四暗刻（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankou: '4 Kapalı Üçlü',
    // 用途：役种名：大三元（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisangen: 'Büyük Üç Ejderha',
    // 用途：役种名：小四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    shousuushii: 'Küçük Dört Rüzgâr',
    // 用途：役种名：字一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    tsuuiisou: 'Sadece Onur',
    // 用途：役种名：绿一色（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    ryuuiisou: 'Tam Yeşil',
    // 用途：役种名：清老头（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chinroutou: 'Sadece Uç Taş',
    // 用途：役种名：九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    chuuren: 'Dokuz Kapı',
    // 用途：役种名：四杠子（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suukantsu: 'Dört Kan',
    // 用途：役种名：累计役满（结算行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kazoeYakuman: 'Kazoe Yakuman',
    // 用途：役种名：国士无双十三面（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    kokushi13: '13 Yetim (13 Bekl.)',
    // 用途：役种名：四暗刻单骑（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    suuankouTanki: '4 Üçlü (Çift Bekl.)',
    // 用途：役种名：纯正九莲宝灯（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    junseiChuuren: 'Saf Dokuz Kapı',
    // 用途：役种名：大四喜（结算与役种表行左列，宽 160px，14px 字）｜上限：全角 11／半角 20
    daisuushii: 'Büyük Dört Rüzgâr',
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
    g2y: 'Çifte Yakuman',
    // 用途：役种一览限制说明标签：门前清限定（宽 88px，12px 字）｜上限：全角 7／半角 13
    closedOnly: 'Sadece kapalı',
    // 用途：役种一览限制说明标签：副露减一番（宽 88px，12px 字）｜上限：全角 7／半角 13
    openDrop: 'Açık −1 Han',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Herkes yerleşti mi? Sıra hazır, hadi başlayalım!',
        // 用途：露斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Elimi düzene soktum, Riichi! Acele taş atmayın.',
        // 用途：露斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Tam eksik kalan taştı, bunu ben alıyorum.',
        // 用途：露斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Aman, az önce attığım taşla tam Chi yaptın!',
        // 用途：露斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Bunu Pon mu yaptın? Sıramı baştan kurmalıyım.',
        // 用途：露斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Bununla direkt Kan mı?! Yeni Dora’ya dikkat!',
        // 用途：露斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kendi elinden Kan açtın! Masa bir anda gerildi!',
        // 用途：露斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita ile Dora ekledin, şansın imrendiriyor.',
        // 用途：露斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi mi? Önce güvenli taşlarımı sıraya koyayım.',
        // 用途：露斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Adım adım kazandım, bugün şansım tıkırında!',
        // 用途：露斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Eyvah, bir adımı atladım. Bu benim hatam.',
        // 用途：露斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Her şeyi yerli yerine oturttum, birincilik benim!',
      },
      male: {
        // 用途：维诺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Oturma düzeni ve puanları kontrol ettim. İyi oyunlar.',
        // 用途：维诺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Elimde fazlalık kalmadı. Riichi ilan ediyorum.',
        // 用途：维诺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taş dizilimi tamamlıyor, alıyorum.',
        // 用途：维诺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Bu taşla Chi yaptın, daha dikkatli olmalıyım.',
        // 用途：维诺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Attığım taşı Pon yaptın, planım biraz şaştı.',
        // 用途：维诺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Attığım taşla Kan açtın. Savunmamı yenilemeliyim.',
        // 用途：维诺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan açıp yeni Dora çıkardın, belirsizlik arttı.',
        // 用途：维诺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita ile bir Han daha geldi, puanını not alayım.',
        // 用途：维诺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ilan ettin. Her taşımı tek tek tartmalıyım.',
        // 用途：维诺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Tam planladığım gibi gelişti. Bu eli kazandım.',
        // 用途：维诺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Kendi hesabımda hata yaptım, kusura bakmayın.',
        // 用途：维诺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Final puanları eksiksiz. Çok keyifli bir oyundu.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Çay yeni demlendi, acele etmeden oynayalım.',
        // 用途：瑟菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai oldum, Riichi. Taş atarken dikkatli olun.',
        // 用途：瑟菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Müsaadenizle, bu taş tam işime yarıyor.',
        // 用途：瑟菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Bu taş tam gönlüne göreymiş, Chi yapıverdin.',
        // 用途：瑟菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Demek çiftini tutup bu taşla Pon bekliyordun?',
        // 用途：瑟菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan açtın, artık dikkatli olmalıyım.',
        // 用途：瑟菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kendi elinden Kan açtın, oyunun ağırlığı arttı.',
        // 用途：瑟菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita yaptın, bugün tüm şans senden yana.',
        // 用途：瑟菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Hemen Riichi mi? Sakinleşip dikkatle seçeyim.',
        // 用途：瑟菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Elinize sağlık, bu elden ben de çok memnun kaldım.',
        // 用途：瑟菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Aman, tam istediğin taşı verdim. Dalgınlığıma geldi.',
        // 用途：瑟菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Eşlik ettiğiniz için sağ olun, çok zarif bir zaferdi.',
      },
      male: {
        // 用途：斐洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sonunda masaya oturdun! Şöyle sıkı bir maç yapalım!',
        // 用途：斐洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Şu dev ele iyi bak, Riichi! Var mısın kapışmaya?',
        // 用途：斐洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hehe, tam gönlümden geçen taş! Çekinmeden aldım!',
        // 用途：斐洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Vay, bu taşla sana bedava Chi hediye ettim!',
        // 用途：斐洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hey, taşıma göz koymuşsun! Şipşak Pon yaptın!',
        // 用途：斐洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Yok artık, taşımla direkt Kan! Rinshan olmasın!',
        // 用途：斐洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vay, kendin Kan açtın! Yeni Dora oyunu kızıştırdı!',
        // 用途：斐洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Bir Kita daha! Dora’ların benden bile coşkulu!',
        // 用途：斐洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ha? Bakalım hangimiz önce kazanacak!',
        // 用途：斐洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Harika! Bu el tutar demiştim, değil mi?',
        // 用途：斐洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tüh, açığımı yakaladın! Gelecek elde affetmem!',
        // 用途：斐洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, zirve benim! Yakında yine toplanalım!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Kuzucuk da beni destekliyor, bugün coşacağım!',
        // 用途：米绒麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Bak bak, Riichi yaptım! Herkes dikkat etsin!',
        // 用途：米绒麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Vay, bu taşı ne zamandır bekliyordum, ver onu!',
        // 用途：米绒麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Aa, yeni attığım taşı ne çabuk Chi yaptın!',
        // 用途：米绒麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ha? Taşım yere değer değmez Pon mu yaptın!',
        // 用途：米绒麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Vaaay, taşımla Kan açtın! Kuzucuk bile ürktü!',
        // 用途：米绒麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vay, dörtleyip Kan açtın! Yeni Dora geliyor!',
        // 用途：米绒麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine mi Kita yaptın? Dora’ların durmadan artıyor!',
        // 用途：米绒麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Olamaz, ilk sen Riichi yaptın! Güvenli taş lazım!',
        // 用途：米绒麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hihi, kazandım! Kuzucuk bile seviniyor!',
        // 用途：米绒麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Eyvah, ben o tehlikeli taşı niye attım ki!',
        // 用途：米绒麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Harika! Birinci oldum, kuzucuğun payı büyük!',
      },
      male: {
        // 用途：塔珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Acele yok, taşları dizip ağırdan oynayalım.',
        // 用途：塔珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Elim güzel oturdu, bir Riichi deyip şansımı deneyeyim.',
        // 用途：塔珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Güzel, bu taş tam işime yaradı, alayım.',
        // 用途：塔珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Attığım taşla tam Chi yaptın, iyi denk geldi.',
        // 用途：塔珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Elinde çift varmış, taşımla tam Pon yaptın.',
        // 用途：塔珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Öylesine attığım taşla Kan açtın, dikkat edeyim.',
        // 用途：塔珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vay, kendin Kan açtın, bu el giderek şenleniyor.',
        // 用途：塔珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Bir Kita daha geldi, bugün elin pek uğurluymuş.',
        // 用途：塔珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Önce sen Riichi yaptın ha? Sağlam bir taş seçeyim.',
        // 用途：塔珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, gerçekten geldi! Bugün elim uğurluymuş.',
        // 用途：塔珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Vay, buna mı vurdun? Sorun değil, gözün keskin.',
        // 用途：塔珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Yavaş yavaş oynayıp birinci oldum, ne rahat maçtı.',
      },
    },
    field: {
      female: {
        // 用途：莉芙麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bu oyun fide büyütmek gibi, sabırla oynayalım.',
        // 用途：莉芙麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Elim sonunda filizlendi. Riichi diyorum.',
        // 用途：莉芙麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bak, bu taş boşluğu tam dolduruyor, alıyorum.',
        // 用途：莉芙麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Az önce bıraktığım taşı hemen Chi yaptın.',
        // 用途：莉芙麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Attığım taşla Pon yaptın, bir an dalmışım.',
        // 用途：莉芙麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan açtın, yeni Dora beni gerdi.',
        // 用途：莉芙麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Dörtleyip Kan açtın, masa bir anda sessizleşti.',
        // 用途：莉芙麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita yaptın, taze filiz gibi Dora artıyor.',
        // 用途：莉芙麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi yaptın... Masaya dikkatle bakmalıyım.',
        // 用途：莉芙麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Sabırla bekleyip kazanmak insana huzur veriyor.',
        // 用途：莉芙麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ah, bir an dalıp atılan taşları kaçırdım.',
        // 用途：莉芙麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Bereketli bir güz hasadı gibi, bugün şanslıyım.',
      },
      male: {
        // 用途：芮可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Her taşı idareli kullan, sakın israf etme!',
        // 用途：芮可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Bin puanı boşa atmam. Bu el biter, Riichi!',
        // 用途：芮可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'İyi taşı ortada bırakmak yazık, ben toplarım.',
        // 用途：芮可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hay aksi, attığım gibi Chi yaptın, yazık oldu!',
        // 用途：芮可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'İyi taşımı bedava Pon yaptın, sıkı tutmalıyım.',
        // 用途：芮可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla Kan mı açtın?! Yeni Dora insaflı çıksın!',
        // 用途：芮可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kendin Kan açıp Dora çevirdin, fark büyüyecek!',
        // 用途：芮可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita ile Dora! Bütün şans sana mı aktı?',
        // 用途：芮可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ha? Puanım kıymetli, benden alamazsın!',
        // 用途：芮可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hesaplı oynamak boşa gitmedi, bu el benim!',
        // 用途：芮可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tüh, onca puan uçup gitti, içim yandı valla.',
        // 用途：芮可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Tek puan ziyan etmedim, hepsi ambara girdi!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '...Oturdum. Başlayabiliriz.',
        // 用途：诺珥麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '...Tenpai. Riichi.',
        // 用途：诺珥麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'O taşı alıyorum.',
        // 用途：诺珥麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: '...Az önceki taşımla Chi yaptın.',
        // 用途：诺珥麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: '...Taşımla Pon yaptın. Dikkat etmeliyim.',
        // 用途：诺珥麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: '...Taşımla Kan açtın. Bu el tehlikeli oldu.',
        // 用途：诺珥麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: '...Kan açtın. Yeni Dora’ya dikkat edeceğim.',
        // 用途：诺珥麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: '...Bir Kita daha. Dora sayın iyice arttı.',
        // 用途：诺珥麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: '...Riichi yaptın. Güvenli taş seçeceğim.',
        // 用途：诺珥麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: '...Çektim. Bu el benim.',
        // 用途：诺珥麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: '...O taşı iyi göremedim.',
        // 用途：诺珥麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '...Birinciyim. Bugün eğlendim.',
      },
      male: {
        // 用途：赛穆麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Duvarı ve puanları kontrol ettim. Kuralınca oynayalım.',
        // 用途：赛穆麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai kesinleşti. Riichi ilan ediyorum.',
        // 用途：赛穆麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taş planıma uyuyor. Alıyorum.',
        // 用途：赛穆麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Bu taşla Chi yaptın. Fazla kolay verdim.',
        // 用途：赛穆麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Taşımı Pon yaptın. Masayı daha sıkı izlemeliyim.',
        // 用途：赛穆麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan açtın. Oyun sertleşiyor.',
        // 用途：赛穆麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan açıp yeni Dora çıkardın. Risk seviyesi arttı.',
        // 用途：赛穆麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita Dora eklendi. Bu elin değeri hafife alınmaz.',
        // 用途：赛穆麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi yaptın. Savunmaya geçip güvenli taş ararım.',
        // 用途：赛穆麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Sağlam oyun karşılığını verir. Bu eli aldım.',
        // 用途：赛穆麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Savunmamda açık verdim. Puanı öderim.',
        // 用途：赛穆麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Büyük hata yapmadan bitirdim, sonuçtan memnunum.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bakalım bugün kim çok kazanacak! Hiç acımam!',
        // 用途：缇澜麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Büyük balık takıldı! Riichi, cesareti olan atsın!',
        // 用途：缇澜麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taş benim! Ağı benden hızlı toplayan yok!',
        // 用途：缇澜麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hey, taşımla bedava Chi yaptın, şanslısın!',
        // 用途：缇澜麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Taşımı yarı yolda Pon yaptın! Elin çabukmuş!',
        // 用途：缇澜麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan mı! Bu meydan okumaya varım!',
        // 用途：缇澜麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hey, kendin Kan açtın! Büyük bir iş peşindesin!',
        // 用途：缇澜麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine mi Kita? Birkaç Dora beni hiç korkutmaz!',
        // 用途：缇澜麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi mi? Geri adım atmam, kafa kafaya kapışalım!',
        // 用途：缇澜麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Oh be! Dolu bir ağ çekmekten bile keyifli!',
        // 用途：缇澜麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Kahretsin, sana verdim! Sonraki elde rövanş!',
        // 用途：缇澜麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, birincilik benim! Rövanşa var mısın?',
      },
      male: {
        // 用途：泊恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hey, masa açıldı! Kaybeden ağlamasın ha!',
        // 用途：泊恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Bu el sakin deniz gibi akıyor. Riichi!',
        // 用途：泊恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taş teknemin yanına vurdu, çekip alayım.',
        // 用途：泊恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Vay, yemi atar atmaz hemen Chi diye kaptın ha?',
        // 用途：泊恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Elimden çıkar çıkmaz Pon yaptın, gözün keskin!',
        // 用途：泊恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Oho, taşımla direkt Kan! Bir de Rinshan yapma!',
        // 用途：泊恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vay, sessizce Kan açtın! Büyük dalga mı geliyor?',
        // 用途：泊恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita üstüne Kita, bugün rüzgâr hep senden yana!',
        // 用途：泊恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ha! Kayalıklara körlemesine dalmam artık!',
        // 用途：泊恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, eyvallah! Ne rahat bir eldi öyle!',
        // 用途：泊恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Eyvah, teknem dosdoğru senin ağına daldı!',
        // 用途：泊恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Paydos! Bir gün herkese ızgara balık benden!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Elinizi çabuk tutun, tempolu başlayalım!',
        // 用途：芮塔麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Ölçüler tamam, Riichi! Oyalanma, at bakalım!',
        // 用途：芮塔麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hah, tam eksik parça buydu. Aldım gitti!',
        // 用途：芮塔麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'İyi, yeni attığım taşla tam Chi yaptın!',
        // 用途：芮塔麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Hey, anında kapıp Pon yaptın! Tempon iyiymiş!',
        // 用途：芮塔麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan ha! Ben de hızlanmalıyım!',
        // 用途：芮塔麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vay, kendin Kan açıp Dora çevirdin, elin sağlam!',
        // 用途：芮塔麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Bir Kita daha, Dora’ları ne çabuk topladın!',
        // 用途：芮塔麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Hemen Riichi ha? Ben de hızlanırım, oyalanmak yok!',
        // 用途：芮塔麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Temiz ve hızlı! Bir çırpıda eli kapattım!',
        // 用途：芮塔麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Tüh, aceleden yanlış attım. Benim dikkatsizliğim!',
        // 用途：芮塔麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Tamamdır, tertemiz birincilik! Yenisine geçelim!',
      },
      male: {
        // 用途：柯斐麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bu oyun marangozluk gibidir, adım adım gidelim.',
        // 用途：柯斐麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Her parçayı özenle yonttum. Riichi diyorum.',
        // 用途：柯斐麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taşın geçmesi tam oturdu, alıyorum.',
        // 用途：柯斐麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Taşım serini tam tamamladı, güzel Chi oldu.',
        // 用途：柯斐麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Çiftin hazırmış, Pon yaptın. Biraz acele ettim.',
        // 用途：柯斐麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan açtın, sakin kalmalıyım.',
        // 用途：柯斐麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Sağlam bir Kan açtın, elini özenle kurmuşsun.',
        // 用途：柯斐麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Bir Kita daha yaptın, bu elin yükü ağır olacak.',
        // 用途：柯斐麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Önce Riichi yaptın, durulup güvenli taş seçeyim.',
        // 用途：柯斐麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Temeli sağlam atınca kazanç kendiliğinden gelir.',
        // 用途：柯斐麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Biraz acele edip açık bıraktım galiba.',
        // 用途：柯斐麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sağlam bir oyun oldu, birinci olmaya sevindim.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Masayı pırıl pırıl sildim. Buyurun, oturun.',
        // 用途：塞菈麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Gereksiz her taşı ayıkladım. Riichi diyorum.',
        // 用途：塞菈麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Tertemiz bir taş, elime kusursuz uyuyor.',
        // 用途：塞菈麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Attığım fazla taşla kolayca Chi yaptın.',
        // 用途：塞菈麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Attığım taşı Pon yaptın, tüm ritmim bozuldu.',
        // 用途：塞菈麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan... Savunmayı sıkı tutmalıyım.',
        // 用途：塞菈麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kendin Kan açıp Dora çevirdin, masa iyice gerildi.',
        // 用途：塞菈麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita. Dora’lar yükseldikçe iş çetinleşiyor.',
        // 用途：塞菈麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi dedin. Tek bir riskli taş bile atmam.',
        // 用途：塞菈麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Pürüzsüz, düzenli bir el. Bakması bile ferah.',
        // 用途：塞菈麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Araya bozuk taş karışmış... benim hatam.',
        // 用途：塞菈麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Baştan sona tertemiz bir skor. Sonuçtan memnunum.',
      },
      male: {
        // 用途：诺铎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'İyi izle, bugün sana gerçek ustalık göstereyim!',
        // 用途：诺铎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Kıvamı tam tuttu, Riichi! Durdurabiliyorsan durdur!',
        // 用途：诺铎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Has taşmış bu, elime katıyorum!',
        // 用途：诺铎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hıh, attığım taşla ne rahat Chi yaptın.',
        // 用途：诺铎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Taşımı Pon yaptın, elinde iş varmış demek.',
        // 用途：诺铎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'İyi cesaret, taşımla Kan açtın! Görelim bakalım!',
        // 用途：诺铎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hıh, kendin Kan açtın! Elinde sıkı bir şey var!',
        // 用途：诺铎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine mi Kita? Şansın iyi ama sırf şansa güvenme.',
        // 用途：诺铎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi mi? Gel bakalım, elinin kıvamını görelim!',
        // 用途：诺铎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, gördün mü? Sağlam el böyle kurulur!',
        // 用途：诺铎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hıh, bunu iyi yakaladın. Bu seferlik hakkını verdim.',
        // 用途：诺铎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, gerçek marifet şaşmaz! Birincilik benim!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tık— puanlar kuruşu kuruşuna tamam. Başlayalım!',
        // 用途：薇珀麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Hesap tamam, Riichi! Yanlış atanın gözünün yaşına bakmam!',
        // 用途：薇珀麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Oh, stok eksiğini tam kapattı, aldım bunu!',
        // 用途：薇珀麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Vay, elden çıkardığım taşı ne çabuk Chi yaptın!',
        // 用途：薇珀麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tık— taşımı anında Pon yaptın, hesaba yazdım!',
        // 用途：薇珀麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Bununla Kan mı?! Yeni Dora riski ikiye katladı!',
        // 用途：薇珀麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Tık— kendin Kan açtın, bu elin hesabı kabardı!',
        // 用途：薇珀麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Vay, bir Kita daha? Dora stoğun epey dolgun!',
        // 用途：薇珀麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi mi? Bu hesabı bana ödeteceğini sanma!',
        // 用途：薇珀麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Tık— bu puan girişi hesaba tam oturdu!',
        // 用途：薇珀麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Eyvah, bu el zararla kapandı. Hiç içime sinmedi!',
        // 用途：薇珀麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Büyük zafer! Bu akşamki sayımda birinciyim!',
      },
      male: {
        // 用途：米昂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Şey... taşlarımı yeni dizdim. İyi oyunlar.',
        // 用途：米昂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Kusura bakma, Tenpai oldum... Riichi diyorum.',
        // 用途：米昂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Şey, o taş tam bana lazımdı, alıyorum.',
        // 用途：米昂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Şey... attığım taşla istemeden Chi verdim.',
        // 用途：米昂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Aa, taşımla Pon yaptın... Sıram biraz karıştı.',
        // 用途：米昂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Eyvah, sana direkt Kan verdim... Çok gerildim.',
        // 用途：米昂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Aa, kendin Kan açtın... Bir Dora daha eklendi.',
        // 用途：米昂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Şey, yine Kita yaptın, bu el epey puanlı olacak.',
        // 用途：米昂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Aniden Riichi dedin... Güvenli taşları sayayım.',
        // 用途：米昂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Aa, gerçekten kazandım mı? Ellerim ısındı.',
        // 用途：米昂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Özür dilerim, taşları dizerken masaya bakamadım.',
        // 用途：米昂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Birinci mi oldum... Bugün çok mutlu oldum.',
      },
    },
    research: {
      female: {
        // 用途：芙缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Vay, taş dizilimleri ne büyüleyici! Hadi başlayalım!',
        // 用途：芙缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'En iyi bekleyişi buldum, Riichi! Acaba ne gelecek?',
        // 用途：芙缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bak, bu taş yeni kuramımı tam test edecek!',
        // 用途：芙缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Aa, Chi için tam bu taş mı lazımdı? Ne tesadüf!',
        // 用途：芙缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ha? Hemen Pon yaptın, hangi Yaku’yu kuruyorsun?',
        // 用途：芙缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Vay, taşımla Kan açtın! Yeni Dora ne çıkacak?',
        // 用途：芙缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vay, kendin Kan açtın! Acaba Rinshan gelir mi?',
        // 用途：芙缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita! Üç kişilik bu kural ne ilginçmiş!',
        // 用途：芙缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ha? Güvenli atıp bekleyişini çözeceğim!',
        // 用途：芙缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Müthiş! Bu elin düzenini defterime yazmalıyım!',
        // 用途：芙缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Aaa, onu mu bekliyordun?! Nasıl kurduğunu anlat!',
        // 用途：芙缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Deney tam başarı! Deftere kocaman yıldız çizeceğim!',
      },
      male: {
        // 用途：伊珞麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hmm, bu masada taş verimliliği kuramını sınayayım.',
        // 用途：伊珞麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Atılan taşlara göre şu an Riichi en yüksek olasılık.',
        // 用途：伊珞麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Dur, bu taş el yapısını iyileştiriyor. Alıyorum.',
        // 用途：伊珞麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hmm, attığım taş tam Chi boşluğunu doldurdu.',
        // 用途：伊珞麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Tuhaf, elindeki çift tam taşımla Pon oldu.',
        // 用途：伊珞麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla Kan mı? Dora hesabını yeniden yapmalıyım.',
        // 用途：伊珞麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan açıp Dora ekledin; eline epey güveniyorsun.',
        // 用途：伊珞麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Bir Kita daha. Elin beklenen puanı epey yükseldi.',
        // 用途：伊珞麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi dedin. Atışlarından bekleyişini çıkarayım.',
        // 用途：伊珞麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Heh, tam çıkarsamamla birebir örtüştü.',
        // 用途：伊珞麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'İlginç... bekleyişin standart modele nasıl uymadı?',
        // 用途：伊珞麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hmm, notlarım ve hesaplarım sınamadan geçti.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hey, oyun da ticaret gibi açık olur! Hadi başlayalım!',
        // 用途：赛琳麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Kartlarım açık, Riichi! Gizli saklı işim olmaz!',
        // 用途：赛琳麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'İyi mal çıktı mı hemen kaparım, bu taş benim!',
        // 用途：赛琳麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ha, taşımla bedava Chi yaptın, kârlı çıktın!',
        // 用途：赛琳麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Atar atmaz Pon yaptın, elinde iyi mal saklı!',
        // 用途：赛琳麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Vay, taşımla direkt Kan! Bu işin hesabı büyük!',
        // 用途：赛琳麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hey, kendin Kan açtın! Yeni Dora ortalığı ısıttı!',
        // 用途：赛琳麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita üstüne Kita, elindeki mal iyice değerlendi!',
        // 用途：赛琳麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Açıkça Riichi dedin ha? Sana kolay galibiyet yok!',
        // 用途：赛琳麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Haha, ne güzel! Helalinden kâr cebe girdi!',
        // 用途：赛琳麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Vay, elini ne güzel saklamışsın, az kalsın kaçırıyordum!',
        // 用途：赛琳麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Dolu kasa! Bugün en çok keyfi ben aldım!',
      },
      male: {
        // 用途：洛缇麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bugün pirinç terazim kenarda, puanlar konuşsun.',
        // 用途：洛缇麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Elimin ağırlığı yerinde. Riichi deyip bekliyorum.',
        // 用途：洛缇麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Madem böylesine iyi taş bıraktın, ben alıvereyim.',
        // 用途：洛缇麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Heh, taşım tam eline denk geldi, Chi yaptın.',
        // 用途：洛缇麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Taşımı kapıp Pon yaptın, bir hesabın varmış.',
        // 用途：洛缇麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan açtın, terazi iyice ağırlaştı.',
        // 用途：洛缇麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Heh, kendin Kan açtın, gözün büyük elde anlaşılan.',
        // 用途：洛缇麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Bir Kita daha indi, Dora hesabı iyice kabarıyor.',
        // 用途：洛缇麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Önce Riichi yaptın, güvenli taşları iyi tartayım.',
        // 用途：洛缇麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Teşekkürler, açıkçası bu eli baştan gözüme kestirmiştim.',
        // 用途：洛缇麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Heh, bu sefer yanıldım. Puanı gönül rahatlığıyla öderim.',
        // 用途：洛缇麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Acele etmeden birinci oldum. Bir ara çay ısmarlarım.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hıh, sırf boş vaktim vardı diye oturdum! Dağıt artık!',
        // 用途：茜梨麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Hazırım, Riichi! Sakın bana kolay taş atma!',
        // 用途：茜梨麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'İstemiyor musun? Mecburen ben alıyorum işte!',
        // 用途：茜梨麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hey, öylesine attım, sana Chi diye vermedim!',
        // 用途：茜梨麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Taşımı kapıp Pon mu yaptın? Gözün de keskinmiş!',
        // 用途：茜梨麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ne, taşımla direkt Kan mı?! Kasıtlı yapıyorsun!',
        // 用途：茜梨麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Hıh, Kan açtın da ne oldu? Yeni Dora’dan korkmam!',
        // 用途：茜梨麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine mi Kita... Şans niye hep senden yana oluyor!',
        // 用途：茜梨麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Hey, benden önce Riichi mi?! Sana Ron vermem!',
        // 用途：茜梨麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hıh, kazanmam normal! ...Hiç de sevinmedim!',
        // 用途：茜梨麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Sana bilerek vermedim! Sadece elim kaydı!',
        // 用途：茜梨麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Birincilik tabii ki benim! Rövanş istersen buradayım!',
      },
      male: {
        // 用途：奥林麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Söz verdiğim bu oyunu unutmadım. Buyurun başlayalım.',
        // 用途：奥林麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Aradığım bekleyişe ulaştım. Riichi.',
        // 用途：奥林麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taş için teşekkürler, tam onu bekliyordum.',
        // 用途：奥林麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Az önce attığım taşla güzelce Chi yaptın.',
        // 用途：奥林麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Bu taşı bekliyordun belli, temiz Pon yaptın.',
        // 用途：奥林麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan açtın, daha temkinli olacağım.',
        // 用途：奥林麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kendi elinden Kan açtın, bu elde rüzgâr değişecek.',
        // 用途：奥林麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Elinde bayağı Kita varmış, bugün şansın açık.',
        // 用途：奥林麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi yaptın, artık her taşımı özenle seçeceğim.',
        // 用途：奥林麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'İyi ki sonuna kadar sabrettim. Bu eli alıyorum.',
        // 用途：奥林麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Dikkatsizlik ettim, puanı eksiksiz ödeyeceğim.',
        // 用途：奥林麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Herkesle huzurla oynamak kazanmaktan bile güzel.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Yıldızlar beni bu masaya çağırdı! Kalkan, açıl!',
        // 用途：妮娅麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Yasaklı dizilim tamam! Yıldızlar adına, Riichi!',
        // 用途：妮娅麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Yıldız falı bu taşı bana yazmış! Alıyorum!',
        // 用途：妮娅麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Ah, attığım taşla Chi yapıp çemberini kurdun!',
        // 用途：妮娅麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ne?! Taşımı Pon mu yaptın? Kalkanım delindi!',
        // 用途：妮娅麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla Kan mı?! Yeni Dora’nın büyüsü taştı!',
        // 用途：妮娅麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vay! Kendi gücünle Kan mührünü kırdın, ne büyü!',
        // 用途：妮娅麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita mührü mü? Dora halesi gözümü alıyor!',
        // 用途：妮娅麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Önce sen Riichi okudun! Kalkanımı aşamayacaksın!',
        // 用途：妮娅麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Huhu, kader böyle emretti... Hey, övüp durma!',
        // 用途：妮娅麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Vaaay, kalkanım kırıldı! Savunma büyüsünü unuttum!',
        // 用途：妮娅麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Zirve yıldız büyücüsünün! ...Kızarmadım ki!',
      },
      male: {
        // 用途：赫曼麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tavşancığı cebime yerleştirdim. Hadi başlayalım.',
        // 用途：赫曼麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: '1 bambudaki kuş ne tatlı... Öhöm, Riichi diyorum.',
        // 用途：赫曼麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taşın deseni ne zarif, alabilir miyim?',
        // 用途：赫曼麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Taşımla Chi yaptın, masa iyice şenlendi.',
        // 用途：赫曼麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Attığım taşı Pon yaptın, çiftini hiç sezemedim.',
        // 用途：赫曼麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla direkt Kan mı? Tavşancık bile gerildi.',
        // 用途：赫曼麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Vay, ne temiz bir Kan oldu, doğrusu çok havalı.',
        // 用途：赫曼麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita yaptın, eline süslü kurdele takmış gibi.',
        // 用途：赫曼麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi mi? Güvenli taşımı nazikçe koymalıyım.',
        // 用途：赫曼麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Kazandım! Cebimdeki tavşancık da seviniyordur.',
        // 用途：赫曼麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ah, koca ellerim yanlış taşı attı. Çok özür dilerim.',
        // 用途：赫曼麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Birinci oldum... sevinçten gözlerim doldu.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Çın-çın! Çocuk değilim ben! Müdür de ciddiye alır!',
        // 用途：蜜可麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Parmak ucunda bile tüm masayı görürüm! Riichi!',
        // 用途：蜜可麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu nadir taşı tek bakışta seçtim, ver bakalım!',
        // 用途：蜜可麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Aaa, taşımı kapıp Chi yaptın! Gözün keskinmiş!',
        // 用途：蜜可麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Müdürün taşını Pon mu yaptın?! Çıngıraklı uyarı!',
        // 用途：蜜可麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Ne?! Taşımla direkt Kan mı? Müdür asla pes etmez!',
        // 用途：蜜可麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kendin Kan açtın! Bu elin piyasası tavan yaptı!',
        // 用途：蜜可麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine mi Kita? Müdürün çıngırağı kıskanıp çalacak!',
        // 用途：蜜可麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Müdürden önce Riichi ha?! Beni yenmek kolay değil!',
        // 用途：蜜可麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Yok sattı! Bütün çarşıyı boşaltmaktan bile harika!',
        // 用途：蜜可麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Hıh! Dalgınlığıma geldi, sakın bana kıyak geçme!',
        // 用途：蜜可麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Müdür rahatça birinci oldu! Kutlama çıngırağını çalın!',
      },
      male: {
        // 用途：克洛麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cep saati sıfırlandı. Bu masanın getirisini hesaplayalım.',
        // 用途：克洛麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Gözlüğümü düzelttim— şu an Riichi en kârlı eğride.',
        // 用途：克洛麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taş verimliliğimi belirgin artırır. Portföye ekledim.',
        // 用途：克洛麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Taşımla Chi yaptın, tahminimden hızlı gidiyorsun.',
        // 用途：克洛麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Taşımı Pon yaptın. El değerini yeniden ölçmeliyim.',
        // 用途：克洛麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımla Kan açtın. Yeni Dora’yla risk fırladı.',
        // 用途：克洛麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Kan açıp Dora ekledin, getiri oynaklığı yükseldi.',
        // 用途：克洛麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Bir Kita daha; bu ek primi değerlememe ekledim.',
        // 用途：克洛麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi dedin. Artık düşük riskli savunma en iyisi.',
        // 用途：克洛麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Hmm, bu puan girişi tam modelimin içinde kaldı.',
        // 用途：克洛麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Düşük olasılıklı kayıp... risk katsayısını yenilemeliyim.',
        // 用途：克洛麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Finalde birinci sıra. Kesin hesap asla yanıltmaz.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Benimle oynuyorsun ha? Bu gece kimse kaçmaz.',
        // 用途：罗莎麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi! Artık her taşını yakından izlerim.',
        // 用途：罗莎麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bu taşı bıraktın mı? Artık hep benim oldu.',
        // 用途：罗莎麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Taşımı Chi yaptın… Ona iyi bak, tamam mı?',
        // 用途：罗莎麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Taşımı Pon yaptın! Bu kader değil de ne?',
        // 用途：罗莎麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşımı Kan aldın, birini bile vermez misin?',
        // 用途：罗莎麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Dördünü de sakladın, ne kadar sadıksın.',
        // 用途：罗莎麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine mi Kita? Tüm alışkanlıkların aklımda.',
        // 用途：罗莎麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi mi? Hangi taşı bekliyorsun, fısılda!',
        // 用途：罗莎麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Kazandım! İyi taşlar da sen gibi bana gelir.',
        // 用途：罗莎麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Bunu mu bekliyordun? Al, sadece senin için.',
        // 用途：罗莎麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Birinci oldum! Gitme, bir el daha oynayalım.',
      },
      male: {
        // 用途：卢西麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Buyrun. Bugün de adil kazanırım, rahat olun.',
        // 用途：卢西麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Keyfinize bakın, yollar hep aynı.',
        // 用途：卢西麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bunu aldım. Benim için sakladığına sağ ol.',
        // 用途：卢西麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Afiyetle Chi yaptın. Zaten sana bırakmıştım.',
        // 用途：卢西麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Güzel Pon. Elinde ne kaldığı az çok belli.',
        // 用途：卢西麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Direkt Kan ha? Cesurca. Yeni Dora’ya sağ ol.',
        // 用途：卢西麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Böyle açık Kan yapınca çözmeye bile utandım.',
        // 用途：卢西麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Bir Kita daha. Gülüşün taşlardan daha net.',
        // 用途：卢西麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ha? Ne tesadüf, kaçacağım taşlar net.',
        // 用途：卢西麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Kazandım. Kusura bakma, üç turdur bekledim.',
        // 用途：卢西麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Demek bu taştı… İyi oynadın, tebrikler.',
        // 用途：卢西麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Şans eseri birinciyim. İnanmak isterseniz.',
      },
    },
    house: {
      female: {
        // 用途：琪珂麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Geldim! Kaybeden bir gün anahtarımı taşır!',
        // 用途：琪珂麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi! Neyi bekliyorum? Hayatta söylemem!',
        // 用途：琪珂麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Hihi, bu taş benim! Pişman olsan da geç!',
        // 用途：琪珂麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Hey, taşımı Chi yaptın! Miden bozulmasın!',
        // 用途：琪珂麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon mu yaptın? Bilerek attım… şaka şaka!',
        // 用途：琪珂麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Taşıma direkt Kan ha! Bunu deftere yazdım!',
        // 用途：琪珂麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Dördünü gizlice topladın! Benden betersin!',
        // 用途：琪珂麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita! Kuzey rüzgârını toptan mı aldın?',
        // 用途：琪珂麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ha? Gözünün önünden sıyrılırım bak!',
        // 用途：琪珂麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Kazandım! Kapı açıktı, puanlar bana kaçtı!',
        // 用途：琪珂麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Aaa, ben mi kandım! Az önce rol mü yaptın?',
        // 用途：琪珂麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Birinciyim! Bu gece tüm anahtarlar bende!',
      },
      male: {
        // 用途：诺恩麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Oynarım. Ama masada dekor konuşmak yok.',
        // 用途：诺恩麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi. Elim normal, bazı evler gibi değil.',
        // 用途：诺恩麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Bunu aldım. Nihayet işe yarar bir şey geldi.',
        // 用途：诺恩麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Taşımı hiç duraksamadan Chi yaptın ha. Peki.',
        // 用途：诺恩麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Ne rahat Pon yaptın, beni depo mu sandın?',
        // 用途：诺恩麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Direkt Kan mı? Taşıyıcı duvarı yıktın valla.',
        // 用途：诺恩麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Dördü bir arada, mobilya takımı gibi düzgün.',
        // 用途：诺恩麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Yine Kita? Kuzeyde kimse kalmayacak yakında.',
        // 用途：诺恩麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi ha. Peki, riskli taşları saklayayım.',
        // 用途：诺恩麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Kazandım. Sağlam yapı, net puan. Lafım yok.',
        // 用途：诺恩麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'El verdim… Az önceki taşı hiç atmadım say.',
        // 用途：诺恩麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Birinci mi? Güzel, bugün düzgün bir iş oldu.',
      },
    },
    robot: {
      female: {
        // 用途：穗序麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Birim Ekin yerini aldı. Mahjong protokolü yüklendi.',
        // 用途：穗序麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Riichi bildirimi iletildi. Bekleyiş verimi en üst düzeyde.',
        // 用途：穗序麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Geçerli hedef tespit edildi. Taş el dizisine eklendi.',
        // 用途：穗序麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Atılan taşta Chi saptandı. Seri kaydı güncellendi.',
        // 用途：穗序麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Taş Pon ile alındı. Üçlü tehdit puanı artırıldı.',
        // 用途：穗序麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Uyarı: Atılan taşta Kan. Yeni Dora verisi yüklendi.',
        // 用途：穗序麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Rakip Kan saptandı. Dora güncellendi; tehdit arttı.',
        // 用途：穗序麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita kaydedildi. Hedef elin Han beklentisi arttı.',
        // 用途：穗序麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Riichi alındı. Güvenli atış öncelik moduna geçildi.',
        // 用途：穗序麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Kazanma koşulu sağlandı. Duygu modülü memnuniyet kaydetti.',
        // 用途：穗序麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ron kaybı arşivlendi. Savunma ağırlığı yeniden ayarlanıyor.',
        // 用途：穗序麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Oyun tamamlandı. Ekin 1. sırada. Veriler kaydedildi.',
      },
      male: {
        // 用途：衡尺麻将牌桌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Birim Ölçer çevrimiçi. Masa parametreleri doğrulandı.',
        // 用途：衡尺麻将牌桌立直气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        riichi: 'Tenpai onaylandı. Riichi komutu yürütüldü; 1000 puan bahis.',
        // 用途：衡尺麻将牌桌鸣牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        call: 'Atılan taş modele uygun. Çağrı birleştirmesi yürütülüyor.',
        // 用途：衡尺麻将牌桌被吃牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledChi: 'Chi olayı onaylandı. El ilerlemesi yeniden hesaplandı.',
        // 用途：衡尺麻将牌桌被碰牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledPon: 'Pon algılandı. Çekiş sırası değişti; alarm yükseltildi.',
        // 用途：衡尺麻将牌桌被大明杠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        calledKan: 'Açık Kan algılandı. Dora kontrolü aktif; savunma modu.',
        // 用途：衡尺麻将牌桌他家自杠反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactAnkan: 'Rakip Kan algılandı. Rinshan ve Dora riski işlendi.',
        // 用途：衡尺麻将牌桌他家拔北反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactKita: 'Kita onaylandı. Rakip puan tavanı yeniden ayarlandı.',
        // 用途：衡尺麻将牌桌他家立直反馈气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        reactRiichi: 'Rakip Riichi onaylandı. Riskli atış filtresi etkin.',
        // 用途：衡尺麻将牌桌和牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        win: 'Kazanma doğrulandı. İç tanı sonucu: memnun.',
        // 用途：衡尺麻将牌桌放铳气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        dealIn: 'Ron olayı algılandı. Güvenlik algoritması güncellenecek.',
        // 用途：衡尺麻将牌桌终局夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Final sayımı tamam. Ölçer 1. sırada. Performans uygun.',
      },
    },
  },
};
