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
        'Hey, hold on. Your gift is first on my list today.',
        'Your gift\'s under the forms. Come get it!',
        'It\'s your turn to get something. Come here!',
        'Swing by once you\'re done with that.',
        'I wrapped your gift. All it needs is you.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hi! I just sorted the forms. I can squeeze one in.',
        'Slow down! You look like you have three things to say.',
        'Have some water. Now, what\'s most urgent?',
        'Two jobs clashed this morning. Took ages to sort out.',
        'Did you skip ahead again yesterday? Just a guess.',
        'Don\'t touch that stack. It\'ll take all morning to sort.',
        'The wind stole two sheets. I ran halfway across the yard!',
        'Changed your mind? Tell me and I\'ll reshuffle things.',
        'I wrote so fast I can\'t even read my own handwriting.',
        'Done yet? Either way, sit a minute. Just one.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? I thought it was another request!',
        'Hang on, let me put my pen down. Okay, hand it over.',
        'Your own list isn\'t done, and you thought of me first.',
        'I\'ll open it tonight when I get home. Don\'t laugh!',
        'Thanks! This goes right at the top of my list.',
        'Hmm... what was I saying? Oh, well. Thanks!',
        'Finally, something on my desk that isn\'t work.',
        'You picked this? It\'s lovely. Here, clear of the forms.',
        'You beat me to it! I meant to bring you something.',
        'I\'ll take it. Don\'t just stand there, sit!',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Is this... the thing I mentioned? You went looking?',
        'Wait, don\'t say anything. Let me look.',
        'I had this at the bottom of my list to buy someday...',
        'Oh, now my whole schedule\'s ruined. It\'s all your fault!',
        'How\'d you know? I only mentioned it once!',
        'That\'s it, no more planning today. I\'m looking at this.',
        'My hands are shaking a little... don\'t look.',
        'I kept putting this off and you just went and got it.',
        'Where should I put it? Here? No, right here.',
        'Well, now I owe you. You\'re moving up my list.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift. Come by once you\'re done.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Great, I can cross that off.',
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift is in the third drawer. I\'ll log the pickup.',
        'A personal matter. Your gift is ready to claim today.',
        'Here\'s your gift. Please confirm you\'re the recipient.',
        'Your gift is on today\'s list. Please come collect it.',
        'Your last gift is still on my books. Come claim mine.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hello. Here to file a request, or... just passing by?',
        'One moment. Let me finish this line. ...Go ahead.',
        'By “tomorrow,” do you mean the morning or the whole day?',
        'The ink has run. I\'ll copy this page again.',
        'I checked yesterday\'s entry three times. My own typo.',
        'When you say “that one,” please point to it.',
        'Yes, sit. I\'m less serious when the ledger\'s closed.',
        'This pen\'s nearly dry. Do you have one on you?',
        'I came in early and I\'m still balancing the books.',
        'I updated the entry you changed last time.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'This is... for me? One moment. Let me close the ledger.',
        'Thanks. Should I log the date? ...No. Force of habit.',
        'Received. ...I mean, thank you.',
        'It\'s neatly wrapped. I like that in a package.',
        'This stays off the books. It\'s mine to keep.',
        'I seldom get gifts. I may have held out the wrong hand.',
        'Thank you. I\'ll remember exactly when I wrote this page.',
        'I thought you came to amend a request. Glad you didn\'t.',
        'You can set it here... No, I\'ll hold it.',
        'Thank you for making the trip. I owe you one.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Exactly the one I mentioned. The style and color match.',
        'You... even remembered the details I mentioned?',
        'One moment. I need to make sure. Yes, it\'s real.',
        'I wrote it on the back of my ledger, then crossed it off.',
        'I don\'t usually trail off mid-sentence... Thank you. Thanks.',
        'You remembered better than I did. I\'m rather embarrassed.',
        'I planned to buy it next month. Plan canceled.',
        '...Where did my pen go? Never mind the pen.',
        'I can\'t find the words. Imagine I thanked you many times.',
        'I\'m folding the corner of this page.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your return gift is ready. Please claim it.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Handoff complete. ...Thank you for accepting it.',
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Please stay a moment. I have a gift for you in return.',
        'Your gift\'s in the map cabinet. Wait here, I\'ll get it.',
        'It\'s my turn to give today. Please come by.',
        'Your last gift is still on my desk. This time it\'s my turn.',
        'Drop by for a visit and take your gift with you.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Come in. It\'s hot out. Stand in the shade a moment.',
        'My keys tangled again... One moment while I sort them.',
        'The new hand works hard, though they hardly say a word.',
        'Who left the map book open here? Saved me a search.',
        'Have you eaten? There\'s still soup in the kitchen.',
        'Someone\'s back hurt today, so I sent him home to rest.',
        'Sit, please. There\'s no need to stand on ceremony. Tea\'s fresh.',
        'The east door sticks. I\'ll ask someone to fix it.',
        'You look well today. Something good happen?',
        'Do you prefer sun or rain? I like the rain.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? ...Thank you. Let me take it myself.',
        'That\'s too kind. I do love it, though.',
        'I usually give gifts. I hardly know how to accept one.',
        'It\'s wrapped so carefully, I hate to open it.',
        'Thank you. I\'ll keep it on my desk where I can see it.',
        'Oh dear. Look, I dropped the keys.',
        'I\'ll tell the crew about this gift when I get back.',
        'Beautiful. You\'ve got a better eye than I do.',
        'Thank you for thinking of me. Stay for tea. It\'s hot out there.',
        'I\'ll take it. Next time, bring yourself. That\'s plenty.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Is this... what I mentioned? I thought no one heard.',
        'Forgive me. I\'m at a loss for words.',
        'I tried several shops. Where did you find it?',
        'One moment. I\'d like to sit and look at it properly.',
        'How can I thank you? ...Please don\'t laugh.',
        'Just as I pictured it. No, even better.',
        'I thought I\'d look for it someday when I had time.',
        'This belongs in the cabinet with the lock.',
        'You remembered my wish. I\'m almost embarrassed.',
        'Today is... a very good day. Thank you.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift is ready. Please pick it up.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'There you are. Hold it steady on your way.',
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, I spent three days picking your gift. Stay and look!',
        'Forget the map for a second. Here\'s your gift.',
        'Come on over! Guess what I picked for you.',
        'I can\'t keep taking gifts and keep my pride. Here, my turn.',
        'Your gift\'s ready! I want to see you open it.',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, good timing! Help me figure out this road.',
        'Guess how wide the north slope is. Go on, guess!',
        'What are you doing with that land? Tell me so I can help.',
        'Talked with the neighbors for ages yesterday. Learned a lot.',
        'The wind curled this map again. Hold a corner for me.',
        'What\'ve you been up to? Haven\'t seen you in days.',
        'I have an idea. Hear it before you shake your head.',
        'My legs are worn out and the west slope still isn\'t surveyed.',
        'Nice outfit! Where\'d you buy it?',
        'Don\'t just nod. What do you actually think?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hey, for me? I\'ve got to open it in front of you.',
        'You don\'t say much, but you sure think of me.',
        'Thanks! I\'m telling everyone I see today.',
        'Good pick. Better than what that last shop had.',
        'I was about to show you a map! You beat me to it.',
        'Mm-hmm, good taste. I knew we\'d get along.',
        'For me? All right, I\'ll take it with a clear conscience.',
        'This is good. I was just missing... yep, this.',
        'Thanks! Next time, a drink\'s on me.',
        'Hang on, I need space. Maps everywhere.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow! How\'d you know? I only mentioned it once!',
        'That\'s it! I\'ve wanted it for ages. You\'re good!',
        'Wait, wait. Let me see... yes, that\'s the one!',
        'Well, there goes the speech I had ready.',
        'I owe you big time. Remember that!',
        'I was going to look next month. You beat me to it.',
        'You were listening? I thought it went right past you.',
        'Hold still. I want to remember this. ...Okay, thanks!',
        'I\'m showing this off to everyone today. Don\'t stop me.',
        'You win. Now, which patch of land should we look at?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Gift picked. Come admire my taste.',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Well? I picked a good one, didn\'t I?',
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Wait, wait! I still have your gift!',
        'Hurry! Your gift\'s behind the hay!',
        'The lamb\'s watching your gift. Come get it!',
        'My turn! No arguing, take it!',
        'Your gift\'s ready! I can\'t hold it one-handed. Help!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here! Look, the lamb stood up on its own today!',
        'Shh! This one just fell asleep. Keep it down.',
        'I was up at four. They were all crying for breakfast!',
        'You\'ve got bits of hay on you. Just came from the field?',
        'Pet it! Gently, that\'s it. Stroke down its back.',
        'We have two more today! Want to help name them?',
        'My apron! I just changed it and they chewed the corner.',
        'Lambs or calves? You can\'t say both!',
        'It called out to you! That\'s how it says hello.',
        'A chick escaped yesterday. I\'m worn out from chasing it!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me?! Can I open it now? Right now?',
        'Thanks! Look, little lamb, I got a gift!',
        'Hee hee! Can you tell how happy I am?',
        'Let me set the lamb down... It won\'t budge. Put it here!',
        'Oh, that\'s pretty! Where did you get it?',
        'I was feeling a little low today. Not anymore!',
        'Thank you! When the lamb grows up, you\'ll see it first!',
        'Oh, and I don\'t have anything for you...',
        'This goes by my bed! No, right by the sheep pen!',
        'Got it! What a great day!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aah! It\'s the one! Right?',
        'How did you find it? I\'ve been looking forever!',
        'I\'m going to cry... No, the lamb\'s watching.',
        'You remembered after I said it once? You\'re so sweet!',
        'Wait, I have to jump... Okay! Thank you!',
        'Look, little lamb! My wish came true!',
        'Can I hug you? It\'s okay, I\'ll hug the lamb!',
        'Oh my gosh! I\'m never getting to sleep tonight!',
        'I thought I\'d have to save forever to buy one...',
        'It\'s the best thing I\'ve gotten all year!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift! Come get it!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Do you like it? Do you?',
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift\'s hanging in the barn. Get it when you\'re by.',
        'I set a gift aside for you. No rush, any day works.',
        'Hey, you haven\'t claimed your gift, right? I\'ve got it.',
        'I still use your last gift. My turn now. Come by.',
        'Your gift\'s ready. Give me a shout when you get here.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey there. Sit anywhere. The hay\'s soft.',
        'Old Yellow had two troughs today. What an appetite!',
        'Hold this gate for me? The hinge is loose again.',
        'Hot day. Critters are all lying down. I\'d like to join \'em.',
        'Had lunch? I\'ve got a baked potato to share.',
        'Braided this rein myself. Soft, right? Feel it.',
        'Just brushed this one. It was grunting with pleasure.',
        'No hurry. Take your time. I\'m listening.',
        'I checked the barn three times in the rain. No leaks.',
        'See that one? Always squeezes to the edge. Stubborn.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ha, you brought me something? You didn\'t have to.',
        'Let me wipe my hands. They smell like feed.',
        'That\'s a good one. Thanks, thanks.',
        'I never know what to say to gifts. I\'m just happy.',
        'Look, even the cow came over to see. Ha!',
        'I\'ll hang it in the barn where I can see it every day.',
        'Aw, I just feed the animals. This is too much.',
        'All right, I\'ll take it. Baked potatoes on me next time.',
        'Practical. I like it.',
        'Thanks. Don\'t stand there. Sit a spell.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ha ha ha! Now this is good!',
        'Who told you I wanted this?',
        'I was just mumbling and you took it seriously!',
        'Look at me, grinning like a fool.',
        'I was going to check the market after harvest.',
        'I\'ll give the critters extra feed tonight to celebrate.',
        'You\'re a good friend, you know that?',
        'I have to show Old Yellow. It\'ll be happy too.',
        'Never was good with words, but... this is great!',
        'You took care of my little wish. Thank you.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift. Come by when you\'re close.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Take it easy on the way home.',
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I left your gift in the shed by the field.',
        'Your gift\'s ready. See the new seedlings when you come.',
        'My turn to give. Let\'s open it when you get here, okay?',
        'I\'ve had your gift here. Come by whenever.',
        'I took a while to decide. Come see what I picked.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here. Watch your step. This row just sprouted.',
        'Look at this leaf. Yesterday it curled. Today it opened.',
        'The dew hasn\'t dried. Your shoes will get wet.',
        'The third row is shorter. I wonder if it\'s the soil.',
        'These are going yellow... Go ahead, I\'ll check later.',
        'Good sun today. The seedlings are standing taller.',
        'Crouch down. You can see the new roots from here.',
        'Bugs came by last night. See the bites in the leaves?',
        'Forty-two came up here. Still waiting on three.',
        'Wind makes waves through the wheat. Can you hear it?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Wait, my hands are muddy.',
        'Thank you. It\'s... been a while since I got a gift.',
        'I\'ll look closely at home. I don\'t want to get dirt on it.',
        'It\'s lovely. The same color as the new flowers.',
        'Thanks. The seedlings grew well today too. Two good things.',
        'Did you take a long time picking it out?',
        'I\'ll put it on the windowsill so I can see it every day.',
        'Oh... what do I say? Thank you.',
        'I thought today would just be another day with seedlings.',
        'I\'m glad you remembered to come see me.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '...That\'s it. I\'d know it anywhere.',
        'I mentioned it once out by the field.',
        'One second. Let me look... It really is.',
        'I\'ve wanted it so long I stopped letting myself think of it.',
        'I... don\'t know what to say. My eyes sting a little.',
        'You remembered. You really remembered.',
        'I\'ll look at it every day, like I do the seedlings.',
        'Thank you. Best day of the season.',
        'I was going to wait until after harvest to look for it.',
        'My heart\'s beating a little fast holding it.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s in the shed. Remember to pick it up.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Here, take it. Have a close look when you get back.',
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'I got you a gift. Cheap and useful.',
        'Come get your gift. Don\'t let it spoil.',
        'Gift\'s by the seed basket. Take it when you pass.',
        'I got you something in return. Here.',
        'It\'s ready. Come get it.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here. Watch your step. Don\'t tread on seeds.',
        'Hoe handle\'s loose again. I\'ll wind cord around it.',
        'Dropped a handful of seeds in the ditch. Took ages to pick up.',
        'New basket? No. A patch gives this one three more years.',
        'That cuff could use a stitch.',
        'I saved these seeds last year. Better than store-bought.',
        'Got something to say? Go on. Otherwise, sit a bit.',
        'Don\'t toss that rag. It\'ll clean a hoe.',
        'Rain\'s coming. I\'d better bring the seeds in.',
        'Don\'t toss that steamed bun. I\'ll feed it to the chickens.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Why spend the money? ...Fine, I\'ll take it.',
        'Mm. Thanks.',
        'It\'s sturdy. It\'ll last a good while.',
        'I\'ll put it to use. No dust on this one.',
        'Keep the paper. I\'ll wrap seeds in it.',
        'Spent too much, didn\'t you? ...Just this once.',
        'It\'s good. I\'ll keep it.',
        'Thanks. I\'m no good at pretty words.',
        'Hm. Better than what I\'d buy myself.',
        'Put it in the seed basket. It\'s dry there.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I looked at this a few times. Couldn\'t bring myself to buy it.',
        'How\'d you know? I only muttered about it once.',
        'Hm. ...Mm. Good. Thanks.',
        'I thought I\'d save up till next year.',
        'How much did this cost? ...Never mind.',
        'Your memory\'s better than mine.',
        'I\'ll wrap it in cloth to keep it from getting knocked up.',
        'Heh... now this makes me happy.',
        'I can stop thinking about it now. Thank you.',
        'I\'ll use it for the rest of my life.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift. Come get it.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Take it. Don\'t lose it.',
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '...A gift. For you.',
        'Come. I have something.',
        'Your gift. Under the lamp.',
        '...Take it.',
        'Waiting for you. With a gift.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '...Mm.',
        'Lamp\'s lit.',
        'Inside. Just checked.',
        '...You\'re here.',
        'Water running today.',
        'Helmet strap. Tighten it.',
        '...The rocks are making noise.',
        'Sit.',
        '...Changed the wick.',
        'You\'ve got dust on your face.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '...For me?',
        '...Mm. Thanks.',
        'I\'ll take it.',
        '...Good.',
        'By the lamp.',
        '...Very pretty.',
        'Thanks. ...Really.',
        '...I\'ll keep it.',
        'Mm. I like it.',
        '...Next time, I\'ll show you some crystals.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '...!',
        'This. ...It\'s this one.',
        '...You remembered.',
        'Wanted this. A long time.',
        '...Let me look awhile.',
        '...Thanks. Thank you.',
        'Look again under the lamp.',
        '...I like it. Very much.',
        'I... can\'t say it.',
        '...I\'ll remember today.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '...Gift. Come get it.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '...Mm. Hold it tight.',
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift\'s on the second shelf. Take it on your way down.',
        'I have a gift for you. See me when you come back up.',
        'Your gift\'s ready. Pick it up before the end of shift.',
        'I have a gift for you too. Come and I\'ll hand it over.',
        'Your gift\'s in the lamp room. Door\'s unlocked.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Heading down? Put your helmet on first.',
        'Tunnel three was leaking. I sealed it. Stay out of there.',
        'I just refilled the oil. Enough for the day.',
        'You put the tools back in the right place. Good work.',
        'Track section seven was loose. I just tightened it.',
        'It\'s windy at the entrance. Come inside to talk.',
        'Two more carts than yesterday. Not bad.',
        'I\'ve finished my checks. Taking a break. Have a seat.',
        'Sleeping well lately? You look tired.',
        'The lantern glass is cracked. I\'ll replace it this afternoon.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Thanks. Let me hang up the lantern first.',
        'I have it. Good workmanship.',
        'Thanks. I\'ll leave it in the lamp room to keep it safe.',
        'Didn\'t expect that. ...Thank you.',
        'I can use this. Much appreciated.',
        'You didn\'t need to spend anything. I do like it.',
        'Thanks. I\'ll look at it closely after work.',
        'Good choice. You have a good eye.',
        'I\'ll keep it. Next time you\'re underground, I\'ll walk with you.',
        'Thank you. I\'m rarely on anyone\'s mind.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'This is... the one I mentioned. You remembered.',
        'I couldn\'t find it in two months. Thank you.',
        'One moment. I need a little time. ...All right.',
        'I\'m rarely this happy. Today\'s an exception.',
        'Just as I\'d imagined. Well made, too.',
        'You went out of your way to find it? I owe you a proper thanks.',
        '...I thought no one would remember.',
        'First thing after shift, I\'m taking this out to look at it.',
        'Let me see it under the lamp. ...It\'s right.',
        'Honestly, I feel like laughing a little.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s in the lamp room. Pick it up before you leave.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'There. Hold it steady.',
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey! Your gift\'s here, and it\'s better than your last one!',
        'I picked your gift. Come get it. You\'re going to like it!',
        'My turn to give first. See if you can beat me next time!',
        'Stop! You forgot your gift!',
        'Your gift\'s by the net cage. Hurry, before a gull grabs it!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'I hauled six nets today. Guess how many more than yesterday?',
        'Hey, bet I can name this fish before you can.',
        'I\'ve got it! That net\'s too heavy for you.',
        'That old guy to the east beat me yesterday. Got him back today!',
        'Rough waves. Keep your footing or I\'ll laugh when you fall in.',
        'Look at these rope marks! Badges of honor, ha!',
        'Good timing. Help me pull this line!',
        'The fish are especially fat today. You\'ll see.',
        'I swam two laps this morning. Could you?',
        'Who tied the boat up crooked? ...Oh, me. Ha ha.',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Great! I\'ll take it!',
        'Ha! You\'re pretty good at picking gifts.',
        'Thanks! You win this round.',
        'This is good! I\'m going to show the crew.',
        'A surprise gift? You\'ve left me speechless.',
        'Got it! I\'ll get you something better next time.',
        'Fine, you\'ve got good taste. I\'ll admit it.',
        'Thanks! My hands are wet. Stick it in my pocket.',
        'You\'re going to make me blush... Gotcha! Ha!',
        'Very nice. I like it!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'That\'s it! How\'d you find it?',
        'Ha ha ha! I lose. You found it first!',
        'Hold on, I have to yell. THIS IS GREAT!',
        'I searched all season and came up empty. Well done!',
        'I give up. You\'re better at gifts than I am!',
        'I\'m not crying! It\'s the sea wind!',
        'You remembered? From that time I yelled about wanting it?',
        'All right! It\'s on me today. Nobody argue!',
        'I\'m hanging this on my bow for the whole dock to see!',
        'Thank you! ...I really don\'t have words this time.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift. Hurry up and get it!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hold on tight! If you like it, say it loud!',
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Come claim your gift before I give it to the fish.',
        'Come get your gift. My oar can barely hold it up.',
        'Your gift\'s below deck. Don\'t worry, it\'s dry.',
        'Quit hiding. The gift\'s for you. It won\'t bite.',
        'Hey, your gift\'s sunning itself over here.',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, you\'re here. The fish are lazier than me today.',
        'The crew bet you wouldn\'t come today. I won.',
        'Watch the oar! ...Didn\'t hit you? Good.',
        'The wind almost blew me back to shore. Ha!',
        'See that sail? My crewmate spent days on it. Nice, right?',
        'Want to hear a joke? ...Nah, told you yesterday.',
        'Fish on! ...Oh, just weeds.',
        'Learned that knot yet? Give me your hand. One more time.',
        'The crew saved me half a flatbread. Good folks.',
        'Got a tan, huh? Me too. We match.',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hey, for me? Must\'ve stepped out on the right foot today.',
        'Thanks, thanks. I go soft when people are kind to me.',
        'I\'ll put the oar down and take it in both hands. Properly.',
        'Nice. Beats the old boot I caught last time.',
        'Thanks. No jokes this time. ...I mean it.',
        'I\'ll keep your gift in the cabin where I can see it every day.',
        'Hey, crew! Look what I got!',
        'Ha! Thought you wanted to borrow money.',
        'Okay, I\'ll take it. Thank you.',
        'I owe you a bowl of fish soup. Put it on my tab.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'No way. Is that it? Where\'d you get it?',
        'Oh, now I really don\'t know what to say.',
        'I\'m... usually a lot quicker with words...',
        'I talked about this so much the crew got sick of it.',
        'Quick, let me see... It\'s real!',
        'Fish soup\'s on me tonight! Whole dock\'s invited!',
        'You\'re going to make me cry, and it\'s windy enough out here.',
        'I\'ll hang it on the bow for luck.',
        'All right, seriously for once. Thank you.',
        'Look, I\'m grinning so hard I nearly dropped the oar.',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s below deck. Remember to come get it.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hold it tight. Don\'t drop it in the water.',
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift! On the bench! Take it!',
        'Come get your gift. I\'ve got another batch to watch.',
        'Gift\'s ready. Two steps. Come get it.',
        'Your gift. I measured it. Perfect fit.',
        'Hey, your gift! Don\'t make me chase you down.',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here? Let me measure this... Okay, go.',
        'Machine two jammed again. Took it apart twice.',
        'Wait, this is off. Short by two marks.',
        'Quick, what\'s up? I\'ve got three jobs going.',
        'Who took my calipers? They didn\'t put them back!',
        'See this tooth? Worn flat. Needs replacing.',
        'Ha, almost pinched my hand. That was close.',
        'Lunch? Not yet. After I finish.',
        'See this nut? It\'s loose.',
        'Good timing. Hold this board for me.',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Great, thanks!',
        'My hands are oily. Set it there. I\'ll get it in a bit.',
        'Nice. Pretty useful.',
        'Thanks! I\'m opening it right now.',
        'Hm. Pretty. Good. Thanks.',
        'How\'d you know I needed one?',
        'Thanks. Next time I\'ll show you how to adjust the gears.',
        'I\'ll take it. Don\'t just stand there. Help me out.',
        'Ha, a gift too? You didn\'t need to.',
        'It\'s safest in my toolbox.',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'That\'s it! I measured, and that\'s exactly the right size!',
        'How\'d you know? I only mentioned it once!',
        'Wait, let me wipe my hands... Okay, hand it over!',
        'Wow, great! I\'ve wanted one for ages!',
        'I was wrong. Thought you weren\'t listening.',
        'All right, stop work for five minutes!',
        'Thanks, thanks! That saves me a trip!',
        'I don\'t know what to do with my hands. Ha!',
        'Okay, you\'re good. I admit it.',
        'I\'m using it tonight!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Gift\'s ready. Come get it!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Good. Next!',
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift\'s done. Pick it up when you have time.',
        'I left a gift for you right on the bench.',
        'Gift\'s ready. No hurry, take your time.',
        'Take your gift with you when you come by.',
        'I have a gift for you. I\'ll wait.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here. Sit while I finish this strike.',
        'See the gap? Two more taps will close it.',
        'Don\'t rush this step. Take your time watching.',
        'The wood\'s damp. I\'ll let it dry before using it.',
        'Want to learn? Start with your grip. Relax your hand.',
        'Mm, this piece went wrong. It\'s fine. Start again.',
        'I sharpened the blade this morning. Much smoother now.',
        'Hear the dull sound? It\'s not seated yet.',
        'I made this tenon three times before I was satisfied.',
        'Take a break if you\'re tired. I\'ve got tea.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Thank you. Let me set down my mallet.',
        'Fine work. Made by hand, was it?',
        'Thank you. I\'ll use it often.',
        'You pick things with care. I like it.',
        'One moment. Let me brush off the sawdust.',
        'Thanks. ...I don\'t get gifts often. I\'m not sure what to say.',
        'I\'ll set it where I can see it by the bench.',
        'Mm. Good thing. Thanks.',
        'You came all this way? Have a seat and rest.',
        'I\'ll take it. Next time I\'ll make you something.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'That\'s... the one I mentioned. You remembered.',
        'I\'ve wanted this a long time. ...Thank you.',
        'One moment. Let me take a good look.',
        'Good workmanship. I could tell at a glance.',
        'I thought I\'d have to save up for it.',
        '...I don\'t quite know what to say.',
        'Let\'s set today\'s work aside a moment.',
        'How\'d you find it? That must\'ve taken some doing.',
        'I\'ll always keep it.',
        'This feels even better than finishing a fine piece of work.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s on the bench. Come get it.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Take it. Careful not to bump it.',
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Gift\'s wrapped. All clean. Go ahead and take it.',
        'I\'ve got a gift for you. Wipe your hands first.',
        'Your gift\'s on the top shelf. No dust on it.',
        'I have a gift for you. Come pick it up.',
        'Your gift\'s under the cover. Lift it when you get here.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Stay there. Don\'t get too close to the stove.',
        'Just wiped it. Look how it shines.',
        'Today\'s batch is clean. A rare thing.',
        'You\'ve got dust on your sleeve. ...Don\'t shake it off here.',
        'My goggles fogged up again. One moment.',
        'The morning batch was cloudy. I poured it out.',
        'Mm. Need something?',
        'Hands washed? Then come look.',
        'Clear color, see? I\'m pleased with it.',
        'Time for a new rag. This one won\'t wash white.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? ...Neatly wrapped. Thank you.',
        'Mm. I like this.',
        'Thanks. It\'ll go in the dust-free cabinet.',
        'One moment. I\'ll take my gloves off.',
        'Did you pick it? Not bad.',
        'Thank you. I\'m not good at saying much else.',
        'Lovely color. Very pure.',
        'Closer, please. ...Mm, no flaws.',
        '...Mm, I really like it.',
        'Thanks. Next time, I\'ll show you a batch coming out.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'This is... the one I\'ve always wanted.',
        'Not a flaw in it. How did you find it?',
        'I... need to clean my hands first.',
        'This goes on the cleanest shelf.',
        'You remembered I said that?',
        'Hold it to the light. Clear, just as I imagined.',
        'Goggles... Never mind. I\'ll look without them.',
        'Did I smile? ...I may have.',
        'Nobody else is touching this one.',
        'Thank you. I\'m leaving the stove off today.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I set your gift out. Come pick it up.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hold it tight. Keep it dust-free.',
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift\'s ready. I picked it myself. It\'s a good one.',
        'Claim your gift. I checked its quality personally.',
        'Gift\'s by the filter pot. Come get it.',
        'Your gift. Take it. It\'s a good one.',
        'I\'ve prepared something for you too. Come here.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here? Good. Watch me adjust this flame.',
        'See the liquid? Is it clear? Tell me.',
        'This pot\'s better than yesterday\'s. Can you tell?',
        'Another hole in my glove. Needs mending.',
        'Someone said it was luck yesterday. Hmph.',
        'Want to learn? Hands off. Watch me do it three times.',
        'A little off on the heat, way off on the taste.',
        'I\'ve worked on this pot for weeks. Still not quite right.',
        'I figured out what you asked last time.',
        'Closer. You\'ll see the color better from here.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Hm, good stuff.',
        'Thanks. I\'ll take it.',
        'Your eye\'s getting better, ha ha.',
        'Let me take my gloves off. ...Okay, hand it here.',
        'Nice. I\'ll inspect the workmanship at home.',
        'Thank you. I can use this.',
        'Good choice. Solid workmanship.',
        'You came just to bring it? I\'ll remember that.',
        'I can tell you didn\'t pick it at random.',
        'Thanks. I\'ll teach you something new next time.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'This is... yes, that\'s it!',
        'Good! You found the genuine article!',
        'I looked everywhere. Where\'d you get it?',
        'Ha ha, good, good! Thank you!',
        'Let me see... Yeah, the quality\'s the real deal.',
        'You remembered? Good of you.',
        'I\'m in a good mood today. I\'ll teach you an extra trick.',
        'Forget the filter pot. I\'m looking at this first.',
        'I\'ll pass this down someday.',
        'Thank you. ...I\'m no good with words. That\'s all.',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s ready. Come get it.',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Take it. It\'s a good one.',
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, your gift! Rack three, second cubby.',
        'I saved your gift. Been counting the days till you came.',
        'I\'ve got your gift. Come sign for it. Kidding.',
        'I put your gift aside. It\'s separate from the stock.',
        'Get your gift before I start charging storage.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey! Looking for stock, or looking for me?',
        'Click. Crate forty-seven. Okay, go ahead.',
        'Two wagons came in. Took all morning to count.',
        'Someone claimed three crates were missing. Their count was off.',
        'What\'s that in your hand? Is it logged?',
        'Tally counter\'s stuck again. Needs oil.',
        'Guess how many crates we have. Get it right and I\'ll make tea.',
        'Ha, that look means you need a favor, huh?',
        'Don\'t lean on that stack. You knock it down, you\'re fixing it.',
        'Busy? Not too bad. What\'s up?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Sure, thanks!',
        'This stays off the books, right? Good, I\'ll keep it.',
        'Hey, you know how to get on my good side.',
        'Thanks! Let me count. One. All present.',
        'Nice. Good taste.',
        'A gift out of nowhere? Makes me wonder what you need.',
        'Received, thanks. Into my drawer it goes.',
        'You picked this? Better than I could\'ve.',
        'Thanks! You can skip the line next time.',
        'Good. I like this.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hold on. Is that... the one I mentioned?',
        'How\'d you know? I never told anyone the details!',
        'Ha! You\'re good. Didn\'t see this coming.',
        'I... forgot to click my counter...',
        'I searched the whole Warehouse for this one!',
        'Thanks, thanks! I could count another wagon today!',
        'I\'m putting this favor on the books. The big ledger.',
        'I\'m usually quick with words, but I\'ve got none right now.',
        'With an eye like that, come help me pick stock.',
        'Front and center for this one. I\'ll see it every day.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift. Come pick it up.',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Dispatch complete!',
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Um... your gift is here. W-with me.',
        'I got you a gift... if you have time.',
        'Third row, east side. I... I\'ll take you there.',
        'Um, there\'s a gift... It\'s for you.',
        'Your g-gift is ready. Please come get it.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oh... hello. Are you l-looking for something?',
        'Um... someone touched row five. I put it back.',
        'Hm... all the crates are in their places today.',
        'What are you looking for? ...I know where it is.',
        'G-good morning.',
        'This crate\'s new... I haven\'t decided where it goes.',
        'I... wasn\'t staring. I was counting.',
        'You don\'t have to whisper. I... can hear you.',
        'Someone moved the west crates... Nobody told me.',
        'It\'s... nice out today. Isn\'t it?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'F-for me? ...Thank you.',
        'Oh... I don\'t know what to say.',
        'Um... thank you.',
        'I\'ll... put it in my own cubby.',
        'This is... really pretty.',
        'Thanks... I-I don\'t get many gifts.',
        'C-can I open it now?',
        'Yes. I\'ll... set it somewhere safe.',
        'Did you... pick it just for me?',
        'Th-thank you. Am I blushing?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Is... is this the one I wanted?',
        'Y-you remembered? I only said it once...',
        'I... I... thank you. Thank you!',
        'Oh... my hands are shaking.',
        'I\'ve always wanted this, but I-I was afraid to say so...',
        'I\'ll put it in the back where nobody can find it.',
        'I... might cry. I\'m n-not sad.',
        'How\'d you know? I... can\'t speak.',
        'Thanks... It\'s the b-best thing all year.',
        'Can I... hug it? ...I meant the gift.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your g-gift\'s over here...',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'You... got it? Good.',
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift\'s ready! Guess what it is!',
        'Come get your gift! I want to see you open it.',
        'Your gift\'s on shelf three. Don\'t touch the bottles!',
        'My notebook says your gift\'s pending pickup.',
        'Your gift\'s here! Tell me if you like it!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here! Look, this bottle changed color!',
        'Why do worms come out in the rain? I\'ve wondered all morning.',
        'Wait, let me write that down... Okay, go.',
        'Group three failed again, but in such an interesting way!',
        'What\'s that smell? Is it a new crop?',
        'Shh, don\'t touch the bottle. It\'s settling.',
        'I dreamed about an experiment. Woke up and wrote it down.',
        'Would you call this color blue or purple?',
        'My notebook\'s full again. Time for another.',
        'Seen anything strange lately? Tell me!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? What is it? What is it?',
        'Wow, how did they make this? Do you know?',
        'Thanks! Can I log it? Just a line!',
        'Pretty! How did they mix that color?',
        'What made you think of giving me this?',
        'Thank you! I\'ll put it next to my notebook.',
        'Let me smell it... Oh, nice. Thanks!',
        'Wait, I need some room. Bottles all over my desk.',
        'Oh, I\'m so happy! Will you come back next time?',
        'Thanks! I\'ll see how it looks in the sunlight.',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah! That\'s it! Where did you find it?',
        'I drew it in my notebook! Look, right here!',
        'Wait, I need to calm down... I can\'t!',
        'How\'d you know I wanted that? Did I say so?',
        'This is great! I need to write it down right now!',
        'I\'m putting it right in the middle of my lab bench!',
        'I\'ve looked for this forever. Forever!',
        'Thank you! I\'m doing no experiments today!',
        'My heart\'s racing... Can I put that in my notes?',
        'Did you peek at my notes? ...No? Then you\'re amazing!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift. Come quick!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? Tell me, do you like it?',
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hm? Oh, your gift. By my notebook. Go ahead.',
        'Your gift\'s ready. ...Did I get the day right?',
        'I have a gift for you. I checked, it\'s yours.',
        'Your gift... Where did it go? Oh, here. Come get it.',
        'I prepared a gift for you. Come pick it up.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hm... oh, you\'re here. I was just thinking.',
        'A coincidence? Then why did it happen a third time?',
        'Heh, one moment. That number\'s wrong.',
        'The leaf veins fork under a magnifier. See?',
        'I overturned yesterday\'s conclusion. Just in time.',
        'Hm? What\'d you say? ...I got distracted again.',
        'I\'ve thought about this for three days. Still no answer.',
        'Do you have evidence? ...No? Then let\'s look again.',
        'I\'m on my last page with half the questions left.',
        'Have a seat. ...I mean, there\'s a chair over there.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hm? For me? ...Thank you.',
        'Heh, I almost missed it. Thank you.',
        'This... Let me see. Hm, nice.',
        'Thank you. Let me put my notebook down first.',
        'Why did you think of this? ...Never mind. Thank you.',
        'Fine workmanship. I\'ll get my magnifier.',
        'Thank you. You caught me deep in thought.',
        'I have it. ...Heh, I feel a little pleased.',
        'I can use this. Thank you.',
        'You remembered me? ...I mean, thank you for remembering.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'This... is the one I mentioned?',
        'Wait. Let me confirm... Yes, that\'s it.',
        'Heh, heh... I let out a laugh.',
        'I was planning to look after finishing my research.',
        'How did you know? I only wrote it down in my notes.',
        'I... need a moment to collect my thoughts.',
        'I\'ve waited a long time for this. Thank you.',
        'Let\'s set today\'s question aside for now.',
        'I can\'t think how to thank you. ...I really can\'t.',
        'Hm... thank you. I\'ll keep it always.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s by my notebook. Come get it.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Got it? ...Heh, good.',
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, you walked right past it. That gift has your name on it.',
        'I put the blue-tied parcel aside hours ago. Come claim it.',
        'Hands free? Here\'s your gift. Say when you\'ve got it.',
        'I remember your favorite color. Unwrap your gift and see.',
        'Here\'s your gift. I\'ll greet the customers once you\'ve got it.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'I knew those steps. You always scuff the doorstep twice.',
        'Hand here. I taught you this knot, right? ...Fine, once more.',
        'Blue tags face out so movers see them. I turned yours.',
        'That chair\'s empty. Sit. My legs ache watching you stand there.',
        'Your writing was tiny last time. Good thing I know your hand.',
        'Your shoes are soaked! Use the rag by the door before you slip.',
        'Wait, the corner\'s sharp. I\'ll fold it in... There, take it.',
        'I didn\'t peek. The seal was loose, so I pressed it down.',
        'Your knot held. ...I\'m only saying that once.',
        'You\'re back? The tea was too hot. I poured you some to cool.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Recipient: Ceri? ...Oh, me. I read that on reflex. Thanks.',
        'Thought it was a shipment. Let me take it properly.',
        'The whole town would touch it on the counter. Hand it here.',
        'Yes, I got it. Slow down. I haven\'t said thank you yet.',
        'You came all this way with this? Come in and have some water.',
        'Good eye. ...Very good. I\'m taking it home.',
        'I do like it. I just wiped the counter. Let it dry first.',
        'You picked it? No wonder it stands out. I really like it.',
        'What if I put it in my drawer? That\'s where my own things go.',
        'I\'ve got it. What\'re you smiling at? ...Well, I\'m happy too.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'That\'s it! ...Was I loud? I\'ve been looking for days!',
        'I muttered about it once at the counter. You heard that?',
        'Hand it here! Don\'t hold it so high. I\'m right here!',
        'I saved it a spot. Fine, you got me. I\'ve wanted it ages.',
        'I meant to thank you calmly. Look, my tag\'s upside down.',
        'Do I like it? Come on, isn\'t my smile obvious enough?',
        'Where\'d you find it? Was the road good? Come tell me.',
        'I\'ll put my wish slip away with your name on the back.',
        'I wouldn\'t trade it. You picked it for me. Enough said.',
        'My very favorite. Thank you. ...I\'ll gladly say it again.',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I saved that gift for you. Take it so I can stop fretting.',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'One pull opens it. ...Tell me if you like it.',
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Come by before you leave. I promised you a return gift.',
        'Your gift\'s sealed. I put your name on it.',
        'Your gift\'s under the counter. I\'ll hand it over when you come.',
        'I never forgot the gift you gave me. This one\'s in return.',
        'Your gift\'s ready. Come whenever you have time. I\'ll wait.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here. Sit, I saved you a chair.',
        'Take your time. I\'ll keep the order folder open.',
        'A lady talked half an hour and ordered one bag of salt.',
        'Rain\'s coming. I\'ll check the cover ties again.',
        'Water blurred this order. I\'ll check with the customer.',
        'Yesterday\'s shipment arrived on time. I\'m relieved.',
        'Go ahead. I\'m listening.',
        'A boy\'s parcel was late, so I waited with him.',
        'You\'re quiet today. Are you tired?',
        'We\'re out of sealing wax. I\'ll get more this afternoon.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? ...Thank you. Let me put my folder down.',
        'I thought you came to place an order. Thank you.',
        'Mm. I\'ll take it.',
        'Thank you. I\'ll set it on my windowsill.',
        'You wrapped it carefully. I\'ll be just as careful opening it.',
        'Thanks for coming out here. Sit a bit before you go.',
        'Thank you. ...I\'ll probably be smiling all the way home.',
        'This is good. Thank you.',
        'You picked this? ...I really like it.',
        'Thank you. I\'ll remember it came from you.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'This... how did you...',
        'What... what was I going to say?',
        'That\'s it. ...I\'ve waited a long time.',
        'I... I\'m at a loss for words.',
        'I only mentioned it once. You remembered.',
        'I never got what I wished for as a kid. This time... I did.',
        'Thank you. I... thank you.',
        'Let me look at it a moment. Just a moment.',
        'I need to sit down. ...You sit too.',
        'I\'ll be a little slower with today\'s orders.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I sealed your gift. Come get it when you can.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'It\'s in your hands now. ...That\'s good.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift! No charge. Go ahead, take it!',
        'Hey, I saved a gift for you. Don\'t be shy.',
        'Your gift\'s on the top shelf. That spot\'s reserved.',
        'Come get your gift! This one\'s on my dime. Ha!',
        'Your gift, all the way from the north. Here!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here! What are you looking for? Fair prices up front.',
        'This one? At cost, for you. Don\'t tell anyone.',
        'Someone tried passing off copper as silver. Do I look blind?',
        'Three days on the road wore my soles thin.',
        'Something caught your eye, huh? Tell me!',
        'Rain up north pushed prices up on a lot of stock.',
        'Want to haggle? Sure, make an offer.',
        'Come sit a spell. I\'m giving my feet a rest.',
        'Feel that cloth. Good stuff, honest.',
        'I opened early and I\'ve already made three sales!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Don\'t owe you change, do I?',
        'Thanks! You\'re generous. I like that.',
        'Good stuff! This isn\'t going on the shelf.',
        'Hey, that\'s better than what\'s on my shelf.',
        'I\'ll take it! I\'ll round down for you next time.',
        'Thanks! I needed this. How\'d you know?',
        'Ha, a surprise gift? Better make sure it\'s real.',
        'All right, I\'m keeping this one. It\'s off the market.',
        'Thanks. This trip was worth it.',
        'You\'ve got a good eye. Come help me buy stock sometime.',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Wow, that\'s it! Where\'d you find it?',
        'I came up empty in three different towns!',
        'Well, look at you, outshopping a merchant!',
        'Let me see... Genuine! It\'s the real thing!',
        'No amount of money could buy this off me!',
        'Ha ha ha! Shop\'s closed for the day!',
        'You... you really caught me off guard this time.',
        'You remembered what I said? I nearly forgot myself!',
        'All right, you\'re a friend for keeps.',
        'Thanks! I\'ll pack it safe so it survives the road.',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'I\'ve got your gift. Come pick it up!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hold it tight! No charge, promise!',
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Your gift\'s weighed out. Plenty there. Come get it.',
        'I\'ve got a gift for you. Free, no haggling needed.',
        'Your gift\'s in the crate, under my scale.',
        'Come get your gift before I decide to keep it.',
        'Your gift\'s ready. Take it whenever you pass by.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'You\'re here. Just polished the scale. Look at it shine.',
        'Nice weather. Business is... so-so. Ha.',
        'Ever weigh yourself? ...Just kidding.',
        'I got caught in the rain. Hid under a tree with my scale.',
        'Interested in that one? No rush. Look it over.',
        'Have a seat. I\'ve got tea, though it\'s cold.',
        'Someone offered fake weights yesterday. I showed him out.',
        'I\'ve had this scale ten years. It\'s more reliable than I am.',
        'What do you want to know? I\'ll tell you what I can.',
        'Back again, huh? Miss me or my stock?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'For me? Better weigh it... Kidding. Thank you.',
        'Good stuff. Thanks.',
        'A gift? That\'s rare enough to stun my scale.',
        'Thanks. Bottom of the crate, off the market.',
        'Good pick. You\'ve got a merchant\'s eye.',
        'I\'ll take it. I\'ll have hot tea ready for you next time.',
        'Thank you. ...No joke this time.',
        'Now I owe you a favor. All right, I owe you.',
        'Nice. Just the right weight.',
        'Thanks. I\'ll take it on the road with me.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ha... this one. Where\'d you find it?',
        'I looked for years. You found it just like that.',
        'I\'ve usually got plenty to say. Not today.',
        'I should weigh it... No, I can\'t set it down.',
        'Thank you. ...Give me a moment.',
        'I was going to look on my next trip south.',
        'You remembered that offhand thing I said?',
        'Good, good. A drink\'s on me today.',
        'I\'ll hang it by the scale and see it every day.',
        'All right, you win. I\'m speechless.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Your gift\'s in the crate. Come get it.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hold on tight. It\'s got some weight.',
    },
  },
};
