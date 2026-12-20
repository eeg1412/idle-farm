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
        'Your gift’s all ready. Just waiting for you to pick it up!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! If things are piling up, let’s see what comes first.',
        'Whoa, slow down! You look like you\'ve got three things to ask.',
        'Take a breath and have some water. So, what\'s most urgent?',
        'When two requests clash, I ask which one can wait.',
        'Ever feel like doing the last thing on your list first?',
        'Careful, those forms take ages to put back in order!',
        'The wind once sent me chasing two forms across the yard!',
        'Change of plans? Fill me in and we’ll sort things out.',
        'Look at my scribbles—I wrote so fast I can barely read them!',
        'All done? Even if not, sit a minute—it won\'t hurt a bit.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, that\'s for me? Here I thought it was another request!',
        'Let me put my pen down… There! Thanks for the gift!',
        'You made room for me in your schedule! Thanks!',
        'I’ll gladly take it! That’s one for the diary.',
        'Aw, thank you! This goes right at the top of today\'s list.',
        'Wait, what was I about to tell you? Eh, forget it—thanks!',
        'A surprise for me? All I usually get is paperwork!',
        'You picked this out yourself? Then thanks twice over!',
        'Hey, you beat me to it! I was planning to get you something!',
        'Then I\'ll gladly take it! Don\'t just stand there—have a seat.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh, just what I wanted! You really found it for me!',
        'Hold on, hold on—don\'t say a word, let me take a good look!',
        'I kept it at the bottom of my list for when I had time...',
        'Oh boy, my whole schedule\'s shot—all \'cause you\'re too sweet!',
        'You remembered my little wish! Thank you so much!',
        'I got so excited I forgot to say thank you!',
        'My hands are actually shaking... Hey, quit staring at me!',
        'I was just wondering when to go looking. You beat me to it!',
        'I’ll jot this down. It’ll make me smile when I’m old!',
        'Well, now I owe you big! You’re at the top of my list.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift right here—swing by once you\'re free!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'All set? Awesome, I can cross that right off my list!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Just getting some air—my eyes were crossing from all those forms.',
        'If only lambs would line up, they’d be so easy to count!',
        'I like watching folks come and go. You can spot the busy times!',
        'A bench by the path would be nice for breaks, wouldn’t it?',
        'Do you think folks who plan everyone’s day ever run late?',
        'Eyes off that list while you walk! I ran into a tree that way.',
        'Psst, little secret—I\'ve still got two forms tucked in my pocket.',
        'A walk clears my head. It’s easier to plan things afterward.',
        'Guess what I put at the top of my list! Heehee, not telling!',
        'One lap around the yard tells me who\'s swamped and who\'s free!',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Hope these pocket forms stay dry—I triple-wrapped \'em in oilpaper!',
        'The yard\'s so quiet in the rain—makes it way easier to think.',
        'Even dodging puddles takes time. Let’s leave a little slack!',
        'Give folks extra time in the rain. They might slip in a hurry!',
        'All this pitter-patter makes it sound like folks rushing my list!',
        'No rain gear? Take shelter for a bit. There’s no rush.',
        'Can\'t just sit around in the rain—I\'m planning tomorrow\'s opener!',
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
        '{item}… Just a little wish of my own this time!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s ready. Please stop by when you have a moment.',
        'Oh, a little personal thing—your return gift\'s ready today!',
        'I\'ve been keeping your gift right here. Come check it out!',
        'I put your gift on today’s schedule. Come by when you can!',
        'Thanks for your kindness. Would you accept my gift, too?',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey there! Dropping off a request, or just stopping by?',
        'Let me finish this line, please… There. I’m listening.',
        'When we agree to meet tomorrow, I always ask what time.',
        'Ugh, the ink smudged a bit. I\'d better recopy this whole page.',
        'Checked yesterday\'s log three times—my own typo. Embarrassing!',
        'Actually, when you say “that one,” could you point to it too?',
        'Please, have a seat! I\'m not nearly this stiff off the clock.',
        'Oh, my pen\'s running dry. Do you happen to have a spare?',
        'The closer I get to the end of a list, the slower I read.',
        'I reread each edit to make sure it all fits together.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wait, that\'s for me? Hang on, let me close my ledger first.',
        'Thank you! Should I log the date? Ha, sorry—force of habit.',
        'Received… I mean, thank you. Very much.',
        'Thank you. I’d like to remember the date as well.',
        'This goes in my own journal. I’ll leave the ledger out of it.',
        'Did I seem a bit stiff? I’m really quite pleased.',
        'Thank you! I won\'t even need my ledger to remember today.',
        'Thought you came to revise a request. Phew—much better!',
        'Yes, I got it. Thank you for picking it out for me.',
        'Thanks for coming all this way—I definitely owe you one!',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I just checked my mental list. Exactly what I wanted!',
        'You… remembered my wish that clearly?',
        'Give me a sec to double-check—oh wow, it really is the one!',
        'I jotted it on the back of my ledger, then crossed it out...',
        'I rarely get tongue-tied like this... Thank you, truly!',
        'You knew exactly what I wished for. I’m a little flustered.',
        'It’s already on my shopping list. Now I can cross it off.',
        'Huh... where\'d I put my pen? Ah, forget the pen for now!',
        'I can’t find the right words… Thank you, truly.',
        'I\'m definitely dog-earing today\'s page so I never forget it.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s all set—drop by whenever you\'re free!',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Glad it\'s in your hands now—thanks for accepting it!',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I like tracking the weather, right down to each change in a day.',
        'Closed my ledger before heading out—trying to give my brain a break.',
        'I’m tempted to time a lap of the Manor. How long would it take?',
        'I do like neat rows in a field. The straighter, the better.',
        'Should I count my steps on a walk, too? Hmm… I’ll pass.',
        'A walk’s a good time to go over my plans for the day.',
        'Out for some fresh air too? Great—mind if we walk a ways together?',
        'Whenever I see a neat stack of crates, I have to count them.',
        'Looking for a nice flat rock to sit on—bonus if I can write on it!',
        'Almost panicked thinking I missed a request... Phew, I did log it!',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Buttoned my raincoat all the way to the top—can\'t let a drop in!',
        'Tucked my ledger right inside my coat—no chance it\'s getting wet.',
        'Ink bleeds in damp weather, so I switched to pencil for today.',
        'Roads get slick in the rain. It’s safer to go around puddles.',
        'When did the rain start? I’d like to note the time.',
        'If the rain smudges the ink, I may not be able to copy it.',
        'The rain can drown out voices. I always confirm meeting times.',
        'Umbrellas are classy, sure, but a raincoat keeps both hands free.',
        'Puddle reflections are all warped, yet I still peek every time.',
        'I still take my usual walk in the rain. It’s a habit.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'A personal request, if I may. I’m hoping for {item}.',
        'Can you read the fine print on the back? It says {item}.',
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
        'Hold on a moment—I\'ve got a return gift I\'d love to hand you.',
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
        'You\'re way too sweet! Honestly, I really do love it.',
        'I\'m used to giving gifts—getting one\'s got me all flustered!',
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
        'Oh, excuse me—I\'m so happy I\'m completely speechless!',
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
      received: 'All yours! Hold onto it carefully on your way back.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I’m making the rounds to see if anyone needs a hand.',
        'Fresh flowers would make my atlas smell lovely as I read.',
        'These keys jingle with every step—everyone hears me coming!',
        'Folks working outside often need a reminder to drink water.',
        'Do rest if you’re tired. You deserve the same care you give us.',
        'Looking at my atlas, this yard still has that day-one charm.',
        'Hearing everyone laugh and chat always puts me at ease.',
        'Let’s take our time. There’s so much to see around the Manor.',
        'I must remember to oil the Warehouse door. It’s getting stiff.',
        'Shall we all take a table outside for a meal one fine day?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I’ve loved rainy days since I was little. Such a soothing sound.',
        'I\'ve had this coat for years—cuffs leak a tiny bit, no big deal.',
        'If the crew gets wet, let’s give them time to change first.',
        'Hear that rain pattering on the Warehouse roof? Better than music.',
        'These flagstones are slick! Hold onto me—oh, I mean, let me help!',
        'Anyone working outside in the rain needs to watch their step.',
        'I love making ginger soup for anyone caught in the rain.',
        'Rain deepens all the colors—the Manor looks like a fresh ink sketch.',
        'A bucket under the eaves catches lovely water for flowers.',
        'Don’t stay out too long. Find a wide porch to shelter under.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Sweeping these leaves for the Field compost—nothing goes to waste!',
          'A tidy yard just makes everyone\'s day feel a little brighter.',
          'I sweep from the edge in so there’s room to walk past.',
          'Brand-new broom—handles like a dream and sounds so nice!',
          'Mind stepping back a bit? Don\'t want dust getting on your shoes!',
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
        'I tucked my wish list inside my atlas. I wrote down {item}.',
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
        'Talked to the neighbors all day yesterday—got great news!',
        'This plan just curls right back up. Hold a corner for me?',
        'What big projects are you up to? I’d love to hear!',
        'Hey, just had a killer idea—hear me out before you say no!',
        'Looks short on paper, but surveying it sure wears me out!',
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
        'Oh yeah, killer taste! Knew you and I clicked right away!',
        'Brought it just for me? Alright, I\'ll take it loud and proud!',
        'Great gift! Hey, you’ve got a knack for this!',
        'Thanks a ton! Next time, drinks are totally on me, okay?',
        'Ha! You made me forget all about my plans! Thanks!',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, you took my wish to heart! Now that’s a friend!',
        'That\'s the one! Wanted it forever—you\'re fast!',
        'Wait, wait, let me get a close look... Oh yeah, spot on!',
        'Well, so much for the smooth thank-you speech I practiced!',
        'Man, I owe you huge now—put it on my tab, no holding back!',
        'I was gonna pick it out myself. You beat me by a mile!',
        'You found it for me! Now I’ve got bragging rights!',
        'Hold still—gotta burn this moment into memory... Okay, thanks!',
        'I’m telling everyone how well you know me! Try stopping me!',
        'You win at gifts! Surveying, though? Leave that to me!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s all picked out—come admire my great taste!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Well, well? My taste didn\'t let you down, did it?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hey, out for a stroll too? Perfect—just had another great idea!',
        'Fields in a row or a circle? I vote for a row. You?',
        'What would you say to a little shelter by the mine entrance?',
        'Ask a lamb to plan the Manor and I bet it’d want more grass!',
        'Weird—paced out the yard again and came up three steps off!',
        'Ever seen a cloud shaped like a map? I nearly drew one once!',
        'Hey, walk and talk with me! That’s when ideas hit me.',
        'I’d leave room by the Warehouse for two carts to pass.',
        'Think folks would walk more if we put benches along the path?',
        'Help me out! Where’s the best spot to sketch the whole Manor?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain or shine, I gotta check the drains with my own two eyes!',
        'Haha, bought this coat a size too big—it\'s puffing up like a sail!',
        'Whoa, almost nailed that puddle! Ha, all good—blueprints are dry!',
        'Can\'t survey, can\'t unfold a map in this rain—driving me nuts!',
        'Rain shows where puddles form. Then we can fill in with gravel!',
        'Be honest! Who’s louder, me or the rain?',
        'Perfect weather for tea and a good chat about Manor plans!',
        'Think folks could use a map of routes for keeping feet dry?',
        'Ugh, my hood keeps slipping down—mind giving it a quick tug?',
        'Once this rain clears, the yard\'ll sparkle like a brand-new map!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Hey, there\'s an art to sweeping—go with the wind, half the work!',
          'As I sweep, I can spot any loose paving stones right away!',
          'Ha! Sweeping just sparked a great idea—wanna hear it?',
          'Hate to see anyone step here after I sweep! Ha, it’s a path!',
          'Leaves tell me which way the wind blows. Handy for my maps!',
          'A clean sweep makes my survey lines much easier to see!',
          'Want to join in? Let’s see who sweeps faster and cleaner!',
          'Seriously, sweeping this whole yard is harder than drafting a map!',
          'If leaves pile up in one corner, I bet it’s out of the wind!',
          'Lemme finish this patch, then I\'ll show you the big map I drew!',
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
        'All set! I’ll hold the lamb, you take the gift!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You’re here! Look how cozy my lamb is in my arms!',
        'Let the lamb hear your voice! Nice and soft, okay?',
        'That hungry little baa? Hehe, I know a call for food!',
        'Guess where I get the most bits of hay! In my hair!',
        'Go on, pet it! Nice and gentle—yep, right down its back!',
        'What would you name two lambs that looked just alike?',
        'Gotta guard my apron! Lambs love to nibble the corners!',
        'Be honest—lambs or calves? And you can\'t just say both!',
        'If a lamb goes baa at you, that’s hello!',
        'I once chased a runaway chick in circles. Never caught up!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wow, really? For me? Wait till I tell my lamb!',
        'Thank you! Look, little lamb—somebody brought me a present!',
        'Heehee, I\'m so happy—bet I\'m grinning ear to ear!',
        'A lamb in my arms AND a gift! I wish I had two more hands!',
        'Wow, what a surprise! How’d you think of getting me this?',
        'I was kinda dragging today, and bam—instant energy boost!',
        'Thanks a million! Once this lamb plumps up, you see it first!',
        'I got so excited I nearly forgot to say thanks!',
        'I’m telling my lamb how happy I am! Maybe even twice!',
        'Yay, thank you!! Today just turned into the best day ever!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaaah!! No way, it\'s really the one I wanted, right?!',
        'Wow, how’d you choose it? Tell me! I wanna learn!',
        'I\'m gonna cry... No, can\'t cry in front of the lamb!',
        'You remembered my little wish? You’re the sweetest!',
        'Hold on, gotta do a happy bounce... Okay! Thank you SO much!',
        'Look, little lamb! My wish actually came true! Yay!',
        'Can I hug you? Too shy? Okay, I\'ll squeeze the lamb instead!',
        'Oh my gosh, I’ll be giggling in my dreams!',
        'I thought I’d have to wait forever! Oh, thank you!',
        'Hands down my favorite gift all year—nothing comes close!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your return gift right here—come grab it!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Do you love it? Come on, tell me you love it!',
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
        'Oops, splashed a puddle! Heehee, that was fun—let\'s jump another!',
        'If it thunders, I’ll hug my lamb so it won’t get scared!',
        'Listen to the rain tap-tap-tapping on my hood—so crisp and fun!',
        'No raincoat? Quick, take cover before you get soaked!',
        'Wet wool’s heavy! Gotta find the lambs a dry spot in the rain.',
        'Rainy air smells totally different from sunny grass—smell it?',
        'Think the lambs in the shed secretly wanna splash in puddles too?',
        'Think we\'ll get a rainbow after this? I\'m carrying a lamb to see!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Food’s here! Easy, now. No shoving!',
          'Slow down, sweeties! I’ll keep the feed coming!',
          'Let me see your face after you eat! No more hay mustaches!',
          'I’ll toss some to the side in case the little ones can’t get in!',
          'Gotta spread it out even, or the chubby ones hog everything!',
          'Wanna toss a handful? Open your palm wide and flick—just like that!',
          'That crunchy munching sound is so soothing—I could listen all day!',
          'A baa after a meal means thanks! See, I speak sheep!',
          'Eat up, sweeties! Gotta grow nice and plump and strong, right?',
          'If they lick feed off my palm… Ooh, it tickles!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I really, REALLY want {item} today!',
        'My lamb knows my wish! Hehe, I’ll tell you too! {item}!',
        'If I got {item}, I’d spin three happy circles!',
        'Listen, listen! I’m making a wish! I want {item}!',
        'Hehe, wanna know a secret? I’m hoping for {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Got a gift for ya. Swing by for it sometime today.',
        'I set a little gift aside. Don’t forget it today, now.',
        'Hey, still haven\'t picked up your gift, right? Safe with me!',
        'Mighty kind of you. My turn now! Come get your gift.',
        'Your gift’s good to go. Just give me a holler.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey there! Pull up a spot anywhere—that hay\'s nice and soft.',
        'Watching ’em empty a trough sure stirs up my appetite.',
        'Mind holding this gate a sec? The hinge worked loose again.',
        'When it’s hot, the herd likes the shade. So do I, ha!',
        'Eaten yet? Just roasted some potatoes—want a hot one?',
        'Braided this rein myself—nice and supple, huh? Go on, feel it.',
        'Ever brush ’em down and hear that happy little grunt?',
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
        'Sure feels good to be thought of. Warms my heart, thanks.',
        'Aw shucks, I\'m just a barn hand—you spoil me too much!',
        'Alright, I\'ll take it! Next visit, hot potatoes are on me.',
        'Good and practical—right up my alley! Love it.',
        'Thanks a ton! Don\'t just stand there—grab a stool and rest!',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Oh man, now THIS hits the spot!',
        'Well now, you found just what I’d been hoping for!',
        'You really took that little wish of mine to heart!',
        'Ha, look at me grinning like a fool—sure am lucky today!',
        'I was just planning a market trip. Saved me the trouble!',
        'Ha, I’ll be humming all the way to the next feeding!',
        'You\'re one heck of a friend, you know that?',
        'Happier than an old cow in fresh grass, that’s me!',
        'Never was one for big speeches, but man... I\'m over the moon!',
        'You went and took care of an old wish of mine—thanks a heap!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I’ve got your gift here. Come by when you can today.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a good grip on it? Take it easy heading back!',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I love a slow walk in the sun. How about you?',
        'Strolling at the herd\'s pace—takes a while, sure, no rush! Ha.',
        'Full belly, nap in the grass… Sheep sure know how to live.',
        'I could spend half a day in the shade braiding a halter.',
        'Easy now, let’s take it slow and have a little chat.',
        'Smooth stones come in handy to hold down rope as I braid it.',
        'Cut tender grass for ’em. Tough stalks take too much chewing.',
        'One whiff of sweet hay and I’m ready to nap by the stack.',
        'They’ll perk up at the first cart rattle, then get used to it.',
        'Feet tired? Find a place to lean back and rest a bit.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'When it rains, I make sure the herd has a dry spot.',
        'Coat\'s a bit snug in the shoulders, got me through last year fine!',
        'Rain’s got its good side. Soak the ground and grass shoots up!',
        'Just patched the barn roof tiles—let it pour, not a drop gets in!',
        'Hey, out strolling in the rain too? Ha, great minds think alike!',
        'Easy on this mud—slick as grease, wouldn\'t want ya taking a spill!',
        'Rain pattering like this makes me sleepy—might nap on the hay!',
        'In the rain I worry about dry bedding. Gotta keep ’em comfy.',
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
          'When it’s breezy, toss with the wind. Saves a face full of feed!',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I was just thinking, I’d sure be happy with {item} today.',
        'Passing by today? Keep an eye out for {item}, will ya?',
        '{item}… Heh, just the thought makes me grin.',
        'Ha, I got to thinking about {item} while I was braiding reins.',
        'Can I tell you a little wish of mine? {item}.',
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
        'Took me a long time to pick this out—come see what it is!',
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
        'Oh... I\'m so happy I lost my words. Thank you so much!',
        'I expected such an ordinary day. What a lovely surprise.',
        'So warm of you to stop by and see me when you\'re busy.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '...It really is the one. I\'d know it anywhere. Oh, how lovely.',
        'You even took the time to grant my little wish…',
        'Hold on, let me look real close... Oh, it really IS it!',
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
      received: 'Have you got it? I hope you like it, too.',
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
        'Oops... shoes got muddy and soaked. Oh well, the Field\'s soaked too!',
        'Worms sometimes come up in the rain. Watch your step, won’t you?',
        'A gentle rain can seep down slowly to the finest roots.',
        'I love how bright the leaves look after a rinse in the rain.',
        'In the rain, the Field smells softly of freshly turned earth. Lovely.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Pour gently right at the roots—try not to drench the tender leaves.',
          'Tip the can nice and slow so the soil can soak it up comfortably.',
          'I feel the soil first. Spots that dry fast need more care.',
          'I love watching wilted leaves lift slowly after watering.',
          'How far does one can go? It depends on how dry the soil is.',
          'Hear that gurgle? It’s like the can’s chatting with the sprouts.',
          'If you crouch real close, you can hear the water sinking into earth.',
          'If leaves droop, feel the soil. Water a bit more if it’s dry.',
          'Wanna try? Keep the spout low and gentle so we don\'t flatten sprouts.',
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
        'Gift’s ready! Grab it now and save yourself a second trip.',
        'I set a gift aside for ya. Don’t forget it today.',
        'Pick up your gift on the way by today. Saves a trip!',
        'Can\'t just take without giving back—here, go on and take it!',
        'Packed your return gift nice and neat—drop by when you can.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mind those sprouts out there. Shame to crush a good one.',
        'Hoe handle\'s loose again—wrap it tight in twine, good as new!',
        'Spilled seeds in a ditch once. Picked ’em up one by one!',
        'New basket? Waste of coins! Patch it—lasts three more years!',
        'Stitch a frayed cuff early, before it tears any more.',
        'Saved these seeds myself—way heartier than store-bought!',
        'Well, grab a seat! Got business, speak up—or just sit a spell.',
        'Toss old cloth? Wash it and use it to wipe down a hoe.',
        'Keep seed sacks inside. Saves hauling ’em in if it rains.',
        'I save every last crumb. Grain’s hard work to grow!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Brought it just for me? Hope it didn’t cost much. Thanks!',
        'Well shoot, didn\'t need to go to the trouble—thanks a lot!',
        'I value what I’ve got, all the more if it’s from you.',
        'You picked it for me. No way I’d let it go to waste.',
        'I won’t waste a single seed, let alone your gift!',
        'No need to fuss… Ah, who am I kidding? I’m tickled.',
        'Now that’s my kind of gift. Much obliged.',
        'Thanks, thanks! Ain\'t good at fancy talk, but I appreciate it.',
        'Good eye! I couldn’t pick better at the market myself.',
        'Thanks! Need seeds picked out sometime? I’ll help.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I eyed this at market plenty—just too stubborn to spend on it!',
        'Just what I had my heart set on! Worth the wait!',
        'Hmph... alright, it\'s real nice! Thanks—I won\'t forget this.',
        'Here I was adding up the cost, and you brought it to me!',
        'Didn’t cost too much, did it? Hate to see you overspend.',
        'Here I am thinking of saving, and you’re thinking of me.',
        'Took me days to decide I couldn’t splurge on it. Thanks!',
        'Heh... not gonna lie, getting this really made my whole day!',
        'Finally off my mind for good—thanks a whole bunch!',
        'Too good a gift to let any of it go to waste!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Keeping your return gift safe right here—come grab it soon!',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Don’t go losing it on the way!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I keep my eyes down walking. Might spot a stray seed!',
        'Whole bricks prop up seed baskets. Broken ones patch roads!',
        'Don’t waste sheep manure. Makes fine compost!',
        'Weeds from cleaning out a pond make cheap compost, too!',
        'A bit of sun and breeze makes drying seeds a cinch.',
        'Save short bits of twine! They’re handy for tying fences.',
        'Why sweep gravel into a ditch? Use it to fill potholes!',
        'Been thinking as I walk… where can I squeeze in one more row?',
        'Tie a loose lace quick! Step on it and you’ll pay for a new one.',
        'On bright days I spread my saved seeds on old mats to dry.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Good rain! Nature\'s watering the Field—saves my aching back!',
        'Stitched this coat from old burlap—ain\'t pretty, sheds rain great!',
        'Damp seeds worry me. I rest easier with the sacks indoors.',
        'Lined buckets under the eaves—free rainwater for tomorrow, smart!',
        'Rain keeping me out of the field? Time to fix the old hoes!',
        'If this soaks in deep, I’ll save myself some water hauling.',
        'Dodge the mud puddles! Washing boots later wastes good water!',
        'Rain gets me thinking about ditches. A clog could drown sprouts!',
        'No raincoat? Try a bit of oilcloth. Getting soaked’s no fun.',
        'Check the soil after rain. Till it when it’s soft, not sticky.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Aim straight for the roots—not a single drop goes to waste!',
          'Well water\'s free, sure, still precious—gotta stretch every drop!',
          'Ease off as the soil darkens. Don’t empty the can in one spot!',
          'Too much rots the roots, too little\'s wasted sweat—all about balance!',
          'Plugged a pinhole in this old can with beeswax—works like a charm!',
          'Step back a bit—don\'t soak your socks standing right by the spout!',
          'I’ll water that last row now, too. Saves me a trip!',
          'Sturdy sprouts make all those hours of watering worthwhile!',
          'Aw, spilled a splash on the path! Good water gone—what a shame.',
          'Once this can’s empty, we can sit and catch our breath.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Truth be told, I’d sure like {item} today.',
        'My wish list? {item}. Can’t bring myself to spend the coin.',
        'Passing by today? Keep an eye out for {item} for me.',
        'I’ve mulled it over. Still got {item} on my wish list.',
        'Got any spare {item}? I’d be grateful.',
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
        '...I got a little gift for you. Hope you\'ll take it.',
        'I\'ve been waiting here—still haven\'t given you your gift.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '...Oh, hey. You\'re here.',
        '…I always check my lamp before going in.',
        'I feel better once I’ve checked the tunnels.',
        '…It’s good to see you.',
        'Sometimes you hear water in the rock. It’s so soft.',
        'Fasten your helmet strap before you go in.',
        '...If you stay real quiet, even the stone seems to hum.',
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
        'Thank you... I mean it, this really makes me happy.',
        '...I\'ll keep it somewhere safe, I promise.',
        'Mm, I feel all warm inside. Thank you.',
        'Thank you... Next time, let me show you the glowing crystals.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '...Oh! It really is the one.',
        'That\'s it... that\'s the exact one I\'ve been thinking of.',
        '…You remembered my wish. Thank you.',
        'I\'ve been wanting this for so long... I\'m really happy.',
        '…Let me look a little longer. It’s lovely.',
        '...Thank you. Really, thank you so much.',
        '…One more look. Mm, it really is.',
        '...I love it—even more than I thought I would.',
        'I\'m so happy I don\'t quite know what to say... thank you.',
        '...I\'ll remember how happy today feels for a long time.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '...Your return gift\'s all set. Come pick it up.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '...Mm, hold onto it nice and steady.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…I like the warmth of the sun.',
        'I like feeling the breeze on my face outside the mine.',
        '…I feel better when the cart runs smoothly.',
        'Distant waves sound a little like echoes in the tunnels.',
        'I like how lambs tilt their heads to look at you.',
        '...Feels good taking a slow walk outside once in a while.',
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
        '...If you just listen quietly, the rain sounds really nice.',
        'These flagstones get slick in the rain—take it slow, okay?',
        'Already put the cover on my lantern, so no rain\'s getting in.',
        '...Watching the rainwater trickle down the slope feels calming.',
        '…If you don’t have a raincoat, take shelter.',
        '…When it rains, dry your soles before going in.',
        '...Oops, stepped right in a puddle. Sure is chilly.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '...Actually, I\'ve been wishing for {item} today.',
        'You know, I\'ve kinda been wanting {item} lately.',
        '...Having {item} today would feel really nice.',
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
        'Fair\'s fair—got you a gift too. Come grab it in person!',
        'A quick reminder. You still have a gift to pick up.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Heading into the tunnels? Fasten your helmet first.',
        'If water seeps in, close the tunnel and check it first.',
        'Check the oil early. Don’t wait for the lamp to dim.',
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
        'Didn\'t expect you\'d bring me something... thank you.',
        'I appreciate the thought. That was kind of you.',
        'No need to spend on me next time—though honestly, I like it.',
        'Thanks, I’ve got it. What a welcome surprise.',
        'Fits my style right down the line—you\'ve got a sharp eye.',
        'Much obliged. Next deep tunnel run, I\'ll walk you through.',
        'Thanks—working down here all day, nice being thought of.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Just what I’d been hoping for. Thanks for the trouble.',
        'Just what I hoped for. I feel at ease today.',
        'Hold on, give me a second... Yeah, I\'m genuinely thrilled.',
        'Not much of a smiler on the job, but today\'s an exception.',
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
      received: 'Alright, all yours—keep a steady grip on it.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Coming out into bright sun? Let your eyes adjust before you walk.',
        'I wait for a full cart to stop before checking the ore.',
        'Watch your footing—plenty of hidden dips out here too, you know.',
        'I like a sea breeze. It’s different from a tunnel draft.',
        'I check joints everywhere I go, even on wooden fences.',
        'Don\'t know much about topside chores, sure enjoy watching folks work.',
        'Warehouses and mines have this in common. Keep the aisles clear.',
        'However bright it is outside, I check my lamp before going in.',
        'Out for a walk too? Good—just steer clear of the Mine entrance.',
        'Field paths feel different from tunnel stone. Step carefully.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'When it rains, I check the drains at the mine entrance myself.',
        'Heavy mine-issue raincoat—could pour buckets and stay bone dry.',
        'Wet rails get slick. Check the joints too.',
        'Keep back from the Mine mouth today—rain loosens up the gravel.',
        'Slipped the rain guard over my lantern—wind and rain can\'t touch it.',
        'Rain sounds muffled underground, nice and crisp out in the open.',
        'Walk around puddles. You never know what’s underneath.',
        'I recheck the entrance after rain to see that it’s drained.',
        'If you’ve got a raincoat, fix the collar to keep your neck dry.',
        'I like company on rainy rounds. We look out for each other.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Could use {item} today—no rush though, whenever you\'re free.',
        'Just so you know, I’ve been looking for {item}.',
        'Getting {item} today would make my day.',
        'Every spare moment I think of {item}. I’m keen, all right.',
        'I think of {item} even on lamp checks. That’s quite a wish.',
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
        'Stand firm in big waves! Fall in and you lose, speedster!',
        'Hauling nets gives me quite a grip. Wanna arm wrestle?',
        'Who’ll help me haul the anchor line? You up for it?',
        'Pond or sea pen, I know how to raise big, healthy fish!',
        'Race me for two laps? One’s never enough for me!',
        'I can spot a crooked mooring from across the dock!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Just for me? Awesome! No holding back—I\'ll take it!',
        'Ha! Didn\'t know you had such killer taste—totally my style!',
        'Thanks! You win round one, just wait till I top it next time!',
        'Nice! I’ll sing your praises to the gals on the dock!',
        'Whoa, hitting me with a surprise gift? Got me tongue-tied!',
        'Thanks! Next gift contest, I’m bringing my best!',
        'Alright, alright—you\'ve got killer taste, I\'ll give you that!',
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
        'Tears of joy! Can’t blame the sea breeze this time!',
        'You remembered my wish! You deserve a big THANK YOU!',
        'Next meal on the dock’s on me! Nobody touch the tab!',
        'The whole dock’s gonna hear what a gift champ you are!',
        'Thank you so much! ...Heh, you actually left me speechless!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Got your return gift right here—hurry up and claim it!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a grip on it? If you love it, shout it loud! Haha!',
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
        'Loudest voice in the whole Manor—anybody wanna challenge me?!',
        'One whiff of salty sea air and I wanna grab the helm!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'I’m even quick at raincoats! On and buttoned in a flash!',
        'I’ve sailed through storms. This rain won’t scare me!',
        'Rainy lap contest! Fewest mud spots on your shoes wins!',
        'Even under all those raindrops, I can spot a fish splash!',
        'Hear the rain roaring on the waves? Sounds like the sea cheering!',
        'In the rain I check every mooring myself. Knots matter!',
        'I sail all the time, but I’ll let the fish win at getting wet!',
        'If rain keeps me ashore, I’ll find a knot-tying rival!',
        'Want a shouting match? Ha, I can drown out the rain!',
        'Shell hunt after the rain! No holding back this time!',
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
          'Save a handful for the shy ones! No dumping it all at once!',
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
        'Got my sights on {item}! First to find a gift for me wins!',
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
        'Claim your gift before it grows old waiting on the dock!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Me and the fish in a laziness contest. Who’s your bet?',
        'I’d bet the crew you’d show up. Hey, I’d have won!',
        'If my oar could talk, first thing it’d ask for is a break!',
        'Rowed into the wind for ages once. Never left the shore!',
        'My crew can patch sails, but will they darn my socks? Ha!',
        'Got a new joke for you… Wait, even I’ve heard this one.',
        'My line dipped once. Got all excited. Ha, seaweed!',
        'Wanna learn a knot? Help me undo it if we get stuck!',
        'My crew splits bread evenly. I like the bigger half!',
        'Guess where I tan most? Backs of my hands. Blame rowing!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Lucky day! A catch without casting a net!',
        'Thanks, thanks! Man, I turn to mush when folks are this nice.',
        'Let me set the oar down—gotta take this properly, both hands!',
        'Sweet! Miles better than the soggy old boot I reeled in!',
        'Thank you—no jokes this time, scout\'s honor... seriously.',
        'Thanks! Thinking of this will make rowing feel easier.',
        'Wait till I brag to the crew about this gift!',
        'Ha! Thought you came to borrow an oar. A gift instead!',
        'Alright, I\'ll take it gladly—really appreciate it!',
        'Now I owe you a pot of fish chowder—on my tab, anytime!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hey, that’s really it! Where’d you find it?',
        'Oh man, you completely stumped me—don\'t even know what to say.',
        'Usually I\'m quick with words, and now I\'m totally blank...',
        'I raved about this so much my crew begged me to zip it!',
        'Quick, let me see close up... Oh man, it\'s the real deal!',
        'Next fish chowder’s on me! The whole dock’s invited!',
        'Trying to make me cry? Can’t blame the sea breeze now.',
        'I’ll take this luck to sea. Might land a big one!',
        'All jokes aside, thank you. I really mean it.',
        'I’m so happy I’d row in circles right now!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s all set. Don’t forget to grab it today!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Good. My heart’s back in port!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'My arms get all the work at sea. My legs need a walk!',
        'Sleepy lambs make the same face my crew makes at my jokes!',
        'A calm sea looks like a big fresh pancake. Makes me hungry!',
        'If only my jokes made as much noise as a mine cart!',
        'Strolling on solid ground sure beats dodging a rocking deck, haha!',
        'When fish stare at me, I swear I owe ’em money!',
        'Just thought of a killer joke—still working out the punch line!',
        'Let my mind wander and I head for the sea. Beats a compass!',
        'I love mending nets in the sun. Someone has to wake me up!',
        'Break up a gull fight? Nah, I’d lose!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Fish in water, me in rain. Does this count as swimming together?',
        'Borrowed this coat from a buddy—smells like salt fish, stay back!',
        'No sailing in this downpour—bet the crew\'s below deck playing cards.',
        'Hood\'s got a leaky seam—getting my own personal drizzle down my neck!',
        'Rain on deck sounds just like somebody spilling beans!',
        'I walk around puddles. Get enough water at sea!',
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
          'An extra handful for the shy ones. Nobody goes hungry!',
          'Eat up and grow huge—don\'t forget who fed ya when you\'re famous!',
          'Wanna feed \'em? Keep your fingers high—they\'ll nip when excited!',
          'I call the fish first. At least I know the crew can hear me!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'A bobber wiggle? I wait. Could just be a wave teasing me.',
          'Fishing\'s all about patience—with fresh dinner as a sweet bonus!',
          'If the sea breeze hooks my hat, I’ll fish it right back!',
          'Reeled in one soggy boot last time—aiming for the matching pair!',
          'Shh—fish have crazy good ears, better keep our voices down!',
          'Once I cast, who’ll lose patience first? Usually me, ha!',
          'Fish with me? Keep your feet back. My hook loves boots!',
          'Crewmate swore by this rod—if I strike out, I\'m blaming the rod!',
          'Waiting on a bite’s prime joke time! Wanna hear one?',
          'If I get lucky and land a fat one, half the chowder’s yours!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Here’s a joke! I call out for {item} in my dreams… True story!',
        'Give me {item} and I’ll row fancy circles for joy!',
        'My crew almost knows my wish list by heart. Yep, {item}!',
        'Just thinking about {item} beats landing a trophy catch!',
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
        'Your gift! I pick as carefully as I measure!',
        'Hey, your gift\'s right here! Don\'t make me chase you down!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Hold on, lemme finish measuring... Alright, what\'s up?',
        'A jam? Stop the machine! Find the cause before taking it apart.',
        'Off by a fraction? Hey, start over!',
        'Something urgent? Out with it, I’m listening!',
        'Anyone can borrow my calipers. Just put ’em back!',
        'Replace worn gears! Putting it off costs you more time.',
        'Fingers clear of the gears! Even slow ones pinch fast!',
        'I can forget a meal in a rush, but never a measurement!',
        'Don’t overlook a single nut. One loose one can stall you!',
        'Ooh, perfect timing! Lend a hand and steady this board for me!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, for me? Sweet—thanks a ton!',
        'Let me wipe my hands… Got it! Thanks!',
        'Hey, nice pick! Right up my alley!',
        'Thanks! I’ll gladly take it!',
        'No job’s too urgent to thank you first. Mighty thoughtful!',
        'Hey, your picks are more precise than my ruler!',
        'Thanks! Swing by next time and I\'ll teach you to tune gears!',
        'Gladly! Now don’t just stand there, lend a hand!',
        'Ha, brought a gift too? You don\'t gotta be so polite with me!',
        'Ha, getting a gift beats fixing a machine!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Yes, yes! Just what I wanted, right down to the last detail!',
        'I was just thinking of this. Now that’s fast!',
        'Let me wipe my hands… There! Worth the wait!',
        'Whoa, awesome!! I\'ve had my eye on this forever!',
        'Ha, you took my wish seriously! Good on you!',
        'Give me a second to grin… Ha! Thanks a million!',
        'Thanks a million! You just saved me a whole trip!',
        'Haha, I don\'t even know what to do with my hands—I\'m stoked!',
        'Alright, you win—gotta hand it to you this time!',
        'Ask me what a surprise is and I’ll tell you about today!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s been ready and waiting—come grab it!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Awesome—on to the next job!',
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
        'Rain! Better shut the shop windows tight—can\'t let the wood warp!',
        'Rolled these raincoat sleeves up twice and they\'re still in my way!',
        'Puddles? Check the drain for clogs, then measure the width!',
        'Got my blueprints tucked tight inside—one wet corner and I\'ll snap!',
        'I hate rain delays! I always check the sky before going out.',
        'Skip the puddles. Who knows how deep they go?',
        'When will it stop? Wish I could tell with a ruler!',
        'Rain won’t drown me out! Hear me all right?',
        'Shoes are soaked! Gonna swap into dry ones and get right back at it!',
        'Machines rust fast in the rain—note to self, give \'em extra oil!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Straight up, I want {item} today!',
        'I put my wish list on the back of my plans. See? {item}!',
        '{item}! I know exactly what I want this time!',
        'Quick wish before I get busy! I’d love {item}!',
        'Getting {item} would beat nailing a measurement!',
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
        'Oh, hey there! Grab a seat while I finish this last tap.',
        'Check the joint. If there’s a gap, take time to trim it.',
        'Take your time on a tenon. Trim a little, test the fit.',
        'If the wood gets damp, let it dry before you work it.',
        'Wanna learn? Easy—start by holding the mallet nice and loose.',
        'A mistake’s all right. Let’s see what went wrong and retry.',
        'A sharp plane takes less effort. It just glides along.',
        'When I tap wood, I pause if the sound changes.',
        'Once it took three tries to get a tenon just right.',
        'Tired from running around? Take five—I just steeped hot tea.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, for me? Thank you—let me set my mallet down first.',
        'You put some thought into this, didn’t you? Thank you.',
        'Thank you. It warms my heart to know you thought of me.',
        'You\'ve always got a thoughtful eye—I really love it.',
        'Give me just a sec to brush this sawdust off my hands.',
        'Thanks… I’m better with my hands than with words.',
        'The more I think about your kindness, the happier I feel.',
        'Mm, this is really something special. Thank you so much.',
        'Came all this way just for me? Come sit and catch your breath.',
        'Thanks. Let’s make something together when we have time.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'You really found what I’d been hoping for!',
        'I’ve so looked forward to this… How can I thank you?',
        'Don\'t run off yet—let me take a real good look at this.',
        'It feels like fitting a joint perfectly on the first try.',
        'I meant to pick it myself on a break. What a surprise!',
        'Oh man... I\'m so thrilled I\'m completely at a loss for words.',
        'Now I feel like humming along with my hammer.',
        'How did you pick it? I’d love to hear when you have time.',
        'I’ll always remember your kindness. Thank you so much.',
        'Even a job well done doesn’t make me this happy.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Come by when you’re free today.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a good hold? Careful not to bump it on the way back.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Some jobs make more sense if I think them over on a walk.',
        'Evenly spaced fence posts tell me someone took their time.',
        'How do they fit cart wheels? I’d like to watch someday.',
        'Sea breeze makes wood soak up moisture—gotta keep that in mind.',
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
        'In damp weather, feel the wood for moisture before planing.',
        'Easy now. If there’s moss on the stones, rain makes it slick.',
        'Follow the rainwater and you can tell which way is downhill.',
        'A rainy day’s just right for sitting down to tell a long story.',
        'Coat hem got wet—no worries, I\'ll dry it by the stove later.',
        'Feeling chilly? Got a little stove going in my shop—drop by anytime!',
        'Damp wood swells. Best let it dry through before gluing.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'As for wishes, I’ve been hoping for {item} today.',
        '{item}… I keep thinking how nice a gift that would be.',
        'Every pause between taps, my mind drifts back to {item}.',
        'No rush. Could you keep an eye out for {item} today?',
        'Funny thing—all I\'m wishing for today is {item}.',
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
        'I\'ve got your gift all ready here—drop by whenever you can.',
        'Busy cleaning, but I remembered your gift. Come get it.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Stay right there—too close to the stove and you\'ll catch ash!',
        'Just polished the counter—look, it\'s gleaming like a mirror!',
        'I like to pick clean materials, free of impurities.',
        'If your sleeves get dusty, brush them off outside.',
        'Goggles fogged up again—hold on till I wipe \'em clear!',
        'Cloudy liquid? I check the filter cloth first, naturally.',
        'Hm, did you need me for something? Go right ahead.',
        'Wash your hands before coming in? Good—then come take a look!',
        'I like checking the liquid against light. Clarity matters.',
        'This rag won\'t wash white anymore—time for a brand-new one.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Thank you. Let me wipe my hands first.',
        'Mm, I really do like this—thank you so much!',
        'Thanks. Someone thought of me while I was busy cleaning.',
        'Let me take off my gloves… There. Thank you.',
        'You picked this out for me? Not bad—you\'ve got great taste!',
        'Thank you—I\'m not big on fancy words, but this made my day!',
        'That’s as refreshing as freshly polished goggles.',
        'I can’t find fault with your taste in gifts.',
        'Hmm… I am rather picky, but I really like this.',
        'Thanks! Next time you visit, I\'ll let you watch a fresh pour!',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wait... isn\'t this the exact one I\'ve been dreaming of?!',
        'Just what I wanted. Where did you find it?',
        'Let me wipe my hands… Now I can accept it properly.',
        'I’ll write down how I feel today in my neatest hand.',
        'You took even my little wish to heart? Thank you.',
        'Exactly what I hoped for. No complaints this time.',
        'Let me clean my goggles for another look… It’s really here!',
        'Wait, was I smiling? ...Okay, fine—guess I couldn\'t help it!',
        'I wish you knew how pleased I am… Can you tell?',
        'Thank you. It’s been a while since I was this pleased.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Please pick it up today.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You’ve got it? Good. That’s a relief.',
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
        'Just taking one quick breather, then back to tidy up the Workshop!',
        'If only I could polish paving stones to a mirror shine.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain washes every speck of dust out of the air—feels so clean!',
        'This coat\'s brand-new—even wiped it down inside and out last night!',
        'Ugh, mud still hit my coat hem—gotta scrub that off right away!',
        'Damp air leaves water spots—gotta wipe the stove down again later!',
        'Mind the puddles. I can’t bear getting splattered with mud.',
        'Rainwater looks clear, but I won’t risk grit on my tools.',
        'Raindrops all over my goggles—I can barely see the path ahead!',
        'You know, listening to a quiet rain like this isn\'t bad at all!',
        'Still got mud on my soles—definitely need a mat by the Workshop!',
        'Once this clears, the whole yard\'ll be squeaky clean—can\'t wait!',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'You know, I’d quite like {item} today.',
        'I made a clean copy of my wish list. See? {item}.',
        '{item}… A gift like that might cure me of being picky.',
        'Thinking of {item}, I nearly wiped one spot three times.',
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
        'Same batch, different heat, different grade. Real craft!',
        'Hah, wore another hole in my gloves—gotta patch \'em up later.',
        'Some rookie called my craft pure luck—hmph, what do they know!',
        'Wanna learn the real craft? Watch me do it three times first!',
        'Miss the heat by a hair, and the flavor\'s miles off!',
        'Two weeks tweaking this blend—almost got the exact balance!',
        'Cracked a problem after days of thought! Want to hear it?',
        'To judge quality, get the angle right. I’ll show you!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Heh, looks like mighty fine stuff!',
        'Thanks! Won\'t argue with you—I\'ll take it gladly!',
        'Ha! You’ve got quite an eye!',
        'Let me take my gloves off… Got it. Thanks!',
        'Gift picking’s a craft too! You’ve mastered it!',
        'Thank you. You put real thought into this!',
        'Good choice. And I don’t hand out praise lightly!',
        'Brought this all the way for me? Won\'t forget the thought!',
        'You didn\'t just grab anything—these old eyes can tell!',
        'Thanks! Next time, I’ll teach you a few trade secrets!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hold on… Yes! Just what I had my heart set on!',
        'Fine work! You found just what I’d hoped for!',
        'Still weighing it up and here you are! What an eye!',
        'Haha, now THIS is great! Thanks a million!',
        'Let’s see… A proper pick. Exactly what I wanted!',
        'You remembered my wish to the letter. Mighty kind!',
        'You made my day—tell you what, I\'ll teach you a trade secret!',
        'Ha! I’ll tell my apprentices about that eye of yours!',
        'Fine craft is rare. A friend who knows me is rarer still!',
        'Thank you—I\'m no good with flowery talk, so I mean it plain!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s all ready—come claim it!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a solid hold? Guaranteed top-shelf quality!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Out stretching my legs—if a filter needs time to settle, so do I!',
        'Train your eye on the sea. See how color changes with depth?',
        'Even from afar, I can tell the grade of ore at a glance!',
        'Clear pond water makes me wonder what else I could filter out.',
        'Train your nose anywhere! Eyes closed, how many scents now?',
        'Even fine crops need the right technique in the Workshop.',
        'Want an eye for quality? Look closely wherever you go.',
        'Judge the tint of your filtrate in good light. No guessing!',
        'I air my hands often. Too long in gloves turns my fingers pale.',
        'Folks say I\'m glued to my pot—hmph, I know how to enjoy a walk too!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain looks clear, sure, but it\'s full of grit—don\'t go drinking it!',
        'Picked this coat myself—tight weave, not a single drop gets through!',
        'Damp air means I\'ve gotta keep the Workshop flame extra steady!',
        'Let grit settle in a puddle and the water clears. Same principle!',
        'Rain helps me settle down and think about my craft.',
        'Hear how rain taps differently on a pot lid and the bottom?',
        'Wet gloves stick. Dry your hands before putting them on!',
        'Slick road? Steady each step before the next, just like craft!',
        'Rainy air smells crisp—just like a freshly rinsed filter cloth!',
        'Catch a pot of rain. Later I’ll show you the grit inside!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I’ll tell you straight. I want {item} today!',
        'I’m hoping for {item}. I trust your eye!',
        'Waiting for the liquid to clear, I kept thinking about {item}.',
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
        'Date checked and gift ready! Today’s the day to claim it!',
        'Your gift\'s right here—come sign for it! Just kidding!',
        'I kept your gift separate. No mixing it up with stock!',
        'Come get your gift! I can only hold it through today.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Well, look who\'s here! Hunting for stock, or visiting me?',
        'Click! Hear that? My counter said hello before I could!',
        'Two carts at once and I could use an extra pair of hands!',
        'Once a guy cried three crates short. His own tally was off!',
        'When counts don’t match, first I ask who handled the goods.',
        'My tally counter\'s sticking again—gotta give it a drop of oil.',
        'Guess my daily click count! Get it right and tea’s on me!',
        'Ha, need a hand? Cut to the chase!',
        'Don’t lean on stacked crates! Who’ll put them back?',
        'Busy? If you’ve got a minute, let’s chat.',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wait, for me? Nice—thanks a bunch!',
        'For me? Then it stays off the Warehouse books!',
        'Heh, look at you—didn\'t know you were such a smooth operator!',
        'Thanks! Click! One more good thing today!',
        'Ooh, classy pick! You\'ve got a seriously good eye!',
        'A gift out of the blue? Lemme guess—you want a favor, right?',
        'Got it, thanks! That kindness is one for the books!',
        'You picked it? Ha, you beat me at knowing my taste!',
        'Thanks! Next time you need stock, ask me. I know the way!',
        'Right on target! I love it!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hold it! That’s straight off my wish list!',
        'You remembered my wish! Memory almost as good as mine!',
        'Ha, well played! Never saw that one coming—you got me!',
        'Whoa... you actually made me forget to click my counter!',
        'I’ve had my eye on this forever. Ha, finally!',
        'Thanks a million! Mood\'s so good I could count another wagon!',
        'Deal—I\'m logging this favor right on page one of my ledger!',
        'I\'m usually quick with a comeback, and now I\'m speechless!',
        'With an eye that sharp, you oughta come help me pick stock!',
        'Top line of my notebook! I’ll see it every time I open up.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Got your return gift right here—come claim it!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You got it? Click! That squares us up!',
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
        'Rain\'s coming down—better go check the Warehouse roof for leaks!',
        'Got my counter tucked safe in my pocket—wet gears ruin the click!',
        'Click! If I count puddles too, my counter won’t get a break!',
        'Worst thing about rain? Smudged ink on a delivery slip!',
        'Keep the door clear in the rain! Who’ll hold my umbrella?',
        'I can count stock. Raindrops? Ha, you win!',
        'Raising crates in the rain beats counting losses later!',
        'Bought this coat a size up—catches wind like a giant puffy crate!',
        'Rain clears my head. I fly through the books to that sound!',
        'Give me a hand with crates after the rain? I’ll owe you one!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Click! Today’s wish list logged. See? {item}!',
        'Got any {item}? It’s on my mind!',
        'I’ve run the numbers! Today I’d love {item}!',
        '{item} goes on my wish list. Your tab’s safe!',
        'Quit laughing! I checked three times and still want {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Um... I\'ve been keeping your return gift safe right here.',
        'I put together a little gift for you—drop by when you\'re free.',
        'Um… I saved your gift separately. Can you get it today?',
        'Um, I got a gift for you... I really hope you\'ll like it.',
        'Your gift’s ready. Just come by today.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, hi there... Looking for something in the Warehouse?',
        'Even one crooked crate makes me want to straighten the row.',
        'I’m happiest when every crate’s in place after the count.',
        'Need something specific? Just tell me—I know right where it is.',
        'Hello… Let’s take things nice and steady today.',
        'I try to find the safest place for each new crate.',
        'Sorry, I wasn\'t staring—just counting crates in my head.',
        'My voice is a little soft… Can you hear me?',
        'Let me know before moving crates? I log the new spots.',
        'What weather do you like? I like sun and a light breeze.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, really, for me? Thank you so much!',
        'Oh... getting something this nice, I hardly know what to say.',
        'I\'ll take really good care of it—thank you!',
        'I’ll put today in my own little notebook. Thank you.',
        'Your gift made me feel warm inside.',
        'Thank you… I can’t quite say how happy I am.',
        'Um, may I ask… what made you think of giving me this?',
        'I’ll gladly take it. I’ll remember your kindness, too.',
        'Did you pick this out just for me? That\'s so thoughtful of you.',
        'Thank you... oh no, am I blushing? Sorry about that!',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh! Isn\'t this the exact thing I\'ve been wishing for?!',
        'You remembered my wish so well… That feels lovely.',
        'Thank you so, so much—I\'m so happy my palms feel warm!',
        'Oh, sorry... I get so excited my hands actually start shaking!',
        'I’ve wanted this so long. Now I’m a little shy…',
        'I’ll put the date on page one so it’s easy to remember.',
        'Oh, my eyes are stinging—not sad at all, I\'m just really happy!',
        'My wish came true. Now I can’t think what to say…',
        'Thank you... this is easily the best gift I\'ve gotten all year!',
        'Um… can I thank you again? Once doesn’t seem enough.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Um... your return gift\'s right here whenever you\'re free.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a good grip on it? I\'m glad—take care heading back!',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oh, what a nice surprise to meet you out here.',
        'I keep looking back at a neat stack, even from far away.',
        'If a lamb comes close, can I pet it? It won’t butt me, will it?',
        'The yard\'s so much bigger than the Warehouse—still feels a bit wide!',
        'Mine carts sound quite different from our crate trolleys.',
        'The sea goes on forever—things I can\'t count make me a little dizzy.',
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
        'I walk right around puddles—squeaky wet shoes make me kinda bashful.',
        'If the paths are quiet, I rather like a walk in the rain.',
        'No raincoat? Don’t stay out long… Should I get you one?',
        'Spotted a tiny drip along the Warehouse eaves—already wrote it down.',
        'Rain tapping softly on my coat sounds almost like a gentle knock.',
        'Shall we find some shelter together till the rain stops?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Um, sorry to ask, but... I\'m kinda hoping for {item} today.',
        'I’ve wanted {item} for a while… I’m a bit shy saying so.',
        'I tucked my wish list into my notebook. See? {item}.',
        'Could you look out for {item} if you have time today?',
        'I’ll say it softly. {item}… Did you hear?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your return gift\'s all set! Come guess what I picked out!',
        'Come get your gift! I wanna see your face when you do!',
        'Even taking notes, I remember you haven’t got your gift!',
        'See what I circled? Remember to claim your gift today!',
        'Your gift\'s right here—be sure to tell me if you love it!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ooh, you\'re here! Look, look—this bottle just changed color!',
        'Why do worms come out after rain? I’m dying to know!',
        'Let me jot this down… Done! What’s up?',
        'Even failed experiments make me curious. What changed?',
        'Could you tell fresh crops apart by smell alone?',
        'Shh—hands off that jar! It\'s right in the middle of settling!',
        'Dreamed up a test last night—jumped right up to log it!',
        'Quick, help me settle this—is this cup blue or purple to you?',
        'Filled another notebook cover to cover—need a fresh one!',
        'Seen anything wild around the yard lately? Tell me all!',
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
        'Yay, I\'m SO happy!! You\'ll come visit me again soon, right?',
        'Thanks! Could a scale even measure this much joy?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa!! That\'s it, THAT\'S IT! Where on earth did you find it?!',
        'I sketched this a dozen times! Look, look—right on this page!',
        'Wait, deep breath, stay calm... Nope! Totally can\'t calm down!',
        'You remembered my wish? How’s your memory so good?',
        'Amazing! I have to write it all down while it’s fresh!',
        'A big star for today’s page! That’ll make it easy to find!',
        'I pictured this so often! Who knew I’d be this happy?',
        'Thanks! My wish came true, so why do I have MORE questions?',
        'Ooh, my heart\'s racing! Think I should log this feeling too?',
        'Tell me, how long from finding it to getting it to me?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift stashed right here—come grab it!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Quick, tell me! Do you like it?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Fieldwork! Ever seen an ant carry something bigger than itself?',
        'What makes rings on the water? Fish bubbles or wind?',
        'Found some wild-looking leaves on the way—pressing \'em in my notes!',
        'If sheep graze facing one way, is the grass sweeter there?',
        'I want to peek inside ore! What if there’s something new?',
        'Blue sea, green sea… Does the color change with the angle?',
        'I almost missed the same flower from a new angle! Amazing!',
        'Ever measured your shadow? When’s it shortest?',
        'Close your eyes and listen! How many sounds can you tell apart?',
        'If a bug lands on your shoulder, can you hold still so I can see?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain! How many worms do you think will come up for air?',
        'Seen raindrops hit a puddle? Rings inside rings! So pretty!',
        'Notebook\'s tucked dry inside my coat, and I\'m dying to jot a note!',
        'Why does rain on dirt smell so special? Gotta note that!',
        'Why do drops stay so round rolling over leaves? Amazing!',
        'This coat gets super stuffy, but hey—anything to keep my notes dry!',
        'Snails come out in the rain. Where are they hauling those shells?',
        'Just bottled a tiny rain sample—gonna inspect it back at the lab!',
        'If there’s thunder, let’s time the gap after lightning. Wanna try?',
        'Hope we get a rainbow after this—I wanna measure how wide it is!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I\'m dying to study {item} up close—today, pretty please!',
        'I already drew {item} in my notes! Now I’d love a gift!',
        'How happy would I be if I got {item} today?',
        'Guess what I put on my wish list! Hehe, {item}!',
        'Ooh, wait—eureka! I just realized I want {item} today!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hmm? Oh, my notes say you still have a gift to collect.',
        'Your gift’s ready… Yes, I have the date right. It’s today.',
        'I\'ve got a gift for you—double-checked, it\'s definitely yours.',
        'Where’s my gift reminder… Ah, here. You can claim it today!',
        'I put a return gift aside for you—swing by whenever you pass.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hm... oh, hi! Sorry, you caught me right mid-thought.',
        'Three identical results. Coincidence? I’ll run more trials.',
        'Heh, hang on a second—something about these numbers looks off.',
        'Peek through my lens—these leaf veins actually split in two!',
        'Just disproved yesterday\'s theory—heh, glad I looked closer!',
        'Hmm? Oh, sorry. I tend to drift off when I’m thinking.',
        'Three days on one odd puzzle and I’m no closer to an answer.',
        'One question I always ask as I read… Where’s the evidence?',
        'Down to my journal\'s last page, and half my questions remain!',
        'Grab a seat—there\'s a chair right over there, don\'t stand!',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hm? Oh, is this for me? Well, thank you kindly!',
        'Heh, nose buried in my notes, I almost missed you—thank you!',
        'Let me take a closer look... Mm, this really is quite nice!',
        'Thank you—give me just a sec to set my journal down safely.',
        'What made you think of this? Eh, no need to analyze it—thanks!',
        'Thanks. I do like a second look through my magnifier.',
        'Thank you—sorry for spacing out on you just now!',
        'I\'ll gladly take it... Heh, honestly, this made my day.',
        'I’ll note this kindness before experiments fill the page.',
        'You actually thought of me? ...That\'s awfully kind of you!',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh! Exactly what I’d had in mind!',
        'Hold on, let me look real close... Heh, no mistake—that\'s it!',
        'Heh, haha... sorry, I\'m just so pleased I couldn\'t hold back!',
        'I\'d planned to hunt for one myself once my research wrapped up!',
        'Odd. I’d hoped for it so long and it still surprised me.',
        'What a surprise... give me a moment to gather my thoughts!',
        'I\'ve been hoping to get my hands on this for ages—thank you!',
        'This happy thought pushed the puzzle right out of my head!',
        'Oh man, I\'m too thrilled to find the right words... thank you!',
        'Thank you, truly. I’ll always treasure your kindness.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I remembered your gift. Come by for it today.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it safe and sound? Heh, glad to hear it.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hmm, most of my walks are spent turning over a question.',
        'If a sheep always naps in one spot, can it still be chance?',
        'Timing the gap between waves... Heh, sorry, counting again!',
        'How fast do clouds really move? I need a reference point.',
        'How much louder is a loaded cart? Hard to tell by ear alone.',
        'Does the pond get warmer by dusk? I’d like to measure that.',
        'Lost in thought, the walk feels shorter. Do I step faster?',
        'Do grass leaves grow in pairs or alternate? Check, then record.',
        'Walking sharpens my mind. At least, that’s my experience.',
        'You take the left, I\'ll take the right—heh, no reason, just habit!',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Oh, it\'s raining... I was so deep in thought I didn\'t even notice!',
        'Good thing someone reminded me to grab this coat—heh!',
        'Funny how some raindrops ping sharp and others thud—wonder why?',
        'Journal\'s stuck under my coat, so I\'m memorizing my notes for now.',
        'Can you infer the slope of the ground from a puddle’s shape?',
        'Can cloud thickness tell me how long rain will last? Worth a try.',
        'Rain on my magnifying glass makes studying a challenge!',
        'I study puddles in the rain. Once I walked right into one.',
        'Something about steady rain makes it easier to think—for me, anyway!',
        'Once this clears, I\'m checking the Field to see what popped up!',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Thought it over, and yep—what I\'d really love today is {item}.',
        'Hmm… I’ve thought about {item} all through this walk.',
        'Wrote {item} in my journal with three question marks beside it!',
        'If I saw {item}, I might finally answer that question.',
        'Heh, kinda sheepish admitting it, but I\'m hoping for {item}!',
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
        'Your gift\'s right here—grab it so I can get back to customers!',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Knew those steps were yours! Hmph, I’ve got good ears.',
        'Learning knots? Hand here. Loop it slowly like this.',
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
        'A gift? Thought you were here to ship something! Thanks.',
        'This stays off the books! It’s for me, after all.',
        'Fine, I’ll take it. Wait! I haven’t thanked you yet!',
        'Came all this way for me? Have some water before you go!',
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
        'Just what I wanted! I barely even reached for it… Barely!',
        'How long? Oh, hardly any… Fine, ages!',
        'I meant to thank you calmly. I’m too happy to talk!',
        'You have to ask if I like it? Look at my grin!',
        'How’d you choose? Sit down first, then tell me!',
        'I’ll put your name on my wish slip. So I know who to thank!',
        'Hmph, wouldn\'t trade it for anything—you picked it just for me!',
        'Just what I wanted. Thank you… I’d even say it twice!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I saved your gift. Come take it so I can stop fussing!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Tell me later if you like it. Just curious!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'So what if I’m walking? I’m still thinking about knots!',
        'See a crooked knot, retie it. My hands have a mind of their own!',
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
        'Rain delay? Tell the customer! Don’t leave them waiting!',
        'Go around puddles! If your shoes get wet, I warned you!',
        'Just hearing rain drum on a parcel makes my stomach twist in knots!',
        'Double knot on my coat! If you’ve got one, tie it tight!',
        'Rain sounds kinda nice... Hmph, doesn\'t mean I wanna stay out!',
        'Wet shoes? Change when you get back! I won’t have you shivering!',
        'Tea at my counter once it clears? ...Purely convenient, okay!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hmph, I\'m NOT thinking about {item}! ...Okay, maybe a little!',
        'Wrote {item} on my wish slip—hey, don\'t read it out loud!',
        '{item}… I don’t go on about it EVERY day. Just sometimes!',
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
        'I never forgot your gift—been keeping this return gift for you.',
        'Come by when you’re free today. Your gift and I can wait.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, welcome! Have a seat—I always keep that chair open for you.',
        'Take your time—no rush, I\'ll keep the order folder open.',
        'A lovely lady once chatted half an hour for a bag of salt.',
        'I check rain covers twice in case the weather turns.',
        'If ink runs, I’d rather check back with the customer.',
        'I breathe easier when I hear a delivery was on time.',
        'Something to entrust to me? Take your time. I’m listening.',
        'I once waited with a child who’d come about a parcel.',
        'Worn out lately? I can sit with you if you need a rest.',
        'I keep extra sealing wax so busy guests don’t have to wait.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, for me? Thank you—let me set my order folder down first.',
        'Thought you came to place an order—what a sweet surprise!',
        'I\'ll gladly take it to heart—thank you so very much!',
        'Thank you. I’ll remember your kindness like a promise.',
        'Choosing a gift takes thought. How did you pick this?',
        'Thanks for making the trip—come sit and rest a bit first.',
        'Thanks… I’ll smile about this on my walks.',
        'This suits me so well—thank you for thinking of me!',
        'You picked this out yourself, didn\'t you? I truly love it!',
        'Thank you—I\'ll always remember the warmth you put into this.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wait... how did you find this? I\'m completely floored!',
        'Oh my goodness—I\'m so happy I forgot what I was about to say!',
        'Yes, that\'s the exact one... I\'ve hoped for this for so long!',
        'Sorry—my heart\'s so full right now, I\'m completely speechless.',
        'You took even my little wish to heart. That means a lot.',
        'I waited in vain once as a kid. This wish came true!',
        'Thank you... a hundred words in my head, and that\'s the truest.',
        'Let me just admire it quietly a moment—I really adore it.',
        'Give me a sec to sit and let this sink in... come sit too!',
        'I usually hear wishes. Today mine came true… Thank you.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift’s ready. Come by when you have time today.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Safe in your hands now—that puts my mind right at ease.',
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
        'Take it slow—wet stones are slick, I\'ll walk right alongside you.',
        'Wagon wheels kick up puddle spray—let\'s walk a bit farther inside.',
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
        '...{item}. Don\'t mind me, just thinking out loud!',
        'Finding {item} today would make it a truly wonderful day.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'The stars chose you! Come claim my gift.',
        'I drew a star on your gift. Want a peek?',
        'Hold out your hand to break the seal on your gift.',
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
        'Your gift needs a prime spot. By the window?',
        'Even the stars didn’t see this coming! Thanks!',
        'Let me set my wand down. This gift merits both hands.',
        'How’d you know I needed a break from drawing?',
        'Let’s name your gift. How about Morning Star?',
        'Was my grin that obvious? I really do like it.',
        'Thanks! I’ll mark today with a star on my calendar.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'That’s it! My wishing spell worked… Thank you!',
        'I only told a shooting star. How did you know?',
        'You found it! Can I just hug it and grin a bit?',
        'I had a speech to thank you, but I’m too happy!',
        'You granted my wish! Do you know magic too?',
        'Ten bad sketches, and you brought me the real thing!',
        'Just what I wanted! I name you my most trusted ally!',
        'I’ve waited so long to hold this. Thank you.',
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
        'I wrapped your gift. Come open it!',
        'Here’s your gift. I tied the bow three times.',
        'Got a minute? I’d love to give you this in person.',
        'Come get your gift. I took ages picking it out.',
        'Your gift’s by my bunny. See the matching ribbons?',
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
        'Thanks! Let me brush the sawdust off my hands.',
        'For me? I thought you needed a hand.',
        'You picked it out for me? My cheeks feel warm.',
        'I love it! Come take a peek, little bunny.',
        'Just a sec. I want both hands free to take it.',
        'Thanks for thinking of me! I’m fired up for work!',
        'A gift from you… What do I do with my hands?',
        'I’ll keep your gift well away from the sawdust.',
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
        'I wanted it so much. I never knew I’d be this happy!',
        'That’s it! Thanks! My palms are all sweaty.',
        'How’d you find it? Tell me the whole story.',
        'I’ll write this down. You made my dream come true.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I tied a pink ribbon on your gift. Come get it!',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You took it! I get less nervous lifting beams.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Got a gift for ya—free of charge, no strings! Come take it!',
        'Hey, been saving your return gift—come grab it, don\'t be shy!',
        'No price tag on your gift! Set aside just for you!',
        'Step right up for your gift! We’re friends, don’t be shy!',
        'Brought your gift all the way from up north—come take a look!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Where do you want stories from? I’ve been all over!',
        'I talk straight in my trade. Ask me anything!',
        'A fellow once passed copper off as silver. On me? Ha!',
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
        'Whoa, for me?! Haha, guess I don\'t owe you change on this one!',
        'Thanks a ton! Love how big-hearted and upfront you are!',
        'Whoa, what a find! No way this is going on my display shelf!',
        'Even an old trader like me admires that eye! Thanks!',
        'I’ll gladly take it! I won’t forget this favor!',
        'Thanks! Just my taste. You’ve got a sharp eye!',
        'I check goods for a living. Your kindness? Genuine!',
        'Keeping this for myself. I wouldn’t sell it at any price!',
        'Thanks a million! This gift alone made the whole trip worth it!',
        'You’ve got an eye! Let’s compare notes sometime!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa!! That\'s it, THAT\'S IT! Where\'d you even score this?!',
        'All my travels and your gift suits me best!',
        'Well look at you—out-shopping a seasoned merchant like me!',
        'Hold on, lemme check... Genuine through and through! Real deal!',
        'Not selling this for all the Coins in the world—no way!',
        'Ha! Even my biggest deals never made me this happy!',
        'All my years on the road, and you just knocked me off my feet!',
        'You remember my wishes better than a ledger! Thanks!',
        'Now THAT\'s what I like! Consider yourself Celine\'s pal for life!',
        'Thanks! I’ll laugh about this all down the road!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Saving your return gift right here—come grab it!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it safe? Zero charge, honest—enjoy it!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Out for a stroll, a chat and a feel for the market!',
        'I love walking the Manor! I get to see fine goods in the making.',
        'I check wool up close. No deals from a distance!',
        'Every ship that docks, I want first look at the rarities!',
        'Learned my lesson on ore! Goods first, price talk second.',
        'Hey, want the word on a good find? Ask away!',
        'Years on the road and I still love a walk around the Manor!',
        'Anyone tries to lowball me? Ha, good luck!',
        'If I go east next trip, I’ll see what cloth’s in fashion!',
        'Inspect goods in good light! You’ll see the quality right off.',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'First thing when rain hits on the road, secure the tarp!',
        'Trade road stories while it rains? I’ve got plenty!',
        'Swapped for this coat down south—keeps me bone-dry in any storm!',
        'In the rain I skip muddy shortcuts. Beats getting stuck!',
        'No coat? Take shelter! Every trader knows wet clothes cost time.',
        'Look twice in the rain! Wet goods can fool a sharp eye.',
        'Dodge those puddles! Soaked boots are murder on long road trips!',
        'Stopping to chat even in the rain? Now that’s a friend!',
        'Years on the road—I\'ve logged more rainy miles than sunny ones!',
        'After the rain, ask how I once turned a tarp into a roof!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Come on over! I’ve got tales from every corner!',
          'Passing through? Say hello! Hear me all right?',
          'Hey—you over there! Yeah, YOU! Come take a quick look!',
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
        'Got any {item}? I’ll be frank, I’d love a gift!',
        'However far I travel, I remember today’s wish. {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift’s all set. Come by for it today.',
        'Got a gift waiting for ya—no Coins, no haggling required!',
        'Come get your gift. Kindness needs no weighing!',
        'Remember your gift! I saved my best memory for you today.',
        'Gift’s all ready. Pick it up on your way by today.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Well, hey there! Just shined my brass scale—gleaming, huh?',
        'Am I tired from the road? Ha, ask my scale first.',
        'Say, ever hopped on a scale to weigh yourself? ...Just messing!',
        'Once my scale and I waited out a storm over three pots of tea.',
        'Take your time. Look things over before you decide.',
        'Grab a stool and rest a bit! Got tea here—bit lukewarm, though.',
        'Someone tried fake weights on me—politely showed him the road!',
        'Ten years with this scale—honestly, it\'s steadier than I am!',
        'Anything you wanna know, just ask—I\'ll always shoot straight.',
        'Hey, be honest. Did you miss me or my little scale?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Better put it on the scale first... Kidding! Thank you!',
        'Well now, that\'s a rare treat—much obliged!',
        'A free gift for a merchant? Even my brass scale looks stunned!',
        'Thanks. I wouldn’t sell this kindness at any price.',
        'What a pick! With an eye like that, you\'re a natural trader!',
        'Much obliged! Next time you stop by, the tea\'ll be piping hot!',
        'Thank you—and honestly, zero jokes this time. I mean it.',
        'Trying to put me in your debt? Alright—gladly owe you one!',
        'More kindness than my little scale could weigh. Thanks!',
        'Thanks. The memory will keep me company on long trips.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh… just what I’d hoped for. Where did you find it?',
        'Still weighing my wish and you’ve granted it! Thanks!',
        'Usually I\'m pretty smooth—today you totally left me speechless!',
        'Weigh this much joy and my little scale would give out!',
        'Thank you... give me a sec to catch my breath and soak this in!',
        'I meant to go looking myself. Saved me some shoe leather!',
        'Heh, you remembered my wish. That makes me happy.',
        'Excellent! Next time we share a drink, it’s on me!',
        'My scale’s heard my tales for ten years. You’re up next!',
        'Alright, alright, you win hands down—color me impressed!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I saved your gift. Stop by when you have time today.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Steady now. My gratitude weighs quite a bit!',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Out for a stretch, and my scale gets a little stroll too.',
        'Would a lamb take my scale for a stick to rub its horns on?',
        'How heavy\'s a mine cart load? Give me one squint—I\'ll nail it close!',
        'I wipe my scale after a sea breeze. All that salt, you know.',
        'An easy stroll through this yard beats a full day on mountain roads!',
        'Oh, there you are! Had a great story to tell you... and poof, gone!',
        'I like crops of even size. Neat and easy to judge by weight.',
        'Loaded steps sound different. Shall we listen next time?',
        'I love the sun. Even my brass scale feels warm in my hand.',
        'Slow down for these old bones… Ha, kidding! I’m hardly old!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Wrapped my brass scale in three layers of cloth—cozier than I am!',
        'Old coat\'s been patched twice, still shrugs off rain like a champ!',
        'In rain I take extra breaks. My scale and I enjoy the sound.',
        'How much does this rain weigh? Too much for my little scale!',
        'Easy on the slick path—I\'ll bounce back from a fall, my scale won\'t!',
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
          'Take care… Hey, how about a wave back?',
          'A good welcome takes time, just like polishing brass!',
          'You there! Ever heard the tale of a well-traveled scale?',
          'Hey, you look awfully familiar... Haha, kidding—pull up a stool!',
          'One wave from me and we’ve met, regulars and strangers alike.',
          'Honest price, full weight—been standing by that promise ten years!',
          'A few more waves, maybe a few more friends!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Small talk, but I mean it. I’d love {item}.',
        'I read my wishes to my scale. Heh, your turn. {item}.',
        'Even on the road, I keep thinking about {item}.',
        'I haggle on deals. For wishes, I’m direct. I’d love {item}.',
        'Guess what I\'m dying to pack home? {item}—honest truth!',
      ],
    },
  },
};
