// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。
// 管理员对白：各角色男女两套外观的问候、收礼致谢、心愿致谢、回礼提示与签收台词，以及夜班代工机器人的指引前缀与任务页开场。
// 台词池为字符串数组，随机选择与「下一句」轮换都按数组下标进行：各语言必须保持每个池的长度与顺序与简体中文一致。
// 气泡上限按 320 逻辑像素竖屏下管理员横幅气泡计算：气泡文字宽约 165px，基准 14px 字；超出 3 行时整体缩小字号。
// 角色名、称号与简介见 managers.js；帮助与引导正文见 help.js。
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Guia OK. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Tarefas prontas. Cumpra as iniciais em ordem e ganhe prêmios.',
      '「Abrir Lavoura」 e afins levam ao local. 「?」 explica a tarefa.',
      'Instruções prontas. Execute a primeira tarefa.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Retribuição pronta. Efetue a retirada.', 'Retribuição pendente. Retirada habilitada.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Robô Sui online. Posto em operação.',
        'Dados do posto carregados. Sui em espera.',
        'Modo noturno ativo. Aguardando instruções.',
        'Canal de interação normal. Selecione uma operação.',
        'Serviço noturno em execução. Tarefas disponíveis.',
        'Registros recebidos. Escolha uma operação.',
        'Posto confirmado. Módulo de orientação em espera.',
        'Sui responde. Especifique a assistência necessária.',
        'Canal de entrada pronto. Envie instruções.',
        'Terminal noturno ativo. Sui de plantão.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Presente recebido. Registro pessoal atualizado. Obrigada.',
        'Destinatária confirmada. Sui recebeu o presente.',
        'Módulo emocional registra alegria. Obrigada pelo presente.',
        'Item recebido. Obrigada pela atenção.',
        'Presente registrado. Resposta emocional positiva.',
        'Presente confirmado. Obrigada.',
        'Presente recebido. Registro emocional de Sui atualizado.',
        'Recepção concluída por Sui. Obrigada pelo presente.',
        'Presente identificado. Gesto de carinho reconhecido.',
        'Recepção concluída. Presente pessoal identificado.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Desejo correspondente. Item esperado recebido.',
        'Conferência concluída. Era o item que eu esperava. Obrigada.',
        'Comparação concluída. Desejo de hoje confirmado. Obrigada.',
        'Correspondência confirmada. Um desejo realizado.',
        'Desejo de hoje recebido. Obrigada pela execução.',
        'Busca concluída. Item da lista de desejos recebido.',
        'Correspondência detectada. Módulo emocional indica alegria.',
        'Presente compatível com o desejo. Alegria mantida.',
        'Item desejado recebido. Sui está feliz.',
        'Desejo correspondente. Alegria detectada. Obrigada.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Retribuição disponível. Efetue a retirada.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recebimento confirmado. Registro atualizado.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Retribuição verificada. Aguardando retirada.', 'Retribuição pronta. Confirme a retirada.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Heng online. Terminal sincronizado.',
        'Turno noturno ativo. Diagnóstico normal.',
        'Posto confirmado. Selecione uma operação.',
        'Dados do posto lidos. Terminal em espera.',
        'Monitoramento ativo. Aguardo instruções.',
        'Autoteste normal. Dados do posto carregados.',
        'Modo noturno ativo. Heng de plantão.',
        'Autoteste concluído. Canal de interação aberto.',
        'Sinal recebido. Painel de operações pronto.',
        'Terminal noturno online. Aguardando solicitação.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Item recebido. Presente pessoal confirmado. Obrigado.',
        'Recebimento confirmado. Diagnóstico: alegria.',
        'Presente recebido. Resposta de satisfação.',
        'Item identificado. Heng confirma o recebimento. Obrigado.',
        'Origem confirmada. Obrigado pela atenção.',
        'Presente pessoal registrado. Obrigado pela atenção.',
        'Entrada inesperada. Confirmado: presente. Obrigado.',
        'Verificação concluída. Presente recebido.',
        'Recepção concluída. Obrigado pelo presente.',
        'Recebido. Obrigado por reservar um para Heng.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Item da lista de desejos detectado. Obrigado pelo presente.',
        'Desejo verificado. Obrigado pela precisão.',
        'Correspondência de 100%. Um desvio agradável da previsão.',
        'Item compatível com o desejo. Heng confirma a recepção.',
        'Item esperado entregue. Verificação concluída.',
        'Está na minha lista de desejos. Confirmado. Obrigado.',
        'Correspondência perfeita. Módulo emocional agradece de novo.',
        'Desejo correspondente. Reação de alegria detectada.',
        'Item desejado recebido. Expectativa atendida. Obrigado.',
        'Um desejo realizado. Heng agradece.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Retribuição pronta. Interface de retirada em espera.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Retirada confirmada. Registro arquivado.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, antes de ir, lembra de pegar sua retribuição!',
        'Sua retribuição tá pronta! Que tal começar por ela?',
        'Hoje é sua vez de ganhar presente, né? Passa aqui!',
        'Quando terminar aí, lembra de vir buscar seu presente, tá?',
        'Já preparei sua retribuição, só falta você vir buscar!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Se juntou muita coisa, bora ver o que vem antes?',
        'Calma aí, mal entrou e já parece ter três coisas pra dizer!',
        'Sem pressa, toma uma água primeiro! Qual é a mais urgente?',
        'Se duas tarefas coincidem, pergunto qual pode esperar.',
        'Já reparou que às vezes dá vontade de começar pelo fim?',
        'Ai, cuidado com a pilha! Levo horas pra pôr em ordem.',
        'Uma vez o vento levou duas fichas. Corri meio pátio!',
        'Mudou de planos? Conta, a gente se organiza!',
        'Olha só minha letra… quando corro, nem eu mesma entendo!',
        'Já acabou tudo? Mesmo se não acabou, senta um pouquinho!',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ai, é pra mim? Achei que fosse mais uma tarefa nova!',
        'Deixa eu largar a caneta… pronto, aceito o presente!',
        'Achou um tempinho pra mim na sua agenda? Obrigada!',
        'Aceito, sim! Mais uma coisa boa pra anotar hoje!',
        'Obrigada! Essa alegria vai direto pro topo da lista de hoje!',
        'Ué, o que eu ia te falar mesmo? Ah, deixa! Muito obrigada!',
        'Que surpresa! Em geral só me entregam fichas!',
        'Foi você que escolheu? Então obrigada em dobro!',
        'Opa, passou na minha frente! Eu que queria te dar um presente!',
        'Aceito toda feliz! E não fica aí em pé não, senta um pouco!',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É bem o que eu queria! Você achou mesmo!',
        'Espera, espera, não fala nada! Deixa eu olhar direitinho!',
        'Anotei no fim da lista pra comprar quando desse tempo…',
        'Ai, bagunçou minha agenda toda! Culpa sua por ser tão legal!',
        'Até desse meu desejo você lembrou! Obrigada, viu?',
        'Fiquei tão feliz que ia esquecendo… obrigada!',
        'Minha mão tá até tremendo… ai, para de ficar me olhando!',
        'Eu ia ver quando podia procurar, e você já achou!',
        'Vou anotar! Quando for velhinha, vou reler e sorrir.',
        'Desse jeito, minha dívida com você vai pro topo da fila, viu!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá bem guardado aqui, vem pegar quando der!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou direitinho? Beleza, já posso riscar da lista!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra respirar um pouco, já tava vendo as fichas em dobro!',
        'Se os cordeirinhos fizessem fila, seria tão fácil contar!',
        'Adoro ver o vaivém! Dá pra notar a hora de mais trabalho.',
        'Queria um banco na beira do caminho pra turma descansar.',
        'Será que quem organiza a agenda dos outros também se atrasa?',
        'Não leia a lista andando, viu? Já topei com uma árvore assim!',
        'Segredo nosso, tá? Ainda tô com duas fichas no bolso!',
        'Caminhar clareia a cabeça e ajuda a organizar o serviço.',
        'Adivinha o que pus no topo antes de sair? Hihi, não conto!',
        'Dou uma volta no pátio e já saco quem tá livre ou ocupado!',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Enrolei as fichas em três camadas pra não molhar no bolso!',
        'Com chuva o pátio acalma, até organizo a fila bem melhor!',
        'Desviar das poças leva tempo! Melhor dar uma folga na agenda.',
        'Com chuva é bom dar mais tempo pra viagem. Na pressa se cai!',
        'Esse barulho da chuva parece gente me cobrando ficha, credo!',
        'Sem capa ou guarda-chuva? Procure abrigo e espere um pouco!',
        'Nem na chuva eu paro, viu? Já tô pensando na fila de amanhã.',
        'O capuz pinga tanto que tenho que escrever de cabeça torta!',
        'Se quem traz as fichas pegar chuva, vou precisar de toalhas!',
        'Dá pra esperar a chuva passar. Ficha molhada é ruim de ler!',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mesmo na correria, fiz meu pedido! Hoje eu quero {item}.',
        'Adivinha o que anotei lá no fim da lista? {item}!',
        'Ganhar {item} ia me dar um pique pra organizar as fichas!',
        'Tô querendo {item}… mas não é uma tarefa, viu?',
        '{item}… Dessa vez o desejo é meu!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Já preparei sua retribuição. Passe aqui quando puder.',
        'Um assunto pessoal… sua retribuição já está pronta!',
        'Separei sua retribuição. Pode vir conferir?',
        'Anotei seu presente na agenda de hoje, vem buscar quando der!',
        'Obrigado pelo presente! Aceite o meu também.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oi! Veio tratar de alguma tarefa ou só dar uma passadinha?',
        'Só um instante para eu terminar a linha… pode falar.',
        'Se marcamos algo para amanhã, sempre pergunto a hora.',
        'Puxa, a tinta borrou um pouquinho… melhor passar a limpo logo.',
        'Conferi ontem três vezes e o erro era meu… que vergonha, né?',
        'Olha, quando falar “aquilo”, dá pra apontar qual item é?',
        'Pode sentar! Fora dos livros, eu não sou tão sério assim não.',
        'Opa, minha caneta tá falhando… você tem uma reserva aí?',
        'No fim de uma lista, redobro a atenção ao conferir.',
        'Releio o que mudou para ver se ainda faz sentido.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ué, é pra mim? Só um segundo, deixa eu fechar o caderno!',
        'Obrigado! Não precisa pôr a data, né? Haha, mania minha!',
        'Certo, recebido… opa, quer dizer, muito obrigado mesmo!',
        'Obrigado! Quero anotar esse gesto e a data também.',
        'Isso vai para o meu caderno pessoal, fora das contas.',
        'Pareci muito formal ao receber? Fiquei muito feliz.',
        'Muito obrigado! Mesmo sem anotar, vou lembrar bem deste dia.',
        'Ufa, achei que você vinha mudar tarefa! Que surpresa boa!',
        'Recebi, sim. Obrigado por escolher algo para mim!',
        'Obrigado por vir até aqui! Vou lembrar desse carinho, viu?',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Conferi de cabeça… é exatamente o que eu queria!',
        'Você… se lembra tão bem assim do meu desejo?',
        'Deixe eu respirar e olhar de novo… é isso mesmo!',
        'Anotei no verso do caderno, mas fiquei sem jeito e risquei.',
        'Eu quase nunca perco as palavras assim… muito obrigado mesmo!',
        'Você acertou em cheio. Fico até sem jeito!',
        'Já estava na lista de compras. Posso riscar agora!',
        'Ué, onde foi parar minha caneta? Ah, deixa a caneta pra lá!',
        'Travei de alegria… mil vezes obrigado!',
        'Vou até dobrar a ponta desta página pra guardar de lembrança!',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Já deixei sua retribuição pronta, passa aqui quando puder!',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pronto, agora fico tranquilo! Obrigado por aceitar, viu?',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Anoto o tempo todo dia, até quantas vezes ele muda.',
        'Fechei o caderno antes de sair… preciso descansar a cabeça, né?',
        'Quero cronometrar uma volta na fazenda. Quanto será que leva?',
        'Gosto de ver os sulcos da lavoura, ainda mais se estão retos.',
        'Será que devo registrar os passos do passeio? Hum… dispenso.',
        'Caminhar é bom para rever a agenda de hoje de cabeça.',
        'Também saiu pra tomar ar? Que bom, vamos andar um trecho juntos!',
        'Tenho a mania de contar caixas quando estão bem empilhadas.',
        'Procuro uma pedra lisinha pra sentar e fazer umas anotações.',
        'Achei que tinha esquecido uma tarefa… ufa, já tava anotada!',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na chuva não dá pra vacilar, abotoei a capa até o último botão!',
        'Guardei o caderno por dentro da capa, assim não molha nada!',
        'Com essa umidade a tinta borra toda, então hoje vou de lápis!',
        'Com chuva o chão fica liso. É mais seguro contornar as poças.',
        'A que horas começou a chover? Quero anotar a hora também.',
        'Se a chuva borrar a tinta, nem vou saber o que copiar.',
        'A chuva abafa as vozes. Quando marco hora, sempre reconfirmo.',
        'Prefiro capa a guarda-chuva, sabe? Deixa as duas mãos livres.',
        'O reflexo na poça fica todo torto, mas sempre dou uma espiada.',
        'Quero dar minha volta de sempre antes da chuva parar, é hábito!',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'É um desejo pessoal… hoje eu queria {item}.',
        'Dá para ler a letra miúda no verso? Escrevi {item}.',
        'Deixemos o trabalho de lado. Hoje eu queria {item}.',
        'Você poderia ficar de olho em {item} para mim?',
        'Anotei meu desejo bem direitinho. Veja… {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera um pouquinho! Quero te dar sua retribuição em mãos.',
        'Preparei sua retribuição. Aceite com meu carinho.',
        'Hoje é minha vez de retribuir! Passa aqui quando puder, tá?',
        'Lembro do seu carinho. Agora é minha vez de retribuir!',
        'Quando der uma folga, vem tomar um chá e levar seu presente!',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Entre, por favor! Se cansou, sente um pouco.',
        'Ai, as chaves se enrolaram de novo… espera eu soltar, tá?',
        'O rapaz novo trabalha direitinho, só é tímido pra puxar papo.',
        'Marco a página do álbum com uma fita. É bem mais fácil!',
        'Já comeu? Não vai trabalhar de barriga vazia, tem sopa quente!',
        'Se alguém passa mal, peço que descanse. Saúde primeiro.',
        'Senta aqui, fica à vontade! O chazinho acabou de ficar pronto.',
        'A porta do lado leste tá meio emperrada, vou chamar alguém.',
        'Nossa, você tá com uma cara ótima hoje! Aconteceu coisa boa?',
        'Me diz uma coisa: você prefere sol ou chuva? Eu adoro chuva!',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ai, é pra mim? Muito obrigada, deixa eu segurar com cuidado!',
        'Que gentileza a sua! Pra falar a verdade, eu amei demais!',
        'Vivo cuidando dos outros, ganhar presente me deixa sem jeito!',
        'Só o cuidado de escolher algo para mim já me alegra!',
        'Muito obrigada! Vou sempre lembrar desse carinho.',
        'Ai, olha só… fiquei tão feliz que quase derrubei as chaves!',
        'Vou contar pro pessoal todo desse seu presente tão carinhoso!',
        'Adorei o presente! Você tem muito bom gosto.',
        'Obrigada por pensar em mim! Aceita um chá antes de ir?',
        'Aceito com carinho, mas da próxima só sua visita já basta, tá?',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… é o que eu tanto queria! Obrigada pelo carinho.',
        'Ai, desculpa… fiquei tão feliz que nem sei o que dizer!',
        'Fico tão feliz com o seu cuidado em realizar meu desejo!',
        'Espera um pouquinho, quero sentar e admirar com toda calma!',
        'Como vou agradecer? Ai, você me viu corar…',
        'É como eu sonhava… ou melhor, supera meu sonho!',
        'Eu ia escolher algo para mim depois do trabalho…',
        'Vou anotar no diário e reviver essa alegria ao reler!',
        'Você lembrou até desse meu desejo… fico toda encabulada!',
        'Hoje virou um dia maravilhoso… obrigada de coração, viu?',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição já tá prontinha aqui, passa buscar quando der!',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Prontinho, tá com você! Segura firme pelo caminho, tá?',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim ver como vai o trabalho e se alguém precisa de ajuda.',
        'Com flores na mesa, eu sentiria o perfume ao folhear o álbum.',
        'Minhas chaves tilintam tanto que já sabem de longe que cheguei!',
        'Quem trabalha fora se esquece de beber água. Preciso lembrar!',
        'Se cansou, descanse. Cuide de si como cuida de todos nós.',
        'No álbum, o pátio ainda guarda o jeitinho de quando você chegou.',
        'Adoro ouvir o pessoal conversando e rindo. Isso me dá paz.',
        'Vamos devagar? Cada cantinho da fazenda merece um olhar.',
        'A porta do armazém tá meio dura… já anotei de passar óleo lá.',
        'Num dia de tempo bom, que tal pôr a mesa no pátio e reunir todos?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Desde menina adoro a chuva. Só de ouvir, já me acalmo.',
        'Essa capa já é velhinha e entra água no punho, mas nem faz mal.',
        'Se alguém se molhar, é bom trocar de roupa antes de tudo.',
        'Escuta a chuva no telhado do armazém… parece música, né?',
        'O chão tá liso, segura em mim… ai, não, eu é que te seguro!',
        'Quem trabalha lá fora precisa ter cuidado ao pisar na chuva.',
        'Gosto de fazer caldo de gengibre para quem se molha na chuva.',
        'Na chuva a fazenda fica tão bonita, parece pintura de álbum!',
        'A água que cai do beiral é ótima para regar as flores.',
        'Não fique muito tempo na chuva. Procure um beiral largo.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Junto essas folhas todas pra virar adubo… nada se desperdiça!',
          'Com o pátio limpinho assim, dá gosto ver o pessoal passando!',
          'Varro da beira para o meio e deixo espaço para quem passa.',
          'Essa vassoura nova é tão levinha e varre que é uma beleza!',
          'Dá um passinho pro lado, tá? Pra poeira não sujar seu sapato!',
          'Varrendo todo dia, dá pra ver que o pátio é bem cuidado, né?',
          'Pegar na vassoura me lembra de quando cheguei à fazenda.',
          'O pessoal sempre quer varrer, mas eu faço questão de fazer!',
          'Um caminho bem varrido torna a visita mais agradável.',
          'Só termino esse cantinho e já te convido pra um chá quente, tá?',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Fico até sem jeito… eu queria muito {item}.',
        'Se tiver tempo, pode procurar {item} para mim?',
        'Anotei meu desejo no álbum… {item}.',
        'Vivo cuidando de todos. Hoje queria algo para mim… {item}.',
        'Ficaria muito feliz se ganhasse {item}!',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, preparei sua retribuição! Não esquece de pegar hoje!',
        'Não vai ainda! Olha a retribuição que preparei pra você!',
        'Vem cá, vem cá! Adivinha o que eu escolhi de retribuição?',
        'Fico sem graça se só eu ganho. Aceita o meu também!',
        'Sua retribuição tá pronta! Vem ver e me diz se curtiu!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa! Uma estrada nova na fazenda levaria aonde, hein?',
        'Se eu medir cem passos, adivinha quanto erro na medida?',
        'Se sobrasse um terreno, faria o quê? Me deixa opinar!',
        'Bati papo com o pessoal da fazenda vizinha. Só notícia boa!',
        'Esse mapa enrolado não para aberto. Segura a ponta?',
        'Que planos andam te ocupando, hein? Me conta quando der!',
        'Vem cá, tive uma ideia genial! Escuta antes de negar, vai!',
        'Medir terra cansa! No mapa é um risco, mas haja perna!',
        'Chegou na hora! Será que um visual novo ia me cair bem?',
        'E se a estrada fizesse curvas pra gente curtir a vista?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim mesmo? Então aceito sem cerimônia!',
        'Você lembrou de mim e ainda fez surpresa! Haha!',
        'Valeu! Hoje vou contar pra todos o seu gesto bacana!',
        'Bela escolha! Tenho que elogiar esse olho bom!',
        'Haha, eu ia te puxar pro mapa novo e você passou na frente!',
        'Que bom gosto! Eu bem que disse que a gente se entende!',
        'Trouxe só pra mim? Então aceito sem cerimônia nenhuma, beleza!',
        'Que presentão! Você sabe escolher, hein?',
        'Valeu mesmo! Da próxima, a bebida é por minha conta, fechado?',
        'Até esqueci o mapa com essa surpresa! Valeu!',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, lembrou do meu desejo! Isso é que é amizade!',
        'É esse mesmo! Queria faz tempo, você manda muito bem, viu?',
        'Deixa eu ver de perto… é isso mesmo!',
        'Puxa, ensaiei um discurso inteiro e agora perdi até a fala!',
        'Essa eu fiquei te devendo das grandes! Pode cobrar, beleza?',
        'Eu ia escolher na folga, mas você se adiantou!',
        'Você achou mesmo! Agora tenho o que contar pra turma!',
        'Ei, não se mexe… quero guardar essa cena! Pronto!',
        'Vou contar pra todos como você me conhece! Nem me segura!',
        'Em presentes, você ganha. Já pra medir terra, eu mando!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Já escolhi sua retribuição! Vem conferir o meu bom gosto!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'E aí, e aí? Meu bom gosto não decepcionou, né?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Opa, dando uma volta? Olha só, acabei de ter uma ideia nova!',
        'Terrenos em fila ou em círculo? Meu voto é na fila!',
        'E se a gente pusesse um toldo na entrada da mina? Que tal?',
        'Se o cordeirinho opinasse no mapa, ia pedir mais pasto!',
        'Ué, medi o pátio de novo e deu três passos de diferença!',
        'Já viu uma nuvem em forma de mapa? Quase copiei uma vez!',
        'Bora conversar? As melhores ideias vêm no papo, caminhando!',
        'Eu faria a via do armazém larga pra dois carros se cruzarem.',
        'Será que uns bancos pelo caminho animariam a turma a passear?',
        'Me ajuda aqui! De onde dá pra desenhar a fazenda inteira?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chovendo ou não, tenho que ver se as valetas tão escoando bem!',
        'Ei, essa capa ficou gigante… tá pegando vento igual vela!',
        'Opa, quase caí na poça! Haha, tranquilo, salvei o mapa!',
        'Na chuva não dá pra abrir mapa nem medir nada, que agonia!',
        'A chuva mostra onde a água empoça. Aí é só pôr cascalho!',
        'Quem faz mais barulho, eu ou a chuva? Fala a verdade!',
        'Com chuva, que tal um chá pra planejar a fazenda comigo?',
        'Será que um mapa de caminhos pra não molhar os pés ia pegar?',
        'Puxa, esse capuz não para quieto! Segura aqui um segundo?',
        'Quando a chuva passar, o pátio vai parecer um mapa novinho!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Até varrer tem truque, viu? A favor do vento rende o dobro!',
          'Se tiver uma laje com a ponta solta, acho na hora varrendo!',
          'Haha, varrendo aqui tive outra baita ideia! Quer ouvir?',
          'Dá até pena pisar depois de varrer! Mas caminho é pra isso!',
          'Varrendo folhas descubro a direção do vento. Ajuda no mapa!',
          'Varro bem pra ficar fácil ver as linhas que traço pra medir!',
          'Vai dar uma mão? Bora ver quem varre melhor e mais rápido!',
          'Fala sério, varrer esse pátio todo cansa mais que desenhar mapa!',
          'Se as folhas sempre se juntam num canto, ali venta pouco!',
          'Só acabo esse pedaço e já te mostro o mapão novo de ontem!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Papo sério, hoje só penso em {item}!',
        'Adivinha o que eu quero? {item}!',
        'Me dá uma ideia! Que tal pôr {item} na minha lista?',
        'De tanto pensar em {item}, quase errei a conta dos passos!',
        'Lá vai meu desejo! Eu ia adorar ganhar {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera, espera! Não vai embora sem sua retribuição não!',
        'Vem, vem! Tô doida pra te dar sua retribuição!',
        'Eu e o cordeirinho esperamos você vir pegar seu presente!',
        'Agora é minha vez de te presentear! Não recusa não, tá?',
        'Tudo pronto! Eu fico com o cordeiro e você com o presente!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você veio! Olha que anjinho esse cordeirinho no colo!',
        'Fala baixinho pro cordeirinho te ouvir sem se assustar!',
        'Quando ele faz mééé de fome, sei que é hora da boia!',
        'Adivinha onde mais gruda capim em mim? No cabelo!',
        'Faz carinho nele! Bem de levinho… isso, pelas costas!',
        'Que nomes você daria pra dois cordeirinhos iguais?',
        'Tenho que proteger o avental! Ele adora roer a ponta!',
        'Fala a verdade: prefere cordeirinho ou bezerrinho? Só um!',
        'Se o cordeirinho berrar pra você, é pra dar oi!',
        'Uma vez corri atrás de um pintinho fujão e nada de pegar!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Uau, pra mim? Vou me exibir pro cordeirinho!',
        'Obrigada! Olha aqui, cordeirinho, eu ganhei um presente!',
        'Hihi, tô tão feliz que nem consigo esconder o sorriso, né?',
        'Com ele no colo e esse presente, queria mais duas mãos!',
        'Nossa, que surpresa boa! Como teve essa ideia?',
        'Eu tava meio murchinha hoje, mas agora animei todinha!',
        'Obrigada, obrigada! Quando o cordeiro crescer, te mostro!',
        'De tanta alegria quase esqueci de agradecer! Obrigada!',
        'Vou contar pro cordeirinho! E depois conto de novo!',
        'Aceito toda feliz! Que dia mais incrível hoje, eba!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaaah, é isso mesmo! Não tô sonhando, é o que eu queria!',
        'Nossa, como você escolheu? Me conta, quero aprender!',
        'Ai, vou chorar… não posso, o cordeirinho tá me olhando!',
        'Você lembrou do meu desejo?! Você é demais!',
        'Espera, deixa eu dar uns pulinhos… pronto, muito obrigada!',
        'Olha, cordeirinho! Meu desejo virou realidade, eba!',
        'Posso te abraçar?! Ah, vou abraçar o cordeirinho!',
        'Ai, ai, agora vou rir até dormindo!',
        'Achei que ia demorar tanto pra conseguir… obrigada!',
        'É o meu presente favorito do ano inteiro, sem dúvida!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá guardadinho aqui comigo, vem logo buscar!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Gostou, gostou? Me conta logo se gostou!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Já carreguei tanto cordeirinho que cansa com dois passos!',
        'Vejo uma nuvem redonda e já quero desenhar chifrinhos nela!',
        'Dei nome pra cada ovelha! Quer ouvir? Só aviso que demora!',
        'Como será que o peixe pede comida? Não pode ser com um mééé!',
        'Se o cordeirinho escolhesse o caminho, ia pelo capim macio!',
        'Língua de cordeiro na palma da mão dá cócegas! Sempre rio!',
        'Adoro o cheiro de grama! Dá vontade de rolar nela!',
        'Se achar um trevo de quatro folhas, ponho na orelhinha dele!',
        'Será que o barulho do carrinho da mina assusta o cordeiro?',
        'Vem ver os cordeirinhos comigo? Te ensino a escovar a lã!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! Queria tanto ouvir a chuva abraçada ao cordeirinho!',
        'Será que de capa o cordeirinho ainda me reconhece?',
        'Ai, pisei na poça! Hihi, que divertido, vou pular em outra!',
        'Se trovejar, abraço o cordeirinho pra ele não ter medo!',
        'Escuta as gotinhas batendo no capuz… toc, toc, que gostoso!',
        'Sem capa? Corre pro abrigo antes de virar pinto molhado!',
        'Lã molhada pesa! Preciso achar um lugar seco pro cordeirinho.',
        'Na chuva o cheirinho da grama muda todinho, você reparou?',
        'Será que lá no abrigo as ovelhas também querem pular poça?',
        'Se sair arco-íris depois, levo o cordeirinho correndo pra ver!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia, hora da boia! Devagar, sem empurrar!',
          'Comam devagar, sem pressa! Vou espalhar mais!',
          'Ô, guloso! Depois deixa eu ver se grudou capim na cara!',
          'Se algum pequeno não alcança, jogo um punhado do lado!',
          'Tem que espalhar bem, senão as gordinhas comem tudo sozinhas!',
          'Quer jogar um pouquinho? Abre a mão e joga bem de leve, assim!',
          'Esse crec-crec delas comendo é tão bom… ouviria o dia inteiro!',
          'Mééé de barriga cheia é um agradecimento! Eu falo ovelhês!',
          'Comam direitinho pra ficarem bem gordinhas e fortes, tá bom?',
          'Se sobra ração na mão e um bichinho lambe… ai, que cócegas!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nossa, hoje eu quero muito, muito mesmo, {item}!',
        'O cordeirinho sabe meu desejo! Quer saber também? {item}!',
        'Se eu ganhar {item} hoje, vou dar três rodopios de alegria!',
        'Escuta, escuta! Vou fazer um pedido! Quero {item}!',
        'Hihi, segredo nosso, tá? Hoje tô esperando por {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Separei um presente. Se passar por aqui hoje, leva, viu?',
        'Preparei sua retribuição. Hoje dá um pulo aqui pra pegar!',
        'Opa, esqueceu sua retribuição, né? Tá guardadinha aqui!',
        'Valeu pelo carinho! Minha vez de retribuir, vem cá!',
        'Sua retribuição já tá pronta. É só me chamar!',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou? Fica à vontade aí, esse feno tá bem macio!',
        'Quando o gado limpa o cocho de uma vez, até me abre o apetite!',
        'Dá uma seguradinha na porta pra mim? A dobradiça soltou.',
        'No sol forte, o gado gosta de uma sombra. Eu também, haha!',
        'Já comeu? Assei batata agora mesmo, quer uma quentinha?',
        'Trancei essas rédeas à toa… ficaram macias, né? Pode pegar!',
        'É bom ouvir o boi suspirar quando escovo o lombo dele.',
        'Sem pressa nenhuma, pode ir contando com calma que eu ouço.',
        'Se chove de noite, levanto pra ver se o galpão tem goteira.',
        'Tem ovelha que gosta de ficar no canto dela. Bicho teimoso!',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, trouxe um agrado pra mim? Não precisava, viu?',
        'Valeu! Tenho mais jeito pra dar ração do que receber mimo.',
        'Opa, mas isso é coisa boa demais! Valeu mesmo, viu?',
        'Não sou bom de discurso bonito, mas fiquei felizão, viu?',
        'Vou cantar tanto que até o boi vai querer saber o motivo!',
        'É bom ter quem lembre da gente. Valeu, aqueceu o peito!',
        'Puxa, eu só cuido dos bichos… nem mereço um agrado desses!',
        'Beleza, aceito sim! Na próxima, tem batata assada à vontade!',
        'Ô, coisa boa! Gostei pra caramba, viu?',
        'Valeu mesmo! Puxa um banquinho e descansa antes de ir, tá?',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Nossa, isso aí é bom demais da conta!',
        'Eita, achou bem o que eu tanto queria!',
        'E não é que você levou meu desejo a sério?',
        'Olha só, tô com um sorrisão de orelha a orelha hoje!',
        'Eu ia ver quando dava pra ir à feira. Poupou a viagem!',
        'Haha, vou cantarolar até a hora de dar ração!',
        'Que baita amizade a nossa, viu? Você é gente fina demais!',
        'Tô mais contente que boi que viu capim novo!',
        'Sou ruim de palavra, mas ó… que alegria boa no peito!',
        'Eu guardava essa vontade fazia tempo e você realizou… valeu!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei seu presente, passa aqui hoje quando der!',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Guardou direitinho? Vai com calma e olha por onde pisa, viu?',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Eu gosto de andar devagarinho no sol. E você, gosta?',
        'Dar essa voltinha devagar lembra levar o gado pra andar, haha!',
        'De barriga cheia, ovelha deita na grama. Sabe viver, né?',
        'Sento na sombra pra trançar uma rédea e lá se vai meio dia!',
        'Sem pressa, vamos devagar que dá pra prosear um pouco.',
        'Pego pedra lisa pra firmar a ponta da corda ao trançar.',
        'Escolho o capim novo. Talo duro é ruim de mastigar, né?',
        'O cheiro do feno seco dá vontade de cochilar na palha.',
        'De início o gado estranha o som do carrinho, depois acostuma.',
        'Cansou de andar? Vamos achar onde encostar e descansar.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Olha a chuva! Preciso deixar um canto seco pros bichos.',
        'Essa capa aperta um pouco no ombro, mas ainda quebra o galho!',
        'A chuva tem seu lado bom. A terra bebe e o capim cresce!',
        'Arrumei o telhado do galpão outro dia, agora não vaza nada!',
        'Opa, também saiu na chuva? Haha, a gente pensa igual mesmo!',
        'Vai devagar nessa lama, tá escorregadio e tombo dói, viu?',
        'Esse barulhinho de chuva dá um sono… já já tiro um cochilo!',
        'Na chuva só penso se a palha tá seca pros bichos deitarem.',
        'No abrigo eu asso uma batata quentinha pra aquecer sua mão!',
        'Gosto de ver os círculos da chuva nas poças. Dá uma paz…',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Chega aí, hora da boia! Com calma que hoje tem de sobra!',
          'Jogo mais longe pra alcançar quem gosta de comer no canto.',
          'Adoro o barulhinho do gado mastigando capim. Dá um sossego!',
          'Na hora da boia fico de olho pra ver se algum comeu menos.',
          'Tem bicho que até de barriga cheia ainda quer mais, haha!',
          'Quer jogar um punhado? Sem pressa, é só soltar de levinho!',
          'Sempre que dou ração bate uma fome. Dá gosto de ver comer!',
          'Sem empurrar, pessoal! Tem de sobra pra todo mundo, viu?',
          'Depois da boia, deixo os bichos descansarem à vontade.',
          'Se ventar, joga a favor do vento pra não voltar no olho.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tava pensando aqui… como ia ser bom ganhar {item} hoje!',
        'Se for caminho, fica de olho em {item} pra mim?',
        'Falando em {item}… opa, só de pensar eu já abro um sorriso!',
        'Até me distraí trançando a rédea, só pensando em {item}!',
        'Posso te contar meu desejo? Ando querendo {item}.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Separei sua retribuição. Lembra de vir buscar hoje?',
        'Seu presente tá pronto! Vem buscar e conversar sobre flores?',
        'Agora é minha vez de dar um presente… vem ver se gosta!',
        'Guardei sua retribuição. Passe aqui hoje quando puder.',
        'Pensei bastante até escolher seu presente… vem ver quando der!',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você veio! Cuidado por onde pisa, é fácil pisar nos brotos.',
        'Adoro ver a folha se abrir de um dia pro outro, bem devagar.',
        'De manhã, se ainda tem orvalho, é fácil molhar os sapatos.',
        'Se uma fileira cresce devagar, sinto se a terra tá seca.',
        'Se a ponta da folha amarelar, olho de perto pra saber por quê.',
        'Adoro ver as mudinhas se erguendo ao sol, tão cheias de vida.',
        'Já viu uma semente brotar? Sai uma raiz branquinha primeiro.',
        'Se a folha tem dentadinhas na borda, já procuro bichinhos.',
        'Conto as mudinhas duas vezes pra não esquecer as novinhas.',
        'Gosta do sussurro do trigo quando o vento passa?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ai, é pra mim? Espera um pouquinho que minha mão tá de terra!',
        'Obrigada… adoro surpresas assim, bem inesperadas.',
        'Vou olhar direito depois que lavar as mãos, pra não sujar!',
        'Seu presente é como descobrir uma flor que acabou de abrir.',
        'Obrigada! No meio da correria, é bom saber que pensa em mim.',
        'Gostei tanto… você deve ter escolhido com carinho, né?',
        'Aceito, sim. Vou lembrar dessa alegria por muito tempo.',
        'Puxa, fiquei tão contente que nem acho palavras… obrigada!',
        'Achei que seria um dia como outro qualquer. Que surpresa!',
        'Você arrumou um tempinho pra vir me ver… aquece o coração!',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… É isso mesmo! Reconheci de primeira, que alegria!',
        'Até esse pequeno desejo meu você quis realizar…',
        'Deixa eu olhar de pertinho… é isso mesmo!',
        'Só de imaginar que ia ganhar, já sorri em segredo…',
        'Nem sei como agradecer… meus olhos tão até querendo encher!',
        'Então é assim que realizar um desejo aquece o coração…',
        'É a alegria de ver brotar uma semente depois de tanto esperar!',
        'Muito obrigada! Hoje é o dia mais feliz da estação toda!',
        'Eu ia procurar com calma quando terminasse o serviço…',
        'Ganhar algo que adoro assim faz o coração bater mais rápido.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição está pronta. Lembra de vir buscar hoje?',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já recebeu? Espero que goste do presente também.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Passo pela lavoura e já paro pra ver se tem brotinhos novos.',
        'Já notou? O vento sussurra no trigo e farfalha nas folhas.',
        'Gosto de olhar pro chão e ver os tons claros e escuros da terra.',
        'Uma joaninha pousou na minha manga e achei tão fofa que deixei!',
        'Quando a nuvem filtra o sol, parece um véu nas folhas novas.',
        'Passo horas olhando o musgo… de perto parece uma floresta.',
        'Vamos devagar? Talvez haja florzinhas na beira do caminho.',
        'Sempre olho debaixo da folha. Ovos de inseto se escondem bem.',
        'Se tivesse um terreno livre, o que você mais queria plantar?',
        'Você também gosta de andar sem pressa aqui? É tão calminho, né?',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Se a chuva penetrar bem no solo, as mudas vão matar a sede.',
        'Esse capuz é grande demais pra mim, vive tampando minha vista!',
        'Escuta bem: a chuva na folha faz um som diferente do da terra!',
        'Na chuva penso nas baixadas. Tenho medo de encharcar as raízes.',
        'Depois de uma boa chuva, fico esperando os brotinhos saírem.',
        'Ai, molhei o sapato na lama… mas tudo bem, a terra tá adorando!',
        'Às vezes a chuva traz minhocas à tona. Cuidado pra não pisar.',
        'Se a chuva é fina, a água vai devagarinho até as raízes.',
        'Adoro ver as folhas lavadas pela chuva, tão verdes e brilhantes.',
        'Na chuva o campo fica com um cheirinho gostoso de terra nova!',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Tem que regar pertinho da raiz, tá? Evita molhar as folhinhas.',
          'Despeja bem devagarinho, pra terra ir absorvendo com calma.',
          'Antes de regar, toco o solo. Onde seca rápido, cuido mais.',
          'Adoro ver as folhas murchas se erguendo depois da rega.',
          'Quanto rende um regador? Depende de quanto a terra secou.',
          'Ouviu o glu-glu? Parece que o regador conversa com as mudas!',
          'Se agachar pertinho, dá pra ouvir a água entrando na terra!',
          'Folha murcha? Sinta a terra e só regue mais se faltar água.',
          'Quer regar um pouco? Abaixa bem o bico pra não machucar o broto!',
          'Gosto de ver a terra escurecer enquanto absorve a água.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sabe… hoje eu tava com uma vontadezinha de ter {item}, viu?',
        'Pensei um tempão lá no canteiro… ainda quero muito {item}!',
        'Ganhar {item} seria como ver a flor tão esperada se abrir.',
        'Não ri de mim não, tá? Faz dias que ando querendo {item}…',
        'Os brotos esperam pela chuva, e eu… espero por {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição tá pronta. Lembra de pegar hoje, viu?',
        'Guardei sua retribuição. Não vai esquecer de pegar hoje!',
        'Já pega o presente de passagem hoje. Poupa uma viagem!',
        'Só receber não dá, né? Também tenho um pra você, toma aí!',
        'Deixei tudo arrumadinho pra você, passa buscar quando der!',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Cuidado pra não pisar nas mudas, dá tanta dó!',
        'O cabo da enxada soltou, mas uma cordinha resolve e aguenta!',
        'Uma vez derrubei sementes na vala. Catei uma por uma!',
        'Comprar cesto novo pra quê?! Remendo o velho e dura três anos!',
        'Punho descosturado a gente costura logo, pra não piorar.',
        'Guardei essas sementes ano passado, são bem mais fortes!',
        'Senta aí! Se tiver assunto manda, senão só descansa um pouco.',
        'Guardo pano velho. Lavou, serve pra limpar a enxada.',
        'Guardo as sementes dentro de casa pra não correr se chover.',
        'Não perco nem migalha de pão! Plantar dá trabalho.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Não gastou muito, né? Então aceito.',
        'Opa, lembrou mesmo de mim, hein? Valeu demais, viu!',
        'Dou valor a tudo. Ao seu presente, mais ainda!',
        'Você escolheu pra mim, como é que vou desperdiçar?',
        'Não perco nem semente, muito menos um presente desses!',
        'Pra que se dar tanto trabalho? Mas olha, fiquei feliz!',
        'Gostei do presente! Aceito sem cerimônia!',
        'Valeu, valeu! Não sei falar bonito, mas fico bem grato, viu?',
        'Tem olho bom! Nem na feira eu escolhia melhor.',
        'Aceito! Quando quiser semente, ajudo a escolher bem.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Na feira, eu só olhava… dava dó de gastar. Valeu!',
        'Era bem isso que eu queria! Valeu a espera!',
        'Puxa… que coisa boa! Muito obrigado mesmo, não vou esquecer!',
        'Eu aqui fazendo contas e você já veio me dar isso!',
        'Não gastou muito, né? Não quero te dar despesa.',
        'Eu pensando em poupar e você pensando no meu desejo!',
        'Passei dias sem coragem de comprar. Obrigado, viu?',
        'Haha… não vou mentir não, hoje eu fiquei feliz pra valer!',
        'Agora sim posso sossegar a cabeça! Muito obrigado, viu?',
        'De um presente desses não desperdiço nem um tiquinho!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá bem guardada comigo, passa buscar logo!',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Guarda direito, viu? Olha bem no caminho pra não perder!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ando de olho no chão. Vai que caiu uma semente por aí?',
        'Tijolo inteiro apoia o cesto. Quebrado, serve pra calçar a via.',
        'Nada de jogar esterco de ovelha fora! Curtido é ótimo adubo.',
        'Até planta que a gente tira do viveiro vira adubo. Poupa bem!',
        'Com sol e uma brisa, fica fácil secar semente.',
        'Não joga corda curta fora! Serve pra amarrar a cerca.',
        'Pra que jogar pedra na vala se dá pra tapar buraco na estrada?',
        'Vou pensando no caminho… onde cabe mais um sulco?',
        'Se soltar, amarra o cadarço. Pisou, arrebentou, lá se vai moeda!',
        'Em dia de sol estendo as sementes numa esteira velha pra secar.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuvinha abençoada! Poupa minhas costas de carregar tanta água!',
        'Fiz essa capa de saco velho… pode ser feia, mas segura a chuva!',
        'Semente úmida me preocupa. Prefiro guardar os sacos em casa.',
        'Pus os baldes no beiral pra juntar chuva… amanhã economizo água!',
        'Se a chuva não deixar plantar, conserto as enxadas velhas.',
        'Se chover até molhar bem a terra, poupo a viagem com água.',
        'Desvia da lama aí! Lavar sapato sujo gasta água demais, pô!',
        'Na chuva torço pra vala não entupir. Perder as mudas dá dó!',
        'Sem capa? Usa uma lona. Ruim é se molhar até os ossos!',
        'Depois da chuva, terra fofa que não gruda na enxada dá menos lida.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Água é direto na raiz, viu? Aqui não se perde nem uma gota!',
          'Água do poço é de graça, mas nem por isso eu saio esbanjando!',
          'A terra escureceu? Para! Não gasta toda a água num só canto.',
          'Água demais apodrece a raiz, de menos não adianta nada, né?',
          'Esse regador furou outro dia, tapei com cera e tá novinho!',
          'Chega um pouco pro lado! Se molhar a meia vai dar trabalho!',
          'Já rego a fileira da ponta também, pra não ter que voltar!',
          'Se as mudas vingam, vale cada hora que passo regando!',
          'Puxa, respingou no caminho! … Que desperdício de água boa!',
          'Quando acabar a água do regador, a gente senta pra respirar.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pra falar a verdade, hoje eu queria {item}.',
        'Ando querendo {item}, mas dá dó de abrir a carteira.',
        'Se passar por aí, dá uma olhada se acha {item}?',
        'Pensei bem e ainda quero {item}.',
        'Se tiver sobra de {item}, dá pra dividir comigo?',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '… Separei uma retribuição pra você, vem pegar.',
        'Ah, tenho uma coisinha pra você… vem cá.',
        'Sua retribuição está pronta. Lembra de pegar, tá?',
        '… Preparei um presente pra você, aceita, tá?',
        'Tô te esperando aqui… ainda não te dei seu presente.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '… Ah, você chegou.',
        '… Antes de entrar na mina, vejo se a luz acende.',
        'Só sossego depois de fazer a ronda no túnel.',
        '… É bom ver você.',
        'Às vezes ouço água na rocha… bem baixinho.',
        'Ao entrar, prende bem a tira do capacete.',
        'Se ouvir em silêncio, até as pedras fazem barulhinho…',
        'Se cansou, senta um pouquinho… não tem pressa.',
        '… Com pavio novo, a lamparina clareia mais.',
        'Se pegar pó da mina… use meu lenço.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '… É pra mim mesmo? Muito obrigada.',
        '… Ah, obrigada, eu gostei bastante.',
        'Vou guardar com todo cuidado… obrigada, viu?',
        '… Que bom, obrigada por lembrar de mim.',
        '… Vou lembrar desse carinho.',
        'Gostei muito do que você escolheu.',
        'Obrigada… quer dizer, eu fiquei feliz mesmo.',
        '… Vou cuidar bem disso, pode deixar.',
        'Aqueceu meu coração… obrigada.',
        'Obrigada… da próxima te mostro os cristais que brilham.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… Ah! É mesmo o que eu queria!',
        'É isso… eu vivia pensando nisso.',
        '… Você lembrou do meu desejo. Obrigada.',
        'Queria isso fazia tanto tempo… que alegria.',
        '… Deixa eu olhar mais um pouco. Que bom.',
        '… Obrigada, muito obrigada mesmo.',
        '… Deixa eu ver de novo. É isso mesmo.',
        '… Gostei demais, mais do que eu imaginava.',
        'Fiquei tão feliz que nem sei o que falar… obrigada.',
        '… Vou guardar a alegria de hoje por muito tempo.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '… Sua retribuição tá separada aqui, vem pegar.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '… Segura bem firme, tá?',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '… Gosto do sol. Aquece tanto.',
        'Gosto da brisa no rosto, fora da mina.',
        '… Quando o carrinho anda firme, fico tranquila.',
        'As ondas ao longe lembram o eco da mina.',
        'Acho uma graça quando o cordeiro inclina a cabeça.',
        '… Que bom sair pra caminhar devagar, até alivia.',
        'Quando saio do escuro pra luz, aperto os olhos.',
        'Gosto de ver o reflexo das nuvens balançar na água.',
        'Também saiu pra andar? … Vamos dar uma volta?',
        '… É bom pisar na grama. É mais macia que a pedra da mina.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '… Dá pra ouvir a chuva bem direitinho.',
        'A aba do meu capuz não para de pingar…',
        'Espero que a chuva não empoce na entrada da mina.',
        '… Ouvir a chuva cair em silêncio é bem gostoso, né?',
        'O chão molhado ficou liso… anda devagar, tá?',
        'Já protegi a lamparina direito, não vai molhar não.',
        '… Ver a chuva escorrendo pela ladeira dá uma paz.',
        '… Se estiver sem capa, procure abrigo.',
        '… Com chuva, seco as solas antes de entrar na mina.',
        '… Pisei numa poça sem querer, que água geladinha.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… Hoje eu tava querendo tanto {item}, sabe?',
        'Pensando bem… eu ando querendo {item}.',
        '… Ia ser bem bom ter {item} hoje, né?',
        'Pensei muito à luz da lamparina… ainda quero {item}.',
        '… Se puder, fique de olho em {item} pra mim?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição está pronta. Lembre de buscar hoje.',
        'Tenho uma retribuição pra você. Venha quando puder.',
        'Já preparei seu presente. Passe aqui hoje pra pegar.',
        'Também separei um presente pra você… vem que entrego em mãos.',
        'Só um lembrete. Falta pegar sua retribuição.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Ajuste o capacete antes de entrar no túnel.',
        'Se a mina tiver infiltração, isole e verifique. Não entre.',
        'Confira o óleo antes. Se a luz enfraqueceu, já é tarde.',
        'Guarde as ferramentas no lugar. Facilita pra quem vem depois.',
        'Se a emenda do trilho soltar, só rode após o conserto.',
        'Se ventar forte na entrada, não fique lá. Pode pegar frio.',
        'Só sei quanto minério o carrinho trouxe depois de pesar.',
        'Até eu descanso após a ronda. Se cansou, sente um pouco.',
        'Tem dormido bem? Se bater o sono, não force.',
        'Trincou o vidro da lanterna? Tem que trocar na hora.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Obrigado! Espera só eu pendurar a lamparina firme.',
        'Aceito, sim. Você sabe escolher. Gostei muito.',
        'Obrigado! Que bom ter esse ânimo antes da descida.',
        'Olha, não esperava presente não… muito obrigado mesmo, viu?',
        'Obrigado pela consideração. Foi gentil da sua parte.',
        'Não precisava gastar assim… mas falando sério, gostei muito!',
        'Obrigado, já recebi. É raro ter uma surpresa dessas.',
        'Acertou em cheio. Você tem olho bom!',
        'Obrigado! Na próxima descida à mina eu vou junto.',
        'Valeu! É raro lembrarem de quem vive no fundo da mina.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É bem o que eu queria. Obrigado pelo cuidado.',
        'Era bem o que eu queria. Hoje me sinto em paz.',
        'Me dá um segundo pra respirar… pronto, fiquei feliz demais!',
        'Eu quase não sou de abrir sorriso assim, mas hoje é exceção!',
        'É como eu esperava. Que bom!',
        'Você escolheu pra mim? Muito obrigado pelo cuidado.',
        '… Até do meu desejo você lembrou. Muito obrigado.',
        'Vou sorrir na próxima ronda só de lembrar disso.',
        'Tenho o hábito de conferir de novo… é isso mesmo!',
        'Pra falar a verdade, ganhei o dia… tô quase rindo à toa aqui!',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição. Passe aqui hoje para buscar.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Beleza, tá entregue! Segura firme aí, viu?',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ao sair da mina pro sol, espere a vista se acostumar.',
        'Se o carrinho vem cheio, confiro a parada antes da carga.',
        'Olha onde pisa, viu? Até no pátio tem buraco pra tropeçar.',
        'Gosto da brisa do mar. É diferente do vento do túnel.',
        'Onde vou, olho as emendas. Até nas cercas de madeira.',
        'Não entendo muito do serviço aqui fora, mas é legal ver tudo.',
        'No armazém é como na mina. Tem que deixar a passagem livre.',
        'Mesmo com luz lá fora, sempre confiro a lanterna antes de entrar.',
        'Também saiu pra andar? Ótimo, só evita a entrada da mina, tá?',
        'A terra da lavoura é diferente da pedra da mina. Pise firme.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Com chuva, faço questão de conferir a drenagem na entrada da mina.',
        'Essa capa da mina é bem grossa, pode cair temporal que segura!',
        'Trilho molhado fica liso. Na ronda, confira as emendas também.',
        'Não chega perto da boca da mina hoje, a chuva solta pedra, viu?',
        'Já pus a tampa no lampião, nem ventania com chuva apaga ele!',
        'Lá na mina a chuva soa abafada, aqui fora fica bem nítida, né?',
        'Evite atalhos por poças. Pode ter um buraco no fundo.',
        'Depois da chuva, confiro se a água escoou na entrada da mina.',
        'Se estiver de capa, ajeite a gola pra água não entrar pelo pescoço.',
        'Na chuva prefiro fazer a ronda em dupla. Um cuida do outro.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Olha, hoje eu tava querendo {item}… mas sem pressa, viu?',
        'A propósito, ando procurando {item}.',
        'Se ganhar {item} hoje, já ganhei o dia.',
        'Toda vez que tenho um tempo, penso em {item}. Quero mesmo.',
        'Até conferindo a lamparina pensei em {item}. Quero mesmo.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, vem pegar sua retribuição! Aposto que ganha da sua!',
        'Já escolhi seu presente! Vem buscar e nem ousa não gostar!',
        'Minha vez! Vem ver se ganhei de você na escolha!',
        'Ei, para aí! Vai fugir sem pegar sua retribuição, é?',
        'Vem pegar seu presente! Nem com gaivota eu grito tanto!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa! Adivinha quantas redes já puxei sem parar?',
        'Topa ver quem reconhece um peixe só pela cauda?',
        'Deixa a rede comigo! Quanto mais pesa, mais me animo!',
        'Se perco pro velho pescador, já quero a revanche!',
        'Onda alta? Firme nos pés! Caiu, perdeu até se nadar bem!',
        'Puxar rede dá força na mão! Topa um braço de ferro?',
        'Quem me ajuda a puxar a corda da âncora? E aí, encara?',
        'Engordo peixe em viveiro de água doce e em gaiola no mar!',
        'Bora nadar duas idas e voltas? Uma só é pouco pra mim!',
        'Vejo de longe quem amarrou o barco torto no cais!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim mesmo?! Aí sim, aceito na hora sem cerimônia!',
        'Haha, você manda bem escolhendo presente! A minha cara!',
        'Valeu! Essa rodada é sua, mas na próxima eu dou o troco!',
        'Opa! Vou te encher de elogios pras amigas do cais!',
        'Ei, chegar dando presente assim de surpresa? Até travo!',
        'Adorei! Na próxima disputa de presentes vou dar tudo!',
        'Puxa, que olho certeiro o seu… tá bom, dessa eu tiro o chapéu!',
        'Valeu! Nem puxar rede é tão bom quanto ganhar presente!',
        'Desse jeito eu fico até sem graça… haha, te peguei!',
        'Show de bola! Curti pra valer esse presente, viu?',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, é isso, é isso! Onde você achou, hein?!',
        'Hahaha! Perdi feio dessa vez, você achou antes de mim!',
        'QUE MARAVILHA! Será que ouviram do outro lado do mar?',
        'Mal tive tempo de sonhar e você já trouxe! Que rapidez!',
        'Tá bom, eu me rendo! Pra dar presente você ganha de mim!',
        'Até chorei de alegria! Nem dá pra culpar a brisa do mar!',
        'Lembrou do meu desejo! Então lá vai um grito… OBRIGADA!',
        'Aí sim! A próxima janta no cais eu pago, sem discussão!',
        'O cais todo vai saber como você arrasa nos presentes!',
        'Obrigada mesmo! … Ei, dessa vez fiquei sem palavras mesmo!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá aqui comigo, vem logo buscar!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme! E se gostou, elogia bem alto, haha!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Até passeio vira disputa! Bora ver quem dá a volta antes!',
        'Adoro ver as ondas correndo pra praia! Dá um ânimo!',
        'Uma gaivota tentou roubar meu bolinho… encarei e ela fugiu!',
        'Se fosse dar nome aos peixes, o maior seria o Chefão!',
        'Um cordeiro tem quatro patas, mas duvido que ganhe de mim!',
        'Um dia, com o mar calmo, vou dar um baita mergulho!',
        'Gosta de andar devagar pra pensar? Eu penso melhor a mil!',
        'Encaro uma corrida com o carrinho da mina até levando peixe!',
        'Ninguém tem a voz mais alta que a minha aqui! Duvida? Bora ver!',
        'Sinto a maresia e já dá vontade de assumir o leme!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Até pra vestir capa eu ganho! Num piscar, já abotoei!',
        'Já peguei tempestade no mar. Essa chuva não me assusta!',
        'Bora dar uma volta na chuva? Ganha quem sujar menos o sapato!',
        'Mesmo na chuva sei qual respingo veio de um peixe!',
        'Escuta a chuva batendo no mar… parece aplauso pra gente!',
        'Na chuva eu mesma confiro as amarras. Nada de nó frouxo!',
        'Vivo no mar, mas não quero ver se me molho mais que peixe!',
        'Se a chuva me prende em terra, disputo quem dá o melhor nó!',
        'Quer disputar no grito? Minha voz cobre até a chuva!',
        'Depois da chuva, ganha quem catar mais conchas! Sem moleza!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Bora nadar rápido pra ver quem abocanha primeiro!',
          'Quem der a primeira bocada ganha o título, haha!',
          'Olha esse arremesso… beleza, duvido alguém jogar mais longe!',
          'Quem nada devagar pode ficar em paz! Guardei a sua parte!',
          'Nossa, só dá boquinha na água! Mais agitado que o cais cedo!',
          'Quer jogar também? Aposto que os peixes vêm pro meu lado!',
          'Comam à vontade! Peixe gordo e forte é orgulho meu, viu!',
          'Ei, nem adianta me molhar com essa cauda pra pedir mais!',
          'Não joga tudo de vez, guarda um punhado pros tímidos do canto!',
          'Adoro a garra dos peixes na hora da boia! Sou assim na disputa!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Só vale se a boia afundar! Uma balançadinha não me engana!',
          'Na pesca não temo ninguém! Bora ver quem fisga primeiro?',
          'Psiu, fala baixo! Pode ter um grandão chegando no anzol!',
          'Mesmo se o vento desviar a linha, seguro a vara firme!',
          'Esperar peixe morder dá mais agonia que esperar gente! Anda!',
          'Pega uma vara aí! Quem fisgar por último paga a janta, fechou?',
          'Se eu errar essa, na próxima eu viro o jogo!',
          'Se eu pegar um grandão, me ajuda a segurar o balde, hein!',
          'Escolhi a isca a dedo! Agora a vitória é minha!',
          'Peixe tem mais paciência que eu? Vamos ver quem aguenta!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ei, hoje tô de olho em {item}! Quem trouxer primeiro ganha!',
        'Bora apostar! Quero ver quão rápido você acha {item} pra mim!',
        'Até pra fazer pedido eu saio na frente! Quero {item}!',
        'Ganhar {item} seria melhor que puxar uma rede cheia!',
        'Só penso em {item}… até esqueci das competições!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Vem pegar seu presente hoje! Tô mais ansioso que na pesca!',
        'Vem pegar seu presente antes que eu conte pra tripulação!',
        'Lembrei do seu presente. Agora lembra de pegar hoje, hein!',
        'É um presente só pra você! Relaxa que ele não morde!',
        'Vem antes que seu presente vire um velho lobo do mar!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Quem ganha na preguiça, eu ou os peixes?',
        'Se apostasse que você vinha, olha só… eu ganhava!',
        'Se meu remo falasse, ia pedir uma folga, haha!',
        'Uma vez remei horas contra o vento… e a praia ali do lado!',
        'A turma remenda vela que é uma beleza, mas meia minha, nada!',
        'Lá vai uma piada nova… ué, por que até eu já conheço?',
        'Uma vez vibrei com um puxão na linha… e era só alga!',
        'Quer aprender nó de marinheiro? Se travar, ajuda a desatar!',
        'Divido o bolinho ao meio com a turma. Pego a metade maior!',
        'A mão é o que mais pega sol. Não dá pra esconder remando!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Que sorte! Já ganhei sem nem lançar a rede!',
        'Valeu, valeu! Olha, eu me derreto quando me tratam tão bem.',
        'Espera eu largar o remo pra pegar com as duas mãos, respeito!',
        'Que beleza! Bem melhor que a bota furada que pesquei outro dia!',
        'Obrigado mesmo! Sem piada desta vez… juro, tô falando sério.',
        'Aceito! Só de lembrar disso no mar, o remo vai ficar leve!',
        'Depois vou me gabar do presentão pra turma do barco!',
        'Achei que vinha pedir meu remo, e veio me dar um presente!',
        'Beleza, aceito com gosto! Muito obrigado mesmo, viu?',
        'Agora tô te devendo uma sopa de peixe caprichada, pode cobrar!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Opa, é isso mesmo? Onde foi que você descolou isso?',
        'Puxa vida, essa me pegou de jeito… fiquei até sem saber falar!',
        'Ué, eu sempre falo pelos cotovelos e hoje travei de emoção…',
        'Falei tanto disso que a turma do barco já não aguentava mais!',
        'Deixa eu ver de pertinho… eita, é exatamente o que eu sonhava!',
        'Na próxima, a sopa de peixe do cais todo é por minha conta!',
        'Quer me fazer chorar? E nem dá pra culpar a brisa do mar!',
        'Com essa sorte, na próxima saída vou fisgar um peixão!',
        'Chega de piada. Agora é sério, muito obrigado mesmo!',
        'Tô tão feliz que, se eu remar agora, vou dar voltas!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá pronto! Lembra de passar aqui hoje, viu?',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já recebeu? Ufa, meu coração já pode ancorar em paz!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bom andar em terra! De tanto remar, só exercito os braços!',
        'Cordeiro distraído faz a cara da turma ouvindo minhas piadas!',
        'Mar calmo parece panqueca quentinha. Dá vontade de morder!',
        'Se minhas piadas ecoassem como o carrinho da mina, hein?',
        'Andar em chão firme é moleza perto do convés balançando, haha!',
        'Peixe me encara como se eu devesse dinheiro pra ele!',
        'Bolei uma piada ótima, só falta o final… depois eu te conto!',
        'Se me distraio, vou parar no mar. Sou mais certo que bússola!',
        'Adoro remendar rede no sol. Depois é só alguém me acordar!',
        'Se duas gaivotas brigarem, eu separar? Capaz de perder!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Peixe na água, eu na chuva… conta como nadar junto?',
        'Capa emprestada… cheira a peixe salgado, nem chega perto, haha!',
        'Aposto que na chuva a turma joga baralho e conta vantagem!',
        'Eita, esse capuz tá vazando… tá chovendo até no meu pescoço!',
        'Chuva batendo no convés parece um monte de feijão caindo!',
        'Desvio das poças. Já piso em água demais no mar!',
        'Na chuva confiro as amarras. Vai que o barco sai pra passear!',
        'Chuva é ótima pra piada ruim: o barulho disfarça o silêncio!',
        'Sem guarda-chuva? Não conta com a minha capa pra dois, haha!',
        'Quando parar, bora catar concha! Sei onde escondem as melhores!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Em fila direitinho, sem gordinho furando, hein!',
          'Já deu a primeira bocada? Dá vez ao resto, a fila é de graça!',
          'Se eu espalhar bem a ração, a água parece até ferver!',
          'Boca de peixe com fome lembra a turma ouvindo o sino da boia!',
          'Calma! Se engasgar, não dá pra eu mergulhar pra bater nas costas!',
          'Olha, provei essa ração nova agora… haha, brincadeira, né!',
          'Se algum tímido ficar no canto, jogo mais um punhado lá!',
          'Comam bem pra crescer! Depois não esqueçam quem alimentou!',
          'Quer alimentar também? Só não baixa muito a mão, senão beliscam!',
          'Chamo pra comer. Se o peixe não escuta, a tripulação escuta!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Se a boia balança, nem comemoro. Pode ser piada das ondas!',
          'Pescar treina a paciência… e, com sorte, já garante a janta!',
          'Se o vento pescar meu chapéu, pesco de volta com essa vara!',
          'Outro dia pesquei uma bota velha… hoje tô atrás do outro pé!',
          'Psiu, os peixes têm ouvido bom demais… vamos falar baixinho!',
          'Lanço a linha e espero ver quem perde a calma… em geral eu!',
          'Fica aí comigo, mas pé longe da água! Meu anzol adora botas!',
          'Parceiro me deu essa vara… se não pescar nada, a culpa é dela!',
          'Esperar peixe é o melhor momento pra contar piada! Quer ouvir?',
          'Se eu fisgar um peixão hoje, metade da sopa é sua!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quer rir? Até dormindo eu peço {item}… pior que é verdade!',
        'Se eu ganhar {item} hoje, vou fazer até malabarismo com o remo!',
        'A tripulação quase decorou meu desejo… {item}!',
        'Pensar em {item} me anima mais do que fisgar um peixão, viu!',
        'Sem piada dessa vez. Hoje eu queria muito {item}!',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei! Separei sua retribuição, vem buscar!',
        'Tudo pronto! Pega seu presente antes da correria!',
        'Sua retribuição tá pronta! Leva de uma vez!',
        'Seu presente! Escolho com o rigor de quem mede peças!',
        'Ei, seu presente tá aqui! Não me faça correr atrás, hein!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Só deixa eu medir essa peça… beleza, manda ver!',
        'Travou? Desligue! Ache a causa antes de desmontar.',
        'Errou a medida por um tiquinho? Comece de novo!',
        'É urgente? Fala direto, tô ouvindo!',
        'Empresto o paquímetro, mas devolva no lugar!',
        'Dente gasto? Troque a engrenagem! Adiar sai caro!',
        'Dedo longe da engrenagem! Mesmo lenta ela pega rápido!',
        'Na correria esqueço até de comer, mas de medir, jamais!',
        'Tá vendo? Essa porca nem tava firme, sem vacilo, viu?',
        'Opa, chegou na hora certa! Segura essa tábua aqui pra mim!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim? Aí sim, valeu demais!',
        'Deixa eu limpar as mãos… pronto, aceito! Obrigada!',
        'Ei, boa escolha! É bem a minha cara!',
        'Valeu, valeu! Aceito de bom grado!',
        'Por mais pressa que eu tenha, antes quero agradecer!',
        'Você acerta nos presentes mais que eu nas medidas!',
        'Valeu! Na próxima que vier, te ensino a ajustar engrenagem!',
        'Beleza, tá aceito! Agora para de olhar e vem dar uma mão!',
        'Haha, trouxe presente só pra mim? Pra que tanta cerimônia!',
        'Nem consertar uma máquina me deixa tão feliz assim!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Isso mesmo! Exatamente como eu queria!',
        'Eu pensando nisso e você já trouxe! Que rapidez!',
        'Deixa eu limpar as mãos… valeu a espera!',
        'Nossa, show demais!! Eu tava de olho nisso faz um tempão!',
        'Você levou meu desejo a sério! Valeu mesmo!',
        'Deixa eu curtir a alegria… haha, muito obrigada!',
        'Valeu demais! Me poupou uma baita viagem, sabia?',
        'Haha, nem sei onde enfio as mãos de tanta alegria!',
        'Beleza, você mandou bem demais! Dessa vez tiro o chapéu!',
        'Quer um exemplo de surpresa boa? Vou contar a de hoje!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá pronta faz tempo, vem buscar logo!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou firme? Beleza, bora pro próximo serviço!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Não paro quieta! Até quando estico as pernas procuro serviço!',
        'Meço a largura de uma estrada em passos! Quer ver?',
        'Se a roda do carrinho desalinha, sei só pelo barulho!',
        'Basta ver um batente torto e já quero endireitar!',
        'Bora ver quem anda mais rápido? Até passeio pode render!',
        'É só ficar longe das ferramentas e a mão coça! É normal?',
        'Material novo no Armazém? Quero ser a primeira a conferir!',
        'O vento quase levou meu desenho uma vez! Agora uso prendedor.',
        'Vejo o sulco e já quero medir se tá reto. Mania de régua!',
        'Vamos conversando pelo caminho pra não ficar aqui à toa!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! Fecha bem as janelas da oficina pra madeira não mofar!',
        'Essa manga da capa é gigante! Dobrei duas vezes e ainda estorva!',
        'Poça? Veja se a vala entupiu, depois meça a largura!',
        'Enfiei o desenho dentro da capa… se molhar uma ponta, eu surto!',
        'Odeio atraso por chuva. Sempre olho o céu antes de sair!',
        'Cuidado com as poças! Vai saber até onde a água sobe!',
        'Quando a chuva para? Bem que dava pra medir com a régua!',
        'A chuva não abafa minha voz! Dá pra ouvir bem?',
        'Encharquei o sapato! Troco por um seco e volto já pro serviço!',
        'Na chuva as máquinas enferrujam fácil, já anotei pra pôr óleo!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Direto ao ponto! Hoje eu quero {item}!',
        'Anotei meu desejo no verso do desenho. Olha, {item}!',
        '{item}! Dessa vez acertei em cheio no meu pedido!',
        'Antes da correria, vou fazer meu pedido! Quero {item}!',
        'Ganhar {item} me faria mais feliz que acertar a medida!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Já preparei sua retribuição. Passe hoje quando puder.',
        'Separei um presente. Venha ver se gosta.',
        'Seu presente tá prontinho aqui, pode vir com calma, sem pressa.',
        'Quando tiver uma folga hoje, lembre de levar seu presente.',
        'Tô com uma retribuição separada pra você… fico te esperando.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Senta aí um pouco, só vou dar essa última martelada.',
        'Veja a emenda da madeira. Se sobrar fresta, ajuste devagar.',
        'Para encaixar bem a espiga, talhe e teste aos poucos.',
        'Se a madeira pegou umidade, deixe secar antes de usar.',
        'Quer aprender? Sem pressa: primeiro segura o malho bem leve.',
        'Errou? Sem pressa. Vamos ver onde foi e tentar de novo.',
        'Com a lâmina da plaina afiada, nem precisa fazer tanta força.',
        'Ao bater na madeira, paro para olhar se o som muda.',
        'Já fiz um encaixe três vezes até ficar satisfeito.',
        'Se cansou da correria, descansa um pouco… passei chá quente!',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim mesmo? Muito obrigado, deixa só eu pousar o malho.',
        'Escolheu com carinho, não foi? Muito obrigado.',
        'Obrigado. Saber que pensou em mim aquece o coração.',
        'Você sempre escolhe na medida certa, sabe? Eu adorei!',
        'Só um minutinho, deixa eu sacudir a serragem das mãos antes.',
        'Obrigado… sou melhor com as mãos do que com as palavras.',
        'Quanto mais penso no seu gesto, mais feliz fico.',
        'Olha, que coisa boa mesmo… muito obrigado de coração!',
        'Veio até aqui só pra me entregar? Senta aí e toma um fôlego!',
        'Aceito, sim. Quando der, vamos fazer algo juntos?',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Você achou mesmo o que eu tanto queria!',
        'Eu queria isso fazia tanto tempo… nem sei como agradecer!',
        'Não vai embora ainda não, deixa eu olhar bem de pertinho!',
        'Que alegria! Como um encaixe perfeito depois de tanto lixar.',
        'Ia escolher algo para mim na folga… que surpresa!',
        'Puxa… fiquei tão feliz que até perdi as palavras agora.',
        'Agora dá vontade de cantarolar ao ritmo do martelo.',
        'Como você escolheu? Quando puder, me conte com calma.',
        'Vou lembrar sempre do seu carinho. Muito obrigado!',
        'Nem um trabalho bem-feito me deixou tão contente!',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição. Venha buscar hoje, se puder.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme, viu? Cuidado no caminho pra não bater nada.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Às vezes entendo melhor o trabalho quando saio para caminhar.',
        'Uma cerca com tábuas bem espaçadas mostra paciência.',
        'Como montam as rodas do carrinho da mina? Queria ver um dia.',
        'A brisa do mar umedece a madeira rapidinho, bom sempre lembrar.',
        'Vamos devagar, sem pressa… o pátio não vai fugir daqui, né?',
        'Um galho reto me faz pensar se daria um bom cabo de malho.',
        'Gosto de caminhar como trabalho, sem pressa e com firmeza.',
        'Dobradiça rangendo? Tente duas gotas de óleo antes de trocar.',
        'Quando ando, vou contando os passos em silêncio… acalma a mente.',
        'Será que a ovelha escolhe a tábua de veio reto para roer?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Com chuva, é bom cobrir bem a madeira da oficina.',
        'A capa nova se ajusta com o uso, como o malho novo na mão.',
        'Escuta só: a chuva na madeira soa bem diferente da pedra, né?',
        'Com chuva, toque a madeira antes de aplainar. Está úmida?',
        'Devagar. Se a pedra tiver musgo, fica mais lisa com a chuva.',
        'Siga a água da chuva e vai descobrir onde o terreno é baixo.',
        'Dia de chuva é bom para contar uma história desde o começo.',
        'A barra da capa molhou um pouco… nada demais, depois eu seco.',
        'Tá sentindo frio? Acendi o fogãozinho lá, vem se aquecer!',
        'Madeira úmida incha. Espere secar bem antes de colar.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Meu desejo? Hoje eu queria muito {item}.',
        '{item}… Fico pensando como seria bom ganhar isso.',
        'Entre uma batida e outra, só fico pensando em {item}!',
        'Sem pressa. Se puder hoje, fique de olho em {item} para mim?',
        'Falando nisso, hoje eu queria {item}… simples assim!',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição está pronta. Vou limpar as mãos e entregar.',
        'Separei um presente pra você… só limpa bem a mão antes, tá?',
        'Reservei sua retribuição à parte. Lembre de buscar hoje.',
        'Sua retribuição tá separadinha aqui, vem pegar quando der!',
        'Mesmo ocupada com a limpeza, preparei seu presente. Venha!',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pode falar daí mesmo, viu? Perto do forno pega poeira fácil.',
        'Acabei de lustrar a bancada… olha, dá até pra se ver nela!',
        'Gosto de escolher materiais puros, sem impurezas.',
        'Se cair pó na manga, lembre de sacudir lá fora.',
        'Meus óculos embaçaram de novo… espera só eu limpar bem, tá?',
        'Se o líquido ainda está turvo, confiro o pano do filtro.',
        'Ah, precisava falar comigo de alguma coisa? Pode dizer, tá?',
        'Lavou as mãos antes de entrar? Então chega mais perto pra ver!',
        'Gosto de ver o filtrado contra a luz. Quanto mais claro, melhor.',
        'Esse pano nem clareia mais lavando… hora de pegar um novo, né?',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É para mim? Obrigada. Vou limpar as mãos primeiro.',
        'Olha, eu gostei bastante disso aqui… obrigada mesmo, viu?',
        'Obrigada. Mesmo em plena faxina, alguém pensa em mim.',
        'Espere eu tirar as luvas… pronto, obrigada.',
        'Escolheu pensando em mim? Mandou bem, combinou demais comigo!',
        'Obrigada… não levo jeito pra elogio, mas adorei de verdade!',
        'Que alívio, como acabar de limpar os óculos de proteção.',
        'Não vejo defeito no seu gosto para presentes.',
        'Sou um pouco exigente… mas gostei muito deste presente.',
        'Obrigada! Na próxima vez, deixo você ver eu abrir o forno!',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa… isso é exatamente o que eu tava desejando faz tempo!',
        'Bem como eu queria. Onde encontrou?',
        'Vou limpar as mãos… agora sim, aceito com carinho.',
        'Quero registrar a alegria de hoje com a letra bem caprichada.',
        'Deu tanta atenção ao meu desejo? Muito obrigada.',
        'É como eu esperava. Não tenho do que reclamar.',
        'Vou limpar os óculos e ver de novo… é isso mesmo!',
        'Ué, eu sorri agora? … Tá bom, acho que não consegui segurar!',
        'Será que dá para ver no meu rosto como estou feliz?',
        'Obrigada! Faz tempo que nada me agradava tanto.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição. Lembre de vir buscar hoje.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já recebeu? Agora fico tranquila.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Por mais limpa que fique a oficina, preciso sair para respirar.',
        'Ao limpar o pátio, nem uma folha no canto me escapa.',
        'Se o carrinho levantar poeira, não vamos andar atrás dele.',
        'A brisa do mar traz sal. Sempre limpo os óculos depois.',
        'Cordeiros são uma graça, mas a lama gruda tanto na lã…',
        'Gosto de água tão limpa que dá para ver o fundo.',
        'Se tiver lama na sola, limpe antes de entrar.',
        'Em dia de sol, adoro ver os panos limpos secando em fila.',
        'Só vim dar uma voltinha rápida, já volto pra arrumar a oficina!',
        'Quem dera polir as pedras do caminho até virarem espelhos.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Que bom essa chuva, lavou toda a poeira do ar… dá até alívio!',
        'Essa capa é novinha, ontem à noite até limpei por dentro e fora!',
        'Puxa, respingou lama na barra da capa… volto e limpo já já!',
        'A umidade deixa mancha de água, vou ter que repassar a bancada!',
        'Evite as poças. Detesto respingos de lama na roupa.',
        'Água da chuva parece limpa, mas pode ter pó. Não lavo utensílios nela.',
        'Os óculos encheram de gotinha, tá tão embaçado que mal enxergo!',
        'Esse barulhinho calmo de chuva… olha, até que eu gosto, viu?',
        'Ainda peguei lama na sola… preciso pôr um tapete na oficina!',
        'Quando a chuva parar, o pátio vai estar um brinco.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'A propósito… hoje eu queria {item}.',
        'Passei minha lista a limpo. Veja… {item}.',
        '{item}… Se eu ganhar isso, até paro de ser exigente.',
        'Pensei em {item} e quase limpei o mesmo ponto três vezes.',
        'Se por acaso vir {item}, pode me avisar?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente tá pronto! Escolhi eu mesmo, sem erro!',
        'Vem ver! Escolho presente com o mesmo zelo dos insumos!',
        'Não esqueci da sua retribuição. Busque hoje, hein!',
        'Toma sua retribuição! Pode levar que é coisa de primeira!',
        'Separei uma retribuição pra você também, vem logo buscar!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Quer ver como ajusto o fogo? Olho vivo!',
        'Qual o melhor ângulo pra ver se o filtrado tá limpo?',
        'Mesmo material, dois pontos de fogo, dois resultados!',
        'Puxa, minha luva furou de novo… vou ter que remendar já já!',
        'Ontem um curioso falou que era sorte… haha, entende de nada!',
        'Quer aprender mesmo? Segura a mão e me olha fazer três vezes!',
        'Passou um dedinho do ponto no fogo, o sabor já muda tudo, viu?',
        'Tô há quinze dias nessa mistura… falta um triz pra ficar fera!',
        'Depois de dias, resolvi um problema difícil! Quer ouvir?',
        'O ângulo certo revela a qualidade. Vem que eu te ensino!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim mesmo? Opa, só de bater o olho já vi que é bom!',
        'Valeu demais! Então vou aceitar sem cerimônia nenhuma!',
        'Haha, gostei! Você tem olho bom!',
        'Deixa eu tirar as luvas… pronto, aceito! Valeu!',
        'Escolher presente também é arte! E dessa você entende!',
        'Obrigado pelo capricho na escolha do presente!',
        'Escolha de mestre! E eu não elogio à toa, hein.',
        'Trouxe só pra mim? Beleza, vou guardar essa consideração!',
        'Sei de longe quando alguém escolhe com cuidado!',
        'Valeu! Na próxima, te ensino uns segredos do ofício!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Espera… isso mesmo! Era bem o que eu queria!',
        'Mandou bem! Achou mesmo o que eu esperava!',
        'Eu ainda pensando e você já trouxe! Que olho bom!',
        'Haha, maravilha pura!! Muito obrigado mesmo, viu?',
        'Deixa eu ver… escolha de primeira, bem do meu gosto!',
        'Você lembrou direitinho do meu desejo. Que atenção!',
        'Haha, ganhei o dia! Vou te ensinar mais um truque de mestre!',
        'Vou elogiar seu olho bom na próxima aula dos aprendizes!',
        'Mão hábil é rara. Quem entende a gente, mais ainda!',
        'Obrigado de verdade… não sei enfeitar discurso, fico nisso!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá pronta faz tempo, chega aí pra pegar!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme aí! Pode ter certeza que é coisa de primeira!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim dar uma volta… o filtro precisa assentar e eu também, né?',
        'Treine a vista no mar. Notou como a cor muda com a profundidade?',
        'De longe já sei avaliar a qualidade do minério!',
        'Água cristalina me dá vontade de ver o que o filtro ainda tira.',
        'Dá pra treinar até aqui fora. Feche os olhos. Quantos cheiros há?',
        'Até o melhor da lavoura pede a técnica certa na oficina.',
        'Quer avaliar a qualidade? Treine o olhar por onde andar!',
        'Busque boa luz pra não errar a cor do filtrado!',
        'Dedo abafado na luva fica branco. Tire às vezes pra arejar.',
        'Achou que eu vivia no filtro? Também sei dar uma volta!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Água da chuva engana: parece limpa, mas tem sujeira, não bebe!',
        'Eu mesmo escolhi essa capa! Tecido fechado, não passa uma gota!',
        'Chuva traz umidade demais… na oficina o fogo precisa ficar firme!',
        'Quando o barro assenta na poça, a água clareia. É decantação!',
        'A chuva me acalma e me faz pensar no ofício.',
        'Ouviu? A chuva na tampa soa diferente da chuva no fundo da jarra.',
        'Luva molhada é ruim de tirar. Seque a mão antes de vestir!',
        'Na chuva e no ofício é igual. Firme o pé antes do próximo passo!',
        'Que ar fresquinho de chuva… cheira igual pano de filtro lavado!',
        'Recolha a chuva numa jarra. Depois te mostro as impurezas!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Vou ser franco. Hoje eu quero {item}!',
        'Ando querendo {item}. Confio no seu olho pra escolher!',
        'Enquanto o filtrado clareava, só pensei em {item}.',
        'Ganhar {item} hoje seria bom demais!',
        'Haha, até eu tenho meus desejos… tô querendo {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, lembra desta cara na hora de pegar seu presente!',
        'Sei a data de cor. Hoje já pode pegar sua retribuição!',
        'Seu presente tá aqui! Assina o recibo pra levar… brincadeira!',
        'Separei seu presente direitinho, longe do estoque!',
        'Vem pegar sua retribuição! Só guardo até hoje, viu?',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou! Veio atrás de mercadoria ou veio me ver, hein?',
        'Clic! Ouviu? O contador deu oi antes de mim!',
        'Se chegam duas cargas juntas, queria mais duas mãos!',
        'Uma vez faltaram três caixas… na conta de quem reclamou!',
        'A conta não bate? Logo pergunto por quais mãos passou!',
        'Meu contador tá meio emperrado de novo… precisa de um óleo!',
        'Quantos cliques dou por dia? Se acertar, pago um chá!',
        'Quer uma mão? Sem rodeios, pode falar!',
        'Nada de se apoiar nas caixas! E se a pilha desabar?',
        'Tá na correria? Se der, vem bater um papo!',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim mesmo? Aí sim, mandou bem demais, valeu!',
        'Se é pra mim, fica fora das contas do Armazém!',
        'Opa, quem diria, você sabe mesmo como agradar, hein?',
        'Valeu! Clic… mais uma alegria na conta de hoje!',
        'Opa, que beleza! Você tem olho bom demais, viu?',
        'Presente do nada? Tô fazendo as contas… quer um favor, né?',
        'Recebi, obrigada! Desse carinho eu não esqueço!',
        'Você escolheu? Nem eu acertaria tão bem!',
        'Valeu! Precisa achar algo? Comigo é sem rodeios!',
        'Acertou em cheio! Gostei mesmo, viu?',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Peraí, isso tá na minha lista de desejos!',
        'Lembrou do meu desejo? Sua memória tá quase igual à minha!',
        'Haha, você é fera! Essa aqui eu nem tinha botado na conta!',
        'Nossa… fiquei tão surpresa que até esqueci de clicar aqui!',
        'Faz tempo que espero por isso! Até que enfim!',
        'Obrigada mesmo! Desse jeito hoje eu conto mais uma carga!',
        'Fechou, anotei esse favorzão na primeira folha da conta!',
        'Sempre tenho resposta na ponta da língua, mas hoje travei!',
        'Com esse olho afiado, vem pro armazém selecionar carga comigo!',
        'Vou anotar na primeira linha pra ver assim que abrir!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá guardadinha comigo, vem logo buscar!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Clic… agora estamos quites!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Clic! Adivinha o que conto? Até os passos do passeio!',
        'Até no passeio levo o contador. Sem clicar, a mão fica à toa!',
        'Se contar as viagens do carrinho, separo até cheio de vazio!',
        'Gosto de conhecer a safra antes de dar entrada no Armazém!',
        'Quanto demora pra dar cem passos? Vamos testar? Eu conto!',
        'Com peixe indo e vindo, como não contar o mesmo duas vezes?',
        'Nem tomando sol consigo tirar os números da cabeça!',
        'Gente no barco dá mais trabalho pra contar que caixa. Se mexe!',
        'Caixa torta na porta do Armazém? Eu pego de primeira!',
        'Lembrei de uma conta andando. A cabeça corre mais que as pernas!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover! Vou correndo ver se tem goteira no armazém!',
        'Guardei o contador no bolso da capa… se molhar, adeus clique!',
        'Clic! Se eu contar poças, meu contador não descansa!',
        'Meu maior medo na chuva? Ver a nota de entrada toda borrada!',
        'Deixa a porta livre pra carga! Quem segura meu guarda-chuva?',
        'Contar carga é comigo. Agora, contar gotas? Me rendo!',
        'Elevar as caixas dá trabalho, mas poupa prejuízo. Vale a pena!',
        'Peguei uma capa grande demais… o vento infla e viro uma caixa!',
        'Com o som da chuva, fecho as contas num piscar de olhos!',
        'Depois da chuva me ajuda com as caixas? Vou te dever essa!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Clic! Anotei o desejo de hoje. Olha só, {item}!',
        'Tem {item} aí? Ando de olho nisso!',
        'Fiz as contas e já sei! Hoje quero {item}!',
        '{item}… Tá na minha lista, não na sua conta!',
        'Não ri! Fiz as contas três vezes e ainda quero {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ah… deixei uma retribuição guardadinha aqui pra você, tá?',
        'Preparei um presentinho pra você… passa pegar quando der!',
        'Hum… deixei seu presente à parte. Dá pra buscar hoje?',
        'Olha, tenho uma retribuição pra você… espero que goste, viu?',
        'Sua retribuição já está pronta. Pode vir buscar hoje.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah, oi… você veio procurar alguma coisa aqui no armazém?',
        'Uma caixa torta na fila e eu já quero endireitar…',
        'Hum… depois de contar tudo, gosto de ver cada caixa no lugar.',
        'O que você precisa? É só dizer que eu lembro bem onde tá!',
        'Ah, oi… vamos trabalhar com calma hoje também?',
        'Quando chega uma caixa, penso onde ela fica mais firme.',
        'Desculpa, eu não tava viajando não… só contando as caixas!',
        'Minha voz é um pouco baixa… consegue ouvir?',
        'Me avise antes de mover uma caixa? Preciso anotar o lugar.',
        'De que tempo você gosta? Eu gosto de sol com brisa leve.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Puxa, é pra mim mesmo? Muito obrigado de verdade, viu?',
        'Nossa… algo tão bom assim de repente, nem sei como agradecer!',
        'Vou guardar com todo cuidado… muito obrigado mesmo, viu?',
        'Vou anotar isso no meu caderninho. Obrigado, viu?',
        'Seu presente me aqueceu o coração.',
        'Obrigado… não sei dizer direito, mas tô muito feliz.',
        'Desculpa perguntar… como teve a ideia de me dar isso?',
        'Hum, aceito, sim. Vou lembrar do seu carinho.',
        'Você escolheu pensando em mim? Puxa, deu trabalho, né?',
        'Obrigado… opa, acho que fiquei meio vermelho, né? Desculpa!',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, é exatamente o que eu tava desejando faz tempo!',
        'Que bom… você lembra tão bem do meu desejo.',
        'Muito obrigado mesmo! Fiquei tão feliz que a mão até suou!',
        'Desculpa… fiquei tão emocionado que a mão tá até tremendo!',
        'Eu queria tanto… agora que ganhei, fico sem jeito.',
        'Vou pôr a data na primeira página pra sempre lembrar.',
        'Ai… deu vontade de chorar, mas não é tristeza, é alegria!',
        'O presente que eu tanto queria… nem sei o que dizer.',
        'Obrigado… com certeza é o melhor presente do meu ano todo!',
        'Posso agradecer de novo? Uma vez parece pouco…',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ah… sua retribuição tá aqui comigo, passa pegar quando der!',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segurou bem direitinho? Que alívio… vai com calma, tá?',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ah… que coincidência encontrar você aqui fora.',
        'Com as caixas alinhadas, até de longe quero olhar de novo.',
        'Se um cordeiro vier, posso fazer carinho? Ele dá cabeçada?',
        'O pátio é bem mais amplo que o armazém… até estranho andar aqui!',
        'O som do carrinho da mina é diferente do que uso pras caixas.',
        'O mar não tem fim… quando não dá pra contar, fico meio aflito.',
        'Também saiu pra caminhar? Se não se importar, vamos juntos?',
        'Até das pedrinhas do caminho eu lembro o lugar… que vergonha.',
        'Quando faz sol, gosto de ficar um pouco na sombra de uma árvore.',
        'Com sossego e uma brisa, passo horas perto da água.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na chuva… fico mais tranquilo com as caixas lá dentro.',
        'Essa capa ficou meio grandinha… as mangas vivem escorregando.',
        'Com o som da chuva e minha voz baixa… dá pra ouvir?',
        'Na chuva, se há caixas perto da porta, quero trazer pra dentro.',
        'Desvio das poças… sapato molhado faz barulho, fico sem graça!',
        'Se a rua fica vazia, até gosto de passear na chuva.',
        'Se estiver sem capa… quer que eu traga uma?',
        'Notei uma goteira escondida no beiral do armazém e já anotei!',
        'A chuva batendo na capa parece alguém batendo baixinho na porta!',
        'Até a chuva passar… vamos procurar um beiral?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Desculpa incomodar… mas hoje eu queria tanto {item}, sabe?',
        'Sempre quis {item}… fico sem jeito de dizer.',
        'Anotei meu desejo no caderno, olha… {item}.',
        'Se der hoje, pode ficar de olho em {item} pra mim?',
        'Vou ler bem baixinho. {item}… ouviu?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição tá pronta! Vem adivinhar o que eu escolhi!',
        'Vem buscar seu presente! Quero ver sua reação!',
        'Até fazendo anotações lembro que falta pegar seu presente!',
        'Até circulei aqui! Lembra de vir pegar seu presente hoje!',
        'Seu presente tá bem aqui! Depois me conta se gostou, viu?',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Uau, você chegou! Olha só, esse frasco mudou de cor agora!',
        'Por que as minhocas saem depois da chuva? Tô curiosa!',
        'Deixa eu anotar isso… pronto! Me conta, o que foi?',
        'Até quando o teste falha eu me pergunto… o que mudou?',
        'Toda colheita cheira igual? Quantas dá pra reconhecer sem ver?',
        'Psiu! Não mexe naquele frasco agora, tá decantando direitinho!',
        'Sonhei com um experimento ontem e acordei correndo pra anotar!',
        'Me ajuda aqui! Essa cor no copo tá mais pra azul ou pra roxo?',
        'Puxa, lotei mais um caderno inteiro! Preciso pegar um novo!',
        'Aconteceu alguma coisa curiosa no pátio hoje? Me conta tudo!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Uau, pra mim? De onde veio a ideia de me dar presente?',
        'Meu coração disparou com o presente! Posso contar as batidas?',
        'Obrigada! Posso desenhar no caderno? Um desenho bem pequeno!',
        'Uma pergunta! No que repara primeiro ao escolher presentes?',
        'Nossa, como teve ideia de me dar isso? Que surpresa boa!',
        'Obrigada! Vou anotar essa alegria no início do caderno!',
        'Deixa eu ver de perto… uau, onde você achou isso?',
        'O que eu ia perguntar? De tanta alegria, esqueci!',
        'Ai, fiquei tão feliz!! Você vai voltar pra me visitar, né?',
        'Obrigada! Será que existe escala pra medir tanta alegria?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Uau!! É esse, é esse mesmo!! Onde foi que você achou?!',
        'Desenhei isso mil vezes no caderno! Olha só, nessa página!',
        'Espera, deixa eu respirar fundo… ah, não consigo me acalmar!',
        'Lembrou até do meu desejo? Como sua memória é tão boa?',
        'Oba, oba! Quero anotar cada detalhe enquanto ainda lembro!',
        'Vou marcar a página de hoje com uma estrela enorme!',
        'Imaginei mil vezes, mas ganhar de verdade é outra alegria!',
        'Obrigada! Meu desejo se realizou e fiz mais perguntas ainda!',
        'Meu coração tá disparado! Posso anotar essa emoção também?',
        'Conta! Quanto tempo foi de achar até me entregar?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Escondi sua retribuição bem aqui comigo, vem logo buscar!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recebeu? Me conta, gostou?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Já viu formiga carregando algo maior que ela? Adoro observar!',
        'O que faz círculos na água? Bolhas de peixe ou vento?',
        'Catei umas folhas bem diferentes, vou prensar no meu caderno!',
        'Se os cordeiros pastam pro mesmo lado, o capim lá é melhor?',
        'Quero ver dentro do minério! Vai que tem algo novo lá!',
        'O mar fica azul ou verde. Será que muda conforme o ângulo?',
        'De outro ângulo quase não reconheci a mesma flor! Que incrível!',
        'Já mediu sua sombra? A que horas ela fica mais curta?',
        'Fecha os olhos e escuta! Quantos sons diferentes percebe?',
        'Se um inseto pousar no seu ombro, pode ficar sem se mexer pra eu ver?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! Quantas minhocas será que vão sair pra respirar?',
        'Já viu a chuva cair numa poça? Um círculo no outro, que lindo!',
        'Enfiei o caderno na capa, mas tô doida pra anotar agora mesmo!',
        'Por que a chuva na terra tem esse cheiro único? Vou anotar!',
        'Como as gotas rolam pelas folhas tão redondinhas? Que incrível!',
        'Que calor nessa capa, mas sem ela meu caderno molha tudo, né?',
        'Na chuva, pra onde vão os caracóis com a casa nas costas?',
        'Peguei um frasquinho de chuva pra ver bem o que tem lá dentro!',
        'Se trovejar, conto os segundos depois do raio. Quer tentar?',
        'Será que sai arco-íris depois? Quero medir a largura dele!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tô doida pra estudar {item} de perto… quero hoje mesmo!',
        'Já desenhei {item} no caderno! Agora quero ganhar!',
        'Se eu ganhar {item} hoje, quanta alegria vou sentir?',
        'Adivinha o que anotei na lista de desejos? {item}!',
        'Opa, peraí, tive um estalo agora: hoje eu quero {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hum… meu caderno diz que falta pegar sua retribuição.',
        'Seu presente está pronto… conferi a data, pode pegar hoje.',
        'Tem uma retribuição sua aqui… conferi agora e é sua mesmo.',
        'Onde anotei sua retribuição? Ah, achei! Pode pegar hoje.',
        'Separei uma retribuição pra você, passa pegar quando der!',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hum… opa, você chegou? Desculpa, eu tava no meio de uma ideia.',
        'Três vezes o mesmo resultado é acaso? Vou repetir o teste.',
        'Um instante… esse número aqui me parece estranho.',
        'Olha pela lupa: a nervura dessa folha se divide em duas!',
        'Acabo de refutar a teoria de ontem… ainda bem!',
        'Hum? Ah, desculpe. Quando penso em algo, me distraio.',
        'Há três dias penso numa coisa curiosa e não a entendo.',
        'Quando leio, sempre pergunto… há provas disso?',
        'Cheguei na última folha do caderno e metade ainda é mistério!',
        'Senta aí… opa, digo, tem uma cadeira livre ali do lado!',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hum? É pra mim mesmo? Puxa, muito obrigado, viu?',
        'Quase não vi, de tão absorto no livro… obrigado!',
        'Deixa eu olhar de pertinho… olha só, é muito bom mesmo!',
        'Obrigado! Espera só eu deixar esse caderno bem apoiado.',
        'Como pensou nisso? Melhor nem investigar… obrigado!',
        'Obrigado! Tenho mania de rever tudo com a lupa.',
        'Muito obrigado! Eu tava distraído agora, que falta de jeito.',
        'Aceito, sim… falando sério, fiquei muito feliz.',
        'Vou anotar seu gesto. Nem só de testes vive meu caderno!',
        'Você lembrou de mim? … Digo, obrigado pelo carinho, viu?',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ora, era bem o que eu queria!',
        'Deixe eu conferir… sem dúvida, é isso mesmo!',
        'Desculpe o riso… é que fiquei feliz demais!',
        'Eu ia procurar depois de acabar a pesquisa… que surpresa!',
        'Curioso. Esperei tanto e ainda assim me surpreendi.',
        'Que surpresa… me dá um segundo pra pôr a cabeça no lugar!',
        'Eu esperava por isso fazia um tempão… muito obrigado mesmo!',
        'Que bom! Só penso nessa alegria e esqueci o problema.',
        'Puxa, fiquei tão feliz que nem acho palavras… obrigado mesmo!',
        'Muito obrigado! Vou lembrar desse gesto para sempre.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Não esqueci da sua retribuição. Venha buscar hoje.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já recebeu? Hum, então fico tranquilo.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hum, mesmo em um passeio, continuo pensando em alguma coisa.',
        'Se a ovelha descansa sempre no mesmo lugar, ainda é acaso?',
        'O intervalo entre as ondas… ah, desculpe, voltei a contar!',
        'Nuvens parecem paradas. Preciso de referência para medir a velocidade.',
        'Quanto ruído a mais faz o carrinho cheio? Só de ouvido não sei.',
        'Quanto muda a água do viveiro de manhã pra noite? Quero medir!',
        'Pensando, encurto o caminho. Acelero ou me distraio?',
        'As folhas vêm aos pares ou se alternam? Vou conferir e anotar.',
        'Caminhar clareia as ideias. Testei em mim várias vezes!',
        'Você à esquerda e eu à direita… ah, só por hábito.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ué, começou a chover? Eu tava tão avoado que nem percebi!',
        'Só pus a capa porque me avisaram… ainda bem que ouvi!',
        'Cada gota faz um som diferente no chão… por que será? Curioso!',
        'O caderno tá guardado na capa… por enquanto, anoto na cabeça!',
        'A forma das poças revela os desníveis do terreno?',
        'Dá para prever a duração da chuva pela espessura das nuvens?',
        'Na chuva a lupa embaça toda… ruim demais pra ver os detalhes!',
        'Gosto de estudar as poças. Uma vez até entrei numa sem querer.',
        'O barulho da chuva me ajuda muito a concentrar… comigo funciona!',
        'Quando parar, vou olhar a lavoura pra ver o que brota no barro!',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pensando bem, o que eu mais queria hoje é {item} mesmo!',
        'Hum… até na hora de sair eu pensava em {item}.',
        'Anotei {item} no caderno com três interrogações do lado!',
        'Se eu vir {item}, talvez resolva aquela dúvida.',
        'É meio constrangedor admitir, mas hoje só penso em {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, lembra de pegar seu presente! Separei só pra você.',
        'Guardei sua retribuição. Anda, vem pegar!',
        'Tá de mão livre? Só solto sua retribuição se segurar bem!',
        'Escolhi a dedo! Vem ver se gosta da retribuição!',
        'Sua retribuição tá aqui! Pega logo que preciso atender!',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Reconheço seus passos! Hunf, só tenho bom ouvido.',
        'Quer aprender o nó? Dá a mão e faz a volta comigo.',
        'Etiqueta pra fora, pra ler de cara. Tenho que ensinar?',
        'A cadeira tá livre, senta logo! Dá agonia te ver aí em pé!',
        'Quem lê letra miúda? Escreve maior, tenho papel de sobra!',
        'Sola molhada? Usa o pano da porta. Se cair, não te ajudo!',
        'A ponta espeta? Dobra pra dentro. Ah, deixa que eu faço!',
        'Se o lacre solta, aperto! Nem tenho tempo de ler a carta!',
        'Se meu nó soltar, vem me ver! Hunf, nem vai soltar.',
        'Chegou? Chá quente demais? Deixa que eu espero esfriar.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra… Cili? Não me acostumo a receber presente! Valeu!',
        'Achei que vinha despachar carga e trouxe um presente! Valeu!',
        'Nem pensar em lançar isso nas contas! É pra mim!',
        'Tá bom, aceito! Não vai ainda, nem agradeci!',
        'Veio me dar presente? Entra e bebe uma água antes de ir!',
        'Até que escolheu bem… tá, adorei! Aceito!',
        'Demorei por causa da cera na mão. Hunf, gostei, sim!',
        'Você escolheu? Então… obrigada, de verdade.',
        'E daí se anotei a data? Posso ficar feliz, não posso?',
        'Recebi! Hunf, nem tô sorrindo… tá, tô um pouco feliz!',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É ISSO! … Gritei? Ué, tô feliz!',
        'Lembrou da minha lista? Hunf, até que tem boa memória!',
        'Era o que eu queria! Nem estendi a mão tão rápido assim!',
        'Esperei muito? Nem tanto… tá bom, esperei um tempão!',
        'Ia agradecer com calma e mal consigo falar de alegria!',
        'Precisa perguntar se gostei? Olha o meu sorriso!',
        'Como escolheu? Ei, senta primeiro e depois me conta tudo!',
        'Vou anotar seu nome atrás da lista… pra saber a quem agradecer!',
        'Hmpf, não troco por nada! Você escolheu pra mim, nem duvida!',
        'Era o que eu queria! Obrigada… essa eu até repito!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Pega sua retribuição logo, vou ficar pensando nisso!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recebeu? Se gostar, me conta! Só por curiosidade.',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'E daí se saí pra andar? Hunf, ainda tô pensando nos laços!',
        'Vejo um nó torto e já quero refazer. Não controlo essas mãos!',
        'Se a lona tá solta, eu puxo! A carga não pode molhar, né?',
        'Abotoa a gola antes que a brisa vire! Não vou ajeitar!',
        'Quer andar comigo? É só falar… tá, eu vou mais devagar!',
        'Se o vento trouxer perfume de flor, já conto como buquê!',
        'Achou um lugar pra sentar? Senta! Não disse que tô cansada!',
        'Hmpf, eu lá ia ficar te esperando! Só saí pra andar por acaso!',
        'E daí se levo uma bala? Posso dar pra quem tá com fome!',
        'Etiqueta torta me incomoda até do outro lado da rua!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na chuva já vejo se cobriram a carga! Nem precisa me lembrar!',
        'Opa, meu capuz tá torto?! Poxa, por que não avisou antes?!',
        'Sem capa? Procura abrigo! Senão lá vou eu buscar toalha!',
        'Se a chuva atrasar a entrega, avise! Quem gosta de esperar?',
        'Desvia da poça! Se molhar o sapato, não diga que não avisei!',
        'Escutar a chuva batendo nos pacotes me dá um aperto no peito!',
        'Dei nó duplo na capa. Se estiver de capa, amarre bem!',
        'Esse som de chuva até que é bom… mas não disse pra ficar aqui!',
        'Molhou o sapato? Troque ao chegar! Nada de pegar resfriado!',
        'Quando parar, bora tomar chá no balcão? … Só de passagem, tá!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hmpf, nem tô pensando em {item}… tá bom, só um pouquinho!',
        'Anotei {item} no bilhete… ei, não lê em voz alta não!',
        '{item}… Não falo disso todo dia! Só penso às vezes!',
        'Se eu ganhar {item}, eu… tá bom, vou ficar feliz!',
        'O que eu quero? {item}, ué… só vou falar uma vez!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Passe aqui antes de ir. Preparei sua retribuição.',
        'Pus na pasta um lembrete de entregar seu presente.',
        'Preparei sua retribuição. Queria entregar em mãos.',
        'Não esqueci do seu carinho não… separei sua retribuição!',
        'Venha buscar seu presente hoje, quando puder. Espero aqui.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Senta aí, deixei essa cadeira guardada pra você!',
        'Sem pressa, pode falar com calma… deixo a pasta aberta aqui.',
        'Uma senhora conversou meia hora e só queria um saco de sal.',
        'Confiro a lona de novo, caso o tempo mude na viagem.',
        'Se a tinta borrar, prefiro conferir de novo com o cliente.',
        'Só sossego quando sei que a entrega chegou a tempo.',
        'Quer me confiar algo? Sem pressa, estou ouvindo.',
        'Uma criança veio saber da encomenda. Esperei com ela.',
        'O trabalho cansou? Posso sentar com você um pouco.',
        'Guardo cera extra para não fazer o cliente esperar.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim mesmo? Muito obrigado… deixa eu apoiar a pasta!',
        'Achei que você vinha fazer pedido! Que surpresa boa, obrigado!',
        'Então aceito com todo carinho… muito obrigado mesmo, viu?',
        'Obrigado. Vou lembrar do seu gesto como de uma promessa.',
        'Escolher dá trabalho. Quer me contar como escolheu?',
        'Veio até aqui só pra me trazer isso? Senta um pouco antes!',
        'Obrigado… vou sorrir quando me lembrar disso na estrada.',
        'Acertou em cheio no meu gosto… obrigado por lembrar de mim!',
        'Escolheu com carinho pra mim, né? Notei na hora, amei demais!',
        'Muito obrigado… vou lembrar sempre que foi presente seu, viu?',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa… como você conseguiu achar justo isso?! Que surpresa!',
        'Puxa, fiquei tão feliz que até esqueci o que eu ia dizer!',
        'É exatamente isso… esperei por isso tanto tempo, sabia?',
        'Desculpa… tô com o coração tão quentinho que fiquei mudo!',
        'Não imaginei que você desse tanta atenção ao meu desejo.',
        'Quando criança, esperei em vão… mas desta vez chegou!',
        'Muito obrigado… tenho tanto a dizer que só me sai isso!',
        'Deixa eu ficar olhando em silêncio só um pouquinho… amei!',
        'Preciso sentar pra absorver isso… senta comigo também, tá?',
        'Vivo ouvindo desejos. Hoje o meu se realizou… obrigado.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição está pronta. Venha hoje quando puder.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entregue direto nas suas mãos… agora sim fico tranquilo!',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Até no passeio penso nos pedidos da pasta. É o hábito.',
        'Sem pressa de chegar. Pode me contar o que quiser no caminho.',
        'Quando ouço rodas, será que quem espera a entrega ouve também?',
        'Quando vejo um barco chegando, imagino quem espera no cais.',
        'Se um cordeiro berrar, espero. Vai que tem algo a dizer?',
        'Para a entrega, busco o caminho mais fácil antes do mais curto.',
        'Mesmo com sol levo a lona nas entregas, por precaução.',
        'Andou trabalhando bastante, né? Lembra de descansar um pouco!',
        'Em cada entrega, espero ouvir que era bem o que a pessoa queria.',
        'Um canto quieto ajuda a pensar no que queremos dizer.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover, mas conferi a lona duas vezes antes de sair!',
        'Se estiver de capa, feche a gola para a água não entrar.',
        'Se a chuva atrasa a entrega, sempre aviso o cliente.',
        'Sem pressa, o chão fica liso na chuva… vou devagar com você!',
        'As carroças espirram água das poças, vem mais pro cantinho!',
        'Se a chuva abafar sua voz, pode repetir para mim?',
        'Quanto tempo será que chove? Se quiser falar, posso ouvir.',
        'Na chuva, confiro bem o lacre das cartas para não entrar água.',
        'Molhou o sapato? Tem um pano sequinho atrás do balcão pra você!',
        'É bom conversar com você ao som da chuva, sem pressa.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Também quero contar um desejo meu… queria muito {item}.',
        'Se puder hoje, fique de olho em {item} para mim?',
        'Sabe, já faz um tempão que tô torcendo pra achar {item}!',
        '… {item}. Não ri não, só falei alto sem querer, viu?',
        'Se eu vir {item} hoje, já ganho o dia.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Os astros te escolheram! Vem pegar minha retribuição!',
        'Desenhei uma estrela na sua retribuição. Quer ver?',
        'Aqui está sua retribuição. É só tocar pra romper o selo!',
        'Você chegou! Eu tava guardando sua retribuição.',
        'Juro pela varinha estelar que a retribuição é só sua!',
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bem na hora! Minha varinha estelar despertou!',
        'Marreta? Já viu uma marreta lançar feitiços?',
        'Onde quer ver as estrelas? Vou abrir uma claraboia lá.',
        'Esse círculo mágico… cof, cof… é a planta da fundação.',
        'Essa viga tá um tiquinho curta. Quer minha trena?',
        'Achou que eu arrasei? Fala de novo…',
        'Fiz as contas. O beiral precisa de mais um pé.',
        'Escuta a madeira. Ela diz que esse prego tá solto.',
        'Se eu soltar o poder deste olho… Ei, larga o tapa-olho!',
        'Já sabe o que construir? Já tenho até o feitiço!',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Em nome dos astros, aceito seu presente!',
        'Um presente pra mim? Até esqueci o feitiço!',
        'Amei seu presente. Chega pertinho… Obrigada.',
        'Seu presente merece um lugar de honra. Que tal na janela?',
        'Nem os astros previram esse presente. Obrigada!',
        'Vou soltar a varinha. Seu presente merece as duas mãos.',
        'Eu já tava cansada de desenhar. Seu presente veio na hora!',
        'Vou dar um nome ao presente. Que tal Estrela da Manhã?',
        'Deu pra ver meu sorriso? É que eu gostei mesmo.',
        'Obrigada. Vou marcar o dia de hoje com uma estrela.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É isso! Meu feitiço dos desejos deu certo! Obrigada!',
        'Só contei pra uma estrela cadente. Como você sabia?',
        'Você achou! Posso abraçar meu presente um pouquinho?',
        'Eu ia agradecer com toda a pompa, mas tô tão feliz!',
        'Você realizou meu desejo! Também faz magia?',
        'Errei dez vezes o desenho e você trouxe o original!',
        'Era o que eu queria! Agora você é meu braço direito!',
        'Esperei tanto… Enfim tá nas minhas mãos. Obrigada.',
        'Acertou meu desejo! Nem o tapa-olho guarda segredo?',
        'O tesouro que eu tanto queria… Me belisca!',
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá pronta. Vem romper o selo estelar!',
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Você pegou minha retribuição! Pelos astros, nem corei!',
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Já embrulhei sua retribuição. Vem abrir!',
        'Sua retribuição tá aqui. Fiz o laço três vezes.',
        'Tem um minutinho? Quero te dar a retribuição em mãos.',
        'Vem pegar sua retribuição. Levei um tempão pra escolher.',
        'Sua retribuição tá com o coelho. Até as fitas combinam!',
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você chegou! Vou baixar a viga pra não te acertar.',
        'Dá uma olhada, o laço do coelhinho tá torto?',
        'Quero fazer uma treliça pras roseiras cor-de-rosa.',
        'Olha só essa lasquinha enrolada! Parece uma rosa!',
        'Eu aguento a viga. Cuida das orelhinhas do coelho?',
        'Se eu fizer um balanço duplo no jardim… vem comigo?',
        'Qual rosa você ama? Eu amo o da flor do pessegueiro.',
        'Com as sobras, fiz uma cadeira de balanço pro coelho.',
        'Sente o corrimão. Lixei até ficar liso como uma pétala.',
        'Será que fica meloso gravar dois corações no banco?',
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Obrigado! Deixa eu tirar a serragem das mãos.',
        'Pra mim? Achei que você queria uma mãozinha.',
        'Escolheu só pra mim? Minhas bochechas tão quentes.',
        'Eu adorei! Vem ver também, coelhinho!',
        'Espera só um pouquinho. Quero pegar com as duas mãos.',
        'Obrigado por lembrar de mim! Até me animei pro trabalho.',
        'Ganhei seu presente e nem sabia onde pôr as mãos.',
        'Vou pôr seu presente longe da serragem.',
        'Fiquei aqui sorrindo feito bobo. Obrigado pelo presente!',
        'Que bom gosto! Adorei o presente de cara.',
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É isso mesmo! Ontem sonhei que você me dava isso.',
        'Você lembrou do que eu queria… Tô tão feliz!',
        'Até que enfim! Meu coração bate mais alto que o martelo!',
        'Meu desejo se realizou! Posso te dar um abraço?',
        'Só sussurrei meu desejo pro coelho… Você também ouviu?',
        'Você me deu o que eu mais queria! Preciso me sentar.',
        'Eu queria tanto… Nem sonhei que ia ficar tão feliz!',
        'Era isso! Obrigado, minhas mãos tão até suando.',
        'Como você achou? Quero ouvir tudo desde o começo.',
        'Vou anotar a data. Você realizou meu sonho.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Pus uma fita rosa na sua retribuição. Vem buscar!',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou a retribuição! Nem ao içar vigas fico tão nervoso.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Olha sua retribuição! É por minha conta, pode levar firme!',
        'Ei, guardei seu presente aqui! Vem pegar sem cerimônia!',
        'Sua retribuição não tem preço! Tá aqui esperando por você!',
        'Vem pegar sua retribuição! Entre amigos não tem cerimônia!',
        'Trouxe sua retribuição lá do norte, vem logo dar uma olhada!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Quer ouvir histórias de onde? Já rodei muito!',
        'Na estrada, negócio é falar claro. Pode perguntar!',
        'Já tentaram me vender cobre por prata! Logo pra mim!',
        'Três dias direto na estrada… até a sola do sapato gastou!',
        'Quer história de mercadoria boa ou de falsificação?',
        'No norte, até de olhos fechados eu acho uma boa casa de chá!',
        'Qual o preço mais absurdo que já te pediram? Conta!',
        'Ei, não corre não! Senta e bate papo enquanto descanso o pé!',
        'Tecido eu examino pelo toque também. Não me enganam!',
        'Gosto de fechar negócio, mas boa conversa é melhor ainda!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim?! Haha, então não precisa de troco, né?',
        'Valeu demais! Adoro gente assim, direta e de coração aberto!',
        'Nossa, coisa finíssima! Essa não vai pra estante nunca!',
        'Até eu, que vivo do comércio, admiro seu olho! Valeu!',
        'Aceito com gosto! Não esqueço esse gesto!',
        'Obrigada! Acertou bem no meu gosto!',
        'Eu sempre confiro a mercadoria. Seu carinho é legítimo!',
        'Fechou, guardo com carinho… e não vendo por nada, viu?',
        'Valeu, valeu! Só por isso essa viagem longa já compensou!',
        'Que olho pra escolher! Vamos trocar umas dicas?',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa! É isso mesmo! Onde foi que você garimpou?',
        'Rodei tanto e nada me agradou como seu presente!',
        'Eita, você garimpa ainda melhor que eu, que vivo na estrada!',
        'Peraí, deixa eu ver de perto… é legítimo mesmo! Sem dúvida!',
        'Não vendo esse presente por dinheiro nenhum!',
        'Haha! Nem fechar um negócio dos grandes me alegra tanto!',
        'Puxa vida, tanto tempo na estrada e você me deixou sem fala!',
        'Lembra do meu desejo melhor que meu livro de contas!',
        'Pronto! A Celine ganhou uma amizade pra vida!',
        'Obrigada! Na próxima viagem vou rir só de lembrar!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei sua retribuição aqui comigo, chega logo pra pegar!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme! É presente de graça mesmo, relaxa, haha!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra passear, pôr o papo em dia e sondar os preços!',
        'Adoro ver de perto como a fazenda produz tanta coisa boa!',
        'Pra avaliar lã eu olho de perto. De longe não fecho negócio!',
        'Quando chega um barco, quero ser a primeira a ver as novidades!',
        'Já perdi dinheiro com minério. Agora só negocio depois de ver!',
        'Quer saber de algum produto? Fala direto comigo!',
        'Anos na estrada e adoro passear pela fazenda! Que espaço!',
        'Quer derrubar meu preço à força? Haha, nem pensar!',
        'Se eu passar pelo leste, vou ver que tecido tá na moda!',
        'Olhe a mercadoria com boa luz! A qualidade salta aos olhos!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na estrada começou a chover? Primeiro, aperte a lona!',
        'Que tal umas histórias de viagem na chuva? Tenho um monte!',
        'Troquei essa capa lá no sul… não passa uma gota, baita peça!',
        'Na chuva, prefiro dar a volta a atolar num atalho de barro!',
        'Sem capa? Procure abrigo! Se molhar atrasa qualquer viagem!',
        'Cuidado ao avaliar mercadoria molhada! A aparência engana!',
        'Desvia das poças aí, viu? Com sapato molhado ninguém anda longe!',
        'Parou pra me ouvir até na chuva? Isso é amizade!',
        'Nessa vida de estrada, já andei muito mais na chuva que no sol!',
        'Quando parar, conto como usei uma lona de teto na estrada!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Vem ouvir minhas histórias! Tenho casos de norte a sul!',
          'Quem tá passando, dá um oi! Minha voz chega bem aí?',
          'Ei, você aí mesmo! Isso, tô chamando você! Vem dar uma olhada!',
          'Eu, Celine, grito em qualquer lugar! Preço tem que ser claro!',
          'Chamar freguês é arte, viu? Tem que ter gogó forte e olho vivo!',
          'Por esse aceno já dá pra reconhecer a Celine de longe!',
          'Me ajuda a chamar o pessoal? Vamos ver quem grita mais alto!',
          'Curiosidades de norte a sul? Vem bater papo!',
          'Até com o braço cansado eu aceno! Vai que passa um amigo!',
          'Quem passa por aqui não pode perder! Vem conversar!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Vou direto ao ponto! Hoje quero {item}!',
        'Até na estrada penso em {item}. Tem por aqui?',
        'Não escondo minha lista de desejos. Olha, {item}!',
        'Tem {item} aí? Vou falar a verdade, quero muito!',
        'Por mais longe que eu vá, lembro do desejo de hoje! {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição está pronta. Passe hoje pra pegar.',
        'Separei seu presente… é de graça e nem precisa pechinchar!',
        'Venha buscar seu presente. Carinho eu não peso na balança!',
        'Lembre do seu presente! Hoje minha memória tá por sua conta.',
        'Se passar hoje, leve sua retribuição. Tá pronta faz tempo.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou! Lustrei minha balança agora… tá brilhando, né?',
        'Se a viagem cansa? Vamos perguntar à balança primeiro!',
        'Por acaso já se pesou numa balança dessas? … Brincadeira, viu?',
        'Uma vez me abriguei da chuva e tomei três bules de chá!',
        'Sem pressa na escolha. Olhe bem antes de decidir.',
        'Senta e descansa um pouco! Tem chá aqui… só esfriou um tico.',
        'Tentaram negociar com peso falso ontem… convidei a se retirar!',
        'Essa balança roda comigo há dez anos… é mais precisa que eu!',
        'Quer saber de alguma coisa? Pode perguntar que falo a real!',
        'Veio matar a saudade de mim ou da minha balança?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim?! Deixa eu pôr na balança antes… brincadeira, valeu!',
        'Olha, que presente bom… muito obrigado!',
        'Opa, presente de graça? Até minha balança arregalou o olho!',
        'Obrigado, aceito com gosto. Não vendo por preço nenhum!',
        'Que escolha certeira! Você nasceu pra comerciante, sabia?',
        'Aceito com gosto! Da próxima já deixo o chá bem quentinho!',
        'Muito obrigado… falando sério, sem nenhuma piada dessa vez.',
        'Querendo me deixar em dívida? Pois anoto esse favor com gosto!',
        'Nem minha balança pesa tanto carinho. Obrigado!',
        'Obrigado. A lembrança vai me fazer companhia na estrada.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… é o que eu tanto queria! Onde você encontrou?',
        'Eu ainda fazia planos e você já realizou meu desejo!',
        'Eu que sempre tenho conversa pronta… hoje fiquei até mudo!',
        'Minha balança não ia dar conta de pesar tanta alegria!',
        'Obrigado mesmo… me dá um segundo pra respirar e cair a ficha!',
        'Eu ia dar uma volta pelas lojas. Poupei as pernas!',
        'Você lembrou até do meu desejo. Que alegria!',
        'Bom demais! Na próxima, a bebida é minha, sem discussão!',
        'Minha balança de dez anos vai ouvir muito elogio seu!',
        'Tá bom, tá bom, dessa vez você venceu de lavada! Me rendo!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei sua retribuição. Passe hoje quando puder.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segure firme! Meu carinho pesa, viu?',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra esticar as pernas e até a balança ganhou um passeio.',
        'Será que o cordeiro ia querer afiar o chifre na minha balança?',
        'Quanto pesa uma carga da mina? Só batendo o olho eu quase acerto!',
        'Depois da brisa salgada do mar, sempre limpo a balança.',
        'Dar uma volta aqui descansa mais que um dia inteiro de viagem!',
        'Opa, você tá aí! Ia te contar uma coisa… eita, deu branco agora!',
        'Prefiro a safra uniforme. É mais fácil estimar o peso.',
        'Os passos mudam quando se leva carga. Vamos ouvir juntos?',
        'Adoro sol. Até a balança de latão fica quentinha na mão.',
        'Devagar com meus velhos ossos… haha, nem sou tão velho!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Enrolei a balança em três panos… tá mais protegida do que eu!',
        'Essa capa velha tem dois remendos, mas segura chuva firme!',
        'Na estrada com chuva, paro mais vezes pra ouvir com a balança.',
        'Quanto será que pesa essa chuva? Minha balança não dá conta!',
        'O chão tá liso, calma! Eu levanto se cair, mas e minha balança?!',
        'Chuva pede chá e conversa. Tem tempo pra me fazer companhia?',
        'Gosto do céu refletido nas poças. Pena não caber na caixa!',
        'Se chove, peso bem a rota. Sola de sapato também custa!',
        'Pra fugir da chuva basta um beiral pra dois e uma balança.',
        'Depois da chuva avalio a estrada. Até com pressa olho onde piso.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Dá um oi quando passar! A estrada espera um minuto.',
          'Minha balança é exata! Pode conferir o peso!',
          'Não precisa de vergonha não! Chega perto, olhar não custa nada!',
          'Até mais… se ouvir meu oi, acene de volta, viu?',
          'Chamar freguês é igual polir balança: tudo vai na paciência!',
          'Já ouviu a história da balança viajante? Venha escutar!',
          'Você aí tem uma cara conhecida… haha, brincadeira, vem sentar!',
          'Com um aceno, quem já conheço e quem chega viram amigos!',
          'Preço honesto e peso certo! Falo essa verdade há dez anos, viu?',
          'Se eu acenar mais, quem sabe faço mais amigos?',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Papo à toa, mas é sério. Eu queria {item}.',
        'Já contei meu desejo à balança. Agora é sua vez… {item}.',
        'Até na estrada me pego pensando em {item}.',
        'Só pechincho nos negócios. Meu desejo é direto… {item}.',
        'Adivinha o que quero levar dessa vez? {item}, juro!',
      ],
    },
  },
};
