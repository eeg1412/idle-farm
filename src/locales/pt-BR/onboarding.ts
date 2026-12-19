// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Boas-vindas à fazenda! Sou a Lufi, cuido das tarefas por aqui. Conte comigo.',
      'Aqui a gente planta, processa e fabrica. Aí vende ou entrega pedidos para ganhar moedas e fazer a fazenda crescer.',
      'Pendurei tudo no mural com a placa de madeira 「Tarefas」. Vai lá dar uma olhada!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Boas-vindas ao trabalho. Sou Vino, responsável por organizar as tarefas.',
      'O processo segue esta ordem. Cultivar, processar, fabricar, vender ou entregar pedidos e reinvestir nas instalações.',
      'As tarefas estão no mural com a placa de madeira 「Tarefas」. Consulte-o primeiro.',
    ],
  },
  robotIntro: {
    greeting: {
      // 用途：代工机开场白第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Unidade Sui online. Iniciando orientação do turno da noite.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Unidade Heng online. Iniciando orientação do turno da noite.',
    },
    // 用途：代工机开场白第二句起，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Fluxo de trabalho carregado. Cultivar, processar, fabricar, vender ou entregar pedidos. Aplicar a receita em novas instalações e melhorias.',
      'Mural 「Tarefas」 localizado. Dirija-se até ele para ler a primeira tarefa.',
    ],
  },
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Esta é a lista de tarefas! Faça as iniciais na ordem. Cada uma dá uma recompensa.',
      'Botões como 「Abrir Lavoura」 levam você até lá. Em caso de dúvida, toque em 「？」 e fale comigo.',
      'Vamos começar pela primeira?',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Aqui está a lista. Conclua as tarefas iniciais em ordem. Cada tarefa concluída libera uma recompensa.',
      'Botões como 「Abrir Lavoura」 levam ao local da tarefa. Em caso de dúvida, toque em 「？」.',
      'Comece pela primeira tarefa.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "O plano de pedido reserva linhas só para ele. Aceite e toque em 「Plano de pedido」.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Quer linhas só para um pedido? Aceite e toque em 「Plano de pedido」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "O pedido desafio exige um produto que você ainda não fez. Paga bem e dá cápsulas do tempo na primeira conclusão.",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Produto novo, prêmio grande. Na primeira vez que concluir o desafio, ganha cápsulas do tempo também.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Expedições levam mercadorias do Armazém para longe e trazem moedas e pontos de pesquisa.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Carregue mercadorias para vender longe. A expedição traz moedas e pontos de pesquisa.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "O Mercador vende raridades e compra seus itens. Negocie quando ele abrir.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "O Mercador compra e vende. Cumpra as condições e faça um negócio.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Os preços do Armazém mudam todo dia. Vender itens em alta rende mais.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Todo dia algo sobe de preço. Venda o que subiu para lucrar mais.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Presentes aumentam a afinidade. Quanto maior, mais cada personagem ajuda.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dê presentes. Mais afinidade traz mais ajuda.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "A retribuição vem no dia seguinte. Ganhe 300 de afinidade no dia do presente para receber cápsulas do tempo também.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Amanhã vem a retribuição. Ganhe 300 de afinidade hoje e receba cápsulas do tempo junto.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Cápsulas do tempo aceleram todas as instalações de um tipo. A produção vai para o Armazém normalmente.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Use cápsulas para acelerar um tipo de instalação inteiro. Os itens vão para o estoque como sempre.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Às vezes passam balões com caixas no Mapa. Dentro há presentinhos.",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "De vez em quando aparecem caixas de balões no Mapa. Tem uma surpresa dentro.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tudo começa na terra. Colha um lote de trigo para ter matéria-prima para o processamento.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Primeira tarefa. Colha um lote de trigo, matéria-prima do próximo processamento.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'O trigo vira farinha e já vale bem mais. É a primeira etapa do processamento.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Processe trigo para obter farinha. Processar a matéria-prima agrega valor. É a primeira etapa.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dá para ir além da farinha. Uma pesquisa com pontos de pesquisa básicos ensina a receita do pão rústico em pacote, e aí dá para assar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Após a farinha, vem o produto. Gaste pontos de pesquisa básicos em uma pesquisa para desbloquear o pão rústico em pacote. A fabricação vem depois.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Na fabricação, a farinha vira pão e rende uma boa venda. Depois dessa, você já vai conhecer o caminho todo!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Use farinha na fabricação para fazer pão rústico em pacote. Assim você completa a cadeia da matéria-prima ao produto.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'A quantidade e o pagamento ficam definidos quando o pedido chega. Aceite um que sirva pra você e entregue a quantidade inteira.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A quantidade e o pagamento são fixados quando o pedido é gerado. Depois de aceitar, entregue a quantidade integral.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'O estoque só vira moedas depois que você vende. É essa renda que põe as expansões e melhorias para funcionar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A venda converte produtos em moedas. Essa receita financia expansão e melhorias.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mais um terreno, mais uma colheita. Você vai usar cada vez mais matéria-prima. Já pode ir se preparando.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Um terreno a mais aumenta a produção de matéria-prima. O consumo de insumos continuará crescendo.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Melhore um terreno e cada lote rende mais. Também vale a pena fazer isso entre uma compra de terreno e outra.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Melhorar o terreno aumenta a produção por lote. É outra forma de aumentar a produção, junto à compra de terrenos.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Só o trigo limita o que dá para fazer. Pesquise mais uma vez para desbloquear cana-de-açúcar e ter outra matéria-prima.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O trigo é a única cultura disponível. Mais uma pesquisa desbloqueia cana-de-açúcar e acrescenta uma matéria-prima.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Já tem cana-de-açúcar? Então plante em um terreno. Com mais insumos, dá para fazer mais produtos.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A cana-de-açúcar já está disponível. Plante-a para ampliar a variedade de produtos.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Defina um estoque mínimo para o que quer guardar. O processamento e a fabricação automáticos deixam essa parte quieta. Se guardar um pouco de trigo, ele não vira todo farinha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O estoque mínimo impede o uso automático dessa parte no processamento e na fabricação. Por exemplo, guarde trigo para que sobre após a moagem.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Um posto de processamento só faz um lote por vez. Com mais um, dá para processar duas coisas ao mesmo tempo.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada posto de processamento opera um lote por vez. Instale um segundo para processar em paralelo.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Na fabricação é igual. Com mais um posto, você faz dois produtos juntos e pode vender mais.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Instale um segundo posto de fabricação para produzir dois tipos de produto simultaneamente.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quando você melhora um posto, cada lote usa mais insumos e produz mais. A mudança vale a partir do próximo lote.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A melhoria do posto aumenta o consumo e a produção a partir do próximo lote.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Com mais receitas, você não fica preso a um produto só. Pesquise mais vezes e vá juntando até ter três.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Obtenha três receitas de produtos pela pesquisa. A variedade dá mais opções de produção.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Um terreno no nível dez já dá uma colheita bem maior. Vai sobrar mais matéria-prima para as oficinas.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Eleve um terreno ao nível dez. A produção por lote aumentará e abastecerá melhor as oficinas.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'O catálogo anota o que você desbloqueou. Com vinte itens, a fazenda ganha um bocado de opções.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O catálogo conta os itens desbloqueados. Registre vinte para ampliar as opções disponíveis.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Além de plantar, dá para criar animais. Construa um criatório para começar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A criação é outra fonte de matéria-prima. Construa o primeiro criatório.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Com o criatório pronto, espere o primeiro item da criação entrar no armazém. É aí que conta.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A tarefa se conclui quando o primeiro item do criatório entra no armazém.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cada criatório cuida de um tipo de animal. Construa outro para ter mais um insumo da criação.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada criatório comporta uma espécie por vez. Um segundo amplia a produção e a variedade.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quanto maior o nível do criatório, mais ele rende por lote. Experimente levar um até o nível cinco.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Como na lavoura, o aumento de nível do criatório aumenta a produção por lote. Alcance o nível cinco.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dá para ganhar mais com o que vem dos animais depois de processar. Faça uma unidade no processamento.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Processe um insumo de criação e obtenha um intermediário pecuário.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tem colheita na água também. Construa um viveiro para começar a criar peixes.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O pescado é outra fonte de matéria-prima. Construa o primeiro viveiro.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Viveiro pronto! Agora espere o primeiro peixe crescer e ir para o armazém.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A tarefa se conclui quando o primeiro peixe do viveiro entra no armazém.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Com mais um viveiro dá para criar mais peixes e ter mais variedade.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Construa um segundo viveiro para ampliar a produção e a variedade.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Melhorar o viveiro faz cada lote render mais. Leve um até o nível cinco.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O aumento de nível do viveiro aumenta a produção por lote. Alcance o nível cinco.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Um peixe no processamento pode virar algo mais valioso. Experimente processar uma unidade.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Processe um pescado e obtenha um intermediário.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Também tem tesouro debaixo da terra. Construa uma mina para conseguir matéria-prima mineral.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A mineração é a quarta fonte de matéria-prima. Construa a primeira mina.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mina pronta! Agora espere o primeiro carrinho levar minério para o armazém.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A tarefa se conclui quando o primeiro minério da mina entra no armazém.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Abra mais uma mina para extrair mais minérios e aumentar a variedade.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Construa uma segunda mina para ampliar a produção e a variedade.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Uma mina melhor rende mais a cada lote. Leve uma até o nível cinco.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O aumento de nível da mina aumenta a extração por lote. Alcance o nível cinco.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'O minério passa pelo processamento antes de ir para os produtos. Faça uma unidade para começar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Processe um minério e obtenha um intermediário mineral para a fabricação.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Faça e armazene um produto combinado na Fabricação. A receita leva insumos de dois ou mais setores.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fabrique e armazene um produto combinado na Fabricação. A receita usa insumos de pelo menos dois setores.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quando tiver produzido o suficiente, você pode vender a fazenda e ganhar pontos de pesquisa avançados. A próxima rodada já começa mais fácil!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Depois de atingir o valor produzido exigido, venda a fazenda. Os pontos de pesquisa avançados compram melhorias permanentes para as próximas rodadas.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Use os pontos de pesquisa avançados para comprar melhorias que ficam mesmo depois da venda. Experimente melhorar uma coisa.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'As tecnologias permanentes passam de uma rodada a outra. Use pontos de pesquisa avançados para subir um nível.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'A fazenda continua trabalhando quando você sai. Melhorar a gestão offline faz ela cuidar da produção por mais tempo.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A produção offline depende do tempo de gestão offline. Melhore essa tecnologia para ampliar o período contabilizado.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pra comprar um criatório, você precisa de uma raça pra criar. Pesquise algumas vezes e pode ser que desbloqueie uma. Aí é só criar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'As raças animais são desbloqueadas pela pesquisa; antes disso não dá para comprar criatório. Pesquise algumas vezes para ter a chance.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pra comprar um viveiro, você precisa de peixe pra criar. Pesquise algumas vezes e pode ser que desbloqueie algum. Aí é só criar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Os peixes são desbloqueados pela pesquisa; antes disso não dá para comprar viveiro. Pesquise algumas vezes para ter a chance.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pra comprar uma mina, você precisa de um minério pra extrair. Pesquise algumas vezes e pode ser que desbloqueie um. Aí é só extrair!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Os minérios são desbloqueados pela pesquisa; antes disso não dá para comprar mina. Pesquise algumas vezes para ter a chance.',
    },
  },
};
