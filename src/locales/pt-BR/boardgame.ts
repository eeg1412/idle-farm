// 桌游社与飞行棋：桌游书架大厅、飞行棋开局配置、对局棋盘操作与状态提示、规则说明、终局排行，以及全员 30 位角色的 8 情境飞行棋台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；棋盘角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：桌游社大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Clube de jogos',
  // 用途：桌游社顶部左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Voltar',
  // 用途：飞行棋顶部右侧规则说明按钮（宽 72px，14px 字）｜上限：全角 5／半角 9
  rules: 'Regras',
  games: {
    // 用途：桌游社大厅游戏列表区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    sectionTitle: 'Estante de jogos',
    // 用途：桌游书架飞行棋卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    ludo: 'Ludo aéreo',
    // 用途：桌游书架飞行棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    ludoDesc: 'Clássica corrida de dados',
    // 用途：桌游书架占位卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    comingSoon: 'Em breve',
    // 用途：桌游书架占位卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    comingSoonDesc: 'Mais jogos a caminho',
    // 用途：桌游书架双六卡片与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    sugoroku: 'Sugoroku',
    // 用途：桌游书架双六卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    sugorokuDesc: 'Aventura animada de dados',
    // 用途：桌游书架黑白棋卡片、选择框与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    reversi: 'Reversi',
    // 用途：桌游书架黑白棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    reversiDesc: 'Cerque e vire pra sua cor',
    // 用途：桌游书架抽鬼牌卡片、选择框与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    oldMaid: 'Carta Fantasma',
    // 用途：桌游书架抽鬼牌卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    oldMaidDesc: 'Faça pares e evite o fantasma',
  },
  lobby: {
    // 用途：飞行棋开局配置对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Jogadores',
    // 用途：飞行棋开局配置四人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Jogadores',
    // 用途：飞行棋开局配置二人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode2p: '2 Jogadores',
    // 用途：飞行棋开局配置起飞规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    takeoffLabel: 'Decolagem',
    // 用途：飞行棋开局配置 5 或 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff56: 'Com 5 ou 6',
    // 用途：飞行棋开局配置仅 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff6: 'Só com 6',
    // 用途：飞行棋开局配置 5/6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary56: 'Sai 5/6 · 6 repete · Salto · Rota aérea',
    // 用途：飞行棋开局配置仅 6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary6: 'Sai só 6 · 6 repete · Salto · Rota aérea',
    // 用途：飞行棋开局配置同桌伙伴区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Mesa de oponentes',
    // 用途：飞行棋席位颜色标签：红方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRed: 'Vermelho',
    // 用途：飞行棋席位颜色标签：黄方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatYellow: 'Amarelo',
    // 用途：飞行棋席位颜色标签：蓝方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatBlue: 'Azul',
    // 用途：飞行棋席位颜色标签：绿方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatGreen: 'Verde',
    // 用途：飞行棋开局配置伙伴卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 7
    changeOpponent: 'Trocar',
    // 用途：飞行棋开局配置随机换一批伙伴按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Sortear mesa',
    // 用途：飞行棋开局配置底部主开始按钮（宽 260px，16px 字）｜上限：全角 16／半角 29
    startMatch: 'Iniciar partida',
    // 用途：更换同桌伙伴弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    pickTitle: 'Escolher oponente',
    // 用途：选择伙伴列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'Na mesa',
    // 用途：棋盘席位与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Você',
  },
  table: {
    // 用途：棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnRoll: 'Sua vez de rolar o dado',
    // 用途：棋盘操作区提示条：轮到玩家选择要移动的飞机（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnMove: 'Qual avião eu movo agora?',
    // 用途：棋盘操作区提示条：对手回合，{name} 为角色名（宽 220px，13px 字）｜上限：全角 16／半角 30
    aiTurn: 'Vez de {name}',
    // 用途：棋盘底部掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
    rollDice: 'Rolar',
    // 用途：棋盘骰子结果提示，{n} 为 1–6 点数（宽 160px，13px 字）｜上限：全角 12／半角 22
    rolled: 'Tirou {n}',
    // 用途：棋盘掷出 6 点获得连掷奖励提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    bonusRoll: 'Oba, tirei 6! Vou rolar de novo!',
    // 用途：棋盘连续三次掷出 6 点本回合作废提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    tripleSix: 'Eita, três 6 seguidos! Perdi a vez.',
    // 用途：棋盘无合法走步自动换手提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    noMove: 'Não tenho jogada, passo a vez.',
    // 用途：棋盘控制栏 1 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed1x: '1×',
    // 用途：棋盘控制栏 2 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed2x: '2×',
    // 用途：棋盘底栏玩家自动托管开关按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    autoPlay: 'Auto',
    // 用途：棋盘顶栏主动放弃当前对局按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    abandon: 'Desistir',
    // 用途：棋盘各席位角落已抵达终点架数徽标，{n} 为 0–4（宽 44px，11px 字）｜上限：全角 4／半角 7
    arrivedCount: '{n}/4',
    // 用途：放弃飞行棋对局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 14／半角 25
    quitConfirmTitle: 'Desistir da partida',
    // 用途：放弃飞行棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    quitConfirmBody: 'Quer mesmo abandonar esta partida de Ludo aéreo e voltar ao clube?',
    // 用途：放弃对局二次确认弹窗确认按钮（宽 106px，15px 字）｜上限：全角 7／半角 12
    quitConfirmOk: 'Desistir',
    // 用途：飞行棋开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
    matchStartBanner: 'Início',
    // 用途：飞行棋开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
    firstTurnTag: '{color} começa',
  },
  rulesModal: {
    // 用途：飞行棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    title: 'Regras do Ludo aéreo',
    // 用途：规则弹窗段落小标题：起飞与连掷（宽 260px，15px 字）｜上限：全角 17／半角 31
    takeoffTitle: 'Decolagem e jogada extra',
    // 用途：规则弹窗正文：起飞与连掷说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    takeoffBody: 'Decole com 5/6 ou só com 6 conforme a regra. Tirar 6 dá outra jogada; três 6 seguidos anulam o turno.',
    // 用途：规则弹窗段落小标题：同色跳格与航线飞跃（宽 260px，15px 字）｜上限：全角 17／半角 31
    jumpTitle: 'Salto de cor e rota aérea',
    // 用途：规则弹窗正文：同色跳格与航线飞跃说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    jumpBody: 'Parar na sua cor pula 4 casas. No início da rota, cruze 12 casas e derrube aviões rivais na pista cruzada.',
    // 用途：规则弹窗段落小标题：叠机与撞子（宽 260px，15px 字）｜上限：全角 17／半角 31
    bumpTitle: 'Empilhar e derrubar',
    // 用途：规则弹窗正文：叠机与撞子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    bumpBody: 'Seus aviões podem empilhar na mesma casa. Cair em peças rivais fora manda todas de volta ao hangar.',
    // 用途：规则弹窗段落小标题：折返与获胜（宽 260px，15px 字）｜上限：全角 17／半角 31
    finishTitle: 'Rebote e vitória',
    // 用途：规则弹窗正文：折返与获胜说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    finishBody: 'Entre na chegada com o número exato; o excesso volta para trás. Quem levar os 4 aviões primeiro vence.',
  },
  result: {
    // 用途：飞行棋终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
    finalTitle: 'Placar final',
    // 用途：终局结算弹窗冠军徽章标签（宽 88px，12px 字）｜上限：全角 7／半角 13
    championTag: 'Campeão',
    // 用途：终局排行顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 7
    rankLabel: '{n}º lugar',
    // 用途：终局排行各席位抵达架数显示，{n} 为 0–4（宽 96px，13px 字）｜上限：全角 7／半角 13
    arrivedUnit: 'Meta {n}/4',
    // 用途：终局弹窗底部再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Jogar de novo',
    // 用途：终局弹窗底部返回桌游社大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Voltar ao clube',
    // 用途：飞行棋冲线庆祝阶段棋盘上方横幅标题（横幅宽 280px，24px 字）｜上限：全角 11／半角 20
    victoryBanner: 'Campeão!',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tudo pronto? Dado e aviões em ordem, bora começar!',
        // 用途：露斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oba, um seis! Posso rolar de novo, vou planejar bem.',
        // 用途：露斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu aviãozinho decolou na hora, seguindo a ordem.',
        // 用途：露斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Bem no atalho da minha cor! Que baita avanço!',
        // 用途：露斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Eita, caí bem na sua casa! Vai descansar no hangar.',
        // 用途：露斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Puxa, tava indo tão bem! Agora preciso refazer o plano.',
        // 用途：露斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Esse chegou na hora certinha, logo organizo o resto!',
        // 用途：露斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Os quatro no destino sem atraso, tudo certinho!',
      },
      male: {
        // 用途：维诺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tabuleiro e aviões alinhados. Vamos rolar em ordem.',
        // 用途：维诺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Um seis. Uma jogada extra que ajuda meu plano.',
        // 用途：维诺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião decolou. Vou conferir cada casa adiante.',
        // 用途：维诺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Exatamente no atalho; ganhei boa margem no cronograma.',
        // 用途：维诺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Mesma casa. Desculpe, pela regra seu avião retorna.',
        // 用途：维诺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Meu avião voltou ao hangar. Deixei passar esse risco.',
        // 用途：维诺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Este avião entrou na chegada com erro zero.',
        // 用途：维诺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Todos os quatro chegaram em ordem. Excelente partida.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Acabei de trazer chá e biscoitos; vamos jogar com calma.',
        // 用途：瑟菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ora, tirei seis! A sorte está bem gentil comigo hoje.',
        // 用途：瑟菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu aviãozinho levantou voo; fiquem de olho na rota.',
        // 用途：瑟菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Justo no atalho da minha cor, que trecho tranquilo.',
        // 用途：瑟菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Com licença, parei aqui. Tome um chá lá no hangar.',
        // 用途：瑟菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Nossa, você me mandou de volta… que descuido o meu.',
        // 用途：瑟菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Este avião chegou em segurança, fico bem mais calma.',
        // 用途：瑟菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Obrigada pela companhia, me diverti muito nesta mesa.',
      },
      male: {
        // 用途：斐洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Finalmente na mesa! Bora medir quem tá com mais sorte!',
        // 用途：斐洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ei, tirei seis! Ninguém me segura hoje, lá vai de novo!',
        // 用途：斐洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Olha só meu avião decolando pra puxar a liderança!',
        // 用途：斐洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Show! Atalho aéreo direto! Jogada de mestre, não é?',
        // 用途：斐洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Foi mal, parceiro, acertei em cheio! Espera no hangar!',
        // 用途：斐洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Putz, me mandou de volta pra base! Já vou buscar!',
        // 用途：斐洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Um já chegou firme! Tô pertinho de levar o troféu!',
        // 用途：斐洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, campeão! Outro dia a gente reúne a turma de novo!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Meu cordeirinho já tá torcendo aqui! Vamos começar!',
        // 用途：米绒飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oba, tirei seis! Olha só, posso jogar outra vez!',
        // 用途：米绒飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Decolando! Meu avião pula igual cordeirinho solto!',
        // 用途：米绒飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Uau, que salto enorme! Até o cordeirinho arregalou o olho!',
        // 用途：米绒飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hehe, de volta pro hangar! Não briga com o cordeirinho!',
        // 用途：米绒飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Buá, você derrubou meu aviãozinho! Que maldade!',
        // 用途：米绒飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Eba, mais um avião chegou inteirinho no destino!',
        // 用途：米绒飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Oba, primeiro lugar! Hoje tem ração extra pro cordeiro!',
      },
      male: {
        // 用途：塔珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sem pressa, vamos ajeitar os aviões e rolar o dado.',
        // 用途：塔珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Olha, saiu seis sem nem fazer força. Vou jogar de novo.',
        // 用途：塔珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Beleza, meu avião saiu devagarinho pra passear.',
        // 用途：塔珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Opa, bem no atalho da minha cor. Poupou um bom trecho.',
        // 用途：塔珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Desculpa aí, parei bem nessa casa. Descansa no hangar.',
        // 用途：塔珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Voltou pro curral? Tudo bem, já já ele decola de novo.',
        // 用途：塔珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mais um chegou tranquilo na chegada. Dá até gosto.',
        // 用途：塔珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, fui devagar e cheguei em primeiro. Valeu a mesa!',
      },
    },
    field: {
      female: {
        // 用途：莉芙飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'É igual cuidar de mudinhas: sem pressa, passo a passo.',
        // 用途：莉芙飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Olha, tirei seis! A sorte brotou feito folha nova.',
        // 用途：莉芙飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu aviãozinho decolou, avançando devagarinho.',
        // 用途：莉芙飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Pegou o atalho bem certinho… cresceu rápido!',
        // 用途：莉芙飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Desculpe, caí bem aí… vou te mandar pro hangar.',
        // 用途：莉芙飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ah, voltou bem no meio do caminho… que peninha.',
        // 用途：莉芙飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mais um avião chegou direitinho lá no destino.',
        // 用途：莉芙飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Os quatro colhidos na meta! Que sorte boa hoje.',
      },
      male: {
        // 用途：芮可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cada ponto conta; nada de desperdiçar nenhuma casa!',
        // 用途：芮可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Boa! Seis e jogada extra, aí sim compensa muito!',
        // 用途：芮可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião decolou, e sem dar nenhuma volta à toa.',
        // 用途：芮可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Atalho de graça! Olha quanto caminho economizei!',
        // 用途：芮可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Quem mandou fechar minha pista? Volta pro hangar!',
        // 用途：芮可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tsc, meia volta perdida à toa! Essa doeu.',
        // 用途：芮可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Enfim guardado na meta, sem perder um só passo.',
        // 用途：芮可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Os quatro na conta certa! Essa vitória é minha!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '…Já sentei. Pode começar a rolar o dado.',
        // 用途：诺珥飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '…Saiu seis. Posso jogar de novo.',
        // 用途：诺珥飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '…Meu avião decolou.',
        // 用途：诺珥飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '…Peguei o atalho. Foi bem longe.',
        // 用途：诺珥飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '…Desculpe, meu avião bateu no seu.',
        // 用途：诺珥飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '…Voltou ao hangar. Da próxima eu desvio.',
        // 用途：诺珥飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '…Este chegou seguro na meta.',
        // 用途：诺珥飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '…Fiquei em primeiro. Hoje foi bem legal.',
      },
      male: {
        // 用途：赛穆飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Conferi rotas e regras. Podemos começar direito.',
        // 用途：赛穆飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Tirou seis. Sigo com minha jogada adicional.',
        // 用途：赛穆飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião saiu. Primeiro garanto a pista externa.',
        // 用途：赛穆飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Rota bem calculada. Esse atalho ajuda o ritmo.',
        // 用途：赛穆飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Conflito de rota. Pela regra, seu avião retorna.',
        // 用途：赛穆飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Descuidar da retaguarda deu nisso. Justo.',
        // 用途：赛穆飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mais um avião na meta. Percurso sem problemas.',
        // 用途：赛穆飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Os quatro chegaram firmes. Gostei do primeiro lugar.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ei, bora ver quem fecha os quatro antes! Sem moleza!',
        // 用途：缇澜飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Isso aí, seis! Tô embalada, lá vai outra jogada!',
        // 用途：缇澜飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião decolou com tudo pra deixar todos pra trás!',
        // 用途：缇澜飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Haha, direto pela rota aérea! Que velocidade boa!',
        // 用途：缇澜飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Acertei! Quem travar minha rota volta pro fim da fila!',
        // 用途：缇澜飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Poxa, me derrubou no meio do voo! Já vou dar o troco!',
        // 用途：缇澜飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mais um cruzou a linha! Só falta um empurrãozinho!',
        // 用途：缇澜飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, primeiro lugar! Bora pra revanche agora mesmo?',
      },
      male: {
        // 用途：泊恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bora lá! Mas proibido emburrar se voltar pro hangar!',
        // 用途：泊恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Olha esse seis! Melhor que velejar com vento a favor!',
        // 用途：泊恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Subindo âncora! Meu aviãozinho saiu pra dar um rolê!',
        // 用途：泊恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Opa, carona no atalho! Essa viagem valeu demais!',
        // 用途：泊恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Eita, mesma rota! Vou te mandar de volta pro hangar.',
        // 用途：泊恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ué, mal saí do porto e já voltei pro cais?!',
        // 用途：泊恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Atracou bonito! Mais um avião seguro em casa!',
        // 用途：泊恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro lugar! Outro dia pago peixe fresco pra turma!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mexe essas mãos, pega o dado e bora começar logo!',
        // 用途：芮塔飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Aí sim, seis! Aproveito o embalo e rolo outra vez!',
        // 用途：芮塔飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Avião pra pista! Nada de enrolar dentro do hangar!',
        // 用途：芮塔飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Atalho na mosca! Olha só essa arrancada limpa!',
        // 用途：芮塔飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Quem mandou estacionar aí? Volta pro hangar já!',
        // 用途：芮塔飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tsc, mal embalei e você me derrubou! Que bronca!',
        // 用途：芮塔飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Medida exata! Meu avião pousou certinho na meta!',
        // 用途：芮塔飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Os quatro dentro sem rodeio! Bora outra partida!',
      },
      male: {
        // 用途：柯斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Igual lixar madeira: vamos passo a passo, com calma.',
        // 用途：柯斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Olha, tirei seis. Dá para avançar um bom trecho agora.',
        // 用途：柯斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião saiu firme; vou observar bem o caminho.',
        // 用途：柯斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Bem no atalho da cor, encaixou feito peça de madeira.',
        // 用途：柯斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Desculpe mesmo, minha conta caiu bem no seu avião.',
        // 用途：柯斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Voltou ao hangar. Sem problema, a gente recomeça.',
        // 用途：柯斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Passo firme e mais um avião chegou manso na meta.',
        // 用途：柯斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quatro voos tranquilos até vencer… fico feliz demais.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Deixei tabuleiro e dados brilhando. Podem sentar.',
        // 用途：塞菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Um seis, limpo e direto. A vez continua comigo.',
        // 用途：塞菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião saiu. Melhor deixar o caminho livre.',
        // 用途：塞菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Pulo pelo atalho: trajeto limpo e bem ordenado.',
        // 用途：塞菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Essa peça está atrapalhando. Guardo ela no hangar.',
        // 用途：塞菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tirar meu avião da linha assim… que aborrecimento.',
        // 用途：塞菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Entrou na chegada impecável. Dá gosto de ver.',
        // 用途：塞菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Os quatro encerraram limpos. Estou bem satisfeita.',
      },
      male: {
        // 用途：诺铎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Presta atenção: hoje vou te mostrar minha mão certeira!',
        // 用途：诺铎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, um seis! Viu só o controle no pulso?',
        // 用途：诺铎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião entrou na pista, tenta segurar se puder!',
        // 用途：诺铎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Humpf, certinho no atalho! Isso sim é experiência!',
        // 用途：诺铎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Na pista apertada não tem moleza: volta pro hangar!',
        // 用途：诺铎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Humpf, pancada forte essa. Vou lembrar disso.',
        // 用途：诺铎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'No ponto certo! Meu avião cravou na chegada!',
        // 用途：诺铎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, quem sabe faz! Esse primeiro lugar é meu!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cliq— peças conferidas uma a uma. Bora jogar!',
        // 用途：薇珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Opa, um seis! Turno extra eu nunca deixo passar!',
        // 用途：薇珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião saiu do estoque pra garantir bom lugar!',
        // 用途：薇珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Cliq— atalho direto! Esse rendimento valeu ouro!',
        // 用途：薇珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Parou na minha casa? Volta pro hangar pra refazer ficha!',
        // 用途：薇珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Eita, me derrubou no meio do caminho! Tá anotado!',
        // 用途：薇珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Cliq— mais um na meta no prazo! Conta fechada!',
        // 用途：薇珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Vitória total! No balanço final, sou número um!',
      },
      male: {
        // 用途：米昂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hum… já alinhei meus aviões. Bom jogo pra todos.',
        // 用途：米昂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Nossa, tirei seis mesmo… então vou jogar de novo.',
        // 用途：米昂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Com licença, meu aviãozinho também vai decolar.',
        // 用途：米昂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hum, esse atalho foi tão longe que até fiquei tenso.',
        // 用途：米昂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Desculpa, caí bem aí e acabei te batendo sem querer…',
        // 用途：米昂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ah… voltou ao hangar. Vou arrumar ele direitinho.',
        // 用途：米昂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Que bom, esse avião chegou são e salvo no lugar.',
        // 用途：米昂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ué, fiquei em primeiro mesmo? Até esquentou minha mão.',
      },
    },
    research: {
      female: {
        // 用途：芙缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Uau, a probabilidade do dado é demais! Bora começar!',
        // 用途：芙缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oba, seis! Minha taxa de seis hoje tá nas alturas!',
        // 用途：芙缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião decolou! Vamos ver até onde ele vai!',
        // 用途：芙缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Olha só, ativou a rota aérea! Que pulo incrível!',
        // 用途：芙缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Eita, mesma casa! Você voltou pro grupo controle!',
        // 用途：芙缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ué, mal saiu e já voltou? Vou anotar esse dado!',
        // 用途：芙缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Amostra segura na meta! Vai direto pro meu caderno!',
        // 用途：芙缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sucesso total! O experimento de hoje ficou em primeiro!',
      },
      male: {
        // 用途：伊珞飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hum, vou usar esta partida para testar um cálculo.',
        // 用途：伊珞飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Seis: um sexto de chance confirmado. Sigo rolando.',
        // 用途：伊珞飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião saiu. Vou medir as distâncias seguras.',
        // 用途：伊珞飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Acertei o atalho: é a jogada de maior retorno.',
        // 用途：伊珞飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pelos cálculos, te mandar ao hangar é a melhor opção.',
        // 用途：伊珞飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Curioso… com chance tão baixa e você me alcançou.',
        // 用途：伊珞飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chegada exata, sem sobrar um único passo.',
        // 用途：伊珞飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Pois é, meu modelo de rotas passou no teste real.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ei, aqui o jogo é limpo e ágil! Vamos começar!',
        // 用途：赛琳飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, um baita seis! Com a maré boa, jogo de novo!',
        // 用途：赛琳飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião decolou firme pra puxar uma rota longa!',
        // 用途：赛琳飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Opa, que atalho generoso! Essa rota compensa demais!',
        // 用途：赛琳飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Quem atravessar minha rota comercial volta ao hangar!',
        // 用途：赛琳飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Opa, que bote bem dado! Quase me pegou de surpresa!',
        // 用途：赛琳飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Entrega concluída! Mais um avião guardado sem enrolo!',
        // 用途：赛琳飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, carga completa! Hoje ninguém voou mais solto!',
      },
      male: {
        // 用途：洛缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hoje deixo a balança de lado e deixo o dado decidir.',
        // 用途：洛缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Olha, rolou um seis certinho. Jogo mais uma sem cerimônia.',
        // 用途：洛缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Sem pressa, meu aviãozinho vai entrando na pista.',
        // 用途：洛缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Peguei o atalho no embalo; na real, ótimo negócio.',
        // 用途：洛缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Com licença, parei aqui. Toma um chazinho no hangar.',
        // 用途：洛缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hehe, mal embalou e voltou. Jogou direitinho, admito.',
        // 用途：洛缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mais um garantido na conta, no ritmo certinho.',
        // 用途：洛缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro na calma. Outro dia pago um chá pra turma.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Humpf, só tô jogando porque sobrou tempo! Anda logo!',
        // 用途：茜梨飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Seis! Claro, minha sorte sempre foi assim mesmo!',
        // 用途：茜梨飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião decolou! Nem pense em ficar enrolando atrás!',
        // 用途：茜梨飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Humpf, peguei o atalho! Não tô me achando nem nada!',
        // 用途：茜梨飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ei, quem mandou parar no meio? Volta pro hangar!',
        // 用途：茜梨飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Quê?! Derrubou meu avião?! Foi de propósito, né?!',
        // 用途：茜梨飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mais um na meta fácil fácil! Isso é moleza pra mim!',
        // 用途：茜梨飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro lugar, óbvio! Quer revanche? Eu topo quando quiser!',
      },
      male: {
        // 用途：奥林飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Guardei a promessa de jogar com você. Vamos sem pressa.',
        // 用途：奥林飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'É um seis. A sorte me deu mais uma jogada.',
        // 用途：奥林飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu aviãozinho decolou bem. Agora vou passo a passo.',
        // 用途：奥林飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Bem no atalho da cor; esse trecho fluiu muito bem.',
        // 用途：奥林飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Peço desculpas, pela regra seu avião volta ao hangar.',
        // 用途：奥林飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Voltou ao hangar. Tudo bem, logo decola de novo.',
        // 用途：奥林飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Este avião chegou como combinado, fico tranquilo.',
        // 用途：奥林飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Jogar em paz com todos vale bem mais que vencer.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Os astros me guiam à mesa! Barreira celeste, ativar!',
        // 用途：妮娅飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Bênção do hexagrama! Lanço a arte do dado duplo!',
        // 用途：妮娅飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Voa, caça estelar! Decola do altar rumo aos céus!',
        // 用途：妮娅飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Salto astral ativado! Cruzo o céu num piscar de olhos!',
        // 用途：妮娅飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Quem cruzar minha rota estelar cai direto no hangar!',
        // 用途：妮娅飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ai! Minha barreira caiu… esqueci o feitiço de escudo!',
        // 用途：妮娅飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Caça no destino… ei, para de dizer que eu mando bem!',
        // 用途：妮娅飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Vitória da maga estelar! …Não tô corada atrás da planta!',
      },
      male: {
        // 用途：赫曼飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Vou pôr meu coelhinho no canto pra assistir, vamos lá.',
        // 用途：赫曼飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Nossa, joguei de levinho e deu seis! Que surpresa boa!',
        // 用途：赫曼飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Que fofinho esse avião redondo, vou mexer com cuidado.',
        // 用途：赫曼飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Uau, deslizou pela linha colorida feito uma fitinha!',
        // 用途：赫曼飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Desculpa, minha mãozona esbarrou… não machucou, né?',
        // 用途：赫曼飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Puxa, voltou pro hangar… até meu coelhinho ficou triste.',
        // 用途：赫曼飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Meu aviãozinho chegou inteirinho, que alívio bom.',
        // 用途：赫曼飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ganhei mesmo… até lacrimejou o olho de felicidade.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Trim— não sou criança! A diretora também vai jogar!',
        // 用途：蜜可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oba, seis! Jogada extra pra diretora assumir a ponta!',
        // 用途：蜜可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Decolou! O voo principal da diretora vai a mil!',
        // 用途：蜜可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Pegou o atalho! Disparou igual dia de vendas recorde!',
        // 用途：蜜可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Travou a rota da diretora? Volta pra senha no hangar!',
        // 用途：蜜可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Que raiva! Quem deixou derrubar meu avião? Não sou bebê!',
        // 用途：蜜可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Trim! Mais um voo na meta, meta batida com folga!',
        // 用途：蜜可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro lugar fácil! Toca o sininho pra comemorar!',
      },
      male: {
        // 用途：克洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Relógio zerado. Vamos projetar a chance de vitória.',
        // 用途：克洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Seis e jogada extra. O retorno já pende pro meu lado.',
        // 用途：克洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Minha ficha decolou. Primeiro protejo a pista externa.',
        // 用途：克洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ajeito os óculos… esse atalho rende um belo ganho.',
        // 用途：克洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Interceptação precisa. Te devolver serve aos meus planos.',
        // 用途：克洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Alcançado por trás… subestimei sua ousadia na pista.',
        // 用途：克洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mais um avião fechado no prazo, dentro do previsto.',
        // 用途：克洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Primeiro lugar. Ajeito os óculos: precisão compensa.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Joga devagarinho pra ficar mais comigo.',
        // 用途：罗莎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Seis! Até o dado me quer jogando mais.',
        // 用途：罗莎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião saiu — vai colar atrás de você.',
        // 用途：罗莎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Peguei atalho pra chegar perto de você.',
        // 用途：罗莎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Volta pro hangar pra sairmos juntos!',
        // 用途：罗莎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Me derrubou… não quer que eu vá, né?',
        // 用途：罗莎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chegou! Guardei o lugar ao lado pra você.',
        // 用途：罗莎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ganhei! Mas não acaba ainda, joga outra!',
      },
      male: {
        // 用途：卢西飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Dado é sorte. Vamos ver de que lado fica.',
        // 用途：卢西飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Seis. Não olhe minha manga, está vazia.',
        // 用途：卢西飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Meu avião partiu. Podem ir, sem pressa.',
        // 用途：卢西飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Já estava de olho nesse atalho antes.',
        // 用途：卢西飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Com licença. Sua parada era tentadora.',
        // 用途：卢西飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Belo golpe. Retribuirei com toda cortesia.',
        // 用途：卢西飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mais um chegou. Sem pressa, não devagar.',
        // 用途：卢西飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Obrigado. Tiveram duas chances; sabe onde?',
      },
    },
    house: {
      female: {
        // 用途：琪珂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Escolhi o meu! Não mexi na sua roda, tá?',
        // 用途：琪珂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Seis! Hehe, rolo de novo — só olhem!',
        // 用途：琪珂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Girei a chave e decolei! Ninguém me pega!',
        // 用途：琪珂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Fugi pelo atalho! Vocês aí na fila!',
        // 用途：琪珂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pá! Volta pro hangar, já abri a porta!',
        // 用途：琪珂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Me derrubou?! Espera que te pego por trás!',
        // 用途：琪珂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Em casa! Tiro o sapato e tranco a porta!',
        // 用途：琪珂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ganhei! Quem perdeu tem que me elogiar!',
      },
      male: {
        // 用途：诺恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Vamos de Ludo. A planta aqui faz sentido.',
        // 用途：诺恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Seis. Não fiz nada, a sorte veio sozinha.',
        // 用途：诺恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Decolei. Sem tapete na pista, que alívio.',
        // 用途：诺恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Vou pelo atalho. Construíram pra usar.',
        // 用途：诺恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Desculpa, tava na minha rota. Pro hangar.',
        // 用途：诺恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Voltei pro hangar… sabia que tava fácil.',
        // 用途：诺恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Estacionei certinho, sem ficar torto.',
        // 用途：诺恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Venci. Sem palmas, só vamos em silêncio.',
      },
    },
    robot: {
      female: {
        // 用途：穗序飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unidade Sui em posição. Protocolo Ludo aéreo carregado.',
        // 用途：穗序飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Leitura do dado: seis. Jogada adicional ativada.',
        // 用途：穗序飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Decolagem validada. Peça posicionada na pista externa.',
        // 用途：穗序飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Aceleração de cor ativada. Percurso bem reduzido.',
        // 用途：穗序飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Colisão no destino. Peça rival enviada ao hangar.',
        // 用途：穗序飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Alerta: peça própria derrubada. Recalibrando evasão.',
        // 用途：穗序飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Peça chegou à meta com precisão. Progresso atualizado.',
        // 用途：穗序飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partida encerrada, Sui em 1º. Módulo afetivo: contente.',
      },
      male: {
        // 用途：衡尺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Unidade Heng online. Casas verificadas, pronto para jogar.',
        // 用途：衡尺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Valor seis detectado. Jogada extra colocada na fila.',
        // 用途：衡尺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Decolagem liberada. Um avião posicionado na saída.',
        // 用途：衡尺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Canal rápido conectado. Avanço de casa verificado.',
        // 用途：衡尺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Interceptação concluída. Peça rival retornada ao hangar.',
        // 用途：衡尺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Retorno registrado. Margem de segurança será ajustada.',
        // 用途：衡尺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chegada unitária validada. Voos restantes reduzidos.',
        // 用途：衡尺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quatro na meta, Heng em 1º. Diagnóstico: …satisfeito.',
      },
    },
  },
  sugoroku: {
    lobby: {
      // 用途：双六开局配置赛程长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      courseLabel: 'Percurso',
      // 用途：双六开局配置短途赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseShort: 'Curto',
      // 用途：双六开局配置标准赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseStandard: 'Padrão',
      // 用途：双六开局配置冲线规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      finishLabel: 'Regra de meta',
      // 用途：双六开局配置超出即胜按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishOvershoot: 'Cruzar meta',
      // 用途：双六开局配置精确冲线按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishExact: 'Número exato',
    },
    table: {
      // 用途：双六棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
      yourTurnRoll: 'Sua vez de rolar o dado',
      // 用途：双六棋盘操作区提示条：提示掷骰前可使用手牌道具（宽 220px，12px 字）｜上限：全角 18／半角 33
      yourTurnItemHint: 'Use um item antes de rolar',
      // 用途：双六棋盘底部双骰激活态掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
      rollDouble: 'Dado duplo',
      // 用途：双六棋盘单骰结果提示，{n} 为点数（宽 160px，13px 字）｜上限：全角 12／半角 22
      rolled: 'Tirou {n}',
      // 用途：双六棋盘双骰结果提示，{a}、{b} 为两颗骰子点数，{n} 为总点数（宽 220px，13px 字）｜上限：全角 16／半角 30
      rolledDouble: 'Dado duplo: {a}+{b}={n}',
      // 用途：双六棋盘玩家角色气泡第一人称台词：茶歇停步跳过本回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      skipRestSelf: 'Vou tomar um chá nesta rodada e sigo na próxima!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发连掷奖励（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bonusRoll: 'Que sorte boa, vou rolar de novo!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：幸运护盾抵挡负面效果（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      shieldBlocked: 'Ainda bem que meu escudo segurou essa numa boa!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：同格相遇拍肩借力前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bumpBoostSelf: 'Toque amigo no caminho e já saio embalado!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：道具手牌已满改为加速前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      fullHandBoost: 'Minha mão tá cheia, então vou acelerar pra frente!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：使用道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      useItemSelf: 'Decidi: vou usar “{item}” agora!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：发动火箭飞冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      rocketSelf: 'Foguete ligado, vou disparar com tudo!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：主动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swapSelf: 'Ei, troquei de lugar com {target}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：被动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swappedSelf: 'Eita, acabei trocando de lugar com {target}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：向目标丢出香蕉皮，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaThrowSelf: 'Toma essa, joguei uma banana pra {target}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：香蕉皮被目标护盾挡下，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaBlockedSelf: 'Puxa, o escudo de {target} barrou meu lance!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩滑后退无格数提示（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slippedSelf: 'Eita, levei um escorregão e recuei!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发落后者追赶冲刺，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      catchupSelf: 'Ganhei {n} casas de uma vez, já alcancei!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：抽到新道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      gainItemSelf: 'Oba, tirei o item “{item}”!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中顺风格前冲，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      boostSelf: 'Com vento a favor, avancei mais {n} casas!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中打滑格后退，{n} 为后退格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slipSelf: 'Ai, escorreguei e recuei {n} casas!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中茶歇格停步休息（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      restSelf: 'Hora de descansar; tomo um chá e já sigo.',
      // 用途：双六遥控骰子选点数弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickDiceTitle: 'Escolher resultado',
      // 用途：双六互换或香蕉道具选目标弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickTargetTitle: 'Escolher alvo',
      // 用途：双六棋盘各席位角落当前进度徽标，{cur} 为当前格数，{goal} 为终点格数（宽 56px，11px 字）｜上限：全角 5／半角 9
      tileProgress: '{cur}/{goal}',
      // 用途：双六棋盘席位状态标签：茶歇停步（宽 44px，11px 字）｜上限：全角 4／半角 7
      restTag: 'Pausa',
      // 用途：双六棋盘席位状态标签：持有护盾（宽 44px，11px 字）｜上限：全角 4／半角 7
      shieldTag: 'Escudo',
      // 用途：双六棋盘席位状态标签：双骰生效（宽 44px，11px 字）｜上限：全角 4／半角 7
      doubleTag: 'Duplo',
      // 用途：放弃双六对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Quer mesmo abandonar esta partida de Sugoroku e voltar ao clube?',
      // 用途：双六开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
      matchStartBanner: 'Início',
      // 用途：双六开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
      firstTurnTag: '{color} começa',
      // 用途：双六棋盘事件横幅：顺风前冲，{n} 为前进格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBoost: 'Vento a favor! +{n} casas!',
      // 用途：双六棋盘事件横幅：打滑后退，{n} 为后退格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSlip: 'Escorregão! Volta {n} casas!',
      // 用途：双六棋盘事件横幅：触发连掷奖励（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBonus: 'Jogada extra! Role de novo!',
      // 用途：双六棋盘事件横幅：踩中庄园茶歇停步（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRest: 'Pausa do chá! Descansa 1 vez',
      // 用途：双六棋盘事件横幅：获得新道具，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerGainItem: 'Item obtido: {item}',
      // 用途：双六棋盘事件横幅：手牌已满改为前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerFullHand: 'Mão cheia! Impulso adiante!',
      // 用途：双六棋盘事件横幅：同格拍肩借力前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBumpBoost: 'Toque amigo! Impulso extra!',
      // 用途：双六棋盘事件横幅：幸运护盾抵挡生效（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerShield: 'Escudo ativo! Perigo bloqueado!',
      // 用途：双六棋盘事件横幅：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerUseItem: '{name} usou {item}!',
      // 用途：双六棋盘事件横幅：火箭飞冲发动（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRocket: 'Foguete turbo! Arrancada total!',
      // 用途：双六棋盘事件横幅：香蕉陷阱命中，{target} 为目标角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBanana: '{target} escorregou na banana!',
      // 用途：双六棋盘事件横幅：位置互换生效，{name} 与 {target} 为双方角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSwap: '{name} trocou com {target}!',
    },
    items: {
      // 用途：双六道具全名：双倍骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      doubleDice: 'Dado duplo',
      // 用途：双六道具手牌短名：双倍骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      doubleDiceShort: 'Duplo',
      // 用途：双六道具说明：双倍骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      doubleDiceDesc: 'Role dois dados neste turno e avance a soma total.',
      // 用途：双六道具全名：遥控骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      remoteDice: 'Dado controle',
      // 用途：双六道具手牌短名：遥控骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      remoteDiceShort: 'Controle',
      // 用途：双六道具说明：遥控骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      remoteDiceDesc: 'Escolha livremente um número de 1 a 6 para cair exato.',
      // 用途：双六道具全名：位置互换（宽 120px，14px 字）｜上限：全角 8／半角 15
      swapPlace: 'Troca de lugar',
      // 用途：双六道具手牌短名：位置互换（宽 56px，12px 字）｜上限：全角 4／半角 8
      swapPlaceShort: 'Troca',
      // 用途：双六道具说明：位置互换（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      swapPlaceDesc: 'Escolha alguém na mesa e troque de casa na hora.',
      // 用途：双六道具全名：香蕉陷阱（宽 120px，14px 字）｜上限：全角 8／半角 15
      bananaTrap: 'Casca de banana',
      // 用途：双六道具手牌短名：香蕉陷阱（宽 56px，12px 字）｜上限：全角 4／半角 8
      bananaTrapShort: 'Banana',
      // 用途：双六道具说明：香蕉陷阱（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      bananaTrapDesc: 'Jogue uma casca de banana para fazer um rival recuar.',
      // 用途：双六道具全名：火箭飞冲（宽 120px，14px 字）｜上限：全角 8／半角 15
      rocketDash: 'Foguete turbo',
      // 用途：双六道具手牌短名：火箭飞冲（宽 56px，12px 字）｜上限：全角 4／半角 8
      rocketDashShort: 'Foguete',
      // 用途：双六道具说明：火箭飞冲（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      rocketDashDesc: 'Dispare um grande trecho adiante e abra boa vantagem.',
      // 用途：双六道具全名：幸运护盾（宽 120px，14px 字）｜上限：全角 8／半角 15
      luckyShield: 'Escudo da sorte',
      // 用途：双六道具手牌短名：幸运护盾（宽 56px，12px 字）｜上限：全角 4／半角 8
      luckyShieldShort: 'Escudo',
      // 用途：双六道具说明：幸运护盾（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      luckyShieldDesc: 'Bloqueia automaticamente o próximo efeito negativo.',
    },
    events: {
      // 用途：双六惊喜事件横幅：全体顺风前冲（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: 'Festa do vento! Todo mundo avança!',
      // 用途：双六惊喜事件横幅：大风吹全体位置轮换（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: 'Ventania! Todos giram de posição!',
      // 用途：双六惊喜事件横幅：随机两人互换，{name} 与 {target} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: 'Troca maluca! {name} e {target}!',
      // 用途：双六惊喜事件横幅：落后者追赶冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: 'Virada! {name} dispara +{n} casas!',
      // 用途：双六惊喜事件横幅：幸运双骰降临（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: 'Golpe de sorte! Dado duplo na hora!',
      // 用途：双六惊喜事件横幅：领先者踩滑退步，{target} 为领先角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: 'Vacilo na ponta! {target} escorrega!',
      // 用途：双六惊喜事件横幅：领跑事件额外赠礼，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlipGift: 'Surpresa! Item bônus: {item}!',
      // 用途：双六惊喜事件横幅：彩虹桥飞跃（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: 'Ponte arco-íris! Grande salto!',
      // 用途：双六惊喜事件横幅：扭蛋派对全员领道具（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: 'Festa cápsula! Itens para todos!',
    },
    callouts: {
      // 用途：双六特写头顶效果提示：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      useItem: '{name} usou “{item}”!',
      // 用途：双六特写头顶效果提示：角色对目标使用道具，{name} 为角色名，{target} 为目标角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      useItemOnTarget: '{name} usou “{item}” em {target}!',
      // 用途：双六特写头顶效果提示：使用位置互换道具，{name} 与 {target} 为双方角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      swapItem: '{name} trocou de lugar com {target}!',
      // 用途：双六特写头顶效果提示：顺风前冲，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      boost: '{name} avançou +{n} casas no vento!',
      // 用途：双六特写头顶效果提示：同格拍肩借力前冲，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bumpBoost: '{name}: toque amigo +{n} casas!',
      // 用途：双六特写头顶效果提示：手牌已满改为加速，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      fullHandBoost: '{name} de mão cheia: +{n} casas!',
      // 用途：双六特写头顶效果提示：踩滑后退，{name} 为角色名，{n} 为后退格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      slip: '{name} escorregou -{n} casas!',
      // 用途：双六特写头顶效果提示：触发连掷奖励，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bonusRoll: '{name}: jogada extra! Role de novo!',
      // 用途：双六特写头顶效果提示：踩中茶歇停步一回合，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rest: '{name} parou pro chá e descansa 1 vez',
      // 用途：双六特写头顶效果提示：抽到新道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gainItem: '{name} ganhou o item “{item}”!',
      // 用途：双六特写头顶效果提示：幸运护盾抵挡负面效果，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      shieldBlock: '{name} barrou o perigo com escudo!',
      // 用途：双六特写头顶效果提示：触发顺风气球全员前进，{name} 为触发者名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: '{name}: balão de vento! Todos +{n}!',
      // 用途：双六特写头顶效果提示：触发大风吹全员轮换位置，{name} 为触发者名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: '{name} ativou ventania! Todos giram!',
      // 用途：双六特写头顶效果提示：触发随机惊喜对调，{name} 为触发者名，{target} 为互换对象名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: '{name}: troca surpresa com {target}!',
      // 用途：双六特写头顶效果提示：触发借力冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: '{name} deu arrancada +{n} casas!',
      // 用途：双六特写头顶效果提示：触发双倍好运获得双骰，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: '{name}: sorte em dobro! Dado duplo!',
      // 用途：双六特写头顶效果提示：触发领跑陷阱致目标打滑，{name} 为触发者名，{target} 为领先者名，{n} 为后退格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: '{name} ativou armadilha! {target} -{n}!',
      // 用途：双六特写头顶效果提示：架起彩虹桥飞跃前进，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: '{name} abriu ponte arco-íris! +{n}!',
      // 用途：双六特写头顶效果提示：开启扭蛋派对全员领道具，{name} 为触发者名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: '{name}: festa cápsula! Itens pra todos!',
    },
    rulesModal: {
      // 用途：双六规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Regras do Sugoroku',
      // 用途：双六规则弹窗段落小标题：竞速与冲线（宽 260px，15px 字）｜上限：全角 17／半角 31
      raceTitle: 'Corrida e chegada',
      // 用途：双六规则弹窗正文：竞速与冲线说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      raceBody: 'Rolem o dado por turnos na trilha do solar. Quem cruzar primeiro vence; no modo exato, o excesso volta para trás.',
      // 用途：双六规则弹窗段落小标题：奇趣格子（宽 260px，15px 字）｜上限：全角 17／半角 31
      tilesTitle: 'Casas surpresa',
      // 用途：双六规则弹窗正文：奇趣格子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      tilesBody: 'A trilha traz ventos a favor, escorregões, jogadas extras, pausas do chá, itens e eventos festivos.',
      // 用途：双六规则弹窗段落小标题：欢快道具（宽 260px，15px 字）｜上限：全角 17／半角 31
      itemsTitle: 'Itens divertidos',
      // 用途：双六规则弹窗正文：欢快道具说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      itemsBody: 'Antes de rolar, use dado duplo, controle, troca, banana, foguete ou escudo. Com a mão cheia, você acelera.',
      // 用途：双六规则弹窗段落小标题：拍肩借力与连锁（宽 260px，15px 字）｜上限：全角 17／半角 31
      chainTitle: 'Toque amigo e combos',
      // 用途：双六规则弹窗正文：拍肩借力与连锁说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      chainBody: 'Encontrar alguém na mesma casa dá um empurrão adiante; cair em casas especiais seguidas gera combos animados.',
    },
    result: {
      // 用途：双六终局排行各席位进度显示，{cur} 为最终格数，{goal} 为终点格数（宽 96px，13px 字）｜上限：全角 7／半角 13
      progressUnit: 'Casa {cur}/{goal}',
      // 用途：双六终局排行已冲线徽标（宽 88px，12px 字）｜上限：全角 7／半角 13
      finishedTag: 'Na meta',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tabuleiro e cartas de item em ordem, bora começar o Sugoroku!',
          // 用途：露斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oba, esse vento poupou um baita trecho! Que avanço!',
          // 用途：露斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Sorte boa, posso rolar de novo! Vou planejar direitinho.',
          // 用途：露斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Eita, escorreguei na banana! Preciso reorganizar a rota.',
          // 用途：露斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Essa casa bagunçou todo mundo, a mesa ficou bem animada!',
          // 用途：露斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guardei essa carta certinho pra agora, caiu como uma luva!',
          // 用途：露斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Uma pausinha pro chá pra respirar, na próxima eu corro.',
          // 用途：露斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primeira a cruzar a linha! Aventura planejada nos trinques!',
        },
        male: {
          // 用途：维诺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Casas e itens conferidos. Vamos começar em ordem.',
          // 用途：维诺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ótimo impulso a favor; estou bem adiantado no roteiro.',
          // 用途：维诺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bom resultado e jogada extra para manter o ritmo.',
          // 用途：维诺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Escorreguei algumas casas atrás. Deixei passar esse trecho.',
          // 用途：维诺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'O imprevisto mudou toda a ordem. Vou conferir as posições.',
          // 用途：维诺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Reservei este item para o momento exato. Observe.',
          // 用途：维诺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Aproveito a pausa do chá para rever meus próximos passos.',
          // 用途：维诺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primeiro a cruzar em ordem. Um ritmo realmente agradável.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Chá e dados prontinhos; vamos curtir o Sugoroku com calma.',
          // 用途：瑟菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Essa brisa me levou bem longe, que passeio tranquilo.',
          // 用途：瑟菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ora, a sorte continua gentil comigo e jogo outra vez.',
          // 用途：瑟菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Nossa, escorreguei algumas casas… que descuido o meu.',
          // 用途：瑟菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Que reviravolta inesperada! A mesa toda ficou animada.',
          // 用途：瑟菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Com licença, vou aproveitar este bom item agora.',
          // 用途：瑟菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Fico aqui tomando um chá; podem seguir que já alcanço.',
          // 用途：瑟菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Obrigada pela companhia; cruzar primeiro me deixou feliz.',
        },
        male: {
          // 用途：斐洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mesa completa enfim! Bora ver quem brilha no Sugoroku!',
          // 用途：斐洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Show! Arrancada gigante pra liderança — mandou bem, né?',
          // 用途：斐洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ei, ninguém me segura hoje! Lá vai outra jogada!',
          // 用途：斐洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Putz, quem jogou essa banana?! Já já eu busco de volta!',
          // 用途：斐洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, virou tudo de ponta-cabeça! Assim que é bom!',
          // 用途：斐洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Olha meu item especial entrando pra mudar o ritmo!',
          // 用途：斐洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Beleza, tomo um chá aqui — vão correndo sem pressa!',
          // 用途：斐洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, campeão! Outro dia a gente marca outro Sugoroku!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Meu cordeirinho já tá torcendo! Bora pro Sugoroku!',
          // 用途：米绒双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Uau, que disparada! Mais rápida que cordeirinho solto!',
          // 用途：米绒双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hehe, que sorte! Olha só, posso rolar o dado de novo!',
          // 用途：米绒双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Buá, escorreguei na banana! Que maldade fazer isso!',
          // 用途：米绒双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Uau, que ventinho de festa! Todo mundo trocou de lugar!',
          // 用途：米绒双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Hehe, guardei um item bem legal e vou usar agorinha!',
          // 用途：米绒双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pausa do chá! Vou comer um biscoitinho com meu cordeiro.',
          // 用途：米绒双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Oba, primeiro lugar! Hoje tem ração em dobro pro cordeiro!',
        },
        male: {
          // 用途：塔珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sem pressa, vamos ajeitar as peças e curtir o passeio.',
          // 用途：塔珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Opa, esse vento deu um bom empurrão e poupou as pernas.',
          // 用途：塔珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Olha, tá fluindo fácil hoje. Vou rolar mais uma vez.',
          // 用途：塔珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Escorreguei na banana? Tudo bem, já já alcanço de volta.',
          // 用途：塔珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, essa bagunça espalhou todo mundo — até que é legal.',
          // 用途：塔珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Vou puxar um item aqui também pra animar a rodada.',
          // 用途：塔珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Um chá gelado no solzinho… parada boa pra descansar.',
          // 用途：塔珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, fui na calma e cheguei antes. Que mesa animada!',
        },
      },
      field: {
        female: {
          // 用途：莉芙双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Igual cuidar da horta: vamos curtindo o caminho sem pressa.',
          // 用途：莉芙双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Olha que esticão com o vento… tá crescendo rapidinho!',
          // 用途：莉芙双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Que sorte boa hoje, posso avançar mais uns passinhos.',
          // 用途：莉芙双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ah, escorreguei pra trás… que pena perder esse trecho.',
          // 用途：莉芙双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'O tabuleiro mudou todinho, que trilha mais animada!',
          // 用途：莉芙双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Vou tirar o item que guardei, fiquem de olho, viu?',
          // 用途：莉芙双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Descanso um pouquinho aqui olhando as florzinhas da trilha.',
          // 用途：莉芙双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cruzei primeiro bem tranquila… que colheita boa hoje.',
        },
        male: {
          // 用途：芮可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cada passo custa caro; nada de desperdiçar nenhuma jogada!',
          // 用途：芮可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Boa! Todo esse trecho de graça compensa demais!',
          // 用途：芮可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Jogada extra nessa fase boa? Não deixo passar nunca.',
          // 用途：芮可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tsc, tanto passo perdido num escorregão. Que desperdício.',
          // 用途：芮可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bagunçou tudo de uma vez! Preciso segurar minha frente.',
          // 用途：芮可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Item bom se usa na hora certa: vou mandar este agora.',
          // 用途：芮可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pausar uma rodada poupa fôlego; depois eu recupero.',
          // 用途：芮可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sem perder um passo e primeiro na meta! Vitória merecida!',
        },
      },
      mine: {
        female: {
          // 用途：诺珥双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '…Já estou pronta. Vamos começar o Sugoroku.',
          // 用途：诺珥双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '…O vento me levou bem longe. Que leveza.',
          // 用途：诺珥双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '…Boa sorte. Posso rolar mais uma vez.',
          // 用途：诺珥双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '…Escorreguei na banana. Vou prestar mais atenção.',
          // 用途：诺珥双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '…Ficou tudo agitado. Todo mundo mudou de casa.',
          // 用途：诺珥双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '…Este item eu vou usar agora.',
          // 用途：诺珥双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '…Uma pausa pro chá. Bem calminho aqui.',
          // 用途：诺珥双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '…Cruzei primeiro. Hoje foi muito divertido.',
        },
        male: {
          // 用途：赛穆双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Trilha e regras de itens conferidas. Podemos começar.',
          // 用途：赛穆双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Bom embalo pra frente. Ganho de ritmo bem firme.',
          // 用途：赛穆双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bom resultado. Sigo com minha jogada adicional.',
          // 用途：赛穆双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Piso escorregadio e recuo. Falta de atenção minha.',
          // 用途：赛穆双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Evento geral na mesa. Primeiro checo as novas posições.',
          // 用途：赛穆双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Momento certo. Ativo este item para avançar.',
          // 用途：赛穆双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pausa do chá pela regra; bom pra tomar algo quente.',
          // 用途：赛穆双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Percurso concluído na ponta com firmeza. Bela partida.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ei, bora ver quem cruza a meta antes! Sem dar moleza!',
          // 用途：缇澜双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, voando com esse vento! Assim é que eu gosto!',
          // 用途：缇澜双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Isso aí! Tô embalada e já mando outra jogada!',
          // 用途：缇澜双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Poxa, quem jogou banana no meu pé?! Já vou buscar!',
          // 用途：缇澜双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, virou festa geral! Quanto mais caos, mais eu corro!',
          // 用途：缇澜双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Segura essa! Meu item trunfo vai me pôr na ponta!',
          // 用途：缇澜双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Beleza, tomo um chá rápido — tratem de correr bem!',
          // 用途：缇澜双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primeiro lugar! Bora pra mais uma corrida de Sugoroku?',
        },
        male: {
          // 用途：泊恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bora lá! Só não vale reclamar se pisar numa banana!',
          // 用途：泊恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Opa, que empurrão de vento a favor! Carona de primeira!',
          // 用途：泊恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'A mão tá quente hoje, então lá vai mais uma jogada!',
          // 用途：泊恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Eita, escorregão bravo pra trás! Quase fui pro chão!',
          // 用途：泊恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Eita ventania! Essa mesa balança mais que alto-mar!',
          // 用途：泊恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Só na brincadeira, solto um itemzinho pra animar tudo.',
          // 用途：泊恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Fico num chazinho aqui; sigam na frente que já chego.',
          // 用途：泊恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, cruzei em primeiro! Outro dia pago peixe fresco!',
        },
      },
      processing: {
        female: {
          // 用途：芮塔双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sem enrolar! Dado e itens na mesa, bora começar logo!',
          // 用途：芮塔双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Aí sim! Arrancada limpa que corta metade do caminho!',
          // 用途：芮塔双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Aproveito o embalo e rolo outra vez sem dar trégua!',
          // 用途：芮塔双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tsc, bem embalada e escorrego! Essa vai pra minha conta!',
          // 用途：芮塔双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Opa, uma casa virou o jogo inteiro! Curti demais!',
          // 用途：芮塔双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ferramenta certa na hora certa: lá vai meu item!',
          // 用途：芮塔双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Paro uma pra tomar fôlego e na próxima passo geral!',
          // 用途：芮塔双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cruzei a meta limpa em primeiro! Bora outra rodada!',
        },
        male: {
          // 用途：柯斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Igual trabalhar madeira: vamos passo a passo com calma.',
          // 用途：柯斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Esse vento ajudou bem; o passo encaixou certinho.',
          // 用途：柯斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Olha, mais uma jogada. Vou pensar bem no próximo passo.',
          // 用途：柯斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Escorreguei umas casas; tudo bem, logo eu alcanço.',
          // 用途：柯斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'O tabuleiro mudou num instante, que surpresa divertida.',
          // 用途：柯斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Vou usar este item agora para firmar melhor minha base.',
          // 用途：柯斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Um chá quentinho na parada e já volto firme pra trilha.',
          // 用途：柯斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Passo firme até cruzar primeiro… fico feliz demais.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tabuleiro e dados brilhando. Vamos começar em ordem.',
          // 用途：塞菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Deslizei várias casas com o vento; trajeto bem limpo.',
          // 用途：塞菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Mais uma jogada, na medida certa para abrir distância.',
          // 用途：塞菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Casca de banana jogada no chão… que desleixo irritante.',
          // 用途：塞菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'As posições se embaralharam todas; agito até demais.',
          // 用途：塞菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Vou usar este item agora para deixar minha pista livre.',
          // 用途：塞菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Aproveito para limpar as mãos e tomar um chá sem pressa.',
          // 用途：塞菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cruzei primeiro sem percalços. Resultado bem satisfatório.',
        },
        male: {
          // 用途：诺铎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Presta atenção: hoje vou mostrar meu jeito no Sugoroku!',
          // 用途：诺铎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, puxado pelo ventão pra ponta — assim é que vale!',
          // 用途：诺铎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Pulso no ponto exato! Já emendo outra jogada firme!',
          // 用途：诺铎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Humpf, escorregar numa banana… preciso olhar melhor.',
          // 用途：诺铎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Essa ventania balançou todo mundo — até que foi boa!',
          // 用途：诺铎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Item bom não foi feito pra guardar: olha só esta jogada!',
          // 用途：诺铎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Forja boa não tem pressa. Um chá e depois eu passo.',
          // 用途：诺铎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, quem sabe faz! Esse Sugoroku ficou comigo!',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cliq— casas conferidas uma a uma. Bora pro Sugoroku!',
          // 用途：薇珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Cliq— esse vento dobrou minha eficiência na hora!',
          // 用途：薇珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Opa, jogada extra? Não recuso turno grátis nunca!',
          // 用途：薇珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Eita, quem deixou banana na pista?! Tá bem anotado!',
          // 用途：薇珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ha, o balanço virou todo! Agora sim ficou divertido!',
          // 用途：薇珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guardei meus itens em ordem e esse entra certinho agora!',
          // 用途：薇珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Parar uma rodada não atrapalha: confiro a distância geral.',
          // 用途：薇珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cliq— primeiro lugar fechado! Número um no balanço!',
        },
        male: {
          // 用途：米昂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hum… já deixei peça e itens alinhados. Bom jogo.',
          // 用途：米昂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Nossa, o vento me levou tão longe que até perdi o ritmo.',
          // 用途：米昂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hum, ganhei jogada extra… então vou rolar mais uma vez.',
          // 用途：米昂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ah, escorreguei várias casas… preciso tomar mais cuidado.',
          // 用途：米昂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Todo mundo trocou de lugar de uma vez, quanta animação.',
          // 用途：米昂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Com licença, gostaria de usar este item bem aqui.',
          // 用途：米昂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'A pausa do chá veio a calhar pra organizar as ideias.',
          // 用途：米昂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ué, cruzei primeiro mesmo? Até esquentou minha mão.',
        },
      },
      research: {
        female: {
          // 用途：芙缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Uau, casas e itens aleatórios são demais! Bora começar!',
          // 用途：芙缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Olha só que disparada enorme! Que efeito incrível!',
          // 用途：芙缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oba, outra jogada extra! Minha curva de sorte só sobe!',
          // 用途：芙缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ué, escorrega tão longe na banana? Vou anotar a distância!',
          // 用途：芙缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Uau, festa maluca no tabuleiro! O que será que vem agora?',
          // 用途：芙缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Vou testar este item na prática agora, olhem só!',
          // 用途：芙缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Ótima pausa do chá: aproveito pra anotar tudo no caderno.',
          // 用途：芙缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Demais! Meu experimento de Sugoroku ficou em primeiro!',
        },
        male: {
          // 用途：伊珞双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hum, vou observar a distribuição aleatória deste Sugoroku.',
          // 用途：伊珞双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Um grande avanço de casas; retorno esperado bem alto.',
          // 用途：伊珞双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Resultado na faixa alta. Sigo para minha jogada extra.',
          // 用途：伊珞双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Curioso… chance baixa de escorregar e caiu logo em mim.',
          // 用途：伊珞双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Espere, a ordem mudou toda. Vou recalcular o cenário.',
          // 用途：伊珞双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Pelas distâncias atuais, usar este item é a melhor opção.',
          // 用途：伊珞双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Boa pausa para calcular com calma as casas restantes.',
          // 用途：伊珞双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Pois é, mesmo com tanto acaso, minha conta funcionou.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ei, Sugoroku bom é direto e animado! Bora rolar o dado!',
          // 用途：赛琳双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Opa, que embalo de vento! Negócio bom de verdade!',
          // 用途：赛琳双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Haha, com a sorte a favor eu já mando outra jogada!',
          // 用途：赛琳双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Opa, armaram banana na estrada? Quase levei um tombo!',
          // 用途：赛琳双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, que furdunço bom! Mais animado que dia de feira!',
          // 用途：赛琳双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Mercadoria boa gira rápido: olhem só esse meu item!',
          // 用途：赛琳双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Um chá rápido não atrasa nada; já já retomo a ponta!',
          // 用途：赛琳双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, cruzei em primeiro! Que mesa massa hoje!',
        },
        male: {
          // 用途：洛缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hoje guardo a balança e deixo o dado do Sugoroku decidir.',
          // 用途：洛缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Peguei um bom vento a favor; na real, negócio excelente.',
          // 用途：洛缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hehe, com a mão boa assim eu jogo mais uma com prazer.',
          // 用途：洛缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hehe, pisei numa banana do nada… difícil prever tudo.',
          // 用途：洛缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ventania trocou todo mundo: faz de conta que reabrimos.',
          // 用途：洛缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Também guardo um bom item na manga; apreciem o lance.',
          // 用途：洛缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Sem pressa, degusto um chazinho aqui; fiquem à vontade.',
          // 用途：洛缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primeiro sem correria. Outro dia pago um chá pra turma.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Humpf, só tô jogando porque passei por aqui! Anda logo!',
          // 用途：茜梨双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Humpf, só um ventinho! Não tô me achando nem nada!',
          // 用途：茜梨双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Mais uma jogada! Claro, minha sorte é sempre assim!',
          // 用途：茜梨双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ei! Quem jogou banana no meu pé? Foi de propósito, né?!',
          // 用途：茜梨双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Que bagunça é essa do nada?! Não vou ficar pra trás!',
          // 用途：茜梨双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Olha bem que lá vai meu item — depois não reclama!',
          // 用途：茜梨双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Humpf, só quis tomar um chá aqui, não tô cansada!',
          // 用途：茜梨双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primeiro lugar, óbvio! Quer revanche? Eu topo sempre!',
        },
        male: {
          // 用途：奥林双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Como prometi, te acompanho no Sugoroku. Vamos com calma.',
          // 用途：奥林双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'O vento me levou por um bom trecho; passeio bem gostoso.',
          // 用途：奥林双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'A sorte deu outra jogada; sigo adiante com calma.',
          // 用途：奥林双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Um pequeno escorregão; tudo bem, logo vou alcançando.',
          // 用途：奥林双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Que imprevisto alegre, animou toda a nossa mesa.',
          // 用途：奥林双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Vou usar este item para manter um ritmo tranquilo.',
          // 用途：奥林双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Parar uma rodada pro chá é ótimo pra prosear um pouco.',
          // 用途：奥林双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Curtir esse caminho com todos vale bem mais que vencer.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Os astros me guiam ao Sugoroku! Barreira da aventura, ativar!',
          // 用途：妮娅双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vendaval estelar ativado! Cruzo a ponte arco-íris de vez!',
          // 用途：妮娅双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'O astro brilha de novo! Invoco a arte da segunda jogada!',
          // 用途：妮娅双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ai! Casca de banana… esqueci o feitiço antiderrapante!',
          // 用途：妮娅双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vento do caos astral! As engrenagens do destino giram!',
          // 用途：妮娅双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Carta mágica adormecida, atenda ao meu chamado agora!',
          // 用途：妮娅双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Até maga recarrega mana… vou tomar um chá doce um turno.',
          // 用途：妮娅双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Vitória da maga estelar! …Não tô corada atrás da planta!',
        },
        male: {
          // 用途：赫曼双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Deixei meu coelhinho no canto assistindo; bora pro Sugoroku.',
          // 用途：赫曼双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Uau, esse vento colorido me leva feito uma fitinha solta!',
          // 用途：赫曼双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Nossa, joguei de levinho e deu jogada extra! Que alegria!',
          // 用途：赫曼双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Puxa, meus pezões escorregaram… até o coelhinho se assustou.',
          // 用途：赫曼双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Todo mundo rodando alegre, parece até quermesse do solar.',
          // 用途：赫曼双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Uso meu item com todo cuidado; tomara que dê uma força.',
          // 用途：赫曼双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pausa ótima pra tomar chá de flores com meu coelhinho.',
          // 用途：赫曼双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cruzei primeiro mesmo… até marejou o olho de felicidade.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Trim— não sou criança! A diretora também joga Sugoroku!',
          // 用途：蜜可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Acelera! Esse disparo sobe mais que pico de vendas!',
          // 用途：蜜可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oba, outra jogada extra! A sorte da diretora tá no topo!',
          // 用途：蜜可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Que raiva! Quem joga banana pra diretora? Não vale!',
          // 用途：蜜可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Uau, reviravolta geral! Que mercado mais emocionante!',
          // 用途：蜜可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Trim! Chegou a hora da carta estrela da diretora!',
          // 用途：蜜可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Um leite docinho na pausa e já volto liderando na próxima!',
          // 用途：蜜可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primeiro lugar fácil! Toca o sininho pra comemorar!',
        },
        male: {
          // 用途：克洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Relógio zerado. Vamos medir a volatilidade deste Sugoroku.',
          // 用途：克洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ajeito os óculos… esse impulso rende excelente margem.',
          // 用途：克洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Jogada extra ativada. A vantagem já pende pro meu lado.',
          // 用途：克洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Perdi várias casas no escorregão… subestimei o risco.',
          // 用途：克洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'O evento zerou a distribuição. Preciso reavaliar tudo.',
          // 用途：克洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Usar este item agora é a escolha de maior retorno.',
          // 用途：克洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Uma rodada de pausa para medir a vantagem dos demais.',
          // 用途：克洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primeiro na meta. Ajeito os óculos: precisão compensa.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Pista longa… vai comigo até o fim, tá?',
          // 用途：罗莎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'O vento me leva até você. Não corre!',
          // 用途：罗莎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Rolo de novo! Você torceu por mim, né?',
          // 用途：罗莎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Escorreguei… olha pra trás que já passa.',
          // 用途：罗莎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Misturou tudo… mas eu ainda acho você.',
          // 用途：罗莎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guardei esse item só pra usar hoje.',
          // 用途：罗莎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Descanso uma vez só pra te ver jogar.',
          // 用途：罗莎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cheguei! Te espero aqui, não saio daqui.',
        },
        male: {
          // 用途：卢西双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sem truques aqui? Vencerei no sorriso.',
          // 用途：卢西双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vento a favor. Até o clima colabora.',
          // 用途：卢西双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Posso rolar de novo? Com todo prazer.',
          // 用途：卢西双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Escorreguei. Quem riu aí, já anotei.',
          // 用途：卢西双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tudo bagunçou. Ótimo, enxergo melhor.',
          // 用途：卢西双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guardei bem este item. Hora perfeita.',
          // 用途：卢西双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Tomo um chá e observo o estilo de vocês.',
          // 用途：卢西双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cheguei primeiro. Mero acaso, não ligue.',
        },
      },
      house: {
        female: {
          // 用途：琪珂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Amo Sugoroku! Já trouxe casca de banana!',
          // 用途：琪珂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Bora! Passei pelos fundos sem ninguém ver!',
          // 用途：琪珂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Rolo de novo! Já subornei até o dado!',
          // 用途：琪珂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ai, escorreguei! Esse truque era meu!',
          // 用途：琪珂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Trocou tudo! Aviso logo: não fui eu!',
          // 用途：琪珂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Olha só! Escondi esse item no meu laço!',
          // 用途：琪珂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Hora do chá. Em qual pus pimenta? Adivinha!',
          // 用途：琪珂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Primeira em casa! A chave fica comigo!',
        },
        male: {
          // 用途：诺恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sugoroku. Se houver banana, não estranho.',
          // 用途：诺恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vento a favor. Raro algo me ajudar.',
          // 用途：诺恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Rolo de novo? Deixa eu ver se o dado presta.',
          // 用途：诺恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Escorreguei. Quem projetou esse piso?',
          // 用途：诺恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Todo mundo trocou. Certo, já esperava.',
          // 用途：诺恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Uso o item. Tava ocupando espaço no bolso.',
          // 用途：诺恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Descanso aqui. Ao menos não vira pra parede.',
          // 用途：诺恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cheguei primeiro. Rota clara, sem desvios.',
        },
      },
      robot: {
        female: {
          // 用途：穗序双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unidade Sui em posição. Protocolo Sugoroku carregado.',
          // 用途：穗序双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Aceleração detectada. Progresso próprio muito ampliado.',
          // 用途：穗序双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bônus de dado validado. Jogada extra ativada.',
          // 用途：穗序双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Alerta: penalidade de escorregão. Posição recuada.',
          // 用途：穗序双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Evento aleatório global. Posições ressincronizadas.',
          // 用途：穗序双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Comando de item enviado. Executando efeito alvo.',
          // 用途：穗序双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Casa de pausa atingida. Movimento suspenso por um turno.',
          // 用途：穗序双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Corrida encerrada, Sui em 1º. Módulo afetivo: contente.',
        },
        male: {
          // 用途：衡尺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unidade Heng online. Casas do Sugoroku verificadas.',
          // 用途：衡尺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Canal de impulso conectado. Avanço validado com êxito.',
          // 用途：衡尺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bônus alto detectado. Jogada extra colocada na fila.',
          // 用途：衡尺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Escorregão registrado. Ajustando parâmetros de desvio.',
          // 用途：衡尺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Variação de evento confirmada. Matriz atualizada.',
          // 用途：衡尺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Item do estoque acionado. Módulo tático iniciado.',
          // 用途：衡尺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Casa de descanso atingida. Espera de um turno ativa.',
          // 用途：衡尺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Meta alcançada, Heng em 1º. Diagnóstico: …satisfeito.',
        },
      },
    },
  },
  reversi: {
    lobby: {
      // 用途：黑白棋开局配置先手分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      firstMoveLabel: 'Quem começa',
      // 用途：黑白棋开局配置玩家先手按钮，兼用于统计窗口分类战绩名称（宽 132px，15px 字）｜上限：全角 8／半角 16
      playerFirst: 'Eu começo',
      // 用途：黑白棋开局配置对手先手按钮，兼用于统计窗口分类战绩名称（宽 132px，15px 字）｜上限：全角 8／半角 16
      opponentFirst: 'Rival começa',
    },
    styles: {
      // 用途：黑白棋同桌伙伴棋风标签：偏重多翻子（宽 56px，12px 字）｜上限：全角 4／半角 8
      aggressive: 'Ataque',
      // 用途：黑白棋同桌伙伴棋风标签：偏重占角与稳定子（宽 56px，12px 字）｜上限：全角 4／半角 8
      cautious: 'Defesa',
      // 用途：黑白棋同桌伙伴棋风标签：兼顾行动力与局势（宽 56px，12px 字）｜上限：全角 4／半角 8
      balanced: 'Versátil',
    },
    difficulty: {
      // 用途：黑白棋同桌伙伴棋力档位 1 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d1: 'Novato',
      // 用途：黑白棋同桌伙伴棋力档位 2 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d2: 'Médio',
      // 用途：黑白棋同桌伙伴棋力档位 3 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d3: 'Perito',
      // 用途：黑白棋同桌伙伴棋力档位 4 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d4: 'Mestre',
    },
    table: {
      // 用途：黑白棋牌桌上玩家头像的对话气泡：轮到玩家落子｜上限：全角 16／半角 30
      yourTurn: 'Sua vez de jogar',
      // 用途：黑白棋牌桌上玩家头像的对话气泡：触屏第一次点格子显示预览后，提示再点同一格落子｜上限：全角 16／半角 30
      tapAgainHint: 'Toque de novo para jogar aqui',
      // 用途：黑白棋棋盘席位标签：执黑一方，兼作先手标注的 {color}（宽 56px，12px 字）｜上限：全角 4／半角 8
      blackSide: 'Pretas',
      // 用途：黑白棋棋盘席位标签：执白一方（宽 56px，12px 字）｜上限：全角 4／半角 8
      whiteSide: 'Brancas',
      // 用途：黑白棋棋盘席位角落的棋子数徽标，{n} 为 0–64（宽 56px，11px 字）｜上限：全角 5／半角 9
      discCount: '{n} peças',
      // 用途：黑白棋棋盘玩家角色气泡第一人称台词：无处可下跳过回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      passSelf: 'Sem jogada possível; vou ter que passar.',
      // 用途：放弃黑白棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Quer mesmo abandonar esta partida de Reversi e voltar ao clube?',
      // 用途：黑白棋开局仪式横幅主标题（宽 280px，30px 字）｜上限：全角 9／半角 16
      matchStartBanner: 'Início',
      // 用途：黑白棋开局仪式横幅副标题先手标注，{color} 为执黑一方标签（宽 280px，13px 字）｜上限：全角 21／半角 39
      firstTurnTag: '{color} começam',
      // 用途：黑白棋平局时棋盘上方的终局横幅标题（宽 280px，24px 字）｜上限：全角 11／半角 21
      drawBanner: 'Empate!',
    },
    rulesModal: {
      // 用途：黑白棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Regras do Reversi',
      // 用途：黑白棋规则弹窗段落小标题：落子与翻面（宽 260px，15px 字）｜上限：全角 17／半角 31
      placeTitle: 'Colocar e virar',
      // 用途：黑白棋规则弹窗正文：落子与翻面说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      placeBody: 'As pretas começam. Cerque peças rivais na horizontal, vertical ou diagonal para virá-las para sua cor.',
      // 用途：黑白棋规则弹窗段落小标题：无处可下（宽 260px，15px 字）｜上限：全角 17／半角 31
      passTitle: 'Sem jogada',
      // 用途：黑白棋规则弹窗正文：无处可下说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      passBody: 'Se não houver casa válida, o turno passa automaticamente ao rival. Quando ninguém puder jogar, a partida acaba.',
      // 用途：黑白棋规则弹窗段落小标题：抢占四角（宽 260px，15px 字）｜上限：全角 17／半角 31
      cornerTitle: 'Conquistar cantos',
      // 用途：黑白棋规则弹窗正文：抢占四角说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      cornerBody: 'Peças nos quatro cantos nunca mais viram e ainda protegem as vizinhas. Aproveite a chance para tomá-los.',
      // 用途：黑白棋规则弹窗段落小标题：分出胜负（宽 260px，15px 字）｜上限：全角 17／半角 31
      finishTitle: 'Vitória e empate',
      // 用途：黑白棋规则弹窗正文：分出胜负说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      finishBody: 'Ao fim da partida, vence quem tiver mais peças no tabuleiro; em caso de igualdade, dá empate.',
    },
    result: {
      // 用途：黑白棋终局排行各席位的棋子数，{n} 为 0–64（宽 96px，13px 字）｜上限：全角 7／半角 13
      discCount: '{n} peças',
      // 用途：黑白棋平局时终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
      drawTitle: 'Empate',
      // 用途：黑白棋平局时双方的名次徽章，代替冠军徽章（宽 88px，12px 字）｜上限：全角 7／半角 13
      drawTag: 'Empate em 1º',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Já limpei o tabuleiro; vamos jogar sem pressa!',
          // 用途：露斐黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Olha só, tava de olho nesse canto e enfim peguei!',
          // 用途：露斐黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Virei a fileira inteira de uma vez, bem certinho.',
          // 用途：露斐黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Puxa, acabei de arrumar essa fila e você virou tudo!',
          // 用途：露斐黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Não tenho onde jogar agora, pode ir na frente.',
          // 用途：露斐黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tô com mais peças por enquanto, mas sem afobação!',
          // 用途：露斐黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Fiquei atrás, preciso reorganizar minha ordem.',
          // 用途：露斐黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei esta! Mas você fez ótimas jogadas no meio.',
        },
        male: {
          // 用途：维诺黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Conferi todas as sessenta e quatro casas. Vamos começar.',
          // 用途：维诺黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Peças no canto não viram; garanto esta casa primeiro.',
          // 用途：维诺黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Virei mais do que previ. Vou conferir a contagem.',
          // 用途：维诺黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Lance preciso o seu; preciso refazer meu plano.',
          // 用途：维诺黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Verifiquei duas vezes; realmente não há casa válida.',
          // 用途：维诺黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tenho mais peças agora, mas ainda é cedo para concluir.',
          // 用途：维诺黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Estou em desvantagem. Falhei nos lances anteriores.',
          // 用途：维诺黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Contagem conferida: vitória minha. Ótima partida.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Está confortável aí? Então vamos começar com calma.',
          // 用途：瑟菈黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Este cantinho é bem tranquilo; vou descansar aqui.',
          // 用途：瑟菈黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Com licença, trouxe todas essas peças para o meu lado.',
          // 用途：瑟菈黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Nossa, levou tantas peças minhas… cuide bem delas.',
          // 用途：瑟菈黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Fiquei sem jogada desta vez; por favor, siga adiante.',
          // 用途：瑟菈黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Estou um pouco à frente; tome um chá e pense bem.',
          // 用途：瑟菈黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Você joga muito bem; preciso caprichar na resposta.',
          // 用途：瑟菈黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Obrigada pela partida! Aceita um docinho agora?',
        },
        male: {
          // 用途：斐洛黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ei, Reversi comigo é jogo sério! Conheço cada truque!',
          // 用途：斐洛黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Olha só esse canto! Tive ou não tive visão de jogo?',
          // 用途：斐洛黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Vem todo mundo pro meu lado! Que jogada de respeito!',
          // 用途：斐洛黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Opa, pegou pesado agora! Gostei de ver sua ousadia!',
          // 用途：斐洛黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Fala sério, um tabuleirão desses e nenhuma casa pra mim?',
          // 用途：斐洛黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tô na liderança! Quer umas dicas de mestre aí?',
          // 用途：斐洛黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Nem comemora ainda; minha carta na manga já vem!',
          // 用途：斐洛黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Vitória minha, claro! Deixa eu te explicar aquele lance!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Pretas são ovelhinhas pretas, brancas são brancas! Bora!',
          // 用途：米绒黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Hehe, guardei a ovelhinha no canto; ninguém tira!',
          // 用途：米绒黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Uau, vieram tantas pro meu lado! Parece um rebanho!',
          // 用途：米绒黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Buá, minhas peças foram todas com você! Devolve!',
          // 用途：米绒黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ué, não cabe em lugar nenhum? Fico abraçando o cordeiro.',
          // 用途：米绒黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Olha, olha! Tenho muito mais peças que você!',
          // 用途：米绒黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Minhas peças tão sumindo… cordeirinho, me ajuda!',
          // 用途：米绒黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Oba, ganhei! Bora dar uma volta no pasto pra festejar!',
        },
        male: {
          // 用途：塔珀黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Senta aí; já alimentei o gado, podemos jogar sem pressa.',
          // 用途：塔珀黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bom canto esse, encostado na parede pra peça descansar.',
          // 用途：塔珀黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Opa, vieram todas juntas pro curral. Bela tocada.',
          // 用途：塔珀黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Eita, espantou minha tropa toda. Já já eu busco de volta.',
          // 用途：塔珀黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem casa pra pôr? Ótimo, descanso um pouco. Vai lá.',
          // 用途：塔珀黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Contando aqui, parece que tô com umas a mais. Beleza.',
          // 用途：塔珀黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Fiquei um pouco atrás. Normal, uns bichos vão devagar.',
          // 用途：塔珀黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, ganhei mesmo? Bora tomar um leite quentinho!',
        },
      },
      field: {
        female: {
          // 用途：莉芙黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tabuleiro verdinho feito lavoura brotando… vamos jogar.',
          // 用途：莉芙黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'O canto é firme; minha peça já pode criar raiz aqui.',
          // 用途：莉芙黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Que bonito, com um lance só o canteiro todo mudou de cor.',
          // 用途：莉芙黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Acabei de plantar esse pedaço e você virou tudo…',
          // 用途：莉芙黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Não tenho onde jogar agora; fico esperando um pouco.',
          // 用途：莉芙黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Minhas peças foram brotando e já passaram das suas.',
          // 用途：莉芙黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Meu lado tá bem ralinho; preciso replantar com calma.',
          // 用途：莉芙黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei mesmo! Jogando passo a passo, a colheita vem.',
        },
        male: {
          // 用途：芮可黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Não gasta grão nem azeite; joguinho econômico assim é bom!',
          // 用途：芮可黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Esse canto é terra boa; tomei e não saio mais daqui.',
          // 用途：芮可黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Uma peça rendeu esse tanto! Negócio que compensa!',
          // 用途：芮可黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Tsc, sumiu tudo de uma vez! Que prejuízo danado!',
          // 用途：芮可黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem lugar pra jogar… perdi meu turno à toa, que pena.',
          // 用途：芮可黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tenho mais peças, mas nada de descuidar e desperdiçar.',
          // 用途：芮可黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tô no prejuízo; vou recuperar peça por peça agora.',
          // 用途：芮可黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei sem desperdiçar uma peça! Você joga bem também.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '…Tabuleiro silencioso. Eu gosto. Vamos começar.',
          // 用途：诺珥黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: '…O canto é mais firme. Garanti primeiro.',
          // 用途：诺珥黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: '…Viraram muitas. Contei duas vezes.',
          // 用途：诺珥黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: '…Desabou um pedação. Você joga muito bem.',
          // 用途：诺珥黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: '…Não tenho passagem agora. Pode ir na frente.',
          // 用途：诺珥黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: '…Tenho umas peças a mais. Ainda não relaxo.',
          // 用途：诺珥黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: '…Estou atrás. Tudo bem, procuro outra saída.',
          // 用途：诺珥黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '…Eu venci. Quero jogar outra vez com você.',
        },
        male: {
          // 用途：赛穆黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Olhe em volta antes de agir; vale na mina e no tabuleiro.',
          // 用途：赛穆黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Firmei o ponto de apoio no canto. Agora a base aguenta.',
          // 用途：赛穆黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Abri passagem nesta linha; a fileira toda veio pra mim.',
          // 用途：赛穆黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Não reforcei esse trecho e você levou de uma vez.',
          // 用途：赛穆黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Nenhuma casa liberada à frente. Aguardo no posto.',
          // 用途：赛穆黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Estou à frente agora. É quando menos posso vacilar.',
          // 用途：赛穆黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Situação desfavorável; vou segurar primeiro as bordas.',
          // 用途：赛穆黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Vitória minha. Você tem coragem; da próxima cuide dos cantos.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Reversi? Bora lá! Hoje eu viro esse tabuleiro inteiro!',
          // 用途：缇澜黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Peguei! Tava de olho nesse canto e ninguém tira de mim!',
          // 用途：缇澜黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Haha, pesquei uma rede inteira! Sobrou quantas pra você?',
          // 用途：缇澜黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Caramba, que golpe forte! Agora eu jogo pra valer!',
          // 用途：缇澜黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Quê, nenhuma casa pra mim?! Logo quando tô embalada!',
          // 用途：缇澜黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tô na frente! Se não acelerar, já atraco no cais!',
          // 用途：缇澜黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tô atrás? Nada! Minha especialidade é virada no fim!',
          // 用途：缇澜黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei, que beleza! Mandou bem — encara uma revanche?',
        },
        male: {
          // 用途：泊恩黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Aviso logo: minhas peças enjoam fácil, vira devagarinho!',
          // 用途：泊恩黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Lança a âncora! Nesse canto nem maré brava tira minha peça.',
          // 用途：泊恩黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Olha essa onda: trouxe a fileira toda pro meu barco!',
          // 用途：泊恩黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Eita, você virou minha tripulação inteira de uma vez!',
          // 用途：泊恩黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem cais pra atracar aqui; fico à deriva mais um turno.',
          // 用途：泊恩黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Meu barco tá cheio; o seu lado tá meio vazio, hein?',
          // 用途：泊恩黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tranquilo; quem pesca o dia todo não teme ficar atrás.',
          // 用途：泊恩黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, ganhei! Brincadeira, quase suei frio nessa final.',
        },
      },
      processing: {
        female: {
          // 用途：芮塔黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Casas bem quadradinhas, medida exata — bora começar!',
          // 用途：芮塔黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Cortei esse canto primeiro! Quem pisca perde a vez!',
          // 用途：芮塔黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Aí sim, um corte limpo na fileira toda! Gosto assim!',
          // 用途：芮塔黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Tsc, acabei de alinhar as peças e você virou tudo!',
          // 用途：芮塔黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem espaço pra mim? Beleza, joga logo que tô esperando.',
          // 用途：芮塔黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tenho mais peças; meu ritmo tá bem à frente do seu!',
          // 用途：芮塔黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Fiquei atrás? Certo, o furo tá na borda — já corrijo.',
          // 用途：芮塔黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Fechou, ganhei! Faltou só medir um lance antes aí!',
        },
        male: {
          // 用途：柯斐黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Vamos passo a passo; se ficar em dúvida, olhe com calma.',
          // 用途：柯斐黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Firmei a base no canto; agora o resto não desmonta fácil.',
          // 用途：柯斐黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Olha só: encaixando as pontas, o meio todo vem junto.',
          // 用途：柯斐黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Desmontou bem limpo esse trecho; vou remontar do zero.',
          // 用途：柯斐黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Não há onde encaixar agora; primeiro vejo sua jogada.',
          // 用途：柯斐黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tenho umas peças a mais porque firmei bem o começo.',
          // 用途：柯斐黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Sem pressa — digo pra mim mesmo. Dá pra recuperar.',
          // 用途：柯斐黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Deu certo, venci esta. Você fez lances bem caprichados.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Já lavou as mãos? Então sente-se e vamos começar.',
          // 用途：塞菈黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Arrumei este canto primeiro; esta casa fica comigo.',
          // 用途：塞菈黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Enfim toda a fileira na mesma cor. Dá gosto de ver.',
          // 用途：塞菈黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Acabei de deixar tudo certinho… e você bagunça assim.',
          // 用途：塞菈黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Não há casa adequada para mim; aguardo esta rodada.',
          // 用途：塞菈黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tenho mais peças, e o tabuleiro está bem mais limpo.',
          // 用途：塞菈黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Está meio bagunçado; vou limpar pelas bordas aos poucos.',
          // 用途：塞菈黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Venci. Você jogou bem e alinhou as peças direitinho.',
        },
        male: {
          // 用途：诺铎黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Parece simples, mas a técnica tá no final. Presta atenção!',
          // 用途：诺铎黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Humpf, quem entende sabe quanto vale esse canto meu.',
          // 用途：诺铎黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Uma martelada e tudo mudou de cor — trabalho firme!',
          // 用途：诺铎黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Humpf, esse lance teve peso. Agora não pego leve!',
          // 用途：诺铎黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem casa? Aço bom espera a forja esquentar. Eu espero.',
          // 用途：诺铎黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tô com mais peças, mas o valor só se vê no final.',
          // 用途：诺铎黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Umas peças atrás não assustam; é no fogo que se prova.',
          // 用途：诺铎黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, vitória minha! Se quiser aprender, eu ensino!',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cliq— sessenta e quatro casas! Quantas você garante?',
          // 用途：薇珀黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Canto lacrado no estoque! Daqui ninguém tira mais!',
          // 用途：薇珀黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Cliq-cliq— opa, nem o contador acompanha essa virada!',
          // 用途：薇珀黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Eita, esvaziou metade da minha prateleira de uma vez!',
          // 用途：薇珀黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem vaga?! Nunca fiquei sem espaço no estoque antes!',
          // 用途：薇珀黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'No balanço tô na frente! Quer saber a diferença exata?',
          // 用途：薇珀黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Fiquei no vermelho aqui. Calma que eu cubro esse rombo.',
          // 用途：薇珀黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Balanço fechado: ganhei! Essa conta vai pro seu nome!',
        },
        male: {
          // 用途：米昂黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hum… eu jogo meio devagar, tá tudo bem pra você?',
          // 用途：米昂黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Conheço bem os cantos; aqui a peça não sai do lugar.',
          // 用途：米昂黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Nossa, viraram tantas juntas que nem consegui contar.',
          // 用途：米昂黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Aquela fila que arrumei direitinho… mas tudo bem.',
          // 用途：米昂黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Desculpa, parece que não tenho onde colocar agora.',
          // 用途：米昂黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Hum, acho que tenho umas a mais… ou contei errado?',
          // 用途：米昂黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Perdi várias peças… vou recuperando uma por uma.',
          // 用途：米昂黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Contei três vezes; parece que venci de verdade!',
        },
      },
      research: {
        female: {
          // 用途：芙缇黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Põe uma peça e vira a fila toda! Que máximo, bora testar!',
          // 用途：芙缇黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Peguei o canto! Por que ele não vira? Vou anotar isso!',
          // 用途：芙缇黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Uau, reação em cadeia! Olha só, mudou tudo de cor!',
          // 用途：芙缇黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Nossa, como você pensou nesse lance?! Me ensina depois!',
          // 用途：芙缇黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ué, nenhuma casa válida pra mim? Que caso raro!',
          // 用途：芙缇黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Minhas peças cresceram! Acho que minha hipótese tá certa!',
          // 用途：芙缇黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Fiquei atrás… em qual etapa minha suposição falhou?',
          // 用途：芙缇黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei! Espera aí que eu quero copiar essa partida!',
        },
        male: {
          // 用途：伊珞黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hum, ainda estudo as variantes deste jogo. Vamos testar.',
          // 用途：伊珞黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'O canto que tomei não muda mais; rara certeza aqui.',
          // 用途：伊珞黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Heh, fechando as pontas, o meio todo se inverte.',
          // 用途：伊珞黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Espere, não calculei esse lance. Qual foi seu critério?',
          // 用途：伊珞黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Curioso… varri o tabuleiro inteiro e não há uma só casa.',
          // 用途：伊珞黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Estou em maioria agora, mas a amostra ainda é pequena.',
          // 用途：伊珞黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tenho menos peças, mas no meio do jogo isso pouco diz.',
          // 用途：伊珞黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Pois é, os dados confirmam minha tese. Quer retestar?',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tabuleiro posto, jogo claro! Quem tiver olho leva mais!',
          // 用途：赛琳黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ponto nobre esse canto! Já arrematei primeiro!',
          // 用途：赛琳黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Haha, que remessa enorme de uma só vez! Beleza!',
          // 用途：赛琳黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Opa, pechinchou fundo agora! Essa doeu no bolso!',
          // 用途：赛琳黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem lugar pra abrir barraca? Respiro um pouco aqui.',
          // 用途：赛琳黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Papo reto: tô no lucro por aqui, trata de reagir!',
          // 用途：赛琳黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Um prejuizinho não assusta quem vive na estrada!',
          // 用途：赛琳黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, vitória limpa! Na próxima tenta lucrar em cima!',
        },
        male: {
          // 用途：洛缇黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tudo preto no branco; mais claro que muito negócio por aí.',
          // 用途：洛缇黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Sem pressa, garanto esse bom lugar e aprecio a vista.',
          // 用途：洛缇黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Opa, ganhar no volume também funciona no tabuleiro.',
          // 用途：洛缇黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Bela jogada; fez até minha balança balançar um pouco.',
          // 用途：洛缇黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Nenhum negócio aberto pra mim agora; fique à vontade.',
          // 用途：洛缇黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Na real, tô num lucrinho de leve — bem de leve.',
          // 用途：洛缇黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Perdi umas peças, mas o balanço só fecha no final.',
          // 用途：洛缇黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Lucrinho honesto desta vez. O chá fica por minha conta.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Humpf, até que enfim! Nem arrumei a mesa esperando você!',
          // 用途：茜梨黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Esse canto já é meu! Não adianta ficar me encarando!',
          // 用途：茜梨黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Nem fui eu que mandei bem; você que deu mole demais!',
          // 用途：茜梨黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ei! Pra que virar tanto assim?! Deixa umas pra mim!',
          // 用途：茜梨黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Só fiquei sem casa agora! Joga logo e sem comentário!',
          // 用途：茜梨黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tô ganhando! Que coisa, quer que eu dê uma colher de chá?',
          // 用途：茜梨黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Humpf, só tô deixando você se animar um pouquinho!',
          // 用途：茜梨黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei! Até que… você nem jogou tão mal assim.',
        },
        male: {
          // 用途：奥林黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sente nesta cadeira mais macia; jogue quando decidir.',
          // 用途：奥林黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Vou proteger bem este canto até o último lance.',
          // 用途：奥林黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Vieram todas para o meu lado; cuidarei bem delas.',
          // 用途：奥林黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Você pensou muito bem nesse lance; ficou bem bonito.',
          // 用途：奥林黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Não tenho jogada agora; siga adiante sem pressa.',
          // 用途：奥林黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Estou com algumas a mais; o jogo é longo, não desanime.',
          // 用途：奥林黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Estou atrás, mas prometi jogar até o fim e não desisto.',
          // 用途：奥林黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Venci desta vez. Obrigado por jogar até a última casa.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'O selo de luz e trevas abriu! Aceite meu desafio estelar!',
          // 用途：妮娅黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Gravei meu selo astral num dos quatro pilares do campo!',
          // 用途：妮娅黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Magia da inversão total! …Uau, viraram tantas mesmo!',
          // 用途：妮娅黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Argh! Como quebrou minha barreira?! Isso desafia a magia!',
          // 用途：妮娅黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Minha mana falhou por um instante… não foi falta de casa!',
          // 用途：妮娅黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Viu só? O tabuleiro inteiro responde ao meu chamado!',
          // 用途：妮娅黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Uma verdadeira maga só desperta no aperto, tá?!',
          // 用途：妮娅黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Vitória do círculo astral! …Me elogia mais uma vez, vai.',
        },
        male: {
          // 用途：赫曼黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Que peças redondinhas; vou pôr bem de leve pra não bater.',
          // 用途：赫曼黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Que cantinho aconchegante, igual o ninho do meu coelhinho.',
          // 用途：赫曼黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Uau, viraram todas juntas feito florzinhas desabrochando!',
          // 用途：赫曼黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Puxa, você desfez toda a rendinha que eu arrumei…',
          // 用途：赫曼黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Minha peça não cabe em lugar nenhum; pode ir na frente.',
          // 用途：赫曼黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Acho que tô na frente… coelhinho, guarda segredo, tá?',
          // 用途：赫曼黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Hum, diminuiu meu lado; vou remendar com carinho.',
          // 用途：赫曼黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei mesmo? Coelhinho, vamos fazer um laço novo!',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Trim— mercado aberto! A diretora é baixinha, mas brava!',
          // 用途：蜜可黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ponto de ouro garantido! A diretora assinou esse canto!',
          // 用途：蜜可黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Aquisição total! Essa fileira agora é da diretora!',
          // 用途：蜜可黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Aaaah, minhas ações despencaram! Você me paga!',
          // 用途：蜜可黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem vaga? Então a diretora… vai fazer uma reunião!',
          // 用途：蜜可黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'A diretora dispara na ponta! Quer entrar pra equipe?',
          // 用途：蜜可黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Só caiu um pouquinho! Já já a diretora sobe de novo!',
          // 用途：蜜可黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Vitória da diretora! Sem cafuné — me chama de chefe!',
        },
        male: {
          // 用途：克洛黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sessenta e quatro casas limitadas. Deixe-me avaliar você.',
          // 用途：克洛黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Canto: ativo de risco zero. Já incorporo à carteira.',
          // 用途：克洛黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Uma peça alavancou a fila toda; retorno satisfatório.',
          // 用途：克洛黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Perda acima do orçamento… lance muito decisivo o seu.',
          // 用途：克洛黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem ativos disponíveis nesta rodada; fico observando.',
          // 用途：克洛黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Lidero no papel, mas antes do fecho é só ganho flutuante.',
          // 用途：克洛黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Prejuízo dentro do limite; vou reajustar a posição.',
          // 用途：克洛黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Fechamento concluído: venci. E no relógio, ótimo tempo.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Só nós dois nesta mesa… joga devagar, sem pressa.',
          // 用途：罗莎黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Guardei o cantinho. Não quer sentar pertinho de mim?',
          // 用途：罗莎黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Olha, todas vieram ficar comigo. E você, vem também?',
          // 用途：罗莎黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Levou elas embora… tudo bem, você ainda tá aqui.',
          // 用途：罗莎黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem onde jogar… então fico só olhando pra você.',
          // 用途：罗莎黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tenho mais peças. Não vai embora, te espero alcançar.',
          // 用途：罗莎黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Me deixou tão atrás assim pra eu nunca te esquecer?',
          // 用途：罗莎黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei! Fica mais um pouquinho comigo de prêmio, vai.',
        },
        male: {
          // 用途：卢西黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sente-se. Reversi dispensa sorte — do jeito que eu gosto.',
          // 用途：卢西黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Com licença; eu já estava de olho nesse canto há tempos.',
          // 用途：卢西黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Que coincidência: seu lance abriu a ponte perfeita.',
          // 用途：卢西黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Belo lance. Admito que este eu não tinha visto.',
          // 用途：卢西黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem jogada para mim. Não se preocupe, sei esperar.',
          // 用途：卢西黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tenho algumas a mais. Calma, o melhor vem no final.',
          // 用途：卢西黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Você lidera. Aproveite bem; momentos assim são raros.',
          // 用途：卢西黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Obrigado. Você toca na orelha ao hesitar; note da próxima.',
        },
      },
      house: {
        female: {
          // 用途：琪珂黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hehe, as peças viram de lado — e eu também! Cuidado!',
          // 用途：琪珂黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Canto da parede é meu! Já bati e tá bem firme!',
          // 用途：琪珂黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Vupt— todo mundo virou a casaca! Preferem ficar comigo!',
          // 用途：琪珂黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ai, golpe surpresa?! Mas isso era função minha!',
          // 用途：琪珂黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Não consigo entrar?! E eu com o molho de chaves aqui!',
          // 用途：琪珂黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tô com mais peças! Quer que eu alivie? Mentira!',
          // 用途：琪珂黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Hehe, achou que eu perdi? Guardei uma surpresa!',
          // 用途：琪珂黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganhei! Essa sua cara vai me fazer rir o dia todo!',
        },
        male: {
          // 用途：诺恩黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Preto e branco, paleta sóbria. Raro ver algo agradável.',
          // 用途：诺恩黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Peguei o canto. Só dois lados pra vigiar, menos trabalho.',
          // 用途：诺恩黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Virei uma fila inteira. Cansa a mão, mas valeu.',
          // 用途：诺恩黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Pisquei e minhas peças mudaram de dono. Certo.',
          // 用途：诺恩黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sem jogada. Tantas casas e nenhuma me aceita.',
          // 用途：诺恩黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Estou à frente. Já aviso: não garanto manter.',
          // 用途：诺恩黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Fiquei atrás. Ao menos as peças tão alinhadas.',
          // 用途：诺恩黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Venci. Raro hoje algo sair conforme o plano.',
        },
      },
      robot: {
        female: {
          // 用途：穗序黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unidade Sui em posição. Protocolo Reversi carregado.',
          // 用途：穗序黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Canto ocupado com êxito. Estado da peça bloqueado.',
          // 用途：穗序黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Inversão em lote concluída. Contagem própria elevada.',
          // 用途：穗序黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Alerta: grande perda de peças. Recalculando modelo.',
          // 用途：穗序黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Casas válidas: zero. Turno ignorado automaticamente.',
          // 用途：穗序黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Vantagem atual em peças. Chance de vitória em alta.',
          // 用途：穗序黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Desvantagem em peças. Modo de recuperação ativado.',
          // 用途：穗序黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Partida encerrada, Sui venceu. Módulo afetivo: satisfeita.',
        },
        male: {
          // 用途：衡尺黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unidade Heng online. 64 casas calibradas para jogar.',
          // 用途：衡尺黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Canto alvo fixado. Estabilidade estrutural no máximo.',
          // 用途：衡尺黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Inversão de linha completa. Rendimento acima da meta.',
          // 用途：衡尺黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Grande inversão detectada. Ajustando defesa agora.',
          // 用途：衡尺黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Varredura concluída, sem casa livre. Heng em espera.',
          // 用途：衡尺黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Comparação: Heng em vantagem. Mantendo estratégia.',
          // 用途：衡尺黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Comparação: Heng atrás. Buscando rota de virada.',
          // 用途：衡尺黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Contagem final: Heng venceu. Diagnóstico: …orgulhoso.',
        },
      },
    },
  },
  oldMaid: {
    lobby: {
      // 用途：抽鬼牌开局配置神色线索分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      tellsLabel: 'Expressões',
      // 用途：抽鬼牌开局配置神色线索开启按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      tellsOn: 'Ligado',
      // 用途：抽鬼牌开局配置神色线索关闭按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      tellsOff: 'Desligado',
    },
    table: {
      // 用途：抽鬼牌牌桌按钮：打乱自己的手牌（宽 96px，15px 字）｜上限：全角 6／半角 11
      shuffle: 'Embaralhar',
      // 用途：抽鬼牌牌桌按钮：手牌整理好，请对方来抽（宽 96px，15px 字）｜上限：全角 6／半角 11
      offer: 'Oferecer',
      // 用途：抽鬼牌牌桌按钮：确认抽走选中的牌（宽 96px，15px 字）｜上限：全角 6／半角 11
      draw: 'Puxar esta',
      // 用途：抽鬼牌牌桌按钮：玩家脱手后跳过剩余过程（宽 132px，15px 字）｜上限：全角 8／半角 16
      skipToResult: 'Ver resultado',
      // 用途：抽鬼牌牌桌席位角落的剩余张数徽标，{n} 为张数（宽 56px，11px 字）｜上限：全角 5／半角 9
      cardsLeft: '{n} cartas',
      // 用途：抽鬼牌牌桌席位的脱手名次标签，{n} 为 1–3（宽 80px，11px 字）｜上限：全角 7／半角 13
      outTag: 'Saiu em {n}º',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：请对方来抽牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      offerSelf: 'Tudo pronto aqui, pode puxar uma carta.',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：配成一对打出（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      pairSelf: 'Formei um par e já baixei na mesa!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：抽到鬼牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      drawGhostSelf: 'Eita, puxei a carta fantasma…',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：鬼牌被对方抽走（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      ghostTakenSelf: 'Ufa, me livrei da carta fantasma!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：手牌打完脱手（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      outSelf: 'Minhas cartas acabaram! Saio na frente!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：只剩最后两人对决（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      finalDuelSelf: 'Só sobrou nós dois, preciso manter a calma.',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：终局留下鬼牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      lastSelf: 'Ah, o fantasma acabou ficando comigo.',
      // 用途：放弃抽鬼牌对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Quer mesmo abandonar esta partida de Carta Fantasma e voltar ao clube?',
      // 用途：抽鬼牌开局仪式横幅主标题（宽 280px，30px 字）｜上限：全角 9／半角 16
      matchStartBanner: 'Início',
      // 用途：抽鬼牌开局仪式横幅副标题先手标注，{name} 为第一个抽牌的角色名或玩家称呼（宽 280px，13px 字）｜上限：全角 21／半角 39
      firstTurnTag: '{name} puxa primeiro',
    },
    rulesModal: {
      // 用途：抽鬼牌规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Regras de Carta Fantasma',
      // 用途：抽鬼牌规则弹窗段落小标题：凑对出牌（宽 260px，15px 字）｜上限：全角 17／半角 31
      pairTitle: 'Formar pares',
      // 用途：抽鬼牌规则弹窗正文：凑对出牌说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      pairBody: 'Duas cartas iguais formam um par e são baixadas ao distribuir. Só existe uma carta fantasma, que nunca faz par.',
      // 用途：抽鬼牌规则弹窗段落小标题：轮流抽牌（宽 260px，15px 字）｜上限：全角 17／半角 31
      drawTitle: 'Puxar por turnos',
      // 用途：抽鬼牌规则弹窗正文：轮流抽牌说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      drawBody: 'Na sua vez, puxe uma carta do próximo jogador com cartas na mão. Se combinar com alguma sua, o par é baixado.',
      // 用途：抽鬼牌规则弹窗段落小标题：抬牌与神色（宽 260px，15px 字）｜上限：全角 17／半角 31
      bluffTitle: 'Isca e expressões',
      // 用途：抽鬼牌规则弹窗正文：抬牌与神色说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      bluffBody: 'Antes da vez do rival, erga uma carta como isca. Ao tocar numa carta, note a reação: pode ser pista ou blefe.',
      // 用途：抽鬼牌规则弹窗段落小标题：脱手与末位（宽 260px，15px 字）｜上限：全角 17／半角 31
      finishTitle: 'Sair e último lugar',
      // 用途：抽鬼牌规则弹窗正文：脱手与末位说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      finishBody: 'Quem zerar a mão sai da rodada; quanto antes sair, melhor a posição. Quem ficar com o fantasma por último perde.',
    },
    result: {
      // 用途：抽鬼牌终局排行各席位的脱手顺序，{n} 为 1–3（宽 96px，13px 字）｜上限：全角 7／半角 13
      outOrder: 'Saiu em {n}º',
      // 用途：抽鬼牌终局排行末位的补充信息（宽 96px，13px 字）｜上限：全角 7／半角 13
      ghostLeft: 'Com fantasma',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cartas distribuídas! Baixa os pares e bora começar!',
          // 用途：露斐抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Fechou um par certinho; minha mão já ficou mais leve.',
          // 用途：露斐抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ai… nada não, só vou reorganizar minha mão aqui.',
          // 用途：露斐抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ufa, tirei um peso danado da cabeça agora!',
          // 用途：露斐抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Deixei tudo alinhadinho; escolhe uma sem pressa.',
          // 用途：露斐抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora é minha vez; arruma aí e me mostra!',
          // 用途：露斐抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Zerei minha mão! Olha como a mesa ficou arrumada!',
          // 用途：露斐抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só sobrou a gente agora; nada de puxar na pressa!',
          // 用途：露斐抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo… acho que organizei mal.',
        },
        male: {
          // 用途：维诺抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Conferi o total de cartas; está exato. Vamos em ordem.',
          // 用途：维诺抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Duas figuras idênticas. Baixo o par conforme a regra.',
          // 用途：维诺抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hum… isso fugiu um pouco do meu planejamento.',
          // 用途：维诺抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ótimo. Enfim minhas cartas voltaram à ordem normal.',
          // 用途：维诺抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Ajustei o espaço entre elas; escolha a que preferir.',
          // 用途：维诺抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo de você; organize bem a mão.',
          // 用途：维诺抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Todas as minhas cartas saíram. Conclusão limpa.',
          // 用途：维诺抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Restamos apenas nós dois; cada escolha exige cautela.',
          // 用途：维诺抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo. Vou rever onde falhei.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Deixei chá quentinho ao seu lado. Vamos começar?',
          // 用途：瑟菈抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Essas duas formaram par; fico tão contente por elas.',
          // 用途：瑟菈抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ora… perdi a compostura. Por favor, continuem.',
          // 用途：瑟菈抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ufa, agora posso tomar meu chá em paz.',
          // 用途：瑟菈抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pode escolher com calma, não tenho pressa alguma.',
          // 用途：瑟菈抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'É minha vez de puxar; organize sem pressa.',
          // 用途：瑟菈抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Minhas cartas acabaram; vou até passar mais chá.',
          // 用途：瑟菈抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora; com licença, mas não vou ceder.',
          // 用途：瑟菈抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Parece que hoje sou eu quem recebe o fantasma.',
        },
        male: {
          // 用途：斐洛抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Todo mundo pronto? Nada de espiar minhas cartas, hein!',
          // 用途：斐洛抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Fechou par! Olha só, eu e essa carta somos parceiros!',
          // 用途：斐洛抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tsc… não foi nada, só deu uma coceira na garganta.',
          // 用途：斐洛抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, o ar desta sala ficou maravilhoso do nada!',
          // 用途：斐洛抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Escolhe à vontade! Vai na que chamar seu olho!',
          // 用途：斐洛抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Opa, agora eu puxo! Já montou sua jogada?',
          // 用途：斐洛抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Zerei! Fala a verdade: joguei bonito ou não joguei?',
          // 用途：斐洛抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sobrou só nós dois! Nunca tremi na base antes!',
          // 用途：斐洛抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma sobrou pra mim? Beleza, eu animo a festa!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tem vaquinha e porquinho nas cartas! Vou juntar todos!',
          // 用途：米绒抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Parzinho pronto! Agora eles voltam juntos pro curral!',
          // 用途：米绒抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Buá… cordeirinho, não olha pras minhas cartas agora!',
          // 用途：米绒抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oba! Eu tava apertando tanto o cordeiro de nervoso!',
          // 用途：米绒抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pode puxar! Não vale olhar pra mim nem pro cordeiro!',
          // 用途：米绒抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Minha vez! Esconde bem, o cordeiro tá vendo!',
          // 用途：米绒抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Voltaram todas pra casa! A gente arrasou, cordeirinho!',
          // 用途：米绒抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora! Meu coração tá batendo a mil!',
          // 用途：米绒抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Buá, o fantasma grudou em mim! Cordeiro, dorme comigo!',
        },
        male: {
          // 用途：塔珀抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Carta Fantasma é pra divertir; vamos proseando e puxando.',
          // 用途：塔珀抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Beleza, mais um par junto, igual dois bois indo pro pasto.',
          // 用途：塔珀抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ai… nada não, só me ajeitando aqui na cadeira.',
          // 用途：塔珀抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ufa, agora dá até pra encostar na cadeira em paz.',
          // 用途：塔珀抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxa aí sem pressa; meu braço nem cansa de segurar.',
          // 用途：塔珀抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo; ajeita aí, não tô com pressa.',
          // 用途：塔珀抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mão vazia enfim! Que sensação boa de leveza.',
          // 用途：塔珀抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sobrou só nós dois; sem pressa, tenho muita paciência.',
          // 用途：塔珀抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma gostou daqui? Beleza, então eu crio ele.',
        },
      },
      field: {
        female: {
          // 用途：莉芙抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Que lindo o trigo e o tomate nas cartas! Vamos começar.',
          // 用途：莉芙抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Olha, duas iguais juntinhas… que gracinha.',
          // 用途：莉芙抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ah… vou só ajeitar as cartas, podem seguir.',
          // 用途：莉芙抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Que alívio, parece chuva fresca depois do sol.',
          // 用途：莉芙抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Escolha devagarinho e puxe bem de leve, tá?',
          // 用途：莉芙抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo; arrume com calma e me avise.',
          // 用途：莉芙抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Colhi tudo o que tinha na mão; tudo limpinho agora.',
          // 用途：莉芙抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora… estranho, até fiquei mais calma.',
          // 用途：莉芙抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo. Até que o desenho é fofo.',
        },
        male: {
          // 用途：芮可抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Puxa de leve, hein? Dobrar o canto da carta é desperdício.',
          // 用途：芮可抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Juntei um par. Em dupla é que rende de verdade.',
          // 用途：芮可抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Puxa, que azar danado esse meu agora.',
          // 用途：芮可抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Boa! Enfim nada sobrando sem serventia na minha mão.',
          // 用途：芮可抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Olha bem antes de puxar; depois não tem devolução.',
          // 用途：芮可抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Minha vez de puxar; segura firme sem dobrar.',
          // 用途：芮可抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Aproveitei todas as cartas, sem desperdiçar nenhuma!',
          // 用途：芮可抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora; errar uma carta sai caro demais.',
          // 用途：芮可抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Ninguém quis o fantasma… fazer o quê, eu guardo.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '…Segurei firme as cartas. Pode começar.',
          // 用途：诺珥抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: '…São iguais. Vou baixar as duas.',
          // 用途：诺珥抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Hum. Estou bem.',
          // 用途：诺珥抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: '…Ufa. Parece até brisa entrando na caverna.',
          // 用途：诺珥抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: '…Pode puxar. Eu fico quieta.',
          // 用途：诺珥抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: '…Agora eu puxo. Me avise quando terminar.',
          // 用途：诺珥抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: '…Acabaram minhas cartas. Mão bem leve.',
          // 用途：诺珥抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: '…Só nós dois agora. Que silêncio.',
          // 用途：诺珥抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: '…O fantasma ficou comigo. Talvez tenha medo do escuro.',
        },
        male: {
          // 用途：赛穆抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Segurem bem as cartas sem mostrar ao lado. Vamos começar.',
          // 用途：赛穆抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Par confirmado sem erro. Baixo na mesa.',
          // 用途：赛穆抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hum… preciso conferir minha mão mais uma vez.',
          // 用途：赛穆抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Certo. O risco deste lado foi eliminado.',
          // 用途：赛穆抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pode puxar. Não vai ler nada no meu rosto.',
          // 用途：赛穆抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo sua carta. Organize e avise.',
          // 用途：赛穆抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mão limpa, sem pontas soltas. Posso encerrar o turno.',
          // 用途：赛穆抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois. Calma — quem vacila primeiro perde.',
          // 用途：赛穆抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo. Erro de leitura meu; assumo.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Quem zerar primeiro ganha! Quem perder carrega caixa no cais!',
          // 用途：缇澜抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Mais um par pra fora! Minhas cartas tão sumindo rápido!',
          // 用途：缇澜抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Argh— que saco! Que foi? Anda, vez do próximo!',
          // 用途：缇澜抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, fiquei leve de novo! Bora acelerar com tudo!',
          // 用途：缇澜抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Sem enrolar, puxa logo uma! Não tenho medo não!',
          // 用途：缇澜抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ei, agora eu puxo! Mostra logo essas cartas!',
          // 用途：缇澜抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Zerei tudo! Já atraquei no cais — quem me alcança?!',
          // 用途：缇澜抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois? Ótimo, adoro duelo mano a mano!',
          // 用途：缇澜抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Poxa, o fantasma sobrou comigo! Quero revanche já!',
        },
        male: {
          // 用途：泊恩抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Minha cara nunca esconde nada; vocês já saem na vantagem!',
          // 用途：泊恩抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Opa, pesquei mais um par! A maré hoje tá ótima!',
          // 用途：泊恩抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ui… nada não, só dei um mau jeito nas costas.',
          // 用途：泊恩抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, a neblina abriu e já vejo a costa de novo!',
          // 用途：泊恩抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxa qualquer uma aí! Garanto que tão bem fresquinhas.',
          // 用途：泊恩抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Opa, vou pescar uma sua! Não esconde muito!',
          // 用途：泊恩抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Rede vazia e peixe vendido! Vou curtir um solzinho!',
          // 用途：泊恩抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois no barco agora; quem balançar cai na água!',
          // 用途：泊恩抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma embarcou comigo? Vou arrumar uma cabine pra ele.',
        },
      },
      processing: {
        female: {
          // 用途：芮塔抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cartas na mão! Baixa os pares logo, sem enrolar!',
          // 用途：芮塔抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Encaixe exato das duas! Já mando pra mesa!',
          // 用途：芮塔抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tsc! …Tá olhando o quê? Segue o jogo!',
          // 用途：芮塔抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Beleza, sobra limpa — minha mão tá leve demais!',
          // 用途：芮塔抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxa logo! Por trás são todas iguais mesmo!',
          // 用途：芮塔抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Minha vez de puxar! Agiliza e mostra logo!',
          // 用途：芮塔抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Fechou, zerei a mão! Mais gostoso que fechar prazo!',
          // 用途：芮塔抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois: eu não enrolo e você também não!',
          // 用途：芮塔抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo? Assumo! Bora mais uma!',
        },
        male: {
          // 用途：柯斐抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Vamos arrumar bem as cartas primeiro e começar com calma.',
          // 用途：柯斐抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Essas duas se encaixaram direitinho, feito junta de madeira.',
          // 用途：柯斐抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ai… sem problema, já penso num jeito de arrumar.',
          // 用途：柯斐抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Que bom, enfim sumiu a farpa que me incomodava.',
          // 用途：柯斐抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Escolha com calma; sinta bem antes de puxar.',
          // 用途：柯斐抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo; alinhe com calma e avise.',
          // 用途：柯斐抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Entreguei todo o serviço da mão; que paz boa.',
          // 用途：柯斐抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois; quanto mais perto do fim, mais cuidado.',
          // 用途：柯斐抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma sobrou aqui. Tudo bem, eu guardo as sobras.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Limpei cada carta antes; não vão sujar nenhuma.',
          // 用途：塞菈抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Duas iguais bem alinhadas. Assim eu gosto.',
          // 用途：塞菈抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Que incômodo. Falo dessa poeirinha na mesa.',
          // 用途：塞菈抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ufa, enfim minhas mãos estão limpas outra vez.',
          // 用途：塞菈抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxe uma, mas sem esbarrar os dedos nas vizinhas.',
          // 用途：塞菈抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo. Alinhe as cartas e ofereça.',
          // 用途：塞菈抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Nem uma carta sobrando; tudo impecável.',
          // 用途：塞菈抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora; a mesa ficou bem mais quieta.',
          // 用途：塞菈抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo… vou ali lavar as mãos.',
        },
        male: {
          // 用途：诺铎抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Esse jogo exige vista boa — e olho de forja não falha!',
          // 用途：诺铎抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Mesmo timbre, par certinho! Vai pra mesa!',
          // 用途：诺铎抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Humpf… coisinha à toa, eu aguento firme.',
          // 用途：诺铎抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, tirei a escória! Agora vai tudo liso!',
          // 用途：诺铎抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pode puxar; se ler minha cara, bato palmas.',
          // 用途：诺铎抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo! Pode blefar que eu encaro!',
          // 用途：诺铎抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Zerei a mão, sem sobrar nenhuma rebarba.',
          // 用途：诺铎抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois; mostra do que você é capaz!',
          // 用途：诺铎抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Fiquei com o fantasma. Humpf, preciso treinar mais.',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Conferi o baralho: um só fantasma. Quem dá azar hoje?',
          // 用途：薇珀抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Cliq— par despachado! Estoque caindo rapidinho!',
          // 用途：薇珀抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tsc, essa baixa… nada não, já anotei aqui.',
          // 用途：薇珀抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ha, encalhe liquidado! Meu armazém respirou!',
          // 用途：薇珀抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxa sem rodeio; deixa eu ver qual você escolhe.',
          // 用途：薇珀抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Minha vez; qual carta você vai pôr de isca?',
          // 用途：薇珀抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Cliq— estoque zerado! Hoje largo no horário certinho!',
          // 用途：薇珀抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois; a gente já sabe onde tá o fantasma.',
          // 用途：薇珀抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma encalhou aqui… beleza, assumo o prejuízo.',
        },
        male: {
          // 用途：米昂抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hum… não sei disfarçar o rosto, não me encare muito.',
          // 用途：米昂抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Essas duas combinam; vou deixar juntinhas aqui.',
          // 用途：米昂抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ah… hum, não aconteceu nada comigo não.',
          // 用途：米昂抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ufa… eu nem tava conseguindo respirar direito.',
          // 用途：米昂抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pode puxar quando escolher; vou segurar bem firme.',
          // 用途：米昂抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hum… agora eu puxo; me avise quando acabar.',
          // 用途：米昂抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Guardei todas as minhas cartas; não sobrou nenhuma.',
          // 用途：米昂抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora… minha mão tá até tremendo.',
          // 用途：米昂抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Desculpa, o fantasma ficou aqui… vou cuidar dele.',
        },
      },
      research: {
        female: {
          // 用途：芙缇抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Com quem será que o fantasma vai parar? Que suspense!',
          // 用途：芙缇抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Par confirmado! Olha só, são idênticas mesmo!',
          // 用途：芙缇抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ai! …Não, nada não, lembrei de outra coisa!',
          // 用途：芙缇抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Uau, meu batimento até desacelerou na hora!',
          // 用途：芙缇抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxa logo! Quero ver qual carta você vai escolher!',
          // 用途：芙缇抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Uau, minha vez! Vai erguer alguma carta?',
          // 用途：芙缇抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Zerei! Vou anotar cada jogada no meu caderno!',
          // 用途：芙缇抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora! O que será que vai acontecer?',
          // 用途：芙缇抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo! Como, se tomei tanto cuidado?!',
        },
        male: {
          // 用途：伊珞抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Um fantasma, resto em pares. Regras claras; vamos lá.',
          // 用途：伊珞抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Figuras correspondentes; já posso arquivar este par.',
          // 用途：伊珞抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Estranho. Oh, não é nada; apenas me distraí.',
          // 用途：伊珞抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hum, aquele dilema foi resolvido por enquanto.',
          // 用途：伊珞抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxe. Quero saber qual critério guia sua escolha.',
          // 用途：伊珞抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo. Organize, vou observar bem.',
          // 用途：伊珞抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mão completamente limpa; problema enfim solucionado.',
          // 用途：伊珞抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois; nem precisa adivinhar onde está o fantasma.',
          // 用途：伊珞抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo. Acabei pensando demais.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Saco blefe de longe! Quero ver quem esconde o fantasma!',
          // 用途：赛琳抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Parzinho fechado, ótimo sinal! Já mando pra mesa!',
          // 用途：赛琳抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Opa… beleza, nem todo negócio dá lucro de cara.',
          // 用途：赛琳抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Beleza! Enfim desencalhei o azar da minha banca!',
          // 用途：赛琳抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Só mercadoria boa aqui! Pega a que chamar atenção!',
          // 用途：赛琳抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ei, minha vez! Mostra logo essa mercadoria!',
          // 用途：赛琳抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Vendi tudo e fechei a banca! Que rodada boa!',
          // 用途：赛琳抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sobrou só nós dois! Mostra logo o seu truque!',
          // 用途：赛琳抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma encalhou comigo? Errei o olho, admito!',
        },
        male: {
          // 用途：洛缇抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Quem segura o fantasma, nem minha balança consegue pesar.',
          // 用途：洛缇抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Peso exato nas duas; já entrego a encomenda.',
          // 用途：洛缇抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hehe… esse frete saiu um pouquinho caro demais.',
          // 用途：洛缇抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Na real, eu tava segurando o fôlego fazia um tempão.',
          // 用途：洛缇抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Olha sem pressa; tudo exposto, mas sem pechincha!',
          // 用途：洛缇抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Minha vez na sua banca; arruma sem pressa.',
          // 用途：洛缇抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Estoque liquidado sem sobra; hora de tomar um chá.',
          // 用途：洛缇抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois… que tal abrir o jogo? Melhor não, né?',
          // 用途：洛缇抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Ninguém levou o fantasma; vai viajar na caravana comigo.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Só vim completar a mesa! Não é que eu queira jogar!',
          // 用途：茜梨抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Humpf, só formei um par; não tem nada de mais!',
          // 用途：茜梨抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'N-não aconteceu nada! Olha pras suas cartas!',
          // 用途：茜梨抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Humpf, nem fiquei nervosa antes — juro que não!',
          // 用途：茜梨抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Ei, se vai puxar, puxa logo e sem tremer a mão!',
          // 用途：茜梨抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ei, agora eu puxo! Arruma e mostra logo!',
          // 用途：茜梨抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Zerei a mão! Viu só? Isso aqui é moleza pra mim!',
          // 用途：茜梨抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sobrou eu e você? Não vou pegar leve de jeito nenhum!',
          // 用途：茜梨抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Por que o fantasma ficou comigo?! Proibido rir, ouviu?!',
        },
        male: {
          // 用途：奥林抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Todos já estão com as cartas? Então vamos começar.',
          // 用途：奥林抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Essas duas finalmente se encontraram; ainda bem.',
          // 用途：奥林抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hum… não é nada. Podem seguir sem me esperar.',
          // 用途：奥林抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ainda bem… agora posso enfim relaxar a mão.',
          // 用途：奥林抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Escolha sem pressa; continuo segurando aqui.',
          // 用途：奥林抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Minha vez de puxar. Organize, eu espero.',
          // 用途：奥林抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Todas as minhas cartas saíram sem nenhum atraso.',
          // 用途：奥林抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora; sem nervosismo, vamos com calma.',
          // 用途：奥林抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Melhor o fantasma ficar comigo do que pesar pros outros.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'O fantasma amaldiçoado está entre nós… que comece o ritual!',
          // 用途：妮娅抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Pacto das gêmeas selado! Voltem juntas ao baralho!',
          // 用途：妮娅抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ai… minha mão selada doeu um pouco, mas tô bem!',
          // 用途：妮娅抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Maldição desfeita! Digo… que tempo bom hoje, né?',
          // 用途：妮娅抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Vá, retire uma página do meu grimório astral!',
          // 用途：妮娅抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hora do meu augúrio! Desdobre suas cartas!',
          // 用途：妮娅抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Meus feitiços acabaram! Minhas mãos enfim estão livres!',
          // 用途：妮娅抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'O destino deixou só nós dois! Começa o rito final!',
          // 用途：妮娅抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma me escolheu… e-eu não vou chorar nada!',
        },
        male: {
          // 用途：赫曼抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'As cartas somem na minha mãozona; vou cuidar pra não amassar.',
          // 用途：赫曼抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Um par! Dá até vontade de amarrar uma fitinha igual neles.',
          // 用途：赫曼抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hum… sem medo, coelhinho, tá tudo bem aqui.',
          // 用途：赫曼抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ufa, de susto quase desfiz o laço do coelhinho.',
          // 用途：赫曼抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pode puxar; minha mão tá firme, não cai nenhuma.',
          // 用途：赫曼抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo; vou bem de leve, arruma aí.',
          // 用途：赫曼抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Todas as minhas cartas acharam par; fico tão feliz.',
          // 用途：赫曼抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora; nem o coelhinho tem coragem de ver.',
          // 用途：赫曼抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Coitadinho do fantasma sem par… vem pra casa comigo.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'A diretora declara aberto o torneio de Carta Fantasma!',
          // 用途：蜜可抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Par fechado! A meta da diretora só dispara!',
          // 用途：蜜可抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Snif… a diretora não tá chorando, entrou cisco no olho!',
          // 用途：蜜可抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Trim— o humor da diretora subiu lá nas alturas!',
          // 用途：蜜可抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxa, puxa! A diretora não vai dar dica nenhuma!',
          // 用途：蜜可抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Vez da diretora puxar! Mostra o melhor aí!',
          // 用途：蜜可抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tudo esgotado! A diretora vai comer doce mais cedo!',
          // 用途：蜜可抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só duas empresas agora! A diretora leva esse contrato!',
          // 用途：蜜可抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Por que o fantasma sobrou comigo?! Isso não conta na meta!',
        },
        male: {
          // 用途：克洛抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'O único ativo podre é o fantasma; não pretendo mantê-lo.',
          // 用途：克洛抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Correspondência exata; dou baixa imediata neste par.',
          // 用途：克洛抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Vou limpar os óculos… nada altera minha projeção.',
          // 用途：克洛抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Passivo encerrado; até meu relógio corre mais leve.',
          // 用途：克洛抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Escolha. Mas aviso: meu rosto não oferece indicadores.',
          // 用途：克洛抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora puxo da sua mão. Organize e ofereça.',
          // 用途：克洛抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Carteira liquidada por completo. Saída antecipada.',
          // 用途：克洛抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Restam duas partes e dados claros. Hora da definição.',
          // 用途：克洛抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou na minha conta… registro essa perda.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Senta mais perto… quero enxergar direitinho seu rosto.',
          // 用途：罗莎抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Que lindo um parzinho assim; quero ficar igual com você.',
          // 用途：罗莎抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ai… não olha pra mim, agora eu tô feia.',
          // 用途：罗莎抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Foi por pouco… quase não consegui continuar sorrindo.',
          // 用途：罗莎抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pode puxar. Eu vou lembrar qual carta você escolheu.',
          // 用途：罗莎抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo. Arruma aí; só olho pra você.',
          // 用途：罗莎抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Minhas cartas acabaram; agora só olho pra você.',
          // 用途：罗莎抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois agora. Faz a rodada durar mais, tá?',
          // 用途：罗莎抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo; você também vai ficar, né?',
        },
        male: {
          // 用途：卢西抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Carta Fantasma… vou apreciar cada expressão nesta mesa.',
          // 用途：卢西抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Que coincidência: justamente a carta que me faltava.',
          // 用途：卢西抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ora… perdão, por acaso franzi a testa agora?',
          // 用途：卢西抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Excelente; esta noite dormirei com toda tranquilidade.',
          // 用途：卢西抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'À vontade. Meu sorriso pode ser bom sinal… ou não.',
          // 用途：卢西抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Com licença, agora eu puxo. Esconda bem.',
          // 用途：卢西抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Sem cartas na mão. Pura sorte, não dê importância.',
          // 用途：卢西抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois. Vá em frente — já conto suas piscadas.',
          // 用途：卢西抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo. Alguém atua melhor que eu hoje.',
        },
      },
      house: {
        female: {
          // 用途：琪珂抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Adoro esconder coisas! Adivinha com quem tá o fantasma?',
          // 用途：琪珂抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Toma, fechei um par! Igual chinelo esquerdo com direito!',
          // 用途：琪珂抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ai! …Pegadinha! Adivinha se eu tava fingindo!',
          // 用途：琪珂抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hehe, fiquei animada do nada! Quer adivinhar por quê?',
          // 用途：琪珂抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Puxa logo! Uma delas morde, mas não digo qual!',
          // 用途：琪珂抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hehe, agora eu puxo! Nem tente me enganar!',
          // 用途：琪珂抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Fui! Sem cartas na mão — tarde demais pra me pegar!',
          // 用途：琪珂抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só eu e você! Vamos ver quem assusta quem agora!',
          // 用途：琪珂抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo? Copiou meu truque de se esconder!',
        },
        male: {
          // 用途：诺恩抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Carta Fantasma. Já aviso: minha cara normal é assim mesmo.',
          // 用途：诺恩抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Formei um par. Enfim duas coisas que combinam aqui.',
          // 用途：诺恩抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Certo. Eu já sabia que hoje não ia ser fácil.',
          // 用途：诺恩抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Até que a iluminação desta sala não é tão ruim.',
          // 用途：诺恩抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pode puxar. Nem olhe pra minha gravata, ela não sabe.',
          // 用途：诺恩抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Agora eu puxo. Embaralha logo se quiser.',
          // 用途：诺恩抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Minhas cartas acabaram. Vou sentar ali; não me chamem.',
          // 用途：诺恩抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Só nós dois. Clima igual vistoria de casa à meia-noite.',
          // 用途：诺恩抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'O fantasma ficou comigo. Beleza, paga aluguel a partir de hoje.',
        },
      },
      robot: {
        female: {
          // 用途：穗序抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unidade Sui em posição. Protocolo Carta Fantasma ativo.',
          // 用途：穗序抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Correspondência validada. Duas cartas removidas da fila.',
          // 用途：穗序抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Alerta: interferência desconhecida. Ignore este aviso.',
          // 用途：穗序抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Temperatura do núcleo normalizada. Carga reduzida.',
          // 用途：穗序抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Cartas exibidas em leque. Selecione qualquer unidade.',
          // 用途：穗序抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Turno de extração. Organize e confirme.',
          // 用途：穗序抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Contagem de cartas: zero. Status de Sui: concluído.',
          // 用途：穗序抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Dois assentos restantes. Rotina de duelo carregada.',
          // 用途：穗序抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Carta fantasma retida aqui. Módulo afetivo: …pesar.',
        },
        male: {
          // 用途：衡尺抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Unidade Heng online. Cartas ordenadas, pronto para troca.',
          // 用途：衡尺抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Especificação idêntica nas duas cartas. Par baixado.',
          // 用途：衡尺抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Pausa de 0,3 segundo no braço. Motivo: confidencial.',
          // 用途：衡尺抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Sobrecarga eliminada. Juntas operando com fluidez.',
          // 用途：衡尺抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Pressão da pinça reduzida. Retirada de carta liberada.',
          // 用途：衡尺抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Fase de extração ativa. Organize e avise.',
          // 用途：衡尺抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Despacho de cartas concluído. Heng em modo de espera.',
          // 用途：衡尺抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Restou apenas um rival. Processamento concentrado.',
          // 用途：衡尺抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Último lugar: Heng. Carta fantasma registrada no ativo.',
        },
      },
    },
  },
};
