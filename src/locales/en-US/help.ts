// US English help text for English players in all regions.
// 「」内为按钮或页面名称，界面按「」自动标红；译文中按钮名称须与对应按钮文字一致，并保留可识别的引号。
// 「管理员气泡」：320 逻辑像素竖屏下管理员横幅气泡，文字宽约 165px，基准 14px 字，3 行内放下，超出整体缩小字号；
// 单行约全角 11／半角 21，故正文上限写作「多行，单段建议全角 33 以内（管理员气泡）」。
// 参数：{slot} 为「第 N 个 设施」短语（见 format.slot）；{name}、{item} 为物品名；{purchase}、{button} 为按钮名；
// {place} 为设施名或页面名；{target} 为目标等级；{what} 为扩建对象（addMore）或研究可解锁的对象类别（见 research.targets）；{minutes}、{left} 为已格式化数字；{branch} 为来源分类名；
// {next} 为下一项任务的完整引导句；{text} 为引导正文。
export default {
  format: {
    // 用途：引导句中的工位序号短语，{index} 为序号，{place} 为设施名，如「第2个料坊位」｜上限：全角 8／半角 14
    slot: '{place} {index}',
  },
  // 用途：引导句中的设施名称，按设施种类 C 田地／L 畜牧／F 鱼塘／M 矿洞／I 料坊／P 工房｜上限：全角 4／半角 8
  places: { C: 'Field', L: 'Livestock Pen', F: 'Fishery', M: 'Mine', I: 'Materials Slot', P: 'Workshop Slot' },
  // 用途：引导句中引用的购置按钮名称，须与各生产页购置按钮文字一致｜上限：全角 6／半角 12
  purchases: { C: 'Buy Land', L: 'Buy Pen', F: 'Buy Fishery', M: 'Buy Mine', I: 'Add Materials Slot', P: 'Add Workshop Slot' },
  // 用途：扩建引导中的扩建对象（田地、料坊、工房）｜上限：全角 6／半角 12
  additions: { C: 'a field', I: 'a materials slot', P: 'a workshop slot' },
  // 用途：引导句中引用的空位排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  assignments: { C: 'Sow', L: 'Raise', F: 'Raise', M: 'Mine', I: 'Choose Recipe', P: 'Choose Recipe' },
  // 用途：引导句中引用的更换排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  replacements: { C: 'Switch Crop', L: 'Switch Breed', F: 'Switch Breed', M: 'Switch Ore', I: 'Switch Recipe', P: 'Switch Recipe' },
  buttons: {
    // 用途：引导句中引用的「批量管理」按钮名称，须与生产页按钮文字一致｜上限：全角 5／半角 10
    batchManage: 'Batch Manage',
    // 用途：工位缺料提示中引用的「查看来源」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    viewSource: 'View Source',
    // 用途：工位闲置提示中引用的「选择配方」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    chooseRecipe: 'Choose Recipe',
  },
  emphasis: {
    // 用途：买卖未开放提示中额外标红的词，须与行脚商页买入／卖出条件卡标题（merchant.gate.title）一致｜上限：全角 6／半角 12
    merchantConditions: "Trading Requirements",
  },
  // 用途：田地／畜牧／鱼塘／矿洞页尚无设施时提示中额外标红的词（未出现在正文中的词不显示）｜上限：每项全角 6／半角 12
  facilityEmphasis: {
    field: ['Buy Land', 'sow the seeds', 'seeds in the ground', 'add a field'],
    livestock: ['Buy Pen', 'pick an animal', 'the right animal', 'Build an animal pen', 'add a pen'],
    fish: ['Buy Fishery', 'pick a fish', 'fish species', 'Build a pond', 'add a pond'],
    mine: ['Buy Mine', 'pick an ore', 'ore type', 'buy a mine', 'get a mine ready'],
  },
  // 排产、购置、升级引导。robot 为夜班代工机器人（男女共用）；其余按角色与性别。
  // 缺少的条目由代码按固定规则回退（addMore 用本角色 buy，其他用 tasks 同性别），各语言保持与简体中文相同的键集合。
  production: {
    robot: {
      // 用途：机器人·尚无生产位置时的购置引导（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buy: 'No production site detected. Select 「{purchase}」, review the cost, then press 「Confirm Purchase」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'This goal requires another site. Select 「{purchase}」, review the cost, then press 「Confirm Purchase」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Expansion target: {what}. Select 「{purchase}」, review the cost, then press 「Confirm Purchase」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Funds insufficient. 「Sell」 stock in the Warehouse, then return to 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Upgrade funds insufficient. 「Sell」 stock in the Warehouse, then open 「Batch Manage」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: '{slot} unassigned. Press 「{button}」 and select 「{name}」.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} unassigned. Press 「{button}」 and select a variety.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 locked. On the Research page, press 「Research Once」. Return once it’s drawn.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: '「{name}」 in production. It counts toward the task on arrival in storage.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: '「{name}」 assigned. Production starts with materials and goes straight to storage.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '{slot} needs 「{item}」. Use 「View Source」. 「{name}」 starts when supplied.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: '{slot} needs 「{item}」. Use 「View Source」. The batch starts when supplied.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} idle. Press 「Choose Recipe」 to assign production.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Target: level {target} {place}. Select it in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: '{place} ready. Press 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Let’s get a site first. Tap 「{purchase}」, then 「Confirm Purchase」 if the price looks right.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Let’s add another site. Tap 「{purchase}」, then 「Confirm Purchase」 if the price looks right.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Let’s add {what}. Tap 「{purchase}」, then 「Confirm Purchase」 if the price looks right.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'A little short? 「Sell」 some stock in the Warehouse. Then come back to 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'A little short? 「Sell」 some stock in the Warehouse. Then come back to 「Batch Manage」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Let’s use {slot}. Tap 「{button}」 and pick 「{name}」.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 isn’t unlocked yet. Tap 「Research Once」 on the Research page, then come back once you draw it.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 is underway. It counts once the timer ends and the goods arrive in storage.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is assigned. Once the materials arrive, it’ll start and go right to storage.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} still needs 「{item}」. Tap 「View Source」 so 「{name}」 can get started.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} still needs 「{item}」. Tap 「View Source」 so this batch can get started.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'We need a level {target} {place}. Pick it in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'A {place} upgrade means more output! Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'No site yet. Tap 「{purchase}」, check the cost, then 「Confirm Purchase」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Add another site. Tap 「{purchase}」, check the cost, then 「Confirm Purchase」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Add {what}. Tap 「{purchase}」, check the cost, then 「Confirm Purchase」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Short on funds. 「Sell」 stock in the Warehouse, then return to 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Short on upgrade funds. 「Sell」 stock in the Warehouse, then return to 「Batch Manage」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Assign 「{name}」 to {slot}. Tap 「{button}」 to pick it.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Unlock 「{name}」 first: tap 「Research Once」 on the Research page, then return once drawn.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 is underway. The task counts it when this batch reaches storage.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is assigned. It starts when supplied and goes straight to storage.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} needs 「{item}」. Tap 「View Source」. With enough, 「{name}」 can start.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} needs 「{item}」. Tap 「View Source」. With enough, this batch can start.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Raise a {place} to level {target}. Use 「Batch Manage」, 「Upgrade」, then 「Confirm Upgrade」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} can upgrade. Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Another field means another crop! Tap 「{purchase}」, review the cost, then 「Confirm Purchase」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'A little short for land. 「Sell」 stock in the Warehouse, then come back to 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'A little short for an upgrade. 「Sell」 stock in the Warehouse, then come back to 「Batch Manage」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} is bare. Tap 「{button}」 and plant 「{name}」.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No 「{name}」 seeds yet. Tap 「Research Once」 on the Research page. You might draw it!',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 is growing. When the timer ends, the crop goes right to storage.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is picked. It starts with supplies, and the crop goes right to storage.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Let’s get a field to level {target}. Pick it in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'A few fields are ready to yield more. Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Add a field. Tap 「{purchase}」, check the price, then 「Confirm Purchase」. Spend wisely.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Short on cash? 「Sell」 Warehouse stock, then return to 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Short on upgrade funds? 「Sell」 Warehouse stock, then return to 「Batch Manage」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} is going to waste. Tap 「{button}」 and plant 「{name}」.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No 「{name}」 seeds. Tap 「Research Once」 on the Research page, then plant once drawn.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Let 「{name}」 grow. At the end of the timer, it goes right to storage.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is assigned. It starts when supplied and goes straight to storage. Easy.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'We need a level {target} field. Pick it in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Upgrading means bigger harvests. Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Let’s add a pen! Tap 「{purchase}」, then 「Confirm Purchase」 to make room for an animal!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Another pen means more critters! Tap 「{purchase}」, then 「Confirm Purchase」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'A little short! 「Sell」 Warehouse stock, then hurry back to 「{purchase}」!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'A little short for upgrades! 「Sell」 Warehouse stock, then hurry back to 「Batch Manage」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} is empty! Tap 「{button}」 and bring in 「{name}」!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Want 「{name}」? Go tap 「Research Once」 on the Research page and draw it!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 is eating well! The goods go right to storage when the timer ends!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is set! It starts with supplies and the goods go right to the Warehouse!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'We need a level {target} pen! Pick one in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Time to upgrade the pens! Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'The animals need a home. Tap 「{purchase}」, check the cost, then 「Confirm Purchase」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Give them more room with another pen. Tap 「{purchase}」, check the cost, then 「Confirm Purchase」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'We’re a bit short. 「Sell」 some stock in the Warehouse, then return to 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'We’re a bit short for an upgrade. 「Sell」 stock in the Warehouse, then open 「Batch Manage」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} is open. How about 「{name}」? Tap 「{button}」 to choose it.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 is locked. Tap 「Research Once」 on the Research page, then raise it once drawn.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 is doing fine. When the timer ends, the goods go to storage.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is assigned. It starts when supplied and sends goods to the Warehouse.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'We need a level {target} pen. Pick one in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'An upgrade will raise yield. When ready, tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Get the pond and I’ll handle the fish! Tap 「{purchase}」, then 「Confirm Purchase」!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'I can handle another pond! Tap 「{purchase}」, then 「Confirm Purchase」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Short on coins? 「Sell」 a batch at the Warehouse, then come back to 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Short on upgrade funds? 「Sell」 a batch at the Warehouse, then head to 「Batch Manage」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Stock {slot} with 「{name}」! Tap 「{button}」 and pick it!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 is locked. Tap 「Research Once」 on the Research page. Once it’s drawn, I’ll raise it!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 is growing. I’m on it! The batch goes right to storage when the timer ends.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is set! It starts when supplied and goes right to storage.',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'We need a level {target} pond! Pick one in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ponds are ready to go up a level! Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Nowhere to keep fish yet. Tap 「{purchase}」, then 「Confirm Purchase」 if the price suits you.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'One pond’s getting crowded. Tap 「{purchase}」, then 「Confirm Purchase」 if the price suits you.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Your wallet’s shallower than a pond. 「Sell」 Warehouse stock, then return to 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Your wallet won’t stretch to the upgrade yet. 「Sell」 Warehouse stock, then open 「Batch Manage」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'I can hear the echo in {slot}. Tap 「{button}」 to make room for 「{name}」.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'You can’t fish for 「{name}」 yet. Try your luck with 「Research Once」 on the Research page.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 won’t swim any faster if you hurry it. When the timer ends, it goes to storage.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is lined up. It starts with supplies and swims right into storage on its own.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'We need a level {target} pond. Pick one in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」. Done.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Pond upgrades are ready. Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Get a mine first. Tap 「{purchase}」, then 「Confirm Purchase」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Open another mine. Tap 「{purchase}」, then 「Confirm Purchase」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Short on funds. …「Sell」 Warehouse stock, then return to 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Short on upgrade funds. …「Sell」 Warehouse stock, then open 「Batch Manage」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot}. Tap 「{button}」 and pick 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」…locked. Research page. 「Research Once」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 is being mined. Wait out the timer. The ore goes to storage.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is assigned. It starts when supplied and goes straight to storage.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Need a level {target} mine. 「Batch Manage」, pick it, 「Upgrade」, 「Confirm Upgrade」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Mines can upgrade. 「Batch Manage」, 「Select All」, 「Upgrade」, 「Confirm Upgrade」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'You need a mine to start. Tap 「{purchase}」, check the price, then 「Confirm Purchase」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Open another mine. Tap 「{purchase}」, check the price, then 「Confirm Purchase」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Short on coins? 「Sell」 some Warehouse stock, then return to 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Short on coins? 「Sell」 some Warehouse stock, then return to 「Batch Manage」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Use {slot}. Tap 「{button}」 and select 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'You can’t mine 「{name}」 yet. Tap 「Research Once」 on the Research page, then return once drawn.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Leave 「{name}」 to finish. At the end of the timer, it goes straight to storage.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is selected. It starts when supplied and goes straight to storage.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Raise a mine to level {target}. Pick it in 「Batch Manage」, 「Upgrade」, check the price, then 「Confirm Upgrade」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Upgrade for more ore. 「Batch Manage」, 「Select All」, 「Upgrade」, check the price, then 「Confirm Upgrade」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Need a slot. Tap 「{purchase}」, then 「Confirm Purchase」. Get to work.',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Short on funds. 「Sell」 Warehouse stock, then return to 「{purchase}」.',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Short on upgrade funds. 「Sell」 Warehouse stock, then open 「Batch Manage」.',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Put 「{name}」 in {slot}. Tap 「{button}」 to pick it.',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 is locked. Research page, 「Research Once」.',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 is in progress. When the timer ends, it goes straight to storage.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is assigned. It starts when supplied and goes straight to storage.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} needs 「{item}」 for 「{name}」. Use 「View Source」 to get production moving.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} needs 「{item}」 for this batch. Use 「View Source」 to get production moving.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} is idle. Tap 「Choose Recipe」 and choose one.',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Need a level {target} {place}. Pick it in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」.',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} can upgrade. 「Batch Manage」, 「Select All」, 「Upgrade」, 「Confirm Upgrade」. Done.',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Another batch needs another slot. Tap 「{purchase}」, review the price, then 「Confirm Purchase」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'A little short for a slot? 「Sell」 stock in the Warehouse, then return to 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'A little short for an upgrade? 「Sell」 stock in the Warehouse, then open 「Batch Manage」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Let’s make 「{name}」 in {slot}. Tap 「{button}」 and pick it from the list.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'We don’t know the 「{name}」 recipe. Tap 「Research Once」 on the Research page, then return once drawn.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 still needs time. When the timer ends, the batch goes straight to storage.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is picked. It’ll start once supplied and head right to storage.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} still needs 「{item}」. Tap 「View Source」. 「{name}」 starts when supplied.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} still needs 「{item}」. Tap 「View Source」. This batch starts when supplied.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'What should {slot} make? Tap 「Choose Recipe」, then get the materials ready.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'The task needs a level {target} {place}. Select it in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Upgrading {place} gives more per batch. Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Add another workshop slot. Tap 「{purchase}」, review the cost, then 「Confirm Purchase」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Short on coins? 「Sell」 Warehouse stock, then come back to 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Short on upgrade funds? 「Sell」 Warehouse stock, then open 「Batch Manage」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'The bench in {slot} is clear. Let’s make 「{name}」. Tap 「{button}」 to pick it.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'We need the 「{name}」 recipe. Tap 「Research Once」 on the Research page.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Leave 「{name}」 to finish. When the timer ends, the goods go straight to storage.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is assigned. It’ll start when supplied and go straight to storage.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} needs 「{item}」. Use 「View Source」 to supply it and start the batch.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} is empty. Tap 「Choose Recipe」 to decide what to make.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'We need a level {target} {place}. Pick it in 「Batch Manage」 and tap 「Upgrade」. Review the cost, then 「Confirm Upgrade」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Upgrade {place} for more output. Tap 「Batch Manage」, 「Select All」, 「Upgrade」, check the cost, then 「Confirm Upgrade」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Another batch needs another workshop slot. Tap 「{purchase}」, check the cost, then 「Confirm Purchase」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Short on coins? 「Sell」 Warehouse stock, then come back to 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Short on upgrade funds? 「Sell」 Warehouse stock, then come back to 「Batch Manage」.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'I’ll show you how to make 「{name}」. Tap 「{button}」 at {slot} and pick it from the list.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'You need the 「{name}」 recipe first. Tap 「Research Once」 on the Research page, then make it once drawn.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 isn’t done yet. When the timer ends, the goods go straight to storage.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 is set. It’ll start when supplied, and the products go straight to storage.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} needs 「{item}」. Tap 「View Source」 to get it and start the batch.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'What shall we learn? Tap 「Choose Recipe」 in the empty {slot}.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'We need a level {target} {place}. Pick it in 「Batch Manage」, then 「Upgrade」 and 「Confirm Upgrade」. One level at a time.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Upgrade {place} for more output from the same craft. Tap 「Batch Manage」, 「Select All」, 「Upgrade」, then 「Confirm Upgrade」.',
      },
    },
  },
  // 研究引导分句：按顺序拼接 here／go／away（所在页面）、lack／points（普通研发点不足时），各为完整句。
  // {what} 为 targets 中的解锁对象类别；研究抽取有随机性，分句只说「有机会解锁」，不点名具体项目。
  research: {
    // 用途：研究引导分句与无品种购置提示中的解锁对象类别，按 L 牲畜／F 鱼／M 矿／IL 畜牧加工／IF 水产加工／IM 矿业加工／
    // mixed 多来源商品／product 商品｜上限：每项全角 8／半角 15
    targets: {
      L: 'animal breeds', F: 'fish species', M: 'ore types', IL: 'Livestock recipes', IF: 'Fishery recipes', IM: 'Mining recipes',
      mixed: 'multi-source recipes', product: 'product recipes',
    },
    robot: {
      // 用途：机器人·在研究页时的研究操作分句｜上限：单句建议全角 30 以内（管理员气泡）
      here: 'Press 「Research Once」 in 「Research」 several times for a chance to unlock {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'Go to the Research page and press 「Research Once」 several times for a chance to unlock {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Research Points insufficient. Deliver orders first.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Tap 「Research Once」 a few more times here for a chance to unlock {what}.',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Tap 「Research Once」 a few times for a chance to unlock {what}.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Research a few more times on the Research page for a chance to unlock {what}.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Not enough Research Points. Deliver some orders first.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Tap 「Research Once」 a few times. You may unlock {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: '「Research Once」, a few times. You may unlock {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Research a few times on the Research page. You may unlock {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Short on Research Points. Deliver orders first.',
    },
  },
  // 新手任务引导，按任务 ID。robot、female、male 为通用版本（female／male 由任务管理员等未专设台词的角色使用）；
  // roles.<角色> 为该角色专设台词，缺少的条目回退到同性别通用版本。
  // orderWaiting 三种形态：无后续任务、Next 接下一项引导、Go 先说前往的页面再接引导。
  // recipeNext、collectLocked、processingLocked、mixedLocked、purchaseLocked 之后接研究引导分句；breadLack 之后接普通研发点不足分句。
  // purchaseLocked：养殖场／鱼塘／矿洞所属类别尚无已解锁品种、不能购置时，{what} 为解锁对象类别（见 research.targets），{purchase} 为购置按钮名。
  tasks: {
    robot: {
      // 用途：机器人·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "On an accepted order card, press 「Order Plan」, then 「Confirm Schedule」.",
      // 用途：机器人·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Accept a 「Challenge Order」. Press 「Deliver」 when stocked.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expeditions locked. Raw and intermediate goods produced: {count} of 10 types.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Press 「Auto-load」, select a route and press 「Depart」. On return, press 「Claim Rewards」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Trading locked. Check 「Trading Requirements」 on the 「Buy」 tab.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Press 「Confirm Buy」 under 「Buy」 or 「Confirm Sell」 under 「Sell」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Market prices locked. Production value required this run: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Open 「Market Prices」 and sell an item on the 「Rising」 tab.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Select a character in 「Managers」. Press 「Gift」, then 「Confirm Gift」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Return gift available. Open the profile in 「Managers」 and press 「Claim Gift」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Return gifts arrive the next day. Give a gift first.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Under 100 Time Capsules. Sources: return gifts, balloon crates, tasks.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "During production, press 「Fast Forward」 at the bottom. Select a quantity and press 「Fast Forward」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Balloon crates appear at random on the Map. Tap to collect.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Goal: unlock the 「Bagged Country Bread」 recipe. Press 「Research Once」 in 「Research」 to unlock it.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Select an order and press 「Accept」. When all stock is ready, press 「Deliver」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Order timer inactive. Complete a batch of a retail product and put it in storage.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Next order in about {minutes} min.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Next order in about {minutes} min. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Next order in about {minutes} min. Go to 「{place}」. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'An order is ready. Open it and press 「Deliver」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Order needs {left} more 「{item}」. Once stocked, press 「Deliver」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: '「{name}」 can’t be unlocked yet.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Research Points insufficient. Deliver orders first.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'In the Warehouse, press 「Sell」, choose a quantity, then 「Confirm Sale」. Or stock an order and press 「Deliver」 in the Order Center.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Goal: unlock 「Sugarcane」. Press 「Research Once」 in 「Research」 to unlock it.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Only Wheat is available. Press 「Research Once」 on the Research page to unlock 「Sugarcane」. Return to Field, press 「Switch Crop」, and select Sugarcane.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Open an item’s details, choose 「Keep in Stock」, enter a positive amount, then press 「Save」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Unlock 3 product recipes. Press 「Research Once」 in 「Research」. Each new product recipe drawn counts.',
      // 用途：机器人·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'More product recipes are required.',
      // 用途：机器人·图鉴20种任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Unlock 20 entries in the Catalog. Press 「Research Once」 on the Research page. New items drawn are added automatically.',
      // 用途：机器人·分支品种未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'No {branch} varieties unlocked.',
      // 用途：机器人·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'No {branch} processing recipes unlocked.',
      // 用途：机器人·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'No multi-source product recipes unlocked.',
      // 用途：机器人·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'No {what} unlocked. 「{purchase}」 unavailable.',
      // 用途：机器人·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Output value below handover threshold. Keep producing, then review rewards and resets in 「Sell Manor」 and press 「Confirm Sale」.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Handover threshold met. Review rewards and resets in 「Sell Manor」, then press 「Confirm Sale」.',
      // 用途：机器人·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Handover locked. Complete the introductory line in 「Tasks」.',
      // 用途：机器人·首次经营改良任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Select an uncapped upgrade in 「Upgrades」. Press 「Confirm Upgrade」 once you have enough Advanced Research Points.',
      // 用途：机器人·升级代管时长任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Select 「Offline Limit」 in 「Upgrades」. Press 「Confirm Upgrade」 once you have enough Advanced Research Points.',
      // 用途：机器人·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Earn Advanced Research Points via 「Sell Manor」, then select an upgrade in 「Upgrades」 and press 「Confirm Upgrade」.',
      // 用途：机器人·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Earn Advanced Research Points via 「Sell Manor」, select 「Offline Limit」 in 「Upgrades」, then press 「Confirm Upgrade」.',
      // 用途：机器人·任务卡送到仓库赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earn: 'Insufficient coins. 「Sell」 stock, then return to 「{place}」 and press 「{button}」 once funded.',
      // 用途：机器人·仓库页金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earnDone: 'Funds available. Return to 「{place}」 and press 「{button}」.',
      // 用途：机器人·研究页该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDone: 'Target unlocked. Return to 「{place}」 and assign production.',
      // 用途：机器人·研究页该购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDonePurchase: 'Variety unlocked. Return to 「{place}」 and press 「{purchase}」.',
    },
    female: {
      // 用途：女管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Tap 「Order Plan」 on an accepted order, then 「Confirm Schedule」. Your lines will stock it.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Accept a 「Challenge Order」 in the Order Center. Tap 「Deliver」 once the goods are ready.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expeditions need 10 kinds of raw or intermediate goods. You’ve made {count}.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "In 「Expedition」 tap 「Auto-load」, choose a route and tap 「Depart」. Tap 「Claim Rewards」 on return.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Trading is locked. Meet both 「Trading Requirements」 under 「Buy」.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Pick an item in 「Buy」 and tap 「Confirm Buy」, or go to 「Sell」 and tap 「Confirm Sell」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Keep producing! 「Market Prices」 in the Warehouse unlocks at {value} in production value this run.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Open 「Market Prices」 in the Warehouse and sell a stocked item under 「Rising」.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Choose someone in 「Managers」. Tap 「Gift」, pick a gift and tap 「Confirm Gift」.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "A return gift is here! Open their profile in 「Managers」 and tap 「Claim Gift」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Give someone a gift today and they’ll bring a return gift tomorrow.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "You have fewer than 100 Time Capsules. Try return gifts, balloon crates and certain tasks.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "While producing, tap 「Fast Forward」 at the bottom of the facility page. Choose an amount and tap 「Fast Forward」 again.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Balloon crates sometimes float across the Map. Tap one to collect it!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Recipe first, baking next. Tap 「Research Once」 in 「Research」 to learn 「Bagged Country Bread」.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Pick an order and tap 「Accept」. Once you have the stock, tap 「Deliver」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Make a batch of a retail product first. Come back once it reaches storage.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Next order in {minutes} min. Let’s do something else for now.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Next order in {minutes} min. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Next order in {minutes} min. Head to 「{place}」 for now. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'The goods are ready. Open the order and tap 「Deliver」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Order accepted. We still need {left} more {item}. When ready, tap 「Deliver」.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 is almost within reach.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Tap 「Sell」 and 「Confirm Sale」 in the Warehouse, or deliver a stocked order.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Let’s unlock Sugarcane. Just tap 「Research Once」 in 「Research」.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'We only have Wheat. Tap 「Research Once」 on the Research page to unlock 「Sugarcane」, then go to Field and tap 「Switch Crop」 to pick it.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Save some for processing. Open any item, choose 「Keep in Stock」, enter a positive amount, and tap 「Save」.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Let’s unlock 3 product recipes. Tap 「Research Once」 in 「Research」 a few times. Each new product recipe counts.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Unlock one more product recipe.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'The Catalog needs 20 unlocked entries. Tap 「Research Once」 on the Research page. Every new item you draw gets added.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'No {branch} varieties yet.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'No {branch} processing recipes yet.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'No multi-source product recipes yet.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'No {what} yet, so 「{purchase}」 has to wait.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'We need more output value before handover. Keep producing, then review rewards and resets under 「Sell Manor」 and tap 「Confirm Sale」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'We’ve made enough to hand over. Review the rewards and resets, then 「Sell Manor」 and 「Confirm Sale」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'We can hand over after the introductory tasks. Let’s finish the main line in 「Tasks」.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Let’s make an upgrade. Pick an uncapped one in 「Upgrades」 and tap 「Confirm Upgrade」 when you have the Advanced Research Points.',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Let’s raise 「Offline Limit」. Pick it in 「Upgrades」 and tap 「Confirm Upgrade」 once you have enough Advanced Research Points.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Get Advanced Research Points via 「Sell Manor」. Then pick an upgrade in 「Upgrades」 and tap 「Confirm Upgrade」.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Get Advanced Research Points via 「Sell Manor」. Then pick 「Offline Limit」 in 「Upgrades」 and tap 「Confirm Upgrade」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "On an accepted order, tap 「Order Plan」 and 「Confirm Schedule」 to dedicate lines to it.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Take a 「Challenge Order」 when it appears. Got the goods? Tap 「Deliver」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Make 10 kinds of raw or intermediate goods to unlock expeditions. You’re at {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Go to 「Expedition」, tap 「Auto-load」, pick a route and 「Depart」. Once back, 「Claim Rewards」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "No trading yet. Check 「Trading Requirements」 under 「Buy」. You need both.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Trade with the merchant. Either 「Confirm Buy」 or 「Confirm Sell」 works.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Hit {value} in production value this run for 「Market Prices」 in the Warehouse. Keep going.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "At the Warehouse, open 「Market Prices」, then 「Rising」. Sell something in stock.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Pick someone in 「Managers」. Tap 「Gift」, choose an item, then 「Confirm Gift」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Gift’s here. Open the profile in 「Managers」 and hit 「Claim Gift」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Give a gift today, get one back tomorrow.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Short of 100 capsules? Get more from return gifts and balloon crates.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Line running? Hit 「Fast Forward」 at the bottom, pick an amount and hit 「Fast Forward」 again.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "See a balloon crate on the Map? Tap it to grab it.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Just unlock 「Bagged Country Bread」, then make it next. Tap 「Research Once」 in 「Research」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Tap 「Accept」, note the quantity, then tap 「Deliver」 once stocked.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Finish a batch of a retail product and let it reach storage. Then check for orders.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Next order in {minutes} min. Accept it when it comes in.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Next order in {minutes} min. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Next order in {minutes} min. Head to 「{place}」 first. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'One order is stocked. Tap 「Deliver」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Your order needs {left} more {item}. Once stocked, tap 「Deliver」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 can’t be unlocked yet.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Tap 「Confirm Sale」 in the Warehouse or 「Deliver」 in the Order Center. One sale is enough.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Unlock 「Sugarcane」. Tap 「Research Once」 in 「Research」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Only Wheat is available. Tap 「Research Once」 on the Research page to unlock 「Sugarcane」, then return to Field and tap 「Switch Crop」 to pick it. Two steps.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'The saved amount must be positive. Open any item, choose 「Keep in Stock」, enter an amount, and tap 「Save」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Unlock 3 product recipes. Production alone won’t count. Tap 「Research Once」 in 「Research」. Only new product recipes drawn count.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'More product recipes to unlock.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'The Catalog counts 20 unlocked items. Tap 「Research Once」 on the Research page. Every new item drawn counts.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'No {branch} varieties unlocked.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'No {branch} processing recipes.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'No multi-source product recipes yet.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'No {what}, so 「{purchase}」 won’t work yet.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Handover needs more output value. Keep producing, then review rewards and resets in 「Sell Manor」 and tap 「Confirm Sale」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Output value is high enough. Review rewards and resets, tap 「Sell Manor」, then 「Confirm Sale」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Complete the introductory line in 「Tasks」 before handing over.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Raise an upgrade by one level. Pick an uncapped one in 「Upgrades」 and tap 「Confirm Upgrade」 once you have the Advanced Research Points.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Raise 「Offline Limit」 specifically. Pick it in 「Upgrades」 and tap 「Confirm Upgrade」 once you have the Advanced Research Points.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Sell Manor」 awards Advanced Research Points. Then pick an upgrade in 「Upgrades」 and tap 「Confirm Upgrade」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Sell Manor」 awards Advanced Research Points. Then choose 「Offline Limit」 in 「Upgrades」 and tap 「Confirm Upgrade」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Aren’t you curious what the bread recipe looks like? Tap 「Research Once」 to learn 「Bagged Country Bread」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Sugarcane’s next! Tap 「Research Once」 to unlock it.',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'More recipes mean more goods! Tap 「Research Once」 a few times. Each new product recipe counts. Get 3 in all.',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'What will an upgrade change? Pick an uncapped one in 「Upgrades」 and tap 「Confirm Upgrade」 once you have the Advanced Research Points!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Want longer offline coverage? Pick 「Offline Limit」 in 「Upgrades」 and tap 「Confirm Upgrade」 once you have the Advanced Research Points.',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '「{name}」 can’t be unlocked yet. What are we missing?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Let’s unlock one more product recipe!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '{branch} varieties are hidden in research!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Curious about {branch} processing recipes?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'What happens when you combine different sources?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'No {what}? Then 「{purchase}」 is a no-go!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Where do Advanced Research Points come from? 「Sell Manor」! Then go to 「Upgrades」 and tap 「Confirm Upgrade」.',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Want longer offline coverage? Get Advanced Research Points via 「Sell Manor」! Then pick 「Offline Limit」 and tap 「Confirm Upgrade」.',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'It’s unlocked! Return to 「{place}」, set up production, and see what happens!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'A variety is unlocked! Go back to 「{place}」 and tap 「{purchase}」. We can start right away!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Just unlock the recipe for now. Tap 「Research Once」 and 「Bagged Country Bread」 will unlock.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'The goal is 「Sugarcane」. Tap 「Research Once」 to unlock it.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'You need 3 unlocked product recipes. Tap 「Research Once」. Only new product recipes drawn count.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'This takes Advanced Research Points. Pick an uncapped upgrade in 「Upgrades」 and tap 「Confirm Upgrade」 once you have enough.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'For longer offline coverage, pick 「Offline Limit」 in 「Upgrades」. …Yes, tap 「Confirm Upgrade」 once you have the Advanced Research Points.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '「{name}」 can’t be unlocked right now.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'You have fewer than 3 product recipes.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '{branch} varieties must be unlocked through research.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'No {branch} processing recipes yet.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'No multi-source product recipes yet.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'No {what}. 「{purchase}」 isn’t possible yet.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Sell Manor」 is the source of Advanced Research Points. Then tap 「Confirm Upgrade」 in 「Upgrades」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Get Advanced Research Points via 「Sell Manor」. Then open 「Upgrades」, choose 「Offline Limit」, and tap 「Confirm Upgrade」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'It’s unlocked. Return to 「{place}」 to assign production.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'The variety is unlocked. Return to 「{place}」 and tap 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Sell with me. Set the amount, then 「Confirm Sale」. If you took an order, 「Deliver」 counts too.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Open any item detail, tap 「Keep in Stock」, enter a positive amount, then 「Save」. You decide how much.',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Short on coins? Pick stock to 「Sell」. Once you have enough, return to 「{place}」 and tap 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'I checked the books. You have enough coins. Go to 「{place}」 and tap 「{button}」.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Well… tap 「Sell」 in the Warehouse, set the amount, then 「Confirm Sale」. Or 「Deliver」 a stocked order.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'I’d like to save some for processing. Open any item, tap 「Keep in Stock」, enter a positive amount… then 「Save」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Well… we’re short on coins. Pick stock to 「Sell」, then return to 「{place}」 and tap 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'The coins… you have enough. Just return to 「{place}」 and tap 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Please unlock 20 Catalog entries. Tap 「Research Once」 on the Research page. Every new item drawn gets added.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Please keep producing until the handover threshold is met. Review rewards and resets in 「Sell Manor」, then tap 「Confirm Sale」.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Ready to hand over. Please review rewards and resets, then tap 「Sell Manor」 and 「Confirm Sale」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Please finish the introductory line in 「Tasks」 before handing over.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'How many more Catalog items? Tap 「Research Once」 on the Research page. Every new item drawn counts. Get 20 in all.',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Handover already? Output value is still short. Keep producing, then review the rewards in 「Sell Manor」 and tap 「Confirm Sale」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'What’s your plan for the next run? Review the rewards and resets, then tap 「Sell Manor」 and 「Confirm Sale」.',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Handover already? Finish the introductory line in 「Tasks」, then we’ll talk.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'What are you staring at? Look at the orders. Tap 「Accept」 if you want one, then 「Deliver」 once stocked.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Standing at my counter won’t make goods appear. Finish a batch of a retail product, then come back.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Next order in {minutes} min. …Aren’t your legs sore? Go sit for a while.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Next order in {minutes} min. Don’t just stand there. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Next order in {minutes} min. Don’t just stand there. Go to 「{place}」. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'I put your order aside. You need {left} more {item}. Count them right this time.',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'I counted them for you. They’re all here. Well? Tap 「Deliver」.',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Check the quantity, tap 「Accept」 if you want it, then 「Deliver」 once stocked.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Want to try another crop? We only have Wheat. Tap 「Research Once」 on the Research page to unlock 「Sugarcane」, then tap 「Switch Crop」 in Field and choose it.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'No other seeds yet. Tap 「Research Once」 on the Research page to unlock 「Sugarcane」, then tap 「Switch Crop」 in Field and choose it.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Unlock an animal to raise first!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'No little critters to raise yet, so the pen has to wait!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'We haven’t researched any breeds yet.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'No breeds to raise yet. No rush on the pen.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Unlock a fish species first. I’ll take it from there!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'No fish species to raise. The pond can wait!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'No fish species yet. Waiting won’t bring any fish.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'No fish species. A pond now would only raise water.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Unlock an ore type first.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…No ore types. Can’t buy a mine yet.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Research an ore type, then start mining.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'No ore types yet. A mine can’t be bought now.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'No {branch} processing recipes.' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Learn a {branch} processing recipe first.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'You’ll need a recipe before making a multi-source product.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Start with a multi-source product recipe.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Action site: 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'First go to 「{place}」. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Do this in 「{place}」. {text}',
  },
  mixedProduct: {
    // 用途：复合商品任务引导开头标明任务标题（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    context: 'Task 「{task}」. {text}',
    // 用途：复合商品尚未排产时提示相应工位和按钮（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    notScheduled: '「{name}」 isn’t scheduled yet. Tap 「{button}」 at {slot}.',
  },
  // 工位升级任务中本类工位已达标、需升级另一类工位时的提示。
  otherStation: {
    // 用途：机器人·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
    robot: 'This slot type is at the target level. Go to the other type, then press 「Upgrade」 and 「Confirm Upgrade」.',
    tasks: {
      // 用途：露斐（及未专设台词的女管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'That’s enough for this slot type. Go to the other type, then tap 「Upgrade」 and 「Confirm Upgrade」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'This slot type meets the target. At the other slot type, tap 「Upgrade」, review the cost, then 「Confirm Upgrade」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'The materials slot meets the target. Go to the other slot type, then tap 「Upgrade」 and 「Confirm Upgrade」.',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'The materials slot meets the target. At the other slot type, tap 「Upgrade」, review the cost, and 「Confirm Upgrade」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'The workshop slot meets the target. At the other slot type, tap 「Upgrade」, review the cost, then 「Confirm Upgrade」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'The workshop slot is set. At the other slot type, tap 「Upgrade」 and 「Confirm Upgrade」.',
    },
  },
  // 研究页「研究」页签与经营改良提示；qualityAll 在可研究多次时追加在 quality 之后，{name} 为经营改良名称。
  researchHelp: {
    robot: {
      // 用途：机器人·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Research Points sufficient. Press 「Research Once」.',
      // 用途：机器人·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'To research in bulk, press 「Research All」.',
      // 用途：机器人·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「{name}」 can upgrade in 「Upgrades」. Review effects and cost, then press 「Confirm Upgrade」.',
    },
    female: {
      // 用途：芙缇·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Enough Research Points to research! What will we get? Tap 「Research Once」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Can’t wait? Tap 「Research All」.',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「{name}」 can gain a level in 「Upgrades」! Check the effect, then 「Confirm Upgrade」 when ready!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'You have enough Research Points to research once. Tap 「Research Once」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'To use all your points, tap 「Research All」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「{name}」 meets the requirements in 「Upgrades」. Review effects and cost, then 「Confirm Upgrade」.',
    },
  },
  // 庄园管理员在角色管理、成就、统计、出售庄园历史、图鉴、出售庄园、设置页的页面介绍。
  introductions: {
    robot: {
      // 用途：机器人·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Achievement log loaded. Review earned and pending achievements.",
      // 用途：机器人·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Roster loaded. View affinity or wishes, send gifts, or switch characters.',
      // 用途：机器人·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Records compiled. View production status, inventory value, or lifetime income.',
      // 用途：机器人·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Log loaded. View each sale’s date and output value.',
      // 用途：机器人·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Item index loaded. View materials, sources, uses, and research requirements.',
      // 用途：机器人·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Handover ready. Review expected Advanced Research Points and the next run’s setup.',
      // 用途：机器人·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Settings loaded. Adjust sound or manage save data.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Your progress is all here. Take a look and spot your next goal!",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'See everyone’s affinity and wishes, give gifts, or switch characters here. Get to know them at your own pace.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'See production status, inventory value, and lifetime income. You’ll spot what needs attention.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Each manor sale is logged here with its date and output value.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Find materials, sources, and uses. You can open locked entries for research requirements.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Before handing over, review the expected Advanced Research Points and the next run’s setup.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Adjust sound or manage save data here, however you like.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Here’s your record. What’s left? Pick one and go for it.",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Who do you want to meet first? Check affinity and wishes, give gifts, or switch characters here.',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Production status, inventory value, lifetime income. Where do you think we need to pick up the pace?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Looking through the old books? See when you sold and what the place had produced.',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Look up anything you want to make. See materials, sources, and uses. Open locked entries to see their requirements.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Plans for the next run? Check the expected Advanced Research Points and next setup, then let’s talk.',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Adjust sound, import a save, or export one here.',
    },
  },
  // 用途：页面介绍中额外标红的关键词，须与对应介绍正文中的写法一致（未出现的词不显示）｜上限：每项全角 6／半角 12
  introductionEmphasis: {
    // 用途：成就页介绍额外标红词（管理员气泡）｜上限：每项全角 6／半角 12
    achievements: [],
    managers: ['affinity', 'wishes', 'gifts', 'switch characters'],
    settings: ['sound', 'save data'],
    statistics: ['production status', 'inventory value', 'lifetime income'],
    saleHistory: ['date', 'output value'],
    codex: ['materials', 'sources', 'uses', 'research requirements'],
    farmSale: ['Advanced Research Points', 'next run’s setup'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Nothing in {slot} yet. Tap 「{button}」, pick a crop, and watch it grow.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} is empty. Put it to work. Tap 「{button}」 and pick a crop.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'No animals in {slot} yet! Tap 「{button}」 and choose one you like!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} has room for more. Tap 「{button}」 and pick a breed.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'I’ll keep {slot} in good shape, too! Tap 「{button}」 to pick a fish.',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} is ready, but no fish reported for duty. Tap 「{button}」 and pick a species.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot}…unassigned. Tap 「{button}」 and pick an ore.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'No ore assigned to {slot}. Tap 「{button}」 and pick one to start mining.',
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: 'Select 「{purchase}」, review the cost, then press 「Confirm Purchase」.',
    // 用途：机器人·尚无养殖场／鱼塘／矿洞且该类无已解锁品种时的提示，{what} 为解锁对象类别（见 research.targets）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchaseLocked: 'No available {what} detected. Go to the Research page and press 「Research Once」 several times for a chance to unlock some.',
    // 用途：机器人·仓库页某物品今日售价下调，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseDown: 'The Warehouse price for 「{name}」 fell today. Press 「Sell」 to review the amount and price.',
    // 用途：机器人·仓库页某物品今日售价上调｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseUp: 'The Warehouse price for 「{name}」 rose today. Press 「Sell」 to review the amount and price.',
    // 用途：机器人·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
    research: 'Research Points sufficient. Go to 「Research」 and press 「Research Once」.',
    // 用途：机器人·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchant: "Trading is not open yet. See the unmet 「Trading Requirements」.",
    // 用途：机器人·远征页签未开放（行脚商页「远征」页签，指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchantExpedition: "Expeditions are not open yet. See the unmet 「Expedition Requirements」.",
    orders: {
      // 用途：机器人·订单中心有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'An order is ready. Open it and press 「Deliver」.',
      // 用途：机器人·订单中心有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      pending: 'New order pending. Review quantity and pay, then press 「Accept」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'No current orders. New orders will appear here.',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Next is 「{name}」. Finish it before moving on.' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Next: 「{name}」. Read the requirements before starting.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Before handover, open 「Sell Manor」 to review the expected Advanced Research Points. Plan the next run before you decide.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Ready for another run? See the expected Advanced Research Points in 「Sell Manor」. Call me before you decide.' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Room for more! Tap 「Raise」 and pick an animal!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Add a pen! Tap 「Buy Pen」, then 「Confirm Purchase」, and we can raise animals!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No little critters to raise yet! Research a few more times on the Research page for a chance to unlock animal breeds!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'This pen has room. Tap 「Raise」 and pick a suitable animal.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Build an animal pen so the animals have a home. Tap 「Buy Pen」, then 「Confirm Purchase」 if the price suits you.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No breeds to raise yet. Research a few more times on the Research page for a chance to unlock animal breeds.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'This field is bare. Tap 「Sow」, pick a crop, and watch it grow.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Let’s add a field. Tap 「Buy Land」, check the price, then 「Confirm Purchase」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Don’t leave good soil idle. Tap 「Sow」. Get seeds in the ground for a harvest.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Seeds need soil. Tap 「Buy Land」, check the cost, then 「Confirm Purchase」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…The mine is idle. Tap 「Mine」 and pick an ore.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Get a mine first. Tap 「Buy Mine」, then 「Confirm Purchase」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…No ore types. Research page. Research a few times. One may unlock.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'The mine is ready. Tap 「Mine」 to pick an ore from the list.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'First, buy a mine. Tap 「Buy Mine」, check the cost, then 「Confirm Purchase」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No ore types, so no mine yet. Research a few more times on the Research page for a chance to unlock ore types.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'I’ve got this pond! Tap 「Raise」 and pick a fish species.',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Let’s add a pond! Tap 「Buy Fishery」, then 「Confirm Purchase」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No fish species to raise! Research a few more times on the Research page for a chance to unlock some. Then leave them to me!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'The pond’s ready, but no fish reported for duty. Tap 「Raise」 to pick a species.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Build a pond for your fish. Tap 「Buy Fishery」, then 「Confirm Purchase」 if the cost suits you.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No fish species. A pond now would only raise water. Research a few more times on the Research page for a chance to unlock some.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Need 「{name}」. Tap 「View Source」. Production starts when supplied.',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'This slot is idle. Tap 「Choose Recipe」 and choose one.',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'We still need 「{name}」. Use 「View Source」. Production starts once it arrives.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Let’s start with a recipe. Tap 「Choose Recipe」 and we’ll make it.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'We need 「{name}」. Use 「View Source」 to supply it and start the batch.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'The workshop slot is open. Tap 「Choose Recipe」 to choose a product, then get the materials.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'The recipe needs 「{name}」. Use 「View Source」. Production starts once supplied.',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'What would you like to learn? Tap 「Choose Recipe」 and I’ll show you.',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: '「{name}」 is down today. Tap 「Sell」 if you want. Check the quantity and price.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 is up today. Tap 「Sell」 if you want. The quantity is up to you.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Well… 「{name}」 is down today. Tap 「Sell」 to see the quantity and price.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 is up today… I just checked. Tap 「Sell」 if you want.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'We have enough Research Points! Go to 「Research」 and tap 「Research Once」. Maybe a new recipe!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'You have enough Research Points. In 「Research」, tap 「Research Once」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "We can’t trade yet. See what’s missing under 「Trading Requirements」 and come back ready to deal!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "The caravan isn’t ready yet. See what’s missing under 「Expedition Requirements」, then we set off!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "No trading yet, so hold off on picking goods. Check 「Trading Requirements」 below and come back once you qualify.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "The caravan isn’t ready. Check 「Expedition Requirements」 below. We leave once you qualify.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'I counted everything for you. All here. Well? Tap 「Deliver」.',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'New order here. Check the quantity and tap 「Accept」 if you want it. Stop staring at me.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'No orders now. Don’t stand at the counter. New ones will show up here.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'This order is ready. Tap 「Deliver」 to make good on your promise.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'A new request is waiting. Check the quantity and pay, then tap 「Accept」 if you want it.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'No requests for now. Check back when a new order appears.',
      },
    },
  },
};
