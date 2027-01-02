// 桌游社与飞行棋：桌游书架大厅、飞行棋开局配置、对局棋盘操作与状态提示、规则说明、终局排行，以及全员 30 位角色的 8 情境飞行棋台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；棋盘角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：桌游社大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Spieleclub',
  // 用途：桌游社顶部左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Zum Gut',
  // 用途：飞行棋顶部右侧规则说明按钮（宽 72px，14px 字）｜上限：全角 5／半角 9
  rules: 'Regeln',
  games: {
    // 用途：桌游社大厅游戏列表区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    sectionTitle: 'Spieleregal',
    // 用途：桌游书架飞行棋卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    ludo: 'Flug-Ludo',
    // 用途：桌游书架飞行棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    ludoDesc: 'Klassisches Würfelrennen',
    // 用途：桌游书架占位卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    comingSoon: 'Demnächst',
    // 用途：桌游书架占位卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    comingSoonDesc: 'Weitere Spiele in Planung',
    // 用途：桌游书架双六卡片与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    sugoroku: 'Sugoroku',
    // 用途：桌游书架双六卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    sugorokuDesc: 'Buntes Würfelabenteuer',
    // 用途：桌游书架黑白棋卡片、选择框与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    reversi: 'Reversi',
    // 用途：桌游书架黑白棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    reversiDesc: 'Steine einklemmen und wenden',
    // 用途：桌游书架抽鬼牌卡片、选择框与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    oldMaid: 'Schwarzer Peter',
    // 用途：桌游书架抽鬼牌卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    oldMaidDesc: 'Paare legen, Geist vermeiden',
  },
  lobby: {
    // 用途：飞行棋开局配置对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Spielerzahl',
    // 用途：飞行棋开局配置四人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Spieler',
    // 用途：飞行棋开局配置二人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode2p: '2 Spieler',
    // 用途：飞行棋开局配置起飞规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    takeoffLabel: 'Startregel',
    // 用途：飞行棋开局配置 5 或 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff56: 'Start bei 5/6',
    // 用途：飞行棋开局配置仅 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff6: 'Nur bei 6',
    // 用途：飞行棋开局配置 5/6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary56: 'Start 5/6 · 6 = Extrawurf · Sprung · Flugroute',
    // 用途：飞行棋开局配置仅 6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary6: 'Start 6 · 6 = Extrawurf · Sprung · Flugroute',
    // 用途：飞行棋开局配置同桌伙伴区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Mitspieler',
    // 用途：飞行棋席位颜色标签：红方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRed: 'Rot',
    // 用途：飞行棋席位颜色标签：黄方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatYellow: 'Gelb',
    // 用途：飞行棋席位颜色标签：蓝方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatBlue: 'Blau',
    // 用途：飞行棋席位颜色标签：绿方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatGreen: 'Grün',
    // 用途：飞行棋开局配置伙伴卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 7
    changeOpponent: 'Tausch',
    // 用途：飞行棋开局配置随机换一批伙伴按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Zufallswahl',
    // 用途：飞行棋开局配置底部主开始按钮（宽 260px，16px 字）｜上限：全角 16／半角 29
    startMatch: 'Partie starten',
    // 用途：更换同桌伙伴弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    pickTitle: 'Mitspieler wählen',
    // 用途：选择伙伴列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'Am Tisch',
    // 用途：棋盘席位与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Du',
  },
  table: {
    // 用途：棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnRoll: 'Du bist dran: Würfeln',
    // 用途：棋盘操作区提示条：轮到玩家选择要移动的飞机（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnMove: 'Welches Flugzeug zieh ich nur?',
    // 用途：棋盘操作区提示条：对手回合，{name} 为角色名（宽 220px，13px 字）｜上限：全角 16／半角 30
    aiTurn: '{name} ist dran',
    // 用途：棋盘底部掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
    rollDice: 'Würfeln',
    // 用途：棋盘骰子结果提示，{n} 为 1–6 点数（宽 160px，13px 字）｜上限：全角 12／半角 22
    rolled: 'Gewürfelt: {n}',
    // 用途：棋盘掷出 6 点获得连掷奖励提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    bonusRoll: 'Eine 6! Ich darf noch mal würfeln!',
    // 用途：棋盘连续三次掷出 6 点本回合作废提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    tripleSix: 'Oh je, dreimal 6 – mein Zug ist weg.',
    // 用途：棋盘无合法走步自动换手提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    noMove: 'Ich kann nicht ziehen – ich passe.',
    // 用途：棋盘控制栏 1 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed1x: '1×',
    // 用途：棋盘控制栏 2 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed2x: '2×',
    // 用途：棋盘底栏玩家自动托管开关按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    autoPlay: 'Auto',
    // 用途：棋盘顶栏主动放弃当前对局按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    abandon: 'Aufgeben',
    // 用途：棋盘各席位角落已抵达终点架数徽标，{n} 为 0–4（宽 44px，11px 字）｜上限：全角 4／半角 7
    arrivedCount: '{n}/4',
    // 用途：放弃飞行棋对局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 14／半角 25
    quitConfirmTitle: 'Partie aufgeben',
    // 用途：放弃飞行棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    quitConfirmBody: 'Aktuelle Flug-Ludo-Partie abbrechen und zum Spieleclub zurückkehren?',
    // 用途：放弃对局二次确认弹窗确认按钮（宽 106px，15px 字）｜上限：全角 7／半角 12
    quitConfirmOk: 'Aufgeben',
    // 用途：飞行棋开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
    matchStartBanner: 'Spielstart',
    // 用途：飞行棋开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
    firstTurnTag: '{color} beginnt',
  },
  rulesModal: {
    // 用途：飞行棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    title: 'Flug-Ludo-Regeln',
    // 用途：规则弹窗段落小标题：起飞与连掷（宽 260px，15px 字）｜上限：全角 17／半角 31
    takeoffTitle: 'Start & Extrawurf',
    // 用途：规则弹窗正文：起飞与连掷说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    takeoffBody: 'Je nach Regel starten Flugzeuge bei 5/6 oder nur bei 6. Eine 6 gibt einen Extrawurf; dreimal 6 hebt den Zug auf.',
    // 用途：规则弹窗段落小标题：同色跳格与航线飞跃（宽 260px，15px 字）｜上限：全角 17／半角 31
    jumpTitle: 'Farbsprung & Flugroute',
    // 用途：规则弹窗正文：同色跳格与航线飞跃说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    jumpBody: 'Auf einem Feld deiner Farbe springst du 4 Felder vor. Am Flugrouten-Start fliegst du 12 Felder hinüber und schlägst gegnerische Flieger auf der kreuzenden Bahn.',
    // 用途：规则弹窗段落小标题：叠机与撞子（宽 260px，15px 字）｜上限：全角 17／半角 31
    bumpTitle: 'Stapeln & Schlagen',
    // 用途：规则弹窗正文：叠机与撞子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    bumpBody: 'Eigene Flugzeuge dürfen auf einem Feld stapeln. Landest du auf fremden Figuren außen, fliegen alle zurück in den Hangar.',
    // 用途：规则弹窗段落小标题：折返与获胜（宽 260px，15px 字）｜上限：全角 17／半角 31
    finishTitle: 'Rückprall & Sieg',
    // 用途：规则弹窗正文：折返与获胜说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    finishBody: 'Auf der Zielbahn zählt die exakte Augenzahl; Überschuss prallt zurück. Wer zuerst alle 4 Flugzeuge ins Ziel bringt, gewinnt.',
  },
  result: {
    // 用途：飞行棋终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
    finalTitle: 'Endergebnis',
    // 用途：终局结算弹窗冠军徽章标签（宽 88px，12px 字）｜上限：全角 7／半角 13
    championTag: 'Sieger',
    // 用途：终局排行顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 7
    rankLabel: 'Platz {n}',
    // 用途：终局排行各席位抵达架数显示，{n} 为 0–4（宽 96px，13px 字）｜上限：全角 7／半角 13
    arrivedUnit: 'Ziel {n}/4',
    // 用途：终局弹窗底部再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Nochmal spielen',
    // 用途：终局弹窗底部返回桌游社大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Zur Lobby',
    // 用途：飞行棋冲线庆祝阶段棋盘上方横幅标题（横幅宽 280px，24px 字）｜上限：全角 11／半角 20
    victoryBanner: 'Sieger steht fest',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Alles bereit? Würfel und Flieger stehen, legen wir los!',
        // 用途：露斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oh, eine Sechs! Noch ein Wurf – das plane ich gut ein.',
        // 用途：露斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger hebt pünktlich ab, schön der Reihe nach.',
        // 用途：露斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Genau meine Farbabkürzung! Das spart ein ganzes Stück.',
        // 用途：露斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ups, genau mein Landefeld – ab zurück in den Hangar!',
        // 用途：露斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oh je, gerade erst in Schwung und schon zurück im Hangar!',
        // 用途：露斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Dieser Flieger ist pünktlich im Ziel, der Rest folgt!',
        // 用途：露斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier punktgenau im Ziel – sauber durchgeplant!',
      },
      male: {
        // 用途：维诺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Brett und Figuren sind ausgerichtet. Würfeln wir der Reihe nach.',
        // 用途：维诺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Eine Sechs. Ein Extrawurf bringt meinen Plan voran.',
        // 用途：维诺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flugzeug startet. Ab jetzt prüfe ich jedes Feld.',
        // 用途：维诺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Direkt auf die Abkürzung. Mein Zeitplan hat Vorsprung.',
        // 用途：维诺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Exakt gleiches Feld. Verzeih, nach Regel zurück in den Hangar.',
        // 用途：维诺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Mein Flieger wurde geschlagen. Das Risiko habe ich übersehen.',
        // 用途：维诺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Punktlandung im Ziel, ganz ohne Abweichung.',
        // 用途：维诺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier ordentlich im Ziel. Eine sehr gelungene Partie.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tee und Gebäck stehen bereit. Spielen wir in Ruhe.',
        // 用途：瑟菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oh, eine Sechs – das Glück meint es heute gut mit mir.',
        // 用途：瑟菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger hebt ab. Achtet gut auf meine Flugbahn.',
        // 用途：瑟菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Genau die Farbabkürzung erwischt, wie angenehm.',
        // 用途：瑟菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Verzeih, ich lande genau hier – ruh dich kurz im Hangar aus.',
        // 用途：瑟菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ach je, du schickst meinen Flieger heim. Wie unachtsam.',
        // 用途：瑟菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Dieser Flieger ist sicher angekommen. Das beruhigt mich.',
        // 用途：瑟菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Danke für die schöne Runde, alle vier sicher im Ziel.',
      },
      male: {
        // 用途：斐洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Na endlich am Tisch! Jetzt messen wir unser Würfelglück!',
        // 用途：斐洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, eine Sechs! Mich hält heute keiner auf – nochmal!',
        // 用途：斐洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Schau zu, mein Flieger hebt ab und übernimmt die Spitze!',
        // 用途：斐洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Stark! Direkt über die Abkürzung – genial geplant, oder?',
        // 用途：斐洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Sorry, mein Freund – Volltreffer! Warte kurz im Hangar!',
        // 用途：斐洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tss, du schlägst mich glatt heim! Das hol ich wieder auf!',
        // 用途：斐洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Einer sicher drin! Der Sieg ist schon zum Greifen nah!',
        // 用途：斐洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, Platz eins ist mein! Nächstes Mal alle wieder an den Tisch!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mein Lämmchen drückt mir schon die Daumen – fangen wir an!',
        // 用途：米绒飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ui, ich hab eine Sechs! Schau mal, ich darf nochmal!',
        // 用途：米绒飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Start frei! Mein Flieger hüpft los wie ein junges Lamm!',
        // 用途：米绒飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Whoa, so weit gehüpft! Selbst mein Lamm macht große Augen!',
        // 用途：米绒飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hehe, zurück in den Hangar mit dir – sei dem Lamm nicht böse!',
        // 用途：米绒飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Uäh, du hast meinen Flieger geschlagen! Das ist gemein!',
        // 用途：米绒飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Juhu, wieder ein Flieger heil und sicher im Ziel!',
        // 用途：米绒飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Jaaa, Erste! Heute Abend kriegt mein Lamm eine Extraportion!',
      },
      male: {
        // 用途：塔珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ganz ohne Eile, stellen wir die Flieger auf und würfeln.',
        // 用途：塔珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Nanu, aus dem Handgelenk eine Sechs. Dann würfle ich weiter.',
        // 用途：塔珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Gut, mein Flieger rollt gemächlich raus und folgt gemütlich.',
        // 用途：塔珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Schau an, direkt auf meine Farbe. Das spart ordentlich Weg.',
        // 用途：塔珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tut mir leid, ich lande genau dort. Ruh dich im Hangar aus.',
        // 用途：塔珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oho, schon wieder im Nest? Macht nichts, gleich fliegt er neu.',
        // 用途：塔珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Der ist schön ruhig im Ziel gelandet. Ein gutes Gefühl.',
        // 用途：塔珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, in aller Ruhe als Erster drin. Das war eine nette Runde.',
      },
    },
    field: {
      female: {
        // 用途：莉芙飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Wie bei jungen Keimlingen zählt Geduld. Spielen wir in Ruhe.',
        // 用途：莉芙飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Schau, eine Sechs – Glück sprießt heute wie frisches Grün.',
        // 用途：莉芙飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein kleiner Flieger ist gestartet, Schritt für Schritt voran.',
        // 用途：莉芙飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Auf die Abkürzung gehüpft – der wächst ja richtig schnell!',
        // 用途：莉芙飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tut mir leid, ich lande genau hier – zurück in den Hangar.',
        // 用途：莉芙飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ach, auf halbem Weg zurückgeworfen. Ein bisschen schade.',
        // 用途：莉芙飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Wieder ein Flieger wohlbehalten im Ziel angekommen.',
        // 用途：莉芙飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier sicher eingefahren – was für ein Glückstag.',
      },
      male: {
        // 用途：芮可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Jedes Auge zählt. Verschwenden wir keinen einzigen Schritt!',
        // 用途：芮可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Treffer! Eine Sechs plus Extrawurf – das lohnt sich!',
        // 用途：芮可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger hebt ab. Umwege gibt’s bei mir nicht.',
        // 用途：芮可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Abkürzung gratis mitgenommen – so spart man Wege!',
        // 用途：芮可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Wer mir den Weg versperrt, fliegt eben zurück in den Hangar!',
        // 用途：芮可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tss, die ganze halbe Runde umsonst! Das saß tief.',
        // 用途：芮可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Endlich im Ziel – kein einziger Schritt vergeudet.',
        // 用途：芮可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier drin, sauber kalkuliert. Der Sieg gehört mir!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '…Ich sitze. Fang ruhig an zu würfeln.',
        // 用途：诺珥飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '…Eine Sechs. Ich darf noch einmal.',
        // 用途：诺珥飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '…Mein Flieger ist gestartet.',
        // 用途：诺珥飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '…Eine Abkürzung. Ganz schön weit.',
        // 用途：诺珥飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '…Tut mir leid. Ich habe dich getroffen.',
        // 用途：诺珥飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '…Zurück im Hangar. Nächstes Mal weiche ich aus.',
        // 用途：诺珥飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '…Der hier ist sicher im Ziel.',
        // 用途：诺珥飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '…Ich bin Erste. Heute hatte ich Spaß.',
      },
      male: {
        // 用途：赛穆飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bahnen und Regeln sind geprüft. Beginnen wir ordnungsgemäß.',
        // 用途：赛穆飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Eine Sechs. Laut Regel folgt mein nächster Wurf.',
        // 用途：赛穆飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger verlässt den Hangar. Erst die Außenbahn sichern.',
        // 用途：赛穆飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Strecke richtig eingeschätzt. Die Abkürzung bringt Tempo.',
        // 用途：赛穆飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Bahn belegt. Regelgemäß schicke ich deinen Flieger heim.',
        // 用途：赛穆飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ich habe den Abstand nach hinten verfehlt. Fair geschlagen.',
        // 用途：赛穆飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Ein weiterer Flieger sicher im Ziel. Kurs stimmt.',
        // 用途：赛穆飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier ruhig ins Ziel gebracht. Platz eins freut mich.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hey, wer bringt alle vier zuerst rein? Ich schenke nichts!',
        // 用途：缇澜飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Jawohl, eine Sechs! Ich bin im Lauf – gleich nochmal!',
        // 用途：缇澜飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger schießt los und lässt euch alle hinter sich!',
        // 用途：缇澜飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Haha, direkt über die Flugroute! Was für ein Tempo!',
        // 用途：缇澜飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Volltreffer! Wer im Weg steht, darf hinten wieder anstellen!',
        // 用途：缇澜飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Na warte, mich einfach rauskicken! Ich hol dich gleich ein!',
        // 用途：缇澜飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Wieder einer durchs Ziel! Der Sieg ist gleich mein!',
        // 用途：缇澜飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, ich bin Erste! Lust auf eine Revanche?',
      },
      male: {
        // 用途：泊恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Auf geht’s! Aber nicht schmollen, wenn’s in den Hangar geht!',
        // 用途：泊恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Eine glatte Sechs! Das flutscht besser als Rückenwind!',
        // 用途：泊恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Leinen los! Mein Flieger dreht seine erste Runde!',
        // 用途：泊恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oho, Rückenwind auf der Abkürzung – das spart Meilen!',
        // 用途：泊恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hoppla, gleiche Bahn! Dann schick ich dich mal heim.',
        // 用途：泊恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Nanu, kaum aus dem Hafen und schon zurück am Pier?!',
        // 用途：泊恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Sauber angelegt! Wieder ein Flieger sicher daheim!',
        // 用途：泊恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Feierabend als Erster! Bald geb ich allen Fisch aus!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Zack, zack! Würfel in die Hand und los geht’s!',
        // 用途：芮塔飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Na bitte, eine Sechs! Gleich noch einen hinterher!',
        // 用途：芮塔飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Flieger raus! Bei mir wird im Hangar nicht getrödelt!',
        // 用途：芮塔飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Genau die Abkürzung getroffen! So muss das laufen!',
        // 用途：芮塔飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Selbst schuld, wenn du da parkst – zurück in den Hangar!',
        // 用途：芮塔飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tss, kaum auf Touren und schon zurück! Das nervt!',
        // 用途：芮塔飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Maßarbeit! Mein Flieger ist genau im Ziel gelandet!',
        // 用途：芮塔飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier blitzsauber im Ziel! Gleich noch eine Runde!',
      },
      male: {
        // 用途：柯斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Wie beim Holzschleifen: Schritt für Schritt und ganz ruhig.',
        // 用途：柯斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Hm, eine Sechs. Da komme ich noch ein gutes Stück voran.',
        // 用途：柯斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger startet ruhig. Erst schaue ich mir den Weg an.',
        // 用途：柯斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Direkt auf die Abkürzung – das passt wie Zapfen in Nut.',
        // 用途：柯斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tut mir wirklich leid, mein Zug trifft genau dein Feld.',
        // 用途：柯斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Zurück im Hangar. Kein Problem, ich starte einfach neu.',
        // 用途：柯斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Ruhig geflogen und sicher im Ziel. So soll es sein.',
        // 用途：柯斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier beständig ins Ziel gebracht – das freut mich sehr.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Brett und Würfel sind blitzblank gewischt. Nehmt Platz.',
        // 用途：塞菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Eine Sechs, sauber und klar. Ich bin noch einmal dran.',
        // 用途：塞菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger startet. Die Bahn davor bleibt besser frei.',
        // 用途：塞菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Über die Abkürzung – eine herrlich aufgeräumte Strecke.',
        // 用途：塞菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Fremde Figur im Weg. Ich räume sie kurz in den Hangar.',
        // 用途：塞菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Du wirfst meinen Flieger aus der Bahn… wie lästig.',
        // 用途：塞菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Makellos ins Ziel geflogen. Ein erfreulicher Anblick.',
        // 用途：塞菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier tadellos im Ziel. Mit dem Ergebnis bin ich zufrieden.',
      },
      male: {
        // 用途：诺铎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Pass gut auf – heute zeig ich dir meine sichere Hand!',
        // 用途：诺铎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, eine Sechs! Das richtige Gefühl im Handgelenk!',
        // 用途：诺铎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger rückt aus. Mich bremst so leicht keiner!',
        // 用途：诺铎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ha, genau die Abkürzung erwischt – das ist Können!',
        // 用途：诺铎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Auf engem Kurs gibt’s kein Pardon – ab in den Hangar!',
        // 用途：诺铎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hm, kräftig getroffen. Das merk ich mir für später.',
        // 用途：诺铎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Exakt im richtigen Moment gelandet – drin ist er!',
        // 用途：诺铎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, echtes Handwerk gewinnt immer! Platz eins ist mein!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Klick— alle Figuren gezählt und geprüft. Fangen wir an!',
        // 用途：薇珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oho, eine Sechs! Den Extrawurf lass ich mir nicht entgehen!',
        // 用途：薇珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger verlässt das Lager – schnell gute Plätze sichern!',
        // 用途：薇珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Klick— direkt über die Abkürzung! Was für eine Rendite!',
        // 用途：薇珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Du blockierst mein Feld? Zurück in den Hangar zum Neustart!',
        // 用途：薇珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Autsch, halb rum und zurückgeschickt! Das notier ich mir!',
        // 用途：薇珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Klick— wieder einer pünktlich im Ziel. Bestand stimmt!',
        // 用途：薇珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Klarer Sieg! Bei der Endabrechnung steh ich ganz oben!',
      },
      male: {
        // 用途：米昂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ähm… ich habe meine Flieger ordentlich aufgestellt. Viel Spaß.',
        // 用途：米昂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oh, tatsächlich eine Sechs… dann würfle ich noch einmal.',
        // 用途：米昂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Entschuldige, mein kleiner Flieger hebt jetzt auch ab.',
        // 用途：米昂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ähm, die Abkürzung trägt ganz schön weit… ich bin nervös.',
        // 用途：米昂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tut mir leid, ich kam genau auf dein Feld… keine Absicht.',
        // 用途：米昂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oh… mein Flieger ist zurück. Ich stell ihn wieder ordentlich hin.',
        // 用途：米昂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Zum Glück, dieser Flieger ist heil angekommen.',
        // 用途：米昂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Wie, ich bin wirklich Erster? Meine Hände werden ganz warm.',
      },
    },
    research: {
      female: {
        // 用途：芙缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Whoa, Würfelwahrscheinlichkeit live! Fangen wir gleich an!',
        // 用途：芙缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ui, eine Sechs! Meine Sechser-Quote ist heute riesig!',
        // 用途：芙缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger hebt ab! Mal sehen, wo er heute landet!',
        // 用途：芙缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Schau, die Flugroute! Dieser Sprung ist einfach genial!',
        // 用途：芙缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Huch, gleiches Feld – du gehst als Kontrollgruppe heim!',
        // 用途：芙缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Nanu, kaum draußen und schon geschlagen? Das schreib ich auf!',
        // 用途：芙缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Probe sicher im Ziel! Ab damit in mein Notizbuch!',
        // 用途：芙缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Voller Erfolg! Mein Flug-Ludo-Experiment holt Platz eins!',
      },
      male: {
        // 用途：伊珞飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hm, nutzen wir diese Partie für einen kurzen Wahrscheinlichkeitstest.',
        // 用途：伊珞飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sechs – exakt ein Sechstel Wahrscheinlichkeit. Ich würfle weiter.',
        // 用途：伊珞飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger startet. Erst berechne ich den Sicherheitsabstand.',
        // 用途：伊珞飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Farbabkürzung getroffen – höchster Erwartungswert im Zug.',
        // 用途：伊珞飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Nach meiner Rechnung ist dein Rückflug der beste Zug.',
        // 用途：伊珞飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Seltsam… trotz so geringer Chance hast du mich erwischt.',
        // 用途：伊珞飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Exakt im Ziel gelandet, kein einziges Auge verschwendet.',
        // 用途：伊珞飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hm, mein Routenmodell besteht also auch den Praxistest.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hey, gespielt wird offen und flott! Legen wir los!',
        // 用途：赛琳飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, eine satte Sechs! Wenn’s läuft, gleich nochmal!',
        // 用途：赛琳飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger hebt ab – jetzt geht’s auf Langstrecke!',
        // 用途：赛琳飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oho, eine fette Abkürzung! Diese Route zahlt sich aus!',
        // 用途：赛琳飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Wer meinen Handelsweg blockiert, wartet erst im Hangar!',
        // 用途：赛琳飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oha, geschickt erwischt! Da hast du mich fast kalt erwischt!',
        // 用途：赛琳飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Lieferung im Ziel! Wieder ein Flieger sauber drin!',
        // 用途：赛琳飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, voller Gewinn! Heute bin ich am flottesten geflogen!',
      },
      male: {
        // 用途：洛缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Heute bleibt die Waage im Beutel – entscheiden die Würfel.',
        // 用途：洛缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Hm, glatt eine Sechs gerollt. Da werfe ich gern noch einmal.',
        // 用途：洛缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Nur keine Hast, mein Flieger rollt entspannt auf die Bahn.',
        // 用途：洛缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Genau die Abkürzung erwischt – unter uns, ein gutes Geschäft.',
        // 用途：洛缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pardon, genau dieses Feld. Trink ruhig einen Tee im Hangar.',
        // 用途：洛缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hm, kaum in Fahrt und schon zurückgeschickt. Gut gespielt.',
        // 用途：洛缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Noch einer sicher verstaut – ohne Eile genau richtig.',
        // 用途：洛缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ruhig gespielt und Erster. Bald lade ich alle auf Tee ein.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Pah, ich hab nur zufällig Zeit! Los, fang endlich an!',
        // 用途：茜梨飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Eine Sechs! Na klar – bei meinem Glück kein Wunder!',
        // 用途：茜梨飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger startet! Trödle bloß nicht hinterher!',
        // 用途：茜梨飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hmph, direkt über die Abkürzung! Ich bilde mir nichts ein!',
        // 用途：茜梨飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'He, warum stehst du mitten im Weg? Selber schuld!',
        // 用途：茜梨飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Was?! Du schlägst meinen Flieger raus? Das war Absicht!',
        // 用途：茜梨飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Noch einer glatt im Ziel – ein Kinderspiel für mich!',
        // 用途：茜梨飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Klar bin ich Erste! Wenn du Revanche willst, jederzeit!',
      },
      male: {
        // 用途：奥林飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ich habe mein Versprechen nicht vergessen. Spielen wir ruhig.',
        // 用途：奥林飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Eine Sechs. Das Glück schenkt mir noch einen Wurf.',
        // 用途：奥林飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger ist gut gestartet. Jetzt Schritt für Schritt.',
        // 用途：奥林飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Genau meine Farbabkürzung – das lief wunderbar glatt.',
        // 用途：奥林飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Es tut mir leid, die Regel verlangt deinen Rückflug.',
        // 用途：奥林飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Zurück im Hangar. Kein Problem, bald startet er erneut.',
        // 用途：奥林飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Dieser Flieger kam wie versprochen an. Das beruhigt mich.',
        // 用途：奥林飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Eine friedliche Runde mit euch zählt mehr als der Sieg.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Die Sterne führen mich ans Brett! Himmelsbarriere, aktiv!',
        // 用途：妮娅飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Segen des Hexagramms! Ich wirke die Kunst des Doppelwurfs!',
        // 用途：妮娅飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Flieg, mein Sternenjäger! Empor vom Altar in den Himmel!',
        // 用途：妮娅飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Sternensprung aktiviert! Im Nu über den ganzen Horizont!',
        // 用途：妮娅飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Wer meinen Sternenpfad kreuzt, stürzt in den Hangar!',
        // 用途：妮娅飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Uäh! Meine Schutzbarriere fiel – ich vergaß den Schildzauber!',
        // 用途：妮娅飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Sternenjäger im Ziel… he, lob mich nicht so laut!',
        // 用途：妮娅飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sieg der Sternenmagierin! …Ich werd nicht rot unterm Plan!',
      },
      male: {
        // 用途：赫曼飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ich setz meinen Stoffhasen an die Ecke, dann legen wir los.',
        // 用途：赫曼飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oh, ganz sanft geworfen und gleich eine Sechs! Wie schön!',
        // 用途：赫曼飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Die runden Flieger sind so niedlich – ich setz ihn behutsam.',
        // 用途：赫曼飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Whoa, über die bunte Route – fast wie ein fliegendes Band!',
        // 用途：赫曼飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Entschuldige, meine großen Hände… tat der Rempler nicht weh?',
        // 用途：赫曼飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ohje, mein Flieger ist zurück. Selbst mein Hase schaut traurig.',
        // 用途：赫曼飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mein Flieger ist heil angekommen – was für eine Erleichterung.',
        // 用途：赫曼飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ich hab wirklich gewonnen… da krieg ich fast feuchte Augen.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Klingeling— ich bin kein Kind! Die Chefin spielt auch mit!',
        // 用途：蜜可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Whoa, eine Sechs! Extrawurf – die Chefin übernimmt Platz eins!',
        // 用途：蜜可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Abflug! Der Spitzenflug der Chefin startet mit Vollgas!',
        // 用途：蜜可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Abkürzung getroffen! Das schießt hoch wie Top-Umsätze!',
        // 用途：蜜可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Wer der Chefin im Weg fliegt, zieht im Hangar eine neue Nummer!',
        // 用途：蜜可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Grrr! Wer darf mich schlagen?! Behandle mich nicht wie ein Kind!',
        // 用途：蜜可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Klingeling! Wieder ein Flieger gelandet – Spitzenleistung!',
        // 用途：蜜可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Locker gewonnen! Läutet sofort mein kleines Siegesglöckchen!',
      },
      male: {
        // 用途：克洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Taschenuhr auf null. Berechnen wir unsere Gewinnchancen.',
        // 用途：克洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sechs plus Extrawurf. Der Erwartungswert neigt sich mir zu.',
        // 用途：克洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Einsatz hebt ab. Erst die Außenbahn solide absichern.',
        // 用途：克洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Rückt die Brille zurecht – diese Abkürzung bringt hohen Ertrag.',
        // 用途：克洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Präzise abgefangen. Dein Rückflug dient meinem Vorteil.',
        // 用途：克洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Von hinten erwischt… ich habe deine Risikofreude unterschätzt.',
        // 用途：克洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Wieder ein Flieger termingerecht verbucht. Exakt im Plan.',
        // 用途：克洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Platz eins. Rückt leise die Brille zurecht – Kalkül wirkt.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Flug-Ludo langsam, dann bleibst du länger.',
        // 用途：罗莎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sechs! Der Würfel will noch mal – du auch?',
        // 用途：罗莎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger startet – immer direkt bei dir!',
        // 用途：罗莎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Abkürzung! So flieg ich schneller zu dir.',
        // 用途：罗莎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Wart im Hangar, dann starten wir zusammen!',
        // 用途：罗莎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Zurückgeschickt … lässt du mich nicht gehn?',
        // 用途：罗莎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Im Ziel! Den Platz neben mir halt ich frei.',
        // 用途：罗莎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sieg! Noch nicht weg – noch eine Partie?',
      },
      male: {
        // 用途：卢西飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Würfel sind Glück. Schau, wem es hold ist.',
        // 用途：卢西飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sechs. Keine Sorge, im Ärmel steckt nichts.',
        // 用途：卢西飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Mein Flieger startet. Nur vor, ich hab Zeit.',
        // 用途：卢西飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Diese Abkürzung hab ich schon lang im Blick.',
        // 用途：卢西飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pardon. Du standst zu gut zum Vorbeiziehen.',
        // 用途：卢西飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Gut getroffen. Ich revanchier mich höflich.',
        // 用途：卢西飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Wieder im Ziel. Ruhig heißt ja nicht lahm.',
        // 用途：卢西飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Vielen Dank. Ihr hattet zwei Chancen – wo?',
      },
    },
    house: {
      female: {
        // 用途：琪珂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ich wähl! An deinen Rädern war ich nicht!',
        // 用途：琪珂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sechs! Hehe, noch mal – schaut ruhig zu!',
        // 用途：琪珂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Schlüssel rum, Abflug! Mich holt keiner ein!',
        // 用途：琪珂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ab in die Abkürzung! Steht ruhig im Stau!',
        // 用途：琪珂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Bumm! Ab in den Hangar, Tür ist schon auf!',
        // 用途：琪珂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Mich rammen?! Wart nur, ich komm von hinten!',
        // 用途：琪珂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Daheim! Schuhe aus und gleich abgeschlossen!',
        // 用途：琪珂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gewonnen! Heut nennt ihr mich alle niedlich!',
      },
      male: {
        // 用途：诺恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Flug-Ludo. Wenigstens stimmt der Grundriss.',
        // 用途：诺恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sechs. Ich tat nichts, das Glück kam selbst.',
        // 用途：诺恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Abgehoben. Kein Teppich auf der Bahn – gut.',
        // 用途：诺恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Abkürzung. Wege sind zum Nutzen da, logisch.',
        // 用途：诺恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Sorry, mein Feld. Bitte zurück zum Hangar.',
        // 用途：诺恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Zurück im Hangar. … War ja klar, zu glatt.',
        // 用途：诺恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Eingeparkt. Kerzengerade, kein Stück schief.',
        // 用途：诺恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Gewonnen. Kein Applaus, einfach ruhig raus.',
      },
    },
    robot: {
      female: {
        // 用途：穗序飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Einheit Suixu platziert. Flug-Ludo-Protokoll geladen.',
        // 用途：穗序飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Würfelwert sechs erfasst. Extrawurf-Recht aktiviert.',
        // 用途：穗序飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Startbedingung erfüllt. Figur auf Außenbahn verlegt.',
        // 用途：穗序飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Farbsprung ausgelöst. Reststrecke deutlich verkürzt.',
        // 用途：穗序飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kollision am Zielfeld. Fremdfigur in Hangar zurückgesetzt.',
        // 用途：穗序飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Warnung: Eigene Figur geschlagen. Ausweichwert neu kalibriert.',
        // 用途：穗序飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Eigene Figur exakt im Ziel. Fortschritt aktualisiert.',
        // 用途：穗序飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Partie beendet, Suixu auf Platz 1. Affektmodul: erfreut.',
      },
      male: {
        // 用途：衡尺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Einheit Hengchi online. Brettfelder geprüft, einsatzbereit.',
        // 用途：衡尺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Augenzahl sechs erkannt. Extrawurf in Warteschlange.',
        // 用途：衡尺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Starterlaubnis bestätigt. Eine Figur am Startfeld platziert.',
        // 用途：衡尺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Abkürzungskanal aktiv. Positionsversatz verifiziert.',
        // 用途：衡尺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Abfangberechnung erfolgreich. Gegnerfigur auf Hangar gesetzt.',
        // 用途：衡尺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Rückflug protokolliert. Sicherheitsabstand wird korrigiert.',
        // 用途：衡尺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Zielankunft bestätigt. Verbleibende Einheiten reduziert.',
        // 用途：衡尺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Alle vier im Ziel, Hengchi auf Platz 1. Diagnose: …froh.',
      },
    },
  },
  sugoroku: {
    lobby: {
      // 用途：双六开局配置赛程长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      courseLabel: 'Streckenlänge',
      // 用途：双六开局配置短途赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseShort: 'Kurzstrecke',
      // 用途：双六开局配置标准赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseStandard: 'Standard',
      // 用途：双六开局配置冲线规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      finishLabel: 'Zielregel',
      // 用途：双六开局配置超出即胜按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishOvershoot: 'Überqueren',
      // 用途：双六开局配置精确冲线按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishExact: 'Punktlandung',
    },
    table: {
      // 用途：双六棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
      yourTurnRoll: 'Du bist dran: Würfeln',
      // 用途：双六棋盘操作区提示条：提示掷骰前可使用手牌道具（宽 220px，12px 字）｜上限：全角 18／半角 33
      yourTurnItemHint: 'Vor dem Wurf ein Item nutzen',
      // 用途：双六棋盘底部双骰激活态掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
      rollDouble: '2× Würfeln',
      // 用途：双六棋盘单骰结果提示，{n} 为点数（宽 160px，13px 字）｜上限：全角 12／半角 22
      rolled: 'Gewürfelt: {n}',
      // 用途：双六棋盘双骰结果提示，{a}、{b} 为两颗骰子点数，{n} 为总点数（宽 220px，13px 字）｜上限：全角 16／半角 30
      rolledDouble: 'Doppelwurf: {a}+{b}={n}',
      // 用途：双六棋盘玩家角色气泡第一人称台词：茶歇停步跳过本回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      skipRestSelf: 'Ich mach eine Teepause – nächste Runde geht’s weiter!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发连掷奖励（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bonusRoll: 'Super Glück – ich darf noch einmal würfeln!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：幸运护盾抵挡负面效果（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      shieldBlocked: 'Gut, dass mein Schild das locker abgefangen hat!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：同格相遇拍肩借力前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bumpBoostSelf: 'Kurz abgeklatscht – und mit Schwung nach vorn!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：道具手牌已满改为加速前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      fullHandBoost: 'Meine Hand ist voll – also einfach vorwärts sausen!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：使用手牌道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      useItemSelf: 'Jetzt setze ich {item} ein!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：发动火箭飞冲全速前进（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      rocketSelf: 'Rakete an – ich sause mit Vollgas los!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：主动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swapSelf: 'Hehe, ich tausche den Platz mit {target}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：被事件或对手与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swappedSelf: 'Huch, ich hab mit {target} getauscht!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：向目标丢出香蕉皮，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaThrowSelf: 'Los, ich werfe {target} eine Banane hin!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：丢出的香蕉皮被目标护盾挡下，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaBlockedSelf: 'Ups, der Schild von {target} blockt mich!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩滑倒退（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slippedSelf: 'Ups, ich bin ausgerutscht – ab zurück!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发追赶冲刺前进，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      catchupSelf: 'Satte {n} Felder vor – ich hole euch ein!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：抽到新道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      gainItemSelf: 'Super, ich ziehe: {item}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中顺风加速前冲，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      boostSelf: 'Rückenwind! Ich sause {n} Felder vor!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中打滑格后退，{n} 为后退格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slipSelf: 'Ohje, ich rutsche {n} Felder zurück!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中茶歇格休息喝茶（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      restSelf: 'Kurz ausruhen – ich trink erst einen Tee.',
      // 用途：双六遥控骰子选点数弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickDiceTitle: 'Augenzahl wählen',
      // 用途：双六互换或香蕉道具选目标弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickTargetTitle: 'Ziel auswählen',
      // 用途：双六棋盘各席位角落当前进度徽标，{cur} 为当前格数，{goal} 为终点格数（宽 56px，11px 字）｜上限：全角 5／半角 9
      tileProgress: '{cur}/{goal}',
      // 用途：双六棋盘席位状态标签：茶歇停步（宽 44px，11px 字）｜上限：全角 4／半角 7
      restTag: 'Pause',
      // 用途：双六棋盘席位状态标签：持有护盾（宽 44px，11px 字）｜上限：全角 4／半角 7
      shieldTag: 'Schild',
      // 用途：双六棋盘席位状态标签：双骰生效（宽 44px，11px 字）｜上限：全角 4／半角 7
      doubleTag: 'Doppel',
      // 用途：放弃双六对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Aktuelle Sugoroku-Partie abbrechen und zum Spieleclub zurückkehren?',
      // 用途：双六开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
      matchStartBanner: 'Spielstart',
      // 用途：双六开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
      firstTurnTag: '{color} beginnt',
      // 用途：双六棋盘事件横幅：顺风前冲，{n} 为前进格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBoost: 'Rückenwind! +{n} Felder vor!',
      // 用途：双六棋盘事件横幅：打滑后退，{n} 为后退格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSlip: 'Ausrutscher! {n} Felder zurück!',
      // 用途：双六棋盘事件横幅：触发连掷奖励（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBonus: 'Extrawurf! Noch mal würfeln!',
      // 用途：双六棋盘事件横幅：踩中庄园茶歇停步（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRest: 'Teepause! Eine Runde aussetzen',
      // 用途：双六棋盘事件横幅：获得新道具，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerGainItem: 'Item erhalten: {item}',
      // 用途：双六棋盘事件横幅：手牌已满改为前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerFullHand: 'Hand voll! Stattdessen Sprint!',
      // 用途：双六棋盘事件横幅：同格拍肩借力前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBumpBoost: 'Abgeklatscht! Schwung nach vorn!',
      // 用途：双六棋盘事件横幅：幸运护盾抵挡生效（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerShield: 'Glücksschild hält den Ärger ab!',
      // 用途：双六棋盘事件横幅：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerUseItem: '{name} setzt {item} ein!',
      // 用途：双六棋盘事件横幅：火箭飞冲发动（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRocket: 'Raketenstart! Volle Kraft voraus!',
      // 用途：双六棋盘事件横幅：香蕉陷阱命中，{target} 为目标角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBanana: '{target} rutscht auf Banane aus!',
      // 用途：双六棋盘事件横幅：位置互换生效，{name} 与 {target} 为双方角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSwap: '{name} tauscht Platz mit {target}!',
    },
    items: {
      // 用途：双六道具全名：双倍骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      doubleDice: 'Doppelwürfel',
      // 用途：双六道具手牌短名：双倍骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      doubleDiceShort: 'Doppel',
      // 用途：双六道具说明：双倍骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      doubleDiceDesc: 'Wirf in diesem Zug zwei Würfel und ziehe die Summe.',
      // 用途：双六道具全名：遥控骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      remoteDice: 'Wahlwürfel',
      // 用途：双六道具手牌短名：遥控骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      remoteDiceShort: 'Wahl',
      // 用途：双六道具说明：遥控骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      remoteDiceDesc: 'Bestimme frei eine Zahl von 1 bis 6 für exakte Landung.',
      // 用途：双六道具全名：位置互换（宽 120px，14px 字）｜上限：全角 8／半角 15
      swapPlace: 'Platztausch',
      // 用途：双六道具手牌短名：位置互换（宽 56px，12px 字）｜上限：全角 4／半角 8
      swapPlaceShort: 'Tausch',
      // 用途：双六道具说明：位置互换（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      swapPlaceDesc: 'Wähle jemanden am Tisch und tausche sofort das Feld.',
      // 用途：双六道具全名：香蕉陷阱（宽 120px，14px 字）｜上限：全角 8／半角 15
      bananaTrap: 'Bananenfalle',
      // 用途：双六道具手牌短名：香蕉陷阱（宽 56px，12px 字）｜上限：全角 4／半角 8
      bananaTrapShort: 'Banane',
      // 用途：双六道具说明：香蕉陷阱（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      bananaTrapDesc: 'Wirf jemandem eine Bananenschale vor die Füße.',
      // 用途：双六道具全名：火箭飞冲（宽 120px，14px 字）｜上限：全角 8／半角 15
      rocketDash: 'Raketensprint',
      // 用途：双六道具手牌短名：火箭飞冲（宽 56px，12px 字）｜上限：全角 4／半角 8
      rocketDashShort: 'Rakete',
      // 用途：双六道具说明：火箭飞冲（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      rocketDashDesc: 'Sause sofort ein großes Stück nach vorn und zieh davon.',
      // 用途：双六道具全名：幸运护盾（宽 120px，14px 字）｜上限：全角 8／半角 15
      luckyShield: 'Glücksschild',
      // 用途：双六道具手牌短名：幸运护盾（宽 56px，12px 字）｜上限：全角 4／半角 8
      luckyShieldShort: 'Schild',
      // 用途：双六道具说明：幸运护盾（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      luckyShieldDesc: 'Weist den nächsten negativen Effekt automatisch ab.',
    },
    events: {
      // 用途：双六惊喜事件横幅：全体顺风前冲（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: 'Rückenwind-Party! Alle rücken vor!',
      // 用途：双六惊喜事件横幅：大风吹全体位置轮换（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: 'Wirbelwind! Alle wechseln im Kreis!',
      // 用途：双六惊喜事件横幅：随机两人互换，{name} 与 {target} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: 'Zufallstausch! {name} & {target}!',
      // 用途：双六惊喜事件横幅：落后者追赶冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: 'Aufholjagd! {name} sprintet +{n}!',
      // 用途：双六惊喜事件横幅：幸运双骰降临（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: 'Glückstreffer! Sofort Doppelwürfel!',
      // 用途：双六惊喜事件横幅：领先者踩滑退步，{target} 为领先角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: 'Zu sicher! {target} rutscht zurück!',
      // 用途：双六惊喜事件横幅：领跑事件额外赠礼，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlipGift: 'Überraschung! Gratis-Item: {item}!',
      // 用途：双六惊喜事件横幅：彩虹桥飞跃（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: 'Regenbogenbrücke! Riesensprung vor!',
      // 用途：双六惊喜事件横幅：扭蛋派对全员领道具（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: 'Kapsel-Party! Items für alle!',
    },
    callouts: {
      // 用途：双六特写头顶效果播报：使用道具，{name} 为角色名，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      useItem: '{name} setzt {item} ein!',
      // 用途：双六特写头顶效果播报：对目标使用道具，{name} 为使用者，{target} 为目标，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      useItemOnTarget: '{name} spielt {item} auf {target}!',
      // 用途：双六特写头顶效果播报：道具互换位置，{name} 与 {target} 为双方角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      swapItem: '{name} tauscht Platz mit {target}!',
      // 用途：双六特写头顶效果播报：顺风前冲，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      boost: '{name}: Rückenwind +{n} Felder!',
      // 用途：双六特写头顶效果播报：拍肩借力前冲，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      bumpBoost: '{name} klatscht ab: +{n} Felder!',
      // 用途：双六特写头顶效果播报：手牌已满改为加速，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      fullHandBoost: '{name}: Hand voll, +{n} Felder!',
      // 用途：双六特写头顶效果播报：打滑后退，{name} 为角色名，{n} 为后退格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      slip: '{name} rutscht aus: -{n} Felder!',
      // 用途：双六特写头顶效果播报：触发连掷奖励，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      bonusRoll: '{name}: Extrawurf! Noch mal!',
      // 用途：双六特写头顶效果播报：茶歇停步一回合，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      rest: '{name} macht 1 Runde Teepause',
      // 用途：双六特写头顶效果播报：抽到道具，{name} 为角色名，{item} 为道具名（宽 280px，14px 字）｜上限：全角 20／半角 36
      gainItem: '{name} zieht Item: {item}!',
      // 用途：双六特写头顶效果播报：护盾抵挡负面效果，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      shieldBlock: '{name}: Schild blockt den Ärger!',
      // 用途：双六特写头顶效果播报：顺风气球全员前进，{name} 为触发者，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: '{name}: Windballon! Alle +{n}!',
      // 用途：双六特写头顶效果播报：大风吹全员换位，{name} 为触发者（宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: '{name}: Wirbelwind! Alle tauschen!',
      // 用途：双六特写头顶效果播报：惊喜对调互换，{name} 为触发者，{target} 为互换对象（宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: '{name}: Zufallstausch mit {target}!',
      // 用途：双六特写头顶效果播报：借力冲刺追赶，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: '{name}: Aufholsprint +{n} Felder!',
      // 用途：双六特写头顶效果播报：双倍好运获得双骰，{name} 为角色名（宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: '{name}: Doppelglück! Doppelwürfel!',
      // 用途：双六特写头顶效果播报：陷阱令领先者打滑，{name} 为触发者，{target} 为目标角色名，{n} 为后退格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: '{name}: Falle! {target} rutscht -{n}!',
      // 用途：双六特写头顶效果播报：彩虹桥飞跃，{name} 为角色名，{n} 为前进格数（宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: '{name}: Regenbogenbrücke +{n}!',
      // 用途：双六特写头顶效果播报：扭蛋派对全员领道具，{name} 为触发者（宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: '{name}: Kapsel-Party! Items für alle!',
    },
    rulesModal: {
      // 用途：双六规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Sugoroku-Regeln',
      // 用途：双六规则弹窗段落小标题：竞速与冲线（宽 260px，15px 字）｜上限：全角 17／半角 31
      raceTitle: 'Rennen & Zieleinlauf',
      // 用途：双六规则弹窗正文：竞速与冲线说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      raceBody: 'Würfelt abwechselnd entlang des Gutspfads. Wer zuerst das Ziel erreicht, gewinnt; bei Punktlandung prallt Überschuss zurück.',
      // 用途：双六规则弹窗段落小标题：奇趣格子（宽 260px，15px 字）｜上限：全角 17／半角 31
      tilesTitle: 'Überraschungsfelder',
      // 用途：双六规则弹窗正文：奇趣格子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      tilesBody: 'Entlang des Pfads warten Rückenwind, Rutschfelder, Extrawürfe, Teepausen, Item-Nachschub und Party-Ereignisse.',
      // 用途：双六规则弹窗段落小标题：欢快道具（宽 260px，15px 字）｜上限：全角 17／半角 31
      itemsTitle: 'Spaß-Items',
      // 用途：双六规则弹窗正文：欢快道具说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      itemsBody: 'Spiele vor dem Wurf Items wie Doppelwürfel, Wahl, Tausch, Banane, Rakete oder Schild. Bei voller Hand gibt es einen Sprint.',
      // 用途：双六规则弹窗段落小标题：拍肩借力与连锁（宽 260px，15px 字）｜上限：全角 17／半角 31
      chainTitle: 'Abklatschen & Ketten',
      // 用途：双六规则弹窗正文：拍肩借力与连锁说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      chainBody: 'Triffst du auf Mitspieler im selben Feld, gibt Abklatschen neuen Schwung. Sonderfelder hintereinander lösen Ketten aus.',
    },
    result: {
      // 用途：双六终局排行各席位进度显示，{cur} 为最终格数，{goal} 为终点格数（宽 96px，13px 字）｜上限：全角 7／半角 13
      progressUnit: 'Feld {cur}/{goal}',
      // 用途：双六终局排行已冲线徽标（宽 88px，12px 字）｜上限：全角 7／半角 13
      finishedTag: 'Im Ziel',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Brett und Itemkarten sind sortiert – starten wir Sugoroku!',
          // 用途：露斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oh, dieser Rückenwind spart etliche Schritte – super Vorsprung!',
          // 用途：露斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Was für ein Lauf, noch ein Wurf – gleich gut verplanen!',
          // 用途：露斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ups, auf der Banane weggerutscht! Schnell neu planen.',
          // 用途：露斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Dieses Feld wirbelt alle durcheinander – jetzt wird’s munter!',
          // 用途：露斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Die Karte hab ich genau für diesen Moment aufgehoben!',
          // 用途：露斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Kurz durchatmen am Teefeld, dann zieh ich wieder an.',
          // 用途：露斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Als Erste sauber über die Linie – alles perfekt getaktet!',
        },
        male: {
          // 用途：维诺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Felder und Items sind geprüft. Beginnen wir der Reihe nach.',
          // 用途：维诺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ein beachtlicher Rückenwind. Ich liege weit vor dem Plan.',
          // 用途：维诺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Gute Zahl, dazu ein Extrawurf. Das beschleunigt den Ablauf.',
          // 用途：维诺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ausgerutscht und zurückgesetzt. Diesen Abschnitt hab ich übersehen.',
          // 用途：维诺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Das Ereignis verändert die Ordnung. Ich prüfe alle Plätze neu.',
          // 用途：维诺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Dieses Item habe ich gezielt aufgespart. Schau mal her.',
          // 用途：维诺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Runde Teepause passt gut, um den Restweg durchzugehen.',
          // 用途：维诺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Als Erster geordnet im Ziel. Ein sehr angenehmes Tempo.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Gebäck und Würfel stehen bereit. Genießen wir das Sugoroku.',
          // 用途：瑟菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Dieser sanfte Rückenwind trägt mich herrlich weit voran.',
          // 用途：瑟菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oh, das Glück meint es gut – ich darf noch einmal würfeln.',
          // 用途：瑟菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ach je, ich bin ausgerutscht. Wie unachtsam von mir.',
          // 用途：瑟菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Was für eine Wendung! Da kommt gleich Leben in die Runde.',
          // 用途：瑟菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Verzeiht bitte, dieses feine Item setze ich jetzt ein.',
          // 用途：瑟菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine kleine Teepause. Geht ruhig vor, ich komme gleich nach.',
          // 用途：瑟菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Danke für die schöne Reise – ich freue mich über Platz eins.',
        },
        male: {
          // 用途：斐洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Na endlich vollzählig! Zeigen wir, wer im Sugoroku vorn liegt!',
          // 用途：斐洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Stark! Mit dem Schub nach vorn – macht was her, oder?',
          // 用途：斐洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Haha, heute hält mich niemand auf – gleich noch ein Wurf!',
          // 用途：斐洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tss, wer wirft hier Bananen hin?! Das hol ich wieder auf!',
          // 用途：斐洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, alles komplett durchgemischt – genau so muss das!',
          // 用途：斐洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Schau zu, mein Geheim-Item sorgt jetzt für frischen Wind!',
          // 用途：斐洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Na gut, eine kurze Teepause für mich – lauft ruhig schon los!',
          // 用途：斐洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, Sieg für mich! Bald spielen wir wieder alle zusammen!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mein Lämmchen feuert mich schon an – auf ins Sugoroku!',
          // 用途：米绒双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ui, so weit gesaust! Schneller als ein springendes Lamm!',
          // 用途：米绒双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hehe, was für ein Glück! Schau, ich darf gleich nochmal!',
          // 用途：米绒双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Uäh, ich bin auf einer Banane ausgerutscht! Wie gemein!',
          // 用途：米绒双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Whoa, ein Partywind! Alle Figuren purzeln durcheinander!',
          // 用途：米绒双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Hehe, mein geheimes Item kommt jetzt genau richtig raus!',
          // 用途：米绒双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Teepause! Ich teile kurz ein Kekslein mit meinem Lamm.',
          // 用途：米绒双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Jaaa, als Erste im Ziel! Heute gibt’s Doppelration fürs Lamm!',
        },
        male: {
          // 用途：塔珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Immer mit der Ruhe, schlendern wir gemütlich durchs Sugoroku.',
          // 用途：塔珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Schau an, der Wind schiebt mich vor – das schont die Füße.',
          // 用途：塔珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Nanu, das läuft ja glatt. Dann würfle ich eben noch mal.',
          // 用途：塔珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oho, auf der Banane zurückgerutscht? Macht nichts, hol ich auf.',
          // 用途：塔珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, ganz schön windig heute – alle Plätze neu gemischt.',
          // 用途：塔珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ich zieh auch mal ein Item aus der Tasche, schaut her.',
          // 用途：塔珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Tasse Tee in der Sonne – auf dem Feld ruht sich’s gut.',
          // 用途：塔珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, gemächlich los und als Erster da. Was für ein Spaß.',
        },
      },
      field: {
        female: {
          // 用途：莉芙双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Wie beim Pflegen der Felder: gehen wir gemütlich los.',
          // 用途：莉芙双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Schau, der Rückenwind schiebt mich vor – wie ein Wachstumsschub.',
          // 用途：莉芙双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Was für ein Glück, ich darf noch ein paar Schritte weiter.',
          // 用途：莉芙双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ach, ich bin ausgerutscht – schade um das schöne Stück Weg.',
          // 用途：莉芙双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Auf einmal ändert sich der ganze Pfad – wie lebendig!',
          // 用途：莉芙双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Jetzt hole ich mein aufgespartes Item hervor, gebt acht.',
          // 用途：莉芙双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Kurz ausruhen am Teefeld und die Blümchen am Weg ansehen.',
          // 用途：莉芙双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganz ruhig als Erste im Ziel – was für eine gute Ernte.',
        },
        male: {
          // 用途：芮可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Jeder Schritt ist wertvoll – verschwenden wir keinen Wurf!',
          // 用途：芮可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Treffer! So viel Weg umsonst gewonnen – das lohnt sich!',
          // 用途：芮可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Extrawurf bei dem Lauf? Die Chance lass ich nicht liegen.',
          // 用途：芮可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tss, die ganze Mühe weggerutscht – was für eine Verschwendung.',
          // 用途：芮可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Alles durcheinandergewirbelt! Jetzt heißt es Vorsprung sichern.',
          // 用途：芮可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Gute Items gehören sinnvoll genutzt – jetzt ist es so weit.',
          // 用途：芮可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Pause spart Kräfte. Nächste Runde hole ich das wieder rein.',
          // 用途：芮可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sauber gespart und als Erster durchs Ziel – verdient!',
        },
      },
      mine: {
        female: {
          // 用途：诺珥双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '…Ich bin bereit. Fangen wir mit Sugoroku an.',
          // 用途：诺珥双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '…Der Wind trägt mich weit vor. Ganz leicht.',
          // 用途：诺珥双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '…Gutes Glück. Ich darf noch einmal würfeln.',
          // 用途：诺珥双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '…Auf einer Banane gerutscht. Ich passe besser auf.',
          // 用途：诺珥双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '…Auf einmal ist viel los. Alle haben getauscht.',
          // 用途：诺珥双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '…Dieses Item benutze ich jetzt.',
          // 用途：诺珥双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '…Kurz Teepause machen. Schön ruhig hier.',
          // 用途：诺珥双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '…Als Erste im Ziel. Heute hatte ich viel Spaß.',
        },
        male: {
          // 用途：赛穆双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Pfad und Itemregeln sind geprüft. Legen wir los.',
          // 用途：赛穆双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ein ordentlicher Schub nach vorn. Sicherer Tempogewinn.',
          // 用途：赛穆双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Gutes Ergebnis. Laut Regel folgt mein Extrawurf.',
          // 用途：赛穆双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Glatter Boden hat mich zurückgeworfen. Mein Fehler.',
          // 用途：赛穆双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ein Ereignis für alle. Ich erfasse erst die neuen Plätze.',
          // 用途：赛穆双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Guter Zeitpunkt. Ich aktiviere mein Item für diesen Zug.',
          // 用途：赛穆双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Runde Teepause nach Regel – Zeit für einen warmen Schluck.',
          // 用途：赛穆双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ruhig bis ins Ziel durchgezogen. Eine feine Partie.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hey, wer schafft es zuerst ins Ziel? Ich lass nicht nach!',
          // 用途：缇澜双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, voller Rückenwind! Dieses Tempo macht erst Laune!',
          // 用途：缇澜双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Klasse! Ich bin heiß – noch ein Wurf und ab nach vorn!',
          // 用途：缇澜双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Na warte, wer legt mir Bananen hin?! Ich hol dich gleich!',
          // 用途：缇澜双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, alles neu gemischt! Je wilder, desto besser für mich!',
          // 用途：缇澜双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Aufgepasst! Mein Trumpf-Item bringt mich an die Spitze!',
          // 用途：缇澜双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Na gut, ein Schluck Tee Pause – aber trödelt bloß nicht!',
          // 用途：缇澜双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Platz eins ist mein! Lust auf noch ein Rennen im Sugoroku?',
        },
        male: {
          // 用途：泊恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Auf geht’s! Aber nicht motzen, wenn eine Banane im Weg liegt!',
          // 用途：泊恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oho, kräftiger Rückenwind! So ein Gratis-Schub schmeckt!',
          // 用途：泊恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Meine Hand ist richtig warm – da würfle ich doch glatt weiter!',
          // 用途：泊恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hoppla, schön weggerutscht – fast hätt’s mich hingelegt!',
          // 用途：泊恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Donnerwetter, alle durcheinander – wilder als bei Wellengang!',
          // 用途：泊恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Nur ein kleiner Spaß – mein Item sorgt für Stimmung!',
          // 用途：泊恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Ich faulenze kurz bei Tee – lauft vor, ich hole euch ein.',
          // 用途：泊恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, als Erster über die Linie! Bald spendier ich Fisch!',
        },
      },
      processing: {
        female: {
          // 用途：芮塔双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Nicht getrödelt! Würfel und Items liegen bereit – los!',
          // 用途：芮塔双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Na bitte! Zügig nach vorn, das halbiert ja den ganzen Weg!',
          // 用途：芮塔双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Wenn’s läuft, bleib ich dran – gleich noch ein Wurf!',
          // 用途：芮塔双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tss, gerade in Fahrt und schon gerutscht! Das merk ich mir!',
          // 用途：芮塔双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Oho, ein Feld krempelt den ganzen Tisch um – gefällt mir!',
          // 用途：芮塔双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Genau der richtige Moment – raus mit meinem Item!',
          // 用途：芮塔双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Kurz pausieren und Kraft tanken – dann zieh ich vorbei!',
          // 用途：芮塔双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Blitzsauber als Erste im Ziel! Gleich noch eine Runde!',
        },
        male: {
          // 用途：柯斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Wie beim Holzwerken: gehen wir Sugoroku ruhig Schritt für Schritt.',
          // 用途：柯斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ein gutes Stück mit Rückenwind – das greift wunderbar ineinander.',
          // 用途：柯斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hm, nochmal würfeln. Ich überlege mir den Zug in Ruhe.',
          // 用途：柯斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ein paar Felder zurückgerutscht – kein Problem, ich hol auf.',
          // 用途：柯斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Das ganze Brett sieht plötzlich anders aus – was für ein Spaß.',
          // 用途：柯斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ich setze mein Item ein, um mir einen soliden Vorsprung zu bauen.',
          // 用途：柯斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Ein heißer Tee am Pausenfeld, danach geht’s gestärkt weiter.',
          // 用途：柯斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Schritt für Schritt bis ganz nach vorn – das freut mich sehr.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Brett und Würfel glänzen tadellos. Beginnen wir sauber.',
          // 用途：塞菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vom Wind getragen über etliche Felder – wunderbar flüssig.',
          // 用途：塞菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ein weiterer Wurf – gerade recht, um Abstand zu gewinnen.',
          // 用途：塞菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Bananenschalen auf dem Weg… wie unordentlich und lästig.',
          // 用途：塞菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Alle Plätze geraten durcheinander – etwas gar viel Trubel.',
          // 用途：塞菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ich nutze dieses Item, um den Weg vor mir freizuräumen.',
          // 用途：塞菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Kurz Hände abwischen und Tee trinken – Eile ist unnötig.',
          // 用途：塞菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Makellos als Erste im Ziel. Ein durchaus passables Ergebnis.',
        },
        male: {
          // 用途：诺铎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Schau gut zu – heut zeig ich dir mein Können im Sugoroku!',
          // 用途：诺铎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, mit voller Windkraft voraus – so gehört sich das!',
          // 用途：诺铎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Perfekt dosierter Wurf! Und jetzt leg ich gleich nach!',
          // 用途：诺铎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hmph, auf einer Banane ausgerutscht. Gleich besser aufpassen.',
          // 用途：诺铎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ein ordentlicher Wirbel durch die ganze Runde – hat was!',
          // 用途：诺铎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ein starkes Item hebt man nicht ewig auf – schau her!',
          // 用途：诺铎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Gute Arbeit braucht Ruhe. Ein Tee, dann hol ich euch ein.',
          // 用途：诺铎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, echtes Handwerk zieht immer! Sugoroku gehört mir!',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Klick— jedes Feld ist durchgezählt. Auf ins Sugoroku!',
          // 用途：薇珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Klick— dieser Rückenwind verdoppelt meine Effizienz!',
          // 用途：薇珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oho, Extrawurf geschenkt? Den nehme ich sofort mit!',
          // 用途：薇珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Autsch, wer legt Bananen auf den Weg?! Das wird notiert!',
          // 用途：薇珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ha, die ganze Bilanz neu gewürfelt – jetzt wird’s spannend!',
          // 用途：薇珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Schön sortiert aufbewahrt – und jetzt genau eingesetzt!',
          // 用途：薇珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Pause schadet nicht – prüf ich eben alle Abstände.',
          // 用途：薇珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Klick— als Erste verbucht! Bei der Endabrechnung Nummer eins!',
        },
        male: {
          // 用途：米昂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ähm… ich habe Figur und Items ordentlich hingelegt. Viel Spaß.',
          // 用途：米昂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oh, der Wind trägt mich so weit… ich komme kaum hinterher.',
          // 用途：米昂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ähm, ich habe einen Extrawurf bekommen… dann würfle ich nochmal.',
          // 用途：米昂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ohje, ich bin weggerutscht… ich muss besser aufpassen.',
          // 用途：米昂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Plötzlich sind alle woanders – was für ein buntes Treiben.',
          // 用途：米昂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Entschuldige, ich möchte mein Item gerade hier einsetzen.',
          // 用途：米昂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Kurz verschnaufen am Teefeld und meine Gedanken sammeln.',
          // 用途：米昂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Wie, ich bin als Erster im Ziel? Meine Hände glühen richtig.',
        },
      },
      research: {
        female: {
          // 用途：芙缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Whoa, zufällige Felder und Items – so spannend! Los geht’s!',
          // 用途：芙缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Schau, schau, so ein Riesenschub! Was für ein toller Effekt!',
          // 用途：芙缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ui, schon wieder Extrawurf! Meine Glückskurve geht steil hoch!',
          // 用途：芙缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Nanu, so weit gerutscht? Die Rutschweite schreib ich sofort auf!',
          // 用途：芙缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Whoa, Party-Chaos auf dem Brett! Was wohl als Nächstes passiert?',
          // 用途：芙缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Jetzt teste ich mal dieses Item im Praxiseinsatz – schaut her!',
          // 用途：芙缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Die Teepause passt super – da trage ich meine Messwerte ein.',
          // 用途：芙缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Genial! Mein Sugoroku-Experiment holt den ersten Platz!',
        },
        male: {
          // 用途：伊珞双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hm, testen wir die Schrittverteilung in diesem Sugoroku.',
          // 用途：伊珞双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ein gewaltiger Sprung – der Erwartungswert fällt sehr hoch aus.',
          // 用途：伊珞双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Mein Wurf liegt im oberen Bereich. Ich nutze den Extrawurf.',
          // 用途：伊珞双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Seltsam… die Rutschchance war gering, und doch trifft sie mich.',
          // 用途：伊珞双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Moment, alle Positionen wurden neu verteilt. Ich rechne neu.',
          // 用途：伊珞双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Laut Abstandsberechnung ist dieses Item jetzt die beste Wahl.',
          // 用途：伊珞双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Pause kommt gelegen – ich zähle kurz die Restfelder nach.',
          // 用途：伊珞双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hm, selbst bei hohem Zufall bewährt sich meine Rechnung.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hey, bei Sugoroku wird offen und flott gezogen – los geht’s!',
          // 用途：赛琳双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oho, mit Rückenwind ein großes Stück vor – ein prima Deal!',
          // 用途：赛琳双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Haha, wenn das Glück anklopft, würfle ich doch glatt nochmal!',
          // 用途：赛琳双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Nanu, eine Bananenfalle mitten im Weg? Fast hätt’s mich erwischt!',
          // 用途：赛琳双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, alles fliegt durcheinander – lebhafter als ein Markttag!',
          // 用途：赛琳双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Gute Ware gehört auf den Tisch – schaut euch mein Item an!',
          // 用途：赛琳双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Ein Becher Tee kostet keine Zeit – gleich hol ich Platz eins!',
          // 用途：赛琳双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, als Erste durchs Ziel! Was für eine flotte Runde!',
        },
        male: {
          // 用途：洛缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Die Waage bleibt heut weg – im Sugoroku entscheidet der Würfel.',
          // 用途：洛缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Mit Rückenwind ein gutes Stück voraus – ehrlich, kein Verlust.',
          // 用途：洛缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hm, bei so gutem Schwung werfe ich gern noch ein zweites Mal.',
          // 用途：洛缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hm, glatt auf einer Banane gelandet. Schwer vorherzusehen.',
          // 用途：洛缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ein Windstoß mischt alle neu – fangen wir eben frisch an.',
          // 用途：洛缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ich hab noch ein hübsches Item im Ärmel – bitte sehr.',
          // 用途：洛缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Keine Hast, ich koste kurz den Tee hier – geht ruhig vor.',
          // 用途：洛缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ganz ohne Eile als Erster da. Bald lade ich auf Tee ein.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Pah, ich spiel nur mit, weil ich eh hier war! Los jetzt!',
          // 用途：茜梨双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Hmph, nur ein bisschen Rückenwind! Ich bilde mir nichts ein!',
          // 用途：茜梨双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Noch ein Wurf! Na klar, bei meinem Glück kein Wunder!',
          // 用途：茜梨双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'He! Wer wirft mir Bananen vor die Füße?! Das war Absicht!',
          // 用途：茜梨双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Was soll das Chaos auf einmal?! Mich schüttelt ihr nicht ab!',
          // 用途：茜梨双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Schau genau hin, jetzt kommt mein Item – nicht jammern!',
          // 用途：茜梨双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Hmph, ich hatte halt Durst auf Tee – ich bin nicht müde!',
          // 用途：茜梨双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Klar bin ich Erste! Wenn du Revanche willst, jederzeit!',
        },
        male: {
          // 用途：奥林双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Wie versprochen begleite ich dich im Sugoroku. Ganz in Ruhe.',
          // 用途：奥林双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Der Rückenwind trägt mich ein Stück voran – sehr angenehm.',
          // 用途：奥林双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ein glücklicher Wurf bringt noch eine Runde. Ich ziehe weiter.',
          // 用途：奥林双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Etwas zurückgerutscht – kein Problem, ich hole es bald auf.',
          // 用途：奥林双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Eine unerwartete Wendung belebt den ganzen Tisch – schön.',
          // 用途：奥林双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ich nutze dieses Item, damit mein Rhythmus ruhig bleibt.',
          // 用途：奥林双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine kleine Teepause ist fein – so bleibt Zeit zum Plaudern.',
          // 用途：奥林双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Der Spaß mit euch allen zählt mir mehr als Platz eins.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Die Sterne rufen ins Sugoroku-Reich! Abenteuer-Barriere, auf!',
          // 用途：妮娅双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Sternenwind-Zauber aktiv! Im Flug über die Regenbogenbrücke!',
          // 用途：妮娅双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Das Sternenlicht flammt auf! Ich wirke den Zweitwurf-Bann!',
          // 用途：妮娅双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Uäh! Eine Bananenfalle – ich vergaß meinen Anti-Rutsch-Zauber!',
          // 用途：妮娅双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Chaos-Sternenwind fegt los! Die Räder des Schicksals drehen!',
          // 用途：妮娅双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Schlummernde Magiekarte, erhöre meinen Ruf und zeig dich!',
          // 用途：妮娅双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Auch Magierinnen brauchen Mana… kurz süßen Tee trinken.',
          // 用途：妮娅双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sieg der Sternenmagierin! …Ich werd nicht rot unterm Plan!',
        },
        male: {
          // 用途：赫曼双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mein Stoffhase schaut von der Ecke aus zu – auf ins Sugoroku.',
          // 用途：赫曼双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Whoa, mit dem bunten Wind so weit – wie ein fliegendes Band!',
          // 用途：赫曼双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oh, ganz sanft geworfen und gleich ein Extrawurf! Wie schön!',
          // 用途：赫曼双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ohje, meine großen Füße sind gerutscht – selbst mein Hase sorgt sich.',
          // 用途：赫曼双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Alle wirbeln herum wie auf einem fröhlichen Gutshof-Fest!',
          // 用途：赫曼双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ich lege ganz behutsam mein Item aus – hoffentlich hilft’s.',
          // 用途：赫曼双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Perfekt für Blütentee – mein Hase und ich ruhen kurz aus.',
          // 用途：赫曼双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ich bin wirklich als Erster da… da krieg ich feuchte Augen.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Klingeling— ich bin kein Kind! Die Chefin spielt Sugoroku mit!',
          // 用途：蜜可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vorwärts! Dieser Schub steigt steiler als jeder Top-Umsatz!',
          // 用途：蜜可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ui, noch ein Extrawurf! Das Glück der Chefin kennt kein Limit!',
          // 用途：蜜可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Grrr! Wer wirft der Chefin Bananen hin?! Nicht ärgern!',
          // 用途：蜜可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Whoa, der ganze Markt dreht sich! Was für wilde Kurssprünge!',
          // 用途：蜜可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Klingeling! Jetzt kommt das Spitzen-Item der Chefin zum Zug!',
          // 用途：蜜可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Kurz süße Milch trinken – nächste Runde hol ich Platz eins!',
          // 用途：蜜可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Die Chefin siegt locker! Läutet mein kleines Siegesglöckchen!',
        },
        male: {
          // 用途：克洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Taschenuhr auf null. Messen wir die Schwankung dieser Partie.',
          // 用途：克洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rückt die Brille zurecht – dieser Rückenwind bringt starken Ertrag.',
          // 用途：克洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Extrawurf ausgelöst. Die Gewinnchance neigt sich mir zu.',
          // 用途：克洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Mehrere Felder abgerutscht… ich habe das Risiko unterschätzt.',
          // 用途：克洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Die Lage wurde komplett zurückgesetzt. Sofort neu bewerten.',
          // 用途：克洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Der präzise Einsatz dieses Items verspricht den besten Nutzen.',
          // 用途：克洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Runde Pause. Genug Zeit, um jeden Vorsprung zu prüfen.',
          // 用途：克洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Als Erster im Ziel. Rückt leise die Brille – Kalkül wirkt.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'So ein langer Weg – geh bis zum Schluss mit!',
          // 用途：罗莎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Der Wind trägt mich zu dir. Lauf nicht weg!',
          // 用途：罗莎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Extrawurf! Hast du das für mich gewünscht?',
          // 用途：罗莎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ausgerutscht … schau kurz her, dann geht’s!',
          // 用途：罗莎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Alles vertauscht. Egal, ich find dich immer.',
          // 用途：罗莎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Das Item hob ich lang auf – genau für heute!',
          // 用途：罗莎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Runde Pause – dann schau ich dir zu.',
          // 用途：罗莎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Als Erste im Ziel! Ich wart hier auf dich!',
        },
        male: {
          // 用途：卢西双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kein Kalkül im Sugoroku? Dann siegt Charme.',
          // 用途：卢西双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rückenwind. Selbst das Wetter mag mich.',
          // 用途：卢西双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Noch einmal würfeln? Ich lehne nicht ab.',
          // 用途：卢西双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ausgerutscht. Wer grad lachte, merk ich mir.',
          // 用途：卢西双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Alles wirbelt. Gut, im Chaos seh ich klar.',
          // 用途：卢西双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Lang gespart – jetzt passt es ganz genau.',
          // 用途：卢西双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Eine Tasse Tee. Geht vor, ich seh mir’s an.',
          // 用途：卢西双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Erster. Lauter Zufälle – nimm’s nicht krumm.',
        },
      },
      house: {
        female: {
          // 用途：琪珂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ich lieb Sugoroku! Bananen liegen bereit!',
          // 用途：琪珂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Los! Durch die Hintertür, keiner merkt’s!',
          // 用途：琪珂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Noch ein Wurf! Der Würfel ist bestochen!',
          // 用途：琪珂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Au, ausgerutscht! Das war doch mein Trick!',
          // 用途：琪珂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Alle getauscht! Diesmal war’s nicht ich!',
          // 用途：琪珂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Schau! Das Item war lang in meiner Schleife!',
          // 用途：琪珂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Teepause! Wer hat Chili im Becher? Rate mal!',
          // 用途：琪珂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Erste daheim! Der Hausschlüssel gehört mir!',
        },
        male: {
          // 用途：诺恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sugoroku. Bananen am Weg wundern mich nicht.',
          // 用途：诺恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rückenwind. Selten hilft mir mal was.',
          // 用途：诺恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Noch mal? Ist der Würfel überhaupt normal?',
          // 用途：诺恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ausgerutscht. Wer hat den Boden geplant?',
          // 用途：诺恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Alle getauscht. Gut, ich hab’s ja geahnt.',
          // 用途：诺恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Item raus. Sonst passen die Schlüssel nicht.',
          // 用途：诺恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pause. Gut, der Stuhl zeigt nicht zur Wand.',
          // 用途：诺恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Als Erster im Ziel. Klarer Weg, kein Umweg.',
        },
      },
      robot: {
        female: {
          // 用途：穗序双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Einheit Suixu platziert. Sugoroku-Protokoll geladen.',
          // 用途：穗序双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tempobonus erkannt. Eigener Fortschritt stark erhöht.',
          // 用途：穗序双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Würfelbonus bestätigt. Zusatzwurf-Recht aktiviert.',
          // 用途：穗序双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Warnung: Rutschmalus aktiv. Eigene Position zurückgesetzt.',
          // 用途：穗序双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Globales Zufallsereignis. Alle Koordinaten synchronisiert.',
          // 用途：穗序双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Item-Befehl gesendet. Zieleffekt wird ausgeführt.',
          // 用途：穗序双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Teepausen-Feld erreicht. Zugbefehl für eine Runde pausiert.',
          // 用途：穗序双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Rennen beendet, Suixu auf Platz 1. Affektmodul: erfreut.',
        },
        male: {
          // 用途：衡尺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Einheit Hengchi online. Sugoroku-Felder geprüft, bereit.',
          // 用途：衡尺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Beschleunigungskanal aktiv. Positionszuwachs verifiziert.',
          // 用途：衡尺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hoher Würfelbonus erkannt. Zusatzwurf in Warteschlange.',
          // 用途：衡尺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Rutschereignis protokolliert. Ausweichwerte werden korrigiert.',
          // 用途：衡尺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ereignisschwankung bestätigt. Positionsmatrix aktualisiert.',
          // 用途：衡尺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Bestands-Item abgerufen. Taktikmodul gestartet.',
          // 用途：衡尺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Pausenfeld erreicht. Eine Runde Standby-Modus aktiv.',
          // 用途：衡尺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Zielmarke erreicht, Hengchi auf Platz 1. Diagnose: …froh.',
        },
      },
    },
  },
  reversi: {
    lobby: {
      // 用途：黑白棋开局配置先手分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      firstMoveLabel: 'Erster Zug',
      // 用途：黑白棋开局配置玩家先手按钮，兼用于统计窗口分类战绩名称（宽 132px，15px 字）｜上限：全角 8／半角 16
      playerFirst: 'Ich beginne',
      // 用途：黑白棋开局配置对手先手按钮，兼用于统计窗口分类战绩名称（宽 132px，15px 字）｜上限：全角 8／半角 16
      opponentFirst: 'Gegner beginnt',
    },
    styles: {
      // 用途：黑白棋同桌伙伴棋风标签：偏重多翻子（宽 56px，12px 字）｜上限：全角 4／半角 8
      aggressive: 'Angriff',
      // 用途：黑白棋同桌伙伴棋风标签：偏重占角与稳定子（宽 56px，12px 字）｜上限：全角 4／半角 8
      cautious: 'Abwehr',
      // 用途：黑白棋同桌伙伴棋风标签：兼顾行动力与局势（宽 56px，12px 字）｜上限：全角 4／半角 8
      balanced: 'Balance',
    },
    difficulty: {
      // 用途：黑白棋同桌伙伴棋力档位 1 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d1: 'Neuling',
      // 用途：黑白棋同桌伙伴棋力档位 2 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d2: 'Mittel',
      // 用途：黑白棋同桌伙伴棋力档位 3 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d3: 'Profi',
      // 用途：黑白棋同桌伙伴棋力档位 4 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d4: 'Meister',
    },
    table: {
      // 用途：黑白棋牌桌上玩家头像的对话气泡：轮到玩家落子｜上限：全角 16／半角 30
      yourTurn: 'Du bist dran: Stein setzen',
      // 用途：黑白棋牌桌上玩家头像的对话气泡：触屏第一次点格子显示预览后，提示再点同一格落子｜上限：全角 16／半角 30
      tapAgainHint: 'Nochmal tippen zum Setzen',
      // 用途：黑白棋棋盘席位标签：执黑一方，兼作先手标注的 {color}（宽 56px，12px 字）｜上限：全角 4／半角 8
      blackSide: 'Schwarz',
      // 用途：黑白棋棋盘席位标签：执白一方（宽 56px，12px 字）｜上限：全角 4／半角 8
      whiteSide: 'Weiß',
      // 用途：黑白棋棋盘席位角落的棋子数徽标，{n} 为 0–64（宽 56px，11px 字）｜上限：全角 5／半角 9
      discCount: 'Steine {n}',
      // 用途：黑白棋棋盘玩家角色气泡第一人称台词：无处可下跳过回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      passSelf: 'Kein Zug möglich – ich muss aussetzen.',
      // 用途：放弃黑白棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Aktuelle Reversi-Partie abbrechen und zum Spieleclub zurückkehren?',
      // 用途：黑白棋开局仪式横幅主标题（宽 280px，30px 字）｜上限：全角 9／半角 16
      matchStartBanner: 'Spielstart',
      // 用途：黑白棋开局仪式横幅副标题先手标注，{color} 为执黑一方标签（宽 280px，13px 字）｜上限：全角 21／半角 39
      firstTurnTag: '{color} beginnt',
      // 用途：黑白棋平局时棋盘上方的终局横幅标题（宽 280px，24px 字）｜上限：全角 11／半角 21
      drawBanner: 'Unentschieden',
    },
    rulesModal: {
      // 用途：黑白棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Reversi-Regeln',
      // 用途：黑白棋规则弹窗段落小标题：落子与翻面（宽 260px，15px 字）｜上限：全角 17／半角 31
      placeTitle: 'Setzen & Wenden',
      // 用途：黑白棋规则弹窗正文：落子与翻面说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      placeBody: 'Schwarz beginnt. Ein Zug muss gegnerische Steine waagerecht, senkrecht oder diagonal einklemmen; diese werden gewendet.',
      // 用途：黑白棋规则弹窗段落小标题：无处可下（宽 260px，15px 字）｜上限：全角 17／半角 31
      passTitle: 'Aussetzen',
      // 用途：黑白棋规则弹窗正文：无处可下说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      passBody: 'Gibt es kein gültiges Feld, setzt man automatisch aus. Kann niemand mehr ziehen, endet die Partie.',
      // 用途：黑白棋规则弹窗段落小标题：抢占四角（宽 260px，15px 字）｜上限：全角 17／半角 31
      cornerTitle: 'Ecken sichern',
      // 用途：黑白棋规则弹窗正文：抢占四角说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      cornerBody: 'Steine in den vier Ecken lassen sich nie mehr wenden und schützen Nachbarsteine – sichere sie dir früh.',
      // 用途：黑白棋规则弹窗段落小标题：分出胜负（宽 260px，15px 字）｜上限：全角 17／半角 31
      finishTitle: 'Sieg & Remis',
      // 用途：黑白棋规则弹窗正文：分出胜负说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      finishBody: 'Am Ende gewinnt, wer die meisten Steine auf dem Brett hat. Bei Gleichstand gibt es ein Unentschieden.',
    },
    result: {
      // 用途：黑白棋终局排行各席位的棋子数，{n} 为 0–64（宽 96px，13px 字）｜上限：全角 7／半角 13
      discCount: 'Steine: {n}',
      // 用途：黑白棋平局时终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
      drawTitle: 'Unentschieden',
      // 用途：黑白棋平局时双方的名次徽章，代替冠军徽章（宽 88px，12px 字）｜上限：全角 7／半角 13
      drawTag: 'Gleichstand',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Das Brett ist sauber – spielen wir ganz in Ruhe!',
          // 用途：露斐黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Endlich ist diese Ecke auf meinem Plan gelandet!',
          // 用途：露斐黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Eine ganze Reihe sauber gewendet – schön ordentlich!',
          // 用途：露斐黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ach je, meine schöne Ordnung hast du glatt umgedreht!',
          // 用途：露斐黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Bei mir passt gerade kein Stein. Zieh ruhig weiter.',
          // 用途：露斐黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich liege etwas vorn – lass dich nicht hetzen!',
          // 用途：露斐黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ich bin im Rückstand – ich muss neu sortieren.',
          // 用途：露斐黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ich hab gewonnen! Deine Züge dazwischen waren stark.',
        },
        male: {
          // 用途：维诺黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Alle 64 Felder sind geprüft. Beginnen wir die Partie.',
          // 用途：维诺黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ecken sind unangreifbar. Dieses Feld sichere ich zuerst.',
          // 用途：维诺黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Mehr gewendet als erwartet. Ich zähle kurz nach.',
          // 用途：维诺黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ein präziser Zug. Meine Planung muss ich überarbeiten.',
          // 用途：维诺黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ich habe doppelt geprüft – es gibt kein gültiges Feld.',
          // 用途：维诺黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Derzeit liege ich vorn, doch noch ist nichts sicher.',
          // 用途：维诺黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ich bin im Rückstand. Der Fehler lag früher, ich seh’s.',
          // 用途：维诺黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Nachgezählt: mein Sieg. Danke für die sorgfältige Partie.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sitzt du bequem? Dann fangen wir in Ruhe mit Reversi an.',
          // 用途：瑟菈黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ein ruhiges Eckchen – hier lasse ich mich gern nieder.',
          // 用途：瑟菈黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Verzeih, all diese Steine lade ich jetzt zu mir ein.',
          // 用途：瑟菈黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ach je, so viele auf einmal – behandle sie gut!',
          // 用途：瑟菈黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ich finde leider kein Feld. Bitte, du bist am Zug.',
          // 用途：瑟菈黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich liege leicht vorn. Trink erst Tee und überleg ruhig.',
          // 用途：瑟菈黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Du spielst fein – jetzt muss ich mich mehr anstrengen.',
          // 用途：瑟菈黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Danke für die Partie. Hast du Lust auf etwas Gebäck?',
        },
        male: {
          // 用途：斐洛黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hey, bei Reversi bist du bei mir genau richtig!',
          // 用途：斐洛黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Schau dir diese Ecke an – hab ich nicht ein gutes Auge?',
          // 用途：斐洛黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Alle rüber auf meine Seite! Was für ein Anblick!',
          // 用途：斐洛黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Oho, du langst ja kräftig zu! Na warte!',
          // 用途：斐洛黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Im Ernst, auf dem großen Brett ist kein Platz für mich?',
          // 用途：斐洛黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich liege vorn! Soll ich dir ein paar Tipps geben?',
          // 用途：斐洛黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Freu dich nicht zu früh – mein bester Zug kommt noch!',
          // 用途：斐洛黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, mein Sieg! Komm, ich zeig dir meinen Meisterzug!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Wie schwarze und weiße Lämmchen – spielen wir los!',
          // 用途：米绒黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Hehe, ab in die Ecke mit dem Lamm – sicher geparkt!',
          // 用途：米绒黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Whoa, so viele kommen zu mir wie eine ganze Herde!',
          // 用途：米绒黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Uäh, meine Steine laufen alle zu dir! Gib sie her!',
          // 用途：米绒黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Huch, gar kein Platz? Ich warte mit meinem Lamm.',
          // 用途：米绒黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Schau mal, meine Herde ist schon viel größer als deine!',
          // 用途：米绒黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Es werden immer weniger … Lämmchen, hilf mir denken!',
          // 用途：米绒黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Jaaa, gewonnen! Komm, Lämmchen, raus auf die Wiese!',
        },
        male: {
          // 用途：塔珀黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Setz dich – das Vieh ist satt, wir haben alle Zeit.',
          // 用途：塔珀黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Schönes Eckchen an der Wand – da ruht mein Stein gut.',
          // 用途：塔珀黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Oho, die ganze Reihe trottet brav in meinen Stall.',
          // 用途：塔珀黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Nanu, die ganze Herde weg? Ich hol sie in Ruhe zurück.',
          // 用途：塔珀黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Feld frei? Auch gut, verschnauf ich kurz.',
          // 用途：塔珀黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Beim Durchzählen hab ich wohl ein paar mehr. Fein.',
          // 用途：塔珀黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ich lieg etwas zurück. Macht nichts, manche gehen ruhig.',
          // 用途：塔珀黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, ich hab gewonnen? Komm, es gibt warme Milch!',
        },
      },
      field: {
        female: {
          // 用途：莉芙黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Schau, ein grünes Brett wie frische Saat. Legen wir los.',
          // 用途：莉芙黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'In der Ecke ist es sicher – hier schlägt mein Stein Wurzeln.',
          // 用途：莉芙黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Wie schön, mit einem Zug wechselt die ganze Furche!',
          // 用途：莉芙黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Mein frisch bestelltes Beet hast du glatt umgedreht …',
          // 用途：莉芙黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Im Moment habe ich keinen Zug. Ich warte geduldig.',
          // 用途：莉芙黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Meine Steine wachsen langsam – schon mehr als deine.',
          // 用途：莉芙黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bei mir sieht es dünn aus – ich muss nachpflanzen.',
          // 用途：莉芙黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen! Feld für Feld bringt am Ende eine gute Ernte.',
        },
        male: {
          // 用途：芮可黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kostet kein Korn und kein Öl – gute Sache, legen wir los.',
          // 用途：芮可黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Diese Ecke ist bestes Land – die geb ich nicht mehr her.',
          // 用途：芮可黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Ein Stein rein, so viele raus – ein prima Geschäft!',
          // 用途：芮可黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Tss, so viele auf einen Schlag weg! Das schmerzt!',
          // 用途：芮可黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Zug frei – eine ganze Runde umsonst, schade.',
          // 用途：芮可黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich liege vorn, aber jetzt bloß nichts verschenken.',
          // 用途：芮可黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ordentlich Verlust – ich hole jeden Stein zurück.',
          // 用途：芮可黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen, kein einziger Stein vergeudet. Starke Partie.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '…Das Brett ist schön still. Fangen wir an.',
          // 用途：诺珥黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: '…Die Ecke hält am festesten. Sie gehört mir.',
          // 用途：诺珥黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: '…So viele gewendet. Ich hab zweimal gezählt.',
          // 用途：诺珥黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: '…Ein ganzer Stollen weg. Du spielst gut.',
          // 用途：诺珥黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: '…Kein Weg mehr vor mir. Zieh du weiter.',
          // 用途：诺珥黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: '…Ich habe etwas mehr. Noch bleibe ich wachsam.',
          // 用途：诺珥黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: '…Ich liege hinten. Ich suche einen Ausweg.',
          // 用途：诺珥黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '…Ich habe gewonnen. Spiel bald wieder mit mir.',
        },
        male: {
          // 用途：赛穆黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Erst die Umgebung prüfen, dann setzen. Auch am Brett.',
          // 用途：赛穆黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Eckstütze gesetzt. Damit steht das Fundament sicher.',
          // 用途：赛穆黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Die Linie ist durch. Die ganze Reihe geht an mich.',
          // 用途：赛穆黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Dieser Abschnitt war zu schwach gesichert. Gute Arbeit.',
          // 用途：赛穆黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein sicheres Feld vor mir. Ich warte ab.',
          // 用途：赛穆黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Vorerst vorn. Genau jetzt darf man nicht nachlassen.',
          // 用途：赛穆黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ungünstige Lage. Erst sichere ich den Rand ab.',
          // 用途：赛穆黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mein Sieg. Mutig gespielt – achte bald auf die Ecken.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Reversi? Auf geht’s – heute dreh ich dir alles um!',
          // 用途：缇澜黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Geschnappt! Die Ecke behalt ich bis zum Schluss!',
          // 用途：缇澜黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Haha, ein ganzer Fang auf einmal! Wie viele hast du noch?',
          // 用途：缇澜黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Oha, der saß! Jetzt leg ich erst richtig los!',
          // 用途：缇澜黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Was, kein Feld frei?! Ich bin doch grad warm geworden!',
          // 用途：缇澜黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich führe! Gib Gas, sonst zieh ich dir davon!',
          // 用途：缇澜黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Rückstand? Aufholjagden sind genau mein Ding!',
          // 用途：缇澜黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen, herrlich! Lust auf eine Revanche?',
        },
        male: {
          // 用途：泊恩黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Meine Steine werden leicht seekrank – dreh sie sanft!',
          // 用途：泊恩黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Anker geworfen! In der Ecke wackelt nichts mehr.',
          // 用途：泊恩黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Eine ordentliche Welle – die ganze Reihe an Bord!',
          // 用途：泊恩黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hoppla, meine ganze Crew läuft glatt zu dir über!',
          // 用途：泊恩黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Steg frei – da treib ich halt eine Runde weiter.',
          // 用途：泊恩黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Bei mir ist das Deck voll – bei dir recht luftig, hm?',
          // 用途：泊恩黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Macht nichts – beim Angeln warte ich auch den Tag lang.',
          // 用途：泊恩黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, mein Sieg! Ehrlich gesagt war’s ganz schön knapp.',
        },
      },
      processing: {
        female: {
          // 用途：芮塔黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sauberes Raster, Maße stimmen – legen wir los!',
          // 用途：芮塔黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Die Ecke schneid ich mir zuerst ab – wer zuerst kommt!',
          // 用途：芮塔黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Zack, eine ganze Reihe auf einmal – genau mein Tempo!',
          // 用途：芮塔黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Tss, meine sauber sortierte Reihe komplett umgedreht!',
          // 用途：芮塔黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Zug für mich? Na mach flott, ich warte!',
          // 用途：芮塔黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich liege klar vorn – mein Tempo stimmt heute!',
          // 用途：芮塔黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Im Rückstand? Klar, der Rand fehlt – gleich behoben!',
          // 用途：芮塔黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen! Mutig gespielt, nur einen Schritt zu kurz!',
        },
        male: {
          // 用途：柯斐黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Gehen wir Schritt für Schritt vor – schau ruhig genau.',
          // 用途：柯斐黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Erst die Ecke gut verankern, dann hält das ganze Stück.',
          // 用途：柯斐黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Beide Enden verbunden – und die Mitte fügt sich ein.',
          // 用途：柯斐黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Sauber zerlegt. Da baue ich mein Muster neu auf.',
          // 用途：柯斐黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Gerade kein Ansatzpunkt für mich. Ich schau dir zu.',
          // 用途：柯斐黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ein paar Steine vorn – die Vorarbeit zahlt sich aus.',
          // 用途：柯斐黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Nur nicht hetzen, sage ich mir selbst. Ich hole auf.',
          // 用途：柯斐黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sauber fertiggestellt – mein Sieg. Starke Züge von dir.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hände gewaschen? Gut, nimm Platz und beginnen wir.',
          // 用途：塞菈黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Die Ecke ist aufgeräumt und gehört nun mir.',
          // 用途：塞菈黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Endlich eine einheitliche Farbe – viel angenehmer.',
          // 用途：塞菈黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Kaum hatte ich die Fläche geordnet … wie lästig.',
          // 用途：塞菈黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein passendes Feld frei. Ich warte ab.',
          // 用途：塞菈黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Meine Steine dominieren – das Brett wirkt viel ruhiger.',
          // 用途：塞菈黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Etwas unordentlich. Ich räume vom Rand her auf.',
          // 用途：塞菈黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen. Du spielst ordentlich und setzt sauber.',
        },
        male: {
          // 用途：诺铎黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sieht leicht aus, aber das Endspiel zählt – pass auf!',
          // 用途：诺铎黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Hmph, Kenner wissen genau, was diese Ecke wert ist.',
          // 用途：诺铎黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Ein Schlag, die ganze Fläche gewendet – echte Arbeit!',
          // 用途：诺铎黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hmph, der Zug hat Feuer. Jetzt halte ich nicht zurück!',
          // 用途：诺铎黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Zug? Guter Stahl wartet auf Glut – ich warte mit.',
          // 用途：诺铎黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich liege vorn, doch abgerechnet wird erst am Schluss.',
          // 用途：诺铎黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ein paar Steine zurück? Erst unter Druck zeigt sich Kraft.',
          // 用途：诺铎黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, mein Sieg! Wenn du den Griff lernen willst, frag!',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Klick— 64 Felder. Mal sehen, wie viele du schaffst!',
          // 用途：薇珀黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ecke eingebucht und versiegelt – die rührt keiner an!',
          // 用途：薇珀黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Klick-klick— mein Zähler kommt ja kaum hinterher!',
          // 用途：薇珀黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Autsch, du räumst mir glatt ein halbes Regal leer!',
          // 用途：薇珀黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein freier Platz? Sowas hab ich im Lager selten!',
          // 用途：薇珀黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Laut Bestand führ ich – willst du die Differenz hören?',
          // 用途：薇珀黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ein kleines Minus. Keine Sorge, das buch ich wieder rein.',
          // 用途：薇珀黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Inventur fertig, Sieg für mich! Geht auf dein Konto.',
        },
        male: {
          // 用途：米昂黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ähm… ich spiele etwas langsam, entschuldige bitte.',
          // 用途：米昂黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ecken kenne ich gut – da steht der Stein schön stabil.',
          // 用途：米昂黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Oh, so viele auf einmal – ich komm kaum mit Zählen nach.',
          // 用途：米昂黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Die Reihe lag gerade so schön … schon gut, kein Problem.',
          // 用途：米昂黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Tut mir leid, ich glaube, ich kann nirgends setzen.',
          // 用途：米昂黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ähm, habe ich wirklich mehr? Oder hab ich mich verzählt?',
          // 用途：米昂黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Mir fehlen viele Steine … ich hole sie langsam zurück.',
          // 用途：米昂黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Dreimal nachgezählt – ich habe wirklich gewonnen!',
        },
      },
      research: {
        female: {
          // 用途：芙缇黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ein Stein dreht eine ganze Kette um – testen wir’s!',
          // 用途：芙缇黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ecke gesichert! Warum ist die stabil? Ab ins Notizbuch!',
          // 用途：芙缇黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Whoa, Kettenreaktion! Schau, wie alle die Farbe wechseln!',
          // 用途：芙缇黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ui, wie bist du auf das Feld gekommen? Zeig’s mir!',
          // 用途：芙缇黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Nanu, kein einziges Feld frei? Ein seltener Fall!',
          // 用途：芙缇黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Meine Steine nehmen zu – meine These scheint zu stimmen!',
          // 用途：芙缇黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Im Rückstand … wo lag wohl mein Denkfehler?',
          // 用途：芙缇黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen! Wart kurz, ich schreibe die Partie auf!',
        },
        male: {
          // 用途：伊珞黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hm, die Varianten hier reizen mich. Zeig dein Können.',
          // 用途：伊珞黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Diese Ecke bleibt unverändert – eine seltene Gewissheit.',
          // 用途：伊珞黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Beide Enden fixiert, da kippt das Ergebnis von selbst.',
          // 用途：伊珞黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Moment, den Zug hab ich übersehen. Was war dein Grund?',
          // 用途：伊珞黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Seltsam – das ganze Brett geprüft, kein legaler Zug.',
          // 用途：伊珞黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich führe, aber für ein Fazit ist es noch zu früh.',
          // 用途：伊珞黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Weniger Steine. Im Mittelspiel sagt das noch wenig.',
          // 用途：伊珞黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hm, meine Annahme stimmt. Noch eine Kontrollpartie?',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Brett auf, klare Verhältnisse – sichern wir die Plätze!',
          // 用途：赛琳黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Diese Ecke ist beste Lage – direkt von mir gemietet!',
          // 用途：赛琳黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Haha, so viel Ware auf einen Schlag – herrlich!',
          // 用途：赛琳黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Oho, da hast du mir aber kräftig die Preise gedrückt!',
          // 用途：赛琳黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Standplatz frei? Gut, ich schnauf kurz durch.',
          // 用途：赛琳黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ehrlich gesagt bin ich im Plus – leg mal nach!',
          // 用途：赛琳黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Kleiner Verlust schreckt mich nicht – ich kenn den Markt!',
          // 用途：赛琳黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, sauber gewonnen! Nächstes Mal bist du dran!',
        },
        male: {
          // 用途：洛缇黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Schwarz auf Weiß – ehrlicher als so mancher Handel.',
          // 用途：洛缇黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ohne Hast setz ich mich in diese Ecke und schau zu.',
          // 用途：洛缇黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Oho, großer Umsatz auf einmal – funktioniert auch hier.',
          // 用途：洛缇黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Starker Zug – da gerät sogar meine Waage ins Schwanken.',
          // 用途：洛缇黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Diesmal kein Geschäft für mich. Bitte nach dir.',
          // 用途：洛缇黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Unter uns, ein kleines Plus steht mir gut zu Gesicht.',
          // 用途：洛缇黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ein paar Steine im Minus – abgerechnet wird am Ende.',
          // 用途：洛缇黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ein kleiner Gewinn für mich. Der Tee geht auf mich.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hmph, endlich da! Ich hab das Brett nicht extra bereitgestellt!',
          // 用途：茜梨黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Die Ecke gehört mir – da kannst du noch so schauen!',
          // 用途：茜梨黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Das lag nur an deiner riesigen Lücke, nicht an mir!',
          // 用途：茜梨黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'He! Musst du gleich so viele umdrehen?! Lass mir welche!',
          // 用途：茜梨黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'I-ich hab halt kein Feld! Zieh einfach weiter!',
          // 用途：茜梨黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich führe. Tja, soll ich etwa auf dich warten?',
          // 用途：茜梨黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Pah, ich lass dich nur kurz einen Moment freuen!',
          // 用途：茜梨黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen! Aber … so schlecht hast du gar nicht gespielt.',
        },
        male: {
          // 用途：奥林黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Nimm gern diesen Stuhl. Lass dir bei jedem Zug Zeit.',
          // 用途：奥林黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Diese Ecke hüte ich gut – bis zum allerletzten Zug.',
          // 用途：奥林黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Die ganze Reihe ist bei mir. Ich passe gut auf sie auf.',
          // 用途：奥林黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Sehr durchdacht gespielt – ein wirklich schöner Zug.',
          // 用途：奥林黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ich habe diesmal kein Feld. Zieh ganz ohne Eile.',
          // 用途：奥林黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Etwas voraus, doch das Spiel ist noch lang.',
          // 用途：奥林黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ich liege hinten, doch ich spiele wie versprochen zu Ende.',
          // 用途：奥林黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mein Sieg. Danke, dass du bis zum letzten Feld dabei warst.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Das Feld von Licht und Schatten ruft! Nimm die Prüfung an!',
          // 用途：妮娅黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ein Sternensiegel prangt nun fest auf dieser Ecke!',
          // 用途：妮娅黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Umkehrzauber, erwache! …Whoa, wirklich so viele!',
          // 用途：妮娅黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Uäh! Du durchbrichst meine Barriere – ganz unmagisch!',
          // 用途：妮娅黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Mein Mana pausiert nur kurz … es gibt gar kein Problem!',
          // 用途：妮娅黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Siehst du? Das ganze Brett folgt meinem Sternenruf!',
          // 用途：妮娅黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Wahre Magierinnen erwachen erst in höchster Not!',
          // 用途：妮娅黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mein Bannkreis siegt! …Sag ruhig nochmal, dass ich gut war.',
        },
        male: {
          // 用途：赫曼黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Die runden Steine sind so süß – ich lege sie ganz sacht.',
          // 用途：赫曼黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ein gemütliches Eckchen, wie das Nest meines Hasen.',
          // 用途：赫曼黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Whoa, eine ganze Reihe dreht sich auf wie Blüten!',
          // 用途：赫曼黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ohje, mein hübsches Muster wurde ganz aufgelöst …',
          // 用途：赫曼黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Nirgends passt mein Stein hinein. Zieh ruhig weiter.',
          // 用途：赫曼黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich liege wohl vorn … psst, kleiner Hase, noch leise.',
          // 用途：赫曼黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bei mir fehlt etwas – ich flicke es in Ruhe wieder auf.',
          // 用途：赫曼黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Wirklich gewonnen? Komm, Hase, wir binden eine neue Schleife.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Klingeling— Eröffnung! Die Chefin zeigt dir, wie’s geht!',
          // 用途：蜜可黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Top-Lage gesichert! Die Chefin kauft diese Ecke!',
          // 用途：蜜可黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Komplettübernahme! Die ganze Reihe gehört der Chefin!',
          // 用途：蜜可黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Grrr, Kurssturz bei der Chefin! Das zahlst du zurück!',
          // 用途：蜜可黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Feld? Die Chefin hält nur kurz eine Sitzung ab!',
          // 用途：蜜可黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Die Chefin führt klar! Willst du nicht mein Team werden?',
          // 用途：蜜可黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Nur eine kleine Delle! Gleich schießt mein Kurs hoch!',
          // 用途：蜜可黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Die Chefin siegt! Nicht den Kopf tätscheln – Respekt!',
        },
        male: {
          // 用途：克洛黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '64 Felder, knappe Güter. Ich schätze erst deine Taktik ein.',
          // 用途：克洛黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Die Ecke: risikofreie Anlage. Direkt eingebucht.',
          // 用途：克洛黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Ein Stein bewegt die ganze Reihe – starke Rendite.',
          // 用途：克洛黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Verlust über dem Plan … dein Gegenzug war entschlossen.',
          // 用途：克洛黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein lohnendes Ziel in dieser Runde. Ich beobachte.',
          // 用途：克洛黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Buchgewinn für mich. Doch erst am Ende wird bilanziert.',
          // 用途：克洛黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Vorübergehend im Minus – noch im Rahmen, ich justiere nach.',
          // 用途：克洛黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Abschluss bestätigt, mein Sieg. Auch die Zeit stimmt.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Nur du und ich – spiel langsam, lauf nicht weg.',
          // 用途：罗莎黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Mein Eckplatz ist frei – magst du dicht neben mir sitzen?',
          // 用途：罗莎黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Schau, alle kommen gern zu mir. Und was ist mit dir?',
          // 用途：罗莎黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Du nimmst sie mit … egal, Hauptsache du bleibst.',
          // 用途：罗莎黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ich kann nicht ziehen – da schau ich dich eben an.',
          // 用途：罗莎黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich hab mehr als du. Bleib noch und hol mich ein.',
          // 用途：罗莎黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'So weit vor mir – willst du, dass ich dich nie vergesse?',
          // 用途：罗莎黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen! Bleib als Preis noch ein Weilchen bei mir.',
        },
        male: {
          // 用途：卢西黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Nimm Platz. Reversi kennt kein Glück – genau mein Spiel.',
          // 用途：卢西黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Pardon, diese Ecke hatte ich schon lang im Visier.',
          // 用途：卢西黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Wie praktisch – dein letzter Zug baut mir die Brücke.',
          // 用途：卢西黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Nicht übel. Diesen Zug habe ich tatsächlich übersehen.',
          // 用途：卢西黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Feld für mich. Keine Sorge, ich habe Geduld.',
          // 用途：卢西黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ein paar Steine vorn. Das Finale kommt erst noch.',
          // 用途：卢西黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Du führst. Genieß es – das hält nicht oft an.',
          // 用途：卢西黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Danke. Übrigens greifst du beim Grübeln stets ans Ohr.',
        },
      },
      house: {
        female: {
          // 用途：琪珂黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hehe, die Steine wechseln die Seite – ich auch! Pass auf!',
          // 用途：琪珂黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Die Ecke ist mein! Fest wie eine Wand – hab geklopft.',
          // 用途：琪珂黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Rums— alle übergelaufen! Deine Steine mögen mich!',
          // 用途：琪珂黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hey, ein Hinterhalt?! Das ist doch sonst mein Trick!',
          // 用途：琪珂黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Einlass?! Dabei hab ich einen ganzen Schlüsselbund!',
          // 用途：琪珂黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich hab mehr! Soll ich dich lassen? Haha, reingelegt!',
          // 用途：琪珂黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Denkst du, das war’s? Ich hab noch ein Ass im Ärmel!',
          // 用途：琪珂黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen! Über dein Gesicht lach ich noch den ganzen Tag!',
        },
        male: {
          // 用途：诺恩黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Nur Schwarz und Weiß. Selten mal ein ruhiges Design.',
          // 用途：诺恩黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ecke gesichert. Nur zwei Seiten decken – praktisch.',
          // 用途：诺恩黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Eine ganze Reihe gewendet. Anstrengend, aber es lohnt.',
          // 用途：诺恩黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Im Nu haben alle Steine die Seite gewechselt. Na gut.',
          // 用途：诺恩黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kein Zug frei. Ein volles Brett, und keins nimmt mich.',
          // 用途：诺恩黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Ich führe. Keine Garantie, dass es so bleibt.',
          // 用途：诺恩黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Im Rückstand. Immerhin liegen die Steine gerade.',
          // 用途：诺恩黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Gewonnen. Selten läuft heute mal etwas nach Plan.',
        },
      },
      robot: {
        female: {
          // 用途：穗序黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Einheit Suixu platziert. Reversi-Protokoll geladen.',
          // 用途：穗序黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Eckfeld gesichert. Steinzustand dauerhaft gesperrt.',
          // 用途：穗序黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Massenwendung ausgeführt. Eigene Steinzahl stark erhöht.',
          // 用途：穗序黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Warnung: Hoher Steinverlust. Bewertung wird neu berechnet.',
          // 用途：穗序黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Anzahl gültiger Felder: null. Runde automatisch übersprungen.',
          // 用途：穗序黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Aktuelle Steinzahl vorn. Siegprognose steigt weiter.',
          // 用途：穗序黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Aktuelle Steinzahl hinten. Aufholmodus aktiviert.',
          // 用途：穗序黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Partie beendet, Suixu siegt. Affektmodul: zufrieden.',
        },
        male: {
          // 用途：衡尺黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Einheit Hengchi online. 64 Felder kalibriert, bereit.',
          // 用途：衡尺黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Zielecke fixiert. Strukturstabilität auf Maximum.',
          // 用途：衡尺黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Reihenwendung abgeschlossen. Ertrag über Vorgabe.',
          // 用途：衡尺黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Großflächige Wendung erkannt. Abwehrwerte werden angepasst.',
          // 用途：衡尺黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Scan beendet, kein Zielpunkt. Hengchi eine Runde Standby.',
          // 用途：衡尺黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Steinvergleich: Hengchi vorn. Strategie wird gehalten.',
          // 用途：衡尺黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Steinvergleich: Hengchi hinten. Suche Überholpfad.',
          // 用途：衡尺黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Endzählung fertig, Hengchi siegt. Diagnose: …stolz.',
        },
      },
    },
  },
  oldMaid: {
    lobby: {
      // 用途：抽鬼牌开局配置神色线索分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      tellsLabel: 'Mimik-Hinweise',
      // 用途：抽鬼牌开局配置神色线索开启按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      tellsOn: 'Ein',
      // 用途：抽鬼牌开局配置神色线索关闭按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      tellsOff: 'Aus',
    },
    table: {
      // 用途：抽鬼牌牌桌按钮：打乱自己的手牌（宽 96px，15px 字）｜上限：全角 6／半角 11
      shuffle: 'Mischen',
      // 用途：抽鬼牌牌桌按钮：手牌整理好，请对方来抽（宽 96px，15px 字）｜上限：全角 6／半角 11
      offer: 'Anbieten',
      // 用途：抽鬼牌牌桌按钮：确认抽走选中的牌（宽 96px，15px 字）｜上限：全角 6／半角 11
      draw: 'Ziehen',
      // 用途：抽鬼牌牌桌按钮：玩家脱手后跳过剩余过程（宽 132px，15px 字）｜上限：全角 8／半角 16
      skipToResult: 'Zum Ergebnis',
      // 用途：抽鬼牌牌桌席位角落的剩余张数徽标，{n} 为张数（宽 56px，11px 字）｜上限：全角 5／半角 9
      cardsLeft: 'Karten {n}',
      // 用途：抽鬼牌牌桌席位的脱手名次标签，{n} 为 1–3（宽 80px，11px 字）｜上限：全角 7／半角 13
      outTag: '{n}. fertig',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：请对方来抽牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      offerSelf: 'Ich bin bereit – such dir eine aus.',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：配成一对打出（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      pairSelf: 'Ein Paar! Das lege ich gleich ab!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：抽到鬼牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      drawGhostSelf: 'Oh nein, ich hab die Geisterkarte …',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：鬼牌被对方抽走（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      ghostTakenSelf: 'Puh, ich bin die Geisterkarte los!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：手牌打完脱手（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      outSelf: 'Alle Karten weg – ich bin raus!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：只剩最后两人对决（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      finalDuelSelf: 'Nur noch wir zwei – ruhig bleiben!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：终局留下鬼牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      lastSelf: 'Tja, die Geisterkarte blieb bei mir.',
      // 用途：放弃抽鬼牌对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Aktuelle Partie Schwarzer Peter abbrechen und zum Spieleclub zurückkehren?',
      // 用途：抽鬼牌开局仪式横幅主标题（宽 280px，30px 字）｜上限：全角 9／半角 16
      matchStartBanner: 'Spielstart',
      // 用途：抽鬼牌开局仪式横幅副标题先手标注，{name} 为第一个抽牌的角色名或玩家称呼（宽 280px，13px 字）｜上限：全角 21／半角 39
      firstTurnTag: '{name} zieht zuerst',
    },
    rulesModal: {
      // 用途：抽鬼牌规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Schwarzer-Peter-Regeln',
      // 用途：抽鬼牌规则弹窗段落小标题：凑对出牌（宽 260px，15px 字）｜上限：全角 17／半角 31
      pairTitle: 'Paare ablegen',
      // 用途：抽鬼牌规则弹窗正文：凑对出牌说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      pairBody: 'Zwei gleiche Motive bilden ein Paar und kommen nach dem Austeilen sofort weg. Die Geisterkarte gibt es nur einmal.',
      // 用途：抽鬼牌规则弹窗段落小标题：轮流抽牌（宽 260px，15px 字）｜上限：全角 17／半角 31
      drawTitle: 'Reihum ziehen',
      // 用途：抽鬼牌规则弹窗正文：轮流抽牌说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      drawBody: 'Bist du dran, ziehe eine Karte von der nächsten Person mit Handkarten. Bildet sie ein Paar, wird es abgelegt.',
      // 用途：抽鬼牌规则弹窗段落小标题：抬牌与神色（宽 260px，15px 字）｜上限：全角 17／半角 31
      bluffTitle: 'Anheben & Mimik',
      // 用途：抽鬼牌规则弹窗正文：抬牌与神色说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      bluffBody: 'Vor dem Ziehen kannst du eine Karte als Lockkarte anheben. Tippe beim Ziehen erst – die Mimik verrät etwas oder täuscht.',
      // 用途：抽鬼牌规则弹窗段落小标题：脱手与末位（宽 260px，15px 字）｜上限：全角 17／半角 31
      finishTitle: 'Fertig & Letzter',
      // 用途：抽鬼牌规则弹窗正文：脱手与末位说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      finishBody: 'Wer alle Karten ablegt, ist fertig – je früher, desto besser der Platz. Wer die Geisterkarte behält, wird Letzter.',
    },
    result: {
      // 用途：抽鬼牌终局排行各席位的脱手顺序，{n} 为 1–3（宽 96px，13px 字）｜上限：全角 7／半角 13
      outOrder: '{n}. fertig',
      // 用途：抽鬼牌终局排行末位的补充信息（宽 96px，13px 字）｜上限：全角 7／半角 13
      ghostLeft: 'Geist übrig',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Alle Karten verteilt! Erst die Paare raus, dann los!',
          // 用途：露斐抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Passt genau als Paar – meine Hand wird schon luftiger!',
          // 用途：露斐抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hoppla … alles gut, ich ordne nur kurz neu.',
          // 用途：露斐抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Puh, da fällt mir echt ein Stein vom Herzen!',
          // 用途：露斐抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Schön aufgefächert – such dir ganz in Ruhe eine aus.',
          // 用途：露斐抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Jetzt zieh ich – fächer auf, wenn’s passt!',
          // 用途：露斐抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten aufgeräumt – mein Platz sieht blitzsauber aus!',
          // 用途：露斐抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei! Lass dich bloß nicht hetzen.',
          // 用途：露斐抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte blieb bei mir – wohl falsch geplant.',
        },
        male: {
          // 用途：维诺抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartenzahl stimmt exakt. Ziehen wir schön der Reihe nach.',
          // 用途：维诺抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Zwei identische Motive. Regelgerecht abgelegt.',
          // 用途：维诺抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hm … das weicht etwas von meinem Plan ab.',
          // 用途：维诺抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Sehr gut, meine Hand hat endlich wieder Ordnung.',
          // 用途：维诺抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Gleichmäßig gefächert. Bitte wähle eine Karte.',
          // 用途：维诺抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Jetzt ziehe ich. Ordne deine Karten bitte.',
          // 用途：维诺抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Handkarten abgelegt – nicht eine übrig. Perfekt.',
          // 用途：维诺抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir beide. Jetzt zählt jeder Zug doppelt.',
          // 用途：维诺抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte ist bei mir. Ich prüfe, wo mein Fehler lag.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Warmer Tee steht bereit. Beginnen wir die Kartenrunde.',
          // 用途：瑟菈抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ein hübsches Paar – wie schön, wenn zwei zusammenfinden.',
          // 用途：瑟菈抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ach je … verzeih, spiel einfach weiter.',
          // 用途：瑟菈抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Puh, jetzt kann ich meinen Tee wieder genießen.',
          // 用途：瑟菈抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bedien dich ruhig, ich lasse dir alle Zeit.',
          // 用途：瑟菈抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran – ordne ganz in Ruhe zuerst.',
          // 用途：瑟菈抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten weg – genau Zeit für eine frische Kanne Tee.',
          // 用途：瑟菈抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – höflich, doch ich schenke nichts!',
          // 用途：瑟菈抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Den Geist als Gast darf heute Abend wohl ich bewirten.',
        },
        male: {
          // 用途：斐洛抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Alle da? Los geht’s – und keiner schielt in meine Karten!',
          // 用途：斐洛抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Volltreffer! Die Karte und ich, das passt einfach!',
          // 用途：斐洛抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tss … nichts weiter, hab nur einen Frosch im Hals.',
          // 用途：斐洛抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, die Luft hier drin ist plötzlich herrlich frisch!',
          // 用途：斐洛抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Greif zu! Vertrau mir, dein erster Gedanke stimmt!',
          // 用途：斐洛抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Oh, ich bin dran! Hast du schon ’ne Falle?',
          // 用途：斐洛抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alles raus! Sag ehrlich, war das nicht stark gespielt?',
          // 用途：斐洛抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – ich krieg bestimmt kein Lampenfieber!',
          // 用途：斐洛抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte für mich? Na gut, der Spaß geht auf mich!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kühe und Schweinchen auf den Karten! Die paare ich alle!',
          // 用途：米绒抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ein Paar! Die beiden dürfen zusammen zurück in den Stall!',
          // 用途：米绒抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Uäh … Lämmchen, schau bloß nicht in meine Karten!',
          // 用途：米绒抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Juhu! Ich hab vor Spannung mein Lamm ganz fest gedrückt!',
          // 用途：米绒抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh schon – nicht mir oder dem Lamm ins Gesicht schauen!',
          // 用途：米绒抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich zieh! Versteck sie – mein Lamm guckt!',
          // 用途：米绒抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten heil daheim! Lämmchen, sind wir nicht toll?',
          // 用途：米绒抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir beide – mein Herz klopft ganz wild!',
          // 用途：米绒抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Uäh, die Geisterkarte klebt an mir! Lamm, bleib heut bei mir!',
        },
        male: {
          // 用途：塔珀抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Immer gemütlich – plaudern wir ein bisschen beim Ziehen.',
          // 用途：塔珀抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Wieder ein Paar – wie zwei Kühe, die heim in den Stall gehn.',
          // 用途：塔珀抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hm … nichts weiter, ich setz mich nur bequemer hin.',
          // 用途：塔珀抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Puh, jetzt lehn ich mich wieder ganz entspannt zurück.',
          // 用途：塔珀抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Such dir eine aus, ich hab’s nicht eilig.',
          // 用途：塔珀抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Jetzt zieh ich – lass dir ruhig Zeit.',
          // 用途：塔珀抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Beide Hände leer – ach, ist das schön leicht.',
          // 用途：塔珀抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – keine Hektik, ich hab Geduld.',
          // 用途：塔珀抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte will bei mir bleiben? Gut, ich fütter sie durch.',
        },
      },
      field: {
        female: {
          // 用途：莉芙抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Die Ähren und Tomaten auf den Karten sind so hübsch!',
          // 用途：莉芙抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Schau, zwei gleiche nebeneinander – wie schön.',
          // 用途：莉芙抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Oh … ich sortiere nur kurz meine Hand, mach weiter.',
          // 用途：莉芙抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Wie erleichternd – ganz wie ein warmer Sommerregen.',
          // 用途：莉芙抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Wähl in Ruhe und zieh ganz behutsam eine heraus.',
          // 用途：莉芙抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran – ordne in Ruhe, sag Bescheid.',
          // 用途：莉芙抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alles geerntet – kein einziges Blatt mehr auf der Hand.',
          // 用途：莉芙抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – auf einmal bin ich ganz ruhig.',
          // 用途：莉芙抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte blieb bei mir. Eigentlich ist sie ganz niedlich.',
        },
        male: {
          // 用途：芮可抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Vorsichtig ziehen – Knicke in den Ecken wären schade.',
          // 用途：芮可抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Wieder ein Paar! Nur zu zweit lohnt sich’s richtig.',
          // 用途：芮可抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ach, so ein Pech – was für eine Verschwendung.',
          // 用途：芮可抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Sauber! Endlich kein überflüssiger Ballast mehr.',
          // 用途：芮可抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh zu, aber überleg gut – zurücklegen gilt nicht.',
          // 用途：芮可抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran – halt sie gut, knick nichts!',
          // 用途：芮可抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Jede Karte sinnvoll verwertet, nichts verschwendet!',
          // 用途：芮可抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – ein Fehlgriff kostet jetzt teuer.',
          // 用途：芮可抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Keiner wollte die Geisterkarte, also heb ich sie eben auf.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '…Ich halte meine Karten fest. Fang an.',
          // 用途：诺珥抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: '…Die zwei sind gleich. Ich lege sie ab.',
          // 用途：诺珥抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Hm. Alles in Ordnung.',
          // 用途：诺珥抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: '…Puh. Frische Luft wie am Stolleneingang.',
          // 用途：诺珥抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: '…Zieh ruhig. Ich sage kein Wort.',
          // 用途：诺珥抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: '…Jetzt ziehe ich. Sag kurz Bescheid.',
          // 用途：诺珥抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: '…Alle Karten weg. Die Hände sind leicht.',
          // 用途：诺珥抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: '…Nur noch wir zwei. Ganz still hier.',
          // 用途：诺珥抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: '…Die Geisterkarte ist bei mir. Vielleicht fürchtet sie Dunkelheit.',
        },
        male: {
          // 用途：赛穆抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Karten verdeckt halten, nichts zeigen. Beginnen wir.',
          // 用途：赛穆抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Zwei gleiche Motive geprüft und abgelegt.',
          // 用途：赛穆抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hm … ich muss meine Hand kurz neu sichten.',
          // 用途：赛穆抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Gut. Das Risiko auf meiner Seite ist beseitigt.',
          // 用途：赛穆抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh zu. Meine Miene verrät dir ohnehin nichts.',
          // 用途：赛穆抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran. Gib Bescheid, sobald bereit.',
          // 用途：赛穆抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten sauber abgeräumt. Feierabend für mich.',
          // 用途：赛穆抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei. Wer nervös wird, verliert.',
          // 用途：赛穆抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte blieb bei mir. Meine Fehleinschätzung.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Wer wird zuerst alles los? Wer verliert, schleppt Kisten!',
          // 用途：缇澜抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Paar weg, zack! Meine Hand schrumpft im Eiltempo!',
          // 用途：缇澜抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Argh, Mist! Was schaust du so – weiter geht’s!',
          // 用途：缇澜抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, fühl ich mich federleicht! Jetzt geb ich Gas!',
          // 用途：缇澜抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Nicht zögern, greif mutig zu! Ich hab keine Angst!',
          // 用途：缇澜抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'He, ich bin dran! Zeig her deine Karten!',
          // 用途：缇澜抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alles leer! So schnell im Hafen – mich holt keiner ein!',
          // 用途：缇澜抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei? Perfekt, ich liebe Duelle!',
          // 用途：缇澜抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Mist, die Geisterkarte bei mir?! Revanche, sofort!',
        },
        male: {
          // 用途：泊恩抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mir sieht man alles an – heute hast du leichtes Spiel!',
          // 用途：泊恩抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Oho, wieder ein Paar an der Angel! Läuft heute!',
          // 用途：泊恩抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Auweia … nichts, mir hat’s nur im Kreuz gezwickt.',
          // 用途：泊恩抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Aha, der Nebel lichtet sich – endlich wieder klare Sicht!',
          // 用途：泊恩抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bedien dich, alle Karten sind fangfrisch!',
          // 用途：泊恩抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Oho, ich angel mir eine – halt sie bereit!',
          // 用途：泊恩抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mein Netz ist leer, alles weg – ich geh in die Sonne!',
          // 用途：泊恩抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei im Boot – wer wackelt, geht baden!',
          // 用途：泊恩抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Na gut, die Geisterkarte kriegt eben eine Koje bei mir.',
        },
      },
      processing: {
        female: {
          // 用途：芮塔抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Karten sind da! Paare raus und nicht getrödelt!',
          // 用途：芮塔抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Passen haargenau zusammen – und ab auf den Tisch!',
          // 用途：芮塔抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tss! …Was schaust du? Weiter, weiter!',
          // 用途：芮塔抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'So, Verschnitt weg – jetzt liegt mir die Hand wieder!',
          // 用途：芮塔抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Nun zieh schon – von hinten sehen alle gleich aus!',
          // 用途：芮塔抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran! Flott sortieren und zeigen!',
          // 用途：芮塔抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Fertig! Alle Karten weg – schneller als jede Schicht!',
          // 用途：芮塔抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – keine Spielchen, flott jetzt!',
          // 用途：芮塔抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte bei mir? Gut, akzeptiert – nächste Runde!',
        },
        male: {
          // 用途：柯斐抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Erst sortieren wir die Karten ordentlich, dann geht’s los.',
          // 用途：柯斐抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Die zwei passen perfekt – wie Zapfen in Nut.',
          // 用途：柯斐抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hm … kein Problem, ich überlege mir was.',
          // 用途：柯斐抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Fein, die raue Kante in meiner Hand ist geglättet.',
          // 用途：柯斐抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Wähl ganz in Ruhe aus und zieh, wenn du sicher bist.',
          // 用途：柯斐抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran – richte sie erst schön aus.',
          // 用途：柯斐抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Meine Arbeit ist erledigt – was für ein gutes Gefühl.',
          // 用途：柯斐抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei. Beim Feinschliff zählt Sorgfalt.',
          // 用途：柯斐抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte blieb mir. Reststücke heb ich ohnehin auf.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Jede Karte einzeln abgewischt – bitte nicht beschmutzen.',
          // 用途：塞菈抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Zwei gleiche Karten ordentlich vereint – sehr erfreulich.',
          // 用途：塞菈抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Wie lästig. Ich meine den Staub auf dem Tisch.',
          // 用途：塞菈抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Puh, endlich ist meine Hand wieder makellos.',
          // 用途：塞菈抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh eine Karte, aber streif die anderen nicht.',
          // 用途：塞菈抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich ziehe jetzt. Richte sie sauber aus.',
          // 用途：塞菈抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kein Blatt mehr übrig – blitzblank und erledigt.',
          // 用途：塞菈抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – auf dem Tisch herrscht endlich Ruhe.',
          // 用途：塞菈抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte blieb bei mir … ich wasch mir die Hände.',
        },
        male: {
          // 用途：诺铎抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hier zählt ein gutes Auge – meins ist am Feuer geschult!',
          // 用途：诺铎抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Gleiche Qualität, sauberes Paar – raus damit!',
          // 用途：诺铎抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hmph … sowas bringt mich nicht aus der Ruhe.',
          // 用途：诺铎抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, Schlacke raus – jetzt läuft’s wieder rund!',
          // 用途：诺铎抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh nur! Wenn du mein Gesicht lesen kannst, Respekt.',
          // 用途：诺铎抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran! Bluff ruhig – ich halt stand!',
          // 用途：诺铎抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten raus – nicht ein Reststück übrig!',
          // 用途：诺铎抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – zeig, was du draufhast!',
          // 用途：诺铎抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte bei mir. Hmph, da üb ich noch nach.',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bestand geprüft, nur eine Geisterkarte – wem bleibt sie?',
          // 用途：薇珀抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Klick— als Paar ausgebucht, Bestand sinkt!',
          // 用途：薇珀抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tss, dieser Posten … egal, ich merk’s mir.',
          // 用途：薇珀抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ha, Ladenhüter geräumt – endlich Platz im Regal!',
          // 用途：薇珀抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh schon, ohne Umwege – welche willst du?',
          // 用途：薇珀抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran – welche schiebst du vor?',
          // 用途：薇珀抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Klick— Bestand auf null, pünktlich Feierabend!',
          // 用途：薇珀抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – wo die Geisterkarte steckt, ist klar.',
          // 用途：薇珀抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Geisterkarte auf Lager … gut, den Ausfall buch ich ab.',
        },
        male: {
          // 用途：米昂抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ähm… ich kann meine Miene schlecht verbergen, schau weg.',
          // 用途：米昂抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Die beiden gehören zusammen – ich lege sie ordentlich ab.',
          // 用途：米昂抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Oh … ähm, bei mir ist wirklich alles gut.',
          // 用途：米昂抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Puh … eben hab ich kaum zu atmen gewagt.',
          // 用途：米昂抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh ruhig, wenn du bereit bist – ich halte ganz still.',
          // 用途：米昂抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ähm … ich zieh gleich. Sag, wenn’s passt.',
          // 用途：米昂抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten auf ihrem Platz – nicht eine übersehen!',
          // 用途：米昂抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir beide … meine Hände zittern etwas.',
          // 用途：米昂抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Entschuldige, die Geisterkarte ist bei mir … ich verwahr sie gut.',
        },
      },
      research: {
        female: {
          // 用途：芙缇抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Wo landet wohl die Geisterkarte? Ich bin so gespannt!',
          // 用途：芙缇抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Paar gefunden! Schau, die sind komplett identisch!',
          // 用途：芙缇抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ui! …Ach nein, ich hab nur an was anderes gedacht!',
          // 用途：芙缇抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Whoa, mein Puls geht sofort wieder runter!',
          // 用途：芙缇抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh schnell! Ich will sehen, welche du auswählst!',
          // 用途：芙缇抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ui, ich bin dran! Hebst du eine als Köder?',
          // 用途：芙缇抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten weg! Jeden Zug schreib ich ins Notizbuch!',
          // 用途：芙缇抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei! Wie geht der Versuch wohl aus?',
          // 用途：芙缇抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte bei mir?! Dabei hab ich so aufgepasst!',
        },
        male: {
          // 用途：伊珞抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Eine Geisterkarte, sonst Paare. Klare Bedingungen, los.',
          // 用途：伊珞抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Motive identisch – dieses Paar archiviere ich.',
          // 用途：伊珞抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Seltsam. Ach, nichts, ich war in Gedanken.',
          // 用途：伊珞抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hm, mein drängendstes Problem hat sich gerade gelöst.',
          // 用途：伊珞抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bitte zieh. Mich interessiert, wonach du entscheidest.',
          // 用途：伊珞抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich ziehe jetzt. Ordne sie – ich beobachte.',
          // 用途：伊珞抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Hand geleert – damit gilt die Aufgabe als gelöst.',
          // 用途：伊珞抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – wo der Geist ist, ist nun kein Rätsel.',
          // 用途：伊珞抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte blieb bei mir. Wohl zu viel gerechnet.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Fälschungen erkenn ich sofort – mal sehn, wer blufft!',
          // 用途：赛琳抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ein schönes Paar – gutes Omen! Raus damit!',
          // 用途：赛琳抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Oha … tja, man kann nicht bei jedem Deal gewinnen.',
          // 用途：赛琳抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Herrlich! Mein schwerster Ballast ist endlich weg!',
          // 用途：赛琳抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Hey, nur beste Ware hier – nimm dir, was gefällt!',
          // 用途：赛琳抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hey, ich such aus! Zeig mal deine Ware!',
          // 用途：赛琳抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Ausverkauft, Feierabend! Was für ein glattes Geschäft!',
          // 用途：赛琳抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – jetzt alle Tricks auf den Tisch!',
          // 用途：赛琳抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Geisterkarte behalten? Tja, da hab ich mich verschätzt!',
        },
        male: {
          // 用途：洛缇抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Wer die Geisterkarte hat, wiegt selbst meine Waage nicht ab.',
          // 用途：洛缇抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Das Gewicht stimmt genau – ich liefere das Paar ab.',
          // 用途：洛缇抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hm … die Frachtkosten für diese Tour fallen hoch aus.',
          // 用途：洛缇抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Unter uns, ich habe eben ziemlich lang die Luft angehalten.',
          // 用途：洛缇抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Schau in Ruhe – alles liegt aus, aber kein Feilschen.',
          // 用途：洛缇抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Jetzt schau ich bei dir – leg in Ruhe aus.',
          // 用途：洛缇抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alles verkauft, keine Karte mehr. Zeit für einen Tee.',
          // 用途：洛缇抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – spielen wir offen … lieber nicht.',
          // 用途：洛缇抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Keiner will die Geisterkarte, also reist sie eben mit mir.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ich füll nur den Platz auf – nicht, weil ich mit dir spielen will!',
          // 用途：茜梨抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hmph, bloß ein Paar – was schaust du so?!',
          // 用途：茜梨抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'G-gar nichts ist passiert! Schau auf deine eigenen Karten!',
          // 用途：茜梨抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hmph, ich war überhaupt nicht nervös, kein bisschen!',
          // 用途：茜梨抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'He, zieh endlich und zitter nicht so mit der Hand!',
          // 用途：茜梨抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'He, ich bin dran! Halt sie endlich hin!',
          // 用途：茜梨抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alles weg! Na, ein Kinderspiel für mich!',
          // 用途：茜梨抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei? Ich schenk dir bestimmt nichts!',
          // 用途：茜梨抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Warum hab ich die Geisterkarte?! Wag es bloß nicht zu lachen!',
        },
        male: {
          // 用途：奥林抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Haben alle ihre Karten? Dann beginnen wir in Ruhe.',
          // 用途：奥林抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Diese zwei haben aufeinander gewartet. Wie schön.',
          // 用途：奥林抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hm … nichts weiter, mach ruhig weiter ohne zu warten.',
          // 用途：奥林抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Wie gut … endlich kann ich die Hand lockern.',
          // 用途：奥林抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Such ganz in Ruhe aus, ich halte sie dir gern hin.',
          // 用途：奥林抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Jetzt ziehe ich. Lass dir Zeit, ich warte.',
          // 用途：奥林抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten zuverlässig abgegeben, keine liegen geblieben.',
          // 用途：奥林抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei. Ganz ruhig, lass dir Zeit.',
          // 用途：奥林抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bleibt die Geisterkarte bei mir, trifft es keinen anderen.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Die verfluchte Geisterkarte lauert unter uns … Orakel, los!',
          // 用途：妮娅抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Zwillingspakt erfüllt! Kehrt heim in den Stapel!',
          // 用途：妮娅抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Uäh … meine Siegelhand zuckt nur kurz, alles gut!',
          // 用途：妮娅抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Der Bann ist gebrochen! Ähm … schönes Wetter heute!',
          // 用途：妮娅抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Komm, zieh eine Seite aus meinem Zauberbuch!',
          // 用途：妮娅抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Mein Orakel ruft – entfalte deine Karten!',
          // 用途：妮娅抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Sprüche gewirkt! Meine Hände sind endlich frei!',
          // 用途：妮娅抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Das Schicksal ließ nur uns zwei – das letzte Ritual!',
          // 用途：妮娅抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte erwählte mich … i-ich wein doch nicht!',
        },
        male: {
          // 用途：赫曼抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Die Karten sind so winzig – hoffentlich knick ich keine.',
          // 用途：赫曼抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ein Paar! Da möchte man glatt eine Schleife drum binden.',
          // 用途：赫曼抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ohje … kleiner Hase, wir haben keine Angst, nein.',
          // 用途：赫曼抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Puh, vor Schreck hätt ich fast meine Schleife gelöst.',
          // 用途：赫曼抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh ruhig, meine Hände sind ganz still – fällt nichts runter.',
          // 用途：赫曼抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran – ordne erst, ich zieh sacht.',
          // 用途：赫曼抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten gut untergebracht – ich freu mich für sie.',
          // 用途：赫曼抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – mein Hase traut sich kaum hinzusehen.',
          // 用途：赫曼抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Keiner wollte die Geisterkarte … komm, sie geht mit mir heim.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Die Chefin verkündet: Das große Karten-Turnier beginnt!',
          // 用途：蜜可抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Paar abgeschlossen! Der Umsatz der Chefin steigt!',
          // 用途：蜜可抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Uäh … die Chefin weint nicht, ich hab nur Staub im Auge!',
          // 用途：蜜可抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Klingeling! Die Laune der Chefin ist plötzlich fantastisch!',
          // 用途：蜜可抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh schon, die Chefin verrät dir garantiert kein Wort!',
          // 用途：蜜可抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Die Chefin zieht jetzt! Zeig deine Auswahl!',
          // 用途：蜜可抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alles ausverkauft! Die Chefin holt sich jetzt Bonbons!',
          // 用途：蜜可抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch zwei Firmen – diesen Abschluss holt die Chefin!',
          // 用途：蜜可抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Warum ich die Geisterkarte?! Das zählt nicht zur Bilanz!',
        },
        male: {
          // 用途：克洛抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Der einzige Verlustposten ist der Geist – ich meide ihn.',
          // 用途：克洛抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Übereinstimmung bestätigt – das Paar wird sofort verbucht.',
          // 用途：克洛抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ich putze kurz meine Brille … die Prognose steht noch.',
          // 用途：克洛抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Risikoposten bereinigt – meine Taschenuhr tickt gleich ruhiger.',
          // 用途：克洛抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Wähle aus. Meine Miene liefert dir allerdings keine Daten.',
          // 用途：克洛抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Nun ziehe ich. Bitte sortieren und bieten.',
          // 用途：克洛抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mein Bestand ist komplett bereinigt. Vorzeitiger Ausstieg.',
          // 用途：克洛抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch zwei Parteien, volle Transparenz. Zeigen wir’s.',
          // 用途：克洛抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte steht in meinem Buch … Verlust notiert.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rück ruhig näher – ich will deine Miene genau sehen.',
          // 用途：罗莎抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'So ein schönes Paar – genau wie wir zwei, oder?',
          // 用途：罗莎抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Oh … schau kurz weg, gerade seh ich nicht gut aus.',
          // 用途：罗莎抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Knapp vorbei – ich hätte fast mein Lächeln verloren.',
          // 用途：罗莎抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh ruhig. Welche du nimmst, merk ich mir ganz genau.',
          // 用途：罗莎抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran. Lass dir Zeit – ich seh zu.',
          // 用途：罗莎抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Keine Karten mehr – jetzt hab ich alle Zeit für dich.',
          // 用途：罗莎抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei. Zögern wir das Ende etwas hinaus?',
          // 用途：罗莎抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Der Geist bleibt bei mir – du bleibst doch auch, oder?',
        },
        male: {
          // 用途：卢西抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Schwarzer Peter – auf eure Mienen freu ich mich schon.',
          // 用途：卢西抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Welch Zufall – genau die Karte fehlte mir.',
          // 用途：卢西抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Oha … Pardon, hab ich gerade die Stirn gerunzelt?',
          // 用途：卢西抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Wunderbar – heute Nacht schlafe ich ganz entspannt.',
          // 用途：卢西抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bitte. Mein Lächeln kann Gutes bedeuten – oder nicht.',
          // 用途：卢西抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Pardon, ich ziehe. Versteck sie gut vorher.',
          // 用途：卢西抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten weg. Reines Glück – mach dir keine Gedanken.',
          // 用途：卢西抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei. Bitte – ich zähle schon dein Blinzeln.',
          // 用途：卢西抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte bei mir. Heute spielt jemand besser als ich.',
        },
      },
      house: {
        female: {
          // 用途：琪珂抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Verstecken kann ich prima! Rate, wer die Geisterkarte hat!',
          // 用途：琪珂抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ein Paar! Wie linker und rechter Hausschuh vereint!',
          // 用途：琪珂抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Upsi! …Reingelegt, oder vielleicht doch nicht?',
          // 用途：琪珂抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hehe, meine Laune ist plötzlich top – rate mal warum!',
          // 用途：琪珂抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh schon! Eine beißt – ich sag aber nicht, welche!',
          // 用途：琪珂抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hehe, ich zieh! Mich legst du nicht rein!',
          // 用途：琪珂抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Ich bin weg! Alle Karten fort – zu spät zum Fangen!',
          // 用途：琪珂抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei – mal sehn, wer wen erschreckt!',
          // 用途：琪珂抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte bei mir? Die versteckt sich glatt wie ich!',
        },
        male: {
          // 用途：诺恩抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Schwarzer Peter. Vorweg: Ich schaue immer so.',
          // 用途：诺恩抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ein Paar. Endlich passen mal zwei Dinge zusammen.',
          // 用途：诺恩抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Na gut. War ja klar, dass es nicht glatt läuft.',
          // 用途：诺恩抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Auf einmal wirkt das Licht im Zimmer gar nicht so übel.',
          // 用途：诺恩抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Zieh ruhig. Stier nicht auf meine Krawatte, die weiß nichts.',
          // 用途：诺恩抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ich bin dran. Misch halt kurz, ich schaue.',
          // 用途：诺恩抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Alle Karten raus. Ich sitz drüben – sprich mich nicht an.',
          // 用途：诺恩抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Nur noch wir zwei. Stimmung wie bei einer Hausabnahme nachts.',
          // 用途：诺恩抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Die Geisterkarte bei mir. Gut, ab heute zahlt sie Miete.',
        },
      },
      robot: {
        female: {
          // 用途：穗序抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Einheit Suixu platziert. Karten-Protokoll gestartet.',
          // 用途：穗序抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Motivabgleich positiv. Zwei Karten aus Warteschlange entfernt.',
          // 用途：穗序抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Warnung: Unbekannte Störung. Meldung bitte ignorieren.',
          // 用途：穗序抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Kerntemperatur normalisiert. Systemlast sinkt.',
          // 用途：穗序抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Handkarten gefächert. Bitte eine beliebige Karte ziehen.',
          // 用途：穗序抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Zug von Suixu. Hand ordnen und bestätigen.',
          // 用途：穗序抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartenzahl gleich null. Suixu-Auftrag: abgeschlossen.',
          // 用途：穗序抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Zwei Plätze verbleibend. Endduell-Modus geladen.',
          // 用途：穗序抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Geisterkarte verblieben. Affektmodul vermerkt: …bedauerlich.',
        },
        male: {
          // 用途：衡尺抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Einheit Hengchi online. Handkarten sortiert, ziehbereit.',
          // 用途：衡尺抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Zwei Karten baugleich. Als Paar abgelegt.',
          // 用途：衡尺抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Armbewegung um 0,3 Sekunden verzögert. Grund: vertraulich.',
          // 用途：衡尺抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Sonderlast aufgehoben. Alle Gelenke laufen wieder rund.',
          // 用途：衡尺抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Greifdruck reduziert. Entnahme einer Karte freigegeben.',
          // 用途：衡尺抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ziehphase aktiv. Hand ordnen und freigeben.',
          // 用途：衡尺抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Auslagerung aller Karten beendet. Hengchi im Standby.',
          // 用途：衡尺抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Gegnerzahl auf eins gesunken. Rechenleistung gebündelt.',
          // 用途：衡尺抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Letzter Platz: Hengchi. Geisterkarte als Bestand verbucht.',
        },
      },
    },
  },
};
