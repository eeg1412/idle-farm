// 法国标准法语，覆盖 fr。
// 对白台词见 dialogue.js；帮助与引导正文见 help.js。
// 上限按 320 逻辑像素竖屏计算：弹窗内容宽约 280px；资料卡头像占 34%，右侧文字区宽约 170px。
export default {
  roles: {
    robot: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Robot de nuit",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Sui",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Robot CS-01. Elle calibre sa balance avec les sachets de son tablier et reprend les registres chaque soir. Elle archive ses cadeaux à part.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Heng",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Robot CS-02. Il écoute les vibrations des engrenages avec son panneau de diagnostic et note chaque anomalie à la relève. Sa sacoche a une poche pour les cadeaux.",
      },
    },
    tasks: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable des tâches",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Loufé",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Toutes les demandes du manoir passent par elle. Elle empile les fiches dans l’ordre et repère d’un coup d’œil ceux qui doublent.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Vino",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Toujours avec son registre. Il inscrit le destinataire et l’heure de chaque demande, d’une écriture si nette qu’on la croirait imprimée.",
      },
    },
    estate: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable du manoir",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Séla",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Elle garde les clés et les plans du manoir. Elle est la première à voir quand quelqu’un est à bout ou traité injustement.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Philo",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Il a toujours ses plans sur lui et les déplie à la moindre occasion. Si tu ne demandes pas son avis, il vient te le donner.",
      },
    },
    livestock: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable de l’élevage",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Mirelle",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Elle porte toujours un agneau et parle sans reprendre son souffle. Un petit éternue, et elle accourt.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Tapper",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Il enroule souvent une rêne souple entre ses doigts et parle lentement. Voir les bêtes manger de bon appétit le réjouit.",
      },
    },
    field: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable des champs",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Liv",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Elle s’accroupit des heures au bord du champ pour observer les pousses. Elle voit avant tout le monde la moindre feuille qui s’enroule.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Rico",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Son panier de semences est déjà rapiécé trois fois. Il se baisse pour ramasser chaque graine tombée.",
      },
    },
    mine: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable des mines",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Nore",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Toujours sa lampe à la main, elle parle aussi peu que l’écho des galeries. Elle en fait le tour avant chaque prise de poste.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Samou",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Avec sa lanterne, il vérifie chaque tronçon de rail avant de descendre. Il parle peu et finit chacune de ses phrases.",
      },
    },
    fish: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable de la pisciculture",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Tilan",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Sur le quai, impossible de couvrir sa voix. Elle relève les filets plus vite que tout le monde. Si elle gagne, elle rit. Si elle perd, elle veut sa revanche.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Boën",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Une rame sur l’épaule et toujours une nouvelle blague. Si on s’en prend à son équipage, il intervient le premier.",
      },
    },
    processing: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable de la préparation",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Rita",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Queue-de-cheval rousse bien nouée, un poing fermé et un plan roulé dans l’autre main. Elle parle aussi vite qu’elle travaille. Sa première question : les mesures sont-elles prises ?",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Kofi",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Il travaille au petit maillet de bois et inspecte la pièce après chaque coup. Si tu lui demandes comment faire, il reprend depuis le début.",
      },
    },
    refining: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable de la fabrication",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Séra",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Lunettes sur le front, chiffon en main. Elle n’allume le fourneau que quand elle peut se voir dedans.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Nodor",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "En gants épais, il guette chaque goutte qui traverse le filtre. Il veut bien expliquer si tu regardes attentivement.",
      },
    },
    warehouse: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable de l’entrepôt",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Vépre",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Le compteur de laiton à sa ceinture cliquette sans arrêt. Deux regards au registre lui suffisent pour repérer la ligne qui cloche.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Mion",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Il marque une pause avant de parler, tout bas, comme pour ne pas réveiller les caisses. Il sait où est chaque pile les yeux fermés.",
      },
    },
    research: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable de la recherche",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Fouti",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Son carnet déborde de notes et ses fioles sont alignées. Une découverte lui donne des questions pour tout l’après-midi.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Ilo",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Une loupe dans une main, des notes dans l’autre. Ses réflexions lui font parfois oublier de répondre. Au moindre « sans doute », il vérifie.",
      },
    },
    orders: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable des commandes",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Célie",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Derrière le comptoir, elle reconnaît les habitués à leurs pas. Elle se moque de tes nœuds, mais resserre la ficelle avant de te tendre le colis.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Olin",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Il laisse le client finir avant de refermer le registre. Au départ du chariot, il tire lui-même sur chaque sangle de la bâche.",
      },
    },
    construction: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable du bâti",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Nia",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Ce génie au maillet étoilé repère toute poutre de biais. Un compliment ? Elle se cache derrière ses plans.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Hermann",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Ce charpentier porte seul une poutre, coud le nœud de son lapin et rêve d’un jardin de fleurs roses.",
      },
    },
    merchant: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Marchand",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Céline",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Elle sillonne le pays avec son étal au dos et annonce ses prix d’emblée. Si tu essaies de la rouler, elle te démasque avant la fin de ta phrase.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Loti",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Au moindre répit, il astique la petite balance de laiton à sa ceinture. Il parle sans se presser et glisse les affaires au milieu d’une plaisanterie.",
      },
    },
    commerce: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: "Responsable du commerce",
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Miko",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Directrice commerciale toute menue mais débordante d’énergie, qui agite sa clochette en laiton pour attirer les clients. Si on la prend pour une enfant, elle se hausse sur la pointe des pieds pour protester.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Kelo",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Intendant commercial à lunettes cerclées d’or, toujours chronomètre en main. D’apparence sobre et rigoureuse, il rajuste secrètement ses lunettes avec fierté quand un rayon cher se vide en un éclair.",
      },
    },
    entertainment: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Responsable des loisirs',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Rosa",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Son carnet étoilé porte ton nom à chaque page. Quand les clients refusent de partir, son sourire s’adoucit… et elle veut te garder aussi.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Lucien",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "En gants blancs et queue-de-pie, il sert le thé avec une courtoisie parfaite. À peine assis, les invités ont déjà leur jeu percé à jour.",
      },
    },
    house: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Responsable des maisons',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Kiko",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Diablesse à canine malicieuse qui fait tinter ses clés. Elle surprend derrière les portes, mais choisit toujours lumière et air parfaits.",
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: "Noen",
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: "Cravate droite, une main en poche. Il raille sèchement les décors absurdes, mais ne rate jamais rien de ce qu’on lui confie.",
      },
    },
  },
  units: {
    // 用途：金额显示，{value} 为已缩写的数字，如「1.2K 金币」｜上限：半角 6 加数字
    coins: "{value} pièces d’or",
    // 用途：件数显示，{value} 为已缩写的数字，如「12 件」｜上限：半角 4 加数字
    pieces: "{value} u.",
    // 用途：好感点数显示，{value} 为数字或「当前 / 上限」｜上限：半角 4 加数字
    points: "{value} pts",
    // 用途：好感等级显示，{level} 为等级数字｜上限：半角 4 加数字
    level: "Niv. {level}",
    // 用途：好感变化，{before}、{after}、{cap} 为点数｜上限：半角 10 加数字
    affinityChange: "{before} → {after} / {cap} pts",
  },
  banner: {
    // 用途：管理员横幅右侧图标按钮的名称（图标按钮 48px，名称用于朗读与提示）｜上限：全角 5／半角 10
    info: "Fiche du personnage",
    // 用途：管理员横幅与角色管理卡的送礼图标按钮名称｜上限：全角 5／半角 10
    gift: "Offrir",
    // 用途：管理员横幅、资料弹窗与角色管理卡的切换外观按钮名称｜上限：全角 5／半角 10
    switch: "Changer",
  },
  info: {
    // 用途：管理员资料弹窗标题｜上限：全角 12／半角 22
    title: "Fiche du personnage",
    // 用途：资料弹窗与送礼弹窗中的好感等级行标签（行标签约 120px，15px 字）｜上限：全角 8／半角 14
    level: "Niveau d’affinité",
    // 用途：资料弹窗进度条下方的距下一级点数，{value} 为点数｜上限：全角 18／半角 33
    nextLevel: "Encore {value} pts",
    // 用途：资料弹窗、送礼弹窗、角色管理卡与全员送礼的今日好感行标签｜上限：全角 6／半角 11
    dailyAffinity: "Affinité du jour",
    // 用途：资料弹窗中距今日好感上限所需礼物价值的行标签｜上限：全角 8／半角 14
    toDailyCap: "Avant le maximum",
    // 用途：资料弹窗「今天涨满还需」的值，{amount} 为金额｜上限：全角 10／半角 18
    toDailyCapValue: "Cadeaux ordinaires : {amount}",
    // 用途：资料弹窗回礼比例行标签｜上限：全角 8／半角 14
    returnRate: "Taux de retour",
    // 用途：资料弹窗中今日好感已满的说明（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    dailyFull: "Plafond atteint. Vous pouvez encore offrir.",
    // 用途：资料弹窗与送礼弹窗中提示需先生产才能继续提高好感（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    produceForAffinity: "Produisez plus d’articles pour continuer à gagner de l’affinité.",
    // 用途：资料弹窗今日心愿小标题（17px 字）｜上限：全角 12／半角 22
    wants: "Souhait du jour",
    // 用途：今日心愿物品行右侧的好感倍率｜上限：全角 5／半角 9
    wantBonus: "Affinité ×2",
    // 用途：资料弹窗中回礼待领取但无合适物品的说明（14px 字）｜上限：全角 20／半角 36
    returnWaiting: "Un article admissible permet de recevoir le cadeau.",
    // 用途：资料弹窗收回礼按钮｜上限：全角 5／半角 10
    receive: "Prendre le cadeau",
  },
  passive: {
    // 用途：管理员资料「岗位专长」明细首行左列标签（detailRows 单行，卡内宽约 266px，16px 字，与专长名同行）｜上限：全角 4／半角 8
    label: 'Spécialité',
    // 用途：管理员资料「岗位专长」首行右列，好感满级时的专长名，{name} 为专长名（与标签同行，约 196px，16px 字）｜上限：全角 12／半角 22（含专长名）
    maxed: '{name} (max)',
    // 用途：管理员资料专长效果行右列，当前值到下一级值，{current}、{next} 为已格式化的效果值（16px 字）｜上限：两侧各半角 6，合计半角 15
    change: '{current} → {next}',
    roles: {
      field: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Récolte abondante',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance +50 % récolte',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} %',
        },
      },
      livestock: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Soins attentifs',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Vitesse d’élevage',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
      },
      fish: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Pêche miraculeuse',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance prise double',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} %',
        },
      },
      mine: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Prospection experte',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Vitesse d’extraction',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
      },
      processing: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Économie de matière',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance récup. moitié',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} %',
        },
      },
      refining: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Travail d’orfèvre',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance +50 % produits',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} %',
        },
      },
      warehouse: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Contacts de marché',
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Places de cotation',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
      },
      merchant: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Client privilégié',
        budget: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Budget',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Places en rayon',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        wanted: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Demandes au double',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}/30',
        },
        expedition: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Bonus d’expédition',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
      },
      orders: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Accord de confiance',
        research: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Recherche commandes',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
        decayFloor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Seuil haute valeur',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} %',
        },
      },
      research: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Carnet d’inspiration',
        unlock: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance de déblocage',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
        double: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Qualité doublée',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} %',
        },
      },
      estate: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Renommée du domaine',
        dailyCap: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Plafond d’affinité',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        startingCoins: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Pièces de départ',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
      },
      tasks: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Organisation efficace',
        step: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Par 100 capsules',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} s',
        },
      },
      construction: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Artisan économe',
        line: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Achat de lignes',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-{value} %',
        },
        decor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Achat de déco',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-{value} %',
        },
      },
      commerce: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Flair tarifaire',
        markup: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Prix en boutique',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的两位小数｜上限：半角 8（含数字）
          value: '+{value}×',
        },
      },
      entertainment: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Salle comble',
        income: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Recettes loisirs',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
      },
      house: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Art d’habiter',
        capsules: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Plafond capsules',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
      },
      robot: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Précision nocturne',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Vitesse (22 h–6 h)',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value} %',
        },
      },
    },
  },
  returns: {
    // 用途：领取回礼后的结果弹窗标题｜上限：全角 12／半角 22
    title: "Cadeau reçu",
    // 用途：回礼结果列表中时空胶囊行的名称｜上限：全角 10／半角 18
    capsule: "Capsules temporelles",
  },
  gift: {
    // 用途：送礼弹窗标题｜上限：全角 12／半角 22
    title: "Offrir",
    // 用途：送礼数量弹窗标题，{item} 为物品名｜上限：全角 12／半角 22（含物品名）
    quantityTitle: "Offrir · {item}",
    // 用途：送礼弹窗顶部共享礼物额度行标签｜上限：全角 10／半角 18
    remaining: "Valeur encore disponible",
    // 用途：送礼与数量弹窗中好感进度说明，{progress}、{target} 为点数｜上限：全角 18／半角 33
    levelProgress: "Prochain niveau : {progress} / {target} pts",
    // 用途：送礼额度用完时的说明（14px 字）｜上限：全角 20／半角 36
    noAllowance: "Vendez des articles dans l’Entrepôt pour pouvoir offrir à nouveau.",
    // 用途：额度用完时从仓库管理员打开的按钮｜上限：全角 6／半角 12
    backToWarehouse: "Retour à l’Entrepôt",
    // 用途：额度用完时从其他管理员打开的按钮｜上限：全角 6／半角 12
    goWarehouse: "Voir l’Entrepôt",
    // 用途：送礼弹窗中没有库存时的空状态｜上限：全角 18／半角 33
    noStock: "Aucun stock à offrir.",
    // 用途：送礼弹窗筛选后无物品时的空状态｜上限：全角 18／半角 33
    noMatch: "Aucun article ne correspond.",
    // 用途：送礼弹窗分类筛选按钮（四个并排，每格约 66px，14px 字）｜上限：全角 4／半角 8
    types: { all: "Tout", raw: "Matières premières", processed: "Intermédiaires", product: "Produits finis" },
    // 用途：礼物列表行状态，{pieces} 为件数｜上限：全角 10／半角 18
    available: "Disponible : {pieces}",
    // 用途：礼物列表行状态后缀，物品为今日心愿时追加｜上限：全角 5／半角 9
    wishSuffix: " · souhait",
    // 用途：心愿标记文字（红色强调）；须与 wishSuffix 中的心愿字样一致｜上限：全角 4／半角 8
    wish: "Souhait",
    // 用途：送礼弹窗中部分物品超出额度的说明｜上限：全角 20／半角 36
    overLimitSome: "Les autres articles dépassent le budget.",
    // 用途：送礼弹窗中全部物品超出额度的说明｜上限：全角 20／半角 36
    overLimitAll: "Budget de cadeaux insuffisant.",
    // 用途：数量按钮不可用原因：今日额度已用完｜上限：全角 18／半角 33
    reasonDone: "Plafond de cadeaux atteint",
    // 用途：数量按钮不可用原因：物品没有存货｜上限：全角 18／半角 33
    reasonNoStock: "Ce cadeau est épuisé",
    // 用途：数量按钮不可用原因：剩余额度不足一件｜上限：全角 18／半角 33
    reasonNoBudget: "Ce cadeau dépasse le budget restant",
    // 用途：确认送礼不可用原因：超出可送数量｜上限：全角 18／半角 33
    reasonTooMany: "La quantité dépasse le plafond du jour",
    // 用途：数量弹窗中今日心愿提示（14px 字）｜上限：全角 16／半角 30
    wantLine: "Souhait du jour · affinité ×2",
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset25: "25 %",
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset50: "50 %",
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：全角 4／半角 5
    preset100: "100 %",
    // 用途：数量弹窗明细行：礼物价值｜上限：全角 6／半角 11
    value: "Valeur du cadeau",
    // 用途：数量弹窗明细行：增加好感｜上限：全角 6／半角 11
    gain: "Gain d’affinité",
    // 用途：增加好感的值，{value} 为点数｜上限：半角 10
    gainValue: "+{value} pts",
    // 用途：增加好感值后缀，达到今日上限时追加（红色）｜上限：全角 8／半角 14
    atDailyCap: "(plafond du jour atteint)",
    // 用途：数量弹窗明细行：明日回礼｜上限：全角 6／半角 11
    tomorrowReturn: "Cadeau de demain",
    // 用途：报价无效时的最多可送件数说明，{pieces} 为件数｜上限：全角 20／半角 36
    maximum: "Maximum actuel : {pieces}.",
    // 用途：报价变化后的提示｜上限：全角 20／半角 36
    revised: "Prix modifié. Vérifiez avant d’offrir.",
    // 用途：数量弹窗按钮：返回物品列表｜上限：全角 6／半角 12
    reselect: "Changer d’article",
    // 用途：数量弹窗按钮：报价变化时先核对｜上限：全角 6／半角 12
    check: "Vérifier le prix",
    // 用途：数量弹窗与全员送礼的确认按钮｜上限：全角 6／半角 12
    confirm: "Confirmer",
  },
  directory: {
    // 用途：角色管理卡中好感等级，{level} 为等级数字（15px 字，文字区约 160px）｜上限：全角 10／半角 18
    level: "Affinité niv. {level}",
    // 用途：角色管理卡资料按钮｜上限：全角 3／半角 6
    info: "Fiche",
    // 用途：角色管理页底部全员收礼按钮（两个并排，每个约 140px）｜上限：全角 6／半角 12
    receiveAll: "Tout récupérer",
    // 用途：全员收礼不可用原因｜上限：全角 18／半角 33
    noReturns: "Aucun cadeau à récupérer",
    // 用途：角色管理页底部全员送礼按钮与全员送礼弹窗标题｜上限：全角 6／半角 12
    giftAll: "Offrir à tous",
    // 用途：全员送礼不可用原因：仓库没有可送物品｜上限：全角 18／半角 33
    nothingToGive: "Aucun stock à offrir",
  },
  giftAll: {
    // 用途：全员送礼弹窗顶部礼物总值行标签｜上限：全角 14／半角 26
    total: "Valeur des cadeaux / budget restant",
    // 用途：全员送礼平均分配开关｜上限：全角 8／半角 14
    even: "Répartir également",
    // 用途：全员送礼模式筛选按钮（两个并排，每个约 135px）｜上限：全角 8／半角 15
    modes: { cap: "Atteindre le plafond d’affinité", all: "Utiliser tout le budget" },
    // 用途：全员送礼计划因条件变化重算后的提示｜上限：全角 20／半角 36
    changed: "Conditions modifiées. Confirmez à nouveau.",
    // 用途：全员送礼卡片副标题，{change} 为好感变化｜上限：全角 18／半角 33（含数字）
    dailyAffinity: "Affinité du jour · {change}",
    // 用途：全员送礼卡片与单人弹窗中未安排礼物的说明，以及单人弹窗清空按钮｜上限：全角 6／半角 12
    skip: "Passer",
    // 用途：全员送礼确认不可用原因｜上限：全角 18／半角 33
    pickFirst: "Choisissez un cadeau",
    // 用途：单人礼物弹窗中添加礼物小标题（17px 字）｜上限：全角 12／半角 22
    add: "Ajouter un cadeau",
    // 用途：单人礼物弹窗完成按钮｜上限：全角 6／半角 12
    done: "Terminer",
  },
};
