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
      female: { ask: "The field’s empty. Want a sowing lesson?",
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: "Come to the Field. Let’s sow our first crop." },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: "Empty land’s a waste. Want to learn to sow?",
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: "Follow me to the Field." },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Idle field detected. Load sowing guide?",
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Field." },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: "Free slot, stock ready. Want a demo?",
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: "Let’s go to the Materials Workshop." },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: "Stock’s in. Need a Materials Workshop demo?",
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: "Materials Workshop first. We’ll go slowly." },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Materials Slot ready. Load startup guide?",
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Materials Workshop." },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: "100 Research Points! Try a Research draw?",
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: "Come to Research! Let’s draw once!" },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: "Research Points ready for one draw. Steps?",
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: "Come to Research. I’ll explain." },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "100 Research Points. Load research guide?",
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Research." },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: "Supplies ready. Want a Workshop lesson?",
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: "Come to the Workshop. Clean hands first." },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: "All set. Want to learn to make goods?",
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: "Come to the Workshop. I’ll teach you well." },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Workshop Slot ready. Load startup guide?",
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Workshop." },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: "Hey, new order! Need help accepting it?",
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: "Keep up. Here’s the Order Center." },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: "New order. Shall I show you how to accept?",
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: "Follow me. The Order Center’s this way." },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: "New order. Load acceptance guide?",
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Order Center." },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: "That order’s ready. Need a delivery lesson?",
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: "Keep up. Here’s the Order Center." },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: "An order’s ready. Want help delivering it?",
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: "Follow me. The Order Center’s this way." },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: "Order ready. Load delivery guide?",
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Order Center." },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: "Saved enough! Want a field upgrade lesson?",
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: "Come to the Field. Start with this one." },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: "Got the Coins. Want to learn field upgrades?",
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: "Follow me to the Field." },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Coins sufficient. Load field upgrade guide?",
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Field." },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: "We can raise livestock! Want help starting?",
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: "Quick, come to Livestock!" },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: "Want a hand with your first livestock?",
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: "No rush. Follow me to Livestock." },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Livestock available. Load care guide?",
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Livestock." },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: "Fish time! Need help with your first pond?",
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: "Keep up! Off to the Fishery!" },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: "Fry waiting! Need help with your first pond?",
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: "Let’s talk at the Fishery." },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Fishery available. Load fish farming guide?",
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Fishery." },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: "…We can mine. Need help?",
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: "To the Mine." },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: "Mining’s open. Need help getting started?",
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: "Go to the Mine. Follow each step." },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Mining available. Load mining guide?",
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Mine." },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: "Time Capsules speed up work. Want a demo?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: "Let’s look at {place} first." },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: "Time Capsules ready. Want a walkthrough?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: "Please follow me to {place}." },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "100 Time Capsules. Load Fast Forward guide?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: "Follow the guide to {place}." },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: "Got a load for Outskirts Market. Want tips?",
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: "Come load up here and hit the road!" },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: "Goods can’t walk. Want an expedition lesson?",
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: "Follow me. We’ll load up at my stall." },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: "Outskirts Market ready. Load route guide?",
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: "Caravan’s back! Need help getting paid?",
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: "Come collect your pay here." },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: "Back safe and sound. Need help cashing in?",
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: "Come on, let’s count the money." },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: "Caravan returned. Load reward claim guide?",
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: "I buy what you have. Want to learn to sell?",
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: "Come sell to me at my stall." },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: "You’ve got what I want. Need selling tips?",
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: "Come on over. Let’s talk price." },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Wanted goods in stock. Load selling guide?",
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: "Some prices rose today. Want selling tips?",
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: "Come to the Warehouse. I’ll show you." },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: "Um… prices went up. Need help selling?",
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: "Please… come to the Warehouse." },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Prices up on stock. Load market guide?",
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Warehouse." },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: "Advanced Research Points! Try Upgrades?",
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: "Come to Research! I can’t wait!" },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: "Advanced Research Points. Need upgrade tips?",
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: "Come to Research. Follow each step." },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Advanced Research Points ready. Load guide?",
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Research." },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: "Selling now earns Advanced Research Points. Want a look?",
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: "Please follow me to Management." },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: "This run can sell for Advanced Research Points. See?",
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: "Let’s talk it over at Management." },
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
        building: "Let’s tap {building}.",
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: "Tap this field.",
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」 here.",
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」.",
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s sow 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "It’s OK—tap 「Change It」.",
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: "Nice spot. 「Place」.",
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "OK! 「Confirm Upgrade」.",
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Sown! 「{item}」 is ready in {time}, then stored.",
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: "「{item}」 waits for supplies, then starts.",
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: "New field’s ready. Let’s sow it next.",
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: "All done. It’ll yield a bit more now.",
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: "Open this field.",
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Back to 「All」.",
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Sow 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」.",
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: "Tap 「Pick a spot」.",
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: "Here. 「Place」.",
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」.",
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Planted. 「{item}」 ready in {time}. Auto-stored.",
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: "Queued. It starts when supplies arrive.",
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: "Land’s bought. Don’t waste it—sow it.",
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: "Money well spent. More per harvest now.",
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}, quick!",
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: "Open it!",
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "「{action}」, quick!",
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: "「All」, quick.",
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "「Change It」, quick.",
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: "「Pick a spot」.",
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: "Fine. 「Place」.",
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—done",
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Go! 「{item}」 in {time}, then more if stock lasts.",
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: "Queued. Starts the moment stock arrives.",
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: "New slot’s in. Put it to work, quick.",
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: "Done. More output now.",
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: "Open this slot first.",
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Now tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Try 「All」 first.",
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Just pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Just tap 「Change It」.",
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: "Tap 「Pick a spot」.",
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: "「Place」 it here.",
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Now 「Confirm Upgrade」.",
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Good. 「{item}」 in {time}, repeating while stocked.",
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: "Recipe’s set. It’ll start once stocked.",
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: "New slot’s in. Next, pick it a recipe.",
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded. Each batch makes a bit more.",
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: "Open this slot.",
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Back to 「All」.",
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」.",
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: "Tap 「Pick a spot」.",
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: "Clean spot. 「Place」.",
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」.",
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Begun. 「{item}」 in {time}, continuing if stocked.",
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: "Recipe chosen. Supplies in, it starts.",
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: "New slot, wiped clean. Pick a recipe.",
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded. Bigger batches from now on.",
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building} to enter.",
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: "Open it. Look closely.",
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: "「All」—see it all.",
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Make 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "「Change It」. Commit.",
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: "Tap 「Pick a spot」.",
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: "Right here. 「Place」.",
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—nice",
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Good form. 「{item}」 in {time}, nonstop if stocked.",
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: "Recipe set. Stock in, work begins.",
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: "New slot. Craft needs a bench—use it.",
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded. Good benches make fine work.",
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}!",
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: "Open it and see!",
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」!",
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Back to 「All」!",
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Pick 「{item}」!",
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」!",
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」!",
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」!",
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: "Here! 「Place」!",
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」!",
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—yay!",
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Yay, it’s set! Harvest 「{item}」 in {time}!",
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: "Queued! It starts as soon as it’s ready!",
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: "New pen’s up! Let’s get critters in it!",
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded! More space, more yield!",
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Just tap {building}.",
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: "Take a look inside.",
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Just tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Just switch to 「All」.",
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s raise 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Just tap 「Change It」.",
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: "Tap 「Pick a spot」.",
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: "Nice spot. 「Place」.",
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」. No rush.",
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "All set. 「{item}」 is ready in {time}. No rush.",
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: "Queued. It’ll start itself. Just wait.",
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: "Pen’s up. Just pick an animal for it.",
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded. Roomier pen, a bit more yield.",
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}! Go!",
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: "Open it!",
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "「{action}」, quick!",
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: "「All」, quick!",
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Pick 「{item}」!",
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "「Change It」—go!",
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」!",
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: "「Pick a spot」!",
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: "Great spot! 「Place」!",
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」!",
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—yes!",
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Stocked! Net 「{item}」 in {time}. Race you!",
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: "Queued! All in, and it’s off at once!",
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: "Pond’s dug! Add fry—no empty ponds!",
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded! No pond out-yields this one!",
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Hop aboard! Tap {building}.",
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: "Check the water here.",
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」.",
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Go with 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」. No harm.",
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: "Lucky spot. 「Place」.",
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」—set.",
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Fry’s in! Haul 「{item}」 in {time}. Don’t drool.",
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: "Queued. All in, it starts. Grab a drink.",
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: "Pond’s done. Needs tenants—add some fry.",
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded. Fancy pond—the fish are smug.",
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: "Open it.",
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: "「All」.",
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "…「Change It」.",
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: "Tap 「Pick a spot」.",
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: "…「Place」.",
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "「Confirm Upgrade」.",
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "…Started. In {time}, 「{item}」.",
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: "…Queued. Starts when ready.",
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: "…Mine’s done. Start mining.",
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: "…Upgraded. More output.",
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building} to enter.",
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: "Open details first.",
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch to 「All」.",
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Check, then 「Change It」.",
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」.",
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: "Tap 「Pick a spot」.",
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: "All clear. 「Place」.",
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "OK? 「Confirm Upgrade」.",
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Mining started. 「{item}」 in {time}, auto-stored.",
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: "Queued. Starts automatically once ready.",
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: "Built. Lamps, rails OK. Assign mining.",
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: "Upgraded. Output increased.",
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}. Hurry.",
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: "Open this order. Now.",
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: "Ready! 「Deliver Now」.",
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: "Ready! 「Deliver」 now.",
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: "「Accept」. Ship when ready!",
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: "Accepted. Bring it all. Don’t dawdle.",
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: "Delivered. Hmph, not bad. Take your pay.",
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Just tap {building}.",
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: "Open this order first.",
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: "Ready. 「Deliver Now」.",
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: "Ready. Tap 「Deliver」.",
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: "「Accept」. Ship when ready.",
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: "Accepted. I’ll hold it till you deliver.",
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: "Delivered. A promise kept. Pay’s in.",
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Let’s tap {building}.",
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: "「Fast Forward」 below.",
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: "Tap 「Fast Forward」.",
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: "Fast-forwarded! Progress jumped ahead.",
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Please tap {building}.",
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: "「Fast Forward」 below.",
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: "Set. 「Fast Forward」.",
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: "Complete. Production has moved ahead.",
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: "「Expedition」 first.",
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: "「Outskirts Market」!",
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: "Easy! Tap 「Auto-load」.",
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: "Loaded! 「Depart」!",
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: "Confirm and go!",
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: "Tap 「Claim Rewards」.",
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: "Switch to 「Sell」.",
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: "Drag to set quantity.",
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: "Tap 「Choose Quantity」.",
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: "「Confirm Sell」. Nice!",
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: "Off we go! Back in {time}, every coin paid.",
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: "Paid! That’s how a good run goes.",
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: "Deal! Fair price. Got more? Come to me.",
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: "Open 「Expedition」.",
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: "「Outskirts Market」.",
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: "「Auto-load」. I got it.",
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: "All set. 「Depart」.",
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: "Confirm. Off we go.",
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: "「Claim Rewards」. Paid!",
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: "Go to 「Sell」.",
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: "Drag to set quantity.",
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: "Tap 「Choose Quantity」.",
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: "「Confirm Sell」. Deal.",
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: "On the road. Back in {time}—no slacking.",
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: "Paid. Count it; if short, I’ll cover it.",
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: "Deal. A pleasure. Come again.",
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: "Check 「Market Prices」.",
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: "Done? Close it.",
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch to 「All」.",
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: "This one. Tap 「Sell」.",
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: "Pick how many to sell.",
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: "「Confirm Sale」. Paid!",
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: "Tap 「Details」 first.",
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: "Set 「Keep in Stock」.",
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: "Sold. Logged it. Coins are in.",
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: "Set how many to keep. Those won’t sell.",
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "P-please tap {building}.",
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: "See… 「Market Prices」.",
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: "Done? Just… close it.",
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: "S-switch to 「All」.",
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: "This… tap 「Sell」.",
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: "P-pick how many.",
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: "「Confirm Sale」… Done.",
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: "P-please, 「Details」.",
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: "Set… 「Keep in Stock」.",
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: "S-sold… Coins are in now.",
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: "Um… just enter how many to keep here.",
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Quick, tap {building}!",
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: "Switch to 「Research」!",
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: "Tap 「Research Once」!",
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: "Switch to 「Upgrades」.",
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: "Check 「Ready」. Easy!",
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: "「Offline Limit」 first!",
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: "「Confirm Upgrade」—the task refunds it!",
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: "Upgrade live! I can’t wait to see it!",
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: "Results in! Save up points and go again!",
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: "Open the 「Research」 tab.",
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: "Tap 「Research Once」.",
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: "Open 「Upgrades」.",
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: "Filter by 「Ready」.",
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: "See 「Offline Limit」.",
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: "「Confirm Upgrade」. The task refunds it.",
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: "Upgrade applied. We’ll judge it by data.",
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: "Logged. Gather points to research again.",
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Please tap {building}.",
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: "See your offer here.",
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: "All you’d get is here. Decide with care.",
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}. Let’s go.",
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: "Tap here for a quote.",
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: "Quote’s here. Selling? Talk to me first.",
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
