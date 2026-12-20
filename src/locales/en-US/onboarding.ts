// 英文（美国用语，面向所有英语用户）语言包：新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Hey, welcome to the Manor! I’m Luffy, your Task Manager—let’s get this place thriving together!',
      'Honestly, it’s super easy to pick up: grow crops, process goods, sell or fill orders, then upgrade!',
      'I’ve pinned your to-dos on the board marked 「Tasks」. Come on, let’s go take a look!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Welcome to the Manor! I’m Vino, your Task Manager—I’ll help keep everything running smoothly.',
      'The flow’s pretty clear: grow raw materials, craft goods, earn Coins from sales or orders, then expand.',
      'I’ve lined up your tasks in order on the 「Tasks」 board. Mind heading over for a quick look?',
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
      'Here’s your task list! Just take the starter tasks in order—no rush, every single one pays out a reward.',
      'Tap buttons like 「Go to Field」 to jump right there. Stuck on anything? Just tap 「？」 and ask me!',
      'Alright, let’s kick things off with the first one!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Right, here’s your task list. I’ve ordered the starter tasks step by step, and each one grants a reward.',
      'Tap buttons like 「Go to Field」 to head straight over, or tap 「？」 anytime you’re unsure what to do.',
      'Shall we get started on the first one?',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Order Plan puts your lines right to work on an order—accept one, then tap 「Order Plan」!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Order Plan dedicates lines to one order. Accept it first, then tap 「Order Plan」 on the card.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Challenge Orders ask for brand-new goods and pay big—your first win even drops Time Capsules!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Challenge Orders want new products and pay well—finishing your first even awards Time Capsules.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Expeditions haul Warehouse goods far off to sell—and bring back Coins and Research Points!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Expeditions ship Warehouse stock to distant buyers and bring back Coins and Research Points.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "The Traveling Merchant carries rare finds and buys our goods—drop by once the stall opens!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "The Traveling Merchant sells rare goods and buys ours too. Once they open up, go make a trade.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Warehouse prices shift every day! Sell whatever’s trending up to pocket some extra Coins.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Warehouse prices change daily. Keep an eye on rising items—selling those pays off best.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Giving gifts builds affinity! The closer everyone gets to you, the bigger the help they’ll pitch in.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Giving gifts raises affinity—as everyone warms up to you, they’ll be able to help out even more.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Give someone a gift today and they’ll bring you one tomorrow. If their affinity goes up by at least 300 today, they’ll toss in Time Capsules too!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Anyone you give a gift to today will bring you one tomorrow. If they gain at least 300 affinity today, they’ll include Time Capsules too.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Time Capsules fast-forward a whole facility type at once—saves time and still stocks everything!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Use Time Capsules to fast-forward an entire facility type—every batch still settles into stock.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Balloon crates drift over the Map now and then—tap ’em when you spot ’em for little surprises!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Balloon crates float across the Map every so often—give one a quick tap for a small gift inside.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Everything starts in the soil! Let’s harvest a batch of Wheat first so we’ve got something to work with.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s start with the basics—head to the Field and harvest some Wheat. Plenty of recipes rely on it.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mill that Wheat into Flour and its value jumps right up! That’s our very first real step in the Materials Workshop.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Next, let’s mill Wheat into Flour. Processing raw stock in the Materials Workshop is what adds real value.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Flour can go even further! Spend Research Points to research once and learn Bagged Country Bread so we can bake.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'With Flour ready, we can move to products. Research once with Research Points to unlock Bagged Country Bread.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bake Flour into Bagged Country Bread at the Workshop—it sells way better! Run this loop once and you’ll be a pro.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bake Bagged Country Bread in the Workshop. Once you run the whole chain from Field to goods, everything clicks.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'An order’s count and payout lock in the moment it shows up—grab one you like and deliver the full batch!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Actually, order counts and rewards lock in once posted. Pick one that suits you and deliver the full amount.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Goods sitting in storage don’t pay the bills—sell ’em for Coins so we can keep expanding and upgrading!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Selling goods turns stock into Coins—that’s where most of our funding for expansions and upgrades comes from.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'One more field means one more harvest! Everything’s gonna need materials soon, so let’s grab another plot early.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Adding another field boosts raw output right away. Demand will only grow, so expanding early is the smart move.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrade a field and every harvest brings in way more! Honestly, mixing upgrades in beats just buying land.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Upgrading a field raises its yield per batch. Pairing upgrades with new plots is a solid way to scale up.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You can only do so much with just Wheat. Research once more to unlock Sugarcane and open up new options!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Right now Wheat’s our only crop. Let’s research once more to unlock Sugarcane and add a second raw material.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Got Sugarcane unlocked? Awesome—clear a field and plant it! More ingredients mean way more goods we can make.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Now that Sugarcane’s unlocked, let’s get it into a field. More raw crops let us branch into more products.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Set Keep in Stock and workshops won’t touch that stash—like holding back Wheat so it doesn’t all turn into Flour!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Set Keep in Stock so both workshops skip that portion. Keep some Wheat back, and it won’t all get milled away.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'One Materials Slot only handles one batch at a time—add a second and we’ll have two going smoothly together!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A single Materials Slot only runs one batch at a time. Adding a second lets us run two in parallel—much easier.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Same deal with Workshop Slots! Add a second one to make two goods at once and keep shipments rolling.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Workshop Slots work the same way. Having two lets us craft two products at once and speeds up turnaround.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrading a slot raises both inputs and output per batch—just remember, it kicks in on the next batch!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Upgrading a slot increases inputs and output together. Just note it takes effect starting with the next batch.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Having more recipes means we’re not stuck making one thing! Research when you can and work up to three.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s gather three product recipes through research. A wider lineup gives us much better flexibility.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Wait till you see a level 10 field’s harvest—it really takes the pressure off both workshops!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Try getting a field up to level 10. Output per batch jumps noticeably, easing supply pressure on both workshops.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'The Catalog tracks all the cool stuff you’ve unlocked. Hit 20 entries and our Manor’s options really open up!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The Catalog logs every item you unlock automatically. Reach 20 entries, and we’ll have plenty more to work with.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'It’s not just farming here—we can raise animals too! Build a pen first to kick off our Livestock line.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Livestock opens up a whole new raw material line. Let’s build our first pen to get things underway.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pen’s all built! Now let it produce your first Livestock item—it counts once it hits the Warehouse.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Now that the pen’s ready, let’s get it running. This wraps up as soon as the first item reaches the Warehouse.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'One pen only raises one kind of animal—build another so we can bring in a new Livestock supply!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Each pen holds one breed at a time. Adding a second expands both our Livestock volume and variety.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pens upgrade just like fields—higher levels mean bigger batches! Let’s bump one up to level 5.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Just like fields, upgrading a pen boosts output per batch. Let’s set a neat goal and bring it to level 5.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Livestock goods are worth way more once processed! Toss a batch into the Materials Workshop and see.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Livestock materials earn much more once processed. Mind making one Livestock intermediate in the Materials Workshop?',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Why stop on land when the water’s full of great harvests too? Build a fishery and let’s liven up the docks!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fisheries are another key raw material line. Let’s build our first pond and get the water side set up.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Fishery’s all set! Hang tight and wait for your very first catch to land in the Warehouse.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The fishery’s ready to go. Once your first fish finishes up and reaches the Warehouse, we’re all set.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s add a second fishery! That’ll boost both our catch and the fish species we can raise.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Adding a second fishery gives us much more breathing room for both output and fish variety.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Fisheries yield more per batch as they level up too! Come on, let’s upgrade one to level 5.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Upgrading a fishery increases each batch’s yield as well. Let’s steadily bring it up to level 5.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Send some fish through the Materials Workshop and watch their value jump! Go process a batch.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fishery materials also gain value when processed. Head to the Materials Workshop and make one batch.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hey, there’s real treasure underground too! Build a mine and we’ll have ore coming in.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mining is our fourth raw material line. Let’s build our first mine and get underground supply connected.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mine’s all ready to roll! Just wait for that first cartload of ore to make it safely into the Warehouse.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The mine’s ready to run. As soon as the first batch of ore reaches the Warehouse, this task’s complete.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s dig a second mine! More mines mean more ore and more minerals to work with.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Building a second mine expands both our ore output and the range of minerals we can extract.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrading a mine pulls up more ore every batch! Let’s bump one up to level 5 first.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Higher mine levels bring up more ore per batch. Let’s take one to level 5 and see the boost.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Raw ore needs a run through the Materials Workshop before finished goods can use it—go make a batch!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ore has to be processed before later recipes can use it. Let’s make one Mining intermediate in the Materials Workshop.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pick any mixed good at the Workshop that blends at least two industries, and craft one into stock!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Make and stock any mixed product in the Workshop—just check that its recipe uses at least two industries.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Once this run’s output value is high enough, sell the Manor for Advanced Research Points—next run flies by!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hit the output target and you can sell the Manor. Advanced Research Points buy permanent upgrades that stick around.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Permanent upgrades bought with Advanced Research Points stay even after you sell the Manor—go try one!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Permanent upgrades carry across every run, so getting started early pays off. Let’s pick one and upgrade a level.',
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
      female: 'Oh, you’ll need an animal breed before buying a pen! Research a few times on the Research page for a chance to unlock one.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'We’ll need to unlock a breed through research before buying a pen. Try researching a few times on the Research page.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You’ll need a fish species before buying a fishery! Research a few times on the Research page for a chance to unlock one.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fisheries require an unlocked fish species first. Head to the Research page and research a few times for a chance to get one.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'You’ll need an ore type before buying a mine! Research a few times on the Research page—once one unlocks, we’re digging!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'We can’t buy a mine until we’ve unlocked an ore type. Try researching a few times on the Research page for a chance at one.',
    },
  },
};
