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
        buy: 'Primeiro a gente precisa de um lugar pra produzir, né? Toca em 「{purchase}」 e, se o preço couber, em 「Confirmar compra」!',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bora construir mais uma instalação! Toca em 「{purchase}」 e, se o valor estiver bom, vai em 「Confirmar compra」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Bora adicionar {what}! Toca em 「{purchase}」 e, se couber no bolso, em 「Confirmar compra」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ainda falta um pouquinho, sem pressa! Vai no Armazém usar 「Vender」 e, juntando, volta em 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta um pouquinho pra melhorar, calma! Passa no Armazém, usa 「Vender」 e depois volta em 「Gestão em grupo」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Colocar em {slot} fica ótimo, viu? Toca em 「{button}」 e escolhe 「{name}」!',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda não saiu na pesquisa, né? Vai lá tocar em 「Pesquisar 1 vez」 e volta assim que liberar!',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já tá saindo do forno! Só esperar acabar a contagem e entrar no Armazém que já conta, viu?',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá tudo certinho na fila! Chegando material, começa sozinho e vai direto pro Armazém.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} ainda precisa de 「{item}」, viu? Toca em 「Ver origem」 pra buscar; completando, 「{name}」 já começa!',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} ainda precisa de 「{item}」, viu? Toca em 「Ver origem」 pra achar; juntando tudo, já começa!',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'A meta é {place} no nível {target}, tá? Marca em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」!',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Opa, já dá pra melhorar {place}! Abre 「Gestão em grupo」, toca em 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Olha, primeiro precisamos de um espaço pra produzir. Toca em 「{purchase}」, confere o valor e vai em 「Confirmar compra」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Vamos acrescentar mais uma instalação, né? Toca em 「{purchase}」 e, se o valor bater certinho, em 「Confirmar compra」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Vamos adicionar {what}, tá? Toca em 「{purchase}」 e, conferido o preço, vai em 「Confirmar compra」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ainda falta um pouco pra comprar, viu? Passa no Armazém usar 「Vender」 e, quando fechar o valor, volta em 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'O caixa ainda não dá pra melhorar. Vende uns itens em 「Vender」 no Armazém e depois volta em 「Gestão em grupo」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Colocar 「{name}」 em {slot} fica bem organizado. Toca em 「{button}」 e seleciona lá!',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aliás, 「{name}」 ainda tá bloqueado. Passa em Pesquisa, toca em 「Pesquisar 1 vez」 e volta quando desbloquear.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já tá em produção, viu? A tarefa conta quando entra no Armazém, então é só aguardar o lote fechar.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá programado certinho. Assim que tiver material, começa sozinho e vai pro Armazém.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} ainda precisa de 「{item}」. Toca em 「Ver origem」 pra completar; tendo tudo, 「{name}」 já começa.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} ainda precisa de 「{item}」. Toca em 「Ver origem」 pra repor; com tudo pronto, o lote começa.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de {place} no nível {target}, viu? Seleciona em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} já pode melhorar! Abre 「Gestão em grupo」, vai em 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Com mais um terreno dá pra plantar mais mudinhas, né? Toca em 「{purchase}」, vê o custo e vai em 「Confirmar compra」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ainda falta um tantinho pro terreno novo. Passa no Armazém usar 「Vender」 e, quando der, volta em 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ainda falta um pouco pra melhorar, viu? Usa 「Vender」 no Armazém e depois volta em 「Gestão em grupo」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Olha, a terra em {slot} tá livre ainda. Toca em 「{button}」 e planta 「{name}」 com carinho!',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'A gente ainda não tem semente de 「{name}」, viu? Passa em Pesquisa e toca em 「Pesquisar 1 vez」, vai que sai!',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá crescendo devagarinho, que bonito. Quando der o tempo, a colheita vai sozinha pro Armazém!',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá escolhido! Tendo o necessário, começa sozinho e vai pro Armazém quando amadurecer.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'A gente precisa de um terreno no nível {target}, né? Escolhe em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar os terrenos e colher bem mais! Toca em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bora pegar mais um terreno? Toca em 「{purchase}」 e confere bem o preço antes de 「Confirmar compra」, nada de gastar à toa!',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Sem moeda não dá pra forçar, né? Passa no Armazém usar 「Vender」 e volta em 「{purchase}」 quando juntar!',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Tá curto pra melhorar? Passa no Armazém usar 「Vender」 e, quando fechar, volta em 「Gestão em grupo」!',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ô, {slot} vazio desse jeito é desperdício! Toca em 「{button}」 e bota 「{name}」 na terra logo!',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não temos semente de 「{name}」, viu? Vai em Pesquisa tocar em 「Pesquisar 1 vez」 e planta quando sair.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá crescendo firme, mexe não! Quando acabar a contagem, vai direto pro Armazém.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá na fila! Com tudo pronto, começa sozinho e colhe direto pro Armazém, bem prático.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisa subir um terreno pro nível {target}, viu? Escolhe em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar os terrenos e render bem mais, compensa! Vai em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bora fazer um criatório! Toca em 「{purchase}」 e 「Confirmar compra」 que já dá pra escolher um bichinho!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Faz mais um criatório pra caber mais bichinhos, vai! Toca em 「{purchase}」 e depois em 「Confirmar compra」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Opa, ainda falta moeda! Corre no Armazém usar 「Vender」 e volta logo pra tocar em 「{purchase}」!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Poxa, falta moeda pra melhorar! Usa 「Vender」 no Armazém e volta correndo pra 「Gestão em grupo」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Nossa, {slot} tá vazio ainda! Toca em 「{button}」 e traz 「{name}」 pra cá!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Quer criar 「{name}」? Passa lá em Pesquisa e toca em 「Pesquisar 1 vez」 pra ver se sai!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Hihi, 「{name}」 tá comendo super bem! Assim que o tempo acabar, vai direto pro Armazém!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá certinho! Tendo o necessário, começa sozinho e vai direto pro Armazém!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de um criatório nível {target}! Marca em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Eba, dá pra melhorar os criatórios! Vai em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Olha, primeiro faz um criatório pros bichos terem cantinho, né? Toca em 「{purchase}」 e, se der, em 「Confirmar compra」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mais um criatório deixa eles bem sossegados, viu? Toca em 「{purchase}」 e, se estiver bom, em 「Confirmar compra」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Falta um pouquinho ainda, mas sem pressa. Usa 「Vender」 no Armazém e volta em 「{purchase}」 quando der.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta um pouco pra melhorar, tranquilo. Usa 「Vender」 no Armazém e depois volta em 「Gestão em grupo」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} tá sobrando aí; criar 「{name}」 cai bem, viu? É só tocar em 「{button}」 e escolher.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda não saiu, né? Passa em Pesquisa, toca em 「Pesquisar 1 vez」 e quando liberar a gente cria.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá sendo criado no capricho, sem pressa. Terminando o tempo, vai sozinho pro Armazém.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá no jeito. Tendo tudo, começa sozinho e entra no Armazém, bem sossegado.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de um criatório no nível {target}, viu? Seleciona em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar os criatórios. Quando quiser, vai em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Ei, compra logo esse viveiro e deixa os peixes comigo! Toca em 「{purchase}」 e depois em 「Confirmar compra」!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Pode mandar outro viveiro que eu dou conta fácil! Toca em 「{purchase}」 e 「Confirmar compra」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltou grana? Bora vender! Usa 「Vender」 no Armazém e volta rapidinho pra 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltou pra melhorar? Então bora vender! Usa 「Vender」 no Armazém e volta logo pra 「Gestão em grupo」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} vai ser de 「{name}」! Toca em 「{button}」, escolhe e manda ver!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda tá bloqueado, né? Vai em Pesquisa tocar em 「Pesquisar 1 vez」; assim que sair, deixa comigo!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá crescendo e eu tô de olho aqui! Acabando o tempo, vai direto pro Armazém.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá marcado! Chegou tudo, começa na hora e vai pro Armazém sem erro!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bora subir um viveiro pro nível {target}! Marca em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Haha, dá pra melhorar os viveiros! Toca em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Sem viveiro os peixes ficam sem teto, né? Toca em 「{purchase}」 e, se o preço agradar, vai em 「Confirmar compra」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Um viveiro só fica apertado, pô! Toca em 「{purchase}」 e, curtindo o valor, em 「Confirmar compra」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Opa, a carteira tá mais rasa que o viveiro, hein? Usa 「Vender」 no Armazém e depois volta em 「{purchase}」!',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Opa, o bolso ainda não aguenta melhorar, né? Usa 「Vender」 no Armazém e volta em 「Gestão em grupo」!',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} tá tão vazio que dá eco, haha! Toca em 「{button}」 e bota 「{name}」 na água!',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda não saiu; nem jogando isca pega, viu? Vai em Pesquisa tentar a sorte em 「Pesquisar 1 vez」!',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá crescendo; apressar não faz nadar mais rápido, haha. Acabou o tempo, vai pro Armazém.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá no esquema! Com tudo pronto começa e entra no Armazém sem nem puxar rede.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'A meta agora é viveiro nível {target}, viu? Abre 「Gestão em grupo」, escolhe e toca em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Oba, já dá pra melhorar os viveiros! Toca em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」!',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Olha, primeiro precisamos de uma mina, tá? Toca em 「{purchase}」 e depois em 「Confirmar compra」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Vamos abrir mais uma mina, né? Toca em 「{purchase}」 e depois em 「Confirmar compra」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ainda faltam moedas… Passa no Armazém usar 「Vender」 e volta em 「{purchase}」 quando der, tá?',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ainda falta um pouco pra melhorar… Usa 「Vender」 no Armazém e depois volta em 「Gestão em grupo」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} ainda tá vazio, viu? Toca em 「{button}」 e escolhe 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda tá bloqueado… Passa em Pesquisa e toca em 「Pesquisar 1 vez」 pra tentar.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já tá saindo da mina, viu? Quando acabar o tempo, vai sozinho pro Armazém.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já ficou programado, tá? Quando tiver tudo, começa e entra no Armazém sozinho.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de uma mina no nível {target}… Seleciona em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar as minas, viu… Toca em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Sem mina não dá pra descer o túnel, né? Toca em 「{purchase}」, confere o valor certinho e vai em 「Confirmar compra」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Vamos abrir outra mina com calma. Toca em 「{purchase}」, confere o custo e vai em 「Confirmar compra」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ainda não tem moedas suficientes; melhor não forçar. Usa 「Vender」 no Armazém e volta em 「{purchase}」 depois.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ainda falta um pouco pra melhorar, sem pressa. Usa 「Vender」 no Armazém e volta em 「Gestão em grupo」 depois.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Vamos botar a extração em {slot}, tá? Toca em 「{button}」 e escolhe 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não dá pra extrair 「{name}」, viu? Passa em Pesquisa, toca em 「Pesquisar 1 vez」 e volta quando liberar.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá saindo bem firme, mexe não. Quando terminar a contagem, entra direto no Armazém.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá definido certinho. Com tudo no lugar, começa e vai pro Armazém, pode ficar tranquilo.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de uma mina no nível {target}, viu? Marca em 「Gestão em grupo」, toca em 「Melhorar」, confere o valor e vai em 「Confirmar melhoria」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Já dá pra melhorar as minas e puxar mais minério. Vai em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tá faltando posto aqui! Toca logo em 「{purchase}」 e 「Confirmar compra」 pra gente mandar ver!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltou moeda, né? Corre no Armazém usar 「Vender」 e volta logo em 「{purchase}」!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltou moeda pra melhorar! Usa 「Vender」 no Armazém e volta rapidinho em 「Gestão em grupo」!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 em {slot} cai como uma luva! Toca em 「{button}」 e escolhe, sem enrolar!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 ainda tá bloqueado! Passa em Pesquisa e toca em 「Pesquisar 1 vez」, anda logo!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já tá rodando a todo vapor! Acabando o tempo, cai direto no Armazém!',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Fechou, 「{name}」 tá na fila! Chegando material, dispara sozinho e vai pro Armazém.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} travou sem 「{item}」 pra 「{name}」! Toca em 「Ver origem」 e repõe que já volta a rodar!',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} travou sem 「{item}」! Toca em 「Ver origem」 pra repor que o lote dispara na hora!',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} tá parado à toa! Toca em 「Escolher receita」 e bota esse posto pra trabalhar!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Meta de {place} no nível {target}! Marca em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」, bora!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} já pode melhorar! Toca em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」, rapidinho!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Pra tocar mais um lote junto, vamos precisar de outro posto, né? Toca em 「{purchase}」, vê o custo e vai em 「Confirmar compra」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ainda falta um pouco de moedas, sem pressa, tá? Usa 「Vender」 no Armazém e volta em 「{purchase}」 quando juntar.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ainda falta um pouquinho pra melhorar, sem pressa. Usa 「Vender」 no Armazém e depois volta em 「Gestão em grupo」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Vamos fazer 「{name}」 em {slot}, tá? Toca em 「{button}」, acha na lista e escolhe com calma.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'A gente ainda não aprendeu 「{name}」, viu? Passa em Pesquisa, toca em 「Pesquisar 1 vez」 e volta quando sair.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tá no processo ainda; leva um tempinho, e quando acabar vai direto pro Armazém, viu?',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 já tá certinho! Agora é só aguardar o material; ele começa e guarda sozinho no Armazém.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} ainda precisa de 「{item}」, viu? Toca em 「Ver origem」 pra ver onde pega; juntando, 「{name}」 começa.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} ainda precisa de 「{item}」, viu? Toca em 「Ver origem」 pra ver de onde vem; completando, começa!',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'O que você quer fazer em {slot}? Toca em 「Escolher receita」 que a gente separa os insumos passo a passo.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'A tarefa pede {place} no nível {target}, né? Escolhe em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} já pode melhorar e render mais por lote! Vai em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Vamos abrir mais um posto de fabricação, né? Toca em 「{purchase}」, confere bem o valor e vai em 「Confirmar compra」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ainda faltam moedas, viu? Passa no Armazém usar 「Vender」 e, completando, volta em 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ainda faltam moedas pra melhorar, né? Usa 「Vender」 no Armazém e depois volta em 「Gestão em grupo」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Acabei de deixar a bancada de {slot} limpinha, perfeita pra 「{name}」! Toca em 「{button}」 e escolhe.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não temos a receita de 「{name}」, viu? Passa em Pesquisa e toca em 「Pesquisar 1 vez」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 já tá sendo feito; cuidado pra não sujar, tá? Acabando o tempo, vai sozinho pro Armazém.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 tá certinho na fila. Quando juntar material, começa e entra no Armazém sozinho.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Ainda tá faltando 「{item}」 em {slot}, viu? Toca em 「Ver origem」 pra repor que o lote já começa.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'A bancada de {slot} tá vazia ainda. Toca em 「Escolher receita」 pra decidir o que fazer.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Precisamos de {place} no nível {target}, tá? Seleciona em 「Gestão em grupo」, toca em 「Melhorar」 e confere antes de 「Confirmar melhoria」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} já pode melhorar, viu? Vai em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e confere o valor em 「Confirmar melhoria」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Quer rodar mais um lote? Bota outro posto de fabricação! Toca em 「{purchase}」, confere o preço e 「Confirmar compra」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltou moeda? Vende estoque primeiro! Usa 「Vender」 no Armazém e depois volta aqui em 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltou pra melhorar? Passa no Armazém usar 「Vender」 e depois volta em 「Gestão em grupo」!',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」? Esse ofício eu te ensino direitinho! Em {slot}, toca em 「{button}」 e escolhe na lista.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não tá com a receita de 「{name}」 na mão, né? Vai em Pesquisa tocar em 「Pesquisar 1 vez」 e volta depois!',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ainda não deu o ponto, segura a onda! Acabando o tempo, vai direto pro Armazém.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 escolhido, receita de primeira! Com material, começa e vai pro Armazém sem erro.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Tá faltando 「{item}」 em {slot}, viu? Toca em 「Ver origem」 pra achar; juntou tudo, a gente começa!',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Qual ofício quer aprender agora? {slot} tá livre; toca em 「Escolher receita」 e escolhe!',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'A meta é {place} no nível {target}! Marca em 「Gestão em grupo」, toca em 「Melhorar」 e 「Confirmar melhoria」.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Haha, {place} já pode melhorar! Ofício bom rende mais! Vai em 「Gestão em grupo」, 「Selecionar tudo」, 「Melhorar」 e 「Confirmar melhoria」.',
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
      here: 'Toca aqui várias vezes em 「Pesquisar 1 vez」, vai que libera {what}!',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Toca várias vezes em 「Pesquisar 1 vez」, pode liberar {what}!',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Passa em Pesquisa pra pesquisar umas vezes, pode liberar {what}!',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Ainda faltam pontos de pesquisa básicos; entrega uns pedidos antes, tá?',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Toca várias vezes em 「Pesquisar 1 vez」 que há chance de liberar {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Toca umas vezes em 「Pesquisar 1 vez」 que pode liberar {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Vai em Pesquisa tentar umas vezes, pode liberar {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Ainda faltam pontos de pesquisa básicos; vamos entregar pedidos primeiro.',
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
      orderPlan: "No cartão do pedido aceito, toca em 「Plano de pedido」 e 「Confirmar programação」 que as linhas já vão abastecer ele!",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Quando aparecer 「Pedido desafio」 em Pedidos, aceita logo e, juntando tudo, toca em 「Entregar」!",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "As expedições ainda não abriram, viu? Precisa produzir 10 tipos de insumos ou intermediários; já fizemos {count}!",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Em 「Expedição」, toca em 「Carregar」, escolhe a rota e vai em 「Partir」; na volta, não esquece de 「Resgatar recompensas」!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "O Mercador ainda não abriu pra comércio, viu? Olha as duas 「Condições de comércio」 em 「Comprar」 primeiro!",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Vale escolher algo em 「Comprar」 e tocar em 「Confirmar compra」, ou ir em 「Vender」 e tocar em 「Confirmar venda」!",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "「Cotação」 só abre no Armazém ao bater {value} de produção nesta rodada, viu? Bora seguir produzindo!",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Abre 「Cotação」 no Armazém, olha a aba 「Em alta」 e vende alguma coisa que você tenha em estoque!",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Passa em 「Personagens」, escolhe alguém, toca em 「Dar presente」, pega um mimo e toca em 「Confirmar presente」!",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Chegou retribuição pra você! Abre o perfil lá em 「Personagens」 e toca em 「Resgatar」!",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Quem ganhar presente hoje traz retribuição amanhã, viu? Bora dar um presentinho primeiro!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Ainda faltam cápsulas do tempo pra chegar em 100, né? Dá pra ganhar em retribuições, caixas de balões e tarefas!",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Com a produção rodando, toca em 「Acelerar」 no rodapé, escolhe a quantidade e toca em 「Acelerar」!",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Vez ou outra passam caixas de balões pelo Mapa, viu? Se vir uma, toca nela pra pegar!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Agora é só aprender a receita; o pão vem depois, tá? Em 「Pesquisa」, toca em 「Pesquisar 1 vez」 pra liberar 「Pacote de pão rústico」!',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Escolhe um pedido bacana e toca em 「Aceitar」! Quando juntar o estoque todo, toca em 「Entregar」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Bota um produto pra fabricar primeiro, tá? Assim que ele entrar no Armazém, a gente vê os pedidos!',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'O próximo pedido ainda leva {minutes} min pra chegar, viu? Vai adiantando outra coisa enquanto isso!',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'O próximo pedido ainda leva {minutes} min pra chegar, né? {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'O próximo pedido chega em {minutes} min; passa em 「{place}」 antes! {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Opa, já tem tudo no estoque! Abre esse pedido e toca em 「Entregar」!',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Pedido aceito, mas ainda faltam {left} un. de {item}, viu? Completou, volta em 「Entregar」!',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Ainda falta um pouquinho pra liberar 「{name}」.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Passa no Armazém, toca em 「Vender」 e 「Confirmar venda」! Ou junta um pedido e toca em 「Entregar」!',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Bora liberar a cana primeiro! Em 「Pesquisa」, é só tocar em 「Pesquisar 1 vez」.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Por enquanto só temos trigo, né? Vai em Pesquisa tocar em 「Pesquisar 1 vez」 pra liberar 「Cana-de-açúcar」, depois volta e usa 「Trocar cultura」!',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Abre os detalhes de um item, toca em 「Estoque mínimo」, bota mais que 0 e toca em 「Salvar」 pra guardar insumo!',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'A meta é liberar três receitas de produto, viu? Vai em 「Pesquisa」 tocar em 「Pesquisar 1 vez」; cada produto novo conta!',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Precisamos liberar mais uma receita de produto, viu?',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'O Catálogo precisa bater vinte itens! Passa em Pesquisa tocar em 「Pesquisar 1 vez」 que cada item novo entra sozinho.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Ainda não temos espécies liberadas em {branch}, né?',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Ainda falta receita de processamento em {branch}, viu?',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Ainda não temos receita de produto combinado, né?',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ainda não temos {what}, então 「{purchase}」 vai ter que esperar um pouquinho.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Ainda falta um pouco de produção, bora seguir firme! Quando bater, confere tudo em 「Vender a fazenda」 e toca em 「Confirmar venda」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Eba, já bateu a produção! Confere os ganhos e o que zera, toca em 「Vender a fazenda」 e depois em 「Confirmar venda」!',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Pra vender a fazenda precisa fechar as tarefas iniciais antes, tá? Bora concluir a fila lá em 「Tarefas」!',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Vai em 「Melhorias」, escolhe uma que não tá no máximo e, tendo pontos avançados, toca em 「Confirmar melhoria」!',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Desta vez vamos melhorar 「Gestão offline」, tá? Acha em 「Melhorias」 e toca em 「Confirmar melhoria」!',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Pontos de pesquisa avançados vêm de 「Vender a fazenda」, viu? Juntando, volta em 「Melhorias」 e toca em 「Confirmar melhoria」!',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Você ganha pontos avançados em 「Vender a fazenda」! Depois escolhe 「Gestão offline」 em 「Melhorias」 e toca em 「Confirmar melhoria」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "No pedido aceito, toca em 「Plano de pedido」 e 「Confirmar programação」 que as linhas ficam dedicadas a ele.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Assim que pintar um 「Pedido desafio」, pode aceitar; com o estoque pronto, toca em 「Entregar」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Pra liberar expedições, precisamos produzir 10 tipos de insumos ou intermediários; já estamos em {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Em 「Expedição」, toca em 「Carregar」, escolhe a rota e vai em 「Partir」; na volta, lembra de 「Resgatar recompensas」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "O comércio ainda tá fechado, viu? Dá uma olhada nas duas 「Condições de comércio」 em 「Comprar」 primeiro.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Fechando um negócio com o Mercador já conta, seja em 「Confirmar compra」 ou em 「Confirmar venda」.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "「Cotação」 abre no Armazém quando atingirmos {value} de produção nesta rodada, tá? Vamos seguir produzindo.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Passa no Armazém, abre 「Cotação」, confere a aba 「Em alta」 e vende algum item que tenhamos lá.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Em 「Personagens」, escolhe alguém, toca em 「Dar presente」, seleciona o item e vai em 「Confirmar presente」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Chegou retribuição, viu? Abre o perfil em 「Personagens」 e toca em 「Resgatar」 pra receber.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Vamos dar um presente hoje primeiro, tá? A retribuição chega amanhã certinho.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Ainda não chegamos a 100 cápsulas do tempo, né? Dá pra juntar em retribuições e caixas de balões.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Com uma linha produzindo, toca em 「Acelerar」 embaixo, escolhe a quantidade e toca em 「Acelerar」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "De vez em quando passam caixas de balões no Mapa, viu? Toca nelas que já coleta na hora.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Esta etapa libera só a receita de 「Pacote de pão rústico」; assar fica pra depois. Em 「Pesquisa」, toca em 「Pesquisar 1 vez」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Toca em 「Aceitar」 pra pegar um pedido, confere a quantidade e, juntando o estoque, vai em 「Entregar」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Olha, primeiro precisamos fabricar um lote até entrar no Armazém, e depois a gente acompanha os pedidos.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'O próximo pedido chega em {minutes} min, viu? Assim que pintar, a gente aceita.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'O próximo pedido chega em {minutes} min. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'O próximo pedido chega em {minutes} min; vamos passar em 「{place}」 antes. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Tem um pedido pronto pra sair! Toca em 「Entregar」 pra finalizar.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Ainda faltam {left} un. de {item} nesse pedido, viu? Completando o estoque, toca em 「Entregar」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Ainda não dá pra desbloquear 「{name}」 agora.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Toca em 「Confirmar venda」 no Armazém ou em 「Entregar」 em Pedidos; vendendo uma unidade já conta.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Nosso alvo agora é 「Cana-de-açúcar」, tá? Em 「Pesquisa」, toca em 「Pesquisar 1 vez」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Só temos trigo ainda, né? Em Pesquisa, toca em 「Pesquisar 1 vez」 pra liberar 「Cana-de-açúcar」, depois volta à Lavoura em 「Trocar cultura」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Precisa salvar um valor acima de 0, viu? Abre os detalhes de um item, vai em 「Estoque mínimo」, digita e toca em 「Salvar」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Precisamos liberar três receitas de produto, tá? Em 「Pesquisa」, toca em 「Pesquisar 1 vez」; cada receita nova de produto conta.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Ainda falta desbloquear mais uma receita de produto.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'O Catálogo registra cada item desbloqueado e a meta é vinte. Em Pesquisa, toca em 「Pesquisar 1 vez」 que tudo novo entra.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Ainda não temos espécies desbloqueadas em {branch}.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Ainda falta receita de processamento em {branch}.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Ainda não temos receita de produto combinado.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ainda não há {what}, então 「{purchase}」 fica bloqueado por enquanto.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'A produção ainda não bateu a meta, vamos seguir produzindo. Quando alcançar, confere tudo em 「Vender a fazenda」 e vai em 「Confirmar venda」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'A produção já bateu a meta! Confere os ganhos e o que zera, toca em 「Vender a fazenda」 e depois em 「Confirmar venda」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Antes de vender, precisamos fechar as tarefas iniciais, tá? Vamos concluir a sequência em 「Tarefas」 primeiro.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Escolhe uma opção abaixo do máximo em 「Melhorias」 e, tendo pontos de pesquisa avançados, toca em 「Confirmar melhoria」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Esta tarefa pede 「Gestão offline」, viu? Seleciona em 「Melhorias」 e toca em 「Confirmar melhoria」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Pontos de pesquisa avançados vêm de 「Vender a fazenda」, né? Juntando, escolhe em 「Melhorias」 e toca em 「Confirmar melhoria」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Pontos avançados vêm de 「Vender a fazenda」. Depois escolhe 「Gestão offline」 em 「Melhorias」 e toca em 「Confirmar melhoria」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Não bateu curiosidade pra ver a receita do pão? Toca em 「Pesquisar 1 vez」 e libera 「Pacote de pão rústico」 já!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'A próxima é cana-de-açúcar! Toca logo em 「Pesquisar 1 vez」 pra liberar!',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Quanto mais receita, mais divertido! Toca várias vezes em 「Pesquisar 1 vez」; cada receita nova de produto conta até três!',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Como será que fica depois da melhoria? Escolhe uma em 「Melhorias」 e, tendo pontos avançados, toca em 「Confirmar melhoria」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Será que dá pra esticar o tempo offline? Vai em 「Melhorias」, escolhe 「Gestão offline」 e toca em 「Confirmar melhoria」!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ué, por que ainda não dá pra liberar 「{name}」?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Bora liberar mais uma receita de produto!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Uau, as espécies de {branch} estão escondidinhas na pesquisa!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Como será a receita de processamento de {branch}?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'O que será que sai misturando vários insumos?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem {what}, nada de 「{purchase}」 por enquanto!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Pontos avançados vêm de 「Vender a fazenda」, viu? Quando tiver, volta em 「Melhorias」 e toca em 「Confirmar melhoria」!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Quer mais tempo offline? Ganha pontos avançados em 「Vender a fazenda」, escolhe 「Gestão offline」 e toca em 「Confirmar melhoria」!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Eba, já desbloqueou! Corre pra 「{place}」 botar pra produzir e ver no que dá!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Eba, liberou uma espécie! Volta em 「{place}」 e toca em 「{purchase}」 pra começar já!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Hum, agora basta liberar a receita; o pão fica pra depois. Toca em 「Pesquisar 1 vez」 pra liberar 「Pacote de pão rústico」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'O alvo desta vez é 「Cana-de-açúcar」, né? Toca em 「Pesquisar 1 vez」 que já libera.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Veja bem, a conta é por receitas de produto liberadas, até três. Toca em 「Pesquisar 1 vez」 até sair receita nova de produto.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Olha, aqui usamos pontos de pesquisa avançados, tá? Escolhe em 「Melhorias」 e, tendo pontos, toca em 「Confirmar melhoria」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Pra estender o tempo offline, é 「Gestão offline」 em 「Melhorias」… isso mesmo. Tendo pontos avançados, toca em 「Confirmar melhoria」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Hum? Ainda não dá pra liberar 「{name}」 agora.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Ainda não fechamos três receitas de produto.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Hum, as espécies de {branch} saem pela pesquisa, né?',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Pois é, ainda falta receita de processamento de {branch}.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Ainda não temos receita de produto combinado por aqui.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sem {what}, 「{purchase}」 ainda não funciona, né?',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Pontos avançados só vêm de 「Vender a fazenda」, viu? Depois volta em 「Melhorias」 e toca em 「Confirmar melhoria」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Pontos avançados vêm de 「Vender a fazenda」. Depois abre 「Melhorias」, escolhe 「Gestão offline」 e toca em 「Confirmar melhoria」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Ora, já está desbloqueado! Volta pra 「{place}」 e bota pra produzir.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'A espécie já saiu, viu? Volta em 「{place}」 e toca em 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Pra vender aqui comigo, escolhe quanto e toca em 「Confirmar venda」! Se tiver pedido pronto, 「Entregar」 também vale.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Abre os detalhes de um item, toca em 「Estoque mínimo」, bota acima de 0 e 「Salvar」; você decide quanto guarda!',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Faltou grana? Transforma estoque em moeda! Escolhe uns itens em 「Vender」 e volta em 「{place}」 pra tocar em 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Clic! Conferi o caixa e já deu! Corre lá em 「{place}」 e toca em 「{button}」!',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Olha, aqui no Armazém é só tocar em 「Vender」, escolher quanto e ir em 「Confirmar venda」; ou usar 「Entregar」 num pedido, tá?',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Abre os detalhes de um item, toca em 「Estoque mínimo」, coloca mais que 0 e toca em 「Salvar」 pra reservar insumo, tá?',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Olha… ainda falta um pouquinho de moedas, viu? Escolhe uns itens em 「Vender」 e depois volta em 「{place}」 pra tocar em 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Acabei de conferir e já deu certinho! Pode voltar em 「{place}」 e tocar em 「{button}」, tá?',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Vamos completar vinte itens no Catálogo, né? Em Pesquisa, toca em 「Pesquisar 1 vez」 que cada item novo entra direitinho.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Ainda falta um pouco de produção, segue com calma, tá? Quando bater, confere tudo em 「Vender a fazenda」 e toca em 「Confirmar venda」.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Já dá pra passar a fazenda adiante, viu? Confere com calma os ganhos e o que zera, toca em 「Vender a fazenda」 e 「Confirmar venda」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'As tarefas iniciais ainda não terminaram, viu? Volta em 「Tarefas」 pra fechar com calma antes de vender.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Olha só, quantos faltam no Catálogo? Passa em Pesquisa e toca em 「Pesquisar 1 vez」 até fechar vinte!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Opa, ainda falta um gás na produção! Segue firme que logo você confere os ganhos em 「Vender a fazenda」 e toca em 「Confirmar venda」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'E aí, qual o plano pra próxima rodada? Confere os ganhos e o que zera; fechado, toca em 「Vender a fazenda」 e 「Confirmar venda」!',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Opa, já querendo vender? Fecha as tarefas iniciais lá em 「Tarefas」 primeiro, depois a gente conversa!',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Ei, tá olhando pra mim por quê? Olha o pedido! Quer pegar, toca em 「Aceitar」, e quando juntar tudo, 「Entregar」!',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Ficar aí no balcão não faz produto aparecer, né! Fabrica um lote primeiro e volta quando entrar no estoque!',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'O próximo pedido ainda leva {minutes} min… Ficar em pé esse tempo todo não cansa não? Vai sentar um pouco!',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'O próximo pedido só vem em {minutes} min, não fica aí moscando! {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'O próximo só vem em {minutes} min, sai daí e vai em 「{place}」! {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Hunf, já deixei seu pedido separado! Faltam {left} un. de {item}; vê se não conta errado de novo, viu?',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Já conferi pra você e tá tudo certinho! Tá esperando o quê? Toca logo em 「Entregar」!',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Dá uma boa olhada na quantidade; se quiser aceitar, toca em 「Aceitar」, e quando juntar tudo, em 「Entregar」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Por enquanto só temos trigo, né? Vai em Pesquisa tocar em 「Pesquisar 1 vez」 pra liberar 「Cana-de-açúcar」, depois volta e usa 「Trocar cultura」!',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Sem outra semente não dá pra trocar, né? Vai em Pesquisa em 「Pesquisar 1 vez」 pra liberar 「Cana-de-açúcar」, depois volta e usa 「Trocar cultura」!',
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
          purchaseLocked: 'Sem peixe, comprar viveiro agora é só pra criar água, haha!',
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
    female: 'Passa em 「{place}」 primeiro! {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Vamos em 「{place}」 primeiro. {text}',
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
      quality: 'Eba, já tem pontos básicos! Toca em 「Pesquisar 1 vez」, o que será que sai?',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Bateu pressa? Vai de 「Pesquisar tudo」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Uau, já dá pra melhorar 「{name}」 em 「Melhorias」! Dá uma olhada no efeito e toca em 「Confirmar melhoria」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Hum, já temos pontos básicos pra uma vez; toca em 「Pesquisar 1 vez」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Quer usar tudo? Toca em 「Pesquisar tudo」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「{name}」 já pode subir em 「Melhorias」, viu? Confere o efeito e o custo e toca em 「Confirmar melhoria」.',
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
      managers: 'Aqui você vê a afinidade e o desejo de hoje de cada um, viu? Também pode dar presente ou usar trocar personagem pra ir conhecendo todos com calma.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Aqui ficam a produção, o valor do estoque e a receita total, viu? Dá pra notar rapidinho qual setor precisa de um cuidado a mais.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Deixei anotadinho com carinho a data e o valor produzido de cada venda da fazenda por aqui, viu?',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Por aqui você consulta cada material, a origem e os usos dos itens, viu? E tocando nos bloqueados aparecem os requisitos de pesquisa.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Antes de vender, confere com calma os pontos de pesquisa avançados previstos e o início da próxima rodada, tá bom?',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'O áudio e o save ficam aqui, viu? Pode ajustar tudo com calma do jeitinho mais confortável pra você.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Ei, olha aí seu mural de glórias! Vê o que ainda falta, escolhe uma conquista e vai pra cima!",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Bora lá, quem você quer conhecer primeiro? Aqui tem a afinidade e o desejo de hoje de todos; dar presente e trocar personagem ficam logo à mão!',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Olha só: produção, valor do estoque e receita total, tudo na mesa! Dá uma espiada e me diz onde a gente dá aquele gás!',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Quer relembrar os bons tempos? Aqui tem a data e o valor produzido de cada venda da fazenda, pra ver como a gente mandou bem!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Antes de fabricar, dá uma olhada aqui: tem material, origem e usos de tudo! E nos itens bloqueados você vê os requisitos de pesquisa.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Já pensando na próxima? Dá uma olhada nos pontos de pesquisa avançados previstos e no início da próxima rodada; aí a gente combina!',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Por aqui você ajusta o áudio na boa, e se quiser importar ou exportar o save, é só resolver por aqui também!',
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
      female: '{slot} ainda tá sem plantio, viu? Toca em 「{button}」, escolhe uma cultura e vamos ver crescer!',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} tá vazio, e terra boa não pode ficar parada! Toca em 「{button}」 e bota semente lá!',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Ainda não tem bichinho em {slot}! Toca em 「{button}」 e escolhe o que você mais curtir!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} tá folgado, cabe mais bicho aí, viu? Toca em 「{button}」 e escolhe uma espécie boa.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} tá livre, deixa esse comigo também! Toca em 「{button}」 e escolhe um peixe!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Opa, o canto em {slot} tá reservado, só faltam os peixes darem as caras! Toca em 「{button}」 e escolhe um!',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} ainda tá sem nada programado… Toca em 「{button}」 e escolhe um minério, tá?',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} ainda tá esperando extração. Toca em 「{button}」, escolhe o minério e a gente começa.',
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Linha atual sem produção. Toque em 「{button}」 e selecione a espécie.',
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'Linha atual precisa de 「{item}」. Toque em 「Ver origem」. O lote começa quando houver material.',
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: 'Linha atual aguardando orientação. Use 「Escolher receita」 para definir a produção.',
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Esse terreno ainda tá sem plantio, viu? Toca em 「{button}」, escolhe uma cultura e vamos ver crescer!',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Esse terreno tá vazio, e terra boa não pode ficar parada! Toca em 「{button}」 e bota semente lá!',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Ainda não tem bichinho nesse criatório! Toca em 「{button}」 e escolhe o que você mais curtir!',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Esse criatório tá folgado, cabe mais bicho aí, viu? Toca em 「{button}」 e escolhe uma espécie boa.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Esse viveiro tá livre, deixa comigo também! Toca em 「{button}」 e escolhe um peixe!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Opa, o canto nesse viveiro tá reservado, só faltam os peixes darem as caras! Toca em 「{button}」 e escolhe um!',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Essa mina ainda tá sem nada programado… Toca em 「{button}」 e escolhe um minério, tá?',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Essa mina ainda tá esperando extração. Toca em 「{button}」, escolhe o minério e a gente começa.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Esse posto travou sem 「{item}」! Toca em 「Ver origem」 pra repor que o lote dispara na hora!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Esse posto tá parado à toa! Toca em 「Escolher receita」 e bota ele pra trabalhar!',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Esse posto ainda precisa de 「{item}」, viu? Toca em 「Ver origem」 pra ver de onde vem; completando, começa!',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'O que você quer fazer nesse posto? Toca em 「Escolher receita」 que a gente separa os insumos passo a passo.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Ainda tá faltando 「{item}」 nesse posto, viu? Toca em 「Ver origem」 pra repor que o lote já começa.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'A bancada desse posto tá vazia ainda. Toca em 「Escolher receita」 pra decidir o que fazer.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Tá faltando 「{item}」 nesse posto, viu? Toca em 「Ver origem」 pra achar; juntou tudo, a gente começa!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Qual ofício quer aprender agora? Esse posto tá livre; toca em 「Escolher receita」 e escolhe!',
      },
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
      female: { next: 'A próxima tarefa é 「{name}」, viu? Bora fechar essa antes de puxar o resto!' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Olha, a próxima é 「{name}」, tá? Vamos conferir direitinho antes de começar.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Se pensar em vender, passa em 「Vender a fazenda」 pra ver os pontos avançados e planejar a próxima rodada com calma.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Opa, pensando na próxima rodada? Espia os pontos avançados em 「Vender a fazenda」 e me chama antes de bater o martelo!' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Esse espaço ainda cabe bastante bicho! Toca em 「Iniciar criação」 e traz um bichinho pra cá!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bora fazer um criatório antes! Toca em 「Comprar criatório」 e 「Confirmar compra」 pra trazer os bichinhos!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não temos bichinhos liberados! Passa em Pesquisa umas vezes que pode sair uma raça animal!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Esse canto tá vazio, viu? Toca em 「Iniciar criação」 e escolhe um animal legal pra criar.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Primeiro faz um criatório pros bichos terem onde ficar, né? Toca em 「Comprar criatório」 e, se der, 「Confirmar compra」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não saiu nenhuma raça pra criar, né? Vai em Pesquisa tentar umas vezes que pode liberar raças animais.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Esse terreno tá livre ainda, viu? Toca em 「Semear」, escolhe uma cultura e vamos ver brotar.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Vamos pegar um terreno primeiro, tá? Toca em 「Comprar terreno」, confere o valor e vai em 「Confirmar compra」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Terra boa não pode ficar vazia! Toca em 「Semear」 e bota a semente no chão pra render colheita!',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sem terreno não tem onde plantar, né? Toca em 「Comprar terreno」, confere bem o preço e vai em 「Confirmar compra」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…A mina ainda tá vazia, viu? Toca em 「Extrair」 e escolhe um minério.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Vamos comprar uma mina primeiro, tá? Toca em 「Comprar mina」 e depois em 「Confirmar compra」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Ainda não temos minérios, viu? Passa em Pesquisa umas vezes que pode sair algum.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'A mina já tá no ponto, só falta o minério. Toca em 「Extrair」 e escolhe um na lista.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Antes de descer o túnel, precisa preparar a mina, né? Toca em 「Comprar mina」, confere o custo e vai em 「Confirmar compra」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sem minérios liberados, ainda não dá pra comprar mina. Vai em Pesquisa umas vezes que há chance de sair um.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Deixa esse viveiro comigo! Toca logo em 「Iniciar criação」, escolhe um peixe e bora!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Quer criar peixe? Garante o viveiro antes! Toca em 「Comprar viveiro」 e 「Confirmar compra」, bora!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ainda não temos peixes pra criar! Vai em Pesquisa umas vezes; assim que sair um, deixa comigo!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'O viveiro tá prontinho, só faltam os peixes chegarem! Toca em 「Iniciar criação」 e escolhe uma espécie.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sem viveiro não rola peixe, né? Toca em 「Comprar viveiro」 e, se o preço agradar, vai em 「Confirmar compra」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sem peixe, comprar viveiro é só pra criar água, haha. Passa em Pesquisa umas vezes que pode liberar algum!',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Tá faltando 「{name}」 aqui! Toca logo em 「Ver origem」 pra repor que já dispara!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Esse posto tá parado à toa! Toca em 「Escolher receita」 e bota pra trabalhar, sem enrolar!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Esse lote ainda precisa de 「{name}」, viu? Toca em 「Ver origem」 pra ver onde pega; juntando, começa sozinho.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Vamos escolher uma receita primeiro, né? Toca em 「Escolher receita」 e a gente toca passo a passo.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Ainda falta 「{name}」 aqui, viu? Toca em 「Ver origem」 pra completar que já começa.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Esse posto de fabricação tá livre ainda. Toca em 「Escolher receita」 e separa tudo bem limpinho.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A receita pede 「{name}」, viu? Toca em 「Ver origem」 pra buscar; com tudo na mão, a gente já começa!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Qual ofício quer aprender agora? Toca em 「Escolher receita」 que eu te ensino a partir dessa!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Opa, 「{name}」 caiu de preço hoje, viu? Se quiser vender mesmo, toca em 「Vender」 e confere certinho.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Haha, 「{name}」 tá em alta hoje! Quer aproveitar? Toca em 「Vender」, você manda na quantidade!',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Olha, 「{name}」 tá um pouquinho mais barato hoje, viu? Se quiser vender, toca em 「Vender」 pra conferir.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 subiu hoje, acabei de conferir! Se quiser vender, é só tocar em 「Vender」, tá?',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Uau, já tem pontos básicos! Corre em 「Pesquisa」 e toca em 「Pesquisar 1 vez」, vai que sai receita nova!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Hum, já temos pontos básicos pra pesquisar. Vai em 「Pesquisa」 e toca em 「Pesquisar 1 vez」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Ei, o comércio ainda não abriu! Olha o que falta em 「Condições de comércio」; completou, a gente faz negócio!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "A caravana ainda não tá completa! Dá uma olhada em 「Condições da expedição」 que logo a gente parte!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "O comércio ainda não abriu, sem pressa! Dá uma olhada em 「Condições de comércio」 ali embaixo e volta quando liberar.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "A caravana ainda não tá pronta, calma lá. Confere 「Condições da expedição」 embaixo e logo a gente pega a estrada.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Já contei seu pedido e não falta nada! Tá esperando o quê? Toca logo em 「Entregar」!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Chegou pedido novo aqui! Confere quanto pede e toca em 「Aceitar」 se quiser; para de ficar olhando pra mim!',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Não tem pedido agora, viu? Não precisa ficar de pé no balcão; quando pintar um, aparece aqui.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Esse pedido já tá todo certinho! Toca em 「Entregar」 pra fechar o combinado direitinho.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Chegou um pedido novo esperando resposta, viu? Confere quantidade e pagamento com calma e toca em 「Aceitar」 se quiser.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ainda não apareceu ninguém fazendo pedido, sem pressa. Assim que chegar, vai aparecer aqui.',
      },
    },
  },
};
