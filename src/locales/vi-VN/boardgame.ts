// 桌游社与飞行棋：桌游书架大厅、飞行棋开局配置、对局棋盘操作与状态提示、规则说明、终局排行，以及全员 30 位角色的 8 情境飞行棋台词。
// 上限按 320 逻辑像素竖屏计算：大厅与结算弹窗内容宽约 280px；棋盘角色气泡按手机端单行／双行紧凑气泡控制，全角 24 以内。
export default {
  // 用途：桌游社大厅与顶部导航标题（宽 200px，18px 字）｜上限：全角 11／半角 20
  title: 'Quán Cờ Bàn',
  // 用途：桌游社顶部左上返回庄园按钮（宽 92px，14px 字）｜上限：全角 6／半角 12
  exit: 'Về trang trại',
  // 用途：飞行棋顶部右侧规则说明按钮（宽 72px，14px 字）｜上限：全角 5／半角 9
  rules: 'Luật chơi',
  games: {
    // 用途：桌游社大厅游戏列表区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    sectionTitle: 'Kệ Cờ Bàn',
    // 用途：桌游书架飞行棋卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    ludo: 'Cờ Máy Bay',
    // 用途：桌游书架飞行棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    ludoDesc: 'Đua xúc xắc bốn màu kinh điển',
    // 用途：桌游书架占位卡片标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    comingSoon: 'Sắp ra mắt',
    // 用途：桌游书架占位卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    comingSoonDesc: 'Thêm nhiều cờ bàn đang chuẩn bị',
    // 用途：桌游书架双六卡片与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    sugoroku: 'Sugoroku',
    // 用途：桌游书架双六卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    sugorokuDesc: 'Đua trang trại đầy bất ngờ',
    // 用途：桌游书架黑白棋卡片、选择框与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    reversi: 'Cờ Lật',
    // 用途：桌游书架黑白棋卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    reversiDesc: 'Kẹp quân, lật thành màu mình',
    // 用途：桌游书架抽鬼牌卡片、选择框与切换标签标题（宽 160px，16px 字）｜上限：全角 10／半角 18
    oldMaid: 'Rút Bài Ma',
    // 用途：桌游书架抽鬼牌卡片副标题（宽 200px，12px 字）｜上限：全角 16／半角 30
    oldMaidDesc: 'Ghép đôi bỏ bài, tránh bài Ma',
  },
  lobby: {
    // 用途：飞行棋开局配置对局人数分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    modeLabel: 'Số người chơi',
    // 用途：飞行棋开局配置四人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode4p: '4 người',
    // 用途：飞行棋开局配置二人模式按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    mode2p: '2 người',
    // 用途：飞行棋开局配置起飞规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
    takeoffLabel: 'Luật cất cánh',
    // 用途：飞行棋开局配置 5 或 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff56: 'Ra 5 hoặc 6',
    // 用途：飞行棋开局配置仅 6 起飞按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
    takeoff6: 'Chỉ ra 6',
    // 用途：飞行棋开局配置 5/6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary56: '5/6 cất cánh · Ra 6 đổ thêm · Nhảy màu · Bay tắt',
    // 用途：飞行棋开局配置仅 6 起飞规则摘要条（宽 280px，11px 字）｜上限：全角 25／半角 46
    ruleSummary6: 'Chỉ 6 cất cánh · Ra 6 đổ thêm · Nhảy màu · Bay tắt',
    // 用途：飞行棋开局配置同桌伙伴区块标题（宽 160px，14px 字）｜上限：全角 11／半角 20
    opponentsTitle: 'Bạn cùng bàn',
    // 用途：飞行棋席位颜色标签：红方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatRed: 'Đỏ',
    // 用途：飞行棋席位颜色标签：黄方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatYellow: 'Vàng',
    // 用途：飞行棋席位颜色标签：蓝方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatBlue: 'Lam',
    // 用途：飞行棋席位颜色标签：绿方（宽 56px，12px 字）｜上限：全角 4／半角 8
    seatGreen: 'Lục',
    // 用途：飞行棋开局配置伙伴卡片更换按钮（宽 56px，13px 字）｜上限：全角 4／半角 7
    changeOpponent: 'Đổi',
    // 用途：飞行棋开局配置随机换一批伙伴按钮（宽 104px，13px 字）｜上限：全角 8／半角 14
    randomOpponents: 'Chọn ngẫu nhiên',
    // 用途：飞行棋开局配置底部主开始按钮（宽 260px，16px 字）｜上限：全角 16／半角 29
    startMatch: 'Bắt đầu ván',
    // 用途：更换同桌伙伴弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    pickTitle: 'Chọn bạn cùng bàn',
    // 用途：选择伙伴列表中已入座角色标记（宽 64px，12px 字）｜上限：全角 5／半角 9
    inSeat: 'Đã ngồi',
    // 用途：棋盘席位与结算页玩家自家称呼（宽 48px，13px 字）｜上限：全角 3／半角 6
    youLabel: 'Bạn',
  },
  table: {
    // 用途：棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnRoll: 'Đến lượt bạn đổ xúc xắc',
    // 用途：棋盘操作区提示条：轮到玩家选择要移动的飞机（宽 220px，13px 字）｜上限：全角 16／半角 30
    yourTurnMove: 'Mình nên đi máy bay nào nhỉ?',
    // 用途：棋盘操作区提示条：对手回合，{name} 为角色名（宽 220px，13px 字）｜上限：全角 16／半角 30
    aiTurn: 'Lượt của {name}',
    // 用途：棋盘底部掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
    rollDice: 'Đổ xúc xắc',
    // 用途：棋盘骰子结果提示，{n} 为 1–6 点数（宽 160px，13px 字）｜上限：全角 12／半角 22
    rolled: 'Đổ được {n} nút',
    // 用途：棋盘掷出 6 点获得连掷奖励提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    bonusRoll: 'Ồ, 6 nút! Mình đổ thêm lượt nữa!',
    // 用途：棋盘连续三次掷出 6 点本回合作废提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    tripleSix: 'Ôi, ba lần 6 liền, mình mất lượt rồi.',
    // 用途：棋盘无合法走步自动换手提示（宽 220px，13px 字）｜上限：全角 16／半角 30
    noMove: 'Mình không đi được, nhường lượt nhé.',
    // 用途：棋盘控制栏 1 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed1x: '1×',
    // 用途：棋盘控制栏 2 倍速切换按钮（宽 48px，12px 字）｜上限：全角 4／半角 7
    speed2x: '2×',
    // 用途：棋盘底栏玩家自动托管开关按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    autoPlay: 'Tự chơi',
    // 用途：棋盘顶栏主动放弃当前对局按钮（宽 64px，12px 字）｜上限：全角 5／半角 9
    abandon: 'Bỏ ván',
    // 用途：棋盘各席位角落已抵达终点架数徽标，{n} 为 0–4（宽 44px，11px 字）｜上限：全角 4／半角 7
    arrivedCount: '{n}/4',
    // 用途：放弃飞行棋对局二次确认弹窗标题（宽 256px，18px 字）｜上限：全角 14／半角 25
    quitConfirmTitle: 'Bỏ ván đấu',
    // 用途：放弃飞行棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    quitConfirmBody: 'Bạn chắc chắn muốn bỏ ván Cờ Máy Bay này và về Quán Cờ Bàn không?',
    // 用途：放弃对局二次确认弹窗确认按钮（宽 106px，15px 字）｜上限：全角 7／半角 12
    quitConfirmOk: 'Xác nhận bỏ',
    // 用途：飞行棋开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
    matchStartBanner: 'Bắt đầu ván',
    // 用途：飞行棋开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
    firstTurnTag: '{color} đi trước',
  },
  rulesModal: {
    // 用途：飞行棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
    title: 'Luật Cờ Máy Bay',
    // 用途：规则弹窗段落小标题：起飞与连掷（宽 260px，15px 字）｜上限：全角 17／半角 31
    takeoffTitle: 'Cất cánh & Đổ thêm',
    // 用途：规则弹窗正文：起飞与连掷说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    takeoffBody: 'Đổ ra 5/6 hoặc chỉ 6 theo thiết lập để cất cánh; ra 6 được đổ thêm, nhưng ba lần 6 liên tiếp sẽ hủy lượt.',
    // 用途：规则弹窗段落小标题：同色跳格与航线飞跃（宽 260px，15px 字）｜上限：全角 17／半角 31
    jumpTitle: 'Nhảy cùng màu & Bay tắt',
    // 用途：规则弹窗正文：同色跳格与航线飞跃说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    jumpBody: 'Dừng ở ô cùng màu nhảy tiến 4 ô; vào đầu đường bay tắt sẽ bay thẳng 12 ô và hạ máy bay địch trên đường băng cắt ngang.',
    // 用途：规则弹窗段落小标题：叠机与撞子（宽 260px，15px 字）｜上限：全角 17／半角 31
    bumpTitle: 'Xếp chồng & Đá quân',
    // 用途：规则弹窗正文：叠机与撞子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    bumpBody: 'Quân cùng màu có thể chồng chung ô; đáp trúng ô quân địch ở vòng ngoài sẽ đá toàn bộ quân địch ở đó về sân bay.',
    // 用途：规则弹窗段落小标题：折返与获胜（宽 260px，15px 字）｜上限：全角 17／半角 31
    finishTitle: 'Lùi dư bước & Chiến thắng',
    // 用途：规则弹窗正文：折返与获胜说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
    finishBody: 'Vào đường băng riêng cần đúng số bước tới đích, thừa bước phải lùi lại; ai đưa đủ 4 máy bay về đích trước sẽ thắng.',
  },
  result: {
    // 用途：飞行棋终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
    finalTitle: 'Xếp hạng chung cuộc',
    // 用途：终局结算弹窗冠军徽章标签（宽 88px，12px 字）｜上限：全角 7／半角 13
    championTag: 'Quán quân',
    // 用途：终局排行顺位标签，{n} 为名次 1–4（宽 64px，15px 字）｜上限：全角 4／半角 7
    rankLabel: 'Hạng {n}',
    // 用途：终局排行各席位抵达架数显示，{n} 为 0–4（宽 96px，13px 字）｜上限：全角 7／半角 13
    arrivedUnit: 'Về đích {n}/4',
    // 用途：终局弹窗底部再来一局主按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    playAgain: 'Chơi lại',
    // 用途：终局弹窗底部返回桌游社大厅按钮（宽 124px，15px 字）｜上限：全角 8／半角 15
    backLobby: 'Về sảnh',
    // 用途：飞行棋冲线庆祝阶段棋盘上方横幅标题（横幅宽 280px，24px 字）｜上限：全角 11／半角 20
    victoryBanner: 'Có nhà vô địch!',
  },
  lines: {
    tasks: {
      female: {
        // 用途：露斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ngồi vững chưa? Xúc xắc và cờ sẵn sàng, mình bắt đầu nhé!',
        // 用途：露斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oa, sáu nút! Mình được đổ thêm lượt, phải xếp kỹ nước này.',
        // 用途：露斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình cất cánh đúng giờ rồi, cứ đều bước tiến lên.',
        // 用途：露斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Đáp đúng đường tắt cùng màu, rút gọn được cả đoạn dài!',
        // 用途：露斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ái chà, chiếc này đậu đúng chỗ mình rồi, về sân bay nghỉ nhé.',
        // 用途：露斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ôi, vừa bay êm đã bị bạn đá về! Mình phải xếp lại kế hoạch.',
        // 用途：露斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc này về đích đúng hẹn rồi, mấy chiếc sau cũng sẽ ổn.',
        // 用途：露斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cả bốn chiếc hạ cánh đúng lịch! Sắp xếp đâu ra đấy luôn!',
      },
      male: {
        // 用途：维诺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bàn cờ và các máy bay tôi đã xếp ngay ngắn. Mời đổ theo lượt.',
        // 用途：维诺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút. Tôi được thêm một lượt đổ, vừa khớp kế hoạch.',
        // 用途：维诺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay tôi chính thức cất cánh, tôi sẽ tính từng ô một.',
        // 用途：维诺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Đúng ô đường tắt, tiến độ chiếc này vượt xa dự kiến.',
        // 用途：维诺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Điểm đáp trùng nhau. Xin lỗi, theo luật mời chiếc này về sân bay.',
        // 用途：维诺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Chiếc này của tôi bị bạn đá về rồi. Vừa nãy tôi tính sót rủi ro.',
        // 用途：维诺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc máy bay này về đích chuẩn xác, sai số bằng không.',
        // 用途：维诺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cả bốn chiếc về đích theo đúng thứ tự. Ván cờ thật thú vị.',
      },
    },
    estate: {
      female: {
        // 用途：瑟菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Trà bánh mình vừa bưng lên, vừa trò chuyện vừa chơi nhé.',
        // 用途：瑟菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ôi, mình đổ được sáu nút rồi, hôm nay vận may chiều lòng quá.',
        // 用途：瑟菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình cất cánh rồi, mọi người coi chừng đường bay nhé.',
        // 用途：瑟菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Nối vừa khít đường tắt cùng màu, đoạn này bay thật thong dong.',
        // 用途：瑟菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Thất lễ rồi, mình đáp trúng ô bạn, mời về sân bay uống trà nhé.',
        // 用途：瑟菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ôi, máy bay mình lại bị mời về sân bay rồi. Mình bất cẩn quá.',
        // 用途：瑟菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc này về đích êm xuôi rồi, thấy yên tâm hẳn.',
        // 用途：瑟菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cảm ơn mọi người đã chơi cùng, bốn chiếc về đích thật trọn vẹn.',
      },
      male: {
        // 用途：斐洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ồ, chịu ngồi vào bàn rồi hả! So vận xúc xắc một phen đi!',
        // 用途：斐洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Khà, sáu nút! Vận tay này cản không nổi, đổ tiếp nào!',
        // 用途：斐洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Nhìn kỹ nhé, máy bay mình gầm vang cất cánh dẫn đầu luôn!',
        // 用途：斐洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Đẹp mắt! Phi thẳng qua đường tắt, nước đi này ngầu chứ?',
        // 用途：斐洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Xin lỗi bạn hiền, mình đáp trúng rồi, về sân bay chờ nhé!',
        // 用途：斐洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Chậc, dám đá máy bay mình về chuồng! Lượt sau mình đuổi kịp!',
        // 用途：斐洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Một chiếc đáp gọn về đích! Gần thêm bước tới ngôi nhất!',
        // 用途：斐洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, hạng nhất của mình! Hôm sau rủ cả nhóm đua tiếp!',
      },
    },
    livestock: {
      female: {
        // 用途：米绒飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cừu con cũng ngồi cạnh cổ vũ mình đó, chơi ngay thôi!',
        // 用途：米绒飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oa, mình đổ ra sáu nút rồi! Xem nè, được đổ thêm lượt!',
        // 用途：米绒飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Cất cánh nào! Máy bay mình vọt ra như cừu con nhảy chuồng!',
        // 用途：米绒飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oa, trúng đường tắt bay xa quá! Cừu con cũng tròn xoe mắt!',
        // 用途：米绒飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Hihi, mình đá bạn về sân bay rồi, đừng giận cừu con nha!',
        // 用途：米绒飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Á, máy bay nhỏ của mình bị bạn đá về rồi! Bắt nạt quá đi!',
        // 用途：米绒飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mừng quá, thêm một máy bay mình bay bình an về đích!',
        // 用途：米绒飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hoan hô, mình hạng nhất! Tối nay phải đãi cừu con bữa ngon!',
      },
      male: {
        // 用途：塔珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Đừng vội, đặt máy bay cho ngay ngắn rồi thong thả đổ xúc xắc.',
        // 用途：塔珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ồ, tiện tay đổ mà ra sáu nút, vậy mình đổ thêm lượt nhé.',
        // 用途：塔珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Rồi, máy bay mình từ từ cất cánh, cứ tà tà theo sau.',
        // 用途：塔珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Khá thật, đáp trúng đường tắt cùng màu, đỡ bao nhiêu sức.',
        // 用途：塔珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ngại quá, chiếc này vừa đáp trúng ô bạn, về sân bay nghỉ chút.',
        // 用途：塔珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ồ, bị đá về chuồng rồi à? Không sao, lát lại bay ra thôi.',
        // 用途：塔珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc này về đích êm ru, nhìn thấy dễ chịu hẳn.',
        // 用途：塔珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, đi chậm mà lại về đủ đầu tiên, hôm nay vui quá.',
      },
    },
    field: {
      female: {
        // 用途：莉芙飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Chơi cờ này cũng như chăm mầm, đừng vội, cứ từ từ thôi.',
        // 用途：莉芙飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Kìa, mình đổ được sáu nút, vận may như mầm non vừa nhú.',
        // 用途：莉芙飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình cất cánh êm rồi, cứ từng bước tiến lên.',
        // 用途：莉芙飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Trúng đúng đường tắt nhảy vọt, chặng này lớn nhanh thật.',
        // 用途：莉芙飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Xin lỗi nhé, bước mình vừa rơi vào ô bạn, đành gửi về sân bay.',
        // 用途：莉芙飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ôi, mới đi nửa đường đã bị đá về rồi, tiếc quá.',
        // 用途：莉芙飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Thêm một chiếc của mình về đích an toàn rồi.',
        // 用途：莉芙飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cả bốn chiếc thu hoạch về kho đủ cả, hôm nay thật may.',
      },
      male: {
        // 用途：芮可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Mỗi nút xúc xắc đều phải tính kỹ, đừng đi phí một bước nào.',
        // 用途：芮可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Trúng mánh! Ra sáu còn được đi thêm, quá lời luôn!',
        // 用途：芮可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình cất cánh rồi, quyết không đi đường vòng phí công.',
        // 用途：芮可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Trúng đường tắt lời cả khúc đường, nước này tiết kiệm ghê!',
        // 用途：芮可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ai bảo bạn chặn đường mình, đành đá về sân bay thôi.',
        // 用途：芮可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Chậc, cất công đi nửa vòng thành công cốc! Bạn đá gắt thật.',
        // 用途：芮可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc này cuối cùng cũng vào kho, chẳng uổng bước nào.',
        // 用途：芮可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Đủ bốn chiếc rồi! Tính toán chắt chiu, ván này mình thắng!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: '...Mình ngồi rồi. Mời đổ xúc xắc đi.',
        // 用途：诺珥飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: '...Là sáu nút. Mình được đổ thêm lượt.',
        // 用途：诺珥飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: '...Máy bay của mình cất cánh rồi.',
        // 用途：诺珥飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: '...Trúng đường tắt rồi, bay xa hẳn.',
        // 用途：诺珥飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: '...Xin lỗi, máy bay mình đụng trúng bạn.',
        // 用途：诺珥飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: '...Chiếc này bị đá về sân bay. Lần sau mình sẽ tránh.',
        // 用途：诺珥飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: '...Chiếc này vào đích an toàn rồi.',
        // 用途：诺珥飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: '...Mình hạng nhất. Hôm nay chơi rất vui.',
      },
      male: {
        // 用途：赛穆飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Đường bay và luật tôi đã kiểm tra xong. Đánh đúng luật thôi.',
        // 用途：赛穆飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút. Theo luật tôi tiếp tục lượt đổ kế tiếp.',
        // 用途：赛穆飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay tôi rời bến, trước hết giữ vững thế vòng ngoài.',
        // 用途：赛穆飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Phán đoán hướng đi chuẩn xác, mượn đường tắt tăng tốc.',
        // 用途：赛穆飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Trùng tuyến bay. Theo luật tôi đưa chiếc này về sân bay.',
        // 用途：赛穆飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Vừa nãy tôi sơ ý khoảng cách sau lưng, bị đá về tôi chịu.',
        // 用途：赛穆飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Thêm một máy bay vào đích an toàn. Lộ trình ổn định.',
        // 用途：赛穆飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Cả bốn chiếc hoàn thành êm xuôi, tôi hài lòng với hạng nhất.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Này, thi xem máy bay ai về đủ trước! Không nương tay đâu!',
        // 用途：缇澜飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Đẹp quá, sáu nút! Tay đang đỏ, xem mình đổ liên hoàn đây!',
        // 用途：缇澜飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình xé gió cất cánh, bỏ xa mấy cậu ngay thôi!',
        // 用途：缇澜飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Haha, mượn đường bay tắt vọt qua! Tốc độ này đã chưa?',
        // 用途：缇澜飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Đá trúng rồi! Cản đường bay của mình thì về sân bay xếp hàng!',
        // 用途：缇澜飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hừ, dám chặn đá máy bay mình giữa đường! Mình đuổi lại ngay!',
        // 用途：缇澜飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Thêm một chiếc cán đích! Ngôi nhất ngay trước mắt rồi!',
        // 用途：缇澜飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, nhất bảng về tay mình! Chưa phục thì đấu ván nữa!',
      },
      male: {
        // 用途：泊恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Vào ván thôi! Bị đá về sân bay cấm cáu đấy nhé!',
        // 用途：泊恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Chà, đổ ngay quả sáu nút, sướng hơn cả căng buồm xuôi gió!',
        // 用途：泊恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Nhổ neo cất cánh! Chiếc máy bay nhỏ ra khơi dạo gió đây!',
        // 用途：泊恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ồ, trúng đường tắt xuôi gió bay thẳng, chuyến đi quá hời!',
        // 用途：泊恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ái chà, hai ta tranh một tuyến rồi, mời cậu về sân bay trước!',
        // 用途：泊恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ối giời, vừa rời bến đã bị cậu đá văng về cầu tàu rồi!',
        // 用途：泊恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Cập bến êm ru! Thêm một chiếc của mình về nhà an toàn!',
        // 用途：泊恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Trúng mánh lớn! Hạng nhất rồi, hôm sau mời cả bàn hải sản!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Nhanh tay lên nào, cầm chắc xúc xắc, vào ván cho gọn!',
        // 用途：芮塔飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ổn áp, sáu nút! Nhân đà nóng tay mình đổ thêm lượt!',
        // 用途：芮塔飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình cất cánh gọn gàng, không lề mề ở sân bay!',
        // 用途：芮塔飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Đáp chuẩn đường tắt! Cú tăng tốc này mượt một mạch luôn!',
        // 用途：芮塔飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ai bảo đứng ngay chỗ mình đáp, về sân bay chạy lại đi!',
        // 用途：芮塔飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Chậc, vừa tăng tốc đã bị bạn đá về! Tức thật đấy!',
        // 用途：芮塔飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Khớp chuẩn từng ly, chiếc này của mình về đích đúng hẹn!',
        // 用途：芮塔飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Xong! Bốn chiếc về gọn gàng! Làm tiếp ván sau nào!',
      },
      male: {
        // 用途：柯斐飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Chơi cờ này giống bào gỗ, cứ từng bước chắc tay thôi.',
        // 用途：柯斐飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ừm, tôi đổ ra sáu nút, lại tiến thêm được một đoạn.',
        // 用途：柯斐飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay tôi cất cánh êm rồi, nhìn kỹ đường phía trước đã.',
        // 用途：柯斐飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Nối đúng đường tắt cùng màu, khít như khớp mộng gỗ vậy.',
        // 用途：柯斐飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Thật ngại quá, bước tôi tính lại vừa vặn đụng trúng chiếc bạn.',
        // 用途：柯斐飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Chiếc của tôi bị đá về sân bay rồi. Không sao, đi lại từ đầu.',
        // 用途：柯斐飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Đi từng bước vững vàng, thêm một chiếc êm xuôi về đích.',
        // 用途：柯斐飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Từng bước đưa đủ bốn chiếc về đích, hạng nhất thật vui.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Bàn cờ và xúc xắc tôi vừa lau sáng bóng. Mời vào ván.',
        // 用途：塞菈飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút, rất gọn gàng. Kế tiếp vẫn là lượt của tôi.',
        // 用途：塞菈飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay tôi cất cánh rồi, mong phía trước luôn quang đãng.',
        // 用途：塞菈飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Vượt qua đoạn đường tắt này thật sạch sẽ và gọn ghẽ.',
        // 用途：塞菈飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ô này có quân vướng chỗ, tôi dọn giúp bạn về sân bay.',
        // 用途：塞菈飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Lại làm lệch đường bay đẩy máy bay tôi về... thật đau đầu.',
        // 用途：塞菈飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc này về đích tinh tươm, nhìn thật dễ chịu.',
        // 用途：塞菈飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Bốn chiếc khép lại gọn gàng, tôi rất hài lòng với kết quả.',
      },
      male: {
        // 用途：诺铎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Nhìn kỹ đi, hôm nay tôi cho cậu thấy tay đổ xúc xắc chuẩn!',
        // 用途：诺铎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, sáu nút! Lực tay tôi căn chuẩn chỉnh chứ hả?',
        // 用途：诺铎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay tôi xuất trận rồi, đừng hòng cản đường dễ dàng!',
        // 用途：诺铎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hừ, đạp chuẩn đường tắt bay vọt! Bản lĩnh thật là đây!',
        // 用途：诺铎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Chạm trán đường hẹp không nương tay, về sân bay đợi đi!',
        // 用途：诺铎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Hừ, cú đá này cũng có lực đấy. Tôi ghi nhớ món nợ này.',
        // 用途：诺铎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Đủ độ lửa rồi, chiếc này của tôi cắm đích vững chãi!',
        // 用途：诺铎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, tay nghề thật ở đâu cũng thắng! Hạng nhất tôi nhận!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cạch—đã kiểm đếm đủ quân cờ, bắt đầu chiến thôi!',
        // 用途：薇珀飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ồ, sáu nút! Lượt thưởng mình không khách sáo đâu, đi tiếp!',
        // 用途：薇珀飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình xuất kho cất cánh, tranh ngay vị trí đẹp!',
        // 用途：薇珀飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Cạch—bay thẳng đường tắt, hiệu suất nước này lời to!',
        // 用途：薇珀飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ai bảo đậu vào ô sổ của mình? Về sân bay đăng ký lại đi!',
        // 用途：薇珀飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ái chà, mới đi nửa chặng bị đá về kho, mình ghi sổ đấy!',
        // 用途：薇珀飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Cạch—thêm một chiếc nhập kho đúng giờ, khớp tiến độ!',
        // 用途：薇珀飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Thắng đậm! Kiểm kê thứ hạng tối nay mình đứng nhất!',
      },
      male: {
        // 用途：米昂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'À... mình vừa xếp thẳng máy bay rồi, mong bạn nhẹ tay.',
        // 用途：米昂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ơ, mình lại đổ ra sáu nút sao... thế mình đổ thêm nhé.',
        // 用途：米昂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Xin lỗi, máy bay nhỏ của mình cũng chuẩn bị cất cánh.',
        // 用途：米昂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'À, trúng đường tắt bay xa quá, mình hơi hồi hộp.',
        // 用途：米昂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Xin lỗi nhé, mình đi vừa đúng ô này, lỡ đụng bạn mất...',
        // 用途：米昂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ui, chiếc này bị đá về sân bay rồi... để mình xếp lại.',
        // 用途：米昂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'May quá, chiếc máy bay này của mình về đích an toàn rồi.',
        // 用途：米昂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Ơ, mình được hạng nhất thật sao? Lòng bàn tay nóng ran.',
      },
    },
    research: {
      female: {
        // 用途：芙缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Oa, phân bố ngẫu nhiên của xúc xắc thú vị quá! Chơi ngay đi!',
        // 用途：芙缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oa, sáu nút! Xác suất ra sáu của mình hôm nay siêu cao!',
        // 用途：芙缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay nhỏ cất cánh rồi! Xem nó sẽ bay tới đâu nào!',
        // 用途：芙缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Nhìn kìa, kích hoạt đường bay tắt rồi! Cú nhảy kỳ diệu quá!',
        // 用途：芙缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ái chà, trùng điểm đáp! Mình đưa cậu về vạch xuất phát nhé!',
        // 用途：芙缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ủa, mới ra cửa đã bị đá về rồi sao? Mình phải ghi sổ ngay!',
        // 用途：芙缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Mẫu thí nghiệm về đích an toàn! Ghi ngay vào sổ tay thôi!',
        // 用途：芙缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Tuyệt vời! Thí nghiệm Cờ Máy Bay thành công, mình hạng nhất!',
      },
      male: {
        // 用途：伊珞飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ừm, để tôi mượn ván này kiểm chứng mô hình xác suất.',
        // 用途：伊珞飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút, xác suất một phần sáu trúng đúng dự kiến. Đổ tiếp.',
        // 用途：伊珞飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay tôi rời bến, tính trước khoảng cách an toàn vòng ngoài.',
        // 用途：伊珞飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Rơi đúng đường tắt cùng màu, giá trị kỳ vọng nước này tối đa.',
        // 用途：伊珞飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Theo tính toán, đưa chiếc này về sân bay là phương án tối ưu.',
        // 用途：伊珞飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Lạ thật, xác suất truy kích thấp vậy mà bạn vẫn đá trúng.',
        // 用途：伊珞飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Về đích chuẩn xác, không lãng phí một bước thừa nào.',
        // 用途：伊珞飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hừm, xem ra suy luận lộ trình của tôi qua được kiểm chứng.',
      },
    },
    merchant: {
      female: {
        // 用途：赛琳飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Này, chơi cờ phải đi cho thoáng và sòng phẳng! Vào ván thôi!',
        // 用途：赛琳飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Haha, sáu nút to đùng! Vận đỏ gõ cửa, đổ tiếp phát nữa!',
        // 用途：赛琳飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình phóng khoáng cất cánh, chạy chuyến đường dài đây!',
        // 用途：赛琳飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Ồ, vớ được đường tắt lớn! Chuyến bay này lời chắc nịch!',
        // 用途：赛琳飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Này, kẻ nào chắn đường buôn thì về sân bay xếp lịch lại nhé!',
        // 用途：赛琳飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ồ, cú tập kích này gắt đấy, suýt nữa mình nhìn sót!',
        // 用途：赛琳飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Hàng tới đích! Thêm một máy bay mình nhập kho gọn ghẽ!',
        // 用途：赛琳飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Haha, đầy ắp chiến thắng! Hôm nay mình bay sướng nhất bàn!',
      },
      male: {
        // 用途：洛缇飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hôm nay không cân hàng, ta dùng xúc xắc phân cao thấp nhé.',
        // 用途：洛缇飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Chà, tay khéo lăn ra sáu nút, tôi xin đổ thêm một lượt.',
        // 用途：洛缇飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Không vội, để chiếc máy bay tôi thong thả lên đường băng.',
        // 用途：洛缇飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Khéo gặp đường tắt xuôi gió, nói thật kèo này quá hời.',
        // 用途：洛缇飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Đa tạ nhé, tôi đáp đúng ô này, đành mời bạn về uống trà.',
        // 用途：洛缇飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Chà, vừa bay trơn đã bị mời về, tôi thua tâm phục khẩu phục.',
        // 用途：洛缇飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Thêm một chiếc yên vị về đích, thong thả mà vừa vặn.',
        // 用途：洛缇飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Bình tĩnh ẵm hạng nhất, hôm sau mời cả nhà uống trà bàn cờ.',
      },
    },
    orders: {
      female: {
        // 用途：茜梨飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Hứ, tiện rảnh nên mới chơi cùng cậu đấy, bắt đầu nhanh đi!',
        // 用途：茜梨飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút! Đổ thêm thôi mà, tay mình vốn đỏ sẵn rồi!',
        // 用途：茜梨飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình cất cánh rồi! Cậu đừng lề mề tụt lại sau nhé!',
        // 用途：茜梨飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Hứ, trúng đường tắt bay vọt! Mình đâu có đắc ý đâu!',
        // 用途：茜梨飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Này, ai bảo cậu đứng giữa đường? Đá về sân bay đừng trách!',
        // 用途：茜梨飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Gì cơ! Cậu dám đá máy bay mình về à? Cậu cố tình đấy hả!',
        // 用途：茜梨飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Thêm một chiếc gọn gàng về đích, với mình quá dễ dàng!',
        // 用途：茜梨飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Hạng nhất tất nhiên là của mình! Muốn phục thù cứ gọi!',
      },
      male: {
        // 用途：奥林飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Lời hứa chơi cùng bạn tôi luôn nhớ, cứ thong thả đổ xúc xắc.',
        // 用途：奥林飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Là sáu nút. May mắn cho tôi đi thêm bước, tôi đổ tiếp.',
        // 用途：奥林飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay tôi cất cánh thuận lợi rồi, giờ bay từng bước tới.',
        // 用途：奥林飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Gặp đúng đường tắt cùng màu, đoạn này đi thật thuận lòng.',
        // 用途：奥林飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Xin lỗi nhé, luật vậy nên đành mời chiếc này về sân bay.',
        // 用途：奥林飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Máy bay tôi bị đá về rồi. Không sao, lát nữa lại cất cánh.',
        // 用途：奥林飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc này về đích đúng hẹn rồi, tôi thấy rất yên tâm.',
        // 用途：奥林飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Chơi trọn ván êm ả cùng mọi người còn vui hơn đoạt giải nhất.',
      },
    },
    construction: {
      female: {
        // 用途：妮娅飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Ánh sao dẫn ta giáng lâm bàn cờ! Kết giới bầu trời, mở!',
        // 用途：妮娅飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ấn Lục Mang Tinh hiển linh! Ta kích hoạt bí thuật đổ đôi!',
        // 用途：妮娅飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Tiến lên, chiến cơ Tinh Văn! Cất cánh tung hoành trời cao!',
        // 用途：妮娅飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Khởi động bước nhảy Tinh Quỹ! Xem ta vượt ngang chân trời!',
        // 用途：妮娅飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Kẻ cản đường sao, nếm vị sao băng rơi rồi về sân bay đi!',
        // 用途：妮娅飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Oa! Kết giới chiến cơ vỡ rồi, ta quên niệm chú khiên chắn!',
        // 用途：妮娅飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiến cơ Tinh Văn khải hoàn... Ơ, đừng khen ta ngầu mãi thế!',
        // 用途：妮娅飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Quán quân thuộc Ma đạo sĩ Tinh tú! ...Không đỏ mặt sau bản vẽ đâu!',
      },
      male: {
        // 用途：赫曼飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Tôi đặt chú thỏ ở góc bàn xem cờ đã, rồi mình bắt đầu nhé.',
        // 用途：赫曼飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Ôi, tôi nhẹ tay đổ mà lại ra sáu nút, bất ngờ quá!',
        // 用途：赫曼飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay tròn trịa đáng yêu quá, tôi nhấc thật nhẹ cho cất cánh.',
        // 用途：赫曼飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Oa, bay dọc đường màu sắc này giống hệt dải ruy băng bay vậy!',
        // 用途：赫曼飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Thật xin lỗi, tay tôi to lỡ đụng quân bạn, có đau không đấy?',
        // 用途：赫曼飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Ừm, máy bay nhỏ bị đá về rồi, chú thỏ cũng tủi thân thay tôi.',
        // 用途：赫曼飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc nhỏ của tôi về đích bình an rồi, nhẹ cả người.',
        // 用途：赫曼飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Tôi lại được hạng nhất sao... mừng đến rưng rưng mắt luôn.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Keng keng—mình không phải trẻ con! Giám đốc cũng chơi cờ!',
        // 用途：蜜可飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Oa, sáu nút to! Thêm lượt rồi, Giám đốc sắp dẫn đầu!',
        // 用途：蜜可飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Cất cánh! Chuyến bay chủ lực của Giám đốc tăng tốc xuất phát!',
        // 用途：蜜可飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Trúng đường tắt bay vọt! Sướng như doanh số tăng kịch trần!',
        // 用途：蜜可飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Ai chắn tuyến bay của Giám đốc thì về sân bay lấy số lại nhé!',
        // 用途：蜜可飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tức phồng má! Ai cho đá máy bay Giám đốc, cấm coi mình là trẻ con!',
        // 用途：蜜可飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Keng keng! Thêm một chuyến của Giám đốc cập bến đẹp mắt!',
        // 用途：蜜可飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Giám đốc nhẹ nhàng đứng nhất! Rung chuông ăn mừng đi nào!',
      },
      male: {
        // 用途：克洛飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Đồng hồ đã đặt lại. Hãy tính tỷ lệ thắng của ván cờ này.',
        // 用途：克洛飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút, cộng thêm một lượt. Lợi thế kỳ vọng đang nghiêng về tôi.',
        // 用途：克洛飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Quân đầu tiên đã cất cánh, tôi bố trí vững tuyến vòng ngoài.',
        // 用途：克洛飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Tôi đẩy gọng kính—đúng đường tắt, biên độ lời bước rất khá.',
        // 用途：克洛飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Chặn đứng chuẩn xác. Đưa máy bay bạn về sân bay là có lợi nhất.',
        // 用途：克洛飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Lại bị bạn đuổi từ sau đá về... Tôi đánh giá thấp độ quyết liệt rồi.',
        // 用途：克洛飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Thêm một chiếc chốt sổ về đích đúng hạn, sai số trong dự kiến.',
        // 用途：克洛飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Chung cuộc hạng nhất. Tôi khẽ đẩy kính; tính toán quả không sai.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Cờ Máy Bay đi chậm thôi, để bạn ở lâu hơn.',
        // 用途：罗莎飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút! Xúc xắc muốn mình đi nữa, bạn nhỉ?',
        // 用途：罗莎飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Máy bay mình cất cánh, bám sát sau bạn nhé.',
        // 用途：罗莎飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Mình đi đường tắt để bay tới bên bạn sớm.',
        // 用途：罗莎飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Về sân bay đợi mình nha, rồi cùng bay lại.',
        // 用途：罗莎飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Bạn đá mình về à... Không nỡ để mình đi sao?',
        // 用途：罗莎飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Máy bay mình về nhà rồi. Chỗ kế để cho bạn.',
        // 用途：罗莎飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Mình thắng! Chưa muốn tan, chơi tiếp nha?',
      },
      male: {
        // 用途：卢西飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Xúc xắc do vận may. May về phía ai, cứ xem.',
        // 用途：卢西飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút. Đừng soi tay áo tôi, không có gì.',
        // 用途：卢西飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Tôi cất cánh. Các vị đi trước, tôi chưa vội.',
        // 用途：卢西飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Đường tắt này, lượt trước tôi đã ngắm sẵn.',
        // 用途：卢西飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Thất lễ rồi. Chỗ bạn đẹp quá, tôi đành ghé.',
        // 用途：卢西飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Đá đẹp lắm. Món này tôi sẽ trả lịch sự nhé.',
        // 用途：卢西飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Lại một chiếc về. Không vội chứ đâu có chậm.',
        // 用途：卢西飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Đa tạ. Các vị lỡ hai cơ hội, đoán xem ở đâu?',
      },
    },
    house: {
      female: {
        // 用途：琪珂飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Chọn máy bay! Bánh chiếc bạn mình chưa đụng!',
        // 用途：琪珂飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút! Hì hì, mình đổ tiếp, cứ nhìn đi!',
        // 用途：琪珂飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Vặn chìa khóa, bay lên! Đố ai đuổi kịp mình!',
        // 用途：琪珂飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Mình luồn đường tắt! Mọi người còn xếp hàng!',
        // 用途：琪珂飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Bùm! Về sân bay đi nhé, cửa mình mở sẵn rồi!',
        // 用途：琪珂飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Dám đá mình! Đợi đó, lát mình ú òa sau lưng!',
        // 用途：琪珂飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Về nhà! Cởi giày vào phòng, khóa trái cửa!',
        // 用途：琪珂飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Mình thắng! Ai thua nhớ khen mình dễ thương!',
      },
      male: {
        // 用途：诺恩飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Chơi Cờ Máy Bay đi. Ít ra bố cục bàn hợp lý.',
        // 用途：诺恩飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Sáu nút. Tôi chẳng làm gì, may mắn tự tới.',
        // 用途：诺恩飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Tôi bay. Đường băng chẳng lót thảm, ổn đấy.',
        // 用途：诺恩飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Đi đường tắt. Làm đường là để đi, chuẩn rồi.',
        // 用途：诺恩飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Xin lỗi, chắn lối. Mời về sân bay đăng ký.',
        // 用途：诺恩飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Tôi bị đá về. ...Thôi, biết ngay chẳng êm.',
        // 用途：诺恩飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Chiếc này đậu xong, ngay ngắn, chẳng lệch.',
        // 用途：诺恩飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Tôi thắng. Khỏi vỗ tay, tan bàn êm là được.',
      },
    },
    robot: {
      female: {
        // 用途：穗序飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Robot Tuệ Tự vào vị trí. Đã nạp giao thức Cờ Máy Bay.',
        // 用途：穗序飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Xúc xắc hiển thị 6. Đã kích hoạt quyền đổ thêm lượt.',
        // 用途：穗序飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Đạt điều kiện cất cánh. Quân cờ đã vào đường bay ngoài.',
        // 用途：穗序飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Kích hoạt tăng tốc cùng màu. Quãng đường rút ngắn đáng kể.',
        // 用途：穗序飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Phát hiện va chạm ô đáp. Đã trả mục tiêu về sân đỗ.',
        // 用途：穗序飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Cảnh báo: quân bị đá về. Đang hiệu chỉnh trọng số né tránh.',
        // 用途：穗序飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Quân cờ về đích chính xác. Đã cập nhật tiến độ hoàn thành.',
        // 用途：穗序飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Kết thúc ván, Tuệ Tự hạng nhất. Mô-đun cảm xúc ghi: vui vẻ.',
      },
      male: {
        // 用途：衡尺飞行棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        greet: 'Robot Cân Thước trực tuyến. Đã kiểm ô bàn cờ, sẵn sàng.',
        // 用途：衡尺飞行棋掷出 6 点连掷惊喜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        rollSix: 'Phát hiện nút 6. Lệnh đổ xúc xắc bổ sung đã xếp hàng đợi.',
        // 用途：衡尺飞行棋飞机起飞出航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        takeoff: 'Xác nhận lệnh cất cánh. Một quân đã triển khai tại điểm đầu.',
        // 用途：衡尺飞行棋触发同色跳格或航线飞跃气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        shortcut: 'Đã nối tuyến đường tắt. Kiểm định quãng dịch chuyển đạt.',
        // 用途：衡尺飞行棋撞落对手棋子返航气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumpAttack: 'Tính toán đánh chặn trúng đích. Tọa độ địch đã đặt lại.',
        // 用途：衡尺飞行棋自己棋子被撞回机场气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        bumped: 'Đã lưu sự kiện quân về sân bay. Sắp hiệu chỉnh khoảng an toàn.',
        // 用途：衡尺飞行棋己方飞机安全抵达终点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        arrive: 'Kiểm định đơn chiếc về đích đạt. Số lượt còn lại giảm.',
        // 用途：衡尺飞行棋终局夺冠感言气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
        matchWin: 'Đủ bốn chiếc về đích, Cân Thước hạng nhất. Chẩn đoán... vui.',
      },
    },
  },
  sugoroku: {
    lobby: {
      // 用途：双六开局配置赛程长度分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      courseLabel: 'Độ dài chặng',
      // 用途：双六开局配置短途赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseShort: 'Chặng ngắn',
      // 用途：双六开局配置标准赛程按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      courseStandard: 'Tiêu chuẩn',
      // 用途：双六开局配置冲线规则分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      finishLabel: 'Luật về đích',
      // 用途：双六开局配置超出即胜按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishOvershoot: 'Vượt đích thắng',
      // 用途：双六开局配置精确冲线按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      finishExact: 'Đúng bước đích',
    },
    table: {
      // 用途：双六棋盘操作区提示条：轮到玩家掷骰（宽 220px，13px 字）｜上限：全角 16／半角 30
      yourTurnRoll: 'Đến lượt bạn đổ xúc xắc',
      // 用途：双六棋盘操作区提示条：提示掷骰前可使用手牌道具（宽 220px，12px 字）｜上限：全角 18／半角 33
      yourTurnItemHint: 'Có thể dùng đạo cụ trước khi đổ',
      // 用途：双六棋盘底部双骰激活态掷骰主按钮（宽 96px，15px 字）｜上限：全角 6／半角 11
      rollDouble: 'Đổ đôi',
      // 用途：双六棋盘单骰结果提示，{n} 为点数（宽 160px，13px 字）｜上限：全角 12／半角 22
      rolled: 'Đổ được {n} nút',
      // 用途：双六棋盘双骰结果提示，{a}、{b} 为两颗骰子点数，{n} 为总点数（宽 220px，13px 字）｜上限：全角 16／半角 30
      rolledDouble: 'Đổ đôi được {a}+{b}={n} nút',
      // 用途：双六棋盘玩家角色气泡第一人称台词：茶歇停步跳过本回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      skipRestSelf: 'Lượt này mình uống trà nghỉ chân, lượt sau đi tiếp!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发连掷奖励（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bonusRoll: 'Vận tay đỏ quá, mình đổ thêm lượt nữa!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：幸运护盾抵挡负面效果（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      shieldBlocked: 'May mà có khiên, mình chặn gọn rồi!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：同格相遇拍肩借力前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bumpBoostSelf: 'Gặp ngay bạn đồng hành, vỗ vai lấy đà vọt lên!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：道具手牌已满改为加速前冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      fullHandBoost: 'Đạo cụ đầy tay rồi, đổi thành tăng tốc lao tới luôn!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：使用道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      useItemSelf: 'Quyết định rồi, mình dùng “{item}” đây!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：发动火箭飞冲（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      rocketSelf: 'Tên lửa khai hỏa, mình tăng tốc lao vọt!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：主动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swapSelf: 'Hì, mình đổi chỗ với {target} rồi!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：被动与目标互换位置，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      swappedSelf: 'Ôi, mình bị đổi chỗ với {target} rồi!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：向目标丢出香蕉皮，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaThrowSelf: 'Đỡ nhé, mình ném vỏ chuối cho {target}!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：香蕉皮被目标护盾挡下，{target} 为目标角色名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      bananaBlockedSelf: 'Ái chà, khiên {target} chặn mất chiêu mình!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩滑后退无格数提示（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slippedSelf: 'Ui da, mình trượt chân lùi lại rồi!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：触发落后者追赶冲刺，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      catchupSelf: 'Bứt một mạch {n} ô, mình đuổi kịp rồi!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：抽到新道具，{item} 为道具名（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      gainItemSelf: 'Tuyệt quá, mình rút được “{item}”!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中顺风格前冲，{n} 为前进格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      boostSelf: 'Gió xuôi đẩy tới, mình vọt thêm {n} ô!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中打滑格后退，{n} 为后退格数（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      slipSelf: 'Ôi, mình trượt chân lùi mất {n} ô rồi!',
      // 用途：双六棋盘玩家角色气泡第一人称台词：踩中茶歇格停步休息（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      restSelf: 'Nghỉ chút đã, mình uống ngụm trà rồi đi tiếp.',
      // 用途：双六遥控骰子选点数弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickDiceTitle: 'Chọn số nút muốn đổ',
      // 用途：双六互换或香蕉道具选目标弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      pickTargetTitle: 'Chọn bạn mục tiêu',
      // 用途：双六棋盘各席位角落当前进度徽标，{cur} 为当前格数，{goal} 为终点格数（宽 56px，11px 字）｜上限：全角 5／半角 9
      tileProgress: '{cur}/{goal}',
      // 用途：双六棋盘席位状态标签：茶歇停步（宽 44px，11px 字）｜上限：全角 4／半角 7
      restTag: 'Nghỉ trà',
      // 用途：双六棋盘席位状态标签：持有护盾（宽 44px，11px 字）｜上限：全角 4／半角 7
      shieldTag: 'Khiên',
      // 用途：双六棋盘席位状态标签：双骰生效（宽 44px，11px 字）｜上限：全角 4／半角 7
      doubleTag: 'Đổ đôi',
      // 用途：放弃双六对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Bạn chắc chắn muốn bỏ ván Sugoroku này và về Quán Cờ Bàn không?',
      // 用途：双六开局仪式横幅主标题（横幅宽 280px，30px 字）｜上限：全角 9／半角 17
      matchStartBanner: 'Bắt đầu ván',
      // 用途：双六开局仪式横幅副标题先手标注，{color} 为阵营色标签（横幅宽 280px，13px 字）｜上限：全角 8／半角 15
      firstTurnTag: '{color} đi trước',
      // 用途：双六棋盘事件横幅：顺风前冲，{n} 为前进格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBoost: 'Xuôi gió tiến thêm +{n} ô!',
      // 用途：双六棋盘事件横幅：打滑后退，{n} 为后退格数（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSlip: 'Trượt chân lùi {n} ô!',
      // 用途：双六棋盘事件横幅：触发连掷奖励（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBonus: 'Đổ thêm bất ngờ! Đổ tiếp nào!',
      // 用途：双六棋盘事件横幅：踩中庄园茶歇停步（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRest: 'Nghỉ trà trang trại! Dừng lượt sau',
      // 用途：双六棋盘事件横幅：获得新道具，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerGainItem: 'Nhận đạo cụ: {item}',
      // 用途：双六棋盘事件横幅：手牌已满改为前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerFullHand: 'Đầy đạo cụ! Đổi thành xuôi gió vọt lên',
      // 用途：双六棋盘事件横幅：同格拍肩借力前冲（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBumpBoost: 'Vỗ vai lấy đà! Lao vọt phía trước',
      // 用途：双六棋盘事件横幅：幸运护盾抵挡生效（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerShield: 'Khiên May Mắn chặn gọn rắc rối!',
      // 用途：双六棋盘事件横幅：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerUseItem: '{name} dùng {item}!',
      // 用途：双六棋盘事件横幅：火箭飞冲发动（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerRocket: 'Tên lửa phóng vọt! Toàn tốc tiến lên!',
      // 用途：双六棋盘事件横幅：香蕉陷阱命中，{target} 为目标角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerBanana: '{target} giẫm vỏ chuối trượt lùi!',
      // 用途：双六棋盘事件横幅：位置互换生效，{name} 与 {target} 为双方角色名（横幅宽 280px，15px 字）｜上限：全角 18／半角 33
      bannerSwap: '{name} đổi chỗ với {target}!',
    },
    items: {
      // 用途：双六道具全名：双倍骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      doubleDice: 'Xúc Xắc Đôi',
      // 用途：双六道具手牌短名：双倍骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      doubleDiceShort: 'Đổ đôi',
      // 用途：双六道具说明：双倍骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      doubleDiceDesc: 'Lượt này đổ liền hai xúc xắc, đi theo tổng số nút.',
      // 用途：双六道具全名：遥控骰子（宽 120px，14px 字）｜上限：全角 8／半角 15
      remoteDice: 'Xúc Xắc Chọn Số',
      // 用途：双六道具手牌短名：遥控骰子（宽 56px，12px 字）｜上限：全角 4／半角 8
      remoteDiceShort: 'Chọn số',
      // 用途：双六道具说明：遥控骰子（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      remoteDiceDesc: 'Tự chọn nút bất kỳ từ 1–6 để đáp đúng ô mong muốn.',
      // 用途：双六道具全名：位置互换（宽 120px，14px 字）｜上限：全角 8／半角 15
      swapPlace: 'Hoán Đổi Vị Trí',
      // 用途：双六道具手牌短名：位置互换（宽 56px，12px 字）｜上限：全角 4／半角 8
      swapPlaceShort: 'Đổi chỗ',
      // 用途：双六道具说明：位置互换（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      swapPlaceDesc: 'Chọn một bạn chơi để đổi ngay vị trí trên bàn cờ.',
      // 用途：双六道具全名：香蕉陷阱（宽 120px，14px 字）｜上限：全角 8／半角 15
      bananaTrap: 'Bẫy Vỏ Chuối',
      // 用途：双六道具手牌短名：香蕉陷阱（宽 56px，12px 字）｜上限：全角 4／半角 8
      bananaTrapShort: 'Chuối',
      // 用途：双六道具说明：香蕉陷阱（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      bananaTrapDesc: 'Ném vỏ chuối vào một bạn chơi khiến họ trượt lùi lại.',
      // 用途：双六道具全名：火箭飞冲（宽 120px，14px 字）｜上限：全角 8／半角 15
      rocketDash: 'Tên Lửa Phóng',
      // 用途：双六道具手牌短名：火箭飞冲（宽 56px，12px 字）｜上限：全角 4／半角 8
      rocketDashShort: 'Tên lửa',
      // 用途：双六道具说明：火箭飞冲（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      rocketDashDesc: 'Lao vọt lên trước một đoạn dài để bứt phá ngay lập tức.',
      // 用途：双六道具全名：幸运护盾（宽 120px，14px 字）｜上限：全角 8／半角 15
      luckyShield: 'Khiên May Mắn',
      // 用途：双六道具手牌短名：幸运护盾（宽 56px，12px 字）｜上限：全角 4／半角 8
      luckyShieldShort: 'Khiên',
      // 用途：双六道具说明：幸运护盾（宽 240px，12px 字）｜上限：每行全角 20／半角 36，最多 2 行
      luckyShieldDesc: 'Nhận một lớp khiên tự động chặn hiệu ứng xấu kế tiếp.',
    },
    events: {
      // 用途：双六惊喜事件横幅：全体顺风前冲（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: 'Tiệc xuôi gió! Cả bàn cùng lao vọt về trước!',
      // 用途：双六惊喜事件横幅：大风吹全体位置轮换（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: 'Gió lớn thổi qua! Mọi người xoay vòng đổi chỗ!',
      // 用途：双六惊喜事件横幅：随机两人互换，{name} 与 {target} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: 'Đổi chiều bất ngờ! {name} và {target} hoán vị!',
      // 用途：双六惊喜事件横幅：落后者追赶冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: 'Bứt tốc ngược dòng! {name} lao lên {n} ô!',
      // 用途：双六惊喜事件横幅：幸运双骰降临（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: 'Vận may gõ cửa! Nhận ngay trợ lực Xúc Xắc Đôi!',
      // 用途：双六惊喜事件横幅：领先者踩滑退步，{target} 为领先角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: 'Dẫn đầu bất cẩn! {target} trượt chân lùi bước!',
      // 用途：双六惊喜事件横幅：领跑事件额外赠礼，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlipGift: 'Quà bất ngờ! Tặng thêm một {item}!',
      // 用途：双六惊喜事件横幅：彩虹桥飞跃（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: 'Cầu vồng hiện ra! Lướt theo sắc màu vọt xa!',
      // 用途：双六惊喜事件横幅：扭蛋派对全员领道具（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: 'Tiệc gacha mở hội! Cả nhà đồng loạt nhận đạo cụ!',
    },
    callouts: {
      // 用途：双六特写头顶效果提示：角色使用道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      useItem: '{name} dùng “{item}”!',
      // 用途：双六特写头顶效果提示：角色对目标使用道具，{name} 为角色名，{target} 为目标角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      useItemOnTarget: '{name} dùng “{item}” lên {target}!',
      // 用途：双六特写头顶效果提示：使用位置互换道具，{name} 与 {target} 为双方角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      swapItem: '{name} đổi chỗ với {target}!',
      // 用途：双六特写头顶效果提示：顺风前冲，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      boost: '{name} xuôi gió lao lên +{n} ô!',
      // 用途：双六特写头顶效果提示：同格拍肩借力前冲，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bumpBoost: '{name} vỗ vai lấy đà +{n} ô!',
      // 用途：双六特写头顶效果提示：手牌已满改为加速，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      fullHandBoost: '{name} đầy đạo cụ, tăng tốc +{n} ô!',
      // 用途：双六特写头顶效果提示：踩滑后退，{name} 为角色名，{n} 为后退格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      slip: '{name} trượt chân lùi -{n} ô!',
      // 用途：双六特写头顶效果提示：触发连掷奖励，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bonusRoll: '{name} được đổ thêm! Đổ lần nữa!',
      // 用途：双六特写头顶效果提示：踩中茶歇停步一回合，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rest: '{name} nghỉ trà, dừng 1 lượt',
      // 用途：双六特写头顶效果提示：抽到新道具，{name} 为角色名，{item} 为道具名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gainItem: '{name} nhận đạo cụ “{item}”!',
      // 用途：双六特写头顶效果提示：幸运护盾抵挡负面效果，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      shieldBlock: 'Khiên của {name} chặn gọn rắc rối!',
      // 用途：双六特写头顶效果提示：触发顺风气球全员前进，{name} 为触发者名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      tailwindAll: '{name}: bóng xuôi gió! Cả bàn +{n} ô!',
      // 用途：双六特写头顶效果提示：触发大风吹全员轮换位置，{name} 为触发者名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      bigWindRotate: '{name} gọi gió lớn! Cả bàn đổi chỗ!',
      // 用途：双六特写头顶效果提示：触发随机惊喜对调，{name} 为触发者名，{target} 为互换对象名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      randomSwap: '{name} đổi chỗ bất ngờ với {target}!',
      // 用途：双六特写头顶效果提示：触发借力冲刺，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      catchupDash: '{name} bứt tốc đuổi kịp +{n} ô!',
      // 用途：双六特写头顶效果提示：触发双倍好运获得双骰，{name} 为角色名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      luckyDouble: '{name} gặp may đôi! Nhận Xúc Xắc Đôi!',
      // 用途：双六特写头顶效果提示：触发领跑陷阱致目标打滑，{name} 为触发者名，{target} 为领先者名，{n} 为后退格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      leaderSlip: '{name} gài bẫy! {target} trượt -{n} ô!',
      // 用途：双六特写头顶效果提示：架起彩虹桥飞跃前进，{name} 为角色名，{n} 为前进格数（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      rainbowBridge: '{name} bắc cầu vồng! Bay vọt +{n} ô!',
      // 用途：双六特写头顶效果提示：开启扭蛋派对全员领道具，{name} 为触发者名（横幅宽 280px，14px 字）｜上限：全角 20／半角 36
      gachaParty: '{name} mở tiệc gacha! Cả bàn nhận đạo cụ!',
    },
    rulesModal: {
      // 用途：双六规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Luật chơi Sugoroku',
      // 用途：双六规则弹窗段落小标题：竞速与冲线（宽 260px，15px 字）｜上限：全角 17／半角 31
      raceTitle: 'Đua bước & Về đích',
      // 用途：双六规则弹窗正文：竞速与冲线说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      raceBody: 'Lần lượt đổ xúc xắc đi dọc đường trang trại, ai qua đích trước sẽ thắng; ở chế độ Đúng bước đích, bước dư phải lùi lại.',
      // 用途：双六规则弹窗段落小标题：奇趣格子（宽 260px，15px 字）｜上限：全角 17／半角 31
      tilesTitle: 'Ô đặc biệt thú vị',
      // 用途：双六规则弹窗正文：奇趣格子说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      tilesBody: 'Đường đi có các ô xuôi gió tăng tốc, trượt lùi, đổ thêm, nghỉ trà trang trại, nhận đạo cụ và sự kiện lễ hội.',
      // 用途：双六规则弹窗段落小标题：欢快道具（宽 260px，15px 字）｜上限：全角 17／半角 31
      itemsTitle: 'Đạo cụ vui nhộn',
      // 用途：双六规则弹窗正文：欢快道具说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      itemsBody: 'Trước khi đổ có thể dùng Đổ đôi, Chọn số, Đổi chỗ, Chuối, Tên lửa hoặc Khiên; đầy tay nhận thêm sẽ đổi thành lao tới.',
      // 用途：双六规则弹窗段落小标题：拍肩借力与连锁（宽 260px，15px 字）｜上限：全角 17／半角 31
      chainTitle: 'Vỗ vai lấy đà & Chuỗi hiệu ứng',
      // 用途：双六规则弹窗正文：拍肩借力与连锁说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      chainBody: 'Gặp bạn cùng ô có thể vỗ vai lấy đà vọt lên; đáp liên tiếp vào ô đặc biệt sẽ tạo chuỗi bứt phá rộn ràng.',
    },
    result: {
      // 用途：双六终局排行各席位进度显示，{cur} 为最终格数，{goal} 为终点格数（宽 96px，13px 字）｜上限：全角 7／半角 13
      progressUnit: 'Ô {cur}/{goal}',
      // 用途：双六终局排行已冲线徽标（宽 88px，12px 字）｜上限：全角 7／半角 13
      finishedTag: 'Đã về đích',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bàn cờ và thẻ đạo cụ mình xếp gọn rồi, chơi Sugoroku thôi!',
          // 用途：露斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ái chà, làn gió xuôi này tiết kiệm bao bước, vượt lịch rồi!',
          // 用途：露斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vận tay đẹp quá, mình được đổ thêm lượt, phải tính kỹ đây.',
          // 用途：露斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ôi, giẫm trúng chuối trượt lùi mất rồi! Phải xếp lại đường đi.',
          // 用途：露斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ô này đảo vị trí cả bàn lên luôn, không khí rộn ràng quá!',
          // 用途：露斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Thẻ đạo cụ này mình giữ đến giờ mới dùng, thật đúng lúc.',
          // 用途：露斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng ô nghỉ trà thở chút, mình uống ngụm nước lượt sau đi tiếp.',
          // 用途：露斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình cán đích đầu tiên rồi, chuyến đi sắp xếp quá chuẩn!',
        },
        male: {
          // 用途：维诺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Các ô đường và đạo cụ tôi đã kiểm đủ. Ta bắt đầu theo lượt.',
          // 用途：维诺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Đợt xuôi gió này rất đáng kể, lịch trình tôi vượt dự kiến.',
          // 用途：维诺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Nút rất tốt. Tôi được thêm lượt đổ, vừa khớp kế hoạch.',
          // 用途：维诺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tôi trượt chân lùi mấy bước, đoạn vừa rồi tôi tính sót rồi.',
          // 用途：维诺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Sự kiện đột xuất làm đảo đội hình, tôi cần rà lại thứ tự.',
          // 用途：维诺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Đạo cụ này tôi để dành đúng thời điểm. Mời xem hiệu quả.',
          // 用途：维诺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Vừa hay nghỉ trà một lượt, tôi tranh thủ tính nước đi sau.',
          // 用途：维诺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi về đích trước tiên, nhịp độ ván Sugoroku này rất dễ chịu.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Trà bánh và xúc xắc đã sẵn sàng, mình chơi thật thoải mái nhé.',
          // 用途：瑟菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Làn gió nhẹ đưa mình tiến xa hẳn, chặng này thật thong dong.',
          // 用途：瑟菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ôi, vận may chiều lòng mình quá, lại được đổ thêm lượt rồi.',
          // 用途：瑟菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ôi, mình trượt chân lùi vài ô mất rồi, thật là sơ suất quá.',
          // 用途：瑟菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Sự kiện lần này bất ngờ thật, cả bàn đều rộn ràng hẳn lên.',
          // 用途：瑟菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Thất lễ nhé mọi người, mình dùng trước món đạo cụ hay này.',
          // 用途：瑟菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Vừa kịp nghỉ ở ô trà, mọi người cứ đi, mình uống tách trà đã.',
          // 用途：瑟菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cảm ơn mọi người đồng hành, về đích trước mình vui lắm.',
        },
        male: {
          // 用途：斐洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ồ, đông đủ cả bàn rồi! Chuyến Sugoroku này so vận may thôi!',
          // 用途：斐洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Đẹp mắt! Mượn đà lao vọt đoạn dài, dẫn đầu thế này ngầu chứ?',
          // 用途：斐洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Khà, vận đỏ cản không nổi, xem mình đổ tiếp phát nữa nào!',
          // 用途：斐洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Chậc, ai quăng chuối làm mình trượt lùi! Lượt sau đuổi lại ngay!',
          // 用途：斐洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, cú sự kiện này lật tung bàn cờ, thế mới đã chứ!',
          // 用途：斐洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Nhìn kỹ nhé, mình tung món bảo bối này đổi nhịp ván đấu đây!',
          // 用途：斐洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Thôi được, mình ngồi uống tách trà nghỉ chân, cứ chạy trước đi!',
          // 用途：斐洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, hạng nhất của mình! Hôm sau tụ tập chơi Sugoroku tiếp!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cừu con cũng xếp hàng cổ vũ mình đó, vào Sugoroku ngay thôi!',
          // 用途：米绒双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oa, xuôi gió vọt xa quá! Mình chạy nhanh hơn cả cừu con luôn!',
          // 用途：米绒双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Hihi, hên quá chừng! Xem nè, mình lại được đổ xúc xắc tiếp!',
          // 用途：米绒双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Á, mình giẫm vỏ chuối trượt ngã rồi! Sao bắt nạt thế cơ chứ!',
          // 用途：米绒双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Oa, cơn gió lễ hội thổi mạnh quá, vị trí ai cũng chạy lung tung!',
          // 用途：米绒双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Hihi, mình lén cất một thẻ hay lắm, giờ mang ra dùng nha!',
          // 用途：米绒双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Đúng ô nghỉ trà, mình ăn bánh cùng cừu con nghỉ một lượt nhé.',
          // 用途：米绒双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hoan hô, mình về nhất rồi! Tối nay khao cừu con gấp đôi luôn!',
        },
        male: {
          // 用途：塔珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đừng vội, xếp cờ xong xuôi rồi mình thong thả dạo một vòng.',
          // 用途：塔珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Khá đấy, nhờ làn gió tiến liền mấy bước, đỡ bao nhiêu sức.',
          // 用途：塔珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ồ, tiện tay đổ mà thuận thế, vậy mình đổ thêm lượt nữa.',
          // 用途：塔珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ồ, giẫm chuối trượt lùi vài bước à? Không sao, từ từ đuổi lên.',
          // 用途：塔珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, một trận náo nhiệt thổi tan đội hình, coi cũng vui mắt.',
          // 用途：塔珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Mình cũng rút một thẻ đạo cụ góp vui, mọi người xem nhé.',
          // 用途：塔珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Nghỉ chân ở ô trà, uống chén trà mát phơi nắng thật khoan khoái.',
          // 用途：塔珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, tà tà đi mà lại cán đích trước, hôm nay vui quá chừng.',
        },
      },
      field: {
        female: {
          // 用途：莉芙双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đi Sugoroku cũng như chăm mầm ruộng, vừa đi vừa ngắm cảnh nhé.',
          // 用途：莉芙双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Kìa, nhờ gió xuôi mà tiến vọt cả đoạn, lớn nhanh thật đấy.',
          // 用途：莉芙双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Lần này vận may tốt quá, mình lại được đổ thêm bước nữa.',
          // 用途：莉芙双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ôi, trượt chân lùi lại mất rồi, uổng đoạn đường vừa đi quá.',
          // 用途：莉芙双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bàn cờ đột nhiên đổi sắc, đường đi của ai cũng rộn ràng lên.',
          // 用途：莉芙双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Mình mang thẻ đạo cụ cất sẵn ra dùng, mọi người chú ý nhé.',
          // 用途：莉芙双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng ô nghỉ trà thật tiện, mình ngắm thêm mấy bông hoa ven đường.',
          // 用途：莉芙双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình suôn sẻ cán đích đầu tiên rồi, mùa này bội thu quá.',
        },
        male: {
          // 用途：芮可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mỗi bước đi đều quý cả, đừng để phí hoài một nút nào nhé.',
          // 用途：芮可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Trúng mánh! Lời hẳn khúc đường lớn, cơn gió này quá hời!',
          // 用途：芮可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Tay đang thuận lại được đổ thêm, cơ hội này không thể bỏ lỡ.',
          // 用途：芮可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Chậc, mấy ô khó nhọc mới đi được lại trượt mất, thật phí công.',
          // 用途：芮可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Quậy một hồi đảo tung vị trí cả lên, mình phải giữ chặt phần lời.',
          // 用途：芮可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Đạo cụ quý phải dùng đúng chỗ, mình tung thẻ này ngay đây.',
          // 用途：芮可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng nghỉ một lượt cũng đỡ tốn sức, lượt sau mình bù lại đường.',
          // 用途：芮可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Chắt chiu từng bước không phí, cuối cùng mình cán đích trước!',
        },
      },
      mine: {
        female: {
          // 用途：诺珥双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '...Mình sẵn sàng rồi. Bắt đầu Sugoroku thôi.',
          // 用途：诺珥双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: '...Gió đẩy mình đi thật xa, nhẹ nhàng quá.',
          // 用途：诺珥双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: '...Vận tay khá tốt. Mình được đổ thêm lượt.',
          // 用途：诺珥双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: '...Giẫm trúng chuối trượt lùi rồi. Lần sau mình sẽ nhìn đường.',
          // 用途：诺珥双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: '...Bàn cờ bỗng náo nhiệt hẳn, ai cũng đổi chỗ rồi.',
          // 用途：诺珥双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: '...Thẻ đạo cụ này, mình dùng bây giờ.',
          // 用途：诺珥双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: '...Nghỉ chút ở ô trà cũng thật yên tĩnh.',
          // 用途：诺珥双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '...Mình cán đích đầu tiên. Hôm nay chơi rất vui.',
        },
        male: {
          // 用途：赛穆双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Lộ trình và luật đạo cụ tôi đã rà xong. Ta bắt đầu thôi.',
          // 用途：赛穆双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Mượn đà tiến lên một quãng dài, cú tăng tốc rất vững vàng.',
          // 用途：赛穆双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Nút rất tốt. Theo luật tôi tiếp tục lượt đổ kế tiếp.',
          // 用途：赛穆双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Đường trơn khiến tôi lùi mấy bước, vừa nãy tôi thiếu quan sát.',
          // 用途：赛穆双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Kích hoạt sự kiện toàn bàn, để tôi xác nhận lại từng vị trí.',
          // 用途：赛穆双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Đúng thời cơ, tôi kích hoạt đạo cụ trong tay để đẩy thế trận.',
          // 用途：赛穆双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Theo luật dừng một lượt ở ô nghỉ trà, nhấp ngụm trà nóng vậy.',
          // 用途：赛穆双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi hoàn thành chặng đua êm đẹp và về nhất, rất sảng khoái.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Này, thi xem ai cán đích Sugoroku trước! Không nhường đâu!',
          // 用途：缇澜双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, mượn gió xuôi lao một mạch! Tốc độ này mới đã chứ!',
          // 用途：缇澜双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Đẹp quá! Tay đang đỏ, xem mình đổ liên hoàn bỏ xa mấy cậu!',
          // 用途：缇澜双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hừ, ai vứt vỏ chuối dưới chân mình! Mình đuổi lại ngay đây!',
          // 用途：缇澜双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, cả bàn xáo trộn hết rồi! Càng loạn mình chạy càng sung!',
          // 用途：缇澜双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Đỡ chiêu đi! Mình tung quân át chủ bài này vọt lên dẫn đầu!',
          // 用途：缇澜双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Thôi được, mình uống trà dừng một lượt, mấy cậu chạy nhanh lên!',
          // 用途：缇澜双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Nhất bảng về tay mình! Chưa phục thì đua tiếp ván nữa đi!',
        },
        male: {
          // 用途：泊恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Vào ván Sugoroku nào! Lát nữa trượt vỏ chuối cấm cáu đấy nhé!',
          // 用途：泊恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ồ, gió xuôi đẩy mình lao thẳng lên, đi nhờ chuyến này quá lời!',
          // 用途：泊恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Chà, tay mình đang nóng ran, vậy mình đổ thêm phát nữa nhé!',
          // 用途：泊恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ối giời, trượt chân tụt cả đoạn, suýt nữa thì vồ ếch rồi!',
          // 用途：泊恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ái chà, gió thổi đổi chỗ cả bàn, náo nhiệt hơn cả sóng biển!',
          // 用途：泊恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Đùa chút thôi, mình cũng rút món đạo cụ góp vui cho cả bàn.',
          // 用途：泊恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Ngồi uống trà lười biếng chút, cứ chạy trước, lát mình đuổi!',
          // 用途：泊恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, mình cán đích trước rồi, hôm sau mời cả bàn hải sản!',
        },
      },
      processing: {
        female: {
          // 用途：芮塔双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đừng lề mề, xúc xắc và đạo cụ đủ cả, vào ván cho gọn nào!',
          // 用途：芮塔双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ổn áp! Cú tăng tốc quá gọn, rút gọn hơn nửa đoạn đường!',
          // 用途：芮塔双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Tay đang vào guồng, nhân đà nóng mình đổ thêm không nương tay!',
          // 用途：芮塔双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Chậc, vừa chạy êm đã trượt lùi, món nợ này mình nhớ kỹ đấy!',
          // 用途：芮塔双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ghê thật, một ô lật ngược thế trận cả bàn, thú vị ra phết!',
          // 用途：芮塔双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Thép tốt dùng đúng lưỡi dao, thẻ đạo cụ này ra đúng lúc lắm!',
          // 用途：芮塔双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Được thôi, nghỉ một lượt dưỡng sức, lượt sau mình vượt lại ngay!',
          // 用途：芮塔双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cán đích gọn gàng! Hạng nhất rồi, ván sau chiến tiếp nào!',
        },
        male: {
          // 用途：柯斐双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đi Sugoroku như làm mộc, không vội được, cứ từng bước chắc tay.',
          // 用途：柯斐双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Gió xuôi đẩy lên một đoạn dài, bước nối này thật êm tay.',
          // 用途：柯斐双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ừm, vận tốt lại được đổ thêm, tôi tính kỹ nước kế tiếp đã.',
          // 用途：柯斐双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tôi trượt chân lùi mấy bước. Không sao, cứ vững vàng đuổi lại.',
          // 用途：柯斐双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bàn cờ thoáng chốc đổi khác hẳn, sự kiện này thật bất ngờ.',
          // 用途：柯斐双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Tôi mang thẻ đạo cụ này ra dùng để tạo chút điểm tựa vững.',
          // 用途：柯斐双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng ô nghỉ uống tách trà nóng thật hợp, nghỉ khỏe rồi đi tiếp.',
          // 用途：柯斐双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Từng bước vững chãi tới đích, đoạt hạng nhất tôi mừng lắm.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bàn cờ và xúc xắc tôi đã lau bóng. Mời vào ván thật gọn gàng.',
          // 用途：塞菈双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Mượn gió lướt qua liền mấy ô, đoạn đường này thật tinh tươm.',
          // 用途：塞菈双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vận tay ổn đấy, tôi có thêm lượt đổ để kéo giãn khoảng cách.',
          // 用途：塞菈双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Vứt vỏ chuối ra đường... làm tôi trượt lùi, thật khó chịu.',
          // 用途：塞菈双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vị trí cả bàn rối tung lên hết rồi, náo nhiệt quá mức thật.',
          // 用途：塞菈双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Tôi dùng trước đạo cụ trong tay để dọn gọn đường phía trước.',
          // 用途：塞菈双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng ô nghỉ trà lau tay nhấp ngụm trà, tôi không vội một bước.',
          // 用途：塞菈双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Về đích đầu tiên thật gọn ghẽ, kết quả ván này rất ổn.',
        },
        male: {
          // 用途：诺铎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Nhìn kỹ đi, hôm nay tôi cho cậu thấy bản lĩnh chơi Sugoroku!',
          // 用途：诺铎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Haha, nương cơn gió lớn vọt thẳng lên đầu! Nước này mới chất!',
          // 用途：诺铎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Lực tay căn vừa chuẩn, xem tôi đổ tiếp tiến thêm bước nữa!',
          // 用途：诺铎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Hừ, lại giẫm trúng chuối trượt lùi vài ô. Lần sau phải nhìn kỹ.',
          // 用途：诺铎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Trận gió này thổi cả nhóm nghiêng ngả, coi ra cũng sảng khoái!',
          // 用途：诺铎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Giữ đạo cụ tốt không dùng thì phí, xem tôi tung chiêu đây!',
          // 用途：诺铎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Lửa chín không vội được, uống trà nghỉ một lượt rồi tôi đuổi.',
          // 用途：诺铎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, tay nghề thật đâu cũng thắng! Hạng nhất tôi nhận nhé!',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cạch—số ô trên đường mình kiểm đủ cả rồi, vào ván ngay thôi!',
          // 用途：薇珀双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Cạch—cú xuôi gió này lời đậm rồi, hiệu suất tăng gấp đôi!',
          // 用途：薇珀双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ồ, vận đỏ còn được đổ thêm? Lượt thưởng này mình nhận luôn!',
          // 用途：薇珀双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ái chà, ai vứt vỏ chuối giữa đường thế? Mình ghi sổ khoản này!',
          // 用途：薇珀双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Ha, sự kiện lớn xáo trộn sổ sách cả bàn, càng chơi càng vui!',
          // 用途：薇珀双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Đạo cụ ngon mình xếp theo thứ tự cả rồi, giờ phát huy tác dụng!',
          // 用途：薇珀双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Nghỉ trà một lượt cũng chẳng sao, tiện đối chiếu khoảng cách.',
          // 用途：薇珀双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cạch—cán đích đầu tiên nhập sổ! Tối nay mình chắc ngôi nhất!',
        },
        male: {
          // 用途：米昂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'À... mình xếp gọn quân cờ và đạo cụ rồi, mong bạn nhẹ tay.',
          // 用途：米昂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ơ, gió xuôi đẩy mình đi xa quá, mình hơi không theo kịp nhịp.',
          // 用途：米昂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'À, mình lại nhận được lượt đổ thêm rồi, thế mình đổ tiếp nhé.',
          // 用途：米昂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ui, trượt chân lùi mấy bước liền... mình phải cẩn thận hơn mới được.',
          // 用途：米昂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Vị trí mọi người đổi hết trong chớp mắt, náo nhiệt quá nhỉ.',
          // 用途：米昂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Xin lỗi nhé, mình muốn dùng thẻ đạo cụ trong tay ở chỗ này.',
          // 用途：米昂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Vừa hay dừng ô nghỉ trà thở chút, mình uống nước nghĩ nước đi.',
          // 用途：米昂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ơ, mình cán đích đầu tiên thật sao? Lòng bàn tay nóng ran.',
        },
      },
      research: {
        female: {
          // 用途：芙缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Oa, các ô ngẫu nhiên và đạo cụ của Sugoroku thú vị quá! Chơi thôi!',
          // 用途：芙缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Nhìn kìa, cú tăng tốc này lao xa quá! Hiệu ứng kỳ diệu thật!',
          // 用途：芙缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oa, mình lại kích hoạt đổ thêm rồi! Đường cong may mắn tăng vọt!',
          // 用途：芙缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ủa, giẫm chuối trượt xa thế sao? Phải ghi quãng trượt vào sổ!',
          // 用途：芙缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Oa, sự kiện lễ hội xáo tung cả bàn rồi! Tiếp theo sẽ ra sao nhỉ?',
          // 用途：芙缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Mình thử nghiệm thực chiến thẻ đạo cụ này đây, cả nhà xem nhé!',
          // 用途：芙缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng ô nghỉ trà tiện quá, mình tranh thủ ghi số liệu vừa rồi.',
          // 用途：芙缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tuyệt vời! Thí nghiệm Sugoroku thành công rực rỡ, mình về nhất!',
        },
        male: {
          // 用途：伊珞双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ừm, để tôi mượn ván Sugoroku kiểm chứng phân bố độ ngẫu nhiên cao.',
          // 用途：伊珞双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tiến liền từng ấy ô, giá trị kỳ vọng của bước này rất khả quan.',
          // 用途：伊珞双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Kết quả rơi đúng vùng cao, tôi tiếp tục thực hiện lượt đổ thêm.',
          // 用途：伊珞双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Lạ thật, xác suất trượt lùi vốn thấp vậy mà tôi lại dính trúng.',
          // 用途：伊珞双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Khoan đã, thứ hạng toàn bàn bị đảo sạch, tôi cần tính lại cục diện.',
          // 用途：伊珞双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Theo khoảng cách hiện tại, tung đạo cụ này lúc này là tối ưu.',
          // 用途：伊珞双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng một lượt cũng tốt, tôi nhân lúc nghỉ trà đếm số ô còn lại.',
          // 用途：伊珞双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hừm, xem ra dù độ ngẫu nhiên cao cỡ nào, suy luận vẫn hiệu quả.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Này, chơi Sugoroku phải thoáng và đã tay! Đổ xúc xắc lên đường thôi!',
          // 用途：赛琳双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Ồ, nương gió xuôi vọt cả khúc dài, nước này quá lời luôn!',
          // 用途：赛琳双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Haha, vận đỏ gõ cửa lại được đổ tiếp, làm thêm phát nữa nào!',
          // 用途：赛琳双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ồ, ai bày bẫy chuối giữa đường thế? Suýt chút làm mình vấp ngã!',
          // 用途：赛琳双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Haha, đợt sự kiện xoay mòng mòng cả bàn, đông vui hơn phiên chợ!',
          // 用途：赛琳双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Hàng tốt phải tung sớm, cả bàn ngắm thử món đạo cụ của mình nhé!',
          // 用途：赛琳双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng uống chén trà chẳng mất gì, lát nữa mình vẫn giật hạng nhất!',
          // 用途：赛琳双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, mình cán đích đầu tiên cực đã! Hôm nay chơi thật sảng khoái!',
        },
        male: {
          // 用途：洛缇双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hôm nay cất cân nhỏ đi, ta dùng xúc xắc Sugoroku so vận may nhé.',
          // 用途：洛缇双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Khéo gặp gió xuôi tiến vọt đoạn dài, nói thật bước này quá lời.',
          // 用途：洛缇双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Chà, tay đang trơn lại được đổ thêm, tôi xin phép tiếp tục.',
          // 用途：洛缇双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Chà, giẫm trúng chuối trượt lùi vài ô, đúng là khó phòng thật.',
          // 用途：洛缇双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Một cơn gió lớn đổi vị trí cả bàn, cứ coi như khai trương lại.',
          // 用途：洛缇双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Trong tay áo tôi cũng giấu món đạo cụ hay, mời cả nhà thưởng lãm.',
          // 用途：洛缇双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Không vội, tôi thong thả nhâm nhi chén trà đã, mọi người cứ tự nhiên.',
          // 用途：洛缇双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Bình tĩnh cán đích đầu tiên, hôm sau mời cả nhà uống trà ôn chuyện.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hứ, mình chẳng thèm chơi đâu, tiện đường nên chơi cùng một ván thôi!',
          // 用途：茜梨双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Hứ, gió đẩy lên trước thôi mà! Mình đâu có đắc ý thầm đâu!',
          // 用途：茜梨双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Lại được đổ thêm lượt, tay của tiểu thư đây vốn đỏ sẵn rồi!',
          // 用途：茜梨双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Này! Ai ném vỏ chuối dưới chân mình? Cậu cố tình làm mình trượt hả!',
          // 用途：茜梨双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Gì thế này, tự dưng xáo tung cả bàn! Đừng hòng bỏ xa mình!',
          // 用途：茜梨双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Nhìn kỹ nhé, mình tung thẻ đạo cụ này đây, lát đừng kêu oan!',
          // 用途：茜梨双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Hứ, mình chỉ muốn uống tách trà thôi, chẳng phải mệt đâu nhé!',
          // 用途：茜梨双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hạng nhất tất nhiên là của mình! Muốn gỡ lại cứ gọi lúc nào cũng được!',
        },
        male: {
          // 用途：奥林双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đã hẹn cùng bạn dạo chuyến Sugoroku, ta cứ thong thả đổ xúc xắc.',
          // 用途：奥林双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Gió xuôi đưa tôi đi một đoạn, chặng này thật dễ chịu làm sao.',
          // 用途：奥林双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Vận tay khá tốt, lại có thêm lượt đổ, tôi tiếp tục tiến lên.',
          // 用途：奥林双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tôi trượt chân lùi mấy bước. Không sao, lát nữa lại từ từ đuổi kịp.',
          // 用途：奥林双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Sự kiện bất ngờ khiến cả bàn rộn ràng, đúng là niềm vui khó đoán.',
          // 用途：奥林双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Tôi dùng thẻ đạo cụ trong tay, mong giữ được nhịp đi ổn định.',
          // 用途：奥林双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Nghỉ một lượt ở ô trà cũng hay, vừa dịp trò chuyện cùng mọi người.',
          // 用途：奥林双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cùng mọi người vui vẻ hết ván còn hạnh phúc hơn về đích trước.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ánh sao dẫn ta bước vào bí cảnh Sugoroku! Kết giới phiêu lưu, mở!',
          // 用途：妮娅双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Khởi động Tinh Quỹ Tật Phong! Xem ta vượt cầu vồng sao một hơi!',
          // 用途：妮娅双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ánh sao lại bừng sáng! Ta kích hoạt bí thuật đổ xúc xắc lần hai!',
          // 用途：妮娅双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Oa! Ta dính bẫy chuối trượt ngã rồi, quên niệm chú chống trơn!',
          // 用途：妮娅双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Gió sao hỗn mang quét khắp bàn! Bánh răng vận mệnh chuyển xoay!',
          // 用途：妮娅双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Thẻ đạo cụ ma đạo đang ngủ say, hãy đáp lời ta mà hiển linh!',
          // 用途：妮娅双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Ma đạo sĩ cũng cần nạp ma lực... Ta uống ngụm trà ngọt nghỉ một lượt.',
          // 用途：妮娅双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Quán quân thuộc Ma đạo sĩ Tinh tú! ...Không đỏ mặt sau bản vẽ đâu!',
        },
        male: {
          // 用途：赫曼双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Tôi đặt chú thỏ ở góc bàn xem rồi, mình bắt đầu Sugoroku nhé.',
          // 用途：赫曼双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Oa, nương gió cầu vồng bay xa quá, y như dải ruy băng hồng vậy!',
          // 用途：赫曼双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Ôi, tôi nhẹ tay đổ mà lại được đổ thêm, bất ngờ quá chừng!',
          // 用途：赫曼双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ừm, bàn chân to của tôi trượt lùi rồi, chú thỏ cũng lo thay tôi.',
          // 用途：赫曼双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Gió lớn thổi mọi người đi khắp nơi, vui như hội vườn trang trại.',
          // 用途：赫曼双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Tôi cũng cẩn thận lật một thẻ đạo cụ, mong sẽ giúp được chút ít.',
          // 用途：赫曼双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng ô nghỉ trà đúng lúc quá, tôi uống trà hoa cùng chú thỏ một lượt.',
          // 用途：赫曼双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi lại cán đích đầu tiên sao... mừng đến rưng rưng nước mắt.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Keng keng—mình không phải trẻ con! Giám đốc cũng chơi Sugoroku!',
          // 用途：蜜可双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tiến lên nào! Đà gió tăng vọt này đã hơn cả doanh số kịch trần!',
          // 用途：蜜可双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Oa, lại được đổ thêm lượt! Hôm nay vận may Giám đốc bùng nổ!',
          // 用途：蜜可双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tức phồng má! Ai dám ném chuối vào Giám đốc, cấm bắt nạt nhé!',
          // 用途：蜜可双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Oa, cả bàn xáo trộn hết rồi! Thị trường biến động kịch tính ghê!',
          // 用途：蜜可双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Keng keng! Thẻ đạo cụ chủ lực của Giám đốc chính thức xuất trận!',
          // 用途：蜜可双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng ô nghỉ uống ly sữa ngọt đã, lượt sau mình vẫn lao lên nhất!',
          // 用途：蜜可双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Giám đốc nhẹ nhàng cán đích nhất! Rung chuông ăn mừng đi nào!',
        },
        male: {
          // 用途：克洛双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đồng hồ đã đặt lại. Hãy đánh giá độ biến động ván Sugoroku này.',
          // 用途：克洛双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tôi đẩy gọng kính—biên độ lời bước từ cơn gió này rất đáng kể.',
          // 用途：克洛双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Kích hoạt đổ thêm lượt, xác suất thắng lượt này đang nghiêng về tôi.',
          // 用途：克洛双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Trượt chân mất vài ô tiến độ... Tôi đã đánh giá thấp rủi ro đường đua.',
          // 用途：克洛双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Sự kiện đột xuất đặt lại phân bổ toàn bàn, cần định giá lại ngay.',
          // 用途：克洛双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Triển khai chính xác đạo cụ này là quyết định tối ưu lợi nhuận.',
          // 用途：克洛双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Dừng một lượt xem như nghỉ ngơi, tiện tôi đo lợi thế những người khác.',
          // 用途：克洛双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cán đích đầu tiên. Tôi khẽ đẩy kính; suy luận quả không sai.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đường dài lắm, đi tới ô cuối cùng mình nhé.',
          // 用途：罗莎双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Gió đẩy mình tới bên bạn kìa. Đừng chạy vội.',
          // 用途：罗莎双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Lại đổ nữa! Bạn lén ước cho mình đúng không?',
          // 用途：罗莎双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Mình trượt ngã... Bạn ngoái nhìn là hết đau.',
          // 用途：罗莎双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Đổi chỗ hết rồi. Kệ, mình vẫn tìm thấy bạn.',
          // 用途：罗莎双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Thẻ này mình giữ lâu rồi, chờ dùng hôm nay.',
          // 用途：罗莎双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Mình nghỉ chút, chống cằm ngắm bạn chơi nhé.',
          // 用途：罗莎双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình về trước! Mình đợi bạn ở đây, chẳng đi.',
        },
        male: {
          // 用途：卢西双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Không tính nổi? Tôi đành thắng bằng nụ cười.',
          // 用途：卢西双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Gió xuôi. Ngay cả thời tiết cũng chiều tôi.',
          // 用途：卢西双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Được đổ nữa sao? Vậy tôi xin nhận lời mời.',
          // 用途：卢西双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tôi bị trượt. Ai vừa cười trộm, tôi nhớ đó.',
          // 用途：卢西双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Bàn loạn cả. Tốt, nước đục tôi nhìn rõ nhất.',
          // 用途：卢西双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Thẻ này giữ lâu rồi, giờ tung ra thật hợp.',
          // 用途：卢西双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Tôi nhâm nhi trà. Các vị cứ đi, tôi xem lối.',
          // 用途：卢西双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi tới trước. Hơi lắm trùng hợp, đừng ngại.',
        },
      },
      house: {
        female: {
          // 用途：琪珂双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mê Sugoroku! Vỏ chuối mình thủ sẵn rồi nhé!',
          // 用途：琪珂双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Tiến lên! Mình chuồn cửa sau, chẳng ai thấy!',
          // 用途：琪珂双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Được đổ nữa! Xúc xắc cũng bị mình mua chuộc!',
          // 用途：琪珂双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Ui da, trượt rồi! Chiêu này là tủ của mình!',
          // 用途：琪珂双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Đổi chỗ cả rồi! Lần này không phải mình nhé!',
          // 用途：琪珂双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Xem đây! Thẻ này mình giấu trong nơ lâu lắm!',
          // 用途：琪珂双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Mình ngồi uống trà. Trà ai bỏ ớt? Đoán xem!',
          // 用途：琪珂双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình về nhà nhất! Chìa khóa cổng thuộc mình!',
        },
        male: {
          // 用途：诺恩双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sugoroku à. Đường có vỏ chuối tôi chẳng lạ.',
          // 用途：诺恩双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Gió xuôi. Hiếm khi có thứ chịu giúp sức tôi.',
          // 用途：诺恩双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Đổ nữa à? Được, để tôi kiểm xem xúc xắc ổn.',
          // 用途：诺恩双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Tôi trượt ngã. Ai thiết kế lối này, ra đây.',
          // 用途：诺恩双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Đổi chỗ hết. Rồi, tôi biết ngay sẽ ra thế.',
          // 用途：诺恩双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Tôi dùng thẻ. Để túi chẳng còn chỗ cho chìa.',
          // 用途：诺恩双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Nghỉ chút. Ghế ổn, không kê quay vào tường.',
          // 用途：诺恩双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi về trước. Lộ trình rõ thì khỏi đi vòng.',
        },
      },
      robot: {
        female: {
          // 用途：穗序双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Robot Tuệ Tự vào vị trí. Đã nạp giao thức đua Sugoroku.',
          // 用途：穗序双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Phát hiện hiệu ứng tăng tốc. Tiến độ dịch chuyển tăng mạnh.',
          // 用途：穗序双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Xác thực thưởng xúc xắc đạt. Đã mở quyền đổ thêm lượt.',
          // 用途：穗序双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Cảnh báo: kích hoạt trượt lùi. Tọa độ đã dịch chuyển về sau.',
          // 用途：穗序双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Phát hiện sự kiện ngẫu nhiên toàn bàn. Đã đồng bộ lại tọa độ.',
          // 用途：穗序双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Đã phát lệnh thẻ đạo cụ. Hiệu ứng mục tiêu đang thực thi.',
          // 用途：穗序双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Đã vào ô nghỉ trà. Lệnh di chuyển lượt tiếp theo tạm dừng.',
          // 用途：穗序双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Đua kết thúc, Tuệ Tự về nhất. Mô-đun cảm xúc ghi: vui vẻ.',
        },
        male: {
          // 用途：衡尺双六开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Robot Cân Thước trực tuyến. Đã kiểm ô đường Sugoroku, sẵn sàng.',
          // 用途：衡尺双六顺风加速或冲刺气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          boost: 'Đã nối kênh tăng tốc dịch chuyển. Kiểm định bước tăng đạt.',
          // 用途：衡尺双六连掷惊喜或双骰高点气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bonusRoll: 'Phát hiện thưởng xúc xắc cao. Lệnh đổ thêm đã xếp hàng đợi.',
          // 用途：衡尺双六踩香蕉滑退气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          slip: 'Đã ghi sự kiện trượt lùi. Tham số né chướng ngại sắp hiệu chỉnh.',
          // 用途：衡尺双六触发惊喜事件气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          event: 'Xác nhận biến động sự kiện. Ma trận vị trí toàn đội đã cập nhật.',
          // 用途：衡尺双六亮出道具卡气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          useItem: 'Đã gọi đạo cụ trong kho. Mô-đun hỗ trợ chiến thuật khởi chạy.',
          // 用途：衡尺双六踩中茶歇停步气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          rest: 'Đã tới ô nghỉ trà. Máy thực thi chế độ chờ trong một lượt.',
          // 用途：衡尺双六率先冲线夺冠气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hoàn tất toàn chặng, Cân Thước hạng nhất. Chẩn đoán... vui.',
        },
      },
    },
  },
  reversi: {
    lobby: {
      // 用途：黑白棋开局配置先手分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      firstMoveLabel: 'Đi trước',
      // 用途：黑白棋开局配置玩家先手按钮，兼用于统计窗口分类战绩名称（宽 132px，15px 字）｜上限：全角 8／半角 16
      playerFirst: 'Tôi đi trước',
      // 用途：黑白棋开局配置对手先手按钮，兼用于统计窗口分类战绩名称（宽 132px，15px 字）｜上限：全角 8／半角 16
      opponentFirst: 'Đối thủ đi trước',
    },
    styles: {
      // 用途：黑白棋同桌伙伴棋风标签：偏重多翻子（宽 56px，12px 字）｜上限：全角 4／半角 8
      aggressive: 'Tấn công',
      // 用途：黑白棋同桌伙伴棋风标签：偏重占角与稳定子（宽 56px，12px 字）｜上限：全角 4／半角 8
      cautious: 'Thủ chắc',
      // 用途：黑白棋同桌伙伴棋风标签：兼顾行动力与局势（宽 56px，12px 字）｜上限：全角 4／半角 8
      balanced: 'Cân bằng',
    },
    difficulty: {
      // 用途：黑白棋同桌伙伴棋力档位 1 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d1: 'Sơ cấp',
      // 用途：黑白棋同桌伙伴棋力档位 2 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d2: 'Khá',
      // 用途：黑白棋同桌伙伴棋力档位 3 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d3: 'Cao thủ',
      // 用途：黑白棋同桌伙伴棋力档位 4 徽章，兼用于统计窗口分类战绩名称（宽 48px，12px 字）｜上限：全角 4／半角 7
      d4: 'Kỳ thánh',
    },
    table: {
      // 用途：黑白棋牌桌上玩家头像的对话气泡：轮到玩家落子｜上限：全角 16／半角 30
      yourTurn: 'Đến lượt bạn đặt quân',
      // 用途：黑白棋牌桌上玩家头像的对话气泡：触屏第一次点格子显示预览后，提示再点同一格落子｜上限：全角 16／半角 30
      tapAgainHint: 'Chạm lại ô này để đặt quân',
      // 用途：黑白棋棋盘席位标签：执黑一方，兼作先手标注的 {color}（宽 56px，12px 字）｜上限：全角 4／半角 8
      blackSide: 'Đen',
      // 用途：黑白棋棋盘席位标签：执白一方（宽 56px，12px 字）｜上限：全角 4／半角 8
      whiteSide: 'Trắng',
      // 用途：黑白棋棋盘席位角落的棋子数徽标，{n} 为 0–64（宽 56px，11px 字）｜上限：全角 5／半角 9
      discCount: '{n} quân',
      // 用途：黑白棋棋盘玩家角色气泡第一人称台词：无处可下跳过回合（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      passSelf: 'Mình hết chỗ đặt quân, đành bỏ lượt này.',
      // 用途：放弃黑白棋对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Bạn chắc chắn muốn bỏ ván Cờ Lật này và về Quán Cờ Bàn không?',
      // 用途：黑白棋开局仪式横幅主标题（宽 280px，30px 字）｜上限：全角 9／半角 16
      matchStartBanner: 'Bắt đầu ván',
      // 用途：黑白棋开局仪式横幅副标题先手标注，{color} 为执黑一方标签（宽 280px，13px 字）｜上限：全角 21／半角 39
      firstTurnTag: '{color} đi trước',
      // 用途：黑白棋平局时棋盘上方的终局横幅标题（宽 280px，24px 字）｜上限：全角 11／半角 21
      drawBanner: 'Hai bên hòa nhau',
    },
    rulesModal: {
      // 用途：黑白棋规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Luật Cờ Lật',
      // 用途：黑白棋规则弹窗段落小标题：落子与翻面（宽 260px，15px 字）｜上限：全角 17／半角 31
      placeTitle: 'Đặt quân & Lật mặt',
      // 用途：黑白棋规则弹窗正文：落子与翻面说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      placeBody: 'Quân Đen đi trước. Nước đi phải kẹp quân đối thủ theo hàng ngang, dọc hoặc chéo để lật toàn bộ sang màu mình.',
      // 用途：黑白棋规则弹窗段落小标题：无处可下（宽 260px，15px 字）｜上限：全角 17／半角 31
      passTitle: 'Không có nước đi',
      // 用途：黑白棋规则弹窗正文：无处可下说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      passBody: 'Nếu không còn ô hợp lệ sẽ tự động bỏ lượt để đối thủ đi tiếp; hai bên cùng hết nước thì kết thúc.',
      // 用途：黑白棋规则弹窗段落小标题：抢占四角（宽 260px，15px 字）｜上限：全角 17／半角 31
      cornerTitle: 'Chiếm bốn góc',
      // 用途：黑白棋规则弹窗正文：抢占四角说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      cornerBody: 'Quân ở bốn góc không thể bị lật lại và còn bảo vệ quân kế bên, có cơ hội hãy chiếm trước.',
      // 用途：黑白棋规则弹窗段落小标题：分出胜负（宽 260px，15px 字）｜上限：全角 17／半角 31
      finishTitle: 'Phân định thắng thua',
      // 用途：黑白棋规则弹窗正文：分出胜负说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      finishBody: 'Khi kết thúc, bên có nhiều quân trên bàn hơn sẽ thắng; nếu bằng nhau thì hòa.',
    },
    result: {
      // 用途：黑白棋终局排行各席位的棋子数，{n} 为 0–64（宽 96px，13px 字）｜上限：全角 7／半角 13
      discCount: '{n} quân',
      // 用途：黑白棋平局时终局结算弹窗标题（宽 240px，20px 字）｜上限：全角 12／半角 21
      drawTitle: 'Hòa nhau',
      // 用途：黑白棋平局时双方的名次徽章，代替冠军徽章（宽 88px，12px 字）｜上限：全角 7／半角 13
      drawTag: 'Đồng hạng 1',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bàn cờ mình lau rồi, ván này cứ thong thả nhé.',
          // 用途：露斐黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này mình để ý mãi, cuối cùng cũng xếp ổn.',
          // 用途：露斐黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Cả hàng này mình gom gọn luôn, ngay ngắn ghê.',
          // 用途：露斐黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ái chà, mảng mình vừa xếp lại bị bạn lật mất!',
          // 用途：露斐黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Lượt này mình hết chỗ đặt, bạn đi trước đi.',
          // 用途：露斐黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Hiện quân mình nhiều hơn chút, bạn đừng vội nha.',
          // 用途：露斐黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Mình đang thua quân, phải sắp lại thứ tự thôi.',
          // 用途：露斐黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ván này mình thắng! Mấy nước giữa bạn đi hay lắm.',
        },
        male: {
          // 用途：维诺黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sáu mươi tư ô tôi đã kiểm đủ. Ta bắt đầu thôi.',
          // 用途：维诺黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Quân ở góc không bị lật, tôi ưu tiên giữ ô này.',
          // 用途：维诺黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Nước này lật nhiều hơn dự kiến, để tôi đếm lại.',
          // 用途：维诺黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Bạn đi chuẩn quá, thế trận của tôi phải xếp lại.',
          // 用途：维诺黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Tôi kiểm hai lượt rồi, quả thật hết ô đi được.',
          // 用途：维诺黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Hiện tôi hơn quân, nhưng chưa thể kết luận sớm.',
          // 用途：维诺黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tôi đang kém quân. Lỗi ở mấy nước đầu, tôi nhận.',
          // 用途：维诺黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi đếm kỹ rồi, tôi thắng. Cảm ơn ván cờ hay.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bạn ngồi êm không? Nệm mềm rồi, mình chơi nhé.',
          // 用途：瑟菈黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này yên tĩnh, mình xin ngồi nghỉ chân trước.',
          // 用途：瑟菈黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Thất lễ nhé, mảng quân này mình đón về hết rồi.',
          // 用途：瑟菈黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ôi, bạn đón đi nhiều quân quá, nhớ chăm kỹ nhé.',
          // 用途：瑟菈黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Lượt này mình không đặt được, mời bạn đi tiếp.',
          // 用途：瑟菈黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Mình tạm nhỉnh hơn chút, bạn uống trà nghĩ tiếp.',
          // 用途：瑟菈黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bạn đánh khéo thật, mình phải tập trung tiếp đãi.',
          // 用途：瑟菈黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Cảm ơn đã nhường, mình thắng rồi. Ăn bánh nhé?',
        },
        male: {
          // 用途：斐洛黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Này, chơi Cờ Lật tìm mình là chuẩn, mình rành lắm!',
          // 用途：斐洛黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Nhìn góc này xem, mắt mình chọn chỗ chuẩn chứ?',
          // 用途：斐洛黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Nào, lật hết sang bên mình! Khí thế quá đi chứ!',
          // 用途：斐洛黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ồ, bạn ra tay gắt thế? Được, mình nhớ mặt bạn rồi!',
          // 用途：斐洛黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Thật luôn, bàn to thế mà chẳng có chỗ cho mình?',
          // 用途：斐洛黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Mình đang dẫn trước! Cần mình mách vài chiêu không?',
          // 用途：斐洛黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Đừng vội đắc ý, bài tủ của mình còn ở phía sau!',
          // 用途：斐洛黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tất nhiên mình thắng! Để mình giảng nước hay vừa rồi!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đen như cừu đen, trắng như cừu trắng, chơi thôi!',
          // 用途：米绒黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Hihi, mình lùa cừu vào góc rồi, đố ai dắt được!',
          // 用途：米绒黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Oa, bao nhiêu quân chạy sang mình, như đàn cừu!',
          // 用途：米绒黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hu, sao quân mình chạy theo bạn hết rồi, trả lại!',
          // 用途：米绒黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ủa, hết chỗ đặt rồi à? Mình ôm cừu chờ bạn đi.',
          // 用途：米绒黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Nhìn kìa, quân mình nhiều hơn bạn quá trời luôn!',
          // 用途：米绒黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Quân mình ít dần rồi... cừu con giúp mình nghĩ đi!',
          // 用途：米绒黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình thắng rồi! Cừu con ơi, ra đồng chạy mừng đi!',
        },
        male: {
          // 用途：塔珀黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ngồi đi, chơi bao lâu cũng được, bò cừu no cả rồi.',
          // 用途：塔珀黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này dựa tường êm lắm, quân mình nghỉ ở đây.',
          // 用途：塔珀黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Ồ, kéo một loạt về chuồng luôn, lùa đợt này êm.',
          // 用途：塔珀黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Chà, cả đàn bị bạn lùa mất. Không vội, lát gọi về.',
          // 用途：塔珀黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Hết chỗ đi cũng hay, mình nghỉ chút, bạn cứ đi.',
          // 用途：塔珀黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Đếm tới đếm lui, bên mình có vẻ nhỉnh hơn, ổn đấy.',
          // 用途：塔珀黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Mình kém chút rồi. Chẳng sao, có con đi chậm mà.',
          // 用途：塔珀黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ủa, mình thắng à? Đi, mình mời bát sữa dê nóng.',
        },
      },
      field: {
        female: {
          // 用途：莉芙黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bàn cờ xanh mướt như ruộng mới lên mầm, chơi nhé.',
          // 用途：莉芙黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ô góc vững lắm, quân mình bám rễ ở đây được rồi.',
          // 用途：莉芙黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Thích quá, mình đi một nước mà cả luống đổi màu.',
          // 用途：莉芙黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Khoảnh mình vừa gieo, bạn lật một cái mất tiêu...',
          // 用途：莉芙黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Giờ chưa có chỗ cho mình đặt, mình đợi một chút.',
          // 用途：莉芙黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Quân mình mọc dần lên, đã nhiều hơn bạn chút rồi.',
          // 用途：莉芙黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bên mình thưa quá, phải tỉ mỉ dặm thêm mầm thôi.',
          // 用途：莉芙黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình thắng rồi. Chậm rãi từng ô, quả có thu hoạch.',
        },
        male: {
          // 用途：芮可黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Chơi cờ chẳng tốn lúa tốn dầu, quá tiết kiệm, nào.',
          // 用途：芮可黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này là đất tốt, mình chiếm rồi chẳng nhường.',
          // 用途：芮可黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Một quân đổi từng này, kèo này mình quá lời luôn.',
          // 用途：芮可黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Sao hụt liền bao nhiêu quân! Mình xót đứt ruột.',
          // 用途：芮可黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Không đặt được, phí mất một lượt của mình, tiếc ghê.',
          // 用途：芮可黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Quân mình nhiều hơn, phải giữ kỹ, không được chủ quan.',
          // 用途：芮可黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Mình lỗ nặng rồi, phải gỡ lại từng quân một thôi.',
          // 用途：芮可黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình thắng, chẳng phí quân nào. Bạn đi cũng khá.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '...Bàn cờ yên tĩnh quá. Mình thích, bắt đầu đi.',
          // 用途：诺珥黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: '...Góc là chỗ vững nhất. Mình giữ trước rồi.',
          // 用途：诺珥黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: '...Lật nhiều thật. Mình đếm lại hai lần rồi.',
          // 用途：诺珥黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: '...Sập cả mảng lớn rồi. Bạn đánh giỏi lắm.',
          // 用途：诺珥黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: '...Trước mặt mình hết lối rồi. Bạn đi trước đi.',
          // 用途：诺珥黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: '...Quân mình nhiều hơn chút. Chưa thể lơ là.',
          // 用途：诺珥黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: '...Mình thua rồi. Không sao, mình tìm lối ra khác.',
          // 用途：诺珥黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: '...Mình thắng rồi. Lần sau vẫn muốn chơi cùng bạn.',
        },
        male: {
          // 用途：赛穆黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đặt quân phải nhìn bốn phía, quy tắc này luôn đúng.',
          // 用途：赛穆黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Tôi dựng trụ ở góc trước, phía sau sẽ vững ngay.',
          // 用途：赛穆黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tuyến này tôi thông rồi, cả hàng về phía tôi.',
          // 用途：赛穆黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Đoạn này tôi gia cố kém, để bạn lấy gọn một lượt.',
          // 用途：赛穆黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Phía trước không có điểm đặt, tôi đứng chờ tại chỗ.',
          // 用途：赛穆黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tôi tạm dẫn trước. Lúc này càng không thể chủ quan.',
          // 用途：赛穆黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Thế trận bất lợi, tôi giữ chắc tuyến biên trước đã.',
          // 用途：赛穆黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ván này tôi thắng. Bạn khá gan, lần sau nhớ canh góc.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cờ Lật hả? Tới luôn! Hôm nay mình lật tung bàn cậu!',
          // 用途：缇澜黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Giật được rồi! Góc này mình canh mãi, đừng hòng lấy!',
          // 用途：缇澜黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Haha, một lưới mình vớt bao nhiêu quân! Cậu còn mấy?',
          // 用途：缇澜黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ghê nha, nước này có lực đấy! Mình đánh thật luôn!',
          // 用途：缇澜黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Gì cơ? Mình hết chỗ đi? Đang hừng hực khí thế mà!',
          // 用途：缇澜黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Mình dẫn trước rồi! Cậu không ráng là mình cập bờ!',
          // 用途：缇澜黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Thua chút nhằm nhò gì, sở trường mình là lội ngược!',
          // 用途：缇澜黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình thắng, sảng khoái! Cậu đánh khá, dám tái đấu?',
        },
        male: {
          // 用途：泊恩黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Này, quân mình hay say sóng, cậu lật nhẹ tay thôi.',
          // 用途：泊恩黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Thả neo! Quân mình đậu góc này, sóng gió chịu thua.',
          // 用途：泊恩黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Chà, một con sóng đánh qua, cả hàng lên tàu mình.',
          // 用途：泊恩黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ối giời, cả thuyền mình bị cậu lôi kéo hết rồi!',
          // 用途：泊恩黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Không có bến cập, mình đành trôi thêm vòng ngoài khơi.',
          // 用途：泊恩黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tàu mình đang đông khách, bên cậu hơi vắng vẻ nhỉ?',
          // 用途：泊恩黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Không sao, câu cá mình còn đợi cả ngày, sợ gì thua.',
          // 用途：泊恩黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hì, mình thắng. Đùa chứ nãy tay mình toát mồ hôi.',
        },
      },
      processing: {
        female: {
          // 用途：芮塔黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ô cờ vuông vắn chuẩn kích thước, vào ván ngay thôi!',
          // 用途：芮塔黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Miếng góc này mình cắt trước, chậm tay là mất đấy!',
          // 用途：芮塔黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Chuẩn! Một nhát ăn cả hàng, mình thích kiểu gọn này!',
          // 用途：芮塔黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Chậc, phôi mình vừa xếp xong bị bạn lật sạch mặt!',
          // 用途：芮塔黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Mình hết chỗ đặt à? Đi nhanh đi, mình đang chờ đấy.',
          // 用途：芮塔黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Quân mình nhiều hơn, tiến độ bỏ xa bạn cả khúc rồi.',
          // 用途：芮塔黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Mình kém à? Để xem... rồi, lỗi ở mép biên, vá ngay.',
          // 用途：芮塔黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Xong, mình thắng! Bạn gan đấy, mỗi tội thiếu bước đo.',
        },
        male: {
          // 用途：柯斐黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ta cứ đi từng bước, ô nào chưa rõ cứ nhìn kỹ đã.',
          // 用途：柯斐黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Tôi dựng nền ở góc trước, sau này thế cờ sẽ chắc.',
          // 用途：柯斐黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Bạn xem này, nối hai đầu là cả khúc giữa sang ngay.',
          // 用途：柯斐黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Mảng này tháo gọn quá, tôi phải ghép lại từ đầu.',
          // 用途：柯斐黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Tôi chưa có chỗ đặt tay, xem bạn đi thế nào trước.',
          // 用途：柯斐黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tôi hơn vài quân, nhờ mấy bước trước kê nền vững.',
          // 用途：柯斐黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Đừng vội, tôi tự nhủ thế. Tôi vẫn bù lại từ từ được.',
          // 用途：柯斐黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ván này xong xuôi, tôi thắng. Bạn đi nhiều nước khéo.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bạn rửa tay chưa? Rồi thì ngồi xuống, ta bắt đầu.',
          // 用途：塞菈黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này tôi dọn trước rồi, ô này thuộc về tôi.',
          // 用途：塞菈黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Hàng này cuối cùng cũng đồng màu, nhìn dễ chịu hẳn.',
          // 用途：塞菈黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Mảng tôi vừa xếp gọn... bạn cũng nỡ ra tay thật.',
          // 用途：塞菈黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Không có vị trí phù hợp, lượt này tôi chưa đi.',
          // 用途：塞菈黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Quân tôi nhiều hơn, bàn cờ trông cũng thuận mắt hơn.',
          // 用途：塞菈黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Cục diện hơi rối, tôi phải lau dọn dần từ mép biên.',
          // 用途：塞菈黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi thắng. Bạn đánh khá, đặt quân cũng rất ngay ngắn.',
        },
        male: {
          // 用途：诺铎黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cờ Lật nhìn đơn giản, bản lĩnh nằm ở tàn cuộc đấy.',
          // 用途：诺铎黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Hừ, người trong nghề đều biết góc tôi lấy đáng giá.',
          // 用途：诺铎黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tôi nện một búa là cả mảng đổi màu, quá chất!',
          // 用途：诺铎黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hừ, nước này của cậu có độ lửa đấy. Tôi không nhường!',
          // 用途：诺铎黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Hết chỗ đi? Thép tốt cũng phải chờ lò, tôi đợi lượt.',
          // 用途：诺铎黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Quân tôi đang hơn, nhưng tốt xấu xem lúc ra lò.',
          // 用途：诺铎黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Thua vài quân sợ gì, trăm búa mới thấy bản lĩnh.',
          // 用途：诺铎黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, tôi thắng! Cậu muốn học chiêu này, tôi chỉ cho.',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cạch—sáu mươi tư ô, xem bạn chiếm được mấy ô nào?',
          // 用途：薇珀黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ô góc mình nhập kho dán niêm phong, đố ai dời được!',
          // 用途：薇珀黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Cạch cạch—ồ, máy đếm sắp không theo kịp mình rồi.',
          // 用途：薇珀黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ghê nha, bạn dọn sạch nửa dãy kệ của mình luôn!',
          // 用途：薇珀黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Hết chỗ trống? Giữ kho lâu thế, lần đầu kẹt hàng.',
          // 用途：薇珀黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Trên sổ mình đang dẫn, muốn nghe chênh mấy quân không?',
          // 用途：薇珀黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bên mình hụt hàng rồi. Đừng vội, mình có cách bù sổ.',
          // 用途：薇珀黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kiểm kê xong, mình thắng! Hóa đơn này ghi tên bạn.',
        },
        male: {
          // 用途：米昂黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'À... mình đi hơi chậm, mong bạn đừng sốt ruột nhé.',
          // 用途：米昂黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ừm, góc là chỗ mình quen nhất, đặt quân không đổ.',
          // 用途：米昂黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Á, lật một lúc nhiều quá, mình đếm không kịp mất.',
          // 用途：米昂黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Hàng mình vừa xếp thẳng... khô, không sao đâu.',
          // 用途：米昂黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Xin lỗi nhé, hình như mình không còn chỗ để đặt.',
          // 用途：米昂黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'À, mình hình như hơn vài quân... có đếm nhầm không?',
          // 用途：米昂黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Mình hụt nhiều quá... ừm, mình tìm lại từng quân.',
          // 用途：米昂黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ừm, mình đếm ba lần rồi, đúng là mình thắng thật.',
        },
      },
      research: {
        female: {
          // 用途：芙缇黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đặt một quân lật cả chuỗi, kỳ diệu quá! Thử ngay đi!',
          // 用途：芙缇黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Chiếm góc rồi! Sao góc không lật được nhỉ? Ghi sổ!',
          // 用途：芙缇黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Oa, phản ứng dây chuyền! Nhìn kìa, đổi màu hết rồi!',
          // 用途：芙缇黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ái chà, sao cậu nghĩ ra ô đó thế? Chỉ mình với!',
          // 用途：芙缇黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ủa, mình không còn ô nào đi được? Trường hợp hiếm ghê!',
          // 用途：芙缇黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Quân mình tăng rồi! Hướng suy luận này có vẻ đúng!',
          // 用途：芙缇黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Mình tụt lại rồi... giả thuyết bước nào bị sai nhỉ?',
          // 用途：芙缇黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình thắng! Khoan, để mình chép lại kỳ phổ ván này!',
        },
        male: {
          // 用途：伊珞黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ừm, biến hóa cờ này tôi chưa thông hết, xin chỉ giáo.',
          // 用途：伊珞黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc tôi giữ sẽ bất biến, hiếm có định luận chắc vậy.',
          // 用途：伊珞黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Hừm, kẹp hai đầu, kết luận ở giữa tự khắc lật ngược.',
          // 用途：伊珞黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Khoan đã, nước này tôi tính sót. Căn cứ bạn là gì?',
          // 用途：伊珞黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Lạ thật, tôi rà hết bàn mà không có ô nào đặt được.',
          // 用途：伊珞黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tôi tạm chiếm đa số, nhưng mẫu chưa đủ kết luận.',
          // 用途：伊珞黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Quân tôi ít hơn. Nhưng trung cuộc chưa nói lên gì.',
          // 用途：伊珞黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Hừm, kết quả ủng hộ tôi. Bạn muốn kiểm chứng lại?',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bàn bày sẵn, giá niêm yết rõ, đọ sức giành địa bàn!',
          // 用途：赛琳黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này là sạp vàng, mình chốt đơn ôm trước luôn!',
          // 用途：赛琳黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Haha, một hơi mình nhập cả lô hàng lớn, đã quá!',
          // 用途：赛琳黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ồ, cú ép giá này của bạn chém sát xương mình luôn!',
          // 用途：赛琳黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Không còn sạp bày hàng? Thôi, mình đứng bên thở chút.',
          // 用途：赛琳黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Nói thật nhé, giờ mình đang lời đấy, bạn cố lên đi.',
          // 用途：赛琳黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Lỗ chút vốn chẳng sao, đi buôn dọc ngang lạ gì nữa.',
          // 用途：赛琳黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Haha, ván này mình thắng thoáng! Lần sau tới bạn gỡ!',
        },
        male: {
          // 用途：洛缇黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cờ trắng đen phân minh, thật thà hơn khối thương vụ.',
          // 用途：洛缇黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Không vội, chỗ đẹp tôi ngồi trước, thong thả ngắm.',
          // 用途：洛缇黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Chà, lời ít bán nhiều, trên bàn cờ cũng đúng ghê.',
          // 用途：洛缇黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Nước này của bạn gắt đấy, quả cân tôi cũng rung nhẹ.',
          // 用途：洛缇黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Lượt này tôi không có kèo nào bàn được, mời bạn trước.',
          // 用途：洛缇黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Nói thật lòng, hiện tôi lời chút đỉnh, một chút thôi.',
          // 用途：洛缇黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tôi hụt mấy quân, chẳng sao, buôn bán tính cuối năm.',
          // 用途：洛缇黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Đa tạ, ván này tôi lời nhẹ. Tiền trà để tôi trả nhé.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hứ, cuối cùng cũng tới! Mình đâu bày sẵn bàn đợi cậu!',
          // 用途：茜梨黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này mình lấy trước rồi, cậu lườm cũng vô ích!',
          // 用途：茜梨黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Đâu phải mình giỏi, tại cậu chừa hở to quá đấy chứ!',
          // 用途：茜梨黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Này! Cậu lật nhiều thế làm gì, chừa cho mình chút đi!',
          // 用途：茜梨黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Mình chỉ hết chỗ đi thôi! Đi mau lên, bớt lải nhải!',
          // 用途：茜梨黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Mình dẫn trước rồi. Bó tay cậu thật, cần mình đợi?',
          // 用途：茜梨黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Hứ, mình chỉ nhường cho cậu vui một lát thôi đấy!',
          // 用途：茜梨黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình thắng rồi! Cậu... cậu đánh cũng chẳng tệ lắm.',
        },
        male: {
          // 用途：奥林黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bạn ngồi ghế này cho êm. Nghĩ kỹ rồi đặt cũng được.',
          // 用途：奥林黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này tôi sẽ giữ kỹ, tới cuối cũng không đổi màu.',
          // 用途：奥林黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Cả hàng sang đây rồi, tôi sẽ trông chừng chúng thật kỹ.',
          // 用途：奥林黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Nước này bạn tính chu đáo quá, quả thật rất đẹp.',
          // 用途：奥林黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Lượt này tôi hết chỗ đặt, bạn đừng vội, cứ đi chậm.',
          // 用途：奥林黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tôi tạm hơn vài quân. Ván còn dài, bạn đừng nản nhé.',
          // 用途：奥林黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tôi đang kém. Đã hứa chơi hết cùng bạn, tôi không bỏ.',
          // 用途：奥林黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Ván này tôi thắng. Cảm ơn bạn chơi đến ô cuối cùng.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Trận cờ Quang Ám đã mở! Phàm nhân, tiếp chiêu ta đi!',
          // 用途：妮娅黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Một góc kết giới tứ phương đã khắc ấn Tinh Văn ta!',
          // 用途：妮娅黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Đảo ngược đi, Đại Ma Pháp Âm Dương! ...Oa, nhiều quá!',
          // 用途：妮娅黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ư! Ngươi dám phá pháp trận của ta, sai luật ma pháp!',
          // 用途：妮娅黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Ma lực ta tạm ngắt... đâu, đâu phải hết chỗ đặt!',
          // 用途：妮娅黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Thấy chưa? Cả bàn cờ đang đáp lại lời triệu hồi ta!',
          // 用途：妮娅黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ma đạo sĩ thực thụ đều thức tỉnh trong tuyệt cảnh!',
          // 用途：妮娅黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kỳ trận của ta đại thành! Bạn... khen ta thêm câu đi.',
        },
        male: {
          // 用途：赫曼黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Quân cờ tròn xinh quá, tôi đặt thật nhẹ kẻo đau.',
          // 用途：赫曼黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc nhỏ này êm quá, như tổ tôi làm cho chú thỏ vậy.',
          // 用途：赫曼黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Oa, cả hàng lật hết rồi, cứ như từng bông hoa nở ấy.',
          // 用途：赫曼黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Ôi, viền hoa tôi vừa xếp bị bạn gỡ mất rồi...',
          // 用途：赫曼黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Quân tôi chẳng đặt vào đâu được, mời bạn đi trước.',
          // 用途：赫曼黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Hình như tôi đang hơn... chú thỏ ơi, đừng nói ai nhé.',
          // 用途：赫曼黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Ừm, bên tôi hụt rồi, để tôi tỉ mỉ khâu vá lại.',
          // 用途：赫曼黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi thắng sao? Chú thỏ ơi, thắt nơ mới ăn mừng nhé.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Keng keng, mở phiên! Giám đốc nhỏ nhưng giỏi lắm đấy!',
          // 用途：蜜可黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Mặt bằng vàng chốt đơn! Giám đốc ký lấy góc này rồi!',
          // 用途：蜜可黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Thâu tóm toàn bộ! Cả hàng này giờ là của Giám đốc!',
          // 用途：蜜可黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Á á, cổ phiếu Giám đốc rớt giá thảm! Bắt đền bạn!',
          // 用途：蜜可黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Hết chỗ đi? Vậy Giám đốc... Giám đốc đi họp chút!',
          // 用途：蜜可黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Giám đốc dẫn bỏ xa! Bạn có muốn gia nhập mình không?',
          // 用途：蜜可黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Mới, mới rớt chút xíu thôi! Giám đốc kéo lên ngay!',
          // 用途：蜜可黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Giám đốc thắng! Cấm xoa đầu, phải gọi Giám đốc đại nhân!',
        },
        male: {
          // 用途：克洛黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Sáu mươi tư ô, tài nguyên hữu hạn. Để tôi thẩm định bạn.',
          // 用途：克洛黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ô góc, tài sản phi rủi ro. Tôi xin thu nạp trước.',
          // 用途：克洛黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Một quân bẩy cả hàng, tỷ suất sinh lời rất đáng hài lòng.',
          // 用途：克洛黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Tổn thất vượt ngân sách... bạn ra giá dứt khoát thật.',
          // 用途：克洛黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Lượt này không có hạng mục khả thi, tôi đành quan sát.',
          // 用途：克洛黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Sổ sách tôi tạm lời. Nhưng chưa chốt sổ chỉ là lãi ảo.',
          // 用途：克洛黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tôi tạm lỗ, vẫn trong ngưỡng cắt lỗ, sẽ cơ cấu lại.',
          // 用途：克洛黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Quyết toán xong, tôi thắng. Đồng hồ báo thời gian chuẩn.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ván này chỉ có hai ta, thích quá. Bạn cứ đi chậm thôi.',
          // 用途：罗莎黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc này mình giữ rồi, bạn ngồi sát cạnh mình nhé?',
          // 用途：罗莎黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Nhìn kìa, chúng đều muốn sang bên mình. Còn bạn?',
          // 用途：罗莎黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Bạn mang chúng đi rồi... Không sao, bạn còn ở đây.',
          // 用途：罗莎黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Mình hết chỗ đi rồi, vậy mình cứ ngắm bạn mãi nhé.',
          // 用途：罗莎黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Mình hơn bạn rồi. Đừng đi nhé, mình đợi bạn đuổi kịp.',
          // 用途：罗莎黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bạn bỏ xa mình vậy, muốn mình nhớ mãi không quên à?',
          // 用途：罗莎黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình thắng! Bạn ngồi thêm chút với mình làm quà nha.',
        },
        male: {
          // 用途：卢西黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mời ngồi. Cờ Lật không dựa vận may, hợp ý tôi lắm.',
          // 用途：卢西黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Thất lễ rồi, góc này tôi đã để ý từ rất lâu.',
          // 用途：卢西黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Trùng hợp ghê, nước vừa rồi bạn bắc cầu giúp tôi.',
          // 用途：卢西黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Đẹp lắm. Tôi xin nhận, nước này tôi nhìn không ra.',
          // 用途：卢西黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Tôi hết nước đi. Yên tâm, tôi đủ kiên nhẫn chờ.',
          // 用途：卢西黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tôi hơn vài quân. Đừng vội, kịch hay thường ở cuối.',
          // 用途：卢西黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Bạn dẫn trước rồi. Cứ tận hưởng đi, hiếm dịp lắm đấy.',
          // 用途：卢西黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Đa tạ. Mỗi lần ngập ngừng bạn hay chạm tai, nhớ nhé.',
        },
      },
      house: {
        female: {
          // 用途：琪珂黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hì hì, quân cờ biết trở mặt, mình cũng thế! Coi chừng!',
          // 用途：琪珂黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Góc tường thuộc mình! Chỗ này chắc lắm, mình gõ thử rồi.',
          // 用途：琪珂黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Rào—làm phản hết rồi! Quân bạn đều thích mình mà!',
          // 用途：琪珂黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Á, bạn đánh úp mình! Đáng ra phải là bài của mình chứ?',
          // 用途：琪珂黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Mình chẳng vào đâu được! Mang cả chùm chìa khóa cơ mà!',
          // 用途：琪珂黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Mình hơn bạn rồi! Cần mình nhường không? Lừa đấy!',
          // 用途：琪珂黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Hì hì, tưởng mình thua chắc à? Mình còn giấu chiêu!',
          // 用途：琪珂黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Mình thắng! Vẻ mặt bạn lúc nãy mình cười cả ngày được!',
        },
        male: {
          // 用途：诺恩黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đen trắng hai màu, phối rất gọn. Hiếm thứ thuận mắt.',
          // 用途：诺恩黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Tôi lấy góc. Bốn phía chỉ cần giữ hai, đỡ nhọc.',
          // 用途：诺恩黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Tôi lật một hàng. Tay hơi mỏi, nhưng đáng công.',
          // 用途：诺恩黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Chớp mắt, quân tôi đổi họ sạch cả. Thôi được.',
          // 用途：诺恩黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Tôi hết chỗ đặt. Đầy bàn toàn ô mà chẳng ô nào nhận.',
          // 用途：诺恩黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Tôi dẫn trước. Nói trước, không hứa giữ được đâu.',
          // 用途：诺恩黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Tôi đang kém. Ít ra quân cờ xếp cũng ngay ngắn.',
          // 用途：诺恩黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Tôi thắng. Hiếm khi hôm nay có việc đúng kế hoạch.',
        },
      },
      robot: {
        female: {
          // 用途：穗序黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Robot Tuệ Tự vào vị trí. Đã nạp giao thức Cờ Lật.',
          // 用途：穗序黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Chiếm góc hoàn tất. Trạng thái quân cờ đã khóa cố định.',
          // 用途：穗序黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Lệnh lật hàng loạt xong. Số quân phe ta tăng mạnh.',
          // 用途：穗序黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Cảnh báo: mất nhiều quân. Đang tính lại mô hình đánh giá.',
          // 用途：穗序黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Số ô hợp lệ bằng không. Lượt này tự động bỏ qua.',
          // 用途：穗序黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Hiện đang dẫn số quân. Ước lượng tỷ lệ thắng tăng.',
          // 用途：穗序黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Hiện đang kém số quân. Đã chuyển sang chế độ rượt đuổi.',
          // 用途：穗序黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kết thúc ván, Tuệ Tự thắng. Mô-đun cảm xúc ghi: hài lòng.',
        },
        male: {
          // 用途：衡尺黑白棋开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Robot Cân Thước trực tuyến. Đã hiệu chuẩn 64 ô, sẵn sàng.',
          // 用途：衡尺黑白棋占下角位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          corner: 'Ô góc mục tiêu đã cố định. Độ ổn định đạt mức tối đa.',
          // 用途：衡尺黑白棋一手大量翻子气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          bigFlip: 'Hoàn tất lật cả hàng. Sản lượng vượt mức định trước.',
          // 用途：衡尺黑白棋己方棋子被大量翻面气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          flipped: 'Phát hiện lật quy mô lớn. Cần hiệu chỉnh tham số phòng thủ.',
          // 用途：衡尺黑白棋无处可下跳过回合气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pass: 'Quét xong, không có điểm đặt. Cân Thước chờ một lượt.',
          // 用途：衡尺黑白棋子数领先气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          leading: 'Đối chiếu số quân: Cân Thước ưu thế. Giữ chiến lược này.',
          // 用途：衡尺黑白棋子数落后气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          behind: 'Đối chiếu số quân: Cân Thước kém. Đang tìm lối lật kèo.',
          // 用途：衡尺黑白棋终局获胜气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          matchWin: 'Kiểm đếm xong, Cân Thước thắng. Chẩn đoán... đắc ý.',
        },
      },
    },
  },
  oldMaid: {
    lobby: {
      // 用途：抽鬼牌开局配置神色线索分区标题（宽 120px，14px 字）｜上限：全角 8／半角 15
      tellsLabel: 'Gợi ý sắc mặt',
      // 用途：抽鬼牌开局配置神色线索开启按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      tellsOn: 'Bật',
      // 用途：抽鬼牌开局配置神色线索关闭按钮（宽 132px，15px 字）｜上限：全角 8／半角 16
      tellsOff: 'Tắt',
    },
    table: {
      // 用途：抽鬼牌牌桌按钮：打乱自己的手牌（宽 96px，15px 字）｜上限：全角 6／半角 11
      shuffle: 'Xáo bài',
      // 用途：抽鬼牌牌桌按钮：手牌整理好，请对方来抽（宽 96px，15px 字）｜上限：全角 6／半角 11
      offer: 'Mời rút',
      // 用途：抽鬼牌牌桌按钮：确认抽走选中的牌（宽 96px，15px 字）｜上限：全角 6／半角 11
      draw: 'Rút lá này',
      // 用途：抽鬼牌牌桌按钮：玩家脱手后跳过剩余过程（宽 132px，15px 字）｜上限：全角 8／半角 16
      skipToResult: 'Xem ngay kết quả',
      // 用途：抽鬼牌牌桌席位角落的剩余张数徽标，{n} 为张数（宽 56px，11px 字）｜上限：全角 5／半角 9
      cardsLeft: '{n} lá',
      // 用途：抽鬼牌牌桌席位的脱手名次标签，{n} 为 1–3（宽 80px，11px 字）｜上限：全角 7／半角 13
      outTag: 'Hết bài #{n}',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：请对方来抽牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      offerSelf: 'Mình sẵn sàng rồi, bạn rút một lá đi.',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：配成一对打出（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      pairSelf: 'Mình ghép được một đôi, đánh ra luôn!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：抽到鬼牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      drawGhostSelf: 'Thôi xong, mình rút trúng bài Ma rồi...',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：鬼牌被对方抽走（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      ghostTakenSelf: 'May quá, đẩy được lá bài Ma đi rồi!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：手牌打完脱手（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      outSelf: 'Mình hết sạch bài rồi, về trước nhé!',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：只剩最后两人对决（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      finalDuelSelf: 'Chỉ còn hai ta thôi, mình phải bình tĩnh.',
      // 用途：抽鬼牌牌桌玩家角色气泡第一人称台词：终局留下鬼牌（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
      lastSelf: 'Chà, lá bài Ma lại ở lại tay mình rồi.',
      // 用途：放弃抽鬼牌对局二次确认弹窗正文（宽 256px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
      quitConfirmBody: 'Bạn chắc chắn muốn bỏ ván Rút Bài Ma này và về Quán Cờ Bàn không?',
      // 用途：抽鬼牌开局仪式横幅主标题（宽 280px，30px 字）｜上限：全角 9／半角 16
      matchStartBanner: 'Bắt đầu ván',
      // 用途：抽鬼牌开局仪式横幅副标题先手标注，{name} 为第一个抽牌的角色名或玩家称呼（宽 280px，13px 字）｜上限：全角 21／半角 39
      firstTurnTag: '{name} rút trước',
    },
    rulesModal: {
      // 用途：抽鬼牌规则说明弹窗标题（宽 240px，18px 字）｜上限：全角 13／半角 24
      title: 'Luật Rút Bài Ma',
      // 用途：抽鬼牌规则弹窗段落小标题：凑对出牌（宽 260px，15px 字）｜上限：全角 17／半角 31
      pairTitle: 'Ghép đôi bỏ bài',
      // 用途：抽鬼牌规则弹窗正文：凑对出牌说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      pairBody: 'Hai lá giống hình tạo thành một đôi, chia xong tự động bỏ xuống; bài Ma chỉ có một lá, không ghép được.',
      // 用途：抽鬼牌规则弹窗段落小标题：轮流抽牌（宽 260px，15px 字）｜上限：全角 17／半角 31
      drawTitle: 'Lần lượt rút bài',
      // 用途：抽鬼牌规则弹窗正文：轮流抽牌说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      drawBody: 'Đến lượt mình, rút một lá từ người tiếp theo còn bài; ghép được đôi với bài trên tay thì bỏ ngay.',
      // 用途：抽鬼牌规则弹窗段落小标题：抬牌与神色（宽 260px，15px 字）｜上限：全角 17／半角 31
      bluffTitle: 'Nhấc bài & Sắc mặt',
      // 用途：抽鬼牌规则弹窗正文：抬牌与神色说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      bluffBody: 'Trước khi bị rút có thể nhấc 1 lá để dụ đối thủ; khi rút chạm chọn 1 lá, sắc mặt đối thủ có thể thật hoặc giả.',
      // 用途：抽鬼牌规则弹窗段落小标题：脱手与末位（宽 260px，15px 字）｜上限：全角 17／半角 31
      finishTitle: 'Hết bài & Hạng chót',
      // 用途：抽鬼牌规则弹窗正文：脱手与末位说明（宽 260px，13px 字）｜上限：每行全角 20／半角 36，最多 4 行
      finishBody: 'Đánh hết bài là thoát ván, thoát càng sớm hạng càng cao; người cuối cùng giữ bài Ma xếp hạng chót.',
    },
    result: {
      // 用途：抽鬼牌终局排行各席位的脱手顺序，{n} 为 1–3（宽 96px，13px 字）｜上限：全角 7／半角 13
      outOrder: 'Hết bài #{n}',
      // 用途：抽鬼牌终局排行末位的补充信息（宽 96px，13px 字）｜上限：全角 7／半角 13
      ghostLeft: 'Giữ bài Ma',
    },
    lines: {
      tasks: {
        female: {
          // 用途：露斐抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Chia đủ bài rồi, xếp các đôi ra rồi bắt đầu nhé.',
          // 用途：露斐抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Vừa khớp một đôi, tay mình lại gọn thêm chút.',
          // 用途：露斐抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ái chà... không sao đâu, để mình xếp lại chút.',
          // 用途：露斐抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Phù, nỗi lo trong lòng mình cuối cùng cũng nhẹ.',
          // 用途：露斐抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bài mình xếp đều rồi, bạn cứ từ từ chọn một lá.',
          // 用途：露斐抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút rồi, bạn xếp xong đưa ra nhé.',
          // 用途：露斐抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài trên tay mình hết sạch rồi, bàn gọn hẳn luôn!',
          // 用途：露斐抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta thôi, đừng vội rút đấy nha.',
          // 用途：露斐抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma rơi vào tay mình rồi, xem ra mình xếp chưa kỹ.',
        },
        male: {
          // 用途：维诺抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Số lá bài tôi đã đếm đủ. Ta rút theo lượt nhé.',
          // 用途：维诺抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá giống hình nhau, tôi đánh ra đúng luật.',
          // 用途：维诺抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ừm... việc này hơi lệch khỏi dự tính của tôi.',
          // 用途：维诺抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Rất tốt, bài trên tay tôi đã gọn gàng trở lại.',
          // 用途：维诺抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Tôi căn đều khoảng cách rồi, mời bạn chọn một lá.',
          // 用途：维诺抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Tiếp theo tôi rút bài bạn, hãy xếp gọn nhé.',
          // 用途：维诺抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài tôi đánh hết không sót lá nào, rất trọn vẹn.',
          // 用途：维诺抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai người chúng ta, mỗi bước cần thận trọng.',
          // 用途：维诺抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở chỗ tôi. Để tôi xem lại sai ở bước nào.',
        },
      },
      estate: {
        female: {
          // 用途：瑟菈抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Trà nóng đặt cạnh tay bạn rồi. Mình bắt đầu rút nhé.',
          // 用途：瑟菈抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá có đôi có cặp, mình mừng thay cho chúng đấy.',
          // 用途：瑟菈抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ôi... mình thất lễ rồi, mọi người cứ tiếp tục.',
          // 用途：瑟菈抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Phù, tách trà này giờ mình mới uống yên tâm được.',
          // 用途：瑟菈抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Mời bạn rút, mình không giục đâu, cứ thong thả chọn.',
          // 用途：瑟菈抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút rồi, bạn cứ thong thả xếp đi.',
          // 用途：瑟菈抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài mình đánh xong hết rồi, vừa hay đi châm ấm trà.',
          // 用途：瑟菈抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta, lịch sự thì có, nhưng mình không nhường.',
          // 用途：瑟菈抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Vị khách bài Ma này, xem ra tối nay mình tiếp đãi rồi.',
        },
        male: {
          // 用途：斐洛抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Đủ người thì rút thôi! Cấm ai nhìn lén bài mình đấy!',
          // 用途：斐洛抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Khớp đôi rồi! Xem kìa, mình với lá này quá có duyên.',
          // 用途：斐洛抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Chậc... chẳng có gì, cổ họng mình hơi ngứa thôi.',
          // 用途：斐洛抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, tự nhiên thấy không khí phòng hôm nay thoáng hẳn!',
          // 用途：斐洛抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Cứ chọn thoải mái! Tin mình đi, ưng lá nào rút lá đó!',
          // 用途：斐洛抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ồ, lượt mình rút rồi! Bày trận xong chưa?',
          // 用途：斐洛抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mình hết bài rồi! Ván này đánh đẹp mắt chứ, nói thật đi!',
          // 用途：斐洛抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta thôi, mình đây xưa nay chưa từng run tay.',
          // 用途：斐洛抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma về mình à? ...Được, trò vui hôm nay mình chịu!',
        },
      },
      livestock: {
        female: {
          // 用途：米绒抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Trên bài có cả bò sữa với heo con! Mình ghép đôi hết!',
          // 用途：米绒抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Thành đôi rồi! Cuối cùng chúng được về chuồng cùng nhau.',
          // 用途：米绒抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hu... cừu con ơi, đừng nhìn bài của mình nha!',
          // 用途：米绒抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'May quá! Nãy mình hồi hộp ôm chặt cừu con luôn!',
          // 用途：米绒抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn rút đi! Không được nhìn mặt mình hay cừu con đâu!',
          // 用途：米绒抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình! Giấu kỹ đi, cừu con đang nhìn!',
          // 用途：米绒抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài mình về nhà hết rồi! Cừu con ơi, tụi mình giỏi chưa?',
          // 用途：米绒抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai tụi mình, tim mình đập thình thịch luôn!',
          // 用途：米绒抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Hu oa, bài Ma cứ bám mình! Tối nay cừu con ngủ cùng nhé!',
        },
        male: {
          // 用途：塔珀抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rút Bài Ma chủ yếu cho vui, vừa tán gẫu vừa rút nhé.',
          // 用途：塔珀抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Được đấy, thêm một đôi, như hai con bò cùng về chuồng.',
          // 用途：塔珀抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Chà... chẳng sao, mình đổi tư thế ngồi chút thôi.',
          // 用途：塔珀抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Phù, giờ mình mới yên tâm tựa lưng vào ghế được.',
          // 用途：塔珀抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn cứ rút, đừng vội, tay mình giơ vậy chẳng mỏi đâu.',
          // 用途：塔珀抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút rồi, cứ xếp từ từ, mình đợi.',
          // 用途：塔珀抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài mình tản hết rồi, hai tay nhẹ tênh thật thoải mái.',
          // 用途：塔珀抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta thôi, cứ thong thả đấu, mình kiên nhẫn lắm.',
          // 用途：塔珀抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma cuối cùng theo về nhà mình à? Thôi, mình nuôi nó.',
        },
      },
      field: {
        female: {
          // 用途：莉芙抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bông lúa với cà chua vẽ trên bài đẹp quá, bắt đầu nhé.',
          // 用途：莉芙抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Nhìn kìa, hai lá giống nhau ở cạnh nhau, dễ thương quá.',
          // 用途：莉芙抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Á... để mình xếp lại bài chút, đừng chờ mình.',
          // 用途：莉芙抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Thích quá, lòng mình nhẹ như vừa đón cơn mưa rào.',
          // 用途：莉芙抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn chọn từ từ, rút nhẹ tay ra là được.',
          // 用途：莉芙抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút rồi, bạn xếp xong báo mình.',
          // 用途：莉芙抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài trên tay mình thu hoạch hết, đồng ruộng sạch trơn.',
          // 用途：莉芙抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta, ngược lại mình lại thấy bình tĩnh hẳn.',
          // 用途：莉芙抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở lại tay mình rồi. Nhìn kỹ cũng đáng yêu đấy.',
        },
        male: {
          // 用途：芮可抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rút bài nhẹ tay thôi, gãy góc bài thì phí lắm đấy.',
          // 用途：芮可抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Mình ghép được đôi. Có đôi có cặp mới khỏi cầm uổng.',
          // 用途：芮可抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Chậc, vận tay mình đợt này thật là phí công quá.',
          // 用途：芮可抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ổn! Tay mình cuối cùng khỏi giữ đồ vô dụng rồi.',
          // 用途：芮可抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn rút đi, ngắm kỹ hẵng kéo, rút rồi không đổi đâu.',
          // 用途：芮可抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút, cầm bài chắc kẻo cong góc.',
          // 用途：芮可抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài mình dùng hết, không phí lá nào, thật sảng khoái.',
          // 用途：芮可抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta thôi, rút nhầm một lá là lỗ nặng đấy.',
          // 用途：芮可抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài kia có đôi hết, mỗi bài Ma không ai lấy, mình giữ.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: '...Bài mình cầm chắc rồi. Bắt đầu rút đi.',
          // 用途：诺珥抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: '...Hai lá này giống nhau. Mình bỏ xuống rồi.',
          // 用途：诺珥抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '...Ừm. Mình không sao.',
          // 用途：诺珥抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: '...Phù. Cảm giác như gió cửa hầm vừa thổi vào.',
          // 用途：诺珥抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: '...Mời rút đi. Mình sẽ im lặng.',
          // 用途：诺珥抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: '...Lượt mình rút rồi. Xếp xong gọi mình.',
          // 用途：诺珥抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: '...Bài mình hết rồi. Hai tay nhẹ tênh.',
          // 用途：诺珥抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: '...Chỉ còn hai ta thôi. Yên tĩnh quá.',
          // 用途：诺珥抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: '...Bài Ma ở chỗ mình. Chắc nó chỉ sợ bóng tối thôi.',
        },
        male: {
          // 用途：赛穆抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cầm chắc bài, đừng để bên cạnh thấy, ta bắt đầu thôi.',
          // 用途：赛穆抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá trùng khớp, xác nhận chuẩn, tôi bỏ xuống.',
          // 用途：赛穆抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ừm... tôi cần kiểm tra lại bài trên tay một lượt.',
          // 用途：赛穆抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ổn rồi, mối nguy bên tôi đã được loại bỏ.',
          // 用途：赛穆抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn rút đi. Trên mặt tôi chẳng lộ gì đâu, khỏi soi.',
          // 用途：赛穆抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Tiếp theo tôi rút bài. Xếp xong cứ ra hiệu.',
          // 用途：赛穆抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài tôi xong sạch, không còn vướng víu, nghỉ được rồi.',
          // 用途：赛穆抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta. Giữ bình tĩnh, ai hoảng người đó thua.',
          // 用途：赛穆抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở lại tay tôi là tôi phán đoán sai, tôi nhận.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Thi xem ai hết bài trước! Ai thua ra bến khuân thùng!',
          // 用途：缇澜抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ghép đôi, bay màu! Bài trên tay mình ít dần rồi!',
          // 用途：缇澜抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Á—tức ghê! Nhìn gì mà nhìn, tới lượt người sau rồi!',
          // 用途：缇澜抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, cả người nhẹ hẳn ra! Mình lại lao lên được rồi!',
          // 用途：缇澜抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Đừng lề mề, mạnh dạn rút một lá đi! Mình chẳng sợ cậu!',
          // 用途：缇澜抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút bài cậu! Giơ ra mình chọn!',
          // 用途：缇澜抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mình hết sạch bài rồi! Cập bến nhanh thế, ai đuổi kịp!',
          // 用途：缇澜抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta hả? Đúng ý, mình mê nhất đấu tay đôi!',
          // 用途：缇澜抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Tức ghê, bài Ma lại ở tay mình! Không phục, chơi lại!',
        },
        male: {
          // 用途：泊恩抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rút Bài Ma à, mặt mình chẳng giấu được gì, cậu lời đấy.',
          // 用途：泊恩抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ồ, mình lại câu được một đôi! Hôm nay cá cắn câu tốt.',
          // 用途：泊恩抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ối giời... không sao, mình vừa hơi trẹo lưng chút.',
          // 用途：泊恩抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hì, sương tan rồi, mình lại thấy rõ đường bờ biển.',
          // 用途：泊恩抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Nào, rút đại một lá đi, bảo đảm lá nào cũng tươi rói.',
          // 用途：泊恩抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Ồ, lượt mình câu bài cậu rồi, đừng giấu kỹ!',
          // 用途：泊恩抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Lưới mình trống rồi, cá bán sạch, mình đi phơi nắng đây.',
          // 用途：泊恩抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Trên thuyền chỉ còn hai ta, ai chao đảo trước rơi nước.',
          // 用途：泊恩抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Thôi, bài Ma lì ở trên thuyền, mình xếp cho nó một khoang.',
        },
      },
      processing: {
        female: {
          // 用途：芮塔抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Chia đủ rồi! Đôi nào có thì bỏ ra ngay, đừng lề mề.',
          // 用途：芮塔抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá khớp khít từng ly, mình đánh ra luôn đây!',
          // 用途：芮塔抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Chậc! ...Nhìn mình làm gì, chơi tiếp đi chứ.',
          // 用途：芮塔抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Xong, phế liệu dọn sạch, tay mình gọn hẳn lên rồi.',
          // 用途：芮塔抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn rút mau đi, ngắm tới ngắm lui cũng toàn mặt lưng!',
          // 用途：芮塔抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút! Nhanh tay xếp gọn đưa ra!',
          // 用途：芮塔抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Xong rồi, bài mình hết sạch, sảng khoái hơn chạy đơn!',
          // 用途：芮塔抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta thôi, mình không vòng vo, bạn đừng câu giờ.',
          // 用途：芮塔抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma dính tay mình à? Thôi chịu, ván sau làm lại!',
        },
        male: {
          // 用途：柯斐抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Cứ xếp bài trên tay cho gọn gàng rồi ta bắt đầu nhé.',
          // 用途：柯斐抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá ghép vừa khít, giống như một khớp mộng gỗ vậy.',
          // 用途：柯斐抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Chà... không sao đâu, tôi nghĩ cách thu xếp sau.',
          // 用途：柯斐抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Tốt rồi, mảnh cộm tay cuối cùng cũng được bào phẳng.',
          // 用途：柯斐抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn cứ chọn, đừng vội, thấy chắc tay rồi hẵng rút.',
          // 用途：柯斐抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt tôi rút rồi, bạn xếp đều tay rồi đưa.',
          // 用途：柯斐抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Việc trên tay tôi bàn giao xong hết, lòng thấy nhẹ nhõm.',
          // 用途：柯斐抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta thôi, càng tới khâu cuối càng phải tỉ mỉ.',
          // 用途：柯斐抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở lại tay tôi. Không sao, gỗ thừa tôi cũng giữ.',
        },
      },
      refining: {
        female: {
          // 用途：塞菈抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bài tôi đã lau sạch từng lá, đừng làm bẩn nhé.',
          // 用途：塞菈抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá giống nhau đặt cạnh nhau, gọn gàng, tôi thích.',
          // 用途：塞菈抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '...Chướng mắt thật. Tôi nói hạt bụi trên bàn đấy.',
          // 用途：塞菈抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Phù, tay tôi cuối cùng cũng sạch sẽ rồi.',
          // 用途：塞菈抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Mời rút một lá, đầu ngón tay đừng quệt sang lá bên.',
          // 用途：塞菈抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Tới lượt tôi rút. Xếp bài thật gọn rồi đưa.',
          // 用途：塞菈抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Tay tôi không còn lá nào, thật sạch sẽ tinh tươm.',
          // 用途：塞菈抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai người chúng ta, mặt bàn thoáng hẳn ra.',
          // 用途：塞菈抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở lại chỗ tôi... để tôi đi rửa tay trước đã.',
        },
        male: {
          // 用途：诺铎抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rút bài cần nhãn lực, đôi mắt canh lửa của tôi tinh lắm.',
          // 用途：诺铎抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Cùng chất liệu, vừa khít một đôi, tôi đánh ra luôn!',
          // 用途：诺铎抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hừ... chuyện nhỏ thế này tôi vẫn trụ được.',
          // 用途：诺铎抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Haha, xỉ lò dọn sạch, giờ tôi thao tác mượt ngay.',
          // 用途：诺铎抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Cậu cứ rút, nhìn ra được gì từ mặt tôi mới tài.',
          // 用途：诺铎抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt tôi rút! Cậu có chiêu gì cứ tung ra!',
          // 用途：诺铎抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài tôi xong hết rồi, không dư một mẩu phế liệu.',
          // 用途：诺铎抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta, mang hết bản lĩnh ra đây đi.',
          // 用途：诺铎抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở tay tôi. Hừ, tôi kém hơn, về luyện thêm.',
        },
      },
      warehouse: {
        female: {
          // 用途：薇珀抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Số bài mình kiểm rồi, bài Ma chỉ một lá, xem ai xui!',
          // 用途：薇珀抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Cạch—xuất kho thành đôi, tồn kho mình lại giảm rồi.',
          // 用途：薇珀抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Chậc, khoản này... không sao, mình tự ghi sổ.',
          // 用途：薇珀抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ha, thanh lý xong hàng tồn, kho mình thoáng hẳn!',
          // 用途：薇珀抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Rút đi, khỏi vòng vo, để xem bạn nhắm lá nào.',
          // 用途：薇珀抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút rồi, bạn định nhử lá nào đây?',
          // 用途：薇珀抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Cạch—tồn kho về không, hôm nay tan làm đúng giờ!',
          // 用途：薇珀抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta, bài Ma ở đâu hai ta đều rõ trong lòng.',
          // 用途：薇珀抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma đọng trong kho mình rồi... nợ xấu này mình chịu.',
        },
        male: {
          // 用途：米昂抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'À... mình không giỏi giấu mặt, đừng nhìn mình chằm chằm.',
          // 用途：米昂抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ừm, hai lá này cùng cặp, mình xếp sang bên này nhé.',
          // 用途：米昂抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Á... à, mình, mình không có chuyện gì đâu.',
          // 用途：米昂抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Phù... vừa nãy mình còn chẳng dám thở mạnh.',
          // 用途：米昂抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'À, bạn chọn xong cứ rút đi, mình sẽ cầm thật chắc.',
          // 用途：米昂抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'À... lượt mình rút, bạn xếp xong báo mình.',
          // 用途：米昂抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài mình về đúng chỗ hết rồi, không sót lá nào.',
          // 用途：米昂抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta... tay mình hơi run mất rồi.',
          // 用途：米昂抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Xin lỗi nhé, bài Ma ở chỗ mình... mình sẽ cất kỹ nó.',
        },
      },
      research: {
        female: {
          // 用途：芙缇抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bài Ma sẽ truyền tới tay ai nhỉ? Mình tò mò quá đi!',
          // 用途：芙缇抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Ghép đôi thành công! Giống hệt nhau luôn, nhìn kìa!',
          // 用途：芙缇抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ái chà! ...À không, mình đang nghĩ chuyện khác thôi!',
          // 用途：芙缇抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Oa, nhịp tim của mình tự dưng chậm lại hẳn luôn!',
          // 用途：芙缇抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Rút mau đi! Mình muốn xem cậu sẽ chọn lá nào đấy!',
          // 用途：芙缇抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Oa, lượt mình rút! Cậu có nhấc bài không?',
          // 用途：芙缇抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài mình hết rồi! Mình phải chép từng bước vào sổ tay!',
          // 用途：芙缇抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai tụi mình! Tiếp theo sẽ biến hóa sao nhỉ?',
          // 用途：芙缇抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở chỗ mình! Sao thế nhỉ, mình đã rất cẩn thận!',
        },
        male: {
          // 用途：伊珞抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Một bài Ma, còn lại thành đôi. Điều kiện rõ, bắt đầu.',
          // 用途：伊珞抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hoa văn khớp nhau, đôi này tôi có thể lưu hồ sơ.',
          // 用途：伊珞抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '...Lạ thật. À không sao, tôi hơi phân tâm thôi.',
          // 用途：伊珞抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Ừm, vấn đề khiến tôi bận tâm tạm thời đã giải xong.',
          // 用途：伊珞抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Mời rút. Tôi cũng tò mò bạn dựa vào đâu chọn lá đó.',
          // 用途：伊珞抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Giờ tôi rút bài. Bạn xếp đi, tôi quan sát.',
          // 用途：伊珞抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài trên tay tôi đã sạch, bài toán này coi như xong.',
          // 用途：伊珞抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta, ai giữ bài Ma giờ khỏi cần đoán nữa.',
          // 用途：伊珞抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở tay tôi. Kể cũng đúng, nãy tôi mải suy tính.',
        },
      },
      merchant: {
        female: {
          // 用途：赛琳抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Hàng giả mình liếc là ra, nay xem ai giấu được bài Ma!',
          // 用途：赛琳抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Đôi lứa xứng đôi, điềm lành! Hai lá này mình xuất trước!',
          // 用途：赛琳抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ồ... thôi được, đi buôn cũng đâu phải lúc nào cũng lời.',
          // 用途：赛琳抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Sướng quá! Của ế xui xẻo cuối cùng cũng đẩy đi được!',
          // 用途：赛琳抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Này, hàng ngon cả đấy, bạn ưng lá nào cứ rút đi.',
          // 用途：赛琳抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Này, lượt mình chọn! Bày hàng ra mình xem!',
          // 用途：赛琳抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bán sạch, dọn sạp! Thương vụ hôm nay quá trôi chảy!',
          // 用途：赛琳抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta, tung hết tuyệt chiêu ra đi nào!',
          // 用途：赛琳抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ế tay mình à? Thôi, lần này mình nhìn nhầm, chịu!',
        },
        male: {
          // 用途：洛缇抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ai giữ bài Ma, cây cân của tôi e là cân không ra đâu.',
          // 用途：洛缇抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá cân xứng vừa vặn, tôi xin giao hàng ngay.',
          // 用途：洛缇抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Chà... cước phí chuyến này xem ra hơi đắt chút rồi.',
          // 用途：洛缇抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Nói thật lòng, hơi vừa rồi tôi nín hơi lâu đấy.',
          // 用途：洛缇抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Cứ xem kỹ, hàng bày cả đây, tôi không mặc cả đâu nhé.',
          // 用途：洛缇抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt tôi sang chọn hàng rồi, cứ bày từ từ.',
          // 用途：洛缇抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Hàng tôi bán sạch không sót lá nào, ngồi uống trà thôi.',
          // 用途：洛缇抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta, hay ta mở bài nói thật... thôi bỏ đi.',
          // 用途：洛缇抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Lá bài Ma không ai lấy, đành theo tôi đi buôn tiếp vậy.',
        },
      },
      orders: {
        female: {
          // 用途：茜梨抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Mình chỉ ngồi cho đủ bàn, đâu có muốn chơi cùng cậu!',
          // 用途：茜梨抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hứ, mình ghép một đôi thôi mà, có gì đáng nhìn đâu.',
          // 用途：茜梨抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Đâu, đâu có sao đâu! Lo nhìn bài của cậu đi!',
          // 用途：茜梨抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hứ, nãy mình chẳng hồi hộp chút nào, thật đấy!',
          // 用途：茜梨抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Này, rút thì rút nhanh lên, tay đừng có run đấy!',
          // 用途：茜梨抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Này, lượt mình rút! Cậu xếp nhanh lên đi!',
          // 用途：茜梨抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài mình hết sạch rồi! Sao nào, chuyện nhỏ với mình!',
          // 用途：茜梨抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn mình với cậu à? Mình không nương tay đâu nhé!',
          // 用途：茜梨抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Sao bài Ma lại ở chỗ mình! Cấm cười, nghe rõ chưa!',
        },
        male: {
          // 用途：奥林抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Bài đã chia vào tay đủ rồi nhỉ? Vậy ta bắt đầu thôi.',
          // 用途：奥林抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá đã gặp được nhau, thế là tốt rồi.',
          // 用途：奥林抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ừm... không sao, cứ tiếp tục đi, đừng chờ tôi.',
          // 用途：奥林抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Tốt rồi... cuối cùng tôi cũng thả lỏng tay được.',
          // 用途：奥林抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn cứ chọn chậm rãi, tay tôi sẽ giữ yên ở đây.',
          // 用途：奥林抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt tôi rút bài. Bạn cứ xếp chậm, tôi đợi.',
          // 用途：奥林抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài tôi gửi đi hết rồi, không để lỡ lá nào cả.',
          // 用途：奥林抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta thôi, đừng căng thẳng, cứ từ từ.',
          // 用途：奥林抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở lại chỗ tôi cũng hay, đỡ làm người khác ngại.',
        },
      },
      construction: {
        female: {
          // 用途：妮娅抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Lá bài Ma bị nguyền đang ở giữa ta... Bói toán bắt đầu!',
          // 用途：妮娅抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Khế ước Song Tử thành lập! Hãy trở về chồng bài đi!',
          // 用途：妮娅抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ư... bàn tay phong ấn hơi nhói chút, ta không sao!',
          // 用途：妮娅抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Lời nguyền đã giải! À, ý ta là... hôm nay trời đẹp.',
          // 用途：妮娅抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Nào, hãy rút một trang từ sách ma đạo của ta đi!',
          // 用途：妮娅抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt ta bói một lá rồi, hãy bày trận ra đi!',
          // 用途：妮娅抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Chú văn của ta đã niệm xong! Hai tay được tự do rồi!',
          // 用途：妮娅抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Định mệnh chỉ chừa hai ta, nghi thức cuối bắt đầu!',
          // 用途：妮娅抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma chọn ta làm chủ nhân... ta, ta đâu có muốn khóc!',
        },
        male: {
          // 用途：赫曼抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Lá bài nằm trong tay tôi bé xíu, phải giữ kẻo nhàu.',
          // 用途：赫曼抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Một đôi! Tôi thấy nên thắt ruy băng cùng kiểu cho chúng.',
          // 用途：赫曼抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ừm... chú thỏ ơi, mình không sợ, không sợ đâu.',
          // 用途：赫曼抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Phù, giật mình suýt nữa tôi giật bung cả chiếc nơ.',
          // 用途：赫曼抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Mời bạn rút, tay tôi vững lắm, bài không rơi đâu.',
          // 用途：赫曼抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt tôi rút rồi, tôi lấy nhẹ thôi, cứ xếp.',
          // 用途：赫曼抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài tôi đều có chốn về rồi, mừng cho chúng quá.',
          // 用途：赫曼抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta, chú thỏ cũng chẳng dám nhìn nữa.',
          // 用途：赫曼抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma không ai lấy, tội quá... vậy về nhà cùng tôi nhé.',
        },
      },
      commerce: {
        female: {
          // 用途：蜜可抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Giám đốc tuyên bố, giải Rút Bài Ma chính thức bắt đầu!',
          // 用途：蜜可抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Chốt đơn một đôi! Doanh số Giám đốc lại tăng vọt rồi!',
          // 用途：蜜可抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Hu... Giám đốc đâu có khóc, tại chuông bay vào mắt!',
          // 用途：蜜可抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Keng keng! Tự nhiên tâm trạng Giám đốc vui quá trời!',
          // 用途：蜜可抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Rút đi rút đi, Giám đốc chẳng lén mách bạn đâu nhé!',
          // 用途：蜜可抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt Giám đốc rút bài! Bày hàng xịn ra đi!',
          // 用途：蜜可抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bán cháy hàng! Giám đốc tan làm sớm đi ăn kẹo đây!',
          // 用途：蜜可抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai nhà, đơn này Giám đốc nhất định chốt hạ!',
          // 用途：蜜可抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Sao bài Ma là của mình! Cái này... không tính doanh số!',
        },
        male: {
          // 用途：克洛抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Khoản nợ xấu duy nhất là bài Ma, tôi không định giữ nó.',
          // 用途：克洛抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Đối chiếu khớp, đôi này tôi lập tức tất toán.',
          // 用途：克洛抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Tôi lau kính chút... không ảnh hưởng kỳ vọng chung.',
          // 用途：克洛抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Đã tách xong tài sản xấu, kim đồng hồ chạy êm hẳn.',
          // 用途：克洛抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Mời chọn. Nhưng tôi nhắc trước, nét mặt tôi vô ích.',
          // 用途：克洛抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Giờ tôi rút bài bạn. Xếp xong hãy mời rút.',
          // 用途：克洛抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài trên tay tôi thanh lý xong, xin phép rời bàn sớm.',
          // 用途：克洛抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai bên, thông tin đã rõ. Tới lúc ngửa bài rồi.',
          // 用途：克洛抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma đọng trên sổ tôi... khoản lỗ này tôi ghi nhận.',
        },
      },
      entertainment: {
        female: {
          // 用途：罗莎抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Ngồi gần thêm chút đi, mình muốn nhìn rõ nét mặt bạn.',
          // 用途：罗莎抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Có đôi có cặp thật thích, mình cũng muốn cùng bạn vậy.',
          // 用途：罗莎抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Ư... bạn đừng nhìn mình, giờ trông mình xấu lắm.',
          // 用途：罗莎抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hú vía thật, suýt nữa mình không cười nổi luôn.',
          // 用途：罗莎抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn rút đi. Rút lá nào, mình cũng sẽ nhớ kỹ đấy nha.',
          // 用途：罗莎抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt mình rút. Cứ từ từ xếp, mình nhìn bạn.',
          // 用途：罗莎抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài mình hết rồi, thời gian còn lại để ngắm bạn nhé.',
          // 用途：罗莎抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta thôi. Ván này kết chậm chút được không?',
          // 用途：罗莎抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma chịu ở lại với mình, bạn cũng ở lại chứ, nhỉ?',
        },
        male: {
          // 用途：卢西抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rút Bài Ma à. Nét mặt trên bàn này tôi phải thưởng kỹ.',
          // 用途：卢西抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Trùng hợp thật, tôi vừa hay đang thiếu đúng lá này.',
          // 用途：卢西抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Chà. ...Thất lễ, vừa nãy tôi có nhíu mày không?',
          // 用途：卢西抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Tốt quá, tối nay tôi ngủ ngon giấc được rồi.',
          // 用途：卢西抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Mời. Tôi cười thế này, biết đâu là điềm tốt hoặc không.',
          // 用途：卢西抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Thất lễ, lượt tôi rút rồi. Hãy giấu kỹ nhé.',
          // 用途：卢西抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài tôi hết rồi. Chỉ là may mắn thôi, đừng nghĩ nhiều.',
          // 用途：卢西抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Chỉ còn hai ta. Mời, tôi bắt đầu đếm bạn chớp mắt rồi.',
          // 用途：卢西抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở chỗ tôi. Xem ra hôm nay có người diễn giỏi hơn.',
        },
      },
      house: {
        female: {
          // 用途：琪珂抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Giấu đồ là nghề của mình! Đoán xem bài Ma ở chỗ ai?',
          // 用途：琪珂抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Nè, ghép xong đôi! Như dép trái tìm thấy dép phải vậy!',
          // 用途：琪珂抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Á! ...Lừa đấy, đoán xem mình có đang giả vờ không?',
          // 用途：琪珂抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Hì hì, tự dưng mình thấy vui hẳn, đoán xem vì sao?',
          // 用途：琪珂抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Rút đi rút đi! Có một lá biết cắn, mình không nói đâu!',
          // 用途：琪珂抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Hì hì, lượt mình rút! Đừng hòng lừa mình!',
          // 用途：琪珂抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Mình chuồn đây! Hết sạch bài, muốn bắt mình trễ rồi!',
          // 用途：琪珂抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn mình với bạn, giờ ai hù ai còn chưa chắc đâu nhé!',
          // 用途：琪珂抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở chỗ mình à? Chắc nó bắt chước mình trốn kỹ quá!',
        },
        male: {
          // 用途：诺恩抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Rút Bài Ma. Nói trước, mặt tôi bình thường vốn thế này.',
          // 用途：诺恩抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Tôi ghép một đôi. Cuối cùng cũng có hai thứ hợp nhau.',
          // 用途：诺恩抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: '...Thôi được. Tôi biết ngay hôm nay sẽ chẳng êm.',
          // 用途：诺恩抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Tôi bỗng thấy ánh sáng căn phòng này cũng ổn đấy.',
          // 用途：诺恩抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bạn rút đi. Đừng soi cà vạt tôi, nó chẳng biết gì đâu.',
          // 用途：诺恩抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Lượt tôi rút. Muốn xáo thì xáo nhanh lên.',
          // 用途：诺恩抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Bài tôi hết rồi. Tôi sang bên ngồi, đừng gọi tôi nhé.',
          // 用途：诺恩抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Còn hai ta. Không khí giống hệt đi nghiệm thu nửa đêm.',
          // 用途：诺恩抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma ở tay tôi. Được, tiền thuê phòng tính từ hôm nay.',
        },
      },
      robot: {
        female: {
          // 用途：穗序抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Robot Tuệ Tự vào vị trí. Quy trình Rút Bài Ma đã bật.',
          // 用途：穗序抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Khớp hoa văn thành công. Hai lá đã loại khỏi hàng đợi.',
          // 用途：穗序抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Cảnh báo: phát hiện nhiễu lạ. Vui lòng bỏ qua thông báo.',
          // 用途：穗序抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Nhiệt độ lõi trở lại bình thường. Tải vận hành đã giảm.',
          // 用途：穗序抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Bài trên tay đã xòe sẵn. Vui lòng rút một lá bất kỳ.',
          // 用途：穗序抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Tuệ Tự sắp rút. Xếp xong vui lòng xác nhận.',
          // 用途：穗序抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Số bài về không. Trạng thái nhiệm vụ Tuệ Tự: hoàn tất.',
          // 用途：穗序抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Số vị trí còn lại là hai. Đã nạp chương trình đối đầu.',
          // 用途：穗序抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Bài Ma lưu lại trên máy. Mô-đun cảm xúc ghi... tiếc nuối.',
        },
        male: {
          // 用途：衡尺抽鬼牌开局问候气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          greet: 'Robot Cân Thước trực tuyến. Đã phân loại bài, chờ rút.',
          // 用途：衡尺抽鬼牌配成一对打出气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          pair: 'Hai lá bài cùng quy cách. Thực hiện ghép đôi đánh ra.',
          // 用途：衡尺抽鬼牌抽到鬼牌时懊恼气泡，假装抽到时共用，不得说明抽到了什么或来自谁（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          drawGhost: 'Cánh tay dừng 0,3 giây. Lý do: không công bố.',
          // 用途：衡尺抽鬼牌鬼牌被抽走后松一口气的气泡，不得点名是谁抽走的（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          ghostTaken: 'Tải bất thường đã giải trừ. Các khớp vận hành trơn tru.',
          // 用途：衡尺抽鬼牌请人来抽自己的牌气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          offer: 'Đã nới lực kẹp. Cho phép rút một lá bài trên tay.',
          // 用途：衡尺抽鬼牌轮到自己抽玩家手牌时的示意气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          askDraw: 'Vào lượt rút của máy. Vui lòng xếp và báo.',
          // 用途：衡尺抽鬼牌手牌打完脱手气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          out: 'Xuất kho toàn bộ bài hoàn tất. Cân Thước dừng máy chờ.',
          // 用途：衡尺抽鬼牌只剩最后两人对决气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          finalDuel: 'Số đối thủ giảm còn một. Tập trung phân bổ tài nguyên.',
          // 用途：衡尺抽鬼牌终局留下鬼牌成为末位气泡（手机端角色气泡，13px 字）｜上限：全角 24／半角 44
          last: 'Phán định hạng chót: Cân Thước. Bài Ma đã ghi vào tài sản.',
        },
      },
    },
  },
};
