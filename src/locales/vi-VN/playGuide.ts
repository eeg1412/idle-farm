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
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，最多 4 行
    body: 'Hướng dẫn 「{lesson}」 sẽ không xuất hiện nữa. Bạn có chắc không?',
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
    // 用途：课 commerce 课名｜上限：全角 6／半角 12
    commerce: 'Thương mại',
    // 用途：课 house 课名｜上限：全角 6／半角 12
    house: 'Nhà ở',
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Ruộng trống kìa, tôi cùng bạn gieo vụ đầu nhé?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Ta ra ruộng, tôi cùng bạn chọn giống.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: 'Đất tốt bỏ phí quá! Tôi chỉ bạn gieo nhé?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Ta ra ruộng xem trồng gì thì hợp.' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ruộng trống. Tải hướng dẫn gieo hạt?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Ruộng. Theo chỉ dẫn.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: 'Đủ nguyên liệu, ô trống! Tôi chỉ bạn làm nhé?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: 'Theo tôi sang Xưởng sơ chế, ta làm ngay!' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'Đủ nguyên liệu rồi, cùng làm một mẻ nhé?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'Ta qua Xưởng sơ chế, tôi chỉ từng bước.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ô sơ chế trống, đủ vật liệu. Tải hướng dẫn?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Xưởng sơ chế. Theo chỉ dẫn.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'Đủ 100 điểm NC thường! Cùng thử một lần nhé?',
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: 'Qua 「Nghiên cứu」 xem học được gì nào!' },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Đủ điểm NC thường rồi. Bạn muốn biết cách rút?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: 'Ta vào 「Nghiên cứu」 cùng xem kết quả nhé.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ 100 điểm NC thường. Tải hướng dẫn?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Nghiên cứu. Theo chỉ dẫn.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Đủ nguyên liệu! Bạn muốn học làm hàng không?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Theo tôi tới Xưởng chế tạo. Nhớ lau sạch tay.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'Đủ nguyên liệu rồi, học tôi một chiêu chứ?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'Ta qua Xưởng chế tạo, tôi chỉ cách chọn món.' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ô chế tạo trống, đủ vật liệu. Xem chỉ dẫn?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Xưởng chế tạo. Theo chỉ dẫn.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: 'Này, đơn mới! Cần tôi chỉ cách nhận không?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: 'Theo sát tôi, Đơn hàng bên này!' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Khách vừa gửi đơn. Tôi cùng bạn nhận nhé?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'Ta qua Đơn hàng, thong thả xem khách cần gì.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có đơn mới. Tải hướng dẫn nhận đơn?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Đến Đơn hàng. Theo chỉ dẫn.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: 'Đủ hàng, tôi đếm hai lần rồi! Học giao đơn nhé?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: 'Mau qua Đơn hàng, đừng để khách đợi!' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Hàng đủ rồi, ta cùng đi giao nhé?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Tới Đơn hàng nhé, ta soát lại trước khi giao.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có đơn đủ hàng. Tải hướng dẫn giao đơn?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Đến Đơn hàng. Theo chỉ dẫn.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'Đủ vàng rồi, ta nâng một thửa lên một cấp nhé?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'Ra Ruộng, tôi chỉ bạn thửa nào nâng được.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'Nâng ruộng thu thêm, tôi chỉ bạn nhé?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Ta ra Ruộng xem nâng có đáng tiền không.' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ vàng. Tải hướng dẫn nâng cấp ruộng?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Ruộng. Theo chỉ dẫn.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: 'Nuôi được rồi! Mình giúp bạn chọn lứa đầu nha?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: 'Qua Chăn nuôi nào! Ta làm nhà cho mấy bé!' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: 'Nuôi được rồi, ta chọn một giống thử nhé?',
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'Bạn theo tôi qua Chăn nuôi, ta cứ từ từ chọn.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ điều kiện chăn nuôi. Tải hướng dẫn?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Chăn nuôi. Theo chỉ dẫn.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: 'Nuôi cá được rồi! Tôi dẫn bạn thả cá nhé?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: 'Đi thôi, bám sát tôi phi thẳng ra ao cá nào!' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: 'Ồ, bạn muốn làm chủ ao cá thử không?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'Ta ra Ao cá, tôi mách bạn vài mẹo!' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ điều kiện nuôi cá. Tải hướng dẫn?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Ao cá. Theo chỉ dẫn.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '…Ta khai mỏ được rồi. Tôi đi cùng bạn nhé?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: 'Mỏ ở bên này, tôi dẫn đường.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: 'Khai mỏ được rồi. Tôi chỉ cách chọn quặng nhé?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Theo tôi đến Mỏ, ta xem đường hầm trước.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ điều kiện khai mỏ. Tải hướng dẫn?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Mỏ. Theo chỉ dẫn.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: 'Viên nang thời không giúp tua nhanh. Thử nhé?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Ta qua {place} xem chỗ nào tăng tốc được.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Đủ viên nang thời không, thử tăng tốc nhé?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Ta qua {place} xem cách tăng tốc cả nhóm.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ 100 viên nang thời không. Học tăng tốc?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: 'Đến {place}. Theo chỉ dẫn.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: 'Đủ hàng đi Chợ ngoại ô! Cùng cho xe đi nhé?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: 'Qua sạp tôi, chất hàng lên xe là đi!' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: 'Cho hàng đi xa một chuyến đổi lấy vàng nhé?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Xe ở cạnh sạp tôi. Ta qua chất hàng nhé.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ hàng đi Chợ ngoại ô. Tải hướng dẫn?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Đến Thương nhân lưu động. Theo chỉ dẫn.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: 'Đoàn về rồi! Tôi dẫn bạn đi nhận tiền nhé?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: 'Tiền chờ ở sạp tôi, ta đi không uổng công!' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: 'Đoàn về rồi! Bạn muốn đếm tiền hàng không?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Đi nào, qua quầy tôi ngồi đếm tiền thôi.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đoàn buôn đã về. Tải hướng dẫn nhận tiền?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Đến Thương nhân lưu động. Theo chỉ dẫn.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: 'Kho có hàng tôi cần mua! Ta giao dịch chứ?',
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: 'Qua sạp tôi, tôi báo giá thu mua!' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Kho có đúng món tôi cần. Bạn bán ít nhé?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'Ta qua sạp tính kỹ, đừng để bạn bán lỗ.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Kho có hàng cần mua. Tải hướng dẫn bán?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Thương nhân lưu động. Theo chỉ dẫn.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: 'Có hàng tăng giá! Tôi chỉ cách bán ngay nhé?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'Vào Kho, tôi chỉ bạn món nào tăng giá.' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'Ừm… hàng lên giá rồi. Tôi cùng bạn đi bán nhé?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Bạn qua Kho với tôi, tôi nhớ chỗ để hàng.' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có hàng tăng giá. Tải hướng dẫn xem giá?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Kho. Theo chỉ dẫn.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'Đủ điểm NC cao cấp! Thử cải tiến không?',
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: 'Qua 「Nghiên cứu」 xem 「Cải tiến」 nào!' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Đủ điểm NC cao cấp để nâng. Cùng xem hiệu quả?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: 'Vào 「Nghiên cứu」 xem 「Cải tiến」 nhé.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đủ điểm NC cao cấp. Tải hướng dẫn cải tiến?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Nghiên cứu. Theo chỉ dẫn.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: 'Bán trại được điểm NC cao cấp. Ta xem nhé?',
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: 'Mời vào 「Quản lý trang trại」 xem giá vòng này.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: 'Bán lấy điểm NC cao cấp được rồi! Xem nhé?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: 'Tới 「Quản lý trang trại」 bàn vòng sau nào!' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Bán trang trại được điểm NC cao cấp. Xem thêm?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Quản lý trang trại. Theo chỉ dẫn.' },
    },
    commerceBuild: {
      // 用途：商业课（建店）询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: 'Keng keng! Mở được 「Chợ nguyên liệu」 rồi, cùng xây nhé?',
        // 用途：商业课（建店）引导句（蜜可）｜上限：全角 24
        lead: 'Qua 「Thương mại」 với mình, ta khai trương 「Chợ nguyên liệu」!' },
      // 用途：商业课（建店）询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: 'Đã đủ điều kiện mở 「Chợ nguyên liệu」. Tôi hướng dẫn nhé?',
        // 用途：商业课（建店）引导句（克洛）｜上限：全角 24
        lead: 'Ta sang 「Thương mại」 xây 「Chợ nguyên liệu」 trước.' },
      // 用途：商业课（建店）询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có thể xây cửa hàng. Tải hướng dẫn thương mại?',
        // 用途：商业课（建店）引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Thương mại. Theo chỉ dẫn.' },
    },
    commerceRestock: {
      // 用途：商业课（补货）询问句（蜜可）｜上限：全角 24
      female: { ask: 'Tiệm sẵn sàng đón khách rồi! Cùng nhập hàng nhé?',
        // 用途：商业课（补货）引导句（蜜可）｜上限：全角 24
        lead: 'Mau qua 「Thương mại」 chất đầy kệ hàng nào!' },
      // 用途：商业课（补货）询问句（克洛）｜上限：全角 24
      male: { ask: 'Kho có hàng hợp cho cửa hàng. Ta bổ sung kệ nhé?',
        // 用途：商业课（补货）引导句（克洛）｜上限：全角 24
        lead: 'Vào 「Thương mại」, tôi chỉ bạn cách nhập hàng.' },
      // 用途：商业课（补货）询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có hàng phù hợp để nhập. Tải hướng dẫn thương mại?',
        // 用途：商业课（补货）引导句（夜班机器人）｜上限：全角 24
        lead: 'Đến Thương mại. Theo chỉ dẫn.' },
    },
    houseBuy: {
      // 用途：房屋课购屋阶段询问句（建造女管理员妮娅）｜上限：全角 24
      female: { ask: 'Hừ, muốn dựng căn nhà đầu tiên chưa? Để mình mở pháp trận nhé?',
        // 用途：房屋课购屋阶段引导句（妮娅）｜上限：全角 24
        lead: 'Mở 「Xây dựng」 vào mục 「Nhà ở」, chọn 「Nhà studio」 đi!' },
      // 用途：房屋课购屋阶段询问句（建造男管理员赫曼）｜上限：全角 24
      male: { ask: 'Đã đến lúc có tổ ấm riêng rồi. Tôi cùng bạn chọn căn nhà đầu tiên nhé?',
        // 用途：房屋课购屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Ta mở 「Xây dựng」 xem mục 「Nhà ở」, chọn 「Nhà studio」.' },
      // 用途：房屋课购屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Có thể mua nhà đầu tiên. Tải hướng dẫn xây nhà?',
        // 用途：房屋课购屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Mở Xây dựng. Theo chỉ dẫn.' },
    },
    houseEnter: {
      // 用途：房屋课进屋阶段询问句（妮娅）｜上限：全角 24
      female: { ask: 'Nhà mới dựng xong rồi đấy! Vào trong xem pháp trận nội thất không?',
        // 用途：房屋课进屋阶段引导句（妮娅）｜上限：全角 24
        lead: 'Chạm vào 「Nhà studio」 rồi bấm 「Vào」 ngay nào!' },
      // 用途：房屋课进屋阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'Căn nhà đứng vững rồi. Ta vào trong bắt đầu trang trí nhé?',
        // 用途：房屋课进屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Bạn chạm 「Nhà studio」 trên bản đồ rồi bấm 「Vào」.' },
      // 用途：房屋课进屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Nhà đã đặt xong. Tải hướng dẫn vào nhà?',
        // 用途：房屋课进屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Chạm Nhà studio và chọn Vào.' },
    },
    houseInterior: {
      // 用途：房屋课室内装修阶段询问句（妮娅）｜上限：全角 24
      female: { ask: 'Vào nhà rồi! Không phải mình lo đâu, để mình chỉ bạn trang trí nhé?',
        // 用途：房屋课室内装修阶段引导句（妮娅）｜上限：全角 24
        lead: 'Bấm 「Trang trí」 đi, ta đổi diện mạo căn nhà này!' },
      // 用途：房屋课室内装修阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'Không gian gọn gàng lắm. Tôi cùng bạn đổi nội thất và bày đồ nhé?',
        // 用途：房屋课室内装修阶段引导句（赫曼）｜上限：全角 24
        lead: 'Bạn mở 「Trang trí」, ta làm từng bước thật thong thả.' },
      // 用途：房屋课室内装修阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Đã vào trong nhà. Tải hướng dẫn trang trí nội thất?',
        // 用途：房屋课室内装修阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Mở Trang trí. Theo chỉ dẫn.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} trước nhé.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở thửa đất này xem nhé.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 ở đây.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 trước.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Ta gieo 「{item}」 nhé.',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Nghĩ kỹ rồi bấm 「Đổi」.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 ở đây.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: 'Ưng chỗ thì bấm 「Đặt」.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 nhé.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Gieo 「{item}」 rồi! Sau {time} hàng tự vào Kho.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: 'Chọn 「{item}」 rồi, ta chờ gieo nhé.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: 'Ruộng sẵn rồi! Ta gieo hạt thôi.',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ruộng lên cấp rồi, mỗi vụ thu nhiều hơn!',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} xem nào.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở thửa này ngó thử đi.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 xem đã.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Cứ trồng 「{item}」 đi.',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Xem kỹ rồi bấm 「Đổi」.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 thôi.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: 'Bấm 「Chọn chỗ」 nhé.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Ngay đây, 「Đặt」 đi nào!',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Xác nhận nâng cấp」 nhé.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Gieo 「{item}」 rồi! Sau {time} nông sản tự vào Kho.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Hạt chọn xong rồi, ta chờ gieo.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: 'Đất mua đáng tiền! Ta gieo ngay đi.',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Đáng tiền! Ruộng này mỗi vụ thu thêm.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, làm nào!',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: 'Mau mở ô này ra nào!',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Mau bấm 「{action}」 đi!',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 tìm đi!',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn ngay 「{item}」 nào!',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Chắc rồi? Bấm 「Đổi」!',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Mau bấm 「{buy}」 nào!',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé!',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: 'Chuẩn luôn, 「Đặt」 đi!',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Mau bấm 「Nâng cấp」 nhé!',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」!',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Nhanh! 「{item}」 xong sau {time}. Đủ đồ, ta làm tiếp!',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chọn xong! Đủ nguyên liệu là ô chạy!',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: 'Ô mới sẵn rồi! Mau xếp việc đi!',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Nhanh thật! Từ mẻ sau ô này ra thêm hàng!',
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} xem nhé.',
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: 'Ta mở ô này trước.',
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tiếp theo bấm 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 xem đã.',
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn 「{item}」 là ổn rồi.',
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Nghĩ kỹ rồi bấm 「Đổi」.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 nhé.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Kế đến bấm 「Chọn chỗ」.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Ổn rồi, bấm 「Đặt」 nhé.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 ở đây.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '「{item}」 xong sau {time}. Đủ vật liệu, ta làm tiếp.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chọn xong! Đủ nguyên liệu là ô tự chạy.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Ô mới sẵn rồi, ta chọn công thức nhé.',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ô lên cấp rồi, từ mẻ sau ta làm nhiều hơn.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} để vào.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ô này trước.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 ở đây.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 xem thử.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn 「{item}」 nhé.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Đã quyết thì bấm 「Đổi」.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Chọn rồi bấm 「Đặt」.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 ở đây.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Tốt! 「{item}」 xong sau {time}. Đủ đồ, xưởng làm tiếp.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Đã chọn! Đủ nguyên liệu là ô tự chạy.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Có ô rồi. Ta chọn công thức rồi chuẩn bị.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ô lên cấp rồi, mẻ sau ra nhiều hàng hơn.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào xem.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ra, nhìn cho kỹ vào.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 đi.',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Tìm trong 「Tất cả」.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Cứ làm 「{item}」 đi nào.',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Chốt rồi bấm 「Đổi」.',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 đi.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 đi.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'Chỗ này đẹp, 「Đặt」 luôn!',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」.',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」!',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Khá! Sau {time} có 「{item}」. Đủ đồ, ta làm tiếp.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chọn khéo! Đủ nguyên liệu là ta làm.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: 'Có ô mới rồi, bạn chọn công thức đi!',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ô lên cấp! Mẻ sau cần thêm đồ, ra thêm hàng!',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} nào!',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: 'Mau mở ra xem nào!',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Mau bấm 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về lại 「Tất cả」 đã nào!',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn 「{item}」 nha!',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Muốn đổi bấm 「Đổi」!',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Mau bấm 「{buy}」!',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé!',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: 'Chỗ này luôn, 「Đặt」 nào!',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 nào!',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」!',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Nuôi 「{item}」 rồi! Sau {time} sản phẩm vào Kho!',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chọn giống rồi! Mình cùng bạn chăm bé!',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: 'Có chuồng rồi! Ta đón bé nào về đây?',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Trại lên cấp rồi! Mỗi lứa thu thêm!',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Cứ bấm {building}.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ra ngó thử xem sao.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Cứ bấm 「{action}」 nhé.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 là thấy.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Ta nuôi 「{item}」 thôi.',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Muốn thì bấm 「Đổi」 nhé.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 là được.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 nhé.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'Ưng thì bấm 「Đặt」.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Ổn? 「Xác nhận nâng cấp」.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ta nuôi 「{item}」 rồi, sau {time} hàng tự vào Kho.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chọn giống rồi, để tôi chăm nhé.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Có chuồng rồi, ta chọn giống nuôi nhé.',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Trại lên cấp rồi, mỗi lứa thu thêm.',
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, tới luôn!',
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: 'Mau mở ao này ra đi!',
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」, tới luôn!',
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về ngay 「Tất cả」 đi nào!',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Chọn ngay 「{item}」 luôn!',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Đổi thì bấm 「Đổi」!',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Mau bấm 「{buy}」 đi nào!',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」 đi!',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: 'Đắc địa đấy, 「Đặt」 luôn!',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Mau bấm 「Nâng cấp」 đi!',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Thả 「{item}」 rồi! Sau {time} cá tự vào Kho!',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chọn giống cá rồi! Cứ để tôi!',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: 'Có ao mới rồi! Ta mau thả cá giống!',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ao lên cấp rồi! Mỗi lưới thêm cá!',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, theo tôi!',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở ao này xem nhé.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Nào, bấm 「{action}」 nhé.',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 trước.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Cứ nuôi 「{item}」 đi nào.',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Nghĩ kỹ rồi bấm 「Đổi」.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」 nào.',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Bấm 「Chọn chỗ」 xem sao.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'Chọn xong bấm 「Đặt」.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」 đi.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」.',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Thả 「{item}」 rồi! {time} nữa tôi kéo cá về Kho!',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Giống cá tốt đấy, để tôi lo tiếp.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: 'Ao mới thiếu cư dân! Ta thả cá đi!',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ao lên cấp, mỗi mẻ lưới được thêm cá!',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '…Bấm {building} để vào.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: 'Mở mỏ này ra.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」 ở đây.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Về 「Tất cả」 trước.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '…Chọn 「{item}」 nhé.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Chắc rồi thì bấm 「Đổi」.',
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」.',
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: 'Rồi bấm 「Chọn chỗ」.',
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: '…Bấm 「Đặt」 ở đây.',
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」.',
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Ừm, 「Xác nhận nâng cấp」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '…Mỏ chạy rồi. Sau {time}, 「{item}」 vào Kho.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: '…Chọn quặng rồi, chờ khai thác nhé.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: '…Có mỏ rồi. Chọn quặng nhé.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Mỏ lên cấp rồi. Mỗi mẻ thêm quặng.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} để vào.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Kiểm tra mỏ trước.',
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bấm 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Chuyển sang 「Tất cả」.',
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Bạn chọn 「{item}」 nhé.',
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Xem kỹ rồi bấm 「Đổi」.',
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bấm 「{buy}」.',
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sau đó bấm 「Chọn chỗ」.',
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: 'Xem kỹ rồi bấm 「Đặt」.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Bấm 「Nâng cấp」.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bấm 「Xác nhận nâng cấp」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ta khai thác 「{item}」 rồi. Sau {time} quặng vào Kho.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Chọn quặng rồi, chuẩn bị khai thác nhé.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Có mỏ rồi. Chọn quặng trước khi xuống.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Mỏ lên cấp, mỗi mẻ thêm quặng.',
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
        deliver: 'Đủ rồi! 「Giao hàng」 mau!',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: 'Mau bấm 「Nhận đơn」!',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Bạn nhận đơn nhanh đấy! Đủ hàng nhớ giao!',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: 'Đơn giao nhanh đấy! Tiền đã về rồi.',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} nhé.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Ta mở đơn này trước nha.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Đủ hàng, 「Giao ngay」.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Bấm 「Giao hàng」 nhé.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: 'Bạn bấm 「Nhận đơn」.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Bạn nhận đơn rồi. Đủ hàng hãy tới giao.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: 'Bạn giao đúng hẹn. Tiền đã về rồi.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} xem nào.',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Bấm 「Tăng tốc」 bên dưới.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Bấm 「Tăng tốc」 lần nữa.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Đúng rồi! Viên nang tua nhanh cả nhóm!',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Ta bấm {building} trước.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Bấm 「Tăng tốc」 ở dưới.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Bấm 「Tăng tốc」 để tua.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Viên nang đã tua nhanh cả nhóm rồi.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} tìm tôi nha!',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Mở mục 「Viễn hành」!',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: 'Chọn 「Chợ ngoại ô」!',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: 'Bấm 「Xếp tự động」!',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: 'Bấm 「Khởi hành」 nào!',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Bấm 「Xác nhận」, đi thôi!',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: 'Mau bấm 「Nhận thưởng」 đi!',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Qua mục 「Bán」!',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: 'Kéo chọn số lượng!',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Bấm 「Chọn số lượng」!',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: 'Ưng giá thì bấm đây!',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Đoàn đi rồi! {time} nữa về, bạn nhớ lấy tiền!',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: 'Ha ha, có tiền rồi! Đáng công đi chứ?',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: 'Tôi mua rồi! Vàng về tay bạn rồi!',
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, tôi đợi đây.',
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Mở 「Viễn hành」 trước.',
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: 'Chọn 「Chợ ngoại ô」 nhé.',
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: 'Bấm 「Xếp tự động」.',
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: 'Đủ rồi, 「Khởi hành」!',
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Bấm 「Xác nhận」 là đi.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: 'Bấm 「Nhận thưởng」.',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Lật sang bên 「Bán」 nhé.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Cứ kéo chọn số lượng.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Bấm 「Chọn số lượng」.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: 'Giá ổn thì bấm đây.',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Đoàn đi rồi, {time} nữa về. Bạn nhớ lấy tiền.',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: 'Tiền về rồi! Đếm xem kiếm được bao nhiêu.',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: 'Tôi nhận hàng rồi, bạn đếm vàng đi.',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} để vào.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: 'Xem 「Giá thị trường」.',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Xem xong thì đóng lại.',
        // 用途：行情弹窗「涨价」页签一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        tabRising: 'Qua mục 「Tăng giá」.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（薇珀），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: 'Bấm 「{item}」 xem thử đi.',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Sang 「Tất cả」 nào.',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: 'Đúng rồi, bấm 「Bán」!',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Chọn số lượng bán.',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: 'Bấm 「Xác nhận bán」!',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Mở 「Chi tiết」 trước.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Đặt 「Lượng giữ lại」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Bạn bán khéo đấy! Vàng về rồi!',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: 'Đúng ô rồi! Nhập số giữ rồi bấm 「Lưu」.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bạn bấm {building} nhé.',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: 'Xem 「Giá thị trường」.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Xem xong thì đóng lại.',
        // 用途：行情弹窗「涨价」页签一环（米昂）｜上限：固定部分全角 12，最多 2 行
        tabRising: 'Mở mục 「Tăng giá」.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（米昂），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: 'Bấm thẻ 「{item}」 này nhé.',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Ừm, về 「Tất cả」 nhé.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'Đúng món rồi, bấm 「Bán」.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'Chọn số lượng ở đây.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: 'Bấm 「Xác nhận bán」.',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: 'Bạn mở 「Chi tiết」 nhé.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Bấm 「Lượng giữ lại」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Bán xong rồi, bạn đã nhận đủ vàng.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: 'Ô mở rồi. Nhập số dương rồi bấm 「Lưu」.',
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Mau bấm {building}!',
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Qua 「Nghiên cứu」!',
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Bấm 「Nghiên cứu 1 lần」!',
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Qua 「Cải tiến」 nào!',
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Tích 「Nâng được」!',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: '「Thời gian trông nom」!',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: 'Bấm 「Xác nhận nâng cấp」!',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Trông lâu hơn! Thưởng 15 điểm NC cao cấp!',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: 'Có kết quả rồi! Đủ điểm ta lại thử!',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} vào xem.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Qua 「Nghiên cứu」 trước.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Bấm 「Nghiên cứu 1 lần」.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Ta mở 「Cải tiến」.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Tích 「Nâng được」.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: '「Thời gian trông nom」.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Xác nhận nâng cấp」 nhé.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Trông lâu hơn, được 15 điểm NC cao cấp.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'Tôi ghi kết quả rồi. Đủ điểm ta làm tiếp.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Mời bạn bấm {building}.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Mở 「Bán trang trại」 nhé.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Giá dự kiến đây. Xem kỹ rồi hãy quyết nhé.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building} xem nào!',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Mở 「Bán trang trại」!',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Có giá rồi! Xem vòng sau giữ gì rồi tính!',
      },
    },
    commerce: {
      female: {
        // 用途：地图段商业楼建筑旁小气泡（蜜可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm {building}, đi cùng mình!',
        // 用途：商业页未建商店卡「前往建造」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: 'Bấm 「Đến xây dựng」 nào!',
        // 用途：地图摆放商店「确认放置」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Chọn chỗ rồi bấm 「Đặt」!',
        // 用途：商店放置成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'Xây xong cửa hàng rồi! Giờ bày hàng lên kệ là bắt đầu bán!',
        // 用途：商业页已建商店卡「查看商店」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: 'Bấm 「Xem cửa hàng」 nhé!',
        // 用途：商店详情「一键补货」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: 'Bấm 「Nhập nhanh」 đi nào!',
        // 用途：商店补货成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Bạn làm giỏi lắm! Giờ cứ yên tâm chờ thu tiền thôi, cửa hàng sẽ tự bán món giá cao mỗi phút!',
        // 用途：商店详情库存或营销升级「升级」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: 'Bấm 「Nâng cấp」 ngay đây!',
        // 用途：商店升级成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Nâng cấp tiệm xong rồi! Sức chứa hoặc tốc độ bán đều tăng!',
      },
      male: {
        // 用途：地图段商业楼建筑旁小气泡（克洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bấm vào {building}.',
        // 用途：商业页未建商店卡「前往建造」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: 'Bấm 「Đến xây dựng」.',
        // 用途：地图摆放商店「确认放置」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Chọn vị trí rồi bấm 「Đặt」.',
        // 用途：商店放置成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'Cửa hàng đã dựng xong. Giờ bạn có thể nhập hàng để mở bán.',
        // 用途：商业页已建商店卡「查看商店」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: 'Bấm 「Xem cửa hàng」.',
        // 用途：商店详情「一键补货」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: 'Bấm 「Nhập nhanh」.',
        // 用途：商店补货成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Làm tốt lắm. Giờ bạn chỉ cần chờ đợi, cửa hàng sẽ tự bán món giá cao mỗi phút và thu tiền về.',
        // 用途：商店详情库存或营销升级「升级」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: 'Bấm 「Nâng cấp」.',
        // 用途：商店升级成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Cửa hàng đã nâng cấp. Sức chứa hoặc tốc độ bán đã tăng.',
      },
    },
    construction: {
      female: {
        // 用途：大地图「建造」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openBuild: 'Mở 「Xây dựng」 đi nào!',
        // 用途：建造弹窗「房屋」页签一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tabHouse: 'Chuyển qua 「Nhà ở」!',
        // 用途：建造弹窗「独栋单间」卡片一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        pickCabin: 'Chọn 「Nhà studio」 này!',
        // 用途：地图摆放房屋「确认放置」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Đẹp rồi, bấm 「Đặt」!',
        // 用途：大地图点击已摆放房屋一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapCabin: 'Chạm vào 「Nhà studio」!',
        // 用途：屋顶气泡「进入」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        enterCabin: 'Bấm 「Vào」 xem nào!',
        // 用途：室内「装修」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openDecorate: 'Mở 「Trang trí」 đi!',
        // 用途：室内装修分类页签一环（妮娅），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: 'Qua mục 「{tab}」!',
        // 用途：室内地板／墙面／门材质选择一环（妮娅），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: 'Chọn 「{item}」 nhé!',
        // 用途：室内点击目标房间预览材质一环（妮娅），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: 'Chạm vào 「{room}」!',
        // 用途：室内点击内门预览门样式一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'Chạm cánh cửa bên trong!',
        // 用途：室内材质与内门「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: 'Ưng rồi, bấm 「Xác nhận」!',
        // 用途：室内选择家具卡片一环（妮娅），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: 'Lấy 「{item}」 này đi!',
        // 用途：室内家具「旋转」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: 'Bấm 「Xoay」 chỉnh hướng!',
        // 用途：室内家具「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Chuẩn rồi, bấm 「Xác nhận」!',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'Hừm, chuẩn từng phân! 2.200 xu bạch kim trang trí đã về túi bạn rồi, chạm 「Nhà studio」 vào trong ngay đi!',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Chào mừng vào nhà mới! 2.200 xu bạch kim này vừa khéo đủ đổi nội thất và sắm đồ thiết yếu. Mình đổi sàn, tường với cửa trước nha!',
        // 用途：硬装完成短赞，转场布置卫浴间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'Ồ, phối màu có mắt thẩm mỹ đấy! Giờ ta qua 「Tắm & WC」 bày đồ trước nào!',
        // 用途：卫浴完成短赞，转场布置单间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Tắm & WC」 gọn gàng xịn xò luôn! Tiếp theo sang 「Phòng đơn」 đặt đồ sinh hoạt nhé!',
        // 用途：结课夸奖第 1 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'Đẹp bất ngờ luôn đấy! Màu sắc hài hòa, chia khu gọn gàng, nội thất lại ấm áp dưới ánh đèn vàng—gu của bạn đỉnh thật!',
        // 用途：结课夸奖第 2 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: 'Chúc mừng bạn rinh trọn 1.000 xu bạch kim thưởng! Sau này bạn tha hồ đổi đèn, kê lại đồ hay sắm thêm biệt thự lớn hơn nhé!',
      },
      male: {
        // 用途：大地图「建造」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openBuild: 'Mở 「Xây dựng」 nhé.',
        // 用途：建造弹窗「房屋」页签一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tabHouse: 'Ta sang mục 「Nhà ở」.',
        // 用途：建造弹窗「独栋单间」卡片一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        pickCabin: 'Chọn 「Nhà studio」 nhé.',
        // 用途：地图摆放房屋「确认放置」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Chỗ này đẹp, bấm 「Đặt」.',
        // 用途：大地图点击已摆放房屋一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapCabin: 'Chạm vào 「Nhà studio」.',
        // 用途：屋顶气泡「进入」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        enterCabin: 'Bấm 「Vào」 ta vào trong.',
        // 用途：室内「装修」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openDecorate: 'Mở 「Trang trí」 nhé.',
        // 用途：室内装修分类页签一环（赫曼），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: 'Mở mục 「{tab}」.',
        // 用途：室内地板／墙面／门材质选择一环（赫曼），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: 'Thử 「{item}」 nhé.',
        // 用途：室内点击目标房间预览材质一环（赫曼），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: 'Chạm phòng 「{room}」.',
        // 用途：室内点击内门预览门样式一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'Chạm vào cửa trong phòng.',
        // 用途：室内材质与内门「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: 'Ưng ý thì bấm 「Xác nhận」.',
        // 用途：室内选择家具卡片一环（赫曼），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: 'Chọn 「{item}」 này nhé.',
        // 用途：室内家具「旋转」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: 'Bấm 「Xoay」 cho thuận chiều.',
        // 用途：室内家具「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Đặt yên rồi, bấm 「Xác nhận」.',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'Căn nhà dựng thật ngay ngắn. 2.200 xu bạch kim trang trí đã về tay bạn rồi, ta vào nhà xem thử nhé.',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Mừng bạn vào tổ ấm mới. 2.200 xu bạch kim vừa đủ đổi sàn, tường, cửa và sắm đồ thiết yếu. Ta đổi nội thất trước nhé.',
        // 用途：硬装完成短赞，转场布置卫浴间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'Sàn, tường và cửa ăn ý quá. Giờ ta sang 「Tắm & WC」 sắp xếp đồ dùng trước nhé.',
        // 用途：卫浴完成短赞，转场布置单间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Tắm & WC」 nhìn thật ấm cúng và gọn gàng. Ta chuyển sang bày trí 「Phòng đơn」 thôi.',
        // 用途：结课夸奖第 1 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'Căn nhà này ấm áp quá. Từ tông màu, phân khu, từng món đồ đến ánh đèn vàng đều rất có gu.',
        // 用途：结课夸奖第 2 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: 'Chúc mừng bạn nhận đủ 1.000 xu bạch kim thưởng. Sau này bạn có thể đổi đèn, dời đồ bất cứ lúc nào hoặc sắm biệt thự lớn hơn.',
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
      confirmPlan: 'Kiểm tra rồi bấm 「Đổi」.',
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
      // 用途：行情弹窗「涨价」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabRising: 'Bấm 「Tăng giá」.',
      // 用途：行情弹窗今日涨价板目标物品卡片一环（夜班机器人），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
      marketItem: 'Bấm 「{item}」.',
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
      confirmTech: 'Bấm 「Xác nhận nâng cấp」.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: 'Mở 「Bán trang trại」.',
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: 'Đã chọn 「{item}」. Dự kiến tự nhập Kho sau {time}.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'Đã xếp lịch. Mẻ này chưa bắt đầu.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Dây chuyền đã xong. Bước tiếp: sản xuất.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Đã nâng cấp. Mẻ sau tăng sản lượng.',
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
      doneReserve: 'Nhập lượng giữ lại trên 0, bấm 「Lưu」.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'Đã tăng giờ trông. Thưởng 15 điểm NC cao cấp.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Đã ghi kết quả nghiên cứu.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Đã báo giá. Kiểm tra trước khi quyết bán.',
      // 用途：商业页未建商店卡「前往建造」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceBuild: 'Bấm 「Đến xây dựng」.',
      // 用途：地图摆放商店「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commercePlace: 'Bấm 「Đặt」.',
      // 用途：商店放置成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceBuild: 'Đã xây cửa hàng. Bước tiếp: nhập hàng.',
      // 用途：商业页已建商店卡「查看商店」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceOpen: 'Bấm 「Xem cửa hàng」.',
      // 用途：商店详情「一键补货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceRestock: 'Bấm 「Nhập nhanh」.',
      // 用途：商店补货成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceRestock: 'Nhập hàng hoàn tất. Không cần thao tác thêm. Cửa hàng tự bán món giá cao mỗi phút, chờ nhận tiền.',
      // 用途：商店详情库存或营销升级「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceUpgrade: 'Bấm 「Nâng cấp」.',
      // 用途：商店升级成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceUpgrade: 'Đã nâng cấp cửa hàng. Hiệu suất bán tăng.',
      // 用途：大地图「建造」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openBuild: 'Bấm 「Xây dựng」.',
      // 用途：建造弹窗「房屋」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabHouse: 'Bấm 「Nhà ở」.',
      // 用途：建造弹窗「独栋单间」卡片一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pickCabin: 'Chọn 「Nhà studio」.',
      // 用途：地图摆放房屋「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      placeCabin: 'Bấm 「Đặt」.',
      // 用途：大地图点击已摆放房屋一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapCabin: 'Chạm 「Nhà studio」.',
      // 用途：屋顶气泡「进入」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      enterCabin: 'Bấm 「Vào」.',
      // 用途：室内「装修」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openDecorate: 'Bấm 「Trang trí」.',
      // 用途：室内装修分类页签一环（夜班机器人），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
      tabDecor: 'Mở 「{tab}」.',
      // 用途：室内地板／墙面／门材质选择一环（夜班机器人），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
      pickSurface: 'Chọn 「{item}」.',
      // 用途：室内点击目标房间预览材质一环（夜班机器人），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
      tapRoom: 'Chạm 「{room}」.',
      // 用途：室内点击内门预览门样式一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapDoor: 'Chạm cửa bên trong.',
      // 用途：室内材质与内门「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSurface: 'Bấm 「Xác nhận」.',
      // 用途：室内选择家具卡片一环（夜班机器人），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
      pickFurniture: 'Chọn 「{item}」.',
      // 用途：室内家具「旋转」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      rotateFurniture: 'Bấm 「Xoay」.',
      // 用途：室内家具「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmFurniture: 'Bấm 「Xác nhận」.',
      // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterEnter: 'Nhà đã đặt xong. Đã cộng 2.200 xu bạch kim trang trí. Chạm 「Nhà studio」 và bấm 「Vào」.',
      // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWelcome: 'Đã vào nhà. 2.200 xu bạch kim đủ trang bị nội thất cơ bản và vật dụng thiết yếu. Bắt đầu từ sàn, tường và cửa.',
      // 用途：硬装完成短赞，转场布置卫浴间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWashroom: 'Sàn, tường và cửa đã hoàn tất. Bước tiếp: bố trí 「Tắm & WC」.',
      // 用途：卫浴完成短赞，转场布置单间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterStudio: '「Tắm & WC」 đã hoàn tất. Bước tiếp: bố trí 「Phòng đơn」.',
      // 用途：结课夸奖第 1 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse1: 'Trang trí hoàn tất. Màu sắc, phân khu, nội thất và ánh sáng ấm áp đạt chuẩn tối ưu.',
      // 用途：结课夸奖第 2 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse2: 'Đã nhận đủ 1.000 xu bạch kim thưởng. Có thể tùy chỉnh đèn, nội thất hoặc mua biệt thự lớn hơn bất cứ lúc nào.',
    },
  },
};
