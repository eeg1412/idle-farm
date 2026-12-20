// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Boas-vindas à fazenda! Sou a Lufi, cuido das tarefas por aqui. Bora deixar esse lugar tinindo juntos, viu?',
      'Vamos plantar trigo, fazer farinha e assar pão! Com as vendas e os pedidos, dá pra comprar e melhorar terrenos.',
      'Deixei tudo no mural. Viu a placa 「Tarefas」? Bora lá!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Boas-vindas à fazenda! Sou Vino, cuido das tarefas. Vamos decidir juntos o que fazer primeiro?',
      'Plante trigo, faça farinha em Processamento e pão em Fabricação. Vendas e pedidos pagam a expansão e as melhorias.',
      'Já listei tudo em ordem. Vamos começar pelo mural com a placa 「Tarefas」?',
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
      'Pra plantar, toca em 「Abrir Lavoura」 no cartão. Se pintar dúvida, toca em 「？」 e me chama!',
      'Beleza, bora começar pela primeira?',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Aqui está a lista. As tarefas iniciais já estão em ordem. Cada uma rende uma recompensa.',
      'No cartão, 「Abrir Lavoura」 leva você à lavoura. Se tiver dúvidas, toque em 「？」 para me perguntar.',
      'Então, vamos começar pela primeira?',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Aceitou? Veja as linhas em 「Plano de pedido」!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Aceitou? Veja 「Plano de pedido」 e 「Confirmar programação」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "A 1ª entrega de 「Pedido desafio」 por produto dá cápsulas!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Por produto, o 1º 「Pedido desafio」 entregue dá cápsulas.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Escolha rota e carga. Na volta, 「Resgatar recompensas」!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Escolha a rota e carregue. Na volta, 「Resgatar recompensas」.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Bora negociar com o Mercador? Vale comprar ou vender!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Basta uma compra ou uma venda com o Mercador.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Veja 「Cotação」 no Armazém! Venda algo 「Em alta」!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Veja 「Cotação」 no Armazém e venda algo 「Em alta」 do estoque.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Presenteie alguém! Atender ao desejo dá mais afinidade.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Para ganhar afinidade, veja o desejo e dê um presente.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Pegue a retribuição no dia seguinte! Quem ganhar 300 de afinidade no dia do presente pode dar cápsulas do tempo.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Receba no dia seguinte. Quem ganhou 300 de afinidade no dia do presente pode dar cápsulas do tempo.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "「Acelerar」 usa cápsulas do tempo em toda a categoria!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Use 「Acelerar」 na categoria ativa com cápsulas do tempo.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Viu uma caixa de balão no Mapa? Toque nela pra abrir!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Toque nas caixas de balões que aparecem no Mapa.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Plante trigo! Na colheita, ele vai direto pro Armazém. Guarde pra fazer farinha, viu?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos plantar trigo. Quando a colheita entrar no Armazém, a tarefa estará completa.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Colhemos o trigo! Bora moer em Processamento? Vamos precisar de farinha pro pão!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Para moer o trigo, escolha a receita de farinha em Processamento.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Já temos farinha! Em 「Pesquisa」, toque em 「Pesquisar 1 vez」 pra aprender a fazer pão rústico!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Antes de assar, junte 100 pontos de pesquisa básicos e toque em 「Pesquisar 1 vez」 para liberar o pão rústico.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hora de assar! Escolha pão rústico em Fabricação. Quando chegar ao Armazém, já dá pra vender!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha pão rústico em Fabricação. Quando o lote entrar no Armazém, teremos produto para os pedidos.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Confira quantidade e pagamento. Com estoque, use 「Entregar」 se aceitou ou 「Entregar agora」 se ainda não!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Confira quantidade e pagamento. Com estoque, toque em 「Entregar」 se já aceitou. Caso contrário, use 「Entregar agora」.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Use 「Vender」 no Armazém ou entregue um pedido! As moedas dão pra comprar e melhorar terrenos.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Uma venda no Armazém ou uma entrega já conta. Com as moedas, podemos expandir a fazenda.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Que tal comprar outro terreno? Assim colhemos mais de uma vez!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com mais um terreno, teremos mais matéria-prima para as oficinas.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Eleve o nível do terreno e cada safra vai render mais!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Melhorar o terreno aumenta a produção de cada colheita.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quer plantar cana? Em 「Pesquisa」, depois do pão rústico, é a vez da cana-de-açúcar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos liberar outra cultura? Depois do pão rústico, toque em 「Pesquisar 1 vez」 para liberar a cana-de-açúcar.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora variar o plantio? Em terreno vazio, toque em 「Semear」. Se já tem trigo, use 「Trocar cultura」!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Plante algo além do trigo, como cana-de-açúcar. Use 「Semear」 em terreno vazio ou 「Trocar cultura」 onde há trigo.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quer guardar trigo sem moer tudo? Abra os detalhes, ajuste 「Estoque mínimo」 e toque em 「Salvar」!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com 「Estoque mínimo」, as oficinas só usam o excedente. Dá para reservar trigo e evitar que vire farinha.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Um posto de processamento faz um lote por vez. Com outro, dá pra fazer dois se houver insumos!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Um posto de processamento faz um lote por vez. Com mais um posto e insumos suficientes, fazemos dois de uma vez.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora comprar mais um posto de fabricação? Com insumos, dá pra fazer dois produtos ao mesmo tempo!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos adicionar um posto de fabricação. Com insumos suficientes, os dois postos podem trabalhar ao mesmo tempo.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Leve um posto de processamento ou fabricação ao nível 2! O próximo lote rende mais e usa mais insumos.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Eleve um posto de processamento ou fabricação ao nível 2. A partir do próximo lote, a produção e o consumo aumentam.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vamos juntar três receitas de produto? Pesquise mais vezes!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Precisamos de três receitas de produto. Pesquise mais vezes. Cada produto novo conta.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Leve um terreno ao nível 10! Cada colheita vai render mais insumos pras oficinas.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Eleve um terreno ao nível 10 para abastecer melhor as oficinas.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora encher o Catálogo? Cada novidade de 「Pesquisa」 entra lá. Vamos juntar 20 itens!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'O Catálogo mostra os itens liberados. Se ainda não tem 20, vamos tentar mais vezes em 「Pesquisa」.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Que tal comprar o primeiro criatório pra criar bichinhos?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos comprar o primeiro criatório para obter novos insumos.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '「Iniciar criação」 no criatório! O primeiro lote conta ao entrar no Armazém.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha uma raça no criatório. A tarefa termina quando a primeira produção entrar no Armazém.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Compre mais um criatório pra criar duas espécies em separado!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada criatório aceita uma espécie. Com dois, criamos duas.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Criatório no nível 5 rende mais por lote! Vamos melhorar um?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Leve um criatório ao nível 5 para aumentar o rendimento.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Em Processamento, faça ovo integral líquido com ovos!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha uma receita pecuária, como ovo integral líquido.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora comprar o primeiro viveiro pra criar peixes?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compre um viveiro e escolha o peixe para começar a criação.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Toque em 「Iniciar criação」. Escolha o peixe e ele vai pro Armazém quando crescer!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha o peixe no viveiro. O primeiro lote no Armazém já conta.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Com outro viveiro dá até pra criar duas espécies de uma vez!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mais um viveiro permite dois lotes de espécies diferentes.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora subir um viveiro ao nível 5? Cada lote rende mais!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Leve um viveiro ao nível 5 para obter mais peixe por lote.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Em Processamento, que tal fazer carpa-cruciana moída?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha uma receita de pescado, como carpa-cruciana moída.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora comprar uma mina pra começar a extrair minério?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compre uma mina e escolha o minério para iniciar a extração.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Toque em 「Extrair」 e escolha o minério. A primeira carga no Armazém já conta!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha o minério e comece a extração. O primeiro lote no Armazém já conta.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Com outra mina, já dá pra extrair dois lotes de uma vez!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compre mais uma mina. Cada uma pode extrair um minério.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mina no nível 5 rende mais minério. Vamos melhorar uma?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Leve uma mina ao nível 5 para extrair mais por lote.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Já tem minério? Faça um lote de uma receita mineral em Processamento!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Em Processamento, produza um lote de um intermediário mineral.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Em Fabricação, faça um produto com insumos de dois ou mais setores e espere entrar no Armazém!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fabrique um produto com insumos de pelo menos dois setores. A tarefa termina quando ele entrar no Armazém.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Confira o valor produzido! Após as tarefas iniciais, antes de 「Vender a fazenda」, veja o que vai manter.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Confira o valor produzido e as vendas. Após as tarefas iniciais, veja os ganhos e o que zera ao 「Vender a fazenda」.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Escolha uma melhoria permanente e suba um nível! Ela continua valendo mesmo depois de vender a fazenda.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Invista um nível numa melhoria permanente. Ela continuará em vigor após a venda da fazenda.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quer deixar a fazenda com a gente por mais tempo? Melhore a gestão offline!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'A gestão offline mantém a produção enquanto você está fora. Melhore a gestão para ter mais horas.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tente mais vezes em 「Pesquisa」! Liberou uma raça? Já dá pra comprar um criatório!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Para comprar um criatório, libere uma raça. Tente algumas vezes em 「Pesquisa」.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pra comprar um viveiro, falta liberar um peixe! Vamos tentar em 「Pesquisa」?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Comece em 「Pesquisa」. Assim que liberar um peixe, podemos comprar um viveiro.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tente mais vezes em 「Pesquisa」! Quando liberar um minério, dá pra comprar uma mina.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Primeiro, libere um minério em 「Pesquisa」. Tente algumas vezes antes de comprar a mina.',
    },
  },
};
