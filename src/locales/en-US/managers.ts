// 英文（美国用语，面向所有英语用户）语言包：管理员页与资料：各角色的称号、男女两套外观的名字与简介，管理员横幅按钮、管理员资料弹窗、送礼、全员送礼与回礼结果弹窗的界面文字。
// 对白台词见 dialogue.js；帮助与引导正文见 help.js。
// 上限按 320 逻辑像素竖屏计算：弹窗内容宽约 280px；资料卡头像占 34%，右侧文字区宽约 170px。
export default {
  roles: {
    robot: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Night Shift Robot',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kernel',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Relief unit CS-01. Apron seeds calibrate her scale. She takes the night log and files gifts privately.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Gauge',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Relief unit CS-02. He listens to gears, logs faults at handoff, and keeps gifts in a belt pouch.',
      },
    },
    tasks: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Task Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Luffy',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Every Manor request crosses her desk. Her stack is in order and she can spot a queue jumper at a glance.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Vino',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'His ledger never leaves his hand. Every request gets a name and a time in print-neat writing.',
      },
    },
    estate: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Manor Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Serla',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'She keeps the Manor keys and maps and spots tired or mistreated workers before anyone else.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Filo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'He carries survey maps everywhere. Ask for his opinion or wait for him to come over and give it.',
      },
    },
    livestock: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Livestock Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Mira',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Always carrying a lamb and full of things to say, she runs over the moment a young animal sneezes.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Tapper',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'He coils a soft rein through his hands and speaks slowly. Seeing the animals eat well makes him happy.',
      },
    },
    field: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Field Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Leaf',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'She spends hours watching seedlings. If a leaf curls at the edge, she\'s the first to know.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rico',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'His seed basket has three patches. He\'ll stop to pick up even one seed off the ground.',
      },
    },
    mine: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Mine Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Norr',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Lamp in hand and quiet as a tunnel echo, she walks the mine before every shift.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Samu',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'He tests the tracks by lantern before heading down. He says little, but finishes every thought.',
      },
    },
    fish: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Fishery Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Tilan',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Loudest on the dock and quickest with a net. She laughs when she wins and calls for a rematch if she loses.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Borne',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'With an oar on his shoulder, he\'s quick with a joke and quicker to stand up for a crewmate.',
      },
    },
    processing: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Materials Lead',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rita',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Red ponytail tied back, fist clenched and plans in hand. Fast talk, fast work. She checks measurements first.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kofi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'He checks his work after each tap of his short mallet. Ask how it\'s done and he\'ll start from the beginning.',
      },
    },
    refining: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Workshop Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Cela',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Goggles up, rag in hand. She polishes the stove to a mirror shine before lighting it.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nord',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'In thick gloves, he watches the filter drip. He\'ll teach you if you pay close attention.',
      },
    },
    warehouse: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Warehouse Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Vesper',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Her brass counter never stops clicking. She spots the wrong line in a messy ledger at a glance.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Mion',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'He speaks softly, as if he might wake the crates. He could find any stack with his eyes closed.',
      },
    },
    research: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Research Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Futi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'A packed notebook, a row of reagents, and an afternoon of questions whenever she sees something new.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Ilo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Magnifier and notes in hand, he gets lost in thought. Say “probably” and he\'ll check again.',
      },
    },
    orders: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Order Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Ceri',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'She knows regulars by their steps. She mocks your sloppy knot, then quietly ties it tight.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Orin',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'He hears customers out and checks the rain cover ties himself before each wagon leaves.',
      },
    },
    construction: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Construction Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nia',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Her starry mallet is her wand. She spots any tilt in a beam. Praise her and she hides behind her plans.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Hermann',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'This carpenter hefts beams, sews bows for his plush bunny and dreams of a garden of pink blooms.',
      },
    },
    merchant: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Traveling Merchant',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Celine',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'She travels with a rack on her back and gives prices up front. Try a trick and she\'ll see right through it.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Loti',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'He polishes the brass scale on his belt in quiet moments. He can go from a slow joke to business in a beat.',
      },
    },
    commerce: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Commerce Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Miko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'A petite, high-energy commerce director who rings her brass bell down every street. Mistake her for a kid and she’ll stand on tiptoe to argue back.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kelo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'A gold-rimmed commerce steward glued to his pocket watch and ledger. Cool on the surface, he quietly adjusts his glasses in triumph when pricey goods sell out.',
      },
    },
    entertainment: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Entertainment Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rosa',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Hugs her starry event book with your name on every page. She smiles sweetest when guests—and you—stay.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Lucian',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'White gloves, tailcoat, and flawless manners. Before a guest even sits down, he’s already read their hand.',
      },
    },
    house: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Housing Manager',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kiko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'A fanged imp jingling keys behind doors to scare you—yet every house she picks has great light and air.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Noen',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Neat tie, one hand pocketed. Wild decor always draws a dry remark, yet every job you give him is spotless.',
      },
    },
  },
  units: {
    // 用途：金额显示，{value} 为已缩写的数字，如「1.2K 金币」｜上限：半角 6 加数字
    coins: '{value} Coins',
    // 用途：件数显示，{value} 为已缩写的数字，如「12 件」｜上限：半角 4 加数字
    pieces: '{value} pcs',
    // 用途：好感点数显示，{value} 为数字或「当前 / 上限」｜上限：半角 4 加数字
    points: '{value} pts',
    // 用途：好感等级显示，{level} 为等级数字｜上限：半角 4 加数字
    level: 'Lv. {level}',
    // 用途：好感变化，{before}、{after}、{cap} 为点数｜上限：半角 10 加数字
    affinityChange: '{before} → {after} / {cap} pts',
  },
  banner: {
    // 用途：管理员横幅右侧图标按钮的名称（图标按钮 48px，名称用于朗读与提示）｜上限：全角 5／半角 10
    info: 'Info',
    // 用途：管理员横幅与角色管理卡的送礼图标按钮名称｜上限：全角 5／半角 10
    gift: 'Gift',
    // 用途：管理员横幅、资料弹窗与角色管理卡的切换外观按钮名称｜上限：全角 5／半角 10
    switch: 'Switch',
  },
  info: {
    // 用途：管理员资料弹窗标题｜上限：全角 12／半角 22
    title: 'Manager Info',
    // 用途：资料弹窗与送礼弹窗中的好感等级行标签（行标签约 120px，15px 字）｜上限：全角 8／半角 14
    level: 'Affinity Level',
    // 用途：资料弹窗进度条下方的距下一级点数，{value} 为点数｜上限：全角 18／半角 33
    nextLevel: '{value} pts to next level',
    // 用途：资料弹窗、送礼弹窗、角色管理卡与全员送礼的今日好感行标签｜上限：全角 6／半角 11
    dailyAffinity: 'Daily Gain',
    // 用途：资料弹窗中距今日好感上限所需礼物价值的行标签｜上限：全角 8／半角 14
    toDailyCap: 'To Daily Cap',
    // 用途：资料弹窗「今天涨满还需」的值，{amount} 为金额｜上限：全角 10／半角 18
    toDailyCapValue: 'Gifts: {amount}',
    // 用途：资料弹窗回礼比例行标签｜上限：全角 8／半角 14
    returnRate: 'Return Rate',
    // 用途：资料弹窗中今日好感已满的说明（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    dailyFull: 'Daily cap met. Gifts still welcome.',
    // 用途：资料弹窗与送礼弹窗中提示需先生产才能继续提高好感（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    produceForAffinity: 'Produce more to raise affinity.',
    // 用途：资料弹窗今日心愿小标题（17px 字）｜上限：全角 12／半角 22
    wants: 'Today\'s Wish',
    // 用途：今日心愿物品行右侧的好感倍率｜上限：全角 5／半角 9
    wantBonus: '×2',
    // 用途：资料弹窗中回礼待领取但无合适物品的说明（14px 字）｜上限：全角 20／半角 36
    returnWaiting: 'Claim when a suitable item is ready.',
    // 用途：资料弹窗收回礼按钮｜上限：全角 5／半角 10
    receive: 'Claim Gift',
  },
  passive: {
    // 用途：管理员资料「岗位专长」明细首行左列标签（detailRows 单行，卡内宽约 266px，16px 字，与专长名同行）｜上限：全角 4／半角 8
    label: 'Specialty',
    // 用途：管理员资料「岗位专长」首行右列，好感满级时的专长名，{name} 为专长名（与标签同行，约 196px，16px 字）｜上限：全角 12／半角 22（含专长名）
    maxed: '{name} (Max)',
    // 用途：管理员资料专长效果行右列，当前值到下一级值，{current}、{next} 为已格式化的效果值（16px 字）｜上限：两侧各半角 6，合计半角 15
    change: '{current} → {next}',
    roles: {
      field: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Bountiful Tending',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: '+50% crop odds',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      livestock: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Attentive Care',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Livestock speed',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      fish: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Great Catch',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Double catch odds',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      mine: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Expert Prospecting',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Mining speed',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      processing: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Material Saver',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Half refund odds',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      refining: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Quality Craft',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: '+50% output odds',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      warehouse: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Stock Market Contacts',
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Stock price slots',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
      },
      merchant: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Preferred Customer',
        budget: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Stock budget',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Shelf slots',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        wanted: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: '2× request weight',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}/30',
        },
        expedition: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Expedition extras',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      orders: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Trusted Supplier',
        research: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Order RP',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        decayFloor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'High-value floor',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      research: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Notes of Inspiration',
        unlock: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Unlock chance',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        double: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: '2× quality odds',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      estate: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Estate Reputation',
        dailyCap: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Daily Affinity cap',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        startingCoins: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'New-run Coins',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      tasks: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Efficient Planning',
        step: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Per 100 Capsules',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}s',
        },
      },
      construction: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Thrifty Builder',
        line: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'New line cost',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-{value}%',
        },
        decor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Decor cost',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-{value}%',
        },
      },
      commerce: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Sharp Pricing',
        markup: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Shop price bonus',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的两位小数｜上限：半角 8（含数字）
          value: '+{value}×',
        },
      },
      entertainment: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Full House',
        income: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Venue income',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      house: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Homely Touch',
        capsules: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Gift capsule cap',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      robot: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Precision Shift',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Night (22–6) speed',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
    },
  },
  returns: {
    // 用途：领取回礼后的结果弹窗标题｜上限：全角 12／半角 22
    title: 'Gift Received',
    // 用途：回礼结果列表中时空胶囊行的名称｜上限：全角 10／半角 18
    capsule: 'Time Capsules',
  },
  gift: {
    // 用途：送礼弹窗标题｜上限：全角 12／半角 22
    title: 'Give Gift',
    // 用途：送礼数量弹窗标题，{item} 为物品名｜上限：全角 12／半角 22（含物品名）
    quantityTitle: 'Give {item}',
    // 用途：送礼弹窗顶部共享礼物额度行标签｜上限：全角 10／半角 18
    remaining: 'Gift Budget Left',
    // 用途：送礼与数量弹窗中好感进度说明，{progress}、{target} 为点数｜上限：全角 18／半角 33
    levelProgress: 'Next level: {progress} / {target} pts',
    // 用途：送礼额度用完时的说明（14px 字）｜上限：全角 20／半角 36
    noAllowance: 'Sell stock to give more gifts.',
    // 用途：额度用完时从仓库管理员打开的按钮｜上限：全角 6／半角 12
    backToWarehouse: 'Warehouse',
    // 用途：额度用完时从其他管理员打开的按钮｜上限：全角 6／半角 12
    goWarehouse: 'To Warehouse',
    // 用途：送礼弹窗中没有库存时的空状态｜上限：全角 18／半角 33
    noStock: 'No gifts in stock.',
    // 用途：送礼弹窗筛选后无物品时的空状态｜上限：全角 18／半角 33
    noMatch: 'No items match.',
    // 用途：送礼弹窗分类筛选按钮（四个并排，每格约 66px，14px 字）｜上限：全角 4／半角 8
    types: { all: 'All', raw: 'Raw', processed: 'Refined', product: 'Goods' },
    // 用途：礼物列表行状态，{pieces} 为件数｜上限：全角 10／半角 18
    available: '{pieces} in stock',
    // 用途：礼物列表行状态后缀，物品为今日心愿时追加｜上限：全角 5／半角 9
    wishSuffix: ' · Wish',
    // 用途：心愿标记文字（红色强调）；须与 wishSuffix 中的心愿字样一致｜上限：全角 4／半角 8
    wish: 'Wish',
    // 用途：送礼弹窗中部分物品超出额度的说明｜上限：全角 20／半角 36
    overLimitSome: 'Other items exceed the gift budget.',
    // 用途：送礼弹窗中全部物品超出额度的说明｜上限：全角 20／半角 36
    overLimitAll: 'Gift budget too low.',
    // 用途：数量按钮不可用原因：今日额度已用完｜上限：全角 18／半角 33
    reasonDone: 'Gift limit reached today',
    // 用途：数量按钮不可用原因：物品没有存货｜上限：全角 18／半角 33
    reasonNoStock: 'This gift is out of stock',
    // 用途：数量按钮不可用原因：剩余额度不足一件｜上限：全角 18／半角 33
    reasonNoBudget: 'This gift exceeds the budget',
    // 用途：确认送礼不可用原因：超出可送数量｜上限：全角 18／半角 33
    reasonTooMany: 'Over today\'s gift quantity limit',
    // 用途：数量弹窗中今日心愿提示（14px 字）｜上限：全角 16／半角 30
    wantLine: 'Today\'s Wish · Affinity ×2',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset25: '25%',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset50: '50%',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：全角 4／半角 5
    preset100: '100%',
    // 用途：数量弹窗明细行：礼物价值｜上限：全角 6／半角 11
    value: 'Gift Value',
    // 用途：数量弹窗明细行：增加好感｜上限：全角 6／半角 11
    gain: 'Affinity +',
    // 用途：增加好感的值，{value} 为点数｜上限：半角 10
    gainValue: '+{value} pts',
    // 用途：增加好感值后缀，达到今日上限时追加（红色）｜上限：全角 8／半角 14
    atDailyCap: '(Cap reached)',
    // 用途：数量弹窗明细行：明日回礼｜上限：全角 6／半角 11
    tomorrowReturn: 'Next Gift',
    // 用途：报价无效时的最多可送件数说明，{pieces} 为件数｜上限：全角 20／半角 36
    maximum: 'You can give up to {pieces}.',
    // 用途：报价变化后的提示｜上限：全角 20／半角 36
    revised: 'Price changed. Review before giving.',
    // 用途：数量弹窗按钮：返回物品列表｜上限：全角 6／半角 12
    reselect: 'Change Item',
    // 用途：数量弹窗按钮：报价变化时先核对｜上限：全角 6／半角 12
    check: 'Review Price',
    // 用途：数量弹窗与全员送礼的确认按钮｜上限：全角 6／半角 12
    confirm: 'Confirm Gift',
  },
  directory: {
    // 用途：角色管理卡中好感等级，{level} 为等级数字（15px 字，文字区约 160px）｜上限：全角 10／半角 18
    level: 'Affinity Lv. {level}',
    // 用途：角色管理卡资料按钮｜上限：全角 3／半角 6
    info: 'Info',
    // 用途：角色管理页底部全员收礼按钮（两个并排，每个约 140px）｜上限：全角 6／半角 12
    receiveAll: 'Claim All',
    // 用途：全员收礼不可用原因｜上限：全角 18／半角 33
    noReturns: 'No gifts to claim',
    // 用途：角色管理页底部全员送礼按钮与全员送礼弹窗标题｜上限：全角 6／半角 12
    giftAll: 'Gift All',
    // 用途：全员送礼不可用原因：仓库没有可送物品｜上限：全角 18／半角 33
    nothingToGive: 'No gifts in the Warehouse',
  },
  giftAll: {
    // 用途：全员送礼弹窗顶部礼物总值行标签｜上限：全角 14／半角 26
    total: 'Gift Value / Budget Left',
    // 用途：全员送礼平均分配开关｜上限：全角 8／半角 14
    even: 'Split Evenly',
    // 用途：全员送礼模式筛选按钮（两个并排，每个约 135px）｜上限：全角 8／半角 15
    modes: { cap: 'Fill Daily Cap', all: 'Use Full Budget' },
    // 用途：全员送礼计划因条件变化重算后的提示｜上限：全角 20／半角 36
    changed: 'Conditions changed. Confirm again.',
    // 用途：全员送礼卡片副标题，{change} 为好感变化｜上限：全角 18／半角 33（含数字）
    dailyAffinity: 'Daily Gain {change}',
    // 用途：全员送礼卡片与单人弹窗中未安排礼物的说明，以及单人弹窗清空按钮｜上限：全角 6／半角 12
    skip: 'Skip',
    // 用途：全员送礼确认不可用原因｜上限：全角 18／半角 33
    pickFirst: 'Choose a gift first',
    // 用途：单人礼物弹窗中添加礼物小标题（17px 字）｜上限：全角 12／半角 22
    add: 'Add Gift',
    // 用途：单人礼物弹窗完成按钮｜上限：全角 6／半角 12
    done: 'Done',
  },
};
