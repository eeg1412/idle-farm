// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  profileWelcome: {
    // 用途：首次打开庄园资料设定弹窗顶层叠放的欢迎语，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Boas-vindas a Idle Manor! Sou a Lufi, cuido das tarefas por aqui. Vamos cuidar da fazenda juntos?',
      'Antes de começar, preenche os nomes e escolhe seu visual no 「Perfil da fazenda」 bem aí na tela!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Boas-vindas a Idle Manor! Sou Vino, cuido das tarefas. Vamos decidir juntos o que fazer primeiro?',
      'Antes de começarmos, defina os nomes e o visual no 「Perfil da fazenda」 à sua frente.',
    ],
  },
  // 新庄园开场的继承询问，只在支持云存档的版本出现，接在 profileWelcome 第一句（代工机为 robotProfileWelcome.greeting）之后。
  // robot 为夜班代工机播报。「同步码」与 cloudSave.code.title 用词一致。
  inherit: {
    // 用途：询问气泡台词下方左键，作为新玩家继续开场（两键并排，每键文字区约 122px，15px 字，单行，超宽等比缩小）｜上限：全角 8／半角 14
    newPlayer: 'Primeira vez',
    // 用途：询问气泡台词下方右键，打开同步码输入框（尺寸同左键）｜上限：全角 8／半角 14
    inherit: 'Trazer save',
    ask: {
      // 用途：询问玩家是否已有庄园（女声，头顶气泡，下方有两个按钮，「」内与两个按钮逐字一致）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'É sua primeira vez aqui? Então escolhe 「Primeira vez」! Se já tem uma fazenda, toca em 「Trazer save」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Se é sua primeira vez aqui, escolha 「Primeira vez」. Se já tem uma fazenda, escolha 「Trazer save」.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Consulta: já possui uma fazenda? Sim: 「Trazer save」. Não: 「Primeira vez」.',
    },
    done: {
      // 用途：继承存档成功、新庄园显示后，确认已经继承（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Que bom te ver de volta! Sua fazenda chegou direitinho, com tudo que tava salvo na nuvem!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Boas-vindas de volta. Seu save foi transferido, e já conferi: o último progresso salvo na nuvem está todo aqui.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Transferência concluída. Save da nuvem carregado. Boas-vindas de volta.',
    },
    failed: {
      notFound: {
        // 用途：同步码没有对应的云存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Ih, não achei fazenda nenhuma com esse código da nuvem. Confere se não tem nada trocado?',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Não encontrei uma fazenda com este código da nuvem. Pode conferir de novo? Talvez algum caractere esteja errado.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Fazenda não encontrada. Verifique o código da nuvem.',
      },
      network: {
        // 用途：断网、超时或请求失败，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Não consegui conectar, então ainda não dá pra buscar sua fazenda. Olha sua internet e a gente tenta de novo!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'A conexão falhou e ainda não consigo buscar sua fazenda. Verifique sua internet e tentamos de novo.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Falha na conexão de rede. Verifique a rede e tente novamente.',
      },
      outdated: {
        // 用途：本机游戏版本低于云端存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Sua fazenda foi salva numa versão mais nova, e aqui ainda tá a antiga. Recarrega a página e a gente busca ela!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Sua fazenda foi salva em uma versão mais nova, e esta ainda é a antiga. Pode recarregar a página e tentar de novo?',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Versão do jogo desatualizada. Recarregue a página e tente novamente.',
      },
      unavailable: {
        // 用途：云端停用、繁忙或存档无法读取，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'A nuvem não tá conseguindo buscar sua fazenda agora. Sem pressa, daqui a pouco a gente tenta de novo!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'A nuvem não consegue buscar sua fazenda no momento. Vamos tentar de novo daqui a pouco.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Leitura da fazenda na nuvem indisponível no momento. Tente novamente mais tarde.',
      },
    },
  },
  robotProfileWelcome: {
    greeting: {
      // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Unidade noturna Sui online. Boas-vindas a Idle Manor.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Unidade noturna Heng online. Boas-vindas a Idle Manor.',
    },
    // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第二句，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Registro do 「Perfil da fazenda」 obrigatório antes da inicialização. Defina primeiro os nomes e a aparência.',
    ],
  },
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Beleza, seu Perfil da fazenda tá salvo! Bora colocar a mão na massa agora.',
      'Vamos plantar trigo, moer o grão e assar pão! Com as vendas e os pedidos, dá pra comprar e melhorar terrenos.',
      'Deixei tudo no mural. Viu a placa 「Tarefas」? Bora lá!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Seu Perfil da fazenda já está registrado. Vamos direto ao ponto e começar a cuidar da fazenda.',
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
  // 用途：夜班代工机完成庄园资料录入后的承接开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
  robotPostProfile: [
    'Perfil da fazenda registrado. Fluxo carregado: cultivar, processar, fabricar, vender ou entregar pedidos e investir na expansão.',
    'Mural 「Tarefas」 localizado. Dirija-se até ele para ler a primeira tarefa.',
  ],
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Aqui fica a lista de tarefas! Faça as iniciais na ordem, sem pressa. Cada uma rende uma recompensa!',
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
      female: "Aceitou? Veja 「Plano de pedido」 e 「Confirmar programação」!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Aceite, veja 「Plano de pedido」 e use 「Confirmar programação」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: 'Entregando um 「Pedido desafio」, você ganha pontos de pesquisa básicos e moedas de platina!',
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: 'Ao entregar um 「Pedido desafio」, além do pagamento você recebe pontos de pesquisa básicos e moedas de platina.',
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Defina a rota e carregue! Na volta, 「Resgatar recompensas」!",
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
      female: "Já sabe pra quem dar? Realizar o desejo dá mais afinidade!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Um presente que atende ao desejo dá mais afinidade.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Veja a retribuição no dia seguinte! Quem ganhar 300 de afinidade no dia do presente pode dar cápsulas do tempo também.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Veja a retribuição no dia seguinte. Quem ganhou 300 de afinidade no dia do presente pode incluir cápsulas do tempo.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Vamos 「Acelerar」 a categoria toda com cápsulas do tempo?",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "「Acelerar」 usa cápsulas do tempo na categoria inteira.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Viu uma caixa de balão no Mapa? Abra e pegue o presente!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Abra as caixas de balão no Mapa para ganhar presentes.",
    },
    firstHouseBuild: {
      // 用途：支线任务 firstHouseBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Abre 「Construir」, vai em 「Casas」 e coloca uma 「Mini casa」 no mapa!",
      // 用途：支线任务 firstHouseBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Em 「Construir」, abra 「Casas」 para comprar e colocar uma 「Mini casa」 no mapa.",
    },
    firstHouseSurface: {
      // 用途：支线任务 firstHouseSurface「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Entra na casa, toca em 「Decorar」 e troca 「Pisos」, 「Paredes」 e 「Portas」!",
      // 用途：支线任务 firstHouseSurface「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Entre na casa, abra 「Decorar」 e aplique novos 「Pisos」, 「Paredes」 e 「Portas」.",
    },
    firstHouseFurnish: {
      // 用途：支线任务 firstHouseFurnish「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Em 「Decorar」, coloca os 8 móveis essenciais na casa pra ela ficar um charme!",
      // 用途：支线任务 firstHouseFurnish「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Abra 「Decorar」 e posicione todos os 8 móveis essenciais dentro da casa.",
    },
    firstHouseComplete: {
      // 用途：支线任务 firstHouseComplete「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Conclua as 3 tarefas da casa pra levar 1.000 moedas de platina de prêmio!",
      // 用途：支线任务 firstHouseComplete「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Conclua as 3 tarefas do lar para receber 1.000 moedas de platina de recompensa.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vamos plantar trigo? A colheita vai direto pro Armazém. Guarde o trigo pra fazer farinha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos plantar trigo. Quando a colheita entrar no Armazém, a tarefa estará completa.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Colhemos o trigo! Bora moer em Processamento? Vamos precisar de farinha pro pão!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha a receita de farinha em Processamento. Assim teremos farinha para assar pão em Fabricação.',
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
      female: 'Vamos comprar outro terreno? O pessoal do Processamento vai precisar de bastante grão!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com mais um terreno, teremos mais matéria-prima para as oficinas.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vamos levar um terreno ao nível 2? Aí cada colheita nele vai render mais!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha um terreno e leve ao nível 2. Cada colheita nele vai render mais.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quer plantar cana? Depois do pão rústico, faça mais uma tentativa em 「Pesquisa」 pra liberar a semente de cana-de-açúcar!',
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
      female: 'Melhore um posto de processamento ou fabricação até o nível 2! Do próximo lote em diante, ele produz e consome mais.',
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
      male: 'Vamos comprar o primeiro criatório. Assim teremos ovos para o Processamento.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'No criatório, toque em 「Iniciar criação」 e escolha uma raça! A tarefa acaba quando a produção chegar ao Armazém.',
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
      female: 'Em Processamento, use ovos pra fazer ovo integral líquido!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha uma receita pecuária, como ovo integral líquido.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vamos comprar um viveiro e escolher o peixe pra criar?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compre um viveiro e escolha o peixe para começar a criação.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'No viveiro, toque em 「Iniciar criação」 e escolha uma espécie. O lote de peixes vai direto pro Armazém!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha o peixe no viveiro. O primeiro lote no Armazém já conta.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Com outro viveiro dá até pra criar duas espécies de uma vez!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com dois viveiros, você pode criar duas espécies de uma vez.',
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
      male: 'Vamos comprar outra mina? Podemos extrair dois minérios.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mina no nível 5 rende mais minério. Vamos melhorar uma?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Leve uma mina ao nível 5 para extrair mais por lote.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bora fazer um lote de uma receita mineral em Processamento?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Escolha uma receita mineral em Processamento e faça um lote.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Em Fabricação, faça um produto com insumos de dois ou mais setores e espere entrar no Armazém!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fabrique um produto com insumos de pelo menos dois setores. A tarefa termina quando ele entrar no Armazém.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Concluiu a série inicial? Já pode 「Vender a fazenda」! A tarefa exige valor produzido acumulado. Veja o que fica antes!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Após a série inicial, já pode 「Vender a fazenda」. A tarefa conta vendas da fazenda e valor produzido acumulado. Veja o que muda.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Use pontos de pesquisa avançados pra subir uma melhoria permanente em um nível! Ela continua valendo após a venda da fazenda.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com pontos de pesquisa avançados, eleve uma melhoria permanente em um nível. Ela vale também na próxima fazenda.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Que tal subir um nível de Gestão offline? Assim a gente cuida da fazenda por mais tempo na sua ausência!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Suba um nível de Gestão offline. Assim a fazenda produz por mais tempo enquanto você está fora.',
    },
    firstShopBuild: {
      // 用途：商业支线任务 firstShopBuild「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Em 「Comércio」, escolha uma loja e toque em 「Ir construir」 pra colocar no Mapa!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Abra 「Comércio」, escolha uma loja e toque em 「Ir construir」 para colocá-la no Mapa.',
    },
    firstShopRestock: {
      // 用途：商业支线任务 firstShopRestock「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Abra uma loja em 「Ver loja」 e toque em 「Repor tudo」 pra encher as prateleiras!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Toque em 「Ver loja」 e use 「Repor tudo」 para abastecer as prateleiras e iniciar as vendas.',
    },
    firstShopSale: {
      // 用途：商业支线任务 firstShopSale「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Com produto na prateleira, a loja vende sozinha! Deixe abastecida até vender 10 itens.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Com estoque nas prateleiras, a loja vende sozinha acima do mercado. Mantenha abastecida até vender 10 itens.',
    },
    firstShopUpgrade: {
      // 用途：商业支线任务 firstShopUpgrade「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Toque em 「Ver loja」 e use moedas de platina em 「Ampliar estoque」 ou 「Marketing」 pra melhorar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Abra 「Ver loja」 e use moedas de platina em 「Ampliar estoque」 ou 「Marketing」 para subir um nível.',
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
