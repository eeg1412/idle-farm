// 玩法引导（src/view/play-guide-text.ts）的全部文字：询问按钮、「不再提示」确认窗、课名、
// 各课询问句与引导句、地图段与页面段亮圈旁的小气泡台词。式样见 docs/tasks/2026-12-17-guided-play.md §9、§15.3。
// 讲解者为课的引导岗位的当班角色：游戏时钟 06:00–22:00 为该岗位当前外观的管理员（female／male 两版），
// 22:00–06:00 为夜班代工机器人，机器人只有 robot 一套，男女外观共用。
// talk：询问句、引导句显示在讲解者头顶气泡：320 逻辑像素竖屏下气泡文字区 268px，15px 字，每行全角 17／半角 32，最多 4 行；
// 每句上限全角 24。「」括起的词显示为红色强调。
// tips：小气泡显示在亮圈旁：14px 字，最大宽 240 逻辑像素（含左侧头像），最多 2 行；固定部分上限全角 12，
// 代入名称后不超过 2 行（每行容纳字数取决于头像宽与内边距，由 src/view/onboarding-overlay.ts 实现，待确认）。
// 占位符：{action} 安排按钮文字、{item} 品项名、{buy} 购买按钮文字、{building} 建筑名（沿用导航页名）、
// {place} 胶囊加速类别名（沿用 production.capsuleCategory）、{lesson} 课名（lessonNames）。
export default {
  ask: {
    // 用途：询问气泡台词下方左键，同意教学（两键并排，高 44、间距 8，每键宽 =（气泡宽 − 28）÷ 2；320 竖屏下每键约 130px，文字区约 122px，15px 字 compactLabel，单行，超宽等比缩小）｜上限：全角 8／半角 14（按 122 ÷ 15、122 ÷ 8.25 推算，未验证）
    teach: 'Me ensine',
    // 用途：询问气泡台词下方右键，拒绝教学并打开「不再提示」确认窗（尺寸同左键）｜上限：全角 8／半角 14（推算依据同左键，未验证）
    skip: 'Não precisa',
  },
  decline: {
    // 用途：「不再提示」居中确认窗标题（src/view/center-confirm.ts，卡宽 288px，标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Não mostrar de novo',
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，最多 4 行
    body: 'A aula 「{lesson}」 não será mais oferecida. Tem certeza?',
    // 左键「取消」沿用 common.cancel，不在本分类重复收录
    // 用途：「不再提示」确认窗右键，写入不再提示（按钮宽 122px，文字区 106px，16px 字，最多 2 行）｜上限：全角 6／半角 12
    confirm: 'Não mostrar',
  },
  // 课名，键为课 ID；代入确认窗正文 {lesson}
  lessonNames: {
    // 用途：课 field 课名｜上限：全角 6／半角 12
    field: 'Agricultura',
    // 用途：课 processing 课名｜上限：全角 6／半角 12
    processing: 'Processamento',
    // 用途：课 research 课名｜上限：全角 6／半角 12
    research: 'Pesquisa',
    // 用途：课 refining 课名｜上限：全角 6／半角 12
    refining: 'Fabricação',
    // 用途：课 orders 课名｜上限：全角 6／半角 12
    orders: 'Pedidos',
    // 用途：课 upgrade 课名｜上限：全角 6／半角 12
    upgrade: 'Melhorar',
    // 用途：课 livestock 课名｜上限：全角 6／半角 12
    livestock: 'Criação',
    // 用途：课 fish 课名｜上限：全角 6／半角 12
    fish: 'Piscicultura',
    // 用途：课 mine 课名｜上限：全角 6／半角 12
    mine: 'Mineração',
    // 用途：课 capsule 课名｜上限：全角 6／半角 12
    capsule: 'Cápsulas do tempo',
    // 用途：课 expedition 课名｜上限：全角 6／半角 12
    expedition: 'Expedição',
    // 用途：课 merchantTrade 课名｜上限：全角 6／半角 12
    merchantTrade: 'Mercador',
    // 用途：课 market 课名｜上限：全角 6／半角 12
    market: 'Cotação',
    // 用途：课 tech 课名｜上限：全角 6／半角 12
    tech: 'Melhorias',
    // 用途：课 sellFarm 课名｜上限：全角 6／半角 12
    sellFarm: 'Vender a fazenda',
    // 用途：课 commerce 课名｜上限：全角 6／半角 12
    commerce: 'Comércio',
    // 用途：课 house 课名｜上限：全角 6／半角 12
    house: 'Casas',
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Temos terra livre. Plantamos juntos?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Na Lavoura, vamos escolher as sementes.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: 'Terra boa parada? Te mostro como plantar?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Vem comigo lá na Lavoura dar uma olhada.' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Terreno livre. Abrir guia de semeadura?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até a Lavoura.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: 'Posto livre, material na mão! Bora começar?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: 'Sem enrolar! Vem comigo pro Processamento!' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'Já temos insumos. Fazemos um lote juntos?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'Vamos ao Processamento? Eu te guio.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Tudo pronto. Abrir guia de processamento?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até o Processamento.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: '100 pontos básicos! Bora pesquisar?',
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: 'Vem ver o que sai em 「Pesquisa」!' },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Dá para pesquisar uma vez. Quer tentar?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: 'Vamos ver o resultado em 「Pesquisa」.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 pontos de pesquisa básicos. Abrir guia?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até a Pesquisa.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Tudo à mão. Quer aprender a fabricar?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Lave as mãos e venha pra Fabricação.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'Temos os insumos! Quer aprender comigo?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'Na Fabricação te ensino a escolher receita!' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Tudo pronto. Abrir guia de fabricação?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até a Fabricação.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: 'Ei, chegou pedido! Te mostro como aceitar?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: 'Não me perca! Vamos até Pedidos.' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Novo pedido! Quer ajuda para aceitar?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'Em Pedidos, vamos ver o que o cliente quer.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Novo pedido. Abrir guia de aceitação?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até Pedidos.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: 'Conferi tudo duas vezes! Quer entregar?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: 'Vem pra Pedidos! O cliente tá esperando!' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Pedido pronto. Vamos entregar juntos?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Em Pedidos, confira antes de entregar.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Pedido pronto. Abrir guia de entrega?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até Pedidos.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'Já tem moedas! Vamos melhorar um terreno?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'Na Lavoura eu te mostro qual dá pra melhorar.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'Quer melhorar a terra e colher mais?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Na Lavoura a gente vê se vale o gasto.' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Moedas suficientes. Abrir guia de melhoria?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até a Lavoura.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: 'Oba! Vamos escolher os primeiros bichinhos?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: 'Vem pra Criação dar um lar pros bichinhos!' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: 'Já dá pra criar. Escolhemos uma raça?',
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'Sem pressa, chega comigo lá na Criação.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Criação disponível. Abrir guia?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até a Criação.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: 'Bora criar peixe no viveiro comigo?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: 'Me segue! Vamos direto pros Viveiros!' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: 'Já dá pra criar peixe! Quer ter um viveiro?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'Lá nos Viveiros te conto meus truques!' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Viveiros prontos. Abrir guia de criação?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até os Viveiros.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '… Já dá pra minerar. Vou com você?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: '… Venha comigo até as Minas.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: 'Já dá pra minerar. Ajudo a escolher minério?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Vamos às Minas. Primeiro, veja o túnel.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Mineração disponível. Abrir guia?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até as Minas.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: 'Cápsulas do tempo aceleram linhas. Topa?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Vamos ver o que dá pra acelerar em {place}.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Quer aprender a usar as cápsulas do tempo?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Em {place}, mostro como acelerar as linhas.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 cápsulas do tempo. Guia de aceleração?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: 'Siga a indicação até {place}.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: 'Temos carga! Bora à Feira dos arredores?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: 'Na barraca a gente carrega e parte!' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: 'Que tal mandar a carga e ganhar moedas?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Vamos carregar a carroça lá na banca.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Feira dos arredores disponível. Abrir guia?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até o Mercador.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: 'Caravana de volta! Bora pegar o pagamento?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: 'O dinheiro tá na banca! Valeu a viagem!' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: 'A caravana voltou! Vamos contar o lucro?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Vamos contar as moedas lá na banca.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Caravana de volta. Abrir guia de resgate?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até o Mercador.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: 'Compro o que você tem! Bora negociar?',
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: 'Vem à banca que te digo quanto pago!' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Você tem o que procuro. Me vende um pouco?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'Na banca, vamos ver se o preço compensa.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Item procurado em estoque. Guia de venda?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até o Mercador.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: 'Tem item em alta! Bora vender agora?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'No Armazém te mostro o que subiu!' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'O preço subiu… quer ajuda pra vender?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Vem ao Armazém… Sei onde fica esse lote.' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Preços em alta. Abrir guia de cotação?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até o Armazém.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'Pontos avançados! Bora testar melhorias?',
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: 'Em 「Pesquisa」, vem ver 「Melhorias」!' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Dá para pagar uma melhoria. Vamos ver?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: 'Vamos a 「Pesquisa」 ver 「Melhorias」.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Pontos de pesquisa avançados. Ver melhorias?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até a Pesquisa.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: 'A venda rende pontos avançados. Vamos ver?',
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: 'Veja a oferta comigo em 「Gestão」.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: 'Vender dá pontos avançados! Bora ver?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: 'Em 「Gestão」, planejamos a próxima rodada!' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Simular venda da fazenda por pontos de pesquisa avançados?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até a Gestão.' },
    },
    commerceBuild: {
      // 用途：商业课（建店）询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: 'Trim-trim! Já dá pra abrir a 「Feira de insumos」! Bora montar?',
        // 用途：商业课（建店）引导句（蜜可）｜上限：全角 24
        lead: 'Vem comigo pra 「Comércio」 abrir a 「Feira de insumos」!' },
      // 用途：商业课（建店）询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: 'Já podemos abrir a 「Feira de insumos」. Quer que eu guie?',
        // 用途：商业课（建店）引导句（克洛）｜上限：全角 24
        lead: 'Vamos a 「Comércio」 inaugurar a 「Feira de insumos」.' },
      // 用途：商业课（建店）询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Loja disponível para obra. Abrir guia comercial?',
        // 用途：商业课（建店）引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até Comércio.' },
    },
    commerceRestock: {
      // 用途：商业课（补货）询问句（蜜可）｜上限：全角 24
      female: { ask: 'A loja tá pronta pra vender! Bora abastecer?',
        // 用途：商业课（补货）引导句（蜜可）｜上限：全角 24
        lead: 'Vem pra 「Comércio」 encher as prateleiras!' },
      // 用途：商业课（补货）询问句（克洛）｜上限：全角 24
      male: { ask: 'Há estoque pronto para a loja. Quer abastecer?',
        // 用途：商业课（补货）引导句（克洛）｜上限：全角 24
        lead: 'Em 「Comércio」, vamos abastecer as prateleiras.' },
      // 用途：商业课（补货）询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Itens prontos para reposição. Abrir guia?',
        // 用途：商业课（补货）引导句（夜班机器人）｜上限：全角 24
        lead: 'Siga a indicação até Comércio.' },
    },
    houseBuy: {
      // 用途：房屋课购屋阶段询问句（建造女管理员妮娅）｜上限：全角 24
      female: { ask: 'Humpf, quer erguer sua primeira casa? Deixa eu traçar o círculo mágico?',
        // 用途：房屋课购屋阶段引导句（妮娅）｜上限：全角 24
        lead: 'Abre 「Construir」, entra em 「Casas」 e pega a 「Mini casa」!' },
      // 用途：房屋课购屋阶段询问句（建造男管理员赫曼）｜上限：全角 24
      male: { ask: 'Já dá pra ter seu cantinho. Quer que eu ajude a montar a primeira casa?',
        // 用途：房屋课购屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Vamos abrir 「Construir」 e olhar a 「Mini casa」 em 「Casas」.' },
      // 用途：房屋课购屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Primeira casa disponível. Abrir guia de construção?',
        // 用途：房屋课购屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Abra Construir e siga a indicação.' },
    },
    houseEnter: {
      // 用途：房屋课进屋阶段询问句（妮娅）｜上限：全角 24
      female: { ask: 'A casa tá de pé! Quer entrar logo pra ver meu círculo mágico de obra?',
        // 用途：房屋课进屋阶段引导句（妮娅）｜上限：全角 24
        lead: 'Toca na 「Mini casa」 e aperta 「Entrar」!' },
      // 用途：房屋课进屋阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'A casa ficou bem firme. Vamos entrar para decorar com calma?',
        // 用途：房屋课进屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Toque na 「Mini casa」 no mapa e escolha 「Entrar」.' },
      // 用途：房屋课进屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Casa concluída. Abrir guia de acesso ao interior?',
        // 用途：房屋课进屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Toque na Mini casa e selecione Entrar.' },
    },
    houseInterior: {
      // 用途：房屋课室内装修阶段询问句（妮娅）｜上限：全角 24
      female: { ask: 'Lá dentro já! Não que eu me preocupe, mas quer ajuda pra decorar?',
        // 用途：房屋课室内装修阶段引导句（妮娅）｜上限：全角 24
        lead: 'Toca em 「Decorar」 que eu mostro como transformar tudo!' },
      // 用途：房屋课室内装修阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'O espaço é bem aconchegante. Quer decorar e mobiliar junto comigo?',
        // 用途：房屋课室内装修阶段引导句（赫曼）｜上限：全角 24
        lead: 'Abra 「Decorar」 e vamos arrumando tudo passo a passo.' },
      // 用途：房屋课室内装修阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Interior acessado. Abrir guia de decoração?',
        // 用途：房屋课室内装修阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Abra Decorar e siga a indicação.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra este terreno.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Vamos de 「{item}」?',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Decidiu? 「Alterar」.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Toca aqui em 「{buy}」.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: 'Escolheu? 「Colocar」.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Toque em 「Melhorar」.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Plantou 「{item}」! Safra no Armazém em {time}.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: 'Escolheu 「{item}」! Falta só plantar.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: 'Terreno pronto! Agora vamos plantar?',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ótimo! O terreno vai render mais!',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra este terreno.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Bota 「{item}」 na terra!',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Conferiu? 「Alterar」.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Veja o preço em 「{buy}」.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Conferiu? 「Colocar」!',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Veja em 「Melhorar」.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Boa! Safra de 「{item}」 no Armazém em {time}.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Boa semente! Falta plantar.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: 'Terra nova! Bora plantar sem demora!',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Valeu! A terra rende mais por safra.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}!',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra logo o posto!',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Veja em 「Tudo」!',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Vai de 「{item}」 mesmo!',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Certo? 「Alterar」!',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bora em 「{buy}」!',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: 'Agora em 「Escolher」!',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: 'Fechou! 「Colocar」!',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Toca logo em 「Melhorar」!',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」!',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Boa! 「{item}」 sai em {time}. Tendo material, sigo!',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Boa! Com insumos, o posto já começa!',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: 'Posto pronto! Escolha a receita!',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Boa! O posto rende mais no próximo lote!',
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}.',
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra este posto.',
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Vamos de 「{item}」?',
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Decidiu? 「Alterar」.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Toca aqui em 「{buy}」.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Tudo certo? 「Colocar」.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Aqui é só 「Melhorar」.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ótimo! 「{item}」 sai em {time}. Com material, sigo.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Ótimo! Com material, o posto começa.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Posto pronto. Vamos escolher uma receita?',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ótimo! O posto rende mais no lote seguinte.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entre em {building}.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra este posto.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toca aqui em 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Escolha 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Vai trocar? 「Alterar」.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Toque em 「{buy}」.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Decidiu? 「Colocar」.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Veja em 「Melhorar」.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ótimo! 「{item}」 sai em {time}. Com insumos, sigo.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Boa! O posto inicia ao chegar o material.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Posto pronto! Escolha a receita.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ótimo! O próximo lote renderá mais.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra o posto e veja.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Receitas em 「Tudo」.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Vamos fazer 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Decidiu? 「Alterar」!',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Toca lá em 「{buy}」.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'Decidiu? 「Colocar」!',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Toque em 「Melhorar」!',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」!',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Boa! 「{item}」 sai em {time}. Com insumos, sigo!',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Receita certa! Com insumos, mãos à obra.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: 'Posto pronto! Escolha uma receita!',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Boa! O próximo lote usa e produz mais.',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toca logo em {building}!',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra o criatório!',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」!',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Vamos criar 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Vai trocar? 「Alterar」!',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Toca aqui em 「{buy}」!',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: 'Agora em 「Escolher」!',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: 'Escolheu? 「Colocar」!',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Toca logo em 「Melhorar」!',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」!',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Oba! 「{item}」 rende um lote em {time}!',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Boa escolha! Vamos cuidar juntos!',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: 'Criatório pronto! Bora escolher um bicho!',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Oba! O criatório rende mais por lote!',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra o criatório.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Bora criar 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Quer trocar? 「Alterar」.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'É só tocar em 「{buy}」.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'Decidiu? 「Colocar」.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Toca aqui em 「Melhorar」.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Beleza! 「{item}」 já rende em {time}.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Boa escolha! Agora eu cuido da criação.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Criatório pronto. Escolha um bicho.',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Boa! O criatório rende mais por lote.',
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}!',
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra o viveiro!',
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」!',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Vai de 「{item}」 mesmo!',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Quer trocar? 「Alterar」!',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bora em 「{buy}」!',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: 'Agora em 「Escolher」!',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: 'Escolheu? 「Colocar」!',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Toque em 「Melhorar」!',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Boa! Puxo a rede com 「{item}」 em {time}!',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Peixe escolhido! Agora é comigo!',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: 'Viveiro pronto! Vamos soltar os peixes!',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Boa! Cada rede traz mais peixe!',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}!',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra o viveiro, vai.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Bora, toca em 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Bora criar 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Decidiu? 「Alterar」.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Bora lá em 「{buy}」!',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'Escolheu? 「Colocar」.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Toque em 「Melhorar」.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」.',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Boa! 「{item}」 na água. Puxo a rede em {time}.',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Boa escolha! Deixa o peixe comigo.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: 'Viveiro pronto! Bora soltar uns peixes?',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Valeu! Mais peixe em cada rede!',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra a mina.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toque em 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '… Escolha 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Decidiu? 「Alterar」.',
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Toca aqui em 「{buy}」.',
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: 'Toque em 「Colocar」.',
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Toque em 「Melhorar」.',
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '… Começamos. 「{item}」 no Armazém em {time}.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Minério escolhido. Vamos aguardar.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: '… Mina pronta. Escolha o minério.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Mina melhorada. Cada lote rende mais.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Abra a mina.',
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Toca aqui em 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Escolha 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Conferiu? 「Alterar」.',
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Toque em 「{buy}」.',
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: 'Toque em 「Escolher」.',
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: 'Decidiu? 「Colocar」.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Veja em 「Melhorar」.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar melhoria」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Começamos! 「{item}」 no Armazém em {time}.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Boa escolha. Vamos preparar a extração.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Mina pronta. Escolha o minério.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ótimo. A mina rende mais por lote.',
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}, vamos!',
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Abra esse pedido!',
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: '「Entregar agora」!',
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Tudo aí? 「Entregar」!',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: 'Toque em 「Aceitar」!',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Aceitou! Junte tudo e venha entregar!',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: 'Que rapidez! O pagamento já caiu!',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Abra este pedido.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: '「Entregar agora」.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Tudo aí? 「Entregar」.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: 'Toque em 「Aceitar」.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Aceitou! Entregue quando tiver tudo.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: 'Entrega feita! Já recebeu o pagamento.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}!',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Veja 「Acelerar」.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Quanto? 「Acelerar」!',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Boa! Toda a categoria avançou!',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Veja 「Acelerar」.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Confira. 「Acelerar」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Deu certo! A categoria inteira avançou.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}!',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Abra 「Expedição」!',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: '「Feira dos arredores」!',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: 'Toque em 「Carregar」!',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: 'Tudo aí? 「Partir」!',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: '「Confirmar」 e partir!',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: '「Resgatar recompensas」!',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Abra 「Vender」.',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: 'Arraste pra escolher!',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: '「Escolher quantidade」!',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: 'Veja o preço e toque!',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'A caravana partiu! Volta em {time}. Vem receber!',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: 'Dinheiro na mão! Valeu a viagem, né?',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: 'Fechado! Lote pra mim, moedas pra você!',
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}. Tô aqui.',
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Abra 「Expedição」.',
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: '「Feira dos arredores」.',
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: 'Toque em 「Carregar」.',
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: 'Tudo aí? 「Partir」.',
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Toque em 「Confirmar」.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: '「Resgatar recompensas」.',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Vem pra aba 「Vender」.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Arraste pra escolher.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: '「Escolher quantidade」.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: 'Preço bom? Toque aqui.',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Partiu! A caravana volta em {time}. Vem receber.',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: 'Caiu o pagamento! Conta quanto ganhou.',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: 'Negócio feito! Pode contar as moedas.',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: 'Veja a 「Cotação」!',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Já viu? Feche.',
        // 用途：行情弹窗「涨价」页签一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        tabRising: 'Muda pra 「Em alta」!',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（薇珀），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: 'Toca em 「{item}」 pra ver!',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Muda pra aba 「Tudo」!',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: 'Toque em 「Vender」!',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Arraste pra escolher.',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Confirmar venda」!',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Abra 「Detalhes」.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: '「Estoque mínimo」!',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Boa venda! As moedas já entraram!',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: 'Boa! Digite a reserva e use 「Salvar」.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}.',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: 'Veja a 「Cotação」.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Já viu? Pode fechar.',
        // 用途：行情弹窗「涨价」页签一环（米昂）｜上限：固定部分全角 12，最多 2 行
        tabRising: 'Abra 「Em alta」.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（米昂），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: 'Toca em 「{item}」 aqui, tá?',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Volte a 「Tudo」.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'Toque em 「Vender」.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'Arraste até a quantia.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Confirmar venda」.',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: 'Abra 「Detalhes」.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: '「Estoque mínimo」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Vendeu… As moedas já entraram.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: 'Reserva aberta! Digite mais de 0 e 「Salvar」.',
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}!',
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Abra 「Pesquisa」!',
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: '「Pesquisar 1 vez」!',
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Abra 「Melhorias」!',
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Marque 「Evoluível」!',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: 'Veja 「Gestão offline」!',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Confirmar melhoria」!',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Mais horas offline e 15 pontos avançados!',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: 'Saiu o resultado! Com pontos, bora repetir!',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Abra 「Pesquisa」.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: '「Pesquisar 1 vez」.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Abra 「Melhorias」.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Marque 「Evoluível」.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: 'Veja 「Gestão offline」.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Confirmar melhoria」.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Mais gestão offline e 15 pontos avançados.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'Anotei o resultado. Com pontos, seguimos.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: '「Vender a fazenda」.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Aqui está a oferta. Confira e decida.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Abra {building}!',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: '「Vender a fazenda」!',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Olha a oferta! Veja o que fica e decida.',
      },
    },
    commerce: {
      female: {
        // 用途：地图段商业楼建筑旁小气泡（蜜可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toca em {building}, vem!',
        // 用途：商业页未建商店卡「前往建造」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: 'Toca em 「Ir construir」!',
        // 用途：地图摆放商店「确认放置」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Escolheu? Toca em 「Colocar」!',
        // 用途：商店放置成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'Loja de pé! Agora é só abastecer pra começar a vender!',
        // 用途：商业页已建商店卡「查看商店」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: 'Toca em 「Ver loja」!',
        // 用途：商店详情「一键补货」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: 'Bora tocar em 「Repor tudo」!',
        // 用途：商店补货成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Mandou muito bem! Agora é só esperar o lucro: a loja vende o mais caro no automático a cada minuto!',
        // 用途：商店详情库存或营销升级「升级」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: 'Toca em 「Melhorar」 aqui!',
        // 用途：商店升级成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Loja melhorada! Cabe mais estoque ou vende bem mais rápido!',
      },
      male: {
        // 用途：地图段商业楼建筑旁小气泡（克洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Toque em {building}.',
        // 用途：商业页未建商店卡「前往建造」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: 'Toque em 「Ir construir」.',
        // 用途：地图摆放商店「确认放置」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Defina o local e use 「Colocar」.',
        // 用途：商店放置成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'Loja construída. Agora abasteça para iniciar as vendas.',
        // 用途：商业页已建商店卡「查看商店」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: 'Toque em 「Ver loja」.',
        // 用途：商店详情「一键补货」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: 'Toque em 「Repor tudo」.',
        // 用途：商店补货成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Bom trabalho. Basta aguardar: a loja vende o mais caro automaticamente a cada minuto e gera lucro.',
        // 用途：商店详情库存或营销升级「升级」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: 'Toque em 「Melhorar」.',
        // 用途：商店升级成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Loja melhorada. A capacidade ou o ritmo de vendas aumentou.',
      },
    },
    construction: {
      female: {
        // 用途：大地图「建造」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openBuild: 'Toca em 「Construir」!',
        // 用途：建造弹窗「房屋」页签一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tabHouse: 'Abre a aba 「Casas」!',
        // 用途：建造弹窗「独栋单间」卡片一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        pickCabin: 'Escolhe 「Mini casa」!',
        // 用途：地图摆放房屋「确认放置」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Ótimo ponto! 「Colocar」!',
        // 用途：大地图点击已摆放房屋一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapCabin: 'Toca em 「Mini casa」!',
        // 用途：屋顶气泡「进入」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        enterCabin: 'Vai em 「Entrar」!',
        // 用途：室内「装修」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openDecorate: 'Abre 「Decorar」!',
        // 用途：室内装修分类页签一环（妮娅），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: 'Muda pra aba 「{tab}」!',
        // 用途：室内地板／墙面／门材质选择一环（妮娅），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: 'Pega 「{item}」!',
        // 用途：室内点击目标房间预览材质一环（妮娅），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: 'Toca em 「{room}」!',
        // 用途：室内点击内门预览门样式一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'Toca na porta interna!',
        // 用途：室内材质与内门「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: 'Ficou show! 「Confirmar」!',
        // 用途：室内选择家具卡片一环（妮娅），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: 'Escolhe 「{item}」!',
        // 用途：室内家具「旋转」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: 'Usa 「Girar」 pra virar!',
        // 用途：室内家具「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Perfeito! 「Confirmar」!',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'Humpf, alinhamento impecável! Caíram 2.200 moedas de platina pra obra—toca em 「Mini casa」 e entra logo!',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Boas-vindas à casa nova! Essas 2.200 moedas de platina dão certinho pro acabamento e móveis essenciais. Bora renovar pisos, paredes e porta!',
        // 用途：硬装完成短赞，转场布置卫浴间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'Ei, essa combinação ficou mesmo boa! Agora vamos equipar 「Banho e WC」 primeiro!',
        // 用途：卫浴完成短赞，转场布置单间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Banho e WC」 tá tinindo! Bora caprichar na mobília de 「Estúdio」 agora!',
        // 用途：结课夸奖第 1 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'Uau, ficou incrível! Cores em harmonia, espaço bem dividido, móveis no ponto e luz quentinha—que bom gosto você tem!',
        // 用途：结课夸奖第 2 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: 'Parabéns pelas 1.000 moedas de platina de prêmio! Depois você pode mudar luzes e móveis quando quiser ou comprar mansões maiores!',
      },
      male: {
        // 用途：大地图「建造」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openBuild: 'Toque em 「Construir」.',
        // 用途：建造弹窗「房屋」页签一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tabHouse: 'Abra a aba 「Casas」.',
        // 用途：建造弹窗「独栋单间」卡片一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        pickCabin: 'Escolha 「Mini casa」.',
        // 用途：地图摆放房屋「确认放置」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Bom lugar—use 「Colocar」.',
        // 用途：大地图点击已摆放房屋一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapCabin: 'Toque em 「Mini casa」.',
        // 用途：屋顶气泡「进入」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        enterCabin: 'Toque em 「Entrar」.',
        // 用途：室内「装修」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openDecorate: 'Abra 「Decorar」.',
        // 用途：室内装修分类页签一环（赫曼），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: 'Abra a aba 「{tab}」.',
        // 用途：室内地板／墙面／门材质选择一环（赫曼），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: 'Escolha 「{item}」.',
        // 用途：室内点击目标房间预览材质一环（赫曼），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: 'Toque em 「{room}」.',
        // 用途：室内点击内门预览门样式一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'Toque na porta interna.',
        // 用途：室内材质与内门「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: 'Gostou? Toque 「Confirmar」.',
        // 用途：室内选择家具卡片一环（赫曼），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: 'Selecione 「{item}」.',
        // 用途：室内家具「旋转」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: 'Use 「Girar」 para ajustar.',
        // 用途：室内家具「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Ficou ótimo—「Confirmar」.',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'A casa ficou bem assentada. Você recebeu 2.200 moedas de platina para decorar—vamos entrar para conhecer.',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Boas-vindas ao seu novo lar. As 2.200 moedas de platina cobrem o acabamento e os móveis essenciais. Vamos começar por pisos, paredes e porta.',
        // 用途：硬装完成短赞，转场布置卫浴间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'O acabamento ficou muito harmonioso. Agora vamos mobiliar 「Banho e WC」 com calma.',
        // 用途：卫浴完成短赞，转场布置单间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Banho e WC」 ficou bem caprichado. Vamos agora arrumar o cantinho de 「Estúdio」.',
        // 用途：结课夸奖第 1 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'Que lar acolhedor! As cores, a divisão dos espaços, os móveis e a luz quentinha mostram um gosto admirável.',
        // 用途：结课夸奖第 2 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: 'Parabéns por conquistar as 1.000 moedas de platina! Sempre que quiser, pode mudar luzes e móveis ou construir casas maiores.',
      },
    },
    // 夜班机器人一套，全部岗位共用；merchant 与 warehouse 的 amount 同键同文
    robot: {
      // 用途：地图段目标建筑旁小气泡（夜班机器人），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
      building: 'Toque em {building}.',
      // 用途：生产页点开产线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      open: 'Abra a linha.',
      // 用途：安排按钮一环（夜班机器人），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      assign: 'Toque em 「{action}」.',
      // 用途：目标品项一环（夜班机器人），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
      choice: 'Selecione 「{item}」.',
      // 用途：改动排产确认窗「改吧」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmPlan: 'Confira e use 「Alterar」.',
      // 用途：购买产线按钮一环（夜班机器人），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      buy: 'Toque em 「{buy}」.',
      // 用途：「选择位置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pick: 'Toque em 「Escolher」.',
      // 用途：「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      place: 'Toque em 「Colocar」.',
      // 用途：产线「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      upgrade: 'Toque em 「Melhorar」.',
      // 用途：产线升级「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmUpgrade: '「Confirmar melhoria」.',
      // 用途：目标订单卡（打开订单详情）一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openOrder: 'Abra o pedido.',
      // 用途：订单卡「立即交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliverNow: '「Entregar agora」.',
      // 用途：订单卡「交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliver: 'Toque em 「Entregar」.',
      // 用途：订单卡「接受」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accept: 'Toque em 「Aceitar」.',
      // 用途：生产页页脚「加速」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accelerate: 'Toque em 「Acelerar」.',
      // 用途：加速弹窗「加速」确认一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmAccelerate: 'Toque em 「Acelerar」.',
      // 用途：行脚商「远征」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabExpedition: 'Toque em 「Expedição」.',
      // 用途：「近郊集市」路线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      route: '「Feira dos arredores」.',
      // 用途：「一键装货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      autoLoad: 'Toque em 「Carregar」.',
      // 用途：「出发」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      start: 'Toque em 「Partir」.',
      // 用途：出发确认弹窗确认按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      startConfirm: 'Confirme a partida.',
      // 用途：「领取奖励」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      claim: '「Resgatar recompensas」',
      // 用途：行脚商「卖出」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabSell: 'Toque em 「Vender」.',
      // 用途：行脚商卖出与仓库出售的数量进度条一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      amount: 'Arraste para escolher.',
      // 用途：行脚商求购品「选择数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      chooseAmount: '「Escolher quantidade」.',
      // 用途：「确认卖出」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSell: '「Confirmar venda」.',
      // 用途：仓库「市场行情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      market: 'Toque em 「Cotação」.',
      // 用途：行情弹窗关闭按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      closeMarket: 'Feche a cotação.',
      // 用途：行情弹窗「涨价」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabRising: 'Toque em 「Em alta」.',
      // 用途：行情弹窗今日涨价板目标物品卡片一环（夜班机器人），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
      marketItem: 'Toque em 「{item}」.',
      // 用途：仓库「全部」筛选一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterAll: 'Toque em 「Tudo」.',
      // 用途：目标物品「出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sell: 'Toque em 「Vender」.',
      // 用途：「确认出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSale: '「Confirmar venda」.',
      // 用途：仓库物品「详情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      detail: 'Toque em 「Detalhes」.',
      // 用途：物品详情「留存数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      reserve: '「Estoque mínimo」.',
      // 用途：研究页「研究」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabResearch: 'Toque em 「Pesquisa」.',
      // 用途：研究页「研究一次」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      drawOne: 'Toque em 「Pesquisar 1 vez」.',
      // 用途：研究页「经营改良」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabTech: 'Toque em 「Melhorias」.',
      // 用途：研究树工具栏「可升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterReady: 'Marque 「Evoluível」.',
      // 用途：「代管时长」节点一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      node: '「Gestão offline」.',
      // 用途：经营改良确认窗「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmTech: '「Confirmar melhoria」.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: '「Vender a fazenda」.',
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: 'Seleção de 「{item}」. Entrada prevista em {time}.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'Produção definida. Lote não iniciado.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Linha construída. Próximo: produzir.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Melhoria concluída. Próximos lotes maiores.',
      // 用途：订单「接受」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccept: 'Pedido aceito. Reunir e entregar.',
      // 用途：订单「立即交付」或「交付」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDeliver: 'Entrega concluída. Pagamento creditado.',
      // 用途：胶囊加速弹窗「加速」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccelerate: 'Aceleração concluída. Linha adiantada.',
      // 用途：远征出发确认成功后的收尾句（夜班机器人），{time} 商队剩余时间｜上限：固定部分全角 22，最多 4 行
      doneStart: 'Caravana a caminho. Retorno em {time}.',
      // 用途：远征「领取奖励」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneClaim: 'Recompensas creditadas.',
      // 用途：行脚商「确认卖出」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSell: 'Venda concluída.',
      // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSale: 'Venda concluída. Moedas creditadas.',
      // 用途：点开「留存数量」后在留存面板上方说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneReserve: 'Digite mais de 0 e pressione 「Salvar」.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'Gestão offline ampliada. +15 pontos avançados.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Resultado registrado.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Oferta exibida. Confira antes de vender.',
      // 用途：商业页未建商店卡「前往建造」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceBuild: 'Toque em 「Ir construir」.',
      // 用途：地图摆放商店「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commercePlace: 'Toque em 「Colocar」.',
      // 用途：商店放置成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceBuild: 'Loja construída. Próximo: abastecer prateleiras.',
      // 用途：商业页已建商店卡「查看商店」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceOpen: 'Toque em 「Ver loja」.',
      // 用途：商店详情「一键补货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceRestock: 'Toque em 「Repor tudo」.',
      // 用途：商店补货成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceRestock: 'Reposição concluída. Sem ação necessária. Venda automática do mais caro a cada minuto; aguarde o crédito.',
      // 用途：商店详情库存或营销升级「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceUpgrade: 'Toque em 「Melhorar」.',
      // 用途：商店升级成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceUpgrade: 'Melhoria concluída. Desempenho da loja aumentado.',
      // 用途：大地图「建造」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openBuild: 'Toque em 「Construir」.',
      // 用途：建造弹窗「房屋」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabHouse: 'Toque em 「Casas」.',
      // 用途：建造弹窗「独栋单间」卡片一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pickCabin: 'Selecione 「Mini casa」.',
      // 用途：地图摆放房屋「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      placeCabin: 'Toque em 「Colocar」.',
      // 用途：大地图点击已摆放房屋一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapCabin: 'Toque em 「Mini casa」.',
      // 用途：屋顶气泡「进入」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      enterCabin: 'Toque em 「Entrar」.',
      // 用途：室内「装修」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openDecorate: 'Toque em 「Decorar」.',
      // 用途：室内装修分类页签一环（夜班机器人），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
      tabDecor: 'Abra a aba 「{tab}」.',
      // 用途：室内地板／墙面／门材质选择一环（夜班机器人），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
      pickSurface: 'Selecione 「{item}」.',
      // 用途：室内点击目标房间预览材质一环（夜班机器人），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
      tapRoom: 'Toque em 「{room}」.',
      // 用途：室内点击内门预览门样式一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapDoor: 'Toque na porta interna.',
      // 用途：室内材质与内门「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSurface: 'Toque em 「Confirmar」.',
      // 用途：室内选择家具卡片一环（夜班机器人），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
      pickFurniture: 'Selecione 「{item}」.',
      // 用途：室内家具「旋转」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      rotateFurniture: 'Toque em 「Girar」.',
      // 用途：室内家具「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmFurniture: 'Toque em 「Confirmar」.',
      // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterEnter: 'Casa colocada. 2.200 moedas de platina creditadas para obra. Toque em 「Mini casa」 e selecione 「Entrar」.',
      // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWelcome: 'Interior acessado. 2.200 moedas de platina cobrem acabamento e móveis essenciais. Inicie por pisos, paredes e porta.',
      // 用途：硬装完成短赞，转场布置卫浴间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWashroom: 'Acabamento concluído. Próxima etapa: mobiliar 「Banho e WC」.',
      // 用途：卫浴完成短赞，转场布置单间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterStudio: '「Banho e WC」 concluído. Próxima etapa: mobiliar 「Estúdio」.',
      // 用途：结课夸奖第 1 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse1: 'Decoração concluída. Cores, setorização, móveis e iluminação quente dentro do padrão ideal.',
      // 用途：结课夸奖第 2 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse2: 'Prêmio total de 1.000 moedas de platina creditado. Ajuste luzes e móveis ou adquira casas maiores quando desejar.',
    },
  },
};
