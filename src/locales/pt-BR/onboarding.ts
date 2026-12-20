// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Boas-vindas à fazenda! Sou a Lufi, cuido das tarefas por aqui. Bora deixar esse lugar tinindo juntos, viu?',
      'Na real é bem fácil de pegar o jeito: a gente planta, processa, fabrica e vende ou entrega pedidos pra fazer a fazenda crescer!',
      'Já deixei tudo anotadinho no mural com a placa de madeira 「Tarefas」. Bora lá dar uma olhada!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Boas-vindas à fazenda! Sou o Vino, cuido das tarefas por aqui. Pode contar comigo pra organizar tudo certinho, viu?',
      'Na verdade o ritmo é bem tranquilo: plantar, processar, fabricar, vender ou entregar pedidos e ir expandindo aos poucos.',
      'Já organizei tudo em ordem no mural com a placa de madeira 「Tarefas」. Dá uma passadinha lá primeiro, por favor.',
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
      'Olha só, aqui fica a lista de tarefas! Vai fazendo as iniciais na ordem, sem pressa, que cada uma rende recompensa, viu?',
      'Botões como 「Abrir Lavoura」 já te levam direto pro lugar. Pintou dúvida? Toca no 「？」 e me chama!',
      'Beleza, bora começar pela primeira?',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Olha, aqui está a lista de tarefas. Deixei as iniciais bem em ordem; cada uma que você fechar já libera recompensa, viu?',
      'Botões como 「Abrir Lavoura」 te levam direto pra lá. Se bater qualquer dúvida, é só tocar no 「？」 que eu te explico.',
      'Então, vamos começar pela primeira?',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "O plano de pedido bota as linhas só pra ele, viu? Aceita o pedido e toca em 「Plano de pedido」!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "O plano de pedido dedica linhas só a essa entrega, né? Aceita e toca em 「Plano de pedido」 que resolve.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "O pedido desafio pede algo inédito, paga super bem e ainda dá cápsulas do tempo na primeira vez, viu?",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "O pedido desafio pede um produto novo, rende ótimo pagamento e na primeira vez traz cápsulas do tempo também.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Na expedição a gente despacha itens do Armazém pra longe e volta com moedas e pontos de pesquisa!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "A expedição carrega itens do Armazém pra vender longe e traz de volta moedas e pontos de pesquisa, viu?",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "O Mercador tem raridades e compra nossas coisas também. Assim que abrir a barraca, passa lá pra negociar!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "O Mercador vende raridades e compra o que a gente produz. Quando liberar o comércio, vale fechar um negócio lá.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "A cotação do Armazém muda todo dia, né? Escolhe o que tá em alta pra vender e faturar bem mais!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Os preços do Armazém mudam todo dia, viu? Dá uma olhada no que subiu e vende na alta que compensa bem mais.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Dar um presentinho aumenta a afinidade, né? Quanto mais próximo o pessoal fica, mais eles ajudam por aqui!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dar presentes sobe a afinidade com a equipe, viu? Com mais confiança, cada um consegue dar uma força maior.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Quem ganha presente traz retribuição no dia seguinte, e somando 300 de afinidade no dia vêm cápsulas do tempo!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Quem recebe presente retribui no outro dia, viu? E se ganhar 300 de afinidade no dia, traz cápsulas do tempo junto.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "As cápsulas do tempo aceleram um tipo inteiro de instalação de uma vez, e a produção entra normal no estoque!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Com cápsulas do tempo você adianta todas as instalações de um tipo juntas, e tudo entra no estoque normalmente.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "De vez em quando passam caixas de balões no Mapa, viu? Lembra de tocar nelas que sempre tem um mimo dentro!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Vez ou outra passam caixas de balões pelo Mapa, né? Toca nelas quando vir, sempre trazem um presentinho.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tudo começa na terra, né? Bora colher o primeiro lote de trigo pra já ter material pro processamento!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos começar pelo básico, tá? Colhe um lote de trigo na lavoura; lá na frente um monte de coisa vai usar ele.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Moendo o trigo pra virar farinha, o valor já dá um pulo! É o primeiro passo de verdade no processamento, viu?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Agora vamos levar o trigo pra moer farinha, né? Processar a matéria-prima valoriza bem o produto; é a primeira etapa.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'A farinha ainda rende mais, viu? Faz uma pesquisa com pontos básicos pra aprender o pão rústico e depois assar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com a farinha na mão já dá pra pensar em produto. Usa pontos de pesquisa básicos pra liberar o pão rústico em pacote.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bota a farinha na Fabricação pra fazer pão rústico! Fechando esse ciclo todo, você já pega o jeito rapidinho!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos assar pão rústico em pacote na Fabricação, né? Passando da terra ao produto final, o resto fica bem claro.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'A quantidade e o pagamento já vêm fechados no pedido, viu? Escolhe um bacana, aceita e entrega certinho!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Aliás, a quantidade e o pagamento já ficam fixos quando o pedido sai. Escolhe um que compense, aceita e entrega tudo.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Item parado não vira moeda, né? Vende um pouco pra fazer o dinheiro girar, aí as melhorias começam a andar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'É vendendo que o estoque vira moeda, né? O caixa pras próximas expansões e melhorias vai sair quase todo daqui.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mais um terreno, mais uma colheita! Logo tudo vai pedir mais insumo, então já bora garantir outro espaço, né?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com mais um terreno, nossa produção de insumo já sobe. O consumo só vai crescer, então é bom ir ampliando cedo.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Subindo o nível do terreno, cada lote rende bem mais, viu? Melhorar de vez em quando compensa tanto quanto comprar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Quando o terreno sobe de nível, cada colheita aumenta. Combinar isso com terrenos novos ajuda muito a crescer, né?',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Só com trigo a gente fica meio limitado, né? Pesquisa mais uma vez pra liberar cana-de-açúcar e abrir mais opções!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Por enquanto a gente só tem trigo na lavoura. Faz mais uma pesquisa pra liberar cana-de-açúcar e ganhar novo insumo.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Já liberou cana-de-açúcar? Bora separar um terreno pra plantar ela! Mais insumo quer dizer mais produtos!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A cana-de-açúcar já tá liberada, agora precisa ir pra terra, né? Com mais insumos, nossa variedade de produtos cresce.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Põe estoque mínimo no que quiser guardar que as oficinas não mexem nele! Assim seu trigo não vira todo farinha, né?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Definindo estoque mínimo, as oficinas deixam essa parte intacta. Tipo guardar trigo pra não moer tudo de uma vez, viu?',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Um posto de processamento só toca um lote por vez, né? Com outro, dá pra fazer dois juntos e o ritmo flui bem mais!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada posto de processamento faz um lote por vez. Com dois funcionando em paralelo, fica muito mais tranquilo organizar.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Na Fabricação é a mesma coisa, viu? Mais um posto deixa fazer dois produtos ao mesmo tempo pra vendas não pararem!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Na Fabricação vale a mesma lógica, né? Dois postos produzem dois itens juntos e aceleram bastante o giro das vendas.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Melhorando o posto, cada lote consome e produz mais, viu? Só lembra que o efeito começa a partir do próximo lote!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Subindo o posto, o consumo e a produção por lote crescem juntos. Só fica de olho que isso vale a partir do próximo lote.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Com mais receitas na mão, a gente não fica preso num produto só! Vai pesquisando com calma até juntar três, tá?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos juntar três receitas de produtos pela pesquisa, né? Com mais variedade, fica bem mais fácil planejar a produção.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Levar um terreno ao nível dez dá uma diferença enorme na colheita! Vai sobrar insumo pras oficinas trabalharem felizes.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Experimenta subir um terreno até o nível dez, viu? A colheita cresce bem e alivia bastante o abastecimento das oficinas.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'O Catálogo guarda tudo o que você já liberou, viu? Chegando em vinte itens, a fazenda já ganha um leque enorme!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O Catálogo registra automaticamente cada item desbloqueado. Com vinte lá dentro, nossas opções ficam bem mais ricas.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Além de plantar, a gente também pode criar bichinhos! Bora construir o primeiro criatório pra abrir essa frente?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A criação abre uma nova fonte de matéria-prima pra gente, né? Vamos construir o primeiro criatório pra começar.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Criatório de pé! Agora bota ele pra produzir o primeiro item da criação; entrou no Armazém, já conta, viu?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com o criatório pronto, é só botar pra rodar. Assim que o primeiro item entrar no Armazém, a tarefa fecha certinho.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cada criatório cuida de uma espécie só, né? Fazendo mais um, a gente já ganha outro insumo da criação!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada criatório cria só um tipo de animal por vez. Com o segundo, a produção e a variedade da criação já crescem bem.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Criatório é igual lavoura: quanto maior o nível, mais rende cada lote! Bora subir um até o nível cinco?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Igual na lavoura, melhorar o criatório aumenta o rendimento por lote. Vamos botar a meta de chegar ao nível cinco, tá?',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vender item da criação puro rende menos do que processar, viu? Leva um pro Processamento e vê como fica!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Os insumos da criação valorizam bem mais depois de processados, né? Passa no Processamento e faz um intermediário lá.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Não é só na terra que a gente colhe, não! Constrói um viveiro pra colocar a piscicultura pra girar também!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O pescado também é uma ótima linha de matéria-prima, viu? Vamos erguer o primeiro viveiro pra ativar essa área.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Viveiro pronto! Agora é só aguardar com jeitinho e recolher o primeiro peixe pro Armazém, tá?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Viveiro pronto pra começar, né? Assim que o primeiro peixe crescer e entrar no Armazém, essa tarefa fica concluída.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora fazer mais um viveiro? Assim a gente cria mais peixes e ganha mais variedade ao mesmo tempo!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos montar um segundo viveiro, né? Dá uma folga boa tanto na produção quanto nas espécies que dá pra criar.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'No viveiro também funciona assim: subiu o nível, colhe mais por lote! Bora levar um até o nível cinco?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Melhorar o viveiro também sobe a produção de cada lote, viu? Vamos levar um até o nível cinco com calma.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Passando o peixe pelo Processamento, ele vira algo bem mais valioso! Testa fazer uma unidade lá!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O pescado também ganha bem mais valor quando processado, né? Vai no Processamento e faz o primeiro intermediário.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ei, debaixo da terra tem um monte de tesouro escondido, viu? Constrói uma mina pra começar na mineração!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A mineração é a nossa quarta linha de insumos. Vamos construir a primeira mina pra colocar o subsolo pra rodar.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mina prontinha! Agora é só esperar o primeiro carrinho trazer minério pro Armazém!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mina pronta pra trabalhar, né? Assim que o primeiro minério entrar no Armazém, a tarefa já conta como concluída.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora abrir mais uma mina? Assim a gente extrai mais minério e amplia os tipos disponíveis!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com uma segunda mina, tanto o volume quanto a variedade de minérios dão um belo salto, viu?',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mina de nível mais alto puxa mais minério a cada lote, viu? Bora subir uma até o nível cinco!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Quanto mais alto o nível da mina, maior a extração por lote. Vamos subir uma até o nível cinco pra ver a diferença.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Os minérios também precisam passar pelo Processamento antes de virar produto, né? Bora fazer uma unidade lá!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O minério precisa ser processado antes de ir pros produtos finais. Passa no Processamento e faz um intermediário mineral.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Passa na Fabricação, escolhe um produto combinado que use insumos de dois ou mais setores e bota um no Armazém!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Faz um produto combinado na Fabricação até entrar no Armazém, tá? Só confere se usa insumos de dois setores ou mais.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Juntando produção suficiente, dá pra vender a fazenda por pontos de pesquisa avançados! A próxima rodada voa!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Atingindo o valor produzido, já dá pra vender a fazenda. Os pontos avançados compram melhorias permanentes pra sempre!',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Melhoria permanente vale ouro, viu? Continua valendo mesmo vendendo a fazenda! Escolhe uma e sobe um nível!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'As melhorias permanentes ficam de uma rodada pra outra, então compensa investir cedo. Escolhe uma pra subir um nível!',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'A fazenda segue firme mesmo quando você sai, viu? Melhorando a gestão offline, a gente cuida de tudo por mais tempo!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Quando você fica fora, a produção continua conforme a gestão offline, né? Melhorando isso, a gente garante mais horas.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Opa, pra comprar criatório precisa ter um bichinho liberado antes, viu? Pesquisa algumas vezes que logo pode sair um!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Olha, primeiro precisamos liberar uma raça na pesquisa antes de comprar o criatório. Pesquisa algumas vezes que há chance!',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Opa, pro viveiro também precisa liberar um peixe antes, viu? Pesquisa algumas vezes que pode sair um, aí é só criar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Primeiro precisamos desbloquear um peixe na pesquisa antes de comprar o viveiro, tá? Tenta pesquisar algumas vezes!',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pra comprar uma mina precisa ter um minério liberado antes, né? Pesquisa algumas vezes que logo a gente bota pra rodar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Os minérios também precisam sair na pesquisa antes de comprar a mina, viu? Vai pesquisando algumas vezes que há chance!',
    },
  },
};
