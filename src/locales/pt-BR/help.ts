// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。管理员帮助正文：新手任务引导、排产／购置／升级提示、研发引导、页面介绍与各角色页面情境提示，以及其中引用的设施、按钮名称与强调词。
// 「」内为按钮或页面名称，界面按「」自动标红；译文中按钮名称须与对应按钮文字一致，并保留可识别的引号。
// 「管理员气泡」：320 逻辑像素竖屏下管理员横幅气泡，文字宽约 165px，基准 14px 字，3 行内放下，超出整体缩小字号；
// 单行约全角 11／半角 21，故正文上限写作「多行，单段建议全角 33 以内（管理员气泡）」。
// 参数：{slot} 为「第 N 个 设施」短语（见 format.slot）；{name}、{item} 为物品名；{purchase}、{button} 为按钮名；
// {place} 为设施名或页面名；{target} 为目标等级；{what} 为扩建对象（addMore）或研究可解锁的对象类别（见 research.targets）；{minutes}、{left} 为已格式化数字；{branch} 为来源分类名；
// {next} 为下一项任务的完整引导句；{text} 为引导正文。
export default {
  format: {
    // 用途：引导句中的工位序号短语，{index} 为序号，{place} 为设施名，如「第2个料坊位」｜上限：全角 8／半角 14
    slot: '{index} · {place}',
  },
  // 用途：引导句中的设施名称，按设施种类 C 田地／L 畜牧／F 鱼塘／M 矿洞／I 料坊／P 工房｜上限：全角 4／半角 8
  places: { C: 'Terreno', L: 'Criatório', F: 'Viveiro', M: 'Mina', I: 'Posto de processamento', P: 'Posto de fabricação' },
  // 用途：引导句中引用的购置按钮名称，须与各生产页购置按钮文字一致｜上限：全角 6／半角 12
  purchases: { C: 'Comprar terreno', L: 'Comprar criatório', F: 'Comprar viveiro', M: 'Comprar mina', I: 'Adicionar posto de processamento', P: 'Adicionar posto de fabricação' },
  // 用途：扩建引导中的扩建对象（田地、料坊、工房）｜上限：全角 6／半角 12
  additions: { C: 'um terreno', I: 'um posto de processamento', P: 'um posto de fabricação' },
  // 用途：引导句中引用的空位排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  assignments: { C: 'Semear', L: 'Iniciar criação', F: 'Iniciar criação', M: 'Extrair', I: 'Escolher receita', P: 'Escolher receita' },
  // 用途：引导句中引用的更换排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  replacements: { C: 'Trocar cultura', L: 'Trocar espécie', F: 'Trocar espécie', M: 'Trocar minério', I: 'Trocar receita', P: 'Trocar receita' },
  buttons: {
    // 用途：引导句中引用的「批量管理」按钮名称，须与生产页按钮文字一致｜上限：全角 5／半角 10
    batchManage: 'Gestão em grupo',
    // 用途：工位缺料提示中引用的「查看来源」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    viewSource: 'Ver origem',
    // 用途：工位闲置提示中引用的「选择配方」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    chooseRecipe: 'Escolher receita',
  },
  emphasis: {
    // 用途：买卖未开放提示中额外标红的词，须与行脚商页买入／卖出条件卡标题（merchant.gate.title）一致｜上限：全角 6／半角 12
    merchantConditions: "Condições de comércio",
  },
  // 用途：田地／畜牧／鱼塘／矿洞页尚无设施时提示中额外标红的词（未出现在正文中的词不显示）｜上限：每项全角 6／半角 12
  facilityEmphasis: {
    field: ['Comprar terreno', 'Semear', 'Plantar sementes', 'Adicionar terreno'],
    livestock: ['Comprar criatório', 'Escolher um animal', 'Animal adequado', 'Construir criatório', 'Adicionar criatório'],
    fish: ['Comprar viveiro', 'Escolher um peixe', 'Espécie de peixe', 'Construir viveiro', 'Adicionar viveiro'],
    mine: ['Comprar mina', 'Escolher minério', 'Tipo de minério', 'Comprar uma mina', 'Preparar mina'],
  },
  // 排产、购置、升级引导。robot 为夜班代工机器人（男女共用）；其余按角色与性别。
  // 缺少的条目由代码按固定规则回退（addMore 用本角色 buy，其他用 tasks 同性别），各语言保持与简体中文相同的键集合。
  production: {
    robot: {
      // 用途：机器人·尚无生产位置时的购置引导（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buy: 'Nenhuma instalação disponível. Selecione 「{purchase}」, confira o valor e toque em 「Confirmar compra」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'A tarefa exige outra instalação. Selecione 「{purchase}」, confira o valor e toque em 「Confirmar compra」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Expansão exigida · {what}. Selecione 「{purchase}」, confira o valor e toque em 「Confirmar compra」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Saldo insuficiente. Use 「Vender」 no armazém. Quando alcançar o valor, volte e selecione 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Saldo insuficiente para melhorar. Use 「Vender」 no armazém. Quando alcançar o valor, abra 「Gestão em grupo」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: '{slot} sem produção. Toque em 「{button}」 e escolha 「{name}」.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} sem produção. Toque em 「{button}」 e selecione a espécie.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 ainda está bloqueado. Em Pesquisa, toque em 「Pesquisar 1 vez」 e volte à produção quando sair.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: '「{name}」 em produção. Ao fim da contagem, entra no armazém e conta para a tarefa.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Produção de 「{name}」 definida. Começa com material suficiente e vai para o armazém ao terminar.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '{slot} precisa de 「{item}」. Toque em 「Ver origem」. A produção de 「{name}」 começa quando houver material.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: '{slot} precisa de 「{item}」. Toque em 「Ver origem」. O lote começa quando houver material.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} aguardando orientação. Use 「Escolher receita」 para definir a produção.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Objetivo · {place} no nível {target}. Selecione em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: '{place} pode melhorar. Toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Primeiro você precisa de onde produzir. Toque em 「{purchase}」 e, se der, em 「Confirmar compra」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Vamos construir mais um. Toque em 「{purchase}」 e, se o valor servir, em 「Confirmar compra」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Vamos adicionar {what}. Toque em 「{purchase}」 e, se o valor servir, em 「Confirmar compra」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Falta um pouquinho. Use 「Vender」 no armazém e, quando juntar as moedas, volte a 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta um pouco para melhorar. Use 「Vender」 no armazém e depois abra 「Gestão em grupo」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Pode usar {slot}. Toque em 「{button}」 e escolha 「{name}」.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda está bloqueado. Vá a Pesquisa e toque em 「Pesquisar 1 vez」. Se sair, volte aqui!',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já está em produção. Só esperar entrar no armazém para contar.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já está na lista. Quando tiver material, começa por conta própria e vai direto para o armazém.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} ainda precisa de 「{item}」. Toque em 「Ver origem」. A produção de 「{name}」 começa quando tudo estiver pronto.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} ainda precisa de 「{item}」. Toque em 「Ver origem」. O lote começa quando tudo estiver pronto.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de {place} no nível {target}. Escolha em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} já pode melhorar. Toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Ainda falta onde produzir. Toque em 「{purchase}」 e confira o valor antes de 「Confirmar compra」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Adicione mais um. Toque em 「{purchase}」 e confira o valor antes de 「Confirmar compra」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Adicione {what}. Toque em 「{purchase}」 e confira o valor antes de 「Confirmar compra」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'O dinheiro não dá para comprar. Use 「Vender」 no armazém e volte a 「{purchase}」 quando tiver o suficiente.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'O dinheiro não dá para melhorar. Use 「Vender」 no armazém e depois abra 「Gestão em grupo」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Defina 「{name}」 em {slot}. Toque em 「{button}」 para escolher.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Desbloqueie 「{name}」 antes: em Pesquisa, toque em 「Pesquisar 1 vez」 e volte quando sair.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está em produção. Espere a contagem acabar. A tarefa conta a entrada no armazém.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Produção de 「{name}」 definida. Com material suficiente, começa sozinha e vai ao armazém.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} precisa de 「{item}」. Use 「Ver origem」. 「{name}」 começa quando houver material.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} precisa de 「{item}」. Use 「Ver origem」. O lote começa quando houver material.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de {place} no nível {target}. Selecione em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} já pode melhorar. Use 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Com outro terreno dá para plantar mais. Toque em 「{purchase}」, confira o valor e toque em 「Confirmar compra」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Falta dinheiro para outro terreno. Use 「Vender」 no armazém e volte a 「{purchase}」 quando puder.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta dinheiro para a melhoria. Use 「Vender」 no armazém e volte a 「Gestão em grupo」 quando puder.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'A terra em {slot} está vazia. Toque em 「{button}」 e plante 「{name}」.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não temos sementes de 「{name}」. Vá a Pesquisa e toque em 「Pesquisar 1 vez」. Quem sabe sai!',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está crescendo. Espere a contagem acabar. A colheita vai direto para o armazém.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já está escolhido. Com material suficiente começa, e quando amadurece vai ao armazém.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de um terreno no nível {target}. Selecione-o em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá para melhorar terrenos e colher mais. Toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Quer outro terreno? Toque em 「{purchase}」 e só toque em 「Confirmar compra」 depois de conferir o valor.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Tá sem dinheiro? Use 「Vender」 no armazém e volte a 「{purchase}」 quando juntar o suficiente.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Tá sem dinheiro? Use 「Vender」 no armazém e volte a 「Gestão em grupo」 quando juntar o suficiente.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} está vazio, que pena. Toque em 「{button}」 e plante 「{name}」.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta semente de 「{name}」. Em Pesquisa, toque em 「Pesquisar 1 vez」 e plante quando sair.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está crescendo. Deixe quieto. Quando der o tempo, vai direto pro armazém.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já está na fila. Com material, começa por conta própria e vai direto pro armazém.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Falta um terreno no nível {target}. Escolha em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá para melhorar e colher mais. Toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Vamos fazer um criatório! Toque em 「{purchase}」 e 「Confirmar compra」 pra escolher um bichinho!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Com outro criatório dá pra criar mais bichinhos! Toque em 「{purchase}」 e depois em 「Confirmar compra」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Opa, falta dinheiro! Use 「Vender」 no armazém e corra de volta pra 「{purchase}」 quando der!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Opa, falta dinheiro pra melhorar! Use 「Vender」 no armazém e volte logo pra 「Gestão em grupo」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} está vazio! Toque em 「{button}」 e traga 「{name}」!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Quer criar 「{name}」? Vá a Pesquisa e toque em 「Pesquisar 1 vez」 até sair!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está comendo bem! Quando o tempo acabar, a produção entra no armazém!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já está no lugar! Juntou material, começa. Depois vai direto pro armazém!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de um criatório no nível {target}! Escolha em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar o criatório! Toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Primeiro faça um criatório pros animais. Toque em 「{purchase}」 e, se der, em 「Confirmar compra」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Um segundo criatório dá mais espaço. Toque em 「{purchase}」 e, se der, em 「Confirmar compra」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Falta um pouquinho, sem pressa. Use 「Vender」 no armazém e volte pra 「{purchase}」 quando der.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta um pouco pra melhorar, sem pressa. Use 「Vender」 no armazém e volte pra 「Gestão em grupo」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Que tal 「{name}」 em {slot}? É só tocar em 「{button}」 e escolher.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda está bloqueado. Em Pesquisa, toque em 「Pesquisar 1 vez」 e crie quando sair.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já está no criatório. Quando o tempo acabar, o lote vai direto pro armazém.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já está no lugar. Quando tiver alimento, começa sozinho e vai direto pro armazém.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de um criatório no nível {target}. Escolha em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar os criatórios. Quando puder, toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Compre o viveiro e deixe os peixes comigo! Toque em 「{purchase}」 e depois em 「Confirmar compra」!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Pode trazer outro viveiro! Toque em 「{purchase}」 e depois em 「Confirmar compra」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Falta dinheiro? Então venda! Toque em 「Vender」 no armazém e volte pra 「{purchase}」 quando der!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta pra melhorar? Então venda! Toque em 「Vender」 no armazém e volte pra 「Gestão em grupo」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} vai criar 「{name}」! Toque em 「{button}」 e escolha!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda está bloqueado. Vá a Pesquisa e toque em 「Pesquisar 1 vez」. Quando sair, eu crio!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está crescendo e eu tô de olho! Quando o tempo acabar, vai direto pro armazém.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já está no lugar! Quando tiver insumos, começa. O lote vai direto pro armazém.',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de um viveiro no nível {target}! Escolha em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar os viveiros! Toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Sem viveiro, não tem onde botar peixe. Toque em 「{purchase}」 e, se o valor estiver bom, em 「Confirmar compra」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Só um viveiro fica apertado. Toque em 「{purchase}」 e, se o valor estiver bom, em 「Confirmar compra」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'A carteira tá mais rasa que o viveiro, hein? Use 「Vender」 no armazém e depois volte a 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'A carteira ainda não aguenta uma melhoria. Use 「Vender」 no armazém e volte a 「Gestão em grupo」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tá tão vazio em {slot} que dá pra ouvir eco. Toque em 「{button}」 e coloque 「{name}」 lá.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sem desbloquear 「{name}」, nem com anzol. Vá a Pesquisa e tente a sorte em 「Pesquisar 1 vez」.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está crescendo. Apressar não faz nadar mais rápido. Quando o tempo acabar, vai direto pro armazém.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já está no lugar. Com material suficiente começa, e nem precisa pescar pra ir ao armazém.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Agora precisamos de um viveiro no nível {target}. Selecione em 「Gestão em grupo」. Toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar os viveiros, boa. Use 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Primeiro compre uma mina. Toque em 「{purchase}」 e 「Confirmar compra」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Abra outra mina. Toque em 「{purchase}」 e 「Confirmar compra」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Falta dinheiro. …Use 「Vender」 no armazém e volte a 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta dinheiro pra melhorar. …Use 「Vender」 no armazém e volte a 「Gestão em grupo」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot}. Toque em 「{button}」. Escolha 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」… bloqueado. Pesquisa, 「Pesquisar 1 vez」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Extraindo 「{name}」. Aguarde. Vai pro armazém.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já está na fila. Com material, começa. Vai pro armazém sozinho.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Mina no nível {target}. Em 「Gestão em grupo」, selecione e toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Dá pra melhorar minas. 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」, 「Confirmar melhoria」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'A extração exige uma mina. Toque em 「{purchase}」. Confira o valor e toque em 「Confirmar compra」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Abra outra mina. Toque em 「{purchase}」. Confira o valor e toque em 「Confirmar compra」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Saldo insuficiente. Use 「Vender」 no armazém e volte a 「{purchase}」 quando puder.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Saldo insuficiente para melhorar. Use 「Vender」 no armazém e volte a 「Gestão em grupo」 quando puder.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Extraia em {slot}. Toque em 「{button}」 e escolha 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não dá pra extrair 「{name}」. Em Pesquisa, toque em 「Pesquisar 1 vez」 e volte quando sair.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 em extração. Deixe o lote terminar. Ele vai direto para o armazém.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 selecionado. Com material suficiente, começa e vai ao armazém por conta própria.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de uma mina no nível {target}. Selecione em 「Gestão em grupo」, toque em 「Melhorar」, confira o valor e toque em 「Confirmar melhoria」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Uma mina melhor extrai mais. Use 「Gestão em grupo」, 「Selecionar tudo」 e 「Melhorar」. Confira o valor e toque em 「Confirmar melhoria」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Falta posto. Toque em 「{purchase}」 e 「Confirmar compra」. Mãos à obra.',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Falta dinheiro. Use 「Vender」 no armazém e volte a 「{purchase}」.',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta dinheiro pra melhoria. Use 「Vender」 no armazém e volte a 「Gestão em grupo」.',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ponha 「{name}」 em {slot}. Toque em 「{button}」 e escolha.',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 está bloqueado. Em Pesquisa, toque em 「Pesquisar 1 vez」.',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 em produção. Espere. Quando terminar, vai direto pro armazém.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 na fila. Juntou material, começa. Terminou, vai pro armazém.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} precisa de 「{item}」 pra fazer 「{name}」. Use 「Ver origem」. Com tudo à mão, começa.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} precisa de 「{item}」 pra fazer o lote. Use 「Ver origem」. Com tudo à mão, começa.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} parado. Toque em 「Escolher receita」 e escolha.',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de {place} no nível {target}. Selecione em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} pode melhorar. 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」, 「Confirmar melhoria」. Pronto.',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Para fazer mais um lote, precisamos de outro posto. Toque em 「{purchase}」, confira o preço e depois toque em 「Confirmar compra」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ainda não dá para outro posto, sem pressa. Use 「Vender」 no armazém e volte a 「{purchase}」 quando tiver o suficiente.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ainda não dá para melhorar, sem pressa. Use 「Vender」 no armazém e volte a 「Gestão em grupo」 depois.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Faça 「{name}」 em {slot}. Toque em 「{button}」, procure na lista e escolha.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta aprender a receita de 「{name}」. Vá a Pesquisa, toque em 「Pesquisar 1 vez」 e volte quando sair.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já está em produção. O lote leva um tempo e, quando termina, vai direto para o armazém.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Já escolheu 「{name}」. Agora é esperar pelo material. A produção começa sozinha e entra no armazém ao terminar.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」 em {slot}. Toque em 「Ver origem」. A produção de 「{name}」 começa com o material em mãos.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Falta 「{item}」 em {slot}. Toque em 「Ver origem」. O lote começa com o material em mãos.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'O que quer fazer em {slot}? Toque em 「Escolher receita」 e separe os materiais.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'A tarefa pede {place} no nível {target}. Selecione em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} pode melhorar e produzir mais por lote. Toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Adicione um posto de fabricação. Toque em 「{purchase}」, confira o valor e toque em 「Confirmar compra」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Saldo insuficiente. Use 「Vender」 no armazém e volte a 「{purchase}」 quando juntar o suficiente.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Saldo insuficiente para melhorar. Use 「Vender」 no armazém e volte a 「Gestão em grupo」 quando juntar o suficiente.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'A bancada de {slot} está limpa. Faça 「{name}」. Toque em 「{button}」 para escolher.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta a receita de 「{name}」. Vá a Pesquisa e toque em 「Pesquisar 1 vez」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está em fabricação. Deixe terminar. O produto vai direto ao armazém.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 definido. Com material suficiente, começa e vai direto para o armazém.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」 em {slot}. Toque em 「Ver origem」. O lote começa com todo o material.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} está vazio. Toque em 「Escolher receita」 e decida o que fabricar.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de {place} no nível {target}. Selecione em 「Gestão em grupo」, toque em 「Melhorar」 e confira o valor antes de 「Confirmar melhoria」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} pode melhorar e render mais. Toque em 「Gestão em grupo」, 「Selecionar tudo」 e 「Melhorar」. Confira o valor antes de 「Confirmar melhoria」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Para mais um lote, adicione um posto de fabricação. Toque em 「{purchase}」 e veja o valor antes de 「Confirmar compra」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Se faltarem moedas, venda primeiro. Use 「Vender」 no armazém e volte a 「{purchase}」 depois.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Se faltar para melhorar, venda primeiro. Use 「Vender」 no armazém e volte a 「Gestão em grupo」 depois.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Posso ensinar a fazer 「{name}」. Em {slot}, toque em 「{button}」 e procure na lista.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Você ainda não tem a receita de 「{name}」. Em Pesquisa, toque em 「Pesquisar 1 vez」 e fabrique quando sair.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ainda não está no ponto. Espere. Ao fim da contagem, vai direto para o armazém.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Já escolheu 「{name}」. Agora siga a receita. Com material suficiente, a fabricação e o armazenamento são automáticos.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」 em {slot}. Toque em 「Ver origem」 para encontrar. Com material suficiente, o lote começa.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Quer aprender o quê? {slot} está vazio. Toque em 「Escolher receita」 para decidir.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de {place} no nível {target}. Selecione em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」. Um nível por vez.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} pode melhorar. A mesma técnica rende mais produtos. Toque em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
  },
  // 研究引导分句：按顺序拼接 here／go／away（所在页面）、lack／points（普通研发点不足时），各为完整句。
  // {what} 为 targets 中的解锁对象类别；研究抽取有随机性，分句只说「有机会解锁」，不点名具体项目。
  // 葡萄牙语：targets 采用不带冠词的复数名词，可直接接在 desbloquear／há／sem 之后。
  research: {
    // 用途：研究引导分句与无品种购置提示中的解锁对象类别，按 L 牲畜／F 鱼／M 矿／IL 畜牧加工／IF 水产加工／IM 矿业加工／
    // mixed 多来源商品／product 商品｜上限：每项全角 8／半角 15
    targets: {
      L: 'raças animais', F: 'tipos de peixe', M: 'minérios', IL: 'receitas pecuárias', IF: 'receitas de pescado', IM: 'receitas minerais',
      mixed: 'receitas combinadas', product: 'receitas de produto',
    },
    robot: {
      // 用途：机器人·在研究页时的研究操作分句｜上限：单句建议全角 30 以内（管理员气泡）
      here: 'Em 「Pesquisa」, toque várias vezes em 「Pesquisar 1 vez」. Há chance de desbloquear {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'Vá a Pesquisa e toque várias vezes em 「Pesquisar 1 vez」. Há chance de desbloquear {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Pontos de pesquisa básicos insuficientes. Entregue pedidos primeiro.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Toque aqui várias vezes em 「Pesquisar 1 vez」. Pode ser que você desbloqueie {what}!',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Toque várias vezes em 「Pesquisar 1 vez」. Pode ser que você desbloqueie {what}!',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Vá a Pesquisa e pesquise algumas vezes. Pode ser que você desbloqueie {what}!',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Faltam pontos de pesquisa básicos. Entregue pedidos primeiro.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Toque várias vezes em 「Pesquisar 1 vez」. Há chance de desbloquear {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: '「Pesquisar 1 vez」 algumas vezes. Há chance de desbloquear {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Vá a Pesquisa e pesquise algumas vezes. Há chance de desbloquear {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Faltam pontos de pesquisa básicos. Entregue pedidos.',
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
      orderPlan: "No cartão do pedido aceito, pressione 「Plano de pedido」 e 「Confirmar programação」.",
      // 用途：机器人·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Aceite um 「Pedido desafio」. Com estoque suficiente, pressione 「Entregar」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expedição bloqueada. Tipos de matérias-primas e intermediários produzidos: {count} de 10.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Pressione 「Carregar」, escolha a rota e pressione 「Partir」. No retorno, 「Resgatar recompensas」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Comércio bloqueado. Consulte 「Condições de comércio」 na aba 「Comprar」.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Em 「Comprar」 pressione 「Confirmar compra」 ou em 「Vender」 pressione 「Confirmar venda」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Cotação bloqueada. Valor de produção exigido nesta rodada: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Em 「Cotação」, venda um item da aba 「Em alta」.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Selecione um personagem em 「Personagens」. Pressione 「Dar presente」 e 「Confirmar presente」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Retribuição disponível. Abra o perfil em 「Personagens」 e pressione 「Resgatar」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "A retribuição chega no dia seguinte. Dê um presente primeiro.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Menos de 100 cápsulas do tempo. Fontes: retribuições, caixas de balões e tarefas.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Durante a produção, pressione 「Acelerar」 no rodapé, selecione a quantidade e pressione 「Acelerar」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Caixas de balões surgem ao acaso no Mapa. Toque para coletar.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Meta: desbloquear a receita de 「Pacote de pão rústico」. Em 「Pesquisa」, toque em 「Pesquisar 1 vez」 para desbloquear.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Selecione um pedido e toque em 「Aceitar」. Quando tiver estoque, toque em 「Entregar」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'A contagem de pedidos ainda não começou. Fabrique um lote e armazene-o primeiro.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Próximo pedido previsto em {minutes} min.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Próximo pedido previsto em {minutes} min. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Próximo pedido previsto em {minutes} min. Vá a 「{place}」. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Há um pedido pronto. Abra-o e toque em 「Entregar」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltam {left} un. de 「{item}」. Complete o estoque e toque em 「Entregar」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: '「{name}」 ainda não pode ser desbloqueado.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Pontos de pesquisa básicos insuficientes. Entregue pedidos primeiro.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Use 「Vender」 no armazém, escolha a quantidade e toque em 「Confirmar venda」. Ou reúna os itens e toque em 「Entregar」 em Pedidos.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Meta: desbloquear 「Cana-de-açúcar」. Em 「Pesquisa」, toque em 「Pesquisar 1 vez」 para desbloquear.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Só o trigo está disponível. Em Pesquisa, toque em 「Pesquisar 1 vez」 para desbloquear 「Cana-de-açúcar」. Volte à lavoura e use 「Trocar cultura」.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Abra os detalhes de um item, selecione 「Estoque mínimo」, digite um valor maior que 0 e toque em 「Salvar」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Desbloqueie três receitas de produtos. Em 「Pesquisa」, toque em 「Pesquisar 1 vez」. Cada nova receita de produto conta.',
      // 用途：机器人·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Ainda faltam receitas de produtos.',
      // 用途：机器人·图鉴20种任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Desbloqueie vinte itens para o catálogo. Em Pesquisa, toque em 「Pesquisar 1 vez」. Itens novos entram sozinhos.',
      // 用途：机器人·分支品种未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Espécies ainda bloqueadas · {branch}.',
      // 用途：机器人·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Nenhuma receita de processamento desbloqueada · {branch}.',
      // 用途：机器人·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'As receitas de produtos combinados ainda estão bloqueadas.',
      // 用途：机器人·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ainda não há {what}. 「{purchase}」 indisponível.',
      // 用途：机器人·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'A produção acumulada ainda não permite vender. Quando atingir a meta, confira os ganhos e o que será zerado em 「Vender a fazenda」. Toque em 「Confirmar venda」.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'A produção acumulada permite vender. Confira os ganhos e o que será zerado em 「Vender a fazenda」. Toque em 「Confirmar venda」.',
      // 用途：机器人·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'A venda ainda está bloqueada. Conclua a sequência inicial em 「Tarefas」.',
      // 用途：机器人·首次经营改良任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Melhore qualquer tecnologia. Em 「Melhorias」, selecione uma opção abaixo do máximo e toque em 「Confirmar melhoria」 quando tiver pontos de pesquisa avançados.',
      // 用途：机器人·升级代管时长任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Melhore 「Gestão offline」. Selecione em 「Melhorias」 e toque em 「Confirmar melhoria」 quando tiver pontos de pesquisa avançados.',
      // 用途：机器人·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Faltam pontos de pesquisa avançados. Ganhe pontos em 「Vender a fazenda」, selecione em 「Melhorias」 e toque em 「Confirmar melhoria」.',
      // 用途：机器人·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Faltam pontos de pesquisa avançados. Ganhe pontos em 「Vender a fazenda」, selecione 「Gestão offline」 em 「Melhorias」 e toque em 「Confirmar melhoria」.',
      // 用途：机器人·任务卡送到仓库赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earn: 'Saldo insuficiente. Selecione estoque e use 「Vender」. Quando tiver saldo, volte a 「{place}」 e toque em 「{button}」.',
      // 用途：机器人·仓库页金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earnDone: 'Saldo suficiente. Volte a 「{place}」 e toque em 「{button}」.',
      // 用途：机器人·研究页该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDone: 'Meta desbloqueada. Volte a 「{place}」 e defina a produção.',
      // 用途：机器人·研究页该购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDonePurchase: 'Variedade desbloqueada. Volte a 「{place}」 e toque em 「{purchase}」.',
    },
    female: {
      // 用途：女管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "No cartão do pedido aceito, toque em 「Plano de pedido」 e 「Confirmar programação」. As linhas vão abastecê-lo.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Aceite um 「Pedido desafio」 em Pedidos. Quando tiver os itens, toque em 「Entregar」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Produza 10 tipos de matérias-primas ou itens intermediários para liberar expedições. Já fez {count}.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Em 「Expedição」 toque em 「Carregar」, escolha a rota e toque em 「Partir」. Na volta, 「Resgatar recompensas」.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "O comércio ainda está fechado. Cumpra as duas 「Condições de comércio」 em 「Comprar」.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Escolha um item em 「Comprar」 e toque em 「Confirmar compra」, ou vá a 「Vender」 e toque em 「Confirmar venda」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Continue produzindo. 「Cotação」 abre no Armazém com {value} em valor de produção nesta rodada.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Abra 「Cotação」 no Armazém. Em 「Em alta」, venda algo que tenha no estoque.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Em 「Personagens」 escolha alguém, toque em 「Dar presente」, escolha o presente e toque em 「Confirmar presente」.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Chegou uma retribuição! Abra o perfil em 「Personagens」 e toque em 「Resgatar」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Quem receber um presente hoje vai retribuir amanhã. Dê um agora!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Menos de 100 cápsulas do tempo. Consiga mais com retribuições, caixas de balões e algumas tarefas.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Durante a produção, toque em 「Acelerar」 no rodapé da instalação. Escolha a quantidade e toque em 「Acelerar」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Às vezes passam caixas de balões pelo Mapa. Toque para pegar!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Agora é só a receita. O pão fica pra depois. Em 「Pesquisa」, toque em 「Pesquisar 1 vez」 e aprenda 「Pacote de pão rústico」.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Escolha um pedido e toque em 「Aceitar」. Com o estoque completo, toque em 「Entregar」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Defina um produto pra fabricar e volte a Pedidos depois que ele entrar no armazém.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'O próximo pedido chega em {minutes} min. Pode fazer outra coisa até lá.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'O próximo pedido chega em {minutes} min. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'O próximo pedido chega em {minutes} min. Enquanto isso, vá a 「{place}」. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Já tem tudo! Abra o pedido e toque em 「Entregar」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Você aceitou o pedido. Faltam {left} un. de {item}. Quando estiver pronto, toque em 「Entregar」.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Falta um pouquinho para desbloquear 「{name}」.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'No armazém, toque em 「Vender」 e 「Confirmar venda」. Ou reúna o que falta nos pedidos que aceitou e entregue.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Desbloqueie a cana primeiro. Em 「Pesquisa」, é só tocar em 「Pesquisar 1 vez」.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Por enquanto só dá pra plantar trigo. Em Pesquisa, toque em 「Pesquisar 1 vez」 para desbloquear 「Cana-de-açúcar」. Volte à lavoura e toque em 「Trocar cultura」.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Guarde um pouco de insumo para depois. Abra os detalhes de um item, toque em 「Estoque mínimo」, digite algo acima de 0 e toque em 「Salvar」.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'A meta é desbloquear três receitas de produtos. Toque algumas vezes em 「Pesquisar 1 vez」 em 「Pesquisa」. Cada receita nova conta.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Desbloqueie mais uma receita de produto.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'O catálogo precisa chegar a vinte itens desbloqueados. Em Pesquisa, toque em 「Pesquisar 1 vez」. Todo item novo entra no catálogo.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Ainda sem espécies · {branch}.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Ainda sem receitas de processamento · {branch}.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Ainda sem receitas de produtos combinados.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ainda não tem {what}, então 「{purchase}」 vai ter que esperar.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Ainda falta produção acumulada para vender. Quando der, confira os ganhos e o que será zerado em 「Vender a fazenda」. Depois toque em 「Confirmar venda」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Já produziu o suficiente. Confira os ganhos e o que será zerado e toque em 「Vender a fazenda」 e 「Confirmar venda」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'A venda fica disponível após as tarefas iniciais. Conclua a sequência em 「Tarefas」.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Faça uma melhoria. Em 「Melhorias」, escolha uma opção abaixo do máximo e toque em 「Confirmar melhoria」 se tiver pontos de pesquisa avançados.',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Desta vez melhore 「Gestão offline」. Selecione em 「Melhorias」 e toque em 「Confirmar melhoria」 quando tiver pontos de pesquisa avançados.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Você ganha pontos de pesquisa avançados em 「Vender a fazenda」. Depois escolha em 「Melhorias」 e toque em 「Confirmar melhoria」.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Ganhe pontos de pesquisa avançados em 「Vender a fazenda」. Depois escolha 「Gestão offline」 em 「Melhorias」 e toque em 「Confirmar melhoria」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "No pedido aceito, use 「Plano de pedido」 e 「Confirmar programação」 para reservar linhas só para ele.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Apareceu um 「Pedido desafio」? Aceite. Com tudo pronto, toque em 「Entregar」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Faltam tipos para a expedição. Faça 10 entre matérias-primas e intermediários. Já tem {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Em 「Expedição」, use 「Carregar」, escolha a rota e 「Partir」. Na volta, 「Resgatar recompensas」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Sem comércio ainda. Veja 「Condições de comércio」 em 「Comprar」 e cumpra as duas.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Negocie com o Mercador. Vale 「Confirmar compra」 ou 「Confirmar venda」.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Atinja {value} de produção nesta rodada para ver 「Cotação」 no Armazém. Continue produzindo.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "No Armazém, toque em 「Cotação」, veja 「Em alta」 e venda algo do estoque.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Em 「Personagens」 escolha alguém, use 「Dar presente」, escolha o item e 「Confirmar presente」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Chegou a retribuição. Abra o perfil em 「Personagens」 e toque em 「Resgatar」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Dê um presente hoje, receba a retribuição amanhã.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Faltam cápsulas para chegar a 100. Pegue mais em retribuições e caixas de balões.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Linha ativa? Toque em 「Acelerar」 embaixo, escolha quanto e toque em 「Acelerar」 de novo.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Viu uma caixa de balão no Mapa? Toque nela e pronto.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Desbloqueie só a receita de 「Pacote de pão rústico」. A fabricação vem depois. Em 「Pesquisa」, toque em 「Pesquisar 1 vez」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Toque em 「Aceitar」, anote a quantidade e toque em 「Entregar」 quando tiver estoque.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Fabrique um lote e deixe entrar no armazém. Depois veja os pedidos.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Faltam {minutes} min para o próximo pedido. Aceite quando chegar.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Faltam {minutes} min para o próximo pedido. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Faltam {minutes} min para o próximo pedido. Vá a 「{place}」 primeiro. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Há um pedido pronto. Toque em 「Entregar」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltam {left} un. de {item} no pedido. Reúna tudo e toque em 「Entregar」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 ainda não pode ser desbloqueado.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Use 「Confirmar venda」 no armazém ou 「Entregar」 em Pedidos. Uma unidade basta.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'O alvo é 「Cana-de-açúcar」. Em 「Pesquisa」, toque em 「Pesquisar 1 vez」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Você só tem trigo. Em Pesquisa, toque em 「Pesquisar 1 vez」 para desbloquear 「Cana-de-açúcar」, volte à lavoura e toque em 「Trocar cultura」. São dois passos.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Vale o valor salvo, acima de 0. Abra os detalhes de um item, toque em 「Estoque mínimo」, digite o valor e toque em 「Salvar」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'A tarefa conta três receitas desbloqueadas. Produzir não conta. Em 「Pesquisa」, toque em 「Pesquisar 1 vez」. Só receita nova de produto conta.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Ainda faltam receitas de produtos.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'O catálogo conta os itens desbloqueados. A meta é vinte. Em Pesquisa, toque em 「Pesquisar 1 vez」. Todo item novo conta.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Nenhuma espécie desbloqueada · {branch}.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Faltam receitas de processamento · {branch}.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Ainda sem receitas de produtos combinados.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Sem {what}, nada de 「{purchase}」 por enquanto.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Falta produção acumulada para vender. Continue produzindo. Quando der, confira os ganhos e o que será zerado em 「Vender a fazenda」 e toque em 「Confirmar venda」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Já produziu o suficiente. Confira os ganhos e o que será zerado. Toque em 「Vender a fazenda」 e 「Confirmar venda」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Conclua as tarefas iniciais antes de vender. Termine a sequência em 「Tarefas」.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Melhore um nível. Escolha em 「Melhorias」 uma opção abaixo do máximo e toque em 「Confirmar melhoria」 quando tiver pontos de pesquisa avançados.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Esta tarefa pede 「Gestão offline」. Escolha em 「Melhorias」 e toque em 「Confirmar melhoria」 quando tiver pontos de pesquisa avançados.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Os pontos de pesquisa avançados vêm de 「Vender a fazenda」. Depois escolha em 「Melhorias」 e toque em 「Confirmar melhoria」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Os pontos de pesquisa avançados vêm de 「Vender a fazenda」. Depois escolha 「Gestão offline」 em 「Melhorias」 e toque em 「Confirmar melhoria」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Não está curioso pra ver a receita do pão? Toque em 「Pesquisar 1 vez」 e aprenda 「Pacote de pão rústico」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Agora é a cana! Toque em 「Pesquisar 1 vez」 e ela se desbloqueia.',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Com mais receitas, dá pra fabricar mais coisas! Toque várias vezes em 「Pesquisar 1 vez」. Cada receita nova de produto conta, até ter três.',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'O que será que muda com uma melhoria? Escolha uma opção abaixo do máximo em 「Melhorias」 e toque em 「Confirmar melhoria」 quando tiver pontos de pesquisa avançados!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Dá pra deixar a fazenda sozinha por mais tempo? Vamos ver! Escolha 「Gestão offline」 em 「Melhorias」 e toque em 「Confirmar melhoria」 quando tiver pontos de pesquisa avançados.',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ainda não dá pra desbloquear 「{name}」. O que será que falta?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Desbloqueie mais uma receita!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'As espécies · {branch} estão escondidas na pesquisa!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Quer ver a receita de processamento · {branch}?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'O que será que sai quando a gente combina os insumos?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem {what}, nada de 「{purchase}」!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'De onde vêm os pontos de pesquisa avançados? De 「Vender a fazenda」! Com os pontos, volte a 「Melhorias」 e toque em 「Confirmar melhoria」.',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Quer ampliar o tempo offline? Ganhe pontos de pesquisa avançados em 「Vender a fazenda」, escolha 「Gestão offline」 e toque em 「Confirmar melhoria」.',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Já está desbloqueado! Volte a 「{place}」, defina a produção e veja o que acontece!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Variedade desbloqueada! Volte a 「{place}」, toque em 「{purchase}」 e já pode começar!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Agora é só desbloquear a receita. Você fabrica o pão depois. Toque em 「Pesquisar 1 vez」 e 「Pacote de pão rústico」 se desbloqueia.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'É a 「Cana-de-açúcar」. Toque em 「Pesquisar 1 vez」 para desbloquear.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Contam as receitas de produtos desbloqueadas, até três. Toque em 「Pesquisar 1 vez」. Só receita nova de produto conta.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Use pontos de pesquisa avançados. Escolha uma opção abaixo do máximo em 「Melhorias」 e toque em 「Confirmar melhoria」 quando tiver pontos.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Para ampliar o tempo offline, escolha 「Gestão offline」 em 「Melhorias」. …Isso. Quando tiver pontos de pesquisa avançados, toque em 「Confirmar melhoria」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ainda não dá pra desbloquear 「{name}」.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Ainda faltam receitas para chegar a três.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'As espécies · {branch} são desbloqueadas pela pesquisa.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Ainda falta receita de processamento · {branch}.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Ainda sem receitas de produtos combinados.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem {what}, 「{purchase}」 ainda não é possível.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Ganhe pontos de pesquisa avançados em 「Vender a fazenda」. Depois, em 「Melhorias」, toque em 「Confirmar melhoria」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Ganhe pontos de pesquisa avançados em 「Vender a fazenda」. Em 「Melhorias」, selecione 「Gestão offline」 e toque em 「Confirmar melhoria」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Já está desbloqueado. Volte a 「{place}」 e defina a produção.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'A variedade já foi desbloqueada. Volte a 「{place}」 e toque em 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Para vender comigo, escolha a quantidade e toque em 「Confirmar venda」. Se aceitou um pedido, toque em 「Entregar」 quando tiver tudo.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Abra os detalhes de um item, toque em 「Estoque mínimo」, digite um número acima de 0 e toque em 「Salvar」. A quantidade é com você.',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Falta dinheiro? Venda do estoque. Escolha alguns itens e toque em 「Vender」. Depois volte a 「{place}」 e toque em 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Conferi as contas e tem moedas. Volte a 「{place}」 e toque em 「{button}」.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Então… no armazém, toque em 「Vender」, escolha a quantidade e toque em 「Confirmar venda」. Também dá para reunir um pedido e tocar em 「Entregar」… se quiser.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Eu deixaria material separado pro processamento. Abra os detalhes de um item, toque em 「Estoque mínimo」, digite algo acima de 0… e toque em 「Salvar」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'É… ainda faltam moedas. Escolha uns itens e toque em 「Vender」… depois volte a 「{place}」 e toque em 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Já tem… moedas suficientes. Volte a 「{place}」 e toque em 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Complete vinte itens no catálogo. Todos os desbloqueados contam. Em Pesquisa, toque em 「Pesquisar 1 vez」. Todo item novo entra no catálogo.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Ainda falta produção acumulada para vender. Produza mais um pouco e confira os ganhos e o que será zerado em 「Vender a fazenda」. Depois toque em 「Confirmar venda」.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Já pode vender. Confira os ganhos previstos e o que será zerado. Toque em 「Vender a fazenda」 e 「Confirmar venda」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Ainda faltam tarefas iniciais. Volte a 「Tarefas」 e complete a sequência antes de vender.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Quantos faltam no catálogo? Em Pesquisa, toque em 「Pesquisar 1 vez」. Todo item novo conta. Desbloqueie vinte ao todo.',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Já quer vender? Ainda falta produção. Continue e depois confira os ganhos em 「Vender a fazenda」 e toque em 「Confirmar venda」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'O que vai fazer na próxima rodada? Confira os ganhos e o que será zerado. Quando decidir, toque em 「Vender a fazenda」 e 「Confirmar venda」.',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Já quer vender? Ainda faltam tarefas iniciais. Volte a 「Tarefas」, termine a sequência e aí a gente conversa.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Tá olhando pra mim por quê? Olha o pedido. Toque em 「Aceitar」 e depois em 「Entregar」 quando tiver tudo.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Ficar aqui no balcão não faz aparecer produto. Fabrique um lote, deixe entrar no armazém e volte.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'O próximo só chega em {minutes} min. …De tanto ficar em pé, a perna não cansa? Senta um pouco.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'O próximo só chega em {minutes} min. Pode sair daí. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'O próximo só chega em {minutes} min. Pode sair daí. Vá a 「{place}」. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Já separei seu pedido. Ainda faltam {left} un. de {item}. Não vá contar errado de novo.',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Contei pra você, tá tudo aí. Tá esperando o quê? Toque em 「Entregar」.',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Confira a quantidade, toque em 「Aceitar」 se quiser e, com tudo em mãos, toque em 「Entregar」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Quer plantar outra coisa? Por enquanto só tem trigo. Em Pesquisa, toque em 「Pesquisar 1 vez」 para desbloquear 「Cana-de-açúcar」. Volte à lavoura e toque em 「Trocar cultura」.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Faltam outras sementes. Em Pesquisa, toque em 「Pesquisar 1 vez」 para desbloquear 「Cana-de-açúcar」, volte à lavoura e toque em 「Trocar cultura」.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Primeiro desbloqueie um animal para criar!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ainda não tem bichinhos pra criar, o criatório vai ter que esperar!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Ainda falta pesquisar a espécie.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ainda não há raças pra criar, o criatório pode esperar.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Desbloqueie um peixe e deixe o resto comigo!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem peixe pra criar, o viveiro fica pra depois!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Sem espécie, não adianta esperar peixe.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem peixe, o viveiro só serviria pra criar água.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Primeiro desbloqueie um minério.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Sem minério. A mina, ainda não dá.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Pesquise o minério antes de extrair.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ainda não há minérios; não é possível comprar a mina.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'Falta receita de processamento · {branch}.' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Aprenda a receita de processamento · {branch}.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Para fazer um produto combinado, encontre a receita.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Comece pela receita do produto combinado.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Local · 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Primeiro vá a 「{place}」. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Faça em 「{place}」. {text}',
  },
  mixedProduct: {
    // 用途：复合商品任务引导开头标明任务标题（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    context: 'Tarefa 「{task}」. {text}',
    // 用途：复合商品尚未排产时提示相应工位和按钮（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    notScheduled: '「{name}」 ainda não está na programação. Toque em 「{button}」 no {slot}.',
  },
  // 工位升级任务中本类工位已达标、需升级另一类工位时的提示。
  otherStation: {
    // 用途：机器人·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Este tipo de posto atingiu o nível. Vá ao outro e toque em 「Melhorar」 e 「Confirmar melhoria」.',
    tasks: {
      // 用途：露斐（及未专设台词的女管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Este tipo de posto está pronto. No outro tipo, toque em 「Melhorar」 e 「Confirmar melhoria」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Este tipo já atingiu o nível. No outro, toque em 「Melhorar」, confira o valor e toque em 「Confirmar melhoria」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'O posto de processamento já atingiu o nível. No outro, toque em 「Melhorar」 e 「Confirmar melhoria」.',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'O posto de processamento já atingiu o nível. No outro tipo, toque em 「Melhorar」, confira o valor e toque em 「Confirmar melhoria」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'O posto de fabricação já atingiu o nível. No outro tipo, toque em 「Melhorar」, confira o valor e toque em 「Confirmar melhoria」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'O posto de fabricação já está pronto. Vá ao outro e toque em 「Melhorar」 e 「Confirmar melhoria」.',
    },
  },
  // 研究页「研究」页签与经营改良提示；qualityAll 在可研究多次时追加在 quality 之后，{name} 为经营改良名称。
  researchHelp: {
    robot: {
      // 用途：机器人·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Pontos de pesquisa básicos suficientes. Toque em 「Pesquisar 1 vez」.',
      // 用途：机器人·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Para várias, toque em 「Pesquisar tudo」.',
      // 用途：机器人·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「{name}」 já pode melhorar em 「Melhorias」. Confira o efeito e o valor antes de tocar em 「Confirmar melhoria」.',
    },
    female: {
      // 用途：芙缇·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Já tem pontos de pesquisa básicos pra pesquisar! O que será que sai? Toque em 「Pesquisar 1 vez」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Sem paciência? 「Pesquisar tudo」.',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Já dá pra melhorar 「{name}」 em 「Melhorias」! Veja o efeito e, se quiser, toque em 「Confirmar melhoria」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Tem pontos de pesquisa básicos pra uma pesquisa. Toque em 「Pesquisar 1 vez」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Para usar tudo, 「Pesquisar tudo」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「{name}」 atende aos requisitos em 「Melhorias」. Confira efeito e valor e toque em 「Confirmar melhoria」.',
    },
  },
  // 庄园管理员在角色管理、成就、统计、出售庄园历史、图鉴、出售庄园、设置页的页面介绍。
  introductions: {
    robot: {
      // 用途：机器人·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Registro carregado. Veja conquistas obtidas e pendentes.",
      // 用途：机器人·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Lista carregada. Consulte afinidade e desejos de hoje, dê presentes ou troque de personagem.',
      // 用途：机器人·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Dados reunidos. Consulte produção, valor estimado do estoque e receita acumulada.',
      // 用途：机器人·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Histórico carregado. Consulte data e valor produzido em cada venda.',
      // 用途：机器人·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Catálogo carregado. Consulte materiais, origens, usos e requisitos de pesquisa.',
      // 用途：机器人·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Venda em espera. Confira os pontos de pesquisa avançados previstos e o início da próxima rodada.',
      // 用途：机器人·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Configurações carregadas. Ajuste o som ou gerencie o save.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Seu progresso está todo aqui. Já viu a próxima meta?",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Aqui estão a afinidade e os desejos de hoje. Também dá pra presentear e trocar de personagem. Cada um tem seu jeito. Vá conhecendo aos poucos.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Veja nesta tela a produção, o valor do estoque e a receita acumulada. Dá pra ver de longe o que precisa de atenção.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Aqui estão as datas e o valor produzido em cada venda da fazenda.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Aqui dá pra ver os materiais, a origem e os usos dos itens. Abra os que faltam para consultar os requisitos de pesquisa.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Antes de vender, confira os pontos de pesquisa avançados previstos e como começa a próxima rodada.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'O som e o save ficam aqui. Ajuste como preferir.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Aqui estão suas conquistas. Qual falta? Escolha uma e vá atrás.",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Quem você quer conhecer primeiro? Aqui estão a afinidade e os desejos de hoje. Também dá pra presentear e trocar de personagem.',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Produção, valor do estoque e receita acumulada, tudo aqui. Onde você acha que falta dar uma força?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Quer rever as contas? Aqui tem a data e a produção de cada venda, pra ver como foi daquela vez.',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Antes de fazer algo, consulte os materiais, a origem e os usos aqui. Abra os itens ausentes para ver os requisitos.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Já tem planos pra próxima rodada? Confira os pontos de pesquisa avançados previstos e como vai começar. Depois a gente conversa.',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ajuste o som aqui. Para importar ou exportar o save, é aqui também.',
    },
  },
  // 用途：页面介绍中额外标红的关键词，须与对应介绍正文中的写法一致（未出现的词不显示）｜上限：每项全角 6／半角 12
  introductionEmphasis: {
    // 用途：成就页介绍额外标红词（管理员气泡）｜上限：每项全角 6／半角 12
    achievements: [],
    managers: ['Afinidade', 'Desejo de hoje', 'Dar presente', 'Trocar personagem'],
    settings: ['Áudio', 'Save'],
    statistics: ['Produção', 'Valor do estoque', 'Receita total'],
    saleHistory: ['Data', 'Valor produzido'],
    codex: ['Material', 'Origem', 'Usos', 'Requisitos de pesquisa'],
    farmSale: ['Pontos de pesquisa avançados', 'Início da próxima rodada'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ainda está sem plantio. Toque em 「{button}」, escolha uma cultura, semeie e veja crescer.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} está vazio, e terra parada não rende. Toque em 「{button}」 e escolha o que plantar.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Ainda não tem animal em {slot}! Toque em 「{button}」 e escolha seu favorito!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} está vazio. Cabe mais bicho. Toque em 「{button}」 e escolha uma espécie.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} está vazio. Vou cuidar desse também! Toque em 「{button}」 e escolha um peixe.',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'O lugar em {slot} já está pronto, só faltam os peixes se apresentarem. Toque em 「{button}」 e escolha uma espécie.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot}… sem extração. Toque em 「{button}」 e escolha um minério.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} ainda está sem extração. Toque em 「{button}」 e escolha um minério para começar.',
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: 'Selecione 「{purchase}」, confira o valor e toque em 「Confirmar compra」.',
    // 用途：机器人·尚无养殖场／鱼塘／矿洞且该类无已解锁品种时的提示，{what} 为解锁对象类别（见 research.targets）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchaseLocked: 'Não há {what} disponíveis. Vá a Pesquisa e toque várias vezes em 「Pesquisar 1 vez」. Há chance de desbloqueio.',
    // 用途：机器人·仓库页某物品今日售价下调，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseDown: 'O preço de 「{name}」 caiu hoje no armazém. Use 「Vender」 para conferir quantidade e valor.',
    // 用途：机器人·仓库页某物品今日售价上调｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseUp: 'O preço de 「{name}」 subiu hoje no armazém. Use 「Vender」 para conferir quantidade e valor.',
    // 用途：机器人·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
    research: 'Pontos de pesquisa básicos suficientes. Vá a 「Pesquisa」 e toque em 「Pesquisar 1 vez」.',
    // 用途：机器人·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchant: "O comércio ainda não está liberado. Confira o que falta em 「Condições de comércio」.",
    // 用途：机器人·远征页签未开放（行脚商页「远征」页签，指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchantExpedition: "As expedições ainda não estão liberadas. Confira o que falta em 「Condições da expedição」.",
    orders: {
      // 用途：机器人·订单中心有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Há um pedido pronto. Abra-o e toque em 「Entregar」.',
      // 用途：机器人·订单中心有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      pending: 'Há um pedido novo. Confira quantidade e pagamento. Para ficar com ele, toque em 「Aceitar」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'Sem pedidos no momento. Os próximos aparecem aqui.',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'A próxima é 「{name}」. Termine essa antes de pegar outra.' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Próxima tarefa · 「{name}」. Confira os requisitos antes de começar.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Pra vender, consulte os pontos de pesquisa avançados previstos em 「Vender a fazenda」. Planeje a próxima rodada antes de decidir.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Quer começar outra rodada? Veja os pontos de pesquisa avançados que 「Vender a fazenda」 pode render. Me chame antes de decidir.' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Dá pra criar nesse espaço! Toque em 「Iniciar criação」 e escolha um bichinho!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Compre um criatório! Toque em 「Comprar criatório」 e depois em 「Confirmar compra」 pra começar!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não tem bichinhos pra criar! Vá a Pesquisa e pesquise algumas vezes, pode ser que você desbloqueie raças animais!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Esse espaço está vazio. Toque em 「Iniciar criação」 e escolha um animal que sirva.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Primeiro compre um criatório pros animais. Toque em 「Comprar criatório」 e, se der, em 「Confirmar compra」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não há raças pra criar. Vá a Pesquisa e pesquise algumas vezes; há chance de desbloquear raças animais.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Esse terreno está sem plantio. Toque em 「Semear」, escolha uma cultura e veja crescer.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Primeiro compre um terreno. Toque em 「Comprar terreno」, confira o valor e toque em 「Confirmar compra」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Terreno vazio não rende. Toque em 「Semear」 e escolha as sementes pra colher depois.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sem terreno, semente fica no saco. Toque em 「Comprar terreno」, confira o preço e toque em 「Confirmar compra」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…Mina vazia. Toque em 「Extrair」 e escolha um minério.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Primeiro compre uma mina. Toque em 「Comprar mina」 e depois em 「Confirmar compra」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Sem minério. Pesquisa, algumas vezes. Pode ser que desbloqueie algum.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'A mina está pronta. Falta escolher o minério. Toque em 「Extrair」 e escolha na lista.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Compre uma mina antes de extrair. Toque em 「Comprar mina」, confira o valor e toque em 「Confirmar compra」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não há minérios; a mina não pode ser comprada. Vá a Pesquisa e pesquise algumas vezes; há chance de desbloquear minérios.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Deixe esse viveiro comigo! Toque em 「Iniciar criação」 e escolha um peixe.',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Primeiro compre um viveiro! Toque em 「Comprar viveiro」 e depois em 「Confirmar compra」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sem peixe pra criar! Vá a Pesquisa e pesquise algumas vezes, pode ser que você desbloqueie algum. Depois, deixa comigo!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'O viveiro está pronto, mas os peixes ainda não se apresentaram. Toque em 「Iniciar criação」 e escolha uma espécie.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sem viveiro, sem peixe. Toque em 「Comprar viveiro」 e, se o valor agradar, em 「Confirmar compra」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sem peixe, o viveiro só serviria pra criar água. Vá a Pesquisa e pesquise algumas vezes; há chance de desbloquear algum.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Toque em 「Ver origem」. Com o material à mão, começa.',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Posto parado. Toque em 「Escolher receita」 e escolha o que fazer.',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」 neste lote. Toque em 「Ver origem」. Com o material à mão, começa sozinho.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Primeiro escolha uma receita. Toque em 「Escolher receita」 e siga as instruções.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Toque em 「Ver origem」. Com o material à mão, o lote começa.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Posto de fabricação vazio. Toque em 「Escolher receita」 e separe os materiais.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A receita precisa de 「{name}」. Toque em 「Ver origem」. O lote começa com todo o material.',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Quer aprender a fazer o quê? Toque em 「Escolher receita」 e eu começo por ela.',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: '「{name}」 caiu hoje. Pra vender, toque em 「Vender」. Confira a quantidade e o preço.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 subiu hoje. Pra vender, toque em 「Vender」. Você decide quanto.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'É… 「{name}」 está um pouco mais barato hoje. Se quiser, toque em 「Vender」 pra ver a quantidade e o preço.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 subiu hoje… acabei de conferir. Se quiser vender, toque em 「Vender」.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Já tem pontos de pesquisa básicos! Vá a 「Pesquisa」 e toque em 「Pesquisar 1 vez」. Pode sair uma receita nova!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Há pontos de pesquisa básicos para pesquisar. Vá a 「Pesquisa」 e toque em 「Pesquisar 1 vez」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Ainda não dá pra negociar. Veja o que falta em 「Condições de comércio」. Quando cumprir tudo, volte pra gente negociar!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "A caravana ainda não está pronta. Veja o que falta em 「Condições da expedição」 e partimos!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Ainda não há comércio. Antes de escolher, confira 「Condições de comércio」 abaixo. Volte quando puder.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "A caravana ainda não está pronta. Confira 「Condições da expedição」 abaixo. Volte quando puder.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Contei seu pedido e tá tudo aí. Tá esperando o quê? Toque em 「Entregar」.',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Tem pedido novo aqui. Confira a quantidade e toque em 「Aceitar」 se quiser. Pode parar de olhar pra mim.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Não tem pedido agora. Não precisa ficar em pé no balcão. Quando chegar, aparece aqui.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Esse pedido está pronto. Toque em 「Entregar」 para concluir o que você aceitou.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Há um pedido novo à espera. Confira quantidade e pagamento e toque em 「Aceitar」 se quiser.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ainda não veio ninguém pedir. Os novos pedidos aparecem aqui. Volte depois.',
      },
    },
  },
};
