// 桌游社与飞行棋：桌游书架大厅、飞行棋开局配置、对局棋盘操作与状态提示、规则说明、终局排行，以及全员 30 位角色的 8 情境飞行棋台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；棋盘角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：桌游社大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Oyun Kulübü',
  // 用途：桌游社顶部左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Çiftliğe dön',
  // 用途：飞行棋顶部右侧规则说明按钮（宽 72px，14px 字）｜上限：全角 5／半角 9
  rules: 'Kurallar',
  games: {
    // 用途：桌游社大厅游戏列表区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    sectionTitle: 'Oyun Rafı',
    // 用途：桌游书架飞行棋卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    ludo: 'Uçak Ludo',
    // 用途：桌游书架飞行棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    ludoDesc: 'Klasik dört renk zar yarışı',
    // 用途：桌游书架占位卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    comingSoon: 'Çok Yakında',
    // 用途：桌游书架占位卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    comingSoonDesc: 'Yeni oyunlar hazırlanıyor',
    // 用途：桌游书架双六卡片与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    sugoroku: 'Sugoroku',
    // 用途：桌游书架双六卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    sugorokuDesc: 'Bol sürprizli çiftlik macerası',
    // 用途：桌游书架黑白棋卡片、选择框与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    reversi: 'Reversi',
    // 用途：桌游书架黑白棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    reversiDesc: 'Sıkıştırıp taşları çevir',
    // 用途：桌游书架抽鬼牌卡片、选择框与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    oldMaid: 'Joker Kaçtı',
    // 用途：桌游书架抽鬼牌卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    oldMaidDesc: 'Eşleştirip at, Joker kalmasın',
  },
  lobby: {
    // 用途：飞行棋开局配置对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Oyuncu Sayısı',
    // 用途：飞行棋开局配置四人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 Oyuncu',
    // 用途：飞行棋开局配置二人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode2p: '2 Oyuncu',
    // 用途：飞行棋开局配置起飞规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    takeoffLabel: 'Kalkış Kuralı',
    // 用途：飞行棋开局配置 5 或 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff56: '5 veya 6 ile',
    // 用途：飞行棋开局配置仅 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff6: 'Yalnızca 6 ile',
    // 用途：飞行棋开局配置 5/6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary56: '5/6 kalkış · 6 ek zar · Aynı renk atla · Kısa yol',
    // 用途：飞行棋开局配置仅 6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary6: 'Tek 6 kalkış · 6 ek zar · Aynı renk atla · Kısa yol',
    // 用途：飞行棋开局配置同桌伙伴区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Masa Arkadaşları',
    // 用途：飞行棋席位颜色标签：红方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRed: 'Kırmızı',
    // 用途：飞行棋席位颜色标签：黄方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatYellow: 'Sarı',
    // 用途：飞行棋席位颜色标签：蓝方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatBlue: 'Mavi',
    // 用途：飞行棋席位颜色标签：绿方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatGreen: 'Yeşil',
    // 用途：飞行棋开局配置伙伴卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 7
    changeOpponent: 'Değiştir',
    // 用途：飞行棋开局配置随机换一批伙伴按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Rastgele seç',
    // 用途：飞行棋开局配置底部主开始按钮（宽 260px，16px 字）｜上限：全角 16／半角 29
    startMatch: 'Oyuna Başla',
    // 用途：更换同桌伙伴弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    pickTitle: 'Masa Arkadaşı Seç',
    // 用途：选择伙伴列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'Masada',
    // 用途：棋盘席位与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Sen',
  },
  table: {
    // 用途：棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnRoll: 'Zar atma sırası sende',
    // 用途：棋盘操作区提示条：轮到玩家选择要移动的飞机（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnMove: 'Hangi uçağı oynatsam acaba?',
    // 用途：棋盘操作区提示条：对手回合，{name} 为角色名（宽 220px，13px 字）｜上限：全角 16／半角 30
    aiTurn: 'Sıra: {name}',
    // 用途：棋盘底部掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
    rollDice: 'Zar At',
    // 用途：棋盘骰子结果提示，{n} 为 1–6 点数（宽 160px，13px 字）｜上限：全角 12／半角 22
    rolled: '{n} geldi',
    // 用途：棋盘掷出 6 点获得连掷奖励提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    bonusRoll: '6 geldi, bir kez daha atıyorum!',
    // 用途：棋盘连续三次掷出 6 点本回合作废提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    tripleSix: 'Eyvah, üst üste üç 6! Turum yandı.',
    // 用途：棋盘无合法走步自动换手提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    noMove: 'Hamlem yok, sırayı devrediyorum.',
    // 用途：棋盘控制栏 1 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed1x: '1×',
    // 用途：棋盘控制栏 2 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed2x: '2×',
    // 用途：棋盘底栏玩家自动托管开关按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    autoPlay: 'Otomatik',
    // 用途：棋盘顶栏主动放弃当前对局按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    abandon: 'Çekil',
    // 用途：棋盘各席位角落已抵达终点架数徽标，{n} 为 0–4（宽 44px，11px 字）｜上限：全角 4／半角 7
    arrivedCount: '{n}/4',
    // 用途：放弃飞行棋对局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 14／半角 25
    quitConfirmTitle: 'Oyundan Çekil',
    // 用途：放弃飞行棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    quitConfirmBody: 'Mevcut Uçak Ludo oyunundan çıkıp Oyun Kulübü’ne dönülsün mü?',
    // 用途：放弃对局二次确认弹窗确认按钮（宽 106px，15px 字）｜上限：全角 7／半角 12
    quitConfirmOk: 'Çekil',
    // 用途：飞行棋开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
    matchStartBanner: 'Oyun Başlıyor',
    // 用途：飞行棋开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
    firstTurnTag: '{color} başlar',
  },
  rulesModal: {
    // 用途：飞行棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    title: 'Uçak Ludo Kuralları',
    // 用途：规则弹窗段落小标题：起飞与连掷（宽 260px，15px 字）｜上限：全角 17／半角 31
    takeoffTitle: 'Kalkış ve Ek Zar',
    // 用途：规则弹窗正文：起飞与连掷说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    takeoffBody: 'Seçime göre 5/6 veya yalnız 6 ile kalkış yapılır. 6 atan ek zar kazanır; üst üste üç 6 turu iptal eder.',
    // 用途：规则弹窗段落小标题：同色跳格与航线飞跃（宽 260px，15px 字）｜上限：全角 17／半角 31
    jumpTitle: 'Renk Atlaması ve Rota',
    // 用途：规则弹窗正文：同色跳格与航线飞跃说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    jumpBody: 'Aynı renk karede 4 kare ileri atlanır. Rota başlangıcında karşıya 12 kare uçulur ve yoldaki rakip uçaklar düşer.',
    // 用途：规则弹窗段落小标题：叠机与撞子（宽 260px，15px 字）｜上限：全角 17／半角 31
    bumpTitle: 'Üst Üste ve Çarpma',
    // 用途：规则弹窗正文：叠机与撞子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    bumpBody: 'Aynı renk uçaklar tek karede birleşir. Dış yolda rakip karesine inersen o karedeki tüm rakip uçaklar hangara döner.',
    // 用途：规则弹窗段落小标题：折返与获胜（宽 260px，15px 字）｜上限：全角 17／半角 31
    finishTitle: 'Geri Sekme ve Zafer',
    // 用途：规则弹窗正文：折返与获胜说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    finishBody: 'Bitişe tam sayıyla girilir; fazla adım geri seker. 4 uçağını da ilk ulaştıran şampiyon olur.',
  },
  result: {
    // 用途：飞行棋终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
    finalTitle: 'Final Sıralaması',
    // 用途：终局结算弹窗冠军徽章标签（宽 88px，12px 字）｜上限：全角 7／半角 13
    championTag: 'Şampiyon',
    // 用途：终局排行顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 7
    rankLabel: '{n}. Sıra',
    // 用途：终局排行各席位抵达架数显示，{n} 为 0–4（宽 96px，13px 字）｜上限：全角 7／半角 13
    arrivedUnit: 'Varış {n}/4',
    // 用途：终局弹窗底部再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Tekrar Oyna',
    // 用途：终局弹窗底部返回桌游社大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Lobiye Dön',
    // 用途：飞行棋冲线庆祝阶段棋盘上方横幅标题（横幅宽 280px，24px 字）｜上限：全角 11／半角 20
    victoryBanner: 'Şampiyon Belli!',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hazır mısın? Zar ve uçaklar tamam, başlayalım!',
        // 用途：露斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vay, altı geldi! Ek zarım var, iyi planlamalıyım.',
        // 用途：露斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım tam vaktinde kalktı, sırayla ilerleyeyim.',
        // 用途：露斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tam kendi rengime denk geldi, bayağı yol kısaldı!',
        // 用途：露斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Aman, tam önümde durmuşsun! Hangarda biraz dinlen.',
        // 用途：露斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Eyvah, tam yol almışken geri döndü! Planı yenileyeyim.',
        // 用途：露斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bu uçağım vaktinde vardı, gerisini de sıraya koyarım.',
        // 用途：露斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Dört uçağım da eksiksiz indi! Ne düzenli zafer!',
      },
      male: {
        // 用途：维诺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tahta ve uçaklar hizalandı. Sırayla zar atalım.',
        // 用途：维诺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı. Ek zar hakkı kazandım, planım ilerliyor.',
        // 用途：维诺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım kalkış yaptı, sonraki kareleri tek tek sayayım.',
        // 用途：维诺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tam kısa yol karesi, programın epey önüne geçtim.',
        // 用途：维诺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Karelerimiz çakıştı. Kural gereği hangara dönüyorsun.',
        // 用途：维诺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Uçağım hangara döndü. Az önceki riski eksik hesapladım.',
        // 用途：维诺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bu uçak sıfır sapmayla bitişe indi.',
        // 用途：维诺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Dört uçağım da sırayla vardı. Çok keyifli bir oyundu.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Çay ikramı hazır. Sohbet ederek oynayalım.',
        // 用途：瑟菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Aman, altı geldi. Bugün şans yüzüme gülüyor.',
        // 用途：瑟菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım havalandı, rotama dikkat edin lütfen.',
        // 用途：瑟菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kendi rengime denk geldi, ne zarif bir geçiş oldu.',
        // 用途：瑟菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kusura bakmayın, hangarda bir fincan çay içelim.',
        // 用途：瑟菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Aman, uçağım hangara dönmüş. Dalgınlığıma geldi.',
        // 用途：瑟菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bu uçak güvenle bitişe ulaştı, içim rahatladı.',
        // 用途：瑟菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Eşlik ettiğiniz için sağ olun, çok hoş bir oyundu.',
      },
      male: {
        // 用途：斐洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Sonunda geldin! Hadi bugün zar şansını ölçelim!',
        // 用途：斐洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Hey, altı geldi! Şansımı tutabilen yok, bir zar daha!',
        // 用途：斐洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'İyi izle! Uçağım gürleyerek kalktı, öne geçiyorum!',
        // 用途：斐洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Harika! Direkt kısa yoldan uçtum, nasıl hamle ama?',
        // 用途：斐洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kusura bakma dostum, tam üstüne indim! Hangara!',
        // 用途：斐洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tüh, uçağımı başa yolladın! Hemen yetişeceğim!',
        // 用途：斐洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Biri bitişe indi bile! Şampiyonluk yaklaştı!',
        // 用途：斐洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, zirve benim! Yakında yine yarışalım!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Kuzucuk da yanımda tezahürat yapıyor, başlayalım!',
        // 用途：米绒飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vay, altı attım! Bak bak, bir kez daha atıyorum!',
        // 用途：米绒飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Kalkış! Uçağım ağıldan fırlayan kuzu gibi uçtu!',
        // 用途：米绒飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Vay, kısa yoldan uçtu! Kuzucuk bile şaşırdı!',
        // 用途：米绒飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hihi, seni hangara yolladım, kuzucuğa kızma ama!',
        // 用途：米绒飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Aa, küçük uçağımı geri gönderdin! Haksızlık bu!',
        // 用途：米绒飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Yaşasın, bir uçağım daha sağ salim bitişe vardı!',
        // 用途：米绒飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Yaşasın, birinciyim! Bu akşam kuzucuğa ziyafet var!',
      },
      male: {
        // 用途：塔珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Acele yok, uçakları dizip ağırdan zar atalım.',
        // 用途：塔珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vay, öylesine attım altı geldi. Bir daha atayım.',
        // 用途：塔珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Tamamdır, uçağım sakin sakin havalandı, arkadan gelir.',
        // 用途：塔珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Güzel, aynı renk kısa yola girdi, bayağı zahmet gitti.',
        // 用途：塔珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kusura bakma, tam senin karene indim, hangarda dinlen.',
        // 用途：塔珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Vay, yuvaya mı döndüm? Sorun yok, az sonra yine uçar.',
        // 用途：塔珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bu uçak da rahatça bitişe girdi, ne huzurlu.',
        // 用途：塔珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, ağırdan gidip birinci oldum, çok keyifliydi.',
      },
    },
    field: {
      female: {
        // 用途：莉芙飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bu oyun fide bakmak gibi, acele etmeden oynayalım.',
        // 用途：莉芙飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Bak, altı geldi. Şansım taze filiz gibi açıldı.',
        // 用途：莉芙飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım sorunsuz kalktı, adım adım ilerlesin.',
        // 用途：莉芙飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kısa yola denk geldi, bu etap ne çabuk büyüdü.',
        // 用途：莉芙飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Üzgünüm, tam senin karene düştü, hangara uğurladım.',
        // 用途：莉芙飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ah, yarı yoldan geri döndü, biraz yazık oldu.',
        // 用途：莉芙飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bir uçağım daha güvenle bitişe ulaştı.',
        // 用途：莉芙飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Dört uçağım da hasat gibi toplandı, şanslı günümdeyim.',
      },
      male: {
        // 用途：芮可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Her adımı hesaplı kullan, tek kare bile boşa gitmesin!',
        // 用途：芮可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Harika! Altı ile ek zar, bu bayağı kârlı çıktı!',
        // 用途：芮可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım kalktı, boş yere tek adım bile atmam.',
        // 用途：芮可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kısa yoldan bedava yol kazandım, ne tasarruf ama!',
        // 用途：芮可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Yolumun üstünde durmuşsun, hangara yolladım gitti.',
        // 用途：芮可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tüh, onca adımım boşa gitti! Çok sert çarptın.',
        // 用途：芮可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bu uçak da ambara girdi, tek adım ziyan olmadı.',
        // 用途：芮可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Dördü de tamam! Hesaplı oyunla birincilik benim!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '...Oturdum. Zar atmaya başlayalım.',
        // 用途：诺珥飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '...Altı geldi. Bir kez daha atabilirim.',
        // 用途：诺珥飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '...Uçağım kalkış yaptı.',
        // 用途：诺珥飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '...Kısa yola girdim. Epey ileri uçtu.',
        // 用途：诺珥飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '...Özür dilerim. Uçağım sana çarptı.',
        // 用途：诺珥飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '...Hangara döndü. Bir dahaki sefere kaçarım.',
        // 用途：诺珥飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '...Bu uçağım güvenle bitişe vardı.',
        // 用途：诺珥飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '...Birinci oldum. Bugün çok eğlendim.',
      },
      male: {
        // 用途：赛穆飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Rota ve kuralları kontrol ettim. Kuralınca başlayalım.',
        // 用途：赛穆飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı geldi. Kural gereği ek zarımı atıyorum.',
        // 用途：赛穆飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım piste çıktı. Önce dış hatta sağlam durayım.',
        // 用途：赛穆飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Rota tahminim tuttu, kısa yoldan hızlandım.',
        // 用途：赛穆飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hatta çakışma oldu. Uçağını hangara iade ediyorum.',
        // 用途：赛穆飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Arka mesafeyi atladım, geri gönderilmeyi kabul ederim.',
        // 用途：赛穆飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bir uçak daha güvenle indi. Uçuş planı yolunda.',
        // 用途：赛穆飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Dört uçak da sorunsuz vardı. Birincilikten memnunum.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bakalım kimin uçakları önce varacak! Hiç acımam!',
        // 用途：缇澜飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Süper, altı! Elim ısındı, seri atışla fırlıyorum!',
        // 用途：缇澜飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım rüzgârı yarıp kalktı, hepinizi geçeceğim!',
        // 用途：缇澜飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Haha, direkt rotadan uçtum! Bu hız harika değil mi?',
        // 用途：缇澜飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tam isabet! Yolumu kesen herkes hangara döner!',
        // 用途：缇澜飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Kahretsin, uçağımı vurdun! Hemen yetişeceğim!',
        // 用途：缇澜飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Biri daha çizgiyi geçti! Şampiyonluğa az kaldı!',
        // 用途：缇澜飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, birincilik benim! Rövanşa var mısın?',
      },
      male: {
        // 用途：泊恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hey, oyun açıldı! Hangara dönen kızmasın ha!',
        // 用途：泊恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vay, koca bir altı! Rüzgârı arkama almak gibi rahat!',
        // 用途：泊恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Demir al, kalkış! Küçük uçağım tura çıktı!',
        // 用途：泊恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oho, kısa yoldan direkt uçtum, ne tatlı rüzgâr!',
        // 用途：泊恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Eyvah, aynı rotaya düştük! Seni hangara uğurlayayım.',
        // 用途：泊恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hay aksi, limandan yeni çıkmışken geri döndüm!',
        // 用途：泊恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Sağlam yanaştı! Bir uçağım daha evine vardı!',
        // 用途：泊恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Paydos! Birinci oldum, deniz mahsulü ziyafeti benden!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Elinizi çabuk tutun, zarı kapın, hemen başlayalım!',
        // 用途：芮塔飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Tamamdır, altı! Hızımı kesmeden bir daha atıyorum!',
        // 用途：芮塔飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım şipşak kalktı, hangarda oyalanmak yok!',
        // 用途：芮塔飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tam kısa yola bastım! Tek hamlede ne hızlanma!',
        // 用途：芮塔飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tam ineceğim yerde durmuşsun, haydi hangara dön!',
        // 用途：芮塔飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tüh, tam hızlanmışken geri döndüm! İçime oturdu!',
        // 用途：芮塔飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Ölçü tam tuttu, bu uçağım vaktinde yerine girdi!',
        // 用途：芮塔飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Tamamdır, dördü de tertemiz indi! Yenisine geçelim!',
      },
      male: {
        // 用途：柯斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bu oyun tahta yontmak gibidir, adım adım gidelim.',
        // 用途：柯斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Güzel, altı geldi. Bir etap daha ilerleyebilirim.',
        // 用途：柯斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım sakince kalktı, önümdeki yolu iyi göreyim.',
        // 用途：柯斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kısa yola geçme zıvana gibi tam yerine oturdu.',
        // 用途：柯斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kusura bakma, saydığım adım tam senin uçağına denk geldi.',
        // 用途：柯斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Uçağım hangara döndü. Sorun değil, baştan sağlam gideriz.',
        // 用途：柯斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Adımlar sağlamdı, bir uçağım daha rahatça vardı.',
        // 用途：柯斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Adım adım dördünü de indirdim, birinci olmaya sevindim.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tahtayı ve zarı pırıl pırıl sildim. Buyurun, başlayalım.',
        // 用途：塞菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı, tertemiz. Sıra hâlâ bende.',
        // 用途：塞菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım kalktı, önümün açık ve düzenli kalmasını dilerim.',
        // 用途：塞菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kısa yoldan pürüzsüzce geçtim, ne ferah bir rota.',
        // 用途：塞菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Bu karede fazlalık vardı, hangara kaldırıverdim.',
        // 用途：塞菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Uçağımı hangara geri yolladın... gerçekten baş ağrısı.',
        // 用途：塞菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bu uçak tertemiz bitişe indi, bakması bile ferah.',
        // 用途：塞菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Dördü de kusursuz tamamladı, sonuçtan memnunum.',
      },
      male: {
        // 用途：诺铎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'İyi izle, bugün sana zar atma ustalığı göstereyim!',
        // 用途：诺铎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, altı! Bilek ayarım fena değilmiş, değil mi?',
        // 用途：诺铎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım sahaya çıktı, yolumu kolay kolay kesemezsin!',
        // 用途：诺铎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hıh, tam kısa yola isabet! Gerçek marifet budur!',
        // 用途：诺铎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Dar yolda acıma olmaz, uçağın hangarda beklesin!',
        // 用途：诺铎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hıh, sert bir vuruş oldu. Bunu bir kenara yazdım.',
        // 用途：诺铎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Kıvamı tam tuttu, uçağım güvenle bitişe kondu!',
        // 用途：诺铎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, gerçek hüner her yerde işler! Birincilik benim!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tık— tüm uçaklar eksiksiz sayıldı. Hadi başlayalım!',
        // 用途：薇珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vay, altı! Ek turu hiç kaçırmam, devam ediyorum!',
        // 用途：薇珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım depodan çıktı, iyi kareleri hemen kapayım!',
        // 用途：薇珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tık— kısa yoldan direkt uçuş! Bu verim kâr getirdi!',
        // 用途：薇珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kareme park etmişsin! Hangara dönüp yeniden kayıt ol!',
        // 用途：薇珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Eyvah, yarı yoldan depoya döndüm! Bu hesabı yazdım!',
        // 用途：薇珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Tık— bir uçak daha vaktinde girdi, hesap tamam!',
        // 用途：薇珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Büyük zafer! Bu akşamki sayımda birincilik bende!',
      },
      male: {
        // 用途：米昂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Şey... uçaklarımı düzgünce dizdim. İyi oyunlar.',
        // 用途：米昂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Aa, gerçekten altı mı attım... Bir daha atayım bari.',
        // 用途：米昂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Kusura bakma, benim uçağım da kalkmaya hazırlanıyor.',
        // 用途：米昂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Şey, kısa yoldan birden çok uçtu, biraz heyecanlandım.',
        // 用途：米昂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Özür dilerim, tam bu kareye denk gelip çarptım...',
        // 用途：米昂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Eyvah, hangara döndü... Gidip tekrar sıraya koyayım.',
        // 用途：米昂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Çok şükür, bu uçağım sağ salim yerine yerleşti.',
        // 用途：米昂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Aa, birinci mi oldum? Ellerim biraz ısındı.',
      },
    },
    research: {
      female: {
        // 用途：芙缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Vay, zarın olasılık dağılımı ne ilginç! Hadi başlayalım!',
        // 用途：芙缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vay, altı! Bugün altı atma oranım acayip yüksek!',
        // 用途：芙缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım kalktı! Bakalım hangi kareye kadar uçacak!',
        // 用途：芙缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Bak bak, rota sıçraması açıldı! Ne harika bir atlayış!',
        // 用途：芙缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Aa, kareler çakıştı! Seni kontrol örneği diye başa yolladım!',
        // 用途：芙缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ha? Daha yeni çıkmıştım, geri mi döndü? Not almalıyım!',
        // 用途：芙缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Deney örneğim bitişe vardı! Hemen deftere yazayım!',
        // 用途：芙缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Harika! Bugünkü Ludo deneyi tam başarı, birinciyim!',
      },
      male: {
        // 用途：伊珞飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hmm, bu oyunda olasılık modelimi bir sınayayım.',
        // 用途：伊珞飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı. Altıda bir olasılık beklendiği gibi tuttu. Devam.',
        // 用途：伊珞飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım kalktı, önce dış hattaki güvenli aralığı ölçeyim.',
        // 用途：伊珞飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Aynı renk kısa yol tuttu, beklenen kazanç en yüksek.',
        // 用途：伊珞飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hesaba göre seni hangara yollamak en uygun hamle.',
        // 用途：伊珞飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tuhaf, bu kadar düşük olasılıkla beni gerçekten vurdun.',
        // 用途：伊珞飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bitişe tam isabet, tek bir fazla adım bile harcamadım.',
        // 用途：伊珞飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Heh, demek rota hesabım tahtada sınamadan geçti.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hey, bu oyun açık ve mertçe oynanır! Hadi başlayalım!',
        // 用途：赛琳飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, koca bir altı! Şans kapıyı çaldı, bir zar daha!',
        // 用途：赛琳飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım dosdoğru kalktı, uzun sefere öne geçiyorum!',
        // 用途：赛琳飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Vay, koca kısa yolu kaptım! Bu rota epey kârlı çıktı!',
        // 用途：赛琳飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ticaret yolumu kesen, hangara dönüp yeniden sıraya girsin!',
        // 用途：赛琳飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Vay, bu baskın sertti! Az kalsın gözümden kaçıyordu!',
        // 用途：赛琳飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Teslimat tamam! Bir uçağım daha tertemiz depoya girdi!',
        // 用途：赛琳飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, dolu kasa zafer! Bugün en çok ben uçtum!',
      },
      male: {
        // 用途：洛缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bugün terazi kenarda, zarlarla boy ölçüşelim.',
        // 用途：洛缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Heh, altı yuvarlandı. Çekinmeden bir daha atayım.',
        // 用途：洛缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Acele yok, uçağım sakince piste çıksın bakalım.',
        // 用途：洛缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tam rüzgârlı kısa yola denk geldi; doğrusu iyi iş.',
        // 用途：洛缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kusura bakma, bu kareye indim. Hangarda çay bekler.',
        // 用途：洛缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Heh, tam hızlanmışken geri yolladın. Hakkını verdim.',
        // 用途：洛缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bir uçak daha güvenle cebimde, ne eksik ne fazla.',
        // 用途：洛缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sakin sakin birinci oldum. Bir gün çay ısmarlarım.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hıh, sırf boş vaktim vardı diye oynuyorum! Hadi at!',
        // 用途：茜梨飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı! Ek zar ne ki, şansım zaten hep böyle iyi!',
        // 用途：茜梨飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım kalktı! Sakın oyalanıp arkamda kalma!',
        // 用途：茜梨飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hıh, kısa yoldan uçtum! Hiç de böbürlenmiyorum!',
        // 用途：茜梨飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hey, yolun ortasında niye durdun? Suç bende değil!',
        // 用途：茜梨飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ne?! Uçağımı hangara mı yolladın? Bilerek yaptın!',
        // 用途：茜梨飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Biri daha rahatça bitişe girdi, çocuk oyuncağı!',
        // 用途：茜梨飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Birincilik tabii ki benim! Rövanş istersen buradayım!',
      },
      male: {
        // 用途：奥林飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Söz verdiğim bu oyunu unutmadım. Ağırdan başlayalım.',
        // 用途：奥林飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı geldi. Şans ek adım tanıdı, bir daha atayım.',
        // 用途：奥林飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım sorunsuz kalktı, şimdi adım adım ilerleyelim.',
        // 用途：奥林飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tam aynı renk kısa yola rastladı, ne rahat ilerleyiş.',
        // 用途：奥林飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kusura bakmayın, kural gereği hangara dönmeniz gerek.',
        // 用途：奥林飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Uçağım hangara döndü. Sorun değil, birazdan yine kalkar.',
        // 用途：奥林飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bu uçağım söz verdiği gibi bitişe ulaştı, içim rahat.',
        // 用途：奥林飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Herkesle huzurla oynamak birinci olmaktan bile güzel.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Yıldızlar beni tahtaya çağırdı! Gök kalkanı, açıl!',
        // 用途：妮娅飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı köşeli yıldız parladı! Çift zar büyüsü aktif!',
        // 用途：妮娅飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uç, yıldız uçağım! Sunaktan göklere kanat aç!',
        // 用途：妮娅飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Yıldız sıçraması başladı! Bir anda ufku aştım!',
        // 用途：妮娅飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Yıldız yolumu kesen, meteor gazabıyla hangara dönsün!',
        // 用途：妮娅飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Vaaay! Uçağımın kalkanı kırıldı, savunma büyüsünü unuttum!',
        // 用途：妮娅飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Yıldız uçağım zaferle döndü... Hey, övüp durma!',
        // 用途：妮娅飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Zirve yıldız büyücüsünün! ...Planın ardında kızarmadım!',
      },
      male: {
        // 用途：赫曼飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tavşancığı masanın köşesine oturttum, hadi başlayalım.',
        // 用途：赫曼飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Aa, usulca attım altı geldi! Ne hoş bir sürpriz!',
        // 用途：赫曼飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçaklar ne tombul ve tatlı, nazikçe kaldırayım.',
        // 用途：赫曼飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Vay, renkli rotadan uçmak kurdele gibi süzülmek gibi!',
        // 用途：赫曼飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Çok özür dilerim, koca elim çarptı. Acımadı değil mi?',
        // 用途：赫曼飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ah, uçağım geri döndü. Tavşancık da üzüldü benim için.',
        // 用途：赫曼飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Küçük uçağım sağ salim bitişe vardı, çok rahatladım.',
        // 用途：赫曼飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Birinci mi oldum... Sevinçten gözlerim doldu.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Çın-çın— çocuk değilim ben! Müdür de yarışacak!',
        // 用途：蜜可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Vay, altı! Ek zar cepte, müdür öne fırlıyor!',
        // 用途：蜜可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Kalkış! Müdürün yıldız seferi tam gaz yola çıktı!',
        // 用途：蜜可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kısa yoldan direkt uçuş! Satış rekoru gibi müthiş!',
        // 用途：蜜可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Müdürün rotasına giren, hangarda sıraya geçsin!',
        // 用途：蜜可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hıh! Müdürün uçağına kim çarpabilir? Çocuk değilim!',
        // 用途：蜜可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Çın-çın! Müdürün bir uçağı daha harika indi!',
        // 用途：蜜可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Müdür rahatça birinci! Kutlama çıngırağını çalın!',
      },
      male: {
        // 用途：克洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cep saati sıfırlandı. Bu oyunun kazanma oranını ölçelim.',
        // 用途：克洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı ve ek zar. Beklenen getiri bana doğru eğiliyor.',
        // 用途：克洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'İlk birimim kalktı, dış hatta dengeli konumlanayım.',
        // 用途：克洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Gözlüğümü düzelttim— kısa yol primi hayli kazançlı.',
        // 用途：克洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tam isabet. Uçağını hangara yollamak en kârlı hamle.',
        // 用途：克洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Arkadan vurulup döndüm... agresifliğini azımsamışım.',
        // 用途：克洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bir uçağım daha tam hesapta indi, sapma yok.',
        // 用途：克洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Finalde birinci. Gözlüğümü düzelttim; kesin hesap şaşmaz.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ludo yavaş oynanmalı, yanımda daha çok kal.',
        // 用途：罗莎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı! Zar bile bir tur daha istiyor, sen de?',
        // 用途：罗莎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Küçük uçağım kalktı, hep peşinden gelecek.',
        // 用途：罗莎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kısa yola saptım, yanına çabuk uçayım diye.',
        // 用途：罗莎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Önce hangarda bekle, yine birlikte kalkarız.',
        // 用途：罗莎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Beni geri yolladın… Gitmemi istemiyorsun ha?',
        // 用途：罗莎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Uçağım eve vardı. Yan yeri sana ayırdım.',
        // 用途：罗莎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Kazandım! Ama dağılmayalım, bir el daha?',
      },
      male: {
        // 用途：卢西飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Zar şans işi. Şans kimin yanında, izleyelim.',
        // 用途：卢西飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı. Yenime bakma lütfen, gerçekten boş.',
        // 用途：卢西飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Uçağım çıktı. Siz önden buyrun, acelem yok.',
        // 用途：卢西飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Bu kısa yolu geçen turdan gözüme kestirdim.',
        // 用途：卢西飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kusura bakma. Öyle güzel durmuşsun ki.',
        // 用途：卢西飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Güzel vuruş. Borcumu çok nazikçe öderim.',
        // 用途：卢西飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Bir uçağım indi. Acelem yok ama yavaş olmam.',
        // 用途：卢西飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Sağ olun. İki şansınız vardı, nerede dersin?',
      },
    },
    house: {
      female: {
        // 用途：琪珂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Uçak seçtim! Seninkinin tekerine dokunmadım!',
        // 用途：琪珂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı! Hihi, bir daha atıyorum, seyredin!',
        // 用途：琪珂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Anahtarı çevirdim, kalkış! Beni kim yakalar!',
        // 用途：琪珂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ara yola kaçtım! Siz ana yolda bekleyin!',
        // 用途：琪珂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pat! Hangara dön bakalım, kapıyı açtım sana!',
        // 用途：琪珂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Bana mı çarptın! Bekle, arkandan çıkarım!',
        // 用途：琪珂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Eve vardım! İçeri gir, kapıyı da kilitle!',
        // 用途：琪珂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Kazandım! Kaybeden bugün bana tatlı diyecek!',
      },
      male: {
        // 用途：诺恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ludo oynayalım. En azından bu plan mantıklı.',
        // 用途：诺恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Altı. Bir şey yapmadım, şans kendi geldi.',
        // 用途：诺恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Kalktım. Pistte halı yok, içim rahatladı.',
        // 用途：诺恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kısa yol. Yol yürümek için yapılır, normal.',
        // 用途：诺恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Pardon, yolumdasın. Hangarda tekrar kaydol.',
        // 用途：诺恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Geri döndüm. …Peki, fazla iyi gidiyordu.',
        // 用途：诺恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Uçak düzgün indi, milim bile yamuk değil.',
        // 用途：诺恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Kazandım. Alkışa gerek yok, dağılsak yeter.',
      },
    },
    robot: {
      female: {
        // 用途：穗序飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Birim Ekin yerini aldı. Uçak Ludo protokolü yüklendi.',
        // 用途：穗序飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Zar değeri 6 okundu. Ek zar yetkisi etkinleştirildi.',
        // 用途：穗序飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Kalkış koşulu sağlandı. Birim dış hatta aktarıldı.',
        // 用途：穗序飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Aynı renk hızlandırma etkin. Mesafe büyük ölçüde kısaldı.',
        // 用途：穗序飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kare çakışması tespit edildi. Hedef hangara gönderildi.',
        // 用途：穗序飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Uyarı: Birim hangara döndü. Kaçınma ağırlığı ayarlanıyor.',
        // 用途：穗序飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Birim tam isabetle bitişe ulaştı. İlerleme güncellendi.',
        // 用途：穗序飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Oyun bitti, Ekin 1. sırada. Duygu modülü: memnun.',
      },
      male: {
        // 用途：衡尺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Birim Ölçer çevrimiçi. Tahta kareleri doğrulandı, hazır.',
        // 用途：衡尺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Zar 6 algılandı. Ek zar komutu sıraya alındı.',
        // 用途：衡尺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Kalkış izni onaylandı. Bir uçak başlangıca yerleştirildi.',
        // 用途：衡尺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kısa yol hattına bağlanıldı. Mesafe artışı doğrulandı.',
        // 用途：衡尺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Önleme hesabı tuttu. Rakip konumu hangara sıfırlandı.',
        // 用途：衡尺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Dönüş olayı kaydedildi. Güvenli mesafe güncellenecek.',
        // 用途：衡尺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Tek birim varışı onaylandı. Kalan görev sayısı azaldı.',
        // 用途：衡尺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Dört birim vardı, Ölçer 1. sırada. Tanı sonucu: mutlu.',
      },
    },
  },
  sugoroku: {
    lobby: {
      // 用途：双六开局配置赛程长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      courseLabel: 'Parkur Uzunluğu',
      // 用途：双六开局配置短途赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseShort: 'Kısa Parkur',
      // 用途：双六开局配置标准赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseStandard: 'Standart',
      // 用途：双六开局配置冲线规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      finishLabel: 'Bitiş Kuralı',
      // 用途：双六开局配置超出即胜按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishOvershoot: 'Geçen Kazanır',
      // 用途：双六开局配置精确冲线按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishExact: 'Tam Sayı Bitiş',
    },
    table: {
      // 用途：双六棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
      yourTurnRoll: 'Zar atma sırası sende',
      // 用途：双六棋盘操作区提示条：提示掷骰前可使用手牌道具（宽 220px，12px 字）｜上限：全角 18／半角 33
      yourTurnItemHint: 'Önce eşya kullanıp sonra zar atabilirsin',
      // 用途：双六棋盘底部双骰激活态掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
      rollDouble: 'Çift Zar',
      // 用途：双六棋盘单骰结果提示，{n} 为点数（宽 160px，13px 字）｜上限：全角 12／半角 22
      rolled: '{n} geldi',
      // 用途：双六棋盘双骰结果提示，{a}、{b} 为两颗骰子点数，{n} 为总点数（宽 220px，13px 字）｜上限：全角 16／半角 30
      rolledDouble: 'Çift zar: {a}+{b}={n}',
      // 用途：双六棋盘玩家角色气泡第一人称台词：茶歇停步跳过本回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      skipRestSelf: 'Bu tur çay içip dinleneyim, sonra devam!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发连掷奖励（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bonusRoll: 'Şansım yaver gitti, bir kez daha atıyorum!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：幸运护盾抵挡负面效果（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      shieldBlocked: 'İyi ki kalkanım vardı, sorunsuz atlattım!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：同格相遇拍肩借力前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bumpBoostSelf: 'Dostuma rastladım, omuz verip öne fırladım!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：道具手牌已满改为加速前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      fullHandBoost: 'Elim dolu, yerine hızlanıp ileri atılıyorum!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：使用道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      useItemSelf: 'Karar verdim, “{item}” kullanıyorum!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：发动火箭飞冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      rocketSelf: 'Roket ateşlendi, tam gaz ileri fırlıyorum!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：主动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swapSelf: 'Hey, {target} ile yer değiştirdim!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：被动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swappedSelf: 'Vay, {target} ile yerim değişti!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：向目标丢出香蕉皮，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaThrowSelf: 'Al bakalım, {target} için muz kabuğu attım!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：香蕉皮被目标护盾挡下，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaBlockedSelf: 'Tüh, {target} kalkanla hamlemi engelledi!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩滑后退无格数提示（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slippedSelf: 'Eyvah, ayağım kayıp geriledim!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发落后者追赶冲刺，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      catchupSelf: 'Tek hamlede {n} kare ilerleyip yetiştim!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：抽到新道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      gainItemSelf: 'Harika, “{item}” eşyasını kaptım!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中顺风格前冲，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      boostSelf: 'Rüzgâr desteğiyle {n} kare daha fırladım!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中打滑格后退，{n} 为后退格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slipSelf: 'Aman, ayağım kayıp {n} kare geriledim!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中茶歇格停步休息（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      restSelf: 'Biraz dinleneyim, çayımı içip yola çıkarım.',
      // 用途：双六遥控骰子选点数弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickDiceTitle: 'Zar Sayısı Seç',
      // 用途：双六互换或香蕉道具选目标弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickTargetTitle: 'Hedef Arkadaş Seç',
      // 用途：双六棋盘各席位角落当前进度徽标，{cur} 为当前格数，{goal} 为终点格数（宽 56px，11px 字）｜上限：全角 5／半角 9
      tileProgress: '{cur}/{goal}',
      // 用途：双六棋盘席位状态标签：茶歇停步（宽 44px，11px 字）｜上限：全角 4／半角 7
      restTag: 'Mola',
      // 用途：双六棋盘席位状态标签：持有护盾（宽 44px，11px 字）｜上限：全角 4／半角 7
      shieldTag: 'Kalkan',
      // 用途：双六棋盘席位状态标签：双骰生效（宽 44px，11px 字）｜上限：全角 4／半角 7
      doubleTag: 'Çift Zar',
      // 用途：放弃双六对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Mevcut Sugoroku oyunundan çıkıp Oyun Kulübü’ne dönülsün mü?',
      // 用途：双六开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
      matchStartBanner: 'Oyun Başlıyor',
      // 用途：双六开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
      firstTurnTag: '{color} başlar',
      // 用途：双六棋盘事件横幅：顺风前冲，{n} 为前进格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBoost: 'Rüzgârla +{n} kare ileri!',
      // 用途：双六棋盘事件横幅：打滑后退，{n} 为后退格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSlip: 'Kaydı, {n} kare geri!',
      // 用途：双六棋盘事件横幅：触发连掷奖励（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBonus: 'Sürpriz ek zar! Tekrar at!',
      // 用途：双六棋盘事件横幅：踩中庄园茶歇停步（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRest: 'Çay molası! Sonraki tur dinlenme',
      // 用途：双六棋盘事件横幅：获得新道具，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerGainItem: 'Eşya kazanıldı: {item}',
      // 用途：双六棋盘事件横幅：手牌已满改为前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerFullHand: 'Eşyalar dolu! Yerine ileri atıl!',
      // 用途：双六棋盘事件横幅：同格拍肩借力前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBumpBoost: 'Omuz desteği! İleri sıçra!',
      // 用途：双六棋盘事件横幅：幸运护盾抵挡生效（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerShield: 'Şans Kalkanı devrede! Tehlike savuldu',
      // 用途：双六棋盘事件横幅：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerUseItem: '{name} kullandı: {item}!',
      // 用途：双六棋盘事件横幅：火箭飞冲发动（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRocket: 'Roket fırladı! Tam gaz ileri!',
      // 用途：双六棋盘事件横幅：香蕉陷阱命中，{target} 为目标角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBanana: '{target} muzla kayıp geriledi!',
      // 用途：双六棋盘事件横幅：位置互换生效，{name} 与 {target} 为双方角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSwap: '{name} ile {target} yer değiştirdi!',
    },
    items: {
      // 用途：双六道具全名：双倍骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      doubleDice: 'Çift Zar',
      // 用途：双六道具手牌短名：双倍骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      doubleDiceShort: 'Çift',
      // 用途：双六道具说明：双倍骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      doubleDiceDesc: 'Bu tur iki zar birden atıp toplamı kadar ilerle.',
      // 用途：双六道具全名：遥控骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      remoteDice: 'Kumandalı Zar',
      // 用途：双六道具手牌短名：遥控骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      remoteDiceShort: 'Kumanda',
      // 用途：双六道具说明：遥控骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      remoteDiceDesc: '1–6 arası istediğin sayıyı seçip tam kareye in.',
      // 用途：双六道具全名：位置互换（宽 120px，14px 字）｜上限：全角 8／半角 15
      swapPlace: 'Yer Değiştir',
      // 用途：双六道具手牌短名：位置互换（宽 56px，12px 字）｜上限：全角 4／半角 8
      swapPlaceShort: 'Takas',
      // 用途：双六道具说明：位置互换（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      swapPlaceDesc: 'Bir arkadaş seç ve tahtadaki yerlerinizi hemen değiştir.',
      // 用途：双六道具全名：香蕉陷阱（宽 120px，14px 字）｜上限：全角 8／半角 15
      bananaTrap: 'Muz Tuzağı',
      // 用途：双六道具手牌短名：香蕉陷阱（宽 56px，12px 字）｜上限：全角 4／半角 8
      bananaTrapShort: 'Muz',
      // 用途：双六道具说明：香蕉陷阱（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      bananaTrapDesc: 'Bir arkadaşa muz kabuğu atıp kayarak gerilet.',
      // 用途：双六道具全名：火箭飞冲（宽 120px，14px 字）｜上限：全角 8／半角 15
      rocketDash: 'Roket Atılışı',
      // 用途：双六道具手牌短名：火箭飞冲（宽 56px，12px 字）｜上限：全角 4／半角 8
      rocketDashShort: 'Roket',
      // 用途：双六道具说明：火箭飞冲（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      rocketDashDesc: 'Anında büyük bir mesafe atlayarak farkı aç.',
      // 用途：双六道具全名：幸运护盾（宽 120px，14px 字）｜上限：全角 8／半角 15
      luckyShield: 'Şans Kalkanı',
      // 用途：双六道具手牌短名：幸运护盾（宽 56px，12px 字）｜上限：全角 4／半角 8
      luckyShieldShort: 'Kalkan',
      // 用途：双六道具说明：幸运护盾（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      luckyShieldDesc: 'Bir kalkan kazan ve sonraki olumsuz etkiyi otomatik engelle.',
    },
    events: {
      // 用途：双六惊喜事件横幅：全体顺风前冲（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: 'Rüzgâr partisi! Herkes birlikte ileri fırladı!',
      // 用途：双六惊喜事件横幅：大风吹全体位置轮换（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: 'Fırtına esti! Herkes sırayla yer değiştirdi!',
      // 用途：双六惊喜事件横幅：随机两人互换，{name} 与 {target} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: 'Sürpriz takas! {name} ile {target} yer değişti!',
      // 用途：双六惊喜事件横幅：落后者追赶冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: 'Büyük atak! {name} {n} kare ileri fırladı!',
      // 用途：双六惊喜事件横幅：幸运双骰降临（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: 'Şans gülümsedi! Anında Çift Zar desteği!',
      // 用途：双六惊喜事件横幅：领先者踩滑退步，{target} 为领先角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: 'Lider tökezledi! {target} kayıp geriledi!',
      // 用途：双六惊喜事件横幅：领跑事件额外赠礼，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlipGift: 'Sürpriz ödül! Ek hediye: {item}!',
      // 用途：双六惊喜事件横幅：彩虹桥飞跃（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: 'Gökkuşağı köprüsü kuruldu! Büyük sıçrayış!',
      // 用途：双六惊喜事件横幅：扭蛋派对全员领道具（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: 'Kapsül partisi! Herkes yeni bir eşya kaptı!',
    },
    callouts: {
      // 用途：双六特写头顶效果提示：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      useItem: '{name} kullandı: “{item}”!',
      // 用途：双六特写头顶效果提示：角色对目标使用道具，{name} 为角色名，{target} 为目标角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      useItemOnTarget: '{name} → {target}: “{item}” kullandı!',
      // 用途：双六特写头顶效果提示：使用位置互换道具，{name} 与 {target} 为双方角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      swapItem: '{name} ile {target} yer değiştirdi!',
      // 用途：双六特写头顶效果提示：顺风前冲，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      boost: '{name} rüzgârla +{n} kare ileri!',
      // 用途：双六特写头顶效果提示：同格拍肩借力前冲，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bumpBoost: '{name} omuz desteğiyle +{n} kare!',
      // 用途：双六特写头顶效果提示：手牌已满改为加速，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      fullHandBoost: '{name}: el dolu, hızlanma +{n} kare!',
      // 用途：双六特写头顶效果提示：踩滑后退，{name} 为角色名，{n} 为后退格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      slip: '{name} kaydı, -{n} kare!',
      // 用途：双六特写头顶效果提示：触发连掷奖励，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bonusRoll: '{name}: ek zar! Bir kez daha at!',
      // 用途：双六特写头顶效果提示：踩中茶歇停步一回合，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rest: '{name}: çay molası, 1 tur dinlenme',
      // 用途：双六特写头顶效果提示：抽到新道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gainItem: '{name} eşya kazandı: “{item}”!',
      // 用途：双六特写头顶效果提示：幸运护盾抵挡负面效果，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      shieldBlock: '{name}: kalkan tehlikeyi engelledi!',
      // 用途：双六特写头顶效果提示：触发顺风气球全员前进，{name} 为触发者名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: '{name}: rüzgâr balonu! Herkes +{n}!',
      // 用途：双六特写头顶效果提示：触发大风吹全员轮换位置，{name} 为触发者名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: '{name}: fırtına! Herkes yer değişti!',
      // 用途：双六特写头顶效果提示：触发随机惊喜对调，{name} 为触发者名，{target} 为互换对象名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: '{name} ile {target}: sürpriz takas!',
      // 用途：双六特写头顶效果提示：触发借力冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: '{name}: büyük atak +{n} kare!',
      // 用途：双六特写头顶效果提示：触发双倍好运获得双骰，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: '{name}: çifte şans! Çift Zar kazandı!',
      // 用途：双六特写头顶效果提示：触发领跑陷阱致目标打滑，{name} 为触发者名，{target} 为领先者名，{n} 为后退格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: '{name}: tuzak! {target} kaydı -{n}!',
      // 用途：双六特写头顶效果提示：架起彩虹桥飞跃前进，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: '{name}: gökkuşağı köprüsü! +{n} kare!',
      // 用途：双六特写头顶效果提示：开启扭蛋派对全员领道具，{name} 为触发者名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: '{name}: kapsül partisi! Herkese eşya!',
    },
    rulesModal: {
      // 用途：双六规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Sugoroku Kuralları',
      // 用途：双六规则弹窗段落小标题：竞速与冲线（宽 260px，15px 字）｜上限：全角 17／半角 31
      raceTitle: 'Yarış ve Bitiş',
      // 用途：双六规则弹窗正文：竞速与冲线说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      raceBody: 'Sırayla zar atıp çiftlik yolunda ilerle, bitişe ilk ulaşan kazanır. Tam Sayı Bitiş modunda fazla adımlar geri seker.',
      // 用途：双六规则弹窗段落小标题：奇趣格子（宽 260px，15px 字）｜上限：全角 17／半角 31
      tilesTitle: 'Sürpriz Kareler',
      // 用途：双六规则弹窗正文：奇趣格子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      tilesBody: 'Yolda rüzgâr hızı, kaygan geri adım, ek zar, çay molası, eşya kutusu ve parti olay kareleri bulunur.',
      // 用途：双六规则弹窗段落小标题：欢快道具（宽 260px，15px 字）｜上限：全角 17／半角 31
      itemsTitle: 'Eğlenceli Eşyalar',
      // 用途：双六规则弹窗正文：欢快道具说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      itemsBody: 'Zar öncesi Çift Zar, Kumanda, Takas, Muz, Roket ve Kalkan kullanılabilir. El doluyken yeni eşya ileri atılışa döner.',
      // 用途：双六规则弹窗段落小标题：拍肩借力与连锁（宽 260px，15px 字）｜上限：全角 17／半角 31
      chainTitle: 'Omuz Desteği ve Zincir',
      // 用途：双六规则弹窗正文：拍肩借力与连锁说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      chainBody: 'Bir arkadaşla aynı kareye inince omuz desteğiyle öne fırlarsın. Özel kareler peş peşe gelirse zincir etki başlar.',
    },
    result: {
      // 用途：双六终局排行各席位进度显示，{cur} 为最终格数，{goal} 为终点格数（宽 96px，13px 字）｜上限：全角 7／半角 13
      progressUnit: 'Kare {cur}/{goal}',
      // 用途：双六终局排行已冲线徽标（宽 88px，12px 字）｜上限：全角 7／半角 13
      finishedTag: 'Bitişe Vardı',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tahtayı ve kartları dizdim, hadi Sugoroku’ya başlayalım!',
          // 用途：露斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vay, bu rüzgâr bayağı adım kazandırdı, öne fırladım!',
          // 用途：露斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Elim uğurlu! Bir kez daha atacağım, sırayı iyi kurayım.',
          // 用途：露斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Eyvah, muza basıp geriledim! Hemen yeni rota yapmalıyım.',
          // 用途：露斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bu kare herkesin yerini karıştırdı, ortalık şenlendi!',
          // 用途：露斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Bu kartı tam bu an için saklamıştım, çok işe yarayacak.',
          // 用途：露斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molasında biraz nefesleneyim, sonraki tur devam.',
          // 用途：露斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Bitişi ilk ben geçtim! Bu macerayı harika planladım!',
        },
        male: {
          // 用途：维诺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Parkur ve eşyaları tek tek kontrol ettim. Sırayla başlayalım.',
          // 用途：维诺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Bu rüzgâr desteği oldukça verimli, planın önüne geçtim.',
          // 用途：维诺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Güzel sonuç. Ek zar hakkı kazandım, ilerlemeye devam.',
          // 用途：维诺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ayağım kayıp birkaç kare geriledim. Bu riski atlamışım.',
          // 用途：维诺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ani olay tüm düzeni bozdu, sıralamayı yeniden hesaplayayım.',
          // 用途：维诺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Bu eşyayı doğru ana sakladım. Etkisini görelim.',
          // 用途：维诺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molasında bir tur beklerken sonraki adımları planlarım.',
          // 用途：维诺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Bitişi ilk ben geçtim. Bu Sugoroku turu oldukça keyifliydi.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Çay ikramı ve zarlar hazır. Keyifle Sugoroku oynayalım.',
          // 用途：瑟菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Hoş bir esinti beni epey öne taşıdı, ne rahat bir yol.',
          // 用途：瑟菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Aman, bugün şans yüzüme gülüyor, bir kez daha atayım.',
          // 用途：瑟菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Aman, ayağım kayıp geriledim. Bir anlık dalgınlık işte.',
          // 用途：瑟菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ne beklenmedik bir olay, herkesin neşesi yerine geldi.',
          // 用途：瑟菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Müsaadenizle, bu güzel eşyamı şimdi değerlendireyim.',
          // 用途：瑟菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Siz buyurun, ben bir fincan çay içip hemen yetişirim.',
          // 用途：瑟菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Eşlik ettiğiniz için sağ olun, ilk varmak beni çok sevindirdi.',
        },
        male: {
          // 用途：斐洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sonunda masa tamamlandı! Hadi bu Sugoroku’da yarışalım!',
          // 用途：斐洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Harika! Bu hızla fırladım gitti, liderlik yakışmadı mı?',
          // 用途：斐洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hey, şansımı tutabilen yok! İzle, bir zar daha atıyorum!',
          // 用途：斐洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tüh, kim attı o muzu önüme! Bir sonraki tur yakalarım!',
          // 用途：斐洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, bu olay masayı altüst etti! İşte heyecan budur!',
          // 用途：斐洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'İyi izle! Bu gizli kozumu çıkarıp tempoyu değiştiriyorum!',
          // 用途：斐洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Peki, çay molasında biraz soluklanayım; siz önden koşun!',
          // 用途：斐洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, zirve benim! Yakında yine toplanıp Sugoroku atalım!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kuzucuk da yanımda sıralandı, hadi Sugoroku macerasına!',
          // 用途：米绒双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vay, rüzgârla ne uçtum! Koşan kuzucuktan bile hızlıyım!',
          // 用途：米绒双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hihi, şansım süper! Bak bak, bir kez daha atıyorum!',
          // 用途：米绒双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Aa, muza basıp kaydım! Böyle haksızlık yapılır mı ama!',
          // 用途：米绒双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vay, koca parti rüzgârı esti, herkesin yeri karıştı!',
          // 用途：米绒双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Hihi, gizlice güzel bir kart saklamıştım, şimdi oynuyorum!',
          // 用途：米绒双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Tam çay molası! Kuzucukla bir kurabiye yiyip dinlenelim.',
          // 用途：米绒双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Yaşasın, ilk ben geçtim! Kuzucuğa çifte ziyafet var!',
        },
        male: {
          // 用途：塔珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Acele yok, taşları dizip bu parkuru ağırdan gezelim.',
          // 用途：塔珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Güzel, rüzgâr birkaç adım öne itti, bayağı rahatladım.',
          // 用途：塔珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vay, öylesine attım şansım tuttu. Bir daha atayım bari.',
          // 用途：塔珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oho, muzla birkaç adım geriledim mi? Sorun yok, yetişirim.',
          // 用途：塔珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, bu curcuna herkesi savurdu, doğrusu pek eğlenceli.',
          // 用途：塔珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ben de şenliğe katılıp elimdeki kartı çıkarayım bakalım.',
          // 用途：塔珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molasında serin bir bardak içip güneşlenmek ne güzel.',
          // 用途：塔珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, ağırdan gezerek birinci oldum, ne keyifli gündü.',
        },
      },
      field: {
        female: {
          // 用途：莉芙双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sugoroku da fide bakmak gibi, manzarayı izleyerek gidelim.',
          // 用途：莉芙双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Bak, rüzgârla bir anda epey ilerledim, ne çabuk uzadı.',
          // 用途：莉芙双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bu sefer şansım güzel, bir kez daha atıp ilerleyeceğim.',
          // 用途：莉芙双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ah, ayağım kayıp geri döndüm, az önceki adımlara yazık oldu.',
          // 用途：莉芙双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tahta bir anda değişti, herkesin yolu şenleniverdi.',
          // 用途：莉芙双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Sakladığım eşya kartını çıkarıyorum, dikkat edin lütfen.',
          // 用途：莉芙双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molası iyi oldu, yol kenarındaki çiçeklere de bakarım.',
          // 用途：莉芙双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sorunsuzca ilk ben vardım, bugün bereketli geçti.',
        },
        male: {
          // 用途：芮可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Her adım kıymetli, tek kareyi bile boşa harcamayalım!',
          // 用途：芮可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Harika! Bedavadan koca mesafe kazandım, ne kârlı rüzgâr!',
          // 用途：芮可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ek zar şansı geldi, bu fırsatı asla boşa kaçırmam.',
          // 用途：芮可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tüh, onca emekle gittiğim kareler kayıp gitti, yazık oldu.',
          // 用途：芮可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bu kargaşa her şeyi karıştırdı, yerimi sıkı korumalıyım.',
          // 用途：芮可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'İyi eşya tam zamanında kullanılır, bunu şimdi harcıyorum.',
          // 用途：芮可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bir tur dinlenmek enerji tasarrufu, sonra açığı kapatırım.',
          // 用途：芮可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tek adım ziyan etmedim, sonunda bitişi ilk ben geçtim!',
        },
      },
      mine: {
        female: {
          // 用途：诺珥双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '...Hazırım. Hadi Sugoroku’ya başlayalım.',
          // 用途：诺珥双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '...Rüzgâr beni epey ileri itti. Ne hafif.',
          // 用途：诺珥双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '...Şansım iyi. Bir kez daha atabilirim.',
          // 用途：诺珥双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '...Muza basıp kaydım. Bir dahakine önüme bakarım.',
          // 用途：诺珥双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '...Tahta birden şenlendi, herkes yer değiştirdi.',
          // 用途：诺珥双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '...Bu eşyayı şimdi kullanıyorum.',
          // 用途：诺珥双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '...Çay molasında dinlenmek ne sakin.',
          // 用途：诺珥双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '...İlk ben vardım. Bugün çok eğlendim.',
        },
        male: {
          // 用途：赛穆双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Parkur ve eşya kurallarını inceledim. Başlayabiliriz.',
          // 用途：赛穆双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rüzgârla sağlam bir mesafe aldım, çok dengeli bir hızlanma.',
          // 用途：赛穆双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'İyi sayı geldi. Kural gereği ek zarımı atıyorum.',
          // 用途：赛穆双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Kaygan zemin beni geriletti, az önce gözümden kaçmış.',
          // 用途：赛穆双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Genel olay tetiklendi. Önce herkesin yerini kontrol edeyim.',
          // 用途：赛穆双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Zamanlama uygun, elimdeki eşyayla durumu ilerletiyorum.',
          // 用途：赛穆双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Kural gereği çay molasında bir tur durup soluklanayım.',
          // 用途：赛穆双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Parkuru sorunsuz bitirip birinci oldum, çok keyifliydi.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bakalım bitişe ilk kim varacak! Hiç taviz vermem!',
          // 用途：缇澜双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, rüzgârla son sürat fırladım! İşte hız budur!',
          // 用途：缇澜双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Süper! Elim ısındı, seri atışla hepinizi geçeceğim!',
          // 用途：缇澜双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Kahretsin, muzu önüme kim attı! Hemen yetişeceğim!',
          // 用途：缇澜双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, ortalık karıştı! Ne kadar hareket, o kadar keyif!',
          // 用途：缇澜双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Hazır ol! As kartımı açıp en öne fırlıyorum!',
          // 用途：缇澜双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Peki, bir tur çay molası! Siz çabuk koşun da yetişeyim!',
          // 用途：缇澜双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Birincilik benim! Rövanşa var mısın, bir tur daha!',
        },
        male: {
          // 用途：泊恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hey, Sugoroku açıldı! Muzla kayan sakın kızmasın ha!',
          // 用途：泊恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oho, rüzgâr sırtımdan itti! Ne tatlı beleş yolculuk!',
          // 用途：泊恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vay, elim iyice ısındı! Öyleyse bir zar daha gelsin!',
          // 用途：泊恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hay aksi, ayağım kayıp geri gittim, az kalsın düşüyordum!',
          // 用途：泊恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vay canına, rüzgârla herkes savruldu; dalgalı deniz gibi!',
          // 用途：泊恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Şaka bir yana, eğlence olsun diye ufak bir eşya atayım.',
          // 用途：泊恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay içip biraz tembellik edeyim, dinlenince yakalarım.',
          // 用途：泊恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, çizgiyi ilk ben geçtim! Deniz mahsulü benden!',
        },
      },
      processing: {
        female: {
          // 用途：芮塔双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Oyalanmayın, zar ve eşyalar hazır, çabuk başlayalım!',
          // 用途：芮塔双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tamamdır! Tek hamlede yarı yolu kısalttım, tertemiz!',
          // 用途：芮塔双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ritim tuttu, hızımı kesmeden bir kez daha atıyorum!',
          // 用途：芮塔双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tüh, tam hızlanmışken kayıp geriledim! Bunu unutmam!',
          // 用途：芮塔双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vay, tek kare tüm dengeyi altüst etti, ilginç oldu!',
          // 用途：芮塔双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'İyi malzeme doğru yerde kullanılır, bu eşya tam uydu!',
          // 用途：芮塔双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Peki, bir tur dinlenip güç toplayayım, sonra sollarım!',
          // 用途：芮塔双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tertemiz bitiş! Birinciyim, hemen yenisine geçelim!',
        },
        male: {
          // 用途：柯斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sugoroku da ahşap işlemek gibidir, sakince oynayalım.',
          // 用途：柯斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rüzgâr beni epey ileri taşıdı, bu adım pek uyumlu oldu.',
          // 用途：柯斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Güzel, ek zar geldi. Sonraki hamlemi sakince düşüneyim.',
          // 用途：柯斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ayağım kayıp biraz geriledim. Sorun değil, yine yetişirim.',
          // 用途：柯斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Tahta bir anda bambaşka oldu, ne şaşırtıcı bir olay.',
          // 用途：柯斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Şu eşyayı çıkarıp kendime sağlam bir zemin hazırlayayım.',
          // 用途：柯斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molasında sıcak bir çay iyi gider, sonra devam ederim.',
          // 用途：柯斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Adım adım bitişe ulaştım, birinci olmaya çok sevindim.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tahtayı ve zarları parlattım. Buyurun, tertemiz başlayalım.',
          // 用途：塞菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rüzgârla birkaç kareyi pürüzsüzce geçtim, pek ferah.',
          // 用途：塞菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Şansım iyi, bir ek zar kazandım. Arayı açalım.',
          // 用途：塞菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Yolda muz kabuğu mu olur... kayıp gerilemek hiç hoş değil.',
          // 用途：塞菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Herkesin yeri birbirine girdi, biraz fazla curcuna oldu.',
          // 用途：塞菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Önce elimdeki eşyayı kullanıp önümdeki yolu düzene sokayım.',
          // 用途：塞菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molasında ellerimi silip soluklanayım, acelem yok.',
          // 用途：塞菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tertemiz ilk ben vardım, sonuçtan gayet memnunum.',
        },
        male: {
          // 用途：诺铎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'İyi izle, bugün sana Sugoroku ustalığı göstereyim!',
          // 用途：诺铎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, bu koca rüzgârla en öne fırladım! İşte hamle budur!',
          // 用途：诺铎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bilek ayarım tam tuttu! Hız kesmeden bir zar daha!',
          // 用途：诺铎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hıh, muza basıp geriledim. Bir dahaki sefere gözümü açarım.',
          // 用途：诺铎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bu fırtına herkesi sağa sola savurdu, fena da olmadı!',
          // 用途：诺铎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'İyi eşyayı bekletmek olmaz, şimdi şu kozu görelim!',
          // 用途：诺铎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Kıvam aceleye gelmez. Çay içip dinleneyim, yine yakalarım.',
          // 用途：诺铎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, gerçek hüner her yerde işler! Birincilik benim!',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tık— tüm kareleri tek tek saydım. Hadi başlayalım!',
          // 用途：薇珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tık— bu rüzgâr desteği kâr getirdi, verim ikiye katlandı!',
          // 用途：薇珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vay, bir de ek zar mı? Bu fırsatı hiç kaçırmam!',
          // 用途：薇珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Eyvah, yola muz kabuğu kim bıraktı? Bu hesabı yazdım!',
          // 用途：薇珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ha, büyük olay tüm hesapları altüst etti, iş kızıştı!',
          // 用途：薇珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'İyi eşyalarımı sırayla saklarım, şimdi tam zamanı!',
          // 用途：薇珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bir tur çay molası sorun değil, aradaki mesafeyi ölçerim.',
          // 用途：薇珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tık— ilk varış kayda geçti! Bu akşam birincilik bende!',
        },
        male: {
          // 用途：米昂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Şey... taşları ve kartları dizdim. İyi oyunlar.',
          // 用途：米昂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Aa, rüzgâr beni birden çok itti, tempoya yetişemiyorum.',
          // 用途：米昂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Şey, ek zar hakkı kazandım... Bir kez daha atayım bari.',
          // 用途：米昂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Eyvah, kayıp birkaç adım geriledim... Daha dikkatli olmalıyım.',
          // 用途：米昂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Herkesin yeri bir anda değişti, ortalık epey şenlendi.',
          // 用途：米昂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Kusura bakma, elimdeki bu eşyayı burada kullanmak istiyorum.',
          // 用途：米昂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molasında biraz su içip kafamı toparlayayım.',
          // 用途：米昂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Aa, bitişi ilk ben mi geçtim? Ellerim biraz ısındı.',
        },
      },
      research: {
        female: {
          // 用途：芙缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Vay, sürpriz kareler ve eşyalar ne ilginç! Hadi başlayalım!',
          // 用途：芙缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Bak bak, bu hızlanmayla ne uzağa uçtum! Müthiş bir etki!',
          // 用途：芙缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vay, yine ek zar açıldı! Bugün şans eğrim tavan yaptı!',
          // 用途：芙缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ha? Muzla bu kadar mı kayılıyor? Mesafeyi not almalıyım!',
          // 用途：芙缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vay, ani parti olayı her şeyi karıştırdı! Sırada ne var?',
          // 用途：芙缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Bu eşyanın sahadaki etkisini test ediyorum, iyi izleyin!',
          // 用途：芙缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molası harika oldu, az önceki verileri deftere yazayım.',
          // 用途：芙缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Harika! Sugoroku deneyi tam başarı, bitişi ilk ben geçtim!',
        },
        male: {
          // 用途：伊珞双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hmm, bu Sugoroku’da yüksek rastgele dağılımı inceleyeyim.',
          // 用途：伊珞双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tek hamlede bu kadar ilerlemek, beklenen kazanç çok yüksek.',
          // 用途：伊珞双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Sonuç üst aralıkta kaldı. Ek zar hakkımı kullanıyorum.',
          // 用途：伊珞双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tuhaf, kayma olasılığı düşüktü ama tam bana denk geldi.',
          // 用途：伊珞双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bir dakika, tüm sıralama değişti. Durumu yeniden hesaplayayım.',
          // 用途：伊珞双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Mevcut mesafeye göre bu eşyayı şimdi açmak en uygun hamle.',
          // 用途：伊珞双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bir tur beklemek iyi oldu, kalan kareleri hesaplarım.',
          // 用途：伊珞双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Heh, rastgelelik ne kadar artsa da hesabım yine tuttu.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hey, Sugoroku dediğin gönül rahatlığıyla oynanır! Başlayalım!',
          // 用途：赛琳双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vay, rüzgârla koca mesafe kaptım! Bu adım gerçekten kârlı!',
          // 用途：赛琳双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Haha, şans kapıyı çaldı, ek zar geldi! Devam edelim!',
          // 用途：赛琳双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Vay, yola muz tuzağı kim kurdu? Az kalsın tepetaklak oluyordum!',
          // 用途：赛琳双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, bu olay ortalığı karıştırdı, pazar yerinden canlı!',
          // 用途：赛琳双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'İyi mal erkenden çıkarılır! Şu eşyama bir bakın bakalım!',
          // 用途：赛琳双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bir bardak çay vakit kaybettirmez, liderliği yine alırım!',
          // 用途：赛琳双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, ilk ben geçtim! Bugün masada harika eğlendik!',
        },
        male: {
          // 用途：洛缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bugün terazi kenarda, Sugoroku zarlarıyla şans ölçelim.',
          // 用途：洛缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rüzgârı arkama alıp epey ilerledim; doğrusu zarar etmedim.',
          // 用途：洛缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Heh, şans akıyor. Çekinmeden bir kez daha atayım.',
          // 用途：洛缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Heh, muza basıp birkaç kare kaydım; hiç beklemiyordum.',
          // 用途：洛缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Rüzgâr tüm masayı karıştırdı, yeni açılış sayalım gitsin.',
          // 用途：洛缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Yenimde sakladığım güzel bir eşyam var, buyurun görün.',
          // 用途：洛缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Acelem yok, ben çay molasında yudumlayayım, siz buyurun.',
          // 用途：洛缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ağırdan gidip ilk vardım. Bir gün çay eşliğinde konuşuruz.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hıh, canım çektiğinden değil, yolum düştü diye oynuyorum!',
          // 用途：茜梨双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Hıh, rüzgâr öne attı işte! Hiç de böbürlenmiyorum!',
          // 用途：茜梨双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bir ek zar daha! Şansım zaten her zaman böyle iyi!',
          // 用途：茜梨双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hey! Ayağımın dibine muzu kim attı? Bilerek yaptın değil mi!',
          // 用途：茜梨双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ne oluyor ya, ortalık karıştı! Beni geride bırakamazsın!',
          // 用途：茜梨双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'İyi bak, bu eşyayı açıyorum! Sonra mızmızlanmak yok!',
          // 用途：茜梨双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Hıh, canım çay istedi diye durdum, yorulduğumdan değil!',
          // 用途：茜梨双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Birincilik tabii ki benim! Rövanş istersen her zaman varım!',
        },
        male: {
          // 用途：奥林双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Söz verdiğim Sugoroku macerası başlıyor. Ağırdan atalım.',
          // 用途：奥林双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rüzgâr beni ileri taşıdı, bu etap gerçekten pek huzurlu.',
          // 用途：奥林双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Şansım iyi, bir zar hakkım daha var. Devam edelim.',
          // 用途：奥林双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ayağım kayıp birkaç adım geriledim. Sorun değil, yetişirim.',
          // 用途：奥林双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Beklenmedik olay herkesi neşelendirdi, hoş bir sürpriz oldu.',
          // 用途：奥林双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Elimdeki bu eşyayı kullanayım, umarım tempomu dengeler.',
          // 用途：奥林双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molasında bir tur durmak güzel, herkesle sohbet ederiz.',
          // 用途：奥林双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Herkesle neşeyle bitirmek birinci olmaktan bile güzel.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Yıldızlar beni Sugoroku diyarına çağırdı! Macera başlasın!',
          // 用途：妮娅双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Yıldız rüzgârı büyüsü! Gökkuşağı köprüsünü tek hamlede aştım!',
          // 用途：妮娅双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Yıldız ışığı yine parladı! İkinci zar büyüsünü açıyorum!',
          // 用途：妮娅双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Vaaay! Muz tuzağında kaydım, kaymazlık büyüsünü unuttum!',
          // 用途：妮娅双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Kaos yıldız rüzgârı esti! Kader çarkları hızla dönüyor!',
          // 用途：妮娅双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Uyuyan sihirli eşya kartı, çağrıma uy ve ortaya çık!',
          // 用途：妮娅双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Yıldız büyücüsüne de mana lazım... Tatlı çayla bir tur mola.',
          // 用途：妮娅双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Zirve yıldız büyücüsünün! ...Planın ardında kızarmadım!',
        },
        male: {
          // 用途：赫曼双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tavşancığı masanın köşesine oturttum, Sugoroku’ya başlayalım.',
          // 用途：赫曼双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Vay, gökkuşağı rüzgârıyla süzüldüm, pembe kurdele gibi!',
          // 用途：赫曼双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Aa, usulca attım ek zar çıktı! Ne tatlı bir sürpriz!',
          // 用途：赫曼双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ah, koca ayaklarım kayıp geriledi, tavşancık da endişelendi.',
          // 用途：赫曼双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Rüzgâr herkesi savurdu, çiftlik şenliği gibi pek neşeli.',
          // 用途：赫曼双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Ben de usulca bir eşya kartı açayım, umarım işe yarar.',
          // 用途：赫曼双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molası tam oldu, tavşancıkla bitki çayı içip dinlenelim.',
          // 用途：赫曼双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Bitişi ilk ben mi geçtim... Sevinçten gözlerim doldu.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Çın-çın— çocuk değilim ben! Müdür de Sugoroku oynayacak!',
          // 用途：蜜可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tam gaz ileri! Bu rüzgâr yükselişi satış rekorundan iyi!',
          // 用途：蜜可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vay, yine ek zar! Müdürün şansı bugün zirvede!',
          // 用途：蜜可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hıh! Müdüre kim muz atmaya cesaret etti? Haksızlık bu!',
          // 用途：蜜可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vay, tüm masa karıştı! Bu piyasa dalgası acayip heyecanlı!',
          // 用途：蜜可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Çın-çın! Müdürün as eşya kartı resmen sahneye çıktı!',
          // 用途：蜜可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molasında tatlı süt içeyim, sonraki tur yine birinciyim!',
          // 用途：蜜可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Müdür rahatça bitişi geçti! Kutlama çıngırağını çalın!',
        },
        male: {
          // 用途：克洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cep saati sıfırlandı. Bu Sugoroku’nun dalgalanmasını ölçelim.',
          // 用途：克洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Gözlüğümü düzelttim— bu rüzgâr mesafesinin primi hayli yüksek.',
          // 用途：克洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ek zar açıldı. Bu turun kazanma beklentisi bana eğiliyor.',
          // 用途：克洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Kayarak birkaç kare kaybettim... parkur riskini azımsamışım.',
          // 用途：克洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ani olay tüm dağılımı sıfırladı, hemen yeniden değerleyeyim.',
          // 用途：克洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Bu eşyayı tam zamanında kullanmak en kârlı karar.',
          // 用途：克洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bir tur mola iyidir, bu arada rakiplerin farkını hesaplarım.',
          // 用途：克洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'İlk ben vardım. Gözlüğümü düzelttim; hesabım yine tuttu.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Yol uzun, son kareye dek benimle gel nolur.',
          // 用途：罗莎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Rüzgâr beni sana itiyor. Fazla hızlı kaçma.',
          // 用途：罗莎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bir daha atıyorum! Benim için mi diledin?',
          // 用途：罗莎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Kaydım… Bir kez dönüp baksan acım geçer.',
          // 用途：罗莎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Yerler karıştı. Olsun, seni yine bulurum.',
          // 用途：罗莎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Bu eşyayı uzun zamandır bugün için sakladım.',
          // 用途：罗莎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bir tur dinleneyim, zar atışını seyredeyim.',
          // 用途：罗莎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'İlk ben vardım! Burada beklerim, hiç gitmem.',
        },
        male: {
          // 用途：卢西双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hesaplanmaz mı? Öyleyse gülüşümle kazanırım.',
          // 用途：卢西双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Arka rüzgâr. Hava bile benimle iyi geçinir.',
          // 用途：卢西双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bir zar daha mı? Geri çevirmek ayıp olur.',
          // 用途：卢西双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Kaydım. Az önce gizlice güleni not ettim.',
          // 用途：卢西双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Her yer karıştı. Bulanık suda net görürüm.',
          // 用途：卢西双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Bu eşyayı epey sakladım, tam sırası geldi.',
          // 用途：卢西双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay içeyim. Siz gidin, tarzınızı izleyeyim.',
          // 用途：卢西双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'İlk vardım. Yolda tesadüf çoktu, alınmayın.',
        },
      },
      house: {
        female: {
          // 用途：琪珂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sugoroku’ya bayılırım! Muz kabukları hazır!',
          // 用途：琪珂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Hücum! Arka kapıdan sıvıştım, kimse görmedi!',
          // 用途：琪珂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Bir zar daha! Zarı bile kendime çektim!',
          // 用途：琪珂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ay, kaydım! Bu numara benim uzmanlığımdı!',
          // 用途：琪珂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Herkesin yeri değişti! Vallahi ben yapmadım!',
          // 用途：琪珂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'İzle! Bu eşyayı fiyongumda saklıyordum!',
          // 用途：琪珂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molası! Kimin çayına biber attım, bil!',
          // 用途：琪珂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Eve ilk ben geldim! Kapı anahtarı da benim!',
        },
        male: {
          // 用途：诺恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sugoroku. Yolda muz kabuğu çıksa şaşırmam.',
          // 用途：诺恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Arka rüzgâr. Nihayet bir şey işime yaradı.',
          // 用途：诺恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ek zar mı? Önce zar normal mi bir bakayım.',
          // 用途：诺恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Kaydım. Bu yolu kim yaptı, çıkıp konuşsun.',
          // 用途：诺恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Herkes yer değişti. Tamam, böyle olacaktı.',
          // 用途：诺恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Eşya kullanayım. Cepte anahtara yer kalmadı.',
          // 用途：诺恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Bir tur mola. Sandalye iyi, duvara bakmıyor.',
          // 用途：诺恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'İlk vardım. Rota net olunca boşuna dönülmez.',
        },
      },
      robot: {
        female: {
          // 用途：穗序双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Birim Ekin yerini aldı. Sugoroku yarış protokolü yüklendi.',
          // 用途：穗序双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Hızlanma etkisi tespit edildi. Konum ilerlemesi büyük arttı.',
          // 用途：穗序双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Zar bonusu doğrulandı. Ek zar yetkisi etkinleştirildi.',
          // 用途：穗序双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Uyarı: Kayma cezası tetiklendi. Birim konumu geri çekildi.',
          // 用途：穗序双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Genel rastgele olay algılandı. Tüm konumlar yeniden eşlendi.',
          // 用途：穗序双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Eşya kartı komutu iletildi. Hedef etki uygulanıyor.',
          // 用途：穗序双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Çay molası karesine girildi. Sonraki tur hareketi askıda.',
          // 用途：穗序双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Yarış bitti, Ekin ilk sırada. Duygu modülü: memnun.',
        },
        male: {
          // 用途：衡尺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Birim Ölçer çevrimiçi. Sugoroku parkuru doğrulandı, hazır.',
          // 用途：衡尺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Hızlandırma kanalına bağlanıldı. Mesafe artışı doğrulandı.',
          // 用途：衡尺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Yüksek zar ödülü algılandı. Ek zar komutu sıraya alındı.',
          // 用途：衡尺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Kayma gerilemesi kaydedildi. Engel kaçınma güncellenecek.',
          // 用途：衡尺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Rastgele olay dalgası onaylandı. Konum matrisi güncellendi.',
          // 用途：衡尺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Envanter eşyası çağrıldı. Taktik destek modülü aktif.',
          // 用途：衡尺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Mola karesine ulaşıldı. Tek turluk bekleme programı etkin.',
          // 用途：衡尺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Parkur tamamlandı, Ölçer 1. sırada. Tanı sonucu: mutlu.',
        },
      },
    },
  },
  reversi: {
    lobby: {
      // 用途：黑白棋开局配置先手分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      firstMoveLabel: 'İlk Hamle',
      // 用途：黑白棋开局配置玩家先手按钮，兼用于统计窗口分类战绩名称（宽 132px，15px 字）｜上限：全角 8／半角 16
      playerFirst: 'Ben Başlarım',
      // 用途：黑白棋开局配置对手先手按钮，兼用于统计窗口分类战绩名称（宽 132px，15px 字）｜上限：全角 8／半角 16
      opponentFirst: 'Rakip Başlar',
    },
    styles: {
      // 用途：黑白棋同桌伙伴棋风标签：偏重多翻子（宽 56px，12px 字）｜上限：全角 4／半角 8
      aggressive: 'Hücum',
      // 用途：黑白棋同桌伙伴棋风标签：偏重占角与稳定子（宽 56px，12px 字）｜上限：全角 4／半角 8
      cautious: 'Temkinli',
      // 用途：黑白棋同桌伙伴棋风标签：兼顾行动力与局势（宽 56px，12px 字）｜上限：全角 4／半角 8
      balanced: 'Dengeli',
    },
    difficulty: {
      // 用途：黑白棋同桌伙伴棋力档位 1 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d1: 'Acemi',
      // 用途：黑白棋同桌伙伴棋力档位 2 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d2: 'Orta',
      // 用途：黑白棋同桌伙伴棋力档位 3 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d3: 'Uzman',
      // 用途：黑白棋同桌伙伴棋力档位 4 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d4: 'Usta',
    },
    table: {
      // 用途：黑白棋牌桌上玩家头像的对话气泡：轮到玩家落子｜上限：全角 16／半角 30
      yourTurn: 'Hamle sırası sende',
      // 用途：黑白棋牌桌上玩家头像的对话气泡：触屏第一次点格子显示预览后，提示再点同一格落子｜上限：全角 16／半角 30
      tapAgainHint: 'Koymak için tekrar dokun',
      // 用途：黑白棋棋盘席位标签：执黑一方，兼作先手标注的 {color}（宽 56px，12px 字）｜上限：全角 4／半角 8
      blackSide: 'Siyah',
      // 用途：黑白棋棋盘席位标签：执白一方（宽 56px，12px 字）｜上限：全角 4／半角 8
      whiteSide: 'Beyaz',
      // 用途：黑白棋棋盘席位角落的棋子数徽标，{n} 为 0–64（宽 56px，11px 字）｜上限：全角 5／半角 9
      discCount: '{n} taş',
      // 用途：黑白棋棋盘玩家角色气泡第一人称台词：无处可下跳过回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      passSelf: 'Oynayacak yerim yok, bu tur pas geçiyorum.',
      // 用途：放弃黑白棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Mevcut Reversi oyunundan çıkıp Oyun Kulübü’ne dönülsün mü?',
      // 用途：黑白棋开局仪式横幅主标题（宽 280px，30px 字）｜上限：全角 9／半角 16
      matchStartBanner: 'Oyun Başlıyor',
      // 用途：黑白棋开局仪式横幅副标题先手标注，{color} 为执黑一方标签（宽 280px，13px 字）｜上限：全角 21／半角 39
      firstTurnTag: '{color} başlar',
      // 用途：黑白棋平局时棋盘上方的终局横幅标题（宽 280px，24px 字）｜上限：全角 11／半角 21
      drawBanner: 'Oyun Berabere',
    },
    rulesModal: {
      // 用途：黑白棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Reversi Kuralları',
      // 用途：黑白棋规则弹窗段落小标题：落子与翻面（宽 260px，15px 字）｜上限：全角 17／半角 31
      placeTitle: 'Taş Koyma ve Çevirme',
      // 用途：黑白棋规则弹窗正文：落子与翻面说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      placeBody: 'Siyah başlar. Yatay, dikey veya çapraz sıkıştırılan tüm rakip taşlar kendi rengine döner.',
      // 用途：黑白棋规则弹窗段落小标题：无处可下（宽 260px，15px 字）｜上限：全角 17／半角 31
      passTitle: 'Hamle Yoksa',
      // 用途：黑白棋规则弹窗正文：无处可下说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      passBody: 'Geçerli kare yoksa tur otomatik pas geçilir. İki taraf da oynayamazsa oyun biter.',
      // 用途：黑白棋规则弹窗段落小标题：抢占四角（宽 260px，15px 字）｜上限：全角 17／半角 31
      cornerTitle: 'Köşeleri Kap',
      // 用途：黑白棋规则弹窗正文：抢占四角说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      cornerBody: 'Köşedeki taşlar asla çevrilmez ve komşu taşları korur. Fırsat bulunca önce köşeyi kap.',
      // 用途：黑白棋规则弹窗段落小标题：分出胜负（宽 260px，15px 字）｜上限：全角 17／半角 31
      finishTitle: 'Kazananı Belirleme',
      // 用途：黑白棋规则弹窗正文：分出胜负说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      finishBody: 'Oyun sonunda tahtada daha çok taşı olan kazanır; taş sayıları eşitse berabere biter.',
    },
    result: {
      // 用途：黑白棋终局排行各席位的棋子数，{n} 为 0–64（宽 96px，13px 字）｜上限：全角 7／半角 13
      discCount: '{n} taş',
      // 用途：黑白棋平局时终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
      drawTitle: 'Berabere',
      // 用途：黑白棋平局时双方的名次徽章，代替冠军徽章（宽 88px，12px 字）｜上限：全角 7／半角 13
      drawTag: 'Eşitlik',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tahtayı sildim, acelemiz yok, sakince oynayalım.',
          // 用途：露斐黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bak, bu köşeyi epeydir bekliyordum, sonunda aldım.',
          // 用途：露斐黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Bu sırayı tek hamlede topladım, tertemiz oldu.',
          // 用途：露斐黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Eyvah, yeni düzenlediğim sırayı dağıttın!',
          // 用途：露斐黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Oynayacak yerim kalmadı, sıra yine sende.',
          // 用途：露斐黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Şimdilik taşlarım önde, sakın acele etme.',
          // 用途：露斐黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Geride kaldım, sırayı baştan planlamalıyım.',
          // 用途：露斐黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Bu eli ben kazandım! Orta oyundaki hamlelerin çok iyiydi.',
        },
        male: {
          // 用途：维诺黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Altmış dört kareyi kontrol ettim, sorun yok. Başlayalım.',
          // 用途：维诺黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşe taşı çevrilmez, önce bu kareyi güvenceye alayım.',
          // 用途：维诺黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Beklediğimden çok taş döndü, sayıyı bir doğrulayayım.',
          // 用途：维诺黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'İsabetli bir hamleydi, düzenimi yeniden kurmalıyım.',
          // 用途：维诺黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'İki kez kontrol ettim, oynayabileceğim kare yok.',
          // 用途：维诺黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Sayıca öndeyim ama sonuca varmak için henüz erken.',
          // 用途：维诺黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Geride kaldım. Önceki hamlelerimde hata vardı, kabul.',
          // 用途：维诺黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sayımı tamamladım, kazanan benim. Keyifli bir oyundu.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rahat mısınız? Minder yumuşaksa oyuna başlayalım.',
          // 用途：瑟菈黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bu köşe pek sakin, önce buraya yerleşeyim.',
          // 用途：瑟菈黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Kusura bakmayın, bu taşları kendi tarafıma aldım.',
          // 用途：瑟菈黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Aman, bir çırpıda ne çok taşımı aldınız, iyi bakın.',
          // 用途：瑟菈黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Bu tur koyacak yerim yok, lütfen siz buyurun.',
          // 用途：瑟菈黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Biraz öndeyim, çayınızı yudumlayıp rahatça düşünün.',
          // 用途：瑟菈黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Çok güzel oynuyorsunuz, daha dikkatli olmalıyım.',
          // 用途：瑟菈黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Nezaketinizle ben kazandım. Acıktınız mı, ikram getireyim.',
        },
        male: {
          // 用途：斐洛黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hey, Reversi için doğru adrestesin, bu işin ustasıyım!',
          // 用途：斐洛黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Şu köşeye bak, sence de harika bir hamle değil mi?',
          // 用途：斐洛黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Gelin bakalım, hepsi benim tarafa! Şu manzaraya bak!',
          // 用途：斐洛黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Vay, elin ne ağırmış! Seni hafife almamalıymışım!',
          // 用途：斐洛黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Cidden koca tahtada bana tek kare bile kalmadı mı?',
          // 用途：斐洛黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Şu an öndeyim! İstersen sana birkaç tüyo vereyim!',
          // 用途：斐洛黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Erken sevinme, asıl planımı daha yeni açacağım!',
          // 用途：斐洛黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, kazanan benim! Gel, şu usta hamlemi anlatayım!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Siyah kuzu, beyaz kuzu gibi taşlar! Hadi oynayalım!',
          // 用途：米绒黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Hihi, kuzucuğu köşeye aldım, kimse çeviremez artık!',
          // 用途：米绒黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Vay, bir sürü taş bana koştu, tam bir kuzu sürüsü!',
          // 用途：米绒黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Aa, taşlarım hep seninle gitti, geri ver onları!',
          // 用途：米绒黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Hı, koyacak yer yok mu? Kuzucukla seni bekleyeyim.',
          // 用途：米绒黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Bak bak, benim taşlarım seninkilerden çok daha fazla!',
          // 用途：米绒黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Taşlarım azalıyor... Kuzucuk, bana bir fikir ver!',
          // 用途：米绒黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Yaşasın, kazandım! Kuzucuk, çimenlerde koşup kutlayalım!',
        },
        male: {
          // 用途：塔珀黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Gel otur, hayvanları yemledim, dilediğimizce oynarız.',
          // 用途：塔珀黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bu köşe sağlam, duvara yaslanıp rahatça dursun.',
          // 用途：塔珀黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Oho, sürü gibi hep birden benim ağıla döndüler.',
          // 用途：塔珀黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Vay, koca sürüyü dağıttın. Acele yok, geri toplarım.',
          // 用途：塔珀黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Yer yoksa ne güzel, biraz soluklanayım. Sen oyna.',
          // 用途：塔珀黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Saydım da benim taraf biraz daha kalabalık gibi, iyi.',
          // 用途：塔珀黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Biraz gerideyim. Olsun, yavaş yürüyen de varır.',
          // 用途：塔珀黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, ben mi kazandım? Gel, sıcak süt ikram edeyim.',
        },
      },
      field: {
        female: {
          // 用途：莉芙黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tahta yemyeşil, yeni yeşeren tarla gibi. Başlayalım.',
          // 用途：莉芙黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşe pek sağlam, taşım burada kök salabilir.',
          // 用途：莉芙黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Ne güzel, tek hamlemle bütün bir sıra renk değiştirdi.',
          // 用途：莉芙黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Yeni ektiğim o bölüm bir anda gidiverdi...',
          // 用途：莉芙黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Şu an koyacak yerim yok, sakince bekleyeyim.',
          // 用途：莉芙黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Taşlarım yavaş yavaş çoğaldı, biraz öne geçmişim.',
          // 用途：莉芙黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Benim taraf seyrelmiş, özenle yeniden ekmeliyim.',
          // 用途：莉芙黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazanmışım! Kare kare özenle oynayınca hasat geliyor.',
        },
        male: {
          // 用途：芮可黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ne yem harcar ne yağ, hesaplı oyun. Hadi bakalım.',
          // 用途：芮可黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bu köşe bereketli yer, kaptım mı bir daha bırakmam.',
          // 用途：芮可黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tek taşla bu kadar kazanç, bayağı kârlı çıktı!',
          // 用途：芮可黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Tüh, bir anda ne çok gitti! İçim cız etti.',
          // 用途：芮可黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Koyacak yer yok, bu tur boşa gitti, yazık oldu.',
          // 用途：芮可黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Öndeyim ama idareli oynamalı, gevşemeye gelmez.',
          // 用途：芮可黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Epey zarar ettim, taş taş geri kazanmam gerek.',
          // 用途：芮可黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazandım, tek taş bile ziyan olmadı. Sen de iyiydin.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '...Tahta çok sakin. Sevdim, başlayalım.',
          // 用途：诺珥黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: '...Köşe en sağlam yer. Önce ben aldım.',
          // 用途：诺珥黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: '...Çok taş döndü. İki kez saydım.',
          // 用途：诺珥黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: '...Koca bir kısım çöktü. Çok iyi oynadın.',
          // 用途：诺珥黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: '...Önümde yol kalmadı. Sen devam et.',
          // 用途：诺珥黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: '...Taşlarım biraz fazla. Hâlâ dikkat etmeliyim.',
          // 用途：诺珥黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: '...Gerideyim. Sorun değil, başka yol bulurum.',
          // 用途：诺珥黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '...Kazandım. Bir daha yine oynamak isterim.',
        },
        male: {
          // 用途：赛穆黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hamle öncesi etrafı iyi süz. Bu kural tahtada da geçerli.',
          // 用途：赛穆黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşedeki dayanağı kurdum, artık hat daha sağlam.',
          // 用途：赛穆黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Bu hattı açtım, bütün sıra bana geçti.',
          // 用途：赛穆黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Bu kısmı iyi tahkim edemedim, tek hamlede aldın.',
          // 用途：赛穆黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'İleride geçerli yer yok, olduğum yerde beklerim.',
          // 用途：赛穆黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Şimdilik öndeyim. Asıl şimdi gevşememek gerek.',
          // 用途：赛穆黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Durum aleyhime, önce kenar hattını sağlama alayım.',
          // 用途：赛穆黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Bu eli ben aldım. Cesur oynadın, bir dahakine köşeye bak.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Reversi ha? Başlayalım! Bugün seni altüst edeceğim!',
          // 用途：缇澜黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Kaptım! Bu köşeyi gözüme kestirmiştim, artık benim!',
          // 用途：缇澜黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Haha, tek ağda hepsini çektim! Kaç taşın kaldı?',
          // 用途：缇澜黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Vay be, ne sert hamleydi! Artık ciddileşiyorum!',
          // 用途：缇澜黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ne, oynayacak yerim yok mu? Daha hızımı almıştım!',
          // 用途：缇澜黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Öndeyim! Biraz gayret etmezsen limana ilk ben varırım!',
          // 用途：缇澜黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Geri düşmek ne ki, sonradan kopup gelmek benim işim!',
          // 用途：缇澜黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazandım, ne keyif! İyi direndin, rövanşa var mısın?',
        },
        male: {
          // 用途：泊恩黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hey, taşlarımı deniz tutar, yavaş çevirirsen sevinirim.',
          // 用途：泊恩黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Demir attım! Köşedeki taşımı dalga bile oynatamaz.',
          // 用途：泊恩黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Vay be, bu dalgayla bütün sıra benim tekneye bindi.',
          // 用途：泊恩黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hay aksi, koca mürettebatı kendi tarafına çektin!',
          // 用途：泊恩黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Yanaşacak iskele yok, açıkta bir tur daha süzüleyim.',
          // 用途：泊恩黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Benim tekne epey doldu, senin taraf biraz tenhalaştı mı?',
          // 用途：泊恩黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Dert etme, balık için gün boyu bekleyen adamım ben.',
          // 用途：泊恩黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hey, kazandım! Şaka bir yana, avuçlarım epey terledi.',
        },
      },
      processing: {
        female: {
          // 用途：芮塔黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kareler tam ölçüde, pürüz yok, hadi hemen başlayalım!',
          // 用途：芮塔黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşe parçasını ilk ben kestim, elini çabuk tutan kapar!',
          // 用途：芮塔黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tamamdır, tek kesikte bütün sıra! İşte hız budur!',
          // 用途：芮塔黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Tüh, yeni dizdiğim parçaları tamamen ters çevirdin!',
          // 用途：芮塔黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Oynayacak yerim yok mu? Peki, çabuk oyna, bekliyorum.',
          // 用途：芮塔黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Taşım daha çok, işim senden bayağı ileride!',
          // 用途：芮塔黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Geri mi düştüm? Hah, sorun kenarda, hemen onarıyorum.',
          // 用途：芮塔黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tamamdır, kazandım! Cesursun ama bir ölçüyü eksik aldın.',
        },
        male: {
          // 用途：柯斐黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Adım adım gidelim, emin olamadığın kareye sakince bak.',
          // 用途：柯斐黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşeye sağlam bir temel attım, yapı kolay dağılmaz.',
          // 用途：柯斐黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Bak, iki ucu birleştirince ortası kendiliğinden oturdu.',
          // 用途：柯斐黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ne temiz söktün orayı, baştan yeniden birleştirmeliyim.',
          // 用途：柯斐黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Elimin değeceği yer yok, önce senin hamleni göreyim.',
          // 用途：柯斐黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Birkaç taş öndeyim, önceki adımları sağlam attım.',
          // 用途：柯斐黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Acele etme, bunu kendime diyorum. Yavaşça toparlarım.',
          // 用途：柯斐黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Bu işi bitirdik, kazanan benim. Birkaç hamlen ustacaydı.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ellerini yıkadın değil mi? Öyleyse buyur, başlayalım.',
          // 用途：塞菈黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşeyi önce ben temizledim, bu kare bana ait.',
          // 用途：塞菈黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Bu sıra sonunda tek renk oldu, bakması çok ferah.',
          // 用途：塞菈黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Yeni düzenlediğim kısmı... gerçekten bozmaya kıydın.',
          // 用途：塞菈黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Bana uygun bir kare kalmamış, şimdilik bekleyeyim.',
          // 用途：塞菈黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Taşlarım daha fazla, tahta da gözüme hoş göründü.',
          // 用途：塞菈黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ortalık biraz karıştı, kenardan başlayıp toparlayayım.',
          // 用途：塞菈黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazandım. Fena değildin, taşları da düzgün koydun.',
        },
        male: {
          // 用途：诺铎黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Basit görünür ama asıl ustalık son hamlededir, iyi bak.',
          // 用途：诺铎黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Hıh, işten anlayan bu köşenin kıymetini hemen bilir.',
          // 用途：诺铎黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tek çekiçte bütün sıra renk değiştirdi, işte böyle!',
          // 用途：诺铎黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hıh, kıvamlı bir hamle yaptın. Artık acımam.',
          // 用途：诺铎黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Yer yok mu? İyi demir de tav bekler, bir tur beklerim.',
          // 用途：诺铎黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Öndeyim ama işin kalitesi ocaktan çıkınca belli olur.',
          // 用途：诺铎黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Birkaç taş geri düşmek ne ki, asıl maharet sonda çıkar.',
          // 用途：诺铎黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, kazanan benim! Bu tekniği öğrenmek istersen öğretirim.',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tık— altmış dört kare. Bakalım kaçını kapabileceksin?',
          // 用途：薇珀黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşeyi depoya aldım, mührü bastım, kimse taşıyamaz!',
          // 用途：薇珀黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tık-tık— vay, sayacım bile hızıma zor yetişiyor!',
          // 用途：薇珀黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Helal olsun, tek hamlede yarım rafı boşalttın!',
          // 用途：薇珀黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Boş yer yok mu? Depoda ilk kez mal koyacak yer bulamadım.',
          // 用途：薇珀黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Hesapta ben öndeyim, farkı söylememi ister misin?',
          // 用途：薇珀黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bende açık çıktı. Merak etme, hesabı kapatmasını bilirim.',
          // 用途：薇珀黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sayım bitti, kazandım! Bu faturayı adına yazdım.',
        },
        male: {
          // 用途：米昂黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Şey... biraz yavaş oynarım, acele etmezsen sevinirim.',
          // 用途：米昂黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşe yerleri iyi bilirim, taş burada hiç devrilmez.',
          // 用途：米昂黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Aa, bir anda ne çok döndü, saymaya yetişemedim.',
          // 用途：米昂黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'O sırayı yeni dizmiştim... yok, sorun değil.',
          // 用途：米昂黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Kusura bakma, oynayabileceğim bir yer kalmamış gibi.',
          // 用途：米昂黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Şey, birkaç taş öndeyim sanki... yanlış mı saydım?',
          // 用途：米昂黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Epey azaldım... olsun, tek tek geri toplayayım.',
          // 用途：米昂黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Üç kez saydım, gerçekten de ben kazanmışım.',
        },
      },
      research: {
        female: {
          // 用途：芙缇黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tek taşla koca sıra dönüyor, ne harika! Hemen deneyelim!',
          // 用途：芙缇黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşeyi kaptım! Köşeler niye dönmüyor ki? Not almalıyım!',
          // 用途：芙缇黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Vay, zincirleme tepki! Bak bak, hepsi renk değiştirdi!',
          // 用途：芙缇黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Aa, oraya koymak nereden aklına geldi? Bana da öğret!',
          // 用途：芙缇黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ha, tek geçerli karem yok mu? Ne nadir bir durum!',
          // 用途：芙缇黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Taşlarım arttı! Demek bu hipotez doğru yolda!',
          // 用途：芙缇黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Geri düştüm... Acaba hangi varsayımda hata yaptım?',
          // 用途：芙缇黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazandım! Dur, önce bu hamleleri deftere geçireyim!',
        },
        male: {
          // 用途：伊珞黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hmm, bu oyunun dallanmasını çözemedim. Senden öğreneyim.',
          // 用途：伊珞黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Aldığım köşe bir daha değişmez; ender kesin sonuçlardan.',
          // 用途：伊珞黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Heh, iki ucu sıkıştırdım, ortadaki sonuç kendiliğinden döndü.',
          // 用途：伊珞黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Dur, bu hamleyi atlamışım. Dayanağın neydi?',
          // 用途：伊珞黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Tuhaf, bütün tahtayı taradım, tek uygun kare yok.',
          // 用途：伊珞黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Çoğunluk bende ama örneklem henüz kesin hükme yetmez.',
          // 用途：伊珞黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Taşım az. Yine de orta oyundaki sayı pek şey kanıtlamaz.',
          // 用途：伊珞黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Heh, sonuç tezimi doğruladı. Bir el daha sınayalım mı?',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tahta ortada, şartlar net; bilek hakkıyla yer kapalım!',
          // 用途：赛琳黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bu köşe işlek dükkân, ilk ben kiraladım gitti!',
          // 用途：赛琳黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Haha, tek seferde ne mal topladım, helal bana!',
          // 用途：赛琳黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Vay, öyle bir pazarlık yaptın ki kemiğime işledi!',
          // 用途：赛琳黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Tezgâh açacak yer yok mu? Kenarda bir soluklanayım.',
          // 用途：赛琳黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Açık konuşayım, şu an kârdayım; biraz hızlanmalısın.',
          // 用途：赛琳黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Azıcık zarar ne ki, gezmediğim pazar mı kaldı!',
          // 用途：赛琳黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, tertemiz kazandım! Bir dahakine sıra sende!',
        },
        male: {
          // 用途：洛缇黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Siyahla beyaz net; gördüğüm çoğu ticaretten daha dürüst.',
          // 用途：洛缇黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Acelem yok, iyi yere oturup manzarayı seyredeyim.',
          // 用途：洛缇黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Heh, sürümden kazanmak şu tahtada bile işliyor.',
          // 用途：洛缇黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Sert hamleydi, terazimin kefesi bile sarsıldı.',
          // 用途：洛缇黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Bu tur pazarlık edecek yer yok, sen önden buyur.',
          // 用途：洛缇黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Doğrusu biraz kârdayım, ama gerçekten azıcık.',
          // 用途：洛缇黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Birkaç taş kayıp dert değil; hesap yıl sonunda görülür.',
          // 用途：洛缇黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sağ olasın, ufak bir kazanç oldu. Çaylar benden.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hıh, sonunda geldin! Tahtayı senin için hazırlamadım ha!',
          // 用途：茜梨黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bu köşeyi ben kaptım, ters ters baksan da vermem!',
          // 用途：茜梨黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Benim marifetim değil, sen fazla açık bıraktın!',
          // 用途：茜梨黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hey! O kadarını niye çevirdin, birazını bana bırak!',
          // 用途：茜梨黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Sadece yer kalmadı işte! Çabuk oyna, laf etme!',
          // 用途：茜梨黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Öndeyim. İstersen seni bekleyeyim, ne dersin?',
          // 用途：茜梨黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Hıh, şimdilik biraz sevinmene izin veriyorum!',
          // 用途：茜梨黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazandım! Şey... sen de o kadar fena değildin.',
        },
        male: {
          // 用途：奥林黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bu sandalye daha rahat, buraya otur. Düşünüp öyle oyna.',
          // 用途：奥林黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bu köşeyi iyi koruyacağım, sonuna kadar değişmesin.',
          // 用途：奥林黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Bütün sıra bana geçti, hepsine iyi bakacağım.',
          // 用途：奥林黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'İnce düşünmüşsün, gerçekten çok güzel bir hamle.',
          // 用途：奥林黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Bu tur koyacak yerim yok, acele etmeden oyna.',
          // 用途：奥林黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Birkaç taş öndeyim. Oyun uzun, moralini bozma.',
          // 用途：奥林黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Gerideyim. Sonuna dek oynayacağıma söz verdim, bırakmam.',
          // 用途：奥林黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Bu eli ben aldım. Son kareye kadar eşlik ettiğin için sağ ol.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Işıkla karanlığın alanı açıldı! Meydan okumamı kabul et!',
          // 用途：妮娅黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Dört köşe mührünün birine yıldız damgamı bastım!',
          // 用途：妮娅黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Ters yüz ol, büyük büyü! ...Vay, gerçekten çok döndü!',
          // 用途：妮娅黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ih! Büyü çemberimi nasıl bozdun, bu kurallara aykırı!',
          // 用途：妮娅黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Manam anlık kesildi... yer bulamadığımdan değil ha!',
          // 用途：妮娅黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Gördün mü? Koca tahta çağrıma karşılık veriyor!',
          // 用途：妮娅黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Gerçek büyücüler asıl köşeye sıkışınca uyanır!',
          // 用途：妮娅黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Yıldız çemberim tamamlandı! ...Beni bir kez daha öv!',
        },
        male: {
          // 用途：赫曼黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Taşlar yuvarlak ve pek tatlı, incitmeden usulca koyayım.',
          // 用途：赫曼黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Bu köşe pek sıcak, tavşancığa yaptığım yuva gibi.',
          // 用途：赫曼黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Vay, bütün sıra çiçek gibi tek tek açılıverdi!',
          // 用途：赫曼黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ah, özenle dizdiğim kenar süsünü bozmuşsun...',
          // 用途：赫曼黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Taşım hiçbir yere sığmıyor, önce sen oyna lütfen.',
          // 用途：赫曼黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Öne geçmiş gibiyim... Tavşancık, kimseye söyleme.',
          // 用途：赫曼黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Hmm, benim taraf azalmış, özenle yamayıp toparlayayım.',
          // 用途：赫曼黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ben mi kazandım? Tavşancık, yeni bir kurdele bağlayalım.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Çın-çın, seans açıldı! Boyuma bakma, müdür çok iyidir!',
          // 用途：蜜可黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Altın köşe kapıldı! Müdür bu yere imzayı attı!',
          // 用途：蜜可黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tamamını devraldım! Bu sıra artık müdürün!',
          // 用途：蜜可黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Aaa, müdürün hisseleri çakıldı! Zararımı öde!',
          // 用途：蜜可黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Yer yok mu? Öyleyse müdür... müdür toplantı yapıyor!',
          // 用途：蜜可黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Müdür açık ara önde! Ekibime katılmak ister misin?',
          // 用途：蜜可黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Sadece azıcık düştü! Müdür hemen toparlayacak!',
          // 用途：蜜可黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Müdür kazandı! Başımı okşama, bana Sayın Müdür de!',
        },
        male: {
          // 用途：克洛黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Altmış dört kare, kısıtlı kaynak. Önce seni tartayım.',
          // 用途：克洛黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşe, sıfır riskli varlık. Hemen portföye ekledim.',
          // 用途：克洛黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tek taşla bütün sırayı çevirdim; getiri tatmin edici.',
          // 用途：克洛黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Tek hamlede bütçe aşıldı... çok kararlı teklif verdin.',
          // 用途：克洛黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Bu tur yatırım yapılacak alan yok, beklemede kalırım.',
          // 用途：克洛黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Kâğıt üstünde öndeyim; kapanış öncesi kesin kâr sayılmaz.',
          // 用途：克洛黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Şimdilik eksideyim ama sınır içi; pozisyonu güncellerim.',
          // 用途：克洛黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hesap kapandı, kazandım. Cep saatime göre süre de ideal.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bu oyunda sadece sen ve ben varız. Acele etme.',
          // 用途：罗莎黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşeyi kaptım, yanıma biraz daha yaklaşır mısın?',
          // 用途：罗莎黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Bak, hepsi benim yanıma gelmek istedi. Ya sen?',
          // 用途：罗莎黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Onları benden aldın… Olsun, sen yanımda kal yeter.',
          // 用途：罗莎黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Koyacak yerim yok, öyleyse seni izleyeyim.',
          // 用途：罗莎黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Senden öne geçtim. Sakın gitme, yetişmeni beklerim.',
          // 用途：罗莎黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bu kadar öne geçmen, seni hep hatırlayayım diye mi?',
          // 用途：罗莎黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazandım! Ödülüm olarak biraz daha yanımda otur.',
        },
        male: {
          // 用途：卢西黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Buyur. Reversi şans işi değil, tam bana göre.',
          // 用途：卢西黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Kusura bakma, bu köşeye epeydir göz koymuştum.',
          // 用途：卢西黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tesadüfe bak, az önceki hamlen bana köprü oldu.',
          // 用途：卢西黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Güzel hamle. Bunu görmediğimi itiraf edeyim.',
          // 用途：卢西黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Hamlem yok. Merak etme, beklemeyi iyi bilirim.',
          // 用途：卢西黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Birkaç taş öndeyim. Acele etme, asıl oyun sonra başlar.',
          // 用途：卢西黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Öne geçtin. Tadını çıkar, bu anlar sık gelmez.',
          // 用途：卢西黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Sağ olasın. Tereddüt edince kulağına dokunuyorsun, dikkat et.',
        },
      },
      house: {
        female: {
          // 用途：琪珂黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hihi, taşlar renk değiştirir, ben de! Dikkatli ol!',
          // 用途：琪珂黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşe benim! Sağlam mı diye vurup kontrol ettim!',
          // 用途：琪珂黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Hop— hepsi taraf değiştirdi! Taşların beni sevdi!',
          // 用途：琪珂黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Aa, pusu kurdun! O numara benim işimdi!',
          // 用途：琪珂黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Hiçbir yere giremiyorum! Oysa koca anahtarlık getirdim!',
          // 用途：琪珂黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Senden çoğum! İstersen avans vereyim... şaka yaptım!',
          // 用途：琪珂黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Hihi, kaybettim mi sandın? Gizli kozum duruyor!',
          // 用途：琪珂黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazandım! Az önceki şaşkın yüzüne bütün gün gülerim!',
        },
        male: {
          // 用途：诺恩黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Siyah ve beyaz, sade renkler. Nihayet göz yormayan bir şey.',
          // 用途：诺恩黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşeyi aldım. İki yönü kollamak yeter, zahmetsiz.',
          // 用途：诺恩黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Bütün sırayı çevirdim. Elim yoruldu ama değdi.',
          // 用途：诺恩黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Göz açıp kapayana kadar taşlarım el değiştirdi. Peki.',
          // 用途：诺恩黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Oynayacak yerim yok. Koca tahtada tek boş kapı bile yok.',
          // 用途：诺恩黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Öndeyim. Baştan diyeyim, böyle süreceğine kefil olmam.',
          // 用途：诺恩黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Gerideyim. En azından taşlar düzgün duruyor.',
          // 用途：诺恩黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kazandım. Bugün nadir de olsa bir iş plana uydu.',
        },
      },
      robot: {
        female: {
          // 用途：穗序黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Birim Ekin yerini aldı. Reversi protokolü yüklendi.',
          // 用途：穗序黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Köşe ele geçirildi. Taş durumu kalıcı kilitlendi.',
          // 用途：穗序黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Toplu çevirme tamamlandı. Birim taş sayısı hızla arttı.',
          // 用途：穗序黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Uyarı: Yoğun taş kaybı. Değerlendirme modeli yenileniyor.',
          // 用途：穗序黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Geçerli kare sayısı sıfır. Tur otomatik pas geçildi.',
          // 用途：穗序黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Taş sayısı önde. Kazanma olasılığı yükseliyor.',
          // 用途：穗序黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Taş sayısı geride. Takip moduna geçildi.',
          // 用途：穗序黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Oyun bitti, Ekin kazandı. Duygu modülü: memnun.',
        },
        male: {
          // 用途：衡尺黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Birim Ölçer çevrimiçi. 64 kare kalibre edildi, hazır.',
          // 用途：衡尺黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Hedef köşe sabitlendi. Yapısal kararlılık en üstte.',
          // 用途：衡尺黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Sıra çevirme işlemi bitti. Verim hedefin üzerinde.',
          // 用途：衡尺黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Büyük çaplı çevirme algılandı. Savunma güncelleniyor.',
          // 用途：衡尺黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Tarama bitti, uygun hamle yok. Ölçer bir tur beklemede.',
          // 用途：衡尺黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Sayı kıyaslaması: Ölçer önde. Mevcut strateji sürüyor.',
          // 用途：衡尺黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Sayı kıyaslaması: Ölçer geride. Dönüş rotası aranıyor.',
          // 用途：衡尺黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Final sayımı bitti, Ölçer kazandı. Tanı sonucu: gururlu.',
        },
      },
    },
  },
  oldMaid: {
    lobby: {
      // 用途：抽鬼牌开局配置神色线索分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      tellsLabel: 'Mimik İpucu',
      // 用途：抽鬼牌开局配置神色线索开启按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      tellsOn: 'Açık',
      // 用途：抽鬼牌开局配置神色线索关闭按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      tellsOff: 'Kapalı',
    },
    table: {
      // 用途：抽鬼牌牌桌按钮：打乱自己的手牌（宽 96px，15px 字）｜上限：全角 6／半角 11
      shuffle: 'Karıştır',
      // 用途：抽鬼牌牌桌按钮：手牌整理好，请对方来抽（宽 96px，15px 字）｜上限：全角 6／半角 11
      offer: 'Kart Sun',
      // 用途：抽鬼牌牌桌按钮：确认抽走选中的牌（宽 96px，15px 字）｜上限：全角 6／半角 11
      draw: 'Bunu Çek',
      // 用途：抽鬼牌牌桌按钮：玩家脱手后跳过剩余过程（宽 132px，15px 字）｜上限：全角 8／半角 16
      skipToResult: 'Sonuca Geç',
      // 用途：抽鬼牌牌桌席位角落的剩余张数徽标，{n} 为张数（宽 56px，11px 字）｜上限：全角 5／半角 9
      cardsLeft: '{n} kart',
      // 用途：抽鬼牌牌桌席位的脱手名次标签，{n} 为 1–3（宽 80px，11px 字）｜上限：全角 7／半角 13
      outTag: '{n}. Biten',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：请对方来抽牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      offerSelf: 'Hazırım, elimden bir kart çekebilirsin.',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：配成一对打出（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      pairSelf: 'Bir çift buldum, hemen atıyorum!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：抽到鬼牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      drawGhostSelf: 'Eyvah, Joker bana geldi...',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：鬼牌被对方抽走（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      ghostTakenSelf: 'Oh be, Joker elimden gitti!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：手牌打完脱手（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      outSelf: 'Kartlarım bitti, önden çıkıyorum!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：只剩最后两人对决（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      finalDuelSelf: 'Sadece ikimiz kaldık, sakin olmalıyım.',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：终局留下鬼牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      lastSelf: 'Ah, Joker sonunda elimde kaldı.',
      // 用途：放弃抽鬼牌对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Mevcut Joker Kaçtı oyunundan çıkıp Oyun Kulübü’ne dönülsün mü?',
      // 用途：抽鬼牌开局仪式横幅主标题（宽 280px，30px 字）｜上限：全角 9／半角 16
      matchStartBanner: 'Oyun Başlıyor',
      // 用途：抽鬼牌开局仪式横幅副标题先手标注，{name} 为第一个抽牌的角色名或玩家称呼（宽 280px，13px 字）｜上限：全角 21／半角 39
      firstTurnTag: 'İlk çeken: {name}',
    },
    rulesModal: {
      // 用途：抽鬼牌规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Joker Kaçtı Kuralları',
      // 用途：抽鬼牌规则弹窗段落小标题：凑对出牌（宽 260px，15px 字）｜上限：全角 17／半角 31
      pairTitle: 'Çiftleri Atma',
      // 用途：抽鬼牌规则弹窗正文：凑对出牌说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      pairBody: 'Aynı desenli iki kart çift olur ve dağıtım sonrası otomatik atılır. Joker tektir, eşleşmez.',
      // 用途：抽鬼牌规则弹窗段落小标题：轮流抽牌（宽 260px，15px 字）｜上限：全角 17／半角 31
      drawTitle: 'Sırayla Kart Çekme',
      // 用途：抽鬼牌规则弹窗正文：轮流抽牌说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      drawBody: 'Sıran gelince kartı kalan sonraki oyuncudan bir kart çekersin; elindekiyle eşleşirse atılır.',
      // 用途：抽鬼牌规则弹窗段落小标题：抬牌与神色（宽 260px，15px 字）｜上限：全角 17／半角 31
      bluffTitle: 'Kart Kaldırma ve Mimik',
      // 用途：抽鬼牌规则弹窗正文：抬牌与神色说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      bluffBody: 'Çekilmeden önce bir kartı kaldırıp yem atabilirsin. Kart seçerken rakibin mimiği ipucu da olabilir, blöf de.',
      // 用途：抽鬼牌规则弹窗段落小标题：脱手与末位（宽 260px，15px 字）｜上限：全角 17／半角 31
      finishTitle: 'Bitiş ve Sonunculuk',
      // 用途：抽鬼牌规则弹窗正文：脱手与末位说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      finishBody: 'Elindeki kartları bitiren çıkar, erken çıkan üstte yer alır. Sonunda Joker kalan sonuncu olur.',
    },
    result: {
      // 用途：抽鬼牌终局排行各席位的脱手顺序，{n} 为 1–3（宽 96px，13px 字）｜上限：全角 7／半角 13
      outOrder: '{n}. Biten',
      // 用途：抽鬼牌终局排行末位的补充信息（宽 96px，13px 字）｜上限：全角 7／半角 13
      ghostLeft: 'Joker Kaldı',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartlar dağıtıldı, önce çiftleri ayırıp başlayalım.',
          // 用途：露斐抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Tam çift oldu, elim biraz daha ferahladı.',
          // 用途：露斐抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Eyvah... yok bir şey, kartları yeniden dizeyim.',
          // 用途：露斐抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oh, içimdeki yük sonunda kalktı.',
          // 用途：露斐抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Kartlarımı düzgünce dizdim, acele etmeden birini seç.',
          // 用途：露斐抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Bu kez ben çekiyorum, dizince aç bakalım.',
          // 用途：露斐抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Elimdeki tüm kartlar bitti, ortalık hemen derlendi.',
          // 用途：露斐抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, sakın aceleyle çekme.',
          // 用途：露斐抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bana kaldı, demek planı iyi yapamamışım.',
        },
        male: {
          // 用途：维诺抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kart sayısını kontrol ettim, tam. Sırayla çekelim.',
          // 用途：维诺抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bu iki desen eşleşti, kural gereği atıyorum.',
          // 用途：维诺抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hmm... bu durum planımdan biraz saptı.',
          // 用途：维诺抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Güzel, elim sonunda yeniden düzene girdi.',
          // 用途：维诺抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Kart aralıklarını eşitledim, dilediğini seçebilirsin.',
          // 用途：维诺抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Şimdi sıra bende; kartlarını düzenle lütfen.',
          // 用途：维诺抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tüm kartlarımı bitirdim, tek kart bile kalmadı.',
          // 用途：维诺抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, her adımda dikkatli olmalıyız.',
          // 用途：维诺抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bende kaldı. Hangi adımda yanıldığımı inceleyeyim.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sıcak çayınızı yanınıza koydum. Buyurun, başlayalım.',
          // 用途：瑟菈抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bu ikisi ne güzel eşleşti, onlar adına sevindim.',
          // 用途：瑟菈抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Aman... kusuruma bakmayın, lütfen devam edin.',
          // 用途：瑟菈抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oh, çayımı artık gönül rahatlığıyla yudumlayabilirim.',
          // 用途：瑟菈抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Buyurun çekin, hiç acele etmenize gerek yok.',
          // 用途：瑟菈抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Şimdi ben çekeceğim; acele etmeden uzatın.',
          // 用途：瑟菈抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Elimdeki kartlar bitti, ben de taze çay demleyeyim.',
          // 用途：瑟菈抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık; nezaket ayrı, kolay pes etmem.',
          // 用途：瑟菈抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Anlaşılan Joker misafirimizi bu akşam ben ağırlayacağım.',
        },
        male: {
          // 用途：斐洛抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Herkes tamamsa başlayalım! Kartlarıma göz atmak yok!',
          // 用途：斐洛抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Eşleşti! Bak, bu kartla aramda gerçekten şans bağı var.',
          // 用途：斐洛抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tüh... yok bir şey, boğazım gıcıklandı sadece.',
          // 用途：斐洛抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, odanın havası bir anda ne kadar ferahladı!',
          // 用途：斐洛抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'İstediğini çek! Güven bana, hangisine gözün düşerse o!',
          // 用途：斐洛抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hey, sıra bende! Planını yaptın mı bakalım?',
          // 用途：斐洛抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarım bitti! Doğru söyle, harika oynamadım mı?',
          // 用途：斐洛抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, ben bu işlerde hiç çekinmem.',
          // 用途：斐洛抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bende mi kaldı? Peki, bugünün şakası benden!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartlarda inek ve domuzcuk var! Hepsini eşleştireceğim!',
          // 用途：米绒抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Çift oldular! Sonunda birlikte ağıla dönebilirler.',
          // 用途：米绒抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Aa... kuzucuk, sakın kartlarıma bakma!',
          // 用途：米绒抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Harika! Az önce heyecandan kuzucuğa sımsıkı sarıldım!',
          // 用途：米绒抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Hadi çek! Ne yüzüme bak ne de kuzucuğa!',
          // 用途：米绒抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende! İyi sakla, kuzucuk bakıyor!',
          // 用途：米绒抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tüm kartları evine yolladım! Kuzucuk, ne iyiyiz ama!',
          // 用途：米绒抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, kalbim küt küt atıyor!',
          // 用途：米绒抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Aa, Joker yakamı bırakmadı! Bu gece kuzucuk yanımda uyusun!',
        },
        male: {
          // 用途：塔珀抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Eğlencesine oynuyoruz, sohbet ede ede kart çekelim.',
          // 用途：塔珀抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Güzel, bir çift daha; iki inek yan yana ağıla girmiş gibi.',
          // 用途：塔珀抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Eh... bir şey yok, şöyle biraz rahat oturayım.',
          // 用途：塔珀抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oh, şimdi arkama rahatça yaslanabilirim.',
          // 用途：塔珀抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Çek bakalım, acele yok, elim tutmaktan yorulmaz.',
          // 用途：塔珀抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Çekme sırası bende; ağırdan al, acele yok.',
          // 用途：塔珀抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarım bitti, ellerim bomboş kaldı, ne ferah.',
          // 用途：塔珀抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, ağırdan gidelim, sabrım boldur.',
          // 用途：塔珀抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker sonunda bana mı alıştı? Peki, ona ben bakarım.',
        },
      },
      field: {
        female: {
          // 用途：莉芙抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartlardaki başak ve domatesler pek hoş, başlayalım.',
          // 用途：莉芙抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bak, aynı iki kart yan yana geldi, ne güzel.',
          // 用途：莉芙抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ah... önce kartlarımı bir toparlayayım, beni bekleme.',
          // 用途：莉芙抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ne güzel, içime bahar yağmuru yağmış gibi ferahladım.',
          // 用途：莉芙抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Yavaşça seçip usulca çekebilirsin.',
          // 用途：莉芙抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende, yavaşça diz, hazır olunca söyle.',
          // 用途：莉芙抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Elimdekilerin hepsini topladım, tarla tertemiz oldu.',
          // 用途：莉芙抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, nedense içim daha da sakinleşti.',
          // 用途：莉芙抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bana kalmış. Aslında çizimi de epey sevimli.',
        },
        male: {
          // 用途：芮可抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartları nazik çek, köşeleri kıvrılırsa yazık olur.',
          // 用途：芮可抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bir çift çıktı. İkişer olunca boşa çekmemiş sayılırım.',
          // 用途：芮可抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tüh, bu şansla elimi boşuna yordum.',
          // 用途：芮可抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Harika! Sonunda elimde gereksiz yük kalmadı.',
          // 用途：芮可抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'İyi bakıp öyle çek, çektiğini geri vermek yok.',
          // 用途：芮可抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ben çekeceğim; sıkı tut, kenarı görünmesin.',
          // 用途：芮可抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tüm kartlar işe yaradı, tek biri ziyan olmadı, oh.',
          // 用途：芮可抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, yanlış çekersek çok zarar ederiz.',
          // 用途：芮可抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Diğerleri çift oldu, bu Joker ortada kaldı; ben alayım.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '...Kartlarımı sıkı tuttum. Hadi çekmeye başlayalım.',
          // 用途：诺珥抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: '...Bu ikisi aynı. Masaya bırakıyorum.',
          // 用途：诺珥抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '...Hı. İyiyim, bir şeyim yok.',
          // 用途：诺珥抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: '...Oh. Tünel ağzından esinti geldi sanki.',
          // 用途：诺珥抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: '...Buyur çek. Sesimi çıkarmam.',
          // 用途：诺珥抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: '...Sıra bende. Hazır olunca söyle.',
          // 用途：诺珥抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: '...Kartım kalmadı. Elim ne kadar hafifledi.',
          // 用途：诺珥抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: '...Sadece ikimiz kaldık. Çok sessiz.',
          // 用途：诺珥抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: '...Joker bende kaldı. Belki de karanlıktan korkuyordur.',
        },
        male: {
          // 用途：赛穆抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartları sağlam tut, yanındakine gösterme. Başlayalım.',
          // 用途：赛穆抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'İki kart eşleşti, doğrulandı; masaya bırakıyorum.',
          // 用途：赛穆抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hmm... elimdeki kartları yeniden kontrol etmeliyim.',
          // 用途：赛穆抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Güzel, benim taraftaki risk ortadan kalktı.',
          // 用途：赛穆抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Çek bakalım. Yüzümden ipucu okuyamazsın, boşuna uğraşma.',
          // 用途：赛穆抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende. Kartlarını topla, işaret ver.',
          // 用途：赛穆抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarımı eksiksiz bitirdim, paydos edebilirim.',
          // 用途：赛穆抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'İkimiz kaldık. Sakin kal, panikleyen kaybeder.',
          // 用途：赛穆抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker elimde kaldı. Yanlış karar verdim, sorumlusu benim.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bakalım kartını ilk kim bitirecek! Kaybeden kasa taşır!',
          // 用途：缇澜抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bir çift daha, gitti! Elimdeki kartlar hızla azalıyor!',
          // 用途：缇澜抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Kahretsin! Ne bakıyorsun, sıra sonrakinde!',
          // 用途：缇澜抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, kuş gibi hafifledim! Şimdi yine fırlıyorum!',
          // 用途：缇澜抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Oyalanma, mertçe birini çek! Senden korkmuyorum!',
          // 用途：缇澜抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hey, sıra bende! Aç kartları da seçeyim!',
          // 用途：缇澜抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Hepsi bitti! Bu hızla limana vardım, kim yetişir bana!',
          // 用途：缇澜抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz mi? Harika, bire bir kapışmaya bayılırım!',
          // 用途：缇澜抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Olamaz, Joker bende mi kaldı! İtiraz ediyorum, rövanş!',
        },
        male: {
          // 用途：泊恩抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Yüzüm hiç sır saklamaz, bu oyunda bayağı şanslısın ha.',
          // 用途：泊恩抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Oho, bir çift daha yakaladım! Bugün avım bereketli.',
          // 用途：泊恩抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hay aksi... bir şey yok, belim tutuldu sadece.',
          // 用途：泊恩抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hey, sis dağıldı, kıyı yine görünmeye başladı.',
          // 用途：泊恩抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Hadi, istediğin birini çek; hepsi taze garanti!',
          // 用途：泊恩抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Oho, sıra bende; kartları çok gizleme ha!',
          // 用途：泊恩抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Ağım boşaldı, hepsi satıldı, ben güneşlenmeye kaçarım.',
          // 用途：泊恩抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Teknede ikimiz kaldık, ilk sallanan suya düşer ha.',
          // 用途：泊恩抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Eh, Joker tekneme yerleşti, ona bir kamara açayım bari.',
        },
      },
      processing: {
        female: {
          // 用途：芮塔抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartlar tamam! Önce çiftleri atın, oyalanmak yok.',
          // 用途：芮塔抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'İkisi birebir uydu, hemen atıyorum!',
          // 用途：芮塔抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tüh! ...Bana ne bakıyorsun, devam et devam.',
          // 用途：芮塔抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Tamamdır, fazlalık gitti, elim iyice rahatladı.',
          // 用途：芮塔抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Çabuk birini çek, arkadan hepsi aynı görünüyor zaten!',
          // 用途：芮塔抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende! Çabuk diz de önüme çıkar!',
          // 用途：芮塔抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tamamdır, kartlarım bitti, iş yetiştirmekten bile keyifli!',
          // 用途：芮塔抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, lafı dolandırma, seri oyna.',
          // 用途：芮塔抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker elimde mi patladı? Peki, kabul; sıradaki ele geçelim!',
        },
        male: {
          // 用途：柯斐抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Önce eldeki kartları düzeltelim, sonra sakince başlarız.',
          // 用途：柯斐抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bu ikisi tam oturdu, özenli bir zıvana gibi.',
          // 用途：柯斐抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Eh... sorun değil, nasıl toparlayacağımı düşünürüm.',
          // 用途：柯斐抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Güzel, elimdeki pürüz sonunda düzeliverdi.',
          // 用途：柯斐抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'İstediğini seç, acele etme, emin olunca çek.',
          // 用途：柯斐抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Bu el ben çekiyorum; özenle diz, acele etme.',
          // 用途：柯斐抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Elimdeki işlerin hepsi teslim oldu, içim pek rahat.',
          // 用途：柯斐抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, son rötuşta dikkat şart.',
          // 用途：柯斐抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bana kalmış. Sorun değil, artan parçayı da saklarım.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartları tek tek sildim, sakın kirletmeyin.',
          // 用途：塞菈抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Aynı iki kart yan yana, tertemiz; bayıldım.',
          // 用途：塞菈抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '...Gözüme battı. Masadaki şu tozdan bahsediyorum.',
          // 用途：塞菈抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oh, elim sonunda tertemiz kaldı.',
          // 用途：塞菈抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Buyur birini çek, parmağın yan kartlara değmesin.',
          // 用途：塞菈抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ben çekiyorum. Kartları hizalayıp öyle uzat.',
          // 用途：塞菈抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Elimde tek kart kalmadı, tertemiz ve ferah.',
          // 用途：塞菈抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, masa epey derlenip toplandı.',
          // 用途：塞菈抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bana kaldı... Ben önce gidip ellerimi yıkayayım.',
        },
        male: {
          // 用途：诺铎抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kart çekmek göz işidir; ocağı süzen gözüm kolay yanılmaz.',
          // 用途：诺铎抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ayarları aynı, tam bir çift; attım gitti!',
          // 用途：诺铎抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hıh... bu kadarcık aksilik beni sarsmaz.',
          // 用途：诺铎抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, cüruf temizlendi, artık işim yolunda.',
          // 用途：诺铎抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'İstediğini çek; yüzümden bir şey çözersen helal olsun.',
          // 用途：诺铎抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende! Ne numaran varsa yap, hazırım.',
          // 用途：诺铎抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarım bitti, tek bir ıskarta bile kalmadı.',
          // 用途：诺铎抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, gerçek marifetini göster.',
          // 用途：诺铎抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bende kaldı. Hıh, eksiğim varmış, gidip çalışayım.',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartları saydım, tek bir Joker var; bakalım kime kalacak!',
          // 用途：薇珀抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Tık— çift çıkış yapıldı, stok yine azaldı.',
          // 用途：薇珀抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tüh, bu kayıt... sorun değil, aklımda tutarım.',
          // 用途：薇珀抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hah, elde kalan mal eridi, depom genişledi!',
          // 用途：薇珀抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Lafı uzatma da çek, hangisini seçeceğini göreyim.',
          // 用途：薇珀抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende; önce hangisini öne çıkaracaksın?',
          // 用途：薇珀抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tık— stok sıfırlandı, bugün tam vaktinde paydos!',
          // 用途：薇珀抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık; Joker kimde, ikimiz de biliyoruz.',
          // 用途：薇珀抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker depoda mı kaldı... Peki, bu zararı kayda geçtim.',
        },
        male: {
          // 用途：米昂抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Şey... ifademi pek saklayamam, sürekli bana bakma lütfen.',
          // 用途：米昂抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bu ikisi eşmiş, şuraya kenara bırakayım.',
          // 用途：米昂抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Aa... şey, önemli bir şey değil.',
          // 用途：米昂抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oh... az önce nefes almaya bile çekiniyordum.',
          // 用途：米昂抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Şey, seçtiysen çekebilirsin, kartları sıkı tutarım.',
          // 用途：米昂抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Şey... sıra bende, hazır olunca haber ver.',
          // 用途：米昂抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tüm kartlarım yerine yerleşti, hiçbiri eksik kalmadı.',
          // 用途：米昂抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık... ellerim biraz titriyor.',
          // 用途：米昂抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Kusura bakma, Joker bende kaldı... ona iyi bakarım.',
        },
      },
      research: {
        female: {
          // 用途：芙缇抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Joker acaba kime geçecek? Sonucu çok merak ediyorum!',
          // 用途：芙缇抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Eşleşme tamam! İkisi tıpatıp aynı, bak bak!',
          // 用途：芙缇抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Eyvah! ...Yok yok, başka bir şey düşünüyordum!',
          // 用途：芙缇抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Vay, kalp atışım bir anda normale döndü!',
          // 用途：芙缇抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Hadi çek! Hangisini seçeceğini çok merak ediyorum!',
          // 用途：芙缇抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Vay, sıra bende! Birini öne çıkaracak mısın?',
          // 用途：芙缇抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarım bitti! Her adımı tek tek defterime yazacağım!',
          // 用途：芙缇抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık! Bakalım şimdi ne olacak?',
          // 用途：芙缇抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bende! Ama nasıl olur, o kadar dikkat etmiştim!',
        },
        male: {
          // 用途：伊珞抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tek Joker, geri kalanı çift. Şartlar net, başlayalım.',
          // 用途：伊珞抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Desenler örtüştü, bu çifti arşive kaldırabilirim.',
          // 用途：伊珞抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '...Tuhaf. Ah, bir şey yok, dalmışım.',
          // 用途：伊珞抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hmm, beni düşündüren o sorun şimdilik çözüldü.',
          // 用途：伊珞抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Buyur çek. O kartı neye dayanarak seçtiğini merak ettim.',
          // 用途：伊珞抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende. Kartları diz, biraz inceleyeyim.',
          // 用途：伊珞抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Elim boşaldı, bu problem de çözülmüş sayılır.',
          // 用途：伊珞抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'İkimiz kaldık, Joker’in kimde olduğunu tahmin gerekmez.',
          // 用途：伊珞抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bende kaldı. Doğru ya, hesaba fazla daldım.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sahte malı gözünden tanırım, bakalım Joker’i kim saklar!',
          // 用途：赛琳抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Çift geldi, iyi alamet! Bu ikisini hemen elden çıkardım.',
          // 用途：赛琳抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Vay... neyse, ticarette her seferinde kâr edilmez.',
          // 用途：赛琳抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oh be! Elde kalan uğursuzluk sonunda gitti!',
          // 用途：赛琳抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Hey, iyi mallar burada; gözün hangisini tutarsa onu al.',
          // 用途：赛琳抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hey, sıra bende! Çıkar malları da göreyim!',
          // 用途：赛琳抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Hepsini sattım, tezgâh kapanır! Bugün işler tıkırında!',
          // 用途：赛琳抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, bütün kozlarını çıkar bakalım!',
          // 用途：赛琳抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker elimde mi kaldı? Peki, gözüm yanıldı, kabul!',
        },
        male: {
          // 用途：洛缇抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Joker kimde, benim terazi bunu ölçemez doğrusu.',
          // 用途：洛缇抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'İkisinin tartısı tam tuttu, hemen teslim edeyim.',
          // 用途：洛缇抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Heh... bu seferki nakliye biraz pahalıya patladı.',
          // 用途：洛缇抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Doğrusu, az önce nefesimi epeyce tutmuşum.',
          // 用途：洛缇抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Rahatça bak, hepsi ortada; ama pazarlık yok ha.',
          // 用途：洛缇抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende; tezgâhı rahatça diz, acele yok.',
          // 用途：洛缇抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mallarım tükendi, tek kart kalmadı; çay vakti geldi.',
          // 用途：洛缇抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'İkimiz kaldık, kartları açık konuşalım... şaka yaptım.',
          // 用途：洛缇抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bu Joker’i kimse istemedi, kervanıma katılacak demek.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sadece sayı tamamlamaya geldim, seninle oynamak için değil!',
          // 用途：茜梨抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hıh, bir çift buldum diye ne var bunda, bakıp durma.',
          // 用途：茜梨抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hiç de bir şey olmadı! Sen kendi kartlarına bak!',
          // 用途：茜梨抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hıh, az önce hiç gerilmedim, gerçekten gerilmedim!',
          // 用途：茜梨抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Hey, çekeceksen çabuk çek, elini titretme!',
          // 用途：茜梨抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hey, sıra bende; çabuk diz de uzat şunu!',
          // 用途：茜梨抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarım bitti! Gördün mü, benim için çocuk oyuncağı!',
          // 用途：茜梨抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz mi kaldık? Hiç acımayacağım!',
          // 用途：茜梨抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker neden bende kaldı?! Gülmek yasak, duydun mu!',
        },
        male: {
          // 用途：奥林抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Herkes kartlarını aldı mı? Öyleyse başlayalım.',
          // 用途：奥林抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bu iki kart birbirini bekliyormuş, ne güzel.',
          // 用途：奥林抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hmm... önemli değil, lütfen devam edin, beni beklemeyin.',
          // 用途：奥林抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'İyi oldu... sonunda elimi gevşetebilirim.',
          // 用途：奥林抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Rahatça seç, elimi burada sabit tutarım.',
          // 用途：奥林抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Bu kez ben çekiyorum. Rahatça diz, beklerim.',
          // 用途：奥林抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tüm kartlarımı dağıttım, tek biri bile gecikmedi.',
          // 用途：奥林抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, gerilme, sakince oynayalım.',
          // 用途：奥林抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bende kalsın daha iyi, kimse zor durumda kalmasın.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Lanetli Joker aramızda saklanıyor... Kehanet başlasın!',
          // 用途：妮娅抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'İkiz mühür tamam! Gidin, deste diyarına dönün!',
          // 用途：妮娅抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ih... mühürlü elim biraz sızladı ama iyiyim!',
          // 用途：妮娅抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Lanet bozuldu! Yani demek istedim ki... hava pek güzel.',
          // 用途：妮娅抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Hadi, büyü kitabımdan bir sayfa çek bakalım!',
          // 用途：妮娅抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Şimdi kehanet sıram! Kartlarını aç bakalım!',
          // 用途：妮娅抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tüm büyülerimi okudum! Ellerim sonunda özgür kaldı!',
          // 用途：妮娅抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Kader sadece ikimizi bıraktı, son ayin başlıyor!',
          // 用途：妮娅抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker beni efendisi seçti... Ağlamıyorum, hiç ağlamam!',
        },
        male: {
          // 用途：赫曼抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Kartlar elimde pek ufak kalıyor, buruşturmamaya çalışayım.',
          // 用途：赫曼抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Çift oldu! İkisine aynı kurdeleden bağlamalı sanki.',
          // 用途：赫曼抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hmm... tavşancık, korkma, bir şey yok.',
          // 用途：赫曼抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oh, az kalsın heyecandan fiyongumu çözüyordum.',
          // 用途：赫曼抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Buyur çek, elim sabittir, kartlar düşmez.',
          // 用途：赫曼抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende; nazikçe alırım, sen rahatça diz.',
          // 用途：赫曼抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bütün kartlarım eşini buldu, çok sevindim.',
          // 用途：赫曼抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, tavşancık bakmaya cesaret edemiyor.',
          // 用途：赫曼抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker’i kimse istemedi, yazık... Gel, benimle eve dön.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Müdür ilan ediyor: Joker Kaçtı turnuvası başladı!',
          // 用途：蜜可抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bir çift satıldı! Müdürün performansı yine fırladı!',
          // 用途：蜜可抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Aa... müdür ağlamıyor, gözüme çıngırak tozu kaçtı!',
          // 用途：蜜可抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Çın-çın! Müdürün keyfi bir anda yerine geldi!',
          // 用途：蜜可抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Çek bakalım, müdür sana gizlice ipucu vermez ha!',
          // 用途：蜜可抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra müdürde! Haydi, iyi malları öne çıkar!',
          // 用途：蜜可抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Hepsi tükendi! Müdür erken çıkıp şeker yemeye gidiyor!',
          // 用途：蜜可抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece iki taraf kaldı, müdür bu işi kapatacak!',
          // 用途：蜜可抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker niye bende kaldı?! Bu... bu performansa yazılmaz!',
        },
        male: {
          // 用途：克洛抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tek batık borç o Joker; elimde tutmaya niyetim yok.',
          // 用途：克洛抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Eşleşme tamamlandı, bu çifti hemen hesaptan düştüm.',
          // 用途：克洛抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Gözlüğümü bir sileyim... genel beklentiyi etkilemez.',
          // 用途：克洛抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Sorunlu varlık ayrıldı, cep saatim bile rahat işliyor.',
          // 用途：克洛抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Seçebilirsin. Ama uyarayım, yüz ifademden veri çıkmaz.',
          // 用途：克洛抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Çekim sırası bende; kartları düzenleyip sun.',
          // 用途：克洛抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tüm kartlarım tasfiye edildi, erken çıkış yapıyorum.',
          // 用途：克洛抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'İki taraf kaldı, bilgi artık şeffaf. Kartları açalım.',
          // 用途：克洛抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker hesabımda kaldı... bu zararı olduğu gibi kaydederim.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Biraz daha yakına otur, yüzünü net görmek istiyorum.',
          // 用途：罗莎抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Çift olmaları ne güzel, ben de seninle böyle olmak isterim.',
          // 用途：罗莎抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Mm… bana bakma, şu an pek hoş görünmüyorum.',
          // 用途：罗莎抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Çok ucuz atlattım, neredeyse gülümseyemeyecektim.',
          // 用途：罗莎抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Çek bakalım. Hangisini çektiğini hiç unutmayacağım.',
          // 用途：罗莎抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende. Yavaşça diz, hep seni izliyorum.',
          // 用途：罗莎抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarım bitti, kalan vakitte sadece seni izleyeceğim.',
          // 用途：罗莎抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık. Bu el biraz yavaş bitsin, olur mu?',
          // 用途：罗莎抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker yanımda kaldı; sen de yanımda kalırsın, değil mi?',
        },
        male: {
          // 用途：卢西抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Joker Kaçtı ha. Masadaki mimikleri keyifle izleyeceğim.',
          // 用途：卢西抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Tesadüfe bak, tam da bunu arıyordum.',
          // 用途：卢西抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Aman. …Kusura bakma, az önce kaşımı mı çattım?',
          // 用途：卢西抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ne güzel, bu gece rahat bir uyku çekebilirim.',
          // 用途：卢西抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Buyur. Gülümsemem iyi haber de olabilir, olmayabilir de.',
          // 用途：卢西抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Müsaadenle, sıra bende. İyi sakla bakalım.',
          // 用途：卢西抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarım bitti. Sadece şanstı, fazla mana arama lütfen.',
          // 用途：卢西抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'İkimiz kaldık. Buyur, göz kırpmalarını saymaya başladım.',
          // 用途：卢西抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bende kaldı. Bugün benden iyi oynayan biri varmış.',
        },
      },
      house: {
        female: {
          // 用途：琪珂抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bir şey saklamakta ustayım! Bil bakalım Joker kimde?',
          // 用途：琪珂抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'İşte bir çift! Sol terlik sağ terliği bulmuş gibi!',
          // 用途：琪珂抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ay! ...Şaka yaptım, sence rol mü yapıyorum?',
          // 用途：琪珂抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hihi, keyfim birden yerine geldi; bil bakalım neden?',
          // 用途：琪珂抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Çek hadi! Biri ısırıyor ama hangisi söylemem!',
          // 用途：琪珂抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hihi, sıra bende! Beni kandırmaya kalkma!',
          // 用途：琪珂抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Ben kaçtım! Kartım kalmadı, yakalamakta geç kaldın!',
          // 用途：琪珂抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Sadece ikimiz kaldık, kim kimi korkutacak bakalım!',
          // 用途：琪珂抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker bende mi? Kesin beni taklit edip saklanmıştır!',
        },
        male: {
          // 用途：诺恩抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Joker Kaçtı. Baştan diyeyim, yüzüm hep böyledir.',
          // 用途：诺恩抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Bir çift çıktı. Nihayet birbirine uyan iki şey.',
          // 用途：诺恩抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '…Peki. Bugün işlerin kolay gitmeyeceğini biliyordum.',
          // 用途：诺恩抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Bu odanın ışığı fena değilmiş diye düşündüm birden.',
          // 用途：诺恩抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Çek bakalım. Kravatımı inceleme, o hiçbir şey bilmez.',
          // 用途：诺恩抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Sıra bende. Karıştıracaksan çabuk ol.',
          // 用途：诺恩抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kartlarım bitti. Kenarda oturacağım, beni çağırma.',
          // 用途：诺恩抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'İkimiz kaldık. Ortam gece yarısı ev teslimi gibi.',
          // 用途：诺恩抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker elimde kaldı. Peki, kirası bugünden başlar.',
        },
      },
      robot: {
        female: {
          // 用途：穗序抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Birim Ekin yerini aldı. Joker Kaçtı süreci başlatıldı.',
          // 用途：穗序抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Desen eşleşmesi başarılı. İki kart sıradan çıkarıldı.',
          // 用途：穗序抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Uyarı: Bilinmeyen parazit algılandı. Lütfen yok sayın.',
          // 用途：穗序抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Çekirdek ısısı normale döndü. İşlem yükü azaldı.',
          // 用途：穗序抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Kartlar açıldı. Lütfen herhangi bir kartı çekin.',
          // 用途：穗序抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Çekim sırası birimde. Hazırlayıp onaylayın.',
          // 用途：穗序抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kart sayısı sıfırlandı. Ekin görev durumu: tamamlandı.',
          // 用途：穗序抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Kalan oyuncu sayısı iki. Final protokolü yüklendi.',
          // 用途：穗序抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Joker birimde kaldı. Duygu modülü kaydı: üzgün.',
        },
        male: {
          // 用途：衡尺抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Birim Ölçer çevrimiçi. Kartlar ayrıldı, çekim bekleniyor.',
          // 用途：衡尺抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'İki kartın standardı eşleşti. Çift olarak çıkarıldı.',
          // 用途：衡尺抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Kolda 0,3 saniye duraklama. Neden: gizli tutuldu.',
          // 用途：衡尺抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Anormal yük kaldırıldı. Eklem hareketleri akıcı.',
          // 用途：衡尺抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Tutuş gevşetildi. Bir kart çekilmesine izin verildi.',
          // 用途：衡尺抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Birim çekim turunda. Dizip işaret verin.',
          // 用途：衡尺抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Kart çıkışı tamamen bitti. Ölçer bekleme modunda.',
          // 用途：衡尺抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Rakip sayısı bire indi. Hesap gücü odaklandı.',
          // 用途：衡尺抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Sonunculuk: Ölçer. Joker birim varlığına kaydedildi.',
        },
      },
    },
  },
};
