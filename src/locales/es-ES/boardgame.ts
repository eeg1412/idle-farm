// 桌游社与飞行棋：桌游书架大厅、飞行棋开局配置、对局棋盘操作与状态提示、规则说明、终局排行，以及全员 30 位角色的 8 情境飞行棋台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；棋盘角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：桌游社大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Club de juegos',
  // 用途：桌游社顶部左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Salir',
  // 用途：飞行棋顶部右侧规则说明按钮（宽 72px，14px 字）｜上限：全角 5／半角 9
  rules: 'Reglas',
  games: {
    // 用途：桌游社大厅游戏列表区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    sectionTitle: 'Ludoteca',
    // 用途：桌游书架飞行棋卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    ludo: 'Parchís aéreo',
    // 用途：桌游书架飞行棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    ludoDesc: 'Clásica carrera de dados',
    // 用途：桌游书架占位卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    comingSoon: 'Próximamente',
    // 用途：桌游书架占位卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    comingSoonDesc: 'Más juegos en preparación',
    // 用途：桌游书架双六卡片与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    sugoroku: 'Sugoroku',
    // 用途：桌游书架双六卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    sugorokuDesc: 'Alegre aventura de dados',
  },
  lobby: {
    // 用途：飞行棋开局配置对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Jugadores',
    // 用途：飞行棋开局配置四人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Jugadores',
    // 用途：飞行棋开局配置二人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode2p: '2 Jugadores',
    // 用途：飞行棋开局配置起飞规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    takeoffLabel: 'Despegue',
    // 用途：飞行棋开局配置 5 或 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff56: 'Con 5 o 6',
    // 用途：飞行棋开局配置仅 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff6: 'Solo con 6',
    // 用途：飞行棋开局配置 5/6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary56: 'Sale 5/6 · 6 repite · Salto · Ruta aérea',
    // 用途：飞行棋开局配置仅 6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary6: 'Sale con 6 · 6 repite · Salto · Ruta aérea',
    // 用途：飞行棋开局配置同桌伙伴区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Rivales en mesa',
    // 用途：飞行棋席位颜色标签：红方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRed: 'Rojo',
    // 用途：飞行棋席位颜色标签：黄方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatYellow: 'Amarillo',
    // 用途：飞行棋席位颜色标签：蓝方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatBlue: 'Azul',
    // 用途：飞行棋席位颜色标签：绿方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatGreen: 'Verde',
    // 用途：飞行棋开局配置伙伴卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 7
    changeOpponent: 'Cambiar',
    // 用途：飞行棋开局配置随机换一批伙伴按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Al azar',
    // 用途：飞行棋开局配置底部主开始按钮（宽 260px，16px 字）｜上限：全角 16／半角 29
    startMatch: 'Empezar partida',
    // 用途：更换同桌伙伴弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    pickTitle: 'Elegir rival',
    // 用途：选择伙伴列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'En mesa',
    // 用途：棋盘席位与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Tú',
  },
  table: {
    // 用途：棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnRoll: 'Te toca tirar el dado',
    // 用途：棋盘操作区提示条：轮到玩家选择要移动的飞机（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnMove: '¿Qué avión muevo ahora?',
    // 用途：棋盘操作区提示条：对手回合，{name} 为角色名（宽 220px，13px 字）｜上限：全角 16／半角 30
    aiTurn: 'Turno de {name}',
    // 用途：棋盘底部掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
    rollDice: 'Tirar',
    // 用途：棋盘骰子结果提示，{n} 为 1–6 点数（宽 160px，13px 字）｜上限：全角 12／半角 22
    rolled: 'Salió un {n}',
    // 用途：棋盘掷出 6 点获得连掷奖励提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    bonusRoll: '¡Bien, un 6! ¡Tiro otra vez!',
    // 用途：棋盘连续三次掷出 6 点本回合作废提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    tripleSix: '¡Uy, tres 6 seguidos! Pierdo el turno.',
    // 用途：棋盘无合法走步自动换手提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    noMove: 'No tengo jugada, paso el turno.',
    // 用途：棋盘控制栏 1 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed1x: '1×',
    // 用途：棋盘控制栏 2 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed2x: '2×',
    // 用途：棋盘底栏玩家自动托管开关按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    autoPlay: 'Auto',
    // 用途：棋盘顶栏主动放弃当前对局按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    abandon: 'Rendirse',
    // 用途：棋盘各席位角落已抵达终点架数徽标，{n} 为 0–4（宽 44px，11px 字）｜上限：全角 4／半角 7
    arrivedCount: '{n}/4',
    // 用途：放弃飞行棋对局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 14／半角 25
    quitConfirmTitle: 'Abandonar partida',
    // 用途：放弃飞行棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    quitConfirmBody: '¿Seguro que quieres dejar esta partida y volver al club de juegos?',
    // 用途：放弃对局二次确认弹窗确认按钮（宽 106px，15px 字）｜上限：全角 7／半角 12
    quitConfirmOk: 'Abandonar',
    // 用途：飞行棋开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
    matchStartBanner: '¡A jugar!',
    // 用途：飞行棋开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
    firstTurnTag: '{color} inicia',
  },
  rulesModal: {
    // 用途：飞行棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    title: 'Reglas del parchís aéreo',
    // 用途：规则弹窗段落小标题：起飞与连掷（宽 260px，15px 字）｜上限：全角 17／半角 31
    takeoffTitle: 'Despegue y tirada extra',
    // 用途：规则弹窗正文：起飞与连掷说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    takeoffBody: 'Despega con 5/6 o solo con 6 según el modo. Sacar 6 da otra tirada; tres 6 seguidos anulan el turno.',
    // 用途：规则弹窗段落小标题：同色跳格与航线飞跃（宽 260px，15px 字）｜上限：全角 17／半角 31
    jumpTitle: 'Salto de color y ruta aérea',
    // 用途：规则弹窗正文：同色跳格与航线飞跃说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    jumpBody: 'Caer en tu color salta 4 casillas. El inicio de ruta cruza 12 casillas y derriba aviones rivales en su pista.',
    // 用途：规则弹窗段落小标题：叠机与撞子（宽 260px，15px 字）｜上限：全角 17／半角 31
    bumpTitle: 'Apilar y derribar',
    // 用途：规则弹窗正文：叠机与撞子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    bumpBody: 'Tus aviones pueden apilarse en la misma casilla. Al caer sobre rivales fuera, vuelven todos al hangar.',
    // 用途：规则弹窗段落小标题：折返与获胜（宽 260px，15px 字）｜上限：全角 17／半角 31
    finishTitle: 'Rebote y victoria',
    // 用途：规则弹窗正文：折返与获胜说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    finishBody: 'Entra a la meta con el número exacto; si te pasas, retrocedes. Gana quien meta antes sus 4 aviones.',
  },
  result: {
    // 用途：飞行棋终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
    finalTitle: 'Resultado final',
    // 用途：终局结算弹窗冠军徽章标签（宽 88px，12px 字）｜上限：全角 7／半角 13
    championTag: 'Campeón',
    // 用途：终局排行顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 7
    rankLabel: '{n}.º puesto',
    // 用途：终局排行各席位抵达架数显示，{n} 为 0–4（宽 96px，13px 字）｜上限：全角 7／半角 13
    arrivedUnit: 'Meta {n}/4',
    // 用途：终局弹窗底部再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Jugar otra vez',
    // 用途：终局弹窗底部返回桌游社大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Volver al club',
    // 用途：飞行棋冲线庆祝阶段棋盘上方横幅标题（横幅宽 280px，24px 字）｜上限：全角 11／半角 20
    victoryBanner: '¡Tenemos campeón!',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¿Todo listo? Dados y aviones en orden, ¡empezamos!',
        // 用途：露斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Anda, un seis! Repito tirada; voy a ordenarla bien.',
        // 用途：露斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avioncito despega puntual, avanzando en orden.',
        // 用途：露斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Justo en mi atajo de color! Qué buen tramo me ahorro.',
        // 用途：露斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Uy, caigo justo en tu casilla. ¡Al hangar a descansar!',
        // 用途：露斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Ay, con lo bien que iba! Toca rehacer todo el plan.',
        // 用途：露斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Este avión llegó puntual a meta, ¡y ya organizo el resto!',
        // 用途：露斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Los cuatro en meta a su hora! ¡Todo salió redondo!',
      },
      male: {
        // 用途：维诺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tablero y aviones alineados. Tiremos el dado en orden.',
        // 用途：维诺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un seis. Una tirada extra que acelera mi plan.',
        // 用途：维诺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avión despega. Comprobaré cada casilla por delante.',
        // 用途：维诺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Justo en el atajo; mi avance supera el horario previsto.',
        // 用途：维诺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Coincidimos en casilla. Disculpa, las reglas te devuelven.',
        // 用途：维诺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Mi avión volvió al hangar. Pasé por alto ese riesgo.',
        // 用途：维诺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Este avión entró exacto en meta, sin margen de error.',
        // 用途：维诺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Los cuatro llegaron en orden. Ha sido una gran partida.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Acabo de servir el té y dulces; juguemos charlando.',
        // 用途：瑟菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vaya, un seis. Parece que hoy la suerte me acompaña.',
        // 用途：瑟菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avioncito despega; tened cuidado con mi ruta.',
        // 用途：瑟菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Justo mi atajo de color, qué vuelo tan sosegado.',
        // 用途：瑟菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Con permiso, caigo aquí. Toma un té en el hangar.',
        // 用途：瑟菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ay, me has devuelto al hangar… qué descuido el mío.',
        // 用途：瑟菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Este avión llegó sano y salvo, qué tranquilidad.',
        // 用途：瑟菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gracias por la compañía, me lo he pasado de maravilla.',
      },
      male: {
        // 用途：斐洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Por fin en la mesa! ¡A ver quién tiene mejor suerte!',
        // 用途：斐洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Ja, un seis! ¡Hoy no me para nadie, tiro otra vez!',
        // 用途：斐洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Mira cómo despega mi avión y se pone en cabeza!',
        // 用途：斐洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Brutal! ¡Salto directo por el atajo! ¿Qué te parece?',
        // 用途：斐洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Perdona, colega, di de lleno! ¡Espera en el hangar!',
        // 用途：斐洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Tsk, me mandaste a casa! ¡Ahora mismo te alcanzo!',
        // 用途：斐洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡Uno dentro sin despeinarse! ¡Ya huelo la victoria!',
        // 用途：斐洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Ja, campeón! ¡Otro día nos juntamos todos otra vez!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Mi corderito me está animando! ¡Venga, empezamos ya!',
        // 用途：米绒飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Hala, saqué un seis! ¡Mira, mira, puedo tirar otra vez!',
        // 用途：米绒飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Despegue! ¡Mi avión sale saltando como un corderito!',
        // 用途：米绒飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Qué salto tan largo! ¡Hasta mi cordero alucina!',
        // 用途：米绒飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Jeje, ¡al hangar de vuelta! ¡No te enfades con el cordero!',
        // 用途：米绒飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Bua, me tiraste el avioncito! ¡Eso no se hace!',
        // 用途：米绒飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡Bieeen, otro avión que entra sanito en la meta!',
        // 用途：米绒飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Sí, primera! ¡Esta noche cena extra para mi corderito!',
      },
      male: {
        // 用途：塔珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sin prisas, colocamos los aviones y vamos tirando.',
        // 用途：塔珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Anda, un seis sin querer. Pues nada, tiro otra vez.',
        // 用途：塔珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Hale, mi avión sale despacito a pasear detrás.',
        // 用途：塔珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oye, justo en el atajo de mi color. Qué buen ahorro.',
        // 用途：塔珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Perdona, caigo justo ahí. Descansa un rato en el hangar.',
        // 用途：塔珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¿De vuelta al redil? No pasa nada, ya volverá a salir.',
        // 用途：塔珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Este ya entró tranquilo en meta. Da gusto verlo.',
        // 用途：塔珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ja, despacio y llegué el primero. Qué buen rato.',
      },
    },
    field: {
      female: {
        // 用途：莉芙飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Esto es como cuidar brotes: sin prisas y paso a paso.',
        // 用途：莉芙飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Mira, un seis. La suerte brota como hojas nuevas.',
        // 用途：莉芙飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avioncito ya despegó, avanzando poco a poco.',
        // 用途：莉芙飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Justo en el atajo… ¡menudo estirón ha pegado!',
        // 用途：莉芙飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Lo siento, caí justo ahí… te devuelvo al hangar.',
        // 用途：莉芙飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ay, a mitad de camino y de vuelta… qué penita.',
        // 用途：莉芙飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Otro avión que llega sano y salvo a la meta.',
        // 用途：莉芙飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Los cuatro en casa como buena cosecha. ¡Qué suerte!',
      },
      male: {
        // 用途：芮可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cada punto cuenta; ¡aquí no se desperdicia ni una casilla!',
        // 用途：芮可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Bien! ¡Un seis y tirada extra, así sí sale a cuenta!',
        // 用途：芮可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avión despega sin dar ni un solo rodeo inútil.',
        // 用途：芮可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Atajo gratis! ¡Menudo tramo me acabo de ahorrar!',
        // 用途：芮可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Si te plantas en medio, ¡toca volver al hangar!',
        // 用途：芮可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tsk, media vuelta tirada a la basura. Qué golpe.',
        // 用途：芮可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Al fin en meta, sin malgastar ni un solo paso.',
        // 用途：芮可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Los cuatro dentro al detalle! ¡Esta partida es mía!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '…Ya estoy sentada. Puedes empezar a tirar.',
        // 用途：诺珥飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '…Es un seis. Puedo tirar otra vez.',
        // 用途：诺珥飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '…Mi avión ha despegado.',
        // 用途：诺珥飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '…Pisé un atajo. Qué lejos llegó.',
        // 用途：诺珥飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '…Perdón, mi avión te ha golpeado.',
        // 用途：诺珥飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '…De vuelta al hangar. Luego te esquivaré.',
        // 用途：诺珥飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '…Este ya entró sano en meta.',
        // 用途：诺珥飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '…Quedé primera. Hoy me he divertido.',
      },
      male: {
        // 用途：赛穆飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'He revisado rutas y reglas. Empecemos como es debido.',
        // 用途：赛穆飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Salió un seis. Procedo con mi tirada adicional.',
        // 用途：赛穆飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avión sale del hangar. Primero aseguro el circuito.',
        // 用途：赛穆飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ruta bien elegida. Este atajo mejora mi ritmo.',
        // 用途：赛穆飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Cruce en pista. Según la regla, tu avión vuelve.',
        // 用途：赛穆飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Descuidé la distancia trasera. Acepto el golpe.',
        // 用途：赛穆飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Otro avión a salvo en meta. Vuelo sin incidencias.',
        // 用途：赛穆飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Los cuatro completaron el trayecto. Muy satisfecho.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Oye, a ver quién mete los cuatro antes! ¡Sin tregua!',
        // 用途：缇澜飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Toma ya, un seis! ¡En racha, vuelvo a tirar!',
        // 用途：缇澜飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Mi avión despega a toda vela y os deja atrás!',
        // 用途：缇澜飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Ja, directo por la ruta aérea! ¡Vaya velocidad!',
        // 用途：缇澜飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Tocado! ¡Quien estorbe, al hangar a hacer cola!',
        // 用途：缇澜飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Qué faena, me cortaste el vuelo! ¡Ya te cazaré!',
        // 用途：缇澜飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡Otro que cruza la meta! ¡Ya casi tengo el título!',
        // 用途：缇澜飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Ja, primera! ¿Qué, echamos la revancha ahora?',
      },
      male: {
        // 用途：泊恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Al lío! ¡Pero prohibido enfadarse si vuelves al hangar!',
        // 用途：泊恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Menudo seis! ¡Mejor que navegar con viento en popa!',
        // 用途：泊恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Levad anclas! ¡Mi avioncito zarpa a dar una vuelta!',
        // 用途：泊恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Vaya atajo con viento a favor! ¡Qué ganga de viaje!',
        // 用途：泊恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Uy, mismo carril! ¡Te devuelvo un momento al hangar!',
        // 用途：泊恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Hombre, recién salido del puerto y ya de vuelta al muelle!',
        // 用途：泊恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡A puerto seguro! ¡Otro avión que vuelve a casa!',
        // 用途：泊恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Primero! ¡Otro día os invito a todos a marisco!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Espabila, coge el dado y vamos a darle caña!',
        // 用途：芮塔飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Eso es, un seis! ¡Aprovecho el impulso y repito!',
        // 用途：芮塔飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Mi avión despega al toque! ¡Nada de perder tiempo!',
        // 用途：芮塔飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Atajo clavado! ¡Menuda aceleración de golpe!',
        // 用途：芮塔飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Quién te manda parar ahí! ¡De vuelta al hangar!',
        // 用途：芮塔飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Tsk, justo cuando aceleraba! ¡Qué rabia da!',
        // 用途：芮塔飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡Medida exacta! ¡Mi avión aterrizó justo en meta!',
        // 用途：芮塔飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Los cuatro dentro limpios! ¡Venga, otra partida!',
      },
      male: {
        // 用途：柯斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Igual que al lijar madera, vayamos paso a paso con calma.',
        // 用途：柯斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vaya, un seis. Así podré avanzar un buen tramo más.',
        // 用途：柯斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avión despega despacio; primero miro bien la pista.',
        // 用途：柯斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Justo en el atajo, encaja tan fino como una buena junta.',
        // 用途：柯斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Lo siento de veras, mi cuenta caía justo en tu avión.',
        // 用途：柯斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Al hangar de vuelta. No pasa nada, volvemos a empezar.',
        // 用途：柯斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Paso firme, otro avión que llega tranquilo a la meta.',
        // 用途：柯斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cuatro vuelos constantes y victoria… qué alegría.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Dejé el tablero y los dados impecables. Tomad asiento.',
        // 用途：塞菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un seis, limpio y claro. Sigue siendo mi turno.',
        // 用途：塞菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avión despega. Más vale que el camino esté libre.',
        // 用途：塞菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Salto por el atajo; un recorrido pulcro y fluido.',
        // 用途：塞菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Esta ficha estorba aquí. La devuelvo a su hangar.',
        // 用途：塞菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Sacar mi avión de su ruta… qué contratiempo.',
        // 用途：塞菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Entró en la meta impecable. Da gusto verlo así.',
        // 用途：塞菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Los cuatro en meta sin una mancha. Muy satisfecha.',
      },
      male: {
        // 用途：诺铎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Fíjate bien, hoy vas a ver qué pulso tengo con el dado!',
        // 用途：诺铎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Ja, un seis! ¡Ahí se nota la buena mano!',
        // 用途：诺铎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Mi avión sale a pista! ¡A ver quién me frena!',
        // 用途：诺铎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Bah, clavado en el atajo! ¡Esto sí es oficio!',
        // 用途：诺铎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡En pista estrecha no hay tregua, al hangar de vuelta!',
        // 用途：诺铎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Mmm, golpe con fuerza. Me apunto esta jugada.',
        // 用途：诺铎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡En su punto justo! ¡Mi avión entra directo en meta!',
        // 用途：诺铎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Ja, el buen oficio siempre gana! ¡Victoria mía!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Clic— todas las fichas contadas. ¡Al lío!',
        // 用途：薇珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Anda, un seis! ¡Nunca rechazo un turno extra!',
        // 用途：薇珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Mi avión sale del almacén a coger buen sitio!',
        // 用途：薇珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Clic— ¡atajo directo! ¡Qué eficiencia tan brutal!',
        // 用途：薇珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¿Ocupando mi casilla? ¡Al hangar a fichar de nuevo!',
        // 用途：薇珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Ay, devuelto a medio camino! ¡Esta te la apunto!',
        // 用途：薇珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Clic— ¡otro en meta puntual! ¡Inventario cuadrado!',
        // 用途：薇珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Victoria redonda! ¡En el recuento voy primera!',
      },
      male: {
        // 用途：米昂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Eh… ya alineé mis aviones. Buena partida a todos.',
        // 用途：米昂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Anda, saqué un seis de verdad… pues tiro otra vez.',
        // 用途：米昂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Perdona, mi avioncito también va a despegar ya.',
        // 用途：米昂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Eh, con este atajo avanzo tanto que me da apuro…',
        // 用途：米昂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Perdón, caí justo aquí y te di sin querer…',
        // 用途：米昂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ay… volvió al hangar. Ahora lo coloco bien otra vez.',
        // 用途：米昂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Menos mal, este avión llegó sano a su sitio.',
        // 用途：米昂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¿De verdad quedé primero? Hasta me arden las manos.',
      },
    },
    research: {
      female: {
        // 用途：芙缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Qué pasada ver el azar del dado! ¡Empezamos ya!',
        // 用途：芙缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Hala, un seis! ¡Hoy mi tasa de seises está por las nubes!',
        // 用途：芙缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Mi avión despega! ¡A ver hasta dónde vuela!',
        // 用途：芙缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Mira, la ruta aérea! ¡Qué salto tan alucinante!',
        // 用途：芙缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Uy, misma casilla! ¡Al inicio como grupo de control!',
        // 用途：芙缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¿Ya me tumbaste nada más salir? ¡Esto lo apunto!',
        // 用途：芙缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡Muestra a salvo en meta! ¡Directo a mi cuaderno!',
        // 用途：芙缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Éxito total del experimento! ¡Quedé primera!',
      },
      male: {
        // 用途：伊珞飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mmm, aprovecharé esta partida para probar un modelo.',
        // 用途：伊珞飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un seis; un sexto de probabilidad cumplido. Repito.',
        // 用途：伊珞飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avión sale. Calcularé primero las distancias seguras.',
        // 用途：伊珞飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Atajo alcanzado: es la jugada de mayor valor esperado.',
        // 用途：伊珞飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Según mis cálculos, devolverte al hangar es óptimo.',
        // 用途：伊珞飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Qué raro… con tan poca probabilidad y me alcanzaste.',
        // 用途：伊珞飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Llegada exacta a meta, sin sobrar ni una casilla.',
        // 用途：伊珞飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Je, parece que mi cálculo resiste la prueba del tablero.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Oye, aquí se juega claro y con brío! ¡Vamos allá!',
        // 用途：赛琳飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Ja, pedazo de seis! ¡Con esta racha tiro de nuevo!',
        // 用途：赛琳飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Mi avión despega a lo grande hacia una ruta larga!',
        // 用途：赛琳飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Vaya atajo! ¡Esta ruta sí que sale rentable!',
        // 用途：赛琳飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Quien corte mi ruta comercial vuelve al hangar!',
        // 用途：赛琳飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Huy, qué golpe tan listo! ¡Casi no te veo venir!',
        // 用途：赛琳飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡Entrega en destino! ¡Otro avión dentro sin rodeos!',
        // 用途：赛琳飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Ja, pleno total! ¡Nadie voló más a gusto que yo!',
      },
      male: {
        // 用途：洛缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hoy guardo la balanza y dejamos que decida el dado.',
        // 用途：洛缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Je, salió justo un seis. Repito tirada con gusto.',
        // 用途：洛缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Sin prisas, mi avioncito sale despacio a la pista.',
        // 用途：洛缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Buen atajo con viento a favor; un trato muy justo.',
        // 用途：洛缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Disculpa, caí aquí. Tómate un té en el hangar.',
        // 用途：洛缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Je, recién encarrilado y de vuelta. Bien jugado.',
        // 用途：洛缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Otro a buen recaudo, ni rápido ni lento: justo.',
        // 用途：洛缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primero sin apuros. Otro día os invito a un té.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bah, ¡solo juego porque tenía un hueco! ¡Empieza ya!',
        // 用途：茜梨飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Un seis! ¡Normal, yo siempre tengo esta suerte!',
        // 用途：茜梨飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Mi avión despega! ¡No te quedes atrás haciendo el vago!',
        // 用途：茜梨飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Bah, atajo al vuelo! ¡Tampoco es que presuma!',
        // 用途：茜梨飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Oye, quién te manda estorbar ahí! ¡Al hangar!',
        // 用途：茜梨飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡¿Qué?! ¡¿Me devuelves el avión?! ¡Lo hiciste adrede!',
        // 用途：茜梨飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡Otro en meta sin esfuerzo! ¡Pan comido para mí!',
        // 用途：茜梨飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Primera, obvio! ¡Cuando quieras te doy la revancha!',
      },
      male: {
        // 用途：奥林飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'No olvidé mi promesa de jugar. Tiremos con calma.',
        // 用途：奥林飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Es un seis. La suerte me deja tirar otra vez.',
        // 用途：奥林飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi avioncito despegó bien. Ahora, poco a poco.',
        // 用途：奥林飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Justo mi atajo de color; qué tramo tan agradable.',
        // 用途：奥林飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Lo siento, la regla me obliga a enviarte al hangar.',
        // 用途：奥林飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Volvió al hangar. No importa, pronto saldrá de nuevo.',
        // 用途：奥林飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Este avión cumplió su llegada. Me quedo tranquilo.',
        // 用途：奥林飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Jugar en paz con todos vale más que quedar primero.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Los astros me guían al tablero! ¡Barrera celeste, arriba!',
        // 用途：妮娅飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Bendición hexagonal! ¡Invoco el arte de la doble tirada!',
        // 用途：妮娅飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Vuela, caza estelar! ¡Surca el cielo desde el altar!',
        // 用途：妮娅飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Salto astral activado! ¡Cruzo el horizonte al instante!',
        // 用途：妮娅飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Quien corte mi senda estelar cae directo al hangar!',
        // 用途：妮娅飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Bua! ¡Cayó mi barrera! ¡Olvidé el hechizo de escudo!',
        // 用途：妮娅飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Caza en meta… ¡Eh, deja de decir que soy tan genial!',
        // 用途：妮娅飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Victoria de la maga estelar! …¡No me sonrojo tras el plano!',
      },
      male: {
        // 用途：赫曼飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Dejo mi conejito en la esquina mirando y empezamos.',
        // 用途：赫曼飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Ay, tiré despacito y salió un seis! ¡Qué alegría!',
        // 用途：赫曼飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Qué mono es este avión redondito, lo muevo con mimo.',
        // 用途：赫曼飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Hala, cruzó la línea de color como un lazo al viento!',
        // 用途：赫曼飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Perdona, con estas manazas te di… ¿no te hice daño?',
        // 用途：赫曼飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oh, volvió al hangar… hasta mi conejito está triste.',
        // 用途：赫曼飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mi avioncito llegó sano a la meta, qué alivio.',
        // 用途：赫曼飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gané de verdad… casi se me saltan las lágrimas.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Tilín— no soy una niña! ¡Esta directora también juega!',
        // 用途：蜜可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Hala, un seis! ¡Tirada extra y me pongo en cabeza!',
        // 用途：蜜可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Despegue! ¡Mi vuelo estrella sale puntual a tope!',
        // 用途：蜜可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Atajo al vuelo! ¡Esto sube como ventas en racha!',
        // 用途：蜜可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Si bloqueas mi ruta, al hangar a coger turno nuevo!',
        // 用途：蜜可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡Qué rabia! ¡No me golpees ni me trates de pequeña!',
        // 用途：蜜可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡Tilín! ¡Otro vuelo en meta, resultados de diez!',
        // 用途：蜜可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Victoria sin esfuerzo! ¡Haced sonar mi campanilla!',
      },
      male: {
        // 用途：克洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Reloj a cero. Calculemos las cuotas de esta partida.',
        // 用途：克洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un seis con tirada extra. La ventaja se inclina a mi favor.',
        // 用途：克洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mi ficha despega. Aseguro primero el anillo exterior.',
        // 用途：克洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Me ajusto las gafas… este atajo da un margen excelente.',
        // 用途：克洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Intercepción exacta. Mandarte al hangar me conviene.',
        // 用途：克洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Alcanzado por detrás… subestimé tu agresividad.',
        // 用途：克洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Otro avión liquidado a tiempo, dentro del margen.',
        // 用途：克洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primero. Me ajusto las gafas: el cálculo funciona.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Juguemos sin prisa; así te quedas más rato.',
        // 用途：罗莎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Un seis! Hasta el dado quiere seguir, ¿no?',
        // 用途：罗莎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Sale mi avioncito… irá siempre detrás de ti.',
        // 用途：罗莎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tomo el atajo para alcanzarte antes.',
        // 用途：罗莎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Al hangar; así volvemos a salir juntos.',
        // 用途：罗莎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¿De vuelta? ¿Tanto te cuesta dejarme ir?',
        // 用途：罗莎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mi avión llegó. Te reservo el sitio al lado.',
        // 用途：罗莎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Gané! No quiero acabar… ¿echamos otra?',
      },
      male: {
        // 用途：卢西飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'El dado es azar. Ya veremos de qué lado cae.',
        // 用途：卢西飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un seis. No mires mi manga, no hay nada.',
        // 用途：卢西飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Despego. Pasad delante, no tengo prisa.',
        // 用途：卢西飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ya tenía echado el ojo a este atajo.',
        // 用途：卢西飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Disculpa. Estabas en un sitio irresistible.',
        // 用途：卢西飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Buen golpe. Te lo devolveré con cortesía.',
        // 用途：卢西飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Otro en meta. Dije sin prisa, no despacio.',
        // 用途：卢西飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gracias. Hubo dos ocasiones… ¿sabéis cuáles?',
      },
    },
    house: {
      female: {
        // 用途：琪珂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '¡Elijo avión! No toqué tus ruedas, lo juro.',
        // 用途：琪珂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '¡Seis! ¡Je, je, tiro otra vez, a mirar!',
        // 用途：琪珂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '¡Giro la llave y despego! ¡Ni me pilláis!',
        // 用途：琪珂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '¡Me cuelo por el atajo y vosotros a la cola!',
        // 用途：琪珂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '¡Pum! ¡Al hangar! Te dejo la puerta abierta.',
        // 用途：琪珂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '¡¿Me golpeas?! ¡Te daré un susto después!',
        // 用途：琪珂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '¡En casa! Zapatos fuera y ¡echo el pestillo!',
        // 用途：琪珂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '¡Gané! ¡Quien pierda debe llamarme mona hoy!',
      },
      male: {
        // 用途：诺恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Juguemos. Al menos el tablero tiene lógica.',
        // 用途：诺恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Un seis. No hice nada, la suerte vino sola.',
        // 用途：诺恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Despego. Al menos no hay alfombra en pista.',
        // 用途：诺恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tomo el atajo. Si está ahí, es para usarlo.',
        // 用途：诺恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Perdón, estorbabas. Vuelve a registrarte.',
        // 用途：诺恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'De vuelta… sabía que no saldría tan limpio.',
        // 用途：诺恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Avión aparcado, bien recto y sin torcerse.',
        // 用途：诺恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gané. Sin aplausos; recogemos en silencio.',
      },
    },
    robot: {
      female: {
        // 用途：穗序飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unidad Espiga en posición. Protocolo parchís cargado.',
        // 用途：穗序飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Lectura del dado: seis. Tirada adicional activada.',
        // 用途：穗序飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Despegue validado. Ficha desplegada en ruta exterior.',
        // 用途：穗序飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Aceleración de color activa. Recorrido acortado.',
        // 用途：穗序飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Colisión en destino. Ficha rival devuelta al hangar.',
        // 用途：穗序飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Alerta: ficha propia derribada. Recalibrando evasión.',
        // 用途：穗序飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Ficha propia en meta con precisión. Progreso al día.',
        // 用途：穗序飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partida concluida, Espiga 1.ª. Módulo afectivo: feliz.',
      },
      male: {
        // 用途：衡尺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unidad Compás en línea. Casillas verificadas, listo.',
        // 用途：衡尺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Valor seis detectado. Tirada extra en cola de orden.',
        // 用途：衡尺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Despegue autorizado. Una ficha situada en la salida.',
        // 用途：衡尺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Canal rápido conectado. Avance verificado con éxito.',
        // 用途：衡尺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Intercepción lograda. Ficha rival reiniciada al hangar.',
        // 用途：衡尺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Retorno registrado. Ajustando margen de seguridad.',
        // 用途：衡尺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Llegada unitaria validada. Vuelos restantes reducidos.',
        // 用途：衡尺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cuatro en meta, Compás 1.º. Diagnóstico: …contento.',
      },
    },
  },
  sugoroku: {
    lobby: {
      // 用途：双六开局配置赛程长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      courseLabel: 'Recorrido',
      // 用途：双六开局配置短途赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseShort: 'Ruta corta',
      // 用途：双六开局配置标准赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseStandard: 'Estándar',
      // 用途：双六开局配置冲线规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      finishLabel: 'Regla de meta',
      // 用途：双六开局配置超出即胜按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishOvershoot: 'Cruzar meta',
      // 用途：双六开局配置精确冲线按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishExact: 'Llegada exacta',
    },
    table: {
      // 用途：双六棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
      yourTurnRoll: 'Te toca tirar el dado',
      // 用途：双六棋盘操作区提示条：提示掷骰前可使用手牌道具（宽 220px，12px 字）｜上限：全角 18／半角 33
      yourTurnItemHint: 'Usa un objeto antes de tirar',
      // 用途：双六棋盘底部双骰激活态掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
      rollDouble: 'Doble dado',
      // 用途：双六棋盘单骰结果提示，{n} 为点数（宽 160px，13px 字）｜上限：全角 12／半角 22
      rolled: 'Salió un {n}',
      // 用途：双六棋盘双骰结果提示，{a}、{b} 为两颗骰子点数，{n} 为总点数（宽 220px，13px 字）｜上限：全角 16／半角 30
      rolledDouble: 'Doble dado: {a}+{b}={n}',
      // 用途：双六棋盘玩家角色气泡第一人称台词：茶歇停步跳过本回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      skipRestSelf: '¡Me tomo un té este turno y sigo al siguiente!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发连掷奖励（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bonusRoll: '¡Menuda racha, tiro otra vez!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：幸运护盾抵挡负面效果（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      shieldBlocked: '¡Menos mal que mi escudo lo frenó sin problema!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：同格相遇拍肩借力前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bumpBoostSelf: '¡Choque amistoso y salgo con impulso hacia delante!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：道具手牌已满改为加速前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      fullHandBoost: '¡Tengo la mano llena, así que acelero a tope!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：使用手牌道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      useItemSelf: '¡Allá va, uso {item}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：发动火箭飞冲全速前进（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      rocketSelf: '¡Cohete en marcha, salgo a toda mecha!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：主动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swapSelf: '¡Je, cambio de sitio con {target}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：被事件或对手与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swappedSelf: '¡Uy, me cambié de sitio con {target}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：向目标丢出香蕉皮，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaThrowSelf: '¡Toma, le lanzo un plátano a {target}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：丢出的香蕉皮被目标护盾挡下，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaBlockedSelf: '¡Uy, el escudo de {target} me bloqueó!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩滑倒退（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slippedSelf: '¡Ay, resbalé y retrocedí!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发追赶冲刺前进，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      catchupSelf: '¡Remonto {n} casillas, ya os alcanzo!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：抽到新道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      gainItemSelf: '¡Genial, me tocó {item}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中顺风加速前冲，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      boostSelf: '¡Viento a favor, avanzo {n} casillas más!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中打滑格后退，{n} 为后退格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slipSelf: '¡Ay, resbalé y retrocedí {n} casillas!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中茶歇格休息喝茶（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      restSelf: 'Descanso un rato y me tomo un té.',
      // 用途：双六遥控骰子选点数弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickDiceTitle: 'Elegir resultado',
      // 用途：双六互换或香蕉道具选目标弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickTargetTitle: 'Elegir objetivo',
      // 用途：双六棋盘各席位角落当前进度徽标，{cur} 为当前格数，{goal} 为终点格数（宽 56px，11px 字）｜上限：全角 5／半角 9
      tileProgress: '{cur}/{goal}',
      // 用途：双六棋盘席位状态标签：茶歇停步（宽 44px，11px 字）｜上限：全角 4／半角 7
      restTag: 'Pausa',
      // 用途：双六棋盘席位状态标签：持有护盾（宽 44px，11px 字）｜上限：全角 4／半角 7
      shieldTag: 'Escudo',
      // 用途：双六棋盘席位状态标签：双骰生效（宽 44px，11px 字）｜上限：全角 4／半角 7
      doubleTag: 'Doble',
      // 用途：放弃双六对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: '¿Seguro que quieres dejar esta partida de Sugoroku y volver al club?',
      // 用途：双六开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
      matchStartBanner: '¡A jugar!',
      // 用途：双六开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
      firstTurnTag: '{color} inicia',
      // 用途：双六棋盘事件横幅：顺风前冲，{n} 为前进格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBoost: '¡Viento a favor! ¡+{n} casillas!',
      // 用途：双六棋盘事件横幅：打滑后退，{n} 为后退格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSlip: '¡Resbalón! ¡Retrocede {n}!',
      // 用途：双六棋盘事件横幅：触发连掷奖励（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBonus: '¡Tirada extra! ¡Tira otra vez!',
      // 用途：双六棋盘事件横幅：踩中庄园茶歇停步（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRest: '¡Pausa de té! Descansa un turno',
      // 用途：双六棋盘事件横幅：获得新道具，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerGainItem: 'Objeto obtenido: {item}',
      // 用途：双六棋盘事件横幅：手牌已满改为前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerFullHand: '¡Mano llena! ¡Impulso extra!',
      // 用途：双六棋盘事件横幅：同格拍肩借力前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBumpBoost: '¡Empujón amigo! ¡Más avance!',
      // 用途：双六棋盘事件横幅：幸运护盾抵挡生效（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerShield: '¡Escudo activo! ¡Sin rasguño!',
      // 用途：双六棋盘事件横幅：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerUseItem: '¡{name} usa {item}!',
      // 用途：双六棋盘事件横幅：火箭飞冲发动（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRocket: '¡Cohete turbo! ¡A toda mecha!',
      // 用途：双六棋盘事件横幅：香蕉陷阱命中，{target} 为目标角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBanana: '¡{target} resbala con el plátano!',
      // 用途：双六棋盘事件横幅：位置互换生效，{name} 与 {target} 为双方角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSwap: '¡{name} cambia puesto con {target}!',
    },
    items: {
      // 用途：双六道具全名：双倍骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      doubleDice: 'Dado doble',
      // 用途：双六道具手牌短名：双倍骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      doubleDiceShort: 'Doble',
      // 用途：双六道具说明：双倍骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      doubleDiceDesc: 'Tira dos dados este turno y avanza la suma total.',
      // 用途：双六道具全名：遥控骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      remoteDice: 'Dado control',
      // 用途：双六道具手牌短名：遥控骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      remoteDiceShort: 'Control',
      // 用途：双六道具说明：遥控骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      remoteDiceDesc: 'Elige cualquier número del 1 al 6 para caer exacto.',
      // 用途：双六道具全名：位置互换（宽 120px，14px 字）｜上限：全角 8／半角 15
      swapPlace: 'Cambio de sitio',
      // 用途：双六道具手牌短名：位置互换（宽 56px，12px 字）｜上限：全角 4／半角 8
      swapPlaceShort: 'Cambio',
      // 用途：双六道具说明：位置互换（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      swapPlaceDesc: 'Elige a un rival e intercambia al instante vuestras casillas.',
      // 用途：双六道具全名：香蕉陷阱（宽 120px，14px 字）｜上限：全角 8／半角 15
      bananaTrap: 'Trampa plátano',
      // 用途：双六道具手牌短名：香蕉陷阱（宽 56px，12px 字）｜上限：全角 4／半角 8
      bananaTrapShort: 'Plátano',
      // 用途：双六道具说明：香蕉陷阱（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      bananaTrapDesc: 'Lanza una piel de plátano para hacer retroceder a un rival.',
      // 用途：双六道具全名：火箭飞冲（宽 120px，14px 字）｜上限：全角 8／半角 15
      rocketDash: 'Cohete turbo',
      // 用途：双六道具手牌短名：火箭飞冲（宽 56px，12px 字）｜上限：全角 4／半角 8
      rocketDashShort: 'Cohete',
      // 用途：双六道具说明：火箭飞冲（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      rocketDashDesc: 'Acelera un gran tramo de golpe y deja atrás al resto.',
      // 用途：双六道具全名：幸运护盾（宽 120px，14px 字）｜上限：全角 8／半角 15
      luckyShield: 'Escudo suerte',
      // 用途：双六道具手牌短名：幸运护盾（宽 56px，12px 字）｜上限：全角 4／半角 8
      luckyShieldShort: 'Escudo',
      // 用途：双六道具说明：幸运护盾（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      luckyShieldDesc: 'Bloquea de forma automática el siguiente efecto negativo.',
    },
    events: {
      // 用途：双六惊喜事件横幅：全体顺风前冲（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: '¡Fiesta de viento! ¡Todos avanzan!',
      // 用途：双六惊喜事件横幅：大风吹全体位置轮换（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: '¡Vendaval! ¡Todos rotan de sitio!',
      // 用途：双六惊喜事件横幅：随机两人互换，{name} 与 {target} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: '¡Giro loco! ¡{name} y {target} cambian!',
      // 用途：双六惊喜事件横幅：落后者追赶冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: '¡Remontada! ¡{name} avanza +{n}!',
      // 用途：双六惊喜事件横幅：幸运双骰降临（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: '¡Golpe de suerte! ¡Dado doble ya!',
      // 用途：双六惊喜事件横幅：领先者踩滑退步，{target} 为领先角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: '¡Descuido líder! ¡{target} resbala!',
      // 用途：双六惊喜事件横幅：领跑事件额外赠礼，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlipGift: '¡Sorpresa! ¡Objeto extra: {item}!',
      // 用途：双六惊喜事件横幅：彩虹桥飞跃（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: '¡Puente arcoíris! ¡Salto gigante!',
      // 用途：双六惊喜事件横幅：扭蛋派对全员领道具（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: '¡Fiesta cápsula! ¡Objetos para todos!',
    },
    callouts: {
      // 用途：双六特写头顶效果播报：使用道具，{name} 为角色名，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      useItem: '¡{name} usa {item}!',
      // 用途：双六特写头顶效果播报：对目标使用道具，{name} 为使用者，{target} 为目标，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      useItemOnTarget: '¡{name} usa {item} sobre {target}!',
      // 用途：双六特写头顶效果播报：道具互换位置，{name} 与 {target} 为双方角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      swapItem: '¡{name} cambia puesto con {target}!',
      // 用途：双六特写头顶效果播报：顺风前冲，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      boost: '¡{name} avanza con viento +{n}!',
      // 用途：双六特写头顶效果播报：拍肩借力前冲，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      bumpBoost: '¡{name} recibe empujón +{n}!',
      // 用途：双六特写头顶效果播报：手牌已满改为加速，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      fullHandBoost: '¡{name} tiene mano llena: +{n}!',
      // 用途：双六特写头顶效果播报：打滑后退，{name} 为角色名，{n} 为后退格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      slip: '¡{name} resbala -{n} casillas!',
      // 用途：双六特写头顶效果播报：触发连掷奖励，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      bonusRoll: '¡{name} logra tirada extra! ¡Repite!',
      // 用途：双六特写头顶效果播报：茶歇停步一回合，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      rest: '{name} hace pausa de té un turno',
      // 用途：双六特写头顶效果播报：抽到道具，{name} 为角色名，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      gainItem: '¡{name} obtiene: {item}!',
      // 用途：双六特写头顶效果播报：护盾抵挡负面效果，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      shieldBlock: '¡El escudo de {name} frena el golpe!',
      // 用途：双六特写头顶效果播报：顺风气球全员前进，{name} 为触发者，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: '¡{name} activa globo! ¡Todos +{n}!',
      // 用途：双六特写头顶效果播报：大风吹全员换位，{name} 为触发者（宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: '¡{name} desata vendaval! ¡Todos rotan!',
      // 用途：双六特写头顶效果播报：惊喜对调互换，{name} 为触发者，{target} 为互换对象（宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: '¡{name} cambia por sorpresa con {target}!',
      // 用途：双六特写头顶效果播报：借力冲刺追赶，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: '¡{name} hace remontada +{n}!',
      // 用途：双六特写头顶效果播报：双倍好运获得双骰，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: '¡{name} logra suerte doble! ¡Dado doble!',
      // 用途：双六特写头顶效果播报：陷阱令领先者打滑，{name} 为触发者，{target} 为目标角色名，{n} 为后退格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: '¡{name} activa trampa! ¡{target} -{n}!',
      // 用途：双六特写头顶效果播报：彩虹桥飞跃，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: '¡{name} cruza puente arcoíris +{n}!',
      // 用途：双六特写头顶效果播报：扭蛋派对全员领道具，{name} 为触发者（宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: '¡{name} abre fiesta cápsula! ¡Objetos!',
    },
    rulesModal: {
      // 用途：双六规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Reglas de Sugoroku',
      // 用途：双六规则弹窗段落小标题：竞速与冲线（宽 260px，15px 字）｜上限：全角 17／半角 31
      raceTitle: 'Carrera y meta',
      // 用途：双六规则弹窗正文：竞速与冲线说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      raceBody: 'Tirad por turnos por el paseo del señorío. Quien cruce primero gana; en llegada exacta, el exceso rebota atrás.',
      // 用途：双六规则弹窗段落小标题：奇趣格子（宽 260px，15px 字）｜上限：全角 17／半角 31
      tilesTitle: 'Casillas sorpresa',
      // 用途：双六规则弹窗正文：奇趣格子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      tilesBody: 'El camino incluye impulsos de viento, resbalones, tiradas extra, pausas de té, objetos y eventos festivos.',
      // 用途：双六规则弹窗段落小标题：欢快道具（宽 260px，15px 字）｜上限：全角 17／半角 31
      itemsTitle: 'Objetos festivos',
      // 用途：双六规则弹窗正文：欢快道具说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      itemsBody: 'Antes de tirar puedes usar doble dado, control, cambio, plátano, cohete o escudo. Con mano llena, aceleras.',
      // 用途：双六规则弹窗段落小标题：拍肩借力与连锁（宽 260px，15px 字）｜上限：全角 17／半角 31
      chainTitle: 'Empujón y cadenas',
      // 用途：双六规则弹窗正文：拍肩借力与连锁说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      chainBody: 'Coincidir con un amigo da un empujón hacia delante; encadenar casillas especiales crea avances divertidos.',
    },
    result: {
      // 用途：双六终局排行各席位进度显示，{cur} 为最终格数，{goal} 为终点格数（宽 96px，13px 字）｜上限：全角 7／半角 13
      progressUnit: 'Ruta {cur}/{goal}',
      // 用途：双六终局排行已冲线徽标（宽 88px，12px 字）｜上限：全角 7／半角 13
      finishedTag: 'En meta',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tablero y cartas de objeto en orden, ¡empezamos el Sugoroku!',
          // 用途：露斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Anda, qué buen tramo me ahorra este viento a favor!',
          // 用途：露斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Qué buena racha, repito tirada; ¡voy a planearla bien!',
          // 用途：露斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Uy, resbalé con el plátano! Toca reorganizar mi ruta.',
          // 用途：露斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Esta casilla ha revuelto a todos, ¡qué animada está la mesa!',
          // 用途：露斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guardé esta carta justo para este instante, ¡qué oportuna!',
          // 用途：露斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un respiro en la pausa de té y al turno siguiente sigo.',
          // 用途：露斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Primera en cruzar la meta! ¡Aventura planeada al detalle!',
        },
        male: {
          // 用途：维诺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Casillas y objetos comprobados. Empecemos en orden.',
          // 用途：维诺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Un gran impulso favorable; voy muy adelantado al horario.',
          // 用途：维诺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Buen resultado y tirada adicional para mantener el ritmo.',
          // 用途：维诺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Resbalé varias casillas atrás. Pasé por alto ese tramo.',
          // 用途：维诺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'El imprevisto alteró el orden. Verificaré cada posición.',
          // 用途：维诺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Reservé este objeto para el momento justo. Observa.',
          // 用途：维诺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Aprovecho esta pausa de té para ordenar mis próximos pasos.',
          // 用途：维诺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primero en cruzar la meta en orden. Un ritmo muy grato.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Té y dados preparados; disfrutemos con calma del Sugoroku.',
          // 用途：瑟菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Esta brisa me lleva bien lejos, qué paseo tan sosegado.',
          // 用途：瑟菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vaya, hoy me acompaña la suerte y puedo tirar otra vez.',
          // 用途：瑟菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ay, me he resbalado unas casillas… qué descuido el mío.',
          // 用途：瑟菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Qué giro tan inesperado; toda la mesa se ha animado.',
          // 用途：瑟菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Con permiso, voy a aprovechar este buen objeto ahora.',
          // 用途：瑟菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Me quedo a tomar un té; id pasando, luego os alcanzo.',
          // 用途：瑟菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gracias por acompañarme; cruzar primera me hace muy feliz.',
        },
        male: {
          // 用途：斐洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Por fin todos en mesa! ¡A medir suerte en el Sugoroku!',
          // 用途：斐洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Brutal! ¡Menudo estirón al frente! ¿Mola o no mola?',
          // 用途：斐洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Ja, hoy no me frena nadie! ¡Allá va otra tirada!',
          // 用途：斐洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Tsk! ¿Quién tiró ese plátano? ¡Ahora mismo remonto!',
          // 用途：斐洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Ja, todo el tablero patas arriba! ¡Así sí da gusto!',
          // 用途：斐洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Mira mi objeto estrella! ¡Hora de cambiar el ritmo!',
          // 用途：斐洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bueno, me tomo un té aquí; corred vosotros sin prisa.',
          // 用途：斐洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Ja, victoria mía! ¡Otro día repetimos mesa de Sugoroku!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Mi corderito me anima desde aquí! ¡Al lío con el Sugoroku!',
          // 用途：米绒双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Hala, qué lejos llegué! ¡Más veloz que un cordero saltando!',
          // 用途：米绒双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Jeje, ¡qué suerte! ¡Mira, mira, puedo tirar otra vez!',
          // 用途：米绒双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Bua, resbalé con el plátano! ¡Eso no se hace!',
          // 用途：米绒双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Hala, qué ventolera festiva! ¡Todos cambiamos de sitio!',
          // 用途：米绒双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Jeje, guardé un objeto genial y ¡lo saco ahora mismo!',
          // 用途：米绒双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '¡Pausa de té! Comparto un dulcecito con mi corderito.',
          // 用途：米绒双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Sí, primera en meta! ¡Doble cena para mi corderito!',
        },
        male: {
          // 用途：塔珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sin prisas, colocamos las fichas y paseamos el Sugoroku.',
          // 用途：塔珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oye, este viento me ahorra un buen trecho de caminata.',
          // 用途：塔珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Anda, qué bien rueda hoy. Pues nada, tiro otra vez.',
          // 用途：塔珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¿Resbalón con plátano? No pasa nada, ya remontaré.',
          // 用途：塔珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ja, menudo revuelo nos ha movido a todos. Qué curioso.',
          // 用途：塔珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Saco yo también un objeto para animar un poco la tarde.',
          // 用途：塔珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un té fresquito al sol en esta pausa… qué a gusto se está.',
          // 用途：塔珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ja, sin correr y llegué el primero. Qué buen rato.',
        },
      },
      field: {
        female: {
          // 用途：莉芙双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Como al cuidar el campo, vayamos disfrutando el paseo.',
          // 用途：莉芙双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Mira qué estirón con el viento… ¡avanza rapidísimo!',
          // 用途：莉芙双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Qué suerte tengo hoy, puedo tirar y avanzar un poco más.',
          // 用途：莉芙双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ay, me resbalé hacia atrás… con lo bien que avanzaba.',
          // 用途：莉芙双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Cambió todo el tablero de golpe, qué caminos tan vivos.',
          // 用途：莉芙双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Saco el objeto que tenía guardado, ¡estad atentos!',
          // 用途：莉芙双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Descanso un poco aquí y miro las florecillas del camino.',
          // 用途：莉芙双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Llegué primera tan tranquila… qué buena cosecha hoy.',
        },
        male: {
          // 用途：芮可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cada paso vale oro; ¡no desperdiciemos ni una tirada!',
          // 用途：芮可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Bien! ¡Tanto camino gratis sí que sale rentable!',
          // 用途：芮可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¿Tirada extra con esta racha? ¡No pienso desaprovecharla!',
          // 用途：芮可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tsk, tanto esfuerzo tirado por un resbalón. Qué rabia.',
          // 用途：芮可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Todo revuelto de golpe! Toca proteger bien mi ventaja.',
          // 用途：芮可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Un buen objeto se usa en el punto justo: allá va este.',
          // 用途：芮可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Parar un turno ahorra fuerzas; luego recupero terreno.',
          // 用途：芮可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Sin malgastar un paso y primero en meta! ¡Bien ganado!',
        },
      },
      mine: {
        female: {
          // 用途：诺珥双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '…Ya estoy lista. Empecemos el Sugoroku.',
          // 用途：诺珥双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '…El viento me llevó muy lejos. Qué ligero.',
          // 用途：诺珥双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '…Buena suerte. Puedo volver a tirar.',
          // 用途：诺珥双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '…Pisé un plátano. Miraré mejor el suelo.',
          // 用途：诺珥双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '…Todo se animó de pronto. Cambiamos de lugar.',
          // 用途：诺珥双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '…Este objeto lo voy a usar ahora.',
          // 用途：诺珥双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '…Una pausa de té. Aquí se está tranquilo.',
          // 用途：诺珥双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '…Crucé primera. Hoy me lo he pasado muy bien.',
        },
        male: {
          // 用途：赛穆双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rutas y reglas de objetos revisadas. Empecemos.',
          // 用途：赛穆双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Buen empuje hacia delante. Un avance muy sólido.',
          // 用途：赛穆双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Buen resultado. Procedo con mi tirada adicional.',
          // 用途：赛穆双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Suelo resbaladizo y retroceso. Descuido mío.',
          // 用途：赛穆双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Evento general. Primero compruebo las nuevas posiciones.',
          // 用途：赛穆双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Momento oportuno. Activo este objeto para avanzar.',
          // 用途：赛穆双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pausa de té reglamentaria; viene bien un trago caliente.',
          // 用途：赛穆双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Recorrido completado primero y firme. Gran partida.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Oye, a ver quién cruza antes la meta! ¡Sin tregua!',
          // 用途：缇澜双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Ja, a toda velocidad con el viento! ¡Qué subidón!',
          // 用途：缇澜双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Toma ya! ¡En racha y vuelvo a tirar para escaparme!',
          // 用途：缇澜双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡¿Quién dejó un plátano a mis pies?! ¡Ya verás tú!',
          // 用途：缇澜双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Ja, menudo caos! ¡Cuanto más movido, más corro yo!',
          // 用途：缇澜双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Toma esto! ¡Saco mi carta estrella y voy a por el liderato!',
          // 用途：缇澜双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '¡Vale, un té rápido y paro un turno, pero corred más!',
          // 用途：缇澜双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Primera! ¿Qué, echamos otra carrera de Sugoroku?',
        },
        male: {
          // 用途：泊恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Al lío! ¡Prohibido picarse si os toca un plátano!',
          // 用途：泊恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Oye, menudo empujón con viento en popa! ¡Qué chollo!',
          // 用途：泊恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Tengo la mano caliente, así que tiro otra vez!',
          // 用途：泊恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Uy, menudo patinazo hacia atrás! ¡Casi me la pego!',
          // 用途：泊恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Vaya vendaval de cambios! ¡Más movido que alta mar!',
          // 用途：泊恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Solo por animar la mesa, saco un objetito de broma.',
          // 用途：泊恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Me tomo un té aquí; id tirando que luego os alcanzo.',
          // 用途：泊恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Ja, primero en cruzar! ¡Otro día invito a marisco!',
        },
      },
      processing: {
        female: {
          // 用途：芮塔双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Sin dormirse! Dados y objetos listos, ¡empezamos ya!',
          // 用途：芮塔双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Eso es! ¡Acelerón limpio que recorta medio camino!',
          // 用途：芮塔双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Aprovecho la racha y tiro otra vez sin piedad!',
          // 用途：芮塔双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Tsk, justo en racha y resbalo! ¡Esta me la guardo!',
          // 用途：芮塔双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Anda, una sola casilla da la vuelta a todo! ¡Me gusta!',
          // 用途：芮塔双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Herramienta justa al instante justo: fuera mi objeto!',
          // 用途：芮塔双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '¡Paro un turno a coger aire y luego os paso a todos!',
          // 用途：芮塔双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Meta cruzada limpia y primera! ¡Venga, otra ronda!',
        },
        male: {
          // 用途：柯斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Como en la carpintería, vamos paso a paso sin prisas.',
          // 用途：柯斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Buen impulso del viento; encajó de maravilla este paso.',
          // 用途：柯斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vaya, otra tirada. Pensaré con calma el siguiente paso.',
          // 用途：柯斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Resbalé unas casillas; no pasa nada, luego remonto.',
          // 用途：柯斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'El tablero cambió de golpe, qué sorpresa tan amena.',
          // 用途：柯斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Uso este objeto ahora para afianzar un poco mi avance.',
          // 用途：柯斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un té calentito en la pausa y enseguida retomo la marcha.',
          // 用途：柯斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Paso firme hasta cruzar primero… qué alegría tan grande.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tablero y dados brillan impecables. Empecemos con orden.',
          // 用途：塞菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Avance suave con el viento; un tramo limpio y fluido.',
          // 用途：塞菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Una tirada más, justo lo preciso para abrir ventaja.',
          // 用途：塞菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Pieles de plátano por el suelo… qué falta de limpieza.',
          // 用途：塞菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Todas las posiciones revueltas; demasiado alboroto.',
          // 用途：塞菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Empleo este objeto ahora para despejar mi camino.',
          // 用途：塞菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Aprovecho la pausa para lavarme las manos y tomar té.',
          // 用途：塞菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primera en la meta sin contratiempos. Resultado notable.',
        },
        male: {
          // 用途：诺铎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Fíjate bien, hoy verás mi temple en el Sugoroku!',
          // 用途：诺铎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Ja, directo al frente con este viento! ¡Eso es pulso!',
          // 用途：诺铎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Tirada en su punto exacto! ¡Allá voy con otra más!',
          // 用途：诺铎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Bah, resbalar en un plátano… habrá que fijarse mejor.',
          // 用途：诺铎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Este vendaval mueve a toda la mesa! ¡Tiene su gracia!',
          // 用途：诺铎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Un buen objeto no se guarda de adorno: mira esto!',
          // 用途：诺铎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'La forja no admite prisas. Un té y luego os alcanzo.',
          // 用途：诺铎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Ja, el buen oficio siempre gana! ¡Sugoroku para mí!',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Clic— casillas todas contadas. ¡Arranca el Sugoroku!',
          // 用途：薇珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Clic— ¡este viento duplica mi rendimiento de golpe!',
          // 用途：薇珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Anda, tirada extra! ¡Jamás rechazo un turno gratis!',
          // 用途：薇珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Ay! ¿Quién tiró ese plátano en medio? ¡Queda apuntado!',
          // 用途：薇珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Ja, se descuadran todas las cuentas! ¡Esto se anima!',
          // 用途：薇珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Tenía mis objetos bien ordenados, ¡y este entra clavado!',
          // 用途：薇珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'No pasa nada por parar: aprovecho para medir distancias.',
          // 用途：薇珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Clic— ¡primera registrada! ¡Número uno en el balance!',
        },
        male: {
          // 用途：米昂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Eh… ya ordené mi ficha y objetos. Buena partida.',
          // 用途：米昂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Anda, el viento me llevó tan lejos que casi me pierdo.',
          // 用途：米昂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Eh, me tocó tirar otra vez… pues allá voy de nuevo.',
          // 用途：米昂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ay, resbalé unas cuantas casillas… tendré más cuidado.',
          // 用途：米昂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Todos cambiaron de sitio a la vez, ¡qué animado está!',
          // 用途：米昂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Perdona, quería usar este objeto justo aquí.',
          // 用途：米昂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Me viene bien la pausa de té para aclarar mis ideas.',
          // 用途：米昂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¿Crucé primero de verdad? Hasta me arden las manos.',
        },
      },
      research: {
        female: {
          // 用途：芙缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Qué pasada de casillas y objetos al azar! ¡Empezamos!',
          // 用途：芙缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Mira, qué empujón tan brutal! ¡Qué efecto tan mágico!',
          // 用途：芙缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Hala, otra tirada extra! ¡Mi curva de suerte se dispara!',
          // 用途：芙缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¿Tanto se resbala con un plátano? ¡Apunto la distancia!',
          // 用途：芙缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Hala, fiesta loca en el tablero! ¿Qué pasará ahora?',
          // 用途：芙缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Voy a probar este objeto en campo real, mirad bien!',
          // 用途：芙缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Genial la pausa de té: anoto los datos en mi cuaderno.',
          // 用途：芙缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Éxito total del experimento Sugoroku! ¡Quedé primera!',
        },
        male: {
          // 用途：伊珞双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mmm, veamos la distribución aleatoria de este Sugoroku.',
          // 用途：伊珞双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Un gran salto de casillas; el rendimiento esperado es alto.',
          // 用途：伊珞双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Resultado en el tramo alto. Ejecuto mi tirada extra.',
          // 用途：伊珞双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Qué raro… con tan poca probabilidad y justo resbalo yo.',
          // 用途：伊珞双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Un momento, el orden se reinició. Recalculo la partida.',
          // 用途：伊珞双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Con estas distancias, jugar este objeto es lo óptimo.',
          // 用途：伊珞双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Buena pausa para calcular con calma las casillas restantes.',
          // 用途：伊珞双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Je, incluso con tanto azar, mi cálculo sigue acertando.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Oye, el Sugoroku se juega claro y con brío! ¡Al lío!',
          // 用途：赛琳双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Vaya empujón de viento! ¡Esto sí que sale a cuenta!',
          // 用途：赛琳双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Ja, con la suerte de cara, repito tirada sin dudar!',
          // 用途：赛琳双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Huy, qué trampa de plátano! ¡Casi me voy de bruces!',
          // 用途：赛琳双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Ja, qué jaleo en la mesa! ¡Más vivo que día de feria!',
          // 用途：赛琳双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡El buen género se saca pronto: mirad mi objeto!',
          // 用途：赛琳双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '¡Un té no retrasa nada; enseguida recupero el primer puesto!',
          // 用途：赛琳双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Ja, primera en la meta! ¡Qué mesa más estupenda hoy!',
        },
        male: {
          // 用途：洛缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hoy guardo la balanza y que el dado del Sugoroku decida.',
          // 用途：洛缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Buen viento a favor; a decir verdad, un negocio redondo.',
          // 用途：洛缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Je, con esta buena mano repito tirada con mucho gusto.',
          // 用途：洛缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Je, pisar un plátano de golpe… imposible preverlo todo.',
          // 用途：洛缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'El viento cambia a todos de sitio; hagamos borrón y cuenta.',
          // 用途：洛缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guardo un buen objeto en la manga; disfrutad del truco.',
          // 用途：洛缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Sin apuro, saboreo un té por aquí; pasad vosotros.',
          // 用途：洛缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primero sin prisas. Otro día os invito a un té y charlamos.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bah, ¡solo juego porque pasaba por aquí! ¡Empieza ya!',
          // 用途：茜梨双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Bah, un poco de viento! ¡Tampoco es que presuma!',
          // 用途：茜梨双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Otra tirada! ¡Normal, yo siempre tengo esta suerte!',
          // 用途：茜梨双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Oye! ¿Quién tiró ese plátano? ¡Lo hiciste adrede!',
          // 用途：茜梨双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Qué lío es este de pronto! ¡A mí no me dejáis atrás!',
          // 用途：茜梨双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Mira bien que saco mi objeto! ¡Luego no te quejes!',
          // 用途：茜梨双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bah, solo me apetecía un té, ¡no estoy cansada ni nada!',
          // 用途：茜梨双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Primera, obvio! ¡Cuando quieras te doy la revancha!',
        },
        male: {
          // 用途：奥林双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Como prometí, te acompaño en el Sugoroku. Sin prisas.',
          // 用途：奥林双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'El viento me lleva un buen tramo; qué paseo tan grato.',
          // 用途：奥林双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'La suerte me da otra tirada; sigo adelante tranquilo.',
          // 用途：奥林双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Un pequeño resbalón; no importa, ya iré recuperando.',
          // 用途：奥林双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Qué imprevisto tan alegre, ha animado a toda la mesa.',
          // 用途：奥林双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Uso este objeto para mantener un ritmo bien sereno.',
          // 用途：奥林双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Una pausa de té viene de maravilla para charlar un rato.',
          // 用途：奥林双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Disfrutar el camino con todos vale más que ganar.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Los astros me guían al Sugoroku! ¡Barrera de aventura, ya!',
          // 用途：妮娅双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Vendaval estelar activo! ¡Cruzo el puente arcoíris de golpe!',
          // 用途：妮娅双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Brilla el astro otra vez! ¡Invoco la segunda tirada!',
          // 用途：妮娅双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Bua! ¡Trampa de plátano! ¡Olvidé el hechizo antideslizante!',
          // 用途：妮娅双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Viento del caos astral! ¡Los engranajes del destino giran!',
          // 用途：妮娅双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Carta mágica dormida, acude a mi llamado ahora mismo!',
          // 用途：妮娅双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Toda maga recarga su maná… me tomo un té dulce un turno.',
          // 用途：妮娅双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Victoria de la maga estelar! …¡No me sonrojo tras el plano!',
        },
        male: {
          // 用途：赫曼双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Dejé mi conejito en la esquina mirando; vamos al Sugoroku.',
          // 用途：赫曼双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡Hala, qué lejos me lleva este viento como un lazo rosa!',
          // 用途：赫曼双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Ay, tiré despacito y conseguí tirada extra! ¡Qué alegría!',
          // 用途：赫曼双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Uy, mis pies grandes resbalaron… hasta mi conejito se apura.',
          // 用途：赫曼双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Todo el mundo gira alegre como en una verbena del señorío.',
          // 用途：赫曼双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Saco mi objeto con mucho cuidado; ojalá me eche una mano.',
          // 用途：赫曼双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pausa perfecta para tomar té de flores con mi conejito.',
          // 用途：赫曼双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Crucé primero de verdad… casi se me saltan las lágrimas.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Tilín— no soy una niña! ¡Esta directora juega al Sugoroku!',
          // 用途：蜜可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡A tope! ¡Este estirón sube más que una racha de ventas!',
          // 用途：蜜可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Hala, otra tirada extra! ¡Mi suerte hoy está por las nubes!',
          // 用途：蜜可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Qué rabia! ¿Quién tira plátanos a la directora? ¡No vale!',
          // 用途：蜜可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Hala, giro total del tablero! ¡Qué mercado tan movido!',
          // 用途：蜜可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Tilín! ¡Entra en acción la carta estrella de la directora!',
          // 用途：蜜可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '¡Tomo leche dulce en la pausa y luego vuelvo a liderar!',
          // 用途：蜜可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Victoria sin esfuerzo! ¡Haced sonar mi campanilla!',
        },
        male: {
          // 用途：克洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Reloj a cero. Evaluemos la volatilidad de este Sugoroku.',
          // 用途：克洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Me ajusto las gafas… este impulso aporta un gran margen.',
          // 用途：克洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Tirada extra activada. La ventaja ya se inclina hacia mí.',
          // 用途：克洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Perdí varias casillas al resbalar… subestimé el riesgo.',
          // 用途：克洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'El evento reinició todas las posiciones. Toca reevaluar.',
          // 用途：克洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Desplegar este objeto ahora es la decisión más rentable.',
          // 用途：克洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Un turno de pausa para medir con calma cada ventaja.',
          // 用途：克洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primero en meta. Me ajusto las gafas: el cálculo funciona.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Camino largo… acompáñame hasta la última.',
          // 用途：罗莎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'El viento me lleva a ti. No corras tanto.',
          // 用途：罗莎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Otra tirada! ¿Pediste un deseo por mí?',
          // 用途：罗莎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Me resbalé… mírame un segundo y ya no duele.',
          // 用途：罗莎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Qué lío… da igual, siempre te encuentro.',
          // 用途：罗莎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guardé este objeto mucho tiempo para hoy.',
          // 用途：罗莎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Descanso un turno y te miro tirar el dado.',
          // 用途：罗莎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Llegué antes! Te espero aquí sin moverme.',
        },
        male: {
          // 用途：卢西双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¿Sin cálculo en Sugoroku? Ganaré sonriendo.',
          // 用途：卢西双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Viento a favor. Hasta el clima me aprecia.',
          // 用途：卢西双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¿Otra tirada? Sería descortés rechazarla.',
          // 用途：卢西双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Resbalé. Quien se haya reído, tomo nota.',
          // 用途：卢西双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tablero revuelto. En el caos veo más claro.',
          // 用途：卢西双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guardé este objeto justo para este momento.',
          // 用途：卢西双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Tomo té. Seguid, así observo vuestro paso.',
          // 用途：卢西双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Llegué antes. Qué casualidad… sin rencor.',
        },
      },
      house: {
        female: {
          // 用途：琪珂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '¡Me encanta! ¡Ya traje cáscaras de plátano!',
          // 用途：琪珂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '¡A correr! ¡Me colé por la puerta trasera!',
          // 用途：琪珂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¡Tiro otra vez! ¡Hasta el dado está conmigo!',
          // 用途：琪珂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '¡Ay, resbalé! ¡Si esa jugada era mía!',
          // 用途：琪珂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '¡Todos cambiados! ¡Esta vez no fui yo!',
          // 用途：琪珂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '¡Mira! ¡Lo llevaba oculto en mi lazo!',
          // 用途：琪珂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Tomo té. ¿En qué taza hay picante? ¡Adivina!',
          // 用途：琪珂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '¡Primera en casa! ¡La llave grande es mía!',
        },
        male: {
          // 用途：诺恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sugoroku. No me extrañaría ver un plátano.',
          // 用途：诺恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Viento a favor. Al fin algo me ayuda.',
          // 用途：诺恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '¿Repito? Primero veo si este dado es normal.',
          // 用途：诺恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Resbalé. Que salga quien diseñó este suelo.',
          // 用途：诺恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Cambio general. Claro, tenía que pasar esto.',
          // 用途：诺恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Uso el objeto; estorbaba con mis llaves.',
          // 用途：诺恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Descanso. Buena silla: no mira a la pared.',
          // 用途：诺恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primero. Con ruta clara no hay rodeos.',
        },
      },
      robot: {
        female: {
          // 用途：穗序双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unidad Espiga en posición. Protocolo Sugoroku cargado.',
          // 用途：穗序双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Aceleración detectada. Progreso propio muy incrementado.',
          // 用途：穗序双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bonificación de dado validada. Tirada extra activada.',
          // 用途：穗序双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Alerta: penalización por resbalón. Coordenadas retrasadas.',
          // 用途：穗序双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Evento aleatorio global. Posiciones resincronizadas.',
          // 用途：穗序双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Orden de objeto emitida. Ejecutando efecto objetivo.',
          // 用途：穗序双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Casilla de pausa alcanzada. Movimiento pausado un turno.',
          // 用途：穗序双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Carrera concluida, Espiga 1.ª. Módulo afectivo: feliz.',
        },
        male: {
          // 用途：衡尺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unidad Compás en línea. Casillas Sugoroku verificadas.',
          // 用途：衡尺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Canal de impulso conectado. Avance verificado con éxito.',
          // 用途：衡尺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bonificación alta detectada. Tirada extra en cola.',
          // 用途：衡尺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Resbalón registrado. Ajustando parámetros de evasión.',
          // 用途：衡尺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Fluctuación de evento confirmada. Matriz actualizada.',
          // 用途：衡尺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Objeto en inventario activado. Módulo táctico en marcha.',
          // 用途：衡尺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Casilla de descanso alcanzada. Espera de un turno activa.',
          // 用途：衡尺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Meta alcanzada, Compás 1.º. Diagnóstico: …contento.',
        },
      },
    },
  },
};
