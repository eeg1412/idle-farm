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
      returnPrompts: ['Return gift sealed. Please claim it.', 'Package awaiting pickup. Claim enabled.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Kernel online. Handoff complete.',
        'Inspection done. Work log loaded.',
        'Night shift active. Awaiting instructions.',
        'Voice input nominal. Actions ready.',
        'Logs synced. Ready for tonight\'s work.',
        'Records received. Select a task.',
        'Seed IDs verified. Guide standing by.',
        'Welcome back. Handoff logs available.',
        'Hearing calibrated. Please give an order.',
        'Terminal awake. Kernel on duty.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Gift received. Logged privately. Thanks.',
        'Recipient verified. Personal locker open.',
        'Emotional state: pleased. Thank you.',
        'Item secured. I\'ll check it after shift.',
        'Gift logged. I made room for it.',
        'Gift verified. Your name is on file.',
        'Gift received. Kernel logs one feeling.',
        'Locker status updated. Thank you.',
        'Touch scan complete. Kindness detected.',
        'Stored. Tagged as a gift.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wish matched. Top priority in my locker.',
        'That\'s the item I was awaiting. Thanks.',
        'Wish log updated. This gift gets its own entry.',
        'Exact match. Wish task complete.',
        'Wish item received. Thank you.',
        'Search ended. You found the right item.',
        'Wish filed. Status: delighted.',
        'Sample matches record. Still happy.',
        'File updated. I\'ll log the time I got it.',
        'Lights set to celebration mode. Thanks.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Return gift packed. Ready to claim.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pickup confirmed. Gift record updated.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Return gift verified. Awaiting pickup.', 'Package ready. Please confirm receipt.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Gauge online. Work terminal synced.',
        'Night rounds done. All systems normal.',
        'Handoff confirmed. Select an action.',
        'Prior shift log read. Terminal standing by.',
        'Monitor linked. Awaiting instructions.',
        'Diagnostic plate calibrated. Files loaded.',
        'Night roster updated. Gauge on duty.',
        'Self-test complete. Channel open.',
        'Visit detected. Controls ready.',
        'Night handoff complete. Awaiting requests.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Logged as a personal gift. Thank you.',
        'Received. Diagnostic result: ... happy.',
        'Package accepted. Personal file updated.',
        'Scanned. Moving gift to my tool pouch.',
        'Source verified. Thank you for arranging it.',
        'Stored in toolkit. Tagged personal gift.',
        'Unexpected input detected. It\'s a gift. Thanks.',
        'Measured. Gift stowed.',
        'Gift received. Keeping this log entry.',
        'Received. Thank you for saving it for Gauge.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wish list match. Marked for safekeeping.',
        'Wish item verified. Excellent identification.',
        'Perfect match. My forecast was happily wrong.',
        'Wish file match. Record pinned.',
        'Expected item delivered. Search ended.',
        'It\'s on my wish list. Confirmed. Thanks.',
        'Perfect match. Emotion module says thanks again.',
        'File matched. My pouch is ready for it.',
        'Item boxed. May I keep the wrapping?',
        'Wish fulfilled. Saved to long-term memory.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Return gift packed. Pickup ready.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pickup verified. Gift record filed.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, don\'t run off yet! Your gift\'s first on my list today.',
        'Your gift\'s tucked right under these forms. Come grab it!',
        'It\'s your turn to get a gift today! Come on over.',
        'Once you wrap that up, swing by for your gift, okay?',
        'I already wrapped your gift! Just waiting on you to claim it.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Just finished today\'s list, though I can squeeze one in.',
        'Whoa, slow down! You look like you\'ve got three things to ask.',
        'Take a breath and have some water. So, what\'s most urgent?',
        'Two requests clashed this morning. Took forever to untangle!',
        'Be honest—did you sneak ahead on the list again yesterday?',
        'Whoa, hands off that stack! I\'d be sorting it all morning.',
        'The wind\'s wild today! Blew two forms halfway across the yard!',
        'Hmm, changed your mind? Just say the word and I\'ll reshuffle.',
        'Look at my scribbles—I wrote so fast I can barely read them!',
        'All done? Even if not, sit a minute—it won\'t hurt a bit.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, that\'s for me? Here I thought it was another request!',
        'Hang on, let me set my pen down... Okay, hand it over!',
        'Honestly, your own list isn\'t done and you\'re thinking of me!',
        'I\'ll tuck it away and open it tonight. Don\'t you laugh!',
        'Aw, thank you! This goes right at the top of today\'s list.',
        'Wait, what was I about to tell you? Eh, forget it—thanks!',
        'Finally! Something on my desk that isn\'t a pile of work.',
        'You picked this out? Love it! Just keep it off the forms.',
        'Hey, you beat me to it! I was planning to get you something!',
        'Then I\'ll gladly take it! Don\'t just stand there—have a seat.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wait, isn\'t this what I mentioned? You actually found it!',
        'Hold on, hold on—don\'t say a word, let me take a good look!',
        'I kept it at the bottom of my list for when I had time...',
        'Oh boy, my whole schedule\'s shot—all \'cause you\'re too sweet!',
        'How on earth did you know? I only brought it up once!',
        'That\'s it, no more planning today! I\'m just admiring this!',
        'My hands are actually shaking... Hey, quit staring at me!',
        'I kept pushing this down my list, and you just handled it!',
        'Gotta put it front and center—here? Nah, safer over there.',
        'Well, now I owe you big! You\'re jumping straight to #1.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift right here—swing by once you\'re free!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'All set? Awesome, I can cross that right off my list!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Just getting some air—my eyes were crossing from all those forms.',
        'Look at the pen! Even the lambs line up nicely for water.',
        'I did a quick count—the yard\'s way livelier than yesterday!',
        'That bench by the pond looks so nice. Calling dibs once I\'m done!',
        'That mine cart runs right on schedule—better than some folks, ha!',
        'Hey, watch that patch of grass! The field crew warned us earlier.',
        'Psst, little secret—I\'ve still got two forms tucked in my pocket.',
        'Catching a little sun so this afternoon\'s schedule goes smoother.',
        'Guess what I put at the top of my list! Heehee, not telling!',
        'One lap around the yard tells me who\'s swamped and who\'s free!',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Hope these pocket forms stay dry—I triple-wrapped \'em in oilpaper!',
        'The yard\'s so quiet in the rain—makes it way easier to think.',
        'Oops, stepped right in a puddle! Quit laughing and give me a hand!',
        'Man, it\'s really coming down. Outdoor jobs will have to wait.',
        'All this pitter-patter makes it sound like folks rushing my list!',
        'Hey, where\'s your raincoat? Get under the eaves—I\'m right behind!',
        'Can\'t just sit around in the rain—I\'m planning tomorrow\'s opener!',
        'My brim won\'t stop dripping! I have to tilt my head just to write.',
        'Whoa, look how high the pond is! Fishery crew\'s in for a busy day.',
        'Find me once it clears up—we\'ll split the backlog together!',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'You know, I\'d really love {item} today—it\'s #1 on my wish list!',
        'Guess what I snuck onto the bottom of my list? {item}!',
        'If I had {item} today, I\'d breeze right through my list!',
        'Just mentioning I\'d love {item}—don\'t put it on the books, okay?',
        'Not an official request—I\'m just really hoping for {item} today.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I\'ve got your gift ready in the third drawer—come grab it!',
        'Oh, a little personal thing—your return gift\'s ready today!',
        'I\'ve been keeping your gift right here. Come check it out!',
        'I put your gift right on today\'s schedule. Drop by anytime!',
        'I haven\'t forgotten your last gift—come pick up mine!',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey there! Dropping off a request, or just stopping by?',
        'Give me just a sec to finish this line... Okay, I\'m all ears!',
        'Oh, when you said “tomorrow,” did you mean morning or all day?',
        'Ugh, the ink smudged a bit. I\'d better recopy this whole page.',
        'Checked yesterday\'s log three times—my own typo. Embarrassing!',
        'Actually, when you say “that one,” could you point to it too?',
        'Please, have a seat! I\'m not nearly this stiff off the clock.',
        'Oh, my pen\'s running dry. Do you happen to have a spare?',
        'I came in fifteen minutes early and I\'m still not caught up!',
        'That entry you wanted changed? All updated and double-checked.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wait, that\'s for me? Hang on, let me close my ledger first.',
        'Thank you! Should I log the date? Ha, sorry—force of habit.',
        'Received—ugh, I mean, thank you so much! Really!',
        'Wrapped so neatly, too! You know I love tidy work.',
        'This one\'s staying off the books—I\'m keeping it just for me.',
        'I don\'t get gifts often—hope I didn\'t look too awkward!',
        'Thank you! I won\'t even need my ledger to remember today.',
        'Thought you came to revise a request. Phew—much better!',
        'Set it on the corner... Actually, I\'d rather hold onto it.',
        'Thanks for coming all this way—I definitely owe you one!',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'The exact one I mentioned! Right style, right color—spot on!',
        'Wait... you actually remembered those little details I said?',
        'Give me a sec to double-check—oh wow, it really is the one!',
        'I jotted it on the back of my ledger, then crossed it out...',
        'I rarely get tongue-tied like this... Thank you, truly!',
        'You remembered better than I did! Now I\'m blushing a little.',
        'I had it penciled in for next month—guess I can scrap that!',
        'Huh... where\'d I put my pen? Ah, forget the pen for now!',
        'I\'m at a loss for words—just know I\'m thanking you a ton!',
        'I\'m definitely dog-earing today\'s page so I never forget it.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s all set—drop by whenever you\'re free!',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Glad it\'s in your hands now—thanks for accepting it!',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Just jotting down the weather—clear skies, light breeze, lovely!',
        'Closed my ledger before heading out—trying to give my brain a break.',
        'Ever noticed? That mine cart\'s round trips are down to the second!',
        'Look how straight those Field rows are—honestly, it\'s soothing!',
        'A little lamb trailed me for a bit. Decided not to log that one.',
        'Nice afternoon for a stroll—great time to sort today\'s plan mentally.',
        'Out for some fresh air too? Great—mind if we walk a ways together?',
        'Those Warehouse crates are stacked so neatly, I had to look twice!',
        'Looking for a nice flat rock to sit on—bonus if I can write on it!',
        'Almost panicked thinking I missed a request... Phew, I did log it!',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Buttoned my raincoat all the way to the top—can\'t let a drop in!',
        'Tucked my ledger right inside my coat—no chance it\'s getting wet.',
        'Ink bleeds in damp weather, so I switched to pencil for today.',
        'Lots of puddles out here—step where I did, the footing\'s solid.',
        'The rain started right at eight sharp. Naturally, I wrote it down.',
        'Outdoor jobs will slip a bit—I\'ll need to update each date later.',
        'This rain\'s really loud—sorry, could you repeat what you just said?',
        'Umbrellas are classy, sure, but a raincoat keeps both hands free.',
        'Puddle reflections are all warped, yet I still peek every time.',
        'Gonna finish my usual lap even in the rain—habit\'s hard to break!',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Actually, a small personal favor—I\'d love {item} today.',
        'That line on the back of my ledger? It\'s {item}... for me.',
        'Mind one off-the-books wish? I\'m hoping for {item} today.',
        'If it\'s no trouble, I\'d really love {item}—no pressure though!',
        'To be exact, it\'s {item} I\'ve had on my mind today!',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hold on a moment—I\'ve got a return gift I\'d love to hand you.',
        'Your gift\'s in the map cabinet. Sit tight, I\'ll grab it.',
        'It\'s finally my turn to treat you! Come sit a while.',
        'I still keep your last gift on my desk. Now it\'s my turn!',
        'Drop by for tea when you\'re free—and take your gift too!',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Come on in—it\'s scorching out there! Cool off in the shade.',
        'Oh dear, my keys got tangled again... Give me just a second.',
        'Our new hand\'s such a hard worker—just a little shy, is all.',
        'Someone left the atlas open to this page—saved me a hunt!',
        'Have you eaten yet? Don\'t work hungry—there\'s warm soup!',
        'One of the hands threw his back out, so I sent him to rest.',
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
        'Wrapped with such care—I almost hate to undo the ribbon!',
        'Thank you so much! I\'ll keep it right on my desk in view.',
        'Oh goodness, I\'m so thrilled I nearly dropped my keys!',
        'What a thoughtful gift—I\'m bragging to the crew later!',
        'It\'s gorgeous! You\'ve got a much better eye than I do.',
        'Thanks for thinking of me! Grab some iced tea before you go.',
        'I\'ll happily take it—next time just bring yourself, okay?',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh... isn\'t this what I mentioned? Didn\'t think you heard!',
        'Oh, excuse me—I\'m so happy I\'m completely speechless!',
        'I checked so many shops for this! Where\'d you track it down?',
        'Give me a moment—I need to sit down and admire it properly.',
        'How can I ever thank you... Oh, quit smiling at me like that!',
        'Just like I pictured—no, honestly, it\'s even lovelier!',
        'I figured I\'d go hunting for one someday when things slowed...',
        'Something this special goes right into the locked cabinet!',
        'Remembering my little wish like that—you\'re making me blush!',
        'Today really is... the loveliest day. Thank you, truly.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s all ready—drop by whenever you have time!',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'All yours! Hold onto it carefully on your way back.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Just checking in on the crew—everyone\'s in great spirits today!',
        'A few blooms opened up! I\'ll snip two stems for my desk later.',
        'These keys jingle with every step—everyone hears me coming!',
        'It\'s blazing out in the Field, so I just sent over some iced tea.',
        'There\'s a cool breeze by the pond—go rest there if you\'re tired!',
        'Looking at my atlas, this yard still has that day-one charm.',
        'Hearing everyone laughing around the Manor puts my heart at ease.',
        'Slow down a bit! Our Manor\'s small, but every corner\'s lovely.',
        'The Warehouse door\'s getting stiff—gotta remember to oil the hinges.',
        'With weather this lovely, should we have dinner out in the yard?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'It\'s raining! You know I\'ve always had a soft spot for misty days.',
        'I\'ve had this coat for years—cuffs leak a tiny bit, no big deal.',
        'The crew ducked under the sheds, so the yard\'s nice and peaceful.',
        'Hear that rain pattering on the Warehouse roof? Better than music.',
        'These flagstones are slick! Hold onto me—oh, I mean, let me help!',
        'No watering the Field today—the crew finally gets half a day off!',
        'Kitchen just made a big pot of ginger soup for anyone caught out!',
        'Rain deepens all the colors—the Manor looks like a fresh ink sketch.',
        'The buckets under the eaves are full—perfect for tomorrow\'s chores!',
        'Don\'t just stand in the rain! Come over here, the eaves are wider.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Sweeping these leaves for the Field compost—nothing goes to waste!',
          'A tidy yard just makes everyone\'s day feel a little brighter.',
          'Look—this side\'s swept, that side isn\'t. Night and day, right?',
          'Brand-new broom—handles like a dream and sounds so nice!',
          'Mind stepping back a bit? Don\'t want dust getting on your shoes!',
          'A good daily sweep shows this yard\'s truly loved and looked after.',
          'Every time I sweep this flagstone, I think of my first days here.',
          'The crew keeps offering to sweep, but honestly, I enjoy doing it.',
          'A spotless front step makes the Manor look welcoming for guests!',
          'Let me finish this spot, then come inside for some warm tea!',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Feels a little silly to admit... I\'d really love {item} today.',
        'If you\'ve got a spare minute, could you track down {item}?',
        'There\'s an empty spot on my desk just begging for {item}!',
        'I usually stock up for everyone else—today my wish is {item}!',
        'A cozy rainy day indoors with {item}? That\'d be pure bliss.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, I spent three days picking this gift—don\'t just dash off!',
        'Forget the maps for a sec—check out the gift I got you!',
        'Come on over! Bet you can\'t guess what I picked out for you!',
        'Can\'t keep taking gifts without returning the favor—here!',
        'Your gift\'s ready—and I\'m staying to watch you open it!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, there you are! Help me figure out this new road layout!',
        'Guess how wide the north slope is! Go on—bet you can\'t!',
        'What\'s the plan for that empty lot? Tell me so I can pitch in!',
        'Talked to the neighbors all day yesterday—got great news!',
        'Whoa, the wind curled my blueprint again—hold a corner for me!',
        'What big projects are you up to? Haven\'t seen you in days!',
        'Hey, just had a killer idea—hear me out before you say no!',
        'My legs are toast and I still haven\'t surveyed the west slope!',
        'Whoa, looking sharp today! Where\'d you pick up that outfit?',
        'Hey, quit just nodding! Seriously, what do you think of it?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, for me? I\'m definitely opening it right here!',
        'You play it cool, huh, but you really do think of me! Ha!',
        'Thanks! Everyone I run into today\'s hearing about this!',
        'Awesome pick! Way better than what that shop downtown had!',
        'Ha, I was about to show you a map, and you beat me to it!',
        'Oh yeah, killer taste! Knew you and I clicked right away!',
        'Brought it just for me? Alright, I\'ll take it loud and proud!',
        'Ooh, nice! I was just missing—yep, yep, exactly one of these!',
        'Thanks a ton! Next time, drinks are totally on me, okay?',
        'Hang on, let me clear a spot—maps are taking over my desk!',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa, how\'d you read my mind? I only mentioned it once!',
        'That\'s the one! Wanted it forever—you\'re fast!',
        'Wait, wait, let me get a close look... Oh yeah, spot on!',
        'Well, so much for the smooth thank-you speech I practiced!',
        'Man, I owe you huge now—put it on my tab, no holding back!',
        'I was gonna hunt one down next month—you beat me by a mile!',
        'You were actually listening? Thought I was talking to air!',
        'Hold still—gotta burn this moment into memory... Okay, thanks!',
        'I\'m showing this off to everyone today, don\'t stop me!',
        'Alright, you win! Name a plot and I\'ll map it out for you!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s all picked out—come admire my great taste!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Well, well? My taste didn\'t let you down, did it?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hey, out for a stroll too? Perfect—just had another great idea!',
        'Look how cleanly the Field, pen, and pond line up—yep, my plan!',
        'Seriously, what about a shade pergola on that lot by the Mine?',
        'Ha, I pitched a layout idea to a lamb—flicked its tail and left!',
        'Weird—paced out the yard again and came up three steps off!',
        'Look at those clouds over the sea! Shaped just like a huge map!',
        'Hey, hey, don\'t bolt yet—I\'m just getting to the good part!',
        'Thinking of widening that alley behind the Warehouse—feels cramped.',
        'Someone\'s in a great mood today—look at that bounce in your step!',
        'Come take a look—be honest, is this sketch a tiny bit crooked?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain or shine, I gotta check the drains with my own two eyes!',
        'Haha, bought this coat a size too big—it\'s puffing up like a sail!',
        'Whoa, almost nailed that puddle! Ha, all good—blueprints are dry!',
        'Can\'t survey, can\'t unfold a map in this rain—driving me nuts!',
        'See how that path\'s flooding? Gotta haul some gravel to raise it.',
        'Rain\'s pouring—can you hear me over this? You can? Awesome!',
        'Honestly, rainy days are perfect for tea and talking Manor plans!',
        'Pond\'s almost up to the rim—better jot that down in my notebook!',
        'Ugh, my hood keeps slipping down—mind giving it a quick tug?',
        'Once this rain clears, the yard\'ll sparkle like a brand-new map!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Hey, there\'s an art to sweeping—go with the wind, half the work!',
          'Sweeping doubles as inspecting—see that loose stone? Needs fixing!',
          'Ha! Sweeping just sparked a great idea—wanna hear it?',
          'Whoa, watch it—just swept there! Eh, too late now, haha!',
          'Where\'d this leaf even blow in from? Gotta track down that draft!',
          'Sweep it clean and the ground lines pop—makes surveying a breeze!',
          'Ooh, grabbing a broom too? Come on, let\'s see who\'s faster!',
          'Seriously, sweeping this whole yard is harder than drafting a map!',
          'Look how the leaves pile in this corner—wind funnels right in!',
          'Lemme finish this patch, then I\'ll show you the big map I drew!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Honestly, I can\'t get {item} off my mind today!',
        'Hey, bet you can\'t guess what I want today—it\'s {item}!',
        'Deal: bring me {item}, and I\'ll map out your best plot!',
        'After surveying all day, {item} would really hit the spot!',
        'Quit smiling and nodding—I\'m serious, I\'d love {item} today!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Wait, wait, don\'t go! I still gotta give you your gift!',
        'Come quick! I hid your gift right behind the haystack!',
        'The lamb\'s guarding your gift for me—come grab it!',
        'My turn to spoil you! No saying no—take it!',
        'Gift\'s all wrapped, but my hands are full of lamb—help!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here! Look, look—the lamb stood up all by itself!',
        'Shh—this little cutie just dozed off, so let\'s whisper!',
        'Up since four! They were baa-ing so loud for breakfast!',
        'Heehee, you\'ve got straw on you—just came from the Field?',
        'Go on, pet it! Nice and gentle—yep, right down its back!',
        'Two new babies arrived today! Wanna help me name \'em?',
        'Aw, my clean apron! Just put it on and a lamb nibbled it!',
        'Be honest—lambs or calves? And you can\'t just say both!',
        'Hear that happy little baa? That\'s how it says hi to you!',
        'A cheeky chick escaped yesterday—ran me all over the yard!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, really for me?! Can I open it right now? Please?',
        'Thank you! Look, little lamb—somebody brought me a present!',
        'Heehee, I\'m so happy—bet I\'m grinning ear to ear!',
        'Lemme set the lamb down... Nope, won\'t budge! Tuck it here!',
        'Ooh, it\'s SO pretty! Where\'d you find something this cool?',
        'I was kinda dragging today, and bam—instant energy boost!',
        'Thanks a million! Once this lamb plumps up, you see it first!',
        'Aw, now I feel bad—I haven\'t got anything ready for you yet!',
        'Going right by my bed! Wait—no, right by the pen is better!',
        'Yay, thank you!! Today just turned into the best day ever!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaaah!! No way, it\'s really the one I wanted, right?!',
        'Whoa, how\'d you find it?! I looked everywhere forever!',
        'I\'m gonna cry... No, can\'t cry in front of the lamb!',
        'I only mentioned it once and you remembered?! You\'re the best!',
        'Hold on, gotta do a happy bounce... Okay! Thank you SO much!',
        'Look, little lamb! My wish actually came true! Yay!',
        'Can I hug you? Too shy? Okay, I\'ll squeeze the lamb instead!',
        'Oh my gosh, I\'m way too hyped to sleep tonight!',
        'Thought I\'d have to save forever for this—thank you so much!',
        'Hands down my favorite gift all year—nothing comes close!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your return gift right here—come grab it!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Do you love it? Come on, tell me you love it!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Out for a walk! The lamb tagged along, then flopped right over!',
        'Look, look! Doesn\'t that puffy cloud look like a chubby lamb?',
        'I gave every lamb a cute name! Wanna hear? Might take a while!',
        'The pond fish keep staring up at me—wonder if they\'re hungry?',
        'Look at that tender grass by the Field—my lambs would drool!',
        'A lamb just licked right across my palm—tickled so much, haha!',
        'Smell that sweet grass on the breeze? Today\'s just gorgeous!',
        'Hunting for a four-leaf clover to tuck behind a lamb\'s ear!',
        'That mine cart clanks so loud—makes my lambs jump every time!',
        'Heading back to check the sheep pen next—come with me, okay?',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'It\'s raining! All the lambs cuddled up in the shed—so fluffy!',
        'My coat\'s bright yellow—bet the lambs think I\'m a giant flower!',
        'Oops, splashed a puddle! Heehee, that was fun—let\'s jump another!',
        'Thunder freaks my lambs out, so I gotta hurry back to keep \'em cozy!',
        'Listen to the rain tap-tap-tapping on my hood—so crisp and fun!',
        'Hey, where\'s your coat?! Scoot over—my giant hood fits us both!',
        'Wet wool gets super heavy, so no running wild for the lambs today!',
        'Rainy air smells totally different from sunny grass—smell it?',
        'Think the lambs in the shed secretly wanna splash in puddles too?',
        'Think we\'ll get a rainbow after this? I\'m carrying a lamb to see!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Chow time! Line up, no shoving! ...Ugh, nobody ever listens!',
          'Slow down, slow down! Tons in the trough—nobody\'s stealing it!',
          'Look at that little piggy—feed all over its nose! Haha, so silly!',
          'That tiny one gets crowded out, so I\'m sneaking it an extra scoop!',
          'Gotta spread it out even, or the chubby ones hog everything!',
          'Wanna toss a handful? Open your palm wide and flick—just like that!',
          'That crunchy munching sound is so soothing—I could listen all day!',
          'Hear that sweet little baa? That means thanks—I speak fluent lamb!',
          'Eat up, sweeties! Gotta grow nice and plump and strong, right?',
          'Hey, quit licking my palm—that tickles! There\'s no feed left!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I\'ve been wanting {item} SO bad all morning!',
        'The lamb says it wants {item}! ...Heehee, okay, it\'s me!',
        'If I got {item} today, I\'d spin in three happy circles!',
        'Listen, listen—{item}! That\'s all I\'ve got on my mind today!',
        'Heehee, little secret—I\'m really hoping for {item} today!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hung your gift on the barn beam—grab it next time you pass!',
        'Set a gift aside for ya. No rush—anytime works for me.',
        'Hey, still haven\'t picked up your gift, right? Safe with me!',
        'Still using your last gift! My turn now—swing on by.',
        'Your gift\'s all set—just holler when you walk by the barn!',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey there! Pull up a spot anywhere—that hay\'s nice and soft.',
        'Old Yellow cleared two whole troughs today! Ha, some appetite.',
        'Mind holding this gate a sec? The hinge worked loose again.',
        'Hot one today—critters are napping in the shade. Tempting!',
        'Eaten yet? Just roasted some potatoes—want a hot one?',
        'Braided this rein myself—nice and supple, huh? Go on, feel it.',
        'Just brushed its back—happy little grunts! Easy to please.',
        'Easy now, no hurry—take your time, I\'m all ears.',
        'Checked the barn three times in the rain—not a single leak.',
        'See that one in the corner? Loves hugging the edge—stubborn!',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ha, brought me something all this way? You didn\'t have to!',
        'Hold on, let me wipe my hands—smell like hay from feeding!',
        'Whoa, that\'s real quality! Thanks a bunch—mighty kind of ya.',
        'Heh, I\'m no good with fancy words, just glad as can be!',
        'Look there—even the old cow wandered over for a peek! Ha!',
        'I\'ll hang it by the barn door so I see it every day. Nice!',
        'Aw shucks, I\'m just a barn hand—you spoil me too much!',
        'Alright, I\'ll take it! Next visit, hot potatoes are on me.',
        'Good and practical—right up my alley! Love it.',
        'Thanks a ton! Don\'t just stand there—grab a stool and rest!',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Oh man, now THIS hits the spot!',
        'Well shoot—how\'d you guess I\'ve been hankering for this?',
        'I just mumbled about it in passing, and you actually listened!',
        'Ha, look at me grinning like a fool—sure am lucky today!',
        'Was gonna try my luck at market after harvest—you beat me!',
        'Critters are getting extra feed tonight—we\'re celebrating!',
        'You\'re one heck of a friend, you know that?',
        'Gotta go show Old Yellow—bet it\'ll brighten right up too!',
        'Never was one for big speeches, but man... I\'m over the moon!',
        'You went and took care of an old wish of mine—thanks a heap!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s safe right here—grab it whenever you pass!',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a good grip on it? Take it easy heading back!',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Soaking up a little sun—does these old bones a world of good!',
        'Strolling at the herd\'s pace—takes a while, sure, no rush! Ha.',
        'Look at those sheep—eat up, flop down. They\'ve got life figured!',
        'Shade by the pond\'s nice and cool—my favorite spot to braid reins.',
        'Take it slow—critters are calm today, everything\'s smooth sailing.',
        'Picked up a nice smooth stone—just right for Old Yellow\'s hooves!',
        'That wild grass by the Field\'s thick—two bundles\'ll last for days!',
        'Take a deep breath—sun-dried hay on the breeze. Can\'t beat that!',
        'That mine cart rattled \'em at first, now the herd barely blinks!',
        'Feet tired? That haystack\'s real soft—come lean back and rest!',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain\'s rolling in—herd\'s snug in the barn, so I\'m out for a look.',
        'Coat\'s a bit snug in the shoulders, got me through last year fine!',
        'Steady rain like this is great—soaks in and helps the grass grow!',
        'Just patched the barn roof tiles—let it pour, not a drop gets in!',
        'Hey, out strolling in the rain too? Ha, great minds think alike!',
        'Easy on this mud—slick as grease, wouldn\'t want ya taking a spill!',
        'Rain pattering like this makes me sleepy—might nap on the hay!',
        'Herd eats less on rainy days, so I get to take it easy for once!',
        'Back at the barn, I\'ll roast a hot potato to warm your hands up!',
        'Watching raindrops ripple in puddles—sure settles your mind, huh?',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Come and get it! Slow down now, plenty of feed to go around!',
          'Tossing a big scoop wide for that stubborn one hugging the edge!',
          'Hear \'em crunching away? Nothing beats seeing a happy, fed herd!',
          'Mixed a pinch of coarse salt in today—no wonder they\'re digging in!',
          'Look at that round belly still muscling in—greedy little rascal!',
          'Wanna toss a scoop? Easy does it—loose wrist and a gentle flick!',
          'Watching \'em enjoy dinner\'s got my own stomach growling, haha!',
          'Easy, no shoving! Plenty to go around—everyone gets their share!',
          'Once they\'re full, some afternoon sun\'ll help \'em grow real well!',
          'Always check the wind before tossing feed—keeps chaff out your eyes!',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Was just thinking—{item} would sure hit the spot today!',
        'No rush at all—if you happen across {item}, think of me!',
        'Hehe, just thinking about {item} puts a grin on my face!',
        'Herd\'s fed and happy—now I\'m hoping for {item}, ha!',
        'Got a little wish to share: {item}! Feels good saying it.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I left a return gift for you in the shed by the Field.',
        'Your gift\'s ready—come see the new sprouts when you grab it?',
        'My turn to give you something—let\'s open it together, okay?',
        'I\'ve been keeping your gift safe here—drop by anytime.',
        'Took me a long time to pick this out—come see what it is!',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, hi! Watch your step—this row just started sprouting.',
        'Look at this tiny leaf—curled up yesterday, open wide today!',
        'Morning dew\'s still thick out there—you\'ll soak your shoes.',
        'Row three looks a bit short... maybe the soil\'s too dry?',
        'These tips are yellowing a bit... Oh, go on, I\'ll check later.',
        'Such gentle sun today—every little sprout\'s standing tall!',
        'Crouch down close with me—you can spot the tiny new roots!',
        'Bugs must\'ve visited last night—see these tiny nibbles?',
        'Just counted—forty-two sprouted so far, three still pushing!',
        'Hear how the wheat whispers in waves whenever the wind blows?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, for me? Hang on a second—my hands are still muddy!',
        'Thank you... You know, it\'s been ages since I got a gift.',
        'I\'ll open it once I wash up—wouldn\'t want to smudge it!',
        'Mm, it\'s so pretty—almost the exact shade of our new blooms!',
        'Thank you! Happy sprouts and a gift—two lovely things today.',
        'It\'s so me—did you spend a long time picking it out?',
        'I\'ll keep it right on my windowsill to greet me each morning.',
        'Oh... I\'m so happy I lost my words. Thank you so much!',
        'Thought today\'d just be quiet sprout-watching—what a surprise!',
        'So warm of you to stop by and see me when you\'re busy.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '...It really is the one. I\'d know it anywhere. Oh, how lovely.',
        'And I only mentioned it once out along the field edge...',
        'Hold on, let me look real close... Oh, it really IS it!',
        'I\'ve wanted this so long I barely let myself think about it.',
        'I don\'t even know how to thank you... my eyes are tearing up.',
        'You really remembered... you held onto what I said.',
        'I\'ll check on it every single day, just like my tiny sprouts.',
        'Thank you so much—this has to be my happiest day all season!',
        'I was planning to go look for one myself after harvest...',
        'Holding something I love this much—my heart\'s racing a little!',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I tucked your return gift safely in the shed—come grab it!',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it safe? Take your time looking it over back home!',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'I always pause by the Field—just one more look at the sprouts.',
        'Listen close—wind whispers through wheat, rustles in leaves. Lovely.',
        'Noticed by the sheep pen—the soil over there\'s a shade richer.',
        'A little red ladybug landed on my sleeve—too sweet to shoo off.',
        'Nice thin clouds today—soft enough sun not to scorch tender leaves.',
        'The moss along the pond stones is so fuzzy—I crouched there ages!',
        'Mind walking just a little slower? Then I can keep right with you.',
        'Some leaves on that big tree look pale underneath—I\'ll check later.',
        'Just strolling and wondering what to plant in that plot next season.',
        'Do you love quiet little walks around the yard too? So peaceful.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain at last... the sprouts can drink their fill all on their own!',
        'This hood\'s a bit big on me—keeps sliding down so I can\'t see!',
        'Listen—rain sounds totally different tapping leaves vs. soft soil.',
        'If this keeps up, the low rows might puddle—better go check on \'em.',
        'After a good soaking rain, tons of new shoots pop up—can\'t wait!',
        'Oops... shoes got muddy and soaked. Oh well, the Field\'s soaked too!',
        'Rain brings all the earthworms up for air—watch where you step!',
        'Gentle rain\'s best—softens the soil so roots can reach deep.',
        'Stood under the eaves watching the rain wash every leaf bright green.',
        'In the rain, the Field smells softly of freshly turned earth. Lovely.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Pour gently right at the roots—try not to drench the tender leaves.',
          'Tip the can nice and slow so the soil can soak it up comfortably.',
          'These little guys must be extra thirsty—their soil dries first!',
          'Oh, look—barely a minute later and the drooping leaves perked up!',
          'Once I finish watering this row gently, my can\'ll be just empty.',
          'Early morning\'s best for watering—before the sun gets too harsh.',
          'If you crouch real close, you can hear the water sinking into earth.',
          'This little one drooped yesterday, so I\'m giving it an extra sip.',
          'Wanna try? Keep the spout low and gentle so we don\'t flatten sprouts.',
          'See how the soil\'s turning dark and rich? That means just enough!',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '...You know, I\'ve been wishing for {item} today.',
        'Sat by the Field thinking... I really would love {item}.',
        'I\'d set {item} right by my window overlooking the sprouts!',
        'Don\'t laugh, okay? I\'ve quietly wanted {item} for days.',
        'Sprouts are hoping for rain—and me? I\'m hoping for {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Got your gift—not fancy, just plain useful. Come grab it!',
        'Set a gift aside for ya—come grab it before it goes to waste!',
        'Left your gift right by the seed basket—grab it when you pass.',
        'Can\'t just take without giving back—here, go on and take it!',
        'Packed your return gift nice and neat—drop by when you can.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey—watch where you\'re stepping! Just sowed fresh seeds there.',
        'Hoe handle\'s loose again—wrap it tight in twine, good as new!',
        'Dropped seeds in the ditch—spent ages picking every one up!',
        'New basket? Waste of coins! Patch it—lasts three more years!',
        'Hey, your cuff\'s fraying! Stitch it now before it rips wider.',
        'Saved these seeds myself—way heartier than store-bought!',
        'Well, grab a seat! Got business, speak up—or just sit a spell.',
        'Hey, don\'t toss that rag! Wash it—still cleans a hoe fine!',
        'Sky\'s looking like rain—better haul these seed sacks indoors!',
        'Don\'t chuck that stale bun! Give it here—chickens\'ll eat it!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Why waste good coin... Oh, alright, I\'ll take it.',
        'Well shoot, didn\'t need to go to the trouble—thanks a lot!',
        'Feels real solid—treat it right and it\'ll last for years!',
        'I\'ll put it straight to work—no gathering dust on my watch!',
        'Don\'t tear that wrapping paper—great for folding seed packets!',
        'Splurging coins again, huh? Fine, I\'ll take it—just this once!',
        'Now that\'s good, honest gear—right up my alley! Much obliged.',
        'Thanks, thanks! Ain\'t good at fancy talk, but I appreciate it.',
        'Hmph, good eye—sturdier than what I\'d pick at market myself.',
        'I\'ll tuck it in the seed basket—nice and dry, safe as can be.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I eyed this at market plenty—just too stubborn to spend on it!',
        'Well shoot, how\'d you catch that? I barely muttered it once!',
        'Hmph... alright, it\'s real nice! Thanks—I won\'t forget this.',
        'Was gonna pinch pennies till next year—and you just bought it!',
        'Must\'ve cost a pretty penny... Nah, don\'t tell me, I\'ll wince!',
        'Your memory beats mine by a mile—I half-forgot saying it!',
        'Gotta wrap this in thick cloth—no dings or scratches allowed!',
        'Heh... not gonna lie, getting this really made my whole day!',
        'Finally off my mind for good—thanks a whole bunch!',
        'Something this fine, I\'ll take care of it the rest of my life!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Keeping your return gift safe right here—come grab it soon!',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tuck it away tight—don\'t go dropping it on the road!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Taking a quick lap—keeping an eye out for any stray seeds!',
        'Nice whole brick! Keeps my seed basket off the damp ground!',
        'Don\'t waste that sheep manure—sun-dry it, best fertilizer around!',
        'All those pond weeds? Scoop \'em for compost—saves good coin!',
        'Good sun and breeze today—dries the Field fast, less fuss for me.',
        'Who ditched this rope? Still tough—I\'ll tie up the fence with it!',
        'Don\'t sweep spilled mine gravel away—fills potholes right up!',
        'Might as well walk around and see where I can squeeze one more row!',
        'Hey, your shoelace is dragging! Tie it tight before you trip!',
        'Sun\'s strong today—gotta lay my saved seeds out on mats to dry!',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Good rain! Nature\'s watering the Field—saves my aching back!',
        'Stitched this coat from old burlap—ain\'t pretty, sheds rain great!',
        'Hauled the seed sacks in before the first rumble—dry as a bone!',
        'Lined buckets under the eaves—free rainwater for tomorrow, smart!',
        'Too muddy for fieldwork—perfect time to fix every loose hoe handle!',
        'Now that\'s a real soaking—those sprouts are set for days!',
        'Dodge the mud puddles! Washing boots later wastes good water!',
        'Coming down harder—better grab my shovel and clear the ditch!',
        'Out in the rain with no coat? Here, throw my oilcloth over your head!',
        'Rain softens the dirt right up—half the sweat tilling tomorrow!',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Aim straight for the roots—not a single drop goes to waste!',
          'Well water\'s free, sure, still precious—gotta stretch every drop!',
          'Soil\'s dark enough—this row\'s had its fill. On to the next!',
          'Too much rots the roots, too little\'s wasted sweat—all about balance!',
          'Plugged a pinhole in this old can with beeswax—works like a charm!',
          'Step back a bit—don\'t soak your socks standing right by the spout!',
          'Smart money waters at dusk—sun doesn\'t steal half of it away!',
          'Look how sturdy these sprouts are—every early morning paid off!',
          'Aw, spilled a splash on the path! Good water gone—what a shame.',
          'Finish up this patch quick, then we can sit on the edge and rest!',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Truth be told, {item}\'s the one thing I want today.',
        'Could really use {item}—too stingy to buy it myself!',
        'If you\'re passing by anyway, mind grabbing {item} for me?',
        'Eyed {item} a bunch of times—still can\'t stop wanting it!',
        'Seed basket\'s mended—only thing left on my mind is {item}!',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '...I set a return gift aside for you. Come get it.',
        'Mm, I\'ve got something for you. Come on over.',
        'Left your gift right under the lamp. Go ahead and take it.',
        '...I got a little gift for you. Hope you\'ll take it.',
        'I\'ve been waiting here—still haven\'t given you your gift.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '...Oh, hey. You\'re here.',
        'All the tunnel lamps are burning nice and bright. No worries.',
        'Just checked the tunnels—everything\'s solid down there.',
        '...You stopped by again today. That\'s nice.',
        'You can hear water trickling behind the rock today—so soft.',
        'Your helmet strap\'s a little loose—make sure to tighten it.',
        '...If you stay real quiet, even the stone seems to hum.',
        'Sit and rest a bit if you\'re tired—no rush.',
        '...Just swapped the lantern wick. Much brighter now.',
        'You\'ve got a smudge of dust on your cheek... let me get it.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '...Wait, that\'s for me? Thank you.',
        '...Mm, thank you. I really like it.',
        'I\'ll take good care of it. Thank you.',
        '...That\'s so sweet of you to think of me.',
        'I\'ll put it by my lamp so I see it whenever I look up.',
        '...Such a pretty color. I really like it.',
        'Thank you... I mean it, this really makes me happy.',
        '...I\'ll keep it somewhere safe, I promise.',
        'Mm, feels nice and warm to hold. I love it.',
        'Thank you... Next time, let me show you the glowing crystals.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '...Oh! It really is the one.',
        'That\'s it... that\'s the exact one I\'ve been thinking of.',
        '...You actually remembered. Thank you.',
        'I\'ve been wanting this for so long... I\'m really happy.',
        '...Let me just hold it and look a while. It\'s so lovely.',
        '...Thank you. Really, thank you so much.',
        'I\'ll hold it under my lamp later for a really good look.',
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
        '...Sure is bright out here. Feels nice and warm in the sun.',
        'The breeze is so warm—way gentler than down in the tunnels.',
        '...Mine cart\'s rolling nice and steady again. That\'s good.',
        'The waves hum in the distance—kinda like the echoes underground.',
        'A little lamb tilted its head and stared at me just now. So sweet.',
        '...Feels good taking a slow walk outside once in a while.',
        'Sunlight\'s so bright after the Mine—still has me squinting a bit.',
        'Look at the clouds drifting across the pond—so peaceful.',
        'Out for a walk too? ...Mind if we stroll together a little?',
        '...This grass feels so soft underfoot—nothing like tunnel stone.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '...It started raining. The air feels nice and cool.',
        'Rain keeps dripping right off the brim of my hood.',
        'Since it\'s raining, I should check the Mine mouth for runoff.',
        '...If you just listen quietly, the rain sounds really nice.',
        'These flagstones get slick in the rain—take it slow, okay?',
        'Already put the cover on my lantern, so no rain\'s getting in.',
        '...Watching the rainwater trickle down the slope feels calming.',
        'Oh, you came out without a coat... Hurry and get under cover.',
        'Pouring out here, though it\'s still nice and dry down in the Mine.',
        '...Oops, stepped right in a puddle. Sure is chilly.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '...Actually, I\'ve been wishing for {item} today.',
        'You know, I\'ve kinda been wanting {item} lately.',
        '...Having {item} today would feel really nice.',
        'There\'s a little spot by my lamp I\'d love to put {item}.',
        '...Um, if you\'re free, could you bring me {item}?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift\'s on the second shelf—grab it on your way down.',
        'Got a return gift for you—catch me when you\'re back topside.',
        'Your return gift\'s all set—swing by before your shift ends.',
        'Fair\'s fair—got you a gift too. Come grab it in person!',
        'Your gift\'s on the lamp room desk—unlocked, go right ahead.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Heading down? Buckle that helmet snug first—no shortcuts.',
        'Tunnel three was seeping, so I sealed it—steer clear for now.',
        'Just topped off every lamp—plenty of oil for the whole day.',
        'You racked the tools right where they belong last time. Nice.',
        'Section seven\'s rail joint was loose—wrenched it down solid.',
        'Draft\'s biting at the mouth—let\'s step inside to talk.',
        'Two extra carts of good ore over yesterday—steady progress.',
        'Just finished my tunnel rounds—pull up a stool and take five.',
        'Sleeping okay? You look beat—don\'t push yourself too hard.',
        'Spotted a crack in that lantern glass—I\'ll swap it out today.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Thanks—hang on, let me hook this lantern up first.',
        'Appreciate it—solid craftsmanship on this. Good pick.',
        'Thanks—I\'ll keep it safe in the lamp room, away from the rock.',
        'Didn\'t expect you\'d bring me something... thank you.',
        'This\'ll really come in handy—thoughtful of you, thanks.',
        'No need to spend on me next time—though honestly, I like it.',
        'Thanks! I\'ll stow it safe and look it over right after shift.',
        'Fits my style right down the line—you\'ve got a sharp eye.',
        'Much obliged. Next deep tunnel run, I\'ll walk you through.',
        'Thanks—working down here all day, nice being thought of.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hey, isn\'t this the one I brought up? You actually remembered.',
        'Looked two whole months and came up empty—thanks a ton!',
        'Hold on, give me a second... Yeah, I\'m genuinely thrilled.',
        'Not much of a smiler on the job, but today\'s an exception.',
        'Dead ringer for what I had in mind—and built right, too!',
        'You hunted this down just for me? I owe you a proper thanks.',
        '...Only said it in passing—didn\'t figure it\'d stick. Thanks.',
        'First thing off shift, I\'m taking this out for a good look.',
        'Let me check it under the lantern... Yep, not a flaw on it!',
        'Honestly? Getting this has me grinning from the inside out.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s in the lamp room—grab it before you go!',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Alright, all yours—keep a steady grip on it.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Came topside for air—sunlight still throws my eyes off a bit.',
        'Loaded cart just rolled in—timed every run today, right on the dot.',
        'Watch your footing—plenty of hidden dips out here too, you know.',
        'That sea breeze hits the spot—way fresher than tunnel drafts!',
        'Noticed a loose rail by the sheep pen—gonna tell the barn crew.',
        'Don\'t know much about topside chores, sure enjoy watching folks work.',
        'Warehouse light\'s on—bet someone\'s in there counting stock.',
        'Still haul my lantern in broad daylight—feels off without it.',
        'Out for a walk too? Good—just steer clear of the Mine entrance.',
        'Field dirt gives right under your boots—way softer than tunnel rock.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain\'s up—gotta check the Mine mouth drains myself, no risking it.',
        'Heavy mine-issue raincoat—could pour buckets and stay bone dry.',
        'Wet rails get slick—just told the crew to run the carts slow.',
        'Keep back from the Mine mouth today—rain loosens up the gravel.',
        'Slipped the rain guard over my lantern—wind and rain can\'t touch it.',
        'Rain sounds muffled underground, nice and crisp out in the open.',
        'Skip even shallow puddles—never know if there\'s a hole underneath.',
        'I\'ll keep watch near the Mine mouth till this storm blows over.',
        'Pull your hood brim low—keeps rain from blowing down your neck.',
        'Weather like this calls for a buddy underground—I\'m tagging along.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Could use {item} today—no rush though, whenever you\'re free.',
        'Just mentioning it—I\'ve been looking around for {item} lately.',
        'Having {item} waiting after shift would cap off the day nicely.',
        'Been hunting for {item} a while—still on my mind today.',
        'That spot by my lamp room lantern\'s just missing {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, come grab your gift! Bet it beats your last one!',
        'Your gift\'s picked out—come grab it, you\'re gonna love it!',
        'My turn to strike first—let\'s see you top this next time!',
        'Hey, hold it right there! You haven\'t claimed my gift yet!',
        'Left your gift by the net pen—hurry before a gull steals it!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Pulled six nets already—bet you can\'t guess yesterday\'s!',
        'Hey, dare you—bet I can name this fish faster than you!',
        'Step aside, I got this! That heavy net\'s way too much for you!',
        'Ha! Old guy out east beat me yesterday—crushed him today!',
        'Big waves today—stand firm or I\'ll laugh if you tumble in!',
        'Check out these rope burns on my hands—badges of honor, ha!',
        'Awesome timing—lend a hand and help me haul this anchor line!',
        'Today\'s catch is fatter than ever—just wait till you see \'em!',
        'Swam two full laps out at sea this morning—think you could?',
        'Who tied the boat crooked? ...Haha, oops, guess that was me!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Just for me? Awesome! No holding back—I\'ll take it!',
        'Ha! Didn\'t know you had such killer taste—totally my style!',
        'Thanks! You win round one, just wait till I top it next time!',
        'Ooh, nice! I\'m totally showing this off to the dock crew!',
        'Whoa, hitting me with a surprise gift? Got me tongue-tied!',
        'Mine now, thanks! Watch out—next round I\'m topping this!',
        'Alright, alright—you\'ve got killer taste, I\'ll give you that!',
        'Thanks a ton! My hands are soaked—tuck it in my pocket for me?',
        'Careful, you\'re gonna make me blush... Heh, gotcha! Haha!',
        'Oh yeah, now THIS rocks! Love it—seriously!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa, that\'s it, THAT\'S IT! Where on earth did you find it?!',
        'Hahaha! Alright, I lose fair and square—you beat me to it!',
        'Don\'t stop me—gotta holler at the ocean! WOOHOO, THIS ROCKS!',
        'Hunted all season with zero luck—how are you this good?!',
        'Okay, okay, I tap out—you\'re officially the gift champ!',
        'Hey, I\'m NOT tearing up—it\'s just the salty sea wind, okay?!',
        'Wait, you remembered?! From when I yelled about wanting it?',
        'Awesome! Dock dinner\'s on me tonight—nobody touch the tab!',
        'Hanging this right on my bow so the whole dock can see it!',
        'Thank you so much! ...Heh, you actually left me speechless!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Got your return gift right here—hurry up and claim it!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a grip on it? If you love it, shout it loud! Haha!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Even walks are a race! First one around the yard wins—let\'s go!',
        'Check out that ocean! Those whitecaps crashing—gets me pumped!',
        'A gutsy gull tried snatching my bun—one glare sent it flying, ha!',
        'See the biggest fish in the pond? I named that whopper Boss!',
        'Ha! Just raced the lambs by the pen—four legs and I still won!',
        'Sun feels awesome today—soon as I\'m done, I\'m diving right in!',
        'Hey, why the snail\'s pace? Slacking off or deep in thought?',
        'Look how slow that mine cart crawls—I could beat it hauling fish!',
        'Loudest voice in the whole Manor—anybody wanna challenge me?!',
        'Breeze is rolling straight off the sea—man, I love that salt air!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Raincoats are for wimps—okay, fine, I put mine on too! Haha!',
        'Call this drizzle a storm? You should see a real squall at sea!',
        'Ooh, giant puddle ahead! Bet I can clear it farther than you!',
        'Fish rise in the rain—I\'ll haul those nets soon as it eases up!',
        'Hear the rain roaring on the waves? Sounds like the sea cheering!',
        'Checked every mooring myself—not a single boat\'s drifting loose!',
        'Haha, you\'re drenched! Wetter than I get out on the water!',
        'Stuck ashore in the rain—I\'m itching to get back out to sea!',
        'Wind ripped my hood off twice—one more time, I\'m chasing it to sea!',
        'Shell-hunting contest after the rain—beach is loaded right after!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Dinner\'s on! Swim fast, guys—let\'s see who grabs first bite!',
          'Look, that speedy one won again! Ha, takes right after me!',
          'Watch this long throw—bam! Bet nobody tosses farther than that!',
          'You slowpokes in the back—hustle up or don\'t blame me if you miss!',
          'Whoa, nothing but snapping mouths—rowdier than the morning dock!',
          'Grab a handful! Bet I draw way more fish to my side than you!',
          'Chomp it down! Big, fat fish make me look like a total pro!',
          'Ha! Smacked me right in the face with its tail—got spirit!',
          'Don\'t dump it all at once—gotta toss a scoop to the shy ones!',
          'Look at \'em go all out for dinner—just like me in a race!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Ooh, bobber dipped! ...Aw, just a gust—doesn\'t count, redo!',
          'Never lost a fishing match yet—not about to start today!',
          'Shh—don\'t move! Spot that shadow? A whopper\'s closing in!',
          'Headwind\'s blowing my line sideways—now THAT\'s a real test!',
          'Waiting on fish drives me crazy! Come on already, bite!',
          'Grab a rod! First big catch wins—loser buys dinner!',
          'Hmph, if this cast comes up empty, I\'m camping here another hour!',
          'Got one!! Grab the bucket, quick—don\'t just stand there grinning!',
          'Just put on fresh bait—this round\'s totally mine!',
          'Waves splashing my toes—so refreshing! Wake up down there, fish!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hey, got my sights on {item}! First to bring it wins!',
        'Race you! Let\'s see how fast you can track down {item}!',
        'I REALLY want {item} today! How\'s that—loud enough for ya?!',
        'Haul the nets in, then score {item}? Now that\'s the life!',
        'Fine, I admit it—{item} beat me. Can\'t stop thinking of it!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Come grab your gift before I toss it to the fish!',
        'Better come claim your gift—my poor oar\'s bending under it!',
        'Stashed your gift safe below deck—not a drop of spray on it.',
        'Quit hiding—this gift\'s for you, promise it doesn\'t bite!',
        'Hey, your gift\'s sunbathing on my deck—come pick it up!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, look who\'s here! Even the fish are lazier than me today.',
        'Bet the crew you\'d swing by the dock today—heh, pay up, boys!',
        'Whoa, watch the oar! ...Missed ya? Awesome, haha!',
        'Wind\'s wild today—rowed my heart out and nearly blew back in!',
        'Check out that sail—my crew patched it three days straight!',
        'Oh, got a fresh joke for ya... wait, pretty sure I told it.',
        'Ooh, got a bite! ...Heh, clump of seaweed. Classic me.',
        'Mastered that sailor\'s knot yet? C\'mere, one more run-through.',
        'Crewmate snuck half a warm flatbread in my pocket—good folks!',
        'Caught more sun lately? Haha, now we\'re matching shades!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, for me? Guess I really stepped out on my lucky foot!',
        'Thanks, thanks! Man, I turn to mush when folks are this nice.',
        'Let me set the oar down—gotta take this properly, both hands!',
        'Sweet! Miles better than the soggy old boot I reeled in!',
        'Thank you—no jokes this time, scout\'s honor... seriously.',
        'Keeping this right in my cabin so I see it every time I sail.',
        'Hey, crew, gather \'round—look what I just scored!',
        'Ha! Saw you coming and thought you needed drink money—whew!',
        'Alright, I\'ll take it gladly—really appreciate it!',
        'Now I owe you a pot of fish chowder—on my tab, anytime!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'No way, NO WAY! That\'s really it?! Where\'d you dig this up?!',
        'Oh man, you completely stumped me—don\'t even know what to say.',
        'Usually I\'m quick with words, and now I\'m totally blank...',
        'I raved about this so much my crew begged me to zip it!',
        'Quick, let me see close up... Oh man, it\'s the real deal!',
        'Fish chowder\'s on me tonight—the whole dock\'s invited!',
        'Tryna make me tear up? Sea wind\'s already stinging my eyes!',
        'Hanging this right on the bow as my new lucky charm!',
        'Alright, dropping the jokes for real: thank you so much.',
        'Grinning so hard over here I nearly dropped my oar overboard!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Got your gift tucked safe below deck—drop by when you can!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a solid hold? Watch your step—don\'t drop it in the drink!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Stretching my sea legs—gave my oar the morning off too!',
        'Check out that sheep zoning out—exact same face as my crewmate!',
        'Sea\'s flat as a fresh griddlecake today—makes me hungry looking!',
        'Clank, clank—that mine cart\'s got way better timing than my jokes!',
        'Strolling on solid ground sure beats dodging a rocking deck, haha!',
        'Passed the pond and the fish glared like I owe \'em rent!',
        'Just thought of a killer joke—still working out the punch line!',
        'You lead—last time I zoned out and wandered straight back to sea!',
        'Catching a little warm sun before I head back to mend the nets.',
        'Two gulls brawling by the dock—step in? Nah, I\'d lose that fight!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Fish in the sea, me in the rain—guess we\'re all soaked today, ha!',
        'Borrowed this coat from a buddy—smells like salt fish, stay back!',
        'No sailing in this downpour—bet the crew\'s below deck playing cards.',
        'Hood\'s got a leaky seam—getting my own personal drizzle down my neck!',
        'Hear that downpour? Sounds like someone dumping beans on deck!',
        'Splash in puddles? I get plenty of water at sea—I\'ll walk around!',
        'Double-knotted every boat at the dock myself—nobody\'s drifting off!',
        'Rain\'s great for bad jokes—drowns out the awkward silence! Perfect!',
        'No umbrella? Duck under my coat—oops, kinda tight for two!',
        'Let\'s hunt shells after the rain—I know all the best tidepool spots!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Dinner bell\'s ringing! Single file now—no cutting, big guys!',
          'That round buddy won first bite again—pal, maybe skip dessert?',
          'One handful and the whole pond starts boiling like soup! Haha!',
          'Look at all those wide-open mouths—just like me at lunchtime!',
          'Slow down, guys! Nobody down there to pat your back if you choke!',
          'Not gonna lie, I taste-tested this batch... Heh, kidding! No way!',
          'Tossing a few extra scoops to those shy little ones in the corner!',
          'Eat up and grow huge—don\'t forget who fed ya when you\'re famous!',
          'Wanna feed \'em? Keep your fingers high—they\'ll nip when excited!',
          'Pond fish beat wild ones any day—one holler and they swim right up!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Ooh, bobber\'s dipping... Aw, false alarm, just the waves!',
          'Fishing\'s all about patience—with fresh dinner as a sweet bonus!',
          'Wind\'s howling so hard I\'m liable to hook my own hat! Haha!',
          'Reeled in one soggy boot last time—aiming for the matching pair!',
          'Shh—fish have crazy good ears, better keep our voices down!',
          'Line\'s out—now it\'s the fish\'s turn to sweat down there!',
          'Grab that higher rock—stays nice and dry even on big swells!',
          'Crewmate swore by this rod—if I strike out, I\'m blaming the rod!',
          'Waiting on a bite\'s prime joke time—wanna hear a good one?',
          'If I land a whopper today, half the fish chowder\'s got your name!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Joke of the day: dreamed I yelled for {item}... okay, true story!',
        'Score {item} today and I\'ll grin hard enough to rock my boat!',
        'The whole dock knows I\'m hoping for {item}—now you do too!',
        'Just thinking about {item} beats landing a trophy catch!',
        'No jokes for once—I\'d genuinely love {item} today.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, I left your gift on the workbench—come grab it!',
        'Hurry up and grab your gift—I\'ve got another batch to watch!',
        'Your gift\'s been ready! It\'s two steps away—come snag it!',
        'Here—your gift\'s all set! Measured it myself, perfect fit!',
        'Hey, your gift\'s right here! Don\'t make me chase you down!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Hold on, lemme finish measuring... Alright, what\'s up?',
        'Machine two jammed again—two teardowns later, she\'s behaving!',
        'Whoa, hold on—this measurement\'s off by two whole marks!',
        'Quick, what\'s up? I\'ve got three rush jobs waiting on me!',
        'Who swiped my calipers?! People never put tools back!',
        'Look at this gear tooth—worn flat! Gotta swap it out soon.',
        'Whoa, nearly pinched my finger just now—phew, close call!',
        'Lunch? Haven\'t had a second! Soon as this batch wraps up!',
        'See this nut? Barely tightened at all—can\'t cut corners here!',
        'Ooh, perfect timing! Lend a hand and steady this board for me!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, for me? Sweet—thanks a ton!',
        'My hands are oily—set it there, I\'ll grab it once I wipe up!',
        'Hey, nice pick! Looks super handy already!',
        'Thanks, thanks! I\'m tearing right into this!',
        'Ooh, sharp finish on this one! Really appreciate it!',
        'No way—how\'d you know I was just wishing I had one of these?',
        'Thanks! Swing by next time and I\'ll teach you to tune gears!',
        'Deal, I\'ll take it! Now don\'t just stand there—lend a hand!',
        'Ha, brought a gift too? You don\'t gotta be so polite with me!',
        'Locking this straight in my toolbox—safest spot in the shop!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Yes, that\'s it! Measured it myself—spot-on to the last mark!',
        'Wait, how\'d you know?! I literally only mentioned it once!',
        'Hold on, lemme wipe off this grease... Alright, hand it here!',
        'Whoa, awesome!! I\'ve had my eye on this forever!',
        'Alright, my bad—I totally thought you weren\'t even listening!',
        'Okay, work\'s on hold for five minutes so I can enjoy this!',
        'Thanks a million! You just saved me a whole trip!',
        'Haha, I don\'t even know what to do with my hands—I\'m stoked!',
        'Alright, you win—gotta hand it to you this time!',
        'Oh man, this is killer—putting it to work tonight!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s been ready and waiting—come grab it!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Awesome—on to the next job!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Just stretching my legs! One quick lap, then back—tons to do!',
        'How wide\'s this path? I\'d eyeball four feet—gotta measure later.',
        'Hear that clunk-clunk? One of the mine cart wheels is off-center!',
        'Look how crooked that pen doorframe is—bugging me, gotta fix it!',
        'Hey, pick up the pace! Even a stroll oughta have some pep to it!',
        'Grabbing a quick bit of sun, then back—my hands miss my tools!',
        'Heard new stock came out of the Warehouse—gotta inspect it!',
        'Wild wind off the sea today—nearly ripped my blueprints away!',
        'Let\'s see how straight that ridge is... Not bad, barely off a hair!',
        'Quit standing around staring—come on, we can walk and talk!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain! Better shut the shop windows tight—can\'t let the wood warp!',
        'Rolled these raincoat sleeves up twice and they\'re still in my way!',
        'Whoa, water\'s pooling deep here—gotta widen that drain by an inch!',
        'Got my blueprints tucked tight inside—one wet corner and I\'ll snap!',
        'Rain slows work to a crawl and drives me nuts—walking off the steam!',
        'Hey, watch that puddle! Deeper than your shoes—I checked!',
        'Look at it pour—doesn\'t look like it\'s letting up anytime soon!',
        'Rain\'s roaring so loud I can\'t hear a word—speak up a little!',
        'Shoes are soaked! Gonna swap into dry ones and get right back at it!',
        'Machines rust fast in the rain—note to self, give \'em extra oil!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I\'ll cut right to the chase—I really want {item} today!',
        'All I\'m missing is {item}—get me that and we\'re golden!',
        '{item}! Already did the math—that\'s the exact piece I need!',
        'Walk and talk—I\'m hoping for {item} today, got it?',
        'Get me {item} and I\'ll work twice as fast, promise!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your return gift\'s all finished—drop by whenever you\'re free.',
        'I set a little gift aside for you right by the workbench.',
        'Your gift\'s ready whenever you are—no rush at all.',
        'Next time you swing by, don\'t forget to take your gift home.',
        'I\'ve been saving a gift for you—I\'ll be right here waiting.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, hey there! Grab a seat while I finish this last tap.',
        'See that little seam? Two gentle taps and it\'ll sit flush.',
        'Can\'t rush this step—take it nice and slow, watch close.',
        'The wood\'s a bit damp today—gotta let it air out first.',
        'Wanna learn? Easy—start by holding the mallet nice and loose.',
        'Oops, this piece went crooked. No biggie—we\'ll just redo it.',
        'Sharpened my plane blade this morning—glides like butter now.',
        'Hear that dull thud? Means the joint isn\'t seated just yet.',
        'Took me three tries on this tenon before it felt just right.',
        'Tired from running around? Take five—I just steeped hot tea.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, for me? Thank you—let me set my mallet down first.',
        'Mm, look at that fine detail—handmade, isn\'t it?',
        'Thanks so much—I\'m definitely gonna put this to good use.',
        'You\'ve always got a thoughtful eye—I really love it.',
        'Give me just a sec to brush this sawdust off my hands.',
        'Thank you... I rarely get gifts, so I\'m kinda bad with words.',
        'I\'ll keep it right by the bench so I see it when I look up.',
        'Mm, this is really something special. Thank you so much.',
        'Came all this way just for me? Come sit and catch your breath.',
        'I\'ll gladly take it—next time I\'ll make something for you!',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wait, that\'s the one I mentioned in passing—you remembered!',
        'I\'ve wanted this forever... don\'t even know how to thank you.',
        'Don\'t run off yet—let me take a real good look at this.',
        'Look at that solid craft—could tell at a glance it\'s top-notch.',
        'I figured I\'d have to save up slowly for this—what a surprise!',
        'Oh man... I\'m so thrilled I\'m completely at a loss for words.',
        'Let\'s put today\'s work on pause—I just wanna admire this a bit.',
        'How on earth did you track this down? Must\'ve taken real work.',
        'I\'m gonna treasure this for good—thank you so much.',
        'Feels even sweeter than finishing my best piece of work!',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s waiting on the bench—swing by anytime.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a good hold? Careful not to bump it on the way back.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Just out for a walk—stepping away from work clears my head right up.',
        'Look how even that fence is—whoever built it sure had patience.',
        'Those mine cart wheels are wood banded in iron—love to inspect \'em!',
        'Sea breeze makes wood soak up moisture—gotta keep that in mind.',
        'Let\'s take it slow—no hurry at all, this yard isn\'t going anywhere.',
        'That branch would make a fine mallet handle—not that I\'d cut it yet!',
        'Your stride\'s so much steadier than when you first got here, huh?',
        'That Warehouse hinge just needs a drop of oil—nothing\'s broken.',
        'I like counting my steps on a walk—settles my mind right down.',
        'The sheep chewed a corner off the fence—even they know good timber!',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain\'s here—glad I covered the shop lumber tight yesterday!',
        'A new raincoat starts stiff, then breaks in soft—just like a mallet.',
        'Listen—rain sounds totally different hitting wood versus stone.',
        'Too humid to plane timber today—think I\'ll stick to detail work.',
        'Watch your footing—rain makes this mossy stone slick as glass.',
        'See how the runoff drains east? Ground must slope down that way.',
        'Soft rain like this is made for sitting down for a nice long chat.',
        'Coat hem got wet—no worries, I\'ll dry it by the stove later.',
        'Feeling chilly? Got a little stove going in my shop—drop by anytime!',
        'Wood swells a bit after rain—better wait a couple days to glue it.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'One step at a time—today I\'m hoping for {item}.',
        'I\'ve been wanting to study how {item} is crafted!',
        'Every pause between taps, my mind drifts back to {item}.',
        'No rush—if you have a spare moment, could you bring {item}?',
        'Funny thing—all I\'m wishing for today is {item}.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your return gift\'s wrapped and spotless—come pick it up!',
        'I\'ve got a gift waiting for you—just wipe your hands first!',
        'Your gift\'s on the top shelf, totally dust-free—go grab it!',
        'I\'ve got your gift all ready here—drop by whenever you can.',
        'Your gift\'s safe under a cover—just lift it when you arrive!',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Stay right there—too close to the stove and you\'ll catch ash!',
        'Just polished the counter—look, it\'s gleaming like a mirror!',
        'Today\'s materials came in super clean—what a rare treat!',
        'You\'ve got dust on your sleeve—please don\'t brush it off here!',
        'Goggles fogged up again—hold on till I wipe \'em clear!',
        'Morning batch looked cloudy—couldn\'t stand it, started fresh!',
        'Hm, did you need me for something? Go right ahead.',
        'Wash your hands before coming in? Good—then come take a look!',
        'Look how crystal-clear that color turned out—I\'m thrilled!',
        'This rag won\'t wash white anymore—time for a brand-new one.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Look how neatly you wrapped it—thank you!',
        'Mm, I really do like this—thank you so much!',
        'Thanks! I\'ll tuck it in my cabinet where no dust can touch it.',
        'Give me just a second to slip off these dusty gloves first.',
        'You picked this out for me? Not bad—you\'ve got great taste!',
        'Thank you—I\'m not big on fancy words, but this made my day!',
        'What a gorgeous shade—looks so crisp and pure!',
        'Hold it a little closer... Mm, not a single flaw. Very nice!',
        'Mm... it really is lovely. I like it a lot!',
        'Thanks! Next time you visit, I\'ll let you watch a fresh pour!',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wait... isn\'t this the exact one I\'ve been dreaming of?!',
        'Not one flaw—where\'d you find one this spotless?!',
        'Hold on, don\'t pass it yet—let me scrub my hands spotless!',
        'Going straight on my cleanest shelf—nobody else touches it!',
        'I only mentioned it once—you actually kept it in mind?!',
        'Hold it to the light—it\'s crystal-clear, just like I pictured!',
        'Forget the goggles—I wanna admire this with my own eyes!',
        'Wait, was I smiling? ...Okay, fine—guess I couldn\'t help it!',
        'I\'m guarding this closely—nobody\'s getting smudges on it!',
        'Thank you! Skipping the stove today—I just wanna admire it!',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s wiped spotless and waiting—pick it up anytime!',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a firm grip? Keep it out of the dust on your way home!',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Spent all morning scrubbing the Workshop—fresh air feels so nice!',
        'The yard\'s pretty tidy—except that one stray leaf is bugging me!',
        'That mine cart kicks up clouds of dust—let\'s not walk behind it!',
        'This salty sea breeze gets everywhere—gotta polish my goggles again!',
        'Those lambs are adorable—if only their wool didn\'t attract mud!',
        'The pond water\'s so crystal-clear—I love seeing things spotless!',
        'Hey, muddy soles! Please don\'t track it where I just stepped!',
        'Great sunshine today—came out to catch some rays and air out my rag!',
        'Just taking one quick breather, then back to tidy up the Workshop!',
        'See how smooth that flagstone is? Give it a good buff and it\'d shine!',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain washes every speck of dust out of the air—feels so clean!',
        'This coat\'s brand-new—even wiped it down inside and out last night!',
        'Ugh, mud still hit my coat hem—gotta scrub that off right away!',
        'Damp air leaves water spots—gotta wipe the stove down again later!',
        'Watch that puddle ahead, don\'t splash—yes, I\'m talking to you!',
        'This rainwater looks super clear—great for rinsing my tools!',
        'Raindrops all over my goggles—I can barely see the path ahead!',
        'You know, listening to a quiet rain like this isn\'t bad at all!',
        'Still got mud on my soles—definitely need a mat by the Workshop!',
        'Once this clears, the whole yard\'ll be squeaky clean—can\'t wait!',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Speaking of, I\'d love {item}—nice and spotless, please!',
        'My cleanest shelf is still empty—saving it just for {item}!',
        'Bet {item} looks downright luminous held up to the light!',
        'Got the stove shining, and now all I want is {item}!',
        'If you find {item}, keep it spotless—no fingerprints, okay?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift\'s all set—picked it myself, top quality guaranteed!',
        'Come claim your gift—I inspected every inch of it myself!',
        'Left your gift right by the filter pot—swing by and grab it!',
        'Here\'s your return gift—take it, it\'s the real deal!',
        'I\'ve got a gift ready for you too—come pick it up!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, right on time! Watch closely how I dial in this flame!',
        'Check out that filtrate—clear as glass, right? Tell me!',
        'This pot beats yesterday\'s batch—can you spot the difference?',
        'Hah, wore another hole in my gloves—gotta patch \'em up later.',
        'Some rookie called my craft pure luck—hmph, what do they know!',
        'Wanna learn the real craft? Watch me do it three times first!',
        'Miss the heat by a hair, and the flavor\'s miles off!',
        'Two weeks tweaking this blend—almost got the exact balance!',
        'Cracked that snag you asked about—I\'ll walk you through it!',
        'Step closer! You only catch the true color from this angle!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Heh, looks like mighty fine stuff!',
        'Thanks! Won\'t argue with you—I\'ll take it gladly!',
        'Haha, not bad at all—your eye\'s getting sharper!',
        'Let me slip these gloves off first... Alright, pass it here!',
        'Proper craftsmanship right here—gotta study how this was made!',
        'Much obliged! This\'ll come in super handy around here!',
        'Now THAT\'s a pick—solid build and real quality!',
        'Brought this all the way for me? Won\'t forget the thought!',
        'You didn\'t just grab anything—these old eyes can tell!',
        'Thanks! Swing by next time and I\'ll share a few trade secrets!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa, wait... YES, that\'s the exact gem I\'ve been after!',
        'Hot dog, you actually tracked down the genuine article!',
        'I hunted all over and came up empty—where\'d you score this?!',
        'Haha, now THIS is great! Thanks a million!',
        'Let me inspect it... Oh yeah, genuine through and through!',
        'Mentioned it once and you actually remembered? Good on you!',
        'You made my day—tell you what, I\'ll teach you a trade secret!',
        'Filter pot can wait—all I wanna do right now is admire this!',
        'A piece this fine deserves to be passed down proper!',
        'Thank you—I\'m no good with flowery talk, so I mean it plain!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift\'s all ready—come claim it!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a solid hold? Guaranteed top-shelf quality!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Out stretching my legs—if a filter needs time to settle, so do I!',
        'Look at those layers of color in the sea—just like a fine filtrate!',
        'One glance from here and I can grade the ore in that mine cart!',
        'That pond\'s pretty clear, sure—though I bet it could be clearer!',
        'Even a stroll\'s good training—rest your eyes, keep your nose sharp!',
        'All those fine crops out there? Bound for my kettle sooner or later!',
        'Looking around, taking notes like me? Good—that\'s how you learn!',
        'Prime sunlight for checking filtrate clarity—shame I left my sample!',
        'Airing my hands out—cooped up in gloves all morning turns \'em pale!',
        'Folks say I\'m glued to my pot—hmph, I know how to enjoy a walk too!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain looks clear, sure, but it\'s full of grit—don\'t go drinking it!',
        'Picked this coat myself—tight weave, not a single drop gets through!',
        'Damp air means I\'ve gotta keep the Workshop flame extra steady!',
        'See how mud settles in puddles till the top clears? Same principle!',
        'Steady rain keeps things quiet—best time to think over the craft!',
        'Nice, unhurried rain like this—bet it\'s gonna stick around a while!',
        'Wet gloves cling like glue, so I just leave \'em off when it rains!',
        'Slick paths today—step right where I step, my footing\'s rock-solid!',
        'Rainy air smells crisp—just like a freshly rinsed filter cloth!',
        'Later I\'ll catch some rain and show you all the grit hiding inside!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Straight talk—I want {item}, and it\'s gotta be genuine!',
        'Think you can track down real {item}? I\'m counting on you!',
        'Filter pot\'s resting, and my mind\'s stuck on {item}!',
        'Bring me {item} today and I\'ll gladly teach you a bonus trick!',
        'Hmph, even I have wishes—and today it\'s {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, your gift\'s on rack three, slot two—don\'t mix it up!',
        'Been saving your gift—literally counting the days for you!',
        'Your gift\'s right here—come sign for it! Just kidding!',
        'Relax, kept your gift separate—nowhere near the regular stock!',
        'Better claim your gift soon, or I\'ll start charging storage!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Well, look who\'s here! Hunting for stock, or visiting me?',
        'Click—crate forty-seven, all set! Alright, lay it on me.',
        'Two full wagons hit early—nearly wore my counter thumb out!',
        'Someone swore three crates vanished—his own tally was off!',
        'Hey, whatcha got there? Hope you logged that in the books!',
        'My tally counter\'s sticking again—gotta give it a drop of oil.',
        'Guess how many crates we\'re holding—get it right, tea\'s on me!',
        'Ha, I know that face—you need a favor, don\'t ya? Spit it out!',
        'Hands off that stack! Knock it over and you\'re restacking it!',
        'Busy? Eh, manageable—so what brings you by?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Wait, for me? Nice—thanks a bunch!',
        'This stays off the books, right? Sweet—all mine then!',
        'Heh, look at you—didn\'t know you were such a smooth operator!',
        'Thanks! Let me tally it—click, one! Yep, all accounted for!',
        'Ooh, classy pick! You\'ve got a seriously good eye!',
        'A gift out of the blue? Lemme guess—you want a favor, right?',
        'Received and logged—thanks! Locking this right in my drawer!',
        'You picked this yourself? Way nicer than what I\'d grab!',
        'Thanks a ton! Next time you need stock, you skip the line!',
        'Hey, right up my alley—I\'m genuinely loving this!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hold everything—isn\'t this the exact thing I was eyeing?!',
        'How\'d you even find out?! I never spilled the details!',
        'Ha, well played! Never saw that one coming—you got me!',
        'Whoa... you actually made me forget to click my counter!',
        'I nearly tore the whole Warehouse apart hunting for this!',
        'Thanks a million! Mood\'s so good I could count another wagon!',
        'Deal—I\'m logging this favor right on page one of my ledger!',
        'I\'m usually quick with a comeback, and now I\'m speechless!',
        'With an eye that sharp, you oughta come help me pick stock!',
        'Putting this front and center so I see it every single day!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Got your return gift right here—come claim it!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'All yours! Click—dispatched and cleared!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Click—sheep number twelve! Hey, idle hands gotta count something.',
        'Even brought my counter on a walk—my thumb feels lost without it!',
        'Bet you can\'t guess how many mine cart runs today—I kept score!',
        'All those crops end up in my Warehouse—figured I\'d say hi early!',
        'Just counted every step you took over here—wanna hear the total?',
        'Tried counting the pond fish—no chance, they won\'t sit still!',
        'Catching rays counts as an official break—don\'t steal my sunny spot!',
        'Counted the crew on that boat three times—five folks on board, tops!',
        'Who stacked those crates outside the Warehouse?! Totally crooked!',
        'Just remembered a ledger entry mid-walk—no sweat, locked in my head!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain\'s coming down—better go check the Warehouse roof for leaks!',
        'Got my counter tucked safe in my pocket—wet gears ruin the click!',
        'Click—puddle number five! How\'d this yard grow so many puddles?',
        'Barely any deliveries in the rain—figured I\'d steal a quick stroll!',
        'Hey, don\'t block the Warehouse doorway—splash inside and we\'ll talk!',
        'Way too many raindrops to tally up—alright, rain, you win!',
        'Every crate\'s up on pallets—even standing water won\'t touch \'em!',
        'Bought this coat a size up—catches wind like a giant puffy crate!',
        'Quiet rainy days mean zero interruptions—best time to balance books!',
        'Help me haul a few crates after the rain? Deal—no backing out!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Click—just one entry on today\'s wish list: {item}!',
        'Tore through the Warehouse and zero {item}—got any?',
        'Did the math—all I\'m missing today is {item}!',
        'Been wanting {item}—mind if I put it on your tab?',
        'Quit laughing—counted three times, still want {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Um... I\'ve been keeping your return gift safe right here.',
        'I put together a little gift for you—drop by when you\'re free.',
        'It\'s over in row three, east side—want me to walk you there?',
        'Um, I got a gift for you... I really hope you\'ll like it.',
        'Your gift\'s all packed and tidy—come pick it up anytime!',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, hi there... Looking for something in the Warehouse?',
        'Um, someone nudged row five crooked, so I lined it back up.',
        'Just finished checking—every single crate\'s right in its spot.',
        'Need something specific? Just tell me—I know right where it is.',
        'Good morning... Let\'s take things nice and steady today.',
        'This crate\'s brand-new—still finding the safest spot for it.',
        'Sorry, I wasn\'t staring—just counting crates in my head.',
        'You don\'t have to whisper—I\'m right here, I can hear you fine.',
        'Someone moved the west crates... I just wish they\'d told me.',
        'The weather out in the yard\'s so nice today, don\'t you think?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, really, for me? Thank you so much!',
        'Oh... getting something this nice, I hardly know what to say.',
        'I\'ll take really good care of it—thank you!',
        'I\'ll tuck it in my own cubby later—safe and spotless.',
        'It\'s really lovely... just looking at it warms my heart.',
        'Thank you... I rarely get gifts, so this makes me really happy.',
        'Um, hope you don\'t mind me asking... can I open it right now?',
        'Don\'t worry, I\'ll make sure it\'s tucked somewhere super safe.',
        'Did you pick this out just for me? That\'s so thoughtful of you.',
        'Thank you... oh no, am I blushing? Sorry about that!',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oh! Isn\'t this the exact thing I\'ve been wishing for?!',
        'You actually remembered? I only mentioned it quietly once...',
        'Thank you so, so much—I\'m so happy my palms feel warm!',
        'Oh, sorry... I get so excited my hands actually start shaking!',
        'I\'ve wanted this forever, I was just too shy to ever ask...',
        'I\'m gonna treasure this in the very back of my favorite cubby.',
        'Oh, my eyes are stinging—not sad at all, I\'m just really happy!',
        'How\'d you guess what I was hoping for? I\'m totally speechless...',
        'Thank you... this is easily the best gift I\'ve gotten all year!',
        'Um, can I give it a hug? Oh—I meant the gift, of course!',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Um... your return gift\'s right here whenever you\'re free.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a good grip on it? I\'m glad—take care heading back!',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oh, hi! Funny running into you—I just stepped out for fresh air.',
        'Look at those stacked crates—so neat even from all the way here.',
        'Oh, a sheep\'s walking over... It\'s friendly, right? Doesn\'t butt?',
        'The yard\'s so much bigger than the Warehouse—still feels a bit wide!',
        'I can hear that mine cart rumbling even from inside the Warehouse.',
        'The sea goes on forever—things I can\'t count make me a little dizzy.',
        'Out for a walk too? If you don\'t mind my pace, could I tag along?',
        'Huh, this stone moved—pretty sure it wasn\'t quite there yesterday.',
        'Sun\'s a bit bright out here—I\'ll just cool off under this shade.',
        'It\'s so calm and breezy by the pond—I love quiet spots like this.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'It\'s raining, but all the crates are tucked dry inside—totally fine!',
        'This raincoat\'s a bit roomy on me—the cuffs keep sliding down.',
        'The rain\'s coming down pretty loud... can you hear me okay?',
        'Don\'t worry, I hauled those doorway crates inside—not a single drop!',
        'I walk right around puddles—squeaky wet shoes make me kinda bashful.',
        'Paths are so quiet in the rain—believe it or not, I kinda like it.',
        'Oh, no raincoat! Don\'t get soaked—want me to grab you one inside?',
        'Spotted a tiny drip along the Warehouse eaves—already wrote it down.',
        'Rain tapping softly on my coat sounds almost like a gentle knock.',
        'Waiting under the eaves till it eases—come stay dry with me!',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Um, sorry to ask, but... I\'m kinda hoping for {item} today.',
        'I\'ve wanted {item} for a while—hope it\'s okay to mention.',
        'If I had {item}, I\'d keep it safe in my favorite back cubby.',
        'No rush at all—whenever {item} happens to turn up is fine!',
        'I\'ll say it softly: {item}... Did you catch that?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your return gift\'s all set! Come guess what I picked out!',
        'Come grab your gift—I wanna see your face when you open it!',
        'Your gift\'s on shelf three—just don\'t knock my glass jars!',
        'Look, I underlined it in my notes: your gift\'s waiting for you!',
        'Your gift\'s right here—be sure to tell me if you love it!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ooh, you\'re here! Look, look—this bottle just changed color!',
        'Why do worms pop up after rain? I\'ve wondered all morning!',
        'Hold on, lemme jot this down... Okay, got it! What\'s up?',
        'Trial three flopped again—and guess what, it\'s SO fascinating!',
        'Sniff, sniff... You smell so fresh! Just harvest a new crop?',
        'Shh—hands off that jar! It\'s right in the middle of settling!',
        'Dreamed up a test last night—jumped right up to log it!',
        'Quick, help me settle this—is this cup blue or purple to you?',
        'Filled another notebook cover to cover—need a fresh one!',
        'Seen anything wild around the yard lately? Tell me all!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, for me?! Ooh, what\'s inside, what\'s inside?!',
        'Whoa, how cool is this?! Any idea how they even made it?',
        'Thanks a ton! Can I sketch it in my notebook? Just one line!',
        'Ooh, it\'s gorgeous! Wonder how they ever mixed that color?!',
        'Aw, what made you think of getting me this? Best surprise!',
        'Thank you! Putting it right next to my notebook to admire!',
        'Lemme take a quick sniff... Mmm, smells amazing! Thanks!',
        'Hang on, gotta clear a spot—my desk is buried in glass jars!',
        'Yay, I\'m SO happy!! You\'ll come visit me again soon, right?',
        'Thanks! Taking it straight to the window to see it in the sun!',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa!! That\'s it, THAT\'S IT! Where on earth did you find it?!',
        'I sketched this a dozen times! Look, look—right on this page!',
        'Wait, deep breath, stay calm... Nope! Totally can\'t calm down!',
        'How\'d you know I wanted it?! Did I blab about it in my sleep?!',
        'This is awesome!! Gotta jot down every tiny detail right now!',
        'Putting it dead center on my lab bench—my #1 treasure!',
        'Searched forever for this—can\'t believe I\'m holding it!',
        'Thank you!! Dropping every other test today—I\'m studying THIS!',
        'Ooh, my heart\'s racing! Think I should log this feeling too?',
        'Be honest—did you peek at my notes? No?! Okay, you\'re magic!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift stashed right here—come grab it!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Peeked inside yet? Come on, tell me—do you love it?!',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'A stroll counts as field work! That ant\'s hauling twice its size!',
        'Ooh, what makes those rings on the pond—fish bubbles or the breeze?',
        'Found some wild-looking leaves on the way—pressing \'em in my notes!',
        'Why do sheep all face the same way when they graze? Any clue why?',
        'Bet those mine cart rocks are hiding something I\'ve never seen!',
        'The sea shifts from blue to green and back—so cool, gotta log that!',
        'Whoa, a new flower! ...Oh wait, I know it—just a weird angle!',
        'Look down at your shadow—it shrank way shorter than this morning!',
        'Stopped to listen—counted at least seven yard sounds at once!',
        'Ooh, freeze! A gorgeous bug I\'ve never seen just landed on you!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain, rain!! All the worms popped out—I\'m counting every single one!',
        'Look at those raindrops making rings inside rings—so pretty!',
        'Notebook\'s tucked dry inside my coat, and I\'m dying to jot a note!',
        'Wonder what rain tastes like? Hm... kinda like nothing! Logging it!',
        'Look at that leaf—why do water drops roll around like tiny pearls?!',
        'This coat gets super stuffy, but hey—anything to keep my notes dry!',
        'Rain brought all the snails out—wonder where they\'re headed!',
        'Just bottled a tiny rain sample—gonna inspect it back at the lab!',
        'Counting seconds from flash to thunder—shh, don\'t distract me!',
        'Hope we get a rainbow after this—I wanna measure how wide it is!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'I\'m dying to study {item} up close—today, pretty please!',
        'Sketched {item} in my notes ages ago—never seen a real one!',
        'So curious what {item} feels like to hold—wanna know!',
        'Get me {item} today and my lab bench will be complete!',
        'Ooh, wait—eureka! I just realized I want {item} today!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hm? Oh, right—your return gift\'s by my journal. Come grab it.',
        'Your gift\'s all set... Wait, didn\'t mix up the date, did I?',
        'I\'ve got a gift for you—double-checked, it\'s definitely yours.',
        'Where\'d I put your gift... Oh, right here! Come grab it.',
        'I put a return gift aside for you—swing by whenever you pass.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hm... oh, hi! Sorry, you caught me right mid-thought.',
        'Coincidence? Funny, though—why\'d it happen three times running?',
        'Heh, hang on a second—something about these numbers looks off.',
        'Peek through my lens—these leaf veins actually split in two!',
        'Just disproved yesterday\'s theory—heh, glad I looked closer!',
        'Hm? What was that? Heh... sorry, my mind wandered off again.',
        'Been turning this puzzle over for three days—still no headway.',
        'Think that holds up? When in doubt, let\'s check again!',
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
        'Such fine work—gotta inspect this under my magnifying glass!',
        'Thank you—sorry for spacing out on you just now!',
        'I\'ll gladly take it... Heh, honestly, this made my day.',
        'This\'ll come in really handy around my desk—thank you!',
        'You actually thought of me? ...That\'s awfully kind of you!',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wait—isn\'t this the exact thing I was rambling about earlier?!',
        'Hold on, let me look real close... Heh, no mistake—that\'s it!',
        'Heh, haha... sorry, I\'m just so pleased I couldn\'t hold back!',
        'I\'d planned to hunt for one myself once my research wrapped up!',
        'How\'d you even know? I only jotted that down in my journal!',
        'What a surprise... give me a moment to gather my thoughts!',
        'I\'ve been hoping to get my hands on this for ages—thank you!',
        'Today\'s puzzles can wait—can\'t think about anything else now!',
        'Oh man, I\'m too thrilled to find the right words... thank you!',
        'Truly, thank you so much—I\'ll keep this safe for good.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Left your gift right by my journal—drop by when you can.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it safe and sound? Heh, glad to hear it.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Out for a walk, though honestly I\'m still mulling things over.',
        'Funny—that sheep naps in the exact same spot every day. Coincidence?',
        'Timing the gap between waves... Heh, sorry, counting again!',
        'What\'s that cloud look like? To me, an unsolved riddle—heh!',
        'Those cart ruts look a hair deeper today—better measure later.',
        'Wonder how much warmer the pond gets by dusk? Still mean to check!',
        'Wait, how long have I been standing here? ...Oh, really, that long?',
        'Pretty sure that plant by the Field has paired leaves—gotta verify!',
        'Come to think of it, a good walk really does wake up the brain!',
        'You take the left, I\'ll take the right—heh, no reason, just habit!',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Oh, it\'s raining... I was so deep in thought I didn\'t even notice!',
        'Good thing someone reminded me to grab this coat—heh!',
        'Funny how some raindrops ping sharp and others thud—wonder why?',
        'Journal\'s stuck under my coat, so I\'m memorizing my notes for now.',
        'Look how these puddles pool up—guess the yard isn\'t quite level!',
        'Rain till dusk, judging by those thick clouds? Makes sense to me!',
        'Raindrops fog right over my magnifying glass—hard to study anything!',
        'Wait, I\'m standing in a puddle? Heh, no wonder my toes felt chilly!',
        'Something about steady rain makes it easier to think—for me, anyway!',
        'Once this clears, I\'m checking the Field to see what popped up!',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Thought it over, and yep—what I\'d really love today is {item}.',
        'Hm... honestly, I\'ve had {item} on my mind this whole walk.',
        'Wrote {item} in my journal with three question marks beside it!',
        'With {item} in hand, I might finally crack this puzzle!',
        'Heh, kinda sheepish admitting it, but I\'m hoping for {item}!',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, you walked right past it! Don\'t you want your gift?!',
        'Been holding the blue-ribbon parcel forever—come claim it!',
        'Hands free? Here\'s your gift—grab it tight before I let go!',
        'I remembered your favorite color—open your gift and you\'ll see!',
        'Your gift\'s right here—grab it so I can get back to customers!',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Knew it was you—you scuff the doorstep the same way every time!',
        'Hand here! Didn\'t I show you this knot? ...Fine, one more time!',
        'Blue tags go facing out for the haulers—here, flipped yours!',
        'That chair\'s empty—sit! My legs ache just watching you stand!',
        'Your writing was tiny last time—lucky I know your scribble!',
        'Your soles are soaked! Use the door rag before you wipe out!',
        'Hold on, sharp corner! Lemme fold it in... There, all yours!',
        'Hmph, I wasn\'t peeking! The flap was lifting, so I pressed it!',
        'Tried your knot—held great! Don\'t expect me to say it twice!',
        'Back already? Tea was scalding, so I poured yours out to cool.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '"To: Ceri"? ...Oh, right, that\'s me! Pure habit—thanks!',
        'Thought you were shipping this! Wait, let me take it properly!',
        'Leave it on the counter and folks\'ll poke at it—hand it here!',
        'Alright, I\'ll take it! Don\'t run off—I haven\'t thanked you yet!',
        'Came all this way just to bring me this? Come grab some water!',
        'Decent taste, I guess... Fine, it\'s super cute—I\'m taking it!',
        'Hey, I DO like it! Just waiting for this wet counter to dry!',
        'Picked it yourself? No wonder it stands out—I love it, okay!',
        'What\'s wrong with my drawer?! That\'s strictly for my treasures!',
        'Got it safe! Quit grinning at me... Fine, yeah, I\'m happy!',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah, THAT\'S IT! ...Was I yelling? I\'ve hunted for this for days!',
        'Barely muttered about it once at the counter—you heard that?!',
        'Hand it over—why\'re you holding it up?! I\'m right here!',
        'Saved it a spot... Okay, busted—I\'ve wanted this forever!',
        'Tried to play it cool, and look—I\'m holding my tag upside down!',
        'Quit asking! Look at this grin on my face—obviously I love it!',
        'Where\'d you score it? Rough trip? Come sit and tell me all!',
        'Guess I can tuck my wish slip away—with your name on the back!',
        'Hmph, wouldn\'t trade it for anything—you picked it just for me!',
        'It really is my favorite—thank you! ...Happy to say it twice!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Saved that gift for you—take it so I can stop fussing!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Left the pull-tab out for you—tell me later if you like it!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Just catching some sun! Not slacking—every parcel\'s already tied!',
        'That pen gate knot was a mess—drove me nuts, so I retied it!',
        'Mine cart tarp\'s half-loose... Honestly, fine—I\'ll go fix it!',
        'Sea breeze flipped your collar right up! Hold still—let me fix it!',
        'Why\'re you tailing me on my walk? ...Oh, fine, let\'s walk together!',
        'Somebody\'s flowers bloomed—I can smell \'em clear from my counter!',
        'That big rock by the pond\'s the best seat in the yard—tried it yet?',
        'Hmph, I wasn\'t waiting for you! Just happened to walk by here!',
        'Found one last candy in my pocket... Here, lucky you—take it!',
        'Those Warehouse crates have crooked labels—seriously drives me nuts!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Tarped every crate before coming out—quit fussing over me!',
        'Wait, my hood\'s lopsided?! ...Why didn\'t you tell me sooner!',
        'Look at you—out with no raincoat again! Get over here, stand close!',
        'Rain slows deliveries—better plan how to calm impatient folks!',
        'Puddles everywhere! Step right where I step—don\'t soak your shoes!',
        'Just hearing rain drum on a parcel makes my stomach twist in knots!',
        'Double-knotted my hood against the wind—is yours tied tight?',
        'Rain sounds kinda nice... Hmph, doesn\'t mean I wanna stay out!',
        'Swap those wet shoes soon as you\'re back—don\'t go catching cold!',
        'Tea at my counter once it clears? ...Purely convenient, okay!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hmph, I\'m NOT thinking about {item}! ...Okay, maybe a little!',
        'Wrote {item} on my wish slip—hey, don\'t read it out loud!',
        'That empty slot in my drawer? Strictly reserved for {item}!',
        'Bring me {item} and I\'ll tie your parcels extra pretty!',
        'What do I want? {item}, okay! And I\'m only saying it once!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Swing by before you head out—that gift I promised is all ready.',
        'Sealed your return gift nice and neat—your name\'s right on top.',
        'Kept your gift safe under the counter to hand you myself.',
        'I never forgot your gift—been keeping this return gift for you.',
        'Your gift\'s ready whenever you have a moment—I\'ll wait for you.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh, welcome! Have a seat—I always keep that chair open for you.',
        'Take your time—no rush, I\'ll keep the order folder open.',
        'A sweet grandma chatted half an hour—just for one bag of salt!',
        'Looks like afternoon rain—better double-check the rain covers.',
        'Water smudged this slip—I\'ll check back in with the customer.',
        'Yesterday\'s whole shipment arrived right on time—what a relief!',
        'Go right ahead, take your time—I\'m listening to every word.',
        'A kid\'s parcel ran late, so I kept him company while he waited.',
        'You\'re a bit quieter than usual today—have you been worn out?',
        'Just ran out of sealing wax—gotta restock some this afternoon.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oh, for me? Thank you—let me set my order folder down first.',
        'Thought you came to place an order—what a sweet surprise!',
        'I\'ll gladly take it to heart—thank you so very much!',
        'Thank you! Setting this on my windowsill so I see it every day.',
        'You wrapped it with such care—I\'ll open it just as gently.',
        'Thanks for making the trip—come sit and rest a bit first.',
        'Thank you... I\'m probably gonna be smiling the whole walk home.',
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
        'I only brought it up once in passing—you really held onto it!',
        'Never got what I wished for as a kid—this time, it came true!',
        'Thank you... a hundred words in my head, and that\'s the truest.',
        'Let me just admire it quietly a moment—I really adore it.',
        'Give me a sec to sit and let this sink in... come sit too!',
        'After a gift this kind, I\'ll take extra care with every order!',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s sealed with care—pick it up whenever you\'re free.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Safe in your hands now—that puts my mind right at ease.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Left my order folder at the counter—feels nice walking empty-handed!',
        'No reason to hurry on a walk—tell me whatever\'s on your mind.',
        'Watching that mine cart roll out reminds me which order ships next.',
        'See that boat out on the water? Looks like a delivery heading home.',
        'A little lamb baaed at me earlier, so I stood and let it finish!',
        'Of all the yard paths, delivery wagons roll down this one the most.',
        'Clear blue skies today—no heavy rain covers needed on deliveries!',
        'You\'ve been busy lately, huh? Be sure to catch a breather too.',
        'More big crates coming out of the Warehouse—busy afternoon ahead!',
        'Sitting quiet by the pond is the best way to sort out your thoughts.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Rain\'s here—don\'t worry, I checked every cover twice before leaving.',
        'Oh, your raincoat collar came loose—hold still, let me fasten it.',
        'Rain slows deliveries down, so I always send customers a quick note.',
        'Take it slow—wet stones are slick, I\'ll walk right alongside you.',
        'Wagon wheels kick up puddle spray—let\'s walk a bit farther inside.',
        'Rain\'s coming down pretty loud—if I miss a word, just tell me again!',
        'Nice, steady rain like this will probably keep up until dusk.',
        'Fewer walk-in orders in the rain—good chance to restock sealing wax.',
        'Get your shoes wet? I keep a dry towel behind the counter for you.',
        'Rain makes the yard so peaceful—I love taking our time talking here.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Wanted to tell you properly: I\'d really love {item}.',
        'No hurry—whenever you\'re free, could you bring {item}?',
        'Honestly, I\'ve been hoping for {item} for quite a while.',
        '...{item}. Don\'t mind me, just thinking out loud!',
        'Finding {item} today would make it a truly wonderful day.',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Got a gift for ya—free of charge, no strings! Come take it!',
        'Hey, been saving your return gift—come grab it, don\'t be shy!',
        'Your gift\'s on the top shelf—tagged NOT FOR SALE, all yours!',
        'Step right up for your gift—taking a loss on this deal, haha!',
        'Brought your gift all the way from up north—come take a look!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey there! Whatcha looking for? Honest prices, zero tricks!',
        'Eyeing that one? Yours at cost—just keep it on the down-low!',
        'Guy just tried passing copper as silver—ha, think I\'m blind?!',
        'Three days straight on the road nearly wore my soles flat!',
        'Ooh, look at those sparkling eyes—spotted a gem, huh? Tell me!',
        'Nonstop rain up north pushed prices sky-high on hot goods!',
        'Wanna haggle? Love it! Throw me an honest offer—let\'s hear it!',
        'Don\'t rush off—sit and chat while I give my feet a break!',
        'Feel this cloth—genuine top-shelf stuff, wouldn\'t fool ya!',
        'Opened up at sunrise and already closed three solid deals!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Whoa, for me?! Haha, guess I don\'t owe you change on this one!',
        'Thanks a ton! Love how big-hearted and upfront you are!',
        'Whoa, what a find! No way this is going on my display shelf!',
        'Man, this shines brighter than half my own stock—thank you!',
        'Taking this gladly! Next time you shop, huge discount on me!',
        'Thanks! Just what I\'ve been needing—how\'d you nail it?!',
        'Ha, a freebie out of nowhere? Better check if it\'s real—ha!',
        'Alright, keeping this for good—not selling it for any price!',
        'Thanks a million! This gift alone made the whole trip worth it!',
        'You\'ve got a killer eye—come help me source stock sometime!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa!! That\'s it, THAT\'S IT! Where\'d you even score this?!',
        'Hit three whole towns and came up dry—and you nailed it!',
        'Well look at you—out-shopping a seasoned merchant like me!',
        'Hold on, lemme check... Genuine through and through! Real deal!',
        'Not selling this for all the Coins in the world—no way!',
        'Hahaha, oh man—I\'m so thrilled I\'m closing shop early today!',
        'All my years on the road, and you just knocked me off my feet!',
        'I half forgot I even mentioned it—and you actually remembered!',
        'Now THAT\'s what I like! Consider yourself Celine\'s pal for life!',
        'Thanks a ton! Packing this tight so the road won\'t scratch it!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Saving your return gift right here—come grab it!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it safe? Zero charge, honest—enjoy it!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Stall hit a lull, so I\'m stretching my legs and scouting prices!',
        'Every single item you folks make here fetches top dollar in town!',
        'This year\'s wool\'s got a gorgeous sheen—could tell in one glance!',
        'Wonder what rare cargo that ship brought in—gotta get first dibs!',
        'That mine cart load would fetch double up north—no exaggeration!',
        'Hey, quit trailing behind me—spot something you like, speak up!',
        'Traveled everywhere, and for fine stock, this Manor\'s top-tier!',
        'Some slick talker tried lowballing me just now—ha, fat chance!',
        'Going east next trip—heard they\'re hurting for quality stock!',
        'Sun\'s blazing bright today—airing out my goods makes \'em really pop!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'It\'s pouring, but I tarped my stock tight—not a single item got wet!',
        'Rain slows foot traffic down—great excuse to finally rest my feet!',
        'Swapped for this coat down south—keeps me bone-dry in any storm!',
        'Muddy roads are brutal—delaying my next trip a couple days!',
        'Forgot your coat? Got spares I\'ll sell you cheap! ...Haha, kidding!',
        'Rain like this always makes a few prices jump—I know my trade!',
        'Dodge those puddles! Soaked boots are murder on long road trips!',
        'Folks who brave rain to shop mean business—they get my fairest deal!',
        'Years on the road—I\'ve logged more rainy miles than sunny ones!',
        'Soon as it clears, I\'m unpacking my best stock—first pick\'s yours!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Step right up, folks! Top goods go fast—blink and they\'re gone!',
          'Don\'t just pass by—feel the quality with your own two hands!',
          'Hey—you over there! Yeah, YOU! Come take a quick look!',
          'Every price marked plain and clear—same honest deal for all!',
          'Working a crowd\'s an art—takes a booming voice and eagle eyes!',
          'See that? Checked out my stall three times—hooked, guarantee it!',
          'Got a minute? Help me call the crowd—ten percent cut on sales, ha!',
          'Fresh off the northern road! Only a handful of these gems left!',
          'Arm\'s sore from waving, sure, but a lively stall draws the crowd!',
          'Passing by? Come take a peek—browsing\'s always on the house!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Straight up, no beating around the bush: I want {item} today!',
        'Three whole towns and zero {item}—bet you\'ve got some!',
        'Spotted {item} and fell for it on the spot!',
        'Give it to me straight—got {item}? I\'m dying for it!',
        'Sure would love to pack {item} along before I hit the road!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Weighed out your gift myself—generous measure! Come grab it.',
        'Got a gift waiting for ya—no Coins, no haggling required!',
        'Your gift\'s safe in the crate—my brass scale\'s standing guard!',
        'Come claim your gift soon, before I decide to keep it myself!',
        'Your gift\'s all set—just scoop it up next time you wander by.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Well, hey there! Just shined my brass scale—gleaming, huh?',
        'Lovely weather today! Business? Haha, well, hanging in there.',
        'Say, ever hopped on a scale to weigh yourself? ...Just messing!',
        'Caught in a downpour mid-road—hugged my scale under a tree!',
        'Like that one? No rush—pick it up and look it over real good.',
        'Grab a stool and rest a bit! Got tea here—bit lukewarm, though.',
        'Someone tried fake weights on me—politely showed him the road!',
        'Ten years with this scale—honestly, it\'s steadier than I am!',
        'Anything you wanna know, just ask—I\'ll always shoot straight.',
        'Well, look who\'s back! Be honest—missed me, or my wares?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Better put it on the scale first... Kidding! Thank you!',
        'Well now, that\'s a rare treat—much obliged!',
        'A free gift for a merchant? Even my brass scale looks stunned!',
        'Thanks! Tucked deep in my crate—strictly off the market!',
        'What a pick! With an eye like that, you\'re a natural trader!',
        'Much obliged! Next time you stop by, the tea\'ll be piping hot!',
        'Thank you—and honestly, zero jokes this time. I mean it.',
        'Trying to put me in your debt? Alright—gladly owe you one!',
        'Mm, nice heft in the hand—just the right weight! Thank you!',
        'Thanks—I\'ll pack this along for company on the long road!',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Whoa... a gem this rare—where on earth did you find it?!',
        'Hunted for this for years—and you just waltzed up with it!',
        'Usually I\'m pretty smooth—today you totally left me speechless!',
        'Thought about weighing it... nah, can\'t bear setting it down!',
        'Thank you... give me a sec to catch my breath and soak this in!',
        'Planned to try my luck down south next—what a wild surprise!',
        'Just dropped a casual remark, and you actually held onto it?',
        'Oh, splendid! No arguing—drinks are on me soon as I close shop!',
        'Hanging it right by my brass scale to see wherever I travel!',
        'Alright, alright, you win hands down—color me impressed!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s tucked right in the crate—swing by anytime!',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got a solid hold? Guaranteed full weight!',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Left my brass scale minding the stall while I stretch my legs!',
        'Look at that plump sheep over there—relax, I don\'t trade livestock!',
        'How heavy\'s a mine cart load? Give me one squint—I\'ll nail it close!',
        'Salty sea breeze today—gotta polish my brass scale down later!',
        'An easy stroll through this yard beats a full day on mountain roads!',
        'Oh, there you are! Had a great story to tell you... and poof, gone!',
        'Your crops grow so even, buyers wouldn\'t even need to sort \'em!',
        'New load at the Warehouse? I can tell just from the footsteps!',
        'Sun warms me up, warms the scale—makes the banter smoother too!',
        'Slow down for my creaky old bones... Haha, kidding—I\'m not that old!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Wrapped my brass scale in three layers of cloth—cozier than I am!',
        'Old coat\'s been patched twice, still shrugs off rain like a champ!',
        'Empty roads in the rain—nice excuse to give business a lazy day off!',
        'Look how even this rain is—just like my scale, not an ounce off!',
        'Easy on the slick path—I\'ll bounce back from a fall, my scale won\'t!',
        'Rainy days are prime for tea and chatting—nobody\'s rushing anywhere!',
        'Pretty sky reflected in that puddle—shame I can\'t box and sell it!',
        'Rain always shifts market prices—weighing things up in my head!',
        'Getting soaked? Duck under my stall awning—plenty of dry room there!',
        'After this rain, I\'ll let the mud dry two days before heading out.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Come on over and browse—no rush at all, take your sweet time!',
          'My scale never lies—go ahead, test the weight yourself!',
          'Don\'t be shy, folks—taking a closer look is completely free!',
          'Take care now... Wait, sure you don\'t want one more peek?',
          'Welcoming folks is like polishing brass—can\'t rush good patience!',
          'Just unboxed! Only a few rare pieces—once they\'re gone, that\'s it!',
          'Hey, you look awfully familiar... Haha, kidding—pull up a stool!',
          'Been waving all morning and only regulars showed—hey, I\'ll take it!',
          'Honest price, full weight—been standing by that promise ten years!',
          'Bright sun and lively crowds today—can\'t let my waving hand rest!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Just casual talk—mostly serious: I\'d love {item} today.',
        'Got a spot beside my brass scale—just right for {item}!',
        'Searched years for {item}—just popped right back into my head!',
        'No haggling this time—plain and simple, I want {item}!',
        'Guess what I\'m dying to pack home? {item}—honest truth!',
      ],
    },
  },
};
