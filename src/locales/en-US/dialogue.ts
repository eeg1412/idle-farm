// 英文（美国用语，面向所有英语用户）语言包：管理员对白：各角色男女两套外观的问候、收礼致谢、心愿致谢、回礼提示与签收台词，以及夜班代工机器人的指引前缀与任务页开场。
// 台词池为字符串数组，随机选择与「下一句」轮换都按数组下标进行：各语言必须保持每个池的长度与顺序与简体中文一致。
// 气泡上限按 320 逻辑像素竖屏下管理员横幅气泡计算：气泡文字宽约 165px，基准 14px 字；超出 3 行时整体缩小字号。
// 角色名、称号与简介见 managers.js；帮助与引导正文见 help.js。
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Guide. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Task list loaded. Do starter tasks in order for rewards.',
      'Tap 「Go to Field」 to go there. Tap 「？」 for task help.',
      'First instruction ready. Start task one.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Return gift ready. Please collect.', 'Pending return gift detected. Collection enabled.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Kernel online. Current post staffed.',
        'Post data loaded. Kernel standing by.',
        'Night shift active. Awaiting instructions.',
        'Interaction channel normal. Specify operation.',
        'Night shift active. Scheduling available.',
        'Records received. Select a task.',
        'Post confirmed. Guidance module on standby.',
        'Kernel responding. Specify assistance required.',
        'Input channel ready. Awaiting command.',
        'Terminal awake. Kernel on duty.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Gift received. Logged privately. Thanks.',
        'Recipient confirmed. Kernel has accepted the gift.',
        'Emotional state: pleased. Thank you.',
        'Item received. Thank you for your kindness.',
        'Gift logged. Emotional feedback indicates happiness.',
        'Gift verified. Thank you.',
        'Gift received. Kernel logs one feeling.',
        'Kernel confirms receipt. Thank you for the gift.',
        'Gift identified. Kindness acknowledged.',
        'Receipt complete. Personal gift identified.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wish matched. Requested item received.',
        'That\'s the item I was awaiting. Thanks.',
        'Gift verified against today’s wishes. Thank you.',
        'Match confirmed. One wish fulfilled.',
        'Wish item received. Thank you.',
        'Wish search complete. Wish list item received.',
        'Match successful. Emotion module reports joy.',
        'Gift matches wish record. Happiness persists.',
        'Wish item received. Kernel is pleased.',
        'Wish matched. Joy detected. Thank you.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Return gift ready. Please collect.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pickup confirmed. Gift record updated.',
      // 用途：穗序在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Today’s private wish logged: {item}.',
        'Care log updated. Requested item for today: {item}.',
        'Kernel has reserved one entry on the wish list: {item}.',
        'Emotional module notes quiet anticipation for item: {item}.',
        'Personal wish active. Expected item: {item}.',
      ],
      // 用途：穗序在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'No light fixture detected here. Daylight is fine, but add one before dusk.',
          'Care log notes zero lamps in this room. Natural light suffices until evening.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Room illuminance is low. Switching to low-light optics. Please turn on a lamp.',
          'Indoor lighting inactive after dusk. Low-light care mode engaged.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Indoor lamp active. Warm light verified; emotional module logs calm.',
          'Lighting is steady and gentle tonight. Room comfort remains optimal.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Rain detected outside the window. Indoor moisture levels remain comfortable.',
          'Listening to rainfall from indoors. Dryness and seals are all normal.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Raincoat seal verified. Proceeding with wet-weather courtyard patrol.',
          'Waterproof coat intact. Kernel is checking the yard through the rain.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Morning self-check complete. Soft daylight detected across the home.',
          'Clear morning confirmed. Kernel is ready for daytime care duties.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Clear skies and gentle airflow detected. Ideal conditions for upkeep.',
          'Daylight is bright and steady. Emotional module records a pleasant day.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Sunset underway. Preparing evening rounds and checking room lighting.',
          'Evening sky is clear. Kernel is switching smoothly into twilight care.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Quiet night indoors. Silent standby enabled to preserve peaceful rest.',
          'Night watch active inside the house. All indoor readings remain calm.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Tiny courtyard lights detected: fireflies. Lowering step noise to protect them.',
          'Firefly glow logged in the yard. Emotional module records quiet delight.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Routine housekeeping underway. Dust and clutter removed on schedule.',
          'Care task verified. Keeping every corner tidy raises room comfort.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Zero furniture detected. The room echoes, yet every sweep path is 100% clear.',
          'Bare floor scan complete. Echoes aside, cleaning efficiency is at peak.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Kernel does not sleep, yet no bed was found. Human guests will need rest.',
          'Bed count: zero. Standby suits me, but tired visitors have nowhere to lie.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'No toilet detected. Kernel needs none, yet guests may face awkward delays.',
          'Restroom fixture missing. Livability log flags an urgent human necessity.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Kernel recharges fine, yet no stove or table exists for human meals.',
          'Kitchen and dining count: zero. Visitors cannot subsist on battery power.',
        ],
      },
      // 用途：合格房屋进入室内时，穗序迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Welcome home, Owner.',
        'House ready. Welcome back.',
        'All in order. Step inside.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Meal ready. Please dine.',
          'Food served. Enjoy warm.',
          'Cooking done, Owner. Dine.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Tea ready. Enjoy slowly.',
          'Drink served. Take a rest.',
          'Fresh tea awaits, Owner.',
        ],
      },
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Return gift verified. Awaiting pickup.', 'Return gift ready. Confirm collection.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Gauge online. Work terminal synced.',
        'Night shift active. Diagnostics normal.',
        'Current post confirmed. Specify operation.',
        'Post data read. Terminal standing by.',
        'Monitor linked. Awaiting instructions.',
        'Self-test passed. Post data loaded.',
        'Night mode enabled. Gauge on duty.',
        'Self-test complete. Channel open.',
        'Visit detected. Controls ready.',
        'Night terminal online. Awaiting requests.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Item received. Personal gift confirmed. Thank you.',
        'Received. Diagnostic result: ... happy.',
        'Gift received. Personal response positive.',
        'Item identified. Gauge confirms receipt. Thank you.',
        'Source verified. Thank you for arranging it.',
        'Personal gift logged. Thank you for your kindness.',
        'Unexpected input detected. It\'s a gift. Thanks.',
        'Verification complete. Gift received.',
        'Gift received. Thank you for your contribution.',
        'Received. Thank you for saving it for Gauge.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wish list entry matched. Thank you for the gift.',
        'Wish item verified. Excellent identification.',
        'Perfect match. My forecast was happily wrong.',
        'Item matches wish file. Gauge confirms receipt.',
        'Expected item delivered. Verification complete.',
        'It\'s on my wish list. Confirmed. Thanks.',
        'Perfect match. Emotion module says thanks again.',
        'Wish matched. Positive response detected.',
        'Wish item received. Match confirmed. Thank you.',
        'One wish fulfilled. Gauge expresses thanks.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Return gift ready. Collection interface standing by.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pickup verified. Gift record filed.',
      // 用途：衡尺在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Wish entry calibrated. Target item today: {item}.',
        'Belt-pouch slot reserved for one item: {item}.',
        'Gauge diagnostic log lists desired item: {item}.',
        'Daily wish parameter locked. Expected item: {item}.',
        'Personal archive request active. Item: {item}.',
      ],
      // 用途：衡尺在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Fixture scan: zero lamps. Daylight lux passes now; install one before night.',
          'No luminaire detected. Current daylight suffices, but night prep is advised.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Lux reading below threshold. Low-light sensors engaged; switch on a lamp.',
          'Darkness confirmed indoors. Optical calibration recommends active lighting.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Lamp output stable. Lux levels optimal; thermal tone reads warm.',
          'Indoor lighting verified after dusk. Diagnostic readout: pleasant variance.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Rain impacting exterior glass. Indoor humidity remains within tolerance.',
          'Exterior precipitation logged. Roof and window seals show zero vibration.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Raincoat waterproofing verified at 100%. Continuing courtyard inspection.',
          'Gear vibration normal in rain. Gauge is completing the outdoor patrol.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Morning startup check passed. Clear sky and rising lux confirmed.',
          'Dawn calibration complete. All house systems read nominal.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Daytime weather clear. Airflow and indoor light meet standard specs.',
          'Zero clouds detected. Optimal visibility for midday house diagnostics.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Sunset angle reached. Preparing night patrol and lighting checklist.',
          'Clear dusk logged. Gauge is calibrating sensors for the evening shift.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Nighttime indoors. Drive motors set to silent mode for quiet duty.',
          'Zero indoor disturbances detected. Quiet night monitoring remains nominal.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Courtyard bioluminescence detected: fireflies. Reducing motor noise.',
          'Firefly flight paths logged outside. Drive vibration damped to avoid alarm.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Housekeeping routine active. Surface dust count dropping to zero.',
          'Maintenance sweep verified. Cleaning tolerances remain within spec.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Furniture count: zero. Strong echo detected, yet patrol lanes are 100% open.',
          'Empty interior logged. High acoustic reverb, zero obstacles for sweeping.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Zero beds detected. Gauge needs no sleep, but humans require horizontal rest.',
          'Sleep fixture missing. Diagnostic note: human visitors lack recovery space.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'No toilet on record. Gauge is unaffected, yet human habitability drops sharply.',
          'Sanitation unit absent. Guest comfort index registers an awkward deficit.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'No stove or dining table found. Gauge uses power ports; humans need meals.',
          'Food-prep modules: zero. Visitors cannot plug in for dinner.',
        ],
      },
      // 用途：合格房屋进入室内时，衡尺迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Welcome back, Owner.',
        'Checks passed. Come in.',
        'Rooms tidy. Step inside.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Meal in place. Please dine.',
          'Temp optimal. Come to eat.',
          'Plating done. Dine, Owner.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Tea prepared. Come enjoy.',
          'Temp ideal. Refuel here.',
          'Tea set ready, Owner.',
        ],
      },
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, hold on! Don’t forget to pick up your gift!',
        'Your gift’s ready! Shall we cross that off the list first?',
        'It\'s your turn to get a gift today! Come on over.',
        'Once you wrap that up, swing by for your gift, okay?',
        'I’ve had your gift ready for ages. Come pick it up!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! If things are piling up, let’s see what comes first.',
        'Slow down! You sound like you’ve got three things to ask.',
        'Take a breath and have some water. So, what\'s most urgent?',
        'When two requests clash, I ask which one can wait.',
        'Ever feel like doing the last thing on your list first?',
        'Careful, those forms take ages to put back in order!',
        'The wind once sent me chasing two forms across the yard!',
        'Change of plans? Fill me in and we’ll sort things out.',
        'Look at my scribbles—I wrote so fast I can barely read them!',
        'Still busy? Even you need a minute to sit and rest.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, that\'s for me? Here I thought it was another request!',
        'Let me put my pen down… There! Thanks for the gift!',
        'You made room for me in your schedule! Thanks!',
        'I’ll gladly take it! That’s one for the diary.',
        'Aw, thank you! This goes right at the top of today\'s list.',
        'What was I about to tell you? Oh, first things first—thanks!',
        'A surprise for me? All I usually get is paperwork!',
        'You picked this out yourself? Then thanks twice over!',
        'Hey, you beat me to it! I was planning to get you something!',
        'I’m happy to take it! Why don’t you sit a while?',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh, just what I wanted! You really found it for me!',
        'Hold on, hold on—don\'t say a word, let me take a good look!',
        'I put this last on my list to buy when I had time…',
        'What a surprise! Now I’ve forgotten today’s whole schedule!',
        'You remembered my little wish! Thank you so much!',
        'I got so excited I forgot to say thank you!',
        'I’m so happy my hands are shaking… Don’t look at me!',
        'I was just wondering when to go looking. You beat me to it!',
        'I’ll jot this down. It’ll make me smile when I’m old!',
        'Well, now I owe you big! You’re at the top of my list.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift right here—swing by once you\'re free!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'That’s your gift off my list! I’m glad you got it.',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I needed some air. Those forms had my eyes crossing!',
        'If only lambs would line up, they’d be so easy to count!',
        'I like watching folks come and go. You can spot the busy times!',
        'I’d love a bench by the path so everyone could take a break.',
        'Do you think folks who plan everyone’s day ever run late?',
        'Eyes off that list while you walk! I ran into a tree that way.',
        'Psst, little secret—I\'ve still got two forms tucked in my pocket.',
        'A walk clears my head. It’s easier to plan things afterward.',
        'Guess what I put at the top of my list! Heehee, not telling!',
        'One lap around the yard tells me who\'s swamped and who\'s free!',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I wrapped my forms in three layers of oiled paper to keep them dry.',
        'The yard’s quiet in the rain. I can sort my forms in peace.',
        'Even dodging puddles takes time. Let’s leave a little slack!',
        'I allow extra time for rain. Folks slip when they rush!',
        'Why does that rain sound like someone hurrying me for my forms?',
        'No rain gear? Take shelter for a bit. There’s no rush.',
        'While it rains, I can plan what to put first tomorrow.',
        'My brim won\'t stop dripping! I have to tilt my head just to write.',
        'I’d better get towels in case the couriers get caught in this.',
        'Wait out the rain if you like. Wet forms are so hard to read!',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Busy or not, I made time for a wish! I’d love {item} today.',
        'See what I slipped in at the bottom of my list? {item}!',
        'The thought of getting {item} perks me up as I plan!',
        'I’m hoping for {item}. That’s a wish, no paperwork needed!',
        'My turn! Guess what’s on my wish list today. {item}!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s ready. Please stop by when you have a moment.',
        'On a personal note, your gift’s ready to pick up today.',
        'I’ve saved a gift for you. You can come by anytime today.',
        'I put your gift on today’s schedule. Do you have a moment?',
        'Thanks for your kindness. Would you accept my gift, too?',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hello. Are you here about a request or just passing by?',
        'Let me finish this line, please… There. I’m listening.',
        'When we agree to meet tomorrow, I always ask what time.',
        'The ink smudged a little. I’d feel better copying it over.',
        'I checked yesterday’s log three times. The error was mine.',
        'Actually, when you say “that one,” could you point to it too?',
        'Please sit down. I’m less serious away from the ledger.',
        'Oh, my pen\'s running dry. Do you happen to have a spare?',
        'The closer I get to the end of a list, the slower I read.',
        'I reread each edit to make sure it all fits together.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wait, that\'s for me? Hang on, let me close my ledger first.',
        'Do I need to log the date? Why am I holding my pen? Thanks!',
        'Received… I mean, thank you. Very much.',
        'Thank you. I’d like to remember the date as well.',
        'This goes in my own journal. I’ll leave the ledger out of it.',
        'Did I seem a bit stiff? I’m really quite pleased.',
        'Thank you! I won\'t even need my ledger to remember today.',
        'I expected a change to a request. What a lovely surprise!',
        'Yes, I got it. Thank you for picking it out for me.',
        'Thank you for the visit. I’ll remember your kindness.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I just checked my mental list. Exactly what I wanted!',
        'You… remembered my wish that clearly?',
        'Let me catch my breath and look again… Yes, that’s it.',
        'I wrote my wish on the back, then shyly crossed it out.',
        'I rarely get tongue-tied like this... Thank you, truly!',
        'You knew exactly what I wished for. I’m a little flustered.',
        'It’s already on my shopping list. Now I can cross it off.',
        'Where’s my pen? I got so excited I forgot where I put it.',
        'I’m speechless. I’ve thanked you ten times in my head.',
        'I\'m definitely dog-earing today\'s page so I never forget it.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I have a gift for you. Please come by when you’re free.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Now that you have my gift, I can rest easy.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I like tracking the weather, right down to each change in a day.',
        'I closed my ledger before my walk. Work can wait a little.',
        'I’m tempted to time a lap of the Manor. How long would it take?',
        'I do like neat rows in a field. The straighter, the better.',
        'Should I count my steps on a walk, too? Hmm… I’ll pass.',
        'A walk’s a good time to go over my plans for the day.',
        'Out for some fresh air too? Great—mind if we walk a ways together?',
        'Whenever I see a neat stack of crates, I have to count them.',
        'I’d like a flat rock to sit on, one I could write on, too.',
        'I thought I’d missed a request, but I’d already logged it.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I buttoned my raincoat to the top to keep my collar dry.',
        'My ledger’s tucked against my chest, safe under my raincoat.',
        'Ink bleeds in damp weather, so I switched to pencil for today.',
        'Roads get slick in the rain. It’s safer to go around puddles.',
        'When did the rain start? I’d like to note the time.',
        'If the rain smudges the ink, I may not be able to copy it.',
        'The rain can drown out voices. I always confirm meeting times.',
        'Umbrellas look elegant, but a raincoat leaves my hands free.',
        'Puddle reflections are all warped, yet I still peek every time.',
        'I still take my usual walk in the rain. It’s a habit.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'A personal request, if I may. I’m hoping for {item}.',
        'Can you read the tiny print on the back? I wrote {item}.',
        'Let’s put work aside. As for wishes, I’d love {item} today.',
        'Could you keep an eye out for {item} if it’s convenient?',
        'I wrote my wishes out neatly, too. See? {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'One moment, please. I’d like to give you my gift in person.',
        'I’ve prepared a little thank-you. Please accept it.',
        'It\'s finally my turn to treat you! Come sit a while.',
        'I remember your kindness. It’s my turn to give you a gift!',
        'Drop by for tea when you\'re free—and take your gift too!',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Do come in. Have a seat if you’re tired.',
        'Oh dear, my keys got tangled again... Give me just a second.',
        'Our new hand\'s such a hard worker—just a little shy, is all.',
        'I mark my page with a ribbon. It saves so much searching.',
        'Have you eaten yet? Don\'t work hungry—there\'s warm soup!',
        'If anyone feels unwell, I insist they take a break.',
        'Come sit, make yourself at home! I just brewed fresh tea.',
        'That east door\'s been sticking lately—I\'ll get it fixed.',
        'You\'re looking bright today! Did something good happen?',
        'Say, do you prefer sunny days or rainy ones? I love the rain.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, is that for me? Thank you—let me take it with both hands.',
        'How kind of you! I really am delighted.',
        'I’m so used to giving gifts, I hardly know what to say!',
        'How lovely of you to take the time to choose a gift for me.',
        'Thank you so much. I’ll always remember your kindness.',
        'Oh goodness, I\'m so thrilled I nearly dropped my keys!',
        'How thoughtful! I’ll tell the crew all about it.',
        'I love your choice. You have such good taste!',
        'Thank you for thinking of me. Stay for a cup of tea?',
        'I\'ll happily take it—next time just bring yourself, okay?',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh… just what I was hoping for. How thoughtful of you.',
        'How rude of me! I was so happy I forgot to thank you.',
        'How lovely of you to go to such trouble for my little wish.',
        'Give me a moment—I need to sit down and admire it properly.',
        'How can I ever thank you? Oh dear, I’m blushing…',
        'Just like I pictured—no, honestly, it\'s even lovelier!',
        'I’d meant to pick this out myself once I was free…',
        'I’ll put this in my diary to enjoy all over again.',
        'Remembering my little wish like that—you\'re making me blush!',
        'Today really is... the loveliest day. Thank you, truly.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s all ready—drop by whenever you have time!',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'There, you have my gift. Hold it steady on your way home.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I’m making the rounds to see if anyone needs a hand.',
        'I’d love the scent of flowers on my desk as I leaf through my atlas.',
        'These keys jingle with every step—everyone hears me coming!',
        'I must remind the crew to drink water when they’re busy.',
        'Do rest if you’re tired. You deserve the same care you give us.',
        'My atlas still shows the yard just as it was when you arrived.',
        'Hearing everyone laugh and chat always puts me at ease.',
        'Let’s take our time. There’s so much to see around the Manor.',
        'I must remember to oil the Warehouse door. It’s getting stiff.',
        'Shall we all take a table outside for a meal one fine day?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I’ve loved rainy days since I was little. Such a soothing sound.',
        'My old raincoat leaks a bit at the cuffs, but I don’t mind.',
        'If the crew gets wet, let’s give them time to change first.',
        'Hear that rain pattering on the Warehouse roof? Better than music.',
        'These flagstones are slick! Hold onto me—oh, I mean, let me help!',
        'Anyone working outside in the rain needs to watch their step.',
        'I love making ginger soup for anyone caught in the rain.',
        'Rain deepens all the colors—the Manor looks like a fresh ink sketch.',
        'I’d like to catch rain from the eaves to water the flowers.',
        'Don’t stay out too long. Find a wide porch to shelter under.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'I’ll compost these leaves by the fields. Nothing goes to waste!',
          'A tidy yard just makes everyone\'s day feel a little brighter.',
          'I sweep from the edge in so there’s room to walk past.',
          'I love the soft swish of this new broom. It handles so well.',
          'Would you step aside? I’d hate to get dust on your shoes.',
          'A good daily sweep shows this yard\'s truly loved and looked after.',
          'A broom always reminds me of my first days here.',
          'The crew keeps offering to sweep, but honestly, I enjoy doing it.',
          'A well-swept path makes such a pleasant welcome for guests.',
          'Let me finish this spot, then come inside for some warm tea!',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’m almost shy to admit it… I’d love {item}.',
        'Could you keep an eye out for {item} when you have a moment?',
        'I wrote my wishes in my atlas. See? {item}.',
        'I usually shop for others. Today I’m hoping for {item} myself.',
        'I’d be perfectly happy to receive {item}.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, I got you a gift! Don’t forget to grab it today!',
        'Don’t run off yet! Check out what I got you!',
        'Come on over! Guess what I picked out for you!',
        'I can’t let you do all the giving! Here, take mine too!',
        'Your gift’s ready! Come tell me what you think!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey there! Where would you run a new road around here?',
        'Guess how far off I am when I measure a hundred paces!',
        'How would you use a spare plot? I’ve got ideas too!',
        'I got good news chatting with the neighbors yesterday!',
        'This plan just curls right back up. Hold a corner for me?',
        'What big projects are you up to? I’d love to hear!',
        'I’ve got a brilliant idea! Hear me out before you say no!',
        'That road looks short on paper. Measuring it wore me out!',
        'Hey, think a new outfit would spruce me up a bit?',
        'How about a bend in the road to take in more of the view?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hey, really? For me? Don’t mind if I do!',
        'Ha! You thought of me and still caught me by surprise!',
        'Thanks! I’m telling everyone how thoughtful you are!',
        'Great pick! Seriously, I’ve gotta hand it to you!',
        'Ha, I had a map to show you, but you surprised me first!',
        'You’ve got great taste! I knew we’d hit it off!',
        'You came all this way for me? I’ll gladly take it!',
        'Great gift! Hey, you’ve got a knack for this!',
        'Thanks a ton! Next time, drinks are totally on me, okay?',
        'Ha! You made me forget all about my plans! Thanks!',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, you took my wish to heart! Now that’s a friend!',
        'I’ve wanted this forever! You sure work fast!',
        'Wait, wait, let me get a close look... Oh yeah, spot on!',
        'Well, so much for the smooth thank-you speech I practiced!',
        'Man, I owe you huge now—put it on my tab, no holding back!',
        'I was gonna pick it out myself. You beat me by a mile!',
        'You found it for me! Now I’ve got bragging rights!',
        'Hold still! I want to remember this moment… Thanks!',
        'I’m telling everyone how well you know me! Try stopping me!',
        'You win at gifts! Surveying, though? Leave that to me!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s all picked out—come admire my great taste!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'So, how do you like your gift? I picked well, right?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'You’re out for a stroll too? Great! I’ve had another idea!',
        'Fields in a row or a circle? I vote for a row. You?',
        'What would you say to a little shelter by the mine entrance?',
        'Ask a lamb to plan the Manor and I bet it’d want more grass!',
        'I paced the yard again. How’d I end up three steps off?',
        'Ever seen a cloud shaped like a map? I nearly drew one once!',
        'Hey, walk and talk with me! That’s when ideas hit me.',
        'I’d leave room by the Warehouse for two carts to pass.',
        'Think folks would walk more if we put benches along the path?',
        'Help me out! Where’s the best spot to sketch the whole Manor?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain or shine, I gotta check the drains with my own two eyes!',
        'I bought this coat a size too big. It puffs up like a sail!',
        'Whoa! I nearly stepped in that puddle! My plans are safe, though.',
        'I can’t survey or unfold my map in this rain. I’m going nuts!',
        'Now I can spot where water collects and fill it in with gravel!',
        'Be honest! Who’s louder, me or the rain?',
        'Let’s brew some tea and talk Manor plans while it rains!',
        'Think folks could use a map of routes for keeping feet dry?',
        'Ugh, my hood keeps slipping down—mind giving it a quick tug?',
        'Once this rain clears, the yard\'ll sparkle like a brand-new map!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'There’s an art to sweeping! I go with the wind. Half the work!',
          'As I sweep, I can spot any loose paving stones right away!',
          'Ha! Sweeping just sparked a great idea—wanna hear it?',
          'I hate to see feet on my clean path! Ha! What else is it for?',
          'Leaves tell me which way the wind blows. Handy for my maps!',
          'A clean sweep makes my survey lines much easier to see!',
          'Want to join in? Let’s see who sweeps faster and cleaner!',
          'Seriously, sweeping this whole yard is harder than drafting a map!',
          'If leaves pile up in one corner, I bet it’s out of the wind!',
          'Let me finish sweeping, then I’ll show you last night’s big map!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Honestly, all I can think about today is {item}!',
        'Hey, guess what I’m hoping for? {item}!',
        'Your turn to advise me! How about {item} for my wish list?',
        'Thinking about {item} nearly threw off my pace count!',
        'Come hear my wish for today! I’d love {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Wait, wait, don\'t go! I still gotta give you your gift!',
        'Come quick! I can’t wait to give you your present!',
        'The lamb and I are waiting for you to grab your gift!',
        'My turn to spoil you! No saying no—take it!',
        'Your gift’s ready! I’ll hold the lamb, you take the gift!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You’re here! Look how cozy my lamb is in my arms!',
        'Let the lamb hear your voice! Nice and soft, okay?',
        'That hungry little baa? Hehe, I know a call for food!',
        'Guess where I get the most bits of hay! In my hair!',
        'Go on, pet the lamb! Gently, right down its back!',
        'What would you name two lambs that looked just alike?',
        'I’d better guard my apron! Lambs love to nibble the corners!',
        'Be honest—lambs or calves? And you can\'t just say both!',
        'If a lamb goes baa at you, that’s hello!',
        'I chased a runaway chick in circles and never caught it!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wow, really? For me? Wait till I tell my lamb!',
        'Thank you! Look, little lamb—somebody brought me a present!',
        'Heehee, I\'m so happy—bet I\'m grinning ear to ear!',
        'A lamb in my arms AND a gift! I wish I had two more hands!',
        'Wow, what a surprise! How’d you think of getting me this?',
        'I was dragging today, but your gift perked me right up!',
        'Thanks! When my lamb plumps up, you’ll be first to see!',
        'I got so excited I nearly forgot to say thanks!',
        'I’m telling my lamb how happy I am! Maybe even twice!',
        'Yay, thank you! This is the best day ever!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Am I seeing things? It’s just what I wanted!',
        'Wow, how’d you choose it? Tell me! I wanna learn!',
        'I\'m gonna cry... No, can\'t cry in front of the lamb!',
        'You remembered my little wish? You’re the sweetest!',
        'I’ve gotta jump for joy first… Okay! Thank you so much!',
        'Look, little lamb! My wish actually came true! Yay!',
        'Can I hug you? Too shy? Okay, I\'ll squeeze the lamb instead!',
        'Oh my gosh, I’ll be giggling in my dreams!',
        'I thought I’d have to wait forever! Oh, thank you!',
        'This is my absolute favorite gift this year!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your return gift right here—come grab it!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You got your present! Tell me, tell me! Do you like it?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I’ve carried plenty of lambs who tire out in two steps!',
        'Puffy white clouds make me wanna draw little lamb horns on ’em!',
        'I gave every lamb a cute name! Wanna hear? Might take a while!',
        'How do hungry fish ask for food? They can’t baa, can they?',
        'Let a lamb pick the path and it’ll go for the softest grass!',
        'Whenever a lamb licks my palm I crack up! It tickles!',
        'Fresh grass smells so good I wanna roll around in it!',
        'A four-leaf clover by a lamb’s ear would be SO cute!',
        'Think a rattling mine cart would make a lamb jump?',
        'Come see the lambs with me! I’ll show you how to brush ’em!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'It’s raining! I wanna cuddle a fluffy lamb and listen!',
        'Think my lamb would know me in a raincoat?',
        'Oops, I stepped in a puddle! What a splash! I wanna do it again!',
        'If it thunders, I’ll hug my lamb so it won’t get scared!',
        'Listen to the rain tap-tap-tapping on my hood—so crisp and fun!',
        'No raincoat? Quick, take cover before you get soaked!',
        'Wet wool’s heavy! I’ll find the lambs a dry spot.',
        'Grass smells different in the rain. Can you tell?',
        'Think the lambs in the shed secretly wanna splash in puddles too?',
        'Will we get a rainbow? If we do, I’ll take my lamb to see it!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Food’s here! Easy, now. No shoving!',
          'Slow down, sweeties! I’ll keep the feed coming!',
          'Let me see your face after you eat! No more hay mustaches!',
          'That little one can’t squeeze in! I’ll toss some to the side!',
          'I spread the feed out so the chubby ones can’t hog it all!',
          'Wanna toss a handful? Open your palm wide and flick—just like that!',
          'That crunchy munching sound is so soothing—I could listen all day!',
          'A baa after a meal means thanks! See, I speak sheep!',
          'Eat up, little ones! You’ll grow big and strong!',
          'If they lick feed off my palm… Ooh, it tickles!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I really, REALLY want {item} today!',
        'Even my lamb knows what’s on my wish list! {item}!',
        'If I got {item}, I’d spin three happy circles!',
        'Listen, listen! I’m making a wish! I’m hoping for {item}!',
        'Hehe, wanna know a secret? I’m hoping for {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I’ve got a gift for you. Swing by when you’re passing.',
        'I set a little gift aside. Don’t forget it today, now.',
        'You still need to pick up your gift, right? I’ve got it!',
        'Mighty kind of you. My turn now! Come get your gift.',
        'Your gift’s good to go. Just give me a holler.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Well, look who’s here! Have a seat. That hay’s nice and soft.',
        'When the herd empties a trough, I get hungry too.',
        'Mind holding this gate a sec? The hinge worked loose again.',
        'When it’s hot, the herd likes the shade. So do I, ha!',
        'Have you eaten? I just roasted some potatoes. Want one?',
        'I braided these reins myself. Feel how soft they are.',
        'I love the happy little grunts I get brushing the herd.',
        'Easy now, no hurry—take your time, I\'m all ears.',
        'If it rains at night, I get up to check the barn for leaks.',
        'Some sheep just like a corner to themselves. Stubborn, huh?',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ha, you brought me something? No need to fuss over me.',
        'Thanks! These hands know feeding better than taking gifts.',
        'Whoa, that\'s real quality! Thanks a bunch—mighty kind of ya.',
        'Heh, I\'m no good with fancy words, just glad as can be!',
        'Ha, I’ll be humming so much the old cow’ll wonder what’s up!',
        'It sure warms my heart that you thought of me. Thanks.',
        'Aw shucks, I\'m just a barn hand—you spoil me too much!',
        'Alright, I\'ll take it! Next visit, hot potatoes are on me.',
        'Now that’s a practical gift. I love it!',
        'Thanks a ton! Don\'t just stand there—grab a stool and rest!',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Oh man, now THIS hits the spot!',
        'Well now, you found just what I’d been hoping for!',
        'You really took that little wish of mine to heart!',
        'Ha, look at me grinning like a fool—sure am lucky today!',
        'You saved me a trip to the market! I was just about to go.',
        'Ha, I’ll be humming all the way to the next feeding!',
        'You\'re one heck of a friend, you know that?',
        'Happier than an old cow in fresh grass, that’s me!',
        'I’m no good at speeches, but I’m happy as can be.',
        'You went and took care of an old wish of mine—thanks a heap!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’ve got your gift here. Come by when you can today.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You holding that gift steady? Good. Watch your step now.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I love a slow walk in the sun. How about you?',
        'I stroll around the yard as slowly as I walk the herd.',
        'Full belly, nap in the grass… Sheep sure know how to live.',
        'I could spend half a day in the shade braiding a halter.',
        'Easy now, let’s take it slow and have a little chat.',
        'Smooth stones come in handy to hold down rope as I braid it.',
        'I cut tender grass for the herd. Tough stalks take some chewing.',
        'One whiff of sweet hay and I’m ready to nap by the stack.',
        'The little ones perk up at first, then get used to the carts.',
        'Feet tired? Find a place to lean back and rest a bit.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'When it rains, I make sure the herd has a dry spot.',
        'This coat’s snug across my shoulders, but it did fine last year.',
        'Rain’s got its good side. Soak the ground and grass shoots up!',
        'I just patched the barn roof. Let it pour! We’ll stay dry.',
        'Hey, out strolling in the rain too? Ha, great minds think alike!',
        'Easy now, this mud’s slick. I’d hate to see you slip!',
        'Rain pattering like this makes me sleepy—might nap on the hay!',
        'I like to keep the bedding dry so the herd can sleep easy.',
        'Back at the barn, I\'ll roast a hot potato to warm your hands up!',
        'Watching drops make rings in puddles sure settles my mind.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Come and get it! Slow down now, plenty of feed to go around!',
          'I’ll toss this a bit farther for the shy ones on the edge.',
          'That steady crunch of chewing sure puts me at ease.',
          'I watch for anyone eating less. Feeding time’s good for that.',
          'Some of ’em still want a bite with bellies round as can be.',
          'Wanna toss a scoop? Easy does it—loose wrist and a gentle flick!',
          'Ha, seeing ’em dig in always gets my stomach growling!',
          'Easy, no shoving! Plenty to go around—everyone gets their share!',
          'After this meal they can take a nice long rest.',
          'I toss feed with the wind so the hay stays out of my eyes.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I was just thinking, I’d sure be happy with {item} today.',
        'Passing by today? Keep an eye out for {item}, will ya?',
        '{item}… Heh, just the thought makes me grin.',
        'Ha, I got to thinking about {item} while I was braiding reins.',
        'Can I tell you what’s on my wish list? {item}.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s ready. Remember to stop by for it today.',
        'Your gift’s ready. Can we chat about flowers when you come?',
        'My turn to give you a gift. Come see if you like it.',
        'I’ve kept your gift safe here. Drop by for it today.',
        'I took my time picking out your gift. Come have a look.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Watch your step by the beds. New shoots are easy to miss.',
        'I love how a curled leaf can open up overnight.',
        'Early dew can soak your shoes out in the field.',
        'If one row lags behind, I feel the soil. Is it too dry?',
        'A yellow leaf tip always makes me look for the reason.',
        'I love watching seedlings stand tall in the sun.',
        'Ever seen a seed sprout? A tiny white root comes out first.',
        'Little bites along a leaf tell me to look for bugs.',
        'I count sprouts twice in case I miss a tiny newcomer.',
        'Do you like the rustle of wheat waving in the breeze?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, for me? Hang on a second—my hands are still muddy!',
        'Thank you… I love a surprise like this.',
        'Let me wash up first. I’d hate to get mud on your gift.',
        'Your gift feels like spotting a flower just opening up.',
        'Thank you. How lovely to be remembered on a busy day.',
        'Just my taste. You put real thought into this, didn’t you?',
        'Thank you. I’ll be smiling about this for a long time.',
        'Oh… I’m so happy I’m lost for words. Thank you!',
        'I expected such an ordinary day. What a lovely surprise.',
        'It warms my heart that you made time to see me.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I knew it at once. It’s just what I wanted. How lovely.',
        'You even took the time to grant my little wish…',
        'Let me look a little closer… Oh, it’s just as I hoped!',
        'I’ve smiled to myself just imagining getting this.',
        'I don\'t even know how to thank you... my eyes are tearing up.',
        'So this is how warm it feels to have a wish come true.',
        'It’s like seeing a seed finally sprout after a long wait!',
        'Thank you so much—this has to be my happiest day all season!',
        'I thought I’d go looking myself when the work was done…',
        'My heart skipped a beat. I really do love this gift.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Come by today when you have a moment.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'I’m glad my gift reached you. I hope you like it too.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I always stop by the field to see if new shoots have appeared.',
        'Ever hear how wind whispers in wheat but rustles in leaves?',
        'I like seeing the soil change from dark to light along a walk.',
        'A little red ladybug landed on my sleeve—too sweet to shoo off.',
        'Sun through thin clouds lays a veil of light over young leaves.',
        'I could study moss for hours. Up close it’s a little forest.',
        'Let’s slow down. We might spot tiny flowers by the path.',
        'I look under leaves, too. Insect eggs hide so easily there.',
        'I was wondering… what would you grow on a spare plot?',
        'Do you love quiet little walks around the yard too? So peaceful.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain… If it soaks in deep, the seedlings can drink their fill.',
        'This hood\'s a bit big on me—keeps sliding down so I can\'t see!',
        'Hear how rain sounds different on leaves and soft soil?',
        'I worry about low spots in the rain. Roots can sit in water.',
        'After a good soaking, I look forward to seeing new shoots.',
        'Oh, I stepped in mud. My shoes are soaked, but so is the soil.',
        'Worms sometimes come up in the rain. Watch your step, won’t you?',
        'A gentle rain can seep down slowly to the finest roots.',
        'I love how bright the leaves look after a rinse in the rain.',
        'I love that hint of freshly turned earth in the rain.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'I water gently at the roots so the tender leaves stay dry.',
          'I tilt the can slowly so the soil can soak up each drop.',
          'I feel the soil first. Spots that dry fast need more care.',
          'I love watching wilted leaves lift slowly after watering.',
          'How far does one can go? It depends on how dry the soil is.',
          'Hear that gurgle? It’s like the can’s chatting with the sprouts.',
          'I crouch down low to hear the water soaking into the soil.',
          'If the leaves droop, I feel the soil. I only water if it’s dry.',
          'Want to try? Keep the spout low so the sprouts stay upright.',
          'I love watching the soil darken as the water sinks in.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…You know, I’ve been wishing for {item} today.',
        'I sat by the field thinking… I’d still really love {item}.',
        'Getting {item} would be like seeing a long-awaited bloom.',
        'Don’t laugh… I’ve quietly wanted {item} for days.',
        'Sprouts wish for rain. As for me… I’d love {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I’ve got your gift ready. Remember to get it today.',
        'I set a gift aside for ya. Don’t forget it today.',
        'Pick up your gift on the way by today. Saves a trip!',
        'I can’t just take without giving back. This is for you.',
        'I’ve had your gift ready a while. Stop by when you can.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mind those sprouts out there. Shame to crush a good one.',
        'The hoe handle’s loose. I’ll bind it with twine again.',
        'I spilled seeds in a ditch once. I picked up every one!',
        'I’ll mend my old basket. Why buy new? It’s good for years!',
        'I mend a frayed cuff right away, before it tears.',
        'I saved these seeds last year. They’re hardier than most!',
        'Well, grab a seat! Got business, speak up—or just sit a spell.',
        'I keep old rags. Once they’re clean, I can wipe my hoe.',
        'I keep seeds inside. It saves a trip when it rains.',
        'I save every last crumb. Grain’s hard work to grow!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'You brought this for me? I hope it didn’t cost much.',
        'Well, you remembered me. Much obliged!',
        'I value what I’ve got, all the more if it’s from you.',
        'You picked it for me. No way I’d let it go to waste.',
        'I won’t waste a single seed, let alone your gift!',
        'No need to fuss… Ah, who am I kidding? I’m tickled.',
        'Now that’s my kind of gift. Much obliged.',
        'I’m no good at fancy talk, but I appreciate it. Thanks!',
        'Good eye! I couldn’t pick better at the market myself.',
        'Thanks! Need seeds picked out sometime? I’ll help.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I kept eyeing this at the market but couldn’t buy it.',
        'Just what I had my heart set on! Worth the wait!',
        'You picked well! Thanks. I won’t forget it.',
        'Here I was adding up the cost, and you brought it to me!',
        'I hope it didn’t cost much. I’d hate to see you overspend.',
        'Here I am thinking of saving, and you’re thinking of me.',
        'I spent days trying to justify buying this. Thanks!',
        'Heh... not gonna lie, getting this really made my whole day!',
        'Now I can quit wishing for it every day. Thanks!',
        'I love this gift too much to waste a bit of it!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’ve set your gift aside. Stop by when you can today.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Now you’ve got my gift, don’t go losing it on the way!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I keep my eyes down walking. Might spot a stray seed!',
        'Whole bricks prop up seed baskets. Broken ones patch roads!',
        'I won’t waste sheep manure. It makes fine compost!',
        'Weeds from cleaning out a pond make cheap compost, too!',
        'A bit of sun and breeze makes drying seeds a cinch.',
        'Save short bits of twine! They’re handy for tying fences.',
        'Why sweep gravel into a ditch? Use it to fill potholes!',
        'I keep wondering where I could squeeze in one more row.',
        'I tie loose laces quick. If they snap, I’ll have to buy more.',
        'On bright days I spread my saved seeds on old mats to dry.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'This rain suits me fine. It saves me hauling water!',
        'I made this coat from old sacks. It’s ugly but keeps me dry!',
        'Damp seeds worry me. I rest easier with the sacks indoors.',
        'I set buckets under the eaves. I’ll save well water tomorrow.',
        'Rain keeping me out of the field? Time to fix the old hoes!',
        'If this soaks in deep, I’ll save myself some water hauling.',
        'Dodge the mud puddles! Washing boots later wastes good water!',
        'Rain gets me thinking about ditches. A clog could drown sprouts!',
        'No raincoat? Try a bit of oilcloth. Getting soaked’s no fun.',
        'I check the soil after rain. It tills best when it’s not sticky.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'I aim right at the roots. I won’t waste a drop.',
          'I draw my own well water. It’s free, but I still go easy.',
          'I stop when the soil darkens. Why use a whole can on one spot?',
          'Too much water rots roots. Too little wastes my time.',
          'I sealed a leak in this can with beeswax. It still works fine!',
          'Step back a bit—don\'t soak your socks standing right by the spout!',
          'I’ll water that last row now, too. Saves me a trip!',
          'Sturdy sprouts make all those hours of watering worthwhile!',
          'I spilled a few drops on the path! What a waste of good water.',
          'Once this can’s empty, we can sit and catch our breath.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Truth be told, I’d sure like {item} today.',
        'My wish list? {item}. I can’t bear to spend the money.',
        'Passing by today? Keep an eye out for {item} for me.',
        'I’ve mulled it over. I’d still like {item}.',
        'Anything to spare from my wish list? {item}.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '...I set a return gift aside for you. Come get it.',
        'Mm, I\'ve got something for you. Come on over.',
        'Your gift’s ready. Remember to pick it up.',
        'I have a gift for you. Please take it.',
        'I\'ve been waiting here—still haven\'t given you your gift.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '...Oh, hey. You\'re here.',
        '…I always check my lamp before going in.',
        'I feel better once I’ve checked the tunnels.',
        '…It’s good to see you.',
        'Sometimes I hear water in the rock. It’s so soft.',
        'Fasten your helmet strap before you go in.',
        '…When I listen closely, even the stone seems to hum.',
        'Sit and rest a bit if you\'re tired—no rush.',
        '…A fresh wick makes the lamp so much brighter.',
        'If you get dusty… use my handkerchief.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '...Wait, that\'s for me? Thank you.',
        '...Mm, thank you. I really like it.',
        'I\'ll take good care of it. Thank you.',
        '...That\'s so sweet of you to think of me.',
        '…I’ll remember your kindness.',
        '…You chose well. I really like it.',
        'Thank you… I’m really happy.',
        '...I\'ll keep it somewhere safe, I promise.',
        'Mm, I feel all warm inside. Thank you.',
        'Thank you... Next time, let me show you the glowing crystals.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…You really found it for me.',
        'That\'s it... that\'s the exact one I\'ve been thinking of.',
        '…You remembered my wish. Thank you.',
        'I\'ve been wanting this for so long... I\'m really happy.',
        '…Let me look a little longer. It’s lovely.',
        'Thank you… I really love this gift.',
        'Let me look again… Yes, it’s just what I wanted.',
        '...I love it—even more than I thought I would.',
        'I\'m so happy I don\'t quite know what to say... thank you.',
        '...I\'ll remember how happy today feels for a long time.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '...Your return gift\'s all set. Come pick it up.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…You accepted my gift. I was afraid you wouldn’t like it.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…I like the warmth of the sun.',
        'I like feeling the breeze on my face outside the mine.',
        '…I feel better when the cart runs smoothly.',
        'Distant waves sound a little like echoes in the tunnels.',
        'I like how lambs tilt their heads to look at you.',
        '…I feel lighter after a slow walk outside.',
        'I always squint when I step out of the dark.',
        'I like watching clouds drift in the water.',
        'Out for a walk too? ...Mind if we stroll together a little?',
        '…Grass feels softer than tunnel stone. It’s nice to walk on.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…I can hear the rain so clearly.',
        'Rain keeps dripping right off the brim of my hood.',
        'I hope the rain doesn’t pool at the mine entrance.',
        '…I like the rain. I’d like to just listen for a while.',
        'These flagstones get slick in the rain—take it slow, okay?',
        'I covered my lamp. The rain can’t get in.',
        '...Watching the rainwater trickle down the slope feels calming.',
        '…If you don’t have a raincoat, take shelter.',
        '…When it rains, dry your soles before going in.',
        'I stepped in a puddle. My feet feel cold.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…I’m wishing for {item} today.',
        'I’ve been thinking about {item} lately.',
        'I’d be happy with {item}.',
        '…I thought it over by lamplight. I still want {item}.',
        '…Could you keep an eye out for {item}?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s ready. Remember to pick it up today.',
        'I’ve got a gift for you. Stop by when you have a moment.',
        'All set. Come collect your gift sometime today.',
        'This time I’d like to give you a gift in person.',
        'A quick reminder. You still have a gift to pick up.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Heading into the tunnels? Fasten your helmet first.',
        'If water seeps in, I’ll close the tunnel. Stay out.',
        'I check the oil early, before the lamp starts to dim.',
        'Put tools back where the next person can find them.',
        'Even a slightly loose rail joint needs fixing before a run.',
        'Don’t linger by the entrance if the draft’s strong.',
        'Weigh the ore first. Then you’ll know the load for sure.',
        'Even I rest after rounds. Sit down if you’re tired.',
        'Sleeping well lately? If you’re drowsy, get some rest.',
        'Even a hairline crack means replacing the lamp glass.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Thanks—hang on, let me hook this lantern up first.',
        'You’ve got a good eye for gifts. I like it, thanks.',
        'Thanks. That’ll put a spring in my step on the way down.',
        'I didn’t expect a gift… Thank you.',
        'I appreciate the thought. That was kind of you.',
        'No need to spend on me next time—though honestly, I like it.',
        'Thanks, I’ve got it. What a welcome surprise.',
        'This suits me just fine. You’ve got a good eye.',
        'Thanks. I’ll join you next time you go down deep.',
        'I’m in the mine all day. Thanks for thinking of me.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'It’s just what I wanted. Thanks for going to the trouble.',
        'Just what I hoped for. I feel at ease today.',
        'Hold on, give me a second... Yeah, I\'m genuinely thrilled.',
        'I rarely smile this much. Today I can’t help it.',
        'Exactly what I had in mind. That feels good.',
        'You picked it out for me? I owe you a proper thank-you.',
        '…You even remembered my wish. Thank you.',
        'I’ll be smiling about this on my next round.',
        'I always check twice… Yes, that’s the one!',
        'Honestly? Getting this has me grinning from the inside out.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Come by for it today.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'My gift’s in your hands now. Hold it steady.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Coming out into bright sun? Let your eyes adjust before you walk.',
        'I wait for a full cart to stop before checking the ore.',
        'Watch your footing—plenty of hidden dips out here too, you know.',
        'I like a sea breeze. It’s different from a tunnel draft.',
        'I check joints everywhere I go, even on wooden fences.',
        'I know little about farming, but I like watching the crew work.',
        'Warehouses and mines have this in common. Keep the aisles clear.',
        'However bright it is outside, I check my lamp before going in.',
        'Out for a walk too? Good—just steer clear of the Mine entrance.',
        'Field paths feel different from tunnel stone. Step carefully.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'When it rains, I check the drains at the mine entrance myself.',
        'The mine gave me a thick coat. Even a downpour can’t soak it.',
        'Wet rails get slick. I check every joint.',
        'Keep back from the Mine mouth today—rain loosens up the gravel.',
        'I fitted a rain guard to my lamp. It’ll stay lit in a storm.',
        'Rain sounds muffled underground, nice and crisp out in the open.',
        'Walk around puddles. You never know what’s underneath.',
        'I recheck the entrance after rain to see that it’s drained.',
        'If you’ve got a raincoat, fix the collar to keep your neck dry.',
        'I like company on rainy rounds. We look out for each other.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’d like {item} today. Take your time.',
        'Just so you know, I’ve been looking for {item}.',
        'Getting {item} today would make my day.',
        'I keep thinking about {item}. I’m looking forward to it.',
        'I think about {item} even when I’m checking lamps.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, come grab your gift! Bet it beats your last one!',
        'Your gift\'s picked out—come grab it, you\'re gonna love it!',
        'My turn to give you a gift! Think I’ve beaten you yet?',
        'Hey, hold it right there! You haven\'t claimed my gift yet!',
        'Grab your gift! I yell less trying to outshout the gulls!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Guess my record for hauling nets in one go!',
        'Bet I can name a fish by its tail faster than you can!',
        'Leave the nets to me! The heavier, the better!',
        'Any time that old fisher beats me, I want a rematch!',
        'Stand firm! Even a fast swimmer loses if they fall in!',
        'Hauling nets gives me quite a grip. Wanna arm wrestle?',
        'Who’ll help me haul the anchor line? You up for it?',
        'Pond or sea pen, I know how to raise big, healthy fish!',
        'Think you can beat me in a swim? Two laps at least!',
        'I can spot a crooked mooring from across the dock!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Just for me? Awesome! No holding back—I\'ll take it!',
        'Ha! You sure can pick a gift. This is just my style!',
        'Thanks! You win this round, but I’ll top it next time!',
        'Nice! I’ll sing your praises to the gals on the dock!',
        'A surprise gift? Now you’ve got me tongue-tied!',
        'Thanks! Next gift contest, I’m bringing my best!',
        'All right, you’ve got a great eye. I’ll give you that!',
        'Thanks! This beats hauling in a full net any day!',
        'Careful, you\'re gonna make me blush... Heh, gotcha! Haha!',
        'Oh yeah, now THIS rocks! Love it—seriously!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa, that\'s it, THAT\'S IT! Where on earth did you find it?!',
        'Hahaha! Alright, I lose fair and square—you beat me to it!',
        'WOOHOO! Think they heard me across the sea?',
        'I barely had time to wish and here it is! You’re fast!',
        'Okay, okay, I tap out—you\'re officially the gift champ!',
        'I’m tearing up! I can’t blame the sea breeze this time!',
        'You remembered my wish! You deserve a big THANK YOU!',
        'Next meal on the dock’s on me! Nobody touch the tab!',
        'The whole dock’s gonna hear what a gift champ you are!',
        'Thank you so much! ...Heh, you actually left me speechless!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’ve got your gift ready! Hurry up and get it!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'My gift’s yours now! If you love it, shout it out!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Race you, even at a walk! First one around the Manor wins!',
        'I love seeing waves charge the shore in rows. Fires me up!',
        'A gutsy gull tried snatching my bun—one glare sent it flying, ha!',
        'I’d name the biggest fish Boss. Got a ring to it, right?',
        'Think a lamb could outrun me on four legs? Ha, I doubt it!',
        'Next time the sea’s calm, I’m going for a good long swim!',
        'Do you walk slowly to think? My ideas come faster at speed!',
        'I’d race a mine cart even carrying a basket of fish!',
        'I’m the loudest in the Manor! Who wants to challenge me?',
        'One whiff of salty sea air and I wanna grab the helm!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I bet I can beat you at buttoning up a raincoat, too!',
        'I’ve sailed through storms. This rain won’t scare me!',
        'Rainy lap contest! Fewest mud spots on your shoes wins!',
        'Even under all those raindrops, I can spot a fish splash!',
        'Hear the rain roaring on the waves? Sounds like the sea cheering!',
        'In the rain I check every mooring myself. Knots matter!',
        'I sail all the time, but I’ll let the fish win at getting wet!',
        'If rain keeps me ashore, I’ll find a knot-tying rival!',
        'Want a shouting match? Ha, I can drown out the rain!',
        'Let’s see who finds more shells after the rain. I’ll go all out!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Feeding time! Swim fast, let’s see who gets the first bite!',
          'First bite takes first place! Ha!',
          'Watch this long throw—bam! Bet nobody tosses farther than that!',
          'Take your time back there! I saved some for you!',
          'Fish going for food can get rowdier than the morning docks!',
          'Grab a handful! Bet I draw way more fish to my side than you!',
          'Chomp it down! Big, fat fish make me look like a total pro!',
          'Hey, splashing my face won’t earn you an extra bite!',
          'I can’t toss it all at once! I save a handful for the shy ones.',
          'I love that rush for food. Just like me in a race!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Watch that bobber! It has to sink. A wiggle won’t fool me!',
          'I’ll take on anyone! First to land a fish wins!',
          'Shh… Easy now. A big one might be nosing around my hook!',
          'Even if the wind blows my line sideways, I can hold steady!',
          'Waiting on fish is worse than waiting on people! Bite already!',
          'Grab a rod! First big catch wins, loser buys dinner!',
          'Hmph, if this cast misses, I’ll make it up next time!',
          'If I hook a big one, hold that bucket steady for me!',
          'Even my bait’s handpicked. I’m due for a big win!',
          'Think you can outwait me, fish? Ha, we’ll see who wins!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’ve got my eye on {item}! First to find a match wins!',
        'Race you to find {item}! I can’t wait!',
        'I’ll win at wishing too! Get this—I want {item}!',
        'Getting {item} would beat hauling in a full net!',
        'Honestly, I’m so busy thinking about {item} I forget to race!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Get your gift today! I’m less restless waiting for a bite!',
        'Grab your gift before I spill the beans to my crew!',
        'I remembered your gift. You remember to grab it today!',
        'This gift’s just for you. Relax, it won’t bite!',
        'Come get your gift before it turns into an old sailor!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'If the fish and I had a lazy contest, who’d you bet on?',
        'I’d bet the crew you’d show up. Hey, I’d have won!',
        'If my oar could talk, first thing it’d ask for is a break!',
        'I rowed into the wind for ages. The shore never moved!',
        'My crew can patch sails, but will they darn my socks? Ha!',
        'I’ve got a new joke… Wait, even I’ve heard this one.',
        'My line dipped and I got so excited! I caught seaweed.',
        'Wanna learn a knot? Help me undo it if we get stuck!',
        'My crew splits bread evenly. I like the bigger half!',
        'Guess where I tan most? Backs of my hands. Blame rowing!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Lucky day! A catch without casting a net!',
        'Thanks, thanks! Man, I turn to mush when folks are this nice.',
        'Let me put my oar down and take your gift with both hands.',
        'Sweet! Miles better than the soggy old boot I reeled in!',
        'Thank you—no jokes this time, scout\'s honor... seriously.',
        'Thanks! Thinking of this will make rowing feel easier.',
        'Wait till I brag to the crew about this gift!',
        'Ha! I thought you came to borrow an oar. A gift instead!',
        'Alright, I\'ll take it gladly—really appreciate it!',
        'Now I owe you a pot of fish chowder—on my tab, anytime!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hey, that’s really it! Where’d you find it?',
        'You really stumped me. For once I’m lost for words!',
        'Usually I\'m quick with words, and now I\'m totally blank...',
        'I raved about this so much my crew begged me to zip it!',
        'Quick, let me see close up... Oh man, it\'s the real deal!',
        'Next fish chowder’s on me! The whole dock’s invited!',
        'Trying to make me cry? I can’t blame the sea breeze now.',
        'I’ll take this luck to sea. Might land a big one!',
        'All jokes aside, thank you. I really mean it.',
        'I’m so happy I’d row in circles right now!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s all set. Don’t forget to grab it today!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'My gift’s reached you! My heart’s back in port!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'My arms get all the work at sea. My legs need a walk!',
        'Sleepy lambs make the same face my crew makes at my jokes!',
        'A calm sea looks like a big fresh pancake. Makes me hungry!',
        'If only my jokes made as much noise as a mine cart!',
        'I’m steadier on solid ground than on a rocking deck, ha!',
        'When fish stare at me, I swear I owe ’em money!',
        'I’ve got a great new joke! I just need a punch line…',
        'Let my mind wander and I head for the sea. Beats a compass!',
        'I love mending nets in the sun. Someone has to wake me up!',
        'Break up a gull fight? Nah, I’d lose!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Fish in water, me in rain. Does this count as swimming together?',
        'I borrowed this coat. Keep back, it smells like salted fish!',
        'No sailing in this downpour—bet the crew\'s below deck playing cards.',
        'My hood leaks. I’ve got my own little rainstorm down my neck!',
        'Rain on deck sounds just like somebody spilling beans!',
        'I walk around puddles. I get enough water at sea!',
        'I check lines twice in the rain. Boats love sneaking off!',
        'No laughs at my jokes? In the rain I can say I didn’t hear ’em!',
        'No umbrella? Ha, don’t count on this coat fitting two!',
        'Let\'s hunt shells after the rain—I know all the best tidepool spots!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Chow time! Single file now, no cutting, big guys!',
          'Got your bite? Make way for the rest! No tickets needed!',
          'Toss it just right and the water looks like it’s boiling!',
          'Those eager mouths remind me of my crew at the dinner bell!',
          'Easy, now! I can’t dive in and pat your backs if you choke!',
          'Not gonna lie, I taste-tested this batch... Heh, kidding! No way!',
          'I’ll toss the shy ones extra. Nobody goes hungry!',
          'Eat up and grow huge—don\'t forget who fed ya when you\'re famous!',
          'Wanna feed \'em? Keep your fingers high—they\'ll nip when excited!',
          'I call the fish first. At least I know the crew can hear me!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'A bobber wiggle? I wait. Could just be a wave teasing me.',
          'Fishing\'s all about patience—with fresh dinner as a sweet bonus!',
          'If the sea breeze hooks my hat, I’ll fish it right back!',
          'I caught an old boot last time. Shall we go for a pair?',
          'Shh—fish have crazy good ears, better keep our voices down!',
          'Once I cast, who’ll lose patience first? Usually me, ha!',
          'Fish with me? Keep your feet back. My hook loves boots!',
          'My buddy made me take this rod. If I strike out, I blame the rod!',
          'Waiting on a bite’s prime joke time! Wanna hear one?',
          'If I get lucky and land a fat one, half the chowder’s yours!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Don’t laugh, but I call out for {item} in my dreams!',
        'If I got {item}, I’d row fancy circles for joy!',
        'My crew almost knows my wish list by heart. Yep, {item}!',
        'I’m more eager for {item} than for a big fish to bite!',
        'No kidding this time. I’d really love {item} today.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, I saved you a gift! Come grab it!',
        'Gift’s ready! Get it before I get busy!',
        'Your gift’s been ready for ages. Grab it on your way!',
        'I picked your gift as carefully as I measure!',
        'Hey, your gift\'s right here! Don\'t make me chase you down!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Hold on, lemme finish measuring... Alright, what\'s up?',
        'A jam? Stop the machine! Find the cause before fixing it.',
        'If I’m even a hair off, I have to start over!',
        'Something urgent? Out with it, I’m listening!',
        'Anyone can borrow my calipers. Just put ’em back!',
        'I swap worn gears right away. Delays cost time.',
        'Fingers clear of the gears! Even slow ones pinch fast!',
        'I can forget a meal in a rush, but never a measurement!',
        'Don’t overlook a single nut. One loose one can stall you!',
        'Ooh, perfect timing! Lend a hand and steady this board for me!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, for me? Sweet—thanks a ton!',
        'Good thing I wiped my hands! No oil on your gift. Thanks!',
        'Hey, nice pick! Right up my alley!',
        'Thanks! I’ll gladly take it!',
        'No job’s too urgent to thank you first. Mighty thoughtful!',
        'Hey, your picks are more precise than my ruler!',
        'Thanks! Swing by next time and I\'ll teach you to tune gears!',
        'I’ll take it! Now you’ve got a hand free to help me!',
        'You brought me a gift? You didn’t have to!',
        'Ha, getting a gift beats fixing a machine!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Yes, yes! Just what I wanted, right down to the last detail!',
        'I was just thinking of this. Now that’s fast!',
        'I wiped my hands just in time for my wish! Thanks!',
        'You found it! I’ve had my eye on this forever!',
        'Ha, you took my wish seriously! Good on you!',
        'Give me a second to grin… Ha! Thanks a million!',
        'Thanks a million! You just saved me a whole trip!',
        'Haha, I don\'t even know what to do with my hands—I\'m stoked!',
        'You even found this? I’m impressed!',
        'Ask me what a surprise is and I’ll tell you about today!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s been ready and waiting—come grab it!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Gift delivered! I’m getting right back to work!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I can’t sit still! Even out for a stretch I look for work.',
        'Give me a road and I’ll pace off its width. Wanna try?',
        'I can tell a cart wheel’s out of line just by the clunk!',
        'Show me a crooked doorframe and I itch to straighten it!',
        'Race you! Why waste time even on a stroll?',
        'Too long without my tools and my hands itch. Bad habit?',
        'New supplies in the Warehouse? I’ll be first to check quality!',
        'Sea air nearly blew my plans away once. I use clips now!',
        'I check how straight the rows are. Blame all that measuring!',
        'Let’s walk and talk! No point standing around.',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'When it rains, I shut the shop windows to keep the wood dry!',
        'I rolled these sleeves up twice. They’re still in the way!',
        'Puddles? I check for clogs, then measure the drain!',
        'My plans are under my coat. I won’t let one corner get wet!',
        'I hate rain delays! I always check the sky before going out.',
        'Skip the puddles. Who knows how deep they go?',
        'When will it stop? I wish I could tell with a ruler!',
        'Rain won’t drown me out! Hear me all right?',
        'My shoes are soaked! I’ll change and get right back to work!',
        'Machines rust fast in the rain—note to self, give \'em extra oil!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Straight up, I want {item} today!',
        'I put my wish list on the back of my plans. See? {item}!',
        '{item}! I know exactly what I want this time!',
        'Quick wish before I get busy! I’d love {item}!',
        'I can’t get {item} off my mind!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s ready. Come by when you have time today.',
        'I saved you a little gift. Come see if you like it.',
        'Your gift\'s ready whenever you are—no rush at all.',
        'When you have a moment today, remember to take your gift.',
        'I\'ve been saving a gift for you—I\'ll be right here waiting.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Have a seat. I’ve got one last tap of the mallet to go.',
        'I check the joint first and trim until every gap’s gone.',
        'Take your time on a tenon. Trim a little, test the fit.',
        'If the wood’s damp, I let it dry before working it.',
        'Wanna learn? Easy—start by holding the mallet nice and loose.',
        'It’s all right. Let’s see what went wrong and try again.',
        'A sharp plane takes less effort. It just glides along.',
        'When I tap wood, I pause if the sound changes.',
        'Once it took three tries to get a tenon just right.',
        'Tired from running around? Take five—I just steeped hot tea.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'You brought me a gift? Let me put my mallet down and sit.',
        'You put some thought into this, didn’t you? Thank you.',
        'Thank you. It warms my heart to know you thought of me.',
        'You always pick something I like. This time, too.',
        'Thank you. I’ve still got sawdust on my hands!',
        'Thanks… I’m better with my hands than with words.',
        'The more I think about your gift, the more I like it.',
        'Mm, this is really something special. Thank you so much.',
        'You made a special trip? Come sit and rest a while.',
        'Thanks. Let’s make something together when we have time.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'You really found what I’d been hoping for!',
        'I’ve so looked forward to this… How can I thank you?',
        'Don\'t run off yet—let me take a real good look at this.',
        'Last time I felt this good, a tricky tenon finally fit.',
        'I meant to pick it myself on a break. What a surprise!',
        'I’ve waited so long… Now I’m too happy to speak.',
        'Now I feel like humming along with my hammer.',
        'How did you pick it? I’d love to hear when you have time.',
        'I’ll always remember your kindness. Thank you so much.',
        'Even a job well done doesn’t make me this happy.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Come by when you’re free today.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'I’m glad you got my gift. Take your time going home.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Some jobs make more sense if I think them over on a walk.',
        'Evenly spaced fence posts tell me someone took their time.',
        'How do they fit cart wheels? I’d like to watch someday.',
        'Sea air can leave wood damp. I keep an eye on it.',
        'Let\'s take it slow—no hurry at all, this yard isn\'t going anywhere.',
        'Would a straight branch make a good mallet handle, I wonder?',
        'I like walking the way I work. Slow and steady.',
        'Squeaky hinge? Try two drops of oil before replacing it.',
        'I like counting my steps on a walk—settles my mind right down.',
        'Think sheep choose wood with straight grain to chew on?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'With this rain, I’d better cover the workshop lumber well.',
        'You settle into a raincoat like you do a new mallet, with time.',
        'Listen—rain sounds totally different hitting wood versus stone.',
        'When it rains, I feel for damp spots before I plane the wood.',
        'Easy now. If there’s moss on the stones, rain makes it slick.',
        'Follow the rainwater and you can tell which way is downhill.',
        'A rainy day’s just right for sitting down to tell a long story.',
        'My coat’s damp at the hem. I’ll dry it later.',
        'Chilly? I’ve got a stove going. Come warm your hands anytime.',
        'Damp wood swells. Best let it dry through before gluing.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'As for wishes, I’ve been hoping for {item} today.',
        'I’m really looking forward to {item}…',
        'Every pause between taps, my mind drifts back to {item}.',
        'No rush. Could you keep an eye out for {item} today?',
        'My wish list’s simple enough. I’ve put down {item}.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s ready. Let me clean my hands and give it to you.',
        'I\'ve got a gift waiting for you—just wipe your hands first!',
        'I set your gift aside. Remember to collect it today.',
        'I have your gift ready. When will you be free?',
        'Busy cleaning, but I remembered your gift. Come get it.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Stay there, please. You’ll get dusty near the stove.',
        'I finally got the counter clean. Look, I can see myself.',
        'I like to pick clean materials, free of impurities.',
        'If your sleeves get dusty, brush them off outside.',
        'My goggles fogged up again. Let me wipe them clear.',
        'Cloudy liquid? I check the filter cloth first, naturally.',
        'Hm, did you need me for something? Go right ahead.',
        'Have you washed your hands? Then come look closely.',
        'I like checking the liquid against light. Clarity matters.',
        'This rag won\'t wash white anymore—time for a brand-new one.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Thank you. I just wiped my hands clean.',
        'Mm, I really do like this—thank you so much!',
        'You thought of me while I was busy cleaning. Thank you.',
        'I’d just taken off my gloves when you came. Thank you.',
        'You picked this out for me? Not bad—you\'ve got great taste!',
        'Thank you—I\'m not big on fancy words, but this made my day!',
        'I feel as bright as my freshly polished goggles.',
        'I can’t find fault with your taste in gifts.',
        'Hmm… I am rather picky, but I really like this.',
        'Thanks! Next time you visit, I\'ll let you watch a fresh pour!',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'This is exactly what I’ve been wishing for!',
        'Just what I wanted. Where did you find it?',
        'I’d just wiped my hands, and here’s my long-awaited gift.',
        'I’ll write down how I feel today in my neatest hand.',
        'You took even my little wish to heart? Thank you.',
        'Exactly what I hoped for. No complaints this time.',
        'Let me clean my goggles for another look… It’s really here!',
        'Was I smiling? I suppose I couldn’t help it.',
        'Can you tell from my face how happy I am?',
        'Thank you. It’s been a while since I was this pleased.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Please pick it up today.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'I finally gave you my gift. It took me ages to choose.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Even with a spotless Workshop, I need fresh air sometimes.',
        'I can’t leave even one fallen leaf when I sweep the yard.',
        'If a mine cart kicks up dust, let’s not walk behind it.',
        'I wipe my goggles after a sea breeze. It leaves salt behind.',
        'Lambs are sweet. If only mud didn’t stick to their wool.',
        'I like a pond so clear you can see the bottom.',
        'If you’ve got muddy soles, wipe them before going in.',
        'On sunny days, I hang clean cloths in a row. So tidy.',
        'I’m out for a quick breather. Then I’ll tidy the Workshop.',
        'If only I could polish paving stones to a mirror shine.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'The rain cleared the dust from the air. I can breathe easily.',
        'This coat’s new. I wiped it down inside and out last night.',
        'Mud on my hem again… I’ll wipe it off as soon as I get back.',
        'I’ll wipe the stove again. Damp air leaves water spots.',
        'Mind the puddles. I can’t bear getting splattered with mud.',
        'Rainwater looks clear, but I won’t risk grit on my tools.',
        'Raindrops all over my goggles—I can barely see the path ahead!',
        'You know, listening to a quiet rain like this isn\'t bad at all!',
        'My soles are muddy. I need a mat by the Workshop door.',
        'I’m looking forward to a spotless yard after the rain.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'You know, I’d quite like {item} today.',
        'I made a clean copy of my wish list. See? {item}.',
        'I took my time choosing. I’d like {item}.',
        'Even as I wipe the stove, I’m hoping for {item}.',
        'Would you keep an eye out for {item} for me?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s ready. Handpicked by me, so you can trust it!',
        'Get your gift! I pick as carefully as I choose materials.',
        'I remembered your gift. Come collect it today!',
        'Here\'s your return gift—take it, it\'s the real deal!',
        'I\'ve got a gift ready for you too—come pick it up!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Want to see how I control the heat? Watch closely!',
        'Which way do you look to check the filtrate for clarity?',
        'I can get two grades from one blend by changing the heat!',
        'I wore another hole in my gloves. I’ll patch them later.',
        'Some outsider called my craft luck. Hmph! What do they know?',
        'Wanna learn the real craft? Watch me do it three times first!',
        'Miss the heat by a hair, and the flavor\'s miles off!',
        'I’ve worked on this blend for two weeks. It’s almost right.',
        'I puzzled over something for days and solved it. Curious?',
        'To judge quality, get the angle right. I’ll show you!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Heh, looks like mighty fine stuff!',
        'Thanks! Won\'t argue with you—I\'ll take it gladly!',
        'Ha! You’ve got quite an eye!',
        'I just got my gloves off in time for your gift. Thanks!',
        'Gift picking’s a craft too! You’ve mastered it!',
        'Thank you. You put real thought into this!',
        'Good choice. And I don’t hand out praise lightly!',
        'You made a special trip for me? I’ll remember that!',
        'You chose this with care. I can tell!',
        'Thanks! Next time, I’ll teach you a few trade secrets!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hold on… Yes! Just what I had my heart set on!',
        'Fine work! You found just what I’d hoped for!',
        'I was still mulling it over and you found it! Good eye!',
        'Haha, now THIS is great! Thanks a million!',
        'Let’s see… A proper pick. Exactly what I wanted!',
        'You remembered my wish to the letter. Mighty kind!',
        'You made my day—tell you what, I\'ll teach you a trade secret!',
        'Ha! I’ll tell my apprentices about that eye of yours!',
        'Fine craft is rare. A friend who knows me is rarer still!',
        'I’ll say it plain. It’s just what I wanted. Thanks!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s all ready—come claim it!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'There’s your gift! I know the real thing, don’t I?',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I’m stretching my legs while the liquid settles.',
        'Train your eye on the sea. See how color changes with depth?',
        'Even from afar, I can tell the grade of ore at a glance!',
        'Clear pond water makes me wonder what else I could filter out.',
        'Close your eyes. How many scents can you pick out?',
        'Even fine crops need the right technique in the Workshop.',
        'Want an eye for quality? Look closely wherever you go.',
        'Judge the tint of your filtrate in good light. No guessing!',
        'I air my hands often. Too long in gloves turns my fingers pale.',
        'Folks say I\'m glued to my pot—hmph, I know how to enjoy a walk too!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain looks clear, sure, but it\'s full of grit—don\'t go drinking it!',
        'I chose this tight weave myself. It keeps every drop out!',
        'Damp air means I\'ve gotta keep the Workshop flame extra steady!',
        'Let grit settle in a puddle and the water clears. Same principle!',
        'Rain helps me settle down and think about my craft.',
        'Hear how rain taps differently on a pot lid and the bottom?',
        'Wet gloves stick. Dry your hands before putting them on!',
        'Walk like you learn a craft. Get one step right, then the next.',
        'Rainy air smells crisp—just like a freshly rinsed filter cloth!',
        'Catch a pot of rain. Later I’ll show you the grit inside!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’ll tell you straight. I want {item} today!',
        'I’m hoping for {item}. I trust your eye!',
        'I made a wish as I waited for the liquid to clear. {item}!',
        'Getting {item} today would feel mighty good!',
        'Hmph, even I have wishes—and today it\'s {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, I saved you a gift! Remember who to look for!',
        'I know the date! You can pick up your gift today!',
        'Your gift\'s right here—come sign for it! Just kidding!',
        'Don’t worry, I didn’t count your gift as inventory!',
        'I’ve still got your gift! Remember to pick it up today!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Well, look who\'s here! Hunting for stock, or visiting me?',
        'Click! Hear that? My counter said hello before I could!',
        'Two carts at once and I could use an extra pair of hands!',
        'Three crates short? I checked. He’d miscounted!',
        'When counts don’t match, first I ask who handled the goods.',
        'My counter’s sticking again. I’d better oil it.',
        'Guess my daily click count! Get it right and tea’s on me!',
        'Ha, need a hand? Cut to the chase!',
        'Don’t lean on stacked crates! Who’ll put them back?',
        'Busy? If you’ve got a minute, let’s chat.',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wait, for me? Nice—thanks a bunch!',
        'For me? Then it stays off the Warehouse books!',
        'Hey, you’ve got a knack for picking gifts!',
        'Thanks! Click! One more good thing today!',
        'Ooh, classy pick! You\'ve got a seriously good eye!',
        'A gift out of the blue? Lemme guess—you want a favor, right?',
        'Got it, thanks! That kindness is one for the books!',
        'You picked this? It suits me better than my own picks!',
        'Thanks! Next time you need stock, ask me. I know the way!',
        'Right on target! I love it!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hold it! That’s straight off my wish list!',
        'You remembered my wish! Your memory’s almost as good as mine!',
        'For all my calculations, I didn’t see this gift coming!',
        'Whoa... you actually made me forget to click my counter!',
        'I’ve had my eye on this forever. Ha, finally!',
        'Thanks! I’m so happy I could count another cartload!',
        'I’m putting this favor on page one of my ledger!',
        'I\'m usually quick with a comeback, and now I\'m speechless!',
        'With an eye that sharp, you oughta come help me pick stock!',
        'I’ll put this in my notes, right up top where I’ll see it!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’ve saved your gift. Come claim it!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Click! You claimed your gift. Now the books balance!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Click! Guess what I’m counting! Even my steps get a tally.',
        'I bring my counter on walks. My fingers miss the clicks!',
        'Ask me to count cart runs and I’ll sort full from empty too!',
        'I learn crops by sight so I know them when they come in!',
        'How long do 100 steps take you? Want me to count?',
        'How do you count swimming fish without counting any twice?',
        'I like a break in the sun, but the numbers keep popping up!',
        'Counting a crew’s harder than counting crates. They move!',
        'One crooked stack by the Warehouse and I’ll spot it!',
        'A ledger entry comes to mind. Ha! My head outruns my feet!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I’d better check the Warehouse roof for leaks in this rain!',
        'My counter’s safe in my pocket. Wet gears won’t click!',
        'Click! If I count puddles too, my counter won’t get a break!',
        'Worst thing about rain? Smudged ink on a delivery slip!',
        'Keep the door clear in the rain! Who’ll hold my umbrella?',
        'I can count stock. Raindrops? Ha, you win!',
        'Raising crates in the rain beats counting losses later!',
        'My coat’s a size too big! It puffs up like a crate in the wind!',
        'Rain clears my head. I fly through the books to that sound!',
        'Give me a hand with crates after the rain? I’ll owe you one!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Click! I’ve logged my wishes. See? {item}!',
        'Anything on my wish list in stock? {item}!',
        'I’ve run the numbers! Today I’d love {item}!',
        'I’d like {item}. Relax, it’s not on your tab!',
        'I’ve done the math three times. I still want {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Um... I\'ve been keeping your return gift safe right here.',
        'I have a gift for you. Please stop by when you’re free.',
        'I set your gift aside. Could you get it today?',
        'Um, I got a gift for you... I really hope you\'ll like it.',
        'Your gift’s ready. Just come by today.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, hi there... Looking for something in the Warehouse?',
        'Even one crooked crate makes me want to straighten the row.',
        'I’m happiest when every crate’s in place after the count.',
        'What are you looking for? I know where everything is.',
        'Hello… Let’s take things nice and steady today.',
        'I try to find the safest place for each new crate.',
        'Sorry, I had my head down… I was counting crates.',
        'My voice is a little soft… Can you hear me?',
        'Could you tell me before moving crates? I log each spot.',
        'What weather do you like? I like sun and a light breeze.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, really, for me? Thank you so much!',
        'Oh... getting something this nice, I hardly know what to say.',
        'I\'ll take really good care of it—thank you!',
        'I’d like to write about your gift in my notebook.',
        'Your gift made me feel warm inside.',
        'Thank you… I can’t quite say how happy I am.',
        'Um, may I ask… what made you think of giving me this?',
        'I’ll gladly take it. I’ll remember your kindness, too.',
        'Did you pick this just for me? That’s so thoughtful.',
        'Thank you… Am I blushing a little?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh! This is just what I’ve been wishing for!',
        'You remembered my wish so well… That feels lovely.',
        'Thank you so, so much—I\'m so happy my palms feel warm!',
        'Sorry… My hands shake a little when I’m excited.',
        'I’ve wanted this so long. Now I’m a little shy…',
        'I’ll date the first page so I’ll always think of you.',
        'My eyes are stinging… I’m just so happy!',
        'My wish came true. Now I can’t think what to say…',
        'This is the best gift I’ve had all year. Thank you!',
        'Um… can I thank you again? Once doesn’t seem enough.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Um... your return gift\'s right here whenever you\'re free.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You took my gift… I was worried you couldn’t hear me.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oh, what a nice surprise to meet you out here.',
        'I keep looking back at a neat stack, even from far away.',
        'If a lamb comes close, can I pet it? It won’t butt me, will it?',
        'I’m still not used to how big the yard is next to the Warehouse.',
        'Mine carts sound quite different from our crate trolleys.',
        'I can’t count the waves. The sea’s so vast it makes me uneasy.',
        'Out for a walk too? If you don\'t mind my pace, could I tag along?',
        'Sometimes I even remember where pebbles lie… How embarrassing.',
        'When it’s sunny, I like standing in the shade a while.',
        'I could stay ages by quiet water with a little breeze.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'When it rains… I feel better with the crates stacked indoors.',
        'This raincoat\'s a bit roomy on me—the cuffs keep sliding down.',
        'Can you hear my voice over the rain?',
        'In the rain I want to move crates away from the door.',
        'I avoid puddles. It’s embarrassing when my wet shoes squeak.',
        'If the paths are quiet, I rather like a walk in the rain.',
        'No raincoat? Don’t stay out long… Should I get you one?',
        'I saw a drip under the Warehouse eaves and wrote it down.',
        'Rain tapping softly on my coat sounds almost like a gentle knock.',
        'Shall we find some shelter together till the rain stops?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Um… I’m hoping for {item} today.',
        'I’ve been quietly wishing for {item}.',
        'I tucked my wish list into my notebook. See? {item}.',
        'Could you look out for {item} if you have time today?',
        'I’ll whisper my wish… {item}.',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your return gift\'s all set! Come guess what I picked out!',
        'Come get your gift! I wanna see your face when you do!',
        'I keep thinking as I write… You haven’t got your gift!',
        'I circled today’s date! You can pick up your gift now!',
        'Your gift\'s right here—be sure to tell me if you love it!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ooh, you\'re here! Look, look—this bottle just changed color!',
        'Why do worms come out after rain? I’m dying to know!',
        'Let me jot this down… Done! What’s up?',
        'Even failed experiments make me curious. What changed?',
        'Could you tell fresh crops apart by smell alone?',
        'Shh, don’t touch that jar! The powder’s settling!',
        'I dreamed of an experiment and got up to write it down!',
        'Help me out! Is the liquid in this cup blue or purple?',
        'I filled another notebook! I’ll need a new one soon.',
        'Seen anything odd in the yard lately? Tell me everything!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wow, for me? What made you think of a gift?',
        'Ooh, a gift makes my heart race! Can I check my pulse?',
        'Thank you! Can I sketch this in my notes? Just a doodle!',
        'Question! What do you look for first in a gift?',
        'Aw, what made you think of getting me this? Best surprise!',
        'Thanks! This goes right at the front of my notebook!',
        'Let me look closely… Wow, where did you find this?',
        'What was I going to ask? I got so happy I forgot!',
        'I’m so happy! You’ll come visit again, right?',
        'Thanks! Is my ruler long enough to measure all this joy?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa, that’s it! Where on earth did you find it?',
        'I sketched this a dozen times! Look, look—right on this page!',
        'Wait, let me breathe… Nope! I can’t calm down!',
        'You remembered my wish? How’s your memory so good?',
        'Amazing! I have to write it all down while it’s fresh!',
        'A big star for today’s page! That’ll make it easy to find!',
        'I pictured this so often! Who knew I’d be this happy?',
        'Thanks! My wish came true, so why do I have MORE questions?',
        'Ooh, my heart\'s racing! Think I should log this feeling too?',
        'How long did it take to get it to me once you found it?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’ve got a gift ready for you! Come grab it!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Now that you’ve seen your gift… Did you guess right?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Fieldwork! Ever seen an ant carry something bigger than itself?',
        'What makes rings on the water? Fish bubbles or wind?',
        'I found the oddest leaves! I’ll press them in my notebook.',
        'If sheep graze facing one way, is the grass sweeter there?',
        'I want to peek inside ore! What if there’s something new?',
        'Blue sea, green sea… Does the color change with the angle?',
        'From this angle I barely recognized the flower! Amazing!',
        'Ever measured your shadow? When’s it shortest?',
        'Close your eyes and listen! How many sounds can you tell apart?',
        'If a bug lands on your shoulder, can you hold still so I can see?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain! How many worms do you think will come up for air?',
        'Seen raindrops hit a puddle? Rings inside rings! So pretty!',
        'Notebook\'s tucked dry inside my coat, and I\'m dying to jot a note!',
        'Why does wet earth smell so special? I’ll note that down!',
        'Why do drops stay so round rolling over leaves? Amazing!',
        'This coat gets super stuffy, but hey—anything to keep my notes dry!',
        'Snails come out in the rain. Where are they hauling those shells?',
        'I caught some rain in a bottle. I wonder what’s in there!',
        'If there’s thunder, let’s time the gap after lightning. Wanna try?',
        'Think we’ll see a rainbow? I want to measure how wide it is!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’m curious! Got a match for my wish list? {item}!',
        'I’ve sketched {item}. I’d love the real thing!',
        'I can’t wait! I’m hoping for {item}!',
        'Guess what I put on my wish list! Hehe, {item}!',
        'Ooh, wait—eureka! I just realized I want {item} today!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hmm? Oh, my notes say you still have a gift to collect.',
        'Your gift’s ready… Yes, I have the date right. It’s today.',
        'I checked twice. This gift is definitely for you.',
        'Where’s my gift reminder… Ah, here. You can claim it today!',
        'I put a return gift aside for you—swing by whenever you pass.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hm... oh, hi! Sorry, you caught me right mid-thought.',
        'Three identical results. Coincidence? I’ll run more trials.',
        'Heh, hang on a second—something about these numbers looks off.',
        'Peek through my lens—these leaf veins actually split in two!',
        'I looked again. Good thing I did! My theory was wrong.',
        'Hmm? Oh, sorry. I tend to drift off when I’m thinking.',
        'Three days on one odd puzzle and I’m no closer to an answer.',
        'One question I always ask as I read… Where’s the evidence?',
        'I filled my journal. Half my questions are still open.',
        'Please sit down… Oh, the chair’s over there.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hm? Oh, is this for me? Well, thank you kindly!',
        'I was reading and almost missed your gift. Thank you.',
        'Let me take a closer look... Mm, this really is quite nice!',
        'Thank you. I just realized I’m still holding my journal.',
        'What made you choose this? Ah, I’m digging again.',
        'Thanks. I do like a second look through my magnifier.',
        'Thank you—sorry for spacing out on you just now!',
        'I\'ll gladly take it... Heh, honestly, this made my day.',
        'I’ll note this kindness before experiments fill the page.',
        'You actually thought of me? ...That\'s awfully kind of you!',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh! Exactly what I’d had in mind!',
        'Let me look closer… Yes, there’s no mistake. That’s it.',
        'Sorry, I laughed out loud. I’m just so pleased.',
        'I’d planned to look for it once my research wrapped up.',
        'Odd. I’d hoped for it so long and it still surprised me.',
        'What a surprise... give me a moment to gather my thoughts!',
        'I\'ve been hoping to get my hands on this for ages—thank you!',
        'This happy thought pushed the puzzle right out of my head!',
        'I’m so happy I can barely say it… Thank you!',
        'Thank you. I’ll take good care of your gift.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I remembered your gift. Come by for it today.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'I can cross “give you a gift” off my list now.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hmm, most of my walks are spent turning over a question.',
        'If a sheep always naps in one spot, can it still be chance?',
        'How many seconds between waves… Oh, I’m counting again.',
        'How fast do clouds really move? I need a reference point.',
        'How much louder is a loaded cart? Hard to tell by ear alone.',
        'I wonder how much the pond’s temperature changes in a day.',
        'When I’m thinking, walks seem shorter. Am I walking faster?',
        'Do grass blades grow in pairs? I’ll check before I write it down.',
        'Walking sharpens my mind. At least, that’s my experience.',
        'You take the left, I\'ll take the right—heh, no reason, just habit!',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Oh, it\'s raining... I was so deep in thought I didn\'t even notice!',
        'Good thing someone reminded me to grab this coat—heh!',
        'Funny how some raindrops ping sharp and others thud—wonder why?',
        'My journal’s under my coat, so I’ll keep my notes in my head.',
        'Can you infer the slope of the ground from a puddle’s shape?',
        'Can cloud thickness tell me how long rain will last? Worth a try.',
        'Raindrops on my magnifier blur the finer details.',
        'I study puddles in the rain. Once I walked right into one.',
        'Something about steady rain makes it easier to think—for me, anyway!',
        'Once this clears, I\'m checking the Field to see what popped up!',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’ve thought it over. I’d still like {item}.',
        'Hmm… I’ve thought about {item} all through this walk.',
        'I’ve put {item} on the wish list in my journal.',
        'I have a question in mind. I’m looking for {item}.',
        'I’ve had {item} on my mind lately.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, remember your gift! I saved it especially for you.',
        'I saved you a gift. Come on, take it already!',
        'Hands free? Here\'s your gift—grab it tight before I let go!',
        'I put thought into your gift! Come see for yourself!',
        'Take your gift. My customers can wait till you have it.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'I knew those steps were yours! I’ve got good ears, okay?',
        'Want to tie a knot? Give me your hand. Loop it like this.',
        'Tags face out so folks can read them. Obviously!',
        'That chair\'s empty—sit! My legs ache just watching you stand!',
        'Who can read tiny print? Write bigger. I’ve got paper!',
        'Wet soles? Wipe them by the door! I won’t catch you!',
        'Sharp corner? Fold it in… Oh, let me. You’ll cut yourself!',
        'I press loose seals down. Who has time to peek?',
        'Come find me if my knot slips! Hmph, as if it would.',
        'Tea too hot? Don’t rush it. I’ll let yours cool.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Addressed to… Ceri? Being on this end’s strange. Thanks!',
        'A gift? I thought you had something to ship! Thanks.',
        'This stays off the books! It’s for me, after all.',
        'Fine, I’ll take it. Wait! I haven’t thanked you yet!',
        'You came all this way? Have some water before you go!',
        'Your taste is… passable. Fine, it’s good! I’ll take it!',
        'I was checking my hands for wax! Of course I like it!',
        'You chose this yourself? Then… thank you. I mean it.',
        'So what if I wrote down the date? Can’t I be happy?',
        'Got it! Hmph, I’m not smiling… Fine, maybe a little.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'THAT’S IT! …Was I loud? I’m happy, okay?',
        'You remembered my wish list? Hmph. Good memory.',
        'Just what I wanted! I didn’t reach for it THAT fast!',
        'How long have I wanted it? Not long… Fine, ages!',
        'I meant to thank you calmly. I’m too happy to talk!',
        'You have to ask if I like it? Look at my grin!',
        'How’d you choose? Sit down first, then tell me!',
        'I’ll put your name on my wish slip. So I know who to thank!',
        'I wouldn’t trade it for anything! You chose it for me.',
        'Just what I wanted. Thank you… I’d even say it twice!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I saved your gift. Come take it so I can stop fussing!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Well? I gave you my gift. Tell me if you like it already!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'So what if I’m walking? I’m still thinking about knots!',
        'I always retie crooked knots. My hands can’t help it!',
        'Loose tarp? I have to tug it tight. Cargo can’t get wet!',
        'Button up against that sea breeze! I won’t fix your collar!',
        'Want to walk together? Just ask… Fine, I’ll slow down!',
        'When flowers scent my counter, I pretend somebody sent me some.',
        'If we find a seat, let’s rest a bit. Who said I was tired?',
        'Hmph, I wasn\'t waiting for you! Just happened to walk by here!',
        'So I carry candy! What if I meet somebody who missed a meal?',
        'Crooked labels bother me even from across the street!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'First thing in the rain, I check the covers. Obviously!',
        'Wait, my hood\'s lopsided?! ...Why didn\'t you tell me sooner!',
        'No raincoat? Get under cover or I’ll have to find you a towel!',
        'If rain holds up a delivery, I tell the customer right away!',
        'Go around puddles! If your shoes get wet, I warned you!',
        'Just hearing rain drum on a parcel makes my stomach twist in knots!',
        'I double-knotted my raincoat ties! Tie yours tight too!',
        'Rain sounds kinda nice... Hmph, doesn\'t mean I wanna stay out!',
        'Wet shoes? Change when you get back! I won’t have you shivering!',
        'Tea at my counter after the rain? It’s on my way, that’s all!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hmph, I\'m NOT thinking about {item}! ...Okay, maybe a little!',
        'I put {item} on my wish list. Hey, don’t read it out loud!',
        '{item}… I only think about it now and then!',
        'If I got {item}, I’d… Fine, I’d be happy!',
        'What do I want? {item}… I’m only saying it once!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Stop by before you leave. Your gift’s ready.',
        'I left a note in my folder to give you your gift.',
        'Your gift’s ready. I’d like to give it to you myself.',
        'Ever since your gift, I’ve wanted to give you one too.',
        'Your gift’s ready. Come by when you’re free. I’ll wait.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Have a seat. I always save this chair for you.',
        'Take your time—no rush, I\'ll keep the order folder open.',
        'An older lady chatted half an hour for one bag of salt.',
        'I check rain covers twice in case the weather turns.',
        'If ink runs, I’d rather check back with the customer.',
        'I breathe easier when I hear a delivery was on time.',
        'What can I do for you? Take your time. I’m listening.',
        'I once waited with a child who’d come about a parcel.',
        'Worn out lately? I can sit with you if you need a rest.',
        'I keep extra sealing wax so busy guests don’t have to wait.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, for me? Thank you—let me set my order folder down first.',
        'I thought you came to order. What a lovely gift. Thanks.',
        'I’ll gladly accept your gift. Thank you.',
        'Thank you. I’ll remember your kindness like a promise.',
        'Choosing a gift takes thought. How did you pick this?',
        'Thanks for making the trip—come sit and rest a bit first.',
        'Thanks… I’ll smile about this on my walks.',
        'This suits me so well—thank you for thinking of me!',
        'You picked this out yourself, didn\'t you? I truly love it!',
        'Thank you. I’ll always remember who gave me this gift.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh… How did you find it? I never expected this.',
        'I’m so happy I forgot what I was going to say.',
        'Yes, that\'s the exact one... I\'ve hoped for this for so long!',
        'Sorry… My heart’s so full I can hardly speak.',
        'You took even my little wish to heart. That means a lot.',
        'As a child, I waited in vain. This time my wish came true.',
        'I had so much to say… All I can manage is thank you.',
        'Let me just admire it quietly a moment—I really adore it.',
        'Give me a sec to sit and let this sink in... come sit too!',
        'I usually hear wishes. Today mine came true… Thank you.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Come by when you have time today.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'I gave you my gift in person, just as I promised.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Even outside I think of the orders in my folder. Habit, I guess.',
        'No need to hurry on a walk. Say what’s on your mind.',
        'When I hear wheels, I wonder if the customer hears them too.',
        'When a ship comes in, I wonder who’s waiting for it on shore.',
        'If a lamb bleats at me, I listen till it’s done. Just in case.',
        'I pick an easy road for deliveries before I look for shortcuts.',
        'Even on clear days I take rain covers. Better to be prepared.',
        'You\'ve been busy lately, huh? Be sure to catch a breather too.',
        'Each crate I send, I hope to hear it’s just what they wanted.',
        'Sitting somewhere quiet helps me find the words I need.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain\'s here—don\'t worry, I checked every cover twice before leaving.',
        'If you’ve got a raincoat, fasten the collar to keep water out.',
        'If rain holds up a delivery, I send the customer a note.',
        'No rush. The stones are slick. I’ll walk beside you.',
        'Let’s keep clear of the wagons. Those wheels splash mud.',
        'If I miss a word in the rain, would you say it again?',
        'How long will it rain? If you’d like to talk, I’ve got time.',
        'On rainy days I check wax seals twice to keep the water out.',
        'Get your shoes wet? I keep a dry towel behind the counter for you.',
        'I like talking with you to the sound of rain.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I have a wish I’d like to share… I’d really love {item}.',
        'Could you keep an eye out for {item} if you have time today?',
        'Honestly, I\'ve been hoping for {item} for quite a while.',
        'There’s something I’ve been hoping for, too… {item}.',
        'Finding {item} today would make it a truly wonderful day.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'The stars chose you! Come claim my gift.',
        'I drew a star on my chart to remind me of your gift. See?',
        'Your gift’s ready! Reach out and the seal will break!',
        'At last! I’ve been guarding your gift.',
        'By my star wand, this gift is yours alone.',
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Just in time! My star wand’s awake too!',
        'A mallet? Ever seen a mallet cast spells?',
        'Where do you stargaze? I’ll put in a skylight.',
        'This magic circle… ahem. It’s my foundation plan.',
        'That beam’s half an inch short. Here, try my ruler.',
        'You thought I looked cool? …Say it again.',
        'I foresee… another foot of overhang for that roof.',
        'Listen! The wood says this nail’s loose.',
        'Once I unseal this eye… Hey, hands off my patch!',
        'Know what to build yet? I’ve got the spell ready.',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'In the name of the stars, I accept your gift!',
        'A gift for me? I forgot my spell!',
        'I love it. Come a little closer… Thank you.',
        'I declare your gift the greatest treasure of the day!',
        'Even the stars didn’t see this coming! Thanks!',
        'I laid down my wand to take your gift with both hands!',
        'How’d you know I needed a break? Perfect timing!',
        'Let’s name your gift. How about Morning Star?',
        'Was my grin that obvious? I really do like it.',
        'Thanks! I’ll mark today with a star on my calendar.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'That’s it! My wishing spell worked… Thank you!',
        'I only told a shooting star. How did you know?',
        'You found it! Can I sneak off and grin for a minute?',
        'I had a speech to thank you, but I’m too happy!',
        'You granted my wish! Do you know magic too?',
        'Ten bad sketches, and you brought me the real thing!',
        'Just what I wanted! I name you my most trusted ally!',
        'I’ve waited so long to see this. Thank you.',
        'You guessed my wish! Can’t my patch hide a secret?',
        'The treasure I wished for… Quick, pinch me!',
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Come break the star seal!',
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You got my gift! I swear by the stars I’m not blushing!',
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s ready. Come take a look!',
        'I retied my bunny’s bow three times waiting to give you this!',
        'Got a minute? I’d like to give you your gift in person.',
        'Come get your gift. I took ages picking it out.',
        'My bunny and I have your gift! Look, those ears perked up!',
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hi! Let me put this beam down so I don’t bump you.',
        'Can you check if my bunny’s bow is crooked?',
        'I’d love to build a trellis for pink climbing roses.',
        'Look! This wood shaving curls up like a rose!',
        'I’ve got the beam. Can you guard those bunny ears?',
        'If I put in a garden swing for two… would you join me?',
        'What pink do you like? I love peach blossom pink.',
        'I made my bunny a rocking chair from scrap wood.',
        'Feel this armrest. I sanded it smooth as a petal.',
        'Should I carve two hearts on the bench? Too sweet?',
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Thanks! I’d just brushed off the last of the sawdust.',
        'For me? I thought you needed a hand.',
        'You picked it out for me? My cheeks feel warm.',
        'I love it! Come take a peek, little bunny.',
        'I made sure to take your gift with both hands. Thanks!',
        'Thanks for thinking of me! I’m fired up for work!',
        'A gift from you… What do I do with my hands?',
        'You gave me a gift and I checked my hands for sawdust!',
        'I was too busy grinning! Thanks for the gift.',
        'You’ve got great taste. I loved it at first sight.',
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'That’s it! I dreamed you gave me this last night.',
        'You remembered what I wanted… I’m so happy.',
        'At last! My heart’s pounding louder than my hammer!',
        'My wish came true! Can I give you a hug?',
        'I whispered my wish to my bunny. You heard it too?',
        'It’s what I wanted most! I need to sit down.',
        'I waited so long. I’m so happy I’m tearing up!',
        'That’s it! Thanks! My palms are all sweaty.',
        'How’d you find it? Tell me the whole story.',
        'I’ll write this down. You made my dream come true.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’m pickier with gifts than pink ribbons. Come get yours!',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'I was more nervous giving you that gift than lifting a beam!',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I’ve got your gift ready! No charge, I promise!',
        'I saved you a gift. Come on, don’t be shy!',
        'No price tag on your gift! I saved it just for you.',
        'Step right up for your gift! We’re friends, don’t be shy!',
        'I brought you a gift from up north. Come take a look!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Where do you want stories from? I’ve been all over!',
        'I talk straight in my trade. Ask me anything!',
        'Someone tried to sell me copper as silver. Me, of all people!',
        'Three days straight on the road nearly wore my soles flat!',
        'Here for a chat? Want tales of fine goods or fakes?',
        'I know the northern roads by heart, tea stalls and all!',
        'Wildest asking price you’ve heard? Go on, surprise me!',
        'Don\'t rush off—sit and chat while I give my feet a break!',
        'I feel the weave too. A pretty print won’t fool me!',
        'A good deal’s grand. A good chat with a friend beats it!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'A gift for me? Ha! I don’t owe you change, do I?',
        'Thanks a ton! Love how big-hearted and upfront you are!',
        'What a find! I’d never sell a gift from you!',
        'Even an old trader like me admires that eye! Thanks!',
        'I’ll gladly take it! I won’t forget this favor!',
        'Thanks! Just my taste. You’ve got a sharp eye!',
        'I check goods for a living. Your kindness? Genuine!',
        'This gift’s mine to keep. I wouldn’t sell at any price!',
        'Thanks! Your gift made the whole trip worthwhile!',
        'You’ve got an eye! Let’s compare notes sometime!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hey, that’s just what I wanted! Where’d you find it?',
        'All my travels and your gift suits me best!',
        'Well look at you—out-shopping a seasoned merchant like me!',
        'I knew it at a glance! Just the treasure I’d hoped for!',
        'Not selling this for all the Coins in the world—no way!',
        'Ha! Even my biggest deals never made me this happy!',
        'I’ve seen a lot on the road, but you really floored me!',
        'You remember my wishes better than a ledger! Thanks!',
        'That settles it! You’ve got a friend for life in Celine!',
        'Thanks! I’ll laugh about this all down the road!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’ve got your gift waiting. Come on over!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ha! One gift delivered, and you don’t owe me a Coin!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I’m out for a stroll, a chat and a feel for the market!',
        'I love walking the Manor! I get to see fine goods in the making.',
        'I check wool up close. No deals from a distance!',
        'Every ship that docks, I want first look at the rarities!',
        'I learned the hard way with ore. I check it before pricing it.',
        'Hey, want the word on a good find? Ask away!',
        'Years on the road and I still love a walk around the Manor!',
        'Anyone tries to lowball me? Ha, good luck!',
        'If I go east next trip, I’ll see what cloth’s in fashion!',
        'Inspect goods in good light! You’ll see the quality right off.',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'When it rains on the road, I tie down my tarp first!',
        'Trade road stories while it rains? I’ve got plenty!',
        'I traded for this coat down south. It keeps me bone-dry!',
        'In the rain I skip muddy shortcuts. Beats getting stuck!',
        'No coat? Take shelter! Every trader knows wet clothes cost time.',
        'Look twice in the rain! Wet goods can fool a sharp eye.',
        'Dodge those puddles! Soaked boots are murder on long road trips!',
        'Stopping to chat even in the rain? Now that’s a friend!',
        'Years on the road—I\'ve logged more rainy miles than sunny ones!',
        'When the rain stops, I’ll tell you how I used a tarp as a roof!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Come on over! I’ve got tales from every corner!',
          'Passing through? Say hello! Hear me all right?',
          'Hey, you over there! Yes, I’m waving at you!',
          'I’m Celine and I’ll say it anywhere! Name your price up front!',
          'Working a crowd\'s an art—takes a booming voice and eagle eyes!',
          'You’d know Celine’s wave from halfway down the street!',
          'Give me a shout! Ha, let’s see who’s louder!',
          'Curious about life on the road? Come over and chat!',
          'Sore arm or not, I keep waving! Can’t miss an old friend!',
          'Step right up! Stay for a chat!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Straight up, I’m hoping for {item} today!',
        'I’ve had {item} on my mind on the road. Got any?',
        'My wish list’s no secret. Here you go—{item}!',
        'I’m looking for {item}. Got a match for me?',
        'However far I travel, I remember today’s wish. {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s all set. Come by for it today.',
        'I saved you a gift. No haggling this time!',
        'Come get your gift. Kindness needs no weighing!',
        'All I can remember today is to remind you of your gift!',
        'Gift’s all ready. Pick it up on your way by today.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'I just polished my brass scale. Quite a shine, huh?',
        'Am I tired from the road? Ha, ask my scale first.',
        'Ever tried weighing yourself on a scale? Just kidding!',
        'Once my scale and I waited out a storm over three pots of tea.',
        'Take your time. Look things over before you decide.',
        'Have a seat. I’ve got tea, though it’s a bit cool.',
        'A fellow tried fake weights. I politely saw him out.',
        'Ten years with this scale—honestly, it\'s steadier than I am!',
        'Anything you wanna know, just ask—I\'ll always shoot straight.',
        'Hey, be honest. Did you miss me or my little scale?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Shall I weigh it first? I’m kidding. Thanks!',
        'Well now, that\'s a rare treat—much obliged!',
        'A free gift for me? Even my brass scale looks stunned!',
        'Thanks. I wouldn’t sell this kindness at any price.',
        'What a pick! With an eye like that, you\'re a natural trader!',
        'Thank you. I’ll have hot tea waiting next time.',
        'Thank you—and honestly, zero jokes this time. I mean it.',
        'Trying to put me in your debt? I’ll gladly owe you one.',
        'More kindness than my little scale could weigh. Thanks!',
        'Thanks. The memory will keep me company on long trips.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh… just what I’d hoped for. Where did you find it?',
        'I was still weighing my wish and you granted it! Thanks!',
        'I’m usually quite the talker. You left me speechless!',
        'Weigh this much joy and my little scale would give out!',
        'Thank you… Let me catch my breath and take this in.',
        'I meant to go looking myself. Saved me some shoe leather!',
        'Heh, you remembered my wish. That makes me happy.',
        'Excellent! Next time we share a drink, it’s on me!',
        'After ten years, my scale gets to hear me brag about you!',
        'Alright, alright, you win hands down—color me impressed!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I saved your gift. Stop by when you have time today.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'My gift’s all yours. Does my gratitude carry weight?',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I’m stretching my legs. My scale gets a stroll too.',
        'Would a lamb take my scale for a stick to rub its horns on?',
        'How much does a full cart weigh? I can eyeball it pretty close!',
        'I wipe my scale after a sea breeze. All that salt, you know.',
        'An easy stroll through this yard beats a full day on mountain roads!',
        'There you are! I had a great story for you… and it’s gone!',
        'I like crops of even size. Neat and easy to judge by weight.',
        'People sound different walking with a load. Shall we listen?',
        'I love the sun. Even my brass scale feels warm in my hand.',
        'Slow down for these old bones… Ha, kidding! I’m hardly old!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I wrapped my scale in three layers. It’s cozier than I am!',
        'I’ve patched this coat twice. It still keeps me dry.',
        'In rain I take extra breaks. My scale and I enjoy the sound.',
        'How much does this rain weigh? Too much for my little scale!',
        'Let’s walk slowly. I can take a fall, but my scale can’t!',
        'Rainy days suit tea and a chat. Got a moment to join me?',
        'I like the sky in puddles. Shame I can’t pack it up and sell it.',
        'When it rains, I weigh my routes. Shoe leather costs money too.',
        'Shelter for two and a scale? A good stretch of eaves will do.',
        'We’ll check the road after the rain. Even traders tread carefully.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Come say hello! Even a traveler has a moment for that.',
          'My scale never lies—go ahead, test the weight yourself!',
          'Don\'t be shy, folks—taking a closer look is completely free!',
          'You heard me say hello? How about a wave back?',
          'A good welcome takes time, just like polishing brass!',
          'You there! Ever heard the tale of a well-traveled scale?',
          'Hey, you look awfully familiar... Haha, kidding—pull up a stool!',
          'One wave from me and we’ve met, regulars and strangers alike.',
          'Honest prices, full weight. I’ve kept that pledge ten years!',
          'A few more waves, maybe a few more friends!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'One serious wish amid the chatter… I’d love {item}.',
        'I told my scale what I’d like. Here’s my list. {item}.',
        'Even on the road, I keep thinking about {item}.',
        'I’ll come right out and say it. I’m hoping for {item}.',
        'Guess what I’ve been wishing for. {item}!',
      ],
    },
  },
  commerce: {
    female: {
      // 用途：蜜可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ding-a-ling! Your return gift is wrapped and waiting!',
        'Put down that ledger—I spent ages picking your gift!',
        'I’ve been guarding your return gift right by the counter.',
        'Hey, I’ve got a return gift for you—catch!',
        'Ribbon’s all tied! Come grab it before my bell nags you!',
      ],
      // 用途：蜜可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ding-a-ling! You made it—the streets are packed today!',
        'Hey, I’m a grown commerce director, not a kid!',
        'I ran three blocks ringing my bell! Good wares deserve top coin.',
        'Watch this brass bell—one ring and every tourist turns around!',
        'Who hung that sign so high? I can still tag prices on tiptoe!',
        'I ran today’s markup—put hot goods on the shelves and watch them fly!',
        'Don’t pat my head! Being petite makes me nimble, not a child!',
        'You’re looking sharp today! Let’s pack every shop with prime stock.',
        'A tourist just praised our shops—I ran two laps around the square!',
        'Don’t hide great goods in storage. Let me sell them at top price!',
      ],
      // 用途：蜜可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, you picked this just for me? I love it, thank you!',
        'This is gorgeous! No way it’s going on a shelf—I’m keeping it!',
        'Hehe, thanks a ton! Now I’ve got double the pep to ring my bell!',
        'What an eye! Even a commerce director can’t fault your taste.',
        'Thanks for thinking of me! I’ll run extra rounds to boost sales!',
        'You caught me off guard—I almost rang my bell off-beat!',
        'I love this! It’s going front and center on my desk.',
        'Thank you! You’re so sweet I can’t even get huffy with you!',
        'Whoa, so pretty! I thought you were handing me a price sheet!',
        'I won’t forget this—thanks for always looking out for me!',
      ],
      // 用途：蜜可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'No way—this is the exact thing I wanted today! You’re amazing!',
        'You guessed my wish! I’m so happy I could jump three times!',
        'I was talking about this on my rounds—thanks for tracking it down!',
        'My dream gift! I officially declare this my best day ever!',
        'You remembered my little wish so well—I might actually tear up!',
        'Awesome! I can’t even bear to set it down. Thanks so much!',
        'Listen—my bell’s jingling because I’m thrilled! I wanted this so bad!',
        'I was going to hunt for one after work, and you brought it right to me!',
        'Thank you! This beats every shop on the street selling out at once!',
        'You really know me best! I’m going to treasure this forever.',
      ],
      // 用途：蜜可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’ve got your return gift ready—come unwrap it!',
      // 用途：蜜可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'All yours! I know my pick will hit the mark!',
      // 用途：大地图点击蜜可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I just toured the shopping street—tourists are glued to the windows!',
        'Ding-a-ling! Testing which corner carries my bell the farthest!',
        'A tourist asked where my parents were—I stood on tiptoe and flashed my badge!',
        'Build more Parking and Inns—once foot traffic surges, shelves empty fast!',
        'Sunny street rounds are the best! Every shop sign sparkles in the light.',
        'I sniffed the fresh pastry air by the Bakery and got hungry for our guests!',
        'Look at that crowd! Put high-value goods out and they’ll vanish in a flash.',
        'My strides may be small, but I’m still the fastest inspector in the manor!',
        'Passed the flowerbeds and thought of hanging bright banners on new shops!',
        'Great sales come from legwork! Come check the tourist flow with me!',
      ],
      // 用途：大地图点击蜜可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'A little rain won’t stop my rounds! Raincoat on, bell still ringing!',
        'Guests duck into shops when it rains—prime time to pitch our best wares!',
        'Don’t laugh at my long coat—I picked splash-proof on purpose, not oversized!',
        'Just checked every awning—the shelves and boxes are staying bone dry!',
        'Rain keeps the street cool—I ran two whole laps without breaking a sweat!',
        'Watch those puddles! If your shoes get wet, let’s duck under an awning.',
        'Raindrops tapping the awnings sound just like Coins dropping in the till!',
        'I wiped my brass bell clean with oilcloth—no rust allowed on my watch!',
        'Look—rainy-day shoppers linger longer, and sales climb even higher!',
        'Once the rain clears, let’s count how many Coins the shops pulled in today!',
      ],
      // 用途：大地图点按有心愿的蜜可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’m really hoping for {item} today!',
        'Ding-a-ling—I’ve got {item} on my mind!',
        'If you have {item}, it’d totally make my day!',
        'I thought about {item} through my whole street round!',
        'My top director’s wish today is {item}!',
      ],
    },
    male: {
      // 用途：克洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I’ve tallied your return gift—it’s on the right of my desk.',
        'I prepared a return gift for you. Stop by when you’re free.',
        'I chose this return gift to match your taste. Claim it anytime.',
        'Your return gift is sealed on the counter. Do come pick it up.',
        'Reciprocity favors punctuality. Your return gift is ready.',
      ],
      // 用途：克洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Right on time. I just logged this hour’s visitor dwell curve.',
        'Our pricey stock sold out—hm, right inside my pricing model.',
        'My watch shows settlement is near. Let’s verify stock levels.',
        'Market trends plus markup give each item strong marginal gains.',
        'I charted turnover for all eight shop types. Review it anytime.',
        'Traffic must match capacity. Every empty minute costs opportunity.',
        'Some say I calculate too finely, yet precision always pays off.',
        'I just polished my lenses and verified every price tag on display.',
        'Stocking hot goods in shops beats warehouse margins by a wide gap.',
        'Need a new restock rule? I can prioritize today’s rising items.',
      ],
      // 用途：克洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Thank you. Kindness like this can’t be priced on a ledger.',
        'Your taste aligns well with mine. I appreciate the thought.',
        'I’ll put this away with care. Thank you.',
        'An unexpected gesture—and one I’m genuinely pleased by.',
        'Thank you. I usually tally others’ debts, yet now I owe you one.',
        'I’ll gladly accept. Remembering me mid-work is rare indeed.',
        'Fine quality—I can tell you chose carefully. Thank you.',
        'Thank you. I’ll keep it in the drawer beside my pocket watch.',
        'Thoughtfully timed. I won’t decline—thank you.',
        'Noted with gratitude. I’ll refine the next price sheet even more.',
      ],
      // 用途：克洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Just what I wanted today. Your eye beats my curves.',
        'I only mentioned it in passing, yet you remembered… thank you.',
        'A genuine surprise. I’ll gladly accept this wish.',
        'You read my preferences accurately every time. Much obliged.',
        'I just snapped my watch shut and here you are. Good timing.',
        'Such a thoughtful wish gift—I’ll have to plan a worthy return.',
        'Thank you. Getting what I hoped for most even made me smile.',
        'You saved me a long search across town. I’m truly grateful.',
        'I run endless odds, yet your wish gift brings the surest comfort.',
        'Exactly what I hoped for. It earns its own line in today’s log.',
      ],
      // 用途：克洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift is ready. Please pick it up at your convenience.',
      // 用途：克洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Handover complete. I hope the return gift serves you well.',
      // 用途：大地图点击克洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I’m measuring block foot traffic—Parking and Inns give a clear lift.',
        'I timed it: visitors average twelve seconds from corner to window.',
        'That high-price batch sold out on arrival—my markup model held true.',
        'Clear weather is ideal for checking backroom stacks and restock cycles.',
        'Each Tent adds a modest boost, yet together they lift traffic noticeably.',
        'I walk the shopping blocks each afternoon; field notes beat raw charts.',
        'Every new shop we open steadily raises the manor’s cash flow.',
        'Raise Marketing levels and the foot-traffic multiplier climbs sharply.',
        'Foot flow along this block is smooth—guests linger longer than yesterday.',
        'My sample notes are complete. Care to hear a few optimization ideas?',
      ],
      // 用途：大地图点击克洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'My lenses fog in the rain, yet I still inspect every shop in person.',
        'Rain slows street traffic, so visitors actually browse indoors longer.',
        'My pocket watch stays inside my coat—dampness mustn’t throw off its tick.',
        'No umbrella? Step under the eaves; the accounts can wait a moment.',
        'Steady rain, and every awning and backroom passed the moisture check.',
        'With fewer crowds out, I cross-checked traffic logs across several blocks.',
        'Quiet rain makes it easy to organize next week’s pricing tiers.',
        'Rain or shine, revenue stays steady as long as the shelves stay stocked.',
        'The pavement is slick—watch your step while inspecting the shops.',
        'Once the sky clears, foot traffic will surge. Let’s stock up ahead.',
      ],
      // 用途：大地图点按有心愿的克洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'My wish today is {item}.',
        'If you have some to spare, I’d appreciate {item}.',
        'I put {item} down on my personal list.',
        'Seeing {item} today would please me greatly.',
        'Truth be told, I’ve been hoping for {item}.',
      ],
    },
  },
  entertainment: {
    female: {
      // 用途：罗莎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I made your return gift—only your name’s written on it.',
        'I hugged your return gift all day. Come get it from me.',
        'I’m holding your gift. Anyone asked, I didn’t show them.',
        'All I thought of while picking this was you. Come take it.',
        'I’ve waited for you to claim your gift. You didn’t forget?',
      ],
      // 用途：罗莎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You’re finally here. I counted footsteps just for yours.',
        'You came to see me first today, right? Logging it down.',
        'I saved the best seat for you. Told everyone it’s taken.',
        'Every page of my event book has your name scheduled in.',
        'Play one more round with me? Just one—last one, promise.',
        'Guests never want to leave. Makes me happy—you stay too.',
        'Were you somewhere else just now? It’s fine—you’re back.',
        'I remember your favorite chair… and how often you smiled.',
        'Lamps are lit and the tea’s warm. Only missing you here.',
        'What’s fun out there? I have it all right here—stay.',
      ],
      // 用途：罗莎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? I’ll keep it in a drawer only I know about.',
        'Thank you. You were thinking of me while picking, right?',
        'I love it. Tonight I’ll look at it and praise you 100 times.',
        'I’ve never let anyone else touch a single gift from you.',
        'I circled today in my book with the biggest star beside it.',
        'You’re so sweet to me… now I really can’t let you leave.',
        'Thanks! I’m keeping the paper too—you tied that knot.',
        'My face gets so warm when you give me gifts. Don’t laugh!',
        'I’ll take it! Show me every gift you pick from now on?',
        'You thought of me again. I’ll hold this close forever.',
      ],
      // 用途：罗莎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'How did you know I wanted this? You’ve been watching me.',
        'I wished on your name when I hoped for it—it came true!',
        'I barely thought of it and you brought it. We’re in sync.',
        'I’m so happy… Let me hug it and spin around twice, okay?',
        'I hoped for this all day—and you handed it to me yourself.',
        'Only you get me here. If others guess, I won’t tell them.',
        'Setting it on the counter so I think of you every day.',
        'You kept my wish in your heart? Then I’ll live there too.',
        'Thank you! Today’s whole schedule is celebrating your visit.',
        'My heart’s racing. Stay a bit and admire it with me?',
      ],
      // 用途：罗莎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I tied a ribbon on your return gift—come take it yourself?',
      // 用途：罗莎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You took it! Whenever you see it, you have to think of me.',
      // 用途：大地图点击罗莎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Stepped out for some air—and to see where you’ve been walking today.',
        'Those guests played right past dinner. I refilled their tea, so they stayed.',
        'Look, tourists heading to my lounge. Once they walk in, nobody wants out.',
        'I booked events through next month—saved you a seat on every single day.',
        'The breeze blew my ribbon toward you. See? Even it wants to follow you.',
        'A guest said he’s leaving tomorrow, so I gave him an invite for next time.',
        'I stood by the road forever just to pretend we bumped into each other.',
        'Walk a little slower, okay? I want a few more steps beside you.',
        'I learned a new card shuffle and wanted to show you first.',
        'One slot’s left in my event book. Play with me tonight and I’ll fill it.',
      ],
      // 用途：大地图点击罗莎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I love rain—guests stay indoors with me and nobody rushes off.',
        'No umbrella? Come closer—you can share half of my raincoat.',
        'Wrapped my event book in triple oilcloth. Your name’s inside—can’t smudge.',
        'Heavy rain out here. Sit in my lounge—you can stay even after it clears.',
        'I drew a star in the window mist just now… and you right beside it.',
        'Shoes soaked? I already kept a dry towel ready for you at my place.',
        'I like the sound of rain. I like it even more with you listening beside me.',
        'Guided three guests inside through the rain—they plan to play till dark.',
        'Paths are slick—hold onto my sleeve. I won’t ever let go.',
        'I’ll stay with you till the rain stops. Makes me hope it rains longer.',
      ],
      // 用途：大地图点按有心愿的罗莎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I really want {item}. Best of all, straight from your hands.',
        'Could you gift me {item}? I only want it from you.',
        'I wrote {item} across a whole page in my book. Did you see?',
        'Bring {item} over and the seat beside me is yours alone.',
        'When I close my eyes, all I picture is {item}—and you.',
      ],
    },
    male: {
      // 用途：卢西有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your return gift is wrapped. Care to guess what’s inside?',
        'I set a return gift aside for you. Stop by at your leisure.',
        'I have your gift. Wait much longer and I’ll charge storage.',
        'Timed your arrival right on cue. Please take your gift.',
        'My return gift’s been ready. Just waiting on you—please.',
      ],
      // 用途：卢西问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Welcome. You took the left path here today—am I right?',
        'Sit. Tea’s at your exact preferred heat—don’t ask how.',
        'I never cheat. I merely remember everyone’s little tells.',
        'That guest swore “one last round.” That makes seven times.',
        'You frown when holding a strong hand. Friendly warning.',
        'I’m as honest as they come. Look—nothing up my sleeves.',
        'They say my smile looks sly. Unfair—I was born this way.',
        'Shuffled three times, fair and square. Care to cut it?',
        'I win half and lose half with guests. All about balance.',
        'My gloves are spotless white. My heart? Care to guess?',
      ],
      // 用途：卢西收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Much obliged. My three rehearsed lines just went to waste.',
        'Gifting me—aren’t you afraid I’ll call it a bribe? Gladly.',
        'Thank you. Favor noted—and I’ll gladly pay the interest.',
        'Didn’t see that move coming. Your round—I’ll accept.',
        'Most kind. I’ll slip off my gloves before unwrapping it.',
        'Delightful. Don’t tell the guests or they’ll try bribing me.',
        'Thanks. Rare plain talk from me: I’m genuinely pleased.',
        'Impeccable taste—in gifts, and in hiring me as manager.',
        'Accepted. Next match I’ll spot you one move. Just one.',
        'Suits me well. You observe me closer than I thought.',
      ],
      // 用途：卢西收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I hid my wishes so well, yet you read me anyway. Thanks.',
        'The exact one. Seems you peeked at my hole card early.',
        'I glanced at it once yesterday and you remembered? Bravo.',
        'Thank you. Look closely—this smile is the genuine article.',
        'I had a scheme to get this; you just saved me three steps.',
        'I’ll repay this properly—with full sincerity, I assure you.',
        'I never wear my wants on my face. How did you guess?',
        'Play that card and I must fold. A most pleasant defeat.',
        'Wanted this for ages. I’ll be distracted at cards tonight.',
        'Thanks. You’re the first to leave me without a quip.',
      ],
      // 用途：卢西回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift is ready. Come flip the final card yourself.',
      // 用途：卢西资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'All yours. I’m quite eager to see your face when it opens.',
      // 用途：大地图点击卢西时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Out for a stroll—and spotting which guest vows “one last round” today.',
        'Those two are arguing who goes first. Give it a minute—they’ll ask me.',
        'Three remarks about the weather and that tourist walked right inside.',
        'More Parking means steadier crowds. Whose credit is that? Yours.',
        'Third time you took this road to find me. Not counting—just good memory.',
        'A guest praised how smoothly I threw our chess match. Ah, caught.',
        'Coin in my pocket—call heads or tails. Guess right, tea’s on me.',
        'Fine breeze for flying kites—and for inviting guests indoors.',
        'Someone asked how I read hands. I taught half and kept half.',
        'Everyone in the manor has a tell. Yours? Safe with me.',
      ],
      // 用途：大地图点击卢西时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain gives guests no excuse to leave. I simply pour the hot tea.',
        'You’re soaked. Dry off first—I’ll beat you at cards after.',
        'Saw this rain coming. Look—I even brought a spare raincoat.',
        'Tucked my gloves inside. If they get muddy, who’ll believe I’m spotless?',
        'Rain drowns out sighs nicely. Losing guests are grateful for it.',
        'Puddles ahead—walk on my left. That flagstone on the right is loose.',
        'Someone bet the rain would clear fast; I bet it’d linger. I won.',
        'I throw a few extra games on rainy days—keeping guests happy comes first.',
        'This raincoat hides my tailcoat. I probably look quite innocent today.',
        'Once the rain stops, guests will say “five more minutes.” Care to bet?',
      ],
      // 用途：大地图点按有心愿的卢西时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Embarrassing to admit, yet today I’d love {item}.',
        'Bring me {item} and I’ll share one winning card tip.',
        'I rarely voice my wishes. Still… it’s {item}.',
        'Let’s make a wager—I bet you’ll gift me {item}.',
        'My hidden card today is {item}—shown only to you.',
      ],
    },
  },
  house: {
    female: {
      // 用途：琪珂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hehe, I hid your return gift! Come over and I’ll tell!',
        'Got your return gift right here! Left hand or right?',
        'Locked your gift box! Want the key? Say my name nicely.',
        'I didn’t peek at your gift! Honest—I only shook it!',
        'Claim your gift soon or I’m stuffing paper frogs inside!',
      ],
      // 用途：琪珂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! One key on this ring is a fake—guess which one?',
        'Hehe, I hid right behind the door and you walked past!',
        'Check light first, then airflow. Free housing tip for you!',
        'Lost your key? Wasn’t me! Check your left pocket.',
        'My house picks never miss! My pranks? Well, sometimes.',
        'Knock on the wall—dull thud means solid. No prank there!',
        'Cute fang, right? The sweeter I grin, the more you watch!',
        'What house do you want? Tell me—I’ll only tease a little.',
        'That meow just now was me! You actually crouched to look!',
        'I named every key on my ring. This one’s Little Grump.',
      ],
      // 用途：琪珂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Wait—there’s no spring-loaded jack-in-the-box?',
        'Whoa, a real gift! I was braced for a jump scare!',
        'Thanks! In return, I’ll only prank you once today.',
        'I love it! Hey, stop staring—I’m totally NOT blushing!',
        'Be this nice and I’ll feel too guilty to hide your shoes!',
        'Hehe, locking it in my cabinet—key stays around my neck!',
        'Thanks! I owe you one—boss me around… for five minutes.',
        'I haven’t turned a single gift from you into a trap!',
        'Mine now! That serious look you had was kinda cute.',
        'Heh, learning sneak attacks too? I like that move!',
      ],
      // 用途：琪珂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wait—how’d you know?! Did you peek in my notebook?!',
        'That’s it! Wanted this forever—prank-free pass today!',
        'Whoa, you startled ME this time! The happy kind!',
        'I was gonna lie and say “whatever.” Really wanted this!',
        'You guessed right! Here—borrow my lucky key for a day!',
        'Thank you! For real this time—zero pranks attached!',
        'Hugging this to sleep! Not answering the door tonight!',
        'You win—this little imp surrenders! Just for today!',
        'If I had a tail, it’d be wagging like crazy right now!',
        'Awesome! I’ll give back everything I hid from you!',
      ],
      // 用途：琪珂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Made your return gift! Relax, zero booby traps inside!',
      // 用途：琪珂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'All yours! Open it slow—I’ll stand way back and watch.',
      // 用途：大地图点击琪珂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Scouting the next good lot! Stomp here—flat, firm, and sunny.',
        'Psst, I hid a candy behind that post. Bet on who finds it first!',
        'See that window? Sunset hits the chair just right. My pick!',
        'Just knocked on a door and ran… Just kidding, only thought about it!',
        'Stand in the doorway a beat. If you wanna stay, it’s a good house.',
        'Walking quiet to sneak up on me? Hey, that’s MY signature move!',
        'I can tell every key apart by its jingle. Go on, quiz me!',
        'Got a leaf on your head. …You actually patted it? Hehe!',
        'Those eaves jut out just right—rain won’t touch the porch flowers.',
        'Followed a cat half a block—it picks the coziest spots better than anyone.',
      ],
      // 用途：大地图点击琪珂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rainy days are best for house hunting! I spot leaks in one glance.',
        'Watch that puddle! …Oops, guess it’s barely ankle-deep. Hehe!',
        'Got a frog in my raincoat pocket! Just kidding—only my keys.',
        'Hear that steady drip? Clean gutter drainage—that house passes!',
        'Drew a funny face on your window, and the rain washed it off. Aw!',
        'Get under the eaves! Promise I won’t shake rainwater onto you.',
        'Rain rusts keys, so I tucked the whole ring inside my coat.',
        'Flip on one warm lamp in the rain and a room feels cozy fast. Try it!',
        'Two of your footprints are crooked! Slick ground—slow down.',
        'Once the rain clears, let’s see whose porch catches a rainbow!',
      ],
      // 用途：大地图点按有心愿的琪珂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I want {item}! Don’t bring it and I’ll tail you all day!',
        'Guess what I want? Fine—it’s {item}!',
        'Got {item}? I’ll trade you one little secret for it!',
        'Whoever brings me {item} today gets zero pranks!',
        'No joke this time—I genuinely want {item}.',
      ],
    },
    male: {
      // 用途：诺恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your return gift’s ready. Relax—I wrapped it myself.',
        'Got your gift here. Skipped the logbook—just grab it.',
        'Your gift’s been sitting awhile. About to gather dust.',
        'I picked a normal return gift. Rare around this manor.',
        'Stop by for your gift when free. Right out on my desk.',
      ],
      // 用途：诺恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You’re here. Please don’t ask about bathtubs in lounges.',
        'Someone aimed a bed at the front door. I needed water.',
        'All keys sorted by house number. At least this is sane.',
        'Six floor lamps in one room—are they growing crops in there?',
        'Tie crooked? That last decor job had me leaning on a wall.',
        'Which house are we viewing? I’ll lead—straight there.',
        'Chair facing the wall “for peace.” Fine. Their call.',
        'Ask me anything housing. Weird stuff too—I’m used to it.',
        'I don’t love roasting things. Stuff just begs for it.',
        'Handed off a key. Nice—didn’t ask if sheep live indoors.',
      ],
      // 用途：诺恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? No giant bow on it… I mean, thank you.',
        'Thanks. Practical, zero flaws. Refreshingly rare.',
        'Accepted. Something actually makes sense today.',
        'You chose this carefully—I can tell. Much obliged.',
        'Thanks. Keeping it in sight for when decor stresses me.',
        'No need to be polite. …Though I do really like it.',
        'Got it. Not great at sweet talk, but I’ll use it well.',
        'Thought you’d test me with another floor plan. Thanks.',
        'Thanks. Solid taste—one less headache for me.',
        'Noted. Next time trouble pops up, hand it straight to me.',
      ],
      // 用途：诺恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'That’s it. …Wait, is it written across my forehead?',
        'You remembered. Admit it—nothing left for me to roast.',
        'Thanks—hunted for this ages. No complaints today.',
        'Mentioned it once and you took notes? …Really now.',
        'Just what I wanted. Gone so smoothly, feels suspicious.',
        'Thanks. Even a living-room tub won’t faze me today.',
        'I’m happy. My face just looks like this—trust me.',
        'Wanted this a long while. Thank you—seriously.',
        'Way more reliable than those owners. I like this a lot.',
        'Was gonna buy it myself. Saved a trip and made my day.',
      ],
      // 用途：诺恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift’s ready. Come grab it—I’ll wait here.',
      // 用途：诺恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Handed over. If it doesn’t suit you, tell me anytime.',
      // 用途：大地图点击诺恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Checking house numbers. One place hung theirs upside down—“art.”',
        'That house lined pots right across its own door. Should I tell them?',
        'Lose one key and I can’t sleep. Good—all accounted for today.',
        'Good facing, clean path on that house. Rare—I have zero notes.',
        'A tourist asked if I sell roofs separately. I pointed him to Tents.',
        'Out for air. One more second staring at that loud wallpaper needed shades.',
        'That cat sat by my shoes ten minutes. Quieter than most guests.',
        'A house just needs to feel livable, not palatial. Unless you own a palace.',
        'Asked if the pocketed hand is to look cool. No—my pocket’s warm.',
        'Heading to check a house? If it’s on my way, I’ll unlock it.',
      ],
      // 用途：大地图点击诺恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain’s here. Someone laid a rug outdoors—I’d rather not go look.',
        'Checked the eaves—clean drainage. One piece of good news today.',
        'Windows shut? If not, I’ve got keys and can run over.',
        'Didn’t pick this raincoat myself. No comments on the look, please.',
        'Slick paths—watch your step. Don’t want “slipped” in my logbook.',
        'Someone hauled a sofa into the rain to wash it. I tried stopping them.',
        'Wet ties wrinkle, so it’s in my pocket. Pretend you didn’t see.',
        'Rainy weather’s for staying indoors. Funny—we’re both standing outside.',
        'Oiled every door lock already—won’t jam in the rain. Rest easy.',
        'Once this rain stops, I’ll talk that house into bringing the rug inside.',
      ],
      // 用途：大地图点按有心愿的诺恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’d like {item} today. Pretty normal wish, right?',
        'If you’ve got spare {item}, I’ll gladly take some.',
        'Straight up, I could use {item} today.',
        'No weird trinkets, please—{item} works great.',
        'Thought it over—still going with {item}.',
      ],
    },
  },
};
