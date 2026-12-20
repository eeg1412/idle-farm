// 英文（美国用语，面向所有英语用户）语言包：新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Hey, welcome to the Manor! I’m Luffy, your Task Manager—let’s get this place thriving together!',
      'Grow Wheat, mill it into Flour and bake bread. Sell it or fill orders to pay for more land and upgrades!',
      'Your to-do list’s on the board. See the 「Tasks」 sign? Let’s take a look!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Welcome to the Manor. I’m Vino, your Task Manager. Let’s decide what to tackle first together.',
      'Mill Wheat into Flour in the Materials Workshop. Bake bread in the Workshop. Sales and orders pay for land and upgrades.',
      'I’ve listed everything in order. Please start at the board marked 「Tasks」.',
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
      'Tap 「Go to Field」 on the task card to get there. If you’re stuck, tap 「？」 to ask me!',
      'Alright, let’s kick things off with the first one!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Here’s your task list. I’ve put the starter tasks in order. You’ll earn a reward for each one you finish.',
      'For example, tap 「Go to Field」 on a task card to get there. If you’re unsure what to do, tap 「？」 and ask me.',
      'Shall we get started on the first one?',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Accepted an order? Tap 「Order Plan」 to see the lines!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "After accepting, check 「Order Plan」, then 「Confirm Schedule」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "First 「Challenge Order」 filled per product? Time Capsules!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Fill a 「Challenge Order」 for Time Capsules once per product.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Pick a route, load up and go! 「Claim Rewards」 on return!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Choose a route and load up. Tap 「Claim Rewards」 on return.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Buy or sell with the Traveling Merchant. Either counts!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Make one trade with the Traveling Merchant. Buy or sell.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Prices shift daily. Sell when they’re up for extra Coins!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Sell 「Rising」 stock under 「Market Prices」 in the Warehouse.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Pick a gift from a wish list for extra affinity!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Gifts build affinity. Check their wishes before choosing.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Pick up their return gift the next day! Gain 300+ affinity with them on gift day and you might get Time Capsules too!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Claim the return gift the next day. It may include Time Capsules if you gained 300+ affinity with that person on gift day.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Use Time Capsules to 「Fast Forward」 a whole line type!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tap 「Fast Forward」 to speed a line type with Time Capsules.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Spot a balloon crate on the Map? Tap it for a surprise!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tap a passing balloon crate on the Map for a small gift.",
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
      male: 'Next we need Flour. Pick the Flour recipe in the Materials Workshop to mill your Wheat.',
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
      female: 'Check the count and pay first! Stocked? Tap 「Deliver」 on accepted orders, 「Deliver Now」 on new ones.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Check the count and pay. Once stocked, tap 「Deliver」 for accepted orders or 「Deliver Now」 for unaccepted ones.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '「Sell」 some stock at the Warehouse! Order deliveries count too. Use the Coins for land and upgrades!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Selling a unit at the Warehouse or delivering an order counts as a shipment. The Coins can fund expansion.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'One more field means one more harvest! Everything’s gonna need materials soon, so let’s grab another plot early.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'An extra field gives us room for another crop. Let’s add one before we need more materials.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Upgrade a field and every harvest brings in way more! Honestly, mixing upgrades in beats just buying land.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Upgrading a field raises its yield per batch. Pairing upgrades with new plots is a solid way to scale up.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Want to grow Sugarcane? Try 「Research」! It comes right after Bagged Country Bread.',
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
      female: 'One Materials Slot only handles one batch at a time—add a second and we’ll have two going smoothly together!',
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
      female: 'Having more recipes means we’re not stuck making one thing! Research when you can and work up to three.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Let’s research until we have three product recipes. Each new product we unlock counts.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Get a field to level 10! Bigger harvests help us supply both workshops.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Try getting a field up to level 10. Output per batch jumps noticeably, easing supply pressure on both workshops.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Want more Catalog entries? Try 「Research」! Each new unlock gets logged. Let’s aim for 20.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'The Catalog lists unlocked items. If we have fewer than 20, let’s try 「Research」 again.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'It’s not just farming here—we can raise animals too! Build a pen first to kick off our Livestock line.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Livestock opens up a whole new raw material line. Let’s build our first pen to get things underway.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tap 「Raise」 in the pen. Once your first harvest reaches the Warehouse, you’re done!',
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
      male: 'Just like fields, upgrading a pen boosts output per batch. Let’s set a neat goal and bring it to level 5.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s process some Livestock goods at the Materials Workshop! How about making Liquid Whole Eggs from Eggs?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Choose a Livestock recipe in the Materials Workshop. For instance, Eggs can become Liquid Whole Eggs.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Why stop on land when the water’s full of great harvests too? Build a fishery and let’s liven up the docks!',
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
      male: 'Upgrading a fishery increases each batch’s yield as well. Let’s steadily bring it up to level 5.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Let’s try a Fishery recipe at the Materials Workshop! How about turning Crucian Carp into Minced Crucian Carp?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Choose a Fishery recipe in the Materials Workshop. For example, use Crucian Carp to make Minced Crucian Carp.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hey, there’s real treasure underground too! Build a mine and we’ll have ore coming in.',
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
      female: 'Got ore in stock? Let’s try a Mining recipe in the Materials Workshop!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Pick a Mining recipe in the Materials Workshop and make one batch of intermediate goods.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pick any mixed good at the Workshop that blends at least two industries, and craft one into stock!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Make and stock any mixed product in the Workshop—just check that its recipe uses at least two industries.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Check total output value. Finish the main starter tasks to 「Sell Manor」. See what carries over first!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Check total output value and sale count. Main starter tasks unlock 「Sell Manor」. Review rewards and resets first.',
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
