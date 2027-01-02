// 娱乐建筑共用：麻将馆与桌游社的战绩统计窗口。
// 上限按 320 逻辑像素竖屏计算：窗口正文宽约 260px，两列条目的单列标签宽约 120px。
export default {
  stats: {
    // 用途：麻将馆与桌游社大厅顶部统计按钮（宽 72px，14px 字）｜上限：全角 5／半角 9
    button: 'Datos',
    // 用途：统计窗口标题（宽 184px，16px 字）｜上限：全角 11／半角 20
    title: 'Tus estadísticas',
    // 用途：统计窗口没有记录时的提示（宽 240px，14px 字）｜上限：每行全角 17／半角 31，最多 2 行
    empty: 'Aún no hay partidas. ¡Juega la primera!',
    // 用途：统计窗口顶部数字下方标签：完成对局数，兼用于分类战绩小格（宽 120px，12px 字；小格宽 69px，可在词间换行）｜上限：全角 10／半角 18
    matches: 'Partidas jugadas',
    // 用途：统计窗口顶部数字下方标签：平均名次，兼用于分类战绩小格（宽 120px，12px 字；小格宽 69px，可在词间换行）｜上限：全角 10／半角 18
    averageRank: 'Puesto medio',
    // 用途：统计窗口顶部数字下方标签：第一名占比，兼用于分类战绩小格（宽 120px，12px 字；小格宽 69px，可在词间换行）｜上限：全角 10／半角 18
    firstRate: '% primer puesto',
    // 用途：麻将统计顶部数字下方标签：累计金币盈亏（宽 120px，12px 字）｜上限：全角 10／半角 18
    netCoins: 'Saldo neto',
    // 用途：桌游统计顶部数字下方标签：历史最长连胜场数（宽 120px，12px 字）｜上限：全角 10／半角 18
    bestStreak: 'Mejor racha',
    // 用途：统计条目标签：当前连胜场数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
    streak: 'Racha actual',
    // 用途：统计条目标签：中途放弃的对局数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
    abandoned: 'Abandonos',
    // 用途：统计窗口名次分布区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
    rankTitle: 'Distribución de puestos',
    // 用途：桌游统计四人局名次分布区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
    rankTitle4p: 'Puestos a 4 jugadores',
    // 用途：桌游统计二人局名次分布区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
    rankTitle2p: 'Puestos a 2 jugadores',
    // 用途：统计窗口对手战绩区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
    opponentsTitle: 'Balance por rival',
    // 用途：对手战绩条目角色名下方的一句话，{matches} 为与该角色一起打完的场数，{ahead} 为其中玩家名次高于该角色的场数（不一定是第一名），均为数字（头像右侧，宽 200px，12px 字）｜上限：每行全角 16／半角 29，最多 2 行
    opponentRecord: 'Partidas en común: {matches}, y en {ahead} quedé por delante',
    // 用途：分类战绩区块标题：按东风战／半庄战、起飞规则、赛程等大厅选项分别统计（宽 240px，14px 字）｜上限：全角 17／半角 31
    variantsTitle: 'Balance por modo',
    // 用途：统计条目标签：前两名占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
    topTwoRate: '% top 2',
    // 用途：统计条目标签：最后一名占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
    lastRate: '% último puesto',
    // 用途：统计窗口近期名次区块标题：最近至多 20 场的名次，左旧右新（宽 240px，14px 字）｜上限：全角 17／半角 31
    recentTitle: 'Puestos recientes',
    pages: {
      // 用途：统计窗口分页按钮：总览（宽 58px，13px 字）｜上限：全角 4／半角 8
      overview: 'General',
      // 用途：麻将统计窗口分页按钮：牌局数据（宽 58px，13px 字）｜上限：全角 4／半角 8
      hands: 'Manos',
      // 用途：麻将统计窗口分页按钮：全部役种次数（宽 58px，13px 字）｜上限：全角 4／半角 8
      yaku: 'Yaku',
      // 用途：桌游统计窗口分页按钮：棋盘数据（宽 58px，13px 字）｜上限：全角 4／半角 8
      board: 'Tablero',
      // 用途：双六统计窗口分页按钮：道具与惊喜事件（宽 58px，13px 字）｜上限：全角 4／半角 8
      items: 'Objetos',
      // 用途：抽鬼牌统计窗口分页按钮：牌局过程数据（宽 58px，13px 字）｜上限：全角 4／半角 8
      cards: 'Cartas',
      // 用途：统计窗口分页按钮：对手战绩（宽 58px，13px 字）｜上限：全角 4／半角 8
      opponents: 'Rivales',
    },
    mahjong: {
      // 用途：麻将统计牌局数据区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      handsTitle: 'Datos de las manos',
      // 用途：麻将统计条目标签：打完的总局数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      hands: 'Manos jugadas',
      // 用途：麻将统计条目标签：和牌率（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      winRate: '% de victorias',
      // 用途：麻将统计条目标签：和牌中自摸的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      tsumoRate: '% por Tsumo',
      // 用途：麻将统计条目标签：放铳率（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      dealInRate: '% de deal-in',
      // 用途：麻将统计条目标签：立直率（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      riichiRate: '% de Riichi',
      // 用途：麻将统计条目标签：副露率（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      callRate: '% manos abiertas',
      // 用途：麻将统计条目标签：荒牌流局时听牌的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      drawTenpaiRate: 'Tenpai en empate',
      // 用途：麻将统计条目标签：平均和牌得点（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      averageWin: 'Victoria media',
      // 用途：麻将统计条目标签：平均放铳失点（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      averageDealIn: 'Deal-in medio',
      // 用途：麻将统计条目标签：终局点数的历史最高值（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      bestScore: 'Récord de puntos',
      // 用途：麻将统计条目标签：和出役满的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      yakumans: 'Yakuman logrados',
      // 用途：麻将统计条目标签：完成对局的平均终局点数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      averageScore: 'Media final',
      // 用途：麻将统计条目标签：终局点数的历史最低值（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      worstScore: 'Peor puntuación',
      // 用途：麻将统计条目标签：终局点数低于 0 的场数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      busts: 'Finales negativos',
      // 用途：麻将统计条目标签：每局平均得失点（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      netPerHand: 'Neto por mano',
      // 用途：麻将统计条目标签：玩家当庄家的局数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      dealerHands: 'Manos de dealer',
      // 用途：麻将统计条目标签：玩家当庄家时的和牌率（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      dealerWinRate: '% gana de dealer',
      // 用途：麻将统计条目标签：荒牌流局的局数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      exhaustiveDraws: 'Empates por muro',
      // 用途：麻将统计条目标签：九种九牌等中途流局的局数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      abortiveDraws: 'Empates abortivos',
      // 用途：麻将统计和牌区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      winTitle: 'Victorias',
      // 用途：麻将统计条目标签：和牌次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      wins: 'Manos ganadas',
      // 用途：麻将统计条目标签：和牌中门前且未立直的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      damaRate: '% con Dama',
      // 用途：麻将统计条目标签：和牌时的平均巡数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      averageTurn: 'Turno medio vict.',
      // 用途：麻将统计条目标签：每次和牌平均的宝牌番数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      averageDora: 'Dora por victoria',
      // 用途：麻将统计失点区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      defenseTitle: 'Puntos perdidos',
      // 用途：麻将统计条目标签：放铳次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      dealIns: 'Deal-ins',
      // 用途：麻将统计条目标签：立直的局中放铳的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      riichiDealInRate: '% deal-in Riichi',
      // 用途：麻将统计条目标签：副露的局中放铳的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      callDealInRate: '% deal-in abierta',
      // 用途：麻将统计条目标签：单次放铳支付的最高点数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      biggestDealIn: 'Deal-in máximo',
      // 用途：麻将统计条目标签：对手自摸和牌的局数占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      tsumoLossRate: '% Tsumo rival',
      // 用途：麻将统计立直与副露区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      riichiTitle: 'Riichi y llamadas',
      // 用途：麻将统计条目标签：立直的局中和牌的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      riichiSuccess: '% gana con Riichi',
      // 用途：麻将统计条目标签：立直和牌的平均得点（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      riichiAverageWin: 'Media con Riichi',
      // 用途：麻将统计条目标签：宣言立直时的平均巡数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      averageRiichiTurn: 'Turno de Riichi',
      // 用途：麻将统计条目标签：副露和牌的平均得点（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      callAverageWin: 'Media abierta',
      // 用途：麻将统计条目标签：默听和牌的平均得点（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      damaAverageWin: 'Media con Dama',
      // 用途：麻将对手战绩条目最后一句，{hits} 为对方打出的牌被玩家和的次数、{taken} 为玩家打出的牌被对方和的次数，均为数字，须写清谁对谁（头像右侧，宽 200px，12px 字）｜上限：每行全角 16／半角 29，最多 2 行
      opponentHits: 'Gané con {hits} de sus descartes, y ganó con {taken} de los míos',
      // 用途：麻将统计条目标签：立直和牌中带一发的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      ippatsuRate: '% de Ippatsu',
      // 用途：麻将统计条目标签：立直和牌中有里宝牌的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      uraRate: '% de Ura Dora',
      // 用途：麻将统计条目标签：副露的局中和牌的占比（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      callSuccess: '% gana abierta',
      // 用途：麻将统计条目标签：吃牌次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      chis: 'Chi cantados',
      // 用途：麻将统计条目标签：碰牌次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      pons: 'Pon cantados',
      // 用途：麻将统计条目标签：开杠次数，含暗杠（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      kans: 'Kan cantados',
      // 用途：麻将统计条目标签：三人麻将拔北次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      kitas: 'Kita cantados',
      // 用途：麻将统计和牌档位分布区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      tierTitle: 'Nivel de las manos',
      // 用途：麻将统计档位分布中满贯以下的标签（宽 80px，12.5px 字）｜上限：全角 6／半角 11
      tierNone: 'Bajo Mangan',
      // 用途：麻将统计条目标签：和出过的役种数，右侧为「已和出／总数」（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      yakuCollected: 'Yaku logrados',
      // 用途：麻将统计役种页最后一组标题：宝牌、赤宝牌、里宝牌、拔北与流局满贯（宽 240px，14px 字）｜上限：全角 17／半角 31
      yakuOther: 'Dora y otros',
      // 用途：麻将统计最大和牌区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      bestHandTitle: 'Mejor mano',
      // 用途：麻将统计常和役种区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      yakuTitle: 'Yaku más frecuentes',
    },
    board: {
      // 用途：桌游统计过程数据区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      detailTitle: 'Datos del tablero',
      // 用途：桌游统计条目标签：玩家掷骰总次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      rolls: 'Tiradas',
      // 用途：桌游统计骰点分布区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      diceTitle: 'Distribución del dado',
      // 用途：桌游统计条目标签：掷出点数的平均值（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      averageDice: 'Tirada media',
      // 用途：桌游统计骰点分布的行标签，{n} 为 1–6（宽 60px，12.5px 字）｜上限：全角 4／半角 8
      dicePoint: 'Cara {n}',
      // 用途：飞行棋统计条目标签：获胜对局中的最少掷骰次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      fastestWin: 'Mín. para ganar',
      // 用途：双六统计条目标签：短途局获胜的最少掷骰次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      fastestShort: 'Mín. tiradas corta',
      // 用途：双六统计条目标签：标准局获胜的最少掷骰次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      fastestStandard: 'Mín. tiradas est.',
    },
    ludo: {
      // 用途：飞行棋对手战绩条目最后一句，{hits} 为玩家击落对方的次数、{taken} 为对方击落玩家的次数，均为数字，须写清谁对谁（头像右侧，宽 200px，12px 字）｜上限：每行全角 16／半角 29，最多 2 行
      opponentHits: 'Derribé {hits} de sus aviones, y derribó {taken} de los míos',
      // 用途：飞行棋统计条目标签：连续掷出三个 6 作废的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      tripleSixes: 'Tres 6 anulados',
      // 用途：飞行棋统计条目标签：掷骰后没有飞机可动的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      noMoves: 'Sin jugada',
      // 用途：飞行棋统计条目标签：飞机从停机坪起飞的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      takeoffs: 'Despegues',
      // 用途：飞行棋统计条目标签：同色跳格次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      jumps: 'Saltos de color',
      // 用途：飞行棋统计条目标签：走航线飞跃时击落对手飞机的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      shortcutBumps: 'Derribos en ruta',
      // 用途：飞行棋统计条目标签：单场击落对手飞机的最高次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      mostBumps: 'Derribos: récord',
      // 用途：飞行棋统计条目标签：击落对手飞机次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      bumps: 'Derribos',
      // 用途：飞行棋统计条目标签：自己飞机被击落次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      bumped: 'Veces derribado',
      // 用途：飞行棋统计条目标签：飞机抵达终点数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      arrivals: 'Aviones en meta',
      // 用途：飞行棋统计条目标签：走航线飞跃次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      shortcuts: 'Rutas aéreas',
    },
    sugoroku: {
      // 用途：双六统计条目标签：累计前进格数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      tilesForward: 'Casillas adelante',
      // 用途：双六统计条目标签：累计后退格数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      tilesBack: 'Casillas atrás',
      // 用途：双六对手战绩条目最后一句，{hits} 为玩家的香蕉绊倒对方的次数、{taken} 为对方的香蕉绊倒玩家的次数，均为数字，须写清谁对谁（头像右侧，宽 200px，12px 字）｜上限：每行全角 16／半角 29，最多 2 行
      opponentHits: 'Le di con {hits} de mis plátanos, y me dio con {taken} de los suyos',
      // 用途：双六统计条目标签：踩中茶歇格停步次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      rests: 'Pausas de té',
      // 用途：双六统计条目标签：获得再掷一次的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      bonusRolls: 'Tiradas extra',
      // 用途：双六统计条目标签：与对手互换或轮换位置的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      swaps: 'Cambios de sitio',
      // 用途：双六统计条目标签：与伙伴同格后前冲的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      bumpBoosts: 'Empujones',
      // 用途：双六统计条目标签：丢出的香蕉使对手后退的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      bananaHits: 'Plátanos certeros',
      // 用途：双六统计条目标签：自己被香蕉弄得后退的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      bananaTaken: 'Plátanos pisados',
      // 用途：双六统计条目标签：玩家触发惊喜事件次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      events: 'Eventos activados',
      // 用途：双六统计条目标签：加速前进次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      boosts: 'Impulsos',
      // 用途：双六统计条目标签：打滑后退次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      slips: 'Resbalones',
      // 用途：双六统计条目标签：护盾抵挡次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      shieldBlocks: 'Escudo: bloqueos',
      // 用途：双六统计道具区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      itemsTitle: 'Objetos',
      // 用途：双六统计道具区块右侧第一列列名：该道具获得数（宽 52px，11.5px 字）｜上限：全角 4／半角 8
      itemsGained: 'Ganados',
      // 用途：双六统计道具区块右侧第二列列名：该道具使用数（宽 52px，11.5px 字）｜上限：全角 4／半角 8
      itemsUsed: 'Usados',
      // 用途：双六统计惊喜事件区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      eventsTitle: 'Eventos festivos',
      eventNames: {
        // 用途：双六统计惊喜事件名称：全员前进（宽 120px，12.5px 字）｜上限：全角 9／半角 17
        tailwindAll: 'Fiesta de viento',
        // 用途：双六统计惊喜事件名称：全员轮换位置（宽 120px，12.5px 字）｜上限：全角 9／半角 17
        bigWindRotate: 'Vendaval',
        // 用途：双六统计惊喜事件名称：与随机对手互换位置（宽 120px，12.5px 字）｜上限：全角 9／半角 17
        randomSwap: 'Cambio sorpresa',
        // 用途：双六统计惊喜事件名称：落后者追赶（宽 120px，12.5px 字）｜上限：全角 9／半角 17
        catchupDash: 'Remontada',
        // 用途：双六统计惊喜事件名称：再掷并获得双骰（宽 120px，12.5px 字）｜上限：全角 9／半角 17
        luckyDouble: 'Suerte doble',
        // 用途：双六统计惊喜事件名称：领先者后退（宽 120px，12.5px 字）｜上限：全角 9／半角 17
        leaderSlip: 'Resbala el líder',
        // 用途：双六统计惊喜事件名称：大步前进（宽 120px，12.5px 字）｜上限：全角 9／半角 17
        rainbowBridge: 'Puente arcoíris',
        // 用途：双六统计惊喜事件名称：全员获得道具（宽 120px，12.5px 字）｜上限：全角 9／半角 17
        gachaParty: 'Fiesta cápsula',
      },
    },
    reversi: {
      // 用途：黑白棋统计胜负场数区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      resultTitle: 'Victorias y derrotas',
      // 用途：黑白棋统计条目标签：获胜场数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      wins: 'Victorias',
      // 用途：黑白棋统计条目标签：落败场数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      losses: 'Derrotas',
      // 用途：黑白棋统计条目标签：平局场数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      draws: 'Empates',
      // 用途：黑白棋统计顶部数字下方标签：获胜场数占完成对局的比例，兼用于分类战绩小格（宽 120px，12px 字；小格宽 69px，可在词间换行）｜上限：全角 10／半角 18
      winRate: '% de victorias',
      // 用途：黑白棋统计条目标签：获胜时多出对方棋子数的历史最高值（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      bestMargin: 'Mayor ventaja',
      // 用途：黑白棋统计条目标签：单次落子翻面数的历史最高值（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      mostFlips: 'Récord de volteo',
      // 用途：黑白棋统计条目标签：累计翻面的对方棋子数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      flips: 'Fichas volteadas',
      // 用途：黑白棋统计条目标签：占下棋盘四角的累计数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      corners: 'Esquinas tomadas',
      // 用途：黑白棋统计条目标签：玩家无处可下而跳过的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      passes: 'Turnos pasados',
      // 用途：黑白棋对手战绩条目最后一句，{hits} 为玩家翻面的对方棋子数、{taken} 为对方翻面的玩家棋子数，均为数字，须写清谁对谁（头像右侧，宽 200px，12px 字）｜上限：每行全角 16／半角 29，最多 2 行
      opponentHits: 'Volteé {hits} de sus fichas, y volteó {taken} de las mías',
    },
    oldMaid: {
      // 用途：抽鬼牌统计过程数据区块标题（宽 240px，14px 字）｜上限：全角 17／半角 31
      detailTitle: 'Datos de las cartas',
      // 用途：抽鬼牌统计条目标签：终局留下鬼牌的场数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      lasts: 'Último puesto',
      // 用途：抽鬼牌统计条目标签：玩家抽到鬼牌的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      ghostDraws: 'Fantasma robado',
      // 用途：抽鬼牌统计条目标签：玩家的鬼牌被抽走的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      ghostGiven: 'Fantasma cedido',
      // 用途：抽鬼牌统计条目标签：玩家打出的对子数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      pairs: 'Parejas hechas',
      // 用途：抽鬼牌统计条目标签：玩家被抽前抬高一张牌的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      raises: 'Cartas alzadas',
      // 用途：抽鬼牌统计条目标签：抬高的牌被对方抽走的次数（宽 120px，12.5px 字）｜上限：全角 9／半角 17
      raisedTaken: 'Alzadas robadas',
      // 用途：抽鬼牌对手战绩条目最后一句，{hits} 为对方从玩家手里抽走鬼牌的次数、{taken} 为玩家从对方手里抽到鬼牌的次数，均为数字，须写清谁对谁（头像右侧，宽 200px，12px 字）｜上限：每行全角 16／半角 29，最多 2 行
      opponentHits: 'Le pasé el fantasma {hits} veces, y me lo pasó {taken}',
    },
  },
};
