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
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，最多 4 行
    body: "The 「{lesson}」 lesson won’t be offered again. Are you sure?",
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
    // 用途：课 commerce 课名｜上限：全角 6／半角 12
    commerce: "Commerce",
    // 用途：课 house 课名｜上限：全角 6／半角 12
    house: "First Home",
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: "This field’s bare. Shall we plant it?",
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: "Let’s pick seeds together at the Field." },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: "Why waste good land? Want to learn to sow?",
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: "Let’s see what to grow at the Field." },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Idle field detected. Load sowing guide?",
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Field." },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: "We have supplies and a free slot! Ready?",
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: "Follow me to the Materials Workshop!" },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: "We’ve got supplies. Shall we start a batch?",
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: "I’ll guide you at the Materials Workshop." },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Materials Slot ready. Load startup guide?",
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Materials Workshop." },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: "100 Research Points! Want to try a draw?",
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: "Let’s see what 「Research」 turns up!" },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: "Enough Research Points! Shall I show you?",
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: "Let’s try a draw in 「Research」 and see." },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "100 Research Points. Load research guide?",
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Research." },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: "We have supplies. Want to make a product?",
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: "Come to the Workshop with clean hands." },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: "Stock’s ready! Want a lesson in my craft?",
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: "I’ll show you recipes at the Workshop!" },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Workshop Slot ready. Load startup guide?",
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Workshop." },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: "A new order! Need help accepting it?",
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: "Hmph, keep up! The Order Center’s here." },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: "A new order’s in. Shall we take it?",
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: "Let’s read it over at the Order Center." },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: "New order. Load acceptance guide?",
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Order Center." },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: "I checked twice! Want help delivering?",
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: "To the Order Center! Don’t keep them waiting!" },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: "We’ve got it all. Shall we deliver?",
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: "Let’s double-check at the Order Center." },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: "Order ready. Load delivery guide?",
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Order Center." },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: "We can afford a field upgrade. Try it?",
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: "Let’s find a plot to upgrade at the Field." },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: "Want to upgrade a field for a bigger crop?",
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: "Let’s check costs over at the Field." },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Coins sufficient. Load field upgrade guide?",
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Field." },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: "Ooh, animals! Can I help pick our first?",
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: "Hurry to Livestock! Let’s make a home!" },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: "Want to pick a breed with me?",
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: "Follow me to Livestock. We’ll take our time." },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Livestock available. Load care guide?",
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Livestock." },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: "Want me to show you how to raise fish?",
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: "Let’s go—race you to the Fishery!" },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: "Hey, ready to run a pond of your own?",
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: "I’ll share my tricks at the Fishery." },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Fishery available. Load fish farming guide?",
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Fishery." },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: "…We can mine now. Want some company?",
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: "…I’ll show you the way to the Mine." },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: "We can mine now. Need help picking ore?",
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: "Let’s check the tunnels at the Mine first." },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Mining available. Load mining guide?",
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Mine." },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: "Want to speed up lines with Time Capsules?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: "Let’s see what we can speed up in {place}!" },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: "Need a hand using your Time Capsules?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: "Let’s see how to speed things up in {place}." },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "100 Time Capsules. Load Fast Forward guide?",
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: "Follow the guide to {place}." },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: "Stock’s ready! Off to Outskirts Market?",
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: "Swing by my stall! Let’s load up!" },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: "Send some goods off to earn a few Coins?",
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: "Let’s load the cart by my stall." },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: "Outskirts Market ready. Load route guide?",
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: "Caravan’s back! Want help getting paid?",
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: "Your pay’s waiting at my stall!" },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: "Our caravan’s back. Shall we count Coins?",
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: "Let’s count the Coins at my stall." },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: "Caravan returned. Load reward claim guide?",
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: "You’ve got what I’m buying! Wanna trade?",
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: "Come by my stall for a straight quote!" },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: "You’ve got what I need. Care to sell?",
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: "We’ll check the price at my stall." },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Wanted goods in stock. Load selling guide?",
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Traveling Merchant." },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: "Prices are up! Want to sell some stock?",
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: "I’ll show you what’s up at the Warehouse!" },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: "Um… a price went up. Want help selling?",
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: "Come to the Warehouse. I know the spot." },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Prices up on stock. Load market guide?",
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to the Warehouse." },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: "Advanced Research Points! Try an upgrade?",
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: "Come see 「Upgrades」 in 「Research」!" },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: "Spend Advanced Research Points to upgrade?",
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: "Let’s check 「Upgrades」 in 「Research」." },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Advanced Research Points ready. Load guide?",
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Research." },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: "Check your offer in Advanced Research Points?",
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: "See this run’s offer in 「Management」." },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: "How many Advanced Research Points if we sell?",
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: "Let’s plan our next run in 「Management」!" },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Manor sale grants Advanced Research Points. Load guide?",
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Management." },
    },
    commerceBuild: {
      // 用途：商业课建店询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: "Ding-a-ling! Ready to build 「Raw Market」?",
        // 用途：商业课建店引导句（蜜可）｜上限：全角 24
        lead: "Come to 「Commerce」—let’s open 「Raw Market」!" },
      // 用途：商业课建店询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: "We’re ready for 「Raw Market」. Shall I guide you?",
        // 用途：商业课建店引导句（克洛）｜上限：全角 24
        lead: "Let’s head to 「Commerce」 and build 「Raw Market」." },
      // 用途：商业课建店询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Shop construction available. Load build guide?",
        // 用途：商业课建店引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Commerce." },
    },
    commerceRestock: {
      // 用途：商业课补货询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: "The shelves are bare! Want me to show you restocking?",
        // 用途：商业课补货引导句（蜜可）｜上限：全角 24
        lead: "Follow me to 「Commerce」—let’s pack those shelves!" },
      // 用途：商业课补货询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: "Your shop shelves are empty. Shall we stock them?",
        // 用途：商业课补货引导句（克洛）｜上限：全角 24
        lead: "Let’s go to 「Commerce」 and manage the stock." },
      // 用途：商业课补货询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Built shop detected. Load restock guide?",
        // 用途：商业课补货引导句（夜班机器人）｜上限：全角 24
        lead: "Follow the guide to Commerce." },
    },
    houseBuy: {
      // 用途：购屋安家课买房阶段询问句（建造女管理员妮娅）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: "Enough Platinum Coins! Ready to build your first cabin with me?",
        // 用途：购屋安家课买房阶段引导句（妮娅）｜上限：全角 24
        lead: "Tap 「Build」 at bottom right—let’s raise a 「Tiny cabin」!" },
      // 用途：购屋安家课买房阶段询问句（建造男管理员赫曼）｜上限：全角 24
      male: { ask: "You’ve got enough Platinum Coins. Shall we build a 「Tiny cabin」?",
        // 用途：购屋安家课买房阶段引导句（赫曼）｜上限：全角 24
        lead: "Tap 「Build」 and let’s set down a warm little home together." },
      // 用途：购屋安家课买房阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "1,000 Platinum Coins reached. Load housing guide?",
        // 用途：购屋安家课买房阶段引导句（夜班机器人）｜上限：全角 24
        lead: "Target: Build. Follow guide to place a Tiny cabin." },
    },
    houseEnter: {
      // 用途：购屋安家课大地图进屋阶段询问句（建造女管理员妮娅）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: "Your cabin’s up! Ready to cast an interior spell inside?",
        // 用途：购屋安家课大地图进屋阶段引导句（妮娅）｜上限：全角 24
        lead: "Tap your new cabin—let’s make the inside shine!" },
      // 用途：购屋安家课大地图进屋阶段询问句（建造男管理员赫曼）｜上限：全角 24
      male: { ask: "The cabin’s all built! Shall we step inside and cozy it up?",
        // 用途：购屋安家课大地图进屋阶段引导句（赫曼）｜上限：全角 24
        lead: "Tap the new cabin to head in. We’ll fix it up step by step." },
      // 用途：购屋安家课大地图进屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Tiny cabin detected. Resume interior decorating guide?",
        // 用途：购屋安家课大地图进屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: "Target: Tiny cabin. Select the house to enter." },
    },
    houseInterior: {
      // 用途：购屋安家课室内续接阶段询问句（建造女管理员妮娅）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: "Your new home isn’t finished yet! Ready to wrap it up?",
        // 用途：购屋安家课室内续接阶段引导句（妮娅）｜上限：全角 24
        lead: "My blueprints are set—let’s finish the trim and furniture!" },
      // 用途：购屋安家课室内续接阶段询问句（建造男管理员赫曼）｜上限：全角 24
      male: { ask: "A few touches left inside. Want me to help finish up?",
        // 用途：购屋安家课室内续接阶段引导句（赫曼）｜上限：全角 24
        lead: "No rush. Let’s finish the trim and furniture one piece at a time." },
      // 用途：购屋安家课室内续接阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: "Incomplete house guide detected. Continue?",
        // 用途：购屋安家课室内续接阶段引导句（夜班机器人）｜上限：全角 24
        lead: "Target: Decorate. Complete remaining finishes and furniture." },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}.",
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: "Let’s open this field.",
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」 here.",
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」.",
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s plant 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Ready? Tap 「Change It」.",
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: "Now tap 「Pick a spot」.",
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: "Right here—tap 「Place」.",
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」 here.",
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "「{item}」 planted! We’ll store the crop in {time}.",
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: "You chose 「{item}」! Now we wait to plant.",
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: "A lovely new field! Let’s plant it.",
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: "Nice! This field will yield more now.",
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Go on, tap {building}.",
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: "Open up this plot.",
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Hit 「{action}」 here.",
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Try 「All」 first.",
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Go with 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Switch? Hit 「Change It」.",
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Hit 「{buy}」 here.",
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: "Tap 「Pick a spot」.",
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: "Good spot—「Place」!",
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Hit 「Upgrade」.",
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "「{item}」 sown! We’ll store the crop in {time}.",
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: "Good seeds! Now we wait to sow them.",
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: "Plot’s ready! Don’t leave it bare.",
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: "Money well spent! This plot yields more.",
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}. Let’s go!",
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: "Pop this slot open!",
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Hit 「{action}」—quick!",
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Try 「All」 again!",
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Grab 「{item}」!",
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Hit 「Change It」 to swap!",
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Hit 「{buy}」 right now!",
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」!",
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: "Good spot! Tap 「Place」.",
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Hit 「Upgrade」—quick!",
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Nice! 「{item}」 in {time}. Supplies keep us going!",
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: "Recipe set! We start when supplies arrive!",
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: "Slot’s in! Time to put it to work!",
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: "Nice! This slot makes more next batch!",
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
        confirmPlan: "To switch, 「Change It」.",
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: "Next, 「Pick a spot」.",
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: "Looks great—「Place」.",
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Just tap 「Upgrade」.",
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "「{item}」 due in {time}. We go on if stocked.",
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: "Good pick! We start once supplies arrive.",
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: "Slot ready! Let’s pick a recipe now.",
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: "Slot upgraded! We’ll make more next batch.",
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
        confirmPlan: "Sure? Tap 「Change It」.",
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: "Ready? Tap 「Place」.",
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」 here.",
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Good. 「{item}」 in {time}. We go on if supplied.",
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: "Recipe set. This slot starts when supplied.",
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: "Slot ready. Pick a recipe, then stock up.",
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: "Slot upgraded. Output rises next batch.",
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—step inside.",
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: "Open it and look close.",
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Go on, hit 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Find recipes in 「All」.",
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s craft 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Ready? Hit 「Change It」.",
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Go on, tap 「{buy}」.",
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: "Right here—「Place」!",
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Hit 「Upgrade」.",
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Hit 「Confirm Upgrade」!",
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Fine work! 「{item}」 in {time}. More if stocked!",
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: "Good recipe! We start once we have supplies.",
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: "New slot! Pick a recipe to practice.",
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: "Nice! Next batch uses more to make more.",
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Ooh, tap {building}!",
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: "Let’s peek inside!",
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Quick, tap 「{action}」!",
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」!",
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s raise 「{item}」!",
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Tap 「Change It」 to swap!",
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Quick, tap 「{buy}」!",
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」!",
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: "Right here—「Place」!",
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Quick, tap 「Upgrade」!",
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」!",
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "Yay, we’re raising 「{item}」! We collect in {time}!",
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: "Great pick! I’ll help raise them!",
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: "New pen! Let’s pick an animal!",
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: "Pen upgraded! We’ll get more each time!",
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
        confirmPlan: "Switch? Tap 「Change It」.",
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Just tap 「{buy}」.",
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: "Nice and comfy—「Place」.",
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "「{item}」 it is. We’ll have a harvest in {time}.",
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: "Breed chosen. I’ll look after ’em.",
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: "Pen’s ready. Go pick a breed.",
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: "Good job. Our pen gives us more now.",
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—let’s go!",
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: "Open this pond!",
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Hit 「{action}」 and go!",
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，代入后最多 2 行
        filterAll: "Hit 「All」—quick!",
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Go with 「{item}」!",
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Hit 「Change It」 to swap!",
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Hit 「{buy}」 right now!",
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」!",
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: "Prime spot—「Place」!",
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Hit 「Upgrade」!",
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Hit 「Confirm Upgrade」!",
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "All set! I’ll net 「{item}」 in {time}!",
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: "Fish picked! Leave the rest to me!",
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: "New pond! Let’s get fish in there!",
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: "Pond upgraded! We’ll net more fish!",
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}. Follow me!",
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: "Open this pond.",
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Go on, tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Flip back to 「All」.",
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Let’s go with 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Ready? Tap 「Change It」.",
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Come on, tap 「{buy}」.",
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: "Happy? Tap 「Place」.",
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Tap 「Upgrade」.",
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "「{item}」 it is! I’ll haul the net in {time}.",
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: "Nice pick! I’ll mind the fish.",
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: "Pond ready! Let’s find some tenants.",
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: "Worth it! We’ll net more each time!",
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "…Tap {building} to go in.",
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: "Open this mine.",
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Just tap 「{action}」.",
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch back to 「All」.",
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "…Let’s pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Sure? Tap 「Change It」.",
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: "…Tap 「Place」 here.",
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: "…Tap 「Upgrade」.",
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "…We’re mining. 「{item}」 goes in stock in {time}.",
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: "We’ve picked the ore. Now we wait.",
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: "…The mine’s ready. Choose an ore.",
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: "…Good. The mine yields more each time.",
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building} to head in.",
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: "Open this mine first.",
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: "Tap 「{action}」 here.",
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Switch to 「All」 first.",
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: "Go ahead—pick 「{item}」.",
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: "Check, then 「Change It」.",
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: "Tap 「{buy}」 here.",
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: "Now 「Pick a spot」.",
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: "Ready? Tap 「Place」.",
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: "Check 「Upgrade」 costs.",
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: "Tap 「Confirm Upgrade」.",
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: "We’re mining 「{item}」. It’s in stock in {time}.",
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: "Ore chosen. Get ready to mine.",
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: "Mine ready. Choose ore before going in.",
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: "Good. Each load brings more ore now.",
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Come on, tap {building}!",
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: "Open this order already!",
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: "Ready? 「Deliver Now」!",
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: "All set—hit 「Deliver」!",
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: "Hey, hit 「Accept」!",
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: "You took the order! Deliver when stocked!",
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: "Fast delivery! Your pay’s in, of course!",
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Just tap {building}.",
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: "Let’s open this order.",
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: "Tap 「Deliver Now」.",
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: "All ready—tap 「Deliver」.",
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: "Tap 「Accept」—no rush.",
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: "Order accepted. Deliver when stock’s ready.",
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: "You delivered as promised. You’re paid.",
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Let’s peek in {building}!",
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: "Tap 「Fast Forward」!",
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: "Hit 「Fast Forward」!",
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: "Great! All lines of this type moved ahead!",
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building} first.",
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: "Tap 「Fast Forward」.",
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: "Now tap 「Fast Forward」.",
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: "The capsules sped up all lines of this type.",
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—come find me!",
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: "Hit 「Expedition」 first!",
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: "Tap 「Outskirts Market」!",
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: "Hit 「Auto-load」!",
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: "All loaded—hit 「Depart」!",
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: "Tap 「Confirm」 to go!",
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: "Hit 「Claim Rewards」!",
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: "Flip over to 「Sell」!",
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: "Slide to pick how many!",
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: "Tap 「Choose Quantity」!",
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: "Check the price and tap!",
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: "Caravan’s off! Claim pay on return in {time}!",
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: "You got paid! Worth the trip, right?",
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: "Deal! I’ll take the goods. You get Coins!",
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—right here.",
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: "Flip to 「Expedition」.",
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: "Try 「Outskirts Market」.",
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: "Tap 「Auto-load」.",
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: "All packed—tap 「Depart」.",
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: "Tap 「Confirm」 to go.",
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: "「Claim Rewards」—payday!",
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: "Flip over to 「Sell」.",
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: "Slide to pick a count.",
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: "Tap 「Choose Quantity」.",
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: "Fair price? Tap here.",
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: "Our caravan’s due back in {time}. Claim pay then.",
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: "Your pay’s in. Care to count it?",
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: "Deal! I’ve got the goods. Count your Coins!",
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—come on in!",
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: "Peek at 「Market Prices」.",
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: "Got it? Close it.",
        // 用途：行情弹窗「涨价」页签一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        tabRising: "Switch to 「Rising」.",
        // 用途：行情弹窗今日涨价板目标物品卡片一环（薇珀），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: "Tap 「{item}」—have a look!",
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Flip over to 「All」.",
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: "That’s the one—「Sell」!",
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: "Pick how many to sell.",
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: "Hit 「Confirm Sale」!",
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: "Tap 「Details」 first.",
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: "Tap 「Keep in Stock」.",
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: "Sold! Your Coins are in the books!",
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: "Choose how many to keep and tap 「Save」!",
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Please tap {building}.",
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: "Tap 「Market Prices」.",
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: "All set? Close it.",
        // 用途：行情弹窗「涨价」页签一环（米昂）｜上限：固定部分全角 12，最多 2 行
        tabRising: "Um, open 「Rising」.",
        // 用途：行情弹窗今日涨价板目标物品卡片一环（米昂），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: "Tap the 「{item}」 card.",
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: "Back to 「All」.",
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: "This one—tap 「Sell」.",
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: "Just pick how many here.",
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: "Now tap 「Confirm Sale」.",
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: "Please open 「Details」.",
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: "Tap 「Keep in Stock」.",
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: "Sold! Your Coins are safely in.",
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: "Reserve’s open. Enter 1+ and tap 「Save」.",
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
        node: "Tap 「Offline Limit」!",
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: "Tap 「Confirm Upgrade」!",
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: "Longer care! +15 Advanced Research Points!",
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: "Results are in! Let’s save up to try again!",
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Let’s tap {building}.",
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: "Tap 「Research」.",
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: "Tap 「Research Once」.",
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: "Over to 「Upgrades」 now.",
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: "Check 「Ready」 to filter.",
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: "See 「Offline Limit」.",
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: "Tap 「Confirm Upgrade」.",
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: "More time. +15 Advanced Research Points.",
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: "I logged the result. Let’s save up to retry.",
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Please tap {building}.",
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: "Check 「Sell Manor」 here.",
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: "Here’s the offer. Take time to decide.",
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—let’s go!",
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: "Peek at 「Sell Manor」!",
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: "Our offer’s in! Check what carries over!",
      },
    },
    commerce: {
      female: {
        // 用途：地图段商业楼建筑旁小气泡（蜜可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Tap {building}—let’s go!",
        // 用途：商业页未建商店「前往建造」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: "Tap 「Go Build」 here!",
        // 用途：地图摆放商店「确认放置」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commercePlace: "Great spot—tap 「Place」!",
        // 用途：商店放置成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: "Awesome, your shop’s up! Stock it up and watch Coins roll in!",
        // 用途：商业页已建商店「查看商店」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: "Tap 「View Shop」!",
        // 用途：单店详情「一键补货」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: "Hit 「Quick Restock」!",
        // 用途：商店补货成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: "Awesome job! Just sit back—your shop auto-sells top-priced goods every minute and brings in Coins!",
        // 用途：单店详情库存或营销升级一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: "Upgrade 「Storage」 or 「Marketing」!",
        // 用途：商店升级成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: "Nice upgrade! Bigger shelves and brisker sales ahead!",
      },
      male: {
        // 用途：地图段商业楼建筑旁小气泡（克洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: "Let’s open {building}.",
        // 用途：商业页未建商店「前往建造」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: "Tap 「Go Build」 here.",
        // 用途：地图摆放商店「确认放置」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commercePlace: "Confirm with 「Place」.",
        // 用途：商店放置成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: "Your shop is built. Next, open it and stock your goods.",
        // 用途：商业页已建商店「查看商店」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: "Tap 「View Shop」.",
        // 用途：单店详情「一键补货」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: "Use 「Quick Restock」.",
        // 用途：商店补货成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: "Well done. Now simply wait—your shop auto-sells top-priced goods every minute and earns Coins.",
        // 用途：单店详情库存或营销升级一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: "Upgrade 「Storage」 or 「Marketing」.",
        // 用途：商店升级成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: "Upgrade complete. Your capacity or sales rate has risen.",
      },
    },
    construction: {
      female: {
        // 用途：大地图右下「建造」入口一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openBuild: "Tap 「Build」 down right!",
        // 用途：建造菜单「房屋」页签一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tabHouse: "Switch to 「Houses」.",
        // 用途：建造菜单「独栋单间」卡片一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        pickCabin: "Pick 「Tiny cabin」!",
        // 用途：大地图摆放房屋确认一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        placeCabin: "Pick a spot, tap 「Confirm」!",
        // 用途：大地图点选新建小屋一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapCabin: "Tap your new cabin.",
        // 用途：房屋屋顶气泡「进入」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        enterCabin: "Tap 「Enter」 to head in!",
        // 用途：房屋室内右下「装修」入口一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openDecorate: "Tap 「Decorate」 down right!",
        // 用途：室内装修抽屉分类页签一环（妮娅），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: "Switch to 「{tab}」.",
        // 用途：室内地板／墙面／门材质卡片一环（妮娅），{item} 为材质或门名称｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: "Pick 「{item}」!",
        // 用途：点选室内目标房间铺设材质一环（妮娅），{room} 为房间名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: "Tap 「{room}」 to apply!",
        // 用途：点选室内卫浴内门预览一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapDoor: "Tap bath door to preview.",
        // 用途：内饰材质或内门确认生效一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: "Tap 「Confirm」 to apply!",
        // 用途：装修抽屉目标家具卡片一环（妮娅），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: "Select 「{item}」!",
        // 用途：家具摆放旋转贴墙一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: "Tap 「Rotate」 to face wall.",
        // 用途：家具摆放确认落位一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: "Tap 「Confirm」 to place!",
        // 用途：小屋落成命名并收到 2,200 铂金币装修金后的转场句（妮娅，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        chapterEnter: "Ta-da! Your cabin’s up and 2,200 Platinum Coins are in! Let’s head inside!",
        // 用途：首次进入独栋单间室内的欢迎转场句（妮娅，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        chapterWelcome: "2,200 Platinum Coins cover trim and all essentials! Start with floor, wall, and door.",
        // 用途：完成 3 项内饰后的卫浴章节转场句（妮娅，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        chapterWashroom: "Clean layout and crisp colors—worthy of my star plans! Next up, the Washroom.",
        // 用途：完成卫浴 4 件后的起居区章节转场句（妮娅，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        chapterStudio: "All four bath pieces set and spotless! Now let’s make the Studio feel cozy!",
        // 用途：安家课程结课夸奖第 1 句（妮娅，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        doneHouse1: "Bed, stove, table, bath, and lights look amazing! H-hey, stop staring—I’m not bragging!",
        // 用途：安家课程结课夸奖第 2 句（妮娅，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        doneHouse2: "1,000 Platinum Coins earned! Tweak lights, swap colors, or add a grand villa anytime!",
      },
      male: {
        // 用途：大地图右下「建造」入口一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openBuild: "Tap 「Build」 at bottom right.",
        // 用途：建造菜单「房屋」页签一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tabHouse: "Switch to 「Houses」.",
        // 用途：建造菜单「独栋单间」卡片一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        pickCabin: "Choose 「Tiny cabin」.",
        // 用途：大地图摆放房屋确认一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        placeCabin: "Pick a spot and 「Confirm」.",
        // 用途：大地图点选新建小屋一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapCabin: "Tap your new cabin.",
        // 用途：房屋屋顶气泡「进入」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        enterCabin: "Tap 「Enter」 to step in.",
        // 用途：房屋室内右下「装修」入口一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openDecorate: "Tap 「Decorate」 down right.",
        // 用途：室内装修抽屉分类页签一环（赫曼），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: "Switch to 「{tab}」.",
        // 用途：室内地板／墙面／门材质卡片一环（赫曼），{item} 为材质或门名称｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: "Let’s pick 「{item}」.",
        // 用途：点选室内目标房间铺设材质一环（赫曼），{room} 为房间名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: "Tap 「{room}」 to apply.",
        // 用途：点选室内卫浴内门预览一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapDoor: "Tap the bath door to preview.",
        // 用途：内饰材质或内门确认生效一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: "Tap 「Confirm」 to set it.",
        // 用途：装修抽屉目标家具卡片一环（赫曼），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: "Choose 「{item}」.",
        // 用途：家具摆放旋转贴墙一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: "Tap 「Rotate」 against wall.",
        // 用途：家具摆放确认落位一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: "Tap 「Confirm」 to place.",
        // 用途：小屋落成命名并收到 2,200 铂金币装修金后的转场句（赫曼，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        chapterEnter: "Sturdy little cabin! Your 2,200 Platinum Coins arrived too—let’s step inside.",
        // 用途：首次进入独栋单间室内的欢迎转场句（赫曼，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        chapterWelcome: "2,200 Platinum Coins cover finishes and essentials. Let’s start with floor, wall, and door.",
        // 用途：完成 3 项内饰后的卫浴章节转场句（赫曼，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        chapterWashroom: "Neat zoning and warm tones—looks right at home. Next, let’s furnish the Washroom.",
        // 用途：完成卫浴 4 件后的起居区章节转场句（赫曼，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        chapterStudio: "All four bath fixtures are in and tidy. Now let’s make the Studio warm and cozy!",
        // 用途：安家课程结课夸奖第 1 句（赫曼，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        doneHouse1: "Bed, stove, table, bath, and lights look so cozy—even my pocket bunny can’t look away.",
        // 用途：安家课程结课夸奖第 2 句（赫曼，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
        doneHouse2: "Congrats on your home and 1,000 Platinum Coins! Adjust lights, style, or build a villa anytime.",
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
      confirmPlan: "Check, then 「Change It」.",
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
      // 用途：行情弹窗「涨价」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabRising: "Tap 「Rising」.",
      // 用途：行情弹窗今日涨价板目标物品卡片一环（夜班机器人），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
      marketItem: "Tap 「{item}」.",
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
      confirmTech: "Tap 「Confirm Upgrade」.",
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: "Tap 「Sell Manor」.",
      // 用途：商业页未建商店「前往建造」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceBuild: "Tap 「Go Build」.",
      // 用途：地图摆放商店「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commercePlace: "Tap 「Place」.",
      // 用途：商业页已建商店「查看商店」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceOpen: "Tap 「View Shop」.",
      // 用途：单店详情「一键补货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceRestock: "Tap 「Quick Restock」.",
      // 用途：单店详情库存或营销升级一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceUpgrade: "Tap 「Upgrade」.",
      // 以下为收尾句（夜班机器人），显示在讲解者头顶气泡；上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: "「{item}」 selected. Storage ETA {time}.",
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: "Scheduled. Batch not yet started.",
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: "Line built. Next: schedule production.",
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: "Upgraded. Higher yield on future batches.",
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
      doneReserve: "Set quantity above 0. Press 「Save」.",
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: "Offline Limit extended. Task awards 15 Advanced Research Points.",
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: "Research result logged.",
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: "Quote displayed. Review before selling.",
      // 用途：商店放置成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceBuild: "Shop built. Next: open and restock.",
      // 用途：商店补货成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceRestock: "Restock complete. No action needed. Shop auto-sells top-priced goods every minute. Await Coins.",
      // 用途：商店升级成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceUpgrade: "Shop upgraded. Capacity or speed increased.",
      // 用途：大地图右下「建造」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openBuild: "Tap 「Build」.",
      // 用途：建造菜单「房屋」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabHouse: "Switch to 「Houses」.",
      // 用途：建造菜单「独栋单间」卡片一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pickCabin: "Select 「Tiny cabin」.",
      // 用途：大地图摆放房屋确认一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      placeCabin: "Pick plot, tap 「Confirm」.",
      // 用途：大地图点选新建小屋一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapCabin: "Select new cabin.",
      // 用途：房屋屋顶气泡「进入」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      enterCabin: "Tap 「Enter」.",
      // 用途：房屋室内右下「装修」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openDecorate: "Tap 「Decorate」.",
      // 用途：室内装修抽屉分类页签一环（夜班机器人），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
      tabDecor: "Switch to 「{tab}」.",
      // 用途：室内地板／墙面／门材质卡片一环（夜班机器人），{item} 为材质或门名称｜上限：固定部分全角 12，代入后最多 2 行
      pickSurface: "Select 「{item}」.",
      // 用途：点选室内目标房间铺设材质一环（夜班机器人），{room} 为房间名｜上限：固定部分全角 12，代入后最多 2 行
      tapRoom: "Tap 「{room}」 to apply.",
      // 用途：点选室内卫浴内门预览一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapDoor: "Tap interior door to preview.",
      // 用途：内饰材质或内门确认生效一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSurface: "Tap 「Confirm」.",
      // 用途：装修抽屉目标家具卡片一环（夜班机器人），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
      pickFurniture: "Select 「{item}」.",
      // 用途：家具摆放旋转贴墙一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      rotateFurniture: "Tap 「Rotate」 to align.",
      // 用途：家具摆放确认落位一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmFurniture: "Tap 「Confirm」.",
      // 用途：小屋落成命名并收到 2,200 铂金币装修金后的转场句（夜班机器人，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
      chapterEnter: "Tiny cabin placed. 2,200 Platinum Coins credited. Next: enter interior.",
      // 用途：首次进入独栋单间室内的欢迎转场句（夜班机器人，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
      chapterWelcome: "Interior loaded. 2,200 Platinum Coins cover surfaces and essentials. Begin with surfaces.",
      // 用途：完成 3 项内饰后的卫浴章节转场句（夜班机器人，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
      chapterWashroom: "Three surface types applied. Dry/wet zoning verified. Next: furnish Washroom.",
      // 用途：完成卫浴 4 件后的起居区章节转场句（夜班机器人，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
      chapterStudio: "Four bath fixtures installed. Check passed. Next: furnish Studio area.",
      // 用途：安家课程结课夸奖第 1 句（夜班机器人，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
      doneHouse1: "All living essentials and dual ceiling lights installed. Comfort and style rating: Optimal.",
      // 用途：安家课程结课夸奖第 2 句（夜班机器人，头顶气泡）｜上限：全角 30，每行全角 17／半角 32，最多 4 行
      doneHouse2: "Guide complete. 1,000 Platinum Coins awarded. Customize lights, decor, or add villas anytime.",
    },
  },
};
