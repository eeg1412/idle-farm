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
      buy: 'Use 「{purchase}」 e 「Escolher」. Defina o local e toque em 「Colocar」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'Nova instalação necessária. Use 「{purchase}」, 「Escolher」 e 「Colocar」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Adicione {what}. Use 「{purchase}」, 「Escolher」 e 「Colocar」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Saldo insuficiente. Use 「Vender」 no armazém. Quando alcançar o valor, volte e selecione 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Saldo insuficiente para melhorar. Use 「Vender」 no armazém. Quando alcançar o valor, abra 「Gestão em grupo」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Em {slot}, use 「{button}」 e selecione 「{name}」.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} sem produção. Toque em 「{button}」 e selecione a espécie.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 ainda está bloqueado. Em Pesquisa, toque em 「Pesquisar 1 vez」 e volte à produção quando sair.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Lote de 「{name}」 ativo. Entrada automática no fim da contagem.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Produção de 「{name}」 definida. Entrada automática ao concluir.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'Em {slot}, falta 「{item}」 para 「{name}」. Consulte 「Ver origem」.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: 'Saldo insuficiente de 「{item}」 em {slot}. Consulte 「Ver origem」.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} aguardando orientação. Use 「Escolher receita」 para definir a produção.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Objetivo · {place} no nível {target}. Selecione em 「Gestão em grupo」 e toque em 「Melhorar」 e 「Confirmar melhoria」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: 'Selecione {place} em 「Gestão em grupo」. Pressione 「Melhorar」 e 「Confirmar melhoria」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Toque em 「{purchase}」, depois 「Escolher」 e 「Colocar」!',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mais uma! Toque em 「{purchase}」, 「Escolher」 e 「Colocar」!',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Adicione {what}! Use 「{purchase}」, 「Escolher」 e 「Colocar」!',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltam moedas! Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Use 「Vender」 no Armazém e volte a 「Gestão em grupo」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, toque em 「{button}」 e escolha 「{name}」!',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta 「{name}」! Use 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já começou! No fim da contagem, vai pro Armazém.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Marcamos 「{name}」! O lote pronto vai pro Armazém.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} precisa de 「{item}」 pra 「{name}」. Toque em 「Ver origem」!',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Falta 「{item}」 em {slot}. Vamos 「Ver origem」?',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} no nível {target}! Em 「Gestão em grupo」, selecione e use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Selecione {place} em 「Gestão em grupo」. Use 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Após 「{purchase}」, use 「Escolher」. Confira e toque em 「Colocar」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Vamos ampliar. Use 「{purchase}」, 「Escolher」 e 「Colocar」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Para adicionar {what}, use 「{purchase}」, 「Escolher」 e 「Colocar」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltam moedas. Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Venda no Armazém com 「Vender」 e retorne a 「Gestão em grupo」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, use 「{button}」 para escolher 「{name}」.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta liberar 「{name}」. Use 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'O lote de 「{name}」 vai ao Armazém no fim da contagem.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Definimos 「{name}」. O lote pronto vai para o Armazém.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Em {slot}, falta 「{item}」 para 「{name}」. Toque em 「Ver origem」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Falta 「{item}」 em {slot}. Consulte 「Ver origem」.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Para {place} no nível {target}, selecione em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Selecione {place} em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mais terra? Use 「{purchase}」, 「Escolher」 e depois 「Colocar」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltam moedas. Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Use 「Vender」 no Armazém antes de voltar a 「Gestão em grupo」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, toque em 「{button}」 pra plantar 「{name}」.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta semente de 「{name}」. Vamos tentar 「Pesquisar 1 vez」?',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 cresce aos poucos. A colheita vai pro Armazém.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Escolhemos 「{name}」. A colheita vai pro Armazém.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Terreno no nível {target}? Em 「Gestão em grupo」, use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Selecione o terreno em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mais terra? 「{purchase}」, 「Escolher」 e só então 「Colocar」!',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Pouca moeda? Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta moeda? Use 「Vender」 no Armazém e volte a 「Gestão em grupo」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, toque em 「{button}」 e plante 「{name}」!',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sem semente de 「{name}」? Tente 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá crescendo! Depois vai pro Armazém.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Já escolheu 「{name}」. No ponto, vai direto pro Armazém!',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Terreno no nível {target}! Escolha em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Em 「Gestão em grupo」, escolha a terra e use 「Melhorar」. Cabe no bolso? 「Confirmar melhoria」!',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bora! Toque em 「{purchase}」, 「Escolher」 e 「Colocar」!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mais um! Vamos de 「{purchase}」, 「Escolher」 e 「Colocar」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltou moeda! Use 「Vender」 no Armazém e volte pra 「{purchase}」!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Corre pro Armazém! Use 「Vender」 e volte a 「Gestão em grupo」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, toque em 「{button}」! Vamos criar 「{name}」!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Quer criar 「{name}」? Tente 「Pesquisar 1 vez」 em 「Pesquisa」!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Já criamos 「{name}」! No fim da contagem, a produção vai pro Armazém!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Oba, escolhemos 「{name}」! Eu cuido até a hora da coleta!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Criatório no nível {target}! Escolha em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Selecione o criatório em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Use 「{purchase}」 e 「Escolher」. Achou o lugar? 「Colocar」!',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mais um? Toque em 「{purchase}」, 「Escolher」 e 「Colocar」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Sem pressa. Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltou? Use 「Vender」 no Armazém e volte a 「Gestão em grupo」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Que tal 「{name}」 em {slot}? Escolha em 「{button}」.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Vamos liberar 「{name}」? Tente 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Já cuidamos de 「{name}」. A produção vai pro Armazém no fim.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Deixe 「{name}」 comigo. Agora é esperar a coleta.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Criatório no nível {target}? Em 「Gestão em grupo」, use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Escolha o criatório em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Use 「{purchase}」, 「Escolher」 e 「Colocar」! O resto é comigo!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Outro viveiro! Use 「{purchase}」, 「Escolher」 e 「Colocar」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Falta grana? Use 「Vender」 no Armazém e volte a 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Use 「Vender」 no Armazém e volte pra 「Gestão em grupo」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, toque em 「{button}」 e escolha 「{name}」!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta liberar 「{name}」! Tente 「Pesquisar 1 vez」 em 「Pesquisa」!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá crescendo! No fim do lote, vai pro Armazém.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Fechado! Eu crio 「{name}」. É só esperar a hora da pesca!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Viveiro no nível {target}! Escolha em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Escolha o viveiro em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Use 「{purchase}」 e 「Escolher」. Gostou do lugar? 「Colocar」!',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mais um viveiro? Toque em 「{purchase}」, 「Escolher」 e 「Colocar」!',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bolso raso? Use 「Vender」 no Armazém e volte a 「{purchase}」!',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Use 「Vender」 no Armazém e volte a 「Gestão em grupo」, beleza?',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Que tal criar 「{name}」 em {slot}? Toque em 「{button}」!',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta liberar 「{name}」. Bora tentar 「Pesquisar 1 vez」 em 「Pesquisa」?',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá crescendo. No fim, vai pro Armazém!',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Tudo certo com 「{name}」. Deixa a rede comigo!',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Viveiro no nível {target}? Escolha em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Selecione o viveiro em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」!',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '… Toque em 「{purchase}」, 「Escolher」 e 「Colocar」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '… Mais uma? Use 「{purchase}」, 「Escolher」 e 「Colocar」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltam moedas… Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '… Use 「Vender」 no Armazém e volte a 「Gestão em grupo」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, toque em 「{button}」… escolha 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '… Falta liberar 「{name}」. Tente 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '… A extração de 「{name}」 termina no fim da contagem.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '… Escolhemos 「{name}」. Depois da extração vai ao Armazém.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Mina no nível {target}… Escolha em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Escolha a mina em 「Gestão em grupo」… use 「Melhorar」 e 「Confirmar melhoria」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Toque em 「{purchase}」 e 「Escolher」. Confira antes de 「Colocar」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Outra mina? Use 「{purchase}」 e 「Escolher」. Confira e toque em 「Colocar」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltam moedas. Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Antes de 「Gestão em grupo」, use 「Vender」 no Armazém para juntar moedas.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, use 「{button}」 e selecione 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Para liberar 「{name}」, tente 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Extração em curso. No fim, 「{name}」 vai pro Armazém.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Vamos extrair 「{name}」. O lote pronto vai para o Armazém.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Mina no nível {target}. Selecione em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Em 「Gestão em grupo」, escolha a mina e use 「Melhorar」. Confira o custo antes de 「Confirmar melhoria」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Outro posto! Toque em 「{purchase}」, 「Escolher」 e 「Colocar」!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Pouca moeda? Use 「Vender」 no Armazém e volte a 「{purchase}」!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Use 「Vender」 no Armazém e volte pra 「Gestão em grupo」!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, toque em 「{button}」 pra fazer 「{name}」!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta 「{name}」! Tente 「Pesquisar 1 vez」 em 「Pesquisa」!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 em produção! No fim, vai pro Armazém!',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 na fila! Com insumo, já começa!',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} precisa de 「{item}」 pra 「{name}」! Use 「Ver origem」!',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Falta 「{item}」 em {slot}! Use 「Ver origem」. Com tudo, já começa!',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} tá parado! Toque em 「Escolher receita」!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} no nível {target}! Escolha em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Escolha {place} em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Novo posto? Use 「{purchase}」, 「Escolher」 e depois 「Colocar」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Use 「Vender」 no Armazém e volte a 「{purchase}」 quando puder.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Use 「Vender」 no Armazém e depois volte a 「Gestão em grupo」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Vamos fazer 「{name}」 em {slot}? Toque em 「{button}」.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Para aprender 「{name}」, tente 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já começou. No fim da contagem, vai ao Armazém.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Definimos 「{name}」. Com os insumos, já podemos começar.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Em {slot}, falta 「{item}」 para 「{name}」. Vamos 「Ver origem」?',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Falta 「{item}」 em {slot}. 「Ver origem」 mostra onde conseguir.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'O que vamos fazer em {slot}? Toque em 「Escolher receita」.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Para {place} no nível {target}, use 「Gestão em grupo」, 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Escolha {place} em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Para outro posto, use 「{purchase}」, 「Escolher」 e 「Colocar」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltam moedas. Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Antes de 「Gestão em grupo」, use 「Vender」 no Armazém.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Em {slot}, toque em 「{button}」 para fazer 「{name}」.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta a receita de 「{name}」. Tente 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está em produção. No fim, vai ao Armazém.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Tudo certo para 「{name}」. Começamos quando houver insumos.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」 em {slot}. Toque em 「Ver origem」 e confira.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Em {slot}, a bancada está livre. Use 「Escolher receita」.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} no nível {target}. Selecione em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Selecione {place} em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mais um posto! Use 「{purchase}」, 「Escolher」 e 「Colocar」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Sem moeda? Use 「Vender」 no Armazém e volte a 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Use 「Vender」 no Armazém pra voltar a 「Gestão em grupo」 com moedas!',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Quer aprender 「{name}」? Em {slot}, toque em 「{button}」!',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta a receita de 「{name}」! Tente 「Pesquisar 1 vez」 em 「Pesquisa」.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ainda leva tempo. No fim, vai direto pro Armazém.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Vamos fazer 「{name}」 assim que os insumos chegarem!',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」 em {slot}. Use 「Ver origem」. Com tudo, mãos à obra!',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} tá livre! Toque em 「Escolher receita」 e aprenda!',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} no nível {target}! Escolha em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Escolha {place} em 「Gestão em grupo」 e use 「Melhorar」 e 「Confirmar melhoria」!',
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
      here: 'Pressione 「Pesquisar 1 vez」. Possível desbloqueio de {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'Em Pesquisa, 「Pesquisar 1 vez」 pode desbloquear {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Pontos básicos insuficientes. Conclua tarefas ou entregue pedidos.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Tente 「Pesquisar 1 vez」! Pode liberar {what}!',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Use 「Pesquisar 1 vez」 pra tentar liberar {what}!',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Tente liberar {what} em 「Pesquisa」!',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Faltam pontos básicos! Faça tarefas ou entregue pedidos.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Tente 「Pesquisar 1 vez」 para liberar {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Use 「Pesquisar 1 vez」. Pode liberar {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Em 「Pesquisa」, tente liberar {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Tarefas e entregas dão os pontos básicos que faltam.',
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
      firstChallenge: "Com estoque no 「Pedido desafio」, use 「Entregar」 ou, se não aceito, 「Entregar agora」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expedição bloqueada. Matérias-primas e intermediários nesta rodada, {count} de 10 tipos.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Selecione a rota. Pressione 「Carregar」 e 「Partir」. No retorno, 「Resgatar recompensas」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Comércio bloqueado. Consulte 「Condições de comércio」 na aba 「Comprar」.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Em 「Comprar」 pressione 「Confirmar compra」 ou em 「Vender」 pressione 「Confirmar venda」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Cotação bloqueada. Valor de produção exigido nesta rodada: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Em 「Cotação」, venda um item da aba 「Em alta」.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Selecione o personagem. Use 「Dar presente」, escolha o item e pressione 「Confirmar presente」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Retribuição disponível. Abra o perfil e pressione 「Resgatar」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Sem retribuição disponível. Consulte no dia seguinte ao presente.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Menos de 100 cápsulas do tempo. Fontes: retribuições, caixas de balões e tarefas.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Durante a produção, pressione 「Acelerar」 no rodapé, selecione a quantidade e pressione 「Acelerar」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Caixas de balões surgem ao acaso no Mapa. Toque para coletar.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Pressione 「Pesquisar 1 vez」 para desbloquear 「Pacote de pão rústico」.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Com estoque, use 「Entregar agora」. Caso contrário, 「Aceitar」 e depois 「Entregar」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'A contagem de pedidos ainda não começou. Fabrique um lote e armazene-o primeiro.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sem pedidos. Consulte em {minutes} min.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Consulte pedidos em {minutes} min. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Consulte pedidos em {minutes} min. Vá a 「{place}」. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Há um pedido pronto. Abra-o e toque em 「Entregar」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltam {left} un. de 「{item}」. Complete o estoque e toque em 「Entregar」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: '「{name}」 ainda não pode ser desbloqueado.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Pontos básicos insuficientes. Conclua tarefas ou entregue pedidos.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Pressione 「Vender」, defina a quantidade e pressione 「Confirmar venda」.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Pressione 「Pesquisar 1 vez」. Após 「Pacote de pão rústico」, 「Cana-de-açúcar」.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Desbloqueie 「Cana-de-açúcar」 em 「Pesquisa」. Volte à Lavoura e use 「Semear」 ou 「Trocar cultura」.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Abra os detalhes de um item, selecione 「Estoque mínimo」, digite um valor maior que 0 e toque em 「Salvar」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Meta de 3 receitas de produto. Use 「Pesquisar 1 vez」. Cada produto novo conta.',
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
      newFarmGate: 'Valor produzido acumulado insuficiente. Continue a produção.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Confira ganhos e itens reiniciados. Para vender, use 「Vender a fazenda」 e 「Confirmar venda」.',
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
      orderPlan: "Aceitou? Veja 「Plano de pedido」 e use 「Confirmar programação」.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Aceite um 「Pedido desafio」. Tem tudo? Toque em 「Entregar」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expedição exige 10 tipos de matéria-prima ou intermediário nesta rodada. Já fizemos {count}!",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Em 「Expedição」, escolha a rota, use 「Carregar」 e 「Partir」. Na volta, 「Resgatar recompensas」!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Fechado? Veja 「Condições de comércio」 em 「Comprar」!",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Em 「Comprar」, use 「Confirmar compra」. Em 「Vender」, use 「Confirmar venda」!",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Produza {value} nesta rodada pra abrir 「Cotação」 no Armazém!",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Em 「Cotação」, vamos vender algo 「Em alta」 do estoque!",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Escolha alguém, use 「Dar presente」 e 「Confirmar presente」!",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Tem retribuição! Abra o perfil e toque em 「Resgatar」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Deu presente? No dia seguinte, veja se tem retribuição.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Faltam cápsulas pra 100! Tente retribuições, balões e tarefas.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Na produção, use 「Acelerar」, escolha quanto e use 「Acelerar」!",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Viu uma caixa de balão no Mapa? Toque nela pra pegar!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Use 「Pesquisar 1 vez」 pra aprender 「Pacote de pão rústico」! Depois, ao forno!',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Tem tudo? 「Entregar agora」! Senão, 「Aceitar」 e depois 「Entregar」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Faça um produto em Fabricação. Após o lote, veja os pedidos.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Volte em {minutes} min pra ver os pedidos!',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Veja os pedidos em {minutes} min. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Reveja os pedidos em {minutes} min. Vá a 「{place}」! {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Já tem tudo! Abra o pedido e toque em 「Entregar」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltam {left} un. de 「{item}」. Junte tudo e toque em 「Entregar」!',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Ainda não dá pra liberar 「{name}」.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Escolha o item, toque em 「Vender」 e depois em 「Confirmar venda」!',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Toque em 「Pesquisar 1 vez」! Depois de 「Pacote de pão rústico」 vem 「Cana-de-açúcar」!',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Libere 「Cana-de-açúcar」 em 「Pesquisa」. Volte e use 「Trocar cultura」 ou 「Semear」!',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Nos detalhes, ponha mais de 0 em 「Estoque mínimo」 e use 「Salvar」!',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Queremos 3 receitas de produto. Tente 「Pesquisar 1 vez」!',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Ainda não temos 3 receitas de produto.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Em 「Pesquisa」, use 「Pesquisar 1 vez」 até liberar 20 itens!',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Faltam variedades em {branch}.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Faltam receitas de processamento em {branch}.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Ainda não temos receita de produto combinado.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Sem {what}, 「{purchase}」 precisa esperar.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Ainda falta valor produzido. Vamos produzir mais!',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Confira ganhos e o que zera. Use 「Vender a fazenda」 e 「Confirmar venda」!',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Antes da venda, termine as tarefas iniciais em 「Tarefas」.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Em 「Melhorias」, escolha uma opção e use 「Confirmar melhoria」!',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Em 「Melhorias」, escolha 「Gestão offline」. Com pontos avançados, use 「Confirmar melhoria」!',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Vender a fazenda」 dá pontos avançados pra usar em 「Melhorias」!',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Vender a fazenda」 dá pontos avançados! Em 「Melhorias」, aumente 「Gestão offline」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Após aceitar, confira 「Plano de pedido」 e use 「Confirmar programação」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Aceite um 「Pedido desafio」, junte tudo e toque em 「Entregar」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "A expedição exige 10 tipos de matéria-prima ou intermediário. Já fizemos {count} nesta rodada.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Em 「Expedição」, escolha a rota. Use 「Carregar」 e 「Partir」. Na volta, 「Resgatar recompensas」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Confira 「Condições de comércio」 em 「Comprar」 antes de negociar.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Use 「Confirmar compra」 ou 「Confirmar venda」 com o Mercador.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Produza {value} nesta rodada para ver 「Cotação」 no Armazém.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Em 「Cotação」, venda algo do estoque que esteja 「Em alta」.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Escolha alguém. Use 「Dar presente」 e 「Confirmar presente」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Há uma retribuição. No perfil, toque em 「Resgatar」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Confira a retribuição no dia seguinte ao presente.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Junte 100 cápsulas do tempo com retribuições e balões.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Use 「Acelerar」, defina a quantidade e repita 「Acelerar」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Toque nas caixas de balões do Mapa para recebê-las.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Use 「Pesquisar 1 vez」 para liberar 「Pacote de pão rústico」 antes de assar.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Com estoque, 「Entregar agora」. Se faltar, 「Aceitar」 e depois 「Entregar」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Faça um produto em Fabricação. Após a entrada no Armazém, veja os pedidos.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Vamos rever os pedidos em {minutes} min.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Confira os pedidos em {minutes} min. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Confira em {minutes} min. Antes, vá a 「{place}」. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Temos um pedido pronto. Toque em 「Entregar」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltam {left} un. de 「{item}」. Após reunir tudo, use 「Entregar」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Ainda não podemos liberar 「{name}」.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Toque em 「Vender」. Confira a quantidade e use 「Confirmar venda」.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Use 「Pesquisar 1 vez」. 「Cana-de-açúcar」 vem após 「Pacote de pão rústico」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Libere 「Cana-de-açúcar」 em 「Pesquisa」. Depois use 「Semear」 ou 「Trocar cultura」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Nos detalhes, digite mais de 0 em 「Estoque mínimo」 e use 「Salvar」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Precisamos de 3 receitas de produto. Repita 「Pesquisar 1 vez」.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Ainda não chegamos a 3 receitas de produto.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Libere itens em 「Pesquisa」 até ter 20 no Catálogo.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Ainda não há variedades em {branch}.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Ainda falta receita de processamento em {branch}.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Ainda não temos receita de produto combinado.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Sem {what}, ainda não dá para usar 「{purchase}」.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Falta atingir a meta de valor produzido. Vamos continuar.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Confira ganhos e o que zera. Use 「Vender a fazenda」 e 「Confirmar venda」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Conclua as tarefas iniciais em 「Tarefas」 antes da venda.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Escolha uma opção em 「Melhorias」 e use 「Confirmar melhoria」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Em 「Melhorias」, escolha 「Gestão offline」 e use 「Confirmar melhoria」 se tiver pontos avançados.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Vender a fazenda」 dá pontos avançados. Use em 「Melhorias」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Vender a fazenda」 dá pontos avançados. Em 「Melhorias」, aumente 「Gestão offline」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Quer aprender 「Pacote de pão rústico」? Toque em 「Pesquisar 1 vez」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Tente 「Pesquisar 1 vez」! 「Cana-de-açúcar」 vem depois de 「Pacote de pão rústico」!',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'O que vai sair? Repita 「Pesquisar 1 vez」 até ter 3 receitas de produto!',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Quer testar? Escolha em 「Melhorias」 e use 「Confirmar melhoria」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Em 「Melhorias」, selecione 「Gestão offline」 e toque em 「Confirmar melhoria」!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ué, ainda não dá pra liberar 「{name}」?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Ainda faltam receitas pra chegar a 3 produtos!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Há variedades por descobrir em {branch}!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Ainda falta uma receita de processamento em {branch}!',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Ainda falta a receita de produto combinado!',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem {what}, nada de 「{purchase}」 por enquanto!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Vender a fazenda」 dá pontos avançados pra usar em 「Melhorias」!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Vender a fazenda」 dá pontos avançados pra aumentar 「Gestão offline」!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Liberou! Volte a 「{place}」 pra produzir!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Liberou! Em 「{place}」, toque em 「{purchase}」 e escolha o local!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Primeiro, use 「Pesquisar 1 vez」 para aprender 「Pacote de pão rústico」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Hum… 「Cana-de-açúcar」 vem após 「Pacote de pão rústico」. Tente 「Pesquisar 1 vez」.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Repita 「Pesquisar 1 vez」 até ter 3 receitas de produto.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Em 「Melhorias」, confira custo e efeito antes de 「Confirmar melhoria」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Em 「Melhorias」, veja o custo de 「Gestão offline」 antes de 「Confirmar melhoria」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Hum… ainda não podemos liberar 「{name}」.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Ainda não temos 3 receitas de produto.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Falta liberar uma variedade em {branch}.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Pois é, ainda falta receita de processamento de {branch}.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Ainda não temos receita de produto combinado por aqui.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem {what}, 「{purchase}」 ainda não funciona, né?',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Vender a fazenda」 rende pontos avançados para usar em 「Melhorias」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Vender a fazenda」 dá pontos avançados. Em 「Melhorias」, aumente 「Gestão offline」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Já liberou! Volte a 「{place}」 para produzir.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Liberamos uma variedade. Volte a 「{place}」 e use 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Use 「Vender」, confira e toque em 「Confirmar venda」. Entregas contam!',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Nos detalhes, ponha mais de 0 em 「Estoque mínimo」 e use 「Salvar」!',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Use 「Vender」! Juntou moedas? Em 「{place}」, toque em 「{button}」!',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Clic! Já deu! Volte a 「{place}」 e toque em 「{button}」!',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Use 「Vender」, escolha quanto e use 「Confirmar venda」. Entregas contam.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Em 「Estoque mínimo」, digite mais de 0 e toque em 「Salvar」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Hum… use 「Vender」. Com as moedas, volte a 「{place}」 e toque em 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Conferi… já temos moedas. Em 「{place}」, toque em 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Faltam itens para 20. Em 「Pesquisa」, tente 「Pesquisar 1 vez」.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Falta valor produzido. Produza mais antes da venda.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Confira os ganhos e o que zera antes de 「Vender a fazenda」 e 「Confirmar venda」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Vamos concluir as tarefas iniciais em 「Tarefas」 primeiro.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Rumo a 20 itens! Em 「Pesquisa」, tente 「Pesquisar 1 vez」!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Falta valor produzido! Produza mais e falamos da venda.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Veja os ganhos e o que zera! Depois, 「Vender a fazenda」 e 「Confirmar venda」!',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Vai vender? Termine as tarefas iniciais em 「Tarefas」!',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Tem tudo? 「Entregar agora」! Se falta, 「Aceitar」 e depois 「Entregar」!',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Vai ficar aí? Faça um produto em Fabricação primeiro!',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Não fique esperando! Olhe de novo em {minutes} min.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Ainda leva {minutes} min! Faça outra coisa. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Volte em {minutes} min! Vá a 「{place}」 primeiro. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Já contei! Faltam {left} un. de 「{item}」. Lembrou agora?',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Já conferi tudo! Tá esperando o quê? Toque em 「Entregar」!',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Tem tudo? 「Entregar agora」. Se faltar, 「Aceitar」 e depois 「Entregar」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Só trigo? Libere 「Cana-de-açúcar」 em 「Pesquisa」. Use 「Semear」 ou 「Trocar cultura」.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Libere 「Cana-de-açúcar」 em 「Pesquisa」. Use 「Semear」 ou, no trigo, 「Trocar cultura」.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Bora liberar os bichinhos pra criar primeiro!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ainda não tem bichinhos pra criar, o criatório vai esperar um pouquinho!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Ainda não saiu nenhuma espécie pra criar, viu?',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ainda não temos raças liberadas, então sem pressa pro criatório.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Libera um peixe primeiro que o resto é comigo!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ainda não temos peixes, então o viveiro fica pra daqui a pouco!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Sem peixe liberado, não adianta ficar olhando pra água, né?',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem peixe liberado, o viveiro vai ter que esperar.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Precisamos liberar um minério primeiro, tá?',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Ainda não temos minérios, então não dá pra comprar a mina.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Primeiro precisamos liberar um minério pra começar a extrair.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem minérios liberados, ainda não dá pra comprar a mina.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'Tá faltando receita de processamento de {branch}!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Primeiro vamos aprender uma receita de processamento de {branch}, tá?' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Pra fazer um produto combinado, precisamos da receita antes, viu?' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Quer fazer produto combinado? Primeiro pega a receita!' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Local · 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Vamos a 「{place}」! {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Primeiro, vá a 「{place}」. {text}',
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
      female: 'Esse tipo de posto já chegou no nível, viu? Bora pro outro tipo tocar em 「Melhorar」 e 「Confirmar melhoria」!',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Esse tipo já bateu o nível, só falta o outro, né? Lá, toca em 「Melhorar」, confere o valor e vai em 「Confirmar melhoria」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Posto de processamento já tá no nível! Corre pro outro lado tocar em 「Melhorar」 e 「Confirmar melhoria」!',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'O posto de processamento já chegou lá, viu? Agora passa no outro tipo, toca em 「Melhorar」, vê o custo e vai em 「Confirmar melhoria」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'O posto de fabricação já tá no nível certo, né? Passa no outro tipo, toca em 「Melhorar」 e confere antes de 「Confirmar melhoria」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Posto de fabricação já tá garantido; agora é a vez do outro! Vai lá tocar em 「Melhorar」 e 「Confirmar melhoria」.',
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
      quality: 'Temos pontos! Tente 「Pesquisar 1 vez」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Quer mais? Use 「Pesquisar tudo」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Em 「Melhorias」, veja o efeito de 「{name}」 antes de 「Confirmar melhoria」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Há pontos básicos. Toque em 「Pesquisar 1 vez」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Para várias, use 「Pesquisar tudo」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Em 「Melhorias」, veja o custo de 「{name}」 antes de 「Confirmar melhoria」.',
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
      achievements: "Cada conquista da nossa caminhada tá guardadinha aqui, viu? Bate o olho e já vê a próxima meta!",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Veja Afinidade e Desejo de hoje. Escolha alguém para Dar presente ou Trocar personagem.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Veja Produção, Valor do estoque e Receita total.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Anotei Data e Valor produzido de cada venda.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Veja Material, Origem e Usos. Nos bloqueados, veja Requisitos de pesquisa.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Confira Pontos de pesquisa avançados e Início da próxima rodada antes de vender.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Aqui você ajusta o Áudio e cuida do Save com calma.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Ei, olha aí seu mural de glórias! Vê o que ainda falta, escolhe uma conquista e vai pra cima!",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Quem quer conhecer? Veja Afinidade e Desejo de hoje! Dá pra Dar presente e Trocar personagem!',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Olha a Produção, o Valor do estoque e a Receita total! E aí?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Quer recordar? Tem Data e Valor produzido de cada venda!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Quer criar algo? Veja Material, Origem e Usos! Bloqueado? Veja Requisitos de pesquisa!',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Vamos ver Pontos de pesquisa avançados e Início da próxima rodada? Aí decidimos!',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Aqui dá pra ajustar o Áudio e gerenciar o Save!',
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
      female: '{slot} tá livre. Toque em 「{button}」 e escolha uma cultura.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Terra parada? Em {slot}, toque em 「{button}」 e plante!',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} tá livre! Toque em 「{button}」 e escolha um bichinho!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} tá vazio. Escolha uma raça em 「{button}」.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Deixa {slot} comigo! Toque em 「{button}」 e escolha o peixe!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Cadê os peixes em {slot}? Escolha um em 「{button}」!',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '… {slot} sem extração. Escolha o minério em 「{button}」.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} aguarda extração. Selecione o minério em 「{button}」.',
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Linha atual sem produção. Toque em 「{button}」 e selecione a espécie.',
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'Saldo insuficiente de 「{item}」 nesta linha. Consulte 「Ver origem」.',
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: 'Linha atual aguardando orientação. Use 「Escolher receita」 para definir a produção.',
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'O terreno tá livre. Toque em 「{button}」 e escolha uma cultura.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Terra boa parada? Toque em 「{button}」 e plante!',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Criatório vazio! Toque em 「{button}」 e escolha um bichinho!',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'O criatório tá livre. Escolha uma raça em 「{button}」.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Viveiro livre! Escolha o peixe em 「{button}」 e deixe comigo!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Cadê os peixes? Toque em 「{button}」 e escolha um!',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: '… A mina está livre. Escolha o minério em 「{button}」.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Selecione o minério em 「{button}」 para começar.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」! Use 「Ver origem」. Com tudo, já começa!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Posto parado! Toque em 「Escolher receita」!',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」. Toque em 「Ver origem」 para saber onde conseguir.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'O que vamos fazer? Use 「Escolher receita」 e reúna os insumos.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」. Confira em 「Ver origem」 antes de reunir os insumos.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'A bancada está livre. Use 「Escolher receita」.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」. Use 「Ver origem」. Com tudo em mãos, vamos lá!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Que ofício quer aprender? Use 「Escolher receita」!',
      },
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: 'Pressione 「{purchase}」 e 「Escolher」. Defina o local e use 「Colocar」.',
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
      pending: 'Pedido em aberto. Com estoque, use 「Entregar agora」. Senão, 「Aceitar」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'Sem pedidos no momento. Os próximos aparecem aqui.',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'A próxima é 「{name}」. Vamos resolver uma de cada vez!' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'A próxima tarefa é 「{name}」. Vamos conferir antes?' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Em 「Vender a fazenda」, veja os pontos avançados para a próxima rodada.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Já tem planos? Veja os pontos avançados em 「Vender a fazenda」!' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tem vaga! Toque em 「Iniciar criação」 e escolha uma raça!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bora! Use 「Comprar criatório」, 「Escolher」 e 「Colocar」!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Faltam bichinhos! Tente liberar uma raça em 「Pesquisa」!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Escolha um bicho em 「Iniciar criação」 quando quiser.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Toque em 「Comprar criatório」, 「Escolher」 e 「Colocar」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sem raça pra criar? Tente algumas vezes em 「Pesquisa」.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Terra livre… toque em 「Semear」 e escolha uma cultura.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Use 「Comprar terreno」, 「Escolher」 e depois 「Colocar」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Não desperdice terra! Use 「Semear」 e escolha uma semente!',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Use 「Comprar terreno」 e 「Escolher」. Conferiu? 「Colocar」!',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '… A mina está livre. Use 「Extrair」 e escolha o minério.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '… Toque em 「Comprar mina」, 「Escolher」 e 「Colocar」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '… Falta minério. Tente algumas vezes em 「Pesquisa」.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Escolha um minério em 「Extrair」 para começar.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Use 「Comprar mina」 e 「Escolher」. Confira antes de 「Colocar」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Antes de comprar a mina, tente liberar um minério em 「Pesquisa」.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Escolha o peixe em 「Iniciar criação」 e deixe comigo!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Vamos lá! Use 「Comprar viveiro」, 「Escolher」 e 「Colocar」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta peixe! Tente em 「Pesquisa」. Liberou? Deixa comigo!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Cadê os peixes? Escolha um em 「Iniciar criação」!',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Use 「Comprar viveiro」, 「Escolher」 e depois 「Colocar」!',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'O viveiro espera! Tente liberar um peixe em 「Pesquisa」.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」! Use 「Ver origem」. Com tudo, já começa!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Posto livre! Toque em 「Escolher receita」 e bora!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Veja onde conseguir em 「Ver origem」.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Primeiro, toque em 「Escolher receita」. Vamos por partes.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Confira em 「Ver origem」 antes de reunir os insumos.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Posto livre. Use 「Escolher receita」 e prepare os insumos.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」! Use 「Ver origem」. Com tudo em mãos, vamos lá!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Quer aprender? Comece em 「Escolher receita」!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'O preço de 「{name}」 caiu. Quer vender? Toque em 「Vender」.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 em alta! Toque em 「Vender」 e escolha quanto!',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Hum… o preço de 「{name}」 caiu. Confira em 「Vender」.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Conferi… o preço de 「{name}」 subiu. Use 「Vender」 se quiser.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Temos pontos! Em 「Pesquisa」, toque em 「Pesquisar 1 vez」!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Há pontos básicos. Em 「Pesquisa」, toque em 「Pesquisar 1 vez」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Ainda sem negócio! Veja 「Condições de comércio」!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Veja 「Condições da expedição」! Produza 10 tipos de matéria-prima ou intermediário nesta rodada!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Vamos conferir 「Condições de comércio」 antes de negociar?",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Quer viajar? Veja o que falta em 「Condições da expedição」.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Já contei tudo! Tá esperando o quê? Toque em 「Entregar」!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Pedido novo! Tem tudo? 「Entregar agora」! Se falta, 「Aceitar」.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sem pedido agora. Não precisa ficar aí no balcão!',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Já temos tudo. Toque em 「Entregar」 para concluir.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Confira quanto pedem. Tem tudo? 「Entregar agora」. Se faltar, 「Aceitar」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sem pressa. Quando chegar um pedido, aparece aqui.',
      },
    },
  },
};
