// 玩法引导（src/view/play-guide-text.ts）的全部文字：询问按钮、「不再提示」确认窗、课名、
// 各课询问句与引导句、地图段与页面段亮圈旁的小气泡台词。式样见 docs/tasks/2026-12-17-guided-play.md §9、§15.3。
// 讲解者为课的引导岗位的当班角色：游戏时钟 06:00–22:00 为该岗位当前外观的管理员（female／male 两版），
// 22:00–06:00 为夜班代工机器人，机器人只有 robot 一套，男女外观共用。
// talk：询问句、引导句显示在讲解者头顶气泡：320 逻辑像素竖屏下气泡文字区 268px，15px 字，每行全角 17／半角 32，最多 4 行；
// 每句上限全角 24。「」括起的词显示为红色强调。
// tips：小气泡显示在亮圈旁：14px 字，最大宽 240 逻辑像素（含左侧头像），最多 2 行；固定部分上限全角 12，
// 代入名称后不超过 2 行（每行容纳字数取决于头像宽与内边距，由 src/view/onboarding-overlay.ts 实现，待确认）。
// 占位符：{action} 安排按钮文字、{item} 品项名、{buy} 购买按钮文字、{building} 建筑名（沿用导航页名）、
// {place} 胶囊加速类别名（沿用 production.capsuleCategory）、{lesson} 课名（lessonNames）。
export default {
  ask: {
    // 用途：询问气泡台词下方左键，同意教学（两键并排，高 44、间距 8，每键宽 =（气泡宽 − 28）÷ 2；320 竖屏下每键约 130px，文字区约 122px，15px 字 compactLabel，单行，超宽等比缩小）｜上限：全角 8／半角 14（按 122 ÷ 15、122 ÷ 8.25 推算，未验证）
    teach: 'Chỉ tôi nhé',
    // 用途：询问气泡台词下方右键，拒绝教学并打开「不再提示」确认窗（尺寸同左键）｜上限：全角 8／半角 14（推算依据同左键，未验证）
    skip: 'Không cần',
  },
  decline: {
    // 用途：「不再提示」居中确认窗标题（src/view/center-confirm.ts，卡宽 288px，标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Đừng hỏi lại',
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，单段全角 32 以内
    body: 'Tắt hẳn hướng dẫn 「{lesson}」?',
    // 左键「取消」沿用 common.cancel，不在本分类重复收录
    // 用途：「不再提示」确认窗右键，写入不再提示（按钮宽 122px，文字区 106px，16px 字，最多 2 行）｜上限：全角 6／半角 12
    confirm: 'Đừng hỏi lại',
  },
  // 课名，键为课 ID；代入确认窗正文 {lesson}
  lessonNames: {
    // 用途：课 field 课名｜上限：全角 6／半角 12
    field: 'Trồng trọt',
    // 用途：课 processing 课名｜上限：全角 6／半角 12
    processing: 'Xưởng sơ chế',
    // 用途：课 research 课名｜上限：全角 6／半角 12
    research: 'Nghiên cứu',
    // 用途：课 refining 课名｜上限：全角 6／半角 12
    refining: 'Xưởng chế tạo',
    // 用途：课 orders 课名｜上限：全角 6／半角 12
    orders: 'Đơn hàng',
    // 用途：课 upgrade 课名｜上限：全角 6／半角 12
    upgrade: 'Nâng cấp',
    // 用途：课 livestock 课名｜上限：全角 6／半角 12
    livestock: 'Chăn nuôi',
    // 用途：课 fish 课名｜上限：全角 6／半角 12
    fish: 'Nuôi cá',
    // 用途：课 mine 课名｜上限：全角 6／半角 12
    mine: 'Khai khoáng',
    // 用途：课 capsule 课名｜上限：全角 6／半角 12
    capsule: 'Viên nang thời không',
    // 用途：课 expedition 课名｜上限：全角 6／半角 12
    expedition: 'Viễn hành',
    // 用途：课 merchantTrade 课名｜上限：全角 6／半角 12
    merchantTrade: 'Giao dịch',
    // 用途：课 market 课名｜上限：全角 6／半角 12
    market: 'Giá thị trường',
    // 用途：课 tech 课名｜上限：全角 6／半角 12
    tech: 'Cải tiến',
    // 用途：课 sellFarm 课名｜上限：全角 6／半角 12
    sellFarm: 'Bán trang trại',
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Nhìn kìa, ruộng còn trống đấy, mình cùng bạn gieo vụ đầu nhé?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Ta ra ruộng nào, cứ từ từ thôi, có mình ở đây mà.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: 'Ruộng tốt bỏ không phí lắm đấy, để tôi chỉ cách gieo cho nhé?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Đi thôi, theo tôi ra ruộng ngó thử nào.' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ruộng trống. Tải hướng dẫn gieo hạt?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Ruộng. Theo chỉ dẫn.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: 'Xưởng sơ chế trống mà đủ đồ rồi, để tôi bày cách làm gọn nhé?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: 'Đừng chần chừ nữa, đi sang Xưởng sơ chế với tôi!' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'Nguyên liệu đủ cả rồi đấy, mình cùng mở ô sơ chế nhé?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'Qua Xưởng sơ chế nào, đừng vội, ta làm từng bước nha.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ô sơ chế trống, đủ vật liệu. Tải hướng dẫn?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Xưởng sơ chế. Theo chỉ dẫn.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'Oa, đủ 100 điểm NC rồi kìa! Đi nghiên cứu thử một lần với mình nhé?',
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: 'Mau sang chỗ Nghiên cứu nha, tụi mình rút thử xem ra gì!' },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Ừm, đủ điểm NC thường cho một lượt rồi, để tôi giảng qua nhé?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: 'Sang chỗ Nghiên cứu nào, tôi sẽ giải thích cặn kẽ cho.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ 100 điểm NC thường. Tải hướng dẫn?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Nghiên cứu. Theo chỉ dẫn.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Đủ nguyên liệu làm hàng rồi đấy, muốn vào xưởng học cách chế tạo không?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Sang Xưởng chế tạo nhé, vào trong nhớ lau tay sạch trước nha.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'Đồ đạc đủ cả rồi, sao nào, muốn học chút nghề xưởng chính hiệu không?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'Qua Xưởng chế tạo đi, nay tôi truyền cho vài đường chuẩn nghề.' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ô chế tạo trống, đủ vật liệu. Xem chỉ dẫn?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Xưởng chế tạo. Theo chỉ dẫn.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: 'Này, có đơn mới kìa! Chưa biết nhận thì để tôi miễn cưỡng chỉ cho nhé?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: 'Hứ, theo sát vào nha, Đơn hàng ở ngay bên này đấy.' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Bên Đơn hàng vừa có đơn mới đấy, bạn có cần tôi dẫn đi nhận thử không?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'Không cần vội đâu, cứ theo tôi sang bên Đơn hàng nhé.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có đơn mới. Tải hướng dẫn nhận đơn?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Đến Đơn hàng. Theo chỉ dẫn.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: 'Này, đơn đó đủ hàng hết rồi đấy, còn chưa để tôi dẫn đi giao à?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: 'Đi mau đi nào, Đơn hàng ở ngay bên này chứ đâu.' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Có một đơn gom đủ hàng rồi đấy, để tôi đi cùng bạn sang giao nhé?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Ta qua Đơn hàng nào, cứ thong thả giao từng món thôi.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có đơn đủ hàng. Tải hướng dẫn giao đơn?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Đến Đơn hàng. Theo chỉ dẫn.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'Vàng gom đủ rồi đấy, tụi mình tiện tay nâng cấp ruộng luôn nhé?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'Ra ruộng nào, ta bắt đầu nâng từ thửa này trước nha.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'Dư dả rồi thì nâng ruộng đi chứ, lại đây tôi chỉ cho cách làm nhé?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Theo tôi ra ruộng nào, khoản này tiêu đáng tiền lắm đấy.' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ vàng. Tải hướng dẫn nâng cấp ruộng?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Ruộng. Theo chỉ dẫn.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: 'Oa, nuôi được mấy bé rồi kìa! Cho mình dẫn bạn nuôi lứa đầu nha?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: 'Hihi, mau sang bên Chăn nuôi với mình nào!' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: 'Giờ bắt đầu chăn nuôi được rồi đấy, để tôi tiện tay bày cho lứa đầu nhé?',
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'Đâu có vội, cứ thong thả theo tôi qua Chăn nuôi thôi.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ điều kiện chăn nuôi. Tải hướng dẫn?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Chăn nuôi. Theo chỉ dẫn.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: 'Này, nuôi cá được rồi đấy! Ao đầu tiên để tôi dẫn bạn mở hàng nhé?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: 'Đi thôi, bám sát tôi phi thẳng ra ao cá nào!' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: 'Ồ, cá con nóng lòng xuống nước lắm rồi kìa, để tôi bày cách nuôi nhé?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'Đi thôi nào, ra bờ ao rồi anh em mình nói tiếp haha.' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ điều kiện nuôi cá. Tải hướng dẫn?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Ao cá. Theo chỉ dẫn.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '…Ừm, giờ khai mỏ được rồi đấy, bạn có muốn tôi đi cùng xem thử không?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: '…Qua bên mỏ nhé, tôi dẫn đường cho bạn.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: 'Đủ điều kiện mở mỏ rồi, để tôi đi cùng bạn làm chắc tay lượt đầu nhé?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Theo tôi qua mỏ nào, cứ đi từng bước cho vững.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ điều kiện khai mỏ. Tải hướng dẫn?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Mỏ. Theo chỉ dẫn.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: 'Viên nang thời không gom được dùng tua nhanh hay lắm, thử với mình nhé?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Đi nào, tụi mình ghé qua {place} ngó thử trước nha.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Viên nang thời không đủ dùng rồi đấy, bạn có cần tôi hướng dẫn qua không?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Ta qua {place} trước nhé, cứ làm từng bước là quen ngay.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ 100 viên nang thời không. Học tăng tốc?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: 'Đến {place}. Theo chỉ dẫn.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: 'Này, hàng trong Kho đủ đi Chợ ngoại ô rồi đấy, để tôi bày cách lên xe nhé?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: 'Qua quầy tôi đi, xếp gọn lên xe là lên đường luôn!' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: 'Chà, hàng để không đâu tự đẻ ra vàng đâu, học chạy chuyến viễn hành nhé?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Đừng vội, cứ qua chỗ tôi xếp hàng lên xe nào.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ hàng đi Chợ ngoại ô. Tải hướng dẫn?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Đến Thương nhân lưu động. Theo chỉ dẫn.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: 'Haha, đoàn buôn chở đầy ắp về rồi kìa! Đi nhận tiền hàng với tôi nhé?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: 'Mau qua chỗ tôi lĩnh vàng nào!' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: 'Chà, đoàn buôn về bình an rồi đấy, để tôi tiện tay dẫn đi nhận tiền nhé?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Đi nào, qua quầy tôi ngồi đếm tiền thôi.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đoàn buôn đã về. Tải hướng dẫn nhận tiền?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Đến Thương nhân lưu động. Theo chỉ dẫn.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: 'Này, trong Kho có đúng món tôi đang thu mua đấy, học cách bán cho tôi nhé?',
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: 'Lại đây nào, đảm bảo giá cả sòng phẳng lắm!' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Kho bạn đang có đúng thứ tôi cần mua đấy, thử giao dịch một chuyến nhé?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'Qua chỗ tôi ngồi chơi, ta thong thả bàn giá nha.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Kho có hàng cần mua. Tải hướng dẫn bán?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Thương nhân lưu động. Theo chỉ dẫn.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: 'Chà, nay mấy món tăng giá rồi kìa, tranh thủ giá hời để tôi chỉ cách bán nhé?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'Qua Kho đi, tôi chỉ ngay mấy món đang được giá cho.' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'À… hôm nay có mấy món tăng giá đấy, bạn có muốn tôi hướng dẫn bán không?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Ừm, phiền bạn qua Kho bên này với tôi nhé.' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có hàng tăng giá. Tải hướng dẫn xem giá?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Kho. Theo chỉ dẫn.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'Oa, có điểm NC cao cấp rồi kìa! Đi thử cải tiến cùng mình nhé?',
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: 'Mau qua chỗ Nghiên cứu nha, mình háo hức xem hiệu quả quá đi!' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Khà, điểm NC cao cấp đủ nâng một mục cải tiến rồi, để tôi giảng qua nhé?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: 'Sang chỗ Nghiên cứu nào, tôi sẽ chỉ cặn kẽ từng bước cho.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ điểm NC cao cấp. Tải hướng dẫn cải tiến?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Nghiên cứu. Theo chỉ dẫn.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: 'Giờ bán trang trại đã đổi được điểm NC cao cấp rồi đấy, mình đi xem cùng bạn nhé?',
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: 'Bạn cứ thong thả theo tôi sang chỗ Quản lý trang trại nhé.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: 'Này, bán lượt này là có điểm NC cao cấp rồi đấy, sang ngó thử cùng tôi không?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: 'Nào nào, sang Quản lý trang trại ta bàn tính kỹ xem sao!' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Bán trang trại được điểm NC cao cấp. Xem thêm?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Quản lý trang trại. Theo chỉ dẫn.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào trước nha.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở thửa đất này xem nhé.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 ở đây nha.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về lại 「Tất cả」 trước nhé.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Ta gieo 「{item}」 trước nha.',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Không sao, bấm 「Đổi」 nha.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 ở đây nhé.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nha.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: 'Chỗ này xinh đấy, 「Đặt」 nha.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 ở đây nha.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Ừm, 「Xác nhận nâng cấp」 nhé.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Gieo xong rồi đấy! Sau {time} là thu 「{item}」, tự vào Kho luôn nha.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: 'Xếp 「{item}」 ổn thỏa rồi, nguyên liệu về là tự chạy ngay nhé.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: 'Ruộng mới gọn ghẽ quá nha! Giờ ta bắt đầu gieo hạt thôi.',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Nâng xong rồi đấy! Từ giờ mỗi vụ thửa này sẽ thu nhiều hơn nha.',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào đi nào.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở thửa này ngó thử đi.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 đi nào.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về lại 「Tất cả」 trước nhé.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Cứ trồng 「{item}」 đi nào.',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Không sao, bấm 「Đổi」 đi.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 đi nào.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Ngay đây, 「Đặt」 đi nào!',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 đi nào.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Ổn đấy, 「Xác nhận nâng cấp」!',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Trồng gọn tay đấy! Sau {time} thu 「{item}」, tự vào Kho hết nhé.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Xếp xong rồi đấy, đủ nguyên liệu là nó tự chạy ngay thôi.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: 'Đất mới tậu xong rồi, đừng bỏ không phí lắm, gieo hạt ngay đi!',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Khoản này tiêu đáng tiền đấy! Mai này vụ nào cũng thu đậm hơn.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, nhanh tay nào!',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: 'Mau mở ô này ra nào!',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Mau bấm 「{action}」 đi!',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」, nhanh lên!',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn ngay 「{item}」 nào!',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bấm 「Đổi」, đừng chần chừ!',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Mau bấm 「{buy}」 nào!',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé!',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: 'Chuẩn luôn, 「Đặt」 đi!',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Mau bấm 「Nâng cấp」 nhé!',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Xác nhận nâng cấp」, xong!',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Gọn gàng lắm! 「{item}」 ra lò sau {time}, đủ đồ là chạy tiếp ngay!',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Xếp xong rồi! Nguyên liệu vừa tới là khởi động liền tay!',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: 'Ô mới dựng xong rồi đấy! Đừng để không, xếp việc ngay nào!',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Nâng xong rồi, nhanh tay ghê! Từ giờ mỗi mẻ ra thêm khối hàng!',
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào xem nhé.',
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: 'Ta mở ô này trước nha.',
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tiếp theo bấm 「{action}」 nhé.',
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 xem trước nha.',
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn 「{item}」 là ổn rồi.',
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bấm 「Đổi」 là xong nhé.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Nào, bấm 「{buy}」 nhé.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Kế đến bấm 「Chọn chỗ」 nha.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Ổn rồi, bấm 「Đặt」 nhé.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 ở đây nha.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Cuối cùng 「Xác nhận nâng cấp」.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Làm tốt lắm đấy! 「{item}」 xong sau {time}, đủ đồ sẽ tự chạy tiếp.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chốt công thức rồi nhé, đủ nguyên liệu là máy tự chạy thôi.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Ô mới lắp êm rồi đấy, tiếp theo ta chọn công thức cho nó nha.',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Nâng xong rồi, khá lắm nhé! Sau này mỗi mẻ đều làm nhiều hơn.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào đây nhé.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ô này ra trước nha.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 ở đây nhé.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về lại 「Tất cả」 trước nhé.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn 「{item}」 đi nhé.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bấm 「Đổi」 là được rồi.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 đi nhé.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nha.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Sạch sẽ rồi, 「Đặt」 đi nhé.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 ở đây nhé.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Xác nhận nâng cấp」 là xong.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Cũng khá lắm đấy! 「{item}」 xong sau {time}, đủ liệu sẽ chạy tiếp nhé.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chốt công thức rồi đấy, đủ nguyên liệu là nó tự chạy ngay nhé.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Ô mới lau bóng loáng rồi, khá đấy! Mau chọn một công thức nha.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Nâng xong gọn ghẽ hẳn! Sau này mỗi mẻ ra được nhiều hàng hơn đấy.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào đây nào.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ra, nhìn cho kỹ vào.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Nào, bấm 「{action}」 đi.',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 xem cho đủ.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Cứ làm 「{item}」 đi nào.',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bấm 「Đổi」, dứt khoát lên!',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 đi nào.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 đi.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'Chỗ này đẹp, 「Đặt」 luôn!',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 đi nào.',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Xác nhận nâng cấp」, khá đấy!',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Thế mới được chứ! 「{item}」 ra sau {time}, đủ đồ là chạy mãi haha.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Định xong công thức rồi, đủ đồ một cái là bắt tay vào làm ngay.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: 'Ô mới dựng xong rồi đấy! Tay nghề giỏi phải có chỗ trổ tài, xếp việc đi!',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Haha, nâng chuẩn đấy! Ô có chắc thì hàng làm ra mới đẹp được.',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Mau bấm {building} đi nha!',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: 'Mau mở ra xem nào!',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Mau bấm 「{action}」 nha!',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về lại 「Tất cả」 đã nào!',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn ngay 「{item}」 nha!',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bấm 「Đổi」 là xong liền!',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Mau bấm 「{buy}」 nha!',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé!',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: 'Chỗ này luôn, 「Đặt」 nào!',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Mau bấm 「Nâng cấp」 nha!',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Xác nhận nâng cấp」, yeah!',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Oa, xếp xong hết rồi! Sau {time} là có 「{item}」 thu hoạch đấy nha!',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Hihi, xếp xong rồi! Đủ đồ là tụi mình bắt đầu ngay nha!',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: 'Oa, chuồng mới dựng xong rồi kìa! Mau đón các bé vào ở đi nha!',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Hoan hô, nâng cấp rồi! Các bé ở rộng rãi lại cho nhiều sản phẩm hơn nữa!',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Cứ bấm {building} là được.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ra ngó thử xem sao.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Cứ bấm 「{action}」 nhé.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 là thấy ngay.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Cứ nuôi 「{item}」 đi nhé.',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bấm 「Đổi」 là xong thôi.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Cứ bấm 「{buy}」 là được.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'Ổn áp đấy, 「Đặt」 thôi.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 đi nhé.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Xác nhận nâng cấp」, thong thả.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Được rồi đấy! 「{item}」 cho thu sau {time}, cứ thong thả chờ thôi.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Xếp xong rồi đấy, đủ đồ là tự chạy thôi, chẳng việc gì vội.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Chuồng mới rộng rãi quá đấy, chọn giống vật nuôi thả vào nhé.',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Nâng xong thoải mái hẳn! Chuồng rộng thì chúng cũng cho nhiều hơn đấy.',
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, tới luôn nào!',
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: 'Mau mở ao này ra đi!',
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」, tới luôn!',
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về ngay 「Tất cả」 đi nào!',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn ngay 「{item}」 luôn!',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bấm 「Đổi」, xông lên nào!',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Mau bấm 「{buy}」 đi nào!',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 đi!',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: 'Đắc địa đấy, 「Đặt」 luôn!',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Mau bấm 「Nâng cấp」 đi!',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Xác nhận nâng cấp」, quá đỉnh!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Này, thả xong rồi! 「{item}」 vớt sau {time}, thi xem ai nuôi nhanh hơn nào!',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Xếp xong rồi! Đủ đồ là chạy liền tay, quyết không chịu thua ai!',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: 'Ao mới đào xong rồi đấy! Mau thả cá giống vào, đừng để ao trống nha!',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Haha, nâng xong rồi! Sản lượng ao này đảm bảo chẳng ai bì nổi đâu!',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, lên thuyền nào!',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ra xem con nước nào.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Nào, bấm 「{action}」 nhé.',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về lại 「Tất cả」 trước nhé.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Cứ nuôi 「{item}」 đi nào.',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bấm 「Đổi」, đâu có sao haha.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Nào, bấm 「{buy}」 đi.',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Bấm 「Chọn chỗ」 xem sao.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'Phong thủy tốt, 「Đặt」 thôi.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 đi nào.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Xác nhận nâng cấp」, quá ổn!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ồ, cá xuống nước rồi kìa! 「{item}」 kéo lưới sau {time}, đừng thèm trước đấy haha.',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Xếp xong rồi! Đủ đồ tự chạy ngay, bạn cứ nghỉ uống ngụm trà đi.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: 'Ao mới làm xong rồi, chỉ còn thiếu cư dân thôi, thả ít cá giống nào!',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Nâng xong rồi đấy! Ao oách thế này, lũ cá bên trong cũng hãnh diện lây!',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '…Bấm {building} vào nhé.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: '…Mở chỗ này ra nhé.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 là được đấy.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về lại 「Tất cả」 trước nhé.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '…Chọn 「{item}」 nhé.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Ừm, bấm 「Đổi」 là ổn rồi.',
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 đi nhé.',
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé.',
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: '…Bấm 「Đặt」 ở đây nhé.',
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: '…Bấm 「Nâng cấp」 nhé.',
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Ừm, 「Xác nhận nâng cấp」 nhé.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '…Ừm, đã bắt đầu khai thác rồi đấy. Sau {time} là ra 「{item}」 nhé.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: '…Ừm, xếp xong rồi. Đợi đủ đồ là mỏ sẽ tự chạy thôi.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: '…Mỏ mới dựng xong rồi đấy, giờ ta sắp xếp khai thác nhé.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: '…Nâng xong rồi, tốt quá, sau này sẽ đào được nhiều quặng hơn đấy.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào trong nhé.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ra kiểm tra trước nhé.',
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 ở đây nhé.',
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Chuyển sang 「Tất cả」 trước nhé.',
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Cứ chọn 「{item}」 nhé.',
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Xem kỹ rồi bấm 「Đổi」 nhé.',
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 đi nhé.',
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé.',
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: 'Chắc chắn rồi, bấm 「Đặt」 nhé.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 đi nhé.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Ổn rồi, 「Xác nhận nâng cấp」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ổn rồi, chạy êm đấy. 「{item}」 ra sau {time} và tự nhập Kho nhé.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Xếp gọn rồi, đủ điều kiện là mỏ tự chạy ngay, bạn yên tâm nhé.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Mỏ mới dựng chắc rồi đấy! Đèn với ray tôi kiểm hết rồi, xếp khai thác đi.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ừ, nâng chắc tay lắm! Từ giờ mỗi mẻ quặng đào ra sẽ tăng thêm một khúc đấy.',
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Mau bấm {building} đi nào!',
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Mau mở đơn này ra đi!',
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Đủ rồi, 「Giao ngay」 đi!',
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Đủ hàng rồi, 「Giao hàng」 mau!',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: '「Nhận đơn」 đi, đừng ngẩn ra!',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Nhận rồi đấy! Gom đủ hàng nhớ mang giao ngay, đừng bắt tôi chờ dài cổ nha!',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: 'Giao xong rồi đấy! Hứ, lần này gọn ghê, cầm chắc tiền thưởng đi nhé.',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} là được nhé.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Ta mở đơn này trước nha.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Đủ hàng rồi, 「Giao ngay」 nhé.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Đủ rồi, bấm 「Giao hàng」 nhé.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: '「Nhận đơn」 trước, đừng vội nha.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Nhận gọn rồi, bạn yên tâm nhé! Đủ hàng hẵng sang giao, tôi giữ đơn cho.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: 'Giao trọn vẹn rồi, giữ đúng hẹn thật nhẹ lòng! Tiền thưởng đã về đủ nhé.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào xem nha.',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Bấm 「Tăng tốc」 bên dưới nha.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Bấm 「Tăng tốc」 là tua ngay.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Xong xuôi rồi, nhanh tay ghê! Tiến độ nhảy vọt lên một khúc luôn đấy.',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Ta bấm {building} trước nhé.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Bấm 「Tăng tốc」 ở thanh dưới nhé.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Ừm, bấm 「Tăng tốc」 là xong.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Thao tác gọn lắm đấy! Tiến độ dây chuyền đã đẩy lên một đoạn rõ rệt rồi.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} tìm tôi nha!',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Mở 「Viễn hành」 ngó thử đi!',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: 'Chọn ngay 「Chợ ngoại ô」 đi!',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Xếp tự động」, nhàn tênh!',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: 'Xếp xong rồi, 「Khởi hành」 nào!',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Xác nhận là ta lên đường luôn!',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: 'Mau bấm 「Nhận thưởng」 đi!',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Sang mục 「Bán」 bên này nha!',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: 'Kéo thử chọn số lượng đi!',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Bấm 「Chọn số lượng」 xem nào!',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '「Xác nhận bán」, sướng tay!',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Lên đường rồi! Sau {time} về đúng hẹn, tiền hàng đảm bảo không thiếu một xu!',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: 'Haha, tiền hàng về túi rồi! Chạy một chuyến là sảng khoái thế đấy!',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: 'Chốt đơn luôn! Giá sòng phẳng hết chỗ chê, lần sau có hàng lại ghé tôi nha!',
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, tôi chờ ở đây.',
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Mở qua 「Viễn hành」 trước nhé.',
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: 'Chạy 「Chợ ngoại ô」 trước đi.',
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Xếp tự động」, để tôi lo.',
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: 'Đủ cả rồi, 「Khởi hành」 thôi.',
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Xác nhận là xe lăn bánh ngay.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: '「Nhận thưởng」 đi đếm tiền nào!',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Lật sang bên 「Bán」 nhé.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Thong thả kéo chọn số lượng nhé.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Bấm 「Chọn số lượng」 xem sao.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '「Xác nhận bán」, chốt kèo!',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Ổn thỏa rồi, xe lăn bánh đây! Sau {time} về, đi đứng chẳng la cà đâu haha.',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: 'Tiền về tay rồi đấy! Bạn đếm kỹ đi, thiếu xu nào tôi đền gấp đôi haha.',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: 'Haha, chốt kèo ngon lành! Buôn bán với bạn dễ chịu thật, lần sau ghé nữa nhé.',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào đây nha.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: 'Liếc qua 「Giá thị trường」 nào.',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Rõ cả rồi thì đóng lại đi.',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Sang mục 「Tất cả」 bên này nha.',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: 'Đúng nó rồi, bấm 「Bán」 đi!',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Chọn thử xem bán mấy món nha.',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Xác nhận bán」, tách, vào sổ!',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Mở 「Chi tiết」 ngó thử trước đi.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Đặt 「Lượng giữ lại」 ở đây nha.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Khá lắm, bán chuẩn đét! Sổ tôi ghi xong rồi, vàng cũng về túi luôn đấy.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: 'Bấm chuẩn rồi! Điền số muốn chừa vào đây, phần ấy khỏi lo bị bán nhầm nhé.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Phiền bạn bấm {building} vào nhé.',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: 'Xem qua 「Giá thị trường」 trước nhé.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Xem xong thì đóng lại là được.',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Ừm, chuyển sang 「Tất cả」 nhé.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'Món này đấy, bấm 「Bán」 nhé.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'Chọn số lượng ở đây là được.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: 'Bấm 「Xác nhận bán」 là xong nha.',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: 'Phiền bạn mở 「Chi tiết」 trước nhé.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Bấm đây đặt 「Lượng giữ lại」 nhé.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Ừm, bán xong xuôi rồi đấy! Vàng đã về đủ cả rồi, bạn cứ yên tâm nha.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: 'Bấm đúng rồi! Điền số lượng vào đây, phần chừa lại sẽ không bị bán mất đâu.',
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Mau bấm {building} vào nha!',
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Mau sang 「Nghiên cứu」 đi!',
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Mau bấm 「Nghiên cứu 1 lần」 nha!',
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Chuyển sang 「Cải tiến」 nhé!',
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Tích 「Nâng được」 cho gọn nha!',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: 'Thử 「Thời gian trông nom」 trước nha!',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Xác nhận nâng cấp」, nhiệm vụ hoàn điểm!',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Oa, cải tiến có hiệu lực rồi! Không biết hiệu quả ra sao, mình mong quá đi!',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: 'Oa, có kết quả rồi kìa! Gom đủ điểm NC tụi mình lại rút tiếp nha!',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào xem nào.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Lật sang 「Nghiên cứu」 trước nhé.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Ừm, bấm 「Nghiên cứu 1 lần」 nhé.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Lật sang bên 「Cải tiến」 nhé.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Tích 「Nâng được」 lọc bớt đi.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: 'Ta xem 「Thời gian trông nom」 trước.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Xác nhận nâng cấp」, nhiệm vụ hoàn điểm.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Khà, cải tiến có hiệu lực rồi! Hiệu quả thế nào, sau này ta xem số liệu nhé.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'Ừm, tôi ghi kết quả lại rồi đấy. Gom đủ điểm ta lại nghiên cứu tiếp nhé.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Mời bạn bấm {building} vào nhé.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Bấm 「Bán trang trại」 xem thử nhé.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Mở ra rồi đấy, phần đổi được đều ở đây cả, bạn cứ suy nghĩ kỹ rồi quyết nhé.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, đi nào!',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Bấm 「Bán trang trại」 ngó thử đi!',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Nhìn kìa, giá cả bày đủ hết rồi đấy! Định bán thật thì nhớ bàn với tôi trước nha!',
      },
    },
    // 夜班机器人一套，全部岗位共用；merchant 与 warehouse 的 amount 同键同文
    robot: {
      // 用途：地图段目标建筑旁小气泡（夜班机器人），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
      building: 'Bấm {building}.',
      // 用途：生产页点开产线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      open: 'Mở dây chuyền.',
      // 用途：安排按钮一环（夜班机器人），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      assign: 'Bấm 「{action}」.',
      // 用途：目标品项一环（夜班机器人），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
      choice: 'Chọn 「{item}」.',
      // 用途：改动排产确认窗「改吧」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmPlan: 'Bấm 「Đổi」.',
      // 用途：购买产线按钮一环（夜班机器人），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      buy: 'Bấm 「{buy}」.',
      // 用途：「选择位置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pick: 'Bấm 「Chọn chỗ」.',
      // 用途：「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      place: 'Bấm 「Đặt」.',
      // 用途：产线「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      upgrade: 'Bấm 「Nâng cấp」.',
      // 用途：产线升级「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmUpgrade: '「Xác nhận nâng cấp」.',
      // 用途：目标订单卡（打开订单详情）一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openOrder: 'Mở đơn hàng.',
      // 用途：订单卡「立即交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliverNow: 'Bấm 「Giao ngay」.',
      // 用途：订单卡「交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliver: 'Bấm 「Giao hàng」.',
      // 用途：订单卡「接受」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accept: 'Bấm 「Nhận đơn」.',
      // 用途：生产页页脚「加速」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accelerate: 'Bấm 「Tăng tốc」.',
      // 用途：加速弹窗「加速」确认一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmAccelerate: 'Bấm 「Tăng tốc」.',
      // 用途：行脚商「远征」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabExpedition: 'Bấm 「Viễn hành」.',
      // 用途：「近郊集市」路线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      route: 'Chọn 「Chợ ngoại ô」.',
      // 用途：「一键装货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      autoLoad: 'Bấm 「Xếp tự động」.',
      // 用途：「出发」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      start: 'Bấm 「Khởi hành」.',
      // 用途：出发确认弹窗确认按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      startConfirm: 'Xác nhận khởi hành.',
      // 用途：「领取奖励」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      claim: 'Bấm 「Nhận thưởng」.',
      // 用途：行脚商「卖出」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabSell: 'Bấm 「Bán」.',
      // 用途：行脚商卖出与仓库出售的数量进度条一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      amount: 'Kéo chọn số lượng.',
      // 用途：行脚商求购品「选择数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      chooseAmount: 'Bấm 「Chọn số lượng」.',
      // 用途：「确认卖出」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSell: 'Bấm 「Xác nhận bán」.',
      // 用途：仓库「市场行情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      market: 'Mở 「Giá thị trường」.',
      // 用途：行情弹窗关闭按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      closeMarket: 'Đóng bảng giá.',
      // 用途：仓库「全部」筛选一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterAll: 'Bấm 「Tất cả」.',
      // 用途：目标物品「出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sell: 'Bấm 「Bán」.',
      // 用途：「确认出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSale: 'Bấm 「Xác nhận bán」.',
      // 用途：仓库物品「详情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      detail: 'Bấm 「Chi tiết」.',
      // 用途：物品详情「留存数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      reserve: 'Bấm 「Lượng giữ lại」.',
      // 用途：研究页「研究」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabResearch: 'Bấm 「Nghiên cứu」.',
      // 用途：研究页「研究一次」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      drawOne: 'Bấm 「Nghiên cứu 1 lần」.',
      // 用途：研究页「经营改良」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabTech: 'Bấm 「Cải tiến」.',
      // 用途：研究树工具栏「可升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterReady: 'Tích 「Nâng được」.',
      // 用途：「代管时长」节点一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      node: '「Thời gian trông nom」.',
      // 用途：经营改良确认窗「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmTech: '「Xác nhận nâng cấp」. Nhiệm vụ hoàn điểm.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: 'Mở 「Bán trang trại」.',
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: 'Đã bắt đầu. 「{item}」 xong sau {time}, tự nhập kho.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'Đã xếp lịch. Đủ vật liệu sẽ tự chạy.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Dây chuyền đã xong. Bước tiếp: sản xuất.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Nâng cấp xong. Sản lượng đã tăng.',
      // 用途：订单「接受」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccept: 'Đã nhận đơn. Đủ hàng thì giao.',
      // 用途：订单「立即交付」或「交付」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDeliver: 'Giao xong. Đã nhận tiền thưởng.',
      // 用途：胶囊加速弹窗「加速」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccelerate: 'Tăng tốc xong. Dây chuyền đã tua nhanh.',
      // 用途：远征出发确认成功后的收尾句（夜班机器人），{time} 商队剩余时间｜上限：固定部分全角 22，最多 4 行
      doneStart: 'Đoàn buôn đã đi. Dự kiến về sau {time}.',
      // 用途：远征「领取奖励」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneClaim: 'Đã nhận tiền hàng.',
      // 用途：行脚商「确认卖出」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSell: 'Giao dịch xong.',
      // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSale: 'Bán xong. Đã cộng vàng.',
      // 用途：点开「留存数量」后在留存面板上方说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneReserve: 'Nhập lượng giữ lại.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'Cải tiến có hiệu lực.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Đã ghi kết quả nghiên cứu.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Đã hiện giá. Xác nhận rồi quyết định.',
    },
  },
};
