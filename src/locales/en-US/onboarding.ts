// 英文（美国用语，面向所有英语用户）语言包：新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  profileWelcome: {
    // 用途：首次打开庄园资料设定弹窗顶层叠放的欢迎语，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Hey, welcome to Idle Manor! I’m Luffy, your Task Manager—let’s get this place thriving together!',
      'Before we start, fill in your names and pick your look in 「Manor Profile」 right here!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Welcome to Idle Manor. I’m Vino, your Task Manager. Let’s decide what to tackle first together.',
      'Before we begin, set your names and look in 「Manor Profile」 right in front of you.',
    ],
  },
  // 新庄园开场的继承询问，只在支持云存档的版本出现，接在 profileWelcome 第一句（代工机为 robotProfileWelcome.greeting）之后。
  // robot 为夜班代工机播报。「同步码」与 cloudSave.code.title 用词一致。
  inherit: {
    // 用途：询问气泡台词下方左键，作为新玩家继续开场（两键并排，每键文字区约 122px，15px 字，单行，超宽等比缩小）｜上限：全角 8／半角 14
    newPlayer: 'New Player',
    // 用途：询问气泡台词下方右键，打开同步码输入框（尺寸同左键）｜上限：全角 8／半角 14
    inherit: 'Transfer Save',
    ask: {
      // 用途：询问玩家是否已有庄园（女声，头顶气泡，下方有两个按钮，「」内与两个按钮逐字一致）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'First time here? Pick 「New Player」! Already got a manor elsewhere? 「Transfer Save」 brings it over.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'If you’re new here, choose 「New Player」. If you already have a manor, choose 「Transfer Save」.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Query: existing manor? If yes, select 「Transfer Save」. If no, select 「New Player」.',
    },
    done: {
      // 用途：继承存档成功、新庄园显示后，确认已经继承（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Welcome back! Your manor made it over safely, with everything from your last cloud save!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Welcome back. Your save has been transferred, and I’ve checked your last cloud progress. It’s all here.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Transfer complete. Cloud save loaded. Welcome back.',
    },
    failed: {
      notFound: {
        // 用途：同步码没有对应的云存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Oh no, I couldn’t find a manor for that sync code. Let’s check it again for a typo!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'I couldn’t find a manor for this sync code. Mind checking it again? One character may be off.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Manor not found. Verify sync code.',
      },
      network: {
        // 用途：断网、超时或请求失败，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'I can’t get online, so I can’t reach your manor yet. Check your connection and let’s try again!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'The connection didn’t go through, so I can’t reach your manor yet. Please check your network, then we’ll try again.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Network connection failed. Check network and retry.',
      },
      outdated: {
        // 用途：本机游戏版本低于云端存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Your manor was saved in a newer version, and this one’s still old. Refresh the page first, then let’s bring it over!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Your manor was saved in a newer version of the game than this one. Mind refreshing the page, then trying again?',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Game version outdated. Refresh page and retry.',
      },
      unavailable: {
        // 用途：云端停用、繁忙或存档无法读取，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'The cloud can’t fetch your manor right now. No rush, let’s try again in a little while!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'The cloud can’t retrieve your manor at the moment. Let’s try again a little later.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Cloud temporarily unable to read manor. Retry later.',
      },
    },
  },
  robotProfileWelcome: {
    greeting: {
      // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Night shift unit Kernel online. Welcome to Idle Manor.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Night shift unit Gauge online. Welcome to Idle Manor.',
    },
    // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第二句，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      '「Manor Profile」 entry required before setup. Set names and owner appearance first.',
    ],
  },
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Awesome, your Manor Profile is all set! Now let’s get straight to work.',
      'Let’s grow Wheat, mill it into Flour and bake bread. Sales and orders will pay for land and upgrades!',
      'Your to-do list’s on the board. See the 「Tasks」 sign? Let’s take a look!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Your Manor Profile is on file. Let’s get down to business and start running the Manor.',
      'Grow Wheat, mill it into Flour in the Materials Workshop, then bake bread in the Workshop. Sales and orders fund upgrades.',
      'I’ve put everything in order. Let’s check the board marked 「Tasks」 together.',
    ],
  },
  robotIntro: {
    greeting: {
      // 用途：代工机开场白第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kernel online. Night shift tutorial started.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Gauge online. Night shift tutorial started.',
    },
    // 用途：代工机开场白第二句起，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Operations loaded. Grow, process, and make goods. Sell or fill orders to fund expansion and upgrades.',
      'Located the 「Tasks」 board. Go there to read your first task.',
    ],
  },
  // 用途：夜班代工机完成庄园资料录入后的承接开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
  robotPostProfile: [
    'Manor Profile recorded. Operations loaded: grow, process, and make goods, sell or fill orders, then expand and upgrade.',
    'Located the 「Tasks」 board. Go there to read your first task.',
  ],
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Here’s your list! Take the starter tasks in order. You get a reward for each one you finish.',
      'Tap 「Go to Field」 on the task card to get there. If you’re stuck, tap 「？」 to ask me!',
      'Alright, let’s kick things off with the first one!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Here’s your task list. I’ve put the starter tasks in order. You’ll earn a reward for each one you finish.',
      'Tap 「Go to Field」 on the first card to get there. If I’ve missed anything, tap 「？」 and ask me.',
      'Shall we get started on the first one?',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Order accepted? Check 「Order Plan」, then 「Confirm Schedule」!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Accept, review 「Order Plan」, then tap 「Confirm Schedule」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "You earn Research Points and Platinum Coins from a 「Challenge Order」—such a great deal!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Along with Coins, you earn Research Points and Platinum Coins for a 「Challenge Order」.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Pick a route, load up and go! 「Claim Rewards」 on return!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Pick a route, load up and 「Claim Rewards」 on return.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Buy or sell with the Traveling Merchant. Either counts!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Make one trade with the Traveling Merchant. Buy or sell.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Check Warehouse prices. Sell high for extra Coins!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Sell 「Rising」 stock under 「Market Prices」 in the Warehouse.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Who’s getting a gift? Match a wish for extra affinity!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Check their wishes. A match earns more affinity.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Give a gift and check back the next day! If they gained 300+ affinity on gift day, you might get Time Capsules too!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Look for a gift the next day. You may also get Time Capsules if they gained 300+ affinity the day you gave yours.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Use Time Capsules to 「Fast Forward」 a whole line type!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Use Time Capsules to 「Fast Forward」 all lines of one type.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Spot a balloon crate on the Map? Tap it for a surprise!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tap a passing balloon crate on the Map for a small gift.",
    },
    firstShopBuild: {
      // 用途：支线任务 firstShopBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Open 「Commerce」, tap 「Go Build」 on a shop, and place it on the map!",
      // 用途：支线任务 firstShopBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "In 「Commerce」, tap 「Go Build」 on a shop and choose a spot on the map.",
    },
    firstShopRestock: {
      // 用途：支线任务 firstShopRestock「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tap 「View Shop」 in 「Commerce」, then hit 「Quick Restock」 to fill the shelves!",
      // 用途：支线任务 firstShopRestock「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Open a built shop with 「View Shop」 in 「Commerce」 and tap 「Quick Restock」.",
    },
    firstShopSale: {
      // 用途：支线任务 firstShopSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Once stocked, shops sell on their own! Build Parking or Inns to speed up sales.",
      // 用途：支线任务 firstShopSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Stocked shops sell automatically over time. Parking, Inns, and Tents speed them up.",
    },
    firstShopUpgrade: {
      // 用途：支线任务 firstShopUpgrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Spend Platinum Coins in 「Commerce」 to level 「Storage」 or 「Marketing」!",
      // 用途：支线任务 firstShopUpgrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Open a shop in 「Commerce」 and use Platinum Coins to upgrade 「Storage」 or 「Marketing」.",
    },
    firstHouseBuild: {
      // 用途：支线任务 firstHouseBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tap 「Build」 → 「Houses」 on the map, place 「Tiny cabin」, and get Platinum Coins!",
      // 用途：支线任务 firstHouseBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "On the map, open 「Build」 → 「Houses」 and place 「Tiny cabin」 for Platinum Coins.",
    },
    firstHouseSurface: {
      // 用途：支线任务 firstHouseSurface「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Head in, tap 「Decorate」, and unlock & apply new 「Floors」, 「Walls」, and 「Doors」!",
      // 用途：支线任务 firstHouseSurface「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Inside, tap 「Decorate」 to unlock and apply new 「Floors」, 「Walls」, and 「Doors」.",
    },
    firstHouseFurnish: {
      // 用途：支线任务 firstHouseFurnish「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tap 「Decorate」 to add a bed, stove, table, 3 bath items, and 2 ceiling lights!",
      // 用途：支线任务 firstHouseFurnish「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Use 「Decorate」 to place a bed, stove, table, 3 bath items, and 2 ceiling lights.",
    },
    firstHouseComplete: {
      // 用途：支线任务 firstHouseComplete「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Finish all 3 home tasks—buy, style, and furnish—to earn 1,000 Platinum Coins!",
      // 用途：支线任务 firstHouseComplete「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Complete all three home tasks to claim the 1,000 Platinum Coins reward.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s grow Wheat first! It’ll go straight to the Warehouse when ripe, ready to mill into Flour.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s start by planting Wheat. Once the harvest reaches the Warehouse, this task is complete.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Wheat’s in! Let’s mill it into Flour in the Materials Workshop. We’ll need it for bread!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Choose Flour in the Materials Workshop to mill your Wheat. We’ll need that Flour to bake bread in the Workshop.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'We’ve got Flour! Now tap 「Research Once」 in 「Research」 to learn how to make Bagged Country Bread.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Learn the recipe first. With 100 Research Points, tap 「Research Once」 to unlock Bagged Country Bread. Baking comes next.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Time to bake! Pick Bagged Country Bread in the Workshop. Once it’s in stock, it’s ready to ship!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Choose Bagged Country Bread in the Workshop. Once the batch reaches the Warehouse, we can fill orders.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Check the quantity and reward! Got the goods? Tap 「Deliver」 if you’ve accepted or 「Deliver Now」 if you haven’t.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Check the quantity and reward. With enough stock, tap 「Deliver」 if you accepted or 「Deliver Now」 if you didn’t.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '「Sell」 some stock at the Warehouse! Order deliveries count too. Use the Coins for land and upgrades!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Selling a unit at the Warehouse or delivering an order counts as a shipment. The Coins can fund expansion.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'We’ll need plenty of grain for the Materials Workshop. Let’s buy another field!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s buy another field. We can grow more crops and keep the Materials Workshop supplied.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'We can buy land or improve what we have. Let’s get one field to level 2 for a bigger harvest each time!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Pick one field and upgrade it to level 2. You’ll get more from every harvest on that field.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Want to grow Sugarcane? After Bagged Country Bread, one more draw in 「Research」 unlocks the seeds!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s unlock another crop. After learning Bagged Country Bread, tap 「Research Once」 to unlock Sugarcane.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s try a crop besides Wheat! Tap 「Sow」 on an empty field or 「Switch Crop」 to replace Wheat.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Plant a different crop, like Sugarcane. Tap 「Sow」 on a bare field or 「Switch Crop」 on a Wheat field.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Want to save some Wheat from milling? Open its details, set 「Keep in Stock」 and tap 「Save」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Set 「Keep in Stock」 so both workshops use only the surplus. That way you can save some Wheat from milling.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'A Materials Slot can only run one batch at a time. Let’s add another so we can make two things when supplies are ready!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Each Materials Slot handles one batch at a time. Add a second and supply both to run two batches at once.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s add a Workshop Slot too! We can make two different products at once.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Add a Workshop Slot. With enough materials, two slots can run two batches side by side.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bring a Materials Slot or Workshop Slot to level 2! Next batch, we’ll make more and need more materials.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Raise a Materials Slot or Workshop Slot to level 2. From the next batch on, output and material needs both rise.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s give the Workshop more to make! Keep researching until we have three product recipes.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s research until we have three product recipes. Each new product we unlock counts.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Get a field to level 10! Bigger harvests help us supply both workshops.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Raise one field to level 10. Each harvest will give us more to supply both workshops.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Want more Catalog entries? Try 「Research」! Each new unlock gets logged. Let’s aim for 20.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The Catalog lists unlocked items. If we have fewer than 20, let’s try 「Research」 again.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Want to raise some animals? Let’s buy a pen first!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s buy a pen so we can raise animals. That’ll give us a way to get Eggs for the Materials Workshop.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tap 「Raise」 in the pen and pick a breed. Once the first batch reaches the Warehouse, you’re done!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Choose a breed in the pen first. The task ends when the first batch reaches the Warehouse.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s buy another pen! Then we can raise two different breeds side by side.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A pen holds one breed at a time. Buy another to raise two breeds at once.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pens upgrade just like fields—higher levels mean bigger batches! Let’s bump one up to level 5.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s raise one pen to level 5. As with fields, each upgrade gives us more per batch.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s process some Livestock goods at the Materials Workshop! How about making Liquid Whole Eggs from Eggs?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Make one batch with a Livestock recipe in the Materials Workshop. We could turn Eggs into Liquid Whole Eggs.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'We can get a good harvest from the water too! Let’s buy a fishery and pick a fish to raise.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s buy a fishery first. Choose a fish species to start raising it.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tap 「Raise」 in the Fishery and pick a species. Your catch will go straight into storage!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Select a fish species first. This task ends when the first batch reaches the Warehouse.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s add another pond! We can raise two batches at once, even different species!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Buy another fishery to raise two batches at once. Choose a species for each pond.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Fisheries yield more per batch as they level up too! Come on, let’s upgrade one to level 5.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Each level gives us more fish per batch. Let’s bring one fishery to level 5 for now.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s try a Fishery recipe at the Materials Workshop! How about turning Crucian Carp into Minced Crucian Carp?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Choose a Fishery recipe in the Materials Workshop. For example, use Crucian Carp to make Minced Crucian Carp.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s buy a mine. Then we can get our own ore for the Materials Workshop!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s buy a mine first. Choose an ore type to start mining.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tap 「Mine」 and pick an ore type. Then wait for the first cartload to reach the Warehouse!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Choose an ore to mine. Once the first batch reaches the Warehouse, this task is complete.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s add a second mine! Then we can mine two batches at once.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Buy another mine. That lets us choose an ore for each mine and work both at once.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrading a mine pulls up more ore every batch! Let’s bump one up to level 5 first.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Higher mine levels bring up more ore per batch. Let’s take one to level 5 and see the boost.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s pick a Mining recipe in the Materials Workshop and try making a batch with our ore!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Choose a Mining recipe in the Materials Workshop. You only need to make one batch.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s make a product in the Workshop with materials from at least two industries. It counts once it’s in stock!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Pick a Workshop recipe that uses materials from at least two industries. Make one product and wait for it to reach storage.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The main starter tasks unlock 「Sell Manor」. This task also counts total output value. Check what carries over first!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Main starter tasks unlock 「Sell Manor」. This task counts Manor sales and total output value. Check rewards and resets first.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Permanent upgrades bought with Advanced Research Points stay even after you sell the Manor—go try one!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Spend Advanced Research Points to raise a permanent upgrade by one level. You’ll keep it when you sell the Manor.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The Manor keeps humming while you’re away! Upgrade Offline Limit so we can look after things even longer.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Offline production runs up to your Offline Limit. Upgrade it, and we can keep things running longer while you’re out.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You’ll need a breed before buying a pen! Try 「Research」 a few times to unlock one.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Before buying a pen, we need an animal breed. Try 「Research」 a few times for a chance to unlock one.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'No pond till we unlock a fish species! Try 「Research」 and see what turns up!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s try 「Research」 first. Once we unlock a fish species we can buy a fishery.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Try 「Research」 a few times! We can buy a mine once we unlock an ore type.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'We need an ore type before we can buy a mine. Try 「Research」 a few times for a chance to unlock one.',
    },
  },
};
