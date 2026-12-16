// 英文（美国用语，面向所有英语用户）语言包：新手引导（src/view/onboarding-text.js）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.js）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Welcome to the Manor! I\'m Luffy, the Task Manager. It\'s good to meet you!',
      'Grow crops, process them into goods, and sell or fill orders. Use what you earn to expand and upgrade.',
      'I posted what needs doing on the board marked 「Tasks」. Take a look!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Welcome. I\'m Vino, the Task Manager. I organize the work here.',
      'Grow, process, and make goods. Earn Coins from sales or orders, then expand and upgrade.',
      'Tasks are posted on the board marked 「Tasks」. Review them there first.',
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
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Here\'s the task list! Do the starter tasks in order. Each one comes with a reward.',
      'Tap a button like 「Go to Field」 to head there. Need help with a task? Tap 「？」.',
      'Let\'s start with the first one!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'This is the task list. Complete starter tasks in order to earn each reward.',
      'A button like 「Go to Field」 opens the right page. Tap 「？」 if you need instructions.',
      'Start with the first task.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Scheduling dedicates lines to an order. Accept it, then tap 「Schedule」 on its card.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Want lines just for one order? Accept it and tap 「Schedule」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Challenge Orders need products you haven’t made. They pay well, with Time Capsules on your first success.",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "New products, big rewards. Beat a Challenge Order for the first time to get Time Capsules too.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Expeditions take goods from the Warehouse far away and bring back Coins and Research Points.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Load up for a distant sale. Expeditions bring back Coins and Research Points.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "The Traveling Merchant sells rarities and buys your goods. Try a trade once the shop opens.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "The Traveling Merchant buys and sells. Meet the requirements and make a trade.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Warehouse prices change daily. You earn more selling items whose price went up.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Something goes up every day. Sell it while the price is high.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Gifts raise affinity. The closer you grow, the more each character can help.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Give gifts to raise affinity. Higher affinity means more help.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Give a gift for a return gift tomorrow. Gain 300 affinity that day for Time Capsules too.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Gifts come back the next day. Gain 300 affinity that day and get Time Capsules too.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Time Capsules fast forward all facilities of one type. Their output still goes to the Warehouse.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Capsules speed up one facility type. Goods go into storage as usual.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "As you explore the Map, balloon crates sometimes float by with little gifts inside.",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Watch the Map for floating balloon crates. They’ve got goodies inside.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'It all starts in the field. Harvest a batch of Wheat to have something to process.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'First, harvest a batch of Wheat. It supplies the next steps in production.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Wheat is worth more as Flour. That\'s your first job in the Materials Workshop.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mill Wheat into Flour in the Materials Workshop to increase its value.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Flour can go a step further. Spend Research Points to research once and learn the Bagged Country Bread recipe, then we can bake.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Spend Research Points to research once and unlock the Bagged Country Bread recipe. Production comes next.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Turn Flour into bread in the Workshop and it will sell for more. Then you\'ll know the whole process!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Make Bagged Country Bread from Flour in the Workshop. That completes the chain from raw material to finished goods.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'An order\'s quantity and pay are set when it\'s posted. Pick one you like, then deliver the full amount.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Order quantities and pay are fixed when posted. Accept an order and deliver the full quantity.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sell goods for Coins. That money keeps your expansions and upgrades going.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sell goods to earn Coins for expansions and upgrades.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Another field means another harvest. You\'ll need more materials later, so it\'s worth getting a head start.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Add a field to increase output. Demand for raw materials will keep growing.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrade a field to harvest more each batch. It\'s another good way to grow without buying more land.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Upgrading fields increases output per batch. Buying land also increases total output.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'There\'s only so much you can make from Wheat. Research once more to unlock Sugarcane, a new ingredient.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Wheat is your only crop so far. Research once more to unlock Sugarcane for another raw material.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Now that you have Sugarcane, plant it in a field. A new ingredient means more goods you can make.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Plant the Sugarcane you unlocked. More raw materials let you make more goods.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Set Keep in Stock so workshops leave those supplies alone. Keep some Wheat back and it won\'t all be milled.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Both workshops skip kept stock when starting batches. For example, keep some Wheat so it isn\'t all milled.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Each Materials Slot makes one batch at a time. Add another to get two batches going together.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Each Materials Slot runs one batch at a time. Add a second to process batches in parallel.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The same goes for the Workshop. Another slot lets you make two goods at once and ship more.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Add a second Workshop Slot to make two different goods in parallel.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrade a slot to use more inputs and make more goods per batch. You\'ll see it next batch!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Slot upgrades increase inputs and output together, starting with the next batch.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'More recipes mean you can make more than one thing. Research a few more times and work up to three.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Draw three product recipes through research for more production options.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'A level 10 field yields a lot more each batch. Both workshops will have more to work with.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Upgrade a field to level 10 to increase batch output and supply both workshops.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The Catalog records your unlocks. Get to 20 and you\'ll have plenty more to work with.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The Catalog counts unlocked items. Unlock 20 to expand your options.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You can raise animals as well as crops. Build a pen to get started with Livestock.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Livestock provides another source of raw materials. Build your first pen.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Now that you have a pen, let it produce its first item. It counts when it reaches the Warehouse.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The task completes when the first Livestock item reaches the Warehouse.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'A pen holds one kind of animal. Build another to raise a different kind.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Each pen raises one kind of animal at a time. A second pen adds capacity and variety.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pens work like fields. Higher levels mean more per batch. Try upgrading to level 5.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Higher pen levels increase output per batch. The target is level 5.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Livestock goods sell for more after processing. Make one batch in the Materials Workshop.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Process a Livestock material into an intermediate item in the Materials Workshop.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You can harvest from the water, too. Build a fishery to get started.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A fishery adds a source of raw materials. Build your first one.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The fishery is ready. Wait for your first fish to reach the Warehouse.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The task completes when the first fish reaches the Warehouse.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Add another fishery for more fish and a greater variety.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A second fishery increases capacity and variety.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrading a fishery gives you more fish per batch. Try level 5.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Higher fishery levels increase output per batch. The target is level 5.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The Materials Workshop can turn fish into something worth more. Give it a try.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Process a Fishery material into an intermediate item in the Materials Workshop.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'There\'s treasure underground, too. Build a mine to start bringing it up.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mining is the fourth source of raw materials. Build your first mine.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The mine is ready. Wait for the first cartload to make it to the Warehouse.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The task completes when the first Mining item reaches the Warehouse.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dig another mine to increase output and get different minerals.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A second mine increases Mining capacity and variety.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrading a mine gives you more per batch. Start with level 5.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Higher mine levels increase output per batch. The target is level 5.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ore goes to the Materials Workshop before you can use it in finished goods. Start with one batch.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Process a Mining material into an intermediate item in the Materials Workshop.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Try making and stocking any mixed good in the Workshop. The recipe uses materials from two or more industries.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Make and stock any mixed good in the Workshop. Its recipe uses materials from at least two industries.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Once you\'ve produced enough value, sell the Manor for Advanced Research Points to get a faster start next time.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Meet the production value target and sell the Manor. Spend the Advanced Research Points on upgrades that carry over.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Spend Advanced Research Points on permanent upgrades that stay after you sell the Manor. Try one now!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Permanent upgrades carry over. Purchase a level with Advanced Research Points.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The Manor runs while you\'re away. Upgrade offline management to keep it running longer.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Offline production is limited by management time. Upgrade it to extend that time.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You can buy a pen once you have a breed to raise. Research a few times on the Research page for a chance to unlock one!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Animal breeds are unlocked by research. No pen can be bought before that. Research a few times for a chance to unlock one.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You can buy a fishery once you have a fish species. Research a few times on the Research page for a chance to unlock one!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fish species are unlocked by research. No fishery can be bought before that. Research a few times for a chance to unlock one.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You can buy a mine once you have an ore type. Research a few times on the Research page for a chance to unlock one!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ore types are unlocked by research. No mine can be bought before that. Research a few times for a chance to unlock one.',
    },
  },
};
