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
    teach: "Show me",
    // 用途：询问气泡台词下方右键，拒绝教学并打开「不再提示」确认窗（尺寸同左键）｜上限：全角 8／半角 14（推算依据同左键，未验证）
    skip: "No thanks",
  },
  decline: {
    // 用途：「不再提示」居中确认窗标题（src/view/center-confirm.ts，卡宽 288px，标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: "Don’t ask again",
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，单段全角 32 以内
    body: "Stop asking about 「{lesson}」?",
    // 左键「取消」沿用 common.cancel，不在本分类重复收录
    // 用途：「不再提示」确认窗右键，写入不再提示（按钮宽 122px，文字区 106px，16px 字，最多 2 行）｜上限：全角 6／半角 12
    confirm: "Don’t ask",
  },
  // 课名，键为课 ID；代入确认窗正文 {lesson}
  lessonNames: {
    // 用途：课 field 课名｜上限：全角 6／半角 12
    field: "Farming",
    // 用途：课 processing 课名｜上限：全角 6／半角 12
    processing: "Materials Workshop",
    // 用途：课 research 课名｜上限：全角 6／半角 12
    research: "Research",
    // 用途：课 refining 课名｜上限：全角 6／半角 12
    refining: "Workshop",
    // 用途：课 orders 课名｜上限：全角 6／半角 12
    orders: "Orders",
    // 用途：课 upgrade 课名｜上限：全角 6／半角 12
    upgrade: "Line Upgrade",
    // 用途：课 livestock 课名｜上限：全角 6／半角 12
    livestock: "Livestock",
    // 用途：课 fish 课名｜上限：全角 6／半角 12
    fish: "Fishery",
    // 用途：课 mine 课名｜上限：全角 6／半角 12
    mine: "Mining",
    // 用途：课 capsule 课名｜上限：全角 6／半角 12
    capsule: "Time Capsules",
    // 用途：课 expedition 课名｜上限：全角 6／半角 12
    expedition: "Expedition",
    // 用途：课 merchantTrade 课名｜上限：全角 6／半角 12
    merchantTrade: "Trade",
    // 用途：课 market 课名｜上限：全角 6／半角 12
    market: "Market Prices",
    // 用途：课 tech 课名｜上限：全角 6／半角 12
    tech: "Upgrades",
    // 用途：课 sellFarm 课名｜上限：全角 6／半角 12
    sellFarm: "Sell Manor",
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: "Look, the field’s still bare—want me to help plant our first crop?",
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: "Let’s head to the Field—no rush, I’m right with you." },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: "Shame leaving good dirt empty—want me to show you how to sow?",
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: "Come on, let’s go take a look at the Field." },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Idle field detected. Load sowing guide?",
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Field." },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: "Got a free slot and stock ready—want me to get you rolling?",
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: "Come on, don’t stall—off to the Materials Workshop!" },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: "Supplies are all set—want to get a slot running together?",
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: "Come to the Materials Workshop—we’ll take it nice and easy." },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Materials Slot ready. Load startup guide?",
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Materials Workshop." },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: "Whoa, 100 Research Points! Wanna do a draw with me?",
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: "Come on over to Research—let’s see what we draw!" },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: "Hmm, enough Research Points for a draw—want me to walk you through?",
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: "Come by Research, and I’ll walk you through the details." },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "100 Research Points. Load research guide?",
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Research." },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: "We’ve got supplies for goods—care to learn how we run the Workshop?",
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: "Right into the Workshop—and wash those hands first, please." },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: "Stock’s all lined up—ready to learn some real Workshop craft?",
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: "Step into the Workshop—I’ll show you how it’s really done." },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Workshop Slot ready. Load startup guide?",
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Workshop." },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: "Hey, new order’s in! Guess I can show you how to take it?",
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: "Hmph, keep up—the Order Center’s right over here!" },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: "A new order just came in—would you like me to walk you through?",
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: "No rush at all—the Order Center’s right this way." },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: "New order. Load acceptance guide?",
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Order Center." },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: "Hey, that order’s all stocked—want me to help turn it in?",
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: "Come on, come on—Order Center’s right here!" },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: "One of our orders is all stocked—shall we go deliver it?",
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: "Let’s head to the Order Center and take our time." },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: "Order ready. Load delivery guide?",
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Order Center." },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: "We’ve saved up enough—want to upgrade a field together?",
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: "Come to the Field, let’s start with this plot." },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: "Got Coins to spare—time to upgrade a field, wouldn’t you say?",
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: "Come to the Field—worth every single coin!" },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Coins sufficient. Load field upgrade guide?",
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Field." },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: "Ooh, we can raise critters now! Can I help with your first batch?",
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: "Hehe, hurry on over to Livestock!" },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: "We’re all set for animals—want a hand with your first batch?",
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: "Take it easy—follow me over to Livestock." },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Livestock available. Load care guide?",
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Livestock." },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: "Hey, we can raise fish now! Let me help kick off pond one?",
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: "Let’s go—race you to the Fishery!" },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: "Hey, the fry are itching to swim—want a hand with pond one?",
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: "Come on, let’s chat down by the Fishery." },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Fishery available. Load fish farming guide?",
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Fishery." },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: "…Yeah, we can mine now. Want me to come along?",
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: "…Over to the Mine. I’ll lead the way." },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: "We’re cleared to mine—want me to walk you through run one?",
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: "Come to the Mine—step by step keeps it steady." },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Mining available. Load mining guide?",
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Mine." },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: "Those Time Capsules can speed up lines—wanna try ’em out?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: "Come on, let’s check out {place} first!" },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: "We’ve saved enough Time Capsules—want a quick rundown?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: "Let’s head over to {place}—one step at a time." },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "100 Time Capsules. Load Fast Forward guide?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: "Follow the guide to {place}." },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: "Hey, got enough stock for Outskirts Market—wanna send a cart?",
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: "Swing by my stall—we’ll load up and roll out!" },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: "Well now, stock won’t sell itself—care to learn expeditions?",
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: "No rush—come on by my stall and we’ll pack up." },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: "Outskirts Market ready. Load route guide?",
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: "Ha, the caravan’s back loaded with pay! Wanna go claim it?",
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: "Come grab your payout right here!" },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: "Hey, caravan’s home safe and sound—ready to collect?",
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: "Come on over—let’s count out those Coins." },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: "Caravan returned. Load reward claim guide?",
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: "Hey, I’m buying what you’ve got—want me to show you how to sell?",
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: "Come on over—fair prices, straight up!" },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: "You’ve got just what I’m after—care to try making a trade?",
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: "Pull up a chair at my stall—we’ll talk prices." },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Wanted goods in stock. Load selling guide?",
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: "Ooh, prices spiked today—want me to help cash in while they’re hot?",
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: "Come to the Warehouse—I’ll point out the big winners." },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: "Um, a few prices went up today… want me to help sell them?",
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: "Oh, right this way to the Warehouse, if you don’t mind." },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Prices up on stock. Load market guide?",
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Warehouse." },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: "Ooh, Advanced Research Points! Wanna try out Upgrades with me?",
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: "Hurry to Research—I can’t wait to see what happens!" },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: "Heh, enough Advanced Research Points for an upgrade—want a guide?",
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: "Come over to Research, and I’ll go through it step by step." },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Advanced Research Points ready. Load guide?",
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Research." },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: "Selling now earns Advanced Research Points—shall we take a look?",
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: "Take your time—right this way to Management." },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: "Hey, selling now gets Advanced Research Points—wanna check it out?",
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: "Come on over to Management—let’s talk it through!" },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Manor sale grants Advanced Research Points. Load guide?",
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Management." },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building} to start.",
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: "Let’s open this field.",
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」 right here.",
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」.",
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s plant 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "No worries—tap 「Change It」.",
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: "Now tap 「Pick a spot」.",
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: "Right here—tap 「Place」.",
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」 here.",
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Now tap 「Confirm Upgrade」.",
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "All planted! 「{item}」 will be ready in {time} and go right to storage.",
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: "「{item}」 is all lined up—it’ll start as soon as supplies arrive.",
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: "Look how roomy that new field is! Let’s get it planted next.",
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: "Nicely done! This plot will bring in bigger harvests from now on.",
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Go on, tap {building}.",
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: "Open up this plot.",
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Hit 「{action}」 right here.",
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Flip back to 「All」.",
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Go with 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Go on, tap 「Change It」.",
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Hit 「{buy}」 here.",
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: "Good spot—「Place」!",
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Hit 「Upgrade」.",
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Alright, 「Confirm Upgrade」.",
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Solid work! 「{item}」 comes in after {time}, straight to storage.",
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: "All queued up—it’ll start right up once supplies come in.",
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: "New plot’s ready! Don’t leave it sitting bare—plant something!",
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: "Worth every coin! We’ll pull in way more every harvest now.",
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—chop-chop!",
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: "Pop this slot open!",
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Hit 「{action}」—quick!",
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Back to 「All」, snappy!",
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Grab 「{item}」!",
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」—go!",
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Hit 「{buy}」 right now!",
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」!",
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: "Boom—hit 「Place」!",
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Hit 「Upgrade」—quick!",
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—boom!",
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Sharp work! 「{item}」 finishes in {time}, and keeps rolling with stock!",
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: "All set! The second supplies arrive, we’re firing right up!",
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: "New slot’s in place! Don’t let it sit idle—get it working!",
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: "Nice and snappy! Every batch turns out way more now!",
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Let’s tap {building}.",
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: "Let’s open this slot.",
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Next, tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch to 「All」 first.",
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Go ahead—pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」—all good.",
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: "Next, 「Pick a spot」.",
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: "Looks great—「Place」.",
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Just tap 「Upgrade」.",
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Last step—「Confirm Upgrade」.",
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Nicely done! 「{item}」 finishes in {time} and keeps running with stock.",
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: "Recipe’s all set—it’ll start right up once supplies come in.",
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: "New slot’s all set up! Now let’s pick a recipe for it.",
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: "There we go, nicely done! Every batch makes more from here on.",
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building} to step in.",
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: "Open this slot first.",
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」 right here.",
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」.",
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Go ahead—tap 「Change It」.",
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: "Nice and clean—「Place」.",
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」 here.",
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Not bad at all! 「{item}」 finishes in {time} and repeats with stock.",
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: "Recipe’s set—it’ll start automatically once the materials are in.",
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: "New bench is spotless! Not bad at all—now pick a recipe.",
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded—looks sharp! Bigger batches from here on out.",
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—step inside.",
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: "Open it and look close.",
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Go on, hit 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Hit 「All」—see the lot.",
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s craft 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Hit 「Change It」—mean it!",
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Go on, tap 「{buy}」.",
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: "Right here—「Place」!",
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Hit 「Upgrade」.",
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—solid!",
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Now that’s the stuff! 「{item}」 is ready in {time}, nonstop if stocked.",
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: "Recipe’s locked in—the moment stock arrives, we’re on it!",
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: "New bench is ready! Good craft needs room—put it to work.",
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: "Ha, proper upgrade! A sturdy bench makes finer work every time.",
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Ooh, tap {building}!",
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: "Let’s peek inside!",
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」 right here!",
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」!",
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Ooh, pick 「{item}」!",
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Just tap 「Change It」!",
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Quick, tap 「{buy}」!",
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」!",
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: "Right here—「Place」!",
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Quick, tap 「Upgrade」!",
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—yay!",
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Yay, all cozy! We’ll harvest 「{item}」 in {time}!",
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: "Hehe, all lined up! They’ll start right up once everything’s ready!",
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: "Ooh, brand-new pen! Come on, let’s move some little guys in!",
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: "Yay, upgraded! More room for our critters means even more goods!",
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Go on, tap {building}.",
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: "Let’s peek inside.",
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Just tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Flip back to 「All」.",
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s raise 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」—no sweat.",
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Just tap 「{buy}」.",
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: "Nice and comfy—「Place」.",
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—easy.",
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Sure thing, all settled! 「{item}」 comes in after {time}—no rush.",
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: "All queued up—it’ll start on its own once things are ready.",
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: "New pen’s nice and roomy! Go pick an animal to move in.",
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: "All upgraded! Comfier pen for the critters, bigger yield for us.",
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—let’s go!",
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: "Pop this pond open!",
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Hit 「{action}」—let’s roll!",
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，代入后最多 2 行
        filterAll: "Hit 「All」—quick!",
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Go with 「{item}」!",
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "「Change It」—charge!",
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Hit 「{buy}」 right now!",
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」!",
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: "Prime spot—「Place」!",
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Hit 「Upgrade」!",
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—sweet!",
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Hey, all stocked! Net 「{item}」 in {time}—race you to the haul!",
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: "Lined up! The second everything’s in, we’re off like a shot!",
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: "New pond’s dug! Toss some fry in—no empty ponds on my watch!",
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: "Ha, nailed it! Nobody’s beating this pond’s yield!",
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Hop aboard—tap {building}!",
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: "Let’s test the water.",
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Go on, tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Flip back to 「All」.",
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s go with 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」—no harm.",
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Come on, tap 「{buy}」.",
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: "Lucky spot—「Place」.",
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—smooth!",
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Splash—fry’s in! Haul 「{item}」 in {time}, and try not to drool.",
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: "All set! It’ll kick off once ready—go grab yourself a drink.",
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: "Pond’s all built—just needs some tenants! Toss some fry in.",
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded! Pond’s looking so fancy the fish are getting smug.",
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "…Tap {building} to go in.",
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: "…Open this one up.",
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Just tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」.",
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "…Let’s pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Yeah, tap 「Change It」.",
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: "…Tap 「Place」 here.",
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: "…Tap 「Upgrade」.",
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Yeah, 「Confirm Upgrade」.",
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "…Yeah, we’re digging now. 「{item}」 will come out in {time}.",
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: "…Yeah, all lined up. It’ll start once everything’s ready.",
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: "…The new mine’s all set. We can start digging whenever.",
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: "…All upgraded. That’s nice—we’ll bring up more ore now.",
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building} to head in.",
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: "Open this up first.",
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」 right here.",
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch to 「All」 first.",
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Go ahead—pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Sure? Tap 「Change It」.",
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: "Solid ground—「Place」.",
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Alright, 「Confirm Upgrade」.",
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Good and steady! 「{item}」 comes out in {time}, straight to storage.",
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: "All lined up—it’ll start up on its own once ready. Don’t worry.",
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: "New mine’s solid! Checked the lamps and rails—pick an ore.",
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: "Solid upgrade! Every cartload will bring up plenty more now.",
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Come on, tap {building}!",
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: "Open this order already!",
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: "Stocked! Hit 「Deliver Now」!",
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: "All set—hit 「Deliver」!",
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: "Hit 「Accept」—don’t zone out!",
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: "Accepted! Bring the goods once they’re ready—don’t make me wait!",
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: "Delivered! Hmph, pretty sharp this time—go grab your payout.",
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Just tap {building}.",
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: "Let’s open this order.",
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: "All stocked—「Deliver Now」.",
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: "All ready—tap 「Deliver」.",
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: "Tap 「Accept」—no rush.",
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: "All set, don’t worry! I’ll hold it right here till you’re stocked.",
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: "Delivered! Feels good keeping a promise—your pay’s already in.",
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Let’s peek in {building}!",
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: "Tap 「Fast Forward」 below!",
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: "Hit 「Fast Forward」 to skip!",
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: "Nice and quick! Look how far your lines just jumped ahead!",
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Let’s start with {building}.",
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: "Tap 「Fast Forward」 below.",
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: "Now tap 「Fast Forward」.",
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: "Cleanly done! That’s pushed your production lines well ahead.",
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—come find me!",
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: "Hit 「Expedition」 first!",
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: "Pick 「Outskirts Market」!",
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: "「Auto-load」—super easy!",
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: "All loaded—hit 「Depart」!",
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: "Confirm it—we’re off!",
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: "Hit 「Claim Rewards」!",
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: "Flip over to 「Sell」!",
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: "Slide to pick how many!",
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: "Tap 「Choose Quantity」!",
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: "「Confirm Sell」—love it!",
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: "And we’re off! Back in {time} sharp, not a single coin short!",
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: "Ha, payday! Nothing beats a clean, honest haul like that!",
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: "Deal! Fair and square—bring more my way anytime!",
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—right here.",
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: "Flip to 「Expedition」.",
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: "Try 「Outskirts Market」.",
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: "「Auto-load」—leave it to me.",
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: "All packed—tap 「Depart」.",
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: "Confirm, and on the road!",
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: "「Claim Rewards」—payday!",
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: "Flip over to 「Sell」.",
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: "Slide to pick a count.",
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: "Tap 「Choose Quantity」.",
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: "「Confirm Sell」—deal!",
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: "Cart’s rolling! Back in {time}—no slacking on the road, promise.",
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: "All yours! Go ahead and count—if it’s short a coin, it’s on me.",
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: "Ha, deal! Always a pleasure doing business—swing by again!",
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—come on in!",
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: "Peek at 「Market Prices」.",
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: "Got it? Go ahead and close.",
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Flip over to 「All」.",
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: "That’s the one—「Sell」!",
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: "Pick how many to sell.",
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: "「Confirm Sale」—click, paid!",
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: "Pop 「Details」 open first.",
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: "Set 「Keep in Stock」 here.",
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: "Nice move! Logged it in the books—your Coins are already in.",
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: "Spot on! Enter how many to keep—those won’t get sold by mistake.",
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Please tap {building}.",
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: "Let’s check 「Market Prices」.",
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: "All set? You can close it.",
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Um, switch to 「All」.",
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: "This one—tap 「Sell」.",
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: "Just pick how many here.",
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: "Now tap 「Confirm Sale」.",
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: "Please open 「Details」.",
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: "Set 「Keep in Stock」 here.",
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: "Oh, the sale went through! Your Coins are in your account, safe and sound.",
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: "Right here! Type in how many to keep, and those stay untouched.",
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Ooh, tap {building}!",
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: "Jump to 「Research」!",
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: "Hit 「Research Once」!",
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: "Switch to 「Upgrades」!",
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: "Check 「Ready」—so handy!",
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: "Try 「Offline Limit」 first!",
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: "Tap 「Confirm Upgrade」! The task gives you those points back!",
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: "Whoa, it’s live! I’m dying to see what a difference it makes!",
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: "Ooh, results are in! Let’s draw again as soon as we have points!",
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Let’s tap {building}.",
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: "Head to the 「Research」 tab.",
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: "Hmm, tap 「Research Once」.",
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: "Over to 「Upgrades」 now.",
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: "Check 「Ready」 to filter.",
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: "Let’s see 「Offline Limit」.",
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: "Tap 「Confirm Upgrade」. The task refunds the points you spend.",
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: "Heh, upgrade’s live! We’ll check the numbers later to see it work.",
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: "Hmm, all logged! Save up some more points and we’ll go again.",
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Please tap {building}.",
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: "Check 「Sell Manor」 here.",
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: "Here’s everything you’d earn—please take your time deciding.",
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—let’s go!",
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: "Peek at 「Sell Manor」!",
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: "Look, the quote’s right here! Talk it over with me before you sell!",
      },
    },
    // 夜班机器人一套，全部岗位共用；merchant 与 warehouse 的 amount 同键同文
    robot: {
      // 用途：地图段目标建筑旁小气泡（夜班机器人），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
      building: "Tap {building}.",
      // 用途：生产页点开产线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      open: "Open production line.",
      // 用途：安排按钮一环（夜班机器人），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      assign: "Tap 「{action}」.",
      // 用途：目标品项一环（夜班机器人），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
      choice: "Select 「{item}」.",
      // 用途：改动排产确认窗「改吧」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmPlan: "Tap 「Change It」.",
      // 用途：购买产线按钮一环（夜班机器人），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      buy: "Tap 「{buy}」.",
      // 用途：「选择位置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pick: "Tap 「Pick a spot」.",
      // 用途：「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      place: "Tap 「Place」.",
      // 用途：产线「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      upgrade: "Tap 「Upgrade」.",
      // 用途：产线升级「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmUpgrade: "Tap 「Confirm Upgrade」.",
      // 用途：目标订单卡（打开订单详情）一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openOrder: "Open order.",
      // 用途：订单卡「立即交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliverNow: "Tap 「Deliver Now」.",
      // 用途：订单卡「交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliver: "Tap 「Deliver」.",
      // 用途：订单卡「接受」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accept: "Tap 「Accept」.",
      // 用途：生产页页脚「加速」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accelerate: "Tap 「Fast Forward」.",
      // 用途：加速弹窗「加速」确认一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmAccelerate: "Tap 「Fast Forward」.",
      // 用途：行脚商「远征」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabExpedition: "Tap 「Expedition」.",
      // 用途：「近郊集市」路线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      route: "Tap 「Outskirts Market」.",
      // 用途：「一键装货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      autoLoad: "Tap 「Auto-load」.",
      // 用途：「出发」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      start: "Tap 「Depart」.",
      // 用途：出发确认弹窗确认按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      startConfirm: "Confirm departure.",
      // 用途：「领取奖励」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      claim: "Tap 「Claim Rewards」.",
      // 用途：行脚商「卖出」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabSell: "Tap 「Sell」.",
      // 用途：行脚商卖出与仓库出售的数量进度条一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      amount: "Drag to set quantity.",
      // 用途：行脚商求购品「选择数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      chooseAmount: "Tap 「Choose Quantity」.",
      // 用途：「确认卖出」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSell: "Tap 「Confirm Sell」.",
      // 用途：仓库「市场行情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      market: "Tap 「Market Prices」.",
      // 用途：行情弹窗关闭按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      closeMarket: "Close market prices.",
      // 用途：仓库「全部」筛选一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterAll: "Tap 「All」.",
      // 用途：目标物品「出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sell: "Tap 「Sell」.",
      // 用途：「确认出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSale: "Tap 「Confirm Sale」.",
      // 用途：仓库物品「详情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      detail: "Tap 「Details」.",
      // 用途：物品详情「留存数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      reserve: "Tap 「Keep in Stock」.",
      // 用途：研究页「研究」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabResearch: "Tap 「Research」.",
      // 用途：研究页「研究一次」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      drawOne: "Tap 「Research Once」.",
      // 用途：研究页「经营改良」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabTech: "Tap 「Upgrades」.",
      // 用途：研究树工具栏「可升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterReady: "Check 「Ready」.",
      // 用途：「代管时长」节点一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      node: "Tap 「Offline Limit」.",
      // 用途：经营改良确认窗「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmTech: "「Confirm Upgrade」. The task refunds it.",
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: "Tap 「Sell Manor」.",
      // 以下为收尾句（夜班机器人），显示在讲解者头顶气泡；上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: "Line started. 「{item}」 ETA {time}. Auto-stored.",
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: "Scheduled. Auto-start when stocked.",
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: "Line built. Next: schedule production.",
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: "Upgrade complete. Output increased.",
      // 用途：订单「接受」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccept: "Order accepted. Deliver when stocked.",
      // 用途：订单「立即交付」或「交付」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDeliver: "Delivered. Reward credited.",
      // 用途：胶囊加速弹窗「加速」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccelerate: "Fast Forward complete. Lines advanced.",
      // 用途：远征出发确认成功后的收尾句（夜班机器人），{time} 商队剩余时间｜上限：固定部分全角 22，最多 4 行
      doneStart: "Caravan departed. Return in {time}.",
      // 用途：远征「领取奖励」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneClaim: "Proceeds credited.",
      // 用途：行脚商「确认卖出」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSell: "Trade complete.",
      // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSale: "Sale complete. Coins credited.",
      // 用途：点开「留存数量」后在留存面板上方说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneReserve: "Enter quantity to keep.",
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: "Upgrade applied.",
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: "Research result logged.",
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: "Quote displayed. Review, then decide.",
    },
  },
};
